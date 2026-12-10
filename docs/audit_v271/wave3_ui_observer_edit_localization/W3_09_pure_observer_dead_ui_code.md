# รายงานการตรวจสอบเชิงลึก Auditor W3-09: Pure Observer Compliance, Dead UI Code & Orphan Event Listeners

- **รหัสผู้ตรวจ (Auditor ID):** W3-09
- **เป้าหมายการตรวจสอบ:** World 2026 v2.7.1 (`/working_dir/c_e0709140ac013b10/world2026_dev/`)
- **ขอบเขตไฟล์ที่ตรวจสอบ (Read-Only):**
  - `src/ui.js` (12,445 บรรทัด)
  - `index.html` (HTML Shell บรรทัด 1–582 และตรวจสอบความตรงกันของสคริปต์ที่ Bundle บรรทัด 42155–54601)
  - Cross-check ฟังก์ชันเป้าหมายใน `src/engine.js`
- **วันที่ตรวจสอบ:** 2026-12-10
- **เลนส์การออกแบบหลัก:** Pure Observer + Edit-Only Sandbox (หลังการลบปุ่มสั่งการผู้เล่น 93+ ปุ่มใน v2.7.1)

---

## สรุปผลการตรวจสอบ (Executive Summary)

| ระดับความรุนแรง | จำนวนที่พบ | รายการรหัสปัญหา |
| --- | :---: | --- |
| **P0 (Critical Crash / Blocker)** | **0** | *(ไม่พบ Null-Dereference `addEventListener` Crash หรือ Duplicate DOM ID)* |
| **P1 (High — Pure Observer Violation / Broken Feature)** | **5** | `W3-09-01`, `W3-09-02`, `W3-09-03`, `W3-09-04`, `W3-09-05` |
| **P2 (Medium — Dead UI Forms / Orphan Listeners / Dead Code)** | **5** | `W3-09-06`, `W3-09-07`, `W3-09-08`, `W3-09-09`, `W3-09-10` |
| **P3 (Low — Dead `uiState` Residue / Leftover UI Copy)** | **2** | `W3-09-11`, `W3-09-12` |
| **รวมทั้งหมด** | **12** | |

### รายการที่ตรวจสอบแล้วผ่านเกณฑ์ (Verified Clean Checks)
1. **Duplicate DOM IDs (`index.html` & `src/ui.js`):** ตรวจสอบ Static ID ทั้งหมด 125 รายการใน `index.html` (บรรทัด 1–582) และ 190 รายการใน `src/ui.js` ไม่พบ ID ซ้ำภายในไฟล์เดียวกัน ไม่พบ ID ชนกันข้ามไฟล์ และไม่พบ Static ID ซ้ำภายใน `.map()` loop
2. **Null-Dereference `addEventListener` Crash:** ไม่พบการเรียก `document.getElementById(...).addEventListener(...)` แบบไม่มี Optional Chaining (`?.`) หรือ Null Check ที่ทำให้เกิด `TypeError: Cannot read properties of null (reading 'addEventListener')` (แม้แต่ `#btnToggleAiTop` ที่ถูกลบไปแล้วก็ใช้ `?.addEventListener`)
3. **Bundle Synchronization:** สคริปต์ `ui.js` ที่ Bundle อยู่ใน `index.html` (บรรทัด 42156–54601) ตรงกับ `src/ui.js` ครบทุกบรรทัด (0 diffs)
4. **Isolated QA Tools:** ตรวจสอบแล้วว่า `Engine.runScenarioTestV200(scId)` (`src/ui.js:3550`) สร้างโลกจำลองแยกต่างหากผ่าน `createInitialWorld(...)` (`src/engine.js:12411`) ไม่ได้แก้ไข Live `world` และปุ่ม `btnRefreshNeedsV270` (`src/ui.js:11233`) เป็นเพียงการคำนวณตารางอ่านอย่างเดียว (`Engine.computeWorldNeedsV270`)

---

## รายละเอียดข้อค้นพบเชิงลึก (Verified Findings)

