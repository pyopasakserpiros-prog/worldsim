'use strict';

const assert = require('assert');
const Engine = require('../src/engine.js');

console.log('=== WORLD 2026 v3.2.0 WAVE 2: WAR, MILITARY & DIPLOMACY REGRESSION ===');

let pass = 0;
let fail = 0;
function check(cond, label, detail = '') {
  if (cond) {
    pass++;
    console.log(`  PASS  ${label}${detail ? ` (${detail})` : ''}`);
  } else {
    fail++;
    console.error(`  FAIL  ${label}${detail ? ` (${detail})` : ''}`);
  }
}

function fresh(seed = 20263202) {
  return Engine.createInitialWorld(seed);
}

// 1. captureCity initial policy (no more 'BALANCED':'BALANCED' no-op) + victory/defeat memory loop
{
  const w = fresh(20260201);
  const cnHead = w.npcs[w.states.CN.positions.HEAD_OF_STATE];
  const thHead = w.npcs[w.states.TH.positions.HEAD_OF_STATE];
  const thSup = w.npcs[w.states.TH.positions.SUPREME_COMMANDER];
  const cnSup = w.npcs[w.states.CN.positions.SUPREME_COMMANDER];

  // Case 1A: Conqueror with NEVER_ORDER_MASS_CRACKDOWN must not default to MARTIAL_LAW
  cnHead.mind.redLines = ['NEVER_ORDER_MASS_CRACKDOWN'];
  w.states.CN.policy = 'Militarist';
  const c1 = w.cities.CITY_TH_CNX;
  Engine.captureCity(w, c1.id, 'CN', null, { totalConquest: true });
  check(c1.occupationPolicy !== 'MARTIAL_LAW', '1.1 captureCity respects NEVER_ORDER_MASS_CRACKDOWN (no MARTIAL_LAW)', `policy=${c1.occupationPolicy}`);

  // Case 1B: Conqueror without red line and Militarist policy gets MARTIAL_LAW (fixing 'BALANCED':'BALANCED' no-op)
  cnHead.mind.redLines = [];
  const c2 = w.cities.CITY_TH_HDY || Object.values(w.cities).find((c) => c.stateId === 'TH' && !c.isCapital && c.id !== c1.id);
  Engine.captureCity(w, c2.id, 'CN', null, { totalConquest: true });
  check(c2.occupationPolicy === 'MARTIAL_LAW', '1.2 captureCity Militarist conqueror without red line sets MARTIAL_LAW', `policy=${c2.occupationPolicy}`);

  // Case 1C: Victory/defeat memory loop on both sides' Head & Commander
  const thHeadDefeat = thHead.mind.memories.some((m) => m.type === 'defeat' && m.actorIds.includes('CN'));
  const thSupDefeat = thSup && thSup.mind.memories.some((m) => m.type === 'defeat' && m.actorIds.includes('CN'));
  const cnHeadVictory = cnHead.mind.memories.some((m) => m.type === 'victory' && m.actorIds.includes('TH'));
  const cnSupVictory = cnSup && cnSup.mind.memories.some((m) => m.type === 'victory' && m.actorIds.includes('TH'));
  check(thHeadDefeat && thSupDefeat && cnHeadVictory && cnSupVictory,
    '1.3 captureCity records victory/defeat memories on both sides Head & Supreme Commander',
    `thH=${thHeadDefeat}, thS=${thSupDefeat}, cnH=${cnHeadVictory}, cnS=${cnSupVictory}`);
}

