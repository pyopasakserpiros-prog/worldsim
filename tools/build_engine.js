'use strict';
// usage (from project root): node tools/build_engine.js [--check]
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const checkOnly = process.argv.includes('--check');
const engineDir = path.join('src', 'engine');
const outFile = path.join('src', 'engine.js');

const UMD_HEADER = `/**
 * WORLD 2026 — Modular Living-World Simulation Engine (v3.0.0)
 * Compiled from src/engine/01_*.js..09_*.js via tools/build_engine.js
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.World2026Engine = factory();
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

`;

const UMD_FOOTER = `  return _exportedEngineObjV250;
});
`;

if (!fs.existsSync(engineDir)) {
  throw new Error(`Missing modular directory: ${engineDir}`);
}

const moduleFiles = fs.readdirSync(engineDir)
  .filter((f) => /^\d\d_.*\.js$/.test(f))
  .sort();

if (moduleFiles.length === 0) {
  throw new Error(`No ordered module files (01_*.js..09_*.js) found in ${engineDir}`);
}

const parts = [UMD_HEADER];
for (const file of moduleFiles) {
  const body = fs.readFileSync(path.join(engineDir, file), 'utf8');
  if (/<\/script>/i.test(body)) {
    throw new Error(`Forbidden literal </script> tag found in ${path.join(engineDir, file)}`);
  }
  parts.push(body);
}
parts.push(UMD_FOOTER);
const compiled = parts.join('');

// Validate syntax with vm.Script before writing
new vm.Script(compiled, { filename: outFile });

if (checkOnly) {
  const existing = fs.existsSync(outFile) ? fs.readFileSync(outFile, 'utf8') : '';
  if (existing !== compiled) {
    console.error(`FAIL: ${outFile} is out of sync with ${engineDir}/*.js. Run: node tools/build_engine.js`);
    process.exit(1);
  }
  console.log(`PASS: ${outFile} is 100% byte-exact with ${moduleFiles.length} modules in ${engineDir}/`);
  process.exit(0);
}

const tmpFile = `${outFile}.tmp`;
fs.writeFileSync(tmpFile, compiled, 'utf8');
fs.renameSync(tmpFile, outFile);
console.log(`src/engine.js compiled from ${moduleFiles.length} modules (${compiled.split('\n').length} lines)`);
