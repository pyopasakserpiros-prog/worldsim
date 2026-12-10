# รายงานการตรวจสอบซ้ำ Wave 1 Re-Audit (`W1R-05`): โครงสร้างการบังคับบัญชาทางทหาร ยุทโธปกรณ์ ฐานทัพ และความพร้อมรบ
**โปรเจกต์:** World 2026 v2.7.1 (`/working_dir/c_e0709140ac013b10/world2026_dev/`)  
**ผู้ตรวจสอบ:** Auditor `W1R-05` (โหมด Read-Only)  
**ขอบเขต:** ตรวจสอบซ้ำเชิงลึกตามวิสัยทัศน์ Post-Wave-1 ได้แก่  
1. **100% Strict Neutrality** — ความเป็นกลางสมบูรณ์แบบ ไม่มีอภิสิทธิ์/โบนัสเฉพาะ `playerStateId` หรือ `'TH'`  
2. **100% Organic & Natural Emergence** — การเกิดขึ้นของกำลังรบ ฐานทัพ ยุทโธปกรณ์ และความพร้อมรบต้องขับเคลื่อนด้วยเศรษฐกิจ กำลังพล และโลจิสติกส์จริง ไม่เสกจากอากาศหรือรีเซ็ตตามอำเภอใจ  
3. **Pure Observer Autonomy** — ระบบจัดซื้ออาวุธ การเคลื่อนย้ายกำลัง การสร้างฐานทัพ และการแต่งตั้งผู้บัญชาการต้องทำงานสมมาตรกับทุกรัฐในโหมด Observer

> **หมายเหตุ:** รายงานนี้ครอบคลุมเฉพาะ **ข้อค้นพบใหม่** ที่ไม่ซ้ำกับ `W1-05-01` ถึง `W1-05-09` ใน `wave1_core_econ_mil_dip/W1_05_military_equipment_bases.md`

---

## สรุปภาพรวมข้อค้นพบใหม่

| รหัส | หัวข้อ | ระดับความรุนแรง | เสาหลักที่ละเมิด |
| :--- | :--- | :---: | :--- |
| `W1R-05-01` | อภิสิทธิ์เริ่มต้นของ `'TH'` ด้านฐานทัพ ยุทโธปกรณ์ กองเรือ อวกาศ และอุตสาหกรรม ทำให้ไทยเป็นมหาอำนาจทหารอันดับ 3 ของโลกตั้งแต่วันแรก | **P0** | Strict Neutrality |
| `W1R-05-02` | การเสกกำลังพล ยุทโธปกรณ์ ฐานทัพ และกองเรือบรรทุกเครื่องบินจากอากาศ (Magic / Free Spawns) โดยไม่หักจากกำลังพลสำรอง เศรษฐกิจ หรืออุตสาหกรรม | **P0** | Organic Emergence |
| `W1R-05-03` | `world.aiSandbox === false` และ `world.playerStateId` Bypass ยกเว้นรัฐผู้เล่น (`'TH'`) จาก AI อิสระและเหตุการณ์ทางทหาร | **P1** | Pure Observer Autonomy |
| `W1R-05-04` | ความสูญเสียจากการรบ (Casualties & Equipment Losses) ไม่ถูกหักจากค่าย/กองทัพ/หน่วยรบหลัก และ Field Army ฟื้นกำลังพลฟรี | **P1** | Organic Emergence |
| `W1R-05-05` | พลังรบแนวรบพันธมิตร (`createOrUpdateCoalitionTheaterCommandV210`) บวกทบสะสมไม่รู้จบทุก 6 Tick (`+48.2%` ใน 60 Tick) | **P1** | Organic Emergence |
| `W1R-05-06` | ไม่มีค่าบำรุงรักษากองทัพประจำวัน (Zero Military Upkeep) ทำให้ทุกรัฐสะสมกำลังรบได้ไม่จำกัดโดยไม่เกิดภาระการคลัง | **P1** | Organic Emergence |
| `W1R-05-07` | ความไม่สมมาตรของ Pure Observer Autonomy ในการจัดตั้งฐานทัพถาวร การเกณฑ์กำลังพล และการเคลื่อนย้ายกำลังระหว่างค่าย | **P2** | Pure Observer Autonomy |
| `W1R-05-08` | `runMilitaryReadinessAndBaseLogisticsCycle` เขียนทับค่า `militaryReadiness` แบบ Hard-Reset ลบผลจากข่าวกรอง ซ้อมรบ ภัยพิบัติ และไซเบอร์ทิ้งทั้งหมด | **P2** | Organic Emergence |

