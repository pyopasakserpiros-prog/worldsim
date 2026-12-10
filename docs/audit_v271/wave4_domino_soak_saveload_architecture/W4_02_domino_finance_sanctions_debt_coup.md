# รายงานตรวจสอบเชิงลึก (Forensic Domino-Chain Audit) — W4-02
**ขอบเขต:** Domino Chain 2 — วิกฤตการเงิน / การคว่ำบาตร / สงครามการค้า ➔ หนี้สาธารณะ / อัตราแลกเปลี่ยน / ธนาคารกลาง ➔ ความไม่สงบทางสังคม ➔ รัฐประหาร / การเปลี่ยนระบอบ  
**เป้าหมาย:** World 2026 v2.7.1 (`/working_dir/c_e0709140ac013b10/world2026_dev/src/engine.js`, 41,564 บรรทัด)  
**โหมดการตรวจสอบ:** Read-Only Forensic Code Inspection + Live Headless Node.js Simulations (180–365 วัน)  

---

## 1. สรุปภาพรวมห่วงโซ่โดมิโน (Executive Summary of Domino Chain 2)

จากการรันจำลองแบบ Headless Node.js ระยะ 180–365 วัน (Baseline และ Stress Tests 4 กรณี) ร่วมกับการไล่สายคำสั่งใน `src/engine.js` พบว่า **ห่วงโซ่โดมิโนสายการเงิน-คว่ำบาตร-หนี้สาธารณะ-รัฐประหารขาดตอนในจุดวิกฤตหลายช่วง** และมี **Sign Inversion (กลับขั้วผลลัพธ์)** ในกลไกรัฐประหาร:

1. **Sanctions / Trade War ➔ Macro / FX / Debt:** ทำงานได้เพียงบางส่วน — มีการหัก GDP (จำกัดเพดานรวมที่ 12% ต่อมาตรการ), เพิ่มเงินเฟ้อ (+6% รวมสูงสุด), เพิ่ม Bond Yield (+3% รวมสูงสุด), อายัดทุนสำรอง FX และลดอันดับเครดิตสู่ `SD` ได้จริง แต่ **ไม่หักเงินจ่ายดอกเบี้ยหนี้ (`annualDebtServiceB`) ออกจากคลังจริง**, ไม่เกิด Sovereign Default และ `exchangeRateVsUSD` ค้างไม่อัปเดตในรอบรายเดือนของสงครามการค้า
2. **Macro / Fiscal / FX Collapse ➔ Social Unrest / Strikes / Military Discontent:** **ขาดตอนเกือบสมบูรณ์ (Broken Link)** — `pp.economicPressure` และ `st.economicPressure` อ่านเฉพาะภาษี อาหาร และคลังต่ำกว่า `$30B` โดย **ไม่รับรู้** เงินเฟ้อ (แม้ 45%), ค่าเงินพัง (`currencyStability = 10`), ทุนสำรองหมด (`$4B`), หรือ `inDebtCrisis = true` ยิ่งไปกว่านั้น `runEconomyCycle` ยังช่วยฟื้นค่า `stability` และ `approval` อัตโนมัติทุกเดือนให้รัฐที่ไม่ได้ทำสงคราม แม้รัฐนั้นจะอยู่ในภาวะล้มละลายทางเทคนิค (`SD`)
3. **Unrest / Crisis ➔ Coup / Regime Change:** เกิด **Coup Dead-Zone** (ใน Baseline 365 วัน และ Stress Test 180 วันไม่เกิดรัฐประหารเลย) และเมื่อ `triggerMilitaryCoup` ทำงานจริง กลับเกิด **Sign Inversion (P0)** โดยไป *เพิ่ม* `stability` จาก 14 ➔ 45 และ `approval` จาก 16 ➔ 42
4. **ความเป็นกลาง (Neutrality):** ระบบการเงิน สงครามการค้า หนี้สาธารณะ และรัฐประหาร **ไม่มีอคติเอื้อหรือลงโทษ `'TH'` หรือ `playerStateId`** เป็นพิเศษในโหมด Observer (`aiSandbox = true`)

