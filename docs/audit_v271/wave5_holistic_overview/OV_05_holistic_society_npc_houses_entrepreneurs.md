# รายงานภาพรวมเชิงองค์รวมระดับโลก (Holistic World Overview Report) — OV-05
## ระบบสังคมมนุษย์ สมอง NPC ราชวงศ์/ตระกูล เรื่องอื้อฉาว ภัยพิบัติ ผู้ลี้ภัย และเส้นทางชีวิตคนรุ่นใหม่ (World 2026 v2.7.1)

- **รหัสผู้ตรวจ:** Holistic Auditor `OV-05` (Wave 5 — Holistic World Overview)
- **ระบบเป้าหมาย:** World 2026 v2.7.1 (`/working_dir/c_e0709140ac013b10/world2026_dev/src/engine.js`, 41,565 บรรทัด)
- **โหมดการตรวจสอบ:** Read-Only Holistic Synthesis + Direct Source Spot-Checks (ไม่มีการแก้ไขไฟล์ใดๆ ใน `world2026_dev/`)
- **วันที่จัดทำ:** 2026-12-10
- **ฐานหลักฐานสังเคราะห์ (13 รายงานเชิงนิติวิทยาศาสตร์ + Spot-Check โค้ดจริง):**
  - **Pass-1 Wave 2:** `W2_01` (18 ประเด็น), `W2_06` (13 ประเด็น), `W2_08` (17 ประเด็น), `W2_09` (16 ประเด็น), `W2_10` (13 ประเด็น)
  - **Pass-2 Wave 2:** `R2W2_01` (12 ประเด็น), `R2W2_06` (11 ประเด็น), `R2W2_08` (12 ประเด็น), `R2W2_09` (13 ประเด็น), `R2W2_10` (11 ประเด็น)
  - **Wave 4 & Pass-2 Wave 4:** `W4_03` (8 ประเด็น), `R2W4_03` (7 ประเด็น), `R2W4_08` (7 ประเด็น)
  - **รวมฐานข้อค้นพบที่นำมาสังเคราะห์:** **158 ข้อค้นพบที่ยืนยันด้วย Node.js Probe และซอร์สโค้ดจริง** (รวม Spot-Check ตรงใน `src/engine.js` ที่ `L19193–19218`, `L35725–35742`, `L39790–39815`, `L39910–39928`, `L40204–40239`, `L40734–40760`)

## บทสรุปผู้บริหาร (Executive Diagnosis)

World 2026 v2.7.1 มีความทะเยอทะยานเชิงสถาปัตยกรรมสูงมากในมิติ "โลกที่มีชีวิต" (Living Society) โดยครอบคลุมตั้งแต่ระบบสมอง NPC และเครือข่ายอำนาจ 2.0, สายอาชีพสถาบัน, ผังตระกูลและราชวงศ์ (`kinV250`), เรื่องอื้อฉาว-ศาล-เรือนจำ-การแปรพักตร์-การลอบสังหาร (`v2.4.0`), ภัยพิบัติ-โรคระบาด-ผู้ลี้ภัย (`v2.3.0`/`v2.4.0`), ไปจนถึงระบบเยาวชน 16 เซกเตอร์ผู้ประกอบการ และ 8 เส้นทางชีวิต (`v2.7.0`)

อย่างไรก็ตาม เมื่อตรวจสอบภาพรวมแบบองค์รวมข้ามทุกยุคของเอนจิน (v1.x → v2.3 → v2.4 → v2.5 → v2.6 → v2.7) พบว่า **ระบบสังคมมนุษย์ของ World 2026 v2.7.1 อยู่ในภาวะ "เปราะบางเชิงโครงสร้างอย่างรุนแรง" (Overall Health Score: 34 / 100 — CRITICAL)** โดยมีอาการป่วยรากเหง้า 4 ประการที่กัดกร่อนวงจรชีวิตมนุษย์ตั้งแต่เกิดจนตาย:

1. **เครื่องบดประชากร NPC และการตัดสายเลือดข้ามรุ่น (The 2,550 Spawn-and-Shred Treadmill):** `runAnnualLifePathAndYouthCycleV270` (`src/engine.js:40204–40239`) ลบ NPC ที่ยังมีชีวิตและทำงานอยู่ทิ้งอย่างเงียบๆ อย่างน้อย **715 คนใน 5 ปี** (มากกว่ายอดเสียชีวิตจริง `24` คนถึง 30 เท่า) เพราะพิมพ์ชื่อฟิลด์ `h?.headId` ผิดจาก `h?.headOfHouseId` และใช้ `na.tier || 1` บดสายอาชีพเฉพาะทาง **8 สายจนสูญพันธุ์เหลือ 0–1 คนทั่วโลก** พร้อมทิ้ง Dangling IDs กว่า **2,100 จุด** และทำประมุขตระกูลหายไป **425 ตระกูล** (`R2W2-01-01`, `W2-06-02`, `W4-03-01`)
2. **รอยต่อข้ามเวอร์ชันขาดสะบั้นและ Dead-Wired Hooks:** ทั้ง 12 ฟังก์ชันเชื่อมโยงโลกของ V2.7.0 (`WEB_LINKS_V270` เช่น `applyLinkDynastyYouthShareInheritanceV270`, `applyLinkScandalFounderConflictV270`, `applyLinkNeedsCareerWeightsV270`, `applyLinkSanctionWarDisasterNeedsV270`) **ไม่ถูกเรียกใช้เลยแม้แต่ตัวเดียวใน `stepDay` v2.7.0 wrapper** (`src/engine.js:40734–40760`) ซ้ำด้วย Schema Mismatch ระหว่าง `convertYouthToNpcV270` (`parents.fatherId`) กับ `kinV250` (`fatherId`) จนลูกแท้ๆ แต่งงานกับพ่อแม่ได้ (Incest) และมรดก/หุ้นบริษัทไม่เคยตกทอดจริง (`W2-06-01`, `R2W4-03-01`, `R2W4-03-05`)
3. **วิกฤตสมมาตรโลกและอคติลำดับอาเรย์ (Q1 Monopoly / Q4 Starvation):** การวนลูป `world.states` และ `world.npcs` ตามลำดับการสร้าง (`TH` ดัชนี 0 → `NZ` ดัชนี 59) ภายใต้เพดานโลกต่ำมาก ทำให้กลุ่ม Q4 (15 รัฐท้ายตาราง) ถูกกีดกันเกือบเป็นศูนย์ (`marriagesDom` 204:1, `marriagesCross` 19:0, `debuts` 13:0, `birthChronicles` 13:0 โดย `TH` ครอง 53.3%) และพิสูจน์เชิงเหตุผลแล้วด้วย A/B Reversed-Order Test ว่าผลพลิก 100% (`R2W4-08-01`, `R2W4-08-02`, `R2W2-01-09`, `R2W2-08-04`)
4. **การละเมิดกฎอนุรักษ์ประชากรและเศรษฐกิจในวิกฤต (Population Vanishing & Resurrection):** สงครามและการยึดครองทำผู้พลัดถิ่นในประเทศ **55% สูญสลายถาวรจากโลก** (`0.7637M` หายไปในสงคราม FR–DE เดียว) ขณะที่ภัยพิบัติและรัฐล่มสลายเสกผู้ลี้ภัยกลางอากาศแล้ว "ชุบชีวิตคนตาย" เมื่อเดินทางกลับ ส่วนฝั่งเศรษฐกิจ สตาร์ทอัพ V2.7.0 กว่า **98.4%** ถูกวาร์ปทุนจาก `<$1B → $5.0B` ใน 15 วัน และ **97.7%** ถูกเขียนทับเป็นบริษัทผลิตอาวุธ (`R2W2-08-01`, `W2-08-03`, `R2W2-10-01`, `R2W2-10-02`)

## 1. ตารางคะแนนสุขภาพระบบสังคมมนุษย์และการจำลองชีวิต (Human & Social Simulation Health Scorecard: 0–100)

การให้คะแนนประเมินจาก 4 มิติหลักต่อโดเมน ได้แก่ (ก) ความสมบูรณ์ของข้อมูลและ State Machine, (ข) ความเชื่อมโยงแบบโดมิโนข้ามระบบ, (ค) ความสมดุลเชิงคณิตศาสตร์ระยะยาว 5–10 ปี, และ (ง) หลัก **100% Strict Neutrality & Organic Emergence**

