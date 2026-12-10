# รายงานการตรวจสอบเชิงลึก (Audit Report) — W2-07: ขบวนการใต้ดิน การแบ่งแยกดินแดน ประชามติ และการก่อการร้าย

- **รหัสผู้ตรวจ (Auditor ID):** `W2-07`
- **ขอบเขตการตรวจ:** `src/engine.js` (บรรทัด `26618–29190` — ระบบ V2.5.0 Underground, Separatism `AGITATION → MOBILIZED → ARMED`, Government Responses `chooseGovernmentResponseV250`, Referendums, Terrorism & Hostage Crises + จุดเชื่อมต่อ `triggerNPCFoundNewState`, `syncCityIndex`, `transferCityV230`, และ V2.6.0 wrappers)
- **เวอร์ชันเป้าหมาย:** World 2026 `v2.7.1` (`/working_dir/c_e0709140ac013b10/world2026_dev/`)
- **วันที่ตรวจ:** 2026-12-10 (Read-Only Audit + Empirical Node.js Verification)
- **เลนส์หลักในการตรวจ:** **100% Organic & Natural Emergence** และ **100% Strict Neutrality** (ไม่มีตัวเอก ไม่มีอคติ `'TH'`/`playerStateId` และไม่มีการยกเว้นแบบตายตัว)

---

## สรุปภาพรวม (Executive Summary)

| ระดับความรุนแรง (Severity) | จำนวนที่พบ | ประเด็นหลัก (Key Themes) |
| :--- | :---: | :--- |
| **P0 (Critical)** | **3** | รัฐเอกราชใหม่โครงสร้างพังและเมืองก่อตั้งถูกตีตราเป็นเมืองถูกยึดครอง (`isOccupied: true`); รัฐแม่เหลือ 0 เมืองแต่ไม่ลี้ภัย (`isExiled: false`) หรือเสียเมืองหลวงจนไร้เมืองหลวง; ประชามติ/เอกราชขโมยเมืองที่ถูกรัฐอื่นยึดไปแล้ว |
| **P1 (High)** | **6** | สูตรกบฏติดอาวุธกลับหัว (เพิ่มทหารยึดครอง `+1,200`/เดือนฟรี); ผู้หนุนหลังก่อการร้าย fallback ล็อกเป้า `'TH'` เป็นศัตรูทั้งโลก (ละเมิด Neutrality + สร้างอริกับพันธมิตร); ข้อยกเว้น `playerStateId` + ฮาร์ดโค้ด `'US'`/`'ALLIANCE_NATO'`; ขบวนการที่จบแล้วฟื้นคืนชีพเอง; รัฐพลัดถิ่นยังรันประชามติ/วิกฤตตัวประกันได้; สูตรประชามติพันธมิตรกลับหัว |
| **P2 (Medium)** | **5** | ข่าวลวง "สังหารผู้นำ" ทั้งที่ NPC ยังมีชีวิต + แกนนำตาย/ติดคุกยังหาเสียงได้; สแปมประชามติไร้ Cooldown + Guard V2.6.0 เป็น Dead Code; มาตรการรัฐบาลไม่ลด `unrest`/`insurgentCells`; ขบวนการแตกหักสร้างขบวนการผี/ใช้เมืองซ้ำ; การดีดออกจาก Cap ทิ้งสถานะค้าง + รัฐ `ST_` แยกตัวซ้อนไม่ได้ |
| **P3 (Low)** | **2** | Cache key ใน `ensureUndergroundV250` ไม่เสถียร + `chooseGovernmentResponseV250` ไม่ใช้บริบทของ `movement`; ประชามติรัฐธรรมนูญฮาร์ดโค้ดสภา 500 ที่นั่ง |
| **รวมทั้งหมด** | **16** | **ยืนยันครบทั้ง 16 รายการจากโค้ดจริงและการทดสอบรัน Node.js แบบ Read-Only** |

---

## รายละเอียดข้อค้นพบทั้งหมด (Verified Findings)

---

### `W2-07-01` — การแยกตัวเป็นเอกราชปล่อยรัฐแม่เหลือ 0 เมืองโดยไม่เข้าสู่สถานะลี้ภัย (`isExiled`) และสามารถขโมยเมืองหลวงของรัฐแม่ได้
- **Severity:** `P0`
- **Category:** State Lifecycle / Exile Integrity / Territory Invariant
- **Location:** `src/engine.js:27231-27239`, `src/engine.js:27423-27530`, `src/engine.js:3456-3574`
- **Evidence & Root Cause:**
  1. ใน `spawnMovementV250` (`lines 27233-27237`) หากรัฐเป้าหมายไม่มีเมืองรองเหลืออยู่ หรือถูกส่ง `leadCityId` เป็นเมืองหลวง โค้ด fallback (`Object.values(world.cities).find((c) => c.stateId === stateId && !usedCities.has(c.id))`) จะอนุญาตให้ตั้งขบวนการบน **เมืองหลวง (`isCapital: true`)** ได้ทันที
  2. ใน `executeClusterIndependenceV250` (`lines 27429-27529`) เมื่อขบวนการประกาศเอกราช (ไม่ว่าจะผ่านทาง `triggerNPCFoundNewState` หรือสาขาคืนดินแดนให้ `origOwnerSt` ที่ `lines 27444-27482`) โค้ดโอนย้ายเมืองทั้งหมดใน `clusterCities` ออกจาก `parentState` โดย **ไม่มีการตรวจสอบว่า `parentState` ยังเหลือเมืองอย่างน้อย 1 เมือง หรือยังมีเมืองหลวงเหลืออยู่หรือไม่** และไม่เรียก `handleTotalConquest` (หรือกำหนด `isExiled = true`) เมื่อจำนวนเมืองของรัฐแม่ลดเหลือ 0
  3. **ผลการทดสอบยืนยัน (Node.js Read-Only):**
     - กรณีรัฐเหลือ 1 เมือง (จำลอง `SG` เหลือ 1 เมืองแล้วเรียก `executeClusterIndependenceV250`): ได้ `ind.ok = true`, `SG cities left = 0`, **`SG isExiled = false`**, และ **`SG gdpB = 1072.5`**
     - กรณี `SG` มี 4 เมืองและขบวนการเกิดบนเมืองหลวง `CITY_SG_SIN`: หลังแยกตัวได้ **`SG capitals left = 0`**, `SG cities left = 3` (รัฐแม่ไร้เมืองหลวงถาวร)
- **Domino Impact:**
  - เกิด **"รัฐผี (Ghost State)"** ที่ไม่มีดินแดนแม้แต่เมืองเดียวบนแผนที่ แต่ยังคง `isExiled: false`, มี GDP และเงินคงคลังปลอม (`Math.max(40, ...)` และ `Math.max(10, ...)`), สามารถประกาศสงคราม ลงเลือกตั้ง และถูกสุ่มเป็นเป้าหมายระบบอื่นได้ต่อไปโดยไม่มีวันแพ้สงคราม
  - รัฐแม่ที่เสียเมืองหลวงโดยไม่ตั้งเมืองหลวงใหม่จะทำให้ระบบที่อ้างอิง `isCapital` (เช่น แนวรบ การทูต พิธีศพตระกูล และเศรษฐกิจเมืองหลวง) ล้มเหลวหรือ fallback ผิดพลาด
- **Recommended Fix:**
  1. ป้องกันไม่ให้ `spawnMovementV250` และ `executeClusterIndependenceV250` เลือกเมืองหลวงหรือโอนเมืองสุดท้ายของรัฐแม่ (หรือหากอนุญาตให้รัฐแม่เสียเมืองทั้งหมด ต้องเรียก `handleTotalConquest(world, parentState, newState, null)` เพื่อเปลี่ยนสถานะ `parentState.isExiled = true` และรีเซ็ต GDP/treasury เป็น 0 ทันที)
  2. หากเมืองหลวงของรัฐแม่ถูกโอนออกไปแต่รัฐแม่ยังมีเมืองอื่นเหลืออยู่ ให้แต่งตั้งเมืองที่มีประชากรสูงสุดที่เหลือของรัฐแม่เป็น `isCapital = true` ทันที

