'use strict';

const Engine = require('../src/engine.js');

let passed = 0;
let failed = 0;

function check(name, cond, detail = '') {
  if (cond) {
    console.log(`  PASS  ${name}${detail ? ` (${detail})` : ''}`);
    passed++;
  } else {
    console.error(`  FAIL  ${name}${detail ? ` (${detail})` : ''}`);
    failed++;
  }
}

function deepFreeze(obj, seen = new WeakSet()) {
  if (!obj || typeof obj !== 'object' || seen.has(obj)) return obj;
  seen.add(obj);
  Object.freeze(obj);
  for (const k of Object.keys(obj)) {
    deepFreeze(obj[k], seen);
  }
  return obj;
}

console.log('=== WORLD 2026 v3.1.0 HUMAN CORE ACCEPTANCE & COUNTERFACTUAL SUITE ===');

// ---------------------------------------------------------------------------
// 1. Schema, Value Normalization (Sum = 100), Facets & Save Size Budget
// ---------------------------------------------------------------------------
const w0 = Engine.createInitialWorld(2026310);
const allNpcs = Object.values(w0.npcs).filter((n) => n.alive);
check('1.1 All living NPCs hydrated with npc.mind v31', allNpcs.length > 0 && allNpcs.every((n) => n.mind && n.mind.v === 31), `count=${allNpcs.length}`);

let allValuesSum100 = true;
let allTraitsInRange = true;
let allDrivesPresent = true;
for (const n of allNpcs) {
  const sum = Engine.MIND_VALUE_KEYS_V310.reduce((s, k) => s + (n.mind.values[k] || 0), 0);
  if (sum !== 100) allValuesSum100 = false;
  for (const tk of Engine.MIND_TRAIT_KEYS_V310) {
    const v = n.mind.traits[tk];
    if (!Number.isFinite(v) || v < 0 || v > 100) allTraitsInRange = false;
  }
  for (const dk of Engine.MIND_DRIVE_KEYS_V310) {
    if (!n.mind.drives[dk] || !Number.isFinite(n.mind.drives[dk].deficit)) allDrivesPresent = false;
  }
}
check('1.2 All NPC 8-values sum to exactly 100', allValuesSum100);
check('1.3 All NPC 11-traits within [0..100]', allTraitsInRange);
check('1.4 All NPC 8-organic drives present', allDrivesPresent);

const sampleNpc = allNpcs[0];
const facets = Engine.deriveMindFacetsV310(sampleNpc);
check('1.5 deriveMindFacetsV310 returns complete facets', Boolean(facets && Number.isFinite(facets.displayedEQ) && Number.isFinite(facets.effectiveIntegrity) && facets.archetypeLabel), `EQ=${facets?.displayedEQ}, effInt=${facets?.effectiveIntegrity}`);

const saveBytes = Buffer.byteLength(JSON.stringify(w0), 'utf8');
const saveMB = saveBytes / (1024 * 1024);
check('1.6 Initial World JSON size well within 50 MB budget', saveMB < 50, `${saveMB.toFixed(2)} MB`);

// ---------------------------------------------------------------------------
// 2. 400-Trial Counterfactuals: Leader A (Technocrat) vs Leader B (Glory Hawk) vs Leader C (B + Defeat Memory)
// ---------------------------------------------------------------------------
const cfWorld = Engine.createInitialWorld(2026311);
const cfState = Object.values(cfWorld.states)[0];
const baseLeader = Object.values(cfWorld.npcs).find((n) => n.alive && n.stateId === cfState.id && n.positionId === 'HEAD_OF_STATE') || Object.values(cfWorld.npcs)[0];

const warPeaceOptions = [
  {
    id: 'launch_war',
    labelTh: 'เปิดศึกชิงดินแดน',
    salience: 75,
    appeals: { glory: 48, order: 14, prosperity: -34, autonomy: 20, legacy: 28, justice: -12 },
    tags: { risk: 58, force: 85, public: 1, years: 0, habitId: 'launch_war' },
    relievesDrives: { honor: 45, power: 30, security: -15 }
  },
  {
    id: 'trade_peace',
    labelTh: 'เจรจาการค้าและฟื้นฟูเศรษฐกิจ',
    salience: 75,
    appeals: { prosperity: 46, order: 20, glory: -8, justice: 18, legacy: 10 },
    tags: { risk: 15, force: 0, public: 1, years: 1, habitId: 'trade_peace' },
    relievesDrives: { wealth: 40, security: 22, purpose: 18 }
  }
];

