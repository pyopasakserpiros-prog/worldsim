# รายงานการตรวจสอบเชิงลึก (Audit Report) — W2-04: ระบบนิติบัญญัติ รัฐสภา ร่างกฎหมาย และนโยบายฝ่ายบริหาร
**โครงการ:** World 2026 v2.7.1 (`world2026_dev/src/engine.js`)  
**ผู้ตรวจ (Auditor):** W2-04 (Legislation, Parliament Sessions, Bills & Executive Policies)  
**วันที่ตรวจ:** 2026-12-10  
**ขอบเขตการตรวจ (Read-Only):**
1. Parliamentary Session, Bill Voting & Vote of No Confidence (`src/engine.js:4385-4454`, พร้อมผู้เรียกใช้งานที่ `4630-4642`, `9499-9512`, `11284-11295`)
2. V2.3.0 Legislation, Bills, Committee Lobbying, Floor Debate, Executive Policies & Foreign Policies (`src/engine.js:19480-20840`)
3. V2.5.0 House Prestige Wrapper บน `holdParliamentSession` (`src/engine.js:29567-29594`)
4. V2.6.0 Parliament, No-Confidence & Bill Sponsor Resolution Wrappers (`src/engine.js:33743-33850`, `35389-35462`, `35700-35741`, `36225-36920`) และ V2.7.0 Corporate Sponsor Wrapper (`src/engine.js:40528-40545`)

**เลนส์หลักในการประเมิน:** **100% Organic & Natural Emergence** และ **100% Strict Neutrality**

---

## สรุปภาพรวมผลการตรวจ (Executive Summary)

| ระดับความรุนแรง (Severity) | จำนวนที่พบ | รหัสประเด็น (IDs) |
|---|---:|---|
| **P0 (Critical)** | 4 | `W2-04-01`, `W2-04-02`, `W2-04-03`, `W2-04-04` |
| **P1 (High)** | 4 | `W2-04-05`, `W2-04-06`, `W2-04-07`, `W2-04-08` |
| **P2 (Medium)** | 5 | `W2-04-09`, `W2-04-10`, `W2-04-11`, `W2-04-12`, `W2-04-13` |
| **P3 (Low)** | 3 | `W2-04-14`, `W2-04-15`, `W2-04-16` |
| **รวมทั้งหมด** | **16** | `W2-04-01` – `W2-04-16` |

---

## รายละเอียดผลการตรวจสอบทั้งหมด (Detailed Findings)

### W2-04-01 — กฎหมายฉบับเดิมผ่านสภาซ้ำได้ไม่จำกัดรอบ ทับซ้อนโบนัสและกำลังพลเป็นอนันต์ (Infinite Law Stacking)
- **Severity:** `P0`
- **Category:** Legislation Integrity / Economy & Military Exploits
- **Location:** `src/engine.js:19847-19881` (`pickContextualLawForStateV230`), `src/engine.js:19928-19983` (`proposeLegislationBillV230`), `src/engine.js:20148-20306` (`enactLegislationBillV230`), `src/engine.js:36228-36326` (V2.6.0 `pickContextualLawForStateV230`), `src/engine.js:36455-36657` (V2.6.0 `enactLegislationBillV230`)
- **Evidence & Root Cause:**
  - ไม่มีทั้งระบบตรวจซ้ำ (`st.legislationV230.enactedLaws.some((l) => l.lawId === spec.id)`) และไม่มีคูลดาวน์ต่อกฎหมายรายฉบับในทั้ง V2.3.0 และ V2.6.0
  - `pickContextualLawForStateV230` (และตัวครอบ V2.6.0) สุ่มเลือกกฎหมายจาก `LAW_CATALOGUE_V230` ทั้ง 12 ฉบับโดยไม่กรองกฎหมายที่รัฐนั้นบังคับใช้ไปแล้ว
  - `enactLegislationBillV230` บังคับใช้ผลกระทบซ้ำแบบทวีคูณทุกครั้งที่ผ่านสภา เช่น:
    - `LAW_NATIONALIZE_RARE_EARTH_ENERGY` (บรรทัด 20238): เพิ่ม `st.treasuryB += 26` ซ้ำได้ไม่จำกัด
    - `LAW_DEFENSE_POWERS_CONSCRIPTION` (บรรทัด 20222): คูณ `cp.troops = Math.round(cp.troops * 1.10)` ทบต้นแบบเอ็กซ์โปเนนเชียลทุกค่ายทหาร
    - `LAW_CORPORATE_DEREGULATION_SEZ` / `LAW_STRATEGIC_CHIPS_SUBSIDY` / `LAW_SOVEREIGN_AI_GREEN_TRANSITION`: คูณ `st.gdpB` (+1.2%–1.5%) และบวก `researchPoints` (+35) / `educationIndex` (+1.5) ทบต้นซ้ำไม่จำกัด
- **Domino Impact:** เศรษฐกิจและกำลังพลของรัฐที่สุ่มติดกฎหมายซ้ำบ่อยๆ จะเฟ้อทะลุเพดาน (Treasury farming / Exponential troop inflation) และพงศาวดารจะประกาศใช้กฎหมายชื่อเดิมซ้ำหลายรอบในรัฐเดียวกันอย่างผิดธรรมชาติ
- **Recommended Fix:**
  1. เพิ่มโครงสร้าง `enactedLawIds` (Set/Map เก็บ `lawId -> enactedTick`) ใน `st.legislationV230`
  2. กฎหมายเชิงโครงสร้างถาวร (เช่น `LAW_NATIONALIZE_RARE_EARTH_ENERGY`, `LAW_CONSTITUTIONAL_DEMILITARIZATION`, `LAW_SUPREME_EXECUTIVE_CONSOLIDATION`) ต้องห้ามผ่านซ้ำจนกว่าจะถูกยกเลิก (repeal) หรือเปลี่ยนระบอบ ส่วนกฎหมายเชิงนโยบาย/งบประมาณให้ติดคูลดาวน์ขั้นต่ำ 360–720 tick และกรองออกจาก `pickContextualLawForStateV230`

---