---

## 2. หลักฐานการวัดผลจากการจำลอง Node.js (Measured Telemetry)

| สถานการณ์ทดสอบ | ระยะเวลา | ผลลัพธ์จริงที่วัดได้ (Telemetry) | สถานะห่วงโซ่โดมิโน |
|---|---|---|---|
| **Baseline (Seed `202611717`)** | 365 วัน | `activeTradeMeasures: 31`, `inDebtCrisisStates: []`, `coups: 0`, `regimeShifts: 4`, `defectors: 1`, `riots: 0` | ไม่มีวิกฤตหนี้หรือรัฐประหารเกิดเอง |
| **Scenario A: 4 มหาอำนาจ (`US, DE, JP, GB`) คว่ำบาตร Level 5 + อายัด FX + ปิดล้อมทางทะเลใส่ `AR`** | 365 วัน | `gdpB`: 1480 ➔ 1380.3 (-6.7%), `fxIndex`: 100 ➔ 17, `fxVsUSD`: ค้างที่ 4104.17 ใน Day 30–90, `debtSvcB`: $267.9B/ปี แต่ `treasuryB` โตจาก $1.6B (D90) ➔ $10.2B (D365), `ppEcon`: 29 ➔ **25**, `strikeLevel`: **0**, `activeCrises`: **[]**, `coups`: **0** | ขาดตอนช่วง Macro ➔ Unrest/Coup และหนี้ไม่หักคลัง |
| **Scenario B: วิกฤตหนี้สุดขั้วบน `PK` (`debtGdp=185%`, `yield=25.85%`, `inf=45%`, `fxRes=$5B`, `treasury=$5B`, `inDebtCrisis=true`, `SD`)** | 365 วัน | `debtSvcB`: $339.4B/ปี (ใหญ่กว่าคลัง 68 เท่า) แต่ `gdpB` โต 1520 ➔ **1528.4**, `treasuryB` โต $5B ➔ **$12B**, `stability` ฟื้น 65 ➔ **70.8**, `approval` ฟื้น 64 ➔ **70.1**, `ppEcon` ลด 28 ➔ **25**, `coups`: **0** | ขาดตอนสมบูรณ์ + ฟื้นฟูเสถียรภาพสวนทางวิกฤต |
| **Scenario C: ทดสอบ Sign Inversion รัฐประหารบน `BR` (`stability=14, approval=16`)** | ทันที | `triggerMilitaryCoup` สำเร็จ: `stability` พุ่ง **14 ➔ 45 (+31)**, `approval` พุ่ง **16 ➔ 42 (+26)**, `regimeCategory`: `'Democracy'` ➔ `'Military_Junta'` | **Sign Inversion (P0)** — รัฐประหารช่วยกู้วิกฤตเสถียรภาพ |
| **Test 2: บีบ `IR` เข้าวิกฤต (`stability=16, approval=18, treasury=$2B`)** | 180 วัน | `coups`: **0**, `stability` ฟื้น 16 ➔ **26.1**, `approval` ฟื้น 18 ➔ **34.4** | Coup Dead-Zone ถูก `runEconomyCycle` ดึงพ้นเกณฑ์วิกฤต |

---

## 3. รายการข้อค้นพบเชิงลึก (Forensic Findings)

### `W4-02-01` — ภาระดอกเบี้ยหนี้สาธารณะ (`annualDebtServiceB`) เป็นตัวเลขตกแต่งที่ไม่หักเงินคงคลังจริง และไม่มีกลไก Sovereign Default
**ระดับความรุนแรง:** P0