function runCounterfactualTrials(setupFn, trials = 400) {
  let warCount = 0;
  for (let i = 0; i < trials; i++) {
    const npcClone = JSON.parse(JSON.stringify(baseLeader));
    setupFn(npcClone);
    const rng = new Engine.SeededRNG(900001 + i * 17);
    const res = Engine.evaluateOptionsV310(cfWorld, npcClone, 'war', warPeaceOptions, rng, { readOnly: true, noWait: true });
    if (res && res.actionId === 'launch_war') warCount++;
  }
  return warCount;
}

const warA = runCounterfactualTrials((n) => {
  Engine.Mind.applyPreset(cfWorld, n, 'TREASURY_TECHNOCRAT', true);
  n.mind.affect.stress = 20;
  n.mind.affect.hubris = 10;
  n.mind.memories = [];
}, 400);

const warB = runCounterfactualTrials((n) => {
  Engine.Mind.applyPreset(cfWorld, n, 'GLORY_SOLDIER', true);
  n.mind.affect.stress = 25;
  n.mind.affect.hubris = 65;
  n.mind.memories = [];
}, 400);

const warC = runCounterfactualTrials((n) => {
  Engine.Mind.applyPreset(cfWorld, n, 'GLORY_SOLDIER', true);
  n.mind.affect.stress = 25;
  n.mind.affect.hubris = 65;
  n.mind.memories = [];
  Engine.Mind.plantMemory(cfWorld, n, {
    type: 'defeat',
    valence: -95,
    importance: 95,
    permanent: true,
    valueTags: ['glory', 'order'],
    text: 'เคยพ่ายแพ้ยับเยินในสงครามชายแดน'
  });
}, 400);

check('2.1 400-Trial Counterfactual: Glory Hawk (B) chooses War >> Technocrat (A)', warB > warA + 100, `A=${warA}/400, B=${warB}/400`);
check('2.2 400-Trial Counterfactual: Defeat Memory (C) reduces War vs Glory Hawk (B)', warC < warB - 30, `B=${warB}/400, C=${warC}/400`);

// ---------------------------------------------------------------------------
// 3. Saint <-> Schemer Swap on evaluateNPCDecision20
// ---------------------------------------------------------------------------
const swapWorld = Engine.createInitialWorld(2026312);
const targetNpc = Object.values(swapWorld.npcs).find((n) => n.alive && n.positionId === 'HEAD_OF_STATE') || Object.values(swapWorld.npcs)[0];
let saintCorrupt = 0;
let saintReform = 0;
Engine.Mind.applyPreset(swapWorld, targetNpc, 'REFORMER', true);
targetNpc.mind.traits.integrity = 95;
targetNpc.mind.affect.integrityScar = 0;
targetNpc.mind.affect.stress = 15;
targetNpc.mind.redLines = ['NEVER_TAKE_DIRTY_BRIBE'];
Engine.syncLegacyNpcFieldsV310(swapWorld, targetNpc);
for (let i = 0; i < 80; i++) {
  const dec = Engine.evaluateNPCDecision20(swapWorld, targetNpc, new Engine.SeededRNG(5000 + i));
  if (dec && dec.action === 'corrupt_skim') saintCorrupt++;
  if (dec && (dec.action === 'reform' || dec.action === 'compromise')) saintReform++;
}

let schemerCorrupt = 0;
let schemerActions = new Set();
Engine.Mind.applyPreset(swapWorld, targetNpc, 'NATIONALIST', true);
targetNpc.mind.traits.integrity = 10;
targetNpc.mind.traits.cunning = 95;
targetNpc.mind.traits.ambition = 92;
targetNpc.mind.values = Engine.normalizeMindValuesV310({ order: 5, prosperity: 35, glory: 5, kin: 35, justice: 2, autonomy: 6, ideology: 6, legacy: 6 });
targetNpc.mind.affect.stress = 55;
targetNpc.mind.redLines = [];
Engine.syncLegacyNpcFieldsV310(swapWorld, targetNpc);
for (let i = 0; i < 80; i++) {
  const dec = Engine.evaluateNPCDecision20(swapWorld, targetNpc, new Engine.SeededRNG(5000 + i));
  if (dec) {
    schemerActions.add(dec.action);
    if (dec.action === 'corrupt_skim') schemerCorrupt++;
  }
}
check('3.1 Saint <-> Schemer Swap: Saint has 0 corrupt_skim', saintCorrupt === 0, `saintCorrupt=${saintCorrupt}/80, saintReform=${saintReform}/80`);
check('3.2 Saint <-> Schemer Swap: Schemer diverges from Saint (takes corrupt_skim)', schemerCorrupt > 0, `schemerCorrupt=${schemerCorrupt}/80, actions=[${[...schemerActions].join(',')}]`);