### W2-04-02 — ผลของกฎหมายและนโยบายฝ่ายบริหารหลายข้อถูกระบบรอบถัดไปเขียนทับทิ้ง หรือเขียนลงฟิลด์ที่ไม่มีอยู่จริง (Overwritten Effects & Wrong Field Names)
- **Severity:** `P0`
- **Category:** Broken Simulation Causality / Wrong Schema Field Names
- **Location:**
  - `src/engine.js:20215-20217, 20240-20243` vs `src/engine.js:4033-4038, 8419-8422, 9440`
  - `src/engine.js:20224, 20355-20358` vs `src/engine.js:9707-9712, 10148-10149`
  - `src/engine.js:20391-20396` vs `src/engine.js:13562`
  - `src/engine.js:20077-20079` vs `src/engine.js:9453`
- **Evidence & Root Cause:**
  1. **ฟิลด์ผิดชื่อ (`oilGas`) และถูกเขียนทับ (`semiconductors`, `rareEarths`):**
     - บรรทัด 20242 (`LAW_NATIONALIZE_RARE_EARTH_ENERGY`) เขียน `st.strategicResources.oilGas = clamp((st.strategicResources.oilGas || 60) + 8, 0, 100)` แต่ schema จริงของ `st.strategicResources` (บรรทัด 4033) ใช้ `oil` (และ `st.resources12` ใช้ `oil`, `gas`) ไม่มีฟิลด์ `oilGas` อยู่ในระบบเลย
     - บรรทัด 20216 (`semiconductors += 8`) และบรรทัด 20241 (`rareEarths += 10`) แก้เฉพาะ `st.strategicResources` โดยไม่แก้ `st.resources12` ทำให้เมื่อ `runInternalPoliticsAndFactionsCycle` (ทุก 30 วัน, บรรทัด 9440) เรียก `ensureStateDeepProfileV170` บรรทัด 8419–8422 จะเขียนทับ `st.strategicResources.semiconductors = st.resources12.semiconductors` และ `rareEarths = st.resources12.rareEarths` คืนค่าเดิมทั้งหมด!
  2. **ความพร้อมรบถูกเขียนทับทิ้งทุก 15 วัน:**
     - บรรทัด 20224 (`LAW_DEFENSE_POWERS_CONSCRIPTION`: `personnelReadiness += 5`) และบรรทัด 20356–20357 (`POL_MILITARY_INDUSTRIAL_MOBILIZATION`: `ammunition += 8`, `equipmentReadiness += 6`) ถูก `runMilitaryReadinessAndBaseLogisticsCycle` (บรรทัด 9707–9712, รันทุก 15 วัน) คำนวณทับใหม่ทั้งหมดจาก `avgAmmo`, `warExhaustion`, และ `maintenance` โดยไม่ได้เพิ่มกระสุนจริงใน `cp.supplies.ammo`
  3. **การลดหนี้สาธารณะถูกดีดกลับทันที:**
     - บรรทัด 20393 (`POL_FOREIGN_DEBT_FOR_PORT_SWAP`) ลดเฉพาะ `st.sovereignDebt.debtToGdpPct -= 8` โดยไม่ลด `st.sovereignDebt.totalDebtB` ทำให้ในรอบ `runGlobalFinanceAndCurrencyCycleV210` (บรรทัด 13562) ค่า `debtToGdpPct` ถูกคำนวณใหม่จาก `(totalDebtB / gdpB) * 100` กลับไปเท่าเดิม รัฐเสียคะแนนนิยม -5 ฟรีโดยหนี้ไม่ลดลงจริง
  4. **พลังฝ่ายค้านถูกเขียนทับทุก 30 วัน:**
     - บรรทัด 20078 (`executeLoserRetaliationV230` กรณี `CORP_`) บวก `st.politicalPressures.oppositionStrength += 7` แต่บรรทัด 9453 ใน `runInternalPoliticsAndFactionsCycle` คำนวณทับค่า `pp.oppositionStrength` ใหม่จาก `100 - pp.governmentPopularity` ทุก 30 วัน
- **Domino Impact:** พงศาวดารและ UI แจ้งผู้สังเกตการณ์ว่าหนี้สาธารณะลด -8% หรือคลังกระสุน/แร่หายากเพิ่มขึ้น แต่ค่าจริงในเครื่องยนต์ถูกเขียนทับกลับเป็นศูนย์ภายใน 1–30 วัน ทำให้ห่วงโซ่โดมิโนขาดตอน
- **Recommended Fix:**
  - แก้ `LAW_STRATEGIC_CHIPS_SUBSIDY` และ `LAW_NATIONALIZE_RARE_EARTH_ENERGY` ให้อัปเดต `st.resources12.semiconductors`, `st.resources12.rareEarths`, `st.resources12.oil`, `st.resources12.gas` (แล้วซิงก์สู่ `st.strategicResources` และลบฟิลด์ขยะ `oilGas`)
  - แก้ `POL_MILITARY_INDUSTRIAL_MOBILIZATION` ให้เติม `cp.supplies.ammo` และ `cp.supplies.parts` ในค่ายทหารจริง หรือใช้ modifier ชั่วคราวที่ `runMilitaryReadinessAndBaseLogisticsCycle` นำไปคำนวณ
  - แก้ `POL_FOREIGN_DEBT_FOR_PORT_SWAP` ให้ลด `st.sovereignDebt.totalDebtB` ตามสัดส่วน (`totalDebtB -= st.gdpB * 0.08`) แล้วค่อยคำนวณ `debtToGdpPct` ใหม่

---

### W2-04-03 — V2.7.0 Wrapper `resolveBehindTheScenesSponsorV230` (Q3.5b) เป็น Dead Code พังซ้อน 3 ชั้น ไม่เคยทำงานจริง
- **Severity:** `P0`
- **Category:** Dead Code / Broken Wrapper Signature
- **Location:** `src/engine.js:40528-40545` vs `src/engine.js:19914, 19935, 36331, 36374`
- **Evidence & Root Cause:**
  1. **เช็ก `sponsorType` ผิดสตริง:** บรรทัด 40533 ตรวจ `if (res && res.sponsorType === 'CORPORATE_LOBBY' && ...)` แต่ทั้ง V2.3.0 (บรรทัด 19914) และ V2.6.0 (บรรทัด 36374) คืนค่า `sponsorType: 'CORPORATE_OLIGARCH_LOBBY'` (จากการค้นทั้งไฟล์ คำว่า `CORPORATE_LOBBY` ปรากฏเพียงจุดเดียวคือบรรทัด 40533) ทำให้เงื่อนไขเป็น `false` เสมอ 100%
  2. **พารามิเตอร์ตัวที่ 2 ผิดชนิด (Object vs String):** บรรทัด 40531 รับ `(world, stateId, lawDef, rngInstance)` และเทียบ `c.stateId === stateId` (บรรทัด 40534) แต่ผู้เรียก `proposeLegislationBillV230` (บรรทัด 19935) ส่ง `st` (State Object) เข้ามาเป็นอาร์กิวเมนต์ตัวที่ 2 (`resolveBehindTheScenesSponsorV230(world, st, spec, rng)`) ทำให้ `c.stateId === st` เป็น `false` เสมอ
  3. **เขียนผลลัพธ์ลงฟิลด์ที่ผู้เรียกไม่ได้อ่าน:** บรรทัด 40538–40540 เขียนลง `res.companyId`, `res.founderId`, `res.sponsorNameTh` แต่ `proposeLegislationBillV230` (บรรทัด 19953–19956) อ่านเฉพาะ `sponsorInfo.sponsorNpcId` และ `sponsorInfo.sponsorLabel`
