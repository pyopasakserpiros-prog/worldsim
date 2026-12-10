# รายงานตรวจสอบซ้ำเชิงลึก รอบที่ 2 (Pass-2 Deep Forensic Re-Audit) — R2W4-02
**ขอบเขต:** Live Domino Chain 2 — การเงิน / คว่ำบาตร / โจมตีค่าเงิน FX / สงครามการค้า ➔ วิกฤตหนี้สาธารณะ & ธนาคารกลาง ➔ ภาคเอกชน/เงินทุนไหลออก/การลุกลามสู่คู่ค้า ➔ ความไม่สงบ / การเลือกตั้ง / รัฐประหาร / การเปลี่ยนระบอบ (ข้าม 4 ระบอบ: Democratic, Hybrid/Oligarchy, Autocratic, Constitutional Monarchy)  
**เป้าหมาย:** World 2026 v2.7.1 (`/working_dir/c_e0709140ac013b10/world2026_dev/src/engine.js`, 41,565 บรรทัด)  
**โหมดการตรวจสอบ:** Read-Only Forensic Code Inspection + Live Headless Node.js Financial Contagion Experiments (4 ระบอบการปกครอง × 365 วัน + การแกะรอยรายวันระดับบริษัท/การเลือกตั้ง/ธนาคารกลาง)  
**การแยกขอบเขตจาก Wave 4 (`W4-02`):** ตรวจสอบรายงาน `W4_02_domino_finance_sanctions_debt_coup.md` แล้วก่อนเริ่มงาน รายงานฉบับนี้ **ไม่ซ้ำซ้อน** กับข้อค้นพบเดิมทั้ง 6 ข้อของ Wave 4 (`W4-02-01` ถึง `W4-02-06` ได้แก่ ภาระดอกเบี้ยไม่หักคลัง, Sign Inversion ใน `triggerMilitaryCoup`, `pp.economicPressure` ไม่รับรู้เงินเฟ้อ/FX, เพดาน Trade War & `exchangeRateVsUSD` ค้าง, Coup Dead-Zone, และพื้น GDP ของ Naval Blockade) แต่เจาะลึก **ข้อบกพร่องใหม่ 7 ประการ (`R2W4-02-01` ถึง `R2W4-02-07`)** ที่ค้นพบจากการทดลอง Financial Contagion ข้ามระบอบในรอบที่ 2

---

## 1. สรุปภาพรวมผลการทดลอง Financial Contagion รอบที่ 2 (Executive Summary)

จากการออกแบบชุดทดลอง Headless Node.js ใหม่ 4 ชุด โดยยิงวิกฤตการเงินพร้อมกันครบ 4 แกน (**คว่ำบาตร Level 5 Full Embargo จาก 4 มหาอำนาจ + โจมตีค่าเงิน `speculative_attack` 2 ระลอก + ดันหนี้สาธารณะทะลุ `175%` ของ GDP พร้อมเครดิต `SD` และ `inDebtCrisis = true` + ขึ้นดอกเบี้ยนโยบายธนาคารกลางรวม `+12%`**) ลงบนผู้ส่งออกรายใหญ่ข้าม 4 ระบอบการปกครอง ได้แก่ `DE` (`Democracy`), `TR` (`Oligarchy`/Hybrid), `RU` (`Authoritarian`), และ `JP` (`Constitutional_Monarchy`) เป็นเวลา 365 วัน เปรียบเทียบแบบ Controlled Pair กับโลกฐาน (`Seed 202611717`) พบข้อค้นพบใหม่ระดับวิกฤต **2 P0, 4 P1, 1 P2**:

1. **การตอบโต้คว่ำบาตรกลายเป็นเครื่องพิมพ์ทุนสำรอง FX มหาศาล (P0):** เมื่อประเทศที่ถูกคว่ำบาตรตอบโต้และยกระดับถึง Level 5 ระบบจะเรียก `dump_bonds` ซึ่งนำมูลค่าพันธบัตรใน `foreignCreditors` (ที่ถูกตั้งไว้เกินจริงและนับซ้ำกับทุนสำรองเดิม) หรือเสกพันธบัตรลม `$35B` บวกตรงเข้า `fxReservesB` — ทำให้ `JP` ที่ถูกปิดล้อมเบ็ดเสร็จและติดเครดิต `SD` กลับมีทุนสำรอง FX พุ่งจาก `$200.8B` ➔ **`$5,484.1B` (+$5,283.3B!)** และ `TR` พุ่งจาก `$5B` ➔ `$72.5B` (14.5 เท่า!)
2. **บริษัทเล็กไม่สามารถอดตายจากการคว่ำบาตรได้เพราะระบบ Legacy วาร์ปทุนคืน `$5B` ทุกเดือน (P0):** `runEconomicSupplyNetworkCycle` (`t % 30 === 12`) ใช้พื้น `Math.max(5, co.capitalB + growth)` ดึงทุนบริษัทที่กำลังจะเจ๊ง (`$0.8B`) กลับขึ้นมา `$5.0B` ทุกเดือน พร้อมคำนวณรายได้ส่งออกและโอนภาษีส่งออกเข้าคลังรัฐปกติแม้อยู่ใต้ Full Embargo ระดับ 5 และเมื่อบริษัทล้มละลายจริงก็ไม่มีการหัก GDP ของรัฐเลย
3. **เงินทุนไหลออกและบริษัทหนีออกนอกประเทศเป็นศูนย์ (0 แห่ง) ในทุกการทดลอง (P1):** กลไกย้ายฐานบริษัท (`relocateCompanyV270`) ถูกล็อกไว้เฉพาะระบอบ `Authoritarian`/`Military_Junta`/`Communist` เท่านั้น ทำให้ `Democracy`, `Oligarchy`, และ `Constitutional_Monarchy` ไม่มีทางเกิดการย้ายฐานบริษัทจากวิกฤตการเงิน และถึงย้ายได้ก็ไม่หัก GDP/FX ออกจากประเทศต้นทาง ส่วนกลไก "Capital Flight" ใน v2.6.0 ทำงานเฉพาะตอนพรรคการเมืองมีอุดมการณ์สุดโต่ง ไม่ทำงานตอนโดนคว่ำบาตรหรือผิดนัดชำระหนี้
4. **การลุกลามทางเศรษฐกิจสู่คู่ค้าและเจ้าหนี้พันธบัตรเป็นศูนย์ (P1):** แม้ผู้ส่งออกหลักอย่าง `DE` หรือ `JP` จะโดน Full Embargo 4 ทิศทางและติดเครดิต `SD` แต่ `supplyChainHealthPct` ยังค้างที่ **98%** และคู่ค้าหลักที่ไม่ได้ร่วมคว่ำบาตรอย่าง `IT` (คู่ค้า `DE`) และ `SG` (คู่ค้า `JP`) มีค่า `gdpDiffPct = 0.000%`, `infDiff = 0`, `fxDiff = 0`, `supplyDiff = 0` รวมถึงเจ้าหนี้ต่างประเทศที่ถือพันธบัตรของรัฐ `SD` ไม่ขาดทุนแม้แต่ดอลลาร์เดียว
5. **ช่องโหว่เสกเงินและกอบกู้หนี้ไร้ต้นทุน 3 จุด (P1):** `issue_sovereign_bonds` ปล่อยให้รัฐเครดิต `SD` หนี้ `250%` กู้เงินเพิ่ม `+$200B` ได้ไร้ข้อจำกัด, `devalue_currency` ที่พื้นค่าเงิน `25` ปั๊ม GDP (`+$187.6B`) และเงินคลัง (`+$126.5B`) ได้ไม่จำกัดโดยค่าเงินไม่อ่อนลงอีก, และ `debt_bailout_package` หักเงินผู้ให้กู้ `$0` หากผู้ให้กู้มีคลังต่ำกว่า `$20B` พร้อมล้างธง `inDebtCrisis = false` ทั้งที่หนี้ยังอยู่ที่ `231.5%`
6. **ภูมิคุ้มกันการเลือกตั้งและคะแนนนิยมสวนทางวิกฤตข้ามทั้ง 4 ระบอบ (P1):** แม้ GDP หดตัว -40%, เงินเฟ้อ 48%, หนี้ 210% `SD`, ค่าเงินพัง, และ `approval = 15` พรรครัฐบาลใน `DE`, `JP`, และ `FR` ยังชนะเลือกตั้งได้ทั้งหมดโดยคะแนนนิยมหายไปเพียง **3.04%–3.28%** เท่านั้น ขณะที่ตลอด 365 วันของวิกฤต คะแนนนิยม (`approval`) กลับ *เพิ่มขึ้น* ในทั้ง 4 ระบอบ (`+6.8` ถึง `+9.0` จุด), เกิด `coups = 0`, `riots = 0`, `strike = 0` และกรณีเดียวที่เปลี่ยนระบอบ (`RU`) เกิดจากการสุ่ม 15% โดยมีออสเตรีย (`AT`) เป็น "มหาอำนาจผู้หนุนหลัง"
7. **คอขวดธนาคารกลาง AI ระดับโลก (P2):** `runGlobalFinanceAndCurrencyCycleV210` อนุญาตให้ขึ้นดอกเบี้ยได้ไม่เกิน **1 รัฐต่อเดือนจากทั้งโลก 60 รัฐ** ด้วยโอกาส 45% เมื่อจำลอง 10 ประเทศเงินเฟ้อ 25% พร้อมกันตลอด 1 ปี พบว่า 3 ประเทศ (`NG`, `ZA`, `ID`) ไม่ได้ขึ้นดอกเบี้ยเลย (0 ครั้ง) และอีก 3 ประเทศขึ้นได้แค่ 1 ครั้ง (`+0.5%`)

---

## 2. ตารางหลักฐานการวัดผลจากการจำลอง Node.js (Measured Telemetry)

### 2.1 การทดลองชุดที่ 1: Multi-Regime Simultaneous Financial Contagion (365 วัน, Seed `202611717`)
*เงื่อนไข Day 1 บนทุกรัฐเป้าหมาย:* 4 มหาอำนาจคว่ำบาตร Level 5 (`FULL_EMBARGO`) + 2× `speculative_attack` (`$30B`) + ดันหนี้สาธารณะเป็น `175%` GDP (`yield = 18.5%`, `inDebtCrisis = true`, `rating = 'SD'`) + เงินเฟ้อขั้นต่ำ `22%` + ธนาคารกลางขึ้นดอกเบี้ย `+12%` (`4 × 3.0%`)

| ตัวชี้วัด (D0 ➔ D1 ➔ D365) | `DE` (`Democracy`) | `TR` (`Oligarchy` / Hybrid) | `RU` (`Authoritarian`) | `JP` (`Constitutional_Monarchy`) |
|---|---|---|---|---|
| **GDP ($B)** | `5650` ➔ `5560.2` ➔ `4462.3` (-21.0%) | `2400` ➔ `2361.8` ➔ `2061.6` (-14.1%) | `4200` ➔ `4133.2` ➔ `4036.3` (-3.9%) | `6200` ➔ `6101.4` ➔ `4926.6` (-20.5%) |
| **Treasury ($B)** | `668` ➔ `588` ➔ `30.6` | `310` ➔ `230` ➔ `9.5` | `480` ➔ `400` ➔ `10.6` | `600` ➔ `520` ➔ `6.4` |
| **FX Index / Stability** | `100` ➔ `65.4` ➔ `21.1` / `10` | `100` ➔ `64.4` ➔ `30.3` / `10` | `100` ➔ `60.4` ➔ `24.0` / `10` | `100` ➔ `66.4` ➔ `38.2` / `10` |
| **FX Reserves ($B)** | `395` ➔ `12.6` ➔ `12.6` | `145` ➔ `5.0` ➔ **`61.6`** (+1,132%!) | `595` ➔ `109` ➔ `41.2` | `1240` ➔ `225.8` ➔ **`5409.1`** (+2,296%!) |
| **Debt/GDP & Rating** | `63.2% AAA` ➔ `220.2% SD` | `32% BB-` ➔ `202.5% SD` | `21.5% BBB-` ➔ `182.8% SD` | `252% A+` ➔ `218.8% SD` |
| **Supply Chain Health** | **`98%`** (ไม่ลดเลย) | **`98%`** (ไม่ลดเลย) | **`95%`** (ไม่ลดเลย) | **`98%`** (ไม่ลดเลย) |
| **Approval / Stability** | `78 ➔ 85` (+7) / `85 ➔ 70.7` | `71 ➔ 77.8` (+6.8) / `76 ➔ 40.8` | `73 ➔ 80.5` (+7.5) / `78 ➔ 33.5` | `76 ➔ 85` (+9) / `94 ➔ 70.0` |
| **Companies (Bankr / Reloc)** | `2 ➔ 0` (เจ๊ง 2 / **ย้ายหนี 0**) | `1 ➔ 0` (เจ๊ง 1 / **ย้ายหนี 0**) | `2 ➔ 0` (เจ๊ง 2 / **ย้ายหนี 0**) | `2 ➔ 0` (เจ๊ง 2 / **ย้ายหนี 0**) |
| **Coups / Riots / Strikes** | **`0 / 0 / 0`** | **`0 / 0 / 0`** | **`0 / 0 / 0`** | **`0 / 0 / 0`** |
| **Regime Shifts** | `0` | `0` | `2` (สุ่มโดย `AT`!) | `0` |
| **คู่ค้าหลัก (Shock vs Base)** | `IT`: **`0.000%`** GDP, `0` Inf/FX/Sup | `PK`: **`-0.006%`** GDP, `0` Inf/FX/Sup | `TR`: `+0.012%`, `IR`: `+0.047%` | `SG`: **`0.000%`** GDP, `0` Inf/FX/Sup |

