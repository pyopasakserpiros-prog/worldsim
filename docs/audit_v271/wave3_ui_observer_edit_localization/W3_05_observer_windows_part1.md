# รายงานการตรวจสอบเชิงลึก (Audit Report) — Auditor W3-05
**หัวข้อ:** Observer Windows Part 1 (World Systems, States, Cities, Logistics, Wars, Alliances, Finance)  
**โปรเจกต์:** World 2026 v2.7.1 (`/working_dir/c_e0709140ac013b10/world2026_dev/`)  
**วันที่ตรวจสอบ:** 2026-12-10  
**ขอบเขตไฟล์:** `src/ui.js` (เทียบสัญญาข้อมูลจริงกับ `src/engine.js` และรันตรวจสอบ Schema ด้วย Node.js แบบ Read-Only)  
**เลนส์การออกแบบหลัก:** Pure Observer & Edit-Only + Strict Neutrality

---

## สรุปภาพรวมผลการตรวจสอบ (Executive Summary)

| ระดับความรุนแรง | จำนวน | รหัสประเด็น |
| :--- | :---: | :--- |
| **P0 (Critical)** | 3 | `W3-05-01`, `W3-05-02`, `W3-05-03` |
| **P1 (High)** | 5 | `W3-05-04`, `W3-05-05`, `W3-05-06`, `W3-05-07`, `W3-05-08` |
| **P2 (Medium)** | 4 | `W3-05-09`, `W3-05-10`, `W3-05-11`, `W3-05-12` |
| **P3 (Low)** | 2 | `W3-05-13`, `W3-05-14` |
| **รวมทั้งหมด** | **14** | `W3-05-01` – `W3-05-14` |

### ฟังก์ชันที่ตรวจสอบครบทั้ง 7 หน้าต่าง
1. `renderWorldSystemsView` (`src/ui.js:1972-2075`) + Control Strip (`1943-1970`)
2. `renderStatesWindow` (`src/ui.js:2332-2701`)
3. `renderCitiesWindow` (`src/ui.js:2706-2980`)
4. `renderLogisticsView` (`src/ui.js:4830-4884`)
5. `renderWarsWindow` (`src/ui.js:8005-8191`)
6. `renderAlliancesWindow` (`src/ui.js:8196-8329`)
7. `renderFinanceWindow` (`src/ui.js:8334-8527`)

---

## รายละเอียดประเด็นที่ตรวจพบ (Verified Findings)

### `W3-05-01` — Schema Mismatch รุนแรง 7 ฟิลด์ใน `renderFinanceWindow` ทำให้แสดง `undefined` / `undefined%` / `undefinedt` / `$undefinedB` ครบทั้ง 60 ประเทศ
- **Severity:** `P0`
- **Category:** Schema Mismatch / Data Integrity
- **Location:** `src/ui.js:8358, 8372, 8407, 8411, 8421, 8424, 8432-8434, 8488, 8492, 8494, 8496` (เทียบกับ `src/engine.js:13248-13598` `ensureGlobalFinanceAndCurrencyV210`)
- **Evidence & Root Cause:**  
  จากการรัน `Engine.createInitialWorld(202611717)` และ `Engine.ensureGlobalFinanceAndCurrencyV210(w)` ตรวจพบว่าคีย์จริงใน `state.centralBank`, `state.sovereignDebt` และ `world.globalFinance` ไม่ตรงกับที่ `renderFinanceWindow()` เรียกใช้ถึง **7 จุด**:
  1. **ชื่อธนาคารกลาง:** UI อ่าน `cb.name` (`ui.js:8358, 8407, 8488`) แต่ Engine เก็บใน `cb.bankName` (เช่น `'ธนาคารแห่งประเทศไทย (BOT)'`) → ช่องค้นหาชื่อธนาคารกลางใช้งานไม่ได้, หัวแผงแสดงแค่คำว่า `'ธนาคารกลาง'` และตาราง 60 ประเทศแสดง `'-'` ทุกแถว
  2. **ดัชนีความแข็งค่าเงิน:** UI อ่าน `cb.currencyStrengthIndex` (`ui.js:8421, 8492`) แต่ Engine เก็บเป็น `cb.exchangeRateIndex` (`100`) และ `cb.currencyStability` (`97`) → หน้าจอแสดง **`undefined / 100`** ทุกประเทศ และเงื่อนไขสีแดง `cb.currencyStrengthIndex < 88` เป็น `false` เสมอ
  3. **ทองคำสำรอง:** UI อ่าน `cb.goldReservesTons` (`ui.js:8424, 8494`) แต่ Engine เก็บเป็น `cb.goldTonnes` (`244`) → แสดง **`undefinedt`** ทุกประเทศ
  4. **สถานะถูกโจมตีค่าเงิน:** UI เช็ก `cb.underSpeculativeAttack` (`ui.js:8411`) แต่ Engine เก็บเป็น Array `cb.underSpeculativeAttackBy` (`[]`) → ป้ายเตือน `⚠️ กำลังถูกโจมตีค่าเงิน!` ไม่มีวันแสดงผล
  5. **Bond Yield 10 ปี:** UI อ่าน `sd.bondYield10YPct` (`ui.js:8434, 8496`) แต่ Engine เก็บเป็น `sd.bondYieldPct` (`2.75`) → แสดง **`undefined%`** ทุกประเทศ
  6. **หนี้ในประเทศ / ต่างประเทศ:** UI อ่าน `sd.domesticHeldB` และ `sd.foreignHeldB` (`ui.js:8432-8433`) แต่ `sovereignDebt` ของ Engine มีเฉพาะ `totalDebtB, debtToGdpPct, bondYieldPct, creditRating, annualDebtServiceB, foreignCreditors, inDebtCrisis, bailoutPackage` → แสดง **`$undefinedB`** ทั้งสองช่องทุกประเทศ
  7. **ความผันผวนตลาดการเงินโลก:** UI อ่าน `gf.globalFinancialVolatility || 18` (`ui.js:8372`) แต่ `world.globalFinance` ไม่มีฟิลด์นี้ (มี `globalInflationAvg`, `globalInterestRateAvg`, `activeCurrencyWars`) → แสดงตัวเลขปลอม **`18/100`** ค้างตลอดเกม
