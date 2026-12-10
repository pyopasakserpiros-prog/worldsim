# รายงานการตรวจสอบเชิงลึกซ้ำรอบที่ 2 (Pass-2 Deep Forensic Re-Audit Report): R2W2-01
## ระบบสมอง NPC, เครือข่ายอำนาจ 2.0 และสายอาชีพสถาบัน (NPC Minds, Power Network 2.0 & Institutional Careers)

- **รหัสผู้ตรวจ:** Auditor R2W2-01
- **เป้าหมายการตรวจ:** World 2026 v2.7.1 (`/working_dir/c_e0709140ac013b10/world2026_dev/src/engine.js`, `src/ui.js`)
- **วันที่ตรวจ:** 2026-12-10
- **โหมดการตรวจ:** Read-Only Static Forensic Audit + Multi-Year Node.js Empirical Probes (`seed = 20261210`, จำลองต่อเนื่อง 5 ปีเต็ม / 1,825 วัน พร้อม Snapshot รายปีและ Directed Probe เฉพาะจุด)
- **การคัดกรองไม่ให้ซ้ำกับ Pass-1:** ตรวจสอบเทียบกับ `W2_01_npc_minds_power_careers.md` (18 รายการ `W2-01-01` ถึง `W2-01-18`) เรียบร้อยแล้ว — **ข้อค้นพบทั้ง 12 รายการในรายงานฉบับนี้เป็นข้อค้นพบใหม่ 100% ที่ไม่ซ้ำกับ Pass-1**
- **ขอบเขตหลักของการตรวจรอบที่ 2:**
  1. การเสื่อมถอยและผลกระทบของความทรงจำ NPC (`recordNPCMemory`, `recordNPCMemory20`, `npc.memories`)
  2. การแพร่กระจายความแค้น/ความภักดีและกราฟความสัมพันธ์ (`addOrUpdateNPCRelationship`, `buildNPCRelationshipNetworkV170`, `npc.loyalty`, `triggerMilitaryCoup`)
  3. วัฏจักรกราฟอำนาจกลุ่มการเมืองและ Power Chains (`analyzeStatePowerNetwork`, `runInternalPoliticsAndFactionsCycle`)
  4. คิวการเลื่อนขั้นสถาบัน บันไดการเมือง v2.7.0 และการสูญพันธุ์ของสายอาชีพ (`runAnnualGenerationalAndCareerCycle`, `stepPoliticsCareerLadderV270`, `executeMidLifeSwitchV270`, `convertYouthToNpcV270`)
  5. ขอบเขตการเกษียณ/อายุขัย และภาวะขาดแคลน/บวมของพูล NPC (`runAnnualLifePathAndYouthCycleV270`, `capStateAliveNpcsV250`, `holdParliamentSession` wrapper v2.6.0)
  6. ความเป็นกลางเชิงโครงสร้าง (Strict Neutrality), 100% Organic Emergence และ Pure Observer Integrity

---

## สรุปภาพรวมผลการตรวจสอบรอบที่ 2 (Executive Summary)

| ระดับความรุนแรง | จำนวน | รหัสรายการใหม่ (ไม่ซ้ำ Pass-1) |
|---|---:|---|
| **P0 (Critical)** | **3** | `R2W2-01-01`, `R2W2-01-02`, `R2W2-01-03` |
| **P1 (High)** | **6** | `R2W2-01-04`, `R2W2-01-05`, `R2W2-01-06`, `R2W2-01-07`, `R2W2-01-08`, `R2W2-01-09` |
| **P2 (Medium)** | **3** | `R2W2-01-10`, `R2W2-01-11`, `R2W2-01-12` |
| **P3 (Low)** | **0** | — |
| **รวมข้อค้นพบใหม่ทั้งหมด** | **12** | ครอบคลุม NPC Pool Shredding, Career Ladder Corruption, Zombie Heads of State, Dead Memory/Loyalty, Power Chain Cycles, Coup Integrity, Retirement Leaks, Neutrality & Pure Observer |

### ตัวเลขหลักฐานเชิงประจักษ์จากการรัน Node.js Probe (`seed = 20261210`, 0 → 1,825 วัน / 5 ปี)
- **NPC Pool Shredding & Career Extinction:** ระบบตัดยอด `2,550` ใน `runAnnualLifePathAndYouthCycleV270` ลบ NPC ที่ยังมีชีวิตและยังไม่เกษียณทิ้งอย่างเงียบๆ อย่างน้อย **715 คนใน 5 ปี** (มากกว่ายอดตายจริง `24` คนถึง **30 เท่า**) ส่งผลให้ **8 สายอาชีพเฉพาะทางสูญพันธุ์เหลือ 0–1 คนทั่วโลก** (`APPLICANT: 44→0`, `BATTALION_COMMANDER: 36→0`, `SQUADRON_COMMANDER: 35→0`, `TRAINING_OFFICER: 35→0`, `JOURNALIST_MEDIA: 35→0`, `PROFESSOR_ACADEMIC: 35→0`, `ENGINEER_OFFICER: 36→1`, `MEDICAL_OFFICER: 36→1`, `OPERATIONS_OFFICER: 36→1`) และทิ้ง **Dangling IDs มหาศาล** (`partyMembers: 703`, `npcRels: 1,215`, `kinMembers: 209`, `companyCfo: 5`, `factionLeaders: 3`)
- **Corrupted & Zombie Heads of State:** พบ **8 รัฐ** ที่ผู้นำรัฐมี `npc.positionId !== 'HEAD_OF_STATE'` โดย **`US` (`NPC_1785`) และ `JP` (`NPC_1101`)** ถูกลดขั้นเป็น `'MID_OFFICER'` โดย `stepPoliticsCareerLadderV270` และ **4 รัฐ (`RU`, `ID`, `MM`, `DZ`)** มีผู้นำรัฐที่กลายเป็นซอมบี้ `positionId: 'RETIRED', tier: 0, authority: 5, retired: false` จากบั๊กกู้คืนใน `holdParliamentSession` wrapper v2.6.0 — พร้อม NPC อีก **7 คน** ที่ได้ตำแหน่งผี `'COMMERCE_MINISTER'` (ไม่มีใน `POSITION_MATRIX`) และ **171 คน** ที่ `positionId` ขัดแย้งกับ `tier/stage`
- **Dead Memory & Frozen Loyalty:** `npc.memories` มี **0 จุดการอ่าน** ในทั้ง `src/engine.js` (41,565 บรรทัด) และไม่มี decay (`2,061` ความทรงจำปี 2026 ค้างเดิมหลังผ่านไป 5 ปี), `rel.loyalty` / `rel.reciprocity` มี **0 จุดการอ่าน** และค้างค่า `70/75` แม้เปลี่ยนจากพันธมิตรเป็นศัตรู (`strength: -90`), ค่า `npc.loyalty` ระดับตัวละครเปลี่ยนเพียง **2 / 2,115 คน (0.09%)** ใน 5 ปี, และ **5,253 / 7,151 ลิงก์ความสัมพันธ์ (73.5%)** เป็นลิงก์ทางเดียว (asymmetric)
- **Power Graph Cycles:** `world.powerNetworks[].powerChains` มี **43 cycles**, **23 self-loops (`person:X → person:X`)**, และ **28 deleted person nodes** ภายใน 5 ปี
- **Strict Neutrality & Pure Observer:** `runAnnualLifePathAndYouthCycleV270` วนตามลำดับ insertion ของ `world.npcs` และหยุดที่ `lpAssigned < 16` ทำให้ 100% ของโควตาปีแรกตกอยู่กับ 7 รัฐแรกเท่านั้น (`TH, US, CN, NL, DE, RU, JP`) และยังมี `world.aiSandbox === false && st.id === world.playerStateId` ผูกกับ `'TH'` ค้างอยู่ในระบบย่อยอีก **11 จุด**