| โดเมนย่อย (Social & Human Domain) | คะแนน (0–100) | ระดับสถานะ | รายงานอ้างอิงหลัก | อาการวิกฤตที่กดคะแนนมากที่สุด |
|---|---:|---|---|---|
| **1. NPC Minds & Power Network 2.0** | **34** | วิกฤต (Critical) | `W2_01`, `R2W2_01`, `W4_03`, `R2W4_03` | `npc.memories` & `rel.loyalty/reciprocity` 0 จุดอ่าน; `npc.loyalty` นิ่ง 99.91% ใน 5 ปี; 73.5% ลิงก์ทางเดียว; Power Chains มี 43 cycles / 23 self-loops / 28 โหนดผี; คำนวณอำนาจจากคนตาย/ID ผีได้เต็ม; `FORMAL_POSITION_MAP_V200` พังเป็น `[object Object]` |
| **2. Institutional Career Progression & Succession** | **28** | วิกฤตหนัก (Severe) | `W2_01`, `R2W2_01`, `W4_03`, `R2W4_03` | ลบ NPC มีชีวิต 715 คนใน 5 ปี (8 สายอาชีพสูญพันธุ์); 339 ผู้ถือตำแหน่งซ้อน; 4 ผู้นำรัฐซอมบี้ `RETIRED/tier 0` (`RU, ID, MM, DZ`); `US/JP` HOS ถูกลดขั้นเป็น `MID_OFFICER`; 12 ตำแหน่ง ครม. ว่างถาวร; ศึกหัวหน้าพรรค `PARLIAMENTARY` ปลด ปธน. 24 รัฐ |
| **3. Dynasties, Houses & Monarchy Succession** | **36** | วิกฤต (Critical) | `W2_06`, `R2W2_06`, `W4_03`, `R2W4_03`, `R2W4_08` | Q4 Starvation (204x สมรส, 0 ทายาท); 425 ประมุขตระกูลถูกลบ; `_royalHouseIdV250` ปนเปื้อนสาธารณรัฐ; เด็กโคลน 2 คนหลัง Save/Load; เกียรติยศตัน 100/100 กว่า 62.3%; `ensureDynastyTracking` ทับ 1,267 ตระกูลทุก 60 วัน; Foreign Consort ครอง 2 ประเทศ |
| **4. Scandals, Courts, Prisons, Exiles & Assassinations** | **32** | วิกฤต (Critical) | `W2_09`, `R2W2_09`, `W4_03`, `R2W4_03` | `ACQUITTED` = 0.0% ทั่วโลก; ศาลเผด็จการกลับขั้ว 8/11 รัฐ + หักซ้ำจนจำคุกผู้นำไม่ได้ 0%; แผน `ABORTED` ล็อกเพดาน 8 แผนตายถาวร; `FALSE_FLAG` ป้ายสีพันธมิตรจนรบกันเอง; `unbanPartyV260` ไม่ปลด `retired`; `scandalLoad` หยุดเสื่อมทั้งโลก; Dead Exile ทำ `HEAD_OF_STATE = null` |
| **5. Disasters, Epidemics, Refugees & Migration** | **38** | วิกฤต (Critical) | `W2_08`, `R2W2_08`, `R2W4_08` | 55% IDP สงครามหายถาวรจากโลก; ผู้ลี้ภัยภัยพิบัติ/ล่มสลายเสกกลางอากาศแล้วชุบชีวิตคนตาย; `runMigrationPolicyReviewV230` ปั๊ม GDP ถาวร + V2.6.0 wrapper ตายเมื่อ chronicle แตะ 480; วัคซีน 0/20 รอบ; ลิงก์ V2.7.0 พัง 100% (`d.type`/`internallyDisplacedM`); ล็อก 6 ผู้บริจาคเดิม 100% |
| **6. V2.7.0 Youth Cohort, Entrepreneurs & 8 Life Paths** | **36** | วิกฤต (Critical) | `W2_10`, `R2W2_10`, `R2W4_03`, `R2W4_08` | 12 `applyLink*V270` เป็น Dead-Wired ใน `stepDay`; 98.4% สตาร์ทอัพถูกวาร์ปทุน `$5B` ใน 15 วัน & 97.7% ถูกทับเป็นสายอาวุธ; 9/16 เซกเตอร์เกิด 0%; `youthV270 < 400` ตายถาวรหลังปีที่ 15; ชื่อเยาวชนหาย 100%; 152 `CEO_DIRECTOR` ปลอม; `PARTY_LEADER` = 0% |
| **คะแนนรวมองค์รวม (Weighted Holistic Social Score)** | **34 / 100** | **CRITICAL — ต้องผ่าตัดโครงสร้างก่อนใช้งานระยะยาว** | **13 รายงาน + `src/engine.js`** | **ระบบย่อยแต่ละยุคเขียนทับกันเอง, ขาด Lifecycle Cleanup กลาง และขาดการสุ่มลำดับใต้ Global Caps** |

## 2. การตรวจสอบวงจรชีวิตข้ามรุ่นตั้งแต่เกิดจนตาย (Generational Lifecycle Audit: Cradle-to-Grave)

การติดตามตัวละครหนึ่งรุ่นตั้งแต่ "ถือกำเนิดในตระกูล" จนถึง "เสียชีวิตและส่งมอบมรดก" เผยให้เห็นจุดคอขวด การอดอยากจากเพดาน (Cap Starvation), ตะขอที่ตายสนิท (Dead-Wired Hooks), และบั๊กซอมบี้/ผี (Ghost/Zombie NPCs) ในทุกช่วงวัยดังนี้:

### ระยะที่ 1: การกำเนิดและวัยเยาว์ (Birth, Childhood & Youth Cohort — อายุ 0–18 ปี)

1. **ความเหลื่อมล้ำตั้งแต่เกิด (Q4 Kin Starvation — `R2W4-08-01`, `W2-06-06`):**
   - ตอนสร้างโลกใน `buildKinGraphV250` (`src/engine.js:25150–25239`) ระบบเรียง `allAlive` ด้วย stable sort ตาม `ROYAL + stage` ซึ่งคงลำดับการสร้างรัฐ (`TH` อยู่ต้นแถว → `NZ` อยู่ท้ายแถว) แล้วตัดเพดานที่ `150` การสมรส และ `600` ทายาท ส่งผลให้ ณ Tick 0 **15/15 รัฐในกลุ่ม Q4 เริ่มต้นด้วย 0 การสมรส** และ **12 รัฐเริ่มต้นด้วย 0 ทายาท** (`Q1 = 257` vs `Q4 = 12`, ห่าง 21.4 เท่า)
   - ในรอบรายปี `runAnnualKinCycleV250` (`src/engine.js:26032–26256`) ใช้เพดานโลกต่ำมาก (เปิดตัวทายาท 2 คน/ปี, ข่าวกำเนิด 1 ข่าว/ปี, สมรสในรัฐ 1 + ข้ามรัฐ 1 คู่/ปี) โดยไม่ shuffle อาร์เรย์ ทำให้ตลอด 15 Sim-Years (3 seeds × 5 ปี) กลุ่ม Q4 ได้ `marriagesDom = 1` (เทียบ Q1 `204` = **204x**), `marriagesCross = 0`, `debuts = 0`, `birthChronicles = 0` ขณะที่ `TH` รัฐเดียวครองข่าวกำเนิดทายาท **53.3% ของทั้งโลก**
