# รายงานการตรวจสอบ (Audit Report) — W3-03: Dedicated Entity Pages Part 1 (World, State, City, Person)

- **โครงการ**: World 2026 v2.7.1 (`/working_dir/c_e0709140ac013b10/world2026_dev/`)
- **ผู้ตรวจสอบ**: Auditor W3-03 (Read-Only Audit)
- **วันที่ตรวจสอบ**: 2026-12-10
- **กรอบการตรวจสอบหลัก (Core Design Lens)**: Pure Observer & Edit-Only + Strict Neutrality (ห้ามมี `'TH'` fallback หรือ protagonist badge)
- **ขอบเขตโค้ดที่ตรวจ**:
  - `src/ui.js`: `renderDedicatedEntityPage` — World Page (`5767–5892`), State Page (`5893–6205`), City Page (`6206–6326`), Person/Commander Page (`6327–6489`), Inline Edit & Router Header/Handlers (`7540–7646`)
  - `src/ui.js`: `uiState` & Entity Navigation / Back-Stack (`12–190`, `260–275`), `bindNpcProfileTabsV270` & `renderNpcProfileTabsV270` (`11063–11206`)
  - `src/engine.js`: ตรวจเทียบ runtime schema จริงของ `world.states`, `world.cities`, `world.npcs`, `resolveEntity`, `getEntityBreadcrumbs`, `createCustomCity`, `executeStateUnification`, `ensurePoliticalSimulationV200`, `ensureGlobalFinanceAndCurrencyV210`

---

## สรุปภาพรวม (Executive Summary)

| ระดับความรุนแรง | จำนวน | รายการ ID |
|---|---:|---|
| **P0 (Critical / Crash)** | **1** | `W3-03-01` |
| **P1 (High / Broken Data & Core Lens)** | **5** | `W3-03-02`, `W3-03-03`, `W3-03-04`, `W3-03-05`, `W3-03-06` |
| **P2 (Medium / Graph, Edge Cases & Accuracy)** | **4** | `W3-03-07`, `W3-03-08`, `W3-03-09`, `W3-03-10` |
| **P3 (Low / UX & Localization Polish)** | **2** | `W3-03-11`, `W3-03-12` |
| **รวมทั้งหมด** | **12** | `W3-03-01` – `W3-03-12` |

### ผลการตรวจ Pure Observer & Edit-Only (Leftover Command Buttons)
- **ผ่าน (0 ปุ่มคำสั่งตกค้าง)**: ตรวจสอบ `<button>` ทุกตัวใน World Page, State Page, City Page, Person Page และแถบ Top Router Bar แล้ว ไม่พบปุ่มสั่งการ/บังคับรัฐหรือตัวละครหลงเหลือ (มีเพียงปุ่มนำทาง `data-entity-link`, `data-jump-main-tab="finance"`, `data-open-family-tree`, `btnToggleTrackEntity` และปุ่ม Inline Edit ที่ตรงตามหลัก Edit-Only)
- **ไม่ผ่าน Strict Neutrality**: ยังพบการฮาร์ดโค้ด `'state:TH'` เป็น fallback และค่าเริ่มต้นของ `uiState` / `entityHistoryStack` / `navHistory` (`W3-03-05`)

---

## รายละเอียดข้อค้นพบทั้งหมด (Verified Findings)

### `W3-03-01` — Crash `ReferenceError: clamp is not defined` ใน `renderNpcProfileTabsV270` และไม่ได้เชื่อมต่อเข้ากับหน้า Person Entity Page

- **Severity**: `P0`
- **Category**: Runtime Crash / Unwired Feature
- **Location**:
  - `src/ui.js:11165` (`renderNpcProfileTabsV270`)
  - `src/ui.js:11197–11206` (`bindNpcProfileTabsV270`)
  - `src/ui.js:6329–6487`, `src/ui.js:7585` (`renderDedicatedEntityPage`)
