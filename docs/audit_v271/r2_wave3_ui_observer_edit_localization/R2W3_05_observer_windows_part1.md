# รายงานการตรวจสอบเชิงลึก รอบที่ 2 (Pass-2 Deep Forensic Re-Audit) — Auditor R2W3-05
**หัวข้อ:** Observer Windows Part 1 (Cities, Finance/FX/Debt, Wars/Frontlines, Alliances/Diplomacy, World Systems/Supply/Trade, States, Logistics)  
**โปรเจกต์:** World 2026 v2.7.1 (`/working_dir/c_e0709140ac013b10/world2026_dev/`)  
**วันที่ตรวจสอบ:** 2026-12-10  
**สถานะการตรวจสอบ:** READ-ONLY (ไม่มีการแก้ไขไฟล์ใดๆ ใน `world2026_dev/`)  
**อ้างอิงฐานเดิมที่คัดกรองไม่ให้ซ้ำ:** `W3_05_observer_windows_part1.md` (`W3-05-01` ถึง `W3-05-14`)  
**วิธีพิสูจน์หลักฐาน:** รัน Node.js Forensic Probes กับ `src/engine.js` จริงที่สถานะจำลอง **Day 0 (`tick=0`)**, **Day 365 (`tick=365`, ปี 2027)** และ **Day 730 (`tick=730`, ปี 2028)** (Seed `202611717`) เทียบแบบบรรทัดต่อบรรทัดกับ `src/ui.js`

---

## สรุปภาพรวมผลการตรวจสอบรอบที่ 2 (Pass-2 Executive Summary)

การตรวจสอบเชิงลึกด้วย Live Engine State ระยะยาว 2 ปี (730 วัน) เปิดเผยประเด็นใหม่ **12 รายการ** ที่ไม่ซ้ำกับ Wave 3 (`W3-05-01` – `W3-05-14`) โดยพบ **P0 เพิ่มเติมอีก 3 รายการ** ที่ทำให้ปุ่มดูรายงานการรบในหน้าต่างสงครามแครช 100% และทำให้กล่องบันทึกปฏิบัติการในหน้าต่างการเงินและพันธมิตรแสดงเป็นบรรทัดว่างเปล่าทุกแถวเมื่อจำลองเดินหน้าไปถึงปี 2027–2028

| ระดับความรุนแรง | จำนวน (NEW) | รหัสประเด็น |
| :--- | :---: | :--- |
| **P0 (Critical)** | 3 | `R2W3-05-01`, `R2W3-05-02`, `R2W3-05-03` |
| **P1 (High)** | 4 | `R2W3-05-04`, `R2W3-05-05`, `R2W3-05-06`, `R2W3-05-07` |
| **P2 (Medium)** | 4 | `R2W3-05-08`, `R2W3-05-09`, `R2W3-05-10`, `R2W3-05-11` |
| **P3 (Low)** | 1 | `R2W3-05-12` |
| **รวมประเด็นใหม่ทั้งหมด** | **12** | `R2W3-05-01` – `R2W3-05-12` |

### ภาพรวมข้อมูลจำลองจริงที่ใช้พิสูจน์ (Node.js Live Telemetry, Seed `202611717`)
- **Day 0 (`tick=0`, 2026):** 60 รัฐ, 474 เมือง, 121 ค่าย, 6 กองเรือ, 120 กองทัพ, 13 พันธมิตร, 0 สงคราม, 0 ขบวนส่งกำลังบำรุง, 0 บันทึกสงครามค่าเงิน
- **Day 365 (`tick=365`, 2027):** 2,553 NPCs มีชีวิต, 13 พันธมิตร, 10 ขบวนส่งกำลังบำรุง, 140 บันทึกโลจิสติกส์, `globalFinance.recentCurrencyOps` มีข้อมูลจริงแล้ว, `globalMarket` ยังคงที่ `100/100/100/100/$28,500B`
- **Day 730 (`tick=730`, 2028):** 1 สงครามใหญ่ (`WAR_RU_IL_2027`, 3 แนวรบ, 3 สมรภูมิ), 24 เมืองถูกยึดครอง, 5 ค่าปฏิกรรมสงคราม, 14 พันธมิตร (23 บันทึกปฏิบัติการ), 58 บันทึกสงครามค่าเงิน (`recentCurrencyOps`), 142 มาตรการสงครามการค้า (`tradeWarV230`), 140 บันทึกโลจิสติกส์

---

## รายละเอียดประเด็นใหม่ทั้งหมด (Verified Pass-2 Findings)

### `R2W3-05-01` — ปุ่ม `"⚔️ ดูรายละเอียดการรบเชิงลึก (4 ระยะ) ❯"` ใน `renderWarsWindow` แครช 100% ด้วย `TypeError` เมื่อคลิกบนสมรภูมิจริงทุกครั้ง
- **ระดับความรุนแรง:** P0
- **หมวดหมู่:** Runtime Crash / Schema & Null-Safety Failure
- **ตำแหน่งโค้ด:**
  - UI Trigger: `src/ui.js:8161` (`renderWarsWindow`) → `src/ui.js:193-199` (`bindDynamicDossierLinks`) → `src/ui.js:9838-9841` (`openChronicleDeepReportModalV220`)
  - Engine Crash Site: `src/engine.js:15559-15560, 15601` (`buildCombatDeepBreakdownV220` ถูกเรียกโดย `getChronicleDeepReportV220` ที่ `src/engine.js:15718`)
