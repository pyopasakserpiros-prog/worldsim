# รายงานการตรวจสอบเชิงลึก (Deep Audit Report): W2-01
## ระบบสมอง NPC, เครือข่ายอำนาจ 2.0 และสายอาชีพสถาบัน (NPC Minds, Power Network 2.0 & Institutional Careers)

- **รหัสผู้ตรวจ:** Auditor W2-01
- **เป้าหมายการตรวจ:** World 2026 v2.7.1 (`/working_dir/c_e0709140ac013b10/world2026_dev/src/engine.js`)
- **วันที่ตรวจ:** 2026-12-10
- **โหมดการตรวจ:** Read-Only Static Code Audit + Empirical Multi-Year Simulation (`seed = 202611717`, Tick 0 และจำลองต่อเนื่อง 1,100 วัน / ~3 ปี)
- **ขอบเขตหลัก:**
  1. Position Authority & Cognitive Activation Matrix (`src/engine.js:145-427`, `12772-12801`)
  2. NPC Generation & Institutional Assignment (`src/engine.js:1168-1467`, `8728-9131`)
  3. Unified NPC Mind & Decision Arbiter (`src/engine.js:2119-2488`, `2727-2819`)
  4. Institutional Career, Recruitment & Generational Lifecycle (`src/engine.js:2488-2724`, `29204-29365`, `31375-31425`)
  5. NPC & Power Network 2.0 (`src/engine.js:10207-11092`, `12540-12715`, `14854-14863`)
- **เลนส์การออกแบบที่ตรวจสอบเพิ่มเติม:**
  - **100% Organic & Natural Emergence:** ทุกเหตุการณ์ การไต่เต้า และคู่แข่งทางการเมืองต้องเกิดจากเงื่อนไขจริง ไม่บังคับตายตัว
  - **100% Strict Neutrality:** ไม่มีตัวเอก ไม่มีประเทศโปรด ไม่มี hardcode `stateId === 'TH'` / `world.playerStateId` หรือความเหลื่อมล้ำเชิงโครงสร้างในจำนวน/ค่าพลัง NPC

---

## สรุปภาพรวมผลการตรวจสอบ (Executive Summary)

| ระดับความรุนแรง | จำนวน | รหัสรายการ |
|---|---:|---|
| **P0 (Critical)** | **4** | `W2-01-01`, `W2-01-02`, `W2-01-03`, `W2-01-04` |
| **P1 (High)** | **7** | `W2-01-05`, `W2-01-06`, `W2-01-07`, `W2-01-08`, `W2-01-09`, `W2-01-10`, `W2-01-11` |
| **P2 (Medium)** | **5** | `W2-01-12`, `W2-01-13`, `W2-01-14`, `W2-01-15`, `W2-01-16` |
| **P3 (Low)** | **2** | `W2-01-17`, `W2-01-18` |
| **รวมทั้งหมด** | **18** | (รวม **1 Neutrality Violation หลัก** และข้อบกพร่องด้าน Organic Emergence / Integrity / Power Network Math) |

### ผลตรวจวัดเชิงประจักษ์จากการรันจำลองจริง (`seed = 202611717`)
- **Tick 0 (เริ่มต้นโลก):** 60 รัฐ, 2,884 NPCs — พบ **ผู้ถือตำแหน่งซ้อน 110 คน**, **ผู้ดำรงตำแหน่งที่เกษียณแล้ว 1 คน** (`RO.positions.OPPOSITION_LEADER = NPC_1910`, `retired: true`), **90% ของ `CENTRAL_BANK_GOVERNOR` มี `formalPosition` เป็น Object (`[object Object]`)**, **89.2% ของ NPC (2,573/2,884)** จับคู่กลุ่มการเมือง (`st.factions`) ไม่ติดจนตกไปใช้ `factions[0]` (รัฐบาล), และ **`TH` มี NPC มากที่สุดในโลก 102 คน** ขณะที่ 24 รัฐ v2.1.0 (`LA`, `TW`, `KP`, `MN`, `NZ`) มีเพียง **18–19 คน**
- **Tick 1100 (ผ่านไป 3 ปี):** พบ **ผู้ถือตำแหน่งซ้อนพุ่งเป็น 339 คน**, **ตำแหน่งคณะรัฐมนตรี/ผบ.เหล่าทัพ/ผู้ว่าฯ แบงก์ชาติว่างถาวร 16 ตำแหน่ง**, **CEO บริษัทว่างถาวร 2 แห่ง**, **NPC 539 คนมี `formalPosition` ค้างค่าเดิมหลังเลื่อนขั้น**, **ลิงก์ความสัมพันธ์ชี้ไป NPC ที่ตาย/เกษียณ/ถูกลบ 884/6,808 ลิงก์ (13.0%)**, **ช่องข้อมูลใน `world.powerNetworks` ชี้ไป NPC ที่ถูกลบออกจาก `world.npcs` แล้ว 13 จุด** (รวมถึง `headOfStateId` ของ `AE` และ `ET`), และ **0/72 นักการทูต + 0/60 ผู้นำฝ่ายค้าน** ที่เคยถูกเรียก `evaluateNPCDecision20`

---

## รายละเอียดข้อค้นพบทั้งหมด (Detailed Findings)

---

### [W2-01-01] ผู้ดำรงตำแหน่งซ้อน (Duplicate Post Holders) พุ่งจาก 110 เป็น 339 คน เพราะการสืบทอดและการแต่งตั้งไม่ปลดตำแหน่งเดิม
- **Severity:** `P0`
- **Category:** `Succession & Institutional Integrity`
- **Location:**
  - `src/engine.js:9074-9131` (`selectBestCandidateForRole`)
  - `src/engine.js:10950-10976` (`handleNPCSuccession`)
  - `src/engine.js:2653-2722` (`fillInstitutionalVacancies`)
  - `src/engine.js:2332`, `src/engine.js:2414` (`executeArbiterAction`)
- **Evidence & Root Cause:**
  1. ใน `selectBestCandidateForRole` (บรรทัด 9081-9083) กรองผู้สมัครด้วย `n.alive && !n.retired && n.stateId === stateId && n.positionId !== 'HEAD_OF_STATE' && n.stage >= 3` โดย **ไม่ได้กัน NPC ที่ถือตำแหน่งสำคัญอื่นอยู่แล้ว** (เช่น `PRIME_MINISTER`, `DEFENSE_MINISTER`, `CITY_GOVERNOR`, `CARRIER_ADMIRAL`, `CEO_DIRECTOR`) และเมื่อ `handleNPCSuccession` (บรรทัด 10955) เรียก `promoteNPC(world, successor, oldPosId, oldNodeId)` **ไม่ได้เรียก `unassignNPCFromPosts(world, successor)` ก่อน** ทำให้ตำแหน่งเดิมของ `successor` ยังชี้ ID เดิมค้างไว้ กลายเป็น 1 คนควบ 2–3 ตำแหน่งพร้อมกัน
  2. ใน `fillInstitutionalVacancies` (บรรทัด 2659-2664) `pickCandidate` กรอง `c.stage <= 5` แต่ตำแหน่ง `BASE_COMMANDER` มี `stage: 5` ใน `POSITION_MATRIX` (บรรทัด 288) เมื่อเลื่อนขั้นผู้สมัครเป็น `BASE_COMMANDER` ค่า `stage` ยังคงเท่ากับ 5 ทำให้หากรัฐมีค่ายทหารว่างหลายแห่งในรอบเดียวกัน หรือมีตำแหน่งอื่นว่างต่อท้าย `pickCandidate` สามารถหยิบ NPC คนเดิมซ้ำได้
  3. ใน `executeArbiterAction` บรรทัด 2332 (`BUILD_TEMP_FORWARD_CAMP`) ใส่ `commanderId: npc.id` (ซึ่ง `npc` คือ `DEFENSE_MINISTER` หรือ `SUPREME_COMMANDER`) และบรรทัด 2414 (`COMMISSION_NEW_CARRIER`) ใส่ `commanderId: npc.id` (ซึ่ง `npc` คือ `HEAD_OF_STATE` เพราะเป็นตำแหน่งเดียวที่มี `canApproveCarrierBuild: true`) ส่งผลให้ผู้นำประเทศควบตำแหน่งผู้บัญชาการเรือบรรทุกเครื่องบินโดยตรง
  4. **หลักฐานจากการรันจริง (Tick 1100):** พบผู้ถือตำแหน่งซ้อน **339 คน** เช่น `NPC_1785` (US) ควบ `HEAD_OF_STATE` + `PRIME_MINISTER` + `PARTY_LEADER`, `NPC_1004` (TH) ควบ `SUPREME_COMMANDER` + `LOGISTICS_CHIEF`, `NPC_1025` (US) ควบ `DEFENSE_MINISTER` + ผู้ว่าฯ กรุงวอชิงตัน (`CITY_US_DC`), และ `NPC_1129` (IN) เป็น `SUPREME_COMMANDER` แต่ยังครอง `CSG_IN_VIKRANT`