---

### `W2-07-02` — รัฐเอกราชใหม่จาก `executeClusterIndependenceV250` โครงสร้างพัง (ขาดระบบการเมือง/พรรค/ระบอบ) และเมืองก่อตั้งถูกตีตราเป็น "เมืองถูกยึดครอง" ทันที
- **Severity:** `P0`
- **Category:** New State Initialization / Occupation Corruption
- **Location:** `src/engine.js:27495-27598`, `src/engine.js:3476-3515`, `src/engine.js:6142-6151`, `src/engine.js:7275-7288`, `src/engine.js:17288-17292`
- **Evidence & Root Cause:**
  1. **ขาดฟิลด์สำคัญของรัฐใหม่:** `triggerNPCFoundNewState` (`lines 3476-3513`) สร้างอ็อบเจกต์ `newState` ที่มีเฉพาะโครงสร้างยุคแรก (V1) และ wrapper `_origFoundStateV160` (`line 7279`) เรียกแค่ `ensureStateWorldSystems` ส่วน `executeClusterIndependenceV250` เรียกเพิ่มเพียง `ensureGlobalFinanceAndCurrencyV210`, `ensureUndergroundV250`, และ `ensureKinV250` เท่านั้น — **ไม่เคยกำหนด `regimeCategory` และไม่เรียก `ensureStateDeepProfileV170`, `ensureStateParliamentAndStrategicStatus`, `ensurePoliticalSimulationV200`, `ensurePartiesV260`**
  2. **ผลการทดสอบยืนยัน (Node.js Read-Only):** รัฐใหม่ `ST_885` ที่สร้างจาก `executeClusterIndependenceV250` มีค่า:
     - `regimeCategory: undefined` (ทำให้ `ensureUndergroundV250` ตั้ง `executivePowerV250 = 85` เสมอ และ `chooseGovernmentResponseV250` ตีความว่าไม่ใช่ทั้ง Democracy และ Authoritarian)
     - `partySystemV260: false`, `factions: false`, `politicalPressures: false`, `parliament: false`, `underground: false`, `militaryReadiness: false`, `resources12: false`
  3. **เมืองก่อตั้งของรัฐใหม่ถูกตีตราเป็นเมืองถูกยึดครอง (`isOccupied: true`):** ใน `executeClusterIndependenceV250` (`lines 27509-27529`) เมืองรองทั้งหมดในคลัสเตอร์ (`c.id !== leadCity.id`) ถูกโอนผ่าน `transferCityV230(world, c.id, newState.id)` ซึ่งตั้ง `c.isOccupied = true` และ `c.assimilation = 35` (`lines 17288-17289`) แม้บรรทัด `27516` จะแก้ `c.isOccupied = false` แต่ **ไม่ได้เปลี่ยน `c.originalOwnerId = newState.id`** และไม่รีเซ็ต `c.assimilation = 100` พอถึงบรรทัด `27529` ที่เรียก `syncCityIndex(world)` ซึ่งคำนวณ `c.isOccupied = c.stateId !== c.originalOwnerId` (`line 6145`) เมืองก่อตั้งทุกเมืองยกเว้นเมืองหลวงจึงถูกดีดกลับเป็น **`isOccupied: true`, `assimilation: 35`** ทันที!
     - ผลการทดสอบยืนยันบนคลัสเตอร์ 6 เมืองของ `FR`: มีเพียง `CITY_FR_MRS` (leadCity) ที่ `originalOwnerId: 'ST_885', isOccupied: false, assimilation: 100` ส่วนอีก 5 เมือง (`TLN, LYS, TLS, BOD, NTE`) กลายเป็น `originalOwnerId: 'FR', isOccupied: true, assimilation: 35` ทั้งหมด!
- **Domino Impact:**
  - รัฐเอกราชที่เพิ่งตั้งขึ้นใหม่ต้องเจอกบฏและจลาจลต่อต้านการยึดครองในเมืองของตัวเองทันทีตั้งแต่ Day 1 เพราะระบบ Occupation มองว่าเมืองเหล่านั้นเป็นเมืองต่างชาติที่ถูกยึดครอง
  - การขาด `regimeCategory`, `partySystemV260`, `factions`, `politicalPressures`, `parliament` ทำให้ระบบการเมือง พรรคการเมือง การเลือกตั้ง และความสัมพันธ์ภายในรัฐใหม่ทำงานเพี้ยนหรือตกไปใช้ค่า default ของเผด็จการทั้งหมด
- **Recommended Fix:**
  1. ใน `executeClusterIndependenceV250` หลังสร้าง `newState`: กำหนด `newState.regimeCategory` ตามสายของผู้นำ/อุดมการณ์ขบวนการ (เช่น `'Military_Junta'` หรือ `'Democracy'`) และเรียกชุด initializer ให้ครบ: `ensureStateDeepProfileV170`, `ensureStateParliamentAndStrategicStatus`, `ensurePoliticalSimulationV200`, `ensurePartiesV260`, `ensureRegionalParliamentsAndGovernorsV210`
  2. ในลูปโอน `clusterCities` (`lines 27509-27528`) ให้ตั้ง `c.originalOwnerId = newState.id; c.assimilation = 100; c.isOccupied = false;` ให้ครบทุกเมืองในคลัสเตอร์ก่อนเรียก `syncCityIndex(world)`

---

### `W2-07-03` — ขบวนการและประชามติไม่ตรวจสิทธิ์ความเป็นเจ้าของเมืองปัจจุบัน ทำให้ขโมยเมืองที่ถูกรัฐที่สามยึดครองไปแล้วได้
- **Severity:** `P0`
- **Category:** Stale City Reference / Territory Theft
- **Location:** `src/engine.js:27348-27365`, `src/engine.js:27429-27459`, `src/engine.js:27509-27528`, `src/engine.js:28119-28121`, `src/engine.js:28281-28306`, `src/engine.js:28594`
- **Evidence & Root Cause:**
  - มีเพียง `runMovementMonthV250` (`line 27745`) ที่กรอง `.filter((c) => c && c.stateId === st.id)` แต่ฟังก์ชันอื่นทั้งหมดในระบบกลับอ้างอิง `mov.cityIds` / `ref.cityIds` โดย **ไม่ตรวจสอบว่าเมืองเหล่านั้นยังเป็นของ `st.id` อยู่หรือไม่**:
    - `executeClusterIndependenceV250` (`line 27429`): `(mov.cityIds || []).map((id) => world.cities[id]).filter(Boolean)` — ไม่มี `c.stateId === parentState.id`
    - `applyReferendumAftermathV250` (`line 28282`), `initialYesPctV250` (`line 28120`), `runReferendumCycleV250` (`line 28594`): ไม่มี `c.stateId === st.id`
    - `setMovementResponseV250` (`lines 27348-27365`): แก้ `c.resentment` และ `c.regionalPolitics` บนทุกเมืองใน `mov.cityIds` โดยไม่ตรวจ `c.stateId === mov.stateId`
  - **ผลการทดสอบยืนยัน (Node.js Read-Only):** จำลองเมือง `cD` ของ `FR` มีประชามติ `INDEPENDENCE` ค้างอยู่ จากนั้น `DE` ยึดเมือง `cD` ไป (`cD.stateId = 'DE'`) เมื่อประชามติของ `FR` นับคะแนนผ่านในวันถัดมา `executeClusterIndependenceV250` **ขโมยเมือง `cD` ออกจาก `DE` ไปตั้งเป็นรัฐใหม่ `ST_885`** ทันที (`cD.stateId = 'ST_885', was DE!`)
