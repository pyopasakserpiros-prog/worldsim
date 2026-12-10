# IDEA-01 — พิมพ์เขียวระบบนิเวศประกันภัยเดินเรือ กองเรือเงา และคอขวดภูมิรัฐศาสตร์ (Maritime Insurance Markets, Shadow Fleets & Chokepoint Ecology)

**รหัสแนวคิด:** `IDEA-01` (Wave 7 — Next-Generation v3.0+ Living-World Mechanic Vision)  
**ผู้จัดทำ:** Lead Systems Designer `IDEA-01`  
**เวอร์ชันเป้าหมาย:** World 2026 `v3.0+` (ต่อยอดบนสถาปัตยกรรม `WorldEventBus`, `SaveEnvelopeV3` และ `Pure Observer + God-Sandbox` — จัดทำแบบ READ-ONLY 100% ไม่มีการแก้ไขไฟล์ใน `world2026_dev/`)  
**เอกสารอ้างอิงหลัก:** `OV_02_holistic_macro_economy_finance.md`, `OV_03_holistic_military_warfare_diplomacy.md`, `DEV_03_unified_schema_saveload_v3.md`, `DEV_05_pure_observer_edithub_safety_spec.md`, `DEV_06_unified_domino_event_bus_spec.md`  
**วันที่จัดทำ:** 11 ธันวาคม 2026

## ปรัชญาการออกแบบที่ห้ามละเมิด (Non-Negotiable Design Pillars)

1. **การอุบัติขึ้นตามธรรมชาติ 100% (100% Organic & Natural Emergence):** ไม่มีอีเวนต์สคริปต์ (Zero Scripted Events), ไม่มีตัวนับเวลาบังคับเกิดวิกฤต (Zero Forced Timers), ไม่มีกองเรือเงาหรือน้ำมันรั่วที่เสกจากอากาศ (Zero Magic Spawns) ทุกการพุ่งขึ้นของเบี้ยประกันภัย การเปลี่ยนเส้นทางเดินเรือ การก่อตัวของกองเรือเงา และภัยพิบัติทางทะเลต้องเกิดจากสมการแรงจูงใจทางเศรษฐกิจ ความตึงเครียดทางทหาร และความเสื่อมสภาพทางกายภาพของเรือเท่านั้น
2. **ความเป็นกลางสมบูรณ์ 100% (100% Strict Neutrality):** กฎและสมการทุกบรรทัดใช้แบบสมมาตรกับทุกรัฐทั้ง `60+` รัฐ (รวมถึงรัฐเกิดใหม่ `ST_*` จากการแยกตัวในอนาคต) และทุกช่องแคบ/คลอง/เมืองท่าทั่วโลก ห้ามฮาร์ดโค้ดชื่อรัฐใดๆ (ไม่มีอคติ `'TH'` และไม่ล็อกว่าประเทศใดต้องเป็น "รัฐกองเรือเงา" หรือ "ศูนย์กลางประกันภัย" ตลอดกาล) หากเมืองท่าหรือศูนย์การเงินใดเติบโตและเสรี ก็สามารถก้าวขึ้นมาเป็นกลุ่มรับประกันภัย P&I หรือศูนย์ทะเบียนเรือธงสะดวกได้เองตามโครงสร้างจริง
3. **ผู้สังเกตการณ์บริสุทธิ์ + God-Sandbox เฉพาะการแก้ไข (Pure Observer + Edit-Only Sandbox):** ไม่มีปุ่มสั่งการเรือ กดส่งกองเรือเงา หรือกดสั่งยึดเรือจากหน้าแผนที่ ผู้เล่นรับบทนักภูมิรัฐศาสตร์ผู้เฝ้าดูโดมิโนที่คลี่คลายเอง หรือเข้าไปปรับพารามิเตอร์ตั้งต้นผ่าน `Edit Hub` (`applyGodEdit`) เพื่อทดลองสถานการณ์สมมติ (Counterfactuals) แล้วเฝ้าดูคลื่นกระทบ 5 ปี

## 1. ทำไมระบบปิดล้อมทางทะเลในเกม Grand-Strategy ทั่วไปจึงตื้นเขิน และการพลิกกระบวนทัศน์ของ World 2026 v3.0+

### 1.1 ข้อบกพร่องเชิงโครงสร้างของระบบปิดล้อมแบบเดิม (และรอยแผลใน World 2026 v2.7.1)

ในเกมวางแผนภูมิรัฐศาสตร์เกือบทุกเกมบนโลก "การปิดล้อมทางทะเล (Naval Blockade)" ถูกออกแบบเป็น **สวิตช์ไบนารี (`isBlockaded = true/false`)** คู่กับตัวเลขหัก GDP คงที่ ผลลัพธ์คือโลกจำลองที่แข็งทื่อและไร้ชีวิตชีวา ดังที่รายงาน `OV_02` และ `OV_03` ชี้ให้เห็นชัดเจนใน `v2.7.1`:

1. **ช่องแคบตายสนิทและปิดล้อมผิดบริบท:** `world.chokepoints` ทั้ง 8 แห่งค้างสถานะ `'Open'` ตลอด 730 วันแม้เกิดสงครามเต็มรูปแบบในฮอร์มุซและมะละกา (`R2W4-01-01`) และ `CHK_HORMUZ` ผูกเจ้าของผิดเป็น `'ME'` แทน `'AE'` ขณะที่การปิดล้อมทางเรือกลับทำงานผิดพลาดในภาวะสันติภาพเพียงเพราะสถานะ `'Hostile'` จนไปหัก GDP รัฐไร้ทางออกทะเลอย่าง `AT`, `CZ`, `MN`, `KZ` (`W1-06-01`, `R2W4-01-02`)
2. **การตัดขาดจากตลาดโลกและห่วงโซ่อุปทาน:** `world.globalMarket` แช่แข็งที่ `100` ทุกดัชนี และ `supplyChainHealthPct` ค้างที่ `98%` แม้โดน Full Embargo 59 รัฐพร้อมปิดล้อมทางทะเล (`R2W1-03-03`, `R2W1-03-04`) ซ้ำร้ายพื้นแข็ง `Math.max(120, st.gdpB * 0.992)` ยังดีด GDP รัฐเล็กให้รวยขึ้นเมื่อถูกปิดล้อม (`W1R-03-05`)
3. **ขาดมิติเศรษฐกิจเงาและผู้เล่นเอกชน:** โลกความจริงยุค 2026 ไม่ได้หยุดเดินเรือเพราะ "เรือรบยิงจมเรือสินค้าทุกลำ" แต่หยุดเดินเรือเพราะ **บริษัทประกันภัยเอกชน (P&I Clubs และ War-Risk Underwriters) ขึ้นเบี้ยประกันจนเดินเรือไม่คุ้มทุน หรือประกาศเพิกถอนความคุ้มครอง (Exclusion Zone)** และเมื่อการค้าถูกกฎหมายชะงัก ทุนเอกชนและรัฐที่ถูกคว่ำบาตรไม่ได้นั่งรอความตาย แต่จะปรับตัวด้วยการสร้าง **"กองเรือเงา (Shadow Fleets)"** เพื่อเจาะรูรั่วมาตรการคว่ำบาตร พร้อมแบกรับความเสี่ยงมหาศาลด้านความปลอดภัยและสิ่งแวดล้อม

### 1.2 การพลิกกระบวนทัศน์: "ตลาดประกันภัยความเสี่ยงสงคราม" คือปราการด่านแรกของภูมิรัฐศาสตร์ทางทะเล

แทนที่จะใช้ธงไบนารี `Open / Closed` หรือ `Blockaded` แบบทื่อๆ **IDEA-01** เปลี่ยนมหาสมุทรของ World 2026 ให้กลายเป็น **ระบบนิเวศ 3 ชั้นที่มีแรงจูงใจขัดแย้งกันเอง (Adversarial Maritime Ecology)**:

| มิติเปรียบเทียบ | ระบบปิดล้อมแบบเดิม (Binary Blockade) | กระบวนทัศน์ใหม่ IDEA-01 (Insurance & Shadow Fleet Ecology) |
| :--- | :--- | :--- |
| **ตัวกำหนดการไหลของการค้า** | ธง `isBlockaded` หรือ `cp.status` แบบเปิด/ปิด | **ราคาเบี้ยประกันภัยความเสี่ยงสงคราม (`warRiskPremiumPct`)** และอัตราค่าระวางที่ปรับตัวต่อเนื่องทุกสัปดาห์ตามความเสี่ยงจริง |
| **ผลกระทบเมื่อความตึงเครียดยังไม่ถึงขั้นสงคราม** | เป็น `0` (หรือพังเป็นปิดล้อมมั่วตอน `Hostile`) | **Gray-Zone Friction ที่สมจริง:** แค่มีโดรนโจมตี เรือรบซ้อมรบถี่ หรือโจรสลัดชุก เบี้ยประกันก็พุ่ง `0.05% → 1.2%` ทำให้เรือพาณิชย์อ้อมเส้นทางเองโดยไม่ต้องประกาศสงคราม |
| **การตอบสนองของรัฐถูกคว่ำบาตรและเอกชน** | ยอมรับตัวเลขติดลบเฉยๆ หรือรอภูมิคุ้มกันเทียม | **Emergent Adaptation:** ก่อตั้งกองเรือเงา ซื้อเรือเก่าปลดระวาง จดทะเบียนธงสะดวก ปิดระบบ AIS และถ่ายน้ำมันกลางทะเล (STS) เพื่อรักษาสายเลือดพลังงาน |
| **ต้นทุนและผลข้างเคียง (Tradeoffs)** | ไม่มีต้นทุนแฝงต่อชาติที่สาม | **Domino 3 ชั้น:** เรือเก่าไร้ประกัน P&I เสี่ยงน้ำมันรั่วทำลายประมงชายฝั่ง ➔ ท่าเรือตรวจเข้มยึดเรือเกิดพิพาทการทูต ➔ ค่าระวางแพงดันเงินเฟ้อโลก ➔ ธนาคารกลางขึ้นดอกเบี้ยและเปลี่ยนผลเลือกตั้ง |

## 2. โครงสร้างข้อมูลหลักและฟิลด์ Unified Schema v3 (`world.maritimeEcologyV3`)

ออกแบบให้สอดคล้อง 100% กับ `DEV_03` (`SaveEnvelopeV3`, Normalized by ID, Zero Cross-Entity Object Aliases, Zero `_cache` ใน Authoritative State) โดยผูกเป็น Subsystem Store ใหม่ชื่อ `world.maritimeEcologyV3` และขยายฟิลด์เชิงโครงสร้างบน `world.chokepoints` และ `StateEntityV3` แบบ Non-Destructive

### 2.1 TypeScript / JSDoc Schema Contracts (`schema_maritime_v3.d.ts`)

