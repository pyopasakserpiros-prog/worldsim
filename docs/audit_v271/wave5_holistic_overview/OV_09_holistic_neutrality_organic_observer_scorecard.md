# รายงานภาพรวมเชิงองค์รวม OV-09: บัตรคะแนนการออกแบบ 3 เสาหลัก — ความเป็นกลาง 100%, การเกิดเองตามธรรมชาติ 100% และผู้สังเกตการณ์บริสุทธิ์ (World 2026 v2.7.1)

**รหัสผู้ตรวจ (Auditor ID):** OV-09 (Holistic 3-Pillar Design Auditor — Read-Only Synthesis)  
**ระบบเป้าหมาย:** World 2026 `v2.7.1` (`/working_dir/c_e0709140ac013b10/world2026_dev/` — ไม่มีการแก้ไขไฟล์ใดๆ ในโค้ดต้นฉบับ)  
**ขอบเขตการสังเคราะห์หลักฐาน:** รายงานตรวจสอบเชิงลึกครบทั้ง **90 ฉบับ / 992 ข้อค้นพบที่ยืนยันแล้ว** (`00_MASTER_AUDIT_INDEX.md`: 178 P0, 440 P1, 300 P2, 74 P3) โดยเจาะจงสังเคราะห์แกนหลักจาก `wave1r_reaudit_neutrality_organic/` (`W1R_01`–`W1R_10`), `W4_08`, `R2W4_08`, `W3_01`, `W3_08`, `R2W3_08`, `W3_09`, `R2W3_09`, `R2W3_03`, `R2W3_04`, `R2W4_05`, `R2W4_10` และรายงานฐานเทียบ `World2026_v2_7_0_NeutralityReport.md`  
**วันที่จัดทำรายงาน:** 2026-12-10  

## บทสรุปผู้บริหารและบัตรคะแนนรวม (Executive 3-Pillar Design Scorecard)

แม้ **World 2026 v2.7.1** จะมีความก้าวหน้าเชิงโครงสร้างที่สำคัญจากการถอดปุ่มสั่งการผู้เล่นออกกว่า 93 ปุ่ม เปิดค่าเริ่มต้น `world.aiSandbox = true` และเพิ่มวงจร `runAutonomousFullAgencyCycleV271` (`src/engine.js:40769+`) แต่จากการสังเคราะห์หลักฐานเชิงนิติวิทยาศาสตร์และผลทดสอบรันไทม์ Node.js ครบทั้ง 90 รายงาน พบว่า **ตัวเกมยังไม่ผ่านเกณฑ์ทั้ง 3 เสาหลักการออกแบบ** โดยมีคะแนนรวมเฉลี่ยเพียง **32.3 / 100 (ไม่ผ่านเกณฑ์กฎบัตรการออกแบบ v2.7.1)**

| เสาหลักการออกแบบ (Design Pillar) | คะแนนรวม (0–100) | สถานะประเมิน | จุดวิกฤตสูงสุดที่ฉุดคะแนน (Top Blockers) |
| :--- | :---: | :---: | :--- |
| **เสาหลักที่ 1: 100% Strict Neutrality** (No Protagonist / No `'TH'` Bias / No Array-Order Bias) | **24 / 100** | **ไม่ผ่าน (วิกฤต)** | รายการเอนเอียงจาก v2.7.0 ค้างอยู่ 100% + จุดรั่ว `'TH'` ใหม่ใน v2.6–v2.7 + อคติลำดับอาเรย์ Q1 vs Q4 (`marriagesDom` 204x, `TH` ครองข่าวกำเนิดทายาท 53.3% และพลิกเป็น 0% เมื่อกลับลำดับอาเรย์) |
| **เสาหลักที่ 2: 100% Organic & Natural Emergence** (Condition-Driven, Zero Magic Spawn, Zero Rubber-Band) | **41 / 100** | **ต่ำกว่าเกณฑ์** | เสกเงิน/กำลังพล/อาวุธ/NPC จากอากาศ 12+ จุด (`+$60B` นิวเคลียร์, `+40` ทหาร/5 วัน, Startup วาร์ป `$0.39B→$5B`), เปลี่ยนระบอบสุ่มทุก 12 วันทั้งที่เสถียรภาพ 80–92%, ดึงทรัพยากรกลับค่าคงที่ปี 2026 |
| **เสาหลักที่ 3: Pure Observer + God-Sandbox Edit-Only** (Zero Read-Path Mutation & Safe Edit Hub) | **32 / 100** | **ไม่ผ่าน (วิกฤต)** | **4 P0 Read-Path Corruptors** (เปิดโปรไฟล์ปลดประมุขรัฐ 52/60 ประเทศ, เปิดหน้าบริษัทปั๊ม/หั่นทุนทั้งโลกขณะเกมหยุด, อ่านพลังนิวเคลียร์เฟ้อ `+2,500`/ครั้ง) + Edit Hub ขาด Validation/Undo และทำ Dual-Office Split-Brain |
| **คะแนนรวมเฉลี่ย 3 เสาหลัก (Composite Design Score)** | **32.3 / 100** | **ไม่ผ่าน (Grade F)** | ต้องดำเนินการแก้ไขตาม Master Compliance Checklist ครบทั้ง 4 ระยะก่อนปล่อยเวอร์ชันถัดไป |

ข้อสรุปเชิงยุทธศาสตร์ที่สำคัญที่สุดจากการตรวจสอบ 90 รายงานมี 3 ประการ ได้แก่:
1. **รายงานความเป็นกลาง v2.7.0 ยังไม่เคยถูกนำไปแก้ไขใน v2.7.1 — และสถานการณ์แย่ลงจากจุดรั่วใหม่:** ข้อค้นพบหลักทุกข้อใน `World2026_v2_7_0_NeutralityReport.md` ยังคงอยู่ใน `v2.7.1` ครบทุกจุด (`W4-08`) ซ้ำร้ายระบบใหม่ใน v2.6.0–v2.7.0 ยังเพิ่ม fallback `'TH'` ใหม่จนเหตุการณ์ระดับโลกที่ `stateId = null` ถูกระบุผู้กระทำเป็น **รัฐมนตรีคลังไทย** (`R2W4-08-06`) และพบอคติระดับโครงสร้างที่รายงาน v2.7.0 มองไม่เห็นคือ **Array-Order Starvation** ที่กีดกันกลุ่มรัฐท้ายตาราง Q4 (`IE..NZ`) จนเกือบเป็นศูนย์ (`R2W4-08-01`–`04`)
2. **แกนกลาง AI แบบออร์แกนิกถูกบ่อนทำลายโดย "ทางลัดรุ่นเก่าและกฎกันพังแบบเทียม":** แม้ระบบใหม่หลายตัวจะอ่านเงื่อนไขจริง แต่โค้ดตั้งแต่ v1.0–v2.5 ยังทิ้งกลไกเสกทรัพยากรฟรี (`+$60B` นิวเคลียร์, `+40` ทหาร, บริษัทกลาโหมเสกอาวุธ), ตัวดึงค่ากลับปี 2026 (`STRATEGIC_RESOURCE_PROFILES`, `runDiplomacyDrift`), และตัวบังคับเหตุการณ์ (`{ forced: true }`, เปลี่ยนระบอบประเทศเล็กทุก 12 วัน) ไว้เต็มไปหมด
3. **การ "เปิดดู" ในโหมด Pure Observer กำลังทำลายโลกจำลองจริง (Severe Observer Effect):** ใน v2.7.1 การคลิกเปิดดูหน้า Entity Pages หรือหน้าต่าง Observer ขณะเกมหยุดเวลาสามารถปลดประมุขรัฐ 52 จาก 60 ประเทศ, เปลี่ยนทุนบริษัทยักษ์ใหญ่ทั่วโลก `-$83.1B`, ปั๊มคะแนนทหารนิวเคลียร์ทะลุ `41,301`, ล้างข้อมูลกองทัพทิ้งเกือบตลอดปี (79.7%), และฉีดข่าวปลอม `SYN_*` ลงพงศาวดารได้โดยไม่ต้องกดปุ่มแก้ไขเลยแม้แต่ปุ่มเดียว

## เสาหลักที่ 1: 100% Strict Neutrality (No Protagonist / No `'TH'` Bias / No Array-Order Bias)

### คะแนนเสาหลักที่ 1: **24 / 100**

| มิติย่อย (Sub-Dimension) | คะแนน | น้ำหนัก | เหตุผลการประเมิน |
| :--- | :---: | :---: | :--- |
| 1.1 Zero Protagonist & Zero `'TH'` Data/UI Bias | **4** | 30 | รายการอคติ v2.7.0 ค้างครบ 100% + จุดรั่ว `'TH'` ใหม่ใน v2.6–v2.7 (`resolveActorForChronicleV270`, `CITY_TH_NKI` 5 บัฟ, โรงงานชิป 5 แห่ง = 5 เท่าไต้หวัน, กองเรือ `Chakri-Vanguard` ทุกชาติ) |
| 1.2 Zero `playerStateId` & `aiSandbox` Ghost | **6** | 20 | `aiSandbox = true` เปิดเป็นค่าเริ่มต้น แต่ `world.playerStateId = 'TH'` ยังฝังอยู่พร้อมเงื่อนไขยกเว้น 14+ จุด และเกิด Flag แตกแยก `aiSandbox` vs `autonomousSandbox` |
| 1.3 Zero Hardcoded Superpower Exemptions & Cartels | **7** | 20 | ผูกขาดส่งออกอาวุธ 6 ชาติ (43/43 = 100%), ยกเว้น `US`/`CN`, ชมรมคว่ำบาตรนิวเคลียร์ที่มี `'EU'` ตายแล้ว, เช็ค `CN`/`VN` แบบ runtime, แพะรับบาป `FALSE_FLAG` เป็น `'US'` |
| 1.4 Zero Structural Array-Order / Q1 vs Q4 Starvation | **7** | 30 | พิสูจน์เชิงเหตุผลแล้วด้วย A/B Permutation Test: รัฐ Q1 ผูกขาดตระกูล/สมรส (204x), ทายาท/ข่าวกำเนิด (`TH` 53.3% → 0% เมื่อสลับ), สตาร์ทอัพปีแรก (5.60x), ประชามติ (4.36x), สงคราม (1.93x) |
| **รวมเสาหลักที่ 1** | **24** | **100** | **ไม่ผ่านเกณฑ์ Strict Neutrality อย่างรุนแรง** |

### 1.1 ตารางเปรียบเทียบความจริงใน v2.7.1 กับรายงาน `World2026_v2_7_0_NeutralityReport.md`

รายงาน `World2026_v2_7_0_NeutralityReport.md` ตรวจพบปัญหาความเป็นกลางใน v2.7.0 รวม 10 กลุ่มหลักและระบุว่า *"ไม่ได้ไล่ทุกบรรทัดของ engine.js"* ผลการตรวจสอบเชิงลึกใน v2.7.1 (`W4-08`, `R2W4-08`, `W1R-01`–`10`, `W3-01`) ยืนยันว่า **ไม่มีรายการใดจากรายงาน v2.7.0 ที่ถูกแก้ไขเลย** และยังพบอคติเพิ่มเติมที่รายงาน v2.7.0 ตรวจไม่พบอีกหลายชั้น

