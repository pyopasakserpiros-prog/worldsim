# รายงานการตรวจสอบเชิงลึก รอบที่ 2 (Pass-2 Deep Forensic Re-Audit) — R2W1-10
## ข่าวกรอง ปฏิบัติการลับ ไซเบอร์ อวกาศ สงครามตัวแทน และการยกระดับนิวเคลียร์ (Intel, Covert Ops, Cyber, Space, Proxy Wars & Nuclear Escalation)

- **รหัสผู้ตรวจสอบ:** `R2W1-10`
- **เป้าหมายการตรวจสอบ:** World 2026 v2.7.1 (`/working_dir/c_e0709140ac013b10/world2026_dev/src/engine.js`, 41,564 บรรทัด)
- **โหมดการตรวจสอบ:** Read-Only Forensic Code Audit + Node.js Stress Testing (ไม่มีการแก้ไขไฟล์ใดๆ ใน `world2026_dev/`)
- **การคัดกรองซ้ำ (Deduplication):** ตรวจสอบเทียบกับ `W1_10_intel_covert_cyber_space_nuclear.md` (`W1-10-01`..`W1-10-11`) และ `W1R_10_intel_covert_cyber_space_nuclear.md` (`W1R-10-01`..`W1R-10-08`) แล้ว — รายงานฉบับนี้มีเฉพาะ **ข้อค้นพบใหม่ทั้งหมด 9 รายการ (`R2W1-10-01` ถึง `R2W1-10-09`)** พร้อมหลักฐานจากการรัน Node.js จริง

---

## สรุปภาพรวมความรุนแรง (Executive Summary)

| ระดับความรุนแรง | จำนวน | รหัสข้อค้นพบ |
|---|---:|---|
| **P0 (Critical)** | 0 | — |
| **P1 (High)** | 8 | `R2W1-10-01`, `R2W1-10-02`, `R2W1-10-03`, `R2W1-10-04`, `R2W1-10-05`, `R2W1-10-06`, `R2W1-10-07`, `R2W1-10-08` |
| **P2 (Medium)** | 1 | `R2W1-10-09` |
| **P3 (Low)** | 0 | — |
| **รวมทั้งหมด** | **9** | **8 P1, 1 P2** |

---

## รายละเอียดข้อค้นพบเชิงลึก (Verified New Forensic Findings)

### `R2W1-10-01` — หลักการป้องปรามนิวเคลียร์ (MAD) กลับหัว (Nuclear-vs-Nuclear ไร้แรงป้องปราม), ไม่มีระบบโจมตี/Second-Strike/Nuclear Winter และเพดานคะแนนหัวรบแบนราบ

**ระดับความรุนแรง:** P1

**ตำแหน่งโค้ดและฟังก์ชันที่เกี่ยวข้อง:**
- `runAutonomousStateAI` / `warDesire` — `src/engine.js` บรรทัด `7572`
- `evaluateAllyIntervention` — `src/engine.js` บรรทัด `11794`
- `getStateSummaryMetrics` — `src/engine.js` บรรทัด `4368–4370`
- `INITIAL_NUCLEAR_WARHEADS` — `src/engine.js` บรรทัด `4331`, `8342–8344`

**หลักฐานจาก Node.js Stress Test:**
1. **การคำนวณตัวคูณป้องปรามนิวเคลียร์ใน `warDesire` (`L7572`):**
   - สูตรในโค้ดคือ `if (B.nuclear && B.nuclear.warheads > 0 && !(A.nuclear && A.nuclear.warheads > 0)) d *= 0.3;`
   - ผลทดสอบ:
     - `Non-Nuclear (DE, 0) -> Nuclear (RU, 1750)`: ตัวคูณ `= 0.3` (ลดความอยากทำสงครามลง 70%)
     - `Nuclear (US, 1700) -> Nuclear (RU, 1750)`: ตัวคูณ **`= 1.0` (ลดลง 0% — ไม่มี MAD!)**
     - `Nuclear (IN, 172) -> Nuclear (PK, 170)`: ตัวคูณ **`= 1.0` (ลดลง 0%)**
2. **การประเมินการแทรกแซงของพันธมิตรใน `evaluateAllyIntervention` (`L11794`):**
   - ทดสอบให้ `DE` (พันธมิตร `US`) ประเมินการช่วย `US` รบกับ `RU`:
     - `RU = 1,750 หัวรบ`: `score = 44`, `riskOfEscalation = 78`, `willJoinWar = false`
     - `RU = 1 หัวรบ`: `score = 44`, `riskOfEscalation = 78`, `willJoinWar = false` (**เท่ากับ 1,750 หัวรบทุกประการ**)
     - `RU = 0 หัวรบ`: `score = 49`, `riskOfEscalation = 35`, `willJoinWar = true` (ต่างกันแค่ **5 คะแนนเต็ม 100** ระหว่างรบกับรัฐไร้นิวเคลียร์กับมหาอำนาจ 1,750 หัวรบ)
3. **เพดาน `militaryPowerScore` ใน `getStateSummaryMetrics` (`L4368–4370`):**
   - `Math.min(2500, res.state.nuclear.warheads * 8)` ตันที่ `312.5` หัวรบ ทำให้ `US (1,700)`, `RU (1,750)`, และ `CN (500)` ได้โบนัส `+2,500` เท่ากันหมด
4. **การตรวจสอบ Export และฟังก์ชันทั้งไฟล์ (`41,564` บรรทัด):**
   - ไม่พบฟังก์ชัน **Nuclear Strike (Tactical/Strategic)**, **Second-Strike / Triad / SLBM Survivability**, หรือ **Nuclear Winter / Fallout Domino Effects** ต่อ GDP โลก, ปริมาณอาหาร (`foodGrain`), หรือประชากรเมือง (`popM`) แม้แต่น้อย อาวุธนิวเคลียร์มีผลแค่เพิ่มตัวเลข `militaryPowerScore` และตัวคูณ `0.3` แบบผิดทิศ

