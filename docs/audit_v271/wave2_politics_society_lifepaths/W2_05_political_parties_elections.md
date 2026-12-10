# รายงานการตรวจสอบเชิงลึก (Audit Report) — W2-05: พรรคการเมือง การเลือกตั้ง รัฐบาลผสม การไหลของนโยบาย และ 14 Cross-System Hooks

- **รหัสผู้ตรวจ (Auditor ID):** `W2-05`
- **ขอบเขตการตรวจ (Scope):** `src/engine.js` บรรทัด `29662–36224` (V2.6.0 Political Parties Full Module, Policy Drift `33939–34128`, 14 Cross-System Hooks `34132–35306` & `35689–36223`, และจุดเชื่อมต่อภายนอกที่เกี่ยวข้อง เช่น `4520–4521`, `9499–9512`, `36225–36950`, `37080–37105`)
- **เป้าหมายระบบ (Target):** World 2026 v2.7.1 (`/working_dir/c_e0709140ac013b10/world2026_dev/`, ตรวจแบบ Read-Only ไม่มีการแก้ไขไฟล์)
- **วันที่ตรวจ (Audit Date):** 2026-12-10
- **เลนส์หลักในการตรวจ:** **100% Organic & Natural Emergence** และ **100% Strict Neutrality** (ไม่มีความเอนเอียงต่อ `'TH'`/`playerStateId` ไม่มีบัฟหรือพรรคพิเศษเฉพาะประเทศ และไม่มีการบังคับปรับค่าแบบไม่เป็นธรรมชาติ)
- **วิธีการยืนยันผล (Verification):** ตรวจสอบโค้ดรายบรรทัด + รัน Read-Only Simulation Harness บน Node.js (`createInitialWorld(202611717)` ตรวจ Day 0 และจำลองต่อเนื่อง 1,095 ticks / 3 ปีเต็ม ครบทั้ง 60 รัฐ)

---

## สรุปภาพรวมผลการตรวจสอบ (Executive Summary)

| ระดับความรุนแรง | จำนวน | รหัสปัญหา (IDs) |
|---|---:|---|
| **P0 (Critical)** | 3 | `W2-05-01`, `W2-05-02`, `W2-05-03` |
| **P1 (High)** | 7 | `W2-05-04`, `W2-05-05`, `W2-05-06`, `W2-05-07`, `W2-05-08`, `W2-05-09`, `W2-05-10` |
| **P2 (Medium)** | 4 | `W2-05-11`, `W2-05-12`, `W2-05-13`, `W2-05-14` |
| **P3 (Low)** | 2 | `W2-05-15`, `W2-05-16` |
| **รวมทั้งหมด** | **16** | **ยืนยันแล้ว 100% จากโค้ดและผลรันจริง 3 ปี (1,095 ticks)** |

### สิ่งที่ตรวจสอบแล้วผ่านเกณฑ์ (Verified Healthy Areas)
- **ผลรวมที่นั่งในสภา (`sum(seats) === st.parliament.totalSeats`) และ `coalitionSeats + oppositionSeats === totalSeats`:** ผ่าน 60/60 รัฐทั้ง Day 0 และ Year +3 (แต่ยังมี edge case เชิงโค้ดใน `syncLegacyParliamentV260` ตาม `W2-05-14`)
- **ไม่มีพรรครัฐบาลที่ถูก `BANNED` / `DISSOLVED` หรือมี 0 ที่นั่งในการรัน 3 ปี:** ผ่าน 60/60 รัฐ
- **การคำนวณ Softmax (`computeSoftmaxVotesV260`) และจัดสรรที่นั่ง D'Hondt / FPTP / MIXED (`allocateSeatsFromVotesV260`):** คำนวณถูกต้องในจังหวะเลือกตั้งและมี exact sum guard
- **การอนุรักษ์เงินทุนและสมาชิกในการแยก/ควบรวมพรรค (`splitPartyV260`, `mergePartiesV260`):** รักษาผลรวมเงินทุนภายใน `1e-6` ตามสเปก

---

## รายละเอียดข้อค้นพบ (Verified Findings: `W2-05-01` – `W2-05-16`)

---

### `W2-05-01` — `if (count === 0)` Fallback ใน 6 Cross-System Hooks ปั๊มค่าให้ `parties[0]` (`PTY_1` ประเทศไทย) และ `powers[1]` (`US`) แบบไม่เป็นธรรมชาติทุกเดือน

- **Severity:** `P0`
- **Category:** `Neutrality / Non-Organic Synthetic Mutation / Cross-System Hooks`
- **Location:**
  - `src/engine.js:34215-34219` (`applyLinkPartyHouseV260` — Link 1)
  - `src/engine.js:34270-34274` (`applyLinkPartyMovementReferendumV260` — Link 2)
  - `src/engine.js:34337-34343` (`applyLinkPartyUndergroundTerrorV260` — Link 3)
  - `src/engine.js:34812-34820` (`applyLinkPartyForeignInterferenceV260` — Link 12)
  - `src/engine.js:34873-34879` (`applyLinkPartySummitsTreatiesV260` — Link 13)
  - `src/engine.js:34918-34925` (`applyLinkPartyDynasticSuccessionV260` — Link 14)
- **Evidence & Root Cause:**
  1. ใน 6 ฟังก์ชันของระบบ 14 Cross-System Hooks มีบล็อก `if (count === 0)` ที่จงใจแก้ไข state ของโลกแบบเทียม ๆ เพื่อให้ `world.partyV260.stats.linkFires[linkId]` ไม่เป็น 0 (คาดว่าเพื่อผ่านเทสต์ที่เช็คว่าทุก link มีการยิง)
  2. เนื่องจากลำดับรัฐใน `world.states` เริ่มด้วย `['TH', 'US', 'CN', 'RU', 'JP', ...]` ทำให้:
     - `Object.values(world.partyV260.parties)[0]` คือ **`PTY_1` (`TH`, `"พรรคพลังลุ่มเจ้าพระยา"`, `ROYALIST_TRADITIONAL`, `RULING`)** เสมอ
     - พรรค `ROYALIST_TRADITIONAL` ตัวแรกที่ `.find(...)` เจอใน Link 14 ก็คือ **`PTY_1` (`TH`)** เสมอ
     - `powers[1]` (รัฐที่ `gdpB > 1000` ตัวที่ 2) ใน Link 12 คือ **`US`** เสมอ (`powers = ['TH(1650)', 'US(28500)', 'CN(19800)', ...]`)
  3. ผลรัน Simulation 3 ปี (1,095 ticks, seed `202611717`) ยืนยันผลกระทบจริง:
     - Link 14 ยิง 37 ครั้ง (เกือบทุกเดือน) โดยให้ `PTY_1.popularity += 0.5` ทุกเดือนที่ไม่มีพิธีเสกสมรส/วิกฤตสืบราชสมบัติ ส่งผลให้ `PTY_1` ของไทยมีคะแนนนิยมพุ่งทางเดียวจาก `42 -> 72.79` (`popHistory: [42, 49, 53, 56, 59, 61, 63, 66, 68, 69, 71, 72]`) และ `cohesion` ถูกปั๊ม `+1/เดือน` จาก Link 1
     - Link 3 แอบบวก `TH.underground.dissidentNetwork += 0.2` เมื่อไม่มีพรรคใต้ดิน/เหตุก่อการร้าย
     - Link 12 แอบบวก `US.partySystemV260.mediaPartisanshipIndex += 0.2` ทุกเดือนที่ไม่มีปฏิบัติการแทรกแซง จนค่าของ `US` ไหลจาก `32` เป็น `37.60000000000008`
