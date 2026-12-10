# รายงานการตรวจสอบเชิงลึก รอบที่ 2 (Pass-2 Deep Forensic Re-Audit) — R2W2-03: Regional Parliaments, Gubernatorial Elections & City AI

- **ผู้ตรวจ (Auditor):** R2W2-03 (Regional Parliaments, Gubernatorial Elections & City AI)
- **เวอร์ชันเป้าหมาย:** World 2026 v2.7.1 (`/working_dir/c_e0709140ac013b10/world2026_dev/src/engine.js`)
- **วันที่ตรวจ:** 2026-12-10
- **ลักษณะการตรวจ:** Read-Only Static Code Audit + Read-Only Live Node.js Forensic Probes (ไม่มีการแก้ไขไฟล์ใดๆ ใน `world2026_dev/`)
- **การคัดกรองซ้ำซ้อน:** ตรวจสอบเทียบกับรายงานรอบแรก `W2_03_regional_parliaments_city_ai.md` (`W2-03-01` – `W2-03-10`) แล้ว — รายงานฉบับนี้มีเฉพาะ **ข้อค้นพบใหม่ทั้งหมด 9 รายการ** (`R2W2-03-01` – `R2W2-03-09`)
- **เลนส์หลักในการประเมิน:** **100% Organic & Natural Emergence** และ **100% Strict Neutrality**

---

## สรุปภาพรวม (Executive Summary)

| ระดับความรุนแรง (Severity) | จำนวนข้อค้นพบใหม่ | รหัสรายการ |
|---|---:|---|
| **P0 (Critical)** | 2 | `R2W2-03-01`, `R2W2-03-02` |
| **P1 (High)** | 4 | `R2W2-03-03`, `R2W2-03-04`, `R2W2-03-05`, `R2W2-03-06` |
| **P2 (Medium)** | 2 | `R2W2-03-07`, `R2W2-03-08` |
| **P3 (Low)** | 1 | `R2W2-03-09` |
| **รวมทั้งหมด** | **9** | `R2W2-03-01` – `R2W2-03-09` |

### สรุปผลการประเมินตามแกนตรวจหลัก (Pass-2 Forensic Focus)
1. **City-Capture & Peace-Treaty Aftermath (`R2W2-03-01`, `R2W2-03-02`, `R2W2-03-04`):** เมื่อเมืองถูกยึดครองหรือโอนกรรมสิทธิ์ในสนธิสัญญาสันติภาพ การปกครองท้องถิ่นเกิดสภาวะพังทลายเป็นลูกโซ่ ทั้งอดีตผู้ว่าฯ ฝั่งผู้แพ้ที่ยังผลาญงบคงคลังประเทศตัวเอง (`$8B`/ครั้ง) ไปพัฒนาเมืองที่ตกเป็นของศัตรู, การโอนเมืองผ่าน `transferCityV230` ที่ทิ้งผู้ว่าฯ ต่างชาติและสถานะเมืองหลวงซ้อนไว้โดย `validateAndHealWorld` แก้ไม่ติด, และ `regionalPolitics` / `party.regionalSeats` ที่ยังเป็นพรรคของรัฐเดิม
2. **Regional Parliament Seat Math (`R2W2-03-03`, `R2W2-03-08`):** ที่นั่งพรรคในสภาท้องถิ่น (`party.regionalSeats[cityId]`) ไม่ถูกล้างเมื่อแพ้เลือกตั้งจนบวมทะลุเพดานถึง **290% (`174/60` ที่นั่ง)** และเปิดช่องโหว่ให้พรรคที่แพ้เลือกตั้งไปแล้วผ่านเกณฑ์เสียงข้างมาก `>= 50%` ใน `callReferendumV250` ได้อย่างผิดกฎหมาย, รัฐทหาร (`MM`, `LA`) ทำที่นั่งหายตั้งแต่ Tick 0 (`9` เมือง), และผู้ว่าฯ ชนะต่อสมัยไม่เคยคำนวณ `rulingSeats` ใหม่ (`184` เมืองเพี้ยน `>= 8` ที่นั่งใน 3 ปี)
3. **City Budget vs. State Budget & Infrastructure/Development Drift (`R2W2-03-05`, `R2W2-03-07`):** `sum(city.economicOutput)` แยกขาดจาก `state.gdpB` โดยสิ้นเชิง (อัตราส่วนห่างกัน 16.3 เท่า ตั้งแต่ `0.049x` ถึง `0.801x`), `DEVELOP_CITY_INFRA` หัก `$8B` แบบเหมาจ่ายจนรีดคลังรัฐเล็กแห้ง (`MN: $65B -> $0B` ใน 1 ปี) แถมทำ `projectProgress % 100` ล้างเมกะโปรเจกต์ที่ใกล้เสร็จทิ้ง, ขณะที่ `city.development` ค้างแข็งตลอดกาลใน **470/470 เมือง** และเมือง Tier 3–4 โตฟรีเร็วกว่า Tier 1–2 ถึง **2 เท่า** โดยไม่อัปเดต `economicOutput` (`154/154` เมือง)
4. **Governor Term Limits, Impeachment/Succession & Vacancy (`R2W2-03-04`, `R2W2-03-08`, `R2W2-03-09`):** ไม่มี Term Limits ในระบอบประชาธิปไตย (`termCount = 7`), การสืบทอดหลังถอดถอน/จำคุกไม่รีเซ็ต `termCount` และไม่ซิงก์ `governorPartyId`, เมืองที่ผู้ว่าฯ เสียชีวิตว่างยาวเกิน 35 วัน และเมื่อ `validateAndHealWorld` ทำงานกลับแต่งตั้ง NPC คนเดียวกันซ้ำทุกเมืองว่าง (`1/4` คน)
5. **Broken Schema & Strict Neutrality (`R2W2-03-06`, `R2W2-03-07`):** พิมพ์คำว่า `"undefined"` สดใน Chronicle/Badge (`ฝ่ายบริหาร undefined ที่นั่ง`, `🗳️ สภาเมือง undefined:22`), เขียน `autonomyDemandPct` ลงคีย์ตายใน `executeLoserRetaliationV230`, และพบความไม่เป็นกลางซ้ำซ้อนด้านโครงสร้างเมือง Tier 3–4 ที่ `TH` ครองอันดับ 1 ของโลก (`13` เมือง) ได้รับอัตราการโตฟรีเร็วกว่ามหาอำนาจอื่น

