# รายงานการตรวจสอบเชิงลึก (Audit Report) — W2-06: ราชวงศ์ ตระกูล การสืบสันตติวงศ์ การสมรส และความแค้นสายเลือด
**โปรเจกต์:** World 2026 v2.7.1 (`src/engine.js`)  
**ผู้ตรวจสอบ:** Auditor W2-06 (Dynasties, Houses, Monarchy Succession, Marriages & Blood Feuds)  
**วันที่ตรวจสอบ:** 2026-12-10  
**ขอบเขตการตรวจสอบ:** `src/engine.js` บรรทัด `24567–26618` (V2.5.0 Kin, Houses, Family Trees, Monarchy Succession, Annual Kin Cycle, Blood Feuds & Public API), บรรทัด `29191–29662` (V2.5.0 Wrappers & Integrations) และจุดเชื่อมโยงกับ v2.6.0 / v2.7.0 (`applyLinkPartyHouseV260`, `convertYouthToNpcV270`, `runAnnualLifePathAndYouthCycleV270`, `createPoliticalExile`)  
**กรอบการประเมินหลัก:** 100% Organic & Natural Emergence และ 100% Strict Neutrality (ปราศจากอคติต่อ `'TH'` หรือ `playerStateId` และปราศจากลำเอียงเชิงโครงสร้าง)

---

## สรุปภาพรวมผลการตรวจสอบ (Executive Summary)

จากการตรวจสอบโค้ดแบบอ่านอย่างเดียว (Read-Only Static Audit) ร่วมกับการรันจำลองจริงใน Node.js (Seed `202611717`, จำลอง 3 ปี = 1,095 ticks, จำลอง 10 ปีสำหรับวงจรรายปี และการทดสอบ Edge-Case เชิงเจาะจง 6 ชุด) พบข้อบกพร่องที่ยืนยันผลได้จริงทั้งหมด **13 รายการ** แบ่งตามระดับความรุนแรงดังนี้:

| ระดับความรุนแรง | จำนวน | ประเด็นหลักที่พบ |
|---|---:|---|
| **P0 (Critical)** | 2 | Schema Mismatch ระหว่าง v2.7.0 Youth กับ `kinV250` (ทำให้เปิดช่อง Incest + สืบสันตติวงศ์พัง) และ Hard-Delete NPC โดยไม่ล้าง Reference/ไม่ปกป้อง `headOfHouseId` (Dangling Pointers รวม >800 จุดใน 3 ปี) |
| **P1 (High)** | 6 | ผู้ชนะต่างชาติครอง 2 ประเทศพร้อมกัน, วิกฤตสืบราชสมบัติสถาปนากษัตริย์ในรัฐประชาธิปไตย, กลไกความแค้นกับพรรคใช้ฟิลด์ผิด (`otherHouseId` vs `houseId`), อคติเชิงลำดับ + Global Cap ทำรัฐต้นลิสต์ผูกขาดและลูกวัย 22 พลาดเปิดตัว 119 คน, แคช `_housesArr` ไม่อัปเดต, และช่องโหว่การสมรส (Exiled/Imprisoned/Grandparent-Grandchild) |
| **P2 (Medium)** | 4 | กฎ `ROTATING_BRANCHES`/`AGNATIC` เพี้ยน + ตัดราชาธิปไตย SA/AE ออก, `createPoliticalExile` ยิงข่าวรัฐประหารปลอม + ตัดคิววิกฤตที่ยังไม่จบ, มรดก Non-NPC ละลายทิ้ง 50% + โบนัสเศรษฐกิจ +1% ไม่หมดอายุ, และความแค้นค้างในตระกูลสูญพันธุ์/ตัดอาร์เรย์ข้างเดียว/House Memory Growth |
| **P3 (Low)** | 1 | `holdParliamentSession` บวก +10 ที่นั่งให้ฝ่ายรัฐบาลแบบเหมาเข่ง (ฐาน 500 ที่นั่ง) และโค้ดตายในเงื่อนไขสมรสข้ามรัฐ |
| **รวมทั้งหมด** | **13** | **ยืนยันผลด้วยโค้ดและ Runtime Evidence ครบ 100%** |

### ผลการตรวจความเป็นกลางเฉพาะจุด (Neutrality Verification)
- **ไม่พบ** การฮาร์ดโค้ด `'TH'` หรือ `playerStateId` โดยตรงในบล็อก V2.5.0 Kin/Houses/Monarchy/Feuds (`24567–26618` และ `29191–29662`) (พบ `playerStateId` เฉพาะส่วน T8 Referendum/Terror ในบรรทัด `28061, 28610, 29164` ซึ่งอยู่นอกขอบเขต W2-06)
- **แต่พบอคติเชิงโครงสร้างรุนแรง (Structural Insertion-Order Bias — `W2-06-06`)**: เนื่องจาก `world.npcs` สร้าง NPC ของ `TH` (19 คนแรก), `US`, `CN`, `NL`, `RU` ก่อนรัฐอื่น และ `runAnnualKinCycleV250` วนลูปตามลำดับการสร้างโดยใช้ Global Cap ที่ต่ำมาก (1–2 ครั้ง/ปีทั่วโลก) ทำให้รัฐต้นลิสต์ผูกขาดเหตุการณ์พงศาวดารและโควตาการเปิดตัวทายาทอย่างไม่เป็นกลาง

---

## รายละเอียดข้อบกพร่องทั้งหมด (Detailed Findings)

### `W2-06-01` — Schema Mismatch ระหว่าง `convertYouthToNpcV270` กับ `kinV250` ทำลายผังครอบครัว การสืบสันตติวงศ์ และระบบกัน Incest
- **Severity:** `P0`
- **Category:** Data Integrity / Cross-Version Schema Mismatch / Family Graph
- **Location:** `src/engine.js:39794-39804`, `40178`, `40671`, `25372-25408`, `26547-26584`
- **Evidence & Root Cause:**
  1. ระบบ V2.5.0 ทั้งหมดกำหนด Schema ของ `npc.kinV250` เป็นฟิลด์ระดับบนสุดคือ `fatherId`, `motherName`, `siblingIds`, `spouse: { npcId, ... }`, `generation`, `role` (`src/engine.js:25072-25082`, `26134-26144`)
  2. แต่ใน v2.7.0 ฟังก์ชัน `convertYouthToNpcV270` (`src/engine.js:39794-39804`) กลับสร้าง `newNpc.kinV250` ด้วย Schema ที่ไม่ตรงกัน:
     ```js
     newNpc.kinV250 = {
       houseId: youth.houseId || null,
       parentIds: (youth.parentIds || []).slice(),
       parents: { fatherId: youth.parentIds?.[0] || null, motherId: youth.parentIds?.[1] || null },
       children: [],
       childrenIds: [],
       siblings: [],
       ancestors: (youth.parentIds || []).slice(),
       spouse: null,
       spouseId: null
     };
     ```
     โดยไม่มี `fatherId` ระดับบนสุด, ไม่มี `siblingIds`, ไม่มี `motherName`, `generation`, `role`
  3. ในทางกลับกัน `runAnnualLifePathAndYouthCycleV270` (`src/engine.js:40178`, `40671`) อ่านคู่สมรสจาก `p1.kinV250?.spouseId` แทน `p1.kinV250?.spouse?.npcId` ทำให้ `p2` เป็น `null` เสมอสำหรับคู่สมรสทั้งหมดในระบบ v2.5.0
  4. **หลักฐานการทดสอบจริง:**
     - จำลอง 3 ปี (1,095 ticks): เยาวชนที่โตเป็น NPC ผ่าน v2.7.0 ทั้ง **16/16 คน** มี `kinV250.fatherId === undefined` (`missingKinV250FatherButHasParents: 16`)
     - ทดสอบ **Test B3**: นำ NPC ที่เกิดจาก `convertYouthToNpcV270` มาจัดสมรสกับพ่อ/แม่แท้ๆ ของตัวเองผ่าน `arrangeMarriageV250(w, parent.id, childNpc.id)` -> ผลลัพธ์ **`ok: true` ("จัดพิธีมงคลสมรสสำเร็จ")** เพราะ `childNpc.kinV250.fatherId` เป็น `undefined`
