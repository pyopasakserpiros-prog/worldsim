# รายงานการตรวจสอบเชิงลึก Pass-2 (Forensic Re-Audit) — Auditor R2W3-01
## ขอบเขต: App Shell, Time Controls, Save/Load UI, Build Pipeline & UI Neutrality

- **โปรเจกต์:** World 2026 v2.7.1 (`/working_dir/c_e0709140ac013b10/world2026_dev/`)
- **วันที่ตรวจสอบ:** 2026-12-10
- **ผู้ตรวจสอบ:** Auditor R2W3-01 (Read-Only Pass-2 Deep Forensic Re-Audit)
- **รายงานฐานที่ตรวจเทียบเพื่อหลีกเลี่ยงการซ้ำซ้อน:** `wave3_ui_observer_edit_localization/W3_01_app_shell_saveload_build.md` (W3-01-01 ถึง W3-01-16)
- **ไฟล์ที่ตรวจสอบ:**
  - `index.html` (โครงสร้าง HTML Shell บรรทัด 1–585 และตรวจเทียบ Parity ระดับไบต์กับ `<script>` ทั้ง 3 บล็อก)
  - `src/ui.js` (App Shell, `uiState`, Time Controls, Navigation, Map Boot/FX Loop, Benchmark UI, R&D World View, Save/Load, Universal Search, `renderAll`, `DOMContentLoaded`)
  - `src/engine.js` (ตรวจการรันจริงผ่าน Node.js sandbox: `createInitialWorld`, `stepDay`, `migrateWorld`, `runBenchmarkSuite`)
  - `src/geo_data.js` (ตรวจ Parity และ Global Namespace `window.W26_GEO`)
  - `tools/build_index.js` และโครงสร้างรากโปรเจกต์ (`package.json`, `tests/test_and_benchmark.js`)

## ผลการตรวจเทียบ Bundle Parity & โครงสร้างพื้นฐาน (Verified Pass-2 Baseline)

จากการรันสคริปต์ Node.js ตรวจสอบไฟล์ต้นฉบับกับ `index.html` แบบอ่านอย่างเดียว:
1. **Source-to-Bundle Parity:** ตรงกัน **100% (Exact Match)** ทั้ง 3 บล็อก `<script>` แบบ Inline ใน `index.html`:
   - `src/engine.js` (`2,695,878` chars) == `index.html` `<script>` บล็อกที่ 1 (เริ่มบรรทัด `583`, `exactMatch = true`)
   - `src/geo_data.js` (`602,774` chars) == `index.html` `<script>` บล็อกที่ 2 (เริ่มบรรทัด `42150`, `exactMatch = true`)
   - `src/ui.js` (`796,463` chars) == `index.html` `<script>` บล็อกที่ 3 (เริ่มบรรทัด `42155`, `exactMatch = true`)
   - ไม่พบ Inline `<script>` แปลกปลอมหรือ Duplicate HTML `id` ใน `index.html` (`Duplicate IDs = []`)
2. **Global Scope Audit:** `src/engine.js` ผูก `World2026Engine` บน `window`/sandbox, `src/geo_data.js` ผูก `window.W26_GEO`, และ `src/ui.js` ห่อด้วย IIFE `(function () { 'use strict'; ... })()` แต่เปิดเผย `window.W26_DEBUG` ไว้บน Global Scope
3. **ข้อค้นพบใหม่ในรอบ Pass-2:** พบข้อบกพร่องเชิงลึกใหม่ทั้งหมด **12 รายการ** (`R2W3-01-01` ถึง `R2W3-01-12`) ที่**ไม่ซ้ำซ้อน**กับรายงาน W3-01 เดิม

## สรุปภาพรวมข้อค้นพบใหม่ (Pass-2 Executive Summary)

| ระดับความรุนแรง | จำนวน | รหัสข้อค้นพบใหม่ |
| :--- | :---: | :--- |
| **P0 (Critical / Blocker)** | **1** | `R2W3-01-01` |
| **P1 (High)** | **5** | `R2W3-01-02`, `R2W3-01-03`, `R2W3-01-04`, `R2W3-01-05`, `R2W3-01-06` |
| **P2 (Medium)** | **4** | `R2W3-01-07`, `R2W3-01-08`, `R2W3-01-09`, `R2W3-01-10` |
| **P3 (Low)** | **2** | `R2W3-01-11`, `R2W3-01-12` |
| **รวมข้อค้นพบใหม่** | **12** | `R2W3-01-01` – `R2W3-01-12` |

## รายละเอียดข้อค้นพบใหม่ (Detailed Pass-2 Findings)

### `R2W3-01-01` — คลิกแท็บ `📊 Benchmark` แช่แข็งเบราว์เซอร์ 39.3 วินาทีแบบ Synchronous ทันที (และปุ่มทดสอบ 5 ปีค้างเกิน 100 วินาที)
- **ระดับความรุนแรง:** P0
- **หมวดหมู่:** App Shell / Main-Thread Freeze (UX Blocker)
- **ตำแหน่ง:**
  - `src/ui.js:5628-5638` (`renderBenchmarkView`, `populateBenchmarkRows`)
  - `src/ui.js:12274-12275` (`renderAll`)
  - `src/ui.js:12438-12441` (`btnRunFullBenchmarkUI`)
  - `index.html:130, 504, 547`