- **Domino Impact:**
  - ละเมิดทั้ง **100% Strict Neutrality** (สร้างความเอนเอียงซ่อนเร้นให้ประเทศไทยและสหรัฐฯ เพียงเพราะอยู่ index `0` และ `1` ของอาร์เรย์) และ **100% Organic Emergence** (เสกค่าความนิยม/ความเหนียวแน่น/เครือข่ายใต้ดิน/ความเอนเอียงสื่อจากความว่างเปล่าโดยไม่มีเหตุการณ์จริงรองรับ)
  - ทำให้พรรครัฐบาลไทยชนะเลือกตั้งแบบผูกขาดมากขึ้นเรื่อย ๆ ในเกมระยะยาว
- **Recommended Fix:**
  - ลบบล็อก `if (count === 0)` ที่แอบแก้ค่า state ออกทั้งหมดจาก Links 1, 2, 3, 12, 13, 14
  - หากไม่มีเหตุการณ์จริงเกิดขึ้นในเดือนนั้น ให้ `count = 0` และบันทึก `incLinkFireV260` เฉพาะเมื่อเกิดเหตุการณ์จริง (หรือเก็บตัวนับแยก เช่น `linkChecks` สำหรับการตรวจรอบ โดยไม่แก้ไข state โลก)

---

### `W2-05-02` — NPC คนเดียวเป็นหัวหน้าพรรคพร้อมกัน 2 พรรค (`duplicateLeader`) จากช่องโหว่ใน Leadership Contest, Governor Bid, Coup และ Legacy Sync

- **Severity:** `P0`
- **Category:** `Party Leadership Integrity / State Corruption`
- **Location:**
  - `src/engine.js:32748-32778` (`startLeadershipContestV260`)
  - `src/engine.js:32832-32868` (`resolveLeadershipContestV260`)
  - `src/engine.js:31356-31378` (`syncLegacyPoliticsV260`)
  - `src/engine.js:35847-35866` (`launchGovernorNationalBidV210` wrapper)
  - `src/engine.js:36136-36144` (`triggerMilitaryCoup` wrapper)
- **Evidence & Root Cause:**
  1. ผลรัน Simulation 3 ปีพบ **`duplicateLeader = 2` กรณีจริง**:
     - **Tick 378 (`MN`):** `NPC_3397` (*Huimin Cao*) เป็นหัวหน้า `PTY_286` อยู่แล้ว แต่ชนะ Leadership Contest ของ `PTY_282` ทำให้ถือ `leaderId` ทั้ง `PTY_282` และ `PTY_286` พร้อมกัน
     - **Tick 932 (`TR`):** `NPC_2380` (*Amir Al-Mansoor*) เป็นหัวหน้าพรรคฝ่ายค้าน `PTY_456` (พรรคที่แยกตัวออกมา) แต่ชนะ Leadership Contest ของพรรครัฐบาล `PTY_72` และขึ้นเป็น `HEAD_OF_STATE` ในขณะที่ยังเป็น `leaderId` ของทั้ง `PTY_72` (รัฐบาล) และ `PTY_456` (ฝ่ายค้าน) พร้อมกัน!
  2. สาเหตุเชิงโค้ดมี 4 จุดร่วมกัน:
     - `resolveLeadershipContestV260` (บรรทัด `32832-32834`) กรองผู้สมัครเฉพาะ `n && n.alive && !n.retired` **โดยไม่ตรวจว่า `n.partyId === party.id` หรือไม่เป็น `leaderId` ของพรรคอื่นไปแล้ว** (หากผู้สมัครแยกพรรค/ย้ายพรรคระหว่างที่ Contest กำลังเปิดอยู่ ก็ยังชนะและยึดพรรคเก่าได้)
     - `startLeadershipContestV260` (บรรทัด `32748-32750`) ไม่กรอง NPC ที่เป็นหัวหน้าพรรคอื่นอยู่แล้ว
     - `syncLegacyPoliticsV260` (บรรทัด `31364`) เมื่อหาหัวหน้าสำรองจาก `stNpcs[0]` ไม่กรองคนที่กำลังเป็น `leaderId` ของพรรคอื่น, ไม่กรอง `retired`, ไม่กรอง `imprisoned`, และไม่กรองกษัตริย์ใน `Constitutional_Monarchy`
     - `launchGovernorNationalBidV210` (บรรทัด `35847-35861`) และ `triggerMilitaryCoup` (บรรทัด `36136-36144`) ย้าย `gov`/`generalNpc` มาเป็น `leaderId` ของพรรคใหม่โดยไม่ล้าง `oldParty.leaderId` หากบุคคลนั้นเคยเป็นหัวหน้าพรรคเดิม
- **Domino Impact:**
  - เกิดภาวะขัดแย้งรุนแรงทางการเมือง เช่น ผู้นำประเทศคนเดียวเป็นทั้งหัวหน้าพรรครัฐบาลและหัวหน้าพรรคฝ่ายค้านพร้อมกัน
  - `npc.partyId` เก็บได้ค่าเดียว ทำให้ระบบ Influence Web, Scandal Fallout, และ UI แสดงผลขัดแย้งกับ `party.leaderId`
- **Recommended Fix:**
  - สร้าง helper กลาง `isLeadingAnyOtherPartyV260(world, npcId, excludePartyId)` และบังคับใช้ใน `startLeadershipContestV260`, `resolveLeadershipContestV260`, `syncLegacyPoliticsV260`, `foundPartyV260`
  - ใน `resolveLeadershipContestV260` ให้กรองผู้สมัครด้วย `n.partyId === party.id && !isLeadingAnyOtherPartyV260(world, n.id, party.id)`
  - ใน `launchGovernorNationalBidV210` และ `triggerMilitaryCoup` หาก NPC เคยเป็น `oldParty.leaderId` ให้ล้าง `oldParty.leaderId = null` และเปิด `startLeadershipContestV260` ให้พรรคเดิมทันที

---

### `W2-05-03` — หัวหน้าพรรคแปรพักตร์ (`startDefectionV240`) เปลี่ยนพรรคเป็น `'EXILE'` แต่ระบบไม่รองรับ `'EXILE'` ทำให้พรรคพลัดถิ่นยังครองที่นั่งสภา และดึงตัวผู้แปรพักตร์กลับมาเป็น `LEADER` ทันที

- **Severity:** `P0`
- **Category:** `Exile Party Handling / Leader Vacancy / Seat Integrity`
- **Location:**
  - `src/engine.js:36072-36105` (`startDefectionV240` wrapper)
  - `src/engine.js:30790` (`getActivePartiesOfStateV260`)
  - `src/engine.js:31270, 31296` (`syncLegacyParliamentV260`)
  - `src/engine.js:31358-31377` (`syncLegacyPoliticsV260`)
  - `src/engine.js:35484` (`runPartyWeeklyCycleV260`)
