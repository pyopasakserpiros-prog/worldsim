# รายงานการตรวจสอบเชิงลึกรอบที่ 2 (Pass-2 Deep Forensic Re-Audit) — R2W2-04: ระบบนิติบัญญัติ รัฐสภา ร่างกฎหมาย และนโยบายฝ่ายบริหาร

**โครงการ:** World 2026 v2.7.1 (`world2026_dev/src/engine.js`)  
**ผู้ตรวจ (Auditor):** R2W2-04 (Legislation, Parliament Sessions, Bills & Executive Policies — Pass-2 Forensic Re-Audit)  
**วันที่ตรวจ:** 2026-12-10  
**โหมดการตรวจ:** READ-ONLY (ไม่มีการแก้ไขไฟล์ใดใน `world2026_dev/`)  
**การตรวจสอบความซ้ำซ้อน (Deduplication):** ตรวจสอบเทียบกับรายงานรอบที่ 1 (`W2_04_legislation_parliament_policies.md`, ประเด็น `W2-04-01` – `W2-04-16`) ครบทุกข้อแล้ว — ประเด็นทั้งหมด 11 ข้อในรายงานฉบับนี้เป็น **ประเด็นใหม่ทั้งหมด (0% ซ้ำซ้อน)** ที่ค้นพบเพิ่มเติมจากการรัน Node.js Probes เชิงลึกบนคณิตศาสตร์เสียงโหวต การทับซ้อนและหมดอายุของนโยบาย การลัดขั้นตอนนิติบัญญัติระหว่างระบอบ การล็อบบี้ของกลุ่มทุน/ตระกูล ระบบยกเลิกกฎหมาย (Repeal) และระบบยับยั้ง (Veto) รวมถึงการเชื่อมต่อข้ามระบบ V2.6.0/V2.7.0  
**เลนส์หลักในการประเมิน:** **100% Strict Neutrality** และ **100% Organic & Natural Emergence**

---

## สรุปภาพรวมผลการตรวจรอบที่ 2 (Executive Summary)

| ระดับความรุนแรง (Severity) | จำนวนที่พบ | รหัสประเด็น (IDs) |
|---|---:|---|
| **P0 (Critical)** | 2 | `R2W2-04-01`, `R2W2-04-02` |
| **P1 (High)** | 5 | `R2W2-04-03`, `R2W2-04-04`, `R2W2-04-05`, `R2W2-04-06`, `R2W2-04-07` |
| **P2 (Medium)** | 3 | `R2W2-04-08`, `R2W2-04-09`, `R2W2-04-10` |
| **P3 (Low)** | 1 | `R2W2-04-11` |
| **รวมประเด็นใหม่ทั้งหมด** | **11** | `R2W2-04-01` – `R2W2-04-11` |

---

## รายละเอียดผลการตรวจสอบเชิงลึก (Detailed Findings)

### `R2W2-04-01` — V2.7.0 อ่านฟิลด์กฎหมายที่ไม่มีอยู่จริง (`st.legislationV230.enacted` แทน `enactedLaws`) และเทียบชื่อกฎหมาย/ระบอบที่ไม่มีในระบบ ทำลาย Link 5 (`LAW_PARTY_POLICY_TAILWIND`) และ State Needs 100%

**ระดับความรุนแรง:** P0

- **ฟังก์ชันและตำแหน่งโค้ด:**
  - `computeStateNeedsV270` (`src/engine.js:37729, 37892, 37922`)
  - `computeOpportunityScoreV270` (`src/engine.js:38301-38322, 38341-38342`) — เรียกใช้งานโดย `applyLinkLawPolicyTailwindV270` (`src/engine.js:40345-40366`)
  - `runCompanyLifecycleCycleV270` (`src/engine.js:39227-39228`)
  - เทียบกับ Schema จริงใน `ensureLegislationAndPolicyV230` (`src/engine.js:19837`) และ `enactLegislationBillV230` (`src/engine.js:20286`)
- **หลักฐานจาก Node.js Probe:**
  ```text
  DE st.legislationV230.enactedLaws.length: 3
  DE st.legislationV230.enactedLaws IDs: [
    'LAW_NATIONALIZE_RARE_EARTH_ENERGY',
    'LAW_CORPORATE_DEREGULATION_SEZ',
    'LAW_SOVEREIGN_AI_GREEN_TRANSITION'
  ]
  DE st.legislationV230.enacted (what V2.7.0 reads): undefined
  computeStateNeedsV270 GREEN_ENERGY: broken=51 vs if_fixed=61 (diff=10)
  computeStateNeedsV270 CONSTRUCTION_INFRA: broken=11 vs if_fixed=19 (diff=8)
  computeOpportunityScoreV270 policyTailwind: broken=29 vs alias_only=79 (diff=50)
  computeOpportunityScoreV270 seizureRisk (even WITH alias, NATIONALIZE still misses OLIGARCH_NATIONALIZATION): broken=0 vs alias_only=0
  ```
- **สาเหตุราก (Root Cause):**
  1. **ชื่อฟิลด์ผิดทั้ง 3 จุดใน V2.7.0:** ระบบนิติบัญญัติ V2.3.0 บันทึกกฎหมายที่บังคับใช้แล้วลงใน `st.legislationV230.enactedLaws` (บรรทัด 19837, 20286) แต่ฟังก์ชัน V2.7.0 ทั้ง 3 จุด (`37729`, `38301`, `39228`) กลับไปอ่าน `st.legislationV230.enacted` ซึ่งเป็น `undefined` เสมอ ส่งผลให้ `enactedLaws` กลายเป็น `[]` 100% ของเวลา
  2. **สตริงชื่อกฎหมายที่ไม่มีอยู่ใน `LAW_CATALOGUE_V230`:** แม้จะแก้ `.enacted` เป็น `.enactedLaws` แล้ว โค้ดใน `computeOpportunityScoreV270` และ `runCompanyLifecycleCycleV270` ยังเทียบกับสตริงที่ไม่มีอยู่จริงอีก 4 จุด:
     - `MILITARY_CONSOLIDATION` (บรรทัด 38310) — ในแค็ตตาล็อกมีเฉพาะ `LAW_DEFENSE_POWERS_CONSCRIPTION` และ `LAW_SUPREME_EXECUTIVE_CONSOLIDATION`
     - `STRATEGIC_RESOURCE_EXPORT_CONTROL` (บรรทัด 38313) — ไม่มีในแค็ตตาล็อก (ของจริงคือ `LAW_NATIONALIZE_RARE_EARTH_ENERGY`)
     - `OLIGARCH_NATIONALIZATION` (บรรทัด 38319, 38341) และ `'NATIONALIZATION'` (บรรทัด 39228) — ของจริงใช้ `LAW_NATIONALIZE_RARE_EARTH_ENERGY` (สะกด `NATIONALIZE` ไม่ใช่ `NATIONALIZATION`)
  3. **ชื่อระบอบผิดสคีมา:** บรรทัด 38342 และ 39227 ตรวจ `['Authoritarian', 'Military_Junta', 'Communist', 'Absolute_Monarchy'].includes(st.regimeCategory)` ทั้งที่ `REGIME_POWER_RULES_V230` ใช้ `'One_Party'` ไม่มี `'Communist'` หรือ `'Absolute_Monarchy'`
