# IDEA-07 — พิมพ์เขียวระบบกลไกโลกมีชีวิต v3.0+: วิวัฒนาการรัฐธรรมนูญ ศาลอิสระ และความทรงจำร่วมทางประวัติศาสตร์ (Constitutional Drift, Institutional Guardrails & Generational Civic Memory)

**รหัสแนวคิด (Concept ID):** `IDEA-07` (Wave 7 — New Ideas & v3.0+ Living-World Vision)  
**บทบาทผู้จัดทำ:** Lead Systems Designer `IDEA-07`  
**สถานะเอกสาร:** Read-Only Design Blueprint (ห้ามแก้ไขไฟล์ใดๆ ใน `world2026_dev/`)  
**เวอร์ชันเป้าหมาย:** World 2026 `v3.0+` (`schemaVersion: 3`, ทำงานบน `WorldEventBus` 9-Phase Deterministic Pipeline)  
**เอกสารอ้างอิงหลัก:** `OV_04_holistic_politics_governance_lifecycle.md`, `OV_05_holistic_society_npc_houses_entrepreneurs.md`, `DEV_03_unified_schema_saveload_v3.md`, `DEV_06_unified_domino_event_bus_spec.md`, `DEV_08_performance_memory_budget_guide.md`  
**วันที่จัดทำ:** 11 ธันวาคม 2026

## บทสรุปแนวคิดและปรัชญาการออกแบบ (Executive Vision & Non-Negotiable Philosophy)

ในโครงสร้าง `v2.7.1` ของ World 2026 การเปลี่ยนแปลงระบอบการปกครองยังมีข้อจำกัดเชิงโครงสร้างที่สำคัญตามหลักฐานใน `OV_04` ได้แก่ การใช้ป้ายกำกับระบอบแบบตายตัว (`regimeCategory`) ที่ตัด 12 รัฐราชาธิปไตยใต้รัฐธรรมนูญออกจาก `isDem`, การสุ่มเปลี่ยนระบอบทุก 12 วันใน `runLegislationAndPolicyCycleV230` ที่ทำให้ประเทศสงบสุขเสถียรภาพ 85% วาร์ประบอบไปมาอย่างไร้เหตุปัจจัย, และการที่ศาล (`scandalV240`) ทำงานเพียงระดับคดีอื้อฉาวรายบุคคลโดยไม่มีบทบาทพิทักษ์รัฐธรรมนูญหรือถ่วงดุลฝ่ายบริหาร (`OV_05`)

**IDEA-07** เสนอการยกระดับมิติการเมืองและการปกครองของ World 2026 `v3.0+` จากระบบ "ป้ายระบอบสำเร็จรูป" ไปสู่ **ระบบนิเวศสถาบันที่มีชีวิตและความทรงจำข้ามรุ่น (Living Institutional Ecosystem & Generational Civic Memory)** ภายใต้หลักการออกแบบที่ไม่สามารถประนีประนอมได้ 3 ประการ:

1. **100% Organic & Natural Emergence (การอุบัติขึ้นตามธรรมชาติ 100%):** ไม่มีระบอบใดวาร์ปจาก "ประชาธิปไตย" เป็น "เผด็จการ" หรือจาก "อำนาจนิยม" เป็น "เสรีนิยม" ด้วยการทอยลูกเต๋า RNG ครั้งเดียว การเสื่อมถอยหรือการแข็งแกร่งขึ้นของรัฐธรรมนูญต้องเกิดทีละขั้น (Incremental Drift / Incremental Reform) ผ่านการตัดสินใจของตัวละครจริง (`HEAD_OF_STATE`, `PRIME_MINISTER`, `CHIEF_JUSTICE`, `CENTRAL_BANK_GOVERNOR`, `city.governorId`, ผู้นำเหล่าทัพ และพรรคการเมือง) ภายใต้วิกฤตจริงและความทรงจำทางประวัติศาสตร์ของสังคม
2. **100% Strict Neutrality (ความเป็นกลางสมบูรณ์แบบทุกโครงสร้างรัฐธรรมนูญ):** กลไก 5 เสาหลักและวงจรความทรงจำร่วมทำงานอย่างสมมาตรกับทุกรูปแบบรัฐธรรมนูญ ทั้งสาธารณรัฐประธานาธิบดี, ระบบรัฐสภา, ราชาธิปไตยใต้รัฐธรรมนูญ, สหพันธรัฐ, รัฐพรรคเดียว, รัฐอำนาจนิยม และคณะทหาร ทุกโครงสร้างมีระบบถ่วงดุลภายในและจุดเปราะบางในแบบของตนเอง ไม่มีฮาร์ดโค้ดรายประเทศ (`TH`, `US`, `MM`, `RU` ฯลฯ) และไม่มีอคติเชิงอุดมการณ์
3. **Pure Observer + God-Sandbox Edit-Only:** ผู้เล่นเฝ้ามองวิวัฒนาการรัฐธรรมนูญ คดีประวัติศาสตร์ และวัฏจักรความทรงจำ 30–50 ปีคลี่คลายด้วยตนเอง และสามารถใช้เครื่องมือ God-Sandbox Edit-Only เพื่อทดลองตั้งสมมติฐาน (เช่น แต่งตั้งประธานศาลฎีกาที่ซื่อตรงสุดขั้ว หรือลบ/ปลูกฝังบาดแผลทางประวัติศาสตร์) โดยทุกการแก้ไขจะส่งคลื่นผ่าน `WorldEventBus` อย่างสมมาตรกับเหตุการณ์ที่ AI สร้างขึ้น

## 1. ก้าวข้ามป้ายระบอบตายตัว: 5 เสาหลักสถาบันที่มีชีวิต + ความทรงจำร่วมข้ามรุ่น (Beyond Static Regime Labels)

### 1.1 การแยก "รูปแบบรัฐธรรมนูญ (Constitutional Form)" ออกจาก "สุขภาพสถาบัน (Living Institutional Pillars)"

ปัญหาใหญ่ใน `v2.7.1` คือการเอาโครงสร้างประมุขรัฐ (เช่น `Constitutional_Monarchy`) มาปนกับระดับการถ่วงดุลอำนาจ (`Democracy` vs `Authoritarian`) จนทำให้ฟังก์ชัน 5 จุดเข้าใจผิดว่าราชาธิปไตยใต้รัฐธรรมนูญไม่ใช่ประชาธิปไตย (`OV_04` ข้อ 1C) และทำให้ระบบ `PRESIDENTIAL` ถูกสภาลงมติไม่ไว้วางใจได้ (`OV_04` ข้อ 1A)

ใน `v3.0+` ระบบจะแยกข้อมูลรัฐธรรมนูญออกเป็น **2 ชั้นอิสระ** ได้แก่:

1. **ชั้นโครงสร้างทางกฎหมาย (`constitutionalForm` — เปลี่ยนแปลงยาก ต้องผ่านการปฏิรูปใหญ่/ประชามติ/ปฏิวัติ):**
   - `PARLIAMENTARY_REPUBLIC` (สาธารณรัฐระบบรัฐสภา)
   - `PRESIDENTIAL_REPUBLIC` (สาธารณรัฐระบบประธานาธิบดี)
   - `SEMI_PRESIDENTIAL_REPUBLIC` (สาธารณรัฐระบบกึ่งประธานาธิบดี)
   - `CONSTITUTIONAL_MONARCHY` (ราชาธิปไตยใต้รัฐธรรมนูญ)
   - `ABSOLUTE_MONARCHY` (สมบูรณาญาสิทธิราชย์ / ราชาธิปไตยแบบบริหาร)
   - `ONE_PARTY_REPUBLIC` (สาธารณรัฐพรรคเดียวที่มีโครงสร้างการคัดสรรภายใน)
   - `TRANSITIONAL_COUNCIL` (สภาบริหารเฉพาะกาล / รัฐบาลทหารชั่วคราว)
   - โดยมีธงโครงสร้างเสริม `isFederal: boolean` (สหพันธรัฐ vs รัฐเดี่ยว) เพื่อกำหนดค่าพื้นฐานของอำนาจท้องถิ่น
2. **ชั้นเสาหลักสถาบันที่มีชีวิต (`constitutionalPillars` — 5 แกนต่อเนื่อง `0..100` ที่ไหลขึ้นลงทุกเดือนตามพฤติกรรมจริง):**

