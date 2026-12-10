# รายงานการตรวจสอบเชิงลึก รอบที่ 2 (Pass-2 Deep Forensic Re-Audit) — R2W1-07: Logistics, Stockpiles, Defense Industry & Arms Convoys

**โปรเจกต์:** World 2026 v2.7.1 (`/working_dir/c_e0709140ac013b10/world2026_dev/`)  
**ผู้ตรวจสอบ:** Auditor R2W1-07 (Read-Only Forensic Audit)  
**วันที่ตรวจสอบ:** 2026-12-10  
**การคัดกรองซ้ำซ้อน (Deduplication):** ตรวจสอบเทียบกับ `W1_07_logistics_stockpiles_arms.md` (12 รายการ: `W1-07-01..12`) และ `W1R_07_logistics_stockpiles_arms.md` (9 รายการ: `W1R-07-01..09`) แล้ว — **ข้อค้นพบทั้ง 9 รายการด้านล่างเป็นข้อค้นพบใหม่ 100% ไม่ซ้ำซ้อนกับรอบก่อน**

---

## สรุปภาพรวมข้อค้นพบใหม่ (Executive Summary)

| รหัส | หัวข้อข้อค้นพบ | ระดับความรุนแรง | หมวดหมู่ |
| :--- | :--- | :---: | :--- |
| `R2W1-07-01` | Phantom Combat Attrition: `executeTacticalBattle` ไม่หักยุทโธปกรณ์และกำลังพลจริงออกจากคลังค่าย/กองทัพ และ `updateFieldArmies` เสกทหารฟื้นคืนจากอากาศ | **P0** | Combat Attrition / Conservation |
| `R2W1-07-02` | Supply Burn Floor-Inversion (`Math.max(100/200, ...)`) & Falsy-Zero (`\|\| 1000`): การรบ การโจมตีจากเรือบรรทุกเครื่องบิน และเหตุกบฏติดอาวุธกลับ "เติมเสบียง" ให้ค่ายว่างเปล่า | **P0** | Logic Inversion / Non-Organic Resupply |
| `R2W1-07-03` | อัตราเผาผลาญกระสุน-เชื้อเพลิงในการรบไม่สเกลตามขนาดกองทัพ/ชนิดยุทโธปกรณ์ + ไม่มีระบบเผาผลาญ `spareParts` ทั้งเอนจิน (Monotonic Leak) + ไม่หักน้ำมัน/อาวุธจาก CSG | **P1** | Burn-Rate Math / Conservation Leak |
| `R2W1-07-04` | วงจรชีวิตขบวนขนส่งและสินทรัพย์ทหารเมื่อรัฐล่มสลาย/ถูกผนวก/สงบศึกกลางทาง ทิ้งขบวน-CSG-บริษัทกำพร้า และส่งมอบอาวุธให้ผู้ยึดครอง | **P1** | Convoy Lifecycle / State Collapse |
| `R2W1-07-05` | มาตรการ `tradeWarV230` (`TECH_EXPORT_CONTROL` / `FULL_EMBARGO` หมวดอาวุธ) ไร้ผลบังคับใช้ + บริษัทกลาโหมทำเงินส่งออกพุ่งเกือบ 2 เท่าภายใต้ Embargo + `offer_weapons` เมินผลล้มเหลว | **P1** | Arms Licensing & Embargo Enforcement |
| `R2W1-07-06` | ไม่มีระบบแปรรูปโรงงานพลเรือนสู่เศรษฐกิจสงคราม (Civilian-to-War Factory Conversion): `city.facilities` และ `militaryIndustry` ถูกแช่แข็งถาวรแม้ทำสงคราม 180 วัน | **P1** | Defense Industry / War Economy |
| `R2W1-07-07` | คณิตศาสตร์ระยะทางสายส่งกำลังและ Interdiction บิดเบี้ยว: เพดาน 8 วันทั่วโลก, เรือ Oiler วาร์ปไล่ตาม CSG, `routeEff > 1.0` ไร้ระยะทาง และคันเร่ง `logisticsDirty` 40 วัน | **P2** | Supply Line Distance & Interdiction Math |
| `R2W1-07-08` | `COMMISSION_NEW_CARRIER` เสกกองเรือบรรทุกเครื่องบินครบชุดพร้อมเสบียง 9,200 หน่วยใน 1 วัน โดยไม่ตรวจท่าเรือ/อู่ต่อเรือ (รัฐไร้ทางออกทะเลสร้างได้) | **P2** | Defense Production / Non-Organic Spawn |
| `R2W1-07-09` | จุดเสี่ยง Crash (`TypeError`) ใน `stepDay` เมื่อ `camp.stateId` ขาดจาก `world.states` และเพดานความจุคลังเมือง (`city.fuelStorage/ammoStorage/sparePartsStorage`) เป็น Dead Variables | **P2** | Stability / Storage Cap Conservation |

**สรุปจำนวนตามระดับความรุนแรง:** **P0:** 2 | **P1:** 4 | **P2:** 3 | **P3:** 0 (**รวม 9 รายการใหม่ที่ยืนยันด้วย Node.js**)

---

## รายละเอียดข้อค้นพบใหม่ที่ยืนยันแล้ว (Verified New Forensic Findings)

### `R2W1-07-01` — Phantom Combat Attrition: `executeTacticalBattle` ไม่หักยุทโธปกรณ์และกำลังพลจริงออกจากคลังค่าย/กองทัพ และ `updateFieldArmies` เสกทหารฟื้นคืนจากอากาศ

**ระดับความรุนแรง:** P0

