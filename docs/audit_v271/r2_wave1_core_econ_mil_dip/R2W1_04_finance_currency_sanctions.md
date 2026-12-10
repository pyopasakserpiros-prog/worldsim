# รายงานการตรวจสอบเชิงนิติวิทยาศาสตร์รอบที่ 2 (Pass-2 Deep Forensic Re-Audit): ระบบการเงิน ธนาคารกลาง อัตราแลกเปลี่ยน หนี้สาธารณะ สงครามการค้า และการคว่ำบาตร (`R2W1-04`)

- **เป้าหมายการตรวจสอบ:** World 2026 `v2.7.1` (`/working_dir/c_e0709140ac013b10/world2026_dev/src/engine.js`, โหมด **READ-ONLY** — ไม่มีการแก้ไขไฟล์ใด ๆ ใน `world2026_dev/`)
- **ผู้ตรวจสอบ:** Auditor `R2W1-04`
- **การคัดกรองไม่ให้ซ้ำซ้อน (Deduplication):** ตรวจสอบเปรียบเทียบกับรายงานรอบก่อนหน้าทั้ง `W1_04_finance_currency_sanctions.md` (`W1-04-01`–`W1-04-08`) และ `W1R_04_finance_currency_sanctions.md` (`W1R-04-01`–`W1R-04-08`) แล้ว — ข้อค้นพบทั้ง **11 รายการ (`R2W1-04-01` ถึง `R2W1-04-11`)** ในรายงานฉบับนี้เป็นข้อบกพร่องใหม่ทั้งหมดที่ตรวจพบจากการทดสอบความเครียดด้วย Node.js (Stress Tests 1–17) และการตรวจสอบความสมจริงเชิงมหภาคปี 2026

## สรุปภาพรวมผลการตรวจสอบ (Executive Summary)

| ระดับความรุนแรง | จำนวน | รหัสข้อค้นพบ |
|---|---:|---|
| **P0 (วิกฤต — ทำลายความถูกต้องเชิงคณิตศาสตร์/กลไกหลักทันที)** | 2 | `R2W1-04-01`, `R2W1-04-02` |
| **P1 (สูง — ช่องโหว่เสกทรัพยากร/สถานะค้างถาวร/ขาด Contagion & Realism หลัก)** | 7 | `R2W1-04-03`, `R2W1-04-04`, `R2W1-04-05`, `R2W1-04-06`, `R2W1-04-07`, `R2W1-04-08`, `R2W1-04-09` |
| **P2 (ปานกลาง — ความไม่สมดุลเชิงสัดส่วน/ความสมจริง 2026/Desync)** | 2 | `R2W1-04-10`, `R2W1-04-11` |
| **รวมทั้งหมด** | **11** | `R2W1-04-01` – `R2W1-04-11` |

---

### `R2W1-04-01` — ความไม่ต่อเนื่องของค่าศูนย์ (`0 || default`) และการพังทลายของอันดับความน่าเชื่อถือ 54/60 ประเทศตั้งแต่เดือนที่ 1

**ระดับความรุนแรง:** P0

**ตำแหน่งโค้ด:**
- `recomputeCreditRatingV210` — `src/engine.js:13345-13352`

**หลักฐาน Telemetry จาก Node.js (Tests 2 & 3):**
1. **Falsy-Zero Discontinuity (Test 3 — ทดสอบบน `TH` ที่ `stability=50, currencyStability=50, debtToGdpPct=80%, inflationPct=5%`):**
   - `fxReservesB = 0.1` → `creditRating = 'CCC'`
   - `fxReservesB = 0` → `creditRating = 'B'` (**เด้งอัปเกรดทันทีเมื่อทุนสำรองเหลือศูนย์** เพราะ `0 || 50` ถูกตีความเป็น `50`)
   - `fxReservesB = -10` → `creditRating = 'CCC'`, `fxReservesB = -100` → `creditRating = 'SD'`
   - `stability = 1` → `creditRating = 'SD'` เทียบกับ `stability = 0` → `creditRating = 'B'` (เพราะ `0 || 70` เป็น `70`)
   - `currencyStability = 1` → `creditRating = 'SD'` เทียบกับ `currencyStability = 0` → `creditRating = 'B'` (เพราะ `0 || 75` เป็น `75`)
2. **Month-1 Calibration Collapse (Test 2 — รัน `runGlobalFinanceAndCurrencyCycleV210(w)` เพียง 1 เดือนในภาวะสันติภาพปกติ):**
   - มีประเทศถูกเขียนทับอันดับเครดิตทันที **54 จาก 60 ประเทศ (90%)**
   - `JP`: `A+` → **`BB` (ขยะ/Junk Bond)** ทั้งที่ `stability=94` และ `fxReservesB=$1,240B`
   - `AR`: `CCC+` → **`SD` (ผิดนัดชำระหนี้ทันทีในเดือนที่ 1)**
   - `GR`: `BBB-` → **`B`**, `TR`: `BB-` → **`B`**, `SG`: `AAA` → **`AA`**
   - ในทางกลับกัน `TH`: `A-` → **`AAA`**, `CN`: `A+` → **`AAA`**, `US`: `AA+` → **`AAA`**, `IT`: `BBB+` → **`A`**, และ `UA`: `CCC+` → **`BB` (อัปเกรดขึ้น 3 ขั้นทั้งที่อยู่ในภาวะสงคราม)**

**สาเหตุรากเหง้า (Root Cause):**
1. บรรทัด `13349` ใช้ตัวดำเนินการ logical OR (`||`) แทน nullish coalescing (`??`):
   `(st.stability || 70) * 0.4 + (cb.currencyStability || 75) * 0.35 + Math.min(40, (cb.fxReservesB || 50) / 10) - Math.max(0, (d.debtToGdpPct - 75) * 0.35) - (cb.inflationPct || 2) * 0.8`
   ส่งผลให้ค่า `0` (ทุนสำรองหมดเกลี้ยง เสถียรภาพล่มสลาย หรือเสถียรภาพค่าเงินเป็นศูนย์) กลายเป็น falsy และถูกแทนที่ด้วยค่าเฉลี่ยปกติ (`50`, `70`, `75`) ทำให้ประเทศล้มละลายได้คะแนนเครดิตสูงกว่าประเทศที่ยังมีค่าเป็น `0.1` หรือ `1`
