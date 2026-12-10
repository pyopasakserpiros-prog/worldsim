# รายงานการตรวจสอบเชิงนิติวิทยาศาสตร์ (W4-08): ความสมมาตรของโลก ความเป็นกลางสมบูรณ์ (Zero Protagonist / Zero `'TH'` Bias) และ Organic Emergence 100% — World 2026 v2.7.1

**ผู้ตรวจสอบ:** Auditor W4-08 (Read-Only Forensic Audit)  
**ขอบเขตไฟล์ที่ตรวจสอบ:**  
- `/working_dir/c_e0709140ac013b10/world2026_dev/src/engine.js` (41,564 บรรทัด)  
- `/working_dir/c_e0709140ac013b10/world2026_dev/src/ui.js` (12,445 บรรทัด)  
- `/working_dir/c_e0709140ac013b10/world2026_dev/src/geo_data.js` (2 บรรทัด minified, 602,774 bytes)  
**เอกสารเปรียบเทียบ:** `World2026_v2_7_0_NeutralityReport.md` (ฐานข้อมูล v2.7.0)  
**หมายเหตุ:** ข้อความแปลภาษาไทยใน UI/คำอธิบาย (Localization) เป็นความต้องการของระบบและไม่ถือเป็นอคติ การตรวจสอบนี้มุ่งเน้นเฉพาะความเป็นกลางของข้อมูลจำลอง ตรรกะการคำนวณ ค่าเริ่มต้น และพฤติกรรมที่อ้างอิงรัฐใดรัฐหนึ่งเป็นพิเศษ

---

## บทสรุปผู้บริหาร (Executive Summary)

จากการสแกนโค้ดทั้งหมดของ **World 2026 v2.7.1** และการรันตรวจสอบค่าเริ่มต้นของ `Engine.createInitialWorld(2026)` แบบ Read-Only พบว่า **สถานะความเป็นกลางยังไม่ผ่านเกณฑ์ Zero Protagonist / Zero `'TH'` Bias**:

1. **ความต่อเนื่องจาก v2.7.0:** รายการเอนเอียงหลักทั้งหมดที่ระบุใน `World2026_v2_7_0_NeutralityReport.md` **ยังคงอยู่ใน v2.7.1 ทั้งหมด** (เพียงแต่เลขบรรทัดขยับตามการเพิ่มโค้ด v2.7.1) ได้แก่ `world.playerStateId = 'TH'`, สูตรความสัมพันธ์พิเศษ `a === 'TH' || b === 'TH'` (75 คะแนน), จำนวนเมือง/ฐานทัพ/NPC ของ `TH` ที่มากที่สุดในโลก (26 เมือง / 8 ฐาน / 102 NPC), การลดยุทโธปกรณ์ต่อฐานเฉพาะ `TH`, รายการติดตามเริ่มต้น และค่า fallback `'TH'` ใน UI
2. **จุดรั่วใหม่ที่ตรวจพบเพิ่มเติมใน v2.7.1:**
   - การ hardcode คุณสมบัติพิเศษเฉพาะเมือง `CITY_TH_NKI` (หนองคาย) ให้ได้ `port = 3`, `rail = 5`, `strategicImportance = 94`, `logisticsHub = true` และเชื่อมเส้นทางข้ามแดนพิเศษ 5 สาย (`engine.js:8601–8677`)
   - การ seed รายงาน Chronicle วันแรก 6 ฉบับ โดยเป็นของ `'TH'` และ `'CITY_TH_BKK'` ถึง 3 ฉบับ (`engine.js:16571–16574`)
   - ค่า fallback `'TH'` ในระบบใหม่ของ v2.6.0 และ v2.7.0 เช่น `generateSpecialChronicleReportV220` (`engine.js:36957, 37027, 40621`), `computeLifePathScoresV270` (`engine.js:39411`), `hubIds` ย้ายฐานบริษัท (`engine.js:38417`), และ `tradePartners` fallback (`engine.js:8410`)
   - การเช็ค `st.id === 'CN' || st.id === 'VN'` ในระดับ runtime ของระบบพรรคการเมือง (`engine.js:31480`) แทนการอ่านจาก `regimeCategory`