| เสาหลัก (Pillar Key) | ชื่อภาษาไทย | กลไกที่วัดในโลกจำลอง | ความหมายในรัฐหลายพรรค vs รัฐพรรคเดียว/ราชาธิปไตย (Strict Neutrality Mapping) |
| :--- | :--- | :--- | :--- |
| **`judicialIndependence`** | ความเป็นอิสระของตุลาการและศาลรัฐธรรมนูญ | อำนาจของ `CHIEF_JUSTICE` และศาลในการตีตก พ.ร.ก. ฉุกเฉิน, คุ้มครองสิทธิสัญญา, และตัดสินคดีโดยไม่ถูกฝ่ายบริหารแทรกแซง | ในรัฐหลายพรรค: ศาลรัฐธรรมนูญ/ศาลฎีกาถ่วงดุลฝ่ายบริหารและสภา; ในรัฐพรรคเดียว/ราชาธิปไตย: ความเป็นอิสระของศาลปกครอง ศาลพาณิชย์ และหลักนิติธรรมที่คุ้มครองนักลงทุนและประชาชนจากการใช้อำนาจตามอำเภอใจ |
| **`electoralAutonomy`** | ความเป็นอิสระของกลไกเลือกตั้ง/คัดสรรและพื้นที่สาธารณะ | ความเป็นธรรมของ กกต./กลไกแข่งขัน, เสรีภาพสื่อสาธารณะ, และต้นทุนการแบนพรรคฝ่ายค้าน (`banPartyV260`) | ในรัฐหลายพรรค: ความอิสระของการเลือกตั้งและฝ่ายค้าน; ในรัฐพรรคเดียว/สมบูรณาญาสิทธิราชย์: กลไกคัดสรรผู้นำตามผลงานภายในพรรค/สภาที่ปรึกษา (Intra-Party Meritocracy & Consultation) และการตรวจสอบการทุจริตภายใน |
| **`emergencyDecreeLimit`** | กรอบจำกัดอำนาจฝ่ายบริหารและ พ.ร.ก. ฉุกเฉิน | ความเข้มงวดของ Sunset Clause, ความจำเป็นต้องขอความเห็นชอบสภาเมื่อประกาศภาวะฉุกเฉิน, และเพดานวาระดำรงตำแหน่ง | ค่ายิ่งสูง (`70–100`) = ฝ่ายบริหารต้องคืนอำนาจเมื่อวิกฤตจบและเคารพวาระ; ค่ายิ่งต่ำ (`0–30`) = ฝ่ายบริหารสามารถต่ออายุ พ.ร.ก. ฉุกเฉินและออกคำสั่งข้ามสภาได้อย่างอิสระ |
| **`federalLocalAutonomy`** | อำนาจปกครองตนเองของภูมิภาคและท้องถิ่น | อิสระทางงบประมาณและนโยบายของ `city.governorId` และสภาเมือง (`regionalParliament`), และความสามารถในการต้านคำสั่งรวบอำนาจจากส่วนกลาง | เชื่อมตรงกับระบบสภาท้องถิ่นและผู้ว่าฯ (`OV_04` ข้อ 6) ในสหพันธรัฐมีฐานสูงกว่า แต่ในทุกรัฐเมื่อส่วนกลางรวบอำนาจมากเกินไปจะเพิ่มแรงเสียดทาน `city.resentment` และความเสี่ยงขบวนการแยกตัว |
| **`civilianMilitaryControl`** | การอยู่ใต้บังคับบัญชาพลเรือนและกรอบรัฐธรรมนูญของกองทัพ | ระดับที่ `SUPREME_COMMANDER` และแม่ทัพภาคเคารพสายบังคับบัญชาพลเรือน/รัฐธรรมนูญ ไม่แทรกแซงการเมืองภายใน | ค่ายิ่งสูง = กองทัพเป็นมืออาชีพและปฏิเสธทั้งการทำรัฐประหารและการปราบปรามประชาชนตามคำสั่งมิชอบ; ค่ายิ่งต่ำ = กองทัพมีสถานะเป็น "รัฐซ้อนรัฐ" ที่พร้อมแทรกแซงเมื่อเสถียรภาพตก |

### 1.2 การคำนวณ `derivedRegimeTier` แบบออร์แกนิกด้วย Schmitt-Trigger Hysteresis

แทนที่จะให้ `st.regimeCategory` เป็นสวิตช์ที่ถูกเขียนทับแบบสุ่ม ระบบ `v3.0+` จะคำนวณ **ดัชนีถ่วงดุลสถาบันรวม (`constitutionalGuardrailIndex`, CGI `0..100`)** จากค่าเฉลี่ยถ่วงน้ำหนักของ 5 เสาหลัก:

$$CGI = 0.26 \cdot J + 0.22 \cdot E + 0.22 \cdot D + 0.14 \cdot F + 0.16 \cdot M$$

*(โดย $J$ = `judicialIndependence`, $E$ = `electoralAutonomy`, $D$ = `emergencyDecreeLimit`, $F$ = `federalLocalAutonomy`, $M$ = `civilianMilitaryControl`)*

จากนั้นใช้ **Schmitt-Trigger Hysteresis Band (ระยะหน่วง $\pm 6$ จุด)** แปลง $CGI$ ร่วมกับ `constitutionalForm` ไปเป็นสถานะระบอบที่แสดงผลจริง (เพื่อไม่ให้สถานะกระพริบไป-มาทุกเดือน):
- **`CONSOLIDATED_CONSTITUTIONAL` (รัฐธรรมนูญมั่นคง):** เข้าเมื่อ $CGI \ge 72$, ออกเมื่อ $CGI < 66$
- **`COMPETITIVE_CONTESTED` (สถาบันแข่งขัน/เปราะบาง):** ช่วงกลาง $48 \le CGI < 72$ (มีทั้งการถ่วงดุลและแรงเสียดทานการแทรกแซง)
- **`HYBRID_EXECUTIVE_DRIFT` (ระบอบกึ่งรวมศูนย์/ภาวะไหลของรัฐธรรมนูญ):** เข้าเมื่อ $CGI < 48$ และ $J < 50$, ออกเมื่อ $CGI \ge 54$
- **`CENTRALIZED_AUTOCRATIC` (รวมศูนย์อำนาจเบ็ดเสร็จ):** เข้าเมื่อ $CGI < 28$ และ $D < 30$, ออกเมื่อ $CGI \ge 34$
- **`MILITARY_GUARDIANSHIP` (อำนาจนำกองทัพ):** เข้าเมื่อ $M < 25$ และเกิดการแทรกแซงของกองทัพจริง, ออกเมื่อ $M \ge 35$ และมีการโอนอำนาจคืนพลเรือน

ผลลัพธ์เชิงระบบคือ: **รัฐราชาธิปไตยใต้รัฐธรรมนูญที่มี $CGI = 78$** จะได้รับสิทธิและกลไกประชาธิปไตยเต็มรูปแบบเทียบเท่าสาธารณรัฐ ($CGI = 78$) ทันที แก้บั๊ก `isDem` ใน `OV_04` ได้อย่างถาวร ขณะที่สาธารณรัฐที่ปล่อยให้ `judicialIndependence` และ `emergencyDecreeLimit` ไหลลงต่ำกว่า 30 จะค่อยๆ กลายเป็น `HYBRID_EXECUTIVE_DRIFT` ➔ `CENTRALIZED_AUTOCRATIC` โดยที่รูปการปกครองภายนอกยังคงเป็นสาธารณรัฐและยังคงมีการเลือกตั้งเชิงพิธีกรรมอยู่จริงตามประวัติศาสตร์โลก!

## 2. โครงสร้างข้อมูลหลักและสคีมามาตรฐาน v3 (Core Data Model & Unified Schema v3 Fields)

โครงสร้างข้อมูลทั้งหมดออกแบบตามกฎ **Canonical Schema v3 (`DEV_03`)**: ไม่มีฟิลด์ alias ซ้อน, ไม่มี shared object reference, อ้างอิงทุก entity ด้วย `string` ID เท่านั้น (ID-Only References), และมี **Hard Cap** บนทุกอาร์เรย์เพื่อให้ผ่านงบประมาณหน่วยความจำของ `DEV_08`

### 2.1 TypeScript / JSDoc Schema Contract (`st.constitutionalV3`)