```ts
export type PortInspectionRegime = 'LAX' | 'STANDARD' | 'STRICT_PSC' | 'ZERO_TOLERANCE_SEIZURE';
export type ChokepointStatusV3 = 'Open' | 'Elevated' | 'Contested' | 'Closed';
export type ShadowHullTier = 'AGING_AFRAMAX' | 'VINTAGE_VLCC' | 'DARK_LNG_CARRIER' | 'BULK_EVADER';
export type CargoClass = 'CRUDE_OIL' | 'LNG' | 'SEMICONDUCTORS' | 'GRAIN_FERTILIZER' | 'CONTAINER_GOODS';

export interface MaritimeEcologyStoreV3 {
  schemaVersion: 3;
  lastRiskEvalTick: number;
  lastMarketRepriceTick: number;
  lastFleetLifecycleTick: number;
  nextMaritimeEntityId: number;

  /** ดัชนีค่าระวางตู้คอนเทนเนอร์และเรือบรรทุกน้ำมันโลก (ฐาน 100.0) */
  globalFreightIndex: {
    tankerIndex: number;        // 50..600 (ฐาน 100)
    containerIndex: number;     // 50..600 (ฐาน 100)
    bulkIndex: number;          // 50..600 (ฐาน 100)
    globalCapacityUtilPct: number; // 40..100 (เพิ่มเมื่อเรือต้องอ้อมโลก)
  };

  /** ตารางข้อมูลหลัก Normalized by ID (Zero Embedded Entity Objects) */
  chokepointRiskIndex: Record<string, ChokepointRiskRecordV3>;
  seaLanes: Record<string, SeaLaneEntityV3>;
  maritimeInsurers: Record<string, MaritimeInsurerSyndicateV3>;
  shadowVessels: Record<string, ShadowVesselCohortV3>;
  stsTransferZones: Record<string, StsTransferZoneV3>;

  /** ประวัติเหตุการณ์ทางทะเลแบบ Ring Buffer (Bounded <= 60 รายการ) */
  recentIncidents: MaritimeIncidentRecordV3[];
}

/** 1) ดัชนีความเสี่ยงคอขวดภูมิรัฐศาสตร์ (ผูก 1:1 กับ world.chokepoints[id]) */
export interface ChokepointRiskRecordV3 {
  chokepointId: string;           // เช่น 'CHK_HORMUZ', 'CHK_MALACCA', 'CHK_SUEZ', 'CHK_PANAMA', 'CHK_BAB_EL_MANDEB'
  cityId: string;                 // เมืองอ้างอิงภูมิศาสตร์ (ใช้หาพิกัดและ controllerStateId จริง)
  littoralStateIds: string[];     // รัฐชายฝั่งรอบช่องแคบ (คำนวณจากระยะภูมิศาสตร์จริงตอน init/secession)
  status: ChokepointStatusV3;     // ใช้ Schmitt-Trigger Hysteresis

  /** องค์ประกอบความเสี่ยง (0..100) */
  navalTensionScore: number;      // จากเรือรบ/CSG คู่พิพาทและสงครามในรัศมี 180 px
  asymmetricThreatScore: number;  // จากโดรนโจมตี ขีปนาวุธชายฝั่ง โจรสลัด หรือกลุ่มติดอาวุธนอกรัฐ
  minefieldDensity: number;       // 0..100 (ลดลงช้าๆ ด้วยปฏิบัติการกวาดทุ่นระเบิดของกองทัพเรือ)
  compositeRiskIndex: number;     // 0..100 (EWMA ผสม 3 แกนข้างต้น)

  /** ผลลัพธ์ทางตลาดและปริมาณการเดินเรือ */
  warRiskPremiumPct: number;      // 0.05..6.50 (% ของมูลค่าเรือและสินค้าต่อเที่ยว)
  insurerExclusionActive: boolean;// true เมื่อสมาคมประกันหลักปฏิเสธรับประกันเส้นทางนี้
  legitimateThroughputPct: number;// 0..100 (% การค้าถูกกฎหมายที่ยังวิ่งผ่านช่องแคบนี้)
  shadowTransitSharePct: number;  // 0..100 (% การเดินเรือผ่านช่องแคบนี้ที่เป็นกองเรือเงา)
  lastStatusChangeTick: number;
  statusHoldTicks: number;        // นับวันต่อเนื่องสำหรับ Hysteresis
}

/** 2) เส้นทางเดินเรือยุทธศาสตร์และเส้นทางอ้อมทางเลือก */
export interface SeaLaneEntityV3 {
  id: string;                     // เช่น 'LANE_GULF_EAST_ASIA', 'LANE_ASIA_EUROPE_SUEZ'
  nameTh: string;                 // ชื่อภาษาไทยสำหรับ UI
  originRegion: string;           // ภูมิภาคต้นทาง (ไม่ล็อก State ID เดียว)
  destRegion: string;
  primaryCargo: CargoClass;
  dailyTradeValueB: number;       // มูลค่าการค้าฐานต่อวัน ($B)
  chokepointIds: string[];        // คอขวดที่ต้องผ่านตามลำดับ
  alternateLaneId: string | null; // เส้นทางอ้อม (เช่น อ้อมแหลมกู๊ดโฮป / เส้นทางอาร์กติก / ช่องแคบซุนดา-ลอมบอก)
  baseTransitDays: number;        // วันเดินเรือปกติ (เช่น 24 วัน)
  detourExtraDays: number;        // วันที่เพิ่มเมื่ออ้อม (เช่น +14 วัน)

  /** สถานะพลวัต (อัปเดตทุก 7 วัน) */
  rerouteSharePct: number;        // 0..100 (% เรือถูกกฎหมายที่ตัดสินใจอ้อมไป alternateLaneId)
  effectiveTransitDays: number;   // วันเดินเรือเฉลี่ยจริง
  freightSurchargePct: number;    // 0..350 (% ค่าระวางส่วนเพิ่มที่ส่งต่อเข้า globalMarket)
}

/** 3) กลุ่มบริษัทประกันภัยเดินเรือและ P&I Clubs (เอกชนข้ามชาติ) */
export interface MaritimeInsurerSyndicateV3 {
  id: string;                     // เช่น 'INS_SYNDICATE_1' (ผูกกับศูนย์การเงินแบบไดนามิก)
  nameTh: string;
  domicileStateId: string;        // รัฐที่ตั้งสำนักงานใหญ่ (ย้ายฐานได้หากรัฐเดิมล้มละลาย/โดนคว่ำบาตร)
  linkedCompanyId: string | null; // เชื่อมกับบริษัทการเงิน/ประกันใน world.companies (v2.7.0)
  capitalReserveB: number;        // ทุนสำรองรับประกันภัย ($B) — อนุรักษ์เงิน 100%
  marketSharePct: number;         // สัดส่วนการรับประกันเรือพาณิชย์โลก (ผลรวมทุกกลุ่ม = 100%)
  riskAppetite: number;           // 0..100 (ลดลงเมื่อจ่ายเคลมหนักหรือโดนรัฐที่ตั้งสั่งคว่ำบาตร)
  sanctionCompliancePct: number;  // 0..100 (ความเข้มงวดในการปฏิเสธเรือจากรัฐถูกคว่ำบาตร)
  claimsPaidYtdB: number;         // ยอดเคลมสะสมปีนี้
  premiumRevenueYtdB: number;     // รายได้เบี้ยประกันสะสมปีนี้
  underwritingSuspendedChokepointIds: string[]; // ช่องแคบที่ประกาศระงับความคุ้มครอง
}

/** 4) หน่วยกองเรือเงา (Aggregated Vessel Cohort เพื่อรักษา O(N) และความลึก) */
export interface ShadowVesselCohortV3 {
  id: string;                     // เช่น 'SHDW_401'
  beneficialStateId: string;      // รัฐผู้ได้ประโยชน์/ผู้ซื้อสินค้าที่แท้จริง (ซ่อนอยู่หลังฉาก)
  operatorCompanyId: string | null; // บริษัทเดินเรือเอกชนฉวยโอกาสใน world.companies
  flagStateId: string;            // รัฐเจ้าของธงสะดวก (Flag-of-Convenience — เลือกแบบไดนามิก)
  hullTier: ShadowHullTier;
  cargoClass: CargoClass;
  vesselCount: number;            // จำนวนเรือในกลุ่ม (1..12 ลำ เพื่อคุมจำนวน Object <= 180)
  avgAgeYears: number;            // 16..34 ปี (เรือปลดระวางที่ถูกซื้อต่อ)
  hullIntegrityPct: number;       // 10..100 (เสื่อมลงทุกเดือนตามอายุและการขาด P&I Audit)
  insuranceStatus: 'UNINSURED' | 'SHELL_UNDERINSURED' | 'STATE_BACKED_WEAK';
  aisSpoofingActive: boolean;     // ปิดสัญญาณ AIS / ปลอมพิกัด
  activeLaneId: string;
  activeStsZoneId: string | null; // จุดถ่ายสินค้ากลางทะเลที่ใช้หลบเลี่ยงการตรวจจับ
  monthlyVolumeB: number;         // มูลค่าสินค้าที่ลักลอบขนส่งได้ต่อเดือน ($B)
  profitMarginPct: number;        // อัตรากำไรสุทธิที่ไหลเข้า operatorCompanyId และ flagStateId
  detectionExposurePct: number;   // 0..100 (ความเสี่ยงถูกตรวจพบ/ยึดเรือโดย Port-State Control)
  detainedUntilTick: number;      // > world.tick เมื่อถูกท่าเรือสั่งกักเรือ
  detainedByStateId: string | null;
}

/** 5) เขตถ่ายสินค้าจากเรือสู่เรือกลางทะเล (Offshore Ship-to-Ship Transfer Zones) */
export interface StsTransferZoneV3 {
  id: string;                     // เช่น 'STS_ZONE_1'
  nameTh: string;
  anchorChokepointId: string;     // ช่องแคบหรือน่านน้ำใกล้เคียง
  nearestLittoralStateIds: string[]; // รัฐชายฝั่งที่จะรับกรรมหากเกิดน้ำมันรั่วหรือรับรายได้ค่าบริการ
  x: number;                      // พิกัดแผนที่ (นอกเขตเมืองท่าหลัก)
  y: number;
  enforcementLaxity: number;      // 0..100 (คำนวณจาก portInspectionRegime และกำลังเรือตรวจการณ์ของรัฐใกล้เคียง)
  activeCohortIds: string[];      // กองเรือเงาที่กำลังใช้จุดนี้
  monthlyThroughputB: number;     // มูลค่าสินค้าที่ถ่ายโอนต่อเดือน ($B)
  spillHazardIndex: number;       // 0..100 (เพิ่มตามความหนาแน่นเรือเก่าและสภาพอากาศ)
  brokerageRevenueStateId: string | null; // รัฐใกล้เคียงที่ได้รายได้ค่าบริการเติมน้ำมัน/นายหน้า
}

export interface MaritimeIncidentRecordV3 {
  id: string;
  tick: number;
  type: 'WAR_RISK_SURGE' | 'INSURER_EXCLUSION' | 'SHADOW_SPILL' | 'PSC_DETENTION' | 'RETALIATORY_SEIZURE';
  chokepointId: string | null;
  stsZoneId: string | null;
  affectedStateIds: string[];
  estimatedDamageB: number;
  summaryTh: string;
}
```

### 2.2 ฟิลด์ส่วนขยายบน `StateEntityV3` (สมมาตรครบทั้ง 60+ รัฐ)

เพิ่มอ็อบเจกต์ `st.maritimePolicyV3` บนทุกรัฐ (คำนวณค่าเริ่มต้นจากภูมิศาสตร์จริงและตัวชี้วัดเศรษฐกิจ/การปกครอง ไม่ฮาร์ดโค้ดรายประเทศ):

```ts
export interface StateMaritimePolicyV3 {
  hasCoastline: boolean;                   // คำนวณจากเมืองท่าจริง (รัฐไร้ทะเล = false เสมอ แก้ W1-06-01 ถาวร)
  portInspectionRegime: PortInspectionRegime; // นโยบายตรวจเข้มเรือต่างชาติ (AI ปรับเองหรือ God-Sandbox แก้ไข)
  flagRegistryOpenness: number;            // 0..100 (สูง = อนุญาตจดทะเบียนธงสะดวกง่าย ได้ค่าธรรมเนียมแต่เสี่ยงเสียชื่อเสียง)
  maritimeImportDependence: number;        // 0..1 (คำนวณจากสัดส่วนการค้าทางทะเล + ขาดดุล oil/semiconductors/foodGrain)
  shadowTradeBypassPct: number;            // 0..65 (% ของผลกระทบคว่ำบาตรการค้าที่บรรเทาได้จริงผ่านกองเรือเงา)
  maritimeFreightInflationAddPct: number;  // เงินเฟ้อส่วนเพิ่มจากค่าระวาง/เบี้ยประกันที่ส่งเข้า cb.inflationPct
  coastalEcologyHealthPct: number;         // 0..100 (ลดลงเมื่อเกิดน้ำมันรั่วจากกองเรือเงา กระทบประมง/ท่องเที่ยว)
}
```

## 3. กลไกเชิงสาเหตุแบบอุบัติขึ้นเองและห่วงโซ่โดมิโน 3 ชั้น (Emergent Causal Mechanics & 3-Layer Domino Chains)

### 3.1 ชั้นที่ 1 (Layer 1): ความตึงเครียดทางทะเล ➔ ดัชนีความเสี่ยงคอขวด ➔ ตลาดเบี้ยประกันภัยเอกชน ➔ การเปลี่ยนเส้นทางเดินเรือ