| รายการอ้างอิงใน `v2.7.0 NeutralityReport` | คำกล่าวอ้างใน v2.7.0 | ความจริงที่ตรวจพบใน v2.7.1 | รายงานอ้างอิงและเลขบรรทัด |
| :--- | :--- | :--- | :--- |
| `world.playerStateId = 'TH'` | พบที่ `engine.js ~6091` | **ยังไม่แก้** — ขยับไปที่ `engine.js:6112` พร้อมเงื่อนไข bypass 14 จุดทั่ว Engine และ `ui.js:1983` | `W4-08-01`, `W1R-01-03` (`engine.js:6112, 6409, 6432, 7825, 23236, 23801, 24321, 28061, 28610, 29164, 35507`) |
| จำนวนเมือง TH = 26 (มากสุดในโลก) | 26 vs CN 24, US 19, RU 19 | **ยังไม่แก้** — TH ยังคง 26 เมือง (มากสุดใน 60 รัฐ) แถมพบ `CITY_TH_NKI` ได้บัฟพิเศษ 5 จุด และไทยมี `semiconductorPlant` 5 แห่ง (5 เท่าของไต้หวัน) | `W4-08-03`, `W4-08-06`, `R2W1-02-05` (`engine.js:805–807, 8599–8677`) |
| จำนวนฐานทัพ TH = 8 (มากสุดในโลก) | 8 vs CN 4, US 3, RU 3 | **ยังไม่แก้** — TH ยังมี 8 ฐานทัพ + 102 NPC (มากสุดในโลก) + 4 บริษัท ทำให้เป็นมหาอำนาจทหารอันดับ 3 ของโลกตั้งแต่วันแรก | `W4-08-03`, `W1R-02-01`, `W1R-05-01` (`engine.js:861–862, 8047`) |
| ความสัมพันธ์เริ่มต้น TH = 75 กับทุกประเทศ | `engine.js ~766` | **ยังไม่แก้** — เงื่อนไข `else if (a === 'TH' || b === 'TH') { status = 'Peace'; score = 75; }` ยังอยู่ครบ | `W4-08-02`, `W1R-02-02` (`engine.js:766–769`) |
| ชื่อกองเรือ/กองทัพอากาศเฉพาะไทย | `engine.js ~5415–5520` | **ยังไม่แก้ + รั่วข้ามชาติ** — ยังมีเรือเฉพาะไทย 4 ลำ (ร.ล.จักรีนฤเบศร พร้อม `F35C: 4`) แถมปุ่มสร้าง CSG ใน Edit Hub ตั้งชื่อว่า `Chakri-Vanguard` ให้ทุกประเทศในโลก | `W4-08-08`, `W3-08-15` (`engine.js:5436–5537`, `ui.js:4024–4028`) |
| ปรับลดอาวุธต่อฐานเฉพาะไทย | `engine.js ~890–896` | **ยังไม่แก้** — ยังลดรถถัง/ยานเกราะ/เครื่องบิน/เรือดำน้ำเฉพาะ `TH` แบบไม่สมมาตร | `W4-08-03` (`engine.js:890–896, 5499`) |
| พันธมิตรเริ่มต้นมี `['TH','US']` | `engine.js ~4999` | **ยังไม่แก้ + ขยายวง** — `TH` เป็น `leaderId` ของทั้ง `ALLIANCE_ASEAN` และ `ALLIANCE_INDO_GULF` และปุ่มสร้างพันธมิตรใหม่ยัง hardcode `members: ['TH','US']` | `W4-08-08`, `W3-08-15` (`engine.js:796, 9173, 14220, 14380–14382`, `ui.js:4640`) |
| UI เปิดที่ไทย + Fallback `'TH'` ~15 จุด | `ui.js:40, 49, 58, 9156–13145` | **ยังไม่แก้ + ขยายเป็น ~25 จุด** — รวมถึง `ASEAN_TH` (`index.html:165`), Boot Camera Hijack ซูม `'ASIA'` หลัง 30ms (`ui.js:1774`), และ Fallback `'TH'` ในแท็บ v2.3–v2.7 | `W4-08-05`, `W3-01-03`, `W3-06-03`, `R2W3-01-05` (`ui.js:14–63, 1530, 4640, 8344–11939`) |
| `trackedEntities` & `watchlist` เริ่มด้วย TH | มี `state:TH`, `ARMY_TH_1` | **ยังไม่แก้ + Chronicle วันแรก** — 4/5 ของ `trackedEntities`, 5/6 ของ `watchlistItems`, และ 3/6 ของรายงาน Chronicle วันแรกเป็นของ `TH` | `W4-08-04`, `W3-07-04` (`engine.js:497, 3340–3347, 5191–5199, 16571–16576`) |
| *"การจำลองรายวันไม่พบอคติต่อไทย"* | รายงาน v2.7.0 เชื่อว่ารายวันเป็นกลาง | **ไม่เป็นความจริงใน v2.7.1!** พบอคติรายวันและรายปีรุนแรง 4 สาย: (1) `TH` อยู่ดัชนี `0` กินรวบ Global Caps ทุกสาย (2) `resolveActorForChronicleV270` โยนข่าวโลกให้ รมว.คลังไทย (3) `PTY_1` (ไทย) ถูกปั๊มค่าจาก `if (count === 0)` 6 Hooks (4) `TH` ติด 1 ใน 6 ผู้บริจาคภัยพิบัติ 100% และ Safe-Haven ย้ายฐานบริษัท | `R2W4-08-01`–`06`, `W2-05-01`, `W2-10-04`, `R2W2-08-04`, `W1R-03-02` |

### 1.2 บัญชีจุดรั่ว `'TH'` Fallback และ `playerStateId` Ghost ทั้งระบบ

จากการสแกนโค้ดทั้งหมด (`W4-08`, `R2W4-08-06`, `W1R-01-02`, `W1R-01-03`, `W2-10-04`, `W3-01-03`) พบการอ้างอิง `'TH'` และ `playerStateId` ที่ไม่เกี่ยวกับการแปลภาษาไทยกระจายอยู่ใน 3 ชั้นหลัก:

1. **Engine Runtime Fallbacks (ระดับ P0–P1):**
   - `src/engine.js:6112` (`ensureTrackers`): `if (!world.playerStateId) world.playerStateId = 'TH';`
   - `src/engine.js:37366` (`resolveActorForChronicleV270` — `R2W4-08-06`): เมื่อเหตุการณ์ระดับโลกมี `stateId === null` ระบบ fallback ไป `world.states.TH` ทดสอบสดแล้วคืนค่า `NPC_1005 — กัมปนาท พหลโยธิน (TH, FINANCE_MINISTER)` เป็นตัวผู้กระทำของวิกฤตพลังงานโลก!
   - `src/engine.js:40293` (`applyLinkNeedsCareerWeightsV270` — `R2W4-08-06`), `39411` (`computeLifePathScoresV270`), `40621` (รายงาน v2.7.0), `36957` & `37027` (รายงาน v2.6.0 — `W4-08-07`, `R2W2-05-15`), `3398` (`createCustomCity`), `9920` (`validateAndHealWorld`), `25168` (`NAME_POOLS.Thailand`).
   - `src/engine.js:8410` (`tradePartners` fallback `['US','CN','TH','EU','JP']`) และ `38417` (`hubIds = ['SG','TH','US','DE','JP','AE','CH','NL']` สำหรับย้ายฐานบริษัทข้ามชาติ v2.7.0 — `W4-08-06`, `W1R-03-02`).
   - `src/engine.js:8599–8677` (`R2W1-02-05`, `W4-08-06`): Hardcode ชื่อ 7 จังหวัดชายฝั่งไทยใน Regex โลก, ให้ `CITY_TH_NKI` ได้ `port=3`, `rail=5`, `strategicImportance=94`, `logisticsHub=true` + เส้นทางรถไฟพิเศษ 5 สาย, และยัด `CITY_TH_PTE`/`CITY_TH_AYA` เข้า whitelist `semiconductorPlant` จนไทยมีโรงงานชิป 5 แห่ง (มากที่สุดในโลก 5 เท่าของไต้หวัน).
   - `src/engine.js:28772–28783, 28979–29001` (`W2-07-05`): Fallback ผู้บงการก่อการร้ายต่างชาติล็อกเป้า `'TH'` และยัดเข้า `rivalries` ทันที.
   - `src/engine.js:34000+` (`W2-05-01`, `R2W2-07-08`): รูปแบบ `if (count === 0)` ใน 6 Cross-System Party Hooks ปั๊มคะแนนนิยมและเหตุการณ์ให้ `parties[0]` (`PTY_1` ประเทศไทย) และ `powers[1]` (`US`) แบบอัตโนมัติ.
2. **Legacy `playerStateId` & `aiSandbox` Bypass Ghosts (14+ จุด — `W1R-01-03`, `W1-01-02`, `W4-08-01`):**
   - เกิดความแตกแยกของ Flag ระหว่าง `world.aiSandbox` (`L6111`, ใช้โดย v1.4–v2.6) กับ `world.autonomousSandbox` (`L40771, L40993`, ใช้โดย v2.7.1) โดย `migrateWorld` ไม่มี Wrapper v2.7.1 ทำให้ `autonomousSandbox` กลายเป็น `undefined` หลังโหลดเซฟ (`W1-01-01`, `R2W4-10-09`).
   - เงื่อนไข `if (!world.aiSandbox && st.id === world.playerStateId) continue;` หรือ `if (world.aiSandbox === false) return;` ยังฝังอยู่ถึง 14 จุด ได้แก่ `L6409–6413` (`triggerCityRiot`), `L6432–6433` (`runOccupationTick`), `L6500–6503`, `L7825` (`stepDay`), `L12719`, `L13573` (Finance), `L17845` (Summit), `L18747` (Trade War), `L19425` (Migration), `L23236` (Scandal), `L23801` (Defection), `L24321 & 24350` (Assassination), `L28061` (Underground), `L28610` (Referendum), `L29164` (Terror), `L35507` (Party Monthly Cycle), และ `src/ui.js:1983`.