```ts
// แนบบน world.states[stateId].constitutionalV3 (Canonical Schema v3)
export interface ConstitutionalStateV3 {
  constitutionalForm:
    | 'PARLIAMENTARY_REPUBLIC'
    | 'PRESIDENTIAL_REPUBLIC'
    | 'SEMI_PRESIDENTIAL_REPUBLIC'
    | 'CONSTITUTIONAL_MONARCHY'
    | 'ABSOLUTE_MONARCHY'
    | 'ONE_PARTY_REPUBLIC'
    | 'TRANSITIONAL_COUNCIL';
  isFederal: boolean;
  derivedRegimeTier:
    | 'CONSOLIDATED_CONSTITUTIONAL'
    | 'COMPETITIVE_CONTESTED'
    | 'HYBRID_EXECUTIVE_DRIFT'
    | 'CENTRALIZED_AUTOCRATIC'
    | 'MILITARY_GUARDIANSHIP';
  guardrailIndex: number; // 0..100 (CGI คำนวณจาก 5 เสาหลัก)

  // 1. 5 เสาหลักสถาบันที่มีชีวิต (0..100)
  constitutionalPillars: {
    judicialIndependence: number;
    electoralAutonomy: number;
    emergencyDecreeLimit: number;
    federalLocalAutonomy: number;
    civilianMilitaryControl: number;
    // ค่าอ้างอิงเมื่อ 10 ปีก่อน (อัปเดตทุก 365 ticks สำหรับเรดาร์เปรียบเทียบใน UI)
    snapshot10YAgo: [number, number, number, number, number];
    // ความเร็วการเปลี่ยนแปลงสุทธิในช่วง 180 วันล่าสุด (บวก = แข็งแกร่งขึ้น, ลบ = ไหลเสื่อม)
    driftVelocity180d: [number, number, number, number, number];
  };

  // 2. การติดตามวาระดำรงตำแหน่งของผู้นำฝ่ายบริหาร
  termLimitTracker: {
    maxConsecutiveTerms: number; // 0 = ไม่จำกัดวาระตามรัฐธรรมนูญ (เช่น ระบบรัฐสภา/ราชาธิปไตย)
    termLengthYears: number;     // 4, 5, 6, 7
    currentExecutiveNpcId: string | null;
    currentTermNumber: number;
    termStartedTick: number;
    bypassAttempts: number;      // จำนวนครั้งที่พยายามแก้/ตีความขยายวาระ
  };

  // 3. พ.ร.ก. ฉุกเฉินที่ยังมีผลหรืออยู่ระหว่างการพิจารณา (Hard Cap: 4 รายการ/รัฐ)
  emergencyDecrees: EmergencyDecreeV3[];

  // 4. คดีรัฐธรรมนูญที่กำลังไต่สวน (Hard Cap: 3 คดี/รัฐ) + พงศาวดารคำวินิจฉัยประวัติศาสตร์ (Ring Buffer: 24/รัฐ)
  courtCases: ConstitutionalCourtCaseV3[];
  landmarkRulings: LandmarkRulingSummaryV3[];

  // 5. ความทรงจำร่วมทางประวัติศาสตร์ข้ามรุ่น (Hard Cap: 12 รายการ/รัฐ)
  civicMemoryTraumas: CivicMemoryRecordV3[];

  // 6. ความเชื่อมั่นเชิงสถาบัน (0..100, Single-Writer, EWMA Smoothed)
  institutionalTrust: {
    judiciary: number;
    executive: number;
    parliament: number;
    centralBank: number;
    military: number;
    localGov: number;
    mediaCivic: number;
  };

  // 7. สถานะการเผชิญหน้าทางรัฐธรรมนูญ (ถ้ามี)
  activeShowdown: {
    active: boolean;
    startedTick: number;
    triggerCaseId: string | null;
    defiantExecutiveNpcId: string | null;
    proConstitutionalCoalitionPower: number; // 0..100
    executiveCapturePower: number;           // 0..100
  } | null;

  // 8. สถิติการปรับสมดุลและ Cooldown (Anti-Oscillation)
  lastDriftAttemptTick: number;
  lastReformBargainTick: number;
}
```

### 2.2 โครงสร้างย่อยของ `EmergencyDecreeV3`, `ConstitutionalCourtCaseV3`, และ `CivicMemoryRecordV3`

```ts
export interface EmergencyDecreeV3 {
  decreeId: string;               // เช่น 'DEC_TH_1420'
  titleTh: string;                // เช่น 'พ.ร.ก. บริหารสถานการณ์ฉุกเฉินด้านความมั่นคงและอุปทาน'
  triggerCause: 'WAR' | 'EPIDEMIC' | 'DEBT_CRISIS' | 'DISASTER' | 'INSURRECTION';
  sponsorNpcId: string;           // ผู้นำที่ประกาศ
  invokedTick: number;
  crisisEndedTick: number | null; // ถูกบันทึกอัตโนมัติเมื่อวิกฤตต้นเหตุสิ้นสุด
  sunsetTick: number;             // กำหนดหมดอายุเดิม (เช่น +180 วัน)
  extensionsCount: number;        // จำนวนครั้งที่ต่ออายุหลังวิกฤตจบ
  suspendedPillars: Array<'judicialIndependence' | 'electoralAutonomy' | 'emergencyDecreeLimit' | 'federalLocalAutonomy' | 'civilianMilitaryControl'>;
  severity: number;               // 1..3 (1=จำกัดขอบเขต, 2=ระงับบางมาตรา, 3=อำนาจพิเศษเต็มรูป)
  status: 'ACTIVE' | 'EXTENDED_POST_CRISIS' | 'UNDER_JUDICIAL_REVIEW' | 'RELINQUISHED' | 'CODIFIED_PERMANENT';
}

export interface ConstitutionalCourtCaseV3 {
  caseId: string;                 // เช่น 'CASE_FR_882'
  caseType:
    | 'DECREE_REVIEW'             // ตรวจความชอบด้วยรัฐธรรมนูญของ พ.ร.ก. ฉุกเฉิน
    | 'TERM_LIMIT_CHALLENGE'      // วินิจฉัยการขยาย/ตีความวาระดำรงตำแหน่ง
    | 'COURT_PACKING_REVIEW'      // คดีท้าทายกฎหมายแทรกแซง/ปลดผู้พิพากษา
    | 'PARTY_BAN_REVIEW'          // ทบทวนคำสั่งยุบพรรคการเมือง
    | 'FEDERAL_PREEMPTION'        // ข้อพิพาทอำนาจระหว่างผู้ว่าฯ ท้องถิ่นกับรัฐบาลกลาง
    | 'CB_AUTONOMY_DISPUTE';      // ข้อพิพาทฝ่ายบริหารสั่งแทรกแซงธนาคารกลาง
  titleTh: string;
  targetEntityId: string | null;  // decreeId / lawId / partyId / cityId
  plaintiffType: 'OPPOSITION_COALITION' | 'REGIONAL_GOVERNORS' | 'CIVIL_UNION' | 'CENTRAL_BANK' | 'PARLIAMENT_MINORITY';
  plaintiffNpcId: string | null;
  defendantNpcId: string | null;
  chiefJusticeNpcId: string | null;
  filedTick: number;
  hearingEndsTick: number;        // ใช้เวลาไต่สวน 45–90 วัน (ให้เกิดแรงกดดันสาธารณะก่อนตัดสิน)
  publicAttention: number;        // 0..100
  status: 'HEARING' | 'DECIDED_COMPLIED' | 'DECIDED_DEFIED';
  ruling: 'PENDING' | 'STRUCK_DOWN' | 'UPHELD' | 'COMPROMISE_REMAND' | 'DISMISSED_CAPTURED';
}

export interface LandmarkRulingSummaryV3 {
  caseId: string;
  caseType: ConstitutionalCourtCaseV3['caseType'];
  titleTh: string;
  decidedTick: number;
  year: number;
  chiefJusticeNpcId: string | null;
  chiefJusticeNameSnapshot: string; // เก็บสตริงชื่อสั้นกัน Dangling หาก NPC ตายในอีก 40 ปี
  ruling: Exclude<ConstitutionalCourtCaseV3['ruling'], 'PENDING'>;
  executiveComplied: boolean;
  pillarDeltaSummary: string;     // เช่น 'ตุลาการ +6, กรอบฉุกเฉิน +5'
}

export interface CivicMemoryRecordV3 {
  memoryId: string;               // เช่น 'MEM_AR_HYPERINF_2028'
  archetype:
    | 'HYPERINFLATION'            // บาดแผลเงินเฟ้อรุนแรง -> ปกป้องความเป็นอิสระธนาคารกลาง
    | 'BLOODY_COUP'               // บาดแผลรัฐประหารนองเลือด -> ต้านการแทรกแซงกองทัพ
    | 'DEMOCRATIC_REVOLUTION'     // ความภูมิใจการปฏิวัติประชาชน -> ต้านการรวบอำนาจเลือกตั้ง
    | 'EMERGENCY_DICTATORSHIP'    // บาดแผล พ.ร.ก. ฉุกเฉินถาวร -> ต้านการต่ออายุอำนาจพิเศษ
    | 'JUDICIAL_PURGE'            // บาดแผลกวาดล้างตุลาการ -> ปกป้องความเป็นอิสระศาล
    | 'CIVIL_WAR_SECESSION'       // บาดแผลสงครามกลางเมือง/แตกแยก -> หวงแหนเสถียรภาพและข้อตกลงสหพันธรัฐ
    | 'SOVEREIGN_DEFAULT'         // บาดแผลผิดนัดชำระหนี้ -> ระแวงประชานิยมขาดดุลและหนุนวินัยการคลัง
    | 'PEACEFUL_TRANSITION';      // ความภูมิใจการส่งมอบอำนาจ/คืน พ.ร.ก. อย่างสง่างาม -> เสริมความเชื่อมั่นสถาบัน
  titleTh: string;
  polarity: 'TRAUMA_AVERSION' | 'INSTITUTIONAL_PRIDE';
  originTick: number;
  originYear: number;
  initialIntensity: number;       // 40..100
  currentIntensity: number;       // 0..100 (คำนวณทุก 180 วันจาก Generational Decay Curve)
  halfLifeYears: number;          // 30..50 ปี (ขึ้นกับความรุนแรงของเหตุการณ์ต้นกำเนิด)
  cohortWitnessShare: number;     // 0.0..1.0 สัดส่วนประชากร/NPC ที่ยังมีชีวิตและผ่านเหตุการณ์นั้นจริง
  memorializedInEducation: number;// 0..100 ระดับการบรรจุในหลักสูตร/อนุสรณ์ (ชะลอการลืมได้สูงสุด 35%)
  protectedPillars: Array<keyof ConstitutionalStateV3['constitutionalPillars'] | 'centralBankAutonomy'>;
  lastEchoTick: number;           // เหตุการณ์เฉียดซ้ำรอยที่กระตุกความทรงจำให้ตื่นขึ้น
}
```

