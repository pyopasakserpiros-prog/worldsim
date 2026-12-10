# รายงานการตรวจสอบเชิงลึก (Audit Report) — W2-02: การเมืองภายใน, โมเดลเสถียรภาพ 9 ตัวชี้วัด, ระบอบเผด็จการ/ประชาธิปไตย และการรัฐประหาร

- **รหัสผู้ตรวจ (Auditor ID):** W2-02
- **เป้าหมายการตรวจสอบ:** World 2026 v2.7.1 (`world2026_dev/src/engine.js`) — โหมด Read-Only Audit
- **วันที่ตรวจสอบ:** 2026-12-10
- **ขอบเขตหลัก:**
  1. Internal Politics, Factions, Dictatorship Underground & Democracy Dynamics (`src/engine.js:9434-9516`, `8440-8490`)
  2. Political Simulation 2.0: 9-Metric Stability Model, Dictatorship 8 Opposition Forms & Suppression Backfire, Creative Autonomy Political Subsystems, Political Crises, Foreign Political Influence (`src/engine.js:11092-11458`, `12696-12716`)
  3. Military Coups (`triggerMilitaryCoup`), Exile Restoration & Regime Struggles (`src/engine.js:3576-3630`, `3980-3988`, `4388-4452`, `6862-6906`, `7302-7341`, `20480-20609`, `24078-24086`, `29543-29593`, `36109-36155`, `36828-36875`)
- **เกณฑ์การประเมินหลัก (Core Design Lens):**
  - **100% Organic & Natural Emergence:** ห้ามบังคับเกิดรัฐประหาร วิกฤต หรือการเปลี่ยนระบอบแบบสุ่มลอยๆ ทุกความเปลี่ยนแปลงทางการเมืองต้องเกิดจากแรงกดดันจริง
  - **100% Strict Neutrality:** ห้ามมีการฮาร์ดโค้ด `stateId === 'TH'`, `stateId === 'MM'`, `playerStateId`, หรือการยกเว้น/อคติเฉพาะประเทศในระบบเสถียรภาพ กลุ่มอิทธิพล รัฐประหาร หรือการชิงระบอบ

---

## สรุปภาพรวมผลการตรวจสอบ (Executive Summary)

| ระดับความรุนแรง (Severity) | จำนวนข้อพบ (Count) | รหัสข้อพบ (IDs) |
| :--- | :---: | :--- |
| **P0 (Critical — ทำลายความถูกต้อง/Organic Emergence)** | **4** | `W2-02-01`, `W2-02-02`, `W2-02-03`, `W2-02-04` |
| **P1 (High — ระบบหลักพัง/Dead Threshold/Neutrality Bias)** | **5** | `W2-02-05`, `W2-02-06`, `W2-02-07`, `W2-02-08`, `W2-02-09` |
| **P2 (Medium — ฟีเจอร์ไม่ถูกเชื่อม/Incomplete Wiring)** | **4** | `W2-02-10`, `W2-02-11`, `W2-02-12`, `W2-02-13` |
| **P3 (Low — Edge Case / Dead Code / Typo)** | **1** | `W2-02-14` |
| **รวมทั้งหมด (Total)** | **14** | `W2-02-01` – `W2-02-14` |

ทุกข้อพบได้รับการตรวจสอบยืนยันทั้งจากซอร์สโค้ดจริงและการรันทดสอบแบบ Read-Only ด้วย Node.js บน `world2026_dev/src/engine.js` (Seed `202611717`)

---

## รายละเอียดข้อพบทั้งหมด (Detailed Findings)

---

### W2-02-01 — บังคับสุ่มเปลี่ยนระบอบประเทศขนาดเล็ก (`gdpB < 800`) ทุก 12 วัน แม้เสถียรภาพ 80–92% และไม่เปลี่ยนผู้นำรัฐ

- **Severity:** `P0`
- **Category:** Organic Emergence Violation / Regime Struggle Integrity
- **Location:**
  - `src/engine.js:20600-20608` (`runLegislationAndPolicyCycleV230`)
  - `src/engine.js:20835` (`stepDay` — รันทุก 12 วัน `t % 12 === 8`)
  - `src/engine.js:20480-20540` (`triggerRegimeChangeStruggleV230`)
  - `src/engine.js:36831-36874` (`_origTriggerRegimeStruggleV260` wrapper)
- **Evidence & Root Cause:**
  1. ใน `runLegislationAndPolicyCycleV230` (บรรทัด 20601–20608) มีการสุ่มเปลี่ยนระบอบแบบ `rng.chance(0.15)` ทุก 12 วัน (~30 รอบ/ปี ≈ 4.5 ครั้ง/ปี) โดยเงื่อนไขคัดกรองคือ:
     ```js
     const targetSt = rng.pick(liveStates.filter((s) => (s.stability || 70) < 62 || (s.gdpB || 200) < 800));
     ```
     การใช้ตัวเชื่อม `|| (s.gdpB || 200) < 800` ทำให้ประเทศขนาดเล็กที่มีเสถียรภาพสูงมาก (เช่น `NZ` เสถียรภาพ 92%, `FI` 90%, `DK` 89%, `PT` 84%, `MN` 80%, `GR` 79%) ถูกดึงเข้าสู่ลูปเปลี่ยนระบอบโดยไม่มีวิกฤตใดๆ เลย และสุ่มมหาอำนาจ `sp` (`gdpB > 1500`) มาเป็นผู้ชักใยโดยไม่ตรวจว่าเป็นศัตรูหรือพันธมิตรใกล้ชิด
  2. **ผลยืนยันจากการรันจำลองจริง 180 ticks (Seed `202611717`):** เกิดการเปลี่ยนระบอบถึง 4 ครั้ง โดย **`MN` (มองโกเลีย, stability 80% → 80.6%)** และ **`GR` (กรีซ, stability 79% → 79.6%)** ถูกบังคับเปลี่ยนจาก `Democracy` เป็น `Oligarchy` ทั้งที่บ้านเมืองสงบสุขเต็มร้อย
  3. ภายใน `triggerRegimeChangeStruggleV230` + wrapper v2.6.0:
     - เปลี่ยน `st.regimeCategory`, `st.governmentType`, และตั้ง `insurgentParty` เป็น `RULING` พร้อมแบน `oldRuling` แต่ **ไม่เคยเปลี่ยน `st.positions.HEAD_OF_STATE` หรือ `st.positions.PRIME_MINISTER`** ทำให้ผู้นำพรรคเก่าที่เพิ่งถูกแบนยังนั่งเป็นประมุข/นายกฯ ต่อไป
     - หากเปลี่ยนจาก `Democracy` → `Military_Junta` (บรรทัด 20491) ไม่มีการตรวจว่ารัฐมีกองทัพหรือไม่ และไม่ตั้งนายพลเป็นผู้นำ
     - หากเปลี่ยนจาก `Military_Junta` → `Democracy` (บรรทัด 20493) ไม่เคลียร์ `st.politicalExile` และไม่ปลดแบนพรรคประชาธิปไตยอื่นๆ ที่ถูกแบนไว้
     - บรรทัด 20510 ให้โบนัส `st.gdpB = rnd1(st.gdpB * 1.012)` ฟรีทุกครั้งที่พลิกเป็น `Oligarchy` ทำให้เกิดการปั๊ม GDP หากระบอบสลับไปมา