**สาเหตุรากเหง้า (Root Cause):**
เงื่อนไข `!(A.nuclear && A.nuclear.warheads > 0)` ถูกเขียนขึ้นเพื่อห้ามรัฐไร้นิวเคลียร์บุกรัฐนิวเคลียร์ แต่กลับตัดผลป้องปรามออกทั้งหมดเมื่อทั้งสองฝ่ายมีนิวเคลียร์ (ตรงข้ามกับหลัก Mutually Assured Destruction อย่างสิ้นเชิง) ขณะเดียวกันระบบนิวเคลียร์ถูกออกแบบไว้เพียงระดับเมทริกซ์คะแนนและ DEFCON เชิงสัญลักษณ์ โดยยังไม่มีกลไกการใช้อาวุธจริงและผลกระทบโดมิโนต่อระบบนิเวศ/เศรษฐกิจโลก

**แนวทางแก้ไข (Fix Recommendation):**
1. แก้สูตร MAD ใน `warDesire` (`L7572`) ให้แยก 3 กรณี: (ก) Non-Nuclear → Nuclear (`d *= 0.25`), (ข) Nuclear → Nuclear ที่มีขีดความสามารถ Second-Strike (`d *= 0.15` เว้นแต่ระดับความตึงเครียดวิกฤต), (ค) Nuclear → Non-Nuclear ที่ไม่มีพันธมิตรนิวเคลียร์คุ้มครอง (`d *= 1.0`).
2. เปลี่ยน `riskOfEscalation` ใน `evaluateAllyIntervention` (`L11794`) จาก binary (`> 0 ? 78 : 35`) เป็นฟังก์ชันลอการิทึมตามขนาดคลังหัวรบ (`35 + Math.min(60, Math.round(14 * Math.log10(warheads + 1) + 15))`) และเพิ่มน้ำหนักความเสี่ยงนิวเคลียร์ให้สมจริง
3. ใช้ฟังก์ชันลดทอนแบบลอการิทึมใน `getStateSummaryMetrics` แทนเพดานแข็ง `2500` และเพิ่มกลไก **Nuclear Escalation Ladder** (Tactical Use → Second-Strike Retaliation → Regional Fallout / Global Nuclear Winter ที่ลด `foodGrain`, `gdpB`, และ `popM` ต่อเนื่องหลายปี) รวมถึงลบ key เก่า `EU: 290` (`L4331`) ที่ไม่มีรัฐ `EU` ในแผนที่ 60 ประเทศแล้ว

---

### `R2W1-10-02` — การรวมประเทศ (`executeStateUnification`) ลบคลังหัวรบนิวเคลียร์และฝูงดาวเทียมของรัฐที่ถูกผนวกหายวับ พร้อมทิ้ง Dangling References ในระบบข่าวกรองและสงครามตัวแทน

**ระดับความรุนแรง:** P1

**ตำแหน่งโค้ดและฟังก์ชันที่เกี่ยวข้อง:**
- `executeStateUnification` — `src/engine.js` บรรทัด `4457–4547`

**หลักฐานจาก Node.js Stress Test:**
ทดสอบเรียก `Engine.executeStateUnification(world, 'DE', 'FR', 'European Federation')` หลังจากสร้าง `executeCovertIntelOp(world, 'RU', 'FR', 'network_build')` และ `executeProxyWarOperation(world, 'RU', 'FR')`:
- ก่อนรวมประเทศ: `FR.nuclear.warheads = 290`, `FR.spaceProgram.reconSatellites = 14`, `DE.nuclear.warheads = 0`, `DE.spaceProgram.reconSatellites = 4`
- หลังรวมประเทศ (`uniOk: true`):
  - `DE.nuclear.warheads = 0` (**หัวรบนิวเคลียร์ฝรั่งเศส 290 ลูกหายสาบสูญ 100%!**)
  - `DE.spaceProgram.reconSatellites = 4` (**ดาวเทียมฝรั่งเศสทั้งหมดหายสาบสูญ 100%!**)
  - `danglingSpyKeys = 1` (key ที่มี `'FR'` ยังค้างอยู่ใน `world.spyNetworks`)
  - `danglingProxyOps = 1` (เรคคอร์ด `targetId: 'FR'` ยังค้างอยู่ใน `world.proxyOps`)

**สาเหตุรากเหง้า (Root Cause):**
`executeStateUnification` โอนย้ายเฉพาะ `gdpB`, `treasuryB`, เมือง, ค่ายทหาร, เรือบรรทุกเครื่องบิน, บริษัท และ NPC แต่ลืมโอนย้าย `stB.nuclear` (หัวรบ, `programProgress`, `cyberPower`), `stB.spaceProgram` (ดาวเทียมทุกประเภทและ `spaceTier`), และไม่ทำการ remap/cleanup อ้างอิงของ `stB.id` ใน `world.spyNetworks`, `world.intelligenceOps`, `world.proxyOps`, `world.undergroundV250.movements`, และ `world.assassinationV240.plots`

**แนวทางแก้ไข (Fix Recommendation):**
1. ใน `executeStateUnification` ให้รวม `stA.nuclear.warheads += stB.nuclear.warheads`, ตั้ง `programProgress = Math.max(...)`, และรวมจำนวนดาวเทียมใน `stA.spaceProgram` (พร้อมคำนวณ `intelBonusPct` / `missileAccuracyBonusPct` ใหม่)
2. เพิ่มขั้นตอน Remap/Cleanup อ้างอิง `stB.id -> stA.id` (หรือยุติรายการที่ชี้หาตัวเองหลังรวมรัฐ) ใน `world.spyNetworks`, `world.intelligenceOps`, `world.proxyOps`, `world.undergroundV250.movements`, และ `world.assassinationV240.plots`