- **ฟังก์ชันและตำแหน่งที่พบ:**
  - `executeTacticalBattle` (`src/engine.js:5650-5685`, `5743-5783`)
  - `postBattleEffects` (`src/engine.js:7157-7177`)
  - `updateFieldArmies` (`src/engine.js:7153`)
  - Wrapper v1.60 (`src/engine.js:7878-7883`) และ Wrapper v2.00 (`src/engine.js:12567-12587`)
- **หลักฐานการทดสอบด้วย Node.js (Verified Evidence):**
  จำลองการรบความเข้มข้นสูง 15 สมรภูมิติดต่อกันระหว่าง `US` และ `CN` ด้วย `Engine.executeTacticalBattle(w, war, 0)`:
  ```text
  15 Tactical Battles logged casualtiesTotal:
    US: { kia: 6687, wounded: 16049, missing: 955, captured: 266, tanksLost: 156, vehiclesLost: 236, aircraftLost: 29, shipsLost: 0 }
    CN: { kia: 15466, wounded: 38668, missing: 1160, captured: 3214, tanksLost: 343, vehiclesLost: 564, aircraftLost: 72, shipsLost: 0 }
  US Camp Equipment BEFORE: { tanks: 160, apcs: 220, aircraft: 101 } -> AFTER: { tanks: 160, apcs: 220, aircraft: 101 }
  CN Camp Equipment BEFORE: { tanks: 160, apcs: 220, aircraft: 103 } -> AFTER: { tanks: 160, apcs: 220, aircraft: 103 }
  US Camp Troops    BEFORE: 49500 -> AFTER: 49500
  ```
  แม้รายงานสงครามบันทึกว่าฝ่าย `CN` สูญเสียรถถังไปถึง **343 คัน** (มากกว่าคลังรถถังทั้งหมดที่มีอยู่ 160 คันเกิน 2 เท่า!) แต่รถถัง ยานเกราะ เครื่องบิน และกำลังพลในค่ายจริงของทั้งสองฝ่าย **ไม่ลดลงแม้แต่ 1 หน่วย**
- **สาเหตุหลัก (Root Cause):**
  1. `executeTacticalBattle` สุ่มคำนวณ `tanksDestroyedA/B`, `vehiclesDestroyedA/B`, `aircraftLostA/B`, `shipsDamagedA/B` (`L5661-5669`) แล้วนำไปเขียนลง `battle.equipmentLosses` (`L5747-5750`) และสะสมลง `war.casualtiesTotal` (`L5776-5783`) เท่านั้น แต่**ไม่มีโค้ดหักยุทโธปกรณ์เหล่านี้ออกจาก `campA.equipment`, `campB.equipment`, `city.equipment` หรือ `csg.embarkedAircraft`** เลย (ทั้งในฟังก์ชันหลักและใน wrapper ทั้ง 2 ชั้น)
  2. ด้านกำลังพล `postBattleEffects` (`L7170-7171`) หักเฉพาะ `faA.troops` / `faD.troops` ใน `world.fieldArmies` (โดยติดเพดานล่าง `Math.max(2000, ...)`) แต่ไม่หัก `camp.troops` หรือ `army.troops` ขณะเดียวกัน `updateFieldArmies` (`L7153`) ใช้สูตร `f.troops = Math.round(Math.min(f.initialTroops, f.troops + (world.tick % 5 === 0 ? 40 : 0)))` เสกทหารเพิ่ม `+40` นายทุก 5 วันจากอากาศโดยไม่ดึงกำลังพลสำรองจากค่ายหรือเมือง
- **แนวทางแก้ไข (Fix Recommendation):**
  1. สร้าง helper `deductCombatLossesFromNodes(world, stateId, losses)` เพื่อหัก `tanksDestroyed`, `vehiclesDestroyed`, `aircraftLost` ออกจากคลังค่ายแนวหน้า (และจำกัดยอดสูญเสียไม่ให้เกินจำนวนที่มีจริง) รวมถึงหัก `kia + captured` ออกจาก `camp.troops` และ `army.troops` จริง
  2. เปลี่ยนการเติมกำลังพลของ `fieldArmies` ที่ `L7153` ให้เบิกโอนกำลังพลจาก `homeCampId` จริง (ลด `camp.troops` เท่ากับจำนวนที่เติมเข้า `fieldArmy`) แทนการเสกฟรีทุก 5 วัน

---

### `R2W1-07-02` — Supply Burn Floor-Inversion (`Math.max(100/200, ...)`) & Falsy-Zero (`|| 1000`): การรบ การโจมตีจากเรือบรรทุกเครื่องบิน และเหตุกบฏติดอาวุธกลับ "เติมเสบียง" ให้ค่ายว่างเปล่า

**ระดับความรุนแรง:** P0

- **ฟังก์ชันและตำแหน่งที่พบ:**
  - `executeTacticalBattle` (`src/engine.js:5678-5683`)
  - `executeArbiterAction` case `'CONDUCT_FRONTLINE_OPERATION'` (`src/engine.js:2357-2359`)
  - `launchCarrierSortie` (`src/engine.js:2066-2067`)
  - `stepDay` — carrier movement burn (`src/engine.js:2760`) & monthly rations burn (`src/engine.js:2803`)
  - `runSeparatismMonthlyCycleV250` — ARMED insurgency drain (`src/engine.js:27922-27924`)
