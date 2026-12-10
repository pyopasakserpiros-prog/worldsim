# รายงานการตรวจสอบเชิงลึก W3-08: Edit Hub & God-Sandbox Editing Completeness & Safety

- **รหัสผู้ตรวจ (Auditor ID):** `W3-08`
- **ขอบเขต:** Edit Hub (9 แท็บ), Inline Entity Editors (7 ฟอร์ม + 28 หน้า Entity), ระบบ `+เพิ่มเมือง`, `PLAYER EDITS CASCADE`, User Edit Helpers (`src/ui.js`, `src/engine.js`, `index.html`)
- **เป้าหมายการตรวจสอบ:** World 2026 v2.7.1 (`/working_dir/c_e0709140ac013b10/world2026_dev/`) — ตรวจสอบแบบ Read-Only (ไม่แก้ไขไฟล์ต้นฉบับ)
- **วันที่ตรวจสอบ:** 2026-12-10
- **มุมมองหลัก (Core Design Lens):** เกมต้องเป็น **Pure Observer + God-Sandbox Edit Only** — การแก้ไขผ่าน Edit Hub และ Inline Edit ต้องทำงานได้จริง ครอบคลุมระบบสำคัญของโลก ซิงก์ผลกระทบเข้าสู่การจำลอง (`PLAYER EDITS CASCADE`) ไม่ถูกเขียนทับใน Tick ถัดไปหรือหลัง Save/Load และไม่ทำลาย Invariants (`NaN`, ค่าติดลบ, Ghost IDs)

---

## สรุปภาพรวมผลการตรวจสอบ (Executive Summary)

| ระดับความรุนแรง | จำนวน (รายการ) | รหัสประเด็น |
| --- | :---: | --- |
| **P0 (Critical — ทำลาย Data Integrity / Ghost State)** | **3** | `W3-08-01`, `W3-08-02`, `W3-08-03` |
| **P1 (High — ค่าถูกเขียนทับ / บั๊กตั้งค่า 0 ไม่ได้ / ช่องว่าง v2.1–v2.7)** | **7** | `W3-08-04` – `W3-08-10` |
| **P2 (Medium — UX พัง / คำสั่งแมนนวลหลงเหลือ / อคติ `'TH'`)** | **6** | `W3-08-11` – `W3-08-16` |
| **P3 (Low — โค้ด Cascade ไร้ UI / Non-Deterministic Spawner)** | **2** | `W3-08-17`, `W3-08-18` |
| **รวมทั้งหมด** | **18** | **100% ยืนยันด้วยโค้ดและ Node Headless Runtime** |

---

## รายละเอียดผลการตรวจสอบทั้งหมด (Detailed Findings)

### `W3-08-01` — `applyPlayerEditCascade` และ `createCustomCity` ไร้ Input Validation (`NaN`, ค่าติดลบ, พิกัดนอกแผนที่)
- **Severity:** `P0`
- **Category:** Input Validation & Invariant Safety
- **Location:** `src/engine.js:12336-12405` (`applyPlayerEditCascade`), `src/engine.js:3397-3448` (`createCustomCity`)
- **Evidence & Root Cause:**
  1. `applyPlayerEditCascade` ทำ `Object.assign(npc, changes)` (`src/engine.js:12344`), `Object.assign(st, changes)` (`src/engine.js:12378`), `Object.assign(war, changes)` (`src/engine.js:12398`) และ `Number(changes.score)` (`src/engine.js:12388`) โดยไม่มีการตรวจสอบ `Number.isFinite(...)` หรือ `clamp(...)`
  2. ทดสอบรันจริงใน Node ด้วย `applyPlayerEditCascade(w, 'state', 'US', { stability: NaN, approval: -50, gdpB: -999 })` ผลลัพธ์คือ `st.stability === NaN`, `st.approval === -50`, `st.gdpB === -999` ถูกเขียนลง `world.states.US` ทันที
  3. `createCustomCity(w, { stateId: 'NO_SUCH_STATE', name: '', x: NaN, y: -9999, popM: -5 })` ยอมรับค่า `x: NaN`, `y: -9999`, `popM: -5` ลงใน `world.cities` โดยไม่ clamp และไม่เช็ก `Number.isFinite`
- **Domino Impact:** ค่า `NaN` หรือ GDP/ประชากรติดลบจะแพร่กระจาย (NaN Propagation) ไปยัง `debtToGdpPct`, `militaryPowerScore`, `recalculateNPCPowerModel`, กราฟการเงิน และทำให้แผนที่หรือระบบเศรษฐกิจล่มทั้งโลก
- **Recommended Fix:** สร้าง helper `sanitizeEditNumber(val, min, max, fallback)` ตรวจสอบ `Number.isFinite(Number(val))` ก่อน `clamp` ในทั้ง `applyPlayerEditCascade`, `createCustomCity`, และทุก save handler ใน `src/ui.js` (รวมถึงตรวจพิกัด `x` ในช่วง `[0, 1000]` และ `y` ในช่วง `[0, 520]` สำหรับ `createCustomCity`)

---

### `W3-08-02` — `setDiplomaticStatus` เขียนทับอ็อบเจกต์ความสัมพันธ์ทั้งก้อน ทำข้อมูลการทูต v2.0 หาย 19 ฟิลด์ และไม่ซิงก์ `tier20`
- **Severity:** `P0`
- **Category:** Data Destruction & Simulation Desync
- **Location:** `src/engine.js:2868-2910` (`setDiplomaticStatus`), `src/ui.js:4594-4619` (`renderEditWarsAndAlliances`)
- **Evidence & Root Cause:**
  1. ใน `src/engine.js:2875-2876`:
     ```js
     stA.relations[stateBId] = { status: newStatus, score: scoreMap[newStatus] || 50 };
     stB.relations[stateAId] = { status: newStatus, score: scoreMap[newStatus] || 50 };
     ```
     การกำหนดอ็อบเจกต์ใหม่ทับของเดิมทำให้ฟิลด์การทูต v2.0 ทั้ง 19 ฟิลด์ (`tradeVolumeB`, `militaryCoop`, `diplomaticTrust`, `economicDependency`, `intelSharing`, `rivalryScore`, `borderTension`, `historicalGrievance`, `strategicPartnership`, `proxyLevel`, `armsDependency`, `trust`, `tradeDependency`, `militaryDependency`, `ideologicalAffinity`, `intelligenceActivity`, `economicPressure`, `tier20`, `whyDiplomacy`) **หายเกลี้ยง** (ยืนยันด้วย Node Test 3: `before keys: 21` -> `after keys: 2`)
  2. `renderEditWarsAndAlliances` (`src/ui.js:4605, 4614`) เรียก `Engine.setDiplomaticStatus` โดยตรงแทน `Engine.applyPlayerEditCascade(world, 'diplomacy', ...)` ทำให้ `syncDiplomaticTierV200` ไม่ถูกเรียกใช้เลย
