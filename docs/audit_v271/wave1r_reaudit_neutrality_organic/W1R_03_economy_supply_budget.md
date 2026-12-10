# รายงานการ Re-Audit รอบที่ 1 (Wave 1 Re-Audit) — เศรษฐกิจ ห่วงโซ่อุปทาน งบประมาณ และ Anti-Snowball (W1R-03)

- **เป้าหมาย:** World 2026 v2.7.1 (`/working_dir/c_e0709140ac013b10/world2026_dev/`)
- **ขอบเขต:** ตรวจเชิงลึกเฉพาะ **ข้อค้นพบใหม่ (NEW Findings)** โดยไม่ซ้ำกับรายการ `W1-03-01` ถึง `W1-03-07` ในรายงาน Wave 1 เดิม (`W1_03_economy_supply_budget.md`)
- **เสาหลักการตรวจสอบ:**
  1. **100% Strict Neutrality:** ไม่มีข้อยกเว้น บัฟ หรือกฎพิเศษสำหรับ `playerStateId` / `'TH'` หรือรัฐใดรัฐหนึ่ง
  2. **100% Organic & Natural Emergence:** ไม่มีการเสกเงินคลัง/GDP/ทรัพยากรจากอากาศ หรือกลไก rubber-banding / forced boom-bust ที่ข้ามฐานการผลิต ภาษี และห่วงโซ่อุปทานจริง
  3. **Pure Observer Autonomy:** ทุกระบบเศรษฐกิจ งบประมาณ นโยบายการเงิน การค้า และ R&D ต้องทำงานสมมาตรให้ AI ทุกรัฐโดยไม่สมมติว่ามีผู้เล่นมนุษย์
- **สรุปจำนวนข้อค้นพบใหม่:** **6 รายการ** (`P0`: 1, `P1`: 4, `P2`: 1)

---

### `W1R-03-01` — เสกเงินคลังและ GDP จากอากาศในระบบนิวเคลียร์ ธนาคารกลาง กองทุนพันธมิตร และเงินกู้ภัยพิบัติ (Magic Treasury & GDP Creation)

**ระดับความรุนแรง:** P0

**ตำแหน่งที่พบ (`src/engine.js`):**
- `advanceNuclearProgram` (บรรทัด `4552–4563`) และ `runAutonomousFullAgencyCycleV271` (บรรทัด `40916`)
- `setCentralBankPolicyV210` กรณี `'devalue_currency'` (บรรทัด `13393–13398`)
- `executeCurrencyWarfareOpV210` กรณี `'debt_bailout_package'` (บรรทัด `13510–13523`)
- `executeAllianceConcreteAidV210` กรณี `'financial_and_currency_aid'` (บรรทัด `14756–14769`)
- `evaluateDisasterInternationalAidV240` (บรรทัด `21675–21688`)