---

## รายละเอียดข้อค้นพบใหม่ทั้งหมด (Detailed Forensic Findings)

---

### `R2W2-01-01` — ระบบตัดยอด NPC ที่ 2,550 (`runAnnualLifePathAndYouthCycleV270`) ลบ NPC ที่ยังมีชีวิตอย่างน้อย 715 คน ทำให้ 8 สายอาชีพเฉพาะทางสูญพันธุ์และทิ้ง Dangling IDs กว่า 2,100 จุด

- **ระดับความรุนแรง:** P0
- **ตำแหน่งโค้ด:**
  - `src/engine.js:40204-40239` (`runAnnualLifePathAndYouthCycleV270`)
  - `src/engine.js:24930-24963` (`capStateAliveNpcsV250`)
  - `src/engine.js:2500-2571` (`runAnnualGenerationalAndCareerCycle`)
- **หลักฐานจาก Node.js Probe (`seed = 20261210`, 5 ปี / 1,825 วัน):**
  - จำนวน `world.npcs` เริ่มต้นที่ Tick 0 = `2,884` คน → ปีที่ 1–5 ถูกบีบค้างที่ **`2,550` คนเป๊ะทุกปี** (`dead = 0`)
  - ตรวจจับการหายไปของ NPC ที่ `alive && !retired` ในวันสิ้นปีเทียบกับยอดตาย/เกษียณจริงในวันเดียวกัน:
    - Day 365: `vanishedFromActive=409, deathsToday=11, retToday=25` → **ถูกลบทั้งเป็น >= 373 คน**
    - Day 730: `vanishedFromActive=97, deathsToday=0, retToday=16` → **ถูกลบทั้งเป็น >= 81 คน**
    - Day 1095: `vanishedFromActive=101, deathsToday=1, retToday=25` → **ถูกลบทั้งเป็น >= 75 คน**
    - Day 1460: `vanishedFromActive=117, deathsToday=0, retToday=20` → **ถูกลบทั้งเป็น >= 97 คน**
    - Day 1825: `vanishedFromActive=127, deathsToday=0, retToday=38` → **ถูกลบทั้งเป็น >= 89 คน**
    - **รวม 5 ปี:** ลบ NPC ที่ยังมีชีวิตและทำงานอยู่ทิ้งอย่างน้อย **715 คน** (เทียบกับยอดตายจริงตลอด 5 ปีเพียง `world.metrics.deaths = 24`)
  - **การสูญพันธุ์ของสายอาชีพสถาบัน (Tick 0 → Year 5):**
    - `APPLICANT`: `44 → 0` (สูญพันธุ์ 100%)
    - `BATTALION_COMMANDER`: `36 → 0` (สูญพันธุ์ 100%)
    - `SQUADRON_COMMANDER`: `35 → 0` (สูญพันธุ์ 100%)
    - `TRAINING_OFFICER`: `35 → 0` (สูญพันธุ์ 100%)
    - `JOURNALIST_MEDIA`: `35 → 0` (สูญพันธุ์ 100%)
    - `PROFESSOR_ACADEMIC`: `35 → 0` (สูญพันธุ์ 100%)
    - `ENGINEER_OFFICER`: `36 → 1` (หาย 97%)
    - `MEDICAL_OFFICER`: `36 → 1` (หาย 97%)
    - `OPERATIONS_OFFICER`: `36 → 1` (หาย 97%)
    - `MID_OFFICER`: `88 → 22` (หาย 75%)
  - **Dangling Pointers ที่ถูกทิ้งไว้ทั่วโลกหลังผ่านไป 5 ปี:**
    - `world.partyV260.parties[].memberIds`: **703 IDs ที่ถูกลบไปแล้ว**
    - `npc.relationships[].targetId`: **1,215 ลิงก์ที่ชี้ไป NPC ที่ถูกลบไปแล้ว**
    - `world.kinV250.houses[].memberIds`: **209 IDs ที่ถูกลบไปแล้ว**
    - `world.companies[].cfoId`: **5 แห่ง**, `company.founderId`: **2 แห่ง**, `st.factions[].leaderNpcId`: **3 แห่ง**, `kinV250.parentIds`: **3 จุด**, `world.militaryUnits[].commanderId`: **2 หน่วย**
- **สาเหตุรากเหง้า (Root Cause):**
  1. โลกเริ่มต้นมี 2,884 NPCs และ `runAnnualGenerationalAndCareerCycle` (บรรทัด 2547–2571) สร้างบุคลากรใหม่เพิ่มปีละ ~134 คน (รวม 672 คนใน 5 ปี) แต่ `runAnnualLifePathAndYouthCycleV270` (บรรทัด 40205, 40235) ตั้งเกณฑ์ `if (npcKeysAfter.length > 2580)` แล้วสั่ง `delete world.npcs[removable[k]]` ให้เหลือ `2550` ทันที กลายเป็นวงจร **"สร้างใหม่แล้วบดทิ้ง" (Spawn-and-Shred Treadmill)** ทุกสิ้นปี
  2. ในสูตรเรียงลำดับ `removable.sort` บรรทัด 40232: `if ((na.tier || 1) !== (nb.tier || 1)) return (na.tier || 1) - (nb.tier || 1);` — การใช้ `na.tier || 1` ทำให้ `tier === 0` (`APPLICANT`, `CADET_TRAINEE`) ถูกตีค่าเป็น `1` เท่ากับ `JUNIOR_OFFICER`, `MID_OFFICER`, `BATTALION_COMMANDER`, `JOURNALIST_MEDIA`, `PROFESSOR_ACADEMIC` แล้วเรียงตามอายุมากสุดก่อน (`nb.age - na.age`) จึงกวาดล้างสายอาชีพกลางและผู้เชี่ยวชาญอายุ 30–55 ปีทิ้งก่อนใคร
  3. `protectedIds` (บรรทัด 40206–40224) ไม่คุ้มครอง `st.factions[].leaderNpcId`, `co.cfoId`, `co.ctoId`, `world.militaryUnits[].commanderId`, `world.fieldArmies[].commanderId`, และ `delete world.npcs[id]` ไม่มีการเก็บกวาดอ้างอิงใน `parties`, `kinV250`, `relationships` เลย (เช่นเดียวกับ `capStateAliveNpcsV250` บรรทัด 24960)
  4. `runAnnualGenerationalAndCareerCycle` (บรรทัด 2509–2526) มีสายเลื่อนขั้นแค่ `APPLICANT → CADET_TRAINEE → JUNIOR_OFFICER → MID_OFFICER → SENIOR_OFFICIAL` ไม่มีทางเลื่อนหรือเติมคนกลับเข้าสู่ 8 สายอาชีพเฉพาะทางที่ถูกบดทิ้ง