3. **UI Boot Defaults & Fallbacks (~25 จุด — `W3-01-03`, `W4-08-05`, `W3-06-03`, `R2W3-01-05`):**
   - `src/ui.js:14–15, 40–63`: ล็อก `currentEntityUri: 'state:TH'`, `entityHistoryStack: ['world:WORLD', 'state:TH']`, `dossierStateId: 'TH'`, `dossierCityId: 'CITY_TH_BKK'`, `navHistory` ไทย 2/3 รายการ, `selectedEditStateId: 'TH'`, `selectedEditCityId: 'CITY_TH_BKK'`, `selectedEditCampId: 'CAMP_TH_SARABURI'`, `debugInspectUri: 'state:TH'`.
   - `src/ui.js:1774` (`R2W3-01-05`): Boot Camera Hijack บังคับซูมกล้องแผนที่ไปที่ `'ASIA'` หลัง 30ms.
   - `src/ui.js:1530–1531, 3475, 3494, 3544, 4640, 5182, 5775, 8344, 8543, 8547, 8572, 9114, 9926, 10413, 11213, 11698, 11939` และ `index.html:165` (`ASEAN_TH`).

### 1.3 บัญชีการ Hardcode ข้อยกเว้นมหาอำนาจและรายชื่อประเทศตายตัว (Hardcoded Superpower Cartels)

แม้จะตัด `'TH'` ออกทั้งหมด โค้ดระดับ Runtime ก็ยังฝังรายชื่อประเทศตายตัวที่ไม่ปรับเปลี่ยนตามพลวัตของโลกจำลอง (`W4-08-09`, `R2W4-08-05`, `W1R-04-03`, `W1R-10-05`, `R2W2-09-07`):
- **กลุ่มผูกขาดส่งออกอาวุธ 6 ชาติ (`src/engine.js:4109–4119`):** `['US', 'CN', 'DE', 'FR', 'RU', 'KR']` (fallback `'US'`) — ผลทดสอบ 3 ปีพบว่า **100% (43/43 สัญญา)** ตกเป็นของ 6 ชาตินี้เท่านั้น รัฐผู้ผลิตอาวุธอย่าง `GB, JP, IL, IT, SE, TR, IN` หรือรัฐที่พัฒนาเทคโนโลยีจนนำโลกได้ `0` สัญญา (`R2W4-08-05`).
- **ยกเว้น `US`/`CN` จากลูปจัดซื้ออาวุธอัตโนมัติ (`src/engine.js:4299`):** `(st.id !== 'US' && st.id !== 'CN')` ขัดแย้งกับ `runAutonomousStateAI` (`L7635`) ที่ยังให้ `US`/`CN` ซื้ออาวุธได้ (`W1R-01-07`, `W1R-06-02`, `R2W4-08-05`).
- **ชมรมคว่ำบาตรนิวเคลียร์ 7 ชาติที่มีรัฐตายแล้ว (`src/engine.js:4572`):** `['US', 'EU', 'CN', 'RU', 'DE', 'FR', 'GB']` — รัฐ `'EU'` ถูกลบไปแล้วตั้งแต่ v2.1.0 (`W1R-04-03`, `R2W4-08-05`).
- **บังคับระบอบคอมมิวนิสต์ตามรหัสประเทศใน Runtime (`src/engine.js:31480`):** `|| st.id === 'CN' || st.id === 'VN'` ทำให้แม้ `CN` หรือ `VN` จะเปลี่ยนเป็นประชาธิปไตยในเกม ก็ยังถูกปฏิบัติเป็นพรรคสังคมนิยมตลอดไป (`W4-08-09`).
- **แพะรับบาป `FALSE_FLAG` และคู่กรณีสำรอง (`src/engine.js:23893, 15539–15540, 20205`):** โยนความผิดลอบสังหารให้ `'US'` (`W1R-10-05`) และ fallback คู่ขัดแย้ง/คู่ค้าเป็น `'US'`/`'CN'` (`R2W4-08-05`).
- **Hardcode ความไม่สงบ `MM` (`L8463, 8475–8476, 11120, 11199`) และแจก `B21_Raider = 8` เฉพาะ `US` (`L898`)** (`W4-08-09`).
- **การผูกขาดประเทศปลายทางแปรพักตร์ (`src/engine.js:23482–23519` — `R2W2-09-07`):** `pickDefectionHostV240` เลือกแบบ Deterministic ทำให้ `RU` กินรวบ **48.3% (29/60 รัฐ)** ของทั้งโลก และ 34/49 ประชาธิปไตยแปรพักตร์ไปรัฐเผด็จการ.

### 1.4 วิกฤตโครงสร้าง Array-Order Starvation (Q1 vs Q4 — พิสูจน์เชิงเหตุผลด้วย A/B Permutation Test)

ข้อค้นพบที่รุนแรงที่สุดในรอบที่ 2 (`R2W4-08-01` ถึง `R2W4-08-04`, `W1R-01-09`, `W2-06-06`, `R2W2-01-09`, `R2W2-08-04`) คือระบบที่มีเพดานจำกัดระดับโลก (Global Cap) วนลูปตามลำดับการสร้างใน `Object.keys(world.states)` (`Q1: TH..TR` = ดัชนี 0–14 → `Q4: IE..NZ` = ดัชนี 45–59) โดย **ไม่ทำการ Shuffle** ผลลัพธ์จากการรัน 5 ปี × 3 Seeds (15 Sim-Years) และการทดลองกลับลำดับอาเรย์ (`NZ=0 .. TH=59`) ยืนยันความลำเอียงเชิงโครงสร้างดังนี้:

| ระบบ / ตัวชี้วัด (15 Sim-Years) | Q1 (0–14) | Q4 (45–59) | อัตราส่วน Q1/Q4 | Spearman $\rho$ | ผล A/B กลับลำดับ (`NZ..IE` vs `TR..TH`) | ตำแหน่งโค้ดและรายงานอ้างอิง |
| :--- | :---: | :---: | :---: | :---: | :--- | :--- |
| การสมรสในประเทศ (`marriagesDom`) | **204** | **1** | **204.00x** | **-0.810** | 1 vs 65 (ติดจาก Bootstrap Cap 150) | `engine.js:25150–25239, 26032–26256` (`R2W4-08-01`) |
| การสมรสข้ามประเทศ (`marriagesCross`) | **19** | **0** | **$\infty$** | **-0.502** | **พลิก 6 vs 1 (6.00x ไปฝั่ง `NZ..IE`!)** | `engine.js:26216–26242` (`R2W4-08-01`) |
| เปิดตัวทายาทวัย 22 (`debuts`) | **13** | **0** | **$\infty$** | **-0.474** | **พลิก 100% (`NZ..IE`+Q2 = 5 vs Q3+Q4 = 0)** | `engine.js:26093, 26106` (`R2W4-08-01`, `W2-06-06`) |
| ข่าวกำเนิดทายาท (`birthChronicles`) | **13** (`TH`=8) | **0** | **$\infty$** | **-0.438** | **พลิก 100% (`TH` ลดจาก 53.3% → 0%!)** | `engine.js:26067` (`R2W4-08-01`) |
| สตาร์ทอัพปีที่ 1 (`companiesY1`) | **56** | **10** | **5.60x** | **-0.371** | **`NZ..IE` พุ่ง +233% (3.3 → 11 แห่ง!)** | `engine.js:39043–39083` (`evalCursor=0`, `R2W4-08-02`) |
| ประชามติ (`referendums`) | **48** | **11** | **4.36x** | **-0.258** | 5 vs 20 (cap 6 โดยไม่ shuffle) | `engine.js:28610–28627` (`R2W4-08-04`) |
| เส้นทางชีวิต v2.7.0 (`lifePath`) | **268** | **86** | **3.12x** | **-0.742** | 34 vs 78 (ผสมกับช่องว่าง NPC 3.55x) | `engine.js:40171–40201` (`R2W4-08-02`, `R2W2-01-09`) |
| ข่าว Chronicle (`chronicleMentions`) | **20,440** | **7,856** | **2.60x** | **-0.655** | 3,134 vs 6,165 | `R2W4-08-03` |
| NPC มีชีวิตหลัง 5 ปี (`finalNpc`) | **2,572** | **1,273** | **2.02x** | **-0.853** | 427 vs 843 (Init 3.55x + Prune 2,550) | `engine.js:2547–2571, 40204–40239` (`R2W4-08-03`) |
| ประกาศสงคราม (`warsDeclared`) | **52** | **27** | **1.93x** | **-0.324** | `(t + i*3) % 60 === 0` ชนกัน 3 รัฐ `i, i+20, i+40` | `engine.js:7586–7629, 7820–7827` (`R2W4-08-04`, `W1R-08-04`) |
| ผู้บริจาคภัยพิบัติ (`Disaster Aid`) | **6 รัฐแรก 100%** | **0%** | **$\infty$** | — | แผ่นดินไหวเปรู `PE` 20 รอบ ได้ `TH,US,CN,JP,RU,IN` 20/20 (เพื่อนบ้าน `BR,AR,CO` = 0) | `engine.js:21614–21633` (`R2W2-08-04`) |

นอกจากนี้ใน `runAutonomousFullAgencyCycleV271` (`src/engine.js:40962–40988` — `W1R-01-09`) การรวมชาติอัตโนมัติยังวนตามลำดับคีย์ (`TH` เป็น index 0) แล้ว `break` ทันทีที่พบคู่แรก และใน `runAnnualLifePathAndYouthCycleV270` (`L40172` — `W2-10-02`) เพดาน `world.youthV270.length < 400` ยังทำให้ระบบสร้างเยาวชนรุ่นใหม่หยุดทำงานถาวรในระยะยาว

## เสาหลักที่ 2: 100% Organic & Natural Emergence

### คะแนนเสาหลักที่ 2: **41 / 100**

| มิติย่อย (Sub-Dimension) | คะแนน | น้ำหนัก | เหตุผลการประเมิน |
| :--- | :---: | :---: | :--- |
| 2.1 Condition-Driven vs. Forced Timers & Scripted Events | **12** | 30 | แกน `runAutonomousFullAgencyCycleV271` และ `runScandalCycleV240` ขับเคลื่อนด้วยเงื่อนไขจริง แต่ถูกทำลายโดย Day-0 Scripted Seeding, บังคับเปลี่ยนระบอบทุก 12 วัน (`W2-02-01`), `{ forced: true }` 55% Summit, และ `{ force: true }` Company Spawn |
| 2.2 Zero Magic Spawns (Conservation Laws) | **8** | 30 | ละเมิดกฎอนุรักษ์ในทุกทรัพยากรหลัก: เสกเงิน `+$60B` นิวเคลียร์, เครื่องพิมพ์ FX `dump_bonds`, `+40` ทหาร/5 วัน, `_oppV240` กระสุนฟรี, กองกำลังพันธมิตรเสกฟรี, Startup วาร์ป `$0.39B→$5B`, NPC ผู้ใหญ่เสกฟรีปีละ 1–4 คน |
| 2.3 Zero Artificial Rubber-Banding & Clamps | **10** | 20 | ดึงน้ำมัน/ชิปกลับตารางปี 2026 ทุก 20 วัน, ดึงความสัมพันธ์กลับ `58/85`, ฮีลเสถียรภาพรัฐทหารฟรี, Hard-Reset `militaryReadiness`, ย้อนคืนการออกพันธมิตร, Anti-Snowball ลงโทษ `TH` ตั้งแต่วันแรก, Deadlock แบ่งแยกดินแดน `resentment=0` |
| 2.4 Zero Hardcoded Probability Lotteries & Inversions | **11** | 20 | ลอตเตอรี่บัฟ GDP สุ่มรายเดือน (`runRandomEvents`), Dead Modulo `t % 45 === 25` vs `% 180 === 0`, รัฐประหารกลับเพิ่มเสถียรภาพ `+20–25%`, อัตรายกฟ้องศาลเป็น `0.0%` ทั่วโลก |
| **รวมเสาหลักที่ 2** | **41** | **100** | **ต่ำกว่าเกณฑ์ — ระบบออร์แกนิกถูกกลบทับด้วยทางลัดเทียม** |