- **Domino Impact:** หน้าต่าง Finance แสดงข้อมูลขยะ (`undefined`) แทบทุกคอลัมน์ ทำให้ผู้สังเกตการณ์ไม่สามารถวิเคราะห์เสถียรภาพค่าเงิน ทองคำสำรอง อัตราผลตอบแทนพันธบัตร หรือสัดส่วนเจ้าหนี้ของรัฐใดได้เลย และระบบเตือนการโจมตีค่าเงินบอดสนิท
- **Recommended Fix:**
  - เปลี่ยน `cb.name` → `cb.bankName`, `cb.currencyStrengthIndex` → `cb.exchangeRateIndex` (หรือ `cb.currencyStability`), `cb.goldReservesTons` → `cb.goldTonnes`, `cb.underSpeculativeAttack` → `(cb.underSpeculativeAttackBy && cb.underSpeculativeAttackBy.length > 0)`, `sd.bondYield10YPct` → `sd.bondYieldPct`
  - คำนวณ `foreignHeldB = +Object.values(sd.foreignCreditors || {}).reduce((a, v) => a + (Number(v) || 0), 0).toFixed(1)` และ `domesticHeldB = +Math.max(0, (sd.totalDebtB || 0) - foreignHeldB).toFixed(1)`
  - แสดงค่าจริงจาก `world.globalFinance` เช่น `gf.globalInflationAvg` / `gf.globalInterestRateAvg` / จำนวน `activeCurrencyWars` หรือเพิ่มการคำนวณ `globalFinancialVolatility` ใน Engine ให้ตรงกัน

---

### `W3-05-02` — ช่องค้นหาใน `renderCitiesWindow` และ `renderFinanceWindow` ทำลาย DOM ของตัวเองทุกครั้งที่พิมพ์ 1 ตัวอักษร (Focus Loss on Every Keystroke)
- **Severity:** `P0`
- **Category:** Broken Search / UI State Reset
- **Location:** `src/ui.js:2766, 2779, 2961-2964` (`renderCitiesWindow`) และ `src/ui.js:8362, 8461, 8515-8518` (`renderFinanceWindow`)
- **Evidence & Root Cause:**  
  ```js
  // src/ui.js:2961-2964
  document.getElementById('inpCityWindowSearch')?.addEventListener('input', (e) => {
    uiState.dossierCitySearch = e.target.value;
    renderCitiesWindow(); // ทับ container.innerHTML ทั้งหมด!
  });
  ```
  และรูปแบบเดียวกันเป๊ะที่ `src/ui.js:8515-8518` (`inpFinanceStateSearch` → `renderFinanceWindow()` → ทับ `box.innerHTML`) โดยไม่มีการคืน `focus()` หรือตำแหน่ง cursor (`setSelectionRange`) และไม่ได้แยก DOM ของส่วนรายการผลลัพธ์ออกจาก `<input>`
