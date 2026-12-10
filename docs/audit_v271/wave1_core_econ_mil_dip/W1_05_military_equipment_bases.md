# รายงานการตรวจสอบเชิงลึก (Audit Report) — W1-05
**ขอบเขต:** Military Hierarchy, Equipment Catalog, Bases & Readiness (`World 2026 v2.7.1`)
**วันที่ตรวจสอบ:** 2026-12-10 (Static Audit + Node.js 0–60 tick live probe)

## สรุปภาพรวมผลการตรวจ
- **P0 (Critical):** 2 (`W1-05-01`, `W1-05-02`) | **P1 (High):** 3 (`W1-05-03`–`05`) | **P2 (Medium):** 3 (`W1-05-06`–`08`) | **P3 (Low):** 1 (`W1-05-09`)
- **Verified Clean:** 77 โมเดลยุทโธปกรณ์มี 0 broken IDs; 121 ฐานทัพมี 0 duplicate IDs; Tick-0 หน่วยรบ 242 หน่วยมี reference ครบ (ก่อนโดนเขียนทับใน `W1-05-01`)

## รายละเอียดข้อค้นพบ (Verified Findings)

### `W1-05-01` — `ensureWorldEntityGraph()` เขียนทับ `world.armies` และ `world.militaryUnits` ทิ้งกลางเกม ทำให้ฟิลด์ Warfare 2.0 ทั้ง 15 ฟิลด์เป็น `undefined` / `NaN`
- **Severity:** `P0` | **Category:** Unit Hierarchy & State Integrity
- **Location:** `src/engine.js:4658-4765` (`ensureWorldEntityGraph`), `5181`, `11461-11498` (`ensureMilitaryWarfareV200`)
- **Evidence & Root Cause:** `ensureWorldEntityGraph` สร้าง `world.armies`/`world.militaryUnits` ทับใหม่เมื่อเปลี่ยน tick โดยไม่ preserve ฟิลด์เดิม ขณะที่ `ensureDeepMilitaryGraphV150` มี guard 60 tick และ `ensureMilitaryWarfareV200` ไม่เคยถูกรันใน `stepDay()` — **ผลเทสต์จริง: ที่ tick 22 ทั้ง 242/242 หน่วยรบมี `readiness/personnel/morale/supply/combatPower === undefined` (`NaN`)**
- **Domino Impact:** ระบบคำนวณการรบ, Unit/Army Dossier และสถิติกำลังรบพังเป็น `NaN` ตั้งแต่เดือนแรก
- **Recommended Fix:** เปลี่ยน `ensureWorldEntityGraph()` เป็น idempotent merge (preserve ฟิลด์เดิม) และเติมฟิลด์ Warfare 2.0 ให้หน่วยที่สร้างใหม่ทันที

### `W1-05-02` — ระบบลงโทษฐานทัพเกินความจุ (`overCapacityPenalty`) ไม่ทำงานใน `stepDay()`, กด `readiness` ทบต้นไม่ฟื้นตัว และหน่วย `cp.capacity` ขัดแย้งกัน
- **Severity:** `P0` | **Category:** Base Capacity Enforcement
- **Location:** `src/engine.js:5223`, `9672-9688`, `11500-11533`
- **Evidence & Root Cause:** (1) `overCapacityPenalty` อยู่ใน `ensureMilitaryWarfareV200` ซึ่งไม่ถูกรันใน `stepDay()`; (2) หากถูกเรียกซ้ำจะหัก `cp.readiness` ทบต้นทุกครั้งและไม่ฟื้นคืนเมื่อความจุปกติ; (3) บรรทัด `5223` ตั้ง `cp.capacity` (กำลังพล 18k/45k) ไปก่อน ทำให้ 67 ฐานทัพอากาศ/เรือขัดแย้งกับ `aircraftCapacity` (96) / `berthCapacity` (28)
- **Domino Impact:** อัดกำลังพล/เครื่องบินล้นฐานได้ไม่จำกัดโดยไร้บทลงโทษ หรือโดนหัก readiness ถาวรตอนโหลดเซฟ
- **Recommended Fix:** ย้ายการตรวจ capacity เข้า `runMilitaryReadinessAndBaseLogisticsCycle()` แบบ stateless + ฟื้นฟูเมื่อปกติ และแยก `troopCapacity` ออกจาก `aircraftCapacity`/`berthCapacity`