// 2. aiChooseOccupationPolicy & triggerCityRiot respect NEVER_ORDER_MASS_CRACKDOWN
{
  const w = fresh(20260202);
  const cnHead = w.npcs[w.states.CN.positions.HEAD_OF_STATE];
  cnHead.mind.redLines = ['NEVER_ORDER_MASS_CRACKDOWN'];
  cnHead.mind.traits.aggression = 85;
  w.states.CN.policy = 'Militarist';
  w.states.CN.treasuryB = 500;

  const city = w.cities.CITY_TH_CNX;
  Engine.captureCity(w, city.id, 'CN', null);
  city.unrest = 88;
  city.resentment = 60;
  city.occupationPolicy = 'BALANCED';

  w.aiSandbox = true;
  w.playerStateId = null;
  let martialPicks = 0;
  for (let i = 1; i <= 15; i++) {
    w.tick = i * 15;
    city.unrest = 75;
    city.resentment = 60;
    city.riotCooldownUntil = w.tick + 100;
    Engine.runOccupationTick(w, new Engine.SeededRNG(100 + i));
    if (city.occupationPolicy === 'MARTIAL_LAW') martialPicks++;
  }
  check(martialPicks === 0, '2.1 aiChooseOccupationPolicy (via runOccupationTick) never chooses MARTIAL_LAW under NEVER_ORDER_MASS_CRACKDOWN', `martialPicks=${martialPicks}/15, last=${city.occupationPolicy}`);

  // triggerCityRiot under AI sandbox must negotiate instead of crackling down
  w.aiSandbox = true;
  w.playerStateId = null;
  city.unrest = 90;
  city.riotCooldownUntil = 0;
  city.occupationPolicy = 'BALANCED';
  const beforeTre = w.states.CN.treasuryB;
  const beforeRes = city.resentment;
  w.tick = 401;
  Engine.runOccupationTick(w, new Engine.SeededRNG(42));
  // NEGOTIATE spends treasury and does NOT add +30 resentment; CRACKDOWN adds +30 resentment and spends 0 treasury
  check(w.states.CN.treasuryB < beforeTre && city.resentment <= beforeRes + 5,
    '2.2 triggerCityRiot chooses NEGOTIATE over CRACKDOWN under NEVER_ORDER_MASS_CRACKDOWN',
    `tre ${beforeTre}->${w.states.CN.treasuryB}, res ${beforeRes}->${city.resentment}`);
}

// 3. endWarPeace closes WAR_ commitments (no 4-slot leak) & records victory/defeat memories
{
  const w = fresh(20260203);
  Engine.setDiplomaticStatus(w, 'US', 'CN', 'War');
  const war = w.wars.find((x) => x.attackerId === 'US' && x.defenderId === 'CN');
  const usHead = w.npcs[w.states.US.positions.HEAD_OF_STATE];
  const usSup = w.npcs[w.states.US.positions.SUPREME_COMMANDER];
  const cnHead = w.npcs[w.states.CN.positions.HEAD_OF_STATE];
  const cnSup = w.npcs[w.states.CN.positions.SUPREME_COMMANDER];

  // Seed WAR_ commitments on all 4 leaders
  [usHead, usSup].forEach((n) => {
    n.mind.commitments.push({ id: 'WAR_US_CN', actionId: 'diplomacy.declare_war', targetId: 'CN', startedYear: 2026, weight: 70 });
  });
  [cnHead, cnSup].forEach((n) => {
    n.mind.commitments.push({ id: 'WAR_US_CN', actionId: 'diplomacy.declare_war', targetId: 'US', startedYear: 2026, weight: 70 });
  });

  Engine.endWarPeace(w, war, 'US', 'CN', 'REPARATIONS');
  const leaked = [usHead, usSup, cnHead, cnSup].filter((n) => n.mind.commitments.some((c) => c.id === 'WAR_US_CN')).length;
  const usWinMem = usHead.mind.memories.some((m) => m.type === 'victory' && m.actorIds.includes('CN'));
  const cnLoseMem = cnHead.mind.memories.some((m) => m.type === 'defeat' && m.actorIds.includes('US'));
  check(leaked === 0 && usWinMem && cnLoseMem,
    '3.1 endWarPeace closes WAR_ commitments on all 4 leaders & records victory/defeat memories',
    `leaked=${leaked}, usWin=${usWinMem}, cnLose=${cnLoseMem}`);
}

