# รายงานตรวจสอบระบบเศรษฐกิจ ห่วงโซ่อุปทาน งบประมาณ และกลไก Anti-Snowball (Auditor W1-03)
**โปรเจกต์:** World 2026 v2.7.1 | **วันที่ตรวจสอบ:** 2026-12-10 (Static Audit + Node.js 1-yr & 5-yr Telemetry Probe)

## สรุปภาพรวมความรุนแรง
- **P0 (วิกฤต):** 2 (`W1-03-01`, `W1-03-02`)
- **P1 (สูง):** 4 (`W1-03-03`, `W1-03-04`, `W1-03-05`, `W1-03-06`)
- **P2 (ปานกลาง):** 3 (`W1-03-07`, `W1-03-08`, `W1-03-09`)

## รายละเอียดข้อค้นพบ (Verified Findings)

### `W1-03-01` — ลูปเติบโตบริษัทซ้อนกัน 2 ระบบ + Floor Teleport `$5B` ทำให้ Startup พองทะลุ `$460B` (ใหญ่กว่า NVIDIA 3.3 เท่า) ภายใน 5 ปี
- **Severity:** `P0` | **Category:** Runaway Exponential Growth / Dual-Engine Collision
- **Location:** `src/engine.js:9581-9617` (`runEconomicSupplyNetworkCycle`), `39126-39191` (`stepCompanyLifecycleV270`), `12072-12075`, `38543`
- **Evidence & Root Cause:** (1) `runEconomicSupplyNetworkCycle` (`9610`) บังคับ `Math.max(5, co.capitalB + growth)` ดีด Startup `$0.2B–$3B` ขึ้น `$5B` ในเดือนแรก; (2) `stepCompanyLifecycleV270` (`39150`) โตทบต้นได้ถึง `+14%/เดือน` แรงกว่าตัวเบรก Anti-Snowball (`-4%/45วัน`); (3) ผลเทสต์ 5 ปี: `COMP_V270_JP_5` พุ่ง `$466.1B`, `COMP_V270_KZ_83` พุ่ง `$462.1B` แซง `COMP_US_NVIDIA` (`$140B`) 3.3 เท่า; (4) ทั้ง 2 ฟังก์ชันเขียนทับ `exportRevenueB` ขัดแย้งกัน และ `9605` เสก `spareParts += 120` จากบริษัททุกประเภทแม้เป็นบริษัทการเงิน/ไซเบอร์
- **Domino Impact:** Startup ใหม่ปั๊มเงินส่งออกหลอกเข้าคลัง (`+$2.6B/เดือน` ต่อบริษัทเดียว) และทำลายระบบ Stage (`STARTUP→IPO`) ของ v2.7.0
- **Recommended Fix:** ให้ `stepCompanyLifecycleV270` เป็น Single Source of Truth สำหรับ `capitalB`/`exportRevenueB`, ลด floor จาก `5` เป็น `0.05`, ลดเพดาน `netGrowthRate` เหลือ `[-0.04, +0.025]/เดือน`, ผูกเพดานทุนกับ `st.gdpB` และจำกัดการเติม `spareParts` เฉพาะบริษัทสาย defense/industrial

