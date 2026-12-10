# รายงานการตรวจสอบเชิงลึก Pass-2 Forensic Re-Audit (R2W1-06): กองทัพเรือ, กองเรือบรรทุกเครื่องบิน (CSG), ช่องแคบยุทธศาสตร์ และการปิดล้อมทางทะเล

**โปรเจกต์:** World 2026 v2.7.1 (`/working_dir/c_e0709140ac013b10/world2026_dev/`)  
**ผู้ตรวจสอบ:** Auditor R2W1-06 (โหมดอ่านอย่างเดียว — ไม่มีการแก้ไขไฟล์ใน `world2026_dev/`)  
**วันที่ตรวจสอบ:** 2026-12-10  
**การคัดกรองไม่ให้ซ้ำซ้อน:** ตรวจสอบและแยกออกทั้งหมดจากข้อค้นพบเดิม `W1-06-01` ถึง `W1-06-09` (`W1_06_naval_csg_blockade.md`) และ `W1R-06-01` ถึง `W1R-06-08` (`W1R_06_naval_csg_blockade.md`)  

## สรุปภาพรวมผลการตรวจสอบ (Executive Summary)

จากการตรวจสอบโค้ดเชิงนิติวิทยาศาสตร์ร่วมกับการรันชุดทดสอบ Node.js บนเอนจินจริง (`src/engine.js`) พบข้อค้นพบ **ใหม่ทั้งหมด 10 รายการ** แบ่งตามระดับความรุนแรงดังนี้:

- **P0 (Critical):** 1 รายการ (`R2W1-06-01`)
- **P1 (High):** 6 รายการ (`R2W1-06-02`, `R2W1-06-03`, `R2W1-06-04`, `R2W1-06-05`, `R2W1-06-06`, `R2W1-06-07`)
- **P2 (Medium):** 2 รายการ (`R2W1-06-08`, `R2W1-06-09`)
- **P3 (Low):** 1 รายการ (`R2W1-06-10`)

| รหัส | ระดับ | หมวดหมู่ | สรุปข้อค้นพบใหม่ |
|---|---|---|---|
| `R2W1-06-01` | **P0** | Amphibious & Sea-Crossing | รัฐไร้ทางออกทะเล (0 เรือรบ, 0 เรือยกพลขึ้นบก) สามารถบุกยึดประเทศเกาะข้ามมหาสมุทรได้ในสมรภูมิเดียว |
| `R2W1-06-02` | **P1** | Total Conquest / Ghost Fleet | `handleTotalConquest` ไม่โอน/ยุบ `carriers`, `ships`, `navies` ทำให้รัฐลี้ภัย (`isExiled`) ยังมี CSG ผีปิดล้อมและโจมตีรัฐอื่นได้ |
| `R2W1-06-03` | **P1** | Shipbuilding & Drydock Lifecycle | บริษัทต่อเรือเสกเรือรบ/เรือบรรทุกเครื่องบินลงค่ายทหารบกกลางแผ่นดิน, ละเลย `productionTimeDays`/`shipFacCount`/`dryDockCount`/`repairCapacity` และต่อ CSG เสร็จใน 0 วัน |
| `R2W1-06-04` | **P1** | Submarine & ASW Math | ระบบเรือดำน้ำและปราบเรือดำน้ำ (`asw`, `antiShip`, `antiAir`) เป็นข้อมูลตาย 100% และเรือคุ้มกัน CSG ไม่มีผลต่อพลังรบหรือการป้องกัน |
| `R2W1-06-05` | **P1** | Blockade Third-Party Trade | การปิดล้อมทางทะเลไม่ส่งต่อผลกระทบทางเศรษฐกิจสู่ประเทศที่สามที่เป็นกลาง และรัฐที่ถูกปิดล้อมยังส่งออกอาวุธทางทะเล (`naval_oiler`) ได้ |
| `R2W1-06-06` | **P1** | Chokepoint Geography | ภูมิศาสตร์ช่องแคบผิดพลาดตั้งแต่ Tick 0: คลองปานามาหายไป, `CHK_HORMUZ` เจ้าของขัดแย้ง (`ME` vs `AE`), `CHK_BAB_EL_MANDEB` ชี้ไปเจดดาห์ |
| `R2W1-06-07` | **P1** | Captured Enemy Port Edge Case | เมืองท่าถูกยึดแต่ `naval_base`, `navalBaseCityId`, `ships` ยังค้างอยู่ และขบวน `naval_oiler` ระหว่างทางส่งเสบียงเข้าคลังศัตรูโดยตรง |
| `R2W1-06-08` | **P2** | CSG Sortie & Attrition Edge Cases | `launchCarrierSortie` ไร้ผู้เสียชีวิต, ข้าม `equipment.ships` ของฐานทัพเรือ, `fortressArmor` ตาย, สเตลท์อมตะ 0% Loss และเครื่องบินลำสุดท้ายเป็นอมตะ |
| `R2W1-06-09` | **P2** | Blockade Interdiction Validation | `executeLogisticsInterdiction(..., 'naval_blockade')` ไม่ตรวจชายฝั่ง/กำลังเรือ/สงคราม รัฐไร้ทะเลปิดล้อมทางทะเลใส่รัฐไร้ทะเลในยามสงบได้ |
| `R2W1-06-10` | **P3** | CSG Admiral Lifecycle | ผู้บัญชาการกองเรือ CSG ที่เสียชีวิตแล้ว (`alive = false`) ยังคงสั่งการ Sortie และสะสมค่าประสบการณ์รบได้ |

---

## รายละเอียดข้อค้นพบเชิงนิติวิทยาศาสตร์ (Verified Pass-2 Findings)