### W3-09-01
- **Severity:** `P1`
- **Category:** Pure Observer Compliance Violation (Manual Diplomatic/War Command Trigger)
- **Location:** `src/ui.js:4512–4647` (`renderEditWarsAndAlliances`)
- **Evidence & Root Cause:**
  - ภายในแท็บ `Edit Center -> Wars, Fronts & Diplomacy 2.0` ยังคงมีฟอร์มและปุ่มสั่งการสงครามและการทูตโดยตรงที่หลุดรอดจากการเก็บกวาดใน v2.7.1:
    - ปุ่ม `btnApplyDipStatus` (`src/ui.js:4536–4538`, handler `4594–4609`): `"⚡ บังคับใช้สถานะความสัมพันธ์ / สงครามทันที"` เรียก `Engine.setDiplomaticStatus(world, a, b, st)` ซึ่งอนุญาตให้ผู้เล่นสั่งประกาศสงคราม (`War`), สงบศึก (`Peace`), พักรบ (`Truce`), เป็นศัตรู (`Hostile`) หรือเป็นพันธมิตร (`Alliance`) ได้ทันที
    - ปุ่ม `button[data-end-war]` (`src/ui.js:4551`, handler `4611–4619`): `"ยุติสงคราม (Peace)"` เรียก `Engine.setDiplomaticStatus(world, a, b, 'Peace')`
    - ปุ่ม `btnNewAlliance` (`src/ui.js:4563`, handler `4635–4646`) และ `button[data-toggle-alliance]` (`src/ui.js:4578`, handler `4621–4633`): สร้างพันธมิตรใหม่และเพิ่ม/ถอดสมาชิกพันธมิตรด้วยมือ
  - แม้จะอยู่ใน Edit Center แต่ CHANGELOG v2.7.1 ระบุชัดเจนว่าต้องลบ command forms ภายใน Edit Center และคงไว้เฉพาะการแก้ไขค่าสถานะพื้นฐาน (Edit-Only)
- **Domino Impact:**
  - ทำลายหลัก Pure Observer โดยตรง เพราะผู้เล่นยังสามารถสั่งเปิด/ปิดสงครามระหว่างมหาอำนาจและจัดตั้งกลุ่มพันธมิตรข้ามกฎการตัดสินใจของ AI (threat perception / alliance calculus / war exhaustion) ส่งผลให้แนวรบ การค้า เศรษฐกิจ และพงศาวดารบิดเบือนจากธรรมชาติของโลกจำลอง
- **Recommended Fix:**
  - หากต้องการให้เป็น Pure Observer + Edit-Only อย่างเคร่งครัด ให้ลบปุ่มสั่งการ `btnApplyDipStatus`, `data-end-war` และ `btnNewAlliance` หรือแปลงแท็บนี้ให้เป็นเพียงการแก้ไขค่าตัวเลขความสัมพันธ์ (`relationScore`) / `cohesion` ของพันธมิตรเดิมโดยไม่เรียก Action Trigger อย่าง `Engine.setDiplomaticStatus` ที่ไปสร้าง/ปิดอ็อบเจกต์สงครามโดยตรง

---

### W3-09-02
- **Severity:** `P1`
- **Category:** Pure Observer Compliance Violation (Manual Political Action Trigger)
- **Location:** `src/ui.js:4308–4309`, `src/ui.js:4367–4376` (`renderEditNPCs`)
- **Evidence & Root Cause:**
  - ภายใน `renderEditNPCs` ยังคงมีปุ่มสั่งการทางการเมือง 2 ปุ่มที่เรียก Engine Action Function โดยตรง:
    - `btnEditNpcDismiss` (`src/ui.js:4308`, handler `4367–4371`): `"🔄 ปลด/หาคนแทน (Dismiss & Succession)"` เรียก `Engine.handleNPCSuccession(world, npc, 'dismissed', 'ถูกปลดผ่าน Edit Hub')`
    - `btnEditNpcArrest` (`src/ui.js:4309`, handler `4372–4376`): `"⛓️ จับกุม (Arrest)"` เรียก `Engine.handleNPCSuccession(world, npc, 'arrested', 'ถูกควบคุมตัวผ่าน Edit Hub')`
  - ทั้งสองปุ่มไม่ใช่การแก้ไขฟิลด์ตัวเลขของ NPC แต่เป็นการยิงเหตุการณ์ปลด/จับกุมและบังคับ Succession ทันที
- **Domino Impact:**
  - ผู้เล่นสามารถสั่งปลดหรือจับกุมผู้นำรัฐ ผู้บัญชาการทหาร หรือหัวหน้าพรรคการเมืองคนใดก็ได้โดยไม่ต้องผ่านกระบวนการรัฐสภา ศาล หรือรัฐประหารของ AI ทำให้เกิด Cascade ทางการเมืองและสืบทอดตำแหน่งแบบถูกบังคับ