- **ผลกระทบเชิงระบบ (Domino Impact):** ห่วงโซ่โดมิโนจากรัฐสภา (V2.3.0) ไปสู่ความต้องการของรัฐ (`GREEN_ENERGY`, `CONSTRUCTION_INFRA`), คะแนนโอกาสทางธุรกิจ (`policyTailwind` หายไปถึง +50 จุด), ความเสี่ยงถูกยึดกิจการ (`seizureRisk` เป็น 0 ตลอดกาลแม้รัฐออกกฎหมายยึดเหมือง/พลังงาน), และ Link 5 (`LAW_PARTY_POLICY_TAILWIND`) ขาดสะบั้น 100%
- **แนวทางแก้ไข (Fix Recommendation):**
  1. เปลี่ยนการอ่าน `st.legislationV230.enacted` เป็น `st.legislationV230.enactedLaws` ทั้ง 3 จุด (`37729`, `38301`, `39228`)
  2. แก้การจับคู่ `lawId` ให้ตรงกับ `LAW_CATALOGUE_V230` จริง: `LAW_DEFENSE_POWERS_CONSCRIPTION`, `LAW_NATIONALIZE_RARE_EARTH_ENERGY`, `LAW_STRATEGIC_CHIPS_SUBSIDY`, `LAW_CORPORATE_DEREGULATION_SEZ`, `LAW_SOVEREIGN_AI_GREEN_TRANSITION`, `LAW_WEALTH_TAX_WELFARE`
  3. ใช้ `isAuthRegimeV260(st)` แทนการ hardcode `['Communist', 'Absolute_Monarchy']`

---

### `R2W2-04-02` — `LAW_SUPREME_EXECUTIVE_CONSOLIDATION` สั่งแบนพรรคร่วมรัฐบาล (`COALITION_PARTNER`) ของตัวเอง และพรรคร่วมฝ่ายเสรีนิยมโหวตเห็นชอบทำลายประชาธิปไตย ~90% (7/49 ชาติประชาธิปไตยรวมถึง `US` ผ่านกฎหมายรวบอำนาจได้ตั้งแต่วันที่ 1)

**ระดับความรุนแรง:** P0

- **ฟังก์ชันและตำแหน่งโค้ด:**
  - `enactLegislationBillV230` V2.6.0 wrapper (`src/engine.js:36588-36595`)
  - `computeBillSupportV260` (`src/engine.js:35416-35437`)
- **หลักฐานจาก Node.js Probe:**
  ```text
  Target state: PH (Democracy), parties BEFORE consolidation:
    PTY_88 (RULING, 216 seats)
    PTY_91 (OPPOSITION, 55 seats)
    PTY_90 (COALITION_PARTNER, 51 seats)
  Parties AFTER consolidation:
    PTY_90 (พรรคพิทักษ์พุทธและศาสนิกชน): status='UNDERGROUND', seats=0  <-- พรรคร่วมรัฐบาลถูกแบนเอง!
    PTY_91 (พรรคเอกภาพเกาะน้อยใหญ่): status='UNDERGROUND', seats=0

  Democracies/ConstMon able to pass CONSOLIDATION (>=2/3 supermajority, req=334) on Day 1 without force: 7/49
    US (Democracy, coal=384, yes=363, req=334) -> ok=true, newRegime=Authoritarian
    ID (Democracy, coal=366, yes=348, req=334)
    PL (Democracy, coal=411, yes=387, req=334)
    MX (Democracy, coal=390, yes=370, req=334)
    AR (Democracy, coal=379, yes=362, req=334)
    KZ (Democracy, coal=378, yes=358, req=334)
    CD (Democracy, coal=375, yes=360, req=334)
  ```
- **สาเหตุราก (Root Cause):**
  1. **แบนพรรคร่วมรัฐบาลของตัวเอง:** บรรทัด 36589–36590 กรองพรรคที่จะถูกแบนด้วย `.filter((p) => p.status !== 'RULING')` โดย **ไม่ได้กรอง `p.status !== 'COALITION_PARTNER'`** ทำให้เมื่อพรรคร่วมรัฐบาลมีที่นั่งติด Top 2 ของพรรคที่ไม่ใช่แกนนำ (เช่น `PTY_90` ในฟิลิปปินส์) พรรคแกนนำจะสั่งแบนพรรคร่วมรัฐบาลที่เพิ่งยกมือโหวตผ่านกฎหมายให้ตัวเองทันที
  2. **วิปพรรคร่วมบิดเบือนคณิตศาสตร์เสียงโหวตทำลายระบอบ:** ใน `computeBillSupportV260` (บรรทัด 35417, 35427, 35436) `hardShift = -60` สำหรับ `LAW_SUPREME_EXECUTIVE_CONSOLIDATION` ใช้เฉพาะ `!isCoalition` ขณะที่พรรคร่วม (`COALITION_PARTNER`) ได้ `coalBonus = +38` ส่งผลให้ `rawSupport >= 45` แทบทุกกรณี และวิปโหวต `YES` สูงถึง `1.0 - defectorRate` (~90–95%) แม้จะเป็นพรรคเสรีนิยมหรือประชาธิปไตยสังคมนิยมที่มี `authoritarian < 30`
  3. **สมดุลที่นั่งเริ่มต้นในประชาธิปไตยระบบประธานาธิบดีสูงเกินจริง:** 7 จาก 49 รัฐประชาธิปไตย (รวมถึง `US`, `PL`, `MX`, `AR`, `ID`) เริ่มเกมด้วยเสียงรัฐบาล 366–411/500 ที่นั่ง (73–82%) ทำให้ข้ามเกณฑ์ Supermajority `2/3` (`334` ที่นั่ง) และยุบประชาธิปไตยเป็น `Authoritarian` ได้ตั้งแต่วันที่ 1 โดยไร้เงื่อนไขวิกฤต
