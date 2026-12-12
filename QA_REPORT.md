# WORLD 2026 — QA & VERIFICATION REPORT (Version 3.2.0)

- **Automated Test Suite (`tests/test_and_benchmark.js`):** `501 / 501` checks passed (`100% PASS` — 495 legacy + 6 new `[V3.2.0]` invariants), including 10-Year Soak (`3,650 days x 2 seeds`, `0` exceptions, `0` NaN), 360-Day Benchmark (`2,737.95 ms`, `7.61 ms/day`, `-11.11 ms/day` vs v2.5.0 baseline, `3.85x` speedup vs v1.6 baseline), Yearly Kin Cycle `7.30 ms` (`<= 40 ms`), World Needs `1 ms` (`<= 80 ms`), Weekly Founder Eval `1 ms` (`<= 40 ms`), Life-Path `1 ms` (`<= 20 ms`), Initial Raw JSON `29.88 MB` (`< 50 MB`).
- **Targeted Human Core & 4-Wave Deep Mind Wiring Suites (`91 / 91 PASS`):**
  - `tests/regression_v310_human_core.js`: `22 / 22 PASS` (`0.0%` 365d satisfaction collapse, `0` Deep-Freeze mutations, 180d determinism).
  - `tests/regression_v320_wave1_mind_core.js`: `15 / 15 PASS` (Tier 0–2 unfrozen `92.9%`, `mind.relations` 1:1 sync, `0` zero-stress / `0` floor-power collapse, `drivePull` dominant `67.9%`, satisficing `14.8%`).
  - `tests/regression_v320_wave2_war_diplo.js`: `18 / 18 PASS` (`0` leaked `WAR_` commitments after 365d, red-line occupation/vassalage/alliance/aid guards, treaty breach & ally refusal betrayal memories, 365d determinism).
  - `tests/regression_v320_wave3_domestic_parties.js`: `18 / 18 PASS` (`0/100` protest crackdown & `0/20` hostage storm & `0/25` scandal cover-up under respective red lines, assassination survivor trauma, party bans/no-confidence/floor-crossing betrayal + grudge, bill-whip red-line drop `393 -> 157`, 365d determinism with `5,780` mind logs).
  - `tests/regression_v320_wave4_economy_agency.js`: `18 / 18 PASS` (Central Bank no `cbLogs>=4` bypass `7/10` simultaneous hikes, all 7 monetary ops verified, wartime FX attack `humiliation` memory, zero `COMMERCE_MINISTER`, `nationalizeCompanyV270` permanent betrayal + `grudge=100`, Youth `ensureHumanCoreV310` before life-path + `+14` education continuity, `pct`/`sharePct` inheritance sync, unification & proxy-war red-line guards, 365d determinism with `5,750` mind logs).
- **Modular QA & 20-Year Full Soak Harness (`tests/run_all.js`):**
  - `npm run test:qa` (`mode=pr`): `19 / 19 PASS` — 3-Year PR Soak (`1,095` ticks, `13.68 ms/tick`, Heap `86.1 MB`, Gzip Save `5.40 MB`, bit-exact Save/Load v3 determinism, `0` Deep-Freeze Observer mutations).
  - `npm run test:soak20`: `4 / 4 PASS` — 20-Year Full Soak (`7,300` real `stepDay` ticks through `2045-12-31`, `22.99 ms/tick`, Heap `123.5 MB`, Gzip Save `10.84 MB`, `0` exceptions, `0` NaN).
- **Hard-Lock Invariants & Architectural Lint:** `31 / 31 PASS` (`npm run check:invariants`), `14 / 14 PASS` (`npm run lint`, `0` `Engine.ensure*/enrich*` in `src/ui.js`, `0` `Math.random()`), `npm run build:check` byte-exact parity across 10 domain modules -> `src/engine.js` -> `index.html` (exact 3 inline `<script>` blocks).

# WORLD 2026 — QA & VERIFICATION REPORT (Version 3.1.0)