- **Recommended Fix:**
  - ลบปุ่ม `btnEditNpcDismiss` และ `btnEditNpcArrest` พร้อม Event Listener ที่ `src/ui.js:4367–4376` ออกจาก `renderEditNPCs` คงไว้เฉพาะการแก้ไขค่าสถานะและตำแหน่งในฟอร์มบันทึก (`btnSaveNpcEdit`)

---

### W3-09-03
- **Severity:** `P1`
- **Category:** Pure Observer Compliance Violation (Manual Spawn / Production Trigger)
- **Location:** `src/ui.js:4760–4762`, `src/ui.js:4780–4824` (`renderEditCompaniesAndPop`)
- **Evidence & Root Cause:**
  - ภายใน `renderEditCompaniesAndPop` มีปุ่ม Action Trigger 2 ชุดที่ไม่ได้เป็นการแก้ฟิลด์ข้อมูล แต่เป็นการสั่งยิงเหตุการณ์และเสกทรัพยากร/ตัวละคร:
    1. `button[data-boost-comp]` (`src/ui.js:4760–4762`, handler `4787–4808`): `"+ เร่งผลิตยุทโธปกรณ์"` เมื่อกดจะบวกทุนบริษัท `co.capitalB += 15` พร้อมเสก `fuel += 1200`, `ammo += 1200` และยุทโธปกรณ์ (`+15 tanks` / `+8 aircraft` / `+15 apcs`) เข้าค่ายทหารของรัฐนั้นทันที
    2. `btnTriggerAnnualRecruitmentNow` (`src/ui.js:4780–4782`, handler `4810–4824`): `"🎓 จัดสอบคัดเลือกและรับสมัครบุคลากรใหญ่ประจำปีทันที (Grand Intake)"` วนลูปทั้ง 60 รัฐเพื่อเรียก `Engine.generateContextualNPC(...)` สปอว์น `JUNIOR_OFFICER` 60 คนรวดและบวก `world.metrics.recruitments++`
- **Domino Impact:**
  - กดปุ่ม `btnTriggerAnnualRecruitmentNow` ซ้ำๆ จะทำให้ประชากร NPC พุ่งทะลุเพดานการออกแบบ (60 คนต่อ 1 คลิก) กระทบประสิทธิภาพราย Tick และสมดุล Youth/Recruitment Pipeline ใน v2.7.0 ส่วน `data-boost-comp` ทำลายสมดุลการผลิตและโลจิสติกส์ของโลกจำลอง
- **Recommended Fix:**
  - ลบปุ่ม `data-boost-comp` และ `btnTriggerAnnualRecruitmentNow` พร้อม Listener ทั้งสองชุด (`src/ui.js:4787–4824`) และเปลี่ยนแผง Companies ให้เป็นฟอร์มแก้ไขค่า `capitalB` / attribute ของบริษัทแบบตรงไปตรงมา (Edit-Only) หากต้องการให้แก้ค่าได้

---

### W3-09-04
- **Severity:** `P1`
- **Category:** Pure Observer Compliance Violation (Legacy Test Macro / Stockpile Injection Trigger)
- **Location:** `src/ui.js:3665`, `src/ui.js:3752–3757` (`renderEditCities`), `src/ui.js:3820`, `src/ui.js:3878–3883` (`renderEditCamps`)
- **Evidence & Root Cause:**
  - ปุ่ม `btnEditCityMegaStockpile` (`"⚡ อัดทรัพยากร+อาวุธชุดใหญ่ไว้ที่เมืองนี้จุดเดียว"`) และ `btnEditCampMegaStockpile` (`"⚡ อัดทรัพยากร+รถถังไว้ที่ค่ายนี้จุดเดียว (ทดสอบ AI โยกย้าย)"`) ยังคงเรียก `Engine.injectMegaStockpileIntoNode(world, ...)` โดยตรง
  - จากการตรวจสอบ `src/engine.js:2824–2841` ฟังก์ชันนี้เป็น Macro ที่อัดเสบียงมหาศาล (`fuel +18,000`, `ammo +16,000`, `rations +15,000`, `spareParts +8,000`) และยุทโธปกรณ์ชุดใหญ่ (`+280 tanks`, `+320 APCs`, `+140 artillery`, `+60 SAM`, `+45 fighters`, `+25 carrier fighters`) ในคลิกเดียวเพื่อใช้ทดสอบระบบ Convoy ตั้งแต่ยุคเก่า