**สาเหตุรากเหง้า (Root Cause):**
มีจุดสร้างเงินและ GDP เทียมจากอากาศ (Zero-sum violation) โดยไม่หักจากผู้ให้ ไม่บันทึกเป็นหนี้ และไม่ผูกกับฐานการผลิตหรือดุลการค้าจริงถึง 5 จุด:
1. **`advanceNuclearProgram` (`4559–4563`):** เมื่อ `st.treasuryB < 55` ระบบจะรัน `st.treasuryB += 60; // Auto-grant emergency strategic bond when triggered` แล้วค่อยหัก `55` โดย **ไม่เพิ่ม** `st.sovereignDebt.totalDebtB` แม้แต่ดอลลาร์เดียว ทำให้รัฐที่ถังแตกได้กำไรสุทธิ **+$5B ฟรี** พร้อมความคืบหน้านิวเคลียร์ +50% และถูกเรียกอัตโนมัติได้จาก `runAutonomousFullAgencyCycleV271` (`40916`)
2. **`setCentralBankPolicyV210` — `'devalue_currency'` (`13393–13398`):** เมื่อลดค่าเงิน ระบบคูณ `st.gdpB = rnd1(st.gdpB * 1.012)` (+1.2% GDP ทันที) และบวก `st.treasuryB = rnd1(st.treasuryB + Math.max(8, st.gdpB * 0.008))` โดยไม่มี cooldown ไม่มีสูตรดุลการค้า/สัดส่วนการส่งออกจริง และไม่คิดต้นทุนสินค้านำเข้า/วัตถุดิบที่แพงขึ้น
3. **`executeCurrencyWarfareOpV210` — `'debt_bailout_package'` (`13510–13523`):** ผู้ปล่อยกู้ `A` ถูกหัก `$20B` เฉพาะกรณี `if (A.treasuryB >= 20)` (`13512`) ถ้าเงินคลังไม่พอจะจ่าย `$0` แต่ผู้รับ `B` ได้เงินเข้าคลัง `bailoutB * 0.6` (`+$27B` เมื่อ `bailoutB = 45`) และลดหนี้ `totalDebtB` อีก `bailoutB * 0.4` (`-$18B`) รวมเป็นเงินสร้างใหม่ `$45B` จากต้นทุน `$20B` หรือ `$0`
4. **`executeAllianceConcreteAidV210` — `'financial_and_currency_aid'` (`14756–14769`):** `topDonor` จ่ายเพียง `grantB * 0.5` และถูกจำกัดพื้นไม่ให้ต่ำกว่า `15` (`Math.max(15, topDonor.treasuryB - grantB * 0.5)`) แปลว่าถ้า `topDonor.treasuryB <= 15` ผู้ให้จ่าย `$0` แต่ผู้รับ `rec` ได้เงินเข้าคลังเต็ม `1.0 * grantB`, ได้ `rec.gdpB += grantB * 0.45` ถาวร, ได้ `fxReservesB += grantB * 0.8` และ `al.allianceFundB` ไม่ถูกหักเลย
5. **`evaluateDisasterInternationalAidV240` (`21675–21688`):** เมื่อผู้บริจาคมี `treasuryB > 500` มีโอกาส 30% ที่การช่วยเหลือจะเป็นเงินกู้ (`isLoan = true`) ซึ่งหัก `donor.treasuryB -= amountB` และเพิ่ม `victim.sovereignDebt.totalDebtB += amountB` (`21683`) แต่ **ลืมบวกเงินเข้า `victim.treasuryB`** ทำให้รัฐผู้ประสบภัยมีหนี้เพิ่มโดยไม่ได้รับเงินสดเลย ส่วนกรณีให้เปล่า (`isLoan === false`) ผู้ให้เสีย `100%` (`amountB`) แต่ผู้รับได้เข้าคลังเพียง `50%` (`amountB * 0.5` ที่บรรทัด `21687`) เงินอีกครึ่งหายไปจากระบบโลก

**ผลกระทบแบบโดมิโน (Domino Impact):**
เงินรวมในระบบเศรษฐกิจโลก (Global Money Supply) บวมหรือรั่วไหลผิดธรรมชาติ รัฐที่กำลังล่มสลายหรือถังแตกสามารถปั๊มเงิน/GDP ผ่านนิวเคลียร์ พันธมิตร หรือการลดค่าเงินได้เรื่อยๆ ขณะที่รัฐประสบภัยพิบัติอาจติดหนี้สินล้นพ้นตัวจากเงินกู้ที่ไม่ได้รับเงินสดจริง

**แนวทางแก้ไข (Fix Recommendation):**
- ใน `advanceNuclearProgram`: ลบการแจก `+60` ฟรีออก แล้วปฏิเสธการทำงาน (`return { ok: false }`) เมื่อ `st.treasuryB < costB` หรือบังคับออกพันธบัตรผ่าน `sovereignDebt.totalDebtB += needB` พร้อมดอกเบี้ยจริง
- ใน `'devalue_currency'`: เพิ่ม cooldown (เช่น 90–180 วัน) และคำนวณผลสุทธิจากดุลการค้า (`exportRatio` เทียบ `importDependency`) แทนการคูณ `+1.2%` GDP และแจกเงินคลังตายตัว
- ใน `'debt_bailout_package'` และ `'financial_and_currency_aid'`: บังคับตรวจสอบ `treasuryB` หรือ `al.allianceFundB` ให้เพียงพอก่อนโอน หักยอดผู้ให้/กองทุนพันธมิตรเท่ากับยอดที่ผู้รับได้รับจริง (`1:1`) และห้ามเพิ่ม `gdpB` ถาวรจากการโอนเงิน
- ใน `evaluateDisasterInternationalAidV240`: กรณี `isLoan === true` ต้องโอน `victim.treasuryB += amountB` ให้ตรงกับหนี้ที่เพิ่มขึ้น และกรณี grant ให้โอน `100%` ของ `amountB` เข้าคลังหรือกองทุนฟื้นฟูเมืองภัยพิบัติ

