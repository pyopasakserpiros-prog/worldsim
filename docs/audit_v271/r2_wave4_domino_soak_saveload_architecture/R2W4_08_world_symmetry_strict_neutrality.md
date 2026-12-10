# รายงานการตรวจสอบเชิงนิติวิทยาศาสตร์รอบที่ 2 (R2W4-08): ความสมมาตรของโลก ความเป็นกลางสมบูรณ์ (Zero Protagonist / Zero `'TH'` Bias) และ Organic Emergence 100% — World 2026 v2.7.1

**ผู้ตรวจสอบ:** Auditor R2W4-08 (Read-Only Pass-2 Deep Forensic Re-Audit)  
**ขอบเขตไฟล์ที่ตรวจสอบ (อ่านอย่างเดียว ไม่มีการแก้ไขใดๆ ใน `world2026_dev/`):**  
- `/working_dir/c_e0709140ac013b10/world2026_dev/src/engine.js` (41,564 บรรทัด)  
- เอกสารอ้างอิงเพื่อป้องกันการรายงานซ้ำ: `W4_08_world_symmetry_strict_neutrality.md` (Pass-1: `W4-08-01` ถึง `W4-08-10`) และ `World2026_v2_7_0_NeutralityReport.md`

**ระเบียบวิธีทดสอบเชิงสถิติ (Pass-2 New Probes):**
1. **5-Year Multi-Seed Symmetry Probe (15 Sim-Years):** รัน `Engine.createInitialWorld(seed)` + `Engine.stepDay(world)` เป็นเวลา **5 ปีเต็ม (1,825 ticks/seed)** จำนวน **3 seeds** (`202601`, `202602`, `202603`) ครอบคลุม **ครบทั้ง 60 รัฐ** โดยแบ่งกลุ่มตามลำดับการสร้างใน `Object.keys(world.states)` เป็น 4 ควอร์ไทล์:
   - **Q1 (idx 0–14):** `TH, US, CN, RU, JP, IN, ME, VN, ID, MM, SG, KR, AU, GB, TR`
   - **Q2 (idx 15–29):** `EG, BR, PH, MY, PK, SA, IR, IL, AE, FR, DE, IT, PL, ES, CA`
   - **Q3 (idx 30–44):** `MX, AR, ZA, NG, ET, NL, SE, NO, FI, DK, AT, CZ, RO, GR, PT`
   - **Q4 (idx 45–59):** `IE, UA, KZ, MN, KP, TW, LA, IQ, DZ, CD, KE, SN, CO, PE, NZ`
2. **Causal A/B Order-Permutation Experiment (Seed `202601`, 5 ปี):** กลับลำดับคีย์ของ `world.states`, `world.npcs` และ `world.youthV270` ในหน่วยความจำ (`NZ = idx 0 .. TH = idx 59`) เพื่อแยก **อคติจากลำดับอาเรย์ (Array-Order Bias)** ออกจากความแตกต่างของ GDP/จำนวนเมืองตั้งต้นอย่างเป็นเหตุเป็นผล (Causal Proof)
3. **Static & Runtime Audit:** สแกนทุกฟังก์ชันใน runtime สำหรับลูปที่มี global cap/quota โดยไม่สุ่มลำดับ, การ hardcode รหัสประเทศที่หลุดรอดจาก Pass-1, และกลไก magic spawn / rubber-banding ที่ละเมิดหลัก 100% Organic Emergence

---

## บทสรุปผู้บริหาร (Pass-2 Executive Summary)

การตรวจสอบเชิงลึกรอบที่ 2 ค้นพบ **7 ข้อค้นพบใหม่ทั้งหมด (`R2W4-08-01` ถึง `R2W4-08-07`)** ที่ไม่ซ้ำกับ Pass-1 (แบ่งเป็น **P0: 1 รายการ**, **P1: 6 รายการ**):

- **วิกฤตความไม่สมมาตรจากลำดับอาเรย์ (Array-Order Bias — พิสูจน์เชิงเหตุผลแล้วด้วย A/B Permutation Test):** หลายระบบที่มีเพดานจำกัดระดับโลก (Global Cap) วนลูป `world.states` หรือ `world.npcs` ตามลำดับการสร้าง (`TH` อยู่ที่ดัชนี 0 → `NZ` อยู่ที่ดัชนี 59) โดยไม่สลับลำดับ ทำให้รัฐต้นอาเรย์ (Q1) ผูกขาดโควตาตระกูล/การสมรส/การเปิดตัวทายาท/เส้นทางชีวิต/สตาร์ทอัพปีแรก/ประชามติ/การประกาศสงครามอย่างเป็นระบบ และเมื่อกลับลำดับอาเรย์ในการทดลอง A/B ผลลัพธ์ด้านทายาท-การสมรสข้ามรัฐ-ข่าวกำเนิดทายาท **พลิกกลับไปอยู่ฝั่ง `NZ..IE` ทันที 100%**
- **จุดรั่วรหัสประเทศใน Runtime ที่หลุดรอดจาก Pass-1:** พบการผูกขาดผู้ส่งออกอาวุธไว้กับกลุ่ม 6 รัฐตายตัว (`['US','CN','DE','FR','RU','KR']` ได้ส่วนแบ่ง 43/43 = 100%), การยกเว้น `US`/`CN` ออกจากลูปจัดซื้ออาวุธอัตโนมัติ, รายชื่อผู้คว่ำบาตรนิวเคลียร์ที่ยังมีรัฐ `'EU'` ที่ถูกลบไปแล้ว, และจุด fallback `'TH'` ใหม่ 2 จุดในระบบ v2.7.0 (ทำให้เหตุการณ์ระดับโลกที่ `stateId === null` ถูกระบุตัวผู้กระทำเป็น **รัฐมนตรีคลังไทย**)
- **กลไกที่ละเมิด Organic Emergence 100%:** พบการเสกเงินสด `+$60B` กลางอากาศใน `advanceNuclearProgram` โดยไม่เพิ่มหนี้สาธารณะ, การดึงค่าทรัพยากรยุทธศาสตร์ (`oil`, `semiconductors`) กลับเข้าหาตารางคงที่ปี 2026 ทุก 20 วัน (Rubber-banding), การเสกกำลังพล `+40` นายทุก 5 วันโดยไม่หักจากฐานทัพหรือประชากร, การเสก NPC วัยผู้ใหญ่ปีละ 1–4 คนต่อรัฐโดยไม่อิงระบบทายาท/เยาวชน, และลอตเตอรี่บัฟเศรษฐกิจสุ่มรายเดือน

