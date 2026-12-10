# รายงานการตรวจสอบเชิงลึกรอบที่ 2 (Pass-2 Deep Forensic Re-Audit — Auditor R2W3-07)
## ระบบ Deep Chronicle, Battle Dossiers, 4-Report Suite, Watchlist และความปลอดภัย XSS/HTML

- **โปรเจกต์เป้าหมาย:** World 2026 v2.7.1 (`/working_dir/c_e0709140ac013b10/world2026_dev/`)
- **วันที่ตรวจสอบ:** 2026-12-10
- **รูปแบบการตรวจสอบ:** Read-Only Pass-2 Static + Dynamic Forensic Audit (รัน Node.js Simulation 730 Ticks / 2 ปีเต็มบน `Engine.createInitialWorld(202611717)` + ตรวจสอบ `src/engine.js` และ `src/ui.js` โดยไม่แก้ไขไฟล์ใดใน `world2026_dev/`)
- **การคัดกรองความซ้ำซ้อน:** ตรวจสอบเทียบกับรายงาน Wave 3 (`W3_07_chronicle_reports_watchlist_xss.md`, รายการ `W3-07-01` – `W3-07-16`) แล้ว — **ข้อค้นพบทั้งหมดในรายงานฉบับนี้เป็นข้อค้นพบใหม่ 100% ที่ไม่ซ้ำกับ Wave 3**

## สรุปภาพรวมผลการตรวจสอบ (Executive Summary)

| ระดับความรุนแรง | จำนวน | รหัสรายการ |
| :--- | :---: | :--- |
| **P0 — Critical** (พังทันทีใน Runtime / ระบบเซฟพัง 100% สูญเสีย Watchlist) | **2** | `R2W3-07-01`, `R2W3-07-02` |
| **P1 — High** (ข้อความ `undefined` 288+ จุด / ข่าวหาย 30.4% / Filter ไม่จำค่า / XSS จุดใหม่ / Main-Thread Freeze) | **5** | `R2W3-07-03`, `R2W3-07-04`, `R2W3-07-05`, `R2W3-07-06`, `R2W3-07-07` |
| **P2 — Medium** (สแปมข่าวซ้ำซาก / ลิงก์ยุทโธปกรณ์พังจาก Case-Sensitivity / `0%` เพี้ยนเป็น `10%`) | **2** | `R2W3-07-08`, `R2W3-07-09` |
| **รวมข้อค้นพบใหม่ทั้งหมด** | **9** | `R2W3-07-01` – `R2W3-07-09` |

### ผลการตรวจสอบเชิงบวกที่ยืนยันแล้ว (Verified Safe / Non-Issues)
- **`showToast()` (`src/ui.js:247-258`)**: ใช้ `el.textContent = msg` แทน `innerHTML` จึงปลอดภัยจาก XSS
- **Inline Event Handlers (`onclick=` / `onchange=` / `oninput=`)**: สแกนทั่วทั้ง `src/ui.js` พบ **0 รายการ** (UI ใช้ `data-*` attributes + `addEventListener` แทน)
- **`world.battles` Pruning (`src/engine.js:5765, 5772`)**: มีกลไกลบสมรภูมิเก่าออกจาก `world.battles` แล้ว และ `world.chronicleArchives` (`src/engine.js:9909`) ถูกจำกัดที่ 50 รายการ
- **`generateWorldReportsV200()` (`src/engine.js`)**: ทดสอบที่ Day 500 ไม่พบ `undefined`/`NaN`/`[object Object]` ในโครงสร้าง JSON และ `_reportsCache` ไม่ค้างข้ามการแก้ไขใน tick เดียวกัน (`cacheStaleSameTick: false`)

## รายละเอียดข้อค้นพบใหม่ทั้งหมด (New Verified Findings — Pass 2)

### `R2W3-07-01` — `ensureWorldEntityGraph()` เขียนทับ `world.armies` โดยตัด `.troops` ทิ้งตั้งแต่วันที่ 4 ทำให้ Battle Dossier และ Deep Chronicle สายการรบทุกหมวด (8 หมวด) พังทันที (`TypeError`)
- **ระดับความรุนแรง:** P0
- **หมวดหมู่:** Battle Dossiers / Deep Chronicle / Runtime Crash
- **ตำแหน่งโค้ด:**
  - ต้นตอ: `ensureWorldEntityGraph()` ที่ `src/engine.js:4683-4703`
  - จุดแพร่พิษเข้าสมรภูมิ: `src/engine.js:5733` (`troopsCommitted`)
  - จุดพังใน Engine: `buildCombatDeepBreakdownV220()` ที่ `src/engine.js:15559-15560, 15601` และ `enrichChronicleEventV220()` ที่ `src/engine.js:15379, 15381`
  - จุดพังใน UI: Battle Dossier Page (`src/ui.js:7248, 7262`) และ Deep Chronicle Modal (`src/ui.js:9629, 9659`)