- **Domino Impact:**
  - เปิดช่องให้เกิดการสมรสระหว่างพ่อแม่กับลูกแท้ๆ และพี่น้องแท้ๆ (Incest) สำหรับ NPC รุ่นใหม่ทั้งหมดที่มาจากระบบ Youth v2.7.0
  - `computeOrderedSuccessionHeirsV250` ไม่รู้จักว่าทายาทรุ่นใหม่เป็นบุตรสายตรง (`getDegree()` คืนค่า `3` = ญาติห่างๆ แทน `0` = บุตรสายตรง) ทำให้ลำดับสืบราชสันตติวงศ์ผิดเพี้ยน
  - `getKinOfV250()` คืนค่า `father: null, mother: null, siblings: []` ทำให้ UI ผังครอบครัวแสดงข้อมูลว่างเปล่า
- **Recommended Fix:**
  - ปรับ `convertYouthToNpcV270` ให้ตั้งค่าฟิลด์มาตรฐานของ v2.5.0 ครบถ้วน (`fatherId: youth.parentIds?.[0] || null`, `motherName`, `siblingIds: []`, `generation`, `role: 'MEMBER'`, `_bootstrapped: true`) พร้อมอัปเดต `children` ของพ่อแม่และ `siblingIds` ของพี่น้องแบบสองทาง
  - ปรับ `src/engine.js:40178` และ `40671` ให้อ่านคู่สมรสจาก `p1.kinV250?.spouse?.npcId || p1.kinV250?.spouseId`

---

### `W2-06-02` — การ Hard-Delete NPC ใน `capStateAliveNpcsV250` และ GC v2.7.0 สร้าง Dangling Pointers ทั่วผังครอบครัวและไม่ปกป้องหัวหน้าตระกูล
- **Severity:** `P0`
- **Category:** Memory & Graph Integrity / Dangling References
- **Location:** `src/engine.js:24959-24961`, `40222-40238`
- **Evidence & Root Cause:**
  1. `capStateAliveNpcsV250` (`src/engine.js:24960`) และ GC รายปีใน `runAnnualLifePathAndYouthCycleV270` (`src/engine.js:40237`) ลบ NPC ออกจาก `world.npcs` โดยตรงด้วย `delete world.npcs[id]` โดย **ไม่ล้าง Reference** ใน `kinV250` ของญาติ (`fatherId`, `spouse.npcId`, `children[].npcId`, `siblingIds`) หรือใน `world.kinV250.houses` (`memberIds`, `headOfHouseId`)
  2. ยิ่งไปกว่านั้น GC ของ v2.7.0 (`src/engine.js:40222-40224`) พยายามปกป้องหัวหน้าตระกูลด้วยโค้ด:
     ```js
     Object.values(world.kinV250?.houses || {}).forEach((h) => {
       if (h?.headId) protectedIds.add(h.headId);
     });
     ```
     แต่ชื่อฟิลด์จริงของหัวหน้าตระกูลคือ **`h.headOfHouseId`** (ไม่ใช่ `h.headId`) ทำให้ `protectedIds` ไม่เคยปกป้องหัวหน้าตระกูลเลยแม้แต่คนเดียว!
  3. **หลักฐานการทดสอบจริง (จำลอง 3 ปี = 1,095 ticks):**
     - `danglingHeadOfHouse`: **257 ตระกูล** (ชี้ไปยัง `npcId` ที่ถูกลบทิ้งไปแล้ว)
     - `danglingSibling`: **241 รายการ**
     - `danglingMemberIds`: **149 รายการ**
     - `danglingChildNpc`: **118 รายการ**
     - `danglingFather`: **47 รายการ**
     - `danglingSpouseNpc`: **1 รายการ**
     - รวม Dangling References ทั้งหมด **813 จุด** ภายในเวลาเพียง 3 ปีในเกม
- **Domino Impact:**
  - ผังครอบครัวขาดสะบั้น (พ่อ แม่ ลูก พี่น้อง คู่สมรส หายไปจาก `world.npcs` ดื้อๆ โดยไม่มีพิธีศพหรือการแบ่งมรดก)
  - หัวหน้าตระกูลจำนวนมากหายสาบสูญกลางอากาศ ทำให้ `getHouseSummaryV250` คืน `head: null` และข่าวพงศาวดาร/การสืบทอดตระกูลตกหล่น
  - `capStateAliveNpcsV250` ลบ NPC ที่ยังมีชีวิต (`alive: true`) โดยไม่ผ่าน `handleNPCDeath` ทำให้คู่สมรสที่เหลืออยู่ค้างสถานะ `married: true` กับ `spouse.npcId` ที่ไม่มีตัวตน
- **Recommended Fix:**
  - แก้ `src/engine.js:40223` จาก `h?.headId` เป็น `h?.headOfHouseId` (และควรปกป้องคู่สมรส/ทายาทของราชวงศ์หรือตระกูล Prestige ≥ 60 ด้วย)
  - สร้างฟังก์ชันกลาง `pruneNpcReferencesFromKinV250(world, deletedId)` ให้เรียกทุกครั้งก่อน `delete world.npcs[id]` เพื่อล้างหรือแทนที่ `memberIds`, `headOfHouseId`, `siblingIds`, `spouse.npcId`, `children[].npcId` อย่างปลอดภัย และควรจำกัดการ hard-delete ให้ลบเฉพาะ NPC ที่เสียชีวิตแล้ว (`!alive`) ก่อนเสมอ

---