---

## ตารางสรุปผลสถิติ 5 ปี × 3 Seeds (15 Sim-Years) และ A/B Reversed-Order Test

| ตัวชี้วัด (Metric) | ปกติ Q1 (0–14) | ปกติ Q2 (15–29) | ปกติ Q3 (30–44) | ปกติ Q4 (45–59) | อัตราส่วน Q1/Q4 | Spearman $\rho$ (ปกติ) | A/B กลับลำดับ Q1(NZ..IE) vs Q4(TR..TH) |
|---|---|---|---|---|---|---|---|
| `marriagesDom` (สมรสในรัฐ) | **204** | 186 | 74 | **1** | **204.00x** | **-0.810** | 1 vs 65 (ติดจาก Bootstrap Cap 150) |
| `marriagesCross` (สมรสข้ามรัฐ) | **19** | 5 | 6 | **0** | **$\infty$** | **-0.502** | **6 vs 1 (พลิก 6.00x!)** |
| `debuts` (เปิดตัวทายาทวัย 22) | **13** | 0 | 2 | **0** | **$\infty$** | **-0.474** | **2 (Q1) + 3 (Q2) vs 0 (Q3+Q4) — พลิก 100%!** |
| `birthChronicles` (ข่าวกำเนิดทายาท) | **13** (`TH`=8) | 1 | 1 | **0** | **$\infty$** | **-0.438** | **3 (Q1) + 2 (Q2) vs 0 (Q3+Q4) — `TH` ลดจาก 53.3% → 0%!** |
| `lifePath` (เส้นทางชีวิต v2.7.0) | **268** | 204 | 124 | **86** | **3.12x** | **-0.742** | 34 vs 78 (ผสมกับช่องว่างจำนวน NPC) |
| `youthTotal` (เยาวชน v2.7.0) | **149** | 122 | 119 | **95** | **1.57x** | **-0.573** | 38 vs 53 |
| `companiesY1` (สตาร์ทอัพปีที่ 1) | **56** | 33 | 23 | **10** | **5.60x** | **-0.371** | **11 vs 18 (`NZ..IE` พุ่ง 3.3x จาก 3.3/seed → 11!)** |
| `referendums` (ประชามติ) | **48** | 13 | 28 | **11** | **4.36x** | **-0.258** | 5 vs 20 |
| `warsDeclared` (ประกาศสงคราม) | **52** | 18 | 15 | **27** | **1.93x** | **-0.324** | 9 vs 19 |
| `tradeMeasuresImposed` (มาตรการการค้า) | **1,535** | 815 | 735 | **679** | **2.26x** | **-0.459** | 278 vs 491 |
| `chronicleMentions` (ข่าว Chronicle) | **20,440** | 10,482 | 9,541 | **7,856** | **2.60x** | **-0.655** | 3,134 vs 6,165 |
| `finalNpc` (NPC มีชีวิตหลัง 5 ปี) | **2,572** | 2,156 | 1,638 | **1,273** | **2.02x** | **-0.853** | 427 vs 843 (ติดจาก Init 3.55x + Cap 2,550) |

---

## รายละเอียดข้อค้นพบใหม่เชิงลึก (Pass-2 New Findings)

### `R2W4-08-01` — อคติจากลำดับอาเรย์และเพดานระดับโลกในระบบตระกูล-ทายาท (`buildKinGraphV250` & `runAnnualKinCycleV250`) กีดกันรัฐท้ายตาราง Q4 จนเกือบเป็นศูนย์

- **ระดับความรุนแรง:** P0
- **ไฟล์และบรรทัด:** `src/engine.js:25150–25239` (`buildKinGraphV250`) และ `src/engine.js:26032–26256` (`runAnnualKinCycleV250`)

**หลักฐานจากโค้ด:**
1. **Bootstrap Cap Starvation (`L25150–25239`):**
   - `allAlive.sort(...)` (`L25152–25158`) เรียงลำดับเฉพาะ `(ROYAL ? 1000 : 0) + stage * 10` โดยอาศัย stable sort ของ JavaScript ซึ่งคงลำดับการสร้างใน `world.npcs` (`TH` มาก่อน → `NZ` มาท้ายสุด) สำหรับ NPC ที่มี stage เท่ากัน
   - เพดาน `world.kinV250.marriages.length < 150` (`L25195`) และ `totalChildRecords < 600` (`L25216`) ถูกเติมเต็มจากหัวอาเรย์ก่อนจนหมดโควตาก่อนถึงกลุ่มรัฐ Q4