- **หลักฐานและสาเหตุเชิงเทคนิค:**
  - ในวันเริ่มต้น (Tick 0) `ensureDeepMilitaryGraphV150()` (`src/engine.js:5270`) กำหนดค่า `ar.troops` ให้กองทัพครบทั้ง 120 กองทัพ (เช่น `ARMY_TH_1: 85000`, `ARMY_US_1: 40000`, `ARMY_CN_1: 66000`)
  - แต่เมื่อเกมเดินมาถึง **Day 4** ฟังก์ชัน `ensureWorldEntityGraph()` (`src/engine.js:4683-4703`) ทำงานและ **เขียนทับ `world.armies[army1Id]` และ `world.armies[army2Id]` ทั้งหมดด้วย Object 8 คีย์ที่ไม่มี `.troops`** (`{ id, name, stateId, branch, commanderId, campIds, carrierIds, unitIds }`)
  - ผลกระทบลูกโซ่ (Domino Crash):
    1. เมื่อเกิดสงครามและสร้างสมรภูมิ (`src/engine.js:5733`): `troopsCommitted: { attacker: armyA ? armyA.troops : 18000, defender: armyB ? armyB.troops : 16500 }` — เนื่องจาก `armyA` เป็น Object ที่มีอยู่จริง (`truthy`) แต่ `armyA.troops` เป็น `undefined` ค่า `troopsCommitted` ของ**ทุกสมรภูมิ**จึงกลายเป็น `{ attacker: undefined, defender: undefined }`
    2. ใน `buildCombatDeepBreakdownV220()` (`src/engine.js:15559-15560`): `troopsA` และ `troopsB` ได้ `undefined` แล้วบรรทัด `15601` เรียก `troopsA.toLocaleString()` ทำให้ **Deep Chronicle สายการรบพังทั้ง 8 หมวด** (`MILITARY`, `CARRIER_OPS`, `WAR`, `BATTLE`, `WAR_DISPATCH`, `THEATER_COMMAND`, `OCCUPATION`, `BATTLE_AAR`)
    3. หน้า Battle Dossier (`src/ui.js:7248, 7262`) เรียก `b.troopsCommitted.attacker.toLocaleString()` และ `b.troopsCommitted.defender.toLocaleString()` พังทันทีเมื่อผู้ใช้เปิดดูสมรภูมิใดก็ตามที่เกิดหลัง Day 4
- **หลักฐานจาก Node.js Dynamic Probe (730 Ticks):**
  ```text
  Tick 0: Total armies: 120, with undefined troops: 0
  Day 4:  armies with undefined troops: 120 (100% wiped!)
  Day 500: Total battles: 24, Battle[0].troopsCommitted: { attacker: undefined, defender: undefined }
  Testing getChronicleDeepReportV220 on all 8 combat categories (MILITARY, CARRIER_OPS, WAR, BATTLE, WAR_DISPATCH, THEATER_COMMAND, OCCUPATION, BATTLE_AAR):
  ALL 8 THREW:
    TypeError: Cannot read properties of undefined (reading 'toLocaleString')
      at buildCombatDeepBreakdownV220 (src/engine.js:15601:173)
      at getChronicleDeepReportV220 (src/engine.js:15718:38)
  Testing getChronicleDeepReportV220(world, 'BAT_WAR_RU_IL_2027_1_411'):
    THREW: Cannot read properties of undefined (reading 'toLocaleString')
  ```
- **แนวทางแก้ไข:**
  - ใน `ensureWorldEntityGraph()` (`src/engine.js:4683-4703`) ให้ **merge** ฟิลด์เข้ากับ `world.armies[army1Id]` เดิม (`const prev = world.armies[army1Id] || {};`) และคำนวณ `troops` จากผลรวมกำลังพลของ `campIds` แทนการเขียนทับทิ้ง
  - เปลี่ยน fallback ใน `src/engine.js:5733` และ `15559-15560` เป็น `(armyA?.troops || 18000)` และเพิ่ม guard `(Number(troopsA) || 0).toLocaleString()` ในทุกจุดของ `engine.js` และ `ui.js`

### `R2W3-07-02` — ระบบบันทึก Save Slot ในเบราว์เซอร์ (`localStorage`) พัง 100% ตั้งแต่วันแรก (ขนาดไฟล์ 12.88–17.62 MB เกินโควตา 5 MB) พร้อมกลืน Error เงียบ ทำให้ Watchlist Pin/Unpin ไม่สามารถคงอยู่ข้าม Save/Load ได้จริง
- **ระดับความรุนแรง:** P0
- **หมวดหมู่:** Watchlist Persistence / Save-Load Failure
- **ตำแหน่งโค้ด:** `src/ui.js:12407-12436` (`btnSaveWorldJson`, `btnLoadWorldSlot`), `index.html:89-90`, `src/engine.js:2915-2970` (`serializeWorldForSave`)
- **หลักฐานและสาเหตุเชิงเทคนิค:**
  - ปุ่ม `💾 Save` (`src/ui.js:12407-12420`) เรียก `Engine.serializeWorldForSave(world)` แล้วพยายามบันทึกสตริง JSON ลง `localStorage.setItem('WORLD2026_V1_17_17_SAVE', json)` ภายใต้ `try { ... } catch (err) {}` ที่กลืน exception ทิ้งโดยไม่แจ้งผู้ใช้ จากนั้นขึ้น Toast ว่า *"💾 บันทึกไฟล์ Save (...) เรียบร้อยแล้ว"*
  - จากการวัดขนาดจริงใน Node.js พบว่า JSON ที่ได้จาก `serializeWorldForSave(world)` มีขนาด **12.88 MB ตั้งแต่วันที่ 0** และโตเป็น **17.62 MB ที่วันที่ 730** ซึ่งเกินขีดจำกัดมาตรฐานของ `localStorage` ในทุกเบราว์เซอร์ (5 MB / ~5,120 KB) เกือบ 3–3.5 เท่า → `localStorage.setItem` โยน `QuotaExceededError` **ทุกครั้ง 100%**
  - ยิ่งไปกว่านั้น แม้ปุ่ม `💾 Save` จะดาวน์โหลดไฟล์ `.json` ลงเครื่องผู้ใช้ แต่ใน `index.html:89-90` และ `src/ui.js:12407-12436` **ไม่มีปุ่มหรือ `FileReader` สำหรับ Import ไฟล์ `.json` กลับเข้าเกมเลย** ปุ่ม `📂 Load` (`btnLoadWorldSlot`) อ่านได้เฉพาะจาก `localStorage` เท่านั้น
  - ผลลัพธ์คือการปักหมุด (`world.watchlistItems`), การติดตาม (`world.trackedEntities`), และการถอนหมุดทั้งหมดของผู้ใช้ **ไม่มีทางบันทึกและโหลดกลับมาได้จริงในเบราว์เซอร์**