### `W1-03-02` — พายุการจ่ายเงินแบบคงที่ (`-$8B`/เมือง) ดูดคลังไทยหาย `-$208B` และจีน `-$184B` ในวันแรก + ต้นทุนคงที่ทำลายสมดุลประเทศเล็ก
- **Severity:** `P0` | **Category:** Economic Collapse Spiral / Flat Additive Costs
- **Location:** `src/engine.js:2444-2464` (`executeArbiterAction`), `2784-2801` (`stepDay`), `20188-20390` (`enactBillV230`/`enactExecutivePolicyV230`)
- **Evidence & Root Cause:** ใน Tick 1–5 (`world.tick > 5` ยังไม่กระจายโหลด) ผู้ว่าฯ เมืองทุกคนรันพร้อมกันและหัก `state.treasuryB -= 8` แบบคงที่ต่อเมือง: ไทย (26 เมือง) ร่วง `$310B → $102B` (`-$208B` เท่ากับภาษี 11.5 ปี!) ในวันแรกและติดก้นคลัง `$17B–$18B` ตลอด 5 ปี; จีนร่วง `-$184B` ในวันแรก; ส่วนกฎหมาย/นโยบายให้เงินก้อนคงที่ `+$26B/+$28B` ทำให้รัฐเล็กได้เงินเท่าภาษี 11–12 ปีจากนโยบายเดียว
- **Domino Impact:** ประเทศที่มีเมืองเยอะล้มละลายตั้งแต่วันแรก กระตุ้น NPC satisfaction ตกต่ำและรัฐประหารเร็วเกินจริง
- **Recommended Fix:** เปลี่ยนต้นทุนและผลตอบแทนของทุก Action/กฎหมาย/นโยบายให้เป็นสัดส่วนต่อ GDP หรือ Treasury พร้อม clamp และใส่ staggered cooldown ตั้งแต่ Tick 1

### `W1-03-03` — เกณฑ์ Anti-Snowball นับจำนวนเมืองคงที่ (`>12` และ `>=18`) ลงโทษไทยเป็น "จักรวรรดิรุกราน" ตั้งแต่ Tick 1 ขณะที่ 55/60 ประเทศติดพื้นเดียวกันหมด
- **Severity:** `P1` | **Category:** Anti-Snowball Design Bug / Dead Floor
- **Location:** `src/engine.js:9527-9530`, `12093-12108`
- **Evidence & Root Cause:** ไทยมี 26 เมืองตั้งต้น จึงโดน `excessCities = 14` (`adminBurden 24.9` แย่กว่าสหรัฐฯ/จีน) และโดน `myCitiesCount >= 18` ใน `runNaturalAntiSnowballCycle` เพิ่ม `borderTension += 4`, ลด `trust -= 3` กับเพื่อนบ้านทุก 45 วันตั้งแต่ Tick 1 ทั้งที่ไม่ได้ยึดเมืองใครเลย ส่วน 55/60 ประเทศติดพื้นเดียวกันหมด
- **Domino Impact:** ไทยถูกเพื่อนบ้านเกลียดและตึงเครียดชายแดนอัตโนมัติเพราะความละเอียดแผนที่
- **Recommended Fix:** เก็บ `st.initialCityCount` ตอนสร้างโลกแล้วนับเฉพาะเมืองที่ยึดมาเพิ่ม (`conqueredCities` หรือ `myCities.length - initialCityCount`)

### `W1-03-04` — `budgetAllocation` รวมกันเกิน `1.0` (`1.022`) + หมวด `logistics` ไร้ผล + เงื่อนไขวิกฤต `military > 0.45` เป็น Dead Branch
- **Severity:** `P1` | **Category:** Budget Invariant Violation / Dead Parameter
- **Location:** `src/engine.js:11044-11047`, `33945-33966`, `7308`, `7334`
- **Evidence & Root Cause:** (1) บรรทัด `11047` นายพลล็อบบี้เพิ่ม `military +0.02` โดยไม่ renormalize ทำให้ `CZ/RO/KZ` รวมได้ `1.022`; (2) `budgetAllocation.logistics` มี 0 reads ทั้งไฟล์; (3) `military > 0.45` (`7308, 7334`) เข้าไม่ถึงเพราะเพดาน clamp คือ `0.45`
- **Domino Impact:** นโยบายงบโลจิสติกส์ของพรรครัฐบาลไร้ผลจริง และสัดส่วนงบเกิน 100%
- **Recommended Fix:** สร้าง `normalizeBudgetAllocation(b)` เรียกทุกครั้งที่แก้ค่า, ผูก `budgetAllocation.logistics` เข้ากับ `mr.logisticsCapacity`/`routeEff`, ผูก `education` เข้ากับ `educationIndex`, และปรับเกณฑ์วิกฤตเป็น `>= 0.40`