- **Domino Impact:** ฟีเจอร์เชื่อมโยงผู้ก่อตั้งบริษัท (Q3.5b) เข้าสู่การล็อบบี้ร่างกฎหมายใน v2.7.0 ไม่เคยทำงานจริงเลยแม้แต่ครั้งเดียว
- **Recommended Fix:** แปลงพารามิเตอร์ตัวที่ 2 ด้วย `const sid = typeof stateOrId === 'string' ? stateOrId : stateOrId?.id;`, เช็ก `res.sponsorType === 'CORPORATE_OLIGARCH_LOBBY'`, และอัปเดตทั้ง `res.sponsorCompanyId`, `res.sponsorNpcId`, และ `res.sponsorLabel` ให้ตรงกับสัญญาข้อมูลของ `proposeLegislationBillV230`

---

### W2-04-04 — ละเมิดหลัก Strict Neutrality และ Organic Emergence ด้วยการ Hardcode `'TH'` และมหาอำนาจวันแรก + Fallback `'US'`/`'CN'`
- **Severity:** `P0`
- **Category:** Strict Neutrality & Organic Emergence Violation
- **Location:** `src/engine.js:20656-20668` (`ensureWorldSystemsV230`), `src/engine.js:20205` (`LAW_STATE_MONOPOLY_PROTECTION`), `src/engine.js:20544` (`runLegislationAndPolicyCycleV230`), `src/engine.js:35507` (`runPartyMonthlyCycleV260`)
- **Evidence & Root Cause:**
  1. **Hardcode `'TH'` และสคริปต์บังคับ Day-1:** บรรทัด 20659 กำหนด `const sampleStates = ['US', 'CN', 'TH', 'RU', 'DE', 'JP', 'IN', 'BR']` แล้วบังคับเสนอร่างกฎหมายให้ 4 รัฐแรก (`US`, `CN`, `TH`, `RU` — ทำให้ `'TH'` ได้รับ `LAW_STATE_MONOPOLY_PROTECTION` ตายตัวตั้งแต่วันที่ 1 ของทุกเซฟ!) และบังคับออกนโยบายให้ `DE`, `JP` ซึ่งขัดทั้งหลัก **Strict Neutrality** (ชู `'TH'` พิเศษกว่า 52 ประเทศอื่น) และ **Organic Emergence** (ยัดเยียดเหตุการณ์สคริปต์วันแรกโดยไม่มีบริบท)
  2. **Hardcode คู่ขัดแย้งการค้าเป็น `'US'`/`'CN'`:** บรรทัด 20205 ใน `LAW_STATE_MONOPOLY_PROTECTION` ใช้ fallback `(st.id === 'US' ? 'CN' : 'US')` หากรัฐไม่มี `tradePartners`/`rivalries` ส่งผลให้รัฐเล็กๆ ทั่วโลกเปิดสงครามการค้ากับสหรัฐฯ หรือจีนแบบไร้เหตุผล
  3. **การปิดระบบนิติบัญญัติทั้งโลกด้วย `aiSandbox === false`:** บรรทัด 20544 สั่ง `if (world.aiSandbox === false) return;` ซึ่งหยุดระบบออกกฎหมายของทั้ง 60 ประเทศพร้อมกัน (ไม่ใช่แค่รัฐเดียว) ขณะที่บรรทัด 35507 ยังมีข้อยกเว้น `s.id === world.playerStateId`
- **Domino Impact:** ประเทศไทยได้รับสิทธิพิเศษและกิจกรรมทางการเมืองตั้งแต่วันแรกเหนือรัฐอื่นโดยไม่เป็นธรรมชาติ และสหรัฐฯ/จีนถูกดึงเข้าสู่สงครามการค้าจากการ hardcode
- **Recommended Fix:** ลบ array `['US', 'CN', 'TH', 'RU', 'DE', 'JP', 'IN', 'BR']` ออกจาก `ensureWorldSystemsV230` (ปล่อยให้ทุกรัฐเสนอร่างกฎหมายตามเงื่อนไขจริงจากรอบจำลอง หรือถ้าต้องการ seed วันแรกให้คัดเลือกแบบเป็นกลางจากบริบท/RNG ของทุกรัฐเท่าเทียมกัน), เปลี่ยน fallback บรรทัด 20205 เป็นการหาคู่ค้า/เพื่อนบ้านที่มีความสัมพันธ์ต่ำสุดในภูมิภาคเดียวกัน และลบการยกเว้น `playerStateId` / การแช่แข็งโลกทั้งใบเมื่อ `aiSandbox === false`

---