### `R2W1-06-01` — รัฐไร้ทางออกทะเลสามารถบุกยึดประเทศเกาะข้ามมหาสมุทรได้โดยไม่มีเรือรบและเรือยกพลขึ้นบก (`amphibious` เป็นข้อมูลตาย 100%)
**ระดับความรุนแรง:** P0  
**ฟังก์ชันและตำแหน่งโค้ด:**
- `executeTacticalBattle` (`src/engine.js:5617-5705`)
- `calculateStateCombatPotential` (`src/engine.js:3685-3692`)
- `EQUIPMENT_CATALOG.ships.LHD_Amphibious` (`src/engine.js:136`) และ `LPD_Chang` (`src/engine.js:7954`)
- `ensureDeepEntityGraph` (`src/engine.js:5500` — `amphibiousShips: 2`)

**หลักฐานจากการรัน Node.js:**
```text
MN campShips: 0 MN carriers: 0 MN navalPower: 0
2. Landlocked MN (navalPower=0) CAPTURED island TW city on battle 1!
   territoryChange="มองโกเลีย (Mongolia Steppe State) เข้ายึดครองเมือง Hsinchu TSMC Global Wafer Fab Core (ซินจู๋) จาก ไต้หวัน (Taiwan Semiconductor Bastion)!"
   navalSupportText="หมู่เรือตรวจการณ์ชายฝั่งสนับสนุน"
TW cities: 3 -> 2 captured: true
```

**สาเหตุรากเหง้า (Root Cause):**
1. สมการตัดสินสมรภูมิใน `executeTacticalBattle` (`L5646-5699`) คำนวณเฉพาะ `forceRatio = (potA.totalPower + rng.int(-150, 200)) / Math.max(200, potB.totalPower)` และเมื่อ `front.controlPct >= 78` จะเรียก `captureCity(world, cityB.id, stA.id, war, { via: 'battle' })` โดย **ไม่มีการตรวจสอบเงื่อนไขข้ามทะเล (Sea-Crossing / Island Invasion Gate)** แต่อย่างใด
2. แม้ใน `EQUIPMENT_CATALOG.ships` จะนิยามเรือยกพลขึ้นบก `LHD_Amphibious` (`role: 'amphibious'`, `L136`) และ `LPD_Chang` (`role: 'amphibious'`, `L7954`) รวมถึงฟิลด์ `amphibiousShips` ใน `world.navies` (`L5500`) แต่ไม่มีฟังก์ชันการรบหรือการยึดเมืองใดอ่านค่า `role === 'amphibious'` หรือ `amphibiousShips` เลยแม้แต่จุดเดียว
3. ผลคือรัฐไร้ทางออกทะเลอย่างมองโกเลีย (`MN`) ที่มี `navalPower === 0` และเรือยกพลขึ้นบก `0` ลำ สามารถใช้พลังรถถังทางบกอย่างเดียวบุกยึดเมืองบนเกาะไต้หวัน (`TW`), ญี่ปุ่น (`JP`), อังกฤษ (`GB`), หรือนิวซีแลนด์ (`NZ`) ได้ทันที

**แนวทางแก้ไข (Fix Recommendation):**
- เพิ่มฟังก์ชัน `requiresAmphibiousCrossing(world, attackerId, targetCity)` ตรวจสอบความต่อเนื่องทางภูมิศาสตร์/สถานะเกาะ (เช่น `JP`, `TW`, `GB`, `IE`, `AU`, `NZ`, `ID`, `PH` หรือข้ามทวีปที่ไม่มีพรมแดนบกเชื่อมถึงกัน)
- บังคับเงื่อนไขก่อนรุกคืบหรือยึดเมืองข้ามทะเล: ฝ่ายรุกต้องมีท่าเรือชายฝั่ง, มีเรือยกพลขึ้นบกจริง (`LHD_Amphibious` / `LPD_Chang` > 0) และต้องครองความได้เปรียบทางทะเล/อากาศ (`attackerNavalPower / Math.max(1, defenderNavalPower) >= 0.75`) มิฉะนั้นให้จำกัด `front.controlPct` ไม่ให้ข้ามเกณฑ์ยึดเมืองและติดโทษการยกพลขึ้นบก

---

### `R2W1-06-02` — รัฐที่ถูกยึดครองทั้งประเทศจนลี้ภัย (`handleTotalConquest`) ยังคงถือครองกองเรือ CSG ผี สามารถปิดล้อมและโจมตีรัฐอื่นได้ทั้งที่ไม่มีแผ่นดิน
**ระดับความรุนแรง:** P1  
**ฟังก์ชันและตำแหน่งโค้ด:**
- `handleTotalConquest` (`src/engine.js:6653-6707`)
- `_origStepDayV110` (`src/engine.js:4264-4274` — ลูปปิดล้อมทางทะเล)
- `launchCarrierSortie` (`src/engine.js:2003-2117`)

**หลักฐานจากการรัน Node.js:**
```text
IN isExiled: true IN cities left: 0
IN carriers still owned by exiled IN: [ { id: 'CSG_IN_VIKRANT', stateId: 'IN', hull: 100 } ]
IN naval_base camps still owned by exiled IN: []
IN world.ships still owned by exiled IN: 6
IN world.navies.IN still exists? true
Exiled IN (isExiled=true, cities=0) ghost CSG_IN_VIKRANT blockading PK? PK.blockadedBy = IN
Exiled IN CSG_IN_VIKRANT can still launch sortie? true
```

