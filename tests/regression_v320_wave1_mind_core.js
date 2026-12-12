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

console.log('=== WORLD 2026 v3.2.0 WAVE 1: HUMAN CORE KERNEL & TELEMETRY REGRESSION ===');

// 1. isAtWar schema fix: active war (status === 'War', no w.active) raises stress & drives.security
const wWar = Engine.createInitialWorld(2026401);
const stateIds = Object.keys(wWar.states);
const stA = wWar.states[stateIds[0]];
const stB = wWar.states[stateIds[1]];
const headA = Object.values(wWar.npcs).find((n) => n.alive && n.stateId === stA.id && n.positionId === 'HEAD_OF_STATE');
headA.mind.affect.stress = 15;
headA.mind.drives.security.deficit = 15;
wWar.wars.push({ id: 'W_TEST_1', attackerId: stA.id, defenderId: stB.id, status: 'War', startTick: 1 });
Engine.Mind.updateAffectAndDrives(wWar, headA);
check('1.1 Active war (status=War, no w.active) raises leader stress & security drive',
  headA.mind.affect.stress > 15 && headA.mind.drives.security.deficit > 15,
  `stress=${headA.mind.affect.stress}, security=${headA.mind.drives.security.deficit}`);

// 2. Target-ID resolution: passing State ID matches Head of State NPC ID in mind.relations & Veto 2
const headB = Object.values(wWar.npcs).find((n) => n.alive && n.stateId === stB.id && n.positionId === 'HEAD_OF_STATE');
const resolved = Engine.Mind.resolveTargets(wWar, [stB.id]);
check('2.1 resolveTargets maps State ID to State ID + Head/Commander NPC IDs',
  resolved.includes(stB.id) && headB && resolved.includes(headB.id),
  `resolved=${resolved.join(',')}`);

// Test Veto 2 triggers when force >= 70 targets state whose leader has warmth > 70 & grudge < 30
headA.mind.relations = [{ targetId: headB.id, warmth: 88, trust: 85, respect: 80, fear: 0, debt: 10, grudge: 0 }];
headA.mind.memories = [];
const vetoWarRes = Engine.evaluateOptionsV310(wWar, headA, 'war', [
  { id: 'attack_friend', labelTh: 'บุกมิตรรัก', salience: 90, appeals: { glory: 40 }, tags: { force: 85, risk: 30 }, targets: [stB.id] },
  { id: 'talk_friend', labelTh: 'เจรจา', salience: 60, appeals: { order: 10 }, tags: { force: 0, risk: 5 }, targets: [stB.id] }
], new Engine.SeededRNG(101), { readOnly: true, noWait: true });
check('2.2 Veto 2 blocks high-force action targeting State ID whose Head has warmth > 70',
  vetoWarRes && vetoWarRes.actionId === 'talk_friend' && vetoWarRes.record.vetoed.includes('attack_friend'),
  `chosen=${vetoWarRes?.actionId}, vetoed=[${vetoWarRes?.record?.vetoed?.join(',')}]`);

// 3. External satisfaction/grievance mutation is absorbed (not wiped) by syncLegacyNpcFieldsV310
const wSync = Engine.createInitialWorld(2026402);
const syncNpc = Object.values(wSync.npcs).find((n) => n.alive && n.positionId === 'HEAD_OF_STATE');
Engine.syncLegacyNpcFieldsV310(wSync, syncNpc);
const beforeStress = syncNpc.mind.affect.stress;
const beforeSec = syncNpc.mind.drives.security.deficit;
syncNpc.satisfaction = Math.max(5, syncNpc.satisfaction - 28);
syncNpc.grievance = Math.min(100, syncNpc.grievance + 28);
Engine.syncLegacyNpcFieldsV310(wSync, syncNpc);
check('3.1 syncLegacyNpcFieldsV310 absorbs external satisfaction drop / grievance spike into drives & stress',
  syncNpc.mind.affect.stress > beforeStress && syncNpc.mind.drives.security.deficit > beforeSec,
  `stress ${beforeStress}->${syncNpc.mind.affect.stress}, sec ${beforeSec}->${syncNpc.mind.drives.security.deficit}`);

