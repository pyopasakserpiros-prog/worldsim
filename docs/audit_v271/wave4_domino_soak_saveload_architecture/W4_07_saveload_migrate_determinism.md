# รายงานการตรวจสอบเชิงลึก (Forensic Audit) — W4-07: Save/Load JSON Round-Trip, `migrateWorld` & Post-Reload Determinism

**เป้าหมายการตรวจสอบ:** World 2026 v2.7.1 (`/working_dir/c_e0709140ac013b10/world2026_dev/`)  
**ขอบเขต:** `src/engine.js` (41,565 บรรทัด) และ `src/ui.js` (12,446 บรรทัด) — ตรวจสอบแบบ Read-Only ด้วย Node.js v22/v20 เฮดเลส  
**ผู้ตรวจสอบ:** Auditor W4-07  

---

## สรุปผลการทดสอบเชิงปริมาณ (Measured Forensic Telemetry)

### 1. การสแกนชนิดข้อมูลที่เข้ากันไม่ได้กับ JSON (Day 90 + Mid-War US-CN & RU-UA)
- `Set`: **0** | `Map`: **0** | `RegExp`: **0** | `Function`: **0** | `NaN`: **0** | `Infinity / -Infinity`: **0** | `True Circular Cycles`: **0**
- `Shared Object References (DAG Aliases)`: **7,628 จุด** (เช่น `world._summaryCache`, `world._stateBuckets`, `world.states.*.resources`, `world.states.*.militaryHierarchy`) ซึ่งไม่ทำให้ `JSON.stringify` พัง แต่ทำให้เกิดการทำซ้ำข้อมูลมหาศาลตอน serialize

### 2. ขนาดไฟล์ Save (Bytes) และ Top Space-Hogging Keys (Day 0 / Day 90 / Day 365)

| ระยะเวลาจำลอง | Raw `JSON.stringify(world)` | `Engine.serializeWorldForSave(world)` | อัตราการบีบ/ตัดทอน |
| :--- | :--- | :--- | :--- |
| **Day 0** (`2026-01-01`, 2,884 NPCs) | **82,777,288 bytes** (78.94 MB) | **16,483,534 bytes** (15.72 MB) | -80.1% |
| **Day 90** (`2026-04-01`, 2,886 NPCs, 1 War) | **88,124,874 bytes** (84.04 MB) | **18,779,177 bytes** (17.91 MB) | -78.7% |
| **Day 365** (`2027-01-01`, 2,550 NPCs, 6 Wars) | **89,878,756 bytes** (85.72 MB) | **22,275,987 bytes** (21.24 MB) | -75.2% |

**Top Space-Hogging Keys (Raw `JSON.stringify` เทียบกับ `serializeWorldForSave`):**
- **Day 0 (Raw):** `_summaryCache` (28,160,383 B), `_stateBuckets` (23,064,101 B), `npcs` (20,778,403 B), `states` (5,080,397 B), `cities` (2,054,970 B), `kinV250` (927,204 B), `partyV260` (723,624 B)
- **Day 365 (Raw):** `_summaryCache` (30,225,306 B), `_stateBuckets` (23,036,011 B), `npcs` (20,655,979 B), `states` (6,195,802 B), `cities` (2,073,048 B), `actionLedgerV270` (1,731,701 B), `chronicle` (1,649,486 B), `kinV250` (1,054,095 B)
- **Day 365 (`serializeWorldForSave`):** `npcs` (9,046,413 B), `states` (6,195,802 B), `cities` (1,834,502 B), `actionLedgerV270` (1,731,701 B — โตขึ้น **96.3 เท่า** จาก 17,976 B ที่ Day 0), `kinV250` (1,054,095 B), `partyV260` (770,354 B), `chronicle` (328,220 B — ถูกตัดเหลือ 100 รายการ)