- **Domino Impact:** ทันทีที่ผู้เล่นปรับความสัมพันธ์หรือประกาศ/ยุติสงครามผ่าน Edit Hub ข้อมูล `tradeDependency`, `armsDependency`, `tier20` และ `borderTension` ของคู่ประเทศนั้นถูกรีเซ็ตหายไปทั้งหมด ส่งผลให้ AI การทูต, สงครามการค้า และระบบพันธมิตรประเมินผิดพลาด
- **Recommended Fix:** เปลี่ยน `setDiplomaticStatus` ให้ mutate ฟิลด์เดิม (`Object.assign(stA.relations[stateBId] || {}, { status: newStatus, score: ... })`) แทนการสร้างอ็อบเจกต์ใหม่ทับ และเรียก `syncDiplomaticTierV200(rel)` / `syncDiplomaticTierV200(rev)` ทุกครั้ง พร้อมให้ UI เรียกผ่าน `applyPlayerEditCascade(world, 'diplomacy', ...)`

---

### `W3-08-03` — การเปลี่ยนตำแหน่ง NPC ผ่าน Edit Hub (`promoteNPC`) ก่อให้เกิด Ghost / Duplicate Officeholders
- **Severity:** `P0`
- **Category:** Entity Graph Integrity / Ghost IDs
- **Location:** `src/ui.js:4350-4353` (`btnSaveNpcEdit`), `src/engine.js:2583-2597` (`promoteNPC`)
- **Evidence & Root Cause:**
  1. เมื่อผู้เล่นเปลี่ยน `<select id="selEditNpcPos">` ใน Edit Hub (`renderEditNPCs`) เช่น เปลี่ยนตัวละครเป็น `HEAD_OF_STATE` หรือ `SUPREME_COMMANDER`, `btnSaveNpcEdit` เรียก `Engine.promoteNPC(world, npc, newPos, npc.assignedNodeId)`
  2. `promoteNPC` (`src/engine.js:2583-2597`) แก้ไขเฉพาะ `npc.positionId`, `npc.positionTitle`, `npc.authority` บนตัว NPC แต่ **ไม่เคยอัปเดต `st.positions[newPos]`**, **ไม่เคยล้างตำแหน่งเก่าใน `st.positions`**, และ **ไม่เคยปลดผู้ดำรงตำแหน่งคนเดิม** (ยืนยันด้วย Node Test 2: หลัง promote NPC เป็น `HEAD_OF_STATE` ของ `JP`, `npc.positionId === 'HEAD_OF_STATE'` แต่ `w.states.JP.positions.HEAD_OF_STATE` ยังชี้ไปที่ `NPC_1101` คนเดิม)
- **Domino Impact:** รัฐจะมีผู้นำสูงสุดหรือ ผบ.สส. ซ้ำซ้อน 2 คนพร้อมกัน หน้ารัฐและ AI การตัดสินใจยังคงใช้คนเดิมใน `st.positions` ขณะที่หน้าตัวละครและ Power Network นับอีกคนเป็นผู้นำ สร้างความขัดแย้งตลอดการจำลอง
- **Recommended Fix:** สร้างฟังก์ชัน `assignNPCPositionInEditHub(world, npc, newPosId)` ที่ (1) เรียก `unassignNPCFromPosts(world, npc)` ก่อน, (2) หาก `st.positions[newPosId]` มีผู้ครองตำแหน่งเดิม ให้ลดตำแหน่งคนเดิมเป็น `SENIOR_OFFICIAL` และล้าง slot, (3) ตั้ง `st.positions[newPosId] = npc.id` (และ node slot เช่น `governorId`/`commanderId`/`ceoId` หากตรงประเภท) แล้วค่อยเรียก `promoteNPC` + `analyzeStatePowerNetwork`

---

### `W3-08-04` — บั๊ก Falsy-Zero (`Number(val) || fallback`) ใน 15+ ฟิลด์ ทำให้ผู้เล่นตั้งค่า `0` ไม่ได้จริง
- **Severity:** `P1`
- **Category:** Input Validation / Silent Rejection
- **Location:** `src/ui.js:3761-3762, 3892-3893, 4060-4061, 4344, 4358-4362, 4486-4487, 4492, 4497-4499, 4736-4739, 7603-7604, 7616-7617, 7631-7634, 7659-7661, 7672, 7684`
- **Evidence & Root Cause:**
  โค้ดจำนวนมากใช้ pattern `Number(input.value) || fallback` เช่น:
  - `st.stability = Math.min(100, Math.max(0, Number(document.getElementById('inpStStab').value) || 75));` (`src/ui.js:4486`, `7603`)
  - `camp.readiness = Math.min(100, Math.max(0, Number(document.getElementById('inpCampReadiness').value) || 80));` (`src/ui.js:3892`)
  - `npc.meritScore = Math.min(100, Math.max(0, Number(document.getElementById('inpNpcMerit').value) || 50));` (`src/ui.js:4344`)
  - `spyNet.informantsCount = Math.max(0, Number(document.getElementById('inpSpyInformants').value) || 2);` (`src/ui.js:4737`)
  ใน JavaScript ค่า `0` เป็น falsy ดังนั้นเมื่อผู้ใช้กรอก `0` เพื่อทดสอบสถานการณ์วิกฤต (เช่น Stability = 0% เพื่อดูการปฏิวัติ, Informants = 0 เพื่อล้างสายลับ) ระบบจะตีความเป็น `75`, `80`, `50`, `2` แทน (ยืนยันด้วย Node Test 11)
- **Domino Impact:** ผู้เล่นในโหมด God-Sandbox ไม่สามารถทดลองค่าสุดโต่งที่ `0` ได้เลย ค่าจะเด้งกลับไปเป็นค่ากลางอย่างเงียบๆ
- **Recommended Fix:** แทนที่ `Number(x) || fallback` ทุกจุดด้วยฟังก์ชันช่วย `parseNum(val, fallback)`:
  ```js
  const parseNum = (v, fb) => { const n = Number(v); return v !== '' && Number.isFinite(n) ? n : fb; };
  ```

