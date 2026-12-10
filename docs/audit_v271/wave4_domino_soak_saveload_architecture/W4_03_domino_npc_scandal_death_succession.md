# รายงานการตรวจสอบเชิงลึกแบบ Live Domino-Chain (Read-Only Forensic Audit) — W4-03
**ระบบเป้าหมาย:** World 2026 v2.7.1 (`/working_dir/c_e0709140ac013b10/world2026_dev/src/engine.js`, ความยาว 41,565 บรรทัด)  
**ขอบเขต (Domino Chain 3):** NPC Death / Scandal / Defection / Assassination $\rightarrow$ Succession / Dynasty (`kinV250` / `houses`) / Blood Feud / Power Network / Institutional Careers / Youth (`youthV270`) / Founders & Ongoing Plots/Wars/Treaties  
**วิธีการตรวจสอบ:** อ่านโค้ด `src/engine.js` โดยตรง + รันการจำลองแบบ Headless Node.js แบบไม่แก้ไขไฟล์ต้นฉบับ (400 วัน, 1,825 วัน / 5 ปี และ Targeted Stress Tests A/B/C)

---

## สรุปผลการทดสอบเชิงปริมาณ (Measured Node.js Telemetry)

| การทดสอบ (Seed `202611717`) | ตัวชี้วัดสำคัญที่ตรวจพบ |
| :--- | :--- |
| **Baseline Day 0** | `dupNpcInStatePos = 77`, `multiRoleOverlap = 110`, `ghostPositionIdOnNpc = 2`, `deadPartyLeader = 2`, `deadOrRetiredInStatePos = 1` (`RO.OPPOSITION_LEADER = NPC_1910` เกษียณแล้ว) |
| **Organic Run 400 วัน** | `deaths = 9`, `retirements = 13`, `promotions = 192`, `nullStatePos = 2`, `dupNpcInStatePos = 110`, `ghostPositionIdOnNpc = 34`, `multiRoleOverlap = 179`, `deadHouseHead = 126`, `deadPartyLeader = 1` (`IQ` หัวหน้าพรรคแปรพักตร์ไป `NO`), `deadPartyDeputy = 3` |
| **Organic Run 1,825 วัน (5 ปี)** | `totalNpcsInMap = 2,550` (ชนเพดานการลบ NPC), `deaths = 20`, `retirements = 117`, `convertedYouth = 54`, `companiesCount = 164`, `deadHouseHead = 425`, `deadPartyLeaders = 13`, `deadPartyDeputies = 34`, `deadCfoCto = 16`, `deadCeo = 2`, `kinCrisesActive/Archive = 0/0` |
| **Stress Test A1 (ลอบสังหารกษัตริย์ TH)** | `NPC_1001` เสียชีวิต $\rightarrow$ `NPC_1601` (ตระกูลเดียวกัน) สืบทอด `HEAD_OF_STATE` และ `feudsOnHouse = 1` (ทำงานถูกต้อง) |
| **Stress Test A2 (นายกฯ US เสียชีวิต)** | `NPC_1786` ขึ้นเป็น `PRIME_MINISTER` แต่ยังคงถือ `FOREIGN_MINISTER` ซ้ำซ้อน (`heldPositionsByNewPm = ['PRIME_MINISTER', 'FOREIGN_MINISTER']`) และ `PTY_7.leaderId` ยังชี้ไปที่ `NPC_1785` ที่ตายแล้ว |
| **Stress Test A3 (รมว.กลาโหม TH แปรพักตร์ไป JP)** | `NPC_1002` ย้ายไป `JP` แล้ว แต่ `TH.positions.OPPOSITION_LEADER` ยังชี้กลับไปที่ `NPC_1002`, `n.positionId` ถูกเขียนทับกลับเป็น `'OPPOSITION_LEADER'` และ `PTY_2.leaderId` ยังเป็น `NPC_1002` |
| **Stress Test B1 (หัวหน้าพรรค `PTY_1` แปรพักตร์ไป PK)** | หลังผ่านไป 35 วัน `PTY_1.leaderId` และ `house.headOfHouseId` ยังชี้ไปที่ `NPC_1743` ซึ่งอยู่ประเทศ `PK` แล้ว |

---

## รายละเอียดข้อค้นพบ (Verified Findings)

### `W4-03-01` — ระบบคัดกรอง/ลบ NPC ลบทิ้งประมุขตระกูล หัวหน้าพรรค รองหัวหน้าพรรค และผู้บริหารบริษัทที่ยังมีชีวิตอยู่
**ระดับความรุนแรง:** P0

