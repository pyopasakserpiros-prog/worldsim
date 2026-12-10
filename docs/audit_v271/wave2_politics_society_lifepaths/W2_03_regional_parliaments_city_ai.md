# รายงานการตรวจสอบเชิงลึก (Audit Report) — W2-03: Regional Parliaments, Gubernatorial Elections & City AI Governance

- **ผู้ตรวจ (Auditor):** W2-03 (Regional Parliaments, Gubernatorial Elections & City AI Governance)
- **เวอร์ชันเป้าหมาย:** World 2026 v2.7.1 (`/working_dir/c_e0709140ac013b10/world2026_dev/src/engine.js`)
- **วันที่ตรวจ:** 2026-12-10
- **ลักษณะการตรวจ:** Read-Only Static Code Audit + Read-Only Live Engine Verification (`seed = 2026`)
- **เลนส์หลักในการประเมิน:** **100% Organic & Natural Emergence** และ **100% Strict Neutrality**

---

## สรุปภาพรวม (Executive Summary)

| ระดับความรุนแรง (Severity) | จำนวนข้อค้นพบ | รหัสรายการ |
|---|---:|---|
| **P0 (Critical)** | 1 | `W2-03-01` |
| **P1 (High)** | 4 | `W2-03-02`, `W2-03-03`, `W2-03-04`, `W2-03-05` |
| **P2 (Medium)** | 4 | `W2-03-06`, `W2-03-07`, `W2-03-08`, `W2-03-09` |
| **P3 (Low)** | 1 | `W2-03-10` |
| **รวมทั้งหมด** | **10** | `W2-03-01` – `W2-03-10` |

### ผลการตรวจความเป็นกลาง (`'TH'` / `playerStateId` Bias)
- **ไม่พบ Hardcoded Bias โดยตรง:** ใน 5 ช่วงโค้ดภายใต้ขอบเขต (`9620–9653`, `13589–13821`, `29481–29542`, `35742–35873`, `40920–40960`) ไม่พบการอ้างอิง `'TH'` หรือ `playerStateId` โดยตรง
- **พบความไม่เป็นกลางเชิงโครงสร้าง (Structural Proportionality Bias — `W2-03-07`):** ระบบสุ่มเลือกตั้งผู้ว่าฯ (`runRegionalPoliticsAndGubernatorialCycleV210`) และระบบเปลี่ยนนโยบายท้องถิ่น v2.7.1 (`t % 90 === 79`) สุ่มแบบ Flat Pool จากเมือง Tier 1–2 ทั้งหมด 313 เมือง แทนที่จะสุ่มระดับรัฐก่อนแล้วค่อยสุ่มเมือง ส่งผลให้ไทย (`TH`) ซึ่งมีเมือง Tier 1–2 สูงผิดสัดส่วนถึง 13 เมือง (อันดับ 4 ของโลก / 4.15% เทียบค่าเฉลี่ยรัฐละ 1.67%) ได้รับเหตุการณ์เลือกตั้ง โอกาสปั้นผู้นำระดับชาติ และโบนัสนโยบายท้องถิ่นบ่อยกว่ารัสเซีย (11), ญี่ปุ่น (9), เยอรมนี (7), ฝรั่งเศส และสหราชอาณาจักรอย่างไม่เป็นสัดส่วน

---

## รายละเอียดข้อค้นพบทั้งหมด (Detailed Findings)

### W2-03-01 — ผู้ว่าฯ ที่เสียชีวิต เกษียณ หรือถูกจำคุก สามารถก้าวขึ้นเป็นผู้นำระดับชาติได้ทันที
- **Severity:** `P0`
- **Category:** Data Integrity / State Corruption
- **Location:** `src/engine.js:13717-13772` (`launchGovernorNationalBidV210`)
- **Evidence & Root Cause:**
  ในฟังก์ชัน `launchGovernorNationalBidV210`:
  ```js
  const st = world.states[city.stateId];
  const gov = city.governorId ? world.npcs[city.governorId] : null;
  if (!st || !gov) return { ok: false, reason: 'ไม่พบผู้ว่าราชการของเมืองนี้' };
  ```
  โค้ดตรวจเพียงว่า `st` และ `gov` มีออบเจกต์อยู่เท่านั้น **ไม่มีการตรวจ** `gov.alive`, `!gov.retired`, `!(gov.imprisonedUntilTick && gov.imprisonedUntilTick > (world.tick || 0))`, `gov.stateId === st.id`, `!st.isExiled` หรือ `!city.isOccupied`
  จากการทดสอบแบบ Read-Only บน Engine จริง (กำหนด `deadGov.alive = false; deadGov.imprisonedUntilTick = 9999` แล้วเรียก `launchGovernorNationalBidV210(w, deadCity.id, 'HEAD_OF_STATE')`) ฟังก์ชันคืนค่า `{ ok: true }` และแต่งตั้ง NPC ที่ตายและถูกจำคุก (`NPC_1025`) ขึ้นเป็น `HEAD_OF_STATE` ทันที พร้อมบันทึก Chronicle และ Story Highlight
- **Domino Impact:**
  - รัฐได้ประมุข/นายกรัฐมนตรี/หัวหน้าพรรคที่เป็นศพหรือนักโทษ ส่งผลให้ระบบสืบทอดอำนาจ การทูต สงคราม และ Wrapper v2.5.0 (ตั้งเป็น `house.headOfHouseId`) กับ v2.6.0 (ตั้งเป็น `targetParty.leaderId`) พังเป็นลูกโซ่
  - ทำลายความสมจริงของเรื่องราว (Chronicle) โดยสิ้นเชิง