### `W2-06-03` — ผู้ชนะวิกฤตสืบราชสมบัติสายต่างชาติ (`FOREIGN_CONSORT`) ถูกยึดตัวข้ามประเทศโดยไม่ปลดตำแหน่งเดิม ทำให้คนเดียวครอง 2 รัฐพร้อมกัน
- **Severity:** `P1`
- **Category:** Monarchy Succession / State Integrity
- **Location:** `src/engine.js:25523-25542`, `25709-25721`
- **Evidence & Root Cause:**
  1. ใน `openSuccessionCrisisV250` (`src/engine.js:25529`) ผู้ท้าชิงสายต่างชาติ (`FOREIGN_CONSORT`) ถูกดึงมาจาก `const fHead = world.npcs[fh.headOfHouseId];` ซึ่งหาก `fh` เป็นราชวงศ์ต่างชาติ `fHead` ก็คือ **`HEAD_OF_STATE` ของประเทศต่างชาตินั้นเอง**
  2. เมื่อ `fHead` ชนะวิกฤตสืบราชสมบัติใน `stepSuccessionCrisesV250` (`src/engine.js:25709-25712`):
     ```js
     winnerNpc.stateId = st.id;
     promoteNPC(world, winnerNpc, 'HEAD_OF_STATE', capCity ? capCity.id : null);
     st.positions.HEAD_OF_STATE = winnerNpc.id;
     ```
     ระบบเปลี่ยน `winnerNpc.stateId` เป็นรัฐใหม่ **โดยไม่เรียก `unassignNPCFromPosts` หรือ `handleNPCSuccession` กับรัฐเดิมก่อน**
  3. **หลักฐานการทดสอบจริง (Test D):**
     - ให้ราชวงศ์ของ `SE` มี Claim บน `DK` แล้วทำให้ `SE` Head (`NPC_3554`) ชนะวิกฤตของ `DK`
     - ผลลัพธ์: `seHead.stateId` กลายเป็น `'DK'` แต่ `world.states.SE.positions.HEAD_OF_STATE === 'NPC_3554'` และ `world.states.DK.positions.HEAD_OF_STATE === 'NPC_3554'` (`samePersonRulesTwoStates: true`)
     - นอกจากนี้ `winHouseKey` ยังใช้ตระกูลเดิมของ `SE` (`SE_...`) และถูกเปลี่ยน `st._royalHouseIdV250` ของ `DK` ไปชี้ตระกูลที่ `stateId === 'SE'`
- **Domino Impact:**
  - บุคคลคนเดียวดำรงตำแหน่ง `HEAD_OF_STATE` สองประเทศพร้อมกันโดยไม่ได้ออกแบบระบบ Personal Union ทำให้การทูต สงคราม และระบบสืบตำแหน่งของรัฐต้นทางพังทลาย
  - หาก `NPC_3554` เสียชีวิตในภายหลัง `handleNPCDeath` จะประมวลผลเฉพาะรัฐ `winnerNpc.stateId` (`DK`) ทิ้งให้ `SE.positions.HEAD_OF_STATE` ชี้ไปยัง NPC ที่เสียชีวิตแล้วตลอดไป
- **Recommended Fix:**
  - ใน `openSuccessionCrisisV250`: สำหรับ `FOREIGN_CONSORT` ให้เลือกสมาชิกสายรองในตระกูลต่างชาติที่ไม่ใช่ `HEAD_OF_STATE` ของประเทศอื่น (หรือสร้างเจ้าชาย/ทายาทสายรองของตระกูลนั้น)
  - ใน `stepSuccessionCrisesV250`: ก่อนเปลี่ยน `winnerNpc.stateId = st.id` หาก `winnerNpc.stateId !== st.id` ให้เรียก `handleNPCSuccession(world, winnerNpc, 'resigned', ...)` กับรัฐเดิมก่อน และตั้งสาขาตระกูลใหม่ใน `st.id` ให้ถูกต้อง

---

### `W2-06-04` — `stepSuccessionCrisesV250` ไม่ตรวจว่ารัฐยังเป็นระบอบกษัตริย์อยู่หรือไม่ ทำให้สถาปนาราชวงศ์ใหม่ทับรัฐประชาธิปไตย/คณะรัฐประหาร
- **Severity:** `P1`
- **Category:** Monarchy Succession / Regime Consistency
- **Location:** `src/engine.js:25634-25721`
- **Evidence & Root Cause:**
  1. เมื่อวิกฤตสืบราชสมบัติเปิดขึ้นในรัฐ `Constitutional_Monarchy` ระบบจะเดินเครื่องทุก 5 วันใน `stepSuccessionCrisesV250` (`src/engine.js:25629`)
  2. ฟังก์ชันตรวจสอบเพียง `if (!st)` (`src/engine.js:25637`) โดย **ไม่ตรวจสอบ `st.regimeCategory === 'Constitutional_Monarchy'`** และไม่ตรวจ `st.isExiled`
  3. หากระหว่าง 20–45 วันของวิกฤต รัฐนั้นเกิดรัฐประหาร (`Military_Junta`) หรือเปลี่ยนระบอบเป็น `Democracy` / `Authoritarian` วิกฤตจะยังคงดำเนินต่อ ลดเสถียรภาพราย 5 วัน และเมื่อครบกำหนดจะบังคับสถาปนา `winnerNpc` เป็น `HEAD_OF_STATE` ทับผู้นำคนใหม่ พร้อมตั้งตระกูลของผู้ชนะเป็น `type = 'ROYAL'` และบันทึก `st._royalHouseIdV250`
  4. **หลักฐานการทดสอบจริง (Test C1/C2):**
     - เปิดวิกฤตใน `DK` จากการสิ้นพระชนม์ของประมุข แล้วเปลี่ยน `dk.regimeCategory = 'Democracy'`
     - หลังผ่านไป 45 ticks วิกฤตจบลงโดย `regime: 'Democracy'` แต่ `newHead: 'Maja Rossi'` ถูกสถาปนาเป็นกษัตริย์ พร้อม `newHouseType: 'ROYAL'` และ `royalHouseId: 'DK_Rossi'`
- **Domino Impact:**
  - รัฐที่เพิ่งเปลี่ยนเป็นสาธารณรัฐหรือคณะรัฐประหารถูกยึดตำแหน่ง `HEAD_OF_STATE` คืนแบบไร้เหตุผล และเกิดตระกูล `ROYAL` ค้างในรัฐที่ไม่ใช่ราชาธิปไตย
- **Recommended Fix:**
  - เพิ่มเงื่อนไขต้นลูปใน `stepSuccessionCrisesV250`: หาก `st.isExiled || st.regimeCategory !== 'Constitutional_Monarchy'` ให้ยุติวิกฤตเป็น `stage = 'ABORTED'` และย้ายเข้า `archiveCrises` โดยไม่แต่งตั้งกษัตริย์หรือเปลี่ยนประเภทตระกูลเป็น `ROYAL`

---