2. สูตรให้คะแนนตัดเกรดไม่ได้ปรับเทียบ (calibrate) ให้สอดคล้องกับเกณฑ์เริ่มต้นใน `CURRENCY_PROFILES_V210` และไม่แยกระหว่าง **หนี้สกุลเงินตนเองของประเทศสกุลเงินสำรองหลัก (เช่น ญี่ปุ่น/สหรัฐฯ)** กับหนี้สกุลเงินต่างประเทศ รวมถึงเพดานคะแนน `Math.min(40, fxReservesB / 10)` ที่ให้คะแนนเต็ม `40` ตั้งแต่ทุนสำรอง `$400B` ทำให้ `TH`/`CN`/`US` ทะลุ `AAA` หมด ส่วน `JP` ที่หนี้ต่อ GDP สูงถูกหักแต้มจาก `(debtToGdpPct - 75) * 0.35` จนร่วงลงระดับ `BB`

**แนวทางแก้ไข (Fix Recommendation):**
1. เปลี่ยน `||` เป็น `Number.isFinite(x) ? x : fallback` (หรือ `??`) ทุกตัวแปรใน `recomputeCreditRatingV210` (`stability`, `currencyStability`, `fxReservesB`, `inflationPct`, `debtToGdpPct`) และ clamp `fxReservesB` ที่ฝั่งลบด้วย `Math.max(-40, Math.min(40, fx / 10))` เพื่อไม่ให้ศูนย์เด้งกลับเป็นบวก
2. ปรับเทียบสูตรคะแนนเครดิตใหม่โดยคำนึงถึง: (ก) สัดส่วนหนี้สกุลต่างประเทศ vs สกุลในประเทศ (`foreignDebtShare`) และสถานะสกุลเงินสำรอง (`USD`/`EUR`/`JPY`/`GBP`), (ข) ใช้ตัวแปร `gdpPerCapita`/ขนาดเศรษฐกิจ และ `fxReservesB / monthlyImports` (import cover) แทนมูลค่าสัมบูรณ์ดิบ, และ (ค) ยืนยันด้วย unit test ว่าการรันเดือนที่ 1 ในภาวะสันติภาพต้องไม่ทำให้ประเทศส่วนใหญ่เปลี่ยนอันดับเกิน ±1 ขั้น (โดยเฉพาะ `JP` ต้องไม่ตกเป็น Junk Bond และ `UA` ในภาวะสงครามต้องไม่อัปเกรดเป็น `BB`)

---

### `R2W1-04-02` — ภาวะเงินเฟ้อยิ่งยวดทำให้ค่าเงินแข็งค่าสวนทาง (+24%), ขาดกฎ Taylor-Rule และช่องโหว่ ZLB/Ceiling Clamp เสก GDP ฟรี

**ระดับความรุนแรง:** P0

**ตำแหน่งโค้ด:**
- `setCentralBankPolicyV210` — `src/engine.js:13364-13383`
- `runGlobalFinanceAndCurrencyCycleV210` — `src/engine.js:13551-13585`

**หลักฐาน Telemetry จาก Node.js (Test 4):**
1. **Hyperinflation Paradoxical Appreciation (ทดสอบ `AR` เริ่มที่ `inflationPct=115%`, `interestRatePct=20%`, `exchangeRateIndex=100`, `exchangeRateVsUSD=985` รัน 24 เดือน):**
   - เดือนที่ 24: `interestRatePct` ขยับจาก `20%` → **`27.5%`** (ขึ้นแค่ทีละ `0.50%` ไม่มี Taylor-Rule scaling), `inflationPct` ค้างอยู่ที่ **`109%`** (อัตราดอกเบี้ยแท้จริงติดลบ **`-81.5%`**)
   - แต่ `exchangeRateIndex` กลับ **แข็งค่าขึ้น** จาก `100` → **`124`** (`exchangeRateVsUSD` แข็งค่าจาก `985` → **`794.35 ARS/$`** หรือแข็งค่าขึ้น **+24% ท่ามกลางเงินเฟ้อ 109%!**)
2. **Zero Lower Bound (ZLB) Exploit (`US` ตั้ง `interestRatePct = 0.0%` แล้วเรียก `setCentralBankPolicyV210(w, 'US', 'cut_rate', 0.5)` ซ้ำ 10 ครั้ง):**
   - `interestRatePct` ไม่ลดลงเลย (`0.0%` → `0.0%`, `actualStep = 0.0%`)
   - แต่ผลข้างเคียงยังทำงานเต็มจำนวนทุกครั้ง: `US.gdpB` พุ่งจาก **`$28,386B` → `$30,740.3B` (+8.3% GDP ฟรีจากความว่างเปล่า)**, `approval` พุ่ง `74` → `94`, `inflationPct` ขยับ `2%` → `5%`
3. **Max-Rate Ceiling Exploit (`US` ตั้ง `interestRatePct = 65.0%` แล้วเรียก `hike_rate(0.5)`):**
   - `interestRatePct` ติดเพดาน `65.0%` (`actualStep = 0.0%`) แต่ยังลด `inflationPct` `120%` → `119.6%`, ดัน `exchangeRateIndex` `100` → `101.6`, และตัด `gdpB` `$28,500B` → `$28,386B`

**สาเหตุรากเหง้า (Root Cause):**
1. ใน `runGlobalFinanceAndCurrencyCycleV210` (`L13551-13585`) **ไม่มีพจน์การอ่อนค่าของเงินตราจากส่วนต่างเงินเฟ้อ (Purchasing Power Parity / Inflation-to-FX pass-through)** เลยแม้แต่น้อย ขณะที่ `hike_rate` (`L13370`) บวก `cb.exchangeRateIndex += step * 3.2` แบบตายตัว เมื่อ AI ขึ้นดอกเบี้ย `0.5%` ท่ามกลางเงินเฟ้อ `115%` ค่าเงินจึงแข็งค่าขึ้นเรื่อย ๆ สวนทางหลักเศรษฐศาสตร์มหภาคอย่างสิ้นเชิง
2. AI ของธนาคารกลางไม่มีสูตร Taylor Rule (`r* + π + 0.5(π - π*) + 0.5*outputGap`) ใช้เพียง step คงที่ `0.50%` ไม่ว่าเงินเฟ้อจะอยู่ที่ `8%` หรือ `115%`
3. ใน `setCentralBankPolicyV210` (`L13364-13383`) คำนวณผลกระทบต่อ `inflationPct`, `exchangeRateIndex`, `gdpB`, `approval` โดยใช้พารามิเตอร์ `step` ที่ส่งเข้ามา แทนที่จะใช้ผลต่างที่เปลี่ยนแปลงจริง (`actualStep = Math.abs(newRate - oldRate)`) ทำให้เมื่อติดพื้น `0%` หรือเพดาน `65%` สามารถปั๊มผลลัพธ์ได้ไม่จำกัด

