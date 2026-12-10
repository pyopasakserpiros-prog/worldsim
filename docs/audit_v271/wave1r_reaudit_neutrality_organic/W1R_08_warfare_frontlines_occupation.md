# รายงานการ Re-Audit (Wave 1R) ระบบ Warfare 2.0, แนวรบ, การยึดครอง, กองกำลังผสม และสนธิสัญญาสันติภาพ (Auditor W1R-08)

**เป้าหมาย:** World 2026 v2.7.1 (`/working_dir/c_e0709140ac013b10/world2026_dev/`)  
**วันที่ตรวจสอบ:** 2026-12-10 (Read-Only Re-Audit)  
**ขอบเขต:** ตรวจสอบซ้ำเฉพาะประเด็น **ใหม่** ที่ยังไม่ซ้ำกับ `W1_08_warfare_frontlines_occupation.md` ภายใต้ 3 แกนหลัก:
1. **100% Strict Neutrality** (ไร้เกราะคุ้มกัน `'TH'`/`playerStateId` และไร้กฎสงคราม/สันติภาพอสมมาตร)
2. **100% Organic & Natural Emergence** (ไร้สงครามบังคับ ไร้ตัวจับเวลาสันติภาพ/ทางตันแบบตายตัว ไร้การเสกกำลังพล)
3. **Pure Observer Autonomy** (การเปิดศึก กลยุทธ์แนวรบ การร่วมรบกองกำลังผสม และการเจรจาสันติภาพสมมาตรทุกรัฐ)

**สรุปข้อค้นพบใหม่:** 8 รายการ (**P0:** 2 | **P1:** 3 | **P2:** 3 | **P3:** 0)

---

## รายละเอียดข้อค้นพบใหม่ (New Verified Findings)

### `W1R-08-01` — โครงสร้าง `playerStateId` ('TH') และ `aiSandbox === false` ยังคงฝังอยู่ ทำให้การสงคราม การยึดครอง และ AI ขาดความเป็นกลาง
**ระดับความรุนแรง:** P0
- **ตำแหน่งที่พบ:**
  - `src/engine.js:6111-6112` (`ensureTrackers`)
  - `src/engine.js:6409-6413`, `6499-6503` (`triggerCityRiot`, `runOccupationTick`)
  - `src/engine.js:6432-6433` (`runOccupationTick`)
  - `src/engine.js:7825` (`stepDay` V1.6.0 AI loop), `7872-7876` (`toggleAutonomousSandbox`)
  - `src/engine.js:17846` (`runSummitCycleV230`)
  - `src/ui.js:1957-1958` (ปุ่มสลับโหมด `world.aiSandbox`)
- **สาเหตุ (Root Cause):** แม้ v2.7.1 จะวางเป้าหมายเป็น Pure Observer & Edit-Only Sandbox แต่ระบบยังมี `world.playerStateId = 'TH'` และการเช็ก `!world.aiSandbox` เหลืออยู่ เมื่อ `aiSandbox` ถูกสลับเป็น `false` รัฐ `'TH'` จะถูกข้ามไม่ให้รัน `runAutonomousStateAI` (ไม่ประกาศสงคราม ไม่ตั้งพันธมิตร ไม่คว่ำบาตร), ไม่รัน `aiChooseOccupationPolicy` (6432-6433), และจลาจลในเมืองที่ `'TH'` ยึดครองจะถูกพักไว้ใน `world.pendingRiots` นาน 20 ticks แล้วค่อยบังคับ `CRACKDOWN` (6409-6413, 6500-6503) นอกจากนี้ `world.aiSandbox === false` ยังสั่งหยุด `runSummitCycleV230` (17846) ทั้งโลกอีกด้วย
- **ผลกระทบ (Impact):** ละเมิดหลัก Strict Neutrality และ Pure Observer Autonomy เพราะ `'TH'` มีพฤติกรรมพิเศษต่างจากรัฐอื่นเมื่อ `aiSandbox` เปลี่ยนค่า
- **แนวทางแก้ไข (Fix Recommendation):** ถอดเงื่อนไข `st.id === world.playerStateId` ออกจาก `triggerCityRiot`, `runOccupationTick`, และ `stepDay` ให้ทุกรัฐ (รวมถึง `'TH'`) ใช้ตรรกะ AI และระบบยึดครองเดียวกัน 100% และให้การแทรกแซงของผู้สังเกตการณ์ทำผ่านเครื่องมือ God-Mode / Sandbox Edit เท่านั้น

