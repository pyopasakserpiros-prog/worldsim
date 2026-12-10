# รายงานการตรวจสอบเชิงนิติวิทยาศาสตร์รอบที่ 2 (Pass-2 Deep Forensic Re-Audit) — Live Domino Chain 4
**หัวข้อ:** Separatism / Referendum / Secession / Unification / Annexation → Map / Borders / Armies / Economy / Diplomacy / Demographics / Institutions Cascade  
**ระบบเป้าหมาย:** World 2026 `v2.7.1` (`/working_dir/c_e0709140ac013b10/world2026_dev/`)  
**ผู้ตรวจสอบ:** Auditor R2W4-04 (Read-Only Live 1,470-Tick Multi-Event Stress Testing & Source Forensics)  
**วันที่ตรวจสอบ:** 2026-12-10  
**ฐานข้อมูลอ้างอิงที่ตรวจทานเพื่อหลีกเลี่ยงความซ้ำซ้อน:** `W4_04_domino_separatism_referendum_unification.md` (`W4-04-01` ถึง `W4-04-09`)

---

## สรุปภาพรวมผลการตรวจสอบรอบที่ 2 (Pass-2 Executive Summary)

การตรวจสอบรอบที่ 2 นี้ดำเนินการแบบ **Read-Only** บน `src/engine.js` (`v2.7.1`) ด้วยชุดทดสอบ Stress Test ใหม่แบบต่อเนื่อง **4 เฟส (รวม 1,470 ticks = 365 ticks หลังแต่ละเหตุการณ์)** ได้แก่:
1. **State Birth #1 (Multi-City Secession):** บังคับแยกตัว 3 เมืองจากสเปน (`CITY_ES_BCN`, `CITY_ES_VLC`, `CITY_ES_SVQ` → `ST_9`) และทดสอบกรณีเมืองที่มีสำนักงานใหญ่บริษัท (`CITY_EU_FR`, `CITY_DE_MUC`, `CITY_DE_HAM` จาก `DE`) แล้วรันต่อเนื่อง **365 ticks**
2. **State Birth #2 (Second Multi-City Secession + 2nd-Generation Secession):** บังคับแยกตัว 3 เมืองจากอิตาลี (`CITY_IT_MIL`, `CITY_IT_NAP`, `CITY_IT_TRN` → `ST_848`) และทดสอบแยกตัวซ้ำจากรัฐใหม่ `ST_9` เอง แล้วรันต่อเนื่อง **365 ticks**
3. **State Unification Under Active Entanglements:** ผูกพันธะจริงบน `FR` (สงคราม `WAR_FR_RU_2026`, มาตรการคว่ำบาตร/สงครามการค้า `tradeWarV230.measures`, `sanctionedBy`, เจ้าหนี้ต่างประเทศ `foreignCreditors.FR = $250B`, เยาวชน `youthV270`, พันธมิตร `ALLIANCE_NATO` / `ALLIANCE_EU_SINGLE_MARKET`) จากนั้นสั่ง `executeStateUnification(w, 'DE', 'FR')` แล้วรันต่อเนื่อง **365 ticks** (และทดสอบเยาวชนข้าม 730 ticks)
4. **State Extinction / Absorption (`absorbRebelState`):** ทดสอบยุบรวมรัฐ `ST_9` และ `ST_848` กลับรัฐแม่ขณะมีสงคราม สนธิสัญญา มาตรการคว่ำบาตร และเยาวชนค้างอยู่ แล้วรันต่อเนื่อง **365 ticks** พร้อมสแกน Dangling References แบบ Recursive ทั่วทั้งอ็อบเจกต์ `world`

จากการทดสอบพบ **ข้อบกพร่องเชิงโครงสร้างใหม่ทั้งหมด 9 ประเด็น (`R2W4-04-01` ถึง `R2W4-04-09`)** ที่ **ไม่ซ้ำกับรายงาน Wave 4** แบ่งเป็น **`P0`: 2 ประเด็น, `P1`: 4 ประเด็น, `P2`: 3 ประเด็น**

| รหัส | ระดับความรุนแรง | สรุปประเด็นใหม่ที่พบ (Pass-2 New Findings) | ฟังก์ชัน / ตำแหน่งหลัก |
| :--- | :---: | :--- | :--- |
| `R2W4-04-01` | **P0** | เมืองร่วมก่อตั้งรัฐเอกราชใหม่ถูกติดธง `isOccupied: true` (`assimilation: 35`) สูบงบ `occupationCostB` นาน `359/365` วัน | `executeClusterIndependenceV250` (`src/engine.js:27504-27524`), `syncCityIndex` (`6142-6151`) |
| `R2W4-04-02` | **P0** | `executeStateUnification` ลบสงครามที่กำลังรบ (`WAR_FR_RU_2026`) ทิ้งเงียบๆ โดยไม่ยุติ/โอนสงคราม และทิ้ง `theaterCommands`/`battles`/`spyNetworks` ค้างถึง T+365 | `executeStateUnification` (`src/engine.js:4526-4532`) |
| `R2W4-04-03` | **P1** | มาตรการคว่ำบาตร `tradeWarV230.measures`, `sanctionedBy`, `foreignCreditors`, `armsContracts`, `tradePartners`, `rivalries` ไม่ถูกล้างเมื่อรัฐดับ — รัฐตายยังยัดชื่อกลับเข้า `sanctionedBy` ทุก 5 วัน | `executeStateUnification` (`4526-4532`), `absorbRebelState` (`6563-6590`), `runTradeWarLightCycleV230` (`18533-18543`) |
| `R2W4-04-04` | **P1** | บริษัทที่มีสำนักงานใหญ่ในเมืองที่แยกตัวไม่ถูกโอนให้รัฐใหม่ ทำให้บริษัทยักษ์ใหญ่ล้มละลาย (`BANKRUPT`) และรัฐใหม่มี `0` บริษัทตลอด 365 วัน | `executeClusterIndependenceV250` (`src/engine.js:27504-27524`) |
| `R2W4-04-05` | **P1** | รัฐที่ดับสูญยังคงค้างเป็น `coLeaderId`, `targetHegemonId`, `memberStatesData` ในพันธมิตร และ `payerId` ในสนธิสัญญา `summitV230.treaties` ตลอด 365 วัน | `executeStateUnification` (`4526-4532`), `absorbRebelState` (`6564-6567`), `ensureLivingAlliancesAndResistanceV210` (`14188, 14426-14600`) |
| `R2W4-04-06` | **P1** | เยาวชนใน `world.youthV270` ไม่ถูกโอนหรือล้างเมื่อรัฐดับ กลายเป็น "เยาวชนซอมบี้" ที่แก่ตัวไปเรื่อยๆ โดยไม่เปลี่ยนเป็น NPC (`age 24 → 26, convertedNpcId: null`) | `executeStateUnification` (`4497-4525`), `absorbRebelState` (`6553-6590`), `convertYouthToNpcV270` (`39762-39765`), `runAnnualLifePathAndYouthCycleV270` (`40147-40158`) |
| `R2W4-04-07` | **P2** | รัฐเกิดใหม่ทุกแห่ง (`ST_*`) ได้รหัสรัฐ `'EU'` ที่ไม่มีอยู่จริงในโลก `v2.7.1` เป็น `tradePartners` (`['US','CN','TH','EU','JP']`) และมีคู่ค้าฝั่งตรงข้าม `0` รัฐตลอด 365 วัน | `ensureStateDeepProfileV170` (`src/engine.js:8410`), `dissolveUnifiedEUIntoMultiEuropeV210` (`13071`) |
| `R2W4-04-08` | **P2** | รัฐใหม่ (`ST_*`) เกิดวิกฤตควบตำแหน่งซ้อนทับ (1 NPC ครอง `HEAD_OF_STATE` + `FINANCE_MINISTER` + `CENTRAL_BANK_GOVERNOR` และ `LOGISTICS_CHIEF` = `OPPOSITION_LEADER`) + สภาท้องถิ่นค้างพรรคและผู้ว่ารัฐแม่ | `triggerNPCFoundNewState` (`3503-3510`), `ensureGlobalFinanceAndCurrencyV210` (`13273-13275`), `syncLegacyParliamentV260` (`31353-31370`), `ensureRegionalParliamentsAndGovernorsV210` (`13599-13650`) |
| `R2W4-04-09` | **P2** | การแยกตัวรุ่นที่ 2 จากรัฐ `ST_*` ถูก Hard-Block ถาวร + ขยะ State Graph ค้างใน `dynasties`, `_summaryCache`, `powerNetworks`, `_oppV240`, `partyV260.coalitions`, `kinV250.marriages`, `cities.currentOwnerId` | `triggerNPCFoundNewState` wrapper (`src/engine.js:7260-7266`), `executeStateUnification` (`4481-4535`), `absorbRebelState` (`6525-6595`) |