- **Evidence & Root Cause:**
  1. เมื่อหัวหน้าพรรคแปรพักตร์ไปอยู่ต่างประเทศ `startDefectionV240` (บรรทัด `36080-36085`) ทำดังนี้:
     - ลบ `npc.id` ออกจาก `oldParty.memberIds`
     - ตั้ง `npc.partyId = null; npc.partyRole = null;`
     - ตั้ง `oldParty.status = 'EXILE'; oldParty.type = 'EXILE';`
     - **แต่ไม่ล้าง `oldParty.leaderId` และไม่ล้าง `oldParty.seats = 0`**
  2. ทันทีหลังจากนั้น บรรทัด `36103` เรียก `syncLegacyPoliticsV260(world, oldStateId)` ซึ่ง:
     - บรรทัด `31358` เช็คแค่ `if (!ldr || !ldr.alive)` — เพราะผู้แปรพักตร์ยังมีชีวิตอยู่ (`alive === true`) จึงเข้า `else` (บรรทัด `31373-31376`) **เขียนทับ `ldr.partyId = oldParty.id; ldr.partyRole = 'LEADER'` และยัดผู้แปรพักตร์ (ที่ย้ายไปอยู่ `PL`/`NO` แล้ว) กลับเข้า `oldParty.memberIds` ทันที!**
     - `getActivePartiesOfStateV260` (บรรทัด `30790`) และ `syncLegacyParliamentV260` (บรรทัด `31270, 31296`) กรองเฉพาะ `BANNED`, `UNDERGROUND`, `DISSOLVED` **ไม่ได้กรอง `EXILE`** ทำให้พรรคพลัดถิ่นยังครองที่นั่งในสภาและลงเลือกตั้งได้ตามปกติ
     - `runPartyWeeklyCycleV260` (บรรทัด `35484`) ไม่ตรวจ `ldr.stateId !== p.stateId` จึงไม่เคยเปิด Leadership Contest
  3. ผลรัน Simulation 3 ปี ยืนยันจริง 2 กรณี:
     - `TH:PTY_3` สถานะ `EXILE` ยังครอง **35 ที่นั่งในสภาไทย** โดยมีหัวหน้าพรรคอาศัยอยู่ที่ `PL` (โปแลนด์)
     - `IQ:PTY_310` สถานะ `EXILE` ยังครอง **28 ที่นั่งในสภาอิรัก** โดยมีหัวหน้าพรรคอาศัยอยู่ที่ `NO` (นอร์เวย์)
- **Domino Impact:**
  - พรรคพลัดถิ่นที่หัวหน้าหนีไปต่างประเทศยังคงโหวตกฎหมาย ครองที่นั่งสภา และอาจชนะการเลือกตั้งในประเทศเดิมได้
  - ข้อมูล `npc.stateId` ขัดแย้งกับ `party.stateId` และขัดกับเนื้อข่าว Chronicle ที่เพิ่งประกาศว่าพรรคกลายเป็นพรรคพลัดถิ่น
- **Recommended Fix:**
  - เพิ่ม `p.status === 'EXILE' || p.type === 'EXILE'` เข้าไปในเงื่อนไขกรองของ `getActivePartiesOfStateV260` (`!includeUnderground`) และ `syncLegacyParliamentV260` (ให้มี `seats = 0` และเกลี่ยที่นั่งคืนพรรคถูกกฎหมาย)
  - ใน `startDefectionV240` หากพรรคกลายเป็น `EXILE` ให้ตั้ง `oldParty.seats = 0`, `oldParty.coalitionId = null`, และหากต้องการให้พรรคในประเทศตั้งหัวหน้าใหม่ (หรือไม่เช่นนั้นไม่ดึงผู้แปรพักตร์กลับเข้า `oldParty` ใน `syncLegacyPoliticsV260`) ให้แยกเงื่อนไข `EXILE` ชัดเจน
  - ใน `runPartyWeeklyCycleV260` (บรรทัด `35484`) และ `syncLegacyPoliticsV260` (บรรทัด `31358`) เพิ่มเงื่อนไข `ldr.stateId !== p.stateId` (สำหรับพรรคที่ไม่ใช่ `EXILE`) เพื่อเปิด Leadership Contest เมื่อหัวหน้าพรรคหลบหนี/ย้ายรัฐ

---

### `W2-05-04` — ผลรวม `voteShare` ของพรรคถูกกฎหมายไม่เท่ากับ 100% ใน 25/60 รัฐ (41.7%) หลังผ่านไป 3 ปี

- **Severity:** `P1`
- **Category:** `Vote Share Conservation / Electoral Data Integrity`
- **Location:**
  - `src/engine.js:32237` (`foundPartyV260`)
  - `src/engine.js:32613-32638` (`banPartyV260`)
  - `src/engine.js:32130-32153` (`archiveDissolvedPartyV260`)
  - `src/engine.js:32477` (`splitPartyV260`)
  - `src/engine.js:31984-31988` (`ensurePartiesV260`)
- **Evidence & Root Cause:**
  1. ผลรัน Simulation 3 ปี พบ **25 จาก 60 รัฐ (41.7%)** มีผลรวม `voteShare` ของพรรคที่ลงเลือกตั้งได้เบี่ยงเบนจาก `100%` อย่างมีนัยสำคัญ เช่น `TH: 105%`, `JP: 109%`, `IN: 107%`, `ID: 107%`, `MM: 80%`
  2. สาเหตุ:
     - `foundPartyV260` (บรรทัด `32237`) ตั้งค่าพรรคเกิดใหม่เป็น `voteShare: popInit` (3–9%) ทั้งที่พรรคใหม่ยังไม่เคยผ่านการเลือกตั้ง และไม่ปรับลด `voteShare` ของพรรคเดิม ส่งผลให้ผลรวมพุ่งเกิน 100% ทันที
     - `banPartyV260` (บรรทัด `32613`) เปลี่ยนพรรคเป็น `BANNED`/`UNDERGROUND` โดยไม่รีเซ็ต `voteShare` หรือ normalize `voteShare` ของพรรคที่เหลือ ทำให้ผลรวมตกเหลือต่ำกว่า 100% (เช่น `MM: 80%`)
     - `archiveDissolvedPartyV260` ลบพรรคทิ้งโดยไม่ normalize `voteShare` ของรัฐ
     - `splitPartyV260` (บรรทัด `32477`) ใช้ `Math.max(1, ...)` ซึ่งอาจทำให้ `parent.voteShare + child.voteShare` เกินค่าเดิมเมื่อพรรคแม่มีคะแนนต่ำ
     - `ensurePartiesV260` (บรรทัด `31985`) ใช้ `Math.max(0.5, sh)` กับพรรคสุดท้ายซึ่งอาจทำให้ผลรวมเกิน 100% ได้เมื่อมีพรรคขนาดเล็กหลายพรรค
- **Domino Impact:**
  - `computePartyRawSupportForElectionV260` ใช้ `0.18 * lastVoteShare` และ `computePartyTargetPopularityV260` ใช้ `0.35 * voteShare` รวมถึงสูตรเงินอุดหนุนพรรคจากรัฐ (`recomputePartyFundingV260` บรรทัด `31586`) ใช้ `party.voteShare / 100` — ทำให้เงินอุดหนุนและคะแนนเสียงในรอบถัดไปบิดเบือน และ UI แสดงผลรวมคะแนนเสียงเกิน 100% หรือไม่ครบ 100%
- **Recommended Fix:**
  - พรรคที่ตั้งใหม่ (`foundPartyV260`) ควรเริ่มที่ `voteShare: 0` (เพราะยังไม่เคยลงเลือกตั้ง ใช้ `popularity` แทนจนกว่าจะถึงวันเลือกตั้ง)
  - เพิ่ม helper `normalizeStateVoteSharesV260(world, stateId)` ให้ผลรวม `voteShare` ของพรรคถูกกฎหมายเท่ากับ `100.0` เสมอ (หรือคง `voteShare` เดิมไว้เฉพาะผลการเลือกตั้งครั้งล่าสุด โดยให้ `ban`/`dissolve` ปรับสัดส่วนหรือรีเซ็ต `voteShare = 0` อย่างสอดคล้องกัน)

---

### `W2-05-05` — รัฐระบอบ `Authoritarian`, `One_Party`, และ `Military_Junta` ไม่เคยมีการเลือกตั้งตามวาระเลย (`nextElectionYear` ค้างในอดีตตลอดกาล)

