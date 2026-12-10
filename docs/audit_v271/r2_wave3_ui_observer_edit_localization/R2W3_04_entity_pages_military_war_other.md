# รายงานการตรวจสอบเชิงลึกรอบที่ 2 (Pass-2 Forensic Re-Audit) — R2W3-04: Entity Pages Part 2 (Military, War, Company, Party, House/Dynasty, Alliance & Hubs)

- **รหัสผู้ตรวจสอบ (Auditor ID):** `R2W3-04`
- **เป้าหมายการตรวจสอบ:** World 2026 v2.7.1 (`/working_dir/c_e0709140ac013b10/world2026_dev/`)
- **โหมดการตรวจสอบ:** Read-Only Forensic Audit (ไม่แก้ไขไฟล์ใด ๆ ใน `world2026_dev/`)
- **วันที่ตรวจสอบ:** 2026-12-10
- **เอกสารอ้างอิงเพื่อหลีกเลี่ยงการซ้ำซ้อน:** ตรวจสอบเทียบกับ `wave3_ui_observer_edit_localization/W3_04_entity_pages_military_war_other.md` (`W3-04-01` ถึง `W3-04-14`) ครบทุกข้อแล้ว — รายงานฉบับนี้บันทึกเฉพาะ **ข้อค้นพบใหม่ทั้งหมด (12 รายการ)** ที่ค้นพบจากการทำ Cross-Reference Probe ด้วย Node.js ตั้งแต่ **Day 0, Tick 1, Tick 22, Day 365 และ Day 730**
- **ขอบเขตที่ตรวจสอบ:**
  - `src/ui.js`: `renderDedicatedEntityPage` (6490–7540: `army`, `unit`, `navy`, `airforce`, `camp`, `carrier`, `ship_vessel`, `equipment`/`aircraft`/`ship`, `war`, `battle`, `alliance`, `theater`, `company`, `powernet`, `intelop`, `front`, `faction`, `dynasty`), `renderMilitaryHub` (7710–7999), `renderWarsWindow` (8005–8191), `renderAlliancesWindow` (8196–8340)
  - `src/engine.js`: `calculateStateCombatPotential` (3658–3710), `ensureWorldEntityGraph` (4658–4765), `resolveEntity` (4783+), `ensureDeepMilitaryGraphV150` (5179–5450), `ensureWarCampaignsAndBattles` (5575+), `ensureWarMultiFrontsV200` (11580+), `enrichCompaniesConnectionV200` (12063–12090), `ensureCoalitionTheaterCommandsV210` (13977+), `calculateStateThreatPerceptionsV210` (14131+), `ensureLivingAlliancesAndResistanceV210` (14164+), `partyV260`, `kinV250`, `entrepreneurV270`

---

## สรุปภาพรวมผลการตรวจสอบรอบที่ 2 (Executive Summary)

| ระดับความรุนแรง (Severity) | จำนวนข้อค้นพบใหม่ | รายการ ID |
|---|---:|---|
| **P0 (Critical / Crash & State Corruption)** | 2 | `R2W3-04-01`, `R2W3-04-02` |
| **P1 (High / Data Integrity & Broken Lifecycle)** | 6 | `R2W3-04-03`, `R2W3-04-04`, `R2W3-04-05`, `R2W3-04-06`, `R2W3-04-07`, `R2W3-04-08` |
| **P2 (Medium / Schema Drift & Lifecycle Leaks)** | 4 | `R2W3-04-09`, `R2W3-04-10`, `R2W3-04-11`, `R2W3-04-12` |
| **P3 (Low)** | 0 | — |
| **รวมข้อค้นพบใหม่ทั้งหมด** | **12** | `R2W3-04-01` – `R2W3-04-12` |

---

## รายละเอียดข้อค้นพบใหม่ทั้งหมด (Verified Pass-2 Findings)

### `R2W3-04-01` — หน้า Army Page และ Military Hub Crash ด้วย `TypeError` ตลอด 291/365 วัน (79.7% ของปี) + ล้างค่า Inline Army Edit ทิ้งถาวร จากการขัดกันของ Throttle ระหว่าง `ensureWorldEntityGraph` และ `ensureDeepMilitaryGraphV150`

- **ระดับความรุนแรง:** P0
- **หมวดหมู่:** Runtime Crash (`TypeError`) / Read-Render State Wipe / Edit-Only Persistence Failure
- **ตำแหน่งที่พบ:**
  - `src/engine.js:4658-4740` (`ensureWorldEntityGraph` — throttle 1 tick, เขียนทับ `world.armies` และ `world.militaryUnits` กลับเป็นอ็อบเจกต์โครงเปล่า)
  - `src/engine.js:4783, 5028, 5095` (จุดเรียก `ensureWorldEntityGraph` ภายใน `resolveEntity` และ `searchAllEntities`)
  - `src/engine.js:5179-5185` (`ensureDeepMilitaryGraphV150` — throttle 60 ticks: `world.tick - world._deepGraphTick < 60`)
  - `src/ui.js:6492-6493, 6546, 6550, 6559, 6581` (`renderDedicatedEntityPage` กรณี `army`)
  - `src/ui.js:7713, 7748, 7750` (`renderMilitaryHub` แท็บ `army`)