### `W1R-08-02` — ระบบความช่วยเหลือพันธมิตรและกองกำลังผสมเสกทหาร รถถัง และ SAM จากความว่างเปล่า + สุ่มเลือกสงครามที่จบแล้ว
**ระดับความรุนแรง:** P0
- **ตำแหน่งที่พบ:**
  - `src/engine.js:14730-14755` (`executeAllianceConcreteAidV210`)
  - `src/engine.js:14020-14045` (`dispatchCoalitionExpeditionaryForceV210`)
  - `src/engine.js:14795-14811` (`runLivingAlliancesAndResistanceCycleV210`)
- **สาเหตุ (Root Cause):**
  1. ใน `executeAllianceConcreteAidV210` (14731-14742) เมื่อพันธมิตรส่งความช่วยเหลือทางทหาร (`military_troops_and_weapons`) ระบบเพิ่ม `troops += 5500`, `tanks += 22`, `airDefense += 10`, `ammo += 1100`, `fuel += 1100` เข้า `recCamp` ของผู้รับโดย **ไม่หักกำลังพลหรือยุทโธปกรณ์จาก `topDonor`** แม้แต่หน่วยเดียว
  2. จากนั้นบรรทัด 14751-14753 ยังเรียก `dispatchCoalitionExpeditionaryForceV210` ซ้ำอีกรอบ ซึ่งเสกกำลังพลเพิ่มอีก `6,500` นาย, รถถัง `28` คัน, และเสบียงอีกอย่างละ `900` เข้า `recCamp` โดยไม่หักจาก `ally` เช่นกัน (รวมเสกฟรี 12,000 นาย + รถถัง 50 คันต่อครั้ง)
  3. `runLivingAlliancesAndResistanceCycleV210` (14796) สุ่ม `r.pick(world.wars)` โดยไม่กรอง `w.status === 'War'` ทำให้ส่งกำลังรบให้สงครามที่จบไปแล้ว (`Ended`) และ `executeAllianceConcreteAidV210` (14714) ไม่ตรวจว่า `topDonor` กำลังทำสงครามหรือเป็นศัตรูกับ `rec` อยู่หรือไม่
- **ผลกระทบ (Impact):** ทำลายความสมดุลและความเป็นธรรมชาติของสงคราม พันธมิตรสามารถปั๊มกำลังรบไม่จำกัดโดยไม่เสียกำลังพลของตนเอง และเกิดความช่วยเหลือผีให้สงครามที่จบไปแล้ว
- **แนวทางแก้ไข (Fix Recommendation):** กรอง `world.wars.filter((w) => w.status === 'War')` ใน `runLivingAlliancesAndResistanceCycleV210`, บังคับหักกำลังพล/ยุทโธปกรณ์/เสบียงจริงจากค่ายของรัฐผู้ส่ง (`donorCamp`) แบบ Zero-Sum ก่อนโอนเข้าค่ายผู้รับ, และยกเลิกการเรียก `dispatchCoalitionExpeditionaryForceV210` ซ้ำซ้อนใน `executeAllianceConcreteAidV210`

### `W1R-08-03` — กลไกเปิดสมรภูมิและการยึดเมืองในแนวรบไม่สมมาตร (`runSmartWarAI` และ `executeTacticalBattle` เอื้อเฉพาะฝ่ายรุก)
**ระดับความรุนแรง:** P1
- **ตำแหน่งที่พบ:**
  - `src/engine.js:5806-5834` (`runSmartWarAI`)
  - `src/engine.js:5693-5705` (`executeTacticalBattle`)
  - `src/engine.js:7180-7213` (`runCounterOffensives`)