### W2-04-05 — Vote of No Confidence ยิงได้ในระบอบ Presidential, Authoritarian, One-Party และ Military Junta และรัฐที่ถูกเนรเทศ (`isExiled`) ยังเปิดประชุมสภาได้
- **Severity:** `P1`
- **Category:** Regime Constitutional Logic / Exiled State Leakage
- **Location:** `src/engine.js:4388-4452` (`holdParliamentSession`), `src/engine.js:4630-4642` (`stepDay` V1.2.0), `src/engine.js:33743-33850` (`runNoConfidenceV260`), `src/engine.js:35628-35630`, `src/engine.js:35701-35740`, `src/engine.js:11284-11295`
- **Evidence & Root Cause:**
  1. `stepDay` V1.2.0 (บรรทัด 4631–4640) วนลูป `Object.values(world.states)` โดย **ไม่กรอง `st.isExiled`** และ **ไม่กรองระบอบเผด็จการ/ทหาร/พรรคเดียว/ประธานาธิบดี** เมื่อ `approval < 58 || taxRate >= 0.28` จะเรียก `holdParliamentSession(world, st.id)` ทันที
  2. ภายใน `holdParliamentSession` (บรรทัด 4404) หาก `approval < 56 || stability < 56` จะเปิดอภิปรายไม่ไว้วางใจปลดผู้นำได้แม้เป็น **Military_Junta**, **Authoritarian**, **One_Party** หรือ **PRESIDENTIAL** และเมื่อ V2.6.0 wrapper (บรรทัด 35736) ส่งต่อให้ `runNoConfidenceV260` ฟังก์ชัน `runNoConfidenceV260` (บรรทัด 33743–33850) **ไม่มีการตรวจ `isAuthRegimeV260(st)` และไม่มีการตรวจ `st.partySystemV260.executiveType`** เลย!
  3. ทั้ง `runPartyMonthlyCycleV260` (บรรทัด 35628) และ `evaluatePoliticalCrisesV200` (บรรทัด 11284, 11290) ตรวจแค่ `!isAuthRegimeV260(st)` แต่ไม่กัน `executiveType === 'PRESIDENTIAL'` ทำให้สาธารณรัฐระบบประธานาธิบดี (เช่น US, KR, ID, TR, EG, BR) ถูกสภาลงมติไม่ไว้วางใจ ยุบสภา และปลดประธานาธิบดีกลางเทอมเหมือนระบบรัฐสภา!
  4. `holdParliamentSession` (บรรทัด 4389) ไม่ตรวจ `if (st.isExiled) return ...` ทำให้รัฐที่ล่มสลาย/พลัดถิ่นไปแล้วสามารถประชุมสภาลดภาษีและใช้เงินคลังลงทุนโครงสร้างพื้นฐานได้ทุก 45 วัน
- **Domino Impact:** ระบอบทหาร/พรรคเดียว/ประธานาธิบดีเกิดมติไม่ไว้วางใจและเลือกตั้งยุบสภาที่ขัดหลักรัฐศาสตร์อย่างรุนแรง และรัฐที่ถูกผนวก/พลัดถิ่นยังมีกิจกรรมรัฐสภาผีปรากฏในพงศาวดาร
- **Recommended Fix:**
  - เพิ่ม `if (!st || st.isExiled) return { ok: false, reason: 'รัฐไม่สามารถเปิดประชุมสภาได้' };` ที่ต้น `holdParliamentSession` และกรอง `!st.isExiled` ใน `stepDay` V1.2.0
  - เพิ่ม guard ใน `runNoConfidenceV260` และ `holdParliamentSession`: อนุญาต Vote of No Confidence เฉพาะรัฐที่ไม่ใช่ `isAuthRegimeV260(st)` และมี `executiveType` เป็น `'PARLIAMENTARY'`, `'MONARCH_WITH_PARLIAMENT'`, หรือ `'SEMI_PRESIDENTIAL'` (เฉพาะเปลี่ยน PM ไม่ใช่ปลดประธานาธิบดี) เท่านั้น ส่วนระบบ `'PRESIDENTIAL'` ให้ใช้กลไก Impeachment หรือ Gridlock แทน

---

### W2-04-06 — การระบุผู้สนับสนุนร่างกฎหมาย (`resolveBehindTheScenesSponsorV230`) และผู้ตอบโต้ (`executeLoserRetaliationV230`) อ้างอิง NPC ที่ตาย/เกษียณ, บริษัทล้มละลาย, รัฐพลัดถิ่น และให้พันธมิตรโจมตีกันเอง
- **Severity:** `P1`
- **Category:** Entity Integrity / Stale References / Alliance Logic
- **Location:** `src/engine.js:19883-19926` (V2.3.0), `src/engine.js:20067, 20093-20096` (`executeLoserRetaliationV230`), `src/engine.js:36329-36407` (V2.6.0 `resolveBehindTheScenesSponsorV230`), `src/engine.js:36750-36751` (V2.6.0 `executeLoserRetaliationV230`)
- **Evidence & Root Cause:**
  1. **ชี้ไปยัง NPC ที่ตายแล้ว/เกษียณแล้ว:**
     - บรรทัด 36338: `const ldr = proposer.leaderId ? world.npcs[proposer.leaderId] : null;` ไม่ตรวจ `ldr.alive && !ldr.retired`
     - บรรทัด 36376: `sponsorNpcId: donorComp.ceoId || ...` ไม่ตรวจว่า `world.npcs[donorComp.ceoId]?.alive`
     - บรรทัด 36391: `sponsorNpcId: house.headOfHouseId || ...` ไม่ตรวจว่า `world.npcs[house.headOfHouseId]?.alive`
  2. **ชี้ไปยังบริษัทล้มละลายหรือบริษัทต่างชาติ:**
     - บรรทัด 36369–36370 (`linkedComps`, `stComps`) ไม่กรอง `!c.bankruptV270` ทำให้บริษัทที่ล้มละลายไปแล้วมาเป็นกลุ่มทุนผู้สนับสนุนร่างกฎหมาย
     - บรรทัด 19911 (V2.3.0) และบรรทัด 20067 (`executeLoserRetaliationV230`) ใช้ fallback `|| (world.companies || [])[0]` ซึ่งหากรัฐไม่มีบริษัทในประเทศ จะหยิบบริษัทแรกในโลก (ของประเทศอื่น) มาเป็นผู้ล็อบบี้/ย้ายฐานผลิตแทน
  3. **ชี้ไปยังรัฐต่างชาติที่ถูกเนรเทศ (`isExiled`):**
     - บรรทัด 36344 ตรวจแค่ `if (fSponsorId && world.states[fSponsorId])` โดยไม่ตรวจ `!world.states[fSponsorId].isExiled` และไม่ตรวจ `fSponsorId !== st.id`
  4. **เลือกพันธมิตรใกล้ชิดมาเป็นมหาอำนาจตอบโต้:**
     - บรรทัด 20093–20096 และบรรทัด 36750–36751 เลือก `powers[0]` (รัฐที่มี GDP สูงสุดในโลกโดยตรง) โดยไม่เช็กความสัมพันธ์ (`relations`) หรือความเป็นพันธมิตร (`Ally`) ทำให้พันธมิตรทางทหารที่ความสัมพันธ์ 90+ ประกาศคว่ำบาตรระดับ 2 โจมตีค่าเงิน และส่งเงิน $4.5B ให้กลุ่มกบฏโค่นล้มรัฐบาลพันธมิตรของตัวเอง