- **ฟังก์ชันและบรรทัดที่เกี่ยวข้อง:**
  - `runAnnualLifePathAndYouthCycleV270` (`src/engine.js` บรรทัด `40204–40239`, โดยเฉพาะ `40222–40224` และ `40237`)
  - `capStateAliveNpcsV250` (`src/engine.js` บรรทัด `24930–24963`, โดยเฉพาะ `24954–24961`)
- **ค่าที่วัดได้จาก Node.js:**
  - Day 0: `deadHouseHead = 0`, `deadPartyDeputy = 0`
  - Day 365: `deadHouseHead = 145` (เช่น `TH_ศิริวัฒนากุล:NPC_1780(alive=undefined)`), `deadPartyLeader = 2`, `deadPartyDeputy = 4`, `deadCompanyCeo = 1` (`COMP_V270_TH_3:NPC_1014(alive=undefined)`)
  - Day 1,825 (5 ปี): `deadHouseHead = 425`, `deadPartyLeaders = 13`, `deadPartyDeputies = 34`, `deadCfoCto = 16`
- **สาเหตุรากเหง้า (Root Cause):**
  1. ใน `runAnnualLifePathAndYouthCycleV270` บรรทัด `40223` เขียนเช็ก `if (h?.headId) protectedIds.add(h.headId);` ทั้งที่ schema จริงของ `kinV250.houses` ใช้ชื่อฟิลด์ว่า `headOfHouseId` (ไม่ใช่ `headId`) ทำให้ `protectedIds` ไม่เคยปกป้องประมุขตระกูลแม้แต่คนเดียว
  2. `protectedIds` ไม่ได้รวม `p?.deputyId`, `c?.cfoId`, `c?.ctoId` เมื่อจำนวน NPC เกิน `2,580` ระบบจึงลบ NPC ที่ยังมีชีวิตเหล่านี้ออกจาก `world.npcs` (`delete world.npcs[removable[k]]` บรรทัด `40237`)
  3. ใน `capStateAliveNpcsV250` (บรรทัด `24954–24960`) ปกป้องเฉพาะ `st.positions`, `HEAD_OF_STATE`, `CITY_GOVERNOR` เท่านั้น ไม่ได้ปกป้อง `house.headOfHouseId`, `party.leaderId`, `party.deputyId`, `comp.ceoId`, `comp.cfoId`, `comp.ctoId`, `camp.commanderId`, `carrier.commanderId`
- **ผลกระทบแบบโดมิโน (Domino Impact):**
  - ตระกูลกว่า 425 ตระกูลสูญเสียประมุขตระกูลแบบไร้ร่องรอย (`world.npcs[id] === undefined`)
  - ใน `applyLinkDynastyYouthShareInheritanceV270` (บรรทัด `40478`) เช็ก `world.npcs?.[ow.npcId] && !world.npcs[ow.npcId].alive` เมื่อเจ้าของหุ้นถูกลบจนเป็น `undefined` ระบบจะข้ามการโอนมรดกหุ้นให้ทายาททันที ทำให้หุ้นบริษัทค้างอยู่ที่ ID ผี
- **แนวทางแก้ไข:**
  - แก้ `h?.headId` เป็น `h?.headOfHouseId` ในบรรทัด `40223` และเพิ่ม `p?.deputyId`, `c?.cfoId`, `c?.ctoId`, รวมถึงผู้ดำรงตำแหน่งใน `ownersV270`, `scandalV240.active`, `assassinationV240.plots` เข้า `protectedIds` ทั้งใน `runAnnualLifePathAndYouthCycleV270` และ `capStateAliveNpcsV250`
  - ห้ามลบ NPC ที่ยังมีชีวิต (`alive === true`) ออกจาก `world.npcs` หากยังมีตำแหน่งหรือสายใยในตระกูล/พรรค/บริษัท หรือควรโอนตำแหน่งออกก่อนลบ

---

### `W4-03-02` — การสืบทอดตำแหน่งสร้างผู้ถือตำแหน่งซ้ำซ้อน (Duplicate Officeholders) และตำแหน่งผี (`ghostPositionId`)
**ระดับความรุนแรง:** P0

