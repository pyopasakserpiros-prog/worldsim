# รายงานการตรวจสอบเชิงนิติวิทยาศาสตร์ (Forensic Audit) — Live Domino Chain 4
**หัวข้อ:** Separatism / Referendum / Unification / Annexation → Map / Cities / Parties / Houses / Armies / Economy  
**ระบบเป้าหมาย:** World 2026 `v2.7.1` (`/working_dir/c_e0709140ac013b10/world2026_dev/`)  
**ผู้ตรวจสอบ:** Auditor W4-04 (Read-Only Live Simulation & Source Inspection)  
**วันที่ตรวจสอบ:** 2026-12-10  

---

## สรุปภาพรวมผลการตรวจสอบ (Executive Summary)

จากการจำลองสถานการณ์สดแบบ Read-Only ด้วย Node.js (`v18.20.4`) ผ่าน `src/engine.js` (เวอร์ชัน `2.7.1`) ร่วมกับการตรวจสอบโค้ดระดับบรรทัดใน `src/engine.js` และ `src/ui.js` ครอบคลุมทั้ง 4 ห่วงโซ่โดมิโน (การแยกตัวเป็นเอกราช `executeClusterIndependenceV250`, ประชามติ `callReferendumV250`/`stepActiveReferendumsV250`/`applyReferendumAftermathV250`, การยึดครอง-กลมกลืน-พลัดถิ่น `captureCity`/`runOccupationTick`/`handleTotalConquest`/`absorbRebelState`, และการรวมชาติเหนือรัฐ `executeStateUnification`) พบข้อบกพร่องเชิงโครงสร้างที่ส่งผลต่อความสมบูรณ์ของกราฟโลกและระบบต่อเนื่องรวม **9 ประเด็น** (`P0`: 1, `P1`: 5, `P2`: 2, `P3`: 1) และยืนยันว่า **ไม่พบการ Hardcode เอนเอียงประเทศเป้าหมายหรือ Forced/Scripted Trigger** ในห่วงโซ่เหล่านี้

| รหัส | ระดับความรุนแรง | สรุปประเด็นที่พบ | ฟังก์ชัน / ตำแหน่งหลัก |
| :--- | :---: | :--- | :--- |
| `W4-04-01` | **P0** | `executeStateUnification` ทิ้งกองทัพ เรือรบ กองทัพอากาศ สถาบันวิจัย และหนี้สาธารณะของ `stB` (`$4,627.3B`) | `executeStateUnification` (`src/engine.js:4457-4547`) |
| `W4-04-02` | **P1** | `executeStateUnification` โอนพรรคการเมืองโดยไม่ Normalize ที่นั่ง/คะแนนเสียง (รวมได้ 1,000 ที่นั่ง / 200%) | `executeStateUnification` (`src/engine.js:4520-4522`) |
| `W4-04-03` | **P1** | แผนที่ Voronoi (`buildTerritory`) ไม่อัปเดต/ตัดทิ้งเมืองเมื่อ `originalOwnerId` เปลี่ยนจากการกลมกลืนหรือ `ST_*` | `buildTerritory` (`src/ui.js:521, 638-688`) |
| `W4-04-04` | **P1** | `handleTotalConquest` ไม่โอน/ยุบ `carriers`, `armies`, `navies`, `airForces`, `companies`, `parties`, `houses` ของรัฐพลัดถิ่น | `handleTotalConquest` (`src/engine.js:6653-6707`) |
| `W4-04-05` | **P1** | รัฐใหม่ `ST_*` ขาด `regimeCategory`/`parliament`/`partySystemV260` ที่ T0 และไม่เคยได้ `navies`/`airForces` แม้ผ่าน T65 | `triggerNPCFoundNewState` (`src/engine.js:3456-3574`) |
| `W4-04-06` | **P1** | `executeClusterIndependenceV250` ไม่ย้ายเมืองหลวงรัฐแม่เมื่อเมืองหลวงแยกตัว และปล่อยรัฐแม่ 0 เมืองเป็น Ghost State | `executeClusterIndependenceV250` (`src/engine.js:27508-27530`) |
| `W4-04-07` | **P2** | `absorbRebelState` ทิ้ง Dangling References ใน `partyV260.parties` และ `kinV250.houses` | `absorbRebelState` (`src/engine.js:6525-6595`) |
| `W4-04-08` | **P2** | ประชามติ `CONTESTED`/`ILLEGAL` ผ่านได้แม้ Turnout < 50% และ Aftermath บวก `rulingSeats` เหมือนกันทั้ง 2 กิ่ง | `stepActiveReferendumsV250` (`src/engine.js:28549, 28289-28307`) |
| `W4-04-09` | **P3** | Schema ธนาคารกลางใน UI (`cb.name`, `currencyStrengthIndex`) ไม่ตรงกับ Engine (`cb.bankName`, `currencyStability`) | `ensureGlobalFinanceAndCurrencyV210` (`src/engine.js:13293`), `src/ui.js:750, 7369` |