**สาเหตุรากเหง้า (Root Cause):**
1. เมื่อรัฐถูกยึดเมืองสุดท้าย `captureCity` (`L6314-6316`) จะเรียก `handleTotalConquest` (`L6653-6707`) ซึ่งตั้ง `lost.isExiled = true`, `lost.gdpB = 0`, `lost.treasuryB = 0`, โอน `world.camps` ทั้งหมดให้ผู้ชนะ (`L6676-6681`) และลบ `world.fieldArmies` (`L6682-6684`)
2. แต่ `handleTotalConquest` **ลืมจัดการ `world.carriers`, `world.ships` และ `world.navies` โดยสิ้นเชิง** (ต่างจาก `absorbRebelState` ที่ยังมีการโอน `carriers` บางส่วน)
3. ยิ่งไปกว่านั้น ลูปปิดล้อมทางทะเลใน `_origStepDayV110` (`L4264-4270`) และ `launchCarrierSortie` (`L2003-2011`) ไม่ตรวจ `!world.states[csg.stateId]?.isExiled` ทำให้กองเรือผีของรัฐที่ล่มสลายไปแล้ว (`CSG_IN_VIKRANT`) ยังคงปิดล้อมเศรษฐกิจประเทศอื่น (`PK.blockadedBy = 'IN'`) และสั่งส่งฝูงบินโจมตีได้ตลอดกาลโดยไม่มีฐานทัพและงบประมาณ

**แนวทางแก้ไข (Fix Recommendation):**
- ใน `handleTotalConquest`: จัดการกองเรือของรัฐที่พ่ายแพ้ให้ชัดเจน (เช่น แตกสลาย/ปลดประจำการ หรือโอนเรือส่วนหนึ่งให้ผู้ชนะ/พันธมิตรที่รับลี้ภัยตามเงื่อนไข, พร้อมอัปเดต `world.ships` และล้าง/ทำเครื่องหมาย `world.navies[lost.id]`)
- เพิ่ม Guard ใน `_origStepDayV110` (`L4265`), `runCarrierPatrols`, และ `launchCarrierSortie` เพื่อข้ามกองเรือที่เจ้าของมีสถานะ `isExiled === true`

---

### `R2W1-06-03` — สายการต่อเรือรบวิบัติ: บริษัทต่อเรือเสกเรือรบ/เรือบรรทุกเครื่องบินลงค่ายทหารบกกลางแผ่นดิน, ละเลย `productionTimeDays`/`shipFacCount`/`dryDockCount`/`repairCapacity` และ `COMMISSION_NEW_CARRIER` เสก CSG ใน 0 วัน
**ระดับความรุนแรง:** P1  
**ฟังก์ชันและตำแหน่งโค้ด:**
- `runIndustrialAndCorporateCycle` (`src/engine.js:9539-9606`)
- `executeArbiterAction` (`case 'COMMISSION_NEW_CARRIER'`, `src/engine.js:2392-2442`)
- `EQUIPMENT_CATALOG.ships` (`src/engine.js:7948-7970` — `productionTimeDays`)
- `ensureCampDeepProfileV170` (`src/engine.js:8722-8724` — `berthCapacity`, `repairCapacity`, `dryDockCount`)

**หลักฐานจากการรัน Node.js:**
```text
Companies producing ships: 10
  COMP_TH_MARSUN (TH) specialty=FFG_Constellation -> stateCamps[0]=CAMP_TH_SARABURI (type=permanent_camp, name=ค่ายอดิศร / ศูนย์การทหารม้าสระบุรี)
  COMP_US_HII (US) specialty=CVN_Ford -> stateCamps[0]=CAMP_US_BRAGG (type=permanent_camp, name=Fort Liberty / Atlantic Command)
  COMP_CN_CSSC (CN) specialty=DDG_Type055 -> stateCamps[0]=CAMP_CN_EAST (type=permanent_camp)
  COMP_IN_BEL_MDL (IN) specialty=DDG_ArleighBurke -> stateCamps[0]=CAMP_IN_NORTH (type=permanent_camp, name=Northern Command Armored Camp)
  COMP_GB_BAE (GB) specialty=CV_QueenElizabeth -> stateCamps[0]=CAMP_GB_MAIN (type=permanent_camp)
  COMP_IT_LEONARDO (IT) specialty=LHD_Amphibious -> stateCamps[0]=CAMP_IT_CECCHIGNOLA (type=permanent_camp, name=Cecchignola & Ariete Armored Brigade Base)
  COMP_ES_NAVANTIA (ES) specialty=FFG_Constellation -> stateCamps[0]=CAMP_ES_ZARAGOZA (type=permanent_camp, name=San Gregorio Castillejos Armored Base)
Non-naval camps receiving newly built warships after 120 days: 5
  CAMP_TH_SARABURI: {"FFG_Constellation":1}
  CAMP_CN_EAST: {"DDG_Type055":2}
  CAMP_GB_MAIN: {"CV_QueenElizabeth":2}   <-- ต่อเรือบรรทุกเครื่องบิน 2 ลำเสร็จใน 120 วัน ลงค่ายบก!
  CAMP_IT_CECCHIGNOLA: {"LHD_Amphibious":2}
  CAMP_ES_ZARAGOZA: {"FFG_Constellation":1}
Total naval_base camps: 31 Total ships in naval_base equipment.ships: 210 (all navalPower=0 for non-CSG states)
```