### 2.1 บัญชี Forced Timers, Scripted Events และ Arbitrary Caps

1. **การ Seed เหตุการณ์และวิกฤตเทียมที่ `tick = 0` (`W1R-02-03`, `W1R-10-03`, `W2-04-04`):**
   - `ensureChronicleV220` (`engine.js:16571–16576`): ยัดรายงาน 6 ฉบับตั้งแต่วันแรก (3 ฉบับเป็น `TH`/`CITY_TH_BKK`).
   - `_v230SeededInitialActivity` (`engine.js:20659–20667`): บังคับเสนอกฎหมาย 4 ฉบับใน `['US','CN','TH','RU']` และออกคำสั่งฝ่ายบริหารใน `['DE','JP']` จนเกิดวิกฤตตอบโต้ `RETALIATION` ตั้งแต่วันที่ 0.
   - `ensureDiplomacyAndIntelV200` (`engine.js:11718–11750`): ยัดปฏิบัติการสายลับ 5 คู่ตายตัว (`US->CN`, `CN->US`, `IL->IR`, `RU->UA`, `TH->MM`) ทุกครั้งที่ `world.intelligenceOps.length === 0`.
2. **บังคับสุ่มเปลี่ยนระบอบประเทศขนาดเล็กทุก 12 วัน (`W2-02-01` — P0):**
   - `runLegislationAndPolicyCycleV230` (`engine.js:20600–20608`, รันทุก 12 วัน `t % 12 === 8` ที่ `L20835`): สุ่มยิง `triggerRegimeChangeStruggleV230` ใส่ประเทศที่ `gdpB < 800` แม้รัฐนั้นจะมีเสถียรภาพสูงถึง **80–92%** และไม่เปลี่ยนผู้นำรัฐ (`R2W4-02-06`).
3. **Forced Flags ที่ข้ามการประเมินเงื่อนไข (`W4-08-10`, `W1-09-05`):**
   - `src/engine.js:18021`: เมื่อ `CEASEFIRE` หมดอายุ ทอยโอกาส `rng.chance(0.55)` แล้วเรียก `startSummitV230(..., 'PEACE_TREATY', { forced: true })` (ซึ่งซ้ำร้ายยังล้มเหลว 100% แต่ลงข่าวปลอมใน Chronicle — `W1-09-05`).
   - `src/engine.js:39981` (`applyMidLifeSwitchV270`): เมื่อ NPC ถูกบีบออก เรียก `foundCompanyV270(..., { force: true })` ข้ามเกณฑ์ความต้องการตลาดจริง (`unmetPct >= 15`).
4. **Arbitrary Timers, Global 6-War Cap & Semi-Scripted Patrols (`W1R-08-04`, `W1R-06-04`):**
   - `src/engine.js:7585–7599, 20695`: เพดานสงครามโลก `activeGlobal < 6` + Global War Cooldown 30 วัน บล็อกสงครามที่ควรเกิดตามแรงกดดันจริง.
   - `src/engine.js:runCarrierPatrols` (`W1R-06-04`): ยามสงบสุ่มเดินวนจุดเดิม ยามสงครามมุ่งเป้า `wars[0]` เพียงเมืองเดียวโดยไม่ตรวจชายฝั่งหรือความพร้อมเรือ ขณะที่ `world.chokepoints` เป็นข้อมูลสถิต 100% (`W1R-06-03`, `R2W4-01`).

### 2.2 บัญชี Magic Spawns (การเสกเงิน, ทหาร, อาวุธ, เสบียง, บริษัท และ NPC จากอากาศ)

| หมวดหมู่ | กลไก Magic Spawn ที่ตรวจพบ | หลักฐานเชิงตัวเลข / ผลกระทบ | ตำแหน่งโค้ดและรายงานอ้างอิง |
| :--- | :--- | :--- | :--- |
| **Magic Money (คลัง/FX/หนี้)** | `advanceNuclearProgram` แจกเงินฉุกเฉิน `st.treasuryB += 60` เมื่อคลังไม่พอ โดยไม่เพิ่มหนี้สาธารณะ | ทดสอบกับ `NZ` (`treasuryB=10 < 55`): ได้กำไรสุทธิ **`+$5B`** (`10→15`) ขณะที่ `totalDebtB` คงเดิม `302.4`! | `engine.js:4560–4563` (`R2W4-08-07`, `W1R-03-01`, `W1R-04-05`) |
| **Magic Money (FX Printer)** | ปฏิบัติการ `dump_bonds` และช่องโหว่ Floor-Bump / ZLB Clamp | ปั๊มทุนสำรอง FX และ GDP ฟรี, `reserveCurrencyShares` ทะลุ 100% (`108.80%`), รัฐแยกตัวเสก FX/ทองคำฟรี | `R2W4-02-01`, `R2W4-02-05`, `R2W1-03-06`, `R2W1-04-02`, `R2W1-04-08`, `R2W1-04-09` |
| **Magic Money (Falsy-Zero & Floors)** | `treasuryB \|\| 50` / `\|\| 100`, `INTERNATIONAL_AID_CONFERENCE` (`<= $5B`), ค่าปฏิกรรมสงครามชนพื้น `$5B`, ยึดกิจการซ้ำ | คลัง `$0B` เด้งเป็น `$50B–$100B` ทันที, จ่ายค่าปฏิกรรมซ้ำ 2 ระบบ (205%) และเสกเงินให้ผู้รับแม้ผู้จ่ายหมดตัว | `R2W1-03-01`, `R2W1-08-01`, `W1-03-06`, `R2W2-08-06`, `R2W2-10-03` |
| **Magic Manpower & Equipment** | `updateFieldArmiesDaily` เสกทหาร `+40`/5 วัน, `dispatchCoalitionExpeditionaryForceV210` เสกทหาร/รถถัง/SAM, `COMPANY_PRODUCTION_RUN` & `BUILD_TEMP_FORWARD_CAMP` เสกอาวุธ/เสบียงฟรี | ความสูญเสียจากการรบไม่หักออกจากค่าย/กองทัพหลัก (`Phantom Attrition`), กองกำลังพันธมิตรปั๊มพลังแนวรบ `+48.2%` ใน 60 tick, กบฏติดอาวุธกลับบวกทหารยึดครองฟรี `+1,200`/เดือน | `engine.js:7153, 2311–2484, 14020–14090, 27903–27905` (`R2W4-08-07`, `W1R-05-02`, `W1R-05-04`, `W1R-05-05`, `W1R-07-02`, `W1R-07-03`, `W1R-08-02`, `R2W1-07-01`, `W2-07-04`) |
| **Magic Supplies** | `runSmartWarAI` Wrapper (`world._oppV240`) เสกกระสุน/เชื้อเพลิงฉุกเฉิน และเทเลพอร์ตเสบียงข้ามระบบโลจิสติกส์ | ทำลายผลของการปิดล้อมทางทะเลและการตัดสายส่งกำลังบำรุง | `engine.js:5820–5827` (`W1R-07-01`, `W1R-03-05`) |
| **Magic Corporate Teleport** | ลูปเติบโตบริษัทซ้อน 2 ระบบ + Floor Teleport `$5B` (`runEconomicSupplyNetworkCycle` + `stepCompanyLifecycleV270`) | Startup ทุน `$0.39B` วาร์ปเป็น **`$5.00B` ใน 15 วัน** และพองทะลุ `$460B` (ใหญ่กว่า NVIDIA 3.3 เท่า) ภายใน 3 ปี | `engine.js:9581–9617, 39126–39191` (`W1-03-01`, `R2W2-10-01`) |
| **Magic Adult NPCs** | `runAnnualGenerationalAndCareerCycle` เสก NPC วัย 20–30 ปีขึ้นใหม่ปีละ 1–4 คน/รัฐ เพื่อรักษายอด `42..72` คน | ข้ามสายการเกิด-เยาวชน (`kinV250`/`youthV270`) และผูกเพดานเข้ากับจำนวนเมือง (`TH` ได้ 72 คน) | `engine.js:2547–2571` (`R2W4-08-03`, `R2W4-08-07`) |

### 2.3 บัญชี Artificial Rubber-Banding, Hard-Resets, Anti-Snowball Clamps และ Probability Lotteries

1. **Rubber-Banding ดึงโลกกลับสู่ค่าตั้งต้นปี 2026:**
   - **ทรัพยากรยุทธศาสตร์ (`src/engine.js:4288–4292` — `R2W4-08-07`, `W1R-07-07`):** ทุก 20 วันดึง `sr.oil` และ `sr.semiconductors` กลับเข้าหาตารางคงที่ `STRATEGIC_RESOURCE_PROFILES[st.id]` ทีละ 20% โดยไม่สนโรงงานที่สร้างใหม่ เมืองที่ถูกยึด หรือการคว่ำบาตร.
   - **ราคาน้ำมันโลก (`src/engine.js:9864` — `R2W4-08-07`):** ดึง `gm.oilPriceIndex` กลับสู่ `100` ด้วยสูตร `oilPriceIndex * 0.85 + 15` (และตัวเรียก `runDynamicEventsCycleV170` เองก็เป็น Dead Modulo `t % 45 === 25` ขัดกับ `tick % 180 === 0` — `W1R-01-06`).
   - **ความสัมพันธ์การทูต (`src/engine.js:7663–7683` — `W1R-09-07`):** `runDiplomacyDrift` ดึงคะแนนความสัมพันธ์ทุกคู่ที่ไม่รบกันเข้าหาค่าคงที่เทียม `58` (หรือ `85` สำหรับพันธมิตร) อัตรา 4%/รอบ โดยไม่สนประวัติความขัดแย้ง.
   - **พยุงเสถียรภาพรัฐยามสงบ (`src/engine.js:7698–7700` — `W4-08-10`, `R2W2-02-03`):** รัฐที่ไม่มีสงครามได้ `stability +0.6` และ `approval +0.4` ฟรีทุกเดือน ช่วยฮีลรัฐบาลทหารและรัฐวิกฤตภายในไม่ให้ล่มสลายตามธรรมชาติ.