- **แนวทางแก้ไข (Fix Recommendation):**
  1. ยกเลิกการลบ NPC ที่ `alive && !retired` ออกจาก `runAnnualLifePathAndYouthCycleV270` — ให้ลบเฉพาะ `!n.alive` (หรือ `n.retired && !isReferenced`) และปรับ `targetPerState` ใน `runAnnualGenerationalAndCareerCycle` ให้สัมพันธ์กับเพดานรวม (เช่น คุมจำนวนการรับสมัครใหม่แทนการสร้างแล้วลบทิ้ง)
  2. แก้ `(na.tier || 1)` เป็น `(na.tier ?? 1)` และเขียน helper `purgeNPCSafely(world, npcId)` ที่ล้างอ้างอิงใน `relationships`, `partyV260.parties[].memberIds`, `kinV250.houses[].memberIds`, `factions`, `companies`, `militaryUnits` ทุกครั้งก่อน `delete world.npcs[npcId]`
  3. เพิ่มเส้นทางเลื่อนขั้นจาก `JUNIOR_OFFICER`/`MID_OFFICER` เข้าสู่สายอาชีพเฉพาะทาง (`BATTALION_COMMANDER`, `SQUADRON_COMMANDER`, `PROFESSOR_ACADEMIC`, `JOURNALIST_MEDIA`, ฯลฯ) ตาม `occupationTrack` เมื่อตำแหน่งว่างหรือจำนวนต่ำกว่าโควตาขั้นต่ำ

---

### `R2W2-01-02` — `stepPoliticsCareerLadderV270` และ `executeMidLifeSwitchV270` ลดขั้นผู้นำรัฐ (`HEAD_OF_STATE`) เป็น `MID_OFFICER`, ตั้งตำแหน่งผี `'COMMERCE_MINISTER'` และทำให้ NPC 171 คนหลุดซิงก์

- **ระดับความรุนแรง:** P0
- **ตำแหน่งโค้ด:**
  - `src/engine.js:39912-39926` (`stepPoliticsCareerLadderV270`)
  - `src/engine.js:40014-40020` (`executeMidLifeSwitchV270`)
- **หลักฐานจาก Node.js Probe (`seed = 20261210`, Year 5):**
  - ตรวจสอบ `Engine.POSITION_MATRIX`: มี 49 คีย์ และ **`POSITION_MATRIX.hasOwnProperty('COMMERCE_MINISTER') === false`**
  - พบ NPC ที่มี `positionId: 'COMMERCE_MINISTER'` ที่ไม่มีอยู่จริงในระบบ **7 คน** (เช่น `NPC_1212` รมว.ต่างประเทศสหรัฐฯ, `NPC_1293` ผู้ว่าฯ บราซิล, `NPC_3592` ผบ.ทบ.ฟินแลนด์)
  - พบ NPC ในสาย `politicsLadderV270` ที่ `positionId` ขัดแย้งกับ `tier`/`stage`/`POSITION_MATRIX` ถึง **171 คน**
  - **ร้ายแรงที่สุด — ผู้นำรัฐระดับมหาอำนาจถูกลดขั้นเป็น `MID_OFFICER`:**
    - `US` (`NPC_1785`): `st.positions.HEAD_OF_STATE === 'NPC_1785'` แต่ `npc.positionId === 'MID_OFFICER'`, `ladStage: 'CITY_COUNCILOR'`, `positionTitle: 'ผู้นำรัฐ / นายกรัฐมนตรี (Head of State)'`, `tier: 4, stage: 7`
    - `JP` (`NPC_1101`): `st.positions.HEAD_OF_STATE === 'NPC_1101'` แต่ `npc.positionId === 'MID_OFFICER'`, `ladStage: 'CITY_COUNCILOR'`
- **สาเหตุรากเหง้า (Root Cause):**
  1. ใน `stepPoliticsCareerLadderV270` (บรรทัด 39912–39921) ผู้พัฒนาใส่เงื่อนไขป้องกัน `!['HEAD_OF_STATE', 'PRIME_MINISTER', 'PARTY_LEADER'].includes(npc.positionId)` เฉพาะขั้น `CABINET_MINISTER` (บรรทัด 39919) แต่ **ลืมป้องกันในขั้น `CITY_COUNCILOR`, `CITY_GOVERNOR`, และ `NATIONAL_MP`** ทำให้ผู้นำรัฐหรือรัฐมนตรีที่ถูกดึงเข้า `politicsLadderV270` ตั้งแต่ขั้น `LOCAL_ORGANIZER` ถูกเขียนทับ `npc.positionId = 'MID_OFFICER'` หรือ `'SENIOR_OFFICIAL'` เมื่อขยับขั้นบันได ส่งผลให้ `evaluateNPCUnifiedMind` อ่าน `POSITION_MATRIX['MID_OFFICER']` และริบสิทธิ์ผู้นำรัฐทั้งหมดทิ้ง
  2. ทั้ง `stepPoliticsCareerLadderV270` (บรรทัด 39920) และ `executeMidLifeSwitchV270` (`ACADEMIC_TO_EDUCATION_MINISTER`, บรรทัด 40017) เขียน `npc.positionId = 'COMMERCE_MINISTER'` ซึ่งเป็นคีย์ที่ไม่มีอยู่ใน `POSITION_MATRIX` และ `FORMAL_POSITION_MAP_V200` ทำให้ `posDef` เป็น `{}` และ `formalPosition` ตกกลับเป็น `'Bureaucrat'`
  3. การเปลี่ยนตำแหน่งทั้งหมดเขียนทับ `npc.positionId` ตรงๆ โดยไม่เรียก `promoteNPC` จึงไม่ปรับ `tier`, `stage`, `authority`, `positionTitle`, `formalPosition`, `careerHistory` และเมื่อถึง `PARTY_LEADER` (บรรทัด 39923) เขียนทับ `party.leaderId = npc.id` โดยไม่ปลดหัวหน้าพรรคเดิมและไม่ซิงก์ `st.positions.PARTY_LEADER`
- **แนวทางแก้ไข (Fix Recommendation):**
  1. ใน `stepPoliticsCareerLadderV270` ให้เปรียบเทียบ `POSITION_MATRIX[targetPosId].stage > (POSITION_MATRIX[npc.positionId]?.stage || 0)` เสมอ ห้ามลดขั้น NPC ที่มีตำแหน่งสูงกว่าอยู่แล้ว และเรียกผ่าน `promoteNPC` (พร้อม `unassignNPCFromPosts` กรณีเปลี่ยนตำแหน่งระดับชาติ)
  2. แทนที่ `'COMMERCE_MINISTER'` ด้วยตำแหน่งที่มีจริงใน `POSITION_MATRIX` (เช่น `'INDUSTRY_MINISTER'` หรือ `'FINANCE_MINISTER'` หรือเพิ่ม `'COMMERCE_MINISTER'` เข้าทั้ง `POSITION_MATRIX` และ `FORMAL_POSITION_MAP_V200`)
  3. เมื่อเปลี่ยน `party.leaderId` ให้ปลด `oldLeader.partyRole = 'MEMBER'` และอัปเดต `st.positions.PARTY_LEADER` / `OPPOSITION_LEADER` ให้สอดคล้องกัน

---

### `R2W2-01-03` — `holdParliamentSession` Wrapper v2.6.0 คืนชีพผู้นำรัฐที่ถูกปลดให้กลายเป็นซอมบี้ `positionId: 'RETIRED', tier: 0, authority: 5` (พบใน 4 ประเทศ `RU`, `ID`, `MM`, `DZ`)

- **ระดับความรุนแรง:** P0
- **ตำแหน่งโค้ด:**
  - `src/engine.js:35730-35739` (`holdParliamentSession` v2.6.0 wrapper)
  - `src/engine.js:2599-2609` (`retireNPC`)