---

### `R2W1-10-03` — เส้นเวลาการแพร่ขยายนิวเคลียร์ปี 2026 ไม่สมจริงแบบสุดขั้วสองด้าน: Breakout 0 → 12 หัวรบใน 90 วัน แต่ AI กลับแทบไม่เคยพัฒนาเลยใน 540 วัน

**ระดับความรุนแรง:** P1

**ตำแหน่งโค้ดและฟังก์ชันที่เกี่ยวข้อง:**
- `advanceNuclearProgram` — `src/engine.js` บรรทัด `4550–4582`
- `runAutonomousFullAgencyCycleV271` — `src/engine.js` บรรทัด `40903–40920`

**หลักฐานจาก Node.js Stress Test:**
1. **ความเร็ว Breakout เมื่อเรียก `advanceNuclearProgram` (`JP`, `treasuryB = 500`):**
   - เริ่มต้น: `warheads = 0`, `progress = 0`
   - ครั้งที่ 1: `warheads = 0`, `progress = 50`, `treasuryB = 445` (`-$55B`)
   - ครั้งที่ 2 (ห่างกันได้เร็วสุด 90 วันในลูป `t % 90 === 19`): `warheads = 12`, `progress = 100`, `treasuryB = 390`
   - ครั้งที่ 3: `warheads = 27`, `progress = 100`, `treasuryB = 335`
   - รัฐไร้นิวเคลียร์สามารถข้ามจาก 0% ไปมีหัวรบ ICBM พร้อมรบ **12 ลูกภายใน 90 วัน (3 เดือน)** และ **27 ลูกใน 180 วัน** ซึ่งขัดกับความเป็นจริงปี 2026 อย่างรุนแรง (ต้องใช้เวลาเสริมสมรรถนะ ย่อส่วนหัวรบ ทดสอบ และพัฒนาระบบนำส่งหลายปี)
2. **การทดสอบ Soak 540 วัน (1.5 ปี) และการบังคับวิกฤต 200 วัน:**
   - ในโลกเริ่มต้นมีรัฐไร้นิวเคลียร์ถึง **49 ประเทศ** ที่ผ่านเกณฑ์ `treasuryB >= 75 && gdpB >= 400` ตั้งแต่วันที่ 0 (รวมถึง `TH, SG, NZ, IE, SN`)
   - แต่หลังรัน `stepDay` ต่อเนื่อง **540 วัน** มีรัฐเกิดใหม่ทางนิวเคลียร์ **`newNucCount = 0`** (`initTotalWarheads = 4897 -> endTotalWarheads = 4897`)
   - แม้บังคับให้ `DE, JP, KR, IR` มี `treasuryB = 300` และติดสถานะ `Hostile` กับ `RU/CN/US` แล้วรันอีก **200 วัน** ก็ยังมีผลลัพธ์ `warheads = 0, progress = 0` ทั้ง 4 ประเทศ เพราะใน `L40912–40915` สุ่มหยิบแค่ 6 ครั้งจาก pool ใหญ่ ด้วยโอกาส `2.5%` ต่อไตรมาส (`t % 90 === 19`) และจำกัด `nucCount < 1`

**สาเหตุรากเหง้า (Root Cause):**
การออกแบบขาดโมเดลความก้าวหน้ารายไตรมาสแบบต่อเนื่องที่อิงขีดความสามารถจริง (เช่น ระดับอุตสาหกรรมนิวเคลียร์, แร่ยูเรเนียม, ระดับภัยคุกคามจากเพื่อนบ้านนิวเคลียร์, และการคว่ำบาตร IAEA) แต่กลับใช้ตัวคูณกระโดดทีละ `+50%` คู่กับ RNG โอกาสต่ำมาก (`0.025`) ทำให้ระบบกลายเป็น "ไม่ขยับเลยเป็นปี หรือถ้าติดก็กระโดดมีหัวรบ 12 ลูกใน 3 เดือน"

**แนวทางแก้ไข (Fix Recommendation):**
1. แยกขั้นตอนพัฒนาเป็น 4 ระยะต่อเนื่อง (`Enrichment 0–40%` → `Weaponization 40–75%` → `Nuclear Test 75–95%` → `Delivery/Deployment 95–100%`) โดยแต่ละไตรมาสคืบหน้า `+5%` ถึง `+12%` ตามเทคโนโลยี/งบประมาณ/แร่ยูเรเนียม (ใช้เวลาเฉลี่ย 2.5–5 ปีสำหรับรัฐเทคโนโลยีสูง และ 6–10 ปีสำหรับรัฐกำลังพัฒนา)
2. เปลี่ยนเงื่อนไข `runAutonomousFullAgencyCycleV271` จากสุ่ม 2.5% แบบหยาบ ให้ขับเคลื่อนจาก **Threat Perception** จริง (เช่น ถูกคู่แข่งนิวเคลียร์ข่มขู่/ทำสงคราม หรือพันธมิตรนิวเคลียร์ถอนร่มคุ้มครอง) และเพิ่มการตรวจจับข่าวกรอง/การคว่ำบาตรระหว่างขั้นตอนเสริมสมรรถนะ

---

### `R2W1-10-04` — โดเมนอวกาศไร้ระบบ ASAT/Kessler Syndrome 100%, ดาวเทียม 2 ประเภทเป็น Dead State และ `launchSatelliteMission` ไม่ตรวจ Whitelist ทำให้เกิด Key ขยะใน `spaceProgram`

**ระดับความรุนแรง:** P1