### 3. สรุปผลการทดสอบ Post-Reload Determinism (Clone ที่ Day 90 → เดินหน้าต่อ 60 วันถึง Day 150)
- **กรณี A vs B1 (`JSON.parse(JSON.stringify(w))` + `Engine.migrateWorld`):**
  - ทันทีหลัง `migrateWorld` ที่ Day 90: **13 top-level keys เปลี่ยนทันที** (`npcs` เปลี่ยน `realInfluence` **1,747–1,751 คน**, `armies` บวมจาก `38,520` เป็น `198,689` bytes, `militaryUnits` บวมจาก `79,101` เป็น `258,502` bytes)
  - หลังเดินหน้าต่อ 60 วัน (Day 150): **19 top-level keys แตกต่างกัน** รวมถึง `actionLedgerV270` (`739` vs `738`), `chronicle`, `dynasties`, `entrepreneurV270`, `partyV260`, `states`, `wars`
- **กรณี A vs B2 (`JSON.parse(Engine.serializeWorldForSave(w))` + `Engine.migrateWorld`):**
  - ทันทีหลัง `migrateWorld` ที่ Day 90: **18 top-level keys เปลี่ยน/หายทันที** (`dynasties` หายหมด, `chronicle` ถูกตัด `469 -> 100`, `logisticsLog` ถูกตัด `140 -> 60`, `airForces` หาย `61 -> 60`, `navies` หาย `61 -> 60`, `ships` หาย `202 -> 199`, `npcs` เปลี่ยน **3,459 ฟิลด์** รวมถึง `competence` เปลี่ยน **601 คน**)
  - หลังเดินหน้าต่อ 60 วัน (Day 150): **24 top-level keys แตกต่างกัน** รวมถึง `actionLedgerV270` (`739` vs `725` — หายไป 14 แอ็กชัน), `chronicle` (`480` vs `356`), `chronicleArchives` (`1` vs `0`), `kinV250`, `scandalV240`, `states`, `wars`

---

## รายละเอียดข้อค้นพบ (Forensic Findings)

### `W4-07-01` — ระบบ Save/Load ในเบราว์เซอร์ใช้งานไม่ได้จริง: ไฟล์ Save ใหญ่เกินโควตา `localStorage` 5 MB เสมอ (16.48–22.28 MB) และไม่มีปุ่ม Import JSON
**ระดับความรุนแรง:** P0  
**ตำแหน่งโค้ด:** `src/ui.js:12407-12436` (`btnSaveWorldJson`, `btnLoadWorldSlot`), `src/engine.js:2912-3000` (`serializeWorldForSave`)  

**ผลลัพธ์ที่วัดได้จาก Node.js:**
```text
Day 0  serializeWorldForSave: 16,483,534 bytes (15.72 MB)
Day 90 serializeWorldForSave: 18,779,177 bytes (17.91 MB)
Day 365 serializeWorldForSave: 22,275,987 bytes (21.24 MB)
```

**สาเหตุรากเหง้า (Root Cause):**
1. ปุ่ม `btnSaveWorldJson` (`src/ui.js:12410`) เรียก `localStorage.setItem('WORLD2026_V1_17_17_SAVE', json)` เพื่อเก็บข้อมูลขนาด **15.72–21.24 MB** ซึ่งเกินโควตา `localStorage` ของเบราว์เซอร์ทั่วไป (~5 MB) ตั้งแต่วันแรก (Day 0) ทำให้เกิด `QuotaExceededError` ทุกครั้ง
2. บล็อก `try { ... } catch (err) {}` (`src/ui.js:12411`) กลืน error ทิ้งอย่างเงียบเชียบ แล้วแจ้ง Toast หลอกผู้ใช้ว่า `💾 บันทึกไฟล์ Save (...) เรียบร้อยแล้ว` (`src/ui.js:12419`)
3. ปุ่ม `btnLoadWorldSlot` (`src/ui.js:12422-12436`) อ่านข้อมูลจาก `localStorage` เท่านั้น **ไม่มี `<input type="file">` สำหรับโหลดไฟล์ `.json` ที่ดาวน์โหลดออกไป** ทำให้ผู้เล่นไม่สามารถโหลดไฟล์ Save กลับเข้ามาใน UI ได้เลย
4. ชื่อไฟล์ที่ดาวน์โหลดยัง hardcode เวอร์ชันเก่าเป็น `World2026_v1_18_0_Save_${world.dateString}.json` (`src/ui.js:12416`)