---

## 3. รายการข้อค้นพบเชิงลึกใหม่ รอบที่ 2 (New Pass-2 Forensic Findings)

### `R2W4-02-01` — ช่องโหว่เครื่องพิมพ์ทุนสำรอง FX จากการตอบโต้คว่ำบาตรระดับ 5 (`dump_bonds` Exploit)
- **ระดับความรุนแรง:** P0
- **ฟังก์ชันและบรรทัดที่เกี่ยวข้อง:**
  - `ensureGlobalFinanceAndCurrencyV210` (`src/engine.js:13325-13330`)
  - `executeCurrencyWarfareOpV210` (`src/engine.js:13477-13487`, โดยเฉพาะบรรทัด `13478-13480`)
  - `imposeTradeMeasureV230` (`src/engine.js:18370-18374`, `18436-18440`)
  - `runTradeWarMonthlyCycleV230` (`src/engine.js:18652-18669`, `18718-18727`)
- **Telemetry ที่วัดได้จริง (Exp 1 & Deep Trace 1):**
  - **ญี่ปุ่น (`JP`) ใต้ 4× Level-5 Embargo + เครดิต `SD`:**
    - Day 1 หลังโดนคว่ำบาตรและอายัด FX: `fxReservesB = $225.8B` ➔ Day 41: `$200.8B` (ตอบโต้ระดับ 4 ใส่ `GB`/`US`/`CN`/`DE`)
    - **Day 101 (`t=101`):** `JP` ยกระดับมาตรการตอบโต้เป็น Level 5 ➔ เรียก `dump_bonds` อัตโนมัติ ➔ `fxReservesB` พุ่งจาก **`$200.8B` ➔ `$3,418.3B` (`+$3,217.5B` ในติ๊กเดียว!)**
    - **Day 191 (`t=191`):** ยกระดับตอบโต้อีกคู่กรณีเป็น Level 5 ➔ `fxReservesB` พุ่งต่อจาก **`$3,418.3B` ➔ `$5,484.1B` (`+$2,065.8B` ในติ๊กเดียว!)** จบปีที่ `$5,409.1B` (สูงกว่าทุนสำรองตั้งต้น `$1,240B` ถึง **4.36 เท่า** ทั้งที่ถูกปิดล้อมเศรษฐกิจ 4 ทิศ!)
  - **ตุรกี (`TR`) ใต้ 4× Level-5 Embargo + เครดิต `SD` (ไม่ได้อยู่ใน `majorCreditors` ของใครเลย):**
    - Day 1–90: `fxReservesB` ถูกอายัดจนติดพื้น `$5.0B`
    - **Day 101 (`t=101`):** `fxReservesB` พุ่ง `$5.0B` ➔ `$29.6B` (`+$24.6B` สุทธิหลังหักแทรกแซง `$5.2B`)
    - **Day 131 (`t=131`):** พุ่ง `$29.6B` ➔ `$50.5B` (`+$20.9B` สุทธิหลังหักแทรกแซง `$8.9B`)
    - **Day 311 (`t=311`):** เทขายพันธบัตร `GB` ที่ไม่ได้ถืออยู่จริงมูลค่า `$35.0B` ➔ `fxReservesB` พุ่ง `$42.77B` ➔ **`$72.5B` (`+$29.7B`)** จบปีที่ `$61.6B` (เพิ่มขึ้น **12.3 เท่า** ระหว่างโดน Full Embargo!)
- **สาเหตุรากเหง้า (Root Cause):**
  1. ใน `executeCurrencyWarfareOpV210` บรรทัด `13478-13480`:
     ```js
     const heldB = (debtB.foreignCreditors && debtB.foreignCreditors[actorStateId]) || Math.min(35, Math.round(debtB.totalDebtB * 0.06));
     if (debtB.foreignCreditors) debtB.foreignCreditors[actorStateId] = 0;
     cbA.fxReservesB = rnd1(cbA.fxReservesB + heldB * 0.85);
     ```
     เมื่อรัฐผู้ตอบโต้ (`TR`) ไม่มีรายชื่อใน `foreignCreditors` ของคู่กรณี ระบบกลับใช้ค่า fallback `Math.min(35, ...)` **เสกพันธบัตรต่างประเทศปลอม `$35B` ขึ้นมาจากความว่างเปล่า** แล้วเติม `+$29.75B` เข้า `fxReservesB` ทันทีทุกครั้งที่ตอบโต้ถึง Level 5!
  2. สำหรับประเทศใน `majorCreditors` (`JP`, `CN`, `US`, `DE`, `GB`, `FR`) บรรทัด `13326-13330` กำหนด `remForeign = totalDebtB * 0.35` แล้วแจกสัดส่วน `42% / 28% / 18% / 12%` โดยไม่สัมพันธ์กับ `fxReservesB` จริงของเจ้าหนี้ (เช่น `US` มีหนี้ `$35,055B` ➔ `JP` ถูกบันทึกว่าถือพันธบัตรสหรัฐฯ เกิน `$3,700B` ทั้งที่ทุนสำรองทั้งประเทศของ `JP` มีแค่ `$1,240B`) และการบวก `heldB * 0.85` กลับเข้า `cbA.fxReservesB` คือการ **นับซ้ำ (Double-Counting)** เพราะพันธบัตรรัฐบาลต่างประเทศคือองค์ประกอบหนึ่ง *ภายใน* `fxReservesB` อยู่แล้ว ไม่ใช่เงินใหม่นอกระบบ!
