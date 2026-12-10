# รายงานตรวจสอบโค้ดเชิงลึก (Audit W2-10): ผู้ประกอบการ บริษัท 16 เซกเตอร์ตลาด และเส้นทางชีวิตคนรุ่นใหม่ (V2.7.0)

- **รหัสผู้ตรวจ:** Auditor W2-10 (Entrepreneurs, Companies, 16 Market Sectors & Next-Gen Life Paths)
- **โปรเจกต์เป้าหมาย:** World 2026 v2.7.1 (`/working_dir/c_e0709140ac013b10/world2026_dev/src/engine.js`)
- **วันที่ตรวจสอบ:** 2026-12-10
- **โหมดการทำงาน:** Read-Only Static & Empirical Audit (จำลองจริง 5 ปี / 1,825 ticks ด้วย `seed = 202611717` ในหน่วยความจำ ไม่แก้ไขไฟล์ต้นฉบับ)
- **ขอบเขตที่ตรวจสอบ (`src/engine.js`):**
  1. V2.7.0 Chronicle Attribution & Entity Resolution (`L37109–37777`)
  2. V2.7.0 16 Market Sectors, Entrepreneurship, Company Founding, Lifecycle, Succession & Risk (`L37778–39464`)
  3. V2.7.0 Next-Gen Youth Cohort (อายุ 18–22), Education, Conversion to NPCs, 8 Life Paths, Politics Ladder & Wrappers (`L39465–40762`)
- **เลนส์หลักในการประเมิน:** 100% Organic & Natural Emergence และ 100% Strict Neutrality

---

## สรุปภาพรวมผลการตรวจสอบ

| ระดับความรุนแรง | จำนวน | รหัสรายการ |
|---|---:|---|
| **P0 (Critical)** | 4 | `W2-10-01`, `W2-10-02`, `W2-10-03`, `W2-10-04` |
| **P1 (High)** | 4 | `W2-10-05`, `W2-10-06`, `W2-10-07`, `W2-10-08` |
| **P2 (Medium)** | 4 | `W2-10-09`, `W2-10-10`, `W2-10-11`, `W2-10-12` |
| **P3 (Low)** | 1 | `W2-10-13` |
| **รวมทั้งหมด** | **13** | `W2-10-01` – `W2-10-13` |

---

## รายละเอียดผลการตรวจสอบทั้งหมด (W2-10-01 ถึง W2-10-13)

### W2-10-01 — 9 จาก 16 เซกเตอร์ตลาดไม่เคยเกิดบริษัทเลย (0%) และ 3 เซกเตอร์ครองตลาด 91.8% จากการอ่านฟิลด์ที่ไม่มีอยู่จริงใน Schema ของรัฐ

- **Severity:** `P0`
- **Category:** Market Sector Demand / Schema Mismatch / Organic Emergence
- **Location:** `src/engine.js:37779, 37790, 37821, 37852, 37862, 37893, 37903–37905, 37931, 38405`
- **Evidence & Root Cause:**
  1. ฟังก์ชัน `computeStateNeedsV270` อ้างอิงชื่อฟิลด์ที่ **ไม่มีอยู่จริง (`undefined`)** บนออบเจ็กต์รัฐ (`st`) ถึง 8 จุด ทำให้ตัวแปรตกลงไปใช้ค่า fallback ตายตัวแทนสภาพจริงของโลก:
     - `ENERGY` (`L37779`): อ่าน `sr.gas` → `undefined` (schema จริงที่ `L4033–4041` มีเฉพาะ `oil, semiconductors, rareEarths, foodGrain`) → `sr.gas ?? 50` คงที่ 50 เสมอ
     - `FOOD` (`L37790`): อ่าน `sr.food` → `undefined` (ชื่อฟิลด์จริงคือ `sr.foodGrain`) → ตกค่าคงที่ `60` เสมอ ไม่ว่ารัฐจะผลิตอาหารได้ 97 หรือ 20
     - `DEFENSE_EQUIPMENT` (`L37821`): อ่าน `mr.overall` → `undefined` (ชื่อฟิลด์จริงบน `st.militaryReadiness` คือ `mr.overallScore`) → ตกค่าคงที่ `70`
     - `HOUSING_REFUGEE_SERVICES` (`L37852`): อ่าน `mig.internallyDisplacedM` → `undefined` (ชื่อฟิลด์จริงบน `st.migrationV230` คือ `mig.displacedInternalM`) → ผู้พลัดถิ่นในประเทศเป็น `0` เสมอ
     - `HEALTH` (`L37862`): อ่าน `st.livingStandard` → `undefined` (ไม่มีฟิลด์นี้บน `st`) → ตกค่าคงที่ `70`
     - `GREEN_ENERGY` (`L37893`): อ่าน `sr.cleanEnergy` → `undefined` → ตกค่าคงที่ `45`
     - `CYBER_INFO_SECURITY` (`L37903–37905`): อ่าน `st.techBranches.cyber` → `undefined` (ใน `st.techBranches` มีเฉพาะ `general, aerospace, landSystems, navalEngineering, electronics, radarSensors, missiles, engines, materials, softwareAvionics, roboticsUav, communications, manufacturing` และใช้สเกล `20–96` ไม่ใช่ `1–5`) ส่งผลให้ `cyberLv` ตกค่าคงที่ `2` เสมอ และ `(6 - Math.min(5, 2)) * 8 = 32` บวกฐาน `28` ทำให้ `CYBER_INFO_SECURITY` มี **พื้นขั้นต่ำถาวรอยู่ที่ 60/100 ทุกรัฐทั่วโลก**
     - `MEDIA_ENTERTAINMENT` (`L37931` และ `L39439`): อ่าน `st.politicalPressures?.mediaControl` → `undefined` → ตกค่าคงที่ `35`
  2. ใน `findBestEntrepreneurOpportunityV270` (`L38405`) ประเมินเฉพาะ **Top 3 unmet needs** ของรัฐเท่านั้น (`const limit = Math.min(3, topHomeNeeds.length)`) เมื่อ `CYBER_INFO_SECURITY` (พื้น 60), `FINANCE_CREDIT`, และ `CONSUMER_GOODS` ครอง Top 3 เกือบทุกรัฐ เซกเตอร์อื่นจึงแทบไม่ถูกนำไปประเมินเลย
  3. **ผลทดสอบจำลองจริง 5 ปี (1,825 ticks, `seed=202611717`):**
     - `CYBER_INFO_SECURITY`: ก่อตั้ง **110 บริษัท (47.4%)** (`avgInt=69.6, range=[60,100]`)
     - `FINANCE_CREDIT`: ก่อตั้ง **53 บริษัท (22.8%)** (`avgInt=70.2`)
     - `CONSUMER_GOODS`: ก่อตั้ง **50 บริษัท (21.6%)** (`avgInt=63.5`)
     - **รวม 3 เซกเตอร์แรก = 213 จาก 232 บริษัทที่นับได้ (91.8%)**
     - **9 เซกเตอร์มีจำนวนบริษัทที่ก่อตั้ง = 0 (0.0%):** `FOOD`, `RARE_EARTHS`, `LOGISTICS_SHIPPING`, `RECONSTRUCTION`, `HOUSING_REFUGEE_SERVICES`, `HEALTH`, `AI_TECH_EDUCATION`, `CONSTRUCTION_INFRA`, `MEDIA_ENTERTAINMENT` (ไม่มี NaN ในทั้ง 16 เซกเตอร์)