**แนวทางแก้ไข (Fix Recommendation):**
- เพิ่มปุ่ม Import / `<input type="file" accept=".json">` ใน `src/ui.js` เพื่อโหลดไฟล์ `.json` ผ่าน `FileReader` แล้วเรียก `Engine.migrateWorld(world)`
- เปลี่ยนที่เก็บในเบราว์เซอร์จาก `localStorage` เป็น **IndexedDB** (รองรับไฟล์ระดับ 20–100+ MB) หรือบีบอัดด้วย `CompressionStream('gzip')` และแจ้งเตือนผู้ใช้จริงเมื่อบันทึกไม่สำเร็จแทนการกลืน error
- อัปเดตชื่อไฟล์ export ให้ใช้ `Engine.VERSION` แทน `v1_18_0`

---

### `W4-07-02` — `serializeWorldForSave` ลบและตัดทอนข้อมูลหลักของโลกอย่างถาวร ทำลายสถานะ NPC, กองทัพ, ราชวงศ์ และ Chronicle หลัง Reload
**ระดับความรุนแรง:** P0  
**ตำแหน่งโค้ด:** `src/engine.js:2912-3000` (`serializeWorldForSave`)  

**ผลลัพธ์ที่วัดได้จาก Node.js (Day 90 → Reload → Day 150):**
```text
=== TOP-LEVEL DIFFS [Day 90 Immediate: wA vs serializeWorldForSave+migrateWorld] (18 keys differ) ===
~airForces: Object keys 61 vs 60 (missing 'EU')
~chronicle: Array len 469 vs 100
-dynasties (missing in b -> 1758 vs 0)
~logisticsLog: Array len 140 vs 60
~navies: Object keys 61 vs 60 (missing 'EU')
~npcs: Object keys 2886 vs 2886 (3,459 field diffs; 601 NPCs changed competence!)
~ships: Object keys 202 vs 199 (missing SHIP_EU_FFG1, SHIP_EU_LHD1, SHIP_EU_AOE1)

=== TOP-LEVEL DIFFS [Day 150 (+60d): wA vs serializeWorldForSave+migrateWorld] (24 keys differ) ===
~actionLedgerV270: Array len 739 vs 725
~chronicle: Array len 480 vs 356
~chronicleArchives: Array len 1 vs 0
```

**สาเหตุรากเหง้า (Root Cause):**
1. `serializeWorldForSave` (`src/engine.js:2933-2938`) ลบ `clone.dynasties`, `clone.navies`, `clone.airForces`, `clone.armies`, `clone.militaryUnits`, `clone.ships` ทิ้งทั้งหมด โดยคาดหวังให้ `migrateWorld` สร้างใหม่ แต่เมื่อสร้างใหม่ข้อมูลเรือ/ทัพอากาศบางส่วน (เช่น `EU` legacy units) และประวัติการรบ/สถานะกองทัพที่เปลี่ยนแปลงไประหว่างเล่นหายไปถาวร
2. `serializeWorldForSave` (`src/engine.js:2963-2998`) ลบฟิลด์กว่า 50 ฟิลด์ของ NPC ที่ `!npc.playerEdited` รวมถึง `competence`, `ambition`, `loyalty`, `integrity`, `riskTolerance`, `formalPosition`, `formalAuthority`, `simTier`, `firstName`, `lastName`, `birthYear`, `militaryIdeology`, `economicIdeology`, `politicalIdeology`, `memories` (ตัดเหลือ 0–2), และ `careerHistory` เมื่อ `migrateWorld` ทำงาน จึงคำนวณ/สุ่มค่าเหล่านี้ขึ้นมาใหม่ไม่ตรงกับของเดิม (พบ `competence` เพี้ยนไปถึง **601 NPCs**)
3. การตัด `chronicle` เหลือ 100 (`2943`), `logisticsLog` เหลือ 60 (`2946`), `intelligenceOps` เหลือ 40 (`2958`), และ `storyHighlights` เหลือ 40 (`2961`) ทำให้ประวัติศาสตร์โลกหายไป และระบบ archive (`chronicleArchives`) ไม่ทำงานตามปกติหลังโหลด