---

### `W1R-03-02` — ละเมิดความไม่เป็นกลาง (Strict Neutrality): ฮาร์ดโค้ด `'TH'` เป็น Safe-Haven Hub ย้ายทุนโลก, ยกเว้น `'US'`/`'CN'` จากการจัดซื้ออาวุธ และล็อก `playerStateId = 'TH'`

**ระดับความรุนแรง:** P1

**ตำแหน่งที่พบ (`src/engine.js` & `src/ui.js`):**
- `findBestEntrepreneurOpportunityV270` (`src/engine.js:38416–38442`)
- `stepDay` v1.1.0 wrapper (`src/engine.js:4295–4303`)
- `ensureTrackers` (`src/engine.js:6112`), `triggerCityRiot` (`src/engine.js:6409–6412`), `runOccupationTick` (`src/engine.js:6432–6433`), `stepDay` v1.6.0 wrapper (`src/engine.js:7825`), `src/ui.js:1983`

**สาเหตุรากเหง้า (Root Cause):**
1. **ฮาร์ดโค้ด `'TH'` เป็น 1 ใน 7 เมืองท่าหนีทุนระดับโลก:** ใน `findBestEntrepreneurOpportunityV270` (`38417`) เมื่อความเสี่ยงในประเทศ `> 60` ผู้ประกอบการจะพิจารณาย้ายทุนไปยัง `const hubIds = ['SG', 'TH', 'US', 'DE', 'JP', 'AE', 'CH', 'NL'];` ทั้งที่ `'CH'` ไม่มีตัวตนใน `world.states` (ถูกควบรวมเข้า `'AT'` ตาม `ISO_TO_STATE_V210` บรรทัด `12760`) ทำให้เหลือเพียง 7 รัฐเท่านั้นที่รับกระแสทุนไหลเข้าอัตโนมัติทั่วโลก โดย `'TH'` ถูกใส่ชื่อตรงๆ เหนือมหาอำนาจและศูนย์กลางการเงินอื่น เช่น `GB`, `FR`, `KR`, `CA`, `AU`, `TW`, `AT`, `NO`, `SE`
2. **ยกเว้น `'US'` และ `'CN'` แบบฮาร์ดโค้ดในการจัดซื้ออาวุธอัตโนมัติ:** ใน `stepDay` v1.1.0 (`4299`) เงื่อนไขจัดซื้ออาวุธเมื่อ `st.treasuryB >= 380` เขียนล็อก `(st.id !== 'US' && st.id !== 'CN')` แทนที่จะประเมินจากกำลังการผลิตอาวุธในประเทศ (`companies` กลุ่ม Defense) หรือระดับความพร้อมรบจริง ทำให้รัฐเกิดใหม่หรือรัฐมหาอำนาจอื่นที่ผลิตอาวุธได้เองยังต้องซื้อนำเข้า ขณะที่ `US`/`CN` ถูกยกเว้นตายตัวแม้กองทัพขาดแคลน
3. **ยังหลงเหลือสิทธิ์พิเศษของ `playerStateId = 'TH'`:** `ensureTrackers` (`6112`) ตั้งค่าเริ่มต้น `world.playerStateId = 'TH'` หากแฟล็ก `world.aiSandbox` ถูกสลับเป็น `false` (ผ่าน `toggleAutonomousSandbox` ที่ `7872`) บรรทัด `7825` (`if (!world.aiSandbox && st.id === world.playerStateId) continue;`) จะข้าม `runAutonomousStateAI` (รวมถึง `runAutonomousRnD`, สัญญาอาวุธ, การคว่ำบาตร) เฉพาะ `'TH'` และ `triggerCityRiot` (`6409–6412`) / `runOccupationTick` (`6432–6433`) จะหยุดรอคำสั่งมนุษย์ใน `world.pendingRiots` เฉพาะ `'TH'` เช่นกัน

