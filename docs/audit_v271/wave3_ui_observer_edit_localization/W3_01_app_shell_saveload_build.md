# รายงานการตรวจสอบเชิงลึก Wave 3 — Auditor W3-01
## ขอบเขต: Core App Shell, Time Controls, Save/Load, Build Pipeline & UI Neutrality

- **โปรเจกต์**: World 2026 v2.7.1 (`/working_dir/c_e0709140ac013b10/world2026_dev/`)
- **วันที่ตรวจสอบ**: 2026-12-10
- **ผู้ตรวจสอบ**: Auditor W3-01 (Read-Only Audit)
- **ไฟล์ที่ตรวจสอบ**:
  - `index.html` (HTML Shell, CSS, Top Bar, Desktop/Mobile Navigation, Modals, Script Tags — บรรทัด 1–585 และโครงสร้าง `<script>` ทั้งหมด)
  - `tools/build_index.js` (Build Pipeline ทั้งไฟล์ — บรรทัด 1–14)
  - `src/ui.js` (บรรทัด 1–420: Initial `uiState`, Navigation Router, `startSimulationLoop`, Time Controls, `renderTopBar`, `switchMainTab` + ตรวจสอบจุดเชื่อมโยง Boot, `DOMContentLoaded`, Save/Load, DOM IDs และ Neutrality ในบรรทัด 1945–2010 และ 12225–12446)
  - `src/engine.js` (ตรวจสอบเฉพาะจุดที่เกี่ยวข้องกับ Save/Load `serializeWorldForSave`, `migrateWorld` และ Initial Neutrality `trackedEntities`, `playerStateId`)
- **เลนส์การตรวจสอบหลัก**:
  1. **100% Pure Observer & Edit-Only** — ไม่มีปุ่มสั่งการแบบผู้เล่นควบคุมเองหลงเหลืออยู่
  2. **100% Strict Neutrality (No Protagonist / No TH Bias)** — ต้องไม่มีการตั้งค่าเริ่มต้นเป็น `'TH'`, `playerStateId`, กรุงเทพฯ, กองทัพไทย หรือ Watchlist ไทยตั้งแต่เปิดแอป

---

## สรุปภาพรวมผลการตรวจสอบ (Executive Summary)

| ระดับความรุนแรง (Severity) | จำนวนข้อค้นพบ | รหัสปัญหา (Finding IDs) |
| :--- | :---: | :--- |
| **P0 (Critical / Blocker)** | **2** | `W3-01-01`, `W3-01-02` |
| **P1 (High)** | **5** | `W3-01-03`, `W3-01-04`, `W3-01-05`, `W3-01-06`, `W3-01-07` |
| **P2 (Medium)** | **6** | `W3-01-08`, `W3-01-09`, `W3-01-10`, `W3-01-11`, `W3-01-12`, `W3-01-13` |
| **P3 (Low)** | **3** | `W3-01-14`, `W3-01-15`, `W3-01-16` |
| **รวมทั้งหมด** | **16** | `W3-01-01` – `W3-01-16` |

---

## รายละเอียดข้อค้นพบ (Detailed Findings)

### P0 — Critical / Blocker

---

#### [W3-01-01] ระบบ Save/Load พัง 100% บนเบราว์เซอร์ — ขนาด Save วันที่ 0 ใหญ่ถึง 12.88 MB เกินโควต้า `localStorage` + กลืน Error เงียบ + ไม่มีปุ่ม Import ไฟล์ JSON
- **Severity**: `P0`
- **Category**: `Save/Load & Persistence`
- **Location**:
  - `src/ui.js:12407-12436`
  - `src/engine.js:2912-2960`
  - `index.html:87-91`
- **Evidence & Root Cause**:
  1. จากการรันทดสอบ `Engine.serializeWorldForSave(world)` จริงกับ `Engine.createInitialWorld(202611717)`:
     - **Day 0 Save JSON**: `13,510,127 bytes` (**12.88 MB**)
     - **Day 365 Save JSON**: `15,779,680 bytes` (**15.05 MB**)
  2. โควต้ามาตรฐานของ `window.localStorage` ในเบราว์เซอร์ทุกตัว (Chrome/Edge/Firefox/Safari) จำกัดอยู่ที่ประมาณ **5 MB** (5,242,880 ตัวอักษร UTF-16) ทำให้บรรทัด `src/ui.js:12410`:
     ```js
     try {
       localStorage.setItem('WORLD2026_V1_17_17_SAVE', json);
     } catch (err) {}
     ```
     **โยน `QuotaExceededError` ทุกครั้งตั้งแต่วันที่ 0** และถูกกลืนเงียบด้วย `catch (err) {}` ขณะที่ UI ขึ้น Toast หลอกผู้ใช้ว่า `💾 บันทึกไฟล์ Save (13193.5 KB) เรียบร้อยแล้ว` (`src/ui.js:12419`)
  3. ปุ่ม Load (`btnLoadWorldSlot`, `src/ui.js:12422-12436`) อ่านข้อมูลจาก `localStorage.getItem('WORLD2026_V1_17_17_SAVE')` เพียงทางเดียว และ**ไม่มี `<input type="file" accept=".json">` หรือ UI สำหรับ Import ไฟล์ `.json`** ที่ดาวน์โหลดออกไปเลย