### `W2-06-05` — ระบบความแค้นสายเลือด (Blood Feuds) แทบเป็น Cosmetic: จุดเชื่อมหลักกับพรรคการเมืองใช้ชื่อฟิลด์ผิด (`f.otherHouseId` vs `f.houseId`) ทำให้ไม่เคยทำงานเลย
- **Severity:** `P1`
- **Category:** Blood Feuds / Broken Cross-System Integration
- **Location:** `src/engine.js:34170-34171` vs `24826, 24834`, `26222-26255`, `26559-26588`
- **Evidence & Root Cause:**
  1. ใน `addOrEscalateFeudV250` (`src/engine.js:24826, 24834`) ออบเจกต์ความแค้นถูกเก็บด้วยคีย์ **`houseId`**:
     ```js
     fA = { houseId: houseB.id, intensity: ..., cause: ..., sinceTick: ... };
     ```
  2. แต่ในกลไกหลักที่เชื่อมความแค้นตระกูลเข้ากับการเมือง (`applyLinkPartyHouseV260`, `src/engine.js:34170-34171`) ซึ่งตั้งใจให้พรรคที่มี 2 ตระกูลอุปถัมภ์แค้นกัน (intensity ≥ 70) เสีย Cohesion -20/เดือน และเสี่ยงพรรคแตก กลับตรวจสอบฟิลด์ **`f.otherHouseId`**:
     ```js
     const feud = (h1.feuds || []).find((f) => f.otherHouseId === h2.id && (f.intensity || 0) >= 70) ||
       (h2.feuds || []).find((f) => f.otherHouseId === h1.id && (f.intensity || 0) >= 70);
     ```
     เนื่องจาก `f.otherHouseId` เป็น `undefined` เสมอ บล็อกโค้ดบรรทัด `34172-34191` จึงเป็น **Dead Code (0% trigger rate)**
  3. นอกเหนือจากโอกาส 25% ครั้งเดียวตอนเริ่ม `triggerBloodFeudV250` ในการเปิดแผนลอบสังหาร (`REVENGE`) และการใส่ความสัมพันธ์ `rival` (-55) เมื่อความแค้นแตะ ≥ 70 แล้ว ความแค้นที่มีอยู่ **ไม่มีผลเชิงกลไกใดๆ ต่อระบบอื่นเลย**:
     - สองตระกูลที่มีความแค้นระดับ 100/100 ยังสามารถจับคู่แต่งงานกันได้ทั้งใน `runAnnualKinCycleV250` (`26222-26255`) และ `arrangeMarriageV250` (`26559-26588`)
     - ไม่มีผลต่อการโหวตในสภา การตั้งรัฐบาล การคัดเลือกผู้ดำรงตำแหน่ง หรือความตึงเครียดระหว่างประเทศ (กรณีความแค้นข้ามรัฐ)
  4. **หลักฐานการทดสอบจริง (Test A):**
     - ตั้งค่า 2 ตระกูลอุปถัมภ์ในพรรคเดียวกันให้มีความแค้น `intensity = 90` (`keys: ['houseId', 'intensity', 'cause', 'sinceTick']`)
     - รัน `applyLinkPartyHouseV260(w)` -> ค่า `party.cohesion` คงเดิม **`88 -> 88`** (ไม่ลดลง -20 ตามสเปก)
- **Domino Impact:**
  - วงจร Domino ระหว่างตระกูล ↔ พรรคการเมือง (ความแค้นตระกูลทำให้พรรคร้าวฉานและแตกพรรค) ขาดสะบั้น 100% ทำให้ระบบ Blood Feuds เกือบทั้งหมดกลายเป็นเพียงข้อความในพงศาวดาร
- **Recommended Fix:**
  - แก้ `src/engine.js:34170-34171` จาก `f.otherHouseId` เป็น `(f.houseId || f.otherHouseId)`
  - เพิ่มเงื่อนไขใน `runAnnualKinCycleV250` (Step 4) ห้ามจัดสมรสตามปกติระหว่างตระกูลที่มีความแค้น intensity ≥ 40 (ยกเว้นตั้งใจทำเป็น "วิวาห์สงบศึก" ที่ลด intensity -40 อย่างชัดเจน)
  - เพิ่มผลกระทบเชิงกลไกของความแค้นระดับสูง (≥ 60) ในการคัดเลือก `selectBestCandidateForRole` (ลดคะแนนผู้สมัครจากตระกูลคู่อริของผู้นำ) หรือความเสี่ยงแผนลอบสังหาร/เปิดโปงคดี (Scandal) รายปี

---

### `W2-06-06` — อคติเชิงลำดับ (Insertion-Order Bias) + Global Cap ที่แคบเกินไป ทำรัฐต้นลิสต์ (`TH`, `US`, `CN`) ผูกขาดข่าวและทายาทวัย 22 พลาดเปิดตัวถาวร
- **Severity:** `P1`
- **Category:** Strict Neutrality / Organic Emergence / Progression Starvation
- **Location:** `src/engine.js:25983-25991`, `26067`, `26092-26109`, `26215-26255`
- **Evidence & Root Cause:**
  1. `runAnnualKinCycleV250` สร้างอาเรย์ `aliveNpcs` โดยวนลูป `for (const k in world.npcs)` ซึ่งเรียงตามลำดับการสร้างรัฐใน `createInitialWorld` (100 NPC แรกคือ `TH: 19, US: 21, CN: 21, RU: 19, NL: 12, DE: 4, PL: 3, CZ: 1`) โดย **ไม่มีการสุ่มลำดับ (Shuffle) หรือหมุนเวียน (Round-Robin)**
  2. จากนั้นทุกขั้นตอนใน `runAnnualKinCycleV250` ใช้ Global Cap ที่ต่ำมากทั่วทั้งโลก 60 รัฐ:
     - **Step 2 (Births, บรรทัด 26067):** `birthStoriesLogged < 1` (บันทึกข่าวได้แค่ 1 ข่าว/ปีทั่วโลก!)
     - **Step 3 (Coming of Age, บรรทัด 26093 & 26105):** `totalDebutsThisYear >= 2` (ทั้งโลก 60 รัฐมีทายาทโตเป็น NPC ได้แค่ **2 คน/ปี!**) แถมเงื่อนไขเช็คอายุแบบเท่ากับเป๊ะ `if (cAge !== 22) return;` ดังนั้นเด็กทุกคนที่อายุครบ 22 ปีหลังโควตาคนที่ 2 ของปีหมดลง จะอายุ 23 ในปีถัดไปและ **ไม่มีวันโตเป็น NPC ได้อีกตลอดกาล**
     - **Step 3 (Orphan Bug, บรรทัด 26092):** ลูปวนเฉพาะ `aliveNpcs` (พ่อแม่ที่ยังมีชีวิต) ดังนั้นบุตรของพ่อแม่ที่เสียชีวิตก่อนลูกอายุ 22 (เช่น กษัตริย์สิ้นพระชนม์ตอนรัชทายาทอายุ 18) **จะไม่มีวันบรรลุนิติภาวะและไม่มีวันเข้าสู่ลำดับสืบราชสันตติวงศ์ได้ตลอดไป!**
     - **Step 4 (Marriages, บรรทัด 26216):** `if (domesticMarriagesThisYear >= 1 && crossStateMarriagesThisYear >= 1) break;` (ทั้งโลก 60 รัฐแต่งงานได้แค่ 1 คู่ในประเทศ + 1 คู่ข้ามประเทศ/ปี)
  3. **หลักฐานการทดสอบจริง:**
     - จำลอง 10 ปีต่อเนื่อง: ข่าว `BIRTH_OF_HEIR` ทั้ง 10 ข่าว (100%) เกิดเฉพาะใน 4 รัฐต้นลิสต์ (`CN: 4, US: 3, PL: 2, TH: 1`) ขณะที่อีก **56 รัฐได้ 0 ข่าวตลอดทศวรรษ!**
     - จำลอง 3 ปี (1,095 ticks): มีบุตรที่มีชีวิตอายุเกิน 22 ปีที่ค้างสถานะ `npcId: null` ถาวรถึง **119 คน** (`agedOver22Unconverted: 119`)