---

## รายละเอียดข้อค้นพบใหม่ทั้งหมด (Detailed New Findings)

### `R2W2-03-01` — หลังเมืองถูกยึดครอง อดีตผู้ว่าฯ ฝั่งผู้แพ้ยังคงครองตำแหน่งและผลาญงบคลังประเทศตัวเอง (`$8B`/ครั้ง) ไปพัฒนาเมืองของศัตรู พร้อมทิ้งสภาท้องถิ่นเป็นพรรคต่างชาติ

- **ระดับความรุนแรง:** P0
- **หมวดหมู่:** City-Capture Aftermath / Cross-State Treasury Exploit / State Corruption
- **ตำแหน่งโค้ด:**
  - `captureCity` (`src/engine.js:6256-6260`)
  - `evaluateNPCUnifiedMind` (`src/engine.js:2242-2253`)
  - `executeArbiterAction` (`src/engine.js:2444-2455`)
- **หลักฐานจาก Node.js Probe (Live Engine `seed = 2026`):**
  ```text
  Before capture: city=CITY_UA_ODS (UA), gov=NPC_3386 (UA, pos=CITY_GOVERNOR, node=CITY_UA_ODS), govParty=PTY_274 (UA)
  captureCity ok=true, city.stateId=RU, isOccupied=true, city.governorId=null
  Old gov AFTER capture: id=NPC_3386, stateId=UA, positionId=CITY_GOVERNOR, assignedNodeId=CITY_UA_ODS
  city.regionalPolitics AFTER capture: govPartyId=PTY_274 (owner=UA), oppPartyId=PTY_269 (owner=UA), govPartyName="พรรคพลังพลังงานเหนือ"
  Foreign (old-state) parties STILL holding regionalSeats in captured city: 2 [ 'PTY_269(UA):17', 'PTY_274(UA):25' ]
  Tick 1: ods.infra 63 -> 63.8, UA treasury 134.4 -> 70.4 (RU owns CITY_UA_ODS!)
  Tick 33: ods.infra 63.8 -> 64.6, UA treasury 40.4 -> 32.4 (RU owns CITY_UA_ODS!)
  After 60 days: ods.infra 63 -> 65.4, UA treasury 134.4 -> 18.4, deposedGov.assignedNodeId=CITY_UA_ODS
  ```
- **สาเหตุรากเหง้า (Root Cause):**
  1. ใน `captureCity` (บรรทัด 6256–6260) โค้ดล้างเฉพาะ `city.governorId = null` แต่ **ไม่ล้าง** `g.positionId`, `g.assignedNodeId`, หรือ `g.formalPosition` ของผู้ว่าฯ คนเดิม (`g`)
  2. ใน `evaluateNPCUnifiedMind` (บรรทัด 2242–2253) และ `executeArbiterAction` (บรรทัด 2444–2455) เงื่อนไขเสนอและรัน `DEVELOP_CITY_INFRA` ตรวจเพียง `perms.canDevelopCityInfrastructure && npc.assignedNodeId && world.cities[npc.assignedNodeId]` โดย **ไม่ตรวจ** `city.stateId === state.id` และ **ไม่ตรวจ** `!city.isOccupied` ส่งผลให้อดีตผู้ว่าฯ ของรัฐผู้แพ้ (`UA`) ยังคงสั่งหัก `state.treasuryB -= 8` จากคลังของ `UA` เพื่อเพิ่ม `infrastructure` และ `economy` ให้เมืองที่ตกเป็นของ `RU` ไปแล้ว
  3. `captureCity` ไม่เคยรีเซ็ตหรือระงับ `city.regionalPolitics` (`governorPartyId`, `oppositionPartyId`, `governorParty`) และไม่ลบ `city.id` ออกจาก `party.regionalSeats` ของพรรคฝั่งรัฐเดิม ทำให้พรรคของ `UA` (`PTY_269`, `PTY_274`) ยังคงถือครองที่นั่งสภาท้องถิ่นในเมืองที่ `RU` ยึดครอง
- **แนวทางแก้ไข (Fix Recommendation):**
  - ใน `captureCity` (บรรทัด 6256–6260): ปรับตำแหน่งอดีตผู้ว่าฯ `g` เป็น `'SENIOR_OFFICIAL'` (หรือ `'MP_LEGISLATOR'`) และล้าง `g.assignedNodeId = null` เมื่อเมืองถูกยึดครอง
  - ใน `captureCity`: ล้าง `delete p.regionalSeats[city.id]` ของพรรคทั้งหมดในรัฐเดิม (`prevId`) และตั้งสถานะ `city.regionalPolitics.suspendedUnderOccupation = true` พร้อมล้าง `governorPartyId = null` / `oppositionPartyId = null` เมื่อ `!liberating`
  - ใน `evaluateNPCUnifiedMind` (บรรทัด 2242) และ `executeArbiterAction` (บรรทัด 2446): เพิ่ม Guard `if (city.stateId !== state.id || city.isOccupied || city.isFrontline || city.governorId !== npc.id) break;`

---

### `R2W2-03-02` — การโอนเมืองผ่านสนธิสัญญาสันติภาพ (`transferCityV230`) ทิ้งผู้ว่าฯ ต่างชาติและเมืองหลวงซ้อนโดย `validateAndHealWorld` แก้ไม่ติด

