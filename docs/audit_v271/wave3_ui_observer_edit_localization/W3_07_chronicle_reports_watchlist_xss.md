# รายงานการตรวจสอบเชิงลึก (Wave 3 — Auditor W3-07)
## ระบบ Deep Chronicle, Battle Dossiers, 4-Report System, Entity Auto-Hyperlinking, Watchlist และความปลอดภัย XSS

- **โปรเจกต์เป้าหมาย**: World 2026 v2.7.1 (`/working_dir/c_e0709140ac013b10/world2026_dev/`)
- **วันที่ตรวจสอบ**: 2026-12-10
- **รูปแบบการตรวจสอบ**: Read-Only Static & Runtime Verification (Node.js execution บน `Engine.createInitialWorld(202611717)`)
- **เลนส์หลัก (Core Design Lens)**: Pure Observer & Edit-Only + Strict Neutrality (ห้ามมีค่าเริ่มต้นที่ลำเอียงต่อประเทศใดประเทศหนึ่ง)
- **ขอบเขตไฟล์ที่ตรวจสอบ**:
  - `src/ui.js`: `renderWatchlistWindow` (4886–5656), `buildEntityTokenDictionary` / `linkifySimulationText` / `entLink` (5657–5766), `renderChronicleDeepReportDossierHtmlV220` / Modal (9580–9917), `renderObserverWindow` / 4-Report System (3260–3520), Edit Hub & Text Inputs (1532, 2779, 3054, 4277–4545, 8461, 9258)
  - `src/engine.js`: `watchlistItems` / `trackedEntities` init (3340, 5185–5220, 5835–5900), `compressWorldHistoryAndChronicle` (9890–9945), `generateWorldReportsV200` (12200–12275), `getChronicleDeepReportV220` / `generateSpecialChronicleReportV220` / `ensureChronicleV220` / `resolveEntity` (15680–15760, 16535–16635), v2.6.0 wrapper (36945–37075), v2.7.0 wrapper (40585–40650)

---

## สรุปภาพรวมผลการตรวจสอบ (Executive Summary)

| ระดับความรุนแรง | จำนวน | รหัสรายการ |
| :--- | :---: | :--- |
| **P0 — Critical** (พังทันที / เนื้อหาว่างเปล่า / ช่องโหว่ XSS) | **3** | `W3-07-01`, `W3-07-02`, `W3-07-03` |
| **P1 — High** (ละเมิด Strict Neutrality / ลิงก์เสีย / คอขวดประสิทธิภาพ / ข้อมูลเพี้ยน) | **6** | `W3-07-04`, `W3-07-05`, `W3-07-06`, `W3-07-07`, `W3-07-08`, `W3-07-09` |
| **P2 — Medium** (จับคำย่อยผิดบริบท / Attribution หาย / UX Modal / Edge Cases) | **5** | `W3-07-10`, `W3-07-11`, `W3-07-12`, `W3-07-13`, `W3-07-14` |
| **P3 — Low** (ความซ้ำซ้อนของโครงสร้างข้อมูล / Code Hygiene) | **2** | `W3-07-15`, `W3-07-16` |
| **รวมทั้งหมด** | **16** | `W3-07-01` – `W3-07-16` |

---

## รายละเอียดข้อค้นพบทั้งหมด (Verified Findings)

### `W3-07-01` — โครงสร้าง `rep.perspectives` ของ v2.7.0 ขัดแย้งกับ UI ทำให้หน้า Deep Chronicle กลุ่มชีวิต/ธุรกิจ/ความต้องการพังและว่างเปล่า
- **Severity**: `P0`
- **Category**: Deep Chronicle / Schema Corruption
- **Location**: `src/engine.js:40603-40611`, `src/ui.js:9716-9766`
- **Evidence & Root Cause**:
  - ใน wrapper ของ v2.7.0 (`getChronicleDeepReportV220` ที่ `src/engine.js:40603-40611`) เมื่อข่าวอยู่ในกลุ่ม `['NEEDS', 'BUSINESS_LIFE', 'LIFEPATH', 'NEEDS_ASSESSMENT', 'FOUNDER_SPOTLIGHT', 'GENERATION_REPORT']` โค้ดได้เขียนทับ `rep.perspectives` ด้วย Object ที่เก็บค่าเป็น string ธรรมดาและใช้ชื่อคีย์ผิด:
    ```js
    rep.perspectives = {
      chronicle: "...",
      investigative: "...",
      intelligence: "..."
    };
    ```
  - แต่ฝั่ง UI (`renderChronicleDeepReportDossierHtmlV220` ที่ `src/ui.js:9716, 9761-9763`) คาดหวังโครงสร้าง Object ที่คีย์ชื่อ `chronicle`, `press`, `intel` โดยแต่ละคีย์ต้องมี `{ id, title, paragraphs: string[] }`:
    - `rep.perspectives.press` และ `rep.perspectives.intel` กลายเป็น `undefined` จึงไม่ถูก render ในแท็บมุมมอง
    - `rep.perspectives.chronicle` เป็น `string` ทำให้ `p.title` แสดงคำว่า `undefined` และ `(p.paragraphs || [])` ได้อาร์เรย์ว่าง `[]` (ไม่มีเนื้อหาเลย)
  - ยืนยันผลแล้วด้วยการรัน Node บน `Engine.createInitialWorld(202611717)`
- **Domino Impact**:
  - รายงานเจาะลึกใหม่ทั้งหมดของ v2.7.0 (ทั้ง 6 ประเภท) อ่านไม่ได้ใน Deep Chronicle Modal และ Entity Page (`chronreport:<id>`) ทำให้ฟีเจอร์หลักของ v2.7.0 เสียหายทั้งระบบ