---

## รายละเอียดข้อค้นพบใหม่

### `W1R-05-01` — อภิสิทธิ์เริ่มต้นของ `'TH'` ด้านฐานทัพ ยุทโธปกรณ์ กองเรือ อวกาศ และอุตสาหกรรม ทำให้ไทยเป็นมหาอำนาจทหารอันดับ 3 ของโลกตั้งแต่วันแรก

**ระดับความรุนแรง:** P0

**ฟังก์ชันและบรรทัดที่เกี่ยวข้อง:**
- `createInitialWorld` (`src/engine.js:766-768`, `805-807`, `859-896`)
- `ensureDeepMilitaryGraphV150` (`src/engine.js:5435-5503`, `5537`)
- `NEW_CAMPS_V170` และ `ensureWorldSystemsV170` (`src/engine.js:8044-8048`, `9317-9365`)
- `ensureStateDeepProfileV170` (`src/engine.js:8430-8433`, `8460`, `8494`)
- `calculateStateCombatPotential` (`src/engine.js:3658-3710`, `10111-10132`)
- พันธมิตรเริ่มต้น (`src/engine.js:9173`, `14220`, `14380`)

**สาเหตุรากเหง้า (Root Cause):**
แม้ `createInitialWorld` (`L890-896`) จะลดตัวเลขเริ่มต้นของ 2 ค่ายแรกของ `TH` ลงเล็กน้อยเมื่อเทียบกับมหาอำนาจ (`110` tanks vs `160`, `36` fighters vs `56`) แต่ระบบในเวอร์ชันถัดมาได้เติมทรัพยากรและโบนัสเฉพาะ `'TH'` เข้าไปหลายชั้นจนเสียสมดุลโลกอย่างรุนแรง:
1. `NEW_CAMPS_V170` (`L8047`, `L9317-9365`) เพิ่มฐานทัพให้ `'TH'` อีก **6 แห่ง** (`NAVB_TH_SATTAHIP`, `AFB_TH_KORAT`, `CAMP_TH_PHITSANULOK`, `LOGB_TH_KHONKAEN`, `NAVB_TH_PHANGNGA`, `INTB_TH_DOIINTHANON`) รวมเป็น **8 ค่าย** มากกว่า `US` (`3` ค่าย), `CN` (`4` ค่าย), `RU` (`3` ค่าย) และเพื่อนบ้านอย่าง `VN`/`ID`/`MM` (`1` ค่าย)
2. ผลการรัน Node.js Probe บน `createInitialWorld(2026)` ที่ Tick 0 พบว่า `'TH'` มี:
   - **8 ค่าย**, **100,700** กำลังพลในค่าย, **300** รถถัง, **430** ยานเกราะ APC, **201** ปืนใหญ่, **198** ระบบ SAM, **162** อากาศยาน, **4** เรือรบ, **4** บริษัทกลาโหม/พลังงาน, และ **26** เมือง
   - เทียบกับ `US` (`49,500` กำลังพลในค่าย, `160` รถถัง, `101` อากาศยาน), `CN` (`77,000` กำลังพลในค่าย, `160` รถถัง, `103` อากาศยาน), `RU` (`56,000` กำลังพลในค่าย, `160` รถถัง, `93` อากาศยาน), และ `VN`/`ID`/`MM` (`18,500` กำลังพลในค่าย, `95` รถถัง, `44` อากาศยาน)
   - ส่งผลให้ `calculateStateCombatPotential` ที่ Tick 0 จัดอันดับให้ **`TH` เป็นมหาอำนาจทหารอันดับ 3 ของโลก (`totalPower = 10,792`)** เหนือกว่า `IN (8,112)`, `RU (6,162)`, `FR (6,023)`, `JP (5,741)`, `DE (3,906)` และเป็น **อันดับ 1 ของโลกด้าน `landPower` (`7,573` เทียบกับ `CN 6,056` และ `US 5,809`)**