- **หลักฐานจาก Node.js และสาเหตุเชิงลึก:**
  1. เมื่อเริ่มเกมที่ Day 0 `ensureDeepMilitaryGraphV150(world)` ตั้ง `world._deepGraphTick = 0` และเติมฟิลด์เชิงลึกครบทั้ง 26 ฟิลด์บนกองทัพ 120 แห่ง (`troops`, `reserveTroops`, `readiness`, `morale`, `training`, `equipmentSummary`, `logisticsSummary`, `historyLog` ฯลฯ) และ 18 ฟิลด์บนหน่วยทหาร 242 หน่วย (`brigades`, `combatPower`, `corpsName` ฯลฯ)
  2. แต่ทันทีที่เดินเวลาขึ้นวันใหม่ (เช่น Tick 1) แล้วมีการเรียก `Engine.resolveEntity(world, 'state:TH')` (หรือระบบใดใน `stepDay` เรียก `ensureWorldEntityGraph(world)` เช่นที่ Tick 22) ฟังก์ชัน `ensureWorldEntityGraph` (บรรทัด 4660) เช็กแค่ `world._entityGraphTick === world.tick` จึงทำงานซ้ำและ **สร้างอ็อบเจกต์ใหม่ทับ `world.armies[army1Id]`, `world.armies[army2Id]` (บรรทัด 4683–4703) และ `world.militaryUnits[divId]` (บรรทัด 4712–4740)** จนเหลือแค่ 8 คีย์โครงเปล่า (`id`, `name`, `stateId`, `branch`, `commanderId`, `campIds`, `carrierIds`, `unitIds`) — ฟิลด์ `troops`, `equipmentSummary`, `logisticsSummary`, `brigades` หายกลายเป็น `undefined` ทั้งหมด
  3. เมื่อผู้ใช้เปิดหน้า `army:<id>` หรือเปิด `Military Hub` (`ui.js:6493, 7713`) โค้ดเรียก `Engine.ensureDeepMilitaryGraphV150(world)` เพื่อหวังจะเติมฟิลด์ แต่บรรทัด `5181` **return ออกทันที** เพราะ `world.tick - world._deepGraphTick < 60` (`world.ships` ยังมีอยู่)
  4. ผลลัพธ์คือ `ui.js:6546` (`ar.troops.toLocaleString()`), `ui.js:6550` (`ar.equipmentSummary.tanks`), `ui.js:6559` (`ar.logisticsSummary.fuel.toLocaleString()`), `ui.js:6581` (`u.brigades.join(', ')`) และ `ui.js:7748, 7750` **โยน `TypeError: Cannot read properties of undefined` ทันที**
  5. **ผลทดสอบจริงด้วย Node.js:**
     - **Tick 1 Probe:** หลัง `stepDay(w)` 1 ครั้ง แล้วเรียก `Engine.resolveEntity(w, 'state:TH')` ตามด้วย `Engine.ensureDeepMilitaryGraphV150(w)` → `ARMY_TH_1.troops === undefined`, `ARMY_TH_1.equipmentSummary === undefined`, `UNIT_CAMP_TH_CENTRAL_1.brigades === undefined`
     - **365-Tick Probe:** รัน `stepDay(w)` 365 วันพร้อมเรียก `ensureDeepMilitaryGraphV150(w)` ทุกวัน → เกิดภาวะฟิลด์หาย/Crash ถึง **291 จาก 365 วัน (79.7%)** (วันแรกที่โดนล้างอัตโนมัติใน `stepDay` คือ **Tick 22**, วันสุดท้าย **Tick 359**, ปกติแค่ 74 วัน)
     - **Inline Edit Wipe:** แก้ไข `ARMY_TH_1` (`troops: 99999`, `reserveTroops: 88888`, `readiness: 55`, `morale: 44`, `training: 33`) → พอถึง **Tick 22** ค่าที่ผู้ใช้แก้ไว้ถูก `ensureWorldEntityGraph` ลบเกลี้ยงทั้งหมด
- **ผลกระทบโดมิโน:**
  - หน้า Army Entity Page และหน้าต่าง Military Hub พังใช้งานไม่ได้เกือบตลอดทั้งเกม (~80% ของเวลาทั้งหมด) และฟีเจอร์ Edit-Only ของกองทัพไม่สามารถคงค่าที่แก้ไขไว้ข้ามรอบเดือนได้
- **แนวทางแก้ไขที่แนะนำ:**
  1. ใน `ensureWorldEntityGraph` (`src/engine.js:4683-4740`) ห้ามเขียนทับ `world.armies[id]` และ `world.militaryUnits[id]` แบบ destructive หากอ็อบเจกต์มีอยู่แล้ว ให้ใช้การอัปเดตเฉพาะฟิลด์โครงสร้าง (`campIds`, `unitIds`, `carrierIds`) แบบ merge โดยคงฟิลด์เชิงลึกและค่าที่ผู้ใช้แก้ไขไว้
  2. ใน `ensureDeepMilitaryGraphV150` (`src/engine.js:5181`) หากตรวจพบว่ามีกองทัพที่ `troops === undefined` หรือ `!equipmentSummary` ให้ bypass throttle 60 ticks เพื่อ re-hydrate ทันที

---

### `R2W3-04-02` — Read-Render Side Effect รุนแรงบนหน้า Company (ปั๊มเงินฟรี/หั่นทุนบริษัทยักษ์ใหญ่ขณะเกมหยุด) และ Render-Time Mutation บนหน้า Alliance / War

- **ระดับความรุนแรง:** P0
- **หมวดหมู่:** Read-Render Side Effects / Pure Observer Violation / State Corruption While Paused
- **ตำแหน่งที่พบ:**
  - `src/ui.js:7374` (`renderDedicatedEntityPage` กรณี `company` เรียก `Engine.enrichCompaniesConnectionV200(world)`)
  - `src/engine.js:12063-12089` (`enrichCompaniesConnectionV200`)
  - `src/ui.js:7308, 8199-8200` (`alliance` page & `renderAlliancesWindow` เรียก `ensureLivingAlliancesAndResistanceV210` และ `calculateStateThreatPerceptionsV210`)
  - `src/ui.js:7129, 7139, 8028-8029` (`war` page & `renderWarsWindow` เรียก `ensureWarCampaignsAndBattles` และ `ensureWarMultiFrontsV200`)