- **Severity:** `P1`
- **Category:** `Electoral Cycle / Broken Regime Coverage`
- **Location:**
  - `src/engine.js:9499-9512` (V200 political simulation loop)
  - `src/engine.js:33473-33530` (`runNationalElectionV260` — `APPOINTED` & `MANAGED` paths)
  - `src/engine.js:35502-35663` (`runPartyMonthlyCycleV260`)
- **Evidence & Root Cause:**
  1. ใน V2.6.0 `runNationalElectionV260` เขียนโค้ดรองรับการเลือกตั้งแบบ `MANAGED` (สำหรับ `Authoritarian`/`One_Party`) และ `APPOINTED` (สำหรับ `Military_Junta`) ไว้ครบถ้วน และ `computeDefaultPartySystemForStateV260` (บรรทัด `31012`) กำหนด `nextElectionYear` ให้ครบทั้ง 60 รัฐ
  2. แต่จุดเดียวในเอนจินที่สั่งรันการเลือกตั้งตามวาระคือ V200 บรรทัด `9499`:
     ```js
     if (!isAuth && st.democracyState) {
       ...
       if (world.year >= ds.nextElectionYear && world.dayOfYear <= 35) {
         holdParliamentSession(world, st.id, 'election');
       }
     }
     ```
     เงื่อนไข `!isAuth` กันรัฐ `Authoritarian`, `One_Party`, และ `Military_Junta` ออกทั้งหมด และใน `runPartyMonthlyCycleV260` ไม่มีโค้ดทริกเกอร์เลือกตั้งตาม `nextElectionYear` เลย
  3. ผลรัน Simulation 3 ปี ยืนยันจริง:
     - จำนวนการเลือกตั้งแยกตามระบอบ: `Democracy: 11`, `Constitutional_Monarchy: 6`, `Oligarchy: 1`, `Military_Junta: 1` (เกิดจากการเรียก session อื่น ไม่ใช่ตามวาระ), **`Authoritarian: 0`, `One_Party: 0`**
     - 4 รัฐมี `nextElectionYear` ค้างในอดีต (`EG: 2028`, `SA: 2028`, `IR: 2027`, `LA: 2027` ในปี 2029) และจะเพิ่มขึ้นเรื่อย ๆ ทุกปีจนครบทุกรัฐเผด็จการ/พรรคเดียว
- **Domino Impact:**
  - ฟีเจอร์ `ELECTION_MANAGED`, `APPOINTED`, การเปิดโปงแทรกแซงเลือกตั้ง (`Link 12`), และการเปลี่ยนแปลงฐานอำนาจ/ที่นั่งสภาในรัฐเผด็จการและรัฐพรรคเดียวกลายเป็น Dead Code ในเกมจริง
  - สูตร `yrsToElec = nextElectionYear - world.year` ใน Policy Drift (บรรทัด `34033`), Link 12 (บรรทัด `34804`), และ `runPartyMonthlyCycleV260` (บรรทัด `35570`) ติดลบตลอดกาล ทำให้ `yrsToElec <= 1` เป็น `true` ถาวร! ส่งผลให้รัฐเผด็จการถูก Link 12 แทรกแซงตลอดเวลา, ถูกปั่นโอกาสตั้งพรรคใหม่ (`+0.012`), และลดดอกเบี้ยประชานิยมไม่หยุด
- **Recommended Fix:**
  - เพิ่มการตรวจสอบ `world.year >= st.partySystemV260.nextElectionYear && world.dayOfYear <= 35` สำหรับรัฐ `Authoritarian`, `One_Party`, `Military_Junta` (ใน `runPartyMonthlyCycleV260` หรือในลูปประจำเดือนที่ครอบคลุมทุก 60 รัฐ) เพื่อเรียก `runNationalElectionV260(world, st.id, { trigger: 'SCHEDULED' })` ตามวาระจริง

---

### `W2-05-06` — ตัวแปร Policy Drift & Cross-System Hooks 6 ตัวเป็น Write-Only (ไม่มีโค้ดอ่าน) และ Link 7 Yearly Cap ไม่เคยรีเซ็ตเมื่อขึ้นปีใหม่