- **ฟังก์ชันและบรรทัดที่เกี่ยวข้อง:**
  - `selectBestCandidateForRole` (`src/engine.js` บรรทัด `9074–9131`, เฉพาะบรรทัด `9081–9083`)
  - `handleNPCSuccession` (`src/engine.js` บรรทัด `10925–10979`, เฉพาะบรรทัด `10953–10965`)
  - `fillInstitutionalVacancies` (`src/engine.js` บรรทัด `2653–2722`, เฉพาะบรรทัด `2655–2685`)
- **ค่าที่วัดได้จาก Node.js:**
  - Baseline Day 0: `dupNpcInStatePos = 77`, `multiRoleOverlap = 110`, `ghostPositionIdOnNpc = 2`
  - Day 400: `dupNpcInStatePos = 110`, `multiRoleOverlap = 179`, `ghostPositionIdOnNpc = 34` (เช่น `IN`: `NPC_1120` ถือ `positionId = 'DEFENSE_MINISTER'` ทั้งที่ `st.positions.DEFENSE_MINISTER = 'NPC_1320'`)
  - Stress Test A2: เมื่อ `PRIME_MINISTER` ของ `US` (`NPC_1785`) เสียชีวิต ผู้สืบทอดคือ `NPC_1786` แต่ `st.positions` ของ `US` มี `NPC_1786` ถือทั้ง `PRIME_MINISTER` และ `FOREIGN_MINISTER` พร้อมกัน
- **สาเหตุรากเหง้า (Root Cause):**
  1. `selectBestCandidateForRole` (บรรทัด `9082`) กรองออกเฉพาะ `n.positionId !== 'HEAD_OF_STATE'` เท่านั้น ไม่ได้กรองผู้ที่ดำรงตำแหน่งระดับสูงอื่นอยู่แล้ว (`PRIME_MINISTER`, `DEFENSE_MINISTER`, `SUPREME_COMMANDER`, `FOREIGN_MINISTER`, `CITY_GOVERNOR`, `BASE_COMMANDER`, `CEO_DIRECTOR` ฯลฯ)
  2. เมื่อ `handleNPCSuccession` (บรรทัด `10955`) เลือก `successor` ที่ถือตำแหน่งเดิมอยู่แล้วมา `promoteNPC(world, successor, oldPosId, oldNodeId)` ระบบไม่เรียก `unassignNPCFromPosts(world, successor)` ก่อน และไม่สืบทอดตำแหน่งเก่าที่ `successor` เพิ่งลุกออกมา
  3. `fillInstitutionalVacancies` (บรรทัด `2655–2674`) สร้างลิสต์ `candidates` ครั้งเดียวและ `pickCandidate` ไม่ได้ตัดคนที่ถูกเลือกไปแล้วหรือคนที่ถือตำแหน่งใน `st.positions` อยู่แล้วออก แถมหากตำแหน่งใหม่มี `stage <= 5` ตัวละครเดิมยังผ่านเงื่อนไข `c.stage <= 5` ซ้ำในลูปถัดไปได้อีก
- **ผลกระทบแบบโดมิโน (Domino Impact):**
  - ตัวละครหนึ่งคนควบทั้งรัฐมนตรีกลาโหมและผู้นำฝ่ายค้าน (`TH:NPC_1002`), ประมุขแห่งรัฐและ CEO บริษัทเอกชน (`US:NPC_1020`), หรือควบ 2 กระทรวงพร้อมกัน ทำให้การประเมิน `analyzeStatePowerNetwork` และตรรกะตัดสินใจ `evaluateNPCDecision20` ผิดเพี้ยน
  - ตัวละครที่ถูกแทนที่ยังคงมี `npc.positionId` เป็นตำแหน่งรัฐมนตรีเดิม (`ghostPositionIdOnNpc = 34`) ทำให้ระบบ `evaluateNPCDecision20` และ UI แสดงผลว่ามีรัฐมนตรีหลายคนในตำแหน่งเดียว
- **แนวทางแก้ไข:**
  - ใน `selectBestCandidateForRole` และ `fillInstitutionalVacancies` ให้กรองผู้ที่มีตำแหน่งใน `st.positions` / `city.governorId` / `camp.commanderId` / `carrier.commanderId` / `comp.ceoId` ออกเป็นลำดับแรก (เลือกจาก `SENIOR_OFFICIAL`/`MID_OFFICER` ที่ว่างงานก่อน)
  - หากจำเป็นต้องดึงผู้ถือตำแหน่งเดิมมาเลื่อนขั้นใน `handleNPCSuccession` ต้องเรียก `unassignNPCFromPosts(world, successor)` และเติมตำแหน่งเก่าที่ว่างลงด้วย (หรือป้องกันไม่ให้ `promoteNPC` ทิ้งตำแหน่งเก่าค้างใน `st.positions`)