- **ผลกระทบต่อห่วงโซ่โดมิโน:** ทำลายแรงกดดันด้านทุนสำรอง (FX Exhaustion / Balance-of-Payments Crisis) โดยสิ้นเชิง — ยิ่งถูกมหาอำนาจคว่ำบาตรหนักเท่าไร เหยื่อก็ยิ่งตอบโต้ Level 5 เพื่อเสกทุนสำรอง FX กลับมาพยุงค่าเงินได้มหาศาลกว่าเดิม
- **แนวทางแก้ไข:**
  1. ลบค่า fallback `|| Math.min(35, ...)` ออก: หาก `!(debtB.foreignCreditors?.[actorStateId] > 0)` ให้ปฏิเสธการ `dump_bonds` (`ok: false`) หรือไม่เครดิตเงินเข้า `cbA.fxReservesB`
  2. การเทขายพันธบัตรเป็นการ *เปลี่ยนสภาพคล่อง* (Bond ➔ Cash) พร้อมส่วนลดราคาขาย (Fire-sale Haircut) ดังนั้น `cbA.fxReservesB` ไม่ควรเพิ่มขึ้น (ควรคงที่หรือ *ลดลง* `5%–15%` จากส่วนต่างราคาขายขาดทุน) และควรจำกัดมูลค่า `foreignCreditors` เริ่มต้นไม่ให้เกินสัดส่วนจริงของ `fxReservesB` ของประเทศเจ้าหนี้

---

### `R2W4-02-02` — ความขัดแย้งระหว่าง Legacy `runEconomicSupplyNetworkCycle` กับ V2.7.0 Company Lifecycle: บริษัทเล็กถูกวาร์ปทุนคืน `$5B` ทุกเดือน และภาษีส่งออกไหลปกติใต้ Full Embargo
- **ระดับความรุนแรง:** P0
- **ฟังก์ชันและบรรทัดที่เกี่ยวข้อง:**
  - `runEconomicSupplyNetworkCycle` (`src/engine.js:9581-9617`, โดยเฉพาะบรรทัด `9609-9612`)
  - `runMonthlyEntrepreneurAndLifecycleV270` (`src/engine.js:39126-39180`, โดยเฉพาะบรรทัด `39141-39157`)
  - `bankruptCompanyV270` (`src/engine.js:38891-38942`)
  - `computeStateNeedsV270` (`src/engine.js:37781, 37803, 37813, 37834`)
- **Telemetry ที่วัดได้จริง (Exp 2 — แกะรอยรายวันบน `DE` ใต้ 4× Level-5 Embargo + ดอกเบี้ย `25%` + หนี้ `180%`):**
  - ตั้งค่าบริษัท `"Rheinmetall-Dassault Consortium"` ให้กำลังจะอดตายที่ `capitalB = 0.8`, `solvency = 30`:
    - **Day 12 (`t=12, t%30=12`, `runEconomicSupplyNetworkCycle`):** `capB` ถูกวาร์ป **`0.8 ➔ 5.0` (+525% ทันที!)**, `exportRevenueB` ถูกเขียนทับเป็น `0.7` และโอนภาษีส่งออกเข้า `DE.treasuryB`
    - **Day 27 (`t=27, t%30=27`, `runMonthlyEntrepreneurAndLifecycleV270`):** v2.7.0 หดทุนลง `5.0 ➔ 4.4`, `solv: 30 ➔ 5`, เขียนทับ `exportRevenueB` กลับเป็น `1.03`
    - **Day 42 (`t=42, t%30=12`):** Legacy วาร์ปทุนคืน **`4.4 ➔ 5.0`** อีกครั้ง!
    - **Day 57 (`t=57, t%30=27`):** v2.7.0 หด `5.0 ➔ 4.4`, `solv: 5 ➔ 2`
    - **Day 72 (`t=72, t%30=12`):** Legacy วาร์ปทุนคืน **`4.4 ➔ 5.0`** ซ้ำเป็นลูปฟันเลื่อย!
  - ใน Exp 1 (`DE`, `TR`, `RU`, `JP`): แม้ทุกบริษัทของรัฐเป้าหมายจะล้มละลายหมด (100% Corporate Wipeout) ภายใน Day 180 (`DE`: 2➔0, `TR`: 1➔0, `RU`: 2➔0, `JP`: 2➔0) แต่ในจังหวะที่บริษัทล้มละลาย **`gdpB` และ `treasuryB` ไม่ถูกหักเลย** เพราะ `bankruptCompanyV270` (`38902-38910`) เพิ่มเพียง `bondYieldPct +0.08` และ `ct.unrest +2`
- **สาเหตุรากเหง้า (Root Cause):**
  1. **Dual-Engine Conflict:** `runEconomicSupplyNetworkCycle` (v1.7.0) และ `runMonthlyEntrepreneurAndLifecycleV270` (v2.7.0) ต่างก็วนลูปแก้ `world.companies` ทุกเดือนคนละวัน (`t%30=12` vs `t%30=27`) โดยบรรทัด `9610` ของ v1.7.0 ใส่พื้นแข็ง `co.capitalB = rnd1(Math.max(5, co.capitalB + growth))` และไม่เช็กคว่ำบาตร ดอกเบี้ย เงินเฟ้อ หรือวิกฤตหนี้เลย แถมบรรทัด `9611-9612` ยังคำนวณ `co.exportRevenueB = rnd1(co.capitalB * 0.14)` และเติม `st.treasuryB += co.exportRevenueB * 0.04` ให้รัฐที่ถูก Full Embargo ระดับ 5 ทุกเดือน
  2. **Sanction Level Blindness & Demand-Pull Inversion ใน v2.7.0:** บรรทัด `39141-39148` นับ `activeSanctions` เป็นเพียงจำนวนมาตรการโดยไม่คูณ `m.level` (ภาษี 8% = Full Embargo!) และคิด `sanctionDrag = activeSanctions * 0.006` ขณะที่ `computeStateNeedsV270` เพิ่ม `needInt` จากคว่ำบาตรจนดัน `demandPull = (needInt - 42) * 0.0025` สูงถึง `+0.145` ซึ่งกลบ `sanctionDrag` (`-0.024`) จนมิดหากดอกเบี้ยไม่สูงพอ
  3. **Zero Macro Feedback on Bankruptcy:** `bankruptCompanyV270` ไม่หัก `comp.capitalB` หรือ `exportRevenueB` ออกจาก GDP/การคลัง และไม่ลด `approval` หรือเพิ่ม `pp.economicPressure`