---

### `W3-08-05` — การแก้ไข Inline ของกองทัพ (`army`) และเรือรบ (`ship_vessel`) ถูกเขียนทับใน 60 Tick และหาย 100% เมื่อ Save/Load
- **Severity:** `P1`
- **Category:** Silent Overwrite & Save/Load Persistence Loss
- **Location:** `src/ui.js:6506-6519, 7657-7665` (`btnSaveInlineArmy`), `src/ui.js:7011-7023, 7683-7690` (`btnSaveInlineShip`), `src/engine.js:2934-2938` (`serializeWorldForSave`), `src/engine.js:5270-5272` (`ensureDeepMilitaryGraphV150`)
- **Evidence & Root Cause:**
  1. `ensureDeepMilitaryGraphV150` (`src/engine.js:5270-5271`) คำนวณ `ar.troops = troops || 18500` และ `ar.reserveTroops = Math.round(ar.troops * 0.65)` ทับค่าเดิมทุกครั้งที่ sync (ทุก 60 tick หรือเมื่อเปิดหน้า Military Hub) โดยไม่ตรวจ `ar.playerEdited` (ยืนยันด้วย Node Test 6a: แก้ `troops: 999999, readiness: 12, morale: 15` ถูกเขียนทับกลับเป็น `85000, 92, 88` ทันที)
  2. `serializeWorldForSave` (`src/engine.js:2934-2938`) สั่ง `delete clone.armies; delete clone.ships; delete clone.militaryUnits;` เพื่อลดขนาดไฟล์ Save ทำให้เมื่อโหลด Save กลับมา การแก้ไขทั้งหมดบน Army และ Ship หาย 100% (ยืนยันด้วย Node Test 6b: `ship.readiness 11 -> 95`, `ship.damage 88 -> 0`)
- **Domino Impact:** ฟอร์ม Inline Edit ของกองทัพและเรือรบกลายเป็น "ปุ่มหลอก" ที่ค่าเด้งกลับเองโดยผู้เล่นไม่รู้ตัว
- **Recommended Fix:** (1) สำหรับ `ar.troops` ควรกระจายส่วนต่างลงค่าย (`world.camps`) ที่สังกัดกองทัพนั้น หรือเก็บ `world.playerEditsOverlay = { armies: {}, ships: {} }` ที่ไม่ถูกลบใน `serializeWorldForSave` และถูก re-apply หลัง `ensureDeepMilitaryGraphV150` สร้างกราฟเสร็จ

---

### `W3-08-06` — การแก้ไขรัฐใน Edit Hub ไม่ซิงก์ `partyV260` / `democracyState` / `debtToGdpPct` และ `st.playerEdited = true` แช่แข็งระบบการเมืองถาวร
- **Severity:** `P1`
- **Category:** Silent Overwrite / Multi-System Desync / Permanent Freeze
- **Location:** `src/ui.js:4483-4504` (`btnSaveStateEdit`), `src/ui.js:7600-7610` (`btnSaveInlineState`), `src/engine.js:10440`, `12374-12381`, `12704-12709`
- **Evidence & Root Cause:**
  1. **ไม่ซิงก์ `partyV260`:** เมื่อแก้พลัง `st.factions[idx].power` (`src/ui.js:4489-4495`) ระบบไม่ซิงก์ไปยัง `world.partyV260.parties` (ที่นั่งสภา/คะแนนนิยมพรรค/พรรคร่วมรัฐบาลไม่เปลี่ยนเลย — ยืนยันด้วย Node Test 5)
  2. **ไม่ซิงก์ `democracyState.coalitionStability`:** แก้ `st.coalitionStability = 15` แต่ `st.democracyState.coalitionStability` ยังค้างที่ `88` (Node Test 5) ทั้งที่ `recalculateNPCPowerModel` (`src/engine.js:10440`) อ่านจาก `st.democracyState.coalitionStability`!
  3. **ไม่ซิงก์ `sovereignDebt.debtToGdpPct`:** แก้ `st.gdpB` จากปกติเป็น `$999,999B` แต่ `st.sovereignDebt.debtToGdpPct` ยังค้างอยู่ที่ `123%` (Node Test 9) จนกว่าจะถึงรอบคำนวณการเงินรายเดือน
  4. **แช่แข็งระบบการเมืองถาวร:** `applyPlayerEditCascade('politics', ...)` ตั้ง `st.playerEdited = true` (`src/engine.js:12377`) ซึ่งใน `stepDay` (`src/engine.js:12704`) มีเงื่อนไข `if (!st.playerEdited)` ครอบการอัปเดต `economicPressure`, `oppositionPressure`, `militaryLoyalty`, และ `coalitionStability` — ทำให้รัฐที่ถูกแก้แม้แต่ฟิลด์เดียว (เช่น `doctrineType`) จะ **หยุดวิวัฒนาการแรงกดดันการเมืองไปตลอดกาล**!
  5. **ความไม่สม่ำเสมอ:** `btnSaveInlineState` (`src/ui.js:7600-7610`) ไม่เรียก `applyPlayerEditCascade` เลย จึงไม่ซิงก์ `analyzeStatePowerNetwork` และไม่บันทึกลง Chronicle
- **Domino Impact:** ข้อมูลการเมืองระหว่างแท็บ States, Parties v2.6.0, Power Network และ Finance ขัดแย้งกันเอง และโลกหยุดตอบสนองต่อสงคราม/วิกฤตในรัฐที่ผู้เล่นเคยแก้ไข
- **Recommended Fix:** ลบการแช่แข็งถาวร `if (!st.playerEdited)` ออก (ให้การจำลองคำนวณต่อจากค่าที่ผู้เล่นตั้งเป็นฐานใหม่แทนการล็อกตายตัว), ซิงก์ `st.democracyState.coalitionStability = st.coalitionStability`, คำนวณ `debtToGdpPct` ใหม่ทันทีเมื่อแก้ `gdpB`, เพิ่ม bridge ซิงก์สัดส่วน `st.factions` <-> `world.partyV260`, และให้ `btnSaveInlineState` เรียก `applyPlayerEditCascade`

---