---

## ตารางสรุปสุขภาพระบบของรัฐเกิดใหม่ (`ST_9` & `ST_848`) เทียบ T+0 กับ T+365

| มิติการตรวจสอบ | `ST_9` @ T+0 | `ST_9` @ T+365 | `ST_848` @ T+0 | `ST_848` @ T+365 | สถานะ |
| :--- | :---: | :---: | :---: | :---: | :---: |
| ธนาคารกลาง & FX (`centralBank`) | มี (`BAR`, `fx=71`, `stab=95`) | มี (`fx=82.27`, `inf=8.1%`, `stab=55.4`) | มี (`MIL`, `fx=91`, `stab=95`) | มี (`inf=8.9%`, `stab=30.2`) | ใช้งานได้ (เสื่อมเร็วเพราะงบไหลออก) |
| คลังหลวง (`treasuryB`) | `$123.3B` | **`$6.1B`** (-95%) | `$10.0B` | **`$5.8B`** | **พัง (ถูกสูบ `occupationCostB`)** |
| เมืองร่วมก่อตั้งที่ติด `isOccupied` | **2 / 3 เมือง** (`assim=35`) | **2 / 3 เมือง** (`assim=92.5/95.5`) | **2 / 3 เมือง** | **2 / 3 เมือง** | **P0 (`R2W4-04-01`)** |
| คู่ค้า (`tradePartners` / Reverse) | `0` / `0` | `5` (**มี `'EU'` ผี!**) / **`0`** | `0` / `0` | `5` (**มี `'EU'` ผี!**) / **`0`** | **P2 (`R2W4-04-07`)** |
| สภาท้องถิ่น (`city.regionalPolitics`) | ค้างพรรค `ES` (`PTY_158/154`) | พรรคอัปเดต แต่ผู้ว่า 2/3 ยังเป็น `ES` | ค้างพรรค `IT` | ผู้ว่า 2/3 ยังเป็น `IT` | **P2 (`R2W4-04-08`)** |
| พรรคการเมือง (`partyV260`) | `0` (พบใน W4-04-05) | `7` พรรค | `0` | `6` พรรค | Lazy-init ทำงานหลัง T0 |
| เยาวชน (`youthV270`) | `0` | **`0`** (54 คนทั้งโลก) | `0` | **`0`** | **P1 (`R2W4-04-06`)** |
| บริษัท (`companies`) | `0` (ไม่โอนจากเมืองที่แยก) | **`0`** | `0` | **`0`** | **P1 (`R2W4-04-04`)** |
| ฐานทัพ (`camps`) & กองทัพ (`armies`) | `1` camp / `0` army | `1` camp / `2` armies | `1` camp / `0` army | `1` camp / `2` armies | ฐานทัพใหม่มี 1 แห่ง |
| ตำแหน่งคณะรัฐมนตรี (`positions`) | 6 ตำแหน่ง (ซ้ำ `FIN=CB`) | **9 ตำแหน่งใช้แค่ 5 NPC!** | 6 ตำแหน่ง | 8 ตำแหน่ง (ซ้ำซ้อน) | **P2 (`R2W4-04-08`)** |
| ความสัมพันธ์ (`relations` / `threat`) | 60/60 / **ขาด `threat` 60/60** | 60/60 / 60/60 | 61/61 / **ขาด `threat` 61/61** | 60/60 / 60/60 | `relations` สมมาตร, `threat` มาทีหลัง |

---

## รายละเอียดข้อค้นพบใหม่เชิงนิติวิทยาศาสตร์ (Pass-2 Verified Findings)

### `R2W4-04-01` — เมืองร่วมก่อตั้งรัฐเอกราชใหม่ถูกติดธง `isOccupied: true` สูบงบ `occupationCostB` นาน `359/365` วัน
- **ระดับความรุนแรง:** P0
- **ฟังก์ชันและตำแหน่ง:**
  - `executeClusterIndependenceV250` (`src/engine.js:27504-27524`)
  - `syncCityIndex` (`src/engine.js:6137-6156`, โดยเฉพาะบรรทัด `6144-6149`)
  - `triggerNPCFoundNewState` wrapper (`src/engine.js:7279-7285`)
- **ค่า Telemetry ที่วัดได้จริง (Node.js):**
  - ทดสอบแยกตัว 3 เมืองจากสเปน (`CITY_ES_BCN`, `CITY_ES_VLC`, `CITY_ES_SVQ` → `ST_9`) และรัน `stepDay` ต่อเนื่อง **365 ticks**:
    - **ที่ T+0:**
      - เมืองหลวง `CITY_ES_BCN`: `stateId="ST_9", originalOwnerId="ST_9", isOccupied=false, assimilation=100`
      - เมืองร่วมก่อตั้ง `CITY_ES_VLC`: `stateId="ST_9", originalOwnerId="ES", isOccupied=true, assimilation=35`
      - เมืองร่วมก่อตั้ง `CITY_ES_SVQ`: `stateId="ST_9", originalOwnerId="ES", isOccupied=true, assimilation=35`
      - `ST_9.occupiedCities = ["CITY_ES_VLC", "CITY_ES_SVQ"]`
    - **ตลอด 365 วัน (T+0 → T+365):**
      - `ST_9` ถูกหักค่าใช้จ่ายยึดครองดินแดน (`occupationCostB > 0`) ถึง **`359` จาก `365` วัน** สูงสุด **`$4.5B/รอบ`** ส่งผลให้เงินคงคลัง `ST_9.treasuryB` ดิ่งจาก **`$123.3B` เหลือ `$6.1B`** (-95.1%) และ `currencyStability` ร่วงจาก `95` เหลือ `55.4`
      - **ที่ T+365:** ทั้ง `CITY_ES_VLC` (`assimilation: 92.5`) และ `CITY_ES_SVQ` (`assimilation: 95.5`) **ยังคงมีสถานะ `isOccupied: true`** และ `originalOwnerId: "ES"` อยู่เช่นเดิม
    - ยืนยันซ้ำในการแยกตัวครั้งที่ 2 จากอิตาลี (`ST_848`): `occupiedCities = ["CITY_IT_NAP", "CITY_IT_TRN"]` เป็นพฤติกรรมเดียวกัน 100%