2. **ระบบเกิด 2 รางที่ตัดขาดจากกันและตายถาวรหลังปีที่ 15 (`W2-10-02`, `R2W2-10-10`, `R2W4-08-07`):**
   - เด็กใน `kinV250` (`runAnnualKinCycleV250`) กับเยาวชนใน `world.youthV270` (`spawnYouthRecordV270`) **ไม่ได้เชื่อมต่อกันจริง** แม้คอมเมนต์ที่ `L40139` และ `L40576` จะระบุว่าผูกกัน แต่ `spawnYouthRecordV270` ถูกเรียกเฉพาะตอนเสกเยาวชนอายุ 15–20 ปีกลางอากาศ และอ่านคู่สมรสผิดฟิลด์ (`p1.kinV250?.spouseId` แทน `spouse.npcId`, `W2-06-01`)
   - **Generational Starvation Deadlock (`W2-10-02`):** `runAnnualLifePathAndYouthCycleV270` (`L40172`) หยุดสร้างเยาวชนเมื่อ `world.youthV270.length < 400` แต่ไม่เคยลบรายการที่ `convertedNpcId !== null` ออกจากอาเรย์ ทำให้ภายใน ~14–15 ปี ระบบสร้างเยาวชนใหม่ **ตายถาวร 100%**
   - **Exiled/Merged Youth Aging Bug (`R2W2-10-10`):** เยาวชนในรัฐที่ `isExiled = true` หรือถูกผนวกรัฐ (`mergeStates`/`dissolveState` ลืมย้าย `youthV270[].stateId`) จะถูก `y.age++` ไปเรื่อยๆ จนอายุ 31+ ปีโดยไม่เคยแปลงเป็น NPC
   - **Clone Child หลัง Save/Load (`R2W2-06-02`):** `runAnnualKinCycleV250` (`L26056, L26062`) ดันอ็อบเจกต์ `childRec` reference เดียวกันเข้าทั้งพ่อและแม่ เมื่อผ่าน `JSON.stringify/parse` reference ขาดออกจากกัน ทำให้เด็ก 1 คน **โคลนเกิดเป็น 2 NPC คนละประเทศ พร้อมเบิ้ลมรดก `inheritedM` เป็นสองเท่า** และก่อนเซฟยังโดนทอยอัตราการเสียชีวิตทารกซ้ำ 2 รอบ/ปี
   - **คู่สมรสผี (`R2W2-06-07`):** NPC รุ่นใหม่ที่เกิดหลัง Tick 0 มี `family.married = true` แต่ `ensureKinV250` (`L25306–25316`) ตั้ง `kinV250.spouse = null` ทำให้คลอดลูกจากคู่สมรสที่ไม่มีตัวตน (`61` รายใน 5 ปี) และแต่งงานใหม่ไม่ได้ตลอดชีวิต

### ระยะที่ 2: การเลือกสายเรียน การแปลงเป็น NPC และ 8 เส้นทางชีวิต (Education & 8 Life Paths — อายุ 18–22 ปี)

1. **การเลือกสายเรียนอายุ 18 เป็น Dead Data 100% (`R2W2-10-08`):**
   - `decideLifePathV270(..., { stage: 'EDUCATION' })` เก็บ `y.educationChoiceV270` และบันทึกประวัติ `EDUCATION_PATH` แต่เมื่ออายุ 22 `convertYouthToNpcV270` (`L39762–39834`) **ไม่คัดลอกทั้งสองฟิลด์ลงบน `newNpc`** และ `computeLifePathScoresV270` (`L39410–39564`) ไม่เคยอ่าน `educationChoiceV270` ส่งผลให้ประวัติสายเรียนหาย **100%** (`95/95` คนใน 10 ปี) และความต่อเนื่องการเรียน→อาชีพเหลือเพียง 24%–36% ตามดวง
2. **การแปลงเป็น NPC ทำลายอัตลักษณ์ตระกูลและเปิดช่อง Incest (`W2-10-03`, `W2-06-01`, `R2W4-03-05`):**
   - `convertYouthToNpcV270` ส่ง `opts.name` เข้า `generateContextualNPC` ซึ่งไม่อ่าน `opts.name` ส่งผลให้ **50/50 คน (100%) เปลี่ยนชื่อ-นามสกุลใหม่หมด** หลุดจากตระกูลใน `world.dynasties`
   - `convertYouthToNpcV270` (`L39794–39804`) สร้าง `newNpc.kinV250` ด้วยคีย์ `parents: { fatherId }` และ `siblings: []` แทนฟิลด์ระดับบน `fatherId` และ `siblingIds` ที่ `kinV250` ทั้งระบบใช้ รวมถึงไม่เพิ่มลูกเข้า `parent.kinV250.children` ผลคือ: (ก) `arrangeMarriageV250` อนุญาตให้ลูกแท้ๆ แต่งงานกับพ่อแม่ตัวเองได้ (`ok: true`, `W2-06-01`), (ข) `computeOrderedSuccessionHeirsV250` ลดชั้นรัชทายาทสายตรงลงเป็นญาติห่างๆ (`degree = 3` แพ้ญาติสายรอง, `R2W4-03-05`), และ (ค) `spawnYouthRecordV270` อ่าน `parent.ideology` / `charisma` ผิดฟิลด์จนการถ่ายทอดพันธุกรรมอุดมการณ์ไม่ทำงาน
3. **ความไม่สมดุลของ 8 เส้นทางชีวิตและโควตาเอนเอียง (`R2W2-10-06`, `R2W2-10-09`, `R2W2-01-09`, `R2W4-08-02`):**
   - โควตารายปี `lpAssigned < 16` ใน `runAnnualLifePathAndYouthCycleV270` (`L40186–40201`) วน `world.npcs` จากต้นตารางเสมอ ทำให้ **100% ของโควตาปีแรกตกอยู่กับ 7 รัฐแรก (`TH, US, CN, NL, DE, RU, JP`)** ขณะที่ 53 รัฐได้ 0 คน (`lifePath` Q1/Q4 = 3.12x)
   - สาย `BUSINESS` ที่ไม่ได้ตั้งบริษัทเสกตำแหน่ง `CEO_DIRECTOR` ปลอมให้คนอายุ 22 ทันที (`L39686–39690`) จนมี **CEO ปลอม 152 คน มากกว่า CEO จริง 141 คน**
   - 4 สาย (`ACADEMIA`, `MEDIA`, `CIVIL_SERVICE`, `UNDERGROUND`) ถูกยัดเป็น `JUNIOR_OFFICER` เหมือนกันหมดและ **ไม่มี Progression Gate หรือการเชื่อมต่อระบบปลายทาง** (เช่น `UNDERGROUND` ไม่เข้า `undergroundV250.movements`)
   - `UNDERGROUND` และ `EMIGRATE` ขาดแคลนสุดขีด (0–1 รายใน 10 ปี) แต่กลับรั่วผ่าน Softmax `decideV270` (`L37272`) เมื่อ `ugViable = false` / `emigViable = false` เพราะใส่คะแนนฐาน `2` และ `3` แทนการตัดคีย์ออก

### ระยะที่ 3: การประกอบธุรกิจ 16 เซกเตอร์ การไต่เต้าสายการเมือง-กองทัพ และ Mid-Life Switch (วัยทำงาน — อายุ 22–65 ปี)

1. **ผู้ประกอบการ 16 เซกเตอร์ถูกทำลายโดยระบบเก่าและ Schema Mismatch (`W2-10-01`, `R2W2-10-01` – `R2W2-10-05`, `R2W4-08-02`):**
   - `computeStateNeedsV270` อ่านฟิลด์ที่ไม่มีอยู่จริงถึง 8 จุด (`sr.gas`, `sr.food`, `mr.overall`, `mig.internallyDisplacedM`, `st.livingStandard`, `sr.cleanEnergy`, `techBranches.cyber`, `politicalPressures.mediaControl`) ทำให้ **9 จาก 16 เซกเตอร์ไม่เคยเกิดบริษัทเลย (0%)** ขณะที่ `CYBER_INFO_SECURITY` (พื้นถาวร 60), `FINANCE_CREDIT`, และ `CONSUMER_GOODS` ครองตลาด **91.8%** (`W2-10-01`)
   - `runWeeklyEntrepreneurEvalV270` เริ่ม `evalCursor = 0` สแกน 60 คน/สัปดาห์ ทำให้ 9 เดือนแรก Q1 ได้บริษัทมากกว่า Q4 ถึง **5.60x** (`R2W4-08-02`)
   - **Startup Capital Teleportation (`R2W2-10-01`):** 15 วันหลังก่อตั้ง `runEconomicAndCompanyCycle` (`L9609`) บังคับ `Math.max(5, co.capitalB + growth)` วาร์ปทุนสตาร์ทอัพ **98.4% (`380/386` แห่ง)** จาก `<$1B` เป็น `$5.00B` ทันที ส่งผลให้ IPO พุ่งผิดธรรมชาติ (`336` ครั้ง) แต่ M&A แทบสูญพันธุ์ (`22` ครั้ง) พร้อมเสก `spareParts` จากบริษัทพลเรือนเข้าค่ายทหารจนล้น `45,805` หน่วย
   - **Civilian-to-Arms Overwrite (`R2W2-10-02`):** `enrichCompaniesConnectionV200` (`L12075–12082`) เขียนทับ `supplyChainRole` ของบริษัทพลเรือน **97.7%** เป็นสายผลิตอาวุธ และยัด `militaryContracts > 0` ให้ **98.2%**
   - **State-Machine & Equity Breakdown (`R2W2-10-03`, `R2W2-10-04`, `R2W2-10-05`):** ยึดกิจการซ้ำเสกเงินคลังฟรี, บริษัทล้มละลาย/รัฐวิสาหกิจเข้า IPO และย้ายประเทศได้, IPO ไม่ dilute หุ้น (`213/213 = 100%`) และจ่ายเงิน `$180M` ให้ CEO รับจ้างที่ถือหุ้น 0%, M&A ยึดกิจการฟรี `$0`, และทิ้ง Dangling Company IDs หลังเจ๊ง/ควบรวมรวม **637 จุด** (`founder.companiesV270: 131`, `assignedNodeId: 233`, `party.links.companyIds: 273`)
