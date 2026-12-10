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

console.log('=== PR-106 REGRESSION SUITE ===');

// 1. Fresh Day-0 world (both uncached & cached) has autonomousSandbox === true & _v271 === true
const wUncached = Engine.createInitialWorld(20260106);
check('Fresh uncached world has autonomousSandbox === true', wUncached.autonomousSandbox === true);
check('Fresh uncached world has _v271 === true', wUncached._v271 === true);
const wCached = Engine.createInitialWorld(20260106);
check('Cached _seedSnapshotCacheV270 world has autonomousSandbox === true', wCached.autonomousSandbox === true && wCached._v271 === true);

// 2. migrateWorld idempotency after 90-day evolution
const w = Engine.createInitialWorld(20260107);
for (let i = 0; i < 90; i++) Engine.stepDay(w);

// Simulate conquered city, exited alliance member, evolved strategicResources, evolved steppingStoneScore
const par = w.cities.CITY_FR_PAR;
if (par) { par.stateId = 'DE'; par.isOccupied = true; }
const nato = w.alliances.find((a) => a.id === 'ALLIANCE_NATO');
const exitedMember = nato && nato.members.pop();
w.states.US.strategicResources.oil = 777;
if (par && par.regionalPolitics) par.regionalPolitics.nationalSteppingStoneScore = 88;

Engine.migrateWorld(w);
const snap1 = Engine.serializeWorldForSave(w);
Engine.migrateWorld(w);
const snap2 = Engine.serializeWorldForSave(w);

check('migrateWorld(migrateWorld(w)) is 100% idempotent', snap1 === snap2);
check('migrateWorld does NOT overwrite conquered city stateId', !par || w.cities.CITY_FR_PAR.stateId === 'DE');
check('migrateWorld does NOT re-add exited alliance member', !exitedMember || !nato.members.includes(exitedMember));
check('migrateWorld does NOT overwrite evolved strategicResources', w.states.US.strategicResources.oil === 777);
check('migrateWorld does NOT overwrite nationalSteppingStoneScore', !par?.regionalPolitics || par.regionalPolitics.nationalSteppingStoneScore === 88);
check('world._forceGraphSync is false after migrateWorld', w._forceGraphSync === false);

// 3. Partial / corrupt legacy payloads migrate cleanly with 0 TypeError and 0 NaN
const corrupt = {
  seed: NaN,
  tick: 'bad',
  year: undefined,
  dayOfYear: null,
  states: {
    TH: { id: 'TH', name: 'Thailand', shortName: 'TH', gdpB: NaN, treasuryB: Infinity, region: 'SoutheastAsia' },
    US: { id: 'US', name: 'United States', shortName: 'US', gdpB: 28000, treasuryB: 500, region: 'NorthAmerica' }
  },
  cities: {
    C1: { id: 'C1', name: 'Bangkok', stateId: 'TH', x: 500, y: 250, popM: 10 },
    BROKEN: null
  },
  npcs: { BROKEN: null },
  wars: [null],
  companies: undefined,
  partyV260: {},
  summitV230: {}
};
const healed = Engine.migrateWorld(corrupt);
check('Corrupt partial legacy payload migrates without throwing', Boolean(healed && healed._v271));
check('Corrupt payload NaN tick/gdpB healed to finite numbers', Number.isFinite(healed.tick) && Number.isFinite(healed.states.TH.gdpB) && Number.isFinite(healed.states.TH.treasuryB));
check('Corrupt payload null entries stripped', !healed.cities.BROKEN && !healed.npcs.BROKEN && healed.wars.every(Boolean));

// 4. UI & HTML checks for Export/Import JSON, IndexedDB & Map Cache Reset
const htmlSrc = fs.readFileSync(path.join(__dirname, '../index.html'), 'utf8');
const uiSrc = fs.readFileSync(path.join(__dirname, '../src/ui.js'), 'utf8');
check('index.html has btnImportWorldJson and inpImportWorldJson', htmlSrc.includes('btnImportWorldJson') && htmlSrc.includes('inpImportWorldJson'));
check('ui.js has applyLoadedWorldJson, resetMapCachesOnWorldLoad, World2026_SaveDB', uiSrc.includes('function applyLoadedWorldJson') && uiSrc.includes('function resetMapCachesOnWorldLoad') && uiSrc.includes('World2026_SaveDB'));
check('ui.js stores cell.cityId and uses live lookup in updateOwnership/handleMapTap', uiSrc.includes('cityId: it.c.id') && uiSrc.includes('cell.cityId && world.cities[cell.cityId]'));

console.log(`\nPR-106 Regression Summary: ${pass} PASS`);