- **Domino Impact:**
  - รัฐที่สามซึ่งทำสงครามชนะและยึดเมืองมาได้แล้ว หรือรัฐที่เพิ่งรวมชาติกัน ถูกขโมยดินแดนดื้อๆ จากประชามติเก่าของรัฐเดิมที่ค้างอยู่ในคิว หรือถูกคำสั่ง `CRACKDOWN`/`CONCEDE` ของรัฐบาลเก่าข้ามประเทศมาแก้ค่าความไม่พอใจในเมืองของตน
- **Recommended Fix:**
  - เพิ่มเงื่อนไข `.filter((c) => c && c.stateId === st.id)` ในทุกจุดที่อ่าน `mov.cityIds` และ `ref.cityIds` (`executeClusterIndependenceV250`, `applyReferendumAftermathV250`, `stepActiveReferendumsV250`, `initialYesPctV250`, `setMovementResponseV250`, `runReferendumCycleV250`)
  - ใน `stepActiveReferendumsV250` หากประชามติระดับภูมิภาค (`AUTONOMY` / `INDEPENDENCE`) เหลือเมืองใน `ref.cityIds` ที่ยังเป็นของ `st.id` เท่ากับ 0 เมือง ให้ยกเลิกและเก็บเข้า `referendumArchive` ทันที

---

### `W2-07-04` — Sign Inversion: กบฏติดอาวุธ (`ARMED`) ในเมืองที่ถูกยึดครองกลับ "เพิ่ม" กำลังทหารยึดครองฟรี +1,200 นายทุกเดือน
- **Severity:** `P1`
- **Category:** Sign Inversion / Economy & Military Exploit
- **Location:** `src/engine.js:27903-27905`
- **Evidence & Root Cause:**
  ```js
  if (c.isOccupied) {
    c.garrisonStrength = Math.round((c.garrisonStrength || 15000) * 0.997 + 1200);
  }
  ```
  - ภายใต้บล็อกผลกระทบรายเดือนของการก่อความไม่สงบติดอาวุธ (`nextPhase === 'ARMED'`), สำหรับเมืองที่ถูกยึดครอง (`c.isOccupied`), โค้ดคูณ `0.997` (ลดลง 0.3% = `-45` นายที่ฐาน 15,000) แต่กลับ **บวก `+ 1200` นาย** เข้าไปโดยไม่หักจากกำลังพลหรือคลังของรัฐผู้ยึดครอง!
  - จุดสมดุลของสมการ $G_{t+1} = 0.997 G_t + 1200$ คือ $G^* = 1200 / 0.003 = 400,000$ นาย
  - **ผลการทดสอบยืนยัน (Node.js Read-Only):** เมืองที่ถูกยึดครองเริ่มต้น `garrisonStrength = 15,000` หลังโดนกบฏติดอาวุธโจมตี 1 เดือน กำลังพลยึดครองพุ่งเป็น **`16,155`** (+1,155 นาย)
- **Domino Impact:**
  - ยิ่งมีกบฏติดอาวุธในเมืองที่ถูกยึดครองยาวนานเท่าไร กองทหารรักษาการณ์ของฝ่ายยึดครองยิ่งเสกกำลังพลเพิ่มฟรีทุกเดือนจนถึง 400,000 นาย ซึ่งสวนทางกับความเป็นจริงทางทหาร (และขัดกับบรรทัด `27906` ของเมืองปกติที่ลด `c.troops * 0.997` ลง)
- **Recommended Fix:**
  - แก้เป็นลดกำลังพลจากการสูญเสียการรบกองโจร เช่น `c.garrisonStrength = Math.max(1000, Math.round((c.garrisonStrength || 15000) * 0.96 - 300))` หรือหากตั้งใจจำลองการเสริมกำลังรักษาการณ์ ต้องหักกำลังพลจริงจากค่ายทหาร/งบประมาณของรัฐผู้ยึดครองแทนการเสกตัวเลขขึ้นมาจากอากาศ

---

### `W2-07-05` — ละเมิด Strict Neutrality & ตรรกะผู้หนุนหลังก่อการร้ายพัง: Fallback ล็อกเป้า `'TH'` (หรือพันธมิตร/รัฐพลัดถิ่น) เป็นผู้บงการก่อการร้ายและยัดเข้า `rivalries` ทันที
- **Severity:** `P1`
- **Category:** Strict Neutrality Violation / Diplomacy Corruption / Terror Sponsor Bug
- **Location:** `src/engine.js:28772-28783`, `src/engine.js:28979-29001`
- **Evidence & Root Cause:**
  1. ใน `rollTerrorPerpetratorV250` (`lines 28772-28783`) สำหรับเหตุก่อการร้ายแบบ `FOREIGN_SPONSORED` (สัดส่วน 25% ของเหตุทั้งหมด):
     ```js
     const spId = (st && st.underground && st.underground.foreignSponsorId) ||
       (st && st.rivalries && st.rivalries[0]) ||
       Object.keys((world && world.states) || {}).find((id) => st && id !== st.id) ||
       null;
     ```
     - ไม่ตรวจสอบว่า `foreignSponsorId` หรือ `rivalries[0]` เป็น **รัฐพลัดถิ่น (`isExiled`)**, **ตัวเอง (`id === st.id`)**, หรือ **พันธมิตร (`Alliance`)** หรือไม่
     - เมื่อรัฐเป้าหมายไม่มี `foreignSponsorId` และไม่มี `rivalries` โค้ด fallback `Object.keys(world.states).find((id) => st && id !== st.id)` จะหยิบคีย์แรกใน `world.states` เสมอ — ซึ่งใน `createInitialWorld` คีย์ 6 อันดับแรกคือ `['TH', 'US', 'CN', 'RU', 'JP', 'IN']` จึงล็อกเป้าไปที่ **`'TH'` เสมอสำหรับทุกประเทศอื่นในโลก** (และ `'US'` สำหรับ `'TH'`) ไม่ว่าประเทศนั้นจะเป็นพันธมิตรใกล้ชิดกับไทยแค่ไหนก็ตาม!
  2. ซ้ำร้ายใน `spawnTerrorAttackV250` (`lines 28979-28988`) ทันทีที่มี `perp.sponsorId` โค้ดจะทำสิ่งนี้ **100% ทุกครั้ง** (อยู่นอกเงื่อนไข `rng.chance(0.06)` ที่เป็นโอกาสถูกเปิดโปง!):
     - ยัด `spSt.id` เข้า `st.rivalries` ถาวร (`st.rivalries.push(spSt.id)`)
     - เพิ่ม `borderTension +20` กับ `spSt.id`
     - คำนวณ `calculateStateThreatPerceptionsV210(world)` ใหม่
  3. **ผลการทดสอบยืนยัน (Node.js Read-Only):** ลบ `rivalries` ของ `JP` แล้วสุ่มก่อการร้าย 50 ครั้ง -> ทุกครั้งที่ออก `FOREIGN_SPONSORED` ผู้บงการคือ **`['TH']` 100%** และ `JP.rivalries` กลายเป็น **`['TH']`** ทันที!
- **Domino Impact:**
  - ทำลายความเป็นกลางอย่างรุนแรง (`'TH'` ถูกกล่าวหาว่าเป็นรัฐผู้สนับสนุนการก่อการร้ายระดับโลกโดยอัตโนมัติในทุกประเทศที่ไม่มีศัตรู)
  - ทำลายพันธมิตรอย่างไร้เหตุผล (ประเทศพันธมิตรกันเองถูกยัดเป็น `rivalries` และเพิ่มความตึงเครียดชายแดน +20 ทั้งที่ยังไม่ถูกเปิดโปงในเงื่อนไข 6%)
