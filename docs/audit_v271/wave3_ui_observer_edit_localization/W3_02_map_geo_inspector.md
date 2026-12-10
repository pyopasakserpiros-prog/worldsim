# รายงานการตรวจสอบเชิงลึก (Audit Report) — Auditor W3-02
## ขอบเขต: Map Rendering, Geo-Polygons, Overlays & Map Inspector
- **โปรเจกต์**: World 2026 v2.7.1 (`/working_dir/c_e0709140ac013b10/world2026_dev/`)
- **วันที่ตรวจสอบ**: 2026-12-10
- **ผู้ตรวจสอบ**: Auditor W3-02 (Read-Only Audit)
- **เลนส์การออกแบบหลัก**: Pure Observer & Edit-Only + Strict Neutrality (ปราศจากอคติไทย/ตัวเอกบนการโฟกัสแผนที่) + Geographic Realism
- **ไฟล์ที่ตรวจสอบ**:
  - `src/geo_data.js` (`W26_GEO`: 243 country polygons, 60 initial state groups, 474 `cityGeo`, 121 `campGeo`, 39 `seas`, 324/475 TPS control points)
  - `src/ui.js` (บรรทัด 400–1945 + `renderMapInspectorLegacy` บรรทัด 2077–2282 + การเรียกเรนเดอร์ใน tick loop บรรทัด 260–276 และ event bindings บรรทัด 12254–12398)
  - `index.html` (บรรทัด 147–249: แถบควบคุมแผนที่, เลเยอร์, และ Map Inspector)
  - `src/engine.js` (ตรวจสอบข้ามระบบเฉพาะจุดที่ส่งผลต่อแผนที่: `triggerNPCFoundNewState`, `triggerSupranationalUnification`, `runOccupationTick`, `createCustomCity`, `disasterV240`)

---

## สรุปภาพรวมผลการตรวจสอบ (Executive Summary)

จากการตรวจสอบทั้งแบบ Static Code Review และรันสคริปต์ตรวจสอบความสมบูรณ์ของข้อมูลภูมิศาสตร์ (`W26_GEO` vs `Engine.createInitialWorld()`) รวมถึงจำลองการเดินเวลา 180 วันในหน่วยความจำ พบว่า **ข้อมูลตั้งต้นของ 60 รัฐ, 474 เมือง, 121 ค่ายทหาร และ 6 กองเรือบรรทุกเครื่องบิน จับคู่กับ `GEO.countries`, `GEO.cityGeo`, `GEO.campGeo` ได้ครบ 100% และไม่มีพิกัด `NaN` หรือ `(0,0)` ในสถานะเริ่มต้น**

อย่างไรก็ตาม พบข้อบกพร่องที่ยืนยันได้จริงจำนวน **14 รายการ** (`P0: 1`, `P1: 6`, `P2: 5`, `P3: 2`) โดยมีประเด็นวิกฤตสำคัญคือ:
1. **การพังของ Voronoi Territory เมื่อเกิดการเปลี่ยนแปลงภูมิรัฐศาสตร์ระหว่างเล่น (`P0`)**: รัฐแยกตัว/รัฐเอกราชเกิดใหม่ (`ST_*`) และเมืองที่หลอมรวม 100% (`assimilation >= 100`) ทำให้โพลีกอนประเทศหายไปกลายเป็นสีเทาไร้สังกัด (`#24344a`) หรือถูกกลืนสีโดยรัฐแม่
2. **การรวมชาติโดยสันติขึ้นลายขีด "เมืองถูกยึดครอง" สีเทา (`P1`)**: `triggerSupranationalUnification` ลบรัฐ `stB` แต่ไม่ล้าง `c.originalOwnerId`
3. **ข้อผิดพลาดทางภูมิศาสตร์และชื่อซ้ำซ้อน (`P1`)**: `CITY_EU_BR` (บรัสเซลส์) ถูกติดป้ายชื่อ `"ปารีส"`, `CITY_JP_YOK` (โยโกสุกะ) ใช้พิกัดเดียวกันเป๊ะกับ `CITY_JP_OSA` (`[6310, 1571]`, ระยะห่าง `0.00`) และชื่อซ้ำ `"โอซากา"`, และฐานทัพ 3 แห่งวางอยู่นอกประเทศเจ้าของ (`CAMP_SG_MAIN` ของสิงคโปร์ถูกวางในมาเลเซียและติดป้ายว่า `"ฐานทัพมาเลเซีย"`)
4. **คอขวดประสิทธิภาพการเรนเดอร์แผนที่ (`P1`)**: คำนวณ Thin-Plate-Spline 324 จุดซ้ำหลายร้อยครั้งต่อเฟรมที่ 25 ticks/วินาที, สั่ง `drawBase()` วาด 243 โพลีกอนใหม่ทั้งโลกซ้ำซ้อน, และ `startFx()` รัน loop 25fps ล้าง canvas แม้ไม่มี pulse
5. **Map Inspector ผูก Event Listener ซ้ำซ้อน 2 รอบ + แสดงกล่องข้อมูลซ้ำ 2 ชั้น (`P1`)**, ไม่มี Disaster Overlay (`P1`), และยังหลงเหลือคำแนะนำ/โค้ดสั่งเดินเรือบรรทุกเครื่องบิน (`carrierMoveMode`) ที่ขัดกับหลัก Pure Observer (`P2`)

| ระดับความรุนแรง | จำนวน | รหัสรายการ |
|---|---:|---|
| **P0 (Critical)** | 1 | `W3-02-01` |
| **P1 (High)** | 6 | `W3-02-02`, `W3-02-03`, `W3-02-04`, `W3-02-05`, `W3-02-06`, `W3-02-07` |
| **P2 (Medium)** | 5 | `W3-02-08`, `W3-02-09`, `W3-02-10`, `W3-02-11`, `W3-02-12` |
| **P3 (Low)** | 2 | `W3-02-13`, `W3-02-14` |
| **รวมทั้งหมด** | **14** | `W3-02-01` – `W3-02-14` |

---

## รายละเอียดข้อบกพร่องที่ตรวจพบ (Verified Findings)

---

### [W3-02-01] รัฐแยกตัว/รัฐเอกราชเกิดใหม่ (`ST_*`) และเมืองที่หลอมรวมสมบูรณ์ (`assimilation >= 100`) ทำให้พื้นที่บนแผนที่หายไปเป็นสีเทาไร้สังกัด (`#24344a`) หรือถูกกลืนสี
- **Severity**: `P0`
- **Category**: Map Territory / Geo-Polygons / Dynamic Geopolitics
- **Location**:
  - `src/ui.js:521` (`cityGroupOf`)
  - `src/ui.js:638-650` (`buildTerritory` และ `MS.terrSig`)
  - `src/engine.js:6467-6475` (city assimilation เปลี่ยน `c.originalOwnerId = c.stateId`)
  - `src/engine.js:7280-7286` (rebel/independent state ตั้ง `rc.originalOwnerId = res.newState.id`)