- **ระดับความรุนแรง:** P0
- **หมวดหมู่:** City-Capture / Peace-Treaty Aftermath / Cross-State Governance Corruption
- **ตำแหน่งโค้ด:**
  - `transferCityV230` (`src/engine.js:17268-17298`)
  - `validateAndHealWorld` (`src/engine.js:9923-9937`)
- **หลักฐานจาก Node.js Probe (Live Engine `seed = 2026`):**
  ```text
  After transferCityV230(CITY_UA_IEV -> RU): city.stateId=RU, city.isCapital=true
    RU capitals: ["CITY_RU_MO","CITY_UA_IEV"], UA capitals: []
    city.governorId=NPC_3385 (gov.stateId=UA !== city.stateId=RU!)
    After validateAndHealWorld: city.governorId=NPC_3385 (gov.stateId=UA) — STILL FOREIGN!
  ```
- **สาเหตุรากเหง้า (Root Cause):**
  1. `transferCityV230` (บรรทัด 17277–17297) เปลี่ยนเพียง `city.stateId = newOwner.id` และ `city.currentOwnerId = newOwner.id` แต่ **ไม่ล้าง `city.governorId`**, **ไม่ปลด `city.isCapital = false`**, **ไม่เรียก `relocateCapital(world, prevOwner)`**, และ **ไม่ล้าง `city.regionalPolitics` / `party.regionalSeats`**
  2. เมื่อเมืองหลวงถูกโอนตามสนธิสัญญา รัฐผู้รับ (`RU`) จะมีเมืองหลวงซ้อน 2 แห่ง ขณะที่รัฐผู้โอน (`UA`) ไม่มีเมืองหลวงเหลืออยู่เลย (`[]`) ทำให้ระบบที่พึ่งพา `capCityIdOf` หรือเงื่อนไข `isCapital` พัง
  3. ใน `validateAndHealWorld` (บรรทัด 9928–9929) ตรวจเพียง `if (!gov || !gov.alive || gov.retired)` **ไม่ตรวจ `gov.stateId !== c.stateId`** ส่งผลให้ผู้ว่าฯ ชาวต่างชาติจากรัฐเดิม (`NPC_3385`, `stateId: 'UA'`) ครองตำแหน่งผู้ว่าฯ ของรัฐใหม่ (`RU`) ไปตลอดจนกว่าจะตายหรือเกษียณ
- **แนวทางแก้ไข (Fix Recommendation):**
  - ใน `transferCityV230`: ล้าง `city.governorId = null` (พร้อมล้าง `assignedNodeId` / ลดตำแหน่งผู้ว่าฯ เดิมหาก `gov.stateId !== newOwner.id`), ปลด `city.isCapital = false` และเรียก `relocateCapital(world, world.states[prevOwnerId])` หากเดิมเป็นเมืองหลวง, รวมถึงล้าง `party.regionalSeats[city.id]` ของรัฐเดิมและรีเซ็ต `city.regionalPolitics` ให้สอดคล้องกับ `newOwner.id`
  - ใน `validateAndHealWorld` (บรรทัด 9929): เพิ่มเงื่อนไข `|| gov.stateId !== c.stateId` (และงดแต่งตั้งผู้ว่าฯ พลเรือนหาก `c.isOccupied`)

---

### `R2W2-03-03` — คณิตศาสตร์ที่นั่งสภาท้องถิ่น (`party.regionalSeats`) รั่วไหลบวมทะลุ 290% และทำที่นั่งหายในรัฐทหาร จนเปิดช่องผ่านประชามติด้วยเสียงผี

- **ระดับความรุนแรง:** P1
- **หมวดหมู่:** Regional Parliament Seat Math / Referendum Gate Bypass
- **ตำแหน่งโค้ด:**
  - `ensureWorldSystemsV260` — Wrapper `holdGubernatorialElectionV210` (`src/engine.js:35780-35786`)
  - `ensurePartiesV260` (`src/engine.js:32064-32072`)
  - `mergePartiesV260` (`src/engine.js:32556-32557`)
  - `ensureWorldSystemsV260` — Wrapper `callReferendumV250` (`src/engine.js:35969-35972`)
  - `ensureRegionalParliamentsAndGovernorsV210` / `holdGubernatorialElectionV210` (`src/engine.js:13626, 13699`)
- **หลักฐานจาก Node.js Probe (Live Engine `seed = 2026`):**
  ```text
  [1] Seat Overflow after 4 elections on CITY_FR_PAR (total=60):
    Party seats: PTY_127:38, PTY_128:38, PTY_129:38, PTY_130:38, PTY_131:22 => SUM=174 (290.0% of capacity!)
  [2] Organic 3-year sim (1095 ticks): 16 cities violate sum(party.regionalSeats) === totalSeats:
    CITY_FR_PAR (FR): sumP=76 vs total=60 | PTY_127:44, PTY_128:16, PTY_130:16
    CITY_TR_IZM (TR): sumP=55 vs total=42 | PTY_72:13, PTY_76:13, PTY_77:29
    CITY_ID_BTH (ID): sumP=30 vs total=24 | PTY_41:16, PTY_43:8, PTY_493:6
  [3] Referendum Majority Gate Bypass (callReferendumV250):
    After regP LOST: governorPartyId=PTY_127 (RULING), regP.regionalSeats[CITY_FR_PAR]=38/60
    callReferendumV250(requirePartyMajority: true) with LOST regional party => ok=true (PASSED MAJORITY GATE!)
  [4] Tick 0 Seat Underflow (9 Military_Junta cities in MM & LA):
    CITY_MM_NPT (MM): sumP=22 vs total=42 (r=22, o=20)
    CITY_LA_VTE (LA): sumP=40 vs total=60 (r=40, o=20)
  [5] Tier 3 Ceiling Overflow (total=24 @ 96% support):
    rulingSeats=23, oppSeats=Math.max(2, 24-23)=2 => SUM=25 (> totalSeats=24!)
  ```