- **Recommended Fix**:
  - แก้ `src/engine.js:40606-40610` ให้สร้าง `rep.perspectives` ตามสัญญาเดิมของ v2.2.0:
    ```js
    rep.perspectives = {
      chronicle: { id: 'chronicle', title: 'พงศาวดารและบริบทเชิงโครงสร้าง', paragraphs: [chronicleText] },
      press: { id: 'press', title: 'รายงานข่าวสืบสวนและภาคสนาม', paragraphs: [investigativeText] },
      intel: { id: 'intel', title: 'บันทึกข่าวกรองและประเมินความเสี่ยง', paragraphs: [intelligenceText] }
    };
    ```
  - เพิ่ม defensive guard ใน `src/ui.js:9755-9765` กรณีได้รับ string ให้ห่อเป็น `{ title: ..., paragraphs: [val] }` อัตโนมัติ

---

### `W3-07-02` — v2.7.0 `generateSpecialChronicleReportV220` พารามิเตอร์และค่าที่คืนไม่ตรงสัญญา ทำให้กดสร้างรายงานพิเศษจากหน้า Chronicle พังทันที (`TypeError`)
- **Severity**: `P0`
- **Category**: Deep Chronicle / Runtime Crash
- **Location**: `src/engine.js:40619-40633`, `src/engine.js:16561`, `src/ui.js:5184`, `src/ui.js:5617`
- **Evidence & Root Cause**:
  - สัญญาเดิมของ `generateSpecialChronicleReportV220` (`src/engine.js:16535`) คือ `(world, formatId, targetUri = null, rngInstance = null)` และคืนค่า `{ ok: true, entry, deepReport }`.
  - แต่ wrapper ใน v2.7.0 (`src/engine.js:40619-40633`) เปลี่ยน signature เป็น `(world, formatId, opts = {})` และทำผิดพลาดพร้อมกัน 4 จุด:
    1. **Null Crash**: เมื่อผู้ใช้กดสร้างรายงานพิเศษ (`NEEDS_ASSESSMENT`, `FOUNDER_SPOTLIGHT`, `GENERATION_REPORT`) จากหน้า Chronicle (`src/ui.js:5617`) โค้ดส่ง `null` เป็นพารามิเตอร์ที่ 3 → ค่า default `opts = {}` ไม่ทำงานกับ `null` → บรรทัด `40621` อ่าน `opts.stateId` ทำให้เกิด `TypeError: Cannot read properties of null (reading 'stateId')` ทันที (ยืนยันแล้วใน Node)
    2. **Ignore `targetUri` & Silent Fallback to `'TH'`**: เมื่อเรียกจาก Watchlist (`src/ui.js:5184`) โค้ดส่ง string URI เช่น `'state:US'` → `('state:US').stateId` เป็น `undefined` → ระบบตกกลับไปใช้ `'TH'` โดยเงียบ (ยืนยันใน Node: ส่ง `'state:US'` แต่ได้รายงานของประเทศไทย)
    3. **Return Shape Mismatch**: คืนค่า `getChronicleDeepReportV220(world, ev)` ตรง ๆ (`hasOk: false, hasEntry: false`) แต่ UI ตรวจ `if (res && res.ok && res.entry)` จึงไม่เคยเปิด Modal หลังสร้างรายงาน
    4. **Drop `rngInstance`**: บรรทัด `40632` เรียก `_origGenSpecialReportV270(world, formatId, opts)` โดยตัดพารามิเตอร์ที่ 4 (`rngInstance`) ทิ้ง ทำลายความ determinism ของรายงานพิเศษประเภทอื่นทั้งหมด
- **Domino Impact**:
  - ปุ่มสร้างรายงานพิเศษกลุ่ม v2.7.0 พังในหน้า Chronicle และเปิด Modal ไม่ได้ใน Watchlist แถมยังทำลาย seed determinism ของระบบรายงาน
- **Recommended Fix**:
  - คง signature เป็น `(world, formatId, targetUri = null, rngInstance = null)`
  - รองรับทั้ง `targetUri` แบบ string (`'state:US'` → แยก `stateId = 'US'`) และแบบ object (`opts?.stateId`) โดยหากไม่ระบุให้เลือกจากรัฐที่ผู้ใช้อยู่/สุ่มตาม `rngInstance` (ห้าม hardcode `'TH'`)
  - คืนค่าในรูปแบบ `{ ok: true, entry: ev, deepReport: getChronicleDeepReportV220(world, ev) }` และส่งต่อ `rngInstance` ครบ 4 อาร์กิวเมนต์ไปยัง `_origGenSpecialReportV270`

---