- **หลักฐานและสาเหตุเชิงลึก:**
  1. เมื่อผู้ใช้เพียงแค่คลิกเปิดแท็บ `📊 Benchmark` (`nav_benchmark` หรือ `data-bottom-nav="benchmark"`) ระบบจะเรียก `switchMainTab('benchmark')` → `renderAll()` → `renderBenchmarkView()`:
     ```js
     function renderBenchmarkView() {
       const tbody = document.getElementById('benchmarkTableBody');
       if (!tbody || tbody.children.length > 0) return;
       populateBenchmarkRows([30, 90, 180, 360]);
     }
     ```
     ฟังก์ชัน `populateBenchmarkRows()` เรียก `Engine.runBenchmarkSuite([30, 90, 180, 360])` **แบบ Synchronous บน Main Thread ทันที** โดยสร้างโลกใหม่ 4 ครั้ง + จำลองเวลา `30 + 90 + 180 + 360 = 660 วัน` + เรียก `serializeWorldForSave` 4 ครั้ง (ขนาด 14.1–16.7 MB ต่อครั้ง)
  2. **ผลการวัดจริงด้วย Node.js (V8):**
     - `Engine.runBenchmarkSuite([30, 90, 180, 360])` บล็อก Main Thread ยาวนานถึง **`39,298.1 ms` (~39.3 วินาที)**!
     - รายละเอียดแต่ละแถวจากการวัดจริง: `30 วัน = 876.3 ms (14,165.85 KB)`, `90 วัน = 2,630.4 ms (14,569.38 KB)`, `180 วัน = 6,471.82 ms (15,376.45 KB)`, `360 วัน = 8,775.94 ms (16,767.6 KB)` (ส่วนต่างอีก ~20.5 วินาทีคือค่าสร้างโลก 4 รอบและ JSON serialization)
  3. ปุ่ม `btnRunFullBenchmarkUI` (`src/ui.js:12438-12441`) รัน `populateBenchmarkRows([30, 90, 180, 360, 1825])` รวม **2,485 วัน** แบบ Synchronous รวดเดียวโดยไม่มี Web Worker, ไม่มี Async Chunking, ไม่มีสถานะ Loading และไม่มีปุ่ม Lock กันกดซ้ำ ทำให้เบราว์เซอร์ค้างเกิน 100 วินาทีและขึ้นแจ้งเตือน *"Page Unresponsive / Kill Page"* บนทั้ง Desktop และ Mobile
- **ผลกระทบแบบโดมิโน:**
  - ผู้ใช้ที่เผลอคลิกแท็บ `📊 Benchmark` เพียงครั้งเดียวจะพบว่าแอปค้างสนิทเกือบ 40 วินาที (บนมือถืออาจเกิน 1–2 นาทีจนเบราว์เซอร์สั่งปิดแท็บและข้อมูลโลกที่เล่นค้างอยู่สูญหายทั้งหมด)
- **แนวทางแก้ไข:**
  1. **ห้าม Auto-Run Benchmark** ใน `renderBenchmarkView()` — ให้แสดงหน้าว่างพร้อมปุ่มให้ผู้ใช้กดเริ่มทดสอบเองเท่านั้น
  2. ย้าย `Engine.runBenchmarkSuite()` ไปรันใน Web Worker หรือแบ่งรันแบบ Async Chunked (`setTimeout(0)` / `requestAnimationFrame`) ทีละ Horizon พร้อมแสดง Progress Bar, ปุ่ม Cancel และล็อกปุ่มระหว่างทำงาน

### `R2W3-01-02` — `switchMainTab()` ทำลายคลาส CSS ของปุ่มใน `#bottomNavMoreDrawer` ทั้ง 13 ปุ่มทันทีที่เปลี่ยนแท็บครั้งแรก
- **ระดับความรุนแรง:** P1
- **หมวดหมู่:** App Shell / Mobile Navigation Layout Corruption
- **ตำแหน่ง:**
  - `src/ui.js:390-396` (`switchMainTab`)
  - `index.html:533-581` (`#bottomNavMoreDrawer` และ `#compactBottomNav`)
- **หลักฐานและสาเหตุเชิงลึก:**
  1. ใน `index.html` ทั้งปุ่มในแถบล่าง `#compactBottomNav` (`L553-576`, 8 ปุ่ม) และปุ่มรายการแนวตั้งในลิ้นชัก `#bottomNavMoreDrawer` (`L535-547`, 13 ปุ่ม) ต่างใช้แอตทริบิวต์ `data-bottom-nav="..."` เหมือนกัน แต่มีดีไซน์ต่างกันสิ้นเชิง:
     - ปุ่มใน `#bottomNavMoreDrawer` ถูกออกแบบเป็นแถบกว้างเต็มความกว้าง ชิดซ้าย และแยกสีตามหมวด: `class="w-full text-left px-3 py-2 rounded-lg bg-slate-950 hover:bg-slate-800 text-rose-400 font-bold flex items-center gap-2"`
  2. แต่ใน `switchMainTab()` (`src/ui.js:390-396`):
     ```js
     document.querySelectorAll('[data-bottom-nav]').forEach((b) => {
       const bt = b.getAttribute('data-bottom-nav');
       const active = bt === tab;
       b.className = active
         ? 'flex flex-col items-center justify-center py-1 px-2 rounded-lg bg-sky-600/30 text-sky-300 border border-sky-500/50 font-bold text-[10px] sm:text-xs whitespace-nowrap transition'
         : 'flex flex-col items-center justify-center py-1 px-2 rounded-lg hover:bg-slate-800 text-slate-300 text-[10px] sm:text-xs whitespace-nowrap transition';
     });
     ```
     โค้ดเลือก `[data-bottom-nav]` **ทั่วทั้ง `document`** แล้วเขียนทับ `b.className` ของปุ่มใน `#bottomNavMoreDrawer` ทั้ง 13 ปุ่มทิ้งทั้งหมด