- **ผลกระทบเชิงระบบ (Domino Impact):** ขัดหลัก **100% Organic Emergence** อย่างรุนแรง — พรรคร่วมรัฐบาลสายประชาธิปไตยยกมือโหวตให้รวบอำนาจเผด็จการเพื่อถูกสั่งแบนตัวเองในบรรทัดถัดมา และชาติประชาธิปไตยขนาดใหญ่พลิกเป็นเผด็จการเบ็ดเสร็จได้ในวันเดียว
- **แนวทางแก้ไข (Fix Recommendation):**
  1. เปลี่ยนเงื่อนไขบรรทัด 36590 เป็น `.filter((p) => p.status === 'OPPOSITION')` (หรือหากต้องการแบนพรรคร่วมที่คัดค้าน ให้ตรวจเฉพาะพรรคที่โหวต `no > yes` ใน `voteCalc.partyVotes`)
  2. ใน `computeBillSupportV260` สำหรับ `LAW_SUPREME_EXECUTIVE_CONSOLIDATION`: ยกเลิก `coalBonus = +38` สำหรับพรรคร่วม (`COALITION_PARTNER`) ที่มี `pAxes.authoritarian < 55` และใส่ `hardShift = -45` หากพรรคมีอุดมการณ์เสรีนิยม (`CENTRIST_LIBERAL`, `SOCIAL_DEMOCRAT`, `GREEN_PROGRESSIVE`, `ANTI_CORRUPTION_OUTSIDER`) เพื่อสะท้อนการแตกแถวของพรรคร่วมจริงเมื่อผู้นำพยายามรวบอำนาจ

---

### `R2W2-04-03` — ระบบ Bypass ฝ่ายบริหาร/นิติบัญญัติระหว่างระบอบเผด็จการและประชาธิปไตยพังสองทาง: `decreeEase` ของ 6/7 ระบอบเป็น Dead Code, ประชาธิปไตยสุ่มประกาศเคอร์ฟิว/พิมพ์เงินเท่าเผด็จการ, และ `One_Party`/`Authoritarian` ไม่มี Legislative Bypass

**ระดับความรุนแรง:** P1

- **ฟังก์ชันและตำแหน่งโค้ด:**
  - `REGIME_POWER_RULES_V230` (`src/engine.js:19487, 19495, 19503, 19511, 19519, 19527, 19535`)
  - `runLegislationAndPolicyCycleV230` (`src/engine.js:20590-20598`)
  - `issueExecutivePolicyV230` (`src/engine.js:20308-20411`)
  - `enactLegislationBillV230` V2.6.0 wrapper (`src/engine.js:36499-36508`)
- **หลักฐานจาก Node.js Probe:**
  ```text
  365-day simulation executivePolicies total=21:
    Democracy/Constitutional_Monarchy = 16 (76.2%)
    Auth/Junta/One_Party              = 5  (23.8%)
    Democracies issuing POL_MARTIAL_CURFEW_CRACKDOWN = 4 times!
    Democracies issuing POL_CENTRAL_BANK_FORCED_MONETIZATION = 1 time!

  Legislative Bypass probe (ruling party with 180/500 seats on LAW_INTERNAL_SECURITY_CYBER):
    Authoritarian (RU) with 180 ruling seats: ok=false, blocked=true, yes=192
    One_Party (CN) with 180 ruling seats:     ok=false, blocked=true, yes=187
  ```
- **สาเหตุราก (Root Cause):**
  1. **`decreeEase` เป็น Dead Code ใน 6 จาก 7 ระบอบ:** ตาราง `REGIME_POWER_RULES_V230` นิยามค่า `decreeEase` ไว้อย่างละเอียด (`Democracy: 0.35`, `Federal_Union: 0.40`, `Constitutional_Monarchy: 0.45`, `Oligarchy: 0.72`, `One_Party: 0.88`, `Authoritarian: 0.92`, `Military_Junta: 0.95`) แต่จากการค้นทั้งไฟล์ 41,565 บรรทัด มีเพียง `Military_Junta.decreeEase` จุดเดียวที่ถูกอ่าน (บรรทัด 36507)
  2. **ประชาธิปไตยออกคำสั่งเผด็จการแบบสุ่มไร้บริบท:** บรรทัด 20591–20597 ใช้ `const polState = rng.pick(liveStates)` (สุ่มเท่ากันทั้ง 60 ประเทศโดยไม่ถ่วงน้ำหนัก `decreeEase`) แล้วสุ่ม `rng.pick(domesticPolicies)` โดยไม่ตรวจทั้งระบอบและบริบทวิกฤต ทำให้รัฐประชาธิปไตยที่สงบสุขสุ่มออก `POL_MARTIAL_CURFEW_CRACKDOWN` (ประกาศเคอร์ฟิวใช้ทหารปราบม็อบ) และ `POL_CENTRAL_BANK_FORCED_MONETIZATION` (บีบธนาคารกลางพิมพ์ธนบัตร) มากกว่าระบอบเผด็จการถึง 3 เท่า (เพราะสัดส่วนรัฐประชาธิปไตยมีมากกว่า)
  3. **ระบอบ `Authoritarian` และ `One_Party` ไม่มี Legislative Bypass:** บรรทัด 36507 กำหนด `juntaOverride` เฉพาะ `st.regimeCategory === 'Military_Junta'` เท่านั้น ทำให้ `Authoritarian` และ `One_Party` ไม่มีกลไกออกพระราชกำหนด/กฤษฎีกาข้ามสภาตาม `decreeEase` เมื่อเสียงในสภาไม่พอ ทั้งที่คำอธิบายระบอบใน `REGIME_POWER_RULES_V230` (บรรทัด 19517, 19525) ระบุชัดเจนว่าสามารถผ่านกฎหมาย/คำสั่งได้โดยไม่ต้องพึ่งฝ่ายค้าน
- **ผลกระทบเชิงระบบ (Domino Impact):** ความแตกต่างเชิงโครงสร้างระหว่างประชาธิปไตยกับอำนาจนิยมพังทลาย — ประชาธิปไตยที่สงบสุขกลับออกคำสั่งเคอร์ฟิวปราบม็อบแบบสุ่ม (ละเมิด **Organic Emergence**) ขณะที่ระบอบอำนาจนิยมกลับติดล็อกสภาเพราะไม่ใช้ `decreeEase`
- **แนวทางแก้ไข (Fix Recommendation):**
  1. ใน `runLegislationAndPolicyCycleV230` (บรรทัด 20591–20598) ถ่วงน้ำหนักการเลือก `polState` ตาม `REGIME_POWER_RULES_V230[s.regimeCategory].decreeEase` และเลือกนโยบายตามบริบทจริง (Contextual Picker): เช่น `POL_MARTIAL_CURFEW_CRACKDOWN` ออกได้เฉพาะเมื่อมีเมือง `unrest >= 45` หรือ `stability < 55`, `POL_CENTRAL_BANK_FORCED_MONETIZATION` ออกได้เฉพาะเมื่อ `treasuryB < 40` หรือ `debtToGdpPct > 90` และ `centralBank.independence < 55`
  2. ใน `enactLegislationBillV230` (บรรทัด 36507) ขยายเงื่อนไข Executive Decree Bypass ให้รองรับ `Authoritarian` และ `One_Party` ด้วยความน่าจะเป็นที่ผูกกับ `decreeEase` (เช่น `0.75 * decreeEase` พร้อมผลข้างเคียงลด `approval` และเพิ่ม `dissidentNetwork`)

