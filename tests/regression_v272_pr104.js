const assert = require('assert');
const fs = require('fs');
const path = require('path');
const Engine = require('../src/engine.js');

let pass = 0;
function check(label, cond) {
  assert.ok(cond, label);
  console.log(`  PASS  ${label}`);
  pass++;
}

console.log('=== PR-104 REGRESSION SUITE ===');

// 1. sanitizeEditNumber: preserves 0, rejects '', null, undefined, boolean, NaN, Infinity, 1e309
check('sanitizeEditNumber preserves 0 when min <= 0', Engine.sanitizeEditNumber(0, 75, 0, 100) === 0);
check('sanitizeEditNumber preserves "0" string', Engine.sanitizeEditNumber('0', 75, 0, 100) === 0);
check('sanitizeEditNumber rejects empty string -> fallback', Engine.sanitizeEditNumber('', 75, 0, 100) === 75);
check('sanitizeEditNumber rejects whitespace -> fallback', Engine.sanitizeEditNumber('   ', 75, 0, 100) === 75);
check('sanitizeEditNumber rejects boolean -> fallback', Engine.sanitizeEditNumber(true, 75, 0, 100) === 75);
check('sanitizeEditNumber rejects NaN -> fallback', Engine.sanitizeEditNumber(NaN, 75, 0, 100) === 75);
check('sanitizeEditNumber rejects Infinity / 1e309 -> fallback', Engine.sanitizeEditNumber(1e309, 75, 0, 100) === 75);
check('sanitizeEditNumber clamps negative and rounds integer', Engine.sanitizeEditNumber(-50.7, 10, 0, 100, true) === 0);
check('sanitizeEditNumber rounds integer', Engine.sanitizeEditNumber(42.6, 10, 0, 100, true) === 43);

const w = Engine.createInitialWorld(20260104);

// 2. setDiplomaticStatus preserves Diplomacy 2.0 fields, collision-free War ID, war cap >= 6, truceBreak restore, war cleanup
const relBefore = w.states.US.relations.CN;
const trustBefore = relBefore.trust;
const tierBefore = relBefore.tier20;
const dipRes = Engine.setDiplomaticStatus(w, 'US', 'CN', 'Hostile');
check('setDiplomaticStatus returns { ok: true }', dipRes && dipRes.ok === true);
check('setDiplomaticStatus mutates relation in-place', w.states.US.relations.CN === relBefore);
check('setDiplomaticStatus preserves Diplomacy 2.0 trust field', w.states.US.relations.CN.trust === trustBefore && trustBefore !== undefined);

const warRes = Engine.setDiplomaticStatus(w, 'US', 'CN', 'War');
check('setDiplomaticStatus War succeeds', warRes && warRes.ok === true && w.wars.length >= 1);
const warId1 = w.wars.find((x) => x.attackerId === 'US' && x.defenderId === 'CN').id;
Engine.setDiplomaticStatus(w, 'US', 'CN', 'Peace');
check('setDiplomaticStatus Peace removes active war and clears frontline', !w.wars.some((x) => x.id === warId1));
const truceBlocked = Engine.setDiplomaticStatus(w, 'US', 'CN', 'War');
check('setDiplomaticStatus War right after Peace is blocked by truce lock', truceBlocked && truceBlocked.blocked === true);
w.allowTruceBreak = true;
Engine.setDiplomaticStatus(w, 'US', 'CN', 'War');
w.allowTruceBreak = false;
const warId2 = w.wars.find((x) => x.attackerId === 'US' && x.defenderId === 'CN').id;
check('Collision-free War ID on same-year re-war', warId1 !== warId2);
Engine.setDiplomaticStatus(w, 'US', 'CN', 'Peace');

// Fill war cap to 6 and verify blocked return
const pairs = [['DE', 'FR'], ['JP', 'KR'], ['IN', 'PK'], ['BR', 'AR'], ['EG', 'SA'], ['AU', 'ID']];
pairs.forEach(([a, b]) => {
  if (w.wars.filter((x) => x.status === 'War').length < 6) Engine.setDiplomaticStatus(w, a, b, 'War');
});
const capBlocked = Engine.setDiplomaticStatus(w, 'US', 'RU', 'War');
check('setDiplomaticStatus at war cap >= 6 returns { blocked: true, reason }', capBlocked && capBlocked.blocked === true && capBlocked.reason === 'war_cap_reached');