**สาเหตุรากเหง้า (Root Cause):**
1. **ส่งมอบเรือรบลงค่ายทหารบก/ทหารม้า:** ใน `runIndustrialAndCorporateCycle` (`L9594-9603`) ระบบหยิบ `const targetNode = stateCamps[0] || homeCity;` โดยไม่กรอง `cp.type === 'naval_base'` เมื่อ `cat === 'ships'` ทำให้บริษัทต่อเรือทั้ง 10 แห่งของโลก (100%) ผลิตเรือรบ เรือฟริเกต เรือดำน้ำ และเรือบรรทุกเครื่องบินส่งตรงเข้าค่ายทหารบกกลางแผ่นดิน (เช่น `COMP_TH_MARSUN` ต่อเรือฟริเกตลงศูนย์การทหารม้าสระบุรี, `COMP_US_HII` ต่อเรือ `CVN_Ford` ลง Fort Liberty)
2. **ไร้ระยะเวลาต่อเรือ (Lead Time) และข้อมูลอู่ต่อเรือเป็นตัวแปรตาย:** `EQUIPMENT_CATALOG.ships` กำหนด `productionTimeDays` (`35–140` วัน) และ `ensureCampDeepProfileV170` กำหนด `dryDockCount = 4`, `repairCapacity = 92` (`L8723-8724`) ส่วน `runIndustrialAndCorporateCycle` คำนวณ `shipFacCount` (`L9554`) ไว้เป็นตัวแปรท้องถิ่น **แต่ตัวแปรทั้งหมดไม่เคยถูกอ่านหรือนำไปใช้ในสูตรต่อเรือหรือซ่อมเรือเลย** กลับใช้การทอยลูกเต๋า `rng.chance(0.25) ? 1 : 0` (`L9600`) ทำให้ `COMP_GB_BAE` เสกเรือบรรทุกเครื่องบิน `CV_QueenElizabeth` ถึง 2 ลำใน 120 วัน!
3. **`COMMISSION_NEW_CARRIER` เสก CSG ใน 0 วัน:** ที่ `L2392-2442` การอนุมัติต่อเรือบรรทุกเครื่องบินสร้างอ็อบเจกต์ CSG พร้อมเรือคุ้มกัน 4 ลำและเครื่องบิน 28 ลำขึ้นทันทีใน 1 Tick (`0` วัน) โดยไม่เข้าคิวอู่ต่อเรือ (`shipbuildingQueue`) และไม่ตรวจจำนวน `dryDockCount` หรือ `shipyard`
4. **คลังเรือ 210 ลำใน `naval_base` เป็น Dead Inventory:** ฐานทัพเรือ 31 แห่งมีเรือรบใน `cp.equipment.ships` รวม `210` ลำ (บวกที่บริษัทผลิตเพิ่ม) แต่เรือเหล่านี้ไม่เคยถูกสร้างเป็นเอนทิตีใน `world.ships`, ไม่ถูกนับใน `calculateStateCombatPotential` (`navalPower`), และไม่เคยออกรบหรือซ่อมแซมในอู่แห้ง (`dryDockCount`)

**แนวทางแก้ไข (Fix Recommendation):**
- เมื่อ `cat === 'ships'` ให้เลือกปลายทางเฉพาะ `cp.type === 'naval_base'` เท่านั้น (หากรัฐไม่มี `naval_base` ให้ข้ามการผลิตเรือ)
- เปลี่ยนการต่อเรือและ `COMMISSION_NEW_CARRIER` เป็นระบบคิวการต่อเรือ (`world.shipbuildingQueue`) ที่คำนวณระยะเวลาก่อสร้างจริงจาก `spec.productionTimeDays` (เช่น CSG ใช้เวลา 360–720 วัน, DDG/SSN ใช้ 180–300 วัน) ปรับเร็ว/ช้าตาม `shipFacCount` และ `dryDockCount`
- เชื่อม `camp.repairCapacity` และ `camp.dryDockCount` เข้ากับระบบซ่อมแซมตัวเรือ (`hullIntegrity` / `damage`) เมื่อกองเรือเข้าจอดเทียบท่าฐานทัพเรือ

---

### `R2W1-06-04` — ระบบเรือดำน้ำและคณิตศาสตร์ปราบเรือดำน้ำ (Submarine & ASW Math) ไม่มีอยู่จริงในเอนจิน: ค่า `asw`, `antiShip`, `antiAir` เป็นข้อมูลตาย 100%
**ระดับความรุนแรง:** P1  
**ฟังก์ชันและตำแหน่งโค้ด:**
- `EQUIPMENT_CATALOG.ships` (`src/engine.js:132-137`, `7949-7956`)
- `calculateStateCombatPotential` (`src/engine.js:3685-3692`)
- `launchCarrierSortie` (`src/engine.js:2003-2117`)
- `updateActiveConvoys` (`src/engine.js:1952-1998`)

**หลักฐานจากการรัน Node.js และการตรวจสอบโค้ด:**
```text
grep -nE "\basw\b|\bantiShip\b|\bantiAir\b" src/engine.js
-> พบเฉพาะการนิยามค่าคงที่ใน EQUIPMENT_CATALOG.ships (L132-137, L7950-7956) ไม่มีโค้ดใดอ่านค่าเหล่านี้ตลอดทั้ง 41,565 บรรทัด!

CN navalPower with escorts vs 0 escorts: 4192 vs 4192
```

**สาเหตุรากเหง้า (Root Cause):**
1. เรือดำน้ำโจมตี (`SSN_Virginia`, `SSK_Soryu`), เรือพิฆาต (`DDG_ArleighBurke`, `DDG_Type055`, `DDG_Sejong`), เรือลาดตระเวน (`CG_Kirov`), และเรือฟริเกต (`FFG_Constellation`, `FFG_FREMM`) ต่างมีสเตตัส `asw` (`65–96`), `antiShip` (`68–97`), และ `antiAir` (`10–95`) กำหนดไว้ครบถ้วน
2. แต่ตลอดทั้งเอนจิน **ไม่มีสมการตรวจจับเรือดำน้ำ (ASW Detection), ไม่มีกลไกเรือดำน้ำดักซุ่มโจมตี CSG หรือขบวนส่งกำลังบำรุง (`naval_oiler`), และไม่เคยอ่านค่า `asw`, `antiShip`, `antiAir` หรือ `csg.escorts` ในการคำนวณใดๆ**
3. จากการทดลองถอดเรือคุ้มกันทั้งหมดของจีน (`DDG_Type055: 0, SSN_Virginia: 0, AOE_SupplyOiler: 0`) ออกจากทั้ง `CSG_CN_FUJIAN` และ `CSG_CN_SHANDONG` ค่า `navalPower` ของจีนยังคงเท่าเดิมเป๊ะที่ `4192` และ `airDefenseRating` ของ CSG ก็ไม่ลดลงเลย