### `W1-05-03` — 40 ฐานทัพถูกนับซ้ำใน 2 กองทัพ (กำลังพลเฟ้อ +38%), 34 กองทัพไร้หน่วยรบ และฐานทัพเรือถูกจัดเป็นกองพลยานเกราะบก
- **Severity:** `P1` | **Category:** Military Hierarchy & Manpower Math
- **Location:** `src/engine.js:4680-4765`, `5250-5270`
- **Evidence & Root Cause:** Fallback `stateCamps.map(c => c.id)` ใส่ 40 ฐานซ้ำในทั้ง `ARMY_*_1` และ `ARMY_*_2` (`sumArmyTroops = 2,639,400` vs `sumCampTroops = 1,912,400`, เฟ้อ `+38%`); 34 กองทัพมี `unitIds = []`; `naval_base` ถูกจัดเป็น `landCamps` มีกองพลรถถัง
- **Domino Impact:** กำลังรบและยุทธปัจจัยระดับกองทัพนับเบิ้ลในรัฐที่ไม่มีฐานบิน
- **Recommended Fix:** Partition 1 ฐานต่อ 1 กองทัพ, จัด `naval_base` เข้า `ARMY_*_2` พร้อมหน่วยนาวิกโยธิน/เรือ

### `W1-05-04` — ข้อมูลกองทัพเรือและเรือรบของ `EU` ที่ถูกลบไปแล้วใน v2.1.0 ยังหลงเหลือเป็น Orphaned Entities
- **Severity:** `P1` | **Category:** Unit Hierarchy Inconsistency
- **Location:** `src/engine.js:13050-13067`, `5336-5495`
- **Evidence & Root Cause:** `delete world.navies.NAVY_EU` ลบผิดคีย์ (คีย์จริงคือ `'EU'`) ทำให้ `world.navies` มี 61 รายการ และเหลือเรือกำพร้า 6 ลำที่ `stateId: 'EU'`
- **Domino Impact:** หน้ากองเรือแสดงกองเรือผีของ `EU` และเสี่ยง `undefined` เมื่อ lookup `world.states[ship.stateId]`
- **Recommended Fix:** แก้เป็น `delete world.navies.EU;` และโอน/ลบเรือ `stateId === 'EU'`

### `W1-05-05` — `recalculateUnitCombatPowerV200()` กดค่า `readiness`/`mobility`/`morale` ทบต้นไม่ฟื้นตัว และให้โบนัส `×1.08` แก่หน่วยที่ไม่มี ผบ.
- **Severity:** `P1` | **Category:** Unit Readiness & Combat Power Math
- **Location:** `src/engine.js:11541-11578`
- **Evidence & Root Cause:** เมื่อ `supAvg < 55` หักค่าฐานทบต้นไม่ฟื้นคืน และเมื่อ `cmd === null` ค่า default `60/65` คำนวณได้ `commanderMult = 1.08` (+8%) ขัดกับข้อความ `'ไม่มี ผบ. ประจำหน่วย (×0.85)'`
- **Domino Impact:** หน่วยขาดเสบียงพิการถาวร และหน่วยไร้ ผบ. รบเก่งกว่าหน่วยที่มี ผบ. ระดับกลาง
- **Recommended Fix:** แยกการลด/ฟื้นค่าออกจากฟังก์ชันคำนวณพลังรบ และตั้ง `commanderMult = 0.85` ตรงๆ เมื่อ `cmd === null`

