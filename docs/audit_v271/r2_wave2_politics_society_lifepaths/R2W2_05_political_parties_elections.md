# รายงานการตรวจสอบเชิงลึก รอบที่ 2 (Pass-2 Deep Forensic Re-Audit) — R2W2-05: พรรคการเมือง การเลือกตั้ง รัฐบาลผสม และ 14 Cross-System Hooks

- **รหัสผู้ตรวจ (Auditor ID):** `R2W2-05`
- **ขอบเขตการตรวจ (Scope):** `src/engine.js` โมดูลพรรคการเมือง การเลือกตั้ง รัฐบาลผสม และ 14 Cross-System Hooks (บรรทัด `29662–37108` และจุดเชื่อมต่อ `2583–2598`, `9498–9513`, `10159–10162`, `17506–17530`, `25196–25208`, `25962–25970`)
- **เป้าหมายระบบ (Target):** World 2026 v2.7.1 (`/working_dir/c_e0709140ac013b10/world2026_dev/`, ตรวจแบบ Read-Only 100% ไม่มีการแก้ไขไฟล์ใน `world2026_dev/`)
- **การคัดกรองซ้ำกับ Pass-1:** ตรวจสอบเทียบกับ `W2_05_political_parties_elections.md` (`W2-05-01` ถึง `W2-05-16`) ครบทุกข้อ — **ข้อค้นพบทั้ง 15 รายการด้านล่างเป็นข้อค้นพบใหม่ทั้งหมด (0% ซ้ำกับ Pass-1)**
- **วันที่ตรวจ (Audit Date):** 2026-12-10
- **เลนส์หลักในการตรวจ:** **100% Strict Neutrality**, **100% Organic Emergence**, ความถูกต้องเชิงรัฐธรรมนูญและคณิตศาสตร์การเลือกตั้ง, และความสมบูรณ์ของ 14 Cross-System Hooks
- **วิธีการยืนยันผล (Verification):** ตรวจสอบโค้ดรายบรรทัด + รัน Node.js Read-Only Forensic Probes 11 ชุด ทั้ง Direct Edge-Case Probes และ Full 5-Year Simulation (`createInitialWorld(202611717)`, `1,825 ticks` ครบทั้ง 60 รัฐ)

---

## สรุปภาพรวมผลการตรวจสอบ (Executive Summary)

| ระดับความรุนแรง | จำนวน | รหัสปัญหาใหม่ (New Finding IDs) |
|---|---:|---|
| **P0 (Critical)** | 3 | `R2W2-05-01`, `R2W2-05-02`, `R2W2-05-03` |
| **P1 (High)** | 7 | `R2W2-05-04`, `R2W2-05-05`, `R2W2-05-06`, `R2W2-05-07`, `R2W2-05-08`, `R2W2-05-09`, `R2W2-05-10` |
| **P2 (Medium)** | 4 | `R2W2-05-11`, `R2W2-05-12`, `R2W2-05-13`, `R2W2-05-14` |
| **P3 (Low)** | 1 | `R2W2-05-15` |
| **รวมทั้งหมด** | **15** | **ยืนยันแล้ว 100% ด้วยหลักฐานจาก Node.js Probes และผลรันจริง 5 ปี (1,825 ticks)** |

---

## รายละเอียดข้อค้นพบใหม่ทั้งหมด (`R2W2-05-01` – `R2W2-05-15`)

### `R2W2-05-01` — `runNoConfidenceV260` และ `resolveLeadershipContestV260` โค่นประธานาธิบดีที่มาจากการเลือกตั้งโดยตรงในระบอบ `PRESIDENTIAL` + รัฐบาลพรรคเดียวอภิปรายไม่ไว้วางใจแล้วกล่าวหาพรรคฝ่ายค้านถอนตัว

**ระดับความรุนแรง:** P0

- **ตำแหน่งโค้ดและฟังก์ชัน:**
  - `runPartyMonthlyCycleV260` (`src/engine.js:35627-35630`)
  - `runNoConfidenceV260` (`src/engine.js:33780-33818`)
  - `formGovernmentV260` (`src/engine.js:33194-33237`)
  - `resolveLeadershipContestV260` (`src/engine.js:32870-32878`)
- **หลักฐานจาก Node.js Probe:**
  - **Probe 2 (Single-Party Gov No-Confidence ในรัฐ `US` ระบอบ `PRESIDENTIAL`):**
    ```text
    PRESIDENTIAL state: US oldHead: NPC_1020 Carter Parker oldHead.positionId AFTER: FINANCE_MINISTER
    newHead: NPC_1785 Nathaniel Edwards
    outcome: NEW_COALITION
    chronicle (claims opp defected from single-party gov!): 💔🏛️ [รัฐบาลผสมล่มสลายหลังพรรคร่วมถอนตัว — COALITION COLLAPSE] รัฐบาลผสมแห่ง สหรัฐอเมริกา (United States) ล่มสลายกลางคัน! ความขัดแย้งทางนโยบายและพิษข่าวฉาวทำให้ "พรรคเพื่อเกษตรกรและช่างฝีมือ" ประกาศถอนตัวจากการร่วมรัฐบาลกับ "พรรคปฏิรูปสิทธิพลเมือง" ของ "Nathaniel Edwards" ส่งผลให้เสถียรภาพดิ่งลงเหลือ 20% และเสียงรัฐบาลหลุดเกณฑ์ข้างมาก (เหลือ 216/500 ที่นั่ง)!
    ```
  - **Probe 8 (`resolveLeadershipContestV260` ในรัฐ `US` ระบอบ `PRESIDENTIAL`):**
    ```text
    PRESIDENTIAL state: US oldPres: NPC_1785 contest winner: NPC_1819 new HEAD_OF_STATE: NPC_1819
    ```
- **สาเหตุรากเหง้า (Root Cause):**
  1. `runPartyMonthlyCycleV260` (บรรทัด `35628`) เรียก `runNoConfidenceV260` ให้ **ทุกรัฐที่ไม่ใช่เผด็จการ** (`if (!isAuthRegimeV260(st))`) โดยไม่กรอง `executiveType === 'PRESIDENTIAL'` (14 รัฐทั่วโลก) ออก ทั้งที่ในระบบประธานาธิบดี สภาไม่สามารถลงมติไม่ไว้วางใจปลดประธานาธิบดีได้
  2. เมื่อ `runNoConfidenceV260` สุ่มได้ `NEW_COALITION` (60%) โค้ดเรียก `formGovernmentV260(world, st, altSorted, rng)` ซึ่งใน `formGovernmentV260` (บรรทัด `33194-33237`) จะรันการเลือกตั้งประธานาธิบดีรอบสอง (Runoff) ใหม่บน `altSorted` (ที่ตัดพรรค `defectParty` ออกไปแล้ว) และแต่งตั้ง `HEAD_OF_STATE` คนใหม่ทันทีโดยไม่มีการเลือกตั้งระดับชาติ
  3. เมื่อรัฐบาลเป็นรัฐบาลพรรคเดียว (`coal.partyIds.length === 1`) บรรทัด `33780-33781` ใช้ fallback `activeLegal.find((p) => p.id !== rulingParty.id)` ทำให้ระบบหยิบ **พรรคฝ่ายค้าน** มาเป็น `defectParty` แล้วเขียนข่าว Chronicle ว่ารัฐบาลผสมล่มเพราะพรรคฝ่ายค้านถอนตัวจากการร่วมรัฐบาล
  4. ใน `resolveLeadershipContestV260` (บรรทัด `32874`) เงื่อนไข `(st.regimeCategory !== 'Constitutional_Monarchy' && st.positions.HEAD_OF_STATE === oldLeaderId)` ทำให้เมื่อพรรครัฐบาลในระบอบ `PRESIDENTIAL` / `SEMI_PRESIDENTIAL` เปลี่ยนหัวหน้าพรรคภายใน หัวหน้าพรรคคนใหม่จะยึดตำแหน่งประธานาธิบดี (`HEAD_OF_STATE`) ไปโดยอัตโนมัติ
