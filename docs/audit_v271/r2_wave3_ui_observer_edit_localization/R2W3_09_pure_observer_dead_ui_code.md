# รายงานการตรวจสอบเชิงลึก รอบที่ 2 (Pass-2 Deep Forensic Re-Audit) — Auditor R2W3-09: Pure Observer Compliance, Read-Path Mutations, Event Listener Leaks, Global Pollution & Dead UI/CSS Code

- **รหัสผู้ตรวจ (Auditor ID):** `R2W3-09`
- **เป้าหมายการตรวจสอบ (Read-Only):** World 2026 v2.7.1 (`/working_dir/c_e0709140ac013b10/world2026_dev/`)
- **ขอบเขตการวิเคราะห์ด้วย Node.js AST (`acorn`) + Live In-Memory Verification:**
  - `src/ui.js` (12,445 บรรทัด)
  - `index.html` (HTML Shell บรรทัด 1–582, CSS `<style>` บรรทัด 11–44, และสคริปต์ที่ Bundle บรรทัด 583–54602)
  - Cross-verify ฟังก์ชันเป้าหมายใน `src/engine.js` และ `src/geo_data.js`
- **ความสัมพันธ์กับรายงาน Wave 3:** ตรวจสอบและแยกออกทั้งหมดจากข้อค้นพบเดิม 12 รายการของ `W3-09` (`W3-09-01` ถึง `W3-09-12`) โดยรายงานฉบับนี้บรรจุ **เฉพาะข้อค้นพบใหม่เชิงลึกใน Pass-2 ทั้งหมด 10 รายการ (`R2W3-09-01` ถึง `R2W3-09-10`)**
- **วันที่ตรวจสอบ:** 2026-12-10

## สรุปผลการตรวจสอบเชิงปริมาณ (Executive Summary & AST Telemetry)

| ระดับความรุนแรง | จำนวนข้อค้นพบใหม่ (Pass-2) | รหัสปัญหา |
| --- | :---: | --- |
| **P0 (Critical — Read-Path World Corruption)** | **1** | `R2W3-09-01` |
| **P1 (High — Pure Observer Violation / Modal Mutation / Listener Leak)** | **5** | `R2W3-09-02`, `R2W3-09-03`, `R2W3-09-04`, `R2W3-09-05`, `R2W3-09-06` |
| **P2 (Medium — Broken No-Op Feature / Lazy-Init Read Mutations / Global Pollution)** | **3** | `R2W3-09-07`, `R2W3-09-08`, `R2W3-09-09` |
| **P3 (Low — Dead CSS Selector / Orphan `data-*` Attributes)** | **1** | `R2W3-09-10` |
| **รวมข้อค้นพบใหม่ทั้งหมด** | **10** | |

### ตัวเลขสถิติจากการสแกน AST (`acorn`) และ Cross-Reference ทั้งโปรเจกต์
- **โครงสร้าง Scope ของ `src/ui.js`:** ห่อด้วย IIFE เดี่ยวที่บรรทัด 4 (`Top-level statements: 1`, `Top-level functions/vars: 0`) แต่มีการเขียนค่าลง `window.*` โดยตรง 1 จุด (`window.W26_DEBUG` ที่ `src/ui.js:12285`) รวมกับ `window.World2026Engine` (`src/engine.js:11`) และ `window.W26_GEO` (`src/geo_data.js:2`)
- **Duplicate / Shadowed Function Definitions:** พบ **0 รายการ** สำหรับ `FunctionDeclaration` ซ้ำชื่อใน Scope เดียวกัน และ **0 รายการ** สำหรับฟังก์ชันที่ถูก Shadow ข้าม Scope (พบเพียงตัวแปรท้องถิ่นชื่อเดียวกัน `const tabBtn` ใน 2 ฟังก์ชันพี่น้องที่ไม่ซ้อนกันคือ `renderWatchlistWindow` ที่ `L5350` และ `renderNpcProfileTabsV270` ที่ `L11074` ซึ่งปลอดภัย)
- **Dead / Uncalled Functions (ใหม่นอกเหนือจาก Wave 3):** จากการสแกน `FunctionDeclaration` ทั้งหมดและ `const/let/var` Function Expressions 31 รายการ พบฟังก์ชันที่ไม่มีผู้เรียกเพียง `renderWatchlistWhoDidWhatV270` (`L11529–11586`, 58 บรรทัด — รายงานแล้วใน `W3-09-05`) และ Stub ว่าง `bindOccupationButtons` (`L1936–1938` — รายงานแล้วใน `W3-09-10`) ไม่พบ Dead Function Declaration อื่นเพิ่มเติม
- **Unreachable Statements หลัง `return`/`throw`/`break`/`continue`:** พบ **0 รายการ**
- **Inline HTML Event Handlers (`onclick=`, `onchange=`, ฯลฯ):** พบ **0 รายการ** ทั้งใน `index.html` และ `src/ui.js`
- **`addEventListener` ทั้งหมดใน `src/ui.js`:** รวม **186 จุด** — ตรวจสอบทุกจุดแล้วพบ **Event Listener Memory Leak 1 จุดระดับ P1** ที่ผูกซ้ำบน Persistent Modal Element (`openFamilyTreeModalV250` ที่ `L10551`)
- **การเรียก `Engine.ensure*` จากเส้นทางอ่าน/เรนเดอร์ใน `src/ui.js`:** รวม **39 จุด ครอบคลุม 20 ฟังก์ชันเฉพาะ** (รวมถึงการเรียกใน Hot-Path `renderOverlay` ที่ `L1120`)
- **Static CSS Selectors ใน `index.html` (`L11–44`):** ตรวจสอบ 9 Custom Classes และ 1 ID (`#mapCanvasWrap`) พบ **1 Dead CSS Class (`.map-node:hover`)** ที่ไม่มีอยู่ใน HTML หรือ JS แล้ว