---

## รายละเอียดข้อค้นพบเชิงนิติวิทยาศาสตร์ (Verified Findings)

### `W4-04-01` — `executeStateUnification` ทิ้งกองทัพ กองเรือ กองทัพอากาศ สถาบันวิจัย และทำหนี้สาธารณะของรัฐที่ถูกผนวก (`stB`) สูญหาย
**ระดับความรุนแรง:** P0

- **ฟังก์ชันและตำแหน่ง:**
  - `executeStateUnification` (`src/engine.js:4457-4547`, โดยเฉพาะช่วง re-point `4494-4542`)
  - `ensureWorldEntityGraph` (`src/engine.js:4658-4715`)
  - `ensureDeepMaritimeAirAndResearchGraphV150` (`src/engine.js:5180-5560`)
- **ค่า Telemetry ที่วัดได้จริง (Node.js):**
  - ทดสอบ `Engine.executeStateUnification(w, 'DE', 'FR')` แล้วรัน `Engine.stepDay(w)` ต่อเนื่อง 65 วัน (ผ่านรอบรีเฟรช `_deepGraphTick` ที่ tick 60):
    - **ก่อนรวมชาติ:** `DE` มี `gdpB = 5650B`, `sovereignDebt.totalDebtB = 3570.8B`; `FR` มี `gdpB = 4150B`, `sovereignDebt.totalDebtB = 4627.3B` (หนี้รวมควรเป็น `8198.1B`), `armies = 2`, `ships = 3`, `navies = 1`, `airForces = 1`, `researchInstitutes = 1`.
    - **หลังรวมชาติที่ T0:** `DE.gdpB = 9800B` แต่ `DE.sovereignDebt.totalDebtB = 3570.8B` (หนี้ `$4,627.3B` ของฝรั่งเศสหายไปทั้งก้อน), `DE.shortName` คงเดิมเป็น `'DEU'`, และตรวจพบ Dangling `stateId = 'FR'` ใน `armies: 2`, `militaryUnits: 6`, `ships: 3`, `navies: 1`, `airForces: 1`, `alliances: 2`, `researchInstitutes: 1`.
    - **หลังรวมชาติที่ T65:** ยังคงพบ Orphaned Entities ชี้ไปที่ `'FR'` (ซึ่งถูกลบจาก `world.states` แล้ว) ได้แก่ `armies: 2`, `ships: 3`, `navies: 1`, `airForces: 1`, `researchInstitutes: 1`.
- **Root Cause:**
  - `executeStateUnification` โอนย้ายเฉพาะ `cities`, `camps`, `carriers`, `companies`, `npcs`, `chronicle`, `partyV260.parties`, `kinV250.houses`, `undergroundV250.movements/referendums`, `disasterV240.active`, และ `scandalV240.active` แต่ไม่ได้โอนหรือรวม `world.armies`, `world.militaryUnits`, `world.ships`, `world.navies`, `world.airForces`, `world.researchInstitutes`, `world.fieldArmies`, `world.convoys`, `world.chokepoints`, `world.exileGovernments`, `world.undergroundV250.referendumArchive`, `stB.sovereignDebt`, และ `alliances` (ปล่อยให้ `alliances.members` มี `'FR'` ค้างที่ T0) รวมถึงไม่ได้ตั้งค่า `world._forceGraphSync = true`.