- **ฟังก์ชันและบรรทัดที่เกี่ยวข้อง:**
  - `ensureGlobalFinanceAndCurrencyV210` (`src/engine.js:13336`)
  - `setCentralBankPolicyV210` (`src/engine.js:13427`)
  - `runGlobalFinanceAndCurrencyCycleV210` (`src/engine.js:13544-13567`, โดยเฉพาะบรรทัด `13563`)
  - `executeCurrencyWarfareOpV210` (`src/engine.js:13482-13485`)
  - `runEconomyCycle` (`src/engine.js:7690-7703`)
- **Telemetry ที่วัดได้จริง:**
  - ใน Scenario B (`PK` มี `debtToGdpPct = 185%`, `bondYieldPct = 25.85%`, `annualDebtServiceB = $339.4B/ปี`, `treasuryB = $5B`, `inDebtCrisis = true`, `creditRating = 'SD'`): หลังเดินเครื่อง 365 วัน `treasuryB` กลับเพิ่มขึ้นเป็น `$12B`, `gdpB` เพิ่มจาก `1520` เป็น `1528.4`, `stability` เพิ่มจาก `65` เป็น `70.8` และไม่มีการผิดนัดชำระหนี้หรือวิกฤตการคลังเกิดขึ้นเลย
  - ใน Scenario A (`AR`): แม้ `annualDebtServiceB` สูงถึง `$267.9B/ปี` และ `treasuryB` เหลือเพียง `$1.6B` ใน Day 90 แต่ `treasuryB` ก็ยังสะสมภาษีเพิ่มเป็น `$10.2B` ใน Day 365 ได้โดยไม่ถูกหักดอกเบี้ยหนี้แม้แต่ดอลลาร์เดียว
- **สาเหตุรากเหง้า (Root Cause):**
  - `runGlobalFinanceAndCurrencyCycleV210` บรรทัด `13563` ทำเพียงคำนวณค่า `debt.annualDebtServiceB = rnd1(debt.totalDebtB * (debt.bondYieldPct / 100) * 0.45);` เพื่อแสดงผลใน UI/Chronicle เท่านั้น **ไม่เคยหักออกจาก `st.treasuryB`** (จุดเดียวที่หักคือ `dump_bonds` บรรทัด `13484` ซึ่งหักเฉพาะตอนถูกโจมตีเท่านั้น)
  - `runGlobalFinanceAndCurrencyCycleV210` ไม่เคยอัปเดตธง `debt.inDebtCrisis = true` (ธงนี้ถูกตั้งได้แค่จาก `dump_bonds` บรรทัด `13485` หรือตอนงบรับผู้ลี้ภัยติดลบใน `runMigrationPolicyReviewV230` บรรทัด `19378`)
  - แม้ `inDebtCrisis === true` ก็ไม่มีผลต่อเศรษฐกิจหรือการเมือง ยกเว้นไปปิดนโยบายรับผู้ลี้ภัยใน `runMigrationPolicyReviewV230` บรรทัด `19387`
- **ผลกระทบต่อห่วงโซ่โดมิโน:** ตัดขาดกลไกสำคัญที่สุดของวิกฤตการเงินโลกปี 2026 — ประเทศที่มีหนี้ท่วมท้น ทุนสำรองร่อยหรอ และ Bond Yield พุ่ง 25–45% ไม่สามารถล้มละลายทางการคลังหรือถูกบังคับรัดเข็มขัด (Austerity) จนเกิดความไม่สงบได้
- **แนวทางแก้ไข:**
  1. ใน `runGlobalFinanceAndCurrencyCycleV210` (ทุก 30 วัน) ให้หักค่าบริการหนี้รายเดือน `monthlySvc = debt.annualDebtServiceB / 12` ออกจาก `st.treasuryB`
  2. หาก `st.treasuryB < monthlySvc` ให้โอนส่วนขาดเข้า `debt.totalDebtB`, ปรับ `debt.bondYieldPct` เพิ่มขึ้น, ตั้ง `debt.inDebtCrisis = true` และหาก `debtToGdpPct >= 140` หรือ `creditRating === 'SD'` ต่อเนื่องร่วมกับ `fxReservesB < 10` ให้จุดชนวนเหตุการณ์ **Sovereign Default / IMF Austerity** ที่กด `gdpB`, `approval`, `stability` และเพิ่ม `unrest` ของเมือง
  3. หยุดการฟื้นฟู `stability`/`approval` อัตโนมัติใน `runEconomyCycle` (บรรทัด `7698-7701`) เมื่อ `st.sovereignDebt?.inDebtCrisis === true`