- **Evidence & Root Cause**:
  1. `initGeo()` (`src/ui.js:548-563`) สร้าง `mapGeo.groupLand[g]` จาก `GEO.countries` (`c[2]`) ซึ่งมีคีย์เพียง **60 รัฐตั้งต้นเท่านั้น**
  2. `buildTerritory()` (`src/ui.js:645-649`) จัดกลุ่มเมืองเข้ากับโพลีกอนประเทศด้วย `cityGroupOf(c)` ซึ่งคืนค่า `c.originalOwnerId || c.stateId` แล้วทิ้งเมืองทันทีหากไม่พบคีย์ใน `mapGeo.groupLand`:
     ```js
     function cityGroupOf(c) { return c.originalOwnerId || c.stateId; }
     ...
     cities.forEach((c) => {
       const g = cityGroupOf(c);
       if (!mapGeo.groupLand[g]) return; // <-- ทิ้งเมืองของรัฐใหม่ ST_* ทั้งหมด!
       if (!byGroup[g]) byGroup[g] = [];
       byGroup[g].push({ c, p: cityDisp(c) });
     });
     ```
  3. เมื่อเกิดรัฐแยกตัว/รัฐเอกราช (`src/engine.js:7282`) ระบบเขียน `rc.originalOwnerId = res.newState.id` (เช่น `'ST_42'`) ซึ่งไม่มีอยู่ใน `mapGeo.groupLand` ส่งผลให้เมื่อ `buildTerritory()` ถูกคำนวณใหม่ (เช่น หลัง Save/Load หรือเพิ่มเมืองใหม่) เมืองของรัฐเอกราชจะถูกข้ามทั้งหมด
  4. เมื่อเมืองที่ถูกยึดครองหลอมรวมครบ 100% (`src/engine.js:6469`) ระบบเขียน `c.originalOwnerId = c.stateId` (เช่น เมืองในลาวเปลี่ยน `originalOwnerId` จาก `'LA'` เป็น `'TH'`) เมื่อ `buildTerritory()` รันใหม่ เมืองนั้นจะถูกย้ายไปคำนวณ Voronoi ภายใต้ `mapGeo.groupLand['TH']` (ซึ่งถูก `g.clip(GLAND['TH'])` ตัดขอบเฉพาะแผ่นดินไทย) ทำให้ **ไม่ระบายสีแผ่นดินลาว** และเมื่อเมืองทั้งหมดในลาวหลอมรวมหมด `byGroup['LA']` จะว่างเปล่า ส่งผลให้ประเทศลาวทั้งประเทศกลายเป็น **สีเทาไร้สังกัด `#24344a`**
  5. นอกจากนี้ `MS.terrSig` (`src/ui.js:641`) แฮชเฉพาะ `cities.length`, `c.x`, `c.y`, `c.geo[0]` โดย **ไม่แฮช `c.originalOwnerId`** ทำให้ความผิดเพี้ยนถูกซ่อนไว้ในเซสชันแรกแล้วไประเบิดทันทีหลัง Save/Load หรือเมื่อผู้ใช้สร้างเมืองใหม่
- **Domino Impact**:
  - ในการจำลองระยะยาว (Multi-year Observer Run) แผนที่การเมืองโลกจะค่อยๆ พังทลาย ประเทศที่ถูกผนวกและหลอมรวมจะกลายเป็นสีเทาว่างเปล่าราวกับดินแดนไร้เจ้าของ และรัฐเอกราชใหม่จะไม่ปรากฏอาณาเขตของตนเองบนแผนที่ ขัดกับความสมจริงทางภูมิรัฐศาสตร์อย่างรุนแรง
- **Recommended Fix**:
  - แยกฟิลด์ **กลุ่มโพลีกอนทางภูมิศาสตร์คงที่** (`c.geoGroupId`) ออกจาก `c.originalOwnerId` โดยกำหนด `geoGroupId` จากโพลีกอนประเทศจริงที่เมืองตั้งอยู่ (`countryAt(p[0], p[1])?.g` หรือค่าตั้งต้น 60 รัฐ) ซึ่ง **ห้ามเปลี่ยนแปลง** ไม่ว่าจะเกิดการหลอมรวมหรือแยกตัวเป็นรัฐใหม่
  - ใน `cityGroupOf(c)` ให้ใช้ `c.geoGroupId || mapGeoGroupFromPoint(cityDisp(c))` แทน `c.originalOwnerId || c.stateId` เพื่อให้ Voronoi cell ของเมืองนั้นถูกตัดขอบภายในประเทศทางภูมิศาสตร์ที่ถูกต้องเสมอ และระบายสีตาม `cityBaseColor(c)` (`c.stateId` ปัจจุบัน) ได้อย่างแม่นยำทั้งรัฐเดิม รัฐใหม่ (`ST_*`) และเมืองที่หลอมรวมแล้ว

---

### [W3-02-02] การรวมชาติแบบมหาสหพันธรัฐ (`triggerSupranationalUnification`) ทิ้ง `originalOwnerId` ของรัฐที่ถูกลบ ทำให้พื้นที่ขึ้นลายขีด "เมืองถูกยึดครอง" สีเทาและแสดงรหัสรัฐดิบ
- **Severity**: `P1`
- **Category**: Map Overlay / Territory Color / Map Inspector
- **Location**:
  - `src/engine.js:4486-4492, 4537, 6145`
  - `src/ui.js:539, 774, 1803, 1891`
- **Evidence & Root Cause**:
  1. ใน `triggerSupranationalUnification` (`src/engine.js:4486-4492`) เมื่อรัฐ `stB` รวมชาติกับ `stA` โค้ดย้าย `c.stateId = stA.id` และลบ `delete world.states[stB.id]` (`src/engine.js:4537`) แต่ **ไม่ได้อัปเดต `c.originalOwnerId`** และไม่ได้ตั้ง `c.isOccupied = false`
  2. เมื่อ `syncCityIndex` (`src/engine.js:6145`) ทำงาน: `c.isOccupied = c.stateId !== c.originalOwnerId` จะประเมินเป็น `true` ให้กับทุกเมืองของรัฐ `stB` ที่รวมชาติโดยสันติ
  3. ใน `updateOwnership()` (`src/ui.js:774`):
     ```js
     if (cell.c.isOccupied && cell.c.originalOwnerId !== cell.c.stateId)
       T.hatch.push({ path: cell.path, color: stateColor(cell.c.originalOwnerId) });
     ```
     เนื่องจาก `world.states[stB.id]` ถูกลบไปแล้ว `stateColor(stB.id)` (`src/ui.js:539`) คืนค่าสีเทา fallback `'#64748b'` ส่งผลให้ทั้งประเทศของ `stB` ถูกขีดทับด้วยลายขีดการยึดครองสีเทา
  4. ใน `renderPointInspector()` (`src/ui.js:1891`) เมื่อผู้ใช้แตะพื้นที่ดังกล่าว จะขึ้นข้อความ `(ถูกยึดครอง — เจ้าของเดิม <raw_state_id>)` เพราะ `world.states[near.originalOwnerId]` เป็น `undefined`