- **สาเหตุ (Root Cause):**
  1. `runSmartWarAI` ตรวจเสบียงและสั่งเปิดสมรภูมิ `executeTacticalBattle` เฉพาะฝ่ายรุก (`war.attackerId`) เท่านั้น ฝ่ายรับ (`war.defenderId`) ไม่เคยเป็นผู้ริเริ่มการรบในลูปหลัก
  2. ใน `executeTacticalBattle` (5693-5705) การยึดเมืองทำงานทางเดียว: เมื่อ `attackerWon` และ `front.controlPct >= 78` ฝ่ายรุกจะยึด `cityB` ได้ แต่เมื่อฝ่ายรับชนะ (`!attackerWon`) ระบบเพียงลด `front.controlPct` ลงเหลือต่ำสุด `8%` โดย **ไม่สามารถยึดเมืองหรือปลดปล่อยเมืองผ่านสมรภูมิปกติได้เลย** ต้องไปลุ้นจาก `runCounterOffensives` (7191-7192) ซึ่งถูกกั้นด้วย `rng.chance(0.45)` และเงื่อนไข `avg <= 25`
- **ผลกระทบ (Impact):** สถานะ `attackerId` vs `defenderId` สร้างความได้เปรียบเชิงโครงสร้างที่ไม่สมมาตร หากรัฐอ่อนแอกว่าชิงประกาศสงครามก่อน รัฐที่แข็งแกร่งกว่าในฐานะ Defender จะไม่สามารถรุกคืบยึดเมืองในสมรภูมิปกติได้ทันท่วงที
- **แนวทางแก้ไข (Fix Recommendation):** ทำให้ `runSmartWarAI` และ `executeTacticalBattle` สมมาตรทั้งสองฝ่าย โดยให้ฝ่ายที่มีความได้เปรียบแนวรบ (`controlPct >= 78` สำหรับฝ่ายรุก หรือ `controlPct <= 22` สำหรับฝ่ายรับ) สามารถรุกยึด/ปลดปล่อยเมืองได้ในกลไกเดียวกัน

### `W1R-08-04` — ตัวจับเวลาตายตัว (Arbitrary Timers), เพดานสงครามโลก 6 คู่ และความลำเอียงตามลำดับคีย์รัฐ
**ระดับความรุนแรง:** P1
- **ตำแหน่งที่พบ:**
  - `src/engine.js:7585-7599` (`runAutonomousStateAI`)
  - `src/engine.js:7820-7827` (`stepDay` V1.6.0 stagger loop)
  - `src/engine.js:20695` (`setDiplomaticStatus` V2.3.0 wrapper)
  - `src/engine.js:5695` (`executeTacticalBattle`)
  - `src/engine.js:7001, 7031` (`evaluateWarCapitulations`)
- **สาเหตุ (Root Cause):**
  1. **Arbitrary Timers:** ห้าม AI ประกาศสงครามก่อน `world.tick >= 270` (7586), ห้ามยึดเมืองก่อนสงครามอายุ `24` วัน และบังคับคูลดาวน์ยึดเมือง `18` วัน (5695), ห้ามยอมจำนนหรือทำสัญญาสันติภาพใน `evaluateWarCapitulations` ก่อนสงครามอายุ `180` วัน (`age < 180`, 7001) แม้กำลังรบหรือเมืองจะสูญเสียหนักแล้ว และบังคับ White Peace อัตโนมัติเมื่อ `age > 360` และ `warExhaustion > 80` ทั้งคู่ (7031)
  2. **Global Lock & State-Order Bias:** โควตา `activeGlobal < 6` (7586, 20695) และ `world.lastWarDeclTick` (คูลดาวน์ 30 วันร่วมกันทั้งโลก) ผนวกกับการวนลูปตาม `Object.keys(world.states)` ใน `stepDay` (7820-7825) ทำให้รัฐต้นตาราง (`US`, `CN`, `TH`, `RU`) ได้คิวประเมินและแย่งสิทธิ์เปิดสงคราม/โควตา 6 คู่ไปก่อนรัฐอื่นเสมอ