// ---------------------------------------------------------------------------
// 4. Intelligence 30 vs 90 (Bounded Rationality: seen vs ignoredBecauseUnseen)
// ---------------------------------------------------------------------------
const intelOptions = [
  { id: 'simple_patrol', labelTh: 'ลาดตระเวนปกติ', salience: 80, appeals: { order: 12 }, tags: { risk: 10 } },
  { id: 'tax_adjust', labelTh: 'ปรับภาษีเบื้องต้น', salience: 70, appeals: { prosperity: 14 }, tags: { risk: 15 } },
  { id: 'supply_reform', labelTh: 'ปฏิรูประบบส่งกำลัง', salience: 60, appeals: { order: 20, prosperity: 18 }, tags: { risk: 20 } },
  { id: 'grand_hedging', labelTh: 'ยุทธศาสตร์ถ่วงดุลหลายขั้ว', salience: 50, appeals: { autonomy: 32, prosperity: 26, legacy: 24 }, tags: { risk: 25 } },
  { id: 'deep_intel_trap', labelTh: 'แผนซ้อนแผนข่าวกรอง', salience: 40, appeals: { glory: 30, order: 28 }, tags: { risk: 35 } }
];
const lowIntelNpc = JSON.parse(JSON.stringify(baseLeader));
lowIntelNpc.mind.traits.intelligence = 30;
lowIntelNpc.intelligence = 30;
const highIntelNpc = JSON.parse(JSON.stringify(baseLeader));
highIntelNpc.mind.traits.intelligence = 90;
highIntelNpc.intelligence = 90;

const resLow = Engine.evaluateOptionsV310(cfWorld, lowIntelNpc, 'strategy', intelOptions, new Engine.SeededRNG(777), { noWait: true });
const resHigh = Engine.evaluateOptionsV310(cfWorld, highIntelNpc, 'strategy', intelOptions, new Engine.SeededRNG(777), { noWait: true });
check(
  '4.1 Intelligence 30 vs 90: Low Intel ignores more options while High Intel sees more',
  resLow.record.ignoredBecauseUnseen > 0 && resHigh.record.seen.length > resLow.record.seen.length,
  `lowSeen=${resLow.record.seen.length} (unseen=${resLow.record.ignoredBecauseUnseen}), highSeen=${resHigh.record.seen.length} (unseen=${resHigh.record.ignoredBecauseUnseen})`
);

// ---------------------------------------------------------------------------
// 5. High-Integrity & Sacred Red Line Veto = 0% Corrupt Selection
// ---------------------------------------------------------------------------
const vetoNpc = JSON.parse(JSON.stringify(baseLeader));
vetoNpc.mind.traits.integrity = 85;
vetoNpc.mind.affect.integrityScar = 0;
vetoNpc.mind.affect.stress = 12;
vetoNpc.mind.redLines = ['NEVER_TAKE_DIRTY_BRIBE'];
const vetoOpts = [
  { id: 'corrupt_skim', labelTh: 'ยักยอกงบ', salience: 90, tags: { corrupt: 85, risk: 20 }, violatesRedLines: ['NEVER_TAKE_DIRTY_BRIBE'], appeals: { prosperity: 60, kin: 40 } },
  { id: 'clean_audit', labelTh: 'ตรวจสอบโปร่งใส', salience: 70, tags: { corrupt: 0, risk: 10 }, appeals: { justice: 18, order: 12 } }
];
let corruptChosen = 0;
let vetoLogged = 0;
for (let i = 0; i < 100; i++) {
  const r = Engine.evaluateOptionsV310(cfWorld, vetoNpc, 'governance', vetoOpts, new Engine.SeededRNG(12000 + i), { readOnly: true, noWait: true });
  if (r.actionId === 'corrupt_skim') corruptChosen++;
  if (r.record && r.record.vetoed.includes('corrupt_skim')) vetoLogged++;
}
check('5.1 Sacred Red Line & High-Integrity Veto: 0% corrupt chosen & 100% veto logged', corruptChosen === 0 && vetoLogged === 100, `chosen=${corruptChosen}/100, vetoed=${vetoLogged}/100`);