- **Domino Impact**:
  - การรวมสหพันธรัฐโดยสันติถูกแสดงผลบนแผนที่และใน Map Inspector เหมือนเป็นสงครามยึดครองโดยรัฐผี (ghost state) และยังทำให้เมืองเหล่านั้นสะสม `unrest`/`insurgentCells` ต่อเนื่องในระบบยึดครอง
- **Recommended Fix**:
  - หลังแยก `c.geoGroupId` (ตาม `W3-02-01`) ให้ `triggerSupranationalUnification` อัปเดต `c.originalOwnerId = stA.id`, `c.isOccupied = false`, `c.assimilation = 100` สำหรับทุกเมืองที่โอนจาก `stB` และใน `src/ui.js:774` เพิ่มเงื่อนไข `&& world.states[cell.c.originalOwnerId]` ก่อนสร้างลายขีด `T.hatch`

---

### [W3-02-03] ชื่อและพิกัดเมืองผิดพลาด/ซ้ำซ้อนร้ายแรง — `CITY_EU_BR` ติดป้าย `"ปารีส"` และ `CITY_JP_YOK` ซ้อนทับพิกัด `CITY_JP_OSA` (`d = 0.00`) พร้อมชื่อซ้ำ `"โอซากา"`
- **Severity**: `P1`
- **Category**: Geo-Data / Labels / Voronoi Collision
- **Location**:
  - `src/ui.js:429-430` (`MAP_TH_CITY`)
  - `src/ui.js:665` (`buildTerritory` Voronoi clip)
  - `src/ui.js:1744` (`fillSearch` `searchMap`)
  - `src/geo_data.js` (`W26_GEO.cityGeo.CITY_JP_YOK`, `W26_GEO.cityGeo.CITY_JP_OSA`)
- **Evidence & Root Cause**:
  จากการรันสคริปต์ตรวจสอบทั้ง 474 เมือง พบข้อผิดพลาดชัดเจน 2 จุด:
  1. **`CITY_EU_BR`**: ใน `world.cities` คือ `"Brussels EU & NATO HQ (บรัสเซลส์)"` สังกัด `NL` และมีพิกัดใน `GEO.cityGeo` ที่ `[3687, 1179]` (`50.83°N, 4.35°E` = กรุงบรัสเซลส์จริง) แต่ใน `MAP_TH_CITY` (`src/ui.js:429`) ถูกกำหนดเป็น `CITY_EU_BR: 'ปารีส'` ทำให้แผนที่แสดง `"ปารีส"` 2 แห่ง (ทับซ้ำกับ `CITY_FR_PAR` ที่ `48.84°N, 2.35°E`)
  2. **`CITY_JP_YOK` vs `CITY_JP_OSA`**:
     - `CITY_JP_YOK` (`"Yokosuka / Osaka Maritime Hub"`) และ `CITY_JP_OSA` (`"Osaka Kansai Metropolis (โอซากา)"`) มีพิกัดใน `GEO.cityGeo` **ซ้ำกันเป๊ะที่ `[6310, 1571]`** (`34.69°N, 135.50°E`, ระยะห่าง `d = 0.00` display units) ทั้งที่ฐานทัพเรือโยโกสุกะอยู่บริเวณอ่าวโตเกียว (`~35.28°N, 139.67°E`)
     - ใน `MAP_TH_CITY` (`src/ui.js:430`) กำหนด `CITY_JP_YOK: 'โอซากา'` ทำให้ชื่อแผนที่ซ้ำกับ `CITY_JP_OSA` (`"โอซากา"`)
     - ใน `buildTerritory()` (`src/ui.js:665`): `if (dx === 0 && dy === 0) continue;` ส่งผลให้ Voronoi polygon ของทั้งสองเมืองมีรูปร่างทับกัน 100% หากเมืองหนึ่งถูกยึดครองจะเกิดการวาดสีทับกัน (Z-fighting) และไม่สามารถวาดเส้นแบ่งอธิปไตย (`T.frontier`) ระหว่างสองเมืองได้
     - ใน `fillSearch()` (`src/ui.js:1744`): `searchMap[n] = ['city', c.id]` ทำให้ `"ปารีส"` และ `"โอซากา"` เขียนทับคีย์เดิม ส่งผลให้ผู้ใช้ไม่สามารถค้นหา `CITY_EU_BR` หรือ `CITY_JP_YOK` จากช่องค้นหาแผนที่ได้
- **Domino Impact**:
  - ผู้สังเกตการณ์เห็นปารีส 2 แห่งในยุโรปและโอซากา 2 แห่งซ้อนจุดเดียวกันในญี่ปุ่น, การแตะเลือกเมืองในคันไซสับสน, Voronoi สีพื้นที่ผิดเพี้ยนเมื่อเกิดสงครามในญี่ปุ่น และช่องค้นหาแผนที่หาเมืองดังกล่าวไม่พบ
- **Recommended Fix**:
  - แก้ `MAP_TH_CITY.CITY_EU_BR` จาก `'ปารีส'` เป็น `'บรัสเซลส์'`
  - แก้ `MAP_TH_CITY.CITY_JP_YOK` จาก `'โอซากา'` เป็น `'โยโกสุกะ'` และปรับพิกัด `W26_GEO.cityGeo.CITY_JP_YOK` ใน `src/geo_data.js` ไปที่พิกัดโยโกสุกะจริง (`lon: 139.67, lat: 35.28` ≈ `[6393, 1558]` — แยกจากโตเกียว `[6394, 1548]` ประมาณ 10 หน่วย)

---

### [W3-02-04] ฐานทัพหลัก 3 แห่งวางพิกัดอยู่นอกประเทศเจ้าของ และ `CAMP_SG_MAIN` ของสิงคโปร์ถูกติดป้ายชื่อว่า `"ฐานทัพมาเลเซีย"`
- **Severity**: `P1`
- **Category**: Geographic Realism / Geo-Data / Localization
- **Location**:
  - `src/ui.js:445` (`MAP_TH_CAMP.CAMP_SG_MAIN`)
  - `src/geo_data.js` (`W26_GEO.campGeo`: `CAMP_EU_EAST`, `CAMP_ME_CENTRAL`, `CAMP_SG_MAIN`)
