# รายงานการตรวจสอบ (Audit Report) — W4-09: จุดบอดของชุดทดสอบ QA, Dead Code และ Shadowed Functions (World 2026 v2.7.1)

**ผู้ตรวจสอบ:** Auditor W4-09 (Read-Only Audit)  
**เป้าหมายการตรวจ:** `/working_dir/c_e0709140ac013b10/world2026_dev/` (World 2026 `v2.7.1`)  
**ไฟล์ที่วิเคราะห์:** `tests/test_and_benchmark.js` (4,266 บรรทัด), `src/engine.js` (41,565 บรรทัด), `src/ui.js` (12,446 บรรทัด), `src/geo_data.js`, `index.html` (54,604 บรรทัด), `QA_REPORT.md`

---

## บทสรุปผู้บริหาร (Executive Summary)

จากการวิเคราะห์เชิงโครงสร้างด้วย AST (`acorn`) และการตรวจข้ามไฟล์ (Cross-reference & Reachability BFS) พบสาเหตุหลักที่ `tests/test_and_benchmark.js` รายงานผล **466 / 466 PASS (100%)** แต่ระบบจริงยังมีบั๊กระดับ P0/P1 ซ่อนอยู่จำนวนมาก ดังนี้:

1. **ความครอบคลุมเทสต์ลวงตา (False Green):**
   - สายใยเชื่อมโยงระบบ V2.7.0 ทั้งหมด **12 สาย (`WEB_LINKS_V270`)** ไม่เคยถูกเรียกจาก `stepDay()` เลยใน Production (Dead Code 100%) แต่ชุดทดสอบเรียก `Engine[lnk.functionName]` โดยตรงจึงผ่าน 12/12
   - **10-Year Soak (3,650 วัน)** ข้ามการเรียก `Engine.stepDay()` ในวันที่ 1200–2930 (Seed 0) และวันที่ 600–2930 (Seed 1) หรือ **67%–84% ของระยะเวลา Soak** โดยเรียกเพียง 6 ฟังก์ชันของ V2.5.0 แทน
   - **Benchmark V2.4.0 และ V2.5.0** คำนวณจากค่าคงที่ที่ Hardcode ไว้ (`v240BaselineMsPerDay - v230BaselineMsPerDay`) ทำให้ผ่านตลอดกาลไม่ว่าเอนจินจริงจะช้าลงเพียงใด
   - **Save/Load Round-Trip** ทดสอบเฉพาะโลก Day 0 และตรวจแค่จำนวน `states` / `cities` / `armies` ไม่เคยเดิน `stepDay` หลังโหลด
   - **UI (`src/ui.js` 150 ฟังก์ชัน)** และ **Map (`renderTacticalMap`)** มีความครอบคลุมเชิงรันไทม์ **0%** (ใช้เพียง Static `includes()` เช็คชื่อปุ่ม)
2. **Dead Code & Export Anomalies (จากการทำ BFS Reachability):**
   - ใน `src/engine.js` (486 ฟังก์ชันระดับ Scope): พบ **24 ฟังก์ชัน** ที่เข้าไม่ถึงใน Production (ประกอบด้วย 13 ฟังก์ชันของ `WEB_LINKS_V270` + 11 ฟังก์ชันที่ไม่ได้ใช้หรือถูกเรียกเฉพาะในเทสต์) และพบ Duplicate Export Key (`promoteNPC`) + Alias (`launchSatelliteConstellation`) ใน `_exportedEngineObjV250` (559 keys)
   - ใน `src/ui.js` (150 ฟังก์ชันระดับ Scope): พบ **1 ฟังก์ชัน** Dead Code ขนาดใหญ่ (`renderWatchlistWhoDidWhatV270`, 58 บรรทัด) และ DOM ID ที่ค้างอยู่ใน Event Listener แต่ไม่มีใน HTML (`#btnToggleAiTop`)
3. **Shadowed Functions & Monkey-Patching:**
   - จากการตรวจ AST ไม่พบ `function foo()` ซ้ำซ้อนภายใน Scope เดียวกันของ `engine.js` หรือ `ui.js` (พบเพียง `hashStr` ที่ชื่อเหมือนกันแต่แยกอยู่คนละ IIFE จึงไม่ทับกันใน Global) และ `index.html` ตรงกับ `src/` ทั้ง 3 บล็อก (`engine.js`, `geo_data.js`, `ui.js`)
   - อย่างไรก็ตาม `src/engine.js` มีการใช้รูปแบบ **Monkey-Patching (`fn = function(...)`) ซ้อนทับกันถึง 51 ฟังก์ชัน** (สูงสุด 15 ชั้นใน `createInitialWorld` และ `stepDay`, 9 ชั้นใน `migrateWorld`) ซึ่งเสี่ยงต่อการลำดับผิดพลาดหรือเผลอตัด `_orig` ทิ้ง