---

### `R2W2-04-04` — นโยบายฝ่ายบริหาร/ต่างประเทศ (`issueExecutivePolicyV230`) และนโยบายสภาท้องถิ่น (`setRegionalAutonomyPolicyV210`) ซ้อนทับได้ไม่จำกัด ไม่มีวันหมดอายุ (Zero Expiry/Cooldown) และ `rivalPower` ยิงใส่พันธมิตรอันดับ 1 GDP (`US`/`CN`) แบบไร้บริบท

**ระดับความรุนแรง:** P1

- **ฟังก์ชันและตำแหน่งโค้ด:**
  - `issueExecutivePolicyV230` (`src/engine.js:20308-20478`, โดยเฉพาะ `rivalPower` ที่ `20321-20326`)
  - `setRegionalAutonomyPolicyV210` (`src/engine.js:13774-13798`)
- **หลักฐานจาก Node.js Probe:**
  ```text
  365-day simulation: Duplicate (state, policyId) stacked pairs = 2 (no cooldown, no expiry)
  DE leases naval base to FR -> US (status=Peace) relation dropped from 74 to 60 (delta=-14) because US is GDP #1!
  5x setRegionalAutonomyPolicyV210('CITY_TH_CNX', 'GARRISON_SECURITY') on same tick:
    troops 4500 -> 12000 (+7500), safety 90 -> 99
  ```
- **สาเหตุราก (Root Cause):**
  1. **Zero Expiry & Zero Cooldown บน Executive Policies:** `st.legislationV230.activePolicies` (บรรทัด 20434) เป็นเพียงอาเรย์เก็บประวัติ 20 รายการล่าสุด (FIFO) ไม่มีฟิลด์ `expiresTick`, ไม่มีระบบหมดอายุ, และไม่มีการตรวจคูลดาวน์หรือห้ามซ้ำ ส่งผลให้รัฐหนึ่งสามารถออก `POL_FOREIGN_NAVAL_BASE_LEASE` (เช่าฐานทัพ 99 ปี) หรือ `POL_FOREIGN_RARE_EARTH_EXCLUSIVITY` (สิทธิผูกขาดแร่หายากเพียงชาติเดียว!) ซ้ำหลายรอบรับเงิน `+$20B` / `+$18B` ได้ไม่จำกัด แม้จะมอบ "สิทธิผูกขาดเพียงชาติเดียว" ให้หลายมหาอำนาจพร้อมกัน
  2. **`rivalPower` ยิงใส่ `US`/`CN` อัตโนมัติโดยไม่ดูความสัมพันธ์ (ละเมิด Strict Neutrality & Organic Emergence):** บรรทัด 20321–20326 เรียง `superpowers` ตาม `b.gdpB - a.gdpB` แล้วเลือก `const rivalPower = superpowers.find((s) => !patronSt || s.id !== patronSt.id)` ซึ่งแปลว่าหาก `patronSt` ไม่ใช่ `US` (เช่น `DE` ทำข้อตกลงกับ `FR`) ระบบจะบังคับให้ `rivalPower` เป็น `US` เสมอ (และหาก `patronSt` เป็น `US` ก็จะเป็น `CN` เสมอ) โดยไม่สนใจว่า `st`, `patronSt`, และ `rivalPower` เป็นพันธมิตรกันหรือไม่
  3. **สภาท้องถิ่นเสกทหารและค่าสถานะซ้ำไม่จำกัด:** `setRegionalAutonomyPolicyV210` (บรรทัด 13774–13798) ไม่มีคูลดาวน์และไม่ตรวจว่า `rp.regionalParliament.localPolicyFocus === focus.id` อยู่แล้วหรือไม่ ทำให้เรียกซ้ำ 5 ครั้งในวันเดียวเสกกำลังพล `+7,500` นายฟรี
- **ผลกระทบเชิงระบบ (Domino Impact):** พันธมิตรในกลุ่มเดียวกัน (เช่น `DE`–`FR`–`US`) ถูกบังคับให้แตกคอกันหรือประกาศคว่ำบาตร T2 ใส่กันเองทุกครั้งที่ออกนโยบายต่างประเทศ, สิทธิผูกขาด/สัญญาเช่า 99 ปีถูกขายซ้ำได้ไม่จำกัด, และสภาท้องถิ่นมีช่องโหว่เสกกำลังพลและเศรษฐกิจไม่จำกัด
- **แนวทางแก้ไข (Fix Recommendation):**
  1. เพิ่มฟิลด์ `expiresTick` (เช่น 180–360 tick) และคูลดาวน์ต่อ `(stateId, policyId)` ใน `issueExecutivePolicyV230` โดยเฉพาะนโยบายเชิงโครงสร้าง/สิทธิผูกขาด (`POL_FOREIGN_NAVAL_BASE_LEASE`, `POL_FOREIGN_RARE_EARTH_EXCLUSIVITY`) ต้องห้ามออกซ้ำซ้อนขณะยังมีผลอยู่
  2. แก้การเลือก `rivalPower` ให้กรองจากคู่ขัดแย้งจริงของ `patronSt` หรือ `st` (`status === 'Rival'` หรือ `relations.score < 50` และไม่ใช่ `Ally`) แทนการหยิบอันดับ 1 GDP ตายตัว
  3. เพิ่มคูลดาวน์ (เช่น 90 tick) และตรวจซ้ำ `localPolicyFocus` ใน `setRegionalAutonomyPolicyV210`

---

### `R2W2-04-05` — กลไกติดตามผลกระทบทางกฎหมาย 3 ตัวใน V2.6.0 เป็น Write-Only Dead Flags (`frozenByConsolidationV260`, `_conflictScandalBoostUntilTickV260`/`_conflictScandalMultV260`, `_regionalSpawnBoostUntilTickV260`) และ `_lawElectionBonusV260` สะสมถาวรไม่เคยเสื่อมค่า