- **ผลกระทบแบบโดมิโน:**
  - ทันทีที่ผู้ใช้เปลี่ยนแท็บใดก็ได้เพียง 1 ครั้ง เมื่อเปิดเมนู `⋯ อื่น ๆ` ขึ้นมาใหม่ ปุ่มทั้ง 13 ปุ่มจะเสียความกว้าง `w-full`, เสียสีประจำหมวด, เสียการจัดชิดซ้าย และถูกเปลี่ยนเป็น `flex-col items-center whitespace-nowrap` จนข้อความยาวๆ (เช่น `🔥 หน้าต่างสงคราม & สมรภูมิ + ผบ.ผสม`) ล้นขอบกล่อง `w-72` และกดยากบนมือถือ
- **แนวทางแก้ไข:**
  - แยก Selector ใน `switchMainTab()` เป็น `#compactBottomNav [data-bottom-nav]` สำหรับแถบล่าง และ `#bottomNavMoreDrawer [data-bottom-nav]` สำหรับ Drawer (โดยสลับเฉพาะคลาส Active Highlight เช่น `ring-1 ring-sky-500 bg-sky-600/20` แทนการทับ `className` ทั้งชุด)

### `R2W3-01-03` — Save Export เรียก `URL.revokeObjectURL()` แบบ Synchronous ทันทีหลัง `a.click()` + Load ไม่ล้าง Auto-Link Cache (`_cachedLinkTokens`) และ `dlMapSearch` + Corrupt JSON พังถาวรใน `migrateWorld`
- **ระดับความรุนแรง:** P1
- **หมวดหมู่:** Save/Load Reliability & Post-Load Cache Invalidation
- **ตำแหน่ง:**
  - `src/ui.js:12412-12419` (`btnSaveWorldJson`)
  - `src/ui.js:12422-12436` (`btnLoadWorldSlot`)
  - `src/ui.js:5660-5665` (`_cachedLinkTokens`, `_cachedLinkTick`, `buildEntityTokenDictionary`)
  - `src/ui.js:1739-1750` (`fillSearch`, `searchMap`, `dlMapSearch`)
- **หลักฐานและสาเหตุเชิงลึก:**
  1. **Blob URL Race Condition (`src/ui.js:12412-12418`):**
     ```js
     const blob = new Blob([json], { type: 'application/json' });
     const url = URL.createObjectURL(blob);
     const a = document.createElement('a');
     a.href = url;
     a.download = `World2026_v1_18_0_Save_${world.dateString}.json`;
     a.click();
     URL.revokeObjectURL(url);
     ```
     `a` ไม่ถูกต่อเข้ากับ `document.body` และ `URL.revokeObjectURL(url)` ถูกเรียกแบบ Synchronous ในบรรทัดถัดมาทันที สำหรับไฟล์ Save ขนาด **12.88–16.77 MB** บน Safari, Firefox และ Android WebView เบราว์เซอร์จะเริ่มดึงข้อมูล Blob แบบ Asynchronous หลังจาก Event Handler จบลง ทำให้ Object URL ถูกทำลายก่อนดาวน์โหลดเสร็จ ส่งผลให้ไฟล์ดาวน์โหลดล้มเหลวหรือได้ไฟล์ขนาด 0 ไบต์
  2. **Stale Auto-Link Dictionary หลัง Load (`src/ui.js:5660-5664`):**
     `buildEntityTokenDictionary()` แคชโทเค็นชื่อรัฐ/เมือง/NPC ด้วยคีย์ `_cachedLinkTick === world.tick` เพียงอย่างเดียว และ `btnLoadWorldSlot` ไม่เคยรีเซ็ต `_cachedLinkTokens = null; _cachedLinkTick = -1;` หากผู้ใช้โหลดเซฟจากโลกอื่นที่มี `world.tick` ตรงกับโลกปัจจุบัน (เช่น Day 0 หรือ Day 100) ระบบลิงก์อัตโนมัติในพงศาวดารจะชี้ไปยัง Entity URI ของโลกเก่า
  3. **Stale Map Search Datalist (`src/ui.js:1739-1750`):**
     `fillSearch()` ถูกเรียกเพียงครั้งเดียวตอน `DOMContentLoaded` (`L1750`) และเก็บ `searchMap` ไว้ใน Closure เฉพาะตัว ไม่เคยอัปเดตเมื่อโหลดเซฟใหม่, เพิ่มเมืองบนแผนที่, เปลี่ยนชื่อเมืองใน Edit Center หรือมีรัฐใหม่เกิดขึ้น
  4. **Corrupt JSON Crash Verification (Node.js Empirical Proof):**
     จากการทดสอบส่ง Payload เสียผ่าน `JSON.parse` + `Engine.migrateWorld` + `renderTopBar`:
     - `payload = "{}"` → `TypeError: Cannot convert undefined or null to object`
     - `payload = "null"` → `TypeError: Cannot read properties of null (reading 'npcs')`
     - `payload = "[]"` → `TypeError: Cannot convert undefined or null to object`
     - `payload = '{"states":null}'` → `TypeError: Cannot convert undefined or null to object`
     - `payload = '{"tick":10,"states":{},"cities":{}}'` → `TypeError: Cannot read properties of undefined (reading 'NAVB_TH_SATTAHIP')` (พังตั้งแต่ใน `Engine.migrateWorld` เพราะอ้างอิงค่ายไทย `NAVB_TH_SATTAHIP` แบบไม่ตรวจ `world.camps`)
     และเนื่องจาก `src/ui.js:12429` เขียนทับตัวแปร `world` ของแอปทันทีก่อน Validate เมื่อเกิด Exception แล้ว `catch` แสดง Toast จบลง ตัวแปร `world` เดิมจะถูกทำลายถาวรทำให้ทุกการคลิกหลังจากนั้นพังทั้งหมด