- **Domino Impact:**
  - `npc.positionId` และ `npc.assignedNodeId` ถูกเขียนทับด้วยตำแหน่งล่าสุด ทำให้ตำแหน่งเก่าที่ยังชี้ ID เดิมมีผู้ถือตำแหน่งที่มี `positionId`/`cognitiveModules` ไม่ตรงบทบาท (เช่น เรือบรรทุกเครื่องบินไม่มี `CARRIER_ADMIRAL` จึงไม่ยิง `LAUNCH_CARRIER_STRIKE`)
  - เมื่อ NPC คนนั้นตาย/เกษียณ จะเกิดภาวะตำแหน่งว่างหลายจุดพร้อมกันแบบลูกโซ่ และทำให้ UI/Power Network แสดงโครงสร้างอำนาจผิดเพี้ยน
- **Recommended Fix:**
  1. ก่อนเรียก `promoteNPC` ใน `handleNPCSuccession` และ `fillInstitutionalVacancies` ให้เรียก `unassignNPCFromPosts(world, successor)` และหากผู้รับตำแหน่งเดิมว่างลง ให้เติมตำแหน่งเดิมต่อแบบ chain-succession (จำกัดความลึกไม่เกิน 3 ชั้น)
  2. ใน `fillInstitutionalVacancies` ให้เก็บ `const assignedThisPass = new Set()` และตัดผู้ที่ถูกเลือกแล้วออกจาก `candidates` ทันที
  3. ใน `executeArbiterAction` (`BUILD_TEMP_FORWARD_CAMP` และ `COMMISSION_NEW_CARRIER`) ให้เรียก `selectBestCandidateForRole` หรือตั้ง `commanderId: null` แล้วตั้ง `st.vacancyDirty = true` แทนการใส่ `commanderId: npc.id`

---

### [W2-01-02] ตำแหน่งคณะรัฐมนตรี 12 ตำแหน่งและผู้บริหารบริษัทว่างถาวร เพราะ `fillInstitutionalVacancies` และ `unassignNPCFromPosts` ไม่ครอบคลุมตำแหน่ง v1.7.0–v2.1.0
- **Severity:** `P0`
- **Category:** `Career Lifecycle & Succession`
- **Location:**
  - `src/engine.js:2653-2722` (`fillInstitutionalVacancies`)
  - `src/engine.js:2629-2651` (`unassignNPCFromPosts`)
- **Evidence & Root Cause:**
  1. `fillInstitutionalVacancies` บรรทัด 2676 วนเติมตำแหน่งระดับชาติเพียง **5 ตำแหน่งดั้งเดิม** คือ `['HEAD_OF_STATE', 'DEFENSE_MINISTER', 'SUPREME_COMMANDER', 'LOGISTICS_CHIEF', 'FINANCE_MINISTER']` เท่านั้น **ไม่เคยเติมอีก 12 ตำแหน่งที่เพิ่มใน v1.7.0/v2.1.0** ได้แก่ `PRIME_MINISTER`, `FOREIGN_MINISTER`, `INTERIOR_MINISTER`, `INDUSTRY_MINISTER`, `PARTY_LEADER`, `OPPOSITION_LEADER`, `ARMY_CHIEF`, `NAVY_CHIEF`, `AIR_FORCE_CHIEF`, `INTELLIGENCE_CHIEF`, `CHIEF_SCIENTIST`, และ `CENTRAL_BANK_GOVERNOR`
  2. `fillInstitutionalVacancies` **ไม่มีลูปเติมตำแหน่งบริษัท (`world.companies`) เลย** ทั้ง `co.ceoId`, `co.cfoId`, `co.ctoId` — หาก CEO/CFO/CTO เกษียณหรือเสียชีวิตใน `runAnnualGenerationalAndCareerCycle` บริษัทนั้นจะไร้ผู้บริหารตลอดไป (และไม่ผลิตยุทโธปกรณ์ใน `COMPANY_PRODUCTION_RUN` อีกเลย)
  3. `unassignNPCFromPosts` (บรรทัด 2648-2650) ล้างเฉพาะ `co.ceoId` แต่ **ไม่ล้าง `co.cfoId`, `co.ctoId`, และ `st.factions[].leaderNpcId`** ทำให้เมื่อ CFO/CTO หรือหัวหน้ากลุ่มการเมืองเสียชีวิต ID คนตายยังค้างอยู่ในบริษัทและกลุ่มการเมือง
  4. **หลักฐานจากการรันจริง (Tick 1100):** พบตำแหน่งว่างถาวรใน `st.positions` รวม **16 ตำแหน่ง** (`CENTRAL_BANK_GOVERNOR: 5`, `CHIEF_SCIENTIST: 4`, `ARMY_CHIEF: 2`, `INTELLIGENCE_CHIEF: 2`, `FOREIGN_MINISTER: 1`, `INDUSTRY_MINISTER: 1`, `INTERIOR_MINISTER: 1`), บริษัทไร้ CEO ถาวร **2 แห่ง**, และหัวหน้ากลุ่มการเมืองที่เสียชีวิต/เกษียณค้างอยู่ **1 แห่ง**
- **Domino Impact:**
  - เมื่อ `INTELLIGENCE_CHIEF` ว่างถาวร รัฐนั้นจะหยุดรันการตัดสินใจข่าวกรอง (`evaluateNPCDecision20` บรรทัด 12685)
  - เมื่อ `CENTRAL_BANK_GOVERNOR` หรือ `co.ceoId` ว่างถาวร กลไกการเงิน/การผลิตอาวุธของบริษัทจะหยุดชะงัก และเมื่อเวลาผ่านไป 10–20 ปี คณะรัฐมนตรีส่วนใหญ่ของทุกประเทศจะว่างเปล่าทั้งหมด
- **Recommended Fix:**
  1. ใน `fillInstitutionalVacancies` ให้วนตาม `Object.keys(st.positions || {})` ทั้งหมด (ใช้ `selectBestCandidateForRole` หรือกำหนด track ตาม `POSITION_MATRIX[posKey].track`) แทน array 5 ตำแหน่งแบบ hardcode
  2. เพิ่มลูปเติม `co.ceoId`, `co.cfoId`, `co.ctoId` สำหรับ `world.companies` ที่สังกัดรัฐนั้น
  3. ใน `unassignNPCFromPosts` เพิ่มการล้าง `co.cfoId`, `co.ctoId` และเปลี่ยน `fac.leaderNpcId` เป็น `null` (หรือเลือกผู้นำใหม่) เมื่อ NPC พ้นตำแหน่ง/ตาย/เกษียณ

