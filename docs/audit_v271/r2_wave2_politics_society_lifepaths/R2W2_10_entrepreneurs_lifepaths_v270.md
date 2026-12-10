# รายงานตรวจสอบเชิงลึก รอบที่ 2 (Pass-2 Deep Forensic Re-Audit — `R2W2-10`): ผู้ประกอบการ 16 เซกเตอร์ ความต้องการของรัฐ เยาวชน และ 8 เส้นทางชีวิตคนรุ่นใหม่ (`v2.7.0`)

- **รหัสผู้ตรวจ:** Auditor R2W2-10 (Pass-2 Deep Forensic Re-Audit — Entrepreneurs, 16 Sectors, Needs, Youth Cohort & 8 Next-Gen Life Paths)
- **โปรเจกต์เป้าหมาย:** World 2026 v2.7.1 (`/working_dir/c_e0709140ac013b10/world2026_dev/src/engine.js`, `src/ui.js`)
- **วันที่ตรวจสอบ:** 2026-12-10
- **โหมดการทำงาน:** Read-Only Pass-2 Deep Forensic Re-Audit (ไม่แก้ไขไฟล์ใดๆ ใน `world2026_dev/`)
- **การคัดกรองไม่ให้ซ้ำกับรอบที่ 1:** ตรวจสอบ `W2_10_entrepreneurs_lifepaths_v270.md` (`W2-10-01` ถึง `W2-10-13`) ครบถ้วนแล้ว รายงานฉบับนี้บันทึกเฉพาะ **ข้อค้นพบใหม่ที่ลึกกว่าเดิม 100% (Zero Duplicates)** พร้อมหลักฐานจากการรัน Node.js Probe จำลองจริงระยะยาว **10 ปี (3,650 ticks)** ข้าม 2 Seeds (`202611717` และ `202600001`) และ Unit Edge-Case Probes
- **เลนส์หลักในการประเมิน:** 100% Organic & Natural Emergence, 100% Strict Neutrality, Economic & Equity Conservation, และ Cross-Era Integration Integrity

## สรุปภาพรวมผลการตรวจสอบรอบที่ 2 (`R2W2-10-01` ถึง `R2W2-10-11`)

| ระดับความรุนแรง | จำนวน | รหัสรายการใหม่ |
|---|---:|---|
| **P0 (Critical)** | 3 | `R2W2-10-01`, `R2W2-10-02`, `R2W2-10-03` |
| **P1 (High)** | 5 | `R2W2-10-04`, `R2W2-10-05`, `R2W2-10-06`, `R2W2-10-07`, `R2W2-10-08` |
| **P2 (Medium)** | 3 | `R2W2-10-09`, `R2W2-10-10`, `R2W2-10-11` |
| **P3 (Low)** | 0 | — |
| **รวมทั้งหมด** | **11** | `R2W2-10-01` – `R2W2-10-11` |

### สรุปตัวชี้วัดหลักจาก Node.js 10-Year Soak Probe (`3,650 ticks`)

- **Seed `202600001` (รันครบ 10 ปี / 3,650 ticks, ปี 2026 → 2036):**
  - บริษัทตั้งใหม่รวม `408`, IPO `336`, M&A `22`, ล้มละลาย `216`, ยึดเป็นรัฐวิสาหกิจ `13`, ย้ายฐาน `5`, คงเหลือ `220` แห่ง (ชนเพดาน)
  - สตาร์ทอัพที่ถูกติดตาม `386` แห่ง → **ถูกวาร์ปทุน (`<4.5B → 5.0B` ภายใน 15 วันโดยไม่ผ่าน IPO) ถึง `380` แห่ง (98.4%)**, ถูกเขียนทับ `supplyChainRole` เป็นสายการผลิตอาวุธ `377` แห่ง (97.7%), ถูกยัด `militaryContracts > 0` ทั้งที่ไม่ใช่สายกลาโหม `379` แห่ง (98.2%)
  - `ownersV270` หลัง IPO: `213/213` บริษัท (100%) ไม่มีการ dilute หุ้นหรือเพิ่ม `PUBLIC_FLOAT`
  - Dangling Company IDs หลัง M&A/Bankruptcy: `founder.companiesV270 = 131`, `npc.assignedNodeId = 233`, `party.links.companyIds = 273`
  - เยาวชน `world.youthV270 = 288` (active `124`, converted `164`), ความต่อเนื่อง `educationChoiceV270 === careerChoiceV270` = `59/164` (36.0%), สูญเสียประวัติ `EDUCATION_PATH` = `95/95` (100% ของ NPC ที่ยังอยู่)
  - 8 เส้นทางชีวิต (`trackCounts`): `BUSINESS: 109`, `MILITARY: 79`, `POLITICS: 63`, `ACADEMIA: 28`, `MEDIA: 27`, `CIVIL_SERVICE: 17`, `UNDERGROUND: 1`, `EMIGRATE: 0`
  - `CEO_DIRECTOR` ปลอมที่ไม่ได้คุมบริษัทใดเลย: **`152` คน** (มากกว่า CEO จริง `141` คน!)
  - บันไดการเมือง (`politicsLadderV270`): `LOCAL_ORGANIZER: 586` (94.8%), `CITY_COUNCILOR: 15`, `CITY_GOVERNOR: 9`, `NATIONAL_MP: 5`, `CABINET_MINISTER: 3`, **`PARTY_LEADER: 0`**
- **Seed `202611717` (รันได้ถึง tick `2192` / ปี `2032` ก่อน crash ใน `startLeadershipContestV260` จาก `st` เป็น `undefined` ที่ `src/engine.js:1184`):**
  - สตาร์ทอัพที่ถูกติดตาม `272` แห่ง → **ถูกวาร์ปทุน `265` แห่ง (97.4%)**, ถูกเขียนทับ `supplyChainRole` `255` แห่ง (93.8%), ถูกยัด `militaryContracts > 0` `265` แห่ง (97.4%)
  - เยาวชน `187` (active `113`, converted `74`), ความต่อเนื่องการเรียน→อาชีพ `18/74` (24.3%), สูญเสียประวัติ `EDUCATION_PATH` `64/64` (100%)
  - พบ Non-Viable Softmax Leak ใน `recentDecisions`: `UNDERGROUND` (`score <= 2`) = `1`, `EMIGRATE` (`score <= 3`) = `1`
  - `CEO_DIRECTOR` ปลอม `116` คน vs CEO จริง `140` คน; บันไดการเมือง `LOCAL_ORGANIZER: 613`, `PARTY_LEADER: 0`