3. `ensureDeepMilitaryGraphV150` (`L5435-5503`) สร้างเรือรบเฉพาะของ `'TH'` 4 ลำ (รวม `SHIP_TH_CHAKRI` ที่บรรทุกเครื่องบินขับไล่ล่องหน `F35C: 4` ลำ) เทียบกับรัฐที่ไม่ใช่ CSG อื่นที่ได้เรือทั่วไป 3 ลำ พร้อมฮาร์ดโค้ดชื่อกองเรือ/กองทัพอากาศ `'TH'` (`L5459, 5473, 5488, 5491, 5537`) และสูตรเรือดำน้ำ `st.id === 'TH' ? 1 : 2` (`L5499`)
4. `ensureStateDeepProfileV170` ให้โบนัสอุตสาหกรรมเฉพาะ `'TH'` ใน `shipbuilding: +10` (`L8431`), `vehicleIndustry: +9` (`L8432`), `electronics: +8` (`L8433`), `businessInfluence: 74` (`L8460`) และกำหนด `spaceTier = 2` (`L8494`) ทำให้ `'TH'` เริ่มเกมพร้อมดาวเทียมสอดแนม 4 ดวง ดาวเทียมสื่อสาร 6 ดวง ดาวเทียมนำทาง 4 ดวง และดาวเทียมเตือนภัยล่วงหน้า 2 ดวง (ระดับเดียวกับ `GB`, `DE`, `KR`, `IL`) นอกจากนี้ยังตั้งพื้นคะแนนการทูตของ `'TH'` ไว้ที่ `75` (`L766-768`) และกำหนดให้ `'TH'` เป็น `leaderId` ของ `ALLIANCE_ASEAN` / `ALLIANCE_INDO_GULF` (`L9173, 14220, 14380`)

**แนวทางแก้ไข (Fix Recommendation):**
- ลบเงื่อนไข `st.id === 'TH'` และรายการฮาร์ดโค้ดที่ให้โบนัสพิเศษกับไทยใน `ensureDeepMilitaryGraphV150`, `ensureStateDeepProfileV170`, `NEW_CAMPS_V170`, และ `createInitialWorld`
- ปรับจำนวนค่าย กำลังพล ยุทโธปกรณ์ กองเรือ `spaceTier` และ `industrialSectors` ของทุกรัฐให้คำนวณอย่างสมมาตรจากข้อมูลจริงเชิงโครงสร้าง (เช่น `gdpB`, `populationM`, `techLevel`, `militarySpendPct`, `coastalFlag`) เพื่อให้โลกเริ่มต้นสะท้อนดุลอำนาจจริงโดยไม่มีอภิสิทธิ์เฉพาะรัฐผู้เล่น

---

### `W1R-05-02` — การเสกกำลังพล ยุทโธปกรณ์ ฐานทัพ และกองเรือบรรทุกเครื่องบินจากอากาศ (Magic / Free Spawns) โดยไม่หักจากกำลังพลสำรอง เศรษฐกิจ หรืออุตสาหกรรม

**ระดับความรุนแรง:** P0

**ฟังก์ชันและบรรทัดที่เกี่ยวข้อง:**
- `executeArbiterAction` -> `BUILD_TEMP_FORWARD_CAMP` (`src/engine.js:2311-2348`)
- `executeArbiterAction` -> `COMMISSION_NEW_CARRIER` (`src/engine.js:2392-2443`)
- `executeArbiterAction` -> `COMPANY_PRODUCTION_RUN` (`src/engine.js:2465-2484`)
- `runEconomicSupplyNetworkCycle` (`src/engine.js:9581-9606`)
- `dispatchCoalitionExpeditionaryForceV210` (`src/engine.js:14020-14090`)
- `executeAllianceConcreteAidV210` (`src/engine.js:14693-14755`)