- **หลักฐานจาก Node.js Dynamic Probe:**
  ```text
  Day 0   Engine.serializeWorldForSave(w): 13,193.0 KB (12.88 MB) — เกิน 5 MB localStorage quota 2.58x
  Day 730 Engine.serializeWorldForSave(w): 18,045.5 KB (17.62 MB) — เกิน 5 MB localStorage quota 3.52x
  grep -n "FileReader\|importSave\|loadSave" src/ui.js -> 0 matches (ไม่มีตัว Import ไฟล์ Save JSON)
  ```
- **แนวทางแก้ไข:**
  - เปลี่ยนที่เก็บ Save Slot ในเบราว์เซอร์จาก `localStorage` เป็น **IndexedDB** (รองรับได้หลายร้อย MB) และแจ้งเตือนข้อผิดพลาดจริงแทน `catch (err) {}`
  - เพิ่มปุ่ม `📥 Import JSON` พร้อม `<input type="file" accept=".json">` ที่อ่านผ่าน `FileReader` แล้วเรียก `Engine.migrateWorld(world)`
  - บีบอัด/ตัดข้อมูลฟุ่มเฟือยใน `serializeWorldForSave` (เช่น `npcs` ที่ไม่ได้แก้ไขและข้อมูล cache ภายใน) ให้ขนาดเล็กลง

### `R2W3-07-03` — ข้อความ literal `"undefined"` หลุดกระจายใน 288 รายการ Chronicle และ Deep Chronicle เกือบทุกหมวด จากบั๊กชื่อฟิลด์ไม่ตรง Schema 4 จุด
- **ระดับความรุนแรง:** P1
- **หมวดหมู่:** Deep Chronicle / Broken Text & Placeholders
- **ตำแหน่งโค้ด:**
  - จุดที่ 1: `enrichChronicleEventV220()` ที่ `src/engine.js:15476` (`cb.goldReservesTons` vs `cb.goldTonnes`)
  - จุดที่ 2: `enrichChronicleEventV220()` ที่ `src/engine.js:15491, 15495` (`par.rulingCoalitionSeats` vs `par.rulingSeats` และ `rp.autonomyDemandPct` vs `par.autonomyDemandPct`)
  - จุดที่ 3: `getChronicleDeepReportV220()` ที่ `src/engine.js:15991` (`debt.bondYield10YPct` vs `debt.bondYieldPct`)
  - จุดที่ 4: `getChronicleDeepReportV220()` ที่ `src/engine.js:16289` + `CHRONICLE_CATEGORY_META_V220` (`src/engine.js:15170-15204`) ไม่มีหมวด `BUSINESS_LIFE`, `LIFEPATH`, `NEEDS`
- **หลักฐานและสาเหตุเชิงเทคนิค:**
  1. **ทองคำสำรอง (`src/engine.js:15476`)**: โค้ดอ่าน `cb.goldReservesTons` แต่ใน object `st.centralBank` คีย์จริงชื่อ `goldTonnes` (`src/engine.js:13416`) → พิมพ์คำว่า **`(ทองคำสำรอง undefined ตัน, ...)`** ลงในข่าวหมวด `ECONOMIC`, `CENTRAL_BANK`, `ECONOMIC_BULLETIN`, `FINANCIAL_WARFARE` ตั้งแต่ Tick 0 (`CHRON_0_5`)
  2. **สภาท้องถิ่นและแรงเรียกร้องกระจายอำนาจ (`src/engine.js:15491, 15495`)**: โค้ดอ่าน `par.rulingCoalitionSeats` (ชื่อจริงคือ `par.rulingSeats`) และอ่าน `rp.autonomyDemandPct` (ชื่อจริงอยู่ที่ `par.autonomyDemandPct` บน `regionalParliament` ไม่ใช่ `regionalPolitics`) → พิมพ์คำว่า **`ที่นั่งฝ่ายบริหาร undefined ที่นั่ง ต่อฝ่ายค้าน 22 ที่นั่ง (แรงเรียกร้องกระจายอำนาจ undefined%)`** และสร้าง badge **`🗳️ สภาเมือง undefined:22`** ตั้งแต่ Tick 0 (`CHRON_0_6`) และในทุกข่าว `METROPOLIS_PULSE` / `REGIONAL_ELECTION`
  3. **Bond Yield (`src/engine.js:15991`)**: โค้ดอ่าน `debt.bondYield10YPct` แต่ใน `st.sovereignDebt` คีย์จริงชื่อ `bondYieldPct` → พิมพ์คำว่า **`Bond Yield undefined%`** ในย่อหน้ามุมมองข่าวกรอง (`intel`) ของ Deep Chronicle เกือบทุกหมวด non-combat (พบใน 17+ หมวด เช่น `SHADOW_INTEL_DOSSIER`, `DIPLOMATIC_CABLE`, `CABINET_MINUTES`, `HISTORICAL_ANNALS`, `SYSTEM`, `DIPLOMACY`, `UNREST`, `ALLIANCE`, `ARMS_TRADE`, `PARLIAMENT`, `RESISTANCE_COALITION`, `PERSON`, `STORY_HIGHLIGHT`, `DIGEST`, `WORLD`, `PROXY_WAR`, `LIFECYCLE`)
  4. **Subheadline `undefined` ของ 3 หมวด v2.7.0 (`src/engine.js:16289`)**: หมวด `BUSINESS_LIFE` (232 ข่าว), `LIFEPATH` (80 ข่าว), `NEEDS` (50 ข่าว) ไม่ถูกจดทะเบียนใน `CHRONICLE_CATEGORY_META_V220` → `ev.categoryLabelTh` เป็น `undefined` ทำให้ `subheadline` แสดง **`"undefined • บันทึกเมื่อวันที่ 2026-..."`** และไม่มี `subBadge`