// 4. evaluateWarCapitulations respects NEVER_ACCEPT_FOREIGN_VASSALAGE & NEVER_SURRENDER_TO_RIVAL before total collapse
{
  const w = fresh(20260204);
  Engine.setDiplomaticStatus(w, 'CN', 'VN', 'War');
  const war = w.wars.find((x) => x.attackerId === 'CN' && x.defenderId === 'VN');
  const vnCities = Object.values(w.cities).filter((c) => c.stateId === 'VN' && !c.isCapital);
  // Capture 45% (2 of 5 cities) — enough to enter vassal check (>=0.4) but NOT totalCollapse (<0.55 & stability=26 > 20)
  const capCount = Math.max(1, Math.ceil(vnCities.length * 0.42));
  for (let i = 0; i < capCount && i < vnCities.length; i++) Engine.captureCity(w, vnCities[i].id, 'CN', war);
  w.tick = 900;
  war.startTick = 100;
  w.states.CN.policy = 'Expansionist';
  w.states.VN.policy = 'Militarist';
  w.states.VN.stability = 26;
  w.states.VN.warExhaustion = 82;
  w.states.VN.treasuryB = 200;
  war.startPower = { CN: 1000, VN: 1000 };
  // Keep powerLoss between 0.55 and 0.85 (not >= 0.90 total collapse)
  const vnHead = w.npcs[w.states.VN.positions.HEAD_OF_STATE];
  vnHead.mind.redLines = ['NEVER_ACCEPT_FOREIGN_VASSALAGE', 'NEVER_SURRENDER_TO_RIVAL'];
  Engine.evaluateWarCapitulations(w, new Engine.SeededRNG(7));
  check(!w.states.VN.vassalOf,
    '4.1 evaluateWarCapitulations respects NEVER_ACCEPT_FOREIGN_VASSALAGE before total collapse',
    `vassalOf=${w.states.VN.vassalOf}`);
}

// 5. aiDeclareWar Vacant Head Guard (no headless 45% fallback) & ally refusal betrayal memory
{
  const w = fresh(20260205);
  // Create a clean defense pact between TH and MY, then war against KH
  w.states.TH.relations.MY.status = 'Alliance';
  w.states.MY.relations.TH.status = 'Alliance';
  w.states.TH.relations.MY.score = 85;
  w.states.MY.relations.TH.score = 85;
  w.states.MY.relations.VN.status = 'Peace';
  w.states.VN.relations.MY.status = 'Peace';
  // Kill MY Head of State to test Vacant Head Guard
  const myHeadId = w.states.MY.positions.HEAD_OF_STATE;
  if (myHeadId && w.npcs[myHeadId]) w.npcs[myHeadId].alive = false;
  w.states.MY.positions.HEAD_OF_STATE = null;

  Engine.aiDeclareWar(w, w.states.TH, w.states.VN, 'test_vacant', new Engine.SeededRNG(11));
  const myJoinedWhileVacant = w.states.MY.relations.VN.status === 'War';
  check(!myJoinedWhileVacant, '5.1 aiDeclareWar Vacant Head Guard blocks headless ally from joining war', `MY_status=${w.states.MY.relations.VN.status}`);

  // Case 5B: Alive ally that refuses to join -> caller's Head of State records betrayal memory
  const w2 = fresh(20260206);
  w2.states.TH.relations.JP.status = 'Alliance';
  w2.states.JP.relations.TH.status = 'Alliance';
  w2.states.JP.relations.VN.status = 'Peace';
  w2.states.VN.relations.JP.status = 'Peace';
  const jpHead = w2.npcs[w2.states.JP.positions.HEAD_OF_STATE];
  // Make JP Head strongly warm to KH (Veto 2!) and remove NEVER_ABANDON_ALLIES so JP refuses
  jpHead.mind.redLines = [];
  jpHead.mind.relations = [{ targetId: 'VN', warmth: 92, trust: 88, respect: 80, grudge: 0, debt: 20 }];
  // Also make JP councilors prefer neutrality
  Object.values(w2.npcs).forEach((n) => {
    if (n.stateId === 'JP' && n.mind) {
      n.mind.redLines = [];
      n.mind.relations = [{ targetId: 'VN', warmth: 92, trust: 88, respect: 80, grudge: 0, debt: 20 }];
    }
  });
  Engine.aiDeclareWar(w2, w2.states.TH, w2.states.VN, 'test_betrayal', new Engine.SeededRNG(13));
  const thHead = w2.npcs[w2.states.TH.positions.HEAD_OF_STATE];
  const refused = w2.states.JP.relations.VN.status !== 'War';
  const hasBetrayal = thHead.mind.memories.some((m) => m.type === 'betrayal' && m.actorIds.includes('JP'));
  check(refused && hasBetrayal, '5.2 Ally refusal to join war records betrayal memory on caller Head of State', `refused=${refused}, hasBetrayal=${hasBetrayal}`);
}