- **แนวทางแก้ไข:**
  1. แนบ `a` เข้ากับ `document.body`, เรียก `a.click()`, ลบ `a` ออก และหน่วง `setTimeout(() => URL.revokeObjectURL(url), 5000)`
  2. สร้างฟังก์ชันกลาง `invalidateWorldUiCaches()` เพื่อรีเซ็ต `MS.baseKey = ''`, `_cachedLinkTokens = null`, `_cachedLinkTick = -1` และรีเฟรช `fillSearch()` ทุกครั้งหลัง Load Save หรือแก้ไข/สร้าง Entity
  3. ป้องกันการเขียนทับ `world` จนกว่าจะผ่าน Schema Validation (`states`, `cities`, `npcs`, `camps`, `carriers`, `wars`, `convoys`) และแก้ไข `Engine.migrateWorld` ให้ตรวจ `if (world.camps)` ก่อนเข้าถึงข้อมูลค่าย

### `R2W3-01-04` — Time Controls ไร้การหยุดเมื่อ Tab ถูกพับ (`document.hidden`) + `advanceDays()` ไม่ระงับ `simInterval` และไม่มีปุ่ม Lock กันกดซ้ำ
- **ระดับความรุนแรง:** P1
- **หมวดหมู่:** Time Controls / Tab-Backgrounding & Re-Entrancy
- **ตำแหน่ง:**
  - `src/ui.js:260-333` (`startSimulationLoop`, `togglePause`, `setSimSpeed`, `advanceDays`)
  - `src/ui.js:1455` (`startFx` — มีการเช็ก `document.hidden`)
  - `src/ui.js:1700` (`visibilitychange` — อัปเดตเฉพาะแผนที่)
  - `src/ui.js:12306-12311` (`btnTogglePause`, `btnSpeed*`, `btnStep30`, `btnStep365`)
- **หลักฐานและสาเหตุเชิงลึก:**
  1. **ไม่หยุด Simulation Loop เมื่อ Tab อยู่เบื้องหลัง:** ในขณะที่ `startFx()` (`L1455`) ตรวจ `if (... || document.hidden)` เพื่อหยุดแอนิเมชันวงกระเพื่อมบนแผนที่ แต่ `startSimulationLoop()` (`L260-312`) **ไม่มีการตรวจ `document.hidden` หรือผูก `visibilitychange` เพื่อพักลูปเลย** เมื่อผู้ใช้สลับแท็บหรือพับแอปบนมือถือขณะเปิด Play (`1x–15x`):
     - เบราว์เซอร์จะยังคงรัน `Engine.stepDay(world)` + `renderTopBar()` + `renderTacticalMap()` ในแท็บที่มองไม่เห็น (สูบแบตเตอรี่/CPU และปล่อยให้เวลาเดินข้ามปี/ทศวรรษโดยผู้ใช้ไม่รู้ตัว)
     - เมื่อกลับมาเปิดแท็บ Timer ที่ถูกเบราว์เซอร์ Throttle/Batch ไว้จะยิงรัวต่อเนื่อง
  2. **Tick Budget เกิน 40ms ตั้งแต่ระดับ Engine ล้วนๆ (Empirical Node.js Proof):**
     - วัดจริงใน Node.js: `Engine.stepDay(world)` วันแรกใช้ **`41.23 ms`** และจากการรัน 60 วันต่อเนื่องมีค่าเฉลี่ย `11.26 ms` แต่มี **Peak Spike สูงถึง `78.99 ms`** (ที่ tick 67) ซึ่งเกินงบ `40 ms` ของความเร็ว `15x` (`setInterval(..., 40)`) แม้ยังไม่รวมเวลาวาด DOM และ Canvas
  3. **`advanceDays(n)` ไม่ระงับ `simInterval` และไม่มี Re-entrancy Lock (`src/ui.js:327-333`):**
     - วัดจริงใน Node.js: `advanceDays(30)` บล็อก Main Thread **`343.7 ms`** (และ `advanceDays(365)` บล็อกหลายวินาที)
     - หากผู้ใช้กด `+30D` หรือ `+1Y` ขณะที่ `world.paused === false` ฟังก์ชันไม่หยุด `simInterval` ชั่วคราว ทำให้ Callback ของ `setInterval` ไปต่อคิวรอและยิงซ้อนทันทีที่ `advanceDays` จบลง
     - ปุ่ม `btnStep30` และ `btnStep365` ไม่มี Flag ป้องกันการกดรัว (`isAdvancing`) หากผู้ใช้ดับเบิลคลิกปุ่ม `+1Y` ระบบจะรันลูป 365 วันซ้อนกัน 2 รอบติดจนหน้าเว็บค้างยาว