## รายละเอียดข้อค้นพบใหม่เชิงลึก (Pass-2 Verified Findings)

### `R2W3-09-01` — Read-Path Economic Corruption: การเปิดหน้าแฟ้มบริษัท (`renderDedicatedEntityPage`) รัน `Engine.enrichCompaniesConnectionV200(world)` แก้ไขทุนและสัญญาทั่วโลกทุกครั้งที่เรนเดอร์

- **ระดับความรุนแรง:** P0
- **หมวดหมู่:** Read-Path World Mutation / Simulation State Corruption (Pure Observer Violation)
- **ตำแหน่งที่พบ:** `src/ui.js:7373–7374` (`renderDedicatedEntityPage`) → `src/engine.js:12063–12090` (`enrichCompaniesConnectionV200`)
- **หลักฐานเชิงนิติเวชและสาเหตุรากเหง้า:**
  - ใน `renderDedicatedEntityPage()` เมื่อผู้ใช้คลิกเปิดหน้าแฟ้มข้อมูลของบริษัทใดก็ตาม (`resolved.type === 'company'`) บรรทัด `src/ui.js:7374` เรียก `Engine.enrichCompaniesConnectionV200(world)` โดยตรงในเส้นทางเรนเดอร์:
    ```js
    // src/ui.js:7373-7374
    } else if (resolved.type === 'company') {
      Engine.enrichCompaniesConnectionV200(world);
    ```
  - ฟังก์ชัน `enrichCompaniesConnectionV200(world)` (`src/engine.js:12063–12090`) **ไม่ใช่ฟังก์ชัน Read-Only หรือ Idempotent Lazy-Init** แต่เป็นการวนลูปแก้ไข **ทุกบริษัทใน `world.companies` ทั้งโลก** ทุกครั้งที่ถูกเรียก:
    - `src/engine.js:12068–12071`: หากประเทศของบริษัทอยู่ในภาวะสงครามและเป็นสาย `defense` จะบวก `co.contractsCount = Math.min(18, (co.contractsCount || 2) + 1)` และบวกทุน `co.capitalB = rnd1(Math.min(650, (co.capitalB || 30) + 1.2))` ทันที
    - `src/engine.js:12072–12075`: บริษัทขนาดใหญ่ใดก็ตามที่มี `co.capitalB > 380` จะถูกหักทุนลง `-4%` (`co.capitalB = rnd1(co.capitalB * 0.96)`) ทุกครั้งที่เรนเดอร์
    - `src/engine.js:12085–12088`: แก้ไข `ceo._manualEconomicInfluence` และตั้ง `ceo._powerDirty = true` ให้ CEO ทุกคน
  - **ผลพิสูจน์จากการรัน Node.js จริง (In-Memory Read-Only Test ที่ `tick = 0`, ไม่มีการเดินเวลาเลยแม้แต่วันเดียว):**
    - จำลองสถานการณ์สงคราม `US` vs `CN` และตั้งค่าบริษัทขนาดใหญ่ `COMP_TH_DTI` ที่ `$450.0B` จากนั้นจำลองการเปิด/รีเฟรชหน้าแฟ้มบริษัท 10 ครั้งขณะเกมหยุดชั่วคราว (`tick = 0`):
      - `COMP_LOCKHEED` (*Lockheed-General Defense Corp*): `capitalB` พุ่งจาก **`$96.2B` → `$108.2B` (`+$12.0B`)** และ `contractsCount` พุ่งจาก **`3` → `13` (+10 สัญญา)**
      - `COMP_TH_DTI`: `capitalB` ถูกดูดหายจาก **`$450.0B` → `$366.9B` (`-$83.1B` หรือ `-18.5%`)**
- **ผลกระทบแบบโดมิโน:**
  - ทำลายกฎ Pure Observer อย่างร้ายแรงที่สุด เพราะแค่ผู้เล่นเปิดดูหน้าแฟ้มบริษัท หรือกด Back/Forward หรือปล่อยเกมเดินเวลาขณะเปิดหน้าบริษัทไว้ ระบบจะปั่นทุนบริษัทอาวุธในประเทศทำสงครามให้ทะลุเพดาน และบั่นทอนทุนบริษัทยักษ์ใหญ่ทั่วโลกทุกครั้งที่หน้าจอรีเรนเดอร์ ส่งผลบิดเบือนทั้งอิทธิพลทางการเมืองของ CEO (`ceo._manualEconomicInfluence`), ดุลอำนาจภาคเอกชน และความเที่ยงตรงของ Simulation
