# รายงานการตรวจสอบเชิงลึกรอบที่ 2 (Pass-2 Deep Forensic Re-Audit) — R2W4-09: จุดบอดของชุดทดสอบ QA, Schema Drift ข้ามเวอร์ชัน, Dead Code, Silent Catch & Shadowed Wrappers (World 2026 v2.7.1)

**ผู้ตรวจสอบ:** Auditor R2W4-09 (Read-Only Pass-2 Audit — ไม่มีการแก้ไขไฟล์ใน `world2026_dev/`)  
**วันที่ตรวจสอบ:** 10 ธันวาคม 2026  
**เป้าหมายการตรวจ:** `/working_dir/c_e0709140ac013b10/world2026_dev/` (World 2026 `v2.7.1`)  
**ขอบเขตไฟล์ที่สแกนด้วย AST (`acorn`) + Runtime Introspection:**
- `src/engine.js` (41,564 บรรทัด)
- `src/ui.js` (12,445 บรรทัด)
- `tests/test_and_benchmark.js` (4,265 บรรทัด — 330 `ok()` call sites)
- `index.html` (ตรวจสอบความสอดคล้อง DOM ID และ `data-*` attributes)

**ข้อตกลงการไม่ซ้ำซ้อน (Deduplication vs Wave 4):**  
รายงานนี้ตรวจสอบและคัดแยกออกจากรายงาน Wave 4 (`W4_09_qa_blindspots_dead_code_shadowed.md`, รหัส `W4-09-01` ถึง `W4-09-12`) โดยสมบูรณ์ ไม่มีข้อค้นพบซ้ำเดิม และมุ่งเน้นเฉพาะ **ข้อค้นพบใหม่ทั้งหมดในรอบที่ 2 (`R2W4-09-01` ถึง `R2W4-09-11`)** ที่ได้จากการสแกน AST Cross-Reference + Live Runtime Schema Introspection

---

## บทสรุปผู้บริหาร (Executive Summary)

จากการรันสคริปต์สแกน AST (`acorn`) 5 ชุดร่วมกับการตรวจสอบ Schema จริงในระดับ Runtime (`Engine.createInitialWorld(2026)` + 60–180 วัน) พบข้อค้นพบใหม่ระดับโครงสร้าง **11 รายการ** (P0: 3, P1: 5, P2: 3) ซึ่งอธิบายได้อย่างเป็นรูปธรรมว่าเหตุใดระบบถึงพ่น `"undefined"` และพังเมื่อใช้งานจริงแม้ Test Suite จะผ่าน 466/466:

1. **วิกฤต Cross-Version Schema Drift (การคลาดเคลื่อนของชื่อฟิลด์ข้ามเวอร์ชัน) กว่า 40+ จุด across `engine.js` และ `ui.js`:**
   - **V2.7.0 `computeStateNeedsV270`** อ่านฟิลด์ที่ไม่มีอยู่จริงถึง **9 ฟิลด์รวด** (`leg.enacted` แทน `enactedLaws`, `d.type` แทน `d.typeId`, `st.pandemicState`, `sr.food` แทน `foodGrain`, `mr.overall` แทน `overallScore`, `mig.internallyDisplacedM` แทน `displacedInternalM`, `st.livingStandard`, `sr.cleanEnergy`, `st.techBranches.cyber` และ `founder.cityId` แทน `homeCityId`) ทำให้เงื่อนไขโรคระบาด/ภัยแล้ง/กฎหมาย Nationalization เป็น `false` เสมอ และทุกอย่างตกกลับค่า Hardcoded Fallback
   - **`src/ui.js`** อ่านฟิลด์การเงินโลก ทรัพยากร เครือข่ายใต้ดิน และสถาบันวิจัยผิดชื่อ **15+ จุด** (`cb.currencyStrengthIndex`, `cb.goldReservesTons`, `sd.bondYield10YPct`, `sd.domesticHeldB`, `sd.foreignHeldB`, `cb.underSpeculativeAttack`, `op.text`, `st.underground.foreignFundingB`, `ri.prestige`, `ri.researchOutput`, `res12.rareEarth`/`food`/`industrialChemicals`) ส่งผลให้หน้าจอผู้เล่นแสดงข้อความ **`undefined / 100`**, **`undefinedt`**, **`undefined%`**, **`$undefinedB`**, และ **`+undefined/รอบ`** จริง
   - **V2.6.0 Influence Web** อ่าน `f.otherHouseId` (แทน `f.houseId`) และ `atk.perpetratorMovementId` (ไม่มีในโครงสร้าง `attacks`) ทำให้สายใยความแค้นตระกูล→พรรค และก่อการร้าย→ขบวนการไม่เคยทำงานจริง
   - **V2.2.0 Deep Chronicle Reports** อ่าน `cb.goldReservesTons`, `debt.bondYield10YPct`, `par.rulingCoalitionSeats`, `stA.regimeType` ส่งผลให้ข้อความข่าวพงศาวดารมีคำว่า `"undefined ตัน"` และ `"undefined%"`
2. **P0 Runtime Crash จาก Monkey-Patch `generateSpecialChronicleReportV220` (`engine.js:40619–40633`):**
   - เมื่อ `ui.js:5617` เรียกรายงานพิเศษ V2.7.0 (`NEEDS_ASSESSMENT`, `FOUNDER_SPOTLIGHT`, `GENERATION_REPORT`) โดยส่งอาร์กิวเมนต์ที่ 3 เป็น `null` ตัวฟังก์ชันจะโยน **`TypeError: Cannot read properties of null (reading 'stateId')`** ทันที และเมื่อส่ง `'state:US'` จาก Watchlist (`ui.js:5184`) จะคืนค่าที่ไม่มี `.ok` และ `.entry` ทำให้ Modal ไม่เปิดและตกกลับ `'TH'` เสมอ รวมถึงตัดพารามิเตอร์ `rngInstance` ทิ้ง