**สาเหตุรากเหง้า (Root Cause):**
มีเส้นทางการสร้างกำลังรบและยุทโธปกรณ์ถึง 5 จุดที่ "เสก" หน่วยรบหรืออาวุธขึ้นมาจากความว่างเปล่าโดยไม่ผ่านห่วงโซ่อุปทานหรือการโอนย้ายจากคลังเดิม:
1. `BUILD_TEMP_FORWARD_CAMP` (`L2311-2348`): จ่ายเพียง `treasuryB -= 18` แล้วเสกค่ายใหม่พร้อม **8,500 กำลังพล, 35 รถถัง, 20 ปืนใหญ่, 10 SAM, 25 รถบรรทุก, และเสบียง 4,300 หน่วย** ทันทีโดยไม่หักกำลังพลหรือยุทโธปกรณ์จากค่ายหลักหรือ `replacementPool` ของรัฐ
2. `COMMISSION_NEW_CARRIER` (`L2392-2443`): จ่าย `treasuryB -= 135` แล้วเสกกองเรือบรรทุกเครื่องบินเต็มชุด (`CVN_Ford`/`CV_Fujian`/`CV_QueenElizabeth`, **เครื่องบินขับไล่ 24 ลำ, E-2D Hawkeye 4 ลำ, เรือพิฆาต DDG 2 ลำ, เรือดำน้ำ SSN 1 ลำ, เรือส่งกำลังบำรุง AOE 1 ลำ**, และเสบียง 11,200 หน่วย) เสร็จใน 1 Tick โดย **ไม่ตรวจสอบ `shipbuilding`, `navalFacilityLevel`, ไม่ใช้เวลาต่อเรือ และเปิดช่องให้รัฐที่ไม่มีทางออกทะเล (`AT`, `CZ`, `KZ`, `MN`, `ET`) เสกกองเรือบรรทุกเครื่องบินได้** หากเลือกนโยบาย `Naval Expansion`
3. `dispatchCoalitionExpeditionaryForceV210` (`L14020-14090`): สำหรับ `troops_brigade` และ `air_defense` ระบบบวก **6,500 กำลังพล + 28 รถถัง + 1,800 เสบียง** (หรือ `3,500` กำลังพล + `12` SAM) เข้า `recCamp` โดยตรง **โดยไม่หักกำลังพล ยุทโธปกรณ์ หรือเสบียงออกจากค่ายของประเทศพันธมิตรผู้ส่งเลย**
4. `executeAllianceConcreteAidV210` (`L14693-14755`): โหมด `military_troops_and_weapons` เสก **5,500 กำลังพล + 22 รถถัง + 10 SAM + 2,200 เสบียง** เข้า `recCamp` โดยไม่หักจาก `topDonor` ยิ่งไปกว่านั้น หากรัฐผู้รับกำลังทำสงคราม (`L14751-14754`) ฟังก์ชันยังเรียก `dispatchCoalitionExpeditionaryForceV210` ซ้ำเข้าไปอีก ทำให้เกิด **การเสกซ้อน (Double-Spawn) รวม +12,000 กำลังพล และ +50 รถถัง** ในการดำเนินการครั้งเดียว
5. `runEconomicSupplyNetworkCycle` (`L9581-9606`) และ `COMPANY_PRODUCTION_RUN` (`L2465-2484`): บริษัทสายกลาโหม/พลังงานผลิตและเติมรถถัง เครื่องบิน ยานเกราะ เรือรบ และเสบียงเข้า `targetNode` ฟรีทุก cycle โดย **ไม่หักงบประมาณรัฐ/ทุนบริษัท ไม่บริโภควัตถุดิบ (`iron`, `oil`, `semiconductors`) และไม่จำกัดตามกำลังการผลิตจริง**