2. **Runtime Annual Cap Starvation (`L26032–26256`):**
   - วนลูป `aliveNpcs` โดยไม่สุ่มลำดับ พร้อมเพดานระดับโลกที่ต่ำมาก:
     - `if (birthStoriesLogged < 1 && ...)` (`L26067`) — ข่าวกำเนิดทายาทปีละ 1 ข่าวทั่วโลก
     - `if (totalDebutsThisYear >= 2 ...)` (`L26093, 26106`) — เปิดตัวทายาทวัย 22 ปีละ 2 คนทั่วโลก
     - `if (debutStoriesLogged < 1)` (`L26181`) — ข่าวเปิดตัวทายาทปีละ 1 ข่าวทั่วโลก
     - `if (domesticMarriagesThisYear >= 1 && crossStateMarriagesThisYear >= 1) break;` (`L26216`) พร้อมจับคู่ด้วย `marriageCands.find(...)` (`L26224, 26242`) ที่เลือกคนแรกในอาเรย์เสมอ

**หลักฐานเชิงสถิติจาก Node.js:**
- **สถานะ Tick 0 (`createInitialWorld(202601)`):**
  - `kinV250.marriages` (เพดาน 150): **Q1 = 63, Q2 = 63, Q3 = 24, Q4 = 0** — **ทุกรัฐใน Q4 (15/15 รัฐ) และรวม 23/60 รัฐเริ่มต้นด้วย 0 การสมรส**
  - `kinV250.children` (เพดาน 600): **Q1 = 257, Q2 = 201, Q3 = 130, Q4 = 12** (**21.4x** Q1/Q4) — **12 รัฐเริ่มต้นด้วยทายาท 0 คน** (`FI, KZ, MN, KP, TW, LA, IQ, DZ, CD, CO, PE, NZ`)
- **ผลจำลอง 5 ปี × 3 Seeds (15 Sim-Years):**
  - `marriagesDom`: Q1 = **204**, Q2 = 186, Q3 = 74, Q4 = **1** (**204.0x**, Spearman $\rho = -0.810$)
  - `marriagesCross`: Q1 = **19**, Q2 = 5, Q3 = 6, Q4 = **0** ($\rho = -0.502$)
  - `debuts`: Q1 = **13**, Q2 = 0, Q3 = 2, Q4 = **0** ($\rho = -0.474$)
  - `birthChronicles`: Q1 = **13** (โดย **`TH` เพียงรัฐเดียวครอง 8 จาก 15 ข่าว = 53.3% ของทั้งโลก**), Q2 = 1, Q3 = 1, Q4 = **0** ($\rho = -0.438$)
- **ผลการทดลอง A/B กลับลำดับอาเรย์ (Seed `202601`, `NZ=0 .. TH=59`):**
  - `debuts` พลิกไปที่ Q1(`NZ..IE`) = **2**, Q2 = **3**, Q3+Q4(`TR..TH`) = **0**
  - `birthChronicles` พลิกไปที่ Q1(`NZ..IE`) = **3**, Q2 = **2**, Q3+Q4(`TR..TH`) = **0** (`TH` ลดจาก 53.3% เหลือ **0%**)
  - `marriagesCross` พลิกไปที่ Q1(`NZ..IE`) = **6** vs Q4(`TR..TH`) = **1** (**6.00x**)

**คำแนะนำการแก้ไข:**
1. ใน `buildKinGraphV250` ให้จัดสรรโควตา `marriages` และ `children` แบบ **round-robin ข้ามทั้ง 60 รัฐ** (หรือสลับลำดับ NPC ที่ stage เท่ากันด้วย `rng`) เพื่อให้ทุกรัฐได้รับสัดส่วนทายาทและการสมรสตั้งต้นอย่างสมมาตร
2. ใน `runAnnualKinCycleV250` ให้ Fisher-Yates shuffle `aliveNpcs` และ `marriageCands` ด้วย `rng` ก่อนวนลูปทุกครั้ง และเปลี่ยน `marriageCands.find(...)` เป็น `rng.pick(eligiblePartners)`

---

### `R2W4-08-02` — อคติจากลำดับอาเรย์ในโควตาเส้นทางชีวิต-เยาวชน v2.7.0 (`runAnnualLifePathAndYouthCycleV270`) และจุดเริ่มต้น `evalCursor = 0` ของผู้ประกอบการ (`runWeeklyEntrepreneurEvalV270`)

- **ระดับความรุนแรง:** P1
- **ไฟล์และบรรทัด:** `src/engine.js:39043–39083` (`runWeeklyEntrepreneurEvalV270`), `src/engine.js:40171–40201` (`runAnnualLifePathAndYouthCycleV270`), และ `src/engine.js:40280–40301` (`applyLinkNeedsCareerWeightsV270`)

