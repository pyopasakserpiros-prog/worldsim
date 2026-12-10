# รายงานการตรวจสอบเชิงลึก (Audit Report) — W3-06: Observer Windows Part 2

- **รหัสผู้ตรวจ**: Auditor W3-06 (Observer Windows Part 2: NPC Minds, Summits/TradeWar/Migration, Legislation, Shadow/Underground, Kin, Parties, Founders, Needs, NextGen)
- **เป้าหมายที่ตรวจ**: World 2026 v2.7.1 (`/working_dir/c_e0709140ac013b10/world2026_dev/`)
- **วันที่ตรวจสอบ**: 2026-12-10
- **เลนส์หลักในการตรวจ**: Pure Observer & Edit-Only + Strict Neutrality (ตรวจจับค่า `'TH'` Hardcoded Fallback ทุกจุดในหน้าต่าง v2.3–v2.7) + Schema Integrity + Event Binding + Performance/Pagination
- **ขอบเขตไฟล์ที่ตรวจ**: `src/ui.js` (บรรทัด 2982–3261, 8531–9579, 9918–11053, 11054–12445), เทียบเคียงสคีมาจริงกับ `src/engine.js` (รันจำลองจริงผ่าน Node 0–90 Ticks) และตรวจสอบ DOM/Nav ใน `index.html`

---

## สรุปภาพรวมผลการตรวจสอบ (Executive Summary)

| ระดับความรุนแรง | จำนวน | รหัสปัญหา |
| --- | :---: | --- |
| **P0 (Critical)** | 2 | `W3-06-01`, `W3-06-02` |
| **P1 (High)** | 6 | `W3-06-03`, `W3-06-04`, `W3-06-05`, `W3-06-06`, `W3-06-07`, `W3-06-08` |
| **P2 (Medium)** | 6 | `W3-06-09`, `W3-06-10`, `W3-06-11`, `W3-06-12`, `W3-06-13`, `W3-06-14` |
| **P3 (Low)** | 2 | `W3-06-15`, `W3-06-16` |
| **รวมทั้งหมด** | **16** | `W3-06-01` ถึง `W3-06-16` |

---

## รายละเอียดข้อค้นพบทั้งหมด (Verified Findings)

### [W3-06-01] หน้าต่าง v2.7.0 ทั้ง 3 หน้า (`Needs`, `Founders`, `NextGen`) เข้าถึงไม่ได้ 100% จากทุกปุ่มนำทางในเกม

- **Severity**: `P0`
- **Category**: Broken Event Binding / Unreachable UI Windows
- **File & Line**: `src/ui.js:12374-12386`, `index.html:121-123`, `index.html` (Bottom Nav `data-bottom-nav`)
- **Evidence & Root Cause**:
  1. ใน `index.html:121-123` มีการสร้างปุ่มนำทาง 3 ปุ่ม ได้แก่ `nav_needs` ("📉 ความต้องการโลก"), `nav_founders` ("🏭 ผู้ประกอบการ"), และ `nav_nextgen` ("🌱 คนรุ่นใหม่") พร้อม `<section id="view_needs">`, `view_founders`, `view_nextgen` (บรรทัด 335–346)
  2. ใน `src/ui.js:378` (`switchMainTab`) และ `src/ui.js:12246-12251` (`renderAll`) รองรับแท็บ `'needs'`, `'founders'`, `'nextgen'` เรียบร้อยแล้ว
  3. **แต่** ใน `src/ui.js:12374` (`DOMContentLoaded`) อาร์เรย์ที่ผูก `click` listener ให้ `nav_${tab}` คือ:
     ```js
     ['entity', 'map', 'states', 'cities', 'npcs', 'military', 'wars', 'alliances', 'finance', 'summit', 'legislation', 'shadow', 'kin', 'parties', 'watchlist', 'observer', 'edit', 'logistics', 'chronicle', 'benchmark', 'world']
     ```
     **ขาด `'needs'`, `'founders'`, `'nextgen'` ไปทั้งหมด 3 แท็บ!**
  4. ตรวจสอบ `data-bottom-nav` ใน `index.html` และ `data-jump-main-tab` ใน `src/ui.js` แล้วไม่พบลิงก์ใดไปยัง `needs`, `founders`, `nextgen` เลยเช่นกัน
- **Domino Impact**: ผู้ใช้คลิกปุ่ม `📉 ความต้องการโลก`, `🏭 ผู้ประกอบการ`, และ `🌱 คนรุ่นใหม่` แล้วไม่มีอะไรเกิดขึ้นเลย ฟีเจอร์หลักของหน้าต่าง v2.7.0 ทั้ง 3 หน้า (`renderNeedsWindowV270`, `renderFoundersWindowV270`, `renderNextGenWindowV270`) กลายเป็น Dead UI ที่เข้าถึงไม่ได้จากหน้าจอเกมโดยสิ้นเชิง
- **Recommended Fix**:
  1. เพิ่ม `'needs'`, `'founders'`, `'nextgen'` เข้าไปในอาร์เรย์ของ `DOMContentLoaded` ที่ `src/ui.js:12374` (หรือดึงอาร์เรย์ `MAIN_TABS` ชุดเดียวร่วมกับ `switchMainTab` เพื่อไม่ให้หลุดซิงก์อีกในอนาคต)
  2. เพิ่มรายการ `data-bottom-nav="needs"`, `data-bottom-nav="founders"`, `data-bottom-nav="nextgen"` ใน More Drawer ของ Bottom Nav ใน `index.html` เพื่อให้ผู้ใช้มือถือเข้าถึงได้ด้วย

---