**ผลกระทบแบบโดมิโน (Domino Impact):**
เงินทุนเอกชนและบริษัทสตาร์ทอัพ/เทคโนโลยีจากประเทศที่มีวิกฤตจะไหลเข้าสู่ `'TH'` อย่างไม่เป็นธรรมชาติ ส่งผลให้ GDP, นวัตกรรม และรายได้ภาษีของ `'TH'` โตเกินจริงตามสคริปต์ที่ล็อกชื่อไว้ ส่วน `playerStateId = 'TH'` ยังคงสร้างความเสี่ยงที่ระบบจะปฏิบัติต่อ `'TH'` ต่างจากรัฐอื่น

**แนวทางแก้ไข (Fix Recommendation):**
- ใน `findBestEntrepreneurOpportunityV270`: ลบ array `hubIds` ที่ฮาร์ดโค้ดออก แล้วคัดเลือกประเทศปลายทางแบบไดนามิกจากดัชนีจริงของทุกรัฐ (เช่น `stability >= 75`, `inflationPct < 8`, `supplyChainHealthPct >= 75`, ไม่ติดคว่ำบาตร/สงคราม และมี `capitalRisk < 40`)
- ใน `stepDay` (`4299`): แทนที่ `(st.id !== 'US' && st.id !== 'CN')` ด้วยเงื่อนไขเชิงระบบ เช่น ตรวจสอบว่าไม่มีผู้ผลิตอาวุธระดับ Tier-1 ภายในประเทศ หรือตรวจขาดดุลยุทโธปกรณ์จริง
- ลบการพึ่งพา `world.playerStateId` ในตรรกะตัดสินใจของ engine (`6409`, `6432`, `7825`) ให้ทุกรัฐใช้ตรรกะ Observer AI เดียวกัน 100%

---

### `W1R-03-03` — สวิตช์ `world.aiSandbox === false` ปิดตายวงจรนโยบายการคลัง ธนาคารกลาง และสงครามการค้าของ AI ทั้งโลก

**ระดับความรุนแรง:** P1

**ตำแหน่งที่พบ (`src/engine.js`):**
- `toggleAutonomousSandbox` (`7872–7875`) และ `stepDay` v2.7.1 (`40993`)
- `runGlobalFinanceAndCurrencyCycleV210` (`13574`)
- `runSummitCycleV230` (`17846`)
- `runTradeWarMonthlyCycleV230` (`18748`)
- `runLegislationAndPolicyCycleV230` (`20544`)

**สาเหตุรากเหง้า (Root Cause):**
ใน v2.7.1 (`stepDay` บรรทัด `40993`) ระบบตั้งค่า `world.autonomousSandbox = true` เพื่อบังคับโหมด Pure Observer Autonomy แต่ **ไม่ได้บังคับหรือซิงค์ `world.aiSandbox = true`** และยังคง export ฟังก์ชัน `toggleAutonomousSandbox(world, on)` (`7872`) ซึ่งแก้ `world.aiSandbox` ไว้ใน `_exportedEngineObjV250` ขณะเดียวกัน วงจรเศรษฐกิจระดับมหภาคหลักของโลก 4 วงจรยังตรวจเช็ก `world.aiSandbox` อยู่:
- `runGlobalFinanceAndCurrencyCycleV210` (`13574`): `if (world.aiSandbox !== false && states.length > 0)` — หาก `aiSandbox === false` ธนาคารกลางทุกประเทศจะหยุดขึ้นดอกเบี้ย (`hike_rate`) และหยุดปฏิบัติการค่าเงินทั้งหมด
- `runTradeWarMonthlyCycleV230` (`18748`): `if (world.aiSandbox !== false)` — หยุดการตั้งกำแพงภาษีระหว่างคู่แข่งทั่วโลก
- `runLegislationAndPolicyCycleV230` (`20544`): `if (world.aiSandbox === false) return;` — หยุดการออกกฎหมายเศรษฐกิจ ภาษี และนโยบายฝ่ายบริหารของ AI ทุกรัฐ
- `runSummitCycleV230` (`17846`): `if (world.aiSandbox === false) return;` — หยุดการประชุมเจรจา `TRADE_ACCORD` และ `SANCTION_RELIEF`