---

### `W4-03-03` — ผู้แปรพักตร์/ผู้เสียชีวิตยังคงค้างเป็นหัวหน้าพรรค และถูกดึงกลับมาสวมตำแหน่ง `OPPOSITION_LEADER` ข้ามประเทศ
**ระดับความรุนแรง:** P0

- **ฟังก์ชันและบรรทัดที่เกี่ยวข้อง:**
  - `unassignNPCFromPosts` (`src/engine.js` บรรทัด `2629–2651`)
  - `startDefectionV240` (`src/engine.js` บรรทัด `23540–23788`, เฉพาะ `23579–23595`)
  - `syncPartySystemForStateV260` / ส่วนซิงก์ `PARTY_LEADER` & `OPPOSITION_LEADER` (`src/engine.js` บรรทัด `31385–31416`)
  - `runPartyWeeklyCycleV260` (`src/engine.js` บรรทัด `35478–35489`)
- **ค่าที่วัดได้จาก Node.js:**
  - Stress Test A3 (`NPC_1002` ของ `TH` แปรพักตร์ไป `JP`): หลังเรียก `startDefectionV240` ทันที `NPC_1002.stateId` เปลี่ยนเป็น `'JP'` แล้ว แต่ `w.states.TH.positions.OPPOSITION_LEADER` ยังกลับไปเป็น `'NPC_1002'`, `NPC_1002.positionId` ถูกเขียนทับกลับเป็น `'OPPOSITION_LEADER'` และ `PTY_2.leaderId` ยังเป็น `'NPC_1002'`
  - Stress Test B1 (`NPC_1743` หัวหน้าพรรค `PTY_1` ของ `TH` แปรพักตร์ไป `PK`): หลังเดินเกมต่อ 35 วัน `PTY_1.leaderId` และ `house.headOfHouseId` ยังคงเป็น `'NPC_1743'` (ซึ่งอยู่ `PK` แล้ว)
  - Organic Run 400 วัน: `PTY_310(IQ).leaderId = NPC_3775` ซึ่งย้ายสัญชาติไปอยู่ `NO` แล้ว
- **สาเหตุรากเหง้า (Root Cause):**
  1. `unassignNPCFromPosts` ไม่ได้ล้าง `party.leaderId`, `party.deputyId`, `party.memberIds` และ `house.headOfHouseId`
  2. ใน `runPartyWeeklyCycleV260` บรรทัด `35484` ตรวจสอบ `isUnavailable` ด้วย `!ldr || !ldr.alive || ldr.retired || ((ldr.imprisonedUntilTick || 0) > (world.tick || 0))` แต่ **ลืมเช็ก** `ldr.stateId !== p.stateId || !!ldr.defection` และไม่เช็ก `p.deputyId` เลย
  3. ในบรรทัด `31400` (`syncPartySystemForStateV260`) เช็กเพียง `world.npcs[mainOppParty.leaderId]?.alive` โดยไม่เช็ก `stateId === st.id` หรือ `!defection` ทำให้ทันทีที่มีอีเวนต์ซิงก์พรรค ระบบจะเขียน `st.positions.OPPOSITION_LEADER = mainOppParty.leaderId` และเขียน `oLdr.positionId = 'OPPOSITION_LEADER'` ทับใส่ตัวละครที่แปรพักตร์ไปต่างประเทศแล้ว
- **ผลกระทบแบบโดมิโน (Domino Impact):**
  - พรรคการเมืองในประเทศต้นทางถูกนำโดยผู้แปรพักตร์ที่อาศัยอยู่ในรัฐศัตรู และตำแหน่งผู้นำฝ่ายค้านในสภา (`OPPOSITION_LEADER`) กลายเป็นคนของต่างชาติ
  - ตระกูล (`houses`) ยังมีประมุขตระกูลเป็นผู้แปรพักตร์ข้ามประเทศ
- **แนวทางแก้ไข:**
  - เพิ่มการล้าง `party.leaderId` (พร้อมทริกเกอร์ `startLeadershipContestV260`), `party.deputyId`, และ `house.headOfHouseId` เมื่อตัวละครเสียชีวิต/ถูกจับ/แปรพักตร์
  - เพิ่มเงื่อนไข `ldr.stateId !== p.stateId || !!ldr.defection` ทั้งใน `runPartyWeeklyCycleV260` (บรรทัด `35484`) และใน `syncPartySystemForStateV260` (บรรทัด `31380–31416`)