- **Recommended Fix:**
  1. กรองผู้สมัคร `spId` ใน `rollTerrorPerpetratorV250` ให้คัดเฉพาะรัฐที่ `!o.isExiled && o.id !== st.id` และ **ไม่ใช่พันธมิตร** (`rel.status !== 'Alliance'`) โดยเลือกจากรัฐที่มีสถานะ `War`/`Hostile` หรือคะแนนความสัมพันธ์ต่ำสุด (`score < 40`) แบบสุ่มด้วย `rng` หากไม่มีรัฐศัตรูที่เข้าเกณฑ์เลย ให้เปลี่ยนประเภทผู้ก่อเหตุเป็น `'UNKNOWN_EXTREMIST'` แทนการสุ่มหยิบเพื่อนบ้าน/พันธมิตร
  2. ย้ายการเพิ่ม `st.rivalries` และ `borderTension +20` เข้าไปอยู่ภายในบล็อก `if (opts.forceSponsorExpose || rng.chance(0.06))` เพื่อให้การเป็นศัตรูเกิดขึ้นเฉพาะเมื่อสืบสวนเปิดโปงผู้บงการได้จริงเท่านั้น

---

### `W2-07-06` — ละเมิด Strict Neutrality: การยกเว้น `playerStateId` ใน 3 ลูปหลัก, ฮาร์ดโค้ด `'US'`/`'ALLIANCE_NATO'`/`'Thailand'`, และ Order Bias ใน `TERROR_SOLIDARITY`
- **Severity:** `P1`
- **Category:** Strict Neutrality Violation / Hardcoded Bias
- **Location:** `src/engine.js:28061`, `src/engine.js:28160`, `src/engine.js:28222`, `src/engine.js:28427`, `src/engine.js:28610`, `src/engine.js:29004-29006`, `src/engine.js:29164`, `src/engine.js:3481`
- **Evidence & Root Cause:**
  1. **การยกเว้น `playerStateId` แบบตายตัว:**
     - `runMovementCycleV250` (`line 28061`): `if (world.aiSandbox === false && st.id === world.playerStateId) return false;` — ให้ `playerStateId` ปลอดขบวนการแบ่งแยกดินแดน
     - `runReferendumCycleV250` (`line 28610`): `!(world.aiSandbox === false && s.id === world.playerStateId)` — ยกเว้นประชามติ
     - `runTerrorCycleV250` (`line 29164`): `!(world.aiSandbox === false && s.id === world.playerStateId)` — ให้ภูมิคุ้มกันก่อการร้าย 100%
     *(หมายเหตุ: ค่าเริ่มต้นของเกมคือ `world.playerStateId = 'TH'`; แม้ในโหมด Pure Observer `aiSandbox = true` แต่ทันทีที่ปิด `aiSandbox` รัฐที่เป็น `playerStateId` จะได้รับเกราะป้องกันพิเศษที่ไม่สมมาตรทันที)*
  2. **ฮาร์ดโค้ดชื่อประเทศ/พันธมิตร/ภูมิภาค:**
     - `initialYesPctV250` (`line 28160`): fallback `bigMemberId` เป็น `'US'`
     - `callReferendumV250` (`line 28222`) และ `applyReferendumAftermathV250` (`line 28427`): fallback `allianceId` เป็น `'ALLIANCE_NATO'`
     - `triggerNPCFoundNewState` (`line 3481`): fallback `region` เป็น `'Thailand'`
  3. **Order Bias ในข้อความแสดงความเสียใจ (`TERROR_SOLIDARITY`):**
     - `spawnTerrorAttackV250` (`lines 29004-29006`):
       ```js
       const friends = Object.values(world.states)
         .filter((o) => o && !o.isExiled && o.id !== stateId && o.id !== perp.sponsorId && (st.relations?.[o.id]?.score ?? 55) >= 55)
         .slice(0, rng.int(2, 4));
       ```
       ไม่เรียงตามคะแนนความสัมพันธ์และไม่สุ่มด้วย `rng` แต่ตัด `.slice(0, 2..4)` ตรงๆ จากลำดับคีย์ของ `world.states` ทำให้ 2–4 รัฐแรก (`TH, US, CN, RU`) ได้โบนัสความสัมพันธ์ `+1` และออกข่าว `SOLIDARITY` แทบทุกครั้งที่เกิดเหตุก่อการร้ายทั่วโลก!
- **Domino Impact:**
  - ขัดหลัก **100% Strict Neutrality** และ **100% Organic Emergence** — รัฐที่อยู่ต้นตาราง `world.states` สะสมคะแนนความสัมพันธ์ทั่วโลกสูงกว่าประเทศอื่นโดยไม่มีเหตุผลทางการทูต และ `playerStateId` มีภูมิคุ้มกันพิเศษเมื่อปิด `aiSandbox`
- **Recommended Fix:**
  1. ลบเงื่อนไขยกเว้น `playerStateId` ออกจาก `runMovementCycleV250`, `runReferendumCycleV250`, และ `runTerrorCycleV250` ให้ทุกรัฐอยู่ภายใต้กฎจำลองเดียวกัน 100%
  2. แทนที่ fallback `'US'` และ `'ALLIANCE_NATO'` ด้วยการตรวจ `null` (หากไม่มีพันธมิตรจริงให้คืน `{ ok: false }` หรือใช้ค่ากลางโดยไม่อ้างถึงรัฐ/พันธมิตรเจาะจง) และเปลี่ยน fallback `'Thailand'` เป็น `'Global'` หรือ `'Unknown'`
  3. ใน `TERROR_SOLIDARITY` ให้เรียงตามคะแนนความสัมพันธ์สูงสุดหรือสุ่มเลือกด้วย `rng` จากกลุ่มมิตรประเทศทั้งหมดแทน `.slice(0, ...)`

---

### `W2-07-07` — ขบวนการที่จบลงผ่านประชามติ (`AUTONOMY_DEAL`, `SUPPRESSED`, `INDEPENDENT`) ไม่ถูกลบออกจาก Active List ทำให้ "ฟื้นคืนชีพ" เองในเดือนถัดไป
- **Severity:** `P1`
- **Category:** State Machine / Lifecycle Leak
- **Location:** `src/engine.js:28311-28337`, `src/engine.js:28360-28368`, `src/engine.js:28413-28416`, `src/engine.js:27753`, `src/engine.js:27854-27867`
- **Evidence & Root Cause:**
  1. ใน `applyReferendumAftermathV250`:
     - **กรณี `AUTONOMY` ผ่าน + `LEGAL` (`lines 28413-28416`):** ตั้ง `mov.phase = 'AUTONOMY_DEAL'` แต่ **ไม่ splice `mov` ออกจาก `world.undergroundV250.movements` และไม่เก็บเข้า `movementArchive`**
     - **กรณี `INDEPENDENCE` ผ่าน + `ILLEGAL` ถูกปราบ (`lines 28360-28368`):** ตั้ง `mov.phase = 'SUPPRESSED'`, `mov.strength = Math.min(10, mov.strength)` (อาจเหลือ `6–10` ซึ่ง `>= 5`!), และจำคุกแกนนำ (`imprisonedUntilTick = tick + 360`) แต่ **ไม่ลบ `mov` ออกจาก `movements`**
     - **กรณี `INDEPENDENCE` ผ่าน + `LEGAL`/`RECOGNISE` (`lines 28317-28333`):** เรียก `executeClusterIndependenceV250` ซึ่งตั้ง `mov.phase = 'INDEPENDENT'` แต่ **ไม่เช็กผลลัพธ์ `indRes.ok`** (ถ้าล้มเหลวยังลงข่าวว่าแยกตัวสำเร็จ!) และ **ไม่ลบ `mov` ออกจาก `movements`** เพื่อเก็บเข้า `movementArchive`
  2. เมื่อถึงรอบ `runMovementMonthV250` เดือนถัดไป:
     - `mov` ที่มี `phase = 'AUTONOMY_DEAL'` หรือ `'SUPPRESSED'` (strength `>= 5`) ยังอยู่ในลูป `active` -> โค้ดคำนวณ `nextPhase = computeMovementPhaseV250(mov.strength, mov.armed)` ซึ่งทับ `mov.phase` กลับเป็น `'MOBILIZED'` หรือ `'AGITATION'` ทันที! และเพราะ `phaseOrder['AUTONOMY_DEAL']` คือ `undefined` (0) จึงลงข่าว `PHASE_UP_MOBILIZED` ซ้ำอีกรอบ!
  3. **ผลการทดสอบยืนยัน (Node.js Read-Only):** หลังประชามติ `AUTONOMY` (`LEGAL`) ผ่าน `mov.phase = 'AUTONOMY_DEAL', inActive = true` -> หลังเรียก `runMovementMonthV250` 1 ครั้ง กลายเป็น **`mov.phase = 'MOBILIZED', inActive = true`** ทันที!