- **Domino Impact:**
  - เป็นปุ่ม Command/Macro ทดสอบที่ขัดกับแนวทาง Pure Observer + Edit-Only (ผู้เล่นที่ต้องการแก้คลังเสบียงหรือจำนวนอาวุธสามารถพิมพ์ตัวเลขในช่อง Input ที่มีอยู่แล้วในหน้าเดียวกันได้ทันที)
- **Recommended Fix:**
  - ลบปุ่ม `btnEditCityMegaStockpile` (`src/ui.js:3665`) และ `btnEditCampMegaStockpile` (`src/ui.js:3820`) พร้อม Event Listener ที่ `src/ui.js:3752–3757` และ `3878–3883`

---

### W3-09-05
- **Severity:** `P1`
- **Category:** Dead UI Function / Broken v2.7.0 Feature
- **Location:** `src/ui.js:11529–11586` (`renderWatchlistWhoDidWhatV270`)
- **Evidence & Root Cause:**
  - ฟังก์ชัน `renderWatchlistWhoDidWhatV270()` (ความยาว 58 บรรทัด) ถูกประกาศไว้ที่ `src/ui.js:11529–11586` เพื่อแสดงการ์ด *"🕵️ ใครทำอะไร (บันทึก 5 การกระทำล่าสุดของตัวละครที่ติดตาม)"* โดยอ่านข้อมูลจาก `world.watchlistItems`, `world.trackedEntities`, `world.actionLedgerV270`, และ `npc.actionLogV270`
  - จากการสแกนทั้ง `src/ui.js` และ `index.html` พบว่า **มีจำนวนการเรียกใช้ = 0 (0 callers)** — `renderWatchlistWindow()` (`src/ui.js:5207–5459`) ไม่เคยเรียกฟังก์ชันนี้เลยแม้ในแท็บ `chronicle`, `tracked` หรือ `pins`
- **Domino Impact:**
  - ฟีเจอร์หลักของ v2.7.0 Q5 ที่ระบุไว้ใน `CHANGELOG.md` (*"Watchlist section ใครทำอะไร"*) ไม่ปรากฏบนหน้าจอผู้เล่นเลย และโค้ด 58 บรรทัดกลายเป็น Dead Code ที่กินขนาด Bundle เปล่า
- **Recommended Fix:**
  - ตัดสินใจอย่างใดอย่างหนึ่ง: (1) เชื่อม `renderWatchlistWhoDidWhatV270()` เข้าไปใน `renderWatchlistWindow()` (เช่น ใต้รายการติดตามในแท็บ `tracked` หรือแท็บ `pins` หรือสร้างแท็บย่อยใหม่) เพื่อกู้คืนฟีเจอร์ v2.7.0 Q5 ให้ใช้งานได้จริง หรือ (2) ลบทิ้งหากไม่ใช้งานแล้ว

---

### W3-09-06
- **Severity:** `P2`
- **Category:** Dead UI Controls (Unbound Action Form Leftover)
- **Location:** `src/ui.js:1994–2004` (`renderWorldSystemsView`)
- **Evidence & Root Cause:**
  - ใน v2.7.1 ปุ่มสั่งการวิจัยและ Event Listener ของแผง `🔬 ศูนย์วิจัยและพัฒนา (R&D)` ถูกลบออกไปแล้ว แต่ตัวควบคุมฟอร์ม `<select>` และ `<input>` ยังคงถูก Render ทิ้งไว้ครบชุดโดยไม่มี Listener ผูกอยู่แม้แต่ตัวเดียว:
    - `<select id="rdState">` (`src/ui.js:1997`) — 0 references ใน JS
    - `<select id="rdBranch">` (`src/ui.js:1998`) — 0 references ใน JS
    - `<input id="rdAmount" type="range" min="2" max="200" value="20">` (`src/ui.js:1999`) — 0 references ใน JS
    - `<b id="rdAmountLbl">$20B</b>`, `<b id="rdRP">`, `<span id="rdTreasury">`, `<div id="rdInfo"></div>` (`src/ui.js:1999–2003`) — ไม่เคยถูกอัปเดตเมื่อผู้ใช้โต้ตอบ