- **หลักฐานจาก Node.js Dynamic Probe (730 Ticks / 4,283 เหตุการณ์):**
  ```text
  badStringsCount (Chronicle ev.text): 288 / 4,283 รายการ (6.72%)
  - CHRON_0_5 (Tick 0, ECONOMIC_BULLETIN): "...ทุนสำรองระหว่างประเทศ $780B (ทองคำสำรอง undefined ตัน, หนี้สาธารณะ 123%..."
  - CHRON_0_6 (Tick 0, METROPOLIS_PULSE):  "...สัดส่วนที่นั่งฝ่ายบริหาร undefined ที่นั่ง ต่อฝ่ายค้าน 22 ที่นั่ง (แรงเรียกร้องกระจายอำนาจ undefined%)..."
  - Deep Report (17+ categories):          "...อันดับเครดิต AAA, Bond Yield undefined%) เป็นข้อจำกัดสำคัญ..."
  - Deep Report (BUSINESS_LIFE/LIFEPATH/NEEDS, 362 events): "subheadline":"undefined • บันทึกเมื่อวันที่ 2026-..."
  ```
- **แนวทางแก้ไข:**
  - แก้ `cb.goldReservesTons` → `cb.goldTonnes ?? 0` ที่ `src/engine.js:15476`
  - แก้ `par.rulingCoalitionSeats` → `par.rulingSeats ?? 30` และ `rp.autonomyDemandPct` → `par?.autonomyDemandPct ?? 25` ที่ `src/engine.js:15491, 15495`
  - แก้ `debt.bondYield10YPct` → `debt.bondYieldPct ?? 3.8` ที่ `src/engine.js:15991`
  - เพิ่มเมตาดาตาของ `BUSINESS_LIFE`, `LIFEPATH`, `NEEDS`, `NEEDS_ASSESSMENT`, `FOUNDER_SPOTLIGHT`, `GENERATION_REPORT` ลงใน `CHRONICLE_CATEGORY_META_V220` และใส่ fallback `ev.categoryLabelTh || ev.category` ที่ `src/engine.js:16289`

### `R2W3-07-04` — 15 หมวด Chronicle (1,302 เหตุการณ์ = 30.4% ของโลก) หายสาบสูญเมื่อใช้ตัวกรองหมวดหมู่ในหน้า Chronicle (`catGroups`) และ 11 หมวดไม่มีสี/การอ้างอิงใน UI
- **ระดับความรุนแรง:** P1
- **หมวดหมู่:** Deep Chronicle / Uncategorized Entries & Broken Filtering
- **ตำแหน่งโค้ด:** `renderChronicleView()` (`catGroups`) ที่ `src/ui.js:5478-5494`, `watchCatCls()` ที่ `src/ui.js:4913-4925`, `WATCHLIST_REPORT_GROUPS_V210` ที่ `src/engine.js:12806-12850`
- **หลักฐานและสาเหตุเชิงเทคนิค:**
  - จากการจำลอง 730 ticks เกมผลิตเหตุการณ์ทั้งหมด **4,283 รายการ ครอบคลุม 54 หมวด (`ev.category`)**
  - แต่ตาราง `catGroups` ใน `renderChronicleView()` (`src/ui.js:5478-5494`) หยุดอัปเดตไว้ที่ v2.3.0 ทำให้ **15 หมวดหมู่ใหม่จาก v2.4–v2.7 ไม่ถูกจัดอยู่ในปุ่มกรองใดเลย**:
    - `DYNASTY` (444), `BUSINESS_LIFE` (232), `PARTY` (178), `REFERENDUM` (91), `LIFEPATH` (80), `TERROR` (64), `DEFECTION` (55), `NEEDS` (50), `NATIONAL_ELECTION` (28), `SCANDAL` (26), `COALITION` (14), `TRIAL` (12), `ASSASSINATION` (12), `STORY_HIGHLIGHT` (10), `DISASTER_AID` (6)
  - รวมเป็น **1,302 / 4,283 เหตุการณ์ (30.40%)** ที่จะหายไปทันทีเมื่อผู้ใช้เลือกกรองหมวดใดก็ตามที่ไม่ใช่ `ALL` (เช่น กดกรอง `POLITICAL` แต่ไม่เห็นข่าวเลือกตั้ง `NATIONAL_ELECTION`, พรรค `PARTY`, จัดตั้งรัฐบาล `COALITION`, ประชามติ `REFERENDUM`, หรือข่าวฉาว `SCANDAL`; กดกรอง `ECONOMIC`/`COMPANY` แต่ไม่เห็น `BUSINESS_LIFE`/`NEEDS`; กดกรอง `INTEL` แต่ไม่เห็น `DEFECTION`/`ASSASSINATION`/`TERROR`)
  - นอกจากนี้ **11 หมวด** (`TERROR`, `BUSINESS_LIFE`, `LIFEPATH`, `REFERENDUM`, `NEEDS`, `SCANDAL`, `TRIAL`, `DEFECTION`, `STORY_HIGHLIGHT`, `ASSASSINATION`, `DISASTER_AID`) ไม่ปรากฏใน `watchCatCls()` (`src/ui.js:4913-4925`) จึงตกไปใช้สีเทาจาง `bg-slate-800` และหมวด `LIFECYCLE` ไม่ถูกระบุใน `WATCHLIST_REPORT_GROUPS_V210` จึงตกไป `INTEL_WORLD` โดยปริยาย