### `W3-07-03` — ช่องโหว่ Stored XSS และ DOM Attribute-Breakout XSS ทั่วทั้ง UI เนื่องจากไม่มี HTML Escaping
- **Severity**: `P0`
- **Category**: Security / XSS Safety
- **Location**: `src/ui.js:1532, 2779, 3054, 3494, 4277, 4281, 4454, 5060, 5247, 5750, 5764, 7573, 8461, 9258, 9610`
- **Evidence & Root Cause**:
  - จากการตรวจสอบทั้งไฟล์ `src/ui.js` ไม่พบฟังก์ชันกลางสำหรับ HTML escaping (`escapeHtml` / `escHtml` / `sanitize`) เลย มีเพียงการทำ `.replace(/"/g, '&quot;')` เฉพาะจุดเดียวที่ช่องค้นหา Watchlist (`src/ui.js:5083`)
  - ข้อมูลข้อความที่ผู้ใช้ป้อนหรือแก้ไขได้ในเกมถูกแทรกเข้าสู่ `innerHTML` และ HTML attributes โดยตรงโดยไม่ผ่านการ escape:
    1. **Stored XSS ผ่านการสร้างเมืองใหม่บนแผนที่**: `inpNewMapCityName` (`src/ui.js:1532`) → `Engine.createCustomCity(world, { name: customName })` → ชื่อเมืองไหลเข้าสู่ `ev.text` ใน Chronicle, การ์ด Watchlist (`src/ui.js:5247`), ชิป Watchlist (`src/ui.js:5060`), ตัว Auto-Linker (`src/ui.js:5750` แทรก `tk.text` ตรง ๆ), Deep Chronicle (`cd.locationName` ที่ `src/ui.js:9610`), และหัวเรื่อง Entity Page (`resolved.title` ที่ `src/ui.js:7573`) หากชื่อเมืองมีอักขระ HTML เช่น `<`, `>`, `"` จะถูกตีความเป็น markup/event handler ทันที
    2. **Stored XSS ผ่าน Edit Hub**: ฟิลด์ `inpEditNpcFaction` (`4277`), `inpEditNpcIdeology` (`4281`), และ `inpStDoctrine` (`4454`) ถูกเขียนลง state แล้ว render กลับเข้า `value="..."` และหน้าข้อมูลรัฐ/บุคคล/รายงานโดยไม่ escape
    3. **DOM Attribute-Breakout XSS ผ่านช่องค้นหาและ Debug URI**: `inpCityWindowSearch` (`2779`), `inpNpcDirectorySearch` (`3054`), `inpDebugUri` (`3494`), `inpFinanceStateSearch` (`8461`), `inpLegislationGlobalSearch` (`9258`) แทรกค่าลง `value="${...}"` โดยไม่ escape เครื่องหมาย `"` ทำให้การพิมพ์อักขระพิเศษในช่องค้นหาและ re-render สามารถหลุดออกจาก attribute ของ `<input>` ได้
    4. **Unescaped `linkifySimulationText` & `entLink`**: `src/ui.js:5737-5765` ไม่ escape ทั้ง `rawText`, `tk.text`, `tk.uri`, และ `label`
- **Domino Impact**:
  - หากผู้ใช้นำเข้าไฟล์เซฟ (Save JSON) ที่ถูกดัดแปลง หรือพิมพ์สัญลักษณ์ `< > "` ในชื่อเมือง/กลุ่มอำนาจ/ช่องค้นหา จะเกิด HTML/DOM corruption หรือรันสคริปต์ไม่พึงประสงค์ในบริบทของหน้าเว็บได้ทันที
- **Recommended Fix**:
  - สร้างฟังก์ชันกลาง `escapeHtml(str)` (escape `&`, `<`, `>`, `"`, `'`) ไว้ตอนต้นของ `src/ui.js`
  - Escape `rawText` ก่อนเริ่มกระบวนการใน `linkifySimulationText(rawText)` และ escape ทั้ง `uri` และ `label` ใน `entLink()` รวมถึงทุกจุดที่แทรกข้อมูลผู้ใช้/เอนทิตีลง `innerHTML` และ `value="..."`
  - เพิ่มการ sanitize ชื่อเมืองและข้อความจาก Edit Hub ก่อนบันทึกลง `world` และตอนโหลด Save JSON

---

### `W3-07-04` — ละเมิดหลัก Strict Neutrality: ค่าเริ่มต้นของ Watchlist, Tracked Entities, Initial Chronicle และ Fallback ผูกติดกับประเทศไทย (`TH`)
- **Severity**: `P1`
- **Category**: Core Design Lens / Strict Neutrality Violation
- **Location**: `src/engine.js:3340, 5191-5199, 16571-16576, 36957, 37027, 40604, 40621`, `src/ui.js:3475, 3494, 5182, 5775`
- **Evidence & Root Cause**:
  - ตรวจสอบจาก `Engine.createInitialWorld(202611717)` และโค้ดโดยตรง พบค่าเริ่มต้นที่ลำเอียงต่อประเทศไทย (`TH`) หลายจุดขัดกับหลัก Pure Observer & Strict Neutrality:
    1. `world.trackedEntities` (`src/engine.js:5191-5199`): ถูก pre-fill ไว้ 5 รายการ โดย **4 ใน 5 เป็นของไทย** (`'state:TH'`, `'army:ARMY_TH_1'`, `'city:CITY_TH_BKK'`, `'ship:SHIP_TH_CHAKRI'`, เหลือเพียง `'carrier:CSG_US_FORD'`)
    2. `world.watchlistItems` (`src/engine.js:3340`): ถูก pre-fill ไว้ 6 รายการ โดย **5 ใน 6 เป็นของไทย** (`TH`, `CITY_TH_BKK`, `CITY_TH_CNX`, `NPC_1001`, `NPC_1003` + `CSG_US_FORD`)
    3. `world.watchlist` (`src/engine.js:5190+`): ถูก pre-fill ด้วย `['TH', 'CITY_TH_BKK', 'CSG_US_FORD']` (**2 ใน 3 เป็นของไทย**)
    4. `ensureChronicleV220` (`src/engine.js:16571-16576`): สร้างข่าวเริ่มต้น 6 ชิ้น โดย **3 ชิ้นเป็นของไทย** (`state:TH`, `state:TH`, `city:CITY_TH_BKK`)
    5. Hardcoded `'state:TH'` / `'TH'` Fallback กระจายอยู่ใน UI และ Engine: `src/ui.js:3475, 3494` (`debugInspectUri || 'state:TH'`), `src/ui.js:5182` (Special Report fallback `'state:TH'`), `src/ui.js:5775` (`currentEntityUri || 'state:TH'`), และ `src/engine.js:36957, 37027, 40604, 40621`
- **Domino Impact**:
  - ผู้สังเกตการณ์เปิดเกมขึ้นมาเห็นโลกหมุนรอบประเทศไทยทั้งใน Watchlist, ข่าวหน้าแรก, และหน้า Entity เริ่มต้น ขัดต่อปรัชญา "ผู้สังเกตการณ์กลาง (Pure Neutral Observer)" ที่ทุกประเทศในโลกต้องเท่าเทียมกัน