---

### [W2-01-03] `FORMAL_POSITION_MAP_V200` ถูกเขียนทับด้วย Object แทน String ทำให้ `CENTRAL_BANK_GOVERNOR` และ `SUPREME_THEATER_COMMANDER` พังเป็น `[object Object]`
- **Severity:** `P0`
- **Category:** `Power Network 2.0 & Data Integrity`
- **Location:**
  - `src/engine.js:10207-10246` (`FORMAL_POSITION_MAP_V200`)
  - `src/engine.js:10310-10317` (`getFormalPositionCategory`)
  - `src/engine.js:12798-12801` (v2.1.0 extension)
- **Evidence & Root Cause:**
  - `FORMAL_POSITION_MAP_V200` (บรรทัด 10207-10246) เก็บค่าเป็น **String** ทุกคีย์ (เช่น `HEAD_OF_STATE: 'President'`, `SUPREME_COMMANDER: 'Chief of Staff'`)
  - แต่โค้ด v2.1.0 ที่บรรทัด 12799-12800 กลับกำหนดค่าเป็น **Object**:
    ```js
    FORMAL_POSITION_MAP_V200.CENTRAL_BANK_GOVERNOR = { formalPosition: 'Central Bank Governor', formalAuthority: 88 };
    FORMAL_POSITION_MAP_V200.SUPREME_THEATER_COMMANDER = { formalPosition: 'Supreme Theater Commander', formalAuthority: 96 };
    ```
  - เมื่อ `getFormalPositionCategory(npc)` (บรรทัด 10312) คืนค่า `FORMAL_POSITION_MAP_V200[npc.positionId]` โดยตรง ค่า `npc.formalPosition` จึงกลายเป็น Object แทนที่จะเป็น String
  - **หลักฐานจากการรันจริง (Tick 0):** `NPC_3513` (`CENTRAL_BANK_GOVERNOR` ของ `TH` และทุกประเทศที่มีตำแหน่งนี้) มี `whyPowerBreakdown[0]` เป็น:
    `"ตำแหน่งทางการ: [object Object] (Formal Auth 88) vs อำนาจจริง (Real Power 63)"`
- **Domino Impact:**
  - UI และรายงาน Power Breakdown แสดง `[object Object]` โดยตรง
  - การเทียบ `includes(npc.formalPosition)` ใน `recalculateNPCPowerModel` (บรรทัด 10428, 10482) และ `role === 'General'` ใน `evaluateNPCDecision20` (บรรทัด 11024) ล้มเหลวทั้งหมดสำหรับทั้ง 2 ตำแหน่ง
- **Recommended Fix:**
  - แก้บรรทัด 12799-12800 ให้เป็น String ตามโครงสร้างเดิม:
    ```js
    FORMAL_POSITION_MAP_V200.CENTRAL_BANK_GOVERNOR = 'Central Bank Governor';
    FORMAL_POSITION_MAP_V200.SUPREME_THEATER_COMMANDER = 'Supreme Theater Commander';
    ```
  - พร้อมเพิ่ม defensive check ใน `getFormalPositionCategory` เผื่อกรณีโหลดเซฟเก่าที่ `npc.formalPosition` เป็น Object ให้แตกเอา `.formalPosition` ออกมาเป็น String

---

### [W2-01-04] `world.powerNetworks` ชี้ไปยัง NPC ที่ตาย/ถูกลบออกจาก `world.npcs` แล้ว (Dangling IDs) เพราะการ Purge รายปีไม่รีเฟรช Power Network และขาด `alive` Guard
- **Severity:** `P0`
- **Category:** `Power Network 2.0 & Lifecycle Integrity`
- **Location:**
  - `src/engine.js:2573-2580` (`runAnnualGenerationalAndCareerCycle` dead-NPC purge)
  - `src/engine.js:10612-10751` (`analyzeStatePowerNetwork`, โดยเฉพาะบรรทัด 10628-10629, 10686)
- **Evidence & Root Cause:**
  1. โลกเริ่มต้นมี 2,884 NPCs ซึ่งเกินขีดจำกัด `allIds.length > 2600` ที่บรรทัด 2574 ตั้งแต่วันแรก ส่งผลให้ทุกสิ้นปี `runAnnualGenerationalAndCareerCycle` จะสั่ง `delete world.npcs[deadIds[k]]` ลบ NPC ที่ตายทิ้งทันที
  2. แต่ทั้ง `runAnnualGenerationalAndCareerCycle` และ `fillInstitutionalVacancies` **ไม่เคยเรียก `analyzeStatePowerNetwork(world, st.id)`** เพื่ออัปเดต `world.powerNetworks[st.id]` และ `stepDay` ก็ไม่มีรอบรีเฟรช `world.powerNetworks` เป็นประจำ
  3. ยิ่งไปกว่านั้น ภายใน `analyzeStatePowerNetwork` เอง:
     - บรรทัด 10628-10629: `const headNpc = headId ? world.npcs[headId] : sortedByReal[0];` **ไม่เช็ค `headNpc.alive && !headNpc.retired`**
     - บรรทัด 10686: `const topIntel = (st.positions?.INTELLIGENCE_CHIEF && world.npcs[st.positions.INTELLIGENCE_CHIEF]) || stateNpcs.sort(...)[0];` **ไม่เช็ค `alive && !retired`** และเรียก `stateNpcs.sort(...)` **ซึ่ง mutate อาร์เรย์ `stateNpcs` ของผู้เรียกโดยตรง**
  4. **หลักฐานจากการรันจริง (Tick 1100):** พบ **13 ช่องใน `world.powerNetworks`** ที่ชี้ไปยัง NPC ID ซึ่ง **ไม่มีอยู่ใน `world.npcs` แล้ว (`exists: false`)** เช่น `AE.headOfStateId` (`NPC_2781`), `ET.headOfStateId` (`NPC_3298`), `SG.kingmakerNpcId` (`NPC_2206`), `NL.kingmakerNpcId` (`NPC_1080`), `JP.institutionalControl.bureaucracy` (`NPC_1992`)
- **Domino Impact:**
  - ระบบการเมือง 2.0, วิกฤตการณ์, และหน้า Power Network UI ที่อ่าน `world.powerNetworks[stId]` จะได้ ID ที่ `world.npcs[id] === undefined` ทำให้การคำนวณผู้นำ/Kingmaker/ฝ่ายค้านล้มเหลวหรือแสดงข้อมูลว่างเปล่า
- **Recommended Fix:**
  1. เรียก `analyzeStatePowerNetwork(world, st.id)` หลัง `fillInstitutionalVacancies` และหลังการ purge NPC ใน `runAnnualGenerationalAndCareerCycle` (รวมถึงรีเฟรชแบบ staggered ใน `stepDay` ทุก 15–30 วัน)
  2. ใน `analyzeStatePowerNetwork` ให้ตรวจ `headNpc && headNpc.alive && !headNpc.retired` และ `intelNpc && intelNpc.alive && !intelNpc.retired` ก่อนใช้งาน และเปลี่ยน `stateNpcs.sort(...)` เป็น `stateNpcs.slice().sort(...)`

---

### [W2-01-05] ละเมิดความเป็นกลางเชิงโครงสร้าง (Neutrality Violation): ไทยมี NPC มากที่สุดในโลก (102 คน vs 18–19 คนใน 24 รัฐ) พร้อม Hardcode `Thailand` / `TH` / `US` / `CN`
- **Severity:** `P1`
- **Category:** `Neutrality Violation`
- **Location:**
  - `src/engine.js:1311-1465` (`populateInitialNPCs`) & `src/engine.js:8854-9050` (`populateInitialNPCsV170`)
  - `src/engine.js:2550-2551` (`runAnnualGenerationalAndCareerCycle`)
  - `src/engine.js:8738` (`ensureNPCDeepProfileV170`)
  - `src/engine.js:2400`, `2417-2422` (`executeArbiterAction` — `COMMISSION_NEW_CARRIER`)
  - `src/engine.js:6112` (`playerStateId = 'TH'`)