- **Evidence & Root Cause**:
  จากการตรวจสอบ bounding box ของประเทศเจ้าของเทียบกับพิกัด `GEO.campGeo` ทั้ง 121 ฐานทัพ พบฐานทัพ 3 แห่งอยู่นอกอาณาเขตประเทศเจ้าของ (มรดกตกค้างจากการแยกรัฐยุคเก่า `EU`/`ME`/`SG` ออกเป็นรัฐเดี่ยว):
  1. **`CAMP_SG_MAIN`** (`"SGM Strategic Combined Base"`, สังกัด `SG` สิงคโปร์):
     - พิกัดใน `GEO.campGeo` อยู่ที่ `[5628, 2242]` (`2.58°N, 101.40°E` — อยู่ในรัฐสลังงอร์ ประเทศมาเลเซีย) แทนที่จะอยู่ในสิงคโปร์ (`~1.35°N, 103.82°E`)
     - ใน `src/ui.js:445` ระบุ `CAMP_SG_MAIN: 'ฐานทัพมาเลเซีย'` ทั้งที่เป็นฐานทัพของรัฐสิงคโปร์ (`SG`)
  2. **`CAMP_EU_EAST`** (`"Central European Visegrád Armored Base (Prague)"`, สังกัด `CZ` เช็กเกีย):
     - พิกัดใน `GEO.campGeo` อยู่ที่ `[3988, 1154]` (`51.78°N, 19.40°E` — เมืองวูช ประเทศโปแลนด์) แทนที่จะอยู่กรุงปราก เช็กเกีย (`50.08°N, 14.44°E`)
  3. **`CAMP_ME_CENTRAL`** (`"Peninsula Shield Armored Camp"`, สังกัด `ME` ซึ่งโพลีกอนคือ โอมาน/กาตาร์/คูเวต/บาห์เรน):
     - พิกัดใน `GEO.campGeo` อยู่ที่ `[4502, 1758]` (`26.18°N, 45.10°E` — ตอนกลางของซาอุดีอาระเบีย รัฐ `SA`)
- **Domino Impact**:
  - ขัดต่อ Geographic Realism อย่างชัดเจน ผู้ใช้เห็นไอคอนฐานทัพสิงคโปร์ตั้งอยู่กลางประเทศมาเลเซียพร้อมป้าย `"ฐานทัพมาเลเซีย"` และฐานทัพเช็กเกีย (Prague) ตั้งอยู่กลางโปแลนด์
- **Recommended Fix**:
  - แก้ `MAP_TH_CAMP.CAMP_SG_MAIN` เป็น `'ฐานทัพสิงคโปร์'`
  - ย้ายพิกัดใน `W26_GEO.campGeo` ให้ตรงกับประเทศเจ้าของจริง: `CAMP_SG_MAIN` → สิงคโปร์ (`~103.82°E, 1.35°N`), `CAMP_EU_EAST` → ปราก (`~14.44°E, 50.08°N`), และ `CAMP_ME_CENTRAL` → คูเวต/กาตาร์/โอมานในกลุ่ม `ME` (เช่น `~51.50°E, 25.28°N`)

---

### [W3-02-05] คอขวดประสิทธิภาพการวาดแผนที่รายวัน (TPS 324 จุดไร้แคช, วาด 243 โพลีกอนซ้ำ, FX Loop 25fps ตลอดเวลา และ Mutate State ใน Render)
- **Severity**: `P1`
- **Category**: Performance / Rendering Architecture
- **Location**:
  - `src/ui.js:263-276` (`startSimulationLoop` ที่ความเร็ว 15x = 40ms/tick)
  - `src/ui.js:464-483` (`tpsEval` / `gameToDisp`)
  - `src/ui.js:716-747` (`cityBaseColor` O(N×M) scan ในโหมด `diplomatic_tension`, `intelligence_activity`, `alliances`)
  - `src/ui.js:950-952, 1430-1434` (`drawBase` + `updateOwnership` ซ้ำ 2 รอบ)
  - `src/ui.js:1094-1105, 1120` (`renderOverlay` convoys TPS + `ensureWarMultiFronts`)
  - `src/ui.js:1451-1469` (`startFx` 25fps idle loop)
- **Evidence & Root Cause**:
  1. **TPS Uncached per Frame**: `GEO.g2d.p` มีจุดควบคุม **324 จุด** (`tpsEval` วน 324 รอบเรียก `Math.log(r2)` ทุกรอบ) ใน `renderOverlay()` (`src/ui.js:1094-1105`) วาดขบวนส่งกำลังได้สูงสุด 260 ขบวน × 3 จุด (`from`, `to`, `cur`) = **780 ครั้ง/เฟรม (252,720 `Math.log` ต่อเฟรม)** บวก sorties, fronts, carriers (×2), field armies, intel ops, alliance lines — ทั้งหมดรันซิงโครนัสทุก 40ms ที่ความเร็ว 15x
  2. **Full Base Polygon Redraw Every Tick in Dynamic Color Modes**: `renderTacticalMap()` (`src/ui.js:1432-1434`) สร้าง `MS.baseKey` จาก `MS.ownSig` เมื่อผู้ใช้เปิดโหมดสีที่เปลี่ยนรายวัน (`unrest`, `supply`, `economy`, `diplomatic_tension`, `currency_stability`, `sovereign_debt`) แค่มี 1 เมืองข้ามเกณฑ์สี `MS.baseKey` จะเปลี่ยนและสั่ง `drawBase(view)` วาด **243 โพลีกอนประเทศ + 60 Voronoi clip regions + shelf blur + lakes + rivers** ที่ขนาด `1.5× viewport × DPR` ใหม่ทั้งแผ่นทุก tick!
  3. **Duplicate `buildTerritory()` + `updateOwnership()`**: `renderTacticalMap()` เรียกทั้งสองฟังก์ชันที่บรรทัด `1432` แล้ว `drawBase()` เรียกซ้ำอีกรอบที่บรรทัด `951-952` และในโหมด `diplomatic_tension` (`src/ui.js:741`) คำนวณ `Object.values(st.relations)` ซ้ำ 474 ครั้ง (= ~28,440 รอบต่อ tick ทั้งที่มีแค่ 60 รัฐ)
  4. **Idle 25fps FX Loop**: `startFx()` (`src/ui.js:1451-1469`) รัน `setTimeout(() => requestAnimationFrame(loop), 40)` และเรียก `f.clearRect(0, 0, MS.w, MS.h)` บน FX canvas เต็มจอตลอดเวลา **แม้ `MS.pulses.length === 0`**
  5. **State Mutation During Render**: `renderOverlay()` (`src/ui.js:1120`) เรียก `Engine.ensureWarMultiFronts(world, w)` ระหว่างการวาดภาพ
- **Domino Impact**:
  - บนมือถือหรือจอความละเอียดสูง (`dpr = 2`) เมื่อเปิดความเร็ว 5x–15x ในแท็บแผนที่ (โดยเฉพาะโหมดสีไดนามิกหรือช่วงสงครามที่มีขบวนส่งกำลังจำนวนมาก) จะเกิดเฟรมตก, กินแบตเตอรี่/CPU สูง, และการเลื่อน/ซูมแผนที่กระตุก