- **แนวทางแก้ไข (Fix Recommendation):**
  1. ใน `runPartyMonthlyCycleV260` (บรรทัด `35628`) และ `runNoConfidenceV260` ให้จำกัดการลงมติไม่ไว้วางใจเฉพาะ `PARLIAMENTARY`, `MONARCH_WITH_PARLIAMENT`, และ `SEMI_PRESIDENTIAL` (เฉพาะฝ่ายนายกรัฐมนตรี) และห้าม `formGovernmentV260` รัน Presidential Runoff หรือเปลี่ยน `HEAD_OF_STATE` เมื่อถูกเรียกจาก `runNoConfidenceV260` (ส่ง flag `{ parliamentaryOnly: true }`)
  2. หาก `coal.partyIds.length <= 1` ห้ามสร้างข่าว "พรรคร่วมถอนตัว" และห้ามหยิบพรรคฝ่ายค้านเป็น `defectParty` — ให้ใช้เส้นทาง "รัฐบาลเสียงข้างมากเผชิญญัตติไม่ไว้วางใจ/ยุบสภา" แทน
  3. ใน `resolveLeadershipContestV260` (บรรทัด `32874`) เปลี่ยนเงื่อนไขให้เปลี่ยน `HEAD_OF_STATE` เฉพาะเมื่อ `execType === 'PARLIAMENTARY' || execType === 'ONE_PARTY_STATE' || execType === 'JUNTA_COUNCIL'` เท่านั้น (ห้ามปลดประธานาธิบดีที่มาจากการเลือกตั้งโดยตรงใน `PRESIDENTIAL`/`SEMI_PRESIDENTIAL`)

---

### `R2W2-05-02` — ซอมบี้ประมุขรัฐและรัฐมนตรีซ้อนตำแหน่งหลังเลือกตั้ง: `formGovernmentV260` เรียก `promoteNPC` โดยไม่ลดตำแหน่งผู้ดำรงตำแหน่งเดิม

**ระดับความรุนแรง:** P0

- **ตำแหน่งโค้ดและฟังก์ชัน:**
  - `formGovernmentV260` (`src/engine.js:33319-33397`)
  - `resolveLeadershipContestV260` (`src/engine.js:32870-32878`)
  - `promoteNPC` (`src/engine.js:2583-2598`)
- **หลักฐานจาก Node.js Probe:**
  - **Probe 3 (เลือกตั้ง `US` เพียง 1 ครั้ง):**
    ```text
    US execType: PRESIDENTIAL oldHead: NPC_1020 newHead: NPC_1021
    Alive NPCs with positionId===HEAD_OF_STATE in US: [ 'NPC_1020:Carter Parker', 'NPC_1021:Benjamin Baker' ]
    Alive NPCs with positionId===FINANCE_MINISTER in US: [ 'NPC_1024:Preston Scott', 'NPC_1027:Joseph Harris' ]
    ```
  - **ผลรัน Simulation 5 ปี (1,825 ticks, seed `202611717`):**
    ```text
    States with >1 HEAD_OF_STATE: 15 (ME:2, SG:2, TR:2, BR:2, PH:2, FR:2, ET:3, AT:2, RO:2, IE:2)
    States with >1 PRIME_MINISTER: 2 (CN:4, FR:3)
    States with >1 FINANCE_MINISTER: 21 (US:2, JP:2, ME:2, MM:2, KR:2, AU:2, MY:2, SA:3, DE:2, PL:2)
    ```
- **สาเหตุรากเหง้า (Root Cause):**
  1. `promoteNPC(world, npc, newPosId)` (บรรทัด `2583-2598`) อัปเดตเฉพาะตัวแปรของ `npc` คนใหม่ (`positionId`, `positionTitle`, `tier`, `authority`) **โดยไม่ได้ปลด/ลดตำแหน่งผู้ที่ถือ `st.positions[newPosId]` คนเดิม**
  2. ใน `formGovernmentV260` มีการลดตำแหน่ง `oldHead` เฉพาะสาขา `else` (`PARLIAMENTARY`, บรรทัด `33365-33369`) แต่ **ลืมลดตำแหน่งผู้ดำรงตำแหน่งเดิม** ใน:
     - `PRIME_MINISTER` (บรรทัด `33319-33322`)
     - `SEMI_PRESIDENTIAL` `HEAD_OF_STATE` (บรรทัด `33331-33334`)
     - `PRESIDENTIAL` `HEAD_OF_STATE` (บรรทัด `33357-33360`)
     - รัฐมนตรีทั้ง 6 กระทรวง (`FINANCE_MINISTER`, `DEFENSE_MINISTER`, `FOREIGN_MINISTER`, `INTERIOR_MINISTER`, `INDUSTRY_MINISTER`, `DEPUTY_MINISTER`/`INTELLIGENCE_CHIEF`, บรรทัด `33383-33397`)
  3. ส่งผลให้หลังการเลือกตั้งทุกรอบ อดีตประธานาธิบดี นายกรัฐมนตรี และรัฐมนตรี ยังคงถือ `positionId`, `tier = 5`, `authority = 95+` ค้างอยู่ซ้อนกับรัฐบาลชุดใหม่ ทำให้ระบบคำนวณอิทธิพล การสืบสวนข่าวฉาว และ UI รายชื่อคณะรัฐมนตรีแสดงผู้นำซ้ำซ้อนหลายสิบคนทั่วโลก
- **แนวทางแก้ไข (Fix Recommendation):**
  - สร้าง helper `assignStatePositionV260(world, st, roleKey, newNpc)` ที่ตรวจสอบ `oldNpc = st.positions[roleKey] ? world.npcs[st.positions[roleKey]] : null` หาก `oldNpc && oldNpc.id !== newNpc.id && oldNpc.positionId === roleKey` ให้ลดตำแหน่งเป็น `MP_LEGISLATOR` (หรือ `SENIOR_OFFICIAL`) พร้อมปรับ `tier`/`authority` ก่อนเรียก `promoteNPC(world, newNpc, roleKey)` และใช้งานทุกจุดใน `formGovernmentV260` และ `resolveLeadershipContestV260`

---

### `R2W2-05-03` — ผู้นำฝ่ายค้าน (`OPPOSITION_LEADER`) ซ้อนทับตำแหน่งคณะรัฐมนตรี/ประมุขรัฐใน 22 รัฐ และตั้งพรรครัฐบาล/`COALITION_PARTNER` เป็น `oppositionLeaderPartyId`

**ระดับความรุนแรง:** P0

- **ตำแหน่งโค้ดและฟังก์ชัน:**
  - `syncLegacyPoliticsV260` (`src/engine.js:31347-31353`, `31400-31416`)