**แนวทางแก้ไข (Fix Recommendation):**
1. ใน `setCentralBankPolicyV210` คำนวณ `const oldRate = cb.interestRatePct; const newRate = clamp(oldRate ± step, 0, 65); const actualStep = Math.abs(newRate - oldRate); if (actualStep <= 0.001) return { ok: false, reason: 'อัตราดอกเบี้ยถึงขีดจำกัดแล้ว' };` แล้วใช้ `actualStep` คำนวณผลกระทบทั้งหมด
2. เพิ่มพจน์ Inflation-to-FX pass-through และ Real Interest Rate Differential ใน `runGlobalFinanceAndCurrencyCycleV210`: เช่นหาก `inflationPct` สูงกว่าฐาน (`2.5%`) หรือดอกเบี้ยแท้จริง (`interestRatePct - inflationPct`) ติดลบ ให้ลด `exchangeRateIndex` ตามสัดส่วน (เช่น `realRateGap` และ `excessInflation / 12`) เพื่อสะท้อนการอ่อนค่าในภาวะเงินเฟ้อสูง
3. อัปเกรดการตัดสินใจของ AI ธนาคารกลางให้ใช้ Taylor-Rule step scaling (เช่น `step = clamp((inflationPct - 3.5) * 0.25, 0.25, 5.0)` สำหรับประเทศเงินเฟ้อสูง)

---

### `R2W1-04-03` — การผิดนัดชำระหนี้สาธารณะ (Sovereign Default) ไม่ส่งผลกระทบลูกโซ่ (Zero Contagion) ต่อเจ้าหนี้ต่างชาติ

**ระดับความรุนแรง:** P1

**ตำแหน่งโค้ด:**
- `ensureGlobalFinanceAndCurrencyV210` — `src/engine.js:13325-13340`
- `runGlobalFinanceAndCurrencyCycleV210` — `src/engine.js:13544-13567`

**หลักฐาน Telemetry จาก Node.js (Test 7):**
- จำลองให้ `IT` (อิตาลี) เข้าสู่ภาวะผิดนัดชำระหนี้รุนแรง (`debtToGdpPct = 400%`, `totalDebtB = $13,000B`, `treasuryB = $0B`, `fxReservesB = $0B`, `inflationPct = 100%`, `creditRating = 'SD'`, `inDebtCrisis = true`) และรัน `runGlobalFinanceAndCurrencyCycleV210` ต่อเนื่อง **12 เดือน**
- เจ้าหนี้ต่างชาติทั้ง 4 รายที่ถือครองพันธบัตร `IT` รวม **`$1,558.4B`** (`CN: $654.5B`, `JP: $436.4B`, `US: $280.5B`, `DE: $187.0B`) มีการเปลี่ยนแปลงตลอด 12 เดือนดังนี้:
  - `fxReservesB delta`: **`0.00`** ทุกราย
  - `treasuryB delta`: **`0.00`** ทุกราย
  - `bondYieldPct delta`: **`0.00`** ทุกราย
  - `stability delta`: **`0.00`** ทุกราย

**สาเหตุรากเหง้า (Root Cause):**
แม้ `ensureGlobalFinanceAndCurrencyV210` (`L13325-13340`) จะสร้างโครงสร้าง `sovereignDebt.foreignCreditors` ไว้ครบทุกประเทศ แต่ใน `runGlobalFinanceAndCurrencyCycleV210` (`L13544-13567`) ไม่มีลอจิกใด ๆ ที่ตรวจจับเหตุการณ์ `creditRating === 'SD'` หรือ `inDebtCrisis === true` เพื่อตัดหนี้สูญ (haircut/write-down) บนงบดุลเจ้าหนี้ใน `foreignCreditors` หรือส่งผ่านแรงกระแทกไปยัง `bondYieldPct`, `fxReservesB`, `treasuryB` และ `stability` ของเจ้าหนี้ ทำให้กราฟเจ้าหนี้ต่างชาติเป็นเพียงข้อมูลประดับ UI ที่ไม่เกิด Domino Effect ทางการเงิน

**แนวทางแก้ไข (Fix Recommendation):**
1. เพิ่มกลไก **Sovereign Default & Haircut Contagion** ใน `runGlobalFinanceAndCurrencyCycleV210`: เมื่อประเทศใดมี `creditRating === 'SD'` และ `treasuryB <= 0` (หรือ `debtToGdpPct > 180` + `fxReservesB < 10`) ให้เกิดเหตุการณ์ Default / Debt Restructuring (เช่น haircut 30–50% ของหนี้ที่ผิดนัดพร้อม cooldown ป้องกันทริกเกอร์ซ้ำทุกเดือน)
2. ส่งผ่านความเสียหายไปยังเจ้าหนี้แต่ละรายใน `st.sovereignDebt.foreignCreditors` ตามสัดส่วน exposure ต่อ GDP ของเจ้าหนี้ (`exposureRatio = heldDebtB / Math.max(50, creditor.gdpB)`): หัก `treasuryB`/`fxReservesB` ตามสัดส่วน haircut, เพิ่ม `bondYieldPct` (risk-off contagion), ลด `stability` เล็กน้อย และบันทึกเหตุการณ์ลง `financialTransactionsLog` และ Chronicle

---

### `R2W1-04-04` — ช่องโหว่ "โจมตีเพื่อชุบชีวิตเป้าหมายล้มละลาย" (Floor-Bump Exploit) ในปฏิบัติการสงครามการเงิน

**ระดับความรุนแรง:** P1

**ตำแหน่งโค้ด:**
- `executeCurrencyWarfareOpV210` — `src/engine.js:13471`, `13484`, `13491`, `13514`
- `setCentralBankPolicyV210` — `src/engine.js:13372`

**หลักฐาน Telemetry จาก Node.js (Test 12):**
- ตั้งค่า `UA` ให้อยู่ในภาวะล้มละลาย (`fxReservesB = $0B`, `treasuryB = $0B`) แล้วให้ `RU` ยิงปฏิบัติการโจมตีทางการเงิน:
  - `RU` ใช้ `speculative_attack` ใส่ `UA` → `UA.centralBank.fxReservesB` **พุ่งขึ้นจาก `$0B` → `$5.0B` (+$5B ฟรี!)** (`L13471`: `Math.max(5, ...)`)
  - `RU` ใช้ `freeze_fx_reserves` ใส่ `UA` → `UA.centralBank.fxReservesB` **พุ่งขึ้นจาก `$0B` → `$4.0B` (+$4B ฟรี!)** (`L13491`: `Math.max(4, ...)`)
  - `RU` ใช้ `dump_bonds` ใส่ `UA` → `UA.treasuryB` **พุ่งขึ้นจาก `$0B` → `$5.0B` (+$5B ฟรี!)** (`L13484`: `Math.max(5, ...)`)