- **Recommended Fix**:
  - **Throttle Map Redraw**: ใน `startSimulationLoop()` แยกการเรนเดอร์แผนที่ผ่าน `scheduleMapRender()` (rAF) หรือจำกัดไม่เกิน ~10–15 fps ขณะเร่งความเร็ว 15x และ throttle `drawBase` ที่เกิดจากเปลี่ยนสีไดนามิก (เช่น อัปเดต base layer สูงสุดทุก 500ms)
  - **Cache TPS / Precompute State Metrics**: แคชผล `gameToDisp(Math.round(x), Math.round(y))` (หรือใช้จุดพิกัดเมืองต้นทาง/ปลายทาง `cityDisp` ของ convoy โดยตรงแล้ว interpolate เชิงเส้นบน display space แทนการเรียก `tpsEval` 3 ครั้ง) และคำนวณสีระดับรัฐ (`diplomatic_tension`, `alliances`, `intelligence_activity`) ล่วงหน้า 60 รัฐต่อรอบแทนการคำนวณ 474 ครั้ง
  - **Stop FX Loop When Idle**: ใน `startFx()` หาก `MS.pulses.length === 0` ให้ล้าง canvas 1 ครั้งแล้วตั้ง `MS.fxRunning = false` และหยุด loop จนกว่า `renderOverlay()` จะมี pulse ใหม่
  - ลบการเรียก `buildTerritory(); updateOwnership();` ซ้ำใน `drawBase()` (ใช้ค่าที่อัปเดตแล้วจาก `renderTacticalMap`) และย้าย `ensureWarMultiFronts` ไปอยู่ใน `engine.js`

---

### [W3-02-06] `renderMapInspectorInner()` ผูก Event Listener ซ้ำซ้อน 2 รอบ และแสดงกล่องข้อมูลซ้ำกัน 2 ชั้นสำหรับเมือง/ฐานทัพ/กองเรือ
- **Severity**: `P1`
- **Category**: Map Inspector / Event Listener Duplication / UI Integrity
- **Location**:
  - `src/ui.js:1793-1834` (`cityOccupationBlock`, `campInspectorBlock`, `carrierInspectorBlock`)
  - `src/ui.js:1918-1934` (`renderMapInspectorInner`)
  - `src/ui.js:2077-2282` (`renderMapInspectorLegacy`)
- **Evidence & Root Cause**:
  ใน `renderMapInspectorInner(box)` (`src/ui.js:1928-1933`):
  ```js
  renderMapInspectorLegacy(); // <-- เรียก bindDynamicDossierLinks(box) แล้วที่บรรทัด 2190 หรือ 2269!
  if (type === 'city' && world.cities[id]) box.insertAdjacentHTML('afterbegin', cityOccupationBlock(world.cities[id]));
  else if (type === 'camp' && world.camps[id]) box.insertAdjacentHTML('afterbegin', campInspectorBlock(world.camps[id]));
  else if (type === 'carrier' && world.carriers[id]) box.insertAdjacentHTML('afterbegin', carrierInspectorBlock(world.carriers[id]));
  bindOccupationButtons(box);
  bindDynamicDossierLinks(box); // <-- ผูก click listener รอบที่ 2 ให้ปุ่มทั้งหมดใน legacy block!
  ```
  1. **Duplicate Click Listeners**: ทุกปุ่ม `[data-open-state]`, `[data-open-city]`, `[data-open-npc]` ภายในส่วนที่ `renderMapInspectorLegacy()` สร้างไว้ จะได้รับ `addEventListener('click', ...)` **ซ้อนกัน 2 ตัว** เมื่อผู้ใช้คลิก 1 ครั้งจะเรียก `navigateToEntity()` 2 ครั้งติดกัน (ทำให้เรนเดอร์หน้า Entity ซ้ำ 2 รอบ)
  2. **Duplicate Inspector Content**: ทั้ง 3 ประเภท (`city`, `camp`, `carrier`) แสดงการ์ดสรุป v1.6.0 ซ้อนทับด้านบนของการ์ด `renderMapInspectorLegacy()` ทำให้เห็นหัวข้อซ้ำ 2 รอบ, ป้าย badge ซ้ำ 2 รอบ, ชื่อรัฐซ้ำ 2 รอบ (ใช้ `shortNameTh` ด้านบน vs `st.name` ด้านล่าง), จำนวนกำลังพลซ้ำ 2 รอบ (camp), และรายการเรือคุ้มกันซ้ำ 2 รอบ (carrier)
- **Domino Impact**:
  - UX ใน Map Inspector รกและกินพื้นที่แนวตั้งเกือบสองเท่าโดยไม่จำเป็น โดยเฉพาะบนจอมือถือ และปุ่มนำทางทำงานซ้ำซ้อนทุกครั้งที่กด
- **Recommended Fix**:
  - ลบการเรียก `bindDynamicDossierLinks(box)` ออกจากภายใน `renderMapInspectorLegacy()` (ให้ `renderMapInspectorInner()` เป็นผู้ผูกครั้งเดียวหลังประกอบ DOM เสร็จ) หรือใช้ event delegation เพียงตัวเดียวบน `#map-inspector-panel`
  - รวมการ์ด `cityOccupationBlock` / `campInspectorBlock` / `carrierInspectorBlock` เข้าเป็นส่วนหนึ่งของ layout เดียวกับ `renderMapInspectorLegacy()` เพื่อขจัดหัวข้อและข้อมูลที่ซ้ำซ้อน

---

### [W3-02-07] ไม่มี Overlay หรือ Marker แสดงภัยพิบัติ (`world.disasterV240.active`) บนแผนที่
- **Severity**: `P1`
- **Category**: Missing Map Overlay
- **Location**:
  - `src/ui.js:499` (`uiState.mapLayers`)
  - `src/ui.js:1000-1383` (`renderOverlay`)
  - `index.html:202-217` (`#mapLayersPanel`)
  - `src/engine.js:21122-21539` (`world.disasterV240`)
- **Evidence & Root Cause**:
  จากการค้นหาคำว่า `disaster` และ `disasterV240` ทั่วทั้ง `src/ui.js` (บรรทัด 400–1945) และ `index.html` (บรรทัด 147–249) พบว่า **ไม่มีการอ่านหรือวาด `world.disasterV240.active` บนแผนที่เลย** ไม่มีทั้งเลเยอร์เปิด/ปิด, ไม่มีวงแหวนเตือนภัยหรือไอคอนภัยพิบัติบนเมือง/รัฐที่ประสบภัย, และไม่มีการแสดงสถานะภัยพิบัติใน `renderMapInspector`
- **Domino Impact**:
  - ในโหมด Pure Observer ผู้เล่นที่เฝ้าดูแผนที่โลกจะมองไม่เห็นเหตุการณ์ภัยพิบัติระดับชาติ (แผ่นดินไหว, พายุ, น้ำท่วม, ภัยแล้ง ฯลฯ) ที่กำลังเกิดขึ้นจริงใน simulation ต้องไปไล่หาจากแท็บข่าว/พงศาวดารเอง