3. **ด้าน Organic Emergence 100%:** วงจรจำลองหลักใน v2.7.1 (`runAutonomousFullAgencyCycleV271`, `runNaturalAntiSnowballCycle`, `runDiplomacyDrift`, `runScandalCycleV240`) **ทำงานแบบ condition-driven และเป็นกลางระหว่างรัฐได้ดี** ไม่พบการให้บัฟเศรษฐกิจ/ทหารรายวันแก่ `'TH'` หรือ flat rubber-banding nerf แต่ยังพบจุดที่ส่ง `{ forced: true }` / `{ force: true }` ในเหตุการณ์บางอย่าง (`engine.js:18021, 39981`) ซึ่งควรปรับให้เช็คเงื่อนไขความพร้อมแทนการบังคับ

---

## ตารางเปรียบเทียบสถานะรายการจาก `World2026_v2_7_0_NeutralityReport.md` กับ `v2.7.1`

| รายการในรายงาน v2.7.0 | ตำแหน่งอ้างอิงเดิม (v2.7.0) | สถานะใน v2.7.1 | ตำแหน่งจริงใน v2.7.1 |
|---|---|---|---|
| `world.playerStateId = 'TH'` | `engine.js ~6091` | **ยังไม่แก้** | `engine.js:6112` (+ จุดเช็ค 11 จุด & `ui.js:1983`) |
| จำนวนเมือง TH = 26 (มากสุดในโลก) | 474 เมือง / 60 รัฐ | **ยังไม่แก้** | `engine.js:805–807, 3082–3093, 8046` & `geo_data.js` (TH=26, CN=24, US=19, RU=19, IN=17) |
| จำนวนฐานทัพ TH = 8 (มากสุดในโลก) | 8 vs CN 4, US 3, RU 3 | **ยังไม่แก้** | `engine.js:861–862, 8047` & `geo_data.js` (TH=8, CN=4, PK=4, US=3, RU=3) |
| ความสัมพันธ์เริ่มต้น TH = 75 ("สันติ") กับทุกประเทศ | `engine.js ~766` | **ยังไม่แก้** | `engine.js:766–769` |
| ชื่อและรายละเอียดกองทัพเรือ/อากาศเฉพาะไทย | `engine.js ~5415–5520` | **ยังไม่แก้** | `engine.js:5105–5118, 5436–5492, 5537` |
| ปรับลดรถถัง/ยานเกราะ/เครื่องบิน/เรือดำน้ำเฉพาะ TH | `engine.js ~890–896` | **ยังไม่แก้** | `engine.js:890–896, 5499` |
| พันธมิตรเริ่มต้นมี `['TH','US']` / TH นำ 2 กลุ่ม | `engine.js ~4999` | **ยังไม่แก้ (ย้าย/ขยาย)** | `engine.js:796, 9173, 14173, 14220, 14380–14382` |
| UI เปิดที่ไทย (`dossierStateId`, `selectedEditStateId`, `navHistory`) | `ui.js:40, 49, 58` | **ยังไม่แก้** | `ui.js:40–63` |
| UI fallback `'TH'` (~15 จุด) | `ui.js:9156–13145` | **ยังไม่แก้ (เลขบรรทัดเลื่อน)** | `ui.js:1530, 4640, 8344, 8543, 8547, 8572, 9114, 9926, 10413, 11213, 11698, 11939` |
| `trackedEntities` & `watchlist` เริ่มด้วย TH | `engine.js` | **ยังไม่แก้** | `engine.js:497, 3340–3347, 5191–5199` |
| โหมด AI ค่าเริ่มต้นเปิด (`aiSandbox = true`) | เป็นกลางแล้ว | **เป็นกลางอยู่แล้ว (+v2.7.1)** | `engine.js:6111, 40771` (`autonomousSandbox = true`) |

---

## รายละเอียดข้อค้นพบเชิงลึก (Findings)

### `W4-08-01` — ยังคงผูก `world.playerStateId = 'TH'` เป็นตัวเอกเริ่มต้นและใช้เป็นเงื่อนไขยกเว้นใน Simulation & UI

**ระดับความรุนแรง:** P0  
**ไฟล์:** `src/engine.js`, `src/ui.js`  
**บรรทัด:** `src/engine.js:6112, 6409, 6432, 7825, 23236, 23801, 24321, 24350, 28061, 28610, 29164, 35507` และ `src/ui.js:1983`

**หลักฐานจากโค้ด:**
```javascript
// src/engine.js:6111-6112
if (world.aiSandbox === undefined) world.aiSandbox = true;
if (!world.playerStateId) world.playerStateId = 'TH';

// src/engine.js:7825 (และรูปแบบเดียวกันในอีก 10 ฟังก์ชัน)
if (!world.aiSandbox && st.id === world.playerStateId) continue;

// src/ui.js:1983
const pst = world.states[world.playerStateId] || live[0];
```