- **หลักฐานจาก Node.js และสาเหตุเชิงลึก:**
  1. `enrichCompaniesConnectionV200(world)` (`src/engine.js:12068-12075`) มีตรรกะจำลองเศรษฐกิจแบบ **non-idempotent** ซ่อนอยู่:
     ```js
     if (isAtWar && co.sector?.includes('defense')) {
       co.contractsCount = Math.min(18, (co.contractsCount || 2) + 1);
       co.capitalB = rnd1(Math.min(650, (co.capitalB || 30) + 1.2));
     }
     if (co.capitalB > 380) {
       co.capitalB = rnd1(co.capitalB * 0.96);
     }
     ```
     พร้อมตั้ง `ceo._manualEconomicInfluence` และ `ceo._powerDirty = true` (บรรทัด 12086–12087)
  2. เนื่องจาก `src/ui.js:7374` เรียกฟังก์ชันนี้ **ทุกครั้งที่เปิดหรือรีเฟรชหน้า Company Page** แม้เกมจะหยุดเวลาอยู่ (`0 ticks elapsed`):
     - **ผลทดสอบจริงด้วย Node.js** (เปิดสงคราม `US` vs `CN`, ตั้งทุน `COMP_TH_DTI = 450`, เรียก `enrichCompaniesConnectionV200(w)` 5 ครั้งขณะหยุดเวลา):
       - `COMP_LOCKHEED`: `capitalB` พุ่งจาก **`96.2` → `102.2`** (`+$6.0B`) และ `contractsCount` พุ่งจาก **`3` → `8`** (`+5 สัญญา`) จากการแค่กดดูหน้าบริษัท 5 ครั้ง!
       - `COMP_TH_DTI`: `capitalB` ถูกหั่นจาก **`450` → `366.9`** (`-$83.1B` หรือ `-18.5%`) ทั้งที่เวลาไม่เดินเลยแม้แต่วันเดียว!
  3. นอกจากนี้การทดสอบ Snapshot Diff ก่อน-หลังการเรียกฟังก์ชันใน UI Renderer ยังพบ Read-Render Mutations เพิ่มเติมอีก 3 จุด:
     - `ensureLivingAlliancesAndResistanceV210(w)` (`ui.js:7308, 8199`): แก้ไข `memberStatesData` ของ 6 พันธมิตร (`ALLIANCE_NATO`, `ALLIANCE_ASEAN`, `ALLIANCE_SCO_EURASIA`, `ALLIANCE_EU_SINGLE_MARKET`, `ALLIANCE_BRICS_PLUS`, `ALLIANCE_AFRICAN_UNION`) และ `_summaryCache` / `_stateBuckets`
     - `calculateStateThreatPerceptionsV210(w)` (`ui.js:8200`): แก้ไข `_summaryCache` ทุกครั้งที่เรียกซ้ำ
     - `ensureWarCampaignsAndBattles(w, war)` (`ui.js:7129, 8029`) และ `ensureWarMultiFrontsV200(w, war)` (`ui.js:7139, 8028`): แก้ไขสถานะใน `world` ขณะเรนเดอร์หน้า War
- **ผลกระทบโดมิโน:**
  - ทำลายความน่าเชื่อถือของระบบเศรษฐกิจและการสังเกตการณ์โดยตรง (Observer Effect): แค่ผู้เล่นกดสลับดูหน้าบริษัทไปมาหรือกด Back/Forward ก็เปลี่ยนทุนจดทะเบียน สัญญากองทัพ และอิทธิพล CEO ของทุกบริษัทในโลกได้โดยไม่ต้องเดินเวลา
- **แนวทางแก้ไขที่แนะนำ:**
  - ย้ายตรรกะการเติบโตของสัญญา/ทุน และ Anti-Snowball (`* 0.96`) ออกจาก `enrichCompaniesConnectionV200` ไปไว้ในรอบจำลองรายเดือนของ `stepDay` เท่านั้น และห้ามเรียกฟังก์ชันที่ mutate `world` ภายใน UI renderers

---

### `R2W3-04-03` — การนับซ้ำค่ายทหาร กำลังพล และรถถังระหว่าง `ARMY_*_1` กับ `ARMY_*_2` ใน 34/60 รัฐ (56.7%) + กองทัพ `ARMY_*_2` 34 แห่งแสดง `Units (0)` ขัดแย้งกับยอดกำลังพล

- **ระดับความรุนแรง:** P1
- **หมวดหมู่:** Duplicate Entity Ownership / Inflated Military Totals / Contradictory UI Metrics
- **ตำแหน่งที่พบ:**
  - `src/engine.js:4689, 4700, 4707` (`ensureWorldEntityGraph`)
  - `src/ui.js:6523, 6543, 6546, 6550, 6617-6633` (Army Page Overview / Units / Equipment sub-tabs)
  - `src/ui.js:7735-7755` (`renderMilitaryHub` แท็บ Army)
- **หลักฐานจาก Node.js และสาเหตุเชิงลึก:**
  - ใน `src/engine.js:4689` และ `4700`:
    ```js
    // ARMY_1
    campIds: landCamps.length > 0 ? landCamps.map((c) => c.id) : stateCamps.map((c) => c.id),
    // ARMY_2
    campIds: airCamps.length > 0 ? airCamps.map((c) => c.id) : stateCamps.map((c) => c.id),
    ```
  - สำหรับ **34 จาก 60 ประเทศ** ที่ไม่มีค่ายประเภท `'airbase'` (`airCamps.length === 0`) เช่น `VN`, `ID`, `MM`, `KR` ฯลฯ ระบบกำหนด `campIds` ของ `ARMY_<st>_2` ให้ซ้ำกับ `ARMY_<st>_1` 100%
  - ขณะเดียวกัน บรรทัด `4707` (`const parentArmyId = camp.type === 'airbase' ? army2Id : army1Id;`) ผูกหน่วยรบ (`world.militaryUnits`) ทั้งหมดในค่ายบกไว้กับ `ARMY_<st>_1` เท่านั้น ทำให้ `ARMY_<st>_2` มี `unitIds = []` (0 หน่วย)
  - **ผลทดสอบจริงด้วย Node.js (Day 0):**
    - รัฐที่มีค่ายซ้ำระหว่าง `ARMY_1` และ `ARMY_2`: **34 / 60 รัฐ**
    - ยอดกำลังพลที่ถูกนับซ้ำในหน้า Military Hub และ Army Pages: **+727,000 นาย**
    - ยอดรถถังที่ถูกนับซ้ำ: **+1,705 คัน**
    - ตัวอย่าง: `VN` (`ARMY_VN_1`: 18,500 นาย, 2 หน่วย, 95 รถถัง vs `ARMY_VN_2`: **18,500 นาย, 0 หน่วย, 95 รถถัง**), `KR` (`ARMY_KR_1`: 32,000 นาย, 4 หน่วย, 95 รถถัง vs `ARMY_KR_2`: **32,000 นาย, 0 หน่วย, 95 รถถัง**)