- **Domino Impact:** ตลาดเศรษฐกิจโลกไม่สะท้อนวิกฤตจริง (เช่น ภัยแล้ง/อาหารขาดแคลน/ผู้ลี้ภัย/บูรณะหลังสงคราม/สาธารณสุข) บริษัทเกิดใหม่เกือบทั้งหมดกลายเป็นบริษัทไซเบอร์ การเงิน และค้าปลีก ส่งผลให้ระบบ Supply Coverage, ข่าว Chronicle และน้ำหนักสายอาชีพคนรุ่นใหม่ (`topNeed`) เอียงไปที่ `CYBER_INFO_SECURITY` แทบทุกประเทศ
- **Recommended Fix:**
  1. แก้การอ่านฟิลด์ให้ตรง schema จริงทั้งหมด: `sr.foodGrain` (แทน `sr.food`), `sr.oil` (หรือเฉลี่ยกับ `c.energy` ของเมือง แทน `sr.gas`), `mr.overallScore` (แทน `mr.overall`), `mig.displacedInternalM` (แทน `mig.internallyDisplacedM`), ค่าเฉลี่ย `c.health`/`c.development` ของเมือง (แทน `st.livingStandard`), `st.techBranches.softwareAvionics` + `st.techBranches.communications` แบบ normalize สเกล `0–100` (แทน `techBranches.cyber` สเกล 1–5), และคำนวณ `mediaControl` จาก `regimeCategory`/`ideologicalPolarization`/`publicUnrest`
  2. ปรับ `findBestEntrepreneurOpportunityV270` ให้คัดเลือกจาก Top 6–8 needs (หรือใช้ Softmax ตาม `intensity * 0.6 + unmetPct * 0.4` ร่วมกับความถนัดเฉพาะทางของ NPC) เพื่อให้ครบทั้ง 16 เซกเตอร์อย่างเป็นธรรมชาติ

---

### W2-10-02 — เพดาน `world.youthV270.length < 400` ในลูปรายปีทำให้ระบบสร้างเยาวชนรุ่นใหม่ตายถาวร (Generational Starvation)

- **Severity:** `P0`
- **Category:** Youth Pipeline / Generational Starvation
- **Location:** `src/engine.js:39345–39350, 40172`
- **Evidence & Root Cause:**
  - ใน `spawnYouthRecordV270` (`L39346–39350`) มีโค้ดตั้งใจจะ evict รายการเยาวชนที่แปลงเป็น NPC แล้ว (`convertedNpcId`) เมื่ออาเรย์แตะ 400:
    ```js
    if (world.youthV270.length >= 400) {
      const convIdx = world.youthV270.findIndex((y) => y && y.convertedNpcId);
      if (convIdx !== -1) world.youthV270.splice(convIdx, 1);
      else world.youthV270.shift();
    }
    ```
  - แต่ผู้เรียกหลักใน `runAnnualLifePathAndYouthCycleV270` (`L40172`) กลับใส่เงื่อนไขหยุดลูปไว้ก่อนจะเรียก `spawnYouthRecordV270`:
    ```js
    for (let sIdx = 0; sIdx < liveStates.length && world.youthV270.length < 400; sIdx++) {
    ```
  - และไม่มีจุดใดใน `runAnnualLifePathAndYouthCycleV270` ที่ลบเยาวชนซึ่งแปลงเป็น NPC แล้ว (`y.convertedNpcId !== null`) ออกจาก `world.youthV270`
  - จากการจำลอง 5 ปี มีเยาวชนสะสม 157 คน (แปลงแล้ว 54 คน + ยังไม่แปลง 103 คน) หรือเพิ่มสุทธิ ~26.6 คน/ปี ดังนั้นภายใน ~14–15 ปี `world.youthV270.length` จะแตะ 400 (โดยทั้งหมดจะทยอยกลายเป็น `convertedNpcId !== null` ภายใน 7 ปีถัดมา) และเงื่อนไข `world.youthV270.length < 400` จะเป็น `false` ถาวร ทำให้ `spawnYouthRecordV270` **ไม่ถูกเรียกอีกเลยตลอดไป**
- **Domino Impact:** ในเกมระยะยาว (>15 ปี) เยาวชนรุ่นใหม่จะสูญพันธุ์ 100% ระบบเลือกเส้นทางชีวิต 8 สาย (`LIFEPATH`), การผลิตทายาทตระกูลรุ่นใหม่ และคลื่นคนรุ่นใหม่เข้าสู่พรรค/กองทัพ/ธุรกิจจะหยุดชะงักถาวร
- **Recommended Fix:**
  1. แยกการนับเพดานเป็น **active (unconverted) youths** เช่น `activeYouthCount < 400` แทน `world.youthV270.length < 400`
  2. ก่อนเข้าลูปสร้างเยาวชนรายปีใน `runAnnualLifePathAndYouthCycleV270` ให้ย้ายหรือตัดเยาวชนที่ `convertedNpcId` ถูกแปลงมานานเกิน 1–2 ปี (เก็บสถิติสรุปหรือ archive แยกต่างหาก) เพื่อไม่ให้ซากประวัติเก่ามากินโควตาเยาวชนที่ยังมีชีวิตอยู่ในวัยเรียน

---

### W2-10-03 — `convertYouthToNpcV270` สูญเสียชื่อ-นามสกุลและอัตลักษณ์ตระกูล 100%, เขียน `ideology`/`charisma` ผิด Schema และไม่ผูกความสัมพันธ์กลับไปยังพ่อแม่