---

### `W4-02-02` — รัฐประหาร (ทั้งสำเร็จและล้มเหลว) กลับขั้วเพิ่มเสถียรภาพและคะแนนนิยมทันที (Sign Inversion)
**ระดับความรุนแรง:** P0

- **ฟังก์ชันและบรรทัดที่เกี่ยวข้อง:**
  - `triggerMilitaryCoup` (`src/engine.js:3576-3630`, โดยเฉพาะบรรทัด `3611-3612` และ `3625`)
  - `_origCoupV160` (`src/engine.js:7302-7328`)
  - `_origTriggerMilitaryCoupV260` (`src/engine.js:36110-36155`)
- **Telemetry ที่วัดได้จริง:**
  - Scenario C (`BR` อยู่ในภาวะวิกฤต `stability = 14`, `approval = 16`, `regimeCategory = 'Democracy'`): เมื่อเรียก `Engine.triggerMilitaryCoup(w, gen)` และรัฐประหารสำเร็จ (`ok: true, success: true`) ค่าหลังรัฐประหารทันทีคือ **`stability = 45` (+31 จุด)** และ **`approval = 42` (+26 จุด)**!
  - กรณีรัฐประหารล้มเหลว (`src/engine.js:3625`) ใช้ `Math.max(40, st.stability - 6)` ซึ่งจะดีด `stability` จาก `14` ขึ้นมาเป็น **`40` (+26 จุด)** เช่นเดียวกัน
- **สาเหตุรากเหง้า (Root Cause):**
  - บรรทัด `3611-3612`:
    ```js
    st.stability = Math.max(45, st.stability - 12);
    st.approval = Math.max(42, st.approval - 8);
    ```
    และบรรทัด `3625`: `st.stability = Math.max(40, st.stability - 6);`
  - เนื่องจากเงื่อนไขวิกฤตใน `runCoupWatch` (บรรทัด `7334`) คือ `stability < 25 || approval < 28` การใส่พื้น `Math.max(45, ...)` และ `Math.max(42, ...)` ทำให้รัฐประหารทุกครั้งดึงค่า `stability` และ `approval` พ้นขีดวิกฤตขึ้นมาสูงกว่าเดิมเกือบ 3 เท่า
- **ผลกระทบต่อห่วงโซ่โดมิโน:** แทนที่รัฐประหารจะเป็นตัวเร่งวิกฤตการเมือง เงินทุนไหลออก การประท้วงต้านรัฐประหาร และการคว่ำบาตรจากนานาชาติ กลับกลายเป็น **ปุ่มรีเซ็ตเสถียรภาพ** ที่ทำให้ประเทศมั่นคงขึ้นหลังยึดอำนาจ
- **แนวทางแก้ไข:**
  1. เปลี่ยนพื้นต่ำสุดในบรรทัด `3611-3612` และ `3625` จาก `45/42/40` เป็น `5` (เช่น `Math.max(5, st.stability - 12)` และ `Math.max(5, st.approval - 10)`)
  2. เมื่อรัฐประหารสำเร็จ ให้เพิ่มความไม่สงบในเมืองหลวง (`capCity.unrest += 15`), ลดเสถียรภาพค่าเงิน (`currencyStability -= 10`), และเปิดทางให้รัฐประชาธิปไตยคู่ค้าพิจารณามาตรการคว่ำบาตร (`imposeTradeMeasureV230`) อย่างเป็นระบบ

---

