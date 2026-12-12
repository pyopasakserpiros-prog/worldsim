'use strict';
const Engine = require('../src/engine.js');

let passed = 0;
let failed = 0;
function assert(cond, msg) {
  if (cond) {
    passed++;
    console.log(`  PASS  ${msg}`);
  } else {
    failed++;
    console.error(`  FAIL  ${msg}`);
  }
}

console.log('=== PR-303 REGRESSION SUITE (Zero Magic Spawns/Rubber-Bands + Reactive Threat AI) ===');

// 1. advanceNuclearProgram refuses when treasury < 55 (no magic += 60 bond)
const w1 = Engine.createInitialWorld(2026311);
w1.states.VN.treasuryB = 20;
const nucFail = Engine.advanceNuclearProgram(w1, 'VN');
assert(nucFail && nucFail.ok === false, 'advanceNuclearProgram refuses when treasuryB < 55');
assert(w1.states.VN.treasuryB === 20, `advanceNuclearProgram never grants magic bond (treasuryB stayed ${w1.states.VN.treasuryB})`);

// 2. executeAllianceConcreteAidV210 strict conservation of treasury & troops
const w2 = Engine.createInitialWorld(2026312);
const al = (w2.alliances || []).find((a) => a.members && a.members.length >= 2);
const m0 = w2.states[al.members[0]];
const m1 = w2.states[al.members[1]];
const sumTreasBefore = +(m0.treasuryB + m1.treasuryB).toFixed(1);
const totalTroopsBefore = Object.values(w2.camps).filter((c) => c.stateId === m0.id || c.stateId === m1.id).reduce((s, c) => s + (c.troops || 0), 0);
const aidRes = Engine.executeAllianceConcreteAidV210(w2, al.id, 'military_troops_and_weapons', m1.id);
const donorId = aidRes.donorId;
const donorSt = w2.states[donorId];
const sumTreasAfter = +(donorSt.treasuryB + m1.treasuryB).toFixed(1);
const sumTreasPairBefore = donorId === m0.id ? sumTreasBefore : null;
const totalTroopsAfter = Object.values(w2.camps).filter((c) => c.stateId === donorId || c.stateId === m1.id).reduce((s, c) => s + (c.troops || 0), 0);
const totalTroopsPairBefore = donorId === m0.id ? totalTroopsBefore : null;
assert(aidRes && aidRes.ok === true, `executeAllianceConcreteAidV210 succeeds cleanly (donor=${donorId} -> rec=${m1.id})`);
if (sumTreasPairBefore !== null) {
  assert(Math.abs(sumTreasAfter - sumTreasPairBefore) < 0.2, `Alliance military aid conserves total treasury (${sumTreasPairBefore} -> ${sumTreasAfter})`);
  assert(totalTroopsAfter === totalTroopsPairBefore, `Alliance military aid conserves total troops via redeployment (${totalTroopsPairBefore} -> ${totalTroopsAfter})`);
} else {
  assert(Number.isFinite(donorSt.treasuryB) && Number.isFinite(m1.treasuryB), 'Alliance military aid keeps finite treasuries');
}

// 3. evaluateWarCapitulations allows organic white peace on mutual exhaustion without arbitrary 360-day timer
const w3 = Engine.createInitialWorld(2026313);
Engine.setDiplomaticStatus(w3, 'TH', 'VN', 'War');
const war3 = w3.wars.find((w) => w.status === 'War' && ((w.attackerId === 'TH' && w.defenderId === 'VN') || (w.attackerId === 'VN' && w.defenderId === 'TH')));
assert(!!war3, 'War created between TH and VN');
war3.startTick = 1;
w3.tick = 60; // < 180 and < 360!
w3.states.TH.warExhaustion = 88;
w3.states.VN.warExhaustion = 88;
// Simulate severe collapse or mutual exhaustion past 45 days
Engine.evaluateWarCapitulations(w3, new Engine.SeededRNG(1234));
assert(war3.status !== 'War', `Organic white peace triggers at age=60 on mutual exhaustion (88/88) without 360-day lock (status=${war3.status})`);