- **Evidence & Root Cause**:
  1. ภายใน `renderNpcProfileTabsV270(n)` เมื่อผู้ใช้เลือกแท็บ `lifepath` (`🌱 เส้นทางชีวิต`) บรรทัด `11165` เรียกใช้ฟังก์ชัน `clamp(...)`:
     ```js
     style="width:${clamp(Math.round((v / maxS) * 100), 4, 100)}%"
     ```
     จากการตรวจสอบทั้งไฟล์ `src/ui.js` และ `src/engine.js` พบว่า `src/ui.js` **ไม่ได้นิยาม `clamp`** และ `src/engine.js:6086` นิยาม `function clamp(v, lo, hi)` ไว้เป็น local function ภายใน IIFE เท่านั้น (ไม่ได้ผูกกับ `window` หรือ `Engine`) ดังนั้นทันทีที่คลิกแท็บ `🌱 เส้นทางชีวิต` ผ่าน `bindNpcProfileTabsV270` จะโยน **`ReferenceError: clamp is not defined`**
  2. ใน `bindNpcProfileTabsV270(container)` บรรทัด `11202` มีโค้ดรองรับหน้า Entity Page ไว้ชัดเจน:
     ```js
     if (uiState.mainTab === 'entity') renderDedicatedEntityPage();
     else renderNPCMindsView();
     ```
     แต่ใน `renderDedicatedEntityPage()` ช่วง `resolved.type === 'person'` (`6329–6487`) **ไม่เคยเรียก `renderNpcProfileTabsV270(n)`** และไม่เคยเรียก `bindNpcProfileTabsV270(box)` ทำให้หน้า Dedicated Person Page (`person:<id>`) ไม่มีแท็บ v2.7.0 (การกระทำล่าสุด / ธุรกิจของฉัน / เส้นทางชีวิต) แสดงเลย
- **Domino Impact**:
  - ผู้ใช้ที่คลิกดูแท็บ "เส้นทางชีวิต" ในหน้า NPC Dossier จะเจอ JavaScript crash ทันที ทำให้แผงข้อมูลไม่เรนเดอร์
  - หน้า Dedicated Person Page ขาดข้อมูลเชิงลึกของ v2.7.0 ทั้ง Action Ledger, บริษัทที่ก่อตั้ง/ถือหุ้น และ Softmax Life-Path Score
- **Recommended Fix**:
  1. เพิ่ม helper `const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));` ที่ด้านบนของ IIFE ใน `src/ui.js` (ช่วยแก้การเรียก `clamp(...)` อีก 15 จุดใน `src/ui.js` ไปพร้อมกัน)
  2. แทรก `${renderNpcProfileTabsV270(n)}` ท้าย `bodyHtml` ในบล็อก `else if (resolved.type === 'person')` และเรียก `bindNpcProfileTabsV270(box);` หลัง `bindDynamicDossierLinks(box);` ใน `renderDedicatedEntityPage()`

---

### `W3-03-02` — แสดงข้อความ `$undefinedB` บนทุกหน้ารัฐ (61/61 รัฐ) จาก Schema Mismatch ของ `st.underground.foreignFundingB` และเงื่อนไขแสดงผลผิด