3. **Silent `try/catch` 100% ใน `engine.js` และ `localStorage` Save ใน `ui.js`:**
   - ทั้ง 5 บล็อก `try/catch` ใน `src/engine.js` เป็น `catch (e) {}` ว่างเปล่า (กลืนความผิดพลาดใน `postBattleEffects`, `enrichChronicleEventV220`, `ensureWarCampaignsAndBattles`, `_seedSnapshotCacheV270`) และ `ui.js:12409–12411` กลืน `QuotaExceededError` ของ `localStorage.setItem` แล้วแสดง Toast หลอกว่าบันทึกสำเร็จ
4. **Dead Export Surface, Dead UI State & QA Invariant Blind Spots:**
   - **262 จาก 559 Exports** บน `Engine` (170 ฟังก์ชัน + 92 ค่าคงที่) ไม่เคยถูกอ้างอิงทั้งใน `ui.js` และ `tests` โดยมี **9 Exported Constants** ที่เป็น Dead Code 100% (0 internal refs, 0 UI refs, 0 test refs) และ **70 UI-only Exports** ที่มี 0 Direct Test Coverage
   - พบ **9 Invariants หลัก** ที่มี `0–1 mentions` ใน `test_and_benchmark.js` (เช่น Nuclear/Warheads/DEFCON = 0, Watchlist = 0, Arms Contracts = 0, Research Institutes = 0, Reserve Currency Shares Conservation = 0, Schema Contract = 0) และพบ **32 ฟิลด์ Dead `uiState`** + `uiState.partiesWebEntityType` ที่ไม่เคยถูกกำหนดค่าใน `src/ui.js`

| ระดับความรุนแรง | จำนวนข้อค้นพบใหม่ | รหัสข้อค้นพบ |
| :--- | :---: | :--- |
| **P0 (วิกฤต)** | 3 | `R2W4-09-01`, `R2W4-09-02`, `R2W4-09-03` |
| **P1 (สูง)** | 5 | `R2W4-09-04`, `R2W4-09-05`, `R2W4-09-06`, `R2W4-09-07`, `R2W4-09-08` |
| **P2 (ปานกลาง)** | 3 | `R2W4-09-09`, `R2W4-09-10`, `R2W4-09-11` |
| **รวมทั้งหมด** | **11** | **`R2W4-09-01` – `R2W4-09-11`** |

---

## รายละเอียดข้อค้นพบใหม่ทั้งหมด (Pass-2 Verified Forensic Findings)

### `R2W4-09-01` — Monkey-Patch V2.7.0 ของ `generateSpecialChronicleReportV220` ทำลาย Signature, Return Shape และทำให้ปุ่มรายงานพิเศษ V2.7.0 ใน UI พังทันทีด้วย `TypeError`
- **ระดับความรุนแรง:** P0
- **ไฟล์และบรรทัด:**
  - `src/engine.js:16325` (ต้นฉบับ: `function generateSpecialChronicleReportV220(world, formatId = 'AUTO', targetUri = null, rngInstance = null)`)
  - `src/engine.js:40617–40634` (V2.7.0 Monkey-Patch: `generateSpecialChronicleReportV220 = function (world, formatId, opts = {})`)
  - `src/ui.js:5184–5189` (Watchlist เรียกด้วย `targetUri` แบบ String) และ `src/ui.js:5617–5622` (Chronicle เรียกด้วย `null`)
  - `tests/test_and_benchmark.js:2257, 3763`

- **หลักฐานจากการสแกน AST และรันทดสอบจริงใน Node.js:**
  ```text
  === MONKEY PATCH PARAMETER TRUNCATION OR RETURN-VALUE DROP ===
  generateSpecialChronicleReportV220 @ L40619:
    orig(world, formatId = 'AUTO', targetUri = null, rngInstance = null)@L16325 [ret=true]
    -> wrap(world, formatId, opts = {}) [ret=true] paramDrop=true

  === LIVE NODE.JS REPRODUCTION ===
  Engine.generateSpecialChronicleReportV220(w, 'NEEDS_ASSESSMENT', null)
  => NULL CALL CRASHED: TypeError: Cannot read properties of null (reading 'stateId')

  Engine.generateSpecialChronicleReportV220(w, 'NEEDS_ASSESSMENT', 'state:US')
  => STRING URI CALL RESULT keys: ['id','date','year','tick','category',...,'motiveThV270']
  => has .ok: false, has .entry: false
  ```

