# รายงานการตรวจสอบระบบ (Audit Report) — W1-07: Autonomous Logistics, Stockpiles & Arms Convoys
**โปรเจกต์:** World 2026 v2.7.1 | **วันที่ตรวจสอบ:** 2026-12-10 (Read-Only Audit)
**สรุปข้อค้นพบที่ยืนยันแล้ว:** 12 รายการ (**P0:** 3 | **P1:** 5 | **P2:** 4)

## รายละเอียดข้อค้นพบ (Verified Findings)

### `W1-07-01` — ระบบลงโทษขาดเสบียงหน่วยรบ (`recalculateUnitCombatPowerV200`) ถูกตัดขาดจากคลังจริง + บั๊กลดค่าสะสมถาวร
- **Severity:** `P0` | **Category:** Supply Shortage / Dead System
- **Location:** `src/engine.js:11486-11488`, `11541-11578`
- **Evidence & Root Cause:** `u.supply/ammunition/fuel` ถูกตั้งค่าเริ่มต้น `88` และไม่มีโค้ดส่วนใดอัปเดตตามคลังค่ายจริง; `u.combatPower` ไม่ถูกใช้ในการรบจริง; และเมื่อ `supAvg < 55` หัก `readiness/mobility/morale` สะสมทุกครั้งที่เรียกโดยไม่ฟื้นคืน
- **Domino Impact:** การตัดสายส่งกำลังไม่มีผลต่อกองพลในสมรภูมิจริง และหน่วยที่ถูกแก้ค่าเสบียงต่ำจะพิการถาวร
- **Recommended Fix:** ซิงก์เสบียงหน่วยจากค่ายต้นสังกัดทุกวัน, แยกการลด/ฟื้นค่าฐานออกจาก `recalculateUnitCombatPowerV200`, และผูก `u.combatPower` เข้ากับระบบรบจริง

### `W1-07-02` — ขายอาวุธให้ศัตรูที่ทำสงครามอยู่ได้ + เสกอาวุธและเสบียงจากอากาศไม่หักจากผู้ขาย
- **Severity:** `P0` | **Category:** Arms Deal Logic / Conservation of Mass
- **Location:** `src/engine.js:4099-4157` (`executeInternationalArmsDeal`)
- **Evidence & Root Cause:** ไม่ตรวจสถานะ `War`/`Hostile`/`sanctionedBy`/`seller.isExiled`/`blockadedBy` และเสก `fuel/ammo/equipment` ใหม่ทั้งหมดโดยไม่หักจากคลังหรือกำลังการผลิตของผู้ขาย
- **Domino Impact:** คู่สงครามขายอาวุธให้ศัตรูตัวเองได้ และรัฐลี้ภัยปั๊มเงิน+เสกอาวุธเข้าโลกไม่จำกัด
- **Recommended Fix:** กรองผู้ขายที่เป็นศัตรู/คว่ำบาตร/ลี้ภัย/ถูกปิดล้อม และหักสต็อกหรือผูกโควตา/ต้นทุนการผลิตฝั่งผู้ขายจริง

### `W1-07-03` — ขบวนขนส่งไม่ตรวจเจ้าของปลายทางเมื่อถึงที่หมาย (ส่งอาวุธให้ศัตรูที่เพิ่งยึดเมือง) และทำของหายถาวรเมื่อเป้าหมายถูกลบ
- **Severity:** `P0` | **Category:** Convoy Ownership / Vanishing Cargo
- **Location:** `src/engine.js:1952-1998` (`updateActiveConvoys`)
- **Evidence & Root Cause:** เมื่อ `cv.progress >= 1` ไม่ตรวจ `targetNode.stateId === cv.stateId` และถ้า `targetNode` ถูกลบระหว่างทางจะ `splice` ขบวนทิ้งทำของหายฟรี
- **Domino Impact:** ขบวนอาวุธมูลค่า `$48B` วิ่งไปมอบให้ศัตรูที่เพิ่งยึดเมือง/ค่าย
- **Recommended Fix:** ตรวจ ownership ก่อนส่งมอบ หากเปลี่ยนมือหรือถูกลบให้เปลี่ยนเส้นทางไปฐานมิตรใกล้สุดหรือตีกลับต้นทาง