2. **คอขวดบันไดการเมืองและการทำลายตำแหน่งผู้นำรัฐ (`R2W2-01-02`, `R2W2-10-07`, `W4-03-04`):**
   - `runNationalElectionV260` wrapper (`L40559–40562`) จับประมุขรัฐ/นายกฯ ยัดลงขั้นแรก `LOCAL_ORGANIZER` ทุกคน ประกอบกับเพดาน `polStepped < 30` คน/ปีทั่วโลก ทำให้ **94.8% (`586` คน) ติดค้างขั้นแรกตลอด 10 ปี และ 0.0% ขึ้นถึง `PARTY_LEADER`** (`R2W2-10-07`)
   - เมื่อ `stepPoliticsCareerLadderV270` (`L39912–39926`) ขยับขั้นจาก `LOCAL_ORGANIZER → CITY_COUNCILOR` ระบบลืม guard ผู้นำรัฐ จึง **ลดขั้น `HEAD_OF_STATE` ของ `US` (`NPC_1785`) และ `JP` (`NPC_1101`) เป็น `MID_OFFICER`**, แจกตำแหน่งผี `'COMMERCE_MINISTER'` (ไม่มีใน `POSITION_MATRIX`) ให้ 7 คน, และทำ NPC หลุดซิงก์ 171 คน (`R2W2-01-02`)
   - `executeMidLifeSwitchV270` (`L40007`) ส่งอาร์กิวเมนต์ `foundPartyV260` ผิดตำแหน่ง (`TYCOON_TO_PARTY_FOUNDER` กลายเป็นพรรค `SINGLE_ISSUE` แบบ `SPLIT`) และ `POLITICIAN_TO_FOUNDER` ไม่ปลดตำแหน่งเดิมทำให้ประมุขรัฐควบ CEO (`W4-03-04`)
3. **วิกฤตผู้ดำรงตำแหน่งซ้อน ตำแหน่งว่างถาวร และสมองที่ไร้ความทรงจำ (`W2-01-01` – `W2-01-04`, `R2W2-01-03` – `R2W2-01-06`, `W4-03-02`):**
   - `selectBestCandidateForRole` และ `handleNPCSuccession` ไม่ปลดตำแหน่งเดิมของ `successor` ทำให้ผู้ถือตำแหน่งซ้อนพุ่งจาก `110` (Day 0) เป็น **`339` คน** (Year 3) และ `ghostPositionIdOnNpc` พุ่งเป็น `34` ขณะที่ `fillInstitutionalVacancies` เติมเฉพาะ 5 ตำแหน่งยุคเก่า ปล่อยอีก **12 ตำแหน่ง ครม. + CEO/CFO/CTO ว่างถาวร** (`W2-01-01`, `W2-01-02`, `W4-03-02`, `W4-03-06`)
   - **4 ผู้นำรัฐซอมบี้ (`R2W2-01-03`):** `holdParliamentSession` wrapper v2.6.0 (`L35730–35739`) กู้คืนผู้นำที่ถูกปลดแค่ 2 ฟิลด์ (`retired = false` + `HEAD_OF_STATE`) แต่ลืมคืน `positionId`/`tier`/`authority` ส่งผลให้ผู้นำรัฐของ **`RU`, `ID`, `MM`, `DZ`** กลายเป็นซอมบี้ `positionId: 'RETIRED', tier: 0, authority: 5` ที่สมอง `evaluateNPCUnifiedMind` หยุดทำงานถาวร
   - **Dead Mind & Ghost Network (`R2W2-01-04`, `R2W2-01-05`, `R2W2-01-06`, `R2W4-03-07`):** `npc.memories` (5,588 รายการ) และ `rel.loyalty`/`rel.reciprocity` มี **0 จุดอ่าน** ในทั้ง `src/engine.js`; `npc.loyalty` นิ่ง **99.91%** ใน 5 ปี; `73.5%` ของความสัมพันธ์เป็นลิงก์ทางเดียว; ศัตรู `-90` ยังค้าง `loyalty: 70`; `powerChains` มี 43 cycles / 23 self-loops / 28 โหนดผี; และ `recalculateNPCPowerModel` (`L10513`) ยังคำนวณพลังเครือข่ายและข่าวกรองจากคนตาย/ID ที่ถูกลบด้วย fallback `otherAuth = 50`

### ระยะที่ 4: วิกฤตชีวิต — เรื่องอื้อฉาว ศาล เรือนจำ การแปรพักตร์ และแผนลอบสังหาร (Mid-to-Late Crisis)

1. **ศาลพิพากษาผิดเพี้ยน 2 ขั้วและ `ACQUITTED` ตายสนิท (`R2W2-09-01`, `R2W2-09-02`, `R2W2-09-05`, `R2W2-09-06`):**
   - `evidence` อิ่มตัวที่ 96–99 และ `publicOutrage` พุ่งซ้ำ 3 รอบแต่ลดช้ามาก ทำให้ตลอด 200 คดี Monte Carlo ทั่ว 5 ระบอบ **`ACQUITTED` เกิด 0.0% ทั่วโลก** ส่งผลให้ระบบคุกคามผู้เปิดโปงและการแปรพักตร์ `PERSECUTION_FEAR` เป็น Dead Code 100% (`R2W2-09-02`)
   - ในรัฐเผด็จการ/ทหาร/พรรคเดียว 8 จาก 11 รัฐ (`RU, MM, IR, SA, EG, AE, ET, ME`) ผู้นำรัฐถูกผูกไว้กับพรรค `OPPOSITION`/`UNDERGROUND` ทำให้ศาลเผด็จการกลับขั้วลงโทษผู้นำตัวเองหนักขึ้น (+18 คะแนน) แต่เมื่ออยู่ในพรรครัฐบาลจริง การหักซ้ำสองชั้น (`powerDiscount` + `-0.12 * capture`) ทำให้ติดคุกไม่ได้ **0.0%** แม้หลักฐานเต็ม 100 (`R2W2-09-01`)
   - คดี `CONVICTED` ที่หักที่นั่งสภา `8–40` ที่นั่งถูก V2.6.0 wrapper (`L36064`) เรียก `syncLegacyPoliticsV260` **ลบทิ้ง 100% ทันที** ขณะที่ `ACQUITTED` กลับโดนลงโทษความนิยมเท่า `CONVICTED` (`R2W2-09-06`) และ `applyLinkPartyScandalsCourtsV260` (`L34614`) ครอบลูปลด `scandalLoad` ไว้ใน `if (count === 0)` ทำให้พรรคทั้งโลกหยุดฟื้นตัวจากข่าวฉาวถาวร (`R2W2-09-05`)
2. **คดีคนตาย การสืบทอดแทนตัวเอง นักโทษตลอดชีพ และผู้แปรพักตร์ครองตำแหน่งเดิม (`W2-09-02` – `W2-09-04`, `R2W2-09-04`, `R2W2-09-07`, `R2W2-09-10`, `W4-03-03`, `W4-03-07`, `R2W4-03-02`):**
   - ศาลพิพากษาจำคุกคนตายและผู้แปรพักตร์ข้ามชาติได้ (`W2-09-02`); ผู้ถูกปลด/แปรพักตร์ถูก `selectBestCandidateForRole` เลือกกลับมาสืบทอดตำแหน่งแทนตัวเองถึง **20% ที่ Tick 0** ก่อนถูก `unassignNPCFromPosts` ล้างทิ้งเป็น `null` (`W2-09-03`)
   - `unbanPartyV260` และ `runScandalCycleV240` ไม่ปลด `retired = true` และ `statusState = 'arrested'` เมื่อพ้นโทษ/นิรโทษกรรม (`R2W2-09-04`, `W4-03-07`)
   - `pickDefectionHostV240` ไม่ใช้ `rng` และไม่ตรวจระบอบ ทำให้ `RU` กินรวบ **48.3%** ของโลก, `TH` ได้อานิสงส์ลำดับคีย์, และประชาธิปไตย 34/49 รัฐแปรพักตร์ไปเผด็จการ (`R2W2-09-07`)
   - ผู้แปรพักตร์ยังครองตำแหน่ง `fieldArmies[].commanderId`, `party.leaderId`, `house.headOfHouseId`, ถูก `syncPartySystemForStateV260` ดึงกลับมาเป็น `OPPOSITION_LEADER` ข้ามประเทศ (`W2-09-04`, `W4-03-03`), และชนะศึกชิงหัวหน้าพรรค `resolveLeadershipContestV260` ขึ้นควบ `PRIME_MINISTER` + `HEAD_OF_STATE` ได้ทั้งที่ติดคุกและอยู่ต่างแดน (`R2W4-03-02`)