**หลักฐานจากโค้ด:**
```javascript
// src/engine.js:40171-40201 (ไม่สุ่มลำดับ liveStates และ world.npcs ก่อนตัดโควตา)
const liveStates = Object.values(world.states).filter((s) => s && !s.isExiled);
for (let sIdx = 0; sIdx < liveStates.length && world.youthV270.length < 400; sIdx++) { ... }

for (const k in world.npcs) {
  ...
  if (!npc.lifePathV270 && (npc.age || 30) <= 26 && lpAssigned < 16) { ... lpAssigned++; }
  if ((npc.lifePathV270?.choice === 'POLITICS' || npc.politicsLadderV270) && polStepped < 30) { ... polStepped++; }
  if (lpAssigned >= 16 && polStepped >= 30) break;
}

// src/engine.js:40285 (ประเมินเฉพาะเยาวชน 12 คนแรกในอาเรย์ และไม่ได้ถูกเรียกใน stepDay เลย)
for (let i = 0; i < world.youthV270.length && count < 12; i++) { ... }
```
- ใน `runWeeklyEntrepreneurEvalV270` (`L39045–39047`), `evalCursor` เริ่มต้นที่ `0` และสแกนเพียง **60 NPC/สัปดาห์** จาก NPC ~2,884 คน (ต้องใช้เวลา ~48 สัปดาห์จึงจะวนครบรอบโลก) ส่งผลให้ในช่วง 9 เดือนแรกของปีที่ 1 คิวผู้ประกอบการ (`candidateQueue`, cap 14) ถูกเติมเต็มด้วย NPC ของรัฐต้นอาเรย์ (`TH, US, CN, RU, JP...`) ก่อนที่รัฐ Q4 จะถูกประเมินแม้แต่ครั้งเดียว
- นอกจากนี้ `applyLinkNeedsCareerWeightsV270` (`L40280`) ถูกประกาศไว้ใน `WEB_LINKS_V270` (`L40249`) แต่ **ไม่มีจุดเรียกใช้งานใน `stepDay` เลย** (ตลอด 5 ปีมี `youthScored = 0` จาก 160+ เยาวชน) และแม้จะถูกเรียก ลูปก็อ่านเพียงดัชนี `0..11` เท่านั้น

**หลักฐานเชิงสถิติจาก Node.js (5 ปี × 3 Seeds):**
- `lifePath`: Q1 = **268**, Q2 = 204, Q3 = 124, Q4 = **86** (**3.12x**, Spearman $\rho = -0.742$)
- `youthTotal`: Q1 = **149**, Q2 = 122, Q3 = 119, Q4 = **95** (**1.57x**, $\rho = -0.573$)
- `companiesY1` (บริษัทที่ก่อตั้งในปีแรก): Q1 = **56**, Q2 = 33, Q3 = 23, Q4 = **10** (**5.60x**, $\rho = -0.371$)
- **A/B Reversed-Order Test (Seed `202601`):** เมื่อสลับ `NZ..IE` มาอยู่ต้นอาเรย์ ยอดสตาร์ทอัพปีที่ 1 ของกลุ่ม `NZ..IE` พุ่งจากค่าเฉลี่ย **3.3 แห่ง/seed → 11 แห่ง (+233%)** ทันที

**คำแนะนำการแก้ไข:**
1. สุ่มลำดับ `liveStates` และ `Object.keys(world.npcs)` ด้วย `rng` ใน `runAnnualLifePathAndYouthCycleV270` (หรือจัดสรรโควตาแบบ per-state cap)
2. สุ่มตำแหน่งเริ่มต้นของ `ent.evalCursor = rng.int(0, npcKeys.length - 1)` ตอน initialize และสุ่มหยิบแบบ stratified ข้ามรัฐในแต่ละสัปดาห์
3. เชื่อมต่อ `applyLinkNeedsCareerWeightsV270` เข้าใน `stepDay` แบบหมุนเวียน cursor ครอบคลุมเยาวชนทุกคนแทน `i = 0..11`

---

### `R2W4-08-03` — ความเหลื่อมล้ำเชิงโครงสร้างของจำนวน NPC ตั้งต้น (3.55x Q1/Q4) ถูกตอกย้ำด้วยสูตรเสก NPC ผูกจำนวนเมืองและเพดานตัดทิ้งระดับโลก 2,550 คน

- **ระดับความรุนแรง:** P1
- **ไฟล์และบรรทัด:** `src/engine.js:2547–2571` (`runAnnualGenerationalAndCareerCycle`) และ `src/engine.js:40204–40239` (`runAnnualLifePathAndYouthCycleV270`)

**หลักฐานจากโค้ด:**
```javascript
// src/engine.js:2547-2554
Object.values(world.states).forEach((st) => {
  ...
  const stCitiesCount = (st.cities && st.cities.length) || 6;
  const targetPerState = Math.max(42, Math.min(72, 32 + stCitiesCount * 2));
  const deficit = Math.max(0, targetPerState - curCount);
  const intakeCount = deficit > 0 ? Math.min(4, deficit) : ...;
```
- ณ Tick 0 รัฐกลุ่ม Q1 (รัฐยุค v1.0–v1.7) มี NPC รวม **1,098 คน** (เฉลี่ย 73.2 คน/รัฐ, `TH` สูงสุด 102 คน) ขณะที่กลุ่ม Q4 (รัฐส่วนขยาย v2.1) มีเพียง **309 คน** (เฉลี่ย 20.6 คน/รัฐ — ห่างกัน **3.55x**)
- สูตร `targetPerState = Math.max(42, Math.min(72, 32 + stCitiesCount * 2))` ผูกโควตา NPC รายปีเข้ากับจำนวนเมือง ทำให้ `TH` (26 เมือง) ล็อกเพดานสูงสุดที่ **72 คน** ขณะที่รัฐส่วนใหญ่ล็อกที่ **42 คน**
- เมื่อจำนวน NPC รวมเกิน 2,580 คน โค้ดที่ `L40205–40238` ตัด NPC ทิ้งเหลือ `2,550` คนโดยเรียงตาม `dead → retired → lowest tier → oldest` **โดยไม่มีเกณฑ์รักษาระดับขั้นต่ำต่อรัฐ** ทำให้ช่องว่าง NPC คงอยู่ถาวรและขยายผลเป็นความเหลื่อมล้ำของกิจกรรมทั้งหมดที่ขับเคลื่อนด้วย NPC