- **Recommended Fix:**
  เพิ่ม Guard Clause ที่ต้นฟังก์ชัน `launchGovernorNationalBidV210` (บรรทัด 13723):
  ```js
  const curTick = world.tick || 0;
  if (!st || st.isExiled) return { ok: false, reason: 'รัฐไม่สามารถดำเนินกระบวนการระดับชาติได้' };
  if (city.isOccupied || city.isFrontline) return { ok: false, reason: 'เมืองอยู่ภายใต้การยึดครองหรือแนวหน้าสงคราม' };
  if (!gov || !gov.alive || gov.retired || (gov.imprisonedUntilTick || 0) > curTick || gov.stateId !== st.id) {
    return { ok: false, reason: 'ผู้ว่าราชการไม่มีคุณสมบัติลงชิงตำแหน่งระดับชาติ' };
  }
  ```

---

### W2-03-02 — การสับเปลี่ยนผู้ว่าฯ ก่อให้เกิดผู้ว่าฯ ซ้อนสองเมือง ควบตำแหน่งระดับชาติ และอดีตผู้ว่าฯ ค้างตำแหน่ง (Ghost Governor)
- **Severity:** `P1`
- **Category:** Data Integrity / Role Duplication & Orphaned Positions
- **Location:** `src/engine.js:9081-9083` (`selectBestCandidateForRole`), `13677-13691` (`holdGubernatorialElectionV210`), `13750-13758` (`launchGovernorNationalBidV210`)
- **Evidence & Root Cause:**
  พบจุดบกพร่องด้านการจัดการตำแหน่งพร้อมกัน 3 จุดที่เชื่อมโยงกัน:
  1. **ผู้ว่าฯ แพ้เลือกตั้งไม่ถูกถอดตำแหน่ง (Ghost Governor) — บรรทัด 13681–13691:** เมื่อ `incumbentWins === false` ใน `holdGubernatorialElectionV210` โค้ดกำหนด `city.governorId = winnerGov.id` และอัปเดต `winnerGov.positionId = 'CITY_GOVERNOR'` แต่ **ไม่เคยล้างหรือปรับลดตำแหน่งของ `oldGov`** จากการทดสอบ `forceFlip: true` บน `CITY_CN_BJ` พบว่า `oldGov` (`NPC_1046`) ยังคงมี `positionId: 'CITY_GOVERNOR'` และ `assignedNodeId: 'CITY_CN_BJ'` ค้างอยู่
  2. **ผู้ชนะเลือกตั้งผู้ว่าฯ ดึงคนที่มีตำแหน่งอื่นอยู่แล้วโดยไม่ล้างตำแหน่งเดิม — บรรทัด 13677–13679:** เงื่อนไขคัดผู้ท้าชิงคัดออกเฉพาะ `HEAD_OF_STATE` และ `PRIME_MINISTER` เท่านั้น **ไม่คัดออก** `CITY_GOVERNOR` ของเมืองอื่น, `INTERIOR_MINISTER`, `DEFENSE_MINISTER`, `SUPREME_COMMANDER`, `PARTY_LEADER`, `OPPOSITION_LEADER` จากการทดสอบ `forceFlip: true` บน `CITY_US_DC` พบว่าผู้ชนะ (`NPC_1787`) ถูกเปลี่ยน `positionId` เป็น `'CITY_GOVERNOR'` แต่ `world.states.US.positions.INTERIOR_MINISTER` ยังชี้มาที่ `NPC_1787` อยู่!
  3. **`launchGovernorNationalBidV210` ใช้ `selectBestCandidateForRole` หาผู้ว่าฯ แทน ทำให้ขโมยผู้ว่าฯ เมืองอื่นหรือดึงตัวเองกลับมา — บรรทัด 13750–13758 & 9081–9083:**
     - `selectBestCandidateForRole` คัดออกแค่ `n.positionId !== 'HEAD_OF_STATE'` ไม่คัดออกผู้ว่าฯ เมืองอื่นหรือรัฐมนตรี และไม่คัดออกผู้ถูกจำคุก จากการทดสอบ `launchGovernorNationalBidV210(w, 'CITY_TH_BKK', 'PARTY_LEADER')` พบว่า `newCityGov` (`NPC_1210`) ที่ได้รับแต่งตั้งให้คุม `CITY_TH_BKK` **ยังคงเป็น `governorId` ของ `CITY_TH_PKT` อยู่พร้อมกัน** (ผู้ว่าฯ 1 คนคุม 2 เมือง)
     - ยิ่งไปกว่านั้น หาก `targetRole !== 'HEAD_OF_STATE'` (เช่น `'PARTY_LEADER'` ซึ่งถูกเรียกจริงในบรรทัด 13810) ตัว `gov` ที่เพิ่งถูกดันขึ้น `stage = 7` และ `politicalPower += 14` ยังผ่านเกณฑ์ `n.positionId !== 'HEAD_OF_STATE'` ใน `selectBestCandidateForRole` จึงมีโอกาสถูกเลือกกลับมาเป็น `newCityGov` เอง ทำให้เงื่อนไข `if (newCityGov && newCityGov.id !== gov.id)` เป็นเท็จ ส่งผลให้ `city.governorId` **ยังชี้ไปที่ `gov` เดิม** (ควบทั้ง `PARTY_LEADER` และ `CITY_GOVERNOR` พร้อมกัน และสามารถยิง National Bid ซ้ำจากเมืองเดิมได้อีก)
- **Domino Impact:**
  - กราฟอำนาจ (`analyzeStatePowerNetwork`), รายชื่อคณะรัฐมนตรี (`st.positions`), และสภาท้องถิ่นหลายเมืองเกิดข้อมูลซ้ำซ้อน/ขัดแย้งกัน
  - อดีตผู้ว่าฯ ที่แพ้เลือกตั้งยังคงปรากฏตัวในระบบอื่นเสมือนเป็นผู้ว่าฯ เมืองนั้นอยู่