**ผลกระทบ:** ขัดต่อหลัก Zero Protagonist โดยตรง แม้ `aiSandbox` จะเปิดเป็น `true` แต่ตัวแปร `playerStateId` ยังถูกกำหนดให้เป็น `'TH'` เสมอ หากผู้ใช้สลับโหมดหรือโค้ดส่วนใดอ้างถึง `world.playerStateId` (เช่น `ui.js:1983` ในศูนย์ R&D) ระบบจะชี้ไปที่ไทยโดยอัตโนมัติ

**คำแนะนำการแก้ไข:**
1. กำหนด `if (world.playerStateId === undefined) world.playerStateId = null;` แทน `'TH'`
2. ในจุดเช็คทั้งหมด 11 จุดของ `engine.js` ให้ตรวจสอบ `world.playerStateId && st.id === world.playerStateId` (เฉพาะเมื่อผู้ใช้เลือกคุมรัฐจริง)
3. ใน `ui.js:1983` ให้ใช้ `uiState.rdSelectedStateId || live[0]?.id` แทน `world.playerStateId`

---

### `W4-08-02` — สูตรความสัมพันธ์เริ่มต้นพิเศษเฉพาะไทย (`a === 'TH' || b === 'TH'`) มอบสถานะ "สันติ" 75 คะแนนกับทุกประเทศ

**ระดับความรุนแรง:** P0  
**ไฟล์:** `src/engine.js`  
**บรรทัด:** `760–770`

**หลักฐานจากโค้ด:**
```javascript
        } else if ((a === 'US' && b === 'CN') || (a === 'CN' && b === 'US') || (a === 'CN' && b === 'JP') || (a === 'JP' && b === 'CN')) {
          status = 'Hostile';
          score = 32;
        } else if ((a === 'EU' && b === 'RU') || (a === 'RU' && b === 'EU')) {
          status = 'Hostile';
          score = 28;
        } else if (a === 'TH' || b === 'TH') {
          status = 'Peace';
          score = 75;
        }
        world.states[a].relations[b] = { status, score };
```

**ผลกระทบ:** จากการรันตรวจสอบ `createInitialWorld(2026)` พบว่า `TH` เริ่มต้นด้วยความสัมพันธ์ `Peace (75)` กับมหาอำนาจทุกขั้วพร้อมกัน (เช่น `US=75`, `CN=75`, `RU=75`) ซึ่งเป็นเกราะป้องกันทางการทูตและการค้าที่ไม่มีรัฐอื่นใดได้รับในสูตรกลาง

**คำแนะนำการแก้ไข:** ลบเงื่อนไข `else if (a === 'TH' || b === 'TH')` ออกทั้งหมด เพื่อให้ความสัมพันธ์เริ่มต้นของไทยคำนวณจากเกณฑ์ภูมิรัฐศาสตร์ อุดมการณ์ และระยะทางเช่นเดียวกับอีก 59 รัฐ

---

### `W4-08-03` — ข้อมูลเริ่มต้น (เมือง, ฐานทัพ, บริษัท, NPC) เอนเอียงให้ไทยสูงสุดในโลก พร้อมเงื่อนไขลดกำลังรบเฉพาะไทยที่ขัดแย้งกันเอง

**ระดับความรุนแรง:** P0  
**ไฟล์:** `src/engine.js`, `src/geo_data.js`  
**บรรทัด:** `src/engine.js:805–807, 861–862, 890–896, 3082–3093, 5499, 8046–8048` และ `src/geo_data.js` (บรรทัด 1–2)