- **Evidence & Root Cause:**
  1. **ความเหลื่อมล้ำของจำนวน NPC เริ่มต้น (Verified Tick 0):**
     - **`TH` มี 102 NPCs (อันดับ 1 ของโลก)** มากกว่า `CN` (98), `US` (92), `RU` (84), `IN` (83), `JP` (77), `DE` (68)
     - ขณะที่ 24 รัฐที่เพิ่มใน v2.1.0 (เช่น `LA: 19`, `NZ: 19`, `TW: 18`, `KP: 18`, `MN: 18`) มี NPC น้อยกว่าไทยถึง **5.5 เท่า** และมี `st.positions` เพียง **14 ตำแหน่ง** (เทียบกับ 17 ตำแหน่งของ 36 รัฐเดิม) เพราะไม่ได้ผ่าน `populateInitialNPCsV170` อย่างเต็มรูปแบบ และเพราะ `TH` ถูกกำหนดเมืองเริ่มต้นถึง 26 เมือง + 8 ค่าย + 4 บริษัท ทำให้ได้ Governor/Commander/Executive เพิ่มขึ้นมหาศาลโดยอัตโนมัติ
  2. **ความเหลื่อมล้ำต่อเนื่องรายปี:** `runAnnualGenerationalAndCareerCycle` บรรทัด 2551 คำนวณ `targetPerState = Math.max(42, Math.min(72, 32 + stCitiesCount * 2))` ทำให้รัฐที่มีเมืองเกินจริงอย่าง `TH` (26 เมือง) ได้เพดาน NPC สูงสุดที่ 72 คนเสมอ ขณะที่รัฐอื่นส่วนใหญ่ถูกจำกัดที่ 42–50 คน
  3. **Hardcode ประเทศเฉพาะเจาะจงในระบบ NPC & Arbiter:**
     - บรรทัด 8738 (`ensureNPCDeepProfileV170`): `if (!npc.region) npc.region = world.states[npc.stateId]?.region || "Thailand";` — ใช้ `"Thailand"` เป็นค่า fallback ของทั้งโลก
     - บรรทัด 2400 (`executeArbiterAction` — `COMMISSION_NEW_CARRIER`): `carrierClass: state.id === 'US' ? 'CVN_Ford' : state.id === 'CN' ? 'CV_Fujian' : 'CV_QueenElizabeth'` และบรรทัด 2417-2422 ใส่ยุทโธปกรณ์สหรัฐฯ (`E2D_Hawkeye`, `DDG_ArleighBurke`, `SSN_Virginia`) ให้ทุกประเทศทั่วโลก
     - บรรทัด 6112: ยังคงตั้ง `world.playerStateId = 'TH'` เป็นค่าเริ่มต้นแทน `null`
- **Domino Impact:**
  - `TH` มีจำนวนตัวแสดง (Actors) ใน `evaluateNPCUnifiedMind` มากที่สุดในโลก ทำให้สร้างการพัฒนาเมือง โลจิสติกส์ และความเคลื่อนไหวทางการเมืองมากกว่าประเทศขนาดใหญ่กว่าอย่าง `US`, `CN`, `IN` ในขณะที่ 24 รัฐ v2.1.0 ขาดแคลนบุคลากรใน pipeline จนเกิดภาวะตำแหน่งว่าง/คนซ้ำง่ายกว่ามาก
- **Recommended Fix:**
  1. ปรับฐานข้อมูลเมือง/ฐานทัพ/บริษัทให้สมดุลตามขนาดจริงของแต่ละประเทศ และให้ทั้ง 60 รัฐผ่าน pipeline สร้าง NPC และ `st.positions` ชุดเดียวกันครบ 17 ตำแหน่ง
  2. เปลี่ยน fallback บรรทัด 8738 จาก `"Thailand"` เป็น `'Global'` หรือ `'NorthAmerica'` (หรือดึงจาก region map กลาง)
  3. เปลี่ยน `COMMISSION_NEW_CARRIER` ให้ดึง `carrierClass` และ escorts จาก property บน `state` (เช่น `state.primaryCarrierClass` / `state.doctrine`) แทน `state.id === 'US'` / `'CN'`
  4. ตั้ง `world.playerStateId = null` เป็นค่าเริ่มต้นในโหมด Pure Observer

---

### [W2-01-06] `npc.formalPosition` ค้างค่าเดิมตลอดชีวิตหลังเลื่อนขั้น/ปลด/เกษียณ (พบ 539 คนใน 3 ปี)
- **Severity:** `P1`
- **Category:** `Power Network 2.0 & Career Lifecycle`
- **Location:**
  - `src/engine.js:10336` (`ensureNPCPowerModelV200`)
  - `src/engine.js:2583-2609` (`promoteNPC`, `retireNPC`)
- **Evidence & Root Cause:**
  - `ensureNPCPowerModelV200` บรรทัด 10336 เขียนว่า:
    ```js
    npc.formalPosition = npc.formalPosition || getFormalPositionCategory(npc);
    ```
  - เมื่อ NPC ถูกสร้างครั้งแรก `npc.formalPosition` จะถูกตั้งตามตำแหน่งเริ่มต้น (เช่น `'Junior Officer'`, `'Bureaucrat'`, `'General'`)
  - แต่ทั้ง `promoteNPC` (บรรทัด 2583), `retireNPC` (บรรทัด 2599), และ `handleNPCSuccession` (บรรทัด 10943) **ไม่เคยอัปเดต `npc.formalPosition`** เลย ทำให้เงื่อนไข `npc.formalPosition || ...` ไม่เคยคำนวณใหม่
  - **หลักฐานจากการรันจริง (Tick 1100):** พบ NPC ที่ยังมีชีวิตและปฏิบัติหน้าที่อยู่ถึง **539 คน** ที่มี `npc.formalPosition` ไม่ตรงกับ `FORMAL_POSITION_MAP_V200[npc.positionId]` (เช่น ประธานาธิบดี/รัฐมนตรีคนใหม่ที่เลื่อนขึ้นมาจากข้าราชการหรือนายพล แต่ยังมี `formalPosition: 'Bureaucrat'` หรือ `'General'`)
- **Domino Impact:**
  - `recalculateNPCPowerModel` (บรรทัด 10428) ลดทอน `polPosScore` ของผู้นำใหม่ลงเหลือ `formalAuth * 0.45` เพราะไม่เข้าเงื่อนไข `['President', 'Prime Minister', ...].includes(npc.formalPosition)`
  - `evaluateNPCDecision20` (บรรทัด 10988) รันตรรกะผิดสายงาน (เช่น ผู้นำรัฐที่เคยเป็นนายพลจะยังคงสั่ง `train` / `lobby_government` แทนที่จะบริหารการเมือง)
- **Recommended Fix:**
  - เปลี่ยนบรรทัด 10336 เป็น `npc.formalPosition = getFormalPositionCategory(npc);` (คำนวณใหม่ทุกครั้งที่ `ensureNPCPowerModelV200` หรือ `recalculateNPCPowerModel` ทำงาน) และอัปเดต `npc.formalPosition = getFormalPositionCategory(npc)` พร้อม `npc._powerDirty = true` ภายใน `promoteNPC`, `retireNPC`, และ `handleNPCSuccession`

---

