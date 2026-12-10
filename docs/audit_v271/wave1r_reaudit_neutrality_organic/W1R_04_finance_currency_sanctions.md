# รายงานการตรวจสอบซ้ำ Wave 1 (Wave 1 Re-Audit) — Auditor W1R-04
**ขอบเขต:** Finance, Central Banks, FX, Sovereign Debt, Trade Wars & Sanctions  
**เป้าหมาย:** World 2026 v2.7.1 (`/working_dir/c_e0709140ac013b10/world2026_dev/`) | **วันที่ตรวจสอบ:** 2026-12-10 (Read-Only Re-Audit)  
**เกณฑ์การตรวจสอบซ้ำ:** (1) 100% Strict Neutrality, (2) 100% Organic & Natural Emergence, (3) Pure Observer Autonomy *(คัดกรองเฉพาะข้อค้นพบใหม่ที่ไม่ซ้ำกับ `W1-04-01` ถึง `W1-04-08`)*

## สรุปภาพรวมความรุนแรง (New Findings)
- **P0 (Critical):** 0
- **P1 (High):** 5 (`W1R-04-01`, `W1R-04-02`, `W1R-04-03`, `W1R-04-04`, `W1R-04-05`)
- **P2 (Medium):** 2 (`W1R-04-06`, `W1R-04-07`)
- **P3 (Low):** 1 (`W1R-04-08`)

---

## รายละเอียดข้อค้นพบใหม่ที่ยืนยันแล้ว (New Verified Findings)

### `W1R-04-01` — ระบบการเงิน สงครามการค้า และพรรคการเมืองยังผูกเงื่อนไข `world.aiSandbox` และข้อยกเว้น `world.playerStateId` (`'TH'`) ขัดต่อโหมด Pure Observer 100%
**ระดับความรุนแรง:** P1
- **ตำแหน่ง & ฟังก์ชัน:** `src/engine.js:6111-6112` (`ensureTrackers`), `7825` (`stepDay` v1.6.0), `13574` (`runGlobalFinanceAndCurrencyCycleV210`), `17846` (`runSummitCycleV230`), `18748` (`runTradeWarMonthlyCycleV230`), `23236` (`runScandalWatchV240`), `35507` (`runPartyMonthlyCycleV260`), `40993` (`stepDay` v2.7.1)
- **สาเหตุ (Root Cause):**  
  แม้ v2.7.1 จะประกาศเป็น Pure Observer & Full Autonomous AI Wiring แต่ใน `stepDay` v2.7.1 (`L40993`) ตั้งค่าเพียง `world.autonomousSandbox = true` โดยไม่ได้บังคับ `world.aiSandbox = true` และ `migrateWorld` ก็ไม่ได้รีเซ็ตค่านี้ หากเซฟเก่าหรือสถานะโลกมี `world.aiSandbox === false`:
  1. `runGlobalFinanceAndCurrencyCycleV210` (`L13574`), `runTradeWarMonthlyCycleV230` (`L18748`) และ `runSummitCycleV230` (`L17846`) จะหยุดทำงานด้าน AI ทั้งหมด (ไม่ออกดอกเบี้ย ไม่ทำสงครามค่าเงิน ไม่เริ่มศึกภาษี และไม่เปิดโต๊ะเจรจาปลดคว่ำบาตร)
  2. วงจรหลักที่เชื่อมกับธนาคารกลางและการคลัง ได้แก่ `stepDay` (`L7825`), `runPartyMonthlyCycleV260` (`L35507` ซึ่งขับเคลื่อน `CentralBankStance` ของพรรครัฐบาล) และ `runScandalWatchV240` (`L23236` รวมถึงคดี `INSIDER_TRADING` จากการปรับดอกเบี้ย) ยังมีเงื่อนไข `st.id === world.playerStateId` (`'TH'`) ข้ามการจำลองของรัฐผู้เล่นไปโดยตรง