- **หลักฐานจาก Node.js (Day 730 Live State):**
  ในสงครามจริง `WAR_RU_IL_2027` ที่ Day 730 มีสมรภูมิทั้งหมด 3 แห่ง (`BAT_WAR_RU_IL_2027_3_420`, `BAT_WAR_RU_IL_2027_2_414`, `BAT_WAR_RU_IL_2027_1_411`) เมื่อจำลองการคลิกปุ่ม `data-open-chron-report="${b.id}"` โดยเรียก `Engine.getChronicleDeepReportV220(world, bId)` ผลลัพธ์คือ **แครช 3 จาก 3 สมรภูมิ (100%)**:
  ```text
  Battle: BAT_WAR_RU_IL_2027_3_420 -> CRASH: TypeError: Cannot read properties of undefined (reading 'toLocaleString')
  Battle: BAT_WAR_RU_IL_2027_2_414 -> CRASH: TypeError: Cannot read properties of undefined (reading 'toLocaleString')
  Battle: BAT_WAR_RU_IL_2027_1_411 -> CRASH: TypeError: Cannot read properties of undefined (reading 'toLocaleString')
      at buildCombatDeepBreakdownV220 (src/engine.js:15601:173)
      at getChronicleDeepReportV220 (src/engine.js:15718:38)
  ```
  การตรวจสอบวัตถุจริงใน Day 730 พบสาเหตุรากเหง้าชัดเจน:
  ```text
  battleId: 'BAT_WAR_RU_IL_2027_3_420'
  attackerArmyId: 'ARMY_RU_1', armyA_exists: true, armyA_troops: undefined
  defenderArmyId: 'ARMY_IL_1', armyB_exists: true, armyB_troops: undefined
  troopsCommitted: { attacker: undefined, defender: undefined }
  ```
  ที่ `src/engine.js:15559-15560`:
  ```js
  const troopsA = (bat && bat.troopsCommitted && bat.troopsCommitted.attacker) || (armyA ? armyA.troops : 22000);
  const troopsB = (bat && bat.troopsCommitted && bat.troopsCommitted.defender) || (armyB ? armyB.troops : 19500);
  ```
  เนื่องจาก `armyA` (`ARMY_RU_1`) มีอยู่จริงแต่ `armyA.troops` กลายเป็น `undefined` ระหว่างจำลอง นิพจน์ `(armyA ? armyA.troops : 22000)` จึงคืน `undefined` แทน `22000` และเมื่อไปเรียก `troopsA.toLocaleString()` ที่บรรทัด `15601` จึงเกิด Uncaught `TypeError` ทันที และฝั่ง UI (`openChronicleDeepReportModalV220` ที่ `src/ui.js:9840`) ไม่มี `try/catch` รองรับ
- **ผลกระทบ:** ผู้สังเกตการณ์ไม่สามารถเปิดดูรายงานการรบเชิงลึก 4 ระยะจากหน้าต่าง Wars ได้เลยแม้แต่สมรภูมิเดียว กดปุ่มแล้วเงียบ/แครชใน Console 100%
- **แนวทางแก้ไข:**
  1. ใน `src/engine.js:15559-15560` เปลี่ยนเป็น `Number(bat?.troopsCommitted?.attacker ?? armyA?.troops ?? 22000) || 22000` (และเช่นเดียวกันสำหรับ `troopsB`) พร้อมตรวจสอบสาเหตุที่ `army.troops` กลายเป็น `undefined` ระหว่างสงคราม
  2. ใน `src/ui.js:9840` หุ้ม `Engine.getChronicleDeepReportV220(world, evOrId)` ด้วย `try/catch` พร้อมแสดง Toast แจ้งเตือนหากสร้างรายงานไม่ได้

---

### `R2W3-05-02` — Schema Mismatch `op.text` vs `op.summary` ใน `renderFinanceWindow` ทำให้บันทึกสงครามค่าเงิน 58/58 รายการแสดงเป็นบรรทัดว่างเปล่า
- **ระดับความรุนแรง:** P0
- **หมวดหมู่:** Schema Mismatch / Blank Rendered Content
- **ตำแหน่งโค้ด:** `src/ui.js:8451` (`renderFinanceWindow`) และ `src/ui.js:5737-5738` (`linkifySimulationText`) เทียบกับ `src/engine.js:13268, 13430-13437, 13528-13535`
- **หลักฐานจาก Node.js (Day 365 & Day 730 Live State):**
  ใน `src/engine.js:13268` ระบบผูก `world.globalFinance.recentCurrencyOps = world.globalFinancialSystem.financialTransactionsLog;` และเมื่อจำลองถึง Day 730 มีบันทึกปฏิบัติการการเงินและสงครามค่าเงินจริงถึง **58 รายการ** แต่ทุกอ็อบเจกต์ใช้ฟิลด์ **`summary`** ไม่ใช่ `text`:
  ```text
  recentCurrencyOps === financialTransactionsLog: true
  recentCurrencyOps.length: 58
  opsWithText: 0, opsWithSummary: 58
  Sample op[0]: {
    "tick": 701,
    "date": "2027-12-03",
    "actorId": "CN",
    "targetId": "CN",
    "type": "defend_currency",
    "summary": "🛡️💱 [แทรกแซงพยุงค่าเงิน] ธนาคารประชาชนจีน (PBOC) เทขายทุนสำรอง $25.0B เข้าซื้อพยุงค่าเงิน CNY สกัดกั้นการเก็งกำไรและดันเสถียรภาพค่าเงินสู่ 38.4%"
  }
  ```
  แต่ที่ `src/ui.js:8451` UI กลับอ่าน **`op.text`**:
  ```js
  ${(gf.recentCurrencyOps || []).slice(0, 5).map((op) => `<div class="p-1.5 bg-slate-950 rounded border border-slate-800 text-[11px]"><span class="text-sky-400 font-mono">[${op.date}]</span> ${linkifySimulationText(op.text)}</div>`).join('')}
  ```
  และเนื่องจาก `linkifySimulationText(undefined)` (`src/ui.js:5738`) คืนค่า `''` กล่อง "📜 บันทึกปฏิบัติการสงครามค่าเงินล่าสุด" จึงแสดงเพียงวันที่เปล่าๆ เช่น `[2027-12-03] ` ทั้ง 5 แถวโดยไม่มีเนื้อหาแม้แต่ตัวอักษรเดียว
- **ผลกระทบ:** ข่าวการโจมตีค่าเงิน (`speculative_attack`), การขึ้นดอกเบี้ย (`hike_rate`), และการเทขายทุนสำรองพยุงค่าเงิน (`defend_currency`) หายไปจากสายตาผู้สังเกตการณ์ 100%
- **แนวทางแก้ไข:** เปลี่ยน `op.text` ที่ `src/ui.js:8451` เป็น `op.summary || op.text || ''`