- **Severity:** `P0`
- **Category:** Youth-to-NPC Conversion / Data Integrity
- **Location:** `src/engine.js:1181–1270, 39358–39366, 39762–39834`
- **Evidence & Root Cause:**
  1. **ชื่อและนามสกุลถูกเขียนทับทิ้ง 100%:** `convertYouthToNpcV270` (`L39768–39775`) เรียก:
     ```js
     const newNpc = generateContextualNPC(world, rng, {
       stateId: st.id, age: Math.max(18, youth.age || 22),
       name: youth.name, track: 'civilian', occupationTrack: 'civilian', positionId: 'CADET_TRAINEE'
     });
     ```
     แต่ `generateContextualNPC` (`L1181–1298`) **ไม่ได้อ่าน `opts.name` หรือ `opts.occupationTrack` เลย** และยังสร้าง `firstName`/`lastName` ใหม่จาก `NAME_POOLS` รวมถึงไม่ส่ง `opts.gender: youth.gender` เข้าไปด้วย ผลจาก soak 5 ปี: เยาวชนที่แปลงเป็น NPC ที่ยังมีชีวิต **50 จาก 50 คน (100%) มีชื่อไม่ตรงกับ `youth.name`** (เช่น `YTH_V270_2` ชื่อ `ชยพล Parker` แปลงเป็น `Layla Kensington`, `YTH_V270_3` ชื่อ `พิมพ์ชนก Zhu` แปลงเป็น `Haoran Wu`) ทำให้นามสกุลหลุดจากตระกูล (`world.dynasties[stateId_lastName]`)
  2. **สืบทอด `ideology` และ `charisma` ผิดฟิลด์:**
     - `generateContextualNPC` (`L1260–1270`) เก็บ `ideology` ไว้ที่ `npc.personality.ideology` (ไม่ใช่ `npc.ideology`) และ **ไม่มีฟิลด์ `npc.personality.charisma` หรือ `npc.personality.opportunism`**
     - `spawnYouthRecordV270` (`L39364`) อ่าน `parent1.ideology` (ได้ `undefined` เสมอ) และ `p1Pers.charisma` (ได้ `undefined` → default 58 เสมอ)
     - `convertYouthToNpcV270` (`L39781`) เขียน `newNpc.ideology = youth.traits.ideology` โดยไม่ซิงก์เข้า `newNpc.personality.ideology`
  3. **ความสัมพันธ์พ่อแม่-ลูกเป็นแบบทางเดียว (One-way):** `convertYouthToNpcV270` (`L39811–39828`) เพิ่ม `relationships` จากลูกไปหาพ่อแม่ แต่ **ไม่เพิ่ม `newNpc.id` ลงใน `pNpc.kinV250.children` / `pNpc.kinV250.childrenIds`** และไม่เพิ่มความสัมพันธ์กลับจากพ่อแม่ไปหาลูก
  4. **ไม่ตรวจสอบ `world._stateBuckets`:** NPC ใหม่ไม่ได้อัปเดตเข้า `world._stateBuckets[st.id].npcs` หาก cache ถูกสร้างไว้แล้วใน tick นั้น
- **Domino Impact:** ชีวประวัติเยาวชนใน UI ไม่ตรงกับตัวละคร NPC จริงที่เกิดในโลก, ระบบตระกูล (`ensureDynastyTracking`) ไม่นับทายาทที่โตแล้วเข้าตระกูลเพราะนามสกุลเปลี่ยน, และความเชื่อมโยงอุดมการณ์/เสน่ห์ข้ามรุ่นไม่ทำงานจริงตามพันธุกรรม
- **Recommended Fix:**
  1. หลังเรียก `generateContextualNPC` (โดยส่ง `gender: youth.gender` ไปด้วย) ให้ตั้งค่า `newNpc.name`, `newNpc.firstName`, `newNpc.lastName`, `newNpc.occupationTrack` จาก `youth` อย่างถูกต้อง และซิงก์ `newNpc.personality.ideology = newNpc.ideology = youth.traits.ideology`
  2. แก้ `spawnYouthRecordV270` ให้อ่าน `parent1.personality?.ideology || parent1.ideology` และคำนวณ `charisma` จากฟิลด์ที่มีจริง (หรือเพิ่ม `charisma` ใน `generateContextualNPC`)
  3. อัปเดต `pNpc.kinV250.childrenIds` และ `pNpc.relationships` ฝั่งพ่อแม่แบบสองทางเมื่อลูกโตเป็น NPC

---

### W2-10-04 — ละเมิดหลัก Strict Neutrality: ฝัง `'TH'` / `world.states.TH` แบบ Hardcode และใช้ `.find()` / Insertion-Order Iteration ที่เอนเอียงเข้าไทยและรัฐต้นตาราง

- **Severity:** `P0`
- **Category:** Strict Neutrality Violation / Systemic Index-0 Bias
- **Location:** `src/engine.js:37366, 38417, 39235, 39375–39379, 39411, 39710, 40189–40201, 40293, 40604, 40621, 40629, 40666`
- **Evidence & Root Cause:**
  จากการตรวจสอบพบว่า `Object.keys(world.states)[0]` คือ `'TH'` และระบบ V2.7.0 มีการละเมิดความเป็นกลางทั้งแบบ **Hardcode `'TH'`** และแบบ **Implicit Index-0 Bias** รวม 12 จุด:
  1. **Hardcode `world.states.TH` / `'TH'` (7 จุด):**
     - `L37366` (`resolveActorForChronicleV270`): `st = world.states.TH || world.states.US || Object.values(world.states).find(...)` → เหตุการณ์ที่ไม่มี `stateId` ถูกผูกตัวละครของไทยเป็นค่าเริ่มต้น
     - `L38417` (`findBestEntrepreneurOpportunityV270`): `const hubIds = ['SG', 'TH', 'US', 'DE', 'JP', 'AE', 'CH', 'NL'];` → ฝังรายชื่อ 8 ประเทศศูนย์กลางตายตัวรวม `'TH'`
     - `L39411` (`computeLifePathScoresV270`): `const stId = opts.stateId || person.stateId || 'TH';`
     - `L40293` (`applyLinkNeedsCareerWeightsV270`): `const st = world.states.TH || Object.values(world.states).find(...)`
     - `L40604` (`getChronicleDeepReportV220` wrapper): `world?.states?.[ev.stateId] || world?.states?.TH || ...`
     - `L40621` & `L40629` (`generateSpecialChronicleReportV220` wrapper): `const stId = opts.stateId || 'TH';` และ `st ? st.id : 'TH'`
  2. **Implicit Index-0 (`'TH'`) Bias จาก `.find()` และ Insertion Order (5 จุด):**
     - `L39235` (`runMonthlyEntrepreneurAndLifecycleV270` relocation): `const safeSt = Object.values(world.states).find((s) => s && !s.isExiled && s.id !== target.stateId && (s.stability || 70) >= 68);` → ในการจำลอง 5 ปี **100% ของบริษัทย้ายฐาน (`relocDests: { TH: 2 }`) ถูกย้ายเข้าไทยทั้งหมด!**
     - `L39710` (`decideLifePathV270` — `EMIGRATE`): `const safeSt = Object.values(world.states || {}).find((s) => s && !s.isExiled && s.id !== person.stateId && (s.stability || 70) >= 70);` → ผู้อพยพจากทุกประเทศที่ไม่ใช่ไทยจะถูกส่งเข้า `'TH'` 100% เสมอ!
     - `L40666` (`ensureWorldSystemsV270` bootstrap): `for (let i = 0; i < Math.min(24, liveStates.length) && world.youthV270.length < 24; i++)` → มีเพียง **24 รัฐแรก** จาก 60 รัฐ (เริ่มจาก `TH, US, CN, ...`) ที่ได้เยาวชนเริ่มต้น ส่วนอีก 36 รัฐหลังเริ่มที่ `0` คน
     - `L40189–40201` (`runAnnualLifePathAndYouthCycleV270`): วน `for (const k in world.npcs)` ตั้งแต่ตัวแรกแล้ว `break` เมื่อ `lpAssigned >= 16 && polStepped >= 30` → เนื่องจาก `world.npcs` เรียงตามลำดับรัฐที่สร้าง (`TH, US, CN, ...`) นักการเมืองและคนรุ่นใหม่ของรัฐต้นตารางจึงได้เลื่อนขั้นบน `politicsLadder` ทุกปี ขณะที่รัฐลำดับท้ายๆ ถูก starvation
     - `L39375–39379` (`spawnYouthRecordV270`): ฝังชื่อต้นภาษาไทยล้วนสำหรับเยาวชนทั้ง 60 ประเทศ (รายละเอียดเพิ่มใน `W2-10-12`)