- **Domino Impact:**
  - ละเมิดหลัก **100% Strict Neutrality**: รัฐที่ถูกสร้างทีหลัง (เช่น รัฐในแอฟริกา ละตินอเมริกา เอเชียกลาง โอเชียเนีย) แทบไม่มีโอกาสเกิดข่าวการประสูติ การสมรส หรือการเปิดตัวทายาท
  - ละเมิดหลัก **Organic Emergence**: ราชวงศ์และตระกูลการเมืองส่วนใหญ่ของโลกไม่สามารถสืบทอดรุ่นสู่รุ่นได้จริง เพราะทายาทวัย 22 ปี 95%+ ถูกตัดสิทธิ์เปิดตัวถาวร และบุตรกำพร้าของกษัตริย์ไม่สามารถโตขึ้นมาทวงบัลลังก์ได้
- **Recommended Fix:**
  - สุ่มลำดับ `aliveNpcs` และ `marriageCands` ด้วย `rng` (Fisher-Yates shuffle แบบ deterministic จาก seed+year) ก่อนวนลูป Step 2, 3, 4 และ 6 เพื่อให้ทุกรัฐมีโอกาสเท่ากัน 100%
  - เปลี่ยนเงื่อนไข Coming of Age จาก `cAge !== 22` เป็น `cAge >= 22 && cAge <= 26` และเพิ่มโควตาเปิดตัว (เช่น 8–12 คน/ปีทั่วโลก โดยจำกัดไม่เกิน 1 คน/รัฐ/ปี) รวมถึงตรวจบุตรของพ่อแม่ที่เสียชีวิตแล้ว (ผ่าน `world.kinV250.houses` หรือ `Object.values(world.npcs)`) เพื่อให้ทายาทกำพร้ายังเติบโตได้ตามธรรมชาติ

---

### `W2-06-07` — แคช `world.kinV250._housesArr` ไม่เคยถูกอัปเดตหรือ Invalidate ทำให้ตระกูลใหม่หลังปีแรกไม่เคยถูกรีเฟรชค่าสถานะเลย
- **Severity:** `P1`
- **Category:** Performance / Stale Cache Bug
- **Location:** `src/engine.js:26263`, `25336`, `24885`
- **Evidence & Root Cause:**
  1. ใน `runAnnualKinCycleV250` Step 6 (`src/engine.js:26263`):
     ```js
     const housesList = world.kinV250._housesArr || (Object.defineProperty(world.kinV250, '_housesArr', { value: Object.values(world.kinV250.houses), enumerable: false, writable: true, configurable: true }), world.kinV250._housesArr);
     ```
  2. เมื่อตระกูลใหม่ถูกสร้างขึ้นภายหลังใน `ensureKinV250` (`src/engine.js:25336`) หรือ `syncDynastiesWithKinV250` (`src/engine.js:24885`) โค้ดใส่ตระกูลใหม่ลงใน `world.kinV250.houses[key]` เท่านั้น แต่ **ไม่เคย push เข้า `_housesArr` หรือลบแคช `_housesArr`**
  3. **หลักฐานการทดสอบจริง (จำลอง 3 ปี = 1,095 ticks):**
     - `Houses total: 1935`, `_housesArr.length: 1816` -> มี **119 ตระกูลใหม่** ที่ถูกข้ามจาก Step 6 ตลอดกาล
- **Domino Impact:**
  - ตระกูลที่เกิดขึ้นใหม่หลังปีแรกทั้งหมดจะไม่เคยได้รับการคำนวณ `prestige`, `wealthM`, ไม่เคยถูกทำเครื่องหมาย `extinct = true` เมื่อสมาชิกตายหมด, ไม่เคยซิงค์เข้า `world.dynasties`, และไม่มีวันเกิดเหตุการณ์ `HOUSE_RISE` หรือ `HOUSE_FALL`
- **Recommended Fix:**
  - ลบแคช `world.kinV250._housesArr = null;` ทุกครั้งที่มีการเพิ่ม/ลบคีย์ใน `world.kinV250.houses` (ใน `ensureKinV250`, `syncDynastiesWithKinV250`, `buildKinGraphV250`) หรือใช้ `Object.values(world.kinV250.houses)` โดยตรงเนื่องจากรันเพียงปีละ 1 ครั้ง (ต้นทุน < 0.2 ms)

---

### `W2-06-08` — ช่องโหว่การตรวจสอบการสมรสและการให้กำเนิดบุตร (Exiled/Imprisoned, Grandparent–Grandchild Incest, Cross-State Incest, Double Birth Rolls)
- **Severity:** `P1`
- **Category:** Family Graph Integrity / Marriage & Birth Rules
- **Location:** `src/engine.js:26559-26588`, `26204-26256`, `26032-26065`
- **Evidence & Root Cause:**
  1. **`arrangeMarriageV250` (`26559-26588`)**:
     - ไม่ตรวจ `npc.retired`, `npc.statusState === 'exiled'`, `npc.imprisonedUntilTick > world.tick` หรือ `world.states[npc.stateId]?.isExiled` -> **Test B1 ยืนยัน:** NPC ที่ถูกเนรเทศ + เกษียณ + ติดคุก สามารถแต่งงานได้ (`ok: true`)
     - ตรวจ Incest เฉพาะ 1 ชั้น (`fatherId` ตรงกัน หรือ `siblingIds`) แต่ไม่ตรวจสายเลือดบรรพบุรุษหลายชั้น (ปู่ย่า–หลาน) -> **Test B2 ยืนยัน:** ปู่/ตา แต่งงานกับหลานแท้ๆ ได้ (`ok: true`)
  2. **`runAnnualKinCycleV250` Step 4 (`26204-26256`)**:
     - ไม่ตรวจ `imprisonedUntilTick > world.tick` หรือ `world.states[n.stateId]?.isExiled`
     - ในการสมรสข้ามรัฐ (`26242-26250`) ไม่ตรวจ `fatherId` / `siblingIds` เลย — หากพี่น้องหรือพ่อลูกคนหนึ่งถูกเนรเทศย้าย `stateId` ไปประเทศอื่น (`25753`) ระบบจะสามารถจับคู่แต่งงานกันเองข้ามประเทศได้
     - ไม่ตรวจเพศ (gender) ในการจับคู่สมรส ทำให้เกิดคู่สมรสเพศเดียวกันได้ แต่ใน Step 2 (`26032-26065`) กลับไม่มีการตรวจเพศหรืออายุคู่สมรสตอนให้กำเนิดบุตร -> **Test F ยืนยัน:** คู่ชาย-ชาย (M+M) ให้กำเนิดบุตรสายเลือดได้ 3 คนใน 15 ปี
  3. **Double Birth Rolls (`26032-26065`)**:
     - เมื่อ NPC สองคนแต่งงานกันเอง (`npcA` และ `npcB` ต่างเป็น NPC จริงอายุ 24–44) ทั้งคู่ต่างอยู่ใน `aliveNpcs` จึงทอยโอกาสมีบุตร **2 รอบต่อปี** (effective rate เกือบ 2 เท่าของ NPC ที่แต่งงานกับคู่สมรส Non-NPC) และเมื่อคนหนึ่งคลอด บุตรจะถูก push `childRec` ออบเจกต์เดียวกันเข้าทั้งสองฝ่าย
     - นอกจากนี้ Step 2 ไม่ตรวจ `npc.kinV250.spouse?.alive !== false` (พึ่งพาเฉพาะ `npc.family.married` ซึ่งอาจไม่ซิงค์หากคู่สมรสถูก hard-delete หรือตายก่อนหน้า)