- **Domino Impact:**
  - ทำลายหลัก **100% Organic Emergence** อย่างรุนแรง โลกจะเห็นประเทศประชาธิปไตยเสถียรภาพ 80–90% พลิกเป็นคณาธิปไตยหรือเผด็จการทหารแบบไม่มีปี่มีขลุ่ยปีละหลายครั้ง
  - เกิดความขัดแย้งทางข้อมูล (State Desync) ระหว่างพรรครัฐบาล (`insurgentParty`) กับตัวบุคคลที่ครองตำแหน่ง `HEAD_OF_STATE`/`PRIME_MINISTER`
- **Recommended Fix:**
  1. ลบเงื่อนไข `|| (s.gdpB || 200) < 800` ออกเด็ดขาด เปลี่ยนเป็นเงื่อนไขวิกฤตจริงหลายปัจจัย เช่น `(s.stability < 45 && (s.legitimacy < 48 || s.politicalPressures?.publicUnrest > 60))` พร้อม per-state cooldown (เช่น ≥ 360 ticks)
  2. คัดเลือก `sponsorId` เฉพาะมหาอำนาจที่เป็นคู่แข่ง (`rel.score < 45` หรือมีอุดมการณ์ตรงข้าม) และมีงบประมาณ/เครือข่ายสายลับจริง ไม่สุ่มจากพันธมิตร
  3. ใน `triggerRegimeChangeStruggleV230` เมื่อเปลี่ยนระบอบและเปลี่ยนพรรครัฐบาล ให้เปลี่ยนตัว `HEAD_OF_STATE`/`PRIME_MINISTER` ให้สอดคล้องกับหัวหน้า `insurgentParty` (หรือนายพลกรณี `Military_Junta`), เคลียร์ `politicalExile` และปลดแบนพรรคเมื่อกลับสู่ `Democracy`, และนำโบนัส `gdpB * 1.012` ออก

---

### W2-02-02 — Sign Inversion ใน `triggerMilitaryCoup`: รัฐประหารกลับ "เพิ่ม" เสถียรภาพและคะแนนนิยมให้รัฐวิกฤต (+20 ถึง +25%)

- **Severity:** `P0`
- **Category:** Stability/Approval Sign Inversion / Clamp Bug
- **Location:**
  - `src/engine.js:3611-3612` (`triggerMilitaryCoup` — กรณีสำเร็จ)
  - `src/engine.js:3625` (`triggerMilitaryCoup` — กรณีล้มเหลว)
- **Evidence & Root Cause:**
  ```js
  // บรรทัด 3611-3612 (Coup Success)
  st.stability = Math.max(45, st.stability - 12);
  st.approval = Math.max(42, st.approval - 8);
  ...
  // บรรทัด 3625 (Coup Failed)
  st.stability = Math.max(40, st.stability - 6);
  ```
  เนื่องจากเงื่อนไขการเกิดรัฐประหารจริงใน `runCoupWatch` (บรรทัด 7334) และ `_origCoupV160` (บรรทัด 7308) ต้องการให้รัฐอยู่ในภาวะวิกฤต (`st.stability < 25` หรือ `st.approval < 28`) การใช้ floor ที่สูงถึง `45`, `42`, และ `40` ส่งผลกลับด้านทันที:
  - **ผลยืนยันจากการรันทดสอบจริงบน `GB` (`stability = 20, approval = 20`):** หลังเรียก `triggerMilitaryCoup(w2, gen)` สำเร็จ ค่า `st.stability` **พุ่งจาก 20 ขึ้นเป็น 45 (+25)** และ `st.approval` **พุ่งจาก 20 ขึ้นเป็น 42 (+22)**! แม้รัฐประหารล้มเหลว ค่า `stability` ก็ยังพุ่งจาก 20 เป็น 40 (+20)
- **Domino Impact:**
  - รัฐที่กำลังจะล่มสลายจากวิกฤต (stability 15–24%) กลับถูก "ฮีล" ให้เสถียรภาพพุ่งเป็น 45% ทันทีที่เกิดรัฐประหาร ทำให้ระบบ `restorePoliticalExile` (ซึ่งต้องรอให้ `st.stability < 15` ที่บรรทัด 6858) แทบไม่มีวันทำงาน และทำลายเหตุผลเชิงตรรกะของวิกฤตการเมือง
- **Recommended Fix:**
  - เปลี่ยน floor จาก `45`/`42`/`40` เป็น `clamp(rnd1(st.stability - 12), 5, 99)` และ `clamp(rnd1(st.approval - 8), 5, 99)` (หรือ floor ที่ `5–10` เท่านั้น) พร้อมลด `st.legitimacy` ลงอย่างมีนัยสำคัญ (เช่น `-18` ถึง `-25`) เมื่อเกิดรัฐประหาร

---

### W2-02-03 — `triggerMilitaryCoup` ขาด Guard พื้นฐาน: รัฐพลัดถิ่น/ไร้กองทัพ/นายพลเกษียณก่อรัฐประหารได้ และรัฐทหารก่อรัฐประหารซ้อนตัวเอง

- **Severity:** `P0`
- **Category:** Military Coup Validation / Runaway Junta-on-Junta Spiral
- **Location:**
  - `src/engine.js:3576-3586` (`triggerMilitaryCoup` base)
  - `src/engine.js:7303-7310` (`_origCoupV160` wrapper)
  - `src/engine.js:7331-7341` (`runCoupWatch`)
  - `src/engine.js:9468-9495` (`runInternalPoliticsAndFactionsCycle`)
- **Evidence & Root Cause:**
  1. **ไม่ตรวจ `st.isExiled`:** `triggerMilitaryCoup` ไม่เคยเช็ก `if (st.isExiled)` ทำให้รัฐที่เสียดินแดนทั้งหมดและลี้ภัยไปแล้วสามารถเกิดรัฐประหารรถถังยึดทำเนียบได้
  2. **ไม่ตรวจว่ามีกองทัพ/กำลังพลจริง:** ไม่เช็กว่ามีค่ายทหาร (`world.camps`) หรือหน่วยรบ (`world.militaryUnits` / `troops > 0`) ของรัฐนั้นอยู่จริงหรือไม่ รัฐที่ไร้กองทัพยังสามารถมีข้อความ "เคลื่อนกำลังรถถังและหน่วยรบเข้ายึดศูนย์บัญชาการ"
  3. **ไม่ตรวจ `generalNpc.retired` และ `generalNpc.track`:** บรรทัด 3577 ตรวจแค่ `if (!generalNpc || !generalNpc.alive)` ไม่ตรวจ `generalNpc.retired` และไม่ตรวจว่าเป็นทหารจริง
  4. **ไม่ป้องกัน Junta-on-Junta Coup Loop:** ทั้ง `triggerMilitaryCoup`, `runCoupWatch`, และ `runInternalPoliticsAndFactionsCycle` (บรรทัด 9444, 9468) ไม่ห้ามรัฐที่เป็น `Military_Junta` อยู่แล้วไม่ให้ถูกประเมินรัฐประหารซ้ำ ซ้ำร้าย `runInternalPoliticsAndFactionsCycle` บรรทัด 9468 ทำงานเฉพาะ `isAuth` ซึ่งรวม `'Military_Junta'` ที่มี `militaryInfluence = 88` สูงสุดในเกม ทำให้คณะทหารมีคะแนน `coupScore` สูงที่สุดและก่อรัฐประหารซ้อนตัวเองซ้ำๆ
  5. **ผลยืนยันจากการรันทดสอบจริง:**
     - `Coup on EXILED NZ by RETIRED general` → `{ ok: true, success: true }`!
     - `Coup on MM (already Military_Junta)` → `{ ok: true, success: true }`!