---

### `W4-03-04` — เส้นทางอาชีพการเมืองและ Mid-Life Switch เขียนทับตำแหน่ง/หัวหน้าพรรคโดยไม่ซิงก์ และส่งพารามิเตอร์ `foundPartyV260` ผิดตำแหน่ง
**ระดับความรุนแรง:** P1

- **ฟังก์ชันและบรรทัดที่เกี่ยวข้อง:**
  - `stepPoliticsCareerLadderV270` (`src/engine.js` บรรทัด `39855–39951`, เฉพาะ `39912–39926`)
  - `executeMidLifeSwitchV270` (`src/engine.js` บรรทัด `39963–40050`, เฉพาะ `39973–40021`)
  - `foundPartyV260` (`src/engine.js` บรรทัด `32155`)
- **ค่าที่วัดได้จาก Node.js:**
  - Organic Run 400 วัน: `ghostPositionIdOnNpc` พุ่งจาก `2` เป็น `34` และ `multiRoleOverlap` พุ่งจาก `110` เป็น `179` (เช่น `US:NPC_1020` เป็นทั้ง `HEAD_OF_STATE` และ `CEO` ของ `COMP_V270_US_4`; `US:NPC_1785` เป็นทั้ง `PRIME_MINISTER`, `PARTY_LEADER`, และ `CEO` ของ `COMP_V270_US_13`)
  - ทดสอบเรียก `foundPartyV260(w, "TH", { foundedBy: "BUSINESS_TYCOON", founderNpcId: tycoon.id, archetype: "BUSINESS_TECHNOCRAT" })` ตามรูปแบบในบรรทัด `40007`: ผลลัพธ์ได้ `archetype: 'SINGLE_ISSUE'`, `foundedBy: 'SPLIT'` และไม่ได้ตั้ง `tycoon` เป็นหัวหน้าพรรค (ในขณะที่การรัน 400 วันเกิด `TYCOON_TO_PARTY_FOUNDER: 3` แต่ `microPartiesFounded: 0`)
- **สาเหตุรากเหง้า (Root Cause):**
  1. `stepPoliticsCareerLadderV270` (บรรทัด `39912–39926`) แก้ `npc.positionId` ตรงๆ เป็น `'CITY_GOVERNOR'`, `'COMMERCE_MINISTER'`, `'PARTY_LEADER'` และเขียนทับ `party.leaderId = npc.id` โดยไม่ลดขั้นหัวหน้าพรรคคนเก่า ไม่อัปเดต `st.positions` / `city.governorId` และไม่ปลดตำแหน่งเดิมของ `npc`
  2. `executeMidLifeSwitchV270` กรณี `POLITICIAN_TO_FOUNDER` (บรรทัด `39973`) เปลี่ยน `npc.track = 'business'` และตั้งบริษัทโดยไม่เรียก `handleNPCSuccession` เพื่อพ้นจากตำแหน่งรัฐเดิม
  3. `executeMidLifeSwitchV270` กรณี `TYCOON_TO_PARTY_FOUNDER` (บรรทัด `40007`) เรียก `foundPartyV260(world, st.id, { ... })` โดยส่งอ็อบเจกต์ `opts` เป็นอาร์กิวเมนต์ที่ 3 (`archetypeId`) แทนที่จะเป็นอาร์กิวเมนต์ที่ 4 (`opts`)
- **ผลกระทบแบบโดมิโน (Domino Impact):**
  - นายกรัฐมนตรีและประมุขแห่งรัฐนั่งเป็น CEO บริษัทเอกชนทับซ้อนตำแหน่งสาธารณะ, หัวหน้าพรรคมีหลายคนในความรับรู้ของ NPC, และการตั้งพรรคของกลุ่มทุน (`TYCOON_TO_PARTY_FOUNDER`) ผิดอุดมการณ์และไม่ผูกผู้ก่อตั้งจริง
- **แนวทางแก้ไข:**
  - แก้บรรทัด `40007` เป็น `foundPartyV260(world, st.id, 'BUSINESS_TECHNOCRAT', { foundedBy: 'BUSINESS_TYCOON', founderNpcId: npc.id, rng })`
  - ใน `POLITICIAN_TO_FOUNDER` ให้เรียก `handleNPCSuccession(world, npc, 'resigned', ...)` ก่อนตั้งบริษัท
  - ใน `stepPoliticsCareerLadderV270` ให้เปลี่ยนตำแหน่งผ่าน `promoteNPC` / `startLeadershipContestV260` (หรือปลดผู้ถือตำแหน่งเดิมก่อนเขียนทับ `party.leaderId` และซิงก์ `st.positions`)