- **Recommended Fix:**
  - ใน `holdGubernatorialElectionV210` เมื่อเปลี่ยนตัวผู้ว่าฯ ให้ลดตำแหน่ง `oldGov` เป็น `'MP_LEGISLATOR'` หรือ `'SENIOR_OFFICIAL'` และล้าง `assignedNodeId` (หาก `oldGov.alive && !oldGov.retired`)
  - สร้าง helper กรองผู้สมัครที่ว่างตำแหน่ง (`!isHoldingCabinetOrGovernorRole(world, st, n)`) เพื่อคัดออกผู้ที่ดำรงตำแหน่งใน `st.positions` หรือเป็น `governorId` ของเมืองอื่นอยู่แล้ว และคัดออก `n.imprisonedUntilTick > world.tick`
  - ใน `launchGovernorNationalBidV210` ให้ล้าง `city.governorId = null` ก่อน หรือส่ง `excludeIds: [gov.id]` ให้ตัวเลือกผู้ว่าฯ คนใหม่ และหากไม่มีผู้สมัครที่ว่าง ให้สร้าง NPC ท้องถิ่นใหม่ผ่าน `generateContextualNPC` แทนการทิ้งให้ `city.governorId === gov.id`

---

### W2-03-03 — Wrapper 3 ชั้น (v2.1.0 → v2.5.0 → v2.6.0) บน `holdGubernatorialElectionV210` ขัดแย้งกันเองและทำให้ `party.memberIds` รั่วไหล
- **Severity:** `P1`
- **Category:** Architecture / Wrapper Stacking Conflict (Split-Brain State vs Chronicle)
- **Location:** `src/engine.js:13653-13715` (v2.1.0), `29482-29513` (v2.5.0), `35743-35831` (v2.6.0)
- **Evidence & Root Cause:**
  ฟังก์ชัน `holdGubernatorialElectionV210` ถูกหุ้มซ้อนกัน 3 ชั้นตามลำดับการทำงาน `v2.1.0 -> v2.5.0 -> v2.6.0` แต่ละชั้นเขียนทับสถานะของชั้นก่อนหน้าโดยไม่ประสานงานกัน:
  1. **v2.1.0 (บรรทัด 13692–13713):** กำหนด `rp.governorParty` จาก `st.factions` แบบเก่า และบันทึก Chronicle `REGIONAL_ELECTION` ที่มีชื่อพรรคแบบเก่าไปแล้วทันที
  2. **v2.5.0 (บรรทัด 29489–29509):** ตรวจขบวนการแบ่งแยกดินแดนที่ `(m.popularSupport || 0) > 55` (โดยไม่ตรวจ `m.phase`) หากสุ่มติด 65% จะเขียนทับ `rp.centralGovAlignment = 'OPPOSITION_STRONGHOLD'`, `rp.governorParty = 'แนวร่วมปกครองตนเอง (...)'`, ปรับ `rulingSeats >= 62%` และบันทึก Chronicle ชิ้นที่ 2 (`SEPARATISM` / `GUBERNATORIAL_SEPARATIST_WIN`) ประกาศว่าสายปกครองตนเองชนะเลือกตั้ง!
  3. **v2.6.0 (บรรทัด 35756–35805):** ทำงานเป็นชั้นนอกสุดและ **เขียนทับแบบไม่มีเงื่อนไข** ทั้ง `rp.governorPartyId`, `rp.governorParty = winParty.name`, `rp.oppositionParty` และคำนวณ `rp.centralGovAlignment` ใหม่ทั้งหมด โดยตรวจเฉพาะ `mov.phase === 'MOBILIZED' || mov.phase === 'ARMED'`
  - **ผลยืนยันจากการทดสอบจริง (Barcelona / `ES`, tick 2, `mov.popularSupport = 75`, `mov.phase = 'AGITATING'`):**
    - การเลือกตั้ง 1 ครั้งยิง Chronicle ออกมา **2 ฉบับขัดกันเอง** (ฉบับแรกจาก v2.1.0 ชื่อพรรค legacy, ฉบับสองจาก v2.5.0 ประกาศว่า *"ผู้สมัครสายปกครองตนเองชนะเลือกตั้งผู้ว่าฯ!"*)
    - แต่สถานะจริงหลังจบฟังก์ชันถูก v2.6.0 เขียนทับเป็น `rp.governorParty = 'พรรครัฐธรรมนูญราชาธิปไตยลุ่มน้ำดานูบ'` (`PTY_154` พรรครัฐบาลกลาง) และ `rp.centralGovAlignment = 'ALIGNED'`!
  - **บั๊กเพิ่มเติมใน v2.6.0 (บรรทัด 35787–35793):**
    ```js
    if (govNpc) {
      govNpc.partyId = winParty.id;
      if (!winParty.memberIds.includes(govNpc.id) && winParty.memberIds.length < 60) {
        winParty.memberIds.push(govNpc.id);
      }
    }
    ```
    โค้ดไม่เคยลบ `govNpc.id` ออกจาก `oldParty.memberIds` ก่อนเพิ่มเข้า `winParty.memberIds` จากการทดสอบจริงพบว่า `NPC_1372` ถูกบันทึกอยู่ใน `memberIds` ของ **4 พรรคพร้อมกัน (`['PTY_154', 'PTY_155', 'PTY_156', 'PTY_158']`)** อีกทั้งแม้เป็นกรณีผู้ว่าฯ เดิมชนะต่อสมัย (`forceIncumbent: true`) v2.6.0 ก็ยังเปลี่ยน `govNpc.partyId` ไปอยู่พรรคอื่นแบบเงียบๆ
- **Domino Impact:**
  - ผู้เล่นอ่าน Chronicle เห็นสายแบ่งแยกดินแดนชนะเลือกตั้ง แต่เมื่อเปิดดูแผงข้อมูลเมืองกลับเห็นเป็นพรรครัฐบาลกลาง `ALIGNED` (Split-Brain ระหว่าง Narrative กับ State)
  - ฐานสมาชิกพรรคการเมือง (`party.memberIds`) พองตัวและซ้ำซ้อนข้ามพรรค ส่งผลเพี้ยนต่อการคำนวณกำลังพรรคและผู้สมัครสภาในระบบ v2.6.0