- **Root Cause:**
  - `triggerNPCFoundNewState` wrapper (`src/engine.js:7281`) อัปเดต `rc.originalOwnerId = res.newState.id` เฉพาะเมืองหลวง (`leadCity`) เพียงเมืองเดียว
  - เมื่อ `executeClusterIndependenceV250` (`27504-27516`) วนย้ายเมืองร่วมคลัสเตอร์ที่เหลือ (`c.id !== leadCity.id`) โค้ดตั้งค่าเพียง `c.stateId = newState.id; c.currentOwnerId = newState.id; c.isOccupied = false;` **โดยไม่ตั้ง `c.originalOwnerId = newState.id` และ `c.assimilation = 100`**
  - จากนั้นบรรทัด `27524` เรียก `syncCityIndex(world)` ซึ่งบรรทัด `6145` บังคับเขียนทับทันทีว่า `c.isOccupied = c.stateId !== c.originalOwnerId;` ทำให้เมืองร่วมก่อตั้งทั้งหมดถูกพลิกกลับเป็นเมืองถูกยึดครองโดยกองทัพต่างชาติทันทีที่ก่อตั้งรัฐ!
- **Domino Impact:**
  - รัฐเอกราชที่เพิ่งแยกตัวด้วยความสมัครใจของประชาชนกลับต้องจ่ายงบปราบปรามและกลมกลืนเมืองร่วมก่อตั้งของตนเองเกือบตลอดทั้งปีแรก จนคลังหลวงล่มสลาย ค่าเงินตกต่ำ เงินเฟ้อพุ่ง (`8.1%–8.9%`) และพ่ายแพ้ต่อรัฐเพื่อนบ้านอย่างผิดธรรมชาติ
- **Fix Recommendation:**
  - ใน `executeClusterIndependenceV250` (`27504-27523`) สำหรับทุกเมืองใน `clusterCities` (ที่เป็นส่วนหนึ่งของการแยกตัวตั้งรัฐใหม่ ไม่ใช่การยึดครองทางทหาร) ให้ตั้งค่า `c.originalOwnerId = newState.id; c.assimilation = 100; c.isOccupied = false;` ก่อนเรียก `syncCityIndex(world)` (โดยคงฟิลด์ภูมิศาสตร์แผนที่แยกต่างหากตามข้อเสนอของ `W4-04-03`)

---

### `R2W4-04-02` — `executeStateUnification` ลบสงครามที่กำลังรบ (`WAR_FR_RU_2026`) ทิ้งเงียบๆ และทิ้ง `theaterCommands`/`battles`/`spyNetworks`/`intelligenceOps` ค้างถาวรถึง T+365
- **ระดับความรุนแรง:** P0
- **ฟังก์ชันและตำแหน่ง:**
  - `executeStateUnification` (`src/engine.js:4526-4532`)
- **ค่า Telemetry ที่วัดได้จริง (Node.js):**
  - ทดสอบเปิดสงครามจริง `Engine.setDiplomaticStatus(w, 'FR', 'RU', 'War')` รัน 5 ticks (ยืนยัน `WAR_FR_RU_2026` มี `attackerId='FR', defenderId='RU', status='War'`) จากนั้นสั่ง `Engine.executeStateUnification(w, 'DE', 'FR')` แล้วรันต่อเนื่อง **365 ticks**:
    - **ที่ T+0 หลังรวมชาติ:**
      - `WAR_FR_RU_2026` หายไปจาก `world.wars` ทันที (`allWarsWithFR: []`) โดยไม่มีบันทึกสนธิสัญญาสันติภาพ (`endWarPeace`) และไม่โอนสถานะสงครามให้ `DE` (`DE.relations.RU.status === 'Peace'`)
      - กองทัพภาคสนามของรัฐที่ตายแล้ว `fieldArmiesFR_T0 = 1` และกองบัญชาการยุทธบริเวณ `theaterCmdsFR_T0 = 1` ยังคงชี้ไปที่ `'FR'`
    - **ที่ T+365 หลังรวมชาติ (ทั้งใน Probe 3A และ Stress Test หลัก 1,470 ticks):**
      - `theaterCommands` ยังคงค้างชี้ `'FR'` อยู่ถาวร (`theaterCmdsFR_365 = 1` ใน Probe 3A; และ **`13` Dangling Refs** เช่น `THEATER_WAR_ES_ST_9_2027_ATTACKER.participatingStates[2] === "FR"`, `memberContributions.FR` ใน Stress Test หลัก)
      - `battles` ยังคงค้าง **`5` Dangling Refs** (`BAT_WAR_FR_ST_9_2027_1_456.attackerStateId === "FR"`)
      - `spyNetworks` ยังคงค้าง **`3` Dangling Refs** (`FR_RU`, `FR_ST_9`, `ST_9_FR`)
      - `intelligenceOps` ยังคงค้าง **`1` Dangling Ref** (`intelligenceOps[13].sponsorStateId === "FR"`)
- **Root Cause:**
  - บรรทัด `4531` ใช้คำสั่ง `world.wars = world.wars.filter((w) => w.attackerId !== stB.id && w.defenderId !== stB.id);` ซึ่งตัดอ็อบเจกต์สงครามออกจากอาร์เรย์ดื้อๆ โดยไม่ผ่าน `endWarPeace` ไม่ล้าง `warPlan` ของคู่สงคราม ไม่โอนการสู้รบให้รัฐสหพันธรัฐใหม่ `stA` และไม่ได้ล้างหรือโอน `world.theaterCommands`, `world.fieldArmies`, `world.spyNetworks`, `world.intelligenceOps`
- **Domino Impact:**
  - รัฐที่กำลังแพ้สงครามสามารถ "รวมชาติหนีสงคราม" ได้แบบไร้ผลกระทบ (สงครามหายวับโดยไม่มีการเจรจาสันติภาพหรือปฏิกรรมสงคราม) ขณะที่โครงสร้างบัญชาการรบ (`theaterCommands`) และเครือข่ายสายลับ (`spyNetworks`/`intelligenceOps`) ยังคงทำงานหรือค้างอ้างอิงรัฐที่ไม่มีตัวตนใน `world.states` ตลอดไป