---

### `R2W3-05-03` — Schema Mismatch `act.text` vs `act.summary` ใน `renderAlliancesWindow` ทำให้บันทึกปฏิบัติการพันธมิตร 23/23 รายการแสดงเป็นบรรทัดว่างเปล่า
- **ระดับความรุนแรง:** P0
- **หมวดหมู่:** Schema Mismatch / Blank Rendered Content
- **ตำแหน่งโค้ด:** `src/ui.js:8284` (`renderAlliancesWindow`) และ `src/ui.js:5737-5738` (`linkifySimulationText`)
- **หลักฐานจาก Node.js (Day 365 & Day 730 Live State):**
  จากการตรวจสอบ `al.recentActions` ของพันธมิตรทั้ง 14 กลุ่มที่ Day 730 พบรายการปฏิบัติการจริงรวม **23 รายการ** แต่ **0 รายการ** มีฟิลด์ `.text` และ **23 จาก 23 รายการ (100%)** ใช้ฟิลด์ **`.summary`**:
  ```text
  totalAlActions: 23, alActWithText: 0, alActWithSummary: 23
  Sample action: {
    "tick": 653,
    "date": "2027-10-16",
    "allianceId": "ALLIANCE_RESIST_VS_IL_513",
    "action": "military_troops_and_weapons",
    "summary": "🛡️🪖 [พันธมิตรปฏิบัติการจริง — ส่งกำลังพลและอาวุธ] \"แนวร่วมพันธมิตรต่อต้านการขยายอำนาจของ รัฐอิสราเอล...\" ส่งกำลังพลสมทบ 5,500 นาย..."
  }
  ```
  แต่ `src/ui.js:8284` กลับเขียน:
  ```js
  ${al.recentActions.slice(0, 3).map((act) => `<div class="text-slate-300">• <span class="text-sky-400 font-mono">[${act.date}]</span> ${linkifySimulationText(act.text)}</div>`).join('')}
  ```
  ผลลัพธ์คือ `linkifySimulationText(undefined)` คืนค่า `''` ทำให้กล่อง "📜 ปฏิบัติการช่วยเหลือและเคลื่อนไหวล่าสุดของพันธมิตรนี้" แสดงเป็นจุดและวันที่ว่างเปล่า (`• [2027-10-16] `) ครบทุกการ์ดพันธมิตร
- **ผลกระทบ:** ผู้สังเกตการณ์มองไม่เห็นการโอนเงินกองทุนพันธมิตร การส่งกำลังพลสมทบ หรือการก่อตั้งแนวร่วมต่อต้านมหาอำนาจในการ์ดพันธมิตรเลยแม้แต่รายการเดียว
- **แนวทางแก้ไข:** เปลี่ยน `act.text` ที่ `src/ui.js:8284` เป็น `act.summary || act.text || ''`

---

### `R2W3-05-04` — `renderCitiesWindow` ไม่มี Pagination/Virtualization และไม่มี Sorting สำหรับ 474 เมือง สร้าง HTML 206.7 KB และผูก 474 Listener ใหม่ทุก 4 Tick
- **ระดับความรุนแรง:** P1
- **หมวดหมู่:** Performance Bottleneck / Missing Sorting & Pagination
- **ตำแหน่งโค้ด:** `src/ui.js:2713-2717, 2782-2802, 2966-2970` (`renderCitiesWindow`) + `src/ui.js:279-280` (`startSimulationLoop`)
- **หลักฐานจาก Node.js (Day 0 / Day 730 Live Benchmark):**
  ```text
  Cities count: 474
  Cities 474 sidebar HTML size: 211708 bytes (206.7 KB), build time: 1.01 ms
  ```
  1. **Zero Pagination / Virtualization:** ทุกครั้งที่ `renderCitiesWindow()` ทำงาน (ใน `startSimulationLoop` ที่ `ui.js:279-280` คือทุก 4 tick = ทุก **160 ms** ที่ความเร็ว 15x) ระบบสร้างสตริง HTML ขนาด **206.7 KB** (เฉพาะรายการปุ่ม 474 เมืองในแถบซ้าย ยังไม่รวมแผงขวาและรายชื่อ NPC) แล้วยัดลง `container.innerHTML` ใหม่ทั้งหมด (~**1.29 MB/วินาที** ของ HTML parsing + DOM layout thrashing) พร้อมวน `querySelectorAll('button[data-select-dossier-city]').forEach(...)` ผูก `click` listener ใหม่ **474 ตัว** ทุกครั้ง
  2. **Zero Sorting:** `filteredCities` (`ui.js:2713-2717`) ไม่มีการ `.sort()` เลยแม้แต่น้อย (แสดงเรียงตามลำดับการสร้างวัตถุใน `world.cities`) และไม่มี dropdown สำหรับเรียงตามประชากร (`popM`), เศรษฐกิจ (`economy`), โครงสร้างพื้นฐาน (`infrastructure`), ความไม่สงบ (`unrest`) หรือชื่อเมือง
  3. **Incomplete Search Scope:** `ui.js:2715` ค้นหาเฉพาะ `c.name` และ `c.regionName` โดยไม่ค้นหา `Engine.cityNameTh(c)`, `c._thNameClean`, `c.specialty`, `c.id`, หรือชื่อประเทศเจ้าของเมือง (เช่น จาก 474 เมือง มี 170 เมืองที่ `c.name` ไม่มีภาษาไทยเลย เช่น `Washington D.C.`, `San Diego / Norfolk Hub`, `Houston Industrial Hub`)