- **Domino Impact:**
  - ข้อตกลงปกครองตนเองและการปราบปรามประชามติเถื่อน **ไร้ผลในทางปฏิบัติ** เพราะขบวนการฟื้นคืนชีพกลับมาเป็น `MOBILIZED` เองทุกเดือน และกินโควตา active movement (cap 12) โดยเปล่าประโยชน์
  - หาก `executeClusterIndependenceV250` คืน `ok: false` (เช่น กรณีรัฐ `ST_` หรือมีรัฐกบฏอยู่แล้ว) พงศาวดารจะโกหกว่าแยกตัวสำเร็จทั้งที่แผนที่ไม่มีอะไรเปลี่ยน
- **Recommended Fix:**
  - สร้างฟังก์ชันช่วย `archiveMovementV250(world, mov)` เพื่อ splice ออกจาก `world.undergroundV250.movements` และ unshift เข้า `movementArchive` (cap 40) แล้วเรียกใช้ทุกครั้งที่ `mov.phase` เข้าสู่ terminal state (`AUTONOMY_DEAL`, `SUPPRESSED`, `INDEPENDENT`)
  - ใน `applyReferendumAftermathV250` ต้องตรวจ `const indRes = executeClusterIndependenceV250(...)` และบันทึกข่าว `NEGOTIATED_SEPARATION` / `RECOGNISE` + archive `mov` เฉพาะเมื่อ `indRes && indRes.ok` เท่านั้น

---

### `W2-07-08` — รัฐพลัดถิ่น (`isExiled: true`) ยังสามารถรันประชามติ วิกฤตตัวประกัน ขบวนการ และการก่อการร้ายต่อไปได้
- **Severity:** `P1`
- **Category:** Exiled State Guard Missing
- **Location:** `src/engine.js:27216-27225`, `src/engine.js:28182-28193`, `src/engine.js:28489-28493`, `src/engine.js:28794-28806`, `src/engine.js:29033-29040`
- **Evidence & Root Cause:**
  1. `stepActiveReferendumsV250` (`line 28490`): ตรวจเฉพาะ `if (!st)` **ไม่ตรวจ `st.isExiled`** หากรูประชามติถูกประกาศก่อนรัฐล่มสลาย รัฐพลัดถิ่นจะยังคงเดินหน้าแคมเปญ โหวต ประกาศผล และรัน `applyReferendumAftermathV250` (เปลี่ยนสมาชิกพันธมิตร แก้รัฐธรรมนูญ หรือตั้งรัฐใหม่) ได้ต่อ
  2. `stepHostageCrisesV250` (`line 29034`): ตรวจเฉพาะ `if (!st)` **ไม่ตรวจ `st.isExiled`** และไม่ตรวจว่า `city.stateId === st.id` หากรูปรัฐถูกล้มล้างหรือเสียเมืองระหว่างวิกฤตตัวประกัน 3–12 วัน รัฐบาลพลัดถิ่นจะยังส่งรัฐมนตรีเจรจาหรือส่งคอมมานโดบุกชิงตัวประกันในเมืองของรัฐอื่น!
  3. `spawnMovementV250` (`line 27216`), `callReferendumV250` (`line 28182`), และ `spawnTerrorAttackV250` (`line 28794`) ไม่มี guard `if (st.isExiled) return { ok: false, ... }` ทำให้ผู้เรียกภายนอกหรือ event เชื่อมโยงสามารถสร้างขบวนการ/ประชามติ/เหตุก่อการร้ายบนรัฐพลัดถิ่นได้
- **Domino Impact:**
  - รัฐที่สิ้นชาติไปแล้วออกข่าวจัดประชามติระดับชาติ เข้า-ออกพันธมิตร หรือส่งหน่วยรบพิเศษบุกอาคารในเมืองของประเทศผู้ชนะสงคราม สร้างความขัดแย้งในพงศาวดารและทำลายความสมจริงของโลกจำลอง
- **Recommended Fix:**
  - เพิ่ม guard `if (!st || st.isExiled)` ใน `spawnMovementV250`, `callReferendumV250`, `stepActiveReferendumsV250` (ลบและเก็บเข้า archive พร้อมระบุยกเลิก), `spawnTerrorAttackV250`, และ `stepHostageCrisesV250` (รวมทั้งตรวจ `city && city.stateId === st.id`)

---

### `W2-07-09` — Sign Inversion ในสูตรประชามติพันธมิตร (`ALLIANCE_MEMBERSHIP`) และโค้ดแบ่งที่นั่งสภาท้องถิ่นสองฝั่งเหมือนกันเป๊ะ
- **Severity:** `P1`
- **Category:** Sign Inversion / Logic Defect
- **Location:** `src/engine.js:28157-28162`, `src/engine.js:28297-28304`, `src/engine.js:28429-28438`
- **Evidence & Root Cause:**
  1. **สูตร `ALLIANCE_MEMBERSHIP` กลับหัวเมื่อเป็นประชามติ "ลาออก" (`lines 28157-28162` vs `28430-28431`):**
     - เมื่อรัฐ `st` เป็นสมาชิกพันธมิตรอยู่แล้ว ผล `PASSED` หมายถึงการ **ลาออก (`action = 'leave'`)**
     - แต่ใน `initialYesPctV250` สูตรคือ `raw = 0.5 * oppStr + 0.3 * (relScore - 40) + 18` ทั้งกรณีเข้าและออก! ส่งผลให้เมื่อรัฐเป็นสมาชิกอยู่แล้ว **ยิ่งมีความสัมพันธ์ดีกับหัวหน้าพันธมิตร (`relScore = 95`) ประชาชนยิ่งโหวต YES เพื่อลาออกจากพันธมิตรสูงขึ้น (+16.5%)** และในทางกลับกันยิ่งเกลียดหัวหน้าพันธมิตรยิ่งโหวตอยู่ต่อ!
  2. **เงื่อนไข `if / else` ที่เหมือนกัน 100% (`lines 28297-28304`):**
     ```js
     if (ref.calledBy === 'GOVERNMENT') {
       par.rulingSeats = clamp((par.rulingSeats || Math.round(total * 0.5)) + deltaSeats, 1, total - 1);
       par.oppositionSeats = total - par.rulingSeats;
     } else {
       // Regional/movement won -> shift toward regional ruling/autonomist side
       par.rulingSeats = clamp((par.rulingSeats || Math.round(total * 0.5)) + deltaSeats, 1, total - 1);
       par.oppositionSeats = total - par.rulingSeats;
     }
     ```
     ไม่ว่ารัฐบาลกลางชนะประชามติ หรือสภาท้องถิ่น/ขบวนการแบ่งแยกดินแดนชนะประชามติ ทั้งสองกรณีต่างบวก `+ deltaSeats` ให้ `par.rulingSeats` เหมือนกันทั้งหมดโดยไม่คำนึงว่า `centralGovAlignment` ของสภาเมืองนั้นเป็นฝ่ายรัฐบาลหรือฝ่ายค้าน