- **Severity**: `P1`
- **Category**: Schema Mismatch / Visible `undefined`
- **Location**: `src/ui.js:6067` (เทียบกับ `src/engine.js` runtime `st.underground`)
- **Evidence & Root Cause**:
  - `src/ui.js:6067`:
    ```js
    ${st.underground ? `<div ...>🕵️ <b>เครือข่ายใต้ดิน (Authoritarian Underground):</b> ขบวนการต่อต้าน ${st.underground.dissidentNetwork}% • แผนลับในกองทัพ ${st.underground.militaryPlotLevel}% • ทุนต่างชาติ $${st.underground.foreignFundingB}B</div>` : ''}
    ```
  - จากการตรวจสอบ runtime object ของ `world.states` ทั้ง 61 รัฐใน `src/engine.js`:
    - อ็อบเจกต์จริงคือ `{ active: false, dissidentNetwork: 8, militaryPlotLevel: 5, secretFundingB: 0, foreignSponsorId: null, intelSuppression: 40 }`
    - ฟิลด์ทุนลับใน engine ชื่อ **`secretFundingB`** ไม่ใช่ `foreignFundingB` ทำให้ `st.underground.foreignFundingB` เป็น `undefined` เสมอ
    - **ทุกรัฐทั้ง 61/61 รัฐ** มีอ็อบเจกต์ `st.underground` อยู่แล้ว (แม้รัฐประชาธิปไตยที่มี `active: false` ถึง 50 รัฐ) ดังนั้นการเช็กเพียง `st.underground ?` ทำให้กล่องสีแดง Authoritarian Underground โผล่ขึ้นบนทุกหน้ารัฐพร้อมข้อความ **`ทุนต่างชาติ $undefinedB`**
- **Domino Impact**: ผู้สังเกตการณ์เห็น bug `$undefinedB` เด่นชัดทันทีที่เปิดหน้า State Page ใดก็ได้ในโลก และเกิดข้อมูลขัดแย้งเมื่อรัฐประชาธิปไตยแสดงกล่องเครือข่ายใต้ดินเผด็จการทั้งที่ `active: false`
- **Recommended Fix**: เปลี่ยนเงื่อนไขเป็น `st.underground?.active` (หรือแสดงเฉพาะเมื่อ `active || dissidentNetwork >= 20`) และเปลี่ยนชื่อฟิลด์เป็น `${st.underground.secretFundingB ?? 0}`

---

### `W3-03-03` — Schema Mismatch 4 จุดในส่วนธนาคารกลางและหนี้สาธารณะ (`centralBank` / `sovereignDebt`) ทำให้แสดงค่า Hardcoded ตายตัวทุกรัฐ

- **Severity**: `P1`
- **Category**: Schema Mismatch / Stale Mock-like Values
- **Location**: `src/ui.js:6182, 6187, 6189, 6191`
- **Evidence & Root Cause**:
  เมื่อเทียบฟิลด์ที่ `src/ui.js` อ่านกับ runtime object จริงจาก `Engine.ensureGlobalFinanceAndCurrencyV210(world)`:
  | บรรทัด | ฟิลด์ที่ `src/ui.js` อ่าน | ค่าที่ได้ | ฟิลด์จริงใน `src/engine.js` | ผลที่แสดงบนหน้าจอ |
  |---|---|---|---|---|
  | `6182` | `cb.name \|\| st.shortName` | `undefined` | `cb.bankName` (เช่น `'ธนาคารแห่งประเทศไทย (BOT)'`) | แสดงแค่ชื่อย่อประเทศ ไม่แสดงชื่อธนาคารกลาง |
  | `6187` | `cb.currencyStrengthIndex < 88` และ `cb.currencyStrengthIndex \|\| 100` | `undefined` | `cb.exchangeRateIndex` (หรือ `cb.currencyStability`) | แสดง `100 / 100` ตลอดกาล และไม่เปลี่ยนสีแดงเมื่อค่าเงินตก |
  | `6189` | `cb.goldReservesTons \|\| 100` | `undefined` | `cb.goldTonnes` (เช่น `244`) | แสดง `100t` เท่ากันทุกรัฐ |
  | `6191` | `sd.bondYield10YPct \|\| 4.0` | `undefined` | `sd.bondYieldPct` (เช่น `2.75`) | แสดง `4.0%` เท่ากันทุกรัฐ |
- **Domino Impact**: ส่วนการเงินและธนาคารกลางใน State Page ไม่สะท้อนวิกฤตค่าเงิน การโจมตีค่าเงิน ทุนสำรองทองคำ หรืออัตราผลตอบแทนพันธบัตรจริงของ simulation
- **Recommended Fix**: แก้ชื่อฟิลด์เป็น `cb.bankName`, `cb.exchangeRateIndex` (หรือ `cb.currencyStability`), `cb.goldTonnes`, และ `sd.bondYieldPct` โดยใช้ `??` แทน `||`