### 2.3 ตำแหน่ง NPC ใหม่ระดับสถาบัน (`CHIEF_JUSTICE`) และการปกป้องจาก GC

เพื่อปิดช่องโหว่เครื่องบด NPC (`OV_05` ข้อ 1) และให้ศาลมี "ตัวตนที่มีชีวิต":
- เพิ่มตำแหน่งมาตรฐาน **`CHIEF_JUSTICE`** (ประธานศาลสูงสุด / ประธานศาลรัฐธรรมนูญ) ใน `POSITION_MATRIX` และ `st.positions.CHIEF_JUSTICE`
- **คุณสมบัติพิเศษของ `CHIEF_JUSTICE`:** มีวาระคุ้มครองตามรัฐธรรมนูญ (`tenureProtected: true`) ฝ่ายบริหารไม่สามารถปลดด้วยคำสั่งปกติได้หาก `judicialIndependence >= 45` (ต้องใช้กลไก Constitutional Drift: Court Packing / Lowering Retirement Age หรือ Impeachment ผ่านสภาเท่านั้น)
- **การคุ้มครองใน GC (`DEV_06` Chain 3):** เพิ่ม `st.positions.CHIEF_JUSTICE` และ `case.chiefJusticeNpcId` / `case.plaintiffNpcId` ใน `protectedIds` ของ `capStateAliveNpcsV250` และเชื่อมต่อเข้า `npc.exited_office` เพื่อสืบทอดตำแหน่งประธานศาลเมื่อเสียชีวิตหรือเกษียณอายุ

## 3. กลไกเหตุและผลแบบอุบัติขึ้นเองและห่วงโซ่โดมิโน 3 ชั้น (Emergent Causal Mechanics & 3-Layer Domino Chains)

### 3.1 ชั้นที่ 1 (Layer 1): วิกฤตจริง ➔ การประกาศ พ.ร.ก. ฉุกเฉิน ➔ ทางแยก "คืนอำนาจ หรือ ไหลเสื่อมรัฐธรรมนูญ"

#### ขั้นที่ 1A: การประกาศอำนาจฉุกเฉินอย่างเป็นธรรมชาติ (Organic Emergency Invocation)
เมื่อรัฐเผชิญวิกฤตจริงที่ส่งสัญญาณผ่าน `WorldEventBus` (`war.declared`, `society.disaster_started` ที่เป็น `EPIDEMIC` รุนแรง, `finance.debt_default`, หรือ `publicUnrest > 70`) ผู้นำฝ่ายบริหาร (`HEAD_OF_STATE` ในระบบประธานาธิบดี/อำนาจนิยม หรือ `PRIME_MINISTER` ในระบบรัฐสภา) สามารถประกาศ **`EmergencyDecreeV3`** เพื่อรับมือวิกฤตได้ทันที โดยมีประโยชน์ระยะสั้นจริง (เช่น เพิ่มความเร็วในการระดมทรัพยากร `+15%`, ลดการประท้วงจลาจลชั่วคราว, ข้ามขั้นตอนงบประมาณฉุกเฉินได้เร็วขึ้น) แต่แลกมาด้วย **การระงับเสาหลักบางส่วนชั่วคราว** และ **Sunset Clause 180 วัน**

#### ขั้นที่ 1B: ทางแยกทางประวัติศาสตร์หลังวิกฤตจบลง (The Relinquish-or-Drift Crossroads)
เมื่อวิกฤตต้นเหตุยุติลง (`war.ended`, โรคระบาดสงบ, `inDebtCrisis === false`) ระบบจะบันทึก `decree.crisisEndedTick = world.tick` เมื่อถึงกำหนด `sunsetTick` สมองของผู้นำ (`evaluateNPCUnifiedMind`) จะประเมินอรรถประโยชน์ (Utility) ของ **2 ทางเลือกจริง** โดยไม่ใช้สคริปต์ตายตัว:

$$\text{RelinquishUtility} = 0.40 \cdot \text{integrity} + 0.25 \cdot \text{guardrailIndex} + 0.20 \cdot \text{civicMemoryResistance} + 0.15 \cdot \text{approval} - 0.30 \cdot \text{ambition}$$

$$\text{DriftUtility} = 0.45 \cdot \text{ambition} + 0.25 \cdot \text{scandalFear} + 0.20 \cdot \text{termLimitPressure} + 0.15 \cdot (100 - \text{approval}) - 0.35 \cdot \text{civicMemoryResistance} - 0.25 \cdot \text{judicialIndependence}$$

*(โดย `scandalFear` สูงขึ้นเมื่อผู้นำหรือพรรครัฐบาลมี `scandalLoad > 45` และกลัวถูกดำเนินคดีหลังพ้นตำแหน่ง; `termLimitPressure` สูงขึ้นเมื่อ `currentTermNumber >= maxConsecutiveTerms`)*

- **เส้นทาง ก: คืนอำนาจฉุกเฉินอย่างสง่างาม (`RELINQUISH_DECREE`):**
  - พ.ร.ก. ถูกยกเลิก, `emergencyDecreeLimit` ฟื้นตัว `+4` ถึง `+7`, `institutionalTrust.executive` `+6`, `st.legitimacy` `+5`
  - **รางวัลจากตลาดโลก:** `sovereignDebt.bondYieldPct` ลดลง `-0.35%` ถึง `-0.65%` และดึงดูดการลงทุนเอกชน (`entrepreneursV270` โอกาสตั้งบริษัทใหม่ `+10%`)
  - หากเป็นวิกฤตใหญ่และผู้นำคืนอำนาจครบถ้วน มีโอกาสบันทึกความทรงจำเชิงบวก **`PEACEFUL_TRANSITION`** ลงใน `civicMemoryTraumas`!

- **เส้นทาง ข: การไหลเสื่อมของรัฐธรรมนูญทีละขั้น (`CONSTITUTIONAL_DRIFT_STEP`):**
  แทนการเปลี่ยนระบอบในคลิกเดียว ผู้นำที่เลือกเดินสายรวบอำนาจต้องค่อยๆ ดำเนิน **5 ยุทธวิธีทีละขั้น** (Cooldown 180 วัน/ขั้น และแต่ละขั้นมีแรงต้านจากชั้นที่ 2):
  1. **ต่ออายุ พ.ร.ก. ฉุกเฉินไร้เหตุ (`EXTEND_DECREE_POST_CRISIS`):** `emergencyDecreeLimit -8`, `institutionalTrust.executive -5` ➔ เปิดช่องให้ฝ่ายค้าน/สภาท้องถิ่นยื่นฟ้องศาล (`DECREE_REVIEW`)
  2. **แทรกแซงและจัดตั้งตุลาการ (`COURT_PACKING`):** ลดอายุเกษียณผู้พิพากษาหรือเพิ่มจำนวนองค์คณะด้วยคนสนิท ➔ หากสำเร็จ `judicialIndependence -12`, `CHIEF_JUSTICE` ถูกเปลี่ยนเป็น NPC ที่มี `loyaltyToExecutive` สูง
  3. **แก้/ตีความขยายวาระดำรงตำแหน่ง (`TERM_LIMIT_BYPASS`):** เมื่อใกล้ครบวาระ ผู้นำผลักดันให้สภาหรือศาลตีความ "รีเซ็ตวาระ" ➔ `emergencyDecreeLimit -10`, จุดชนวนคดี `TERM_LIMIT_CHALLENGE`
  4. **ครอบงำองค์กรเลือกตั้งและสื่อสาธารณะ (`ELECTORAL_COMMISSION_CAPTURE`):** ลด `electoralAutonomy -10`, เพิ่มโบนัสเทียมให้พรรครัฐบาลในการเลือกตั้งรอบถัดไป แต่ลด `institutionalTrust.parliament` และเพิ่มความเสี่ยง `mass_protest`
  5. **รวบงบประมาณและอำนาจผู้ว่าฯ ท้องถิ่น (`FISCAL_RECENTRALIZATION`):** ลด `federalLocalAutonomy -10`, ดึงงบท้องถิ่นเข้าส่วนกลาง แต่เพิ่ม `city.resentment` ในเมืองที่พรรคฝ่ายค้านครองผู้ว่าฯ

