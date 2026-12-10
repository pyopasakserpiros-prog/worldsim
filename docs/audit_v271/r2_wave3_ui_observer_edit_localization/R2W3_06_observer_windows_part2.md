# รายงานการตรวจสอบเชิงลึก รอบที่ 2 (Pass-2 Deep Forensic Re-Audit) — R2W3-06: Observer Windows Part 2

- **รหัสผู้ตรวจ:** Auditor R2W3-06 (Pass-2 Re-Audit: State Needs, Founders/Entrepreneurs 16 Sectors, NextGen/Youth v2.7.0, Regional Parliaments, Political Parties & Web of Influence, Dynasties/Houses/Referendums/Underground, Disasters/Scandals/Defections/Assassinations, Summits/Trade Wars/Refugees, Legislation, NPC Minds)
- **เป้าหมายที่ตรวจ:** World 2026 v2.7.1 (`/working_dir/c_e0709140ac013b10/world2026_dev/` — อ่านอย่างเดียว 100% ไม่มีการแก้ไขไฟล์ใดๆ)
- **รายงานรอบแรกที่ใช้อ้างอิงเพื่อตัดซ้ำ:** `wave3_ui_observer_edit_localization/W3_06_observer_windows_part2.md` (`W3-06-01` ถึง `W3-06-16` — ไม่นับซ้ำในรายงานฉบับนี้)
- **ระเบียบวิธีการตรวจ (Live Node.js DOM-Mock Probes):** รัน `src/engine.js` + `src/geo_data.js` + `src/ui.js` ในสภาพแวดล้อม Node.js VM (`seed = 20261210`) พร้อมเรนเดอร์ทุกหน้าต่างและทุกแท็บย่อยใน Part 2 ที่สถานะจำลองจริง **Day 0 (Tick 0)**, **Day 365 (Tick 365)**, และ **Day 1095 (Tick 1095)** เพื่อวัดเวลาเรนเดอร์ ขนาด HTML ตรวจจับ Runtime Crash, `undefined`/`NaN`/Float ยาว, ลิงก์ Entity ขาด (Broken Links), การส่งต่อบั๊กจาก R2W2 สู่ UI, และการคงอยู่ของตัวกรองข้าม Tick

---

## สรุปภาพรวมข้อค้นพบใหม่ (Pass-2 Executive Summary)

| ระดับความรุนแรง | จำนวนข้อค้นพบใหม่ | รหัสข้อค้นพบ |
| --- | :---: | --- |
| **P0 (Critical)** | 1 | `R2W3-06-01` |
| **P1 (High)** | 5 | `R2W3-06-02`, `R2W3-06-03`, `R2W3-06-04`, `R2W3-06-05`, `R2W3-06-06` |
| **P2 (Medium)** | 3 | `R2W3-06-07`, `R2W3-06-08`, `R2W3-06-09` |
| **P3 (Low)** | 1 | `R2W3-06-10` |
| **รวมข้อค้นพบใหม่ทั้งหมด** | **10** | `R2W3-06-01` ถึง `R2W3-06-10` |

### ตารางสรุปผลการวัด Live Node.js Probe (Day 0 / Day 365 / Day 1095)

| หน้าต่าง / แท็บย่อย | Day 0 (ms / KB) | Day 365 (ms / KB) | Day 1095 (ms / KB) | สถานะเชิงประจักษ์ |
| --- | :---: | :---: | :---: | --- |
| `Parties:parliament` | **CRASH** | **CRASH** | **CRASH** | `ReferenceError: clamp is not defined` (`src/ui.js:11730`) |
| `Parties:web` | **CRASH** (49.37ms หลัง shim) | **CRASH** (23.84ms) | **CRASH** (16.38ms) | `ReferenceError: clamp is not defined` (`src/ui.js:11929`) |
| `Parties:elections` | 1.98ms / 16.5KB | 0.81ms / 17.9KB | 0.90ms / 20.0KB | พิมพ์ `"undefined"` 4–5 จุด + โชว์ Raw ID `COAL_*` |
| `Kin:dynasty` | **CRASH** (37.07ms / 90.7KB) | **CRASH** (27.83ms / 95.4KB) | **CRASH** (18.51ms / 94.6KB) | `ReferenceError: clamp is not defined` (`src/ui.js:10705`) |
| `Kin:referendum` | 0.72ms / 2.2KB (ว่าง) | 0.89ms / 2.8KB (ว่าง) | **CRASH** (`10808`) | แครชทันทีที่มีประชามติจริง (`clamp is not defined`) |
| `Kin:underground` | **CRASH** (`10930`) | **CRASH** (`10930`) | **CRASH** (`10930`) | `ReferenceError: clamp is not defined` (`src/ui.js:10893, 10930`) |
| `NPCMinds` (`lifepath` tab) | **CRASH** (`11165`) | **CRASH** (`11165`) | **CRASH** (`11165`) | `ReferenceError: clamp is not defined` (`src/ui.js:11165`) |
| `Summit:summit` | 6.29ms / 10.9KB | **59.05ms** / 19.9KB | **49.53ms** / 57.2KB | คอขวด `linkifySimulationText()` ไร้แคช (~50ms/tick) |
| `Summit:tradewar` | 0.17ms / 2.8KB | 5.46ms / 122.0KB | 7.79ms / **413.1KB** | เรนเดอร์ 115 มาตรการเต็มทุก Tick ไร้ `.slice()` (โต 147×) |
| `Summit:migration` | 6.35ms / 18.4KB | **42.48ms** / 56.0KB | **45.17ms** / **92.7KB** | คอขวด `linkifySimulationText()` + 60 flows ไร้ `.slice()` |
| `Legislation:retaliation` | **39.06ms** / 20.6KB | **44.66ms** / 54.0KB | **50.49ms** / 53.5KB | คอขวด `linkifySimulationText()` 15 รอบ/เรนเดอร์ |
| `Shadow:scandal` | 0.15ms / 2.8KB | 0.35ms / 4.9KB | 0.78ms / 26.8KB | ลิงก์ขาด 2/4 (Day 365) และ **9/29** (Day 1095) |
| `Shadow:defection` | 4.14ms / 2.8KB | 6.66ms / 5.3KB | 9.82ms / 34.8KB | ลิงก์ขาด **7/43** (Day 1095) |
| `Founders` | 0.44ms / 7.8KB | 0.55ms / 45.2KB | 0.40ms / 46.6KB | 31/120 ฟีดเป็นบริษัทเจ๊งคลิกไม่ได้ + ปลอมหุ้น 60% + ลิงก์ขาด |
| `NextGen` | 4.57ms / 22.8KB | 0.29ms / 49.2KB | 0.34ms / 49.5KB | ลิงก์ขาด **5/30** บนจอ (15/66 `recentDecisions`) + ไร้ Empty State |
| `Needs` | 7.21ms / 25.2KB | 0.30ms / 25.6KB | 0.34ms / 25.3KB | ปุ่ม `🔄 คำนวณใหม่` ล้างค่า Trend โลก (66 → 40 ใน 1 คลิก) |