**ตำแหน่งโค้ดและฟังก์ชันที่เกี่ยวข้อง:**
- `ensureStateDeepProfileV170` — `src/engine.js` บรรทัด `8493–8505`
- `launchSatelliteMission` — `src/engine.js` บรรทัด `9808–9847`

**หลักฐานจาก Node.js Stress Test:**
1. **การทดสอบสงครามเบ็ดเสร็จ (`Total War`, `escalationLevel = 5`) ระหว่าง `US` กับ `CN` นาน 180 วัน:**
   - `US` ก่อน/หลัง 180 วัน: `recon=14, comms=18, nav=24, weather=8, earlyWarning=10` (**รอด 74/74 ดวง = 100%**)
   - `CN` ก่อน/หลัง 180 วัน: `recon=14, comms=18, nav=24, weather=8, earlyWarning=10` (**รอด 74/74 ดวง = 100%**)
   - ไม่มีการยิงทำลายดาวเทียม (ASAT), ไม่มีการรบกวนสัญญาณ (EW/Jamming), ไม่มีขยะอวกาศ/Kessler Syndrome, ไม่มีค่าบำรุงรักษาวงโคจร และไม่มีการเสื่อมสภาพตามอายุ
2. **Dead State ของดาวเทียม 2 ประเภท:**
   - `weatherSatellites` และ `earlyWarningSatellites` ถูกสร้างใน `L8497–8498` แต่ไม่เคยถูกอ่านในระบบเตือนภัยนิวเคลียร์ สภาพอากาศ หรือภัยพิบัติใดๆ ใน `engine.js`
3. **ช่องโหว่ Key Pollution ใน `launchSatelliteMission` (`L9808–9847`):**
   - เมื่อเรียก `Engine.launchSatelliteMission(w, 'US', 'Comms')`, `'Navigation'`, `'Recon'`:
     - `commsSatellites` คงเดิมที่ `18`, `navSatellites` คงเดิมที่ `24`, `reconSatellites` คงเดิมที่ `10`
     - แต่เกิดคีย์ขยะใหม่ใน `st.spaceProgram`: **`Comms: 2`, `Navigation: 2`, `Recon: 2`** ขณะที่หักเงิน `$12B` และบวก `intelBonusPct` / `missileAccuracyBonusPct` ขึ้นไปเป็น `28%` / `24%` ตามปกติ!

**สาเหตุรากเหง้า (Root Cause):**
`launchSatelliteMission` ใช้ `sp[satType] = (sp[satType] || 0) + 2` โดยไม่มีการ map/validate ชื่อคีย์ให้ตรงกับสคีมา (`reconSatellites`, `commsSatellites`, `navSatellites`, `weatherSatellites`, `earlyWarningSatellites`) และระบบอวกาศถูกสร้างเป็นเพียงตัวบวกบัฟแบบทางเดียว (One-Way Stat Inflation) ไม่มีกลไกการต่อต้านอวกาศ (Counter-Space) หรือวงจรเสื่อมสภาพ

**แนวทางแก้ไข (Fix Recommendation):**
1. เพิ่ม Whitelist / Alias Map ใน `launchSatelliteMission` (`comms -> commsSatellites`, `recon -> reconSatellites`, `nav -> navSatellites`, `weather -> weatherSatellites`, `earlyWarning -> earlyWarningSatellites`) และปฏิเสธค่าที่ไม่รู้จัก
2. เพิ่มปฏิบัติการ **ASAT / Counter-Space** ในสงครามระดับสูง (`escalationLevel >= 3`) ที่ทำลาย/รบกวนดาวเทียมคู่ต่อสู้ พร้อมตัวแปรระดับโลก `world.spaceDebrisIndex` (0–100): หากการยิง ASAT สะสมจน `spaceDebrisIndex >= 70` ให้เกิด **Kessler Syndrome** ที่ทำลายดาวเทียมของ *ทุกชาติ* แบบสุ่ม เพิ่มต้นทุนการส่งจรวด และลด `mr.communications` / `mr.intelligence` ทั่วโลก
3. เชื่อม `earlyWarningSatellites` เข้ากับโอกาสตรวจจับการปล่อยขีปนาวุธ/นิวเคลียร์ล่วงหน้า และเชื่อม `weatherSatellites` เข้ากับการลดความเสียหายภัยพิบัติและเพิ่มผลผลิตเกษตร

---

### `R2W1-10-05` — สงครามไซเบอร์: `cyberPower` แช่แข็งตลอดเกม ไร้ระบบระบุตัวผู้ก่อเหตุ (Attribution)/การตอบโต้ และไม่กระทบ GDP/โครงสร้างพื้นฐาน/พลังงานแม้แต่น้อย

**ระดับความรุนแรง:** P1

**ตำแหน่งโค้ดและฟังก์ชันที่เกี่ยวข้อง:**
- `ensureStateParliamentAndStrategicStatus` — `src/engine.js` บรรทัด `4357`
- `executeCyberWarfareOp` — `src/engine.js` บรรทัด `4600–4622`

**หลักฐานจาก Node.js Stress Test:**
1. **`cyberPower` แช่แข็งถาวร:**
   - ปรับ `RU.industrialProfile.semiconductors = 99` และ `RU.educationIndex = 99` แล้วรัน `stepDay` นาน 90 วัน
   - ผลลัพธ์: `RU.nuclear.cyberPower` คงเดิมที่ **`65 -> 65`** (ไม่เคยอัปเดตตามเทคโนโลยีหรือการศึกษา)