- **สาเหตุรากเหง้า (Root Cause):**
  1. **Null-Dereference Crash:** พารามิเตอร์ default `opts = {}` ใน JavaScript จะทำงานเฉพาะเมื่ออาร์กิวเมนต์เป็น `undefined` เท่านั้น ไม่ทำงานเมื่อส่ง `null` — เมื่อผู้ใช้กดปุ่มสร้างรายงานพิเศษ V2.7.0 (`NEEDS_ASSESSMENT`, `FOUNDER_SPOTLIGHT`, `GENERATION_REPORT`) ในหน้า Chronicle (`ui.js:5617`) จะส่ง `null` เข้ามา ทำให้บรรทัด `L40621` (`const stId = opts.stateId || 'TH';`) พังด้วย `TypeError` ทันที
  2. **Broken Return Contract:** ฟังก์ชันต้นฉบับคืน `{ ok: true, entry, deepReport }` แต่ V2.7.0 Patch (`L40630`) คืน `getChronicleDeepReportV220(world, ev)` โดยตรง ทำให้เงื่อนไข `if (res && res.ok && res.entry)` ใน `ui.js:5185` และ `5618` เป็น `false` เสมอ (Modal ไม่เปิด, Toast ไม่ขึ้น) และเมื่อส่ง `'state:US'` เข้ามา `opts.stateId` เป็น `undefined` จึงตกกลับ `'TH'` เสมอ
  3. **Dropped 4th Parameter (`rngInstance`):** บรรทัด `L40632` เรียก `_origGenSpecialReportV270(world, formatId, opts)` โดยตัดอาร์กิวเมนต์ที่ 4 (`rngInstance`) ทิ้ง ทำลาย Determinism เมื่อเรียกใช้แบบ Seeded RNG (เช่น `tests/test_and_benchmark.js:2257`)
  4. **สาเหตุที่ QA พลาด:** เทสต์ `[V2.7.0]` (`L3763`) ส่ง `{ stateId: 'TH' }` และไม่ตรวจโครงสร้าง `{ ok, entry, deepReport }` แบบที่ UI ใช้งานจริง

- **ข้อเสนอแนะในการแก้ไข:**
  รองรับทั้ง `targetUri` (string `state:XX`), `null`, และ `{ stateId }`, ส่งต่อพารามิเตอร์ที่ 4 `rngInstance` ให้ `_origGenSpecialReportV270(world, formatId, optsOrUri, rngInstance)`, และคืนค่า `{ ok: true, entry: ev, deepReport: getChronicleDeepReportV220(world, ev) }` ให้ตรงสัญญาเดิมทุกประการ

---

### `R2W4-09-02` — Schema Drift 10 ฟิลด์ในระบบ V2.7.0 (`computeStateNeedsV270`, Entrepreneur, Nationalization) ทำให้ระบบความต้องการแห่งชาติและเงื่อนไขภัยพิบัติ/กฎหมายบอดสนิท
- **ระดับความรุนแรง:** P0
- **ไฟล์และบรรทัด:** `src/engine.js:37729, 37744–37746, 37790, 37821, 37852, 37862, 37893, 37903, 38301, 38527, 39228`

- **ตารางพิสูจน์ Schema Drift (AST Read vs Live Runtime Keys จาก `Engine.createInitialWorld(2026)`):**

| ลำดับ | บรรทัดใน `src/engine.js` | ฟิลด์ที่ V2.7.0 อ่าน (ไม่มีอยู่จริง) | ฟิลด์จริงใน Runtime Schema | ผลกระทบจริงในรันไทม์ |
| :---: | :---: | :--- | :--- | :--- |
| 1 | `L37729, L38301, L39228` (5x) | `st.legislationV230.enacted` | `st.legislationV230.enactedLaws` | กฎหมายที่รัฐประกาศใช้ทั้งหมดถูกมองว่าว่าง (`[]`) รวมถึงเช็ค `NATIONALIZATION` ที่ `L39228` ไม่เคยติด |
| 2 | `L37744–37746` (3x) | `d.type` (`'EPIDEMIC'`, `'FLOOD'`, `'DROUGHT_FAMINE'`, `'STORM'`, `'WILDFIRE'`) | `d.typeId` (`disasterV240.active[i].typeId`) | `hasFamineOrFlood`, `hasEpidemic`, `hasClimateDis` เป็น `false` ตลอดกาล |
| 3 | `L37745` (2x) | `st.pandemicState.active` | ไม่มีฟิลด์นี้ใน `state` | เงื่อนไขโรคระบาดสำรองเป็น `false` เสมอ |
| 4 | `L37790` (1x) | `sr.food` (`state.strategicResources.food`) | `sr.foodGrain` | `foodRes` ค้างที่ค่า fallback `60` ตลอดกาลทุกประเทศ |
| 5 | `L37821` (1x) | `mr.overall` (`state.militaryReadiness.overall`) | `mr.overallScore` | `milReady` ค้างที่ค่า fallback `70` ตลอดกาลไม่ว่ากองทัพจะพร้อมหรือพัง |
| 6 | `L37852` (1x) | `mig.internallyDisplacedM` | `mig.displacedInternalM` | ผู้พลัดถิ่นในประเทศถูกนับเป็น `0` เสมอ |
| 7 | `L37862` (1x) | `st.livingStandard` | ไม่มีฟิลด์นี้ใน `state` | ตกกลับ `70` เสมอ ทำให้พจน์ `70 - 70 = 0` ไม่มีผลต่อความต้องการสาธารณสุข |
| 8 | `L37893` (1x) | `sr.cleanEnergy` | ไม่มีฟิลด์นี้ใน `strategicResources` | `cleanRes` ค้างที่ค่า fallback `45` เสมอ |
| 9 | `L37903` (1x) | `st.techBranches.cyber` | `st.nuclear.cyberPower` (`techBranches` ไม่มี key `cyber`) | `cyberLv` ค้างที่ `2` ตลอดกาลทุกประเทศ |
| 10 | `L38527` (1x) | `founder.cityId` | `founder.homeCityId` / `founder.currentCityId` | `founder.cityId` เป็น `undefined` เสมอ ทำให้สตาร์ทอัพที่ก่อตั้งใหม่ไม่เคยเลือกเมืองถิ่นฐานของผู้ก่อตั้ง แต่ถูกบังคับไป `stCities[0]` เสมอ |