### `W3-08-07` — การแก้ไข NPC ไม่ซิงก์ `npc.ambition` / Derived Abilities และล็อก `_manualRealInfluence` ถาวรโดยไม่ตั้งใจ
- **Severity:** `P1`
- **Category:** Silent Desync & Unintended Permanent Lock
- **Location:** `src/ui.js:4340-4366` (`btnSaveNpcEdit`), `src/ui.js:7629-7638` (`btnSaveInlinePerson`), `src/engine.js:10341-10359, 10526-10556, 12340-12350`
- **Evidence & Root Cause:**
  1. **Desync `ambition`:** ทั้ง `btnSaveNpcEdit` (`src/ui.js:4343`) และ `btnSaveInlinePerson` (`src/ui.js:7632`) แก้เฉพาะ `npc.personality.ambition` แต่ไม่แก้ `npc.ambition` (Node Test 8: `personality.ambition = 99` แต่ `npc.ambition` ยังเป็น `93`) ทั้งที่ระบบ v2.0–v2.7 (`evaluateStateAllianceCalculusV210:14446`, `recalculateNPCPowerModel:10584`) อ่านจาก `npc.ambition`
  2. **Derived Abilities ไม่คำนวณใหม่:** เมื่อแก้ `npc.intelligence` หรือ `npc.knowledge.military/administration/politics`, `ensureNPCPowerModelV200` (`src/engine.js:10341-10359`) ตรวจ `if (npc.militaryAbility === undefined)` จึง **ไม่คำนวณใหม่เลย** (Node Test 8: แก้ `knowledge.military = 100` แต่ `npc.militaryAbility` ยังคงเป็น `46`!)
  3. **ล็อก Power ถาวรโดยไม่ตั้งใจ:** `btnSaveNpcEdit` ส่ง `realInfluence`, `politicalPower`, `militaryInfluence` เข้า `applyPlayerEditCascade` เสมอ (แม้ผู้ใช้แก้แค่อายุหรือสังกัด) ทำให้ตั้งค่า `_manualRealInfluence`, `_manualPoliticalPower`, `_manualMilitaryInfluence` (`src/engine.js:12345-12348`) ซึ่งจะ override การคำนวณอำนาจจริงของ NPC คนนั้นไปตลอดกาลใน `recalculateNPCPowerModel` (`src/engine.js:10531-10556`)
  4. **`btnSaveInlinePerson` ข้าม Cascade & Save Protection:** ไม่เรียก `applyPlayerEditCascade`, ไม่ตั้ง `npc.playerEdited = true` (ทำให้ `serializeWorldForSave` ลบฟิลด์หลายตัวเมื่อเซฟ), และไม่ตั้ง `npc._powerDirty = true`
- **Domino Impact:** ผู้เล่นสร้าง "นายพลอัจฉริยะ" (IQ 99, Military Knowledge 100) แต่ค่า `militaryAbility` ในการรบจริงยังต่ำเท่าเดิม และ NPC ที่ถูกแก้เพียงเล็กน้อยจะถูกแช่แข็งค่าอำนาจจริงไม่ให้ขึ้นลงตามผลงานหรือเรื่องอื้อฉาว
- **Recommended Fix:** ซิงก์ `npc.ambition = npc.personality.ambition`, คำนวณ Derived Abilities ใหม่ใน `applyPlayerEditCascade('npc', ...)`, ส่ง `_manual*` เฉพาะเมื่อค่าใน input เปลี่ยนจากค่าเดิม (พร้อมปุ่ม "ปลดล็อกให้ AI คำนวณอัตโนมัติ"), และให้ `btnSaveInlinePerson` เรียก `applyPlayerEditCascade`

---

### `W3-08-08` — การแก้ไขสมาชิกพันธมิตรใน Edit Hub ไม่ตั้ง `al.playerEdited = true` ทำให้สมาชิกที่ถูกลบเด้งกลับมาเมื่อโหลดเซฟ
- **Severity:** `P1`
- **Category:** Silent Overwrite on Save/Load
- **Location:** `src/ui.js:4621-4633` (`button[data-toggle-alliance]`), `src/engine.js:14399-14401` (`ensureAllianceArchitectureV210`)
- **Evidence & Root Cause:**
  1. ใน `src/engine.js:14399-14401` โค้ดป้องกันไว้ชัดเจนว่า:
     ```js
     if (!cur.playerEdited) {
       ca.members.forEach((m) => { if (!cleanedMembers.includes(m)) cleanedMembers.push(m); });
     }
     ```
  2. แต่ใน `src/ui.js:4621-4633` เมื่อผู้เล่นคลิกเอาประเทศสมาชิกออกจากพันธมิตร (เช่น เอาสมาชิกออกจาก NATO/ASEAN/EU) โค้ดทำแค่ `al.members = al.members.filter(...)` โดย **ลืมตั้ง `al.playerEdited = true`** และไม่เรียก `evaluateStateAllianceCalculusV210`
  3. ยืนยันด้วย Node Test 7: หลังลบสมาชิกออกแล้ว Save -> Load (`migrateWorld`), สมาชิกที่ถูกลบ **ถูกดึงกลับเข้าพันธมิตรโดยอัตโนมัติ** (`alAfter.members.includes(removedMember) === true`)
- **Domino Impact:** การปรับโครงสร้างพันธมิตรโลกในโหมด God-Sandbox จะพังและย้อนกลับเป็นค่าเริ่มต้นทันทีที่ผู้เล่นเซฟแล้วโหลดเกมใหม่
- **Recommended Fix:** เพิ่ม `al.playerEdited = true;` ใน `data-toggle-alliance` handler (`src/ui.js:4626-4630`), อัปเดต `evaluateStateAllianceCalculusV210` ของรัฐที่เกี่ยวข้อง และบันทึกลง Chronicle

---

### `W3-08-09` — `btnSaveInlineEq` แก้ไข Singleton `Engine.EQUIPMENT_CATALOG` โดยตรง ไม่บันทึกลงเซฟและรั่วข้ามเกมใหม่
- **Severity:** `P1`
- **Category:** State Persistence & Cross-Session Leak
- **Location:** `src/ui.js:7693-7702` (`btnSaveInlineEq`)
- **Evidence & Root Cause:**
  `btnSaveInlineEq` แก้ไข `sp.costM`, `sp.fuelUse`, `sp.maintNeed` บนอ็อบเจกต์จาก `Engine.EQUIPMENT_CATALOG` โดยตรง (ซึ่งเป็น constant object ในระดับ module ไม่ได้อยู่ใน `world` state) ยืนยันด้วย Node Test 13: เมื่อแก้ไข `M1A2_SEPv3.costM = 999.9` แล้วสร้างโลกใหม่ด้วย `createInitialWorld(12345)` ค่า `999.9` ยังคงติดไปกับโลกใหม่ และเมื่อรีเฟรชหน้าเว็บหรือโหลด Save ค่าที่แก้จะหายทั้งหมด
