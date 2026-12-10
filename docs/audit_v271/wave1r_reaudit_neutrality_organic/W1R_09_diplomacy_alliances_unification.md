# รายงานการ Re-Audit รอบที่ 1 (Wave 1 Re-Audit): ระบบการทูต พันธมิตร การประชุมสุดยอด และการรวมชาติ (Diplomacy, Alliances, Summits & Unification)

**ผู้ตรวจสอบ:** Auditor W1R-09  
**เป้าหมาย:** World 2026 v2.7.1 (`/working_dir/c_e0709140ac013b10/world2026_dev/`) — ตรวจสอบแบบ READ-ONLY  
**ขอบเขตหลัก 3 เสาหลัก (Post-Wave-1 User Vision):**
1. **100% Strict Neutrality:** ปราศจากความลำเอียงต่อ `playerStateId` หรือ `'TH'` ในสูตรความสัมพันธ์ ข้อยกเว้นสนธิสัญญา หรือกฎพันธมิตร/การรวมชาติ
2. **100% Organic & Natural Emergence:** ปราศจากเหตุการณ์ทูตแบบสคริปต์ การบังคับเปิด Summit หรือเงื่อนไขพันธมิตร/รวมชาติที่ฝืนผลประโยชน์และความสัมพันธ์จริง
3. **Pure Observer Autonomy:** สนธิสัญญา พันธมิตร Summit และการรวมชาติทั้งหมดต้องทำงานอัตโนมัติ 100% โดยไม่ติดเงื่อนไข `playerStateId` หรือรอผู้เล่น

**หมายเหตุความซ้ำซ้อน:** รายการทั้งหมดด้านล่างเป็นข้อค้นพบ **ใหม่ (NEW)** ที่แยกจากรายการในรายงาน Wave 1 (`W1-09-01` ถึง `W1-09-08`) โดยตรง

---

## สรุปภาพรวมตามระดับความรุนแรง

| ระดับความรุนแรง | จำนวน | รหัสข้อค้นพบ |
| --- | :---: | --- |
| **P0 (Critical)** | 2 | `W1R-09-01`, `W1R-09-02` |
| **P1 (High)** | 4 | `W1R-09-03`, `W1R-09-04`, `W1R-09-05`, `W1R-09-06` |
| **P2 (Medium)** | 3 | `W1R-09-07`, `W1R-09-08`, `W1R-09-09` |
| **P3 (Low)** | 1 | `W1R-09-10` |
| **รวมทั้งหมด** | **10** | `W1R-09-01` – `W1R-09-10` |

---

## รายละเอียดข้อค้นพบใหม่ (NEW Findings)

### `W1R-09-01` — ความลำเอียงเชิงโครงสร้างต่อ `'TH'` ในเมทริกซ์ความสัมพันธ์เริ่มต้น คู่ค้าระดับโลก และตำแหน่งผู้นำกลุ่มพันธมิตร

**ระดับความรุนแรง:** P0  
**ตำแหน่งที่พบ:**
- `src/engine.js:766–769` (`createInitialWorld`)
- `src/engine.js:6112` (ค่าเริ่มต้น `world.playerStateId`)
- `src/engine.js:8410` (`ensureStateDeepProfileV170`)
- `src/engine.js:9147–9154` (`ensureDeepDiplomacyAndBlocsV170`)
- `src/engine.js:14220`, `14380` (`ensureLivingAlliancesAndResistanceV210`)

**สาเหตุรากเหง้า (Root Cause):**
1. ใน `createInitialWorld` (`src/engine.js:766–769`) มีเงื่อนไขพิเศษแบบ Hardcode:
   `else if (a === 'TH' || b === 'TH') { status = 'Peace'; score = 75; }`
   ส่งผลให้ `'TH'` ได้รับคะแนนความสัมพันธ์เริ่มต้นสูงกว่าค่าฐานสากล (`score = 60`) ถึง +15 คะแนนกับ **ทุกรัฐในโลก** ทำให้ `'TH'` ผ่านเกณฑ์เริ่มต้นของ `SECURITY_PACT` (`score >= 70`), `runAutonomousStateAI` (`>= 70`) และ `runAutonomousFullAgencyCycleV271` (`>= 72`) ได้ง่ายกว่าประเทศอื่นอย่างไม่เป็นกลาง
