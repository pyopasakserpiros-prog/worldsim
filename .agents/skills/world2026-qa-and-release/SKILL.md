---
name: world2026-qa-and-release
description: >-
  Run automated tests, Hard-Lock invariant checks, 10-system bug audits,
  documentation sync, and clean ZIP release packaging for WORLD 2026 (worldsim).
  Use before committing patches, auditing bugs, verifying builds, or packaging releases.
---

# WORLD 2026 QA, Audit & Release Runbook

## 1. Standard Verification Commands
Always run from the repository root (via Termux Agent Runner on Android):

1. **Fast Hard-Lock Check (~1s)**:
   ```bash
   npm run check:invariants
   ```
   Verifies `Agents.docx` presence, JS syntax on all source/tool/test files, `Math.random === 0`, exact 3 `<script>` blocks, byte-for-byte `index.html` sync with `src/*`, and `VERSION` consistency across `src/engine.js`, `package.json`, and status docs.

2. **Rebuild Playable Single-File Bundle**:
   ```bash
   npm run build
   ```

3. **Full Automated QA, Benchmark, Determinism & 10-Year Soak**:
   ```bash
   npm test
   ```
   Runs `node --max-old-space-size=4096 tests/test_and_benchmark.js` (4GB V8 heap prevents default 2GB OOM on Termux/Android).
   - Never delete or disable existing checks; add regression tests for every bug fix or new feature.
   - Must achieve **100% PASS (0 FAIL)**.

## 2. Deep Bug Audit Checklist (10 Mandatory System Groups)
When auditing the game, inspect real source code with exact file names, function names, and line numbers across all 10 groups:
1. Core Loop, Determinism, Save/Load, Migration & Performance
2. Geopolitics, Diplomacy, Alliances, Summits & Treaties
3. Warfare, Logistics, Carrier Ops & Occupation
4. Macroeconomics, Central Banks, Currency Warfare, Trade Wars & 16-Needs
5. Political Parties, National/Regional Elections, Coalitions & Legislation
6. Disasters, Epidemics, Scandals, Trials, Defections & Assassinations
7. Dynasties, Bloodlines, Succession, Separatism, Referendums & Terror
8. Universal Actor Attribution, Action Ledger, Entrepreneurs & Youth Life Paths
9. Chronicle, Deep Reports, Real Names & Watchlist
10. UI Windows (`view_*`), Map, Modals, Mobile Layout & Bundle Sync

Classify findings strictly as `P0` (Blocker/Crash/NaN/Save/Determinism), `P1` (Logic/Symmetry/Wiring), `P2` (Balance/UI/Edge-Case/Perf), or `P3` (Polish).

## 3. Patch Closeout & Documentation Sync
Before finalizing any version bump or major fix:
- Update `VERSION` in `src/engine.js` and `version` in `package.json`.
- Update `CHANGELOG.md`, `CHECKPOINT.md`, `QA_REPORT.md`, `ROADMAP.md`, and `tests/benchmark_results.json` to match verified run results.
- Update `docs/ACTOR_AUDIT_V270.md` or `docs/REAL_NAMES_V250.md` if touched.
- Run `npm run build && npm run check:invariants && npm test`.

## 4. Clean Release Packaging
```bash
npm run pack -- <ThemeName>
# Full clean-extract test verification:
npm run pack -- <ThemeName> --run-tests
```
Outputs to `dist/World2026_vX_Y_Z_<ThemeName>.zip` (gitignored on `main`), validates `testzip()`, verifies clean extraction in `.pack_verify/`, and reports file size, count, and SHA-256 checksum. Store archival release zips on the `archive/release-zips` branch—never on `main`.