### `W4-02-03` — วิกฤตเงินเฟ้อ ค่าเงินพัง และคว่ำบาตร ไม่ส่งผ่านสู่แรงกดดันเศรษฐกิจ การประท้วง การนัดหยุดงาน และความภักดีกองทัพ
**ระดับความรุนแรง:** P0

- **ฟังก์ชันและบรรทัดที่เกี่ยวข้อง:**
  - `runInternalPoliticsAndFactionsCycle` (`src/engine.js:9437-9465`, โดยเฉพาะบรรทัด `9447-9456`)
  - `stepDay` v2.0 (`src/engine.js:12705-12707`)
  - `evaluatePoliticalCrisesV200` (`src/engine.js:11270-11331`)
  - `runEconomyCycle` (`src/engine.js:7690-7703`)
  - `defectionRiskV240` (`src/engine.js:23452-23480`)
- **Telemetry ที่วัดได้จริง:**
  - Scenario A (`AR` โดน 4 มหาอำนาจคว่ำบาตร Level 5, เงินเฟ้อ `45.2%`, `currencyStability = 10`, `fxReservesB = $4.08B`, `creditRating = 'SD'`, `inDebtCrisis = true`):
    - `pp.economicPressure` **ลดลง** จาก `29` (Day 0) เหลือ `25` (Day 90–365)
    - `st.economicPressure` **ลดลง** จาก `29` เหลือ `24.9`
    - `democracyState.strikeLevel = 0`, `activeCrises = []`, `AR Defectors = 0`, `approval = 60.6%`, `militaryLoyalty = 84%`
  - Scenario B (`PK` หนี้ `185%` GDP, เงินเฟ้อ `43.8%`, `inDebtCrisis = true`): `pp.economicPressure` **ลดลง** จาก `28` เหลือ `25`, `st.economicPressure` **ลดลง** จาก `37` เหลือ `25.1`, `strikeLevel = 0`, `activeCrises = []`
- **สาเหตุรากเหง้า (Root Cause):**
  1. สูตร `pp.economicPressure` ในบรรทัด `9450` คำนวณจาก `taxPressure + foodShortage + (st.treasuryB < 30 ? 25 : 8)` เท่านั้น — **ไม่นำ `centralBank.inflationPct`, `currencyStability`, `fxReservesB`, `sovereignDebt.inDebtCrisis`, หรือ `sanctionedBy.length` มาคำนวณเลย** (ดังนั้นเมื่อ `treasuryB < 30` ค่า `pp.economicPressure` จึงค้างอยู่ที่ 25 เท่านั้น)
  2. บรรทัด `12705` ใน `stepDay` v2.0 ดึงค่า `st.economicPressure` เข้าหา `pp.economicPressure` (`* 0.6 + pp.economicPressure * 0.4`) ทุกเดือน ทำให้ค่า `economicPressure += 8` ที่ถูกเติมจาก `sanctions` (บรรทัด `11888`) หรือ `speculative_attack` (บรรทัด `13473`) ถูกกลบทิ้งจนลดลงกลับไปที่ ~25
  3. บรรทัด `12707` คำนวณ `st.militaryLoyalty` จาก `100 - militaryInfluence * 0.45 - warExhaustion * 0.25` โดยตรงทุกเดือน ไม่สนใจวิกฤตการคลัง เงินเฟ้อ หรือการตัดงบกองทัพ
  4. `runEconomyCycle` (บรรทัด `7698-7701`) เติม `stability` (+0.6/เดือน) และ `approval` (+0.4/เดือน) ให้รัฐที่ไม่ได้ทำสงคราม โดยไม่ตรวจว่าเศรษฐกิจกำลังพังหรือไม่
  5. `defectionRiskV240` (บรรทัด `23452-23480`) ไม่อ่านตัวแปรเศรษฐกิจ คว่ำบาตร หรือวิกฤตหนี้เลย