- **หลักฐานจาก Node.js Probe:**
  - **Day 0 (Initial World):**
    ```text
    Day 0 oppIsCoalitionOrRuling: [
      'CN(One_Party): opp=PTY_16(COALITION_PARTNER)',
      'VN(One_Party): opp=PTY_39(COALITION_PARTNER)',
      'LA(Military_Junta): opp=PTY_303(RULING)'
    ]
    ```
  - **ผลรัน Simulation 5 ปี (1,825 ticks):**
    ```text
    oppIsRulingPartyItself: [ 'LA:PTY_303', 'ST_205:PTY_688' ]
    oppLeaderAlsoHoldsCabinetRole (22 states): [
      'US:NPC_1023(LOGISTICS_CHIEF)', 'RU:NPC_1235(FINANCE_MINISTER)',
      'IN:NPC_1122(LOGISTICS_CHIEF)', 'VN:NPC_1161(FINANCE_MINISTER)',
      'ID:NPC_1165(LOGISTICS_CHIEF)', 'SG:NPC_1174(SUPREME_COMMANDER)',
      'KR:NPC_1179(SUPREME_COMMANDER)', 'AU:NPC_2310(SUPREME_COMMANDER)',
      'EG:NPC_1198(DEFENSE_MINISTER)', 'BR:NPC_1205(LOGISTICS_CHIEF)',
      'PL:NPC_1383(INTERIOR_MINISTER)', 'NO:NPC_3357(DEPUTY_MINISTER)',
      'GR:NPC_1285(INDUSTRY_MINISTER)', 'PT:NPC_3378(INTELLIGENCE_CHIEF)',
      'UA:NPC_3390(FOREIGN_MINISTER)', 'KZ:NPC_3704(HEAD_OF_STATE+PRIME_MINISTER)',
      'MN:NPC_3729(NAVY_CHIEF)', 'KP:NPC_3400(DEPUTY_MINISTER)',
      'IQ:NPC_3413(INTERIOR_MINISTER)', 'CD:NPC_3814(AIR_FORCE_CHIEF)',
      'SN:NPC_3440(DEPUTY_MINISTER)', 'PE:NPC_3471(FOREIGN_MINISTER)'
    ]
    ```
- **สาเหตุรากเหง้า (Root Cause):**
  1. บรรทัด `31350`: `const mainOppParty = oppParties[0] || activeParties.find((p) => p.id !== (rulingParty && rulingParty.id)) || rulingParty;` — เมื่อรัฐไม่มีพรรคฝ่ายค้านแท้จริง (เช่น `One_Party` ที่พรรคอื่นเป็น `COALITION_PARTNER` ทั้งหมด หรือรัฐที่มีพรรคเดียวอย่าง `LA`) โค้ด fallback ไปหยิบ **`COALITION_PARTNER`** หรือ **`rulingParty` เอง** มาเป็น `oppositionLeaderPartyId`
  2. บรรทัด `31409-31415` ตั้ง `st.positions.OPPOSITION_LEADER = mainOppParty.leaderId` โดย **ไม่ได้ตรวจสอบว่า `mainOppParty.leaderId` ดำรงตำแหน่งคณะรัฐมนตรี ผบ.เหล่าทัพ หรือแม้แต่ `HEAD_OF_STATE`/`PRIME_MINISTER` อยู่แล้วหรือไม่** (ตรวจสอบ `heldCabinetRoleO` เฉพาะเพื่อไม่เขียนทับ `oLdr.positionId` แต่ยังคงยัด ID คนนั้นเข้า `st.positions.OPPOSITION_LEADER` อยู่ดี!) ทำให้เกิดกรณีสุดโต่งอย่าง `KZ:NPC_3704` ที่เป็นทั้ง `HEAD_OF_STATE`, `PRIME_MINISTER`, และ `OPPOSITION_LEADER` พร้อมกัน
- **แนวทางแก้ไข (Fix Recommendation):**
  1. ลบ fallback `|| activeParties.find(...) || rulingParty` ที่บรรทัด `31350` — หาก `oppParties` (เฉพาะพรรคถูกกฎหมายที่ `status === 'OPPOSITION'`) ว่างเปล่า ให้ตั้ง `st.partySystemV260.oppositionLeaderPartyId = null` และ `st.positions.OPPOSITION_LEADER = null`
  2. ก่อนตั้ง `st.positions.OPPOSITION_LEADER = oLdr.id` ให้ตรวจสอบว่า `oLdr.id` ไม่ได้ดำรงตำแหน่ง `HEAD_OF_STATE`, `PRIME_MINISTER`, รัฐมนตรี หรือ ผบ.เหล่าทัพ (หากหัวหน้าพรรคฝ่ายค้านดันถือตำแหน่งรัฐบาล/ทหารอยู่ ให้ปลดออกจากตำแหน่งฝ่ายบริหารก่อน หรือเลือก `mainOppParty.deputyId` แทน)

---

### `R2W2-05-04` — Link 14 (`applyLinkPartyDynasticSuccessionV260`) สาขาพิธีเสกสมรสราชวงศ์เป็น Dead Code 100% จาก Schema Mismatch (`m.isRoyal`/`m.stateA`/`m.stateB`)

**ระดับความรุนแรง:** P1

- **ตำแหน่งโค้ดและฟังก์ชัน:**
  - `applyLinkPartyDynasticSuccessionV260` (`src/engine.js:34890-34905`)
  - `world.kinV250.marriages` creation (`src/engine.js:25196-25208`, `25962-25970`)
- **หลักฐานจาก Node.js Probe:**
  - **Schema จริงของ `world.kinV250.marriages[0]`:**
    ```json
    {
      "id": "MAR_286", "year": 2026, "tick": 0,
      "npcAId": "NPC_1101", "npcBId": null,
      "houseAId": "JP_Sasaki", "houseBId": "JP_Fujii",
      "stateAId": "JP", "stateBId": "JP",
      "kind": "BOOTSTRAP_ALLIANCE"
    }
    ```
  - **ผลรัน Simulation 5 ปี (1,825 ticks):**
    ```text
    Total marriages: 150, cross-state (stateAId!==stateBId): 5, matched by Link 14 (isRoyal || stateA!==stateB): 0
    ```
- **สาเหตุรากเหง้า (Root Cause):**
  - `applyLinkPartyDynasticSuccessionV260` บรรทัด `34895-34896` เขียนว่า:
    ```js
    if (m.isRoyal || (m.stateA && m.stateB && m.stateA !== m.stateB)) {
      [m.stateA, m.stateB].filter(Boolean).forEach((stId) => { ... });
    }
    ```
  - แต่โครงสร้างข้อมูลจริงในระบบเครือญาติ (`kinV250.marriages`, บรรทัด `25196` และ `25966`) ใช้คีย์ชื่อ **`stateAId`**, **`stateBId`**, **`houseAId`**, **`houseBId`**, และ **`kind`** (`'CROSS_STATE'` / `'DOMESTIC_POLITICAL'` / `'BOOTSTRAP_ALLIANCE'`) และไม่เคยมีฟิลด์ `isRoyal`, `stateA`, หรือ `stateB` เลย ส่งผลให้สาขาการแต่งงานราชวงศ์/ข้ามรัฐใน Link 14 ไม่เคยทำงานเลยแม้แต่ครั้งเดียว (0/150) และเป็นต้นเหตุหลักที่ทำให้ `count === 0` ยิงแทบทุกเดือน
- **แนวทางแก้ไข (Fix Recommendation):**
  - แก้บรรทัด `34895-34896` ให้ใช้ `const stA = m.stateAId || m.stateA; const stB = m.stateBId || m.stateB;` และตรวจราชวงศ์จาก `world.kinV250?.houses?.[m.houseAId]?.type === 'ROYAL' || world.kinV250?.houses?.[m.houseBId]?.type === 'ROYAL' || m.kind === 'CROSS_STATE' || (stA && stB && stA !== stB)`

---

### `R2W2-05-05` — Hung Parliament ไม่มีเกณฑ์ความเข้ากันได้ทางอุดมการณ์ (`formGovernmentV260` บังคับจับขั้วศัตรูสุดขั้วร่วมรัฐบาลเสมอ ไม่มี Deadlock/Minority Government)