- **Domino Impact:** ค่าสเปกยุทโธปกรณ์ที่แก้ในโหมด Sandbox จะไม่ติดไปกับไฟล์ Save และปนเปื้อนการจำลองรอบใหม่ใน session เดียวกัน
- **Recommended Fix:** เก็บค่าปรับแต่งสเปกยุทโธปกรณ์ไว้ใน `world.equipmentOverrides[modelId]` แทนการแก้ `EQUIPMENT_CATALOG` โดยตรง และให้ `findEquipmentSpec(modelId, world)` merge override จาก `world`

---

### `W3-08-10` — ช่องว่างความครอบคลุม Edit-Sandbox (v2.1–v2.7 Coverage Gaps): ระบบหลัก 9 กลุ่มยังแก้ไขไม่ได้เลย
- **Severity:** `P1`
- **Category:** Edit-Sandbox Coverage Gap
- **Location:** `src/ui.js:3567-3577` (`renderEditCenter` มีเพียง 9 แท็บยุค v1.x–v2.0), `src/ui.js:7598-7703` (Inline Edit ครอบคลุมเพียง 7 ประเภท)
- **Evidence & Root Cause:**
  โครงสร้าง Edit Hub ยังค้างอยู่ที่สถาปัตยกรรม v2.0 โดยไม่มีหน้าต่างหรือฟอร์มแก้ไขสำหรับระบบใหญ่ที่เพิ่มเข้ามาใน v2.1–v2.7 ดังนี้:

| # | ระบบย่อย (Version) | โครงสร้างข้อมูลใน `world` | สถานะใน Edit Hub / Inline Edit | ฟิลด์สำคัญที่ควรแก้ไขได้ใน God-Sandbox |
| :-: | --- | --- | --- | --- |
| 1 | **Central Bank & Sovereign Debt (v2.1)** | `st.centralBank`, `st.sovereignDebt` | ❌ ไม่มีทั้งคู่ | `interestRatePct`, `inflationPct`, `fxReservesB`, `goldReservesTons`, `exchangeRateIndex`, `currencyStability`, `independence`, `totalDebtB`, `bondYieldPct` |
| 2 | **Parties, Parliament & Coalitions (v2.6.0)** | `world.partyV260`, `st.partySystemV260` | ❌ ไม่มีทั้งคู่ | `supportPct`, `seats`, `ideology`, `rulingPartyId`, `coalitionIds`, `leaderId`, `nextElectionYear` |
| 3 | **Houses, Dynasties & Kinship (v2.5.0)** | `world.kinV250`, `world.dynasties` | ❌ ไม่มีทั้งคู่ | `prestige`, `wealthM`, `headNpcId`, `marriages`, `successionCrisis`, ความสัมพันธ์ระหว่างตระกูล |
| 4 | **Movements, Separatism & Referendums (v2.5.0)** | `world.undergroundV250` | ❌ ไม่มีทั้งคู่ | `movements` (`strength`, `phase`, `armed`, `supportPct`), `referendums`, `terrorThreat`, `hostageCrises` |
| 5 | **Companies v2.7.0 & World Needs (v2.7.0)** | `world.companies` (v2.7.0), `world.needsV270` | ⚠️ มีแค่ปุ่ม Boost ยุค v1.x (ไม่มี input แก้ค่า) | `capitalB`, `solvency`, `stage` (`STARTUP`/`IPO`), `marketShare`, `needId`, `founderId`/`ceoId`, `ownersV270`, `needsV270.intensity` |
| 6 | **Youth & Life Paths (v2.7.0)** | `world.youthV270`, `world.lifePathV270` | ❌ ไม่มีทั้งคู่ | `age`, `traits`, `chosenPath`, `mentorId`, `houseId`, `stateId` |
| 7 | **Trade Wars, Summits, Refugees & Laws (v2.3.0)** | `tradeWarV230`, `summitV230`, `refugeeV230`, `legislationV230` | ❌ ไม่มีทั้งคู่ | ระดับ Trade War (`1-5`), มาตรการคว่ำบาตร, นโยบายพรมแดนผู้ลี้ภัย (`OPEN`/`QUOTA`/`CLOSED`), กฎหมายที่บังคับใช้ |
| 8 | **Disasters, Scandals, Defections & Plots (v2.4.0)** | `disasterV240`, `scandalV240`, `defectionV240`, `assassinationV240` | ❌ ไม่มีทั้งคู่ | สร้าง/ปรับระดับ/ยุติภัยพิบัติ, เรื่องอื้อฉาว, การแปรพักตร์, แผนลอบสังหาร |
| 9 | **Nuclear Arsenal / DEFCON & War Objectives (v1.x–v2.0)** | `st.nuclear`, `world.wars[*].strategicObjective` | ❌ ไม่มีทั้งคู่ (แม้มี `applyPlayerEditCascade('war')` ใน engine) | `warheads`, `defcon` (`1-5`), `war.strategicObjective`, `war.intensity`, `war.fronts` |

- **Domino Impact:** ขัดต่อเป้าหมาย **Pure Observer + God-Sandbox Edit Only** เพราะผู้เล่นอยากทดลองปรับดอกเบี้ยธนาคารกลาง, สลับขั้วพรรครัฐบาล, หนุนขบวนการแบ่งแยกดินแดน, หรือปรับทุนบริษัท v2.7.0 เพื่อดู Domino Effect แต่ไม่สามารถทำได้เลย
- **Recommended Fix:** เพิ่มแท็บ Edit Hub ใหม่ 4–5 แท็บ (Finance & Central Bank, Parties & Houses, Movements & Crises, Companies v2.7 & Needs/Youth, Trade/Laws/Nuclear) พร้อม Inline Edit บนหน้า Entity ที่เกี่ยวข้อง โดยให้ทุกการแก้ผ่าน `applyPlayerEditCascade` ที่อัปเดตตัวแปรต้นทาง (เช่น แก้ `totalDebtB` แล้วคำนวณ `debtToGdpPct` ใหม่ ไม่ใช่แก้ค่า derived)