// 4. Continuous moodPush (no discontinuous 0 -> -1 jump!)
const mZero = JSON.parse(JSON.stringify(syncNpc));
mZero.mind.affect.mood = 0;
const mMinus1 = JSON.parse(JSON.stringify(syncNpc));
mMinus1.mind.affect.mood = -1;
const mMinus80 = JSON.parse(JSON.stringify(syncNpc));
mMinus80.mind.affect.mood = -80;
const testForceOpt = [{ id: 'strike', labelTh: 'โจมตี', salience: 80, appeals: { glory: 20 }, tags: { force: 80, risk: 20 } }];
const u0 = Engine.evaluateOptionsV310(wSync, mZero, 'war', testForceOpt, null, { readOnly: true, noWait: true }).score;
const u1 = Engine.evaluateOptionsV310(wSync, mMinus1, 'war', testForceOpt, null, { readOnly: true, noWait: true }).score;
const u80 = Engine.evaluateOptionsV310(wSync, mMinus80, 'war', testForceOpt, null, { readOnly: true, noWait: true }).score;
check('4.1 moodPush is smooth and continuous (|U(-1) - U(0)| < 1.0 and U(-80) > U(-1) + 5)',
  Math.abs(u1 - u0) < 1.0 && (u80 - u1) > 5,
  `U(0)=${u0.toFixed(2)}, U(-1)=${u1.toFixed(2)}, U(-80)=${u80.toFixed(2)}`);

// 5. Previously dead fields now exert real weight (ideology6, confidence, NEPOTISTIC, beliefs)
const baseNpc = JSON.parse(JSON.stringify(syncNpc));
baseNpc.mind.quirks = [];
baseNpc.mind.beliefs = [];
baseNpc.mind.affect.confidence = 30;
const highConfNpc = JSON.parse(JSON.stringify(baseNpc));
highConfNpc.mind.affect.confidence = 92;
const riskOpt = [{ id: 'risky', labelTh: 'เสี่ยงสูง', salience: 80, appeals: { prosperity: 20 }, tags: { risk: 70, force: 0 } }];
const uLowConf = Engine.evaluateOptionsV310(wSync, baseNpc, 'econ', riskOpt, null, { readOnly: true, noWait: true }).score;
const uHighConf = Engine.evaluateOptionsV310(wSync, highConfNpc, 'econ', riskOpt, null, { readOnly: true, noWait: true }).score;
check('5.1 affect.confidence reduces perceived risk in evaluateOptionsV310',
  uHighConf > uLowConf + 2,
  `lowConf=${uLowConf.toFixed(2)}, highConf=${uHighConf.toFixed(2)}`);

const nepNpc = JSON.parse(JSON.stringify(baseNpc));
nepNpc.mind.quirks = ['NEPOTISTIC'];
const kinOpt = [{ id: 'kin_post', labelTh: 'ตั้งญาติ', salience: 80, appeals: { kin: 25 }, tags: { risk: 10 }, kinTarget: true }];
const uNoNep = Engine.evaluateOptionsV310(wSync, baseNpc, 'politics', kinOpt, null, { readOnly: true, noWait: true }).score;
const uNep = Engine.evaluateOptionsV310(wSync, nepNpc, 'politics', kinOpt, null, { readOnly: true, noWait: true }).score;
check('5.2 NEPOTISTIC quirk boosts kin-oriented option score',
  uNep >= uNoNep + 7,
  `noNep=${uNoNep.toFixed(2)}, nep=${uNep.toFixed(2)}`);