**แนวทางแก้ไข (Fix Recommendation):**
- หยุดลบข้อมูลเชิงสถานะ (`competence`, `ambition`, `loyalty`, `memories`, `careerHistory`, `armies`, `ships`, `dynasties`, ฯลฯ) ออกจากไฟล์ Save
- แยก "Derived Caches" (`_summaryCache`, `_stateBuckets`, `_powerCache`, `_reportsCache`, `powerModel`, `powerSources`, `whyPowerBreakdown`, `powerNetworks`) ออกจาก "Authoritative State" อย่างชัดเจน และลดขนาดไฟล์ด้วยการบีบอัด (gzip / IndexedDB) แทนการทำลาย state

---

### `W4-07-03` — `migrateWorld` เปลี่ยนแปลงค่า State แม้ใน Round-Trip แบบไม่สูญเสียข้อมูล (`JSON.stringify` + `migrateWorld`) ทำให้เกิด Post-Reload Divergence ทันที
**ระดับความรุนแรง:** P0  
**ตำแหน่งโค้ด:** `src/engine.js:40726-40731` (`migrateWorld` v2.7.0), `12538-12564` (`ensureWorldSystemsV200`), `10612-10625` (`analyzeStatePowerNetwork`), `5179-5329` (`ensureDeepMilitaryGraphV150`)  

**ผลลัพธ์ที่วัดได้จาก Node.js (Raw `JSON.stringify` + `migrateWorld` ที่ Day 90):**
```text
=== TOP-LEVEL DIFFS [Day 90 Immediate: wA vs RawJSON+migrateWorld] (13 keys differ) ===
~armies: Object keys 120 vs 120 (bytes 38520 vs 198689)
~militaryUnits: Object keys 250 vs 250 (bytes 79101 vs 258502)
~npcs: Object keys 2886 vs 2886 (bytes 16490014 vs 16547600)
NPCs with changed realInfluence in wRaw: 1751

=== TOP-LEVEL DIFFS [Day 150 (+60d): wA vs RawJSON+migrateWorld] (19 keys differ) ===
~actionLedgerV270: Array len 739 vs 738
~states: bytes 4249918 vs 4252566
```

**สาเหตุรากเหง้า (Root Cause):**
1. **`ensureWorldSystemsV200` (`src/engine.js:12557-12559`)** บังคับรัน `analyzeStatePowerNetwork` กับครบทั้ง 60 รัฐทันทีที่เรียก `migrateWorld` (และ `analyzeStatePowerNetwork` บรรทัด `10618-10619` ตั้ง `_powerDirty = true` ให้ `HEAD_OF_STATE` และ `SUPREME_COMMANDER`) ขณะที่ใน `stepDay` (`src/engine.js:12677-12680`) ระบบนี้รันแบบทยอย (staggered) ทีละ 2 รัฐทุก 15 วัน การโหลดเซฟจึงเร่งอัปเดต `realInfluence` ของ NPC **1,747–1,751 คน** ก่อนเวลาอันควร ทำให้การตัดสินใจของ AI และ `actionLedgerV270` แยกสายทันที
2. **`ensureDeepMilitaryGraphV150` (`src/engine.js:5181`)** ใช้เงื่อนไข `world.tick - world._deepGraphTick < 60` เพื่อข้ามการทำงาน แต่เมื่อโหลดเซฟที่ Day 90 (`90 - 0 >= 60`) เงื่อนไขนี้เป็นเท็จ ทำให้ฟังก์ชันทำงานซ้ำและเขียนทับ/ยัดฟิลด์ `corpsName`, `brigades`, `historyLog`, `equipmentSummary`, `logisticsSummary` ลงใน `armies` (บวมขึ้น **5.16 เท่า**) และ `militaryUnits` (บวมขึ้น **3.27 เท่า**)