- **Fix Recommendation:**
  - ใน `executeStateUnification`: (1) ห้ามอนุญาตให้รวมชาติระหว่างที่ `stB` กำลังทำสงคราม หรือหากอนุญาต ให้โอนสงครามที่ยังไม่จบจาก `stB.id` → `stA.id` (หรือปิดผ่าน `endWarPeace` อย่างเป็นทางการหาก `stA` เป็นพันธมิตรกับคู่สงครามของ `stB`), (2) ลบ/โอนย้าย `world.theaterCommands`, `world.fieldArmies`, `world.spyNetworks`, `world.intelligenceOps` จาก `stB.id` เป็น `stA.id` ทั้งหมด

---

### `R2W4-04-03` — มาตรการคว่ำบาตร (`tradeWarV230.measures`), `sanctionedBy`, `foreignCreditors`, `armsContracts`, `tradePartners`, และ `rivalries` ไม่ถูกล้างเมื่อรัฐดับ — และรัฐตายยังยัดชื่อกลับเข้า `sanctionedBy` ทุก 5 วัน
- **ระดับความรุนแรง:** P1
- **ฟังก์ชันและตำแหน่ง:**
  - `executeStateUnification` (`src/engine.js:4526-4532`)
  - `absorbRebelState` (`src/engine.js:6563-6590`)
  - `runTradeWarLightCycleV230` (`src/engine.js:18533-18543`)
  - `runTradeWarMonthlyCycleV230` (`src/engine.js:18546-18555`)
- **ค่า Telemetry ที่วัดได้จริง (Node.js):**
  - **หลัง `executeStateUnification(w, 'DE', 'FR')` และรันต่อเนื่อง 365 ticks:**
    - `tradeWarV230.measures` (สถานะ `ACTIVE`): ยังคงค้าง **`2` มาตรการ** (`CN → FR` EMBARGO และ `FR → RU` SANCTION) ตลอด 365 วัน
    - `RU.sanctionedBy`: ยังคงมี **`["FR"]`** ค้างอยู่ที่ T+365
    - `ES.sovereignDebt.foreignCreditors.FR`: ยังคงค้างหนี้ **`$250B`** ให้รัฐ `FR` ที่ดับสูญไปแล้วอยู่ที่ T+365
    - `tradePartners` ของรัฐอื่น: ยังมี **`8` รัฐ** (`IN`, `GB`, `EG`, **`DE` (ตัวรัฐที่รวมชาติเอง!)**, `IT`, `PL`, `ES`, `NG`) ที่ยังระบุ `'FR'` เป็นคู่ค้าหลักอยู่ที่ T+365
    - `RU.rivalries`: ยังคงมี `'FR'` ค้างอยู่ที่ T+365
    - `world.armsContracts`: ยังคงค้าง **`3` สัญญาซื้อขายอาวุธ** (`armsContracts[23/28/33].buyerId === "FR"`) ที่ T+365
  - **หลัง `absorbRebelState(w, 'ST_9', 'ES', 'Reconquest')` และรันต่อเนื่อง 365 ticks:**
    - `tradeWarV230.measures` (สถานะ `ACTIVE`): ยังคงค้าง **`2` มาตรการ** ที่ชี้ไป/มาจาก `'ST_9'` อยู่ที่ T+365
- **Root Cause:**
  - ทั้ง `executeStateUnification` และ `absorbRebelState` ไม่ได้ล้างหรือโอนย้าย `world.tradeWarV230.measures`, `s.sovereignDebt.foreignCreditors`, `s.tradePartners`, `s.rivalries`, และ `world.armsContracts` (และ `executeStateUnification` ไม่ได้ล้าง `s.sanctionedBy`, `s.truceUntil`, `s.vassalOf` ของรัฐอื่นด้วย)
  - ที่ร้ายแรงกว่านั้นคือ `runTradeWarLightCycleV230` (`src/engine.js:18536-18542`) ตรวจสอบเฉพาะ `const tgt = world.states[m.targetId]` **แต่ไม่ตรวจว่า `world.states[m.imposerId]` ยังมีชีวิตอยู่หรือไม่** ทำให้ทุกรอบ 5 ticks โค้ดจะทำ `tgt.sanctionedBy.push(m.imposerId)` ยัดรหัสรัฐที่ตายไปแล้วกลับเข้า `sanctionedBy` ซ้ำๆ แม้ `absorbRebelState` (`6580`) จะเคยลบออกไปแล้วก็ตาม!
  - ขณะเดียวกัน `runTradeWarMonthlyCycleV230` (`18555`) ทำเพียง `if (!imp || !tgt ...) continue;` โดยไม่เคยปิดหรือลบมาตรการที่คู่กรณีดับสูญ ทำให้มาตรการผีกินโควต้าเพดาน `120` มาตรการของโลก (`18392`) ไปเรื่อยๆ
- **Domino Impact:**
  - รัฐที่ยังมีชีวิตอยู่ยังคงติดสถานะถูกคว่ำบาตรจากประเทศที่ไม่มีอยู่จริง, หนี้ต่างประเทศของรัฐอื่นที่เคยติดค้าง `FR` (`$250B`) ไม่ถูกโอนให้ `DE` ตามหลักการสืบสิทธิ์รัฐ, สหพันธรัฐ `DE` มองว่าตัวเองกำลังค้าขายกับ `FR` ที่รวมเข้ากับตัวเองไปแล้ว, และโควต้าสงครามการค้าโลกลดลงจากมาตรการซอมบี้
- **Fix Recommendation:**
  - สร้างฟังก์ชันกลาง `cleanupOrTransferExtinctStateV271(world, deadId, successorId)` เรียกใช้ในทั้ง `executeStateUnification` และ `absorbRebelState` เพื่อ: (1) ยุติหรือโอน `tradeWarV230.measures` ที่เกี่ยวข้องกับ `deadId`, (2) โอนยอด `foreignCreditors[deadId]` ในทุกรัฐไปบวกเข้า `foreignCreditors[successorId]` (แล้วลบ key `deadId`), (3) แทนที่/ลบ `deadId` ออกจาก `sanctionedBy`, `tradePartners`, `rivalries`, `truceUntil`, `vassalOf`, และ `armsContracts`
  - ใน `runTradeWarLightCycleV230` (`18539`) และ `runTradeWarMonthlyCycleV230` (`18555`): หาก `!world.states[m.imposerId] || !world.states[m.targetId]` ให้เปลี่ยน `m.status = 'LIFTED'` และย้ายลง `history` ทันที

---

### `R2W4-04-04` — บริษัทที่มีสำนักงานใหญ่ในเมืองที่แยกตัวไม่ถูกโอนให้รัฐใหม่ ทำให้บริษัทยักษ์ใหญ่ล้มละลาย (`BANKRUPT`) และรัฐใหม่มี `0` บริษัทตลอด 365 วัน
- **ระดับความรุนแรง:** P1
- **ฟังก์ชันและตำแหน่ง:**
  - `executeClusterIndependenceV250` (`src/engine.js:27504-27524`)
  - `triggerNPCFoundNewState` (`src/engine.js:3511-3550`)