- **Recommended Fix:**
  - ยุบรวมตรรกะการคำนวณผลเลือกตั้งผู้ว่าฯ (Party v2.6.0 + Separatist Movement v2.5.0 + Governor Selection v2.1.0) ให้ตัดสินผล **ครั้งเดียวก่อนเขียน Chronicle** หรือให้ v2.5.0 และ v2.6.0 ใช้เงื่อนไขเดียวกัน (เช่น หาก v2.5.0 ชนะสายปกครองตนเอง ให้ส่ง flag `res._separatistWinV250 = true` เพื่อไม่ให้ v2.6.0 เขียนทับ `rp.centralGovAlignment` และให้จับคู่กับพรรค `SEPARATIST_FRONT`/`REGIONAL_AUTONOMIST` ที่เชื่อมกับ `mov.id`)
  - ใน v2.6.0 เมื่อเปลี่ยน `govNpc.partyId` ต้องลบ `govNpc.id` ออกจาก `oldParty.memberIds` เสมอ และหากเป็น `incumbentWins` ควรให้โบนัสคะแนนแก่พรรคเดิมของ `govNpc` แทนการเปลี่ยนพรรคผู้ว่าฯ เดิมโดยไม่มีเหตุผล

---

### W2-03-04 — จัดเลือกตั้งผู้ว่าฯ แบบหลายพรรคในเมืองที่ถูกยึดครอง รัฐลี้ภัย และรัฐเผด็จการ/พรรคเดียว/รัฐบาลทหารอย่างไม่สมจริง
- **Severity:** `P1`
- **Category:** Political Realism / Organic Emergence
- **Location:** `src/engine.js:13605-13638` (`ensureRegionalParliamentsAndGovernorsV210`), `13653-13715` (`holdGubernatorialElectionV210`), `13800-13813` (`runRegionalPoliticsAndGubernatorialCycleV210`)
- **Evidence & Root Cause:**
  1. **ไม่ตรวจ `city.isOccupied`, `city.isFrontline`, `st.isExiled`:**
     - `holdGubernatorialElectionV210` (บรรทัด 13655–13658) ตรวจเพียง `if (!city)` และ `if (!st)` ไม่ตรวจ `st.isExiled`, `city.isOccupied`, หรือ `city.isFrontline`
     - `runRegionalPoliticsAndGubernatorialCycleV210` (บรรทัด 13803) กรองเฉพาะ `!world.states[c.stateId].isExiled` แต่ **ไม่กรอง `!c.isOccupied` และ `!c.isFrontline`**
     - จากการทดสอบจริงบน `CITY_CN_BJ` ที่ตั้งค่า `isOccupied = true` พบว่า `holdGubernatorialElectionV210` ทำงานผ่าน (`ok: true`)
  2. **ไม่แยกแยะระบอบการปกครอง (`st.regimeCategory`):**
     - จากการตรวจสอบข้อมูลโลกจริง (`seed = 2026`) ในบรรดาเมือง Tier 1–2 ทั้งหมด 313 เมือง มีถึง **65 เมือง (20.8%)** อยู่ในระบอบที่ไม่มีการเลือกตั้งผู้ว่าฯ แข่งขันหลายพรรค ได้แก่ `Authoritarian` (36 เมือง), `One_Party` (24 เมือง), และ `Military_Junta` (5 เมือง) เช่น จีน (`CN`), รัสเซีย (`RU`), ซาอุดีอาระเบีย (`SA`), อิหร่าน (`IR`), เวียดนาม (`VN`), เกาหลีเหนือ (`KP`), เมียนมา (`MM`)
     - ทว่า `ensureRegionalParliamentsAndGovernorsV210`, `holdGubernatorialElectionV210` และ `runRegionalPoliticsAndGubernatorialCycleV210` กลับสร้าง "สภาท้องถิ่นฝ่ายค้าน" (`OPPOSITION_STRONGHOLD`), จัดเลือกตั้งผู้ว่าฯ พลิกขั้วพรรคฝ่ายค้าน, และยิง `launchGovernorNationalBidV210` ดันผู้ว่าฯ ขึ้นเป็น `HEAD_OF_STATE` ในรัฐพรรคเดียวหรือสมบูรณาญาสิทธิราชย์ด้วยสูตรเดียวกับประเทศประชาธิปไตยทุกประการ
- **Domino Impact:**
  - เกิดเหตุการณ์ขัดสามัญสำนึก เช่น ปักกิ่งหรือริยาดจัดเลือกตั้งผู้ว่าฯ แล้วพรรคฝ่ายค้านชนะพลิกขั้ว หรือเมืองที่กำลังถูกข้าศึกยึดครองกลางสงครามยังคงจัดเลือกตั้งสภาท้องถิ่นตามปกติ
  - ทำลายความแตกต่างเชิงระบบระหว่างระบอบการปกครอง (Regime Differentiation) ซึ่งเป็นหัวใจของ Organic Emergence
- **Recommended Fix:**
  - บล็อก `holdGubernatorialElectionV210` และคัดออกจาก `runRegionalPoliticsAndGubernatorialCycleV210` เมื่อ `st.isExiled || city.isOccupied || city.isFrontline`
  - แยกเส้นทางตาม `st.regimeCategory`:
    - `Democracy` / `Constitutional_Monarchy` / `Federal_Union`: จัดเลือกตั้งผู้ว่าฯ และสภาท้องถิ่นแบบแข่งขันตามปกติ
    - `One_Party` / `Authoritarian` / `Military_Junta`: เปลี่ยนเป็นกระบวนการ **"โยกย้าย/แต่งตั้งผู้ว่าฯ โดยส่วนกลางหรือสภาท้องถิ่นพรรคเดียว (Central Cadre Rotation / Appointment)"** (ไม่มีการพลิกขั้วเป็นพรรคฝ่ายค้านอย่างเปิดเผย เว้นแต่มีวิกฤตเสถียรภาพต่ำมากหรือการปฏิรูปประชาธิปไตย) และจำกัด `launchGovernorNationalBidV210` ไม่ให้แย่งตำแหน่ง `HEAD_OF_STATE` ในระบอบสมบูรณาญาสิทธิราชย์หรือรัฐบาลทหารโดยไม่ผ่านกลไกสืบทอด/รัฐประหาร