- **ผลกระทบโดมิโน:**
  - ผู้สังเกตการณ์ที่เปิดดู Military Hub แท็บ Army จะเห็นค่ายทหารเดียวกันโผล่ทั้งใน `ARMY_1` และ `ARMY_2` พร้อมยอดกำลังพลและรถถังเบิ้ล 2 เท่า และเมื่อกดเข้า `ARMY_*_2` แท็บ `🚩 Units (0)` จะว่างเปล่าทั้งที่หน้า Overview แสดงกำลังพล 18,500–32,000 นาย
- **แนวทางแก้ไขที่แนะนำ:**
  - ไม่ใช้ fallback `stateCamps` ซ้ำให้ `ARMY_*_2` หาก `airCamps.length === 0` (ให้ `campIds: []` และคำนวณกำลังพล/ยุทโธปกรณ์ของ `ARMY_*_2` จาก `carrierIds`/กองทัพอากาศ หรือไม่สร้าง `ARMY_*_2` สำหรับรัฐที่ไม่มีค่ายอากาศ/กองเรือ CSG)

---

### `R2W3-04-04` — `calculateStateCombatPotential` คืนค่า `navalPower: 0` ให้ 56/60 ประเทศ (93.3%) ทั้งที่มีเรือรบประจำการจริง + `supplyReadinessPct` ทะลุ 100% (สูงสุด 125%)

- **ระดับความรุนแรง:** P1
- **หมวดหมู่:** Broken Military Totals / Unclamped Percentage
- **ตำแหน่งที่พบ:**
  - `src/engine.js:3669, 3685-3691, 3701` (`calculateStateCombatPotential`)
  - `src/ui.js:7178, 7186` (War Page: `บก ... | อากาศ ... | เรือ ${atk.navalPower}`)
  - `src/ui.js:7946-7947` (`renderMilitaryHub` แท็บ Readiness / Strength)
- **หลักฐานจาก Node.js และสาเหตุเชิงลึก:**
  - ใน `src/engine.js:3685-3687`:
    ```js
    const navalRaw =
      m.carriers.length * 680 +
      m.eqTotals.carrierAircraft * 8.5;
    ```
    สูตรคำนวณอำนาจทางเรือ (`navalRaw`) นับเฉพาะกองเรือบรรทุกเครื่องบิน (`m.carriers`) โดย **ละเลยเรือรบประจำการทั้งหมดใน `world.ships` (202 ลำ)** (เรือพิฆาต เรือฟริเกต เรือดำน้ำ เรือยกพลขึ้นบก ฯลฯ)
  - นอกจากนี้บรรทัด `3669` (`Math.min(1.25, ...)`) อนุญาตให้ `supplyReadiness` สูงถึง `1.25` แล้วบรรทัด `3701` แปลงเป็น `supplyReadinessPct = Math.round(supplyReadiness * 100)` ทำให้แสดงความพร้อมเสบียงเป็น **`101%–125%`**
  - **ผลทดสอบจริงด้วย Node.js (Day 0 & Day 730):**
    - จาก 60 ประเทศที่มีเรือรบใน `world.ships` ครบทุกประเทศ มีถึง **56 ประเทศ (93.3%)** ที่ได้ `navalPower: 0` (มีเพียง 4 ประเทศที่มี CSG เท่านั้นที่ได้ค่า > 0)
    - ตัวอย่าง: `TH` มีเรือ 4 ลำ (รวมเรือบรรทุกเครื่องบิน ร.ล.จักรีนฤเบศร `SHIP_TH_CHAKRI`) → แสดง `navalPower: 0`; `RU` มี 3 ลำ → `navalPower: 0`; `JP` มี 3 ลำ → `navalPower: 0`
    - มี **18 ประเทศ** ที่ Day 0 แสดง `supplyReadinessPct > 100%` (เช่น `JP: 101%`) และที่ Day 730 `TH` แสดง `supplyReadinessPct: 125%`
- **ผลกระทบโดมิโน:**
  - ตารางเปรียบเทียบศักยภาพรบใน Military Hub และหน้า War Page บิดเบือนข้อเท็จจริงอย่างรุนแรง ทำให้มหาอำนาจทางเรืออย่างรัสเซีย ญี่ปุ่น สหราชอาณาจักร เกาหลีใต้ และไทย แสดงกำลังทัพเรือเป็น `0`
- **แนวทางแก้ไขที่แนะนำ:**
  - รวมน้ำหนักเรือรบใน `world.ships` (แยกตามประเภท/ความพร้อมรบ/ความเสียหาย) เข้าใน `navalRaw` และ clamp ค่าแสดงผล `supplyReadinessPct` ไว้ที่ `0–100%` (หรือแยกแสดงตัวคูณโบนัสเสบียงต่างหาก)

---

### `R2W3-04-05` — Dangling NPC References สะสม 845 จุดทั่วระบบหลังเดินเวลา 730 วัน ทำให้ตัวเลขสมาชิกบน PowerNet ขัดแย้งกับรายการจริงและผู้บัญชาการกองทัพ/เรือ/พรรค/ตระกูลชี้ไปที่ ID ที่ถูกลบแล้ว