#### ขั้นตอน 1A: การคำนวณ `compositeRiskIndex` แบบต่อเนื่อง (Zero Binary Jump)
ทุกวันใน `Phase 2` สำหรับทุกช่องแคบ `cp` ใน `world.chokepoints`:
1. **Dynamic Controller & Littoral Sync:** อัปเดต `cp.controllerStateId = world.cities[cp.cityId]?.stateId` และดึง `littoralStateIds` จากเมืองในรัศมีภูมิศาสตร์ (แก้ปัญหา `CHK_HORMUZ` ผูกกับ `'ME'` แบบถาวร และรองรับรัฐใหม่จากการแยกตัวทันที)
2. **Naval Tension (`navalTensionScore`):** นับจำนวน `world.carriers` และ `world.navies` ในรัศมี `<= 180 px` จาก `cp` ที่อยู่ในสถานะ `'War'` หรือมี `borderTension >= 65` กับรัฐชายฝั่งหรือรัฐเจ้าของช่องแคบ รวมถึงการสู้รบทางทะเลใน 15 วันที่ผ่านมา:
   $$\text{rawNaval} = \min\left(100,\; 35 \cdot N_{\text{warLittoral}} + 18 \cdot N_{\text{hostileCSG}} + 25 \cdot N_{\text{recentNavalBattles}}\right)$$
3. **Asymmetric & Piracy Threat (`asymmetricThreatScore`):** คำนวณแบบออร์แกนิกจาก **(ก)** ระดับความไม่สงบ/กลุ่มติดอาวุธนอกรัฐ (`undergroundV250`) ในรัฐชายฝั่งรอบช่องแคบที่ `stability < 45` (ก่อให้เกิดโจรสลัดหรือการยิงโดรนโจมตีเรือพาณิชย์โดยไม่ต้องประกาศสงครามเต็มรูปแบบ) และ **(ข)** ปฏิบัติการสงครามลูกผสม/ก่อกวนเส้นทางเดินเรือของคู่พิพาทที่มีขีดความสามารถโดรน/ขีปนาวุธชายฝั่ง
4. **EWMA Smoothing + Asymmetric Structural Decay:**
   $$\text{compositeRisk}_{t} = \text{clamp}\Big(0.82 \cdot \text{compositeRisk}_{t-1} + 0.18 \cdot (0.50 \cdot \text{rawNaval} + 0.35 \cdot \text{asymmetricThreat} + 0.15 \cdot \text{minefieldDensity}),\; 0,\; 100\Big)$$
   หากภัยคุกคามเพิ่มขึ้น ดัชนีจะพุ่งเร็ว (alpha สูงขึ้นเป็น `0.30` ขาขึ้น) แต่ขาลงจะค่อยๆ ลดลง (`alpha = 0.08`) เพื่อสะท้อนความหวาดระแวงจริงของบริษัทประกันภัยหลังเกิดเหตุโจมตี
5. **Schmitt-Trigger Hysteresis (ป้องกันการกะพริบสถานะ):**
   - `Open ➔ Elevated` เมื่อ `compositeRisk >= 28`; กลับ `Open` เมื่อ `<= 16` ต่อเนื่อง `>= 10` วัน
   - `Elevated ➔ Contested` เมื่อ `compositeRisk >= 52`; กลับ `Elevated` เมื่อ `<= 38` ต่อเนื่อง `>= 14` วัน
   - `Contested ➔ Closed` เมื่อ `compositeRisk >= 78`; กลับ `Contested` เมื่อ `<= 60` ต่อเนื่อง `>= 14` วัน

#### ขั้นตอน 1B: กลไกราคาเบี้ยประกันภัยความเสี่ยงสงคราม (Dynamic War-Risk Insurance Pricing)
ทุก 7 วันใน `Phase 2` สมาคมผู้รับประกันภัย `maritimeInsurers` จะประเมินความเสี่ยงร่วมกัน (คล้าย Joint War Committee ของตลาดโลก แต่ตั้งอยู่ในรัฐศูนย์การเงินใดก็ได้ที่มี `gdpB`, `currencyStability`, และภาคการเงินแข็งแกร่ง):
1. **สูตรเบี้ยประกันความเสี่ยงสงคราม (`warRiskPremiumPct`):**
   $$\text{warRiskPremiumPct} = 0.05 + 0.00055 \cdot (\text{compositeRisk})^{2.15} \cdot \left(1 + \frac{100 - \overline{\text{riskAppetite}}}{140}\right)$$
   - ที่ `compositeRisk = 10` (สงบปกติ): เบี้ยประกัน ≈ **`0.06%`** ของมูลค่าเรือและสินค้า
   - ที่ `compositeRisk = 45` (ตึงเครียด/โดรนก่อกวน): เบี้ยประกันพุ่งเป็น **`2.0%–2.5%`**
   - ที่ `compositeRisk >= 75` หรือเมื่อ `capitalReserveB` ของกลุ่มรับประกันภัยลดลงจากยอดเคลมหนัก: สมาคมประกันภัยประกาศ **Underwriting Exclusion (`insurerExclusionActive = true`)** ปฏิเสธออกกรมธรรม์ให้เรือพาณิชย์ในช่องแคบนั้น
2. **การอนุรักษ์เงินของบริษัทประกันภัย:** เมื่อเรือถูกโจมตีหรือประสบภัยในช่องแคบที่ยังมีประกัน สมาคมประกันภัยต้องจ่ายเคลมจริง (`capitalReserveB -= claimB`, `claimsPaidYtdB += claimB`) ซึ่งจะลด `riskAppetite` และดันเบี้ยประกันทั่วโลกสูงขึ้นตามหลักอุปสงค์-อุปทานทุนรับประกันภัย (Reinsurance Hardening)

#### ขั้นตอน 1C: การตัดสินใจเปลี่ยนเส้นทางเดินเรือแบบออร์แกนิก (Organic Rerouting & Freight Surge)
สำหรับแต่ละ `seaLane` ที่มี `alternateLaneId` เรือพาณิชย์ถูกกฎหมายจะเปรียบเทียบต้นทุน 2 ทางเลือกโดยอัตโนมัติ:
- **ต้นทุนผ่านช่องแคบหลัก:** `directCostPct = sum(cp.warRiskPremiumPct) * 18 + (anyExclusion ? 120 : 0) + (compositeRisk * 0.4)`
- **ต้นทุนอ้อมเส้นทางสำรอง:** `detourCostPct = (lane.detourExtraDays / lane.baseTransitDays) * 42 * (oilPriceIndex / 100)`
- **สัดส่วนการอ้อมเส้นทาง (`rerouteSharePct`):** ใช้ฟังก์ชัน Sigmoid เพื่อให้การย้ายเส้นทางเกิดขึ้นอย่างนุ่มนวลตามส่วนต่างต้นทุน:
  $$\text{targetReroutePct} = \frac{100}{1 + e^{-0.08 \cdot (\text{directCostPct} - \text{detourCostPct})}}$$
- **ผลกระทบต่อความจุเรือโลกและค่าระวาง:** ทุกครั้งที่เรือพาณิชย์อ้อมเส้นทางนานขึ้น `+12 ถึง +16 วัน` จำนวนเรือหมุนเวียนในตลาดโลกจะถูกดูดซับ (`globalCapacityUtilPct` พุ่งขึ้น) ส่งผลให้ `freightSurchargePct` และ `world.globalMarket` (`oilPriceIndex`, `chipPriceIndex`, `grainPriceIndex`) สูงขึ้นจริง แม้แต่เส้นทางเดินเรือในอีกซีกโลกที่ไม่มีสงครามก็เจอค่าระวางแพงขึ้นเพราะขาดแคลนเรือว่าง (Global Vessel-Day Absorption)!

### 3.2 ชั้นที่ 2 (Layer 2): การก่อตัวแบบออร์แกนิกของกองเรือเงา ธงสะดวก และเขตถ่ายน้ำมันกลางทะเล (Shadow Fleets, Flags of Convenience & STS Zones)