- **หลักฐานจาก Node.js Probe:**
  ```text
  Total generated categories (730 ticks): 54 (4,283 events)
  Missing from renderChronicleView() catGroups: 15 categories = 1,302 events (30.40%)
  Missing from src/ui.js completely (0 string references): 11 categories
    ["TERROR","BUSINESS_LIFE","LIFEPATH","REFERENDUM","NEEDS","SCANDAL","TRIAL","DEFECTION","STORY_HIGHLIGHT","ASSASSINATION","DISASTER_AID"]
  Missing from WATCHLIST_REPORT_GROUPS_V210 explicit mapping: ["LIFECYCLE"]
  ```
- **แนวทางแก้ไข:**
  - เพิ่มทั้ง 15 หมวดหมู่เข้า `catGroups` (`src/ui.js:5478-5494`) และเพิ่มสีป้ายที่ชัดเจนใน `watchCatCls()` (`src/ui.js:4913-4925`) รวมถึงเพิ่ม `LIFECYCLE` เข้ากลุ่ม `DOMESTIC_POLITICS` หรือ `INTEL_WORLD` ใน `WATCHLIST_REPORT_GROUPS_V210`

### `R2W3-07-05` — การตั้งค่าติ๊กกรองหมวดรายงานของ Watchlist (`world.watchlistReportTypes`) ไม่ถูกโหลดกลับเข้า UI ข้าม Save/Load และ `watchFastPath` ทำให้ตัวเลขแท็บปักหมุดค้างค่าเก่า
- **ระดับความรุนแรง:** P1
- **หมวดหมู่:** Watchlist / Persistence & UI Sync Bug
- **ตำแหน่งโค้ด:** `ensureWatchlistReportChecksV210()` ที่ `src/ui.js:4987-4997`, `watchFastPath()` ที่ `src/ui.js:5194-5205`, `renderWatchlistWindow()` ที่ `src/ui.js:5211, 5404-5408`
- **หลักฐานและสาเหตุเชิงเทคนิค:**
  1. **Preferences หายหลังโหลดเซฟ (`src/ui.js:4987-4997`)**: เมื่อผู้ใช้ติ๊กเลือก/ซ่อนประเภทรายงานใน Watchlist (`src/ui.js:5152, 5159, 5166, 5175`) โค้ดจะคัดลอกค่าลง `world.watchlistReportTypes = { ...uiState.watchCheckedGroups }` เพื่อบันทึกไปกับโลก แต่เมื่อโหลดเซฟขึ้นมาใหม่ (ซึ่ง `uiState.watchCheckedGroups` ยังเป็น `undefined`) ฟังก์ชัน `ensureWatchlistReportChecksV210()` กลับสร้าง `uiState.watchCheckedGroups` ใหม่ให้เป็น **`true` ทุกหมวดเสมอ** โดยไม่เคยอ่าน `world.watchlistReportTypes` กลับมาใช้ ทำให้การตั้งค่ากรองรายงานที่บันทึกไว้ถูกละเลย 100%
  2. **Stale Pin Count ใน `watchFastPath` (`src/ui.js:5194-5205`)**: `watchFastPath(box)` ตรวจสอบเฉพาะ `data-sub`, `data-tracked`, และ `data-evlen` โดย**ไม่ได้เก็บหรือตรวจ `world.watchlistItems.length`** หากผู้ใช้ปักหมุด/ถอนหมุดเอนทิตีจากหน้าต่างอื่น (เช่น Entity Page ผ่าน `toggleWatchlistItem`) ขณะที่ Watchlist เปิดค้างอยู่ที่แท็บ `chronicle` หรือ `tracked`, `watchFastPath` จะ return `true` และข้ามการ render ใหม่ ทำให้ตัวเลขบนปุ่มแท็บ `📌 การ์ดปักหมุด (${world.watchlistItems.length})` (`src/ui.js:5408`) ค้างค่าเก่า
- **แนวทางแก้ไข:**
  - ใน `ensureWatchlistReportChecksV210()` (`src/ui.js:4988-4993`) ให้โหลดจาก `world.watchlistReportTypes` ก่อนหากมีอยู่ (`if (world.watchlistReportTypes && typeof world.watchlistReportTypes === 'object') uiState.watchCheckedGroups = { ...world.watchlistReportTypes };`) และรีเซ็ต `uiState.watchCheckedGroups = null` ทุกครั้งที่โหลดเซฟใหม่
  - เพิ่ม `data-pins="${world.watchlistItems.length}"` บน `[data-watch-shell]` และตรวจใน `watchFastPath(box)` (หรืออัปเดต `#watchPinTabCount` โดยตรง)