- **Domino Impact:**
  - กองทัพบก กองทัพเรือ เรือรบ กองทัพอากาศ และสถาบันวิจัยของ `stB` กลายเป็นวัตถุกำพร้า (Orphaned) ในกราฟโลก ไม่ถูกนับรวมเป็นกำลังรบจริงของรัฐสหพันธรัฐใหม่ ขณะที่หนี้สาธารณะหลายล้านล้านดอลลาร์หายไปฟรีๆ ทำให้สัดส่วน `debtToGdpPct` ของรัฐใหม่ต่ำเกินจริงอย่างรุนแรง และส่งผลให้ `stA.shortName` แสดงชื่อย่อเดิมไม่สอดคล้องกับชื่อสหพันธรัฐ
- **Fix Recommendation:**
  1. ใน `executeStateUnification`: รวม `stB.sovereignDebt.totalDebtB` และ `foreignCreditors` เข้ากับ `stA.sovereignDebt` แล้วคำนวณ `debtToGdpPct` และ `recomputeCreditRatingV210(stA)` ใหม่
  2. โอนย้าย `world.ships`, `world.researchInstitutes`, `world.fieldArmies`, `world.convoys`, `world.chokepoints`, `world.intelligenceOps`, `world.spyNetworks`, `world.undergroundV250.referendumArchive` จาก `stB.id` เป็น `stA.id` และลบ `stB.id` ออกจาก `world.alliances[i].members` (พร้อม `stA.id` แทนที่หากยังไม่มี)
  3. ลบ `ARMY_${stB.id}_1`, `ARMY_${stB.id}_2`, `world.navies[stB.id]`, `world.airForces[stB.id]` และหน่วย `militaryUnits` เดิมของ `stB` แล้วตั้ง `world._forceGraphSync = true` พร้อมเรียก `ensureDeepMaritimeAirAndResearchGraphV150(world)` ทันที

---

### `W4-04-02` — `executeStateUnification` โอนพรรคการเมืองโดยไม่ Normalize ที่นั่ง (`seats`) และคะแนนเสียง (`voteShare`)
**ระดับความรุนแรง:** P1

- **ฟังก์ชันและตำแหน่ง:**
  - `executeStateUnification` (`src/engine.js:4520-4522`)
- **ค่า Telemetry ที่วัดได้จริง (Node.js):**
  - หลัง `executeStateUnification(w, 'DE', 'FR')`:
    - `DE` ก่อนรวมชาติมี `7` พรรค; `FR` มี `7` พรรค
    - **หลังรวมชาติที่ T0:** `DE` มี `parties = 14`, `seatsSum = 1000` (เกิน `parliament.totalSeats = 500` ถึง 2 เท่า!), `voteShareSum = 200.0%`
    - **หลังรวมชาติที่ T65:** `DE` มี `parties = 14`, `seatsSum = 505` (ยังเกิน 500), `voteShareSum = 200.0%`
- **Root Cause:**
  - บรรทัดที่ `4521` เปลี่ยน `p.stateId = stA.id` ตรงๆ โดยไม่ปรับสัดส่วน `seats` ให้รวมกันเท่ากับ `stA.parliament.totalSeats` (500 ที่นั่ง) ไม่ปรับ `voteShare` ให้รวมกันเท่ากับ `100%` และไม่รวมกลุ่มหรือยุบรวมพรรคเล็กที่ซ้ำซ้อน
- **Domino Impact:**
  - ระบบรัฐสภาและหน้าจอพรรคการเมืองแสดงผลรวมคะแนนเสียง `200%` และจำนวนที่นั่งเกินเพดานสภา (`1000/500`) บิดเบือนการคำนวณเสียงข้างมากและการผ่านกฎหมายจนกว่าจะมีการเลือกตั้งรอบใหม่ (ซึ่ง `voteShare` ก็ยังไม่ถูกปรับฐานทันที)