- **หลักฐานการทดสอบด้วย Node.js (Verified Evidence):**
  ```text
  1. Floor-Inversion Battle (campUS started at ammo=0, fuel=0) -> AFTER executeTacticalBattle: { ammo: 100, fuel: 100 }
  2. Floor-Inversion Carrier Strike (campCN started at ammo=10, fuel=10) -> AFTER launchCarrierSortie: { ammo: 100, fuel: 100 }
  3. ARMED Insurgency Falsy-Zero (L27922-27924 on empty camp 0/0/0) -> AFTER: { fuel: 990, ammo: 990, rations: 990 }
  4. Monthly Rations Floor-Inversion (L2803 on empty camp rations=0) -> Math.max(200, 0 - burn) refills to >= 200 (640 after 30d with redistribution)
  ```
- **สาเหตุหลัก (Root Cause):**
  1. จุดตัดเสบียงทั้ง 5 แห่งใช้ `Math.max(FLOOR, current - burn)` (เช่น `Math.max(100, campA.supplies.ammo - ammoConsumedA)`, `Math.max(100, targetNode.supplies.fuel - supplyDmg)`, `Math.max(200, camp.supplies.rations - ...)`) แทนที่จะเป็น `Math.max(0, ...)` ส่งผลให้ค่าย/เรือบรรทุกเครื่องบิน**ไม่มีวันเสบียงหมดถึง 0** และหากค่ายมีเสบียงต่ำกว่า `100` (หรือ `200` สำหรับ rations) การเข้าสู่สมรภูมิ การโดนเครื่องบินรบถล่ม หรือการกินเสบียงรายเดือนจะกลับด้านตรรกะเป็นการ**เสกเสบียงเติมกลับขึ้นมาที่ 100/200** ทันที
  2. ในเหตุกบฏติดอาวุธ (`L27922-27924`) ใช้ `(cp.supplies.fuel || 1000) * 0.99` ซึ่งเป็น **JavaScript Falsy-Zero Bug**: เมื่อคลังเหลือ `0`, นิพจน์ `0 || 1000` จะประเมินเป็น `1000` แล้วคูณ `0.99` ได้ `990` กลายเป็นว่าเหตุกบฏติดอาวุธเสกน้ำมัน กระสุน และอาหารจาก `0` พุ่งเป็น `990` หน่วยในพริบตา
- **แนวทางแก้ไข (Fix Recommendation):**
  1. เปลี่ยนเพดานล่างของการเผาผลาญ/ความเสียหายทั้งหมดใน `L2066-2067`, `L2357-2359`, `L2760`, `L2803`, `L5678-5683` เป็น `Math.max(0, ...)` เพื่อให้ค่ายสามารถขาดแคลนจนเป็น `0` ได้จริงตามหลักโลจิสติกส์
  2. แก้ `L27922-27924` ให้ใช้ Nullish Coalescing (`cp.supplies.fuel ?? 0`) และ `Math.max(0, Math.round((cp.supplies.fuel ?? 0) * 0.99))` เพื่อไม่ให้ค่า `0` ถูกตีความเป็น `1000`

---

### `R2W1-07-03` — อัตราเผาผลาญกระสุน-เชื้อเพลิงในการรบไม่สเกลตามขนาดกองทัพ/ชนิดยุทโธปกรณ์ + ไม่มีระบบเผาผลาญ `spareParts` ทั้งเอนจิน (Monotonic Leak) + ไม่หักน้ำมัน/อาวุธจาก CSG

**ระดับความรุนแรง:** P1

- **ฟังก์ชันและตำแหน่งที่พบ:**
  - `executeTacticalBattle` (`src/engine.js:5630-5644`, `5671-5684`)
  - `EQUIPMENT_CATALOG` & `EXTRA_EQUIPMENT_V170` (`src/engine.js:89-121`, `7911-7914`)
  - `runEconomicSupplyNetworkCycle` (`src/engine.js:9605`), `executeArbiterAction` (`src/engine.js:2473`)
- **หลักฐานการทดสอบด้วย Node.js (Verified Evidence):**
  1. จากการรบ 15 สมรภูมิ (`US` vs `CN`) ที่มี `csgUS` ร่วมรบและบันทึก `airSortiesA` ในทุกสมรภูมิ:
     ```text
     US Camp spareParts BEFORE: 1100 -> AFTER 15 battles: 1100 (0 consumed)
     US CSG aviationFuel/airOrdnance BEFORE: 3200 / 2900 -> AFTER 15 battles: 3200 / 2900 (0 consumed)
     ```
  2. ตรวจสอบการอนุรักษ์มวลของ `spareParts` ทั่วโลก (รวมทุกเมือง + ทุกค่าย + ทุก CSG + ทุกขบวนขนส่ง) ตลอด 120 วัน:
     ```text
     Day 0   spareParts: { cities: 254030, camps: 123350, carriers: 6050, convoys: 0,   total: 383430 }
     Day 120 spareParts: { cities: 308352, camps: 117713, carriers: 7865, convoys: 500, total: 434430 }
     Net Global spareParts Delta: +51,000 (เพิ่มขึ้นทางเดียว ไร้การเผาผลาญตลอดทั้งเอนจิน)
     ```
  3. ตรวจสอบโค้ดทั้ง 41,565 บรรทัดพบว่าฟิลด์ `fuelUse`, `ammoUse`, `maintNeed`, `productionTimeDays` (81 จุดในตารางยุทโธปกรณ์) **ไม่เคยถูกอ่านไปใช้ในสูตรคำนวณใดเลยแม้แต่จุดเดียว**