- **ผลกระทบ:** เกิดอาการกระตุก/กินเฟรมเรตหนักเมื่อเปิดแท็บ Cities ระหว่างกด Play ความเร็วสูง และผู้ใช้ไล่หาเมืองสำคัญจาก 474 เมืองได้ยากมาก
- **แนวทางแก้ไข:** เพิ่ม Pagination (เช่น แสดงหน้าละ 40–50 เมือง หรือปุ่ม "โหลดเพิ่ม") หรือ Virtual List, เพิ่มตัวเลือก Sort (`popM`, `economy`, `infrastructure`, `troops`, `name`), ใช้ Event Delegation ที่ container แทนการผูก 474 listener, และขยายช่องค้นหาให้ครอบคลุม `Engine.cityNameTh(c)` และชื่อรัฐ

---

### `R2W3-05-05` — ดัชนี `world.globalMarket` ใน `renderWorldSystemsView` ตายสนิท 4 จาก 5 ตัวตลอด 730 วัน ขณะที่ระบบสงครามการค้า v2.3+ (`world.tradeWarV230`, 142 มาตรการ) ถูกซ่อนมิด
- **ระดับความรุนแรง:** P1
- **หมวดหมู่:** Stale / Dead Telemetry & v2.3–v2.7 Schema Gap
- **ตำแหน่งโค้ด:** `src/ui.js:2039-2049` (`renderWorldSystemsView`) เทียบกับ `src/engine.js:9413-9421, 9858-9864`
- **หลักฐานจาก Node.js (Day 0 → Day 365 → Day 730 + Static Audit):**
  - ผลการตรวจสอบค่า `world.globalMarket` ทั้ง 3 ช่วงเวลา (แม้ที่ Day 730 มีสงครามใหญ่ `WAR_RU_IL_2027`, 24 เมืองถูกยึดครอง และ 5 ค่าปฏิกรรมสงคราม):
    - **Day 0:** `{"oilPriceIndex":100,"chipSupplyIndex":100,"foodPriceIndex":100,"rareEarthIndex":100,"globalTradeVolumeB":28500,"activeGlobalCrisis":null}`
    - **Day 365:** `{"oilPriceIndex":100,"chipSupplyIndex":100,"foodPriceIndex":100,"rareEarthIndex":100,"globalTradeVolumeB":28500,"activeGlobalCrisis":null}`
    - **Day 730:** `{"oilPriceIndex":100,"chipSupplyIndex":100,"foodPriceIndex":100,"rareEarthIndex":100,"globalTradeVolumeB":28500,"activeGlobalCrisis":null}`
  - จากการสแกนทั้งไฟล์ `src/engine.js` (41,565 บรรทัด) พบว่า **`chipSupplyIndex` (`9416`), `foodPriceIndex` (`9417`), `rareEarthIndex` (`9418`) และ `globalTradeVolumeB` (`9419`) ถูกกำหนดค่าเริ่มต้นครั้งเดียวแล้วไม่เคยถูกอัปเดตที่ใดใน Engine เลย** มีเพียง `oilPriceIndex` (`9858-9864`) ที่มีโค้ดปรับค่าแต่ไม่ถูกกระตุ้นตลอด 730 วัน
  - ในทางกลับกัน ระบบการค้าโลกจริงของ v2.3–v2.7 อยู่ใน **`world.tradeWarV230`** ซึ่งที่ Day 730 มีข้อมูลมีชีวิตถึง **`nextId: 143` (142 มาตรการภาษี/คว่ำบาตร/ตอบโต้ทางการค้า)** เช่น `TW_142` (`US -> MX`, หมวด `อาวุธและยุทโธปกรณ์`) และ `TW_141` (`RO -> IL`, หมวด `แร่หายาก`) แต่ `renderWorldSystemsView` **ไม่ดึงข้อมูลจาก `world.tradeWarV230` มาแสดงผลเลย**
- **ผลกระทบ:** แผงตลาดโลกและการค้าใน World Systems แสดงตัวเลขหลอกที่ค้างนิ่ง `100 / 100 / 100 / 100 / $28,500B` ตลอดทั้งเกม ทำให้ผู้สังเกตการณ์มองไม่เห็นสงครามการค้าและการคว่ำบาตรที่เกิดขึ้นจริงกว่า 140 รายการ
- **แนวทางแก้ไข:** ผูกการคำนวณดัชนีตลาดโลกกับสงคราม/การปิดล้อม/มาตรการ `world.tradeWarV230` จริงใน Engine และเพิ่มแผงสรุปมาตรการสงครามการค้าที่กำลังมีผล (`world.tradeWarV230.measures.filter(m => m.status === 'ACTIVE')`) ลงใน `renderWorldSystemsView`

---

### `R2W3-05-06` — `renderFinanceWindow` ตัดสัดส่วนทุนสำรองโลก `OTHER` (2.8%) ทิ้งจนผลรวมได้ 97.2%, ซ่อนสถานะวิกฤตหนี้/อายัด FX และตาราง 60 ประเทศเรียงลำดับไม่ได้
- **ระดับความรุนแรง:** P1
- **หมวดหมู่:** Wrong Aggregation / Missing Critical v2.5–v2.7 Indicators / Missing Sort
- **ตำแหน่งโค้ด:** `src/ui.js:8377-8398, 8419-8439, 8463-8503` (`renderFinanceWindow`)
- **หลักฐานจาก Node.js (Day 0 & Day 730 Live State):**
  1. **ผลรวมสัดส่วนทุนสำรองโลกไม่ครบ 100% (`ui.js:8377-8398`):**
     ```text
     world.globalFinance.reserveCurrencyShares:
       {"USD":54.2,"EUR":19.6,"CNY":9.4,"Gold":8.8,"BRICS_LOCAL":5.2,"OTHER":2.8}
     displayedSum (5 cards): 97.20%  |  actualSum: 100.00%
     ```
     UI แสดงแค่ 5 การ์ด (`USD`, `EUR`, `CNY`, `Gold`, `BRICS_LOCAL`) โดยตัด `OTHER: 2.8%` ทิ้ง ทำให้ตัวเลขรวมบนหน้าจอขาดหายไป 2.8%
  2. **ไม่แสดงฟิลด์วิกฤตการเงินจริงของ Engine (`ui.js:8419-8439, 8479-8500`):**
     ที่ Day 730 พบประเทศที่เข้าสู่ภาวะวิกฤตจริงใน Engine เช่น:
     - `IL`: `inDebtCrisis: true`, `creditRating: 'SD'`, `bondYieldPct: 11.23`, `annualDebtServiceB` สูง
     - `IN` และ `LA`: `underSpeculativeAttackBy: ['US']`, `creditRating: 'SD'`, `bondYieldPct: 10.98 / 11.26`
     แต่ `renderFinanceWindow` **ไม่มีการแสดงผล** `sd.inDebtCrisis`, `sd.bailoutPackage`, `sd.annualDebtServiceB`, `cb.fxFrozenBy`, หรือ `cb.swapLinesWith` เลยแม้แต่จุดเดียวทั้งในแผงรายละเอียดและตาราง 60 ประเทศ
  3. **ตารางเปรียบเทียบ 60 ประเทศ (`ui.js:8464-8502`) ไม่มี Sorting และไม่มี Empty State:**
     คอลัมน์ตัวเลขทั้ง 7 คอลัมน์ (อัตราแลกเปลี่ยน, ความแข็งค่า, ดอกเบี้ย, เงินเฟ้อ, ทุนสำรอง, หนี้สาธารณะ, เครดิต/บอนด์ยีลด์) ไม่มีปุ่มคลิกเรียงลำดับ (Sort) และเมื่อค้นหาไม่พบ (`filteredStates.length === 0`) จะแสดง `<tbody>` ว่างเปล่าไม่มีข้อความแจ้ง