- **ค่า Telemetry ที่วัดได้จริง (Node.js):**
  - ทดสอบบังคับแยกตัวเมืองเศรษฐกิจหลักของเยอรมนี (`CITY_EU_FR` แฟรงก์เฟิร์ต, `CITY_DE_MUC` มิวนิก, `CITY_DE_HAM` ฮัมบูร์ก → `ST_9`) ซึ่งเป็นที่ตั้งสำนักงานใหญ่ของบริษัทยุทโธปกรณ์ยักษ์ใหญ่ 2 แห่ง (`COMP_RHEINMETALL` ที่ `CITY_EU_FR` และ `COMP_DE_KMW_TKMS` ที่ `CITY_DE_MUC`) แล้วรัน **365 ticks**:
    - **ที่ T+0 หลังแยกตัว:** ทั้ง `COMP_RHEINMETALL` และ `COMP_DE_KMW_TKMS` **ยังคงมี `stateId: "DE"`** ทั้งที่ `world.cities[c.cityId].stateId === "ST_9"` (`ST_9` ได้ `0` บริษัท)
    - **ที่ T+365:** ทั้ง `COMP_RHEINMETALL` และ `COMP_DE_KMW_TKMS` **พังทลายและล้มละลายพร้อมกันทั้งคู่ที่ tick 327** (`stage: "BANKRUPT", solvency: 6, lowSolvencyMonthsV270: 3, bankruptV270: true, archivedReason: "BANKRUPTCY"`) โดยไม่มีการโอนย้ายหรือย้ายสำนักงานใหญ่กลับ `DE`
    - **จำนวนบริษัทในรัฐเกิดใหม่ทั้งหมดที่ T+365:** `ST_9` (จาก `ES`) = **`0` บริษัท**, `ST_848` (จาก `IT`) = **`0` บริษัท**, `ST_9` (จาก `DE`) = **`0` บริษัท** — ไม่มีรัฐเอกราชใหม่แห่งใดเลยที่มีบริษัทเอกชนหรือรัฐวิสาหกิจแม้แต่แห่งเดียวตลอด 1 ปีเต็ม (รวมถึงไม่สามารถกระตุ้นระบบผู้ประกอบการ `entrepreneurV270` ให้ก่อตั้งบริษัทใหม่ได้เพราะคลังหลวงและเศรษฐกิจถูกสูบจาก `R2W4-04-01`)
- **Root Cause:**
  - `executeClusterIndependenceV250` โอนย้ายเฉพาะ `cities` และสัดส่วน `gdpB`/`treasuryB`/`sovereignDebt` แต่ไม่ได้วนตรวจสอบ `world.companies` ที่มี `co.cityId` อยู่ใน `clusterCities` เพื่อโอน `co.stateId = newState.id` (หรือย้าย `co.cityId` กลับเมืองที่เหลือของ `parentState` หากบริษัทตัดสินใจหนีทุน)
- **Domino Impact:**
  - อุตสาหกรรมป้องกันประเทศและห่วงโซ่อุปทานของเมืองที่แยกตัวขาดสะบั้น บริษัทยักษ์ใหญ่มูลค่า `$53B+` สองแห่งล้มละลายพร้อมกัน และรัฐเอกราชใหม่กลายเป็นรัฐที่ไม่มีภาคเอกชน/บริษัทใดๆ ในระบบเศรษฐกิจเลย
- **Fix Recommendation:**
  - ใน `executeClusterIndependenceV250`: เมื่อโอน `clusterCities` ไปยัง `newState.id` ให้วนตรวจ `world.companies` ที่มี `clusterCityIdSet.has(co.cityId)` — หากเป็นบริษัทอุตสาหกรรมท้องถิ่นให้โอน `co.stateId = newState.id` (พร้อมโอน CEO/CFO/CTO หรือแต่งตั้งใหม่) หรือหากเป็นบริษัทที่ภักดีต่อรัฐแม่ให้ย้าย `co.cityId` ไปยังเมืองหลวง/เมืองอุตสาหกรรมที่เหลือของ `parentState` แทนการปล่อยให้ `co.stateId !== city.stateId`

---

### `R2W4-04-05` — รัฐที่ดับสูญยังคงค้างเป็น `coLeaderId`, `targetHegemonId`, `memberStatesData` ในพันธมิตร และ `payerId` ในสนธิสัญญา `summitV230.treaties` ตลอด 365 วัน
- **ระดับความรุนแรง:** P1
- **ฟังก์ชันและตำแหน่ง:**
  - `executeStateUnification` (`src/engine.js:4526-4532`)
  - `absorbRebelState` (`src/engine.js:6564-6567`)
  - `ensureLivingAlliancesAndResistanceV210` (`src/engine.js:14188, 14426-14428, 14468-14536, 14600`)
- **ค่า Telemetry ที่วัดได้จริง (Node.js):**
  - **หลัง `executeStateUnification(w, 'DE', 'FR')` ที่ T+365:**
    - `ALLIANCE_EU_SINGLE_MARKET.coLeaderId === "FR"` (รัฐที่ดับสูญไปแล้ว 365 วันยังคงเป็นผู้นำร่วมของตลาดร่วมยุโรป!)
    - `ALLIANCE_NATO.memberStatesData.FR` และ `ALLIANCE_EU_SINGLE_MARKET.memberStatesData.FR` ยังคงค้างอยู่ (`5` Dangling Refs ใน `world.alliances` ที่ T+365)
  - **หลัง `ST_848` ดับสูญ (ถูกยึด/ยุบรวม) ที่ T+365:**
    - `alliances[3].targetHegemonId === "ST_848"` (พันธมิตรต่อต้านยังคงมีเป้าหมายต่อต้านเป็นรัฐที่ไม่มีอยู่จริง!)
    - `world.summitV230.treaties`: ยังคงค้าง **`9` Dangling Refs** ที่ T+365 รวมถึงสนธิสัญญาที่ยังมีภาระผูกพันทางการเงินชี้ไปที่รัฐตายแล้ว เช่น `summitV230.treaties[14].partyB === "ST_848"`, `summitV230.treaties[14].obligations[0].payerId === "ST_848"`, `summitV230.treaties[18].clauses[1].proposer === "ST_848"`
- **Root Cause:**
  - `executeStateUnification` ไม่ได้แตะ `world.alliances` หรือ `world.summitV230.treaties` เลย ส่วน `absorbRebelState` (`6564-6567`) ลบ `stId` ออกจาก `a.members` เท่านั้น **แต่ไม่ลบ `a.memberStatesData[stId]` ไม่เปลี่ยน `a.leaderId`/`a.coLeaderId` ไม่ยุบ/ล้าง `a.targetHegemonId === stId` และไม่ยุติสนธิสัญญาใน `world.summitV230.treaties`**
  - ใน `ensureLivingAlliancesAndResistanceV210`: `delete al.memberStatesData[stateId]` (`14600`) ถูกเรียกเฉพาะเมื่อสมาชิกลาออกเอง (`triggerAllianceMemberExitOrJoinV210`) ไม่ได้รันกวาดล้างรัฐที่หายไปจาก `world.states`
- **Domino Impact:**
  - พันธมิตรต่อต้าน (`RESISTANCE_COALITION`) ค้างสถานะต่อต้านรัฐผีที่ไม่มีตัวตน (`targetHegemonId`), ตำแหน่ง `coLeaderId` ชี้ไปที่รัฐที่ถูกลบแล้วทำให้การคำนวณความเป็นผู้นำพันธมิตรผิดพลาด, และสนธิสัญญาระหว่างประเทศมีคู่สัญญา/ผู้จ่ายเงินเป็นรัฐที่ดับสูญ