- นอกจากนี้ยังพบรูปแบบเดียวกันอีก 2 จุด:
  - `debt_bailout_package` (`L13514`): `Math.max(20, tgtDebt.totalDebtB - bailoutB)` — หากเป้าหมายมีหนี้ `< $20B` การอุ้มหนี้กลับ **เพิ่มหนี้ขึ้นเป็น `$20B`**
  - `hike_rate` (`L13372`): `Math.max(50, st.gdpB * ...)` — หากประเทศเล็กมี `gdpB < $50B` การขึ้นดอกเบี้ยกลับ **เสก GDP ขึ้นเป็น `$50B`**

**สาเหตุรากเหง้า (Root Cause):**
โค้ดใช้ค่าพื้นคงที่ (`Math.max(5, val - delta)`, `Math.max(4, val - delta)`, `Math.max(20, ...)`, `Math.max(50, ...)`) แทนที่จะใช้ `Math.max(0, val - delta)` หรือ `Math.min(val, Math.max(floor, val - delta))` ทำให้เมื่อค่าเริ่มต้นของเป้าหมายต่ำกว่าค่าพื้น การ "หักลด" กลายเป็น "การดันค่าขึ้น" เสกเงิน/หนี้/GDP ให้เป้าหมายทันที

**แนวทางแก้ไข (Fix Recommendation):**
1. เปลี่ยนสูตรหักลดทั้งหมดใน `executeCurrencyWarfareOpV210` (`L13471`, `L13484`, `L13491`, `L13514`) ให้ใช้ `Math.max(0, currentVal - delta)` (หรือสำหรับ `hike_rate` ที่ `L13372` ใช้ `Math.max(Math.min(st.gdpB, 50), st.gdpB * (1 - ...))` เพื่อไม่ให้ค่าเพิ่มขึ้นจากการหดตัว)
2. ตรวจสอบกรณี `fxReservesB <= 0` ก่อนทำ `freeze_fx_reserves` (หากไม่มีทุนสำรองเหลือให้คืน `{ ok: false, reason: 'เป้าหมายไม่มีทุนสำรองให้ยึดอายัด' }`)

---

### `R2W1-04-05` — การคัดทิ้งมาตรการเมื่อครบเพดาน 120 รายการ (`measures.length >= 120`) ทำให้สถานะ `sanctionedBy` และ `fxFrozenBy` รั่วไหลค้างถาวร

**ระดับความรุนแรง:** P1

**ตำแหน่งโค้ด:**
- `imposeTradeMeasureV230` — `src/engine.js:18392-18400`

**หลักฐาน Telemetry จาก Node.js (Test 6):**
- สร้างมาตรการ Level-5 (`EMBARGO`) `US -> RU` (ทำให้ `RU.sanctionedBy` มี `'US'` และ `RU.centralBank.fxFrozenBy` มี `'US'`)
- จากนั้นเพิ่มมาตรการคู่ประเทศอื่น ๆ จนเกินเพดาน `120` รายการใน `world.tradeWarV230.measures`
- ผลลัพธ์หลัง `US -> RU` ถูกคัดทิ้งโดยโค้ด cap eviction:
  - มาตรการ `US -> RU` ใน `measures`: **`stillActive = false`** (ถูกลบ/ตั้ง `status = 'LIFTED'`)
  - `RU.sanctionedBy.includes('US')`: **`true` (ค้างถาวร!)**
  - `RU.centralBank.fxFrozenBy.includes('US')`: **`true` (ทุนสำรองถูกอายัดถาวร และไม่สามารถเรียก `liftMeasuresBetweenV230(w, 'US', 'RU')` เพื่อปลดอายัดได้อีกเลย เพราะไม่เหลือมาตรการ ACTIVE ให้ปลดแล้ว!)**

**สาเหตุรากเหง้า (Root Cause):**
ที่ `src/engine.js:18392-18400` เมื่อ `measures.length >= 120` โค้ดดึงรายการเก่าสุดออกแล้วเปลี่ยน `oldest.status = 'LIFTED'` โดยตรง **โดยไม่เรียก `liftMeasuresBetweenV230`** และไม่ลบ `imposerId` ออกจาก `tgt.sanctionedBy`, `tgt.nuclear.sanctionedBy`, `tgt.centralBank.fxFrozenBy` หรือคืนค่า `_preSanctionRatingV230` / `_tradeWarInfAddedV230` ส่งผลให้เกิดสถานะผี (zombie sanctions & permanent FX freeze) ในเกมที่เล่นระยะยาวหรือเกิดสงครามโลกหลายแนวรบ

**แนวทางแก้ไข (Fix Recommendation):**
1. เมื่อ `measures.length >= 120` ให้คัดทิ้งรายการที่ `status !== 'ACTIVE'` (ประวัติเก่า) ก่อนเสมอ แทนที่จะไล่คัดทิ้งมาตรการที่ยัง `ACTIVE` อยู่
2. หากจำเป็นต้องยกเลิกมาตรการที่ยัง `ACTIVE` จริง ๆ ต้องเรียก `liftMeasuresBetweenV230` (หรือฟังก์ชัน helper ที่ปลด `fxFrozenBy`, `sanctionedBy`, `nuclear.sanctionedBy` และเรียก `syncSanctionedByArraysV230` แบบ rebuild-from-active) เพื่อให้ state สอดคล้อง 100%

---

### `R2W1-04-06` — ความย้อนแย้งของศูนย์กลางหลบเลี่ยงการคว่ำบาตร (Sanctions Evasion Hub Paradox): เลือกประเทศที่กำลังคว่ำบาตร/เป็นศัตรูมาเป็นทางผ่านสินค้า (38 ครั้งใน 36 เดือน) และไม่ได้รายได้จากการเป็น Hub

**ระดับความรุนแรง:** P1

**ตำแหน่งโค้ด:**
- `runTradeWarMonthlyCycleV230` — `src/engine.js:18564`, `18673-18715`