| ระดับความรุนแรง | จำนวนข้อค้นพบ | รหัสข้อค้นพบ |
| :--- | :---: | :--- |
| **P0 (วิกฤต)** | 4 | `W4-09-01`, `W4-09-02`, `W4-09-03`, `W4-09-04` |
| **P1 (สูง)** | 4 | `W4-09-05`, `W4-09-06`, `W4-09-07`, `W4-09-08` |
| **P2 (ปานกลาง)** | 3 | `W4-09-09`, `W4-09-10`, `W4-09-11` |
| **P3 (ต่ำ)** | 1 | `W4-09-12` |

---

## รายละเอียดข้อค้นพบ (Verified Findings)

### `W4-09-01` — สายใยเชื่อมโยงระบบ V2.7.0 (`WEB_LINKS_V270`) ทั้ง 12 สาย เป็น Dead Code 100% ใน Production แต่ Test Suite เรียกตรงจนผ่าน 12/12
**ระดับความรุนแรง:** P0  
**ไฟล์และบรรทัด:**
- `src/engine.js:40247–40522` (`WEB_LINKS_V270`, `incLinkFireV270`, และ `applyLink*V270` ทั้ง 12 ฟังก์ชัน)
- `tests/test_and_benchmark.js:3602–3615` (`[V2.7.0 #9a]` และ `[V2.7.0 #9-Link1..12]`)
- `src/ui.js:11944–11955`

**รายชื่อฟังก์ชัน 13 ตัวที่เข้าไม่ถึงใน Production (จากการทำ Call-Graph BFS):**
1. `incLinkFireV270` (`L40262–40267`)
2. `applyLinkNeedsFounderOpportunityV270` (`L40270–40277`)
3. `applyLinkNeedsCareerWeightsV270` (`L40280–40302`)
4. `applyLinkCompanyUnmetCoverageV270` (`L40305–40315`)
5. `applyLinkFounderPartyDonationV270` (`L40318–40342`)
6. `applyLinkLawPolicyTailwindV270` (`L40345–40366`)
7. `applyLinkScandalFounderConflictV270` (`L40369–40387`)
8. `applyLinkSanctionWarDisasterNeedsV270` (`L40390–40409`)
9. `applyLinkCentralBankStartupDampingV270` (`L40412–40426` — ถูกเรียกในเทสต์แต่ไม่ถูกเรียกใน `stepDay`)
10. `applyLinkPoliticsPathPartyCandidacyV270` (`L40429–40443`)
11. `applyLinkMilitaryPathBackerPoolV270` (`L40446–40464`)
12. `applyLinkDynastyYouthShareInheritanceV270` (`L40467–40493`)
13. `applyLinkRivalExecutivePoachingV270` (`L40496–40522`)

**สาเหตุรากเหง้า (Root Cause):**
ไม่มีฟังก์ชันใดใน `stepDay` หรือรอบรายสัปดาห์/รายเดือน/รายปีของ `src/engine.js` ที่เรียก `applyLink*V270` หรือวนลูป `WEB_LINKS_V270` เลยแม้แต่ครั้งเดียว ต่างจาก `WEB_LINKS_V260` ที่ถูกเรียกผ่าน `runInfluenceWebRefreshCycleV260` นอกจากนี้ `applyLinkScandalFounderConflictV270` (`L40384`) ยังใส่ `if (count === 0) count = 1;` เพื่อปั่นตัวนับ `linkFires` ให้เพิ่มขึ้นเสมอแม้ไม่มีผลกระทบจริง ขณะที่ `tests/test_and_benchmark.js:3607–3615` วนลูปเรียก `Engine[lnk.functionName](w1)` โดยตรง ทำให้เทสต์ผ่านทั้ง 12 ข้อโดยที่ระบบจริงไม่เคยทำงานเลยแม้แต่วันเดียว และ `src/ui.js:11944` ก็แสดงผลเฉพาะ `WEB_LINKS_V260`

**ข้อเสนอแนะในการแก้ไข (Fix Recommendation):**
1. สร้างรอบประมวลผลใน `stepDay` (เช่น รายสัปดาห์/รายเดือน) เพื่อเรียก `applyLink*V270` ทั้ง 12 สายจริง และลบ `if (count === 0) count = 1;` ออก
2. แก้เทสต์ `[V2.7.0 #9]` ให้รัน `Engine.stepDay()` 180–360 วันแล้วตรวจว่า `world.entrepreneurV270.linkFires[lnk.id] > 0` เกิดขึ้นเองตามธรรมชาติโดยห้ามเรียก `Engine[lnk.functionName]` ตรง

---

