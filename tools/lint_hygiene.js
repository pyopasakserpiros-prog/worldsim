'use strict';
// Zero-dependency offline AST & Architectural Hygiene Gate (PR-405)
const fs = require('fs');
const path = require('path');
const vm = require('vm');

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

console.log('=== WORLD 2026 ARCHITECTURAL LINT & HYGIENE GATE ===');

const engineSrc = fs.readFileSync(path.join('src', 'engine.js'), 'utf8');
const geoSrc = fs.readFileSync(path.join('src', 'geo_data.js'), 'utf8');
const uiSrc = fs.readFileSync(path.join('src', 'ui.js'), 'utf8');

// 1. Zero Math.random across all source files
check(!/Math\.random\s*\(/.test(engineSrc), '0 Math.random() in src/engine.js');
check(!/Math\.random\s*\(/.test(geoSrc), '0 Math.random() in src/geo_data.js');
check(!/Math\.random\s*\(/.test(uiSrc), '0 Math.random() in src/ui.js');

// 2. Zero literal </script> in JS bundles
check(!/<\/script>/i.test(engineSrc), '0 literal </script> in src/engine.js');
check(!/<\/script>/i.test(geoSrc), '0 literal </script> in src/geo_data.js');
check(!/<\/script>/i.test(uiSrc), '0 literal </script> in src/ui.js');

// 3. Zero collapsed monkey-patch chains
check(!/const\s+_origStepDay/.test(engineSrc), '0 _origStepDay monkey-patch wrappers');
check(!/const\s+_origMigrateWorld/.test(engineSrc), '0 _origMigrateWorld monkey-patch wrappers');
check(!/const\s+_origResolveEntity/.test(engineSrc), '0 _origResolveEntity monkey-patch wrappers');

// 4. Zero duplicate keys in _exportedEngineObjV250
const expStart = engineSrc.indexOf('  _exportedEngineObjV250 = {');
const expEnd = engineSrc.indexOf('  return _exportedEngineObjV250;', expStart);
const expLines = engineSrc.slice(expStart, expEnd).split('\n');
const seen = new Set();
const dupes = [];
for (const line of expLines) {
  const m = line.match(/^\s+([A-Za-z0-9_$]+)\s*,?\s*$/);
  if (m) {
    if (seen.has(m[1])) dupes.push(m[1]);
    seen.add(m[1]);
  }
}
check(dupes.length === 0, `0 duplicate export keys in _exportedEngineObjV250 (found=${dupes.length})`);

// 5. Pure Observer UI: zero Engine.ensure*/enrich* calls in src/ui.js
const uiEnsureCalls = (uiSrc.match(/Engine\.(ensure|enrich)[A-Za-z0-9_]*\s*\(/g) || []).length;
check(uiEnsureCalls === 0, `0 Engine.ensure*/enrich* calls in src/ui.js (found=${uiEnsureCalls})`);

// 6. Constitution lock: Agents.docx present, no AGENTS.md
check(fs.existsSync('Agents.docx'), 'Agents.docx constitution intact');
check(!fs.existsSync('AGENTS.md'), 'No AGENTS.md created');

// 7. Syntax check all tools/*.js and src/*.js via vm.Script
const filesToParse = [
  'src/engine.js',
  'src/geo_data.js',
  'src/ui.js',
  'tools/build_engine.js',
  'tools/build_index.js',
  'tools/check_invariants.js',
  'tools/pack_release.js',
  'tools/lint_hygiene.js'
];
let parseErrors = 0;
for (const f of filesToParse) {
  try {
    new vm.Script(fs.readFileSync(f, 'utf8'), { filename: f });
  } catch (err) {
    parseErrors++;
    console.error(`  PARSE ERROR in ${f}: ${err.message}`);
  }
}
check(parseErrors === 0, `All ${filesToParse.length} core JS files parse cleanly`);

console.log(`\nLint Summary: ${passed} PASS, ${failed} FAIL`);
if (failed > 0) process.exit(1);