## รายละเอียดข้อค้นพบใหม่ทั้งหมด (`R2W2-10-01` – `R2W2-10-11`)

### `R2W2-10-01` — Startup Capital Teleportation (`$0.39B → $5.00B` ใน 15 วัน) และ Double-Mutation ข้ามระบบใน `runEconomicAndCompanyCycle` ทำลายระบบเติบโต ภาษี และการควบรวมกิจการ

- **ระดับความรุนแรง:** P0
- **ฟังก์ชันและตำแหน่งโค้ด:**
  - `runEconomicAndCompanyCycle` — `src/engine.js:9581–9617` (เฉพาะจุดวิกฤต `L9605`, `L9609–9612`)
  - `foundCompanyV270` — `src/engine.js:38543`
  - `runMonthlyEntrepreneurAndLifecycleV270` — `src/engine.js:39145–39218`
- **หลักฐานจาก Node.js Probe:**
  - **Seed `202611717`:** สตาร์ทอัพถูกวาร์ปทุนจาก `<$4.5B` ไปเป็น `$5.00B` โดยไม่ผ่าน IPO ถึง **265 จาก 272 แห่ง (97.4%)** ภายในเวลา **15 วันเป๊ะ** หลังก่อตั้ง:
    - `COMP_V270_TH_1` (`CYBER_INFO_SECURITY`): `1.322B → 5.000B` ที่ `tick=42` (`ageDays: 15`)
    - `COMP_V270_TH_2` (`CYBER_INFO_SECURITY`): `0.395B → 5.000B` ที่ `tick=42` (`ageDays: 15`, ทุนพุ่ง +1,166% ในวันเดียว!)
    - `COMP_V270_US_4` (`FINANCE_CREDIT`): `0.853B → 5.000B` ที่ `tick=42` (`ageDays: 15`)
  - **Seed `202600001` (10 ปี):** สตาร์ทอัพถูกวาร์ปทุน **380 จาก 386 แห่ง (98.4%)** ภายใน 15 วัน ทำให้เกิด IPO พุ่งผิดธรรมชาติถึง **336 ครั้ง** (82% ของบริษัทตั้งใหม่) ขณะที่ M&A เกิดเพียง **22 ครั้ง** ตลอด 10 ปี และ `CAMP_TW_HUALIEN` สะสม `spareParts` สูงถึง **45,805 หน่วย** (`CAMP_ID_MAIN`: **15,501 หน่วย**)
- **สาเหตุเชิงลึก (Root Cause):**
  1. `foundCompanyV270` (`L38543`) ก่อตั้งสตาร์ทอัพด้วยทุนเริ่มต้น `baseCapB` ช่วง `0.20B–3.00B` ที่ `t % 30 === 27` แต่หลังจากนั้นเพียง 15 วัน ลูปเศรษฐกิจยุคเก่า `runEconomicAndCompanyCycle` (`L9609–9612`) รันบน `world.companies` ทั้งหมดโดยไม่แยกสตาร์ทอัพ V2.7.0 และบังคับพื้นขั้นต่ำ `5.0B`:
     ```js
     const growth = (co.productivity / 100) * (st.supplyChainHealthPct || 95) / 100 * 0.6;
     co.capitalB = rnd1(Math.max(5, co.capitalB + growth));
     co.exportRevenueB = rnd1(co.capitalB * 0.14);
     st.treasuryB = rnd1(st.treasuryB + co.exportRevenueB * 0.04);
     ```
  2. เกิด **Double-Mutation** ทุกเดือน: `runEconomicAndCompanyCycle` บวกทุนแบบ additive (`+$0.35B–$0.6B`) และเขียนทับ `exportRevenueB = capitalB * 0.14` พร้อมหักภาษีเข้าคลังรัฐ จากนั้นอีก 15 วัน `runMonthlyEntrepreneurAndLifecycleV270` (`L39152–39153`) คูณทุนซ้ำด้วย `1 + netGrowthRate` และเขียนทับ `exportRevenueB = capitalB * (exportCap / 350)` ซ้ำอีกรอบ
  3. การวาร์ปทุนไปที่ `5.0B` ทำให้สตาร์ทอัพข้ามขั้น `STARTUP → GROWTH` (`capitalB >= 2.2`, `L39161`) ทันที, พุ่งทะลุเกณฑ์ IPO (`capitalB >= 8.0`, `L39183`) ในไม่กี่เดือน, และทำให้เป้าหมาย M&A (`capitalB <= 3.5`, `L39205`) แทบสูญพันธุ์
  4. `L9605` บวก `targetNode.supplies.spareParts += 120` ให้ค่ายทหารของรัฐจากบริษัทพลเรือนทุกแห่ง (อาหาร, ค้าปลีก, การเงิน, ไซเบอร์, สื่อ) จนคลังอะไหล่กองทัพเฟ้อทะลุ 45,000 หน่วย
- **แนวทางแก้ไข (Fix Recommendation):**
  1. ใน `runEconomicAndCompanyCycle` (`L9581–9617`): ข้ามการแก้ `co.capitalB` และ `co.exportRevenueB` สำหรับบริษัท V2.7.0 (`if (co.foundedTick !== undefined)`) หรือเปลี่ยนพื้นขั้นต่ำจาก `Math.max(5, ...)` เป็น `Math.max(0.05, ...)` และให้ลูปเดียว (`runMonthlyEntrepreneurAndLifecycleV270`) เป็นแหล่งความจริงเดียว (Single Source of Truth) ในการคำนวณทุน รายได้ส่งออก และภาษีนิติบุคคลเข้า `st.treasuryB`
  2. จำกัดการผลิต `spareParts` และยุทโธปกรณ์ใน `L9596–9606` เฉพาะบริษัทสายกลาโหม/อุตสาหกรรมหนัก (`mapSectorToNeedIdV270(co.sector) === 'DEFENSE_EQUIPMENT'` หรือมี `findEquipmentSpec(co.specialty)`) เท่านั้น

### `R2W2-10-02` — `enrichCompaniesConnectionV200` เขียนทับ `supplyChainRole` ของบริษัทพลเรือน 14/16 เซกเตอร์เป็น "สายการผลิตยุทโธปกรณ์" และยัด `militaryContracts > 0` ให้ 98.2% ของสตาร์ทอัพ

- **ระดับความรุนแรง:** P0
- **ฟังก์ชันและตำแหน่งโค้ด:**
  - `enrichCompaniesConnectionV200` — `src/engine.js:12063–12085` (ถูกเรียกที่ `L12555`, `L12584`, `L12744`)
  - `foundCompanyV270` — `src/engine.js:38587–38590`