---

### W2-03-05 — City AI Governance (Tier 1–2) พัฒนาเมืองฟรีขึ้นถึง 99 แม้ถูกยึดครอง เป็นแนวหน้าสงคราม หรือผู้ว่าฯ ตาย/ติดคุก
- **Severity:** `P1`
- **Category:** Simulation Integrity / City AI Governance
- **Location:** `src/engine.js:9621-9651` (`runCityGovernanceCycle`, เรียกทุก 20 วันจากบรรทัด 10152)
- **Evidence & Root Cause:**
  เปรียบเทียบโค้ด Tier 1–2 (บรรทัด 9627–9642) กับ Tier 3–4 (บรรทัด 9643–9649):
  ```js
  if (c.tier <= 2) {
    const gov = c.governorId ? world.npcs[c.governorId] : null;
    const govSkill = gov ? ((gov.knowledge.administration + gov.knowledge.economics) / 200) : 0.7;
    c.projectProgress = (c.projectProgress || 40) + Math.round(6 * govSkill);
    if (c.projectProgress >= 100) {
      c.projectProgress = 15;
      if (c.infrastructure < c.economy) {
        c.infrastructure = clamp(rnd1(c.infrastructure + 1.2), 30, 99);
        ...
      } else {
        c.economy = clamp(rnd1(c.economy + 1.1), 30, 99);
        ...
      }
      c.economicOutput = +(Math.max(8, (c.popM || 1.5) * c.economy * 0.22)).toFixed(1);
    }
  } else {
    if (st.stability >= 75 && !c.isOccupied) {
      c.infrastructure = clamp(rnd1(c.infrastructure + 0.2), 30, 96);
      c.economy = clamp(rnd1(c.economy + 0.2), 30, 96);
    }
  }
  ```
  - เมือง Tier 1–2 **ไม่ตรวจ `!c.isOccupied`**, **ไม่ตรวจ `!c.isFrontline`**, **ไม่ตรวจ `st.stability`**, **ไม่หักงบประมาณจาก `st.treasuryB`**, และ **ไม่ตรวจว่า `gov.alive && !(gov.imprisonedUntilTick > world.tick)`**
  - ส่งผลให้เมือง Tier 1–2 ที่ถูกยึดครองหรือกำลังโดนถล่มในแนวหน้าสงคราม และมีผู้ว่าฯ ตาย/ติดคุก ยังคงสร้างเมกะโปรเจกต์เสร็จและบวก `infrastructure +1.2` / `economy +1.1` ฟรีๆ ไปจนตันที่ `99`
  - นอกจากนี้ `runCityGovernanceCycle` ยังไม่เชื่อมต่อกับ `c.regionalPolitics?.regionalParliament?.localPolicyFocus` เลยแม้แต่น้อย (ดู `W2-03-06`)
- **Domino Impact:**
  - เศรษฐกิจเมืองใหญ่ทั่วโลกเกิดภาวะ Inflation ทางตัวเลข (พุ่งตัน 99 เกือบทุกเมืองในระยะยาว) แม้จะอยู่ในภาวะสงครามยืดเยื้อหรือรัฐล้มละลาย
  - เกิดความไม่สมมาตรอย่างรุนแรงระหว่างเมือง Tier 1–2 (โตฟรีทุกสภาพอากาศ) กับ Tier 3–4 (หยุดโตทันทีเมื่อ `stability < 75` หรือถูกยึดครอง)
- **Recommended Fix:**
  - เพิ่มเงื่อนไขหยุด/ชะลอโครงการเมื่อ `c.isOccupied || c.isFrontline` (หรือหดความคืบหน้าโครงการลงแทน) และชะลออัตราเติบโตเมื่อ `st.stability < 55` หรือ `(st.treasuryB || 0) < 10`
  - ตรวจ `const activeGov = (gov && gov.alive && !gov.retired && !((gov.imprisonedUntilTick || 0) > (world.tick || 0))) ? gov : null;`
  - หักงบประมาณตามสัดส่วนเล็กน้อยเมื่อโครงการเสร็จ และเชื่อม `localPolicyFocus` เข้ามาเป็นตัวกำหนดทิศทางโครงการ (เช่น `INFRASTRUCTURE_BOOM` เน้น infra, `TECH_FREE_ZONE` เน้น economy, `WELFARE_POPULISM` ลด unrest, `GARRISON_SECURITY` เพิ่ม safety/supply)

---