**ระดับความรุนแรง:** P1

- **ฟังก์ชันและตำแหน่งโค้ด:**
  - `enactLegislationBillV230` V2.6.0 wrapper (`src/engine.js:36586, 36620, 36625, 36648-36649`)
  - `executeLoserRetaliationV230` V2.6.0 wrapper (`src/engine.js:36714`)
  - `computePartySupportV260` (`src/engine.js:33115`)
- **หลักฐานจาก Grep & Node.js Probe:**
  ```text
  Grep across entire 41,565 lines of src/engine.js:
    frozenByConsolidationV260         -> 1 occurrence ONLY (line 36586 — write-only!)
    _conflictScandalBoostUntilTickV260 -> 1 occurrence ONLY (line 36648 — write-only!)
    _conflictScandalMultV260          -> 1 occurrence ONLY (line 36649 — write-only!)
    _regionalSpawnBoostUntilTickV260  -> 1 occurrence ONLY (line 36714 — write-only!)

  Node.js Probe:
    frozenByConsolidationV260 after CONSOLIDATION: true
    frozenByConsolidationV260 after DEMILITARIZATION (never cleared!): true
    Non-zero _lawElectionBonusV260 parties after 365d: count=58, min=-2, max=4 (never decays after elections!)
  ```
- **สาเหตุราก (Root Cause):**
  1. `st.democracyState.frozenByConsolidationV260 = true` (บรรทัด 36586) ถูกตั้งค่าเมื่อผ่าน `LAW_SUPREME_EXECUTIVE_CONSOLIDATION` แต่ไม่มีฟังก์ชันเลือกตั้งหรือรอบการเมืองใดอ่านค่านี้เลย และไม่เคยถูกเคลียร์เป็น `false` เมื่อผ่าน `LAW_CONSTITUTIONAL_DEMILITARIZATION`
  2. `st._conflictScandalBoostUntilTickV260` และ `st._conflictScandalMultV260 = 1.6` (บรรทัด 36648–36649, P8.8 Scandal Link) ถูกเขียนเมื่อพรรครัฐบาลที่รับเงินทุนบริษัท >= 25% ผ่านกฎหมายเอื้อทุน แต่ระบบสุ่มข่าวฉาว V2.4.0 ไม่เคยอ่านตัวแปรทั้งสองนี้เลย
  3. `st._regionalSpawnBoostUntilTickV260` (บรรทัด 36714) ถูกเขียนพร้อมข้อความแจ้งว่า `"โอกาสเกิดพรรคภูมิภาค x2 นาน 180 วัน"` (บรรทัด 36711) แต่ระบบเกิดพรรคใหม่ใน V2.6.0 ไม่เคยอ่านฟิลด์นี้เลย
  4. `party._lawElectionBonusV260` (บรรทัด 36620, 36625) บวก/ลบ `±2` สะสมได้ถึง `[-10, +12]` และถูกบวกตรงเข้าไปในคะแนนเสียงเลือกตั้ง (`computePartySupportV260` บรรทัด 33115) โดย **ไม่เคยลดทอน (decay) หรือรีเซ็ตหลังการเลือกตั้ง** ทำให้กฎหมายที่ผ่านเมื่อ 10 ปีก่อนยังให้โบนัสเลือกตั้งเต็มเพดานตลอดกาล
- **ผลกระทบเชิงระบบ (Domino Impact):** กลไกเชื่อมโยง P8.3/P8.4/P8.8 ที่ออกแบบไว้ไม่ทำงานจริงในระดับเครื่องยนต์ (เป็นเพียงสตริงข้อความใน Chronicle) ขณะที่โบนัสเลือกตั้งจากกฎหมายสะสมถาวรจนบิดเบือนผลการเลือกตั้งระยะยาว
- **แนวทางแก้ไข (Fix Recommendation):**
  1. เชื่อมการอ่าน `_conflictScandalBoostUntilTickV260`/`_conflictScandalMultV260` เข้าสู่ลูปสุ่มข่าวฉาว V2.4.0, เชื่อม `_regionalSpawnBoostUntilTickV260` เข้าสู่ตัวคูณเกิดพรรคภูมิภาค V2.6.0, และเชื่อม `frozenByConsolidationV260` เข้ากับตัวจัดการเลือกตั้ง (พร้อมเคลียร์เป็น `false` เมื่อผ่าน `LAW_CONSTITUTIONAL_DEMILITARIZATION` หรือเปลี่ยนระบอบกลับเป็นประชาธิปไตย)
  2. ลดทอน `party._lawElectionBonusV260` ลงครึ่งหนึ่ง (`* 0.5` หรือ `0`) หลังจบการเลือกตั้งระดับชาติแต่ละครั้งใน `runNationalElectionV260`

---

### `R2W2-04-06` — กลไกการล็อบบี้ใน `computeBillSupportV260` นับรวมบริษัทล้มละลาย (`bankruptV270`), ตระกูลสูญพันธุ์ (`extinct`) และนายพลที่เสียชีวิตแล้ว (`!alive`) เป็นแรงกดดันโหวตจริง (+10 ถึง +20 คะแนน)

**ระดับความรุนแรง:** P1

- **ฟังก์ชันและตำแหน่งโค้ด:**
  - `computeBillSupportV260` (`src/engine.js:35419-35421`)
- **หลักฐานจาก Node.js Probe:**
  ```text
  DE Opp party (พรรคสังคมประชาธิปไตยสแกนดิเนเวีย, seats=156) on LAW_STRATEGIC_CHIPS_SUBSIDY:
    clean (no links):                     yes = 11
    with BANKRUPT comp + EXTINCT house:   yes = 83  (delta = +72 votes from dead/bankrupt lobbyists!)
  DE Opp party on LAW_DEFENSE_POWERS_CONSCRIPTION:
    clean (no links):                     yes = 11
    with DEAD general:                    yes = 12  (delta = +1 vote)
  ```