- **แนวทางแก้ไข:**
  1. ผูก `document.addEventListener('visibilitychange', ...)` เพื่อพักการเดินเวลาอัตโนมัติเมื่อ `document.hidden === true` (หรืออย่างน้อยหยุดเรนเดอร์ DOM/Canvas และแสดงสถานะว่าพักชั่วคราวเมื่อพับแท็บ)
  2. เพิ่ม `let isAdvancing = false` ใน `advanceDays(n)` พร้อมปิดใช้งานปุ่ม `+30D`/`+1Y` ระหว่างทำงาน และหยุด `simInterval` ชั่วคราวก่อนเริ่ม Chunk แล้วค่อย resume หลังจบ

### `R2W3-01-05` — Boot Camera Hijack บังคับซูมไป `'ASIA'` หลัง 30ms + ลำเอียงมหาอำนาจ/คู่ขัดแย้ง (`US`/`CN`/`JP`/`RU`/`FR`/`CSG_US_FORD`) และ `members: ['TH', 'US']` ทั่ว UI
- **ระดับความรุนแรง:** P1
- **หมวดหมู่:** Strict Neutrality / Default Camera & Geopolitical Bias (ขยายผลจาก W3-01-03 และ W3-01-09)
- **ตำแหน่ง:**
  - `src/ui.js:1774` (`setupMapCanvasClick` — บังคับกล้องไป `'ASIA'`)
  - `src/ui.js:25-26, 56, 59-60, 64-65` (`uiState` default selections)
  - `src/ui.js:4640, 4653-4654, 8537-8541, 9923, 9928, 9930, 10415`
- **หลักฐานและสาเหตุเชิงลึก:**
  1. **Boot Camera Hijack (`src/ui.js:1774`):**
     ```js
     setTimeout(() => { setCameraToRegion('ASIA'); const rs = document.getElementById('selMapRegionFilter'); if (rs) rs.value = 'ASIA'; renderTacticalMap(); }, 30);
     ```
     (ใน W3-01-09 พบเพียงว่า `<option value="ASIA">` อยู่บรรทัดแรกของ HTML แต่ยังไม่พบจุดนี้) ความจริงคือ `setupMapCanvasClick()` ตั้ง `setTimeout(..., 30)` **จงใจยึดกล้องแผนที่บังคับซูมไปที่ `'ASIA'`** และบังคับเปลี่ยน `selMapRegionFilter.value = 'ASIA'` หลังเปิดแอป 30ms โดย **ไม่ยอมอัปเดต `uiState.mapRegionFilter`** (ซึ่งยังค้างเป็น `'ALL'`) ส่งผลให้:
     - ละเมิดความเท่าเทียมระดับโลก (แทนที่จะเปิดมาเห็นทั้งโลก `ALL`)
     - ทำให้เกิดการวาดแผนที่ซ้ำ 2 รอบทุกครั้งที่เปิดแอป (รอบแรกใน `renderAll()` ที่ `L12443` แล้วถูกวาดทับอีกทีใน 30ms)
     - `uiState.mapRegionFilter` กับ DOM `<select>` ไม่ตรงกันตั้งแต่เริ่ม
  2. **Hardcoded Geopolitical Protagonist / Rivalry Defaults นอกเหนือจาก `'TH'`:**
     - `selectedMapEntityType: 'carrier'`, `selectedMapEntityId: 'CSG_US_FORD'` (`L25-26`) และ `selectedEditCarrierId: 'CSG_US_FORD'` (`L56`): ทำให้ทันทีที่ผู้ใช้กดปุ่ม `◎ โฟกัส` (`btnMapFocusSelected`) ตอนเปิดแอป กล้องจะพุ่งไปที่เรือบรรทุกเครื่องบินสหรัฐฯ `USS Gerald R. Ford` ทันที
     - `selectedWarStateA: 'US'`, `selectedWarStateB: 'CN'` (`L59-60`), `selectedIntelSponsor: 'US'`, `selectedIntelTarget: 'CN'` (`L64-65, 4653-4654`), `summitStateA/twImposerId: 'US'` vs `summitStateB/twTargetId: 'CN'` (`L8537-8541`): ล็อกคู่ขัดแย้งสหรัฐฯ–จีนเป็นค่าเริ่มต้นในหน้าสงคราม, ข่าวกรอง, ซัมมิต และสงครามการค้า
     - `shadowDisStateId: 'JP'` (`L9923`), `shadowDefectOriginId: 'RU'` / `shadowDefectHostId: 'US'` (`L9928, 9930`), `kinTerrorStateId: 'FR'` (`L10415`): ล็อกประเทศตายตัวสำหรับภัยพิบัติ, การแปรพักตร์ (รัสเซีย→สหรัฐฯ) และก่อการร้าย (ฝรั่งเศส)
     - `btnNewAlliance` (`L4640`): กดสร้างกลุ่มพันธมิตรใหม่ใน Edit Center จะยัด `members: ['TH', 'US']` ให้โดยอัตโนมัติ