---

## รายละเอียดข้อค้นพบใหม่ทั้งหมด (Pass-2 Verified Findings)

### `R2W3-06-01` — Runtime Crash ถาวร `ReferenceError: clamp is not defined` ใน 16 จุดของ `src/ui.js` ทำให้หน้าต่าง `Parties`, `Kin`, และแท็บ `Life-Path` พัง 100%

- **ระดับความรุนแรง:** P0
- **หมวดหมู่:** Uncaught Runtime Crash / Missing Helper Function
- **ไฟล์และบรรทัด:**
  - `src/engine.js:6086` (`function clamp(v, lo, hi)` ถูกซ่อนอยู่ใน UMD Closure ของ Engine ไม่ได้ Export ขึ้น `window`)
  - `src/ui.js:10574, 10579` (`renderPollSparklineSvgV250` ใน `renderKinWindow`)
  - `src/ui.js:10705` (`renderKinWindow` แท็บ `dynasty` — แถบเกียรติยศตระกูล)
  - `src/ui.js:10808, 10810` (`renderKinWindow` แท็บ `referendum` — แถบ YES% และ Turnout%)
  - `src/ui.js:10893, 10897, 10901, 10930` (`renderKinWindow` แท็บ `underground` — แถบความแข็งแกร่งขบวนการและ Security Posture)
  - `src/ui.js:11165` (`renderNpcProfileTabsV270` แท็บ `lifepath` — แถบคะแนน 8 เส้นทางชีวิต)
  - `src/ui.js:11730, 11772, 11776, 11780, 11784` (`renderPartiesWindow` แท็บ `parliament` — Sparkline และ 4 แกนอุดมการณ์)
  - `src/ui.js:11929` (`renderPartiesWindow` แท็บ `web` — ความทึบแสงเส้น Radial SVG)
- **หลักฐานเชิงประจักษ์จาก Node.js Probe:**
  - ตรวจสอบ `src/ui.js`, `src/geo_data.js`, และ `index.html` ทั้งไฟล์ ยืนยัน `NO GLOBAL CLAMP` (`window.clamp` และ `function clamp` ไม่มีอยู่ในสโคปของ `src/ui.js`)
  - ผลรันสดบน Node.js (`seed = 20261210`) ที่ Day 0, Day 365, และ Day 1095:
    ```text
    [CRASH] Parties:parliament: clamp is not defined @ at src/ui.js:11730:57
    [CRASH] Parties:web: clamp is not defined @ at src/ui.js:11929:52
    [CRASH] Kin:dynasty: clamp is not defined @ at src/ui.js:10702:63 (line 10705)
    [CRASH] Kin:underground: clamp is not defined @ at src/ui.js:10927:68 (line 10930)
    [CRASH] Kin:referendum (Day 1095): clamp is not defined @ at src/ui.js:10807:134 (line 10808)
    ```
  - เมื่อเปิดแท็บ `🌱 เส้นทางชีวิต` ใน `renderNpcProfileTabsV270` บรรทัด `11165` จะโยน `ReferenceError: clamp is not defined` ทันทีเช่นกัน
- **ผลกระทบแบบโดมิโน:** ผู้เล่นไม่สามารถเปิดใช้งานหน้าต่าง **🏛️ พรรคการเมือง (v2.6.0)** และ **👑 ตระกูล & การเมืองใต้ดิน (v2.5.0)** ได้เลยแม้แต่คลิกเดียว (แท็บเริ่มต้นของทั้งสองหน้าต่างแครชทันที) รวมถึงไม่สามารถเปิดแท็บ **🌱 เส้นทางชีวิต** ในแฟ้มบุคคลได้ และเมื่อแครชกลาง `renderAll()` ระหว่างเดินเวลา UI ส่วนที่เหลือของรอบ Tick นั้นจะหยุดอัปเดตทันที
- **แนวทางแก้ไข:** ประกาศ Helper `const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, Number(v) || 0));` ที่ระดับบนสุดของ IIFE ใน `src/ui.js`

---

### `R2W3-06-02` — ละเมิดหลัก Pure Observer: ปุ่ม `🔄 คำนวณใหม่` ใน `renderNeedsWindowV270` แก้ไขสถานะโลกและทำลายข้อมูลแนวโน้ม (Trend) ทิ้งทันทีที่กด