### W2-03-06 — `localPolicyFocus` ใน `setRegionalAutonomyPolicyV210` และ v2.7.1 เป็นฉลาก Cosmetic ไม่มีผลต่อเนื่อง แถมเสกทหารฟรี 1,500 นายจากอากาศ
- **Severity:** `P2`
- **Category:** Dead Mechanic / Economic & Military Exploit
- **Location:** `src/engine.js:13774-13798` (`setRegionalAutonomyPolicyV210`), `40938-40955` (`runAutonomousFullAgencyCycleV271`, `t % 90 === 79`)
- **Evidence & Root Cause:**
  1. **Cosmetic Label (ไม่มีผลต่อเนื่องในรอบจำลอง):** จากการค้นหาทั่วทั้ง `src/engine.js` (41,565 บรรทัด) และ `src/ui.js` พบว่าค่า `localPolicyFocus` และค่าคงที่ทั้ง 5 (`INFRASTRUCTURE_BOOM`, `TECH_FREE_ZONE`, `WELFARE_POPULISM`, `REGIONAL_AUTONOMY`, `GARRISON_SECURITY`) **ไม่เคยถูกอ่านไปคำนวณผลต่อเนื่องใน `runCityGovernanceCycle` หรือรอบเศรษฐกิจ/สังคมใดๆ เลย** ถูกอ่านเพียงครั้งเดียวที่บรรทัด 40950 เพื่อเช็คว่า `desired !== rp.localPolicyFocus` เท่านั้น
  2. **One-Shot Free Stat & Troop Spawning Exploit (บรรทัด 13782–13793):**
     - `GARRISON_SECURITY` ทำ `city.troops = (city.troops || 3000) + 1500;` **เสกทหาร 1,500 นายขึ้นมาจากอากาศโดยไม่หักกำลังพลสำรอง (manpower) หรือคลัง (`st.treasuryB`) เลย!**
     - `INFRASTRUCTURE_BOOM` (+3 infra), `TECH_FREE_ZONE` (+3 econ), `WELFARE_POPULISM` (-8 unrest, +5 localSupportPct) แจกค่าสถานะฟรีทันทีทุกครั้งที่เปลี่ยนนโยบายโดยไม่มี Cooldown หรือต้นทุน ทำให้ใน v2.7.1 (บรรทัด 40938–40955) เมืองที่สลับนโยบายไปมา (เช่น `WELFARE_POPULISM` ลด unrest ลงต่ำกว่า 35 -> รอบหน้าเปลี่ยนเป็น `INFRASTRUCTURE_BOOM` ได้ +3 infra ฟรี) สามารถฟาร์มค่าสถานะฟรีได้เรื่อยๆ
  3. **Side-Effect ขัดแย้งใน `REGIONAL_AUTONOMY` (บรรทัด 13789):** ตั้ง `rp.centralGovAlignment = 'TUG_OF_WAR'` แบบฮาร์ดโค้ด ซึ่งหากเมืองนั้นเดิมเป็น `'OPPOSITION_STRONGHOLD'` (เช่น มีขบวนการแบ่งแยกดินแดนระดับ `MOBILIZED`) การเลือกนโยบาย `REGIONAL_AUTONOMY` กลับ **ลดระดับความเป็นปฏิปักษ์ลง** จาก `OPPOSITION_STRONGHOLD` เป็น `TUG_OF_WAR` โดยไม่ได้ตั้งใจ
  4. **ขาด Guard เมืองถูกยึดครอง/รัฐลี้ภัย:** ทั้ง `setRegionalAutonomyPolicyV210` (บรรทัด 13776) และ v2.7.1 (บรรทัด 40939) ไม่ตรวจ `!city.isOccupied` และ `!city.isFrontline`
- **Domino Impact:**
  - นโยบายสภาท้องถิ่นไม่สามารถสร้างความแตกต่างเชิงกลไกในระยะยาว แต่กลับสร้างทหารและโครงสร้างพื้นฐานฟรีจากอากาศโดยไร้ข้อจำกัดทางเศรษฐกิจ
  - ขัดกับหลัก Organic Emergence ที่ทุกการพัฒนาและกำลังพลต้องมี Trade-off และต้นทุนจริง
- **Recommended Fix:**
  - นำ `localPolicyFocus` ไปใช้จริงใน `runCityGovernanceCycle` (ทุก 20 วัน) ให้ส่งผลแบบค่อยเป็นค่อยไปพร้อม Trade-off (เช่น `WELFARE_POPULISM` ลด unrest แต่ใช้ต้นทุนคลังเล็กน้อย, `GARRISON_SECURITY` เพิ่ม `safety` และอัตราฟื้นฟู supply/กำลังป้องกันจาก manpower จริง แทนการเสก `+1500` troops ฟรี)
  - ใส่ Cooldown (เช่น 180 วัน) บน `setRegionalAutonomyPolicyV210`, ตรวจ `!city.isOccupied && !st.isExiled`, และใน `REGIONAL_AUTONOMY` ให้เปลี่ยนเป็น `'TUG_OF_WAR'` เฉพาะเมื่อเดิมเป็น `'ALIGNED'` เท่านั้น (ไม่ลดระดับ `'OPPOSITION_STRONGHOLD'`)

---

### W2-03-07 — ความเอนเอียงเชิงโครงสร้างจากการสุ่มเมืองแบบ Flat Pool ทำให้ไทย (`TH`) ได้รับเลือกตั้งผู้ว่าฯ และบัฟนโยบาย v2.7.1 มากผิดสัดส่วน
- **Severity:** `P2`
- **Category:** Strict Neutrality / Structural Proportionality Bias
- **Location:** `src/engine.js:9627` (`runCityGovernanceCycle`), `13803-13805` (`runRegionalPoliticsAndGubernatorialCycleV210`), `40939-40942` (`runAutonomousFullAgencyCycleV271`)
- **Evidence & Root Cause:**
  แม้ทั้ง 5 ช่วงโค้ดจะไม่มีการระบุ `'TH'` หรือ `playerStateId` โดยตรง แต่การสุ่มเมืองในระบบภูมิภาคใช้การสุ่มแบบ **Flat Array ระดับเมือง** โดยตรง:
  - บรรทัด 13803–13805: `const sampleCity = r.pick(tier12Cities);`
  - บรรทัด 40939–40942: `const c = tier12[rng.int(0, tier12.length - 1)];`
  จากการนับจำนวนเมือง Tier 1–2 จริงจาก `createInitialWorld(2026)` พบว่ามี 313 เมืองจาก 60 รัฐ (เฉลี่ย 5.22 เมือง/รัฐ หรือ 1.67% ต่อรัฐ) แต่การกระจายตัวมีอคติสูง:
  - `CN`: 20 เมือง (6.39%) | `US`: 18 เมือง (5.75%) | `IN`: 14 เมือง (4.47%)
  - **`TH`: 13 เมือง (4.15% — อันดับ 4 ของโลก, มีเมืองรวม 26 เมืองมากที่สุดในโลก!)**
  - สูงกว่า `RU` (11), `BR` (11), `JP` (9), `DE` (7), `PL` (7), รวมถึง `FR` และ `GB`
  ส่งผลให้ `TH` มีโอกาสถูกสุ่มเกิดเลือกตั้งผู้ว่าฯ, ปั้นผู้ว่าฯ ขึ้นเป็นผู้นำระดับชาติ (`launchGovernorNationalBidV210`), และรับบัฟนโยบายท้องถิ่น v2.7.1 สูงกว่าค่าเฉลี่ยรัฐทั่วไปถึง **~2.5 เท่า** และสูงกว่ามหาอำนาจ G7 หลายประเทศ ทั้งยังได้เปรียบซ้ำซ้อนจาก `runCityGovernanceCycle` ที่ให้เมือง Tier 1–2 โตเร็วกว่า Tier 3–4 หลายเท่า