- **Domino Impact:**
  - เกิดเหตุการณ์ผิดตรรกะโลก (รัฐพลัดถิ่นที่ไม่มีเมือง/ทหารเกิดรัฐประหาร, นายพลเกษียณนำรถถังยึดอำนาจ)
  - รัฐทหาร (`Military_Junta`) เข้าสู่ลูปการยึดอำนาจซ้อนกันเอง (Runaway Coup Spiral) ทำให้ผู้นำทหารเกษียณทิ้งเรื่อยๆ และสแปมพงศาวดาร
- **Recommended Fix:**
  1. เพิ่ม Guard ที่ต้นฟังก์ชัน `triggerMilitaryCoup`:
     - `if (!generalNpc || !generalNpc.alive || generalNpc.retired) return { ok: false, ... };`
     - `if (!st || st.isExiled || stateCities(world, st.id).length === 0) return { ok: false, ... };`
     - ตรวจว่ามีกำลังทหารจริง (`stateMilitaryTroops > 0` หรือมี `camps`/`militaryUnits` ที่ยังไม่ถูกทำลาย)
     - ป้องกันหรือเพิ่มเงื่อนไขเข้มงวดมาก + cooldown (`st._lastCoupTick`, เช่น ≥ 360 ticks) สำหรับรัฐที่เป็น `Military_Junta` อยู่แล้ว (หากต้องการให้มี Palace Coup ในหมู่ทหาร ต้องแยกประเภทเหตุการณ์ไม่ให้ตั้งรัฐบาลพลัดถิ่นซ้ำและไม่ให้เกิดถี่)

---

### W2-02-04 — รัฐประหารทิ้ง `PRIME_MINISTER` เดิมไว้ในตำแหน่ง + ควบตำแหน่งซ้อน + ข้อมูลระบอบ Desync และ `restorePoliticalExile` ไม่คืนระบอบประชาธิปไตย

- **Severity:** `P0`
- **Category:** Regime State Corruption / Position & Party Desync
- **Location:**
  - `src/engine.js:3603-3610` (`triggerMilitaryCoup`)
  - `src/engine.js:6882-6906` (`restorePoliticalExile`)
  - `src/engine.js:2583-2597` (`promoteNPC`)
  - `src/engine.js:36111-36154` (`_origTriggerMilitaryCoupV260`)
- **Evidence & Root Cause:**
  1. **ทิ้งนายกรัฐมนตรีเดิมไว้ครบถ้วน:** `triggerMilitaryCoup` (บรรทัด 3603–3608) ปลดเฉพาะ `st.positions.HEAD_OF_STATE` แต่ **ไม่แตะ `st.positions.PRIME_MINISTER`** เลย ในรัฐระบบรัฐสภา/ราชาธิปไตยใต้รัฐธรรมนูญ (เช่น `GB`, `TH`, `JP`, `MY`, `DE`) นายกรัฐมนตรีเดิมยังคงดำรงตำแหน่งอยู่หลังรัฐประหาร
  2. **นายพลผู้ยึดอำนาจถือ 2 ตำแหน่งพร้อมกัน:** `promoteNPC(world, generalNpc, 'HEAD_OF_STATE')` (บรรทัด 2583) เปลี่ยนแค่ `npc.positionId` แต่ไม่ได้เรียก `unassignNPCFromPosts` ก่อน ส่งผลให้ `st.positions.SUPREME_COMMANDER` (หรือ `ARMY_CHIEF`/`DEFENSE_MINISTER`) ยังชี้ไปที่ `generalNpc.id` ซ้ำกับ `st.positions.HEAD_OF_STATE` (ยืนยันแล้วบน `GB`: `newHead === 'NPC_1189'` และ `supCmdAfter === 'NPC_1189'`, ขณะที่ `pmAfter` ยังเป็น `'NPC_2331'` คนเดิม)
  3. **Desync ข้ามแพตช์:** `_origTriggerMilitaryCoupV260` (บรรทัด 36116) ตั้ง `st.regimeCategory = 'Military_Junta'` และเปลี่ยน `st.partySystemV260` แต่ **ไม่เคยอัปเดต `st.legislationV230.regimePowerStructure`** (ยืนยันบน `GB`: `regimeAfter = 'Military_Junta'` แต่ `legRegimeAfter = 'Constitutional_Monarchy'`) และไม่ตั้ง `st.underground.active = true`
  4. **`restorePoliticalExile` คืนระบอบไม่สมบูรณ์ (ติด `Military_Junta` ถาวร):** ใน `restorePoliticalExile` (บรรทัด 6882–6906) เมื่อรัฐบาลทหารล่มและอดีตผู้นำกลับประเทศ ระบบคืนแค่ `st.governmentType` (บรรทัด 6897) แต่ **ไม่เคยคืน `st.regimeCategory`** (ยังคงเป็น `'Military_Junta'`), **ไม่คืน `st.legislationV230.regimePowerStructure`**, **ไม่คืน `st.partySystemV260`** (ยังคงเป็น `electoralSystem: 'APPOINTED'`, `executiveType: 'JUNTA_COUNCIL'`, `electionIntegrity: 10`), และ **ไม่ปลดแบนพรรคการเมืองที่ถูกแบนตอนรัฐประหาร**!
- **Domino Impact:**
  - หลังรัฐประหาร ระบบรัฐสภา/กฎหมาย v2.3.0 ยังคำนวณเสมือนเป็นประชาธิปไตย/ราชาธิปไตย และนายกฯ เก่ายังทำงานตามปกติ
  - หลังการปฏิวัติซ้อนคืนประชาธิปไตย (`restorePoliticalExile`) ประเทศจะติดบั๊กระบบกึ่งซอมบี้: ชื่อระบอบเป็น Republic แต่ `regimeCategory` ยังเป็น `Military_Junta` มีพรรคทหารคุม 500 ที่นั่งและพรรคประชาธิปไตยถูกแบนทั้งหมดตลอดไป