- **สาเหตุรากเหง้า (Root Cause):**
  1. **Seat Inflation (ไม่ล้างที่นั่งพรรคอื่น):** Wrapper v2.6.0 ของ `holdGubernatorialElectionV210` (บรรทัด 35784–35785) เขียนเฉพาะ `winParty.regionalSeats[city.id] = rSeats` และ `oppParty.regionalSeats[city.id] = cTotal - rSeats` โดย **ไม่ล้าง `p.regionalSeats[city.id]` ของพรรคอื่นๆ ในรัฐเดียวกัน** ทุกครั้งที่พรรคที่ 3–5 ผลัดกันชนะ/ได้ที่ 2 ที่นั่งเก่าจะค้างสะสมจนรวมกันเกิน `totalSeats` ถึงเกือบ 3 เท่า (และใน `mergePartiesV260` บรรทัด 32556–32557 ยังบวกทับโดยไม่ clamp ตาม `totalSeats` และไม่เคลียร์ `secondary.regionalSeats`)
  2. **Referendum Majority Exploit:** ใน `callReferendumV250` (บรรทัด 35969–35972) คำนวณ `sumRegSeats` จาก `p.regionalSeats[c.id]` ของพรรคภูมิภาคทั้งหมด เมื่อพรรคภูมิภาคที่แพ้เลือกตั้งไปแล้วไม่ถูกลบที่นั่งเก่าออก จึงยังผ่านเงื่อนไข `sumRegSeats >= tot * 0.5` และเปิดประชามติปกครองตนเอง/แยกดินแดนได้แม้พรรครัฐบาลกลางเพิ่งชนะถล่มทลาย
  3. **Tick-0 Seat Underflow:** ใน `ensurePartiesV260` (บรรทัด 32070–32072) เมื่อรัฐมีพรรคเดียวหรือพรรคอื่นถูกแบนจน `rivalParty.id === govParty.id` (`MM`, `LA`) เงื่อนไข `if (rivalParty.id !== govParty.id)` ทำให้ที่นั่ง `oSeats` หายไปจากระบบพรรคทั้งก้อน (`9` เมืองตั้งแต่ Tick 0)
  4. **Ceiling Overflow:** สูตร `oppositionSeats = Math.max(2, totalSeats - rulingSeats)` (บรรทัด 13626, 13699) เมื่อ `rulingSeats >= totalSeats - 1` (เช่น Tier 3 `totalSeats = 24` ที่ `localSupportPct = 96%` ได้ `rulingSeats = 23`) จะทำให้ `rulingSeats + oppositionSeats = 25 > 24`
- **แนวทางแก้ไข (Fix Recommendation):**
  - ก่อนเขียน `winParty.regionalSeats[city.id]` ในบรรทัด 35784 ให้วนล้าง `delete p.regionalSeats[city.id]` ของทุกพรรคในรัฐ `st.id` (และเคลียร์ `secondary.regionalSeats` + clamp ผลรวมใน `mergePartiesV260`)
  - ใน `ensurePartiesV260` (บรรทัด 32069–32072): หาก `rivalParty.id === govParty.id` (รัฐพรรคเดียว/รัฐบาลทหาร) ให้ `govParty.regionalSeats[city.id] = cTotal`, `rParl.rulingSeats = cTotal`, `rParl.oppositionSeats = 0`
  - ในบรรทัด 13626 และ 13698–13699: ใช้ `rulingSeats = clamp(Math.round(totalSeats * pct), 1, totalSeats - 2)` แล้วตั้ง `oppositionSeats = totalSeats - rulingSeats` เพื่อให้ผลรวมเท่ากับ `totalSeats` เสมอ 100%

---

### `R2W2-03-04` — `validateAndHealWorld` แต่งตั้ง NPC คนเดียวซ้ำทุกเมืองที่ว่างในรัฐเดียวกัน และยัดเยียดผู้ว่าฯ พลเรือนให้เมืองที่กำลังถูกยึดครอง

- **ระดับความรุนแรง:** P1
- **หมวดหมู่:** Data Integrity / Role Duplication & Occupation Violation
- **ตำแหน่งโค้ด:**
  - `validateAndHealWorld` (`src/engine.js:9923-9937`, เรียกอัตโนมัติทุก 120 วันในบรรทัด 10170 และทุกครั้งที่โหลดเซฟในบรรทัด 10180)
  - `selectBestCandidateForRole` (`src/engine.js:9081-9083`)
- **หลักฐานจาก Node.js Probe (Live Engine `seed = 2026`):**
  ```text
  After validateAndHealWorld on 4 vacant US cities:
    CITY_US_DC -> NPC_1305 (Owen Mercer)
    CITY_US_SD -> NPC_1305 (Owen Mercer)
    CITY_US_TX -> NPC_1305 (Owen Mercer)
    CITY_US_NY -> NPC_1305 (Owen Mercer)
  Unique governors assigned by validateAndHealWorld: 1 / 4

  After captureCity(CITY_UA_ODS -> RU): isOccupied=true, governorId=null
  After validateAndHealWorld on OCCUPIED city: isOccupied=true, governorId=NPC_1086 (Kirill Golubev, stateId=RU)
  ```