2. ใน `ensureStateDeepProfileV170` (`src/engine.js:8410`) กำหนดค่า fallback สำหรับรัฐเกิดใหม่ รัฐกบฏ หรือรัฐที่ผู้ใช้สร้างเองให้มี `tradePartners = (prof.tradePartners || ['US', 'CN', 'TH', 'EU', 'JP']).slice()` ซึ่งบังคับให้ทุกรัฐที่ไม่มีโปรไฟล์คู่ค้าเฉพาะตัวต้องนับ `'TH'` เป็น 1 ใน 5 คู่ค้าหลักของโลก และไปกระตุ้นให้ `ensureDeepDiplomacyAndBlocsV170` (`src/engine.js:9147–9154`) ดัน `rel.score` ขึ้นไปที่ `74` พร้อมคูณ `tradeVolumeB` อีก `1.8x` ให้ `'TH'` โดยอัตโนมัติ
3. `src/engine.js:6112` ตั้งค่า `world.playerStateId = 'TH'` เป็นค่าเริ่มต้น และใน `ensureLivingAlliancesAndResistanceV210` (`src/engine.js:14220`, `14380`) ยัง Hardcode ให้ `leaderId: 'TH'` เป็นผู้นำของทั้ง `ALLIANCE_ASEAN` และ `ALLIANCE_INDO_GULF`

**แนวทางแก้ไข (Fix Recommendation):**
- ลบสาขา `else if (a === 'TH' || b === 'TH')` ออกจาก `createInitialWorld` แล้วใช้สูตรความสัมพันธ์ที่เป็นกลางจากภูมิภาค อุดมการณ์ ผลประโยชน์ และประวัติศาสตร์ความสัมพันธ์จริงเพียงอย่างเดียว
- ลบ `'TH'` ออกจาก fallback list ใน `ensureStateDeepProfileV170` (คำนวณคู่ค้าเริ่มต้นแบบไดนามิกจาก GDP ระยะห่างทางภูมิศาสตร์ และดุลการค้าจริงแทน)
- แยกตำแหน่ง `leaderId` ของ `ALLIANCE_ASEAN` และ `ALLIANCE_INDO_GULF` ออกจากการ Hardcode `'TH'` โดยเลือกผู้นำจากคะแนนอิทธิพล/GDP/เสถียรภาพภายในกลุ่มแบบไดนามิก และเลิกผูก `world.playerStateId = 'TH'` ในตรรกะจำลองโลก

---

### `W1R-09-02` — `ensureLivingAlliancesAndResistanceV210` ย้อนคืนการถอนตัวออกจากพันธมิตรแบบ Organic ทุกรอบหากไม่มี flag `cur.playerEdited`

**ระดับความรุนแรง:** P0  
**ตำแหน่งที่พบ:**
- `src/engine.js:14392–14412` (`ensureLivingAlliancesAndResistanceV210`)
- `src/engine.js:14499` (`evaluateStateAllianceCalculusV210`)
- `src/engine.js:14567–14571` (`evaluateStateAllianceMembershipV210`)
- `src/engine.js:28424–28439` (`stepActiveReferendumsV250`)
- `src/engine.js:34447–34451` (`applyLinkPartyAllianceV260`)
- `src/ui.js:4621–4633` (`renderAlliancesWindow`)