- **หลักฐานจาก Node.js Probe:**
  - **Seed `202600001` (10 ปี):** จากสตาร์ทอัพที่ติดตาม `386` แห่ง → **`377` แห่ง (97.7%)** ถูกเขียนทับ `co.supplyChainRole` จากบทบาทภาคพลเรือน (เช่น `ผู้ผลิตและให้บริการด้านความปลอดภัยไซเบอร์...`) กลายเป็น `'สายการผลิตยุทโธปกรณ์และอะไหล่ซ่อมบำรุงกองทัพ'` และ **`379` แห่ง (98.2%)** ที่ไม่ใช่ `DEFENSE_EQUIPMENT` ถูกเขียนทับ `co.militaryContracts` จาก `0` เป็น `>= 1`
  - **Seed `202611717` (6 ปี):** `255/272` (93.8%) ถูกเขียนทับ `supplyChainRole`, `265/272` (97.4%) ถูกเขียนทับ `militaryContracts`
- **สาเหตุเชิงลึก (Root Cause):**
  - `enrichCompaniesConnectionV200` (`L12075–12082`) เขียนทับฟิลด์ของทุกบริษัทใน `world.companies` โดยสมมติว่าโลกมีแค่ 3 เซกเตอร์ (ชิป, พลังงาน, อาวุธ):
    ```js
    co.militaryContracts = co.contractsCount || 2;
    ...
    co.supplyChainRole = co.sector?.includes('semiconductor')
      ? 'ผลิตชิปเซมิคอนดักเตอร์และระบบเรดาร์/AI ต้นน้ำ'
      : co.sector?.includes('energy')
      ? 'กลั่นเชื้อเพลิงพลังงานและเคมีภัณฑ์ยุทธศาสตร์'
      : 'สายการผลิตยุทโธปกรณ์และอะไหล่ซ่อมบำรุงกองทัพ';
    ```
  - ทำให้ข้อมูลที่ `foundCompanyV270` (`L38587–38590`) ตั้งไว้อย่างถูกต้องถูกทำลายทั้งหมดในรอบถัดไป ส่งผลให้บริษัทอาหาร สินค้าอุปโภคบริโภค สื่อ ธนาคาร และสุขภาพ กลายเป็นผู้รับเหมาทหารใน UI และในสูตรอำนาจเศรษฐกิจ-การเมือง
- **แนวทางแก้ไข (Fix Recommendation):**
  - ใน `enrichCompaniesConnectionV200`: คงค่า `co.supplyChainRole` เดิมไว้หาก `co.foundedTick !== undefined` (หรือ map ตาม `co.needId` ครบทั้ง 16 เซกเตอร์) และตั้ง `co.militaryContracts = (co.needId === 'DEFENSE_EQUIPMENT' || co.sector?.includes('defense')) ? (co.contractsCount || 2) : 0`

### `R2W2-10-03` — ระบบ Lifecycle บริษัทขาด Idempotency & State-Machine Guard: ยึดกิจการซ้ำเสกเงินคลังฟรี, รัฐวิสาหกิจ/บริษัทล้มละลายเข้า IPO และย้ายประเทศได้, ควบรวมบริษัทล้มละลายคืนชีพทุนได้

- **ระดับความรุนแรง:** P0
- **ฟังก์ชันและตำแหน่งโค้ด:**
  - `triggerCompanyIpoV270` — `src/engine.js:38787–38833`
  - `mergeCompaniesV270` — `src/engine.js:38835–38889`
  - `bankruptCompanyV270` — `src/engine.js:38891–38942`
  - `nationalizeCompanyV270` — `src/engine.js:38944–38988`
  - `relocateCompanyV270` — `src/engine.js:38990–39034`
- **หลักฐานจาก Node.js Probe (`probe_r2w2_10_edges.js`):**
  - **Double Nationalization + IPO + Relocate บนรัฐวิสาหกิจ (SOE):**
    - `nationalizeCompanyV270(world, compNat)` ครั้งที่ 1 → `nat1Ok: true`, `treasuryDelta1: +0.22B`
    - `nationalizeCompanyV270(world, compNat)` ครั้งที่ 2 → `nat2Ok: true`, `treasuryDelta2: +0.22B` (เสกเงินเข้าคลังฟรีซ้ำไม่จำกัดโดยไม่หัก `comp.capitalB`!)
    - `triggerCompanyIpoV270(world, compNat)` บนรัฐวิสาหกิจ 100% → `ipoOnNationalizedOk: true`
    - `relocateCompanyV270(world, compNat, 'JP')` บนรัฐวิสาหกิจของเยอรมนี → `relocOnNationalizedOk: true`, `compNatNewState: 'JP'`, `compNatOwners: [{ stateId: 'DE', pct: 100 }]`
  - **Double Bankruptcy + IPO/Relocate/Merge บนบริษัทล้มละลาย:**
    - `bankruptCompanyV270(world, compBnk)` ครั้งที่ 1 & 2 → `bnk1Ok: true`, `bnk2Ok: true` (นับสถิติล้มละลาย บวก `bondYieldPct` และ `unrest` ซ้ำ)
    - `triggerCompanyIpoV270(world, compBnk)` → `ipoOnBankruptOk: true`
    - `relocateCompanyV270(world, compBnk, 'FR')` → `relocOnBankruptOk: true`
    - `mergeCompaniesV270(world, acq, compBnk)` → `mergeBankruptTargetOk: true` (ดูดทุนและสัญญาจากบริษัทที่ล้มละลายไปแล้วกลับคืนชีพเข้าสู่ `acq`!)
- **สาเหตุเชิงลึก (Root Cause):**
  - ฟังก์ชัน Lifecycle ทั้ง 5 ตัวรับ `compOrId` เป็น object reference ได้โดยตรง แต่ขาด State-Machine Guard ตรวจสอบสถานะ `comp.bankruptV270`, `comp.mergedIntoIdV270`, `comp.nationalizedV270` รวมถึงไม่ตรวจว่า `comp` ยังอยู่ใน `world.companies` หรือไม่ และ `relocateCompanyV270` ไม่ตรวจ `destStateId === comp.stateId`
  - นอกจากนี้ `nationalizeCompanyV270` (`L38955`) เพิ่ม `st.treasuryB += comp.capitalB * 0.15` โดยไม่หักออกจาก `comp.capitalB` ทำให้การยึดกิจการสร้างเงินจากความว่างเปล่า