- **สาเหตุรากเหง้า:** ระบบ V2.7.0 ถูกเขียนขึ้นโดยเดาชื่อฟิลด์ของระบบ V1.x–V2.5.0 ด้วยความจำแทนการอ้างอิง Schema จริง และใส่ค่า Fallback (`?? 60`, `?? 70`, `|| 0`, `|| 2`) ปิดทับไว้ ทำให้ไม่เกิด `TypeError` แต่ทำให้โมเดลคำนวณความต้องการ 16 มิติขาดการเชื่อมโยงกับสถานะจริงของโลก

---

### `R2W4-09-03` — UI-to-Engine Schema Drift 15+ ฟิลด์ใน `src/ui.js` พ่นคำว่า `"undefined"` ลงหน้าจอผู้เล่นจริงในแท็บการเงินโลก, รัฐ, ทรัพยากร, ใต้ดิน และสถาบันวิจัย
- **ระดับความรุนแรง:** P0
- **ไฟล์และบรรทัด:** `src/ui.js` (27 จุดอ้างอิงที่ยืนยันด้วย AST + Runtime Schema)

- **รายการหลักฐานที่พิสูจน์ว่า `ui.js` อ่านฟิลด์ที่ไม่มีอยู่จริงใน `engine.js`:**

| หมวด UI | บรรทัดใน `src/ui.js` | โค้ดที่อ่านฟิลด์ผิด | ฟิลด์จริงใน `engine.js` | ผลลัพธ์บนหน้าจอผู้เล่น |
| :--- | :---: | :--- | :--- | :--- |
| **ธนาคารกลาง & แผนที่** | `L750, L6187, L8421` (7x) | `cb.currencyStrengthIndex` | `cb.exchangeRateIndex` | หน้าการเงินโลก (`L8421`) แสดง **`undefined / 100`**; แผนที่ Overlay (`L750`) ค้างที่ `100` |
| **ทองคำสำรอง** | `L6189, L7370, L8424, L8494` (4x) | `cb.goldReservesTons` | `cb.goldTonnes` | แสดง **`undefinedt`** (`L8424, 8494`) และ **`undefined ตัน`** (`L7370`) |
| **พันธบัตร & หนี้สาธารณะ** | `L6191, L8432–8434, L8496` (5x) | `sd.bondYield10YPct`, `sd.domesticHeldB`, `sd.foreignHeldB` | `sd.bondYieldPct` (`domesticHeldB`/`foreignHeldB` ไม่มีใน Engine) | แสดง **`undefined%`**, **`$undefinedB`** ในหน้าการเงินโลก |
| **เตือนโจมตีค่าเงิน** | `L8411` (1x) | `cb.underSpeculativeAttack` | `cb.underSpeculativeAttackBy` | ป้ายสีแดง `⚠️ กำลังถูกโจมตีค่าเงิน!` ไม่เคยแสดง |
| **ความผันผวนตลาดโลก** | `L8372` (2x) | `gf.globalFinancialVolatility` | ไม่มีใน `globalFinancialSystem` | ค้างที่ **`18/100`** ตลอดกาล |
| **ประวัติสงครามค่าเงิน** | `L8451` (1x) | `linkifySimulationText(op.text)` | `op.summary` (`engine.js:13436, 13534`) | `op.text` เป็น `undefined` ทุกรายการใน `recentCurrencyOps` |
| **เครือข่ายใต้ดิน** | `L6067` (1x) | `st.underground.foreignFundingB` | `st.underground.secretFundingB` | แสดง **`ทุนต่างชาติ $undefinedB`** ในหน้ารัฐเผด็จการ |
| **สถาบันวิจัย** | `L7506` (2x) | `ri.prestige`, `ri.researchOutput` | `ri.outputRate` (ไม่มี `prestige` ใน `researchInstitutes`) | แสดง **`undefined/100`** และ **`+undefined/รอบ`** |
| **ทรัพยากร 12 ชนิด & แผนที่** | `L708–709, L6097, L6099, L6103, L6300` (6x) | `r.rareEarth`, `r.food`, `res12.industrialChemicals` | `rareEarths`, `foodGrain`, `chemicals` | แสดงค่า Hardcoded fallback (`50`, `70`, `65`) และแผนที่ทรัพยากรสีเพี้ยน |
| **ระดับเมือง** | `L6268` (1x) | `c.tierLabel` | `c.tier` (ไม่มี `tierLabel`) | ตกกลับ `'Tier ' + c.tier` เสมอ |

- **ข้อเสนอแนะในการแก้ไข:** แก้ชื่อฟิลด์ทั้ง 10 กลุ่มใน `src/ui.js` ให้ตรงกับ Runtime Schema ของ `src/engine.js` และเพิ่ม Automated UI Template Schema Test เพื่อตรวจจับ `${...}` ที่อ้างถึงฟิลด์ไม่มีอยู่จริง

---

### `R2W4-09-04` — Schema Drift ใน V2.6.0 Influence Web & Cross-System Links ทำลายสายใยความแค้นตระกูล→พรรค และก่อการร้าย→ขบวนการ
- **ระดับความรุนแรง:** P1
- **ไฟล์และบรรทัด:**
  - `src/engine.js:34170–34171` vs `src/engine.js:24822–24835, 26526` (`house.feuds`)
  - `src/engine.js:34308` vs `src/engine.js:28890–28905` (`undergroundV250.attacks`)
  - `src/engine.js:34895, 36089, 37328, 38204, 38229`