- **แนวทางแก้ไข:**
  1. ยุบการอัปเดต `capitalB` และ `exportRevenueB` ใน `runEconomicSupplyNetworkCycle` (`9609-9612`) ไปรวมไว้ที่ `runMonthlyEntrepreneurAndLifecycleV270` ที่เดียว (ลบพื้น `Math.max(5, ...)` ทิ้ง) และคูณตัวลดทอนส่งออกตาม `sanctionPainV230(world, st)` (เช่น Level 5 ลด `exportRevenueB` ลง 60%–85%)
  2. ใน `runMonthlyEntrepreneurAndLifecycleV270` ให้ถ่วงน้ำหนัก `sanctionDrag` ตาม `m.level` และตัด `demandPull` สำหรับบริษัทส่งออกเมื่อถูกคว่ำบาตรระดับ 4–5
  3. ใน `bankruptCompanyV270` ให้หัก `st.gdpB` ตามสัดส่วน `comp.capitalB`, เพิ่ม `pp.economicPressure`, และเพิ่ม `ct.unrest` ตามขนาดบริษัท

---

### `R2W4-02-03` — Zero Capital Flight & Zero Corporate Relocation ในระบอบ Democracy / Oligarchy / Monarchy และการย้ายฐานที่ตัดขาดจากมหภาค
- **ระดับความรุนแรง:** P1
- **ฟังก์ชันและบรรทัดที่เกี่ยวข้อง:**
  - `runMonthlyEntrepreneurAndLifecycleV270` (`src/engine.js:39223-39239`)
  - `relocateCompanyV270` (`src/engine.js:38990-39034`)
  - `applyLinkPartyBusinessFinanceV260` (`src/engine.js:34349-34388`, โดยเฉพาะบรรทัด `34361-34370`)
- **Telemetry ที่วัดได้จริง (Exp 1 ข้าม 4 ระบอบ ตลอด 365 วัน):**
  - `DE` (`Democracy`): `allRelocOutOfTgt = 0` (แม้โดน 4× L5 Embargo + FX ร่วง 79% + หนี้ 220% `SD` + ดอกเบี้ย 16.75%)
  - `TR` (`Oligarchy`): `allRelocOutOfTgt = 0` (เงินเฟ้อ 45% + หนี้ 202% `SD` + ดอกเบี้ย 57%)
  - `JP` (`Constitutional_Monarchy`): `allRelocOutOfTgt = 0` (หนี้ 218.8% `SD` + FX ร่วง 62%)
  - `RU` (`Authoritarian`): `allRelocOutOfTgt = 0` (7 รัฐคว่ำบาตร + หนี้ 182.8% `SD` — โอกาสสุ่มทั่วโลกต่ำเกินไปจนบริษัทเจ๊งก่อนย้ายหนี)
- **สาเหตุรากเหง้า (Root Cause):**
  1. บรรทัด `39224-39229` กรองผู้สมัครย้ายฐานบริษัท (`relocateCompanyV270`) เฉพาะรัฐที่เป็น `['Authoritarian', 'Military_Junta', 'Communist']` เท่านั้น! รัฐในระบอบ **`Democracy`, `Oligarchy`, และ `Constitutional_Monarchy` (51 จาก 60 รัฐในโลก!) ถูกตัดสิทธิ์ไม่ให้เกิดการย้ายฐานบริษัทหนีวิกฤตการเงินหรือคว่ำบาตรโดยสิ้นเชิง**
  2. แม้ `relocateCompanyV270` (`38990-39034`) จะถูกเรียกจริง ฟังก์ชันนี้ทำแค่ย้าย `comp.stateId = destSt.id` โดย **ไม่หัก `gdpB`, `fxReservesB`, `treasuryB`, หรือ `exchangeRateIndex` ของประเทศต้นทาง** และไม่เพิ่มทุนให้ประเทศปลายทาง (Zero Macroeconomic Capital Flight)
  3. กลไก "Capital Flight" เพียงจุดเดียวในระบบมหภาคคือ `applyLinkPartyBusinessFinanceV260` (`34362-34370`) ซึ่งจะทำงาน **เฉพาะ** เมื่อมีพรรคการเมืองคะแนนโพล `>= 35%` ที่มีค่าแกนเศรษฐกิจห่างจาก `+30` เกิน `60` เท่านั้น — **ไม่ได้ผูกกับคว่ำบาตร, สงครามค่าเงิน, เงินเฟ้อสูง, หรือวิกฤตหนี้สาธารณะเลย**
- **ผลกระทบต่อห่วงโซ่โดมิโน:** ตัดห่วงโซ่ "Sanctions/Debt Spike ➔ Capital Flight ➔ FX Crash & Corporate Exodus" ออกไปจาก 85% ของประเทศทั่วโลก
- **แนวทางแก้ไข:**
  1. แยกเงื่อนไขการย้ายฐานบริษัท (`relocateCompanyV270`) ออกจากตัวกรองระบอบเผด็จการ ให้ทุกบริษัทในทุกประเทศที่มี `sanctionPainV230 >= 40` หรือ `inDebtCrisis === true` หรือ `currencyStability < 35` มีโอกาสย้ายฐานออกสู่ประเทศปลอดภัย พร้อมหัก `fxReservesB` และ `gdpB` ตามสัดส่วน `comp.capitalB`
  2. เพิ่มวงจร Capital Flight เชิงมหภาคใน `runGlobalFinanceAndCurrencyCycleV210` เมื่อ `inDebtCrisis || currencyStability < 40 || inflationPct > 20` ให้ไหลออกทั้ง `fxReservesB` และ `exchangeRateIndex` (เว้นแต่เปิด `CAPITAL_CONTROLS`)

---

### `R2W4-02-04` — Zero Trade-Partner & Sovereign-Creditor Contagion: วิกฤตผู้ส่งออกรายใหญ่ไม่ลามสู่คู่ค้า ห่วงโซ่อุปทาน และเจ้าหนี้พันธบัตร
- **ระดับความรุนแรง:** P1
- **ฟังก์ชันและบรรทัดที่เกี่ยวข้อง:**
  - `runTradeWarMonthlyCycleV230` (`src/engine.js:18548-18728`)
  - `runEconomicSupplyNetworkCycle` (`src/engine.js:9563-9573`)
  - `runGlobalFinanceAndCurrencyCycleV210` (`src/engine.js:13544-13567`)