- **Recommended Fix:**
  1. ใน `triggerMilitaryCoup`: เรียก `unassignNPCFromPosts(world, generalNpc)` ก่อน `promoteNPC`, ปลด/พักงาน `st.positions.PRIME_MINISTER` (ในรัฐระบบรัฐสภา/ราชาธิปไตย ควรยึดอำนาจจากฝ่ายบริหารคือ `PRIME_MINISTER` ไม่ใช่ปลดกษัตริย์ในระบอบ `Constitutional_Monarchy` ยกเว้นเป็นปฏิวัติล้มล้างราชวงศ์), ซิงก์ `st.legislationV230.regimePowerStructure = 'Military_Junta'`, และตั้ง `st.underground.active = true`
  2. ใน `restorePoliticalExile`: บันทึก `preCoupRegimeCategory` ตั้งแต่ตอนรัฐประหาร และเมื่อคืนอำนาจให้คืน `st.regimeCategory`, `st.legislationV230.regimePowerStructure`, รีเซ็ต `st.partySystemV260` ด้วย `computeDefaultPartySystemForStateV260(world, st)`, ยุบ/ลดสถานะ `juntaParty`, ปลดแบนพรรคเดิม (`unbanPartyV260`), ตั้ง `st.underground.active = false`, และเรียก `syncLegacyPoliticsV260(world, st.id)`

---

### W2-02-05 — โมเดลเสถียรภาพ 9 ตัวชี้วัด (Political Simulation 2.0): `bureaucraticCompliance` และ `eliteSupport` แช่แข็งตลอดเกม ทำให้ `constitutional_crisis` เป็น Dead Code 100%

- **Severity:** `P1`
- **Category:** Dead/Frozen Stability Metrics & Unreachable Crisis
- **Location:**
  - `src/engine.js:11180-11190` (`ensurePoliticalSimulationV200`)
  - `src/engine.js:11306-11310` (`evaluatePoliticalCrisesV200` — `constitutional_crisis`)
  - `src/engine.js:12697-12710` (`stepDay` — 25-day sync)
- **Evidence & Root Cause:**
  โมเดล 9 ตัวชี้วัดในบรรทัด 11181–11189 ประกอบด้วย: `governmentStability`, `coalitionStability`, `militaryLoyalty`, `bureaucraticCompliance`, `publicApproval`, `oppositionPressure`, `eliteSupport`, `economicPressure`, `legitimacy`
  แต่ในลูปอัปเดตราย 25 วันของ `stepDay` (บรรทัด 12702–12709) ซิงก์เพียง **6 ตัว** โดยละเลยอีก **3 ตัวสำคัญ** (`bureaucraticCompliance`, `eliteSupport`, `legitimacy`):
  - **`bureaucraticCompliance`**: คำนวณครั้งเดียวตอนสร้างโลก `clamp(Math.round(st.stability * 0.6 + 32 - (st.adminBurden || 8) * 0.4), 25, 98)` แม้แต่ประเทศที่มีเสถียรภาพต่ำสุดในโลก (`MM`, stability 52) ก็เริ่มที่ `60` และ **ไม่เคยถูกลดหรืออัปเดตอีกเลยในโค้ดทั้ง 41,565 บรรทัด** (ยืนยันจากการรัน 180 ticks: `bureaucraticCompliance changed count = 0` จาก 60 รัฐ) ส่งผลให้เงื่อนไข `if (st.bureaucraticCompliance < 45 && st.legitimacy < 48)` (บรรทัด 11306) สำหรับ `constitutional_crisis` เป็น **Dead Code 100%**
  - **`eliteSupport`**: ถูกแช่แข็งอยู่ที่ค่าวันแรก ในขณะที่ `st.politicalPressures.eliteSupport` ถูกอัปเดตทุก 30 วัน (บรรทัด 9455) แต่ไม่เคยซิงก์กลับมาที่ `st.eliteSupport`
  - **`governmentStability`**: ถูกคัดลอกมาจาก `st.stability` (บรรทัด 12702) แต่ไม่เคยถูกอ่านโดยฟังก์ชันใดๆ ใน `engine.js`
  - **`legitimacy`**: ไม่เคยซิงก์ตามการเปลี่ยนแปลงของ `stability`, `approval`, การเลือกตั้ง, หรือการรัฐประหาร (เปลี่ยนเฉพาะเมื่อเรียก `executeAuthoritarianAction` หรือเกิด `corruption_scandal`)
- **Domino Impact:**
  - โมเดลเสถียรภาพ 9 ตัวชี้วัดกว่าครึ่งเป็นตัวเลขหลอก (Stale/Cosmetic) ที่ไม่สะท้อนสถานการณ์จริงของโลกและไม่เชื่อมกลับไปที่วิกฤตหรือรัฐประหาร
- **Recommended Fix:**
  - อัปเดต `st.bureaucraticCompliance`, `st.eliteSupport`, และ `st.legitimacy` แบบค่อยเป็นค่อยไป (EMA/drift) ในลูป 25 วันของ `stepDay` (บรรทัด 12701–12709) โดยผูกกับ `st.stability`, `st.adminBurden`, `pp.corruptionPressure`, `pp.eliteSupport`, `st.approval`, และผลจากรัฐประหาร/การเลือกตั้ง เพื่อให้ `constitutional_crisis` เกิดขึ้นได้จริงตามแรงกดดัน

---

### W2-02-06 — สูตร `st.militaryLoyalty` ใน `stepDay` เขียนทับผลแทรกซึมทุก 25 วัน และมีขอบเขตต่ำสุดในยามสงบ = 57 ทำให้ `military_intervention` (`< 52`) เกิดไม่ได้

- **Severity:** `P1`
- **Category:** Unreachable Crisis Threshold / Metric Overwrite
- **Location:**
  - `src/engine.js:12707` (`stepDay` — 25-day sync)
  - `src/engine.js:11279-11283` (`evaluatePoliticalCrisesV200` — `military_intervention`)
  - `src/engine.js:11985` (`executeCovertIntelOp` — `military_contacts`)
- **Evidence & Root Cause:**
  1. บรรทัด 12707 คำนวณ `st.militaryLoyalty` ใหม่ทั้งหมดทุก 25 วัน:
     ```js
     st.militaryLoyalty = clamp(Math.round(100 - (pp.militaryInfluence || 35) * 0.45 - (st.warExhaustion || 0) * 0.25), 18, 98);
     ```
  2. **พิสูจน์ทางคณิตศาสตร์ว่า `military_intervention` เกิดไม่ได้ในยามสงบ:**
     - `pp.militaryInfluence` ถูก clamp สูงสุดที่ `96` (บรรทัด 9454)
     - ในยามสงบ (`st.warExhaustion = 0`): `100 - 96 * 0.45 = 56.8` → `Math.round(56.8) = 57`
     - เงื่อนไขวิกฤตที่บรรทัด 11279 คือ `if (st.militaryLoyalty < 52 && ...)` — **57 ไม่มีทางน้อยกว่า 52!** แม้รัฐจะมี `militaryInfluence` สูงถึง 60 (เกินเกณฑ์ `> 58`) จะต้องมี `warExhaustion > 84` พร้อมกันจึงจะกด `militaryLoyalty` ต่ำกว่า 52 ได้
  3. **ลบล้างผล Covert Ops:** ปฏิบัติการข่าวกรองลับ `executeCovertIntelOp` (บรรทัด 11985) ลด `target.militaryLoyalty -= 5` เพื่อบ่อนทำลายความภักดีของกองทัพศัตรู แต่ทุก 25 วันบรรทัด 12707 จะคำนวณทับค่าเดิมทิ้งทั้งหมดทันที
  4. **ไม่เชื่อมสู่รัฐประหาร:** `st.militaryLoyalty` ไม่เคยถูกนำไปใช้ในสูตร `coupScore` (บรรทัด 9478), `runCoupWatch` (บรรทัด 7334), หรือ `triggerMilitaryCoup` (บรรทัด 3588) เลย