---

### `W3-08-11` — ปุ่ม `✏️ Edit` (`btnToggleInlineEntityEdit`) แสดงบนหน้า Entity 28 ประเภท แต่มีฟอร์มแก้ไขจริงเพียง 7 ประเภท
- **Severity:** `P2`
- **Category:** Broken UI / Dead Control
- **Location:** `src/ui.js:7560-7562, 7589-7592` (ปุ่ม header), `src/ui.js:5801-7555` (entity renderers)
- **Evidence & Root Cause:**
  ปุ่ม `btnToggleInlineEntityEdit` ถูกเรนเดอร์แบบไม่มีเงื่อนไขบนหน้า Dedicated Entity Page ทุกประเภท (28 ประเภท เช่น `world`, `carrier`, `unit`, `navy`, `airforce`, `war`, `battle`, `alliance`, `theater`, `centralbank`, `company`, `powernet`, `intelop`, `front`, `government`, `policy`, `faction`, `institute`, `technology`, `dynasty`, `chronreport`) แต่มีเฉพาะ 7 ประเภทเท่านั้นที่มี `editFormHtml` (`state`, `city`, `person`, `army`, `camp`, `ship_vessel`, `equipment/aircraft/ship`)
  เมื่อผู้เล่นกด `✏️ Edit` บนหน้าอีก 21 ประเภท ปุ่มจะเปลี่ยนเป็นสีเหลือง `✕ ปิดแก้ไข` แต่ **ไม่มีฟอร์มใดๆ ปรากฏขึ้นเลย**
- **Domino Impact:** ผู้เล่นเข้าใจว่า UI พังหรือบั๊กเมื่อกดปุ่ม Edit บนหน้าบริษัท, ธนาคารกลาง, เรือบรรทุกเครื่องบิน, พันธมิตร หรือสงคราม
- **Recommended Fix:** ซ่อนปุ่ม `btnToggleInlineEntityEdit` สำหรับประเภทที่ยังไม่มี inline editor (หรือแสดงปุ่มลิงก์ข้ามไป Edit Hub แท็บที่ตรงกันแทน) จนกว่าจะเพิ่ม inline form ครบ

---

### `W3-08-12` — แท็บ `Companies & Pop` ใน Edit Hub มีเฉพาะปุ่มคำสั่งแมนนวลหลงเหลือ (`+ เร่งผลิต`, `Grand Intake`) ที่ทำลาย Determinism และข้าม `MAX_NPCS` Cap
- **Severity:** `P2`
- **Category:** Pure Observer Violation / Determinism & Cap Breach
- **Location:** `src/ui.js:4746-4825` (`renderEditCompaniesAndPop`)
- **Evidence & Root Cause:**
  1. แท็บ `🏭 Companies & Pop` **ไม่มี input แก้ไขข้อมูลแม้แต่ช่องเดียว** มีเพียง 2 ปุ่มคำสั่งแมนนวล (Action Command):
     - `data-boost-comp` (`src/ui.js:4760, 4787-4808`): กดแล้วเสกทุน `+$15B` + เสบียง + อาวุธเข้าค่ายทันที (และเมื่อกดบนบริษัท v2.7.0 ที่ `specialty` เป็นชื่ออุตสาหกรรมพลเรือน เช่น `"Semiconductors"` จะไม่ได้อาวุธแต่ยังเสก fuel/ammo เข้าค่ายทหารอย่างผิดบริบท)
     - `btnTriggerAnnualRecruitmentNow` (`src/ui.js:4780, 4810-4824`): กดแล้วเสก `JUNIOR_OFFICER` ทหารครบทั้ง 60 ประเทศทันทีด้วย `new Engine.SeededRNG(Date.now())` (ทำลาย Determinism!) และไม่ตรวจ `MAX_NPCS` cap (`2,600`) กดรัวๆ จะทำให้ NPC ล้นโลก
- **Domino Impact:** ขัดต่อแนวคิด Edit-Only Sandbox (เป็นปุ่มเสกของ/สั่งการแทนการแก้ไขค่า), ทำลาย Determinism ของ seed, และเสี่ยงทำ NPC ทะลุ hard cap ส่งผลต่อเฟรมเรต
- **Recommended Fix:** แปลงแท็บนี้เป็น Company & Population Editor จริง (เลือกบริษัท แก้ `capitalB`, `solvency`, `productivity`, `stage`, `ceoId`) และหากคงปุ่ม spawn ไว้ ต้องใช้ deterministic seed (`world.seed + world.tick + ++world.nextId`) และเคารพ cap

---

### `W3-08-13` — `injectMegaStockpileIntoNode` แอบตัดลดเสบียงค่ายอื่นในรัฐเดียวกันโดยไม่แจ้งผู้เล่น
- **Severity:** `P2`
- **Category:** Hidden Destructive Side Effect
- **Location:** `src/engine.js:2843-2848` (`injectMegaStockpileIntoNode`), `src/ui.js:3665, 3820`
- **Evidence & Root Cause:**
  ปุ่ม `⚡ อัดทรัพยากร+อาวุธชุดใหญ่ไว้ที่เมืองนี้จุดเดียว` ในหน้า Edit Cities และ Edit Camps เรียก `injectMegaStockpileIntoNode` ซึ่งนอกจากจะเติมเสบียง/อาวุธให้จุดเป้าหมายแล้ว ยังรันโค้ด:
  ```js
  Object.values(world.camps)
    .filter((c) => c.stateId === st.id && c.id !== node.id)
    .forEach((c) => {
      c.supplies.fuel = Math.min(c.supplies.fuel, 900);
      c.supplies.ammo = Math.min(c.supplies.ammo, 850);
    });
  ```
  การแอบลดเสบียงของค่ายอื่นทั้งหมดในรัฐลงเหลือไม่เกิน `900/850` (เพื่อบังคับทดสอบระบบส่งกำลังบำรุง) ไม่ได้แจ้งไว้บนปุ่มหรือ Toast เลย
- **Domino Impact:** หากผู้เล่นกำลังเตรียมกำลังรบในโหมด Sandbox แล้วกดอัดทรัพยากรที่เมืองหลวง ค่ายแนวหน้าทั้งหมดของรัฐนั้นจะถูกดูดเสบียงหายไปทันทีจนขาดแคลนกลางสงคราม
- **Recommended Fix:** แยกปุ่ม "อัดทรัพยากรจุดนี้ (ไม่แตะค่ายอื่น)" ออกจาก "โหมดทดสอบโลจิสติกส์ (ดูดเสบียงค่ายอื่นมารวมจุดเดียว)" หรือระบุผลข้างเคียงให้ชัดเจนบน UI