- **หลักฐานจาก Node.js Probe (`seed = 20261210`, Year 5):**
  - พบ NPC ที่มี `alive: true && retired: false` แต่ถือ `positionId: 'RETIRED', tier: 0` จำนวน **4 คน** และทั้ง 4 คนคือ **ผู้นำรัฐ (`st.positions.HEAD_OF_STATE`) ของ 4 ประเทศ**:
    - `RU`: `NPC_1928` (`age: 54, retired: false, posId: 'RETIRED', tier: 0, stage: 7, posTitle: 'ข้าราชการบำนาญ / ผู้อาวุโส (Retired Elder)'`)
    - `ID`: `NPC_2121` (`age: 52, retired: false, posId: 'RETIRED', tier: 0, stage: 7`)
    - `MM`: `NPC_2179` (`age: 61, retired: false, posId: 'RETIRED', tier: 0, stage: 7`)
    - `DZ`: `NPC_3788` (`age: 69, retired: false, posId: 'RETIRED', tier: 0, stage: 7`)
- **สาเหตุรากเหง้า (Root Cause):**
  - เมื่อ `holdParliamentSession(world, stateId, 'auto')` เรียก `_origHoldParliamentSessionV260` (บรรทัด 35730) ฟังก์ชันเดิมอาจสั่งปลดผู้นำด้วย `retireNPC(world, preHeadNpc)` ซึ่งเปลี่ยน `preHeadNpc.retired = true`, `positionId = 'RETIRED'`, `positionTitle = 'ข้าราชการบำนาญ...'`, `tier = 0`, `authority = 5` และแต่งตั้งคนใหม่เป็น `HEAD_OF_STATE`
  - จากนั้น wrapper v2.6.0 (บรรทัด 35731–35737) พยายาม "ยกเลิกการปลดแบบเก่า" โดยคืนค่าเพียง 2 ฟิลด์คือ `preHeadNpc.retired = false` และ `st.positions.HEAD_OF_STATE = preHeadId` แต่ **ลืมคืนค่า `positionId`, `positionTitle`, `tier`, `authority`** และไม่ปลดตัวแทนที่ `_origHoldParliamentSessionV260` เพิ่งเลื่อนขั้นเป็น `HEAD_OF_STATE` ไปแล้ว
  - ผลกระทบลูกโซ่: เนื่องจาก `preHeadNpc.tier === 0` และ `positionId === 'RETIRED'` ลูป `stepDay` จะข้ามไม่รัน `evaluateNPCUnifiedMind` ให้ผู้นำของรัสเซีย อินโดนีเซีย เมียนมา และแอลจีเรียอีกเลยตลอดวาระ (สมองหยุดทำงานถาวร)
- **แนวทางแก้ไข (Fix Recommendation):**
  - เก็บ snapshot ของ `preHeadNpc` (`positionId`, `positionTitle`, `tier`, `authority`, `stage`) และ `newHeadId` ก่อนเรียก `_origHoldParliamentSessionV260` และหากต้อง revert ให้คืนค่าทุกฟิลด์ (หรือเรียก `promoteNPC(world, preHeadNpc, 'HEAD_OF_STATE')`) พร้อมลดตำแหน่ง `newHead` ที่ถูกแต่งตั้งชั่วคราวกลับสู่ตำแหน่งเดิม หรือไม่ให้ `_origHoldParliamentSessionV260` สั่ง `retireNPC` เมื่อ `world.partyV260` เปิดใช้งานอยู่

---

### `R2W2-01-04` — ระบบความทรงจำ NPC (`npc.memories`) เป็น Write-Only 100% ไม่มีการเสื่อมถอย (Zero Decay) และ `recordNPCMemory` ล้างความทรงจำสำคัญของ `recordNPCMemory20` ทิ้งโดยไม่เรียงความสำคัญ

- **ระดับความรุนแรง:** P1
- **ตำแหน่งโค้ด:**
  - `src/engine.js:1643-1649` (`recordNPCMemory`)
  - `src/engine.js:10844-10859` (`recordNPCMemory20`)
  - `src/engine.js:2979` (save serializer memory wipe)
- **หลักฐานจาก Node.js Probe & Static Audit (`src/engine.js` 41,565 บรรทัด):**
  - ตรวจสอบทุกจุดที่อ้างอิง `.memories` ใน `src/engine.js` ทั้งไฟล์พบเพียง **11 บรรทัด** โดยเป็น write-only ทั้งหมด (**0 จุดที่ AI, Decision Arbiter, Grudge, Coup หรือ Politics อ่าน `npc.memories` ไปใช้ตัดสินใจ**)
  - หลังจำลอง 5 ปี (`tick = 1825`): `totalMemories = 5,588`, `withDecay = 0`, `withWeight = 0`, โดยยังมี **ความทรงจำปี 2026 ค้างอยู่ 2,061 รายการ** โดยไม่มีค่าเสื่อมถอยตามเวลา
  - มีความทรงจำที่ไม่มี `importance` (จาก `recordNPCMemory`) ถึง **5,251 รายการ** เทียบกับที่มี `importance` (จาก `recordNPCMemory20`) เพียง **337 รายการ**
- **สาเหตุรากเหง้า (Root Cause):**
  1. `recordNPCMemory` (บรรทัด 1645–1647) แทรก `{ year, text }` (ไม่มี `importance` / `type`) แล้วตัดหางที่ `npc.memories.length = 10` ทันทีโดยไม่เรียงลำดับความสำคัญ ทำให้ความทรงจำระดับ `importance = 80..90` (เช่น ชัยชนะสงคราม, การถูกปลด, ความพ่ายแพ้) จาก `recordNPCMemory20` ถูกดันตกขอบหายไปเมื่อเกิดเหตุการณ์ทั่วไป (เช่น เลื่อนขั้น/ย้ายงาน)
  2. แม้ใน `recordNPCMemory20` (บรรทัด 10856) สูตร `(b.importance || 50) + (b.year || 2026) * 0.5` ให้ค่าน้ำหนักต่อ 1 ปีเพียง `0.5` คะแนน ทำให้เหตุการณ์ปี 2026 (`importance = 90`) ชนะเหตุการณ์ปัจจุบันปี 2060 (`importance = 70`) ไปอีก 40 ปีโดยไม่เสื่อมถอย
  3. บรรทัด 2979 ในตัวบีบอัดเซฟสั่ง `npc.memories = t >= 3 ? npc.memories.slice(0, 2) : [];` ล้างความทรงจำของ NPC `tier < 3` ทิ้งเกลี้ยงเมื่อบันทึกเกม
  4. ไม่มีฟังก์ชันใดอ่าน `npc.memories` เพื่อป้อนเข้าสู่การตัดสินใจ ความแค้น หรือความภักดี
- **แนวทางแก้ไข (Fix Recommendation):**
  1. รวม `recordNPCMemory` ให้เรียก `recordNPCMemory20(npc, year, 'general', text, 45)` เป็นทางเดียว เพื่อไม่ให้เกิดการตัดหางทับกันโดยไม่เรียง `importance`
  2. เพิ่มสูตร time-decay แบบชี้ขาด เช่น `effectiveScore = mem.importance * Math.exp(-0.08 * (world.year - mem.year))` (หรือคงความทรงจำ trauma/betrayal ที่เสื่อมช้ากว่า `0.02/ปี`)
  3. เชื่อมการอ่าน `npc.memories` (`defeat`, `demotion`, `betrayal`, `victory`) เข้ากับ `evaluateNPCDecision20`, `triggerMilitaryCoup`, และ `recalculateNPCPowerModel` (เช่น ความทรงจำ `demotion`/`defeat` เพิ่มความระแวง/โอกาสก่อกบฏหรือลดความภักดี)