- **ผลกระทบ:** ผู้สังเกตการณ์ไม่สามารถจัดอันดับประเทศที่มีเงินเฟ้อสูงสุด/หนี้สูงสุด/กำลังเกิดวิกฤตหนี้ได้ และตัวเลขสัดส่วนทุนสำรองโลกบวกกันไม่ครบ 100%
- **แนวทางแก้ไข:** เพิ่มการ์ดหรือแถบ `OTHER` ให้ผลรวมครบ 100%, แสดง Badge เตือน `inDebtCrisis` / `bailoutPackage` / `fxFrozenBy` และภาระดอกเบี้ยจ่ายต่อปี `annualDebtServiceB`, เพิ่มระบบ Sort คอลัมน์แบบตัวเลข (`Number(a) - Number(b)`) และเพิ่มแถว Empty State เมื่อ `filteredStates.length === 0`

---

### `R2W3-05-07` — ช่องค้นหาใน `renderCitiesWindow` และ `renderFinanceWindow` แทรกค่าลง `value="${...}"` โดยไม่ Escape HTML Attribute
- **ระดับความรุนแรง:** P1
- **หมวดหมู่:** HTML Attribute Breakout / Broken Search Input / XSS Surface
- **ตำแหน่งโค้ด:**
  - `src/ui.js:2779` (`renderCitiesWindow`): `<input id="inpCityWindowSearch" type="text" value="${uiState.dossierCitySearch}" ... />`
  - `src/ui.js:8461` (`renderFinanceWindow`): `<input id="inpFinanceStateSearch" type="text" value="${uiState.financeSearch || ''}" ... />`
- **หลักฐานเชิงโค้ด:**
  ทั้งสองจุดนำสตริงที่ผู้ใช้พิมพ์ (`uiState.dossierCitySearch` และ `uiState.financeSearch`) มาต่อเข้ากับ HTML Attribute `value="..."` โดยตรงโดยไม่ผ่านการ Escape อักขระ `"`, `&`, `<`, `>` (เช่น `escHtml()`). หากผู้ใช้พิมพ์เครื่องหมาย `"` (เช่น `"Bangkok"` หรือ `"US"`) แอตทริบิวต์ `value` จะปิดก่อนกำหนด ทำให้ข้อความหลัง `"` หลุดออกไปเป็น HTML Attribute ของ `<input>` ทันที และค่าในช่องค้นหาจะถูกตัดขาดเมื่อ re-render
- **ผลกระทบ:** ช่องค้นหาพังทันทีเมื่อมีเครื่องหมายอัญประกาศ และเปิดช่องโหว่ DOM/Attribute Injection ภายในหน้าต่าง Observer
- **แนวทางแก้ไข:** ใช้ helper `escapeHtmlAttr(str)` (แทนที่ `&`, `"`, `'`, `<`, `>`) ทุกครั้งก่อนแทรกลงใน `value="..."` หรือกำหนดค่าผ่าน DOM property `inputEl.value = ...` แทนการต่อสตริงใน `innerHTML`

---