// 6. evaluateStateAllianceMembershipV210 respects NEVER_ABANDON_ALLIES
{
  const w = fresh(20260207);
  const eu = (w.alliances || []).find((a) => a && a.members && a.members.includes('FR'));
  assert(eu, 'Expected EU alliance with FR');
  const frHead = w.npcs[w.states.FR.positions.HEAD_OF_STATE];
  frHead.mind.redLines = ['NEVER_ABANDON_ALLIES'];
  // Drive member support score below leave threshold (35) so leave evaluation runs
  if (eu.memberData && eu.memberData.FR) {
    eu.memberData.FR.leaderSupportScore = 10;
    eu.memberData.FR.publicSupportScore = 10;
  }
  w.tick = 400;
  Engine.evaluateStateAllianceMembershipV210(w, 'FR', new Engine.SeededRNG(17));
  check(eu.members.includes('FR'), '6.1 evaluateStateAllianceMembershipV210 respects NEVER_ABANDON_ALLIES (FR stays)', `stillMember=${eu.members.includes('FR')}`);
}

// 7. executeAllianceConcreteAidV210 ('auto') respects NEVER_CUT_MILITARY_CORE
{
  const w = fresh(20260208);
  const ally = (w.alliances || []).find((a) => a && a.members && a.members.length >= 2);
  assert(ally, 'Expected alliance with >=2 members');
  const recipId = ally.members[0];
  ally.members.forEach((mid) => {
    const mh = w.states[mid] && w.states[mid].positions && w.npcs[w.states[mid].positions.HEAD_OF_STATE];
    if (mh && mh.mind) mh.mind.redLines = ['NEVER_CUT_MILITARY_CORE'];
    if (w.states[mid]) w.states[mid].treasuryB = 400;
  });
  const res = Engine.executeAllianceConcreteAidV210(w, ally.id, 'auto', recipId);
  check(res && res.ok && res.aidType === 'financial_and_currency_aid',
    '7.1 executeAllianceConcreteAidV210 respects NEVER_CUT_MILITARY_CORE (chooses financial aid)',
    `aidType=${res && res.aidType}`);
}

// 8. temperamentV230 strong penalty for NEVER_SURRENDER_TO_RIVAL & NEVER_CEDE_TERRITORY
{
  const w = fresh(20260209);
  const head = w.npcs[w.states.TH.positions.HEAD_OF_STATE];
  head.mind.redLines = [];
  const baseTemp = Engine.temperamentV230(w, 'TH');
  head.mind.redLines = ['NEVER_SURRENDER_TO_RIVAL'];
  const rivalTemp = Engine.temperamentV230(w, 'TH');
  head.mind.redLines = ['NEVER_SURRENDER_TO_RIVAL', 'NEVER_CEDE_TERRITORY'];
  w.states.TH.lostCities = ['CITY_TH_CNX'];
  const lostTemp = Engine.temperamentV230(w, 'TH');
  check((baseTemp - rivalTemp) >= 14 && (rivalTemp - lostTemp) >= 10,
    '8.1 temperamentV230 applies strong red-line penalties for NEVER_SURRENDER_TO_RIVAL & NEVER_CEDE_TERRITORY',
    `base=${baseTemp}, +rival=${rivalTemp}, +cede=${lostTemp}`);
}

