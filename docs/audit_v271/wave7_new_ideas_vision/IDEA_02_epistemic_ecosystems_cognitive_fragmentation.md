# IDEA-02: ระบบนิเวศข้อมูลข่าวสาร ฟองสบู่ความจริง และสงครามการรับรู้แบบไร้บท (Organic Epistemic Ecosystems, Media Cartels & Cognitive Fragmentation)

**รหัสเอกสาร:** `IDEA-02` (Wave 7 — v3.0+ Living-World Mechanic Blueprint, Read-Only Vision Spec)  
**ผู้จัดทำ:** Lead Systems Designer `IDEA-02`  
**ระบบเป้าหมาย:** World 2026 (`v3.0+` — ต่อยอดบนฐานสถาปัตยกรรม `WorldEventBus`, `Schema v3`, `Strict Neutrality`, และ `Pure Observer`)  
**เอกสารอ้างอิงหลัก:** `OV_04_holistic_politics_governance_lifecycle.md`, `OV_05_holistic_society_npc_houses_entrepreneurs.md`, `DEV_03_unified_schema_saveload_v3.md`, `DEV_04_strict_neutrality_organic_invariants.md`, `DEV_05_pure_observer_edithub_safety_spec.md`, `DEV_06_unified_domino_event_bus_spec.md`, `DEV_08_performance_memory_budget_guide.md`  
**สถานะ:** Design Blueprint พร้อมลงมือสร้าง (READ-ONLY — ไม่มีการแก้ไขไฟล์ใดๆ ใน `world2026_dev/`)

## บทสรุปวิสัยทัศน์และปรัชญาการออกแบบ (Design Manifesto)

ในการจำลองโลกยุค `v2.7.1` ตัวละครทุกตัว—ตั้งแต่ประธานาธิบดี นายพล เจ้าสัว ไปจนถึงประชาชนทั้งประเทศ—มีคุณสมบัติที่ขัดต่อธรรมชาติของโลกจริงอยู่หนึ่งอย่างคือ **"ความหยั่งรู้สมบูรณ์แบบ" (Omniscient Actors)** ทันทีที่เงินเฟ้อขยับ ทหารเสียชีวิตในแนวหน้า หรือมีคดีทุจริตเกิดขึ้นในกระทรวง ทุกคนในโลกจะอ่านค่าตัวแปร `state.*` ชุดเดียวกันแบบเรียลไทม์ ผลลัพธ์คือการเมืองและเศรษฐกิจเดินเป็นเส้นตรงราวกับเครื่องคิดเลข ขาดความประหลาดใจเชิงโครงสร้าง ขาดโศกนาฏกรรมจากความเข้าใจผิด และทำให้สายอาชีพ `MEDIA` ในระบบ `lifePathV270` กลายเป็นข้อมูลตายที่ไม่มีบทบาทจริงในโลก (`OV_05`)

**IDEA-02** เปลี่ยนรากฐานการตัดสินใจของโลกจำลองจากการอ่าน "ความจริงสมบูรณ์" ไปสู่การตัดสินใจบน **"ความจริงที่แต่ละฝ่ายรับรู้" (Asymmetric Perceived Reality)** ภายใต้กฎเหล็ก 3 ประการที่ห้ามละเมิดเด็ดขาด:

1. **100% Organic & Natural Emergence:** ห้ามมีอีเวนต์โฆษณาชวนเชื่อแบบสคริปต์ ห้ามมีปุ่มเวทมนตร์เพิ่มเสถียรภาพหรือกดข่าวลือ และห้ามล็อกผลลัพธ์ล่วงหน้า ทุกฟองสบู่ความจริง ข่าวรั่ว และกระแสข่าวลือต้องงอกเงยจากแรงจูงใจของเจ้าของสื่อ ความกลัวของระบบราชการ ความภักดีของ NPC และช่องว่างระหว่างคำพูดกับชีวิตจริง
2. **100% Strict Neutrality Across All Regimes:** กติกาทางคณิตศาสตร์ชุดเดียวกัน 100% สำหรับทุกรัฐและทุกระบอบการปกครอง ไม่มีระบอบใดได้ "โหมดง่ายไร้ข้อเสีย" ระบอบอำนาจนิยมที่คุมสื่อเบ็ดเสร็จจะได้ความสงบระยะสั้นแต่แลกด้วย **กับดักเผด็จการ (Dictator's Trap)** และความเสี่ยง **หน้าผาความเชื่อถือ (Credibility Cliff)** ขณะที่ระบอบประชาธิปไตยที่มีสื่อเสรีเต็มที่ต้องเผชิญ **กับดักเศรษฐกิจความสนใจและการแบ่งขั้วด้วยอัลกอริทึม (Algorithmic Polarization & Outrage Fragmentation)** ที่กัดกร่อนเสถียรภาพรัฐบาลผสมและทำให้ข่าวลือไวรัลแพร่เร็วกว่าการแก้ข่าว
3. **100% Pure Observer + God-Sandbox Edit-Only:** ผู้เล่นไม่ต้องกดคุมสำนักข่าวหรือสั่งเซ็นเซอร์รายวัน โลกขับเคลื่อนด้วย AI อัตโนมัติสมบูรณ์ ส่วนผู้เล่นสามารถเปิดเลนส์เทียบความจริงแบบ Read-Only (Zero Mutation / Zero RNG) และทำการทดลองผ่าน `applyGodEdit` ใน Edit Hub แล้วเฝ้าดูโดมิโนทางญาณวิทยาคลี่คลายด้วยตัวเอง

## 1. การเปลี่ยนกระบวนทัศน์: ความจริงเชิงกายภาพ vs. ความจริงที่ถูกรับรู้ (`actualState` vs. `perceivedState`)

### 1.1 ทำไมโลกที่ทุกตัวละครหยั่งรู้ทุกอย่างจึง "แข็งทื่อและคาดเดาได้เกินไป"

ในระบบเดิม (`OV_04` & `OV_05`) หากรัฐหนึ่งเกิดวิกฤตหนี้สาธารณะหรือพ่ายแพ้ในแนวรบ ตัวเลขจะไหลตรงจาก `st.sovereignDebt` หรือ `war.casualtiesTotal` เข้าสู่สูตรคะแนนนิยมและการตัดสินใจของ AI ทันที ความเรียบง่ายนี้ตัดปรากฏการณ์ที่สำคัญที่สุดของประวัติศาสตร์การเมืองและเศรษฐกิจสมัยใหม่ออกไปทั้งหมด 4 ประการ:

1. **ไม่มีภาวะแสร้งเชื่อ (Preference Falsification):** ในสังคมที่มีการควบคุมสื่อและบทลงโทษสูง ประชาชนไม่กล้าแสดงความไม่พอใจบนท้องถนน ทำให้ค่าความวุ่นวายที่มองเห็น (`visibleUnrest`) ต่ำมากจนรัฐบาลคิดว่าตัวเองปลอดภัย ทั้งที่ความไม่พอใจที่แท้จริงสะสมอยู่ใต้ผิวน้ำรอวันปะทุแบบฉับพลัน
2. **ไม่มีกับดักผู้รายงานข่าวดี (Bureaucratic Sycophancy / Dictator's Trap):** ในระบบเดิม AI ผู้นำรัฐเผด็จการรู้ความพร้อมรบจริงของกองทัพและเงินเฟ้อจริง 100% เท่ากับรัฐที่โปร่งใสที่สุด ทั้งที่ในความเป็นจริง เมื่อผู้นำลงโทษผู้สื่อสารข่าวร้าย ข้าราชการและนายพลจะทยอย "แต่งตัวเลขขึ้นบน" จนผู้นำตัดสินใจผิดพลาดมหันต์ด้วยข้อมูลปลอมของตัวเอง
3. **ไม่มีการแบ่งขั้วความจริง (Cognitive Fragmentation):** ประชาชนในเมืองใหญ่และชนบท หรือกลุ่มผู้เสพสื่อเครือข่ายเจ้าสัวกับสื่ออิสระ ไม่ได้มีเพียง "ความคิดเห็นต่างกัน" แต่ **เชื่อชุดตัวเลขความจริงคนละชุด** ทำให้รัฐบาลผสมและสภาผู้แทนราษฎรตกลงนโยบายไม่ได้แม้จะมีข้อมูลอยู่ตรงหน้า
4. **ไม่มีวิกฤตที่เกิดจากความกลัวและข่าวลือ (Self-Fulfilling Panics):** วิกฤตธนาคารล้ม (Bank Run) หรือการแห่ขายค่าเงินในโลกจริงจำนวนมากไม่ได้รอให้ทุนสำรองหมดเกลี้ยงก่อน แต่เกิดขึ้นเมื่อความเชื่อถือต่อตัวเลขทางการพังทลายจนข่าวลือขับเคลื่อนให้ทุกคนชิงถอนเงินพร้อมกัน

### 1.2 สถาปัตยกรรมความจริง 3 ชั้น (Tri-Strata Epistemic Reality Model)

เพื่อหลีกเลี่ยงภาระ CPU แบบจำลองความเชื่อรายบุคคลทั้ง 2,550 NPC แต่ยังคงความลึกของความไม่สมมาตรของข้อมูลอย่างสมบูรณ์ `IDEA-02` แยกมุมมองต่อตัวชี้วัดหลักของแต่ละรัฐ (`inflationPct`, `debtToGdpPct`, `warCasualtiesIndex`, `militaryReadiness`, `corruptionIndex`, `unrestIndex`) ออกเป็น **1 ความจริงเชิงกายภาพ (`actual`)** และ **3 ชั้นการรับรู้ (`perceived`)**:

| ชั้นการรับรู้ (Epistemic Stratum) | ตัวแปรใน Schema v3 | ผู้ใช้งานหลักในเอนจิน (Consumers) | กลไกการบิดเบือนตามธรรมชาติ (Organic Distortion Mechanism) |
| :--- | :--- | :--- | :--- |
| **ชั้น 0: ความจริงเชิงกายภาพ** | `actual` (อ่านจาก `st.*` เดิม) | ระบบฟิสิกส์โลก: คลัง, เงินเฟ้อจริง, กำลังพลตายจริง, ขีดความสามารถรบจริง | ไม่มีการบิดเบือน — เป็น Single Source of Truth ของกฎอนุรักษ์ทรัพยากร |
| **ชั้น 1: เลนส์โต๊ะทำงานผู้นำ (Regime Bureaucratic Lens)** | `epistemic.regimePerceived` | `evaluateNPCUnifiedMind` (ผู้นำ/ครม.), War AI ฝั่งรุก, Central Bank AI, นโยบายการคลัง | เกิด **Upward Reporting Bias** เมื่อ `censorshipPressure` + `fearOfPurge` สูง ทำให้ผู้นำเห็นความพร้อมรบสูงกว่าจริง เห็นเงินเฟ้อและหนี้ต่ำกว่าจริง แต่จะ "ตาสว่างฉับพลัน" เมื่อเกิดวิกฤตทางกายภาพ (คลังหมด / เมืองแตก) |
| **ชั้น 2: เลนส์ฟองสบู่สังคม 4 กลุ่ม (Public Media Strata)** | `epistemic.strataPerceived` (`stateAligned`, `tycoonCommercial`, `independentCivic`, `undergroundDiaspora`) | `partyV260` (คะแนนเลือกตั้ง/ความนิยม), `publicUnrest`, แรงกดดันรัฐบาลผสม, Bank Run ภายในประเทศ | แต่ละกลุ่มรับข้อมูลผสมระหว่าง **Kitchen-Table Reality** (ราคาอาหาร/สงครามที่สัมผัสเอง) กับ **Broadcast Signal** ของสื่อในกลุ่มตน + **Rumor Cascades** ที่กำลังระบาด |
| **ชั้น 3: เลนส์ตลาดโลกและข่าวกรองต่างชาติ (External Intelligence Lens)** | `epistemic.externalPerceived` | `ThreatPerception` ของเพื่อนบ้าน/คู่แข่ง, `bondYieldPct` (Opacity Risk Premium), นักลงทุนต่างชาติ | อ่านจากตัวเลขที่รัฐเปิดเผย + ความน่าเชื่อถือทางสถิติ (`statisticalTransparency`) + เครือข่ายสายลับ (`spyNetworks`) ยิ่งรัฐปิดข้อมูล ตลาดพันธบัตรยิ่งบวกเบี้ยเสี่ยง และคู่แข่งยิ่งมีโอกาสประเมินภัยคุกคามคลาดเคลื่อน |

### 1.3 สมการ "แรงสัมผัสชีวิตจริง vs. สัญญาณสื่อ" (Kitchen-Table Reality vs. Broadcast Anchor)

สื่อและรัฐไม่สามารถสะกดจิตประชาชนให้เชื่อเรื่องที่ขัดกับท้องไส้ได้ตลอดกาล ทุกกลุ่มการรับรู้ $g$ จะคำนวณค่าที่รับรู้สำหรับตัวชี้วัด $m$ ด้วยสมการถ่วงน้ำหนักแบบออร์แกนิก:

$$P_{g,m}(t) = (1 - \lambda_{g,m}) \cdot \text{Actual}_m(t) + \lambda_{g,m} \cdot \left( \text{MediaSignal}_{g,m}(t) + \text{RumorOffset}_{g,m}(t) \right)$$

โดยที่น้ำหนักการเชื่อสื่อ $\lambda_{g,m} \in [0, 0.85]$ แปรผันตาม **ความจับต้องได้ของตัวชี้วัดนั้น (Tangibility)** และ **ระดับความเชื่อถือ (`epistemicTrust`)** ของกลุ่ม $g$:
- **ตัวชี้วัดที่สัมผัสได้ตรงในครัวเรือน (High Tangibility)** เช่น ราคาอาหาร/เงินเฟ้อ (`inflationPct`) หรือเมืองแนวหน้าที่โดนระเบิด มีเพดาน $\lambda_{\max} = 0.45$ สื่อเบี่ยงเบนได้เพียงชั่วคราวและจำกัด
- **ตัวชี้วัดที่มองไม่เห็นด้วยตาเปล่า (Low Tangibility)** เช่น หนี้สาธารณะซ่อนเร้น (`debtToGdpPct`), ความพร้อมรบของกองทัพ (`militaryReadiness`), การทุจริตในกระทรวง (`corruptionIndex`), หรือยอดทหารตายในแนวหน้าห่างไกล มีเพดาน $\lambda_{\max} = 0.85$ สื่อและรัฐจึงสามารถสร้างฟองสบู่ได้หนากว่ามาก แต่ก็สะสม **ช่องว่างความจริง (`realityGap`)** ที่รุนแรงกว่าเมื่อความลับแตก

## 2. โครงสร้างข้อมูลหลักและการบูรณาการกับ Unified Schema v3

เพื่อให้สอดคล้องกับ `DEV_03` (**One Concept = One Canonical Key**, Zero Object Duplication, ID-Only References) และ `DEV_08` (คุม RAM `< 1.2 MB` และ Save Gzipped `< 45 KB`) ข้อมูลทั้งหมดของระบบนิเวศข่าวสารถูกจัดเก็บภายใต้คีย์มาตรฐานเดียวบน `world` และ `state` ดังนี้:

```ts
// ส่วนขยายของ WorldStateV3 (src/schema_v3.d.ts)
export interface WorldEpistemicSystemV3 {
  schemaVersion: 3;
  mediaOutlets: Record<string, MediaOutletV3>;       // เพดานโลก ~240–360 สำนัก (เฉลี่ย 4–6 ต่อรัฐ)
  rumorCascades: Record<string, RumorCascadeV3>;     // Active Ring Cap: สูงสุด 48 ข่าวลือพร้อมกันทั่วโลก
  classifiedSecrets: Record<string, SecretRecordV3>; // Active Ring Cap: สูงสุด 120 ความลับที่ยังไม่รั่ว
  leakHistory: LeakArchiveEntryV3[];                 // Ring Buffer: เก็บสูงสุด 60 เหตุการณ์ล่าสุด
  nextEpistemicSeq: number;
}

export type MediaOwnershipType =
  | 'STATE_MINISTRY'      // สื่อรัฐ / กระทรวงประชาสัมพันธ์
  | 'TYCOON_CONGLOMERATE' // เครือทุนเจ้าสัว / บริษัทใน world.companies
  | 'PARTY_ORGAN'         // สื่อกระบอกเสียงพรรคการเมือง
  | 'INDEPENDENT_COOP'    // สหกรณ์สื่ออิสระ / องค์กรข่าวสืบสวน
  | 'ALGO_PLATFORM'       // แพลตฟอร์มโซเชียลและอัลกอริทึม (หารายได้จาก Engagement/Outrage)
  | 'DIASPORA_EXILE';     // สื่อพลัดถิ่น / ถ่ายทอดข้ามแดน

export interface MediaOutletV3 {
  id: string;                     // เช่น 'MED_00142' (Country-ID Agnostic)
  stateId: string;                // รัฐฐานที่ตั้งหรือรัฐเป้าหมายหลัก
  targetStateId: string | null;   // กรณี DIASPORA_EXILE ที่ตั้งอยู่รัฐอื่นแต่ยิงสัญญาณกลับประเทศต้นทาง
  name: string;
  ownershipType: MediaOwnershipType;
  ownerCompanyId: string | null;  // ID-only ref -> world.companies
  ownerHouseId: string | null;    // ID-only ref -> world.kinV250.houses
  ownerPartyId: string | null;    // ID-only ref -> world.partyV260.parties
  editorNpcId: string | null;     // ID-only ref -> world.npcs (ปลุกสายอาชีพ MEDIA ใน lifePathV270)
  reachShare: number;             // 0..1 (สัดส่วนการเข้าถึงในรัฐ, ผลรวมในรัฐ normalize = 1.0)
  credibility: number;            // 0..100 (ความน่าเชื่อถือสะสม)
  editorialBias: number;          // -100 (ต้านรัฐบาลสุดขั้ว) ถึง +100 (เชียร์รัฐบาลสุดขั้ว)
  sensationalism: number;         // 0..100 (ระดับการปั่นอารมณ์/คลิกเบตเพื่อรายได้โฆษณา)
  investigativePower: number;     // 0..100 (ความสามารถเจาะความลับและตรวจสอบข่าวลือ)
  financialHealth: number;        // 0..100 (งบดุล: หาก < 15 เสี่ยงถูกเจ้าสัว/รัฐซื้อกิจการหรือปิดตัว)
  cartelGroupId: string | null;   // รหัสเครือข่ายผูกขาดสื่อ (ถ้าเป็นเจ้าของร่วม/พันธมิตร)
  suppressedUntilTick: number;    // > world.tick หากถูกสั่งปิดหรือบล็อกสัญญาณ
}

export interface StateEpistemicProfileV3 {
  mediaOutletIds: string[];       // ID-only refs (Sync ผ่าน WorldIndexManager)
  censorshipIndex: number;        // 0..100 (คำนวณจากกฎหมายสื่อ, ระดับอำนาจนิยม, และคำสั่งปิดสื่อจริง)
  statisticalTransparency: number;// 0..100 (ความโปร่งใสของสถิติรัฐ/ธนาคารกลาง)
  externalConnectivity: number;   // 0..100 (สายเคเบิลใต้น้ำ, ดาวเทียม, อินเทอร์เน็ตระหว่างประเทศ)
  epistemicTrust: {
    official: number;             // 0..100 (ความเชื่อถือต่อประกาศรัฐและสื่อทางการ)
    independent: number;          // 0..100 (ความเชื่อถือต่อสื่ออิสระและนักวิชาการ)
    socialRumor: number;          // 0..100 (ความโน้มเอียงในการเชื่อข่าวลือและปากต่อปาก)
  };
  cognitiveFragmentation: number; // 0..100 (ส่วนเบี่ยงเบนมาตรฐานความเชื่อระหว่าง 4 กลุ่มประชากร)
  latentCynicism: number;         // 0..100 (ความไม่พอใจที่ซ่อนอยู่ใต้ภาวะแสร้งเชื่อ — Preference Falsification)
  whistleblowerRisk: number;      // 0..100 (ความเสี่ยงเอกสารลับรั่วไหลจากข้าราชการ/พนักงานที่หมดศรัทธา)
  realityGapIndex: number;        // 0..100 (ระยะห่างเฉลี่ยระหว่าง Actual กับ Broadcast Signal)
  bureaucraticDistortion: number; // 0..100 (ระดับการแต่งตัวเลขขึ้นโต๊ะผู้นำ — Dictator's Trap)
  perceivedMetrics: {
    regime: PerceivedMetricVectorV3;    // สิ่งที่ผู้นำและ ครม. เชื่อ
    publicMean: PerceivedMetricVectorV3;// ค่าเฉลี่ยถ่วงน้ำหนักที่ประชาชนเชื่อ
    streetRumor: PerceivedMetricVectorV3;// ภาพที่ข่าวลือและสื่อใต้ดินกำลังปั่น
    external: PerceivedMetricVectorV3;  // ภาพที่ตลาดโลกและหน่วยข่าวกรองต่างชาติเห็น
  };
  strataShares: {
    stateAligned: number;         // ผลรวมทั้ง 4 กลุ่ม = 1.0
    tycoonCommercial: number;
    independentCivic: number;
    undergroundDiaspora: number;
  };
}

export interface PerceivedMetricVectorV3 {
  inflationPct: number;
  debtToGdpPct: number;
  militaryReadiness: number;
  warCasualtiesSeverity: number;  // 0..100
  corruptionSeverity: number;     // 0..100
  bankingLiquidityHealth: number; // 0..100
}

export type SecretCategory =
  | 'HIDDEN_DEBT_RESERVE_GAP'     // ซุกหนี้ / ทุนสำรองจริงต่ำกว่าที่ประกาศ
  | 'COVERED_UP_WAR_CASUALTIES'   // ปกปิดยอดทหารเสียชีวิต / ความพ่ายแพ้
  | 'ELITE_CORRUPTION_DEAL'       // ทุจริตจัดซื้อจัดจ้าง / เอื้อตระกูลเจ้าสัว
  | 'COVERT_INTEL_OPERATION'      // ปฏิบัติการลับ / False Flag / แทรกแซงต่างชาติ
  | 'BANKING_INSOLVENCY_AUDIT';   // รายงานลับว่าธนาคารใหญ่ขาดสภาพคล่อง

export interface SecretRecordV3 {
  id: string;
  stateId: string;
  category: SecretCategory;
  severity: number;               // 10..100
  createdTick: number;
  involvedNpcIds: string[];       // ID-only refs
  custodianNpcIds: string[];      // NPC ระดับกลางที่รู้ความลับ (แคนดิเดต Whistleblower)
  realMetricDelta: number;        // ขนาดความจริงที่ถูกปกปิด
  isLeaked: boolean;
  leakedAtTick: number | null;
}

export interface RumorCascadeV3 {
  id: string;
  stateId: string;
  topic: 'BANK_RUN' | 'WAR_DEFEAT' | 'ELITE_SCANDAL' | 'SHORTAGE_PANIC' | 'COUP_WHISPER' | 'ELECTION_RIGGING';
  originType: 'WHISTLEBLOWER_LEAK' | 'INVESTIGATIVE_PRESS' | 'DIASPORA_BROADCAST' | 'RIVAL_INTEL_DISINFO' | 'ORGANIC_PANIC' | 'GOD_SANDBOX';
  sourceSecretId: string | null;  // หากมีฐานจากความจริงที่รั่วออกมา
  sourceOutletId: string | null;
  truthRatio: number;             // 0.0 (ข่าวลือเทียมล้วน) ถึง 1.0 (ข้อเท็จจริงล้วน)
  virality: number;               // 0..100 (อัตราเร่งการแพร่กระจายปัจจุบัน)
  penetrationPct: number;         // 0..100 (สัดส่วนประชากรที่รับรู้ข่าวลือนี้)
  credibilityBoost: number;       // ยิ่ง truthRatio สูงหรือตรงกับชีวิตจริง ยิ่งดับยาก
  startedTick: number;
  peakTick: number | null;
  debunkedProgress: number;       // 0..100 (ความพยายามแก้ข่าวจากสื่อที่ยังมีเครดิต)
}
```

### 2.1 การปลุกชีวิตสายอาชีพ `MEDIA` และ `npc.memories` ที่เคยเป็น Dead Code (`OV_05`)

ตามที่ `OV_05` ตรวจพบ สายอาชีพ `MEDIA` ใน `lifePathV270` เคยถูกยัดเป็น `JUNIOR_OFFICER` แบบไม่มีจุดหมาย และ `npc.memories` / `rel.loyalty` มี 0 จุดอ่าน `IDEA-02` เชื่อมข้อมูลทั้งสองส่วนนี้ให้ทำงานจริงโดยไม่เพิ่มเอนทิตีซ้ำซ้อน:
- NPC ที่เลือกเส้นทาง `MEDIA` จะเข้าสู่ตำแหน่ง `editorNpcId` ของ `MediaOutletV3` โดยใช้ค่าความทะเยอทะยาน (`ambition`), อุดมการณ์ (`ideology`), และความสัมพันธ์กับตระกูล/พรรค (`powerNetworks`) กำหนด `investigativePower` และ `editorialBias` ของสำนักข่าว
- เมื่อ NPC ระดับกลางในกระทรวง กองทัพ หรือบริษัทใหญ่ (`custodianNpcIds`) มีค่า `loyalty < 35` หรือมี `npc.memories` ด้านลบต่อผู้นำ/ตระกูลผู้มีอำนาจ (เช่น ญาติถูกปลด ถูกลอบสังหาร หรือตระกูลมี `bloodFeud`) โอกาสในการกลายเป็น **Whistleblower** จะพุ่งขึ้นตามธรรมชาติ

## 3. กลไกเชิงเหตุและผลแบบออร์แกนิกและห่วงโซ่โดมิโน 3 ชั้น (Emergent Causal Mechanics & 3-Layer Domino Chains)

### 3.1 ชั้นที่ 1 (Layer 1): การครอบงำสื่อ การเซ็นเซอร์ และกับดักสมมาตรของทุกระบอบ

#### ก. ตลาดการควบรวมสื่อแบบออร์แกนิก (Organic Media Capture & Cartels)
- เมื่อ `MediaOutletV3.financialHealth < 25` (เช่น เศรษฐกิจหดตัว รายได้โฆษณาลดลง หรือถูกตัดงบสนับสนุน) เจ้าสัวที่มีบริษัทขนาดใหญ่ (`world.companies`), ตระกูลการเมือง (`kinV250.houses`), พรรคการเมือง (`partyV260`), หรือกระทรวงของรัฐ สามารถใช้เงินทุนจริงเข้าซื้อกิจการสื่อนั้น (หักเงินจาก `comp.capitalB` หรือ `st.treasuryB` จริง — Zero Magic Money)
- การรวมสื่อหลายสำนักภายใต้เจ้าของเดียวกันก่อให้เกิด **Media Cartel (`cartelGroupId`)** ซึ่งเพิ่มพลังในการกำหนดกรอบข่าว (`editorialBias` ไปทิศทางเดียวกัน) และทำ **Narrative Laundering** (สื่อในเครืออ้างอิงข่าวกันเองเพื่อดัน `credibility` ระยะสั้น) แต่มีต้นทุนแฝง: หากสำนักใดสำนักหนึ่งใน Cartel ถูกจับได้ว่าบิดเบือนข้อเท็จจริง ความเสียหายต่อ `credibility` จะลุกลามไปยังทุกสำนักใน `cartelGroupId` เดียวกัน (`cartelContagion = 0.55`)

#### ข. สมการต้นทุนของการเซ็นเซอร์และกับดักเผด็จการ (Censorship & The Dictator's Trap)
ในรัฐใดก็ตาม (ไม่ว่าจะเป็น Autocracy, Hybrid, หรือ Democracy ที่ประกาศภาวะฉุกเฉิน) หากมีการยกระดับ `censorshipIndex` หรือสั่งปิดสื่ออิสระ (`suppressedUntilTick`):
1. **ผลลัพธ์ระยะสั้น (Short-Term Suppression):** ลดการแสดงออกของการประท้วงบนถนน (`visibleUnrestMultiplier = 1 - 0.55 * (censorshipIndex / 100)`) และชะลอการแพร่ของข่าวฉาวในสื่อกระแสหลัก
2. **ต้นทุนซ่อนเร้นที่ 1 — Bureaucratic Sycophancy (การแต่งตัวเลขขึ้นโต๊ะผู้นำ):**
   $$\text{bureaucraticDistortion} = \text{clamp}\left(0, 85, \; 0.52 \cdot \text{censorshipIndex} + 0.35 \cdot \text{purgeFear} - 0.30 \cdot \text{independentMediaShare} \cdot 100\right)$$
   ค่านี้จะบิดเบือน `perceivedMetrics.regime` ให้ดูดีเกินจริง:
   - ผู้นำเห็น `regime.militaryReadiness = actual + distortion * 0.32`
   - ผู้นำเห็น `regime.inflationPct = actual * (1 - distortion * 0.0055)`
   - ผู้นำเห็น `regime.corruptionSeverity = actual * (1 - distortion * 0.007)`
   ผลที่เกิดขึ้นเองตามธรรมชาติ: AI ผู้นำอาจ **สั่งเปิดสงครามทั้งที่กองทัพไม่พร้อม**, **ละเลยการขึ้นดอกเบี้ยจนเงินเฟ้อทะลุเพดาน**, หรือ **ชะล่าใจไม่แก้ปัญหาเศรษฐกิจเพราะเชื่อรายงานเท็จของลูกน้องตัวเอง**
3. **ต้นทุนซ่อนเร้นที่ 2 — Official Trust Erosion & Latent Cynicism:** ทุกเดือนที่ `realityGapIndex > 18` ความเชื่อถือสื่อรัฐ `epistemicTrust.official` จะลดลงแบบไม่เป็นเส้นตรง ขณะที่ `latentCynicism` (ภาวะแสร้งเชื่อ) จะสะสมเพิ่มขึ้นเงียบๆ และผลักผู้ชมไหลเข้าสู่กลุ่ม `undergroundDiaspora` และ `socialRumor`
4. **ต้นทุนซ่อนเร้นที่ 3 — Statistical Opacity Penalty ในตลาดโลก:** เมื่อ `statisticalTransparency < 60` ตลาดพันธบัตรโลกจะบวกเบี้ยเสี่ยงความไม่โปร่งใสเข้า `sovereignDebt.bondYieldPct` โดยอัตโนมัติ (`+0.04%` ต่อทุก 1 จุดที่ต่ำกว่า 60)

#### ค. กับดักสมมาตรของระบอบสื่อเสรี (Algorithmic Polarization & Outrage Trap — Strict Neutrality)
เพื่อไม่ให้ประชาธิปไตยสื่อเสรีไร้จุดอ่อน เมื่อ `censorshipIndex < 25` และสัดส่วนสื่อเชิงพาณิชย์/แพลตฟอร์มอัลกอริทึม (`TYCOON_CONGLOMERATE` + `ALGO_PLATFORM`) มี `sensationalism` สูงจากการแข่งขันชิงรายได้โฆษณา:
1. **การขยายเสียงสุดโต่ง (Outrage Amplification):** แพลตฟอร์มอัลกอริทึมจะปรับ `sensationalism` ขึ้นอัตโนมัติเมื่อเศรษฐกิจฝืดเคืองเพื่อรักษารายได้โฆษณา ซึ่งไปเร่ง `cognitiveFragmentation` ให้พุ่งสูงขึ้น
2. **ผลกระทบต่อการเมืองสภา:** เมื่อ `cognitiveFragmentation > 55` ช่องว่างความเชื่อระหว่างฐานเสียงพรรคใน `partyV260` จะถ่างกว้างขึ้น ส่งผลให้ (ก) การจับขั้วรัฐบาลผสมข้ามอุดมการณ์ล่มง่ายขึ้น (`coalitionStability` ลดลงตาม `fragmentation`), (ข) การผ่านกฎหมายปฏิรูปใน `legislationV230` ติดหล่ม (`deadlockRisk`), และ (ค) ข่าวลือที่ตรงจริตกลุ่ม (Confirmation Bias) แพร่กระจายได้เร็วกว่าการตรวจสอบข้อเท็จจริงถึง 2.2 เท่า

### 3.2 ชั้นที่ 2 (Layer 2): การเจาะฟองสบู่ หน้าผาความเชื่อถือ และคลื่นข่าวลือไวรัล

ความลับใน `world.epistemic.classifiedSecrets` ไม่ได้ถูกเปิดโปงด้วยตัวจับเวลาสุ่ม แต่ถูกเจาะผ่าน **4 ช่องทางออร์แกนิก**:

1. **Whistleblower จากภายใน (`whistleblowerRisk`):** คำนวณจากจำนวนความลับ × ความไม่ภักดีเฉลี่ยของ `custodianNpcIds` × `latentCynicism` หาก NPC ผู้ถือความลับมี `loyalty < 30` หรือถูกข่มเหงในระบบศาล/ตระกูล จะแอบส่งเอกสารให้สื่อที่มี `investigativePower` สูงสุด (หรือส่งให้ `DIASPORA_EXILE` หากสื่อในประเทศถูกปิดหมด)
2. **สื่อสืบสวนอิสระ (`INDEPENDENT_COOP`):** ตรวจสอบความผิดปกติระหว่างงบการเงินบริษัท สินค้าคงคลัง และตัวเลขประกาศรัฐ เมื่อ `investigativePower * (1 - censorshipIndex / 130)` ชนะระดับการปกปิดของความลับ
3. **สื่อพลัดถิ่นและการถ่ายทอดข้ามแดน (`DIASPORA_EXILE`):** เชื่อมตรงกับระบบผู้แปรพักตร์ (`defectionV240`) และผู้นำพลัดถิ่น (`politicalExile`) ใน `OV_05` — นักการเมืองหรือนักข่าวที่ลี้ภัยไปอยู่รัฐอื่นจะตั้งสื่อพลัดถิ่นยิงสัญญาณกลับประเทศต้นทาง โดยมีประสิทธิภาพแปรผันตรงกับ `externalConnectivity` ของประเทศเป้าหมาย
4. **การปล่อยข่าวกรองจากรัฐคู่แข่ง (`RIVAL_INTEL_DISINFO`):** รัฐที่มี `spyNetworks` อยู่ในประเทศคู่ขัดแย้งสามารถปล่อยทั้ง "เอกสารลับจริงที่ขโมยมา" (`truthRatio = 0.9`) หรือ "ข่าวลือปั่นป่วน" (`truthRatio = 0.15`) เพื่อสั่นคลอนเสถียรภาพศัตรูโดยไม่ต้องรบด้วยอาวุธ

#### กลไกหน้าผาความเชื่อถือ (The Credibility Cliff — Non-Linear Phase Transition)
เมื่อข่าวรั่ว (`epistemic.leak_published`) เจาะฟองสบู่ในรัฐที่มี `realityGapIndex >= 35` และ `latentCynicism >= 45`:
- แทนที่ `epistemicTrust.official` จะลดลงทีละ 2–3 จุด จะเกิด **Credibility Cliff**:
  $$\Delta \text{Trust}_{\text{official}} = -\text{clamp}\left(8, 42, \; \text{severity} \cdot 0.35 \cdot \left(1 + \frac{\text{latentCynicism}}{60}\right)\right)$$
- พลังงานของภาวะแสร้งเชื่อ (`latentCynicism`) จะถูกแปลงเป็นความโกรธที่แสดงออกจริง (`publicUnrest += latentCynicism * 0.45`) และจุดชนวน `RumorCascadeV3` ที่มี `virality` พุ่งสูงทันที โดยความเร็วการแพร่กระจายของข่าวลือใช้โมเดล **Epistemic SIR (Susceptible–Infected–Debunked)**:
  - **อัตราการแพร่ ($\beta$):** เพิ่มตาม `sensationalism` ของแพลตฟอร์ม, `externalConnectivity`, ความต่ำของ `epistemicTrust.official`, และความสอดคล้องกับชีวิตจริง (`truthRatio` หรือ `realityGapIndex`)
  - **อัตราการสยบข่าวลือ ($\gamma$):** เพิ่มตามความน่าเชื่อถือของสื่ออิสระ/ธนาคารกลาง (`epistemicTrust.independent` / `official`) ที่ออกมาตรวจสอบข้อเท็จจริง — ดังนั้นรัฐที่ทำลายความน่าเชื่อถือของตัวเองและปิดสื่ออิสระไปหมดแล้ว **จะไม่มีใครเหลือพอจะดับข่าวลือปลอมในยามวิกฤตได้!**

### 3.3 ชั้นที่ 3 (Layer 3): ผลสะเทือนมหภาค การเงิน การเมือง และภูมิรัฐศาสตร์ (Macro & Geopolitical Fallout)

เมื่อคลื่นข่าวลือ (`RumorCascadeV3`) มี `penetrationPct >= 35` หรือเมื่อ `perceivedMetrics` เบี่ยงเบนจากความจริงเกินเกณฑ์ ผลกระทบจะไหลเข้าสู่ระบบหลักของ World 2026 ผ่าน `WorldEventBus`:

| เหตุการณ์ตั้งต้น (Layer 2 Trigger) | การบิดเบือนการรับรู้ (Epistemic Mechanism) | ผลสะเทือนชั้นที่ 3 (Layer 3 Emergent Fallout) |
| :--- | :--- | :--- |
| **1. ข่าวลือธนาคารขาดสภาพคล่อง (`BANK_RUN`)** | `perceived.publicMean.bankingLiquidityHealth` ดิ่งลงต่ำกว่า `40` แม้ความจริงอาจยังอยู่ที่ `65` | **Self-Fulfilling Bank Run & Capital Flight:** ประชาชนและบริษัทใน `world.companies` แห่ถอนทุน/โยกเงินออกนอกประเทศ → หัก `cb.fxReservesB`, กด `cb.currencyStability`, และดัน `sovereignDebt.bondYieldPct` พุ่งจริงจนอาจล้มละลายจริงหากธนาคารกลางไม่แทรกแซงทัน |
| **2. ข่าวรั่วทุจริตหรือปกปิดยอดตายก่อนเลือกตั้ง (`ELITE_SCANDAL` / `WAR_DEFEAT`)** | `Credibility Cliff` ทำลายภาพลวงตาที่สื่อรัฐ/Cartel สร้างไว้ ภายใน 15–45 วันก่อนวันเลือกตั้ง | **Unexpected Election Upset & Coalition Fracture:** โพลที่เคยดูเหมือนพรรครัฐบาลชนะขาดพลิกคว่ำกลางอากาศ พรรคร่วมรัฐบาลใน `partyV260` แห่ถอนตัวหนีความเสียหาย (`coalitionStability` ร่วงหนัก) และเร่ง `runNoConfidenceV260` หรือความพ่ายแพ้ในการเลือกตั้ง |
| **3. ผู้นำติดกับดักเผด็จการ (`bureaucraticDistortion > 55`)** | `perceived.regime.militaryReadiness` สูงกว่าจริง `+20%` ขณะที่ `external.militaryReadiness` ของศัตรูถูกประเมินต่ำกว่าจริง | **Diplomatic & Military Miscalculation:** ผู้นำเปิดสงครามหรือปฏิเสธการเจรจาสันติภาพเพราะเชื่อว่าจะชนะง่ายใน 30 วัน → กองทัพจริงพังในแนวหน้า → เกิด **Reality Shock** ย้อนกลับมาทำลาย `militaryLoyalty` และจุดชนวนรัฐประหารหรือการล่มสลายของระบอบ |
| **4. ความแตกแยกทางความคิดเรื้อรัง (`cognitiveFragmentation > 68`)** | สังคมแบ่งขั้วเชื่อข้อมูลคนละชุดในรัฐที่มีหลายภูมิภาค | **Institutional Gridlock & Organic Separatism Fuel:** สภานิติบัญญัติผ่านกฎหมายไม่ได้, ความขุ่นเคืองระดับเมือง (`city.resentment`) ในภูมิภาคที่เสพสื่อคนละขั้วกับเมืองหลวงสะสมขึ้นเองตามธรรมชาติ → ป้อนเชื้อเพลิงให้ขบวนการเรียกร้องเขตปกครองตนเองใน `OV_04` โดยไม่ต้องพึ่งการเสกตัวเลข |
| **5. การตัดอินเทอร์เน็ต/สายเคเบิลเพื่อหยุดข่าวรั่ว (`externalConnectivity < 30`)** | หยุดสัญญาณจาก `DIASPORA_EXILE` และข่าวกรองต่างชาติได้ชั่วคราว | **Digital Economy Implosion:** บริษัทสายเทค/การเงิน/โลจิสติกส์ใน `world.companies` ขาดการเชื่อมต่อโลก → `supplyChainHealthPct` และ `city.commerce` ทรุดตัวหนัก, ทุนต่างชาติหนีออก, และ `whistleblowerRisk` จากกลุ่มชนชั้นกลาง/เทคโนแครตพุ่งสูงขึ้นแทน |

## 4. การบูรณาการกับ `WorldEventBus`, งบประมาณประสิทธิภาพ, กฎความเป็นกลาง และหน้าต่างผู้สังเกตการณ์

### 4.1 ตำแหน่งใน 9-Phase Deterministic Tick Pipeline (`DEV-06`)

ระบบนิเวศข้อมูลข่าวสารเสียบเข้ากับ `stepDay(world, rng)` โดย **ไม่เพิ่ม Monkey-Patch แม้แต่ชั้นเดียว** และใช้ `WorldEventBus` ที่มีอยู่แล้วตามลำดับเฟส:

| เฟส (`DEV-06`) | งานของระบบ Epistemic (`src/epistemic_engine.js`) | ความถี่ (Cadence) | สัญญาณที่รับเข้า (Subscribed Topics) | สัญญาณที่ส่งออก (Emitted Topics) |
| :---: | :--- | :--- | :--- | :--- |
| **P0** | รับคำสั่ง God-Sandbox ด้านสื่อ/ข่าวรั่ว/สายเคเบิลผ่าน `sandbox.epistemic_edited` | เมื่อมี Edit | `sandbox.epistemic_edited` | `epistemic.connectivity_changed`, `epistemic.leak_published` |
| **P3** | บวก Opacity Risk Premium เข้า `bondYieldPct` และประเมินผลกระทบของ `BANK_RUN` rumor ต่อ `fxReservesB` / Capital Flight | ทุก 15 วัน (Staggered) | `finance.debt_default`, `finance.sanction_imposed` | `epistemic.bank_run_pressure` (`P3_CONTAGION`) |
| **P5** | อัปเดต `classifiedSecrets` จากคดี/สงคราม/หนี้, ประเมิน `whistleblowerRisk` จาก `custodianNpcIds` ที่ `loyalty` ต่ำ, และสร้างสื่อ `DIASPORA_EXILE` เมื่อมีผู้แปรพักตร์/ลี้ภัย | ทุก 15 วัน (Staggered) | `npc.exited_office`, `war.battle_resolved`, `war.city_captured` | `epistemic.secret_created`, `epistemic.leak_published` (`P2_DOMAIN_STATE`) |
| **P6** | รันวงจร Media Cartel M&A, อัปเดต `perceivedMetrics` ทั้ง 4 เวกเตอร์, อัปเดต `RumorCascadeV3` (SIR Model), คำนวณ `Credibility Cliff` และป้อนผลเข้า `partyV260` / `publicUnrest` | รายสัปดาห์ (7 วัน — Staggered 9 รัฐ/วัน) | `epistemic.leak_published`, `society.refugee_influx`, `politics.regime_changed` | `epistemic.credibility_cliff`, `epistemic.rumor_viral`, `epistemic.fragmentation_shift` (`P3_CONTAGION` / `P4_AI_REACTION`) |
| **P7** | ป้อน `perceivedMetrics.regime` และ `perceivedMetrics.external` เข้าการประเมิน `ThreatPerception` และ War AI | เมื่อคำนวณ AI | `war.declared`, `war.ended` | `epistemic.intel_miscalculation` (`P5_CHRONICLE_TELEMETRY`) |
| **P8** | ล้าง Dangling IDs ของสื่อ/ความลับเมื่อรัฐล่มสลายหรือ NPC ตาย (`retireOrTransferStateGraph` / `retireOrTransferNpcReferences`) และตัด Ring Buffer | ทุก 30 วัน / เมื่อมี Extinction | `territory.state_extinct`, `npc.exited_office` | — (Final Integrity Barrier) |

#### สัญญาณ Payload มาตรฐานใหม่ใน `WorldEventBus`
- **`epistemic.leak_published`**: `{ secretId, stateId, category, severity, whistleblowerNpcId: string | null, publisherOutletId: string | null, originType, truthRatio }`
- **`epistemic.credibility_cliff`**: `{ stateId, prevOfficialTrust, newOfficialTrust, realityGapIndex, releasedUnrestDelta, triggerSecretId }`
- **`epistemic.rumor_viral`**: `{ rumorId, stateId, topic, truthRatio, penetrationPct, virality }`
- **`epistemic.connectivity_changed`**: `{ stateId, prevConnectivity, newConnectivity, cause: 'WAR_DAMAGE' | 'STATE_SHUTDOWN' | 'SANCTION' | 'GOD_SANDBOX' }`

#### กฎกันการแกว่งตัว (Organic Anti-Oscillation ตาม `DEV-06` ส่วนที่ 3.3)
- **Hysteresis ของ Credibility Cliff:** เกิดซ้ำในรัฐเดิมไม่ได้ภายใน `Cooldown = 90 ticks` และต้องสะสม `latentCynicism >= 45` ใหม่
- **Asymmetric Trust Recovery:** ความเชื่อถือที่พังลง `-30` จุดในวันเดียว จะฟื้นตัวได้ช้ามาก (`+0.4` ถึง `+1.2` จุด/เดือน) เฉพาะเมื่อ `realityGapIndex < 10` ต่อเนื่อง และสื่ออิสระยืนยันความโปร่งใสจริง (Zero Magic Reset)
- **Circuit Breaker:** ทุกข่าวลือมี `maxDuration = 120 ticks` และลดทอน `virality` ตามธรรมชาติเมื่อประชากรส่วนใหญ่รับรู้หรือเบื่อข่าวแล้ว (Attention Fatigue) ป้องกัน Loop ไม่รู้จบ

### 4.2 งบประมาณประสิทธิภาพและหน่วยความจำ (Compliance with `DEV-08`)

`IDEA-02` ออกแบบให้กินทรัพยากรต่ำกว่าเพดาน `DEV-08` อย่างมากเพื่อไม่กระทบเป้าหมาย `< 5.0 ms/tick`:

| ตัวชี้วัด (Resource Metric) | งบประมาณที่จัดสรรให้ IDEA-02 | กลไกทางวิศวกรรมที่รับประกันตัวเลข |
| :--- | :---: | :--- |
| **CPU Time เฉลี่ยต่อ Tick** | **`<= 0.35 ms/tick`** | ประมวลผลแบบ **Staggered Round-Robin** (9 รัฐ/วัน สำหรับลูปสื่อและข่าวลือ + O(1) Lookup ผ่าน `world._idx.mediaByStateId`), ไม่วนลูป `Object.values(world.npcs)` ทั้งโลก แต่ตรวจเฉพาะ `custodianNpcIds` ที่ผูกกับ `classifiedSecrets` (สูงสุด 120 ความลับ × 3 คน = 360 การตรวจ/15 วัน) |
| **Max Single-Tick Spike** | **`<= 1.2 ms`** | ไม่มีการคำนวณ Full-World ในวันสิ้นปี ทุกอย่างกระจายตาม `(stateIndex + tick) % 7` พร้อม Deterministic Fisher-Yates Shuffle รายสัปดาห์ |
| **Live RAM Footprint** | **`<= 1.2 MB`** | ใช้ตัวเลข Primitive Scalars และ ID Strings เท่านั้น ไม่เก็บข้อความข่าวซ้ำซ้อนบน `MediaOutletV3` |
| **Save Payload (Gzipped)** | **`<= 45 KB`** | Hard Cap: `mediaOutlets <= 360`, `rumorCascades <= 48`, `classifiedSecrets <= 120`, `leakHistory <= 60` (Ring Buffer) และไม่มี Derived Cache บน `world` |

### 4.3 เกราะป้องกันความเป็นกลาง 100% (Strict Neutrality & CI Guardrails ตาม `DEV-04`)

1. **Zero Country-ID Hardcoding (Axiom N-0 & N-2):** ห้ามระบุชื่อประเทศใดๆ ในสูตร `censorshipIndex`, `statisticalTransparency`, `whistleblowerRisk`, หรือ `cartelContagion` ค่าตั้งต้นปี 2026 ของแต่ละรัฐคำนวณแบบ Declarative จาก `DATA_2026_STATES` (อิง `regimeCategory`, `techLevel`, `infrastructure`, `pressFreedomBaseline`)
2. **Permutation Invariance (Axiom N-3):** ลูปประเมิน `classifiedSecrets`, `rumorCascades`, และ M&A สื่อต้องใช้ `deterministicShuffle(ids, world.seed, world.tick, 'epistemic')` เสมอ เพื่อไม่ให้รัฐในกลุ่ม Q1 (`TH..`) ได้ข่าวรั่วหรือสื่อผูกขาดมากกว่า Q4 (`..NZ`)
3. **Regime Symmetry Verification (Automated CI Probe):** ชุดทดสอบ CI ต้องรันเปรียบเทียบ 3 กลุ่มระบอบ (`Democracy`, `Hybrid/Constitutional_Monarchy`, `Authoritarian/One_Party`) เป็นเวลา 5 ปีจำลอง (3 Seeds) และยืนยันว่า:
   - รัฐ `Authoritarian` มีค่าเฉลี่ย `bureaucraticDistortion` และ `latentCynicism` สูงกว่าอย่างมีนัยสำคัญ แต่มี `cognitiveFragmentation` ต่ำกว่าในยามปกติ
   - รัฐ `Democracy` มีค่าเฉลี่ย `statisticalTransparency` สูงกว่าและ `bureaucraticDistortion` ต่ำกว่า แต่มี `cognitiveFragmentation` และ `ALGO_PLATFORM` outrage cascades เกิดขึ้นจริงเมื่อเศรษฐกิจตกต่ำ
   - **0 รัฐที่มีความได้เปรียบจาก Country ID** เมื่อทดสอบสลับลำดับอาเรย์ (A/B Reversed-Order Test ผ่าน 100%)

### 4.4 หน้าต่างผู้สังเกตการณ์ภาษาไทย (Pure Read-Only Observer UI Lenses)

ทุกหน้าจออ่านข้อมูลผ่าน Pure Selector ใหม่ **`src/selectors/epistemic_selectors.js`** ที่บังคับ Read-Only 100% (Zero State Mutation, Zero RNG, Memoized ผ่าน `WeakMap` ตาม `DEV-05`) โดยออกแบบ 3 มุมมองหลักในภาษาไทย:

1. **เลนส์เทียบความจริง 3 หน้าต่าง ("ความจริงจริง vs. สื่อทางการ/กระแสหลัก vs. ข่าวลือข้างถนน"):**
   - แสดงตารางเปรียบเทียบแบบเคียงข้างกันในหน้ารัฐ (`State Dossier -> แท็บระบบนิเวศข้อมูล`) สำหรับตัวชี้วัดหลักทั้ง 6 ตัว (เงินเฟ้อ, หนี้สาธารณะ, ความพร้อมรบ, ความสูญเสียสงคราม, การทุจริต, สภาพคล่องธนาคาร)
   - แสดงแถบสี **"ช่องว่างความจริง (Reality Gap)"** พร้อมคำอธิบายภาษาไทยที่เป็นธรรมชาติ เช่น *"ผู้นำรัฐกำลังเชื่อรายงานว่าความพร้อมรบอยู่ที่ 88% แต่ความจริงในค่ายอยู่ที่ 59% (ความเสี่ยงกับดักเผด็จการสูง)"* หรือ *"สื่อทางการประกาศว่าเงินเฟ้อ 4.2% ขณะที่ข่าวลือข้างถนนกำลังปั่นว่าแตะ 22% (ความจริง: 14.8%)"*
2. **แผนที่ความร้อนระบบนิเวศข่าวสาร (Epistemic Map Overlays):**
   - เพิ่มโหมดสีแผนที่ 3 โหมดในแถบ Map Overlay: **(ก) ดัชนีช่องว่างความจริง**, **(ข) ความแตกแยกทางความคิด (Cognitive Fragmentation)**, และ **(ค) คลื่นข่าวลือที่กำลังระบาด** (แสดงจุดกระเพื่อมบนรัฐที่มี `RumorCascadeV3` กำลังไวรัล)
3. **แผนผังเครือข่ายสื่อและต้นตอข่าวรั่ว (Media Ownership Graph & Leak Genealogy):**
   - แสดงโครงสร้างการถือครองสื่อในรัฐ (ใครเป็นเจ้าของสื่อไหน: รัฐ / เจ้าสัวตระกูลใด / พรรคใด / สหกรณ์อิสระ / สื่อพลัดถิ่นจากประเทศไหน) พร้อมลิงก์คลิกดูโปรไฟล์ บก. (`editorNpcId`) และเส้นทางย้อนรอยของข่าวรั่วแต่ละชิ้นในพงศาวดาร (`Chronicle`) ว่าเริ่มจากใคร ผ่านสื่อใด และล้มโดมิโนเศรษฐกิจ-การเมืองกี่ชั้น

## 5. ตะขอการทดลองในโหมด God-Sandbox (`applyGodEdit` Experiment Hooks)

ทุกการทดลองด้านล่างทำงานผ่าน Transactional Gateway **`applyGodEdit`** ของ `DEV-05` เท่านั้น (มี Validation, Undo Snapshot, Field-Level TTL, และยิง `sandbox.epistemic_edited` เข้า `WorldEventBus` เพื่อให้โลก AI ตอบสนองทันทีอย่างสมมาตร — ไม่ใช่ปุ่มสั่งการแมนนวล):

| ชื่อการทดลองใน Edit Hub (ภาษาไทย) | ฟิลด์/การกระทำผ่าน `applyGodEdit` | สิ่งที่น่าตื่นตาตื่นใจให้เฝ้าดู (Emergent Dominoes to Watch) |
| :--- | :--- | :--- |
| **1. ปล่อยเอกสารลับระดับชาติ (Leak Classified Dossier)** | เลือก `SecretRecordV3` จริงที่มีอยู่ในรัฐ (เช่น หนี้ซ่อนเร้นหรือยอดตายสงคราม) หรือสร้างบันทึกความลับใหม่ แล้วเปลี่ยนสถานะเป็น `isLeaked = true` พร้อมเลือกช่องทางปล่อย (`INDEPENDENT_COOP` หรือ `DIASPORA_EXILE`) | ดูว่าระบบสื่อของรัฐนั้นจะสกัดกั้นได้หรือไม่ หากรัฐมี `latentCynicism` สูง จะเกิด **Credibility Cliff** ฉับพลัน พรรคร่วมแตกคอ หรือตลาดพันธบัตรเทขายทันที |
| **2. สลายการผูกขาดสื่อ / แปรรูปสื่อรัฐ (Antitrust Media Breakup)** | แก้ไข `ownershipType` ของสื่อใน `cartelGroupId` หรือ `STATE_MINISTRY` ให้กลายเป็น `INDEPENDENT_COOP` และล้าง `cartelGroupId = null` | เฝ้าดูการเปลี่ยนผ่านใน 1–3 ปี: `bureaucraticDistortion` ลดลง ผู้นำเริ่มเห็นปัญหาจริงเร็วขึ้น แต่ขณะเดียวกันความขัดแย้งในสภาและการเปิดโปงคดีทุจริตของกลุ่มทุนเดิมจะพุ่งสูงขึ้น |
| **3. ตัดสายเคเบิลใต้น้ำ / ปิดกั้นอินเทอร์เน็ตโลก (Subsea Cable Severance)** | ปรับค่า `st.epistemic.externalConnectivity` ลงเหลือ `10–20` (พร้อม Field TTL `90 ticks` หรือจนกว่ารัฐจะซ่อมแซม) | ทดสอบ Tradeoff สุดโหด: สื่อพลัดถิ่นและข่าวกรองต่างชาติถูกตัดขาดทันที แต่ธุรกิจเทค/การเงินและการส่งออกในรัฐจะเลือดไหลอย่างหนักจนเกิดแรงกดดันจากกลุ่มเจ้าสัวและธนาคารกลางเอง |
| **4. ฉีดข่าวลือสภาพคล่องเทียม (Synthetic Liquidity Rumor Test)** | สร้าง `RumorCascadeV3` ประเภท `BANK_RUN` ที่มี `truthRatio = 0.05` (ข่าวปลอมเกือบ 100%) ลงในรัฐที่เลือก | ทดสอบ **ภูมิคุ้มกันทางญาณวิทยา (Epistemic Resilience)** ของรัฐ 2 ประเทศเทียบกัน: รัฐที่ยังมีสื่ออิสระและธนาคารกลางที่น่าเชื่อถือจะดับข่าวลือปลอมได้ในไม่กี่สัปดาห์ ส่วนรัฐที่ทำลายความน่าเชื่อถือตัวเองไปแล้วจะเกิด Bank Run จริงจากข่าวลือปลอม! |
| **5. ปรับเกราะความโปร่งใสระบบราชการ (Bureaucratic Truth-Telling Experiment)** | ปรับค่า `statisticalTransparency` และ `censorshipIndex` ของรัฐมหาอำนาจที่กำลังจะทำสงคราม | เปรียบเทียบผลลัพธ์จาก Seed เดียวกัน: เมื่อผู้นำเห็นความพร้อมรบจริงแทนรายงานอวย ผู้นำ AI อาจเปลี่ยนใจชะลอสงครามและหันไปปฏิรูปเศรษฐกิจแทนการเดินเข้าสู่หายนะ |

## 6. แผนการนำไปพัฒนาเป็นโมดูล (Phased Implementation Roadmap สำหรับทีม v3.0+)

เพื่อให้ทีมพัฒนาต่อยอดได้ทันทีหลังเสร็จสิ้นฐาน `v3.0` (`DEV-01` – `DEV-09`) แนะนำให้แบ่งการสร้างออกเป็น 3 เฟสย่อยที่มีจุดตรวจรับ (Acceptance Gate) ชัดเจน:

1. **เฟส 1 — Epistemic Core & Media Ecology (`v3.1.0`):** เพิ่ม `WorldEpistemicSystemV3` และ `StateEpistemicProfileV3` ลง `Schema v3`, สร้าง `mediaOutlets` ตั้งต้นแบบ Neutral จากตารางข้อมูลโลก 2026, ผูกสายอาชีพ `MEDIA` ใน `lifePathV270` เข้ากับ `editorNpcId`, และสร้าง Pure Selector `epistemic_selectors.js` พร้อมแท็บ "เทียบความจริง 3 หน้าต่าง"
2. **เฟส 2 — Secrets, Whistleblowers, Rumors & Credibility Cliff (`v3.1.5`):** เปิดใช้งาน `classifiedSecrets`, วงจร Whistleblower จาก `npc.memories`/`loyalty`, โมเดลข่าวลือ SIR, และเชื่อมต่อสัญญาณ `epistemic.*` เข้าสู่ `WorldEventBus` เพื่อขับเคลื่อน Bank Run, Election Upset, และ Coalition Fracture
3. **เฟส 3 — Bureaucratic Distortion AI, Map Overlays & God-Sandbox Hooks (`v3.2.0`):** เชื่อม `perceivedMetrics.regime` และ `perceivedMetrics.external` เข้ากับ War AI / ThreatPerception / Central Bank AI, เพิ่มแผนที่ความร้อน 3 โหมด, เพิ่มการทดลอง 5 ชุดใน Edit Hub, และรัน Automated CI Gate (Symmetry A/B Test + 20-Year Soak `< 0.35 ms/tick` Overhead)