- **Domino Impact:** ผู้ใช้พิมพ์ตัวอักษรได้เพียง 1 ตัวแล้วเคอร์เซอร์หลุดทันที ต้องเอาเมาส์คลิกกลับเข้าไปในช่องค้นหาใหม่ทุกตัวอักษร ทำให้ฟังก์ชันค้นหาเมือง (474 เมือง) และค้นหาธนาคารกลาง (60 ประเทศ) ใช้งานจริงไม่ได้เลย
- **Recommended Fix:** แยก shell ที่มี `<input>` ออกจากการอัปเดตเฉพาะ list/tbody (`updateCitiesList()`, `updateFinanceTable()`), หรืออย่างน้อยที่สุดให้ตรวจ `document.activeElement?.id` ก่อน re-render แล้วคืน `focus()` และ `setSelectionRange(pos, pos)` หลังอัปเดต DOM

---

### `W3-05-03` — แผง R&D ใน `renderWorldSystemsView` เหลือคอนโทรลควบคุมแบบตาย (`#rdState`, `#rdBranch`, `#rdAmount`) ไม่มี Event Listener และรีเซ็ตกลับ `'TH'` ทุก 5 Tick
- **Severity:** `P0`
- **Category:** Dead Controls / Leftover Manual UI / Tick Reset
- **Location:** `src/ui.js:1983-1985, 1994-2004, 2072-2075`
- **Evidence & Root Cause:**  
  `renderWorldSystemsView()` สร้าง `<select id="rdState">`, `<select id="rdBranch">`, `<input id="rdAmount" type="range" min="2" max="200" value="20" />`, `<b id="rdAmountLbl">$20B</b>` และ `<div id="rdInfo"></div>` แต่จากการค้นหาทั้งไฟล์ `src/ui.js` **ไม่มี `addEventListener` ใดๆ ผูกกับ element เหล่านี้เลย** เมื่อเปลี่ยน `#rdState` ตัวเลขแต้มวิจัย `#rdRP` และงบคลัง `#rdTreasury` ไม่เปลี่ยนตาม, เลื่อน slider `#rdAmount` ป้าย `$20B` ไม่ขยับ, และทุก 5 tick (`ui.js:307-308`) `renderWorldSystemsView()` ทับ `box.innerHTML` รีเซ็ตทุกอย่างกลับเป็น `TH` / `general` / `20`
- **Domino Impact:** ผู้ใช้เจอ dropdown และ slider งบวิจัยที่กดแล้วไม่เกิดอะไรขึ้นเลย (broken UX) และ slider งบ `$20B` สร้างความสับสนว่าสามารถสั่งทุ่มงบวิจัยด้วยมือได้ ขัดกับแนวทาง Pure Observer
- **Recommended Fix:** ลบ slider งบวิจัย `#rdAmount` / `#rdAmountLbl` / `#rdInfo` ที่เป็นซากปุ่มสั่งการด้วยมือทิ้ง แล้วเปลี่ยนแผง R&D เป็นมุมมองสังเกตการณ์ (Read-Only Tech Leaderboard หรือ State Tech Inspector ที่เก็บ `uiState.worldRdInspectStateId` และผูก `change` listener จริง)

---

### `W3-05-04` — หน้าต่าง `wars`, `alliances` และ `finance` ไม่ถูกอัปเดตขณะจำลองเวลาเดิน (Omitted from `startSimulationLoop`)
- **Severity:** `P1`
- **Category:** Broken Live Reactivity / Tick Loop Desync
- **Location:** `src/ui.js:265-311` (`startSimulationLoop`) เทียบกับ `src/ui.js:12228-12236` (`renderAll`)
- **Evidence & Root Cause:**  
  ใน `renderAll()` (`ui.js:12225-12280`) มีการสั่ง render ครบทุกแท็บรวมถึง `military`, `wars`, `alliances`, `finance` แต่ใน `startSimulationLoop()` (`ui.js:269-309`) มี `if/else if` เฉพาะแท็บ `entity` (ซ้ำกัน 2 บรรทัดที่ `269` และ `271`!), `map`, `states`, `cities`, `npcs`, `summit`, `legislation`, `shadow`, `kin`, `parties`, `needs`, `founders`, `nextgen`, `watchlist`, `observer`, `logistics`, `chronicle`, `world` — **ไม่มี `wars`, `alliances`, `finance` และ `military` เลย**