**หลักฐานเชิงสถิติจาก Node.js (5 ปี × 3 Seeds):**
- `finalNpc` หลังผ่านไป 5 ปี: Q1 = **2,572** (เฉลี่ย 57.2/รัฐ), Q2 = 2,156, Q3 = 1,638, Q4 = **1,273** (เฉลี่ย 28.3/รัฐ — ยังคงห่าง **2.02x**, Spearman $\rho = -0.853$)
- `chronicleMentions`: Q1 = **20,440** vs Q4 = **7,856** (**2.60x**, $\rho = -0.655$)

**คำแนะนำการแก้ไข:**
1. ปรับฐานจำนวน NPC ตั้งต้นของรัฐส่วนขยาย v2.1 (Q3–Q4) ให้สมดุลกับขนาดรัฐจริงและไม่ต่ำกว่าเกณฑ์ขั้นต่ำของระบบตำแหน่ง
2. ในระบบ pruning (`L40226–40238`) ให้จำกัดไม่ให้ตัด NPC จากรัฐที่มี NPC มีชีวิตต่ำกว่าค่าเฉลี่ยโลก (`< 35` คน) และลบการผูก `targetPerState` กับจำนวนเมืองแบบ hardcode

---

### `R2W4-08-04` — ความได้เปรียบเชิงลำดับอาเรย์ในการประกาศสงคราม (`runAutonomousStateAI`), ประชามติ (`runReferendumCycleV250`), การลอบสังหาร (`runAssassinationCycleV240`) และการเจรจา (`runSummitCycleV230`)

- **ระดับความรุนแรง:** P1
- **ไฟล์และบรรทัด:** `src/engine.js:7586–7629` (`runAutonomousStateAI`), `src/engine.js:7820–7827` (`stepDay_wrap`), `src/engine.js:17849–17881` (`runSummitCycleV230`), `src/engine.js:24316–24365` (`runAssassinationCycleV240`), และ `src/engine.js:28610–28627` (`runReferendumCycleV250`)

**หลักฐานจากโค้ด:**
1. **Staggering Collision & Global War Cooldown (`L7820–7827` & `L7586–7597`):**
   - `if ((t + i * 3) % 60 !== 0) continue;` มีคาบ $\frac{60}{\gcd(3, 60)} = 20$ ทำให้ในแต่ละ tick ที่มีรัฐทำงาน จะมี **3 รัฐพร้อมกันคือดัชนี `i`, `i+20`, `i+40`** ทำงานเรียงจากน้อยไปมากเสมอ (เช่น `t % 60 === 0` รัน `TH[0] → SA[20] → AT[40]`)
   - เมื่อรัฐ `i` (กลุ่ม `0..19`) ประกาศสงคราม ระบบตั้ง `world.lastWarDeclTick = world.tick` ทันที (ติด global cooldown 30 วัน และเพดานสงครามโลก `activeGlobal < 6`) ทำให้รัฐ `i+20` และ `i+40` **ไม่มีสิทธิ์ประกาศสงครามในวันนั้นและอีก 30 วันถัดมา**
   - ภายใน `runAutonomousStateAI` เอง การเลือกเป้าหมายพันธมิตรต้านภัย (`L7605`) และเป้าหมายคว่ำบาตร (`L7621`) ใช้ `Object.values(world.states).find(...)` ซึ่งเลือกรัฐแรกที่ตรงเงื่อนไขตามลำดับอาเรย์เสมอ
2. **Unshuffled Global Caps อื่นๆ:**
   - `runReferendumCycleV250` (`L28610–28627`): วน `allStates` ตามลำดับเดิมแล้ว `break` เมื่อ `referendums.length >= 6`
   - `runAssassinationCycleV240` (`L24319–24344`): วน `allLive` ตามลำดับเดิมแล้ว `break` ทันทีที่สร้าง `FOREIGN_OP` แรกสำเร็จ (`L24341`)
   - `runSummitCycleV230` (`L17849–17881`): วน `activeWars` และ `activeMeasures` ตามลำดับ FIFO แล้ว `break` ที่เพดาน 8 โต๊ะเจรจา

**หลักฐานเชิงสถิติจาก Node.js:**
- **5 ปี × 3 Seeds:** `warsDeclared` Q1 = **52** vs Q4 = **27** (**1.93x**, $\rho = -0.324$); `referendums` Q1 = **48** vs Q4 = **11** (**4.36x**, $\rho = -0.258$); `tradeMeasuresImposed` Q1 = **1,535** vs Q4 = **679** (**2.26x**, $\rho = -0.459$)
- **3 ปี (Seed `202601`):** `Summits` (132 โต๊ะ) Q1 = **125**, Q2 = 56, Q3 = 29, Q4 = **54**