**หลักฐาน Telemetry จาก Node.js (Test 11):**
- จำลองการคว่ำบาตร Level-5 พร้อมกันจาก 8 มหาอำนาจใส่ `IR` (โดยให้ `IL` และ `US` อยู่ในสถานะ `War` กับ `IR`, `GB` คว่ำบาตร Level-5 ใส่ `IR` และ `relScore = 2`) แล้วรัน `runTradeWarMonthlyCycleV230` ต่อเนื่อง **36 เดือน**
- ตรวจพบ **38 กรณีความย้อนแย้ง (Paradoxical Evasion Hub Instances)** เช่น **`GB`** (ซึ่งกำลังประกาศคว่ำบาตร Level-5 ใส่ `IR` เองและมีความสัมพันธ์ระดับศัตรู `relScore = 2`) ถูกระบบสุ่มเลือกให้เป็น **Sanctions-Evasion Transshipment Hub ช่วย `IR` หลบเลี่ยงการคว่ำบาตรของ `US -> IR`!**
- นอกจากความย้อนแย้งด้านความสมจริงปี 2026 ยังพบข้อบกพร่องอีก 2 จุดในบล็อกเดียวกัน:
  1. **Dead Math (`L18564`):** `hubDiscount = Math.max(0.25, 1 - 0.15 * m.evasionHubIds.length)` แต่จำนวน `evasionHubIds` ถูกจำกัดสูงสุดไว้ที่ **`3` ประเทศ** ทำให้ค่าต่ำสุดจริงอยู่ที่ `1 - 0.15 * 3 = 0.55` เท่านั้น ช่วง `0.25–0.54` เป็น dead code ที่ไม่มีวันไปถึง
  2. **Zero Hub Revenue:** ประเทศที่ทำหน้าที่เป็น Third-Country Transshipment Hub (เช่น `AE`, `TR`, `KZ`, `IN`, `CN` ในบริบทปี 2026) **ไม่ได้รับรายได้ภาษี/ค่าธรรมเนียมการค้า (`treasuryB`/`gdpB`) ใด ๆ** แม้จะรับความเสี่ยงถูก Secondary Sanctions

**สาเหตุรากเหง้า (Root Cause):**
เงื่อนไขคัดเลือกประเทศ Hub ที่ `L18675-18678` ตรวจเพียง `!m.alliesJoined.includes(s.id)` และ `exposure >= 0.12` โดย **ไม่ได้ตรวจสอบ** ว่าผู้สมัคร: (ก) อยู่ใน `tgt.sanctionedBy` หรือกำลังมีมาตรการคว่ำบาตร `ACTIVE` ต่อ `tgt` เองหรือไม่, (ข) อยู่ในภาวะ `War` หรือ `Hostile` (`relations.score < 35`) กับ `tgt` หรือไม่, และ (ค) เป็นพันธมิตรหลัก/อยู่ในกลุ่มคว่ำบาตรเดียวกันกับ `imposer` หรือไม่

**แนวทางแก้ไข (Fix Recommendation):**
1. เพิ่มเงื่อนไขกรองใน `L18675-18678`: ตัดประเทศที่อยู่ใน `tgt.sanctionedBy`, มีมาตรการคว่ำบาตร `level >= 3` ต่อ `tgt`, อยู่ในภาวะ `War` กับ `tgt`, หรือมี `relOf(world, s.id, tgt.id).score < 40` ออกจากการเป็นผู้สมัคร Evasion Hub
2. เพิ่มผลตอบแทนทางเศรษฐกิจให้ประเทศ Hub (เช่น `hub.treasuryB += rnd1(evadedTradeValue * 0.03)` และ `hub.gdpB` โตเล็กน้อยจากการค้าผ่านแดน) เพื่อให้การรับความเสี่ยง Secondary Sanctions มีแรงจูงใจสมจริงตามกลไกปี 2026
3. ปรับ `hubDiscount` ให้สอดคล้องกับเพดาน `3` Hubs (หรือปรับสเกลเป็น `1 - 0.20 * len` สูงสุด 3 Hubs = `0.40`)

---

### `R2W1-04-07` — Wrapper `qe_stimulus` (v2.4.0) หลบเลี่ยงการอ่อนค่าเงิน ดอกเบี้ยพันธบัตร ภาระจ่ายหนี้ และบันทึกธุรกรรมทางการเงินทั้งหมด

**ระดับความรุนแรง:** P1

**ตำแหน่งโค้ด:**
- `setCentralBankPolicyV210` (v2.4.0 wrapper `_origSetCentralBankPolicyV240`) — `src/engine.js:24416-24429`

**หลักฐาน Telemetry จาก Node.js (Test 9):**
- เรียก `setCentralBankPolicyV210(w, 'JP', 'qe_stimulus', 200)` ซ้ำ **5 ครั้ง** (พิมพ์เงิน QE รวม **`$1,000B`**):
  - `JP.treasuryB`: `$600B` → **`$1,600B` (+$1,000B)**
  - `JP.sovereignDebt.totalDebtB`: `$15,624B` → **`$16,374B` (+$750B)** — มีเงิน **`$250B` (25%) ที่เสกเข้าคลังโดยไม่เกิดหนี้สาธารณะหรือทุนสำรองรองรับ**
  - `JP.sovereignDebt.annualDebtServiceB`: ค้างที่ **`$133.6B`** (ไม่ขยับแม้หนี้เพิ่ม `+$750B`)
  - `JP.sovereignDebt.bondYieldPct`: ค้างที่ **`1.9%`** (ไม่ขยับแม้พิมพ์เงิน `$1,000B`)
  - `JP.centralBank.exchangeRateIndex` / `exchangeRateVsUSD`: ค้างที่ **`100 / 151.5`** (ค่าเงินเยนไม่อ่อนค่าลงเลย 0.00%!)
  - `w.globalFinancialSystem.financialTransactionsLog.length`: **`0`** (ไม่ถูกบันทึกในสมุดบัญชีกลาง)

**สาเหตุรากเหง้า (Root Cause):**
Wrapper ใน v2.4.0 ที่ `src/engine.js:24416-24429` ดักจับ `action === 'qe_stimulus'` แล้ว `return { ok: true, ... }` ทันทีก่อนส่งต่อให้ `_origSetCentralBankPolicyV240` (และไม่เรียกช่วงท้ายของ `setCentralBankPolicyV210` ที่ `L13426-13440`) ทำให้ข้ามการอัปเดต `exchangeRateVsUSD`, `annualDebtServiceB`, `bondYieldPct`, `recomputeCreditRatingV210` และการบันทึก `financialTransactionsLog` ทั้งหมด อีกทั้งยังเพิ่มหนี้เพียง `0.75 * amount` แต่โอนเข้า `treasuryB` เต็ม `1.00 * amount`

**แนวทางแก้ไข (Fix Recommendation):**
1. บันทึกหนี้เต็มจำนวน `1.00 * amount` (หรือแยกส่วน monetization ที่ต้องดัน `inflationPct` และกด `exchangeRateIndex` แรงกว่าปกติตามสัดส่วน `amount / st.gdpB`)
2. อัปเดต `exchangeRateIndex` (อ่อนค่าตามสัดส่วน QE/GDP), `exchangeRateVsUSD`, `bondYieldPct`, `annualDebtServiceB = rnd1(totalDebtB * bondYieldPct / 100)`, เรียก `recomputeCreditRatingV210(st)` และบันทึกธุรกรรมลง `world.globalFinancialSystem.financialTransactionsLog` ก่อน `return`