- **Fix Recommendation:**
  - หลังย้ายพรรคใน `executeStateUnification` ให้ถ่วงน้ำหนัก `voteShare` และ `seats` ของพรรคทั้งหมดใน `stA` ตามสัดส่วน GDP หรือประชากรของ `stA` vs `stB` แล้ว Normalize ให้ผลรวม `voteShare === 100` และผลรวม `seats === (stA.parliament?.totalSeats || 500)` พร้อมซิงก์ `stA.parliament`

---

### `W4-04-03` — แผนที่ Voronoi (`buildTerritory`) ไม่อัปเดตหรือตัดทิ้งเมืองเมื่อ `originalOwnerId` เปลี่ยนจากการกลมกลืน (`assimilation >= 100`) หรือเป็น `ST_*`
**ระดับความรุนแรง:** P1

- **ฟังก์ชันและตำแหน่ง:**
  - `runOccupationTick` (`src/engine.js:6467-6474`)
  - `cityGroupOf` (`src/ui.js:521`), `buildTerritory` (`src/ui.js:638-688`), `updateOwnership` (`src/ui.js:760-792`)
- **ค่า Telemetry & Code Trace:**
  - เมื่อเมืองที่ถูกยึดครองมี `assimilation >= 100` (เช่น `CITY_UA_IEV` ถูก `RU` ยึดครองและกลมกลืนสมบูรณ์ที่ T5: `isOccupied=false, assimilation=100, stateId='RU', originalOwnerId='RU'`):
    1. `buildTerritory()` (`src/ui.js:640-643`) คำนวณ cache key `sig = cities.length + ':' + h` โดยแฮชเฉพาะ `c.x`, `c.y`, `c.geo[0]` — **ไม่รวม `c.originalOwnerId`** ทำให้แผนที่ไม่ rebuild พื้นที่ Voronoi
    2. แม้เมื่อ rebuild แล้ว `cityGroupOf(c)` (`src/ui.js:521`) คืนค่า `c.originalOwnerId` (`'RU'`) ทำให้ `CITY_UA_IEV` ถูกนำไปสร้าง Voronoi ใน `mapGeo.groupLand['RU']` แทน `'UA'` ส่งผลให้พื้นที่เดิมของเมืองในยูเครนถูกเมืองข้างเคียงกลืนหายไป และ Voronoi ของเมืองนั้นไปโผล่ในขอบเขตรัสเซีย
    3. หากผู้กลืนเมืองเป็นรัฐเกิดใหม่ `ST_*` (`c.originalOwnerId = 'ST_885'`), `mapGeo.groupLand['ST_885']` จะเป็น `undefined` ทำให้เงื่อนไข `if (!mapGeo.groupLand[g]) return;` (`src/ui.js:647`) ตัดเมืองนั้นออกจากระบบ Voronoi Territory บนแผนที่โดยสิ้นเชิง
- **Root Cause:**
  - `c.originalOwnerId` ถูกใช้เป็นทั้งตัวระบุเจ้าของทางกฎหมาย (สำหรับระบบปลดปล่อย/กลมกลืน) และเป็นตัวระบุกลุ่มประเทศทางภูมิศาสตร์ (`mapGeo.groupLand`) ในเวลาเดียวกัน
- **Domino Impact:**
  - เมื่อเกิดการกลมกลืนดินแดนสมบูรณ์หรือรัฐ `ST_*` ขยายอาณาเขต พื้นที่สีบนแผนที่โลกจะเพี้ยนหรือหายไป
- **Fix Recommendation:**
  - แยกฟิลด์ `c.geoGroupId` (immutable, คงค่าประเทศภูมิศาสตร์ตั้งต้นไว้สำหรับ `mapGeo.groupLand`) ออกจาก `c.originalOwnerId` (mutable สำหรับกลไกการยึดครอง/กลมกลืน) และให้ `cityGroupOf(c)` อ่าน `c.geoGroupId || c.originalOwnerId || c.stateId`

---

### `W4-04-04` — `handleTotalConquest` (รัฐบาลพลัดถิ่น) ไม่โอนย้ายหรือยุบ `carriers`, `armies`, `navies`, `airForces`, `ships`, `companies`, `parties`, และ `houses`
**ระดับความรุนแรง:** P1