- **ผลกระทบต่อห่วงโซ่โดมิโน:** แม้ประเทศจะเผชิญ Hyperinflation 45% + ค่าเงินพัง + คว่ำบาตรเต็มรูปแบบ + เครดิต `SD` ก็จะไม่มีการประท้วงใหญ่ (`mass_protest` ต้องใช้ `economicPressure > 64`), ไม่มีการนัดหยุดงาน (`strikeLevel`), และไม่เกิดการแปรพักตร์หรือความไม่พอใจในกองทัพ
- **แนวทางแก้ไข:**
  1. ผสาน `Math.max(0, (cb.inflationPct - 4) * 1.4)`, `(100 - cb.currencyStability) * 0.35`, `(debt.inDebtCrisis ? 18 : 0)`, และ `(st.sanctionedBy?.length || 0) * 4` เข้าใน `pp.economicPressure` (บรรทัด `9450`)
  2. เมื่อ `inflationPct > 12` หรือ `inDebtCrisis` ให้ลด `st.approval`, `st.militaryLoyalty`, และเพิ่ม `democracyState.strikeLevel` รวมถึงเพิ่มตัวคูณความเสี่ยงใน `defectionRiskV240`
  3. ปิดการฟื้นฟู `stability`/`approval` ใน `runEconomyCycle` เมื่อ `pp.economicPressure > 50`

---

### `W4-02-04` — เพดานความเสียหายของสงครามการค้า/คว่ำบาตรต่ำเกินจริง และไม่ซิงก์ `exchangeRateVsUSD` ในรอบรายเดือน
**ระดับความรุนแรง:** P1

- **ฟังก์ชันและบรรทัดที่เกี่ยวข้อง:**
  - `runTradeWarMonthlyCycleV230` (`src/engine.js:18548-18640`, โดยเฉพาะบรรทัด `18570`, `18588`, `18594`, `18598`)
- **Telemetry ที่วัดได้จริง:**
  - Scenario A (`AR` โดน 4 มหาอำนาจคว่ำบาตร Level 5 `FULL_EMBARGO` เต็ม 365 วัน):
    - `gdpB` ลดลงเพียง **-6.7%** (`1480` ➔ `1380.3`)
    - `infPct` เพิ่มขึ้นเพียง **+3.2%** (`42.0%` ➔ `45.2%`)
    - ใน Day 30 และ Day 90 ค่า `fxIndex` ร่วงลง `24` ➔ `21.68` ➔ `17.7` แต่ `fxVsUSD` กลับ **ค้างนิ่งที่ `4104.17`** ตลอดทั้ง 2 เดือน (เพิ่งอัปเดตเมื่อธนาคารกลางบังเอิญเรียก `setCentralBankPolicyV210` ในเดือนถัดมา)
    - `fxResB` แทบไม่ลดลงจากแรงกดดันคว่ำบาตรเลย (`$4.1B` ➔ `$4.08B` ตลอด 1 ปี)
- **สาเหตุรากเหง้า (Root Cause):**
  1. บรรทัด `18588` และ `18598` ล็อกเพดานเงินเฟ้อรวมจากสงครามการค้าทั้งหมดไว้ที่ `+6%` (`_tradeWarInfAddedV230 < 6`) และ Bond Yield รวมไว้ที่ `+3.0%` (`_tradeWarBondYieldAddedV230 < 3.0`) ไม่ว่าจะถูกคว่ำบาตรจากกี่มหาอำนาจก็ตาม
  2. บรรทัด `18594` ลดค่า `tgt.centralBank.exchangeRateIndex` โดย **ไม่ได้คำนวณ `tgt.centralBank.exchangeRateVsUSD` ใหม่** (ต่างจาก `setCentralBankPolicyV210` บรรทัด `13426` ที่อัปเดตทั้งคู่)
  3. Level 4–5 (`FINANCIAL_SANCTIONS` / `FULL_EMBARGO`) ไม่มีการหัก `fxReservesB` รายเดือนเมื่อคู่ค้าตัดระบบชำระเงิน