- **Domino Impact:**
  - ขัดกับหลัก **100% Strict Neutrality** (สร้างความโดดเด่นทางอ้อมให้ประเทศที่มีจำนวนเมือง Tier 1–2 เกินสัดส่วนจริง เช่น `TH`)
  - รัฐขนาดกลาง/เล็กที่มีเมือง Tier 1–2 เพียง 1–2 เมืองแทบไม่มีโอกาสถูกสุ่มในรอบ `t % 40 === 21` และ `t % 90 === 79`
- **Recommended Fix:**
  - เปลี่ยนการสุ่มใน `runRegionalPoliticsAndGubernatorialCycleV210` และ v2.7.1 (`t % 90 === 79`) เป็น **Two-Stage Sampling**: สุ่มเลือก **รัฐ (`activeStates`)** ก่อนอย่างเท่าเทียม (หรือถ่วงน้ำหนักอย่างเป็นธรรมตามจำนวนเมืองที่ถึงกำหนด `nextElectionYear`) แล้วจึงสุ่มเลือกเมือง Tier 1–2 ภายในรัฐนั้น
  - (ระดับข้อมูลเริ่มต้น) ปรับสมดุลจำนวนเมืองและระดับ Tier ของ `TH` ให้สอดคล้องกับขนาดจริงของประเทศตามข้อเสนอใน Neutrality Report

---

### W2-03-08 — `runRegionalPoliticsAndGubernatorialCycleV210` ทะลุรอบเลือกตั้ง 4 ปีด้วย `r.chance(0.25)` และยอมให้ผู้ว่าฯ ที่ติดคุก/เกษียณชนะเลือกตั้งได้
- **Severity:** `P2`
- **Category:** Pacing / Eligibility Validation
- **Location:** `src/engine.js:13665, 13678` (`holdGubernatorialElectionV210`), `13806` (`runRegionalPoliticsAndGubernatorialCycleV210`)
- **Evidence & Root Cause:**
  1. **ทะลุรอบเลือกตั้ง 4 ปี (บรรทัด 13806):**
     ```js
     if (sampleCity && (world.year >= (sampleCity.regionalPolitics?.nextElectionYear || 2027) || r.chance(0.25))) {
       holdGubernatorialElectionV210(world, sampleCity.id);
     ```
     เงื่อนไข `|| r.chance(0.25)` ทำให้เมืองที่เพิ่งเลือกตั้งไปไม่กี่สิบวัน (`nextElectionYear = world.year + 4`) ยังมีโอกาส 25% ที่จะจัดเลือกตั้งซ้ำทันทีหากถูกสุ่มเจออีกครั้งในอีก 40 วันถัดไป และยังเพิ่ม `termCount` กับ `publicSupport`/`politicalPower` แบบทบต้นเร็วผิดปกติ
  2. **ผู้ว่าฯ/ผู้ท้าชิงที่ติดคุกหรือเกษียณชนะเลือกตั้งได้ (บรรทัด 13665 & 13678):**
     - บรรทัด 13665: `const incumbentWins = oldGov && oldGov.alive && rng.chance(incChance);` — ไม่ตรวจ `!oldGov.retired` และไม่ตรวจ `!(oldGov.imprisonedUntilTick > world.tick)`
     - บรรทัด 13678: ตัวกรอง `cands` ตรวจ `n.alive && !n.retired` แต่ **ไม่ตรวจ `!(n.imprisonedUntilTick > world.tick)`** จึงเปิดโอกาสให้นักโทษในเรือนจำชนะเลือกตั้งเป็นผู้ว่าฯ ได้
- **Domino Impact:**
  - เมืองบางแห่งจัดเลือกตั้งถี่ผิดธรรมชาติ (2–3 ครั้งใน 1–2 ปี) ปั๊ม `nationalSteppingStoneScore` ของผู้ว่าฯ พุ่งทะลุ 82 อย่างรวดเร็ว
  - ตัวละครที่ถูกจำคุกหรือเกษียณแล้วสามารถครองตำแหน่งผู้ว่าฯ ต่อหรือชนะเลือกตั้งใหม่ได้
- **Recommended Fix:**
  - เปลี่ยนเงื่อนไขในบรรทัด 13806 ให้ยึด `world.year >= nextElectionYear` (หรืออนุญาตเลือกตั้งซ่อมก่อนกำหนดเฉพาะกรณีผู้ว่าฯ ว่าง/ตาย/ติดคุก หรือ `city.unrest >= 75` เท่านั้น แทน `r.chance(0.25)` แบบสุ่มลอยๆ)
  - เพิ่มเงื่อนไข `!oldGov.retired && !((oldGov.imprisonedUntilTick || 0) > (world.tick || 0))` ในบรรทัด 13665 และเพิ่มเงื่อนไขไม่ถูกจำคุกในตัวกรอง `cands` บรรทัด 13678

---