- **แนวทางแก้ไขที่แนะนำ:**
  - ลบการเรียก `Engine.enrichCompaniesConnectionV200(world)` ออกจาก `src/ui.js:7374` โดยเด็ดขาด (ให้เรียกเฉพาะในรอบ Simulation Tick ของ `src/engine.js` เท่านั้น) และให้หน้าแฟ้มบริษัทอ่านฟิลด์ที่มีอยู่แล้วแบบ Pure Read-Only

### `R2W3-09-02` — Pure Observer Violation นอก Edit Hub: ปุ่มและช่องสร้างเมืองใหม่บนแผนที่โลก (`btnMapToggleAddCity` + `handleMapTap`) ยังใช้งานได้จริง

- **ระดับความรุนแรง:** P1
- **หมวดหมู่:** Pure Observer Compliance Violation (Direct World Mutation Outside Edit Hub)
- **ตำแหน่งที่พบ:** `index.html:223–224`, `src/ui.js:1527–1545` (`handleMapTap`), `src/ui.js:1724–1728` (`setupMapCanvasClick`)
- **หลักฐานเชิงนิติเวชและสาเหตุรากเหง้า:**
  - บนแถบเครื่องมือหลักของหน้าแผนที่โลก (`index.html:223–224`) ซึ่งอยู่นอก Edit Hub ยังคงมีช่องกรอกชื่อเมืองและปุ่มสั่งสร้างเมืองเปิดใช้งานอยู่จริง:
    ```html
    <!-- index.html:223-224 -->
    <input id="inpNewMapCityName" type="text" placeholder="ชื่อเมืองใหม่..." ... />
    <button id="btnMapToggleAddCity" type="button" ...>➕🏙️ เพิ่มเมือง</button>
    ```
  - Listener ใน `setupMapCanvasClick()` (`src/ui.js:1724–1728`) สลับค่า `uiState.addCityMode = !uiState.addCityMode` และเมื่อผู้สังเกตการณ์แตะบนพื้นดินในแผนที่ `handleMapTap()` (`src/ui.js:1527–1545`) จะเรียก **`Engine.createCustomCity(world, { stateId: st.id, name: customName, x: coords.x, y: coords.y })`** (`src/ui.js:1533`) เพื่อเสกเมืองใหม่เข้า `world.cities` พร้อมกำหนดพิกัด `created.geo` และอัปเดต `world.nextId` ทันที
- **ผลกระทบแบบโดมิโน:**
  - ผู้เล่นในโหมด Pure Observer สามารถเสกเมืองใหม่ไม่จำกัดจำนวนลงบนแผนที่โลกได้โดยตรงจากหน้าแผนที่หลัก (นอก Edit Hub) ซึ่งเปลี่ยนโครงสร้างประชากร คลังเสบียง เศรษฐกิจ และเป้าหมายยุทธศาสตร์ของประเทศนั้นโดยข้ามกรอบ Edit-Only Sandbox
- **แนวทางแก้ไขที่แนะนำ:**
  - ลบ `<input id="inpNewMapCityName">` และ `<button id="btnMapToggleAddCity">` ออกจากแถบแผนที่หลัก (`index.html:223–224`) พร้อมบล็อก `if (uiState.addCityMode)` (`src/ui.js:1527–1545`) และ Listener (`src/ui.js:1724–1728`) หรือย้ายฟีเจอร์การเพิ่มเมืองเข้าไปอยู่ภายใต้แท็บ `Edit Hub -> Cities` เท่านั้น

### `R2W3-09-03` — Read-Path Modal Mutation: `openV230SyntheticDeepModal()` แทรกเหตุการณ์ปลอม `SYN_*` ลงใน `world.chronicle` ถาวรเพียงแค่เปิด Modal อ่านรายงาน

- **ระดับความรุนแรง:** P1
- **หมวดหมู่:** Read-Path World Mutation (Dirtying Live `world.chronicle` on Modal Open)
- **ตำแหน่งที่พบ:** `src/ui.js:8554–8581` (`openV230SyntheticDeepModal`) และจุดเรียกใช้งานทั้ง 5 จุดที่ `src/ui.js:9087`, `9097`, `9544`, `9565`, `9574`
- **หลักฐานเชิงนิติเวชและสาเหตุรากเหง้า:**
  - เมื่อผู้ใช้คลิกเปิดดูรายงานเจาะลึกในหน้า Summit (`L9087`), Trade War (`L9097`), Legislation (`L9544`), Executive Policy (`L9565`), หรือ Retaliation (`L9574`) ระบบจะเรียก `openV230SyntheticDeepModal(...)`
  - หากไม่พบเหตุการณ์เดิมที่ตรงเงื่อนไขใน `world.chronicle` ฟังก์ชันจะสร้างอ็อบเจกต์สังเคราะห์ `synEv` (`id: SYN_${category}_${world.tick}_${stateId}`) แล้วสั่ง **`world.chronicle.unshift(synEv)` (`src/ui.js:8578`)** และ **`Engine.enrichChronicleEventV220(world, synEv)` (`src/ui.js:8579`)** เพื่อแทรกเหตุการณ์สังเคราะห์ลงใน Live `world.chronicle` ของโลกจำลองโดยตรง