- **แนวทางแก้ไข (Fix Recommendation):**
  - เพิ่ม State-Machine Guard ที่หัวฟังก์ชันทั้ง 5 ตัว:
    - `triggerCompanyIpoV270`: ปฏิเสธหาก `comp.ipoDoneV270 || comp.bankruptV270 || comp.mergedIntoIdV270 || comp.nationalizedV270`
    - `mergeCompaniesV270`: ปฏิเสธหาก `acq.bankruptV270 || tgt.bankruptV270 || acq.mergedIntoIdV270 || tgt.mergedIntoIdV270` หรือ `tgt` ไม่อยู่ใน `world.companies`
    - `bankruptCompanyV270`: ปฏิเสธหาก `comp.bankruptV270 || comp.mergedIntoIdV270`
    - `nationalizeCompanyV270`: ปฏิเสธหาก `comp.nationalizedV270 || comp.bankruptV270 || comp.mergedIntoIdV270` และหักเงินที่รัฐดึงเข้าคลังออกจาก `comp.capitalB` ตามจริง
    - `relocateCompanyV270`: ปฏิเสธหาก `comp.bankruptV270 || comp.mergedIntoIdV270 || comp.nationalizedV270 || destSt.id === comp.stateId`

### `R2W2-10-04` — บัญชีผู้ถือหุ้น (`ownersV270`) และผลตอบแทนผู้ก่อตั้งพังในทุกเหตุการณ์: IPO ไม่ลดสัดส่วนหุ้นและแจกเงินให้ CEO รับจ้าง (0% หุ้น), M&A ยึดกิจการฟรี `$0`, ล้มละลายไม่หักทรัพย์สินผู้ถือหุ้นจริง

- **ระดับความรุนแรง:** P1
- **ฟังก์ชันและตำแหน่งโค้ด:**
  - `triggerCompanyIpoV270` — `src/engine.js:38795–38802`
  - `mergeCompaniesV270` — `src/engine.js:38841–38866`
  - `bankruptCompanyV270` — `src/engine.js:38899–38901`
- **หลักฐานจาก Node.js Probe:**
  - **10-Year Soak (`Seed 202600001`):** `ipoComps: 213`, **`ipoNoPublicFloat: 213` (100% ของบริษัท V2.7.0 ที่ IPO ไม่มีการ dilute `ownersV270` และไม่มี `PUBLIC_FLOAT`)** (Seed `202611717`: `144/144 = 100%`)
  - **Edge-Case Probe (`IPO with hired CEO owning 0% equity`):**
    - `raisedB: 1.5B`, `ownersUnchanged: true` (ผู้ก่อตั้งยังถือ 70% เท่าเดิม)
    - `founderWealthDelta: 0` (ผู้ก่อตั้งที่ถือหุ้น 70% ได้เงิน `$0`)
    - **`hiredCeoWealthDelta: +180`** (`$180M` ถูกโอนเข้ากระเป๋า CEO รับจ้างที่ไม่มีหุ้นแม้แต่ 1%!)
  - **Edge-Case Probe (`Cross-border M&A DE buys FR`):**
    - `mergeOk: true`, `frFounderPayout: 0` (ผู้ก่อตั้งฝรั่งเศสเสียบริษัทไปฟรีๆ ได้ `$0`), `acqOwnersChanged: false`
- **สาเหตุเชิงลึก (Root Cause):**
  1. `triggerCompanyIpoV270` (`L38800–38802`) แจก `raisedB * 120` ให้ `ceo.wealthM` โดยตรงโดยไม่ดู `comp.ownersV270` และไม่ลดสัดส่วนหุ้นเดิมเพื่อแบ่ง `PUBLIC_FLOAT` (เช่น 25–30%)
  2. `mergeCompaniesV270` (`L38842–38864`) รวม `capitalB`, `contractsCount`, `exportRevenueB` ของ `tgt` เข้า `acq` ฟรีๆ โดยไม่จ่ายค่าซื้อกิจการให้ผู้ถือหุ้นเดิมของ `tgt` และไม่เรียก `computeStateNeedsV270(world, world.states[tgt.stateId])` เมื่อควบรวมข้ามรัฐ ทำให้ `unmetPct` ของรัฐฝั่ง `tgt` ค้างค่าเก่า
  3. `bankruptCompanyV270` (`L38899–38901`) หัก `ceo.wealthM *= 0.60` เพียงคนเดียว ไม่กระจายความเสียหายตามสัดส่วนหุ้น `ownersV270` ของ `founder` และ `house`
- **แนวทางแก้ไข (Fix Recommendation):**
  1. ใน `triggerCompanyIpoV270`: ลดสัดส่วน `ownersV270` เดิมลง 25% (`o.pct = +(o.pct * 0.75).toFixed(2)`) เพิ่ม `{ fundType: 'PUBLIC_FLOAT', pct: 25 }` (ปรับเศษให้รวมเป็น 100%) และกระจายกำไร IPO เข้า `npc.wealthM` / `house.wealthM` ตามสัดส่วนหุ้นใน `ownersV270` (ให้โบนัส CEO แยกต่างหากเพียง 5–10%)
  2. ใน `mergeCompaniesV270`: คำนวณมูลค่าซื้อกิจการจาก `tgt.capitalB` แล้วจ่ายคืนให้ `tgt.ownersV270` (หรือแลกหุ้นใน `acq.ownersV270`) และเรียก `computeStateNeedsV270` ให้รัฐของ `tgt` เมื่อ `tgt.stateId !== acq.stateId`
  3. ใน `bankruptCompanyV270`: หักความเสียหายต่อ `npc.wealthM` และ `house.wealthM` ตามสัดส่วน `ownersV270` แทนการหักแค่ `ceo`

### `R2W2-10-05` — M&A และ Bankruptcy ไม่ทำความสะอาด Reference ทิ้ง Dangling Company IDs หลายร้อยจุดใน `founder.companiesV270`, `npc.assignedNodeId`, และ `party.links.companyIds`

- **ระดับความรุนแรง:** P1
- **ฟังก์ชันและตำแหน่งโค้ด:**
  - `mergeCompaniesV270` — `src/engine.js:38858–38864`
  - `bankruptCompanyV270` — `src/engine.js:38912–38918`
  - `relocateCompanyV270` — `src/engine.js:38999–39012`
  - `foundCompanyV270` — `src/engine.js:38650` (ผู้บริโภคที่ได้รับผลกระทบ)
- **หลักฐานจาก Node.js Probe:**
  - **Seed `202600001` (10 ปี):** พบ Dangling Company IDs ที่ชี้ไปยังบริษัทซึ่งถูก `splice` ออกจาก `world.companies` แล้ว:
    - `founder.companiesV270`: **131** รายการ
    - `npc.assignedNodeId`: **233** รายการ
    - `party.links.companyIds`: **273** รายการ
  - **Seed `202611717` (6 ปี):** `dFounder: 89`, `dAssigned: 228`, `dParty: 192`
  - **Edge-Case Probe:** หลังล้มละลาย `compBnk` และควบรวม `tgt` → `stillInFounderCompaniesV270: true` และ `tgtStillInFounderList: true`