**หลักฐานจากโค้ดและการรัน `createInitialWorld(2026)`:**
- **จำนวนเมืองทั้งหมด 474 เมือง (60 รัฐ):** `TH` มี **26 เมือง** (มากที่สุดในโลก; รองลงมาคือ `CN`: 24, `US`: 19, `RU`: 19, `IN`: 17, `JP`: 12, `BR`: 12, `ID`: 11) — โดยใน `geo_data.js` มีพิกัด `cityGeo` ของ `TH` 26 แห่งตรงกัน
- **จำนวนฐานทัพทั้งหมด 121 แห่ง:** `TH` มี **8 แห่ง** (มากที่สุดในโลก; รองลงมาคือ `CN`: 4, `PK`: 4, `US`: 3, `RU`: 3, `JP`: 3) — ใน `geo_data.js` มี `campGeo` ของ `TH` 8 แห่ง
- **จำนวนบริษัทเริ่มต้น 50 แห่ง:** `TH` มี **4 แห่ง** (เท่ากับมหาอำนาจ `US`: 4, `CN`: 4 ขณะที่ `DE`, `RU`, `JP`, `IN`, `KR` มี 2 แห่ง)
- **จำนวน NPC เริ่มต้น 2,884 คน:** `TH` มี **102 คน** (มากที่สุดในโลก; รองลงมาคือ `CN`: 98, `US`: 92, `RU`: 84, `IN`: 83)
- **การปรับลดกำลังรบแบบ hardcode เฉพาะไทย:**
```javascript
// src/engine.js:890-896
        eq.tanks[st.primaryTank] = camp.stateId === 'TH' ? 110 : 160;
        eq.apcs[st.primaryAPC] = camp.stateId === 'TH' ? 160 : 220;
...
        eq.aircraft[st.primaryFighter] = camp.stateId === 'TH' ? 36 : 56;

// src/engine.js:5499
        submarines: stateCarriers.reduce((a, c) => a + (c.escorts?.SSN_Virginia || 0), 0) + (st.id === 'TH' ? 1 : 2),
```

**ผลกระทบ:** แม้มีการลดยุทโธปกรณ์ต่อฐานของ `TH` ลง แต่การมีฐานทัพถึง 8 แห่งและ 26 เมืองทำให้กำลังรบและฐานภาษี/ทรัพยากรรวมของไทยสูงเกินสัดส่วนจริงของประเทศขนาดกลางอย่างมาก และยังเป็นการใช้กติกาไม่สมมาตรระหว่างรัฐ

**คำแนะนำการแก้ไข:**
1. ปรับสมดุลจำนวนเมืองและฐานทัพใน `cityDefs`, `NEW_CITIES_V170`, `campDefs`, `NEW_CAMPS_V170` ให้สอดคล้องกับขนาดประเทศและ GDP/ประชากรจริง (เช่น ลดเมืองของ `TH` เหลือ 6–8 เมือง และฐานทัพ 2–3 แห่ง)
2. ลบเงื่อนไข `camp.stateId === 'TH'` และ `st.id === 'TH'` ออก แล้วคำนวณจำนวนยุทโธปกรณ์/เรือดำน้ำจากค่า `gdpB`, `policy` หรือ `tier` ของรัฐอย่างเป็นระบบเดียวกันทั้ง 60 รัฐ

---

### `W4-08-04` — Watchlist, Tracked Entities และรายงาน Chronicle วันแรกถูก Seed ด้วย `'TH'` เป็นหลัก

**ระดับความรุนแรง:** P1  
**ไฟล์:** `src/engine.js`  
**บรรทัด:** `497, 3340–3347, 5191–5199, 16571–16576`

**หลักฐานจากโค้ด:**
```javascript
// src/engine.js:497
watchlist: ['TH', 'CITY_TH_BKK', 'CSG_US_FORD'], // Default observer pinned items

// src/engine.js:3340-3347
    world.watchlistItems = [
      { kind: 'state', id: 'TH', note: 'ติดตามการพัฒนาเศรษฐกิจและกองทัพไทย' },
      { kind: 'city', id: 'CITY_TH_BKK', note: 'มหานครศูนย์กลางและคลังเสบียงหลัก' },
      { kind: 'city', id: 'CITY_TH_CNX', note: 'ศูนย์กลางภาคเหนือ' },
      { kind: 'carrier', id: 'CSG_US_FORD', note: 'ป้อมปราการลอยน้ำสหรัฐฯ' },
      { kind: 'npc', id: world.states.TH.positions.HEAD_OF_STATE, note: 'ผู้นำรัฐบาลไทย' },
      { kind: 'npc', id: world.states.TH.positions.SUPREME_COMMANDER, note: 'ผู้บัญชาการทหารสูงสุดไทย' }
    ];

// src/engine.js:5192-5198
      world.trackedEntities = [
        'state:TH',
        'army:ARMY_TH_1',
        'city:CITY_TH_BKK',
        'carrier:CSG_US_FORD',
        'ship:SHIP_TH_CHAKRI'
      ];

// src/engine.js:16571-16576
      generateSpecialChronicleReportV220(world, 'HISTORICAL_ANNALS', 'state:TH', rng);
      generateSpecialChronicleReportV220(world, 'CABINET_MINUTES', 'state:TH', rng);
      generateSpecialChronicleReportV220(world, 'ECONOMIC_BULLETIN', 'state:US', rng);
      generateSpecialChronicleReportV220(world, 'METROPOLIS_PULSE', 'city:CITY_TH_BKK', rng);
      generateSpecialChronicleReportV220(world, 'DIPLOMATIC_CABLE', 'state:CN', rng);
      generateSpecialChronicleReportV220(world, 'SHADOW_INTEL_DOSSIER', 'state:RU', rng);
```