---

### `W3-08-14` — เมืองใหม่จาก `+เพิ่มเมือง` (`createCustomCity`) ขาดฟิลด์เชิงลึก v1.7–v2.7 และตกค้าง Default `'TH'`
- **Severity:** `P2`
- **Category:** Schema Completeness & Default Bias
- **Location:** `src/engine.js:3397-3448` (`createCustomCity`), `src/ui.js:1527-1545` (`addCityMode`)
- **Evidence & Root Cause:**
  1. ยืนยันด้วย Node Test 4: เมืองที่สร้างจาก `createCustomCity` ไม่มีฟิลด์ `facilities`, `resources`/`resourceProduction`, `strategicRoutes`, `tier`, `tierLabel`, `archetype`, `stability`, `unrest`, `economicOutput`, `industry`, `commerce`, `agriculture`, `education`, `health`, `energy` (ต้องพึ่ง fallback ค่า default ตอนแสดงผล และจะไม่เชื่อมกับโครงข่ายการค้า/โลจิสติกส์ `strategicRoutes` ของรัฐ)
  2. `src/engine.js:3398` ตั้ง `const stateId = opts.stateId || 'TH';` และ `src/ui.js:1530-1531` fallback ไป `'TH'` เมื่อแตะพื้นดินที่อยู่นอก polygon ประเทศหลัก (เช่น เกาะเล็กหรือพื้นที่ชายขอบ) ทำให้เมืองที่ตั้งใจสร้างในทวีปอื่นกลายเป็นของประเทศไทยโดยไม่ตั้งใจ
- **Domino Impact:** เมืองใหม่ที่ผู้เล่นสร้างเป็น "เมืองกึ่งพิการ" ที่ไม่มีเส้นทางเชื่อมโยง ไม่มีโรงงาน/ทรัพยากร และอาจถูกผูกผิดประเทศเป็น `'TH'`
- **Recommended Fix:** เรียก `ensureCityDeepProfileV170` (หรือ populate ฟิลด์ v1.7+ พร้อมเชื่อม `strategicRoutes` ไปยังเมืองที่ใกล้ที่สุดของรัฐเดียวกัน) ทันทีหลังสร้างเมือง, และใน `addCityMode` หาก `countryAt` ไม่พบประเทศ ให้หาประเทศที่มีเมืองใกล้พิกัด `(x, y)` ที่สุดแทนการ fallback เป็น `'TH'`

---

### `W3-08-15` — Leftover `'TH'` Default Bias ใน Edit Hub & Dead Code `carrierMoveMode`
- **Severity:** `P2`
- **Category:** Observer Neutrality & Leftover Command Code
- **Location:** `src/ui.js:14-15, 27, 40-41, 49-50, 54-55, 58, 63, 1546-1560, 4024-4028, 4640`, `src/engine.js:5192-5198`
- **Evidence & Root Cause:**
  1. **Default `'TH'` Bias ใน Edit Hub:**
     - `uiState` (`src/ui.js:54-58`) ฮาร์ดโค้ดค่าเริ่มต้น Edit Hub เป็น `selectedEditCityId: 'CITY_TH_BKK'`, `selectedEditCampId: 'CAMP_TH_SARABURI'`, `selectedEditStateId: 'TH'`
     - `btnCreateNewCarrier` (`src/ui.js:4024-4028`): fallback เป็น `world.states.TH` และตั้งชื่อกองเรือใหม่ของ **ทุกประเทศ** ว่า `CSG ${st.shortName} Chakri-Vanguard` (ชื่อ "Chakri" ติดไปกับกองเรือของสหรัฐฯ/จีน/รัสเซียด้วย!)
     - `btnNewAlliance` (`src/ui.js:4640`): ฮาร์ดโค้ดสมาชิกตั้งต้นเป็น `members: ['TH', 'US']` ทุกครั้งที่สร้างพันธมิตรใหม่ (โดยไม่ตรวจว่ารัฐทั้งสองยังมีอยู่หรือไม่)
     - `world.playerStateId` ใน Engine ยังตั้งเป็น `'TH'` (Node Test 12) และ `world.trackedEntities` (`src/engine.js:5192-5198`) ฮาร์ดโค้ด 4 จาก 5 รายการเป็นของไทย
  2. **Dead Code คำสั่งแมนนวล `carrierMoveMode`:** `src/ui.js:27, 1546-1560` ยังคงเก็บ flag `uiState.carrierMoveMode` และ logic สั่งเดินเรือบรรทุกเครื่องบินด้วยมือบนแผนที่ แม้ปุ่มเปิดโหมดจะถูกถอดออกใน v2.7.1 แล้ว
- **Domino Impact:** เกมในโหมด Pure Global Observer ยังมีความเอนเอียงสู่ `'TH'` ในชื่อกองเรือ พันธมิตรใหม่ และค่าเริ่มต้นทั่วทั้ง Edit Hub
- **Recommended Fix:** เปลี่ยนชื่อ CSG ใหม่ให้เป็นกลางตามภูมิภาค/รัฐ (เช่น `CSG ${st.shortName} Strike Group #...`), ให้ `btnNewAlliance` เริ่มจาก `members: []` (หรือใช้รัฐที่เลือกอยู่ปัจจุบัน), ใช้ state แรกในรายการแทนการฮาร์ดโค้ด `'TH'`, และลบ dead code `carrierMoveMode` ออก

---

### `W3-08-16` — ช่องค้นหา `inpGlobalEditSearch` ไม่ทำงานใน 5 จาก 9 แท็บของ Edit Hub และรายชื่อ NPC ถูกตัดที่ 70 คน
- **Severity:** `P2`
- **Category:** Edit Hub Usability & Completeness
- **Location:** `src/ui.js:3599-3619, 4079, 4192, 4379-4380, 4507, 4650, 4746`
- **Evidence & Root Cause:**
  1. `renderEditCenter` ส่งคำค้น `q` ไปให้แท็บย่อยทั้งหมด (`src/ui.js:3601-3619`) แต่มีเพียง 4 แท็บที่ใช้ `q` จริง (`cities`, `camps`, `carriers`, `npcs`) ส่วนอีก **5 แท็บ** (`equipment`, `states`, `wars`, `intelligence`, `companies`) รับ `q` ไปแล้วไม่กรองรายการเลย (โดยเฉพาะ `renderEditCompaniesAndPop(container)` ไม่แม้แต่จะรับพารามิเตอร์ `q`)
  2. ใน `renderEditNPCs` (`src/ui.js:4192`) รายชื่อ NPC ถูกตัดไว้แค่ `.slice(0, 70)` จาก NPC ทั้งโลก ~1,500–2,500 คน โดยไม่มีข้อความแจ้งเตือนว่าถูกตัดและไม่มีปุ่มเปลี่ยนหน้าหรือตัวกรองตามรัฐ