- **เส้นทาง ค: การปฏิรูปและสร้างสถาบันจากภายใน (`CONSTITUTIONAL_REFORM_BARGAIN` — Reverse Drift):**
  เพื่อความเป็นกลาง 100% รัฐที่อยู่ในภาวะ `CENTRALIZED_AUTOCRATIC` หรือ `HYBRID_EXECUTIVE_DRIFT` สามารถ **แข็งแกร่งขึ้นทางสถาบันแบบออร์แกนิก** ได้เช่นกัน เมื่อเผชิญเงื่อนไขจริง 3 ประการ: (1) ต้นทุนกู้ยืมพุ่งสูง (`bondYieldPct > 9.5%`) และต้องการความเชื่อมั่นจากนักลงทุนและธนาคารกลาง, (2) ผู้นำรุ่นใหม่ที่มี `integrity > 65` หรือสายปฏิรูปขึ้นสืบทอดอำนาจ (`npc.exited_office`), หรือ (3) การทำ "ข้อตกลงสันติภาพ/สหพันธรัฐ" กับเมืองที่มี `resentment > 60` เพื่อลดความเสี่ยงแบ่งแยกดินแดน โดยยอมแลกอำนาจส่วนกลางเป็น `federalLocalAutonomy +8` หรือ `judicialIndependence +7`

### 3.2 ชั้นที่ 2 (Layer 2): การต้านทานหรือยอมจำนนของสถาบันและตัวละครจริง (Institutional Pushback & Accommodation)

ทุกความพยายามทำ Constitutional Drift จะไม่สำเร็จอัตโนมัติ แต่ต้องผ่าน **ด่านทดสอบของ 4 กลุ่มตัวละครจริง** ใน `Phase 6`:

1. **ศาลรัฐธรรมนูญและประธานศาล (`CHIEF_JUSTICE` + `courtCases`):**
   - เมื่อฝ่ายค้าน, ผู้ว่าฯ ท้องถิ่น, สหภาพข้าราชการ หรือผู้ว่าการธนาคารกลางยื่นฟ้อง (`ConstitutionalCourtCaseV3`) ศาลจะใช้เวลาไต่สวน 45–90 วัน ระหว่างนี้ `publicAttention` จะพุ่งขึ้นตามข่าวพงศาวดารและระดับความทรงจำร่วม
   - **สูตรคะแนนความเป็นอิสระในการวินิจฉัย (`JudicialResistanceScore`):**
     $$\text{JRS} = 0.35 \cdot \text{judicialIndependence} + 0.25 \cdot \text{CJ.integrity} + 0.20 \cdot \text{civicMemoryBonus}(J) + 0.15 \cdot \text{institutionalTrust.judiciary} - 0.30 \cdot \text{CJ.loyaltyToExec}$$
   - **4 ผลคำวินิจฉัยที่เป็นไปได้ (แก้ปัญหา `ACQUITTED = 0%` ใน `OV_05`):**
     - `STRUCK_DOWN` (ตีตก/สั่งเพิกถอน — เมื่อ $\text{JRS} \ge 62$): พ.ร.ก. หรือกฎหมายรวบอำนาจเป็นโมฆะ!
     - `COMPROMISE_REMAND` (วินิจฉัยประนีประนอม/สั่งแก้ไขบางมาตรา — เมื่อ $45 \le \text{JRS} < 62$): จำกัดขอบเขต ลดความเสียหายต่อเสาหลักลงครึ่งหนึ่งและบังคับกำหนดวันหมดอายุใหม่
     - `UPHELD` (ยืนตามฝ่ายบริหารโดยชอบด้วยเหตุผล — เมื่อวิกฤตยังไม่จบจริงหรือ `severity === 1`)
     - `DISMISSED_CAPTURED` (ยกคำร้องเพราะศาลถูกครอบงำ — เมื่อ $\text{JRS} < 45$): การรวบอำนาจเดินหน้าต่อ แต่ `institutionalTrust.judiciary` ร่วง `-12` และตลาดพันธบัตรลงโทษ `bondYieldPct +0.45%`
   - **วิกฤตเผชิญหน้ารัฐธรรมนูญ (`CONSTITUTIONAL_SHOWDOWN`) เมื่อศาลสั่ง `STRUCK_DOWN`:**
     - ฝ่ายบริหารต้องตัดสินใจระหว่าง **ยอมปฏิบัติตามคำสั่งศาล (`DECIDED_COMPLIED`)** ซึ่งจะดีด `judicialIndependence +5`, `institutionalTrust.judiciary +8` และยุติการไหลเสื่อม หรือ **ฝ่าฝืนคำสั่งศาล (`DECIDED_DEFIED`)** ซึ่งจะเปิดฉาก `activeShowdown` ทันที!

2. **ผู้ว่าราชการเมืองและสภาท้องถิ่น (`city.governorId` + `federalLocalAutonomy`):**
   - ผู้ว่าฯ จากพรรคฝ่ายค้านหรือเมืองที่มีอัตลักษณ์ท้องถิ่นสูง (`federalLocalAutonomy > 55`) สามารถ **ปฏิเสธการบังคับใช้ พ.ร.ก. ที่ศาลตีตก** หรือรวมตัวฟ้องคดี `FEDERAL_PREEMPTION`
   - หากรัฐบาลกลางใช้กำลังหรือตัดงบเมืองเหล่านั้น ผลลัพธ์จะไหลเข้าสู่ `city.resentment` โดยตรง (ปลดล็อกวงจรแบ่งแยกดินแดนที่เคยตายใน `OV_04` ข้อ 8 อย่างมีเหตุมีผล!)

3. **ระบบราชการ สหภาพพลเรือน และผู้ว่าการธนาคารกลาง (`bureaucraticCompliance` & `CENTRAL_BANK_GOVERNOR`):**
   - ข้าราชการและธนาคารกลางไม่ได้เป็นเพียงตัวเลขแช่แข็งอีกต่อไป (แก้ `OV_04` ข้อ 2 ที่ `bureaucraticCompliance` แช่แข็งตลอดเกม): เมื่อเกิด `DECIDED_DEFIED` หรือความพยายามแทรกแซงดอกเบี้ย (`CB_AUTONOMY_DISPUTE`) หาก `institutionalTrust.executive < 40` และมีความทรงจำ `HYPERINFLATION` หรือ `JUDICIAL_PURGE` อยู่ ข้าราชการจะเกิด **การชะลอการทำงาน/ประท้วงหยุดงานของข้าราชการ (Civil-Service Work-to-Rule & Strike)** ทำให้ประสิทธิภาพการจัดเก็บภาษีลดลง `-15%` และ `bureaucraticCompliance` ร่วงลงจริง

4. **กองทัพ (`SUPREME_COMMANDER` + `civilianMilitaryControl`):**
   - ในยามเกิด `CONSTITUTIONAL_SHOWDOWN`:
     - หาก `civilianMilitaryControl >= 65` หรือมีความทรงจำ `BLOODY_COUP` เข้มข้น (`currentIntensity >= 50`): กองทัพจะประกาศ **วางตัวเป็นกลางตามรัฐธรรมนูญ** และปฏิเสธคำสั่งฝ่ายบริหารในการใช้กำลังปราบศาล/ผู้ประท้วง ทำให้ฝ่ายบริหารที่ฝ่าฝืนคำสั่งศาลต้องยอมถอยหรือเผชิญการลงมติไม่ไว้วางใจ/ลาออก
     - หาก `civilianMilitaryControl < 40` และ `militaryLoyalty < 45`: กองทัพอาจเข้ายึดอำนาจเอง (`triggerMilitaryCoup` — โดยไม่มี Sign Inversion ตาม `DEV_06`) หรือจับมือกับฝ่ายบริหารเพื่อกวาดล้างศาล (ซึ่งจะปลูกฝังบาดแผลใหม่ `JUDICIAL_PURGE` หรือ `BLOODY_COUP` เข้าสู่ชั้นที่ 3 ทันที!)

### 3.3 ชั้นที่ 3 (Layer 3): ความทรงจำร่วมทางประวัติศาสตร์ข้ามรุ่นและวัฏจักร 30–50 ปี (Generational Civic Memory & Multi-Decade Historical Cycles)

นี่คือกลไกที่เป็นหัวใจสำคัญที่สุดของ **IDEA-07** ซึ่งเชื่อมระบบการเมือง (`OV_04`) เข้ากับวงจรชีวิตประชากรและเยาวชน `youthV270` (`OV_05`) ให้เกิด **ประวัติศาสตร์ที่มีจังหวะหายใจจริงในระดับหลายทศวรรษ**:

#### ก. การประทับความทรงจำร่วม (`society.civic_memory_imprinted`)
ความทรงจำร่วมไม่ได้เสกขึ้นลอยๆ แต่ถูกประทับเมื่อเหตุการณ์ใหญ่เกิดขึ้นจริงในโลกจำลอง (รวมถึงความทรงจำตั้งต้นตามประวัติศาสตร์จริงก่อนปี 2026 ที่กำหนดอย่างเป็นกลางตามเหตุการณ์ประวัติศาสตร์โลกโดยไม่เลือกปฏิบัติ):
- **เงินเฟ้อเกิน `35%` ต่อเนื่อง 12 เดือน** ➔ ประทับ **`HYPERINFLATION`** (`halfLifeYears: 42`, ปกป้อง `centralBankAutonomy` และ `judicialIndependence` ด้านสัญญา)
- **เกิดรัฐประหารที่มีการปราบปราม (`unrest > 65`)** ➔ ประทับ **`BLOODY_COUP`** (`halfLifeYears: 45`, ปกป้อง `civilianMilitaryControl` และ `emergencyDecreeLimit`)
- **การประท้วงใหญ่ล้มรัฐบาลรวมศูนย์และเปิดการเลือกตั้งใหม่** ➔ ประทับ **`DEMOCRATIC_REVOLUTION`** (`halfLifeYears: 40`, ปกป้อง `electoralAutonomy` และ `judicialIndependence`)
- **ฝ่ายบริหารต่ออายุ พ.ร.ก. ฉุกเฉินจนยึดอำนาจถาวร (`CODIFIED_PERMANENT`)** ➔ ประทับ **`EMERGENCY_DICTATORSHIP`** (`halfLifeYears: 38`, ปกป้อง `emergencyDecreeLimit`)
- **การกวาดล้าง/ปลดประธานศาลฎีกาด้วยกำลัง** ➔ ประทับ **`JUDICIAL_PURGE`** (`halfLifeYears: 35`, ปกป้อง `judicialIndependence`)
- **ผู้นำคืนอำนาจ พ.ร.ก. ฉุกเฉินหลังสงครามใหญ่หรือส่งมอบอำนาจหลังแพ้เลือกตั้งอย่างสงบ** ➔ ประทับ **`PEACEFUL_TRANSITION`** (`polarity: 'INSTITUTIONAL_PRIDE'`, `halfLifeYears: 32`, เสริมทุกเสาหลักอย่างนุ่มนวล)

#### ข. สมการการเสื่อมสลายตามการผลัดรุ่นประชากร (30–50 Year Generational Decay & Cohort-Turnover Curve)
แทนที่จะลดค่าแบบเส้นตรงที่ไร้ชีวิตชีวา ความเข้มข้นของความทรงจำร่วม (`currentIntensity`) จะเสื่อมสลายตาม **สมการ Logistic Cohort-Turnover** ที่ผูกกับการเกิดใหม่ของรุ่นเยาวชน `world.youthV270` และการเกษียณ/เสียชีวิตของ NPC รุ่นที่อยู่ในเหตุการณ์:

$$\text{ageYears} = \frac{\text{world.tick} - \text{originTick}}{365}$$

$$\text{effectiveHalfLife} = \text{halfLifeYears} \cdot \left(1 + 0.35 \cdot \frac{\text{memorializedInEducation}}{100}\right)$$

$$\text{cohortWitnessShare} = \text{clamp}\left(1 - \frac{\text{postOriginYouthAndNewNpcs}}{\text{totalAliveStateCohort}}, 0.05, 1.0\right)$$

$$\text{logisticFactor} = \frac{1}{1 + \exp\left(\frac{\text{ageYears} - \text{effectiveHalfLife}}{7.5}\right)}$$

$$\text{currentIntensity} = \text{clamp}\left(\text{initialIntensity} \cdot \left(0.65 \cdot \text{logisticFactor} + 0.35 \cdot \text{cohortWitnessShare}\right), 0, 100\right)$$

#### ค. วัฏจักรประวัติศาสตร์ 4 ระยะ (The 4-Phase 50-Year Historical Cycle)
ด้วยสมการข้างต้น โลกจำลองจะสร้างวัฏจักรประวัติศาสตร์ที่สมจริงโดยอัตโนมัติ:
1. **ระยะที่ 1: ภูมิคุ้มกันสูงหลังวิกฤต (ปีที่ 0–15 หลังเหตุการณ์, `currentIntensity: 75–95`):** คนรุ่นที่รอดชีวิตจากเงินเฟ้อรุนแรงหรือรัฐประหารยังคงกุมอำนาจในสภา ศาล ธนาคารกลาง และท้องถนน ทุกความพยายามที่จะแทรกแซงธนาคารกลางหรือต่ออายุ พ.ร.ก. ฉุกเฉินจะถูกต่อต้านอย่างรุนแรง (`civicMemoryResistance` สูงสุด `+30`) เสาหลักที่ถูกปกป้องจะมีแรงต้านการกัดกร่อนสูงมาก
2. **ระยะที่ 2: ยุคทองเชิงสถาบัน (ปีที่ 15–30, `currentIntensity: 50–75`):** สถาบันทำงานอย่างมีเสถียรภาพ ความเชื่อมั่นสูง นักลงทุนมั่นใจ แต่คนรุ่นที่ผ่านเหตุการณ์จริงเริ่มเข้าสู่วัยเกษียณ (`npc.exited_office` จากอายุขัย)
3. **ระยะที่ 3: รอยต่อของการหลงลืมข้ามรุ่น (ปีที่ 30–45, `currentIntensity: 20–50`):** เยาวชนรุ่นใหม่จาก `world.youthV270` ที่เติบโตมาในยุคสงบสุขและไม่เคยสัมผัสความเจ็บปวดของวิกฤตเดิมก้าวขึ้นสู่วัยทำงาน การเมือง และกองทัพ (`npc.youth_matured`) สัดส่วน `cohortWitnessShare` ลดต่ำกว่า `0.30` เส้นกราฟ Logistic หักหัวลงอย่างชัดเจน
4. **ระยะที่ 4: เขตชะล่าใจและการทดสอบเสาหลักรอบใหม่ (ปีที่ 45+, `currentIntensity < 25`):** สังคมเข้าสู่ **Complacency Zone** หากเกิดวิกฤตใหม่ (สงคราม, โรคระบาด, เงินเฟ้อ) ผู้นำรุ่นใหม่ที่มีความทะเยอทะยานจะพบว่าแรงต้านจากความทรงจำร่วมลดลงจนสามารถ "ทดสอบ" ศาลอิสระ วาระดำรงตำแหน่ง หรือความเป็นอิสระของธนาคารกลางได้อีกครั้ง — หากสถาบันชนะการทดสอบ ความทรงจำจะถูกปลุกซ้ำ (`Civic Echo`: `+18` intensity และขยายอายุความจำ); หากสถาบันพ่ายแพ้ ประวัติศาสตร์จะหมุนวนเข้าสู่วิกฤตและบาดแผลรุ่นใหม่!

## 4. การเชื่อมต่อ `WorldEventBus`, งบประมาณสมรรถนะ, มาตรการความเป็นกลาง และหน้าจอ Observer UI

### 4.1 การผสานเข้ากับ `WorldEventBus` และ 9-Phase Deterministic Pipeline (`DEV_06`)

ระบบ **IDEA-07** ไม่ใช้ Monkey-Patch ใดๆ แต่ลงทะเบียนเป็นโมดูลมาตรฐาน (`src/constitutional_v3.js`) ภายใน Pipeline ของ `DEV_06` ดังนี้:
- **Phase 0 (`sandbox.*`):** รับคำสั่งแก้ไขจาก God-Sandbox (`sandbox.constitutional_edited`) ผ่าน `applyPlayerEditCascade`, ล้างแคช, และตั้ง Field-Level TTL (`90 ticks`)
- **Phase 5 (`npc.*`):** รับ `npc.youth_matured` เพื่ออัปเดตตัวนับ `postOriginYouthAndNewNpcs` ใน `cohortWitnessShare` แบบ $O(1)$ และรับ `npc.exited_office` เพื่อสืบทอดตำแหน่ง `CHIEF_JUSTICE` โดยไม่ปล่อยว่าง
- **Phase 6 (`politics.*`):** ประมวลผลการประกาศ/หมดอายุ พ.ร.ก. ฉุกเฉิน, การตัดสินใจ Relinquish vs. Drift, การไต่สวนและออกคำวินิจฉัย `courtCases`, และการคลี่คลาย `activeShowdown` (รันแบบ Staggered รายเดือนสำหรับเสาหลักและทุก 180 วันสำหรับ Generational Decay)
- **Phase 8 (`Final Drain & Chronicle`):** บันทึกคำวินิจฉัยประวัติศาสตร์ลง `landmarkRulings` Ring Buffer และเขียนข่าวพงศาวดารภาษาไทยแบบ Atomic