**ระดับความรุนแรง:** P1

- **ตำแหน่งโค้ดและฟังก์ชัน:**
  - `formGovernmentV260` (`src/engine.js:33239-33267`)
  - `runNoConfidenceV260` (`src/engine.js:33811-33818`)
- **หลักฐานจาก Node.js Probe:**
  - **Probe 1 (`DE` `PARLIAMENTARY`, สภาแขวนไม่มีพรรคใดเกิน 50%, อุดมการณ์ตรงข้ามสุดขั้ว):**
    ```text
    DE execType: PARLIAMENTARY axisDist(p0,p1): 75
    Formed coalition parties: [
      'PTY_134(COMMUNIST_REVOLUTIONARY, seats=180)',
      'PTY_136(BUSINESS_TECHNOCRAT, seats=150)'
    ]
    Coalition stability: 25 coalitionSeats: 330 / 500
    ```
- **สาเหตุรากเหง้า (Root Cause):**
  1. ใน `formGovernmentV260` (บรรทัด `33260-33265`) ลูปจัดตั้งรัฐบาลผสมเพิ่มพรรคร่วมไปเรื่อยๆ จนกว่า `seatsSum > totalSeats / 2` **โดยไม่มีเงื่อนไขขั้นต่ำของ `compat`** (เช่น `compat >= 35`) แม้พรรคที่จับคู่จะมี `compat = 10` (อุดมการณ์ตรงข้ามสุดขั้วหรือเพิ่งแยกพรรคกันมาด้วย `hostilePenalty = 20`) ระบบก็ยังบังคับตั้งรัฐบาลผสมทันทีโดยไม่มีวันเกิดสภาแขวน (Hung Parliament Deadlock) หรือรัฐบาลเสียงข้างน้อย (Minority Government) ในวันเลือกตั้ง
  2. เมื่อถูกเรียกจาก `runNoConfidenceV260` สาขา `NEW_COALITION` (บรรทัด `33813-33817`) ซึ่งตัด `defectParty` ออกไป หากที่นั่งของพรรคที่เหลือรวมกันไม่ถึง 50% `formGovernmentV260` จะกวาดทุกพรรคที่เหลือเข้ามาร่วมรัฐบาลจนไม่เหลือฝ่ายค้านอื่น แต่ยังคงประกาศข่าว `GOVERNMENT_FORMED` โดยไม่ได้ติดธง `isMinorityGovernment` หรือลดความเสถียรภาพตามสภาพสภาแขวน
- **แนวทางแก้ไข (Fix Recommendation):**
  1. เพิ่มเกณฑ์ความเข้ากันได้ขั้นต่ำใน `formGovernmentV260` (เช่น กรอง `scoredPartners.filter((x) => x.compat >= 35)`) หากแกนนำพรรคอันดับ 1 ตั้งเสียงข้างมากไม่ได้ ให้เปิดโอกาสพรรคอันดับ 2 เป็น `formateur` สำรอง และหากยังตั้งเสียงข้างมากไม่ได้อีก ให้จัดตั้ง **รัฐบาลเสียงข้างน้อย (`isMinorityGovernment: true`, `coalitionStability = clamp(32..48)`)** หรือประกาศ **Hung Parliament Deadlock** ที่มีโอกาสยุบสภาเลือกตั้งใหม่
  2. บันทึกฟิลด์ `coalRec.isMinority = coalSeatsTotal <= totalSeats / 2` เพื่อสะท้อนผลใน `computeBillSupportV260` และ Chronicle

---

### `R2W2-05-06` — Link 9 (`applyLinkPartyScandalsCourtsV260`) แช่แข็งการลดลงของ `scandalLoad` ทั้งโลกถึง 73.8% ของเวลาทั้งหมดเพราะซ่อน Decay ไว้ใน `if (count === 0)`

**ระดับความรุนแรง:** P1

- **ตำแหน่งโค้ดและฟังก์ชัน:**
  - `applyLinkPartyScandalsCourtsV260` (`src/engine.js:34584-34625`)
- **หลักฐานจาก Node.js Probe:**
  - **ผลรัน Simulation 5 ปี (1,825 ticks, 61 เดือน):**
    ```text
    Months elapsed: 61, months where scandalLoad actually decayed: 16
    Parties with scandalLoad > 0 at Year +5: 62, avg=27.8, max=100
    ```
- **สาเหตุรากเหง้า (Root Cause):**
  - บรรทัด `34608-34611`: หากมีคดีฉาวที่เปิดอยู่ **เพียง 1 คดีในรัฐใดก็ได้จาก 60 รัฐ** ที่ผู้สืบสวนกับผู้ต้องหาอยู่คนละพรรค โค้ดจะสั่ง `count++` ทุกเดือน
  - บรรทัด `34614`: โค้ดลดภาระข่าวฉาว (`p.scandalLoad -= 1.5`) ถูกวางไว้ในบล็อก **`if (count === 0)`** ส่งผลให้ตราบใดที่มีคดีฉาวระดับโลกเปิดอยู่แค่ 1 คดี `scandalLoad` ของ **ทุกพรรคในอีก 59 ประเทศที่ไม่มีข่าวฉาวเลยจะถูกแช่แข็งไม่ลดลงเลย** (จากการรัน 5 ปี ถูกแช่แข็งถึง `45/61` เดือน = `73.8%`) ทำให้พรรคที่เคยมีคดีฉาวในอดีตติดโทษ `-0.35 * scandalLoad` ไปตลอดกาล
- **แนวทางแก้ไข (Fix Recommendation):**
  - ย้ายลูป decay `p.scandalLoad` ออกมานอก `if (count === 0)` ให้ทำงานทุกเดือนสำหรับทุกพรรคที่ **ไม่มีคดีฉาว active อยู่ในขณะนั้น** (เช่นลด `-1.5/เดือน` อย่างอิสระต่อพรรค ไม่ผูกกับสถานะคดีของรัฐอื่น)

---

### `R2W2-05-07` — ช่องโหว่ `mergePartiesV260`: ทิ้ง NPC ชี้ไปพรรคที่ถูกลบเมื่อสมาชิกรวม `> 60`, ไม่มี Guard กันควบรวมพรรค `RULING`/`BANNED`, และทิ้ง Dangling `coal.pmPartyId` / `coal.partyIds`

**ระดับความรุนแรง:** P1

- **ตำแหน่งโค้ดและฟังก์ชัน:**
  - `mergePartiesV260` (`src/engine.js:32509-32598`)
  - `archiveDissolvedPartyV260` (`src/engine.js:32130-32153`)
- **หลักฐานจาก Node.js Probe:**
  - **Probe 4 (`FR` ควบรวม `RULING` `PTY_127` เข้ากับ `OPPOSITION` `PTY_128` โดยสมาชิกรวม 70 คน):**
    ```text
    Merged RULING(pA=PTY_127) into OPP(pB=PTY_128): ok= true
    Primary status after merge: RULING seats: 296
    NPCs still pointing to DISSOLVED party PTY_127 : 3
    Coalition pmPartyId: PTY_127 (exists? false ) partyIds: [ 'PTY_127', 'PTY_130' ]
    ```