- **ผลกระทบต่อห่วงโซ่โดมิโน:** คว่ำบาตรแบบปิดล้อมเบ็ดเสร็จ (Full Embargo) จากหลายมหาอำนาจพร้อมกันส่งผลกระทบต่อเงินเฟ้อ ดอกเบี้ยพันธบัตร และทุนสำรองอ่อนเกินจริงในบริบทปี 2026 และทำให้อัตราแลกเปลี่ยนต่อ USD ใน UI/รายงานไม่ตรงกับดัชนีค่าเงินจริง
- **แนวทางแก้ไข:**
  1. อัปเดต `tgt.centralBank.exchangeRateVsUSD = +(tgt.centralBank.baselineRateVsUSD * (100 / Math.max(15, tgt.centralBank.exchangeRateIndex))).toFixed(2)` ทันทีหลังบรรทัด `18594`
  2. ปรับเพดานเงินเฟ้อ/Bond Yield ให้สเกลตามจำนวนคู่กรณีคว่ำบาตรและระดับ `sanctionPainV230` และหัก `fxReservesB` รายเดือนสำหรับมาตรการ Level 4–5

---

### `W4-02-05` — Coup Dead-Zone จากเกณฑ์ `runCoupWatch` และการไม่ส่งต่อผลของ `mass_protest` สู่ความไม่สงบในเมือง
**ระดับความรุนแรง:** P1

- **ฟังก์ชันและบรรทัดที่เกี่ยวข้อง:**
  - `runCoupWatch` (`src/engine.js:7331-7341`)
  - `runEconomyCycle` (`src/engine.js:7697-7701`)
  - `evaluatePoliticalCrisesV200` (`src/engine.js:11295-11300`)
  - `runInternalPoliticsAndFactionsCycle` (`src/engine.js:9468-9496`)
- **Telemetry ที่วัดได้จริง:**
  - Baseline 365 วัน (60 รัฐ): `coupsInChronicle: 0`, `riots: 0`
  - Test 2 (`IR` ถูกกดให้ `stability = 16`, `approval = 18`, `treasuryB = 2`): ตลอด 180 วันเกิดรัฐประหาร **0 ครั้ง** และค่าเสถียรภาพถูก `runEconomyCycle` ดึงกลับขึ้นมาที่ `26.1` และคะแนนนิยมขึ้นมาที่ `34.4` พ้นเกณฑ์วิกฤตของ `runCoupWatch`
- **สาเหตุรากเหง้า (Root Cause):**
  - `runCoupWatch` ทำงานเดือนละครั้ง (`t % 30 === 20`) ด้วยโอกาสเพียง `12%` (`rng.chance(0.12)`) และบังคับ `stability < 25 || approval < 28` ขณะที่ `runEconomyCycle` (`t % 30 === 5`) ฟื้น `stability +0.6` และ `approval +0.4` ทุกเดือน ทำให้รัฐในภาวะวิกฤตมักถูกดึงพ้นเกณฑ์ก่อนที่โอกาส 12% จะติด
  - เมื่อ `evaluatePoliticalCrisesV200` จุดชนวน `mass_protest` (บรรทัด `11296`) มันลดเพียง `st.stability - 4` โดย **ไม่เพิ่ม `city.unrest` หรือ `st.democracyState.strikeLevel`** จึงไม่เชื่อมโยงไปสู่ `runNativeUnrestTick` หรือจลาจลในเมือง
- **ผลกระทบต่อห่วงโซ่โดมิโน:** ความไม่สงบระดับชาติไม่เคยยกระดับเป็นจลาจลหรือรัฐประหารได้จริงโดยธรรมชาติในเกม
- **แนวทางแก้ไข:**
  1. ให้ `mass_protest` ใน `evaluatePoliticalCrisesV200` เพิ่ม `city.unrest += 12` ในเมืองหลวง/เมืองเศรษฐกิจ และเพิ่ม `strikeLevel += 1`
  2. ขยายเงื่อนไข `runCoupWatch` และ `runInternalPoliticsAndFactionsCycle` ให้ตรวจจับ `militaryLoyalty < 45` ร่วมกับ `pp.economicPressure > 65` หรือ `inDebtCrisis` ได้โดยไม่ต้องรอ `stability < 25`

