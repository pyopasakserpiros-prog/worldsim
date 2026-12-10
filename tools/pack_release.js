#!/usr/bin/env node
// usage (from project root):
//   node tools/pack_release.js [ThemeName] [--run-tests]
// Packages a clean deliverable ZIP into dist/ per Agents.docx delivery rules,
// verifies ZIP integrity (testzip), performs a clean-extract check in .pack_verify/,
// and prints size, file count, and SHA-256 checksum.
'use strict';

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { execFileSync } = require('child_process');

const ROOT = path.resolve(__dirname, '..');
const args = process.argv.slice(2);
const runTestsOnExtract = args.includes('--run-tests');
const themeArg = args.find((a) => !a.startsWith('--')) || 'Release';
const safeTheme = themeArg.replace(/[^A-Za-z0-9_-]/g, '');

// 1. Run invariants check first
console.log('=== [1/4] Verifying Hard-Lock Invariants ===');
execFileSync(process.execPath, [path.join(ROOT, 'tools/check_invariants.js')], {
  cwd: ROOT,
  stdio: 'inherit',
});

// 2. Read VERSION from src/engine.js
const engineSrc = fs.readFileSync(path.join(ROOT, 'src/engine.js'), 'utf8');
const verMatch = engineSrc.match(/const\s+VERSION\s*=\s*['"]([^'"]+)['"]/);
if (!verMatch) throw new Error('Could not find VERSION in src/engine.js');
const version = verMatch[1];
const verUnderscore = version.replace(/\./g, '_');

const distDir = path.join(ROOT, 'dist');
fs.mkdirSync(distDir, { recursive: true });
const zipName = `World2026_v${verUnderscore}_${safeTheme}.zip`;
const zipPath = path.join(distDir, zipName);

// 3. Build clean ZIP via Python zipfile (no external npm deps, no /tmp)
console.log(`\n=== [2/4] Packaging ${zipName} ===`);
const pyPack = `
import os, sys, zipfile

root = sys.argv[1]
zip_path = sys.argv[2]

include_files = [
    "Agents.docx",
    "README.md",
    "package.json",
    "CHANGELOG.md",
    "CHECKPOINT.md",
    "QA_REPORT.md",
    "ROADMAP.md",
    "index.html",
]
include_dirs = ["src", "tools", "tests", "docs", "ideas", ".agents"]
exclude_names = {".DS_Store", ".agent_cmd", ".agent_out", ".agent_status", "agent_runner.sh", "runner.log", "node_modules"}

entries = []
with zipfile.ZipFile(zip_path, "w", compression=zipfile.ZIP_DEFLATED, compresslevel=6) as zf:
    for rel in include_files:
        full = os.path.join(root, rel)
        if os.path.isfile(full):
            zf.write(full, rel)
            entries.append(rel)
    for d in include_dirs:
        base = os.path.join(root, d)
        if not os.path.isdir(base):
            continue
        for cur, dirs, files in os.walk(base):
            dirs[:] = sorted([x for x in dirs if x not in exclude_names])
            rel_dir = os.path.relpath(cur, root).replace(os.sep, "/")
            zf.writestr(rel_dir.rstrip("/") + "/", b"")
            for fn in sorted(files):
                if fn in exclude_names or fn.endswith(".tmp") or fn.endswith(".zip"):
                    continue
                full = os.path.join(cur, fn)
                arc = os.path.relpath(full, root).replace(os.sep, "/")
                zf.write(full, arc)
                entries.append(arc)

with zipfile.ZipFile(zip_path, "r") as zf:
    bad = zf.testzip()
    if bad is not None:
        raise RuntimeError(f"testzip() failed on: {bad}")
    for info in zf.infolist():
        if os.path.isabs(info.filename) or ".." in info.filename.split("/"):
            raise RuntimeError(f"Unsafe zip path: {info.filename}")

print(f"ZIP_OK files={len(entries)}")
`;

const packOut = execFileSync('python3', ['-c', pyPack, ROOT, zipPath], {
  cwd: ROOT,
  encoding: 'utf8',
});
console.log(packOut.trim());

// 4. Clean-Extract Verification in workspace-local .pack_verify/ (never /tmp)
console.log('\n=== [3/4] Clean-Extract Verification ===');
const verifyDir = path.join(ROOT, '.pack_verify');
fs.rmSync(verifyDir, { recursive: true, force: true });
fs.mkdirSync(verifyDir, { recursive: true });

try {
  execFileSync(
    'python3',
    ['-c', 'import sys, zipfile; zipfile.ZipFile(sys.argv[1]).extractall(sys.argv[2])', zipPath, verifyDir],
    { cwd: ROOT, stdio: 'inherit' }
  );
  execFileSync(process.execPath, [path.join(verifyDir, 'tools/check_invariants.js')], {
    cwd: verifyDir,
    stdio: 'inherit',
  });
  if (runTestsOnExtract) {
    console.log('\nRunning full test suite inside clean extract (--run-tests)...');
    execFileSync(
      process.execPath,
      ['--max-old-space-size=4096', path.join(verifyDir, 'tests/test_and_benchmark.js')],
      { cwd: verifyDir, stdio: 'inherit' }
    );
  }
} finally {
  fs.rmSync(verifyDir, { recursive: true, force: true });
}

// 5. Report Size, Count, SHA-256
console.log('\n=== [4/4] Deliverable Summary ===');
const stat = fs.statSync(zipPath);
const sha256 = crypto.createHash('sha256').update(fs.readFileSync(zipPath)).digest('hex');
console.log(`Path:   ${path.relative(ROOT, zipPath)}`);
console.log(`Size:   ${stat.size.toLocaleString()} bytes (${(stat.size / (1024 * 1024)).toFixed(2)} MB)`);
console.log(`SHA256: ${sha256}`);