- **ระดับความรุนแรง:** P1
- **หมวดหมู่:** Broken Links to Dead/Deleted Entities / Count Mismatch
- **ตำแหน่งที่พบ:**
  - `src/ui.js:7430-7435` (PowerNet Page: นับ `(net.supportersOfLeader || []).length` และ `opponentsOfLeader.length` รวม ID ที่ไม่มีใน `world.npcs` แต่ `.map()` ข้ามไป)
  - `src/ui.js:6539, 6767, 6828, 7037` (Army / Navy / Air Force / Ship commander links)
  - `src/engine.js`: `world.partyV260.parties[].memberIds`, `world.kinV250.houses[].headOfHouseId` & `memberIds`, `world.powerNetworks`, `world.armies`, `world.navies`, `world.airForces`, `world.ships`
- **หลักฐานจาก Node.js และสาเหตุเชิงลึก:**
  - เมื่อ NPC เสียชีวิตและถูกลบออกจาก `world.npcs` (ไม่มี `world.npcArchive`) ระบบไม่ได้กวาดล้าง ID ที่ถูกลบออกจาก Entity อื่น ๆ
  - **ผลทดสอบจริงด้วย Node.js หลังเดินเวลา 730 วัน** (พบ Dangling NPC IDs รวม **845 จุด** ที่ `!world.npcs[id]`):
    - `army.commanderId`: **2** แห่ง (`ARMY_AR_1:NPC_3159`, `ARMY_KZ_2:NPC_3706`)
    - `navy.commanderId`: **1** แห่ง (`AR:NPC_3159`)
    - `airForce.commanderId`: **1** แห่ง (`KZ:NPC_3706`)
    - `ship.commanderId`: **3** ลำ (`SHIP_AR_FFG1`, `SHIP_AR_LHD1`, `SHIP_AR_AOE1` ชี้ไป `NPC_3159`)
    - `powerNetworks`: `headOfStateId` **2** แห่ง (`AE:NPC_2781`, `ET:NPC_3298`), `supportersOfLeader` **11** รายการ, `opponentsOfLeader` **28** รายการ → บนหน้า PowerNet (`ui.js:7430, 7434`) หัวข้อแสดงจำนวน `(net.supportersOfLeader || []).length` มากกว่าจำนวนป้ายชื่อที่เรนเดอร์จริง
    - `partyV260.parties[].memberIds`: **462** รายการ (เช่น `PTY_2:NPC_1774`, `NPC_1775`, `NPC_1784`)
    - `kinV250.houses[].headOfHouseId`: **199** ตระกูล และ `memberIds`: **137** รายการ
- **ผลกระทบโดมิโน:**
  - เมื่อเล่นต่อเนื่อง 1–2 ปีในโหมด Observer ข้อมูลผู้บังคับบัญชากลายเป็น `-`, ตัวเลขหัวข้อผู้สนับสนุน/ผู้ต่อต้านบนหน้า PowerNet ไม่ตรงกับรายชื่อที่ปรากฏ, และโครงสร้างสมาชิกพรรค/หัวหน้าตระกูลเต็มไปด้วย ID ผี
- **แนวทางแก้ไขที่แนะนำ:**
  - เพิ่ม cleanup hook เมื่อลบ NPC (หรือในรอบรายเดือน) เพื่อถอด ID ที่ไม่มีใน `world.npcs` ออกจาก `powerNetworks`, `partyV260`, `kinV250` และแต่งตั้งผู้บัญชาการทดแทนให้ `armies`/`navies`/`airForces`/`ships` พร้อมกรอง `.filter((id) => world.npcs[id])` ก่อนนับ `.length` ใน `src/ui.js:7430, 7434`

---

### `R2W3-04-06` — บริษัทที่ล้มละลาย/ควบรวม (`entrepreneurV270.archive` 60 แห่งที่ Day 730) ลิงก์ขาดเด้งกลับ World + หน้า Company ขาดข้อมูล v2.7.0 และแปะป้าย `supplyChainRole` ผิดเป็นบริษัทอาวุธ 74/79 แห่ง

- **ระดับความรุนแรง:** P1
- **หมวดหมู่:** Archived Entity Navigation Loss / Schema Drift / Misclassification
- **ตำแหน่งที่พบ:**
  - `src/engine.js:4880+` (`resolveEntity` กรณี `company:` ค้นเฉพาะ `world.companies` ไม่ค้น `world.entrepreneurV270.archive`)
  - `src/engine.js:12079-12083` (`enrichCompaniesConnectionV200` กำหนด `co.supplyChainRole`)
  - `src/ui.js:7373-7397` (`renderDedicatedEntityPage` กรณี `company`)
- **หลักฐานจาก Node.js และสาเหตุเชิงลึก:**
  1. **ลิงก์บริษัทที่ล้มละลาย/ควบรวมขาด 100%:** ที่ Day 730 ระบบ `entrepreneurV270` มียอด `founded: 94, ipos: 85, mergers: 7, bankruptcies: 53, nationalisations: 3` และย้ายบริษัทที่ปิดตัว **60 แห่ง** (รวมถึง 45 จาก 50 บริษัทเดิมตอน Day 0) ไปเก็บไว้ใน `world.entrepreneurV270.archive` แต่เมื่อเรียก `Engine.resolveEntity(w, 'company:COMP_V270_US_13')` ระบบหาไม่เจอและ **เด้งกลับ `world:WORLD` เงียบ ๆ**
  2. **แปะป้าย `supplyChainRole` ผิดเป็นบริษัทอาวุธ 93.7% ของบริษัทใหม่:** ใน `src/engine.js:12079-12083` มีเงื่อนไขแค่ `semiconductor` และ `energy` ส่วนสาขาอื่นทั้งหมดตกลง `else` เป็น `'สายการผลิตยุทโธปกรณ์และอะไหล่ซ่อมบำรุงกองทัพ'` — ผลตรวจที่ Day 730 พบ **74 จาก 79 บริษัท v2.7.0** (เช่น `cyber_security`, `fintech_credit` อย่าง `COMP_V270_TH_1` และ `COMP_V270_US_13`) ถูกแสดงผลว่าเป็นสายการผลิตยุทโธปกรณ์กองทัพทั้งหมด
  3. **UI ไม่แสดงฟิลด์สถานะ/ประวัติ v2.7.0:** บริษัทจริงมีฟิลด์ `stage` (`STARTUP`/`GROWTH`/`MATURE`/`DECLINE`/`BANKRUPT`), `solvency` (เช่น `8/100`), `ipoDoneV270`, `marketShare`, `rndLevel`, `productivity`, `historyV270` (บันทึกการก่อตั้ง/IPO) แต่ `src/ui.js:7373-7397` ไม่หยิบมาแสดงแม้แต่ฟิลด์เดียว