- **Domino Impact:**
  - เกิดผังครอบครัวที่ไม่สมเหตุสมผล (ปู่แต่งงานกับหลาน, นักโทษ/ผู้ลี้ภัยแต่งงาน, คู่ NPC มีอัตราการเกิดสูงผิดปกติ 2 เท่า)
- **Recommended Fix:**
  - สร้างฟังก์ชัน `areCloseRelativesV250(world, npcA, npcB)` ตรวจทั้งสายตรงขึ้นไป 3 รุ่น (พ่อแม่–ปู่ย่า–ทวด), พี่น้อง (`siblingIds` หรือพ่อเดียวกัน) และลุงป้าน้าอา แล้วใช้ทั้งใน `arrangeMarriageV250` และ `runAnnualKinCycleV250` (ทั้งในประเทศและข้ามประเทศ)
  - ห้ามสมรสหากฝ่ายใดฝ่ายหนึ่งติดคุก (`imprisonedUntilTick > curTick`), ลี้ภัย (`statusState === 'exiled'` หรือรัฐ `isExiled`) หรือมีความแค้นตระกูลรุนแรง
  - ใน Step 2 (Births): ใช้ `Set` เก็บคู่สมรสที่ทอยไปแล้วในปีนั้นเพื่อป้องกันการทอยซ้ำ 2 รอบ, ตรวจว่าคู่สมรสยังมีชีวิต (`!sp || sp.alive`), และตรวจเงื่อนไขทางชีวภาพ/การรับบุตรบุญธรรมให้สอดคล้องกับข้อความพงศาวดาร

---

### `W2-06-09` — ข้อบกพร่องในกฎสืบสันตติวงศ์ 5 แบบ (`ROTATING_BRANCHES`, `AGNATIC`) และการตัดราชาธิปไตย `SA`/`AE` ออกจากระบบราชวงศ์
- **Severity:** `P2`
- **Category:** Monarchy Succession Logic / World Consistency
- **Location:** `src/engine.js:24973`, `25002`, `25397-25408`, `25454-25486`, `29353`, `29365-29370`
- **Evidence & Root Cause:**
  1. **`ROTATING_BRANCHES` Branch Key Mismatch:**
     - ใน `computeOrderedSuccessionHeirsV250` (`25454-25460`): หาก `n.kinV250.fatherId === headNpc.id` ฟังก์ชันจะคืน branch key เป็น **`String(n.id)`**
     - แต่ใน `selectBestCandidateForRole` (`29366`): ระบบบันทึก `house.lastBranchKeyV250 = String((heir.kinV250 && heir.kinV250.branchId) || (heir.kinV250 && heir.kinV250.fatherId) || heir.id)` ซึ่งคือ **`headNpc.id`** แทนที่จะเป็น **`heir.id`**
     - **หลักฐานการทดสอบจริง:** ใน `GB` (`ROTATING_BRANCHES`) เมื่อ `NPC_1189` (บุตรของ `NPC_1187`) ขึ้นครองราชย์ `house.lastBranchKeyV250` ถูกตั้งเป็น `'NPC_1187'` แทน `'NPC_1189'` (`mismatch: true`) ทำให้การหมุนเวียนสายราชสกุลครั้งถัดไปคำนวณ index ผิดพลาด
  2. **`AGNATIC` Male-Line Check Flaw (`25397-25408`):**
     - `isMaleLine(n)` ตรวจ `if (headNpc && cur.id === headNpc.id) return true;` **ก่อน** `if (cur.gender === 'F') return false;` ทำให้บุตรชายของกษัตริย์หญิงผ่านเงื่อนไขสายบุรุษได้ และถ้า `fatherId` เป็น `null` (ญาติห่างๆ หรือ youth v2.7.0) ลูปไม่ทำงานและคืน `true` ทันที
     - นอกจากนี้ `AGNATIC` เรียงลำดับตาม `getDegree` (ลูกก่อนน้อง) ซึ่งเป็น Agnatic Primogeniture แม้ฉลากไทยบรรทัด `24590` จะระบุว่า `Agnatic Seniority / Salic Law`
  3. **Exclude Absolute / Elective Monarchies (`SA`, `AE`):**
     - `SA` (`governmentType: 'สมบูรณาญาสิทธิราชย์ (Absolute Monarchy)'`) และ `AE` (`governmentType: 'สหพันธรัฐเจ้าผู้ครองนคร (Federal Elective Monarchy)'`) มี `regimeCategory: 'Authoritarian'` จึงถูกข้ามโดยเงื่อนไข `st.regimeCategory === 'Constitutional_Monarchy'` ทั้งหมด ส่งผลให้ทั้งสองราชอาณาจักรไม่มีราชวงศ์ (`ROYAL`), ไม่มี `successionRuleV250`, และไม่มีระบบสืบสันตติวงศ์ (ในขณะที่ `AU`, `CA`, `NZ` มี)
- **Domino Impact:**
  - การสลับสายราชสกุลใน 5 ประเทศที่ใช้ `ROTATING_BRANCHES` (`GB, ES, CA, SE, NO`) ทำงานเพี้ยนเมื่อสืบทอดจากพ่อสู่ลูก
  - ราชอาณาจักรซาอุดีอาระเบีย (`SA`) และยูเออี (`AE`) ขาดพลวัตการสืบราชสมบัติที่ควรมีตามประเภทการปกครอง
- **Recommended Fix:**
  - แยกฟังก์ชันกลาง `getRotatingBranchKeyV250(npc, headNpc)` ให้ใช้เหมือนกันทั้งใน `computeOrderedSuccessionHeirsV250` และ `selectBestCandidateForRole`
  - ใน `isMaleLine(n)`: ตรวจ `if (cur.gender === 'F') return false;` ก่อนเช็ค `cur.id === headNpc.id`
  - สร้างฟังก์ชันช่วย `isMonarchyStateV250(st)` ที่รองรับทั้ง `st.regimeCategory === 'Constitutional_Monarchy'` และ `/Monarchy|สมบูรณาญาสิทธิราชย์|เจ้าผู้ครองนคร/i.test(st.governmentType || '')` (โดยยังคงให้ `SA`/`AE` มีอำนาจบริหารแบบ Authoritarian ตามเดิม)

---