### [W2-01-07] 89.2% ของ NPC จับคู่กลุ่มการเมือง (`st.factions`) ไม่ติดใน `recalculateNPCPowerModel` ทำให้ทุกคนได้ฐานอำนาจของพรรครัฐบาล
- **Severity:** `P1`
- **Category:** `Power Network 2.0 Math`
- **Location:**
  - `src/engine.js:1259` (`generateContextualNPC`)
  - `src/engine.js:10416-10419` (`recalculateNPCPowerModel`)
- **Evidence & Root Cause:**
  - `generateContextualNPC` (บรรทัด 1259) สุ่มค่า `npc.faction = rng.pick(FACTIONS)` ซึ่งเป็นสตริงทั่วไป (เช่น `'สายพัฒนาเศรษฐกิจและเมือง (Urban & Economic Reformer)'`)
  - แต่ `st.factions` ที่สร้างใน `ensurePoliticalSimulationV200` มี `f.name` เป็นชื่อเฉพาะของรัฐ (เช่น `'พรรคร่วมรัฐบาลสายปฏิรูปเศรษฐกิจ (Coalition Economic Reformers)'`) และ `f.type` เป็นคีย์ภาษาอังกฤษ (`'Government'`, `'Conservative'`, `'Opposition'`, `'Business'`, `'Bureaucracy'`)
  - ใน `recalculateNPCPowerModel` (บรรทัด 10417):
    ```js
    const myFac = factions.find((f) => f.leaderNpcId === npc.id || f.name === npc.faction || f.type === npc.faction) || factions[0];
    ```
  - **หลักฐานจากการรันจริง (Tick 0):** มีเพียง **311 คน** (เฉพาะผู้ที่เป็น `f.leaderNpcId`) ที่จับคู่ติด ส่วนอีก **2,573 คน (89.2%)** จับคู่ไม่ติดและตกไปใช้ `|| factions[0]` (พรรครัฐบาล) ทั้งหมด!
- **Domino Impact:**
  - `facInfluence`, `facCohesion`, `partyScore`, และ `factionPower` ของแกนนำฝ่ายค้าน นายพลสายอนุรักษนิยม และกลุ่มทุน ล้วนถูกคำนวณจากพลังของ **พรรครัฐบาล (`factions[0]`)** แทนที่จะเป็นกลุ่มของตนเอง ทำให้สมดุลขั้วอำนาจใน Power Network 2.0 บิดเบือนอย่างรุนแรง
- **Recommended Fix:**
  - เก็บ `npc.factionId` ที่อ้างอิงตรงกับ `st.factions[].id` (หรือแมป `npc.track`/`npc.personality.ideology` เข้ากับ `f.type` ของ `st.factions` ตั้งแต่ตอนสร้าง/ซิงก์ NPC) และใน `recalculateNPCPowerModel` ให้ค้นหาด้วย `f.id === npc.factionId || f.leaderNpcId === npc.id || f.type === npc.factionType` แทนการเทียบสตริงคนละชุด

---

### [W2-01-08] สูตร `networkPower` กลับเครื่องหมาย (มีศัตรูกลับได้พลังเครือข่ายเพิ่ม!) และยังคงนับลิงก์จากคนตาย/ถูกลบ 884 ลิงก์
- **Severity:** `P1`
- **Category:** `Power Network 2.0 Math`
- **Location:**
  - `src/engine.js:10508-10520` (`recalculateNPCPowerModel`)
- **Evidence & Root Cause:**
  ```js
  for (let i = 0; i < rels.length; i++) {
    const r = rels[i];
    const other = world.npcs[r.targetId];
    const otherAuth = other ? (other.authority || 50) : 50;
    if (['ally', 'friend', 'mentor', 'protege', 'politicalPartner', 'businessPartner', 'militaryComrade', 'ideologicalAlly'].includes(r.type)) {
      relBonus += (otherAuth * 0.08) * ((r.trust || 65) / 100);
    } else if (['rival', 'enemy', 'suspectedEnemy'].includes(r.type)) {
      relBonus -= (otherAuth * 0.04);
    }
  }
  const networkPower = clamp(Math.round(42 + relBonus + rels.length * 4), 10, 99);
  ```
  1. **ศัตรูเพิ่มพลังเครือข่าย (Sign-Inversion Bug):** สำหรับทุกความสัมพันธ์ประเภท `rival`/`enemy`/`suspectedEnemy` จะลบ `otherAuth * 0.04` (สูงสุดแค่ `-4.0` เมื่อ `otherAuth = 100`) แต่บรรทัด 10520 บวก **`rels.length * 4` (+4 ต่อทุกลิงก์รวมถึงศัตรู!)** ทำให้ผลลัพธ์สุทธิของศัตรูทุกคนที่มี `authority < 100` เป็น **บวกเสมอ** — **ยืนยันจากการรันจริง:** NPC ที่มี 0 ความสัมพันธ์ได้ `networkPower = 42`, เมื่อเพิ่มศัตรู 1 คน (`type: 'enemy', strength: -90, auth: 80`) ค่า `networkPower` **เพิ่มขึ้นเป็น 43 (`+1`)**!
  2. **Dead/Purged Links Inflation:** ไม่มีการตรวจสอบ `!other || !other.alive || other.retired` แถมหาก `other` ถูกลบจาก `world.npcs` ไปแล้ว (`other === undefined`) โค้ดยังให้ `otherAuth = 50` และบวก `rels.length * 4` ให้อีก! **ยืนยันจากการรันจริง (Tick 1100):** มีลิงก์ที่ชี้ไปคนตาย/เกษียณ/ถูกลบถึง **884 จาก 6,808 ลิงก์ (13.0%)**
- **Domino Impact:**
  - NPC ที่สร้างศัตรูรอบตัวกลับมี `networkPower` และ `realInfluence` สูงขึ้นเรื่อยๆ ขัดหลักเหตุผลของเครือข่ายอำนาจ และ NPC อาวุโสที่เพื่อนร่วมรุ่นตายหมดแล้วยังคงได้โบนัสเครือข่ายจาก "ผี"
- **Recommended Fix:**
  - ข้ามลิงก์ที่ `!other || !other.alive || other.retired` (หรือเก็บกวาดลิงก์ตายออกรายปี)
  - นับเฉพาะ `positiveLinksCount` สำหรับโบนัสจำนวนพันธมิตร (ไม่รวม `rival`/`enemy`/`suspectedEnemy` ใน `+4`)

---

### [W2-01-09] `handleNPCSuccession` ไม่รีเซ็ต `tier`/`stage`/`assignedNodeId` หลังปลด/จับกุม และ `evaluateNPCUnifiedMind` ขาด Guard สำหรับรัฐลี้ภัยและผู้เกษียณ
- **Severity:** `P1`
- **Category:** `Succession & Arbiter Integrity`
- **Location:**
  - `src/engine.js:10936-10948` (`handleNPCSuccession`)
  - `src/engine.js:2122-2127` (`evaluateNPCUnifiedMind`)
  - `src/engine.js:2774-2781` (`stepDay` — logistics loop)