- **สาเหตุหลัก (Root Cause):**
  1. `executeTacticalBattle` (`L5671-5674`) ใช้ตัวเลขสุ่มแบบคงที่ (`rng.int(240, 620)` และ `rng.int(280, 690)`) โดยไม่คูณด้วยจำนวนรถถัง/ยานเกราะ/กำลังพล, `durationHours`, `airSortiesA/B`, หรือระดับความรุนแรงสงคราม (`WAR_ESCALATION_LEVELS`) ทำให้กองทัพขนาดเล็กกับกองทัพมหาอำนาจเผาผลาญเสบียงเท่ากัน และหักจากค่ายแรกในพจนานุกรม (`Object.values(world.camps).find(c => c.stateId === stA.id)`) แทนค่ายใกล้แนวรบ รวมถึงไม่หัก `aviationFuel`/`airOrdnance` จาก `csgA`/`csgB`
  2. ไม่มีโค้ดส่วนใดในทั้ง `src/engine.js` ที่หัก `supplies.spareParts` จากการรบ การซ่อมบำรุง หรือการเดินเครื่องรายเดือน (`spareParts` มีการแก้ไขเพียง 7 จุด: โอนผ่านขบวนขนส่ง 4 จุด และเสกเพิ่ม 3 จุด) ส่งผลให้คลังอะไหล่ทั่วโลกเฟ้อขึ้นไม่สิ้นสุด
- **แนวทางแก้ไข (Fix Recommendation):**
  1. คำนวณ `ammoConsumed`, `fuelConsumed`, และ `sparePartsConsumed` ใน `executeTacticalBattle` จากผลรวม `(count * spec.ammoUse/fuelUse/maintNeed)` ของยุทโธปกรณ์ในค่ายแนวหน้า คูณด้วย `durationHours / 24` และระดับ `war.escalationLevel`
  2. หัก `aviationFuel` และ `airOrdnance` จาก `csgA`/`csgB` ตาม `airSortiesA`/`airSortiesB` เมื่อ CSG สนับสนุนการรบ และเพิ่มการเผาผลาญ `spareParts` รายเดือนตามจำนวนรถถัง/อากาศยาน/เรือในค่ายและ CSG

---

### `R2W1-07-04` — วงจรชีวิตขบวนขนส่งและสินทรัพย์ทหารเมื่อรัฐล่มสลาย/ถูกผนวก/สงบศึกกลางทาง ทิ้งขบวน-CSG-บริษัทกำพร้า และส่งมอบอาวุธให้ผู้ยึดครอง

**ระดับความรุนแรง:** P1

- **ฟังก์ชันและตำแหน่งที่พบ:**
  - `handleTotalConquest` (`src/engine.js:6653-6707`)
  - `absorbRebelState` (`src/engine.js:6541-6595`)
  - `endWarPeace` (`src/engine.js:6947-6968`)
  - `dispatchConvoy` (`src/engine.js:1923-1942`) และ `updateActiveConvoys` (`src/engine.js:1952-1998`)
- **หลักฐานการทดสอบด้วย Node.js (Verified Evidence):**
  1. **กรณีรัฐผู้ซื้อล่มสลายกลางทาง (`handleTotalConquest`):**
     ```text
     Convoy dispatched: { id: 'CONVOY_3885', stateId: 'TH', toId: 'CAMP_TH_SARABURI', hasSellerId: false, progress: 0 }
     After TH total conquest by CN -> TH.isExiled: true, targetCamp.stateId: 'CN', convoys remaining: 1
     After 10 days -> targetCamp (now owned by CN) ammo jumped: 2400 -> 3250 (CN ได้อาวุธสหรัฐฯ ที่ไทยจ่ายเงินซื้อไปฟรี!)
     US Total Conquest by CN -> US.isExiled: true, carriers still owned by exiled US: 2/2 ['CSG_US_FORD', 'CSG_US_REAGAN'], companies still owned by exiled US: 4/4
     ```
  2. **กรณีรัฐกบฏถูกผนวกกลางทาง (`absorbRebelState`):**
     ```text
     After absorbRebelState('ST_REB1' -> 'TH'):
       state 'ST_REB1' exists: false
       convoy still in world.convoys: true (convoy.stateId: 'ST_REB1')
       CAMP_REB1 new owner: 'TH'
     After 10 days -> CAMP_REB1 (owned by TH) ammo jumped: 500 -> 2683
     ```
  3. **กรณีสงบศึกกลางทาง (`endWarPeace`):**
     ```text
     CN logisticsInterdictionPct before endWarPeace: 34 -> after endWarPeace: 34 (ไม่รีเซ็ตและไม่เรียกคืนขบวนแนวหน้า)
     ```
- **สาเหตุหลัก (Root Cause):**
  1. `handleTotalConquest` โอนเฉพาะ `world.camps` ให้ผู้ชนะ (`L6676-6681`) และลบ `world.fieldArmies` (`L6682-6684`) แต่**ลืมจัดการ `world.convoys`, `world.carriers`, และ `world.companies`** ส่งผลให้กองเรือบรรทุกเครื่องบินและบริษัทกลาโหมค้างอยู่กับรัฐลี้ภัยตลอดกาล ส่วนขบวนอาวุธที่กำลังเดินทางอยู่ก็วิ่งเข้าไปส่งให้ค่ายที่ตกเป็นของผู้ยึดครองแล้ว
  2. `absorbRebelState` ลบ `world.states[stId]` (`L6590`) แต่ไม่กวาดล้าง `world.convoys` ที่มี `cv.stateId === stId` ทำให้ขบวนค้างด้วย `stateId` ที่ไม่มีอยู่จริงแล้ว
  3. `dispatchConvoy` (`L1923-1942`) ไม่บันทึก `sellerStateId` หรือ `warId` ไว้ในอ็อบเจกต์ขบวน ทำให้หากรัฐผู้ขายล่มสลาย ประกาศสงครามกับผู้ซื้อ หรือคว่ำบาตรระหว่างขนส่ง ระบบไม่สามารถยกเลิกหรือเรียกกลับขบวนได้
  4. `endWarPeace` (`L6947-6968`) ไม่รีเซ็ต `logisticsInterdictionPct` หรือตรวจสอบขบวนส่งกำลังบำรุงสงคราม