- **Domino Impact:**
  - ผู้ใช้เห็น Dropdown เลือกประเทศ/สาขา และ Slider ปรับงบ `$20B` ที่โต้ตอบได้ แต่เมื่อเปลี่ยนประเทศหรือลาก Slider ตัวเลข `$20B`, `แต้มวิจัย`, และ `งบคลัง` จะค้างนิ่งไม่เปลี่ยนแปลง ทำให้ดูเหมือน UI พัง/ค้าง
- **Recommended Fix:**
  - ลบ `<input id="rdAmount">`, `rdAmountLbl`, `rdInfo` และแปลงแผง R&D ให้เป็นตาราง/การ์ดแสดงสถานะเทคโนโลยีแบบ Read-Only (หรือหากต้องการให้เปลี่ยนประเทศเพื่อดูแต้มวิจัยอย่างเดียว ให้ผูก `change` listener กับ `rdState` และลบ `rdBranch`/`rdAmount` ที่เป็นฟอร์มสั่งการออก)

---

### W3-09-07
- **Severity:** `P2`
- **Category:** Dead UI Controls (Unbound Console Forms in Legislation Window)
- **Location:** `src/ui.js:9185–9196`, `src/ui.js:9322–9352`, `src/ui.js:9422–9451`, `src/ui.js:9556–9558` (`renderLegislationWindow`)
- **Evidence & Root Cause:**
  - หลังการลบปุ่มสั่งการออกกฎหมาย ประกาศนโยบาย และแทรกแซงเปลี่ยนระบอบใน v2.7.1 ยังมีคอนโซลและฟอร์ม `<select>` ตกค้างอยู่ใน `renderLegislationWindow()` ทั้ง 3 แท็บย่อย:
    1. **แท็บย่อย 3 (`retaliation`, `src/ui.js:9422–9451`):** กล่อง *"🔥 ศูนย์จำลองการตอบโต้ของผู้เสียผลประโยชน์ & การแทรกแซงเปลี่ยนระบอบ (Retaliation & Regime Change Console)"* มี `<select>` ที่ **ไม่มี Event Listener เลย 3 ตัว**:
       - `selRegimeTargetState` (`src/ui.js:9428`) — 0 references ใน JS
       - `selRegimeTargetType` (`src/ui.js:9434`) — 0 references ใน JS
       - `selRegimeSponsor` (`src/ui.js:9444`) — 0 references ใน JS
    2. **แท็บย่อย 2 (`policies`, `src/ui.js:9345–9350`, `9556–9558`):** กล่อง *"Executive Decrees & Foreign Interference Console"* ยังมี `<select id="selPolSponsorState">` ซึ่ง Listener ที่ `src/ui.js:9556–9558` ทำเพียง `uiState.legislationSponsorStateId = e.target.value;` โดยไม่ re-render และไม่มีปุ่มใดนำค่า `legislationSponsorStateId` ไปใช้งานอีกแล้ว
    3. **แท็บย่อย 1 (`bills`, `src/ui.js:9185`):** Label ยังคงเขียนว่า `"1. เลือกประเทศที่ต้องการตรวจสอบหรือสั่งร่างกฎหมาย"` ทั้งที่ไม่มีปุ่มสั่งร่างกฎหมายแล้ว
- **Domino Impact:**
  - ผู้ใช้ที่เลือกประเทศเป้าหมาย ระบอบใหม่ และมหาอำนาจผู้หนุนหลังในแท็บ 3 หรือเลือกผู้แทรกแซงในแท็บ 2 จะไม่เห็นผลลัพธ์ใดๆ เกิดขึ้นบนหน้าจอ เกิดความสับสนว่าคอนโซลพังและขัดกับภาพลักษณ์ Pure Observer
- **Recommended Fix:**
  - ลบกล่อง `Regime Struggle & Retaliation Trigger Console` (`src/ui.js:9422–9451`) ออกทั้งหมด (คงไว้เฉพาะ Overview 4 ระบอบและ Live Retaliation Feed)
  - ลบ `<select id="selPolSponsorState">` (`src/ui.js:9345–9350`) พร้อม Listener (`src/ui.js:9556–9558`) และปรับหัวข้อแท็บ 1–2 ให้เป็น "คู่มืออ้างอิงกฎหมาย / นโยบาย (Read-Only Reference)"