- **ระดับความรุนแรง:** P1
- **หมวดหมู่:** Pure Observer Violation / Destructive State Mutation on UI Refresh
- **ไฟล์และบรรทัด:** `src/ui.js:11308-11312` (`renderNeedsWindowV270`), `src/ui.js:2857` (Regional Parliament inside City Dossier)
- **หลักฐานเชิงประจักษ์จาก Node.js Probe:**
  1. ใน `src/ui.js:11308-11312`:
     ```js
     document.getElementById('btnRefreshNeedsV270')?.addEventListener('click', () => {
       Engine.computeWorldNeedsV270(world);
       renderNeedsWindowV270();
       showToast('📊 คำนวณดัชนีความต้องการ 16 ด้านทั่วโลกเรียบร้อยแล้ว');
     });
     ```
     ฟังก์ชัน `Engine.computeWorldNeedsV270(world)` ไม่ใช่ Read-Only แต่เขียนทับ `prevIntensity` และอัปเดต `trend` (`UP` / `DOWN` / `FLAT`) ใหม่ทุกครั้งที่ถูกเรียก
  2. ทดสอบจริงใน Node.js ที่ **Day 365 (`seed = 20261210`)** บนทั้ง 60 ประเทศ × 16 ด้าน (960 ดัชนี):
     ```text
     Global non-FLAT trends (60 states x 16 needs = 960): before=66 -> after 1 Refresh click=40
     ```
     เพียงคลิกปุ่ม `🔄 คำนวณใหม่` 1 ครั้ง สัญญาณแนวโน้ม `🔺 เพิ่มขึ้น` / `🔻 ลดลง` ทั่วโลกหายไปทันที **26 ดัชนี (-39.4%)** และหากคลิกซ้ำอีกครั้ง `prevIntensity === intensity` จะทำให้แนวโน้มทั้งหมดกลายเป็น `➖ ทรงตัว (FLAT)` ทั้งโลก!
  3. นอกจากนี้ในหน้าต่างสภาท้องถิ่น (`src/ui.js:2857`) เรียก `Engine.ensureRegionalParliamentsAndGovernorsV210(world)` ระหว่างเรนเดอร์หน้าเมืองโดยตรง ซึ่งเป็นการเขียนข้อมูลลง `world` ระหว่างการเปิดดู
- **ผลกระทบแบบโดมิโน:** ผู้สังเกตการณ์ที่กดปุ่มรีเฟรชเพื่อดูข้อมูลล่าสุดกลับไปทำลายสัญญาณ Trend ของระบบเศรษฐกิจโลก v2.7.0 และทำให้ไฟล์ Save เปลี่ยนสถานะทั้งที่เกมหยุดเวลาอยู่
- **แนวทางแก้ไข:** เปลี่ยนปุ่ม `btnRefreshNeedsV270` ให้เรียกเพียง `renderNeedsWindowV270()` (อ่านข้อมูลล่าสุดจาก `world.needsV270` แบบ Pure Read-Only) หรือส่ง `{ dryRun: true }` โดยห้ามเขียนทับ `prevIntensity` / `world.needsV270` จากฝั่ง UI

---

### `R2W3-06-03` — โดมิโนจาก R2W2-01-01 (NPC Pruning): ลิงก์ `data-entity-link="person:..."` ขาดกระจาย 4 หน้าต่าง, แสดง Raw ID `NPC_xxxx`, และคลิกแล้วดีดหลุดไปหน้า `world:WORLD`

- **ระดับความรุนแรง:** P1
- **หมวดหมู่:** Broken Entity Links / Dangling References / Raw ID Leakage
- **ไฟล์และบรรทัด:**
  - `src/ui.js:10176, 10233` (`renderShadowWindow` — `scandal` active & archive)
  - `src/ui.js:10288, 10318` (`renderShadowWindow` — `defection` & `assassination`)
  - `src/ui.js:11352, 11393-11401` (`renderFoundersWindowV270` — `foundedFeed` & `ownersV270`)
  - `src/ui.js:11500, 11514` (`renderNextGenWindowV270` — `switchFeed` & `recentDecisions`)
  - `src/ui.js:109-115` (`navigateToEntity` → `Engine.resolveEntity`)
- **หลักฐานเชิงประจักษ์จาก Node.js Probe:**
  - เมื่อ `world.npcs` ถูกตัดยอดเหลือ 2,550 คนตั้งแต่ปีแรก (ตามบั๊ก `R2W2-01-01`) ฟีดประวัติศาสตร์ในหน้าต่าง Observer Part 2 ยังคงเก็บ `npcId` เก่าไว้ และ UI สร้างปุ่ม `<button data-entity-link="person:...">` โดย **ไม่ตรวจว่า `world.npcs[id]` ยังมีอยู่หรือไม่**:
    - **Day 365:** `Shadow:scandal` ลิงก์ขาด **2/4** (`person:NPC_1689`, `person:NPC_1349`); `Founders` ลิงก์ขาด **1/32** (`person:NPC_2281`)
    - **Day 1095:**
      - `Shadow:scandal`: ลิงก์ขาด **9/29 (31.0%)** เช่น `person:NPC_1348`, `person:NPC_1205`, `person:NPC_1787` พร้อมแสดงข้อความดิบ `NPC_1348` บนปุ่ม (`subj ? subj.name : sc.subjectId`)
      - `Shadow:defection` & `assassination`: ลิงก์ขาด **7/43 (16.3%)** เช่น `person:NPC_2049`, `person:NPC_2007`, `person:NPC_3081` พร้อมแสดงรหัส `NPC_2049`
      - `NextGen`: ลิงก์ขาดบนจอ **5/30 (16.7%)** — ในฐานข้อมูล `recentDecisions` เสียถึง **15/66 (22.7%)** และ `switchFeed` เสีย **5/100 (5.0%)**
      - `Founders`: ฟีดบริษัทเกิดใหม่เสีย **3/120** (`person:NPC_5437` ฯลฯ) และในรายชื่อผู้ถือหุ้น `ownersV270` (`src/ui.js:11393-11401`) พบผู้ถือหุ้นบุคคลที่ถูก Prune **2 ราย** ถูก Fallback ผิดไปแสดงเป็น **`"กองทุนร่วมลงทุน (Institutional)"`** เงียบๆ!
  - ทดสอบเรียก `Engine.resolveEntity(w, 'person:NPC_2201')` (รหัสที่ถูก Prune):
    ```text
    Pruned NPC ref: NPC_2201 -> resolveEntity returns: { uri: 'world:WORLD', type: 'world', title: 'โลกจำลอง World 2026' }
    ```