- **Evidence & Root Cause:**
  1. ใน `handleNPCSuccession` (บรรทัด 10939-10945) เมื่อ NPC ถูกปลด/ลาออก/ถูกโค่นล้ม/จับกุม/เนรเทศ (`dismissed`, `resigned`, `overthrown`, `arrested`, `exiled`) โค้ดตั้ง `npc.positionId = 'SENIOR_OFFICIAL'` และ `npc.authority = 20` แต่ **ไม่รีเซ็ต `npc.tier`, `npc.stage`, `npc.assignedNodeId`, และ `npc.formalPosition`**
  2. **หลักฐานจากการรันจริง (Tick 1100):** `NPC_1003` (PL, `statusState: 'dismissed'`) มี `pos: 'SENIOR_OFFICIAL'` แต่ยังคงมี `tier: 4`, `stage: 7`, `formalPos: 'Chief of Staff'` และ `NPC_1923` (FR, `statusState: 'dismissed'`) ยังคงมี `tier: 3`, `stage: 6`, `realInf: 93`, `formalPos: 'General'` ทำให้ `stepDay` (บรรทัด 2789) ยังรัน NPC ที่ถูกปลดออกไปแล้วด้วยความถี่ระดับ Tier 4 (ทุก 10 tick)
  3. `evaluateNPCUnifiedMind` (บรรทัด 2123) ตรวจเพียง `if (!npc || !npc.alive || npc.retired) return null;` โดย **ไม่ตรวจ `state.isExiled`** (ต่างจาก `evaluateNPCDecision20` บรรทัด 10985 ที่ตรวจ `if (!st || st.isExiled) return null;`) และ **ไม่ตรวจ `npc.statusState === 'arrested' || npc.statusState === 'exiled'`**
  4. ใน `stepDay` บรรทัด 2778 ตรวจเพียง `if (actor && actor.alive)` โดย **ลืมตรวจ `!actor.retired`** ก่อนรัน `runLogisticsCognitionForState`
- **Domino Impact:**
  - รัฐบาลพลัดถิ่น (`state.isExiled === true`) ยังสามารถมี NPC รัน `evaluateNPCUnifiedMind` ใช้จ่ายงบประมาณและสั่งการกองทัพได้ และอดีตผู้นำที่ถูกปลดยังมี `tier: 4` / `stage: 7` ปะปนอยู่ในระบบ
- **Recommended Fix:**
  1. ใน `handleNPCSuccession` ให้รีเซ็ต `npc.tier = (causeType === 'arrested' || causeType === 'exiled') ? 0 : POSITION_MATRIX.SENIOR_OFFICIAL.tier`, `npc.stage = POSITION_MATRIX.SENIOR_OFFICIAL.stage`, `npc.assignedNodeId = null`, และ `npc.formalPosition = getFormalPositionCategory(npc)`
  2. ใน `evaluateNPCUnifiedMind` เพิ่ม `if (state.isExiled) return null;` และ `if (npc.statusState === 'arrested' || npc.statusState === 'exiled') return null;`
  3. ใน `stepDay` บรรทัด 2778 แก้เป็น `if (actor && actor.alive && !actor.retired)`

---

### [W2-01-10] `evaluateNPCDecision20` มี Dead Code (0/72 นักการทูต, 0/60 ผู้นำฝ่ายค้าน), ค่าที่แก้ถูกเขียนทับทิ้งทันที และหลาย Action เป็นเพียงข้อความลอยๆ
- **Severity:** `P1`
- **Category:** `Power Network 2.0 & Organic Emergence`
- **Location:**
  - `src/engine.js:12677-12694` (`stepDay` v2.00 hook)
  - `src/engine.js:10982-11089` (`evaluateNPCDecision20`)
  - `src/engine.js:12708` (`stepDay` 25-day sync)
- **Evidence & Root Cause:**
  1. **Dead Decision Branches:** ใน `stepDay` บรรทัด 12683-12686 เรียก `evaluateNPCDecision20` ให้เฉพาะ `[HEAD_OF_STATE, SUPREME_COMMANDER, INTELLIGENCE_CHIEF]` เท่านั้น ทำให้ branch ของ `Opposition Leader` (บรรทัด 10996-11005) และ `Diplomat` (บรรทัด 11053-11065) **ไม่เคยถูกเรียกใช้งานเลยตลอดเกม** — **ยืนยันจากการรันจริง (120 วัน):** `dipsTotal: 72, dipDecided: 0`, `oppsTotal: 60, oppDecided: 0`
  2. **Ephemeral Mutations (ถูกเขียนทับทิ้ง):**
     - `campaign` (บรรทัด 11004) แก้ `npc.publicSupport += 2` และ `recruit_ally` (บรรทัด 11022) แก้ `npc.networkPower += 2` แต่ทั้งสองฟิลด์เป็นค่าคำนวณ (derived fields) ที่จะถูกเขียนทับทิ้งทันทีใน `recalculateNPCPowerModel` (บรรทัด 10535, 10538) ทุกครั้งที่ `npc._powerDirty = true` (ซึ่งถูกตั้งทุก 15 วันก่อนเรียก `evaluateNPCDecision20`!)
     - `compromise` (บรรทัด 11018) แก้ `st.coalitionStability += 4` แต่สำหรับรัฐประชาธิปไตย ค่านี้ถูกเขียนทับทิ้งทุก 25 วันด้วย `st.democracyState.coalitionStability` ที่บรรทัด 12708
  3. **No-Op Actions:** การตัดสินใจ `attack`, `defend` (General), `seek_aid`, `seek_alliance`, `negotiate` (Diplomat), `infiltrate`, `monitor` (Intelligence Chief) และ `administer` เปลี่ยนแค่ `npc.lastDecisionText` โดย **ไม่ส่งผลใดๆ ต่อสถานะโลก สงคราม การทูต หรือเครือข่ายสายลับ**
- **Domino Impact:**
  - ระบบการตัดสินใจ 2.0 ของนักการทูตและผู้นำฝ่ายค้านไม่ทำงานจริงในโลกจำลอง และการตัดสินใจของผู้นำรัฐ/นายพล/ข่าวกรองส่วนใหญ่เป็นเพียงคำบรรยายที่ไม่มีผลลัพธ์เชิงระบบ (ขัดหลัก 100% Organic Emergence)
- **Recommended Fix:**
  1. เพิ่ม `OPPOSITION_LEADER`, `PRIME_MINISTER`, `FOREIGN_MINISTER` (หรือ `DIPLOMAT`) เข้าในลูปเรียก `evaluateNPCDecision20` ใน `stepDay`
  2. เปลี่ยน `campaign`/`recruit_ally` ให้แก้ฐานข้อมูลต้นทาง (เช่น `npc.reputation`, `npc.charisma`, หรือสร้าง/เพิ่ม trust ใน `npc.relationships`) และให้ `compromise` อัปเดต `st.democracyState.coalitionStability` ด้วย
  3. เชื่อม `infiltrate`/`seek_alliance`/`attack`/`defend` เข้ากับฟังก์ชันจริงของระบบสายลับ การทูต และการรบ (หรือเพิ่ม modifier ที่ระบบอื่นอ่านไปใช้จริง)

---

### [W2-01-11] ระบบซิงก์พรรคการเมือง v2.6.0 แต่งตั้ง รมว.กลาโหม/เสธ. เป็นผู้นำฝ่ายค้าน และแต่งตั้งคนเกษียณอายุ 74 ปีเป็น `OPPOSITION_LEADER` ตั้งแต่ Tick 0
- **Severity:** `P1`
- **Category:** `Institutional Integrity & Career Lifecycle`
- **Location:**
  - `src/engine.js:31382-31416` (Party-Leader to `st.positions` sync)
- **Evidence & Root Cause:**
  - บรรทัด 31382 และ 31400 ตรวจเพียง `world.npcs[...leaderId]?.alive` โดย **ไม่ตรวจ `!retired`** และ **ไม่ตรวจว่า `leaderId` กำลังดำรงตำแหน่งรัฐมนตรี/ทหารอยู่หรือไม่** ก่อนสั่ง `st.positions.PARTY_LEADER = rulingParty.leaderId` และ `st.positions.OPPOSITION_LEADER = mainOppParty.leaderId`
  - **หลักฐานจากการรันจริง (Tick 0):**
    - `RO.positions.OPPOSITION_LEADER` คือ `NPC_1910` (Beatrice Cavendish, อายุ 74 ปี, `retired: true`)!
    - `TH.positions.DEFENSE_MINISTER` (`NPC_1002`) ควบ `TH.positions.OPPOSITION_LEADER` พร้อมกัน (และเกิดแบบเดียวกันใน `US`, `CN`, `RU` รวม **110 คนทั่วโลกตั้งแต่ Tick 0**)