- **สาเหตุรากเหง้า (Root Cause):**
  1. `validateAndHealWorld` วนลูปทุกเมืองใน `world.cities` แล้วเรียก `selectBestCandidateForRole(world, c.stateId, 'CITY_GOVERNOR', c.id, rng)` ซึ่งคัดออกเฉพาะ `n.positionId !== 'HEAD_OF_STATE'` และ **ไม่คัดออก NPC ที่เพิ่งถูกแต่งตั้งเป็น `CITY_GOVERNOR` ของเมืองอื่นในรอบเดียวกัน**
  2. เมื่อ `promoteNPC(world, cand, 'CITY_GOVERNOR', c.id)` ทำงานในเมืองแรก คะแนนของ `cand` (เช่น `Owen Mercer`) ยิ่งสูงขึ้นไปอีก ทำให้เมืองว่างที่ 2, 3, 4 ในรัฐเดียวกันเลือก `cand` คนเดิมซ้ำทั้งหมด (ต่างจาก `fillInstitutionalVacancies` ที่กรอง `c.stage <= 5` และ `promoteNPC` ดัน `stage` เป็น 6 จึงไม่ซ้ำ)
  3. `validateAndHealWorld` ไม่ตรวจ `!c.isOccupied` จึงแต่งตั้งผู้ว่าฯ พลเรือนของรัฐผู้ยึดครอง (`RU`) เข้าไปนั่งในเมืองที่เพิ่งถูกยึดครอง (`CITY_UA_ODS`, `isOccupied: true`) ทั้งที่ `captureCity` จงใจตั้ง `city.governorId = null` ไว้
- **แนวทางแก้ไข (Fix Recommendation):**
  - ใน `validateAndHealWorld` (บรรทัด 9928–9936): ข้ามการแต่งตั้งผู้ว่าฯ พลเรือนเมื่อ `c.isOccupied` (หรือใช้ผู้บัญชาการทหารปกครองแทน), สร้าง `Set` ของ `governorId` และ `st.positions` ที่ใช้งานอยู่แล้วในรัฐเพื่อส่งเป็น `excludeIds` ให้ `selectBestCandidateForRole`, และหากไม่มีผู้สมัครว่างให้สร้าง NPC ใหม่ผ่าน `generateContextualNPC`

---

### `R2W2-03-05` — ความไม่สอดคล้องของงบเมืองกับงบรัฐ: `DEVELOP_CITY_INFRA` หัก `$8B` เหมาจ่ายรีดคลังรัฐเล็กแห้ง แถม `% 100` ล้างเมกะโปรเจกต์ใกล้เสร็จทิ้ง

- **ระดับความรุนแรง:** P1
- **หมวดหมู่:** City Budget vs State Budget Consistency / Economic Asymmetry
- **ตำแหน่งโค้ด:**
  - `evaluateNPCUnifiedMind` (`src/engine.js:2242-2253`)
  - `executeArbiterAction` (`src/engine.js:2444-2455`)
  - `ensureCityDeepProfileV170` (`src/engine.js:8583`)
  - `runEconomyCycle` (`src/engine.js:7690-7703`)
- **หลักฐานจาก Node.js Probe (Live Engine `seed = 2026`):**
  ```text
  [1] sum(city.economicOutput) vs state.gdpB (Tick 0 — 16.3x uncalibrated spread):
    Highest: CD sumCity=624.9 vs GDP=780 (0.801x), KE 603.9/920 (0.656x), TH 889.7/1662.6 (0.535x)
    Lowest:  ME sumCity=224.3 vs GDP=4600 (0.049x), IE 69.7/840 (0.083x), US 2406.9/28500 (0.084x)
  [2] Small-state treasury depletion after 365 days (flat -$8B per DEVELOP_CITY_INFRA):
    MN: $65B -> $0B (delta=-65B), PK: $195B -> $6.6B (delta=-188.4B), MM: $85B -> $10.9B (delta=-74.1B)
  [3] Megaproject wraparound destruction:
    ods.projectProgress started at 92 -> after DEVELOP_CITY_INFRA ((92 + 12) % 100 = 4) -> wiped out!
  ```
- **สาเหตุรากเหง้า (Root Cause):**
  1. **Flat `$8B` Cost ไม่สเกลตามขนาดเศรษฐกิจรัฐ:** ใน `executeArbiterAction` (บรรทัด 2446–2450) ผู้ว่าฯ ทุกคนหัก `state.treasuryB -= 8` เท่ากันหมดทั่วโลก เพื่อแลกเพียง `+0.8` infra / `+0.7` econ (ในขณะที่ `runCityGovernanceCycle` แจก `+1.2` infra / `+1.1` econ ฟรี `$0`!) สำหรับรัฐขนาดเล็กอย่างมองโกเลีย (`$65B`) หรือลาว (`$82B`) การกดเพียง 1 ครั้งสูบงบคลังไปถึง `10–12%` ของทั้งประเทศ ทำให้รัฐเล็กคลังแห้งอย่างรวดเร็วภายใน 1 ปี ทั้งที่ไม่ได้ทำสงคราม
  2. **Zero Fiscal Feedback Loop:** เงิน `$8B` ที่จ่ายออกไปใน `DEVELOP_CITY_INFRA` ไม่เคยถูกบันทึกในงบประมาณ/การขาดดุลของรัฐ, ไม่เคยเพิ่ม `st.gdpB`, และไม่เคยคำนวณ `city.economicOutput` หรือ `city.development` ใหม่ ขณะที่ `runEconomyCycle` ก็คำนวณ `st.gdpB` จากสูตรมหภาคแยกขาดจากผลรวม `city.economicOutput` โดยสิ้นเชิง
  3. **Modulo `% 100` ทำลายความคืบหน้าเมกะโปรเจกต์:** บรรทัด 2450 เขียน `city.projectProgress = ((city.projectProgress || 30) + 12) % 100;` เมื่อโครงการจาก `runCityGovernanceCycle` กำลังจะเสร็จที่ `90–99%` การบวก `+12` แล้วหารเอาเศษ `% 100` จะรีเซ็ตกลับเป็น `2–11%` โดยไม่ได้รับรางวัลโครงการเสร็จสิ้นเลย