### `W1-07-04` — `ARMS_EXPORT_PACKAGES` ไม่มี `DE`/`FR` (ค้าง `EU`) ทำให้เยอรมนี/ฝรั่งเศสขาย F-35A สหรัฐฯ, `KR` ขายอาวุธสหรัฐฯ, `offer_weapons` โอนเงินผิดประเทศ
- **Severity:** `P1` | **Category:** Arms Deal Catalog Mismatch
- **Location:** `src/engine.js:4021-4027`, `4109-4121`, `11859-11864`
- **Evidence & Root Cause:** `DE`/`FR` fallback ไป `ARMS_EXPORT_PACKAGES.US`; `KR` ใส่ M1A2/Bradley/CAESAR ทั้งที่มี `K2_BlackPanther`/`K9_Thunder` ใน catalog; `offer_weapons` แอบเปลี่ยน `chosenSellerId` เมื่อไม่มีคีย์ในตาราง
- **Recommended Fix:** เพิ่มแพ็กเกจ `DE`/`FR`, แก้ `KR` ใช้ K2/K9 และสร้างแพ็กเกจไดนามิกเมื่อระบุผู้ขายเจาะจง

### `W1-07-05` — หักเงิน `buyer.treasuryB` และโอนให้ `seller` ก่อนตรวจว่ามีฐานปลายทาง (`toNode`)
- **Severity:** `P1` | **Category:** Conservation of Money
- **Location:** `src/engine.js:4127-4137`
- **Evidence & Root Cause:** หัก/โอนเงินที่ `4127-4128` ก่อนเช็ก `if (!toNode) return { ok: false }` ที่ `4137`
- **Recommended Fix:** ย้ายการตรวจ `toNode` และ `!buyer.isExiled` ไปไว้ก่อนหักเงิน

### `W1-07-06` — เรือ `naval_oiler` ปั๊มน้ำมันเพิ่ม +50% จากอากาศ (`aviationFuel` 100% + `fleetFuel` 50%) และไร้เพดานคลัง
- **Severity:** `P1` | **Category:** Conservation of Mass (Duplication)
- **Location:** `src/engine.js:1847-1888`, `1968-1978`
- **Recommended Fix:** แบ่ง `cv.cargo.fuel` เป็น 70% aviationFuel + 30% fleetFuel (รวม 100%) และตรวจ max capacity ปลายทาง

### `W1-07-07` — `executeLogisticsInterdiction` กลับช่วย "เติม" น้ำมัน/กระสุนให้ฐานที่ขาดแคลนขึ้นเป็น 150
- **Severity:** `P1` | **Category:** Logistics Interdiction Logic Inversion
- **Location:** `src/engine.js:9731-9757`
- **Evidence & Root Cause:** `Math.max(150, Math.round(cp.supplies.fuel * 0.88))` และ `Math.max(3, daysOfSupply - 4)` เพิ่มค่าให้ฐานที่มีเสบียงต่ำกว่า 150; ไม่ตรวจ self-target และ `naval_blockade` ไม่อัปเดต `blockadedBy`
- **Recommended Fix:** ใช้ `Math.min(cp.supplies.fuel, ...)` เพื่อไม่ให้เพิ่มค่า และซิงก์ `blockadedBy` พร้อม guard กันยิงตัวเอง

### `W1-07-08` — `logisticsInterdictionPct` และ `militaryReadiness` ไม่มีผลต่อพลังรบจริง + เมืองหลังบ้านล้นคลังบดบังฐานแนวหน้าที่เสบียงหมด
- **Severity:** `P1` | **Category:** Combat / Readiness Disconnect
- **Location:** `src/engine.js:3666-3692`, `9690-9727`
- **Recommended Fix:** นำ `logisticsInterdictionPct` และความพร้อมรบของค่ายแนวหน้าไปถ่วงน้ำหนักใน `calculateStateCombatPotential`

### `W1-07-09..12` — รายการระดับ P2 เพิ่มเติม
- **W1-07-09 (`L9690-9698`):** สายส่งเมือง-ค่ายเสกเชื้อเพลิง/กระสุนให้ค่ายฟรีโดยไม่หักจากคลังเมือง
- **W1-07-10 (`L4132-4157, 1725-1763`):** สัญญาซื้ออาวุธส่งเครื่องบินรบไปลง `permanent_camp` แล้วติดค้างตลอดกาลเพราะระบบย้ายเครื่องบินตรวจเฉพาะเมือง
- **W1-07-11 (`L2824-2866`):** `injectMegaStockpileIntoNode` แอบตัดยอดเชื้อเพลิง/กระสุนในค่ายอื่นทั้งหมดของรัฐโดยไม่แจ้งผู้ใช้
- **W1-07-12 (`L1674-1764, 1916-1965`):** เกณฑ์ย้ายรถถังนับแยกตามรุ่น (Per-Model), ไม่เช็ก `airDefense`, วาร์ปเครื่องบินล้นความจุฐานบิน และเสี่ยง `NaN` ทำขบวนค้างตลอดกาล