2. **Hard-Resets & Artificial Clamps ที่ทำลาย Domino Effect:**
   - **Anti-Snowball นับจำนวนเมืองคงที่ (`src/engine.js:9527–9530, 12093–12108` — `W1-03-03`):** นับ `myCitiesCount >= 18` และ `> 12` ทำให้ `TH` (26 เมืองตั้งต้น) โดนลงโทษเป็น *"จักรวรรดิรุกราน"* ตั้งแต่ Tick 1 โดยไม่ได้บุกใครเลย.
   - **Hard-Reset ความพร้อมรบ (`W1R-05-08`):** `runMilitaryReadinessAndBaseLogisticsCycle` เขียนทับ `militaryReadiness` ทิ้งทุก 15 วัน ลบผลจากข่าวกรอง การซ้อมรบ ภัยพิบัติ และไซเบอร์ทั้งหมด (`R2W1-10-07`).
   - **ย้อนคืนการถอนตัวออกจากพันธมิตร (`src/engine.js:14392–14412` — `W1R-09-02`):** `ensureLivingAlliancesAndResistanceV210` ดึงรัฐที่ถอนตัวแบบ Organic กลับเข้าพันธมิตรเดิมทุกรอบหากไม่มี `cur.playerEdited`.
   - **เพดานความเสียหายสงครามการค้า 12% (`src/engine.js:18569` — `R2W4-08-07`, `W1R-04-04`, `W4-02-04`)** และพื้น GDP `$120B` เมื่อถูกปิดล้อม (`W1R-03-05`) / `$50B` เมื่อขึ้นดอกเบี้ย (`R2W1-03-06`).
   - **รีเซ็ตหลังสันติภาพ (`src/engine.js:6947–6968` — `R2W4-01-07`):** `endWarPeace` ลบ `warExhaustion` หายวับใน 1 ทิก และยุบ `fieldArmies` แบบเวทมนตร์.
   - **Organic Emergence Deadlock (`R2W2-07-01` — P0):** เมืองปกติที่ `!isOccupied` มี `c.resentment = 0` ตลอดกาล ทำให้ขบวนการแบ่งแยกดินแดนแบบ Organic เกิดขึ้นไม่ได้เลยในรัฐสันติ.
3. **Pure-RNG Probability Lotteries & Logic Inversions:**
   - **ลอตเตอรี่บัฟเศรษฐกิจรายเดือน (`src/engine.js:22188–22215` — `R2W4-08-07`, `W1R-01-08`, `R2W4-10-03`):** ทุก 30 วันทอย `20% → 30%` แจกบัฟ `+0.5%` ถึง `+2% GDP` ให้ 1 รัฐแบบสุ่มสม่ำเสมอ (`r.pick(live)`) โดยไม่ตรวจ R&D หรือการลงทุนจริง (และ `v2.4.0` ยังทับ `runRandomEvents` จน Wrapper `V230` ตาย 100%).
   - **Sign Inversion ในรัฐประหารและศาล (`W2-02-02`, `R2W2-09-01`, `R2W2-09-02`):** รัฐประหารกลับเพิ่มเสถียรภาพและคะแนนนิยม `+20–25%`, ความเป็นอิสระศาลกลับขั้วกับอิทธิพลเผด็จการ, และหลักฐานคดีอิ่มตัวที่ 96–99 จนคำพิพากษา `ACQUITTED` (ยกฟ้อง) เหลือ **0.0% ทั่วโลกทั้ง 5 ระบอบ**.

## เสาหลักที่ 3: Pure Observer + God-Sandbox Edit-Only

### คะแนนเสาหลักที่ 3: **32 / 100**

| มิติย่อย (Sub-Dimension) | คะแนน | น้ำหนัก | เหตุผลการประเมิน |
| :--- | :---: | :---: | :--- |
| 3.1 Zero Read-Path State Mutations (Strict Observer Isolation) | **5** | 35 | พบ **4 P0 Read-Path Corruptors** ที่ทำลายโลกจำลองเพียงแค่ "เปิดดู" (ปลดประมุข 52/60 ประเทศ, ปั๊ม/หั่นทุนบริษัท, เฟ้อพลังนิวเคลียร์ `+2,500`/ครั้ง, ล้างกองทัพ 79.7% ของปี) + `SYN_*` Chronicle Injection + 39 `ensure*` ใน Render Paths |
| 3.2 Zero Residual Command Buttons, Dead Handlers & Boundary Leaks | **13** | 25 | ลบปุ่มสั่งการหลักได้ 93+ ปุ่มแล้ว แต่ยังเหลือ 4 ชุดปุ่มสั่งการใน Edit Center, ปุ่มสร้างเมือง/Inline Edit/เสกรายงานนอก Edit Hub, ฟอร์มตายใน R&D/Legislation, Orphan Listener `btnToggleAiTop`, 36 `uiState` ตาย, และ Listener Leak ใน Family Tree Modal |
| 3.3 Safe, Complete & Reversible God-Sandbox Edit-Only | **14** | 40 | ขาด Validation (`Infinity→null`, `NaN`, Falsy-Zero 15+ ฟิลด์), `setDiplomaticStatus` ล้าง 19 ฟิลด์ + ทิ้ง Ghost Armies, `promoteNPC`/`handleNPCSuccession` ทิ้ง Orphan 6 ระบบ + Dual-Office, `st.playerEdited` แช่แข็งการเมืองถาวร, ไร้ Undo/Confirm, ขาด Edit 9 ระบบ v2.1–v2.7 |
| **รวมเสาหลักที่ 3** | **32** | **100** | **ไม่ผ่านเกณฑ์ Pure Observer + Safe God-Sandbox** |

### 3.1 บัญชี Read-Path State Mutations (Observer Effect ขั้นรุนแรงขณะหยุดเวลา)

ตารางนี้รวบรวมทุกจุดที่การ "อ่าน/เปิดดู" หน้าต่างในโหมด Pure Observer ไปแก้ไขสถานะ `world` โดยตรง (ยืนยันด้วยการทดสอบ Node.js ที่ `tick` คงที่):

| ลำดับ | ระดับ | เส้นทาง Read-Path (UI / Read API) | ฟังก์ชันที่ถูกเรียกและผลลัพธ์การกลายพันธุ์จริง | รายงานอ้างอิงและเลขบรรทัด |
| :-: | :-: | :--- | :--- | :--- |
| 1 | **P0** | เปิดแท็บโปรไฟล์บุคคล (`renderNpcProfileTabsV270`) | เรียก `decideLifePathV270(world, n, null, { silent: true })` แต่ `{ silent: true }` ไม่กัน Mutation: ทดสอบเปิดดูประมุขทั้ง 60 ประเทศทำให้ **ประมุข 52/60 ประเทศถูกปลดตำแหน่ง**, **1 คนถูกย้ายสัญชาติ**, **เกิดบริษัทใหม่ 4 แห่ง**, และเพิ่มข่าวลง `world.chronicle` | `R2W3-03-01`, `R2W3-09-04`, `W3-06-02` (`ui.js:11070` → `engine.js:39628–39742`) |
| 2 | **P0** | เปิดหน้าแฟ้มบริษัท (`renderDedicatedEntityPage` — `company`) | เรียก `enrichCompaniesConnectionV200(world)` ซึ่งไม่ idempotent: ทดสอบเปิดหน้า 10 ครั้งขณะเกมหยุด (`tick=0`) ทำ `COMP_LOCKHEED` พุ่ง **`+$12.0B` / `+10 สัญญา`** และดูดทุน `COMP_TH_DTI` หาย **`-$83.1B (-18.5%)`** | `R2W3-09-01`, `R2W3-04-02` (`ui.js:7373–7374` → `engine.js:12063–12090`) |
| 3 | **P0** | อ่านสถิติรัฐ / อันดับโลก / Tooltip (`getStateSummaryMetrics`) | Wrapper `V120` บวกโบนัสนิวเคลียร์ `+= Math.min(2500, warheads * 8)` **ทับลงบน Cached Object เดิมแบบ In-Place**: อ่าน `US` 14 ครั้งบน tick เดียวกัน ค่า `militaryPowerScore` พุ่งจาก **`8,801 → 41,301` (`+2,500` ทุกครั้งที่อ่าน!)** | `R2W4-10-01` (`engine.js:1470–1477` → `4363–4372`) |
| 4 | **P0** | ค้นหา/เปิดหน้าเอนทิตี (`resolveEntity` / `searchAllEntities`) | เรียก `ensureWorldEntityGraph(world)` (throttle 1 tick) ที่ **เขียนทับ `world.armies` และ `world.militaryUnits` เป็นโครงเปล่า** ขณะที่ `ensureDeepMilitaryGraphV150` ติด throttle 60 ticks ส่งผลให้ Army Page / Military Hub แครช **291/365 วัน (79.7%)** และล้าง Inline Army Edits ทิ้ง | `R2W3-04-01`, `R2W3-07-01` (`engine.js:4658–4740, 4783, 5179–5185`, `ui.js:6492–6581`) |
| 5 | **P1** | เปิด Modal รายงานเจาะลึก v2.3 (`openV230SyntheticDeepModal`) | หากไม่พบข่าวตรงเงื่อนไข จะสั่ง `world.chronicle.unshift(synEv)` แทรกเหตุการณ์สังเคราะห์ปลอม `SYN_*` ลงใน Live `world.chronicle` ถาวรและติดลงไฟล์เซฟ (เรียกจาก 5 หน้าต่าง) | `R2W3-09-03`, `W3-06-04` (`ui.js:8554–8581, 9087, 9097, 9544, 9565, 9574`) |
| 6 | **P1** | กดปุ่ม `🔄 คำนวณใหม่` ในหน้า World Needs (`btnRefreshNeedsV270`) | เรียก `computeWorldNeedsV270(world)` เขียนทับ `world.needsV270.global` และ `lastUpdatedTick` ทำลายข้อมูลแนวโน้ม (Trend) ทิ้งทันทีที่กด | `R2W3-06-02` (`ui.js:11308–11312`) |
| 7 | **P1–P2** | เส้นทางเรนเดอร์ 39 จุดทั่ว `src/ui.js` (20 ฟังก์ชัน `ensure*`) | จุดวิกฤต: `renderOverlay` (`ui.js:1120`) เขียนทับ `war.attackerPotential/defenderPotential` ทุกเฟรมที่ขยับแผนที่; `renderDedicatedEntityPage` (`ui.js:6449`) เรียก `ensureNPCPowerModelV200` เพิ่ม 31 คีย์และตั้งเด็กฝึกหัดอายุ 22 ปีเป็น `'Party Leader'` (`R2W3-03-04`); `ui.js:6135` เรียก `ensurePoliticalSimulationV200` แก้ `st.factions` (`R2W3-03-08`); `watchEventsForUri` (`ui.js:4981–4984`) สลับเขียนทับ Global `world.trackedEntities` ชั่วคราว | `R2W3-09-08`, `R2W3-03-04`, `R2W3-03-08`, `W3-05-12`, `R2W3-04-02` |

### 3.2 บัญชี Residual Command Buttons, Dead Handlers และ Boundary Leaks