- **สาเหตุรากเหง้า (Root Cause):**
  1. บรรทัด `32526` ตัดรายชื่อสมาชิก `primary.memberIds = combinedMembers.slice(0, 60)` แล้วบรรทัด `32573` ล้าง `secondary.memberIds = []` **ก่อนเรียก `archiveDissolvedPartyV260(world, secondary)`** ทำให้ NPC ที่ถูกตัดทิ้งตั้งแต่ index `60` ขึ้นไป (ที่มาจาก `secondary`) ไม่ถูกอัปเดต `partyId` เป็น `primary.id` และไม่ถูกเคลียร์เป็น `null` ใน `archiveDissolvedPartyV260` จึงค้าง `n.partyId = secondary.id` (พรรคที่ถูกลบไปแล้ว) ถาวร
  2. `mergePartiesV260` ไม่มีการตรวจสอบสถานะพรรค (`BANNED`, `UNDERGROUND`, `EXILE`, `DISSOLVED`) และหาก `secondary` เป็นพรรครัฐบาลหรือพรรคร่วมรัฐบาล ทั้ง `mergePartiesV260` และ `archiveDissolvedPartyV260` **ไม่ได้อัปเดต `world.partyV260.coalitions`** ทำให้ `coal.pmPartyId` และ `coal.partyIds` ชี้ไปที่ ID พรรคที่ถูกลบไปแล้ว
- **แนวทางแก้ไข (Fix Recommendation):**
  1. ใน `mergePartiesV260` ห้ามควบรวมพรรคที่ `status` เป็น `DISSOLVED`, `BANNED`, `EXILE` (หรือต้องตรงสถานะถูกกฎหมายเหมือนกัน) และหาก `combinedMembers.length > 60` ให้ตั้งค่า `n.partyId = null; n.partyRole = 'INDEPENDENT'` ให้กับ NPC ส่วนที่ถูกตัดเกิน 60 คนก่อนล้าง `secondary.memberIds`
  2. ใน `mergePartiesV260` และ `archiveDissolvedPartyV260` ให้อัปเดต `world.partyV260.coalitions`: แทนที่ `secondary.id` ด้วย `primary.id` ใน `coal.partyIds` (แบบไม่ซ้ำ) และอัปเดต `coal.pmPartyId` หาก `secondary` เคยเป็นพรรคแกนนำ (หรือลบออกหากถูกยุบพรรค)

---

### `R2W2-05-08` — ช่องโหว่ `banPartyV260` / `unbanPartyV260` / `splitPartyV260`: แบนพรรครัฐบาลแล้วหัวหน้าพรรคยังเป็นนายกฯ, `unbanPartyV260` ลดชั้นพรรครัฐบาลเป็นฝ่ายค้าน, และ `splitPartyV260` ฟอกพรรคถูกแบนเป็นพรรคถูกกฎหมาย

**ระดับความรุนแรง:** P1

- **ตำแหน่งโค้ดและฟังก์ชัน:**
  - `banPartyV260` (`src/engine.js:32601-32691`)
  - `unbanPartyV260` (`src/engine.js:32693-32730`)
  - `splitPartyV260` (`src/engine.js:32391-32506`)
- **หลักฐานจาก Node.js Probe:**
  - **Probe 5 (`JP` แบนพรรครัฐบาล `PTY_20` แล้วเรียก `unbanPartyV260` ใส่พรรครัฐบาลใหม่ `PTY_21`):**
    ```text
    After banning RULING party PTY_20 : status= BANNED new rulingPartyId= PTY_21
    st.positions.PRIME_MINISTER still banned party leader?: true leaderId= NPC_1953
    coal.pmPartyId still banned party?: true
    After unbanPartyV260 on LEGAL RULING party PTY_21 : status= OPPOSITION
    ```
  - **Probe 6 (`GB` แยกพรรคที่ถูกแบน `status = 'BANNED'` และมีรองหัวหน้าพรรคเสียชีวิตแล้ว):**
    ```text
    Split BANNED party with DEAD deputy -> ok: true child status: OPPOSITION child leaderId: NPC_1267 alive?: true
    ```
- **สาเหตุรากเหง้า (Root Cause):**
  1. `banPartyV260` ไม่ตรวจว่าพรรคเป็น `RULING`, เป็นพรรคถูกกฎหมายสุดท้ายของรัฐ, หรือถูกแบนอยู่แล้ว — เมื่อแบนพรรค `RULING` โค้ดไม่ได้ปลดหัวหน้าพรรคจาก `PRIME_MINISTER`/`HEAD_OF_STATE` และไม่อัปเดต `coal.pmPartyId`
  2. `unbanPartyV260` (บรรทัด `32700`) ไม่ตรวจ `if (party.status !== 'BANNED' && party.status !== 'UNDERGROUND') return ...` ทำให้การเรียกกับพรรคที่ถูกกฎหมายอยู่แล้วไปเขียนทับ `party.status = 'OPPOSITION'` ทันที และไม่ได้เรียก `syncLegacyPoliticsV260(world, party.stateId)`
  3. `splitPartyV260` (บรรทัด `32411-32416`, `32436`) ไม่ตรวจว่า `parent.status` เป็น `BANNED`/`EXILE` (บรรทัด `32436` เช็คเฉพาะ `parent.status === 'UNDERGROUND'` ทำให้พรรค `BANNED` ที่แยกตัวกลายเป็นพรรคลูกสถานะ `OPPOSITION` ถูกกฎหมายทันที!) และไม่กรอง `alive && !retired` ตอนเลือก `splitterId` ทำให้ชื่อคนตายหลุดไปอยู่ใน Chronicle ก่อตั้งพรรคก่อนที่ `syncLegacyPoliticsV260` จะมาแก้ทีหลัง
- **แนวทางแก้ไข (Fix Recommendation):**
  1. ใน `banPartyV260`: ปฏิเสธหากพรรคถูก `BANNED`/`UNDERGROUND` อยู่แล้ว หรือเป็นพรรคถูกกฎหมายพรรคสุดท้ายของรัฐ; หากแบนพรรค `RULING` ให้สั่งยุบรัฐบาล/เรียก `formGovernmentV260` ใหม่เพื่อเปลี่ยน `PRIME_MINISTER` และ `coal.pmPartyId`
  2. ใน `unbanPartyV260`: เพิ่ม guard `if (party.status !== 'BANNED' && party.status !== 'UNDERGROUND') return { ok: false, reason: 'พรรคไม่ได้ถูกแบน' };` และเรียก `syncLegacyPoliticsV260(world, party.stateId)` ท้ายฟังก์ชัน
  3. ใน `splitPartyV260`: ปฏิเสธการแยกพรรคหาก `parent.status === 'BANNED' || parent.status === 'EXILE'`, เพิ่มการตรวจ worldwide cap (`420`), และกรอง `splitterId` ด้วย `n && n.alive && !n.retired && n.id !== st.positions?.HEAD_OF_STATE`

---

### `R2W2-05-09` — Link 11 (`applyLinkPartyCitiesGovernorsV260`) ปล่อยให้ 14 เมืองถูกปกครองโดยพรรค `UNDERGROUND`/`EXILE` และพรรคต่างชาติหลังเมืองถูกยึดครอง

**ระดับความรุนแรง:** P1

- **ตำแหน่งโค้ดและฟังก์ชัน:**
  - `applyLinkPartyCitiesGovernorsV260` (`src/engine.js:34651-34681`)
- **หลักฐานจาก Node.js Probe:**
  - **ผลรัน Simulation 5 ปี (1,825 ticks):**
    ```text
    Cities with BANNED/UNDERGROUND/EXILE governorPartyId: 14 [
      'CITY_GB_POR(CN):PTY_67(EXILE)',
      'CITY_GB_BRS(PK):PTY_67(EXILE)',
      'CITY_GB_BFS(GB):PTY_67(EXILE)',
      'CITY_PH_DVO(PH):PTY_90(UNDERGROUND)',
      'CITY_PH_ILO(PH):PTY_90(UNDERGROUND)',
      'CITY_IL_JRS(IL):PTY_118(UNDERGROUND)',
      'CITY_IL_TLV(IL):PTY_118(UNDERGROUND)',
      'CITY_IL_HFA(IL):PTY_121(UNDERGROUND)'
    ]
    ```