- **ผลกระทบโดมิโน:**
  - ผู้เล่นที่คลิกลิงก์ชื่อบริษัทจาก Chronicle หลังบริษัทล้มละลายหรือถูกควบรวมจะถูกดีดกลับหน้า World และเมื่อดูบริษัทที่ยังอยู่ก็ไม่เห็นสัญญาณล้มละลาย (`solvency`, `stage: 'DECLINE'`) แถมเห็นบริษัทฟินเทคถูกระบุว่าเป็นโรงงานผลิตอาวุธ
- **แนวทางแก้ไขที่แนะนำ:**
  - ให้ `resolveEntity('company:<id>')` ค้นหาใน `world.entrepreneurV270?.archive` เป็น fallback พร้อมติดป้าย `archivedReason` (`ล้มละลาย`/`ควบรวม`/`โอนเป็นของรัฐ`) บนหน้า Company, แยก mapping `supplyChainRole` ให้ครอบคลุมทุก sector ของ v2.7.0, และเพิ่มบล็อกแสดง `stage`, `solvency`, `ipoDoneV270`, `marketShare`, `historyV270`

---

### `R2W3-04-07` — ตระกูลที่สูญพันธุ์ (`kinV250.houses` 127 ตระกูลที่ Day 730) ลิงก์ `dynasty:` ขาดเงียบ ๆ + ตัวกรองสมาชิกหน้า Dynasty (`src/ui.js:7527`) คลาดเคลื่อนจากข้อมูลจริง 27 ตระกูล

- **ระดับความรุนแรง:** P1
- **หมวดหมู่:** Extinct Entity Link Breakage / Member Count Drift
- **ตำแหน่งที่พบ:**
  - `src/ui.js:7525-7534` (`renderDedicatedEntityPage` กรณี `dynasty`)
  - `src/engine.js:4910+` (`resolveEntity` กรณี `dynasty:` ค้นเฉพาะ `world.dynasties` ซึ่งลบตระกูลสูญพันธุ์ออกแล้ว)
- **หลักฐานจาก Node.js และสาเหตุเชิงลึก:**
  1. ที่ Day 730 มีตระกูลใน `world.kinV250.houses` ทั้งหมด **1,874 ตระกูล** โดยสูญพันธุ์ไปแล้ว **127 ตระกูล** (`extinct: true` เช่น `TH_ศิริวัฒนากุล`) แต่ `world.dynasties` เหลือเพียง **1,747 ตระกูล** (ลบตระกูลที่สูญพันธุ์ทิ้งทั้งหมด) ส่งผลให้ `Engine.resolveEntity(w, 'dynasty:TH_ศิริวัฒนากุล')` **เด้งกลับ `world:WORLD` เงียบ ๆ**
  2. สำหรับตระกูลที่ยังอยู่ `src/ui.js:7527` กรองสมาชิกด้วย:
     ```js
     const members = Object.values(world.npcs).filter((n) => n.alive && n.stateId === dyn.stateId && n.lastName === dyn.lastName);
     ```
     แทนที่จะอ้างอิง `world.kinV250.houses[dyn.id].memberIds` — จากการเทียบทุกตระกูลที่ Day 730 พบ **27 ตระกูล** ที่จำนวนสมาชิกบน UI ไม่ตรงกับ `kinV250` (เช่น `RU_Gusev`: UI แสดง 3 คน vs จริง 4 คน; `RU_Stepanov`: UI แสดง 3 คน vs จริง 2 คน; `IN_Qureshi`: UI 1 vs จริง 2; `KR_Jin`: UI 2 vs จริง 3; `AU_Callahan`: UI 2 vs จริง 3) เนื่องจากกรณีแต่งงานข้ามตระกูล ย้ายรัฐ หรือนามสกุลซ้ำ
- **ผลกระทบโดมิโน:**
  - การไล่ตรวจสอบประวัติตระกูลที่ล่มสลายจาก Chronicle ทำไม่ได้ และรายชื่อสมาชิกของตระกูลที่ยังอยู่ไม่ตรงกับระบบสายเลือด `kinV250`
- **แนวทางแก้ไขที่แนะนำ:**
  - ให้ `resolveEntity('dynasty:<id>')` อ่าน fallback จาก `world.kinV250.houses[id]` พร้อมแสดงสถานะ `🕯️ ตระกูลสูญพันธุ์แล้ว` และใช้ `house.memberIds` เป็นแหล่งข้อมูลหลักสำหรับรายชื่อสมาชิก

---

### `R2W3-04-08` — ละเมิดหลัก Pure Observer & Edit-Only บน `renderWarsWindow` (`src/ui.js:8025, 8180`): ค้างข้อความสั่งการผู้บัญชาการและแนะนำให้กดปุ่ม Flashpoints ที่ไม่มีอยู่จริง + โค้ดตายสะสม

- **ระดับความรุนแรง:** P1
- **หมวดหมู่:** Pure Observer & Edit-Only Violation / Broken UI Copy / Dead Code
- **ตำแหน่งที่พบ:**
  - `src/ui.js:8011-8020, 8025, 8041-8051, 8180` (`renderWarsWindow`)