### `R2W3-05-08` — `renderCitiesWindow` แสดงป้าย `centralGovAlignment` ผิดพลาดกับเมือง `TUG_OF_WAR` ทั้ง 57 เมือง และค่า `autonomyDemandPct` แยก 2 ฟิลด์ไม่ตรงกัน 17 เมือง
- **ระดับความรุนแรง:** P2
- **หมวดหมู่:** Data Accuracy / Schema Divergence
- **ตำแหน่งโค้ด:** `src/ui.js:2871, 2892` (`renderCitiesWindow`) เทียบกับ `src/engine.js:13621, 13788, 20033, 27362, 34063`
- **หลักฐานจาก Node.js (Day 730 Live State):**
  1. **`centralGovAlignment` มี 3 สถานะ แต่ UI รองรับแค่ 2 (`ui.js:2871`):**
     ผลการกระจายค่าจริงของ 474 เมืองที่ Day 730:
     ```text
     City centralGovAlignment dist: { ALIGNED: 371, OPPOSITION_STRONGHOLD: 46, TUG_OF_WAR: 57 }
     ```
     แต่ `src/ui.js:2871` ใช้ Ternary 2 ทาง:
     ```js
     ${rp.centralGovAlignment === 'OPPOSITION_STRONGHOLD' ? '<span class="text-rose-400">ฐานเสียงฝ่ายค้าน</span>' : '<span class="text-emerald-400">พันธมิตรรัฐบาลกลาง</span>'}
     ```
     ส่งผลให้เมืองพื้นที่ชิงชัย (**`TUG_OF_WAR` จำนวน 57 เมือง หรือ 12.0% ของโลก**) ถูกติดป้ายหลอกว่าเป็น `"พันธมิตรรัฐบาลกลาง"` สีเขียวทั้งหมด
  2. **`autonomyDemandPct` แยกเก็บ 2 ที่และค่าไม่ตรงกัน 17 เมือง (`ui.js:2892`):**
     ```text
     rpAutonomyMismatch: 17 cities
     Samples:
       CITY_TH_CNX (เชียงใหม่): rp.autonomyDemandPct=37 vs parl.autonomyDemandPct=40
       CITY_CN_SH (Shanghai):   rp.autonomyDemandPct=37 vs parl.autonomyDemandPct=52
       CITY_RU_ek:              rp.autonomyDemandPct=37 vs parl.autonomyDemandPct=64
       CITY_RU_ROS:             rp.autonomyDemandPct=37 vs parl.autonomyDemandPct=70
     ```
     สาเหตุเพราะเหตุการณ์อารยะขัดขืนของผู้ว่าฯ (`engine.js:20033`) เขียนลง `city.regionalPolitics.autonomyDemandPct` ในขณะที่ระบบประชามติ/สภาท้องถิ่น (`engine.js:13788, 27362, 34063`) เขียนลง `city.regionalPolitics.regionalParliament.autonomyDemandPct` โดยไม่ซิงก์กัน และ UI (`ui.js:2892`) แสดงเฉพาะ `parl.autonomyDemandPct` ทำให้แรงเรียกร้องจากการขัดขืนภาษีของผู้ว่าฯ ไม่สะท้อนในหน้าจอเมือง
- **ผลกระทบ:** ผู้สังเกตการณ์อ่านทิศทางการเมืองท้องถิ่นผิดพลาดใน 57 เมือง และเห็นค่าความต้องการกระจายอำนาจไม่ตรงกับข่าวพงศาวดารใน 17 เมือง
- **แนวทางแก้ไข:** เพิ่มเคส `TUG_OF_WAR` (`<span class="text-amber-300">พื้นที่ชิงชัย/กึ่งอิสระ</span>`) ที่ `src/ui.js:2871` และรวมแหล่งข้อมูล `autonomyDemandPct` ให้ใช้ฟิลด์เดียวเป็น Single Source of Truth

---

### `R2W3-05-09` — แสดงค่าทศนิยม IEEE-754 ดิบ (`78.69999999999999`, `$2.4000000000000004B`) ใน `renderCitiesWindow` และ `renderStatesWindow`
- **ระดับความรุนแรง:** P2
- **หมวดหมู่:** Number Formatting / Display Glitch
- **ตำแหน่งโค้ด:**
  - `src/ui.js:2797, 2835, 2839` (`renderCitiesWindow`)
  - `src/ui.js:2402, 2537` (`renderStatesWindow`)
- **หลักฐานจาก Node.js (Day 730 Live State):**
  ```text
  badCityFloats (4 cities at Day 730):
    CITY_AE_SHJ.infrastructure = 78.69999999999999
    CITY_ET_GDQ.economy        = 65.99999999999999
    CITY_ET_BJR.economy        = 66.19999999999999
    CITY_KP_RSO.economy        = 62.19999999999999
  stateFloatIssues (1 state at Day 730):
    RU.treasuryB               = 2.4000000000000004
  ```
  ทั้ง `renderCitiesWindow` (`Econ ${c.economy}`, `${city.infrastructure} / 100`, `${city.economy} / 100`) และ `renderStatesWindow` (`Infra ${c.infrastructure} / Econ ${c.economy}`, `$${st.treasuryB.toLocaleString()}B`) นำค่าดิบมาแสดงโดยไม่ผ่าน `Math.round()` หรือ `.toFixed(1)` ทำให้หน้าจอแสดง **`Econ 65.99999999999999`**, **`78.69999999999999 / 100`** และ **`$2.4000000000000004B`** ซึ่งดัน layout การ์ดและตารางให้แตก
- **ผลกระทบ:** ตัวเลขล้นกรอบการ์ด KPI และปุ่มในแถบซ้ายเมื่อจำลองระยะยาว
- **แนวทางแก้ไข:** ครอบตัวเลขดัชนีด้วย `Math.round(Number(val) || 0)` (หรือ `.toFixed(1)`) และใช้งบคลังด้วย `Number(st.treasuryB || 0).toLocaleString(undefined, { maximumFractionDigits: 1 })`

---

### `R2W3-05-10` — แถบควบคุมแนวรบใน `renderWarsWindow` สื่อความหมายสีสับสน และ ผบ./รอง ผบ.กองกำลังผสมซ้ำคนเดียวกันทั้งสองฝ่าย
- **ระดับความรุนแรง:** P2
- **หมวดหมู่:** Visual Clarity / Data Integrity in War Theater Command
- **ตำแหน่งโค้ด:** `src/ui.js:8059-8060, 8131, 8135-8137` (`renderWarsWindow`)
- **หลักฐานจาก Node.js (Day 730 Live State — `WAR_RU_IL_2027`):**
  1. **แถบ `controlPct` สื่อสีขัดแย้ง (`ui.js:8131, 8135-8137`):**
     ```text
     War fronts (3/3):
       controlPct: 2
       statusText: "ฝ่ายรับ (IL) ต้านทานแข็งแกร่งและตีโต้ (98%)"
     ```
     ค่า `controlPct: 2` คือสัดส่วนการควบคุมของ **ฝ่ายรุก (สีฟ้า `sky`)** (ฝ่ายรับคุม 98%) แต่ UI ที่บรรทัด `8131` แสดงป้าย `<span class="... bg-rose-500/20 text-rose-300">2%</span>` (ใช้สีแดงของฝ่ายรับโดยไม่ระบุว่าใครคุม 2%) และแถบด้านล่าง (`ui.js:8135-8136`) ใช้ `bg-slate-800` เป็นพื้นหลังกับแท่ง `bg-gradient-to-r from-sky-500 to-rose-500` กว้าง `2%` แทนที่จะแสดงสัดส่วนฝ่ายรุก (สีฟ้า `2%`) เทียบกับฝ่ายรับ (สีแดง `98%`)
  2. **ผบ.สูงสุด และ รอง ผบ.กองกำลังผสม เป็นบุคคลเดียวกันทั้งสองฝ่าย (`ui.js:8059-8060`):**
     ```text
     atkCmd: supremeCommanderId='NPC_1084', deputyCommanderId='NPC_1084', sameCommander=true (1 state)
     defCmd: supremeCommanderId='NPC_2736', deputyCommanderId='NPC_2736', sameCommander=true (14 coalition states!)
     ```
     แม้ฝ่ายป้องกันจะมีประเทศพันธมิตรเข้าร่วมถึง **14 ประเทศ** (`IL, US, DE, UA, PL, FI, SE, RO, CZ, KZ, KP, IQ, GB, TR`) แต่ทั้ง `supremeCommanderId` และ `deputyCommanderId` ชี้ไปที่ `NPC_2736` คนเดียวกัน และ UI แสดงชื่อซ้ำกัน 2 ครั้งติดกันโดยไม่ตรวจสอบ `tc.deputyCommanderId !== tc.supremeCommanderId`
