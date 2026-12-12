'use strict';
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

console.log('=== PR-403 REGRESSION SUITE: O(1) INDEX, PERFORMANCE & RING-BUFFER BUDGETS ===');

check(typeof Engine.ensureWorldIndex === 'function', 'Engine.ensureWorldIndex exported');

const w = Engine.createInitialWorld(20260403);
const idx = Engine.ensureWorldIndex(w);
check(idx && Array.isArray(idx.npcMod30) && idx.npcMod30.length === 30, 'world._idx pre-buckets npcMod30 (30 buckets)');
check(idx && Array.isArray(idx.npcMod5) && idx.npcMod5.length === 5, 'world._idx pre-buckets npcMod5 (5 buckets)');
check(idx && Array.isArray(idx.npcMod3) && idx.npcMod3.length === 3, 'world._idx pre-buckets npcMod3 (3 buckets)');
check(idx && idx.coastalStatesSet instanceof Set && idx.coastalStatesSet.size > 0, `world._idx caches coastalStatesSet (${idx.coastalStatesSet.size} coastal states)`);
check(!Object.keys(w).includes('_idx'), 'world._idx is non-enumerable (zero serialization leakage)');

// Warmup + 360-day true wall-clock performance & memory benchmark
const times = [];
const tStart = performance.now();
for (let d = 0; d < 360; d++) {
  const t0 = performance.now();
  Engine.stepDay(w);
  times.push(performance.now() - t0);
}
const total = performance.now() - tStart;
times.sort((a, b) => a - b);
const mean = total / 360;
const p95 = times[Math.floor(times.length * 0.95)];
const max = times[times.length - 1];
const heapMB = process.memoryUsage().heapUsed / 1048576;

check(mean < 12.0, `360-day true wall-clock mean < 12 ms/tick (actual=${mean.toFixed(2)} ms/tick, baseline v2.9.0=15.82 ms/tick)`);
check(p95 < 35.0, `360-day p95 < 35 ms (actual=${p95.toFixed(2)} ms)`);
check(heapMB < 300.0, `V8 Heap < 300 MB (actual=${heapMB.toFixed(1)} MB)`);

// Ring-buffer & Save v3 size at Day 360
Engine.compressWorldHistoryAndChronicle(w);
check((w.actionLedgerV270 || []).length <= 260, `actionLedgerV270 bounded <= 260 (actual=${(w.actionLedgerV270 || []).length})`);
check((w.scandalV240?.archive || []).length <= 45, `scandalV240.archive bounded <= 45 (actual=${(w.scandalV240?.archive || []).length})`);
const v3 = Engine.serializeWorldV3(w);
check(v3.gzipBytes < 3 * 1024 * 1024, `Day 360 gzipped Save v3 < 3.0 MB (${(v3.gzipBytes / 1048576).toFixed(2)} MB)`);

console.log(`\nSummary: ${passed} PASS, ${failed} FAIL`);
if (failed > 0) process.exit(1);
