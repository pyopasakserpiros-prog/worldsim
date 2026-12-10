#!/usr/bin/env node
// usage (from project root): node tools/check_invariants.js
// Fast static & structural Hard-Lock verifier for WORLD 2026 (per Agents.docx)
'use strict';

const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const ROOT = path.resolve(__dirname, '..');
const failures = [];
const passes = [];

function check(label, ok, detail) {
  if (ok) {
    passes.push(label);
    console.log(`  PASS  ${label}${detail ? ` (${detail})` : ''}`);
  } else {
    failures.push(`${label}${detail ? `: ${detail}` : ''}`);
    console.error(`  FAIL  ${label}${detail ? ` — ${detail}` : ''}`);
  }
}

function readUtf8(rel) {
  return fs.readFileSync(path.join(ROOT, rel), 'utf8');
}

console.log('=== WORLD 2026 HARD-LOCK INVARIANT CHECK ===');

// 1. Required files exist (including immutable constitution Agents.docx)
const requiredFiles = [
  'Agents.docx',
  'index.html',
  'src/engine.js',
  'src/geo_data.js',
  'src/ui.js',
  'tools/build_index.js',
  'tests/test_and_benchmark.js',
  'CHANGELOG.md',
  'CHECKPOINT.md',
  'QA_REPORT.md',
  'ROADMAP.md',
  'package.json',
];
for (const rel of requiredFiles) {
  check(`File exists: ${rel}`, fs.existsSync(path.join(ROOT, rel)));
}

// 2. JS Syntax checks
const jsFiles = [
  'src/engine.js',
  'src/geo_data.js',
  'src/ui.js',
  'tools/build_index.js',
  'tools/check_invariants.js',
  'tools/pack_release.js',
  'tests/test_and_benchmark.js',
];
for (const rel of jsFiles) {
  try {
    execFileSync(process.execPath, ['--check', path.join(ROOT, rel)], { stdio: 'pipe' });
    check(`Syntax clean: ${rel}`, true);
  } catch (err) {
    check(`Syntax clean: ${rel}`, false, (err.stderr || err.message || '').toString().trim());
  }
}

// 3. Zero Math.random() across src/* and index.html
const noMathRandomFiles = ['src/engine.js', 'src/geo_data.js', 'src/ui.js', 'index.html'];
for (const rel of noMathRandomFiles) {
  const txt = readUtf8(rel);
  const matches = txt.match(/\bMath\.random\b/g) || [];
  check(`Math.random === 0 in ${rel}`, matches.length === 0, `found=${matches.length}`);
}

// 4. Exact 3 inline <script> blocks in index.html + 100% byte-for-byte sync with src/*
const html = readUtf8('index.html');
const scriptBlocks = html.match(/<script>([\s\S]*?)<\/script>/g) || [];
check('index.html has exactly 3 inline <script> blocks', scriptBlocks.length === 3, `found=${scriptBlocks.length}`);

const srcOrder = ['src/engine.js', 'src/geo_data.js', 'src/ui.js'];
let i = 0;
const rebuilt = html.replace(/<script>([\s\S]*?)<\/script>/g, (m) => {
  if (i >= srcOrder.length) return m;
  const body = readUtf8(srcOrder[i++]);
  return '<script>\n' + body + '\n  </script>';
});
check(
  'index.html matches src/* 100% (build_index sync)',
  i === srcOrder.length && rebuilt === html,
  rebuilt === html ? 'in sync' : 'OUT OF SYNC — run `npm run build`'
);

// 5. Version consistency across src/engine.js, package.json, and status docs
const engineSrc = readUtf8('src/engine.js');
const verMatch = engineSrc.match(/const\s+VERSION\s*=\s*['"]([^'"]+)['"]/);
const engineVersion = verMatch ? verMatch[1] : null;
check('VERSION defined in src/engine.js', Boolean(engineVersion), engineVersion || 'missing');

if (engineVersion) {
  const pkg = JSON.parse(readUtf8('package.json'));
  check('package.json version matches src/engine.js', pkg.version === engineVersion, `${pkg.version} vs ${engineVersion}`);
  for (const doc of ['CHANGELOG.md', 'CHECKPOINT.md', 'QA_REPORT.md', 'ROADMAP.md']) {
    const firstChunk = readUtf8(doc).slice(0, 800);
    check(
      `${doc} references current version ${engineVersion}`,
      firstChunk.includes(engineVersion),
      `expected ${engineVersion} in header`
    );
  }
}

console.log(`\nSummary: ${passes.length} PASS, ${failures.length} FAIL`);
if (failures.length > 0) {
  process.exit(1);
}