### [W3-06-02] ละเมิดหลัก Pure Observer — `renderNpcProfileTabsV270` แก้ไขสถานะโลกและสถิติ Life-Path ทันทีที่เปิดอ่านแฟ้มบุคคล

- **Severity**: `P0`
- **Category**: Pure Observer Violation / State Mutation on Read
- **File & Line**: `src/ui.js:11070`, `src/engine.js` (`decideLifePathV270`)
- **Evidence & Root Cause**:
  1. ใน `src/ui.js:11070` (`renderNpcProfileTabsV270`, ซึ่งถูกเรียกทุกครั้งที่เปิด `renderNPCMindsView` หรือ `renderDedicatedEntityPage`):
     ```js
     const lp = n.lifePathV270 || (typeof Engine.decideLifePathV270 === 'function' ? Engine.decideLifePathV270(world, n, null, { silent: true }) : null);
     ```
  2. ทดสอบรันจริงผ่าน Node กับ `Engine.decideLifePathV270(w, testNpc, null, { silent: true })` พบว่าแม้ส่ง `{ silent: true }` ฟังก์ชันยังคง:
     - เขียนทับ `testNpc.lifePathV270` (`mutatedNpcLifePath: true`)
     - บวกเพิ่ม `world.lifePathV270.trackCounts[choice]` จาก `0` เป็น `1` (`mutatedTrackCounts: true`)
     - ดันรายการใหม่เข้า `world.lifePathV270.recentDecisions` (`mutatedRecentDecisions: true`)
- **Domino Impact**: เพียงแค่ผู้เล่นคลิกเปิดหน้าต่าง `👤 บุคคล (Person Hub)` หรือไล่คลิกอ่านแฟ้ม NPC โดยที่เกมยัง Pause อยู่ที่ Tick 0 ระบบจะแอบสร้างการตัดสินใจ Life-Path ปลอมให้ตัวละครและปั่นตัวเลขสถิติโลกใน `world.lifePathV270.trackCounts` และ `recentDecisions` จนคลาดเคลื่อนจากความจริงและทำลาย Determinism ของ Save
- **Recommended Fix**:
  1. สร้างฟังก์ชันแบบ Pure Read-Only ใน `src/engine.js` (เช่น `previewLifePathScoresV270(world, person)`) ที่คำนวณคะแนนจาก `computeLifePathScoresV270` โดย **ห้าม** เขียน `person.lifePathV270`, ห้ามแก้ `trackCounts`, และห้าม push `recentDecisions`
  2. ใน `src/ui.js:11070` หาก `n.lifePathV270` ยังไม่มี ให้เรียกใช้ฟังก์ชัน Pure Read-Only หรือแสดงสถานะ "ยังไม่เคยเปลี่ยน/เลือกเส้นทางชีวิตใหม่ (ใช้สายอาชีพเดิม)"

---

### [W3-06-03] ละเมิดหลัก Strict Neutrality — พบค่าเริ่มต้น/Fallback `'TH'` แบบ Hardcoded 9 จุดในหน้าต่าง v2.3–v2.7

- **Severity**: `P1`
- **Category**: Strict Neutrality Violation (`'TH'` Hardcoded Fallback)
- **File & Line**:
  - `src/ui.js:8543` — `uiState.migrationSelectedStateId = 'TH';` (ตัวแปรตายหลัง v2.7.1 + Hardcode `'TH'`)
  - `src/ui.js:8547` — `uiState.legislationSelectedStateId = 'TH';`
  - `src/ui.js:8572` — `stateId: stateId || 'TH',` (ใน `openV230SyntheticDeepModal`)
  - `src/ui.js:9114` — `uiState.legislationSelectedStateId = statesList[0]?.id || 'TH';`
  - `src/ui.js:9926` — `uiState.shadowScandalStateId = 'TH';` (ตัวแปรตายหลัง v2.7.1 + Hardcode `'TH'`)
  - `src/ui.js:10413` — `uiState.kinMovStateId = 'TH';` (ตัวแปรตายหลัง v2.7.1 + Hardcode `'TH'`)
  - `src/ui.js:11213-11214` — `const selStateId = uiState.needsSelectedStateId || 'TH'; const st = world.states[selStateId] || world.states.TH || Object.values(world.states)[0];`
  - `src/ui.js:11698` — `const selStateId = (uiState.partiesSelectedStateId && world.states[uiState.partiesSelectedStateId]) ? uiState.partiesSelectedStateId : 'TH';`
  - `src/ui.js:11939` — `const pathBId = uiState.partiesPathHouseId || (allHouses[0] && allHouses[0].id) || 'TH';`