---

### `W3-03-04` — Schema Mismatch 6 จุดในทรัพยากร 12 ชนิด, อุตสาหกรรม 9 สาขา และ Supply Chain Health บน State Page & City Page

- **Severity**: `P1`
- **Category**: Schema Mismatch / Stale Fallback Values
- **Location**:
  - State Page: `src/ui.js:6078, 6088, 6097, 6099, 6103`
  - City Page: `src/ui.js:6300`
- **Evidence & Root Cause**:
  เมื่อเทียบกับ runtime object จริง `st.resources`, `st.industrialSectors` และ `city.resources` / `city.resourceProduction` ใน `src/engine.js`:
  | หน้า / บรรทัด | ฟิลด์ที่ `src/ui.js` อ่าน | ฟิลด์จริงใน `src/engine.js` | ผลกระทบ |
  |---|---|---|---|
  | State `6078` | `st.supplyChainHealthPct \|\| 100` | *(ไม่มีฟิลด์นี้บน state object)* | แสดง `Supply Chain 100%` ตลอดกาลแม้ถูกปิดล้อม |
  | State `6088` | `ind9.energy \|\| 72` | `ind9.energyIndustry` | แสดง `72` คงที่ทุกรัฐ |
  | State `6097` | `res12.rareEarth \|\| 50` | `res12.rareEarths` | แสดง `50` คงที่ทุกรัฐ |
  | State `6099` | `res12.food \|\| 70` | `res12.foodGrain` | แสดง `70` คงที่ทุกรัฐ |
  | State `6103` | `res12.industrialChemicals \|\| 65` | `res12.chemicals` | แสดง `65` คงที่ทุกรัฐ |
  | City `6300` | `r.food \|\| 65` | `r.foodGrain` | แสดงผลผลิตอาหาร `65` คงที่ทุกเมือง |
- **Domino Impact**: ข้อมูลทรัพยากรยุทธศาสตร์ (อาหาร, แร่หายาก, เคมีภัณฑ์, พลังงาน) และสุขภาพห่วงโซ่อุปทานบน State/City Page ไม่ตรงกับข้อมูลที่ระบบการค้า สงคราม และ 16-Needs Matrix ใช้คำนวณจริง
- **Recommended Fix**: เปลี่ยนชื่อฟิลด์ให้ตรงกับ engine (`energyIndustry`, `rareEarths`, `foodGrain`, `chemicals`) และคำนวณค่า Supply Chain Health จากฟิลด์จริง (เช่น `Math.max(0, 100 - (st.logisticsBurden ?? 10))` หรือเพิ่มฟิลด์ใน engine)

---

### `W3-03-05` — ละเมิด Strict Neutrality: ฮาร์ดโค้ด `'state:TH'` เป็น Fallback และค่าเริ่มต้นใน Entity Router, `uiState` และ History Stack

- **Severity**: `P1`
- **Category**: Strict Neutrality Violation
- **Location**: `src/ui.js:14–16, 40–41, 48–58, 63, 5775`
- **Evidence & Root Cause**:
  - `src/ui.js:5775` ใน `renderDedicatedEntityPage()`:
    ```js
    const resolved = Engine.resolveEntity(world, uiState.currentEntityUri || 'state:TH');
    ```
  - `src/ui.js:14–16` ใน `uiState`:
    ```js
    currentEntityUri: 'state:TH',
    entityHistoryStack: ['world:WORLD', 'state:TH'],
    entityHistoryIndex: 1,
    ```
  - `src/ui.js:40–58, 63`: ตั้งค่าเริ่มต้นของ `dossierStateId: 'TH'`, `dossierCityId: 'CITY_TH_BKK'`, `selectedEditCityId: 'CITY_TH_BKK'`, `selectedEditCampId: 'CAMP_TH_SARABURI'`, `selectedEditStateId: 'TH'`, `debugInspectUri: 'state:TH'` และ `navHistory` ล็อกไว้ที่ `TH` และ `CITY_TH_BKK`