---

### `R2W1-04-08` — สัดส่วนสกุลเงินสำรองโลก (`reserveCurrencyShares`) ทะลุ 100% (`108.80%`), `freeze_fx_reserves` ดันองค์ประกอบทุนสำรองทะลุ `140%` และขาด JPY/GBP ในความสมจริงปี 2026

**ระดับความรุนแรง:** P1

**ตำแหน่งโค้ด:**
- `ensureGlobalFinanceAndCurrencyV210` — `src/engine.js:13252-13259`
- `setCentralBankPolicyV210` (`shift_reserves_to_gold_brics`) — `src/engine.js:13411-13415`
- `executeCurrencyWarfareOpV210` (`freeze_fx_reserves`) — `src/engine.js:13489-13497`

**หลักฐาน Telemetry จาก Node.js (Tests 5 & 8):**
1. **Global Reserve Shares Overflow > 100% (Test 8 — เรียก `shift_reserves_to_gold_brics` รวม 80 ครั้ง):**
   - `world.globalFinancialSystem.reserveCurrencyShares` กลายเป็น:
     `{ USD: 35.0, EUR: 19.6, CNY: 9.4, Gold: 23.2, BRICS_LOCAL: 18.8, OTHER: 2.8 }`
   - **ผลรวมทั้งหมด = `108.80%`** (ทะลุ 100% อย่างไม่มีขอบเขต เพราะ `USD` ถูก clamp ไว้ที่พื้น `35` ขณะที่ `Gold` และ `BRICS_LOCAL` ยังถูกบวกเพิ่มทุกครั้งโดยไม่มีการ normalize)
2. **2026 Macro-Financial Realism Gap (`L13252-13259`):**
   - โครงสร้าง `reserveCurrencyShares` เริ่มต้นคือ `{ USD: 54.5, EUR: 19.6, CNY: 9.4, Gold: 11.2, BRICS_LOCAL: 2.5, OTHER: 2.8 }` — **ตัดเงินเยน (`JPY`, ~5.6% อันดับ 3 ของโลกตาม IMF COFER) และเงินปอนด์ (`GBP`, ~4.9% อันดับ 4 ของโลก) ทิ้งไปทั้งหมด** แต่กลับขยายสัดส่วน **`CNY` เป็น `9.4%`** (สูงกว่าความจริง IMF COFER ที่ ~2.1–2.5% ถึง **~4 เท่า**)
3. **Multi-Party `freeze_fx_reserves` Composition Overflow 140% (Test 5 — 7 ประเทศยิง `freeze_fx_reserves` ใส่ `IR` พร้อมกัน):**
   - `IR.centralBank.reserveComposition` กลายเป็น:
     `{ USD: 5, EUR: 14, CNY: 26, Gold: 50, BRICS_LOCAL: 45 }` → **ผลรวม = `140%`!**
   - นอกจากนี้ที่ `L13489` สูตรคำนวณ `usdShare = (comp.USD || 0) + (comp.EUR || 0)` เพื่อคิดยอดอายัด แต่ตอนหักลดที่ `L13493` กลับลดเฉพาะ `comp.USD` และเพิ่ม `comp.Gold`/`comp.BRICS_LOCAL` โดย **ไม่เคยลด `comp.EUR` เลย** ทำให้ `EUR` ค้างอยู่ที่ `14%` ตลอดกาลแม้ถูกอายัดทุนสำรองซ้ำหลายครั้ง

**สาเหตุรากเหง้า (Root Cause):**
ทั้ง `world.globalFinancialSystem.reserveCurrencyShares` (`L13411-13415`) และ `tgtCb.reserveComposition` (`L13489-13497`) ใช้วิธีบวก-ลบค่าคงที่แยกคีย์โดยไม่คำนวณยอดที่หักได้จริง (`actualDeducted`) และไม่มีฟังก์ชัน `normalizeSharesTo100(obj)` หลังการปรับแก้

**แนวทางแก้ไข (Fix Recommendation):**
1. ปรับโครงสร้าง `reserveCurrencyShares` เริ่มต้นให้สมจริงตามข้อมูลปี 2026 (IMF COFER + สัดส่วนทองคำธนาคารกลาง): แยกคีย์ `USD`, `EUR`, `JPY`, `GBP`, `CNY`, `Gold`, `BRICS_LOCAL`, `OTHER` ให้รวมกันได้ `100.0%` พอดี
2. สร้าง helper `normalizeSharesTo100(shares)` เรียกใช้ทุกครั้งหลัง `shift_reserves_to_gold_brics` และ `freeze_fx_reserves` และใน `L13493` ให้หักทั้ง `comp.USD` และ `comp.EUR` ตามสัดส่วนของ `usdShare` โดยบวกเข้า `Gold`/`BRICS_LOCAL` ไม่เกินยอดที่หักออกจริง

---

### `R2W1-04-09` — การแยกตัวเป็นเอกราช (`executeClusterIndependenceV250`) เสกทุนสำรอง FX และทองคำเพิ่มจากอากาศ และทิ้ง `annualDebtServiceB` ค้างไม่ตรงหนี้จริงทั้งรัฐแม่และรัฐลูก

**ระดับความรุนแรง:** P1

**ตำแหน่งโค้ด:**
- `executeClusterIndependenceV250` — `src/engine.js:27531-27563`

**หลักฐาน Telemetry จาก Node.js (Test 16 — แยก `ST_885` ออกจาก `ES`):**
- `ES` ก่อนแยกตัว: `gdpB = $2,580B`, `fxReservesB = $110B`, `goldTonnes = 281t`, `totalDebtB = $2,734.8B`, `annualDebtServiceB = $57.2B`
- หลังเรียก `executeClusterIndependenceV250(w, mov, true)`:
  - `ES` (รัฐแม่): `gdpB = $2,322B`, `totalDebtB = $2,461.3B` (-10%), แต่ **`fxReservesB` ยังคงเป็น `$110B`**, **`goldTonnes` ยังคงเป็น `281t`**, และ **`annualDebtServiceB` ค้างที่ `$57.2B`** (ไม่ลดตามหนี้ที่หายไป `$273.5B`)
  - `ST_885` (รัฐลูก): `gdpB = $258B`, `totalDebtB = $273.5B`, แต่ถูกเสก **`fxReservesB = $21B`** และ **`goldTonnes = 21t`** ขึ้นมาใหม่ทั้งหมด → **ระบบเสกเงินทุนสำรอง `+$21B` และทองคำ `+21 ตัน` ขึ้นจากความว่างเปล่า!**
  - `ST_885.sovereignDebt.annualDebtServiceB` ค้างอยู่ที่ **`$4.0B`** (คำนวณจาก `ensureGlobalFinanceAndCurrencyV210` ก่อนถูกเขียนทับหนี้เป็น `$273.5B` ซึ่งที่ดอกเบี้ย ~5% ควรอยู่ที่ `~$13.7B` — ต่ำกว่าจริงกว่า 3 เท่า!)