### `W4-09-02` — "10-Year Soak (3,650 วัน)" และ "1,095-Day Determinism" ข้าม `Engine.stepDay()` ไป 67%–84% ของจำนวนวัน
**ระดับความรุนแรง:** P0  
**ไฟล์และบรรทัด:**
- `tests/test_and_benchmark.js:3989–4016` (10-Year Soak)
- `tests/test_and_benchmark.js:4100–4120` (1,095-Day Determinism)
- `tests/test_and_benchmark.js:4043–4077` (Soak Invariant Checks)

**สาเหตุรากเหง้า (Root Cause):**
1. ใน `[11] FULL BENCHMARK SUITE & 10-YEAR SOAK` (`L3989`, `L3998–4016`), `fullStepLimit` ถูกจำกัดไว้ที่ `1200` วัน (สำหรับ Seed 0) และ `600` วัน (สำหรับ Seed 1) หลังจากนั้นในวันที่ 1200–2930 / 600–2930 **เทสต์หยุดเรียก `Engine.stepDay(wSoak)`** แล้วไปเพิ่ม `wSoak.tick++` พร้อมเรียกเพียง 6 ฟังก์ชันของ V2.5.0 (`runAnnualKinCycleV250`, `stepSuccessionCrisesV250`, `runReferendumCycleV250`, `runTerrorCycleV250`, `runMovementCycleV250`, `runMonthlyFeudCycleV250`, `runMonthlySecurityPostureCycleV250`) เท่านั้น
2. ส่งผลให้ระบบเศรษฐกิจ การคลัง หนี้สาธารณะ สงคราม การทูต พรรคการเมือง การเลือกตั้ง V2.6.0 และ V2.7.0/V2.7.1 **ไม่ถูกรันเลยในช่วงปีที่ 2–10** ของ Soak
3. เช่นเดียวกัน ในการทดสอบ Determinism 1,095 วัน (`L4102–4120`) มีการเรียก `stepDay` เพียง **180 วันแรก** แล้วข้าม 915 วันที่เหลือด้วยการเรียก 6 ฟังก์ชัน V2.5.0
4. การตรวจความสมบูรณ์ท้าย Soak (`L4067–4077`) ตรวจแค่ `NaN` ในฟิลด์พื้นฐานไม่กี่ตัว และขนาด Array Cap โดย **ไม่ตรวจ** `Infinity`, ค่าติดลบผิดปกติของประชากร/GDP, การสูญพันธุ์ของ NPC, ความสอดคล้องของอ้างอิงข้ามตาราง (Orphaned IDs) หรือการล่มสลายของรัฐทั้งหมด

**ข้อเสนอแนะในการแก้ไข (Fix Recommendation):**
1. รัน `Engine.stepDay(wSoak)` เต็มจำนวนวัน (อย่างน้อย 1,825–3,650 วัน) โดยไม่ลัดวงจรข้ามระบบหลัก
2. เพิ่มการตรวจ Invariants ท้าย Soak: ตรวจ `Number.isFinite` ทุกตัวเลขเศรษฐกิจ/ประชากร, ตรวจว่าไม่เกิด Orphaned `cityId`/`npcId`/`partyId`/`companyId`, ตรวจว่าจำนวนรัฐอธิปไตยและ NPC ยังสมดุล

---

### `W4-09-03` — Save/Load Round-Trip Test ตรวจแค่โลก Day 0 และไม่เคยทดสอบ `stepDay` หลังโหลด
**ระดับความรุนแรง:** P0  
**ไฟล์และบรรทัด:**
- `tests/test_and_benchmark.js:255–256`
- `tests/test_and_benchmark.js:382–386`
- `src/engine.js:2912–2960` (`serializeWorldForSave`)

**สาเหตุรากเหง้า (Root Cause):**
การทดสอบ `serializeWorldForSave` ใน `tests/test_and_benchmark.js` มีเพียง 2 จุดและทั้งคู่ทำบนโลก Day 0 ที่ยังไม่สะสมประวัติ:
1. `L255–256`: ทดสอบบน `fresh()` แล้วตรวจแค่ `researchPoints !== undefined && migrated.exileGovernments`
2. `L383–385`: ตรวจเพียง `states.length === 60`, `cities.length`, `armies.length === 120` (แถมข้อความเทสต์เขียน `474 เมือง` ไม่ตรงกับ `336 เมือง` ในบรรทัด `391`)
3. **จุดบอดสำคัญ:**
   - ไม่เคยทดสอบ Save/Load หลังจากเดินเกมไปแล้ว 365+ วัน (ที่มีสงคราม พรรคการเมือง บริษัท เยาวชน ตระกูล ขบวนการ และพงศาวดารสะสม)
   - ไม่เคยทดสอบผลกระทบของการที่ `serializeWorldForSave` ลบ `dynasties`, `navies`, `airForces`, `armies`, `militaryUnits`, `ships` (`L2933–2938`) และหั่น `chronicle` จาก 480 เหลือ 100 (`L2942–2944`), `intelligenceOps` เหลือ 40 (`L2957`), `storyHighlights` เหลือ 40 (`L2960`)
   - ไม่เคยรัน `Engine.stepDay(reloaded, 100)` หลัง `JSON.parse` + `migrateWorld` เพื่อเทียบว่าผลลัพธ์ตรงกับโลกที่ไม่เคยเซฟ/โหลดหรือไม่