- **หลักฐานจาก AST Scan และ Source Verification:**
  1. **Blood Feud → Party Cohesion Break (`L34170–34171`):** V2.5.0 สร้างรายการความแค้นใน `houseA.feuds` ด้วยคีย์ `{ houseId: houseB.id, intensity, cause, sinceTick }` (`L24826`) แต่ V2.6.0 Influence Web (`L34170–34171`) ค้นหาด้วย `f.otherHouseId === h2.id` ซึ่งไม่มีอยู่จริงใน `engine.js` เลย → ความแค้นระหว่างตระกูลไม่เคยลด `p.cohesion` ของพรรคการเมือง
  2. **Terror Attack → Separatist Movement Party Wing Break (`L34308`):** V2.5.0 สร้าง `atk` ใน `world.undergroundV250.attacks` ด้วย `perpetratorType` และ `perpetratorName` (`L28899–28900`) โดยไม่มีฟิลด์ `perpetratorMovementId` แต่ V2.6.0 (`L34308`) อ่าน `atk.perpetratorMovementId` → `mov` เป็น `undefined` เสมอ ไม่สามารถเชื่อมโยงผู้ก่อเหตุไปยังปีกการเมืองของขบวนการนั้นโดยตรงได้
  3. **ฟิลด์ผีอื่นๆ ใน V2.6.0–V2.7.0 ที่ไม่เคยถูกเขียนเลยทั่วทั้ง `engine.js`:**
     - `m.isRoyal` (`L34895`, 1x)
     - `res.defector` (`L36089`, 2x — `startDefectionV240` คืน `hostId` ไม่ใช่ `defector.toStateId`)
     - `refs.defectorId` (`L37328`, 2x — ใน Actor Role Map V2.7.0)
     - `p.opportunism` (`L38204`, 1x — ตกกลับ `p.ambition`)
     - `npc._isDefectorV240` (`L38229`, 1x)

---

### `R2W4-09-05` — Schema Drift ใน V2.2.0 Deep Chronicle Reports และระบบ V2.0.0–V2.5.0 พ่น `"undefined"` ลงข่าวพงศาวดารและทำให้เงื่อนไขนิวเคลียร์/พันธมิตรบอด
- **ระดับความรุนแรง:** P1
- **ไฟล์และบรรทัด:**
  - `src/engine.js:15476, 15491, 15495, 15991, 16071, 16074, 16092, 16431` (V2.2.0 Deep Chronicle Reports)
  - `src/engine.js:13957–13958, 13974` และ `src/ui.js:8032–8033` (`war.attackerCoalitionCommand` / `war.defenderCoalitionCommand`)
  - `src/engine.js:21141` (`state.nuclear.programStage`), `10468` (`c.ownerNpcId`), `11571` (`u.equipmentCount`), `23257` (`c.importerId`/`c.exporterId`), `24199` (`rel.targetNpcId`), `25455, 29366` (`kinV250.branchId`), `27123, 27126` (`mov.avgResentment`/`mov.avgAutonomyDemand`), `28143` (`ref.movementStrength`)

- **รายละเอียดผลกระทบที่ยืนยันแล้ว:**
  1. **ข่าวพงศาวดารพ่น `"undefined"`:** บรรทัด `L15476` เขียน `ทองคำสำรอง ${cb.goldReservesTons} ตัน` (จริงคือ `goldTonnes`) และ `L15991` เขียน `Bond Yield ${debt.bondYield10YPct}%` (จริงคือ `bondYieldPct`) ทำให้ข้อความข่าวจริงใน Chronicle มีคำว่า `undefined ตัน` และ `undefined%`
  2. **สภาท้องถิ่นและระบอบปกครองในข่าว:** `L15491, 15495, 16092, 16431` อ่าน `par.rulingCoalitionSeats` (จริงคือ `coalitionSeats`), `rp.policyFocusLabel`, `rp.localApprovalPct` และ `L16071` อ่าน `stA.regimeType || 'Mixed'` (จริงคือ `regimeCategory` / `governmentType`) ทำให้ข่าวทุกประเทศระบุระบอบเป็น `'Mixed'` และสภาเมืองเป็น `undefined:20` หรือค่าคงที่ `30:20`
  3. **Nuclear Program Blindness (`L21141`):** `state.nuclear.programStage >= 2` อ่านฟิลด์ที่ไม่มีอยู่จริง (ฟิลด์จริงคือ `state.nuclear.programProgress`) ทำให้รัฐที่กำลังพัฒนาอาวุธนิวเคลียร์แต่ยังไม่มีหัวรบถูกประเมินว่าไม่มีศักยภาพนิวเคลียร์
  4. **Coalition Command Read-Only Ghost (`L13957–13958, 13974`):** ฟังก์ชันอ่าน `war.attackerCoalitionCommand` / `war.defenderCoalitionCommand` ซึ่งไม่เคยถูกกำหนดค่าลงบนวัตถุ `war` (ข้อมูลจริงอยู่ใน `world.theaterCommands['THEATER_' + w.id + '_ATTACKER']`)

---