- **Domino Impact:**
  - วิกฤต `military_intervention` แทบไม่เคยเกิดขึ้นในเกมจริง และปฏิบัติการสายลับบ่อนทำลายกองทัพ (`military_contacts`) เสียเงินเปล่าทุก 25 วัน
- **Recommended Fix:**
  1. เปลี่ยนสูตรบรรทัด 12707 ให้เป็นเป้าหมาย (target) ที่ค่อยๆ เคลื่อนเข้าหา (เช่น `0.75 * current + 0.25 * target`) และรวมปัจจัย `Military` faction satisfaction, `budgetAllocation.military`, `st.stability`, `pp.economicPressure` แทนที่จะใช้แค่ `militaryInfluence` (ซึ่งในรัฐทหารกลับมีค่าสูงจนทำให้ความภักดีต่ำกว่าปกติ)
  2. นำ `st.militaryLoyalty` ไปเป็นตัวแปรสำคัญใน `coupScore` และ `loyalistPower` ของ `triggerMilitaryCoup`

---

### W2-02-07 — `st.economicPressure` ไม่มี Clamp (ทะลุ 100% ได้) และ `coalitionStability` ถูกเขียนทับลบล้างระบบพรรค v2.6.0 ทุก 30 วัน

- **Severity:** `P1`
- **Category:** Unclamped Overflow / Cross-Patch State Overwrite
- **Location:**
  - `src/engine.js:12705` (`stepDay` — `st.economicPressure` ไม่มี `clamp`)
  - `src/engine.js:9501` (`runInternalPoliticsAndFactionsCycle` — เขียนทับ `ds.coalitionStability`)
  - `src/engine.js:11018, 11289, 12708` (`evaluateNPCDecision20`, `evaluatePoliticalCrisesV200`, `stepDay`)
- **Evidence & Root Cause:**
  1. **Unclamped Overflow (`st.economicPressure`):** บรรทัด 12705 เขียนว่า:
     ```js
     st.economicPressure = rnd1((st.economicPressure || 22) * 0.6 + (pp.economicPressure || 22) * 0.4 + (st.warExhaustion || 0) * 0.25);
     ```
     ไม่มี `clamp(..., 5, 99)` ครอบ! เมื่อรัฐมี `pp.economicPressure = 90` และ `warExhaustion = 80` จุดสมดุลจะพุ่งไปที่ `90 + (20 / 0.4) = 140%` เกินสเกล 0–100%
  2. **`coalitionStability` ถูกเขียนทับซ้ำซ้อน:**
     - ระบบพรรค v2.6.0 (`formCoalitionV260` บรรทัด 33312, `stepCoalitionStabilityV260` บรรทัด 33770) คำนวณ `st.democracyState.coalitionStability` อย่างละเอียดจากความเข้ากันได้ของอุดมการณ์พรรคร่วม
     - แต่ทุก 30 วัน บรรทัด 9501 ใน `runInternalPoliticsAndFactionsCycle` จะ **เขียนทับ `ds.coalitionStability` ทิ้งทั้งหมด** ด้วยสูตรเก่า `(st.stability * 0.55) + (st.approval * 0.45) - pp.ideologicalPolarization * 0.15`
     - นอกจากนี้ ใน `evaluatePoliticalCrisesV200` (บรรทัด 11289) รีเซ็ตแค่ `st.coalitionStability = 58` (ไม่ได้อัปเดต `st.democracyState.coalitionStability`) ทำให้ 25 วันต่อมาบรรทัด 12708 เขียนทับกลับไปเป็นค่าต่ำเดิมทันที และใน `evaluateNPCDecision20` (บรรทัด 11018) เพิ่ม `+4` ให้ `st.coalitionStability` ซึ่งก็ถูกเขียนทับทิ้งทุก 25 วันเช่นกัน
- **Domino Impact:**
  - ค่า `economicPressure` ใน UI และพงศาวดารสามารถแสดงผลเกิน `100%` ได้ในช่วงสงครามใหญ่
  - ความพยายามของระบบพรรค v2.6.0 และ AI NPC ในการบริหารเสถียรภาพรัฐบาลผสมถูกทำลายทิ้งทุก 25–30 วัน
- **Recommended Fix:**
  1. ครอบ `clamp(..., 5, 99)` ให้ทั้ง `st.economicPressure` (บรรทัด 12705) และ `st.oppositionPressure` (บรรทัด 12706)
  2. ทำให้ `st.democracyState.coalitionStability` (หรือ `st.partySystemV260.coalition.stability`) เป็น Single Source of Truth เดียว หยุดการเขียนทับแบบแข็ง (hard overwrite) ที่บรรทัด 9501 โดยเปลี่ยนเป็นปรับ delta เล็กน้อยหรือซิงก์จากระบบพรรค v2.6.0 เมื่อมีอยู่

---

### W2-02-08 — ละเมิดหลัก Strict Neutrality: ฮาร์ดโค้ด `st.id === 'TH'`, `st.id === 'MM'`, และ `playerStateId = 'TH'` ในระบบการเมืองภายใน

- **Severity:** `P1`
- **Category:** Strict Neutrality Violation
- **Location:**
  - `src/engine.js:8460` — `businessInfluence: ['US', 'KR', 'JP', 'SG', 'AE', 'DE', 'TH'].includes(st.id) ? 74 : 58`
  - `src/engine.js:8463` — `regionalDissatisfaction: st.id === 'MM' ? 72 : 18`
  - `src/engine.js:8475-8476` — `dissidentNetwork: isAuth ? (st.id === 'MM' ? 68 : 22) : 8`, `militaryPlotLevel: isAuth ? (st.id === 'MM' ? 45 : 14) : 5`
  - `src/engine.js:11120` — `influence: st.id === 'MM' ? 24 : 11` (Underground Resistance faction)
  - `src/engine.js:11199` — `regionalResistance: st.id === 'MM' ? 75 : (isAuth ? 25 : 12)`
  - `src/engine.js:20659` — `const sampleStates = ['US', 'CN', 'TH', 'RU', 'DE', 'JP', 'IN', 'BR']` (Day-1 initial legislation seeding)
  - `src/engine.js:6112, 7825, 23236, 23801, 24321, 24350, 28061, 28610, 29164, 35507` — `world.playerStateId = 'TH'` และการเช็ก `world.aiSandbox === false && st.id === world.playerStateId`