**แนวทางแก้ไข (Fix Recommendation):**
- เปลี่ยน `BUILD_TEMP_FORWARD_CAMP`, `dispatchCoalitionExpeditionaryForceV210` และ `executeAllianceConcreteAidV210` ให้เป็นการ **โอนย้าย (Transfer)** กำลังพลและยุทโธปกรณ์จากค่ายต้นทางหรือ `replacementPool` ที่หักลบจำนวนจริงจากผู้ส่ง พร้อมยกเลิกการเรียก `dispatchCoalitionExpeditionaryForceV210` ซ้ำซ้อนใน `executeAllianceConcreteAidV210`
- เปลี่ยน `COMMISSION_NEW_CARRIER` ให้สร้างเป็นโครงการต่อเรือที่ใช้เวลา (Build Queue) ต้องผ่านเงื่อนไข `!state.isLandlocked`, `navalFacilityLevel >= 3`, และ `industrialSectors.shipbuilding` เพียงพอ
- ผูกการผลิตของบริษัทกลาโหมใน `runEconomicSupplyNetworkCycle` และ `COMPANY_PRODUCTION_RUN` เข้ากับคำสั่งซื้อจากงบประมาณรัฐ วัตถุดิบในคลัง และเพดานกำลังการผลิต

---

### `W1R-05-03` — `world.aiSandbox === false` และ `world.playerStateId` Bypass ยกเว้นรัฐผู้เล่น (`'TH'`) จาก AI อิสระและเหตุการณ์ทางทหาร

**ระดับความรุนแรง:** P1

**ฟังก์ชันและบรรทัดที่เกี่ยวข้อง:**
- `stepDayV160` (`src/engine.js:7825`)
- `toggleAutonomousSandbox` (`src/engine.js:7872-7876`)
- `triggerCityRiot` (`src/engine.js:6409-6412`) และ `runOccupationTick` (`src/engine.js:6432-6433`)
- ลูป V2.4/V2.5/V2.6 อื่นๆ (`src/engine.js:23236, 23801, 24321, 24350, 28061, 28610, 29164, 35507`)
- `stepDayV271` (`src/engine.js:40993`) และ `src/ui.js:1957`

**สาเหตุรากเหง้า (Root Cause):**
แม้ใน `stepDayV271` (`L40993`) และ `runAutonomousFullAgencyCycleV271` (`L40771`) จะกำหนด `world.autonomousSandbox = true` เพื่อรับรองความเป็น Pure Observer Sandbox แต่ใน `src/engine.js` และ `src/ui.js:1957` ยังคงใช้แฟล็กแยกอีกตัวคือ `world.aiSandbox` (ซึ่งสามารถปิดได้ผ่าน `toggleAutonomousSandbox`):
- เมื่อ `world.aiSandbox === false`, `stepDayV160` (`L7825`: `if (!world.aiSandbox && st.id === world.playerStateId) continue;`) จะข้าม `runAutonomousStateAI` สำหรับรัฐ `playerStateId` (`'TH'`) ทำให้รัฐผู้เล่นไม่ประกาศสงคราม ไม่สร้างพันธมิตร ไม่คว่ำบาตร ไม่ซื้อขายอาวุธ และไม่วิจัยเทคโนโลยีเอง
- นอกจากนี้ `triggerCityRiot` (`L6409-6412`), `runOccupationTick` (`L6432-6433`) และลูปย่อยใน V2.4–V2.6 อีก 8 จุดยังคงมี `if (... && st.id === world.playerStateId)` ข้ามการทำงานของรัฐผู้เล่น ทำให้การจำลองไม่เป็นอิสระและไม่สมมาตรสำหรับทุกรัฐ

**แนวทางแก้ไข (Fix Recommendation):**
- รวม `world.aiSandbox` และ `world.autonomousSandbox` ให้สอดคล้องกันเป็นโหมด Pure Observer เป็นค่าเริ่มต้น (`true` เสมอเมื่อไม่มีการแทรกแซงแบบ Manual) และลบการเช็ก `st.id === world.playerStateId` เพื่อข้าม `runAutonomousStateAI`, `triggerCityRiot`, `runOccupationTick`, และลูป V2.4–V2.6 ทั้งหมดออก

---

### `W1R-05-04` — ความสูญเสียจากการรบ (Casualties & Equipment Losses) ไม่ถูกหักจากค่าย/กองทัพ/หน่วยรบหลัก และ Field Army ฟื้นกำลังพลฟรี

**ระดับความรุนแรง:** P1