### `R2W4-09-06` — Silent `try { ... } catch (e) {}` 100% ใน `src/engine.js` (5/5 จุด) และ `localStorage` Save ใน `src/ui.js` กลืน Runtime Crash แบบไร้ร่องรอย
- **ระดับความรุนแรง:** P1
- **ไฟล์และบรรทัด:**
  - `src/engine.js`: `L1619–1621`, `L7881`, `L15306`, `L40690`, `L40707–40720` (5/5 = 100% `EMPTY_CATCH`)
  - `src/ui.js`: `L806`, `L1608`, `L12409–12411` (`EMPTY_CATCH`), และ `L571–590`, `L12423–12433` (`NO_LOG_CATCH`)

- **หลักฐานจาก AST Scanner (`scan_1_catch_and_shadow.js`):**
  ```text
  src/engine.js — CATCH SUMMARY: { EMPTY_CATCH: 5 } TOTAL: 5
  - L1619-L1621 in addChronicle: catch (err) {} swallowing enrichChronicleEventV220(world, entry)
  - L7881       in executeTacticalBattle: catch (e) {} swallowing postBattleEffects(world, war, b)
  - L15306      in enrichChronicleEventV220: catch (e) {} swallowing ensureWarCampaignsAndBattles(world, activeWar)
  - L40690      in IIFE top-level: catch (e) {} swallowing require('v8')
  - L40707-40720 in createInitialWorld: catch (e) {} swallowing _seedSnapshotCacheV270 clone/cache

  src/ui.js — CATCH SUMMARY: { EMPTY_CATCH: 3, NO_LOG_CATCH: 2 } TOTAL: 5
  - L12409-L12411 in btnSaveWorldJson: catch (err) {} swallowing localStorage.setItem('WORLD2026_V1_17_17_SAVE', json)
  ```

- **ผลกระทบ:**
  1. ใน `src/engine.js`: หาก `postBattleEffects` หรือ `enrichChronicleEventV220` พังกลางทางด้วย `TypeError` เอนจินจะกลืน error เงียบสนิท ทำให้ผลลัพธ์หลังการรบ (การยึดเมือง, ความสูญเสีย, ขวัญกำลังใจ) หายไปโดยไม่มีแม้แต่ `console.warn` และ QA Test Suite ก็ตรวจไม่เจอ
  2. ใน `src/ui.js:12409–12419`: ไฟล์ Save ของโลกหลังเดินไปหลายปีมีขนาดหลาย MB ซึ่งมักเกินโควต้า 5 MB ของ `localStorage` เมื่อเกิด `QuotaExceededError` โค้ดกลืน error แล้วโชว์ Toast `💾 บันทึกไฟล์ Save (...) เรียบร้อยแล้ว` ทำให้ผู้เล่นเข้าใจผิดว่า Browser Slot บันทึกสำเร็จแล้ว

---

### `R2W4-09-07` — Export Surface Bloat บน `Engine`: 262 จาก 559 Exports (46.9%) ไม่ถูกใช้ภายนอก, 9 Exported Constants เป็น Dead Code 100%, และ 70 UI-Only Exports ไร้ Direct Test
- **ระดับความรุนแรง:** P1
- **ไฟล์และบรรทัด:** `src/engine.js:41001–41563` (`_exportedEngineObjV250`), `src/ui.js`, `tests/test_and_benchmark.js`

- **หลักฐานจาก AST + Runtime Export Cross-Reference (`scan_3_dead_exports_and_ui.js`):**
  - จำนวน `Engine` Exports ทั้งหมด: **559 keys** (AST = 559, Runtime = 559)
  - ถูกอ้างอิงใน `src/ui.js`: **111 keys** | ถูกอ้างอิงใน `tests/test_and_benchmark.js`: **227 keys**
  - **ไม่เคยถูกอ้างอิงทั้งใน `ui.js` และ `tests`: 262 keys (170 ฟังก์ชัน + 92 ค่าคงที่/ตาราง)**
  - **9 Exported Constants ที่เป็น Dead Code 100% (0 internal refs, 0 UI refs, 0 test refs — เพิ่มเติมจากรายการฟังก์ชันใน W4-09-09):**
    1. `REFERENDUM_TYPE_LABELS_TH_V250` (`L41189`)
    2. `DISASTER_PHASE_DURATIONS_V240` (`L41231`)
    3. `ISO_TO_STATE_V210` (`L41352`)
    4. `RELATIONSHIP_TYPES_V200` (`L41391`)
    5. `POLITICAL_CRISIS_TYPES_V200` (`L41392`)
    6. `DIPLOMATIC_LEVELS_V200` (`L41394`)
    7. `DIPLOMATIC_ACTIONS_V200` (`L41395`)
    8. `BASELINE_VERSION` (`L41536`)
    9. `ALLIANCE_TYPES` (`L41543`)
  - **70 Engine Exports ที่ถูกใช้ใน `src/ui.js` เท่านั้นแต่มี 0 Direct Test Coverage:** รวมถึงฟังก์ชันสรุปข้อมูลสำคัญที่ผู้เล่นเห็นโดยตรง เช่น `getInfluenceSummaryV260`, `getLineOfSuccessionV250`, `getKinOfV250`, `getDisasterSummaryV240`, `getRefugeeSummaryV230`, `getLegislationGlobalSummaryV230`, `getTopNeedsV270`, `mapSectorToNeedIdV270`, `getDevDiagnostics`, `createCustomCity`, `promoteNPC`, `generateHumanThoughtText`, `getEntityBreadcrumbs`, `toggleTrackEntityUri`, `getTrackedChronicleEvents`, `calculateStateThreatPerceptionsV210`, `evaluateStateAllianceCalculusV210`

---