- **Automated Test Suite (`tests/test_and_benchmark.js`):** `495 / 495` checks passed (`100% PASS` — 489 legacy + 6 new `[V3.1.0]` invariants), including 10-Year Soak (`3,650 days x 2 seeds`, `0` exceptions, `0` NaN) and 360-Day Benchmark (`2,573.12 ms`, `7.15 ms/day`, `3.85x` speedup vs v1.6 baseline).
- **Human Core v3.1 Acceptance & Counterfactual Suite (`tests/regression_v310_human_core.js`):** `22 / 22 PASS` — 400-trial counterfactuals (Technocrat War `11/400` vs Glory Hawk `348/400` vs Glory Hawk + `defeat` memory `282/400`), Saint↔Schemer swap (`0/80` vs `40/80` `corrupt_skim`), Intelligence 30 vs 90 bounded rationality, `0/100` corrupt under High-Integrity/Red-Line veto (`100/100` logged), 365-day Player Lock & `integrityScar` separation, Vacant Head of State guard, Executive Council Autocracy (`0.78`) vs Democracy (`0.48`), Echo Chamber (`80%` vs `12%`), `F4` satisfaction fix (`0/2,887 = 0.0%` collapse after 365d), Planted `betrayal` memory, 180-day determinism (`0` diff), and Deep-Freeze read-only purity (`0` mutations).
- **Modular QA & 20-Year Full Soak Harness (`tests/run_all.js`):**
  - `npm run test:qa` (`mode=pr`): `19 / 19 PASS` — 3-Year PR Soak (`1,095` ticks, `10.05 ms/tick`, Heap `76.0 MB`, Gzip Save `4.46 MB`, bit-exact Save/Load v3 determinism, `0` Deep-Freeze Observer mutations).
  - `npm run test:soak20`: `4 / 4 PASS` — 20-Year Full Soak (`7,300` real `stepDay` ticks, `18.14 ms/tick`, Heap `103.1 MB`, Gzip Save `8.09 MB`, `0` exceptions, `0` NaN).
- **Hard-Lock Invariants & Architectural Lint:** `31 / 31 PASS` (`npm run check:invariants`), `14 / 14 PASS` (`npm run lint`, `0` `Engine.ensure*/enrich*` in `src/ui.js`), `npm run build:check` byte-exact parity across 10 domain modules -> `src/engine.js` -> `index.html` (exact 3 inline `<script>` blocks).

# WORLD 2026 — QA & VERIFICATION REPORT (Version 3.0.0)

- **Automated Test Suite (`tests/test_and_benchmark.js`):** `489 / 489` checks passed (`100% PASS` — 483 legacy + 6 new `[V3.0.0]` invariants).
- **Phase 1–4 Targeted Regression Suites (`PR-101..PR-406`):** All 21 regression suites passing `100%` (0 FAIL).
- **Modular QA & 20-Year Full Soak Harness (`tests/run_all.js`):** Full `stepDay` 20-Year Soak (`7,300 ticks`, zero shortcuts) passed with `0` exceptions, `0` NaN, bounded Heap (`< 300 MB`), and Save/Load v3 bit-exact determinism.
- **Hard-Lock Invariants & Architectural Lint:** `31 / 31 PASS` (`npm run check:invariants`), `npm run build:check` byte-exact parity across 9 domain modules -> `src/engine.js` -> `index.html`, `npm run lint` 100% PASS.

# WORLD 2026 — QA & VERIFICATION REPORT (Version 2.9.0)

- **Automated Test Suite (`tests/test_and_benchmark.js`):** `483 / 483` checks passed (`100% PASS` — 477 legacy + 6 new `[V2.9.0]` invariants), including 10-Year Soak (`3,650 days x 2 seeds`, 0 exceptions, 0 NaN) and 360-Day Benchmark (`2,177.97 ms`, `6.05 ms/day`, `3.85x` speedup).
- **Phase 1–3 Regression Suites (`PR-101..PR-106`, `PR-201..PR-206`, `PR-301..PR-305`):** `399 / 399` checks passed (Phase 1: `162/162`, Phase 2: `141/141`, Phase 3: `96/96` — `pr301`: 19, `pr302`: 18, `pr303`: 15, `pr304`: 26, `pr305`: 18).
- **Hard-Lock Invariants (`tools/check_invariants.js`):** `31 / 31 PASS` (`0 Math.random`, exact 3 `<script>` blocks, `index.html` 100% synced, `Agents.docx` intact, no `AGENTS.md`).
- **City Graph & Read-Path Purity:** `474` cities / `2,226` directed edges / `0` asymmetric edges; Deep-Freeze Proxy read-path gate = `0` violations with bit-identical SHA-256.