---

### `R2W2-01-05` — การแพร่กระจายความแค้น/ความภักดีล้มเหลว: `rel.loyalty`/`rel.reciprocity` แช่แข็งถาวร (0 จุดอ่าน), `npc.loyalty` นิ่ง 99.91% ใน 5 ปี และ 73.5% ของกราฟความสัมพันธ์เป็นลิงก์ทางเดียว

- **ระดับความรุนแรง:** P1
- **ตำแหน่งโค้ด:**
  - `src/engine.js:10807-10841` (`addOrUpdateNPCRelationship`)
  - `src/engine.js:8810-8851` (`buildNPCRelationshipNetworkV170`)
  - `src/engine.js:10776, 10782, 10795, 11990, 12126` (one-way callers)
- **หลักฐานจาก Node.js Probe (`seed = 20261210`):**
  - **Directed Ally → Enemy Flip Probe:** เรียก `addOrUpdateNPCRelationship(world, A, B, 'ally', 85, ...)` แล้วตามด้วย `addOrUpdateNPCRelationship(world, A, B, 'enemy', -90, ...)`:
    - ผลลัพธ์บน `A → B`: `{ type: 'enemy', strength: -90, trust: 60, loyalty: 70, reciprocity: 75 }` — **ศัตรูอาฆาต `-90` แต่ยังมี `loyalty: 70`, `reciprocity: 75`, `trust: 60`!**
  - **ผลจำลองจริง 5 ปี:**
    - ลิงก์ความสัมพันธ์ทั้งหมด `7,151` ลิงก์ เป็นลิงก์ทางเดียว (asymmetric: `A→B` มีแต่ `B→A` ไม่มี) ถึง **5,253 ลิงก์ (73.5%)** (และมีอยู่แล้ว `2,585/6,051` ตั้งแต่ Tick 0)
    - พบศัตรู/คู่แข่ง (`enemy`/`rival`/`suspectedEnemy`) ในเกมจริงที่มี `rel.loyalty >= 60` จำนวน **11 คู่**
    - ค่า `npc.loyalty` ระดับตัวละครใน NPC ที่รอดชีวิตครบ 5 ปี เปลี่ยนแปลงเพียง **2 จาก 2,115 คน (0.09%)** — อีก 99.91% นิ่งสนิทตั้งแต่เกิดจนตาย
    - ตรวจ static grep ทั้ง `src/engine.js`: `rel.loyalty` และ `rel.reciprocity` มี **0 จุดการอ่าน**
- **สาเหตุรากเหง้า (Root Cause):**
  1. `addOrUpdateNPCRelationship` (บรรทัด 10829–10839) ในสาขา `else` (อัปเดตความสัมพันธ์เดิม) อัปเดตเฉพาะ `type`, `strength`, `trust` (±8/-12) แต่ **ไม่เคยอัปเดต `rel.loyalty` และ `rel.reciprocity`** เลย และในสาขาสร้างใหม่ (บรรทัด 10816) ไม่ได้ `clamp(strength, -100, 100)`
  2. `addOrUpdateNPCRelationship` เขียนเฉพาะ `npcA.relationships` ไม่สร้าง/อัปเดตลิงก์ย้อนกลับบน `npcB` (ยกเว้นฝั่งครอบครัว v2.5.0 ที่เรียกเอง 2 ครั้ง) ทำให้จุดเรียกทางการเมือง/ทหาร/ข่าวกรองทั้งหมด (บรรทัด 10776, 10782, 10795, 11990, 12126) เป็นความสัมพันธ์ทางเดียวทั้งหมด เช่น ผู้นำรัฐมองแม่ทัพเป็น `suspectedEnemy` แต่แม่ทัพไม่รู้ตัวและไม่มีความแค้นตอบกลับ
  3. ไม่มีกลไก propagation เมื่อเกิดการปลด การรัฐประหาร การลอบสังหาร หรือความพ่ายแพ้ (ไม่แพร่ความแค้นไปยังสมาชิกตระกูล/พรรค/พันธมิตรของฝ่ายที่ถูกกระทำ และไม่ปรับ `npc.loyalty`)
- **แนวทางแก้ไข (Fix Recommendation):**
  1. ใน `addOrUpdateNPCRelationship` ให้คำนวณและอัปเดต `rel.loyalty` และ `rel.reciprocity` ตาม `isPos` และ `strength` (เช่น เมื่อเปลี่ยนเป็น `enemy`/`rival` ให้ลด `trust`, `loyalty`, `reciprocity` ลงอย่างแรงตามสัดส่วน `strength`) พร้อม `clamp(strength, -100, 100)` ทั้งตอนสร้างและอัปเดต
  2. เพิ่มพารามิเตอร์ `reciprocal = !hidden` ใน `addOrUpdateNPCRelationship` เพื่อสร้าง/ปรับลิงก์ย้อนกลับบน `npcB` อัตโนมัติสำหรับความสัมพันธ์เปิดเผย (เช่น `rival`, `enemy`, `politicalPartner`, `ally`)
  3. ผูกเหตุการณ์สำคัญ (การปลด, รัฐประหาร, คดีอื้อฉาว, การแบนพรรค) เข้ากับฟังก์ชัน `propagateGrudgeAndLoyalty(world, actor, target, delta)` เพื่ออัปเดต `npc.loyalty` ของตัวละครและพันธมิตร/ญาติใกล้ชิดอย่างเป็นระบบ

---

### `R2W2-01-06` — `world.powerNetworks[].powerChains` เกิด Graph Cycles 43 จุด, Self-Loops (`A → A`) 23 จุด และโหนดผี 28 จุด พร้อม Ring Cycle แบบตายตัวใน `buildNPCRelationshipNetworkV170`

- **ระดับความรุนแรง:** P1
- **ตำแหน่งโค้ด:**
  - `src/engine.js:10712-10745` (`analyzeStatePowerNetwork`)
  - `src/engine.js:8817-8849` (`buildNPCRelationshipNetworkV170`)
- **หลักฐานจาก Node.js Probe (`seed = 20261210`):**
  - ตรวจสอบ `world.powerNetworks[].powerChains` หลังผ่านไป 5 ปี (`totalChainNodes = 559`):
    - **Graph Cycles (โหนดซ้ำในสายโซ่เดียวกัน):** **43 จุด**
    - **Direct Self-Loops (`nodes[i] === nodes[i-1]`):** **23 จุด** (เกิดตั้งแต่ Year 1 จำนวน 8 จุด เช่น `SE`: `['person:NPC_3554', 'person:NPC_3555', 'person:NPC_3555']`, `NO`: `['person:NPC_3567', 'person:NPC_3568', 'person:NPC_3568']`, `DK`, `PT`)
    - **Missing Person Nodes (ชี้ไป NPC ที่ถูกลบจาก `world.npcs`):** **28 โหนด**
  - ตรวจสอบกราฟ `npc.relationships` ที่ Tick 0: พบ **2,440 back-edges (directed cycles)** เพราะ `buildNPCRelationshipNetworkV170` ต่อลิงก์ทุกตัวละครในรัฐเป็นวงกลมตายตัว `list[0] → list[1] → ... → list[N-1] → list[0]`