- **Domino Impact**:
  - ผู้ใช้ไม่สามารถโหลดเซฟกลับเข้าเกมได้เลยไม่ว่าจะจากเบราว์เซอร์หรือจากไฟล์ `.json` ที่เพิ่งกด Save ออกมา (Save/Load Round-Trip ล้มเหลว 100%)
  - ผู้ใช้ที่เล่นยาวหลายปีแล้วกด Save จะเข้าใจผิดว่าเซฟลงเบราว์เซอร์เรียบร้อย เมื่อรีเฟรชหน้าแล้วกด Load จะเจอข้อความ `⚠️ ยังไม่มีข้อมูล Save ในเบราว์เซอร์` หรือได้เซฟเก่าค้างจากเวอร์ชันโบราณ ทำให้ข้อมูลการจำลองสูญหายทั้งหมด
- **Recommended Fix**:
  1. เพิ่มปุ่ม **📂 Import JSON** (`<input type="file" accept=".json">`) ใน `topSysDropdown` (`index.html:88-91`) เพื่อให้โหลดไฟล์ `.json` ที่ดาวน์โหลดไว้กลับเข้าเกมได้จริง
  2. เปลี่ยนระบบ Browser Save Slot จาก `localStorage` ไปใช้ **IndexedDB** (รองรับได้หลายร้อย MB–GB) หรือบีบอัดด้วย `CompressionStream('gzip')` พร้อมแจ้งเตือนผู้ใช้ชัดเจนหากการบันทึกลงเบราว์เซอร์ล้มเหลว (ห้ามใช้ `catch (err) {}` เปล่า)
  3. ปรับ `Engine.serializeWorldForSave` เพื่อลดขนาดข้อมูลซ้ำซ้อน/แคชใน `world` ก่อนส่งออก

---

#### [W3-01-02] แท็บใหม่ v2.7.0 ทั้ง 3 แท็บ (`needs`, `founders`, `nextgen`) กดเปิดไม่ได้เลยทั้งบน Desktop และ Mobile
- **Severity**: `P0`
- **Category**: `Core Navigation / Broken DOM Wiring`
- **Location**:
  - `index.html:121-123` (Desktop Nav Strip)
  - `index.html:533-581` (`bottomNavMoreDrawer` และ `compactBottomNav`)
  - `src/ui.js:12374-12386` (`DOMContentLoaded` nav listener binding)
- **Evidence & Root Cause**:
  1. ใน `index.html:121-123` มีปุ่ม Desktop Nav ครบทั้ง 24 แท็บ รวมถึง `nav_needs`, `nav_founders`, `nav_nextgen` และใน `switchMainTab` (`src/ui.js:378`) กับ `renderAll` (`src/ui.js:12246-12251`) ก็รองรับทั้ง 3 แท็บแล้ว
  2. **แต่**ใน `DOMContentLoaded` (`src/ui.js:12374`):
     ```js
     ['entity', 'map', 'states', 'cities', 'npcs', 'military', 'wars', 'alliances', 'finance', 'summit', 'legislation', 'shadow', 'kin', 'parties', 'watchlist', 'observer', 'edit', 'logistics', 'chronicle', 'benchmark', 'world'].forEach((tab) => {
       ...
       document.getElementById(`nav_${tab}`)?.addEventListener('click', () => switchMainTab(tab));
     });
     ```
     **ลืมใส่ `'needs'`, `'founders'`, `'nextgen'`** ลงใน Array (มีแค่ 21 แท็บจาก 24 แท็บ) และไม่มีการผูก Listener ให้ `nav_needs`, `nav_founders`, `nav_nextgen` ที่จุดอื่นใดใน `src/ui.js` เลย
  3. บน Mobile (`index.html:533-581`): ทั้ง `compactBottomNav` และ `bottomNavMoreDrawer` มี `data-bottom-nav` รวมเพียง 21 แท็บ **ไม่มีปุ่มสำหรับ `needs`, `founders`, `nextgen` เลยแม้แต่ปุ่มเดียว**
- **Domino Impact**:
  - ฟีเจอร์หลัก 3 หน้าต่างของ v2.7.0 (ความต้องการโลก, ผู้ประกอบการ/บริษัท, คนรุ่นใหม่) **เข้าถึงไม่ได้ 100%** ด้วยการคลิกปกติของผู้ใช้ทั้งบน Desktop และ Mobile (Dead UI)
- **Recommended Fix**:
  1. ดึงรายการแท็บจากแหล่งเดียว (Single Source of Truth เช่น `const ALL_MAIN_TABS = [...]` ที่มีครบ 24 แท็บ) แล้วใช้ร่วมกันทั้งใน `switchMainTab()` และ `DOMContentLoaded`
  2. เพิ่มปุ่ม `data-bottom-nav="needs"`, `data-bottom-nav="founders"`, `data-bottom-nav="nextgen"` ใน `bottomNavMoreDrawer` (`index.html:533-548`)

---

### P1 — High

---

#### [W3-01-03] ละเมิดหลัก 100% Strict Neutrality อย่างแพร่หลายใน Initial UI State, Watchlist, Region Filter และ `playerStateId` (Hardcode `'TH'` เป็นตัวเอก)
- **Severity**: `P1`
- **Category**: `Strict Neutrality / Anti-Protagonist`
- **Location**:
  - `src/ui.js:14-15, 40-41, 48-58, 63` (Initial `uiState` Boot Defaults)
  - `src/ui.js:1983` (`const pst = world.states[world.playerStateId] || live[0]`)
  - `src/ui.js:1530, 3475, 3494, 3544, 4640, 5182, 5775, 8344, 8543, 8547, 8572, 9114, 9926, 10413, 11213, 11698, 11939` (TH fallbacks ทั่ว UI)
  - `src/engine.js:5192-5198` (`world.trackedEntities`), `src/engine.js:6112` (`world.playerStateId = 'TH'`)
  - `index.html:165` (`<option value="ASEAN_TH">🇹🇭 เอเชียตะวันออกเฉียงใต้ & ไทย</option>`)
