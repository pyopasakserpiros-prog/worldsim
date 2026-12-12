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

console.log('=== PR-402 REGRESSION SUITE: world._runtime ISOLATION & SAVE/LOAD V3 ===');

const engineSrc = fs.readFileSync(path.join(__dirname, '..', 'src', 'engine.js'), 'utf8');
check(!/const\s+_origMigrateWorld/.test(engineSrc), 'Zero _origMigrateWorld monkey-patch wrappers in src/engine.js');
check(Engine.CURRENT_SCHEMA_VERSION === 3, 'Engine.CURRENT_SCHEMA_VERSION === 3');
check(typeof Engine.getRuntime === 'function', 'Engine.getRuntime exported');
check(typeof Engine.serializeWorldV3 === 'function', 'Engine.serializeWorldV3 exported');
check(typeof Engine.deserializeWorldV3 === 'function', 'Engine.deserializeWorldV3 exported');

// 1. Non-enumerable world._runtime, _summaryCache, _stateBuckets
const w0 = Engine.createInitialWorld(20260402);
Engine.getStateSummaryMetrics(w0, 'US');
const rt = Engine.getRuntime(w0);
check(rt && typeof rt === 'object', 'getRuntime(w) returns runtime object');
check(!Object.keys(w0).includes('_runtime'), 'world._runtime is non-enumerable');
check(!Object.keys(w0).includes('_summaryCache'), 'world._summaryCache is non-enumerable');
check(!Object.keys(w0).includes('_stateBuckets'), 'world._stateBuckets is non-enumerable');
check(w0.schemaVersion === 3, 'Fresh world carries schemaVersion === 3');

// 2. Day 0 Save/Load v3 size (< 3 MB gzip) and speed
const t0 = performance.now();
const s0 = Engine.serializeWorldForSave(w0);
const serMs0 = performance.now() - t0;
check(serMs0 < 250, `Day 0 single-pass serializeWorldForSave fast (${serMs0.toFixed(1)} ms < 250 ms)`);
const v3Day0 = Engine.serializeWorldV3(w0);
check(v3Day0.schemaVersion === 3 && v3Day0.compression === 'gzip', 'Day 0 serializeWorldV3 produces gzip v3 envelope');
check(v3Day0.gzipBytes < 3 * 1024 * 1024, `Day 0 gzipped save < 3 MB (${(v3Day0.gzipBytes / 1048576).toFixed(2)} MB)`);

// 3. Day 180 split-timeline lossless round-trip determinism
const wA = Engine.createInitialWorld(20260420);
const wB = Engine.createInitialWorld(20260420);
for (let d = 0; d < 180; d++) {
  Engine.stepDay(wA);
  Engine.stepDay(wB);
}
const v3Day180 = Engine.serializeWorldV3(wB);
check(v3Day180.gzipBytes < 3 * 1024 * 1024, `Day 180 gzipped save < 3 MB (${(v3Day180.gzipBytes / 1048576).toFixed(2)} MB)`);
const wBReloaded = Engine.deserializeWorldV3(v3Day180);
check(wBReloaded.tick === 180 && wBReloaded.schemaVersion === 3, 'deserializeWorldV3 restores tick=180 & schemaVersion=3');

for (let d = 0; d < 30; d++) {
  Engine.stepDay(wA);
  Engine.stepDay(wBReloaded);
}
const canonicalHash = (w) => {
  const o = JSON.parse(Engine.serializeWorldForSave(w));
  if (o.metrics) o.metrics.tickTimesMs = [];
  return crypto.createHash('sha256').update(JSON.stringify(o)).digest('hex');
};
const hA = canonicalHash(wA);
const hB = canonicalHash(wBReloaded);
check(hA === hB, `Day 180 -> 210 Save/Load v3 split-timeline 100% lossless deterministic (${hA.slice(0, 12)})`);

// 4. migrateWorld idempotency (h0 === h1 === h2)
const m0 = canonicalHash(wBReloaded);
Engine.migrateWorld(wBReloaded);
const m1 = canonicalHash(wBReloaded);
Engine.migrateWorld(wBReloaded);
const m2 = canonicalHash(wBReloaded);
check(m0 === m1 && m1 === m2, `Unified 3-stage migrateWorld 100% idempotent (${m0.slice(0, 12)})`);

console.log(`\nSummary: ${passed} PASS, ${failed} FAIL`);
if (failed > 0) process.exit(1);