- **Severity:** `P1`
- **Category:** `Policy Drift / Broken Cross-System Hooks`
- **Location:**
  - `src/engine.js:33996` (`st._tradeMeasureMultV260` — Policy Drift #4)
  - `src/engine.js:34091` (`st._corruptionMultV260` — Policy Drift #10)
  - `src/engine.js:34440, 34444` (`st._allianceRefMultV260` — Link 6)
  - `src/engine.js:32645, 34260` (`mov._wingBannedRiskAddV260` — Link 2 & `banPartyV260`)
  - `src/engine.js:36648-36649` (`st._conflictScandalBoostUntilTickV260`, `st._conflictScandalMultV260`)
  - `src/engine.js:36714` (`st._regionalSpawnBoostUntilTickV260`)
  - `src/engine.js:34509-34515` (`st._partyRelYearlyGainV260` — Link 7)
- **Evidence & Root Cause:**
  1. จากการค้นหาทุกจุดอ้างอิงใน `src/engine.js` (41,564 บรรทัด) พบว่าตัวแปร 6 ชุดต่อไปนี้ **ถูกเขียนค่าอย่างเดียวและไม่เคยถูกอ่านไปใช้งานในระบบปลายทางเลย**:
     - `st._tradeMeasureMultV260`: ตั้งค่า `1.8` / `0.5` / `1.0` ตาม `tradeStance` แต่ระบบสงครามการค้า (`tradeWarV230`) ไม่เคยอ่านไปคูณโอกาสขึ้นภาษี
     - `st._corruptionMultV260`: ตั้งค่า `0.4–2.2` ตาม `corruptionTendency` แต่ระบบข่าวฉาว (`scandalV240`) ไม่เคยอ่านไปคูณโอกาสเกิดคดีทุจริต
     - `st._allianceRefMultV260`: Link 6 ตั้งค่า `0.5` / `3.0` (และยังเขียนทับกันเองหากรัฐอยู่หลายพันธมิตร) แต่ระบบประชามติไม่เคยอ่าน
     - `mov._wingBannedRiskAddV260`: สะสม `+0.25` ทุกเดือนโดยไม่จำกัดเพดาน แต่ระบบขบวนการใต้ดิน (`undergroundV250`) ไม่เคยอ่าน
     - `st._conflictScandalBoostUntilTickV260` / `st._conflictScandalMultV260` และ `st._regionalSpawnBoostUntilTickV260`: ถูกเขียนจาก P8 Legislation Wrappers แต่ไม่มีระบบใดอ่าน
  2. **Link 7 (`applyLinkPartyForeignRelationsV260`, บรรทัด `34509-34515`):** ใช้ `st._partyRelYearlyGainV260[otherId]` จำกัดการเปลี่ยนแปลงความสัมพันธ์ไว้ที่ `±8.0` ต่อปี แต่ **ไม่มีโค้ดรีเซ็ต map นี้เมื่อ `world.year` เปลี่ยนเลย**
     - ผลรัน Simulation 3 ปี ยืนยันจาก `US._partyRelYearlyGainV260`:
       - ปีที่ 1: `maxAbs = 4.8`, ชนเพดาน `0/30` คู่
       - ปีที่ 2: `maxAbs = 8.0`, ชนเพดาน `27/30` คู่
       - ปีที่ 3: `maxAbs = 8.0`, ชนเพดาน `29/30` คู่ — Link 7 หยุดส่งผลต่อความสัมพันธ์ระหว่างประเทศเกือบทั้งหมดอย่างถาวร!
- **Domino Impact:**
  - ผลกระทบเชิงโดมิโนของนโยบายพรรครัฐบาลด้านการค้า, คอร์รัปชัน, ประชามติพันธมิตร, การติดอาวุธหลังถูกแบนพรรค, และความสัมพันธ์พรรคพี่น้องข้ามชาติขาดตอนหรือหยุดทำงานกลางคัน
- **Recommended Fix:**
  - เชื่อมต่อ consumer จริงให้ครบทั้ง 6 ตัวแปร (เช่น คูณ `st._tradeMeasureMultV260` ในลูปสงครามการค้า, คูณ `st._corruptionMultV260` ในตัวสุ่มข่าวฉาว, อ่าน `mov._wingBannedRiskAddV260` ในการยกระดับขบวนการติดอาวุธ, และเก็บ `_allianceRefMultV260` เป็น map ตาม `allianceId`)
  - ใน Link 7 เก็บ `st._partyRelYearlyGainYearV260 = world.year` และรีเซ็ต `st._partyRelYearlyGainV260 = {}` ทุกครั้งที่ `world.year` เปลี่ยน

---

### `W2-05-07` — ข้อความเฉพาะประเทศไทย `'ผ่าตัดประเทศไทยและรัฐ'` รั่วไปเป็นชื่อพรรคต่างชาติ + Fallback `'Thailand'` 5 จุด + โครงสร้างภูมิภาคไม่เป็นกลาง

- **Severity:** `P1`
- **Category:** `Strict Neutrality / Localization & Naming Leak`
- **Location:**
  - `src/engine.js:30258` (`PARTY_PREFIXES_BY_ARCHETYPE_V260.ANTI_CORRUPTION_OUTSIDER`)
  - `src/engine.js:30098-30109, 30264` (`CURATED_PARTY_NAMES_BY_REGION_V260.Thailand`, `PARTY_REGIONAL_NOUNS_V260.Thailand`)
  - `src/engine.js:30816, 30823, 30844, 31099, 31527` (`|| 'Thailand'`, `|| CURATED_PARTY_NAMES_BY_REGION_V260.Thailand`, `|| PARTY_REGIONAL_NOUNS_BY_REGION_V260.Thailand`)
- **Evidence & Root Cause:**
  1. `PARTY_PREFIXES_BY_ARCHETYPE_V260.ANTI_CORRUPTION_OUTSIDER` (บรรทัด `30258`) ใส่สตริง `'ผ่าตัดประเทศไทยและรัฐ'` ไว้ใน pool กลางที่ใช้ร่วมกันทั้ง 60 ประเทศ
  2. ผลรัน Simulation Day 0 ยืนยันชื่อพรรคหลุดจริงทันที 2 ประเทศ:
     - `PT` (โปรตุเกส): **`"พรรคผ่าตัดประเทศไทยและรัฐทวีปยุโรป"`**
     - `PE` (เปรู): **`"พรรคผ่าตัดประเทศไทยและรัฐที่ราบสูงบราซิล"`**
  3. โครงสร้างภูมิภาคใน `CURATED_PARTY_NAMES_BY_REGION_V260` และ `PARTY_REGIONAL_NOUNS_V260` แยก `Thailand` (1 รัฐ) และ `Japan` (1 รัฐ) ออกเป็นภูมิภาคเดี่ยวที่ได้ชื่อ curated 10 ชื่อ + คำนามภูมิภาค 9 คำเฉพาะตัว ในขณะที่ `Europe` (18 รัฐ), `MiddleEast` (8 รัฐ), `Africa` (7 รัฐ), `EastAsia` (7 รัฐ) ต้องแชร์ชื่อ curated แค่ 10 ชื่อร่วมกัน และมี fallback เป็น `'Thailand'` ถึง 5 จุด (บรรทัด `30816, 30823, 30844, 31099, 31527`)
- **Domino Impact:**
  - ทำลายความสมจริงและความเป็นกลางอย่างชัดเจนเมื่อประเทศในยุโรปและอเมริกาใต้มีพรรคการเมืองชื่อ "ผ่าตัดประเทศไทยและรัฐ..."
  - รัฐใน `Thailand` และ `Japan` ได้ชื่อพรรค curated ที่หลากหลายไม่ซ้ำ ขณะที่รัฐส่วนใหญ่ในยุโรป/เอเชีย/แอฟริกาหมด pool ชื่อ curated อย่างรวดเร็ว
- **Recommended Fix:**
  - เปลี่ยน `'ผ่าตัดประเทศไทยและรัฐ'` เป็นคำกลางสากล เช่น `'ผ่าตัดโครงสร้างรัฐ'` หรือ `'ปฏิรูปโครงสร้างรัฐ'`
  - เปลี่ยน fallback `'Thailand'` ทั้ง 5 จุดเป็น pool กลางสากล (เช่น `'Global'` / generic civic nouns)
  - ควบรวม `Thailand` เข้ากับ `SoutheastAsia` (และ `Japan` เข้ากับ `EastAsia`) หรือขยาย curated pool ตามสัดส่วนจำนวนรัฐต่อภูมิภาคให้เท่าเทียมกัน

---

### `W2-05-08` — `st.factions` Mirroring Desync เมื่อพรรคถูกยุบหรือควบรวม (Dangling `partyIdV260`)

- **Severity:** `P1`
- **Category:** `Faction Mirroring Desync`
- **Location:**
  - `src/engine.js:31419-31445` (`syncLegacyPoliticsV260`)
  - `src/engine.js:32146-32148` (`archiveDissolvedPartyV260`)
  - `src/engine.js:32575` (`mergePartiesV260`)
- **Evidence & Root Cause:**
  1. เมื่อพรรคถูกยุบหรือควบรวม `archiveDissolvedPartyV260` (บรรทัด `32147`) ลบ `world.partyV260.parties[party.id]` ทิ้ง
  2. แต่ `mergePartiesV260` ไม่ได้อัปเดต `st.factions` ที่เคยผูก `f.partyIdV260 === secondary.id` ให้ชี้ไปที่ `primary.id` และ `archiveDissolvedPartyV260` ไม่ได้ล้าง `f.partyIdV260`
  3. ใน `syncLegacyPoliticsV260` (บรรทัด `31423-31426`):
     ```js
     const linkedParty = (f.partyIdV260 && world.partyV260.parties[f.partyIdV260]) ||
       activeParties.find((p) => p.legacyFactionId === f.id) ||
       (f.type === 'Government' ? rulingParty : f.type === 'Opposition' ? mainOppParty : null);
     ```
     สำหรับ faction ประเภทอื่นที่ไม่ใช่ `Government`/`Opposition` (เช่น `Business`, `Industrial`, `Conservative`) `linkedParty` จะได้ `null` ทำให้ `f.partyIdV260` ค้างเป็น ID ที่ไม่มีอยู่จริง และค่า `influence`, `power`, `publicSupport`, `leaderNpcId` ของ faction นั้นหยุดอัปเดตถาวร
  4. ผลรัน Simulation 3 ปีพบ **`factionDesync = 2` กรณีจริง**: `ES:ES_BUSINESS_CHAMBER -> PTY_157 MISSING` และ `KE:KE_TECH_INDUSTRIAL_LOBBY -> PTY_327 MISSING`
- **Domino Impact:**
  - ระบบเก่าที่อ่าน `st.factions` (เช่น เสถียรภาพ, ความพึงพอใจกลุ่มอิทธิพล, การคำนวณแรงกดดันการเมือง) อ่านค่าเก่าที่แช่แข็งและลิงก์เสีย
- **Recommended Fix:**
  - ใน `mergePartiesV260` ให้อัปเดตทุก `f` ใน `st.factions` ที่ `f.partyIdV260 === secondary.id` ให้ชี้ไปที่ `primary.id`
  - ใน `archiveDissolvedPartyV260` ให้ล้าง `f.partyIdV260 = null` (และใน `syncLegacyPoliticsV260` หากหาไม่เจอให้จับคู่กับพรรคที่ archetype ใกล้เคียงที่สุด หรือตั้ง `f.isPartyV260 = false` ชั่วคราวจนกว่าจะมีพรรคใหม่)

---

### `W2-05-09` — Cache `_byStateV260` ใน `getActivePartiesOfStateV260` ค้างเมื่อรัฐถูกผนวก (`p.stateId` เปลี่ยนโดย `nextId` ไม่เพิ่ม)

- **Severity:** `P1`
- **Category:** `State Index Cache Staleness`
- **Location:**
  - `src/engine.js:30773-30784` (`getActivePartiesOfStateV260`)
  - `src/engine.js:4520-4521` (state annexation/merger)
- **Evidence & Root Cause:**
  1. `getActivePartiesOfStateV260` แคชรายการพรรคแยกตามรัฐไว้ใน `pv._byStateV260` และจะสร้างแคชใหม่ก็ต่อเมื่อ `pv._byStateNextIdV260 !== pv.nextId` เท่านั้น
  2. เมื่อเกิดการผนวก/รวมรัฐที่บรรทัด `4520-4521`:
     ```js
     Object.values(world.partyV260.parties).forEach((p) => { if (p && p.stateId === stB.id) p.stateId = stA.id; });
     ```
     โค้ดเปลี่ยน `p.stateId` โดยไม่ลบ `pv._byStateV260` และไม่เพิ่ม `pv.nextId`
  3. ส่งผลให้พรรคที่ย้ายมาจาก `stB` ยังค้างอยู่ใน bucket `pv._byStateV260[stB.id]` (ซึ่งถูกกรองทิ้งเพราะ `p.stateId !== stB.id`) และไม่ปรากฏใน `pv._byStateV260[stA.id]` จนกว่าจะมีพรรคใหม่ถูกสร้างขึ้นที่ใดก็ได้ในโลก
- **Domino Impact:**
  - พรรคของรัฐที่ถูกผนวกหายตัวจากการเลือกตั้ง สภา และการคำนวณของรัฐผู้ผนวก `stA` ในช่วงหลังสงคราม
- **Recommended Fix:**
  - เพิ่ม `delete world.partyV260._byStateV260;` (หรือเรียก helper `invalidatePartyStateIndexV260(world)`) ทุกครั้งที่แก้ `p.stateId` (บรรทัด `4521`) และใน `archiveDissolvedPartyV260`

---

### `W2-05-10` — `syncLegacyPoliticsV260` แต่งตั้งพรรค `UNDERGROUND` / `BANNED` เป็นผู้นำฝ่ายค้านในสภา (`oppositionLeaderPartyId`)

- **Severity:** `P1`
- **Category:** `Parliamentary Role Integrity`
- **Location:** `src/engine.js:31347-31353`, `31400-31416` (`syncLegacyPoliticsV260`)
- **Evidence & Root Cause:**
  1. `syncLegacyPoliticsV260` ดึง `activeParties` ด้วย `includeUnderground = true` (บรรทัด `31332`) แล้วคัดเลือก `oppParties` (บรรทัด `31348`) โดยกรองออกแค่ `DISSOLVED` ไม่ได้กรอง `BANNED`, `UNDERGROUND`, `EXILE`
  2. ผลรัน Simulation ยืนยันจริง:
     - Day 0: `MM` (เมียนมา, `Military_Junta`) ตั้ง `PTY_48` สถานะ **`UNDERGROUND`** เป็น `oppositionLeaderPartyId` และมอบตำแหน่ง `st.positions.OPPOSITION_LEADER` ให้หัวหน้าพรรคใต้ดิน
     - Year +3: `VN` (เวียดนาม, `One_Party`) ตั้ง `PTY_369` สถานะ **`UNDERGROUND`** เป็น `oppositionLeaderPartyId`
- **Domino Impact:**
  - พรรคใต้ดิน/พรรคถูกแบนได้รับตำแหน่งทางการ `OPPOSITION_LEADER` ในสภาของรัฐเผด็จการ/ทหาร ซึ่งขัดกับสถานะทางกฎหมายและตรรกะการเมืองของเกม
- **Recommended Fix:**
  - กรอง `oppParties` ด้วย `p.status !== 'BANNED' && p.status !== 'UNDERGROUND' && p.status !== 'EXILE' && p.status !== 'DISSOLVED'` (หากไม่มีพรรคฝ่ายค้านถูกกฎหมายในรัฐเผด็จการ/พรรคเดียว/ทหาร ให้ตั้ง `oppositionLeaderPartyId = null` แทนการตั้งพรรคใต้ดิน)

---

### `W2-05-11` — Day 0 แต่งตั้ง NPC เกษียณเป็นหัวหน้าพรรค + Global Contest Cap (`>= 8`) ใช้ `break` ทำให้รัฐท้ายลิสต์ขาดโอกาสเปิด Contest

- **Severity:** `P2`
- **Category:** `Party Leadership Lifecycle / Fairness`
- **Location:**
  - `src/engine.js:31726, 31817` (`ensurePartiesV260`)
  - `src/engine.js:35480-35489` (`runPartyWeeklyCycleV260`)
- **Evidence & Root Cause:**
  1. `ensurePartiesV260` (บรรทัด `31726` และ `31817`) ตรวจเฉพาะ `alive` โดยไม่ตรวจ `!retired` ทำให้ Day 0 มี **`badLeaderNoContest = 2`** (`ES:PTY_159(retired)`, `RO:PTY_247(retired)`)
  2. ใน `runPartyWeeklyCycleV260` (บรรทัด `35481`):
     ```js
     for (let i = 0; i < allParties.length; i++) {
       if ((world.partyV260.contests || []).length >= 8) break;
       ...
     }
     ```
     เนื่องจาก `allParties` เรียงตามลำดับการสร้างพรรค (`TH` -> `US` -> ... -> `AU`) และมีเพดาน `8` contest ทั่วโลก การใช้ `break` จะตัดโอกาสของรัฐท้ายลิสต์ทันที ทั้งที่ `startLeadershipContestV260` (บรรทัด `32740-32744`) มีกลไก resolve contest เก่าสุดรองรับไว้อยู่แล้ว
- **Domino Impact:**
  - Day 0 เริ่มเกมด้วยหัวหน้าพรรคที่เกษียณแล้ว ต้องรอ tick 1/8 เพื่อเปิด contest
  - เมื่อเกิดสงครามหรือโรคระบาดที่มีผู้นำเสียชีวิตจำนวนมาก รัฐต้นลิสต์จะแย่งโควตา contest 8 ช่องไปหมด ทำให้รัฐท้ายลิสต์มีหัวหน้าพรรคตายค้างนานขึ้น
- **Recommended Fix:**
  - เพิ่ม `!n.retired` ใน `ensurePartiesV260` บรรทัด `31726` และ `31817`
  - ใน `runPartyWeeklyCycleV260` ให้หมุนจุดเริ่มลูป (rotating offset) หรืออนุญาตให้ `startLeadershipContestV260` ระบาย contest เก่าสุดเมื่อเป็นกรณี `isUnavailable` (หัวหน้าตาย/ติดคุก/เกษียณ)

---

### `W2-05-12` — `coalitionStability` หลุด Sync กับ V200 ถึง 34/60 รัฐ + `syncLegacyPoliticsV260` ล้าง `nextElectionYear` จากข่าวฉาว/ราชวงศ์ + บันทึกประวัติเลือกตั้งซ้ำ 2 รอบ (19/19 ครั้ง)

- **Severity:** `P2`
- **Category:** `Legacy Sync / State Clobbering`
- **Location:**
  - `src/engine.js:9501-9510` (V200 political simulation loop)
  - `src/engine.js:31454-31456` (`syncLegacyPoliticsV260`)
  - `src/engine.js:22972` (scandal snap election), `28454/28476` (kinship election shift)
  - `src/engine.js:33582-33588` (`runNationalElectionV260`)
- **Evidence & Root Cause:**
  1. **Coalition Stability Clobbering:** V200 บรรทัด `9501` คำนวณและเขียนทับ `ds.coalitionStability = rnd1(clamp((st.stability * 0.55) + (st.approval * 0.45) - pp.ideologicalPolarization * 0.15, 15, 98))` โดยไม่สนใจ `world.partyV260.coalitions[].stability` ผลรัน 3 ปีพบ desync **34/60 รัฐ** (เช่น `AE: 89 vs 56.7`, `KE: 85 vs 67.6`, `US: 86 vs 72.8`)
  2. **Snap Election Year Overwrite:** ระบบข่าวฉาว (บรรทัด `22972`) และระบบราชวงศ์ (บรรทัด `28454/28476`) ปรับ `st.democracyState.nextElectionYear` แต่ไม่ได้ปรับ `st.partySystemV260.nextElectionYear` เมื่อ `syncLegacyPoliticsV260` (บรรทัด `31455`) ทำงาน มันเขียน `st.democracyState.nextElectionYear = st.partySystemV260.nextElectionYear` ทับค่าที่เพิ่งประกาศเลือกตั้งฉับพลันหายไปทันที
  3. **Duplicate Election History:** เมื่อถึงวันเลือกตั้งตามวาระ `runNationalElectionV260` (บรรทัด `33582`) push รายการ `type: 'ELECTION'` เข้า `st.history` แล้ว V200 (บรรทัด `9505`) push ซ้ำอีกครั้งในวันเดียวกัน — ผลรัน 3 ปีพบซ้ำ **19/19 การเลือกตั้ง (100%)**
- **Domino Impact:**
  - เสถียรภาพรัฐบาลผสมในแท็บพรรคกับแท็บการเมืองไม่ตรงกัน และข่าว "ประกาศเลือกตั้งฉับพลันจากคดีฉาว" ไม่เกิดขึ้นจริงตามปีที่ประกาศ
  - ประวัติรัฐ (`st.history`) มีบันทึกเลือกตั้งซ้ำซ้อนกินโควตา 25 รายการ
- **Recommended Fix:**
  - ให้ `world.partyV260.coalitions[].stability` เป็นแหล่งความจริงเดียว (Single Source of Truth) โดยข้ามการเขียนทับ `ds.coalitionStability` ใน V200 เมื่อ `world.partyV260` ทำงานอยู่
  - อัปเดตทั้ง `st.partySystemV260.nextElectionYear` และ `st.democracyState.nextElectionYear` พร้อมกันในจุดข่าวฉาว/ราชวงศ์ (หรือใช้ `Math.min` ใน `syncLegacyPoliticsV260` สำหรับ snap election)
  - ลบการ push `st.history` ซ้ำที่บรรทัด `9505` เมื่อ `world.partyV260` ทำงานอยู่

---

### `W2-05-13` — `runPartyMonthlyCycleV260` หมุน Batch 18/60 รัฐทำให้ Policy Drift ช้ากว่าสเปก 3.33 เท่า + ยังคงข้อยกเว้น `playerStateId`

- **Severity:** `P2`
- **Category:** `Simulation Cadence / Neutrality Residue`
- **Location:** `src/engine.js:35507-35516` (`runPartyMonthlyCycleV260`)
- **Evidence & Root Cause:**
  1. บรรทัด `35511` จำกัด `batchSize = Math.min(18, liveStates.length)` โดยรันเดือนละ 1 ครั้ง (`t % 30 === 23`) ส่งผลให้แต่ละรัฐใน 60 รัฐถูกประมวลผลแค่ **1 ครั้งทุก 3.33 เดือน** (ผลรัน 36 เดือนยืนยันจาก `popHistory.length`: 12 รัฐรัน 11 รอบ, 48 รัฐรัน 12 รอบ แทนที่จะเป็น 36 รอบ)
  2. แต่สูตรทั้งหมดภายใน `applyRulingPartyPolicyEffectsForStateV260` (`taxRate` ±0.002/เดือน, `budgetAllocation` ±0.004/เดือน, `xenophobia` ±0.3/เดือน, `centralBank.independence` -1.0/+0.3/เดือน) และความน่าจะเป็นใน `runPartyMonthlyCycleV260` (`split` 12%/เดือน, `merger` 5%/เดือน, `floor-crossing` 4%/เดือน) ออกแบบสำหรับ **1 ครั้ง/เดือน** ทำให้ Policy Drift และพลวัตพรรคเดินช้ากว่าที่ออกแบบไว้เหลือเพียง **30%**
  3. บรรทัด `35507` ยังมีตัวกรอง `!(world.aiSandbox === false && s.id === world.playerStateId)` ซึ่งหากปิด `aiSandbox` จะหยุดทั้ง popularity, funding, policy drift, และ no-confidence ของรัฐผู้เล่นทั้งหมด (ขัดกับแนวทาง Pure Observer Sandbox ของ v2.7.1)
- **Domino Impact:**
  - นโยบายภาษีและงบประมาณของพรรครัฐบาลใหม่แทบไม่เปลี่ยนให้เห็นภายใน 1 วาระการเลือกตั้ง 4 ปี (เช่น `taxRate` เปลี่ยนได้สูงสุดแค่ `0.002 * 14 = 0.028` ใน 4 ปี แทนที่จะเป็น `0.096`)
  - ความน่าจะเป็นของ Split/Merger/Floor-Crossing/No-Confidence ต่ำกว่าที่ออกแบบไว้ 3.3 เท่า
- **Recommended Fix:**
  - ประมวลผลครบทุก 60 รัฐใน `runPartyMonthlyCycleV260` (หรือแบ่งรันสัปดาห์ละ 15 รัฐทุก 7 วันเพื่อให้ครบ 60 รัฐทุก 1 เดือนพอดี)
  - ลบเงื่อนไขยกเว้น `s.id === world.playerStateId` ออกจากบรรทัด `35507` เพื่อความเป็นกลาง 100%

---

### `W2-05-14` — บั๊กขอบเขตการเกลี่ยที่นั่งใน `syncLegacyParliamentV260` (`assigned > totalSeats` และ Fallback พรรค 0 ที่นั่งเป็น `RULING`)

- **Severity:** `P2`
- **Category:** `Parliament Seat Math / Edge-Case Invariant`
- **Location:** `src/engine.js:31279-31308` (`syncLegacyParliamentV260`)
- **Evidence & Root Cause:**
  1. ในช่วง Pro-rata scaling (บรรทัด `31280-31292`) โค้ดใช้ `Math.round(...)` กับพรรคที่ `0..n-2` แล้วให้พรรคสุดท้ายรับ `Math.max(0, totalSeats - assigned)` — หากการปัดเศษขึ้นสะสมทำให้ `assigned > totalSeats` พรรคสุดท้ายจะได้ `0` และผลรวมที่นั่งทั้งสภาจะเกิน `totalSeats` (เช่น `501/500`)
  2. ในช่วง Fallback เมื่อ `govSeats <= 0` (บรรทัด `31304-31307`):
     ```js
     if (govSeats <= 0 && seatedParties[0]) {
       seatedParties[0].status = 'RULING';
       govSeats = seatedParties[0].seats || Math.round(totalSeats * 0.55);
     }
     ```
     `seatedParties` ไม่ได้เรียงตาม `seats` จากมากไปน้อย หาก `seatedParties[0]` มี `seats === 0` โค้ดจะตั้งพรรค 0 ที่นั่งเป็น `RULING` แล้วเขียน `st.parliament.coalitionSeats = Math.round(totalSeats * 0.55)` โดยไม่ได้ปรับ `p.seats` ให้สอดคล้องกัน ทำให้ `st.parliament.coalitionSeats` หลุดจากผลรวมที่นั่งของพรรครัฐบาล
- **Domino Impact:**
  - ในกรณี edge case หลังการแบน/ยุบพรรครัฐบาลหลายพรรคพร้อมกัน อาจเกิด `sum(seats) > totalSeats` หรือพรรครัฐบาลมี 0 ที่นั่งแต่สภาโชว์ `coalitionSeats = 275`
- **Recommended Fix:**
  - ใช้ Largest Remainder Method (เหมือนใน `fptp` บรรทัด `31204-31217`) แทน `Math.round` + `Math.max(0, totalSeats - assigned)` เพื่อรับประกัน `sum === totalSeats` เสมอ
  - ใน fallback `govSeats <= 0` ให้เลือกพรรคที่มี `seats` สูงสุด (`seatedParties.slice().sort((a, b) => (b.seats || 0) - (a.seats || 0))[0]`) และใช้ `govSeats = topParty.seats` จริง

---

### `W2-05-15` — Hardcode รหัสประเทศ `CN`/`VN` ใน `mapLegacyFactionToArchetypeV260` และความไม่สมมาตรของเงื่อนไข `rulingChanged` ใน Policy Drift

- **Severity:** `P3`
- **Category:** `Neutrality / Policy Drift Symmetry`
- **Location:**
  - `src/engine.js:31480` (`mapLegacyFactionToArchetypeV260`)
  - `src/engine.js:33970-33985` (`applyRulingPartyPolicyEffectsForStateV260`)
- **Evidence & Root Cause:**
  1. บรรทัด `31480` ใช้ `|| st.id === 'CN' || st.id === 'VN'` เป็น hardcode รหัสประเทศแทนที่จะตรวจสอบจาก `governmentType` / `politicalCulture` อย่างเป็นกลาง
  2. บรรทัด `33970-33985` ใช้เงื่อนไข `rulingChanged` (`st._initialRulingPartyIdV260 !== rulingParty.id`) กั้นเฉพาะ `MILITARY_BACKED` และ `NATIONALIST_POPULIST` เพื่อไม่ให้เปลี่ยน `st.policy` เป็น `Expansionist`/`Militarist` ตั้งแต่เริ่มเกม แต่ไม่กั้น `SOCIAL_DEMOCRAT`, `GREEN_PROGRESSIVE`, `BUSINESS_TECHNOCRAT`, `CONSERVATIVE_ESTABLISHMENT` ทำให้รัฐเริ่มต้นบางกลุ่มถูกเขียนทับ `st.policy` เดิมทันทีในเดือนแรก
- **Domino Impact:**
  - พฤติกรรม policy เริ่มต้นไม่สมมาตรระหว่างกลุ่มพรรค และมี special-case ID หลงเหลือในโค้ด
- **Recommended Fix:**
  - ลบ `st.id === 'CN' || st.id === 'VN'` และตรวจสอบจาก `governmentType`/`politicalCulture` เท่านั้น (พร้อมตรวจให้แน่ใจว่าข้อมูล `CN`/`VN` มีคำว่า `Socialist`/`Communist` ใน metadata อยู่แล้ว)
  - ใช้เกณฑ์ `rulingChanged` อย่างสมมาตรกับทุก archetype หรือให้ `st.policy` ไหลตามนโยบายพรรครัฐบาลอย่างเป็นธรรมชาติเฉพาะหลังเลือกตั้ง/เปลี่ยนขั้วอำนาจ

---

### `W2-05-16` — `banPartyV260` ไม่ลบพรรคออกจาก `coalitions[].partyIds`, ทศนิยมลอยตัวใน `mediaPartisanshipIndex`, และตัวพิมพ์ไม่ตรงกันใน `partyRole`

- **Severity:** `P3`
- **Category:** `Data Hygiene / Consistency`
- **Location:**
  - `src/engine.js:32613-32618` (`banPartyV260`)
  - `src/engine.js:34816` (`applyLinkPartyForeignInterferenceV260`)
  - `src/engine.js:36213` (`runAnnualKinCycleV250` wrapper vs `31894, 32142`)
- **Evidence & Root Cause:**
  1. `banPartyV260` ตั้ง `party.coalitionId = null` แต่ไม่ลบ `party.id` ออกจาก `world.partyV260.coalitions[].partyIds`
  2. บรรทัด `34816` บวก `mediaPartisanshipIndex + 0.2` โดยไม่ปัดทศนิยม ทำให้เกิดค่า `37.60000000000008`
  3. บรรทัด `36213` ตั้ง `npc.partyRole = 'independent'` (ตัวพิมพ์เล็ก) ขณะที่จุดอื่นทั้งหมดในระบบ (`31894`, `32142`) ใช้ `'INDEPENDENT'` (ตัวพิมพ์ใหญ่)
- **Domino Impact:**
  - `coal.partyIds` อาจยังมี ID พรรคที่ถูกแบนค้างอยู่จนถูกนับใน `runNoConfidenceV260` (`partnerLowCohesion`, `hasCoalScandal`)
  - การกรอง `npc.partyRole === 'INDEPENDENT'` จะพลาด NPC รุ่นใหม่ที่ถูกตั้งค่าเป็น `'independent'`
- **Recommended Fix:**
  - ใน `banPartyV260` ให้กรอง `party.id` ออกจาก `coal.partyIds` ของรัฐนั้น
  - ใช้ `rnd1(...)` หรือ `+(...).toFixed(1)` กับ `mediaPartisanshipIndex` (และลบบล็อก fallback ตาม `W2-05-01`)
  - แก้บรรทัด `36213` จาก `'independent'` เป็น `'INDEPENDENT'`

---

## สรุปลำดับความสำคัญในการแก้ไข (Remediation Priority)

1. **Wave A (P0 — แก้ก่อนทันที):** `W2-05-01` (ลบ `count === 0` fallback bias ที่ปั๊ม TH/US), `W2-05-02` (กัน NPC คุม 2 พรรคพร้อมกัน), `W2-05-03` (รองรับสถานะ `EXILE` เต็มรูปแบบและล้าง `leaderId`/ที่นั่งเมื่อหัวหน้าพรรคแปรพักตร์)
2. **Wave B (P1 — แก้ความสมบูรณ์ระบบ):** `W2-05-05` (เปิดเลือกตั้งตามวาระให้รัฐ Auth/One_Party/Junta), `W2-05-06` (เชื่อม 6 ตัวแปร write-only + รีเซ็ต Link 7 yearly cap), `W2-05-04` (normalize `voteShare` = 100%), `W2-05-07` (ลบชื่อ `'ผ่าตัดประเทศไทยและรัฐ'` และ fallback `'Thailand'`), `W2-05-08` (แก้ dangling `f.partyIdV260`), `W2-05-09` (invalidate `_byStateV260` ตอนผนวกรัฐ), `W2-05-10` (กันพรรคใต้ดินเป็น `OPPOSITION_LEADER`)
3. **Wave C (P2/P3 — ปรับความสมจริงและความสะอาดโค้ด):** `W2-05-11`, `W2-05-12`, `W2-05-13`, `W2-05-14`, `W2-05-15`, `W2-05-16`