**แนวทางแก้ไข (Fix Recommendation):**
- สร้างโมดูลการรบใต้น้ำและผิวน้ำ (`resolveSubmarineAndASWEngagement`): ให้เรือดำน้ำ (`SSN`/`SSK`) มีโอกาสซุ่มยิงตอร์ปิโด/ขีปนาวุธต่อต้านเรือ (`antiShip`) ใส่ CSG และขบวน `naval_oiler` ศัตรู โดยคำนวณโอกาสตรวจจับและสกัดกั้นจากผลรวม `asw` ของเรือพิฆาต/ฟริเกตคุ้มกันและ `MH60R_Seahawk` ของฝ่ายป้องกัน
- ผูก `csg.airDefenseRating` และ `navalPower` กับจำนวนและค่า `antiAir`/`antiShip`/`asw` จริงของ `csg.escorts` และเรือใน `naval_base`

---

### `R2W1-06-05` — การปิดล้อมทางทะเลไม่ส่งต่อความเสียหายทางเศรษฐกิจสู่ประเทศที่สามที่เป็นกลาง และรัฐที่ถูกปิดล้อมยังส่งออกอาวุธทางทะเล (`naval_oiler`) ได้ตามปกติ
**ระดับความรุนแรง:** P1  
**ฟังก์ชันและตำแหน่งโค้ด:**
- `_origStepDayV110` (`src/engine.js:4256-4292` — Naval Blockade hook)
- `executeInternationalArmsDeal` (`src/engine.js:4099-4157`)
- `runDynamicEventsCycleV170` (`src/engine.js:9856-9867` — `globalMarket`)

**หลักฐานจากการรัน Node.js:**
```text
Blockaded CN exporting arms by sea (naval_oiler) to TH -> ok: true reason: SUCCEEDED!

After 60 days (wA baseline vs wB TW blockaded):
  TW blockadedBy: null vs CN
  TW semiconductors: 60 vs 55
  Neutral JP semiconductors: 90 vs 90
  Neutral US semiconductors: 95 vs 95
  globalMarket chipSupplyIndex: 100 vs 100
  globalMarket oilPriceIndex: 100 vs 100
```

**สาเหตุรากเหง้า (Root Cause):**
1. **การปิดล้อมแยกส่วน 100% (Zero Third-Party Trade Propagation):** เมื่อรัฐส่งออกยุทธศาสตร์สำคัญระดับโลกอย่างไต้หวัน (`TW` — ศูนย์กลางชิป TSMC) หรือซาอุดีอาระเบีย (`SA` — ศูนย์กลางน้ำมัน) ถูกปิดล้อมทางทะเล โค้ดที่ `L4272-4278` หักเฉพาะ `sr.oil`, `sr.semiconductors`, และ `st.gdpB` ของรัฐเป้าหมายเพียงรัฐเดียว **ไม่เคยกระจายผลกระทบไปยัง `st.tradePartners` ที่เป็นกลาง (เช่น `US`, `JP`, `TH`) และไม่เคยปรับค่า `world.globalMarket.chipSupplyIndex` หรือ `world.globalMarket.oilPriceIndex`**
2. **ช่องโหว่การส่งออกอาวุธขณะถูกปิดล้อม:** ใน `executeInternationalArmsDeal` (`L4104-4106`) ตรวจสอบเฉพาะ `if (buyer.strategicResources.blockadedBy)` แต่ **ลืมตรวจสอบ `if (seller.strategicResources?.blockadedBy)`** ทำให้รัฐผู้ส่งออกอาวุธที่กำลังถูกปิดล้อมทางทะเล (เช่น `CN` ที่มี `blockadedBy = 'US'`) ยังสามารถขายอาวุธและปล่อยขบวนเรือ `naval_oiler` ออกจากท่าเรือที่ถูกปิดล้อมส่งไปให้ประเทศที่สามได้สำเร็จ 100%

**แนวทางแก้ไข (Fix Recommendation):**
- ในลูปการปิดล้อม (`L4272-4285`): เมื่อรัฐที่มีสัดส่วนผลิตชิป/น้ำมัน/อาหารสูงถูกปิดล้อม ให้ส่งต่อ Shock ไปยัง `world.globalMarket` (`chipSupplyIndex`, `oilPriceIndex`, `foodPriceIndex`) และหักโบนัสการค้า/ซัพพลายของรัฐคู่ค้า (`tradePartners`) ตามระดับการพึ่งพา พร้อมบันทึกข่าวผลกระทบห่วงโซ่อุปทานโลก
- เพิ่มเงื่อนไข `if (seller.strategicResources?.blockadedBy)` ใน `executeInternationalArmsDeal` เพื่อบล็อกการส่งออกอาวุธทางทะเลจากรัฐที่ถูกปิดล้อม

---

### `R2W1-06-06` — ภูมิศาสตร์และกรรมสิทธิ์ช่องแคบยุทธศาสตร์ผิดพลาดตั้งแต่ Tick 0: คลองปานามาหายไป, ช่องแคบฮอร์มุซขัดแย้งเจ้าของ (`ME` vs `AE`), และบับเอลมันเดบชี้ไปเมืองเจดดาห์
**ระดับความรุนแรง:** P1  
**ฟังก์ชันและตำแหน่งโค้ด:**
- `STRATEGIC_CHOKEPOINTS` (`src/engine.js:4651-4655`, `8346-8350`)
- `ensureWorldEntityGraph` (`src/engine.js:4663-4665`)