- **แนวทางแก้ไข (Fix Recommendation):**
  1. เพิ่มฟิลด์ `sellerStateId` และ `warId` ใน `dispatchConvoy` และตรวจสถานะผู้ซื้อ/ผู้ขาย (`!isExiled`, ไม่เป็น `War`, ไม่มี `FULL_EMBARGO`) ในทุก tick ของ `updateActiveConvoys` หากผิดเงื่อนไขให้ตีกลับต้นทางหรือยกเลิกพร้อมคืนคลัง
  2. ใน `handleTotalConquest` และ `absorbRebelState` ให้จัดการ `world.convoys` (ยกเลิก/เปลี่ยนเส้นทาง), `world.carriers` (ปลดประจำการ/ลี้ภัยไปท่าเรือ host หรือถูกยึดตามความเหมาะสม), และ `world.companies` (โอนตามเมืองที่ตั้งหรือปิดกิจการ) ให้ครบถ้วน
  3. ใน `endWarPeace` ให้ลด/รีเซ็ต `logisticsInterdictionPct` ที่เกิดจากคู่สงครามที่เพิ่งสงบศึก

---

### `R2W1-07-05` — มาตรการ `tradeWarV230` (`TECH_EXPORT_CONTROL` / `FULL_EMBARGO` หมวดอาวุธ) ไร้ผลบังคับใช้ + บริษัทกลาโหมทำเงินส่งออกพุ่งเกือบ 2 เท่าภายใต้ Embargo + `offer_weapons` เมินผลล้มเหลว

**ระดับความรุนแรง:** P1

- **ฟังก์ชันและตำแหน่งที่พบ:**
  - `TRADE_LADDER_V230` & `TRADE_SECTORS_V230` (`src/engine.js:18120-18138`)
  - `executeInternationalArmsDeal` (`src/engine.js:4099-4157`)
  - `runEconomicSupplyNetworkCycle` (`src/engine.js:9609-9612`)
  - `executeDiplomaticAction20` case `'offer_weapons'` (`src/engine.js:11859-11864`)
- **หลักฐานการทดสอบด้วย Node.js (Verified Evidence):**
  1. **Arms Deal ทะลุ Level-5 Full Embargo:**
     ตั้งมาตรการ `tradeWarV230` ระดับ 5 `FULL_EMBARGO` หมวด `'อาวุธและยุทโธปกรณ์'` จาก `US` ต่อ `RU` แล้วเรียก `Engine.executeInternationalArmsDeal(w, 'RU', 'US')` -> ผลลัพธ์: **`ok: true` (ซื้อขายสำเร็จ 100%)**
  2. **บริษัทกลาโหมทำรายได้ส่งออกพุ่งภายใต้ 6x Full Embargo + ปิดล้อมทางทะเล:**
     ตั้ง `FULL_EMBARGO` ระดับ 5 จาก 6 มหาอำนาจ (`US/DE/FR/GB/JP/KR`) พร้อม `blockadedBy = 'US'` ต่อ `RU` แล้วรัน 35 วัน:
     ```text
     BEFORE: UralVagon-Almaz { cap: 54, expRev: 6.5 }, UAC/Sevmash { cap: 58, expRev: 7.0 }
     AFTER : UralVagon-Almaz { cap: 51.102, expRev: 11.97 }, UAC/Sevmash { cap: 53.712, expRev: 13.2 }
     ```
     รายได้ส่งออกอาวุธ (`exportRevenueB`) กลับพุ่งขึ้นเกือบ 2 เท่าและยังปันผลภาษีเข้าคลังรัฐ `st.treasuryB += co.exportRevenueB * 0.04` ตามปกติ!
  3. **`offer_weapons` เมินค่าล้มเหลว (`{ ok: false }`):**
     ทดสอบ `executeDiplomaticAction20(w, 'US', 'RU', 'offer_weapons')` ขณะที่ `RU` มีเงิน `$0B` และถูกปิดล้อมทางทะเล:
     ```text
     offer_weapons on bankrupt+blockaded RU:
       returnedOk: true, convoysAdded: 0, milDepBefore: 10 -> milDepAfter: 22, scoreBefore: 36 -> scoreAfter: 43
     ```
     แม้ไม่มีขบวนอาวุธถูกส่งออกแม้แต่ชิ้นเดียว แต่ความสัมพันธ์และ `militaryDependency` กลับเพิ่มขึ้นและระบบบันทึกพงศาวดารว่าส่งมอบอาวุธสำเร็จ