- **แนวทางแก้ไข (Fix Recommendation):**
  - ปรับต้นทุน `DEVELOP_CITY_INFRA` ให้สเกลตามขนาดเศรษฐกิจรัฐและระดับเมือง (เช่น `costB = clamp(rnd1((state.gdpB || 200) * 0.0025), 0.5, 8)` พร้อมจำกัด `state.treasuryB > Math.max(15, costB * 4)`), อัปเดต `city.economicOutput` และ `city.development` ทุกครั้งที่ `infrastructure`/`economy` เปลี่ยน, และเปลี่ยน `% 100` เป็น `Math.min(100, (city.projectProgress || 30) + 12)` เพื่อให้ `runCityGovernanceCycle` ปิดโครงการได้จริง

---

### `R2W2-03-06` — คีย์โครงสร้างข้อมูลสภาท้องถิ่นผิดชื่อใน 3 ฟังก์ชันหลัก ทำให้ Chronicle พิมพ์ `"undefined"` สด, รายงานมหานครค้างค่าฮาร์ดโค้ด และบอยคอตภาษีผู้ว่าฯ ไม่เพิ่ม `autonomyDemandPct` จริง

- **ระดับความรุนแรง:** P1
- **หมวดหมู่:** Schema Desync / Live UI Corruption / Broken Mechanic
- **ตำแหน่งโค้ด:**
  - `enrichChronicleEventV220` (`src/engine.js:15486-15496`)
  - `generateSpecialChronicleReportV220` (`src/engine.js:16426-16432`)
  - `executeLoserRetaliationV230` (`src/engine.js:20028-20036`)
- **หลักฐานจาก Node.js Probe (Live Engine `seed = 2026`):**
  ```text
  [1] enrichChronicleEventV220 (LIVE output on CITY_TH_BKK):
    "ท้องถิ่นมีสัดส่วนที่นั่งฝ่ายบริหาร undefined ที่นั่ง ต่อฝ่ายค้าน 22 ที่นั่ง (แรงเรียกร้องกระจายอำนาจ undefined%)"
    quickBadges: [..., "🗳️ สภาเมือง undefined:22"]
  [2] generateSpecialChronicleReportV220 (METROPOLIS_PULSE):
    par.rulingCoalitionSeats=undefined -> always prints 32
    rp.policyFocusLabel=undefined      -> always prints "พัฒนาโครงสร้างพื้นฐานและเทคโนโลยี"
    rp.localApprovalPct=undefined      -> always prints 68%
    rp.autonomyDemandPct=undefined     -> always prints 24%
  [3] executeLoserRetaliationV230 (NPC_GOVERNOR_TAX_BOYCOTT on CITY_TH_CNX):
    REAL regionalParliament.autonomyDemandPct: 40 -> 40 (UNCHANGED!)
    DEAD regionalPolitics.autonomyDemandPct:   undefined -> 37 (WRITTEN TO DEAD KEY!)
  ```
- **สาเหตุรากเหง้า (Root Cause):**
  โครงสร้างจริงที่สร้างใน `ensureRegionalParliamentsAndGovernorsV210` (บรรทัด 13622–13631) เก็บฟิลด์ไว้ใต้ `city.regionalPolitics.regionalParliament` ด้วยชื่อ `rulingSeats`, `oppositionSeats`, `localSupportPct`, `autonomyDemandPct`, `localPolicyLabel` แต่โค้ดใน v2.2.0 และ v2.3.0 กลับอ้างชื่อฟิลด์และระดับชั้นออบเจกต์ผิดทั้งหมด:
  - `enrichChronicleEventV220` (บรรทัด 15491, 15495) ใช้ `par ? par.rulingCoalitionSeats : 30` และ `rp ? rp.autonomyDemandPct : 25` เมื่อ `par` และ `rp` มีค่าจริงจึงคืน `"undefined"` ออกสู่หน้าจอผู้ใช้โดยตรง
  - `generateSpecialChronicleReportV220` (บรรทัด 16431) ใช้ `??` กับชื่อฟิลด์ที่ไม่มีอยู่จริง 4 ตัวรวด ทำให้รายงาน `METROPOLIS_PULSE` ของทุกเมืองทั่วโลกแสดงตัวเลขปลอมซ้ำกันตลอดกาล
  - `executeLoserRetaliationV230` (บรรทัด 20033) เขียน `+12` ลง `majorCity.regionalPolitics.autonomyDemandPct` แทนที่จะเป็น `majorCity.regionalPolitics.regionalParliament.autonomyDemandPct` ทำให้กลไกผู้ว่าฯ บอยคอตภาษีไม่เคยส่งผลต่อระบบแบ่งแยกดินแดนหรือประชามติ v2.5.0 ที่อ่านค่าจาก `regionalParliament.autonomyDemandPct` เลย
- **แนวทางแก้ไข (Fix Recommendation):**
  - แก้ไขบรรทัด 15491, 15495 และ 16431 ให้ใช้ `par.rulingSeats ?? 30`, `par.oppositionSeats ?? 20`, `par.localPolicyLabel || ...`, `par.localSupportPct ?? 68`, `par.autonomyDemandPct ?? 24`
  - แก้ไขบรรทัด 20032–20038 ใน `executeLoserRetaliationV230` ให้อ่านและเขียนลง `majorCity.regionalPolitics.regionalParliament.autonomyDemandPct`

---

### `R2W2-03-07` — Infrastructure & Development Drift: `city.development` ค้างแข็ง 470/470 เมือง และเมือง Tier 3–4 โตฟรีเร็วกว่า Tier 1–2 ถึง 2 เท่าโดยไม่อัปเดต `economicOutput` (เอื้ออคติเชิงโครงสร้างแก่ `TH`)

- **ระดับความรุนแรง:** P2
- **หมวดหมู่:** Infrastructure/Development Drift / Strict Neutrality
- **ตำแหน่งโค้ด:**
  - `ensureCityDeepProfileV170` (`src/engine.js:8585`)
  - `runCityGovernanceCycle` (`src/engine.js:9627-9650`)