- **Evidence & Root Cause**:
  1. **`uiState` ตอน Boot (`src/ui.js:12-72`) ล็อกประเทศไทยเป็นจุดศูนย์กลางเกือบทุกช่อง**:
     - `currentEntityUri: 'state:TH'` (`L14`)
     - `entityHistoryStack: ['world:WORLD', 'state:TH']` (`L15`)
     - `dossierStateId: 'TH'` (`L40`), `dossierCityId: 'CITY_TH_BKK'` (`L41`)
     - `navHistory` (`L48-52`): เปิดมาก็ยัดประวัติปลอมไว้ 3 รายการ โดยมีไทย 2 รายการ (`TH: ราชอาณาจักรไทย`, `CITY_TH_BKK: กรุงเทพมหานคร`)
     - `selectedEditCityId: 'CITY_TH_BKK'` (`L54`), `selectedEditCampId: 'CAMP_TH_SARABURI'` (`L55`), `selectedEditStateId: 'TH'` (`L58`)
     - `debugInspectUri: 'state:TH'` (`L63`)
  2. **Watchlist เริ่มต้น (`src/engine.js:5192-5198`)**:
     ```js
     world.trackedEntities = [
       'state:TH', 'army:ARMY_TH_1', 'city:CITY_TH_BKK', 'carrier:CSG_US_FORD', 'ship:SHIP_TH_CHAKRI'
     ];
     ```
     4 ใน 5 รายการที่ถูกติดตามล่วงหน้าเป็นของประเทศไทย
  3. **`playerStateId` ที่ค้างจากยุคมีผู้เล่น**:
     - `src/engine.js:6112` ตั้ง `if (!world.playerStateId) world.playerStateId = 'TH';`
     - `src/ui.js:1983` ใน `renderWorldSystemsView()` ยังอ้าง `world.states[world.playerStateId]` เพื่อเลือกประเทศเริ่มต้นในแผง R&D
  4. **Map Region Dropdown (`index.html:165`)**: ตั้งชื่อและรหัสภูมิภาคเป็น `ASEAN_TH` (`🇹🇭 เอเชียตะวันออกเฉียงใต้ & ไทย`) เจาะจงยกไทยแยกออกมาจากภูมิภาคเอเชียตะวันออกเฉียงใต้
- **Domino Impact**:
  - ขัดกับเสาหลัก **100% Strict Neutrality (No Protagonist / No TH Bias)** โดยตรง ทำให้ผู้ใช้เปิดแอปมาก็ถูกบังคับโฟกัสที่ประเทศไทยในแทบทุกหน้าต่าง (Entity Page, Edit Center, Watchlist, R&D, Breadcrumb, Finance, Legislation, Shadow, Kin, Needs)
  - หากมีการลบ/รวมรัฐไทยในโหมด Sandbox Edit หรือ Scenario ที่ไม่มี `TH` ค่า Fallback เหล่านี้จะอ้างอิง Entity ที่ไม่มีอยู่จริง
- **Recommended Fix**:
  1. ตั้งค่าเริ่มต้นใน `uiState` ให้เป็นกลาง: `currentEntityUri: 'world:WORLD'`, `entityHistoryStack: ['world:WORLD']`, `navHistory: []`, `dossierStateId: null`, `dossierCityId: null`, `selectedEditStateId: null`, `selectedEditCityId: null`, `selectedEditCampId: null`, `debugInspectUri: 'world:WORLD'` (และเมื่อผู้ใช้เปิดแท็บที่ต้องมีรายการเลือก ให้เลือกจาก `Object.keys(world.states)[0]` หรือตัวแรกตามการเรียงอันดับโลกแทน `'TH'`)
  2. ล้าง `world.trackedEntities` เริ่มต้นเป็น `[]` (ให้ผู้สังเกตการณ์เลือกติดตามเอง) และลบ `world.playerStateId` ออกจากทั้ง Engine และ `src/ui.js:1983`
  3. เปลี่ยน `ASEAN_TH` ใน `index.html:165` และ `src/ui.js:418` เป็น `SE_ASIA` (`🌏 เอเชียตะวันออกเฉียงใต้`)

---

#### [W3-01-04] ผูก Event Listener ซ้ำซ้อน 21 เท่าใน `DOMContentLoaded` — คลิกตัวกรองพงศาวดาร 1 ครั้งเรนเดอร์ซ้ำ 21 รอบ
- **Severity**: `P1`
- **Category**: `Performance / Event Listener Leak`
- **Location**: `src/ui.js:12374-12386`
- **Evidence & Root Cause**:
  ```js
  ['entity', 'map', ... 'world'].forEach((tab) => { // 21 รอบ!
    document.querySelectorAll('[data-chron-cat]').forEach((b) => { // 45 ปุ่ม!
      b.addEventListener('click', () => {
        uiState.chronicleFilter = b.getAttribute('data-chron-cat');
        renderChronicleView();
      });
    });
    document.getElementById('inpChronicleSearch')?.addEventListener('input', (e) => {
      uiState.chronicleSearch = e.target.value;
      renderChronicleView();
    });
    document.getElementById(`nav_${tab}`)?.addEventListener('click', () => switchMainTab(tab));
  });
  ```
  การผูก Listener ของ `[data-chron-cat]` (45 ปุ่มใน `index.html:439-483`) และ `inpChronicleSearch` (`index.html:436`) ถูกวางผิดที่ไว้ **ข้างในลูป `forEach` 21 รอบ** ทำให้เกิด Listener ซ้ำซ้อนถึง `45 × 21 = 945` ตัวบนปุ่มหมวดหมู่ และ `21` ตัวบนช่องค้นหา