2. **การระดมโจมตีไซเบอร์ 10 ครั้งรวด (`RU -> US`):**
   - `campReadinessAvg`: ลดจาก `91.7 -> 30.0` (ร่วงลงถึงพื้นทันที)
   - `US.stability`: ลดจาก `84 -> 30`
   - `usGdpDelta`: **`0.00`** (ไม่กระทบ GDP แม้แต่เซนต์เดียว)
   - `capInfraBefore -> capInfraAfter`: **`90 -> 90`** (ไม่กระทบโครงสร้างพื้นฐาน/กริดไฟฟ้า/ธนาคารกลาง)
   - `US.relations.RU`: คงเดิมทุกฟิลด์ (`status: 'Peace'`, `score: 36`, `trust: 36`, `rivalryScore: 78`) — **ไม่มีการระบุตัวผู้ก่อเหตุ (Attribution) และไม่มีการตอบโต้ทางไซเบอร์/คว่ำบาตร/การทูตใดๆ**
   - `world.cyberOps.length`: **`0`** (ไม่มีการบันทึกประวัติการโจมตี)

**สาเหตุรากเหง้า (Root Cause):**
`cyberPower` ถูกคำนวณครั้งเดียวตอนสร้างอ็อบเจกต์ `st.nuclear` (`L4357`) และไม่เคยมีสูตรอัปเดตรายเดือน ส่วน `executeCyberWarfareOp` ลดเพียง `camp.readiness` และ `def.stability` โดยตัดขาดจากระบบเศรษฐกิจ โครงสร้างพื้นฐาน ระบบระบุตัวตน (Forensic Attribution) และลูปการตอบโต้ (Cyber Retaliation Spiral)

**แนวทางแก้ไข (Fix Recommendation):**
1. อัปเดต `st.nuclear.cyberPower` รายเดือนจาก `semiconductors`, `educationIndex`, `rndBudgetB`, และระดับ `counterIntelLevel`
2. เพิ่มประเภทเป้าหมายใน `executeCyberWarfareOp` (`military_c4isr`, `power_grid`, `financial_system`, `industrial_espionage`) ที่มีผลจริงต่อ `cities[i].infrastructure`, `gdpB` ระยะสั้น, และ `energyIndustry`
3. เพิ่มระบบ **Forensic Attribution Roll** (อิง `defender.cyberPower + defender.counterIntelLevel - attacker.cyberPower`) พร้อมบันทึกเข้า `world.cyberOps` และหากระบุตัวผู้ก่อเหตุได้ ให้ลดความสัมพันธ์ เปิดทางให้ฝ่ายถูกโจมตี **ตอบโต้ด้วยไซเบอร์ (Retaliatory Cyber Strike)** หรือคว่ำบาตรจนเกิด Cyber Escalation Spiral ที่สมจริง

---

### `R2W1-10-06` — ระบบสงครามตัวแทนและกลุ่มแบ่งแยกดินแดนแยกขาดกันโดยสิ้นเชิง: `executeProxyWarOperation` ปั่นหัวรัฐมนตรีทั้งคณะและแยกประเทศทันที ส่วน `undergroundV250` แจกบัฟสปอนเซอร์ฟรี $0/เดือน แม้ผู้สนับสนุนจะลี้ภัย ล้มละลาย หรือเป็นพันธมิตรแล้ว

**ระดับความรุนแรง:** P1

**ตำแหน่งโค้ดและฟังก์ชันที่เกี่ยวข้อง:**
- `executeProxyWarOperation` — `src/engine.js` บรรทัด `4184–4245`
- `computeMovementDeltaStrengthV250` — `src/engine.js` บรรทัด `27136`
- `spawnMovementV250` — `src/engine.js` บรรทัด `27277`
- `runMovementMonthV250` — `src/engine.js` บรรทัด `28007`, `28019–28044`

**หลักฐานจาก Node.js Stress Test:**
1. **`executeProxyWarOperation(world, 'CN', 'TH')` เมื่อ `TH.stability = 40` (`<= 42`):**
   - `statesCount`: พุ่งจาก **`60 -> 61` ทันทีใน 1 คลิก/1 คำสั่ง** (แยกประเทศทันทีโดยไม่มีการทอยต้านทานหรือ counter-intel check)
   - `corruptedCabinetCount`: **99 คน** ในไทย (รวมถึงรัฐมนตรีและนายพลที่ภักดีระดับ `loyalty: 79–82`) ถูกยัดข้อความ `humanThought = 'ได้รับเงินทุนและอาวุธลับจากต่างชาติ...'` พร้อมกันทั้งประเทศ เพราะลูป `L4201–4210` วนทุก NPC ที่ไม่ใช่ `HEAD_OF_STATE`
   - `TH.relations.CN`: คงเดิมที่ **`status: 'Peace'`, `score: 75`, `strategicPartnership: true`, `tier20: 'partner'`** (ไร้ผลกระทบทางการทูต 100%)
   - `TH.underground.foreignSponsorId`: ยังเป็น **`null`** (ไม่เชื่อมกับระบบ `undergroundV250` เลย)
2. **การทดสอบ `undergroundV250` นาน 180 วัน โดยตั้งผู้สนับสนุน `CN` ให้ลี้ภัย (`isExiled: true`), ล้มละลาย (`treasuryB: -500`), และเป็นพันธมิตร (`Alliance`, `score: 95`) กับ `MM`:**
   - ผลลัพธ์หลัง 180 วัน:
     - `MOV_TEST_1.strength` เพิ่มจาก **`30 -> 36.62`** (รับบัฟ `+1.2/เดือน` จาก `mov.sponsorId` ทุกเดือนต่อเนื่อง)
     - `MOV_TEST_1.sponsorId` ยังเป็น **`'CN'`** (ไม่เคยถูกยกเลิกแม้ `CN` ลี้ภัยและเป็นพันธมิตรกับ `MM`)
     - ต้นทุนที่ `CN` จ่ายให้กลุ่มแบ่งแยกดินแดน: **`$0/เดือน`** (`cnTreasDelta = +375.7`)
   - และในโค้ดเปิดโปงสปอนเซอร์ (`L28019–28044`): เมื่อถูกจับได้ (4%/เดือน) โค้ดลดแค่ `rel.score -= 15` แต่ **ไม่ล้าง `mov.sponsorId`** และ **ไม่เรียก `syncDiplomaticTierV200`** ทำให้ความสัมพันธ์อาจร่วงถึง 0 แต่ `status` ยังค้างเป็น `'Peace'` หรือ `'Alliance'`