เมื่อใดก็ตามที่ **(ก)** รัฐใดรัฐหนึ่งเผชิญมาตรการคว่ำบาตรการค้า/พลังงานระดับสูง (`sanctionPain >= 35` หรือโดน `FULL_EMBARGO` / `ENERGY_EMBARGO` ใน `tradeWarV230`) **หรือ** **(ข)** เบี้ยประกันภัยในช่องแคบหลักพุ่งเกินจุดคุ้มทุน (`warRiskPremiumPct >= 1.5%` หรือ `insurerExclusionActive === true`) จนบริษัทประกันภัยหลักที่มี `sanctionCompliancePct >= 60` ปฏิเสธรับประกัน ระบบจะสร้าง **"ส่วนต่างกำไรเงา (Shadow Arbitrage Spread)"** ขึ้นเองตามธรรมชาติ:

$$\text{shadowSpread} = \text{clamp}\big(\text{sanctionPain} \cdot 0.65 + \text{freightSurchargePct} \cdot 0.30 - \text{globalEnforcementAvg} \cdot 0.40,\; 0,\; 100\big)$$

#### กลไกการประกอบร่างกองเรือเงา 4 ขั้นตอน (Zero Magic Spawns — อนุรักษ์ทุน 100%)
ทุก 30 วันใน `Phase 3` (เชื่อมเข้ากับวงจรบริษัท `entrepreneurV270`):
1. **การจัดซื้อเรือปลดระวาง (Capital-Conserved Hull Acquisition):**
   - รัฐที่ถูกบีบคั้นหรือบริษัทเอกชนสายโลจิสติกส์/พลังงาน (`world.companies` ที่มี `ambition`/ความต้องการกำไรสูงและไม่ได้อยู่ในรัฐผู้คว่ำบาตรหลัก) จะลงทุนจ่ายเงินจริง (`acquisitionCostB = vesselCount * 0.045 * (35 - avgAgeYears) / 10`) หักออกจาก `co.capitalB` หรือ `st.treasuryB` เพื่อซื้อเรือบรรทุกน้ำมัน/แก๊สเก่าอายุ `18–26 ปี` ที่ปกติต้องถูกตัดเป็นเศษเหล็กมาตั้งเป็น `ShadowVesselCohortV3`
   - หากไม่มีเงินทุนเพียงพอ จะไม่สามารถเสกกองเรือเงาขึ้นมาจากความว่างเปล่าได้
2. **การคัดเลือกรัฐธงสะดวกแบบไดนามิก (Neutral Flag-of-Convenience Selection):**
   - แทนการล็อกชื่อประเทศ ระบบให้คะแนนทุกรัฐที่มี `hasCoastline === true` และไม่ได้เป็นศัตรู/ผู้คว่ำบาตรของ `beneficialStateId`:
     $$\text{flagScore}(S) = 0.55 \cdot S.\text{flagRegistryOpenness} + 0.25 \cdot (100 - \text{pscStrictness}(S)) + 0.20 \cdot \text{fiscalNeed}(S)$$
   - รัฐที่ได้คะแนนสูงสุดจะได้รับค่าธรรมเนียมทะเบียนเรือจริงเข้าคลัง (`flagState.treasuryB += feeB`) แต่ต้องแลกกับแรงกดดันทางการทูต (`diplomaticFriction`) จากรัฐผู้คว่ำบาตรหากปล่อยให้กองเรือเงาใช้ธงของตนมากเกินไป
3. **การเปิดเขตถ่ายสินค้ากลางทะเล (`stsTransferZones`) และ AIS Spoofing:**
   - กองเรือเงาจะเลือกพื้นที่น่านน้ำใกล้ช่องแคบที่รัฐชายฝั่งมี `portInspectionRegime === 'LAX'` หรือมีกำลังเรือลาดตระเวนต่ำ เพื่อเปิดเป็น `StsTransferZoneV3` ปิดสัญญาณ AIS (`aisSpoofingActive = true`) แล้วถ่ายน้ำมัน/สินค้าลงเรือ "ฟอกขาว (Clean Shuttle)" เพื่อส่งเข้าตลาดโลก
   - **ผลลัพธ์ทางเศรษฐกิจจริง:** กองเรือเงาช่วยกู้คืนสัดส่วนการส่งออก/นำเข้าให้รัฐที่ถูกคว่ำบาตร (`st.maritimePolicyV3.shadowTradeBypassPct` สูงสุดไม่เกิน `55%–65%` ตามความจุจริงของกองเรือ — ไม่ทำให้มาตรการคว่ำบาตรไร้ผล 100% แต่ลดทอนความรุนแรงตามโครงสร้างจริง) ขณะเดียวกันบริษัทเดินเรือเอกชนที่กล้าเสี่ยงและรัฐนายหน้า STS จะทำกำไรมหาศาล ส่งผลให้กลุ่มประกันภัยถูกกฎหมาย (`maritimeInsurers`) เสียส่วนแบ่งตลาดและต้องปรับกลยุทธ์
4. **ความเสื่อมสภาพทางกายภาพและการขาดการตรวจสอบ:**
   - เพราะกองเรือเงาไม่มีใบรับรองจากสมาคมประกันภัย P&I ชั้นนำและไม่สามารถเข้าอู่แห้งมาตรฐานในท่าเรือใหญ่ได้ ทุกเดือน `avgAgeYears += 1/12` และ `hullIntegrityPct` จะลดลงเร็วกว่าเรือปกติ (`-0.6 ถึง -1.8/เดือน` ยิ่งเร็วขึ้นหากทำ STS ถี่หรือวิ่งฝ่าช่องแคบความเสี่ยงสูง)

### 3.3 ชั้นที่ 3 (Layer 3): ต้นทุนแฝงและห่วงโซ่ความเสี่ยงเชิงระบบ (Real Tradeoffs & Systemic Crisis Cascades)

กองเรือเงาและคอขวดทางทะเลไม่ใช่ "ทางลัดฟรี" แต่เป็นระเบิดเวลาที่สร้างห่วงโซ่โดมิโน 3 สายหลักข้ามระบบของ World 2026:

#### สายที่ 3A: ภัยพิบัติทางทะเลและน้ำมันรั่วไร้ผู้รับผิดชอบ (Uninsured Oil Spills ➔ Coastal Economy & Public Unrest)
- **โอกาสเกิดอุบัติเหตุเชิงกายภาพ (Zero Random Script):** ทุกเดือนสำหรับแต่ละ `ShadowVesselCohortV3` ที่ `hullIntegrityPct < 55` หรือทำงานใน `StsTransferZoneV3` ที่แออัด (`spillHazardIndex > 50`):
  $$P_{\text{spill}}(\text{month}) = \text{clamp}\left(0.002 + 0.00018 \cdot (60 - \text{hullIntegrityPct})_+ \cdot \left(1 + \frac{\text{stsDensity}}{50}\right) \cdot (\text{aisSpoofing} ? 1.45 : 1.0),\; 0,\; 0.12\right)$$
- **ผลกระทบแบบโดมิโนเมื่อเกิดเหตุ (`maritime.oil_spill_disaster`):**
  1. **ไร้บริษัทประกันจ่ายค่าเสียหาย:** เนื่องจากเรือเป็น `'UNINSURED'` หรือ `'SHELL_UNDERINSURED'` รัฐชายฝั่งที่ใกล้ที่สุด (`nearestLittoralStateIds`) ต้องรับภาระค่าฟื้นฟูสิ่งแวดล้อมเอง (`treasuryB -= cleanupCostB` หรือทบเข้า `sovereignDebt.totalDebtB`)
  2. **ทำลายประมง ท่องเที่ยว และเสถียรภาพเมืองชายฝั่ง:** ลด `coastalEcologyHealthPct` ของรัฐชายฝั่ง `-12 ถึง -28`, กด `city.commerce` และ `st.strategicResources.foodGrain` ของเมืองชายฝั่ง, เพิ่ม `city.unrest += 8..16` และ `st.approval -= 4..8` พร้อมสร้างเอนทิตีภัยพิบัติลง `disasterV240` (`typeId: 'MARITIME_OIL_SPILL'`)
  3. **แรงสะท้อนกลับสู่การบังคับใช้กฎหมาย:** รัฐชายฝั่งที่เพิ่งโดนน้ำมันรั่วมักปรับ `portInspectionRegime` ขึ้นเป็น `'STRICT_PSC'` หรือ `'ZERO_TOLERANCE_SEIZURE'` โดยอัตโนมัติ (AI Reaction) ซึ่งไปปิดพื้นที่ STS แถบนั้นและบีบให้กองเรือเงาต้องย้ายไปหาน่านน้ำอื่น!