---

### W3-09-08
- **Severity:** `P2`
- **Category:** Orphan Event Listener & Dead DOM Lookup
- **Location:** `src/ui.js:1955–1959` (`renderControlStrips`), `src/ui.js:12303` (`DOMContentLoaded`)
- **Evidence & Root Cause:**
  - ปุ่ม `btnToggleAiTop` ถูกลบออกจาก `index.html` ใน v2.7.1 เพื่อให้ AI ทำงานอัตโนมัติ 100% เสมอ แต่ยังคงมีจุดอ้างอิงกำพร้า 2 จุดใน `src/ui.js`:
    1. `src/ui.js:1955–1959`: `renderControlStrips()` ยังคงเรียก `const top = document.getElementById('btnToggleAiTop');` และพยายามอัปเดตข้อความ/คลาสจาก `world.aiSandbox` ทุกครั้งที่มีการเรนเดอร์ Control Strip
    2. `src/ui.js:12303`: `document.getElementById('btnToggleAiTop')?.addEventListener('click', () => handleAct('toggleAI'));` ผูก Listener กับ Element ที่ไม่มีอยู่จริง และส่ง action `'toggleAI'` ไปยัง `handleAct()` ซึ่งไม่รองรับ `'toggleAI'` อีกต่อไป
- **Domino Impact:**
  - ไม่เกิด Runtime Crash เพราะใช้ `if (top)` และ `?.` ป้องกันไว้ แต่เป็น Orphan Listener และ Dead DOM Query ที่ถูกเรียกซ้ำตลอดการรันโปรแกรม รวมถึงเป็นจุดอ้างอิงสุดท้ายของ `world.aiSandbox` ใน `src/ui.js`
- **Recommended Fix:**
  - ลบบรรทัด `src/ui.js:1955–1959` และ `src/ui.js:12303` ออกทั้งหมด

---

### W3-09-09
- **Severity:** `P2`
- **Category:** Dead / Unreachable UI Action Handler
- **Location:** `src/ui.js:27`, `src/ui.js:1546–1560` (`handleMapTap`)
- **Evidence & Root Cause:**
  - `uiState.carrierMoveMode` ถูกประกาศค่าเริ่มต้นเป็น `false` ที่ `src/ui.js:27` และถูกเซตเป็น `false` ที่ `src/ui.js:1554` โดย **ไม่มีโค้ดส่วนใดในทั้งโปรเจกต์ที่ตั้งค่า `carrierMoveMode = true` อีกเลย** (หลังลบปุ่มสั่งเดินเรือบรรทุกเครื่องบินใน v2.7.1)
  - บล็อก `if (uiState.carrierMoveMode && uiState.selectedMapEntityType === 'carrier') { ... }` ที่ `src/ui.js:1546–1560` (ซึ่งสั่งแก้ `csg.targetX/Y`, `csg.stationX/Y` และแสดง Toast `"⚓ สั่งการ ... เดินเรือไปยัง ..."`) จึงเป็น Dead Code ที่เข้าถึงไม่ได้ 100%
- **Domino Impact:**
  - ทิ้งโค้ดสั่งการทางทหารยุคก่อน v2.7.1 ค้างไว้ในเส้นทางคลิกแผนที่ (`handleMapTap`) ทำให้สับสนในการบำรุงรักษาและขัดกับความสะอาดของ Pure Observer codebase
- **Recommended Fix:**
  - ลบ `carrierMoveMode: false,` ที่ `src/ui.js:27` และลบบล็อก `src/ui.js:1546–1560` ออกจาก `handleMapTap()`

---