- **Recommended Fix**:
  - เพิ่มเลเยอร์ `disasters: true` ใน `uiState.mapLayers` และปุ่ม `data-map-layer="disasters"` ใน `#mapLayersPanel`
  - ใน `renderOverlay()` วนอ่าน `world.disasterV240?.active` (ที่ `phase !== 'COMPLETE'`) เพื่อวาดไอคอน/วงแหวนเตือนภัย (พร้อม pulse ใน `MS.pulses`) ณ เมืองที่ได้รับผลกระทบ (หรือศูนย์กลางรัฐ) และรองรับการแตะเพื่อดูรายละเอียดภัยพิบัติใน Map Inspector

---

### [W3-02-08] หลงเหลือโค้ดและข้อความของปุ่ม "สั่งเดินเรือ" ที่ถูกถอดออกแล้ว (`carrierMoveMode`) และ Dead Computation (`allTargets`) ใน Map Inspector
- **Severity**: `P2`
- **Category**: Pure Observer Violation / Leftover Removed-Button Reference / Dead Code
- **Location**:
  - `src/ui.js:27` (`carrierMoveMode: false`)
  - `src/ui.js:1546-1560` (`handleMapTap`: `if (uiState.carrierMoveMode ...)`)
  - `src/ui.js:1896` (`renderPointInspector`: ข้อความหลงเหลือ)
  - `src/ui.js:2091-2104` (`renderMapInspectorLegacy`: `allTargets` & `targetOptionsHtml`)
- **Evidence & Root Cause**:
  1. ใน `renderPointInspector()` (`src/ui.js:1896`) เมื่อผู้ใช้แตะพื้นทะเล หน้าจอยังแสดงคำแนะนำว่า:
     > `เลือกเรือบรรทุกเครื่องบิน แล้วกด “สั่งเดินเรือ” จากนั้นแตะทะเลเพื่อกำหนดจุดหมาย`
     แต่ปุ่ม "สั่งเดินเรือ" ถูกถอดออกไปแล้วตามแนวทาง Pure Observer และไม่มีที่ใดในโค้ดเซ็ต `uiState.carrierMoveMode = true` อีกเลย (โค้ดบรรทัด `1546-1560` กลายเป็น dead branch ที่เข้าไม่ถึง)
  2. ใน `renderMapInspectorLegacy()` (`src/ui.js:2091-2104`) ทุกครั้งที่เลือกเรือบรรทุกเครื่องบิน (รวมถึงทุก tick ขณะเปิดดูเรืออยู่) ระบบสร้าง array รวมทุกค่าย+เรือ+เมืองของรัฐอื่น (~590+ รายการ) แล้ว `.sort()` ตามระยะทางเพื่อสร้าง `targetOptionsHtml` **แต่ตัวแปร `targetOptionsHtml` ไม่ถูกนำไปใช้ใน HTML template เลย** (หลงเหลือจากปุ่มสั่งโจมตีทางอากาศที่ถูกลบออกไปแล้ว)
- **Domino Impact**:
  - ผู้ใช้เกิดความสับสนเมื่อเห็นคำแนะนำให้กดปุ่ม "สั่งเดินเรือ" ที่ไม่มีอยู่จริง (และขัดหลัก Pure Observer ที่กองเรือเคลื่อนที่ด้วย AI 100%) รวมถึงเสีย CPU sort ~590 รายการทิ้งฟรีทุก tick ขณะเลือกเรือบรรทุกเครื่องบิน
- **Recommended Fix**:
  - เปลี่ยนข้อความใน `src/ui.js:1896` ให้สะท้อนโหมด Pure Observer (เช่น แสดงข้อมูลน่านน้ำ/เส้นทางเดินเรือ/กองเรือใกล้เคียง)
  - ลบ `uiState.carrierMoveMode`, บล็อก `src/ui.js:1546-1560`, และโค้ด dead computation `allTargets`/`targetOptionsHtml` ใน `src/ui.js:2091-2104`

---

### [W3-02-09] แผนที่ยังหลงเหลืออคติไทย/เอเชีย (`TH` / `ASIA` / `ASEAN_TH`) ขัดหลัก Strict Neutrality
- **Severity**: `P2`
- **Category**: Strict Neutrality / Map Focus & Fallback Bias
- **Location**:
  - `src/ui.js:418, 501, 1774` (`MAP_REGIONS.ASEAN_TH`, default `'ASIA'`)
  - `src/ui.js:1530-1531` (`addCityMode` fallback ไปที่ `'TH'` / `world.states.TH`)
  - `index.html:163, 165` (`<option value="ASIA">` ตัวแรก และ `<option value="ASEAN_TH">🇹🇭 เอเชียตะวันออกเฉียงใต้ & ไทย</option>`)
- **Evidence & Root Cause**:
  1. `uiState.mapRegionFilter = 'ASIA'` (`src/ui.js:501`) และ `setTimeout(() => { setCameraToRegion('ASIA'); ... }, 30)` (`src/ui.js:1774`) บังคับซูมเริ่มต้นที่เอเชียแทนที่จะเปิดมุมมองทั้งโลก (`ALL`) อย่างเป็นกลาง
  2. `MAP_REGIONS` (`src/ui.js:418`) และ `index.html:165` มีภูมิภาคพิเศษ `ASEAN_TH` พร้อมธง `🇹🇭` และระบุชื่อ `& ไทย` แยกออกมาเป็นกรณีพิเศษ (ขณะที่ภูมิภาคอื่นไม่เจาะจงชื่อประเทศเดี่ยว)
  3. ในโหมดสร้างเมืองใหม่ (`src/ui.js:1530-1531`):
     ```js
     const stId = (country && country.g && world.states[country.g]) ? country.g : (uiState.dossierStateId || 'TH');
     const st = world.states[stId] || world.states.TH;
     ```
     หากรัฐของประเทศนั้นถูกรวมชาติ/หายไปจาก `world.states` ระบบจะ fallback ไปที่ `world.states.TH` โดยอัตโนมัติ (และค่าเริ่มต้น `uiState.dossierStateId = 'TH'` ในบรรทัด `40` ก็เป็นไทยเช่นกัน)
- **Domino Impact**:
  - ขัดกับหลัก Strict Neutrality ของ World 2026 ที่ต้องไม่มีประเทศตัวเอก (no protagonist/TH bias) และอาจสร้างเมืองใหม่ข้ามทวีปไปสังกัดประเทศไทยโดยไม่ตั้งใจหากแตะพื้นที่ที่รัฐเจ้าของเดิมถูกลบจากการรวมชาติ