- **ผลกระทบแบบโดมิโน:**
  - เพียงแค่ผู้ใช้คลิกอ่านรายละเอียดเหตุการณ์ใน UI กลับกลายเป็นการสร้างรายการประวัติศาสตร์ใหม่ปลอม (`SYN_*`) ใส่เข้าไปใน `world.chronicle` ถาวร ส่งผลให้เหตุการณ์สังเคราะห์เหล่านี้โผล่ขึ้นในหน้า Chronicle หลัก หน้า Watchlist และถูกบันทึกลงไฟล์ Save JSON ด้วย อีกทั้งหากคลิกเปิดอีกครั้งใน Tick ถัดไปจะสร้างรายการซ้ำ `SYN_*` เพิ่มขึ้นเรื่อยๆ
- **แนวทางแก้ไขที่แนะนำ:**
  - ส่งอ็อบเจกต์ `synEv` (ที่ Enrich แบบ Pure/Ephemeral โดยไม่เพิ่ม `world._chronSeq` และไม่ `unshift` ลง `world.chronicle`) เข้า `openChronicleDeepReportModalV220(synEv)` โดยตรง (ซึ่งรองรับรับอ็อบเจกต์ `evOrId` อยู่แล้วที่ `src/ui.js:9838`) โดยห้ามแตะ `world.chronicle`

### `R2W3-09-04` — Read-Path NPC & World State Mutation: `renderNpcProfileTabsV270()` เรียก `Engine.decideLifePathV270()` ที่เปลี่ยนข้อมูล NPC, Memories, `recentDecisions` และ `world.chronicle` ระหว่างการเปิดแท็บโปรไฟล์

- **ระดับความรุนแรง:** P1
- **หมวดหมู่:** Read-Path World Mutation (Simulation Logic Triggered by UI Render)
- **ตำแหน่งที่พบ:** `src/ui.js:11070` (`renderNpcProfileTabsV270`) → `src/engine.js:39628–39742` (`decideLifePathV270`)
- **หลักฐานเชิงนิติเวชและสาเหตุรากเหง้า:**
  - ขณะเรนเดอร์แท็บโปรไฟล์ตัวละคร (`renderNpcProfileTabsV270`) บรรทัด `src/ui.js:11070` ทำการ Fallback เรียกฟังก์ชันตัดสินใจเส้นทางชีวิตโดยตรงหาก NPC ยังไม่มี `n.lifePathV270`:
    ```js
    // src/ui.js:11070
    const lp = n.lifePathV270 || (typeof Engine.decideLifePathV270 === 'function' ? Engine.decideLifePathV270(world, n, null, { silent: true }) : null);
    ```
  - แม้จะส่ง `{ silent: true }` เข้าไป แต่ใน `src/engine.js:39628–39742` ธง `opts.silent` ระงับเพียงการเขียน Chronicle บล็อกท้ายสุด (`L39738`) เท่านั้น ส่วนการกลายพันธุ์ทั้งหมดด้านบนยังคงทำงานเต็มรูปแบบ:
    - เขียนทับ `person.lifePathV270` (`L39664`) และเปลี่ยนแปลงสายอาชีพ `person.track` (`L39668–39710`)
    - เพิ่มความทรงจำผ่าน `recordNPCMemory(person, ...)` (`L39715`)
    - บวก `world.lifePathV270.trackCounts[choice]++` (`L39718`) และ `world.lifePathV270.recentDecisions.unshift(...)` (`L39719`)
  - **ผลพิสูจน์จากการรัน Node.js จริง:** เมื่อทดสอบกับ `NPC_1001` (ที่ไม่มี `lifePathV270` เช่น NPC จากเซฟเก่าหรือเพิ่งสปอว์น) ด้วย `Engine.decideLifePathV270(w, sampleNpc, null, { silent: true })` พบว่า **`memories` เพิ่มจาก `1 → 2`**, **`world.lifePathV270.recentDecisions` เพิ่มจาก `0 → 1`**, และ **`world.chronicle.length` เพิ่มจาก `18 → 19`** ทั้งที่ส่ง `{ silent: true }`!
- **ผลกระทบแบบโดมิโน:**
  - การคลิกเปิดดูโปรไฟล์ NPC ในโหมดผู้สังเกตการณ์จะไปบังคับตัดสินใจเส้นทางชีวิต (ด้วย Softmax RNG) เปลี่ยน `track`, เพิ่มบันทึกความทรงจำ และเขียนข้อมูลลง `world.lifePathV270` / `world.chronicle` ของโลกจำลองทันที ทำให้โลกเปลี่ยนไปตามลำดับการคลิกดูของคนเล่น
- **แนวทางแก้ไขที่แนะนำ:**
  - เปลี่ยนให้ `renderNpcProfileTabsV270` แสดงข้อความสถานะ *"ยังอยู่ระหว่างการตัดสินใจเส้นทางชีวิต"* เมื่อ `!n.lifePathV270` หรือสร้างฟังก์ชัน Pure Preview (`computeLifePathScoresV270`) ที่ไม่เขียนทับ `person` และไม่แตะ `world.lifePathV270`

