# WORLD 2026 — DEVELOPMENT CHECKPOINT (v2.7.2)

- **Current Version**: `2.7.2` (`World2026_v2_7_2_StopTheBleeding.zip`)
- **Automated QA Checks**: **471 / 471 PASSED (100%)** (`466` v1.0–v2.7.1 checks + `5` `[V2.7.2]` checks) + **162 / 162** Phase 1 targeted regression checks (`regression_v272_pr101..pr106.js`) + **31 / 31** Hard-Lock Invariants
- **360-Day Benchmark (`v2.7.2`)**: `9,075.75 ms` (`25.21 ms/day`, `3.85x` speedup vs v1.6 baseline, `98.1%` cognitive call reduction; Yearly Kin Cycle `3.20 ms`, Needs Refresh `1 ms`, Weekly Founder Eval `2 ms`)
- **Key Architectural Milestone**: Phase 1 Stop-the-Bleeding complete (`PR-101..PR-106`) — zero read-path mutations, XSS-safe UI, validated Edit Hub & Diplomacy 2.0 integrity, lossless single-pass Save/Load with IndexedDB + `.json` Import, and 100% idempotent `migrateWorld`.

# WORLD 2026 — DEVELOPMENT CHECKPOINT (v2.7.1)

- **Current Version**: `2.7.1` (`World2026_v2_7_1_PureObserverAndFullAutonomy.zip`)
- **Automated QA Checks**: **466 / 466 PASSED (100%)** (`453` legacy v1.0–v2.7.0 checks + `13` new v2.7.1 Pure Observer & Full Autonomy checks)
- **Key Architectural Milestone**: 100% Pure Observer + Edit-Only Sandbox (zero manual command buttons outside Edit Hub / Inline Edit) + 100% of all 64 simulation actions verified organically reachable from `stepDay` (including 9 newly wired systems via `runAutonomousFullAgencyCycleV271`).

# WORLD 2026 — DEVELOPMENT CHECKPOINT (v2.7.0)

- **Current Version**: `2.7.0` (`World2026_v2_7_0_PartiesAndLifePaths.zip`)
- **Automated QA Checks**: **453 / 453 PASSED (100%)** (`348` legacy v1.0–v2.5.0 checks + `58` v2.6.0 checks + `47` v2.7.0 checks)
- **360-Day Benchmark Performance**:
  - v2.5.0 Baseline: `6,738.34 ms` (`18.72 ms/day`)
  - v2.6.0 Checkpoint 1: `7,228.12 ms` (`20.08 ms/day`, `+1.36 ms/day` vs v2.5.0)
  - v2.7.0 Current: `8,914.31 ms` (`24.76 ms/day`)
  - Delta Added vs Part 1 (v2.6.0): **`+4.68 ms/day`** (`<= 13.0 ms/day` target)
  - Combined Delta (Part 1 + Part 2 vs v2.5.0): **`+6.04 ms/day`** (`<= 25.0 ms/day` target)
  - Sub-Module Timings: World Needs Refresh **`6 ms`** (`<= 80 ms`), Weekly Founder Eval **`34 ms`** (`<= 40 ms`), Life-Path Decision **`< 1 ms`** (`<= 20 ms`), Yearly Kin Cycle **`17.90 ms`** (`<= 40 ms`).
- **Soak & Determinism Verification**:
  - 5-Year (1,825-Day) Determinism: 100% identical companies (211), youth records (141), and chosen life paths.
  - 10-Year (3,650-Day x 2 seeds) Headless Soak: 0 exceptions, 0 NaN values, all hard caps strictly respected (`chronicle <= 480`, `NPCs <= 2,600`, `parties <= 420`, `companies <= 220`, `youths <= 400`, `actionLedger <= 1,500`).

# WORLD 2026 — DEVELOPMENT CHECKPOINT (v2.6.0)

- **Current Version**: `2.6.0` (`World2026_v2_6_0_PartiesAndInfluenceWeb.zip`)
- **Automated QA Checks**: **406 / 406 PASSED (100%)** (`348` legacy v1.0–v2.5.0 checks + `58` new v2.6.0 checks)
- **360-Day Benchmark Performance**:
  - v2.5.0 Baseline: `6,738.34 ms` (`18.72 ms/day`)
  - v2.6.0 Current: `7,228.12 ms` (`20.08 ms/day`)
  - Average Delta Added: **`+1.36 ms/day`** (`<= 12.0 ms/day` target)
  - Single National Election: **`7.0 ms`** (`<= 120 ms` target)
  - Influence Web Monthly Refresh: **`20.0 ms`** (`<= 100 ms` target)