// 9. Treaty breach records permanent betrayal memory on victim Head & Foreign Minister
{
  const w = fresh(20260210);
  Engine.setDiplomaticStatus(w, 'TH', 'VN', 'Peace');
  w.summitV230.treaties.push({
    id: 'TREATY_TEST_BREACH',
    type: 'CEASEFIRE',
    partyA: 'TH',
    partyB: 'VN',
    status: 'ACTIVE',
    signedTick: 1,
    expiresTick: 500,
    _pendingBreachBy: 'TH'
  });
  w.tick = 30;
  Engine.runTreatyMonthlyCycleV230(w, new Engine.SeededRNG(21));
  const vnHead = w.npcs[w.states.VN.positions.HEAD_OF_STATE];
  const vnFm = w.npcs[w.states.VN.positions.FOREIGN_MINISTER];
  const headBetrayal = vnHead.mind.memories.some((m) => m.type === 'betrayal' && m.importance >= 85 && m.actorIds.includes('TH'));
  const fmBetrayal = !vnFm || vnFm.mind.memories.some((m) => m.type === 'betrayal' && m.importance >= 85 && m.actorIds.includes('TH'));
  check(headBetrayal && fmBetrayal,
    '9.1 Treaty breach records permanent betrayal memory (imp>=85) on victim Head & FM',
    `head=${headBetrayal}, fm=${fmBetrayal}`);
}

// 10. Trade war retaliation uses 'finance' council & records humiliation memory on target Head
{
  const w = fresh(20260211);
  const cnHead = w.npcs[w.states.CN.positions.HEAD_OF_STATE];
  cnHead.personality.aggression = 95;
  cnHead.mind.traits.aggression = 95;
  Engine.imposeTradeMeasureV230(w, 'US', 'CN', 3, 'test_tariff', new Engine.SeededRNG(23));
  w.tick = 30;
  Engine.runTradeWarMonthlyCycleV230(w, new Engine.SeededRNG(23));
  const hasHumiliation = cnHead.mind.memories.some((m) => m.type === 'humiliation' && m.actorIds.includes('US'));
  const hasFinanceDec = (cnHead.mind.log || []).some((d) => d.domain === 'finance');
  check(hasHumiliation && hasFinanceDec,
    '10.1 Trade war retaliation routes through finance council & records humiliation memory',
    `humiliation=${hasHumiliation}, financeCouncil=${hasFinanceDec}`);
}

// 11. Migration policy review routes through 'politics' council
{
  const w = fresh(20260212);
  w.states.DE.migrationV230.hostedM = 0;
  w.states.DE.migrationV230.xenophobia = 20;
  w.states.DE.migrationV230.fatigue = 15;
  w.states.DE.migrationV230.policy = 'QUOTA';
  w.states.DE.migrationV230.lastPolicyChangeTick = -999;
  w.tick = 90;
  Engine.runMigrationPolicyReviewV230(w, new Engine.SeededRNG(29));
  const deHead = w.npcs[w.states.DE.positions.HEAD_OF_STATE];
  const hasPoliticsDec = (deHead.mind.log || []).some((d) => d.domain === 'politics');
  check(hasPoliticsDec, '11.1 runMigrationPolicyReviewV230 routes through politics council', `politicsCouncil=${hasPoliticsDec}`);
}