**ฟังก์ชันและบรรทัดที่เกี่ยวข้อง:**
- `executeTacticalBattle` (`src/engine.js:5650-5784`)
- `updateFieldArmiesDaily` (`src/engine.js:7140-7156`)
- `postBattleEffects` (`src/engine.js:7157-7177`)

**สาเหตุรากเหง้า (Root Cause):**
1. ใน `executeTacticalBattle` (`L5650-5784`) ระบบคำนวณตัวเลขความสูญเสียอย่างละเอียด (`kiaA/B`, `tanksDestroyedA/B`, `vehiclesDestroyedA/B`, `aircraftLostA/B`, `shipsDamagedA/B`) เพื่อนำไปบันทึกใน `battleLog` และรายงานผล แต่ในความเป็นจริงฟังก์ชันหักเฉพาะ `ammo` และ `fuel` จาก `campA`/`campB` (`L5677-5684`) เท่านั้น
2. `postBattleEffects` (`L7157-7177`) หักกำลังพลเฉพาะจากออบเจกต์ชั่วคราว `world.fieldArmies` (`Math.round(kia * 1.6)`) **โดยไม่เคยหักกำลังพล (`troops`) หรือยุทโธปกรณ์ (`equipment.tanks`, `vehicles`, `aircraft`, `ships`) ออกจาก `world.camps`, `world.armies`, `world.militaryUnits`, `world.carriers`, หรือ `world.ships` เลย**
3. ในทางกลับกัน `updateFieldArmiesDaily` (`L7153`) ยังฟื้นฟู `f.troops += 40` ทุก 5 Tick จนกลับไปเท่า `initialTroops` **แบบฟรีๆ** โดยไม่ดึงกำลังพลสำรองจาก `camp.troops` หรือ `ar.replacementPool`

**แนวทางแก้ไข (Fix Recommendation):**
- เชื่อม `executeTacticalBattle` และ `postBattleEffects` ให้หักยอด `kia` และยุทโธปกรณ์ที่ถูกทำลายออกจาก `camp.troops`, `camp.equipment`, `army`, และ `militaryUnits` ที่เข้าร่วมรบจริง
- ให้ `updateFieldArmiesDaily` เติมกำลังพลให้ `fieldArmies` เฉพาะเมื่อมี `replacementPool` หรือกำลังพลใน `camps` เพียงพอ และต้องหักยอดจากต้นทางทุกครั้ง

---

### `W1R-05-05` — พลังรบแนวรบพันธมิตร (`createOrUpdateCoalitionTheaterCommandV210`) บวกทบสะสมไม่รู้จบทุก 6 Tick (`+48.2%` ใน 60 Tick)

**ระดับความรุนแรง:** P1

**ฟังก์ชันและบรรทัดที่เกี่ยวข้อง:**
- `createOrUpdateCoalitionTheaterCommandV210` (`src/engine.js:13860-13980`, โดยเฉพาะ `L13964-13971`)
- `runLivingAlliancesAndResistanceCycleV210` (`src/engine.js:14811`)
- `stepDayV210` (`src/engine.js:14960-14962`)

**สาเหตุรากเหง้า (Root Cause):**
ระหว่างสงคราม ฟังก์ชัน `createOrUpdateCoalitionTheaterCommandV210` ถูกเรียกซ้ำทุก 6 Tick (`t % 6 === 0`) เพื่ออัปเดตกำลังพลแนวรบพันธมิตร แต่ใน `L13964-13971` เมื่อ `participatingStates.length > 1` ระบบนำ `allyBonus` (`Math.round((totalPower - basePrimaryPower) * 0.22 / fronts.length)`) ไปบวกเพิ่มทับลงบน `fr.attackerPower` / `fr.defenderPower` เดิมโดยตรง (`fr.attackerPower = Math.round((fr.attackerPower || 2000) + allyBonus)`) แทนที่จะคำนวณใหม่จากพลังรบฐาน (Base Power)  
จากการทดสอบรันสงคราม `US` vs `CN` เป็นเวลา 60 Tick พบว่า `fronts[0].attackerPower` เพิ่มขึ้นจาก `5,759` เป็น `8,533` (**+48.2%**) ทั้งที่ไม่มีการระดมพลหรือส่งกำลังเพิ่มจริง