### W2-03-09 — Wrapper v2.6.0 บน `launchGovernorNationalBidV210` สร้างหัวหน้าพรรคซ้อน 2 คน และ v2.1.0 ลดตำแหน่งผู้นำเก่าไม่ซิงก์ `st.positions`
- **Severity:** `P2`
- **Category:** Data Integrity / Wrapper Desync
- **Location:** `src/engine.js:13729-13734` (v2.1.0), `35833-35872` (v2.6.0)
- **Evidence & Root Cause:**
  1. **หัวหน้าพรรคซ้อน 2 คนใน v2.6.0 (บรรทัด 35858–35861):**
     ```js
     gov.partyId = targetParty.id;
     gov.partyRole = 'LEADER';
     targetParty.leaderId = gov.id;
     ```
     โค้ดเขียนทับ `targetParty.leaderId = gov.id` โดย **ไม่ลด `partyRole` ของหัวหน้าพรรคคนเดิม** (ที่ยังคงมี `partyRole === 'LEADER'`) ส่งผลให้ในพรรคเดียวกันมี NPC 2 คนถือ `partyRole === 'LEADER'` พร้อมกัน
  2. **ลดตำแหน่ง `prevHolder` ใน v2.1.0 ไม่ซิงก์ `st.positions` (บรรทัด 13729–13734):**
     ```js
     if (prevHolderId && world.npcs[prevHolderId] && prevHolderId !== gov.id) {
       const prev = world.npcs[prevHolderId];
       prev.positionId = roleKey === 'HEAD_OF_STATE' ? 'PARTY_LEADER' : 'MP_LEGISLATOR';
       prev.positionTitle = POSITION_MATRIX[prev.positionId].title;
     }
     ```
     เมื่อ `roleKey === 'HEAD_OF_STATE'` โค้ดตั้ง `prev.positionId = 'PARTY_LEADER'` โดยไม่ตรวจหรืออัปเดต `st.positions.PARTY_LEADER` ทำให้เกิด `PARTY_LEADER` สองคนในรัฐเดียวกัน (คนที่อยู่ใน `st.positions.PARTY_LEADER` กับ `prev`)
  3. **บังคับย้ายพรรคใน v2.6.0 (บรรทัด 35843–35857):** หากผู้ว่าฯ พรรคฝ่ายค้านก้าวขึ้นเป็น `HEAD_OF_STATE` (เช่น กรณี `st.approval < 55` จากบรรทัด 13810) v2.6.0 กลับบังคับให้ผู้ว่าฯ **ย้ายพรรคไปเป็นหัวหน้าพรรครัฐบาลเดิม (`status === 'RULING'`)** แทนที่จะให้พรรคของตัวผู้ว่าฯ เองก้าวขึ้นเป็นพรรคแกนนำหรือร่วมรัฐบาล
- **Domino Impact:**
  - ข้อมูลโครงสร้างพรรคการเมือง (`partyRole`, `leaderId`) และตำแหน่งผู้นำรัฐ (`st.positions.PARTY_LEADER`) เกิดความไม่สอดคล้องกัน
  - เกิดเรื่องเล่าประหลาดที่ผู้ว่าฯ ฝ่ายค้านโค่นรัฐบาลได้ แต่กลับย้ายไปเป็นหัวหน้าพรรครัฐบาลเดิมที่ตัวเองเพิ่งโค่น
- **Recommended Fix:**
  - ก่อนเขียนทับ `targetParty.leaderId = gov.id` ให้ดึง `oldLeader = world.npcs[targetParty.leaderId]` และปรับ `oldLeader.partyRole = 'SENIOR_MEMBER'` (หาก `oldLeader && oldLeader.id !== gov.id`)
  - ใน v2.1.0 บรรทัด 13732 ให้ลดตำแหน่ง `prev` เป็น `'MP_LEGISLATOR'` หรือ `'SENIOR_OFFICIAL'` แทน `'PARTY_LEADER'` (เว้นแต่ `st.positions.PARTY_LEADER` ว่างจริงและอัปเดตให้ตรงกัน)
  - ใน v2.6.0 หาก `gov.partyId` เป็นพรรคที่ยัง active ในรัฐเดียวกันและ `targetRole === 'HEAD_OF_STATE'` ควรให้ `gov` ยังอยู่พรรคเดิมของตน (หรือยกระดับสถานะพรรค) แทนการบังคับย้ายไปคุมพรรค `RULING` เดิม

---

### W2-03-10 — `runCityGovernanceCycle` เข้าถึง `gov.knowledge` โดยไม่มี Optional Chaining เสี่ยง TypeError
- **Severity:** `P3`
- **Category:** Defensive Coding / Null Safety
- **Location:** `src/engine.js:9629-9630` (`runCityGovernanceCycle`)
- **Evidence & Root Cause:**
  ```js
  const gov = c.governorId ? world.npcs[c.governorId] : null;
  const govSkill = gov ? ((gov.knowledge.administration + gov.knowledge.economics) / 200) : 0.7;
  ```
  หาก `gov` ถูกสร้างจากเส้นทางที่ยังไม่ได้รัน `ensureNPCDeepProfileV170` หรือโหลดจากเซฟเก่าที่ไม่มีออบเจกต์ `gov.knowledge` โค้ดจะโยน `TypeError: Cannot read properties of undefined (reading 'administration')` และหยุด `stepDay` ทั้งระบบ (ต่างจากบรรทัดอื่นๆ ที่ใช้ `gov.knowledge?.administration ?? 65`)
- **Domino Impact:**
  - มีความเสี่ยงทำให้ Simulation Loop หยุดชะงักในเซฟเกมเก่าหรือกรณี Edge Case ของการสร้าง NPC
- **Recommended Fix:**
  ใช้ Optional Chaining และค่า Default ที่ปลอดภัย:
  ```js
  const activeGov = (gov && gov.alive && !gov.retired && !((gov.imprisonedUntilTick || 0) > (world.tick || 0))) ? gov : null;
  const govSkill = activeGov
    ? (((activeGov.knowledge?.administration ?? 65) + (activeGov.knowledge?.economics ?? 65)) / 200)
    : 0.55;
  ```