- **สาเหตุรากเหง้า (Root Cause):**
  1. ใน `analyzeStatePowerNetwork` (บรรทัด 10715–10731) โค้ดนำ `[headNpc, PRIME_MINISTER, topEco, stateCompanies[0], topMedia]` และ `[headNpc, topMil, ...]` มาต่อกันตรงๆ โดย **ไม่คัดกรองโหนดซ้ำ (deduplication)** เมื่อบุคคลเดียวกันติดอันดับสูงสุดหลายมิติ (เช่น `PRIME_MINISTER === topEco` หรือ `headNpc === topMil`) จึงเกิดสายโซ่อำนาจวนลูป `A → A`
  2. `buildNPCRelationshipNetworkV170` (บรรทัด 8833) ใช้ `const peer = list[(i + 1) % list.length]` บนอาร์เรย์ที่เรียงตาม `authority` จากมากไปน้อย ทำให้ตัวละครล่างสุด (`list[N-1]`, เช่น นักเรียนนายร้อยอายุ 18 ปี) เชื่อมกลับไปหาผู้นำสูงสุด (`list[0]`) เกิดเป็น Hamiltonian directed cycle แบบกลไกทุกประเทศ ขัดหลัก Organic Emergence
- **แนวทางแก้ไข (Fix Recommendation):**
  1. ใน `analyzeStatePowerNetwork` ให้กรองโหนดใน `powerChains[].nodes` ด้วย `Set` เพื่อตัดโหนดซ้ำและ self-loops ออก และตรวจสอบ `world.npcs[id]?.alive` ก่อนใส่ทุก `person:${id}`
  2. ใน `buildNPCRelationshipNetworkV170` ให้จับคู่ `peer` ภายในกลุ่ม `track` หรือช่วง `stage` ใกล้เคียงกันแทนการวน `(i + 1) % list.length` และสร้างลิงก์สองทางสำหรับความสัมพันธ์ระดับเพื่อน/คู่แข่ง/พันธมิตร

---

### `R2W2-01-07` — `triggerMilitaryCoup` ไม่ปลดตำแหน่งเดิมของผู้นำรัฐประหาร, ไม่เปลี่ยน `st.regimeCategory`, ไม่สร้างความแค้น และขาด Guard `!retired` / `!st.isExiled`

- **ระดับความรุนแรง:** P1
- **ตำแหน่งโค้ด:**
  - `src/engine.js:3576-3630` (`triggerMilitaryCoup`)
- **หลักฐานจาก Static Forensic Audit:**
  - บรรทัด 3577: `if (!generalNpc || !generalNpc.alive) return ...` — ไม่มี `!generalNpc.retired` และไม่มี `if (st.isExiled)` (นายพลที่เกษียณแล้วหรืออยู่ในรัฐพลัดถิ่นสามารถก่อรัฐประหารได้)
  - บรรทัด 3607: `promoteNPC(world, generalNpc, 'HEAD_OF_STATE')` — ไม่เรียก `unassignNPCFromPosts(world, generalNpc)` ก่อน ทำให้ผู้ก่อรัฐประหารควบตำแหน่ง `HEAD_OF_STATE` + `SUPREME_COMMANDER` / `ARMY_CHIEF` / `DEFENSE_MINISTER` ทันที
  - บรรทัด 3609: เปลี่ยนเพียง `st.governmentType = 'คณะปฏิรูปการปกครองแผ่นดิน (Military Junta)'` แต่ **ไม่เปลี่ยน `st.regimeCategory = 'Military_Junta'`** ส่งผลให้รัฐประชาธิปไตยที่ถูกรัฐประหารยังคงมี `st.regimeCategory === 'Democracy'` และยังจัดเลือกตั้งตามวาระใน `runInternalPoliticsAndFactionsCycle` (บรรทัด 9444, 9499) ราวกับไม่ได้เป็นรัฐบาลทหาร
  - บรรทัด 3604 และ 3624: ใช้ `retireNPC` แทน `handleNPCSuccession(..., 'overthrown'/'arrested')` และ **ไม่เรียก `addOrUpdateNPCRelationship` เพื่อสร้างความสัมพันธ์ `enemy` / ความแค้น** ระหว่างผู้นำที่ถูกโค่นกับนายพลผู้ก่อการ (แถมไม่รีเฟรช `analyzeStatePowerNetwork`)
- **สาเหตุรากเหง้า (Root Cause):** `triggerMilitaryCoup` เป็นฟังก์ชันยุค v1.x ที่ไม่ได้ถูกอัปเกรดให้เชื่อมต่อกับระบบ v2.00 (`regimeCategory`, `handleNPCSuccession`, `addOrUpdateNPCRelationship`, `analyzeStatePowerNetwork`)
- **แนวทางแก้ไข (Fix Recommendation):**
  - เพิ่ม guard `!generalNpc.retired && !st.isExiled`, เรียก `unassignNPCFromPosts(world, generalNpc)` ก่อน `promoteNPC`, ตั้ง `st.regimeCategory = 'Military_Junta'`, ใช้ `handleNPCSuccession` สำหรับฝ่ายแพ้ (`overthrown`/`arrested`), สร้างความสัมพันธ์ `enemy` สองทางระหว่าง `oldLeader` กับ `generalNpc`, และเรียก `analyzeStatePowerNetwork(world, st.id)` หลังจบเหตุการณ์

---

### `R2W2-01-08` — รอยรั่วขอบเขตการเกษียณและอายุขัย: คนเกษียณยังค้างเป็นหัวหน้าพรรค (4), สมาชิกพรรค (19), CFO บริษัท (3), หัวหน้ากลุ่ม (1) และถูกดึงกลับมารับตำแหน่งรัฐมนตรี/กษัตริย์ได้

- **ระดับความรุนแรง:** P1
- **ตำแหน่งโค้ด:**
  - `src/engine.js:2529-2536` (`runAnnualGenerationalAndCareerCycle`)
  - `src/engine.js:2599-2609` (`retireNPC`) & `src/engine.js:2629-2651` (`unassignNPCFromPosts`)
  - `src/engine.js:40105-40120` (`runQuarterlyMidLifeSwitchReviewV270`) & `src/engine.js:39964` (`executeMidLifeSwitchV270`)
  - `src/engine.js:24979` (`buildKinGraphV250`)
- **หลักฐานจาก Node.js Probe (`seed = 20261210`, Year 5):**
  - พบ NPC ที่ `alive: true && retired: true` ยังคงครองบทบาททำงานจริงอยู่:
    - **หัวหน้าพรรคการเมืองที่ยังเปิดทำการ (`partyV260.parties[].leaderId`):** **4 พรรค**
    - **สมาชิกพรรค (`partyV260.parties[].memberIds`):** **19 คน**
    - **CFO บริษัท (`companies[].cfoId`):** **3 แห่ง**
    - **หัวหน้ากลุ่มการเมือง (`st.factions[].leaderNpcId`):** **1 แห่ง**
  - พบ NPC ที่ยังมีสถานะปฏิบัติงานจริง (`!retired`) อายุ `>= 70` ปี เพิ่มจาก `0` (Tick 0) เป็น `9` คน (Year 4) และ `8` คน (Year 5) เพราะไม่มี hard age cap สำหรับการเกษียณ (มีแค่ `rng.chance(0.45)` ที่บรรทัด 2530)