1. **ปุ่มสั่งการแมนนวล (Action Triggers) ที่หลงเหลือใน Edit Center (4 ชุด — `W3-09-01` ถึง `W3-09-04`, `W3-08-12`):**
   - `renderEditWarsAndAlliances` (`ui.js:4512–4647`): ปุ่ม `btnApplyDipStatus` (*บังคับใช้สถานะสงคราม/พันธมิตรทันที*), `button[data-end-war]` (*ยุติสงคราม*), `btnNewAlliance` และ `data-toggle-alliance`.
   - `renderEditNPCs` (`ui.js:4308–4309, 4367–4376`): ปุ่ม `btnEditNpcDismiss` (*ปลด*) และ `btnEditNpcArrest` (*จับกุม*) ที่ยิง `handleNPCSuccession` โดยตรง.
   - `renderEditCompaniesAndPop` (`ui.js:4760–4824`): ไม่มีช่องแก้ไขข้อมูลเลย มีเฉพาะปุ่มสั่งการ `data-boost-comp` (เสกทุน `+$15B` + อาวุธ/เสบียง) และ `btnTriggerAnnualRecruitmentNow` (เสก `JUNIOR_OFFICER` 60 คนรวดด้วย `Date.now()` ทำลาย Determinism และข้าม `MAX_NPCS` Cap).
   - `renderEditCities` / `renderEditCamps` (`ui.js:3665, 3752–3757, 3820, 3878–3883`): ปุ่ม `btnEditCityMegaStockpile` และ `btnEditCampMegaStockpile` ที่เรียก Macro ทดสอบเก่า `injectMegaStockpileIntoNode` (และแอบดูดเสบียงค่ายอื่นในรัฐเหลือไม่เกิน `900/850` โดยไม่แจ้ง — `W3-08-13`).
2. **Boundary Leaks นอก Edit Hub (3 กลุ่ม — `R2W3-09-02`, `R2W3-09-06`):**
   - ปุ่ม `+เพิ่มเมือง` (`btnMapToggleAddCity` + `inpNewMapCityName` ที่ `index.html:223–224`, `ui.js:1527–1545, 1724–1728`) เปิดให้เสกเมืองใหม่บนแผนที่โลกหลักนอก Edit Hub.
   - ฟอร์ม Inline Entity Edit 7 ชุดในหน้า Entity Dossier (`ui.js:7560–7701`: `btnSaveInlineState/City/Person/Army/Camp/Ship/Eq`) — ทั้งที่ปุ่ม `✏️ Edit` แสดงบนหน้า Entity 28 ประเภทแต่อีก 21 ประเภทกดแล้วไม่มีฟอร์มขึ้น (`W3-08-11`).
   - ปุ่ม `[data-gen-special-report]` (`ui.js:5179–5191`) และ `[data-chron-gen-special]` (`ui.js:5613–5625`) ฉีดรายงานใหม่ลง `world.chronicle` ตามคลิกผู้เล่น (และพังใน v2.7.0 จาก Signature Mismatch — `W3-07-02`, `R2W4-09-01`).
3. **Dead Controls, Orphan Listeners, Memory Leaks & Global Pollution (`W3-09-05`–`12`, `R2W3-09-05`, `R2W3-09-09`–`10`, `W3-01-02`, `W3-01-04`, `W3-01-07`):**
   - **Dead Forms:** แผง R&D (`#rdState`, `#rdBranch`, `#rdAmount` ที่ `ui.js:1994–2004`, 0 listeners — `W3-09-06`, `W3-05-03`) และ Legislation Console (`selRegimeTargetState`, `selRegimeTargetType`, `selRegimeSponsor` ที่ `ui.js:9422–9451`, 0 listeners + `selPolSponsorState` write-only — `W3-09-07`).
   - **Dead Feature & Orphan Listeners:** `renderWatchlistWhoDidWhatV270` (`ui.js:11529–11586`, 58 บรรทัด, 0 callers — `W3-09-05`), `btnToggleAiTop` (`ui.js:1955–1959, 12303` — `W3-09-08`, `W3-01-07`), `carrierMoveMode` (`ui.js:27, 1546–1560` — `W3-09-09`), `allTargets` เสียรอบ CPU sort 500+ โหนดทิ้งเปล่า + Stub `bindOccupationButtons` (`W3-09-10`), 36 `uiState` properties ตายสนิท (`W3-09-11`), แท็บใหม่ v2.7.0 ทั้ง 3 แท็บ (`needs`, `founders`, `nextgen`) ลืมผูก click listener (`W3-01-02`), ผูก listener ปุ่มกรองพงศาวดารซ้ำ **21 เท่า** (`45 × 21 = 945` listeners — `W3-01-04`).
   - **Memory Leak & Global Pollution:** `openFamilyTreeModalV250` (`ui.js:10551`) ผูก `modal.addEventListener('click', ...)` นอก `if (!modal)` รั่วทุกครั้งที่คลิกสมาชิก (`R2W3-09-05`); `window.W26_DEBUG` (`ui.js:12285`) เปิด mutable `world` บน Global Scope ใน Production (`R2W3-09-09`); ข้อความ What-If/ปุ่มทดสอบค้างอยู่หลายหน้า (`W3-09-12`, `W3-10-03`, `R2W3-04-08`).

### 3.3 บัญชี Unsafe Edit Hub Mutations และช่องว่าง God-Sandbox (`W3-08`, `R2W3-08`, `W4-05`, `R2W4-05`)

1. **P0 — ความเสียหายต่อ Data Integrity และ Entity Graph:**
   - **ไร้ Validation (`NaN` / `Infinity` → `null` / String Concatenation — `W3-08-01`, `R2W3-08-03`):** `applyPlayerEditCascade` (`engine.js:12336–12405`), `createCustomCity` (`engine.js:3397–3448`) และ 14+ ฟิลด์ใน `src/ui.js` ไม่เช็ค `Number.isFinite` และไร้ Upper Bound การกรอก `'1e309'` ทำให้ `gdpB`/`treasuryB`/`troops` เป็น `Infinity` แล้วกลายเป็น **`null` เมื่อ Save/Load** ส่วน `injectMegaStockpileIntoNode` (`engine.js:2829`) ต่อสตริง `"500" + 18000 = "50018000"`.
   - **ทำลายข้อมูลการทูต 19 ฟิลด์ + ทิ้ง Ghost Armies (`W3-08-02`, `R2W3-08-02`):** `setDiplomaticStatus` (`engine.js:2875–2876`) เขียนทับอ็อบเจกต์ความสัมพันธ์จนฟิลด์ v2.0 หาย 19 ฟิลด์ และเมื่อยุติสงครามผ่าน `data-end-war` ไม่เรียก `endWarPeace` ทิ้ง `fieldArmies` ผี + `isFrontline` ค้าง + เกิด War ID Collision (`WAR_US_CN_2026`) หากเปิดศึกซ้ำในปีเดียวกัน.
   - **Dual-Office Split-Brain & 6-System Orphan Pointers (`W3-08-03`, `R2W3-08-01`, `W4-05-01`, `W4-05-02`):** `promoteNPC` ไม่ซิงก์ `st.positions` และไม่ปลดคนเดิม ส่วน `handleNPCSuccession` (`engine.js:10925–10979`) ไม่เรียก `unassignNPCFromPosts` บนผู้สืบทอด (ทำให้ควบ 2 ตำแหน่งพร้อมกัน) และ `unassignNPCFromPosts` ลืมล้าง 6 ระบบ (`factions`, `armies`, `militaryUnits`, `partyV260`, `kinV250.houses`, `npc.assignedNodeId`) แถมโหมด `'dismissed'` แต่งตั้งคนเดิมที่เพิ่งปลดกลับมารับตำแหน่งทันที.
   - **AI ตาบอดต่อการแก้ไข God-Sandbox (`R2W4-05-01`–`04`):** เสก 500 หัวรบนิวเคลียร์ + `$5T` ให้รัฐเล็ก → โลก AI ตาบอด 100% (ไร้ Counter-Coalition, ไร้ Sanctions); พิมพ์ผิด `'Collective Defence'` (ตัว `c`) ใน `btnNewAlliance` (`ui.js:4639`) ทำให้ Engine (`L11786`) ไม่นับเป็น Defense Pact; พลิก `DE` เป็น `Military_Junta` → NATO/EU ไม่ขับออกและไม่คว่ำบาตร.
2. **P1–P2 — การแช่แข็งถาวร, ค่าเด้งกลับ, ไร้ Safety Net และช่องว่าง v2.1–v2.7:**
   - **แช่แข็งระบบการเมืองถาวร (`W3-08-06`, `W1R-01-04`, `W4-05-04`):** `st.playerEdited = true` (`engine.js:12377`) ไปติด `if (!st.playerEdited)` (`engine.js:12704`) หยุดการอัปเดต `economicPressure`, `oppositionPressure`, `militaryLoyalty`, `coalitionStability` ของรัฐนั้นตลอดกาล.
   - **แก้พลเรือน 1 คนทุบกองทัพทั้งประเทศ (`R2W3-08-04`):** `applyPlayerEditCascade('npc')` (`engine.js:12357`) ใช้ `|| a.stateId === npc.stateId` การแก้ Loyalty ของข้าราชการพลเรือน 1 คนทำ `ARMY_US_1.readiness` ร่วงจาก `92 → 67 → 50 → 38`.
   - **Falsy-Zero Blocking `0` ใน 15+ ฟิลด์ (`W3-08-04`):** ใช้ `Number(val) || fallback` ทำให้ตั้ง `stability = 0`, `readiness = 0`, `informantsCount = 0` ไม่ได้เลย.
   - **Silent Overwrites & No-Op Edits:** `btnSaveInlineEq` แก้บน Shallow Clone แล้วทิ้งทันที (หรือทับ Singleton Catalog — `W3-08-09`, `R2W3-09-07`), การแก้ Army/Ship ถูกทับใน 60 ticks และหาย 100% หลัง Save/Load (`W3-08-05`), การลบสมาชิกพันธมิตรเด้งกลับหลัง Save/Load (`W3-08-08`), `btnCreateNewCarrier` เสกกองเรือกลางแผ่นดินให้รัฐ Landlocked (`R2W3-08-07`), `renderEditIntelligenceAndCovert` ยอมให้สร้างสายลับสอดแนมตัวเอง `SPYNET_US_US` (`R2W3-08-09`), และ Stored XSS ไร้ `escapeHtml` (`R2W3-08-11`, `W3-07-03`).
   - **ไร้ Confirmation & ไร้ Undo/Redo 100% (`R2W3-08-06`):** 0 `confirm()` และ 0 Undo Stack ทั้ง `src/ui.js` บวกบั๊ก Double-Arrest ที่ไปลดขั้น ส.ส. คนอื่นเป็น `SENIOR_OFFICIAL` โดยไม่มีทางปล่อยตัวคืน.
   - **Coverage Gap 9 ระบบใหญ่ v2.1–v2.7 (`W3-08-10`, `R2W3-08-13`, `R2W4-05-07`):** Edit Hub ยังติดอยู่ยุค v2.0 — แก้ไขไม่ได้เลยในระบบ Central Bank/Debt, Parties/Parliament, Houses/Dynasties, Underground/Referendums, Companies v2.7/Needs, Youth/Life Paths, Trade Wars/Laws/Refugees, Disasters/Scandals/Plots, Nuclear/DEFCON และ Regime/City Ownership Transfer.