- **Domino Impact:** ขัดต่อเป้าหมายแกนหลักของเกม (100% Strict Neutrality, ไม่มีตัวเอก) โดยไทยและกลุ่มรัฐต้นตารางได้รับเงินทุนย้ายฐาน, บุคลากรอพยพ, เยาวชนเริ่มต้น, และการไต่บันไดการเมืองสูงกว่ารัฐอื่นในโลกอย่างไม่เป็นธรรม
- **Recommended Fix:**
  1. ลบการอ้างอิง `world.states.TH` / `'TH'` ทั้งหมด ใช้การเลือกแบบ organic (เช่น ส่ง `null` หากไม่ระบุรัฐ, หรือคัดเลือกด้วย `rng` จากรัฐที่ผ่านเกณฑ์จริง)
  2. เปลี่ยน `.find()` ใน `EMIGRATE` (`L39710`) และ `relocateCompanyV270` (`L39235`) เป็นการกรองรัฐที่ปลอดภัย (`!s.isExiled && stability >= 68 && getWarsOf(world, s.id).length === 0`) แล้วเลือกแบบถ่วงน้ำหนักตาม GDP/เสถียรภาพ/ความใกล้เคียงภูมิภาคด้วย `rng`
  3. ใช้ rotating cursor (เหมือน `evalCursor`/`switchCursor`) ใน `runAnnualLifePathAndYouthCycleV270` (`L40189`) และสุ่มกระจายเยาวชนเริ่มต้นให้ครบหรือทั่วถึงทั้ง 60 รัฐใน `ensureWorldSystemsV270`

---

### W2-10-05 — เรียก `foundPartyV260` ผิดพารามิเตอร์ 3 จุด ทำให้ผู้ประกอบการและนักการเมืองตั้งพรรคไม่ได้ตามที่ออกแบบ (สุ่มอุดมการณ์และหัวหน้าพรรคมั่ว)

- **Severity:** `P1`
- **Category:** Cross-System API Mismatch / Politics & Business Integration
- **Location:** `src/engine.js:32155, 32187–32192, 38650–38657, 39589–39599, 40006–40013`
- **Evidence & Root Cause:**
  - นิยามจริงของ `foundPartyV260` (`L32155`) คือ:
    ```js
    function foundPartyV260(world, stateId, archetypeId = null, opts = {})
    ```
  - แต่โค้ด V2.7.0 ทั้ง 3 จุดส่งออบเจ็กต์ `opts` ไปเป็นอาร์กิวเมนต์ตัวที่ 3 (`archetypeId`) โดยไม่ส่งตัวที่ 4:
    1. `foundCompanyV270` (`L38651`): `foundPartyV260(world, st.id, { foundedBy: 'BUSINESS_TYCOON', founderNpcId: founder.id, archetype: 'BUSINESS_TECHNOCRAT', rng });`
    2. `enrollNpcInPartyPoliticsV270` (`L39590`): `foundPartyV260(world, st.id, { foundedBy: 'PARLIAMENTARY_SPLIT', founderNpcId: npc.id, rng });`
    3. `executeMidLifeSwitchV270` (`L40007`, `TYCOON_TO_PARTY_FOUNDER`): `foundPartyV260(world, st.id, { foundedBy: 'BUSINESS_TYCOON', founderNpcId: npc.id, archetype: 'BUSINESS_TECHNOCRAT', rng });`
  - ผลคือภายใน `foundPartyV260`: `opts` กลายเป็น `{}` (ค่า default), `opts.founderNpcId` และ `opts.foundedBy` หายไปทั้งหมด, ส่วน `chosenArch` ได้ค่าเป็น Object ซึ่งไม่ตรงกับ `PARTY_ARCHETYPES_V260` จึงถูกสุ่มใหม่!
  - นอกจากนั้นค่า `'BUSINESS_TYCOON'` และ `'PARLIAMENTARY_SPLIT'` ที่ V2.7.0 ส่งมา **ไม่อยู่ใน `validFounders`** (`L32191`: `['POPULIST_OUTSIDER', 'SPLIT', 'HOUSE_BACKED', 'MILITARY_BACKED', 'MOVEMENT_WING', 'REBORN', 'RANDOM_NEW', 'LEGACY_FACTION']`) ด้วย
  - **ผลยืนยันจากการรันจริง:** เรียก `Engine.foundPartyV260(world, lowSt.id, { foundedBy: 'BUSINESS_TYCOON', founderNpcId: 'NPC_1041', archetype: 'BUSINESS_TECHNOCRAT' })` → ได้พรรค `{ archetype: 'MILITARY_BACKED', foundedBy: 'RANDOM_NEW', leaderId: 'NPC_1043' }` (ไม่ใช่ `BUSINESS_TECHNOCRAT` และไม่ใช่ `NPC_1041` เป็นหัวหน้าพรรค!)
- **Domino Impact:** มหาเศรษฐีเจ้าสัวที่ตั้งพรรค (`TYCOON_TO_PARTY_FOUNDER` เกิด 15 ครั้งใน 5 ปี) หรือดาวรุ่งสายการเมืองที่แยกตัวตั้งพรรคเล็ก (`microPartiesFounded = 3`) ไม่ได้เป็นหัวหน้าพรรคที่ตนเองตั้ง และได้พรรคสายทหารหรือสายสุ่มมั่วๆ แทนพรรคกลุ่มทุน/พรรคแยกตัว
- **Recommended Fix:**
  1. แก้การเรียกทั้ง 3 จุดให้ส่งครบ 4 อาร์กิวเมนต์ เช่น `foundPartyV260(world, st.id, 'BUSINESS_TECHNOCRAT', { foundedBy: 'HOUSE_BACKED', founderNpcId: npc.id, rng })` (หรือเพิ่ม `'BUSINESS_TYCOON'` และ `'PARLIAMENTARY_SPLIT'` ลงใน `validFounders` ของ `foundPartyV260` และรองรับการ overload กรณี `typeof archetypeId === 'object'`)

---

### W2-10-06 — บั๊กการสืบทอด CEO, CEO ต่างชาติ/เกษียณ/หายไปจากระบบ และการย้ายบริษัทดึงตัวประมุขรัฐเดิมข้ามประเทศ