### `R2W3-09-05` — Event Listener Memory Leak: `openFamilyTreeModalV250()` ผูก `modal.addEventListener('click', ...)` ซ้ำทุกครั้งที่เปิด Modal หรือคลิกเปลี่ยนสมาชิกในตระกูล

- **ระดับความรุนแรง:** P1
- **หมวดหมู่:** Event Listener Memory Leak / Duplicate Listener Registration on Re-Render
- **ตำแหน่งที่พบ:** `src/ui.js:10506–10566` (`openFamilyTreeModalV250`, โดยเฉพาะ `L10551–10553` และ `L10561–10566`)
- **หลักฐานเชิงนิติเวชและสาเหตุรากเหง้า:**
  - `openFamilyTreeModalV250` สร้าง Element `#kinFamilyTreeModalV250` เพียงครั้งเดียวแล้วเก็บไว้ใน `document.body` เพื่อนำกลับมาใช้ซ้ำ (`L10506–10512`):
    ```js
    // src/ui.js:10506-10512
    let modal = document.getElementById('kinFamilyTreeModalV250');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'kinFamilyTreeModalV250';
      ...
      document.body.appendChild(modal);
    }
    ```
  - แต่ที่บรรทัด `src/ui.js:10551–10553` การผูก Listener ปิดฉากหลัง (`modal.addEventListener('click', (e) => { if (e.target === modal) modal.classList.add('hidden'); });`) ถูกวางไว้ **นอกบล็อก `if (!modal)`** (ต่างจาก `openChronicleDeepReportModalV220` ที่ `L9856` ซึ่งวางไว้ใน `if (!modal)` อย่างถูกต้อง)
  - ยิ่งไปกว่านั้น ทุกครั้งที่ผู้ใช้คลิกปุ่มสมาชิกคนอื่นในผังตระกูล (`[data-tree-focus-npc]` ที่ `L10561–10566`) โค้ดจะเรียก `openFamilyTreeModalV250(id, house ? house.id : null)` ซ้ำแบบ Recursive ส่งผลให้เกิดการซ้อนทับ `click` Listener ใหม่บน DOM Node เดิม `#kinFamilyTreeModalV250` เพิ่มขึ้น +1 ตัวทุกครั้งโดยไม่มีวันถูกถอดออก
- **ผลกระทบแบบโดมิโน:**
  - Closure ของทุก Listener ที่รั่วไหลจะยึดตัวแปรทั้งฟังก์ชัน (`focusNpc`, `house`, `st`, `gen1Html`, `gen2Html`, `gen3Html`, `allHouseMembersHtml`) ค้างไว้ใน Heap Memory ตลอด Session และทุกครั้งที่คลิกภายใน Modal ฟังก์ชัน Callback ทั้งหมด $N$ ตัวจะถูกเรียกซ้ำพร้อมกัน
- **แนวทางแก้ไขที่แนะนำ:**
  - ย้าย `modal.addEventListener('click', (e) => { if (e.target === modal) modal.classList.add('hidden'); });` (`L10551–10553`) เข้าไปไว้ภายในบล็อก `if (!modal) { ... }` (`L10507–10512`)

### `R2W3-09-06` — Pure Observer Boundary Leak นอก Edit Hub: ฟอร์ม Inline Edit 7 ชุดในหน้า Entity Dossier และปุ่มเสกรายงานลงพงศาวดาร (`generateSpecialChronicleReportV220`)

- **ระดับความรุนแรง:** P1
- **หมวดหมู่:** Pure Observer Compliance Violation (Direct World Mutation Controls Outside Edit Hub)
- **ตำแหน่งที่พบ:**
  - Inline Entity Edit 7 ชุดใน `renderDedicatedEntityPage()`: `src/ui.js:7560`, `7589–7592`, `7600–7609` (`btnSaveInlineState`), `7614–7624` (`btnSaveInlineCity`), `7629–7638` (`btnSaveInlinePerson`), `7657–7665` (`btnSaveInlineArmy`), `7670–7678` (`btnSaveInlineCamp`), `7683–7690` (`btnSaveInlineShip`), `7695–7701` (`btnSaveInlineEq`)
  - ปุ่มสร้างรายงานพิเศษลง `world.chronicle`: `src/ui.js:5066`, `5072`, `5179–5191` (`[data-gen-special-report]` ใน Watchlist) และ `src/ui.js:5559`, `5613–5625` (`[data-chron-gen-special]` ใน Chronicle) → `src/engine.js:16546` (`addChronicle`)