- **ผลกระทบแบบโดมิโน:** ผู้สังเกตการณ์เห็นรหัสภายใน `NPC_1348` โผล่กลางหน้าต่างคดีอื้อฉาว/ลอบสังหาร และเมื่อคลิกชื่อตัวละครในหน้า `NextGen` / `Founders` / `Shadow` เกมจะดีดผู้เล่นออกจากหน้าต่างเดิมไปหน้า `โลกจำลอง World 2026` โดยไม่มีข้อความแจ้งเตือนว่าบุคคลนั้นพ้นจากสารบบไปแล้ว
- **แนวทางแก้ไข:** สร้างปุ่ม `<button data-entity-link="person:${id}">` เฉพาะเมื่อ `world.npcs[id]` มีอยู่จริง หากไม่มีให้เรนเดอร์เป็น `<span>` ธรรมดาพร้อมชื่อที่บันทึกไว้ (`sc.subjectName || df.npcName || d.npcName` + แท็ก `(พ้นสารบบ)`) และใน `ownersV270` ให้เช็ค `o.npcId` ก่อนตกไปเป็น `Institutional`

---

### `R2W3-06-04` — คอขวดประสิทธิภาพรุนแรง (45–59ms/เรนเดอร์) จาก `linkifySimulationText()` ไร้แคช และ HTML บวมไร้เพดานถึง **413.1 KB/Tick** ใน `Summit:tradewar`

- **ระดับความรุนแรง:** P1
- **หมวดหมู่:** Performance Regression / Unbounded DOM Rendering
- **ไฟล์และบรรทัด:**
  - `src/ui.js:5737-5760` (`linkifySimulationText` เรียก `buildEntityTokenDictionary()` ใหม่ทุกครั้งโดยไม่แคช)
  - `src/ui.js:8772` (`renderSummitWindow` แท็บ `summit`), `src/ui.js:9041` (`renderSummitWindow` แท็บ `refugee`), `src/ui.js:9472` (`renderLegislationWindow` แท็บ `retaliation`)
  - `src/ui.js:8795, 8822, 8893, 9012` (`renderSummitWindow` เรนเดอร์ `treaties`, `archive`, `measures`, `flows` ทั้งหมดโดยไม่มี `.slice()` หรือ Pagination)
  - `src/ui.js:11918, 11941` (`renderPartiesWindow` แท็บ `web` — คำนวณ Graph + BFS ใหม่ทุก Tick)
  - `src/ui.js:10615, 10658-10723` (`renderKinWindow` แท็บ `dynasty` — คำนวณ 12 ราชวงศ์ + Sort 1,943 ตระกูลทุก Tick)
- **หลักฐานเชิงประจักษ์จาก Node.js Probe (`seed = 20261210`):**
  - **คอขวด `linkifySimulationText()`**:
    - `Summit:summit`: **59.05 ms** (Day 365) / **49.53 ms** (Day 1095)
    - `Legislation:retaliation`: **39.06 ms** (Day 0) → **44.66 ms** (Day 365) → **50.49 ms** (Day 1095) — เพราะวนเรียก `linkifySimulationText(r.narrative)` 15 ครั้งต่อการเรนเดอร์ 1 รอบ
    - `Summit:migration`: **42.48 ms** (Day 365) / **45.17 ms** (Day 1095)
  - **HTML บวมไร้ขีดจำกัด (Unbounded Lists)**:
    - `Summit:tradewar` (`src/ui.js:8893`): Day 0 = **2.8 KB** → Day 365 = **122.0 KB** → Day 1095 = **413.1 KB** (115 มาตรการเต็มรูปแบบไม่มี `.slice()` → เบราว์เซอร์ต้อง Parse & Layout DOM ใหม่กว่า 413 KB ทุก Tick!)
    - `Summit:migration` (`src/ui.js:9012`): Day 0 = **18.4 KB** → Day 365 = **56.0 KB** → Day 1095 = **92.7 KB** (60 คลื่นผู้ลี้ภัยไม่มี `.slice()`)
  - **คอขวดการคำนวณซ้ำทุก Tick**:
    - `Parties:web`: **49.37 ms** (Day 0) / **23.84 ms** (Day 365) / **16.38 ms** (Day 1095)
    - `Kin:dynasty`: **37.07 ms** (Day 0) / **27.83 ms** (Day 365) / **18.51 ms** (Day 1095) พร้อม HTML **95.4 KB**
- **ผลกระทบแบบโดมิโน:** เมื่อผู้เล่นเปิดหน้าต่าง `Summit`, `Legislation`, `Parties`, หรือ `Kin` ค้างไว้ขณะเดินเวลาความเร็ว 5x–15x เฉพาะงานเรนเดอร์ UI อย่างเดียวกินเวลา 45–59 ms/เฟรม (เกินงบ 16.6 ms ของ 60 FPS ถึง **3.5 เท่า**) ทำให้เบราว์เซอร์กระตุกหนักและสะสม GC Pause จากสตริง 413 KB ทุก Tick
- **แนวทางแก้ไข:**
  1. แคชผลลัพธ์ `buildEntityTokenDictionary()` ตาม `world.tick` (หรือแคชราย 30 Tick) แทนการสร้างใหม่ในทุกการเรียก `linkifySimulationText()`
  2. ใส่ `.slice(0, 24)` + ปุ่ม "โหลดเพิ่ม / Pagination" ให้ `measures` (`tradewar`), `flows` (`refugee`), `treaties` และ `archive` (`summit`)
  3. หลีกเลี่ยงการ Re-render หน้าต่างเดิมซ้ำทุก 1 วันหากข้อมูลในหน้าต่างนั้นไม่ได้เปลี่ยนใน Tick นั้น (Dirty-flag หรือ Throttle 5–10 Ticks ที่ความเร็วสูง)