**คำแนะนำการแก้ไข:**
- ตั้ง `watchlist`, `watchlistItems`, `trackedEntities` เป็นอาเรย์ว่าง `[]` ใน `createInitialWorld` เพื่อให้ผู้สังเกตการณ์เลือกปักหมุดเองอย่างอิสระ
- ใน `ensureChronicleV220` ให้สุ่มเลือกเป้าหมายรายงานจาก `rng.pick(Object.keys(world.states))` และ `rng.pick(Object.keys(world.cities))` แทนการ hardcode `state:TH` (ถึง 2 ฉบับ) และ `city:CITY_TH_BKK`

---

### `W4-08-05` — UI State Defaults และ Fallback เป็น `'TH'` กว่า 25 จุดใน `src/ui.js`

**ระดับความรุนแรง:** P1  
**ไฟล์:** `src/ui.js`  
**บรรทัด:** `40–63, 1530–1531, 4640, 8344, 8543, 8547, 8572, 9114, 9926, 10413, 11213, 11698, 11939` (และคีย์ `ASEAN_TH` ที่บรรทัด `37, 418`)

**หลักฐานจากโค้ด:**
```javascript
// src/ui.js:40-63
    dossierStateId: 'TH',
    dossierCityId: 'CITY_TH_BKK',
...
    navHistory: [
      { type: 'state', id: 'TH', label: '🇹🇭 ราชอาณาจักรไทย' },
      { type: 'city', id: 'CITY_TH_BKK', label: '🏙️ กรุงเทพมหานคร' },
      { type: 'carrier', id: 'CSG_US_FORD', label: '⚓ USS Gerald R. Ford' }
    ],
    selectedEditCityId: 'CITY_TH_BKK',
    selectedEditCampId: 'CAMP_TH_SARABURI',
...
    selectedEditStateId: 'TH',
...
    debugInspectUri: 'state:TH',

// src/ui.js:4640 (สร้างพันธมิตรใหม่)
    members: ['TH', 'US'],

// src/ui.js:8344, 8543, 8547, 9926, 10413, 11213, 11698 (ค่าเริ่มต้น/fallback ของแท็บต่างๆ)
    uiState.financeSelectedStateId = 'TH';
    uiState.migrationSelectedStateId = 'TH';
    uiState.legislationSelectedStateId = 'TH';
    uiState.shadowScandalStateId = 'TH';
    uiState.kinMovStateId = 'TH';
    const selStateId = uiState.needsSelectedStateId || 'TH';
    const selStateId = (uiState.partiesSelectedStateId && world.states[uiState.partiesSelectedStateId]) ? uiState.partiesSelectedStateId : 'TH';
```
นอกจากนี้ยังพบจุด fallback อื่นๆ ที่ `ui.js:1530-1531` (สร้างเมืองใหม่บนแผนที่), `8572` (สร้างรายงานพิเศษ), `9114` (`statesList[0]?.id || 'TH'`), และ `11939` (`'TH'`).

**คำแนะนำการแก้ไข:**
- เปลี่ยนค่าเริ่มต้นของ `uiState` ทุกจุดให้เป็น `null` หรือเลือกรัฐแรกที่ยังมีอยู่จริงแบบเป็นกลาง (เช่น `Object.keys(world.states).sort()[0]`) เมื่อเปิดแท็บนั้นครั้งแรก
- เปลี่ยน `navHistory` เริ่มต้นเป็น `[]` และ `btnNewAlliance` (`ui.js:4640`) ให้ใช้รัฐ 2 รัฐแรกจาก `Object.keys(world.states).sort().slice(0, 2)` หรือให้ผู้ใช้เลือกเอง
- เปลี่ยนชื่อคีย์ `ASEAN_TH` (`ui.js:37, 418`) เป็น `SEA` เพื่อความสะอาดของโครงสร้างโค้ด

---

### `W4-08-06` — Hardcoded Overrides เฉพาะเมือง `CITY_TH_NKI` (หนองคาย) และกลุ่มรายชื่อ `'TH'` ใน Engine

**ระดับความรุนแรง:** P1  
**ไฟล์:** `src/engine.js`  
**บรรทัด:** `8410, 8431–8433, 8460, 8494, 8601–8605, 8621, 8624, 8664, 8674–8676, 38417`