**ข้อเสนอแนะในการแก้ไข (Fix Recommendation):**
เพิ่มชุดทดสอบ Save/Load Round-Trip ที่เดิน `stepDay(w, 365)` -> `serializeWorldForSave(w)` -> `JSON.parse` -> `migrateWorld` -> `stepDay(reloaded, 90)` แล้วตรวจความครบถ้วนของ State ทุกเวอร์ชัน (`partyV260`, `kinV250`, `undergroundV250`, `entrepreneurV270`, `youthV270`, `companies`, `wars`) และความเสถียรหลังโหลด

---

### `W4-09-04` — Blind Spot ระดับ 0% ในระบบ UI (`src/ui.js`) และ Map Rendering (`src/geo_data.js` / `renderTacticalMap`)
**ระดับความรุนแรง:** P0  
**ไฟล์และบรรทัด:**
- `src/ui.js:1–12446` (150 ฟังก์ชันระดับ Scope — **0 ฟังก์ชันถูกรันในเทสต์**)
- `tests/test_and_benchmark.js:387–393` (Geo check)
- `tests/test_and_benchmark.js:4189–4207` (Static string check)

**สาเหตุรากเหง้า (Root Cause):**
1. `tests/test_and_benchmark.js` ทำงานแบบ Node.js headless โดยไม่โหลด `src/ui.js` ด้วย `jsdom` หรือ Browser เลย การตรวจสอบ UI ใน v2.7.1 (`L4189–4207`) ใช้เพียง `uiCode.includes(...)` แบบ Static Text Matching ซึ่งไม่สามารถตรวจจับ Runtime `TypeError`, `null` DOM reference, XSS/HTML broken tags, หรือ Event Listener ที่ผูกผิดได้
2. การตรวจสอบแผนที่ (`L387–393`) ตรวจเพียง `Array.isArray(W26_GEO.cityGeo[c.id]) && length === 2` ของเมืองและฐานทัพเริ่มต้น แต่ไม่ตรวจพิกัดของเมืองที่เกิดใหม่จากการแยกดินแดน/กบฏ (`triggerNPCFoundNewState`, `executeClusterIndependenceV250`), ไม่ตรวจช่วง Lat/Lng (`[-90, 90]`, `[-180, 180]`), ไม่ตรวจ `NaN`, และไม่เคยทดสอบ `renderTacticalMap()` เลย

**ข้อเสนอแนะในการแก้ไข (Fix Recommendation):**
เพิ่ม Smoke Test ด้วย `jsdom` (หรือ Playwright/Puppeteer) เพื่อจำลองการ Render แท็บหลักทั้งหมด (`renderAll`, `renderTacticalMap`, `renderEditCenter`, `renderObserverHub` ฯลฯ) และตรวจว่าไม่มี `Uncaught TypeError` เมื่อเดินเกมและคลิกเปลี่ยน State/Entity

---

### `W4-09-05` — Benchmark V2.4.0 และ V2.5.0 ใช้ค่า Hardcoded Constant แทนการวัดเวลาจริง (Tautological Benchmark)
**ระดับความรุนแรง:** P1  
**ไฟล์และบรรทัด:**
- `tests/test_and_benchmark.js:3917–3925`
- `tests/test_and_benchmark.js:4148–4165`

**สาเหตุรากเหง้า (Root Cause):**
ในบรรทัด `4148–4149`:
```js
const addedVsV230 = v240BaselineMsPerDay - v230BaselineMsPerDay;
const addedVsV240 = v250BaselineMsPerDay - v240BaselineMsPerDay;
```
ค่า `v230BaselineMsPerDay` (15.52), `v240BaselineMsPerDay` (18.54), และ `v250BaselineMsPerDay` (18.72) ล้วนเป็น **ค่าคงที่ที่ Hardcode ไว้ในโค้ดเทสต์** ผลต่างจึงเท่ากับ `3.02 <= 4.0` และ `0.18 <= 4.0` ตลอดกาล ทำให้การตรวจสอบ `[V2.4.0 #23]` (`L4158–4161`) และ `[V2.5.0 #29]` (`L4162–4165`) ไม่มีวันล้มเหลว แม้ความเร็วของ `stepDay` ปัจจุบัน (`newMsPerDay360`) จะช้าลงเกินเกณฑ์ก็ตาม