**สาเหตุรากเหง้า (Root Cause):**
`ensureLivingAlliancesAndResistanceV210` ถูกเรียกซ้ำทุก 28 ticks ใน `runLivingAlliancesAndResistanceCycleV210` รวมถึงเมื่อเรียก `executeAllianceConcreteAidV210`, `formTargetedResistanceCoalitionV210` และตอนเรนเดอร์ UI `renderAlliancesWindow` แต่ภายในฟังก์ชัน (`src/engine.js:14399–14410`) มีโค้ดดังนี้:
- บรรทัด `14399–14401`: `if (!cur.playerEdited) { ca.members.forEach((m) => { if (!cleanedMembers.includes(m)) cleanedMembers.push(m); }); }` ซึ่งบังคับ **ยัดสมาชิกตั้งต้น (`ca.members`) กลับเข้าไปในพันธมิตรเสมอ** ตราบใดที่ `cur.playerEdited` เป็นเท็จ
- บรรทัด `14402–14410`: `Object.assign(cur, { ...ca, members: cleanedMembers, ... })` ทับค่า `leaderId`, `name`, `sharedGoals`, `exitConditions`, `category`, `type` กลับเป็นค่าตั้งต้นของเทมเพลต

ผลลัพธ์คือ เมื่อรัฐใดถอนตัวออกจากพันธมิตรแบบ Organic ผ่าน `evaluateStateAllianceMembershipV210` (`14567–14571`), ผ่านประชามติ `ALLIANCE_MEMBERSHIP` ใน `stepActiveReferendumsV250` (`28424–28439`) หรือผ่านนโยบายพรรคการเมืองใน `applyLinkPartyAllianceV260` (`34447–34451`) การถอนตัวนั้นจะถูกย้อนคืนอย่างเงียบ ๆ ในรอบถัดไปทันที นอกจากนี้ ใน `src/ui.js:4621–4633` การสลับสมาชิกผ่าน UI ก็ไม่ได้ตั้งค่า `al.playerEdited = true` และ `src/engine.js:14499` ยังผูก `publicApprovalPct` ไว้กับ `prevData.playerEditedPublicApproval` อีกด้วย

**แนวทางแก้ไข (Fix Recommendation):**
- แยกการ Seed พันธมิตรตั้งต้น (ทำงานเฉพาะตอนสร้างโลกหรือเมื่อยังไม่มีพันธมิตรนั้นใน `world.alliances`) ออกจากการซ่อมแซมข้อมูล (Sanitization)
- ห้ามนำ `ca.members` กลับมาใส่ซ้ำเมื่อสมาชิกถอนตัวไปแล้ว (อาจบันทึก `exitedMembers` หรือตรวจเฉพาะตอน `init`) และห้าม `Object.assign(cur, ca)` ทับ `leaderId` หรือข้อมูลที่วิวัฒนาการแล้วในระหว่างการจำลอง
- ลบการพึ่งพา `cur.playerEdited` / `playerEditedPublicApproval` ออกจากลูปการจำลองพันธมิตรแบบอัตโนมัติ

---

### `W1R-09-03` — การแช่แข็ง Summit ทั่วโลกเมื่อ `aiSandbox === false` และ Gate ของ `playerStateId` ขัดขวาง Pure Observer Autonomy

**ระดับความรุนแรง:** P1  
**ตำแหน่งที่พบ:**
- `src/engine.js:17846` (`runSummitCycleV230`)
- `src/engine.js:7825` (`stepDay`)
- `src/engine.js:28610` (`stepActiveReferendumsV250`)
- `src/engine.js:34447` (`applyLinkPartyAllianceV260`)
- `src/engine.js:40993` (`stepDay` — v2.7.1 hook)
- `src/ui.js:1955–1958` (`btnToggleAiTop`)