- **ผลกระทบ (Impact):** สงครามและการยุติสงครามถูกควบคุมด้วยตัวจับเวลาและเพดานเทียมแทนที่จะเกิดจากพลวัตจริงของทรัพยากร ความสูญเสีย และการทูต
- **แนวทางแก้ไข (Fix Recommendation):** แทนที่ `tick >= 270`, `age < 180`, `age > 360` และ `18`-tick capture lock ด้วยเกณฑ์เชิงระบบ (ความพร้อมเสบียง, `warExhaustion`, การสูญเสียเมือง/กำลังพล, ดุลอำนาจ); เปลี่ยน `lastWarDeclTick` เป็นระดับรายรัฐและสุ่มลำดับรัฐในแต่ละรอบประเมิน

### `W1R-08-05` — สงครามจากเหตุการณ์ V240/V250 ข้าม `canDeclareWar` และเขียนข่าวสงครามลง Chronicle แม้ถูกบล็อก
**ระดับความรุนแรง:** P1
- **ตำแหน่งที่พบ:**
  - `src/engine.js:24138-24140` (V240 Assassination Retaliation)
  - `src/engine.js:25783-25797` (V250 Dynasty War of Succession)
  - `src/engine.js:7766-7770`, `20695` (`setDiplomaticStatus` wrappers)
- **สาเหตุ (Root Cause):** ทั้ง V240 (ลอบสังหารตอบโต้) และ V250 (สงครามสืบราชสันตติวงศ์) เรียก `setDiplomaticStatus(..., 'War')` โดย **ไม่เรียก `canDeclareWar`** ทำให้ไม่ตรวจสถานะ `vassalOf`, `isExiled`, `Alliance`, หรือ `truceUntil` นอกจากนี้ V250 ยังไม่ตรวจเพดาน `activeWars < 6` และทั้งสองจุดไม่ได้ตรวจค่าคืนจาก `setDiplomaticStatus` (เช่น `{ blocked: true }` หรือ `undefined` เมื่อถูกเพดาน 6 สงครามบล็อกในบรรทัด 20695) จึง **บันทึกข่าวประกาศสงครามลง Chronicle ทั้งที่ไม่มีสงครามเกิดขึ้นจริง**
- **ผลกระทบ (Impact):** เกิดสงครามผิดเงื่อนไข (เช่น รัฐบริวารรบกับเจ้าอาณานิคมหรือพันธมิตรรบกันเองโดยไม่ผ่านเกณฑ์) และเกิด Chronicle หลอก (Phantom War News)
- **แนวทางแก้ไข (Fix Recommendation):** บังคับให้ V240/V250 ตรวจ `canDeclareWar(world, A, B)` และตรวจผลลัพธ์จาก `setDiplomaticStatus` (ยืนยันว่าเกิด `war` ใน `world.wars` จริง) ก่อนบันทึกข่าวสงครามลง Chronicle

### `W1R-08-06` — `formTargetedResistanceCoalitionV210` ดึงพันธมิตรของมหาอำนาจและรัฐที่ไร้ภัยคุกคามเข้าร่วมแนวร่วมต่อต้านโดยอัตโนมัติ
**ระดับความรุนแรง:** P2
- **ตำแหน่งที่พบ:**
  - `src/engine.js:14637-14643` (`formTargetedResistanceCoalitionV210`)
  - `src/engine.js:14817-14823` (`runLivingAlliancesAndResistanceCycleV210`)