| Event Topic | Required Payload Contract (Canonical Fields) | Subscribers & Priority Tier (`DEV_06`) |
| :--- | :--- | :--- |
| **`politics.emergency_decree_invoked`** | `{ stateId, decreeId, triggerCause, sponsorNpcId, severity, sunsetTick }` | `P2`: Apply temporary pillar suspension + crisis mobilization bonus ➔ `P4`: Opposition/Governor filing check ➔ `P5`: Chronicle |
| **`politics.constitutional_drift_attempted`** | `{ stateId, tactic, actorNpcId, targetPillar, deltaAttempted }` | `P2`: Evaluate Institutional Pushback + File `ConstitutionalCourtCaseV3` ➔ `P3`: `bondYieldPct` & `institutionalTrust` reaction ➔ `P5`: Chronicle |
| **`politics.court_ruling_issued`** | `{ stateId, caseId, caseType, chiefJusticeNpcId, ruling, pillarDeltas }` | `P2`: Executive Comply vs. Defy Evaluation ➔ `P3`: Update `landmarkRulings` + Market/Investor reaction + Civic Echo ➔ `P5`: Chronicle |
| **`politics.constitutional_showdown`** | `{ stateId, caseId, defiantExecutiveNpcId, proConstPower, execPower }` | `P2`: Trigger `bureaucraticCompliance` drop + Governor Non-Compliance + Military Neutrality/Intervention Check ➔ `P3`: Unrest/Capital Flight ➔ `P5`: Chronicle |
| **`society.civic_memory_imprinted`** | `{ stateId, memoryId, archetype, polarity, initialIntensity, halfLifeYears }` | `P2`: Insert into `civicMemoryTraumas` (evict lowest-intensity if `> 12`) + Anchor `protectedPillars` ➔ `P5`: Chronicle |
| **`sandbox.constitutional_edited`** | `{ stateId, editType, targetId, before, after }` | `P0`: `invalidateStateCaches` + 90-tick TTL ➔ `P2`: Immediate `recomputeCGI` + Court/AI Reaction ➔ `P4`: Threat/Alliance reassessment (เช่น EU/NATO ตรวจการเสื่อมของเสาหลัก) |

**กฎป้องกัน Infinite Loop & Anti-Oscillation:**
- ทุก Event ภายใต้ `politics.*` และ `society.*` เคารพ `MAX_CASCADE_DEPTH = 6` และ `MAX_EVENTS_PER_TICK = 512` ของ `WorldEventBus`
- `derivedRegimeTier` ใช้ Schmitt-Trigger Hysteresis ($\pm 6$ จุด)
- การทำ Constitutional Drift มี Cooldown `180 ticks`/รัฐ และการทำ Reform Bargain มี Cooldown `270 ticks`/รัฐ เพื่อป้องกันไม่ให้เสาหลักเหวี่ยงขึ้นลงเหมือนลูกตุ้ม

### 4.2 งบประมาณสมรรถนะและหน่วยความจำ (`DEV_08` Hard Budget Compliance)

| ตัวชี้วัด (Metric) | งบประมาณของ IDEA-07 | กลไกวิศวกรรมที่รับประกัน |
| :--- | :---: | :--- |
| **Amortized CPU Cost** | **`<= 0.12 ms/tick`** (ภายในโควตา `0.90 ms/t` ของ Politics Stage) | ไม่รัน Daily Loop ข้าม 60 รัฐ; ใช้ **Event-Driven** สำหรับ พ.ร.ก./คดีศาล, รัน Pillar Recompute แบบ Staggered (`2 รัฐ/วัน` ครบ 60 รัฐใน 30 วัน = $O(2)$ ต่อ tick), และรัน Generational Decay ทุก `180 ticks` |
| **Algorithmic Complexity** | **$O(1)$ Lookup ผ่าน `world._idx`** | ห้ามใช้ `Object.values(world.npcs).filter(...)`; อัปเดต `cohortWitnessShare` ด้วยตัวนับสะสม (Incremental Counter) เมื่อเกิด `npc.youth_matured` และ `npc.exited_office` |
| **Uncompressed Save Size (60 รัฐ)** | **`<= 180 KB`** (Gzipped **`<= 35 KB`**) | บังคับ Hard Cap: `emergencyDecrees <= 4`, `courtCases <= 3`, `landmarkRulings <= 24` (Ring Buffer), `civicMemoryTraumas <= 12` (Evict ค่า `currentIntensity < 5` หรือต่ำสุดเมื่อเต็ม) |
| **Zero Linear Leak (20–50 ปี)** | **`0.0 MB/ปี` Growth หลัง Year 5** | อาร์เรย์ทุกตัวมีเพดานแข็ง และเก็บเฉพาะ ID + Primitive Scalars (ไม่มีการเก็บ Full NPC Object) |

### 4.3 มาตรการความเป็นกลางและชุดทดสอบอัตโนมัติ (Strict Neutrality Guardrails & CI Probes)

1. **Zero Hardcoded State IDs:** โมดูล `src/constitutional_v3.js` ห้ามมีสตริงรหัสประเทศใดๆ (`'TH'`, `'US'`, `'CN'`, `'RU'`, `'MM'` ฯลฯ) การกำหนดค่าเริ่มต้น `constitutionalPillars` และ `civicMemoryTraumas` ที่ Year 2026 ต้องดึงจาก Data Table กลางที่ผ่านการตรวจสอบความเป็นกลาง (Neutral Historical Baseline Table) เท่านั้น
2. **All-Regime Symmetry:** กฎหมาย พ.ร.ก. ฉุกเฉิน ศาลปกครอง/ศาลรัฐธรรมนูญ และความทรงจำร่วมทำงานบนทั้ง 7 `constitutionalForm` เช่น รัฐพรรคเดียวสามารถเกิด `COURT_PACKING_REVIEW` ด้านศาลพาณิชย์/ต่อต้านคอร์รัปชัน หรือ `FEDERAL_PREEMPTION` กับมณฑล และสามารถเกิด `CONSTITUTIONAL_REFORM_BARGAIN` เพื่อลดต้นทุนพันธบัตรได้เช่นเดียวกับสาธารณรัฐ
3. **3 Mandatory CI Probes (`test_constitutional_v3_ci.js`):**
   - **Probe C1 (Emergency Relinquish vs. Drift Symmetry):** จำลองสงครามใหญ่แล้วจบสงคราม ตรวจสอบว่าผู้นำที่ `integrity >= 75` คืน พ.ร.ก. และ `bondYieldPct` ลดลงจริง ขณะที่ผู้นำที่ `ambition >= 80 && integrity <= 35` พยายามต่ออายุ พ.ร.ก. และถูกศาลที่มี `judicialIndependence >= 70` ตีตก (`STRUCK_DOWN`)
   - **Probe C2 (50-Year Generational Memory Cycle Soak — 18,250 ticks):** ปลูกฝัง `HYPERINFLATION` (`initialIntensity = 90`, `halfLifeYears = 40`) ตรวจสอบว่าที่ปีที่ 10 `currentIntensity > 70` (ต้านการแทรกแซงธนาคารกลางได้สำเร็จ) แต่ที่ปีที่ 45 เมื่อ `youthV270` ผลัดรุ่น `currentIntensity < 30` และเปิดช่องให้เกิดการทดสอบเสาหลักรอบใหม่ได้จริงโดยไม่มี `NaN` หรือ Memory Leak
   - **Probe C3 (A/B Array-Order Neutrality Test):** สลับลำดับ `world.states` (A→Z กับ Z→A) ภายใต้ Seed เดียวกัน จำนวนคดีศาล การไหลของเสาหลัก และการประทับความทรงจำของรัฐกลุ่ม Q1 และ Q4 ต้องมีความสมมาตรทางสถิติ (Variance `< 5%`)

### 4.4 หน้าจอ Observer UI ภาษาไทย (Observer UI Views)

ทุกหน้าจอออกแบบเป็น **Pure Observer Read-Only Views** (เชื่อมต่อกับปุ่มลัดสู่ Edit Hub เฉพาะเมื่อผู้เล่นเปิดโหมด God-Sandbox) โดยแสดงภาษาไทยที่เป็นธรรมชาติและอ่านเข้าใจทันที:

1. **เรดาร์สุขภาพรัฐธรรมนูญ 5 เสาหลัก (Constitutional Health Radar):**
   - แผนภูมิเรดาร์ SVG 5 แกนในหน้ารายละเอียดรัฐ (`State Dossier ➔ แท็บรัฐธรรมนูญและสถาบัน`)
   - แสดง **เส้นทึบสีหลัก** (ค่า 5 เสาหลักปัจจุบัน) ซ้อนทับ **เส้นประสีจาง (`snapshot10YAgo`)** เพื่อให้ผู้สังเกตการณ์เห็นด้วยตาเปล่าทันทีว่ารัฐนี้กำลัง "ไหลเสื่อม" ด้านใด หรือ "ปฏิรูปแข็งแกร่งขึ้น" ด้านใดในช่วง 10 ปีที่ผ่านมา
   - แสดงป้ายสถานะ `derivedRegimeTier` (เช่น *รัฐธรรมนูญมั่นคง*, *ภาวะไหลของรัฐธรรมนูญ*), คะแนน `CGI`, และแถบ `institutionalTrust` 7 สถาบัน พร้อมชื่อและค่า `integrity` ของ `CHIEF_JUSTICE` คนปัจจุบัน