- **Fix Recommendation:**
  - เมื่อรัฐ `deadId` สิ้นสภาพ (ใน `executeStateUnification` และ `absorbRebelState`):
    1. ลบ `deadId` ออกจาก `al.members` และ `delete al.memberStatesData[deadId]`
    2. หาก `al.leaderId === deadId` หรือ `al.coLeaderId === deadId` ให้โอนให้ `successorId` (หากเป็นสมาชิก) หรือสมาชิกที่มี GDP สูงสุดถัดไป
    3. หาก `al.targetHegemonId === deadId` ให้ยุบพันธมิตรต่อต้านเฉพาะเป้าหมายนั้น (หรือตั้ง `targetHegemonId = null`)
    4. ยุติหรือโอนย้ายสนธิสัญญาและภาระผูกพัน (`obligations`) ใน `world.summitV230.treaties` ที่ `partyA`/`partyB`/`payerId`/`receiverId === deadId`

---

### `R2W4-04-06` — เยาวชนใน `world.youthV270` ไม่ถูกโอนหรือล้างเมื่อรัฐดับ กลายเป็น "เยาวชนซอมบี้" ที่แก่ตัวไม่สิ้นสุดโดยไม่เปลี่ยนเป็น NPC
- **ระดับความรุนแรง:** P1
- **ฟังก์ชันและตำแหน่ง:**
  - `executeStateUnification` (`src/engine.js:4497-4525`)
  - `absorbRebelState` (`src/engine.js:6553-6590`)
  - `convertYouthToNpcV270` (`src/engine.js:39762-39765`)
  - `runAnnualLifePathAndYouthCycleV270` (`src/engine.js:40147-40158`)
- **ค่า Telemetry ที่วัดได้จริง (Node.js):**
  - **ทดสอบ State Extinction (730 ticks):** ใส่เยาวชน `YTH_ZOMBIE_FR` (`stateId: "FR", age: 24`) แล้วรวมชาติ `executeStateUnification(w, 'DE', 'FR')` จากนั้นรัน **730 ticks (2 ปี)**:
    - ผลลัพธ์: `YTH_ZOMBIE_FR` ยังคงค้างอยู่ใน `world.youthV270` ด้วยค่า `{ id: "YTH_ZOMBIE_FR", stateId: "FR", age: 26, convertedNpcId: null }` — **อายุเพิ่มขึ้นทุกปีแต่ไม่เคยเปลี่ยนเป็น NPC และไม่เคยถูกลบ!**
  - **ใน Stress Test 1,470 ticks:** หลัง `DE+FR` รวมชาติ 365 วัน ยังคงเหลือ `youthV270[33].stateId === "FR"` และ `youthV270[63].stateId === "FR"` (`2` ราย) และหลัง `absorbRebelState(ST_9, ES)` 365 วัน ยังคงเหลือเยาวชน `stateId === "ST_9"` ค้างอยู่ `1` ราย
  - **ฝั่ง State Birth:** ใน Stress Test 1,470 ticks ทั้ง `ST_9` (ที่ T+365) และ `ST_848` (ที่ T+365) ต่างมี `youthCount === 0` (จากทั้งหมด 54 คนทั่วโลก) เพราะ `runAnnualLifePathAndYouthCycleV270` (`40171`) สุ่มเกิดเยาวชนด้วยโอกาส `45%` ต่อปีโดยไม่มีการ seed เยาวชนตั้งต้นตอนก่อตั้งรัฐใหม่ ทำให้รัฐใหม่มีความเสี่ยงสูงที่จะขาดรุ่นทายาทเยาวชนตลอดปีแรก
- **Root Cause:**
  - ทั้ง `executeStateUnification` และ `absorbRebelState` โอนย้ายเฉพาะ `world.npcs` แต่ไม่ได้โอน `world.youthV270` จาก `deadId` → `successorId`
  - ใน `runAnnualLifePathAndYouthCycleV270` (`40147-40158`): ลูปบวก `y.age += 1` และเรียก `convertYouthToNpcV270(world, y, rng)` ทุกปีเมื่อ `y.age >= 22` แต่ใน `convertYouthToNpcV270` (`39764-39765`) มีเงื่อนไข `if (!st || st.isExiled) return null;` — ส่งผลให้เยาวชนของรัฐที่ดับสูญถูกข้ามการแปลงเป็น NPC แต่ยังคงอยู่ในอาร์เรย์ `world.youthV270` ตลอดไป ทำให้ `age` พุ่งขึ้นไม่จำกัด (`24 → 26 → 50 → 100+`) และกินโควต้าเพดาน `world.youthV270.length < 400` (`40169`) ถาวร!
- **Domino Impact:**
  - ทายาทรุ่นเยาวชนของรัฐที่รวมชาติหรือถูกผนวกหายสาบสูญจากระบบการสืบทอดอำนาจ กลายเป็นขยะข้อมูลที่แก่ตัวไร้ขีดจำกัดและกัดกินเพดานประชากรเยาวชนโลก (400 คน)
- **Fix Recommendation:**
  - ใน `executeStateUnification` และ `absorbRebelState`: โอนย้าย `(world.youthV270 || []).forEach(y => { if (y && y.stateId === deadId) y.stateId = successorId; })` (และลบหากไม่มี `successorId`)
  - ใน `runAnnualLifePathAndYouthCycleV270` (`40149`): เพิ่มการ์ดหาก `!world.states[y.stateId]` ให้ลบออกจาก `world.youthV270` เพื่อป้องกันเยาวชนซอมบี้สะสม

---

### `R2W4-04-07` — รัฐเกิดใหม่ทุกแห่ง (`ST_*`) ได้รหัสรัฐ `'EU'` ที่ไม่มีอยู่จริงในโลก `v2.7.1` เป็น `tradePartners` และมีคู่ค้าฝั่งตรงข้าม `0` รัฐตลอด 365 วัน
- **ระดับความรุนแรง:** P2
- **ฟังก์ชันและตำแหน่ง:**
  - `ensureStateDeepProfileV170` (`src/engine.js:8410`, และโปรไฟล์ตั้งต้นบรรทัด `8078, 8162, 8218, 8260, 8288, 8302`)
  - `dissolveUnifiedEUIntoMultiEuropeV210` (`src/engine.js:13071`)
- **ค่า Telemetry ที่วัดได้จริง (Node.js):**
  - ตรวจสอบ `tradePartners` ของรัฐเกิดใหม่ที่ T+365:
    - `ST_9.tradePartners = ["US", "CN", "TH", "EU", "JP"]` (ทั้งที่ `world.states.EU === undefined`!)
    - `ST_848.tradePartners = ["US", "CN", "TH", "EU", "JP"]`
    - จำนวนรัฐอื่นในโลกที่มี `ST_9` หรือ `ST_848` อยู่ใน `tradePartners` (`reverseTradePartnersCount`): **`0` รัฐ** ทั้งคู่แม้เวลาผ่านไป 365 วันเต็ม