#### สายที่ 3B: การกักเรือโดยรัฐเจ้าท่า (Port-State Control Detentions ➔ Diplomatic Rows & Retaliatory Seizures)
- **การตรวจพบและกักเรือ:** เมื่อกองเรือเงาผ่านน่านน้ำหรือเข้าใกล้ท่าเรือของรัฐที่ตั้ง `portInspectionRegime` เป็น `'STRICT_PSC'` หรือ `'ZERO_TOLERANCE_SEIZURE'` ค่า `detectionExposurePct` จะพุ่งสูงขึ้น เมื่อเกินเกณฑ์และผ่านการตรวจของกองทัพเรือ/หน่วยยามฝั่ง:
  1. รัฐเจ้าท่าสั่งกักเรือ (`detainedUntilTick = world.tick + 90..180`) และยิง `maritime.psc_vessel_detained`
  2. **พิพาทการทูต 3 ฝ่าย:** ความสัมพันธ์ (`relations.score`, `trustV230`) ระหว่าง **รัฐผู้กักเรือ** กับทั้ง **รัฐเจ้าของธงสะดวก (`flagStateId`)** และ **รัฐผู้ได้ประโยชน์ตัวจริง (`beneficialStateId`)** ลดลง `-8 ถึง -18` พร้อมเพิ่ม `borderTension`
  3. **วงจรการยึดเรือตอบโต้ (Tit-for-Tat Seizures):** หาก `beneficialStateId` มีกำลังเรือในช่องแคบใกล้เคียงและมีอุดมการณ์สายแข็ง AI อาจตอบโต้ด้วยการสั่งตรวจสอบ/ยึดเรือพาณิชย์ของรัฐผู้กักเรือ ยิ่งดัน `compositeRiskIndex` และเบี้ยประกันภัยในช่องแคบนั้นพุ่งสูงขึ้นอีกขั้น (Feedback Loop ที่สมบูรณ์แบบและควบคุมได้ด้วย Damping)

#### สายที่ 3C: เงินเฟ้อค่าระวางและสินค้าโภคภัณฑ์ ➔ ดอกเบี้ยธนาคารกลาง ➔ ความกดดันเศรษฐกิจและการเลือกตั้ง
- เชื่อมตรงเข้าสู่ **Chain 1 และ Chain 2 ใน `DEV_06`** โดยไม่สร้างระบบซ้ำซ้อน:
  1. ค่าระวางและเบี้ยประกันส่วนเพิ่มของแต่ละ `seaLane` ถูกส่งผ่าน `maritime.lane_rerouted` ไปปรับ `world.globalMarket` (`oilPriceIndex`, `chipPriceIndex`, `grainPriceIndex`) และคำนวณ `st.maritimePolicyV3.maritimeFreightInflationAddPct` สำหรับทุกรัฐตาม `maritimeImportDependence`
  2. ใน `Phase 3` ค่า `maritimeFreightInflationAddPct` รวมเข้ากับสูตร Sub-Linear Shock (`DEV_06` ส่วนที่ 3.3) ป้อนเข้า `st.centralBank.inflationPct` และลด `st.supplyChainHealthPct`
  3. ธนาคารกลางของรัฐผู้นำเข้าทั่วโลก (ครบทั้ง 60+ รัฐตาม Per-State CB Autonomy ใน `DEV_06`) ตอบสนองด้วยการขึ้นดอกเบี้ย (`hike_rate`) เพื่อคุมเงินเฟ้อ ซึ่งไปเพิ่ม `annualDebtServiceB` ของรัฐหนี้สูง
  4. ใน `Phase 6` เงินเฟ้อและต้นทุนค่าครองชีพไหลเข้า `pp.economicPressure` และ `warAndMiseryPenalty` ใน `computePartyRawSupportForElectionV260` ทำให้รัฐบาลในรัฐที่อยู่ห่างจากช่องแคบพิพาทหลายพันกิโลเมตรอาจพ่ายแพ้การเลือกตั้งเพราะวิกฤตเบี้ยประกันภัยและค่าระวางเรือโลก!

## 4. การบูรณาการกับ `WorldEventBus`, งบประมาณประสิทธิภาพ `O(N)`, เกราะความเป็นกลาง และมุมมองผู้สังเกตการณ์ (Observer UI)

### 4.1 ตำแหน่งใน 9-Phase `stepDay` Pipeline และสัญญา Event Bus (`DEV_06` Compatible)

ระบบ **IDEA-01** ไม่เพิ่ม Phase ใหม่และห้ามใช้ Monkey-Patch แต่เสียบปลั๊กเข้าสู่ Pipeline เดียวของ `v3.0` (`src/maritime_ecology.js`) อย่างเป็นระเบียบ:

| เฟสใน `stepDay` | หน้าที่ของโมดูล `maritime_ecology.js` | ความถี่ (Cadence) |
| :---: | :--- | :---: |
| **P0** | รับคำสั่งแก้ไขจาก God-Sandbox (`sandbox.maritime_edited`), ตรวจ Validation, ตั้ง Field-Level TTL (`+90 ticks`) | เมื่อมี Edit |
| **P2** | อัปเดต `chokepointRiskIndex` (ทุกวัน) ➔ รัน `repriceMaritimeInsuranceAndLanesV3` (ทุก 7 วัน) ➔ ส่งต่อผลกระทบเข้า `world.globalMarket` และ `st.supplyChainHealthPct` ➔ ระบาย `maritime.*` | รายวัน / ทุก 7 วัน |
| **P3** | รัน `stepShadowFleetLifecycleV3` (ซื้อเรือเงา, หักทุนบริษัท/คลัง, จ่ายค่าธงสะดวก, ปรับรายได้ P&I Insurers) และส่ง `maritimeFreightInflationAddPct` เข้า `runEconomyCycle` & `CentralBank` | ทุก 30 วัน |
| **P4** | ประเมินความเสี่ยงน้ำมันรั่ว/เรือชนจาก `hullIntegrityPct` และ `spillHazardIndex` ➔ สร้างภัยพิบัติ `MARITIME_OIL_SPILL` ใน `disasterV240` ➔ หัก `coastalEcologyHealthPct` & เพิ่ม `city.unrest` | ทุก 30 วัน |
| **P6** | `pp.economicPressure` และ `computePartyRawSupportForElectionV260` อ่านผลกระทบเงินเฟ้อค่าระวางและวิกฤตประมงชายฝั่งตามปกติ (Zero Duplicate Formula) | ตามรอบการเมือง |
| **P7** | รัน `stepPortStateControlAndSeizuresV3` (ตรวจจับ/กักเรือเงา, ปรับ `portInspectionRegime` ของ AI, ยิงพิพาทการทูต/การยึดเรือตอบโต้) และเชื่อม `war.declared`/`war.ended` กับ `navalTensionScore` | ทุก 15 วัน / Event |
| **P8** | รัน `retireOrTransferMaritimeGraph` เมื่อเกิด `territory.state_extinct` (โอนเจ้าของช่องแคบ, ย้าย `domicileStateId` ของ Insurer, เปลี่ยน `flagStateId` ของกองเรือเงา — 0 Dangling Refs) + บันทึก Chronicle | เมื่อเกิดเหตุ / รายวัน |

#### สัญญา Topic & Payload มาตรฐานบน `WorldEventBus`