---

### `W4-02-06` — การปิดล้อมทางทะเล (Naval Blockade) มีพื้น GDP $120B และไม่เชื่อมโยงสู่เงินเฟ้อ/ทุนสำรอง; ผลตรวจความเป็นกลาง `'TH'` ผ่านเกณฑ์ในสายการเงิน
**ระดับความรุนแรง:** P2

- **ฟังก์ชันและบรรทัดที่เกี่ยวข้อง:**
  - `runCarrierPatrols` / Naval Blockade (`src/engine.js:4265-4292`, โดยเฉพาะบรรทัด `4277`)
  - Neutrality audit (`src/engine.js:497, 890-896, 3398, 6112, 7825, 9920, 36957, 39411`)
- **Telemetry & การตรวจสอบ:**
  - บรรทัด `4277`: `st.gdpB = Math.max(120, +(st.gdpB * 0.992).toFixed(1));` — รัฐที่ GDP ต่ำกว่า `$120B` หรือร่วงลงมาถึง `$120B` จะไม่เสีย GDP จากการปิดล้อมทางทะเลอีกต่อไป และ `sr.blockadedBy` ไม่ส่งผลต่อ `centralBank.inflationPct`, `exchangeRateIndex`, หรือ `fxReservesB`
  - **การตรวจความเป็นกลาง (`'TH'` / `playerStateId`):** ไม่พบการฮาร์ดโค้ดเอื้อหรือยกเว้น `'TH'` หรือ `playerStateId` ในฟังก์ชันสายการเงิน คว่ำบาตร หนี้สาธารณะ ความไม่สงบ หรือรัฐประหารเลย (`world.aiSandbox` เป็น `true` ในโหมด Observer ของ v2.7.1) พบ `'TH'` เฉพาะค่า fallback ID นอกสายการเงิน (เช่น `opts.stateId || 'TH'`) และชื่อกองทัพเริ่มต้นเท่านั้น
- **แนวทางแก้ไข:** เปลี่ยนพื้น GDP ในบรรทัด `4277` เป็น `Math.max(5, ...)` และให้ `sr.blockadedBy` เพิ่มเงินเฟ้อนำเข้า (`inflationPct += 0.4/เดือน`) และกด `currencyStability` ของรัฐที่ถูกปิดล้อม

---

## 4. ลำดับความสำคัญของการแก้ไข (Recommended Remediation Order)
1. **เร่งด่วนที่สุด (P0):** แก้ Sign Inversion ใน `triggerMilitaryCoup` (`W4-02-02`), เชื่อมตัวแปรการเงิน/เงินเฟ้อ/หนี้/คว่ำบาตรเข้ากับ `pp.economicPressure`, `strikeLevel`, `militaryLoyalty`, และปิดการฟื้นตัวอัตโนมัติใน `runEconomyCycle` ช่วงวิกฤต (`W4-02-03`), และหัก `annualDebtServiceB / 12` พร้อมสร้างวงจร Sovereign Default (`W4-02-01`)
2. **ถัดมา (P1):** ซิงก์ `exchangeRateVsUSD` ใน `runTradeWarMonthlyCycleV230` และปลดล็อกเพดานความเสียหายแบบคงที่ (`W4-02-04`), รวมถึงเชื่อม `mass_protest` เข้ากับ `city.unrest` และแก้ Coup Dead-Zone (`W4-02-05`)
3. **ปรับปรุงเพิ่มเติม (P2):** แก้พื้น GDP $120B ของ Naval Blockade และเชื่อมผลกระทบสู่อัตราเงินเฟ้อ (`W4-02-06`)