- **Evidence & Root Cause:**
  1. **อคติเฉพาะประเทศ `'TH'`:** ไทยได้รับ `businessInfluence = 74` เทียบเท่ามหาอำนาจเศรษฐกิจ (`US, DE, JP, KR, SG, AE`) ในขณะที่ประเทศขนาดเศรษฐกิจใกล้เคียงกัน (เช่น `MY`, `ID`, `PH`, `VN`, `PL`) ได้เพียง `58` และไทยถูกฮาร์ดโค้ดให้เป็น 1 ใน 4 ประเทศที่เสนอร่างกฎหมายทันทีในวันแรก (`sampleStates` บรรทัด 20659)
  2. **อคติเฉพาะประเทศ `'MM'`:** แทนที่จะคำนวณค่าความไม่พอใจภูมิภาค/เครือข่ายใต้ดิน/การสมคบคิดทหารจากตัวแปรจริง (`st.stability`, `st.approval`, `st.regimeCategory`) กลับฮาร์ดโค้ด `st.id === 'MM'` ถึง 5 จุด ทำให้เมียนมาถูกสาปให้มีแรงต้านสูงสุดแบบตายตัว ขณะที่รัฐทหารหรือรัฐเผด็จการอื่นที่มีเสถียรภาพต่ำเท่ากันไม่ได้รับผลแบบเดียวกัน
  3. **Fallback `playerStateId = 'TH'`:** แม้ v2.7.1 ตั้ง `world.autonomousSandbox = true` แต่ `world.playerStateId` ยังถูกกำหนดเริ่มต้นเป็น `'TH'` (บรรทัด 6112) และยังมีเงื่อนไขยกเว้น AI ที่ผูกกับ `aiSandbox === false && st.id === world.playerStateId` กระจายอยู่ถึง 9 จุดในระบบการเมือง/พรรค/เรื่องอื้อฉาว/ประชามติ
- **Domino Impact:**
  - ขัดกับหลัก **100% Strict Neutrality** (ไม่มีประเทศตัวเอก ไม่มีประเทศที่ถูกตั้งเงื่อนไขพิเศษแบบฮาร์ดโค้ด)
- **Recommended Fix:**
  1. คำนวณ `businessInfluence` จากสูตรที่เป็นกลางตาม `gdpB` / `educationIndex` / `taxRate` แทนรายการประเทศฮาร์ดโค้ด
  2. คำนวณ `regionalDissatisfaction`, `dissidentNetwork`, `militaryPlotLevel`, `regionalResistance`, และ `UNDERGROUND_RESISTANCE.influence` จากสูตรที่เป็นกลางโดยใช้ `st.stability`, `st.approval`, `st.regimeCategory` แทน `st.id === 'MM'`
  3. เลือกประเทศเริ่มร่างกฎหมายวันแรกที่บรรทัด 20659 ด้วย `rng` จากรายการรัฐทั้งหมดอย่างเป็นกลาง
  4. ตั้งค่าเริ่มต้น `world.playerStateId = null` และลบการยกเว้น `st.id === world.playerStateId` ในโหมด Pure Observer Sandbox

---

### W2-02-09 — ความขัดแย้งระหว่าง 4 เส้นทางรัฐประหาร: ประชาธิปไตยไม่ถูกประเมินด้วย Multi-Factor `coupScore`, `runCoupWatch` ข้าม Grace Period, Guard `_inTick160` หลุด, และ Regex `/Junta/i` พลาด `'Military Council'`

- **Severity:** `P1`
- **Category:** Dictatorship vs Democracy Asymmetry / Coup Logic Contradiction
- **Location:**
  - `src/engine.js:9468-9495` (`runInternalPoliticsAndFactionsCycle` — เส้นทางที่ 1: Multi-Factor `coupScore`)
  - `src/engine.js:7331-7341` (`runCoupWatch` — เส้นทางที่ 2)
  - `src/engine.js:3980-3982` (`stepDay` NPC Psychology — เส้นทางที่ 3)
  - `src/engine.js:24078-24085` (Assassination aftermath — เส้นทางที่ 4)
  - `src/engine.js:7307-7325` (`_origCoupV160` wrapper)
- **Evidence & Root Cause:**
  1. **Asymmetry ใน Section 61 `coupScore`:** บรรทัด 9468 ครอบการคำนวณ Multi-Factor `coupScore` ไว้ใน `if (isAuth && st.underground)` ส่งผลให้ **รัฐประชาธิปไตยและราชาธิปไตยใต้รัฐธรรมนูญไม่เคยผ่านการประเมิน `coupScore` เลย** ทั้งที่ในความเป็นจริงรัฐประหารมักเกิดกับรัฐบาลพลเรือนที่มี `militaryInfluence` สูงและเสถียรภาพต่ำ
  2. **`runCoupWatch` ข้าม `GRACE_TICKS_REBELLION`:** ในขณะที่บรรทัด 9487 บังคับ `world.tick >= GRACE_TICKS_REBELLION` (1,500 ticks) แต่ `runCoupWatch` (บรรทัด 7331, รันทุก 30 วันตั้งแต่ tick 20) **ไม่มีการตรวจ `GRACE_TICKS_REBELLION`** ทำให้เกิดรัฐประหารได้ตั้งแต่เดือนแรกหากเสถียรภาพตก
  3. **`world._inTick160` Guard ไม่ครอบคลุม:** บรรทัด 7307 ตรวจวิกฤตเฉพาะเมื่อ `world._inTick160` เป็น `true` แต่ `world._inTick160` จะถูกปิดเป็น `false` ทันทีหลัง `_origStepDayV160` (บรรทัด 7795) ดังนั้นเมื่อ `runCoupWatch` (7818), `runInternalPoliticsAndFactionsCycle` (10161), หรือการลอบสังหาร (24083) เรียก `triggerMilitaryCoup`, guard บรรทัด 7307 จะไม่ทำงานเลย
  4. **Regex `/Junta/i` พลาด `'Military Council'`:** บรรทัด 7313 เช็ก `const wasJunta = /Junta/i.test(st.governmentType || '');` แต่เมียนมา (`MM`) เริ่มเกมด้วย `governmentType: 'Military Council'` (บรรทัด 3069) และ `regimeCategory: 'Military_Junta'` ทำให้ `wasJunta` เป็น `false`! ยืนยันจากการรันทดสอบจริง: เมื่อ `MM` เกิดรัฐประหาร ระบบสร้าง "รัฐบาลพลัดถิ่นเพื่อกอบกู้ประชาธิปไตย" ให้หัวหน้าคณะทหารเดิมโดยบันทึก `preCoupGovernmentType: 'Military Council'`!
- **Domino Impact:**
  - ตรรกะรัฐประหารขาดเอกภาพ คาดเดาไม่ได้ และสร้างเนื้อเรื่องขัดแย้ง (นายพลคณะรัฐประหารหนีไปตั้งรัฐบาลพลัดถิ่นเพื่อทวงคืนระบอบ `Military Council`)
- **Recommended Fix:**
  1. รวมระบบประเมินรัฐประหารให้ใช้ Multi-Factor `coupScore` เดียวกันกับทุกระบอบ (ปรับน้ำหนักตาม `isAuth` vs ประชาธิปไตยอย่างสมมาตร) และบังคับ `GRACE_TICKS_REBELLION` + per-state cooldown จากศูนย์กลางใน `triggerMilitaryCoup`
  2. เปลี่ยนการตรวจ `wasJunta` บรรทัด 7313 เป็น `st.regimeCategory === 'Military_Junta' || /Junta|Military Council/i.test(st.governmentType || '')`

---