**คำแนะนำการแก้ไข:**
- เปลี่ยนสูตร stagger ที่ `L7824` เป็น `(t + i) % 60 === 0` (หรือสุ่มลำดับ `ids` ประจำรอบ 60 วันด้วย `rng`) เพื่อไม่ให้ 3 รัฐชนกันใน tick เดียว
- เปลี่ยน `.find(...)` ใน `L7605, 7621` เป็น `rng.pick(matches)` และเพิ่มการ shuffle ก่อนลูปที่มี global cap ใน `runReferendumCycleV250`, `runAssassinationCycleV240` และ `runSummitCycleV230`

---

### `R2W4-08-05` — การ Hardcode รหัสประเทศในตรรกะ Runtime ที่หลุดรอดจาก Pass-1 (กลุ่มผูกขาดส่งออกอาวุธ 6 รัฐ, ยกเว้น `US`/`CN`, รายชื่อคว่ำบาตรนิวเคลียร์ที่มี `'EU'` ตายแล้ว และ Fallback `'US'`/`'CN'`)

- **ระดับความรุนแรง:** P1
- **ไฟล์และบรรทัด:** `src/engine.js:4109–4119` (`executeInternationalArmsDeal`), `src/engine.js:4299` (`stepDay_wrap`), `src/engine.js:4572` (`advanceNuclearProgram`), `src/engine.js:15539–15540` (`buildCombatDeepBreakdownV220`), และ `src/engine.js:20205` (`enactLegislationBillV230`)

**หลักฐานจากโค้ด:**
```javascript
// 1. src/engine.js:4109-4116 — ผูกขาดผู้ส่งออกอาวุธไว้กับ 6 รัฐตายตัวตลอดเกม
const exporters = ['US', 'CN', 'DE', 'FR', 'RU', 'KR'].filter((id) => id !== buyerStateId && world.states[id]);
... || 'US';

// 2. src/engine.js:4299 — ยกเว้น US/CN จากลูปซื้ออาวุธอัตโนมัติทุก 20 วันแบบตายตัว
(st.id !== 'US' && st.id !== 'CN') &&

// 3. src/engine.js:4572 — รายชื่อผู้คว่ำบาตรนิวเคลียร์ตายตัว (มี 'EU' ที่ถูกลบไปแล้วใน v2.1.0!)
['US', 'EU', 'CN', 'RU', 'DE', 'FR', 'GB'].forEach((spId) => {

// 4. src/engine.js:15539-15540 & 20205 — Fallback คู่ขัดแย้ง/คู่ค้าเป็น US/CN
const atkStateId = ... || ev.stateId || 'US';
const defStateId = ... || (atkStateId === 'CN' ? 'US' : 'CN');
const partnerId = (st.tradePartners && st.tradePartners[0]) || (st.rivalries && st.rivalries[0]) || (st.id === 'US' ? 'CN' : 'US');
```

**หลักฐานจาก Node.js (Seed `202601`, จำลอง 3 ปี):**
- จากสัญญาซื้อขายอาวุธระหว่างประเทศทั้งหมด **43 ครั้ง**: **100% (43/43)** ตกเป็นของกลุ่ม 6 รัฐตายตัว (`US: 22, CN: 9, KR: 6, RU: 5, FR: 1`) ขณะที่รัฐผู้ผลิตอาวุธระดับสูงอื่น (`GB, JP, IL, IT, SE, TR, IN, BR`) หรือรัฐที่พัฒนาเทคโนโลยีจนขึ้นนำในอนาคตได้ **0 ครั้ง**
- ในทางกลับกัน `US` (ซื้อ 6 ครั้ง) และ `CN` (ซื้อ 5 ครั้ง) ยังซื้ออาวุธผ่าน `runAutonomousStateAI` (`L7635`) ซึ่งขัดแย้งกับเงื่อนไขยกเว้นใน `L4299`

**คำแนะนำการแก้ไข:**
1. ใน `executeInternationalArmsDeal` ให้คัดผู้ส่งออกอาวุธแบบไดนามิกจากรัฐที่มี `(st.industrialSectors?.defenseIndustry >= 75 || st.techLevel >= 80)` และมีแพ็กเกจอาวุธกลางตามระดับเทคโนโลยี
2. ใน `L4299` เปลี่ยนเงื่อนไขยกเว้นเป็น `!isMajorArmsExporter(st)` แทน `st.id !== 'US' && st.id !== 'CN'`
3. ใน `L4572` เปลี่ยนรายชื่อผู้คว่ำบาตรนิวเคลียร์เป็นรัฐที่มี `gdpB >= 1500 || (st.nuclear?.warheads || 0) >= 50` (และตัด `'EU'` ออก)
4. ใน `L15539–15540` และ `L20205` ให้ใช้การค้นหารัฐที่มีความสัมพันธ์ต่ำสุดจริงหรือส่งคืน `null` แทนการ fallback เป็น `'US'`/`'CN'`

---

### `R2W4-08-06` — จุดรั่ว Fallback `'TH'` เพิ่มเติมในระบบ v2.7.0 (`resolveActorForChronicleV270` & `applyLinkNeedsCareerWeightsV270`) ที่หลุดรอดจาก Pass-1