**แนวทางแก้ไข (Fix Recommendation):**
- ใน `migrateWorld` ให้เช็ค version guard (`world.version === VERSION` หรือ `world._v200 === true`) ก่อนรัน `analyzeStatePowerNetwork` และ `ensureNPCPowerModelV200` เพื่อไม่ให้รีคำนวณ `realInfluence` ทับลำดับ stagger ของ `stepDay`
- ใน `ensureDeepMilitaryGraphV150` ให้เพิ่ม guard `if (world._deepGraphReady && !world._forceGraphSync && world.ships && Object.keys(world.ships).length > 0) return;` สำหรับเซฟที่สร้างกราฟแล้ว

---

### `W4-07-04` — `migrateWorld` พังด้วย `TypeError` เมื่อโหลดเซฟเก่าก่อน v1.7.0 (`world.companies` เป็น `undefined`)
**ระดับความรุนแรง:** P1  
**ตำแหน่งโค้ด:** `src/engine.js:9368-9369` (`ensureWorldSystemsV170`), `10176-10182` (`migrateWorld` v1.7.0 wrapper)  

**ผลลัพธ์ที่วัดได้จาก Node.js:**
```text
Old v1.6 minimal save migrateWorld + stepDay error: TypeError: Cannot read properties of undefined (reading 'some')
    at ensureWorldSystemsV170 (/working_dir/c_e0709140ac013b10/world2026_dev/src/engine.js:9369:28)
    at migrateWorld (/working_dir/c_e0709140ac013b10/world2026_dev/src/engine.js:10179:5)
Old v1.6 after migrateWorld: { version: '2.7.1', tick: 50, statesCount: 21, hasEU: true, hasFR: true, npcsCount: 0, v270: undefined, hasActionLedger: false }
```

**สาเหตุรากเหง้า (Root Cause):**
ใน `ensureWorldSystemsV170` (`src/engine.js:9369`) โค้ดเรียก `world.companies.some(...)` โดยไม่ได้ตรวจว่า `Array.isArray(world.companies)` หรือกำหนดค่าเริ่มต้น `if (!Array.isArray(world.companies)) world.companies = [];` ก่อน เมื่อโหลดเซฟจาก v1.6.0 หรือเก่ากว่าที่ไม่มี `world.companies` จึงเกิด `TypeError` และหยุดการทำงานของห่วงโซ่ `migrateWorld` ทั้งหมดตั้งแต่ v2.0.0 ถึง v2.7.0 (ทำให้ `EU` ไม่ถูกยุบ, `_v270` เป็น `undefined` และ `actionLedgerV270` ไม่ถูกสร้าง)

**แนวทางแก้ไข (Fix Recommendation):**
- เพิ่ม `if (!Array.isArray(world.companies)) world.companies = [];` ที่ต้นฟังก์ชัน `ensureWorldSystemsV170` (`src/engine.js:9240`) และตรวจสอบ null/undefined ของโครงสร้างหลัก (`npcs`, `camps`, `wars`, `alliances`, `chronicle`) ก่อนเข้าถึงเมธอดอาเรย์

---

### `W4-07-05` — Raw JSON บวมถึง 82.78–89.88 MB จาก Shared References 7,628 จุด และไม่มีการจัดเก็บ `SeededRNG` State ใน `world`
**ระดับความรุนแรง:** P1  
**ตำแหน่งโค้ด:** `src/engine.js:2913-2932`, `430-450` (`SeededRNG`), `3006` (`runBenchmarkSuite`), `src/ui.js:267,329`  

**ผลลัพธ์ที่วัดได้จาก Node.js:**
```text
sharedRefs at Day 90: 7628
Day 0  _summaryCache: 28,160,383 B | _stateBuckets: 23,064,101 B (รวม 61.9% ของ Raw JSON 82.78 MB)
Day 365 _summaryCache: 30,225,306 B | _stateBuckets: 23,036,011 B (รวม 59.3% ของ Raw JSON 89.88 MB)
rng1.seed at Day 100: 25466293675669 | world.seed: 202611717 | is rng stored in world?: false
```