- **สาเหตุ (Root Cause):** เมื่อ `runLivingAlliancesAndResistanceCycleV210` เรียก `formTargetedResistanceCoalitionV210(world, heg.id)` โดยไม่ส่ง `founderStateIds` ฟังก์ชันจะคัดเลือก 5 รัฐที่มี `gdpB < target.gdpB * 0.85` และเรียงตาม `threatPerception?.[targetHegemonId]` โดย **ไม่ตรวจว่าค่า `threatPerception` ต้องมากกว่าเกณฑ์ขั้นต่ำหรือไม่, ไม่กรองรัฐที่เป็น `Alliance` กับ `targetHegemonId`, ไม่กรอง `vassalOf`, และไม่ตรวจคะแนนความสัมพันธ์ (`rel.score`)**
- **ผลกระทบ (Impact):** พันธมิตรใกล้ชิดหรือประเทศราชของมหาอำนาจเป้าหมายอาจถูกดึงเข้า Anti-Hegemon Resistance Coalition ต่อต้านฝ่ายเดียวกันเองโดยไม่สมเหตุสมผล
- **แนวทางแก้ไข (Fix Recommendation):** เพิ่มตัวกรอง `s.vassalOf !== targetHegemonId`, `relOf(world, s.id, targetHegemonId).status !== 'Alliance'`, `rel.score < 55`, และ `(s.threatPerception?.[targetHegemonId] || 0) >= 35` ก่อนจัดตั้งหรือขยายแนวร่วม

### `W1R-08-07` — บัฟความสัมพันธ์ตั้งต้นของ `'TH'` (`score: 75`), การโอน GDP ไม่สมดุลใน `captureCity` และการรีเซ็ตความสัมพันธ์เป็น `38` ใน `endWarPeace`
**ระดับความรุนแรง:** P2
- **ตำแหน่งที่พบ:**
  - `src/engine.js:766-769` (`createInitialWorld`)
  - `src/engine.js:6241-6246` (`captureCity`)
  - `src/engine.js:6958-6959` (`endWarPeace`)
- **สาเหตุ (Root Cause):**
  1. ใน `createInitialWorld` (766-769) คู่ความสัมพันธ์ทั่วไปเริ่มที่ `score = 60` แต่คู่ที่มี `'TH'` ถูกตั้งเงื่อนไขพิเศษเป็น `score = 75` ทั้งหมด (แม้แต่กับ `'MM'` ที่เป็นคู่แข่งใน `rivalries`) สร้างเกราะกันชนทางการทูตให้ `'TH'` ตั้งแต่เริ่มเกม
  2. `captureCity` (6244-6246) หัก GDP ผู้แพ้ `70%` ของส่วนแบ่งเมือง แต่โอนให้ผู้ชนะ `50%` ทันทีแม้เมืองยังอยู่ในสถานะถูกยึดครอง (`isOccupied = true`) และมี `economy` ลดลง
  3. `endWarPeace` (6958-6959) รีเซ็ต `relations.score = 38` แบบตายตัวไม่ว่าสงครามจะจบด้วย White Peace, ค่าปฏิกรรม, หรือเจรจาประนีประนอม
- **ผลกระทบ (Impact):** `'TH'` ได้เปรียบด้านความสัมพันธ์เริ่มต้นเหนือรัฐอื่นโดยไร้เหตุผลเชิงระบบ ส่วนหลังสงครามและหลังยึดเมืองตัวเลขเศรษฐกิจ/ความสัมพันธ์ถูกตั้งค่าแบบแข็งทื่อ
- **แนวทางแก้ไข (Fix Recommendation):** ยกเลิกเงื่อนไข `a === 'TH' || b === 'TH'` ใน `createInitialWorld`; ผูกการเพิ่ม GDP ใน `captureCity` กับการผลิตจริงและความกลมกลืนของเมือง; และปรับ `relations.score` ใน `endWarPeace` ตามระดับความรุนแรงและผลลัพธ์ของสนธิสัญญา