- **Recommended Fix**:
  - เริ่มต้น `world.trackedEntities = []`, `world.watchlistItems = []`, `world.watchlist = []` ให้ว่างเปล่า (หรือให้ผู้ใช้เลือกปักหมุดเองจากหน้า Watchlist/แผนที่ พร้อมปุ่ม Quick-Pin แบบเป็นกลาง เช่น Top-5 มหาอำนาจตาม GDP หรือสุ่มตาม seed)
  - เปลี่ยนหน้า Entity เริ่มต้น (`currentEntityUri`) และ `debugInspectUri` เป็น `'world:WORLD'`
  - เปลี่ยน initial chronicle seed และ fallback ทั้งหมดให้เลือกแบบเป็นกลาง (ตาม seed หรือเรียงตามเหตุการณ์จริงในโลก) โดยไม่มี hardcoded `'TH'`

---

### `W3-07-05` — โครงสร้าง `rep.quotes` ของ v2.6.0 ไม่ตรงกับ UI ทำให้รายงานการเมือง/เลือกตั้งแสดง `undefined — undefined`
- **Severity**: `P1`
- **Category**: Deep Chronicle / Schema Mismatch
- **Location**: `src/engine.js:36982-36993`, `src/ui.js:9776-9788`
- **Evidence & Root Cause**:
  - ใน wrapper ของ v2.6.0 (`src/engine.js:36982-36993`) สำหรับข่าวหมวดการเมือง (`['PARTY', 'NATIONAL_ELECTION', 'COALITION', 'ELECTION_NIGHT', 'PARTY_BACKROOM', 'COALITION_TALKS']`) โค้ดสร้างอาร์เรย์ `rep.quotes` ด้วยฟิลด์ `{ speaker, role, text }`.
  - แต่ UI (`src/ui.js:9776-9788`) อ่านฟิลด์ `{ speakerName, speakerRole, stance, quoteText }`:
    - `${q.speakerName} — ${q.speakerRole}` → แสดงผลเป็น `undefined — undefined`
    - badge `${q.stance}` → แสดงคำว่า `undefined`
    - `linkifySimulationText(q.quoteText)` → ได้ค่าว่าง `""` ทำให้กล่องคำพูดว่างเปล่าทั้งบล็อก
  - ยืนยันผลแล้วใน Node
- **Domino Impact**:
  - บทสัมภาษณ์และคำแถลงการณ์ในรายงานการเลือกตั้ง/จัดตั้งรัฐบาลทั้งหมดพังและแสดงคำว่า `undefined` ให้ผู้ใช้เห็นโดยตรง
- **Recommended Fix**:
  - แก้ `src/engine.js:36982-36993` ให้ใช้ฟิลด์มาตรฐาน `{ speakerName, speakerRole, stance, quoteText, speakerUri }` ให้ตรงกับ v2.2.0
  - เพิ่ม fallback mapping ใน `src/ui.js:9776-9788` (`q.speakerName || q.speaker || '-'`, `q.speakerRole || q.role || ''`, `q.quoteText || q.text || ''`)

---

### `W3-07-06` — ลิงก์แนวรบ (`front:<id>`) ใน 4-Report System (Military Report) เสียทั้งหมดและเด้งกลับไปหน้า `world:WORLD`
- **Severity**: `P1`
- **Category**: 4-Report System / Broken Navigation
- **Location**: `src/ui.js:3399`, `src/engine.js:16590-16635`
- **Evidence & Root Cause**:
  - ในรายงานการทหาร (`renderObserverWindow` ที่ `src/ui.js:3399`) แนวรบสงครามถูกสร้างเป็นลิงก์ `entLink('front:' + fr.id, ...)`
  - แต่จากการทดสอบใน Node ด้วย `Engine.resolveEntity(w, 'front:FRONT_TEST_1')` พบว่าผลลัพธ์คืนค่า `{ uri: 'world:WORLD', title: 'โลกจำลอง World 2026' }` เนื่องจากฟังก์ชัน `resolveEntity()` ไม่มี handler สำหรับ prefix `front:` จึงตกลงไปที่ fallback สุดท้าย (`world:WORLD`)
- **Domino Impact**:
  - ผู้ใช้ที่คลิกดูรายละเอียดแนวรบจากรายงานการทหารไม่สามารถเข้าดูข้อมูลสงครามหรือแนวรบได้ แต่กลับถูกพากลับไปหน้าภาพรวมโลกทุกครั้ง
- **Recommended Fix**:
  - เปลี่ยนลิงก์ใน `src/ui.js:3399` ให้ชี้ไปยังสงครามที่แนวรบนั้นสังกัด (`war:${w.id}`) หรือเพิ่ม handler `type === 'front'` ใน `Engine.resolveEntity()` ที่ค้นหาแนวรบจาก `world.wars[].fronts` และเปิดหน้าข้อมูลแนวรบ/สงครามที่ถูกต้อง

---