**ผลกระทบแบบโดมิโน (Domino Impact):**
หากโค้ดภายนอก เทสต์ หรือสถานะเซฟเก่ามี `world.aiSandbox === false` (หรือถูกสลับผ่าน `toggleAutonomousSandbox`) ระบบเศรษฐกิจมหภาคของโลกจะกลายเป็นอัมพาตทันที เงินเฟ้อพุ่งโดยไม่มีธนาคารกลางขึ้นดอกเบี้ย และสภา/ฝ่ายบริหารทั่วโลกไม่ขยับนโยบายใดๆ ขัดกับหลัก Pure Observer Autonomy ที่โลกต้องขับเคลื่อนตัวเองได้ตลอดเวลา

**แนวทางแก้ไข (Fix Recommendation):**
- บังคับ `world.aiSandbox = true` ควบคู่กับ `world.autonomousSandbox = true` ใน `stepDay` (`40993`) และ `migrateWorld` หรือถอดเงื่อนไข `if (world.aiSandbox === false)` ออกจากวงจร AI ระดับโลกทั้ง 4 จุด (`13574`, `17846`, `18748`, `20544`) รวมถึงเปลี่ยน `toggleAutonomousSandbox` ให้เป็น no-op ที่คืนค่า `true` เสมอในโหมด Pure Observer

---

### `W1R-03-04` — กลไก Rubber-banding และ Forced Economic Booms/Busts ที่ข้ามฐานการผลิต ภาษี และ R&D จริง

**ระดับความรุนแรง:** P1

**ตำแหน่งที่พบ (`src/engine.js`):**
- `runEconomicSupplyNetworkCycle` (`9574–9577`)
- `executeDiplomaticAction20` กรณี `'trade_agreement'` (`11891–11898`)
- `runRandomEvents` v2.4.0 override (`22188–22216`) และ `DISASTERS` (`7711–7713`)

**สาเหตุรากเหง้า (Root Cause):**
มีกลไกเร่ง/ลดเศรษฐกิจแบบลัดวงจรที่ไม่สัมพันธ์กับปัจจัยพื้นฐานของระบบผลิต ภาษี หรือ R&D จริง:
1. **โบนัสเงินคลังรัฐเล็กจากอากาศ (`9574–9577`):** `// Small-state high-efficiency bonus (Section 88)` แจกเงิน `st.treasuryB = rnd1(st.treasuryB + st.gdpB * 0.0025)` ทุกวงจรให้เฉพาะรัฐที่มี `myCities.length <= 5 && st.educationIndex >= 85` โดยไม่ได้มาจากภาษีการค้า ประสิทธิภาพบริษัท หรือบริการการเงินจริง
2. **ข้อตกลงการค้าเสก GDP คงที่ `+$12B` (`11891–11898`):** ทุกครั้งที่ลงนาม `'trade_agreement'` ทั้ง `A.gdpB` และ `B.gdpB` ถูกบวกคงที่ `+= 12` ทันทีไม่ว่าเศรษฐกิจของรัฐนั้นจะใหญ่ `$20,000B` หรือเล็ก `$40B` (รัฐขนาด `$40B` จะ GDP โตพรวด +30% ทันทีจากกระดาษใบเดียว)
3. **สุ่มแจก Economic Boom จาก `DISASTERS` (`22188–22216`, `7711–7713`):** 30% ของเหตุการณ์สุ่มใน `runRandomEvents` เลือกรัฐแบบสุ่ม (`r.pick(live)`) แล้วคูณ GDP เพิ่มทันที (`+2.0%` ยุคทองแห่งนวัตกรรม, `+1.5%` ค้นพบทรัพยากร, `+0.5%` เทศกาลวัฒนธรรม) โดยไม่ตรวจว่าประเทศนั้นมีค่า R&D / การศึกษา / เหมืองแร่ หรือกำลังทำสงครามอยู่หรือไม่

**ผลกระทบแบบโดมิโน (Domino Impact):**
วิถีการเติบโตของเศรษฐกิจบิดเบี้ยวจากเหตุการณ์สุ่มและตัวคูณเทียม รัฐขนาดเล็กสามารถโตผิดสัดส่วนจากการเซ็น FTA หรือได้โบนัส Section 88 ขณะที่รัฐที่ลงทุน R&D และโครงสร้างพื้นฐานจริงอาจแพ้ความผันผวนของ RNG