- **หลักฐานเชิงนิติเวชและสาเหตุรากเหง้า:**
  - **1) ฟอร์มแก้ข้อมูลสด 7 ชุดนอก Edit Hub:** หน้า Dedicated Entity Dossier (`renderDedicatedEntityPage`) ซึ่งเป็นหน้าส่องข้อมูล (Observer Dossier) ยังคงมีปุ่ม `btnToggleInlineEntityEdit` (`L7560, 7589`) ที่เปิดฟอร์มแก้ไขค่า `world` โดยตรงสำหรับ 7 ประเภทเอนทิตี ได้แก่ รัฐ (`gdpB`, `treasuryB`, `stability`, `approval`, `policy`), เมือง (`popM`, `infrastructure`, `economy`, `troops`, `fuel`, `ammo`), บุคคล (`age`, `intelligence`, `ambition`, `military`, `satisfaction`, `grievance`), กองทัพ, ค่ายทหาร, เรือรบ และยุทโธปกรณ์ โดยไม่ผ่าน Edit Hub
  - **2) ปุ่มเสกรายงานพิเศษลงพงศาวดารโลก:** ปุ่ม `[data-gen-special-report]` ในหน้า Watchlist และ `[data-chron-gen-special]` ในหน้า Chronicle เรียก `Engine.generateSpecialChronicleReportV220(world, fmtId, ...)` ซึ่งจบด้วยการเรียก **`addChronicle(world, chosenFormat, text, focusState.id, refs)` (`src/engine.js:16546`)** ฉีดรายการเหตุการณ์ใหม่ลง `world.chronicle` ตามคำสั่งคลิกของผู้เล่น (และยังใช้ RNG ภายในฟังก์ชัน)
- **ผลกระทบแบบโดมิโน:**
  - ขัดกับสถาปัตยกรรม Pure Observer + Edit-Only Sandbox ที่กำหนดให้การแก้ไข `world` ทุกชนิดถูกรวมศูนย์ไว้เฉพาะใน Edit Hub ส่วนปุ่มเสกรายงานพิเศษทำให้ผู้เล่นสามารถปั๊มรายการลงในพงศาวดารโลกได้ไม่จำกัดนอกรอบ Simulation
- **แนวทางแก้ไขที่แนะนำ:**
  - เปลี่ยนปุ่ม `btnToggleInlineEntityEdit` ในหน้า Entity Dossier ให้เป็นปุ่มทางลัดพาไปยังหน้า Edit Hub ของเอนทิตีนั้นแทน (เหมือน `btnStateJumpEdit` / `btnCityJumpEdit`) และลบฟอร์ม `btnSaveInline*` ทั้ง 7 ชุดออก
  - สำหรับรายงานพิเศษใน Watchlist/Chronicle ให้เปลี่ยนเป็นระบบ Preview แบบ Read-Only ที่ไม่เขียนลง `world.chronicle` (หรือไม่เรียก `addChronicle`)

### `R2W3-09-07` — Broken / No-Op Feature: `btnSaveInlineEq` แก้ไขค่าบน Shallow Clone ชั่วคราวแล้วทิ้งทันที แต่แสดง Toast ว่าบันทึกสำเร็จ

- **ระดับความรุนแรง:** P2
- **หมวดหมู่:** Broken UI Handler / Silent Data Loss (No-Op Mutation)
- **ตำแหน่งที่พบ:** `src/ui.js:7693–7702` (`renderDedicatedEntityPage`) → `src/engine.js:4770–4778` (`findEquipmentSpec`), `src/engine.js:4904–4916` (`resolveEntity`)
- **หลักฐานเชิงนิติเวชและสาเหตุรากเหง้า:**
  - เมื่อผู้ใช้เปิดหน้ายุทโธปกรณ์ (`equipment`, `aircraft`, หรือ `ship`) `Engine.resolveEntity()` เรียก `findEquipmentSpec(id)` (`src/engine.js:4774`) ซึ่งคืนค่าเป็น **Shallow Clone อ็อบเจกต์ใหม่ทุกครั้ง**:
    ```js
    // src/engine.js:4774
    return { ...EQUIPMENT_CATALOG[catKey][modelId], categoryKey: catKey };
    ```
  - จากนั้นใน `src/ui.js:7694–7701` เมื่อผู้ใช้กดบันทึก `btnSaveInlineEq` โค้ดแก้ไข `sp.costM`, `sp.fuelUse`, `sp.maintNeed` ลงบนอ็อบเจกต์ Clone ชั่วคราว `sp` แล้วเรียก `renderDedicatedEntityPage()` (`L7699`) ซึ่งไปเรียก `resolveEntity` ใหม่ ได้อ็อบเจกต์ Clone สดจาก `EQUIPMENT_CATALOG` ที่ค่าเดิมกลับมา 100% ก่อนจะโชว์ Toast หลอกว่า `"✅ บันทึกสเปกยุทโธปกรณ์ ${sp.name} เรียบร้อยแล้ว"`
  - **ผลพิสูจน์จากการรัน Node.js จริง:** ทดสอบกับ `M1A2_SEPv3`: `origCost = 9.8` → แก้ `resA.data.costM = 9999.9` → อ่านใหม่ `resB = Engine.resolveEntity(w, 'equipment:M1A2_SEPv3')` ได้ **`resB.data.costM = 9.8` (`LOST = true`)**
- **ผลกระทบแบบโดมิโน:**
  - ผู้ใช้เสียเวลาแก้สเปกยุทโธปกรณ์และเห็นข้อความยืนยันสีเขียวว่าบันทึกสำเร็จ แต่ค่าทั้งหมดดีดกลับเป็นค่าเดิมทันที 100%