- **สาเหตุเชิงลึก (Root Cause):**
  - ทั้ง `mergeCompaniesV270` และ `bankruptCompanyV270` ลบออบเจ็กต์บริษัทออกจาก `world.companies` แต่ไม่ลบ `comp.id` ออกจาก `npc.companiesV270`, ไม่เคลียร์ `npc.assignedNodeId` ของ `ceoId`/`cfoId`/`ctoId`, และไม่ลบ `comp.id` ออกจาก `party.links.companyIds`
  - ส่งผลให้เงื่อนไข `founder.companiesV270.length >= 3` (`L38650`) นับบริษัทที่เจ๊งหรือขายทิ้งไปแล้วรวมเป็นอาณาจักรเจ้าสัว, ส่วน `relocateCompanyV270` ก็ทิ้ง `cfoId`/`ctoId` ไว้ประเทศเดิมและทิ้ง `comp.id` ไว้กับพรรคการเมืองประเทศเดิม
- **แนวทางแก้ไข (Fix Recommendation):**
  - สร้าง helper `cleanupRemovedCompanyRefsV270(world, comp)` เรียกใน `mergeCompaniesV270` และ `bankruptCompanyV270` เพื่อลบ `comp.id` ออกจาก `npc.companiesV270` และ `party.links.companyIds` ทุกพรรค พร้อมรีเซ็ต `assignedNodeId = null` ของ `ceoId`/`cfoId`/`ctoId` ที่ชี้มาบริษัทนั้น
  - ใน `relocateCompanyV270`: ลบ `comp.id` ออกจากพรรคใน `oldSt` และอัปเดตหรือสรรหา `cfoId`/`ctoId` ใหม่ใน `destSt`

### `R2W2-10-06` — เส้นทางชีวิต `BUSINESS` เสก `CEO_DIRECTOR` ปลอม (152 ราย มากกว่า CEO จริง!) และ 4 ใน 8 เส้นทาง (`ACADEMIA`, `CIVIL_SERVICE`, `MEDIA`, `UNDERGROUND`) ไร้ Progression Gate โดยสิ้นเชิง

- **ระดับความรุนแรง:** P1
- **ฟังก์ชันและตำแหน่งโค้ด:**
  - `decideLifePathV270` — `src/engine.js:39668–39712`
- **หลักฐานจาก Node.js Probe:**
  - **Seed `202600001` (10 ปี):** พบ NPC ที่ยังมีชีวิตถือตำแหน่ง `positionId === 'CEO_DIRECTOR'` รวม 293 คน แบ่งเป็น **CEO จริงที่คุมบริษัท 141 คน** และ **`CEO_DIRECTOR` ปลอมที่ไม่ได้เป็น `ceoId` ของบริษัทใดเลยถึง 152 คน!**
  - **Seed `202611717` (6 ปี):** CEO จริง `140` คน vs **`CEO_DIRECTOR` ปลอม `116` คน**
  - **การกระจาย 8 เส้นทางชีวิต (10 ปี, Seed `202600001`):** `BUSINESS: 109`, `MILITARY: 79`, `POLITICS: 63`, `ACADEMIA: 28`, `MEDIA: 27`, `CIVIL_SERVICE: 17`, `UNDERGROUND: 1`, `EMIGRATE: 0` — โดย 73 คนในสาย `ACADEMIA`/`MEDIA`/`CIVIL_SERVICE`/`UNDERGROUND` ถูกยัด `positionId = 'JUNIOR_OFFICER'` เหมือนกันทั้งหมดและไม่มีฟังก์ชันก้าวหน้าเฉพาะทางเลย
- **สาเหตุเชิงลึก (Root Cause):**
  1. ใน `decideLifePathV270` (`L39686–39690`) เมื่อคนรุ่นใหม่อายุ 22 เลือกสาย `BUSINESS` แต่ไม่ได้ก่อตั้งบริษัท โค้ดกลับตั้งตำแหน่งเป็น `CEO_DIRECTOR` ทันทีและชี้ `assignedNodeId` ไปยังบริษัทแรกของรัฐซึ่งมี CEO ตัวจริงอยู่แล้ว:
     ```js
     person.positionId = 'CEO_DIRECTOR';
     const stComp = (world.companies || []).find((c) => c && c.stateId === person.stateId && !c.bankruptV270);
     if (stComp) person.assignedNodeId = stComp.id;
     ```
  2. อีก 4 เส้นทาง (`ACADEMIA`, `CIVIL_SERVICE`, `MEDIA`, `UNDERGROUND`, `L39691–39706`) เป็นเพียง label เปล่าที่ตั้ง `positionId = 'JUNIOR_OFFICER'` โดยไม่มี Progression Gate:
     - `UNDERGROUND` ไม่เคยเพิ่ม NPC เข้า `movement.memberIds` ใน `world.undergroundV250.movements`
     - `ACADEMIA` ไม่เชื่อมกับ `st.researchPoints` หรือ `st.educationIndex` และไม่มีขั้นก้าวหน้าสายวิชาการ
     - `MEDIA` ไม่เชื่อมกับ `informationOps` / `mediaControl` หรือสื่อมวลชนใดๆ
     - `CIVIL_SERVICE` ไม่มีบันไดเลื่อนขั้นสู่ตำแหน่งกระทรวง
- **แนวทางแก้ไข (Fix Recommendation):**
  1. เปลี่ยนสาย `BUSINESS` ที่ไม่ได้ตั้งบริษัทให้เริ่มที่ตำแหน่งระดับผู้บริหารรุ่นใหม่ (เช่น `JUNIOR_OFFICER` หรือ `MID_OFFICER` ในสาย `business` หรือสร้างตำแหน่ง `BUSINESS_ANALYST` / `CORP_EXECUTIVE`) แทน `CEO_DIRECTOR` และให้มีสิทธิ์ถูกเลือกเป็น `cfoId`/`ctoId`/`ceoId` เมื่อมีตำแหน่งว่าง
  2. เพิ่ม Progression Hook ขั้นต่ำให้ครบทุกเส้นทาง: `UNDERGROUND` ผูกเข้าขบวนการใน `world.undergroundV250.movements` ของรัฐ, `ACADEMIA` เพิ่มแต้มวิจัย/วิชาการและก้าวหน้าสู่ระดับ `SENIOR_OFFICIAL`, `MEDIA` เพิ่มอิทธิพลสาธารณะ/ตรวจสอบคดีอื้อฉาว, และ `CIVIL_SERVICE` มีบันไดเลื่อนขั้นราชการรายปี