- **Recommended Fix**:
  - ตั้งค่าเริ่มต้นมุมกล้องเป็น `'ALL'` (ทั้งโลก) และปรับชื่อ `ASEAN_TH` เป็น `SEA` (`🌏 เอเชียตะวันออกเฉียงใต้ (Southeast Asia)`) โดยไม่เจาะจงชื่อหรือธงชาติไทย
  - ใน `addCityMode` (`src/ui.js:1530-1531`) หากไม่พบ `world.states[country.g]` ให้หาเจ้าของเมืองที่ใกล้จุดที่แตะที่สุด (`MS.terr[country.g]` หรือเมืองใกล้สุดในโลก) แทนการ fallback ไปที่ `'TH'`

---

### [W3-02-10] `hitTestMap()` ยังจับคลิกเมืองที่ถูกซ่อนอยู่แม้ปิดเลเยอร์เมือง (`L.cities === false`) หรือเมืองขนาดเล็กที่ยังไม่ถูกวาด (`shown: false`)
- **Severity**: `P2`
- **Category**: Map Interaction / Hit-Testing
- **Location**:
  - `src/ui.js:1168-1191` (`renderOverlay` city hit registration)
  - `src/ui.js:1503-1517` (`hitTestMap`)
- **Evidence & Root Cause**:
  1. สำหรับ `camps` (`1221`), `carriers` (`1243`), และ `armies` (`1268`) โค้ดตรวจ `if (L.bases)`, `if (L.fleets)`, `if (L.armies)` ก่อนเพิ่มเข้า `hits` แต่สำหรับ **เมือง (`src/ui.js:1190`)** คำสั่ง `hits.push(...)` อยู่นอก `if (L.cities && onScreen)` ทำให้แม้ผู้ใช้ปิดเลเยอร์ "เมือง" (`uiState.mapLayers.cities = false`) เมืองทั้ง 474 แห่งก็ยังรับคลิกอยู่!
  2. แม้เปิดเลเยอร์เมืองอยู่ แต่เมื่อซูมออก (`z = 1`) เมืองขนาดเล็ก (`rank 1-4`) ที่ถูก LOD ซ่อนไว้ (`shown: false`) ก็ยังถูกใส่ใน `hits` โดยใน `hitTestMap()` (`src/ui.js:1513`) แค่หักคะแนน `shown ? 10 : 0` ในรัศมี `R = 26px` ดังนั้นเมื่อผู้ใช้ตั้งใจแตะพื้นที่ว่างเพื่อดูข้อมูลประเทศ (`renderPointInspector`) หากใกล้เมืองที่มองไม่เห็นในระยะ 26px ระบบจะเปิด Inspector ของเมืองที่มองไม่เห็นแทน
- **Domino Impact**:
  - ผู้ใช้ปิดเลเยอร์เมืองเพื่อดูสีดินแดนหรือแตะดูข้อมูลประเทศ แต่แตะทีไรกลับเด้งเลือกเมืองล่องหนแทน สร้างความสับสนในการใช้งาน
- **Recommended Fix**:
  - เพิ่ม `if (L.cities && onScreen)` ครอบ `hits.push(...)` ของเมือง (หรือเช็ค `if (shown)` ก่อน push เข้า `hits` เมื่อ `z < 4` เพื่อให้แตะได้เฉพาะจุดที่มองเห็นจริงหรือจุดที่รวมกลุ่ม `+N`)

---

### [W3-02-11] เมืองที่สร้างใหม่ผ่านปุ่ม `➕🏙️ เพิ่มเมือง` แสดง `"ความไม่สงบในเมือง NaN%"` ใน Map Inspector และเสี่ยง Crash หากถูกยึดครอง
- **Severity**: `P2`
- **Category**: Map Inspector / Null-Safety / Data Integrity
- **Location**:
  - `src/ui.js:1533-1541` (`handleMapTap` `addCityMode`)
  - `src/ui.js:1805, 1807` (`cityOccupationBlock`)
- **Evidence & Root Cause**:
  จากการทดสอบเรียก `Engine.createCustomCity(world, { stateId: 'TH', name: 'TestCity', x: 750, y: 310 })` ใน Node.js พบว่าอ็อบเจกต์เมืองที่คืนกลับมามีค่า `unrest: undefined`, `originalOwnerId: undefined`, `assimilation: undefined`, `garrisonStrength: undefined`, `insurgentCells: undefined`
  1. ทันทีหลังสร้างเมือง `src/ui.js:1541` เรียก `renderMapInspector()` → `cityOccupationBlock(city)` (`src/ui.js:1807`):
     ```js
     ความไม่สงบในเมือง ${(+city.unrest).toFixed(1)}%
     ```
     `(+undefined).toFixed(1)` ได้ผลลัพธ์เป็น **`"NaN%"`** แสดงบนหน้าจอทันที
  2. หากเมืองนั้นมี `isOccupied = true` ก่อน `ensureCityOccupationFields` รัน บรรทัด `1805` เรียก `city.garrisonStrength.toLocaleString()` ซึ่งจะโยน `TypeError` ทันที
- **Domino Impact**:
  - ฟีเจอร์ Edit-Only `➕🏙️ เพิ่มเมือง` บนแผนที่แสดงค่า `NaN%` ทันทีที่ผู้ใช้ใช้งานครั้งแรก ลดความน่าเชื่อถือของ UI
- **Recommended Fix**:
  - ใน `Engine.createCustomCity()` (หรือหลังเรียกใช้ใน `src/ui.js:1533`) ให้กำหนดค่าเริ่มต้น `originalOwnerId: st.id`, `geoGroupId`, `isOccupied: false`, `unrest: 0`, `assimilation: 100`, `resentment: 0`, `garrisonStrength: 0`, `insurgentCells: 0`
  - ใน `cityOccupationBlock()` (`src/ui.js:1804-1807`) ป้องกัน null/undefined ทุกฟิลด์ด้วย `(Number(city.unrest) || 0).toFixed(1)` และ `(city.garrisonStrength || 0).toLocaleString()`

---

### [W3-02-12] ดัชนีค้นหาบนแผนที่ (`dlMapSearch` / `searchMap`) ไม่เคยอัปเดตหลังโหลดหน้าเว็บ และชื่อซ้ำกันเขียนทับกัน
- **Severity**: `P2`
- **Category**: Map Search / Stale Cache
- **Location**:
  - `src/ui.js:1739-1757` (`fillSearch`, `doSearch`)
- **Evidence & Root Cause**:
  - `fillSearch()` ถูกเรียก **เพียงครั้งเดียว** ใน `setupMapCanvasClick()` ตอน `DOMContentLoaded` (`src/ui.js:1750`)
  - เมื่อผู้ใช้สร้างเมืองใหม่ผ่าน `➕🏙️ เพิ่มเมือง`, โหลดเซฟเกม (`btnLoadWorldSlot`), หรือระบบสร้างรัฐใหม่ (`ST_*`) / ฐานทัพใหม่ระหว่างเล่น `searchMap` และ `<datalist id="dlMapSearch">` จะไม่ถูกอัปเดตเลย (นอกจากนี้รัฐที่ถูกลบจากการรวมชาติยังค้างอยู่ใน `searchMap` ทำให้กดค้นหาแล้วไม่เกิดอะไรขึ้นที่บรรทัด `1760`)
  - การเก็บด้วย `searchMap[n] = ...` ทำให้เมืองหรือฐานทัพที่ชื่อซ้ำกันเขียนทับกันเอง