- **แนวทางแก้ไข:**
  1. ลบ `setTimeout(() => { setCameraToRegion('ASIA'); ... }, 30)` ที่ `src/ui.js:1774` ออก แล้วตั้งค่าเริ่มต้นเป็น `ALL` (ทั้งโลก) ให้ตรงกันทั้งกล้อง, `uiState.mapRegionFilter` และ `<select>`
  2. ลบค่าเริ่มต้นแบบ Hardcode ประเทศ/คู่ขัดแย้งทั้งหมด (`CSG_US_FORD`, `US`/`CN`, `JP`, `RU`, `FR`, `['TH', 'US']`) ให้เป็น `null` หรือเลือกแบบไดนามิกจากรายการรัฐที่มีอยู่จริงใน `world.states` (และให้กลุ่มพันธมิตรใหม่เริ่มด้วย `members: []`)

### `R2W3-01-06` — ช่องโหว่ XSS / Unescaped HTML Injection ใน App Shell (`renderNavBreadcrumb` และ `universalSearchResultsBox`)
- **ระดับความรุนแรง:** P1
- **หมวดหมู่:** App Shell Security / DOM Integrity
- **ตำแหน่ง:**
  - `src/ui.js:84-94` (`renderNavBreadcrumb`)
  - `src/ui.js:12325-12339` (`universalSearchResultsBox`)
- **หลักฐานและสาเหตุเชิงลึก:**
  1. จากการตรวจสอบทั้งไฟล์ `src/ui.js` (12,446 บรรทัด) **ไม่มีฟังก์ชัน HTML Escape Helper** (`escapeHtml` / `escHtml`) เลยแม้แต่ตัวเดียว
  2. `renderNavBreadcrumb()` (`L89-91`) แทรก `${h.type}`, `${h.id}`, และ `${h.label}` ลงใน `bar.innerHTML` ตรงๆ โดยไม่ Escape
  3. `universalSearchResultsBox` (`L12331-12336`) แทรก `${r.uri}`, `${r.title}`, `${r.sub}`, และ `${r.type}` ลงใน `uniBox.innerHTML` ตรงๆ โดยไม่ Escape
  4. เนื่องจากแอปมี Edit Center ให้ผู้ใช้ตั้งชื่อเมือง/รัฐ/ตัวละครเองได้ (และรองรับการโหลด Save JSON จากภายนอกในอนาคต) หากชื่อ Entity มีอักขระพิเศษเช่น `"`, `<`, `>` หรือ Payload อย่าง `<img src=x onerror=...>` จะทำให้โครงสร้าง HTML ของ Breadcrumb/Search พังทันที หรือรันสคริปต์แปลกปลอม (DOM XSS)
- **แนวทางแก้ไข:**
  - เพิ่ม Helper `escapeHtml(str)` ที่ส่วนต้นของ `src/ui.js` และครอบทุกค่าที่มาจากข้อมูลโลก (`h.label`, `h.id`, `r.title`, `r.sub`, `r.uri`) ก่อนแทรกลงใน Template Literal ของ `innerHTML`

### `R2W3-01-07` — การสร้างโลกตอน Boot บล็อก Parse `<script>` นาน 2.54 วินาที + ล็อก Seed ตายตัว `202611717` และไม่มีปุ่ม "New World / Random Seed / Reset"
- **ระดับความรุนแรง:** P2
- **หมวดหมู่:** App Shell Boot Performance & Sandbox Replayability
- **ตำแหน่ง:**
  - `src/ui.js:8` (`let world = Engine.createInitialWorld(202611717);`)
  - `index.html:86-99` (`#topSysDropdown`)
- **หลักฐานและสาเหตุเชิงลึก:**
  1. `src/ui.js:8` รัน `Engine.createInitialWorld(202611717)` แบบ Synchronous ทันทีในระดับ Top-Level ของ IIFE **ก่อนที่ `DOMContentLoaded` จะทำงาน** จากการวัดจริงใน Node.js ใช้เวลา **`2,542.3 ms` (~2.54 วินาที)** ในการสร้าง 60 รัฐ, 474 เมือง และ 2,884 NPC ทำให้หน้าจอเบราว์เซอร์ค้างสีดำ/ขาวก่อน First Paint นานกว่า 2.5 วินาที (บนมือถืออาจนาน 5–8 วินาที)
  2. เลข Seed `202611717` ถูก Hardcode ตายตัวและไม่มีการเรียก `createInitialWorld` ที่จุดอื่นใดใน `src/ui.js` เลย รวมถึงไม่มีปุ่ม **"เริ่มโลกใหม่ (New World / Random Seed)"** หรือช่องกรอก Seed ใน `#topSysDropdown` (`index.html:86-99`) ทำให้ผู้ใช้ที่อยากทดลองโลกใหม่หรือรีเซ็ตหลังทดลอง Edit Sandbox ต้องกด Refresh หน้าเว็บเท่านั้น และจะได้เส้นเวลาเริ่มต้นเดิมซ้ำทุกครั้ง
- **แนวทางแก้ไข:**
  1. ย้ายการสร้างโลกไปทำใน `DOMContentLoaded` พร้อมแสดง Loading Overlay สั้นๆ เพื่อให้ First Paint แสดงผลได้ทันที
  2. เพิ่มปุ่ม `🔄 เริ่มโลกใหม่ (Random Seed)` และช่องระบุ Seed ใน `#topSysDropdown` (พร้อม Dialog ยืนยันก่อนล้างโลกปัจจุบัน)