**สาเหตุรากเหง้า (Root Cause):**
`executeClusterIndependenceV250` (`L27531-27563`) แบ่งเฉพาะ `gdpB`, `treasuryB`, `sovereignDebt.totalDebtB` และ `foreignCreditors` ตาม `shareRatio` แต่:
1. ไม่ได้แบ่ง `parentState.centralBank.fxReservesB` และ `goldTonnes` ส่งผลให้ `ensureGlobalFinanceAndCurrencyV210(world)` ที่ `L27542` สร้างทุนสำรองและทองคำก้อนใหม่ให้ `newState` โดยไม่หักจากรัฐแม่ (เปิดช่องโหว่สร้าง FX/ทองคำไม่จำกัดเมื่อเกิดการแยกตัวหลายครั้ง)
2. เขียนทับ `totalDebtB` ที่ `L27547-27548` *หลังจาก* เรียก `ensureGlobalFinanceAndCurrencyV210` แล้ว แต่ไม่คำนวณ `annualDebtServiceB` ใหม่ให้ทั้งรัฐแม่และรัฐลูก

**แนวทางแก้ไข (Fix Recommendation):**
1. แบ่ง `parentState.centralBank.fxReservesB` และ `parentState.centralBank.goldTonnes` ตาม `shareRatio` (เช่น `childFx = rnd1(origFx * shareRatio); parentFx = rnd1(origFx - childFx)`) เพื่อคงกฎอนุรักษ์มวลสารทางการเงิน (`parent + child === orig`)
2. คำนวณ `annualDebtServiceB = rnd1(st.sovereignDebt.totalDebtB * (st.sovereignDebt.bondYieldPct || 4) / 100)` ใหม่ให้ทั้ง `parentState` และ `newState` ทันทีหลังแบ่งหนี้

---

### `R2W1-04-10` — 28 จาก 60 ประเทศขาดโปรไฟล์สกุลเงินปี 2026 (รหัส ISO ปลอม, อัตราแลกเปลี่ยนสุ่มจาก Hash, หนี้ 56% เหมือนกันหมด) และไม่มีกลไก Currency Peg / De-Peg

**ระดับความรุนแรง:** P2

**ตำแหน่งโค้ด:**
- `CURRENCY_PROFILES_V210` — `src/engine.js:13213-13246`
- `ensureGlobalFinanceAndCurrencyV210` — `src/engine.js:13279-13290`, `13322`

**หลักฐาน Telemetry จาก Node.js (Tests 1 & 10):**
1. **28/60 ประเทศตกเข้า Fallback Hash (Test 1):**
   - ประเทศเศรษฐกิจหลักระดับ G7/G20 และมหาอำนาจภูมิภาคถึง **28 ประเทศ** (รวม `AU`, `CA`, `MX`, `ID`, `ZA`, `IL`, `IR`, `EG`, `NG`, `PK`, `VN`, `MY`, `PH`, `NZ`) ไม่มีใน `CURRENCY_PROFILES_V210` ทำให้ได้รหัสสกุลเงินปลอมและอัตราแลกเปลี่ยนมั่วจาก `hashStr(st.id)`:
     - `AU` → รหัสปลอม `AUS` @ `82/$` (จริง: `AUD` ~1.55)
     - `CA` → รหัสปลอม `CAN` @ `39/$` (จริง: `CAD` ~1.38)
     - `ID` → รหัสปลอม `IDN` @ `58/$` (จริง: `IDR` ~16,000)
     - `VN` → รหัสปลอม `VNM` @ `46/$` (จริง: `VND` ~25,400)
     - `IL` → รหัสปลอม `ISR` @ `66/$` (จริง: `ILS` ~3.7)
     - `IR` → รหัสปลอม `IRN` @ `72/$`, `inflationPct = 4.9%`, `fxReservesB = $150B` (จริง: เงินเฟ้ออิหร่าน >35%, ค่าเงิน ~42,000–600,000 IRR/$)
   - ยิ่งไปกว่านั้น บรรทัด `13322` มองข้ามค่า `debtPct` ที่เตรียมไว้ที่ `L13288-13289` แล้วบังคับให้ทั้ง 28 ประเทศมี **`debtToGdpPct = 56.0%` และ `creditRating = 'BBB+'` เหมือนกันหมดทุกประเทศ** (ไม่ว่าจะเป็นแคนาดา `AAA` หรือปากีสถาน/อียิปต์ที่มีวิกฤตหนี้!)
2. **Zero Currency Peg / De-Peg Mechanics (Test 10):**
   - สกุลเงินที่ผูกค่าเงินแบบ Hard Peg ในปี 2026 (`SA` — SAR `3.75/USD`, `AE` — AED `3.6725/USD`, `DK` — DKK ERM II Peg กับ EUR) ไม่มีฟิลด์ `pegTarget` หรือกลไกป้องกันค่าเงินอัตโนมัติ เมื่อ `US` ขึ้นดอกเบี้ย `+2%` และ `SA` ลดดอกเบี้ย `-2%` ค่าเงิน `SAR/USD` กลับลอยตัวไปที่ **`3.94`** ทันทีโดยไม่เสียทุนสำรอง FX และไม่เกิดวิกฤต De-Peg

**สาเหตุรากเหง้า (Root Cause):**
1. ตาราง `CURRENCY_PROFILES_V210` ใส่ข้อมูลไว้เพียง 32 ประเทศ และ `L13322` อ่าน `prof.debtPct || 56` จาก object ดิบในตารางแทนค่า fallback ที่คำนวณไว้
2. โครงสร้าง `centralBank` ไม่มี property `fxRegime` (`'FLOAT' | 'PEGGED' | 'CURRENCY_UNION'`) และ `pegCurrencyId`