**แนวทางแก้ไข (Fix Recommendation):**
- แทนที่โบนัส Section 88 (`9574–9577`) ด้วยการเพิ่มประสิทธิภาพการจัดเก็บภาษีหรือผลผลิตบริษัทในเมืองที่มี `educationIndex` สูงแทนการบวกเงินเข้า `treasuryB` ตรงๆ
- ใน `'trade_agreement'` (`11895–11896`): ลบ `+= 12` ออก ให้ผลบวกเกิดผ่าน `tradeVolumeB` และตัวคูณรายรับภาษีการค้ารายเดือนแทน
- ใน `runRandomEvents` (`22199–22215`): ผูกโอกาสเกิดเหตุการณ์เชิงบวกกับปัจจัยพื้นฐาน (เช่น นวัตกรรมเกิดเมื่อ `researchPoints` / `educationIndex` สูง, ค้นพบทรัพยากรเพิ่ม `strategicResources` ของรัฐที่มีพื้นที่/เมืองเหมือง) แทนการสุ่มคูณ `gdpB` ตรงๆ

---

### `W1R-03-05` — เทเลพอร์ตเสบียงกองทัพข้ามระบบโลจิสติกส์ และบั๊กพื้น GDP `$120B` เมื่อถูกปิดล้อมทางทะเล

**ระดับความรุนแรง:** P1

**ตำแหน่งที่พบ (`src/engine.js`):**
- `runSmartWarAI` v2.4.0 wrapper (`24472–24486`)
- `stepDay` v1.1.0 wrapper (`4272–4277`)

**สาเหตุรากเหง้า (Root Cause):**
1. **เทเลพอร์ตเสบียงเข้าค่ายทหาร (`24472–24486`):** สำหรับรัฐใดก็ตามที่มี `world._oppV240[sid] > world.tick` Wrapper ของ `runSmartWarAI` จะบังคับเซ็ต `camp.supplies.ammo = Math.max(camp.supplies.ammo || 700, 720)` และ `camp.supplies.fuel = Math.max(camp.supplies.fuel || 700, 720)` โดยตรงทุกครั้งที่รัน AI สงคราม ซึ่งเป็นการข้ามระบบคลังเสบียงเมือง ข้าม `dispatchConvoy` ข้าม `logisticsInterdictionPct` และข้ามการปิดล้อมทางทะเลทั้งหมด
2. **บั๊กพื้น GDP `$120B` เมื่อถูกปิดล้อมทางทะเล (`4272–4277`):** เมื่อกองเรือบรรทุกเครื่องบินศัตรูปิดล้อมรัฐเป้าหมาย ระบบรัน `st.gdpB = Math.max(120, +(st.gdpB * 0.992).toFixed(1));` (`4277`) ทำให้รัฐขนาดเล็กหรือรัฐเกิดใหม่ (`ST_*`) ที่มี `gdpB < 120` (เช่น `$40B–$90B`) กลับ **มี GDP ดีดขึ้นเป็น `$120B` ทันทีที่ถูกปิดล้อมทางทะเล**

**ผลกระทบแบบโดมิโน (Domino Impact):**
การตัดเส้นทางส่งกำลังบำรุงและการปิดล้อมทางทะเลสูญเสียความหมายเชิงยุทธศาสตร์ รัฐที่ติดสถานะ `_oppV240` ไม่วันกระสุน/น้ำมันหมด และรัฐเล็กที่ถูกปิดล้อมกลับได้บัฟ GDP เพิ่มขึ้นแทนที่จะหดตัว

**แนวทางแก้ไข (Fix Recommendation):**
- ลบการเขียนทับ `camp.supplies.ammo` และ `camp.supplies.fuel` ใน `runSmartWarAI` (`24478–24481`) ให้ใช้กลไกสั่งขบวนส่งเสบียง (`dispatchConvoy`) ตามจริงเท่านั้น
- แก้ไขบรรทัด `4277` จาก `Math.max(120, ...)` เป็น `Math.max(5, +(st.gdpB * 0.992).toFixed(1))` (หรือใช้พื้นขั้นต่ำที่ต่ำกว่า GDP ปัจจุบันเสมอ เช่น `Math.min(st.gdpB, ...)`).

---