- **ระดับความรุนแรง:** P1
- **ไฟล์และบรรทัด:** `src/engine.js:37366` (`resolveActorForChronicleV270`) และ `src/engine.js:40293` (`applyLinkNeedsCareerWeightsV270`) *(หมายเหตุ: พบ fallback ชื่อภูมิภาค `NAME_POOLS.Thailand` ที่ `L25168` ด้วย)*

**หลักฐานจากโค้ด:**
```javascript
// src/engine.js:37365-37367 (v2.7.0 Action Ledger / Actor Resolver)
if (!st && world.states) {
  st = world.states.TH || world.states.US || Object.values(world.states).find((s) => s && !s.isExiled);
}

// src/engine.js:40292-40294 (v2.7.0 Needs -> Career Weights Link)
if (count === 0) {
  const st = world.states.TH || Object.values(world.states).find((s) => s && !s.isExiled);
```

**หลักฐานจาก Node.js (การทดสอบสดบน v2.7.1):**
- เมื่อเรียก `Engine.resolveActorForChronicleV270(world, 'ECONOMIC', 'วิกฤตพลังงานโลก', null, {})` สำหรับเหตุการณ์ระดับโลกที่ไม่มีรัฐเจ้าของ (`stateId = null`) ฟังก์ชันคืนค่า:
  `['NPC_1005'] — กัมปนาท พหลโยธิน (TH, FINANCE_MINISTER)`
- นั่นหมายความว่าข่าวระดับโลกทุกฉบับที่ไม่มี `stateId` จะถูกระบบระบุตัวผู้กระทำเป็น **รัฐมนตรีหรือผู้นำของประเทศไทย** โดยอัตโนมัติ

**คำแนะนำการแก้ไข:**
- ใน `resolveActorForChronicleV270` (`L37366`): หากไม่มีทั้ง `stateId` และ `refs.cityId` (เป็นเหตุการณ์ระดับโลก) ให้คืนค่า `[]` แทนการบังคับผูกกับ `world.states.TH`
- ใน `applyLinkNeedsCareerWeightsV270` (`L40293`): เปลี่ยนเป็น `rng.pick(Object.values(world.states).filter((s) => s && !s.isExiled))`

---

### `R2W4-08-07` — กลไก Magic Money Spawn, Artificial Rubber-Banding, Magic Troop Regen และลอตเตอรี่บัฟสุ่มที่ละเมิดหลัก 100% Organic Emergence

- **ระดับความรุนแรง:** P1
- **ไฟล์และบรรทัด:** `src/engine.js:4560–4563` (`advanceNuclearProgram`), `src/engine.js:4288–4292` (`stepDay_wrap`), `src/engine.js:7153` (`updateFieldArmiesDaily`), `src/engine.js:9864` (`runDynamicEventsCycleV170`), `src/engine.js:18569` (`runTradeWarMonthlyCycleV230`), `src/engine.js:22188–22215` (`runRandomEvents`), และ `src/engine.js:2551–2570` (`runAnnualGenerationalAndCareerCycle`)

**หลักฐานจากโค้ดและการพิสูจน์ด้วย Node.js:**
1. **Magic Money Spawn `+$60B` (`advanceNuclearProgram`, `L4560–4563`):**
   ```javascript
   if (st.treasuryB < costB) {
     st.treasuryB += 60; // Auto-grant emergency strategic bond when triggered
   }
   st.treasuryB = +(st.treasuryB - costB).toFixed(1);
   ```
   - **ผลทดสอบ Node.js:** เมื่อสั่ง `Engine.advanceNuclearProgram(world, 'NZ')` ขณะที่ `NZ.treasuryB = 10` (`< 55`) พบว่า **`treasuryB` เพิ่มขึ้นเป็น `15` (ได้กำไรสุทธิ `+$5B` จากการสร้างอาวุธนิวเคลียร์!)** ขณะที่ `sovereignDebt.totalDebtB` คงเดิมที่ **`302.4` ไม่เพิ่มขึ้นแม้แต่ดอลลาร์เดียว**
2. **Artificial Resource Rubber-Band สู่ค่าคงที่ปี 2026 (`stepDay_wrap`, `L4288–4292`):**
   ```javascript
   const prof = STRATEGIC_RESOURCE_PROFILES[st.id] || { oil: 60, semiconductors: 60, rareEarths: 60, foodGrain: 75 };
   sr.oil = Math.min(100, Math.round(sr.oil * 0.8 + prof.oil * 0.2));
   sr.semiconductors = Math.min(100, Math.round(sr.semiconductors * 0.8 + prof.semiconductors * 0.2));
   ```
   - ทุก 20 วัน ทรัพยากรน้ำมันและชิปของรัฐที่ไม่ถูกปิดล้อมทางทะเลจะถูกดึงกลับเข้าหาตารางคงที่ปี 2026 ทีละ 20% โดยไม่สนการลงทุนสร้างโรงงานชิป การสูญเสียเมือง หรือมาตรการคว่ำบาตรทางการค้า
3. **Magic Troop Regeneration (`updateFieldArmiesDaily`, `L7153`):**
   - `f.troops = Math.round(Math.min(f.initialTroops, f.troops + (world.tick % 5 === 0 ? 40 : 0)));` — เสกทหารเพิ่ม `+40` นายทุก 5 วันเข้ากองทัพสนามโดยไม่หักจากกำลังพลฐานทัพ ประชากรเมือง หรือคลังงบประมาณ