- **Telemetry ที่วัดได้จริง (Exp 1 & Deep Trace 4 — เปรียบเทียบ Shocked World vs Baseline World ที่ Seed `202611717` ณ Day 365):**
  - **ห่วงโซ่อุปทานของรัฐเป้าหมายเอง:** แม้โดน 4× Level-5 Full Embargo เต็ม 365 วัน ค่า `supplyChainHealthPct` ยังค้างที่ **`98%` (`DE`, `TR`, `JP`)** และ **`95%` (`RU`)** ตลอดปี
  - **คู่ค้าหลักที่ไม่ได้ร่วมคว่ำบาตร (Non-Imposer Trade Partners):**
    - `DE` ถูกปิดล้อม ➔ คู่ค้า `IT`: `gdpBase = 3318.2`, `gdpShock = 3318.2` (**`gdpDiffPct = 0.000%`**, `infDiff = 0`, `fxDiff = 0`, `supplyDiff = 0`)
    - `JP` ถูกปิดล้อม ➔ คู่ค้า `SG`: `gdpBase = 1989.5`, `gdpShock = 1989.5` (**`gdpDiffPct = 0.000%`**, `infDiff = 0`, `fxDiff = 0`, `supplyDiff = 0`); `AU`: `+0.014%`
    - `TR` ถูกปิดล้อม ➔ คู่ค้า `PK`: `gdpDiffPct = -0.006%`, `infDiff = 0`, `fxDiff = 0`, `supplyDiff = 0`
    - `RU` ถูกปิดล้อม ➔ คู่ค้า `TR`: `+0.012%`, `IR`: `+0.047%` (ส่วน `EG` ที่ลด `-27.7%` พิสูจน์แล้วใน Deep Trace 4 ว่าเกิดจากสงคราม `EG vs GB` ที่ปะทุจากการเลื่อนลำดับ RNG ไม่ใช่การลุกลามทางการค้า/การเงิน)
  - **เจ้าหนี้พันธบัตร (`foreignCreditors`):** ไม่มีเจ้าหนี้รายใดถูกหักมูลค่าสินทรัพย์/ทุนสำรองเมื่อลูกหนี้ถูกลดเครดิตลงสู่ `SD`
- **สาเหตุรากเหง้า (Root Cause):**
  1. `runTradeWarMonthlyCycleV230` คำนวณความเสียหายเฉพาะคู่กรณี `(imp, tgt)` เท่านั้น ไม่มีการส่งผ่าน Supply/Demand Shock ไปยัง `tgt.tradePartners` ตามค่า `getTradeExposureV230(world, partner, tgt)`
  2. `runEconomicSupplyNetworkCycle` (`9564-9572`) คำนวณ `supplyChainHealth` จาก `ironSupply`, `oilSupply`, `blockadedBy`, และ `adminBurden` เท่านั้น **ไม่ได้อ่าน `world.tradeWarV230.measures` หรือสถานะคว่ำบาตรของคู่ค้าเลย**
  3. ไม่มีกลไก Sovereign Default Haircut ที่ส่งผลย้อนกลับไปยังประเทศเจ้าหนี้ใน `debt.foreignCreditors`
- **ผลกระทบต่อห่วงโซ่โดมิโน:** หากเยอรมนี จีน หรือญี่ปุ่นล่มสลายทางเศรษฐกิจ โลกที่เหลือและคู่ค้าหลักในภูมิภาคยังคงเติบโตตามปกติแบบแยกส่วน (Isolated Silos) ไม่เกิดวิกฤตการเงินลูกโซ่ระดับภูมิภาค/โลก (Financial Contagion)
- **แนวทางแก้ไข:**
  1. ใน `runTradeWarMonthlyCycleV230` เมื่อ `tgt` โดนมาตรการระดับ `>= 3` หรือติด `inDebtCrisis` ให้ส่งผ่านแรงกระแทกสัดส่วนตาม `getTradeExposureV230(world, partner, tgt)` ไปยัง `partner.gdpB`, `partner.centralBank.inflationPct`, และ `partner.supplyChainHealthPct`
  2. เมื่อรัฐใดติด `creditRating === 'SD'` ต่อเนื่องหรือผิดนัดชำระหนี้ ให้หัก `fxReservesB` และเพิ่ม `bondYieldPct` ของประเทศเจ้าหนี้ใน `debt.foreignCreditors` ตามสัดส่วนการถือครองจริง

---

### `R2W4-02-05` — ช่องโหว่เสกเงินและกอบกู้หนี้ไร้ต้นทุน 3 จุดใน API ธนาคารกลางและสงครามค่าเงิน
- **ระดับความรุนแรง:** P1
- **ฟังก์ชันและบรรทัดที่เกี่ยวข้อง:**
  - `setCentralBankPolicyV210` (`src/engine.js:13393-13398` สำหรับ `devalue_currency`, `13417-13424` สำหรับ `issue_sovereign_bonds`)
  - `executeCurrencyWarfareOpV210` (`src/engine.js:13510-13523` สำหรับ `debt_bailout_package`)
- **Telemetry ที่วัดได้จริง (Exp 3 บน `AR` ที่เครดิต `SD`, หนี้ `250%` GDP, `yield = 45%`, `fxIdx = 25`):**
  1. **`issue_sovereign_bonds` ใต้สถานะล้มละลาย `SD` (`Exp 3a`):** เรียกออกพันธบัตร `$200B` ➔ ได้ผล `{ ok: true, treasuryB: 2 -> 202, debtPct: 263.5%, yield: 45% }` — **ตลาดการเงินโลกยอมให้ประเทศเครดิต `SD` กู้เงินไม่จำกัด!**
  2. **`devalue_currency` ที่พื้นค่าเงิน `25` (`Exp 3b`):** เรียก `devalue_currency` 10 ครั้งซ้อนขณะที่ `exchangeRateIndex` ชนพื้น `25` แล้ว ➔ `fxIdx: 25 ➔ 25` (ค่าเงินไม่อ่อนลงอีกแม้แต่ 0.1!) แต่ **`gdpB` พุ่งจาก `1480 ➔ 1667.6 (+$187.6B)`** และ **`treasuryB` พุ่งจาก `202 ➔ 328.5 (+$126.5B)`**!
  3. **`debt_bailout_package` ไร้ต้นทุนผู้ให้กู้ (`Exp 3c`):** ให้ `PK` ซึ่งมีคลังเพียง `$5B` (`< $20B`) ปล่อยแพ็กเกจกอบกู้ `$100B` ให้ `AR` ➔ ได้ผล `{ ok: true, lenderTreasBefore: 5, lenderTreasAfter: 5 }` (**ผู้ให้กู้จ่าย `$0`!**) แต่ `AR` ได้คลังเพิ่ม **`+$60B`**, ลบหนี้ **`-$40B`**, และล้างธง **`inDebtCrisis = false`** ทั้งที่ `debtToGdpPct` ยังอยู่ที่ **`231.5%`**!