- **Severity:** `P1`
- **Category:** Founder/CEO Succession & State Integrity
- **Location:** `src/engine.js:2649, 38416–38442, 38710–38785, 38990–39034`
- **Evidence & Root Cause:**
  1. **Fallback สุดท้ายแต่งตั้ง NPC ต่างชาติเป็น CEO (`L38739–38748`):** ใน `ensureCompanyCeoAliveV270` ขั้นที่ 4:
     ```js
     // 4. Last fallback: any alive NPC in world
     if (!nextCeo && world.npcs) {
       for (const k in world.npcs) {
         const n = world.npcs[k];
         if (n && n.alive) { nextCeo = n; break; }
       }
     }
     ```
     ไม่ตรวจ `n.stateId === comp.stateId` และไม่ตรวจ `!n.retired` (ทั้งที่ขั้นที่ 1 `heirIds` `L38721` ก็ไม่ตรวจ `stateId` เช่นกัน) ทำให้สามารถดึงตัวละครจากต่างรัฐ (เช่น `'TH'` ซึ่งอยู่ต้นตาราง `world.npcs`) หรือคนเกษียณมาเป็น CEO ข้ามประเทศได้
  2. **ปล่อยให้ CEO เกษียณค้างตำแหน่ง (`L38713`):** `if (curCeo && curCeo.alive) return curCeo;` ไม่ตรวจ `!curCeo.retired` ทำให้พบ `RETIRED CEO` ค้างอยู่ในเกมจริง (`COMP_V270_UA_239`, `ceo = NPC_3385`)
  3. **ตั้งบริษัทข้ามแดนทิ้ง CEO ต่างรัฐ (`L38416–38442`, `L38578`):** เมื่อผู้ประกอบการก่อตั้งบริษัทในต่างประเทศ (`isAbroad: true`), `foundCompanyV270` ตั้ง `newComp.stateId = st.id` (เช่น `SG`, `JP`) แต่ `founder.stateId` ยังคงเป็นรัฐเดิม (`TR`, `AR`, `PK`) จาก soak 5 ปีพบ **7 บริษัทมี `ceo.stateId !== comp.stateId`** (เช่น `COMP_V270_SG_62` CEO อยู่ `TR`, `COMP_V270_SG_131..133` CEO อยู่ `AR`, `COMP_V270_JP_213/223` CEO อยู่ `PK`)
  4. **บริษัทไร้ CEO (`ceoId = null` / NPC ถูกลบ):** จาก soak 5 ปีพบ **4 บริษัทที่ `world.npcs[c.ceoId]` เป็น `undefined`** (`COMP_V270_ES_31`, `COMP_V270_NG_34`, `COMP_V270_NO_189` มี `ceoId = null` จาก `L2649` ระหว่างรอรอบเดือน `t % 30 === 27`, และ `COMP_V270_AE_75` ที่ `ceoId = NPC_2821` ถูกลบออกจาก `world.npcs`)
  5. **`relocateCompanyV270` ลักพาตัวประมุข/นายกฯ ข้ามรัฐ (`L39001`):** `if (ceo) ceo.stateId = destSt.id;` ไม่ตรวจว่า `ceo` ดำรงตำแหน่งระดับรัฐ (`HEAD_OF_STATE`, `PRIME_MINISTER`, `SUPREME_COMMANDER`, รัฐมนตรีใน `oldSt.positions`) หรือไม่ หากผู้นำรัฐถือตำแหน่ง CEO และบริษัทย้ายฐานไปต่างรัฐ `ceo.stateId` จะถูกเปลี่ยนข้ามประเทศทันทีโดยไม่หลุดจากตำแหน่งรัฐเดิม
- **Domino Impact:** บริษัทมี CEO เป็นคนต่างชาติหรือคนเกษียณ, ระหว่างเดือนบริษัทบางแห่งมี `ceoId = null` ทำให้ระบบข่าว/ภาษี/ล็อบบี้ที่อ้าง `co.ceoId` พัง, และในกรณีสุดโต่งประมุขของรัฐอาจถูกย้ายสัญชาติข้ามประเทศไปพร้อมบริษัท
- **Recommended Fix:**
  1. ใน `ensureCompanyCeoAliveV270`: เปลี่ยน `L38713` เป็น `if (curCeo && curCeo.alive && !curCeo.retired && curCeo.stateId === comp.stateId) return curCeo;`, กรอง `stateId === comp.stateId` ในขั้นที่ 1 (ทายาท) และขั้นที่ 2 (CFO/CTO), และลบ fallback ต่างชาติ `L38739–38748` เปลี่ยนเป็นการสร้างผู้บริหารใหม่ในรัฐนั้นด้วย `generateContextualNPC(world, rng, { stateId: comp.stateId, track: 'business', positionId: 'CEO_DIRECTOR' })`
  2. ใน `relocateCompanyV270`: ตรวจว่า `ceo` ไม่ได้ถือตำแหน่งทางการเมือง/ทหารใน `oldSt.positions` ก่อนย้าย `ceo.stateId`; หากถือตำแหน่งอยู่ให้ตั้ง CEO ท้องถิ่นคนใหม่ใน `destSt` แทน
  3. ใน `L2649` เมื่อ CEO เสียชีวิต/เกษียณ ให้เรียก `ensureCompanyCeoAliveV270` ทันทีแทนการตั้ง `co.ceoId = null` ทิ้งไว้ข้ามเดือน

---

### W2-10-07 — ระบบเชื่อมโยง 12 เส้นทาง (`WEB_LINKS_V270` / `applyLink*V270`) เป็น Dead Code ไม่เคยถูกเรียกใน `stepDay`

- **Severity:** `P1`
- **Category:** Unwired Simulation Systems / Dead Code
- **Location:** `src/engine.js:40247–40522, 40733–40759`
- **Evidence & Root Cause:**
  - `engine.js` นิยามฟังก์ชันเชื่อมโยง 12 เส้นทาง (`applyLinkNeedsFounderOpportunityV270` ถึง `applyLinkRivalExecutivePoachingV270`, `L40270–40522`) และ export ออกไปที่ `L41052–41063`
  - จากการ grep ทั่วทั้ง `src/engine.js` และตรวจสอบ `stepDay` (`L40733–40759`) **ไม่มีการเรียก `applyLink*V270` แม้แต่ฟังก์ชันเดียวในวงรอบจำลองรายวัน/รายเดือน/รายปี**
  - **ผลยืนยันจาก soak 5 ปี (1,825 ticks):** `world.entrepreneurV270.linkFires` มีค่าเป็น `undefined` และ `world.entrepreneurV270.stats.poachings === 0`
  - ระบบสำคัญที่ถูกออกแบบให้เกิดขึ้นจริงในเกมจึงไม่เคยทำงานเลยระหว่างเล่นจริง ได้แก่:
    - Link 4 (`applyLinkFounderPartyDonationV270`): บริษัทบริจาคเงินให้พรรคการเมือง
    - Link 5 (`applyLinkLawPolicyTailwindV270`): กฎหมายและนโยบายพรรครัฐบาลส่งผลต่อ `productivity` บริษัท
    - Link 6 (`applyLinkScandalFounderConflictV270`): คดีอื้อฉาว `CONFLICT_OF_INTEREST` เมื่อรัฐมนตรีเป็น CEO บริษัทรับงานรัฐ
    - Link 10 (`applyLinkMilitaryPathBackerPoolV270`): นายทหารสาย `MILITARY` เข้าสู่ `militaryBackerIds` ของพรรค
    - Link 11 (`applyLinkDynastyYouthShareInheritanceV270`): การโอนหุ้น `ownersV270` จากผู้ถือหุ้นที่เสียชีวิตไปยังทายาทในตระกูล (ทำให้หุ้นของคนตายค้างอยู่ใน `ownersV270` ตลอดไป!)
    - Link 12 (`applyLinkRivalExecutivePoachingV270`): การดึงตัวผู้บริหาร (CTO/CFO) ระหว่างบริษัทคู่แข่ง