3. **ระบบลอบสังหาร Deadlock และ `FALSE_FLAG` ทำลายพันธมิตร (`W2-09-01`, `R2W2-09-03`, `R2W2-09-08`, `R2W2-09-09`, `R2W2-09-11`, `R2W2-06-08`):**
   - แผน `ABORTED` (`L23989–24001`) `return` ก่อนย้ายออกจาก `plots` ทำให้ค้างเป็นซอมบี้จนเต็มเพดาน **8 แผน ล็อกระบบลอบสังหารทั้งโลกตายถาวร** (`W2-09-01`)
   - `plot.quality` เป็น Dead Variable (20 กับ 99 โอกาสเท่ากันเป๊ะ `0.089`) และไร้ Counterintelligence Detection ระหว่าง `PLANNING` (`R2W2-09-09`)
   - `FALSE_FLAG` ป้ายสีพันธมิตรร่วมสนธิสัญญาจน `US` ประกาศสงครามกับ `ES` (`R2W2-09-03`); `FAILED_CAUGHT` เพิกเฉยต่อ `attribution` ลงโทษผู้บงการจริงแบบ Omniscient (`R2W2-09-08`); และสายลับต่างชาติสังหารใครก็ตาม `triggerBloodFeudV250` โยนบาปให้ **ตระกูลอันดับ 1 ของประเทศเหยื่อ (มักเป็นราชวงศ์!) 100%** (`R2W2-06-08`)

### ระยะที่ 5: การเกษียณ การเสียชีวิต การสืบทอดอำนาจ-มรดก และการสูญสิ้นตระกูล (Retirement, Death, Inheritance & Extinction)

1. **รอยรั่วการเกษียณและอายุขัย (`R2W2-01-08`, `W4-03-05`, `W4-03-06`):**
   - `retireNPC` และ `unassignNPCFromPosts` ไม่ล้าง `party.leaderId`, `co.cfoId/ctoId`, `st.factions[].leaderNpcId`, `fieldArmies` ทำให้คนเกษียณยังค้างคุมพรรค/บริษัท/กลุ่ม และถูกดึงกลับมารับตำแหน่งใน `runQuarterlyMidLifeSwitchReviewV270` ได้
   - การตาย/เกษียณตามอายุขัยใน `runAnnualGenerationalAndCareerCycle` (`L2529–2539`) ข้าม `handleNPCSuccession` ส่งผลให้ตำแหน่ง ครม. ว่างถาวรและ `kinV250.crises` แทบไม่เกิดตามธรรมชาติ (`0/0` ใน 5 ปี)
2. **Dead-Wired Share Inheritance & 100% Wealth Dissolution (`R2W4-03-01`, `R2W4-03-05`, `R2W4-03-06`):**
   - **จุดตายใหญ่ที่สุดของความต่อเนื่องข้ามรุ่น:** `applyLinkDynastyYouthShareInheritanceV270` (`L40467–40493`) **ไม่ได้ถูกเรียกใน `stepDay` เลย** (`src/engine.js:40734–40760`) ตลอด 365 วันหลังผู้ก่อตั้งเสียชีวิต หุ้น `ownersV270` ไม่เคยโอนให้ทายาทจนเจ้าของหุ้นถูกลบกลายเป็น `undefined` และแม้เรียกตรงก็สร้างแถวหุ้นซ้ำซ้อน (`[NPC_1786: 60%, NPC_1786: 40%]`)
   - เมื่อพ่อแม่ที่มีบุตรอยู่ใน `youthV270` เสียชีวิต `handleNPCDeath` แบ่งมรดกเฉพาะ `kinV250.children` ไม่รวม `youthV270` ส่งผลให้ **ทรัพย์สิน 100% (`$500M`) ถูกทำลายทิ้ง (`dissolvedWealthM`)** (`R2W4-03-05`)
   - เมื่อผู้ใหญ่คนสุดท้ายของตระกูลเสียชีวิต `syncHousesWithDynastiesV250` (`L24920–24925`) ลบตระกูลทิ้งทันทีโดยไม่เช็กว่ายังมีทายาทใน `youthV270` รอโตอยู่หรือไม่ ทิ้ง `patronHouseIds` ผีไว้ในพรรค และเมื่อทายาทโตขึ้นก็ฟื้นตระกูลไม่ได้ (`R2W4-03-06`)
3. **วิกฤตสืบราชสันตติวงศ์ การเนรเทศ และมลพิษราชวงศ์ (`R2W2-06-01`, `R2W2-06-03`, `R2W2-06-04`, `R2W4-03-03`, `R2W4-03-04`):**
   - `handleNPCDeath`/`handleNPCSuccession` เขียน `st._royalHouseIdV250` ลงในสาธารณรัฐทุกแห่งที่เปลี่ยนผู้นำ ทำให้รัฐประหารในสหรัฐฯ/ฝรั่งเศสถูกตัดสินว่า **"โค่นล้มราชบัลลังก์"** (`R2W2-06-01`)
   - การเปลี่ยนระบอบ `Monarchy ↔ Republic` ไม่ซิงค์ตระกูลและเป็น One-Way Ratchet ทำราชาธิปไตยสูญพันธุ์ทางเดียว (`R2W2-06-03`); การรวมชาติสร้าง 2 ราชวงศ์ซ้อนในรัฐเดียว (`R2W2-06-04`); และ `ensureDynastyTracking` (v1.1 ทุก 60 วัน) เขียนทับเกียรติยศ `1,267` ตระกูล (71.2%) พร้อมสร้าง 77 ตระกูลผี ขณะที่สูตรเกียรติยศ v2.5 เฟ้อตัน `100/100` กว่า `62.3%` ของโลก (`R2W2-06-05`, `R2W2-06-06`)
   - ใน `stepSuccessionCrisesV250`: `FOREIGN_CONSORT` ย้ายไปครองราชย์รัฐใหม่โดยยังครองรัฐเดิมพร้อมกัน (`W2-06-03`, `R2W4-03-03`), ผู้ท้าชิงที่ตายแล้วชนะโหวตจนเสกคนแปลกหน้าข้ามผู้ท้าชิงมีชีวิต, ผู้สำเร็จราชการค้างเป็นประมุขผี, ผู้แพ้ถูก `createPoliticalExile` ปั๊ม `coups` ปลอมและยังคุม `ARMY_CHIEF` ในประเทศเดิม, และเมื่อผู้นำพลัดถิ่นตายในต่างแดน `restorePoliticalExile` ปลดประมุขปัจจุบันทิ้งแล้วปล่อย **`HEAD_OF_STATE = null` ถาวร** (`R2W4-03-04`)
4. **บทสรุปปลายทาง — เครื่องบด 2,550 (`R2W2-01-01`, `W2-06-02`, `W4-03-01`):**
   - ทุกสิ้นปี `runAnnualLifePathAndYouthCycleV270` (`L40204–40239`) บด NPC ที่ยังมีชีวิตทิ้งเพื่อกดยอดลงที่ `2,550` โดยไม่ปกป้อง `headOfHouseId`, `party.deputyId`, `co.cfoId/ctoId`, `factions[].leaderNpcId`, `militaryUnits[].commanderId` และไม่ล้าง pointer ใดๆ ส่งผลให้สายชีวิตที่รอดจากทุกบั๊กข้างต้นถูก "ลบตัวตนกลางอากาศ" แบบไร้พิธีศพ ไร้การสืบทอด และไร้การโอนมรดก

## 3. การตรวจสอบวิกฤตและการเคลื่อนย้ายประชากร (Crisis & Human Mobility Audit)

### 3.1 แผนที่การรั่วไหลของประชากร (Population Conservation Balance Sheet)