// 4. calculateStateThreatPerceptionsV210 reacts to nuclear & treasury surges
const w4 = Engine.createInitialWorld(2026314);
Engine.calculateStateThreatPerceptionsV210(w4);
const threatBefore = w4.states.TH.threatPerception.VN || 0;
w4.states.VN.nuclear = w4.states.VN.nuclear || { warheads: 0, programProgress: 0, defcon: 5, sanctionedBy: [] };
w4.states.VN.nuclear.warheads = 30;
w4.states.VN.treasuryB = 1200;
w4.states.TH.relations.VN = w4.states.VN.relations.TH = { score: 45, status: 'Peace', borderTension: 25 };
Engine.calculateStateThreatPerceptionsV210(w4);
const threatAfter = w4.states.TH.threatPerception.VN || 0;
assert(threatAfter > threatBefore + 15, `Threat perception spikes on nuclear+treasury surge (${threatBefore} -> ${threatAfter})`);

// 5. formTargetedResistanceCoalitionV210 allows peer powers (no gdpB < target * 0.85 blocker)
const w5 = Engine.createInitialWorld(2026315);
// Target a small state LA — all larger peers have gdpB > LA.gdpB * 0.85!
w5.states.LA.nuclear = { warheads: 40, programProgress: 100, defcon: 2, sanctionedBy: [] };
Engine.calculateStateThreatPerceptionsV210(w5);
const coalRes = Engine.formTargetedResistanceCoalitionV210(w5, 'LA');
assert(coalRes && coalRes.ok === true && coalRes.alliance.members.length >= 2, `Peer/larger powers can form resistance coalition against smaller nuclear threat (${coalRes?.alliance?.members?.join(',')})`);

// 6. applyPlayerEditCascade nuclear surge triggers neighbor relation drop + proliferation sanctions + coalition
const w6 = Engine.createInitialWorld(2026316);
const relBeforeEdit = w6.states.TH.relations.VN.score;
w6.states.TH.relations.VN.status = 'Peace';
w6.states.VN.relations.TH.status = 'Peace';
const editRes = Engine.applyPlayerEditCascade(w6, 'state', 'VN', { nuclearWarheads: 35, policy: 'Expansionist' });
assert(editRes && editRes.ok === true, 'applyPlayerEditCascade state nuclear surge succeeds');
const relAfterEdit = w6.states.TH.relations.VN.score;
assert(relAfterEdit < relBeforeEdit, `Edit Hub nuclear surge drops neighbor TH relation (${relBeforeEdit} -> ${relAfterEdit})`);
assert((w6.states.VN.nuclear?.sanctionedBy || []).length > 0, `Edit Hub nuclear surge triggers major-power sanctions (${(w6.states.VN.nuclear?.sanctionedBy || []).join(',')})`);

// 7. applyPlayerEditCascade city transfer enforces single-capital invariant
const w7 = Engine.createInitialWorld(2026317);
const vnCap = Object.values(w7.cities).find((c) => c.stateId === 'VN' && c.isCapital);
assert(!!vnCap, 'Found VN capital city');
Engine.applyPlayerEditCascade(w7, 'city', vnCap.id, { stateId: 'TH', isCapital: true });
const thCaps = Object.values(w7.cities).filter((c) => c.stateId === 'TH' && c.isCapital);
const vnCaps = Object.values(w7.cities).filter((c) => c.stateId === 'VN' && c.isCapital);
assert(thCaps.length === 1, `Single-capital invariant held on target state TH (capitals=${thCaps.length})`);
assert(vnCaps.length === 1, `Single-capital invariant promoted new capital on origin state VN (capitals=${vnCaps.length})`);

// 8. 120-tick smoke test post PR-303
const w8 = Engine.createInitialWorld(2026318);
for (let d = 0; d < 120; d++) Engine.stepDay(w8);
const anyNaN = Object.values(w8.states).some((s) => !Number.isFinite(s.gdpB) || !Number.isFinite(s.treasuryB));
assert(!anyNaN, '120-tick post-PR-303 simulation runs with 0 NaN and 0 exceptions');

console.log(`\nSummary: ${passed} PASS, ${failed} FAIL`);
process.exit(failed > 0 ? 1 : 0);