### `W2-06-10` — `stepSuccessionCrisesV250` เรียก `createPoliticalExile` ก่อข่าวรัฐประหารปลอม และตัดคิววิกฤตที่ยังไม่จบเข้า Archive
- **Severity:** `P2`
- **Category:** Succession Crisis Side Effects / State Corruption
- **Location:** `src/engine.js:25602-25606`, `25749-25750`, `6862-6880`
- **Evidence & Root Cause:**
  1. เมื่อผู้ท้าชิงพ่ายแพ้ใน `stepSuccessionCrisesV250` (`25749-25750`) และสุ่มโดนเนรเทศ (40%), ระบบเรียก `createPoliticalExile(world, st, loserNpc)` ซึ่งถูกออกแบบมาสำหรับ **รัฐประหารโดยทหารเท่านั้น** (`6877-6878`):
     - ยิงข่าว `logEvent(world, 'COUP', '🚨 รัฐประหารใน ... กองทัพยึดอำนาจตั้งคณะปฏิรูปฯ ...')`
     - เพิ่มตัวนับ `world.yearStats.coups++`
     - ตั้ง `st.politicalExile` และ `world.exileGovernments['P_' + st.id]` ให้ผู้ท้าชิงบัลลังก์ที่แพ้ (ทำให้เมื่อเสถียรภาพต่ำกว่า 15 ในอนาคต `restorePoliticalExile` จะไล่กษัตริย์ออกแล้วเอาผู้ท้าชิงกลับมาด้วยข่าว "รัฐบาลทหารล่มสลาย")
  2. ใน `openSuccessionCrisisV250` (`25602-25606`):
     ```js
     if (world.kinV250.crises.length >= 6) {
       const old = world.kinV250.crises.shift();
       world.kinV250.archiveCrises.unshift(old);
     }
     ```
     หากมีวิกฤตพร้อมกัน 6 แห่ง วิกฤตที่ 7 จะเตะวิกฤตเก่าสุดที่ยังอยู่ในสถานะ `DISPUTE` หรือ `COUNCIL` เข้า `archiveCrises` โดยไม่เคย `RESOLVED` ทำให้ประเทศนั้นค้างอยู่กับ Caretaker ตลอดไปและไม่เคยเกิดตอนจบของวิกฤต
- **Domino Impact:**
  - สถิติรัฐประหาร (`world.yearStats.coups`) และพงศาวดารบิดเบือนจากความจริง และวิกฤตชิงบัลลังก์อาจถูกตัดจบกลางคันเมื่อเกิดพร้อมกันหลายประเทศ
- **Recommended Fix:**
  - แทนที่การเรียก `createPoliticalExile` ใน `stepSuccessionCrisesV250` ด้วยการเนรเทศเฉพาะตัวบุคคล (`loserNpc.statusState = 'exiled'`, `loserNpc.exileHostId = friendlySt.id`, `loserNpc.stateId = friendlySt.id`, `loserNpc.retired = true`) โดยไม่แตะ `st.politicalExile` หรือ `world.yearStats.coups`
  - ก่อน `shift()` วิกฤตเก่าเมื่อเกิน cap 6 ให้ force-resolve วิกฤตนั้นก่อน หรือเพิ่ม cap ให้รองรับจำนวนประเทศราชาธิปไตยทั้งหมด (เช่น 16)

---

### `W2-06-11` — ความไม่สอดคล้องของระบบมรดก (ละลายทรัพย์สิน 50% ของคู่สมรส Non-NPC, มรดกเด็กกำพร้าสูญหาย) และโบนัสเศรษฐกิจ +1% ที่ไม่มีวันหมดอายุ
- **Severity:** `P2`
- **Category:** Inheritance & Economic Balance
- **Location:** `src/engine.js:29237-29267`, `25914-25917`, `29282-29285`
- **Evidence & Root Cause:**
  1. ใน `handleNPCDeath` (`29239-29247`): คู่สมรสเริ่มต้นเกือบทั้งหมดในเกมเป็น Non-NPC (`sp.npcId === null`) แต่เงื่อนไขการโอนมรดก 50% ตรวจ `if (sp && sp.alive && sp.npcId && world.npcs[sp.npcId]?.alive)` ทำให้มรดก 50% ถูกโยนทิ้งเข้า `world.kinV250.lastDissolvedWealthM` ทันที แม้ข่าวงานศพ (`24642`) จะประกาศว่า "แบ่งแก่คู่สมรส 50%" (ยืนยันด้วย **Test E**: `wealth = 100` -> `dissolvedDelta = 50`)
  2. ส่วนแบ่งของบุตรที่ยังเป็น `childRec` (`ch.npcId === null`) ถูกเก็บใน `ch.inheritedM` (`29262`) แต่เนื่องจากพ่อแม่ตายแล้ว (`alive = false`) และ `runAnnualKinCycleV250` Step 3 วนเฉพาะ `aliveNpcs` เงินก้อนนี้ (`orphanChildInheritedM: 25` ใน **Test E**) จึงสูญหายใน limbo ตลอดกาล
  3. ใน `executeMarriageBetweenNpcsV250` (`25915-25916`) และ `handleNPCDeath` (`29283-29284`):
     ```js
     capCity.economy = clamp(rnd1((capCity.economy || 80) * 1.01), 20, 100);
     capCity._royalBonusUntilTickV250 = (world.tick || 0) + 30;
     ```
     จากการค้นหาทั้งไฟล์ `src/engine.js` พบว่า `_royalBonusUntilTickV250` **ไม่ถูกอ่านหรือเรียกคืนค่าที่ใดเลย** ดังนั้นทุกงานศพของ NPC Tier ≥ 3 และทุกงานอภิเษกสมรสจะเพิ่ม `capCity.economy` ขึ้น +1% **แบบถาวร** จนเมืองหลวงทุกแห่งเต็ม 100
- **Domino Impact:**
  - ความมั่งคั่งของตระกูลรั่วไหลหายไป 50–100% ทุกครั้งที่ผู้ใหญ่เสียชีวิต (เงินฝืดในระดับตระกูล) ขณะที่เศรษฐกิจเมืองหลวงเฟ้อถาวรจากงานศพ Tier 3+
- **Recommended Fix:**
  - หากคู่สมรสยังมีชีวิตแต่เป็น Non-NPC (`sp && sp.alive && !sp.npcId`) ให้เก็บ `sp.wealthM = (sp.wealthM || 0) + spouseShare` หรือส่งต่อส่วนแบ่งให้บุตรที่มีชีวิต/กองกลางตระกูลแทนการละลายทิ้ง และเมื่อแก้ `W2-06-06` ให้เด็กกำพร้าบรรลุนิติภาวะได้ `ch.inheritedM` จะถูกส่งมอบให้ครบถ้วน
  - ทำระบบ Temporary Modifier สำหรับ `_royalBonusUntilTickV250` (หรือคืนค่า `-1%` เมื่อ `world.tick >= capCity._royalBonusUntilTickV250`) แทนการบวกถาวรลง `capCity.economy`

---