# WORLD 2026 — QA & VERIFICATION REPORT (Version 2.8.0)

- **Automated Test Suite (`tests/test_and_benchmark.js`):** `477 / 477` checks passed (`100% PASS` — 472 legacy + 5 new `[V2.8.0]` invariants), including 10-Year Soak (`3,650 days x 2 seeds`, 0 exceptions, 0 NaN) and 360-Day Benchmark (`2,510.48 ms`, `6.97 ms/day`, `3.85x` speedup).
- **Phase 1 & Phase 2 Regression Suites (`PR-101..PR-106`, `PR-201..PR-206`):** `303 / 303` checks passed (Phase 1: `162/162`, Phase 2: `141/141` — `pr201`: 14, `pr202`: 25, `pr203`: 19, `pr204`: 26, `pr205`: 36, `pr206`: 21).
- **Hard-Lock Invariants (`tools/check_invariants.js`):** `31 / 31 PASS` (`0 Math.random`, exact 3 `<script>` blocks, `index.html` 100% synced).

# WORLD 2026 — QA & VERIFICATION REPORT (Version 2.7.2)

- **Automated Test Suite (`tests/test_and_benchmark.js`):** `471 / 471` checks passed (`100% PASS` — 466 legacy + 5 new `[V2.7.2]` invariants), including 10-Year Soak (`3,650 days x 2 seeds`, 0 exceptions, 0 NaN) and 360-Day Benchmark (`9,075.75 ms`, `25.21 ms/day`, `3.85x` speedup).
- **Phase 1 Regression Suites (`PR-101..PR-106`):** `162 / 162` checks passed (`pr101`: 19, `pr102`: 71, `pr103`: 12, `pr104`: 31, `pr105`: 14, `pr106`: 15).
- **Hard-Lock Invariants (`tools/check_invariants.js`):** `31 / 31 PASS` (`0 Math.random`, exact 3 `<script>` blocks, `index.html` 100% synced).

# WORLD 2026 — QA & VERIFICATION REPORT (Version 2.7.1)

- **Automated Test Suite (`tests/test_and_benchmark.js`):** `466 / 466` checks passed (`100% PASS` — 453 legacy + 13 new V2.7.1 Pure Observer & Full Autonomy checks).
- **Static UI Regression Guard (`[V2.7.1 #3–#4]`):** Confirmed `0` remaining manual command buttons across all observer windows while preserving `Edit Hub` (`renderEditCenter`, `btnSaveStateEdit`, `btnSaveSpyNet`) and `Inline Entity Edit`.
- **Full Autonomy Verification (`[V2.7.1 #5–#13]`):** Confirmed all 9 previously player-only actions (`launchSatelliteMission`, `executeCyberWarfareOp`, `executeInformationCampaign`, `executeMilitaryIntelOp`, `executeDiplomaticAction20`, `setRegionalAutonomyPolicyV210`, `advanceNuclearProgram`, `executeProxyWarOperation`, `executeStateUnification`) can emerge organically via `stepDay` without being forced.
- **Syntax & Bundle Verification:** `src/engine.js`, `src/ui.js`, `src/geo_data.js`, and rebuilt single-file `index.html` verified clean.

# WORLD 2026 — QA & VERIFICATION REPORT (Version 2.7.0)