**ข้อเสนอแนะในการแก้ไข (Fix Recommendation):**
คำนวณ Benchmark Delta จาก `newMsPerDay360` ที่วัดจริงในรอบปัจจุบันเทียบกับ Baseline หรือแยกการตรวจ `yearlyKinMs` ออกจากค่าคงที่ Hardcode

---

### `W4-09-06` — Assertions แบบ Tautological, `ok(true)`, `typeof`-only, และ `|| >= 50` ที่ปล่อยให้บั๊กผ่าน
**ระดับความรุนแรง:** P1  
**ไฟล์และบรรทัด:** `tests/test_and_benchmark.js` ตามรายการจริงด้านล่าง:

| ประเภทจุดบอด | บรรทัด | รายละเอียด Assertion ที่หละหลวม |
| :--- | :---: | :--- |
| **`ok(true, ...)` ตายตัว** | `35`, `194` | `L35` (`ชื่อ NPC ทุกคนไม่มีตัวเลข`) ใช้ `assert` ข้างบนแล้วใส่ `ok(true)`; `L194` (`โลกเดินต่อหลังฟื้นฟูรัฐได้ปกติ`) ไม่ได้ตรวจเงื่อนไขใดๆ เลย |
| **ตรวจแค่ `typeof` ไม่ตรวจค่า/ผลลัพธ์** | `407`, `421`, `4186` | `L407` (24 ตัวแปรของ NPC Power), `L421` (9 มิติของ Gov Stability), `L4186` (`typeof runAutonomousFullAgencyCycleV271 === 'function'`) — ไม่ได้ตรวจว่าค่าอยู่ในช่วงที่ถูกต้อง ไม่เป็น `NaN` หรือทำงานเชื่อมโยงกันจริง |
| **เงื่อนไข `||` ที่เป็นจริงเสมอ (Vacuous OR)** | `4241` | `ok(seen.proxy \|\| ... \|\| seen.nuc \|\| Object.keys(wAuto.states).length >= 50, '[V2.7.1 #11] ...')` — ในโลก 60 รัฐ `states.length >= 50` เป็นจริงเสมอ ต่อให้ Proxy War, Nuclear และ Unification ไม่เกิดเลยสักอย่าง เทสต์ก็ยังผ่าน |
| **Force-Seed Retry Loop (120 รอบ)** | `4244–4259` | `[V2.7.1 #12]` ตั้งค่า `score: 96` เองแล้ววนลูปเรียก `runAutonomousFullAgencyCycleV271` ตรงๆ ถึง 120 seed เพื่อบังคับให้รวมชาติติด 1 ครั้ง แทนที่จะพิสูจน์ว่าเกิดขึ้นเองได้จริงใน `stepDay` |
| **ตรวจไฟล์ Static Text แทนพฤติกรรมจริง** | `3423`, `4207` | `L3423` เช็ค `auditText.includes('ACTOR_ROLE_MAP_V270')` จากไฟล์ Markdown; `L4207` เช็ค `uiCode.includes('renderEditCenter')` |
| **เงื่อนไข `>= 0` (Non-negative tautology)** | `879`, `1403`, `2871`, `2952` | `treasuryB >= 0` เป็นจริงเสมอเมื่อถูก clamp ที่ 0 |

**ข้อเสนอแนะในการแก้ไข (Fix Recommendation):**
ลบ `ok(true)` และเงื่อนไข `|| Object.keys(wAuto.states).length >= 50` ออก, เปลี่ยน `typeof`-only เป็นการตรวจช่วงค่า (`0..100`, `!Number.isNaN`) และตรวจ Side Effects จริง

---

### `W4-09-07` — Blind Spots ในระบบหลัก: Neutrality, Separatism, Coups, Succession, Youth/Founders (312 Exports ไม่ถูกเทสต์ตรง)
**ระดับความรุนแรง:** P1  
**ไฟล์และบรรทัด:** `tests/test_and_benchmark.js` (เทียบกับ 559 keys ใน `_exportedEngineObjV250` พบ **312 keys** ที่ไม่ถูกอ้างอิงโดยตรงในเทสต์)