const belNpc = JSON.parse(JSON.stringify(baseNpc));
Engine.Mind.updateBelief(wSync, belNpc, 'war_risky', 85, 80);
const uNoBel = Engine.evaluateOptionsV310(wSync, baseNpc, 'war', testForceOpt, null, { readOnly: true, noWait: true }).score;
const uBel = Engine.evaluateOptionsV310(wSync, belNpc, 'war', testForceOpt, null, { readOnly: true, noWait: true }).score;
check('5.3 Organic belief (war_risky) lowers utility of forceful options',
  uBel < uNoBel - 3,
  `noBel=${uNoBel.toFixed(2)}, withBel=${uBel.toFixed(2)}`);

// 6. Live 365-Day World Telemetry Check (Tier 0-2 unfrozen, beliefs/habits/memories/relations synced, satisficing active, drives healthy)
const wSim = Engine.createInitialWorld(2026999);
for (let d = 0; d < 365; d++) Engine.stepDay(wSim);
const alive = Object.values(wSim.npcs).filter((n) => n && n.alive);
const t34 = alive.filter((n) => n.tier >= 3);
const t02 = alive.filter((n) => n.tier <= 2);

const t02WithBeliefs = t02.filter((n) => (n.mind?.beliefs || []).length > 0).length;
const allWithHabits = alive.filter((n) => (n.mind?.habits || []).length > 0).length;
const allWithNewMem = alive.filter((n) => (n.mind?.memories || []).some((m) => m && !String(m.id).startsWith('MEM_MIG_'))).length;
const mindRelCount = alive.filter((n) => (n.mind?.relations || []).length > 0).length;
const legRelCount = alive.filter((n) => (n.relationships || []).length > 0).length;
const t34ZeroStress = t34.filter((n) => (n.mind?.affect?.stress || 0) === 0).length;
const t34HighStress = t34.filter((n) => (n.mind?.affect?.stress || 0) >= 60).length;
const t34FloorPower = t34.filter((n) => (n.mind?.drives?.power?.deficit || 0) <= 6).length;

const logs = [];
for (const n of alive) for (const l of (n.mind?.log || [])) logs.push(l);
const aspPct = logs.length ? (logs.filter((l) => l.aspirationStopped).length / logs.length) * 100 : 0;
const driveDomCount = logs.filter((l) => (l.dominantTerms || []).includes('drive')).length;

check('6.1 Tier 0-2 NPCs are unfrozen (>= 70% build organic beliefs in 365d)',
  t02WithBeliefs / t02.length >= 0.70,
  `${t02WithBeliefs}/${t02.length} (${((t02WithBeliefs / t02.length) * 100).toFixed(1)}%)`);
check('6.2 Habits & new post-Day0 memories populate organically (> 0)',
  allWithHabits >= 100 && allWithNewMem >= 20,
  `habits=${allWithHabits}, newMem=${allWithNewMem}`);
check('6.3 mind.relations stays in 1:1 sync with legacy npc.relationships',
  Math.abs(mindRelCount - legRelCount) <= 5,
  `mindRel=${mindRelCount}, legRel=${legRelCount}`);
check('6.4 Affect stress no longer collapses to 0 and reaches crisis >= 60',
  t34ZeroStress === 0 && t34HighStress > 0,
  `zeroStress=${t34ZeroStress}, stress>=60=${t34HighStress}`);
check('6.5 Drives no longer collapse to floor (power <= 6 < 5%)',
  t34FloorPower / t34.length < 0.05,
  `floorPower=${t34FloorPower}/${t34.length}`);
check('6.6 Step 6 Satisficing active in healthy band (5%..45%)',
  aspPct >= 5 && aspPct <= 45,
  `aspirationStopped=${aspPct.toFixed(1)}%`);
check('6.7 DrivePull is an active dominant decision factor (>= 20% of decisions)',
  driveDomCount / Math.max(1, logs.length) >= 0.20,
  `driveDom=${driveDomCount}/${logs.length} (${((driveDomCount / Math.max(1, logs.length)) * 100).toFixed(1)}%)`);

console.log(`\nWave 1 Regression Summary: ${passed} PASS, ${failed} FAIL`);
process.exit(failed > 0 ? 1 : 0);