- **ฟังก์ชันและตำแหน่ง:**
  - `handleTotalConquest` (`src/engine.js:6653-6707`)
- **ค่า Telemetry ที่วัดได้จริง (Node.js):**
  - ทดสอบยึดเมืองทั้งหมดของ `UA` โดย `RU`:
    - `UA` เข้าสู่สถานะ `isExiled = true`, `exileHostId = 'US'`, `gdpB = 0`, `treasuryB = 0`, `camps = 0`
    - แต่ทรัพยากรที่ยังค้างอยู่กับ `UA`: `armies = 2`, `navies = 1`, `airForces = 1`, `parties = 6`, `houses = 17`
  - ทดสอบยึดเมืองทั้งหมดของ `FR` โดย `DE`:
    - `FR` (`isExiled = true`, `gdpB = 0`) ยังคงถือครองเรือบรรทุกเครื่องบิน `CSG_EU_QE` (`carriers: 1 -> 1`) และ `companies = 1` โดยไม่ถูกยึด โอนย้าย หรือปลดประจำการ
- **Root Cause:**
  - `handleTotalConquest` จัดการโอนเฉพาะ `world.camps` (บรรทัด `6676-6681`) และลบ `world.fieldArmies` (`6682-6684`) แต่ละเลย `world.carriers`, `world.armies`, `world.navies`, `world.airForces`, `world.ships`, `world.companies`, `world.partyV260.parties`, และ `world.kinV250.houses`
- **Domino Impact:**
  - รัฐบาลพลัดถิ่นที่ไม่มีดินแดนและมีงบประมาณ `0` ยังคงมีกองเรือบรรทุกเครื่องบิน กองทัพ และบริษัทมหาชนดำเนินการต่อในระบบ หรือค้างในหน้า UI
- **Fix Recommendation:**
  - ใน `handleTotalConquest`: โอน `companies` ที่ตั้งในเมืองที่เสียไปให้ผู้ยึดครอง (หรือเจ้าบ้านพลัดถิ่น), ยึดหรือปลดประจำการ `carriers`/`ships` ที่ไม่มีฐาน, ล้าง `armies`/`navies`/`airForces` ของรัฐที่ล่มสลาย (และสร้างใหม่เมื่อ `restoreExiledState`), พร้อมตั้งสถานะพรรคการเมืองเป็น `EXILED` หรือ `UNDERGROUND`

---

### `W4-04-05` — รัฐเอกราชใหม่ (`ST_*`) ขาด `regimeCategory`/`parliament`/`partySystemV260` ที่ T0 และไม่เคยได้รับ `navies`/`airForces`/`ships` แม้ผ่าน T65
**ระดับความรุนแรง:** P1

- **ฟังก์ชันและตำแหน่ง:**
  - `triggerNPCFoundNewState` (`src/engine.js:3456-3574`)
  - `executeClusterIndependenceV250` (`src/engine.js:27423-27619`)
  - `ensureDeepMaritimeAirAndResearchGraphV150` (`src/engine.js:5180-5560`)
- **ค่า Telemetry ที่วัดได้จริง (Node.js):**
  - ทดสอบแยกตัวกลุ่มเมือง `CITY_ES_BCN, CITY_ES_ZAZ, CITY_ES_VLC` จาก `ES` เป็น `ST_885` (`สาธารณรัฐอิสระBarcelona`):
    - **ที่ T0:** `regimeCategory = undefined`, `parliament = MISSING`, `democracyState = MISSING`, `partySystemV260 = MISSING`, `parties = 0`, `armies = 0`, `navies = 0`, `airForces = 0`, `ships = 0`, `companies = 0`.
    - **ที่ T35 และ T65 (หลัง `stepDay` x65):** Lazy initializers สร้าง `regimeCategory = 'Democracy'`, `parliament`, `parties = 6`, `armies = 2` ให้แล้ว **แต่ `navies = MISSING`, `airForces = MISSING`, `ships = 0` ยังคงขาดหายถาวร** แม้ `ST_885` จะมีเมืองท่าขนาดใหญ่อย่าง Barcelona และ Valencia
  - นอกจากนี้ `triggerNPCFoundNewState` (`3469`) สร้าง ID ด้วย `'ST_' + (++world.nextId % 1000)` ซึ่งเสี่ยงเกิด ID Collision เมื่อ `world.nextId >= 1000`
