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