**หลักฐานจากการรัน Node.js:**
```text
Total chokepoints: 8 [
  'CHK_MALACCA', 'CHK_SUEZ', 'CHK_HORMUZ', 'CHK_BOSPHORUS',
  'CHK_BAB_EL_MANDEB', 'CHK_GIBRALTAR', 'CHK_LUZON', 'CHK_CAPE_GOOD_HOPE'
]
Has Panama Canal chokepoint? false
Panama city exists? true Panama City / Colón Interoceanic Canal Chokepoint (ปานามาซิตี) owner: CO
  CHK_HORMUZ: controller=ME, cityId=CITY_ME_DB, actualCityOwner=AE, cityName=Abu Dhabi (อาบูดาบี), coords=(604,296), MISMATCH=true
  CHK_BAB_EL_MANDEB: controller=SA, cityId=CITY_ME_JED, actualCityOwner=SA, cityName=Jeddah Red Sea Port (เจดดาห์), coords=(552,294), lon=39.1925, lat=21.4858
```

**สาเหตุรากเหง้า (Root Cause):**
1. **`CHK_HORMUZ` เจ้าของขัดแย้งตั้งแต่เริ่มเกม (Tick 0):** `STRATEGIC_CHOKEPOINTS.CHK_HORMUZ` (`L4654`) กำหนด `controllerStateId: 'ME'` และ `cityId: 'CITY_ME_DB'` แต่ในแพตช์ v1.7.0 เมือง `CITY_ME_DB` (`Abu Dhabi`) ถูกโอนไปเป็นเมืองหลวงของ `'AE'` (สหรัฐอาหรับเอมิเรตส์) แล้ว โดยไม่ได้แก้ `controllerStateId` ของ `CHK_HORMUZ`
2. **คลองปานามา (`CHK_PANAMA`) หายไปจากระบบ:** คอมเมนต์ของผู้พัฒนาที่ `L8346` ระบุชัดเจนว่า `// Add Chokepoints for Gibraltar, Bab el-Mandeb, and Panama/Luzon` และในแผนที่ v2.1.0 ก็มีเมือง `CITY_CO_PTY` (`Panama City / Colón Interoceanic Canal Chokepoint`, เจ้าของ `CO`) อยู่แล้ว แต่กลับลืมเพิ่มอ็อบเจกต์ `CHK_PANAMA` ลงใน `STRATEGIC_CHOKEPOINTS` ทำให้ซีกโลกตะวันตกไม่มีช่องแคบยุทธศาสตร์เลยแม้แต่แห่งเดียว
3. **พิกัด `CHK_BAB_EL_MANDEB` ผิดภูมิศาสตร์ ~900 กม.:** `L8347` ผูกช่องแคบบับเอลมันเดบไว้กับ `CITY_ME_JED` (เจดดาห์ ประเทศซาอุดีอาระเบีย, ละติจูด `21.49°N` กลางทะเลแดง) แทนที่จะผูกกับ `CITY_IQ_SAH` (`Sanaa / Aden Bab el-Mandeb Chokepoint`, ละติจูด `12.79°N`) ซึ่งตั้งอยู่ที่ปากช่องแคบบับเอลมันเดบจริง

**แนวทางแก้ไข (Fix Recommendation):**
- แก้ `CHK_HORMUZ.controllerStateId` ให้ซิงก์จาก `world.cities[chk.cityId].stateId` อัตโนมัติ (หรือกำหนดเป็น `'AE'`/`'IR'` ตามเมืองฝั่งช่องแคบ)
- เพิ่ม `CHK_PANAMA` (`cityId: 'CITY_CO_PTY'`, `controllerStateId: 'CO'`, `dailyTradeB: 10.5`) ลงใน `STRATEGIC_CHOKEPOINTS`
- เปลี่ยน `CHK_BAB_EL_MANDEB.cityId` เป็น `'CITY_IQ_SAH'` และซิงก์ `controllerStateId` กับเจ้าของเมืองจริง

---

### `R2W1-06-07` — ขอบเขตเมืองท่าถูกยึดครอง (Captured Enemy Port Edge Case): ฐานทัพเรือ, `navalBaseCityId`, เรือรบ และขบวน `naval_oiler` ระหว่างทางไม่ตรวจเจ้าของใหม่ — ส่งเสบียงตรงเข้าคลังศัตรู!
**ระดับความรุนแรง:** P1  
**ฟังก์ชันและตำแหน่งโค้ด:**
- `captureCity` (`src/engine.js:6227-6318`)
- `updateActiveConvoys` (`src/engine.js:1952-1998`)
- `ensureDeepEntityGraph` (`src/engine.js:5484-5495`)

**หลักฐานจากการรัน Node.js:**
```text
Before capture: CITY_CN_SYX owner= CN NAVB_CN_YULIN owner= CN coords city= 771 320 base= 771 320
After US captures CITY_CN_SYX: city owner= US NAVB_CN_YULIN owner= CN

TH navy navalBaseCityId before capture: CITY_TH_CBI owner: TH
After CN captures TH navalBaseCityId: city owner= CN w.navies.TH.navalBaseCityId= CITY_TH_CBI

In-transit TH convoy delivered fuel to ENEMY (CN) camp? fuelBefore: 2600 fuelAfter: 3600 campOwner: CN
```