- **แนวทางแก้ไข (Fix Recommendation):**  
  ลบการตรวจสอบ `world.aiSandbox === false` และข้อยกเว้น `st.id === world.playerStateId` ออกจากวงจรการเงิน, ธนาคารกลาง, สงครามการค้า, ซัมมิต, พรรคการเมือง และคดีทุจริตทั้งหมด พร้อมบังคับ `world.aiSandbox = true` ทั้งใน `migrateWorld` และ `stepDay` เพื่อให้ทุกรัฐรวมถึง `'TH'` อยู่ภายใต้กฎ AI เดียวกัน 100%

### `W1R-04-02` — ปฏิบัติการธนาคารกลาง สงครามค่าเงิน และแพ็กเกจกู้หนี้ (Swap/Bailout) เกือบทั้งหมดไม่มี AI เรียกใช้งาน และเกิดคอขวดเลือกทำได้แค่ 1 รัฐต่อเดือน
**ระดับความรุนแรง:** P1
- **ตำแหน่ง & ฟังก์ชัน:** `src/engine.js:13574-13585` (`runGlobalFinanceAndCurrencyCycleV210`), `18620-18628` (`runTradeWarMonthlyCycleV230`), `40769-40998` (`runAutonomousFullAgencyCycleV271`)
- **สาเหตุ (Root Cause):**  
  ใน v2.7.1 หน้าต่าง `renderFinanceWindow` (`src/ui.js:8446`) ระบุว่าธนาคารกลางและรัฐต่างๆ ตัดสินใจเองโดยอัตโนมัติ และ `runAutonomousFullAgencyCycleV271` ได้เชื่อมระบบที่เคยเป็นปุ่มผู้เล่นไว้ 9 ระบบ แต่ **มองข้ามระบบ Finance, Central Bank และ Currency Warfare ทั้งหมด** ทำให้เหลือเพียงตรรกะเดิมใน `runGlobalFinanceAndCurrencyCycleV210` (`L13574-13585`) ซึ่งมีข้อจำกัดรุนแรง:
  1. ใช้โครงสร้าง `if (highInfStates.length > 0 && r.chance(0.45)) { ... } else if (world.wars.length > 0 && r.chance(0.4))` ทำให้การขึ้นดอกเบี้ยกับสงครามค่าเงินขัดขวางกันเอง และสุ่มเลือกขึ้นดอกเบี้ยได้เพียง **1 รัฐต่อเดือนทั้งโลก** (`r.pick(highInfStates)`)
  2. ปฏิบัติการ `devalue_currency`, `impose_capital_controls`, `shift_reserves_to_gold_brics` (`accumulate_gold`), `currency_swap_support` และ `debt_bailout_package` มี **0 AI Callers** ทั้งไฟล์ `engine.js` รัฐที่เข้าสู่ `inDebtCrisis` หรือเรตติ้ง `SD` จึงไม่มีวันได้รับความช่วยเหลือหรือปรับโครงสร้างหนี้จากพันธมิตร/เจ้าหนี้รายใหญ่
  3. `defend_currency` ถูกเรียกโดย AI เฉพาะใน `runTradeWarMonthlyCycleV230` (`L18626`) เมื่อรัฐตกเป็นเป้าสงครามการค้าเท่านั้น แต่ **ไม่เคยถูกเรียก** ใน `runGlobalFinanceAndCurrencyCycleV210` แม้กำลังถูก `speculative_attack` (`underSpeculativeAttackBy.length > 0`)
  4. สงครามค่าเงินใน `L13582` อนุญาตให้เฉพาะ `w.attackerId` โจมตี `w.defenderId` เท่านั้น (ฝ่ายตั้งรับไม่เคยโต้กลับ และไม่เคยใช้ `freeze_fx_reserves` นอกเงื่อนไข Trade War ระดับ 4)
- **แนวทางแก้ไข (Fix Recommendation):**  
  เพิ่มการประเมินนโยบายการเงินรายรัฐแบบอิสระใน `runAutonomousFullAgencyCycleV271` (หรือ `runGlobalFinanceAndCurrencyCycleV210`) ให้ทุกรัฐที่เข้าเงื่อนไขตัดสินใจปรับดอกเบี้ย, ป้องกันค่าเงิน/ใช้ Capital Controls เมื่อถูกโจมตีค่าเงิน, กระจายทุนสำรองทองคำ/สกุลเงินอื่น, เปิด `currency_swap_support` ช่วยพันธมิตรที่ทุนสำรองวิกฤต และเสนอ `debt_bailout_package` แก่รัฐที่ `inDebtCrisis === true` อย่างเป็นธรรมชาติ