### W2-02-10 — ระบบฝ่ายค้าน 8 รูปแบบของเผด็จการ (`authoritarianOpposition`) และ Suppression Backfire ถูกเชื่อมต่อเพียงบางส่วนและไม่เคยบันทึก Chronicle เอง

- **Severity:** `P2`
- **Category:** Dictatorship Mechanics / Dead Wiring
- **Location:**
  - `src/engine.js:11192-11208` (`ensurePoliticalSimulationV200`)
  - `src/engine.js:11224-11267` (`executeAuthoritarianAction`)
  - `src/engine.js:11006-11009` (`evaluateNPCDecision20`)
- **Evidence & Root Cause:**
  1. **6 จาก 8 รูปแบบฝ่ายค้านเป็นข้อมูลตาย:** `exileGroups`, `intellectualOpposition`, `regionalResistance`, `laborResistance` ถูกสร้างครั้งเดียวที่บรรทัด 11195–11200 และไม่เคยถูกอัปเดตหรืออ่านอีกเลยใน `engine.js` ส่วน `militaryConspirators` และ `foreignBackedOpposition` ก็ไม่เคยเชื่อมกลับเข้าสู่ `coupScore` หรือการกบฏ
  2. **Suppression Backfire ไม่เชื่อมผลคว่ำบาตรจริง:** เมื่อปราบปรามหนักเกิน (`suppressionIntensity >= 62`, บรรทัด 11239) ระบบเพิ่ม `ao.foreignCriticism` และ `ao.sanctionsRisk` แต่ไม่มีโค้ดใดใน `engine.js` ที่อ่านค่า `sanctionsRisk` ไปกระตุ้นให้ชาติประชาธิปไตยคว่ำบาตรจริงหรือลด `rel.score`
  3. **การเรียกอัตโนมัติจำกัดและปิดเสียง:** จุดเดียวที่เรียก `executeAuthoritarianAction` อัตโนมัติคือ `evaluateNPCDecision20` (บรรทัด 11009) ซึ่งฮาร์ดโค้ดคำสั่งเดียวคือ `'intimidate'` และส่ง `{ silent: true }` ส่งผลให้คำสั่งอีก 7 แบบ (`arrest`, `censor`, `eliminate_leadership`, `negotiate`, `reform`, `co_opt_opposition`, `monitor`) ไม่เคยถูก AI ใช้เอง และเหตุการณ์ Suppression Backfire ไม่เคยปรากฏใน Chronicle ระหว่างเล่นแบบ Autonomous
- **Domino Impact:**
  - วงจร "เผด็จการปราบปราม → ความกลัวพุ่ง → ความชอบธรรมตก → ใต้ดินโต → ต่างชาติคว่ำบาตร" ไม่เกิดขึ้นจริงในโลกจำลอง
- **Recommended Fix:**
  1. เพิ่มรอบประเมิน Autonomous สำหรับผู้นำระบอบเผด็จการให้เลือก action ตามบุคลิก (`aggression`/`riskTolerance`/`intelligence`) และระดับความตึงเครียด (`arrest`, `censor`, `negotiate`, `reform`, `co_opt_opposition`) โดยไม่ส่ง `{ silent: true }` เมื่อเกิด Backfire
  2. อัปเดตตัวแปรทั้ง 8 รูปแบบใน `authoritarianOpposition` ตามสภาพจริง (เศรษฐกิจ → `laborResistance`, รัฐบาลพลัดถิ่น → `exileGroups`) และเชื่อม `sanctionsRisk > 75` เข้าสู่การประเมินคว่ำบาตรทางการทูต

---

### W2-02-11 — ระบบวิกฤตการเมือง (`evaluatePoliticalCrisesV200`) มีเพียง 6 จาก 12 ประเภท, ประเมินได้แค่ 1 รัฐ/25 วัน และไม่มี Cooldown ป้องกันสแปม

- **Severity:** `P2`
- **Category:** Political Crisis Engine / Throttling & Spam Risk
- **Location:**
  - `src/engine.js:11270-11331` (`evaluatePoliticalCrisesV200`)
  - `src/engine.js:12711-12715` (`stepDay`)
- **Evidence & Root Cause:**
  1. คอมเมนต์ระบุ `(Section 11: 12 Crisis Types)` แต่โค้ดมีเพียง 6 ประเภท (`military_intervention`, `coalition_collapse`, `vote_of_no_confidence`, `mass_protest`, `corruption_scandal`, `constitutional_crisis`) ซึ่ง 2 ประเภทใช้งานไม่ได้จริง (`constitutional_crisis` และ `military_intervention` ในยามสงบ ตามข้อ `W2-02-05` และ `W2-02-06`)
  2. บรรทัด 12711–12714 เลือกประเมินได้ **สูงสุด 1 รัฐต่อโลกทุก 25 วัน** ทำให้ในโลกที่มี 60 ประเทศ รัฐที่วิกฤตพร้อมกันหลายแห่งจะถูกละเลย
  3. ไม่มี `st._lastCrisisTick` cooldown และสาขา `vote_of_no_confidence` (บรรทัด 11290) กับ `mass_protest` (บรรทัด 11295) ไม่ลด/รีเซ็ตตัวกระตุ้น (`oppositionPressure`, `economicPressure`) จึงสามารถเกิดซ้ำที่รัฐเดิมทุกรอบได้
- **Domino Impact:**
  - วิกฤตการเมืองขาดความหลากหลายและอาจเกิดซ้ำซากเฉพาะบางรัฐในขณะที่รัฐวิกฤตอื่นเงียบสนิท
- **Recommended Fix:**
  - เพิ่ม per-state cooldown (เช่น 60–90 ticks) ใน `evaluatePoliticalCrisesV200`, อนุญาตให้ประเมินรัฐที่เข้าเกณฑ์ได้สูงสุด 2–3 รัฐต่อรอบ, และรีเซ็ต/ปรับค่าตัวกระตุ้นหลังเกิด `vote_of_no_confidence` และ `mass_protest`

---

### W2-02-12 — บั๊กวงจรชีวิต Factions (`Bureaucracy`/`Underground` มี `satisfaction = undefined`) และ `st.underground` ไม่ถูกรีเซ็ตเมื่อเปลี่ยนเป็นประชาธิปไตย

- **Severity:** `P2`
- **Category:** Faction & Underground State Consistency
- **Location:**
  - `src/engine.js:11106-11122, 11171-11173` (`ensurePoliticalSimulationV200`)
  - `src/engine.js:9458-9474` (`runInternalPoliticsAndFactionsCycle`)