- **สาเหตุรากเหง้า (Root Cause):**
  - บรรทัด `34663` ตรวจสอบความถูกต้องของ `govParty` เพียงเงื่อนไขเดียวคือ `if (!govParty || govParty.status === 'DISSOLVED')`
  - โค้ด **ไม่ได้ตรวจสอบ `govParty.stateId !== city.stateId`** (กรณีเมืองถูกยึดครอง/โอนเปลี่ยนรัฐ เช่น เมืองพอร์ตสมัทและบริสตอลของอังกฤษที่ถูกจีนและปากีสถานยึดไป ยังคงผูกกับพรรคพลัดถิ่นอังกฤษ `PTY_67`) และ **ไม่ได้ตรวจสอบ `govParty.status === 'BANNED' || govParty.status === 'UNDERGROUND' || govParty.status === 'EXILE'`** ทำให้พรรคใต้ดินและพรรคพลัดถิ่นยังคงครองตำแหน่งพรรคผู้ว่าราชการเมืองและคำนวณ `localSupportPct` ของรัฐใหม่
- **แนวทางแก้ไข (Fix Recommendation):**
  - แก้เงื่อนไขบรรทัด `34663` เป็น:
    ```js
    if (!govParty || govParty.stateId !== city.stateId || ['DISSOLVED', 'BANNED', 'UNDERGROUND', 'EXILE'].includes(govParty.status))
    ```
    เพื่อมอบหมาย `governorPartyId` ใหม่จากพรรคถูกกฎหมายของ `city.stateId` ปัจจุบัน

---

### `R2W2-05-10` — ความล้มเหลวของ Vote-Share Normalization (`sum !== 100%`) ใน `computeSoftmaxVotesV260` และสาขา `MANAGED` + การยุบพรรค `< 1%` หลังเลือกตั้งทำลายเงื่อนไข `eligible.length > 3`

**ระดับความรุนแรง:** P1

- **ตำแหน่งโค้ดและฟังก์ชัน:**
  - `computeSoftmaxVotesV260` (`src/engine.js:33135-33154`)
  - `runNationalElectionV260` (`src/engine.js:33520-33528`, `33637-33653`)
- **หลักฐานจาก Node.js Probe:**
  - **Probe `computeSoftmaxVotesV260` (5,000 กรณีสุ่ม):**
    ```text
    { n: 2, sum: 100.01, votes: [ 100, 0.01 ] }
    { n: 4, sum: 100.01, votes: [ 0.07, 0.05, 99.88, 0.01 ] }
    { n: 9, sum: 100.01, votes: [ 0, 0.91, 0, 0.02, 0, 0.13, 27, 71.94, 0.01 ] }
    ```
  - **Probe 10 (`RU` `MANAGED` & `SE` `< 1%` post-election dissolution):**
    ```text
    RU MANAGED election results: [ 95.5, 4.47, 0.01, 0.01, 0.01, 0.01 ] SUM = 100.01
    SE started with 4 eligible parties; after election remaining legal parties: 1 (violates eligible.length > 3 guard!), remaining voteShare sum: 99.99
    ```
- **สาเหตุรากเหง้า (Root Cause):**
  1. ใน `computeSoftmaxVotesV260` (บรรทัด `33145-33147`) เมื่อพรรคก่อนหน้าปัดทศนิยมรวมได้ `100.00` (เช่น `[100]` หรือ `[0.07, 0.05, 99.88]`) พรรคสุดท้ายจะได้ `last = 0` แล้วถูก `Math.max(0.01, last)` ดันขึ้นเป็น `0.01` ทำให้ผลรวมพุ่งเป็น **`100.01%`** (และในกรณีหลายพรรคอาจเกินได้มากกว่านั้น)
  2. ในสาขา `MANAGED` ของ `runNationalElectionV260` (บรรทัด `33524-33526`) โค้ดบวก `used = +(used + sh).toFixed(2)` ด้วยค่า `sh` ดิบที่ยังไม่ผ่าน `Math.max(0.01, sh)` ทำให้ทุกพรรคที่ได้ `0.00` ถูกดันเป็น `0.01` โดยไม่หักออกจาก `rem` ส่งผลให้ผลรวมเกิน `100.00%`
  3. ในช่วงหลังเลือกตั้ง (บรรทัด `33637-33650`) เงื่อนไข `if (p._sub1PctStreakV260 >= 2 && eligible.length > 3)` **ไม่เคยลดตัวนับจำนวนพรรคที่เหลืออยู่** ภายใน `eligible.forEach(...)` ทำให้หากรัฐมี 4 พรรคและมี 3 พรรคได้ `< 1%` ครบ 2 ครั้ง ระบบจะยุบทั้ง 3 พรรคจนรัฐเหลือเพียง **1 พรรค** (ฝ่าฝืนเจตนาที่ต้องการคงไว้ขั้นต่ำ 3 พรรค) และไม่ normalize `voteShare` หลังยุบพรรค
- **แนวทางแก้ไข (Fix Recommendation):**
  1. ใน `computeSoftmaxVotesV260` และสาขา `MANAGED` ให้คำนวณด้วย **Largest Remainder Method ที่ความละเอียด 0.01%** (หน่วย integer `10000` basis points) หรือหักส่วนเกินจากพรรคที่ได้คะแนนสูงสุด เพื่อให้รับประกัน `sum(votePct) === 100.00` ทุกอินพุต
  2. ในบรรทัด `33639` ให้ใช้ตัวแปร `let remainingLegal = eligible.length;` และลด `remainingLegal--` ทุกครั้งที่ยุบพรรค พร้อมกันการยุบพรรคที่เป็น `RULING`/`COALITION_PARTNER`

---

### `R2W2-05-11` — Election Scheduling Drift: เลือกตั้งตามวาระไม่บันทึก `_lastSnapElectionTickV260` ทำให้เกิดเลือกตั้งซ้ำ 2 ครั้งในปีเดียวกัน + วาระ `termYears` ขัดแย้งระหว่าง 4 กับ 5 ปี

**ระดับความรุนแรง:** P2

- **ตำแหน่งโค้ดและฟังก์ชัน:**
  - `runNationalElectionV260` (`src/engine.js:33493`, `33563-33565`)
  - `runNoConfidenceV260` (`src/engine.js:33808`, `33827-33847`)
  - `runInternalPoliticsAndFactionsCycle` (`src/engine.js:9502-9510`)
- **หลักฐานจาก Node.js Probe:**
  - **ผลรัน Simulation 5 ปี (1,825 ticks):**
    ```text
    Total elections: 53
    States with >=2 elections in 5 years: 1
      ME (PARLIAMENTARY): years=2030,2030, gaps=0, dayOfYears=29,206
    ```
