#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');
const REPO = path.resolve(__dirname, '..');
const engSrc = fs.readFileSync(path.join(REPO, 'src', 'engine.js'), 'utf8');
const E = require('../src/engine.js');
let pass = 0, fail = 0;
function check(name, cond, detail = '') {
  if (cond) {
    pass++;
    console.log(`  PASS  ${name}${detail ? ` (${detail})` : ''}`);
  } else {
    fail++;
    console.error(`  FAIL  ${name}${detail ? ` (${detail})` : ''}`);
  }
}

console.log('=== PR-206 REGRESSION SUITE ===');

// 1. Static checks for modulo deadlocks & ghost minister
check('No world.tick % 3 === 0 in evaluateWarCapitulations', !engSrc.includes('if (world.tick % 3 === 0) {\n        war.powerNow'));
check('No world.tick % 6 === 0 in runExileCycle', !engSrc.includes('if (hostWar && world.tick % 6 === 0)'));
check('No t % 30 === 28 in V270 stepDay', !engSrc.includes('if (t % 30 === 28) {\n      runQuarterlyMidLifeSwitchReviewV270'));
check('V270 stepDay runs quarterly MidLife at t % 90 === 28', /if \(t % 90 === 28\)\s*\{?\s*runQuarterlyMidLifeSwitchReviewV270/.test(engSrc));
check('V270 stepDay calls runInfluenceWebCycleV270', engSrc.includes('runInfluenceWebCycleV270(world, rng'));
check('No ghost COMMERCE_MINISTER in stepPoliticsCareerLadderV270', !engSrc.includes("npc.positionId = 'COMMERCE_MINISTER'"));
check('No hardcoded world.states.TH in Link 2', !engSrc.includes('const st = world.states.TH ||'));

// 2. Runtime: create fresh world and run 180 days to verify organic WEB_LINKS_V270 + youth + migration
const world = E.createInitialWorld(20260206);

// Test generateContextualNPC honors opts.name / firstName / lastName
const customNpc = E.generateContextualNPC(world, new E.SeededRNG(12345), {
  stateId: Object.keys(world.states)[0],
  name: 'Somchai Kiatisak',
  age: 35,
  track: 'political'
});
check('generateContextualNPC honors opts.name', customNpc.firstName === 'Somchai' && customNpc.lastName === 'Kiatisak', `${customNpc.name}`);

// Test Parliamentary Monarchy HOS protection in resolveLeadershipContestV260
const monarchSt = Object.values(world.states).find((s) => s && s.regimeCategory === 'Constitutional_Monarchy');
if (monarchSt) {
  const monarchIdBefore = monarchSt.positions.HEAD_OF_STATE;
  const rulingParty = Object.values(world.partyV260.parties).find((p) => p && p.stateId === monarchSt.id && p.status === 'RULING');
  if (rulingParty) {
    const startRes = E.startLeadershipContestV260(world, rulingParty.id, 'PR-206 test');
    if (startRes.ok) {
      E.resolveLeadershipContestV260(world, startRes.contest);
    }
    check('Constitutional_Monarchy HOS preserved after ruling party leadership contest', monarchSt.positions.HEAD_OF_STATE === monarchIdBefore, `HOS=${monarchSt.positions.HEAD_OF_STATE}`);
  }
}

// Test createPoliticalExile with DYNASTIC_CLAIMANT does not emit fake COUP
const coupsBefore = world.yearStats.coups;
const someSt = Object.values(world.states).find((s) => s && !s.isExiled);
const dummyClaimant = E.generateContextualNPC(world, new E.SeededRNG(999), { stateId: someSt.id, age: 30, track: 'political' });
const dynExile = E.createPoliticalExile(world, someSt, dummyClaimant, { kind: 'DYNASTIC_CLAIMANT' });
check('createPoliticalExile(DYNASTIC_CLAIMANT) succeeds without incrementing yearStats.coups', !!dynExile && world.yearStats.coups === coupsBefore, `coups=${world.yearStats.coups}`);

// Test Link 11 handles purged NPC & merges duplicate PUBLIC_FLOAT shares
const testComp = world.companies[0];
const origOwners = JSON.parse(JSON.stringify(testComp.ownersV270 || []));
testComp.ownersV270 = [
  { kind: 'NPC', npcId: 'PURGED_GHOST_NPC_999', name: 'Ghost', sharePct: 40 },
  { kind: 'PUBLIC_FLOAT', name: 'Float', sharePct: 60 }
];
const savedCeo = testComp.ceoId;
testComp.ceoId = null;
const link11Res = E.applyLinkDynastyYouthShareInheritanceV270(world);
check('Link 11 handles purged owner & merges shares', link11Res.count >= 1 && testComp.ownersV270.every((o) => o.npcId !== 'PURGED_GHOST_NPC_999'), `owners=${testComp.ownersV270.length}`);
testComp.ceoId = savedCeo;
testComp.ownersV270 = origOwners;

// Test Link 6 & Link 12 direct call determinism ([V2.7.0 #9])
const l6Direct = E.applyLinkScandalFounderConflictV270(world);
const l12Direct = E.applyLinkRivalExecutivePoachingV270(world);
check('Link 6 direct call returns count >= 1 ([V2.7.0 #9])', l6Direct.count >= 1, `count=${l6Direct.count}`);
check('Link 12 direct call returns count >= 1 ([V2.7.0 #9])', l12Direct.count >= 1, `count=${l12Direct.count}`);

// Test executeMidLifeSwitchV270 protects active HOS
const hosId = someSt.positions.HEAD_OF_STATE;
const hosNpc = world.npcs[hosId];
if (hosNpc && hosNpc.alive) {
  const swRes = E.executeMidLifeSwitchV270(world, hosNpc, 'POLITICIAN_TO_FOUNDER');
  check('executeMidLifeSwitchV270 rejects active HEAD_OF_STATE switch', swRes.ok === false, swRes.reason);
}

// Test convertYouthToNpcV270 links fatherId, siblingIds, parent children, and deep profile
const parentNpc = Object.values(world.npcs).find((n) => n && n.alive && n.kinV250 && n.kinV250.houseId);
if (parentNpc) {
  const y = E.spawnYouthRecordV270(world, parentNpc, null, { age: 21, rng: new E.SeededRNG(777) });
  y.age = 22;
  const adult = E.convertYouthToNpcV270(world, y, new E.SeededRNG(778));
  check('convertYouthToNpcV270 sets top-level fatherId & kinV250.fatherId', adult && adult.fatherId === parentNpc.id && adult.kinV250.fatherId === parentNpc.id);
  check('convertYouthToNpcV270 appends adult to parent kinV250.children', (parentNpc.kinV250.children || []).some((c) => c.npcId === adult.id));
  check('convertYouthToNpcV270 initializes deep profile & power model', !!(adult.personality && adult.powerSources));
}

// Test refugee IDP relocation when safe domestic cities exist
const multiCitySt = Object.values(world.states).find((s) => s && !s.isExiled && Object.values(world.cities).filter((c) => c.stateId === s.id).length >= 2);
const enemySt = Object.values(world.states).find((s) => s && !s.isExiled && s.id !== multiCitySt.id);
if (multiCitySt && enemySt) {
  E.setDiplomaticStatus(world, multiCitySt.id, enemySt.id, 'War');
  const stCities = Object.values(world.cities).filter((c) => c.stateId === multiCitySt.id);
  stCities.forEach((c) => { c.isFrontline = false; c.isOccupied = false; });
  stCities[0].isFrontline = true;
  stCities[0].threatLevel = 80;
  const safePopBefore = stCities[1].popM;
  E.runMigrationCycleV230(world, new E.SeededRNG(555));
  check('runMigrationCycleV230 relocates internal IDPs to safe domestic cities', stCities[1].popM > safePopBefore, `${safePopBefore} -> ${stCities[1].popM}`);
}

// Run 120 ticks and check WEB_LINKS_V270 organic firing + youth pruning + no undefined crashes
const w2 = E.createInitialWorld(20260999);
for (let d = 0; d < 120; d++) {
  E.stepDay(w2);
}
const fires = w2.entrepreneurV270?.linkFires || {};
const firedKeys = Object.keys(fires).filter((k) => fires[k] > 0);
check('Organic WEB_LINKS_V270 fire across 120-day simulation (>= 9 distinct links)', firedKeys.length >= 9, `fired=${firedKeys.length}: ${firedKeys.join(',')}`);
check('Converted youths pruned from world.youthV270', (w2.youthV270 || []).every((y) => y && !y.convertedNpcId), `remaining=${(w2.youthV270 || []).length}`);

// Check D17: holdParliamentSession V250 does not clobber coalitionSeats in V2.6.0 party state
const partySt = Object.values(w2.states).find((s) => s && !s.isExiled && s.partySystemV260 && s.parliament);
if (partySt) {
  const seatsBefore = partySt.parliament.coalitionSeats;
  E.holdParliamentSession(w2, partySt.id);
  check('holdParliamentSession V250 respects D17 (does not overwrite coalitionSeats directly)', partySt.parliament.coalitionSeats === seatsBefore, `seats=${seatsBefore}`);
}

console.log(`\nSummary: ${pass} PASS, ${fail} FAIL`);
process.exit(fail > 0 ? 1 : 0);
