# รายงานการตรวจสอบระบบ (Audit Report) — Auditor W1-04
**ขอบเขต:** Central Banks, Currency Warfare, Sovereign Debt, Trade Wars & Sanctions
**เป้าหมาย:** World 2026 v2.7.1 | **วันที่ตรวจสอบ:** 2026-12-10 (Read-Only Audit)

## สรุปภาพรวมความรุนแรง
- **P0 (Critical):** 3 (`W1-04-01`, `W1-04-02`, `W1-04-03`)
- **P1 (High):** 5 (`W1-04-04`, `W1-04-05`, `W1-04-06`, `W1-04-07`, `W1-04-08`)
- **P2 (Medium):** 1 (`W1-04-09`) | **P3 (Low):** 1 (`W1-04-10`)

## รายละเอียดข้อค้นพบที่ยืนยันแล้ว (Verified Findings)

### `W1-04-01` — ชื่อฟิลด์ข้อมูลธนาคารกลางและหนี้สาธารณะไม่ตรงกันระหว่าง Engine, Chronicle และ UI (แสดงผล `undefined`)
- **Severity:** `P0` | **Category:** Schema Mismatch / UI & Narrative Data Corruption
- **Location:** `src/engine.js:13293-13340`, `4876`, `15476`, `15991`, `16074`; `src/ui.js:750`, `6187-6191`, `7370`, `8358`, `8407-8434`, `8451`, `8488-8496`
- **Evidence & Root Cause:** Engine สร้าง `goldTonnes`, `bondYieldPct`, `exchangeRateIndex`, `bankName`, `underSpeculativeAttackBy` (array), `op.summary` แต่ UI/Chronicle เรียก `goldReservesTons`, `bondYield10YPct`, `currencyStrengthIndex`, `cb.name`, `underSpeculativeAttack` (boolean), `op.text` รวมถึง `domesticHeldB`, `foreignHeldB`, `globalFinancialVolatility` ที่ไม่เคยถูกสร้าง
- **Domino Impact:** หน้าจอ Finance และข่าว Chronicle แสดง `undefined` หรือค่า fallback คงที่ ทำให้มองไม่เห็นวิกฤตการเงินจริง
- **Recommended Fix:** ยึด schema จาก `ensureGlobalFinanceAndCurrencyV210` แล้วแก้จุดอ้างอิงใน `engine.js`/`ui.js` ให้ตรงกันทั้งหมด พร้อมคำนวณฟิลด์ที่ขาดจริง

### `W1-04-02` — ช่องโหว่เสกทุนสำรอง FX ไม่จำกัด (Infinite Money Glitch) ใน `dump_bonds` และ `currency_swap_support`
- **Severity:** `P0` | **Category:** Economic / Mathematical Logic Bug
- **Location:** `src/engine.js:13477-13487`, `13500-13509` (`executeCurrencyWarfareOpV210`)
- **Evidence & Root Cause:** (1) `dump_bonds` ใช้ fallback `|| Math.min(35, Math.round(debtB.totalDebtB * 0.06))` เมื่อไม่ได้ถือพันธบัตรเป้าหมายหรือขายหมดแล้ว ทำให้บวก `fxReservesB` ฟรีทุกครั้ง (ทดสอบจริง: `TH` เรียก 2 ครั้ง FX พุ่ง `$235B → $264.8B → $294.6B`); (2) `currency_swap_support` เพิ่ม `cbB.fxReservesB` โดยไม่หักจากผู้ให้กู้ `A`
- **Domino Impact:** AI ที่เรียก `dump_bonds` ซ้ำในสงครามจะปั๊ม FX สำรองไร้ขีดจำกัด
- **Recommended Fix:** บังคับ `(debtB.foreignCreditors?.[actorStateId] || 0) >= 5` ใน `dump_bonds` และหัก/บันทึกภาระผูกพันจาก `cbA.fxReservesB` ใน `currency_swap_support`