- **Root Cause:**
  - `triggerNPCFoundNewState` ไม่ได้เรียก `ensureStateParliamentAndStrategicStatus`, `ensurePartiesV260`, `ensureWorldEntityGraph`, และ `ensureDeepMaritimeAirAndResearchGraphV150` (หรือตั้ง `_forceGraphSync = true`) ทันทีตอนสถาปนารัฐ และ `ensureDeepMaritimeAirAndResearchGraphV150` มีการสร้าง `navies`/`airForces` เฉพาะบางเงื่อนไขหรือไม่ครอบคลุม `ST_*` หลังแยกตัว
- **Domino Impact:**
  - ผู้สังเกตการณ์ที่กดดูรัฐใหม่ `ST_*` ทันทีหลังประกาศเอกราชจะพบข้อมูลการเมือง/สภา/พรรคการเมืองว่างเปล่า (`undefined`), และรัฐใหม่จะไม่มีกองทัพเรือและกองทัพอากาศใน Entity Graph ตลอดไป
- **Fix Recommendation:**
  - เรียก `ensureStateParliamentAndStrategicStatus(world, newState)`, `ensurePartiesV260(world)`, และตั้ง `world._forceGraphSync = true` พร้อมเรียก `ensureDeepMaritimeAirAndResearchGraphV150(world)` ภายใน `triggerNPCFoundNewState` และเปลี่ยนการสร้าง ID เป็น `'ST_' + (++world.nextId)` (ไม่ใช้ `% 1000`)

---

### `W4-04-06` — `executeClusterIndependenceV250` ไม่ย้ายเมืองหลวงรัฐแม่เมื่อเมืองหลวงแยกตัว และปล่อยรัฐแม่ 0 เมืองเป็น Ghost State
**ระดับความรุนแรง:** P1

- **ฟังก์ชันและตำแหน่ง:**
  - `executeClusterIndependenceV250` (`src/engine.js:27508-27530`)
  - `triggerNPCFoundNewState` (`src/engine.js:3518-3521`)
- **ค่า Telemetry ที่วัดได้จริง (Node.js):**
  - ทดสอบกรณีเมืองหลวงของ `DK` อยู่ใน `mov.cityIds`: หลัง `executeClusterIndependenceV250`, `DK` เหลือ `remainingCities = 2` แต่ `remainingCapitals = 0` (รัฐแม่ไม่มีเมืองหลวง!)
  - ทดสอบกรณีทั้ง 3 เมืองของ `DK` อยู่ใน `mov.cityIds`: `DK` เหลือ `remCities = 0` แต่ `isExiled = false`, `gdpB = 434.5`, `treasuryB = 115.5` (กลายเป็นรัฐผีไร้ดินแดนที่ยังมีเศรษฐกิจและกองทัพ)
  - ทดสอบกรณีกลุ่มเมือง `CITY_ES_BCN, CITY_ES_VLC, CITY_ES_SVQ` แยกตัว: `CITY_ES_VLC` และ `CITY_ES_SVQ` ยังคงมี `governorId` ชี้ไปที่ NPC ของ `ES` (`NPC_1373`, `NPC_1374`) และค่ายทหารของ `ES` ในพื้นที่ยังคงอยู่กับ `ES`
- **Root Cause:**
  - `executeClusterIndependenceV250` เรียกเพียง `syncCityIndex(world)` (`27529`) โดยไม่เรียก `relocateCapital(world, parentState)` และไม่มีการตรวจสอบ `stateCities(world, parentState.id).length === 0` เพื่อส่งเข้า `handleTotalConquest` หรือบังคับเก็บเมืองหลวงไว้ให้รัฐแม่