**สาเหตุรากเหง้า (Root Cause):**
1. **ฐานทัพเรือและเรือรบติดค้างในเมืองท่าที่ศัตรูยึดไปแล้ว:** เมื่อ `captureCity` (`L6227-6318`) ยึดเมืองท่าชายฝั่งที่มีฐานทัพเรือตั้งอยู่พิกัดเดียวกันหรือมี `linkedCityId` ชี้มา (เช่น `CITY_CN_SYX` กับ `NAVB_CN_YULIN` ที่พิกัด `771,320` หรือ `CITY_TH_CBI` ที่เป็น `world.navies.TH.navalBaseCityId`) ฟังก์ชัน `captureCity` **ไม่เคยโอน/อพยพ `world.camps` (`naval_base`), ไม่ย้ายฐานของ `world.ships` และ `world.carriers.homePortX/Y`, และไม่อัปเดต `world.navies[prevId].navalBaseCityId`**
2. **ขบวนเรือส่งกำลังบำรุง `naval_oiler` ส่งเสบียงให้ศัตรู:** ใน `updateActiveConvoys` (`L1965-1995`) เมื่อขบวนลำเลียงเดินทางถึงปลายทาง (`cv.progress >= 1`) ระบบหยิบ `targetNode` แล้วเติม `fuel`, `ammo`, `rations`, `spareParts`, และ `equipment` ทันที **โดยไม่ตรวจสอบว่า `targetNode.stateId === cv.stateId` หรือไม่** หากฐานทัพหรือเมืองปลายทางถูกศัตรูยึดระหว่างขบวนเดินทาง เรือ `naval_oiler` ของฝ่ายเราจะขนน้ำมัน กระสุน และอาวุธไปส่งมอบเข้าคลังของศัตรูฟรีๆ!

**แนวทางแก้ไข (Fix Recommendation):**
- ใน `captureCity`: ตรวจสอบ `world.camps` ที่มี `linkedCityId === cityId` หรืออยู่ห่างจากเมืองที่ถูกยึด `<= 8 px` เพื่อโอนสิทธิ์/ทำลาย/อพยพกำลัง พร้อมย้าย `world.navies[prevId].navalBaseCityId`, `world.ships` และ `csg.homePortX/Y` ไปยังเมืองท่าชายฝั่งที่เหลือของรัฐนั้น
- ใน `updateActiveConvoys` (`L1967`): ตรวจ `if (targetNode.stateId !== cv.stateId)` ให้ยกเลิก/หันหัวเรือกลับฐานเดิม (หรือจำลองการถูกยึดขบวนลำเลียงพร้อมบันทึกเหตุการณ์ชัดเจน) แทนการส่งมอบเสบียงให้ศัตรูอย่างเงียบๆ

---

### `R2W1-06-08` — `launchCarrierSortie` ไร้ผู้เสียชีวิต, ข้ามเรือรบในฐานทัพเรือ/เรือคุ้มกัน/เครื่องบินศัตรู, `fortressArmor` เป็นข้อมูลตาย, สเตลท์อมตะ 0% Loss และเครื่องบินลำสุดท้ายเป็นอมตะ
**ระดับความรุนแรง:** P2  
**ฟังก์ชันและตำแหน่งโค้ด:**
- `launchCarrierSortie` (`src/engine.js:2003-2117`)
- CSG `fortressArmor` (`src/engine.js:935, 969, 1003, 1037, 1071, 1105, 2410, 3898`)

**หลักฐานจากการรัน Node.js:**
```text
After 5 Ford sorties vs Fujian (SAM=9999):
  Fujian hullIntegrity: 80
  Fujian escorts unchanged? true
  Fujian embarkedAircraft unchanged? true
  Fujian supplies unchanged? true

After Ford sortie vs NAVB_CN_YULIN:
  Naval base ships unchanged? true (DDG_ArleighBurke: 2, FFG_Constellation: 3, SSK_Soryu: 2)
  Naval base troops unchanged? true 18000 -> 18000

Newly commissioned CSG (24 F35C + 4 E2D) vs SAM=50,000 over 5 sorties -> lostPlanes: 0
Non-stealth CSG with 1 of each model (total 4) vs SAM=9999 -> lostPlanes: 0 AC after: {"Rafale_M":1,"FA18E_SuperHornet":1,"E2D_Hawkeye":1,"MH60R_Seahawk":1}
```

**สาเหตุรากเหง้า (Root Cause):**
1. **ไร้ผู้เสียชีวิตและไม่แตะเรือรบ/เรือคุ้มกัน:** เมื่อ CSG โจมตี CSG ศัตรู (`L2059-2062`) ลดเฉพาะ `hullIntegrity` ไม่หักลูกเรือ (`crew`), ไม่ทำลายเรือคุ้มกัน (`escorts`), ไม่ทำลายเครื่องบินบนดาดฟ้าศัตรู (`embarkedAircraft`), และไม่เคยนำค่า `fortressArmor` ของเป้าหมายมาหักลบความเสียหาย ส่วนเมื่อโจมตีฐานทัพเรือ (`L2071`) ลูปวนเฉพาะ `['tanks', 'artillery', 'airDefense', 'aircraft']` **ข้ามหมวด `'ships'` และไม่ลด `targetNode.troops`**
2. **สูตรความสูญเสียเครื่องบินฝ่ายรุกมีช่องโหว่อมตะ 2 ชั้น:**
   - **Stealth Invincibility (`L2031, L2086`):** เครื่องบินสเตลท์ให้ `stealthFactor += committed * 1.5` ขณะที่เงื่อนไขเสียเครื่องบินตรวจ `stealthFactor < sortieCount * 0.8` ดังนั้น CSG ใดที่มีสัดส่วนเครื่องบินสเตลท์ `>= 54%` (เช่น CSG ที่ต่อใหม่จาก `COMMISSION_NEW_CARRIER` ที่มี `24 F35C + 4 E2D`) จะมี `stealthFactor >= sortieCount * 0.8` เสมอ ส่งผลให้ **ไม่เสียเครื่องบินเลยแม้แต่ลำเดียว (0% Loss) แม้โจมตีเป้าหมายที่มี `airDefenseRating = 50,000`**
   - **Last-Aircraft Invincibility (`L2087`):** ตัวกรอง `csg.embarkedAircraft[m] > 1` ทำให้เครื่องบินลำสุดท้ายของทุกรุ่นไม่มีวันถูกยิงตก และถึงแม้จะผ่านเงื่อนไขก็สูญเสียได้สูงสุดแค่ `1` ลำต่อ Sortie โดยหักเฉพาะ `strikeModels[0]` เสมอ