---

### `W4-03-05` — ช่องโหว่การสืบทอด CEO / CFO / CTO เมื่อผู้บริหารถูกจำคุก แปรพักตร์ หรือถูกซื้อตัว
**ระดับความรุนแรง:** P1

- **ฟังก์ชันและบรรทัดที่เกี่ยวข้อง:**
  - `ensureCompanyCeoAliveV270` (`src/engine.js` บรรทัด `38710–38780`)
  - `unassignNPCFromPosts` (`src/engine.js` บรรทัด `2648–2650`)
  - `applyLinkRivalExecutivePoachingV270` (`src/engine.js` บรรทัด `40496–40522`)
- **ค่าที่วัดได้จาก Node.js:**
  - Organic Run 1,825 วัน: `deadCeo = 2` (CEO ที่เกษียณ/ถูกจำคุกยังคงเป็น `comp.ceoId`), `deadCfoCto = 16` (CFO/CTO ตายหรือถูกลบไปแล้วแต่ยังค้างอยู่ใน `comp.cfoId` / `comp.ctoId`)
- **สาเหตุรากเหง้า (Root Cause):**
  1. `ensureCompanyCeoAliveV270` (บรรทัด `38713`) เช็กเฉพาะ `if (curCeo && curCeo.alive) return curCeo;` โดยไม่เช็ก `curCeo.retired`, `(curCeo.imprisonedUntilTick || 0) > world.tick`, หรือ `curCeo.stateId !== comp.stateId`
  2. `unassignNPCFromPosts` ล้างเฉพาะ `co.ceoId` ไม่ได้ล้าง `co.cfoId` และ `co.ctoId`
  3. `applyLinkRivalExecutivePoachingV270` (บรรทัด `40508–40514`) ดึง `rival.ctoId || rival.cfoId || rival.ceoId` มาเป็น `poacher.ctoId` โดยไม่ลบตำแหน่งเดิมออกจาก `rival`
- **ผลกระทบแบบโดมิโน (Domino Impact):**
  - นักโทษหรือผู้แปรพักตร์ข้ามประเทศยังครองตำแหน่ง CEO บริษัทเดิม และผู้บริหารคนเดียวถือตำแหน่ง CTO/CFO ในสองบริษัทคู่แข่งพร้อมกัน
- **แนวทางแก้ไข:**
  - ใน `ensureCompanyCeoAliveV270` ให้เช็ก `curCeo && curCeo.alive && !curCeo.retired && curCeo.stateId === comp.stateId && !((curCeo.imprisonedUntilTick || 0) > (world.tick || 0))`
  - ล้าง `co.cfoId` / `co.ctoId` ใน `unassignNPCFromPosts` และใน `applyLinkRivalExecutivePoachingV270`

---

### `W4-03-06` — การเสียชีวิต/เกษียณตามอายุขัยรายปีข้ามกระบวนการ `handleNPCSuccession` และ `kinV250` Succession Crisis ไม่เคยทำงานจริง
**ระดับความรุนแรง:** P1

- **ฟังก์ชันและบรรทัดที่เกี่ยวข้อง:**
  - `runAnnualGenerationalAndCareerCycle` (`src/engine.js` บรรทัด `2529–2539`)
  - `handleNPCDeath` wrapper (`src/engine.js` บรรทัด `29306–29313`)
  - `openSuccessionCrisisV250` (`src/engine.js` บรรทัด `25492`)
- **ค่าที่วัดได้จาก Node.js:**
  - Organic Run 400 วัน: `nullStatePos = 6` ในวันที่ 365 (`IN.CENTRAL_BANK_GOVERNOR`, `ID.CHIEF_SCIENTIST`, `SG.CENTRAL_BANK_GOVERNOR`, `MX.CHIEF_SCIENTIST`, `CD.CENTRAL_BANK_GOVERNOR`)
  - Organic Run 1,825 วัน (5 ปี): `deaths = 20`, `retirements = 117`, แต่ `kinCrisesActive = 0`, `kinCrisesArchive = 0`