- **สาเหตุรากเหง้า (Root Cause):**
  1. `runNoConfidenceV260` (บรรทัด `33808`) ใช้ `canSnap = (world.tick - (st._lastSnapElectionTickV260 || -9999)) >= 540` เพื่อป้องกันการเลือกตั้งถี่เกิน 18 เดือน แต่ `runNationalElectionV260` **ไม่เคยอัปเดต `st._lastSnapElectionTickV260`** (หรือ `st._lastElectionTickV260`) เมื่อเกิดการเลือกตั้งตามวาระ ส่งผลให้รัฐบาลที่เพิ่งชนะเลือกตั้งตามวาระ (เช่น `ME` วันที่ 29 ปี 2030) สามารถถูกยุบสภาเลือกตั้งใหม่ได้ทันทีในอีกไม่กี่เดือนต่อมา (วันที่ 206 ปี 2030 ห่างกันเพียง 177 วัน)
  2. สูตรวาระการเลือกตั้งไม่สอดคล้องกันข้ามจุด: `runNationalElectionV260` (บรรทัด `33563`) ใช้ `4 + (hashStr(st.id) % 2)` (4 หรือ 5 ปี) ขณะที่สาขา `APPOINTED` (บรรทัด `33493`) และ V200 (บรรทัด `9503`, `9509`) ใช้ `+ 4` ตายตัว
- **แนวทางแก้ไข (Fix Recommendation):**
  - บันทึก `st._lastElectionTickV260 = world.tick || 0` ทุกครั้งใน `runNationalElectionV260` และใช้ `Math.max(st._lastSnapElectionTickV260 || -9999, st._lastElectionTickV260 || -9999)` ในเงื่อนไข `canSnap` ของ `runNoConfidenceV260` พร้อมรวมสูตร `termYears` ไว้ใน helper เดียวกัน (เช่น `getElectionTermYearsV260(st)`)

---

### `R2W2-05-12` — Link 12 (`interfereInElectionV260` / `exposeElectionInterferenceV260`): เงินทุนต่างชาติ (`_foreignFundingOverrideB`) ค้างถาวรหลังเลือกตั้งและหลังถูกเปิดโปง + ลบคดีฉาวอื่นทิ้งเงียบๆ

**ระดับความรุนแรง:** P2

- **ตำแหน่งโค้ดและฟังก์ชัน:**
  - `interfereInElectionV260` (`src/engine.js:34708-34712`)
  - `exposeElectionInterferenceV260` (`src/engine.js:34764-34772`)
  - `runNationalElectionV260` (`src/engine.js:33728-33736`)
- **หลักฐานจาก Node.js Probe:**
  - **Probe 9 (`RU` แทรกแซง `DE` ด้วยโหมด `FUNDING` + เปิดโปงหลังเลือกตั้ง):**
    ```text
    Unrelated scandal before expose: [ 'SC_UNRELATED_TEST' ]
    Active scandals after expose (unrelated wiped without resolving!): [ 'SCN_2026_1' ]
    Beneficiary _interferenceSupportBonusV260 after election: 0
    Beneficiary _foreignFundingOverrideB STILL persists after election & exposure: 0.13 foreignSponsorStateId: RU
    ```
- **สาเหตุรากเหง้า (Root Cause):**
  1. `runNationalElectionV260` (บรรทัด `33732`) รีเซ็ตเฉพาะ `benParty._interferenceSupportBonusV260 = 0` แต่ **ไม่เคยรีเซ็ต `_foreignFundingOverrideB` หรือ `links.foreignSponsorStateId`** แม้ปฏิบัติการจะจบลงและถูกเปิดโปงไปแล้ว ทำให้พรรคยังคงได้รับเงินทุนต่างชาติสะสมถาวรและเสี่ยงถูกเปิดโปงซ้ำซากใน `runPartyMonthlyCycleV260` (บรรทัด `35534-35559`)
  2. `exposeElectionInterferenceV260` (บรรทัด `34766`) สั่ง `world.scandalV240.active = world.scandalV240.active.filter((s) => s.stateId !== target.id)` เพื่อเปิดช่องให้ spawn คดี `FOREIGN_ELECTION_FUNDING` ซึ่งเป็นการ **ลบคดีฉาวอื่นที่กำลังสอบสวนอยู่ในรัฐนั้นทิ้งไปเฉยๆ** โดยไม่บันทึกผลใน `resolved` หรือแจ้ง Chronicle
- **แนวทางแก้ไข (Fix Recommendation):**
  1. เมื่อ `op` ถูก `resolved` ใน `runNationalElectionV260` หรือถูก `exposed` ใน `exposeElectionInterferenceV260` ให้ล้าง `benParty._foreignFundingOverrideB = 0` (และล้าง `benParty.links.foreignSponsorStateId = null` เมื่อถูกเปิดโปง) แล้วเรียก `recomputePartyFundingV260(world, benParty)`
  2. ใน `exposeElectionInterferenceV260` ห้ามลบคดีอื่นใน `world.scandalV240.active` ทิ้ง — หากมีคดีเปิดอยู่แล้วให้ย้ายไปเก็บหรืออนุญาตให้เปิดคดี `FOREIGN_ELECTION_FUNDING` ควบคู่กันได้โดยไม่ทำลายคดีเดิม

---

### `R2W2-05-13` — Link 7 สร้างมิตรภาพพรรคพี่น้องทางเดียว (`oneWay = 1,106, twoWay = 0`) ก่ออคติตามลำดับอาร์เรย์ + Link 5 ปั๊ม `coupReadiness` แตะ 100 ใน 20/21 นายพลฝ่ายค้านทุกเดือน

**ระดับความรุนแรง:** P2

- **ตำแหน่งโค้ดและฟังก์ชัน:**
  - `applyLinkPartyForeignRelationsV260` (`src/engine.js:34484-34503`)
  - `applyLinkPartyMilitaryV260` (`src/engine.js:34401-34410`)
- **หลักฐานจาก Node.js Probe:**
  - **ผลรัน Simulation 5 ปี (1,825 ticks):**
    ```text
    Sister-party friendships: oneWay=1106, twoWay=0
    Opposition military backers in milInf>=60 states: 21, at coupReadiness===100: 20
    ```
- **สาเหตุรากเหง้า (Root Cause):**
  1. **Link 7 (`34489-34503`):** ลูปคู่รัฐใช้ `for (let i = 0; ...; for (let j = i + 1; ...))` แล้วเพิ่ม `{ targetId: ldrB.id, type: 'friend' }` เข้า **`ldrA.relationships` เพียงฝั่งเดียว** ไม่เคยเพิ่มให้ `ldrB.relationships` เลย (`twoWay = 0` จาก 1,106 คู่!) ส่งผลให้รัฐต้นลิสต์ของ `world.states` (`TH`, `US`, `CN`, `RU`, `JP`) ได้โควตามิตรภาพเต็ม 20 คนอย่างรวดเร็วขณะที่รัฐท้ายลิสต์แทบไม่ได้รับความสัมพันธ์ตอบกลับ (ละเมิด Strict Neutrality เชิงลำดับอาร์เรย์)
  2. **Link 5 (`34402-34407`):** ตัวแปร `lostLastElection = mp.status !== 'RULING' && mp.status !== 'COALITION_PARTNER'` ไม่ได้ตรวจว่าเพิ่งแพ้เลือกตั้งจริง แต่บวก `gen.coupReadiness += 6` **ทุกเดือน** (+72/ปี) ให้กับนายพลที่หนุนพรรคทหารฝ่ายค้านในทุกรัฐที่ `militaryInfluence >= 60` จนนายพล `20/21` นาย (95.2%) อิ่มตัวค้างที่ `coupReadiness = 100`
- **แนวทางแก้ไข (Fix Recommendation):**
  1. ใน Link 7 ให้เพิ่มความสัมพันธ์แบบสองทางทั้ง `ldrA.relationships` และ `ldrB.relationships` พร้อมกัน (และอาจสุ่มลำดับคู่รัฐเพื่อไม่ให้อคติกับรัฐต้นอาร์เรย์)
  2. ใน Link 5 ลดอัตราการบวกรายเดือนลงให้เป็นธรรมชาติ (เช่น `+1.0/เดือน` หรือ `+6` เฉพาะช่วง 180 วันหลังแพ้เลือกตั้งจริง โดยเช็ค `st.partySystemV260?.lastElection?.tick`)