### `R2W3-07-06` — ช่องโหว่ XSS / HTML & Attribute Injection เพิ่มเติมใน 4-Report Suite, Battle Dossiers, Watchlist Cards/Dropdowns และ Chronicle Badges (จาก Edit Hub และ Imported Saves)
- **ระดับความรุนแรง:** P1
- **หมวดหมู่:** Security / XSS & HTML Safety (New Surfaces Beyond Wave 3)
- **ตำแหน่งโค้ด:**
  - **4-Report Suite (`renderObserverWindow`)**: `src/ui.js:3345` (`f.ideology`), `3365` (`n.formalPosition`), `3390` (`c.positionTitle`), `3455-3459` (`op.label`, `op.consequence`, `op.whyOutcome`), `3499-3503` (`insp.title`, `sec.heading`, `it`)
  - **Battle Dossiers (`renderDedicatedEntityPage` — battle branch)**: `src/ui.js:7202` (`b.result`, `b.territoryChange`), `7234-7235` (`b.warName`, `b.locationName`), `7279` (`b.result`), `7295` (`ph.title`)
  - **Watchlist Cards & Quick-Add `<select>`**: `src/ui.js:5224` (`s.name`), `5267-5268, 5274` (`n.name`, `n.positionTitle`, `n.humanThought`), `5287` (`u.name`), `5364` & `5435` (`<option value="${it.uri}">[${it.type}] ${it.title}</option>`)
  - **Chronicle Rich Item (`renderRichChronicleItemHtmlV220`)**: `src/ui.js:4933` (`ev.quickBadges`), `4963` (`title="${ev.categoryLabelTh || ''}"` — attribute breakout), `4970` (`ev.headline`)
- **หลักฐานและสาเหตุเชิงเทคนิค:**
  - นอกเหนือจากจุดที่รายงานไปแล้วใน `W3-07-03` (ชื่อเมือง, ช่องค้นหา, `linkifySimulationText`/`entLink`) การตรวจสอบเชิงลึกในรอบที่ 2 พบพื้นผิว XSS เพิ่มเติมอีก **4 กลุ่มใหญ่** ที่แทรกสตริงซึ่งแก้ไขได้จาก Edit Hub หรือไฟล์ Save JSON ลง `innerHTML` และ HTML attributes โดยตรงโดยไม่ผ่านการ escape:
    1. **Watchlist Quick-Add `<select>` (`src/ui.js:5364, 5435`)**: เมื่อพิมพ์ค้นหาใน `#inpWatchEntitySearch` โค้ดสร้าง `<option value="${it.uri}">[${it.type}] ${it.title}</option>` — หากชื่อเมือง/รัฐ/กลุ่มอำนาจมี `</option><img src=x onerror=alert(1)>` จะทะลุออกจาก `<select>` และรันสคริปต์ได้ทันทีขณะผู้ใช้พิมพ์ค้นหา
    2. **4-Report Suite (`src/ui.js:3345, 3365, 3390, 3455-3459, 3499-3503`)**: อุดมการณ์พรรค/กลุ่ม (`f.ideology` แก้ไขได้ตรงจาก `inpEditNpcIdeology`), ตำแหน่ง NPC, และข้อความจาก Debug "Why?" Inspector ถูกแทรกดิบเข้า `innerHTML`
    3. **Chronicle Quick-Badges & Headlines (`src/ui.js:4933, 4963, 4970`)**: `ev.headline` และ `ev.quickBadges` (ซึ่งบรรจุชื่อเมือง/ผู้ว่าฯ/ประเทศที่แก้ได้) ถูก render ดิบโดยไม่ผ่านแม้แต่ `linkifySimulationText` และ `title="${ev.categoryLabelTh}"` เปิดช่อง quote-breaking attribute injection
    4. **Battle Dossiers (`src/ui.js:7202, 7235, 7279`)**: `b.locationName` (มาจากชื่อเมืองที่ผู้ใช้สร้าง/แก้ไขได้) ถูกแทรกดิบเมื่อไม่มี `locationCityId`/`locationCampId`
- **แนวทางแก้ไข:**
  - ใช้ฟังก์ชัน `escapeHtml()` ครอบข้อมูลสตริงทุกจุดข้างต้นก่อนแทรกลง template literal ของ `innerHTML` และครอบ `escapeAttr()` กับทุกค่าใน `value="..."`, `title="..."`, และ `data-*="..."`

### `R2W3-07-07` — DOM Thrashing & Main-Thread Freeze ระดับวิกฤตเมื่อเปิดแท็บ Chronicle หรือ 4-Report Suite ระหว่างเดินเวลา (สร้าง DOM 7,000–10,000 โหนดทุก Tick ที่ 25 FPS) + State Memory โตถึง 98.8 MB
- **ระดับความรุนแรง:** P1
- **หมวดหมู่:** Performance / DOM & Memory Bloat
- **ตำแหน่งโค้ด:** `startSimulationLoop()` ที่ `src/ui.js:263-308`, `renderChronicleView()` ที่ `src/ui.js:5470-5625`, `renderObserverWindow()` ที่ `src/ui.js:3265-3520`
- **หลักฐานและสาเหตุเชิงเทคนิค:**
  - ใน `startSimulationLoop()` (`src/ui.js:263-308`) เมื่อตั้งความเร็วจำลองที่ `15x` (`ms = 40` หรือ **25 ticks/วินาที**):
    - หากผู้ใช้เปิดแท็บ **Chronicle** (`src/ui.js:305-306`), `renderChronicleView()` จะถูกเรียก **ทุก tick โดยไม่มี throttle, ไม่มี dirty-check, และไม่มี pagination cap** → ทำลายและสร้าง DOM ใหม่หมดทั้ง **480 รายการข่าว** (~7,000–10,000 DOM nodes + `linkifySimulationText` x 480 ใช้เวลา **~332 ms/tick**) ในกรอบเวลา 40 ms (**เกินงบเวลาถึง 8.3 เท่า!**) พร้อมผูก click listener รายปุ่มใหม่หลายพันตัวผ่าน `bindDynamicDossierLinks(box)` ทุก tick ทำให้แท็บเบราว์เซอร์ค้างสนิท
    - หากผู้ใช้เปิดแท็บ **Observer / 4-Report Suite** (`src/ui.js:301-302`), `renderObserverWindow()` ถูกเรียกซ้ำ **ทุก tick** เช่นกัน โดยไม่มี dirty-check ทำให้คำนวณ `generateWorldReportsV200` + `getStateSummaryMetrics` 60 รัฐ + `analyzeStatePowerNetwork` และรื้อ DOM ทั้งหน้า 25 ครั้งต่อวินาที
  - ฝั่งหน่วยความจำ Engine (`probe_730_out.json` หลังรัน 730 วัน):
    - ขนาดสถานะ `world` ใน RAM เมื่อแปลงเป็น JSON พุ่งถึง **98.79 MB** โดยมาจากโครงสร้าง cache ซ้ำซ้อนขนาดยักษ์ (`_summaryCache` = **23.84 MB**, `_stateBuckets` = **18.63 MB**, `npcs` = **16.27 MB**, `states` = **5.20 MB**) และ `actionLedgerV270` โตต่อเนื่องจาก 487 KB (Day 182) → **1.00 MB** (Day 730)