- **Domino Impact:** เมื่อผู้ใช้เปิดแท็บสงคราม พันธมิตร หรือการเงินแล้วกด Play ตัวเลขสงคราม แนวรบ การรบใหม่ ดอกเบี้ย อัตราแลกเปลี่ยน และค่าความเหนียวแน่นพันธมิตรจะค้างนิ่งไม่ขยับเลย (stale UI) จนกว่าจะกด Pause/สลับแท็บ/คลิกฟิลเตอร์
- **Recommended Fix:** เพิ่ม `else if (uiState.mainTab === 'wars' && world.tick % 3 === 0) renderWarsWindow();` (และเช่นเดียวกันสำหรับ `alliances`, `finance`, `military` พร้อม throttle ที่เหมาะสมและรักษา scroll/focus state) และลบเงื่อนไข `uiState.mainTab === 'entity'` ที่ซ้ำกันที่บรรทัด `271`

---

### `W3-05-05` — การละเมิด Strict Neutrality: ฮาร์ดโค้ดค่าเริ่มต้น `'TH'`, `'CITY_TH_BKK'` และ `world.playerStateId` ใน 4 จุด
- **Severity:** `P1`
- **Category:** Strict Neutrality Violation
- **Location:**
  - `src/ui.js:40-41` (`uiState.dossierStateId = 'TH'`, `uiState.dossierCityId = 'CITY_TH_BKK'`) → ใช้ใน `renderStatesWindow` (`ui.js:2337-2340`) และ `renderCitiesWindow` (`ui.js:2719-2722`)
  - `src/ui.js:1983` (`const pst = world.states[world.playerStateId] || live[0];`) ใน `renderWorldSystemsView` (โดย `world.playerStateId` จาก `Engine.createInitialWorld` คือ `'TH'`)
  - `src/ui.js:8343-8345` (`uiState.financeSelectedStateId = 'TH';`) ใน `renderFinanceWindow`
- **Evidence & Root Cause:**  
  หน้าต่าง Observer 4 หน้าต่าง (`World Systems`, `States`, `Cities`, `Finance`) ผูกค่าเริ่มต้นและ fallback ไว้กับประเทศไทย (`'TH'` / `'CITY_TH_BKK'` / `world.playerStateId`) แทนที่จะเป็นกลางตามหลัก Pure Observer Sandbox
- **Domino Impact:** เกิดอคติการนำเสนอต่อรัฐเดียว (`TH`) ทุกครั้งที่เปิดหน้าต่างหลัก ขัดกับข้อกำหนด Strict Neutrality ของ World 2026 v2.7.1 และหาก `'TH'` ถูกลบ/ล่มสลายในกรณี `financeSelectedStateId` (`ui.js:8344`) จะเกิดการกำหนดค่า `'TH'` ซ้ำทุกครั้งที่ render ก่อนจะตกไปใช้ `statesList[0]` ที่บรรทัด `8346`
- **Recommended Fix:** ตั้งค่าเริ่มต้นเป็น `null` แล้วเลือก fallback แบบเป็นกลาง เช่น รัฐอันดับแรกตาม GDP (`statesList.sort((a,b) => b.gdpB - a.gdpB)[0]?.id`) หรือลำดับตัวอักษร และเลิกอ้างอิง `world.playerStateId` ใน Observer UI ทั้งหมด

---

### `W3-05-06` — คลิกเลือกรัฐหรือเมืองในแถบซ้ายของ `renderStatesWindow` และ `renderCitiesWindow` กลับดีดผู้ใช้ออกจากหน้าต่างไปยังแท็บ `entity`
- **Severity:** `P1`
- **Category:** Broken Navigation / Window Usability
- **Location:** `src/ui.js:2683-2687` (`renderStatesWindow`), `src/ui.js:2966-2970` (`renderCitiesWindow`), `src/ui.js:179-185` (`openStateDossier`, `openCityDossier`)
- **Evidence & Root Cause:**  
  แถบด้านซ้ายของ `renderStatesWindow` (`data-select-dossier-state`) และ `renderCitiesWindow` (`data-select-dossier-city`) ถูกออกแบบเป็น Master-Detail คู่กับแผงรายละเอียด 3 คอลัมน์ด้านขวา แต่ click handler เรียก `openStateDossier(id)` และ `openCityDossier(id)` ซึ่งไปเรียก `navigateToEntity(...)` → `switchMainTab('entity')`