### `W3-07-07` — คอขวดประสิทธิภาพใน `linkifySimulationText()` (สแกน 5,001 Tokens แบบเส้นตรง) ทำให้หน้า Chronicle กระตุก/ค้าง
- **Severity**: `P1`
- **Category**: Entity Auto-Hyperlinker / Performance Bottleneck
- **Location**: `src/ui.js:5663-5761`, `src/ui.js:5460-5610`
- **Evidence & Root Cause**:
  - `buildEntityTokenDictionary()` (`src/ui.js:5663-5735`) สร้างอาร์เรย์พจนานุกรมขนาด **5,001 tokens** (60 รัฐ, 474 เมือง, 2,884 NPCs, 202 เรือ, 120 กองทัพ, 121 ค่าย, 6 กองเรือบรรทุกเครื่องบิน, 50 บริษัท, ยุทโธปกรณ์ และนโยบาย)
  - ทุกครั้งที่เรียก `linkifySimulationText(rawText)` โค้ดวน `for` ครบ 5,001 รอบแล้วเรียก `working.indexOf(tk.text)` และ `working.split(tk.text).join(ph)`
  - ขณะที่หน้า `renderChronicleView()` (`src/ui.js:5460-5610`) render ข่าวทั้งหมดโดย**ไม่มี pagination cap** (ต่างจาก Watchlist ที่จำกัดไว้ที่ `watchLimit = 150`)
  - วัดประสิทธิภาพจริงใน Node บน 480 รายการข่าวใช้เวลา **332 ms** เฉพาะการประมวลผลสตริง (บนเบราว์เซอร์เมื่อรวมการ parse HTML + DOM layout ของปุ่มหลายพันปุ่ม จะบล็อก main thread > 500–800 ms)
- **Domino Impact**:
  - ทุกครั้งที่เปิดแท็บ Chronicle หรือกรองข่าว หน้าจอจะหน่วง/ค้างชัดเจน และจะแย่ลงเรื่อย ๆ เมื่อมี NPC/บริษัท/สงครามเพิ่มขึ้นระหว่างเล่นระยะยาว
- **Recommended Fix**:
  - เปลี่ยนจากการวน `indexOf` 5,001 รอบ เป็นโครงสร้าง **Aho-Corasick / Trie** หรือ **Compiled Regex** (สร้างครั้งเดียวเมื่อ cache อัปเดต) พร้อม map `tokenText -> uri` ซึ่งลดความซับซ้อนจาก $O(N \times T)$ เหลือ $O(N)$
  - เพิ่ม pagination / virtual limit (เช่น แสดงครั้งละ 60–100 ข่าว พร้อมปุ่ม "โหลดเพิ่ม") ใน `renderChronicleView()` และ cache ผลลัพธ์ `linkifySimulationText` ตาม `(ev.id, _cachedLinkTick)`

---

### `W3-07-08` — Watchlist จัดการรัฐที่ถูกควบรวมและ NPC ที่เสียชีวิต/ถูกลบไม่ถูกต้อง (เด้งเป็น `world:WORLD`, นับ Ghost Count, ไม่แจ้งว่าเสียชีวิต)
- **Severity**: `P1`
- **Category**: Watchlist / Entity Lifecycle Integrity
- **Location**: `src/ui.js:5060, 5260-5297, 5370-5373, 5408`, `src/engine.js:5857-5890`
- **Evidence & Root Cause**:
  1. **Deleted/Unified Entity in `trackedEntities`**: เมื่อรัฐถูกควบรวม (`delete world.states[id]`) หรือ NPC ถูกเก็บกวาด (`delete world.npcs[id]`) ฟังก์ชัน `Engine.resolveEntity(world, 'state:DELETED')` และ `resolveEntity(world, 'person:PURGED')` คืนค่า `world:WORLD` (`title: 'โลกจำลอง World 2026'`) แทน `null` → ชิปใน Watchlist (`src/ui.js:5060`) และแท็บ Tracked (`src/ui.js:5370-5373`) จึงแสดงชื่อเป็น `🏛️ โลกจำลอง World 2026` โดยไม่รู้ว่าเอนทิตีเดิมหายไปแล้ว คลิกแล้วเปิดหน้า World และไม่เจอข่าวใด ๆ
  2. **Ghost Count ใน `world.watchlistItems`**: เมื่อรายการที่ปักหมุดถูกลบออกจาก `world`, `cardsHtml` (`src/ui.js:5297`) คืนค่า `''` เงียบ ๆ แต่ตัวเลขบน badge ของแท็บ (`src/ui.js:5408`) ยังนับ `world.watchlistItems.length` เดิม ทำให้ตัวเลขบนแท็บไม่ตรงกับจำนวนการ์ดที่แสดงจริงและไม่มีทางลบรายการผีออกได้จาก UI
  3. **Dead NPC ไม่มีสถานะแจ้งเตือน**: ใน Watchlist card สำหรับ NPC (`src/ui.js:5260-5278`) ไม่มีการตรวจสอบ `n.alive === false` ทำให้ NPC ที่เสียชีวิตแล้ว (แต่ยังไม่ถูก purge) ยังแสดงผลเหมือนมีชีวิตอยู่ปกติ
- **Domino Impact**:
  - เมื่อโลกดำเนินไปหลายสิบปี รัฐถูกผนวกรวมและผู้นำเสียชีวิต Watchlist จะเต็มไปด้วยชิปปลอม `โลกจำลอง World 2026`, การ์ดผีที่กดเอาออกไม่ได้, และ NPC ที่ตายแล้วแต่ดูเหมือนยังดำรงตำแหน่ง
- **Recommended Fix**:
  - เพิ่ม flag หรือฟังก์ชัน `Engine.entityExists(world, uri)` (หรือให้ `resolveEntity` คืน `notFound: true` แทนการ fallback เงียบ ๆ เป็น `world:WORLD`)
  - ใน Watchlist แสดงสถานะ `[สิ้นสภาพ / ถูกผนวก]` หรือ `[เสียชีวิต]` พร้อมปุ่มถอนหมุด (Unpin) ที่ทำงานได้เสมอ และหัก/กรอง ghost items ออกจากตัวนับ badge (หรือ auto-prune พร้อมบันทึก log)

---