### `R2W2-10-07` — คอขวดบันไดการเมือง (`POLITICS` Ladder): Wrapper การเลือกตั้งจับประมุขรัฐ/นายกฯ ยัดลงขั้น `LOCAL_ORGANIZER` และลิมิต `polStepped < 30` ทำให้ 94.8% ติดค้างขั้นแรกและ `0%` ขึ้นถึง `PARTY_LEADER`

- **ระดับความรุนแรง:** P1
- **ฟังก์ชันและตำแหน่งโค้ด:**
  - `runNationalElectionV260` wrapper — `src/engine.js:40548–40574` (เฉพาะ `L40559–40562`)
  - `runAnnualLifePathAndYouthCycleV270` — `src/engine.js:40187–40201`
  - `enrollNpcInPartyPoliticsV270` — `src/engine.js:39609–39623`
- **หลักฐานจาก Node.js Probe:**
  - **Edge-Case Probe (`runNationalElectionV260(world, 'US')`):** ประมุขรัฐของสหรัฐฯ (`HEAD_OF_STATE`) ถูก wrapper จับ enroll เข้าบันไดการเมืองเป็น **`ladderStage: 'LOCAL_ORGANIZER'`** (แกนนำจัดตั้งมวลชนท้องถิ่น)!
  - **10-Year Soak (`Seed 202600001`):** มีการ enroll สะสม `907` ครั้ง (`candidatesSlated: 1765`, `ladderPromotions: 80`) แต่สถานะ ณ ปีที่ 10 คือ:
    - `LOCAL_ORGANIZER`: **586 คน (94.8%)**
    - `CITY_COUNCILOR`: 15 คน | `CITY_GOVERNOR`: 9 คน | `NATIONAL_MP`: 5 คน | `CABINET_MINISTER`: 3 คน
    - **`PARTY_LEADER`: 0 คน (0.0%)**
  - **Seed `202611717` (6 ปี):** `LOCAL_ORGANIZER: 613`, `CITY_COUNCILOR: 31`, `CITY_GOVERNOR: 5`, `NATIONAL_MP: 1`, `CABINET_MINISTER: 0`, **`PARTY_LEADER: 0`**
- **สาเหตุเชิงลึก (Root Cause):**
  1. `runNationalElectionV260` wrapper (`L40559–40562`) จับ NPC ทุกคนในรัฐที่มี `n.track === 'political'` (รวมถึง `HEAD_OF_STATE`, `PRIME_MINISTER`, `PARTY_LEADER`, รัฐมนตรี และ ส.ส. ที่ดำรงตำแหน่งระดับชาติอยู่แล้ว) ไปเรียก `enrollNpcInPartyPoliticsV270` ซึ่งกำหนดขั้นเริ่มต้นเป็น `'LOCAL_ORGANIZER'` เสมอ (`L39610`) ทำให้จำนวนคนในบันไดบวมขึ้นเป็น 600–900+ คนอย่างรวดเร็ว
  2. ขณะเดียวกัน `runAnnualLifePathAndYouthCycleV270` (`L40196–40200`) จำกัดการก้าวหน้าไว้แค่ **`polStepped < 30` คน/ปีทั่วโลก** และวนจากต้นตาราง `world.npcs` เสมอ ทำให้นักการเมืองกว่า 95% ไม่เคยถูกประเมินเลื่อนขั้นเลยแม้แต่ครั้งเดียวตลอด 10 ปี และไม่มีใครไต่ครบ 5 ขั้นไปถึง `PARTY_LEADER`
- **แนวทางแก้ไข (Fix Recommendation):**
  1. ใน `runNationalElectionV260` wrapper และ `enrollNpcInPartyPoliticsV270`: กำหนด `initialStage` ตามตำแหน่งจริงปัจจุบันของ NPC (เช่น `PARTY_LEADER`/`HEAD_OF_STATE`/`PRIME_MINISTER` → `'PARTY_LEADER'`, รัฐมนตรี → `'CABINET_MINISTER'`, ผู้ว่าฯ → `'CITY_GOVERNOR'`) แทนการบังคับเป็น `'LOCAL_ORGANIZER'` ทุกคน
  2. ขยายเพดาน `polStepped` ใน `runAnnualLifePathAndYouthCycleV270` (เช่น 120–200 คน/ปี หรือใช้ rotating cursor ข้ามทุกปี) และให้ความสำคัญกับ NPC ที่อยู่ในสาย `lifePathV270?.choice === 'POLITICS'` ก่อน

### `R2W2-10-08` — การเลือกสายการเรียนตอนอายุ 18 (`educationChoiceV270`) เป็น Dead Data 100% และประวัติ `EDUCATION_PATH` ถูกลบทิ้งหมดเมื่อแปลงเป็น NPC อายุ 22

- **ระดับความรุนแรง:** P1
- **ฟังก์ชันและตำแหน่งโค้ด:**
  - `runAnnualLifePathAndYouthCycleV270` — `src/engine.js:40153–40156`, `40180–40183`
  - `convertYouthToNpcV270` — `src/engine.js:39762–39834`
  - `computeLifePathScoresV270` — `src/engine.js:39410–39564`
- **หลักฐานจาก Node.js Probe:**
  - **Seed `202600001` (10 ปี):** เยาวชนที่แปลงเป็น NPC ทั้งหมด `164` คน มี `educationChoiceV270 === careerChoiceV270` เพียง **`59` คน (36.0%)** และ NPC ที่ยังอยู่ใน `world.npcs` สูญเสียบันทึก `EDUCATION_PATH` ใน `npc.lifePathV270.history` ถึง **`95/95` คน (100%)**
  - **Seed `202611717` (6 ปี):** ความตรงกันของการเรียนกับอาชีพอยู่ที่ **`18/74` คน (24.3%)** และสูญเสียประวัติ `EDUCATION_PATH` **`64/64` คน (100%)**