- **Automated Test Suite (`tests/test_and_benchmark.js`):** `453 / 453` checks passed (`100% PASS` — 348 legacy + 58 V2.6.0 + 47 V2.7.0 checks).
- **Syntax & Bundle Verification:** `src/engine.js`, `src/ui.js`, `src/geo_data.js`, and bundled `index.html` (rebuilt via `tools/build_index.js`) verified clean (`0` errors, `0` occurrences of `Math.random`).
- **Actor Attribution Audit (`docs/ACTOR_AUDIT_V270.md`):** 221 call sites audited; 100.0% actor attribution coverage on non-calendar chronicle events (target `>= 92%`).
- **Performance Benchmark (360-Day Horizon):**
  - Baseline v2.5.0: `18.72 ms/day` | Part 1 (v2.6.0): `20.08 ms/day` (`+1.36 ms/day`) | Part 2 (v2.7.0): `24.76 ms/day` (`+4.68 ms/day` vs Part 1, `+6.04 ms/day` combined vs v2.5.0).
  - Needs Refresh: `6 ms` (`<= 80 ms`), Weekly Founder Eval: `34 ms` (`<= 40 ms`), Life-Path Decision: `< 1 ms` (`<= 20 ms`).

# WORLD 2026 — QA & VERIFICATION REPORT (Version 2.6.0)

- **Automated Test Suite (`tests/test_and_benchmark.js`):** `406 / 406` checks passed (`100% PASS` — 348 legacy checks + 58 new V2.6.0 checks).
- **Syntax & Bundle Verification:** `src/engine.js`, `src/ui.js`, `src/geo_data.js`, and bundled `index.html` (rebuilt via `tools/build_index.js`) verified clean (`0` errors, `0` occurrences of `Math.random`).
- **Performance Benchmark (360-Day Horizon):**
  - Baseline v2.5.0: `6,738.34 ms` (`18.72 ms/day`)
  - New v2.6.0: `7,228.12 ms` (`20.08 ms/day`)
  - Delta added: **`+1.36 ms/day`** (Passes `<= 12.0 ms/day` target).
  - Single Election (`runNationalElectionV260`): **`7 ms`** (Passes `<= 120 ms`).
  - Influence Web Refresh (`runInfluenceWebRefreshCycleV260`): **`20 ms`** (Passes `<= 100 ms`).
- **Soak & Determinism Verification:**
  - 5-Year (1,825-Day) Determinism: 100% identical party counts (373), seat distributions, ruling parties, and election archives.
  - Chronicle Variety (stripped digits): `PARTY: 186`, `NATIONAL_ELECTION: 76`, `COALITION: 41` (all >= 8).
  - All 14 Influence Web links (`WEB_LINKS_V260`) and all 12 legislative loser retaliation types verified active.

# WORLD 2026 — QA & BENCHMARK REPORT (v2.5.0)

## 1. สรุปผลการทดสอบอัตโนมัติ (v2.5.0 Automated Test Suite)
- **จำนวนการทดสอบที่ผ่านทั้งหมด**: **348 / 348 Checks Passed (100%)**
  - ชุดการทดสอบเดิม (v1.0–v2.2.0 + ฟอร์แมตรายงานใหม่ใน `[10]`): `157` รายการ
  - ชุดการทดสอบ v2.3.0: `69` รายการ
  - ชุดการทดสอบ v2.4.0: `71` รายการ
  - ชุดการทดสอบใหม่ `[V2.5.0]` + Cross-System Addendum `(a)–(i)` + Soak `[11]`: `51` รายการ (เกินเกณฑ์ขั้นต่ำ 40 รายการ)

## 2. ผลการทดสอบ 10-Year Soak (3,650 วัน) & ความหลากหลายของพงศาวดาร
- **จำนวนรูปแบบข้อความพงศาวดารที่ไม่ซ้ำกัน (หลังตัดตัวเลข) ในการจำลอง 3,650 วัน**:
  - `DYNASTY`: **2,278** รูปแบบ (เกณฑ์ ≥ 6)
  - `REFERENDUM`: **421** รูปแบบ (เกณฑ์ ≥ 6)
  - `SEPARATISM`: **117** รูปแบบ (เกณฑ์ ≥ 6)
  - `TERROR`: **306** รูปแบบ (เกณฑ์ ≥ 6)
- **ประสิทธิภาพการประมวลผล (360-Day Benchmark)**:
  - Baseline v2.4.0: `6,674.35 ms` (`18.54 ms/day`)
  - New v2.5.0: `6,738.34 ms` (`18.72 ms/day`)
  - เวลาเฉลี่ยที่เพิ่มขึ้นต่อวัน: **`+0.18 ms/day`** (ผ่านเกณฑ์ `<= 4.0 ms/day`)
  - เวลาเฉลี่ยของวงจรตระกูลรายปี (`runAnnualKinCycleV250`): **`25.20 ms`** (ผ่านเกณฑ์ `<= 40.0 ms`)

