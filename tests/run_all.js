'use strict';
// WORLD 2026 v3.1.0 — Modular Automated QA & Full stepDay 20-Year Soak Harness (PR-406)
// Usage:
//   node --expose-gc tests/run_all.js --mode=pr
//   node --expose-gc tests/run_all.js --mode=full
//   node --expose-gc tests/run_all.js --suite=soak20
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { execFileSync } = require('child_process');
const Engine = require('../src/engine.js');

const args = process.argv.slice(2);
const modeArg = (args.find((a) => a.startsWith('--mode=')) || '--mode=pr').split('=')[1];
const suiteArg = (args.find((a) => a.startsWith('--suite=')) || '--suite=all').split('=')[1];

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

function canonicalHash(w) {
  const o = JSON.parse(Engine.serializeWorldForSave(w));
  if (o.metrics) o.metrics.tickTimesMs = [];
  return crypto.createHash('sha256').update(JSON.stringify(o)).digest('hex');
}

function runSuite1SchemaAndIntegrity() {
  console.log('\n[Suite 1] Schema, Finite-Number Walk & Referential Integrity');
  const w = Engine.createInitialWorld(20260301);
  for (let d = 0; d < 120; d++) Engine.stepDay(w);

  // Finite-number check on states & cities
  let nonFinite = 0;
  for (const st of Object.values(w.states)) {
    for (const k of ['gdpB', 'treasuryB', 'stability', 'approval']) {
      if (!Number.isFinite(st[k])) nonFinite++;
    }
  }
  for (const c of Object.values(w.cities)) {
    for (const k of ['popM', 'economy', 'safety', 'infrastructure']) {
      if (!Number.isFinite(c[k])) nonFinite++;
    }
  }
  check(nonFinite === 0, `0 NaN/Infinity values across all states & cities after 120d (found=${nonFinite})`);

  // Zero orphan active parties
  const orphanParties = Object.values(w.partyV260?.parties || {}).filter(
    (p) => p && p.status !== 'DISSOLVED' && !w.states[p.stateId]
  ).length;
  check(orphanParties === 0, `0 orphan active parties (found=${orphanParties})`);

  // Symmetric city graph
  let asym = 0;
  for (const [cid, c] of Object.entries(w.cities)) {
    for (const nb of (c.neighbors || [])) {
      if (!w.cities[nb] || !(w.cities[nb].neighbors || []).includes(cid)) asym++;
    }
  }
  check(asym === 0, `City neighbor graph 100% symmetric (asym=${asym})`);
}

function runSuite2EventBus() {
  console.log('\n[Suite 2] Unified Synchronous Deterministic WorldEventBus');
  const bus = Engine.createWorldEventBus();
  const order = [];
  bus.subscribe('test.sig', { id: 'late', priority: Engine.SIGNAL_PRIORITY.P5_CHRONICLE_TELEMETRY, handler: () => order.push('P5') });
  bus.subscribe('test.sig', { id: 'early', priority: Engine.SIGNAL_PRIORITY.P0_INTEGRITY_GC, handler: () => order.push('P0') });
  const w = Engine.createInitialWorld(20260302);
  const e1 = bus.emit(w, 'test.sig', { stateId: 'US', kind: 'A' }, { priority: Engine.SIGNAL_PRIORITY.P2_ECONOMY_SUPPLY });
  const e2 = bus.emit(w, 'test.sig', { stateId: 'US', kind: 'A' }, { priority: Engine.SIGNAL_PRIORITY.P2_ECONOMY_SUPPLY }); // deduped!
  const processed = bus.drain(w);
  check(e1 === true && e2 === false, 'WorldEventBus deduplicates identical per-tick signals');
  check(processed === 1 && order.join(',') === 'P0,P5', `WorldEventBus dispatches deterministically by priority (${order.join(',')})`);
  check(bus.emit(w, 'test.deep', {}, { depth: 99 }) === false, 'WorldEventBus enforces MAX_CASCADE_DEPTH cap');

  // Verify live stepDay drains tick.completed into runtime telemetry
  Engine.stepDay(w);
  const rt = Engine.getRuntime(w);
  check(Array.isArray(rt.signalTelemetry) && rt.signalTelemetry.length > 0, 'stepDay emits & drains WorldEventBus telemetry cleanly');
}

function runSuite3SaveLoadDeterminism() {
  console.log('\n[Suite 3] Save/Load v3 Lossless Split-Timeline Determinism');
  for (const seed of [0, 202611717]) {
    const wA = Engine.createInitialWorld(seed);
    const wB = Engine.createInitialWorld(seed);
    for (let d = 0; d < 90; d++) { Engine.stepDay(wA); Engine.stepDay(wB); }
    const v3 = Engine.serializeWorldV3(wB);
    const wR = Engine.deserializeWorldV3(v3);
    for (let d = 0; d < 30; d++) { Engine.stepDay(wA); Engine.stepDay(wR); }
    const hA = canonicalHash(wA);
    const hR = canonicalHash(wR);
    check(hA === hR, `Seed ${seed}: Day 90->120 Save/Load v3 bit-identical (${hA.slice(0, 10)})`);
    check(v3.gzipBytes < 12 * 1024 * 1024, `Seed ${seed}: Day 90 gzip save < 12 MB (${(v3.gzipBytes / 1048576).toFixed(2)} MB)`);
  }
}