- **Domino Impact:** ผู้ใช้ไม่สามารถกดสลับดูข้อมูลรัฐหรือเมืองอื่นภายในหน้าต่าง `States` และ `Cities` ได้เลย คลิกปุ๊บถูกเด้งออกจากหน้าต่างไปหน้า Entity Page ทันที ทำให้แผง 3 คอลัมน์ด้านขวาของทั้งสองหน้าต่างแทบไร้ประโยชน์และแสดงค้างอยู่แค่ค่าเริ่มต้น (`TH` / `CITY_TH_BKK`)
- **Recommended Fix:** ใน `data-select-dossier-state` ให้ตั้ง `uiState.dossierStateId = id; renderStatesWindow();` และใน `data-select-dossier-city` ให้ตั้ง `uiState.dossierCityId = id; renderCitiesWindow();` ส่วนการเปิด Dedicated Entity Page ให้ใช้ปุ่มเฉพาะ (เช่น "เปิดแฟ้มเต็ม ➔") แทน

---

### `W3-05-07` — การเขียนทับ `innerHTML` ทั้งหน้าต่างทุก Tick ทำให้เสียตำแหน่ง Scroll, พับ `<details>` และรีเซ็ต Dropdown ขณะกด Play
- **Severity:** `P1`
- **Category:** UI State Reset Every Tick
- **Location:** `src/ui.js:277-280, 303-308` (`startSimulationLoop`) + `src/ui.js:1988, 2055` (`renderWorldSystemsView`), `2474, 2672, 2676` (`renderStatesWindow`), `2766, 2782, 2928` (`renderCitiesWindow`), `4862, 4874, 4878` (`renderLogisticsView`)
- **Evidence & Root Cause:**  
  ทุกหน้าต่างที่รันใน `startSimulationLoop` (ซึ่งทำงานทุก 40ms ที่ความเร็ว 15x หรือ 650ms ที่ความเร็ว 1x) ทำลายและสร้าง DOM ใหม่ทั้งหมดด้วย `innerHTML = ...` โดยไม่มีกลไกบันทึก/คืนค่า `scrollTop` ของ scrollable containers (`max-h-[520px]`, `max-h-80`, `max-h-[380px]`, `max-h-[340px]`) และไม่เก็บสถานะ `open` ของ `<details>` (Developer Diagnostics ใน `renderWorldSystemsView:2055`)
- **Domino Impact:** ขณะจำลองเวลาเดิน ผู้ใช้ไม่สามารถเลื่อนอ่านรายชื่อ 474 เมือง, รายชื่อบุคคลในเมือง, รายการขบวนรถ/บันทึกโลจิสติกส์, หรือเปิดอ่าน Developer Diagnostics ได้เลย เพราะหน้าจอเด้งกลับบนสุดและพับปิดเองทุก tick
- **Recommended Fix:** สร้าง helper `preserveScrollAndDetails(container, renderFn)` ที่บันทึก `scrollTop` ตาม `data-scroll-key` และสถานะ `open` ของ `<details>` ก่อนทับ `innerHTML` แล้วคืนค่าทันทีหลัง render พร้อมหลีกเลี่ยงการทับ `<select>` / `<input>` ที่กำลังถูก focus อยู่

---

### `W3-05-08` — `renderAlliancesWindow` เรียก `Engine.evaluateStateAllianceCalculusV210` ผิด Signature และอ่าน Return Object ผิดโครงสร้าง
- **Severity:** `P1`
- **Category:** Schema Mismatch / API Misuse
- **Location:** `src/ui.js:8258` เทียบกับ `src/engine.js:14441`
- **Evidence & Root Cause:**  
  ใน `renderAlliancesWindow`:
  ```js
  const ms = al.memberStatesData?.[mId] || (Engine.evaluateStateAllianceCalculusV210 ? Engine.evaluateStateAllianceCalculusV210(world, mId, al) : {});
  ```
  แต่ใน `src/engine.js:14441` ฟังก์ชันประกาศรับแค่ 2 อาร์กิวเมนต์คือ `evaluateStateAllianceCalculusV210(world, stateId)` และคืนโครงสร้าง `{ shouldHaveAlliance, topThreatStateId, ..., memberRatings: { [allianceId]: { leaderSupportScore, publicApprovalPct, stanceLabel, whyStance } } }` ไม่ใช่ flat object ของสมาชิก