- **Domino Impact**: ขัดกับแกนการออกแบบ **Strict Neutrality** ของ v2.7.1 ที่ห้ามชู `'TH'` เป็นประเทศเริ่มต้นหรือ fallback ของระบบนำทาง
- **Recommended Fix**: เปลี่ยน fallback ในบรรทัด `5775` เป็น `'world:WORLD'`, ตั้งค่าเริ่มต้น `currentEntityUri: 'world:WORLD'`, `entityHistoryStack: ['world:WORLD']`, `entityHistoryIndex: 0`, และเปลี่ยนค่าเริ่มต้นของ `navHistory` เป็น `[]` (พร้อมใช้รัฐ/เมืองแรกใน `Object.keys(...)` หรือ `null` แทนการฮาร์ดโค้ด `'TH'`)

---

### `W3-03-06` — Inline Edit ถูกลบทิ้งทุก Tick ขณะ Simulation เดินอยู่ + บั๊ก `||` ทำให้ตั้งค่าเป็น `0` ไม่ได้

- **Severity**: `P1`
- **Category**: Inline Edit Failure / Data Mutation Bug
- **Location**: `src/ui.js:269–272` (`startSimulationLoop`) และ `src/ui.js:7600–7639` (Inline Save Handlers)
- **Evidence & Root Cause**:
  1. ใน `startSimulationLoop()` (`src/ui.js:265–272`):
     ```js
     if (uiState.mainTab === 'entity') {
       renderDedicatedEntityPage();
     } else if (uiState.mainTab === 'entity') {
       renderDedicatedEntityPage();
     }
     ```
     นอกจากจะมี branch `else if (uiState.mainTab === 'entity')` ซ้ำซ้อนเป็น dead code แล้ว การเรียก `renderDedicatedEntityPage()` ทุก tick (ทุก 40–650ms) ขณะ `uiState.entityInlineEditMode === true` จะเขียนทับ `box.innerHTML` ใหม่ทั้งหมด ทำให้ค่าที่ผู้ใช้กำลังพิมพ์ใน `<input>` ของ State / City / Person Inline Editor ถูกรีเซ็ตและหลุด focus ตลอดเวลา
  2. ใน Inline Save Handlers (`src/ui.js:7603, 7604, 7633, 7634`):
     ```js
     st.stability = Math.min(100, Math.max(0, Number(document.getElementById('inpInlineStStab').value) || 75));
     st.approval = Math.min(100, Math.max(0, Number(document.getElementById('inpInlineStApp').value) || 75));
     n.knowledge.military = Math.min(100, Math.max(0, Number(document.getElementById('inpInlineNpcMil').value) || 50));
     n.satisfaction = Math.min(100, Math.max(0, Number(document.getElementById('inpInlineNpcSat').value) || 75));
     ```
     เมื่อผู้ใช้กรอก `0` ค่า `Number("0")` คือ `0` ซึ่งเป็น falsy จึงตกไปใช้ค่า fallback `75` หรือ `50` ทันที ทำให้ไม่สามารถแก้ไขค่าเหล่านี้เป็น `0` ได้เลย
- **Domino Impact**: ฟีเจอร์ Edit-Only ภายใน Entity Page ใช้งานจริงไม่ได้ขณะ simulation เดินอยู่ และไม่สามารถทดลองสถานการณ์สุดโต่ง (เช่น Stability 0%, Satisfaction 0%) ได้
- **Recommended Fix**:
  1. ใน `startSimulationLoop()` ลบ `else if` ที่ซ้ำซ้อน และเพิ่มเงื่อนไข `if (uiState.mainTab === 'entity' && !uiState.entityInlineEditMode)` (หรือหยุด re-render ช่อง input เมื่อมี focus)
  2. ใช้ helper `const readNum = (id, fb) => { const v = Number(document.getElementById(id)?.value); return Number.isFinite(v) ? v : fb; };` ในทุก Inline Save handler