- **Domino Impact:**
  - พันธมิตรที่เหนียวแน่นที่สุดกลับมีโอกาสแตกจากประชามติลาออกสูงกว่าพันธมิตรที่ร้าวฉาน
  - ชัยชนะของขบวนการต่อต้านในประชามติอาจไปเพิ่มที่นั่งให้ฝ่ายรัฐบาลกลางในสภาเมืองที่ `centralGovAlignment === 'ALIGNED'`
- **Recommended Fix:**
  1. ใน `initialYesPctV250` สำหรับ `ALLIANCE_MEMBERSHIP`: ตรวจ `const isMember = !!(al && Array.isArray(al.members) && al.members.includes(st.id));` หาก `isMember` ให้กลับเครื่องหมายเป็น `0.5 * oppStr + 0.3 * (60 - relScore) + 12` (สัมพันธ์แย่ -> อยากลาออก)
  2. ใน `applyReferendumAftermathV250` (`lines 28297-28304`): ตรวจ `c.regionalPolitics.centralGovAlignment === 'OPPOSITION_STRONGHOLD'` เพื่อตัดสินว่าฝ่ายไหนคือ `rulingSeats` ในสภาท้องถิ่น แล้วค่อยเพิ่มหรือลด `deltaSeats` ให้ถูกขั้ว

---

### `W2-07-10` — ประกาศข่าวลวง "สังหารผู้นำขบวนการ" ทั้งที่ NPC ยังมีชีวิตอยู่ และแกนนำที่ตาย/ถูกจำคุกยังออกปราศรัยได้
- **Severity:** `P2`
- **Category:** Dead/Imprisoned Leader Handling / Narrative-State Mismatch
- **Location:** `src/engine.js:27342`, `src/engine.js:27626`, `src/engine.js:27752-27760`, `src/engine.js:27973-28003`, `src/engine.js:28513`
- **Evidence & Root Cause:**
  1. **ข่าวลวง `LEADER_KILLED` (`lines 27974-28003`):**
     ```js
     if (typeof startPlotFn === 'function' && rng.chance(0.50)) {
       startPlotFn(world, { sponsorId: st.id, targetId: oldLeader.id, kind: 'TRAITOR_HUNT' });
     } else {
       handleNPCDeath(world, oldLeader, 'ถูกสังหารในปฏิบัติการต่อต้านการก่อความไม่สงบ');
     }
     // บรรทัดถัดมาเปลี่ยนผู้นำใหม่และลงข่าว LEADER_KILLED ทันทีทั้งสองสาขา!
     ```
     เมื่อเข้าสาขา `startAssassinationPlotV240` (50% ของโอกาสทั้งหมด) ระบบแค่ *เริ่มแผนลอบสังหาร* ซึ่งอาจล้มเหลวหรือยังไม่เกิดในวันนั้น แต่โค้ดกลับเปลี่ยน `mov.leaderId` และลงข่าว `SEPARATISM_LEADER_KILLED_TEMPLATES_V250` ("สิ้นชื่อ {leader}! ... ถูกปลิดชีพ") ทันทีขณะที่ `oldLeader.alive === true`!
  2. **แกนนำที่ตายหรือถูกจำคุกยังคงใช้งานอยู่:**
     - `runMovementMonthV250` (`line 27753`) ตรวจเฉพาะ `!leader || !leader.alive` **ไม่ตรวจ `leader.imprisonedUntilTick > world.tick` หรือ `leader.statusState === 'arrested'`** และรันแค่ทุก 30 วัน
     - ระหว่างรอบ 30 วัน `stepActiveReferendumsV250` (`line 28513`) ดึง `mov.leaderId` มาเป็น `yesSpeaker`/`noSpeaker` ในข่าวผลโพลประชามติโดยไม่ตรวจ `alive` หรือ `imprisonedUntilTick` เช่นเดียวกับ `setMovementResponseV250` (`line 27342`) และ `stepMovementNegotiationOrSplitV250` (`line 27626`)
- **Domino Impact:**
  - พงศาวดารรายงานว่าผู้นำขบวนการเสียชีวิตแล้ว แต่ผู้เล่นยังเห็นตัวละครเดิมมีชีวิตและมีบทบาทต่อในระบบ NPC/ตระกูล (และอาจตายซ้ำอีกรอบเมื่อแผน `TRAITOR_HUNT` สำเร็จ)
  - ผู้นำที่เสียชีวิตหรือถูกขังคุก 360 วันยังปรากฏชื่อเป็นโฆษกหาเสียงประชามติหรือเจรจากับรัฐบาล
- **Recommended Fix:**
  1. หากเลือกสาขา `startAssassinationPlotV240` ให้ **ไม่** เปลี่ยนตัวผู้นำและ **ไม่** ลงข่าว `LEADER_KILLED` ล่วงหน้า (ให้รอจนกว่า `oldLeader.alive === false` จริงจากระบบลอบสังหารค่อยเปลี่ยนตัวผู้นำและบันทึกข่าว)
  2. เพิ่ม helper `isLeaderUnavailableV250(world, npc)` ที่เช็ก `!npc || !npc.alive || npc.statusState === 'arrested' || (npc.imprisonedUntilTick || 0) > (world.tick || 0)` แล้วใช้ทั้งใน `runMovementMonthV250`, `setMovementResponseV250`, `stepMovementNegotiationOrSplitV250`, และ `stepActiveReferendumsV250`

---

### `W2-07-11` — สแปมประชามติไร้ Cooldown และ V2.6.0 Party-Majority Guard (`P7-2`) เป็น Dead Code
- **Severity:** `P2`
- **Category:** Infinite Spam / Dead Guard Integration
- **Location:** `src/engine.js:28587-28628`, `src/engine.js:35951-35980`
- **Evidence & Root Cause:**
  1. **ไม่มี Per-State Referendum Cooldown:** `runReferendumCycleV250` ตรวจเพียงว่าไม่มีประชามติที่กำลัง `active` อยู่บนรัฐนั้น (`!referendums.some(r => r.stateId === st.id)`) เมื่อประชามติจบ 25 วันของ `AFTERMATH` และถูกเก็บเข้า `referendumArchive` รัฐเดิมสามารถจัดประชามติใหม่ได้ทันทีในรอบ 7 วันถัดไป โดยเฉพาะ `CONSTITUTIONAL_REFORM` ที่เมื่อผ่านแล้วดัน `executivePowerV250 +15` ยิ่งทำให้เงื่อนไข `executivePowerV250 >= 55 && headAmb >= 75` เป็นจริงตลอดไป และเลื่อน `nextElectionYear += 1` ซ้ำได้ทุก ~60 วันไม่รู้จบ!
  2. **V2.6.0 Guard `P7-2` ไม่เคยถูกเรียกใช้จริง:** ใน V2.6.0 wrapper ของ `callReferendumV250` (`lines 35955-35977`) กำหนดเงื่อนไขบังคับให้พรรคสายปกครองตนเอง/แยกดินแดนต้องครองเสียง >= 50% ในสภาท้องถิ่นเฉพาะเมื่อ `opts.requirePartyMajority || opts.autoRegionalTrigger` เป็นจริง — แต่ใน `runReferendumCycleV250` (`lines 28601-28605`) กลับเรียก:
     ```js
     callReferendumV250(world, m.stateId, refType, {
       calledBy: 'REGIONAL_PARLIAMENT',
       cityIds: m.cityIds.slice(),
       rng
     });
     ```
     โดย **ไม่ได้ส่ง `autoRegionalTrigger: true`** ทำให้ guard ดังกล่าวกลายเป็น Dead Code สำหรับประชามติอัตโนมัติทั้งหมด!