- **Domino Impact:** เมื่อใดก็ตามที่สมาชิกใหม่เพิ่งเข้าร่วมพันธมิตรหรือ `al.memberStatesData[mId]` ยังไม่ถูกสร้าง โค้ด fallback จะอ่าน `ms.leaderSupportScore` / `ms.publicApprovalPct` / `ms.stanceLabel` ได้ `undefined` ทั้งหมด และตกไปแสดงตัวเลขปลอม `72/100` และ `70%` แทนข้อมูลจริง
- **Recommended Fix:** เปลี่ยน fallback เป็น `Engine.evaluateStateAllianceCalculusV210(world, mId)?.memberRatings?.[al.id] || {}`

---

### `W3-05-09` — บั๊ก Falsy-Zero (`||`) ปิดบังค่า `0` จริงใน `renderCitiesWindow`, `renderWarsWindow` และ `renderAlliancesWindow`
- **Severity:** `P2`
- **Category:** Value Accuracy / Falsy-Zero Bug
- **Location:**
  - `src/ui.js:2843` (`city.safety || 85`)
  - `src/ui.js:8140` (`fr.supplyStatus?.attackerSupply || 85`, `fr.supplyStatus?.defenderSupply || 85`)
  - `src/ui.js:8238` (`al.allianceFundB || 80`, `al.expeditionaryPoolTroops || 25000`)
  - `src/ui.js:8260-8261, 8269-8270` (`ms.leaderSupportScore || 72`, `ms.publicApprovalPct || 70`)
- **Evidence & Root Cause:**  
  ใช้ตัวดำเนินการ `||` แทน Nullish Coalescing (`??`) กับฟิลด์ตัวเลขที่สามารถลดลงถึง `0` ได้จริงในระหว่างจำลอง
- **Domino Impact:** เมืองที่เกิดจลาจลหนักจน `safety === 0` กลับแสดง `85 / 100`, แนวรบที่ถูกตัดเส้นทางส่งกำลังจนเสบียงเป็น `0%` กลับแสดง `85%`, กองทุนพันธมิตรที่หมดเกลี้ยง `$0B` กลับแสดง `$80B`, และคะแนนสนับสนุนผู้นำ/ประชาชน `0` กลับแสดง `72/100` / `70%` ทำให้ผู้สังเกตการณ์เข้าใจสถานการณ์วิกฤตผิดพลาด
- **Recommended Fix:** เปลี่ยนทุกจุดดังกล่าวจาก `||` เป็น `??` (เช่น `city.safety ?? 85`, `fr.supplyStatus?.attackerSupply ?? 0`, `al.allianceFundB ?? 0`, `ms.leaderSupportScore ?? 0`)

---

### `W3-05-10` — ข้อความ UI หลงเหลือคำสั่งแบบ Manual Action และอ้างถึงปุ่มที่ไม่มีอยู่จริง (Pure Observer Framing Violation)
- **Severity:** `P2`
- **Category:** Pure Observer Compliance / Misleading Copy
- **Location:**
  - `src/ui.js:4836` (`renderLogisticsView`): `"หรือกดปุ่มทดสอบอัดทรัพยากรไว้เมืองเดียวด้านบน"`
  - `src/ui.js:8025` (`renderWarsWindow`): `"คุณสามารถกดปุ่มจำลองจุดปะทะยุทธศาสตร์ (Flashpoints) ด้านบน หรือเลือกคู่สงครามเพื่อทดสอบ..."`
  - `src/ui.js:8180` (`renderWarsWindow`): `"...และสั่งการผู้บัญชาการกองกำลังผสมพหุชาติ"`
  - `src/ui.js:8369, 8406` (`renderFinanceWindow`): `"ควบคุมอัตราดอกเบี้ยนโยบาย แทรกแซงทุนสำรองเงินตราต่างประเทศ (FX Reserves) บริหารหนี้สาธารณะ/พันธบัตรรัฐบาล และเปิดปฏิบัติการสงครามค่าเงินข้ามชาติ"` และ `"แผงควบคุมธนาคารกลางและนโยบายการเงิน (Central Bank Policy Console)"`
- **Evidence & Root Cause:**  
  ปุ่มสั่งการด้วยมือ (ปุ่มทดสอบอัดทรัพยากร, ปุ่ม Flashpoints, ปุ่มเปลี่ยน ผบ.กองกำลังผสม, ปุ่มปรับดอกเบี้ย/สงครามค่าเงิน) ถูกลบออกไปแล้วใน v2.7.1 แต่คำอธิบายหน้าต่างและข้อความ Empty State ไม่ได้รับการแก้ไขตาม