- **สาเหตุราก (Root Cause):**
  - บรรทัด 35419–35421 ตรวจการล็อบบี้เพียงความยาวของอาเรย์ ID โดยไม่ resolve ตัวเอนทิตีและไม่ตรวจสถานะความมีอยู่จริง:
    ```js
    const housePush = (p.patronHouseIds || []).length > 0 && profile.economic > 20 ? 10 : 0;
    const compPush = (p.links?.companyIds || []).length > 0 && (lawId === 'LAW_CORPORATE_DEREGULATION_SEZ' || lawId === 'LAW_STRATEGIC_CHIPS_SUBSIDY' || lawId === 'LAW_STATE_MONOPOLY_PROTECTION') ? 10 : 0;
    const genPush = (p.links?.militaryBackerIds || []).length > 0 && profile.militarySpending > 15 ? 10 : 0;
    ```
  - ไม่มีทั้งการกรอง `!h.extinct` / `h.prestige`, `!c.bankruptV270` / `c.capitalB`, หรือ `n.alive && !n.retired` และไม่หักค่าใช้จ่าย/เงินล็อบบี้จริงจากบริษัทหรือตระกูล (รวมถึงกลุ่มทุนไม่ล็อบบี้คัดค้าน (`-10`) กฎหมายที่ทำลายกำไรตนเองอย่าง `LAW_WEALTH_TAX_WELFARE` หรือ `LAW_NATIONALIZE_RARE_EARTH_ENERGY` เลย!)
- **ผลกระทบเชิงระบบ (Domino Impact):** บริษัทที่ล้มละลายไปแล้วและตระกูลที่สูญพันธุ์ไปแล้วสามารถพลิกเสียงฝ่ายค้านในสภาได้ถึง +72 ที่นั่งในรอบโหวตเดียว (ผ่านการดัน `rawSupport` ข้ามเกณฑ์ 72 ที่บรรทัด 35440) ทำให้กลไกการล็อบบี้เป็น "ล็อบบี้ผี" ที่ขาดเหตุผลเชิงเศรษฐกิจ
- **แนวทางแก้ไข (Fix Recommendation):**
  1. Resolve IDs จริงและกรองเฉพาะเอนทิตีที่ยังมีชีวิต/ดำเนินกิจการอยู่: `activeHouses = patronHouseIds.filter(id => h && !h.extinct)`, `activeComps = companyIds.filter(id => c && !c.bankruptV270 && !c.nationalizedV270)`, `activeGens = militaryBackerIds.filter(id => n && n.alive && !n.retired)`
  2. ผูกขนาดแรงล็อบบี้กับทุน/บารมีจริง (เช่น `capitalB` / `prestige`) และเพิ่มแรงล็อบบี้คัดค้านเชิงลบ (`-10`) เมื่อบริษัทเอกชนล็อบบี้ต้าน `LAW_WEALTH_TAX_WELFARE` หรือ `LAW_NATIONALIZE_RARE_EARTH_ENERGY`

---

### `R2W2-04-07` — ไม่มีระบบยกเลิกกฎหมาย (Repeal Mechanics) และไม่มีระบบยับยั้ง/โหวตลบล้าง (Executive Veto & Veto Override) ทั้งเครื่องยนต์

**ระดับความรุนแรง:** P1

- **ฟังก์ชันและตำแหน่งโค้ด:**
  - ขาดหายโดยสิ้นเชิงในระบบนิติบัญญัติ V2.3.0 (`src/engine.js:19540-20628`), V2.6.0 (`src/engine.js:35305-36875`) และ Export API (`src/engine.js:41334-41515`)
- **หลักฐานจาก Node.js Probe:**
  ```text
  Exported Engine functions matching repeal/veto/override/revoke: []
  Parties STILL UNDERGROUND/BANNED in PH after enacting LAW_CONSTITUTIONAL_DEMILITARIZATION:
    PTY_90 (UNDERGROUND, 0 seats), PTY_91 (UNDERGROUND, 0 seats)
  ```
- **สาเหตุราก (Root Cause):**
  1. **Zero Repeal Mechanics:** กฎหมายทั้ง 12 ฉบับใน `LAW_CATALOGUE_V230` เป็นแบบ "ผ่านแล้วถาวร" (one-way permanent mutation) ไม่มีทั้งฟังก์ชัน `repealLegislationLaw` ไม่มีสถานะ `repealedTick`/`active` บน `enactedLaws` และเมื่อเปลี่ยนขั้วรัฐบาล (เช่น พรรคเสรีนิยมชนะเลือกตั้งต่อจากพรรคอำนาจนิยม หรือผ่าน `LAW_CONSTITUTIONAL_DEMILITARIZATION`) กฎหมายเดิมอย่าง `LAW_SUPREME_EXECUTIVE_CONSOLIDATION` หรือ `LAW_INTERNAL_SECURITY_CYBER` ไม่สามารถถูกยกเลิกได้ และพรรคที่เคยถูกแบนจากกฎหมายรวบอำนาจก็ไม่ถูกคืนสิทธิ
  2. **Zero Executive Veto / Veto Override:** แม้เครื่องยนต์ V2.6.0 จะจำแนก 7 รัฐเป็นระบอบ `Democracy | PRESIDENTIAL` (เช่น `US`, `BR`, `KR`, `ID`, `MX`, `AR`, `PH`) และ 6 รัฐเป็น `SEMI_PRESIDENTIAL` แต่ระบบนิติบัญญัติไม่มีกลไกยับยั้งร่างกฎหมายโดยประธานาธิบดี (Presidential Veto) และไม่มีกลไกสภาโหวตลบล้างการยับยั้งด้วยเสียง 2/3 (Veto Override) เมื่อฝ่ายบริหารกับเสียงข้างมากในสภาอยู่คนละขั้ว
- **ผลกระทบเชิงระบบ (Domino Impact):** ประวัติศาสตร์นิติบัญญัติของแต่ละประเทศเดินหน้าได้ทางเดียว ไม่มีการปฏิรูปยกเลิกกฎหมายเดิมเมื่อเปลี่ยนรัฐบาล และระบบประธานาธิบดีทำงานเหมือนระบบรัฐสภาทุกประการ
- **แนวทางแก้ไข (Fix Recommendation):**
  1. เพิ่มสถานะ `status: 'ACTIVE' | 'REPEALED'` ใน `st.legislationV230.enactedLaws` และเพิ่มฟังก์ชัน `repealLegislationLawV260(world, stateId, lawId)` เพื่อให้รัฐบาลขั้วตรงข้ามสามารถเสนอร่างยกเลิกกฎหมายเดิม (พร้อมคืนสิทธิพรรคที่ถูกแบนและปลด `frozenByConsolidationV260` เมื่อยกเลิก `LAW_SUPREME_EXECUTIVE_CONSOLIDATION`)
  2. เพิ่มขั้นตอน `EXECUTIVE_VETO` ใน `enactLegislationBillV230` สำหรับ `executiveType === 'PRESIDENTIAL'` เมื่อ `HEAD_OF_STATE` อยู่คนละพรรคกับเสียงข้างมากที่โหวตผ่าน โดยให้สภาสามารถโหวต Override ได้เมื่อ `yesVotes >= Math.ceil(totalSeats * (2 / 3))`