- **สาเหตุรากเหง้า (Root Cause):**
  - บรรทัด `13417-13424`: ไม่มี guard ตรวจสอบ `debt.creditRating === 'SD'`, `debt.inDebtCrisis`, หรือ `debt.debtToGdpPct > 160`
  - บรรทัด `13394-13397`: ใช้ `clamp(cb.exchangeRateIndex - 8.0, 25, 220)` แต่ไม่ตรวจว่าค่าเงินลดลงจริงหรือไม่ก่อนแจกโบนัส `st.gdpB *= 1.012` และ `st.treasuryB += max(8, gdpB * 0.008)`
  - บรรทัด `13512`: เขียนว่า `if (A.treasuryB >= 20) A.treasuryB = rnd1(A.treasuryB - 20);` แทนที่จะปฏิเสธเมื่อ `A.treasuryB < bailoutB` และบรรทัด `13517` ล้าง `debtB.inDebtCrisis = false` แบบไร้เงื่อนไข
- **แนวทางแก้ไข:**
  1. ห้าม `issue_sovereign_bonds` เมื่อ `creditRating === 'SD'` หรือ `bondYieldPct >= 25` (Market Lockout)
  2. ใน `devalue_currency` ให้ปฏิเสธเมื่อ `exchangeRateIndex <= 30` หรือสเกลโบนัส GDP/Treasury ตามการอ่อนค่าที่เกิดขึ้นจริงและหักลบเมื่อ `inflationPct > 15`
  3. ใน `debt_bailout_package` ให้บังคับตรวจ `A.treasuryB >= bailoutB * 0.5` ก่อนอนุมัติ และหักเงินผู้ให้กู้ตามสัดส่วนจริง ส่วน `inDebtCrisis` ให้คงเป็น `true` ต่อไปจนกว่า `debtToGdpPct < 130` และ `bondYieldPct < 12`

---

### `R2W4-02-06` — ภูมิคุ้มกันการเลือกตั้งภายใต้วิกฤตเศรษฐกิจพังทลาย (Electoral Immunity) และการเปลี่ยนระบอบแบบสุ่มข้าม 4 ระบอบ
- **ระดับความรุนแรง:** P1
- **ฟังก์ชันและบรรทัดที่เกี่ยวข้อง:**
  - `computePartyRawSupportForElectionV260` (`src/engine.js:33051-33133`, โดยเฉพาะบรรทัด `33099-33106` และ `33126`)
  - `runLegislationAndPolicyCycleV230` (`src/engine.js:20600-20608`)
  - `triggerRegimeChangeStruggleV230` (`src/engine.js:20480-20540` และ v2.6.0 wrapper `36831-36874`)
- **Telemetry ที่วัดได้จริง (Exp 4 & Deep Trace 2 & 4):**
  - **การเลือกตั้งภายใต้เศรษฐกิจพังพินาศ (`GDP -40%`, เงินเฟ้อ `48%`, หนี้ `210% SD`, ค่าเงิน `fxIdx = 20`, โดน 3× Level-5 Embargo, `approval = 15`, `stability = 20`):**
    - **`DE` (`Democracy`):** พรรครัฐบาลเดิม `PTY_134` **ยังชนะเลือกตั้ง!** คะแนนลดจาก `46.95%` (253 ที่นั่ง) เหลือ `43.67%` (238 ที่นั่ง) — **หดลงเพียง `-3.28%`!**
    - **`JP` (`Constitutional_Monarchy`):** พรรครัฐบาลเดิม `PTY_20` **ยังชนะเลือกตั้ง!** คะแนนลดจาก `52.90%` (277 ที่นั่ง) เหลือ `49.65%` (262 ที่นั่ง) — **หดลงเพียง `-3.25%`!**
    - **`FR` (`Democracy`):** พรรครัฐบาลเดิม `PTY_127` **ยังชนะเลือกตั้ง!** คะแนนลดจาก `70.86%` (374 ที่นั่ง) เหลือ `67.82%` (359 ที่นั่ง) — **หดลงเพียง `-3.04%`!**
  - **การเปลี่ยนระบอบแบบไร้เหตุปัจจัยทางเศรษฐกิจ (`Exp 1` บน `RU`):**
    - จากทั้ง 4 ระบอบ มีเพียง `RU` ที่เกิด `regimeShifts = 2` (Day 212: `Authoritarian ➔ Democracy`, Day 332: `Democracy ➔ Oligarchy`) โดยทั้ง 2 ครั้ง **ไม่ได้เกิดจากการประท้วงหรือรัฐประหาร** แต่เกิดจากลอตเตอรี่ 15% ใน `runLegislationAndPolicyCycleV230:20601` และระบบสุ่ม **`AT` (ออสเตรีย)** มาเป็น "มหาอำนาจผู้หนุนหลังการเปลี่ยนระบอบในรัสเซีย" เพียงเพราะ `AT.gdpB > 1500`!
- **สาเหตุรากเหง้า (Root Cause):**
  1. `computePartyRawSupportForElectionV260` (`33117-33131`) **ไม่ได้อ่าน** `gdpB`, `inflationPct`, `exchangeRateIndex`, `debtToGdpPct`, `inDebtCrisis`, หรือ `sanctionPainV230` เลยแม้แต่ตัวเดียว และให้น้ำหนัก `incumbencyEffect` เพียง `0.05 * ((approval - 50) * 0.35)` = สูงสุดแค่ `±0.875` คะแนนจากฐานคะแนนรวม ~40–60 (คิดเป็นไม่ถึง 2% ของสมการเลือกตั้ง) ส่งผลให้ระบอบ `Democracy` และ `Constitutional_Monarchy` ไม่สามารถลงโทษรัฐบาลที่ทำเศรษฐกิจพังผ่านคูหาเลือกตั้งได้
  2. `runLegislationAndPolicyCycleV230` (`20601-20608`) ใช้เงื่อนไขหยาบ `(s.stability || 70) < 62 || (s.gdpB || 200) < 800` และเลือกสปอนเซอร์จาก `s.gdpB > 1500` ทำให้รัฐเล็กที่เศรษฐกิจดีมีโอกาสเปลี่ยนระบอบเท่ากับรัฐล้มละลาย และเกิดความไม่สมจริงทางภูมิรัฐศาสตร์ (ออสเตรียเปลี่ยนระบอบรัสเซีย 2 รอบใน 4 เดือน)
- **แนวทางแก้ไข:**
  1. เพิ่มตัวแปร **Economic Misery Penalty** ใน `computePartyRawSupportForElectionV260` สำหรับพรรครัฐบาล (`RULING`/`COALITION_PARTNER`) และบวกคะแนนให้ฝ่ายค้าน (`OPPOSITION`) ตามเงินเฟ้อ (`> 6%`), `inDebtCrisis`, การอ่อนค่าของ `exchangeRateIndex`, และ `sanctionPainV230` พร้อมเพิ่มน้ำหนัก `incumbencyEffect` จาก `0.05` เป็น `0.25–0.35`
  2. ผูก `triggerRegimeChangeStruggleV230` ใน `runLegislationAndPolicyCycleV230` เข้ากับวิกฤตจริง (`inDebtCrisis || pp.economicPressure > 65 || stability < 40`) และจำกัด `superpowers` ให้ตรวจ `militaryPower` + `relations < 45` แทนการตรวจแค่ `gdpB > 1500`

