'use strict';
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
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

const rootDir = path.join(__dirname, '..');
console.log('=== PR-404..PR-406 REGRESSION SUITE: MODULAR ENGINE, CI/LINT & WORLD EVENT BUS ===');

// PR-404: 9 domain modules under src/engine/ + build_engine.js + safe build_index.js
const engineDir = path.join(rootDir, 'src', 'engine');
const mods = fs.existsSync(engineDir) ? fs.readdirSync(engineDir).filter((f) => /^\d\d_.*\.js$/.test(f)).sort() : [];
check(mods.length >= 9, `src/engine/ contains >= 9 ordered domain modules (found=${mods.length})`);
check(fs.existsSync(path.join(rootDir, 'tools', 'build_engine.js')), 'tools/build_engine.js exists');

const buildIndexSrc = fs.readFileSync(path.join(rootDir, 'tools', 'build_index.js'), 'utf8');
check(!buildIndexSrc.includes('.replace(/<script>'), 'tools/build_index.js uses safe indexOf/slice (no fragile regex)');
check(buildIndexSrc.includes('--check'), 'tools/build_index.js supports --check parity mode');

let parityOk = true;
try {
  execFileSync(process.execPath, [path.join(rootDir, 'tools', 'build_engine.js'), '--check'], { cwd: rootDir, stdio: 'pipe' });
  execFileSync(process.execPath, [path.join(rootDir, 'tools', 'build_index.js'), '--check'], { cwd: rootDir, stdio: 'pipe' });
} catch (e) {
  parityOk = false;
}
check(parityOk, 'Modular build parity (--check) passes for both engine and index.html');

// PR-405: .eslintrc.json, tools/lint_hygiene.js, .github/workflows/world2026-ci.yml
check(fs.existsSync(path.join(rootDir, '.eslintrc.json')), '.eslintrc.json exists');
check(fs.existsSync(path.join(rootDir, 'tools', 'lint_hygiene.js')), 'tools/lint_hygiene.js exists');
check(fs.existsSync(path.join(rootDir, '.github', 'workflows', 'world2026-ci.yml')), 'GitHub Actions CI workflow exists');

let lintOk = true;
try {
  execFileSync(process.execPath, [path.join(rootDir, 'tools', 'lint_hygiene.js')], { cwd: rootDir, stdio: 'pipe' });
} catch (e) {
  lintOk = false;
}
check(lintOk, 'tools/lint_hygiene.js passes 100%');

// PR-406: WorldEventBus & tests/run_all.js
check(typeof Engine.createWorldEventBus === 'function' && Engine.WorldEventBus && Engine.SIGNAL_PRIORITY, 'WorldEventBus, createWorldEventBus & SIGNAL_PRIORITY exported');
check(fs.existsSync(path.join(rootDir, 'tests', 'run_all.js')), 'tests/run_all.js modular QA harness exists');

const bus = Engine.createWorldEventBus();
const fired = [];
bus.subscribe('sandbox.edit', { id: 'b', priority: 20, handler: (_w, ev) => fired.push(`b:${ev.payload.kind}`) });
bus.subscribe('sandbox.edit', { id: 'a', priority: 10, handler: (_w, ev) => fired.push(`a:${ev.payload.kind}`) });
const w = Engine.createInitialWorld(20260406);
bus.emit(w, 'sandbox.edit', { stateId: 'JP', kind: 'NUKE' });
bus.drain(w);
check(fired.join(',') === 'a:NUKE,b:NUKE', `WorldEventBus priority ordering deterministic (${fired.join(',')})`);

console.log(`\nSummary: ${passed} PASS, ${failed} FAIL`);
if (failed > 0) process.exit(1);