**สาเหตุรากเหง้า (Root Cause):**
1. `runSummitCycleV230` (`src/engine.js:17846`) มีคำสั่ง `if (world.aiSandbox === false) return;` ซึ่งไม่ได้ข้ามแค่รัฐของผู้เล่น แต่ **หยุดระบบ Summit ทั้งโลก** ไม่ให้เกิดขึ้นเลย
2. `stepDay` (`src/engine.js:7825`) ยังคงมี `if (!world.aiSandbox && st.id === world.playerStateId) continue;` ทำให้รัฐ `playerStateId` ถูกยกเว้นจาก `runAutonomousStateAI` (การทูต สงคราม พันธมิตร คว่ำบาตร ค้าอาวุธ)
3. `stepActiveReferendumsV250` (`src/engine.js:28610`) กรองรัฐออกด้วย `!(world.aiSandbox === false && s.id === world.playerStateId)` ทำให้ `playerStateId` ไม่สามารถเกิดประชามติ `ALLIANCE_MEMBERSHIP` และ `CONSTITUTIONAL_REFORM` แบบอัตโนมัติได้
4. `applyLinkPartyAllianceV260` (`src/engine.js:34447`) กั้นโอกาสเกิดประชามติต่อต้านพันธมิตรด้วย `if (world.aiSandbox !== false && rng.chance(0.04))`
5. แม้ใน v2.7.1 (`src/engine.js:40993`) จะตั้งค่า `world.autonomousSandbox = true` แต่ไม่ได้บังคับ `world.aiSandbox = true` และ `src/ui.js:1955–1958` ยังเปิดปุ่ม `btnToggleAiTop` ที่ปรับ `world.aiSandbox` ได้อยู่ ทำให้ระบบ Observer Autonomy ไม่สมบูรณ์

**แนวทางแก้ไข (Fix Recommendation):**
- ลบ Gate `world.aiSandbox === false` และข้อยกเว้น `st.id === world.playerStateId` ออกจาก `runSummitCycleV230`, `stepDay`, `stepActiveReferendumsV250` และ `applyLinkPartyAllianceV260` เพื่อให้นิวเคลียสการจำลองทำงานแบบ Pure Observer 100% สำหรับทุกรัฐอย่างเท่าเทียมกัน
- ปรับปุ่ม UI หรือโหมด `autonomousSandbox` ให้สอดคล้องกันโดยไม่หยุดการทำงานอัตโนมัติของ AI ระดับรัฐ

---

### `W1R-09-04` — การสร้างพันธมิตรและ Security Pact แบบฝ่ายเดียว/สุ่ม โดยไม่ตรวจสอบความยินยอม ผลประโยชน์ หรือพันธะเดิม

**ระดับความรุนแรง:** P1  
**ตำแหน่งที่พบ:**
- `src/engine.js:7600–7618` (`runAutonomousStateAI`)
- `src/engine.js:17883–17898` (`runSummitCycleV230`)
- `src/engine.js:40863–40894` (`runAutonomousFullAgencyCycleV271`)

**สาเหตุรากเหง้า (Root Cause):**
1. ใน `runAutonomousStateAI` (`src/engine.js:7600–7618`) การตัดสินใจดึงคู่ความสัมพันธ์เข้าเป็นพันธมิตรตรวจสอบเพียงฝั่งเดียว (`relOf(world, state.id, o.id).score >= 70`) โดยไม่ตรวจความยินยอมของ `partner` ไม่ตรวจ `policy` (เช่น รัฐที่ถือแนวนโยบาย `Isolationist`) ไม่ตรวจ `vassalOf` หรือ `rivalries` และที่สำคัญในบรรทัด `7608–7610` ใช้ `world.alliances.find((a) => a.members.includes(state.id) || a.members.includes(partner.id))` ซึ่ง **หยิบพันธมิตรใดก็ได้ที่มีฝ่ายใดฝ่ายหนึ่งอยู่** (รวมถึงกลุ่มภูมิภาคอย่าง EU, ASEAN หรือ NATO) แล้วบังคับยัดอีกฝ่ายเข้าไปเป็นสมาชิกใหม่ทันที ทำให้กลุ่มภูมิภาคเกิดสมาชิกผิดภูมิภาคได้ง่าย
2. ใน `runSummitCycleV230` (`src/engine.js:17883–17898`) การเปิด Summit เพื่อทำ `SECURITY_PACT` ใช้การสุ่ม `rng.pick(liveStates)` สูงสุด 4 ครั้ง แล้วเช็กเพียง `score >= 70` กับ `rng.chance(0.08)` โดยไม่คำนึงถึงภัยคุกคามร่วม `rivalries`, `sanctionedBy`, ภูมิภาค หรือ `diplomaticPersonality`
3. ใน `runAutonomousFullAgencyCycleV271` (`src/engine.js:40863–40894`) รัฐที่มี `dipCount < 2` จะสุ่มคู่ที่มี `score >= 72` หรือ `score <= 35` เพื่อกระทำการทูตโดยไม่ตรวจสนธิสัญญาที่มีอยู่ สถานะสงคราม หรือผลประโยชน์เชิงยุทธศาสตร์