---

### `R2W2-04-08` — คณิตศาสตร์เสียงโหวต `enactLegislationBillV230` (V2.6.0) ซ่อนคะแนนงดออกเสียง (Abstentions) และกรณี `juntaOverride` เกิดข้อมูลขัดแย้งระหว่าง Chronicle (`251:249`) กับ `bill.yesVotes` (`93:7`)

**ระดับความรุนแรง:** P2

- **ฟังก์ชันและตำแหน่งโค้ด:**
  - `computeBillSupportV260` (`src/engine.js:35444-35458`)
  - `enactLegislationBillV230` V2.3.0 (`src/engine.js:20176-20177, 20294-20299`) vs V2.6.0 wrapper (`src/engine.js:36492-36508, 36562-36568`)
- **หลักฐานจาก Node.js Probe:**
  ```text
  DE WEALTH_TAX: yes=270, no=227, abstain=3, yes+no=497 (missing 3 abstentions from 500 seats)
  MM Junta override test:
    Full Chronicle text: "...มติสภา 251 ต่อ 249 เสียง รับรอง..."
    bill.yesVotes: 93, bill.noVotes: 7, totalSeats: 500
    st.parliament.lastBillPassed: "...(93:7 เสียง)"
  ```
- **สาเหตุราก (Root Cause):**
  1. **คะแนนงดออกเสียงหายจากบันทึก:** `computeBillSupportV260` คำนวณ `abstain` (0–6% ของเสียงไม่เห็นด้วย) และหักออกจาก `no` แต่ `enactLegislationBillV230` ไม่บันทึก `bill.abstainVotes` และแสดงเฉพาะ `${yesVotes}:${noVotes}` ทำให้ผลรวมเสียงโหวตไม่ครบ 500 ที่นั่ง
  2. **Chronicle กับ `bill.yesVotes` ขัดแย้งกันเมื่อ `juntaOverride` ทำงาน:** `_origEnactBillV260` (บรรทัด 20176) บังคับ `clamp(bill.expectedYesVotes, 251, 485)` แล้วเขียนข่าวลง Chronicle เป็น `"251 ต่อ 249 เสียง"` แต่หลังจากนั้นบรรทัด 36563–36567 ใน V2.6.0 wrapper เขียนทับ `bill.yesVotes = 93`, `bill.noVotes = 7` และ `lastBillPassed = "(93:7 เสียง)"` โดยไม่อัปเดตข่าว Chronicle และไม่ระบุว่าผ่านด้วยอำนาจกฤษฎีกาคณะรัฐประหาร (`juntaOverride`)
- **ผลกระทบเชิงระบบ (Domino Impact):** ผู้สังเกตการณ์เห็นตัวเลขเสียงโหวตในหน้าต่างรัฐสภา (`93:7`) ขัดแย้งกับพาดหัวข่าวพงศาวดาร (`251:249`) และสับสนว่าเหตุใดผลรวม `yes + no` จึงไม่เท่ากับจำนวนที่นั่งทั้งหมดในสภา
- **แนวทางแก้ไข (Fix Recommendation):**
  1. บันทึก `bill.abstainVotes = voteCalc.expectedAbstainVotes` และแสดงรูปแบบ `เห็นชอบ X / คัดค้าน Y / งดออกเสียง Z` ให้ครบจำนวนที่นั่ง
  2. เมื่อ `juntaOverride === true` และ `yesVotes < reqSeats` ให้อัปเดตข้อความ Chronicle ระบุชัดเจนว่าเป็นการประกาศใช้ด้วยอำนาจกฤษฎีกาคณะรัฐประหาร (แทนการปลอมตัวเลข `251 ต่อ 249`)

---

### `R2W2-04-09` — `triggerRegimeChangeStruggleV230` (V2.6.0 Wrapper) ไม่ปรับลดที่นั่งพรรคอื่นและไม่ปลด `COALITION_PARTNER` เก่า ทำให้พรรคผู้ยึดอำนาจถูก Pro-Rata หดที่นั่งต่ำกว่ากึ่งหนึ่งทันที

**ระดับความรุนแรง:** P2

- **ฟังก์ชันและตำแหน่งโค้ด:**
  - `triggerRegimeChangeStruggleV230` V2.6.0 wrapper (`src/engine.js:36849-36872`)
  - `syncLegacyParliamentV260` (`src/engine.js:31271-31293`)
- **หลักฐานจาก Node.js Probe:**
  ```text
  PH after triggerRegimeChangeStruggleV230(w, 'PH', 'Democracy'):
    insurgent ruling seats (PTY_93) = 215/500 (43.0% — expected 280/500 = 56%!)
    PTY_90 (old regime's partner)   = status:'COALITION_PARTNER', seats:39 (never cleared!)
    total coalitionSeats            = 254/500
  ```
- **สาเหตุราก (Root Cause):**
  - บรรทัด 36854 ตั้ง `insurgentParty.seats = Math.round(totalSeats * 0.56)` (`280`) และบรรทัด 36863 ตั้ง `oldRuling.seats = Math.round(totalSeats * 0.24)` (`120`) แต่ **ไม่ปรับลดที่นั่งของพรรคที่เหลืออีก 5–6 พรรค** และ **ไม่เปลี่ยนสถานะ `COALITION_PARTNER` ของรัฐบาลเก่าเป็น `OPPOSITION`**
  - เมื่อบรรทัด 36872 เรียก `syncLegacyPoliticsV260` -> `syncLegacyParliamentV260` ผลรวมที่นั่งเกิน 500 (`280 + 120 + 250 = 650`) ระบบจึงทำ Pro-Rata Scaling หดที่นั่งของ `insurgentParty` ลงเหลือ `215/500` (43%) ทันที และทิ้ง `COALITION_PARTNER` ของขั้วอำนาจเก่าค้างอยู่ในรัฐบาลใหม่
- **ผลกระทบเชิงระบบ (Domino Impact):** พรรคที่เพิ่งชนะศึกเปลี่ยนระบอบกลับกลายเป็นรัฐบาลเสียงข้างน้อยทันทีในวันแรก และมีพรรคร่วมของรัฐบาลเก่าที่เพิ่งถูกโค่นติดค้างอยู่ในคณะรัฐมนตรี
- **แนวทางแก้ไข (Fix Recommendation):** ก่อนเรียก `syncLegacyPoliticsV260` ในบรรทัด 36872 ให้รีเซ็ตพรรคอื่นทั้งหมด (ที่ไม่ใช่ `insurgentParty` และไม่ได้ถูกแบน) เป็น `status = 'OPPOSITION'` และกระจายที่นั่งที่เหลือ (`totalSeats - insurgentParty.seats - oldRuling.seats`) ตามสัดส่วน `popularity` ของพรรคเหล่านั้นให้ผลรวมเท่ากับ `totalSeats` พอดี