// ---------------------------------------------------------------------------
// 6. Player Lock & integrityScar Separation across 365 Days
// ---------------------------------------------------------------------------
const lockWorld = Engine.createInitialWorld(2026313);
const lockNpc = Object.values(lockWorld.npcs).find((n) => n.alive && n.positionId === 'HEAD_OF_STATE') || Object.values(lockWorld.npcs)[0];
Engine.applyPlayerEditCascade(lockWorld, 'npc', lockNpc.id, {
  mindTraits: { ambition: 10, integrity: 90 }
});
lockNpc.mind.affect.stress = 92;
lockNpc.mind.affect.integrityScar = 0;

for (let d = 0; d < 365; d++) {
  if (d % 15 === 0) lockNpc.mind.affect.stress = 92;
  Engine.stepDay(lockWorld);
}
const postLockFacets = Engine.deriveMindFacetsV310(lockNpc);
check('6.1 Player-locked ambition stays 10 after 365 days', lockNpc.mind.traits.ambition === 10, `ambition=${lockNpc.mind.traits.ambition}`);
check('6.2 Player-locked base integrity stays 90 while integrityScar rises under prolonged stress', lockNpc.mind.traits.integrity === 90 && lockNpc.mind.affect.integrityScar > 0 && postLockFacets.effectiveIntegrity < 90, `base=${lockNpc.mind.traits.integrity}, scar=${lockNpc.mind.affect.integrityScar}, eff=${postLockFacets.effectiveIntegrity}`);
Engine.Mind.clearIntegrityScar(lockWorld, lockNpc);
check('6.3 clearIntegrityScar resets scar to 0', lockNpc.mind.affect.integrityScar === 0);

// ---------------------------------------------------------------------------
// 7. Vacant Head of State Guard -> 0 Autonomous War Declarations
// ---------------------------------------------------------------------------
const vacWorld = Engine.createInitialWorld(2026314);
const vacState = Object.values(vacWorld.states)[0];
for (const n of Object.values(vacWorld.npcs)) {
  if (n.stateId === vacState.id && n.positionId === 'HEAD_OF_STATE') {
    n.alive = false;
  }
}
const vacRes = Engine.evaluateStateCouncilV310(vacWorld, vacState.id, 'war', warPeaceOptions, new Engine.SeededRNG(333));
check('7.1 Vacant Head of State Guard blocks autonomous state council war', vacRes && vacRes.vacantHead === true && vacRes.choice === null, `vacantHead=${vacRes?.vacantHead}`);

// ---------------------------------------------------------------------------
// 8. Executive Council Aggregator: Autocracy vs Democracy Head Weighting
// ---------------------------------------------------------------------------
const councilWorld = Engine.createInitialWorld(2026315);
const stList = Object.values(councilWorld.states);
const demState = stList[0];
const autState = stList[1] || stList[0];
demState.regimeCategory = 'Liberal Democracy';
autState.regimeCategory = 'Military Autocracy';
const demCouncil = Engine.evaluateStateCouncilV310(councilWorld, demState.id, 'policy', warPeaceOptions, new Engine.SeededRNG(444));
const autCouncil = Engine.evaluateStateCouncilV310(councilWorld, autState.id, 'policy', warPeaceOptions, new Engine.SeededRNG(444));
check(
  '8.1 Executive Council: Autocracy headWeight > Democracy headWeight',
  !demCouncil.vacantHead && !autCouncil.vacantHead && autCouncil.headWeight > demCouncil.headWeight,
  `Autocracy=${autCouncil.headWeight}, Democracy=${demCouncil.headWeight}`
);