### `R2W4-09-08` — แผนที่จุดบอดเชิง Invariant ของ `tests/test_and_benchmark.js`: 9 Invariants หลักของเอนจินและ UI ที่ไม่เคยถูกทดสอบเลย
- **ระดับความรุนแรง:** P1
- **ไฟล์และบรรทัด:** `tests/test_and_benchmark.js:1–4265` (330 `ok()` call sites)

- **หลักฐานจาก Invariant Coverage Matrix (`scan_4_qa_invariants_blindspots.js`):**

| Invariant / ระบบหลักที่ควรทดสอบ | จำนวน Mentions ใน `test_and_benchmark.js` | ช่องโหว่ที่ปล่อยให้บั๊กหลุดรอด |
| :--- | :---: | :--- |
| **1. Schema Contract (Engine↔Engine & UI↔Engine)** | **0** | ไม่มีการตรวจว่าฟิลด์ที่อ่านข้ามเวอร์ชันหรือใน `ui.js` มีอยู่จริงใน Runtime Object — เป็นต้นเหตุโดยตรงของ `R2W4-09-02`..`05` |
| **2. Nuclear / Warheads / DEFCON / Program Progress** | **0** | ไม่มีการตรวจขอบเขต `warheads`, `defcon`, `programProgress` หรือการยิง/พัฒนาอาวุธนิวเคลียร์ |
| **3. Watchlist / Entity Tracking (`trackedEntities`)** | **0** | ไม่เคยทดสอบ `toggleTrackEntityUri`, `isEntityTracked`, `getTrackedChronicleEvents` |
| **4. Arms Contracts & Research Institutes** | **0** | `armsContracts` และ `researchInstitutes` ไม่ถูกอ้างอิงเลยแม้แต่ครั้งเดียวในชุดทดสอบ |
| **5. Global Finance Reserve Shares Conservation** | **0** | ไม่มีการตรวจว่าผลรวม `globalFinancialSystem.reserveCurrencyShares` คงอยู่ที่ ~100% หลังเดินเกมระยะยาว |
| **6. Cross-Table Referential Integrity (Orphaned IDs)** | **1** | ไม่มีการสแกนหลังเดินเกม 180–365 วันว่า `city.stateId`, `npc.homeCityId`, `npc.partyId`, `company.founderId`/`ceoId` ยังอ้างอิงถึง Entity ที่มีอยู่จริง |
| **7. Chokepoints / Convoys / Logistics & Truce Symmetry** | **1** | ทดสอบแบบผิวเผิน ไม่ตรวจการปิดช่องแคบ ขบวนเรือ หรือความสมมาตรของ `truceUntil` |
| **8. Pure Observer Edit Cascade (`applyPlayerEditCascade`)** | **1** | ไม่มีการทดสอบการแก้ไขค่าทุกประเภทใน Edit Center เพื่อยืนยันว่าไม่สร้าง `NaN` และไม่ถูก `stepDay` เขียนทับทันที |
| **9. Monkey-Patch Contract & Real Legacy Save JSON** | **0** | `migrateWorld` ในเทสต์ทุกจุด (`L255, 384, 630, 978, 1525, 2496, 3369, 3974`) ใช้โลก `v2.7.1` มาลบคีย์บางตัวแทน Fixture Save จริงจาก v1.x/v2.0 และไม่ตรวจความเข้ากันได้ของฟังก์ชันที่ถูก Monkey-Patch |

---

### `R2W4-09-09` — Dead UI State Graveyard (32 ฟิลด์ใน `uiState`), `uiState.partiesWebEntityType` ไม่เคยถูกกำหนดค่า, Dead Constant `GAME_TO_DISP_UNIT` และ Dead Layer `L.alliances_lines`
- **ระดับความรุนแรง:** P2
- **ไฟล์และบรรทัด:**
  - `src/ui.js:413` (`const GAME_TO_DISP_UNIT` — 0 references หลังประกาศ)
  - `src/ui.js:1071` (`if (L.alliances_lines)` — `alliances_lines` ไม่เคยถูกสร้างหรือตั้งค่าเป็น `true` ใน `ui.js` หรือ `engine.js` ทำให้เลเยอร์เส้นพันธมิตรบนแผนที่เป็น Dead Branch)
  - `src/ui.js:11915` (`const focusType = uiState.partiesWebEntityType || 'party';` — ไม่เคยถูกประกาศหรือเขียนค่า ทำให้ค้างอยู่ที่ `'party'` เสมอ)
  - `src/ui.js` — **32 ฟิลด์ใน `uiState`** ที่ถูกประกาศ/เขียนค่าแต่ไม่เคยถูกอ่านอีกเลย (เศษซากจากปุ่มสั่งการก่อนปรับเป็น Pure Observer ใน v2.7.1 และระบบ Pan/Zoom เก่า):
    - *เขียน/ประกาศครั้งเดียวไม่เคยอ่าน (22 ฟิลด์):* `toastMessage`, `summitStateB`, `summitType`, `twImposerId`, `twTargetId`, `twLevel`, `migrationShowAllStates`, `legislationTargetRegime`, `shadowDisStateId`, `shadowDisTypeId`, `shadowDisSeverity`, `shadowScandalStateId`, `shadowScandalTypeId`, `shadowDefectHostId`, `shadowDefectMotive`, `shadowPlotSponsorId`, `shadowPlotKind`, `kinRefStateId`, `kinRefTypeId`, `kinMovStateId`, `kinTerrorStateId`, `kinTerrorKindId`
    - *ประกาศใน Object เริ่มต้นแล้ว 0 references (10 ฟิลด์):* `stateHubSort`, `mapZoom`, `mapPanX`, `mapPanY`, `isDraggingMap`, `dragStartX`, `dragStartY`, `selectedIntelOpType`, `selectedMilIntelType`, `selectedDipAction20`, `selectedForeignPolAction`
  - `data-deep-report-root`: ถูก Emit ใน DOM Template แต่ไม่เคยถูก Query ใน `src/ui.js`