**หลักฐานจากโค้ด:**
```javascript
// src/engine.js:8601-8605
    if (city.port === undefined) city.port = isCoastal ? (city.tier <= 2 ? 5 : 4) : (city.id === 'CITY_TH_NKI' || /River|แม่น้ำ|โขง|เจ้าพระยา/i.test(city.regionName + ' ' + city.specialty) ? 3 : 0);
    if (city.rail === undefined) city.rail = city.id === 'CITY_TH_NKI' ? 5 : (city.tier <= 2 || arch === 'Logistics Hub' ? 4 : 3);
...
    if (city.strategicImportance === undefined) {
      city.strategicImportance = city.id === 'CITY_TH_NKI' ? 94 : clamp(...);
    }

// src/engine.js:8674-8676
    if (world.cities.CITY_TH_NKI) {
      const nkiLinks = ['CITY_TH_UDN', 'CITY_TH_KKN', 'CITY_TH_BKK', 'CITY_CN_KM', 'CITY_VN_HAN'].filter((id) => world.cities[id]);
      world.cities.CITY_TH_NKI.connectedCityIds = [...new Set([...nkiLinks, ...(world.cities.CITY_TH_NKI.connectedCityIds || [])])];
    }

// src/engine.js:8410 & 38417
    if (!st.tradePartners) st.tradePartners = (prof.tradePartners || ['US', 'CN', 'TH', 'EU', 'JP']).slice();
    const hubIds = ['SG', 'TH', 'US', 'DE', 'JP', 'AE', 'CH', 'NL']; // ย้ายฐานตั้งบริษัทข้ามชาติ v2.7.0
```

**ผลกระทบ:** เมืองหนองคายได้รับค่าโครงสร้างพื้นฐานและความสำคัญทางยุทธศาสตร์เทียบเท่าเมืองหลวง (`strategicImportance = 94`, `rail = 5`, `port = 3`, `logisticsHub = true`) ด้วยการเช็ค `city.id === 'CITY_TH_NKI'` โดยตรง ขณะที่เมืองชายแดน/ชุมทางรถไฟของประเทศอื่นไม่ได้รับสิทธิ์นี้ รวมถึง `hubIds` ใน v2.7.0 ที่ล็อกกลุ่มประเทศปลอดภัยสำหรับย้ายฐานบริษัทไว้ตายตัว

**คำแนะนำการแก้ไข:**
- ย้ายค่า `port`, `rail`, `strategicImportance`, `logisticsHub` ไปกำหนดในข้อมูลคุณสมบัติของเมือง (`cityDefs`/`NEW_CITIES_V170`) หรือคำนวณจาก `archetype === 'Border City' && archetype === 'Logistics Hub'`
- ใน `hubIds` (`38417`) ให้เลือกประเทศปลายทางแบบไดนามิกจากรัฐที่มี `stability >= 75 && gdpB >= 500 && !isAtWar` แทนรายชื่อตายตัว
- ใน `tradePartners` (`8410`) ให้คำนวณจากประเทศคู่ค้าที่มี GDP สูงสุดหรืออยู่ใกล้เคียงในภูมิภาคแทน `['US', 'CN', 'TH', 'EU', 'JP']`

---

### `W4-08-07` — Hardcoded Fallback `'TH'` ในฟังก์ชันสร้างเมือง รายงาน และเส้นทางชีวิต

**ระดับความรุนแรง:** P1  
**ไฟล์:** `src/engine.js`  
**บรรทัด:** `3398, 9920, 36957, 37027, 39411, 40621`

**หลักฐานจากโค้ด:**
```javascript
// src/engine.js:3398 (createCustomCity)
const stateId = opts.stateId || 'TH';

// src/engine.js:9920 (validateAndHealWorld)
const fallbackStateId = validStateIds[0] || 'TH';

// src/engine.js:36957 & 37027 (รายงาน v2.6.0)
const stId = (ev && ev.stateId) || 'TH';
let stId = 'TH';

// src/engine.js:39411 (computeLifePathScoresV270)
const stId = opts.stateId || person.stateId || 'TH';

// src/engine.js:40621 (รายงาน v2.7.0)
const stId = opts.stateId || 'TH';
```

**คำแนะนำการแก้ไข:** แทนที่ `'TH'` ทั้งหมดด้วย `Object.keys(world.states)[0]` หรือ `null` พร้อมตรวจสอบการมีอยู่ของรัฐก่อนใช้งาน

---