- **Domino Impact:**
  - รัฐแม่ที่เสียเมืองหลวงขาดจุดศูนย์กลางการบริหาร (`remainingCapitals = 0`) หรือกลายเป็น Ghost State ที่ไม่มีเมืองอยู่เลยแต่ไม่เข้าสู่สถานะพลัดถิ่น
- **Fix Recommendation:**
  - เรียก `relocateCapital(world, parentState)` หลังโอนคลัสเตอร์เมืองใน `executeClusterIndependenceV250`, หาก `stateCities(world, parentState.id).length === 0` ให้ทริกเกอร์ `handleTotalConquest` (หรือกันเมืองหลวงไว้ไม่ให้ถูกดึงเข้าคลัสเตอร์หากรัฐแม่เหลือเมืองเดียว), และล้าง/โอน `governorId` ของเมืองที่ย้ายสังกัดทั้งหมด

---

### `W4-04-07` — `absorbRebelState` ทิ้ง Dangling References ใน `partyV260.parties` และ `kinV250.houses`
**ระดับความรุนแรง:** P2

- **ฟังก์ชันและตำแหน่ง:**
  - `absorbRebelState` (`src/engine.js:6525-6595`)
- **ค่า Telemetry ที่วัดได้จริง (Node.js):**
  - หลังสร้าง `ST_885` รันถึง T65 แล้วเรียก `Engine.absorbRebelState(w2, 'ST_885', 'ES', 'test')`:
    - `movements = 0, ships = 0, navies = 0, airForces = 0` (สะอาด)
    - แต่ยังคงเหลือ **`parties = 6` และ `houses = 5`** ที่ชี้ `stateId = 'ST_885'` ซึ่งถูกลบออกจาก `world.states` ไปแล้ว
- **Root Cause:**
  - `absorbRebelState` ไม่ได้วนลบหรือโอนย้าย `world.partyV260.parties`, `world.kinV250.houses`, `world.undergroundV250.movements`, `world.undergroundV250.referendums`, `world.disasterV240.active`, และ `world.scandalV240.active` เหมือนที่ `executeStateUnification` ทำ
- **Domino Impact:**
  - ข้อมูลพรรคการเมืองและตระกูลการเมืองของรัฐกบฏที่ล่มสลายสะสมค้างใน Memory/Save File และอาจทำให้ UI/AI Iteration อ่าน `world.states[p.stateId]` ได้ค่า `undefined`
- **Fix Recommendation:**
  - เพิ่มการลบ/โอนย้าย `partyV260.parties`, `kinV250.houses`, `undergroundV250.movements`, `undergroundV250.referendums`, `disasterV240.active`, `scandalV240.active`, และ `researchInstitutes` ใน `absorbRebelState`

---

### `W4-04-08` — `stepActiveReferendumsV250` ละเว้นเกณฑ์ Turnout สำหรับประชามติ `CONTESTED`/`ILLEGAL` และ `applyReferendumAftermathV250` เพิ่ม `rulingSeats` เหมือนกันทั้ง 2 กิ่ง
**ระดับความรุนแรง:** P2

- **ฟังก์ชันและตำแหน่ง:**
  - `stepActiveReferendumsV250` (`src/engine.js:28549`)
  - `applyReferendumAftermathV250` (`src/engine.js:28289-28307`)
- **ค่า Telemetry ที่วัดได้จริง (Node.js):**
  - ทดสอบ `callReferendumV250(w2, 'RU', 'INDEPENDENCE', { yesPct: 55, legal: 'ILLEGAL', campaignDuration: 1 })`:
    - ที่ T25 ผลออกมาเป็น `yesPct = 52.2, turnout = 46%, result = PASSED` ทั้งที่ผู้มาใช้สิทธิ์ต่ำกว่า 50% (และตามสูตร `computeReferendumTurnoutV250` ประชามติ `ILLEGAL` สามารถผ่านได้แม้ Turnout ต่ำถึง 15%)
  - ใน `applyReferendumAftermathV250` (`28297-28304`): กิ่ง `if (ref.calledBy === 'GOVERNMENT')` และ `else` ต่างทำคำสั่ง `par.rulingSeats = clamp((par.rulingSeats || ...) + deltaSeats, 1, total - 1)` เหมือนกันทั้งคู่