- **หลักฐานจาก Node.js Probe (Live Engine `seed = 2026`, 1,095 วัน / 3 ปี):**
  ```text
  Tier 1-2 (313 cities): avg dInfra=+5.23, avg dEcon=+4.17, maxed@99=20 (6.4%)
  Tier 3-4 (161 cities): avg dInfra=+8.51, avg dEcon=+8.54, maxed@96=84 (52.2% hit ceiling in 3 yrs!)
  city.development FROZEN despite infra/econ change > 1: 470/470 (100%)
  Tier 3-4 economicOutput STALE despite economy growth:  154/154 (100%)
  Top states by Tier 3-4 count: TH(13), RU(8), ID(5), MM(5), MY(5), FR(5), CA(5), ZA(5)
  ```
- **สาเหตุรากเหง้า (Root Cause):**
  1. `city.development` ถูกกำหนดค่าเพียงครั้งเดียวตอนสร้างโลกในบรรทัด 8585 (`Math.round((infrastructure + economy) * 0.5)`) และ **ไม่เคยถูกอัปเดตอีกเลยทั่วทั้ง `src/engine.js`** ทำให้ข้อมูลพัฒนาการเมืองค้างแข็งในทุกเมือง (470/470) แม้โครงสร้างพื้นฐานจะพังจากสงคราม/ภัยพิบัติหรือโตจนเต็ม 99 แล้วก็ตาม
  2. ใน `runCityGovernanceCycle` (บรรทัด 9643–9649) เมือง Tier 3–4 ที่ `st.stability >= 75 && !c.isOccupied` ได้รับ `+0.2` infra **และ** `+0.2` econ พร้อมกันทุก 20 วัน (`+3.65`/ปี ฟรีโดยไม่ต้องมีผู้ว่าฯ และไม่ต้องรอ `projectProgress >= 100`) ซึ่งเร็วกว่า Tier 1–2 ที่ต้องสะสม `projectProgress` และเลือกเพิ่มได้ทีละอย่าง (`infra` หรือ `econ`) ถึง **2 เท่า** ส่งผลให้กว่าครึ่งของเมือง Tier 3–4 ทั่วโลก (52.2%) พุ่งชนเพดาน 96 ภายในเวลาแค่ 3 ปี
  3. บรรทัด 9645–9648 **ลืมคำนวณ `c.economicOutput` ใหม่** ทำให้เมือง Tier 3–4 ทั้ง 154 เมืองที่เติบโตมี `economicOutput` ค้างที่ค่าเริ่มต้นตลอดกาล
  4. **ผลกระทบต่อ Strict Neutrality:** ประเทศไทย (`TH`) มีเมือง Tier 3–4 สูงถึง **13 เมือง (อันดับ 1 ของโลก)** มากกว่า `RU` (8) และสูงกว่าชาติอื่นกว่า 2.6 เท่า จึงได้รับอานิสงส์การโตฟรีแบบ Fast-Track ซ้ำซ้อนจากที่รายงานรอบแรกพบความเหลื่อมล้ำใน Tier 1–2 แล้ว
- **แนวทางแก้ไข (Fix Recommendation):**
  - ปรับอัตราโต Tier 3–4 ให้ช้ากว่าและสมจริงกว่า Tier 1–2 (เช่น `+0.08` ต่อรอบ พร้อมมีเงื่อนไข `st.treasuryB > 15` และกลไกเสื่อมสภาพเล็กน้อยเมื่อรัฐขาดเสถียรภาพหรือเกิดสงคราม)
  - อัปเดตทั้ง `c.economicOutput` และ `c.development = Math.round((c.infrastructure + c.economy) * 0.5)` ในทุกเส้นทางที่เปลี่ยน `infrastructure` หรือ `economy` (ทั้ง Tier 1–2, Tier 3–4, `DEVELOP_CITY_INFRA`, `captureCity`, และภัยพิบัติ)

---

### `R2W2-03-08` — ขาด Term Limits ในระบอบประชาธิปไตย, ผู้ว่าฯ ชนะต่อสมัยไม่เคยอัปเดต `rulingSeats`, และการสืบทอดหลังถอดถอน/จำคุกไม่รีเซ็ต `termCount` และไม่ซิงก์ `governorPartyId`

- **ระดับความรุนแรง:** P2
- **หมวดหมู่:** Governor Term Limits / Impeachment Succession / Seat Staleness
- **ตำแหน่งโค้ด:**
  - `holdGubernatorialElectionV210` (`src/engine.js:13664-13676`)
  - `handleNPCSuccession` (`src/engine.js:10950-10976`)
  - `applyScandalVerdictAndFalloutV240` (`src/engine.js:22892-22921`)
- **หลักฐานจาก Node.js Probe (Live Engine `seed = 2026`):**
  ```text
  [1] Term Limits & Incumbent Seat Staleness (CITY_US_SD, US Democracy):
    After 6 incumbent elections: termCount=7, localSupportPct=96%, rulingSeats=31/42 (73.8% — FROZEN!)
  [2] Organic 3-year sim (1095 ticks):
    184 cities have >= 8 seats divergence between localSupportPct and rulingSeats
    Examples: CITY_RU_MO (sup=92%, rulingSeats=39/60 vs exp 55), CITY_EU_WA (sup=88%, rulingSeats=23/42 vs exp 37)
  [3] Impeachment/Arrest Succession (handleNPCSuccession on CITY_TH_BKK):
    Old gov: NPC_1006 (termCount=3, governorPartyId=PTY_1)
    New gov: NPC_1531 (partyId=PTY_2)
    Result:  bkk.regionalPolitics.termCount=3 (NOT reset to 1!), governorPartyId=PTY_1 (!== newGov.partyId PTY_2)
  ```