### W3-09-10
- **Severity:** `P2`
- **Category:** Dead Computation & Leftover Stub Functions
- **Location:** `src/ui.js:1932`, `1936–1938` (`bindOccupationButtons`), `1962–1970` (`handleAct`), `2074`, `2091–2104` (`renderMapInspectorLegacy`)
- **Evidence & Root Cause:**
  - พบกลุ่มโค้ดตกค้างหลังการตัดปุ่มใน v2.7.1 ที่ยังรันเปลือง CPU หรือเป็น Stub ว่างเปล่า:
    1. **`renderMapInspectorLegacy()` (`src/ui.js:2091–2104`):** ทุกครั้งที่ผู้ใช้คลิกดูเรือบรรทุกเครื่องบิน (CSG) โค้ดยังคงสร้างอาร์เรย์ `allTargets` โดยกวาดทุกค่าย ทุกกองเรือ และทุกเมืองต่างรัฐทั้งหมดมา `sort` ด้วย `Math.hypot` แล้วสร้างสตริง `targetOptionsHtml` 8 `<option>` — **แต่ตัวแปร `allTargets` และ `targetOptionsHtml` ไม่ถูกนำไปใช้ใน HTML Template เลย** (เพราะปุ่มสั่งโจมตีถูกลบออกไปแล้ว)
    2. **`bindOccupationButtons(box)` (`src/ui.js:1936–1938`):** เป็นฟังก์ชันว่าง (มีแต่คอมเมนต์) แต่ยังคงถูกเรียกอยู่ที่ `src/ui.js:1932` และ `src/ui.js:2074`
    3. **`handleAct(act)` (`src/ui.js:1962–1970`):** ปัจจุบันทั้งไฟล์มี `[data-act]` เหลืออยู่เพียงปุ่มเดียวคือ `data-act="openWorld"` (`src/ui.js:1946`) แต่ `handleAct` ยังคงมีโค้ด fallback `renderControlStrips(); renderTopBar(); if (uiState.mainTab === 'world') renderWorldSystemsView();` ที่ไม่เคยถูกเรียกจริง
- **Domino Impact:**
  - เสียรอบ CPU โดยเปล่าประโยชน์ในการรวบรวมและเรียงลำดับเป้าหมายกว่า 500+ โหนดทุกครั้งที่คลิก CSG และเพิ่มความรกของโค้ดด้วยฟังก์ชัน Stub ที่ไม่มีหน้าที่จริง
- **Recommended Fix:**
  - ลบ `allTargets` และ `targetOptionsHtml` (`src/ui.js:2091–2104`)
  - ลบฟังก์ชัน `bindOccupationButtons` (`src/ui.js:1936–1938`) และการเรียกทั้ง 2 จุด (`1932`, `2074`)
  - ยุบ `handleAct` ให้จัดการเฉพาะ `openWorld` หรือเปลี่ยนปุ่ม `data-act="openWorld"` เป็น `data-jump-main-tab="world"` ที่ระบบมี Global Listener รองรับอยู่แล้ว (`src/ui.js:12296–12301`)

---

### W3-09-11
- **Severity:** `P3`
- **Category:** Dead `uiState` State Properties Residue (36 Properties)
- **Location:** `src/ui.js:21–80`, `248`, `501`, `1711`, `8537–8551`, `9923–9935`, `10411–10416`, `11915`, `12299`, `12389`
- **Evidence & Root Cause:**
  - จากการวิเคราะห์การอ่าน/เขียนทุกฟิลด์ของ `uiState` พบตัวแปรที่ **ตายสนิท (Initialized but never read/written)** หรือ **Write-Only (ถูกเขียนค่าไว้แต่ไม่มีโค้ดใดอ่านอีกแล้ว)** รวม **36 ตัวแปร** ซึ่งส่วนใหญ่ตกค้างมาจากฟอร์มคำสั่งที่ถูกลบใน v2.7.1:
    - **ตกค้างจากฟอร์มคำสั่ง Diplomacy / Intel / Summit / Trade War / Legislation / Shadow / Kin (26 ตัว):**
      - `selectedDipAction20`, `selectedForeignPolAction`, `selectedIntelOpType`, `selectedMilIntelType` (ประกาศเริ่มต้น ไม่เคยอ่าน/เขียน)
      - `summitStateA`, `summitStateB`, `summitType`, `twImposerId`, `twTargetId`, `twLevel`, `migrationShowAllStates`, `legislationTargetRegime` (`src/ui.js:8537–8551`, `12299` — Write-Only)
      - `shadowDisStateId`, `shadowDisTypeId`, `shadowDisSeverity`, `shadowScandalStateId`, `shadowScandalTypeId`, `shadowDefectHostId`, `shadowDefectMotive`, `shadowPlotSponsorId`, `shadowPlotKind` (`src/ui.js:9923–9935` — Write-Only)
      - `kinRefStateId`, `kinRefTypeId`, `kinMovStateId`, `kinTerrorStateId`, `kinTerrorKindId` (`src/ui.js:10411–10416` — Write-Only)
      - *(หมายเหตุ: `partiesWebEntityType` ที่ `src/ui.js:11915` เป็น Read-Only ไม่เคยถูกเขียนค่า จะ fallback เป็น `'party'` เสมอ)*
    - **ตกค้างจากระบบแผนที่และ UI รุ่นเก่า (10 ตัว):**
      - `dragStartX`, `dragStartY`, `isDraggingMap`, `mapPanX`, `mapPanY`, `mapZoom`, `stateHubSort` (Initialized ไม่เคยอ่าน/เขียน)
      - `mapRegionFilter` (`501`, `1711`, `12389` — Write-Only), `toastMessage` (`248` — Write-Only), และ `carrierMoveMode` (`27`, `1546`, `1554`)