- **Root Cause:**
  - `dissolveUnifiedEUIntoMultiEuropeV210` (`src/engine.js:13071`) ทำการแทนที่ `'EU'` → `'DE'` ใน `tradePartners` **เพียงครั้งเดียวตอนเริ่มเกม** สำหรับ 60 รัฐตั้งต้น
  - แต่ `ensureStateDeepProfileV170` (`src/engine.js:8410`) ยังคงมีค่า Fallback เก่าจากยุคก่อน v2.1.0 ว่า `['US', 'CN', 'TH', 'EU', 'JP']` ดังนั้นรัฐ `ST_*` ทุกแห่งที่ถือกำเนิดระหว่างเกมจะได้รับ `'EU'` ที่ไม่มีอยู่จริงเป็นคู่ค้าหลักเสมอ และไม่มีกลไกเชื่อมคู่ค้าแบบสองทาง (`bidirectional`) กับประเทศเพื่อนบ้านหรือคู่ค้าในภูมิภาค
- **Domino Impact:**
  - สัดส่วนคู่ค้า 1 ใน 5 (20%) ของรัฐเกิดใหม่ทุกแห่งชี้ไปยังรัฐ `'EU'` ที่เป็น `undefined` ทำให้การคำนวณ `getTradeExposureV230` และการเชื่อมโยงห่วงโซ่อุปทานคลาดเคลื่อน และรัฐใหม่ถูกโดดเดี่ยวทางการค้าจากฝั่งประเทศอื่น (`reverseTradePartners = 0`)
- **Fix Recommendation:**
  - เปลี่ยนค่า Fallback ใน `src/engine.js:8410` จาก `'EU'` เป็น `'DE'` (หรือเลือกคู่ค้า 4–5 รัฐที่มี GDP สูงสุดในภูมิภาคเดียวกับ `st.region` และยังมีชีวิตอยู่ใน `world.states`) พร้อมเพิ่ม `newState.id` เข้า `tradePartners` ของประเทศคู่ค้าที่รับรองเอกราช

---

### `R2W4-04-08` — รัฐใหม่ (`ST_*`) เกิดวิกฤตควบตำแหน่งซ้อนทับ (1 NPC ครอง 3 ตำแหน่งหลัก & เสนาธิการส่งกำลัง = ผู้นำฝ่ายค้าน) และ `city.regionalPolitics` ค้างพรรคและผู้ว่ารัฐแม่
- **ระดับความรุนแรง:** P2
- **ฟังก์ชันและตำแหน่ง:**
  - `triggerNPCFoundNewState` (`src/engine.js:3503-3510`)
  - `ensureGlobalFinanceAndCurrencyV210` (`src/engine.js:13273-13275`)
  - `syncLegacyParliamentV260` (`src/engine.js:31353-31370`)
  - `ensureRegionalParliamentsAndGovernorsV210` (`src/engine.js:13599-13650`)
- **ค่า Telemetry ที่วัดได้จริง (Node.js):**
  - **ตำแหน่งคณะรัฐมนตรีของ `ST_9` ที่ T+365 (`positionsFilled = 9` แต่ `positionsUniqueNpcs = 5`):**
    - `NPC_4013` ครอง **3 ตำแหน่งพร้อมกัน:** `HEAD_OF_STATE` + `FINANCE_MINISTER` + `CENTRAL_BANK_GOVERNOR` (ประมุขรัฐ + รมว.คลัง + ผู้ว่าธนาคารกลางที่เป็นอิสระ!)
    - `NPC_4012` ครอง **2 ตำแหน่งที่ขัดกันโดยตรง:** `LOGISTICS_CHIEF` (ฝ่ายบริหาร/ทหารของรัฐบาล) + **`OPPOSITION_LEADER`** (ผู้นำฝ่ายค้านในสภา!)
    - `NPC_4014` ครอง **3 ตำแหน่งพร้อมกัน:** `PRIME_MINISTER` + `PARTY_LEADER` + ผู้ว่าเมืองหลวง `CITY_ES_BCN`
  - **การเมืองท้องถิ่น (`city.regionalPolitics`) ของ 3 เมืองใน `ST_9`:**
    - **ที่ T+0:** ทั้ง 3 เมือง (`CITY_ES_BCN`, `CITY_ES_VLC`, `CITY_ES_SVQ`) ยังคงมี `governorPartyId: "PTY_158"` (พรรคของ `ES`) และ `oppositionPartyId: "PTY_154"` (พรรคของ `ES`) ค้างอยู่
    - **ที่ T+365:** พรรคในสภาท้องถิ่นถูกอัปเดตเป็นของ `ST_9` แล้ว (`PTY_359`, `PTY_362`) **แต่ผู้ว่าการเมือง 2 ใน 3 แห่ง (`CITY_ES_VLC` → `NPC_1373`, `CITY_ES_SVQ` → `NPC_1374`) ยังคงเป็น NPC สัญชาติ `ES` ตลอด 365 วัน** (ยืนยันว่าปัญหาผู้ว่าค้างที่พบใน `W4-04-06` ที่ T0 ไม่เคยถูกซ่อมแซมตัวเองเลยแม้ผ่านไป 1 ปีเต็ม)
- **Root Cause:**
  - รัฐใหม่ `ST_*` เริ่มต้นด้วย NPC เพียง `6` คน (เทียบกับรัฐตั้งต้นที่มี `45–50` คน) และขยายถึงเพียง `10` คนที่ T+365
  - `ensureGlobalFinanceAndCurrencyV210` (`13274`) เลือกผู้ว่าธนาคารกลางด้วย `selectBestCandidateForRole(world, st.id, 'FINANCE_MINISTER')` ซึ่งคืนค่าคนเดียวกับ `FINANCE_MINISTER` ตรงๆ โดยไม่กันคนที่ครองตำแหน่งอื่นอยู่แล้ว
  - `syncLegacyParliamentV260` (`31362-31363`) เลือกหัวหน้าพรรคฝ่ายค้านจาก `stNpcs[0]` โดยไม่กรองรัฐมนตรี/นายทหารระดับสูงของรัฐบาลออก
- **Domino Impact:**
  - โครงสร้างการถ่วงดุลอำนาจ (Checks & Balances) ของรัฐเกิดใหม่พังทลาย: ผู้นำฝ่ายค้านคือคนเดียวกับหัวหน้าฝ่ายส่งกำลังบำรุงของรัฐบาล และผู้ว่าธนาคารกลางคือคนเดียวกับประมุขรัฐและ รมว.คลัง ทำให้นโยบายการเงิน สภา และเรื่องอื้อฉาว (`scandalV240`) ขัดแย้งในตัวเอง
- **Fix Recommendation:**
  - ใน `triggerNPCFoundNewState`: สร้างชุด NPC ตั้งต้นอย่างน้อย `12–15` คน แยกสายฝ่ายบริหาร ธนาคารกลาง ทหาร ฝ่ายค้าน และผู้ว่าเมืองร่วมก่อตั้งทุกเมือง
  - เพิ่มเงื่อนไขกันตำแหน่งซ้ำใน `ensureGlobalFinanceAndCurrencyV210` (`13274`) และ `syncLegacyParliamentV260` (`31362`) เพื่อห้ามแต่งตั้ง `FINANCE_MINISTER` เป็น `CENTRAL_BANK_GOVERNOR` และห้ามแต่งตั้งรัฐมนตรี/นายพลเป็น `OPPOSITION_LEADER`