- **สาเหตุรากเหง้า (Root Cause):**
  1. **ไม่มี Term Limits:** `holdGubernatorialElectionV210` (บรรทัด 13664–13675) ไม่มีการจำกัดจำนวนสมัย (`termCount`) แม้ในรัฐ `Democracy` / `Federal_Union` ผู้ว่าฯ คนเดิมจึงลงชิงและชนะได้ไม่รู้จบ (`termCount = 7+`)
  2. **ไม่คำนวณ `rulingSeats` ใหม่เมื่อผู้ว่าฯ เดิมชนะ:** ในสาขา `if (incumbentWins)` (บรรทัด 13669–13675) เพิ่ม `localSupportPct` ขึ้น `+2..7` แต่ไม่เคยคำนวณ `rulingSeats` และ `oppositionSeats` ใหม่ (คำนวณเฉพาะในสาขา `else` บรรทัด 13698–13699) อีกทั้งระบบอื่นที่ปรับ `localSupportPct` (เช่นบรรทัด 34674) ก็ไม่ซิงก์ที่นั่ง ทำให้เกิดความคลาดเคลื่อนถึง **184 เมือง** ใน 3 ปี
  3. **การสืบทอดหลังถอดถอน/จำคุกไม่ซิงก์ `regionalPolitics`:** เมื่อผู้ว่าฯ ถูกพิพากษาจำคุก (`CONVICTED`) หรือถูกปลด/ลาออก (`RESIGNED_OR_DISMISSED`) ใน `applyScandalVerdictAndFalloutV240` แล้วเรียก `handleNPCSuccession` (บรรทัด 10960) โค้ดอัปเดตแค่ `world.cities[oldNodeId].governorId = successor.id` แต่ไม่รีเซ็ต `rp.termCount = 1`, ไม่ซิงก์ `rp.governorPartyId` / `rp.governorParty` กับพรรคของ `successor`, และไม่ปรับ `nextElectionYear` ให้จัดเลือกตั้งซ่อม
- **แนวทางแก้ไข (Fix Recommendation):**
  - เพิ่ม Term Limit ตามระบอบการปกครอง (เช่น `Democracy` / `Federal_Union` จำกัด `maxTerms = 2` หรือ `3` — หาก `rp.termCount >= maxTerms` ให้บังคับเปิดสนามผู้สมัครใหม่โดยไม่ให้ `oldGov` ลงซ้ำ)
  - ในสาขา `if (incumbentWins)` ของ `holdGubernatorialElectionV210`: คำนวณ `rulingSeats` และ `oppositionSeats` ใหม่ให้สอดคล้องกับ `localSupportPct`
  - ใน `handleNPCSuccession` (บรรทัด 10960): เมื่อ `oldPosId === 'CITY_GOVERNOR'` ให้รีเซ็ต `rp.termCount = 1`, อัปเดต `rp.governorId` / `rp.governorName`, ซิงก์ `rp.governorPartyId` ให้ตรงกับพรรคของ `successor` (หากมี), และเลื่อน `rp.nextElectionYear = Math.min(rp.nextElectionYear, world.year + 1)` ในระบอบประชาธิปไตยเพื่อสะท้อนการเลือกตั้งซ่อม

---

### `R2W2-03-09` — เมืองที่ผู้ว่าฯ เสียชีวิตหรือเกษียณตามธรรมชาติจะว่างตำแหน่งยาวนานกว่า 35–120 วันก่อนได้รับการเติมตำแหน่ง

- **ระดับความรุนแรง:** P3
- **หมวดหมู่:** Governor Lifecycle / Vacancy Pacing
- **ตำแหน่งโค้ด:**
  - `unassignNPCFromPosts` (`src/engine.js:2639-2641`)
  - `fillInstitutionalVacancies` (`src/engine.js:2653-2696`, เรียกเฉพาะในรอบปีบรรทัด 2539)
  - `validateAndHealWorld` (`src/engine.js:9928-9936`, เรียกทุก 120 วันในบรรทัด 10170)
- **หลักฐานจาก Node.js Probe (Live Engine `seed = 2026`):**
  ```text
  4 vacant US cities (CITY_US_DC, CITY_US_SD, CITY_US_TX, CITY_US_NY) after 35 days of stepDay:
    CITY_US_DC: govId=null | CITY_US_SD: govId=null | CITY_US_TX: govId=null | CITY_US_NY: govId=null
  Unique governors assigned: 0 / 4 (remain headless until tick 120!)
  ```
- **สาเหตุรากเหง้า (Root Cause):**
  เมื่อผู้ว่าฯ เสียชีวิตหรือเกษียณผ่าน `unassignNPCFromPosts` (บรรทัด 2639–2641) โค้ดตั้ง `c.governorId = null` โดยไม่ตั้ง `st.vacancyDirty = true` และไม่เรียกการแต่งตั้งรักษาการหรือเลือกตั้งซ่อม ส่งผลให้เมืองหลวงและมหานครสำคัญไร้ผู้ว่าฯ นานสูงสุดถึง 120 วันจนกว่า `validateAndHealWorld` จะรัน (ซึ่งเมื่อรันแล้วก็ไปชนบั๊กแต่งตั้ง NPC ซ้ำทุกเมืองใน `R2W2-03-04`)
- **แนวทางแก้ไข (Fix Recommendation):**
  - ใน `unassignNPCFromPosts` (บรรทัด 2640): เมื่อล้าง `c.governorId = null` ให้ตั้ง `st.vacancyDirty = true` (หาก `!c.isOccupied`) และเพิ่มรอบตรวจ `st.vacancyDirty` ทุก 15–30 วันใน `stepDay` เพื่อเรียก `fillInstitutionalVacancies` (หรือจัดเลือกตั้งซ่อมใน `runRegionalPoliticsAndGubernatorialCycleV210`) อย่างเป็นธรรมชาติ