### `W1R-04-03` — การคว่ำบาตรนิวเคลียร์ เจ้าหนี้พันธบัตร และตัวจุดชนวนศึกภาษีของ AI ยังใช้รายชื่อ Hardcode แบบไม่เป็นกลาง
**ระดับความรุนแรง:** P1
- **ตำแหน่ง & ฟังก์ชัน:** `src/engine.js:4572-4579` (`advanceNuclearProgram`), `13270` (`ensureGlobalFinanceAndCurrencyV210`), `18748-18759` (`runTradeWarMonthlyCycleV230`), `20205-20208` (`enactLegislationBillV230`)
- **สาเหตุ (Root Cause):**
  1. `advanceNuclearProgram` (`L4572-4579`) hardcode รายชื่อ 7 รัฐมหาอำนาจ `['US', 'EU', 'CN', 'RU', 'DE', 'FR', 'GB']` ให้ประกาศคว่ำบาตรระดับ 4 (`NUCLEAR`) ทันทีเมื่อรัฐอื่นทดสอบนิวเคลียร์สำเร็จ โดยละเลยมหาอำนาจเศรษฐกิจ/เทคโนโลยีอื่น (เช่น `JP`, `KR`, `AU`, `CA`, `IN`) และสั่งคว่ำบาตรแม้ความสัมพันธ์จะเป็นมิตร (`Peace` คะแนน 75+) ตราบใดที่สถานะไม่ใช่ `'Alliance'`
  2. `ensureGlobalFinanceAndCurrencyV210` (`L13270`) hardcode `majorCreditors = ['CN', 'JP', 'US', 'DE', 'SA', 'AT', 'SG', 'NO', 'AE', 'GB']` ทำให้เกือบทุกรัฐมีเจ้าหนี้เริ่มต้นเป็น 4 ประเทศแรก โดยไม่พิจารณาคู่ค้า ความสัมพันธ์ หรือสถานะสงคราม และไม่มีการอัปเดต `foreignCreditors` เมื่อรัฐกู้หนี้ใหม่หรือเปลี่ยนขั้วพันธมิตร
  3. `runTradeWarMonthlyCycleV230` (`L18748-18759`) สุ่มเปิดศึกภาษีระดับ 1 จาก array `st.rivalries` คงที่เท่านั้น ส่งผลให้กว่า 20 รัฐที่เริ่มต้นด้วย `rivalries: []` (เช่น `TH`, `MY`, `AE`, `IT`, `ES`, `MX`, `ZA`, `NG`) ไม่สามารถเปิดศึกภาษีแบบ `RIVALRY` ได้เองตามธรรมชาติแม้ความสัมพันธ์จะตกต่ำเป็น `Hostile` ขณะที่รัฐที่มี `rivalries` ยังคงสุ่มคว่ำบาตรได้แม้ความสัมพันธ์จะฟื้นตัวแล้ว
  4. `LAW_STATE_MONOPOLY_PROTECTION` (`L20205`) ใช้ fallback แบบ hardcode ไปที่ `st.id === 'US' ? 'CN' : 'US'` หากไม่พบคู่ค้าหรือคู่ปรับ
- **แนวทางแก้ไข (Fix Recommendation):**  
  เปลี่ยนตรรกะผู้คว่ำบาตรนิวเคลียร์ เจ้าหนี้พันธบัตร และเป้าหมายสงครามการค้าของ AI ให้คำนวณแบบไดนามิกจาก GDP, ทุนสำรอง FX, คะแนนความสัมพันธ์ (`relations.score < 40`), สถานะสงคราม และ `tradePartners` จริงของทุกรัฐอย่างเท่าเทียมกัน