### `W4-08-08` — ชื่อกองทัพ เรือธง และตำแหน่งหัวหน้าพันธมิตรเริ่มต้นของ `'TH'` ถูกตั้งแยกต่างหาก

**ระดับความรุนแรง:** P2  
**ไฟล์:** `src/engine.js`  
**บรรทัด:** `796, 5105–5118, 5436–5492, 5537, 9173, 14173, 14220, 14380–14382`

**หลักฐานจากโค้ด:**
- `engine.js:5436–5442`: กำหนดเรือรบ 4 ลำเฉพาะ `st.id === 'TH'` (ร.ล.จักรีนฤเบศร พร้อม `F35C: 4`, ร.ล.ภูมิพลฯ, ร.ล.สิมิลัน, ร.ล.ช้าง) และ `engine.js:5459, 5473, 5488, 5491, 5537` กำหนดชื่อกองเรือ/กองทัพอากาศเฉพาะไทย ขณะที่รัฐอื่นส่วนใหญ่ใช้สูตรกลาง `${st.shortName} ...`
- `engine.js:9173, 14220`: กำหนด `ALLIANCE_ASEAN` ให้ `leaderId: 'TH'`
- `engine.js:796, 14380–14382`: กำหนด `ALLIANCE_INDO_GULF` (`['TH', 'IN', 'ME', 'AE', 'SG']`) ให้ `leaderId: 'TH'`

**คำแนะนำการแก้ไข:** ใช้เทมเพลตตั้งชื่อกองทัพ/เรือรบมาตรฐานเดียวกันทุกรัฐ หรือขยายข้อมูลชื่อเฉพาะให้ครอบคลุมทุกรัฐสำคัญ และในกลุ่มพันธมิตรให้คำนวณ `leaderId` จากรัฐสมาชิกที่มีอำนาจรวม/GDP สูงสุด หรือใช้ระบบหมุนเวียนแทนการล็อกที่ `'TH'`

---

### `W4-08-09` — Special-Case Country IDs อื่นๆ (`US`, `CN`, `RU`, `EU`, `MM`, `VN`) ในระบบ

**ระดับความรุนแรง:** P2  
**ไฟล์:** `src/engine.js`  
**บรรทัด:** `898, 2400, 5375, 5406, 8463, 8475–8476, 9165, 11120, 11199, 12938–13075, 31480`

**หลักฐานจากโค้ด:**
1. **Runtime Check ที่ควรอ่านจากคุณสมบัติรัฐ:**
   - `engine.js:31480`: `return /Socialist|Communist/i.test(st.governmentType + ' ' + st.politicalCulture) || st.id === 'CN' || st.id === 'VN'` — หาก `CN` หรือ `VN` เปลี่ยนระบอบการปกครองในเกม โค้ดนี้จะยังบังคับให้ถูกมองว่าเป็นสายสังคมนิยม/คอมมิวนิสต์ต่อไป
2. **Initial Data / Hardcoded Asymmetric Values:**
   - `engine.js:898`: `if (camp.stateId === 'US') eq.aircraft.B21_Raider = 8;` (แจกเครื่องบินทิ้งระเบิดล่องหนเฉพาะ `US` ในฐานทัพอากาศ)
   - `engine.js:8463, 8475–8476, 11120, 11199`: `MM` ถูก hardcode ค่าต่อต้าน/ความไม่สงบสูงเป็นพิเศษ (`regionalDissatisfaction = 72`, `dissidentNetwork = 68`, `militaryPlotLevel = 45`, `regionalResistance = 75`)
   - `engine.js:12938–13075`: ชุดโค้ดแยกสลายรัฐ `EU` ใน v2.1.0 (`delete world.states.EU` แล้วย้ายหน่วย/NPC ไป `DE`, `NL`, `FR`, ฯลฯ) ซึ่งทำงานเฉพาะตอน initialize โลก
   - `engine.js:2400, 5375, 5406, 8430–8433, 8494, 9165`: รายชื่อประเทศเฉพาะสำหรับตั้งชื่อเรือบรรทุกเครื่องบิน/เรือพิฆาต (`US`, `CN`) และกลุ่ม tier อุตสาหกรรม/อวกาศ (สะท้อนข้อมูลตั้งต้นปี 2026)

**คำแนะนำการแก้ไข:** เปลี่ยนบรรทัด `31480` ให้อ่านจาก `st.regimeCategory` และ `st.governmentType` เท่านั้น ส่วนข้อมูลตั้งต้นของ `MM` และ `US` ควรย้ายไปเก็บในตาราง `stateConfigs` เพื่อไม่ให้ปะปนในฟังก์ชันตรรกะ