// 12. Kernel clamping (relationPull/memoryPull) & defeat memory non-fallthrough on peaceful options
{
  const w = fresh(20260213);
  const head = w.npcs[w.states.JP.positions.HEAD_OF_STATE];
  // Plant 4 defeat memories and huge grudge on US + all US leaders
  const usIds = ['US', w.states.US.positions.HEAD_OF_STATE, w.states.US.positions.SUPREME_COMMANDER, w.states.US.positions.FOREIGN_MINISTER].filter(Boolean);
  head.mind.relations = usIds.map((id) => ({ targetId: id, warmth: -95, trust: 0, respect: 0, grudge: 95, debt: 0 }));
  for (let i = 0; i < 4; i++) {
    head.mind.memories.push({ id: `M_DEF_${i}`, type: 'defeat', year: 2026, importance: 90, valence: -90, actorIds: ['US'], valueTags: ['order', 'glory'], text: 'defeat' });
  }
  const r = Engine.evaluateOptionsV310(w, head, 'war', [
    { id: 'peace_opt', labelTh: 'peace', baseScore: 50, salience: 75, appeals: { order: 25, prosperity: 20 }, tags: { risk: 10, force: 0 } },
    { id: 'war_opt', labelTh: 'war', baseScore: 50, salience: 75, appeals: { glory: 25 }, tags: { risk: 50, force: 80 }, targets: ['US'] }
  ], new Engine.SeededRNG(31), { noWait: true });
  const peaceScored = r.scored.find((s) => s.opt.id === 'peace_opt');
  const warScored = r.scored.find((s) => s.opt.id === 'war_opt');
  const peaceMemTerm = (peaceScored.terms.find((t) => t.key === 'memory') || { val: 0 }).val;
  const warRelTerm = (warScored.terms.find((t) => t.key === 'relation' || t.key === 'grudge') || { val: 0 }).val;
  const warMemTerm = (warScored.terms.find((t) => t.key === 'memory') || { val: 0 }).val;
  check(peaceMemTerm === 0 && Math.abs(warRelTerm) <= 38.01 && Math.abs(warMemTerm) <= 42.01,
    '12.1 Defeat memory does not penalize peace & relationPull/memoryPull are clamped',
    `peaceMem=${peaceMemTerm.toFixed(1)}, warRel=${warRelTerm.toFixed(1)}, warMem=${warMemTerm.toFixed(1)}`);
}

// 13. 365-Day Live Telemetry & Determinism Check
{
  const wA = fresh(2026999);
  const wB = fresh(2026999);
  for (let d = 0; d < 365; d++) {
    Engine.stepDay(wA);
    Engine.stepDay(wB);
  }
  const domains = {};
  let totalDecsA = 0;
  Object.values(wA.npcs).forEach((n) => {
    if (!n.mind || !Array.isArray(n.mind.log)) return;
    n.mind.log.forEach((d) => {
      totalDecsA++;
      domains[d.domain] = (domains[d.domain] || 0) + 1;
    });
  });
  let totalDecsB = 0;
  Object.values(wB.npcs).forEach((n) => {
    if (n.mind && Array.isArray(n.mind.log)) totalDecsB += n.mind.log.length;
  });

  // Check zero leaked WAR_ commitments for non-active wars
  const activeWarKeys = new Set();
  (wA.wars || []).forEach((war) => {
    if (war.status === 'Active') {
      activeWarKeys.add(`WAR_${war.attackerId}_${war.defenderId}`);
      activeWarKeys.add(`WAR_${war.defenderId}_${war.attackerId}`);
    }
  });
  let leakedWarComms = 0;
  Object.values(wA.npcs).forEach((n) => {
    if (!n.alive || !n.mind || !Array.isArray(n.mind.commitments)) return;
    n.mind.commitments.forEach((c) => {
      if (c && typeof c.id === 'string' && c.id.startsWith('WAR_') && !activeWarKeys.has(c.id)) {
        leakedWarComms++;
      }
    });
  });

  const detSame = wA.wars.length === wB.wars.length && wA.chronicle.length === wB.chronicle.length && totalDecsA === totalDecsB;
  check(leakedWarComms === 0, '13.1 Zero leaked WAR_ commitments after 365 days', `leaked=${leakedWarComms}, domains=${JSON.stringify(domains)}`);
  check(detSame, '13.2 365-Day 100% Determinism preserved after Wave 2 wiring', `wars=${wA.wars.length}, decsA=${totalDecsA}, decsB=${totalDecsB}`);
}

console.log(`\nWave 2 Regression Summary: ${pass} PASS, ${fail} FAIL`);
process.exit(fail > 0 ? 1 : 0);