- **ผลกระทบ:** ผู้สังเกตการณ์ตีความสถานะแนวรบผิดพลาดว่าฝ่ายรับเหลือพื้นที่แค่ 2% ทั้งที่จริงฝ่ายรับคุมอยู่ 98% และเห็นชื่อ ผบ.ซ้ำซ้อนในกองบัญชาการผสม 14 ชาติ
- **แนวทางแก้ไข:** เปลี่ยนพื้นหลังแถบเป็นสีฝ่ายรับ (`bg-rose-500/80`) และแท่งด้านหน้าเป็นสีฝ่ายรุก (`bg-sky-500`, `width:${fr.controlPct}%`) พร้อมป้ายระบุชัด `รุก ${fr.controlPct}% / รับ ${100 - fr.controlPct}%` และซ่อนหรือเลือกผู้บัญชาการจากชาติพันธมิตรอันดับ 2 เมื่อ `deputyCommanderId === supremeCommanderId`

---

### `R2W3-05-11` — `renderLogisticsView` ตัดบันทึกโลจิสติกส์ทิ้ง 115 จาก 140 รายการ (82.1%) ไม่มีตัวกรอง/ลิงก์ Entity และฝังใน `renderMilitaryHub` โดยไม่เคารพตัวกรองรัฐ
- **ระดับความรุนแรง:** P2
- **หมวดหมู่:** Truncated Data / Dead Plain-Text Logs / Broken Filter Integration
- **ตำแหน่งโค้ด:** `src/ui.js:4834-4884` (`renderLogisticsView`) และ `src/ui.js:7979-7984` (`renderMilitaryHub`)
- **หลักฐานจาก Node.js (Day 365 & Day 730 Live State):**
  ```text
  convoysCount: 4, logCount: 140, hiddenLogEntries: 115 (82.1% hidden!)
  ```
  1. **Hard Truncation Without Controls (`ui.js:4851-4852, 4877`):** หัวข้อแสดง `(${world.logisticsLog.length})` คือ `(140)` แต่โค้ดตัด `.slice(0, 25)` ทิ้งโดยไม่มีปุ่ม "แสดงทั้งหมด/โหลดเพิ่ม" และไม่มีช่องค้นหาหรือตัวกรองตามประเทศ ทำให้ข้อมูล 115 รายการ (82.1%) เข้าถึงไม่ได้เลย
  2. **ไม่เชื่อมโยง Entity Links (`ui.js:4843, 4857, 4883`):** ต่างจากหน้าต่างอื่นที่เรียก `linkifySimulationText()` และ `bindDynamicDossierLinks(box)` หน้าต่างโลจิสติกส์แสดงชื่อค่าย เมือง และผู้บัญชาการเป็นข้อความธรรมดา กดเปิดแฟ้มต่อไม่ได้เลย
  3. **คัดลอก DOM ทื่อๆ ใน `renderMilitaryHub` (`ui.js:7979-7984`):** เมื่อเปิดแท็บย่อย `logistics` ใน Military Hub และผู้ใช้เลือกกรองประเทศผ่าน `#selMilHubStateFilter` โค้ดกลับเรียก `renderLogisticsView()` แบบไม่ส่ง `stFilter` แล้วคัดลอก `embed.innerHTML = logBody.innerHTML` ทำให้ตัวกรองประเทศของ Military Hub **ไม่ทำงานเลยในแท็บ Logistics**
- **ผลกระทบ:** ผู้สังเกตการณ์ไม่สามารถตรวจสอบเส้นทางส่งกำลังของประเทศเฉพาะเจาะจงได้ และ 82% ของประวัติโลจิสติกส์ถูกซ่อนตายตัว
- **แนวทางแก้ไข:** ส่งพารามิเตอร์ `stateFilter` ให้ `renderLogisticsView(targetEl, stateFilter)`, เพิ่มปุ่มขยายรายการ/ตัวกรองรัฐ, และใช้ `linkifySimulationText(l.text)` + `bindDynamicDossierLinks(box)`

---

### `R2W3-05-12` — ปุ่ม `"ดูบนแผนที่"` ใน `renderStatesWindow` พาไปหน้า Entity Page แทนแผนที่, รายชื่อ 60 รัฐ/59 ความสัมพันธ์ไม่เรียงลำดับ และ `financeSelectedStateId` หลุดซิงก์เมื่อเลือกรัฐพลัดถิ่น
- **ระดับความรุนแรง:** P3
- **หมวดหมู่:** Misleading Navigation Label / Missing Sort / Exiled State Edge Case
- **ตำแหน่งโค้ด:**
  - `src/ui.js:2336, 2427, 2444, 2451-2472` (`renderStatesWindow`) + `src/ui.js:233-244` (`bindDynamicDossierLinks`)
  - `src/ui.js:8341-8346, 8414-8416` (`renderFinanceWindow`)