**สาเหตุรากเหง้า (Root Cause):**
ระบบ `executeProxyWarOperation` (ยุคแรก) และระบบ `undergroundV250` (v2.5.0) ถูกสร้างซ้อนกันโดยไม่ได้รวมเป็นท่อเดียวกัน (Unified Pipeline) และใน `undergroundV250` ไม่มีการตรวจสอบสถานะมีชีวิต/การเงิน/ความสัมพันธ์ของผู้สนับสนุน (`sponsorId`) หรือหักงบประมาณสนับสนุนรายเดือน

**แนวทางแก้ไข (Fix Recommendation):**
1. เชื่อม `executeProxyWarOperation` ให้ส่งทุนและอาวุธเข้า `undergroundV250` (`registerMovementProxyOpV250`) แทนการลูปลด loyalty ของ NPC ทั้งคณะรัฐมนตรี และลบการบังคับแยกประเทศทันทีที่ `stability <= 42` (`L4236–4242`) ให้ไปผ่านเงื่อนไขการสะสมกำลังและการเจรจา/แยกตัวของ `undergroundV250`
2. ใน `runMovementMonthV250` ให้ตรวจสอบทุกเดือนว่า `spSt = world.states[mov.sponsorId]` ยังไม่ `isExiled`, มี `treasuryB >= 5`, และไม่ได้เป็น `Alliance`/`Peace (score >= 65)` กับ `st` พร้อมหักค่าใช้จ่ายสนับสนุนรายเดือน (`$1.5B–$4B/เดือน`); หากไม่ผ่านเงื่อนไขให้ตัด `mov.sponsorId = null`
3. เมื่อสปอนเซอร์ถูกเปิดโปง (`L28019–28044`) ให้เรียก `syncDiplomaticTierV200` เพื่ออัปเดตสถานะความสัมพันธ์จริง และให้โอกาสผู้สนับสนุนถอนตัวหรือถูกตอบโต้ทางการทูต

---

### `R2W1-10-07` — ไร้ระบบงบประมาณข่าวกรอง, บั๊ก `mr.intelligence` ถูกลบทับทุก 15 วัน, การตรวจจับข่าวกรองทหารไม่สน `counterIntelLevel`, และ AI สงครามข้ามผ่าน Fog-of-War (`getNonOmniscientAssessment`)

**ระดับความรุนแรง:** P1

**ตำแหน่งโค้ดและฟังก์ชันที่เกี่ยวข้อง:**
- `budgetAllocation` — `src/engine.js` บรรทัด `3217`, `3501`, `9249`, `33945`
- `updateMilitaryReadiness` — `src/engine.js` บรรทัด `9716`
- `executeMilitaryIntelOp` — `src/engine.js` บรรทัด `11646`, `11648–11653`
- `startDefectionV240` — `src/engine.js` บรรทัด `23616–23621`
- `getNonOmniscientAssessment` — `src/engine.js` บรรทัด `10862–10922`
- `warDesire` (`L7547`) และ `evaluateAllyIntervention` (`L11788–11789`)

**หลักฐานจาก Node.js Stress Test:**
1. **ไม่มีงบประมาณหน่วยข่าวกรอง:** `st.budgetAllocation` มีเพียง 4 หมวด (`military`, `infrastructure`, `education`, `logistics`) ไม่มีการจัดสรรงบหรือค่าบำรุงรักษาเครือข่ายสายลับ/ต่อต้านข่าวกรอง
2. **การลบทับ `mr.intelligence` ทุก 15 วัน (`L9716`):**
   - ทดสอบบนรัฐ `ME` (พื้นฐาน `mr.intelligence = 85`):
     - เรียก `executeMilitaryIntelOp(w, 'ME', 'US', 'signals_intelligence')` สำเร็จ → `mr.intelligence` เพิ่มเป็น **`88` (`+3`)**
     - รัน `stepDay` ไปอีก 16 วัน → `mr.intelligence` ถูกสูตร `L9716` (`clamp(Math.round(72 + satBonus + cyberPower * 0.15), 35, 99)`) **ลบทับกลับไปที่ `85` ทันที (`wipedOutBackToFormula: true`)**! ผลบวก/ลบจาก `executeMilitaryIntelOp` และ `startDefectionV240` จึงหายไปทุกครึ่งเดือน
3. **การตรวจจับ `executeMilitaryIntelOp` ไม่ใช้ `counterIntelLevel` (`L11646`):**
   - ทดสอบ Monte Carlo `n = 1,000` (seed เดียวกัน) ด้วย `humint_infiltration` บน `CN`:
     - `CN.counterIntelLevel = 10`: ถูกจับได้ **`805 / 1,000`**
     - `CN.counterIntelLevel = 99`: ถูกจับได้ **`805 / 1,000`** (**เท่ากันเป๊ะ 100%** เพราะโค้ดใช้แค่ `rng.chance(spec.detectRisk)`)