2. **ไทม์ไลน์ความทรงจำร่วมข้ามรุ่น (Generational Civic Memory Timeline):**
   - กราฟเส้นโค้งการเสื่อมสลายแบบ 50 ปี (Interactive Timeline Card) แสดงความทรงจำร่วมทุกดวงที่ยังมีผล (`civicMemoryTraumas`)
   - แสดงตัวชี้วัดคู่ขนาน: **สัดส่วนผู้ผ่านเหตุการณ์จริง (`cohortWitnessShare %`)** เทียบกับ **รุ่นเยาวชนหลังเหตุการณ์ (`youthV270 %`)** พร้อมแถบสีเตือนเมื่อความทรงจำใดลดต่ำลงเข้าสู่ **"เขตชะล่าใจ (Complacency Zone < 25%)"** เพื่อให้ผู้เล่นจับตาดูว่าประวัติศาสตร์กำลังจะซ้ำรอยหรือไม่
3. **พงศาวดารคำวินิจฉัยประวัติศาสตร์ (Landmark Court Rulings Chronicle):**
   - บันทึกคดีรัฐธรรมนูญสำคัญในรูปแบบไทม์ไลน์ภาษาไทย (ดึงจาก `landmarkRulings` และ `courtCases` ที่กำลังไต่สวน)
   - แสดงรายละเอียดครบใน 1 การ์ด: ชื่อคดี, ผู้ยื่นคำร้อง (ฝ่ายค้าน/ผู้ว่าฯ/สหภาพ/ธนาคารกลาง), ประธานศาลผู้วินิจฉัย, ผลคำวินิจฉัย (**เพิกถอน** / **ประนีประนอม** / **ยืนตามฝ่ายบริหาร** / **ยกคำร้องใต้แรงกดดัน**), สถานะฝ่ายบริหาร (**ยอมปฏิบัติตาม** vs **ฝ่าฝืนคำสั่งศาล**), และผลกระทบโดมิโนต่อเสาหลักและตลาดพันธบัตร

## 5. ตะขอทดลองสำหรับ God-Sandbox Edit-Only (God-Sandbox Experiment Hooks)

เพื่อยกระดับความสนุกแบบ "นักทดลองประวัติศาสตร์" โดยยังคงหลัก **Pure Observer + Edit-Only Sandbox** ระบบเพิ่ม 5 เครื่องมือแก้ไขใน Edit Hub และ Inline Dossier ที่ยิงผ่าน `applyPlayerEditCascade` ➔ `sandbox.constitutional_edited` อย่างเป็นระบบ:

| ตะขอทดลอง (Sandbox Hook) | การทำงานใน Edit Hub / Inline Dossier | คลื่นโดมิโนที่ระบบ AI จะตอบสนองเองอัตโนมัติ |
| :--- | :--- | :--- |
| **1. แต่งตั้งประธานศาลฎีกาสุดขั้ว (`Appoint Chief Justice`)** | เลือก NPC ใดก็ได้ในรัฐ (หรือปรับค่า `integrity`, `loyaltyToExecutive` ของ `CHIEF_JUSTICE` คนปัจจุบัน เช่น `integrity = 98, loyalty = 5`) | ศาลจะตีตก พ.ร.ก. ฉุกเฉินและการขยายวาระอย่างดุดัน ➔ บีบให้ผู้นำที่ทะเยอทะยานต้องเลือกระหว่างยอมถอยหรือเปิดศึก `CONSTITUTIONAL_SHOWDOWN` |
| **2. จุดชนวนวิกฤตวาระดำรงตำแหน่ง (`Trigger Term-Limit Crisis`)** | ปรับ `termLimitTracker.currentTermNumber = maxConsecutiveTerms` และสั่งกระตุ้นข้อเสนอแก้/ตีความวาระของผู้นำปัจจุบัน | เกิดคดี `TERM_LIMIT_CHALLENGE`, ฝ่ายค้านและผู้ว่าฯ ระดมแนวร่วม, ความทรงจำ `EMERGENCY_DICTATORSHIP` ถูกปลุก (Civic Echo), และพันธมิตรต่างประเทศประเมินความเสี่ยงใหม่ |
| **3. ลบหรือปลูกฝังความทรงจำร่วมข้ามรุ่น (`Erase / Plant Civic Memory`)** | ลบความทรงจำเดิม (เช่น ลบ `HYPERINFLATION` หรือ `BLOODY_COUP`) หรือปลูกฝังความทรงจำใหม่พร้อมกำหนด `initialIntensity` และ `halfLifeYears` | เฝ้าดูความแตกต่างในระดับ 10–30 ปี: รัฐที่ถูกลบบาดแผล `HYPERINFLATION` จะยอมให้ฝ่ายบริหารแทรกแซงธนาคารกลางง่ายขึ้นและเสี่ยงเงินเฟ้อซ้ำรอย; รัฐที่ถูกปลูกฝัง `BLOODY_COUP` จะปฏิเสธรัฐประหารแม้ในยามวิกฤตหนัก |
| **4. ปรับแต่ง 5 เสาหลักหรือ พ.ร.ก. ฉุกเฉินโดยตรง (`Edit Pillars / Decrees`)** | เลื่อนสไลเดอร์ 5 เสาหลัก (`0..100`) หรือสลับสถานะ พ.ร.ก. ฉุกเฉิน (ติด Field-Level TTL 90 วันตาม `DEV_06`) | คำนวณ `CGI` และ `derivedRegimeTier` ใหม่ทันที, อัปเดต `bondYieldPct` และ `needsV270`, และกระตุ้นการประเมินสมาชิกภาพพันธมิตร (เช่น กลุ่มพันธมิตรประชาธิปไตย) |
| **5. ทดลองเปลี่ยนโครงสร้างรัฐธรรมนูญ (`Test Constitutional Form`)** | เปลี่ยน `constitutionalForm` หรือสลับธง `isFederal` (เช่น เปลี่ยนรัฐเดี่ยวเป็นสหพันธรัฐกลางวิกฤตแบ่งแยกดินแดน) | ปรับสมดุลอำนาจระหว่างรัฐบาลกลางกับ `city.governorId` ทันที เพื่อทดสอบว่าการกระจายอำนาจสามารถดับไฟ `city.resentment` และป้องกันการแยกตัวได้จริงหรือไม่ |

### ตัวอย่าง 3 สูตรทดลองโลกสำหรับผู้สังเกตการณ์ (Observer Sandbox Lab Scenarios)

1. **การทดลอง "ผู้พิพากษาคนเดียวเปลี่ยนประวัติศาสตร์":** ในประเทศที่กำลังอยู่ในช่วงปลายสงครามและมีผู้นำ `ambition = 92` ที่กำลังต่ออายุ พ.ร.ก. ฉุกเฉิน ให้ใช้ God-Sandbox แต่งตั้ง `CHIEF_JUSTICE` ที่มี `integrity = 98` แล้วกดเร่งเวลาเฝ้าดูว่าศาลจะสามารถดึงผู้ว่าฯ ท้องถิ่นและกองทัพที่ถือความเป็นกลางมาหยุดยั้ง Constitutional Drift ได้สำเร็จ หรือจะจบลงด้วยการกวาดล้างตุลาการที่สร้างบาดแผล `JUDICIAL_PURGE` ไปอีก 35 ปี
2. **การทดลอง "ความจำเสื่อมของธนาคารกลาง":** เลือกรัฐที่มีประวัติศาสตร์ `HYPERINFLATION` เข้มข้นแล้วใช้ God-Sandbox ลบความทรงจำนั้นออก จากนั้นจำลองวิกฤตหนี้สาธารณะ แล้วเฝ้าเปรียบเทียบว่าฝ่ายบริหารกล้าสั่งแทรกแซงดอกเบี้ย (`CB_AUTONOMY_DISPUTE`) เร็วขึ้นและก่อให้เกิดเงินเฟ้อระลอกใหม่รุนแรงกว่าเดิมมากเพียงใด
3. **การทดลอง "วัฏจักร 50 ปีแห่งการหลงลืม":** ปล่อยโลกจำลองรันต่อเนื่อง 45–50 ปีโดยไม่แทรกแซงใดๆ เพื่อเฝ้าดูรัฐที่เริ่มต้นจากความทรงจำ `DEMOCRATIC_REVOLUTION` อันแข็งแกร่งค่อยๆ ผ่านยุคทองเชิงสถาบัน จนกระทั่งคนรุ่น `youthV270` เติบโตขึ้นมาแทนที่รุ่นผู้ก่อตั้ง แล้วสังเกตว่าวิกฤตเศรษฐกิจหรือสงครามในปีที่ 40+ จะจุดชนวนความพยายามรวบอำนาจรอบใหม่ได้อย่างไร