- **สาเหตุหลัก (Root Cause):**
  1. ระบบควบคุมการส่งออก/คว่ำบาตร v2.3.0 (`world.tradeWarV230.measures` ระดับ 3 `TECH_EXPORT_CONTROL`, ระดับ 4 `FINANCIAL_SANCTIONS`, ระดับ 5 `FULL_EMBARGO` และหมวด `'อาวุธและยุทโธปกรณ์'`) ไม่เคยถูกเชื่อมต่อเข้ากับ `executeInternationalArmsDeal` หรือ `runEconomicSupplyNetworkCycle` เลย (ไม่มีระบบ Export Licensing Check)
  2. `runEconomicSupplyNetworkCycle` (`L9611-9612`) คำนวณ `co.exportRevenueB = rnd1(co.capitalB * 0.14)` โดยไม่หักลดตามจำนวนมาตรการคว่ำบาตรระดับ 3–5 หรือสถานะ `blockadedBy`
  3. `executeDiplomaticAction20` (`L11860`) เรียก `executeInternationalArmsDeal(world, B.id, A.id)` โดยไม่เก็บค่าคืน (`const dealRes = ...`) และไม่ตรวจสอบ `if (!dealRes.ok) return dealRes;`
- **แนวทางแก้ไข (Fix Recommendation):**
  1. สร้างฟังก์ชัน `checkArmsExportLicense(world, sellerId, buyerId)` เพื่อตรวจ `world.tradeWarV230.measures` (ห้ามขายหากมีระดับ ≥ 3 จาก `sellerId` ต่อ `buyerId` หรือมี `FULL_EMBARGO` หมวดอาวุธ รวมถึงตรวจการคว่ำบาตรพหุภาคี) และเรียกใช้ใน `executeInternationalArmsDeal`
  2. ใน `runEconomicSupplyNetworkCycle` (`L9611`) ให้ลดทอน `co.exportRevenueB` ตามจำนวนมาตรการ `tradeWarV230` ระดับ ≥ 3 และสถานะ `blockadedBy` (ลดสูงสุด 80–95% เมื่อถูกปิดล้อมทางทะเล + Full Embargo)
  3. ใน `executeDiplomaticAction20` (`L11859-11864`) ให้ตรวจสอบ `const res = executeInternationalArmsDeal(world, B.id, A.id); if (!res.ok) return res;` ก่อนปรับความสัมพันธ์และบันทึกข่าว

---

### `R2W1-07-06` — ไม่มีระบบแปรรูปโรงงานพลเรือนสู่เศรษฐกิจสงคราม (Civilian-to-War Factory Conversion): `city.facilities` และ `militaryIndustry` ถูกแช่แข็งถาวรแม้ทำสงคราม 180 วัน

**ระดับความรุนแรง:** P1

- **ฟังก์ชันและตำแหน่งที่พบ:**
  - `ensureCityDeepProfileV170` (`src/engine.js:8613-8626`)
  - `ensureStateDeepProfileV170` (`src/engine.js:8429`)
  - `runEconomicSupplyNetworkCycle` (`src/engine.js:9538-9572`)
  - `budgetAllocation.military` (`src/engine.js:9713`, `38330`)
- **หลักฐานการทดสอบด้วย Node.js (Verified Evidence):**
  บังคับสงครามเต็มรูปแบบระหว่าง `DE` และ `RU` เป็นเวลา **180 วัน** แล้ววัดโครงสร้างโรงงานและดัชนีอุตสาหกรรมกลาโหมก่อน-หลัง:
  ```text
  DE Facilities/MilInd BEFORE 180d War: { tankFac: 3, aeroFac: 2, shipyard: 2, indZone: 8, milInd: 91 }
  DE Facilities/MilInd AFTER  180d War: { tankFac: 2, aeroFac: 1, shipyard: 0, indZone: 3, milInd: 91 }
  RU Facilities/MilInd BEFORE 180d War: { tankFac: 5, aeroFac: 3, shipyard: 3, indZone: 15, milInd: 92 }
  RU Facilities/MilInd AFTER  180d War: { tankFac: 6, aeroFac: 4, shipyard: 5, indZone: 20, milInd: 92 }
  ```
  - แม้ `DE` จะสูญเสียเมืองอุตสาหกรรมไปถึง 5 เมืองและสูญเสียอู่ต่อเรือทั้งหมด (`shipyard: 2 -> 0`) แต่ `DE.industrialSectors.militaryIndustry` ยังคง **แช่แข็งที่ `91`** (และ `RU` แช่แข็งที่ `92` แม้จะยึดโรงงานเพิ่มได้ 5 เมือง)
  - ไม่มีการแปรรูป `industrialZones` พลเรือนเป็น `tankFactory` / `aircraftFactory` / โรงงานกระสุนเลยแม้แต่แห่งเดียวตลอด 180 วัน (จากการสแกนโค้ด 41,565 บรรทัด พบคำว่า `tankFactory`/`aircraftFactory`/`shipyard` เพียง 6 บรรทัด: 3 บรรทัดกำหนดค่าเริ่มต้นที่ `L8618-8620` และ 3 บรรทัดนับเข้า Dead Variables ที่ `L9552-9554`)
- **สาเหตุหลัก (Root Cause):**
  1. `city.facilities` (`tankFactory`, `aircraftFactory`, `shipyard`, `industrialZones`) ถูกกำหนดเป็น boolean คงที่ครั้งเดียวตอนสร้างเมือง ไม่มี state machine ของเศรษฐกิจสงคราม (`warEconomyMode` / `mobilizationLevel`) ที่แปรรูปโรงงานพลเรือนมาผลิตยุทโธปกรณ์และกระสุนเมื่อรัฐเข้าสู่สงครามยืดเยื้อ (แลกกับผลผลิตพลเรือน/GDP ลดลงและเงินเฟ้อสูงขึ้น)
  2. `st.industrialSectors.militaryIndustry` ถูกกำหนดครั้งเดียวที่ `L8429` และไม่เคยอัปเดตตามการสูญเสียเมืองโรงงาน การยึดครอง หรือสัดส่วนงบกลาโหม (`st.budgetAllocation.military`) ซึ่งปัจจุบันมีผลแค่ `mr.training` (`L9713`) และแรงหนุนสตาร์ทอัพ v2.7.0 (`L38330`) เท่านั้น