ระบบการเคลื่อนย้ายประชากรระหว่างสงคราม (`v2.3.0`) ภัยพิบัติ/โรคระบาด (`v2.4.0`) และการรวมชาติ (`executeStateUnification`) ละเมิดกฎอนุรักษ์ประชากรในทั้งสองทิศทาง (**หายถาวร** และ **เสกเพิ่ม/ชุบชีวิต**):

| สาเหตุวิกฤต (Trigger) | พฤติกรรมที่เกิดขึ้นจริงใน `src/engine.js` | ทิศทางความคลาดเคลื่อน | หลักฐานเชิงปริมาณจาก Node.js Probe | รายงานอ้างอิง |
|---|---|---|---|---|
| **สงคราม & การยึดครอง (`WAR` / `OCCUPATION`)** | `runMigrationCycleV230` (`L19193–19217`) หัก `city.popM` 100% แต่ส่งเข้า Refugee Flow แค่ `45%` (`crossM`) ส่วน `55%` (`internalM`) บวกเข้าสเกลาร์ `displacedInternalM` โดยไม่ย้ายไปเมืองปลอดภัยใดๆ เมื่อกลับบ้านคืนเฉพาะ `45%` | **ประชากรหายถาวร (-55% ของผู้พลัดถิ่น)** + `emigratedM` ไม่ลดเมื่อกลับ | สงคราม `FR` vs `DE` 150 วัน (ตาย 0) + สันติภาพ 5 ปี: **ประชากรโลกหายถาวร `0.7637M` (763,700 คน)** โดยไม่มีใครตาย; `frEmigratedM` ค้าง `0.352M` | `R2W2-08-01` |
| **รัฐล่มสลาย (`COLLAPSE`, `stability < 20`)** | `runMigrationCycleV230` (`L19344–19353`) สร้างคลื่นผู้ลี้ภัย `totalPop * 0.001` ทุกเดือนโดย **ไม่หัก `city.popM`** ของประเทศต้นทาง | **เสกประชากรซ้ำซ้อน (+100%) & ชุบชีวิตคนตายตอนกลับ** | เมืองต้นทางประชากรไม่ลด แต่ประเทศเจ้าบ้านได้ประชากรเพิ่ม และเมื่อ `RETURNING` บวกกลับเข้า `origCity.popM` | `W2-08-03` |
| **ภัยพิบัติ (`DISASTER` → `onDisasterV230`)** | `spawnDisasterV240` (`L21530–21537`) ส่ง `preserveCityPop: true` และ `onDisasterV230` (`L19148`) ฮาร์ดโค้ด `cities[0]` (เมืองหลวง) แทนเมืองประสบภัยจริง เมื่อ `RETURNING` บวกคืนเข้าเมืองหลวง | **เสกประชากรซ้ำซ้อน + ชุบชีวิตผู้เสียชีวิตจากภัยพิบัติ** | ยอดตายจากภัยพิบัติ (`cDead`) ถูกเติมกลับคืนด้วยผู้ลี้ภัยที่ไม่เคยถูกหักออกตั้งแต่ต้น | `W2-08-03` |
| **การรวมชาติ (`executeStateUnification`)** | `L4515–4542` ย้าย `npcs`/`houses`/`disaster.stateId` แต่ **ลืมย้าย `refugeeV230.flows` (`originId`/`hostId`)** และ `d.epidemic.infectedM[stB.id]` | **ผู้ลี้ภัยหายจากสถิติทันที + โรคระบาดค้างไม่จบ** | รวม `DE + AT` ขณะ `AT` รับผู้ลี้ภัย `0.400M`: ยอดผู้ลี้ภัยลดเหลือ `0.018M` ทันที (`400,000` คนหาย) และโรคระบาดค้างคีย์ `'AT'` | `R2W2-08-09` |
| **การกลับสู่พื้นที่ไม่ปลอดภัย (`RETURNING`)** | `L19226–19227` ไม่ตรวจ `!origSt.isExiled`, `!origCity.isOccupied`, `origCity.stateId === fl.originId`, และไม่ยกเลิก `RETURNING` เมื่อสงครามปะทุซ้ำ | **เติมประชากรฟรีให้ชาติผู้ยึดครอง / กลับเข้าสมรภูมิ** | `accelerateReturnsV230` สั่งกลับบ้านแม้ยังรบกับประเทศที่ 3; ผู้ลี้ภัยภัยพิบัติ/ล่มสลายกลับภายใน 15 วันขณะภัยยังไม่จบ | `W2-08-04` |

### 3.2 ความวิปริตของเส้นทางอพยพ ภูมิศาสตร์ภัยพิบัติ และโรคระบาด

1. **ผู้ลี้ภัยหนีเข้าประเทศศัตรู และเมืองหลวงถูกบังคับเป็นแนวรบ (`R2W2-08-05`, `R2W2-08-10`):**
   - `pickDestinationHostsForRefugeesV230` (`L19015–19037`) ไม่กรองรัฐคู่สงคราม ซ้ำยังให้โบนัสถ่วงน้ำหนัก **3 เท่า** แก่ `rivalries` ทำให้สงคราม `CN` vs `TW` ส่งผู้ลี้ภัยไต้หวันหนีเข้า **`CN` (0.009M)**!
   - สูตรเลือกเจ้าบ้านเป็น Deterministic 100% (ไม่ใช้ `rng`) กวาดผู้ลี้ภัยจากยุโรปและตะวันออกกลาง (`FR, DE, UA, IR`) ไปกองที่ **`FI` และ `NO`** ซ้ำเดิมทุกครั้ง
   - `runMigrationCycleV230` (`L19172–19176`) บังคับ `myCities[0].isFrontline = true` เมื่อรัฐมีสงครามแต่ยังไม่มีแนวรบ ทำให้สงครามข้ามมหาสมุทร `US` vs `IR` บีบให้ชาว **Washington D.C. อพยพออก 37,100 คนใน 15 วัน**
2. **ภูมิศาสตร์ภัยพิบัติและโรคระบาดหลุดโลก (`W2-08-05`, `R2W2-08-03`, `W2-08-01`):**
   - `STORM` ไม่กรองรัฐไร้ทางออกทะเล (Landlocked) ทำให้มองโกเลีย (`MN`) และออสเตรีย-สวิส (`AT`) โดนพายุไต้ฝุ่น/พายุหมุนเขตร้อนพัดขึ้นฝั่งถล่มท่าเรือ (`W2-08-05`)
   - ใน `stepEpidemicsV240` (`L22021–22143`) เงื่อนไขเปลี่ยนเฟส `PEAK -> DECLINE` ที่ `vaccineProgress >= 60` + ตัวคูณลดคงที่ `0.52` จบโรคระบาดก่อนวัคซีนถึง 100% เสมอ ทำให้ **Vaccine Diplomacy เกิด 0/20 รอบ (0%)** และมีผู้เสียชีวิต **0 รายตลอดเฟส `PEAK` และ `DECLINE`** (`R2W2-08-03`)
   - `runDynamicEventsCycleV170` (`L9856`) เช็ก `tick % 180 === 0` ภายในรอบ `t % 45 === 25` ซึ่งเป็นไปไม่ได้ทางคณิตศาสตร์ (`0` hits ใน 100,000 ticks) ทำให้ระบบวิกฤตราคาน้ำมัน/ห่วงโซ่อุปทานโลกตาย 100% (`W2-08-01`)

### 3.3 กลไกการฟื้นฟูสังคม เศรษฐกิจ และการเมืองหลังวิกฤต (Recovery & Cross-System Fallout)