- **แนวทางแก้ไขที่แนะนำ:**
  - ลบฟอร์ม `btnSaveInlineEq` (`src/ui.js:7098`, `7693–7702`) ออก (สอดคล้องกับ `R2W3-09-06`) หรือหากต้องการรองรับการปรับแต่งสเปกรายโลกจริง ต้องเก็บ Override ไว้ใน `world.equipmentOverrides[id]` ผ่าน Edit Hub แทนการแก้ Clone ชั่วคราว

### `R2W3-09-08` — Read-Path Lazy-Init Mutations แพร่กระจาย 39 จุดทั่ว Render Paths (รวม Hot-Path `renderOverlay()` และ Global Swap ใน `watchEventsForUri()`)

- **ระดับความรุนแรง:** P2
- **หมวดหมู่:** Read-Path Lazy-Init Mutations & Fragile Read-Time Global State Swap
- **ตำแหน่งที่พบ:**
  - 39 จุดเรียก `Engine.ensure*` ใน `src/ui.js` (ครอบคลุม 20 ฟังก์ชันเฉพาะ) โดยเฉพาะจุดวิกฤต:
    - `src/ui.js:1120` (`renderOverlay` — รันทุกเฟรม/ทุกครั้งที่ขยับแผนที่): เรียก `Engine.ensureWarMultiFronts(world, w)` ซึ่งเขียนทับ `war.attackerPotential` และ `war.defenderPotential` (`src/engine.js:3716–3717`) ทุกครั้งที่วาดแผนที่
    - `src/ui.js:6449` (`renderDedicatedEntityPage`): เรียก `Engine.ensureNPCPowerModelV200(world, npc)` ซึ่งเขียนทับฟิลด์ NPC 21 จุด (`src/engine.js:10333–10404`)
    - `src/ui.js:6493, 6710, 6752, 6815, 6868, 6937, 7005, 7713`: เรียก `Engine.ensureDeepMilitaryGraphV150(world)` รวม 8 จุดในเส้นทางเรนเดอร์
    - `src/ui.js:2306, 4929, 5509`: เรียก `Engine.enrichChronicleEventV220(world, ev)` ซึ่งบวก `world._chronSeq` และเขียนทับฟิลด์ของ `ev` 18 ฟิลด์ขณะเรนเดอร์ฟีดข่าว
    - `src/ui.js:11309`: เรียก `Engine.computeWorldNeedsV270(world)` เขียนทับ `world.needsV270.global` และ `lastUpdatedTick`
  - `src/ui.js:4981–4984` (`watchEventsForUri`): สลับเขียนทับตัวแปร Global **`world.trackedEntities = [uri]`** ชั่วคราวระหว่างฟังก์ชันอ่านข้อมูลแล้วค่อยคืนค่าใน `finally`
  - `src/ui.js:4995` (`ensureWatchlistReportChecksV210`), `src/ui.js:5210` (`renderWatchlistWindow`): เขียนทับ `world.watchlistReportTypes` และสร้าง `world.watchlistItems = []` ระหว่างเรนเดอร์
- **หลักฐานเชิงนิติเวชและสาเหตุรากเหง้า:**
  - จากการสแกน AST พบว่า `src/ui.js` เรียก `Engine.ensure*` รวม **39 ครั้ง** (20 ฟังก์ชัน: `ensureDeepMilitaryGraphV150` 8x, `ensureWorldSystemsV270` 4x, `ensureWarMultiFronts` 2x, `ensureStateParliamentAndStrategicStatus` 2x, `ensureWorldEntityGraph` 2x, `ensureGlobalFinanceAndCurrencyV210` 2x, `ensureWarCampaignsAndBattles` 2x, `ensureWarMultiFrontsV200` 2x, `ensureLivingAlliancesAndResistanceV210` 2x, `ensureWorldSystemsV230` 2x, `ensureWorldSystemsV250` 2x, และอีก 9 ฟังก์ชันอย่างละ 1x)
  - ฟังก์ชันเหล่านี้บางตัวใช้ RNG (`ensurePartiesV260`, `ensureWorldSystemsV230`, `ensureWorldSystemsV270`) หรือเขียนทับค่าคำนวณใหม่ทุกครั้งโดยไม่เช็ค Cache (`ensureWarMultiFronts` ใน `renderOverlay`)
- **ผลกระทบแบบโดมิโน:**
  - ทำให้การเปิดหน้าต่างต่างๆ ในโหมด Pure Observer ก่อให้เกิด Dirty State ใน `world` (Save JSON ก่อนและหลังแค่ "เปิดดูแท็บ" ไม่เหมือนกัน 100%) และทำให้ `renderOverlay()` ทำงานหนักเกินจำเป็นในการคำนวณ `calculateStateCombatPotential` ซ้ำทุกครั้งที่แพน/ซูมแผนที่
- **แนวทางแก้ไขที่แนะนำ:**
  - ย้ายการเรียก `ensure*` ทั้งหมดไปรันให้ครบครั้งเดียวใน `Engine.createInitialWorld()` และ `Engine.migrateWorld()` (ตอนโหลดเซฟ) และห้ามเรียก `Engine.ensureWarMultiFronts` ใน `renderOverlay()`
  - ปรับ `Engine.getTrackedChronicleEvents(world, overrideUris)` ให้รับพารามิเตอร์ `overrideUris` แทนการสลับเขียนทับ `world.trackedEntities` ใน `watchEventsForUri()`