- **Domino Impact:** ผู้ใช้สับสนและเสียเวลาหาปุ่มที่ไม่มีอยู่จริงบนหน้าจอ รวมถึงข้อความใน `renderFinanceWindow` ขัดแย้งกันเองระหว่างหัวเรื่อง ("ควบคุมอัตราดอกเบี้ย...") กับกล่องขวา (`ui.js:8446`: "ธนาคารกลางและรัฐต่างๆ ตัดสินใจ...เองโดยอัตโนมัติ")
- **Recommended Fix:** ปรับข้อความทั้งหมดให้เป็นภาษาเฝ้ามอง (Observer-Only) และชี้ไปที่ Edit Center หากผู้ใช้ต้องการปรับแก้ค่าตัวแปรด้วยตนเอง

---

### `W3-05-11` — ขาด Empty State, ฟิลเตอร์เมืองไม่ซิงก์แผงขวา และขาด Null/Empty Guard เสี่ยง `TypeError`
- **Severity:** `P2`
- **Category:** Empty States / Crash Prevention / Filter Consistency
- **Location:**
  - `src/ui.js:4835, 4851, 4873, 4877` (`renderLogisticsView`)
  - `src/ui.js:8315` (`renderAlliancesWindow`)
  - `src/ui.js:2719-2722, 2783-2801` (`renderCitiesWindow`)
  - `src/ui.js:1983-1985, 2000` (`renderWorldSystemsView`)
- **Evidence & Root Cause:**
  1. `renderLogisticsView`: เข้าถึง `world.convoys.length` และ `world.logisticsLog.length` โดยตรงโดยไม่กัน `|| []` (เสี่ยงแครชกับเซฟที่ไม่มีฟิลด์) และเมื่อ `world.logisticsLog.length === 0` (ซึ่งเป็นค่าเริ่มต้นใน tick 0) กล่องบันทึกด้านขวาว่างเปล่าไม่มีข้อความแจ้ง
  2. `renderAlliancesWindow`: เมื่อ `filteredAlliances.length === 0` (เช่น กดกรองหมวดที่ยังไม่มีพันธมิตร) ไม่มี Empty State แสดงพื้นที่ว่างโล่ง
  3. `renderCitiesWindow`: เมื่อค้นหาไม่พบเมือง (`filteredCities.length === 0`) แถบซ้ายว่างเปล่าไม่มีข้อความแจ้ง และเมื่อเปลี่ยนฟิลเตอร์ประเทศ `selCityWindowStateFilter` แผงขวายังแสดงเมืองเก่า (`CITY_TH_BKK`) ไม่เปลี่ยนตามประเทศที่กรอง
  4. `renderWorldSystemsView`: หาก `live.length === 0` และ `world.playerStateId` ไม่มีใน `world.states` ตัวแปร `pst` เป็น `undefined` ทำให้เกิด `TypeError` ที่ `pst.techBranches`, `pst.id`, `pst.researchPoints`
- **Domino Impact:** UX ขาดความชัดเจนเมื่อรายการว่าง และเกิด runtime exception ใน edge case ของโลกที่ถูกยึดครองทั้งหมดหรือเซฟไฟล์ที่ไม่สมบูรณ์
- **Recommended Fix:** เพิ่ม `const convoys = world.convoys || []; const logs = world.logisticsLog || [];`, เพิ่ม Empty State message ใน Logistics Log / Alliances / Cities, ซิงก์ `dossierCityId` กับ `filteredCities[0]` เมื่อเมืองเดิมไม่อยู่ในชุดกรอง และเพิ่ม guard `if (!pst)` ใน `renderWorldSystemsView`

---

### `W3-05-12` — ฟังก์ชัน Render ของหน้าต่าง Observer เรียก `Engine.ensure*` และ `calculateStateThreatPerceptionsV210` เพื่อ Mutate `world` ระหว่าง Render
- **Severity:** `P2`
- **Category:** Architectural Integrity / Side Effects in Render
- **Location:** `src/ui.js:2567, 2602` (`renderStatesWindow`), `2857` (`renderCitiesWindow`), `8008, 8028-8029` (`renderWarsWindow`), `8199-8200` (`renderAlliancesWindow`), `8337` (`renderFinanceWindow`)
- **Evidence & Root Cause:**  
  หน้าต่าง Observer 5 จาก 7 แห่งเรียกฟังก์ชัน mutator ของ Engine ภายในฟังก์ชัน render โดยตรง โดยเฉพาะ `Engine.calculateStateThreatPerceptionsV210(world)` (`ui.js:8200`) ที่คำนวณเมทริกซ์ภัยคุกคามของทุกประเทศใหม่ทุกครั้งที่ render แท็บพันธมิตร