**แนวทางแก้ไข (Fix Recommendation):**
- แยกเก็บ `fr.baseAttackerPower` / `fr.baseDefenderPower` หรือคำนวณ `fr.attackerPower = basePower + allyBonus` ใหม่จากฐานในแต่ละรอบ แทนการบวก `allyBonus` สะสมทับค่าเดิม

---

### `W1R-05-06` — ไม่มีค่าบำรุงรักษากองทัพประจำวัน (Zero Military Upkeep) ทำให้ทุกรัฐสะสมกำลังรบได้ไม่จำกัดโดยไม่เกิดภาระการคลัง

**ระดับความรุนแรง:** P1

**ฟังก์ชันและบรรทัดที่เกี่ยวข้อง:**
- `stepDay` (`src/engine.js:2798-2801`)
- `runEconomicSupplyNetworkCycle` (`src/engine.js:9517-9650`)
- `runMilitaryReadinessAndBaseLogisticsCycle` (`src/engine.js:9654-9728`)

**สาเหตุรากเหง้า (Root Cause):**
ใน `stepDay` (`L2798-2801`) เงินคงคลังของรัฐ (`st.treasuryB`) มีเพียงการบวก `taxIncomeB` ต่อวัน และ `budgetAllocation.military` ถูกนำไปใช้เพียงในสูตรคำนวณค่า `training` (`L9713`), `runCoupWatch` (`L7308, 7334`), และน้ำหนักความต้องการอาวุธ (`L38330`) เท่านั้น **ไม่มีการหักค่าใช้จ่ายบำรุงรักษากองทัพประจำวัน/รายเดือน** จากจำนวน `troops`, `camps`, `tanks`, `aircraft`, `ships`, หรือ `carriers` ส่งผลให้รัฐที่มีขนาดเศรษฐกิจปานกลางหรือเล็กสามารถถือครองฐานทัพและยุทโธปกรณ์จำนวนมากได้ตลอดไปโดยไม่ประสบภาวะขาดดุลงบประมาณหรือเสื่อมสภาพความพร้อมรบจากข้อจำกัดทางการคลัง

**แนวทางแก้ไข (Fix Recommendation):**
- เพิ่มการคำนวณค่าบำรุงรักษากองทัพตามขนาดจริง (`troops`, `camps`, `tanks`, `aircraft`, `ships`, `carriers`) หักจากงบประมาณกลาโหม/เงินคงคลังในแต่ละรอบ และหากงบประมาณไม่พอ ให้ส่งผลต่อ `spareParts`, `fuel`, `equipmentReadiness`, และ `morale` อย่างเป็นธรรมชาติ

---

### `W1R-05-07` — ความไม่สมมาตรของ Pure Observer Autonomy ในการจัดตั้งฐานทัพถาวร การเกณฑ์กำลังพล และการเคลื่อนย้ายกำลังระหว่างค่าย

**ระดับความรุนแรง:** P2

**ฟังก์ชันและบรรทัดที่เกี่ยวข้อง:**
- `runAutonomousStateAI` (`src/engine.js:7577-7643`)
- `runMilitaryReadinessAndBaseLogisticsCycle` (`src/engine.js:9672-9698`)
- `runAutonomousFullAgencyCycleV271` (`src/engine.js:40769-40960`)