function runSuite4ObserverReadOnly() {
  console.log('\n[Suite 4] Pure Observer Deep-Freeze Zero-Mutation Gate');
  const w = Engine.createInitialWorld(20260304);
  for (let d = 0; d < 30; d++) Engine.stepDay(w);
  let muts = 0;
  function freeze(obj, seen = new WeakMap()) {
    if (!obj || typeof obj !== 'object') return obj;
    if (seen.has(obj)) return seen.get(obj);
    const p = new Proxy(obj, {
      get(t, k, r) { const v = Reflect.get(t, k, r); return (v && typeof v === 'object') ? freeze(v, seen) : v; },
      set() { muts++; return true; },
      deleteProperty() { muts++; return true; }
    });
    seen.set(obj, p);
    return p;
  }
  const fw = freeze(w);
  Engine.resolveEntity(fw, 'world:WORLD');
  Engine.resolveEntity(fw, 'state:JP');
  Engine.resolveEntity(fw, 'centralbank:DE');
  Engine.resolveEntity(fw, 'powernet:US');
  Engine.searchAllEntities(fw, 'party:', 20);
  Engine.getEntityBreadcrumbs(fw, 'technology:aerospace');
  check(muts === 0, `Deep-Freeze Proxy Observer Gate: 0 mutations (found=${muts})`);
}

function runSuite5FullSoak(ticks, label) {
  console.log(`\n[Suite 5] Full stepDay Soak Gate (${label}: ${ticks} ticks, zero shortcuts)`);
  const w = Engine.createInitialWorld(20260305);
  const tStart = performance.now();
  let exceptions = 0;
  for (let d = 0; d < ticks; d++) {
    try {
      Engine.stepDay(w);
    } catch (err) {
      exceptions++;
      console.error(`  CRASH at tick ${d + 1}: ${err.message}`);
      break;
    }
  }
  const elapsedMs = performance.now() - tStart;
  const meanMs = elapsedMs / ticks;
  if (typeof global.gc === 'function') global.gc();
  const heapMB = process.memoryUsage().heapUsed / 1048576;
  let nanCount = 0;
  for (const st of Object.values(w.states)) {
    if (!Number.isFinite(st.gdpB) || !Number.isFinite(st.treasuryB) || !Number.isFinite(st.stability)) nanCount++;
  }
  const v3 = Engine.serializeWorldV3(w);
  check(exceptions === 0, `${label}: 0 exceptions across ${ticks} real stepDay ticks`);
  check(nanCount === 0, `${label}: 0 NaN state metrics at tick ${w.tick}`);
  check(heapMB < 450, `${label}: V8 Heap < 450 MB (actual=${heapMB.toFixed(1)} MB)`);
  const maxSaveMB = ticks > 2000 ? 20 : 12;
  check(v3.gzipBytes < maxSaveMB * 1024 * 1024, `${label}: Gzipped Save v3 < ${maxSaveMB} MB (${(v3.gzipBytes / 1048576).toFixed(2)} MB)`);
  console.log(`  [Telemetry] ${label}: ${ticks} ticks in ${(elapsedMs / 1000).toFixed(2)}s (${meanMs.toFixed(2)} ms/tick), Year=${w.year}, Date=${w.dateString}, Heap=${heapMB.toFixed(1)} MB, GzipSave=${(v3.gzipBytes / 1048576).toFixed(2)} MB`);
}

function runSuite6BuildParity() {
  console.log('\n[Suite 6] Modular Build Parity & Architectural Lint Gate');
  const rootDir = path.join(__dirname, '..');
  const runCmd = (script, extraArgs = []) => {
    try {
      execFileSync(process.execPath, [path.join(rootDir, script), ...extraArgs], { cwd: rootDir, stdio: 'pipe' });
      return true;
    } catch (err) {
      console.error(`  CMD FAIL (${script}):`, err.stderr ? err.stderr.toString() : err.message);
      return false;
    }
  };
  check(runCmd('tools/build_engine.js', ['--check']), 'tools/build_engine.js --check byte-exact parity');
  check(runCmd('tools/build_index.js', ['--check']), 'tools/build_index.js --check byte-exact parity');
  check(runCmd('tools/lint_hygiene.js'), 'tools/lint_hygiene.js architectural hygiene gate');
}

console.log(`=== WORLD 2026 v${Engine.VERSION} MODULAR QA HARNESS (mode=${modeArg}, suite=${suiteArg}) ===`);

if (suiteArg === 'soak20') {
  runSuite5FullSoak(7300, '20-Year Full Soak');
} else {
  runSuite1SchemaAndIntegrity();
  runSuite2EventBus();
  runSuite3SaveLoadDeterminism();
  runSuite4ObserverReadOnly();
  runSuite6BuildParity();
  if (modeArg === 'full') {
    runSuite5FullSoak(7300, '20-Year Full Soak');
  } else {
    runSuite5FullSoak(1095, '3-Year PR Soak');
  }
}

console.log(`\nQA Harness Summary: ${passed} PASS, ${failed} FAIL`);
if (failed > 0) process.exit(1);