- **Root Cause:**
  - เงื่อนไข `const passed = ref.yesPct > 50 && (ref.turnoutPct >= 50 || ref.legal !== 'LEGAL');` จงใจข้ามเช็ก Quorum 50% เมื่อไม่ใช่ `LEGAL` และกิ่ง `else` ใน Aftermath เขียนซ้ำกับกิ่ง `if` แทนที่จะสลับฝั่งคะแนน
- **Domino Impact:**
  - ประชามติแยกดินแดนที่ผิดกฎหมายสามารถผ่านมติได้ด้วยเสียงส่วนน้อยของประชากรทั้งหมด และเมื่อฝ่ายค้าน/สภาท้องถิ่นชนะประชามติ ที่นั่งฝ่ายรัฐบาลท้องถิ่น (`rulingSeats`) กลับเพิ่มขึ้นแทนที่จะลดลง
- **Fix Recommendation:**
  - กำหนดเกณฑ์ Turnout ขั้นต่ำที่สมเหตุสมผล (เช่น >= 35-40% สำหรับ `CONTESTED`/`ILLEGAL` หรือ >= 50% สำหรับ `INDEPENDENCE`), และแก้ไขกิ่ง `else` ใน `applyReferendumAftermathV250` ให้ลด `rulingSeats` / เพิ่ม `oppositionSeats` เมื่อฝ่ายที่ไม่ใช่รัฐบาลกลางเป็นผู้ชนะ

---

### `W4-04-09` — Schema ธนาคารกลางใน `src/ui.js` (`cb.name`, `currencyStrengthIndex`) ไม่ตรงกับ `src/engine.js` (`cb.bankName`, `currencyStability`)
**ระดับความรุนแรง:** P3

- **ฟังก์ชันและตำแหน่ง:**
  - `ensureGlobalFinanceAndCurrencyV210` (`src/engine.js:13293-13303`)
  - `src/ui.js:750, 7369, 8407`
- **ค่า Telemetry ที่วัดได้จริง (Node.js):**
  - ในทั้ง 60 รัฐตั้งต้น, รัฐใหม่ `ST_885`, และรัฐรวม `DE`: `st.centralBank.name === undefined` (Engine เก็บใน `st.centralBank.bankName`) และ `st.centralBank.currencyStrengthIndex === undefined` (Engine เก็บใน `st.centralBank.currencyStability`)
- **Root Cause:**
  - ชื่อ Property ระหว่าง Engine และ UI ไม่ตรงกัน
- **Domino Impact:**
  - หน้าจอเศรษฐกิจ/ธนาคารกลางแสดงชื่อธนาคารเป็น `undefined` และโหมดสีแผนที่ `currency_stability` ใช้ค่า Fallback `100` กับทุกรัฐตลอดเวลา
- **Fix Recommendation:**
  - อัปเดต `src/ui.js` ให้อ่าน `cb.bankName || cb.name` และ `cb.currencyStability ?? cb.currencyStrengthIndex ?? 100` (หรือเพิ่ม Alias ใน `ensureGlobalFinanceAndCurrencyV210`)

---

## หมายเหตุด้าน Neutrality & Forced Triggers (Verified Clean)

จากการตรวจสอบเชิงรุกในขอบเขต `executeStateUnification` (`4455-4548`), `occupation_exile` (`6250-6920`), `separatism_referendum` (`27420-28630`), และ `annual_unification` (`40950-40990`) ไม่พบการ Hardcode รหัสประเทศเฉพาะเจาะจง (`0 hits`), `runReferendumCycleV250` เคารพขอบเขตผู้เล่น (`!(world.aiSandbox === false && s.id === world.playerStateId)` ที่บรรทัด `28610`), และการรวมชาติอัตโนมัติรายปี (`t % 360 === 180`) ใช้เงื่อนไขเชิงระบบ (ความสัมพันธ์ >= 92, ภูมิภาคเดียวกัน, สันติภาพ, โอกาส 3%) อย่างเป็นกลาง