### `W1R-03-06` — AI ยังขาดการตัดสินใจเชิงรุกด้านงบประมาณ/ภาษี/นโยบายการเงิน และข้อผิดพลาดการโอนเงินช่วยเหลือปลอม (`offer_aid`)

**ระดับความรุนแรง:** P2

**ตำแหน่งที่พบ (`src/engine.js`):**
- `runAutonomousStateAI` (`7577–7643`), `applyRulingPartyPolicyEffectsForStateV260` (`33932–33944`), `runAutonomousFullAgencyCycleV271` (`40769–40989`)
- `executeDiplomaticAction20` กรณี `'offer_aid'` (`11844–11858`)

**สาเหตุรากเหง้า (Root Cause):**
1. **AI ไม่มีการบริหารงบประมาณ ภาษี และการเงินแบบมีเหตุผล:** แม้ `runAutonomousStateAI` และ `runAutonomousFullAgencyCycleV271` จะสั่ง `orderRnDSurge`, ก่อสงคราม, ยิงดาวเทียม หรือทูตได้ แต่ **ไม่มีโค้ดส่วนใดให้ AI ตัดสินใจปรับ `budgetAllocation` (เช่น เพิ่มงบทหารเมื่อทำสงคราม หรือเพิ่มงบโครงสร้างพื้นฐานเมื่อเศรษฐกิจชะลอตัว), ปรับ `taxRate` ตามภาวะคลัง/ความไม่สงบ, หรือสั่ง `cut_rate` / `issue_sovereign_bonds` ผ่านธนาคารกลางเมื่อขาดสภาพคล่อง** ค่า `taxRate` และ `budgetAllocation` ทำได้เพียงไหลเข้าหาอุดมการณ์พรรคแบบตายตัวใน `applyRulingPartyPolicyEffectsForStateV260` (`33932–33944`) โดยไม่ตอบสนองต่อวิกฤตจริง
2. **การมอบเงินช่วยเหลือปลอมใน `'offer_aid'` (`11844–11858`):** `runAutonomousFullAgencyCycleV271` (`40883`) หรือผู้เรียกอื่นสามารถสั่ง `executeDiplomaticAction20(world, A.id, B.id, 'offer_aid')` ได้ หาก `A.treasuryB < 10` เงื่อนไข `if (A.treasuryB >= 10)` จะถูกข้าม (ไม่โอนเงินจริงแม้แต่ `$1`) แต่โค้ดบรรทัด `11849–11857` ยังคงทำงานต่อจนจบ: เพิ่ม `rel.score += 9`, `rel.tradeDependency += 6`, เพิ่มพลังฝ่ายสนับสนุน `A` ใน `B` `+3`, และบันทึกข่าว `"มอบเงินช่วยเหลือ $10B"` ทั้งที่ไม่มีการโอนเงินเกิดขึ้นจริง

**ผลกระทบแบบโดมิโน (Domino Impact):**
รัฐ AI ตอบสนองต่อวิกฤตการคลังและสงครามได้ไม่สมจริง (ไม่รู้จักปรับงบหรือลดภาษี/ลดดอกเบี้ยแก้เศรษฐกิจ) และการทูตด้วยเงินช่วยเหลือสามารถสร้างอิทธิพลทางการเมืองและความสัมพันธ์ฟรีๆ เมื่อคลังของรัฐผู้ให้มีเงินไม่ถึง `$10B`

**แนวทางแก้ไข (Fix Recommendation):**
- เพิ่มการตัดสินใจเชิงรุกในวงจรรายเดือน/รายไตรมาสของ AI ให้ปรับสัดส่วน `budgetAllocation` และ `taxRate` ตามบริบทจริง (สงคราม, วิกฤตหนี้, เงินเฟ้อ, ความนิยมตกต่ำ) รวมถึงเปิดทางให้ธนาคารกลาง AI ใช้ `cut_rate` เมื่อเศรษฐกิจถดถอย (ไม่ใช่แค่ `hike_rate` เมื่อเงินเฟ้อ)
- ใน `'offer_aid'` (`11844–11858`): หาก `A.treasuryB < 10` ให้คืนค่า `{ ok: false, reason: 'งบประมาณไม่เพียงพอ' }` ทันทีโดยไม่เพิ่มค่าความสัมพันธ์ อิทธิพล หรือบันทึกข่าวหลอก