| Topic | Required Payload Contract | Primary Subscribers & Priority Tier |
| :--- | :--- | :--- |
| **`maritime.risk_shifted`** | `{ chokepointId, prevStatus, status, compositeRiskIndex, warRiskPremiumPct, insurerExclusionActive }` | `P2`: Trigger Lane Reroute Eval ➔ `P4`: AI Naval Escort / Patrol Eval ➔ `P5`: Deep Chronicle |
| **`maritime.lane_rerouted`** | `{ laneId, alternateLaneId, rerouteSharePct, freightSurchargePct, primaryCargo }` | `P2`: Recompute `world.globalMarket` & `globalFreightIndex` ➔ `P3`: Update Dependent States `maritimeFreightInflationAddPct` |
| **`maritime.shadow_commissioned`** | `{ cohortId, beneficialStateId, operatorCompanyId, flagStateId, vesselCount, acquisitionCostB }` | `P1`: Verify Capital Conservation (`co.capitalB`/`treasuryB`) ➔ `P2`: Update `shadowTradeBypassPct` ➔ `P4`: Sanction-Imposer Diplomatic Friction |
| **`maritime.sts_zone_active`** | `{ stsZoneId, anchorChokepointId, nearestLittoralStateIds, monthlyThroughputB, spillHazardIndex }` | `P2`: Credit Brokerage Revenue (`brokerageRevenueStateId`) ➔ `P4`: Littoral PSC Inspection AI |
| **`maritime.psc_vessel_detained`** | `{ cohortId, detainedByStateId, flagStateId, beneficialStateId, durationTicks }` | `P2`: Freeze Cohort Throughput ➔ `P3`: Bilateral Relations & `borderTension` Hit ➔ `P4`: Retaliatory Seizure Eval ➔ `P5`: Chronicle |
| **`maritime.oil_spill_disaster`** | `{ incidentId, cohortId, stsZoneId, affectedStateIds, affectedCityIds, cleanupCostB, insuredCoveredB }` | `P1`: Deduct Cleanup Cost (Uninsured Gap ➔ Littoral Treasury/Debt) ➔ `P2`: Spawn `disasterV240` + Drop `coastalEcologyHealthPct` ➔ `P3`: Coastal `city.unrest` + `approval` Hit ➔ `P4`: Littoral Regime Tightens PSC ➔ `P5`: Chronicle |
| **`sandbox.maritime_edited`** | `{ entityType: 'chokepoint'\|'statePolicy'\|'insurer'\|'stsZone', entityId, changedFields, diff }` | `P0`: Invalidate Maritime Selectors Cache + Set TTL (`+90 ticks`) ➔ `P2`: Immediate Reprice & Reroute Recalc ➔ `P4`: Immediate AI Threat/PSC Re-Eval |

### 4.2 งบประมาณประสิทธิภาพ `O(N)` และหน่วยความจำ (Performance & Save Size Budget)

เพื่อให้สอดคล้องกับ `DEV_08` และ `DEV_03` (`< 3.0 MB` Gzipped Save, Zero Main-Thread Freeze):

1. **Bounded Entity Caps (คุมขนาดข้อมูลถาวร):**
   - `chokepointRiskIndex`: `<= 16` ช่องแคบยุทธศาสตร์ทั่วโลก (ขยายจาก 8 เดิมให้ครอบคลุมคลองปานามา, บับเอลมันเดบ, ช่องแคบเดนมาร์ก, ยิบรอลตาร์, ลูซอน/ไต้หวัน, ซุนดา/ลอมบอก, บอสฟอรัส, สุเอซ, ฮอร์มุซ, มะละกา)
   - `seaLanes`: `<= 24` เส้นทางหลัก + เส้นทางอ้อม (Pre-indexed Map)
   - `maritimeInsurers`: `<= 12` กลุ่มสมาคมรับประกันภัย P&I และ War-Risk
   - `shadowVessels`: `<= 180` Cohorts (รวมเรือแบบ Cohort 1–12 ลำ/รายการ แทนการจำลองเรือทีละลำ 2,000 อ็อบเจกต์)
   - `stsTransferZones`: `<= 20` เขตถ่ายสินค้ากลางทะเล
   - `recentIncidents`: Ring Buffer สูงสุด `60` รายการ
2. **ความซับซ้อนเชิงเวลา (`O(N)` Strict — Zero Nested `O(N^2)` Loops):**
   - รายวัน (`Phase 2`): วนลูป `chokepoints` (`<= 16`) เทียบตำแหน่ง `carriers`/`navies` ด้วย Spatial Grid หรือ Pre-bucketed Coordinates ➔ ใช้เวลา **`< 0.08 ms/tick`**
   - ทุก 7 วัน: คำนวณ `insurers` (`<= 12`) × `chokepoints` (`<= 16`) และ `seaLanes` (`<= 24`) ➔ ใช้เวลา **`< 0.12 ms`** (เฉลี่ย **`0.017 ms/tick`**)
   - ทุก 15–30 วัน: วนลูป `shadowVessels` (`<= 180`) และ `states` (`60+`) แบบ Linear Pass เดียว ➔ ใช้เวลา **`< 0.45 ms`** (เฉลี่ย **`0.02 ms/tick`**)
   - **งบประมาณรวมเฉลี่ย:** **`< 0.15 ms/tick`** (ไม่เกิน 5% ของงบ Tick ทั้งหมด) และเพิ่มขนาดไฟล์เซฟหลังบีบอัด Gzip เพียง **`~35–45 KB`**

### 4.3 เกราะป้องกันความเป็นกลางและกฎอนุรักษ์ (Neutrality & Conservation CI Guardrails)

1. **Zero Country-Code Literals Rule:** Automated Linter ตรวจสอบ `src/maritime_ecology.js` ห้ามมีสตริงรหัสประเทศใดๆ (`'TH'`, `'US'`, `'CN'`, `'RU'`, `'IR'`, `'PA'`, `'SG'`, `'GB'`) อยู่ในสมการกลไก (อนุญาตเฉพาะตารางข้อมูลภูมิศาสตร์ตั้งต้นใน `data/initial_maritime_geo.json` เท่านั้น)
2. **Dynamic Hub Emergence:** หากในไทม์ไลน์หนึ่งศูนย์การเงินเดิมล้มละลายหรือเข้าสู่สงคราม สมาคมประกันภัย `maritimeInsurers` สามารถย้าย `domicileStateId` ไปยังรัฐใดก็ได้ที่มีคะแนนความมั่นคงทางการเงินสูงสุด (คัดเลือกแบบ Score-Weighted จากทั้ง 60+ รัฐ ห้ามใช้ `.find()` ตกค้างที่ Index 0)
3. **Zero Falsy-Zero & Zero Ghost Refs:** ห้ามใช้ `(x || default)` กับตัวเลขเงิน/เบี้ยประกัน (ใช้ `Number.isFinite(v) ? v : default` เสมอ) และเมื่อรัฐใดดับสูญ (`territory.state_extinct`) ต้องย้าย/ปิด `flagStateId`, `beneficialStateId`, `domicileStateId`, `controllerStateId` ภายใน Tick เดียว (`0` Dangling Refs)

### 4.4 มุมมองผู้สังเกตการณ์ภาษาไทย (Pure Observer UI Views — Zero Mutation & Zero RNG)

ทุกหน้าจออ่านข้อมูลผ่าน `src/selectors/maritime_selectors.js` (ตามสัญญา `DEV_05` — ใช้ `WeakMap` Memoization, คืน Frozen View-Model, ห้ามเรียก `ensure*` หรือ RNG ใน UI):

1. **Map Overlay Mode ใหม่บนแผนที่โลก — `"🌊 ประกันภัยเดินเรือและกองเรือเงา"`:**
   - **War-Risk Insurance Heatmap:** วงรัศมีรอบช่องแคบเปลี่ยนสีต่อเนื่องตาม `warRiskPremiumPct` (เขียว `< 0.2%` ➔ เหลืองอำพัน `0.5%–1.5%` ➔ แดงเพลิง `> 2.5%` ➔ ม่วงเข้ม `Exclusion Zone / ระงับรับประกัน`)
   - **Dual-Arc Sea Lanes:** เส้นประสีฟ้าแสดงเส้นทางเดินเรือถูกกฎหมายที่กำลัง **โค้งอ้อมเส้นทางสำรอง** (ความหนาเส้นแปรผันตาม `rerouteSharePct`) คู่กับเส้นประสีเทา-ส้มกะพริบจางๆ แสดงเส้นทาง **กองเรือเงาปิดสัญญาณ AIS**
   - **STS Transfer & Spill Pulses:** จุดชีพจรกลางน่านน้ำสากลแสดงเขตถ่ายน้ำมันกลางทะเล (`stsTransferZones`) และสัญลักษณ์คราบน้ำมันเมื่อเกิดเหตุ `SHADOW_SPILL`