### `W3-07-09` — เมื่อ `world.chronicle` ถูกบีบอัดหรือตัดทิ้ง การเปิด Deep Chronicle เก่าจะแอบแสดงข่าวล่าสุดที่ไม่เกี่ยวข้องแทน
- **Severity**: `P1`
- **Category**: Deep Chronicle / Compression & Archive Fallback Bug
- **Location**: `src/engine.js:1624-1625, 2942-2943, 9898-9911, 15704`
- **Evidence & Root Cause**:
  - ระบบมีการจำกัดขนาด `world.chronicle` หลายชั้น: `compressWorldHistoryAndChronicle` (`src/engine.js:9898-9911`) ตัดข่าวที่เกินอันดับ 360 เมื่อยาวเกิน 420, `addChronicle` (`1624-1625`) ตัดที่ 480, และ Save Export (`2942-2943`) ตัดเหลือ 100 รายการ
  - เมื่อผู้ใช้คลิกลิงก์ `chronreport:<oldId>` ของข่าวที่ถูกตัดทิ้งไปแล้ว (เช่น จากลิงก์ที่อ้างอิงในหน้าประวัติรัฐ/สงคราม หรือ URL เดิม) บรรทัด `src/engine.js:15704` ใน `getChronicleDeepReportV220` ทำ:
    ```js
    if (!ev) ev = (world.chronicle || [])[0];
    ```
  - แทนที่จะแจ้งว่าข่าวต้นฉบับถูกบีบอัด/เก็บถาวรแล้ว ระบบกลับดึงข่าวล่าสุดอันดับ 0 มาแสดงแทนอย่างเงียบ ๆ
- **Domino Impact**:
  - ผู้ใช้คลิกอ่านข่าวสงครามเมื่อ 5 ปีก่อน แต่กลับได้อ่านข่าวเศรษฐกิจของวันนี้โดยไม่มีคำเตือน ทำให้เข้าใจผิดว่าข้อมูลประวัติศาสตร์เสียหายหรือเชื่อมโยงผิด
- **Recommended Fix**:
  - เปลี่ยน `src/engine.js:15704` ให้เมื่อ `eventOrId` ถูกส่งมาเป็น ID แต่หาไม่เจอใน `world.chronicle` ให้ค้นหาใน `world.chronicleArchive` / `world.compressedChronicle` ก่อน หากไม่มีจริงให้คืน `{ archived: true, notFound: true, requestedId }` เพื่อให้ UI แสดงข้อความแจ้งเตือนชัดเจนว่า *"รายงานฉบับนี้ถูกบีบอัดหรือพ้นช่วงจัดเก็บแล้ว"*

---

### `W3-07-10` — `linkifySimulationText()` ไม่มี Word-Boundary Check ทำให้จับคำย่อยผิดบริบทภายในคำอื่น
- **Severity**: `P2`
- **Category**: Entity Auto-Hyperlinker / Partial Substring Matching
- **Location**: `src/ui.js:5743-5755`
- **Evidence & Root Cause**:
  - `buildEntityTokenDictionary()` สร้าง token ความยาว 3–4 ตัวอักษรไว้ถึง **64 รายการ** (เช่น `USA`, `Rome`, `IND`, `CHN`, `THA`, `CAN`, `POL`, `BRA`, `ARG`, `TUR`, `AUS`, `ESP`, `HQ9B`, `F35A`)
  - `linkifySimulationText()` ใช้ `working.indexOf(tk.text)` และ `working.split(tk.text).join(ph)` โดยไม่ตรวจสอบขอบคำ (word boundary)
  - ทดสอบยืนยันแล้วใน Node กับประโยค `"กองกำลัง USAF และ Romeo Squad ปฏิบัติการใน INDONESIA"` → ตัว Linkifier ตัดกลางคำและแปลงเป็นลิงก์ผิดทั้งหมด 3 จุด:
    - `USAF` → จับ **`USA`** (`state:US`) เหลือตัว `F` ลอย
    - `Romeo` → จับ **`Rome`** (`city:CITY_EU_ROM`) เหลือตัว `o` ลอย
    - `INDONESIA` → จับ **`IND`** (`state:IN` ประเทศอินเดีย!) เหลือ `ONESIA` ลอย
- **Domino Impact**:
  - รายงานข่าวและเอกสารการรบที่มีรหัสภาษาอังกฤษหรือชื่อเฉพาะ (เช่น `USAF`, `INDONESIA`, `CANADA`, `POLICE`) ถูกหั่นคำกลางคันและเชื่อมโยงไปยังประเทศ/เมืองผิดแห่ง ทำให้เสียความน่าเชื่อถือและอ่านยาก
- **Recommended Fix**:
  - สำหรับ token ที่เป็น ASCII/ตัวอักษรละติน ให้บังคับตรวจขอบคำด้วย regex boundary `(?<![A-Za-z0-9_])TOKEN(?![A-Za-z0-9_])` (ไม่จับถ้าหน้าหรือหลังติดตัวอักษร/ตัวเลข)
  - สำหรับ `s.shortName` (รหัสประเทศ 3 ตัวอักษร เช่น `USA`, `IND`, `CAN`, `POL`) ให้จำกัดการจับเฉพาะเมื่ออยู่โดด ๆ หรืออยู่ในวงเล็บ/คั่นด้วยช่องว่าง

---

### `W3-07-11` — ข้อมูล Attribution ของ v2.7.0 (`bylineThV270`, `motiveThV270`, `actorIdV270`) ถูกสร้างใน Engine แต่ UI ไม่เคยนำมาแสดงผล
- **Severity**: `P2`
- **Category**: Deep Chronicle / Missing Attribution
- **Location**: `src/engine.js:40595-40602`, `src/ui.js:9586-9831`
- **Evidence & Root Cause**:
  - `src/engine.js:40595-40602` แนบข้อมูลแหล่งข่าว/ผู้รายงานและแรงจูงใจ (`bylineThV270`, `motiveThV270`, `actorIdV270`) ลงใน object `rep` ของรายงานเจาะลึกทุกฉบับ
  - แต่จากการค้นหาด้วย `grep` ทั่วทั้ง `src/ui.js` พบ **0 รายการ** — `renderChronicleDeepReportDossierHtmlV220` (`src/ui.js:9586-9831`) ไม่เคยอ่านหรือ render ฟิลด์ทั้ง 3 นี้เลย