- **หลักฐานจาก Node.js และโค้ดจริง:**
  1. **ป้ายปุ่มไม่ตรงพฤติกรรม (`ui.js:2427, 2444`):** ปุ่มของการ์ดกองเรือ (`data-open-carrier`) และค่ายทหาร (`data-open-camp`) เขียนข้อความว่า **`"ดูบนแผนที่"`** แต่ handler ใน `bindDynamicDossierLinks` (`ui.js:233-244`) เรียก `navigateToEntity('carrier:...')` และ `navigateToEntity('camp:...')` ซึ่งสลับไปหน้า Entity Page ไม่ได้สลับไปแท็บ Map หรือแพนกล้องแผนที่
  2. **รายชื่อ 60 รัฐและ 59 ความสัมพันธ์ไม่เรียงลำดับและไม่แยกป้ายรัฐพลัดถิ่น (`ui.js:2336, 2451`):** `allStates` ไม่มีตัวเรียงตาม GDP/อำนาจทหาร และไม่ติดป้าย/แยกกลุ่มเมื่อ `s.isExiled === true`; ส่วน `st.relations` แสดง 59 ประเทศเรียงตามลำดับคีย์ดิบ (`TH:Peace(54), CN:Peace(53.1), RU:Hostile(36.6), JP:Alliance(78)...`) แทนที่จะจัดกลุ่ม War/Hostile/Alliance หรือเรียงตามคะแนนความสัมพันธ์
  3. **Dropdown Desync ใน `renderFinanceWindow` (`ui.js:8341-8346`):** `statesList` กรอง `!s.isExiled` (`ui.js:8341`) แต่บรรทัด `8343` เช็กเพียง `!world.states[uiState.financeSelectedStateId]` โดยไม่เช็ก `world.states[id].isExiled` หากรัฐที่เลือกอยู่ถูกรุกรานจนพลัดถิ่น แผงธนาคารกลางจะยังแสดงรัฐพลัดถิ่นนั้น แต่ `<select id="selFinanceActiveState">` ไม่มี `<option>` ของรัฐนั้น ทำให้ Dropdown กระโดดแสดงประเทศแรกแทน (ไม่ตรงกับแผงที่เปิดอยู่)
- **ผลกระทบ:** ผู้ใช้สับสนเมื่อกด "ดูบนแผนที่" แล้วไม่ไปแผนที่, ไล่หาคู่ขัดแย้งใน 59 ความสัมพันธ์ยาก, และ Dropdown ธนาคารกลางแสดงชื่อประเทศไม่ตรงแผงเมื่อเกิดกรณีรัฐพลัดถิ่น
- **แนวทางแก้ไข:** เปลี่ยนข้อความปุ่มเป็น `"เปิดแฟ้มกองเรือ/ค่าย"` (หรือให้สลับไปแท็บ `map` และ focus พิกัดจริง), เรียงลำดับความสัมพันธ์ตามสถานะ `War > Hostile > Alliance > Peace` แล้วตาม `score`, และเพิ่มเช็ก `world.states[uiState.financeSelectedStateId]?.isExiled` ใน `renderFinanceWindow:8343`

---

## ตารางสรุปลำดับความสำคัญการแก้ไข (Pass-2 Remediation Priority)

| ลำดับ | รหัส | ระดับ | หน้าต่าง | สรุปการแก้ไขหลัก |
| :---: | :--- | :---: | :--- | :--- |
| 1 | `R2W3-05-01` | **P0** | Wars | แก้ `troopsA`/`troopsB` ใน `buildCombatDeepBreakdownV220` (`engine.js:15559`) + หุ้ม `try/catch` ใน `openChronicleDeepReportModalV220` |
| 2 | `R2W3-05-02` | **P0** | Finance | เปลี่ยน `op.text` → `op.summary \|\| op.text` ที่ `ui.js:8451` |
| 3 | `R2W3-05-03` | **P0** | Alliances | เปลี่ยน `act.text` → `act.summary \|\| act.text` ที่ `ui.js:8284` |
| 4 | `R2W3-05-04` | **P1** | Cities | เพิ่ม Pagination/Virtualization, Sort, Event Delegation และขยายขอบเขตการค้นหาสำหรับ 474 เมือง |
| 5 | `R2W3-05-05` | **P1** | World Systems | เชื่อม `world.globalMarket` ให้คำนวณจริง และแสดงข้อมูลสงครามการค้า `world.tradeWarV230` |
| 6 | `R2W3-05-06` | **P1** | Finance | เพิ่มการ์ด `OTHER` ให้รวม 100%, แสดง `inDebtCrisis`/`bailoutPackage`/`fxFrozenBy` และเพิ่ม Sort ตาราง 60 ประเทศ |
| 7 | `R2W3-05-07` | **P1** | Cities / Finance | Escape HTML Attribute ใน `value="..."` ของช่องค้นหาทุกจุด |
| 8 | `R2W3-05-08` | **P2** | Cities | รองรับ `TUG_OF_WAR` ที่ `ui.js:2871` และซิงก์ `autonomyDemandPct` เป็นแหล่งเดียว |
| 9 | `R2W3-05-09` | **P2** | Cities / States | ปัดเศษค่า IEEE-754 (`infrastructure`, `economy`, `treasuryB`) ก่อนแสดงผล |
| 10 | `R2W3-05-10` | **P2** | Wars | แก้สี/ป้ายแถบ `controlPct` แนวรบ และกันชื่อ ผบ./รอง ผบ. ซ้ำคนเดียวกัน |
| 11 | `R2W3-05-11` | **P2** | Logistics | เพิ่มตัวกรองรัฐ/ปุ่มขยายรายการ 140 แถว, ใส่ `linkifySimulationText` และส่ง `stFilter` จาก Military Hub |
| 12 | `R2W3-05-12` | **P3** | States / Finance | แก้ป้ายปุ่ม `"ดูบนแผนที่"`, เรียงลำดับรัฐ/ความสัมพันธ์ และกัน `isExiled` ใน `financeSelectedStateId` |