**แนวทางแก้ไข (Fix Recommendation):**
- เพิ่ม `'ships'` ในลูปทำลายยุทโธปกรณ์ฐานทัพเรือ (`L2071`), เพิ่มการหัก `troops`/ลูกเรือและโอกาสสร้างความเสียหายแก่ `escorts` และ `embarkedAircraft` ของ CSG เป้าหมาย, และนำ `fortressArmor` มาเป็นตัวหารลดความเสียหายตัวเรือ
- เปลี่ยนสูตรความสูญเสียเครื่องบินฝ่ายรุกเป็นแบบต่อเนื่องตามอัตราส่วน `targetSAMRating / (strikePower + stealthFactor * 25)` ที่สามารถสูญเสียได้หลายลำเมื่อฝ่าแนวป้องกันหนาแน่น และเปลี่ยนตัวกรองเป็น `> 0` เพื่อไม่ให้เครื่องบินลำสุดท้ายเป็นอมตะ

---

### `R2W1-06-09` — `executeLogisticsInterdiction(..., 'naval_blockade')` ไม่มีเงื่อนไขตรวจสอบชายฝั่ง กำลังเรือ หรือสถานะสงคราม — รัฐไร้ทะเลสามารถปิดล้อมทางทะเลใส่รัฐไร้ทะเลในยามสงบได้
**ระดับความรุนแรง:** P2  
**ฟังก์ชันและตำแหน่งโค้ด:**
- `executeLogisticsInterdiction` (`src/engine.js:9731-9757`)

**หลักฐานจากการรัน Node.js:**
```text
1. Landlocked MN naval_blockade on landlocked AT:
{"ok":true,"interdictionPct":16,"narrative":"💥🚂 [ปฏิบัติการตัดสายส่งกำลังบำรุง — Logistics Interdiction] มองโกเลีย (Mongolia Steppe State) เปิดปฏิบัติการการปิดล้อมท่าเรือและเส้นทางลำเลียงทางทะเลต่อ ออสเตรียและสมาพันธรัฐสวิส (Austria & Alpine Confederation) ส่งผลให้ประสิทธิภาพสายส่งกำลังบำรุงของ AUT ลดลง -16% และคลังเชื้อเพลิง/กระสุนแนวหน้าลดฮวบ!"}
```

**สาเหตุรากเหง้า (Root Cause):**
ฟังก์ชัน `executeLogisticsInterdiction` (`L9731-9757`) ตรวจสอบเพียงว่า `atk` และ `def` มีตัวตนใน `world.states` (`L9734`) จากนั้นหัก `logisticsInterdictionPct +16%` และลดเชื้อเพลิง/กระสุนของค่ายเป้าหมายทันที **โดยไม่มีการตรวจสอบสำหรับ `method === 'naval_blockade'` ว่า:**
1. รัฐผู้โจมตี (`atk`) มีกำลังทางเรือจริง (`navalPower > 0` หรือมีเรือรบ/CSG)
2. รัฐเป้าหมาย (`def`) ไม่ใช่รัฐไร้ทางออกทะเล (มีเมืองท่าชายฝั่งจริง)
3. ทั้งสองรัฐอยู่ในภาวะสงครามจริง (`War`)

**แนวทางแก้ไข (Fix Recommendation):**
- เพิ่ม Guard ใน `executeLogisticsInterdiction` เมื่อ `method === 'naval_blockade'`: บังคับให้ `atk` ต้องมีกำลังทางเรือใช้งานได้, `def` ต้องมีเมืองท่าชายฝั่ง (`hasCoastalPort`), และต้องอยู่ในภาวะสงคราม (`relOf(world, attackerStateId, targetStateId).status === 'War'`)

---

### `R2W1-06-10` — ผู้บัญชาการกองเรือ CSG ที่เสียชีวิตแล้ว (`alive = false`) ยังคงสั่งการ Sortie และสะสมค่าประสบการณ์รบได้
**ระดับความรุนแรง:** P3  
**ฟังก์ชันและตำแหน่งโค้ด:**
- `launchCarrierSortie` (`src/engine.js:2107-2113`)

**หลักฐานจากการรัน Node.js:**
```text
Dead admiral sortie ok: true dead admiral alive: false combatExp: 21 -> 24
```

**สาเหตุรากเหง้า (Root Cause):**
ใน `launchCarrierSortie` (`L2107-2113`) โค้ดดึง `const cmd = world.npcs[csg.commanderId];` แล้วตรวจสอบเพียง `if (cmd)` โดยไม่ตรวจ `cmd.alive` ทำให้หากผู้บัญชาการกองเรือเสียชีวิตแล้วแต่ `csg.commanderId` ยังไม่ถูกแทนที่ (หรือถูกเรียกสั่งการโดยตรง) เอนจินจะยังคงเพิ่ม `cmd.experience.combatExp`, `cmd.meritScore`, เขียน `cmd.lastDecisionText`, และบันทึกความทรงจำ (`recordNPCMemory`) ให้กับ NPC ที่ตายไปแล้ว

**แนวทางแก้ไข (Fix Recommendation):**
- แก้เงื่อนไขที่ `L2108` เป็น `if (cmd && cmd.alive)` และหากพบว่า `csg.commanderId` ชี้ไปยัง NPC ที่เสียชีวิตหรือเกษียณ ให้เรียกกลไกแต่งตั้งผู้บัญชาการกองเรือคนใหม่ (`CARRIER_ADMIRAL`) ทดแทนโดยอัตโนมัติ