- **สาเหตุรากเหง้า (Root Cause):**
  1. `retireNPC` และ `unassignNPCFromPosts` ไม่ล้าง/สืบทอด `partyV260.parties[].leaderId` (ควรเปิด `startLeadershipContestV260` หรือเลือกหัวหน้าพรรคใหม่), `co.cfoId`, `co.ctoId`, `st.factions[].leaderNpcId`, `fieldArmies[].commanderId`, และ `militaryUnits[].commanderId`
  2. `runQuarterlyMidLifeSwitchReviewV270` (บรรทัด 40105) และ `executeMidLifeSwitchV270` (บรรทัด 39964) ไม่มี guard `!npc.retired` ทำให้คนเกษียณสามารถเข้าเงื่อนไข `ACADEMIC_TO_EDUCATION_MINISTER` (บรรทัด 40119) แล้วถูกแต่งตั้งเข้า `st.positions.COMMERCE_MINISTER` ทั้งที่ `retired: true`
  3. `buildKinGraphV250` (บรรทัด 24979) คัดเลือก `HEAD_OF_STATE` สำหรับรัฐราชาธิปไตยด้วย `.filter((n) => n && n.alive && n.stateId === st.id)` โดยไม่ตรวจ `!n.retired`
- **แนวทางแก้ไข (Fix Recommendation):**
  - ขยาย `unassignNPCFromPosts` ให้เคลียร์ `party.leaderId` (พร้อม trigger เลือกหัวหน้าพรรคใหม่), `co.cfoId/ctoId`, `fac.leaderNpcId`, `fieldArmies`, `militaryUnits`
  - เพิ่ม `!npc.retired` ใน `ACADEMIC_TO_EDUCATION_MINISTER` (และใน `buildKinGraphV250` บรรทัด 24979) และกำหนด hard mandatory retirement age (เช่น อายุ >= 76 สำหรับตำแหน่งราชการ/ทหาร ยกเว้นประมุขตลอดชีพ)

---

### `R2W2-01-09` — ละเมิดความเป็นกลาง (Strict Neutrality): `runAnnualLifePathAndYouthCycleV270` วนตามลำดับ `world.npcs` ทำให้โควตา `lpAssigned < 16` ปีแรกตกเป็นของ `TH` และ 7 รัฐแรก 100%

- **ระดับความรุนแรง:** P1
- **ตำแหน่งโค้ด:**
  - `src/engine.js:40186-40201` (`runAnnualLifePathAndYouthCycleV270`)
- **หลักฐานจาก Node.js Probe (`seed = 20261210`):**
  - ตรวจสอบลำดับ insertion ของ NPC 200 คนแรกใน `world.npcs`: เริ่มต้นจาก `TH (19), US (21), CN (21), NL (13), DE (4), PL (2), CZ (1), RU (19), JP (18)...`
  - ตรวจสอบ **16 NPC แรกที่เข้าเกณฑ์ `age <= 26`** (ซึ่ง `runAnnualLifePathAndYouthCycleV270` จะเลือกครบโควตา `lpAssigned < 16` ทันที):
    - `['TH', 'TH', 'TH', 'US', 'US', 'CN', 'CN', 'CN', 'NL', 'DE', 'DE', 'RU', 'RU', 'JP', 'JP', 'JP']`
    - **100% ของโควตาปีแรกตกเป็นของ 7 รัฐแรก (`TH` ได้ 3 คนตั้งแต่ต้นแถว)** ขณะที่อีก **53 รัฐได้ 0 คน**
- **สาเหตุรากเหง้า (Root Cause):**
  - ต่างจาก `runQuarterlyMidLifeSwitchReviewV270` (บรรทัด 40099) ที่ใช้ rotating cursor (`lp.switchCursor`), ลูป `for (const k in world.npcs)` ใน `runAnnualLifePathAndYouthCycleV270` (บรรทัด 40189–40200) เริ่มจากดัชนี 0 เสมอทุกปีและ `break` ทันทีเมื่อ `lpAssigned >= 16 && polStepped >= 30` ทำให้รัฐที่ถูกสร้างก่อน (`TH`, `US`, `CN`) ได้รับสิทธิ์เลือกเส้นทางชีวิตและไต่บันไดการเมืองก่อนรัฐอื่นตลอดทุกปี
- **แนวทางแก้ไข (Fix Recommendation):**
  - ใช้ rotating cursor (`lp.annualCursor`) หรือสุ่มเรียงลำดับรัฐแบบ round-robin (`1 slot/รัฐ` ด้วย `rng.shuffle`) ก่อนแจกโควตา `lpAssigned` และ `polStepped` เพื่อให้ทั้ง 60 รัฐได้รับโอกาสเท่าเทียมกันตามหลัก Strict Neutrality

---

### `R2W2-01-10` — รอยรั่ว Pure Observer Integrity: มีจุดข้าม AI (`aiSandbox === false && st.id === world.playerStateId`) ค้างอยู่ 11 จุด ผูกกับ `'TH'` ขัดแย้งกับโหมด Pure Observer v2.7.1

- **ระดับความรุนแรง:** P2
- **ตำแหน่งโค้ด:**
  - `src/engine.js:6112` (`if (!world.playerStateId) world.playerStateId = 'TH';`)
  - `src/engine.js:6409, 6432, 7825, 23236, 23801, 24321, 24350, 28061, 28610, 29164, 35507` (11 autonomous loop skip-gates)
  - `src/ui.js:1945, 1957, 1983` (Pure Observer badge vs `btnToggleAiTop` & `world.playerStateId`)
- **หลักฐานจาก Static Audit & Node.js Probe:**
  - `Engine.createInitialWorld(20261210)` คืนค่า `{ aiSandbox: true, autonomousSandbox: undefined, playerStateId: 'TH', observerMode: undefined }`
  - `src/ui.js:1945` ประกาศชัดเจนว่า `👁️ โหมดเฝ้ามองอิสระ (AI 100%)` แต่ `src/ui.js:1957` ยังมีโค้ดสลับ `world.aiSandbox` (`🤖 AI: เปิด / ปิด`) และบรรทัด 1983 ยังใช้ `world.states[world.playerStateId]` (ซึ่งคือ `'TH'`) เป็นค่าเริ่มต้นของหน้า R&D
  - ใน `src/engine.js` ยังคงมีเงื่อนไข `world.aiSandbox === false && st.id === world.playerStateId` ฝังอยู่ใน **11 ระบบอิสระ** (รวมถึง `runPartyMonthlyCycleV260` บรรทัด 35507, การยึดครอง, การทูต, ข่าวกรอง, และวิกฤตการณ์) หากไฟล์เซฟเก่าหรือปุ่ม UI ปิด `aiSandbox` จะทำให้ประเทศไทย (`TH`) ถูกแช่แข็งเป็นพิเศษเพียงประเทศเดียว
- **สาเหตุรากเหง้า (Root Cause):** การเปลี่ยนผ่านสู่ Pure Observer v2.7.1 ซ่อนปุ่มสั่งการใน UI แต่ไม่ได้ถอด guard `playerStateId` และ `aiSandbox === false` ออกจาก engine และส่วนหัว UI
- **แนวทางแก้ไข (Fix Recommendation):**
  - ตั้ง `world.playerStateId = null` และ `world.aiSandbox = true` / `world.autonomousSandbox = true` เป็นค่าบังคับในโหมด Pure Observer, ลบหรือ disable เงื่อนไขข้าม `st.id === world.playerStateId` ทั้ง 11 จุดใน `src/engine.js`, และให้ `src/ui.js:1983` เลือกรัฐที่ผู้ใช้กำลังดู (`uiState.selectedStateId || live[0]`) แทน `world.playerStateId`

---

### `R2W2-01-11` — `runInternalPoliticsAndFactionsCycle` กลับเครื่องหมายความพึงพอใจของฝ่ายค้าน และปล่อยให้กลุ่มการเมือง 6 จาก 11 ประเภท (รวม `Bureaucracy` 60 รัฐ) นิ่งสนิทถาวร