### `R2W3-09-09` — Global Namespace Pollution: `window.W26_DEBUG` เปิดเผย `world`, `Engine` และ `uiState` ที่แก้ไขได้โดยตรงบน Global Scope ใน Production Bundle

- **ระดับความรุนแรง:** P2
- **หมวดหมู่:** Global Scope Pollution / Unprotected Production Debug Hook
- **ตำแหน่งที่พบ:** `src/ui.js:12285` (และถูก Bundle ลง `index.html:54440`), ร่วมกับ `src/geo_data.js:2` (`window.W26_GEO`) และ `src/engine.js:11` (`window.World2026Engine`)
- **หลักฐานเชิงนิติเวชและสาเหตุรากเหง้า:**
  - ที่บรรทัด `src/ui.js:12285` โค้ดกำหนดตัวแปร Global โดยไม่มี Guard ตรวจสอบโหมดพัฒนา:
    ```js
    // src/ui.js:12285
    window.W26_DEBUG = {
      get world() { return world; },
      uiState,
      Engine,
      renderAll: () => renderAll(),
      mapState: () => MS,
      focusLonLat: (lon, lat, z) => { ... }
    };
    ```
  - ทำให้หน้าต่าง Production (`index.html`) มี Global Objects 3 ตัว (`window.W26_DEBUG`, `window.World2026Engine`, `window.W26_GEO`) โดย `window.W26_DEBUG` เปิดช่องเข้าถึงทั้ง live mutable `world`, `uiState`, `MS` (map state) และ `Engine` เต็มรูปแบบ
- **ผลกระทบแบบโดมิโน:**
  - เป็นการปล่อย Debug Handle ค้างไว้ใน Production Build ทำให้สคริปต์ภายนอกหรือ Browser Extension สามารถเข้าถึงและแก้ไข Internal State ของแอปได้โดยตรง
- **แนวทางแก้ไขที่แนะนำ:**
  - ครอบการกำหนด `window.W26_DEBUG` ด้วยเงื่อนไข Debug Flag (เช่น `if (location.search.includes('debug=1') || location.hostname === 'localhost')`) หรือคืนค่า Read-Only Snapshot ใน Production

### `R2W3-09-10` — Dead CSS Selector (`.map-node:hover`) และ Orphan `data-*` Attributes (`data-entity-edit`, `data-deep-report-root`)

- **ระดับความรุนแรง:** P3
- **หมวดหมู่:** Dead CSS Rule & Orphan DOM/Data Attributes
- **ตำแหน่งที่พบ:**
  - Dead CSS Rule: `index.html:18–20` (`.map-node:hover`)
  - Orphan Query Handler: `src/ui.js:211` (`data-entity-edit` ภายใน `bindDynamicDossierLinks`)
  - Orphan Rendered Attribute: `src/ui.js:9720` (`data-deep-report-root="1"`)
- **หลักฐานเชิงนิติเวชและสาเหตุรากเหง้า:**
  - **1) Dead CSS `.map-node:hover` (`index.html:18–20`):** จากการสแกนคลาสทั้งหมดใน `<style>` (9 คลาส) เทียบกับ HTML Shell และ `src/ui.js` ทั้งไฟล์ พบว่าคลาส `map-node` มีจำนวนการใช้งาน **= 0 ครั้ง** (ตกค้างมาจากแผนที่ SVG รุ่นเก่าก่อนเปลี่ยนเป็น Canvas v2)
  - **2) Orphan `data-entity-edit` (`src/ui.js:211`):** ภายใน `bindDynamicDossierLinks()` ซึ่งถูกเรียกผูกให้ลิงก์ `[data-entity-link]` มากกว่า 30 จุดทั่วแอป มีบรรทัด `const editFlag = el.getAttribute('data-entity-edit') === 'true';` แต่จากการสแกนทั้ง `index.html` และ `src/ui.js` พบว่า **ไม่มีองค์ประกอบ HTML ใดเลยที่เรนเดอร์แอตทริบิวต์ `data-entity-edit`** (`0` occurrences ใน Markup) ทำให้ `editFlag` เป็น `false` เสมอ 100%
  - **3) Orphan `data-deep-report-root="1"` (`src/ui.js:9720`):** ถูกเรนเดอร์ลง DOM ใน `renderChronicleDeepReportDossierHtmlV220` แต่ไม่มีโค้ด JS หรือ CSS ใดในทั้งโปรเจกต์ที่เรียกอ่านหรือเลือกใช้งานแอตทริบิวต์นี้ (`0` consumers)
- **ผลกระทบแบบโดมิโน:**
  - ไม่มีผลกระทบต่อ Runtime แต่เป็น Dead CSS/Attribute Residue ที่ตกค้างจากการรีแฟกเตอร์แผนที่ v2 และระบบ Entity Edit
- **แนวทางแก้ไขที่แนะนำ:**
  - ลบกฎ `.map-node:hover` (`index.html:18–20`), ลบการอ่าน `data-entity-edit` (`src/ui.js:211`), และลบ `data-deep-report-root="1"` (`src/ui.js:9720`) หากไม่มีแผนใช้งานต่อ