---

### `W3-03-07` — Person Page หา `assignedNodeId` ที่เป็นบริษัทไม่พบ ทำให้ NPC ผู้บริหาร 150 คนแสดง `-` แทนลิงก์บริษัท

- **Severity**: `P2`
- **Category**: Broken Entity Graph Link
- **Location**: `src/ui.js:6333–6341, 6368`
- **Evidence & Root Cause**:
  - บรรทัด `6333–6341` ค้นหา `n.assignedNodeId` เฉพาะใน `world.cities`, `world.camps`, และ `world.carriers`:
    ```js
    const assignedNode =
      (n.assignedNodeId && (world.cities[n.assignedNodeId] || world.camps[n.assignedNodeId] || world.carriers[n.assignedNodeId])) || null;
    ```
  - จากการตรวจสอบ runtime ของ `world.npcs` ทั้งหมด 2,884 คน พบว่ามี **150 คน** ที่มี `assignedNodeId` ชี้ไปยังบริษัทใน `world.companies` (เช่น `COMP_TH_DTI`, `COMP_LOCKHEED`, `COMP_NORINCO`, `COMP_RHEINMETALL`) ซึ่งไม่พบใน 3 ตารางข้างต้น ส่งผลให้แสดง `🛡️ หน่วย/สถานที่ประจำการ: -`
- **Domino Impact**: ขาดการเชื่อมโยงจากหน้า Person Page ไปยัง Company Page ของ CEO/ผู้บริหารทุกบริษัทในโลก
- **Recommended Fix**: เพิ่มการค้นหาใน `(world.companies || []).find((co) => co.id === n.assignedNodeId)` (รวมถึง `world.armies`, `world.militaryUnits`, `world.researchInstitutes`) หรือเรียก `Engine.resolveEntity(world, n.assignedNodeId)` เพื่อรับ `uri` และ `title` โดยตรง

---

### `W3-03-08` — ขาดการแสดงสถานะ Edge-Case (Dead/Imprisoned/Retired NPC, Exiled State, Occupied City) บน Entity Pages

- **Severity**: `P2`
- **Category**: Edge-Case Handling / Observer Clarity
- **Location**:
  - World Page: `src/ui.js:5802–5839`
  - State Page: `src/ui.js:5895–5950`
  - City Page: `src/ui.js:6208–6256`
  - Person Page: `src/ui.js:6329–6375`
- **Evidence & Root Cause**:
  1. **Dead / Imprisoned / Retired NPC**: Person Page ไม่ได้ตรวจ `!n.alive`, `n.imprisonedUntilTick > world.tick`, หรือ `n.retired` จึงไม่แสดงป้าย `💀 เสียชีวิต` / `🔒 ถูกคุมขัง` / `เกษียณ` และยังอนุญาตให้กด Inline Edit แก้ค่าของ NPC ที่เสียชีวิตแล้วได้
  2. **Exiled State**: World Page นับ `Object.values(world.states).length` รวมรัฐพลัดถิ่น (`st.isExiled === true`) เป็นรัฐอธิปไตยทั้งหมดโดยไม่มีป้ายแยกแยะ และ State Page ไม่มีแบนเนอร์แสดงสถานะรัฐบาลพลัดถิ่นหรือรัฐเจ้าภาพ (`world.exileGovernments`)
  3. **Occupied City**: แม้ Map Inspector (`src/ui.js:1796–1804`) จะแสดงสถานะการยึดครอง (`c.isOccupied`, `c.originalOwnerId`, `c.assimilation`, `c.resentment`, `c.occupationPolicy`) แต่ Dedicated City Page ไม่ได้แสดงข้อมูลการยึดครองเหล่านี้เลย