1. **การฟื้นฟูเมืองแบบ "นิ่ง 0% แล้ววาร์ป 100%" (`R2W2-08-11`):** `stepDisastersLifecycleV240` (`L21896–21901`) ทยอยฟื้นเฉพาะ `infrastructure` และ `economy` แต่ปล่อย `agriculture`, `industry`, `commerce`, `energy` นิ่ง 0% นาน ~200 วัน แล้วสั่ง `restoreCityPreDisasterMetricsV240` วาร์ปกลับ 100% ข้ามคืนในเฟส `COMPLETE` (เช่น `IN` เกษตร `37.52 → 74.00` ในวันเดียว)
2. **กองทัพเสียความพร้อมรบถาวรหลังภัยพิบัติ (`R2W2-08-07`):** Wrapper `runMilitaryReadinessAndBaseLogisticsCycle` (`L24450–24467`) หัก `d._milPenaltyApplied` ซ้ำทุกไซเคิลตลอดเฟส `RELIEF` 53 วัน แต่ `stepDisastersLifecycleV240` คืนค่าให้ครั้งเดียว ส่งผลให้ `logisticsCapacity` หายถาวร `-9.0` และ `personnelReadiness` หายถาวร `-5.0`
3. **ความบิดเบือนทางเศรษฐกิจและการคลังจากวิกฤต (`W2-08-02`, `R2W2-08-02`, `R2W2-08-04`, `R2W2-08-05`, `R2W2-08-06`):**
   - **Infinite GDP Printer (`W2-08-02`):** `runMigrationPolicyReviewV230` (`L19367, L19384`) บวก `gdpGainB` จากยอดผู้ลี้ภัยสะสม (`hostedM`) ทบต้นถาวรเข้า `st.gdpB` ทุกเดือนโดยไม่หักคืนเมื่อผู้ลี้ภัยกลับบ้าน
   - **เสกเงินบริจาคกลางอากาศ (`R2W2-08-06`):** `INTERNATIONAL_AID_CONFERENCE` (`L19317–19319`) ใช้ `Math.max(5, d.treasuryB - aid)` กับผู้บริจาคที่คลัง `< $5B` เสกเงินฟรีเข้าโลก **`+$12.60B` ในอีเวนต์เดียว**
   - **6-State Aid Cartel & Enemy Aid (`R2W2-08-04`, `R2W2-08-05`):** `evaluateDisasterInternationalAidV240` (`L21614–21633`) ล็อกผู้บริจาคเป็น 6 รัฐแรก (`TH, US, CN, JP, RU, IN`) 20/20 รอบสำหรับภัยพิบัติในเปรู และปล่อยให้คู่สงครามในภูมิภาคเดียวกัน (`BR` vs `AR`) ส่งเงินบรรเทาทุกข์พร้อมบวกความสัมพันธ์ `+3` ระหว่างรบกัน
   - **V2.7.0 Needs Cascade ตาย 100% (`R2W2-08-02`):** `computeStateNeedsV270` (`L37744–37746, L37852`) อ่าน `d.type` แทน `d.typeId` และ `mig.internallyDisplacedM` แทน `mig.displacedInternalM` ทำให้น้ำท่วม/ภัยแล้ง โรคระบาด และ IDP 2.5 ล้านคนไม่กระตุ้นความต้องการอาหาร สาธารณสุข และที่อยู่อาศัยแม้แต่จุดเดียว
4. **การเมืองต่อต้านผู้ลี้ภัยหยุดทำงานเมื่อ Chronicle เต็ม 480 (`R2W2-08-08`, `R2W2-08-12`):** Wrapper V2.6.0 ของ `runMigrationPolicyReviewV230` (`L36894–36900`) นับข่าวใหม่จาก `world.chronicle.length - preChronLen` ซึ่งกลายเป็น `480 - 480 = 0` ถาวรหลังผ่านระยะต้นเกม ทำให้ชื่อพรรค generic รั่วเข้า Chronicle ทุกประเทศและไม่เชื่อมกับพรรค V2.6.0 จริง อีกทั้ง `oppositionStrength` ยังไหลขึ้นฝ่ายเดียวแม้รัฐมี `hostedM === 0`

## 4. แผนแม่บทฟื้นฟูสังคมที่มีชีวิตและความต่อเนื่องข้ามรุ่น (Priority Living-Society & Generational Continuity Roadmap)

แผนการแก้ไขจัดลำดับตาม **การพึ่งพาเชิงโครงสร้าง (Dependency Order)** เพื่อให้แก้ต้นตอที่ทำลายข้อมูลก่อน แล้วจึงเชื่อมต่อวงจรข้ามรุ่น วิกฤต และความสมมาตรของโลกตามลำดับ

### ระยะที่ 0 (Phase 0 — Emergency P0 Triage): หยุดการทำลายข้อมูล ซอมบี้ และ Deadlock ทันที

| ลำดับ | แพ็กเกจงาน (Fix Package) | ฟังก์ชันและจุดแก้หลักใน `src/engine.js` | ประเด็นที่ปิดได้ | ตัวชี้วัดยืนยันผล (Verification Gate) |
|---|---|---|---|---|
| **0.1** | **Safe NPC Purge & Protect Registry** | `runAnnualLifePathAndYouthCycleV270` (`L40204–40239`), `capStateAliveNpcsV250` (`L24930–24963`) + สร้าง `purgeNPCSafely(world, id)` | `R2W2-01-01`, `W2-06-02`, `W4-03-01` | 0 active NPCs deleted; `h.headOfHouseId`, `p.deputyId`, `c.cfoId/ctoId`, `ownersV270` protected; 0 dangling IDs หลัง 5 ปี; 8 สายอาชีพไม่สูญพันธุ์ |
| **0.2** | **Unified Post Unassign & Succession Guard** | `unassignNPCFromPosts` (`L2629–2651`), `selectBestCandidateForRole` (`L9081`), `handleNPCSuccession` (`L10925`), `fillInstitutionalVacancies` (`L2653–2722`), `holdParliamentSession` wrapper (`L35730`) | `W2-01-01`, `W2-01-02`, `W2-01-03`, `R2W2-01-02`, `R2W2-01-03`, `W2-09-03`, `W4-03-02`, `W4-03-03`, `R2W4-03-02` | 0 zombie Heads of State (`RETIRED`/`MID_OFFICER`); 0 `[object Object]`; 0 self-succession; 0 duplicate post holders; 17 ตำแหน่ง ครม. + CEO/CFO/CTO ถูกเติมครบ |
| **0.3** | **Wire V2.7.0 Web Links & Company State-Machine** | `stepDay` v2.7.0 (`L40734–40760`), `runEconomicAndCompanyCycle` (`L9581–9617`), `enrichCompaniesConnectionV200` (`L12063–12085`), `triggerCompanyIpoV270` / `merge` / `bankrupt` / `nationalize` / `relocate` (`L38787–39034`) | `R2W4-03-01`, `R2W2-10-01`, `R2W2-10-02`, `R2W2-10-03`, `R2W2-10-04`, `R2W2-10-05` | `applyLink*V270` ทำงานจริงใน `stepDay`; 0% startup capital teleport; 0% civilian-to-arms overwrite; 0 double-nationalize/bankrupt; 0 dangling company IDs |
| **0.4** | **Monarchy, Exile & Assassination Deadlock Fixes** | `handleNPCDeath`/`Succession` (`L29230, L29328`), `triggerMilitaryCoup` (`L29548`), `stepSuccessionCrisesV250` (`L25689–25754`), `restorePoliticalExile` (`L6882–6906`), `resolveAssassinationV240` (`L23989–24001`, `L24138`) | `R2W2-06-01`, `W2-06-03`, `R2W4-03-03`, `R2W4-03-04`, `W2-09-01`, `R2W2-09-03` | 0 polluted `_royalHouseIdV250` ในสาธารณรัฐ; 0 `HEAD_OF_STATE = null` จาก dead exile; 0 aborted plots stuck in `plots[]`; 0 `FALSE_FLAG` war on allies |

### ระยะที่ 1 (Phase 1 — Generational & Lifecycle Continuity): ซ่อมสะพานชีวิต "เกิด → เยาวชน → เรียน → อาชีพ → มรดก"