- **Domino Impact**:
  - ทุกครั้งที่ผู้ใช้คลิกกรองหมวดหมู่พงศาวดาร หรือพิมพ์แค่ 1 ตัวอักษรในช่องค้นหา `inpChronicleSearch` ฟังก์ชัน `renderChronicleView()` จะถูกเรียกซ้ำ **21 ครั้งติดกันแบบ Synchronous** ทำให้หน้าพงศาวดารกระตุก/ค้างอย่างรุนแรงโดยเฉพาะบนมือถือเมื่อประวัติศาสตร์โลกยาวขึ้น
- **Recommended Fix**:
  - ย้ายการผูก Listener ของ `[data-chron-cat]` และ `inpChronicleSearch` ออกมานอกลูป `forEach((tab) => ...)` ให้รันเพียง 1 ครั้งตอน Boot

---

#### [W3-01-05] `startSimulationLoop()` ขาดการอัปเดตสด 4 แท็บหลัก + มี Dead Branch ซ้ำ + เสี่ยง UI Freeze ที่ความเร็ว 15x และปุ่ม `+1Y`
- **Severity**: `P1`
- **Category**: `Game Loop & Time Controls`
- **Location**: `src/ui.js:260-312`, `src/ui.js:327-333`
- **Evidence & Root Cause**:
  1. **Missing Live-Update Tabs**: ใน `startSimulationLoop()` (`src/ui.js:269-309`) มี `else if` รองรับการอัปเดตสดระหว่าง Play แค่ 18 แท็บ โดย **ขาด 4 แท็บที่ข้อมูลเปลี่ยนตลอดเวลา**: `'military'`, `'wars'`, `'alliances'`, `'finance'` (เทียบกับ `renderAll()` ที่ `src/ui.js:12228-12235` ซึ่งมีครบ)
  2. **Dead Duplicate Branch**: บรรทัด `src/ui.js:269-272` เขียนเงื่อนไขซ้ำกัน:
     ```js
     if (uiState.mainTab === 'entity') {
       renderDedicatedEntityPage();
     } else if (uiState.mainTab === 'entity') {
       renderDedicatedEntityPage();
     ```
  3. **Unthrottled `setInterval` Stacking / UI Freeze**: บรรทัด `src/ui.js:263-265` ใช้ `setInterval(..., 40)` ที่ความเร็ว `15x` โดยไม่มี Re-entrancy Guard และใช้ `setInterval` แทน `setTimeout` chaining หาก 1 tick (เช่น วันสิ้นเดือน/สิ้นปี + `renderTacticalMap()` / `renderDedicatedEntityPage()`) ใช้เวลาเกิน 40ms เบราว์เซอร์จะยิงรอบถัดไปต่อคิวทันทีจน Main Thread ตัน กดปุ่ม Pause ไม่ติด
  4. **Blocking `+1Y` Loop**: `advanceDays(365)` (`src/ui.js:327-333`) รัน `Engine.stepDay(world)` 365 รอบแบบ Synchronous ในเฟรมเดียวโดยไม่พักให้เบราว์เซอร์วาด UI (จากการวัดจริงบน Node ใช้เวลาหลายวินาที และบนมือถือจะเกิดอาการหน้าจอค้าง / Browser "Page Unresponsive")
- **Domino Impact**:
  - ผู้สังเกตการณ์ที่เปิดดูหน้าสงคราม (`wars`), กองทัพ (`military`), พันธมิตร (`alliances`), หรือการเงิน (`finance`) ขณะกด Play จะเห็นข้อมูล**หยุดนิ่งไม่ขยับ** แม้เวลาด้านบนจะเดินไปเรื่อยๆ
  - เมื่อเร่งความเร็ว 15x หรือกด `+1Y` บนมือถือ แอปจะค้างและกดหยุดเวลาไม่ได้
- **Recommended Fix**:
  1. ให้ `startSimulationLoop()` เรียกใช้ตัว Dispatcher กลาง (หรือเพิ่ม `'military'`, `'wars'`, `'alliances'`, `'finance'` และลบ `else if ('entity')` ที่ซ้ำออก) พร้อม Throttle การเรนเดอร์ DOM หนักๆ (เช่น เรนเดอร์ไม่เกิน 10–15 FPS ที่ความเร็ว 15x)
  2. เปลี่ยนจาก `setInterval` เป็น Recursive `setTimeout` ที่มี `tickInFlight` guard เพื่อรับประกันว่าไม่เกิดการซ้อนคิว
  3. ปรับ `advanceDays(n)` ให้รันเป็น Chunk แบบ Async (เช่น ทีละ 15–30 วันผ่าน `requestAnimationFrame` / `setTimeout(0)`) พร้อมแสดงสถานะกำลังประมวลผลและปุ่มยกเลิก

---