**แนวทางแก้ไข (Fix Recommendation):**
- บังคับตรวจสอบความยินยอมและผลประโยชน์ร่วมทั้ง 2 ฝ่าย (Mutual Consent: คะแนนสัมพันธ์ทั้ง 2 ทิศทาง ความสอดคล้องของนโยบายต่างประเทศ ไม่มี `rivalries`/`sanctionedBy` และตรงตามเกณฑ์ภูมิภาค/เป้าหมายของกลุ่มนั้น) ก่อนเพิ่มสมาชิกเข้า `world.alliances`
- เปลี่ยนตรรกะการเลือกคู่ `SECURITY_PACT` ใน `runSummitCycleV230` และ `runAutonomousFullAgencyCycleV271` จากการสุ่มเป็นระบบให้คะแนนเชิงยุทธศาสตร์ (Shared Threat, Strategic Alignment, Trade Dependency, Regime Compatibility)

---

### `W1R-09-05` — การรวมชาติอัตโนมัติ (Autonomous Unification) ละเลยความเข้ากันได้ของระบอบ/ความมั่นคง ไม่บันทึก `world.unifications` และไม่ย้ายสมาชิกภาพ `world.alliances`

**ระดับความรุนแรง:** P1  
**ตำแหน่งที่พบ:**
- `src/engine.js:40962–40988` (`runAutonomousFullAgencyCycleV271`)
- `src/engine.js:4457–4477`, `4537` (`executeStateUnification`)
- `src/engine.js:4380` (`world.unifications`)

**สาเหตุรากเหง้า (Root Cause):**
1. ใน `runAutonomousFullAgencyCycleV271` (`src/engine.js:40962–40988`) ระบบตรวจการรวมชาติประจำปี (`t % 360 === 180`) ใช้เงื่อนไขที่ตื้นเขินเกินไป: `stB.region === stA.region`, สถานะ `'Alliance'`, `score >= 92`, `juniorGdp < 8000` และ `rng.chance(0.03)` โดย **ไม่ตรวจสอบ** ความเข้ากันได้ของระบอบการปกครอง (`regimeCategory`), เสถียรภาพ/คะแนนนิยม (`stability`/`approval`), แรงเสียดทานด้านอธิปไตย (`sovereigntyFriction`), `vassalOf`, `rivalries`, `sanctionedBy` และข้ามขั้นตอนการทำประชามติหรือ Summit อย่างสิ้นเชิง (รวมถึงปล่อยให้ประเทศขนาดกลางถึงใหญ่ที่มี GDP สูงถึง `< 8000` พันล้านดอลลาร์ถูกรวมชาติได้ง่ายเกินจริง)
2. ใน `executeStateUnification` (`src/engine.js:4457–4477`) หากไม่ระบุ `partnerStateId` ฟังก์ชันจะเลือกเพื่อนบ้านที่ `rel + sameReg` สูงสุดโดยไม่มีเกณฑ์ขั้นต่ำของคะแนนความสัมพันธ์หรือสถานะสันติภาพ
3. `world.unifications` (`src/engine.js:4380`) ไม่เคยถูกบันทึกข้อมูลเมื่อเกิดการรวมชาติ และเมื่อลบ `stB` ในบรรทัด `4537` ระบบไม่ได้ลบ `stB.id` หรือย้าย `leaderId` ใน `world.alliances` ให้ชี้ไปที่ `stA.id`