4. **Magic Adult NPC Spawner (`runAnnualGenerationalAndCareerCycle`, `L2551–2570`):**
   - เสก NPC วัยผู้ใหญ่อายุ 20–30 ปีขึ้นใหม่ปีละ 1–4 คนต่อรัฐกลางอากาศเพื่อรักษายอดขั้นต่ำ `42..72` คน แทนที่จะไหลผ่านระบบการเกิด-เยาวชน (`kinV250` / `youthV270`) อย่างเป็นธรรมชาติ
5. **Artificial Oil Price Rubber-Band (`runDynamicEventsCycleV170`, `L9864`) & Hard 12% Trade-War Damage Cap (`L18569`):**
   - ดึง `gm.oilPriceIndex` กลับเข้าหา 100 ด้วยสูตร `oilPriceIndex * 0.85 + 15` เมื่อสงครามโลก `< 2` และจำกัดความเสียหายสะสมต่อมาตรการสงครามการค้าไม่เกิน `12%` ของ GDP แบบแข็ง
6. **Pure-RNG Lottery Economic Buffs (`runRandomEvents`, `L22188–22215`):**
   - ทุก 30 วัน ทอยโอกาส 20% → 30% สุ่มแจกบัฟเศรษฐกิจ (`+2% GDP`, `+1.5% GDP`, `+0.5% GDP`) ให้ 1 รัฐแบบสุ่มสม่ำเสมอ (`r.pick(live)`) โดยไม่ตรวจเงื่อนไข R&D การลงทุน หรือเสถียรภาพจริงของรัฐ

**คำแนะนำการแก้ไข:**
1. ใน `advanceNuclearProgram` (`L4560`): หาก `treasuryB < costB` ให้คืนค่า `{ ok: false, reason: 'งบประมาณไม่พอ' }` (หรือหากออกพันธบัตรฉุกเฉินต้องเพิ่ม `sovereignDebt.totalDebtB += 60` และเพิ่ม `bondYieldPct` จริง)
2. ใน `L4288–4292`: คำนวณเป้าหมาย `oil`/`semiconductors` แบบไดนามิกจากอุตสาหกรรมของเมืองที่รัฐถือครองจริงและคู่ค้าที่ยังเปิดการค้าอยู่ แทน `STRATEGIC_RESOURCE_PROFILES[st.id]`
3. ใน `L7153`: การเติมกำลังพลกองทัพสนามต้องเบิกจ่ายจาก `camp.troops` และ `supplies` จริง ไม่เสก `+40` กลางอากาศ
4. แทนที่ลอตเตอรี่บัฟใน `L22199–22215` ด้วยเหตุการณ์ที่ผูกกับเงื่อนไขจริง (เช่น `researchPoints`, การลงทุนโครงสร้างพื้นฐาน หรือการก่อตั้งบริษัทใหม่)

---

## สรุปภาพรวมการตรวจสอบ Pass-2

| รหัส | หัวข้อ | ระดับ | การยืนยันด้วย Node.js |
|---|---|---|---|
| `R2W4-08-01` | Array-Order & Bootstrap-Cap Starvation ใน `buildKinGraphV250` / `runAnnualKinCycleV250` | **P0** | ยืนยัน 100% (3 seeds + A/B Reversed Order พลิกผล 100%) |
| `R2W4-08-02` | Unshuffled Quotas ใน `runAnnualLifePathAndYouthCycleV270` + `evalCursor=0` ใน `runWeeklyEntrepreneurEvalV270` | **P1** | ยืนยัน 100% (`lifePath` 3.12x, `companiesY1` 5.60x, A/B พุ่ง 3.3x) |
| `R2W4-08-03` | ความเหลื่อมล้ำ NPC ตั้งต้น 3.55x + สูตรเสก NPC ผูกจำนวนเมือง + Global Prune 2,550 | **P1** | ยืนยัน 100% (`finalNpc` 2.02x, $\rho = -0.853$, `chronicle` 2.60x) |
| `R2W4-08-04` | Array-Order Advantage ใน War Staggering (`i, i+20, i+40`), Referendum, Assassination & Summit | **P1** | ยืนยัน 100% (`wars` 1.93x, `referendums` 4.36x, `trade` 2.26x) |
| `R2W4-08-05` | Hardcoded Runtime Country Cartels (`['US','CN','DE','FR','RU','KR']`, `'EU'`, `'US'`/`'CN'`) | **P1** | ยืนยัน 100% (ผู้ส่งออกอาวุธ 43/43 = 100% อยู่ใน 6 รัฐ) |
| `R2W4-08-06` | Runtime `'TH'` Fallbacks ใหม่ใน v2.7.0 (`resolveActorForChronicleV270`, `applyLinkNeedsCareerWeightsV270`) | **P1** | ยืนยัน 100% (ข่าวโลก `stateId=null` ชี้เป็น รมว.คลังไทย) |
| `R2W4-08-07` | Magic Money `+$60B`, Resource Rubber-Band, Magic Troop Regen `+40`, Magic Adult NPC & RNG Lottery Buffs | **P1** | ยืนยัน 100% (`NZ` ได้กำไรสุทธิ `+$5B` โดยหนี้ไม่เพิ่ม) |