---

### `R2W2-04-10` — `holdParliamentSession` (Case 3) มีช่องโหว่เสก GDP และโครงสร้างพื้นฐานฟรีเมื่อ `treasuryB <= 10` โดยไม่หักเงินคลังจริง

**ระดับความรุนแรง:** P2

- **ฟังก์ชันและตำแหน่งโค้ด:**
  - `holdParliamentSession` (`src/engine.js:4438-4451`)
- **หลักฐานจาก Node.js Probe:**
  ```text
  DE holdParliamentSession('DE', 'auto') with treasuryB=10, taxRate=0.20:
    treasuryB before=10, after=10 (paid $0!)
    gdpB      before=5650, after=5652 (+2.0B FREE!)
    capital infrastructure before=92, after=93.8 (+1.8 FREE!)
  ```
- **สาเหตุราก (Root Cause):**
  - บรรทัด 4439–4441 คำนวณ `const costB = Math.min(40, Math.round(st.treasuryB * 0.15))` แต่บรรทัดถัดมากลับ clamp `st.treasuryB = Math.max(10, +(st.treasuryB - costB).toFixed(1))` โดยไม่ได้คำนวณ `actualSpentB = prevTreasury - st.treasuryB` ก่อนนำ `costB` ไปคูณสร้าง `gdpB` และอัปเกรด `infrastructure` / `economy` ทุกเมืองในประเทศ
- **ผลกระทบเชิงระบบ (Domino Impact):** รัฐที่ถังแตก (`treasuryB <= 10`) สามารถเปิดประชุมสภาเสก GDP และยกระดับโครงสร้างพื้นฐาน/เศรษฐกิจทุกเมืองได้ฟรีโดยไม่ต้องใช้เงินคงคลังเลย
- **แนวทางแก้ไข (Fix Recommendation):** คำนวณ `const actualSpent = Math.max(0, +(st.treasuryB - Math.max(10, st.treasuryB - costB)).toFixed(1));` และหาก `actualSpent < 1` ให้ยกเลิกการผ่านงบลงทุน (หรือระบุว่างบประมาณไม่เพียงพอ) แทนการแจกโบนัสฟรี

---

### `R2W2-04-11` — การเลือกประเทศปลายทางย้ายฐานผลิตใน `executeLoserRetaliationV230` (`CORP_`) ลำเอียงเชิงลำดับคีย์ (Deterministic Key-Order Bias) ขัดหลัก Organic Emergence

**ระดับความรุนแรง:** P3

- **ฟังก์ชันและตำแหน่งโค้ด:**
  - `executeLoserRetaliationV230` (`src/engine.js:20069-20072`)
- **หลักฐานจากโค้ด:**
  ```js
  // src/engine.js:20069
  const neighbor = Object.values(world.states).find((s) => s && !s.isExiled && s.id !== st.id && s.region === st.region)
    || Object.values(world.states).find((s) => s && s.id !== st.id);
  ```
- **สาเหตุราก (Root Cause):** การใช้ `.find()` บน `Object.values(world.states)` ทำให้เมื่อกลุ่มทุนในประเทศใดก็ตามในภูมิภาคเดียวกันย้ายฐานผลิตตอบโต้กฎหมาย เงินทุนและ GDP (`+0.7 * gdpMovedB`) จะไหลไปยัง **ประเทศแรกสุดตามลำดับคีย์ของภูมิภาคนั้นเสมอ** โดยไม่ดูอัตราภาษี เสถียรภาพ ความสัมพันธ์ หรือแม้แต่การสุ่มด้วย RNG และในกรณี fallback ตัวที่สองยังไม่ได้กรอง `!s.isExiled` ด้วย
- **ผลกระทบเชิงระบบ (Domino Impact):** ประเทศที่อยู่ลำดับแรกของแต่ละภูมิภาคใน `world.states` ได้รับอานิสงส์ GDP จากทุนหนีของเพื่อนบ้านอย่างไม่เป็นธรรมชาติซ้ำๆ ตลอดทั้งเกม ขัดหลัก **Strict Neutrality** และ **Organic Emergence**
- **แนวทางแก้ไข (Fix Recommendation):** คัดเลือกประเทศปลายทางในภูมิภาคเดียวกันที่มี `!s.isExiled && s.stability >= 60` แล้วจัดอันดับหรือสุ่มถ่วงน้ำหนักตามความน่าดึงดูดทางเศรษฐกิจ (เช่น ภาษีต่ำ + เสถียรภาพสูง + ความสัมพันธ์ไม่เป็นศัตรู)

---

## สรุปภาพรวมตามเลนส์ประเมินหลัก (Strict Neutrality & Organic Emergence)

1. **ด้าน Schema & Cross-System Integrity:** ประเด็น `R2W2-04-01` (`.enacted` vs `.enactedLaws` + ชื่อกฎหมายที่ไม่มีจริง) และ `R2W2-04-05` (Write-Only Dead Flags 3 ตัว) แสดงให้เห็นว่าระบบนิติบัญญัติ V2.3.0/V2.6.0 กับระบบเศรษฐกิจ/บริษัท V2.7.0 ขาดการเชื่อมต่อกันจริงในระดับฟิลด์ข้อมูล
2. **ด้าน 100% Organic Emergence:** ประเด็น `R2W2-04-02` (พรรคร่วมโหวตทำลายประชาธิปไตยเพื่อถูกแบนตัวเอง, 7 ชาติประชาธิปไตยผ่าน Consolidation ตั้งแต่วันที่ 1), `R2W2-04-03` (ประชาธิปไตยสงบสุขสุ่มประกาศเคอร์ฟิว), `R2W2-04-06` (ล็อบบี้ยิสต์ผีจากบริษัทเจ๊ง/ตระกูลสูญพันธุ์), และ `R2W2-04-07` (ไร้ระบบ Repeal & Veto/Override) เป็นอุปสรรคสำคัญต่อความสมจริงทางการเมืองระยะยาว
3. **ด้าน 100% Strict Neutrality:** ประเด็น `R2W2-04-04` (`rivalPower` ล็อกเป้า `US`/`CN` โดยไม่ดูความเป็นพันธมิตร) และ `R2W2-04-11` (ทุนหนีไหลเข้าประเทศแรกของภูมิภาคตามลำดับคีย์) ทำให้เกิดความลำเอียงเชิงโครงสร้างต่อประเทศเฉพาะเจาะจง