**สาเหตุรากเหง้า (Root Cause):**
ระบบ AI อัตโนมัติสำหรับทุกรัฐ (`runAutonomousStateAI` และ `runAutonomousFullAgencyCycleV271`) ครอบคลุมการซื้ออาวุธ (`executeInternationalArmsDeal`), ข่าวกรอง, ดาวเทียม, นิวเคลียร์, สงครามตัวแทน และการส่งเสบียงจากเมืองสู่ค่าย (`L9690-9698`) แต่ยังขาดวงจรตัดสินใจเชิงอิสระสำหรับทุกรัฐใน 3 ด้านสำคัญ:
1. ไม่มี AI ก่อสร้างหรือขยายฐานทัพถาวรตามภัยคุกคาม/งบประมาณ (มีเพียง `BUILD_TEMP_FORWARD_CAMP` ผ่าน Arbiter เฉพาะตอนทำสงคราม)
2. ไม่มี AI เกณฑ์กำลังพลเข้าค่ายจากฐานประชากรและงบประมาณเมื่อค่ายขาดแคลนกำลังพล
3. ไม่มีการเคลื่อนย้าย/ปรับวางกำลังพลและยุทโธปกรณ์ระหว่างค่ายภายในประเทศเมื่อแนวรบเปลี่ยน (มีเพียงการโอนเครื่องบินล้นความจุเฉพาะ `type === 'airbase'` ใน `L9672-9688`)

**แนวทางแก้ไข (Fix Recommendation):**
- เพิ่มกลไกให้ AI ของทุกรัฐประเมินความเสี่ยงชายแดน ระดับความหนาแน่นของฐานทัพ และงบประมาณ เพื่อตัดสินใจเกณฑ์กำลังพลจากประชากร เคลื่อนย้ายกำลังระหว่างค่าย และสร้าง/อัปเกรดฐานทัพถาวรอย่างสมมาตรและมีต้นทุนจริง

---

### `W1R-05-08` — `runMilitaryReadinessAndBaseLogisticsCycle` เขียนทับค่า `militaryReadiness` แบบ Hard-Reset ลบผลจากข่าวกรอง ซ้อมรบ ภัยพิบัติ และไซเบอร์ทิ้งทั้งหมด

**ระดับความรุนแรง:** P2

**ฟังก์ชันและบรรทัดที่เกี่ยวข้อง:**
- `runMilitaryReadinessAndBaseLogisticsCycle` (`src/engine.js:9707-9721`)
- `executeMilitaryIntelOp` (`src/engine.js:11651-11653`)
- `executeJointMilitaryExercise` (`src/engine.js:11868-11869`)
- `runLivingAlliancesAndResistanceCycleV210` (`src/engine.js:14773-14776`)
- Disaster & Cyber modifiers (`src/engine.js:20224, 20355-20357, 21835-21865, 24091, 24459-24460`)

**สาเหตุรากเหง้า (Root Cause):**
ใน `runMilitaryReadinessAndBaseLogisticsCycle` (`L9707-9721`) ค่า `mr.fuel`, `mr.ammunition`, `mr.spareParts`, `mr.maintenance`, `mr.equipmentReadiness`, `mr.personnelReadiness`, `mr.training`, `mr.morale`, `mr.commandQuality`, `mr.intelligence`, `mr.communications`, และ `mr.logisticsCapacity` ถูกคำนวณใหม่แบบเขียนทับค่าเดิมทั้งหมด (`mr.training = clamp(...)`, `mr.intelligence = clamp(...)`, `mr.morale = clamp(...)`) โดยไม่มีตัวแปรเก็บค่าปรับชั่วคราว (Modifiers / Bonuses / Penalties)  
ผลลัพธ์คือการปรับเพิ่ม/ลดค่าความพร้อมรบจากระบบอื่น เช่น ปฏิบัติการข่าวกรอง (`intelligence + 3`), การซ้อมรบร่วม (`training + 2`), การช่วยเหลือพันธมิตร (`intelligence + 2, training + 2`), ภัยพิบัติ (`logisticsCapacity - pen`), และการโจมตีไซเบอร์ (`morale - 6`) **จะถูกลบทิ้งทันทีในรอบถัดไปของ `runMilitaryReadinessAndBaseLogisticsCycle`**

**แนวทางแก้ไข (Fix Recommendation):**
- แยกค่าฐาน (Base Readiness) กับค่าปรับชั่วคราวที่มีการเสื่อมสลายตามเวลา (`mr.modifiers` พร้อม decay rate) หรือเปลี่ยนสูตรใน `runMilitaryReadinessAndBaseLogisticsCycle` ให้ปรับค่าแบบค่อยเป็นค่อยไป (Convergence) แทนการเขียนทับแบบ Hard-Reset