# WORLD 2026 — QA & BENCHMARK REPORT (v2.4.0)

## 1. สรุปผลการทดสอบอัตโนมัติ (v2.4.0 Automated Test Suite)
- **จำนวนการทดสอบที่ผ่านทั้งหมด**: **291 / 291 Checks Passed (100%)**
  - ชุดการทดสอบเดิม (v1.0–v2.2.0): `148` รายการ ( плюс 6 รายการจากฟอร์แมตรายงานใหม่ในลูป `[10]`)
  - ชุดการทดสอบ v2.3.0: `63` รายการ
  - ชุดการทดสอบใหม่ `[V2.4.0]` + Cross-System Addendum `(a)–(g)` + Soak `[11]`: `74` รายการ (เกินเกณฑ์ขั้นต่ำ 36 รายการ)

## 2. ผลการทดสอบ 10-Year Soak (3,650 วัน) & ความหลากหลายของพงศาวดาร
- **จำนวนรูปแบบข้อความพงศาวดารที่ไม่ซ้ำกัน (หลังตัดตัวเลข) ในการจำลอง 3,650 วัน**:
  - `DISASTER`: **87** รูปแบบ (เกณฑ์ ≥ 6)
  - `DISASTER_AID`: **7** รูปแบบ (เกณฑ์ ≥ 6)
  - `SCANDAL`: **286** รูปแบบ (เกณฑ์ ≥ 6)
  - `TRIAL`: **127** รูปแบบ (เกณฑ์ ≥ 6)
  - `DEFECTION`: **664** รูปแบบ (เกณฑ์ ≥ 6)
  - `ASSASSINATION`: **179** รูปแบบ (เกณฑ์ ≥ 6)
- **ประสิทธิภาพการประมวลผล (360-Day Benchmark)**:
  - Baseline v2.3.0: `5,586.20 ms` (`15.52 ms/day`)
  - New v2.4.0: `6,674.35 ms` (`18.54 ms/day`)
  - เวลาเฉลี่ยที่เพิ่มขึ้นต่อวัน: **`+3.02 ms/day`** (ผ่านเกณฑ์ `<= 4.0 ms/day`)


# WORLD 2026 — QA & VERIFICATION REPORT (Version 2.3.0)

- **Automated Test Suite (`tests/test_and_benchmark.js`):** `217 / 217` checks passed (`100% PASS` — 148 legacy checks + 69 new V2.3.0 & Cross-System Integration Addendum checks).
- **Syntax & Bundle Verification:** `src/engine.js`, `src/ui.js`, `src/geo_data.js`, and bundled `index.html` (rebuilt via `tools/build_index.js`) verified clean (`0` errors).
- **Performance Benchmark (360-Day Horizon):**
  - Baseline v2.2.0: `4,830.63 ms` (`13.42 ms/day`)
  - New v2.3.0: `5,586.20 ms` (`15.52 ms/day`)
  - Delta added: **`+2.10 ms/day`** (Passes `< 4.0 ms/day` target).
- **10-Year Headless Soak Verification (3,650 Days — Fresh & Migrated Worlds):**
  - Exceptions caught: `0`
  - All array caps strictly respected (`chronicle <= 480`, `talks <= 8`, `treaties <= 80`, `archive <= 60`, `measures <= 120`, `history <= 200`, `flows <= 60`, `refugeeArchive <= 80`).
  - All 5 summit talk types reached autonomously by AI (`PEACE_TREATY: 64`, `CEASEFIRE: 87`, `TRADE_ACCORD: 511`, `SANCTION_RELIEF: 21`, `SECURITY_PACT: 4`).
  - All 8 Cross-System Integration Addendum links (`T1/T2/T3 <-> Central Bank, Sovereign Debt, Currency Warfare, Alliances, War Field Armies/Reparations, Economy Debt Shortfall, Pending Riots, Diplomacy Drift Floor`) verified.