- **ระดับความรุนแรง:** P2
- **ตำแหน่งโค้ด:**
  - `src/engine.js:9458-9465` (`runInternalPoliticsAndFactionsCycle`)
- **หลักฐานจาก Node.js Probe (`seed = 20261210`):**
  - ตรวจสอบ `f.type` ของ `st.factions` ทั้งหมดใน 60 รัฐ พบ **11 ประเภท**:
    - `Bureaucracy: 60`, `Government: 58`, `Opposition: 58`, `Business: 58`, `Socialist: 37`, `Conservative: 12`, `Military: 11`, `Underground: 11`, `Industrial: 2`, `Reformist: 2`, `Regional: 2`
  - แต่โค้ดบรรทัด 9459–9464 อัปเดตเพียง 5 ชื่อ (`Government`, `Opposition`, `Military`, `Business`, `Industrial`) — ทำให้ **6 ประเภท (124 กลุ่มการเมืองทั่วโลก รวมถึง `Bureaucracy` ทุกประเทศ, `Socialist` 37 รัฐ, `Conservative` 12 รัฐ, `Underground` 11 รัฐ) ไม่เคยอัปเดต `f.satisfaction` เลยตลอดเกม**
  - บรรทัด 9461 คำนวณ `Opposition` เป็น `100 - pp.publicUnrest * 0.7` ทำให้เมื่อประชาชนไม่พอใจรัฐบาลสูง (`publicUnrest` พุ่ง) ค่า `satisfaction` ของ `Opposition` กลับดิ่งลงตามไปด้วย (และไม่แยกแยะระหว่าง "ความพอใจต่อสถานะปัจจุบัน" กับ "แรงหนุน/โมเมนตัมของฝ่ายค้าน")
- **สาเหตุรากเหง้า (Root Cause):** รายชื่อ `f.type` ถูกขยายเพิ่มใน v2.00/v2.1.0 (`Bureaucracy`, `Socialist`, `Conservative`, `Underground`, `Reformist`, `Regional`) แต่ไม่ได้ขยายสาขาอัปเดตใน `runInternalPoliticsAndFactionsCycle`
- **แนวทางแก้ไข (Fix Recommendation):**
  - เพิ่มสูตรอัปเดต `satisfaction` และ `influence` ให้ครบทั้ง 11 `f.type` (เช่น `Bureaucracy` ผูกกับ `adminBurden`/`stability`, `Socialist` ผูกกับงบสวัสดิการ/ภาษี, `Conservative` ผูกกับเสถียรภาพ/ขนบธรรมเนียม, `Underground` ผูกกับ `ug.dissidentNetwork`) และแยก `Opposition.satisfaction` (ต่ำเมื่อถูกรัฐบาลกดดัน/เศรษฐกิจแย่) ออกจาก `Opposition.influence` (สูงขึ้นเมื่อ `publicUnrest` สูง)

---

### `R2W2-01-12` — `convertYouthToNpcV270` ไม่เรียก `ensureNPCDeepProfileV170` / `ensureNPCPowerModelV200` และสร้างลิงก์ครอบครัวทางเดียว (ลูก → พ่อแม่ เท่านั้น)

- **ระดับความรุนแรง:** P2
- **ตำแหน่งโค้ด:**
  - `src/engine.js:39762-39834` (`convertYouthToNpcV270`)
- **หลักฐานจาก Static Forensic Audit:**
  - บรรทัด 39768–39775 สร้าง `newNpc` ผ่าน `generateContextualNPC` ด้วย `positionId: 'CADET_TRAINEE'` (`tier: 0`) แต่ไม่เรียก `ensureNPCDeepProfileV170(world, newNpc, rng)` (ต่างจาก `runAnnualGenerationalAndCareerCycle` บรรทัด 2566) และไม่เรียก `ensureNPCPowerModelV200(world, newNpc)`
  - บรรทัด 39811–39828 วนเพิ่มความสัมพันธ์ `type: 'family'` ลงใน `newNpc.relationships` (ชี้ไปหา `parentIds`) เพียงฝั่งเดียว โดย **ไม่เพิ่มลิงก์ย้อนกลับใน `pNpc.relationships`** และไม่เพิ่ม `newNpc.id` เข้า `pNpc.kinV250.childrenIds`
- **สาเหตุรากเหง้า (Root Cause):** `convertYouthToNpcV270` ถูกเขียนแยกจาก pipeline การสร้าง NPC มาตรฐานและไม่ได้เรียก `addOrUpdateNPCRelationship` แบบสองทาง
- **แนวทางแก้ไข (Fix Recommendation):**
  - เรียก `ensureNPCDeepProfileV170(world, newNpc, rng)` และ `ensureNPCPowerModelV200(world, newNpc)` ทันทีหลังสร้าง `newNpc`, เพิ่มลิงก์ครอบครัวสองทาง (`newNpc ↔ pNpc`), และเพิ่ม `newNpc.id` เข้า `pNpc.kinV250.childrenIds`

---

## ลำดับความสำคัญในการแก้ไขแนะนำ (Prioritized Remediation Roadmap)

1. **เร่งด่วนทันที (P0 — หยุดความเสียหายต่อโครงสร้างประชากรและผู้นำโลก):**
   - แก้ `R2W2-01-01` (เลิกบดทิ้ง NPC ที่ยังมีชีวิตใน `runAnnualLifePathAndYouthCycleV270` + สร้าง `purgeNPCSafely` ล้าง dangling pointers + เปิดสายเลื่อนขั้นกลับสู่ 8 อาชีพเฉพาะทาง)
   - แก้ `R2W2-01-02` (ห้าม `stepPoliticsCareerLadderV270` ลดขั้นตำแหน่งที่สูงกว่า + เลิกใช้ `'COMMERCE_MINISTER'` ที่ไม่มีใน `POSITION_MATRIX` + ผ่าน `promoteNPC`)
   - แก้ `R2W2-01-03` (คืนค่า `positionId`, `tier`, `authority`, `positionTitle` ครบถ้วนใน `holdParliamentSession` wrapper v2.6.0)
2. **ระยะที่ 2 (P1 — คืนชีวิตให้สมอง NPC, ความทรงจำ, ความแค้น และกราฟอำนาจ):**
   - แก้ `R2W2-01-04` และ `R2W2-01-05` (รวม Memory system + time decay + ป้อนเข้าการตัดสินใจ, อัปเดต `rel.loyalty`/`reciprocity`, ลิงก์สองทาง, และแพร่กระจายความแค้น/ความภักดี)
   - แก้ `R2W2-01-06`, `R2W2-01-07`, `R2W2-01-08` (ตัด cycles/self-loops ใน `powerChains`, อัปเกรด `triggerMilitaryCoup`, และปิดรอยรั่วคนเกษียณในพรรค/บริษัท/mid-life switch)
   - แก้ `R2W2-01-09` (ใช้ rotating cursor / round-robin ใน `runAnnualLifePathAndYouthCycleV270` เพื่อ Strict Neutrality)
3. **ระยะที่ 3 (P2 — เก็บงาน Pure Observer และความสมบูรณ์ของระบบย่อย):**
   - แก้ `R2W2-01-10`, `R2W2-01-11`, `R2W2-01-12` (ถอด 11 จุด `playerStateId` skip-gate, ขยายสูตรอัปเดตกลุ่มการเมืองครบ 11 ประเภท, และซิงก์ `convertYouthToNpcV270` ให้ครบโปรไฟล์และลิงก์สองทาง)