- **Domino Impact:** พงศาวดารและหน้าต่างกฎหมายแสดงชื่อคนตาย บริษัทเจ๊ง หรือรัฐที่ล่มสลายไปแล้วเป็นผู้ล็อบบี้กฎหมาย และพันธมิตรหลักหักหลังคว่ำบาตรกันเองอย่างไร้เหตุผล
- **Recommended Fix:** กรอง `n && n.alive && !n.retired` ทุกจุดที่อ้างถึง NPC, กรอง `!c.bankruptV270` และลบ fallback `(world.companies)[0]` ข้ามประเทศ, กรอง `!fSt.isExiled && fSt.id !== st.id`, และใน `executeLoserRetaliationV230` (`FOREIGN_POWER`) ให้คัดเลือกมหาอำนาจจากรัฐที่เป็นคู่แข่งหรือมีความสัมพันธ์ต่ำ (`score < 60` และ `status !== 'Ally'`)

---

### W2-04-07 — ร่างกฎหมายของรัฐที่ถูกเนรเทศค้างถาวรใน `activeBills`, API นิติบัญญัติไม่กันรัฐ `isExiled`, และขั้น `COMMITTEE_LOBBYING` ไม่เคยเกิดขึ้นจริง
- **Severity:** `P1`
- **Category:** State Machine / Stuck Bills / Exiled State Guard
- **Location:** `src/engine.js:19928-19931, 19957`, `src/engine.js:20148-20151`, `src/engine.js:20308-20311`, `src/engine.js:20480-20483`, `src/engine.js:20550-20580`
- **Evidence & Root Cause:**
  1. **ร่างกฎหมายค้างถาวรเมื่อรัฐถูกเนรเทศ:** ใน `runLegislationAndPolicyCycleV230` บรรทัด 20554 เขียน `if (!st || st.isExiled) continue;` โดยไม่ลบ `b` ออกจาก `world.legislationV230.activeBills` และไม่ล้าง `st.legislationV230.activeBill` ทำให้ร่างกฎหมายของรัฐที่ถูกยึดครองค้างอยู่ในระบบตลอดกาล กินโควตา 60 ช่องของโลก
  2. **ฟังก์ชันหลักไม่ตรวจ `st.isExiled`:** ทั้ง `proposeLegislationBillV230` (19930), `enactLegislationBillV230` (20150), `issueExecutivePolicyV230` (20310), และ `triggerRegimeChangeStruggleV230` (20482) ตรวจเพียง `if (!st)` ทำให้หากถูกเรียกตรงจะออกกฎหมาย/นโยบายในรัฐที่ล่มสลายแล้วได้
  3. **ขั้น `COMMITTEE_LOBBYING` เป็น Dead Stage:** บรรทัด 19957 ระบุวงจร `DRAFTING -> COMMITTEE_LOBBYING -> FLOOR_DEBATE -> PASSED / BLOCKED` แต่บรรทัด 20555–20558 เพิ่ม `progressPct += 38` (`25 -> 63 -> 100`) และข้ามจาก `DRAFTING` ไป `FLOOR_DEBATE` ทันที ไม่มีการตั้งค่า `b.stage = 'COMMITTEE_LOBBYING'` ที่ใดเลยในโค้ด
- **Domino Impact:** โควตา `activeBills` ถูกกินสะสมด้วยร่างกฎหมายซอมบี้ และขั้นตอนกรรมาธิการล็อบบี้ที่ออกแบบไว้หายไปจากวงจรชีวิตของร่างกฎหมาย
- **Recommended Fix:** เมื่อพบ `!st || st.isExiled` ในลูป `activeBills` ให้ mark `b.stage = 'ABORTED'`, ลบออกจาก `world.legislationV230.activeBills`, และตั้ง `st.legislationV230.activeBill = null`; เพิ่ม `if (!st || st.isExiled) return { ok: false, ... };` ในทุกฟังก์ชัน V2.3.0; และปรับก้าวหน้าเป็น `progressPct += 25` เพื่อให้ผ่าน `DRAFTING (25) -> COMMITTEE_LOBBYING (50) -> FLOOR_DEBATE (75) -> VOTE (100)` อย่างสมบูรณ์

---

### W2-04-08 — V2.6.0 `holdParliamentSession` Wrapper ย้อนคืนการปลดผู้นำไม่สะอาด (ทิ้ง `HEAD_OF_STATE` ผี + โบนัสฟรี) และ `runNoConfidenceV260` ไม่เปลี่ยนตัวนายกฯ จริง
- **Severity:** `P1`
- **Category:** Leadership Transition / State Corruption
- **Location:** `src/engine.js:35709-35739` (V2.6.0 `holdParliamentSession`), `src/engine.js:33811-33824` (`runNoConfidenceV260`), `src/engine.js:33319-33375` (`formGovernmentV260`)
- **Evidence & Root Cause:**
  1. **การ Rollback ไม่สมบูรณ์ใน V2.6.0 `holdParliamentSession` (`mode === 'auto'`):** บรรทัด 35730 เรียก `_origHoldParliamentSessionV260` ซึ่งในกรณี No Confidence จะรัน `retireNPC(world, head)`, `promoteNPC(world, newPM, 'HEAD_OF_STATE')`, บวก `st.approval += 14`, `st.stability += 10`, และเขียน `parl.lastBillPassed` จากนั้นบรรทัด 35733–35736 ย้อนคืนเพียง `preHeadNpc.retired = false` และ `st.positions.HEAD_OF_STATE = preHeadId` แต่:
     - ไม่คืนค่า `preHeadNpc.positionId` (ยังคงเป็นค่าหลังเกษียณ)
     - ไม่ถอด `newPM.positionId` (ทำให้ `newPM` ยังมี `positionId === 'HEAD_OF_STATE'` ซ้ำซ้อนเป็นผู้นำผี!)
     - ไม่ย้อนคืน `st.approval += 14` / `st.stability += 10` และ `parl.lastBillPassed`
     - คืนค่า `res` เก่าที่บรรยายว่า `newPM` ได้เป็นผู้นำใหม่ทั้งที่เพิ่งถูกย้อนคืนไปแล้ว
  2. **`runNoConfidenceV260` ตั้งพรรคเดิมกลับมาเป็นรัฐบาลเอง:** บรรทัด 33811–33817 เมื่อรัฐบาลล่ม (`roll < 0.60`) โค้ดกรองออกเฉพาะ `defectParty` แต่ **ไม่กรอง `rulingParty` ที่เพิ่งถูกโหวตไม่ไว้วางใจ** แล้วเรียงตามจำนวนที่นั่ง (`b.seats - a.seats`) ทำให้ `rulingParty` ซึ่งยังมีที่นั่งมากสุดได้รับแต่งตั้งกลับมาเป็นแกนนำและนายกฯ คนเดิมแทบทุกครั้ง
  3. **`formGovernmentV260` ไม่ล้างตำแหน่ง `PRIME_MINISTER` / `HEAD_OF_STATE` ของคนเก่า** ในระบอบ `Constitutional_Monarchy`, `PRESIDENTIAL`, และ `SEMI_PRESIDENTIAL` (บรรทัด 33319–33361 มีการล้าง `oldHead.positionId` เฉพาะในบล็อก `else` บรรทัด 33365 เท่านั้น)