#### [W3-01-06] `btnLoadWorldSlot` ไม่ซิงค์ Loop/Map Cache/UI State หลังโหลด และเขียนทับ `world` ก่อน Validate
- **Severity**: `P1`
- **Category**: `Save/Load State Integrity`
- **Location**: `src/ui.js:12422-12436`
- **Evidence & Root Cause**:
  ```js
  world = JSON.parse(raw);
  Engine.migrateWorld(world);
  renderAll();
  ```
  1. **No Simulation Loop Resync**: ไม่มีการเรียก `startSimulationLoop()` หลังโหลด หากผู้ใช้กำลังกด Play (15x) อยู่แล้วโหลดเซฟที่ `world.paused === true` หรือความเร็วต่างกัน `simInterval` เดิมจะยังคงค้างอยู่หรือความเร็วไม่ตรงกับเซฟ
  2. **Stale Map Cache**: ไม่มีการรีเซ็ต `MS.baseKey = ''` ทำให้ Canvas แผนที่โลกอาจยังวาดเส้นพรมแดน/สีดินแดนของโลกเก่าค้างอยู่จนกว่าผู้ใช้จะซูมหรือเลื่อนแผนที่
  3. **Stale `uiState` Entity References**: `uiState.currentEntityUri`, `dossierStateId`, `dossierCityId`, `selectedEdit*`, `entityHistoryStack`, `navHistory` ยังชี้ไปยัง ID จากโลกเก่า (เช่น รัฐเกิดใหม่ `ST_*` หรือ NPC ที่ไม่มีในเซฟที่โหลด)
  4. **Mutating `world` Before Validation**: กำหนด `world = JSON.parse(raw)` ทันทีโดยไม่ตรวจว่า `parsed && typeof parsed === 'object' && parsed.states && parsed.cities` หากไฟล์เสียแต่เป็น JSON ที่ถูกต้อง (เช่น `{}`) `Engine.migrateWorld({})` จะ return กลับไปโดยไม่ throw (`src/engine.js:7843`) แล้ว `renderAll()` จะพังด้วย `TypeError` โดยที่ตัวแปร `world` เดิมถูกทำลายไปแล้ว
- **Domino Impact**:
  - โหลดเซฟแล้วแผนที่แสดงพรมแดนผิดเพี้ยน เวลาวิ่งผิดความเร็ว หน้า Entity Page พังเพราะหา ID เก่าไม่เจอ หรือทำลายเซสชันปัจจุบันทิ้งทันทีหากโหลดไฟล์ JSON ผิดโครงสร้าง
- **Recommended Fix**:
  - Parse และ Validate ลงตัวแปรชั่วคราว `const nextWorld = JSON.parse(raw);` ตรวจโครงสร้าง (`nextWorld.states`, `nextWorld.cities`, `nextWorld.npcs`) ก่อนเรียก `Engine.migrateWorld(nextWorld)` จากนั้นจึงแทนที่ `world = nextWorld`, รีเซ็ต `MS.baseKey = ''`, ตรวจสอบ/รีเซ็ต `uiState` ที่อ้างอิง ID ไม่มีอยู่จริง, เรียก `startSimulationLoop()`, แล้วค่อยเรียก `renderAll()`

---

#### [W3-01-07] โค้ดค้างอ้างอิง DOM ID `btnToggleAiTop` ที่ถูกลบไปแล้ว + `handleAct('toggleAI')` เป็น Dead Code
- **Severity**: `P1`
- **Category**: `Broken DOM Reference / Observer Mode Cleanup`
- **Location**:
  - `src/ui.js:1955-1960` (`renderControlStrips`)
  - `src/ui.js:1962-1970` (`handleAct`)
  - `src/ui.js:12303` (`DOMContentLoaded`)
- **Evidence & Root Cause**:
  - ใน `index.html` ไม่มี Element `id="btnToggleAiTop"` แล้ว (ถูกถอดออกตามแนวทาง 100% Pure Observer)
  - แต่ `src/ui.js:12303` ยังผูก `document.getElementById('btnToggleAiTop')?.addEventListener('click', () => handleAct('toggleAI'));`
  - `src/ui.js:1955-1959` ยัง query `document.getElementById('btnToggleAiTop')` ทุกครั้งที่ `renderControlStrips()` ทำงาน (ทุก `renderAll()`!) และยังมีข้อความ `'🤖 AI: ปิด'` หลงเหลืออยู่
  - `handleAct(act)` (`src/ui.js:1962-1970`) ไม่มี branch สำหรับ `'toggleAI'` แล้ว มีเพียง `if (act === 'openWorld')`
- **Domino Impact**:
  - เป็น Dead DOM Lookup ที่รันซ้ำทุกครั้งที่เรนเดอร์ และสร้างความสับสนในการดูแลรักษาว่า AI Sandbox ยังเปิด/ปิดได้หรือไม่ ทั้งที่แนวทางออกแบบบังคับ AI 100% ตลอดเวลา
- **Recommended Fix**:
  - ลบการอ้างอิง `btnToggleAiTop` ทั้งหมดใน `src/ui.js:1955-1959` และ `src/ui.js:12303`

---

### P2 — Medium

---

#### [W3-01-08] Mobile Bottom Nav ใช้ `grid-cols-9` ล้น/เบียดทับกันบนจอมือถือ 360px + `toastBanner` ซ้อนทับ Bottom Nav
- **Severity**: `P2`
- **Category**: `Mobile / Responsive CSS`
- **Location**:
  - `index.html:139` (`toastBanner`)
  - `index.html:551-581` (`compactBottomNav`)