- **หลักฐานจากซอร์สโค้ด:**
  1. บรรทัด **8025** (แสดงเมื่อไม่มีสงคราม):
     > *"คุณสามารถกดปุ่มจำลองจุดปะทะยุทธศาสตร์ (Flashpoints) ด้านบน หรือเลือกคู่สงครามเพื่อทดสอบ ระบบผู้บัญชาการกองกำลังผสมพหุชาติ..."*
     — ปุ่ม Flashpoints และตัวเลือกคู่สงครามถูกถอดออกแล้วใน v2.7.1 แต่ข้อความยังคงหลอกให้ผู้ใช้มองหาปุ่มที่ไม่มีอยู่จริง
  2. บรรทัด **8180** (คำอธิบายหัวหน้าต่าง `renderWarsWindow`):
     > *"ตรวจสอบว่าขณะนี้มีสงครามระหว่างประเทศใดบ้าง มีสมรภูมิย่อย (Battlefields/Fronts) ที่ไหนบ้าง และสั่งการผู้บัญชาการกองกำลังผสมพหุชาติ"*
     — ขัดหลัก Pure Observer & Edit-Only (นอกเหนือจากปุ่มบนหน้า Alliance ที่รายงานไว้แล้วใน `W3-04-08`)
  3. **Dead Code ที่คำนวณทิ้งทุกครั้งที่เรนเดอร์:** `statesList` (8011), `doctrines` (8012), `flashpoints` (8014–8020) และลูปสร้าง `candidates` ของ `renderTheaterBox` (8041–8051) ไม่ถูกนำไปใช้ใน HTML เลย
- **ผลกระทบโดมิโน:**
  - ผู้ใช้สับสนจากคำแนะนำที่ชี้ไปยังปุ่มที่ถูกลบไปแล้ว และขัดหลัก Pure Observer ของ v2.7.1
- **แนวทางแก้ไขที่แนะนำ:**
  - แก้ข้อความบรรทัด 8025 และ 8180 ให้เป็นมุมมองสังเกตการณ์ล้วน (แนะนำให้เปิด Edit Center หากต้องการแก้ไขสถานการณ์) และลบตัวแปรตายทั้ง 4 ชุดออก

---

### `R2W3-04-09` — `world.theaterCommands` ค้างเป็น Orphaned Records หลังสงครามจบ (10/12 แห่งที่ Day 730) + หน้า Theater Page (`src/ui.js:7344-7362`) ขาดลิงก์สงคราม รายชื่อประเทศร่วมรบ และหลักนิยม

- **ระดับความรุนแรง:** P2
- **หมวดหมู่:** Orphaned Lifecycle State / Incomplete Entity Page
- **ตำแหน่งที่พบ:**
  - `src/engine.js:13977+` (`ensureCoalitionTheaterCommandsV210` สร้างเข้า `world.theaterCommands` แต่ไม่มีการเก็บ/ทำเครื่องหมายเมื่อสงครามถูก splice ทิ้ง)
  - `src/ui.js:7344-7362` (`renderDedicatedEntityPage` กรณี `theater`)
- **หลักฐานจาก Node.js และสาเหตุเชิงลึก:**
  - ที่ Day 730 โลกมีสงครามที่ยังรบอยู่ **1 สงคราม** (`WAR_RU_IL_2027`) แต่ `world.theaterCommands` มีถึง **12 รายการ** โดย **10 รายการ (83.3%) เป็น Orphaned Theater Commands** ของสงครามที่จบและถูกลบออกจาก `world.wars` ไปแล้ว (`WAR_KZ_IL_2027`, `WAR_KP_IL_2027`, `WAR_ZA_IL_2027`, `WAR_AE_IL_2027`, `WAR_ET_IL_2027`)
  - ขณะเดียวกัน หน้า Dedicated Page ของ `theater:` (`src/ui.js:7344-7362`) แสดงเพียงชื่อ ผบ./รอง ผบ. และการ์ดตัวเลข 4 ช่อง โดย **ไม่แสดงฟิลด์สำคัญที่มีอยู่จริงในอ็อบเจกต์**: `tc.warId` (ลิงก์กลับสงคราม), `tc.participatingStates` / `tc.memberContributions` (รายชื่อประเทศและกำลังที่ส่งร่วมรบ), `tc.theaterDoctrineLabel`, `tc.commandCohesion` และสถานะว่าสงครามต้นสังกัดจบไปแล้วหรือไม่
- **ผลกระทบโดมิโน:**
  - `world.theaterCommands` โตขึ้นเรื่อย ๆ ตลอดเกมโดยไม่ระบุสถานะจบศึก และผู้เปิดหน้า Theater Page ไม่เห็นรายชื่อประเทศพันธมิตรในกองกำลังผสมเลย (ทั้งที่ `renderWarsWindow` บรรทัด 8073–8089 แสดงครบ)
- **แนวทางแก้ไขที่แนะนำ:**
  - ติดแท็ก `tc.status = 'ended'` เมื่อสงครามจบ และแสดง `entLink('war:' + tc.warId, ...)`, `tc.theaterDoctrineLabel`, `tc.commandCohesion` และตาราง `tc.memberContributions` บนหน้า Theater Page

---

### `R2W3-04-10` — Schema Drift บนหน้า Intel Operation (`src/ui.js:7448`): แสดงคำว่า `undefined` สำหรับปฏิบัติการข่าวกรองที่เกิดจากผู้แปรพักตร์ (3/10 ปฏิบัติการที่ Day 730)

- **ระดับความรุนแรง:** P2
- **หมวดหมู่:** Schema Drift (`undefined` Display)
- **ตำแหน่งที่พบ:**
  - `src/ui.js:7448` (`renderDedicatedEntityPage` กรณี `intelop`)
- **หลักฐานจาก Node.js และสาเหตุเชิงลึก:**
  - `src/ui.js:7448` แสดงผลโดยตรง:
    ```html
    <div>🔍 วิเคราะห์สาเหตุ (Why Succeeded/Failed): <span class="text-sky-300">${op.whyOutcome}</span></div>
    ```
  - จากการตรวจสอบ `world.intelligenceOps` ทั้ง 10 รายการที่ Day 730 ใน Node.js พบว่าปฏิบัติการข่าวกรองที่เกิดจากเหตุการณ์ผู้แปรพักตร์ (`INTELOP_DEF_FR_RU_654` ฯลฯ) จำนวน **3 จาก 10 รายการ (30%)** **ไม่มีฟิลด์ `whyOutcome`** (`undefined`) ทำให้หน้าจอแสดง `วิเคราะห์สาเหตุ (Why Succeeded/Failed): undefined`