### `R2W3-01-08` — แผง R&D ใน `view_world` มี Input Controls แบบ Dead/Vestigial (`#rdState`, `#rdBranch`, `#rdAmount`) ที่ไม่มี Event Listener ผูกไว้เลย
- **ระดับความรุนแรง:** P2
- **หมวดหมู่:** Observer Mode Cleanup / Dead Interactive Controls
- **ตำแหน่ง:**
  - `src/ui.js:1983-2004` (`renderWorldSystemsView`)
  - `src/ui.js:2072-2075`
- **หลักฐานและสาเหตุเชิงลึก:**
  - ใน `renderWorldSystemsView()` (`L1994-2004`) ยังเรนเดอร์แผง `🔬 ศูนย์วิจัยและพัฒนา (R&D)` ที่มี `<select id="rdState">`, `<select id="rdBranch">`, และแถบเลื่อนงบประมาณ `<input id="rdAmount" type="range" min="2" max="200" value="20">` คู่กับป้าย `#rdAmountLbl`, `#rdRP`, `#rdTreasury`, `#rdInfo`
  - จากการค้นหาทั้งไฟล์ `src/ui.js` ไม่พบ `addEventListener` ใดๆ ผูกอยู่กับ `rdState`, `rdBranch`, `rdAmount`, `rdAmountLbl`, `rdRP`, `rdTreasury`, หรือ `rdInfo` เลยแม้แต่จุดเดียว — เป็นซาก UI สั่งการของผู้เล่นจากยุคก่อน 100% Pure Observer ที่ถอดปุ่มกดสั่งจ่ายงบออกแล้วแต่ลืมถอด `<select>` และ `<input type="range">` ออก
- **ผลกระทบแบบโดมิโน:**
  - ผู้ใช้ที่เปิดแท็บ `🌐 ระบบโลก` จะลองเปลี่ยนประเทศใน Dropdown หรือลากแถบเลื่อน `$20B` แล้วพบว่าตัวเลขไม่ขยับและไม่มีผลอะไรเลย ทำให้เข้าใจว่าหน้าเว็บพัง
- **แนวทางแก้ไข:**
  - ถอด `<input id="rdAmount">` ออก (เพราะขัดกับ Pure Observer Mode) และถ้าต้องการให้ดูสถานะ R&D ของแต่ละรัฐ ให้ผูก `change` listener กับ `#rdState` เพื่ออัปเดตข้อมูล Read-Only (แต้มวิจัย, งบคลัง, ระดับเทคโนโลยีทั้ง 6 สาขา) ของรัฐที่เลือกจริง

### `R2W3-01-09` — `renderTopBar()` สแกน `Object.values(world.npcs).filter(...)` ทุก Tick แม้ `#topSysDropdown` จะถูกซ่อนอยู่
- **ระดับความรุนแรง:** P2
- **หมวดหมู่:** Runtime Performance / Per-Tick Allocation Overhead
- **ตำแหน่ง:**
  - `src/ui.js:350-354` (`renderTopBar`)
  - `index.html:86, 94-97` (`#topSysDropdown`)
- **หลักฐานและสาเหตุเชิงลึก:**
  - ใน `renderTopBar()` ซึ่งถูกเรียกทุก 1 วันจำลอง (สูงสุด 25 ครั้ง/วินาที ที่ความเร็ว `15x`):
    ```js
    const activeNpcs = Object.values(world.npcs).filter((n) => n.alive && !n.retired).length;
    if (npcCountEl) npcCountEl.textContent = activeNpcs;
    if (csgCountEl) csgCountEl.textContent = Object.keys(world.carriers).length;
    ```
  - บรรทัด `L350` สร้าง Array ชั่วคราว 2 ชุดต่อ Tick จาก NPC ทั้งโลก (`2,884` รายการตั้งแต่วันที่ 0 และเพิ่มขึ้นเรื่อยๆ ตามจำนวนประชากร NPC ตลอดหลายปี) เพียงเพื่ออัปเดตตัวเลขที่ซ่อนอยู่ภายใน `#topSysDropdown` ซึ่งมีคลาส `hidden` แทบตลอดเวลา
- **แนวทางแก้ไข:**
  - ตรวจสอบ `const sysOpen = !document.getElementById('topSysDropdown')?.classList.contains('hidden');` ก่อนคำนวณและอัปเดต `topNpcCount`, `topCsgCount`, `topConvoyCount`, `topWarCount` (และสั่งอัปเดตทันทีเมื่อผู้ใช้คลิกเปิด `btnTopSysMenu`)

### `R2W3-01-10` — `tools/build_index.js` ผูกกับ CWD แบบ Relative Path, เขียนทับแบบ Non-Atomic และขาด `package.json` / Parity Check
- **ระดับความรุนแรง:** P2
- **หมวดหมู่:** Build Pipeline Robustness (ขยายผลจาก W3-01-10)
- **ตำแหน่ง:**
  - `tools/build_index.js:1-14`
  - รากโปรเจกต์ (`/working_dir/c_e0709140ac013b10/world2026_dev/` — ไม่มี `package.json`)