- **Domino Impact:** เกิด NPC สองคนถือ `positionId === 'HEAD_OF_STATE'` หรือ `'PRIME_MINISTER'` พร้อมกันในรัฐเดียว, รัฐได้บัฟเสถียรภาพ/คะแนนนิยมฟรี +14/+10 ทุกครั้งที่เข้าเงื่อนไข, และญัตติไม่ไว้วางใจไม่สามารถเปลี่ยนตัวนายกฯ ได้จริง
- **Recommended Fix:** ใน V2.6.0 `holdParliamentSession` สำหรับ `mode === 'auto'` ให้ตรวจเงื่อนไข No Confidence ด้วยระบบ V2.6.0 ก่อน หรือส่ง flag เพื่อไม่ให้โค้ด legacy รันบล็อก No Confidence (บรรทัด 4404) แทนการปล่อยให้รันแล้วค่อยมา rollback ทีหลัง; ใน `runNoConfidenceV260` ให้จัดตั้งรัฐบาลทางเลือกโดยสลับแกนนำจากพรรคอื่นก่อนหากมีเสียงรวมเกินกึ่งหนึ่ง; และใน `formGovernmentV260` ให้ปลด `positionId` ของผู้ดำรงตำแหน่ง `PRIME_MINISTER`/`HEAD_OF_STATE` คนเดิมให้ครบทุกระบบการปกครอง

---

### W2-04-09 — ระบบโหวตกฎหมายซ้อนทับ 2 ชั้น (`runLegislationAndPolicyCycleV230` สุ่มตกแบบเก่าก่อน แล้ว V2.6.0 โหวตตกซ้ำอีกรอบ)
- **Severity:** `P2`
- **Category:** Wrapper Architecture / Double-Gating
- **Location:** `src/engine.js:20558-20579` vs `src/engine.js:36492-36550`
- **Evidence & Root Cause:**
  - เมื่อ `b.progressPct >= 100` ใน `runLegislationAndPolicyCycleV230` (บรรทัด 20560–20561) โค้ดยังคงโยนเหรียญแบบเก่า `if (rng.chance(passProb))` ก่อนจะเรียก `enactLegislationBillV230`
  - หากร่างกฎหมายแพ้การโยนเหรียญชั้นแรก (บรรทัด 20563–20578) จะถูกปัดตกทันทีด้วยเส้นทาง V2.3.0 ซึ่ง **ข้าม** การบันทึก `world.legislationV230.blockedBillsV260`, ข้าม `ruling.record.billsBlockedIds`, ข้ามการลดคะแนนนิยมพรรค `-2` และเสถียรภาพรัฐบาลผสม `-4`, และข้ามการตรวจล่มสลายของรัฐบาลเสียงข้างน้อย
  - แต่หากผ่านชั้นแรกเข้าไปใน `enactLegislationBillV230` (V2.6.0 บรรทัด 36508) จะถูกตรวจโหวตจริงจากที่นั่งพรรค (`yesVotes >= reqSeats`) อีกรอบหนึ่ง
- **Domino Impact:** ร่างกฎหมายต้องผ่านด่านสุ่ม 2 ชั้นซ้อน (ลดอัตราผ่านสภาเกินจริง) และร่างที่ถูกตีตกในด่านแรกหลุดออกจากการติดตามของระบบพรรคการเมือง V2.6.0 ทั้งหมด
- **Recommended Fix:** ให้ `runLegislationAndPolicyCycleV230` เรียก `enactLegislationBillV230(world, st.id, b, rng)` โดยตรงเมื่อ `progressPct >= 100` เพื่อใช้ผลโหวตจริงตามที่นั่งพรรคใน V2.6.0 เป็น Single Source of Truth เพียงชั้นเดียว

---

### W2-04-10 — V2.5.0 Wrapper โบนัสตระกูลผู้ทรงอิทธิพลในรัฐสภา (`prestige >= 70`) ถูก V2.6.0 ข้ามหรือเขียนทับทิ้ง 100%
- **Severity:** `P2`
- **Category:** Wrapper Ordering Conflict / No-Op Feature
- **Location:** `src/engine.js:29567-29593` (V2.5.0) vs `src/engine.js:35715-35739` (V2.6.0), `src/engine.js:31314-31315`
- **Evidence & Root Cause:**
  - V2.5.0 ครอบ `holdParliamentSession` เพื่อเพิ่ม `targetFac.publicSupport += 2`, `targetFac.satisfaction += 2` และ `st.parliament.coalitionSeats += 10` เมื่อรัฐมีตระกูลที่ `prestige >= 70`
  - แต่ V2.6.0 ครอบทับด้านนอกอีกชั้น:
    - ในโหมด `'election'` และ `'no_confidence'` V2.6.0 return ออกทันที (บรรทัด 35719, 35726) โดยไม่เรียก `_origHoldParliamentSessionV260` ทำให้โค้ด V2.5.0 ไม่ถูกรันเลย
    - ในโหมด `'auto'` โค้ด V2.5.0 รันบวก `coalitionSeats += 10` และ `satisfaction += 2` แต่บรรทัดถัดมาทันที (บรรทัด 35738) V2.6.0 เรียก `syncLegacyPoliticsV260(world, stateId)` ซึ่งเขียนทับ `st.parliament.coalitionSeats` และ `st.factions` กลับไปตามข้อมูลพรรคทั้งหมด
  - นอกจากนี้บรรทัด 29578 เลือก `highHouses[0]` ตามลำดับคีย์แทนการเรียงตาม `prestige` สูงสุด