### `W1-04-03` — ภาระดอกเบี้ยหนี้สาธารณะไม่เคยถูกหักจริง ไม่มีกลไก Sovereign Default และขาดลิงก์โดมิโนข้ามระบบ
- **Severity:** `P0` | **Category:** Missing Cross-System Domino Links
- **Location:** `src/engine.js:13544-13586`, `13484-13485`, `19345-19389`, `9654-9710`, `39126-39180`
- **Evidence & Root Cause:** `annualDebtServiceB` ไม่ถูกหักรายเดือน, ไม่มี Sovereign Default เมื่อ `treasuryB <= 0` และ `creditRating === 'SD'`, และ `inDebtCrisis`/`hyperinflation`/คว่ำบาตรไม่ส่งผลต่อ Military Readiness, Refugee Outflow, หรือ Company Survival (ระดับคว่ำบาตร 1 กับ 5 หักเท่ากัน)
- **Domino Impact:** ประเทศหนี้ท่วม 200–300% GDP หรือเงินเฟ้อ 50%+ ไม่ล้มละลายและกองทัพยังรบเต็มสูบ
- **Recommended Fix:** หัก `annualDebtServiceB / 12` รายเดือน, เพิ่มกลไก Sovereign Default และเชื่อม `hyperinflation`/`inDebtCrisis` เข้ากับ `stability`, `approval`, `militaryReadiness`, ผู้ลี้ภัยเศรษฐกิจ และ `solvency` ของบริษัท

### `W1-04-04` — ระบบจัดอันดับเครดิตหลังถูกคว่ำบาตรทำงานกลับด้าน: รัฐที่ถูกคว่ำบาตรถูกอัปเกรดเป็น `AAA`
- **Severity:** `P1` | **Category:** Mathematical / Logic Bug (Rating Inversion)
- **Location:** `src/engine.js:13214-13245`, `18141-18163` (`recomputeCreditRatingV210`), `18604-18608`
- **Evidence & Root Cause:** `CURRENCY_PROFILES_V210` มีเครื่องหมาย `+`/`-` (เช่น `'A-'`, `'AA+'`) แต่ `CREDIT_RATINGS_ORDER_V230` ไม่มี ทำให้ `indexOf('A-') === -1` เงื่อนไขเพดานไม่ทำงาน (ทดสอบจริง: คว่ำบาตร `TH` เครดิตพุ่งจาก `A-` เป็น `AAA` ทันที!)
- **Domino Impact:** กลไก Monotonic Non-Improvement พังและข่าวหั่นเครดิตขัดกับตัวเลขจริง
- **Recommended Fix:** Normalize เรตติ้ง (ตัด `+`/`-` หรือรองรับสเกลเต็ม) ก่อนเทียบ `indexOf` ทุกจุด

### `W1-04-05` — ข้อผิดพลาดคณิตศาสตร์อัตราแลกเปลี่ยน (`USD/USD != 1.0`), ค่าเงินไม่ซิงก์หลังสงครามการค้า และสัดส่วนทุนสำรองทะลุ 100%
- **Severity:** `P1` | **Category:** Mathematical / Economic Logic Bug
- **Location:** `src/engine.js:13405-13416`, `13426`, `13525`, `18594`
- **Evidence & Root Cause:** (1) `US.centralBank.exchangeRateVsUSD` กลายเป็น `0.97 USD/$` เมื่อ Fed ขึ้นดอกเบี้ย; (2) `L18594` ลด `exchangeRateIndex` แต่ไม่คำนวณ `exchangeRateVsUSD` ใหม่; (3) `shift_reserves_to_gold_brics` บวก `Gold`/`BRICS_LOCAL` ต่อเนื่องแม้ `USD` ชนพื้น 10% ทำให้ผลรวม `reserveComposition` พุ่งเป็น `135%`
- **Domino Impact:** ตัวเลขมหภาคเป็นไปไม่ได้ทางคณิตศาสตร์
- **Recommended Fix:** คง `exchangeRateVsUSD = 1.0` สำหรับ `USD`, อัปเดต `exchangeRateVsUSD` ที่ `L18594`, และคำนวณ `actualShift` ก่อนแบ่งบวกพอร์ตสำรอง