### `W1-05-06` — 5 รัฐไร้ทางออกทะเล (Landlocked) มีกองทัพเรือ + เรือรบ 3 ลำ, ฐานบกได้ `navalFacilityLevel = 3` และปิดล้อมทางทะเลมองโกเลียได้
- **Severity:** `P2` | **Category:** 2026 Military Realism & Geography
- **Location:** `src/engine.js:5227`, `5435-5505`, `9731-9757`
- **Evidence & Root Cause:** `AT`, `CZ`, `KZ`, `MN`, `ET` ได้กองทัพเรือ+เรือรบ 3 ลำ, `AFB_TH_TAKHLI` (นครสวรรค์) และ `CAMP_EU_EAST` (ปราก) ได้ `navalFacilityLevel = 3` เพราะ string match `'TAKHLI'`/`'EAST'`, และ `naval_blockade` ใส่ `MN` รันผ่าน
- **Domino Impact:** ข่าวและรายงานกองทัพเรือขัดภูมิศาสตร์จริง
- **Recommended Fix:** เพิ่ม flag `isLandlocked`, ตั้ง `navalFacilityLevel = 0` สำหรับฐานบก, และบล็อก `naval_blockade` ต่อรัฐไร้ทะเล

### `W1-05-07` — การแจกยุทโธปกรณ์ข้ามค่ายภูมิรัฐศาสตร์แบบ Hardcode (`MSLB_US_VANDENBERG` มีจรวดจีน, `NAVB_CN_YULIN`/`IR` มีเรือรบสหรัฐฯ)
- **Severity:** `P2` | **Category:** 2026 Military Realism
- **Location:** `src/engine.js:5232-5238`, `9327-9338`, `13003-13014`
- **Evidence & Root Cause:** Hardcode `PHL191_MLRS` ให้ทุก `missile_base`, `DDG_ArleighBurke`/`FFG_Constellation`/`SSK_Soryu`/`MH60R_Seahawk` ให้ทุก `naval_base`, `AH64E_Apache`/`KC46`/`RQ4` ให้ทุกฐานบก/บิน
- **Domino Impact:** ฐานทัพสหรัฐฯ มีอาวุธจีน และฐานทัพจีน/อิหร่านมีเรือพิฆาต/ฮ.สหรัฐฯ
- **Recommended Fix:** เลือกโมเดลตามค่ายอาวุธของรัฐ (Western / Russian / Chinese / Iranian)

### `W1-05-08` — ลิงก์หน่วยทหารใน Power Network (`unit:UNIT_${stateId}_1`) เป็น Dangling Reference และฐานทัพเริ่มต้น 26 แห่งขาด `lon`/`lat`
- **Severity:** `P2` | **Category:** Reference & Data Completeness
- **Location:** `src/engine.js:10730`, `800-920`
- **Evidence & Root Cause:** `world.militaryUnits` ใช้รูปแบบ `UNIT_${camp.id}_1` ไม่ใช่ `UNIT_${stateId}_1` ทำให้ลิงก์หน่วยทหารทั้ง 60 รัฐเสีย; ฐานเริ่มต้น 26 แห่งไม่มี `lon`/`lat`
- **Domino Impact:** คลิกลิงก์หน่วยรบใน Power Network ไม่เจอ และคำนวณระยะภูมิศาสตร์เพี้ยน
- **Recommended Fix:** ดึง `unitIds[0]` จาก `world.armies` จริงและเติม `lon`/`lat` ให้ 26 ฐานเริ่มต้น

### `W1-05-09` — สูตร `mr.overallScore` ตัด `intelligence` และ `communications` ออก และ wrapper ภัยพิบัติไม่คำนวณ `overallScore` ใหม่
- **Severity:** `P3` | **Category:** Military Readiness Math
- **Location:** `src/engine.js:9716-9721`, `24450-24467`
- **Evidence & Root Cause:** `overallScore` เฉลี่ยแค่ 9 ฟิลด์ (ข้าม `intelligence`/`communications`) และ wrapper ภัยพิบัติหักคะแนนย่อยแต่ไม่ recompute `overallScore`
- **Recommended Fix:** รวม 11 ฟิลด์ใน `overallScore` และคำนวณใหม่ท้าย wrapper `L24461`