- **Domino Impact:** กลไก Addendum Link 8 ของระบบตระกูล (V2.5.0) ไม่มีผลต่อการจำลองเลย
- **Recommended Fix:** ย้ายโบนัสตระกูล `prestige >= 70` ไปเพิ่ม `party.popularity += 2` ของพรรคที่ตระกูลอุปถัมภ์ (`patronHouseIds` / `standingMember.partyId`) ก่อนเรียก `syncLegacyPoliticsV260` และเรียง `highHouses` ตาม `b.prestige - a.prestige`

---

### W2-04-11 — `LAW_SUPREME_EXECUTIVE_CONSOLIDATION` สวมรอยเป็น `LAW_INTERNAL_SECURITY_CYBER` ทำให้ผลกระทบกลับด้าน (ลดขบวนการใต้ดินแทนที่จะเพิ่ม)
- **Severity:** `P2`
- **Category:** Hacky Workaround / Inverted Effect
- **Location:** `src/engine.js:36555-36595` vs `src/engine.js:19683, 20228-20236, 20269-20279`
- **Evidence & Root Cause:**
  - เพื่อหลีกเลี่ยงไม่ให้โค้ด V2.3.0 บรรทัด 20275 เขียน `st.parliament.coalitionSeats += 45` ตรงๆ บรรทัด 36556–36558 แอบเปลี่ยน `bill.lawId = 'LAW_INTERNAL_SECURITY_CYBER'` ชั่วคราวก่อนเรียก `_origEnactBillV260`
  - ผลข้างเคียงคือ `LAW_SUPREME_EXECUTIVE_CONSOLIDATION` ดันไปรันบล็อก `LAW_INTERNAL_SECURITY_CYBER` (`mediaControl +12`, `intelSuppression +10`, `dissidentNetwork -6`, `stability +4`, `approval -4`) และ **ไม่ได้บวก `st.underground.dissidentNetwork += 10`** ตามบรรทัด 20278 และ `effectsDesc` (บรรทัด 19683)
- **Domino Impact:** การรวบอำนาจบริหารฉุกเฉินกลับช่วยลดเครือข่ายใต้ดิน (-6) และเพิ่มเสถียรภาพ (+4) แทนที่จะกระตุ้นการต่อต้านใต้ดิน (+10)
- **Recommended Fix:** เพิ่ม option `skipDirectParliamentSeatWrite: true` ใน `enactLegislationBillV230` (V2.3.0) หรือเพิ่ม `st.underground.dissidentNetwork += 10` ในบล็อก V2.6.0 แทนการสวมรอย `lawId` เป็นกฎหมายอื่น

---

### W2-04-12 — นโยบายฝ่ายบริหารและนโยบายต่างประเทศ 5 รายการไม่ได้สร้างผลกระทบจริงครบตาม `effectsDesc` และอัปเดตความสัมพันธ์ทางเดียว
- **Severity:** `P2`
- **Category:** Missing Effects / Asymmetric Relations
- **Location:** `src/engine.js:19721-19809` vs `src/engine.js:20329-20411` (`issueExecutivePolicyV230`)
- **Evidence & Root Cause:**
  - `POL_BUREAUCRATIC_PURGE_ANTI_GRAFT` (20348–20352): ระบุว่านายพลที่เสียประโยชน์ความภักดีลดลง แต่โค้ดไม่แตะ `loyalty` ของนายพลคนใดเลย
  - `POL_FOREIGN_DEBT_FOR_PORT_SWAP` (20391–20396): ระบุความไม่สงบในเมืองท่า +7% แต่โค้ดไม่เพิ่ม `c.unrest` ของเมืองใดเลย
  - `POL_FOREIGN_REBEL_SAFE_HAVEN` (20397–20401): ระบุเพิ่มอิทธิพลสงครามตัวแทนและลดความสัมพันธ์กับเพื่อนบ้าน -15 แต่โค้ดเลือก `rivalPower` (มหาอำนาจสุ่ม ไม่ใช่เพื่อนบ้าน), ไม่เติม `rivalPower.underground.secretFundingB` / `dissidentNetwork`, และลดเฉพาะ `st.relations[rivalPower.id]` ทางเดียว
  - `POL_FOREIGN_RESOURCE_CURRENCY_CARTEL` (20402–20408): ระบุความสัมพันธ์กับมหาอำนาจเจ้าของสกุลเงินเดิม -8 แต่โค้ดไม่ได้ลดความสัมพันธ์กับรัฐใดเลย
  - `POL_FOREIGN_RARE_EARTH_EXCLUSIVITY` (20380): บวก `st.relations[patronSt.id]` ทางเดียวโดยไม่บวก `patronSt.relations[st.id]`
- **Domino Impact:** ค่าความสัมพันธ์ทวิภาคีไม่สมมาตร (`A->B` ≠ `B->A`) และผลลัพธ์เชิงระบบที่รายงานใน Chronicle ไม่มีผลจริง
- **Recommended Fix:** เติมโค้ดผลกระทบให้ครบตรงกับ `effectsDesc` ทุกข้อ และอัปเดตความสัมพันธ์สองทางเสมอผ่าน helper เดียวกัน พร้อมเลือกเพื่อนบ้านในภูมิภาคเดียวกันสำหรับ `POL_FOREIGN_REBEL_SAFE_HAVEN`

---

### W2-04-13 — `runLegislationAndPolicyCycleV230` สุ่มเปลี่ยนระบอบการปกครองอัตโนมัติในรัฐขนาดเล็ก (`gdpB < 800`) แม้เสถียรภาพสูงมาก (Artificial Regime Flip)
- **Severity:** `P2`
- **Category:** Organic Emergence Violation / Unnatural Trigger
- **Location:** `src/engine.js:20600-20608` (`runLegislationAndPolicyCycleV230`)
- **Evidence & Root Cause:**
  - บรรทัด 20601–20602:
    ```js
    if (rng.chance(0.15)) {
      const targetSt = rng.pick(liveStates.filter((s) => (s.stability || 70) < 62 || (s.gdpB || 200) < 800));
    ```
  - การใช้เงื่อนไข `|| (s.gdpB || 200) < 800` ทำให้รัฐขนาดกลาง-เล็กทุกประเทศที่มี GDP ต่ำกว่า $800B ถูกสุ่มเปลี่ยนระบอบการปกครองทันที (เช่น ประชาธิปไตยเป็นรัฐบาลทหาร หรือสลับขั้ว) โดยไม่ต้องมีวิกฤต เสถียรภาพอาจสูง 90%+ คะแนนนิยม 85%+ และไม่มีม็อบหรือรัฐประหารนำมาก่อนเลย