---

### `R2W2-05-14` — `runFloorCrossingForStateV260` ย้ายหัวหน้าพรรคข้ามค่ายแล้วทำให้ `leaderId` ซ้ำอยู่ใน `memberIds` ของทั้ง 2 พรรคพร้อมกัน

**ระดับความรุนแรง:** P2

- **ตำแหน่งโค้ดและฟังก์ชัน:**
  - `runFloorCrossingForStateV260` (`src/engine.js:33868-33878`)
  - `syncLegacyPoliticsV260` (`src/engine.js:31373-31376`)
- **หลักฐานจาก Node.js Probe:**
  - **Probe 7 (`IT`, สมาชิกทุกคนมี `loyalty >= 60` และ `leaderId` อยู่ท้าย `memberIds`):**
    ```text
    Floor crossing leaderId: NPC_2927 inFrom: true inTo: true npc.partyId: PTY_141
    ```
- **สาเหตุรากเหง้า (Root Cause):**
  - บรรทัด `33868-33869`:
    ```js
    const disloyalMemberId = fromParty.memberIds.find((id) => id !== fromParty.leaderId && (world.npcs[id]?.loyalty || 50) < 55) ||
      fromParty.memberIds[fromParty.memberIds.length - 1];
    ```
    เงื่อนไข fallback `fromParty.memberIds[fromParty.memberIds.length - 1]` **ไม่ได้กัน `id !== fromParty.leaderId`** หากไม่มีสมาชิกที่ `loyalty < 55` และ `leaderId` อยู่ตำแหน่งสุดท้ายของอาร์เรย์ ระบบจะย้ายหัวหน้าพรรคไปอยู่ `toParty.memberIds` แล้วบรรทัด `33878` เรียก `syncLegacyPoliticsV260` ซึ่งดึง `leaderId` กลับเข้า `fromParty.memberIds` ทันที ส่งผลให้ NPC คนเดียวมีชื่อซ้ำอยู่ใน `memberIds` ของทั้ง `fromParty` และ `toParty` พร้อมกัน
- **แนวทางแก้ไข (Fix Recommendation):**
  - เปลี่ยน fallback บรรทัด `33869` เป็น `fromParty.memberIds.slice().reverse().find((id) => id !== fromParty.leaderId)` และเพิ่ม guard `if (!movedNpc || movedNpc.id === fromParty.leaderId)` ก่อนย้ายสมาชิก

---

### `R2W2-05-15` — ละเมิด Strict Neutrality & Organic Metrics: Hardcode `'TH'` ในรายงาน Chronicle พิเศษ 2 จุด + ปั๊มตัวนับ `incLinkFireV260(..., Math.max(1, count))` เทียมใน 10/14 Hooks

**ระดับความรุนแรง:** P3

- **ตำแหน่งโค้ดและฟังก์ชัน:**
  - `getChronicleDeepReportV220` wrapper (`src/engine.js:36957`)
  - `generateSpecialChronicleReportV220` wrapper (`src/engine.js:37027`)
  - 10 Cross-System Hooks (`src/engine.js:34386, 34418, 34456, 34528, 34574, 34624, 34646, 34679, 34880, 34926`)
- **หลักฐานจาก Node.js Probe:**
  - **Probe 11 (Static Neutrality & Fake-Fire Scan ในช่วงบรรทัด `29662-37108`):**
    ```text
    36957: const stId = (ev && ev.stateId) || 'TH';
    37027: let stId = 'TH';
    34386..34926: 10 hooks calling incLinkFireV260(world, '...', Math.max(1, count)) & return { count: Math.max(1, count) }
    ```
- **สาเหตุรากเหง้า (Root Cause):**
  1. ใน `getChronicleDeepReportV220` (บรรทัด `36957`) และ `generateSpecialChronicleReportV220` (บรรทัด `37027`) เมื่อไม่มี `ev.stateId` หรือ `targetUri` โค้ดยังคง hardcode ให้ตกลงที่ `'TH'` แทนที่จะเลือกจากรัฐที่มีเหตุการณ์ล่าสุดหรือรัฐสุ่มตาม seed (ละเมิด Strict Neutrality)
  2. ใน 10 จาก 14 Hooks (`Links 4, 5, 6, 7, 8, 9, 10, 11, 13, 14`) โค้ดใช้ `Math.max(1, count)` ตอนบันทึก `incLinkFireV260` และตอน `return { count }` ทำให้แม้เดือนนั้นไม่มีเหตุการณ์จริง (`count === 0`) ระบบสถิติก็ยังรายงานเทียมว่า Hook ยิงสำเร็จ 1 ครั้ง ซึ่งกลบสัญญาณการตรวจสอบเมื่อ Hook พังหรือกลายเป็น Dead Code (เช่นที่เกิดกับ Link 14 ใน `R2W2-05-04`)
- **แนวทางแก้ไข (Fix Recommendation):**
  1. เปลี่ยน fallback `'TH'` ที่บรรทัด `36957` และ `37027` ให้ใช้ `world.partyV260?.elections?.[0]?.stateId || rng.pick(Object.keys(world.states).filter((id) => !world.states[id].isExiled))`
  2. เปลี่ยน `Math.max(1, count)` ในทั้ง 10 Hooks เป็น `if (count > 0) incLinkFireV260(world, ..., count); return { count };` เพื่อให้ตัวเลขสถิติสะท้อนเหตุการณ์จริง 100%

---

## สรุปลำดับความสำคัญในการแก้ไข (Pass-2 Remediation Priority)

1. **Wave A (P0 — แก้ก่อนทันที):** `R2W2-05-01` (ห้าม No-Confidence/Contest โค่นประธานาธิบดีในระบบ `PRESIDENTIAL` + แก้ตรรกะรัฐบาลพรรคเดียว), `R2W2-05-02` (ลดตำแหน่งผู้ดำรงตำแหน่งเดิมก่อน `promoteNPC` ใน `formGovernmentV260`/`resolveLeadershipContestV260`), `R2W2-05-03` (กัน `OPPOSITION_LEADER` ซ้อนตำแหน่งคณะรัฐมนตรี/ประมุขรัฐและกันตั้งพรรครัฐบาล/`COALITION_PARTNER` เป็นฝ่ายค้าน)
2. **Wave B (P1 — แก้ความสมบูรณ์ระบบและ Hooks):** `R2W2-05-04` (แก้ schema Link 14 `stateAId`/`stateBId`), `R2W2-05-05` (เพิ่มเกณฑ์ความเข้ากันได้และ Hung Parliament/Minority Gov), `R2W2-05-06` (ย้าย `scandalLoad` decay ออกจาก `if (count === 0)`), `R2W2-05-07` (`mergePartiesV260` cleanup >60 สมาชิก & `coalitions`), `R2W2-05-08` (guards ของ `ban`/`unban`/`split`), `R2W2-05-09` (Link 11 กันพรรคต่างชาติ/ใต้ดิน/พลัดถิ่นครองเมือง), `R2W2-05-10` (Exact 100.00% normalization + แก้ตัวนับ `remainingLegal` ตอนยุบพรรค `< 1%`)
3. **Wave C (P2/P3 — ปรับความสมจริงและความเป็นกลาง):** `R2W2-05-11`, `R2W2-05-12`, `R2W2-05-13`, `R2W2-05-14`, `R2W2-05-15`