4. **AI สงครามข้ามผ่าน Fog-of-War & ค่าเริ่มต้น `intelSharing = 20` สำหรับคู่แข่ง:**
   - แม้คอมเมนต์ที่ `L10915` ระบุชัดว่า `AI decisions MUST use estimatedState!` แต่ทั้ง `warDesire` (`L7547`) และ `evaluateAllyIntervention` (`L11788–11789`) เรียกใช้พลังรบจริงแบบ Omniscient โดยตรง มีเพียงข้อความ NPC ที่ `L11034` เท่านั้นที่เรียก `getNonOmniscientAssessment`
   - ขณะเดียวกัน `US.relations.RU.intelSharing` มีค่าเริ่มต้น `20` (บวก `+4` ให้ `intelQuality` ใน `L10878`) ทั้งที่เป็นคู่แข่งระดับ `tense` (`score: 36`, `rivalryScore: 78`)

**สาเหตุรากเหง้า (Root Cause):**
`mr.intelligence` ถูกคำนวณใหม่แบบ Stateless Overwrite แทนที่จะเก็บตัวแปรโบนัส/ดีบัฟแยกต่างหาก (`mr.intelOpModifier`), สูตรตรวจจับของ `executeMilitaryIntelOp` ไม่ได้เชื่อมกับ `target.counterIntelLevel` และ `spyNet.networkStrength`, และระบบ Non-Omniscient Assessment ยังไม่ได้ถูกผูกเข้ากับท่อตัดสินใจทำสงครามจริงของ AI

**แนวทางแก้ไข (Fix Recommendation):**
1. แยกตัวแปร `mr.intelModifier` (ที่ค่อยๆ สลายตัวกลับสู่ 0 ตามเวลา) เพื่อเก็บผลจาก `executeMilitaryIntelOp` และ `startDefectionV240` แล้วค่อยนำมาบวกเข้ากับสูตรฐานที่ `L9716`
2. ผูกความเสี่ยงตรวจจับใน `executeMilitaryIntelOp` (`L11646`) เข้ากับ `target.counterIntelLevel`, `actor.militaryReadiness.intelligence`, และ `spyNet.networkStrength` พร้อมผูกค่าบำรุงรักษาเครือข่ายข่าวกรองและ `counterIntelLevel` เข้ากับงบประมาณรัฐ (หรือสัดส่วนของงบความมั่นคง)
3. เปลี่ยนให้ `warDesire` และ `evaluateAllyIntervention` อ่านค่าพลังรบจาก `getNonOmniscientAssessment(...).estimatedState` และกำหนดค่าเริ่มต้น `intelSharing = 0` สำหรับรัฐที่ไม่ได้เป็น `Alliance` หรือ `strategicPartnership`

---

### `R2W1-10-08` — `setDiplomaticStatus` ลบทับฟิลด์ความสัมพันธ์ทั้งหมด 18 ฟิลด์ (รวม `intelSharing`, `rivalryScore`, `proxyLevel`, `tradeVolumeB`) และสร้างเรคคอร์ดสงครามแบบไม่สมบูรณ์

**ระดับความรุนแรง:** P1

**ตำแหน่งโค้ดและฟังก์ชันที่เกี่ยวข้อง:**
- `setDiplomaticStatus` — `src/engine.js` บรรทัด `2868–2910` (เฉพาะอย่างยิ่ง `L2875–2876` และ `L2885–2895`)
- ถูกเรียกใช้โดย `resolveAssassinationV240` (`L24139`) เมื่อเกิดการตอบโต้ด้วยสงครามจากการลอบสังหาร รวมถึงจุดเปลี่ยนสถานะการทูตอื่น

**หลักฐานจาก Node.js Stress Test:**
ตั้งค่า `US.relations.JP.intelSharing = 85`, `tradeDeal = true`, `militaryAccess = true` แล้วเรียก `Engine.setDiplomaticStatus(world, 'US', 'JP', 'Hostile')`:
- ผลลัพธ์ `world.states.US.relations.JP` หลังเรียกใช้:
  ```json
  { "status": "Hostile", "score": 25 }
  ```
- **ฟิลด์ความสัมพันธ์เชิงลึกทั้ง 18 ฟิลด์หายวับทั้งหมด** (`intelSharing`, `tradeVolumeB`, `militaryCoop`, `rivalryScore`, `proxyLevel`, `armsDependency`, `intelligenceActivity`, `tier20`, `whyDiplomacy` ฯลฯ กลายเป็น `undefined`)
- ส่งผลต่อเนื่องใน Test 6D (`US -> RU` หลัง `setDiplomaticStatus(..., 'War')`): `US.relations.RU.intelSharing` กลายเป็น `undefined` และอ็อบเจกต์สงครามที่ push เข้า `world.wars` (`L2886–2895`) ไม่มี `escalationLevel`, `warGoals`, `attackerLosses`, หรือ `defenderLosses`

**สาเหตุรากเหง้า (Root Cause):**
`L2875–2876` เขียนทับอ็อบเจกต์ใหม่ทั้งก้อน (`stA.relations[stateBId] = { status: newStatus, score: ... }`) แทนที่จะอัปเดตเฉพาะฟิลด์ที่เปลี่ยนแบบ preserve existing properties (`{ ...(stA.relations[stateBId] || {}), status: newStatus, score: ... }`)

**แนวทางแก้ไข (Fix Recommendation):**
1. แก้ `L2875–2876` ให้รักษาฟิลด์เดิมไว้ทั้งหมด (`Object.assign`) และปรับเฉพาะค่าที่สัมพันธ์กับสถานะใหม่ (เช่น ถ้าเป็น `'War'` หรือ `'Hostile'` ให้รีเซ็ต `intelSharing = 0`, `militaryCoop = 0`, `strategicPartnership = false`) พร้อมเรียก `syncDiplomaticTierV200`
2. เมื่อ `newStatus === 'War'` ให้เรียก `ensureWarEscalationAndObjectives` เพื่อสร้างโครงสร้างสงครามที่สมบูรณ์ (`escalationLevel`, `warGoals`, ฯลฯ) และตรวจสอบ `!stA.isExiled && !stB.isExiled` ก่อนประกาศสงคราม