- **Domino Impact**: ผู้สังเกตการณ์ที่คลิกเข้าไปดูบุคคลที่เสียชีวิต/ติดคุก รัฐพลัดถิ่น หรือเมืองที่ถูกยึดครอง จะไม่เห็นสถานะสำคัญที่สุดของ entity นั้นบนหน้าเฉพาะของมัน
- **Recommended Fix**: เพิ่ม Status Badges และการ์ดข้อมูลสถานะพิเศษให้ครบทั้ง 4 หน้า (Dead/Imprisoned/Retired บน Person, Exiled Banner + Host State บน State/World, และ Occupation Panel บน City)

---

### `W3-03-09` — บั๊ก Falsy-Zero (`||`) แสดงค่าปลอมเมื่อค่าจริงของตัวเลขใน State/City Page เป็น `0`

- **Severity**: `P2`
- **Category**: Data Accuracy / Display Bug
- **Location**: `src/ui.js:6062–6065, 6079, 6092–6103, 6188–6190, 6271, 6300`
- **Evidence & Root Cause**:
  มีการใช้ตัวดำเนินการ `||` กับฟิลด์ตัวเลขที่สามารถมีค่า `0` ได้จริง เช่น:
  - `res12.uranium || 40` (บรรทัด `6098`) — รัฐที่มียูเรเนียม `0` จะแสดง `40`
  - `cb.interestRatePct || 3.5`, `cb.inflationPct || 2.5`, `cb.fxReservesB || 50` (บรรทัด `6188–6189`) — หากทุนสำรอง FX หมดเหลือ `$0B` จะแสดง `$50B`
  - `sd.totalDebtB || 100`, `sd.debtToGdpPct || 60` (บรรทัด `6190`) — รัฐปลอดหนี้ (`0`) จะแสดง `$100B (60%)`
  - `c.unrest || 10` (บรรทัด `6271`) — เมืองที่ความไม่สงบ `0%` จะแสดง `10%`
  - `r.oil || 30`, `r.iron || 40`, `r.semiconductors || 40` (บรรทัด `6300`) — เมืองที่ไม่มีน้ำมัน/ชิป (`0`) จะแสดง `30`/`40`
- **Domino Impact**: บดบังสภาวะวิกฤตจริง (เช่น ทุนสำรองหมดคลังหรือทรัพยากรเป็นศูนย์) ทำให้ข้อมูลบนหน้า Entity Page ไม่น่าเชื่อถือ
- **Recommended Fix**: เปลี่ยน `||` เป็น nullish coalescing `??` ทุกจุดที่ค่าจริงสามารถเป็น `0` ได้

---

### `W3-03-10` — ขาด Defensive Null Guards สำหรับ Nested Objects (`supplies`, `personality`, `knowledge`, `experience`, `positions`, `unitIds`)

- **Severity**: `P2`
- **Category**: Crash Risk / Defensive Coding
- **Location**: `src/ui.js:5824, 5935–5937, 5985, 6224–6225, 6245–6246, 6351–6352, 6379–6380, 7619–7620, 7632–7633`
- **Evidence & Root Cause**:
  - City Page อ่าน `c.supplies.fuel`, `c.supplies.ammo`, `c.troops.toLocaleString()` และเขียน `c.supplies.fuel = ...` โดยไม่ตรวจ `c.supplies` ก่อน
  - Person Page อ่าน `n.personality.ambition`, `n.knowledge.military`, `n.experience.yearsInService` และเขียน `n.personality.ambition = ...` / `n.knowledge.military = ...` โดยไม่ตรวจ sub-object ก่อน
  - World/State Page อ่าน `s.positions.HEAD_OF_STATE` และ `ar.unitIds.map(...)` โดยไม่มี `?.`
- **Domino Impact**: แม้ entity ที่สร้างจาก `createInitialWorld` ปัจจุบันจะมีฟิลด์ครบ แต่หากโหลดไฟล์เซฟเวอร์ชันเก่าหรือมี entity ที่ถูกสร้างบางส่วนจาก event/custom tool จะเกิด `TypeError` และทำให้ทั้งหน้า Entity Page พังทันที
- **Recommended Fix**: ใช้ optional chaining (`?.`) ร่วมกับ `?? 0` ในการเรนเดอร์ และตรวจสอบ/สร้าง object เปล่า (`if (!c.supplies) c.supplies = { fuel: 0, ammo: 0 };`) ก่อนเขียนค่าใน Inline Save handlers