### `W1R-04-04` — เพดานคว่ำบาตรเทียม (Artificial Clamps) และบั๊กไม่รีเซ็ตตัวนับเงินเฟ้อ/เรตติ้งเครดิต บิดเบือนโดมิโนเศรษฐกิจระยะยาว
**ระดับความรุนแรง:** P1
- **ตำแหน่ง & ฟังก์ชัน:** `src/engine.js:18569-18602`, `18731-18745` (`runTradeWarMonthlyCycleV230`), `18148-18160` (`recomputeCreditRatingV210`)
- **สาเหตุ (Root Cause):**
  1. `runTradeWarMonthlyCycleV230` บังคับเพดานความเสียหายสะสมต่อ GDP ของแต่ละมาตรการไม่เกิน `12%` (`L18570`), เพดานเงินเฟ้อสะสมจากสงครามการค้ารวมไม่เกิน `+6%` (`_tradeWarInfAddedV230 < 6`, `L18588`) และเพดาน Bond Yield รวมไม่เกิน `+3.0%` (`_tradeWarBondYieldAddedV230 < 3.0`, `L18598`) ทำให้แม้รัฐจะถูกคว่ำบาตรเบ็ดเสร็จระดับ 5 (`FULL_EMBARGO`) จากหลายมหาอำนาจพร้อมกัน ความเสียหายจะหยุดลงทันทีเมื่อชนเพดาน ป้องกันไม่ให้เกิดวิกฤตการณ์โดมิโนทางเศรษฐกิจอย่างสมจริง
  2. เมื่อมาตรการคว่ำบาตรสิ้นสุดลง โค้ด `L18731-18745` ลดเฉพาะ `_tradeWarBondYieldAddedV230` แต่ **ไม่เคยลดหรือรีเซ็ต `_tradeWarInfAddedV230`** ทำให้รัฐที่เคยถูกคว่ำบาตรจนแตะ `+6%` มีภูมิคุ้มกันเงินเฟ้อจากสงครามการค้าทั้งหมดในอนาคตอย่างถาวร
  3. หากมาตรการคว่ำบาตรถูกยกเลิกก่อนที่ `runTradeWarMonthlyCycleV230` จะบวก `_tradeWarBondYieldAddedV230` (ค่าเป็น `0` หรือ `undefined`) เงื่อนไข `L18732` (`if (!st || !st._tradeWarBondYieldAddedV230 || st._tradeWarBondYieldAddedV230 <= 0) return`) จะข้ามบรรทัด `delete st._preSanctionRatingV230` (`L18741`) ทำให้เรตติ้งเครดิตของรัฐนั้นถูกล็อกเพดานไม่ให้ปรับขึ้นได้อีกตลอดเกม
- **แนวทางแก้ไข (Fix Recommendation):**  
  แทนที่เพดานแข็ง (`12%`, `+6%`, `+3%`) ด้วยอัตราผลกระทบแบบ diminishing returns ตามระดับการพึ่งพาการค้าที่ปรับตัวจริง, ทยอยลด `_tradeWarInfAddedV230` เมื่อมาตรการสิ้นสุด, และตรวจสอบการลบ `_preSanctionRatingV230` โดยตรงจากสถานะว่าไม่มีมาตรการ `ACTIVE` เหลืออยู่