- **สาเหตุรากเหง้า (Root Cause):**
  1. `runAnnualGenerationalAndCareerCycle` เรียก `retireNPC(world, npc)` (บรรทัด `2531`) และ `handleNPCDeath(world, npc, ...)` (บรรทัด `2535`) โดยตรง ไม่ได้เรียก `handleNPCSuccession` จากนั้นเรียก `fillInstitutionalVacancies` ซึ่งเติมเฉพาะ 5 ตำแหน่งหลัก (`HEAD_OF_STATE`, `DEFENSE_MINISTER`, `SUPREME_COMMANDER`, `LOGISTICS_CHIEF`, `FINANCE_MINISTER`)
  2. ทำให้ตำแหน่งสำคัญอื่น (`PRIME_MINISTER`, `FOREIGN_MINISTER`, `INTERIOR_MINISTER`, `INDUSTRY_MINISTER`, `CENTRAL_BANK_GOVERNOR`, `CHIEF_SCIENTIST`, `INTELLIGENCE_CHIEF`) ว่างค้างเป็น `null` เมื่อผู้ดำรงตำแหน่งเสียชีวิตหรือเกษียณตามอายุขัย
  3. และเนื่องจาก `handleNPCDeath` wrapper (บรรทัด `29307`) จัดการเฉพาะ `wasMonarchHead` เท่านั้น การตาย/เกษียณของผู้นำหรือตระกูลในสายอื่นจึงไม่ผ่าน `selectBestCandidateForRole` และ `analyzeStatePowerNetwork` ทันที
- **ผลกระทบแบบโดมิโน (Domino Impact):**
  - กระทรวงสำคัญและธนาคารกลางไร้ผู้บริหารหลังผ่านไป 1 ปีขึ้นไป และวิกฤตสืบราชสันตติวงศ์/สืบทอดอำนาจ (`kinV250.crises`) ไม่เกิดขึ้นจากการตายตามธรรมชาติ
- **แนวทางแก้ไข:**
  - ให้ `runAnnualGenerationalAndCareerCycle` เรียก `handleNPCSuccession(world, npc, 'death' / 'retired', ...)` สำหรับผู้ดำรงตำแหน่งระดับสูง (Tier $\ge$ 2 หรืออยู่ใน `st.positions`) และขยาย `fillInstitutionalVacancies` ให้ครอบคลุมตำแหน่งใน `st.positions` ทั้งหมด

---

### `W4-03-07` — คดีอื้อฉาวไม่ยุติเมื่อจำเลยเสียชีวิต/แปรพักตร์ และนักโทษที่พ้นโทษหรือถูกกวาดล้างรัฐประหารไม่กลับคืนสถานะ
**ระดับความรุนแรง:** P2

- **ฟังก์ชันและบรรทัดที่เกี่ยวข้อง:**
  - `runScandalCycleV240` (`src/engine.js` บรรทัด `23009–23220`)
  - `applyScandalVerdictAndFalloutV240` (`src/engine.js` บรรทัด `22892–22912`)
  - `resolveAssassinationV240` (`src/engine.js` บรรทัด `24210–24216`)
- **ค่าที่วัดได้จาก Node.js:**
  - Organic Run 1,825 วัน: `imprisonedCount = 10`, `stillImprisonedAlive = 4` (6 คนพ้นกำหนด `imprisonedUntilTick` แล้ว แต่ทุกคนยังคงมี `retired = true`, `statusState = 'arrested'`)
- **สาเหตุรากเหง้า (Root Cause):**
  1. `runScandalCycleV240` ไม่ตรวจสอบว่า `subj` ยังมีชีวิต (`subj.alive`) หรือยังอยู่ในรัฐเดิม (`subj.stateId === sc.stateId`) ก่อนดำเนินคดีต่อจนถึงขั้นพิพากษา
  2. เมื่อครบกำหนดโทษในบรรทัด `23214–23216` ระบบลบเพียง `delete n.imprisonedUntilTick` แต่ไม่ปลด `n.retired = false` หรืออัปเดต `n.statusState = 'released'`
  3. ใน `resolveAssassinationV240` (บรรทัด `24213`) เมื่อกวาดล้างผู้ร่วมแผนรัฐประหาร ระบบตั้ง `pNpc.imprisonedUntilTick = world.tick + 540` แต่ **ไม่เพิ่ม `pNpc.id` เข้า `world.scandalV240.imprisonedNpcIds`** จึงไม่มีตัวปล่อยตัวเมื่อครบกำหนด