---

### `W3-03-11` — ปุ่ม `✏️ Edit` แสดงบนหน้า World Page ทั้งที่ไม่มีฟอร์มแก้ไข และปุ่ม `🗺️ ดูบนแผนที่` ไม่แพนกล้องไปยัง Entity ที่กำลังดู

- **Severity**: `P3`
- **Category**: UX / Control Wiring
- **Location**: `src/ui.js:7560–7565, 7589–7595`
- **Evidence & Root Cause**:
  - แถบ Top Router Bar แสดงปุ่ม `btnToggleInlineEntityEdit` (`✏️ Edit`) เสมอในทุกประเภท entity รวมถึง `world:WORLD` ซึ่งไม่มี `editFormHtml` เมื่อกดแล้วปุ่มเปลี่ยนสถานะเป็น `✕ ปิดแก้ไข` แต่ไม่มีฟอร์มเปิดขึ้น
  - ปุ่ม `btnEntityViewOnMap` (`🗺️ ดูบนแผนที่`) บรรทัด `7593–7595` ทำเพียง `switchMainTab('map')` โดยไม่ได้เรียก `focusMapOn` หรือเลือกพิกัดของ State/City ปัจจุบัน
- **Domino Impact**: ผู้ใช้สับสนว่าปุ่ม Edit ไม่ทำงานบน World Page และต้องเสียเวลาหาเมือง/รัฐเองใหม่บนแผนที่
- **Recommended Fix**: แสดงปุ่ม `✏️ Edit` เฉพาะ entity types ที่มี inline edit form (`['state', 'city', 'person', 'army', 'camp', 'ship_vessel', 'equipment', 'aircraft', 'ship']`) และให้ `btnEntityViewOnMap` แพนกล้องแผนที่ไปยังพิกัดของ `state.mapCenter` หรือ `city` ก่อนสลับแท็บ

---

### `W3-03-12` — World Page แสดง Raw Entity IDs (`CITY_SG_SIN`, `SG`) และ History Stack มีรายการค้างหลังการรวมชาติ

- **Severity**: `P3`
- **Category**: Localization / Navigation Polish
- **Location**: `src/ui.js:5852, 5870, 5881` และ `src/ui.js:142–177, 5775–5781`
- **Evidence & Root Cause**:
  - World Page บรรทัด `5852` แสดง `chk.controllerStateId` และ `chk.cityId` เป็นรหัส raw ID (เช่น `SG`, `CITY_SG_SIN`) และบรรทัด `5870, 5881` แสดง `mId`, `w.attackerId`, `w.defenderId` แทนชื่อรัฐ/เมือง
  - หลังเกิด `executeStateUnification` รัฐที่ถูกผนวกจะถูกลบออกจาก `world.states` หาก URI ของรัฐนั้นค้างอยู่ใน `uiState.entityHistoryStack` การกดย้อนกลับจะถูก `resolveEntity` fallback ไปเป็น `world:WORLD` แบบเงียบๆ ทำให้ปุ่ม Back แสดงชื่อ `โลกจำลอง World` ซ้ำซ้อน
- **Domino Impact**: แสดงรหัสภายในบนหน้า World Page ที่ควรเป็นภาษาไทย/ชื่ออ่านง่าย และทำให้ประวัติการย้อนกลับสับสนหลังมีการรวมชาติ
- **Recommended Fix**: แสดงชื่อรัฐ/เมืองจริง (`world.states[id]?.shortName || id`, `world.cities[id]?.name || id`) บน World Page และกรองหรือแจ้งเตือนเมื่อ URI ใน `entityHistoryStack` ถูกยุบ/รวมชาติไปแล้ว