### `W1R-08-08` — สนธิสัญญาสันติภาพ V230 ตัดสินผู้ชนะจากศักยภาพรวมแทนผลงานในสงคราม และ `CEASEFIRE` ลบสงครามโดยไม่ปิดสถานะผ่าน `endWarPeace`
**ระดับความรุนแรง:** P2
- **ตำแหน่งที่พบ:**
  - `src/engine.js:17313-17320` (`applyTreatyEffectsV230` — `PEACE_TREATY`)
  - `src/engine.js:17327-17346` (`applyTreatyEffectsV230` — `CEASEFIRE`)
  - `src/engine.js:2905-2906` (`setDiplomaticStatus`)
- **สาเหตุ (Root Cause):**
  1. ใน `PEACE_TREATY` (17314-17318) ระบบตัดสิน `winnerId` และ `loserId` จาก `calculateStateCombatPotential` ณ ปัจจุบัน (`diffRatio <= 0.15`) โดย **ไม่คำนึงถึงจำนวนเมืองที่ยึดครอง (`citiesCaptured`), ความสูญเสีย, หรือ `controlPct` ของแนวรบ** ทำให้รัฐที่ชนะในสนามรบแต่อำนาจรวมสูสีอาจไม่ได้รับการบันทึกเป็นผู้ชนะ
  2. ใน `CEASEFIRE` (17331) ระบบเรียก `setDiplomaticStatus(world, stA.id, stB.id, 'Truce')` ซึ่งไปทำ `world.wars.splice(existingWarIdx, 1)` ในบรรทัด 2906 ทำให้เรคคอร์ดสงครามถูกลบหายไปโดยไม่ผ่าน `endWarPeace` (ต่างจาก `PEACE_TREATY` ที่เก็บประวัติ `status = 'Ended'` และอัปเดต `yearStats.warsEnded`)
- **ผลกระทบ (Impact):** ประวัติศาสตร์สงคราม (`world.wars`, `yearStats.warsEnded`, `outcome`) บิดเบี้ยวเมื่อเทียบกับผลลัพธ์จริงในสนามรบ
- **แนวทางแก้ไข (Fix Recommendation):** คำนวณ War Score จากเมืองที่ยึดได้, ความสูญเสีย, และความได้เปรียบแนวรบเพื่อกำหนด `winnerId`/`loserId` ใน `PEACE_TREATY` และจัดการสถานะสงครามเมื่อทำ `CEASEFIRE` ให้สอดคล้องกับบันทึกสงครามและแนวรบ

---

## สรุปภาพรวมการตรวจสอบตามเกณฑ์ 3 แกนหลัก
| แกนหลัก | สถานะ | ประเด็นสำคัญ |
| :--- | :--- | :--- |
| **1. Strict Neutrality** | ⚠️ ยังไม่ผ่านสมบูรณ์ | พบ `playerStateId` ('TH') + `aiSandbox` พิเศษ (`W1R-08-01`), บัฟความสัมพันธ์ตั้งต้น `'TH'` = 75 (`W1R-08-07`), และความอสมมาตร Attacker vs Defender (`W1R-08-03`) |
| **2. Organic Emergence** | ⚠️ ยังไม่ผ่านสมบูรณ์ | พบการเสกกำลังพล/รถถังฟรีใน Coalition (`W1R-08-02`), ตัวจับเวลาตายตัว 24/180/270/360 วัน + เพดาน 6 สงคราม (`W1R-08-04`), และ Coalition ดึงพันธมิตร/รัฐไร้ภัยเข้าแนวร่วม (`W1R-08-06`) |
| **3. Pure Observer Autonomy** | ⚠️ ยังไม่ผ่านสมบูรณ์ | พบการข้าม `canDeclareWar` + ข่าวหลอกใน V240/V250 (`W1R-08-05`), ความลำเอียงตามลำดับคีย์รัฐ (`W1R-08-04`), และ `CEASEFIRE` ลบเรคคอร์ดสงคราม (`W1R-08-08`) |