- **แนวทางแก้ไข (Fix Recommendation):**
  1. เพิ่มกลไก **War Economy Conversion** ใน `runEconomicSupplyNetworkCycle`: เมื่อรัฐติดสงครามและ `budgetAllocation.military >= 0.34` หรือคลังกระสุน/ยุทโธปกรณ์ต่ำ ให้สามารถแปรรูปเมืองที่มี `facilities.industrialZones` เป็นโรงงานผลิตอาวุธ/กระสุนชั่วคราว (เพิ่มผลผลิต `ammo`/`spareParts`/`tanks` แต่ลด `c.commerce`/`c.economy` และเพิ่ม `warExhaustion`/เงินเฟ้อ) และคืนสภาพหลังสงบศึก
  2. คำนวณ `st.industrialSectors.militaryIndustry` แบบไดนามิกทุก 30 วันจากจำนวน `tankFactory`, `aircraftFactory`, `shipyard`, `industrialZones` ที่รัฐครอบครองจริง (ไม่ถูกยึดครอง) ร่วมกับ `supplyChainHealthPct`

---

### `R2W1-07-07` — คณิตศาสตร์ระยะทางสายส่งกำลังและ Interdiction บิดเบี้ยว: เพดาน 8 วันทั่วโลก, เรือ Oiler วาร์ปไล่ตาม CSG, `routeEff > 1.0` ไร้ระยะทาง และคันเร่ง `logisticsDirty` 40 วัน

**ระดับความรุนแรง:** P2

- **ฟังก์ชันและตำแหน่งที่พบ:**
  - `dispatchConvoy` (`src/engine.js:1916-1922`)
  - `updateActiveConvoys` (`src/engine.js:1955-1964`)
  - `stepDay` (`src/engine.js:2774`, `2797-2809`)
  - `runMilitaryReadinessAndBaseLogisticsCycle` (`src/engine.js:9691-9698`, `9724-9726`)
- **หลักฐานการทดสอบด้วย Node.js (Verified Evidence):**
  ```text
  1. Distance Ceiling: US->JP dist = 627.2px -> ticks = 8 (ถูกตัดเพดานที่ 8 วันเท่ากับระยะ 225px!)
  2. CSG Homing Warp: Oiler CONVOY_3889 (startDist=148.1px, stepPerTick=0.1667) ยังคง stepPerTick=0.1667 แม้ CSG วาร์ปหนีไปไกลกว่า 600px กลางทาง
  3. Unbounded routeEff: CITY_TH_NKI (rail=5, road=94) -> routeEff = 1.252 (> 100%), CITY_SG_SIN -> 1.184 โดยไม่คำนวณระยะทางจริงระหว่างเมืองกับค่าย
  4. 40-Day Throttle: ค่าย US ขาดแคลน (ammo=200, fuel=200) และตั้ง US.logisticsDirty=true แต่หลังผ่านไป 30 วัน (tick 35) _lastLogisticsEvalTick ยังค้างที่ 11 และ US.logisticsDirty ยังเป็น true ตลอดช่วง 24+ วัน
  ```
- **สาเหตุหลัก (Root Cause):**
  1. `dispatchConvoy` (`L1921`) ใช้ `Math.min(8, Math.ceil(dist / speedPerTick))` กดเวลาขนส่งข้ามทวีปให้ไม่เกิน 8 วันเสมอ และไม่นำ `logisticsInterdictionPct`, `rail`, `roadConnectivity`, หรือภูมิประเทศมาลดความเร็วขบวน
  2. `updateActiveConvoys` (`L1956-1963`) อัปเดตพิกัดปลายทาง `cv.toX/toY` ตาม CSG ที่เคลื่อนที่ แต่ไม่ปรับ `cv.stepPerTick` ทำให้เรือ Oiler สามารถเร่งความเร็วเหนือจริง (วาร์ป) ข้ามมหาสมุทรเพื่อไปให้ถึงตามกำหนดเดิมได้
  3. `routeEff` (`L9693`) ไม่ได้ `clamp(..., 0, 1)` และไม่หักลดตามระยะห่าง `Math.hypot(cp.x - linkedCity.x, cp.y - linkedCity.y)` ขณะที่ `stepDay` (`L2774`) ล็อกช่วงประเมินโลจิสติกส์ไว้ที่ `>= 40` วัน (`world.tick - (st._lastLogisticsEvalTick || -99) >= 40`) ซึ่งช้ากว่าจังหวะสงครามอย่างมาก (และ `camp.daysOfSupply` อัปเดตเพียงทุก 30 วันใน `L2797-2809`)
- **แนวทางแก้ไข (Fix Recommendation):**
  1. ขยายเพดาน `totalTicks` ใน `dispatchConvoy` ตามระยะทางจริง (เช่น `Math.min(35, ...)` สำหรับข้ามทวีป) และคูณตัวหน่วงจาก `logisticsInterdictionPct` และ `roadConnectivity`/`rail`
  2. สำหรับขบวน `naval_oiler` ที่วิ่งหา CSG ให้เคลื่อนที่ตามเวกเตอร์ความเร็วคงที่ (`speedPerTick`) เข้าหาพิกัดปัจจุบันของ CSG แทนการใช้ `progress` คงที่
  3. ลดคันเร่ง `logisticsDirty` ในภาวะสงครามจาก `40` วัน เหลือ `5–7` วัน และ `clamp(routeEff, 0.1, 1.0)` พร้อมตัวคูณลดทอนตามระยะห่างเมือง-ค่าย