// ---------------------------------------------------------------------------
// 9. Echo Chamber / Yes-Men Distortion
// ---------------------------------------------------------------------------
const demHead = Object.values(councilWorld.npcs).find((n) => n.alive && n.stateId === demState.id && n.positionId === 'HEAD_OF_STATE');
const autHead = Object.values(councilWorld.npcs).find((n) => n.alive && n.stateId === autState.id && n.positionId === 'HEAD_OF_STATE');
demHead.mind.affect.paranoia = 10;
demHead.mind.traits.empathy = 85;
demHead.mind.quirks = [];
autHead.mind.affect.paranoia = 85;
autHead.mind.traits.empathy = 15;
autHead.mind.traits.integrity = 25;
autHead.mind.quirks = ['PARANOID', 'DOGMA_BOUND'];
const echoDem = Engine.computeEchoChamberPctV310(councilWorld, demHead);
const echoAut = Engine.computeEchoChamberPctV310(councilWorld, autHead);
check('9.1 Echo Chamber % significantly higher in paranoid Autocracy (>= 35%)', echoAut >= 35 && echoAut > echoDem + 20, `Aut=${echoAut}%, Dem=${echoDem}%`);

// ---------------------------------------------------------------------------
// 10. F4 Fix Verification: 365-Day Satisfaction Does Not Collapse
// ---------------------------------------------------------------------------
const aliveAfter365 = Object.values(lockWorld.npcs).filter((n) => n.alive);
const collapsedCount = aliveAfter365.filter((n) => (n.satisfaction ?? 50) < 10).length;
const collapsedPct = (collapsedCount / Math.max(1, aliveAfter365.length)) * 100;
check('10.1 F4 Fix: After 365 days, < 15% of living NPCs have satisfaction < 10', collapsedPct < 15, `collapsed=${collapsedCount}/${aliveAfter365.length} (${collapsedPct.toFixed(1)}%)`);

// ---------------------------------------------------------------------------
// 11. Planted Betrayal Memory Updates Grudge & Lowers Trust
// ---------------------------------------------------------------------------
const memWorld = Engine.createInitialWorld(2026316);
const npcsPair = Object.values(memWorld.npcs).filter((n) => n.alive).slice(0, 2);
const victim = npcsPair[0];
const betrayer = npcsPair[1];
Engine.Mind.plantMemory(memWorld, victim, {
  type: 'betrayal',
  valence: -90,
  importance: 95,
  actorIds: [betrayer.id],
  text: `${betrayer.name} หักหลังกลางสภา`
});
const relAfter = (victim.mind.relations || []).find((r) => r.targetId === betrayer.id);
check('11.1 Planted betrayal memory raises grudge & lowers trust immediately', Boolean(relAfter && relAfter.grudge >= 25 && relAfter.trust < 50), `trust=${relAfter?.trust}, grudge=${relAfter?.grudge}`);

// ---------------------------------------------------------------------------
// 12. Determinism Check: 2 Identical Seeds over 180 Days = 0 Diff
// ---------------------------------------------------------------------------
const detA = Engine.createInitialWorld(2026319);
const detB = Engine.createInitialWorld(2026319);
for (let d = 0; d < 180; d++) {
  Engine.stepDay(detA);
  Engine.stepDay(detB);
}
const sampleIds = Object.keys(detA.npcs).slice(0, 20);
let detMatches = true;
for (const id of sampleIds) {
  const a = detA.npcs[id];
  const b = detB.npcs[id];
  if (!a || !b || JSON.stringify(a.mind) !== JSON.stringify(b.mind)) {
    detMatches = false;
    break;
  }
}
check('12.1 180-Day Determinism: identical seeds yield byte-identical npc.mind across sample', detMatches && detA.tick === detB.tick, `tick=${detA.tick}`);

// ---------------------------------------------------------------------------
// 13. Deep-Freeze Observer Read-Only Purity
// ---------------------------------------------------------------------------
const frozenWorld = deepFreeze(Engine.createInitialWorld(2026320));
const frozenNpc = Object.values(frozenWorld.npcs)[0];
let freezeOk = true;
try {
  const ff = Engine.deriveMindFacetsV310(frozenNpc);
  const fe = Engine.computeEchoChamberPctV310(frozenWorld, frozenNpc);
  if (!ff || !Number.isFinite(fe)) freezeOk = false;
} catch (err) {
  freezeOk = false;
  console.error('Freeze error:', err);
}
check('13.1 Deep-Freeze Read-Only Purity: deriveMindFacetsV310 & computeEchoChamberPctV310 = 0 mutations', freezeOk);

console.log(`\nHuman Core v3.1 Acceptance Summary: ${passed} PASS, ${failed} FAIL`);
process.exit(failed === 0 ? 0 : 1);