---

### `W4-08-10` — การตรวจสอบ Forced / Scripted Emergence vs 100% Organic Condition-Driven

**ระดับความรุนแรง:** P2  
**ไฟล์:** `src/engine.js`  
**บรรทัด:** `7698–7700, 9856, 12093–12130, 18021, 39981, 40769–40870`

**ผลการตรวจสอบ:**
- **ส่วนที่ผ่านเกณฑ์ Organic 100%:**
  - `runAutonomousFullAgencyCycleV271` (`40769+`): ตรวจสอบงบประมาณ (`treasuryB`), สถานะสงคราม, คู่แค้น (`relations.score`), คูลดาวน์ และขีดจำกัดต่อเดือนอย่างสมมาตรทุกรัฐ
  - `runNaturalAntiSnowballCycle` (`12093–12130`): ไม่มีการหักค่าพลังแบบ flat nerf แต่ใช้แรงต้านธรรมชาติเมื่อรัฐมีเมือง `>= 18` หรือ `potTotal >= 24000` (เพิ่ม `borderTension` ของเพื่อนบ้าน และเพิ่มแรงเสียดทานของขั้วอำนาจภายใน)
  - `runDynamicEventsCycleV170` (`9856–9892`): เช็ค `world.tick % 180 === 0 && rng.chance(0.18)` โดยต้องมี `activeWarsCount >= 2` จึงจะเกิดวิกฤตน้ำมันโลก
- **จุดที่พบการบังคับ (`forced` / `force`) หรือตัวพยุงอัตโนมัติในระดับ Production:**
  1. `engine.js:18021`:
     ```javascript
     if (rng.chance(0.55)) {
       startSummitV230(world, stA.id, stB.id, 'PEACE_TREATY', { forced: true });
     ```
     เมื่อสนธิสัญญาหยุดยิง (`CEASEFIRE`) หมดอายุ ระบบทอยโอกาส 55% แล้วส่ง `{ forced: true }` เพื่อบังคับเปิดโต๊ะเจรจาสันติภาพถาวรทันทีโดยข้ามการประเมินเงื่อนไขความพร้อมของทั้งสองรัฐ
  2. `engine.js:39981`: ใน `applyMidLifeSwitchV270` เมื่อ NPC ถูกบีบออกจากตำแหน่ง (`_forcedOutV270 = true`) มีการเรียก `foundCompanyV270(..., { force: true })` เพื่อข้ามเกณฑ์ `unmetPct >= 15`
  3. `engine.js:7698–7700`: ใน `runEconomyCycle` รัฐที่ไม่มีสงครามและ `warExhaustion < 20` จะได้รับ `stability +0.6` (ถ้า `< 70`) และ `approval +0.4` (ถ้า `< 65`) อัตโนมัติทุกเดือน ซึ่งช่วยพยุงรัฐสันติไม่ให้ล่มสลายจากวิกฤตภายในได้ง่าย

**คำแนะนำการแก้ไข:**
- ใน `18021` ควรเปลี่ยนจาก `{ forced: true }` เป็นการประเมินคะแนนความพร้อมเจรจาสันติภาพ (`warExhaustion`, `treasuryB`, ความเห็นผู้นำ) แทนการทอย 55% แบบบังคับเปิดโต๊ะเจรจา
- ใน `39981` ให้ตรวจสอบความต้องการตลาดจริง (`topNeed.unmetPct >= 15` และทุนส่วนตัวของ NPC) แทน `{ force: true }`

---

## สรุปจำนวนความถี่ที่พบจากการสแกนโค้ดทั้งหมด (v2.7.1)

- **`src/engine.js`:** พบ match ของ `('TH'|"TH"|playerStateId|isPlayer|isAI|humanPlayer|protagonist|_TH_|TH_)` รวม **213 จุด** (แบ่งเป็นข้อมูล/ตัวแปรไทย-default-player ประมาณ ~115 จุด และป้ายภาษาไทย `_TH_` / `LABELS_TH_` ที่ไม่ใช่อคติ ~98 จุด) และเงื่อนไขเช็ค country ID พิเศษรวม **39 จุด**
- **`src/ui.js`:** พบ match ของ `'TH'`, `playerStateId`, `ASEAN_TH` รวม **33 จุด** (เป็น UI default/fallback ที่ต้องแก้ไข ~25 จุด)
- **`src/geo_data.js`:** พบ `TH` ใน `cityGeo` **26 เมือง** และ `campGeo` **8 แห่ง** (ตรงกับ `engine.js`)