---

### `R2W3-06-05` — `renderFoundersWindowV270`: ฟีดบริษัท 25.8% คลิกดูไม่ได้ (เงียบๆ ดีดกลับบริษัทแรก), ปั้นผู้ถือหุ้นปลอม 60% ให้บริษัทดั้งเดิม, และแสดง Float ทศนิยมยาว

- **ระดับความรุนแรง:** P1
- **หมวดหมู่:** Broken Interaction / Fabricated UI Data / Formatting Defect
- **ไฟล์และบรรทัด:** `src/ui.js:11323-11325, 11347, 11377-11379, 11387, 11393-11404` (`renderFoundersWindowV270`)
- **หลักฐานเชิงประจักษ์จาก Node.js Probe:**
  1. **คลิกการ์ดในฟีดแล้วดีดกลับ `comps[0]` เงียบๆ (`src/ui.js:11323-11325, 11347`)**:
     - `comps` กรองเฉพาะบริษัทที่ยังไม่ล้มละลาย (`!c.bankruptV270`) แต่ `foundedFeed` เก็บประวัติบริษัททั้งหมดรวมถึงบริษัทที่ล้มละลายหรือถูกควบรวมไปแล้ว
     - ที่ **Day 1095**: `FoundedFeed total: 120 | bankrupt/merged comps in feed: 31` (**25.8% ของฟีด**!) เมื่อคลิกการ์ดบริษัทเหล่านี้ บรรทัด `11325` หาไม่เจอใน `comps` จึงดีดกลับไปแสดง `comps[0]` ทันทีโดยไม่มีป้ายสถานะ "ล้มละลายแล้ว / ถูกควบรวมแล้ว"
  2. **ปั้นโครงสร้างผู้ถือหุ้นปลอม 60%/40% (`src/ui.js:11377-11379`)**:
     ```js
     const owners = Array.isArray(selComp.ownersV270) && selComp.ownersV270.length > 0
       ? selComp.ownersV270
       : [{ npcId: selComp.ceoId, pct: 60 }, { fundType: 'INSTITUTIONAL', pct: 40 }];
     ```
     ตรวจสอบบริษัทเริ่มต้นทั้ง 50 แห่งที่ Day 0 (`Company[0]: COMP_TH_DTI, ownersLen: 0`): ทุกแห่งถูก UI ปั้นข้อมูลเท็จว่า CEO ปัจจุบันถือหุ้น **60%** ทั้งที่ใน `engine.js` บริษัทเหล่านั้นไม่มี `ownersV270` (และบางแห่งเป็นรัฐวิสาหกิจ!)
  3. **แสดงตัวเลข Float ดิบไร้การปัดเศษ (`src/ui.js:11387`)**:
     - ที่ Day 1095 พบ **5 บริษัท** ที่ค่า `solvency`, `productivity`, หรือ `capitalB` มีทศนิยมเกิน 2 ตำแหน่งถูกพิมพ์ดิบลง UI (เช่น `82.34129384/100`) เพราะขาด `Math.round(...)` / `.toFixed(2)`
- **ผลกระทบแบบโดมิโน:** ผู้สังเกตการณ์คลิกตรวจสอบบริษัทจากฟีด 1 ใน 4 รายการไม่ได้ผล, เข้าใจผิดว่า CEO รับจ้างของบริษัทยุคเริ่มต้นถือหุ้นใหญ่ 60%, และเห็นเลขทศนิยมยาวหลุดกรอบ
- **แนวทางแก้ไข:** ติดป้ายสถานะ `[ล้มละลาย/ควบรวม]` บนการ์ดใน `foundedFeed` และอนุญาตให้ดูแฟ้มย้อนหลังจาก `world.companies` (รวมบริษัทล้มละลาย) ได้, ลบ Fallback ปลอม 60%/40% ออกแล้วแสดง `"โครงสร้างผู้ถือหุ้นสถาบัน/ดั้งเดิม (ไม่ระบุสัดส่วนรายบุคคล)"`, และจัดรูปตัวเลขด้วย `Math.round()` / `.toFixed(2)`

---

### `R2W3-06-06` — UI ส่งต่อและบิดเบือนข้อมูลจากบั๊ก R2W2 สู่หน้าจอโดยตรง (`Parties:elections` พิมพ์ `"undefined"`, `Shadow:disaster` ฮาร์ดโค้ด `100%`, `Kin` นับผีเป็นสมาชิกที่มีชีวิต 164 ราย)

- **ระดับความรุนแรง:** P1
- **หมวดหมู่:** Cross-Layer Bug Exposure / Misreported Metrics
- **ไฟล์และบรรทัด:**
  - `src/ui.js:11844, 11903-11907` (`renderPartiesWindow` แท็บ `elections`)
  - `src/ui.js:10098` (`renderShadowWindow` แท็บ `disaster` archive)
  - `src/ui.js:10710, 10997` (`renderKinWindow` แท็บ `dynasty` & tab badge)