- **Domino Impact:**
  - รัฐที่มี `executivePowerV250 >= 55` หรือขบวนการ `MOBILIZED` สแปมประชามติซ้ำซากตลอดเกม เลื่อนเลือกตั้งออกไปหลายสิบปี และสภาท้องถิ่นที่พรรคแยกดินแดนไม่ได้ครองเสียงข้างมากยังสั่งจัดประชามติเอกราชได้ตลอดเวลา
- **Recommended Fix:**
  1. บันทึก `st._lastReferendumEndTickV250 = world.tick` เมื่อประชามติจบลง และกำหนด cooldown อย่างน้อย `360` ticks (1 ปี) ต่อรัฐ (หรือ `720` ticks สำหรับประเภทเดียวกัน) ใน `runReferendumCycleV250`
  2. ส่ง `autoRegionalTrigger: true` ใน `runReferendumCycleV250` (`lines 28601-28605`) หรือเปลี่ยนเงื่อนไขใน wrapper `line 35955` ให้ตรวจ `opts.calledBy === 'REGIONAL_PARLIAMENT'` โดยตรงเมื่อไม่ได้บังคับข้าม

---

### `W2-07-12` — มาตรการรัฐบาล (`CONCEDE`, `CO_OPT`, `AUTONOMY_DEAL`) ไม่ลด `unrest` / `insurgentCells` และ `setMovementResponseV250` มีช่องโหว่สแปมใน Tick เดียว
- **Severity:** `P2`
- **Category:** Government Response Mechanics / Unrest & Cooldown Bug
- **Location:** `src/engine.js:27331-27386`, `src/engine.js:27629-27642`, `src/engine.js:27815-27844`
- **Evidence & Root Cause:**
  1. **ไม่ลด `c.unrest` และ `c.insurgentCells`:**
     - `CONCEDE` (`lines 27815-27822`): ลดเฉพาะ `autonomyDemandPct -3` แต่ไม่ลด `c.unrest`, `c.resentment`, หรือ `st.politicalPressures.publicUnrest`
     - `CO_OPT` (`lines 27831-27838`): ลด `mov.popularSupport -1.0` ที่บรรทัด `27838` แต่บรรทัด `27844` (`mov.popularSupport += (mov.strength - mov.popularSupport) * 0.35`) ดึงค่ากลับขึ้นทันที 35% ของส่วนต่าง และไม่ลด `c.unrest` หรือ `c.resentment`
     - `AUTONOMY_DEAL` (`lines 27629-27642`): เมื่อขบวนการระดับ `ARMED` ยอมลงนามสันติภาพ โค้ดลด `c.resentment -12` และ `autonomyDemandPct -15` แต่ **ไม่ลด `c.unrest` และไม่ล้าง `c.insurgentCells`** (ซึ่งสะสมได้ถึง 20 เซลล์!) ทำให้เมืองยังคงเกิดเหตุก่อความไม่สงบจาก `insurgentCells` ต่อแม้ลงนามสันติภาพไปแล้ว
  2. **สแปม `setMovementResponseV250` ได้ไม่จำกัด:** ฟังก์ชัน `setMovementResponseV250` (`lines 27346-27367`) หัก `mov.strength - 4` (`CRACKDOWN`) หรือ `autonomyDemandPct - 3` (`CONCEDE`) ทันทีทุกครั้งที่ถูกเรียก โดยไม่ตรวจว่าท่าทีเดิมเป็น `kind` เดียวกันอยู่แล้วหรือไม่ หรือเรียกซ้ำใน tick เดียวกันหรือไม่
- **Domino Impact:**
  - รัฐบาลที่เลือกแนวทางสันติ/ผ่อนปรนไม่สามารถลดความวุ่นวายรายเมือง (`c.unrest`) และเซลล์กบฏ (`c.insurgentCells`) ได้จริง ทำให้เมืองเกิดจลาจลซ้ำแม้เซ็นข้อตกลงสันติภาพแล้ว
  - การเรียก `setMovementResponseV250` ซ้ำๆ สามารถบีบกำลังขบวนการจาก 100 ลงเหลือ 0 ได้ใน tick เดียว
- **Recommended Fix:**
  1. ให้ `CONCEDE` ลด `c.unrest -2`, `c.resentment -2`; ให้ `CO_OPT` ลด `c.unrest -1.5`, `c.resentment -1.5`; และให้ `AUTONOMY_DEAL` ลด `c.unrest` อย่างน้อย `-25` และรีเซ็ต `c.insurgentCells = 0`
  2. ใน `setMovementResponseV250` หาก `mov.response?.kind === kind` หรือ `(world.tick - mov.response.sinceTick) < 15` ให้ไม่ออกผลกระทบ immediate ซ้ำ

---

### `W2-07-13` — การแตกตัวของขบวนการ (`SPLIT`) สร้างขบวนการผีเมื่อเต็ม Cap 12, ละเมิดกฎ 1 ขบวนการต่อเมือง และขาด Side Effects
- **Severity:** `P2`
- **Category:** Data Integrity / Ghost Event
- **Location:** `src/engine.js:27661-27726`
- **Evidence & Root Cause:**
  1. ที่ `lines 27663-27665` โค้ดดึงเมืองออกจากขบวนการแม่ด้วย `splitCityId = mov.cityIds.pop()` ก่อนจะตรวจ cap — ต่อมาที่ `lines 27708-27710` หาก `world.undergroundV250.movements.length >= 12` โค้ด **ไม่ push `newMov` เข้า `movements`** แต่ยังคงลงข่าว `SEPARATISM` (`subKind: 'SPLIT'`) และคืน `{ outcome: 'SPLIT', splitMovement: newMov }` ทำให้เกิดขบวนการผีที่หายสาบสูญและเมืองที่ถูก `pop()` หลุดหายไปเฉยๆ
  2. ที่ `lines 27666-27670` หาก `mov.cityIds.length === 1` และหาเมืองสำรองไม่ได้ โค้ด fallback ใช้ `leadCity.id` เดิม ทำให้ `mov` และ `newMov` **ครองเมืองเดียวกันซ้ำซ้อน** (ละเมิดเงื่อนไข `usedCities` ของระบบ)
  3. `newMov` เกิดในสถานะ `phase: 'ARMED', armed: true` (`lines 27698, 27701`) แต่ไม่เรียก `applyMovementPhaseAlignmentV250(world, newMov)` และไม่เรียก `registerMovementProxyOpV250(world, newMov)`
- **Domino Impact:**
  - ข่าวพงศาวดารประกาศการเกิดขบวนการติดอาวุธใหม่แต่ไม่มีตัวตนในระบบ หรือเกิดสองขบวนการซ้อนกันในเมืองเดียวและซ้อนทับผลกระทบรายเดือนเป็นสองเท่า
- **Recommended Fix:**
  - ตรวจ `if (world.undergroundV250.movements.length >= 12) return { outcome: 'CONTINUE' };` และตรวจว่ามีเมืองที่ไม่ซ้ำ (`splitCityId && splitCityId !== mov.cityIds[0]`) **ก่อน** ทำการ `pop()` หรือสร้าง NPC/ขบวนการใหม่ จากนั้นเรียก `applyMovementPhaseAlignmentV250` และ `registerMovementProxyOpV250` ให้ `newMov` ด้วย