- **หลักฐานจาก Node.js Dynamic Probe (730 Ticks):**
  ```text
  Day 182: world JSON = 90.42 MB (_summaryCache: 23.03 MB, _stateBuckets: 18.68 MB, actionLedgerV270: 0.49 MB)
  Day 364: world JSON = 95.47 MB (_summaryCache: 23.78 MB, _stateBuckets: 19.18 MB, actionLedgerV270: 0.99 MB)
  Day 730: world JSON = 98.79 MB (_summaryCache: 23.84 MB, _stateBuckets: 18.63 MB, actionLedgerV270: 1.00 MB)
  UI Render Budget @ speed 15x: 40 ms/tick vs renderChronicleView() ~332 ms/tick (8.3x budget overrun -> UI freeze)
  ```
- **แนวทางแก้ไข:**
  - เพิ่ม `fastPath` / throttle (เช่น re-render ไม่เกินทุก 250–500 ms หรือเฉพาะเมื่อ `world.chronicle[0].id` เปลี่ยน) ให้ทั้ง `renderChronicleView()` และ `renderObserverWindow()`
  - เปลี่ยน `bindDynamicDossierLinks(box)` เป็น **Event Delegation ตัวเดียวบน container** แทนการวน `querySelectorAll().forEach(addEventListener)` หลายพันครั้งต่อ tick
  - จำกัดจำนวนรายการที่ render เริ่มต้นใน `renderChronicleView()` (เช่น 80–100 รายการ + ปุ่มโหลดเพิ่ม) เช่นเดียวกับ Watchlist

### `R2W3-07-08` — สแปมเหตุการณ์ซ้ำซากใน Chronicle: `BATTLE_AAR` ออกรายงานสมรภูมิเดิมซ้ำ 4 ครั้ง และ `Expeditionary Force` สแปมข้อความเดิมทุก 28 วัน (10 ครั้งติด)
- **ระดับความรุนแรง:** P2
- **หมวดหมู่:** Deep Chronicle / Duplicate Spam Events
- **ตำแหน่งโค้ด:** `generateSpecialChronicleReportV220()` ที่ `src/engine.js:16392-16406` (`BATTLE_AAR`), `dispatchCoalitionExpeditionaryForceV210()` ที่ `src/engine.js:14020-14042`
- **หลักฐานและสาเหตุเชิงเทคนิค:**
  1. **`BATTLE_AAR` ซ้ำ `battleId` เดิมหลายครั้ง (`src/engine.js:16392-16406`)**: เมื่อระบบสุ่มออกรายงานพิเศษ `BATTLE_AAR` โค้ดดึงสมรภูมิแรกของสงคราม (`focusWar.battleIds[0]`) หรือสมรภูมิล่าสุด (`allBats[allBats.length - 1]`) โดย**ไม่มีการบันทึก flag `b._aarEmitted`** ส่งผลให้สมรภูมิเดิมถูกออกแฟ้มสรุปหลังการรบซ้ำแล้วซ้ำอีกด้วยตัวเลขผู้เสียชีวิตและรถถังพังชุดเดิมทุกประการ
  2. **`Expeditionary Force` สแปมข้อความเหมือนกันเป๊ะทุก 28 วัน (`src/engine.js:14033-14042`)**: โค้ด hardcode จำนวนกำลังพล `troopsAdded = 6500` และ `"พร้อมรถถัง 28 คัน"` และถูกเรียกซ้ำทุก 28 วันเป๊ะเมื่อพันธมิตรอยู่ในสงครามยืดเยื้อ ส่งผลให้ Chronicle เต็มไปด้วยข้อความซ้ำ 100% ติดต่อกัน
- **หลักฐานจาก Node.js Dynamic Probe (730 Ticks):**
  ```text
  BATTLE_AAR duplicate battleId:
    - BAT_WAR_RU_IL_2027_3_420 (Battle of Haifa): ออกซ้ำ 4 ครั้ง (Tick 445, 571, 652, 688)
    - BAT_WAR_AE_IL_2027_5_432 (Battle of Eilat): ออกซ้ำ 2 ครั้ง (Tick 463, 544)
  Expeditionary Force exact-text spam (10 ครั้งติดต่อกัน ห่างกัน 28 วันเป๊ะ):
    - Tick 429, 457, 485, 513, 541, 569, 597, 625, 653, 681:
      "🪖🤝 [ส่งกองกำลังผสมพหุชาติ Expeditionary Force] สหรัฐอเมริกา ส่งกองพลน้อยอาสาสมัคร 6,500 นาย พร้อมรถถัง 28 คันและเสบียง เข้าสมทบสมรภูมิของ รัฐอิสราเอล!"
  ```