**สาเหตุรากเหง้า (Root Cause):**
1. `_summaryCache` และ `_stateBuckets` เก็บ reference ไปยังออบเจกต์เมือง/NPC/รัฐซ้ำซ้อนถึง **7,628 จุด** เมื่อทำ `JSON.stringify(world)` โดยตรงจึงเกิดการ serializes ข้อมูลเดิมซ้ำหลายรอบจนขนาดพุ่งเป็น **83–90 MB**
2. แม้ `ui.js` จะเรียก `Engine.stepDay(world)` โดยไม่ส่ง `rng` (ทำให้สร้าง `SeededRNG` ใหม่จาก `world.seed + world.tick * PRIME` ทุกวัน) แต่ `SeededRNG` เองไม่ได้เก็บ `rng.seed` ไว้ใน `world` ทำให้โหมดใดก็ตามที่ส่ง `rngInstance` เข้า `stepDay(world, rng)` (เช่น `runBenchmarkSuite` หรือชุดทดสอบอัตโนมัติ) ไม่สามารถกู้คืนสถานะ PRNG ต่อเนื่องหลังโหลดเซฟได้
3. นอกจากนี้ `actionLedgerV270` เติบโตแบบไม่จำกัด (`17,976 B` ที่ Day 0 → `479,484 B` ที่ Day 90 → `1,731,701 B` ที่ Day 365) และจะกลายเป็นคอขวดขนาดไฟล์ Save ในระยะยาว (multi-year)

**แนวทางแก้ไข (Fix Recommendation):**
- เก็บ `world._rngSeed` (หรือ `world.rngState`) เผื่อกรณีใช้งานร่วมกับ external `SeededRNG`
- ตั้งเพดาน/archive สำหรับ `actionLedgerV270` (เช่น เก็บละเอียดล่าสุด 200–300 รายการ และสรุปเป็นสถิติรายเดือนสำหรับรายการเก่า) เพื่อคุมขนาด Save ในการเล่นระยะยาว

---

### `W4-07-06` — `migrateWorld` ไม่ Idempotent และยังไม่มี Wrapper เฉพาะสำหรับ v2.7.1 (คงค้างอยู่ที่ v2.7.0 Wrapper)
**ระดับความรุนแรง:** P2  
**ตำแหน่งโค้ด:** `src/engine.js:40725-40731` (`_origMigrateWorldV270`), `40764+` (Patch v2.7.1)  

**ผลลัพธ์ที่วัดได้จาก Node.js:**
```text
Idempotent migrateWorld(migrateWorld(w))?: false
playerStateId after migrateWorld (was US): US | aiSandbox (was false): false
v2.7.0 -> v2.7.1 migration: { version: '2.7.1', observerMode: undefined, _v270: true }
```

**สาเหตุรากเหง้า (Root Cause):**
1. การเรียก `Engine.migrateWorld(w)` ซ้ำสองครั้งติดกัน (`migrateWorld(migrateWorld(w))`) ยังคงแก้ไขฟิลด์ภายใน `_`-prefixed ของ `world` ทำให้ JSON ไม่เหมือนกัน (`snap1 !== snap2`)
2. Patch v2.7.1 (`src/engine.js:40764`) ไม่ได้ห่อ `migrateWorld` เพิ่มเติม (ยังใช้ `_origMigrateWorldV270` จาก v2.7.0) แม้ `playerStateId` และ `aiSandbox` จะถูกเก็บรักษาไว้อย่างถูกต้องไม่ถูกรีเซ็ต แต่ฟิลด์ใหม่ของ v2.7.1 (เช่น `observerMode`) จะไม่ถูก initialize เมื่ออัปเกรดเซฟจาก v2.7.0

**แนวทางแก้ไข (Fix Recommendation):**
- เพิ่ม `ensureWorldSystemsV271(world)` และ wrapper `migrateWorld` สำหรับ v2.7.1 พร้อมตรวจ `world._v271` ให้ครบถ้วน และทำให้ `migrateWorld(migrateWorld(w))` เป็น idempotent 100%