---

### `W2-07-14` — การดีดรายการเก่าออกเมื่อเต็ม Cap ทิ้งสถานะค้าง และขบวนการในรัฐเกิดใหม่ (`ST_`) ติดลูปไม่สามารถประกาศเอกราชได้ตลอดกาล
- **Severity:** `P2`
- **Category:** Cap Eviction Cleanup / Secession Deadlock
- **Location:** `src/engine.js:27301-27305`, `src/engine.js:28250-28254`, `src/engine.js:7267`, `src/engine.js:28007-28015`
- **Evidence & Root Cause:**
  1. **Silent Eviction Without Cleanup:** เมื่อ `activeMovs.length >= 12` (`spawnMovementV250`, `line 27301`) หรือ `activeRefs.length >= 6` (`callReferendumV250`, `line 28250`) โค้ด `shift()` รายการเก่าสุดไปใส่ archive ทันทีทั้งที่ยังอยู่ในระยะ `ARMED` (ปล่อย `c.isFrontline = true` และ `c.insurgentCells` ค้างไว้บนเมืองตลอดกาล) หรือ `CAMPAIGN` (`result: null`)
  2. **`ST_` Secession Deadlock:** Wrapper `_origFoundStateV160` (`line 7267`) บล็อกไม่ให้ตั้งรัฐใหม่จากเมืองของรัฐที่ขึ้นต้นด้วย `ST_` (`if (target.stateId && String(target.stateId).startsWith('ST_')) return { ok: false, ... }`) แต่ `runMovementCycleV250` และ `runReferendumCycleV250` ยังอนุญาตให้เกิดขบวนการแบ่งแยกดินแดนและประชามติเอกราชในรัฐ `ST_` ได้ เมื่อขบวนการไต่ถึง `strength >= 80` จะเรียก `executeClusterIndependenceV250` ล้มเหลวซ้ำทุกเดือนตลอดกาล (และกินโควตา active movement ฟรี)
- **Domino Impact:**
  - เมืองในรัฐที่ขบวนการถูกดีดออกจาก cap ติดสถานะแนวรบ (`isFrontline: true`) ค้างถาวรทั้งที่ไม่มีสงครามหรือกบฏแล้ว
  - รัฐเกิดใหม่ (`ST_*`) ติดลูปขบวนการเอกราชที่ไม่มีวันจบลงด้วยเอกราชได้
- **Recommended Fix:**
  1. เมื่อเต็ม cap ใน `spawnMovementV250` / `callReferendumV250` ให้คืน `{ ok: false, reason: 'เต็มโควตา' }` สำหรับการสุ่มอัตโนมัติ หรือหากจำเป็นต้อง evict ให้เคลียร์ `c.isFrontline = false` และระบุสถานะปิด (`EVICTED`/`CANCELLED`) ให้ชัดเจน
  2. ปลดล็อกเงื่อนไข `ST_` ใน `triggerNPCFoundNewState` เมื่อเรียกจาก V2.5.0 (หรือจำกัดเฉพาะ depth ไม่เกิน 2 ชั้น) หรือไม่ให้เกิดขบวนการแยกตัวระดับเอกราชบนรัฐ `ST_` ที่มีเมืองน้อยกว่า 2 เมือง

---

### `W2-07-15` — Cache Key ของ `ensureUndergroundV250` ไม่สอดคล้องกับ Lifecycle และ `chooseGovernmentResponseV250` ไม่ใช้ข้อมูลของ `movement`
- **Severity:** `P3`
- **Category:** Initialization Caching / AI Decision Fidelity
- **Location:** `src/engine.js:27045-27060`, `src/engine.js:27145-27175`, `src/engine.js:35903-35936`
- **Evidence & Root Cause:**
  1. `ensureUndergroundV250` (`line 27045`) ใช้ cache key `const stKeysLen = `${Object.keys(world.states).length}_${world.nextId || 0}`;` เนื่องจาก `world.nextId` เพิ่มขึ้นแทบทุกวันจากการสร้าง NPC/Event/ProxyOp จึงทำให้ cache miss เกือบทุกครั้งที่เรียก (วนลูปทุกรัฐโดยไม่จำเป็น)
  2. `chooseGovernmentResponseV250(world, st, movement, rngInstance)` (ทั้งตัวหลักที่ `line 27145` และ V2.6.0 wrapper ที่ `line 35903`) รับพารามิเตอร์ `movement` แต่ **ไม่เคยอ่านค่าใดๆ จาก `movement`** (`movement.phase`, `movement.armed`, `movement.strength`, `movement.moderateShare`) เลย ทำให้รัฐบาลตัดสินใจตอบสนองต่อขบวนการ `LATENT` และกองกำลังติดอาวุธ `ARMED` ด้วยน้ำหนักเท่ากันเป๊ะ
- **Domino Impact:**
  - พฤติกรรม AI ของรัฐบาลขาดความสมจริงตามสถานการณ์ (เช่น รัฐบาลประชาธิปไตยยังสุ่ม `IGNORE` ต่อกองกำลังติดอาวุธ `ARMED` ความแข็งแกร่ง 85 ได้เท่ากับกลุ่มใบปลิว) และเสียรอบวนลูป `ensureUndergroundV250` เกินความจำเป็น
- **Recommended Fix:**
  1. แคช `ensureUndergroundV250` ด้วยจำนวนคีย์ของรัฐ (`Object.keys(world.states).length`) ร่วมกับตรวจเฉพาะรัฐที่ `st.terrorThreatV250 === undefined`
  2. นำ `movement?.armed`, `movement?.strength`, และ `movement?.moderateShare` มาถ่วงน้ำหนักใน `chooseGovernmentResponseV250` (เช่น เมื่อ `movement.armed` ให้ลดน้ำหนัก `IGNORE` ลงอย่างมาก และเพิ่ม `wCrackdown` หรือ `wNegotiate` ตามบุคลิกผู้นำ)

---

### `W2-07-16` — ประชามติ `CONSTITUTIONAL_REFORM` ที่ไม่ผ่าน ฮาร์ดโค้ดขนาดสภาเป็น 500 ที่นั่ง
- **Severity:** `P3`
- **Category:** Hardcoded Constant / Parliament Seat Sum Mismatch
- **Location:** `src/engine.js:28470-28474`
- **Evidence & Root Cause:**
  ```js
  if (st.parliament) {
    const seatLoss = rng.int(5, 20);
    st.parliament.coalitionSeats = Math.max(50, (st.parliament.coalitionSeats || 260) - seatLoss);
    st.parliament.oppositionSeats = 500 - st.parliament.coalitionSeats;
  }
  ```
  โค้ดฮาร์ดโค้ดจำนวนที่นั่งรวมของรัฐสภาเป็น `500` แทนที่จะอ่านจาก `st.parliament.totalSeats || ((st.parliament.coalitionSeats || 0) + (st.parliament.oppositionSeats || 0)) || 500` (เช่นเดียวกับปัญหาเดียวกันใน `holdParliamentSession` wrapper ที่ `line 29589`)
- **Domino Impact:**
  - รัฐที่มีขนาดสภาต่างจาก 500 ที่นั่งจะมีผลรวม `coalitionSeats + oppositionSeats` เพี้ยนไปเป็น 500 ทันทีหลังแพ้ประชามติรัฐธรรมนูญ และอาจทำให้ `oppositionSeats` ติดลบได้หาก `coalitionSeats > 500`
- **Recommended Fix:**
  - คำนวณ `const totalSeats = st.parliament.totalSeats || ((st.parliament.coalitionSeats || 260) + (st.parliament.oppositionSeats || 240)) || 500;` แล้วตั้ง `st.parliament.oppositionSeats = Math.max(0, totalSeats - st.parliament.coalitionSeats);`