- **10-Year (3,650-Day) & 5-Year (1,825-Day) Headless Soak**:
  - 100% Determinism verified across two identical-seed worlds after 1,825 days (373 active parties, identical seat tables, ruling parties, and election histories).
  - Distinct Chronicle Variety over soak: `PARTY: 186`, `NATIONAL_ELECTION: 76`, `COALITION: 41` (target >= 8 each).
  - Active party cap strictly respected (`<= 420`), `chronicle <= 480`, and 0 NaN values across all state/city/NPC/house/party fields.

# WORLD 2026 — DEVELOPMENT CHECKPOINT (v2.5.0)

- **Current Version**: `2.5.0` (`World2026_v2_5_0_DynastiesReferendumsUnderground.zip`)
- **Automated QA Checks**: **348 / 348 PASSED (100%)** (`148` legacy + `9` report formats in `[10]` + `69` v2.3.0 + `71` v2.4.0 + `51` v2.5.0 & Addendum checks)
- **360-Day Benchmark Performance**:
  - v2.4.0 Baseline: `6,674.35 ms` (`18.54 ms/day`)
  - v2.5.0 Current: `6,738.34 ms` (`18.72 ms/day`)
  - Average Delta Added: **`+0.18 ms/day`** (`<= 4.0 ms/day` target)
  - Yearly Kin Cycle (`runAnnualKinCycleV250`): **`25.20 ms`** (`<= 40.0 ms` target)
- **10-Year (3,650-Day) Headless Soak**:
  - Fresh & Migrated worlds completed 3,650 days with **0 exceptions** and **0 NaN values** across all state/city/NPC/house numeric fields (`gdpB, treasuryB, stability, approval, popM, safety, economy, prestige, wealthM`).
  - All array caps strictly respected (`chronicle <= 480`, `kinV250.marriages <= 150`, `kinV250.crises <= 6`, `kinV250.archiveCrises <= 30`, `undergroundV250.movements <= 12`, `undergroundV250.movementArchive <= 40`, `undergroundV250.referendums <= 6`, `undergroundV250.referendumArchive <= 40`, `undergroundV250.attacks <= 40`, `undergroundV250.attackArchive <= 100`, `undergroundV250.hostageCrises <= 3`).

# WORLD 2026 — DEVELOPMENT CHECKPOINT (v2.4.0)

- **Current Version**: `2.4.0` (`World2026_v2_4_0_DisastersScandalsDefections.zip`)
- **Automated QA Checks**: **291 / 291 PASSED** (`148` legacy + `69` v2.3.0 + `74` v2.4.0 & Addendum checks)
- **360-Day Benchmark Performance**:
  - v2.3.0 Baseline: `5,586.20 ms` (`15.52 ms/day`)
  - v2.4.0 Current: `6,674.35 ms` (`18.54 ms/day`)
  - Average Delta Added: **`+3.02 ms/day`** (`<= 4.0 ms/day` target)
- **10-Year (3,650-Day) Headless Soak**:
  - Fresh & Migrated worlds completed 3,650 days with **0 exceptions** and **0 NaN values** across all state/city/NPC numeric fields.
  - All array caps strictly respected (`chronicle <= 480`, `disasterV240.active <= 6`, `disasterV240.archive <= 40`, `scandalV240.active <= 12`, `scandalV240.archive <= 60`, `defectionV240.defectors <= 80`, `defectionV240.archive <= 60`, `assassinationV240.plots <= 8`, `assassinationV240.archive <= 60`).


# WORLD 2026 — CHECKPOINT STATE (Version 2.3.0)

## Current Version
- **Version:** `2.3.0` (`V2.3 Summits, Trade Wars, Refugees, Legislation, Executive Policies, Retaliation & Cross-System Integration Patch`)
- **Previous Baseline:** `2.2.0` (`Rich Chronicle, Stacked Date/Category Mobile UI, 4-Phase Deep Battle Reports & Multi-Format Reporting Engine`)