2. **หน้าต่างสังเกตการณ์เฉพาะทาง (Maritime & Chokepoint Dossier):**
   - **แท็บ 1 — ดัชนีคอขวดและตลาดเบี้ยประกันภัย:** ตารางช่องแคบทั่วโลกเรียงตาม `compositeRiskIndex`, กราฟแนวโน้ม `globalFreightIndex`, และรายชื่อสมาคมรับประกันภัย P&I พร้อมสถานะทุนสำรองและเขตที่ประกาศระงับความคุ้มครอง
   - **แท็บ 2 — เรดาร์กองเรือเงาและธงสะดวก:** สรุปจำนวนกองเรือเงาที่ถูกตรวจพบ (เคารพ Fog-of-War: กองเรือที่เปิด AIS Spoofing และ `detectionExposurePct < 40` จะแสดงเป็น `"ผู้รับประโยชน์ไม่ระบุตัวตน"` จนกว่าจะถูกตรวจจับ), อันดับรัฐธงสะดวกยอดนิยม, และตารางเขต STS ที่คึกคักที่สุด
   - **แท็บ 3 — พงศาวดารวิกฤตทางทะเล (Thai Deep Chronicle):** เพิ่ม 4 หมวดข่าวมาตรฐานลง `CHRONICLE_CATEGORY_REGISTRY` ได้แก่ `MARITIME_INSURANCE` (ตลาดประกันเดินเรือ), `SHADOW_FLEET` (กองเรือเงาและธงสะดวก), `MARITIME_DISASTER` (น้ำมันรั่วและภัยพิบัติทางทะเล), และ `PORT_DETENTION` (การกักเรือและพิพาทเจ้าท่า) พร้อมลิงก์คลิกได้ไปยังรัฐ ช่องแคบ และบริษัทที่เกี่ยวข้อง เช่น:
     > *"สมาคมประกันภัยทางทะเลปรับเบี้ยความเสี่ยงสงครามช่องแคบฮอร์มุซพุ่งแตะ 3.45% หลังความตึงเครียดรอบน่านน้ำพุ่งสูง — กองเรือพาณิชย์ถูกกฎหมาย 74% เปลี่ยนเส้นทางอ้อม ดันดัชนีค่าระวางน้ำมันโลกแตะ 218 จุด"*

## 5. ช่องทางทดลองใน God-Sandbox (`Edit Hub -> Maritime & Chokepoints`)

ภายใต้หลักการ **Pure Observer + Edit-Only Sandbox (`DEV_05`)** ผู้เล่นไม่สามารถกดปุ่ม "ส่งเรือเงา" หรือ "สั่งยึดเรือ" ด้วยตัวเอง แต่สามารถเปิด `Edit Hub` เพื่อแก้ไขตัวแปรโครงสร้างผ่าน Transactional API `applyGodEdit({ category: 'maritime', ... })` (มี Validation, Field-Level TTL 90 วัน, Undo/Redo, และยิง `sandbox.maritime_edited` เข้า `WorldEventBus` เพื่อให้ AI ทั่วโลกตอบสนองทันที)

### 5.1 พารามิเตอร์ที่แก้ไขได้ใน `Edit Hub`
1. **Chokepoint Risk & Hazard Editor:** ปรับ `asymmetricThreatScore` (0–100), `minefieldDensity` (0–100), หรือ `navalTensionScore` ที่ช่องแคบใดก็ได้
2. **State Maritime Policy Editor:** ปรับ `portInspectionRegime` (`LAX` / `STANDARD` / `STRICT_PSC` / `ZERO_TOLERANCE_SEIZURE`) และ `flagRegistryOpenness` (0–100) ของรัฐชายฝั่งใดก็ได้
3. **Insurer Syndicate Editor:** ปรับ `capitalReserveB`, `riskAppetite`, หรือ `sanctionCompliancePct` ของสมาคมประกันภัย P&I

### 5.2 ตัวอย่างการทดลองสมมติ 5 ปีที่น่าเฝ้าดู (5 Counterfactual Experiments)

1. **การทดลองที่ 1 — "วิกฤตโดรนไร้สงคราม (Gray-Zone Chokepoint Squeeze)":** ปรับ `asymmetricThreatScore = 72` ที่ช่องแคบบับเอลมันเดบหรือช่องแคบมะละกาโดย **ไม่ประกาศสงคราม** ➔ เฝ้าดูว่าภายใน 3–6 เดือนบริษัทประกันภัยเอกชนจะดันเบี้ยขึ้นและบังคับให้เรือพาณิชย์อ้อมโลกจนค่าระวางพุ่ง เงินเฟ้อในยุโรปและเอเชียขยับขึ้น ธนาคารกลางต้องขึ้นดอกเบี้ย และพรรครัฐบาลในประเทศที่ไม่ได้รบด้วยซ้ำแพ้การเลือกตั้งในปีที่ 2–3 ได้อย่างไร
2. **การทดลองที่ 2 — "สงครามปราบกองเรือเงา (Zero-Tolerance PSC Crackdown)":** ปรับ `portInspectionRegime = 'ZERO_TOLERANCE_SEIZURE'` ให้กลุ่มรัฐชายฝั่งยุโรปเหนือหรือเอเชียตะวันออกเฉียงใต้พร้อมกัน ➔ เฝ้าดูการกักเรือเงาเป็นลูกโซ่ การตอบโต้ยึดเรือพาณิชย์ในอีกช่องแคบหนึ่ง และดูว่ากองเรือเงาจะอพยพไปเปิดเขตถ่ายน้ำมันกลางทะเล (STS) ใหม่ในน่านน้ำของรัฐกำลังพัฒนาที่มีนโยบาย `LAX` ที่ใดแทน
3. **การทดลองที่ 3 — "สวรรค์ธงสะดวกเกิดใหม่ (Rogue Flag-of-Convenience Boom)":** เลือกรัฐชายฝั่งขนาดเล็กที่กำลังขาดดุลการคลัง แล้วปรับ `flagRegistryOpenness = 95` และ `portInspectionRegime = 'LAX'` ➔ เฝ้าดูว่าภายใน 5 ปี รัฐนั้นจะดึงดูดกองเรือเงาและเงินค่าธรรมเนียมทะเบียนเรือจนคลังฟื้นตัวได้จริงหรือไม่ หรือจะจบลงด้วยหายนะน้ำมันรั่วไร้ประกันภัยที่ทำลายอุตสาหกรรมประมงและจุดชนวนประท้วงล้มรัฐบาลของตัวเอง
4. **การทดลองที่ 4 — "ช็อกตลาดประกันภัยโลก (Reinsurance Collapse)":** ลด `capitalReserveB` และ `riskAppetite` ของสมาคมประกันภัย P&I หลัก 3 แห่งลงครึ่งหนึ่งพร้อมกัน ➔ เฝ้าดูปรากฏการณ์ประกันภัยขาดตลาดทั่วโลก ช่องแคบหลายแห่งเข้าสู่ `Exclusion Zone` พร้อมกัน และศูนย์การเงินใหม่ในอีกภูมิภาคหนึ่งก้าวขึ้นมาชิงส่วนแบ่งตลาดประกันภัยเดินเรือแทน
5. **การทดลองที่ 5 — "คอขวดคู่ขนาน (Twin Chokepoint Crisis — Suez + Panama)":** เพิ่มความเสี่ยงที่คลองสุเอซพร้อมกับการลดประสิทธิภาพที่คลองปานามา ➔ เฝ้าดูว่าเมื่อเรือพาณิชย์ถูกบีบให้อ้อมทั้งแหลมกู๊ดโฮปและแหลมฮอร์นพร้อมกัน ความจุเรือโลก (`globalCapacityUtilPct`) จะชนเพดาน 98%+ จนทำให้ราคาพลังงานและชิปโลกพุ่งทะยาน และผลักดันให้รัฐผู้ผลิตพลังงานนอกโซนพิพาทกลายเป็นมหาอำนาจการคลังรายใหม่ภายใน 5 ปี