### `W1R-04-05` — กลไกเสกงบฉุกเฉินเทียมใน `advanceNuclearProgram`, ภาวะ `inDebtCrisis` ไม่ทำงานในรอบการเงินปกติ และ `POL_FOREIGN_DEBT_FOR_PORT_SWAP` ลดหนี้ปลอม
**ระดับความรุนแรง:** P1
- **ตำแหน่ง & ฟังก์ชัน:** `src/engine.js:4560-4562` (`advanceNuclearProgram`), `13544-13567` (`runGlobalFinanceAndCurrencyCycleV210`), `19377-19379` (`runMigrationPolicyReviewV230`), `20391-20396` (`issueExecutivePolicyV230`)
- **สาเหตุ (Root Cause):**
  1. `advanceNuclearProgram` (`L4560-4562`) เสกเงิน `st.treasuryB += 60` เข้าคลังฟรีทันทีเมื่อ `st.treasuryB < 55` โดยไม่เพิ่ม `sovereignDebt.totalDebtB` หรือกระทบ `bondYieldPct` กลายเป็นเงินช่วยเหลือเทียมที่ไม่ก่อหนี้สาธารณะ
  2. `runGlobalFinanceAndCurrencyCycleV210` (`L13544-13567`) คำนวณ `debtToGdpPct` ใหม่ทุกเดือนแต่ **ไม่เคยตรวจตั้งค่าหรือปลดล็อก `debt.inDebtCrisis`** ทำให้ประเทศที่มีหนี้สูงกว่าเกณฑ์ 95% GDP (เช่น `JP` 252%, `GR` 158%, `IT` 137%, `US` 123%) ไม่เคยเข้าสู่ภาวะ `inDebtCrisis` ตามธรรมชาติ ยกเว้นจะบังเอิญรับผู้ลี้ภัยจนคลังติดลบใน `runMigrationPolicyReviewV230` (`L19377`) หรือถูกโจมตีด้วย `dump_bonds` (`L13485`)
  3. นโยบายฝ่ายบริหาร `POL_FOREIGN_DEBT_FOR_PORT_SWAP` (`L20392-20394`) สั่งลด `st.sovereignDebt.debtToGdpPct` ลง `-8` โดยตรงโดยไม่ลด `totalDebtB` ทำให้ในรอบ `runGlobalFinanceAndCurrencyCycleV210` ถัดไป ค่า `debtToGdpPct` ถูกคำนวณทับกลับเป็นตัวเลขเดิมทันที (เสีย `-5` approval โดยไม่ได้ลดหนี้จริง)
- **แนวทางแก้ไข (Fix Recommendation):**  
  ตัดการเสก `+60B` ใน `advanceNuclearProgram` ออก (ให้ใช้การกู้พันธบัตรที่เพิ่ม `totalDebtB` หรือปฏิเสธหากงบไม่พอ), เพิ่มเงื่อนไขอัปเดต `inDebtCrisis` (เมื่อ `debtToGdpPct >= 95 || bondYieldPct >= 9.0` และปลดออกเมื่อต่ำกว่าเกณฑ์) ใน `runGlobalFinanceAndCurrencyCycleV210`, และแก้ `POL_FOREIGN_DEBT_FOR_PORT_SWAP` ให้หัก `totalDebtB` ตามสัดส่วนจริง

### `W1R-04-06` — การปลดอายัดทุนสำรองคืนเงินแบบ Hardcode `+$15B` ไม่ตรงกับยอดที่ถูกอายัดจริง และ `POL_CENTRAL_BANK_FORCED_MONETIZATION` ไม่ซิงก์อัตราแลกเปลี่ยน
**ระดับความรุนแรง:** P2
- **ตำแหน่ง & ฟังก์ชัน:** `src/engine.js:13488-13499` (`executeCurrencyWarfareOpV210`), `18491-18503` (`liftMeasuresBetweenV230`), `20360-20366` (`issueExecutivePolicyV230`)
- **สาเหตุ (Root Cause):**
  1. `freeze_fx_reserves` (`L13490`) หักทุนสำรอง `frozenB` (สูงสุด 45% ของ `fxReservesB`) ออกจากเป้าหมายโดยไม่บันทึกจำนวนเงินที่อายัดไว้ต่อ `actorStateId` และไม่ป้องกันการอายัดซ้ำจากผู้เล่นเดิม ทำให้สามารถดูดทุนสำรองเป้าหมายลงเหลือ `$4B` ได้เรื่อยๆ ขณะที่ `liftMeasuresBetweenV230` (`L18494`) คืนทุนสำรองแบบ hardcode คงที่ `+$15B` เสมอ (หากอายัดไป `$300B` จะสูญหายถาวร `$285B` หรือหากอายัด `$4B` จะเสกเงินเกินจริง `+$11B`)
  2. `POL_CENTRAL_BANK_FORCED_MONETIZATION` (`L20360-20366`) พิมพ์เงิน `st.treasuryB += 28` โดยไม่ตรวจ `centralBank.independence` และไม่อัปเดต `exchangeRateIndex` / `exchangeRateVsUSD`