## แผนและรายการตรวจสอบการปฏิบัติตามกฎบัตร 3 เสาหลักสู่คะแนน 100/100 (Master Compliance Checklist)

เพื่อให้ **World 2026** บรรลุ **100/100 ในทั้ง 3 เสาหลัก** อย่างพิสูจน์ได้ด้วย Automated Regression Tests ควรดำเนินการตามลำดับ 4 ระยะ (Phase 0–3) ดังนี้

### ระยะที่ 0: หยุดการทำลายสถานะโลกทันที (P0 Stop-the-Bleeding — เป้าหมาย: กู้ Pure Observer Read Integrity)
- [ ] **0.1 ปิด Read-Path Corruption ใน `renderNpcProfileTabsV270` (`src/ui.js:11070`, `engine.js:39628`):** เพิ่ม `{ readOnly: true }` หรือเรียก Pure Preview `computeLifePathScoresV270` แทน `decideLifePathV270` ห้าม mutate `person`, `world.companies`, `world.lifePathV270` หรือ `world.chronicle` ขณะเปิดดูโปรไฟล์ (`R2W3-03-01`, `R2W3-09-04`).
- [ ] **0.2 ถอด `enrichCompaniesConnectionV200` ออกจาก `renderDedicatedEntityPage` (`src/ui.js:7374`):** ย้ายตรรกะปรับทุน/สัญญาบริษัทไปรันเฉพาะใน Simulation Tick ของ `engine.js` เท่านั้น (`R2W3-09-01`, `R2W3-04-02`).
- [ ] **0.3 แก้ In-Place Cache Mutation ใน `getStateSummaryMetrics` (`src/engine.js:1470–1477, 4363–4372`):** ย้ายโบนัสนิวเคลียร์เข้าก่อนบันทึก `_summaryCache` หรือคืน Shallow Copy แทนการบวก `+2,500` ทับ `cached.data` (`R2W4-10-01`).
- [ ] **0.4 หยุดการล้าง `world.armies` ใน `ensureWorldEntityGraph` (`src/engine.js:4683–4740`):** เปลี่ยนจาก destructive overwrite เป็น non-destructive merge เฉพาะโครงสร้าง และให้ `ensureDeepMilitaryGraphV150` bypass throttle เมื่อพบฟิลด์หาย (`R2W3-04-01`).
- [ ] **0.5 แยก Ephemeral Preview ใน `openV230SyntheticDeepModal` (`src/ui.js:8554–8581`):** ห้าม `world.chronicle.unshift(synEv)` ขณะเปิด Modal อ่านรายงาน (`R2W3-09-03`).
- [ ] **0.6 ย้ายการเรียก `Engine.ensure*` ทั้ง 39 จุดออกจาก UI Render Paths (`src/ui.js` รวมถึง `renderOverlay` `L1120`):** รันให้ครบครั้งเดียวใน `createInitialWorld()` และ `migrateWorld()`, และแก้ `watchEventsForUri` (`L4981`) ไม่ให้สลับทับ Global `world.trackedEntities` (`R2W3-09-08`).

### ระยะที่ 1: บรรลุเสาหลักที่ 1 — 100% Strict Neutrality (เป้าหมาย: 24 → 100/100)
- [ ] **1.1 ลบ `playerStateId` และรวม Flag AI เป็นหนึ่งเดียว (`src/engine.js:6111–6112`, 14+ จุด, `src/ui.js:1983`):** ลบ `world.playerStateId` (หรือตั้งเป็น `null` เสมอใน Pure Observer), ลบเงื่อนไข `!world.aiSandbox && st.id === world.playerStateId` ทั้ง 14 จุด, และรวม `world.aiSandbox` / `world.autonomousSandbox` เป็นความจริงเดียวที่เปิดตลอดเวลา (`W4-08-01`, `W1R-01-03`, `W1-01-02`).
- [ ] **1.2 กวาดล้าง `'TH'` Defaults & Fallbacks ทั้ง Engine และ UI:**
  - `engine.js`: ลบ `a === 'TH' || b === 'TH'` (`L766–769`), ลบสูตรลดอาวุธเฉพาะไทย (`L890–896, 5499`), ลบ override เฉพาะ `CITY_TH_NKI` และ whitelist โรงงานชิปไทย (`L8599–8677`), ตั้ง `watchlist`, `watchlistItems`, `trackedEntities` เป็น `[]` (`L497, 3340, 5192`), สุ่มเป้าหมายรายงาน Chronicle วันแรกแทน `TH` (`L16571`), แก้ fallback `'TH'` ทุกจุด (`L3398, 8410, 9920, 28772, 36957, 37027, 37366, 38417, 39411, 40293, 40621`) ให้คืน `null` หรือเลือกแบบไดนามิก (`W4-08-02`–`08`, `R2W4-08-06`, `R2W1-02-05`).
  - `ui.js` & `index.html`: ตั้ง `currentEntityUri: 'world:WORLD'`, `entityHistoryStack: ['world:WORLD']`, `navHistory: []`, `dossier*/selectedEdit* = null`, ลบ Boot Camera Hijack `'ASIA'` (`L1774`), เปลี่ยน `ASEAN_TH` เป็น `SE_ASIA` (`index.html:165`), เปลี่ยนชื่อ CSG ใหม่ไม่ให้ใช้ `Chakri-Vanguard` (`L4028`), เปลี่ยน `members: ['TH','US']` (`L4640`) เป็น `[]`, และแทนที่ `'TH'` fallback ทั้ง ~25 จุดด้วย `Object.keys(world.states).sort()[0]` (`W3-01-03`, `W4-08-05`, `R2W3-01-05`).
- [ ] **1.3 ปรับสมดุลข้อมูลตั้งต้นของไทยให้สมจริงตามสัดส่วนโลก (`W4-08-03`, `W1R-02-01`, `W1R-05-01`):** ปรับลดจำนวนเมือง (จาก 26 → 6–8 เมือง), ฐานทัพ (จาก 8 → 2–3 แห่ง), NPC ตั้งต้น (ปรับสมดุล Q3–Q4 ขึ้นมาใกล้เคียงขนาดรัฐจริง), ใช้เทมเพลตตั้งชื่อกองเรือมาตรฐานเดียวกับทุกรัฐ, และคำนวณ `leaderId` ของพันธมิตรจาก GDP/อำนาจรวมแทนล็อก `'TH'`.
- [ ] **1.4 ถอด Hardcoded Superpower Cartels & Country ID Checks ใน Runtime (`R2W4-08-05`, `W4-08-09`, `W1R-10-05`, `R2W2-09-07`):**
  - แทนที่ `['US','CN','DE','FR','RU','KR']` (`L4109`) ด้วยเงื่อนไขไดนามิก `defenseIndustry >= 75 || techLevel >= 80`.
  - แทนที่ `st.id !== 'US' && st.id !== 'CN'` (`L4299`) ด้วย `!isMajorArmsExporter(st)`.
  - แทนที่ชมรมคว่ำบาตรนิวเคลียร์ (`L4572`, ตัด `'EU'` ออก) ด้วยเงื่อนไข `gdpB >= 1500 || warheads >= 50`.
  - เปลี่ยน `L31480` ให้อ่านเฉพาะ `st.regimeCategory`/`governmentType` (ตัด `CN`/`VN` ออก), เปลี่ยน `FALSE_FLAG` (`L23893`) และ `pickDefectionHostV240` (`L23482`) ให้ใช้ความสัมพันธ์และอุดมการณ์จริงแทน `'US'`/`'RU'`.
- [ ] **1.5 กำจัด Array-Order Starvation (Q1 vs Q4) ครบทั้ง 8 ระบบ (`R2W4-08-01`–`04`, `W2-05-01`, `R2W2-08-04`, `W1R-01-09`):**
  - จัดสรร `buildKinGraphV250` แบบ **Round-Robin ข้ามทั้ง 60 รัฐ** และ Fisher-Yates shuffle `aliveNpcs` / `marriageCands` ใน `runAnnualKinCycleV250`.
  - สุ่มลำดับ `liveStates` / `world.npcs` ใน `runAnnualLifePathAndYouthCycleV270`, สุ่ม `evalCursor` ตั้งต้นแบบ Stratified ใน `runWeeklyEntrepreneurEvalV270`, และเชื่อม `applyLinkNeedsCareerWeightsV270` เข้า `stepDay` แบบหมุน cursor ครบทุกคน.
  - เปลี่ยนสูตร stagger สงคราม `L7824` จาก `(t + i * 3) % 60 === 0` (ที่ชนกัน 3 รัฐ `i, i+20, i+40`) เป็น `(t + i) % 60 === 0` บนลำดับที่ shuffle ทุก 60 วัน และ shuffle ก่อนลูปที่มี Global Cap ใน `runReferendumCycleV250`, `runAssassinationCycleV240`, `runSummitCycleV230`, `runAutonomousFullAgencyCycleV271` และ `evaluateDisasterInternationalAidV240` (ให้เลือกผู้บริจาคตามภูมิภาค/ความสัมพันธ์/คลังจริง).
  - ลบ `if (count === 0)` Fallback ที่ปั๊ม `parties[0]` (`PTY_1`) ใน 6 Party Hooks (`W2-05-01`) และปกป้องรัฐที่มี NPC ต่ำกว่าค่าเฉลี่ยใน Global Pruning 2,550 (`R2W4-08-03`).