### `W1-04-06` — 9 ประเทศยูโรโซนใช้สกุล `EUR` แต่ปรับดอกเบี้ยและอัตราแลกเปลี่ยน `EUR/USD` แยกอิสระจากกัน
- **Severity:** `P1` | **Category:** 2026 Financial Realism / Monetary Union Symmetry
- **Location:** `src/engine.js:13218-13227`, `13354-13444`, `13544-13586`
- **Evidence & Root Cause:** `DE` และ `FR` ปรับดอกเบี้ยแยกกันจนได้ `EUR` สองดอกเบี้ยและสองอัตราแลกเปลี่ยนพร้อมกัน (`4.25% / 0.89` vs `2.25% / 0.94`)
- **Domino Impact:** ทำลายความสมจริงของ ECB ในปี 2026
- **Recommended Fix:** ซิงก์ `interestRatePct` และ `exchangeRateIndex`/`exchangeRateVsUSD` ร่วมกันทั้งกลุ่ม `currencyCode === 'EUR'` โดยยังคง `inflationPct`/`bondYieldPct`/`creditRating` แยกรายประเทศ

### `W1-04-07` — `_tradeMeasureMultV260` เป็น Dead Code, ความเป็นอิสระธนาคารกลางไม่ถูกบังคับใช้ และ AI ไม่มีกลไกลดดอกเบี้ย (Rate Ratchet)
- **Severity:** `P1` | **Category:** Dead Policy Hooks / AI Monetary Logic
- **Location:** `src/engine.js:33995-33997`, `34026-34045`, `13574-13585`, `18747-18760`
- **Evidence & Root Cause:** (1) `_tradeMeasureMultV260` ไม่ถูกอ่านที่ใดเลย; (2) พรรค `POPULIST` สั่ง `cut_rate` โดยไม่เช็ก `centralBank.independence`; (3) AI มีแต่ `hike_rate` ไม่มี `cut_rate` ทำให้ประเทศดอกเบี้ยสูง (`TR 45%`, `AR 35%`, `RU 18%`) ค้างตลอดเกมและฆ่าบริษัทในประเทศ
- **Domino Impact:** อุดมการณ์การค้าและความเป็นอิสระธนาคารกลางไร้ผล และเศรษฐกิจค้างดอกเบี้ยสูงถาวร
- **Recommended Fix:** คูณ `_tradeMeasureMultV260` ใน `runTradeWarMonthlyCycleV230`, ตรวจ `independence < 55` ก่อนแทรกแซง `POPULIST`, และเพิ่มเงื่อนไข `cut_rate` เมื่อเงินเฟ้อลดลง

### `W1-04-08` — Edge Case เมื่อรัฐรวมชาติ ถูกผนวก หรือพลัดถิ่น (Dangling References & ทุนสำรอง/หนี้หาย)
- **Severity:** `P1` | **Category:** State Lifecycle Integrity
- **Location:** `src/engine.js:4479-4542`, `6559-6592`, `6653-6675`, `13354-13358`, `13446-13455`, `18534-18545`
- **Evidence & Root Cause:** `unifyStates` ไม่รวม `fxReservesB`/`goldTonnes`/`totalDebtB` และไม่ล้าง `tradeWarV230.measures`/`foreignCreditors`/`fxFrozenBy`; ปฏิบัติการการเงินไม่บล็อก `st.isExiled`; `L18541` ไม่ตรวจ `Array.isArray(tgt.sanctionedBy)`
- **Domino Impact:** ทองคำ/หนี้หายวับเมื่อรวมชาติและเสี่ยง `TypeError` บนเซฟเก่า
- **Recommended Fix:** โอนย้าย/รวมสินทรัพย์-หนี้และล้าง dangling IDs ใน `unifyStates`, บล็อก `isExiled` และเพิ่ม `Array.isArray` guard ที่ `L18541`
