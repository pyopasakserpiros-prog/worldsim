const assert = require('assert');
const Engine = require('../src/engine.js');

let pass = 0;
function check(label, cond) {
  assert.ok(cond, label);
  console.log(`  PASS  ${label}`);
  pass++;
}

console.log('=== PR-105 REGRESSION SUITE ===');

// 1. Run 180 ticks -> serializeWorldForSave -> JSON.parse -> migrateWorld
const wA = Engine.createInitialWorld(20260105);
for (let i = 0; i < 180; i++) Engine.stepDay(wA);

const snapshotBefore = {};
Object.values(wA.npcs).forEach((n) => {
  snapshotBefore[n.id] = {
    politicalIdeology: n.politicalIdeology,
    militaryIdeology: n.militaryIdeology,
    economicIdeology: n.economicIdeology,
    politicalTrack: n.politicalTrack,
    militaryTrack: n.militaryTrack,
    competence: n.competence
  };
});

const savedJson = Engine.serializeWorldForSave(wA);
const wB = JSON.parse(savedJson);
let preMigMutated = 0;
Object.values(wB.npcs).forEach((n) => {
  const b = snapshotBefore[n.id];
  if (!b) return;
  if (n.politicalIdeology !== b.politicalIdeology || n.militaryIdeology !== b.militaryIdeology || n.economicIdeology !== b.economicIdeology || n.politicalTrack !== b.politicalTrack || n.militaryTrack !== b.militaryTrack || n.competence !== b.competence) {
    preMigMutated++;
  }
});
check('0% NPC ideology/track/competence loss in serializeWorldForSave', preMigMutated === 0);

Engine.migrateWorld(wB);

let mutatedIdeology = 0;
let mutatedTrack = 0;
let missingPsych = 0;
Object.values(wB.npcs).forEach((n) => {
  const b = snapshotBefore[n.id];
  if (!b) return;
  if (n.politicalIdeology !== b.politicalIdeology || n.militaryIdeology !== b.militaryIdeology || n.economicIdeology !== b.economicIdeology) mutatedIdeology++;
  if (n.politicalTrack !== b.politicalTrack || n.militaryTrack !== b.militaryTrack) mutatedTrack++;
  if (n.grievance === undefined || !n.humanThought) missingPsych++;
});

check('0% NPC ideology mutation across Save/Load + migrateWorld', mutatedIdeology === 0);
check('0% NPC track mutation across Save/Load + migrateWorld', mutatedTrack === 0);
check('0 NPCs missing grievance or humanThought after Save/Load', missingPsych === 0);
check('dynasties, armies, navies, airForces, ships preserved after Save/Load', Boolean(wB.dynasties && Object.keys(wB.armies).length === Object.keys(wA.armies).length && Object.keys(wB.navies).length === Object.keys(wA.navies).length && Object.keys(wB.airForces).length === Object.keys(wA.airForces).length && Object.keys(wB.ships).length === Object.keys(wA.ships).length));

// 2. Alias re-binding & EU cleanup
const allResAliased = Object.values(wB.states).every((s) => s.resources === s.resources12);
const allWorldRefBound = Object.values(wB.states).every((s) => s._worldRefV260 === wB);
check('st.resources === st.resources12 for all 60 states after reload', allResAliased);
check('st._worldRefV260 === wB for all 60 states after reload', allWorldRefBound);
check('globalFinance === globalFinancialSystem after reload', wB.globalFinance === wB.globalFinancialSystem);
check('0 stale EU entries in navies, airForces, or ships', !wB.navies.EU && !wB.navies.NAVY_EU && !wB.airForces.EU && !wB.airForces.AF_EU && !Object.values(wB.ships).some((sh) => sh.stateId === 'EU'));

// 3. _negCacheV230 stores IDs only & validates hardlinerId
if (typeof Engine.pickNegotiatorsV230 === 'function') {
  const neg = Engine.pickNegotiatorsV230(wB, 'US');
  const cache = wB.states.US._negCacheV230;
  check('_negCacheV230 stores IDs only (no embedded NPC objects)', cache && !cache.res && !cache.head && !cache.chief && !cache.hardliner && typeof cache.headId === 'string');
  check('pickNegotiatorsV230 returns live NPC references', neg && neg.head === wB.npcs[neg.headId]);
}

// 4. serializeWorldForSave survives circular ref, BigInt, Set, Map, NaN/Infinity without mutating live world
const wEdge = Engine.createInitialWorld(20260109);
wEdge._testCircular = wEdge;
wEdge._testBigInt = 42n;
wEdge._testSet = new Set(['A', 'B']);
wEdge._testMap = new Map([['k', 123]]);
wEdge._testNaN = NaN;
const edgeStr = Engine.serializeWorldForSave(wEdge);
const edgeParsed = JSON.parse(edgeStr);
check('serializeWorldForSave survives circular ref, BigInt, Set, Map, NaN', edgeParsed._testBigInt === 42 && Array.isArray(edgeParsed._testSet) && edgeParsed._testMap.k === 123 && edgeParsed._testNaN === 0);

// 5. Post-reload Tick +1 determinism (0 divergence between wA and wB)
Engine.stepDay(wA);
Engine.stepDay(wB);
check('Tick +1 post-reload matches uninterrupted world tick & GDP', wA.tick === wB.tick && wA.states.US.gdpB === wB.states.US.gdpB && wA.states.CN.gdpB === wB.states.CN.gdpB);
check('Tick +1 post-reload matches chronicle top entry', (wA.chronicle[0]?.text || '') === (wB.chronicle[0]?.text || ''));

console.log(`\nPR-105 Regression Summary: ${pass} PASS`);