---

### `R2W1-07-08` — `COMMISSION_NEW_CARRIER` เสกกองเรือบรรทุกเครื่องบินครบชุดพร้อมเสบียง 9,200 หน่วยใน 1 วัน โดยไม่ตรวจท่าเรือ/อู่ต่อเรือ (รัฐไร้ทางออกทะเลสร้างได้)

**ระดับความรุนแรง:** P2

- **ฟังก์ชันและตำแหน่งที่พบ:**
  - `executeArbiterAction` case `'COMMISSION_NEW_CARRIER'` (`src/engine.js:2392-2442`)
- **หลักฐานการทดสอบด้วย Node.js (Verified Evidence):**
  จากการตรวจสอบ 60 รัฐใน `Engine.createInitialWorld()`:
  ```text
  States with 0 ports & 0 shipyards (eligible for COMMISSION_NEW_CARRIER): [ 'AT' ] (+ 'DE' หลังเสียเมืองท่าในสงคราม 180 วัน)
  ```
  โค้ดที่ `L2393` ตรวจสอบเพียงเงื่อนไขเดียวคือ `if (state.treasuryB >= 135)` แล้วเสก `CSG` ใหม่ทันทีใน 1 tick พร้อมเครื่องบินประจำเรือ 28 ลำ, เรือพิฆาต 2 ลำ, เรือดำน้ำนิวเคลียร์ 1 ลำ, เรือ Oiler 1 ลำ และเสบียงรวม 9,200 หน่วย ที่พิกัด `(state.mapCenter.x ± 60, state.mapCenter.y + 55)` ซึ่งอาจตกอยู่กลางแผ่นดิน
- **สาเหตุหลัก (Root Cause):**
  ขาดการตรวจสอบ `shipyard` (`c.facilities.shipyard`), เมืองท่า (`c.port >= 4`), ระยะเวลาต่อเรือ (`productionTimeDays`), และไม่ได้หักอากาศยาน/เสบียงจากคลังที่มีอยู่จริง
- **แนวทางแก้ไข (Fix Recommendation):**
  บังคับเงื่อนไขว่าต้องมีเมืองท่าที่มี `facilities.shipyard === true && port >= 4 && !isOccupied`, เปลี่ยนเป็นการเข้าคิวต่อเรือ (build queue) ใช้เวลาหลายเดือนแทนการเสกใน 1 วัน และปล่อยเรือที่พิกัดเมืองท่านั้นโดยต้องเติมเครื่องบินและเสบียงผ่านระบบโลจิสติกส์จริง

---

### `R2W1-07-09` — จุดเสี่ยง Crash (`TypeError`) ใน `stepDay` เมื่อ `camp.stateId` ขาดจาก `world.states` และเพดานความจุคลังเมือง (`city.fuelStorage/ammoStorage/sparePartsStorage`) เป็น Dead Variables

**ระดับความรุนแรง:** P2

- **ฟังก์ชันและตำแหน่งที่พบ:**
  - `stepDay` (`src/engine.js:2802-2809`)
  - `ensureCityDeepProfileV170` (`src/engine.js:8593-8596`)
  - `updateActiveConvoys` (`src/engine.js:1974-1988`)
- **หลักฐานการตรวจสอบโค้ดและ Node.js (Verified Evidence):**
  1. ที่ `src/engine.js:2806-2808`:
     ```js
     if (camp.daysOfSupply < 16) {
       world.states[camp.stateId].logisticsDirty = true;
     }
     ```
     ไม่มี null check `if (world.states[camp.stateId])` หากค่ายใดถือ `camp.stateId` ของรัฐที่ถูกลบหรือผิดพลาด จะโยน `TypeError: Cannot set properties of undefined (setting 'logisticsDirty')` ทำให้ซิมูเลชันหยุดทำงานทันทีทุกวันที่หาร 30 ลงตัว
  2. `ensureCityDeepProfileV170` (`L8593-8596`) กำหนดค่าความจุคลังของเมืองไว้ครบ 4 ฟิลด์ (`city.fuelStorage`, `city.ammoStorage`, `city.foodStorage`, `city.sparePartsStorage`) แต่จากการสแกนทั้ง 41,565 บรรทัด **ไม่มีโค้ดใดนำค่าความจุเหล่านี้ไปจำกัดเพดานคลังเมืองเลย** และใน `updateActiveConvoys` (`L1975-1978`) บวกเสบียงเข้า `targetNode.supplies` โดยไร้เพดาน ส่งผลให้ตลอด 120 วันคลังอะไหล่ของเมืองพอกพูนขึ้นถึง `+54,322` หน่วย (`254,030 -> 308,352`)
- **แนวทางแก้ไข (Fix Recommendation):**
  1. เพิ่ม guard `if (world.states[camp.stateId]) world.states[camp.stateId].logisticsDirty = true;` ที่ `L2807`
  2. บังคับใช้เพดาน `fuelStorage` / `ammoStorage` (หรือ `weaponsStorage`) / `foodStorage` / `sparePartsStorage` ทั้งใน `runLogisticsCognitionForState` (ก่อนสั่งส่งขบวน) และใน `updateActiveConvoys` (เมื่อรับของเข้าคลัง โดยกันไม่ให้ส่งเกินความจุปลายทาง)