**รายละเอียดช่องโหว่รายระบบย่อย:**
1. **Neutrality (จุดบอดเกือบ 100%):** คำว่า `neutral` ปรากฏใน `tests/test_and_benchmark.js` เพียง **1 ครั้ง** (`L2593`: `MONARCH_NEUTRAL`) เทียบกับ 15 จุดใน `src/engine.js` ไม่มีการทดสอบสถานะทางการทูต `tier20 === 'neutral'` (`engine.js:11665`), จุดยืนเป็นกลางต่อพันธมิตร `allianceStance === 'NEUTRAL'` (`engine.js:31036, 33718`), หรือการเป็นทางผ่านหลบเลี่ยงคว่ำบาตรของรัฐเป็นกลาง (`engine.js:18672`)
2. **Separatism (เฉพาะ Manual Spawn):** `tests/test_and_benchmark.js` ทดสอบผ่าน `Engine.spawnMovementV250(...)` ที่เสกขบวนการขึ้นมาเอง (`L1945, 2013, 2038, 3956, 3977, 3983`) แต่ไม่เคยทดสอบว่าขบวนการแยกดินแดนเกิดขึ้นเองตามธรรมชาติใน `stepDay` จากความไม่สงบ/วัฒนธรรมหรือไม่ และไม่ทดสอบกรณี `executeClusterIndependenceV250` ล้มเหลวหรือเมืองซ้ำซ้อน
3. **Coups (`triggerMilitaryCoup`):** ทดสอบเฉพาะกรณีบังคับ `stability = 12, approval = 20, authority = 99` แล้วเรียก `triggerMilitaryCoup` ตรงๆ (`L200–218`, `L2973–2982`) โดยข้ามช่วง 30 วันแบบปลอม (`w.tick += 30` ที่ `L214`) ไม่เคยทดสอบ: (ก) รัฐประหารที่เกิดขึ้นเองใน `stepDay`, (ข) กรณีรัฐประหารล้มเหลว (`res.success === false`), (ค) ผลกระทบต่อ `partySystemV260` เมื่อ `restorePoliticalExile` คืนอำนาจ
4. **Succession:** ฟังก์ชันหลักอย่าง `computeOrderedSuccessionHeirsV250`, `openSuccessionCrisisV250`, `getLineOfSuccessionV250` **ไม่ถูกเรียกเลยในเทสต์** เทสต์ตรวจเฉพาะ `handleNPCSuccession` แบบพื้นฐานและ `stepSuccessionCrisesV250` ที่ถูกเรียกแบบลัดวงจรใน Soak
5. **Youth / Founders (`V2.7.0`):** แม้จะมีเทสต์ `[V2.7.0]` (`L3335–3912`) แต่ `entrepreneurScoreV270` และ `ensureEntrepreneurStateV270` ไม่ถูกเทสต์ตรง และการทดสอบส่วนใหญ่เรียกฟังก์ชันรอบ (`runWeeklyEntrepreneurEvalV270`, `runAnnualLifePathAndYouthCycleV270`) ตรงๆ มากกว่าการตรวจสมดุลประชากรเยาวชนและบริษัทล้มละลายระยะยาวใน `stepDay`
6. **V2.7.1 Autonomous Actions:** ฟังก์ชันหลัก 6 ตัว ได้แก่ `advanceNuclearProgram`, `executeProxyWarOperation`, `executeStateUnification`, `executeCyberWarfareOp`, `launchSatelliteMission`, `executeCovertIntelOp` ไม่เคยถูก unit-test โดยตรง

**ข้อเสนอแนะในการแก้ไข (Fix Recommendation):**
เขียน Integration Test ที่รัน `stepDay` เพื่อยืนยันการเกิดเองของ Separatism, Coups, Royal Succession, และ Neutrality/Sanction Evasion พร้อม Unit Test สำหรับกรณีล้มเหลว/Edge Cases ของแต่ละระบบ

---

### `W4-09-08` — ฟังก์ชัน Dead / Unreachable ใน `src/ui.js` (`renderWatchlistWhoDidWhatV270`) และ Orphaned DOM ID (`#btnToggleAiTop`)
**ระดับความรุนแรง:** P1  
**ไฟล์และบรรทัด:**
- `src/ui.js:11529–11586` (`renderWatchlistWhoDidWhatV270`, 58 บรรทัด)
- `src/ui.js:1955` และ `12303` (`document.getElementById('btnToggleAiTop')`)

**สาเหตุรากเหง้า (Root Cause):**
1. `renderWatchlistWhoDidWhatV270()` เป็นคอมโพเนนต์ UI สำหรับแสดง "ใครทำอะไร (บันทึก 5 การกระทำล่าสุดของตัวละครที่ติดตาม)" ในหน้า Observer/Watchlist แต่ **ไม่เคยถูกเรียกจากฟังก์ชัน Render ใดๆ ใน `src/ui.js` เลย** (0 references) ทำให้ฟีเจอร์นี้หายไปจากหน้าจอผู้เล่นโดยสมบูรณ์
2. `btnToggleAiTop` ถูกอ้างอิงใน `src/ui.js:1955` และผูก `addEventListener('click', ...)` ที่ `src/ui.js:12303` แต่ Element `#btnToggleAiTop` ถูกลบออกจาก `index.html` ไปแล้วตั้งแต่การปรับ Pure Observer UI