- **Domino Impact:** ประเทศขนาดเล็กที่สงบสุขและมั่นคงเกิดการพลิกเปลี่ยนระบอบและแบนพรรครัฐบาลแบบฉับพลันโดยไร้สาเหตุ ทำลายความสมจริงของหลัก Organic Emergence
- **Recommended Fix:** เปลี่ยน `||` เป็นเงื่อนไขวิกฤตจริงเท่านั้น เช่น `(s.stability || 70) < 48 && ((s.approval || 70) < 48 || (s.underground?.dissidentNetwork || 0) >= 55 || (s.underground?.militaryPlotLevel || 0) >= 55)` โดยไม่ใช้ขนาด GDP อย่างเดียวเป็นเหตุเปลี่ยนระบอบ

---

### W2-04-14 — `resolveEntity` (V2.3.0) รองรับไม่ครบตามสเปก (ขาด `bill:`, `policy:`, `tradewar:`)
- **Severity:** `P3`
- **Category:** Entity Resolver Completeness
- **Location:** `src/engine.js:20762-20796`
- **Evidence & Root Cause:** คอมเมนต์บรรทัด 20762 ระบุว่าครอบเพื่อรองรับ `summit:, treaty:, tradewar:, bill:, policy:` แต่ในโค้ดจริงมีเฉพาะ `if (type === 'summit')` และ `if (type === 'treaty')` ทำให้ลิงก์ `bill:<id>` resolve ไม่ได้ และ `policy:<POL_id>` ตกไปชน handler `policy:` เก่า (บรรทัด 4919) ซึ่งเป็นนโยบายหลักนิยม ไม่ใช่ Executive Policy V2.3.0
- **Domino Impact:** การคลิกลิงก์หรือค้นหา `bill:` / `policy:` / `tradewar:` จาก Chronicle หรือ Entity Inspector ไม่สามารถเปิดรายละเอียดของวัตถุ V2.3.0 ได้
- **Recommended Fix:** เพิ่ม branch สำหรับ `type === 'bill'` (ค้นใน `activeBills`, `enactedLaws`, `blockedBillsV260`), `type === 'policy'` (ค้นใน `executivePolicies` ก่อนตกไป fallback เดิม), และ `type === 'tradewar'`

---

### W2-04-15 — ตัวอักษรภาษาเกาหลี (`통과`) หลุดในข้อความภาษาไทย และคะแนนเสียงมติไม่ไว้วางใจคำนวณผิด
- **Severity:** `P3`
- **Category:** Localization / Display Math Bug
- **Location:** `src/engine.js:4417-4419` (`holdParliamentSession`)
- **Evidence & Root Cause:**
  - บรรทัด 4419 มีคำภาษาเกาหลี `통과` ปะปนอยู่ในข้อความไทย: ``มติอภิปรายไม่ไว้วางใจ 통과 (${parl.oppositionSeats + 45}/500 เสียง)``
  - บรรทัด 4418 รีเซ็ต `parl.oppositionSeats = 215` ก่อนจะสร้างสตริงที่บรรทัด 4419 ทำให้คะแนนเสียงที่แสดงออกมาเป็น `260/500 เสียง` ตายตัวทุกครั้ง ไม่ใช่คะแนนฝ่ายค้านจริงก่อนลงมติ
- **Domino Impact:** ข้อความแสดงผลใน UI/ประวัติรัฐสภามีภาษาต่างประเทศหลุดและตัวเลขเสียงโหวตไม่ตรงความจริง
- **Recommended Fix:** เก็บ `const preOppSeats = parl.oppositionSeats;` ก่อนรีเซ็ต และเปลี่ยนข้อความเป็น `มติอภิปรายไม่ไว้วางใจผ่านมติ (${preOppSeats}/500 เสียง)`

---

### W2-04-16 — `triggerRegimeChangeStruggleV230` ตกหล่นระบอบ `Federal_Union` และ V2.6.0 Wrapper เปลี่ยนพรรครัฐบาลโดยไม่เปลี่ยนตัว `HEAD_OF_STATE`/`PRIME_MINISTER`
- **Severity:** `P3`
- **Category:** Regime Schema Consistency / Leadership Sync
- **Location:** `src/engine.js:20487` vs `src/engine.js:19497`, และ `src/engine.js:36849-36873`
- **Evidence & Root Cause:**
  - `REGIME_POWER_RULES_V230` (บรรทัด 19497) นิยาม `'Federal_Union'` ไว้เป็นหนึ่งใน 7 ระบอบ แต่ `validRegimes` ที่บรรทัด 20487 ใส่ไว้เพียง 6 ระบอบ (ขาด `'Federal_Union'`)
  - ใน V2.6.0 wrapper ของ `triggerRegimeChangeStruggleV230` (บรรทัด 36849–36873) โค้ดแต่งตั้ง `insurgentParty` เป็น `RULING` และแบน `oldRuling` แต่เรียกแค่ `syncLegacyPoliticsV260` ซึ่งอัปเดตเฉพาะ `st.positions.PARTY_LEADER` โดยไม่ได้อัปเดต `st.positions.HEAD_OF_STATE` และ `st.positions.PRIME_MINISTER` ทำให้หัวหน้าพรรคเก่าที่ถูกโค่นและถูกแบนยังคงนั่งเก้าอี้ผู้นำประเทศต่อไป
- **Domino Impact:** เกิดความขัดแย้งในข้อมูลผู้นำรัฐหลังการเปลี่ยนระบอบ (พรรคฝ่ายก่อการยึดสภาและแบนพรรคเก่าแล้ว แต่ผู้นำรัฐยังเป็นคนของพรรคที่ถูกแบน)
- **Recommended Fix:** เพิ่ม `'Federal_Union'` ใน `validRegimes` และใน V2.6.0 wrapper ของ `triggerRegimeChangeStruggleV230` ให้เรียก `promoteNPC` แต่งตั้งหัวหน้าของ `insurgentParty` ขึ้นเป็น `PRIME_MINISTER` (และ `HEAD_OF_STATE` หากไม่ใช่ `Constitutional_Monarchy`) พร้อมปลดตำแหน่งของผู้นำคนเดิม