- **Evidence & Root Cause:**
  1. กลุ่ม `BUREAUCRACY_FACTION` (บรรทัด 11108) และ `UNDERGROUND_RESISTANCE` (บรรทัด 11116) ที่ถูกเพิ่มใน `ensurePoliticalSimulationV200` ไม่ได้กำหนดค่าเริ่มต้น `satisfaction` ทำให้ `f.satisfaction` เป็น `undefined` (ยืนยันจากการรันจริง: `ugFacSat: undefined`, `burFacSat: undefined`) และใน `runInternalPoliticsAndFactionsCycle` (บรรทัด 9459–9464) ก็ไม่มีสาขาอัปเดต `Bureaucracy` หรือ `Underground` ส่งผลให้เงื่อนไข `f.satisfaction < 50` (บรรทัด 11172) เป็น `false` เสมอ (ขบวนการต่อต้านใต้ดินจึงมี `grievances: []`)
  2. `st.underground.dissidentNetwork` ถูกอัปเดตทุก 30 วัน (บรรทัด 9472) แต่ไม่เคยถูกนำไปใช้ในสูตร `coupScore`, วิกฤต, หรือซิงก์เข้า `authoritarianOpposition.undergroundOpposition`
  3. เมื่อรัฐเปลี่ยนจาก `isAuth` เป็น `Democracy` บรรทัด 9468 แค่ข้ามบล็อก `if (isAuth && st.underground)` โดย **ไม่ตั้ง `st.underground.active = false`** ทำให้ธง `active: true` ค้างอยู่ตลอดไป
- **Domino Impact:**
  - ข้อมูลกลุ่มอิทธิพลและสถานะใต้ดินแสดงผลผิดเพี้ยนในหน้าต่าง Dossier/UI และขาดการส่งต่อแรงกดดันจากเครือข่ายผู้เห็นต่าง
- **Recommended Fix:**
  - กำหนดค่าเริ่มต้นและสูตรอัปเดต `satisfaction` ให้ `Bureaucracy` และ `Underground`, เชื่อม `ug.dissidentNetwork` เข้าสู่ `authoritarianOpposition.undergroundOpposition` และวิกฤต/การประท้วง, และตั้ง `st.underground.active = false` เมื่อ `!isAuth`

---

### W2-02-13 — `executeForeignPoliticalInfluence` ไม่ตรวจ `target.isExiled`/คว่ำบาตรซ้ำ และ `st.politicalSubsystems` ทั้ง 5 ฟิลด์เป็น Dead Data 100%

- **Severity:** `P2`
- **Category:** Foreign Influence Edge Cases / Unused Subsystems
- **Location:**
  - `src/engine.js:11211-11220` (`st.politicalSubsystems`)
  - `src/engine.js:11334-11425` (`executeForeignPoliticalInfluence`)
- **Evidence & Root Cause:**
  1. `executeForeignPoliticalInfluence` (บรรทัด 11337) ไม่ตรวจ `sponsor.isExiled || target.isExiled` ทำให้สามารถใช้เงินแทรกแซงการเมืองหรือคว่ำบาตรรัฐที่ลี้ภัยไปแล้วได้
  2. สาขา `sanctions` / `economic_pressure` (บรรทัด 11410–11419) ตรวจ `!target.sanctionedBy.includes(sponsorStateId)` เฉพาะตอน push เข้าอาร์เรย์ แต่ยังหักงบ `costB` และเพิ่ม `target.economicPressure += 8` / `rel.score -= 12` ซ้ำได้ไม่จำกัด แม้จะคว่ำบาตรอยู่แล้ว และไม่อัปเดต `target.authoritarianOpposition.sanctionsRisk`
  3. `st.politicalSubsystems` (`politicalFundingB`, `lobbyingIntensity`, `propagandaLevel`, `mediaInfluence`, `patronageNetwork` บรรทัด 11212–11217) ถูกสร้างขึ้นครั้งเดียวและ **ไม่เคยถูกอ่านหรืออัปเดตในโค้ดส่วนใดของ `engine.js` เลย** (ยกเว้น `activeCrises`)
- **Domino Impact:**
  - ระบบการแทรกแซงจากต่างชาติสามารถเกิดการกระทำซ้ำซ้อนต่อรัฐพลัดถิ่นหรือรัฐที่ถูกคว่ำบาตรอยู่แล้ว และตัวชี้วัด subsystem ทางการเมือง 5 ตัวเป็นตัวเลขหยุดนิ่ง
- **Recommended Fix:**
  - เพิ่ม guard `if (sponsor.isExiled || target.isExiled)` และเช็กการคว่ำบาตรซ้ำใน `executeForeignPoliticalInfluence`
  - เชื่อมฟิลด์ `politicalSubsystems` ให้ทำงานจริง (เช่น `propagandaLevel` ซิงก์กับ `informationOps.mediaControl`, `patronageNetwork` เชื่อมกับ `corruptionPressure` และ `eliteSupport`) หรือลดรูปฟิลด์ที่ไม่ได้ใช้

---

### W2-02-14 — หน้าต่างเลือกตั้งตามวาระพลาดรอบได้ในบางปี, Dead Code/No-Op ในระบบรัฐประหาร และ Typo ภาษาเกาหลีใน `holdParliamentSession`

- **Severity:** `P3`
- **Category:** Scheduling Edge Case / Dead Code / Localization Typo
- **Location:**
  - `src/engine.js:9502` (`runInternalPoliticsAndFactionsCycle` — `world.dayOfYear <= 35`)
  - `src/engine.js:7333` (`runCoupWatch` — `String(st.id).startsWith('ST_') && false`)
  - `src/engine.js:7324` (`_origCoupV160` — `st.politicalExile.leaderName = st.politicalExile.leaderName;`)
  - `src/engine.js:4419` (`holdParliamentSession` — ข้อความ `มติอภิปรายไม่ไว้วางใจ 통과`)
- **Evidence & Root Cause:**
  1. บรรทัด 9502 ตรวจ `if (world.year >= ds.nextElectionYear && world.dayOfYear <= 35)` ภายในลูป `t % 30 === 18` หากปีปฏิทินมี 365 วัน (`365 % 30 = 5`) รอบ tick อาจตกที่ `dayOfYear` > 35 ในบางปี (เช่น ปีที่ข้ามจากวัน 358 ไปวัน 23 → 28 → 33 → 38) ทำให้พลาดหน้าต่าง `<= 35` และเลื่อนการเลือกตั้งไปอีก 1 ปีเต็ม
  2. บรรทัด 7333 มีนิพจน์ตาย `|| String(st.id).startsWith('ST_') && false` ที่ประเมินเป็น `false` เสมอ
  3. บรรทัด 7324 มีคำสั่ง No-Op `st.politicalExile.leaderName = st.politicalExile.leaderName;`
  4. บรรทัด 4419 มีอักษรภาษาเกาหลีหลุดเข้ามาในข้อความภาษาไทย: `` `มติอภิปรายไม่ไว้วางใจ 통과 (${parl.oppositionSeats + 45}/500 เสียง)` ``
- **Domino Impact:**
  - การเลือกตั้งตามวาระในระบบเก่าอาจคลาดเคลื่อน 1 ปี และข้อความแสดงผลใน UI มีคำภาษาเกาหลีปะปน
- **Recommended Fix:**
  - เปลี่ยนบรรทัด 9502 เป็น `if (world.year >= ds.nextElectionYear)` (เพราะเมื่อเลือกตั้งแล้วบรรทัด 9503 ตั้ง `ds.nextElectionYear = world.year + 4` ทันที ไม่ต้องพึ่ง `dayOfYear <= 35`), ลบ dead code/no-op บรรทัด 7324 และ 7333, และแก้ `통과` เป็น `ผ่านมติ` ที่บรรทัด 4419