- **Domino Impact:**
  - ไม่มีผลกระทบต่อ Runtime แต่ทำให้โครงสร้าง State บวมและหลอกนักพัฒนาว่ายังมีการใช้งานฟอร์มคำสั่งเก่าอยู่ (เช่น `src/ui.js:12299` ยังตั้งค่า `uiState.summitStateA = stId` เมื่อกด jump tab ทั้งที่ไม่มีตัวอ่าน)
- **Recommended Fix:**
  - เก็บกวาดลบ `uiState` properties ที่ตายแล้วและบรรทัดกำหนดค่า Write-Only ทั้ง 36 รายการออกในรอบ Refactor ถัดไป

---

### W3-09-12
- **Severity:** `P3`
- **Category:** Leftover What-If / Player-Command UI Copy & Unused Filters
- **Location:** `src/ui.js:1983`, `src/ui.js:4836`, `src/ui.js:5385`, `index.html:452`
- **Evidence & Root Cause:**
  - ยังพบข้อความและตัวกรองบนหน้าจอที่อ้างอิงถึงระบบ What-If / ปุ่มทดสอบ / Player State ที่ถูกยกเลิกไปแล้วใน v2.7.1:
    1. `src/ui.js:5385` (`renderWatchlistWindow`, แท็บ `pins`): หัวข้อยังเขียนว่า `"📌 การ์ดปักหมุด & What-If Sandbox"` และคำอธิบาย `"ดูพัฒนาการระยะยาว หรือทดลองสถานการณ์สมมติ"` ทั้งที่ปุ่ม What-If ถูกลบออกหมดแล้ว
    2. `index.html:452` (Chronicle Filter Bar): ยังมีปุ่มกรอง `<button data-chron-cat="WHAT_IF">` (ซึ่งแมปกับ `src/ui.js:5479, 5488`)
    3. `src/ui.js:4836` (`renderLogisticsView`): ข้อความ Empty State ยังเขียนว่า `"ไม่มีขบวนรถหรือเรือที่กำลังเดินทางในขณะนี้ (ระบบสมดุลแล้ว หรือกดปุ่มทดสอบอัดทรัพยากรไว้เมืองเดียวด้านบน)"` อ้างอิงปุ่มที่ถูกลบออกจากหน้า Logistics ไปแล้ว
    4. `src/ui.js:1983` (`renderWorldSystemsView`): ยังอ้าง `const pst = world.states[world.playerStateId] || live[0];` เพื่อเลือกประเทศเริ่มต้นในแผง R&D ที่ตายแล้ว
- **Domino Impact:**
  - ผู้ใช้เกิดความเข้าใจผิดว่ายังมีโหมด What-If Sandbox หรือปุ่มทดสอบอัดทรัพยากรอยู่บนหน้าจอ ส่งผลต่อความสอดคล้องของประสบการณ์ Pure Observer
- **Recommended Fix:**
  - เปลี่ยนหัวข้อ `src/ui.js:5385` เป็น `"📌 การ์ดปักหมุดติดตามระยะยาว"`
  - ปรับข้อความ `src/ui.js:4836` เป็น `"ไม่มีขบวนรถหรือเรือที่กำลังเดินทางในขณะนี้ (เครือข่ายส่งกำลังบำรุงสมดุลแล้ว)"`
  - พิจารณาลบปุ่ม `data-chron-cat="WHAT_IF"` (`index.html:452`) หากไม่มีเหตุการณ์หมวด `WHAT_IF` ถูกสร้างในโหมด Pure Observer อีกต่อไป