- **Evidence & Root Cause**:
  1. `index.html:552`: `<div class="max-w-[1600px] mx-auto grid grid-cols-9 gap-1 items-center">` บีบปุ่ม 9 ปุ่มให้อยู่ในแถวเดียว โดยทุกปุ่มมี `whitespace-nowrap` และป้ายชื่อภาษาไทยยาว เช่น `โลก/แผนที่`, `พงศาวดาร`, `Edit Hub` บนหน้าจอมือถือความกว้าง 360px–390px แต่ละช่องจะได้พื้นที่เพียง **~36px** ทำให้ข้อความล้นชนกันหรือหลุดขอบจอ
  2. `index.html:139`: `toastBanner` ใช้ `fixed bottom-4 right-4 z-50` (`bottom: 16px`) ขณะที่ `compactBottomNav` อยู่ที่ `fixed bottom-0 z-40` (สูง ~48–54px) ทำให้ Toast ขึ้นมาบังปุ่ม Bottom Nav ด้านขวาล่าง (`Edit Hub`, `อื่น ๆ`) โดยตรง
- **Domino Impact**:
  - ประสบการณ์ใช้งานบนมือถือ/Android (ซึ่งระบุไว้ในคอมเมนต์ว่าเป็น Priority) แย่ลง ปุ่มนำทางอ่านไม่ออก/กดพลาดง่าย และ Toast บังปุ่มควบคุม
- **Recommended Fix**:
  1. ลดจำนวนคอลัมน์ใน `compactBottomNav` บนมือถือเหลือ 5–6 ปุ่มหลัก (`grid-cols-5` หรือ `flex overflow-x-auto`) แล้วย้ายปุ่มรองเข้า `bottomNavMoreDrawer`
  2. ขยับ `toastBanner` เป็น `bottom-16 right-3` (เหนือ Bottom Nav)

---

#### [W3-01-09] `selMapRegionFilter` ใน HTML ไม่ตรงกับ `uiState` ตอน Boot + Dropdown เมนูบน/ล่างไม่มีระบบคลิกนอกกรอบเพื่อปิด
- **Severity**: `P2`
- **Category**: `App Shell / UI State Desync`
- **Location**:
  - `index.html:86, 162-165, 533`
  - `src/ui.js:37, 12365-12372`
- **Evidence & Root Cause**:
  1. ใน `index.html:162-164` `<select id="selMapRegionFilter">` วาง `<option value="ASIA">🌏 เอเชีย-แปซิฟิก</option>` ไว้เป็นตัวเลือกแรกโดยไม่มี `selected` ที่ `ALL` แต่ใน `src/ui.js:37` กำหนด `mapRegionFilter: 'ALL'` ทำให้ตอนเปิดแอป Dropdown แสดงว่าเลือก "เอเชีย-แปซิฟิก" ทั้งที่แผนที่และ `uiState` อยู่ที่ "ทั้งโลก" (และหากผู้ใช้ต้องการเลือกเอเชีย-แปซิฟิกจริง จะกดเลือกซ้ำไม่ติด `change` event!)
  2. `topSysDropdown` (`index.html:86`, `src/ui.js:12369-12372`) และ `bottomNavMoreDrawer` (`index.html:533`, `src/ui.js:12365-12368`) มีเฉพาะ `toggle('hidden')` บนปุ่มเปิด แต่**ไม่มี Document Outside-Click Listener** (ต่างจาก `universalSearchResultsBox` ที่ `src/ui.js:12350-12354`)
- **Domino Impact**:
  - Dropdown ภูมิภาคหลอกตาและกดเลือก `ASIA` ครั้งแรกไม่ได้; เมนู Save และเมนู More ค้างลอยบังหน้าจอจนกว่าจะกลับไปกดปุ่มเดิมซ้ำ
- **Recommended Fix**:
  1. ย้าย `<option value="ALL" selected>🌍 ทั้งโลก</option>` ขึ้นเป็นตัวเลือกแรกใน `selMapRegionFilter` และ sync ค่า `sel.value = uiState.mapRegionFilter` ตอน Boot
  2. เพิ่ม Document Click Listener เพื่อปิด `topSysDropdown` และ `bottomNavMoreDrawer` เมื่อคลิกนอกพื้นที่ (และให้การเปิดเมนูหนึ่งปิดอีกเมนูหนึ่งด้วย)

---

#### [W3-01-10] `tools/build_index.js` เขียนทับ `index.html` แบบ In-Place โดยไม่มี Marker/Template และไม่ป้องกัน `</script>`
- **Severity**: `P2`
- **Category**: `Build Pipeline`
- **Location**: `tools/build_index.js:1-14`
- **Evidence & Root Cause**:
  ```js
  let html = fs.readFileSync('index.html', 'utf8');
  let i = 0;
  html = html.replace(/<script>([\s\S]*?)<\/script>/g, (m) => {
    if (i >= files.length) return m;
    const body = fs.readFileSync(files[i++], 'utf8');
    return '<script>\n' + body + '\n  </script>';
  });
  ```
  1. ใช้ `index.html` เป็นทั้ง Input และ Output (Self-mutating build) ไม่มีไฟล์ต้นแบบ `src/index.template.html` และจับคู่ด้วย `<script>...</script>` เปล่าๆ โดยไม่มี Anchor Comment/ID หากมีการเพิ่ม Inline `<script>` อื่น (เช่น config เล็กๆ ใน `<head>`) ลำดับการแทนที่จะเพี้ยนทันทีและเขียนทับสคริปต์ผิดบล็อก
  2. ไม่มีระบบตรวจสอบหรือ Escape สตริง `</script>` ภายในไฟล์ JS ต้นฉบับ หากในอนาคตมีข้อความใน `engine.js` หรือ `ui.js` ที่มี `</script>` จะตัดแท็ก HTML ขาดกลางคันและทำให้การรัน `build_index.js` ครั้งถัดไปพังถาวร (ตรวจสอบสถานะปัจจุบัน: ยังไม่พบ `</script>` ใน 3 ไฟล์ และ `index.html` ตรงกับ `src/*` แบบ exact match ในรอบนี้)