---

### `R2W1-10-09` — ระบบลอบสังหาร: `plot.quality` เป็นค่าประดับ 100%, สูตร Seed ระบุตัวคนร้ายใช้แค่ `plot.id.length` ทำให้ผลซ้ำกันทั้งชุด, ไม่สน `counterIntelLevel` และรัฐประหารภายในอาจใส่ร้ายต่างชาติจนเปิดสงคราม

**ระดับความรุนแรง:** P2

**ตำแหน่งโค้ดและฟังก์ชันที่เกี่ยวข้อง:**
- `computeAssassinationSuccessPV240` — `src/engine.js` บรรทัด `23837–23867`
- `rollAssassinationAttributionV240` — `src/engine.js` บรรทัด `23869–23900`
- `runAssassinationCycleV240` — `src/engine.js` บรรทัด `24304`

**หลักฐานจาก Node.js Stress Test:**
1. **`plot.quality` ไม่มีผลต่อโอกาสสำเร็จ (`computeAssassinationSuccessPV240`):**
   - ทดสอบแผนลอบสังหารผู้นำ `RU` โดย `US`:
     - `quality = 5`: `prob = 0.21`
     - `quality = 99`: `prob = 0.21` (**เท่ากัน 100%!**)
   - การสะสม `p.quality` ทุก 13 วันใน `runAssassinationCycleV240` (`L24304`) จึงไม่มีผลจริงต่อการลอบสังหารเลย
2. **บั๊ก `String(plot.id).length * 919` และไม่ใช้ `counterIntelLevel` ใน `rollAssassinationAttributionV240` (`L23870`):**
   - ทดสอบ `n = 1,000` (`PLOT_0` ถึง `PLOT_999`, seed `7001`):
     - `CI = 10`: `{ TRUE_SPONSOR: 910, UNKNOWN: 90 }`
     - `CI = 99`: `{ TRUE_SPONSOR: 910, UNKNOWN: 90 }` (**เท่ากัน 100%!**)
   - สาเหตุที่สัดส่วนเพี้ยนจาก `45% / 20% / 35%` ไปเป็น `910 / 0 / 90` คือ `L23870` นำเฉพาะ **ความยาวตัวอักษร** ของ `plot.id` (`length = 6, 7, 8`) มาคูณ `919` เป็น seed ทำให้แผนที่มีความยาว ID เท่ากันทั้งหมด (`PLOT_100`..`PLOT_999` จำนวน 900 แผน) ได้ผลลัพธ์การสืบสวนเหมือนกันเป๊ะทุกแผนเมื่อไม่ส่ง `rngInstance`
3. **`DOMESTIC_COUP_PLOT` เข้าเงื่อนไข `FALSE_FLAG` ต่างชาติ (`L23881–23895`):**
   - เมื่อ `resolveAssassinationV240` ส่ง `rngInstance` เข้ามา การทอย `u` ในช่วง `[0.45, 0.65)` (โอกาส 20%) ไม่ได้กัน `plot.kind === 'DOMESTIC_COUP_PLOT'` ออกจากกิ่ง `FALSE_FLAG` ส่งผลให้เหตุลอบสังหารจากรัฐประหารภายในประเทศมีโอกาส 20% ที่จะใส่ร้ายคู่แข่งต่างชาติ (หรือ fallback `'US'`) และนำไปสู่การคว่ำบาตร สงคราม หรือแผนลอบสังหารล้างแค้นข้ามชาติ

**สาเหตุรากเหง้า (Root Cause):**
`computeAssassinationSuccessPV240` ลืมนำ `plot.quality` เข้าสมการ, `rollAssassinationAttributionV240` ใช้ `String(plot.id).length` แทนการ hash ตัวอักษรจริงของ `plot.id`, ไม่นำ `victimState.counterIntelLevel` มาปรับความน่าจะเป็น `TRUE_SPONSOR`/`UNKNOWN`, และไม่แยกตรรกะของ `DOMESTIC_COUP_PLOT` ออกจาก `FOREIGN_OP`

**แนวทางแก้ไข (Fix Recommendation):**
1. นำ `plot.quality` เข้าไปปรับโอกาสสำเร็จใน `computeAssassinationSuccessPV240` (เช่น `baseP += ((plot.quality || 50) - 50) * 0.004`)
2. เปลี่ยนการคำนวณ seed ที่ `L23870` ให้ hash ค่า `charCodeAt` ของ `plot.id` ทั้งสตริง (ไม่ใช่ `.length`) และปรับโอกาส `TRUE_SPONSOR` ให้แปรผันตาม `victimState.counterIntelLevel`
3. หาก `plot.kind === 'DOMESTIC_COUP_PLOT'` ให้ข้ามกิ่ง `FALSE_FLAG` ต่างชาติ (ให้สืบเจอผู้บงการในประเทศ `DOMESTIC_FACTION` หรือ `UNKNOWN` เท่านั้น เว้นแต่มีหลักฐานสปอนเซอร์ต่างชาติจริง)

---

## การยืนยันความสมบูรณ์ Read-Only
- ตรวจสอบไฟล์ทั้งหมดใน `/working_dir/c_e0709140ac013b10/world2026_dev/`: **ไม่มีการแก้ไข เพิ่ม หรือลบไฟล์ใดๆ**
- สคริปต์ทดสอบ Node.js ทั้งหมดรันและจัดเก็บแยกอยู่ใน sandbox `/working_dir/c_89f624d06f7525bf/` เท่านั้น