- **Domino Impact:** การเปิดดูหน้าต่าง Observer ไม่เป็น Read-Only อย่างแท้จริง อาจทำให้ผลจำลองเปลี่ยนหรือเกิดความหน่วงโดยไม่จำเป็นเมื่อคลิกฟิลเตอร์หรือรันใน tick loop
- **Recommended Fix:** ย้ายการ initialize (`ensure*`) ทั้งหมดไปทำครั้งเดียวใน `Engine.createInitialWorld()` / save-load migration และรัน `calculateStateThreatPerceptionsV210` เฉพาะใน `Engine.stepDay()`

---

### `W3-05-13` — โค้ดตาย (Dead Code) และการคำนวณที่สูญเปล่าในหลายหน้าต่าง
- **Severity:** `P3`
- **Category:** Code Hygiene / Performance Waste
- **Location:**
  - `src/ui.js:8011-8020, 8041-8051` (`renderWarsWindow`): ตัวแปร `statesList`, `doctrines`, `flashpoints` และลูปสร้าง `candidates` ใน `renderTheaterBox` ถูกคำนวณทุกครั้งแต่ไม่ได้นำไปใช้เลย
  - `src/ui.js:8209-8210, 8229` (`renderAlliancesWindow`): ตัวแปร `hegemons` และ `nonMembers` (คำนวณซ้ำในทุกการ์ดพันธมิตร) ไม่ได้ถูกใช้เลย
  - `src/ui.js:2861` (`renderCitiesWindow`): `const policies = Engine.REGIONAL_POLICY_FOCUSES_V210 || [];` ไม่ได้ถูกใช้
  - `src/ui.js:1936-1938, 1955-1959, 1962-1970, 12303`: `bindOccupationButtons(box)` เป็นฟังก์ชันว่าง, `btnToggleAiTop` ไม่มีอยู่ใน `index.html` และ `handleAct('toggleAI')` ไม่ได้ทำอะไรเลย
- **Domino Impact:** เพิ่มภาระ CPU โดยเปล่าประโยชน์ทุกครั้งที่ render และทำให้โค้ดบำรุงรักษายาก
- **Recommended Fix:** ลบตัวแปร ลูป และ handler ที่เป็นซากจากโหมดควบคุมด้วยมือออกทั้งหมด

---

### `W3-05-14` — ขาด Edge-Case Guard เล็กน้อยใน `renderStatesWindow`, `renderCitiesWindow`, `renderLogisticsView` และ `renderWarsWindow`
- **Severity:** `P3`
- **Category:** Edge-Case Guards / Display Accuracy
- **Location:**
  - `src/ui.js:2613` (`renderStatesWindow`): `Math.round((parl.coalitionSeats / parl.totalSeats) * 100)` ไม่กัน `parl.totalSeats === 0` (จะได้ `NaN%`)
  - `src/ui.js:2731-2736, 2811` (`renderCitiesWindow`): `urbanLevelNames` มีเฉพาะคีย์ `2, 3, 4, 5` ไม่มี fallback หาก `city.urbanLevel` เป็น `1` หรือค่าอื่น (จะแสดง `undefined`)
  - `src/ui.js:4842, 4846` (`renderLogisticsView`): แสดง label ขบวนรถแค่ 2 แบบ (`naval_oiler` vs `Land Convoy`) ทั้งที่ Engine ส่ง `type: 'supply_redistribution'` เป็นต้น และ `Math.round(c.progress * 100)` ไม่กัน `c.progress` ที่เป็น `undefined` (`NaN%`)
  - `src/ui.js:8010` (`renderWarsWindow`): ใช้ `const wars = world.wars || [];` โดยไม่กรอง `.filter((w) => w.status === 'War')` เหมือน `renderWorldSystemsView:1978` หากมีรายการสงครามสถานะ `'Ended'` ค้างในอาเรย์จะถูกติดป้าย `🔥 ACTIVE WAR`
- **Domino Impact:** อาจแสดง `NaN%`, `undefined`, หรือป้ายสถานะไม่ตรงความจริงในกรณีข้อมูลชายขอบ
- **Recommended Fix:** ใช้ `Math.max(1, parl.totalSeats || 1)`, เพิ่ม fallback ใน `urbanLevelNames[city.urbanLevel] || ...`, แมป `c.type` ให้ครบและใช้ `Number(c.progress || 0)`, และกรอง `w.status === 'War'` ใน `renderWarsWindow`