- **Domino Impact:** ผู้เล่นพิมพ์ค้นหาชื่อรัฐ (จาก 60 ประเทศ), รุ่นยุทโธปกรณ์, บริษัท (200+ แห่ง) หรือสงครามใน Edit Hub แล้วรายการไม่กรองตามที่พิมพ์ และหาตัวละครระดับล่างไม่เจอ
- **Recommended Fix:** เชื่อมตัวกรอง `q` ให้ครบทั้ง 9 แท็บ (กรองชื่อรัฐ/รหัสรัฐ, รุ่นยุทโธปกรณ์, ชื่อบริษัท/อุตสาหกรรม, ชื่อสงคราม/พันธมิตร) และเพิ่มตัวกรองรัฐ + แสดงข้อความ "แสดง 70 จาก N คน — พิมพ์ค้นหาหรือเลือกรัฐเพื่อดูเพิ่มเติม" ในแท็บ NPCs

---

### `W3-08-17` — `applyPlayerEditCascade` สำหรับ `war` และ `diplomacy` มีโค้ดใน Engine แต่ไม่มี UI เชื่อมต่อ (Orphaned Cascade Paths)
- **Severity:** `P3`
- **Category:** Dead/Unwired Architecture
- **Location:** `src/engine.js:12382-12401` (`applyPlayerEditCascade`), `src/ui.js:4507-4647` (`renderEditWarsAndAlliances`)
- **Evidence & Root Cause:**
  `applyPlayerEditCascade` รองรับ `category === 'diplomacy'` (ปรับ `score`, `tradeDependency`, `militaryDependency`, `syncDiplomaticTierV200`) และ `category === 'war'` (ปรับ `strategicObjective`, `intensity`, `ensureWarMultiFrontsV200`) แต่ทั่วทั้ง `src/ui.js` มีการเรียก `applyPlayerEditCascade` เพียง 2 จุดคือ `'npc'` (`src/ui.js:4354`) และ `'politics'` (`src/ui.js:4496`) ไม่มีการเรียก `'diplomacy'` หรือ `'war'` เลย
- **Domino Impact:** ความสามารถปรับ `tradeDependency`, `militaryDependency`, `score` และ `strategicObjective` ของสงครามที่มีพร้อมอยู่แล้วใน Engine ถูกปล่อยทิ้งไว้ไม่ได้ใช้งาน
- **Recommended Fix:** เชื่อมฟอร์มใน `renderEditWarsAndAlliances` และหน้า `war` Entity ให้เรียก `applyPlayerEditCascade(world, 'diplomacy', ...)` และ `applyPlayerEditCascade(world, 'war', ...)`

---

### `W3-08-18` — `btnSpawnCustomNPC` ใช้ `Date.now()` (Non-Deterministic) และไม่สามารถกำหนดคุณลักษณะตัวละครได้
- **Severity:** `P3`
- **Category:** Determinism & Sandbox UX
- **Location:** `src/ui.js:4328-4338` (`btnSpawnCustomNPC`)
- **Evidence & Root Cause:**
  การกด `+ สร้าง NPC` ใน Edit Hub สร้าง RNG จาก `new Engine.SeededRNG(Date.now())` ซึ่งไม่ deterministic และบังคับสร้างเฉพาะ `positionId: 'SENIOR_OFFICIAL'` ในรัฐของ NPC ที่กำลังเลือกอยู่ โดยไม่ให้ผู้ใช้เลือกชื่อ รัฐ สายงาน (`military`/`political`/`business`/`civilian`) หรืออายุ
- **Domino Impact:** ทำลายความสามารถในการทำซ้ำ (reproducibility) ของเซฟ/ซีด และจำกัดความอิสระในการสร้างตัวละครแบบ God-Sandbox
- **Recommended Fix:** เปลี่ยน RNG เป็น `new Engine.SeededRNG((world.seed || 2026) + (world.tick || 0) * 31 + (++world.nextId) * 17)` และเพิ่ม mini-form เลือกรัฐ/สายงาน/ชื่อก่อนสร้าง

---

## สรุปลำดับความสำคัญในการแก้ไขแนะนำ (Remediation Priority)

1. **เร่งด่วนที่สุด (P0):** เพิ่ม Input Sanitization ใน `applyPlayerEditCascade` & `createCustomCity` (`W3-08-01`), แก้ `setDiplomaticStatus` ไม่ให้ล้างฟิลด์ v2.0 (`W3-08-02`), และซิงก์ `st.positions` เมื่อเปลี่ยนตำแหน่ง NPC ใน Edit Hub (`W3-08-03`)
2. **ระยะถัดไป (P1):** แก้บั๊ก Falsy-Zero 15+ จุด (`W3-08-04`), แก้การเขียนทับ/ลบข้อมูลหลัง Save ของ Army/Ship/Alliance/Equipment (`W3-08-05`, `W3-08-08`, `W3-08-09`), แก้ Desync การเมือง/NPC และการแช่แข็งถาวร (`W3-08-06`, `W3-08-07`), และวางแผนขยาย Edit Hub ให้ครอบคลุมระบบ v2.1–v2.7 (`W3-08-10`)
3. **เก็บงาน UX & Purity (P2–P3):** ซ่อนปุ่ม `✏️ Edit` บนหน้าที่ยังไม่มีฟอร์ม (`W3-08-11`), แปลงแท็บ Companies เป็นตัวแก้ไขจริง (`W3-08-12`), เคลียร์อคติ `'TH'` และ dead code (`W3-08-14`, `W3-08-15`), เชื่อม global search ให้ครบ 9 แท็บ (`W3-08-16`), และเชื่อม orphan cascade paths (`W3-08-17`, `W3-08-18`)