### `W1-03-05` — ระบบเศรษฐกิจมหภาคแยกขาดจากกัน: `inflationPct`, `taxRate`, `supplyChainHealthPct`, `adminBurden` และ `annualDebtServiceB` ไม่กระทบ GDP หรือรายจ่ายคลัง
- **Severity:** `P1` | **Category:** Disconnected Macroeconomic Feedback
- **Location:** `src/engine.js:7690-7703` (`runEconomyCycle`), `9565-9572`, `13336`, `13427`, `13563`
- **Evidence & Root Cause:** `runEconomyCycle` ไม่นำเงินเฟ้อ ภาษี `supplyChainHealthPct` หรือ `adminBurden` มาคำนวณ (ประเทศเงินเฟ้อ 43% ยังโตปกติ) และ `annualDebtServiceB` ไม่เคยถูกหักรายเดือนจาก `st.treasuryB` (ญี่ปุ่นหนี้ 333.9% GDP จ่ายดอกเบี้ย `$0`)
- **Domino Impact:** ประเทศปล่อยเงินเฟ้อหรือหนี้ทะลุเพดานได้โดยไม่ถดถอยหรือขาดสภาพคล่อง
- **Recommended Fix:** เพิ่มตัวแปรหน่วงจากเงินเฟ้อ/ภาษี/`supplyChainHealthPct`/`adminBurden` ใน `runEconomyCycle` และหักดอกเบี้ยหนี้สาธารณะรายเดือนจาก `st.treasuryB`

### `W1-03-06` — ค่าปฏิกรรมสงครามถูกหักซ้ำ 2 ระบบต่อเดือน และเสกเงินฟรีเมื่อคลังผู้จ่ายชนพื้น `$5B`
- **Severity:** `P1` | **Category:** Double-Charging / Money Creation Bug
- **Location:** `src/engine.js:17425-17446`, `17996-18013`, `7038-7048`
- **Evidence & Root Cause:** `REPARATIONS` ถูกใส่ทั้ง `tr.obligations` และ `world.reparations` ทำให้หักซ้ำ 2 รอบ/เดือน และที่ `18008-18009` เมื่อ `payer.treasuryB` ติดพื้น `$5B` ผู้จ่ายเสีย `$0` แต่ผู้รับยังได้ `+transferB` เต็ม
- **Domino Impact:** ผู้แพ้ถูกสูบคลัง 2 เท่า และเสกเงินจากอากาศเมื่อคลังชนพื้น
- **Recommended Fix:** หักในระบบเดียว และคำนวณ `actualTransfer = Math.max(0, Math.min(transferB, payer.treasuryB - 5))` ก่อนโอน

### `W1-03-07` — `POL_FOREIGN_DEBT_FOR_PORT_SWAP` ถูกเขียนทับทันทีในเดือนถัดไป + ชื่อฟิลด์พลังงานไม่ตรงกัน (`oil` vs `oilGas` vs `gas`)
- **Severity:** `P2` | **Category:** Overwritten State Mutation / Schema Mismatch
- **Location:** `src/engine.js:20391-20396`, `13562`, `20242`, `4033-4041`, `37779`
- **Evidence & Root Cause:** (1) ลดเฉพาะ `debtToGdpPct -= 8` ไม่ลด `totalDebtB` ทำให้ `L13562` คำนวณทับกลับเดิมทันที; (2) `L20242` เขียน `oilGas` ขณะที่ schema ใช้ `oil` และ `L37779` อ่าน `(sr.oil + sr.gas)/2` โดย `sr.gas === undefined` เสมอ
- **Domino Impact:** นโยบายลดหนี้แลกท่าเรือไร้ผล และคะแนนพลังงานของรัฐส่งออกน้ำมันถูกดึงเฉลี่ยลงด้วย `50`
- **Recommended Fix:** ลด `totalDebtB` จริงใน `POL_FOREIGN_DEBT_FOR_PORT_SWAP` และปรับชื่อฟิลด์พลังงานให้ใช้ `oil` สม่ำเสมอทั้งไฟล์