**แนวทางแก้ไข (Fix Recommendation):**
- กำหนดให้การรวมชาติแบบ Organic ต้องผ่านเกณฑ์ความพร้อมเชิงลึก (ความสอดคล้องของระบอบการปกครอง เสถียรภาพภายใน แรงสนับสนุนสาธารณะ ไม่มีภาวะขัดแย้ง/คว่ำบาตร) และควรเดินผ่านกระบวนการ Summit + Referendum ก่อนเรียก `executeStateUnification`
- บังคับเกณฑ์ขั้นต่ำ (Peace/Alliance และความยินยอม) เมื่อ `executeStateUnification` เลือกคู่รวมชาติอัตโนมัติ, บันทึกประวัติลง `world.unifications` และโอนย้าย/ทำความสะอาด `members` รวมถึง `leaderId` ใน `world.alliances` เมื่อรัฐรองถูกรวม

---

### `W1R-09-06` — `applyLinkPartySummitsTreatiesV260` ตรวจสอบสถานะสนธิสัญญาที่ไม่มีอยู่จริง (`'BREACHED'`) และบิดเบือนคะแนนนิยม `parties[0]` แบบไม่มีเหตุผล

**ระดับความรุนแรง:** P1  
**ตำแหน่งที่พบ:**
- `src/engine.js:34860`, `34873–34879` (`applyLinkPartySummitsTreatiesV260`)
- `src/engine.js:17924` (`runTreatyMonthlyCycleV230`)

**สาเหตุรากเหง้า (Root Cause):**
1. ใน `applyLinkPartySummitsTreatiesV260` (`src/engine.js:34860`) โค้ดตรวจสอบ `if (tr.status === 'BREACHED' && !tr._partyBreachProcessedV260)` แต่ใน `runTreatyMonthlyCycleV230` (`src/engine.js:17924`) รวมถึงส่วนอื่นของเอนจินใช้ค่า `tr.status = 'BROKEN'` (ไม่เคยมีการตั้งค่า `'BREACHED'` ที่ใดเลย) ส่งผลให้เงื่อนไขดังกล่าวเป็น Dead Code และทำให้พรรคสายเหยี่ยว/ชาตินิยม/ทหารไม่เคยได้รับแรงหนุนทางการเมืองเมื่อเกิดการฉีกสนธิสัญญาจริง
2. ในบรรทัด `34873–34879` หาก `count === 0` (ไม่มี Summit หรือการละเมิดสนธิสัญญาในรอบนั้น) ฟังก์ชันกลับไปสุ่มแก้ `Object.values(world.partyV260.parties)[0].popularity` โดยบวก/ลบ `0.2` / `-0.1` ทุกรอบ ซึ่งเป็นการบิดเบือนคะแนนนิยมของพรรคแรกในออบเจ็กต์โดยไม่มีเหตุการณ์ทางการทูตเกิดขึ้นจริง

**แนวทางแก้ไข (Fix Recommendation):**
- แก้ไขเงื่อนไขที่ `src/engine.js:34860` เป็น `tr.status === 'BROKEN'` (หรือรองรับทั้ง `'BROKEN'` และ `'BREACHED'`) เพื่อให้ระบบการเมืองภายในตอบสนองต่อการฉีกสนธิสัญญาได้จริง
- ลบ fallback ในบรรทัด `34873–34879` ที่แก้คะแนนนิยมของ `parties[0]` ออกเมื่อ `count === 0`

---

### `W1R-09-07` — `runDiplomacyDrift` ดึงความสัมพันธ์กลับสู่ค่าคงที่เทียม (`58 / 85`) โดยไม่สนภูมิหลังความขัดแย้ง และไม่อัปเดต `tier20`/`trust`