---

### `R2W4-09-10` — Stale Version Identifiers ใน `localStorage` Save Key, ชื่อไฟล์ดาวน์โหลด Save และหัวข้อหน้าต่าง UI
- **ระดับความรุนแรง:** P2
- **ไฟล์และบรรทัด:**
  - `src/ui.js:12410, 12424`: `localStorage.setItem('WORLD2026_V1_17_17_SAVE', json)` / `getItem('WORLD2026_V1_17_17_SAVE')`
  - `src/ui.js:12416`: ``a.download = `World2026_v1_18_0_Save_${world.dateString}.json`;``
  - `src/ui.js:2, 3524, 10362, 10991, 12147`: ป้ายเวอร์ชันใน Header/UI แสดง `v1.18.0`, `v2.0.0`, `v2.4.0`, `v2.5.0`, `v2.6.0` ปะปนกันแทนที่จะดึงจาก `Engine.VERSION` (`2.7.1`)

- **ผลกระทบ:** ผู้เล่นที่ดาวน์โหลดไฟล์ Save ใน v2.7.1 จะได้ชื่อไฟล์ `World2026_v1_18_0_Save_...json` ซึ่งสร้างความสับสนในการจัดการไฟล์ Save และหากมีการแยก Schema ในอนาคต Key `WORLD2026_V1_17_17_SAVE` จะชนกับ Save เก่าโดยตรง

---

### `R2W4-09-11` — Monkey-Patch `setDiplomaticStatus` ที่ `engine.js:6000–6008` ไม่ส่งคืนค่าจาก `_origSetDiplomaticStatusV140`
- **ระดับความรุนแรง:** P2
- **ไฟล์และบรรทัด:** `src/engine.js:5999–6008`

- **หลักฐานจาก AST Monkey-Patch Scanner (`scan_1_catch_and_shadow.js`):**
  ```js
  const _origSetDiplomaticStatusV140 = setDiplomaticStatus;
  setDiplomaticStatus = function (world, stateAId, stateBId, newStatus) {
    _origSetDiplomaticStatusV140(world, stateAId, stateBId, newStatus); // <-- ไม่เก็บและไม่ return ค่า!
    if (newStatus === 'War') { ... }
  };
  ```

- **ผลกระทบ:** ต่างจาก Monkey-Patch อื่นๆ อีก 112 จุดใน `src/engine.js` ที่ส่งคืนค่าของ `_orig` หรือผลลัพธ์กลับไป หากฟังก์ชันต้นฉบับหรือ Wrapper ชั้นก่อนหน้าคืนสถานะผลลัพธ์ (`res`) จะถูกกลืนหายเป็น `undefined` ทันที ควรเก็บ `const _res = _origSetDiplomaticStatusV140(...);` แล้ว `return _res;`

---

## สรุปลำดับความสำคัญในการแก้ไข (Remediation Priority Roadmap)

1. **เร่งด่วนสูงสุด (P0 — แก้ก่อนปล่อยแพตช์):**
   - แก้ `generateSpecialChronicleReportV220` (`engine.js:40619–40633`) ให้รับได้ทั้ง `null`, `targetUri` string, `opts` object, ส่งต่อ `rngInstance`, และคืน `{ ok: true, entry, deepReport }` (`R2W4-09-01`)
   - แก้ Schema Drift ทั้ง 10 ฟิลด์ใน V2.7.0 `computeStateNeedsV270` และ `foundCompanyV270` (`R2W4-09-02`)
   - แก้ Schema Drift 15+ ฟิลด์ใน `src/ui.js` เพื่อกำจัด `"undefined"` ออกจากหน้าจอการเงินโลก, เครือข่ายใต้ดิน, ทรัพยากร และสถาบันวิจัย (`R2W4-09-03`)
2. **สำคัญสูง (P1 — ฟื้นฟูความสมบูรณ์ของ Simulation & QA):**
   - แก้ `f.otherHouseId` → `f.houseId` และเชื่อม `atk.perpetratorMovementId` ใน V2.6.0 Influence Web (`R2W4-09-04`)
   - แก้ Schema Drift ใน V2.2.0 Deep Chronicle Reports และ `state.nuclear.programProgress` (`R2W4-09-05`)
   - เปลี่ยน Silent `EMPTY_CATCH` ใน `engine.js` และ `ui.js` ให้มีการแจ้งเตือน/Log และแจ้ง Toast เตือนเมื่อ `localStorage` เต็ม (`R2W4-09-06`)
   - เพิ่ม Automated Schema Contract Test, Legacy Save Fixture Test และครอบคลุม 9 Invariants ที่ขาดหายไปใน `tests/test_and_benchmark.js` (`R2W4-09-07`, `R2W4-09-08`)
3. **ความสะอาดของโค้ด (P2):**
   - เก็บกวาด 9 Dead Exported Constants, 32 Dead `uiState` fields, `GAME_TO_DISP_UNIT`, `L.alliances_lines`, ปรับ Version Tag/Save Filename ให้ใช้ `Engine.VERSION`, และเพิ่ม `return` ใน Wrapper `setDiplomaticStatus` (`R2W4-09-09`, `R2W4-09-10`, `R2W4-09-11`)