- **Domino Impact:**
  - โครงสร้างการเมืองตั้งแต่เริ่มเกมขัดแย้งกับความเป็นจริง (รมว.กลาโหมในรัฐบาลเป็นผู้นำฝ่ายค้านของรัฐบาลตัวเอง และคนเกษียณถือตำแหน่งผู้นำฝ่ายค้าน)
- **Recommended Fix:**
  - คัดเลือก `party.leaderId` จาก NPC ที่ `alive && !retired` และห้ามเลือกผู้ดำรงตำแหน่งทหาร (`track === 'military'`) หรือรัฐมนตรีในคณะรัฐบาลมาเป็นหัวหน้าพรรคฝ่ายค้าน (`OPPOSITION_LEADER`)

---

### [W2-01-12] `socialSource.total` ถูกตัดออกจากสูตร `topDomains` ใน `recalculateNPCPowerModel` และคนตาย/เกษียณยังคำนวณได้ `realInfluence` สูงถึง 67
- **Severity:** `P2`
- **Category:** `Power Network 2.0 Math`
- **Location:**
  - `src/engine.js:10406-10415`, `src/engine.js:10542-10556` (`recalculateNPCPowerModel`)
- **Evidence & Root Cause:**
  1. แม้ระบบออกแบบ **6 Power Sources** (Political, Military, Economic, Bureaucratic, **Social**, Intelligence) แต่บรรทัด 10542 คำนวณ `topDomains` จากแค่ 5 แหล่ง:
     ```js
     const topDomains = [npc.politicalPower, npc.militaryInfluence, npc.economicInfluence, npc.bureaucraticInfluence, intelligenceSource.total].sort((a, b) => b - a);
     ```
     โดย **ลืมใส่ `socialSource.total`** ทำให้เจ้าของสื่อ (`JOURNALIST_MEDIA`) และนักวิชาการ (`CHIEF_SCIENTIST`, `PROFESSOR_ACADEMIC`) ไม่ได้รับน้ำหนักจากอำนาจทางสังคมใน `topDomains`
  2. `recalculateNPCPowerModel` ไม่มี guard สำหรับ `!npc.alive || npc.retired || npc.statusState === 'arrested' || npc.statusState === 'exiled'` ทำให้จากการรันจริง (Tick 1100) พบคนเกษียณ 7 คน (เช่น `NPC_2503`, `NPC_3544`) ยังมี `realInfluence = 56..67` แม้ `authority = 5`
- **Domino Impact:**
  - ฐานอำนาจทางสังคม (Social Power) แทบไม่มีผลต่อการผงาดของผู้นำทางความคิด/สื่อมวลชน และคนตาย/เกษียณยังคงมีค่า `realInfluence` สูงขัดแย้งกับสถานะจริง
- **Recommended Fix:**
  - เพิ่ม `socialSource.total` เข้าใน `topDomains`
  - หาก `!npc.alive` ให้ตั้ง `realInfluence = 0` และทุก power source เป็น `0`; หาก `npc.retired || npc.statusState === 'arrested' || npc.statusState === 'exiled'` ให้ลดทอน `computedReal` ลง (เช่น คูณ `0.25` และ cap ไม่เกิน 25)

---

### [W2-01-13] `powerChains` สร้างลิงก์ `unit:UNIT_${stateId}_1` ที่ไม่มีอยู่จริง 100% (60/60 รัฐ) และ `kingmaker` ซ้อนกับ `topRivalNpcId`
- **Severity:** `P2`
- **Category:** `Power Network 2.0`
- **Location:**
  - `src/engine.js:10633-10642`, `src/engine.js:10725-10733` (`analyzeStatePowerNetwork`)
- **Evidence & Root Cause:**
  1. บรรทัด 10729-10730 ใส่ node URI แบบ hardcode คือ `` `army:ARMY_${stateId}_1` `` และ `` `unit:UNIT_${stateId}_1` `` — **ยืนยันจากการรันจริง:** `UNIT_${stateId}_1` **ไม่มีอยู่จริงใน `world.militaryUnits` เลยแม้แต่รัฐเดียว (`60/60 missingUnits`)**
  2. บรรทัด 10634 เรียก `kingmakerCandidates.sort(...)` (mutate อาร์เรย์) แล้วบรรทัด 10640 ใช้ `kingmakerCandidates` เดิมหา `rival` โดยไม่กัน `kingmaker.id` ออก ทำให้ในหลายรัฐ `kingmakerNpcId === topRivalNpcId` (และอาจซ้ำกับ `brokerNpcId` ด้วย)
- **Domino Impact:**
  - เมื่อผู้ใช้คลิกลิงก์ `unit:UNIT_XX_1` จากหน้า Power Network Graph จะเปิดเจอ entity ที่ไม่มีอยู่จริง และบทบาท Kingmaker กับ Rival แยกจากกันไม่ชัดเจน
- **Recommended Fix:**
  - ดึง ID กองทัพและหน่วยรบจริงจาก `Object.values(world.fieldArmies).find(a => a.stateId === stateId)` และ `Object.values(world.militaryUnits).find(u => u.stateId === stateId)`
  - พิจารณาคัด `rival` ให้แยกจาก `broker` และระบุให้ชัดเจนเมื่อ Kingmaker กลายเป็น Rival

---

### [W2-01-14] `evaluateNPCUnifiedMind` และ `executeArbiterAction` เลือกเป้าหมายแบบ `[0]` ตายตัว ละเลยระยะทาง/สภาพเรือ และผลิตยุทโธปกรณ์ฟรีไม่จำกัด
- **Severity:** `P2`
- **Category:** `Unified NPC Mind & Arbiter`
- **Location:**
  - `src/engine.js:2169-2189`, `2350-2391`, `2465-2484` (`evaluateNPCUnifiedMind` & `executeArbiterAction`)
- **Evidence & Root Cause:**
  1. `LAUNCH_CARRIER_STRIKE` (บรรทัด 2178-2182): เลือก `enemyTargets[0]` เสมอโดยไม่ตรวจระยะห่างเทียบกับ `csg.combatRadius` และ **ไม่ตรวจ `csg.hullIntegrity <= 0`**
  2. `CONDUCT_FRONTLINE_OPERATION` (บรรทัด 2355-2356): เลือก `myCamps[0]` ปะทะ `enemyCamps[0]` เสมอโดยไม่สนทวีป/แนวรบ และทำระบบรบคู่ขนานที่ไม่บันทึก `battle` หรืออัปเดต `war.fronts` ของระบบสงคราม v2.00
  3. `COMPANY_PRODUCTION_RUN` (บรรทัด 2465-2483): เติม `fuel +320`, `ammo +280`, `spareParts +180` และรถถัง/เครื่องบิน/ยานเกราะ เข้า `stateCamps[0]` เสมอโดย **ไม่หักงบประมาณรัฐ (`treasuryB`) ไม่มีเพดานคลัง (`cap`) และไม่กระจายให้ค่ายอื่น**
- **Domino Impact:**
  - ค่าย `[0]` ของแต่ละรัฐสะสมเสบียงและอาวุธล้นเกินจริงแบบไม่มีต้นทุน ขณะที่เรือบรรทุกเครื่องบินโจมตีเป้าหมายข้ามโลกได้โดยไม่สนพิสัยบิน