- **หลักฐานเชิงประจักษ์จาก Node.js Probe:**
  1. **`Parties:elections` แสดงคำว่า `"undefined"` สดกลางฟีดการเลือกตั้งท้องถิ่น (`src/ui.js:11905`)**:
     - ผลสแกน HTML ของ `Parties:elections`: พบ `undefined` **4 จุด** ที่ Day 365 และ **5 จุด** ที่ Day 1095:
       ```text
       สภาท้องถิ่นมีสัดส่วนที่นั่งฝ่ายบริหาร undefined ที่นั่ง ต่อฝ่ายค้าน 22 ที่นั่ง
       ```
       เกิดจากการส่งต่อข้อความจาก `R2W2-03-06` ลง `world.chronicle` แล้ว UI เรนเดอร์ดิบโดยไม่มีการกรองหรือดึงจาก `city.regionalPolitics.regionalParliament.rulingSeats` จริง (ซึ่งจากการตรวจยืนยันว่าทั้ง 474/474 เมืองมี `rulingSeats` จริง)
  2. **`Shadow:disaster` ฮาร์ดโค้ด `"ฟื้นฟูครบ 100%"` ขัดกับค่าจริง 100% (`src/ui.js:10098`)**:
     - โค้ดเขียนตายตัวว่า `• ฟื้นฟูครบ 100%` แต่จากการตรวจ `world.disasterV240.archive` ที่ Day 1095 พบว่า **6/6 คดี (100%)** ปิดแฟ้มที่ `recoveryPct < 100` (เป้าหมายจริงของระบบคือ 95% ตามบรรทัด 10064!)
  3. **`Kin:dynasty` นับยอดตระกูลขัดแย้งกันเองและนับศพเป็น `"สมาชิกที่มีชีวิต"` (`src/ui.js:10710, 10997`)**:
     - ปุ่มแท็บ (`10997`) นับ `Object.keys(kinData.houses).length` = **1,943 ตระกูล** (รวม **191 ตระกูลที่สูญพันธุ์/ไร้สมาชิก**), ขณะที่หัวข้อทำเนียบ (`10746`) แสดง **1,752 ตระกูล**
     - การ์ดตระกูล (`10710`) แสดงป้าย `👥 สมาชิกที่มีชีวิต: ${(h.memberIds || []).length} คน` แต่จากการตรวจ Node.js ที่ Day 1095 พบ **162 จาก 1,752 ตระกูล (9.2%)** มีรหัส NPC ที่ตายแล้วหรือถูก Prune ค้างอยู่ใน `memberIds` รวม **164 ราย** ทำให้ตัวเลข "สมาชิกที่มีชีวิต" สูงเกินจริง
  4. **หมายเหตุการตรวจสอบข้าม R2W2 เพิ่มเติม (Verified UI Side)**:
     - `enacted` vs `enactedLaws` (`R2W2-04-01`): ฝั่ง `src/ui.js` (`9153, 9277, 12028`) อ่าน `enactedLaws` ถูกต้องแล้ว (Day 1095 มี 41 รัฐที่มี `enactedLaws`, 0 รัฐที่มี `enacted`) — บั๊กอยู่ใน `engine.js` ล้วนๆ ทำให้ State Needs V2.7.0 ที่แสดงใน `renderNeedsWindowV270` ไม่มีผลของกฎหมายเลย
     - `internallyDisplacedM` vs `displacedInternalM` (`R2W2-08-02`): ฝั่ง `src/ui.js` (`8962`) อ่าน `refSummary.totalDisplacedInternalM` ถูกต้องแล้ว แต่ State Needs V2.7.0 ใน `renderNeedsWindowV270` แสดงช่องว่างความต้องการต่ำกว่าจริงเพราะ `engine.js` อ่านฟิลด์ผิด
     - `founder.cityId` vs `homeCityId` (`R2W2-10-11`): ฝั่ง `src/ui.js` (`2728, 3019, 6212, 6332`) ใช้ `homeCityId` ถูกต้องแล้ว
- **ผลกระทบแบบโดมิโน:** ผู้เล่นเห็นข้อความ `undefined` กลางหน้าต่างการเมือง, เห็นสถิติตระกูลขัดแย้งกันเองระหว่างแท็บกับเนื้อหา, และเห็นป้ายฟื้นฟู 100% ที่ขัดกับเกณฑ์ 95% ของหน้าจอเดียวกัน
- **แนวทางแก้ไข:** แสดง `${Math.round(d.recoveryPct ?? 95)}%` แทนฮาร์ดโค้ด `100%`, นับ `activeHousesCount` ให้ตรงกันทั้งบนแท็บและในเนื้อหา, กรอง `h.memberIds.filter(id => world.npcs[id]?.alive).length` สำหรับ "สมาชิกที่มีชีวิต", และแก้ต้นเหตุ `R2W2-03-06` ใน `engine.js` ควบคู่กับการแทนที่ `undefined` ใน Chronicle

---

### `R2W3-06-07` — การคงอยู่ของตัวกรองและการเลือกผิดพลาดเมื่อรัฐถูกผนวก/ลี้ภัย หรือพรรคถูกยุบข้าม Tick + เผย Raw Internal ID `COAL_*`

- **ระดับความรุนแรง:** P2
- **หมวดหมู่:** Filter/Selection Persistence Bug / Raw Internal ID Exposure
- **ไฟล์และบรรทัด:**
  - `src/ui.js:9113-9115` (`renderLegislationWindow`), `src/ui.js:11213-11214` (`renderNeedsWindowV270`), `src/ui.js:11698-11700` (`renderPartiesWindow`), `src/ui.js:10661, 10753` (`renderKinWindow`)
  - `src/ui.js:11917, 11920, 11964` (`renderPartiesWindow` แท็บ `web`)
  - `src/ui.js:11880` (`renderPartiesWindow` แท็บ `elections` — Raw ID `coal.id`)
  - `src/ui.js:3011-3014` (`renderNPCMindsView` — NPC ที่ตายแล้วค้างเป็น `selNpc`)