---

### `R2W4-02-07` — คอขวดธนาคารกลาง AI ระดับโลก (Global 1-State/Month Bottleneck) และนโยบายการเงินส่วนใหญ่เป็น Dead Code สำหรับ AI
- **ระดับความรุนแรง:** P2
- **ฟังก์ชันและบรรทัดที่เกี่ยวข้อง:**
  - `runGlobalFinanceAndCurrencyCycleV210` (`src/engine.js:13574-13585`)
  - `setCentralBankPolicyV210` (`src/engine.js:13354-13444`)
- **Telemetry ที่วัดได้จริง (Deep Test 3 — 10 ประเทศเงินเฟ้อ `25%` ดอกเบี้ย `5%` พร้อมกันตลอด 365 วัน):**
  - ผลลัพธ์หลังครบ 1 ปีเต็ม:
    - `NG`, `ZA`, `ID`: **ขึ้นดอกเบี้ย 0 ครั้ง** (ดอกเบี้ยค้างที่ `5.0%`, เงินเฟ้อค้างที่ `24.4%–25.0%`)
    - `TR`, `PK`, `BR`: **ขึ้นดอกเบี้ยแค่ 1 ครั้ง** (`5.0% ➔ 5.5%`, เงินเฟ้อค้างที่ `24.6%`)
    - `AR` (3 ครั้ง), `EG` (5 ครั้ง), `PH` (2 ครั้ง), `VN` (7 ครั้ง) ได้รับการขยับเพิ่มเติมเฉพาะเพราะบังเอิญติดเงื่อนไขสงครามการค้าใน `runTradeWarMonthlyCycleV230:18620-18627`
- **สาเหตุรากเหง้า (Root Cause):**
  - บรรทัด `13575-13578`:
    ```js
    const highInfStates = states.filter((s) => s.centralBank && s.centralBank.inflationPct > 7.5 && s.centralBank.interestRatePct < s.centralBank.inflationPct);
    if (highInfStates.length > 0 && r.chance(0.45)) {
      const st = r.pick(highInfStates);
      setCentralBankPolicyV210(world, st.id, 'hike_rate', 0.50);
    }
    ```
    แทนที่จะให้ธนาคารกลางของแต่ละรัฐตัดสินใจอย่างอิสระทุกเดือน (Per-State Autonomy) โค้ดกลับสุ่มหยิบ **เพียง 1 รัฐจากทั้งโลก 60 รัฐ** ด้วยโอกาสเพียง `45%` (เฉลี่ย ~5.4 ครั้ง/ปีทั่วโลก!)
  - ยิ่งไปกว่านั้น `setCentralBankPolicyV210` มีนโยบายทั้งหมด 7 แบบ (`hike_rate`, `cut_rate`, `defend_currency`, `devalue_currency`, `impose_capital_controls`, `shift_reserves_to_gold_brics`, `issue_sovereign_bonds`) แต่ในโหมด Pure Observer (`aiSandbox = true`) AI เรียกใช้จริงแค่ `hike_rate` และ `defend_currency` ส่วนอีก **5 นโยบายไม่เคยถูก AI เรียกใช้เลย** (เช่น รัฐที่โดนอายัด FX ไม่เคยเรียก `shift_reserves_to_gold_brics` หรือ `impose_capital_controls` เอง, รัฐที่เงินเฟ้อต่ำและเศรษฐกิจถดถอยไม่เคยเรียก `cut_rate`)
- **แนวทางแก้ไข:**
  1. เปลี่ยนลูป AI ใน `runGlobalFinanceAndCurrencyCycleV210` เป็นการประเมินรายรัฐ (Per-State) ที่มี cooldown 30–60 วันต่อรัฐ
  2. ผูกนโยบายอีก 5 แบบเข้ากับบริบทจริงของ AI: `impose_capital_controls` เมื่อ `underSpeculativeAttackBy.length > 0 && fxReservesB < 25`, `shift_reserves_to_gold_brics` เมื่อ `fxFrozenBy.length > 0`, และ `cut_rate` เมื่อ `inflationPct < 3.0 && interestRatePct > 4.0`

---

## 4. ลำดับความสำคัญการแก้ไขเสริมจาก Wave 4 (Pass-2 Remediation Priority)

1. **เร่งด่วนที่สุด (P0):**
   - ปิดช่องโหว่เสกทุนสำรอง FX ใน `dump_bonds` (`R2W4-02-01`) โดยลบ fallback พันธบัตรลม `$35B` และไม่บวก `heldB * 0.85` ซ้ำเข้า `fxReservesB`
   - ยุบรวมการอัปเดตบริษัทจาก `runEconomicSupplyNetworkCycle` เข้า `runMonthlyEntrepreneurAndLifecycleV270`, ลบพื้นทุน `$5B`, ตัดรายได้ส่งออกใต้ Full Embargo, และให้ `bankruptCompanyV270` หัก GDP จริง (`R2W4-02-02`)
2. **สำคัญมาก (P1):**
   - เปิดการย้ายฐานบริษัท (`relocateCompanyV270`) และ Capital Flight สำหรับทุกระบบการปกครองพร้อมหัก GDP/FX ต้นทาง (`R2W4-02-03`)
   - เชื่อมการลุกลามทางการค้าและเจ้าหนี้พันธบัตรผ่าน `tradePartners`, `getTradeExposureV230`, `supplyChainHealthPct`, และ `foreignCreditors` (`R2W4-02-04`)
   - ปิด 3 ช่องโหว่เสกเงิน (`issue_sovereign_bonds` ใต้ `SD`, `devalue_currency` ที่พื้น `25`, `debt_bailout_package` จ่าย `$0`) (`R2W4-02-05`)
   - เพิ่ม Economic Misery Penalty ใน `computePartyRawSupportForElectionV260` และผูก `triggerRegimeChangeStruggleV230` กับวิกฤตจริง (`R2W4-02-06`)
3. **ปรับปรุงเพิ่มเติม (P2):**
   - ปลดล็อกคอขวดธนาคารกลาง AI จาก 1 รัฐ/เดือน เป็น Per-State Autonomy และเปิดใช้ทั้ง 7 นโยบายการเงิน (`R2W4-02-07`)