**ข้อเสนอแนะในการแก้ไข (Fix Recommendation):**
1. เชื่อม `renderWatchlistWhoDidWhatV270()` เข้ากับหน้า Observer/Watchlist UI (หรือลบทิ้งหากไม่ใช้งานแล้ว)
2. ลบโค้ดอ้างอิง `#btnToggleAiTop` ที่ `src/ui.js:1955` และ `12303` ออก

---

### `W4-09-09` — ฟังก์ชัน Dead / Unreachable อื่นๆ ใน `src/engine.js` (อีก 11 ฟังก์ชันนอกเหนือจาก `WEB_LINKS_V270`)
**ระดับความรุนแรง:** P2  
**ไฟล์และบรรทัด:** `src/engine.js` (รวมกับ 13 ฟังก์ชันจาก `W4-09-01` เป็น 24 ฟังก์ชันที่เข้าไม่ถึงใน Production)

| กลุ่ม | ชื่อฟังก์ชัน | บรรทัด | สถานะการใช้งานจริง |
| :--- | :--- | :---: | :--- |
| **ไม่ Export & ไม่ถูกเรียกเลย (1)** | `isSovereign` | `6067–6069` (3L) | Dead Code สมบูรณ์ |
| **Export แต่ไม่ถูกเรียกทั้ง Engine, UI, Tests (5)** | `injectWhatIfBudgetWindfall` | `3813–3864` (52L) | ค้างจากปุ่ม What-If ที่ถูกลบใน v2.7.1 |
| | `injectWhatIfCarrierForSmallState` | `3866–3946` (81L) | ค้างจากปุ่ม What-If ที่ถูกลบใน v2.7.1 |
| | `setOccupationPolicy` | `6341–6347` (7L) | ไม่ถูกเรียกจาก UI หรือ Engine |
| | `appointSupremeTheaterCommanderV210` | `13986–14002` (17L) | ไม่ถูกเรียกจาก UI หรือ Engine |
| | `getHouseSummaryV250` | `26602–26615` (14L) | ไม่ถูกเรียกจาก UI หรือ Engine |
| **Export แต่เรียกเฉพาะใน Tests เท่านั้น (5)** | `toggleAutonomousSandbox` | `7872–7876` (5L) | Test-only (ไม่มีใน Production) |
| | `setCoalitionTheaterDoctrineV210` | `14004–14018` (15L) | Test-only |
| | `arrangeMarriageV250` | `26559–26588` (30L) | Test-only (Engine ใช้ฟังก์ชันอื่นแทน) |
| | `setMovementResponseV250` | `27331–27386` (56L) | Test-only (AI ไม่ได้เรียกฟังก์ชันนี้) |
| | `getActionExplainV270` | `37526–37575` (50L) | Test-only (UI ไม่ได้เรียกแสดงผล) |

**สาเหตุรากเหง้า (Root Cause):**
เกิดจากการสะสมฟังก์ชันจากเวอร์ชันเก่าและการถอดปุ่มสั่งการออกใน v2.7.1 (Pure Observer) โดยไม่ได้กวาดล้างฟังก์ชันฝั่ง Engine หรือเชื่อมต่อ API ใหม่เข้ากับ AI/UI (เช่น `arrangeMarriageV250`, `setMovementResponseV250`, `getActionExplainV270`)

**ข้อเสนอแนะในการแก้ไข (Fix Recommendation):**
ตรวจสอบว่า `arrangeMarriageV250`, `setMovementResponseV250`, `getActionExplainV270` ควรเชื่อมเข้ากับ AI/UI หรือไม่ และย้าย/ลบฟังก์ชัน Legacy What-If ที่ไม่ใช้แล้วออกจาก Production Export

---

### `W4-09-10` — Duplicate Export Key (`promoteNPC`) และ Export Alias (`launchSatelliteConstellation`) ใน `_exportedEngineObjV250`
**ระดับความรุนแรง:** P2  
**ไฟล์และบรรทัด:**
- `src/engine.js:41445` และ `41554` (`promoteNPC` ถูกระบุซ้ำ 2 ครั้งใน Object เดียวกัน)
- `src/engine.js:41449` (`launchSatelliteConstellation: launchSatelliteMission`)
- `tests/test_and_benchmark.js:358`

