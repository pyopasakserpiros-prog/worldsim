'use strict';
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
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

console.log('=== PR-304 REGRESSION SUITE (Pure Observer UI, Dead Controls Cleanup, Undo & Deep-Freeze Gate) ===');

const uiSrc = fs.readFileSync(path.join(__dirname, '../src/ui.js'), 'utf8');

// 1. Zero Engine.ensure* / Engine.enrich* calls left in src/ui.js
const ensureMatches = uiSrc.match(/Engine\.(ensure|enrich)\w+\s*\(/g) || [];
assert(ensureMatches.length === 0, `Zero Engine.ensure*/enrich* calls in src/ui.js (found=${ensureMatches.length})`);

// 2. Pure Observer neutral uiState defaults
assert(uiSrc.includes("currentEntityUri: 'world:WORLD'"), 'uiState.currentEntityUri defaults to world:WORLD');
assert(uiSrc.includes("entityHistoryStack: ['world:WORLD']"), 'uiState.entityHistoryStack defaults to [world:WORLD]');
assert(uiSrc.includes("debugInspectUri: 'world:WORLD'"), 'uiState.debugInspectUri defaults to world:WORLD');
assert(uiSrc.includes('navHistory: []'), 'uiState.navHistory starts empty');
assert(uiSrc.includes('dossierStateId: null'), 'uiState.dossierStateId defaults to null');
assert(uiSrc.includes("uiState.mapRegionFilter = 'ALL'"), 'Boot camera stays on global ALL view (no ASIA hijack)');
assert(!uiSrc.includes("setCameraToRegion('ASIA')"), 'No setCameraToRegion(ASIA) boot hijack');
assert(!uiSrc.includes('Chakri-Vanguard'), 'No Chakri-Vanguard hardcoded carrier name in ui.js');
assert(!uiSrc.includes("'state:TH'"), 'Zero hardcoded state:TH fallbacks in ui.js');

// 3. Dead controls removed
const deadIds = ['btnToggleAiTop', 'btnEditCityMegaStockpile', 'btnTriggerAnnualRecruitmentNow', 'selRegimeTargetState', 'id="rdState"', 'id="rdBranch"', 'bindOccupationButtons'];
for (const d of deadIds) {
  assert(!uiSrc.includes(d), `Dead control removed from ui.js: ${d}`);
}
assert(!uiSrc.includes('carrierMoveMode'), 'Dead carrierMoveMode state/handler removed from ui.js');

// 4. Edit Hub 1-step Undo present
assert(uiSrc.includes('function captureEditUndoSnapshot('), 'Edit Hub Undo captureEditUndoSnapshot defined');
assert(uiSrc.includes('function undoLastWorldEdit('), 'Edit Hub Undo undoLastWorldEdit defined');
assert(uiSrc.includes('id="btnUndoLastWorldEdit"'), 'Edit Hub Undo button rendered in renderEditCenter');

// 5. Engine.hydrateAllWorldSubsystems pre-hydrates all subsystems at boot
const w = Engine.createInitialWorld(2026304);
assert(typeof Engine.hydrateAllWorldSubsystems === 'function', 'Engine.hydrateAllWorldSubsystems exported');
assert(w._v271 && w._v270 && w._v260 && w._v160, 'createInitialWorld returns fully hydrated world');
assert(!!w.globalFinancialSystem && !!w.partyV260 && !!w.kinV250 && !!w.needsV270 && !!w.entrepreneurV270, 'All V2.1..V2.7 subsystems hydrated on Day 0');

// 6. Deep-Freeze Proxy + SHA-256 Read-Path Gate
const hashBefore = crypto.createHash('sha256').update(JSON.stringify(w)).digest('hex');

function makeReadOnlyProxy(obj, seen = new WeakMap()) {
  if (!obj || typeof obj !== 'object') return obj;
  if (seen.has(obj)) return seen.get(obj);
  const p = new Proxy(obj, {
    get(target, prop, receiver) {
      const val = Reflect.get(target, prop, receiver);
      if (val && typeof val === 'object') return makeReadOnlyProxy(val, seen);
      return val;
    },
    set(_target, prop) {
      throw new Error(`Deep-Freeze violation: attempted write to property "${String(prop)}"`);
    },
    deleteProperty(_target, prop) {
      throw new Error(`Deep-Freeze violation: attempted delete of property "${String(prop)}"`);
    }
  });
  seen.set(obj, p);
  return p;
}

const frozenWorld = makeReadOnlyProxy(w);
let proxyViolation = null;
try {
  const rWorld = Engine.resolveEntity(frozenWorld, 'world:WORLD');
  const rState = Engine.resolveEntity(frozenWorld, 'state:JP');
  const insp = Engine.inspectEntityWhyV200(frozenWorld, 'state:JP');
  if (!rWorld || !rState || !insp) throw new Error('Read helper returned empty');
} catch (err) {
  proxyViolation = err.message;
}
const hashAfter = crypto.createHash('sha256').update(JSON.stringify(w)).digest('hex');
assert(!proxyViolation, `Deep-Freeze Proxy read-path gate passed with 0 violations (${proxyViolation || 'clean'})`);
assert(hashBefore === hashAfter, `World SHA-256 unchanged after read queries (${hashBefore.slice(0, 12)})`);

console.log(`\nSummary: ${passed} PASS, ${failed} FAIL`);
process.exit(failed > 0 ? 1 : 0);