- **Domino Impact**:
  - ความเสี่ยงสูงที่ Build Pipeline จะทำลาย `index.html` เงียบๆ เมื่อมีการแก้ไขโครงสร้าง HTML หรือเพิ่มข้อความในโค้ด
- **Recommended Fix**:
  - แยก HTML Shell ออกเป็น `src/index.template.html` พร้อม Placeholder ชัดเจน (เช่น `<!-- BUILD:ENGINE -->`, `<!-- BUILD:GEO -->`, `<!-- BUILD:UI -->`), ตรวจห้ามมี `</script>` ในซอร์สก่อนประกอบ, และรองรับการแทนที่ Version String อัตโนมัติจาก `Engine.VERSION`

---

#### [W3-01-11] `index.html` พึ่งพา External CDN (`cdn.tailwindcss.com` และ Google Fonts) ทำให้เปิดแบบ Offline ไม่ได้
- **Severity**: `P2`
- **Category**: `App Shell / Offline Portability`
- **Location**: `index.html:7-10`
- **Evidence & Root Cause**:
  - แม้โปรเจกต์จะตั้งใจรวมโค้ดทั้งหมดเป็น Standalone Single-File HTML ขนาดเกือบ 5 MB (`index.html`) แต่บรรทัด `7` โหลด `<script src="https://cdn.tailwindcss.com/3.4.17"></script>` (Play CDN ที่คอมไพล์ CSS ในเบราว์เซอร์แบบ Runtime) และบรรทัด `8-10` โหลด Google Fonts จากอินเทอร์เน็ต
- **Domino Impact**:
  - หากผู้ใช้เปิดไฟล์ `index.html` แบบ Offline หรือในสภาพแวดล้อมที่บล็อก CDN หน้าตาทั้งแอปจะพังทันที (ไม่มี Layout, ไม่มี Dark Theme, ทุก Section แสดงซ้อนกันหมดเพราะคลาส `hidden` ของ Tailwind ไม่ทำงาน!)
  - นอกจากนี้ Play CDN ยังเพิ่มภาระ CPU ตอนเปิดหน้าเว็บทุกครั้งและไม่เหมาะกับ Production
- **Recommended Fix**:
  - Pre-compile Tailwind CSS เป็นไฟล์ CSS จริงแล้ว Inline เข้าใน `<style>` ของ `index.html` ในขั้นตอน `build_index.js` (หรืออย่างน้อยเพิ่ม Fallback CSS พื้นฐานสำหรับ `.hidden`, layout, และสีพื้นหลังใน `<style>`)

---

#### [W3-01-12] `renderTopBar()` เขียนทับคลาส CSS ของปุ่ม Play/Speed ทำลายดีไซน์ Ultra-Slim บนมือถือ
- **Severity**: `P2`
- **Category**: `Time Controls / Responsive UI`
- **Location**:
  - `index.html:64-68`
  - `src/ui.js:356-373`
- **Evidence & Root Cause**:
  - ใน `index.html:64-68` ออกแบบปุ่มเวลาให้เล็กกะทัดรัดสำหรับมือถือ (`px-2 py-0.5 text-[11px]` สำหรับ Play และ `px-1.5 py-0.5 text-[11px]` สำหรับ 1x–15x)
  - แต่ทันทีที่ Boot เสร็จ `renderTopBar()` (`src/ui.js:360-372`) เขียนทับ `className` ทั้งหมดเป็น `px-3 py-1.5 rounded-lg text-xs` และ `px-2.5 py-1 text-xs` ทำให้ขนาดปุ่มพองใหญ่ขึ้นและไม่สมดุลกับปุ่ม `+30D` / `+1Y` ที่ยังคงขนาด `px-1.5 py-0.5 text-[11px]`
- **Domino Impact**:
  - แถบ Header ด้านบนที่ปักหมุด `sticky top-0` กินพื้นที่แนวตั้งบนมือถือมากขึ้นและจัดแนวความสูงปุ่มใน Time Bar ไม่เท่ากัน
- **Recommended Fix**:
  - ปรับ `className` ใน `renderTopBar()` ให้ตรงกับคลาส Ultra-Slim ใน `index.html` หรือสลับเฉพาะคลาสสี (`bg-*`, `text-*`, `font-*`) แทนการเขียนทับ `className` ทั้งชุด

---

#### [W3-01-13] ไม่มี Global Keyboard Shortcuts สำหรับการควบคุมเวลาและการปิดหน้าต่าง/เมนู
- **Severity**: `P2`
- **Category**: `UX / Keyboard Accessibility`
- **Location**: `src/ui.js:1773`, `src/ui.js:12286-12444`
- **Evidence & Root Cause**:
  - จากการค้นหา `keydown|keyup|keypress` ทั้งไฟล์ `src/ui.js` พบเพียงจุดเดียวคือ `inpMapSearch` (`src/ui.js:1773`) สำหรับกด Enter ค้นหาบนแผนที่
  - ไม่มี Global Shortcut สำหรับ `Space` (Play/Pause), `1`/`2`/`3`/`4` (ปรับความเร็ว 1x/2x/5x/15x), หรือ `Escape` (ปิด Modal, Dropdown, Fullscreen Map)