**สาเหตุรากเหง้า (Root Cause):**
ใน Object `_exportedEngineObjV250` (`L41001–41562`) มี Key `promoteNPC` ซ้ำกันที่บรรทัด `41445` และ `41554` (แม้จะชี้ไปที่ฟังก์ชันเดียวกัน แต่ผิดหลักความสะอาดของ Object Literal และอาจทำให้ Lint/Strict Bundler แจ้งเตือน) ส่วน `launchSatelliteConstellation` (`L41449`) เป็น Alias ที่ชี้ไปยัง `launchSatelliteMission` โดย `launchSatelliteMission` ไม่ได้ถูกทดสอบโดยตรงใน `tests/test_and_benchmark.js`

**ข้อเสนอแนะในการแก้ไข (Fix Recommendation):**
ลบ Key `promoteNPC` ตัวซ้ำที่บรรทัด `41445` หรือ `41554` ออก และปรับชื่อ Export/Test ของ `launchSatelliteMission` ให้ชัดเจนตรงกัน

---

### `W4-09-11` — Monkey-Patching 51 ฟังก์ชันซ้อนทับกันสูงสุด 15 ชั้นใน `src/engine.js` (รวมถึงการเขียนทับ `runRandomEvents` ทั้งฟังก์ชัน)
**ระดับความรุนแรง:** P2  
**ไฟล์และบรรทัด:** `src/engine.js`
- `createInitialWorld`: ถูก Reassign/Wrap **15 ครั้ง** (`L3207, 4086, 4376, 5092, 6021, 7833, 10105, 12653, 14928, 16583, 20799, 24510, 29609, 37069, 40692`)
- `stepDay`: ถูก Reassign/Wrap **15 ครั้ง** (`L3950, 4251, 4626, 6011, 7785, 10135, 12668, 14943, 16598, 20814, 24525, 29624, 37084, 40734, 40992`)
- `migrateWorld`: ถูก Reassign/Wrap **9 ครั้ง** (`L10176, 12660, 14935, 16590, 20806, 24517, 29616, 37076, 40726`)
- `resolveEntity` (7x), `searchAllEntities` (4x), `setDiplomaticStatus` (4x), `triggerMilitaryCoup` (3x) และอีก 44 ฟังก์ชัน
- `runRandomEvents` (`L22188`): เขียนทับ `runRandomEvents` เดิม (`L20737`) โดยไม่เรียก `_orig`

*(หมายเหตุ: จากการสแกน AST ไม่พบ `function foo()` ซ้ำซ้อนภายใน Scope เดียวกันของ `engine.js` หรือ `ui.js` และพบเพียง `hashStr` ที่ชื่อตรงกันข้าม IIFE จึงไม่ชนกันใน Global Scope)*

**สาเหตุรากเหง้า (Root Cause):**
การพัฒนาแบบ Append-only ข้ามเวอร์ชันตั้งแต่ v1.6 ถึง v2.7.1 ด้วยแพตเทิร์น `const _origFn = fn; fn = function(...) { ... }` ทำให้ Call Stack ลึกถึง 15 ชั้น ยากต่อการดีบัก ลำดับการทำงานเปราะบาง และมีความเสี่ยงสูงที่แพตช์ใหม่จะเผลอลืมเรียก `_orig` หรือแก้ไขตัวแปรซ้ำซ้อน

**ข้อเสนอแนะในการแก้ไข (Fix Recommendation):**
ควบรวม Hook ของ `stepDay`, `createInitialWorld`, และ `migrateWorld` ให้เป็น Pipeline/Phase Registry เดียวที่อ่านลำดับได้ชัดเจนแทนการ Monkey-Patch 15 ชั้น

---

### `W4-09-12` — ข้อความ Assertion ล้าสมัยใน Test Suite (474 vs 336 เมือง) และ Test Runner เขียนไฟล์ `benchmark_results.json` ทับอัตโนมัติ
**ระดับความรุนแรง:** P3  
**ไฟล์และบรรทัด:**
- `tests/test_and_benchmark.js:385` (`474 เมือง`) เทียบกับ `tests/test_and_benchmark.js:391` (`336 เมือง`)
- `tests/test_and_benchmark.js:4177` (`fs.writeFileSync(path.join(__dirname, 'benchmark_results.json'), ...)`)

**สาเหตุรากเหง้า (Root Cause):**
ข้อความใน `ok()` ยังคง Hardcode จำนวนเมืองเก่าไว้ไม่ตรงกัน และตัวสคริปต์เทสต์มี Side Effect เขียนทับไฟล์ `tests/benchmark_results.json` ในโปรเจกต์ทุกครั้งที่รัน

**ข้อเสนอแนะในการแก้ไข (Fix Recommendation):**
ใช้ `${cities.length}` แทนตัวเลข Hardcode ในข้อความเทสต์ และแยกโหมดเขียนไฟล์ Benchmark ออกเป็น Flag (เช่น `--write-benchmark`) เพื่อไม่ให้การรัน QA ปกติแก้ไขไฟล์ใน Repo