- **Domino Impact:** กว่าครึ่งหนึ่งของโดมิโนข้ามระบบใน V2.7.0 (ธุรกิจ ↔ พรรค ↔ กฎหมาย ↔ เรื่องอื้อฉาว ↔ ตระกูล) มีอยู่เฉพาะในโค้ดสำหรับ unit test แต่ไม่เคยเกิดขึ้นจริงในเกมผู้เล่น
- **Recommended Fix:**
  1. เชื่อมการเรียก Link ที่ไม่ซ้ำซ้อน (เช่น Link 4, 5, 6, 10, 11, 12) เข้าสู่รอบรายเดือนหรือรายไตรมาสใน `stepDay` (เช่น `t % 30 === 26` หรือ `t % 90 === 45`) พร้อมเงื่อนไข organic (เช่น Link 12 ควรสุ่มและมีโอกาสเกิดตามความต่างของทุน/R&D ไม่ใช่บังคับให้บริษัทใหญ่สุดดูดทุกครั้งที่เรียก)
  2. ตรวจสอบ Link 6 (`L40384`) และ Link 2 (`L40292`) ไม่ให้มี fallback ปลอม (`if (count === 0) count = 1` หรือ fallback `'TH'`) เมื่อเชื่อมเข้า `stepDay`

---

### W2-10-08 — บันไดการเมือง (`stepPoliticsCareerLadderV270`) และ `MidLifeSwitch` สร้างตำแหน่งปลอม (Orphan `positionId`), ไม่ปลดหัวหน้าพรรคเดิม และรีเซ็ตบันไดเมื่อพรรคถูกยุบ

- **Severity:** `P1`
- **Category:** Politics Ladder / State & Party Synchronization Bug
- **Location:** `src/engine.js:39609–39625, 39868–39927, 40014–40021`
- **Evidence & Root Cause:**
  1. **Orphan `CITY_GOVERNOR` (พบ 14 รายใน 5 ปี) และ Orphan `COMMERCE_MINISTER` (พบ 2 รายใน 5 ปี):**
     - `stepPoliticsCareerLadderV270` (`L39914–39921`) ตั้ง `npc.positionId = 'CITY_GOVERNOR'` หรือ `'COMMERCE_MINISTER'` ตรงๆ บนตัว NPC โดย **ไม่เช็กหรืออัปเดต `city.governorId` หรือ `st.positions.COMMERCE_MINISTER`**
     - `executeMidLifeSwitchV270` (`L40014–40020`, `ACADEMIC_TO_EDUCATION_MINISTER`) ตั้ง `npc.positionId = 'COMMERCE_MINISTER'` เสมอ แม้ว่า `st.positions.COMMERCE_MINISTER` จะมีเจ้าของเดิมอยู่แล้ว (อัปเดต `st.positions` เฉพาะตอนว่าง `if (!st.positions.COMMERCE_MINISTER)`)
  2. **แย่งตำแหน่ง `PARTY_LEADER` โดยไม่ปลดหัวหน้าพรรคเดิม (`L39922–39926`):**
     ```js
     } else if (nextStage === 'PARTY_LEADER' && party) {
       party.leaderId = npc.id;
       npc.partyRole = 'LEADER';
       npc.positionId = 'PARTY_LEADER';
     }
     ```
     ไม่ลดขั้นหัวหน้าพรรคคนเก่า (`oldLeader.partyRole = 'SENIOR_MEMBER'`, `oldLeader.positionId`) ทำให้ในพรรคเดียวกันอาจมี NPC หลายคนที่ถือ `partyRole === 'LEADER'` และ `positionId === 'PARTY_LEADER'`
  3. **รีเซ็ตความก้าวหน้าบันไดการเมืองทั้งหมดเมื่อพรรคถูกยุบ (`L39869–39871`):**
     หาก `party.status === 'DISSOLVED'`, `stepPoliticsCareerLadderV270` เรียก `enrollNpcInPartyPoliticsV270(world, npc, rng)` ซึ่งที่ `L39609` เขียนทับ `npc.politicsLadderV270 = { stage: 'LOCAL_ORGANIZER', ... }` ลบ `stepsHistory`, `candidateInElections` และระดับเดิม (เช่น อดีต ส.ส. หรือรัฐมนตรี) ทิ้งทั้งหมด
  4. **ไม่ซิงก์ `positionTitle`, `tier`, `stage`, `authority`:** ทุกครั้งที่แก้ `npc.positionId` ใน V2.7.0 (`L38620`, `L38753`, `L39672`, `L39913–39925`, `L40017`) ไม่เคยอัปเดต `npc.positionTitle`, `npc.tier`, `npc.stage`, `npc.authority` จาก `POSITION_MATRIX[npc.positionId]` ทำให้ข้อมูลบนการ์ดตัวละครขัดแย้งกันเอง
- **Domino Impact:** ในรัฐเดียวมี "ผู้ว่าฯ" และ "รัฐมนตรีพาณิชย์" ปลอมเต็มไปหมดที่ไม่ได้คุมเมืองหรือเก้าอี้จริง, ข่าว Chronicle แสดงตำแหน่งไม่ตรงกับอำนาจจริง, และนักการเมืองระดับสูงที่พรรคถูกยุบจะถูกลบประวัติกลับไปเป็นแกนนำท้องถิ่นหน้าใหม่
- **Recommended Fix:**
  1. สร้าง helper `setNpcPositionV270(npc, posId)` ที่อัปเดต `positionId`, `positionTitle`, `tier`, `stage`, `authority` พร้อมกันจาก `POSITION_MATRIX`
  2. ใน `stepPoliticsCareerLadderV270`: ให้เลื่อนเป็น `CITY_GOVERNOR` / `CABINET_MINISTER` ได้เมื่อมีตำแหน่งว่างหรือผ่านกลไกแต่งตั้ง/เลือกตั้งจริง (หรือใช้ตำแหน่งระดับรองอย่าง `MID_OFFICER`/`SENIOR_OFFICIAL` จนกว่าจะได้รับแต่งตั้งเข้า `city.governorId` / `st.positions`) และเมื่อขึ้นเป็น `PARTY_LEADER` ให้ลดขั้น `oldLeader` ก่อนเสมอ
  3. แยกการ "ย้ายพรรค" ออกจาก `enrollNpcInPartyPoliticsV270` เพื่อไม่ให้เขียนทับ `npc.politicsLadderV270` เดิมเมื่อพรรคถูกยุบ