## V2.3.0 New Systems & UI Upgrades Implemented
1. **International Summit & Peace-Treaty Drafting Table (`T1 — SUMMIT, TREATY, STATE_VISIT`)**
   - รองรับการประชุมซัมมิต 5 ประเภท (`PEACE_TREATY`, `CEASEFIRE`, `TRADE_ACCORD`, `SANCTION_RELIEF`, `SECURITY_PACT`) และมาตราข้อตกลง 10 รูปแบบ (`CLAUSE_TYPES_V230`)
   - เดินกระบวนการเจรจา 5 ระยะ (`PREPARATION`, `OPENING`, `BARGAINING`, `DRAFTING`, `SIGNING`) พร้อมการคำนวณ `pressureV230`, `temperamentV230`, `willingnessV230`, การคัดเลือกผู้แทนเจรจา (`pickNegotiatorsV230`) และเจ้าภาพคนกลาง (`pickHostV230`)
   - เชื่อมโยงผลลัพธ์การลงนามและการละเมิดสัญญาเข้ากับระบบสงคราม (`endWarPeace`, `fieldArmies`, `warPlan`, `reparations`), ระบบพันธมิตร (`evaluateStateAllianceCalculusV210`, `cohesion`) และระบบการทูต
2. **Trade War & Sanction Escalation Ladder (`T2 — TRADE_WAR`)**
   - บันไดมาตรการกีดกันทางการค้าและคว่ำบาตร 5 ระดับ ครอบคลุม 8 อุตสาหกรรมยุทธศาสตร์
   - เชื่อมโยงกับระบบธนาคารกลางและหนี้สาธารณะ (`bondYieldPct`, `recomputeCreditRatingV210`, `setCentralBankPolicyV210` สำหรับ `hike_rate` และ `defend_currency`, `executeCurrencyWarfareOpV210` สำหรับ `freeze_fx_reserves` และ `dump_bonds`, และการปลดอายัด `fxFrozenBy` เมื่อยกเลิกมาตรการ)
3. **Refugee & Migration Waves (`T3 — MIGRATION`)**
   - จำลองคลื่นผู้ลี้ภัยจากสงคราม การยึดครอง ภัยพิบัติ (`onDisasterV230`) และการล่มสลายของรัฐ พร้อมนโยบายพรมแดน (`OPEN`, `QUOTA`, `CLOSED`), การโอนงบขาดดุลเข้าสู่ `sovereignDebt.totalDebtB`, การเกิดจลาจลต้านผู้ลี้ภัยเชื่อมกับ `world.pendingRiots` และการเดินทางกลับภูมิลำเนา (`RETURNING`)
4. **Legislation & Regime Hub + Executive Policies & Retaliation (`T4 — LEGISLATION, EXECUTIVE_POLICY, RETALIATION`)**
   - เพิ่มแท็บหน้าต่างหลัก **`⚖️ สภานิติบัญญัติ & กฎหมาย (Legislation & Regime Hub)`** (`view_legislation`) และ **`🕊️ ซัมมิต/การค้า/ผู้ลี้ภัย`** (`view_summit`) ครบทั้ง 60 ประเทศทั่วโลก
   - ระบบร่างกฎหมายอ้างอิงโลกจริง 12 ฉบับ (`LAW_CATALOGUE_V230`) และนโยบายฝ่ายบริหาร/ต่างประเทศ 12 รูปแบบ (`EXECUTIVE_POLICY_CATALOGUE_V230`) พร้อมระบุผู้ได้ประโยชน์ ผู้เสียประโยชน์ ผู้อยู่เบื้องหลัง และปฏิกิริยาตอบโต้สด 3 ระดับ (`NPCs`, `Corporations`, `Foreign Powers`)
5. **Chronicle & Watchlist Multi-Select Category Checkboxes**
   - สามารถติ๊กเลือกหมวดหมู่รายงานที่ต้องการรับชมได้อย่างอิสระทั้งในหน้าต่าง **พงศาวดาร (`view_chronicle`)** และ **ศูนย์ติดตาม (`view_watchlist`)** พร้อมลิ้งค์กดอ่านรายงานเจาะลึก 3 มุมมองทุกรายการ