- **หลักฐานเชิงประจักษ์และสาเหตุรากเหง้า:**
  1. **กับดักรัฐลี้ภัย (Exiled State Desync)**: ทั้ง `Needs`, `Legislation`, `Parties`, และ `Kin` กรองรายการ `<option>` ใน Dropdown ด้วย `!s.isExiled` แต่เงื่อนไขตรวจสอบค่าที่เลือกไว้ใน `uiState` เช็คเพียง `world.states[id]` (ซึ่งยังคงเป็น Truthy แม้ว่ารัฐนั้นจะถูกผนวกจน `isExiled === true`!) ส่งผลให้เมื่อรัฐที่กำลังดูอยู่ล่มสลายกลางเกม Dropdown จะดีดไปโชว์รัฐแรกในลิสต์ แต่ข้อมูลด้านล่างยังคงแสดงรัฐที่ลี้ภัยไปแล้ว (หรือแสดง 0 ตระกูลใน `Kin`)
  2. **กับดักพรรคถูกยุบใน `Parties:web` (`11917, 11920`)**: `uiState.partiesWebEntityId` ไม่ถูกตรวจว่ายังอยู่ใน `stParties` หรือไม่ หากพรรคนั้นถูกควบรวม/ยุบข้าม Tick วงกลมตรงกลางกราฟจะโชว์รหัสดิบ `PTY_...` และ Dropdown จะไม่ตรงกับกราฟ
  3. **เปิดเผย Raw Internal ID (`src/ui.js:11880`)**: แสดง `🤝 รัฐบาลผสมปัจจุบัน (${coal ? coal.id : 'รัฐบาลพรรคเดียว'})` ซึ่งพิมพ์รหัสภายในเช่น `COAL_TH_1` ให้ผู้ใช้เห็นโดยตรง
  4. **NPC ที่เสียชีวิตค้างใน `renderNPCMindsView` (`3011-3014`)**: ตารางด้านล่างกรอง `n.alive` แต่การ์ดด้านบนเช็คแค่ `!world.npcs[uiState.dossierNpcId]` ทำให้ตัวละครที่ตายไปแล้วค้างอยู่บนจอโดยไม่อัปเดตหรือไม่มีป้ายแจ้งเตือน
- **แนวทางแก้ไข:** ตรวจ `!world.states[id]?.isExiled` ในทุกตัวเลือกประเทศ, ตรวจ `stParties.some(p => p.id === uiState.partiesWebEntityId)` ก่อนใช้ `focusId`, เปลี่ยน `coal.id` เป็นชื่อ/จำนวนพรรคร่วม (`${coal.partyIds.length} พรรคร่วม`), และตรวจ `world.npcs[uiState.dossierNpcId]?.alive` หรือติดป้าย `💀 เสียชีวิตแล้ว` ใน `renderNPCMindsView`

---

### `R2W3-06-08` — กราฟ Sparkline ล่องหนเมื่อมี 1 จุด, บั๊ก Falsy-Zero (`||`) กลบค่า `0` ใน `Kin`/`Shadow` 5 จุด, และค่าฮาร์ดโค้ด `/500` ที่นั่งและ `60 รัฐ`

- **ระดับความรุนแรง:** P2
- **หมวดหมู่:** Chart Rendering Defect / Falsy-Zero Meter Override / Hardcoded Totals
- **ไฟล์และบรรทัด:**
  - `src/ui.js:11729-11730, 11762-11764` (`renderPartiesWindow` — SVG Sparkline)
  - `src/ui.js:9973` (`renderShadowWindow` — `d.responseScore || 60`)
  - `src/ui.js:10702, 10705` (`renderKinWindow` — `h.prestige || 50`)
  - `src/ui.js:10900, 10901` (`renderKinWindow` — `m.moderateShare || 0.5`)
  - `src/ui.js:10905` (`renderKinWindow` — `m.fighters || 500`)
  - `src/ui.js:10930, 10931` (`renderKinWindow` — `st.securityPostureV250 || 40`)
  - `src/ui.js:9234, 9493` (`renderLegislationWindow` — ฮาร์ดโค้ด `/500` และ `60 รัฐ`)
- **หลักฐานเชิงประจักษ์และสาเหตุรากเหง้า:**
  1. **SVG Sparkline ล่องหนที่ Day 0 และพรรคตั้งใหม่ (`src/ui.js:11730, 11763`)**: เมื่อ `popHistory.length === 1` (ทุกพรรคใน Day 0 และพรรคที่เพิ่งก่อตั้งใหม่) `<polyline points="0,20" />` มีจุดยอดเพียง 1 จุด ซึ่งตามมาตรฐาน SVG จะ **ไม่วาดเส้นหรือจุดใดๆ เลย (กล่องกราฟว่างเปล่า)** และ `<svg width="110" height="28">` ไม่มี `viewBox` ทำให้เมื่อ `popHistory` ครบ 12 เดือน (`x = 110`) ขอบขวาถูก `px-1` ตัดขอบ
  2. **Falsy-Zero (`||`) กลบค่า `0` ที่ถูกต้อง 5 จุด** (คนละจุดกับ `W3-06-12`):
     - `d.responseScore === 0` → โชว์ `60/100` (`9973`)
     - `h.prestige === 0` → โชว์ `50/100` (`10702, 10705`)
     - `m.moderateShare === 0` (กลุ่มสุดโต่ง 100%) → โชว์สายพิราบ `50%` (`10900, 10901`)
     - `m.fighters === 0` (ถูกปราบจนไร้นักรบ) → โชว์ `500 นักรบ` (`10905`)
     - `st.securityPostureV250 === 0` → โชว์ `40/100` (`10930, 10931`)
  3. **ค่าฮาร์ดโค้ดใน `renderLegislationWindow`**: บรรทัด `9234` พิมพ์ `/500 เสียง` ตายตัวแทน `st.parliament?.totalSeats || 500` และบรรทัด `9493` พิมพ์ `(60 รัฐ)` ตายตัวแทน `${statesList.length} รัฐ` (จะผิดทันทีเมื่อเกิดรัฐเอกราชใหม่หรือรัฐถูกผนวก)
- **แนวทางแก้ไข:** สำหรับ Sparkline หาก `popHist.length === 1` ให้วาด `<circle>` หรือเส้นแนวนอน 2 จุด `0,y 110,y` พร้อมกำหนด `viewBox="0 0 112 28"`, เปลี่ยน `||` ทั้ง 5 จุดเป็น `??`, และใช้ค่าไดนามิก `st.parliament?.totalSeats` และ `statesList.length`