- **Domino Impact**:
  - ผู้ใช้ไม่สามารถค้นหาเมืองที่เพิ่งสร้างเองหรือรัฐเกิดใหม่ในประวัติศาสตร์จำลองบนแผนที่ได้
- **Recommended Fix**:
  - เรียก `fillSearch()` ใหม่เมื่อเปิด `#mapLayersPanel`, หลัง `createCustomCity`, และหลังโหลดเซฟเกม (หรือค้นหาสดจาก `world.cities`/`world.camps`/`world.carriers`/`world.states` ใน `doSearch()` โดยตรง)

---

### [W3-02-13] `uiState.mapLayers` ขาดคีย์ `intel`/`alliances_lines` และปุ่มสลับเลเยอร์ทุกปุ่มสั่งล้าง `MS.baseKey` วาดแผนที่ฐานใหม่โดยไม่จำเป็น
- **Severity**: `P3`
- **Category**: Map Controls / Performance Hygiene
- **Location**:
  - `src/ui.js:499` (`uiState.mapLayers`)
  - `src/ui.js:1732-1737` (`[data-map-layer]` click handler)
  - `index.html:211-212`
- **Evidence & Root Cause**:
  1. `uiState.mapLayers` ประกาศ 12 คีย์ แต่ `index.html:211-212` มีปุ่มเพิ่มอีก 2 ปุ่มคือ `intel` และ `alliances_lines` ซึ่งเริ่มด้วยค่า `undefined` แทนที่จะประกาศ `intel: false, alliances_lines: false` ให้ชัดเจน
  2. ที่ `src/ui.js:1736`: คลิกปุ่มเลเยอร์ **ใดก็ได้** จะตั้ง `MS.baseKey = ''` เสมอ ทั้งที่เลเยอร์ที่มีผลต่อ `drawBase()` มีเพียง `territory`, `grid`, `rivers` เท่านั้น การสลับ `cities`, `bases`, `fleets`, `armies`, `fronts`, `convoys`, `routes`, `intel`, `alliances_lines`, `labels`, `minimap` ไม่จำเป็นต้องวาดโพลีกอนฐานแผนที่ใหม่ทั้งโลก
- **Domino Impact**:
  - เกิดอาการกระตุกเล็กน้อยทุกครั้งที่ผู้ใช้กดเปิด/ปิดป้ายชื่อหรือไอคอนบนแผนที่
- **Recommended Fix**:
  - เพิ่ม `intel: false, alliances_lines: false` ใน `uiState.mapLayers`
  - ใน click handler บรรทัด `1736` ให้ล้าง `MS.baseKey = ''` เฉพาะเมื่อ `k === 'territory' || k === 'grid' || k === 'rivers'`

---

### [W3-02-14] รายละเอียดไม่สอดคล้องใน Map Inspector และโหมดสี `alliances`
- **Severity**: `P3`
- **Category**: Map Inspector / Overlay Clarity
- **Location**:
  - `src/ui.js:716-724` (`cityBaseColor` โหมด `alliances`)
  - `src/ui.js:1319` (`const own = c.g ? '' : '';` dead variable)
  - `src/ui.js:1805` (`Engine.OCCUPATION_POLICY_TH[pol]` ไม่มี fallback)
  - `src/ui.js:1819` (`campInspectorBlock` แสดงยุทโธปกรณ์บกกับทุกประเภทฐาน)
- **Evidence & Root Cause**:
  1. โหมดสี `alliances` (`src/ui.js:716-724`) จับคู่สีด้วย substring คงที่ (`NATO`, `AUKUS`, `QUAD`, `EURASIA`, `BRICS`, `ASEAN`, `GULF`, `OPEC`) พันธมิตรเกิดใหม่ทั้งหมดจะตกลงไปใช้สีม่วง `#a855f7` สีเดียวกันหมด แยกกลุ่มไม่ออก
  2. `campInspectorBlock()` (`src/ui.js:1819`) แสดง `"ยุทโธปกรณ์หลัก: รถถัง ... • ยานเกราะ ... • ปืนใหญ่ ..."` แม้กับ `airbase` หรือ `naval_base` แทนที่จะแสดงเครื่องบิน/เรือประจำฐาน
  3. `cityOccupationBlock()` (`src/ui.js:1805`) เข้าถึง `Engine.OCCUPATION_POLICY_TH[pol]` ตรงๆ โดยไม่มี fallback (ต่างจากบรรทัด `2024` ที่มี fallback `|| c.occupationPolicy`)
- **Domino Impact**:
  - ลดความชัดเจนในการอ่านโหมดสีพันธมิตรช่วงปลายเกม และแสดงข้อมูลยุทโธปกรณ์ไม่ตรงประเภทฐานทัพ
- **Recommended Fix**:
  - ใช้ palette hash ตาม `al.id` สำหรับพันธมิตรเกิดใหม่, แยกการแสดงยุทโธปกรณ์ใน `campInspectorBlock` ตาม `camp.type`, และเพิ่ม fallback `(Engine.OCCUPATION_POLICY_TH?.[pol] || pol || '-')`

---

## สิ่งที่ตรวจสอบแล้วผ่านเกณฑ์ (Verified Clean Checks)
- **ความครบถ้วนของ 60 รัฐ, 474 เมือง, 121 ฐานทัพตั้งต้น**: ทุกรัฐมีโพลีกอนใน `GEO.countries`, ทุกเมืองมีพิกัดใน `GEO.cityGeo`, ทุกฐานทัพมีพิกัดใน `GEO.campGeo` ครบ 100% (0 รายการตกหล่น)
- **ความถูกต้องของพิกัดตั้งต้นและ 180-Day Sim Check**: ไม่มี `NaN` หรือ `(0,0)` ใน `GEO.countries` (243), `GEO.seas` (39), `GEO.cityGeo` (474), `GEO.campGeo` (121), `world.states[].mapCenter` (60), `world.carriers` (6), และไม่พบพิกัด `NaN` ใน `convoys`/`sorties`/`fronts`/`fieldArmies` ตลอดการจำลอง 180 วัน
- **สีของ 60 รัฐตั้งต้น**: ทุกรัฐมีรหัสสี 6-digit hex ที่ถูกต้องตาม `hexToRgb()`
- **Canvas Pointer/Wheel Listeners**: `setupMapCanvasClick()` ถูกเรียกเพียงครั้งเดียวตอน `DOMContentLoaded` จึงไม่เกิดการรั่วไหลของ pointer/wheel/ResizeObserver listener บนตัว canvas แผนที่