- **ผลกระทบโดมิโน:**
  - ข้อความ `undefined` หลุดแสดงบนหน้า Entity Page ของปฏิบัติการข่าวกรอง
- **แนวทางแก้ไขที่แนะนำ:**
  - ใช้ fallback `${op.whyOutcome || op.consequence || 'กำลังดำเนินการ / ยังไม่มีผลสรุป'}` ที่ `src/ui.js:7448`

---

### `R2W3-04-11` — Falsy-Zero Display Masking (`|| default`) แสดงตัวเลขปลอมเมื่อค่าจริงเป็น `0` กระจายใน 5 หน้า Entity (Alliance, Company, Front/War, Unit, Theater)

- **ระดับความรุนแรง:** P2
- **หมวดหมู่:** Falsy-Zero Display Corruption
- **ตำแหน่งที่พบ:**
  - **Alliance Page & Window (`src/ui.js:7323-7324, 7337, 8238, 8260-8261, 8269-8270`):** `al.allianceFundB || 80`, `al.expeditionaryPoolTroops || 25000`, `ms.leaderSupportScore || 72`, `ms.publicApprovalPct || 70`
  - **Company Page (`src/ui.js:7387-7391`):** `co.exportRevenueB || 4`, `co.governmentRelations || 75`, `co.militaryContracts || co.contractsCount || 2`, `co.politicalInfluence || 60`, `co.strategicImportance || 80`
  - **War / Front / Wars Window (`src/ui.js:7157, 7459, 8140`):** `fr.supplyStatus?.attackerSupply || 85`, `fr.supplyStatus?.defenderSupply || 85`
  - **Unit Page (`src/ui.js:6731, 6741`):** `u.readiness || 91`, `u.morale || 88`, `u.training || 86`, `u.mobility || 82`, `u.supply || 88`, `u.ammunition || 88`, `u.fuel || 88`
  - **Theater Page (`src/ui.js:7359`):** `tc.interoperability || 80`
- **หลักฐานและสาเหตุเชิงลึก:**
  - ทุกจุดข้างต้นใช้ตัวดำเนินการ `||` แทน Nullish Coalescing (`??`) ทำให้เมื่อค่าจริงในเอนจินลดลงถึง `0` (เช่น แนวรบถูกตัดขาดเสบียงเหลือ `0%`, กองทุนพันธมิตรหมดคลัง `$0B`, ประชาชนไม่เห็นด้วย `0%`, บริษัทไม่มีรายได้ส่งออก `$0B` หรือ `0` สัญญาทหาร, หน่วยรบหมดกระสุน/น้ำมัน `0%`) หน้าจอจะ **ปกปิดค่าศูนย์แล้วแสดงตัวเลขปลอมสูงลิ่ว (`85%`, `$80B`, `70%`, `$4B`, `88%`) แทนทันที**
- **ผลกระทบโดมิโน:**
  - ผู้สังเกตการณ์ไม่สามารถเห็นภาวะวิกฤตจริง (เสบียงหมด, คลังหมด, ความนิยมเป็นศูนย์) บนหน้า Entity ได้ เพราะ UI แปลง `0` เป็นค่าปกติ
- **แนวทางแก้ไขที่แนะนำ:**
  - เปลี่ยน `||` เป็น `??` ในการแสดงค่าตัวเลขทั้งหมดข้างต้น

---

### `R2W3-04-12` — Party Lifecycle Anomaly ที่ Day 730: พรรคการเมืองสถานะ `EXILE` ยังคงถือครองที่นั่งในสภา (`PTY_310`: `seats: 28` ใน `IQ`)

- **ระดับความรุนแรง:** P2
- **หมวดหมู่:** Party Lifecycle State Inconsistency
- **ตำแหน่งที่พบ:**
  - `src/engine.js` (`partyV260` ระบบเปลี่ยนสถานะพรรคเป็น `EXILE` / `BANNED` / `UNDERGROUND`)
- **หลักฐานจาก Node.js และสาเหตุเชิงลึก:**
  - จากการตรวจสอบพรรคทั้งหมด **359 พรรค** หลังเดินเวลา 730 วัน พบพรรคสถานะพิเศษ 4 พรรค (`UNDERGROUND: 3`, `EXILE: 1`) โดยพรรค **`PTY_310` (`พรรคสภาแห่งดินแดนเลแวนต์`, รัฐ `IQ`)** มี `status: 'EXILE'` แต่ยังคงถือครอง **`seats: 28`** ที่นั่งในสภาผู้แทนราษฎร (และมีสมาชิกเหลือเพียง 2 คน)
  - เมื่อเปิดหน้า `party:PTY_310` (หรือเมื่อสร้าง Party Page ตาม `W3-04-01`) ข้อมูลจะขัดแย้งกันเองว่าพรรคที่ถูกเนรเทศออกนอกประเทศยังคงมี ส.ส. นั่งอยู่ในสภา 28 ที่นั่ง
- **ผลกระทบโดมิโน:**
  - ทำให้สัดส่วนที่นั่งรัฐบาล/ฝ่ายค้านในสภาของรัฐที่เกิดการแบนหรือเนรเทศพรรคไม่สอดคล้องกับสถานะทางการเมืองจริง
- **แนวทางแก้ไขที่แนะนำ:**
  - เมื่อพรรคถูกเปลี่ยนสถานะเป็น `EXILE`, `BANNED` หรือ `UNDERGROUND` ให้ล้าง `p.seats = 0` (และ `p.regionalSeats = {}`) พร้อมจัดสรรหรือบันทึกเป็นที่นั่งว่างในสภาของรัฐนั้น