**ระดับความรุนแรง:** P2  
**ตำแหน่งที่พบ:**
- `src/engine.js:7663–7683` (`runDiplomacyDrift`)

**สาเหตุรากเหง้า (Root Cause):**
`runDiplomacyDrift` (`src/engine.js:7663–7683`) ดึงคะแนนความสัมพันธ์ของคู่รัฐที่ไม่ได้ทำสงครามเข้าหาค่า `baseline = 85` (สำหรับ `Alliance`) หรือ `baseline = 58` (สำหรับสถานะอื่นทั้งหมด) ในอัตรา `4%` ต่อรอบ โดยไม่นำ `rivalries`, `sanctionedBy`, `ideologicalAffinity` หรือ `historicalGrievance` มาคำนวณเป็นดุลยภาพเฉพาะคู่ ทำให้คู่ศัตรูคู่แค้นที่คะแนนต่ำไหลกลับเข้าสู่ช่วง `Peace` (`>= 42`) ได้เองโดยไม่ต้องมีกระบวนการทูตใด ๆ นอกจากนี้ยังไม่เคยอัปเดตค่า `trust`, `borderTension` หรือเรียก `syncDiplomaticTierV200` ให้สอดคล้องกัน

**แนวทางแก้ไข (Fix Recommendation):**
- คำนวณ `baseline` แบบไดนามิกตามผลประโยชน์ร่วม อุดมการณ์ การค้า พันธะสนธิสัญญา ภาวะคว่ำบาตร และประวัติความขัดแย้งแทนการใช้เลขคงที่ `58`
- เรียกซิงก์สถานะ Diplomacy 2.0 (`syncDiplomaticTierV200`) และปรับค่า `trust`/`borderTension` ให้สอดรับกับทิศทางของ `score`

---

### `W1R-09-08` — `applyLinkPartyForeignRelationsV260` แก้คะแนนความสัมพันธ์โดยไม่เรียก `syncDiplomaticTierV200` และเขียนความสัมพันธ์ผู้นำแบบทางเดียว

**ระดับความรุนแรง:** P2  
**ตำแหน่งที่พบ:**
- `src/engine.js:34489–34502`, `34516–34521` (`applyLinkPartyForeignRelationsV260`)

**สาเหตุรากเหง้า (Root Cause):**
1. ใน `src/engine.js:34516–34521` ฟังก์ชันแก้ไข `stA.relations[stB.id].score` และ `stB.relations[stA.id].score` โดยตรง แต่ไม่ได้เรียก `syncDiplomaticTierV200` ทำให้ระดับความสัมพันธ์ใน Diplomacy 2.0 (`tier20`) ไม่ตรงกับคะแนนความสัมพันธ์จริง
2. ใน `src/engine.js:34489–34502` เมื่อสร้างความสัมพันธ์ `'friend'` ระหว่างผู้นำสองประเทศ ฟังก์ชันเพิ่มข้อมูลลงใน `ldrA.relationships` ที่ชี้ไปยัง `ldrB.id` เพียงฝั่งเดียว โดยไม่ได้เพิ่มความสัมพันธ์ตอบกลับใน `ldrB.relationships`

**แนวทางแก้ไข (Fix Recommendation):**
- เรียก `syncDiplomaticTierV200` หลังปรับคะแนนความสัมพันธ์ทุกครั้ง
- บันทึกความสัมพันธ์ `'friend'` ลงใน `ldrB.relationships` ให้สมมาตรกันทั้งสองฝ่าย

---

### `W1R-09-09` — `runLivingAlliancesAndResistanceCycleV210` และ `formTargetedResistanceCoalitionV210` ดึงรัฐภัยคุกคามต่ำหรือพันธมิตรของเป้าหมายเข้าแนวร่วมต้าน

**ระดับความรุนแรง:** P2  
**ตำแหน่งที่พบ:**
- `src/engine.js:14639–14654` (`formTargetedResistanceCoalitionV210`)
- `src/engine.js:14795–14823` (`runLivingAlliancesAndResistanceCycleV210`)