- **แนวทางแก้ไข:**
  - ติดธง `b._aarEmitted = true` เมื่อออก `BATTLE_AAR` แล้ว และให้เลือกเฉพาะสมรภูมิที่ยังไม่ออก AAR (หากออกครบทุกสมรภูมิแล้วให้ข้ามไปออกรูปแบบอื่น)
  - เพิ่ม cooldown หรือจำกัดจำนวนครั้ง/ปรับข้อความของ `dispatchCoalitionExpeditionaryForceV210` ให้สะท้อนกำลังรบจริงและระบุเลขระลอก (Wave #N) แทนการพิมพ์สตริงคงที่ซ้ำ

### `R2W3-07-09` — ลิงก์ยุทโธปกรณ์ `equipment:M1A2_SepV3` พังจาก Case-Sensitivity และ 4-Report Suite ใช้ `||` แทน `??` ทำให้ค่า `0%` แสดงผิดเป็น `10%`/`15%`
- **ระดับความรุนแรง:** P2
- **หมวดหมู่:** Battle Dossiers & 4-Report Suite / Broken Link & Display Precision
- **ตำแหน่งโค้ด:** `buildCombatDeepBreakdownV220()` ที่ `src/engine.js:15561` vs `EQUIPMENT_CATALOG.tanks.M1A2_SEPv3` ที่ `src/engine.js:89`, `renderObserverWindow()` (Political Report) ที่ `src/ui.js:3375, 3377`
- **หลักฐานและสาเหตุเชิงเทคนิค:**
  1. **Case-Mismatch ใน `equipment:` URI (`src/engine.js:15561` vs `89`)**: `buildCombatDeepBreakdownV220` ใช้ fallback `'M1A2_SepV3'` (ตัว `ep` เล็ก) แต่ใน `EQUIPMENT_CATALOG` คีย์จริงคือ `'M1A2_SEPv3'` (ตัว `EP` ใหญ่) และ `findEquipmentSpec(id)` เทียบแบบ case-sensitive → เมื่อ Battle Dossier หรือ Deep Chronicle สร้างลิงก์ `equipment:M1A2_SepV3` ฟังก์ชัน `Engine.resolveEntity()` หาไม่เจอและเด้งกลับไปหน้า `world:WORLD`
  2. **Falsy `0` Overwrite ใน Political Report (`src/ui.js:3375, 3377`)**: ใช้ `s.authoritarianOpposition?.undergroundOpposition || 10`, `fearLevel || 15`, และ `militaryInfluence || 40` — หากรัฐประชาธิปไตยมีค่าขบวนการใต้ดินหรือความกลัวเป็น **`0%`** ตัวดำเนินการ `||` จะมอง `0` เป็น falsy แล้วแสดงผลหลอกเป็น `10%` และ `15%` แทน
- **หลักฐานจาก Node.js Probe:**
  ```text
  Engine.resolveEntity(w, 'equipment:M1A2_SepV3')
    -> { uri: 'world:WORLD', type: 'world', title: 'โลกจำลอง World 2026' }  // BROKEN!
  Engine.resolveEntity(w, 'aircraft:F35A')
    -> { uri: 'aircraft:F35A', type: 'aircraft', title: '✈️ F-35A Lightning II / Gripen E (Land)' }
  ```
- **แนวทางแก้ไข:**
  - แก้ `'M1A2_SepV3'` เป็น `'M1A2_SEPv3'` ที่ `src/engine.js:15561` และทำให้ `findEquipmentSpec()` รองรับ case-insensitive fallback
  - เปลี่ยน `||` เป็น nullish coalescing `??` ที่ `src/ui.js:3375, 3377`

## ลำดับความสำคัญในการแก้ไขแนะนำ (Recommended Fix Priority)

1. **เร่งด่วนสูงสุด (P0):** แก้ `ensureWorldEntityGraph()` ไม่ให้ลบ `army.troops` (`R2W3-07-01`) เพื่อให้ Battle Dossier และ Deep Chronicle ทั้ง 8 หมวดการรบกลับมาเปิดได้โดยไม่พัง และย้าย Save Slot ไปใช้ IndexedDB พร้อมเพิ่มปุ่ม Import JSON (`R2W3-07-02`)
2. **เร่งด่วนสูง (P1):** แก้ชื่อฟิลด์ `goldTonnes`, `rulingSeats`, `par.autonomyDemandPct`, `bondYieldPct` และจดทะเบียน 3 หมวด v2.7.0 (`R2W3-07-03`), อัปเดต `catGroups` ครบ 54 หมวด (`R2W3-07-04`), โหลด `world.watchlistReportTypes` กลับเข้า UI (`R2W3-07-05`), ปิด XSS ทั้ง 4 พื้นผิวใหม่ (`R2W3-07-06`), และใส่ throttle/pagination/event-delegation ให้ `renderChronicleView` & `renderObserverWindow` (`R2W3-07-07`)
3. **ปรับปรุงคุณภาพ (P2):** ป้องกันสแปม `BATTLE_AAR` / `Expeditionary Force` (`R2W3-07-08`) และแก้ case ของ `M1A2_SEPv3` + `??` ใน Political Report (`R2W3-07-09`)