- **หลักฐานและสาเหตุเชิงลึก:**
  1. **CWD-Dependent Paths:** `tools/build_index.js` ใช้พาธสัมพัทธ์ `'index.html'` และ `'src/engine.js'` โดยไม่ใช้ `path.resolve(__dirname, '..')` หากผู้พัฒนาหรือสคริปต์ CI รัน `node build_index.js` จากในโฟลเดอร์ `tools/` จะพังทันทีด้วย `ENOENT`
  2. **Non-Atomic Self-Overwrite:** บรรทัด `12` ใช้ `fs.writeFileSync('index.html', html)` เขียนทับไฟล์ต้นฉบับขนาด 4.99 MB โดยตรง (ไม่มีการเขียนลงไฟล์ชั่วคราว `index.html.tmp` แล้ว `fs.renameSync`) เนื่องจาก `index.html` เป็นทั้ง Template และ Output หากกระบวนการถูกขัดจังหวะกลางคัน ไฟล์ `index.html` จะเสียหายถาวร
  3. **ไม่มี `package.json` หรือโหมด `--check`:** โปรเจกต์ไม่มี `package.json` สำหรับมาตรฐานคำสั่ง `npm run build` / `npm test` และไม่มีสคริปต์ตรวจ Parity อัตโนมัติเพื่อป้องกันการแก้ไฟล์ใน `src/` แล้วลืม Build กลับเข้า `index.html`
- **แนวทางแก้ไข:**
  - ใช้ `const ROOT = path.resolve(__dirname, '..')` สำหรับทุกพาธ, เขียนลงไฟล์ชั่วคราวแล้วทำ Atomic Rename, เพิ่มแฟล็ก `--check` สำหรับตรวจ Parity ใน CI/Pre-release และเพิ่ม `package.json` ที่มีสคริปต์ `build`, `check:parity`, `test`

### `R2W3-01-11` — เปิดเผย `window.W26_DEBUG` ใน Production Bundle และขาด Null Guard สำหรับ `window.World2026Engine` / `window.W26_GEO`
- **ระดับความรุนแรง:** P3
- **หมวดหมู่:** App Shell Architecture / Defensive Boot
- **ตำแหน่ง:**
  - `src/ui.js:7-8, 406-411, 12285`
- **หลักฐานและสาเหตุเชิงลึก:**
  1. `src/ui.js:12285` ผูก `window.W26_DEBUG = { get world() { return world; }, uiState, Engine, renderAll: ..., mapState: ..., focusLonLat: ... }` ไว้ใน Production Bundle โดยไม่มีเงื่อนไข Debug Flag (และจากการตรวจสอบ `tests/test_and_benchmark.js` พบว่าไม่ได้ใช้งาน `W26_DEBUG` เลย)
  2. `src/ui.js:7-8` (`const Engine = window.World2026Engine; let world = Engine.createInitialWorld(...)`) และ `L406-411` (`const GEO = window.W26_GEO; const MAP_W = GEO.W;`) อ้างอิง Property ของ Global Object โดยตรงที่ Top-Level หากสคริปต์ก่อนหน้าพังหรือขาดหาย แอปจะโยน Uncaught `TypeError` ทันทีโดยไม่แสดงข้อความแจ้งเตือนใดๆ ให้ผู้ใช้
- **แนวทางแก้ไข:**
  - ปิด `window.W26_DEBUG` โดยค่าเริ่มต้น (เปิดเฉพาะเมื่อมี `?debug=1` ใน URL) และเพิ่ม Guard ตรวจสอบ `if (!window.World2026Engine || !window.W26_GEO)` พร้อมแสดง Error Banner ที่อ่านรู้เรื่องบนหน้าจอ

### `R2W3-01-12` — `renderNavBreadcrumb()` สร้าง DOM และผูก Listener ใหม่ทุก `renderAll()` + ขาด ARIA Accessibility บนปุ่มเมนู/เวลาใน App Shell
- **ระดับความรุนแรง:** P3
- **หมวดหมู่:** UI Shell Polish & Accessibility
- **ตำแหน่ง:**
  - `src/ui.js:81-103` (`renderNavBreadcrumb`)
  - `index.html:64-90, 533-581`
- **หลักฐานและสาเหตุเชิงลึก:**
  1. `renderNavBreadcrumb()` (`L81-103`) ถูกเรียกทุกครั้งใน `renderAll()` (`L12227`) และทำ `bar.innerHTML = ...` พร้อมผูก `addEventListener('click', ...)` ใหม่ให้ปุ่มทั้งหมดทุกครั้ง แม้ `uiState.navHistory` จะไม่ได้เปลี่ยนแปลงเลยก็ตาม (ควรผูก Event Delegation ครั้งเดียวบน `#navBreadcrumbBar` และเรนเดอร์ซ้ำเฉพาะเมื่อ `navHistory` เปลี่ยน)
  2. ปุ่มควบคุมหลักใน App Shell (`btnTogglePause`, `btnTopSysMenu`, `btnBottomNavMore`, ปุ่มความเร็ว `btnSpeed1..15`, และปุ่มหมวดพงศาวดาร 45 ปุ่ม) ขาดแอตทริบิวต์ ARIA (`aria-expanded`, `aria-controls`, `aria-pressed`, `role="menu"`) ทำให้การใช้งานด้วย Keyboard/Screen Reader ไม่ทราบสถานะเปิด/ปิดของ Dropdown และปุ่มที่ถูกเลือกอยู่
- **แนวทางแก้ไข:**
  - ใช้ Event Delegation บน `#navBreadcrumbBar` และเช็ก Dirty Flag ก่อนอัปเดต `innerHTML` พร้อมเติม `aria-expanded` / `aria-pressed` / `role="menu"` ให้ปุ่มและเมนูหลักใน App Shell