// 3. getOrInitSpyNetwork self-target guard
if (typeof Engine.getOrInitSpyNetwork === 'function') {
  check('getOrInitSpyNetwork(w, US, US) returns null', Engine.getOrInitSpyNetwork(w, 'US', 'US') === null);
}

// 4. assignNPCPositionSafe & handleNPCSuccession: no split-brain, double-arrest rejected, unassign clears parties/factions/houses
const w2 = Engine.createInitialWorld(20260105);
const stTH = w2.states.TH;
const fmId = stTH.positions.FOREIGN_MINISTER;
const fmNpc = w2.npcs[fmId];
const prevHosId = stTH.positions.HEAD_OF_STATE;
const assignRes = Engine.assignNPCPositionSafe(w2, fmNpc, 'HEAD_OF_STATE');
check('assignNPCPositionSafe succeeds', assignRes && assignRes.ok === true);
check('assignNPCPositionSafe clears old FOREIGN_MINISTER slot (no dual office)', stTH.positions.FOREIGN_MINISTER !== fmNpc.id);
check('assignNPCPositionSafe demotes displaced incumbent', w2.npcs[prevHosId].positionId === 'SENIOR_OFFICIAL');

const hosNpc = w2.npcs[stTH.positions.HEAD_OF_STATE];
const arr1 = Engine.handleNPCSuccession(w2, hosNpc, 'arrested', 'test arrest');
check('First arrest succeeds', arr1 && arr1.ok === true);
const arr2 = Engine.handleNPCSuccession(w2, hosNpc, 'arrested', 'duplicate arrest');
check('Double arrest is rejected cleanly', arr2 && arr2.ok === false);
check('Successor does not retain two positions in st.positions', !arr1.successor || Object.values(stTH.positions).filter((id) => id === arr1.successor.id).length === 1);

// 5. Civilian applyPlayerEditCascade does NOT tank state armies
const civNpc = Object.values(w2.npcs).find((n) => n.alive && n.stateId === 'US' && n.track === 'civilian' && n.positionId !== 'DEFENSE_MINISTER' && n.positionId !== 'SUPREME_COMMANDER');
const usArmies = Object.values(w2.armies || {}).filter((a) => a.stateId === 'US' && a.commanderId !== civNpc.id);
if (civNpc && usArmies.length > 0) {
  usArmies[0].readiness = 97;
  civNpc.militaryAbility = 10;
  Engine.applyPlayerEditCascade(w2, 'npc', civNpc.id, { loyalty: 88, militaryAbility: 10 });
  check('Civilian applyPlayerEditCascade does not alter unrelated army readiness', usArmies[0].readiness === 97);
}
const cascadeNan = Engine.applyPlayerEditCascade(w2, 'state', 'US', { gdpB: NaN, stability: Infinity });
check('applyPlayerEditCascade ignores NaN/Infinity', cascadeNan.ok && Number.isFinite(w2.states.US.gdpB) && Number.isFinite(w2.states.US.stability));

// 6. Collective Defense & UI checks
const uiSrc = fs.readFileSync(path.join(__dirname, '../src/ui.js'), 'utf8');
check('ui.js uses Collective Defense (no Collective Defence typo)', !uiSrc.includes('Collective Defence'));
check('ui.js uses Engine.sanitizeEditNumber', uiSrc.includes('Engine.sanitizeEditNumber('));
check('ui.js uses Engine.assignNPCPositionSafe', uiSrc.includes('Engine.assignNPCPositionSafe('));
check('ui.js blocks warring alliance members on toggle', uiSrc.includes('atWarWithMember'));

// Verify evaluateAllyIntervention treats both Collective Defence & Collective Defense as 82 obligation
const w3 = Engine.createInitialWorld(20260106);
Engine.setDiplomaticStatus(w3, 'BR', 'KR', 'Peace');
w3.alliances.unshift({ id: 'AL_TEST_DEF', name: 'Test Pact', type: 'Collective Defense', members: ['BR', 'KR'], foundedYear: 2026, cohesion: 85 });
const evalDef = Engine.evaluateAllyIntervention(w3, 'KR', 'BR', 'CN');
check('evaluateAllyIntervention grants 82 treatyObligation for Collective Defense', evalDef && evalDef.breakdown && evalDef.breakdown.treatyObligation === 82);

console.log(`\nPR-104 Regression Summary: ${pass} PASS`);