- **Evidence & Root Cause**: หน้าต่าง v2.3–v2.7 ยังฝังค่าเริ่มต้นเป็น `'TH'` และใช้ `|| 'TH'` เป็น Fallback แทนที่จะใช้รัฐแรกใน `statesList` แบบเป็นกลาง (หรือ `null` เมื่อไม่มีข้อมูล) โดยเฉพาะจุดที่ `src/ui.js:11939` มีบั๊กซ้ำซ้อนคือส่ง `'TH'` (ซึ่งเป็น State ID ไม่ใช่ House ID) เข้าไปใน `Engine.explainInfluenceV260(world, { type: 'party', id: pathAId }, { type: 'house', id: pathBId })`
- **Domino Impact**: ละเมิดกฎ Strict Neutrality โดยตรง (บังคับให้ทุกหน้าต่างเปิดมาที่ประเทศไทยก่อนเสมอ และถ้าเกิดกรณี `TH` ถูกผนวก/ลี้ภัยหรือสร้าง Custom World ที่ไม่มี `TH` จะได้ข้อมูลผิดพลาดหรือหลุดไปเป็น `undefined` ในบางจุด)
- **Recommended Fix**:
  1. ลบตัวแปร State ที่ไม่ได้ใช้งานแล้วออกทั้งหมด (`migrationSelectedStateId`, `shadowScandalStateId`, `kinMovStateId` และตัวแปร trigger เก่าของ v2.3–v2.5)
  2. เปลี่ยนค่าเริ่มต้นของ `legislationSelectedStateId`, `needsSelectedStateId`, `partiesSelectedStateId` เป็น `''` แล้วให้เลือก `statesList[0]?.id || null` แบบไดนามิก (เรียงตาม GDP หรือตัวอักษรอย่างเป็นกลาง)
  3. ที่ `src/ui.js:8572` เปลี่ยนเป็น `stateId: stateId || null` และที่ `src/ui.js:11939` เปลี่ยนเป็น `const pathBId = uiState.partiesPathHouseId || (allHouses[0] && allHouses[0].id) || '';` โดยไม่เรียก `explainInfluenceV260` หาก `pathBId` ว่าง

---

### [W3-06-04] ละเมิดหลัก Pure Observer — `openV230SyntheticDeepModal` แทรกเหตุการณ์ปลอมลง `world.chronicle` ถาวรทุกครั้งที่คลิกดูรายละเอียด

- **Severity**: `P1`
- **Category**: Pure Observer Violation / Chronicle Pollution
- **File & Line**: `src/ui.js:8554-8581`
- **Evidence & Root Cause**:
  ```js
  const synEv = { id: `SYN_${category}_${world.tick || 1}_${stateId || 'GLB'}`, ... };
  world.chronicle.unshift(synEv);
  if (Engine.enrichChronicleEventV220) Engine.enrichChronicleEventV220(world, synEv);
  openChronicleDeepReportModalV220(synEv.id);
  ```
  เมื่อผู้ใช้คลิกปุ่ม "📖 เจาะลึก" ในหน้าต่าง Summit (`data-summit-deep`), Trade War (`data-tw-deep`), Legislation (`data-leg-deep-state`), Policies (`data-pol-deep-state`), หรือ Retaliation (`data-ret-deep-state`) แล้วไม่พบเหตุการณ์ตรงตาม `headline.slice(0, 16)` ระบบจะสั่ง `world.chronicle.unshift(synEv)` แทรกเหตุการณ์ปลอมเข้าไปในพงศาวดารโลกจริงทันที
- **Domino Impact**: การเปิดอ่านข้อมูล (Read-Only Action) ไปแก้ `world.chronicle` ทำให้หน้าต่างพงศาวดารโลกมีข่าวปลอมโผล่ขึ้นมาซ้ำซ้อน และถูกบันทึกลงไฟล์ Save JSON อย่างถาวร
- **Recommended Fix**: แก้ `openChronicleDeepReportModalV220` ให้รองรับการรับ Object เหตุการณ์ชั่วคราว (in-memory ephemeral event) โดยไม่ต้อง `unshift` ลง `world.chronicle`

---

### [W3-06-05] Schema Mismatch ใน `renderNpcProfileTabsV270` — แท็บ "เส้นทางชีวิต" อ่านคีย์ `parentIds` / `childrenIds` ที่ไม่มีอยู่จริงใน `kinV250`

- **Severity**: `P1`
- **Category**: Schema Mismatch (`engine.js` vs `ui.js`)
- **File & Line**: `src/ui.js:11071-11072`, `src/ui.js:11139-11147`
- **Evidence & Root Cause**:
  - ใน `src/ui.js:11071-11072`:
    ```js
    const parentIds = n.parentIds || n.kinV250?.parentIds || [];
    const childIds = n.kinV250?.childrenIds || [];
    ```
  - ตรวจสอบจาก `world.npcs` ทั้ง 2,884 คนที่สร้างโดย `src/engine.js`:
    - จำนวน NPC ที่มี `n.parentIds`: **0 คน** (จะมีเฉพาะเยาวชนที่ถูก `convertYouthToNpcV270` แปลงภายหลัง)
    - จำนวน NPC ที่มี `n.kinV250.parentIds`: **0 คน** (ไม่มีฟิลด์นี้ใน `engine.js`)
    - จำนวน NPC ที่มี `n.kinV250.childrenIds`: **0 คน** (ไม่มีฟิลด์นี้ใน `engine.js`)
    - ในขณะที่ของจริงใน `engine.js` ใช้ `n.kinV250.fatherId` (**284 คน**) และ `n.kinV250.children` เป็นอาร์เรย์ของ Object `{ id, name, npcId, ... }` (**382 คน**)
- **Domino Impact**: ในแท็บ `🌱 เส้นทางชีวิต` ของแฟ้มบุคคล NPC ดั้งเดิมที่มีพ่อแม่หรือลูกในระบบ `kinV250` กว่า 600 กรณีจะแสดงผิดเป็น `"บิดา/มารดา: รุ่นบุกเบิก • บุตร/ทายาท: ยังไม่มี"` ทั้งหมด ขัดแย้งกับข้อมูลในป๊อปอัพผังตระกูลอย่างสิ้นเชิง
- **Recommended Fix**: ดึงข้อมูลพ่อแม่/บุตรผ่าน `Engine.getKinOfV250(world, n.id)` หรืออ่านรวม `n.parentIds` + `n.kinV250?.fatherId` และดึง `children` จาก `(n.kinV250?.children || [])` โดยแสดงชื่อจาก `c.npc?.name || c.name` และผูกปุ่ม `data-entity-link` เฉพาะเมื่อมี `c.npcId && world.npcs[c.npcId]`