### `W2-06-12` — ความแค้นค้างในตระกูลสูญพันธุ์, การตัดอาร์เรย์ `feuds`/`alliances` ทำให้เกิดความสัมพันธ์ข้างเดียว, และ `world.kinV250.houses` โตไม่หยุด
- **Severity:** `P2`
- **Category:** Blood Feuds Integrity / Memory Growth
- **Location:** `src/engine.js:24814-24815`, `24840-24841`, `24921-24925`, `26260`, `26489-26534`
- **Evidence & Root Cause:**
  1. **Extinct-House Feuds:** `runMonthlyFeudCycleV250` (`26490-26534`) ไม่ตรวจ `hA.extinct || hB.extinct` ทำให้ความแค้นของตระกูลที่ล่มสลายแล้วไม่ถูกเคลียร์ทันที แต่ยังคงค้างอยู่นานถึง 50 เดือน (ลดแค่ -2/เดือน) และยังสามารถสุ่มออกข่าวสมานฉันท์ระหว่างตระกูลที่สูญพันธุ์ไปแล้วได้ (ยืนยันจากการจำลอง 3 ปี: พบ `feudsWithExtinctHouse: 12`)
  2. **Asymmetric Truncation (`24814-24815`, `24840-24841`):**
     ```js
     houseA.feuds.push(fA);
     ...
     if (houseA.feuds.length > 15) houseA.feuds.length = 15;
     ```
     หาก `houseA` มีความแค้นครบ 15 รายการอยู่แล้ว การ `push(fA)` แล้วตัด `.length = 15` จะลบทิ้ง `fA` ที่เพิ่งสร้างออกไปทันที ในขณะที่ `houseB` (ที่มี < 15) ยังเก็บ `fB` ไว้ ทำให้เกิดความแค้นแบบข้างเดียว (เช่นเดียวกันใน `addOrBoostHouseAllianceV250`)
  3. **Unbounded Extinct Houses Memory Growth:** บรรทัด `26260` ตั้ง `world.kinV250._keepExtinctHouses = true;` ถาวรตั้งแต่วงจรปีแรก ทำให้ `syncDynastiesWithKinV250` (`24921`) ไม่เคยลบตระกูลที่สูญพันธุ์ออกจาก `world.kinV250.houses` อีกเลย (หลัง 3 ปีสะสมแล้ว 183 ตระกูลสูญพันธุ์ จาก 1,935 ตระกูล และจะโตต่อเนื่องทุกปีตามนามสกุลใหม่)
- **Domino Impact:**
  - เกิดข่าวพงศาวดารประหลาด (ตระกูลที่ตายหมดแล้วจับมือสมานฉันท์กัน)
  - กราฟความแค้น/พันธมิตรไม่สมมาตรเมื่อตระกูลใหญ่มีคู่กรณีเกิน 15 ราย
  - กินหน่วยความจำและทำให้ `Object.values(world.kinV250.houses)` ช้าลงเรื่อยๆ ในเกมระยะยาว (30–50 ปี)
- **Recommended Fix:**
  - ใน `runMonthlyFeudCycleV250`: หาก `hA.extinct || hB.extinct` ให้ลบความแค้นของทั้งสองฝ่ายออกทันที
  - เปลี่ยนการจำกัดขนาด `feuds` และ `alliances` จากการตัดหางหลัง `push` เป็นการลบรายการที่อ่อนสุด (`intensity`/`bond` ต่ำสุด) ออกทั้งสองฝั่งพร้อมกันก่อนเพิ่มรายการใหม่
  - กำหนดโควตาเก็บตระกูลสูญพันธุ์ (เช่น เก็บเฉพาะตระกูล `ROYAL` หรือตระกูลที่มีประวัติ/เกียรติยศสูงสุดไม่เกิน 100 ตระกูล และลบตระกูลสูญพันธุ์ทั่วไปที่ไม่มีประวัติออกจาก `world.kinV250.houses`)

---

### `W2-06-13` — `holdParliamentSession` บวกที่นั่งฝ่ายรัฐบาลแบบเหมาเข่ง (ฐาน 500 ที่นั่ง) และโค้ดตายในเงื่อนไขสมรสข้ามรัฐ
- **Severity:** `P3`
- **Category:** Politics Balance / Dead Code
- **Location:** `src/engine.js:29568-29593`, `26239`, `26248`
- **Evidence & Root Cause:**
  1. ใน `holdParliamentSession` wrapper (`29578-29591`): เมื่อมีตระกูลใดก็ตามในรัฐที่มี `prestige >= 70` ระบบจะหยิบ `highHouses[0]` (ตัวแรกตามลำดับสร้าง) แล้วสั่ง:
     ```js
     if (st.parliament) {
       st.parliament.coalitionSeats = clamp((st.parliament.coalitionSeats || 260) + 10, 50, 450);
       st.parliament.oppositionSeats = 500 - st.parliament.coalitionSeats;
     }
     ```
     โดยไม่ตรวจสอบว่าตระกูลนั้นอยู่ฝ่ายรัฐบาลหรือฝ่ายค้าน และฮาร์ดโค้ดจำนวนที่นั่งรวม `500` แทนที่จะใช้ `st.parliament.totalSeats` ทำให้ทุกรัฐที่มีตระกูลใหญ่ไหลไปสู่เสียงข้างมากเด็ดขาด 450/500 ที่นั่งโดยอัตโนมัติ
  2. ใน `runAnnualKinCycleV250` (`26239` vs `26248`): คอมเมนต์ระบุ `cap 2/yr worldwide, 4 if Hostile/Truce` และบรรทัด `26248` ตรวจ `if (crossStateMarriagesThisYear >= 2 && !isHostileOrTruce) return false;` แต่บรรทัด `26239` ล็อกไว้ที่ `if (crossStateMarriagesThisYear < 1 ...)` และบรรทัด `26216` สั่ง `break` เมื่อ `crossStateMarriagesThisYear >= 1` ทำให้เงื่อนไข `>= 2` เป็น Dead Code ที่ไม่มีทางเข้าถึงได้
- **Domino Impact:**
  - รัฐสภาของประเทศที่มีตระกูลใหญ่จะขาดสมดุลฝ่ายค้านเมื่อเล่นไปหลายสมัยประชุม
  - การสมรสเพื่อยุติความตึงเครียดระหว่างรัฐที่เป็น `Hostile`/`Truce` เกิดได้น้อยกว่าที่ออกแบบไว้ (สูงสุด 1 แทนที่จะเป็น 4/ปี)
- **Recommended Fix:**
  - ใน `holdParliamentSession`: ให้เพิ่มคะแนนเฉพาะกลุ่ม/พรรคที่สมาชิกตระกูลสังกัดอยู่จริง และคำนวณ `oppositionSeats = (st.parliament.totalSeats || 500) - coalitionSeats` โดยไม่เพิ่มที่นั่งถาวรทุกสมัยประชุม (ให้เป็นโบนัสตอนเลือกตั้งแทน)
  - ปรับเงื่อนไขบรรทัด `26216` และ `26239` ให้สอดคล้องกับสเปก (`crossStateMarriagesThisYear < 4` โดยจำกัดคู่ปกติไม่เกิน 2 และคู่ `Hostile`/`Truce` ได้ถึง 4)