---

### `R2W4-04-09` — การแยกตัวรุ่นที่ 2 จากรัฐ `ST_*` ถูก Hard-Block ถาวร + ขยะ State Graph ค้างใน `dynasties`, `_summaryCache`, `powerNetworks`, `_oppV240`, `partyV260.coalitions`, `kinV250.marriages`, และ `cities.currentOwnerId`
- **ระดับความรุนแรง:** P2
- **ฟังก์ชันและตำแหน่ง:**
  - `triggerNPCFoundNewState` wrapper (`src/engine.js:7260-7266`)
  - `executeStateUnification` (`src/engine.js:4481-4535`)
  - `absorbRebelState` (`src/engine.js:6525-6595`)
- **ค่า Telemetry ที่วัดได้จริง (Node.js):**
  - **1. Hard-Block การแยกตัวรุ่นที่ 2 (Asymmetric World Rule):**
    - หลัง `ST_9` (3 เมือง) ปกครองตนเองเป็นเอกราชครบ 365 วัน ทดสอบสั่งแยกตัว 2 เมือง (`CITY_ES_VLC`, `CITY_ES_SVQ`) ออกจาก `ST_9` ผ่าน `executeClusterIndependenceV250`:
    - ผลลัพธ์คืนค่า `{ ok: false, reason: 'มีรัฐกบฏ "สาธารณรัฐอิสระBarcelona" ปักหลักอยู่ที่เมืองนี้แล้ว จึงเสริมกำลังฝ่ายเดิมแทนการตั้งรัฐซ้ำ' }` — รัฐใดก็ตามที่มีรหัสขึ้นต้นด้วย `ST_` **ถูกห้ามไม่ให้เกิดการแยกตัวรุ่นที่ 2 ตลอดกาล** แม้จะมีดินแดนหลายเมืองและผ่านไปหลายปีแล้ว (ต่างจาก 60 รัฐตั้งต้น)
  - **2. ขยะ State Graph ที่สแกนพบแบบ Recursive ณ T+365 หลังรัฐดับสูญ (นอกเหนือจากรายการใน Wave 4):**
    - **หลัง `DE+FR` รวมชาติที่ T+365:**
      - `world.dynasties`: ค้าง **`28` ตระกูล** (`FR_Fontaine`, `FR_Lindqvist`, `FR_Rousseau`, ...) ที่ยังมี `stateId === "FR"`
      - `world._summaryCache`: ค้าง **`_summaryCache.FR`** ทั้งก้อน (`32` Dangling Refs เก็บสแนปช็อต `FR` และ NPC เก่าไว้ใน Memory/Save ตลอดไป!)
      - `world.powerNetworks`: ค้าง `powerNetworks.FR` (`2` hits)
      - `world._oppV240`: ค้าง `_oppV240.FR` (`1` hit)
      - `world.partyV260.coalitions`: ค้าง `coalitions[50].stateId === "FR"` (และ `partyV260.parties[].funding.sources[].refId === "FR"` ที่ T0)
      - `world.kinV250.marriages`: ค้าง **`16` Dangling Refs** (`stateAId`/`stateBId === "FR"`)
      - `world.legislationV230.executivePolicies`: ค้าง **`2` นโยบาย** (`stateId === "FR"`)
      - `states[*]._partyRelYearlyGainV260`: ค้างคีย์ `.FR` ในรัฐต่างๆ (`44` hits ใน `states`)
      - `cities.CITY_FR_*.currentOwnerId`: ที่ T+0 หลัง `executeStateUnification` มี **`20` hits** เพราะบรรทัด `4483` เปลี่ยนเฉพาะ `c.stateId = stA.id` แต่ไม่เปลี่ยน `c.currentOwnerId` และ `c.originalOwnerId` (และที่ T+365 ยังค้าง `CITY_ES_SVQ.originalOwnerId === "FR"`)
    - **หลัง `ST_848` ดับสูญที่ T+365:**
      - `world.dynasties`: ค้าง **`11` ตระกูล** (`ST_848_Schmidt`, ...)
      - `world.ships`/`navies`/`airForces`: ค้าง **`9` hits** (`SHIP_ST_848_*`, `navies.ST_848`, `airForces.ST_848`)
      - `world.powerNetworks.ST_848`: ค้าง `2` hits
      - `world.legislationV230`: ค้าง `3` hits (`enactedLaws`, `executivePolicies`, `retaliations`)
      - `world._summaryCache`: ค้าง `9` hits (ชี้ `ST_848` ในแคชของ `FR` และ `ST_9`)
- **Root Cause:**
  - บรรทัด `7260` (`findExistingRebelAt`) และบรรทัด `7266` (`if (target.stateId && String(target.stateId).startsWith('ST_')) return { ok: false, ... }`) ถูกออกแบบไว้ป้องกันการเกิดกบฏซ้ำซ้อนในเมืองเดียวสมัย v1.6.0 แต่ส่งผลข้างเคียงให้รัฐเอกราชใหม่ที่มีอายุเกิน 1 ปีและมีหลายเมืองไม่สามารถแตกแขนงได้ตามหลัก World Symmetry
  - ฟังก์ชัน `executeStateUnification` และ `absorbRebelState` ไม่ได้อัปเดตให้ครอบคลุมโครงสร้างข้อมูลใหม่ที่เพิ่มเข้ามาใน v2.0–v2.7 (`_summaryCache`, `powerNetworks`, `_oppV240`, `dynasties`, `legislationV230`, `partyV260.coalitions`, `kinV250.marriages`, `c.currentOwnerId`)
- **Domino Impact:**
  - ไฟล์เซฟและหน่วยความจำบวมขึ้นสะสมทุกครั้งที่มีรัฐรวมชาติหรือล่มสลาย โดยเฉพาะ `world._summaryCache[deadId]` ที่เก็บสำเนาอ็อบเจกต์รัฐและ NPC ทั้งก้อนไว้ตลอดกาล และรัฐเอกราชใหม่ไม่สามารถเกิดพลวัตการแตกตัวซ้ำได้เหมือนรัฐปกติ
- **Fix Recommendation:**
  - ผ่อนปรนเงื่อนไขบรรทัด `7266` ให้บล็อกเฉพาะรัฐ `ST_*` ที่เพิ่งก่อตั้งไม่เกิน 180 วัน (`world.tick - st.foundedTick < 180`) หรือมีเมืองเพียง 1 เมืองเท่านั้น
  - เพิ่มการล้าง `delete world._summaryCache[deadId]`, `delete world.powerNetworks[deadId]`, `delete world._oppV240[deadId]`, โอน/ลบ `world.dynasties`, `world.legislationV230`, `world.partyV260.coalitions`, `world.kinV250.marriages`, `world.ships`/`navies`/`airForces`, ลบ `s._partyRelYearlyGainV260[deadId]`, และอัปเดต `c.currentOwnerId = stA.id; c.originalOwnerId = stA.id;` ใน `executeStateUnification` (และเรียก `syncCityIndex(world)`)