---

### `R2W3-06-09` — จุดเสี่ยง Null-Unsafe `.slice()` / `.split()` ที่พร้อมโยน TypeError ใน `renderLegislationWindow` และ `renderKinWindow`

- **ระดับความรุนแรง:** P2
- **หมวดหมู่:** Null-Safety / Potential Runtime Crash
- **ไฟล์และบรรทัด:**
  - `src/ui.js:9296` (`lastEnacted.winnersLabel.slice(0, 42)`)
  - `src/ui.js:9302` (`lastPol.sponsorLabel.slice(0, 45)`)
  - `src/ui.js:10934` (`lastAtk.cityName.split(' (')[0]`)
  - `src/ui.js:10943` (`a.cityName.split(' (')[0]`)
- **หลักฐานเชิงประจักษ์และสาเหตุรากเหง้า:** ทั้ง 4 บรรทัดเรียก `.slice()` หรือ `.split()` บนฟิลด์ข้อความจากข้อมูลประวัติ/เซฟเกมโดยไม่ใส่ Fallback `(str || '')` หากมีการโหลด Save รุ่นก่อนหน้าหรือเหตุการณ์ที่สร้างโดยไม่มี `cityName` / `winnersLabel` / `sponsorLabel` จะโยน `TypeError: Cannot read properties of undefined` และทำลายการเรนเดอร์ทั้งหน้าต่างทันที
- **แนวทางแก้ไข:** เปลี่ยนเป็น `String(lastEnacted.winnersLabel || '-').slice(0, 42)`, `String(lastPol.sponsorLabel || '-').slice(0, 45)`, และ `String(a.cityName || a.cityId || '-').split(' (')[0]`

---

### `R2W3-06-10` — ขาด Empty-State Handling 9 จุด, Entity ไม่ผูก Cross-Link กระจายใน 4 หน้าต่าง, และแสดง Raw English Enum ปนในหน้าจอภาษาไทย

- **ระดับความรุนแรง:** P3
- **หมวดหมู่:** UX Completeness / Missing Empty States & Entity Cross-Links / Localization
- **ไฟล์และบรรทัด:**
  - **ขาดข้อความ Empty State (9 จุด):**
    1. `renderNextGenWindowV270` (`11474` รายชื่อเยาวชนเมื่อว่าง, `11494-11520` ฟีดการตัดสินใจ/ผันตัวที่ Day 0)
    2. `renderLegislationWindow` (`9273` ตาราง `filteredStates` เมื่อค้นหาไม่พบ, `9376` กริด `executivePolicies` เมื่อยังไม่มีนโยบาย)
    3. `renderPartiesWindow` (`12074` `enacted` ว่าง, `12092` `rets` ว่าง, `12113-12136` แท็บ `history` เมื่อ `bansList`/`archiveList`/`partyChron` ว่าง)
    4. `renderKinWindow` (`10757` `houseCardsHtml` เมื่อกรองประเภท+รัฐแล้วไม่พบตระกูล)
    5. `renderNPCMindsView` (`3232` `tbody` เมื่อกรองแล้วพบ 0 คน)
  - **Entity แสดงเป็นข้อความธรรมดาแทน `data-entity-link`:**
    - `renderFoundersWindowV270` (`11393-11402`): ผู้ถือหุ้นบุคคล, ตระกูล, พรรค, และรัฐในตาราง Shareholders คลิกไม่ได้เลย
    - `renderSummitWindow` (`9020-9022`): รัฐต้นทาง เมืองต้นทาง และรัฐเจ้าบ้านในคลื่นผู้ลี้ภัยคลิกไม่ได้
    - `renderShadowWindow` (`10025, 10094, 10290, 10319-10320`): เมืองประสบภัยพิบัติ, รัฐในแฟ้มภัยพิบัติ, รัฐต้นทาง/ปลายทางผู้แปรพักตร์, และรัฐเป้าหมาย/ผู้บงการลอบสังหารคลิกไม่ได้
    - `renderKinWindow` (`10622, 10792, 10799, 10879, 10883, 10906, 10926, 10943`): ชื่อรัฐและเมืองในการ์ดราชวงศ์, ประชามติ, ขบวนการ, ตารางภัยก่อการร้าย, และฟีดเหตุวินาศกรรมคลิกไม่ได้
  - **Raw English Enum ปนในข้อความไทย:** `renderPartiesWindow` (`11797-11799` `taxStance`/`tradeStance`/`migrationStance`, `11872` `p.status`), `renderNextGenWindowV270` (`11481` `educationChoiceV270`, `11484` `y.traits.ideology` เช่น `Welfare-Oriented`), `renderKinWindow` (`10792, 10794, 10881, 10882`), `renderShadowWindow` (`9980, 10167, 10305, 10312`)
- **แนวทางแก้ไข:** เพิ่ม Empty-State Placeholder ให้ครบทั้ง 9 จุด, แปลงชื่อรัฐ/เมือง/บุคคล/บริษัท/พรรค/ตระกูลใน 4 หน้าต่างเป็น `entLink(...)` (พร้อม `bindDynamicDossierLinks`), และเพิ่มตารางแปล Enum ภาษาไทยสำหรับสถานะ/อุดมการณ์ที่แสดงผล

---

## บันทึกยืนยันการไม่แก้ไขไฟล์ (Read-Only Audit Attestation)

- ไม่มีการแก้ไข เพิ่ม หรือลบไฟล์ใดๆ ภายใน `/working_dir/c_e0709140ac013b10/world2026_dev/` ตลอดการตรวจสอบ
- การรัน Node.js Probe ทั้งหมดดำเนินการแบบ In-Memory ผ่านสคริปต์ชั่วคราวใน `/tmp` เท่านั้น