- **Domino Impact**:
  - ข้อมูล Q1 Actor Attribution ที่ออกแบบมาเพื่อบอกผู้ใช้ว่าใครเป็นผู้รายงาน/ผู้กระทำ และมีแรงจูงใจอะไร ถูกทิ้งเปล่าไม่ปรากฏในหน้าอ่านข่าวเจาะลึก
- **Recommended Fix**:
  - เพิ่มบล็อกแสดง Byline / Attribution ในส่วนหัวของ `renderChronicleDeepReportDossierHtmlV220` (`src/ui.js:9720-9736`) โดยแสดง `rep.bylineThV270`, `rep.motiveThV270`, และลิงก์ไปยัง `person:${rep.actorIdV270}` (เมื่อมี `actorIdV270` และผ่านการ `escapeHtml`)

---

### `W3-07-12` — `buildEntityTokenDictionary()` มีปัญหา Same-Tick Cache ค้าง, ลิงก์ไปยังเอนทิตีที่ตาย/ถูกทำลาย และจำกัดแค่ 10 ลิงก์ต่อย่อหน้า
- **Severity**: `P2`
- **Category**: Entity Auto-Hyperlinker / Cache Staleness & Coverage
- **Location**: `src/ui.js:5663-5755`
- **Evidence & Root Cause**:
  1. **Same-Tick Cache Staleness (`src/ui.js:5664`)**: `_cachedLinkTick === world.tick` ไม่ถูก invalidate เมื่อผู้ใช้สร้างเมืองใหม่ (`createCustomCity`) หรือเมื่อรัฐถูกควบรวม/ลบระหว่างที่เกมหยุด (Paused) หรือภายใน tick เดียวกัน ทำให้เมืองใหม่ไม่ถูกทำลิงก์ หรือลิงก์ยังชี้ไปยัง `state:<id>` ที่ถูกลบไปแล้ว
  2. **Dead/Destroyed Entities**: ใน `src/ui.js:5684-5709` มีการกรอง `n.alive` เฉพาะ NPC (`5713`) แต่ไม่ได้กรองเรือที่จมแล้ว (`sh.status === 'sunk'` / `sh.hp <= 0`), กองทัพที่ถูกยุบ, หรือค่ายที่ถูกทำลายออกจากพจนานุกรม
  3. **Hard 10-Token Cap (`src/ui.js:5753`)**: คำสั่ง `if (placeholders.length >= 10) break;` ตัดการทำลิงก์ทันทีเมื่อเจอครบ 10 เอนทิตีแรก ทำให้รายงาน Deep Chronicle หรือ Battle Dossier ที่ยาวและเอ่ยถึงหลายประเทศ/กองทัพมีลิงก์ขาดหายช่วงครึ่งหลัง
- **Domino Impact**:
  - เอนทิตีสำคัญในช่วงท้ายของรายงานยาวคลิกไม่ได้ และเมืองที่ผู้ใช้เพิ่งสร้างขณะหยุดเวลาจะไม่เชื่อมโยงลิงก์จนกว่าจะกดเดินเวลาข้าม tick
- **Recommended Fix**:
  - เพิ่มฟังก์ชัน `invalidateEntityLinkCache()` แล้วเรียกเมื่อมีการสร้าง/แก้ไข/ลบเอนทิตีใน Edit Hub หรือควบรวมรัฐ
  - กรองสถานะเอนทิตีที่ถูกทำลาย/ไม่พร้อมใช้งาน (หรือติด badge แจ้งสถานะแทนการลิงก์ผิด)
  - เพิ่มเพดานลิงก์จาก 10 เป็น 30–50 (เมื่อเปลี่ยนไปใช้ Trie/Regex แล้วจะไม่กระทบความเร็ว)

---

### `W3-07-13` — Deep Chronicle Modal เสี่ยง Null Dereference เมื่อ Chronicle ว่าง และปิดด้วยปุ่ม `Escape` ไม่ได้
- **Severity**: `P2`
- **Category**: Deep Chronicle Modal / UX & Stability
- **Location**: `src/ui.js:9833-9915`
- **Evidence & Root Cause**:
  1. **Null Dereference (`src/ui.js:9892`)**: เมื่อ `world.chronicle` ว่างเปล่า `currentRep` จะเป็น `null` แต่ปุ่ม `#btnOpenChronReportAsEntityPage` ยังถูก bind event และอ่าน `currentRep.id` โดยตรงโดยไม่เช็ค `if (!currentRep) return;` ทำให้เกิด `TypeError` หากผู้ใช้กดปุ่ม
  2. **Missing Escape Key Handler (`src/ui.js:9833-9915`)**: Modal รองรับเฉพาะการคลิกปุ่มปิด (`#btnCloseChronicleDeepModal`) หรือคลิกฉากหลัง (backdrop) แต่ไม่มี `keydown` listener สำหรับปุ่ม `Escape`
- **Domino Impact**:
  - ขัดกับมาตรฐาน UX ของ Modal ที่ควรปิดด้วย `Escape` ได้ และอาจโยน error บน console หากเปิด Modal ในสถานะที่ยังไม่มีข่าว
- **Recommended Fix**:
  - เพิ่ม guard `if (!currentRep || !currentRep.id) return;` ที่ `src/ui.js:9892` และซ่อน/ปิดใช้งานปุ่มเปิด Entity Page เมื่อไม่มีรายงาน
  - ผูก `keydown` listener สำหรับ `e.key === 'Escape'` เมื่อเปิด Modal และถอด listener ออกใน `closeChronicleDeepReportModalV220()`