### ระยะที่ 2: บรรลุเสาหลักที่ 2 — 100% Organic & Natural Emergence (เป้าหมาย: 41 → 100/100)
- [ ] **2.1 ถอด Forced Timers & Day-0 Scripted Seeding:** ลบการยัดกฎหมาย/คำสั่ง/สายลับตายตัวที่ `tick = 0` (`W1R-02-03`, `W1R-10-03`), ลบการสุ่มเปลี่ยนระบอบทุก 12 วันของรัฐที่ `gdpB < 800` เมื่อเสถียรภาพสูง (`W2-02-01`), แทนที่ `{ forced: true }` (`L18021`) และ `{ force: true }` (`L39981`) ด้วยการประเมินเงื่อนไขความพร้อมและทุนจริง (`W4-08-10`).
- [ ] **2.2 บังคับใช้กฎอนุรักษ์ (Zero Magic Spawns — Conservation Laws):**
  - **การคลัง/การเงิน:** แก้ `advanceNuclearProgram` (`L4560`) ให้ปฏิเสธเมื่อคลังไม่พอหรือออกพันธบัตรที่บวก `sovereignDebt.totalDebtB` จริง; แก้ Falsy-Zero `treasuryB || 50/100` (`R2W1-03-01`); ปิดช่อง `dump_bonds` FX Printer (`R2W4-02-01`) และ `INTERNATIONAL_AID_CONFERENCE` / ค่าปฏิกรรมสงคราม `$5B` floor (`R2W1-08-01`, `R2W2-08-06`); Normalize `reserveCurrencyShares` ให้เท่ากับ 100% เสมอ.
  - **การทหาร/โลจิสติกส์:** หักกำลังพลและอาวุธจริงจากค่าย/กองทัพเมื่อเกิดความสูญเสีย (`R2W1-07-01`); การเติมกำลัง `+40` (`L7153`), `_oppV240` (`L5820`), กองกำลังพันธมิตร (`L14020`), และการผลิตของบริษัทกลาโหม (`L2465`) ต้องเบิกจ่ายจากกำลังพลสำรอง วัตถุดิบ โรงงาน และงบคลังจริง (`W1R-05-02`, `W1R-07-01`–`03`); แก้ Sign Inversion กบฏบวกทหารยึดครอง (`W2-07-04`).
  - **บริษัทและประชากร:** ลบ Floor Teleport `$5B` ของ Startup (`R2W2-10-01`) และยุบลูปเติบโตซ้อน 2 ระบบ; ลดการเสก NPC ผู้ใหญ่กลางอากาศและเปิดทางให้ `youthV270` ไหลเข้าสู่ `world.npcs` อย่างต่อเนื่องโดยแก้เพดาน `< 400` (`W2-10-02`).
- [ ] **2.3 แทนที่ Rubber-Banding และ Hard-Resets ด้วยพลวัตจากโครงสร้างจริง:**
  - คำนวณ `sr.oil` / `sr.semiconductors` (`L4288`) จากโรงงาน/เมืองที่ครองอยู่จริงและคู่ค้าที่เปิดการค้า แทนการดึงกลับ `STRATEGIC_RESOURCE_PROFILES`.
  - แทนที่ `runDiplomacyDrift` (`L7663`, ค่าคงที่ `58/85`) และ `oilPriceIndex` rubber-band (`L9864`) ด้วยสมดุลจากผลประโยชน์ การค้า และอุปสงค์-อุปทานจริง.
  - แก้ Anti-Snowball (`L9527, 12093`) ให้นับเฉพาะเมืองที่ยึดมาเพิ่ม (`cities.length - initialCityCount`) แทนจำนวนเมืองตั้งต้น (`W1-03-03`).
  - ยกเลิก Hard-Reset ของ `militaryReadiness` (`W1R-05-08`), ยกเลิกการดึงรัฐกลับเข้าพันธมิตรใน `ensureLivingAlliancesAndResistanceV210` (`W1R-09-02`), ให้ `warExhaustion` ค่อยๆ ลดลงหลังสันติภาพ (`R2W4-01-07`), และเปิดทางให้เมืองปกติสะสม `resentment` จากภาษี/ความไม่เป็นธรรมเพื่อแก้ Deadlock แบ่งแยกดินแดน (`R2W2-07-01`).
- [ ] **2.4 กำจัด Pure-RNG Lotteries & Sign Inversions:** แทนที่ลอตเตอรี่บัฟ GDP ใน `runRandomEvents` (`L22188`, พร้อมลบ Dead Wrapper `L20736` — `R2W4-10-03`) ด้วยเหตุการณ์ที่ขับเคลื่อนจาก R&D/การลงทุนจริง; แก้ Dead Modulo (`W1R-01-05`, `W1R-01-06`, `R2W1-01-01`); แก้ Sign Inversion ใน `triggerMilitaryCoup` (`W2-02-02`) และ `rollVerdictV240` (`R2W2-09-01`, `R2W2-09-02`) เพื่อให้เกิดการยกฟ้องตามความอิสระของศาลจริง.

### ระยะที่ 3: บรรลุเสาหลักที่ 3 — Pure Observer + Safe God-Sandbox Edit-Only (เป้าหมาย: 32 → 100/100)
- [ ] **3.1 ล้าง Command Buttons, Boundary Leaks & Dead UI (`W3-09-01`–`12`, `R2W3-09-02`–`10`, `W3-01-02/04/07`):**
  - ลบหรือแปลง 4 ชุดปุ่มสั่งการใน Edit Center (`btnApplyDipStatus`/`data-end-war`, `btnEditNpcDismiss`/`Arrest`, `data-boost-comp`/`Grand Intake`, `MegaStockpile`) ให้เป็น Edit-Only ฟิลด์ตัวเลขที่ผ่าน Safe API.
  - ย้าย `+เพิ่มเมือง` (`index.html:223–224`) เข้า Edit Hub, เปลี่ยน Inline Edit 7 ชุดใน Entity Dossier เป็นปุ่มลิงก์ข้ามไป Edit Hub (`R2W3-09-06`), เปลี่ยนรายงานพิเศษใน Watchlist/Chronicle เป็น Read-Only Preview ไม่เขียน `addChronicle`.
  - ลบ Dead Controls ใน R&D (`L1994`) และ Legislation (`L9422`), ลบ `btnToggleAiTop` (`L1955, 12303`), ลบ `carrierMoveMode` (`L27, 1546`), ลบ `allTargets` & `bindOccupationButtons`, เก็บกวาด 36 `uiState` ตาย, แก้ Listener Leak ใน `openFamilyTreeModalV250` (`L10551`), ซ่อม Listener 3 แท็บ v2.7.0 + ย้าย Chronicle Filter Listener ออกนอกลูป 21 รอบ (`W3-01-02, 04`), เชื่อมหรือลบ `renderWatchlistWhoDidWhatV270`, และครอบ `window.W26_DEBUG` ด้วยเงื่อนไข Debug Mode.
- [ ] **3.2 สร้าง Safe Mutation Layer (`SandboxMutator`) และปิด P0–P1 ของ Edit Hub (`W3-08`, `R2W3-08`, `W4-05`, `R2W4-05`):**
  - สร้าง `sanitizeNumber(raw, { min, max, integer, fallback })` ป้องกัน `NaN`, `Infinity`, String Concatenation และแทนที่ Falsy-Zero (`Number(v) || fb`) ทั้ง 15+ ฟิลด์, พร้อม `escHtml()` ป้องกัน Stored XSS ทั่ว UI (`R2W3-08-03`, `W3-08-04`, `R2W3-08-11`).
  - แก้ `setDiplomaticStatus` ให้ `Object.assign` คง 19 ฟิลด์การทูตเดิมและเรียก `endWarPeace` + ใช้ War ID ไม่ชนซ้ำ (`W3-08-02`, `R2W3-08-02`).
  - แก้ `unassignNPCFromPosts` ให้ล้างครบ 6 ระบบย่อย และให้ `promoteNPC`/`handleNPCSuccession` เรียก `unassignNPCFromPosts` บนทั้งคนเก่าและผู้สืบทอดเพื่อปิด Dual-Office Split-Brain (`W3-08-03`, `R2W3-08-01`).
  - ลบการแช่แข็งถาวร `if (!st.playerEdited)` (`engine.js:12704`), แก้ `|| a.stateId === npc.stateId` (`engine.js:12357`) ให้กระทบเฉพาะ ผบ.กองทัพ/ผบ.สส./รมว.กลาโหม, แก้ typo `'Collective Defence'` → `'Collective Defense'` (`ui.js:4639`), เก็บการแก้ Equipment ใน `world.equipmentOverrides`, และตั้ง `al.playerEdited = true` + `frontlineDirty` + `logisticsDirty` อย่างสม่ำเสมอ.
  - เพิ่ม **Confirmation Modal** สำหรับการแก้ไขที่มีผลกระทบสูง และ **Undo Snapshot Stack (3–5 ขั้น)** ใน Edit Hub (`R2W3-08-06`).
  - ขยาย Edit Hub และ `applyPlayerEditCascade` ให้ครอบคลุม 9 ระบบ v2.1–v2.7 (Finance/Debt, Parties, Houses, Underground/Referendums, Companies v2.7/Needs, Youth/Life Paths, Trade/Laws/Refugees, Disasters/Scandals, Nuclear/Regime/City Transfer) พร้อมให้ AI ตอบสนองต่อการเปลี่ยนแปลง God-Sandbox ได้จริง (`W3-08-10`, `R2W3-08-13`, `R2W4-05-01`–`04`).

### ระยะที่ 4: Automated CI Gatekeepers (เกณฑ์ทดสอบอัตโนมัติใน `tests/` เพื่อล็อก 100/100 ถาวร)
- [ ] **Gate 1 (Strict Neutrality Gate):** ทดสอบ Static Scan ห้ามมี `'TH'` / `playerStateId` ในตรรกะเกมและ UI defaults (ยกเว้นตารางข้อมูลประเทศตั้งต้นที่สมดุลและ Localization), พร้อมรัน **A/B Reversed-Order Symmetry Test 3 ปี** ยืนยันว่าอัตราส่วน Q1/Q4 ของ `marriages`, `debuts`, `birthChronicles`, `lifePath`, `companiesY1`, `referendums`, `warsDeclared` และ `disasterAid` อยู่ภายในช่วง `[0.75, 1.35]` (ไม่มีความลำเอียงตามลำดับคีย์อย่างมีนัยสำคัญ).
- [ ] **Gate 2 (Organic Conservation Gate):** ทดสอบ Invariant ว่าไม่มีฟังก์ชันใดเสกเงินคลังโดยไม่เพิ่มหนี้/รายได้ (`advanceNuclearProgram`, `dump_bonds`, `reparations`), ไม่มีกำลังพล/อาวุธเพิ่มโดยไม่หักแหล่งที่มา, และไม่มีการเปลี่ยนระบอบเมื่อ `stability >= 75`.
- [ ] **Gate 3 (Pure Observer Zero-Diff Gate):** ทดสอบ Deep Snapshot Diff (`JSON.stringify(world)` ก่อน vs หลัง) เมื่อเรียกทุกฟังก์ชัน Read/Render (`getStateSummaryMetrics` 10x, `resolveEntity` ทุกประเภท, เปิดโปรไฟล์ประมุข 60 ประเทศ, เปิด Company/Alliance/War/State/City/Person Pages และ Modal ทุกรูปแบบ) ที่ `tick` คงที่ **ต้องได้ Diff = 0 bytes (100% Bit-Exact Read-Only)**.
- [ ] **Gate 4 (God-Sandbox Safety Gate):** ทดสอบ Fuzzing Input (`NaN`, `Infinity`, `1e309`, `-999`, `0`, `"><img src=x>`) บนทุก Edit API และตรวจสอบว่า Save → Load Round-Trip (`serializeWorldForSave` → `migrateWorld`) คงค่าที่ผู้เล่นแก้ไขไว้ได้ครบ 100% โดยไม่ทิ้ง Orphan Pointers หรือ Dual-Officeholders.