**แนวทางแก้ไข (Fix Recommendation):**
1. เพิ่มข้อมูลจริงปี 2026 ให้ครบทั้ง 60 ประเทศใน `CURRENCY_PROFILES_V210` (รหัส ISO 4217 ที่ถูกต้อง เช่น `AUD`, `CAD`, `MXN`, `IDR`, `ZAR`, `ILS`, `IRR`, `VND`, `MYR`, `PHP`, `EGP`, `NGN`, `PKR`, `NZD`, อัตราแลกเปลี่ยน, เงินเฟ้อ, ดอกเบี้ย, `debtPct`, และอันดับเครดิต)
2. เพิ่มฟิลด์ `fxRegime` (`'PEGGED'` สำหรับ `SA`/`AE` ผูก `USD`, `DK` ผูก `EUR`): ในรอบรายเดือนหากมีแรงกดดันค่าเงิน ระบบต้องหัก `fxReservesB` อัตโนมัติเพื่อตรึง `exchangeRateIndex = 100` และหาก `fxReservesB` ตกต่ำกว่าเกณฑ์ (เช่น `< 3 เดือนของการนำเข้า` หรือ `< $15B`) ให้ทริกเกอร์เหตุการณ์ **De-Peg Crisis** (ค่าเงินร่วงฉับพลัน 20–40%, เงินเฟ้อพุ่ง, ประกาศลง Chronicle)

---

### `R2W1-04-11` — ความไม่สมดุลเชิงสัดส่วนของการแทรกแซงค่าเงิน (`$1.2B == $25B`), Capital Controls ไร้ต้นทุน, พื้น FX Index ขัดแย้ง (`15` vs `20`) และ `sanctionedBy` Desync ในระบบเก่า

**ระดับความรุนแรง:** P2

**ตำแหน่งโค้ด:**
- `setCentralBankPolicyV210` — `src/engine.js:13384-13404`, `13426`
- `executeCurrencyWarfareOpV210` — `src/engine.js:13525`
- `runTradeWarMonthlyCycleV230` — `src/engine.js:18594`
- `runStateAutonomousAction` (legacy v1.6.0 AI) — `src/engine.js:7620-7627`

**หลักฐาน Telemetry จาก Node.js (Tests 13, 15 & 17):**
1. **FX Intervention 20.8x Cost Arbitrage (Test 13):**
   - `AR` ที่ `fxReservesB = $8.1B` เรียก `defend_currency` จ่ายเพียง **`$1.20B`** ได้ผลลัพธ์ `+6.5` `exchangeRateIndex` และ `+9` `currencyStability` เท่ากับ `CN` ที่ต้องจ่ายถึง **`$25.00B`** (**ถูกกว่า 20.8 เท่า**) และพอ `AR` เหลือ `$6.9B` กลับโดนตัดสิทธิ์ทันทีที่เงื่อนไขแข็ง `< 8`
   - ขณะเดียวกัน `impose_capital_controls` (`L13395-13404`) จ่ายทุนสำรอง **`$0B`**, เงินเฟ้อ **`+0%`**, ดอกเบี้ยพันธบัตร **`+0%`**, แต่ได้ `+12` `currencyStability` และล้าง `underSpeculativeAttackBy` ทิ้งทั้งหมดทันที (เป็นปุ่มแก้ทางสงครามค่าเงินแบบไร้ต้นทุนทางการเงิน)
2. **FX Index Floor Mismatch `15` vs `20` (Test 15 & Test 5):**
   - `L18594` (Trade War cycle) ยอมให้ `exchangeRateIndex` ร่วงลงได้ถึง **`15`**, แต่สูตรแปลงอัตราแลกเปลี่ยนที่ `L13426` และ `L13525` ใช้ `baseRate * (100 / Math.max(20, cb.exchangeRateIndex))` ทำให้เพดานการอ่อนค่าถูกแช่แข็งไว้ที่ 5 เท่าของฐานอย่างเงียบ ๆ (เช่น `TR` ที่ `idx = 15` แสดง `171` แทนที่จะเป็น `228`, และ `IR` ใน Test 5 ที่ `idx = 16.24` ค้างอยู่ที่ `360` แทนที่จะเป็น `443.35`)
3. **Legacy v1.6.0 Level-2 `sanctionedBy` Semantic Desync (Test 17):**
   - ที่ `src/engine.js:7623-7626` AI แบบเก่าสั่ง `aggressor.sanctionedBy.push(state.id)` **พร้อมกับ** `imposeTradeMeasureV230(world, state.id, aggressor.id, 2, 'WAR_AGGRESSION')` ส่งผลให้มาตรการ **Level-2 (Tariff/Trade Restriction)** ถูกยัดเข้าไปอยู่ใน `sanctionedBy` ทั้งที่มาตรฐาน v2.3.0 (`syncSanctionedByArraysV230`) กำหนดให้เฉพาะ `level >= 3` เท่านั้นที่เป็น Financial Sanction (ยืนยันใน Test 17: `afterImposeHasGB = true` แม้มีเพียงมาตรการ `level: 2`) ทำให้คำนวณ `sanctionPainV230` และการทูตผิดเพี้ยน

**สาเหตุรากเหง้า (Root Cause):**
1. สูตร `defend_currency` (`L13386`) ใช้ `Math.min(25, cb.fxReservesB * 0.15)` แต่ให้ผลบวก `+6.5`/`+9` คงที่โดยไม่ผูกกับ `spend / st.gdpB` และ `impose_capital_controls` ขาดบทลงโทษด้านการไหลออกของเงินทุน (`bondYieldPct`, FDI/GDP growth penalty)
2. ค่า clamp floor ของ `exchangeRateIndex` ไม่ตรงกันระหว่างโมดูล v2.1.0 (`20`) กับ v2.3.0 (`15`)
3. โค้ด legacy v1.6.0 ที่ `L7623` ยัง push เข้า `sanctionedBy` เองแทนที่จะปล่อยให้ `imposeTradeMeasureV230` / `syncSanctionedByArraysV230` เป็น Single Source of Truth

**แนวทางแก้ไข (Fix Recommendation):**
1. ผูกประสิทธิภาพของ `defend_currency` กับสัดส่วนเงินที่ใช้จริงต่อขนาดเศรษฐกิจ (`clamp(spend / Math.max(20, st.gdpB * 0.015), 0.25, 1.5)`) และเพิ่มต้นทุนความสมจริงให้ `impose_capital_controls` (เช่น `bondYieldPct += 0.8`, ลด `gdpB` รายเดือนจาก capital flight/FDI freeze และเพิ่ม `inflationPct += 0.4`)
2. ใช้ค่าพื้น `MIN_FX_INDEX = 10` (หรือ `15`) เป็นค่าคงที่เดียวร่วมกันทั้งใน `setCentralBankPolicyV210`, `executeCurrencyWarfareOpV210` และ `runTradeWarMonthlyCycleV230`
3. ลบ `aggressor.sanctionedBy.push(state.id)` ที่ `L7623` ทิ้ง แล้วให้ `imposeTradeMeasureV230` (Level 3 หากต้องการคว่ำบาตรจริง หรือ Level 2 หากเป็นเพียงกำแพงภาษี) จัดการ `sanctionedBy` ผ่าน `syncSanctionedByArraysV230` เพียงจุดเดียว
