'use strict';
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const Engine = require('../src/engine.js');

let passed = 0;
let failed = 0;
function check(cond, msg) {
  if (cond) {
    passed++;
    console.log(`  PASS  ${msg}`);
  } else {
    failed++;
    console.error(`  FAIL  ${msg}`);
  }
}

console.log('=== PR-401 REGRESSION SUITE: 8-PHASE PIPELINE, CALENDAR & ENTITY_REGISTRY ===');

const engineSrc = fs.readFileSync(path.join(__dirname, '..', 'src', 'engine.js'), 'utf8');

// 1. Zero nested _origStepDay / _origResolveEntity / _origSearchAllEntities / _origGetEntityBreadcrumbs
check(!/const\s+_origStepDay/.test(engineSrc), 'Zero _origStepDay monkey-patch wrappers in src/engine.js');
check(!/const\s+_origResolveEntity/.test(engineSrc), 'Zero _origResolveEntity monkey-patch wrappers in src/engine.js');
check(!/const\s+_origSearchAllEntities/.test(engineSrc), 'Zero _origSearchAllEntities monkey-patch wrappers in src/engine.js');
check(!/const\s+_origGetEntityBreadcrumbs/.test(engineSrc), 'Zero _origGetEntityBreadcrumbs monkey-patch wrappers in src/engine.js');

// 2. Exports
check(typeof Engine.advanceCalendar === 'function', 'Engine.advanceCalendar exported');
check(Engine.ENTITY_REGISTRY && typeof Engine.ENTITY_REGISTRY === 'object', 'Engine.ENTITY_REGISTRY exported');

// 3. Calendar Day 1 (2026-01-01) not skipped, Day 2 = 2026-01-02, Day 366 = 2027-01-01
const wCal = Engine.createInitialWorld(20260401);
Engine.stepDay(wCal);
check(wCal.tick === 1 && wCal.dateString === '2026-01-01' && wCal.dayOfYear === 1, `Tick 1 is 2026-01-01 (got ${wCal.dateString}, doy=${wCal.dayOfYear})`);
Engine.stepDay(wCal);
check(wCal.tick === 2 && wCal.dateString === '2026-01-02' && wCal.dayOfYear === 2, `Tick 2 is 2026-01-02 (got ${wCal.dateString}, doy=${wCal.dayOfYear})`);
for (let d = 2; d < 366; d++) Engine.stepDay(wCal);
check(wCal.tick === 366 && wCal.dateString === '2027-01-01' && wCal.year === 2027 && wCal.isYearStart === true, `Tick 366 rolls to 2027-01-01 with isYearStart=true (got ${wCal.dateString})`);

// 4. Falsy-zero seed (seed === 0) behaves distinctly from seed === 2026
const wZero = Engine.createInitialWorld(0);
const wDef = Engine.createInitialWorld(2026);
for (let d = 0; d < 30; d++) {
  Engine.stepDay(wZero);
  Engine.stepDay(wDef);
}
check(wZero.seed === 0, 'World preserves seed === 0 without falsy fallback');
check(
  JSON.stringify(wZero.chronicle.slice(0, 10)) !== JSON.stringify(wDef.chronicle.slice(0, 10)),
  'Seed 0 produces distinct deterministic trajectory from Seed 2026'
);

// 5. Unified ENTITY_REGISTRY resolution & search (including party:, house:, centralbank:, powernet:)
const wEnt = Engine.createInitialWorld(20260402);
const rCb = Engine.resolveEntity(wEnt, 'centralbank:US');
check(Boolean(rCb && rCb.type === 'centralbank' && rCb.title && !rCb.title.includes('undefined')), 'ENTITY_REGISTRY resolves centralbank:US');
const rPn = Engine.resolveEntity(wEnt, 'powernet:JP');
check(Boolean(rPn && rPn.type === 'powernet' && rPn.data), 'ENTITY_REGISTRY resolves powernet:JP');
const rTech = Engine.resolveEntity(wEnt, 'technology:aerospace');
check(Boolean(rTech && rTech.type === 'technology'), 'ENTITY_REGISTRY resolves technology:aerospace');
const firstPartyId = Object.keys(wEnt.partyV260?.parties || {})[0];
const rParty = firstPartyId ? Engine.resolveEntity(wEnt, `party:${firstPartyId}`) : null;
check(Boolean(rParty && rParty.type === 'party'), `ENTITY_REGISTRY resolves party:${firstPartyId}`);
const firstHouseId = Object.keys(wEnt.kinV250?.houses || {})[0];
const rHouse = firstHouseId ? Engine.resolveEntity(wEnt, `house:${firstHouseId}`) : null;
check(Boolean(rHouse && rHouse.type === 'house'), `ENTITY_REGISTRY resolves house:${firstHouseId}`);
const partySearch = Engine.searchAllEntities(wEnt, 'party:', 50);
check(partySearch.some((x) => x.uri.startsWith('party:')), 'searchAllEntities covers party: entities');
const houseSearch = Engine.searchAllEntities(wEnt, 'house:', 50);
check(houseSearch.some((x) => x.uri.startsWith('house:')), 'searchAllEntities covers house: entities');

// 6. Read-only ENTITY_REGISTRY under Deep-Freeze Proxy (zero mutation!)
let freezeMutations = 0;
function wrapFreeze(obj, seen = new WeakMap()) {
  if (!obj || typeof obj !== 'object') return obj;
  if (seen.has(obj)) return seen.get(obj);
  const p = new Proxy(obj, {
    get(t, k, r) {
      const v = Reflect.get(t, k, r);
      return (v && typeof v === 'object') ? wrapFreeze(v, seen) : v;
    },
    set() { freezeMutations++; return true; },
    deleteProperty() { freezeMutations++; return true; }
  });
  seen.set(obj, p);
  return p;
}
const fw = wrapFreeze(wEnt);
Engine.resolveEntity(fw, 'centralbank:US');
Engine.resolveEntity(fw, 'powernet:US');
Engine.resolveEntity(fw, `party:${firstPartyId}`);
Engine.resolveEntity(fw, `house:${firstHouseId}`);
Engine.searchAllEntities(fw, 'US', 30);
Engine.getEntityBreadcrumbs(fw, 'technology:aerospace');
check(freezeMutations === 0, `ENTITY_REGISTRY resolve/search/breadcrumbs 100% read-only (mutations=${freezeMutations})`);

// 7. 120-tick bit-exact determinism across two independent runs
const d1 = Engine.createInitialWorld(20260403);
const d2 = Engine.createInitialWorld(20260403);
for (let d = 0; d < 120; d++) {
  Engine.stepDay(d1);
  Engine.stepDay(d2);
}
const stripTiming = (w) => {
  const s = Engine.serializeWorldForSave(w);
  const o = JSON.parse(s);
  if (o.metrics) o.metrics.tickTimesMs = [];
  return crypto.createHash('sha256').update(JSON.stringify(o)).digest('hex');
};
const h1 = stripTiming(d1);
const h2 = stripTiming(d2);
check(h1 === h2, `120-tick 8-Phase Pipeline 100% deterministic (${h1.slice(0, 12)})`);

// 8. Outer wall-clock tickTimesMs recorded accurately
check(d1.metrics.tickTimesMs.length === 120 && d1.metrics.tickTimesMs.every((x) => Number.isFinite(x) && x >= 0), 'Outer wall-clock tickTimesMs recorded cleanly for all 120 ticks');

console.log(`\nSummary: ${passed} PASS, ${failed} FAIL`);
if (failed > 0) process.exit(1);