---

### `W3-07-14` — ลิงก์ `faction:<name>` ใน Political Report ไม่ระบุ `stateId` (ชนกันข้ามรัฐ) และไม่ Escape Attribute
- **Severity**: `P2`
- **Category**: 4-Report System / URI Ambiguity & Attribute Safety
- **Location**: `src/ui.js:3344, 5764`
- **Evidence & Root Cause**:
  - ใน Political Report (`src/ui.js:3344`) การสร้างลิงก์กลุ่มอำนาจ/พรรคใช้รูปแบบ `entLink(\`faction:${f.name}\`, f.name, ...)` โดยไม่ได้แนบ `stateId` ลงใน URI
  - หากสองประเทศมีกลุ่มอำนาจชื่อเดียวกัน (เช่นกลุ่มอนุรักษ์นิยม/กลุ่มทหารชื่อซ้ำ) `resolveEntity` จะคืนค่ากลุ่มแรกที่พบเสมอแทนที่จะเป็นกลุ่มของประเทศนั้น ๆ นอกจากนี้หาก `f.name` (ซึ่งแก้ไขได้ผ่าน `inpEditNpcFaction`) มีเครื่องหมาย `"` จะทำให้ attribute `data-entity-link="..."` แตกทันที
- **Domino Impact**:
  - คลิกกลุ่มการเมืองของประเทศหนึ่งอาจเปิดหน้าข้อมูลของอีกประเทศหนึ่ง และเสี่ยง markup พังเมื่อชื่อกลุ่มมีเครื่องหมายคำพูด
- **Recommended Fix**:
  - ใช้รูปแบบ URI ที่ระบุรัฐชัดเจน เช่น `faction:${st.id}:${encodeURIComponent(f.name)}` (พร้อมรองรับ fallback รูปแบบเดิมใน `resolveEntity`) และ escape attribute ทุกครั้งใน `entLink()`

---

### `W3-07-15` — โครงสร้างข้อมูล Watchlist ซ้ำซ้อน 3 ชุด และ `watchEventsForUri()` เขียนทับ `world.trackedEntities` ชั่วคราวในลูป
- **Severity**: `P3`
- **Category**: Watchlist / Architecture & State Mutation Hygiene
- **Location**: `src/engine.js:3340, 5191-5199`, `src/ui.js:4981-4985, 5371`
- **Evidence & Root Cause**:
  - มีโครงสร้างข้อมูลที่ทำหน้าที่ซ้ำซ้อนกัน 3 ตัวใน `world`: `world.watchlist` (legacy array ที่ไม่ได้ใช้ render หลักแล้ว), `world.watchlistItems` (Pinned Cards), และ `world.trackedEntities` (Tracked URIs)
  - ฟังก์ชัน `watchEventsForUri(uri)` (`src/ui.js:4981-4985`) ใช้วิธีเขียนทับ `world.trackedEntities = [uri]` ชั่วคราวภายใน `try/finally` เพื่อหลอกให้ `Engine.getTrackedChronicleEvents(world, limit)` กรองข่าวให้ทีละตัว และถูกเรียกวนในลูปของทุกเอนทิตีที่ติดตาม (`src/ui.js:5371`)
- **Domino Impact**:
  - ทำให้โค้ดบำรุงรักษายาก มีความเสี่ยง state ไม่ตรงกัน (desync) ระหว่าง Pinned Cards กับ Tracked Entities และมี overhead จากการวนสแกน `world.chronicle` ซ้ำหลายรอบต่อหนึ่งการ render
- **Recommended Fix**:
  - รวมศูนย์เป็น Single Source of Truth เดียว (เช่น `world.trackedEntities` ที่เก็บ `{ uri, note, pinned }` พร้อม migration layer จากไฟล์เซฟเก่า)
  - เพิ่มพารามิเตอร์ optional `filterUris` ให้ `Engine.getTrackedChronicleEvents(world, limit, filterUris)` เพื่อไม่ต้อง mutate `world.trackedEntities` ระหว่างการอ่านข้อมูล

---

### `W3-07-16` — `linkifySimulationText()` ใช้ Placeholder คงที่ (`__ENTLNK_0__`) เสี่ยงชนกับข้อความต้นฉบับ
- **Severity**: `P3`
- **Category**: Entity Auto-Hyperlinker / Placeholder Collision
- **Location**: `src/ui.js:5748, 5758`
- **Evidence & Root Cause**:
  - `linkifySimulationText()` แทนที่คำที่จับได้ด้วยสตริงคงที่ `__ENTLNK_${placeholders.length}__` แล้วแทนกลับด้วย `.split(\`__ENTLNK_${j}__\`).join(placeholders[j])`
  - หากข้อความต้นฉบับ (เช่น ชื่อเมืองหรือบันทึกที่ผู้ใช้กรอก) มีคำว่า `__ENTLNK_0__` อยู่ก่อนแล้ว ข้อความนั้นจะถูกแทนที่ด้วยปุ่มลิงก์ของเอนทิตีแรกโดยไม่ได้ตั้งใจ
- **Domino Impact**:
  - ผลกระทบต่ำในสถานการณ์ทั่วไป แต่เป็นช่องโหว่เชิงตรรกะของ string-replacement pipeline
- **Recommended Fix**:
  - เมื่อเปลี่ยนไปใช้ single-pass Tokenizer / Regex / Aho-Corasick ตามข้อเสนอใน `W3-07-07` ปัญหา placeholder collision จะหมดไปโดยสมบูรณ์ (หรือใช้ sentinel ที่เป็นอักขระควบคุม Unicode ที่ถูก strip ออกก่อนแล้ว)