---

### W2-10-09 — `EMIGRATE` และ `relocateCompanyV270` ไม่ตรวจว่าประเทศปลายทางกำลังทำสงครามอยู่หรือไม่ และ `EMIGRATE` ทิ้งความผูกพันเดิมค้าง

- **Severity:** `P2`
- **Category:** Life Path (`EMIGRATE`) & Relocation Logic
- **Location:** `src/engine.js:39235–39237, 39707–39712`
- **Evidence & Root Cause:**
  - `decideLifePathV270` (`L39707–39712`):
    ```js
    } else if (choice === 'EMIGRATE') {
      person.track = 'civilian';
      person.occupationTrack = 'emigrant';
      const safeSt = Object.values(world.states || {}).find((s) => s && !s.isExiled && s.id !== person.stateId && (s.stability || 70) >= 70);
      if (safeSt) person.stateId = safeSt.id;
    }
    ```
  - `runMonthlyEntrepreneurAndLifecycleV270` (`L39235–39236`):
    ```js
    const safeSt = Object.values(world.states).find((s) => s && !s.isExiled && s.id !== target.stateId && (s.stability || 70) >= 68);
    if (safeSt) relocateCompanyV270(world, target, safeSt.id, rng);
    ```
  - ทั้งสองจุด **ไม่ตรวจ `getWarsOf(world, s.id).length === 0`** (รัฐมหาอำนาจที่กำลังทำสงครามมักยังมี `stability >= 70`) ทำให้เยาวชนหรือบริษัทที่อพยพหนีสงครามอาจย้ายเข้าไปยังรัฐที่กำลังรบอยู่
  - นอกจากนี้ `EMIGRATE` ยังไม่ล้าง `person.partyId`, `person.assignedNodeId`, `person.homeCityId` และไม่อัปเดต `st.migrationV230.emigratedM` / `safeSt.migrationV230.hostedM`
- **Domino Impact:** ผู้อพยพและบริษัทหนีภัยสงครามถูกส่งเข้ารัฐคู่สงคราม และตัวละครที่อพยพยังมี `homeCityId`/`assignedNodeId` ชี้กลับไปยังเมืองในประเทศต้นทาง
- **Recommended Fix:** เพิ่มเงื่อนไข `(typeof getWarsOf !== 'function' || getWarsOf(world, s.id).length === 0)` ในการคัดเลือกรัฐปลอดภัย, สุ่มเลือกแบบถ่วงน้ำหนักแทน `.find()`, และรีเซ็ต `homeCityId`/`assignedNodeId`/`partyId` ของผู้อพยพให้สอดคล้องกับรัฐใหม่

---

### W2-10-10 — ลูปตัดจำนวน NPC (`> 2580`) สร้าง Dangling References ใน `youthV270` และไม่ป้องกัน `cfoId`/`ctoId`/`ownersV270`

- **Severity:** `P2`
- **Category:** Memory & Reference Integrity (NPC Pruning)
- **Location:** `src/engine.js:40204–40239`
- **Evidence & Root Cause:**
  - ใน `runAnnualLifePathAndYouthCycleV270` (`L40205–40239`) เมื่อจำนวน NPC เกิน 2,580 คน โค้ดจะลบ NPC ส่วนเกินออกจาก `world.npcs` (`delete world.npcs[removable[k]]`)
  - `protectedIds` (`L40206–40224`) ป้องกันเฉพาะ `ceoId` และ `founderId` ของบริษัท แต่ **ไม่ป้องกัน `c.cfoId`, `c.ctoId`, และ `c.ownersV270[].npcId`**
  - และเมื่อลบ NPC ที่เคยแปลงมาจากเยาวชน โค้ด **ไม่เคลียร์หรืออัปเดต `youth.convertedNpcId`** — จากการจำลอง 5 ปีพบ **4 รายการใน `world.youthV270`** ที่ `convertedNpcId` ชี้ไปยัง NPC ID ที่ถูกลบหายไปจาก `world.npcs` แล้ว (`missingConvertedNpc: 4`) และยังพบ 1 บริษัท (`COMP_V270_AE_75`) ที่ `ceoId` หายไปจาก `world.npcs`
- **Domino Impact:** เกิด dangling IDs ใน `youthV270`, `companies[].cfoId/ctoId/ownersV270`, `party.memberIds`, และ `house.memberIds` เมื่อเวลาผ่านไปหลายปี
- **Recommended Fix:** เพิ่ม `c.cfoId`, `c.ctoId`, `c.ownersV270[].npcId` (ที่ยังมีชีวิต) ลงใน `protectedIds` และทำความสะอาด reference ใน `youthV270` / `party.memberIds` / `house.memberIds` เมื่อลบ NPC (หรือลบเฉพาะ NPC ที่ `alive === false` ก่อนและเตือน/จำกัดการลบคนเป็น)

---

### W2-10-11 — กลไกบังคับสุ่มวงจรชีวิตบริษัทและเปลี่ยนสายอาชีพกลางคันขัดหลัก 100% Organic Emergence

- **Severity:** `P2`
- **Category:** Organic Emergence / Artificial Quota-Filling
- **Location:** `src/engine.js:38416–38420, 39201–39239, 40125–40130`
- **Evidence & Root Cause:**
  1. **`runQuarterlyMidLifeSwitchReviewV270` (`L40125–40129`):**
     ```js
     // Ensure all 6 switch kinds occur naturally across multi-year runs
     if (!chosenKind && rng.chance(0.035)) {
       const leastKind = MIDLIFE_SWITCH_KINDS_V270.slice().sort((a, b) => (lp.switchCounts[a] || 0) - (lp.switchCounts[b] || 0))[0];
       chosenKind = leastKind;
     }
     ```
     บล็อกนี้บังคับให้ NPC ใดก็ได้ที่อายุ ≥ 28 ปี (แม้เป็นรัฐมนตรีที่กำลังทำงานดี หรือเป็นนายพลที่ไม่ได้เกษียณ หรือไม่ได้มีคดีอื้อฉาว) ถูกสุ่มเปลี่ยนสายอาชีพเป็นประเภทที่เกิดน้อยที่สุด เช่น ถูกยัดเยียด `SCANDAL_OFFICIAL_TO_EXILE_OR_FOUNDER` หรือ `REFUGEE_OR_DISINHERITED_HEIR_SWITCH` โดยไม่มีเหตุการณ์จริงรองรับ! (ใน soak 5 ปี `REFUGEE_OR_DISINHERITED_HEIR_SWITCH` พุ่งถึง 51 ครั้ง และ `GENERAL_TO_PATRON_OR_DEFENSE_CHAIR` 49 ครั้ง)
  2. **`runMonthlyEntrepreneurAndLifecycleV270` (`L39201–39239`):** มีคอมเมนต์ตรงตัวว่า `// Occasional M&A, Bankruptcy under distress, or Nationalisation/Relocation so 20-year soak hits all lifecycle milestones naturally` ซึ่งบังคับสุ่มล้มละลายบริษัทที่ `capitalB < 1.2` แม้ `solvency` ยังสูงอยู่ (`L39217`: `activeNow.find((c) => c && c.foundedTick !== undefined && c.capitalB < 1.2)`)
  3. **`findBestEntrepreneurOpportunityV270` (`L38417`):** ใช้รายชื่อ `hubIds = ['SG', 'TH', 'US', 'DE', 'JP', 'AE', 'CH', 'NL']` แบบ hardcode แทนการคัดเลือกจากรัฐที่มีความเสี่ยงต่ำและเสถียรภาพ/GDP สูงในขณะนั้นของเกม