- **แนวทางแก้ไข (Fix Recommendation):**  
  เก็บยอดที่ถูกอายัดจริงใน `cbB.fxFrozenAmounts[actorStateId]` เพื่อคืนยอดเดิมเมื่อปลดอายัด, บล็อกการเรียก `freeze_fx_reserves` ซ้ำจากผู้เล่นที่อายัดอยู่แล้ว และเชื่อม `POL_CENTRAL_BANK_FORCED_MONETIZATION` กับค่า `independence` และการคำนวณอัตราแลกเปลี่ยน

### `W1R-04-07` — การขยายวงพันธมิตรสงครามการค้าหัก `cohesion` คูณจำนวนสมาชิกและกลืนเหตุผล `'ESPIONAGE_RETALIATION'`
**ระดับความรุนแรง:** P2
- **ตำแหน่ง & ฟังก์ชัน:** `src/engine.js:18269-18299` (`triggerAlliesAndCondemnationOnMeasureV230`), `18335-18336` (`imposeTradeMeasureV230`), `23142`, `24244`
- **สาเหตุ (Root Cause):**
  1. ใน `triggerAlliesAndCondemnationOnMeasureV230` (`L18295-18298`) เมื่อสมาชิกพันธมิตรประกาศมาตรการระดับ 2+ สมาชิกอื่นทุกประเทศในพันธมิตรเดียวกันที่ไม่เข้าร่วม (รวมถึงรัฐที่เป็นกลางหรือเป็นมิตรกับเป้าหมาย) จะหัก `al.cohesion -= 4` ต่อ 1 สมาชิก ส่งผลให้กลุ่มพันธมิตรใหญ่ (เช่น ASEAN 7 รัฐ) สูญเสีย `cohesion` รวดเดียว `-20` ถึง `-24` จุดจากศึกภาษีทวิภาคีเพียงคู่เดียว
  2. `imposeTradeMeasureV230` (`L18335`) จำกัด `validReasons = ['WAR_AGGRESSION', 'NUCLEAR', 'RIVALRY', 'RETALIATION', 'SECONDARY']` ทำให้การคว่ำบาตรจากคดีจารกรรม (`L23142`, `L24244`) ที่ส่ง `'ESPIONAGE_RETALIATION'` ถูกเขียนทับเป็น `'RIVALRY'` โดยอัตโนมัติ
- **แนวทางแก้ไข (Fix Recommendation):**  
  จำกัดการหัก `cohesion` ของพันธมิตรไม่ให้คูณตามจำนวนสมาชิก (หักต่อเหตุการณ์และเฉพาะเมื่อพันธมิตรมีท่าทีเป็นปฏิปักษ์ต่อเป้าหมายอยู่แล้ว) พร้อมเพิ่ม `'ESPIONAGE_RETALIATION'` เข้าใน `validReasons`

### `W1R-04-08` — ค่าเริ่มต้นใน Engine และ Observer UI ยัง Hardcode รัฐ `'TH'` และคู่ `'US'`/`'CN'`
**ระดับความรุนแรง:** P3
- **ตำแหน่ง & ฟังก์ชัน:** `src/engine.js:6112` (`ensureTrackers`), `src/ui.js:8344`, `8537-8542`, `8547`, `8572`
- **สาเหตุ (Root Cause):**  
  แม้ v2.7.1 จะเปลี่ยนเป็น Pure Observer แล้ว แต่ `ensureTrackers` (`L6112`) ยังกำหนด `world.playerStateId = 'TH'` และ `src/ui.js` ยัง hardcode รัฐเริ่มต้นในหน้า Finance (`financeSelectedStateId = 'TH'`, `L8344`), หน้า Trade War (`twImposerId = 'US'`, `twTargetId = 'CN'`, `L8540-8541`) และ fallback ของ Deep Modal (`stateId || 'TH'`, `L8572`)
- **แนวทางแก้ไข (Fix Recommendation):**  
  เปลี่ยน fallback ใน Observer UI ให้ใช้รัฐแรกที่มีอยู่จริงใน `world.states` หรือรัฐที่มีเหตุการณ์ล่าสุดแทนการ hardcode `'TH'` และทำความสะอาดการใช้งาน `world.playerStateId` ให้สอดคล้องกับโหมด Pure Observer