- **Recommended Fix:**
  - ตรวจ `csg.hullIntegrity > 20` และเลือกเป้าหมายใกล้สุดภายใน `csg.combatRadius`
  - เชื่อม `CONDUCT_FRONTLINE_OPERATION` เข้ากับระบบแนวรบ v2.00 หรือลดบทบาทเป็น bonus readiness
  - ใน `COMPANY_PRODUCTION_RUN` ให้เลือกค่ายที่ขาดแคลนที่สุด หักงบประมาณตามต้นทุนผลิต และจำกัดเพดานคลัง

---

### [W2-01-15] `recordGeneralVictoryEmergence` เลือกนักการเมืองและนายพลคู่แข่งแบบ `[0]` ตายตัว และทับ `milFac.leaderNpcId` ทันที
- **Severity:** `P2`
- **Category:** `Organic Emergence & Power Network 2.0`
- **Location:**
  - `src/engine.js:10773-10791` (`recordGeneralVictoryEmergence`)
- **Evidence & Root Cause:**
  - เมื่อแม่ทัพชนะศึก >= 2 ครั้ง บรรทัด 10775 เลือก `politicians[0]` (คนแรกใน `Object.values(world.npcs)`) มาเป็นพันธมิตรทางการเมือง และบรรทัด 10781 เลือก `otherGenerals[0]` มาเป็นคู่แข่งเสมอทุกครั้งที่ชนะศึก (ทำให้เกิดความสัมพันธ์กับคู่เดิมซ้ำๆ ไม่กระจายตาม `ambition` หรือ `faction`)
  - บรรทัด 10787 สั่ง `milFac.leaderNpcId = cmdNpc.id` ทันทีโดยไม่เปรียบเทียบว่าแม่ทัพคนใหม่มี `militaryInfluence` สูงกว่าผู้นำกลุ่มทหารคนเดิมหรือไม่
- **Domino Impact:**
  - การผงาดของแม่ทัพไม่ได้เกิดจากพลวัตความทะเยอทะยานและขั้วอำนาจจริง แต่ผูกกับลำดับ key ใน Object
- **Recommended Fix:**
  - คัดนักการเมืองที่เข้าหาตาม `ambition` สูงสุดหรืออยู่ฝ่ายตรงข้ามผู้นำปัจจุบัน คัดนายพลคู่แข่งจากผู้ที่มี `ambition` สูงสุดที่ยังไม่ได้เป็นคู่แข่ง และเปลี่ยน `milFac.leaderNpcId` เฉพาะเมื่อ `cmdNpc.militaryInfluence > currentLeader.militaryInfluence`

---

### [W2-01-16] `fillInstitutionalVacancies` แมป `HEAD_OF_STATE` เป็นสาย `civilian` และ `selectBestCandidateForRole` ตรวจชื่อ Relationship เก่า (v1.7.0) ที่ถูก Migrate ไปแล้ว
- **Severity:** `P2`
- **Category:** `Career Lifecycle & Succession`
- **Location:**
  - `src/engine.js:2680` (`fillInstitutionalVacancies`)
  - `src/engine.js:9119-9120` (`selectBestCandidateForRole`)
  - `src/engine.js:10385-10388` (`ensureNPCPowerModelV200`)
- **Evidence & Root Cause:**
  1. ใน `fillInstitutionalVacancies` บรรทัด 2680: `const track = posKey === 'HEAD_OF_STATE' || posKey === 'FINANCE_MINISTER' ? 'civilian' : 'military';` — ทำให้เมื่อ `HEAD_OF_STATE` ว่างในรอบประจำปี ระบบเลือกเฉพาะสาย `'civilian'` และ **ข้ามนักการเมืองสาย `'political'` ทั้งหมด** (ทั้งที่ `POSITION_MATRIX.HEAD_OF_STATE.track === 'political'`)
  2. ใน `selectBestCandidateForRole` บรรทัด 9119-9120 ตรวจ `['ally', 'friend', 'political_partner', 'mentor', 'family']` และ `['rival', 'enemy', 'military_rival']` แต่ `ensureNPCPowerModelV200` (บรรทัด 10386-10388) ได้แปลง `'political_partner'` -> `'politicalPartner'` และ `'military_rival'` -> `'rival'` ไปแล้วตั้งแต่เริ่มเกม ทำให้โบนัส `+16` สำหรับ `politicalPartner` ไม่เคยทำงานอีกเลย
- **Domino Impact:**
  - การคัดเลือกผู้นำรัฐและรัฐมนตรีตัดสิทธิ์สายการเมืองและไม่สะท้อนความสัมพันธ์ `politicalPartner` / `protege` / `suspectedEnemy` ของระบบ v2.00
- **Recommended Fix:**
  - เปลี่ยนบรรทัด 2680 ให้ดึง `POSITION_MATRIX[posKey]?.track` (รองรับ `'political'`) และอัปเดต array ประเภทความสัมพันธ์ใน `selectBestCandidateForRole` ให้รองรับชื่อ v2.00 (`'politicalPartner'`, `'protege'`, `'militaryComrade'`, `'ideologicalAlly'`, `'suspectedEnemy'`)

---

### [W2-01-17] ความไม่สอดคล้องในประวัติเริ่มต้นของ NPC (ชื่อสถาบันการศึกษาไม่ตรงกับความทรงจำ และเยาวชนอายุ 16 ปีมีประวัติเป็นร้อยตรี)
- **Severity:** `P3`
- **Category:** `NPC Generation`
- **Location:**
  - `src/engine.js:1255`, `1287`, `1290` (`generateContextualNPC`)
- **Evidence & Root Cause:**
  - บรรทัด 1255 สุ่ม `academy: rng.pick(academies)` แต่บรรทัด 1287 สุ่ม `rng.pick(academies)` **ใหม่อีกรอบ** ใน `memories[0].text` ทำให้สถาบันที่จบในโปรไฟล์กับความทรงจำไม่ตรงกัน
  - บรรทัด 1290 ใส่ `{ positionId: 'JUNIOR_OFFICER' }` เข้าไปใน `careerHistory` เสมอ แม้ NPC จะถูกสร้างเป็น `APPLICANT` หรือ `CADET_TRAINEE` อายุ 16–21 ปี (ซึ่งยังต่ำกว่า `JUNIOR_OFFICER`)
- **Domino Impact:**
  - ข้อมูลชีวประวัติ NPC ขัดแย้งกันเองเมื่อผู้เล่นเปิดดูหน้าโปรไฟล์บุคคล
- **Recommended Fix:**
  - เก็บ `const academy = rng.pick(academies);` ในตัวแปรเดียวแล้วใช้ทั้งสองจุด และเพิ่มประวัติ `JUNIOR_OFFICER` เฉพาะเมื่อ `posDef.stage >= 3`

---

### [W2-01-18] `npc.mistakes` และ `npc.failures` ไม่ซิงก์กันหลังเริ่มจำลอง
- **Severity:** `P3`
- **Category:** `NPC Generation & Arbiter`
- **Location:**
  - `src/engine.js:1294` (`generateContextualNPC`)
  - `src/engine.js:2383` (`executeArbiterAction`)
  - `src/engine.js:8806` (`ensureNPCDeepProfileV170`)
- **Evidence & Root Cause:**
  - `ensureNPCDeepProfileV170` คัดลอก `npc.failures = npc.mistakes || 0` เพียงครั้งเดียวตอนสร้างโปรไฟล์ แต่ `executeArbiterAction` (บรรทัด 2383) เพิ่มเฉพาะ `npc.mistakes++` โดยไม่อัปเดต `npc.failures`
- **Domino Impact:**
  - UI หรือระบบประเมินผลที่อ่าน `npc.failures` จะไม่เห็นความผิดพลาดจากการปฏิบัติการแนวหน้า
- **Recommended Fix:**
  - อัปเดต `npc.failures = (npc.failures || 0) + 1` คู่กับ `npc.mistakes++` (หรือรวมใช้ฟิลด์เดียว)