- **Domino Impact:** เกิดเหตุการณ์ที่ขัดกับบริบทจริงของโลก (เช่น บริษัทที่สภาพคล่องดีถูกล้มละลาย, NPC ที่ไม่มีคดีอื้อฉาวถูกติดป้าย `_scandalFallenV240 = true`, และประเทศใหม่ที่พัฒนาจนมั่งคั่งไม่มีวันกลายเป็น hub ดึงดูดทุนต่างชาติได้)
- **Recommended Fix:** ลบ fallback บังคับเติมโควตา `leastKind` (`L40126–40129`), ลบ fallback บังคับล้มละลายบริษัทที่สภาพคล่องปกติ (`L39217`), และคำนวณรายชื่อ hub ดึงดูดทุนแบบไดนามิกจากรัฐที่มี `stability >= 70`, `!isExiled`, ไม่อยู่ในสงคราม และมี `policyTailwind` สูง

---

### W2-10-12 — เยาวชนทั้ง 60 ประเทศใช้ชื่อต้นภาษาไทยล้วน และพูลชื่อบริษัทมีชื่อเฉพาะไทยกับคำพิมพ์ผิด

- **Severity:** `P2`
- **Category:** Immersion / Cultural & Naming Neutrality / Typos
- **Location:** `src/engine.js:38082, 38094, 38097, 39374–39379`
- **Evidence & Root Cause:**
  1. `spawnYouthRecordV270` (`L39375–39379`) ใช้พูลชื่อต้นภาษาไทยเพียงชุดเดียว (`['ภัทร', 'ธนกร', 'นภัส', ...]`) และนามสกุล fallback `'วรโชติ'` สำหรับเยาวชนในทุกประเทศทั่วโลก ทำให้เกิดชื่อลูกผสมผิดภูมิภาค เช่น `ชยพล Parker` (US), `พิมพ์ชนก Zhu` (CN), `กานต์ Gusev` (RU), `ธนกร Sasaki` (JP), `อารยา Al-Maktoum` (ME) แทนที่จะใช้ `NAME_POOLS[st.region]` ตามภูมิภาคของรัฐเหมือน `generateContextualNPC`
  2. `COMPANY_PREFIXES_BY_NEED_V270`:
     - `ENERGY` (`L38082`): มี `'สยามเพาเวอร์'` อยู่ในพูลกลางของโลก ทำให้ประเทศอื่นอาจตั้งบริษัทชื่อ "สยามเพาเวอร์"
     - `CYBER_INFO_SECURITY` (`L38094`): มีคำพิมพ์ผิดผสมภาษา `'ฟantomชิลด์'` (ควรเป็น `'แฟนทอมชิลด์'`)
     - `MEDIA_ENTERTAINMENT` (`L38097`): มีคำพิมพ์ผิด `'เพพัลส์เอ็นเตอร์เทนเมนต์'` (ควรเป็น `'พัลส์เอ็นเตอร์เทนเมนต์'`)
- **Domino Impact:** ลดความสมจริงและความเป็นกลางทางวัฒนธรรมของโลกจำลองเมื่อดูรายชื่อคนรุ่นใหม่หรือชื่อบริษัทต่างชาติ
- **Recommended Fix:** เปลี่ยน `spawnYouthRecordV270` ให้ดึงชื่อต้นจาก `NAME_POOLS[st.region]` ตามเพศ (`male`/`female`) และใช้นามสกุลจาก `parent1.lastName`, เปลี่ยน `'สยามเพาเวอร์'` เป็นชื่อกลางสากล (เช่น `'เอเปกซ์เพาเวอร์'`), และแก้คำพิมพ์ผิดทั้ง 2 คำ

---

### W2-10-13 — `addChronicle` Wrapper ไม่ตรวจสอบความมีชีวิตของ `personId` ที่ส่งมาเอง และ `ACTOR_ROLE_MAP_V270` อ้างตำแหน่ง `EDUCATION_MINISTER` ที่ไม่มีจริง

- **Severity:** `P3`
- **Category:** Chronicle Attribution & Entity Resolution
- **Location:** `src/engine.js:37251, 37330–37337, 37365–37367, 37588–37596`
- **Evidence & Root Cause:**
  1. `ACTOR_ROLE_MAP_V270.LIFEPATH` (`L37251`) ระบุ `['PARTY_LEADER', 'HEAD_OF_STATE', 'EDUCATION_MINISTER']` แต่ตำแหน่ง `'EDUCATION_MINISTER'` **ไม่มีอยู่จริงใน `POSITION_MATRIX` หรือ `st.positions`** (ผล grep ยืนยันไม่พบนิยามตำแหน่งนี้ที่ใดใน `engine.js`)
  2. `addChronicle` wrapper (`L37588–37596`): เมื่อผู้เรียกส่ง `refs.personId` หรือ `refs.actorIds` เข้ามาเอง โค้ดยอมรับทันทีโดยไม่ตรวจผ่าน `isEligibleActorNpcV270` หรือตรวจว่า ID นั้นยังมีอยู่ใน `world.npcs` ทำให้หากระบบอื่นส่ง ID คนตายหรือ ID ที่ถูกลบเข้ามา จะถูกบันทึกลง `world.actionLedgerV270` ทันที
  3. `resolveActorForChronicleV270` (`L37330–37337`): ไม่ตรวจว่า `co` ที่พบจาก `refs.companyId` ยังไม่ล้มละลาย และที่ `L37366` เมื่อ `stateId` เป็น `null` จะ fallback ไปดึงผู้นำของ `world.states.TH` แทนการปล่อยเป็นเหตุการณ์ระดับโลกหรืออ้างอิงจาก `refs`
- **Domino Impact:** บทบาท `EDUCATION_MINISTER` เป็น dead fallback, และเหตุการณ์ระดับโลกที่ไม่มี `stateId` อาจถูกระบุว่า "ผู้ลงมือ" คือผู้นำไทย
- **Recommended Fix:** เปลี่ยน `'EDUCATION_MINISTER'` ใน `ACTOR_ROLE_MAP_V270.LIFEPATH` เป็น `'INTERIOR_MINISTER'` หรือ `'COMMERCE_MINISTER'`, ตรวจสอบการมีอยู่ของ `world.npcs[id]` ก่อนบันทึกลง `actionLedgerV270`, และลบ fallback `world.states.TH` ที่ `L37366` (คืน `[]` หากเป็นเหตุการณ์ระดับโลกที่ไม่มีรัฐเป้าหมาย)