- **สาเหตุเชิงลึก (Root Cause):**
  1. เมื่อเยาวชนอายุ 18 ปี (`L40153–40156`) ระบบเรียก `decideLifePathV270(world, y, rng, { stage: 'EDUCATION', silent: true })` ซึ่งเก็บสายเรียนไว้ที่ `y.educationChoiceV270` และบันทึก `{ event: 'EDUCATION_PATH' }` ลงใน `y.lifePathV270.history`
  2. แต่เมื่อเยาวชนอายุ 22 ปี `convertYouthToNpcV270` (`L39762–39834`) สร้าง `newNpc` ใหม่โดย **ไม่คัดลอก `youth.educationChoiceV270` และไม่คัดลอก `youth.lifePathV270` ลงใน `newNpc`** จากนั้นเรียก `decideLifePathV270(world, newNpc, rng, { stage: 'CAREER' })` (`L39831`)
  3. ภายใน `computeLifePathScoresV270` (`L39410–39564`) ไม่มีโค้ดบรรทัดใดอ่าน `person.educationChoiceV270` เพื่อให้โบนัสความต่อเนื่องเลย ทำให้การเลือกสายเรียนตอนอายุ 18 ไม่มีผลใดๆ ต่ออาชีพตอนอายุ 22 และหายสาบสูญจากชีวประวัติตัวละครทันที
- **แนวทางแก้ไข (Fix Recommendation):**
  1. ใน `convertYouthToNpcV270`: คัดลอก `newNpc.educationChoiceV270 = youth.educationChoiceV270` และสืบทอด `youth.lifePathV270.history` ก่อนเรียก `decideLifePathV270(world, newNpc, rng, { stage: 'CAREER' })`
  2. ใน `computeLifePathScoresV270`: เพิ่มโบนัสความต่อเนื่อง (เช่น `+18` ถึง `+24` คะแนน) ให้เส้นทางที่ตรงกับ `person.educationChoiceV270` และเพิ่มค่า `knowledge` ที่เกี่ยวข้องตามสายที่เรียนจบ (เช่น `ACADEMIA` → `intelligence +4`, `BUSINESS` → `economics +8`, `MILITARY` → `military +8`)

### `R2W2-10-09` — `UNDERGROUND` & `EMIGRATE` ขาดแคลนรุนแรง (0–1 รายใน 10 ปี) แต่กลับรั่วผ่าน Softmax เมื่อไม่ผ่านเกณฑ์ Viability (`ugViable = false` / `emigViable = false`)

- **ระดับความรุนแรง:** P2
- **ฟังก์ชันและตำแหน่งโค้ด:**
  - `computeLifePathScoresV270` — `src/engine.js:39549–39561`
  - `decideV270` — `src/engine.js:37264–37308` (เฉพาะ `L37272`)
- **หลักฐานจาก Node.js Probe:**
  - **Seed `202600001` (10 ปี, 324 การตัดสินใจ):** `EMIGRATE = 0` (0.0%), `UNDERGROUND = 1` (0.3%)
  - **Seed `202611717` (6 ปี, 170 การตัดสินใจ):** `UNDERGROUND = 1`, `EMIGRATE = 1` — โดยจากการตรวจ `world.lifePathV270.recentDecisions` พบว่า **ทั้ง 2 รายการ (`ugLeak: 1`, `emigLeak: 1`, 100%) เกิดขึ้นขณะที่ได้คะแนน `2` และ `3` (แปลว่า `ugViable === false` และ `emigViable === false`!)**
- **สาเหตุเชิงลึก (Root Cause):**
  - `computeLifePathScoresV270` (`L39551–39560`) แสดงเจตนาผ่านคอมเมนต์ว่า `// only viable when conditions exist` แต่กลับใส่คะแนน `2` และ `3` แทนการตัด key ออกจาก `scores`
  - เมื่อส่งเข้า Softmax `decideV270` (`L37272`) ด้วยอุณหภูมิ `temp = 12`: `Math.exp((2 - maxScore) / 12)` มีค่ามากกว่า `0` เสมอ ทำให้ในรัฐที่มีคะแนนสายหลักไม่สูงมาก (35–42 คะแนน) คนรุ่นใหม่ยังมีโอกาสรั่วไปเลือก `UNDERGROUND` หรือ `EMIGRATE` ทั้งที่ไม่เข้าเงื่อนไขแม้แต่ข้อเดียว
  - ในทางกลับกัน เมื่อเข้าเงื่อนไขจริง (`ugViable = true` หรือ `emigViable = true`) คะแนนฐานเริ่มต้นแค่ `8` (ต่ำกว่า `BUSINESS`/`POLITICS` ที่ฐาน `14–15` + โบนัสตระกูล/mentor/ความมั่งคั่งจนได้ `55–75`) ทำให้แทบไม่มีใครเลือก `EMIGRATE` หรือ `UNDERGROUND` แม้ในรัฐที่กำลังรบหรือไร้เสถียรภาพ
- **แนวทางแก้ไข (Fix Recommendation):**
  - เมื่อ `ugViable === false` หรือ `emigViable === false` ให้ **ไม่ใส่ key นั้นลงใน `scores`** (หรือให้ `decideV270` ข้าม key ที่คะแนน `<= 0` / `null`) เพื่อปิด Softmax Leak 100%
  - เมื่อเข้าเงื่อนไขจริง (เช่น สงครามรุนแรง, `stability < 45`, ถูกกดขี่ทางการเมือง หรือมีคดีครอบครัว) ให้เพิ่มน้ำหนักของ `UNDERGROUND` และ `EMIGRATE` ให้แข่งขันกับ 6 สายหลักได้อย่างเป็นธรรมชาติ

### `R2W2-10-10` — บั๊ก Pipeline เยาวชนระยะยาว: เยาวชนในรัฐลี้ภัย/ถูกผนวกรัฐแก่ขึ้นเรื่อยๆ เป็นวัยกลางคนโดยไม่แปลงร่าง และระบบ `youthV270` ตัดขาดจาก `kinV250` Births

- **ระดับความรุนแรง:** P2
- **ฟังก์ชันและตำแหน่งโค้ด:**
  - `runAnnualLifePathAndYouthCycleV270` — `src/engine.js:40149–40160`, `40171–40184`
  - `convertYouthToNpcV270` — `src/engine.js:39762–39766`
  - `mergeStates` / `dissolveState` — `src/engine.js:4502–4530`, `6550–6570`
  - `runAnnualKinCycleV250` — `src/engine.js:25975`