- **ผลกระทบแบบโดมิโน (Domino Impact):**
  - เกิดคดีความและคำพิพากษาจำคุกตัวละครที่เสียชีวิตไปแล้ว และอดีตนักการเมืองที่พ้นโทษถูกแช่แข็งถาวรไม่สามารถเข้าสู่เส้นทาง `SCANDAL_OFFICIAL_TO_EXILE_OR_FOUNDER` หรือกลับมามีบทบาทได้
- **แนวทางแก้ไข:**
  - ปิดคดีใน `runScandalCycleV240` ทันทีหาก `!subj || !subj.alive || subj.stateId !== sc.stateId` (บันทึกเป็น `ABORTED_DEATH` / `FLED`)
  - เพิ่ม `pNpc.id` เข้า `world.scandalV240.imprisonedNpcIds` ใน `resolveAssassinationV240` และอัปเดตสถานะเมื่อพ้นโทษ

---

### `W4-03-08` — ตัวแทนเจรจาใน `summitV230` และเป้าหมายใน `assassinationV240` ไม่รีเฟรชเมื่อผู้เล่นหลักหายไป
**ระดับความรุนแรง:** P2

- **ฟังก์ชันและบรรทัดที่เกี่ยวข้อง:**
  - `startSummitV230` (`src/engine.js` บรรทัด `17119`)
  - `resolveAssassinationV240` (`src/engine.js` บรรทัด `23989–24001`, `24036–24038`)
- **ค่าที่วัดได้จาก Node.js:**
  - ตรวจสอบอ็อบเจกต์ `summitV230` หลังรัน 365 วัน พบ `negotiators: { A: { headId, chiefId, hardlinerId }, B: { headId, chiefId, hardlinerId } }` เก็บ ID แบบคงที่ตั้งแต่เปิดโต๊ะเจรจา
- **สาเหตุรากเหง้า (Root Cause):**
  1. `summitV230` ไม่รีเฟรช `negotiators` จาก `st.positions` หากผู้นำหรือทูตเสียชีวิต/แปรพักตร์ระหว่างการประชุม
  2. `resolveAssassinationV240` ตรวจสอบการแปรพักตร์ของ `planner` (บรรทัด `23996`) แต่ไม่ตรวจสอบกรณี `target` แปรพักตร์มาอยู่ `sponsorStateId` แล้ว และเรียก `handleNPCDeath` + `unassignNPCFromPosts` ซ้ำซ้อนหลัง `handleNPCSuccession(world, target, 'death')` (บรรทัด `24036–24038`)
- **ผลกระทบแบบโดมิโน (Domino Impact):**
  - การประชุมสันติภาพยังอ้างอิงทูตที่เสียชีวิตหรือแปรพักตร์ไปแล้ว และแผนลอบสังหารอาจยิงเป้าหมายที่แปรพักตร์มาอยู่ฝ่ายตนเอง
- **แนวทางแก้ไข:**
  - รีเฟรช `negotiators` ใน `summitV230` หากพบ `!world.npcs[id]?.alive || world.npcs[id]?.stateId !== stateId` และเพิ่มเงื่อนไขยกเลิกแผนลอบสังหารหาก `target.stateId === plot.sponsorStateId` (ยกเว้น `TRAITOR_HUNT` ก่อนถึงมือ)

---

## การตรวจสอบความเป็นกลางและการเกิดแบบ Organic (Strict Neutrality & Organic Emergence)

- **ผลการตรวจสอบ:** ผ่านเกณฑ์ความเป็นกลางอย่างเคร่งครัด (`PASS`)
- **หลักฐานจากโค้ดและ Telemetry:**
  - `world.aiSandbox` มีค่าเริ่มต้นเป็น `true` และ `world.playerStateId` (`'TH'`) ถูกใช้งานเฉพาะเมื่อ `world.aiSandbox === false` เท่านั้น (ตรวจพบครบทุกจุดในบรรทัด `6409, 6432, 7825, 23236, 23801, 24321, 24350, 28061, 28610, 29164, 35507`)
  - ในโหมดสังเกตการณ์ 400 วัน คดีอื้อฉาว (`SE, NZ, PT`), การแปรพักตร์ (`IQ`), และการลอบสังหาร (`NZ`) เกิดขึ้นแบบกระจายตัวตามค่าความกดดันจริงของแต่ละรัฐโดยไม่มีการล็อกเป้าหรือให้สิทธิพิเศษแก่รัฐใดรัฐหนึ่ง