**สาเหตุรากเหง้า (Root Cause):**
1. `runLivingAlliancesAndResistanceCycleV210` (`14795–14823`) สุ่มประมวลผลเพียง 1 สงครามหรือ 1 พันธมิตรต่อรอบ 28 ticks และมีโอกาส 40% ที่จะเรียก `formTargetedResistanceCoalitionV210` ซ้ำแม้แนวร่วมต้านเป้าหมายนั้นจะมีอยู่แล้ว ทำให้เกิดการขยายสมาชิกและสแปมบันทึกเหตุการณ์ (Chronicle) เกินจริง
2. `formTargetedResistanceCoalitionV210` (`14639–14654`) คัดเลือกรัฐที่มี `threatPerception` สูงสุด 5 อันดับแรกเข้าแนวร่วมแบบไม่มีเกณฑ์ขั้นต่ำของระดับภัยคุกคาม และไม่ได้กรองรัฐที่มีสถานะ `'Alliance'` กับ `targetHegemonId` ออก ส่งผลให้พันธมิตรของมหาอำนาจเองอาจถูกดึงเข้าแนวร่วมต่อต้านมหาอำนาจนั้นได้

**แนวทางแก้ไข (Fix Recommendation):**
- กำหนดเกณฑ์ขั้นต่ำของ `threatPerception` (เช่น `>= 40`) และคัดกรองรัฐที่เป็น `'Alliance'` กับ `targetHegemonId` ออกจากผู้สมัครแนวร่วมต้าน
- จำกัดการสร้าง/ขยายแนวร่วมซ้ำใน `runLivingAlliancesAndResistanceCycleV210` ให้ประเมินตามความเปลี่ยนแปลงของสถานการณ์จริงและไม่สแปม Chronicle เมื่อสมาชิกไม่เปลี่ยนแปลง

---

### `W1R-09-10` — ห่วงโซ่ Monkey-Patch 5 ชั้นของ `setDiplomaticStatus` ทำค่า Return หายในชั้น v1.4.0 และเสี่ยงความไม่สอดคล้องเมื่อ Early Return

**ระดับความรุนแรง:** P3  
**ตำแหน่งที่พบ:**
- `src/engine.js:2868`, `6000–6008`, `7762–7782`, `14866–14872`, `20694–20733` (`setDiplomaticStatus` chain)

**สาเหตุรากเหง้า (Root Cause):**
ฟังก์ชัน `setDiplomaticStatus` ถูกหุ้ม (Monkey-patch) ซ้อนกันถึง 5 ชั้น across versions:
- ชั้น v1.4.0 (`src/engine.js:6000–6008`) เรียกฟังก์ชันเดิมโดย **ไม่มี `return`** ทำให้ค่า return `{ blocked }` หรือผลลัพธ์จากชั้น v1.6.0 (`7762–7782`) ถูกกลืนหายไปเมื่อถูกเรียกจากชั้นบน
- ชั้น v2.3.0 (`src/engine.js:20694–20733`) มี Early return ที่บรรทัด `20695` (`return undefined`) หากจำนวนสงคราม `>= 6` ก่อนเข้าบล็อก `try/finally` (`allowTruceBreak` ถูกรีเซ็ตอย่างถูกต้องใน `finally` บรรทัด `20728–20732` แต่ค่าที่ส่งกลับเมื่อถูกบล็อกไม่สม่ำเสมอกับชั้น v1.6.0)

**แนวทางแก้ไข (Fix Recommendation):**
- รวมห่วงโซ่ Monkey-Patch ทั้ง 5 ชั้นของ `setDiplomaticStatus` ให้เป็นฟังก์ชันหลักเดียวที่มีลำดับการตรวจสอบที่ชัดเจน และคืนค่าผลลัพธ์ (`{ ok, blocked, reason }`) อย่างสม่ำเสมอทุกกรณี