| ลำดับ | แพ็กเกจงาน (Fix Package) | ฟังก์ชันและจุดแก้หลักใน `src/engine.js` | ประเด็นที่ปิดได้ | ตัวชี้วัดยืนยันผล (Verification Gate) |
|---|---|---|---|---|
| **1.1** | **Unify `youthV270` ↔ `kinV250` Schema & Identity** | `convertYouthToNpcV270` (`L39762–39834`), `spawnYouthRecordV270` (`L39345–39366`), `runAnnualLifePathAndYouthCycleV270` (`L40149–40184`), `ensureKinV250` (`L25304–25316`), `mergeStates`/`dissolveState` | `W2-06-01`, `W2-10-02`, `W2-10-03`, `R2W2-06-02`, `R2W2-06-07`, `R2W2-10-08`, `R2W2-10-10`, `R2W4-03-05`, `R2W4-03-06` | 100% ชื่อ-นามสกุล-`fatherId`-`educationChoiceV270` ครบถ้วน; 0 Incest; 0 clone child หลัง Save/Load; เยาวชนไม่ตายถาวรหลังปีที่ 15; มรดก + หุ้นโอนถึงทายาทและปกป้องตระกูลที่มีเยาวชน |
| **1.2** | **16-Sector Needs & 8 Life Paths Realization** | `computeStateNeedsV270` (`L37741–37931`), `findBestEntrepreneurOpportunityV270` (`L38405`), `decideLifePathV270` (`L39668–39712`), `computeLifePathScoresV270` (`L39549`), `runNationalElectionV260` wrapper (`L40559`) | `W2-10-01`, `R2W2-08-02`, `R2W2-10-06`, `R2W2-10-07`, `R2W2-10-09`, `W4-03-04` | เกิดบริษัทกระจายครบ ≥ 14/16 เซกเตอร์; 0 fake `CEO_DIRECTOR`; 0 non-viable Softmax leak; บันไดการเมืองไต่ถึง `PARTY_LEADER` ได้จริง; 4 สายรองมี Progression Hook |
| **1.3** | **Dynasty Prestige Equilibrium & Regime Sync** | `runAnnualKinCycleV250` (`L26268–26311`), `ensureDynastyTracking` (`L4045–4082`), `triggerRegimeChangeStruggleV230` (`L20480–20540`), `executeStateUnification` (`L4506–4541`) | `R2W2-06-03`, `R2W2-06-04`, `R2W2-06-05`, `R2W2-06-06` | เกียรติยศตระกูลกระจายสมจริง (ไม่ตัน 100 เกิน 15%); 0 prestige desync ทุก 60 วัน; 0 ราชวงศ์ซ้อนหลังรวมชาติ; เปิดเส้นทางฟื้นฟูราชาธิปไตยแบบ Organic |

### ระยะที่ 2 (Phase 2 — Crisis, Human Mobility & Judicial Integrity): คืนกฎอนุรักษ์ประชากร เศรษฐกิจ และความยุติธรรม

| ลำดับ | แพ็กเกจงาน (Fix Package) | ฟังก์ชันและจุดแก้หลักใน `src/engine.js` | ประเด็นที่ปิดได้ | ตัวชี้วัดยืนยันผล (Verification Gate) |
|---|---|---|---|---|
| **2.1** | **Strict Population & Budget Conservation in Crises** | `runMigrationCycleV230` (`L19193–19268`, `L19310–19353`), `onDisasterV230` (`L19148`), `runMigrationPolicyReviewV230` (`L19365–19404` & V2.6.0 wrapper `L36889`), `executeStateUnification` (`L4515–4542`) | `W2-08-02`, `W2-08-03`, `W2-08-04`, `R2W2-08-01`, `R2W2-08-06`, `R2W2-08-08`, `R2W2-08-09` | Population conservation error `< 0.1%` หลังสงคราม+สันติภาพ 5 ปี; `emigratedM` ลดเมื่อกลับ; 0 money creation ใน Aid Conference; 0 infinite GDP printer; V2.6.0 wrapper ใช้ `_chronSeq` |
| **2.2** | **Realistic Disaster, Epidemic & Refugee Routing** | `spawnDisasterV240` (`L21286–21387`), `stepDisastersLifecycleV240` (`L21832–21918`), `runMilitaryReadinessAndBaseLogisticsCycle` wrapper (`L24450`), `stepEpidemicsV240` (`L22021–22143`), `pickDestinationHostsForRefugeesV230` (`L19015`), `runDynamicEventsCycleV170` (`L9856`) | `W2-08-01`, `W2-08-05`, `R2W2-08-03`, `R2W2-08-05`, `R2W2-08-07`, `R2W2-08-10`, `R2W2-08-11` | 0 พายุไต้ฝุ่นในรัฐ Landlocked; Vaccine Diplomacy เกิดจริง (>40%); 0 ผู้ลี้ภัยหนีเข้าศัตรู; 0 ความพร้อมรบหายถาวร; ฟื้นฟูเมืองทุกเซกเตอร์ต่อเนื่อง |
| **2.3** | **Judicial Calibration, Prison Lifecycle & Intel Depth** | `rollVerdictV240` (`L22813–22853` & V2.6.0 wrapper `L36006`), `runScandalCycleV240` (`L23011–23220`), `applyScandalVerdictAndFalloutV240` (`L22922–23001`), `applyLinkPartyScandalsCourtsV260` (`L34579`), `unbanPartyV260` (`L32693`), `computeAssassinationSuccessPV240` (`L23837`), `resolveAssassinationV240` (`L24019, L24233`) | `W2-09-02`, `R2W2-09-01`, `R2W2-09-02`, `R2W2-09-04`, `R2W2-09-05`, `R2W2-09-06`, `R2W2-09-08`, `R2W2-09-09`, `R2W2-09-10`, `R2W2-09-11` | `ACQUITTED` เกิดจริง 15%–35%; ศาลเผด็จการไม่กลับขั้ว; `releasePrisonerV240` คืนสถานะสมบูรณ์ + นิรโทษกรรมหลังเปลี่ยนระบอบ; `scandalLoad` เสื่อมปกติ; `plot.quality` & Counterintel ทำงานจริง |

### ระยะที่ 3 (Phase 3 — Strict Neutrality, World Symmetry & Living-Mind Depth): ยกระดับสู่โลกอินทรีย์สมมาตร 100%

| ลำดับ | แพ็กเกจงาน (Fix Package) | ฟังก์ชันและจุดแก้หลักใน `src/engine.js` | ประเด็นที่ปิดได้ | ตัวชี้วัดยืนยันผล (Verification Gate) |
|---|---|---|---|---|
| **3.1** | **Eliminate Array-Order Bias & `'TH'` Fallbacks** | `buildKinGraphV250`, `runAnnualKinCycleV250`, `runAnnualLifePathAndYouthCycleV270`, `runWeeklyEntrepreneurEvalV270`, `evaluateDisasterInternationalAidV240`, `pickDefectionHostV240`, `resolveActorForChronicleV270`, `applyLinkNeedsCareerWeightsV270`, `runAutonomousStateAI` staggering (`L7824`) | `W2-10-04`, `R2W2-01-09`, `R2W2-08-04`, `R2W2-09-07`, `R2W4-08-01`, `R2W4-08-02`, `R2W4-08-03`, `R2W4-08-04`, `R2W4-08-06` | อัตราส่วน Q1/Q4 สำหรับสมรส ทายาท เส้นทางชีวิต และสตาร์ทอัพอยู่ในช่วง `0.8x–1.3x`; Spearman $|\rho| < 0.20$; 0 `'TH'` fallback ในข่าวโลก |
| **3.2** | **Activate Living Minds, Decay & Grudge Propagation** | `recordNPCMemory` / `recordNPCMemory20` (`L1643, L10844`), `addOrUpdateNPCRelationship` (`L10807`), `buildNPCRelationshipNetworkV170` (`L8810`), `analyzeStatePowerNetwork` (`L10712`), `recalculateNPCPowerModel` (`L10498`), `triggerMilitaryCoup` (`L3576`), `triggerBloodFeudV250` (`L26351`) | `R2W2-01-04`, `R2W2-01-05`, `R2W2-01-06`, `R2W2-01-07`, `R2W2-06-08`, `R2W4-03-07` | `npc.memories` มี time-decay และถูกอ่านใน Decision Arbiter; `rel.loyalty`/`reciprocity` อัปเดตสองทาง; 0 cycles/self-loops/ghosts ใน `powerChains`; ความแค้นสายเลือดไม่โยนบาปให้ราชวงศ์แบบสุ่มและแพร่สู่ญาติจริง |

### คาดการณ์คะแนนสุขภาพหลังดำเนินการตามแผน (Projected Scorecard Lift)

- **สถานะปัจจุบัน (v2.7.1):** **34 / 100** (Critical)
- **หลังจบ Phase 0 (Emergency P0 Triage):** **~58 / 100** (หยุดเลือดไหล ข้อมูลไม่พัง ไม่มีซอมบี้และ Deadlock)
- **หลังจบ Phase 1–2 (Continuity & Crisis Conservation):** **~82 / 100** (วงจรชีวิตเกิด-โต-เรียน-ธุรกิจ-การเมือง-มรดก และประชากร/ศาล/ภัยพิบัติทำงานครบวงจร)
- **หลังจบ Phase 3 (Symmetry & Living Minds):** **92+ / 100** (โลกสังคมสมมาตร 100% ไร้ความเอนเอียง และสมอง NPC ตอบสนองต่อความทรงจำ-ความแค้นแบบอินทรีย์อย่างแท้จริง)