---

### [W3-06-06] Event Listener ถูกผูกซ้ำ 21 รอบใน `DOMContentLoaded` (Chronicle Filter & Search)

- **Severity**: `P1`
- **Category**: Broken Event Binding / Performance Regression
- **File & Line**: `src/ui.js:12374-12386`
- **Evidence & Root Cause**:
  ```js
  ['entity', 'map', ... , 'world'].forEach((tab) => {
    document.querySelectorAll('[data-chron-cat]').forEach((b) => {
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
  การผูก `data-chron-cat` และ `inpChronicleSearch` ถูกวางผิดที่เข้าไปอยู่ในลูป `.forEach((tab) => ...)` ที่มี 21 รอบ
- **Domino Impact**: ทุกครั้งที่ผู้ใช้กดกรองหมวดพงศาวดาร 1 ครั้ง หรือพิมพ์ค้นหาในพงศาวดาร 1 ตัวอักษร เบราว์เซอร์จะรัน `renderChronicleView()` ซ้ำติดกัน **21 ครั้งรวด** ทำให้ UI ค้าง/กระตุกอย่างรุนแรง
- **Recommended Fix**: ย้ายบล็อก `document.querySelectorAll('[data-chron-cat]')` และ `document.getElementById('inpChronicleSearch')` ออกมานอกลูป `.forEach((tab) => ...)` ให้รันครั้งเดียว

---

### [W3-06-07] ช่องค้นหาใน `renderNPCMindsView` และ `renderLegislationWindow` ทำลาย Focus ทุกครั้งที่พิมพ์ 1 ตัวอักษร

- **Severity**: `P1`
- **Category**: Broken Input / Filter UX
- **File & Line**: `src/ui.js:3054, 3210-3213` (`inpNpcDirectorySearch`) และ `src/ui.js:9258, 9525-9528` (`inpLegislationGlobalSearch`)
- **Evidence & Root Cause**:
  - ทั้ง `inpNpcDirectorySearch` และ `inpLegislationGlobalSearch` ถูกสร้างขึ้นใหม่ภายใน Template String ของ `dossierBox.innerHTML = ...` และ `box.innerHTML = ...`
  - เมื่อเกิด `input` event โค้ดเรียก `renderNPCMindsView()` / `renderLegislationWindow()` ทันที ซึ่งเขียนทับ `innerHTML` ทั้งก้อนและทำลาย Element `<input>` ตัวเดิมทิ้งโดยไม่มีการคืน `.focus()` หรือตำแหน่ง Cursor (`selectionStart`/`selectionEnd`)
- **Domino Impact**: ผู้ใช้พิมพ์ได้แค่ 1 ตัวอักษรแล้วเคอร์เซอร์หลุดทันที ต้องคลิกช่องค้นหาใหม่ทุกตัวอักษร ทำให้ระบบค้นหาตัวละคร 2,884 คน และระบบค้นหากฎหมาย 60 ประเทศแทบใช้งานไม่ได้จริง
- **Recommended Fix**: แยกการอัปเดตเฉพาะ `tbody` (ตารางรายชื่อ) ออกจากการ Re-render แถบ Filter หรืออย่างน้อยเก็บ `selectionStart` / `selectionEnd` และคืน `.focus()` ให้ `<input>` หลัง Re-render (พร้อมเพิ่ม Debounce 150ms สำหรับ `renderNPCMindsView`)

---

### [W3-06-08] แผง Dropdown ตายสนิทไร้ Listener และข้อความชวนกดปุ่มสั่งการที่ถูกลบไปแล้วใน v2.7.1 กระจายใน 6 หน้าต่าง

- **Severity**: `P1`
- **Category**: Pure Observer Cleanup / Dead Controls & Stale Copy
- **File & Line**:
  - **Dead Dropdowns (ไร้ Event Binding 100%)**:
    - `src/ui.js:9423-9451` (`renderLegislationWindow` แท็บ `retaliation`): แสดง Dropdown 3 ตัว (`selRegimeTargetState`, `selRegimeTargetType`, `selRegimeSponsor`) ใต้หัวข้อ "ศูนย์จำลองการตอบโต้... & การแทรกแซงเปลี่ยนระบอบ" แต่ **ไม่มี `addEventListener` ผูกอยู่เลยแม้แต่ตัวเดียว** เปลี่ยนค่าแล้วไม่มีผลใดๆ
    - `src/ui.js:9344-9350, 9556-9558` (`renderLegislationWindow` แท็บ `policies`): แสดง `selPolSponsorState` ที่อัปเดต `uiState.legislationSponsorStateId` แต่ค่านี้ไม่ได้ถูกนำไปแสดงหรือใช้ที่ไหนอีกเลยหลังลบปุ่มประกาศนโยบาย
  - **Stale Command-Button Copy (อ้างถึงปุ่มที่ถูกลบไปแล้วใน v2.7.1)**:
    - `src/ui.js:8655-8656, 8667` (`renderSummitWindow`): หัวข้อ "Observer Summit Launcher" + ข้อความว่าง `กดปุ่ม "🕊️ จัดซัมมิตทันที" ด้านบน`
    - `src/ui.js:8880, 8890` (`renderSummitWindow` แท็บ `tradewar`): หัวข้อ "แผงควบคุมผู้สังเกตการณ์: ประกาศมาตรการ..." + ข้อความว่าง `กดปุ่ม "⚔️ ประกาศมาตรการ" ด้านบน`
    - `src/ui.js:9185` (`renderLegislationWindow` แท็บ `bills`): ป้าย `เลือกประเทศที่ต้องการตรวจสอบหรือสั่งร่างกฎหมาย`
    - `src/ui.js:9961` (`renderShadowWindow` แท็บ `disaster`): `สามารถกดปุ่ม "🌪️ สร้างภัยพิบัติ" ด้านบนเพื่อจำลองสถานการณ์ได้ทันที`
    - `src/ui.js:10158` (`renderShadowWindow` แท็บ `scandal`): `สามารถกดปุ่ม "📰 จุดชนวนเรื่องอื้อฉาว" ด้านบนเพื่อเปิดโปงคดีได้ทันที`
    - `src/ui.js:10820` (`renderKinWindow` แท็บ `referendum`): `สามารถสั่งจัดประชามติได้จากแผง Observer ด้านบน`
    - `src/ui.js:10914` (`renderKinWindow` แท็บ `underground`): `สามารถกด "🔥 จุดชนวนขบวนการ" ด้านบนเพื่อจำลองได้ทันที`
    - `src/ui.js:11342` (`renderFoundersWindowV270`): `กดปุ่มด้านบนหรือเดินเวลาเพื่อให้ผู้ประกอบการก่อตั้งบริษัท`
    - `src/ui.js:12045` (`renderPartiesWindow` แท็บ `bills`): `กดเสนอร่างกฎหมายด้านบนได้ทันที`
- **Domino Impact**: ผู้ใช้เกิดความสับสน พยายามมองหาปุ่มที่ไม่มีอยู่จริง และลองเปลี่ยน Dropdown ในหน้า Legislation/Retaliation ที่ไม่ตอบสนองใดๆ ทำให้ดูเหมือน UI พัง
- **Recommended Fix**:
  1. ลบกล่อง Dropdown ที่ตายแล้วในแท็บ `retaliation` (บรรทัด 9423–9451) และ `selPolSponsorState` (บรรทัด 9344–9350) ออก หรือเปลี่ยนเป็นตัวกรอง (Filter) ฟีดการตอบโต้/นโยบายจริงแทน
  2. ปรับหัวข้อและข้อความ Empty State ทั้ง 9 จุดให้สื่อสารตามโหมด Pure Observer (เช่น "ระบบจำลองจะสร้างเหตุการณ์โดยอัตโนมัติเมื่อเดินเวลา หรือปรับแต่งสถานะได้ที่หน้า Edit Hub")

---

### [W3-06-09] `openFamilyTreeModalV250` รั่ว Event Listener ซ้อนทับ + ปุ่ม `[data-open-family-tree]` ในหน้าต่าง Kin ยิงซ้ำ 2 รอบต่อคลิก

- **Severity**: `P2`
- **Category**: Modal Event Leak / Double Invocation
- **File & Line**: `src/ui.js:10551-10553`, `src/ui.js:11033-11037`, `src/ui.js:12288-12293`
- **Evidence & Root Cause**:
  1. `openFamilyTreeModalV250` ใช้ DOM Element `kinFamilyTreeModalV250` ตัวเดิมซ้ำทุกครั้งที่เปิดหรือคลิกสลับสมาชิกในตระกูล แต่บรรทัด `10551-10553` เรียก `modal.addEventListener('click', ...)` ใหม่ **ทุกครั้ง** โดยไม่ตรวจว่าเคยผูกแล้วหรือยัง ทำให้ Handler สะสมเพิ่มขึ้นเรื่อยๆ
  2. ใน `renderKinWindow` บรรทัด `11033-11037` ผูก Listener ให้ `[data-open-family-tree]` โดยไม่เรียก `e.stopPropagation()` ขณะเดียวกันที่ `DOMContentLoaded` บรรทัด `12288-12293` ก็มี Delegated Listener บน `document` สำหรับ `[data-open-family-tree]` อีกชั้นหนึ่ง ส่งผลให้การคลิกปุ่ม "🌳 เปิดผังราชตระกูล" ในหน้าต่าง Kin เรียก `openFamilyTreeModalV250` **ซ้ำ 2 ครั้งรวด** ต่อ 1 คลิก
- **Domino Impact**: เมื่อผู้ใช้ไล่ดูผังตระกูลหลายสิบคน Modal จะสะสม Click Listener หลายสิบตัว (Memory Leak) และการเปิดจากหน้าต่าง Kin สร้าง HTML ซ้ำซ้อน 2 รอบทุกคลิก
- **Recommended Fix**: ผูก Backdrop Click Listener (`if (e.target === modal) modal.classList.add('hidden')`) **ครั้งเดียว** ตอน `if (!modal)` สร้าง Element ใหม่ (บรรทัด 10507–10512) และลบการผูก `[data-open-family-tree]` ที่ซ้ำซ้อนใน `renderKinWindow` (บรรทัด 11033–11037) ให้ใช้ Delegated Listener กลางที่ `document` จุดเดียว

---

### [W3-06-10] ปัญหาประสิทธิภาพ: วนลูป 21,360 รอบต่อการเรนเดอร์ใน `renderPartiesWindow` + สแกน NPC 2,884 คนทิ้งเปล่าใน `renderShadowWindow` และ `renderKinWindow`

- **Severity**: `P2`
- **Category**: Performance Bug / Dead Expensive Computation
- **File & Line**: `src/ui.js:12153`, `src/ui.js:10265-10279`, `src/ui.js:10726-10730`, `src/ui.js:9118`, `src/ui.js:8955`
- **Evidence & Root Cause**:
  1. **`renderPartiesWindow` (`src/ui.js:12153`)**: ใน Dropdown เลือกประเทศ `allStates.map(...)` เรียก `Engine.getActivePartiesOfStateV260(world, s.id, true).length` ครบทั้ง 60 ประเทศทุกครั้งที่เรนเดอร์ โดยแต่ละครั้งฟังก์ชันจะสแกนพรรคทั้งหมด 356 พรรค = **21,360 รอบ** ต่อการสลับแท็บหรือ Tick 1 ครั้ง
  2. **`renderShadowWindow` (`src/ui.js:10265-10279`)**: ในแท็บ `defection` โค้ดยังคงวน `Object.values(world.npcs).filter(...)` (2,884 คน) **2 รอบเต็ม** เพื่อคำนวณ `tier2Npcs` และ `targetPlotNpcs` ที่เคยใช้กับฟอร์มสั่งการ แต่ปัจจุบันไม่ได้นำมาแสดงผลที่ไหนเลย
  3. **`renderKinWindow` (`src/ui.js:10726-10730`)**: ในแท็บ `dynasty` โค้ดยังคงวน `Object.values(world.npcs).filter(...)` (2,884 คน) เพื่อสร้าง `unmarriedNpcs` สำหรับฟอร์มแต่งงานที่ถูกลบไปแล้ว
  4. **`renderLegislationWindow` (`src/ui.js:9118`)** และ **`renderSummitWindow` (`src/ui.js:8955`)**: เรียก `Engine.getLegislationGlobalSummaryV230(world)` และคำนวณ `selMigState` แต่ไม่ได้นำไปใช้เลย
- **Domino Impact**: ทำให้เฟรมเรตตกและเกิดอาการหน่วงทุกครั้งที่เปิดหน้าต่าง Parties/Shadow/Kin หรือเมื่อเกมกำลังรันความเร็วสูง (5x–15x) ขณะเปิดหน้าต่างเหล่านี้ค้างไว้
- **Recommended Fix**:
  1. ใน `renderPartiesWindow` นับจำนวนพรรคต่อรัฐในรอบเดียว ($O(P)$) ด้วย Map `{ [stateId]: count }` ก่อนเข้า `.map()` ของ 60 รัฐ (ลดจาก 21,360 เหลือ 356 รอบ)
  2. ลบ Dead Computation ใน `renderShadowWindow:10265-10279`, `renderKinWindow:10726-10730`, `renderLegislationWindow:9118`, และ `renderSummitWindow:8955`

---

### [W3-06-11] ขาด Pagination และระบบค้นหา — ตัดข้อมูลทิ้งถาวรในหน้าต่างที่มี Entity จำนวนมาก (NPCs, Houses, Parties, Youths)

- **Severity**: `P2`
- **Category**: Performance / Missing Pagination & Truncated Data Access
- **File & Line**: `src/ui.js:3233`, `src/ui.js:10664`, `src/ui.js:11474`, `src/ui.js:11978, 11981`, `src/ui.js:11366`
- **Evidence & Root Cause**:
  จากการตรวจสอบปริมาณ Entity จริงในโลก v2.7.1:
  1. `renderNPCMindsView` (`3233`): แสดง `npcs.slice(0, 80)` จาก **2,884 NPCs** โดยไม่มีปุ่มเปลี่ยนหน้า (2,804 คนเข้าดูไม่ได้หากไม่พิมพ์ค้นหา ซึ่งช่องค้นหาก็มีบั๊ก Focus หลุดใน `W3-06-07`)
  2. `renderKinWindow` (`10664`): แสดง `allHouses.slice(0, 24)` จาก **1,757 ตระกูล** โดยไม่มี Pagination และไม่มีช่องค้นหาชื่อตระกูล (1,733 ตระกูลหายไปจากจอถาวรเมื่อดูแบบ `ALL`)
  3. `renderPartiesWindow` แท็บ `web` (`11978, 11981`): BFS Path Finder ตัด Dropdown เหลือ `slice(0, 40)` จาก **356 พรรค** และ `slice(0, 40)` จาก **1,757 ตระกูล** ทำให้ผู้ใช้ตรวจสอบเส้นทางอิทธิพลของพรรคกว่า 88% และตระกูลกว่า 97% ไม่ได้เลย
  4. `renderNextGenWindowV270` (`11474`): ตัดแสดง `youths.slice(0, 30)` จากสูงสุด **400 เยาวชน** โดยไม่มีตัวกรองประเทศ ช่องค้นหา หรือ Pagination
  5. `renderFoundersWindowV270` (`11366`): Dropdown `selInspectCompV270` ยัดบริษัททั้งหมด (สูงสุด 220 แห่ง) ลงใน `<select>` เดียวโดยไม่มีตัวกรองประเทศหรือช่องค้นหา
- **Domino Impact**: ผู้สังเกตการณ์ไม่สามารถสำรวจข้อมูลเชิงลึกของประชากร ตระกูล พรรคการเมือง หรือเยาวชนส่วนใหญ่ในโลกได้
- **Recommended Fix**: เพิ่ม Pagination (`page` / `pageSize` + ปุ่ม ก่อนหน้า/ถัดไป) และช่องค้นหา/กรองตามประเทศให้ `renderNPCMindsView`, `renderKinWindow` (Houses), `renderNextGenWindowV270`, และกรอง BFS Path Finder ตามประเทศที่เลือก (หรือเพิ่มช่องค้นหาแบบ Autocomplete)

---

### [W3-06-12] Schema Desync ระหว่าง `selNpc.family` กับ `selNpc.kinV250` + การใช้ `||` กลบค่า `0` ที่ถูกต้อง

- **Severity**: `P2`
- **Category**: Schema Desync / Falsy Fallback Bug
- **File & Line**: `src/ui.js:3106-3107`, `src/ui.js:9177, 9187`, `src/ui.js:11811`
- **Evidence & Root Cause**:
  1. ใน `renderNPCMindsView` (`src/ui.js:3107`): แสดงคู่สมรส/บุตรจาก `selNpc.family?.married` และ `selNpc.family.childrenCount` จากการตรวจสอบ NPC ทั้ง 2,884 คนใน `world.npcs` พบว่ามีถึง **130 คน** ที่มีบุตรจริงใน `selNpc.kinV250.children` (ซึ่งแสดงใน Modal ผังตระกูล) แต่ `selNpc.family.married === false` และ `childrenCount === 0` ทำให้หน้าแฟ้มบุคคลแสดงว่า `"โสด"` ขัดแย้งกับผังตระกูล
  2. ใน `src/ui.js:3106`: `$${selNpc.wealthM || 4.5}M` — หากตัวละครมีทรัพย์สิน `0` (ล้มละลาย) จะแสดง `$4.5M` แทนที่จะเป็น `$0.0M` และไม่ปัดเศษ `.toFixed(1)`
  3. ใน `src/ui.js:9177, 9187, 11811`: ใช้ `st.parliament?.coalitionSeats || 280` และ `oppositionSeats || 220` — หากประเทศระบอบพรรคเดียวหรือสภาเอกฉันท์มีฝ่ายค้าน `0` ที่นั่ง (`oppositionSeats === 0`) UI จะแสดงผิดเป็น `220` ที่นั่งทันที!
- **Domino Impact**: ข้อมูลสถานะครอบครัว ทรัพย์สิน และที่นั่งฝ่ายค้านในรัฐสภาแสดงผลผิดเพี้ยนจากสถานะจริงใน Engine
- **Recommended Fix**:
  1. ใน `renderNPCMindsView:3107` ให้อ่านจาก `Engine.getKinOfV250(world, selNpc.id)` เป็นหลัก (Fallback ไป `selNpc.family` เฉพาะเมื่อไม่มี `kinV250`)
  2. เปลี่ยน `||` เป็น Nullish Coalescing (`??`) สำหรับค่าตัวเลขที่เป็น `0` ได้ทั้งหมด (`(selNpc.wealthM ?? 4.5).toFixed(1)`, `parl.coalitionSeats ?? 280`, `parl.oppositionSeats ?? 220`)

---

### [W3-06-13] `renderLegislationWindow` แท็บ Retaliation นับกลุ่มระบอบตกหล่น 7 ประเทศ `Authoritarian` (แสดงรวมเพียง 53/60 รัฐ)

- **Severity**: `P2`
- **Category**: Data Omission / Schema Mismatch
- **File & Line**: `src/ui.js:9405-9407`
- **Evidence & Root Cause**:
  - `Engine.REGIME_POWER_RULES_V230` มี 7 ระบอบ และโลก v2.7.1 มีการกระจาย 60 รัฐดังนี้: `Democracy` (37), `Constitutional_Monarchy` (12), `Authoritarian` (7), `One_Party` (2), `Military_Junta` (2)
  - แต่ `src/ui.js:9405-9407` วนแสดงเฉพาะ `['Democracy', 'Oligarchy', 'Military_Junta', 'One_Party']` โดยรวม `Constitutional_Monarchy` เข้ากับ `Democracy` (49 รัฐ) แต่ **ไม่นับ `Authoritarian` (7 รัฐ) และ `Federal_Union` เข้าการ์ดใดเลย** ทำให้ยอดรวมของการ์ดทั้ง 4 ใบได้เพียง 53 จาก 60 รัฐ
- **Domino Impact**: 7 ประเทศในระบอบอำนาจนิยมหายไปจากภาพรวมโครงสร้างอำนาจโลก
- **Recommended Fix**: เพิ่มการ์ด `'Authoritarian'` หรือรวมกลุ่มตามคีย์จริงทั้งหมดใน `REGIME_POWER_RULES_V230` (หรือรวม `Authoritarian` แสดงแยกชัดเจนให้ครบ 60/60 รัฐ)

---

### [W3-06-14] `openPartyDetailModalV260` ขาด Backdrop Close และรายชื่อผู้นำ/สมาชิกพรรคไม่สามารถคลิกเปิดแฟ้มบุคคลได้

- **Severity**: `P2`
- **Category**: Broken Modal UX / Missing Entity Links
- **File & Line**: `src/ui.js:11589-11689`
- **Evidence & Root Cause**:
  1. ต่างจาก `openFamilyTreeModalV250`, Modal รายละเอียดพรรค `partyDetailModalV260` ไม่มี Backdrop click-to-close (คลิกพื้นหลังมืดไม่ปิด) และไม่มีการกด `Escape` เพื่อปิด
  2. รายชื่อหัวหน้าพรรค (`ldr.name`, บรรทัด 11631), รองหัวหน้า (`dep.name`, บรรทัด 11632), และสมาชิกพรรคทุกคน (`m.name`, บรรทัด 11653) ถูกเรนเดอร์เป็นข้อความธรรมดา ไม่มี `data-entity-link="person:..."` และไม่ได้เรียก `bindDynamicDossierLinks(modal)`
- **Domino Impact**: ผู้ใช้ไม่สามารถคลิกเชื่อมโยงจากหน้าต่างพรรคการเมืองไปยังแฟ้มบุคคลของหัวหน้าหรือสมาชิกพรรคได้ ขัดกับมาตรฐาน Entity Cross-Linking ของเกม
- **Recommended Fix**: เพิ่ม Backdrop close listener ตอนสร้าง `modal` ครั้งแรก แปลงชื่อ `ldr`, `dep`, `m` เป็นปุ่ม `data-entity-link="person:${id}"` และผูก Listener ให้ซ่อน Modal ก่อนเรียก `navigateToEntity(...)`

---

### [W3-06-15] Edge-Case Entity Links & Misleading Labels ใน `renderShadowWindow`, `renderFoundersWindowV270`, และ `renderNextGenWindowV270`

- **Severity**: `P3`
- **Category**: UI Edge Case / Entity Link Integrity
- **File & Line**: `src/ui.js:10177-10178`, `src/ui.js:11375`, `src/ui.js:11483`
- **Evidence & Root Cause**:
  1. `renderShadowWindow` (`10177-10178`): หาก `sc.whistleblowerId` หรือ `sc.investigatorId` เป็น `null`/`undefined` โค้ดยังคงสร้าง `<button data-entity-link="person:null">` ให้คลิกได้ (แม้แสดงข้อความ `'แหล่งข่าวลับ'`)
  2. `renderFoundersWindowV270` (`11375`): `const fNpc = (selComp.founderId && world.npcs[selComp.founderId]) || (selComp.ceoId && world.npcs[selComp.ceoId]);` — สำหรับบริษัทเดิม 50 แห่งที่ไม่มี `founderId` โค้ดดึง CEO ปัจจุบันมาแสดงในช่อง "👤 ผู้ก่อตั้ง" ทำให้เข้าใจผิดว่า CEO คือผู้ก่อตั้งบริษัท (เช่น แสดงชื่อเดิมซ้ำทั้งผู้ก่อตั้งและซีอีโอ)
  3. `renderNextGenWindowV270` (`11483`): แสดงชื่อบิดา/มารดา (`p1.name`) เป็นข้อความธรรมดาแทนปุ่ม `data-entity-link="person:${p1.id}"`
- **Domino Impact**: ลิงก์เสียเมื่อกดแหล่งข่าวลับ, ข้อมูลผู้ก่อตั้งบริษัทเดิมคลาดเคลื่อน, และคลิกดูพ่อแม่ของเยาวชนไม่ได้
- **Recommended Fix**: เรนเดอร์ `<button data-entity-link>` เฉพาะเมื่อ `whis`/`inv` มีอยู่จริง, แยก `founderId` ออกจาก `ceoId` (แสดง `"ก่อตั้งยุคดั้งเดิม"` เมื่อไม่มี `founderId`), และทำชื่อ `p1` ใน NextGen เป็นปุ่ม `data-entity-link`

---

### [W3-06-16] ขาดการ Escape เครื่องหมายคำพูดใน HTML Attributes และข้อความล้นวงกลมใน Radial SVG Graph

- **Severity**: `P3`
- **Category**: HTML Escaping / Visual Rendering Bug
- **File & Line**: `src/ui.js:3054`, `src/ui.js:9258`, `src/ui.js:9306`, `src/ui.js:9391`, `src/ui.js:9469`, `src/ui.js:11927-11933`
- **Evidence & Root Cause**:
  1. มีการแทรกสตริงลงใน HTML Attributes โดยตรงโดยไม่ Escape `"` (เช่น `value="${uiState.dossierNpcSearch}"`, `data-leg-deep-title="${...}"`, `data-pol-deep-title="${...}"`, `data-ret-deep-title="${...}"`) หากชื่อกฎหมาย/นโยบายหรือคำค้นหามีเครื่องหมาย `"` จะทำให้โครงสร้าง HTML Attribute ขาดทันที
  2. ใน `renderPartiesWindow` แท็บ `web` (`11927-11933`) วงกลมโหนดรอบนอกมีรัศมีเพียง `r="18"` (เส้นผ่านศูนย์กลาง 36px) แต่ใส่ข้อความสูงสุด 16 ตัวอักษรไทย (`font-size="8.5"`) ทำให้ข้อความล้นทะลุวงกลมและซ้อนทับกันเมื่อมี 12 โหนด
- **Domino Impact**: Attribute แตกเมื่อพิมพ์ `"` หรือเจอชื่อกฎหมายที่มีคำพูด และกราฟใยอำนาจอ่านยากเมื่อมีหลายโหนด
- **Recommended Fix**: ใช้ Helper `escapeHtmlAttr(str)` สำหรับทุกค่าที่ฝังใน HTML Attribute และย้ายป้ายชื่อโหนดใน Radial SVG ออกด้านนอกวงกลมตามมุม (`cos/sin`) หรือใช้ `<title>` tooltip ร่วมกับตัวย่อไม่เกิน 6–8 ตัวอักษร

---

## บันทึกการตรวจสอบเพิ่มเติม (Verified Clean Checks)

- **Engine Export Coverage**: ตรวจสอบฟังก์ชันและค่าคงที่ `Engine.*` ทั้ง 38 รายการที่ถูกเรียกในขอบเขต W3-06 (`evaluateNPCOfficeAmbitions`, `getRefugeeSummaryV230`, `getDisasterSummaryV240`, `getKinOfV250`, `getInfluenceSummaryV260`, `explainInfluenceV260`, `getTopNeedsV270` ฯลฯ) พบว่ามี Export ครบถ้วนทุกตัว (`Missing Engine exports: []`)
- **Read-Only Audit Compliance**: ไม่มีการแก้ไขไฟล์ใดๆ ภายใน `/working_dir/c_e0709140ac013b10/world2026_dev/`