- **Domino Impact**:
  - ผู้ใช้บน Desktop ต้องเลื่อนเมาส์ขึ้นไปกดปุ่มเล็กๆ ที่มุมบนซ้ายทุกครั้งที่ต้องการหยุดเวลาเพื่ออ่านเหตุการณ์หรือปรับความเร็ว
- **Recommended Fix**:
  - เพิ่ม `window.addEventListener('keydown', ...)` ที่ข้ามการทำงานเมื่อโฟกัสอยู่ใน `<input>`, `<textarea>`, `<select>` เพื่อรองรับ `Space` (Play/Pause), `1–4` (Speed), และ `Escape` (ปิด Dropdown/Modal/Fullscreen)

---

### P3 — Low

---

#### [W3-01-14] เลขเวอร์ชันและคีย์ Save ไม่สอดคล้องกันทั่ว App Shell (Drift ระหว่าง `v1.17.16`, `v1.17.17`, `v1.18.0`, `v2.3.0` กับ Engine จริง `v2.7.1`)
- **Severity**: `P3`
- **Category**: `Version Consistency / Metadata`
- **Location**:
  - `index.html:6` (`<title>World 2026 v2.3.0 ...`)
  - `index.html:54` (`WORLD 2026 v2.3.0`)
  - `index.html:490, 501, 515` (`v1.17.16 vs v1.5.0`)
  - `src/ui.js:2` (`v1.18.0`)
  - `src/ui.js:12410, 12424` (`WORLD2026_V1_17_17_SAVE`)
  - `src/ui.js:12416` (`World2026_v1_18_0_Save_${world.dateString}.json`)
- **Evidence & Root Cause**:
  - `Engine.VERSION` ปัจจุบันคือ `2.7.1` แต่ข้อความเวอร์ชันใน HTML และชื่อไฟล์ Save ถูก Hardcode ทิ้งไว้ตั้งแต่เวอร์ชันเก่าหลายรุ่น
- **Domino Impact**:
  - ทำให้ผู้ใช้และทีม QA สับสนว่ากำลังรันบิลด์เวอร์ชันไหนอยู่ และชื่อไฟล์ Save ที่ดาวน์โหลดออกมาแสดงเวอร์ชันผิด (`v1_18_0`)
- **Recommended Fix**:
  - ใช้ `Engine.VERSION` แบบไดนามิกสำหรับชื่อไฟล์ Save (`World2026_v${Engine.VERSION}_Save_...`) และอัปเดต `<title>` / `<h1>` ให้เป็น `v2.7.1` (หรือให้ `build_index.js` แทนที่อัตโนมัติ)

---

#### [W3-01-15] ปุ่ม `nav_needs`, `nav_founders`, `nav_nextgen` มีสไตล์ CSS เริ่มต้นไม่เข้าพวกกับอีก 21 ปุ่มใน Desktop Nav Strip
- **Severity**: `P3`
- **Category**: `UI Shell Consistency`
- **Location**:
  - `index.html:107-130`
  - `src/ui.js:383-388`
- **Evidence & Root Cause**:
  - ปุ่ม `nav_needs`, `nav_founders`, `nav_nextgen` (`index.html:121-123`) ถูกเพิ่มเข้ามาด้วยคลาส `dock-btn px-2.5 py-1.5 rounded-lg text-xs font-semibold ... border` ซึ่งสูงและใหญ่กว่าอีก 21 ปุ่ม (`px-2.5 py-1 rounded text-[11px]`) แถมคลาส `dock-btn` ไม่มีนิยามใน `<style>` และเมื่อเรียก `switchMainTab()` (`src/ui.js:384-387`) ก็จะถูกเขียนทับเป็นคลาสมาตรฐานทั้งหมดอยู่ดี
- **Domino Impact**:
  - แถบนำทางด้านบนตอนเปิดแอปครั้งแรกดูไม่สม่ำเสมอ (Visual Jitter)
- **Recommended Fix**:
  - ปรับคลาสเริ่มต้นของ `nav_needs`, `nav_founders`, `nav_nextgen` ให้ตรงกับปุ่มอื่นในแถบเดียวกัน

---

#### [W3-01-16] ค่าเริ่มต้นแบบ Hardcode ใน `topSysDropdown` และรูปแบบวงเล็บ `topTickDisplay` ไม่ตรงกับ `renderTopBar()`
- **Severity**: `P3`
- **Category**: `UI Shell Polish`
- **Location**:
  - `index.html:59, 94-97`
  - `src/ui.js:348`
- **Evidence & Root Cause**:
  - `index.html:94-95` ใส่ตัวเลข Hardcode `155` (NPCs) และ `6` (CSG) ซึ่งล้าสมัย (โลก v2.7.1 มี NPC มากกว่านั้นมาก)
  - `index.html:59` แสดง `(Day 0)` แต่ `src/ui.js:348` เขียนทับเป็น `` `Day ${world.tick}` `` (วงเล็บหายไปทันทีหลัง Boot)
- **Domino Impact**:
  - เกิดการกระพริบเปลี่ยนรูปแบบข้อความตอนโหลดหน้าเว็บและแสดงตัวเลขผิดพลาดหาก JS โหลดไม่สำเร็จ
- **Recommended Fix**:
  - ใช้ `-` เป็นค่า Placeholder ใน HTML (`topNpcCount`, `topCsgCount`) และปรับ `topTickDisplay` ให้ใช้รูปแบบเดียวกันทั้งใน HTML และ `renderTopBar()`