- **หลักฐานจาก Node.js Probe:**
  - **Edge-Case Probe (`Exiled State Youth`):** เยาวชน `YTH_EXILE_TEST` อายุ `21` ปี ในรัฐ `KP` ที่ถูกตั้ง `isExiled = true` หลังผ่านไป 10 รอบปี กลายเป็น **`age: 31`, `convertedNpcId: null`** (คนอายุ 31 ปียังค้างอยู่ในบัญชีเยาวชน!)
  - **10-Year Soak (`Seed 202600001`):** พบ `stuck>=23 = 1` ระหว่างปี 2033
  - **Static Wiring Check (`grep spawnYouthRecordV270`):** มีการเรียกเฉพาะใน `ensureWorldSystemsV270` (`L40672`) และ `runAnnualLifePathAndYouthCycleV270` (`L40179`) โดยเสกเยาวชนอายุ `15–20` ปีขึ้นมาตรงๆ ไม่มีการเชื่อมกับเด็กที่เกิดจริงใน `runAnnualKinCycleV250` แม้คอมเมนต์ `L40139` และ `L40576` จะระบุว่าผูกกับ `runAnnualKinCycleV250`
- **สาเหตุเชิงลึก (Root Cause):**
  1. `runAnnualLifePathAndYouthCycleV270` (`L40152`) สั่ง `y.age++` ทุกปี แต่ `convertYouthToNpcV270` (`L39765`) คืน `null` ทันทีเมื่อ `st.isExiled` โดยไม่จัดการย้ายรัฐลี้ภัยหรือลบออกจากคิวเยาวชน
  2. `mergeStates` (`L4502`) และ `dissolveState` (`L6550`) ย้าย `world.companies`, `world.npcs`, `world.partyV260`, `world.kinV250`, `world.undergroundV250` ไปยังรัฐใหม่ แต่ **ลืมย้าย `world.youthV270[].stateId`** ทำให้เยาวชนของรัฐที่ถูกผนวก/ยุบกลายเป็นเยาวชนไร้รัฐถาวร
- **แนวทางแก้ไข (Fix Recommendation):**
  1. เพิ่มการอัปเดต `world.youthV270` ใน `mergeStates` (`L4515`) และ `dissolveState` (`L6555`) ให้ย้าย `y.stateId` ตามรัฐผู้ผนวก (หรือรัฐผู้รับลี้ภัยที่ใกล้เคียงหากรัฐเดิมล่มสลาย)
  2. ใน `runAnnualLifePathAndYouthCycleV270`: หาก `y.age >= 22` และรัฐเดิม `st.isExiled` ให้แปลงเป็น NPC ผู้ลี้ภัยในรัฐปลายทางปลอดภัย (ที่ไม่อยู่ในสงคราม) แทนการปล่อยให้แก่ค้างใน `youthV270` ตลอดไป

### `R2W2-10-11` — บั๊ก Schema, Timing และ Strict Neutrality เพิ่มเติม: `founder.cityId` ไม่มีอยู่จริง (ใช้ `homeCityId`), `foundCompanyV270` เขียนทับ `assignedNodeId` ของประมุขรัฐ, `runQuarterlyMidLifeSwitchReviewV270` รันรายเดือน (3x เกินสเปก), และ `src/ui.js` ฝัง `'TH'` ในแท็บ V2.7.0

- **ระดับความรุนแรง:** P2
- **ฟังก์ชันและตำแหน่งโค้ด:**
  - `foundCompanyV270` — `src/engine.js:38527`, `38624`
  - `stepDay` / `runQuarterlyMidLifeSwitchReviewV270` — `src/engine.js:40089`, `40753–40756`
  - UI Needs/V2.7.0 Panel — `src/ui.js:11213–11214`
- **หลักฐานจาก Node.js Probe & Static Inspection:**
  1. **Schema Mismatch `founder.cityId` (`L38527`):** จากการสุ่มตรวจ `200` NPC ใน `world.npcs` พบ **`NPCs with cityId: 0 / 200` (0%)** ขณะที่ **`NPCs with homeCityId: 200 / 200` (100%)** ส่งผลให้ `foundCompanyV270` ไม่เคยตั้งบริษัทในเมืองบ้านเกิดของผู้ก่อตั้งเลย แต่ยัดทุกบริษัทลงเมืองอันดับ 1 (`stCities[0]`) ของรัฐเสมอ
  2. **Overwrite `HEAD_OF_STATE.assignedNodeId` (`L38624`):** Edge-Case Probe ยืนยันว่าเมื่อ `HEAD_OF_STATE` ของ `US` ก่อตั้งบริษัท แม้ `L38619` จะป้องกันไม่ให้เปลี่ยน `positionId` แต่ `L38624` อยู่นอก `if` จึงเขียนทับ `hos.assignedNodeId` จาก `'CITY_US_DC'` กลายเป็น `'COMP_V270_US_6'`!
  3. **Monthly vs Quarterly Timing Bug (`L40754`):** ฟังก์ชันชื่อ `runQuarterlyMidLifeSwitchReviewV270` (คอมเมนต์ `L40089` ระบุ `Quarterly mid-life review`) แต่ `stepDay` (`L40754`) เรียกด้วย `if (t % 30 === 28)` (รัน **12 ครั้ง/ปี** แทน 4 ครั้ง/ปี) ทำให้เกิดการเปลี่ยนสายอาชีพกลางคันพุ่งสูงถึง **345 ครั้งใน 10 ปี** (Seed `202600001`: `REFUGEE_OR_DISINHERITED_HEIR_SWITCH: 112`, `GENERAL_TO_PATRON_OR_DEFENSE_CHAIR: 86`)
  4. **Strict Neutrality ฝั่ง UI (`src/ui.js:11213–11214`):** หน้าจอ V2.7.0 Needs/Entrepreneurs ฝังค่าเริ่มต้นเป็น `'TH'` แบบ hardcode (`const selStateId = uiState.needsSelectedStateId || 'TH'; const st = world.states[selStateId] || world.states.TH || ...`)
- **แนวทางแก้ไข (Fix Recommendation):**
  1. แก้ `L38527` จาก `founder.cityId` เป็น `founder.homeCityId || founder.cityId`
  2. ย้าย `founder.assignedNodeId = compId;` (`L38624`) เข้าไปอยู่ในบล็อก `if (!['HEAD_OF_STATE', 'PRIME_MINISTER', 'SUPREME_COMMANDER'].includes(founder.positionId))` (`L38619–38623`)
  3. เปลี่ยนเงื่อนไขเรียก `runQuarterlyMidLifeSwitchReviewV270` ใน `stepDay` (`L40754`) จาก `t % 30 === 28` เป็น `t % 90 === 28` ให้ตรงสเปกรายไตรมาส
  4. เปลี่ยนค่าเริ่มต้นของ `src/ui.js:11213–11214` ให้ใช้ `Object.keys(world.states)[0]` หรือรัฐที่ผู้เล่นเลือกดูล่าสุด (หรือมุมมอง `'GLOBAL'`) โดยลบการอ้างอิง `'TH'` และ `world.states.TH` ออกทั้งหมด
