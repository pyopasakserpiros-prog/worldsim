# IDEA-05 — พันธมิตรพลังงาน-ชิป AI แห่งชาติ และภูมิรัฐศาสตร์โครงข่ายไฟฟ้า (Sovereign Compute Cartels, Subsea Cable Vulnerability & Power-Grid Diplomacy)

**รหัสพิมพ์เขียว:** `IDEA-05` (Wave 7 — v3.0+ Living-World Mechanic Blueprint)  
**ผู้จัดทำ:** Lead Systems Designer `IDEA-05`  
**เวอร์ชันเป้าหมาย:** World 2026 `v3.0+` (`schemaVersion: 3`, Single 9-Phase `stepDay` Pipeline + `WorldEventBus`)  
**สถานะการเข้าถึงโค้ด:** READ-ONLY 100% (ไม่มีการแก้ไขไฟล์ใดใน `world2026_dev/`)  
**เอกสารอ้างอิงหลัก:** `OV_02_holistic_macro_economy_finance.md`, `OV_03_holistic_military_warfare_diplomacy.md`, `OV_10_holistic_2026_geopolitical_fidelity.md`, `DEV_06_unified_domino_event_bus_spec.md`, `DEV_03_unified_schema_saveload_v3.md`, `DEV_08_performance_memory_budget_guide.md`  
**วันที่จัดทำ:** 11 ธันวาคม 2026

## บทสรุปวิสัยทัศน์และปรัชญาการออกแบบ (Vision & Non-Negotiable Design Pillars)

ในโครงสร้างเดิมของ World 2026 `v2.7.1` ระบบเทคโนโลยีและห่วงโซ่อุปทานเชิงยุทธศาสตร์ประสบปัญหาความว่างเปล่าเชิงกลไกอย่างรุนแรง: `techBranches` มี **Economic ROI = 0%** (0 reads ในสูตร GDP และบริษัท — `OV_02` §2.3), ไซเบอร์ไร้ผลกระทบต่อ GDP และไร้ Forensic Attribution (`OV_03` §3.3), ช่องแคบยุทธศาสตร์ทั้ง 8 แห่งแช่แข็งที่ `'Open'` ตลอด 730 วัน (`OV_10` §2.1), และ `resources12` ปะปนทรัพยากรดิบกับอุตสาหกรรมปลายน้ำจนไต้หวัน/เนเธอร์แลนด์มี `semiconductors` ต่ำกว่าไทย (`OV_10` §2.4)

**IDEA-05** เปลี่ยน "เทคโนโลยีและ AI" จากตัวเลขบัฟลอยๆ (`+10% tech`) ให้กลายเป็น **ระบบนิเวศทางกายภาพที่มีกฎอนุรักษ์และคอขวดจริงแห่งยุค 2026–2046** ภายใต้เสาหลัก 3 ประการที่ห้ามละเมิด:

1. **100% Organic & Natural Emergence (การอุบัติจากข้อจำกัดทางกายภาพจริง):** ไม่มีรัฐใดเสกความเป็นมหาอำนาจ AI ได้จากการกดอัปเกรดแต้มวิจัยเพียงอย่างเดียว ทุก ExaFLOP ของพลังประมวลผล AI แห่งชาติถูกตรึงด้วยฟิสิกส์ 3 แกนจริง ได้แก่ **ไฟฟ้าฐานความมั่นคงสูง (Baseload Power: GW) + น้ำหล่อเย็น**, **ห่วงโซ่อุปทานซิลิคอนและเครื่องจักรลิโธกราฟี**, และ **โครงข่ายเคเบิลใต้น้ำความหน่วงต่ำ** เมื่อศูนย์ข้อมูล AI ขยายตัว โครงข่ายไฟฟ้าจะตึงตัวจริง ค่าไฟอุตสาหกรรมจะพุ่งจริง และพันธมิตรพลังงาน-ชิปจะก่อตัวขึ้นเองจากความจำเป็นทางเศรษฐกิจและความมั่นคง
2. **100% Strict Neutrality (ความเป็นกลางเชิงโครงสร้างสมบูรณ์):** เอนจินกำหนดเฉพาะ **เงื่อนไขตั้งต้นตามข้อเท็จจริงปี 2026 (Day-0 Physical Reality)** จากนั้นตั้งแต่ Day 1 เป็นต้นไป กฎทุกข้อเป็นสมการสากลที่ไร้การฮาร์ดโค้ดชื่อประเทศ (`US`, `CN`, `TW`, `NL`, `TH`) รัฐใดก็ตามที่มีไฟฟ้าฐานเหลือเฟือ (นิวเคลียร์ พลังน้ำ ก๊าซธรรมชาติ ความร้อนใต้พิภพ หรือ SMR) สามารถจับมือกับรัฐที่มีชิปหรือทุนเพื่อสร้าง **Sovereign Compute Cartel** แข่งขันกับขั้วอำนาจเดิมได้อย่างอิสระ 100%
3. **Pure Observer + God-Sandbox Edit-Only:** รัฐ AI, บริษัทเทคโนโลยีเอกชน (`world.companies`), และสถาบันวิจัย (`world.researchInstitutes`) เป็นผู้ตัดสินใจสร้างโรงไฟฟ้า ลงนาม Energy-for-Compute Swap ออกมาตรการควบคุมส่งออกชิป สร้างศูนย์ลักลอบตลาดมืด หรือก่อวินาศกรรมสายเคเบิลใต้น้ำเองทั้งหมด ผู้เล่นสังเกตการณ์ผ่านแผนที่และแฟ้มข่าวเชิงลึก หรือทดลองฉากทัศน์ใหม่ผ่าน **God-Sandbox Edit-Only Hooks** ซึ่งส่งสัญญาณผ่าน `WorldEventBus` เส้นเดียวกับระบบ AI เพื่อให้ทั้งโลกตอบสนองอย่างสมมาตร

## 1. คอขวดทางกายภาพแห่งยุค 2026–2046: สามเหลี่ยมอธิปไตย AI และดิจิทัล (The 2026–2046 Physical Bottleneck Triangle)

ความได้เปรียบทางเศรษฐกิจ การเงิน และการทหารระหว่างปี 2026–2046 ไม่ได้ถูกตัดสินด้วยจำนวนโรงงานหรือกำลังพลเพียงอย่างเดียว แต่ถูกกำหนดด้วย **สามเหลี่ยมทางกายภาพของอธิปไตยการประมวลผล (The Sovereign Compute Physical Triangle)** ซึ่งเชื่อม 3 มิติที่ขาดมิติใดมิติหนึ่งไม่ได้เข้าด้วยกัน:

### 1.1 แกนที่ 1: ไฟฟ้าฐานและน้ำหล่อเย็น (Baseload Power GW × Cooling Water)
ศูนย์ฝึกโมเดล AI ระดับ Frontier และศูนย์ประมวลผลทางทหารต้องการไฟฟ้าที่เดินเครื่องต่อเนื่อง **24/7 ด้วยความถี่เสถียร** (Baseload / Firm Power) ไม่ใช่ไฟฟ้าพลังงานหมุนเวียนที่ผันผวนโดยไร้ระบบกักเก็บ (Intermittent Renewables)

- **กำลังผลิตไฟฟ้าฐานสุทธิ (`firmBaseloadGW`):** แยกชัดเจนจากกำลังผลิตพลังงานหมุนเวียนที่ผันผวน (`intermittentGW`) โดยคิดค่าความเชื่อถือได้ทางกายภาพ (Capacity Credit) ของแต่ละแหล่ง: นิวเคลียร์/SMR/ฟิวชัน (`0.92`), พลังน้ำเขื่อนใหญ่ (`0.78`), ก๊าซธรรมชาติ/ถ่านหิน (`0.85`), พลังงานแสงอาทิตย์/ลมไร้แบตเตอรี่ (`0.22`), และระบบกักเก็บระดับโครงข่าย (`storageGW` ช่วยยก Capacity Credit ของพลังงานหมุนเวียนขึ้นได้สูงสุด `+0.35`)
- **ขอบเขตสำรองโครงข่ายไฟฟ้า (`reserveMarginPct`):**
  $$\text{reserveMarginPct} = \frac{\text{effectiveSupplyGW} - \text{totalDemandGW}}{\max(1, \text{totalDemandGW})} \times 100$$
  โดยที่ $\text{effectiveSupplyGW} = \text{firmBaseloadGW} + \text{intermittentEffectiveGW} + \text{netInterconnectorImportGW}$ และ $\text{totalDemandGW} = \text{civilianIndustrialGW} + \text{computeClusterDrawGW} + \text{warMobilizationGW}$
- **คอขวดน้ำหล่อเย็น (`coolingWaterStress`, `0..100`):** เชื่อมโดยตรงกับภัยแล้ง/คลื่นความร้อนใน `disasterV240.active` (`DROUGHT`, `HEATWAVE`) และระดับน้ำจืดของเมือง หากเมืองที่มี Data Center ขนาดใหญ่เผชิญ `coolingWaterStress > 70` ค่าประสิทธิภาพการใช้พลังงาน (PUE) จะแย่ลงจาก `1.20` เป็น `1.55` ทำให้กินไฟเพิ่ม `+29%` โดยอัตโนมัติ (เว้นแต่รัฐหรือบริษัทจะลงทุนวิจัยเทคโนโลยี Liquid/Immersion Cooling เพื่อลดการพึ่งพาน้ำ)

### 1.2 แกนที่ 2: ซิลิคอนขั้นสูงและห่วงโซ่อุปทานลิโธกราฟี (Advanced Silicon & Lithography Chokepoints)
การผลิตชิป AI ขั้นสูงไม่ได้ขึ้นกับ "ทรัพยากรชิปตัวเดียว" แต่เป็น **ห่วงโซ่อุปทาน 4 ข้อต่อที่กระจายตัวทั่วโลก** (แก้ปัญหาการปะปนทรัพยากรดิบกับปลายน้ำใน `OV_10` §2.4):

| ข้อต่อห่วงโซ่ซิลิคอน (Silicon Node) | ตัวแทนในโครงสร้างโลกปี 2026 | คอขวดที่ควบคุมได้ (Geopolitical Chokepoint) | ผลเมื่อถูกตัดขาด |
| :--- | :--- | :--- | :--- |
| **1. Upstream Critical Minerals** | `resources12.rareEarths` + ระดับโรงถลุง (`refiningSharePct`) | แกลเลียม เจอร์เมเนียม ซิลิคอนบริสุทธิ์สูง แร่หายาก | ต้นทุนเวเฟอร์โลกพุ่ง `+18–45%`, กำลังผลิต Fab ชะลอตัว |
| **2. Lithography & EDA Tools** | `siliconNodeCap.lithographyTier` (`0..5`, EUV = `5`) & `edaTier` | เครื่องฉายแสง EUV/DUV, ซอฟต์แวร์ออกแบบชิป | ไม่สามารถขยายโรงงานระดับ `< 5nm` หรือซ่อมบำรุงเครื่องเดิมได้ |
| **3. Leading-Edge Foundry & HBM** | `siliconNodeCap.foundryTier` (`0..5`) & `packagingTier` | โรงหล่อเวเฟอร์ขั้นสูง, หน่วยความจำ HBM, CoWoS Packaging | ขาดแคลน GPU/AI Accelerator สำหรับขยาย `computeClusters` |
| **4. Sovereign Compute Operations** | `computeClusters` (Effective EFLOPS) + `powerGrids` | ศูนย์ข้อมูลขนาดยักษ์ที่เดินเครื่องด้วยไฟฐานราคาถูก | ขีดความสามารถฝึก AI, คุมโดรน/C2, และเพิ่มผลิตภาพ GDP |

### 1.3 แกนที่ 3: เคเบิลใต้น้ำและอธิปไตยข้อมูล (Subsea Fiber Corridors & Data Sovereignty)
มากกว่าร้อยละ 97 ของข้อมูลการเงินระหว่างประเทศ (SWIFT/CBDC/FX Settlement), คลาวด์อุตสาหกรรม, และเครือข่ายข่าวกรอง/สั่งการทางทหารวิ่งผ่าน **เคเบิลใต้น้ำ (Subsea Cables)** ที่พาดผ่านคอขวดทางทะเลเดียวกับช่องแคบเดินเรือ (`CHK_RED_SEA_BAB`, `CHK_MALACCA`, `CHK_LUZON`, `CHK_SUEZ`, `CHK_GIBRALTAR`, `GIUK_GAP`)

- **สมการพลังประมวลผลแห่งชาติที่ใช้งานได้จริง (Effective Sovereign Compute Equation):**
  $$\text{effectiveEFLOPS}_s = \sum_{c \in \text{clusters}(s)} \text{installedEFLOPS}_c \times \eta_{\text{power}}(s) \times \eta_{\text{cooling}}(c) \times \eta_{\text{siliconMaint}}(s) \times \eta_{\text{fiber}}(s)$$
  โดยที่ตัวคูณทั้ง 4 ตัว ($\eta \in [0.15, 1.00]$) มาจากสภาวะทางกายภาพจริง:
  - $\eta_{\text{power}}(s)$ ลดลงเมื่อ `reserveMarginPct < 8%` (Brownout throttling)
  - $\eta_{\text{cooling}}(c)$ ลดลงเมื่อเมืองเกิดภัยแล้ง/คลื่นความร้อนและไม่มี Liquid Cooling
  - $\eta_{\text{siliconMaint}}(s)$ ลดลงเมื่อโดน `siliconExportControls` ตัดอะไหล่/ซอฟต์แวร์อัปเดตโดยไม่มีแหล่งทดแทนในประเทศหรือตลาดมืด
  - $\eta_{\text{fiber}}(s)$ ลดลงเมื่อ `subseaCables` ที่เชื่อมศูนย์ข้อมูลกับตลาดโลก/พันธมิตรถูกตัดขาดและแบนด์วิดท์สำรอง (LEO Satellite / Overland Fiber) อิ่มตัว

- **การคืนชีพ Economic & Military ROI ของเทคโนโลยี (แก้ `OV_02` §2.3 และ `OV_03` §3.3):**
  - **Economic Productivity Spillover:** อัตราส่วน $\text{effectiveEFLOPS}_s / \text{gdpB}_s$ เทียบค่ามัธยฐานโลกสร้าง `aiProductivityDeltaPct` (`-0.4%` ถึง `+1.2%/ปี`) ป้อนเข้า `runEconomyCycle` อย่างเป็นระบบ (ไม่ฟรี เพราะต้องแลกกับต้นทุนไฟฟ้าและทุนสร้างศูนย์ข้อมูล)
  - **Military C2, ISR & Drone Swarm Multiplier:** รัฐที่มี `effectiveEFLOPS` และ `fiberIntegrityPct` สูงจะได้รับโบนัสความแม่นยำข่าวกรอง (`intelAccuracyBonus`), ประสิทธิภาพสงครามอิเล็กทรอนิกส์/โดรนฝูง (`c2CombatBonus` สูงสุด `+14%`), และลดการสูญเสียฝ่ายตน แต่หากสายเคเบิลหรือโครงข่ายไฟฟ้าล่ม โบนัสนี้จะดิ่งลงติดลบ (`-12%` C2 Blindness) ทันที

## 2. โครงสร้างข้อมูลหลักและ Unified Schema v3 (`schemaVersion: 3`)

ออกแบบให้สอดคล้อง 100% กับ `DEV_03` (`SaveEnvelopeV3`, One Concept = One Canonical Key, ID-Only References, Zero Object Duplication) และ `DEV_08` (Hard Save Footprint Budget) โดยเพิ่ม 6 ตารางหลักระดับ `world` และฟิลด์สรุปขนาดกะทัดรัดบน `state`:

```ts
// ส่วนขยายของ WorldStateV3 (src/schema_v3.d.ts)
export interface WorldComputeGridExtensionV3 {
  powerGrids: Record<string, PowerGridV3>;                 // Key = stateId (60+ รัฐ)
  computeClusters: Record<string, ComputeClusterV3>;       // Cap สูงสุด 240 แห่งทั่วโลก
  subseaCables: Record<string, SubseaCableCorridorV3>;     // 18–28 เส้นทางแกนหลักโลก
  computeCartels: Record<string, ComputeCartelV3>;         // Cap สูงสุด 16 กลุ่มพันธมิตร
  siliconExportControls: Record<string, SiliconControlV3>; // Cap สูงสุด 48 มาตรการที่ยัง active
  gridInterconnectors: Record<string, GridInterconnectorV3>; // 35–65 สายส่ง HVDC/AC ข้ามพรมแดน
  gridIncidentLog: GridIncidentRecordV3[];                 // Ring Buffer สูงสุด 80 รายการ
}

export interface PowerGridV3 {
  stateId: string;
  // แหล่งผลิตไฟฟ้าแยกตามคุณสมบัติทางกายภาพ (หน่วย GW)
  capacityGW: {
    nuclear: number;        // ฐานมั่นคงสูง (0.92 credit)
    smrFusion: number;      // รุ่นใหม่ (0.95 credit, ปลดล็อกจาก R&D หรือ Sandbox)
    hydroGeo: number;       // พลังน้ำ/ความร้อนใต้พิภพ (0.78 credit, ไวต่อภัยแล้ง)
    fossilGasCoal: number;  // ก๊าซ/ถ่านหิน (0.85 credit, ไวต่อราคาน้ำมัน/ก๊าซโลก)
    renewables: number;     // แสงอาทิตย์/ลม (0.22 base credit)
    gridStorage: number;    // แบตเตอรี่/สูบกลับ (ยก credit ของ renewables)
  };
  // โครงการกำลังก่อสร้าง (Cap 4 โครงการ/รัฐ — ไม่มีเสกโรงไฟฟ้าใน 0 วัน)
  constructionQueue: Array<{
    id: string;
    sourceType: 'nuclear' | 'smrFusion' | 'hydroGeo' | 'fossilGasCoal' | 'renewables' | 'gridStorage';
    targetGW: number;
    completionTick: number;
    costRemainingB: number;
  }>;
  // สมดุลไฟฟ้าและราคา (คำนวณทุก 15 วันใน Phase 2)
  effectiveSupplyGW: number;
  civilianDemandGW: number;
  computeDemandGW: number;
  warDemandGW: number;
  netImportGW: number;              // บวก = นำเข้า, ลบ = ส่งออกสุทธิ
  reserveMarginPct: number;         // < 8% = ตึงตัว, < 2% = Rolling Brownout, < -5% = Blackout
  gridStatus: 'SURPLUS' | 'BALANCED' | 'STRAINED' | 'BROWNOUT' | 'BLACKOUT';
  industrialTariffCentsKwh: number; // ราคาไฟอุตสาหกรรม (ฐาน 6–28 เซนต์/kWh)
  coolingWaterStress: number;       // 0..100 (เชื่อมภัยแล้ง/คลื่นความร้อน)
  gridCyberHardening: number;       // 0..100 (ความทนทานต่อการโจมตีไซเบอร์/SCADA)
  // ศักยภาพห่วงโซ่ซิลิคอน (แยก 4 ข้อต่อชัดเจน ไม่ปะปนทรัพยากรดิบ)
  siliconCap: {
    mineralRefiningTier: number;    // 0..5 (การถลุงแร่หายาก/แกลเลียม/ซิลิคอน)
    lithographyTier: number;        // 0..5 (5 = EUV ขั้นสูงสุด)
    foundryPackagingTier: number;   // 0..5 (5 = <= 2nm + HBM/CoWoS)
    indigenousRnDProgress: number;  // 0..100 (ความคืบหน้าทดแทนการนำเข้าเมื่อโดนคว่ำบาตร)
    smugglingHubExposure: number;   // 0..100 (สัดส่วนชิปที่ไหลผ่านตลาดมืด)
  };
  // ตัวแปร Hysteresis & Telemetry
  brownoutConsecutiveTicks: number;
  effectiveEFLOPS: number;          // ผลรวมพลังประมวลผลที่ใช้งานได้จริงของรัฐ
  sovereignCloudResilience: number; // 0..100 (ความอยู่รอดเมื่อเคเบิลใต้น้ำถูกตัด)
}

export interface ComputeClusterV3 {
  id: string;                       // เช่น 'CMP_US_VA_01', 'CMP_NO_OSL_01'
  name: string;
  hostStateId: string;              // รัฐที่ตั้งทางกายภาพ (จ่ายไฟ+น้ำ)
  ownerStateId: string;             // รัฐเจ้าของอธิปไตยข้อมูล (อาจต่างจาก hostStateId กรณี Swap!)
  operatorCompanyId: string | null; // อ้างอิง ID บริษัทใน world.companies
  cityId: string;                   // อ้างอิงเมืองจริง (โอนย้ายตาม transferCityOwnership)
  role: 'AI_TRAINING' | 'SOVEREIGN_CLOUD' | 'MILITARY_C2' | 'FINTECH_SETTLEMENT';
  installedEFLOPS: number;          // กำลังประมวลผลติดตั้ง (ExaFLOPS FP8-eq)
  powerDrawGW: number;              // การใช้ไฟจริง (GW)
  siliconGenTier: number;           // 1..5 (กำหนดประสิทธิภาพต่อวัตต์)
  coolingType: 'EVAPORATIVE_WATER' | 'LIQUID_IMMERSION' | 'ARCTIC_AMBIENT';
  healthPct: number;                // 0..100 (เสียหายได้จากการรบ/โจมตีทางอากาศ/ไซเบอร์)
  utilizationPct: number;           // 0..100
  swapContractId: string | null;    // ผูกกับสัญญา Energy-for-Compute Swap ใน computeCartels
  builtTick: number;
}

export interface SubseaCableCorridorV3 {
  id: string;                       // เช่น 'CBL_TRANSATLANTIC_N', 'CBL_REDSEA_EU_ASIA', 'CBL_TRANSPACIFIC_N'
  nameTh: string;
  landingCityIds: string[];         // เมืองจุดขึ้นฝั่ง (ใช้คำนวณ stateId เจ้าของปลายทางแบบไดนามิก)
  transitChokepointIds: string[];   // เชื่อม world.chokepoints (เช่น ['CHK_SUEZ', 'CHK_BAB_EL_MANDAB'])
  waypoints: Array<[number, number]>; // พิกัดแผนที่เวกเตอร์สำหรับ Map Overlay
  capacityTbps: number;             // แบนด์วิดท์ออกแบบ (Tbps)
  integrityPct: number;             // 0..100 (< 40% = DEGRADED, < 10% = SEVERED)
  status: 'OPERATIONAL' | 'DEGRADED' | 'SEVERED' | 'UNDER_REPAIR';
  damageCause: 'NONE' | 'NATURAL_QUAKE' | 'WAR_COLLATERAL' | 'COVERT_SABOTAGE';
  suspectedActorId: string | null;
  attributionConfidence: number;    // 0..100 (แก้จุดอ่อน Zero Attribution ใน OV_03)
  repairEtaTick: number;            // 0 หากไม่ต้องซ่อม; ใช้เวลา 25–75 วันตามความลึกและสงคราม
  repairEscortStateId: string | null;
  financialTrafficWeight: number;   // 0..1 (สัดส่วนการโอนเงิน/FX ที่พึ่งพาเส้นนี้)
  militaryC2Weight: number;         // 0..1 (สัดส่วน C2/ISR ระหว่างภูมิภาค)
}

export interface ComputeCartelV3 {
  id: string;                       // เช่น 'CARTEL_301'
  nameTh: string;
  archetype: 'ENERGY_COMPUTE_SWAP' | 'SILICON_EXPORT_BLOC' | 'SOVEREIGN_COUNTER_CARTEL';
  leadStateId: string;
  memberStateIds: string[];         // ก่อตัวแบบ Organic 100% จากสมการผลประโยชน์
  energyProviderIds: string[];      // รัฐผู้ส่งออกไฟฐาน/พื้นที่ศูนย์ข้อมูล
  siliconProviderIds: string[];     // รัฐผู้จัดหาชิป/ลิโธกราฟี/แร่
  swapContracts: Array<{
    id: string;
    energyHostId: string;
    computeOwnerId: string;
    committedGW: number;
    sharedEFLOPS: number;
    annualFeeB: number;             // เงินโอนจริงใน Phase 3 (อนุรักษ์เงิน 1:1)
    expiryTick: number;
  }>;
  sharedExportRule: 'OPEN_POOL' | 'LICENSED_ALLIES' | 'STRICT_DENIAL';
  cohesionScore: number;            // 0..100 (< 25 แตกสลายอัตโนมัติ)
  createdTick: number;
  playerEdited?: boolean;
}

export interface SiliconExportControlV3 {
  id: string;
  imposerIds: string[];             // รัฐเดี่ยวหรือกลุ่ม Cartel ผู้ควบคุม
  targetStateIds: string[];         // รัฐเป้าหมายที่ถูกจำกัด
  restrictedNodes: Array<'MINERAL_REFINING' | 'LITHOGRAPHY' | 'FOUNDRY_HBM' | 'CLOUD_API'>;
  severity: 1 | 2 | 3;              // 1=ใบอนุญาตเข้มงวด, 2=ห้ามระดับสูง, 3=ตัดขาดเบ็ดเสร็จ+คว่ำบาตรชั้นสอง
  leakageRatePct: number;           // 5..65% (ชิปที่รั่วไหลผ่านตลาดมืด)
  smugglingHubStateIds: string[];   // รัฐที่สามที่เป็นทางผ่านตลาดมืด (ต้องไม่ใช่ศัตรูของเป้าหมาย!)
  startedTick: number;
  reviewTick: number;               // ทบทวนทุก 180 วันเพื่อกัน Zombie Controls
}

export interface GridInterconnectorV3 {
  id: string;                       // เช่น 'HVDC_NO_GB', 'HVDC_LA_TH', 'HVDC_CA_US'
  nameTh: string;
  stateAId: string;
  stateBId: string;
  cityAId: string;
  cityBId: string;
  capacityGW: number;
  currentFlowGW: number;            // บวก = A->B, ลบ = B->A
  status: 'SYNCHRONIZED' | 'THROTTLED' | 'DECOUPLED_POLITICAL' | 'DAMAGED';
  decoupledByStateId: string | null;
  tariffRevenueAnnualB: number;     // ชำระเงินจริง 1:1 ระหว่าง A และ B
}
```

### 2.1 กฎการเทียบฐาน Day-0 ปี 2026 และการป้องกัน Schema Drift
- **Day-0 Calibration (1 ม.ค. 2026):** ฐานข้อมูล `powerGrids` และ `siliconCap` ตั้งต้นแยกความจริงปี 2026 อย่างแม่นยำตามหลัก `OV_10` §3: รัฐที่มีไฟฟ้าฐานนิวเคลียร์/พลังน้ำสูง (`FR`, `NO`, `SE`, `CA`, `BR`, `CN`, `US`, `RU`, `LA`), รัฐที่มีก๊าซ/พลังงานราคาถูก (`SA`, `AE`, `QA`, `US`, `NO`, `AU`), รัฐที่คุมข้อต่อซิลิคอน (`NL` ลิโธกราฟี Tier 5, `TW`/`KR` โรงหล่อ+HBM Tier 5, `US` EDA/ออกแบบ Tier 5, `JP` เคมีภัณฑ์/เวเฟอร์ Tier 4–5, `CN` ถลุงแร่หายาก Tier 5 + โรงหล่อ/ลิโธกราฟี Tier 3–4 กำลังเร่งไล่ตาม) โดย **ไม่มีรัฐใดได้โบนัสลับพิเศษ** (`TH` เริ่มต้นตามกำลังผลิตไฟฟ้าจริง ~55 GW และเชื่อม HVDC กับเพื่อนบ้านตามความจริง ไม่ใช่โรงงานชิปอันดับ 1 โลกเหมือน `v2.7.1`)
- **Zero Dangling References (`retireOrTransferStateGraph`):** เมื่อเกิด `territory.state_extinct` หรือ `territory.state_seceded` ระบบจะโอน `computeClusters` และปลายทาง `gridInterconnectors`/`subseaCables` ตาม `cityId` จริง (ผ่าน `transferCityOwnership`) และคำนวณ `capacityGW` ใหม่ตามสัดส่วนเมืองที่แยกออกไป เพื่อไม่ให้เกิดการเสกโรงไฟฟ้ากลางอากาศเหมือนเคส `executeClusterIndependenceV250` ใน `OV_02`

## 3. กลไกเหตุและผลแบบอุบัติเองและห่วงโซ่โดมิโน 3 ชั้น (Emergent Causal Mechanics & 3-Layer Domino Chains)

### 3.1 Layer 1: วิกฤตโครงข่ายไฟฟ้า น้ำหล่อเย็น และสัญญาแลกเปลี่ยนพลังงานเพื่อการประมวลผล (Power-Grid Bottleneck → Energy-for-Compute Swaps & Brownout Contagion)

**จุดชนวนแบบออร์แกนิก:**
ทุกเดือน (`Phase 3`) เมื่อบริษัทเทคโนโลยี (`world.companies` ในกลุ่ม AI/Cloud/Tech) และรัฐมีงบ R&D หรือความต้องการแข่งขัน AI สูง ระบบจะประเมินการขยาย `computeClusters` ใหม่ แต่ก่อนก่อสร้าง ระบบจะเช็ก **สมการต้นทุนทางกายภาพ** ของรัฐเจ้าภาพ:
$$\text{HostingScore}(s) = 0.35 \cdot \text{Clamp}(\text{reserveMarginPct}_s \times 2.5) + 0.25 \cdot (30 - \text{industrialTariff}_s) \times 3 + 0.20 \cdot (100 - \text{coolingWaterStress}_s) + 0.20 \cdot \text{fiberIntegrity}_s$$

**แขนงโดมิโน A — รัฐไฟฟ้าฐานเหลือเฟือกลายเป็นมหาอำนาจ Energy-for-Compute Hub:**
1. เมื่อรัฐร่ำรวยชิป/ทุน (เช่น รัฐที่มี `reserveMarginPct < 10%` หรือค่าไฟแพง `> 18 ¢/kWh`) ต้องการขยาย AI Cluster แต่โครงข่ายภายในตึงตัว AI ของรัฐและบริษัทจะสแกนหาประเทศคู่เจรจาที่มี `reserveMarginPct >= 18%`, `industrialTariff <= 10 ¢/kWh`, และความสัมพันธ์ `rel.score >= 50` (ไม่จำกัดภูมิภาคหรือขั้วการเมืองเดิม)
2. ทั้งสองรัฐเจรจาลงนาม **Energy-for-Compute Swap (`compute.swap_signed`)** ภายใต้ `ComputeCartelV3`:
   - รัฐเจ้าของพลังงาน (`energyHostId`) อุทิศไฟฟ้าฐาน `committedGW` และพื้นที่สร้าง `ComputeClusterV3` ให้รัฐเจ้าของชิป (`computeOwnerId`)
   - **กฎอนุรักษ์เงินและกำลังประมวลผล 1:1:** รัฐเจ้าของชิปจ่าย `annualFeeB / 12` เข้าคลังรัฐเจ้าของพลังงานจริงทุกเดือน (`treasuryB` หักฝั่งหนึ่ง บวกอีกฝั่งหนึ่ง) พร้อมแบ่งโควตา `sharedEFLOPS` (`20%–35%` ของคลัสเตอร์) ให้รัฐเจ้าของพลังงานใช้ยกระดับเศรษฐกิจ/AI ของตนเอง
   - **ผลลัพธ์อุบัติเอง:** ประเทศขนาดเล็กที่มีพลังน้ำ/ความร้อนใต้พิภพ/นิวเคลียร์/ก๊าซเกินดุล (เช่น นอร์เวย์ ลาว แคนาดา กลุ่มอ่าวอาหรับ บราซิล หรือรัฐใดก็ตามที่ลงทุนสร้างโรงไฟฟ้านิวเคลียร์สำเร็จ) จะก้าวขึ้นเป็น **จุดยุทธศาสตร์ที่มหาอำนาจต้องแย่งชิงและคุ้มครอง** โดยไม่ต้องมีกองทัพใหญ่

**แขนงโดมิโน B — รัฐที่ฝืนขยาย AI บนโครงข่ายตึงตัวเผชิญไฟตกและปฏิกิริยาทางการเมือง:**
1. หากรัฐหรือเอกชนขยาย `computeDemandGW` เร็วกว่าการก่อสร้างโรงไฟฟ้า (ซึ่งใช้เวลาจริง 180–900 วัน) จน `reserveMarginPct` ลดต่ำกว่าเกณฑ์ Schmitt-Trigger:
   - `reserveMarginPct < 8%` ➔ สถานะ **`STRAINED`**: ค่าไฟอุตสาหกรรมพุ่งขึ้นตามสูตร $\Delta\text{Tariff} = (8 - \text{reserveMarginPct}) \times 1.4$ ส่งแรงกดดันเงินเฟ้อ (`cb.inflationPct += 0.12–0.35%/เดือน`) และกดกำไรภาคอุตสาหกรรมดั้งเดิม
   - `reserveMarginPct < 2%` ต่อเนื่อง `>= 15 วัน` ➔ สถานะ **`BROWNOUT`** (ยิง `grid.brownout_started`): ตัดทอนพลังประมวลผล AI (`η_power = 0.72`), หัก `gdpB` อุตสาหกรรม `-0.18%/เดือน`, เพิ่ม `pp.economicPressure += 8`, และเพิ่ม `city.unrest += 4` ในเมืองที่ตั้ง Data Center
   - `reserveMarginPct < -5%` หรือโครงข่ายล่มจากคลื่นความร้อน/โจมตี ➔ สถานะ **`BLACKOUT`** (ยิง `grid.blackout_crisis`): หยุดชะงักโรงงานและธนาคารชั่วคราว, `approval -= 6`, เกิดกระแส **Anti-Data-Center / Energy Populism** หนุนพรรคฝ่ายค้านและผลักดันร่าง พ.ร.บ. ใน `legislationV230` (เช่น กฎหมายจำกัดการใช้ไฟ AI หรือเก็บภาษีพลังงานศูนย์ข้อมูล)
2. **Schmitt-Trigger Hysteresis Recovery:** สถานะ `BROWNOUT` จะปลดกลับเป็น `STRAINED` เมื่อ `reserveMarginPct >= 5%` และกลับเป็น `BALANCED` เมื่อ `reserveMarginPct >= 11%` เพื่อไม่ให้สถานะไฟดับกะพริบไปมาทุกสัปดาห์ (`DEV_06` §3.3)

### 3.2 Layer 2: คอขวดลิโธกราฟี กลุ่มควบคุมส่งออกซิลิคอน ตลาดมืด และการไล่กวด R&D ในประเทศ (Silicon Export-Control Blocs → Counter-Cartels & Grey-Market Hubs)

**จุดชนวนแบบออร์แกนิก:**
เมื่อรัฐที่ครองข้อต่อซิลิคอนระดับ `Tier >= 4` (ลิโธกราฟี, โรงหล่อ/HBM, หรือการถลุงแร่หายาก) มีค่า `threatPerception[targetId] >= 58` หรือความสัมพันธ์ `rel.score < 32` หรือเกิดสงคราม/วิกฤตภูมิรัฐศาสตร์ AI จะประเมินการจัดตั้ง **`SILICON_EXPORT_BLOC`** แทนการคว่ำบาตรแบบหว่านแห:

1. **การชักชวนพันธมิตรข้อต่อซิลิคอน:** รัฐต้นเรื่องตรวจสอบว่ารัฐใดถือข้อต่อซิลิคอนส่วนเสริม (`mineralRefiningTier`, `lithographyTier`, `foundryPackagingTier`) และมีความสัมพันธ์ดี (`rel.score >= 55`) เพื่อยื่นข้อเสนอเข้าร่วม `SiliconExportControlV3`
   - **ต้นทุนจริงของฝ่ายคว่ำบาตร (แก้ Imposer Uncapped Bleed ใน `OV_02` §3.2):** บริษัทเซมิคอนดักเตอร์ของฝ่ายผู้ควบคุมจะสูญเสียรายได้ส่งออกตามสัดส่วนยอดขายไปรัฐเป้าหมายจริง (`exportRevenueB` ลดลงอย่างมีเพดานที่สอดคล้องกับขนาดตลาดเป้าหมาย ไม่ใช่หักซ้ำ 200%) ทำให้รัฐที่มีบริษัทชิปขนาดใหญ่แต่พึ่งพาตลาดเป้าหมายสูงอาจ **ลังเลหรือต่อรองขอเงินอุดหนุน/ความคุ้มครองความมั่นคง** ก่อนยอมเข้าร่วมบล็อก!
2. **ปฏิกิริยาโต้กลับ 3 แนวทางของรัฐที่ถูกกีดกัน (Excluded State Emergent Response):**
   - **เส้นทางที่ 1 — ก่อตั้ง `SOVEREIGN_COUNTER_CARTEL`:** รัฐที่ถูกกีดกันที่มี `mineralRefiningTier >= 4` สามารถใช้มาตรการตอบโต้แบบสมมาตร (จำกัดการส่งออกแกลเลียม/แร่หายาก) พร้อมชักชวนรัฐที่มีเงินทุนหรือไฟฟ้าฐานเหลือเฟือมาร่วมลงขันกองทุนสร้างห่วงโซ่อุปทานคู่ขนาน
   - **เส้นทางที่ 2 — ทุ่ม R&D สร้างชิปในประเทศ (`indigenousRnDProgress`):** ย้ายงบ R&D (`rndBudgetB`) จริงเข้าโครงการทดแทนลิโธกราฟี/โรงหล่อ โดยความเร็วขึ้นอยู่กับทุนวิจัย, จำนวน `researchInstitutes`, และระดับเทคโนโลยีตั้งต้น (ใช้เวลาสมจริง **3–8 ปี** ไม่ใช่ 90 วัน) เมื่อ `indigenousRnDProgress` แตะ `100` ค่า `lithographyTier` หรือ `foundryPackagingTier` จะเลื่อนขึ้น `+1` และลดอำนาจต่อรองของบล็อกเดิมลงถาวร
   - **เส้นทางที่ 3 — เครือข่ายตลาดมืดและเช่าคลาวด์ผ่านประเทศที่สาม (`smugglingHubStateIds`):**
     - **แก้บั๊ก Evasion Hub จาก `OV_02` / `OV_03`:** ระบบคัดกรองรัฐทางผ่านอย่างเข้มงวด ต้องเป็นรัฐที่ **(ก) ไม่ได้ทำสงครามหรือเป็นศัตรู (`rel.score >= 45`) กับทั้งฝั่งผู้ควบคุมและฝั่งเป้าหมาย**, **(ข) มีการค้าเสรี/ท่าเรือหรือ Data Center**, และ **(ค) ไม่ใช่สมาชิกของบล็อกควบคุมนั้นเอง**
     - ชิปที่รั่วไหลผ่านตลาดมืด (`leakageRatePct`, 10%–55%) ช่วยพยุง `η_siliconMaint` ของรัฐเป้าหมายได้บางส่วน แต่ต้องจ่าย **เบี้ยปรับราคาตลาดมืด `+35% ถึง +85%`** โดยส่วนต่างกำไรนี้ไหลเข้าบริษัทตัวกลางและ `treasuryB` ของรัฐทางผ่านจริง (1:1 Conservation) ขณะเดียวกันหากฝ่ายข่าวกรองของบล็อกตรวจพบ (`attributionConfidence >= 70`) บล็อกอาจยกระดับเป็น `severity = 3` (Secondary Sanctions) บีบให้รัฐทางผ่านต้องเลือกระหว่าง **กำไรตลาดมืด** หรือ **ความสัมพันธ์กับบล็อกชิป**

### 3.3 Layer 3: อาวุธเคเบิลใต้น้ำและโครงข่ายไฟฟ้าข้ามพรมแดน (Subsea Cable Sabotage & HVDC Grid Decoupling)

โครงข่ายเชื่อมโยงข้ามพรมแดน 2 ประเภท (`subseaCables` และ `gridInterconnectors`) ถูกออกแบบให้เป็น **เส้นเลือดใหญ่สองหน้า (Dual-Use Geopolitical Arteries)** ที่สร้างความมั่งคั่งในยามสงบ แต่กลายเป็นจุดอ่อนร้ายแรงในยามวิกฤต:

1. **สงครามเงาใต้ทะเล (Covert Anchor-Dragging & Seabed Sabotage):**
   - ในภาวะตึงเครียด (`rel.score < 25` หรือสงครามตัวแทน/สงครามเต็มรูปแบบ) ฝ่ายข่าวกรองหรือกองทัพเรือของรัฐที่มีขีดความสามารถทางทะเล (`navalPower > 0` และไม่ไร้ทางออกทะเล) สามารถเลือกปฏิบัติการ **`COVERT_CABLE_SABOTAGE`** บนเส้นทาง `subseaCables` ที่พาดผ่านน่านน้ำเปิดหรือช่องแคบ (`CHK_RED_SEA_BAB`, `CHK_LUZON`, `CHK_MALACCA`, `GIUK_GAP`)
   - **Forensic Attribution Model (แก้ `OV_03` §3.3):** ทุกปฏิบัติการสร้างค่า `attributionConfidence` (`15..95`) คำนวณจาก `defender.intelCapability - attacker.covertStealth + navalProximityEvidence`
     - หาก `attributionConfidence < 50`: เกิดภาวะ **Grey-Zone Ambiguity** (สงสัยแต่ไม่มีหลักฐานชัด — ตลาดปั่นป่วน พันธมิตรลังเลไม่กล้าประกาศสงคราม แต่ยกระดับการลาดตระเวนทางเรือ)
     - หาก `attributionConfidence >= 70`: เปิดโปงผู้ลงมืออย่างเป็นทางการ ยิง `cable.sabotage_attributed` ➔ กระตุ้นการคว่ำบาตรร่วม, เพิ่ม `threatPerception += 22`, และอาจเป็น Casus Belli
2. **ผลกระทบลูกโซ่เมื่อเคเบิลใต้น้ำถูกตัด (`cable.corridor_severed`):**
   - **ภาคการเงินและอัตราแลกเปลี่ยน (`Phase 3`):** ความหน่วงระบบชำระเงินข้ามพรมแดนพุ่งสูง ลด `cb.currencyStability -= 6 ถึง 14 * financialTrafficWeight`, ดัน `bondYieldPct += 0.35–1.2%`, และลดปริมาณการค้าดิจิทัล/ฟินเทคของรัฐที่พึ่งพาเส้นนั้น (รัฐเกาะหรือรัฐที่มีเส้นทางสำรองน้อยจะโดนหนักกว่ารัฐที่มีสายเคเบิลหลายทิศทาง)
   - **ภาคการทหาร C2 และโดรนฝูง (`Phase 7`):** เครือข่ายสั่งการข้ามภูมิภาค/กองเรือ CSG และข่าวกรองดาวเทียม-ภาคพื้นดินถูกลดทอน (`c2CombatBonus` ลดลง `-6%` ถึง `-12%`) จนกว่าจะสลับไปใช้ช่องทางสำรองหรือซ่อมเสร็จ
   - **คอขวดเรือซ่อมเคเบิล (Cable Repair Ship Bottleneck):** การซ่อมเคเบิลใช้เวลาจริง `25–75 วัน` และหากเคเบิลอยู่ในเขตสงคราม (`chokepoint.status === 'Contested' | 'Closed'`) เรือซ่อมจะไม่เข้าพื้นที่จนกว่าจะมีรัฐส่งกองเรือคุ้มกัน (`repairEscortStateId`) ทำให้การคุ้มครองเรือซ่อมเคเบิลกลายเป็นภารกิจยุทธศาสตร์ใหม่ของกองทัพเรือ!
3. **การตัดสายส่งไฟฟ้าข้ามพรมแดนเป็นอาวุธ (`grid.interconnector_decoupled`):**
   - เมื่อรัฐผู้ส่งออกไฟฟ้า (`currentFlowGW > 0` ผ่าน `gridInterconnectors`) เกิดความขัดแย้งทางการทูตหรือสงครามกับรัฐผู้นำเข้า สามารถสั่ง **`DECOUPLED_POLITICAL`** ตัดการจ่ายไฟทันที
   - **แรงกระแทกสองด้าน:** รัฐผู้นำเข้าสูญเสีย `netImportGW` ฉับพลันจนอาจตกลงสู่ `BROWNOUT`/`BLACKOUT` ภายใน 1 ทิก (ทำลายกำลังการผลิต AI และสร้างความไม่สงบทางการเมือง) ขณะที่รัฐผู้ส่งออกต้องสูญเสียรายได้ค่าไฟ (`tariffRevenueAnnualB`) และเสี่ยงเกิดภาวะกำลังผลิตล้นระบบ/ความน่าเชื่อถือทางการค้าตกต่ำ (`trust -= 15` กับคู่ค้ารอบข้าง ทำให้รัฐอื่นเร่งลงทุนสร้างไฟฟ้าพึ่งพาตนเอง)

## 4. การบูรณาการกับ `WorldEventBus`, งบประมาณสมรรถนะ, เกราะความเป็นกลาง และ Observer UI

### 4.1 ตำแหน่งใน Single 9-Phase `stepDay` Pipeline (`DEV_06`) และสัญญา `WorldEventBus`

IDEA-05 ไม่ใช้ Monkey-Patching และไม่เพิ่ม Wrapper ชั้นที่ 17 แต่เสียบตรงเข้า **Single 9-Phase Pipeline** ของ `v3.0`:

| เฟส (`stepDay`) | งานของ IDEA-05 ที่ทำงานในเฟสนี้ | ความถี่ (Cadence) | สัญญาณที่ยิง/รับบน `WorldEventBus` |
| :---: | :--- | :---: | :--- |
| **P0 (Intake)** | รับ God-Sandbox Edits (`SMR/Fusion`, `Sever Cable`, `Control War`, `Grid Decouple`) พร้อมตั้ง Field TTL `+90 ticks` | เฉพาะเมื่อมี Edit | Emit: `sandbox.entity_edited` (`category: 'grid'\|'cable'\|'silicon'\|'cartel'`) |
| **P2 (Supply & Chokepoints)** | คำนวณ `powerGrids` (supply/demand/reserve margin/brownout), อัปเดต `gridInterconnectors` flow, อัปเดต `subseaCables` repair ETA และเชื่อมความเสียหายจาก `chokepoint.status_changed` | ทุก **15 วัน** (`t % 15 === 3`) + ทันทีเมื่อมี Event | Emit: `grid.brownout_started`, `grid.blackout_crisis`, `grid.interconnector_decoupled`, `cable.corridor_severed`, `cable.repaired` |
| **P3 (Macro & Companies)** | คำนวณ `aiProductivityDeltaPct` ➔ GDP, ค่าไฟแพง ➔ `cb.inflationPct`, เคเบิลขาด ➔ `cb.currencyStability`/`bondYieldPct`, ชำระค่า Swap & HVDC Tariff แบบอนุรักษ์ 1:1, ประเมินบริษัทขยาย `computeClusters` | ทุก **30 วัน** (`t % 30 === 6`) | Sub: `grid.*`, `cable.*`, `silicon.*`; Emit: `compute.cluster_expanded`, `silicon.smuggling_detected` |
| **P4 (Society & Disasters)** | อ่าน `disasterV240.active` (`DROUGHT`/`HEATWAVE`/`EARTHQUAKE`) ➔ อัปเดต `coolingWaterStress` และความเสี่ยงสายเคเบิลขาดจากแผ่นดินไหวใต้ทะเล | ทุก **15 วัน** / Event-Driven | Sub: `society.disaster_started` |
| **P6 (Politics & Unrest)** | แปลง `BROWNOUT`/`BLACKOUT` และค่าไฟแพงเข้าสู่ `pp.economicPressure`, `city.unrest`, Anti-Data-Center movement และคะแนนพรรคฝ่ายค้าน | ทุก **30 วัน** | Sub: `grid.brownout_started`, `grid.blackout_crisis` |
| **P7 (Diplomacy & War)** | AI เจรจา **Energy-for-Compute Swaps**, จัดตั้ง/ทบทวน `computeCartels` และ `siliconExportControls`, ตัดสินใจ `COVERT_CABLE_SABOTAGE` หรือ `DECOUPLED_POLITICAL`, ป้อน `c2CombatBonus` เข้า `executeTacticalBattle` | ทุก **30 วัน** (`t % 30 === 18`) | Emit: `compute.swap_signed`, `silicon.control_imposed`, `cable.sabotage_attributed`; Sub: `war.declared`, `war.city_captured` |
| **P8 (GC & Chronicle)** | โอน/ล้าง `computeClusters`/`gridInterconnectors`/`computeCartels` ผ่าน `retireOrTransferStateGraph` เมื่อรัฐดับสูญ/แยกตัว + เขียน Deep Chronicle แบบ Atomic | ทุก Tick (เมื่อมี Event) | Sub: `territory.state_extinct`, `territory.state_seceded` |

#### ตารางสัญญา Payload มาตรฐานเพิ่มเติม (`DomainSignals`)
- **`grid.brownout_started` / `grid.blackout_crisis`**: `{ stateId, reserveMarginPct, gridStatus, industrialTariffCentsKwh, computeThrottleFactor, cause }` ➔ `P2` (Throttle Clusters) ➔ `P3` (Inflation/GDP Hit) ➔ `P4` (Unrest/Politics) ➔ `P5` (Chronicle)
- **`compute.swap_signed`**: `{ cartelId, contractId, energyHostId, computeOwnerId, committedGW, sharedEFLOPS, annualFeeB }` ➔ `P1` (Lock GW & Fee Ledger) ➔ `P3` (Diplomatic Trust Boost) ➔ `P4` (Rival Threat Recalc) ➔ `P5` (Chronicle)
- **`silicon.control_imposed`**: `{ controlId, imposerIds, targetStateIds, restrictedNodes, severity, leakageRatePct, smugglingHubStateIds }` ➔ `P2` (Update `η_siliconMaint` & Export Attenuation) ➔ `P3` (Smuggling Hub Arbitrage Revenue + Indigenous R&D Shift) ➔ `P4` (Counter-Cartel Evaluation)
- **`cable.corridor_severed`**: `{ cableId, affectedStateIds, transitChokepointIds, integrityPct, damageCause, suspectedActorId, attributionConfidence, repairEtaTick }` ➔ `P2` (Recalc `fiberIntegrity` & C2 Penalty) ➔ `P3` (FX/Bond Yield Shock) ➔ `P4` (Naval Escort & Retaliation AI) ➔ `P5` (Chronicle)

### 4.2 งบประมาณสมรรถนะและหน่วยความจำ (`DEV_08` Hard Budget Compliance)

เพื่อให้ทำงานได้ลื่นไหลตลอด 20 ปี (`7,300 ticks`) ภายใต้เพดาน **`< 5.0 ms/tick`**, **V8 Heap `< 250 MB`**, และ **Save Size `< 3.0 MB` (Uncompressed) / `< 800 KB` (Gzipped)**:

| ตัวชี้วัดวิศวกรรม | งบประมาณของ IDEA-05 | กลไกทางวิศวกรรมที่บังคับใช้ |
| :--- | :---: | :--- |
| **Mean CPU Overhead** | **`<= 0.25 ms/tick`** | ประมวลผลแบบ Staggered Cadence (15 วัน / 30 วัน) ไม่รันลูปหนักรายวัน; เก็บโครงสร้าง O(1) ใน `world._idx` (`gridByStateId`, `clustersByStateId`, `cablesByStateId`, `interconnectorsByStateId`) แทน `.filter()` ซ้ำซ้อน |
| **Max Single-Tick Spike** | **`<= 1.8 ms`** (วันที่ `t % 30 === 6`) | 60 `powerGrids` + สูงสุด 240 `computeClusters` + 28 `subseaCables` + 65 `gridInterconnectors` = งานเชิงเส้น $O(N)$ ไม่เกิน 400 ออบเจกต์ (ห้าม Nested $O(S^2)$ ในการจับคู่ Swap — ใช้ Top-K Pre-Sorted Energy Surplus List ขนาด 12 รัฐ) |
| **Serialized Save Footprint** | **`<= 110 KB` UTF-8 (`<= 26 KB` Gzip)** | เก็บเฉพาะ Scalar + ID Arrays; `gridIncidentLog` เป็น Ring Buffer แข็งไม่เกิน 80 รายการ; ลบ `siliconExportControls` ที่หมดอายุและ `computeCartels` ที่แตกสลายทิ้งทันทีใน Phase 8 |
| **Memory Leak Slope (Y2→Y20)** | **`0.0 MB/ปี`** | Hard Caps: `computeClusters <= 240` (รวมคลัสเตอร์ขนาดเล็กในเมืองเดียวกันเป็น Super-Cluster แทนการสร้างเรคคอร์ดใหม่ไม่รู้จบ), `computeCartels <= 16`, `siliconExportControls <= 48` |

### 4.3 เกราะป้องกันความเป็นกลาง 100% (Strict Neutrality & Anti-Bias Guardrails)
1. **Zero Country-ID Branching:** ห้ามมีเงื่อนไข `if (st.id === 'US' || st.id === 'CN' || st.id === 'TW' || st.id === 'TH')` ในสูตรการตั้ง Cartel, การคว่ำบาตรซิลิคอน, การเลือก Smuggling Hub, หรือการก่อวินาศกรรมเคเบิล ทุกอย่างตัดสินจากค่าสถานะ (`siliconCap`, `reserveMarginPct`, `threatPerception`, `rel.score`, `isLandlocked`) เท่านั้น
2. **Deterministic Order-Independent Iteration:** การจับคู่ Energy-for-Compute Swap และการเลือก Smuggling Hub ต้องจัดเรียงผู้สมัครด้วยคะแนนทางเศรษฐกิจ/ภูมิรัฐศาสตร์จริง แล้ว Tie-Break ด้วย Seeded PRNG (`rng`) ห้ามใช้ลำดับ `Object.keys(world.states)[0]` (`'TH'`) เด็ดขาด (`OV_10` §2.4)
3. **Symmetry of Chokepoint Power:** ทั้งฝ่ายผู้ควบคุมลิโธกราฟี ฝ่ายผู้ควบคุมแร่หายาก ฝ่ายผู้ควบคุมไฟฟ้าฐาน และฝ่ายผู้ควบคุมช่องแคบเคเบิลใต้น้ำ ต่างมี **จุดแข็งและต้นทุนโต้กลับที่สมมาตรกัน** ไม่มีค่ายใดไร้เทียมทานแบบทางเดียว

### 4.4 มุมมองสำหรับผู้สังเกตการณ์ภาษาไทย (Pure Observer UI Views)

ออกแบบหน้าจอหลัก 3 มุมมองที่อ่านข้อมูลแบบ Pure Read-Only (`DEV_06` §1.1 ข้อ 5 — ห้าม Mutate `world` ระหว่างเรนเดอร์) และแสดงผลภาษาไทยชัดเจน 100%:

1. **แผนที่ซ้อนทับโครงข่ายพลังงานและเคเบิลใต้น้ำโลก (Global Power & Subsea Cable Map Overlay):**
   - **ชั้นพลังงานไฟฟ้า (Power Grid Heatmap):** ระบายสีรัฐตาม `gridStatus` (เขียวเข้ม = ไฟฟ้าฐานเกินดุลพร้อมส่งออก, ฟ้า = สมดุล, อำพัน = โครงข่ายตึงตัว, ส้มกระพริบ = ไฟตกเป็นช่วง `BROWNOUT`, แดง = วิกฤตไฟดับ `BLACKOUT`) พร้อมลูกศรทิศทางการไหลของสายส่ง **HVDC ข้ามพรมแดน** (แสดงขนาด `GW` และเส้นประสีแดงเมื่อถูก `DECOUPLED_POLITICAL`)
   - **ชั้นเคเบิลใต้น้ำและคลัสเตอร์ AI (Subsea Fiber & Compute Nodes):** วาดเส้นเคเบิลใต้น้ำ 18–28 เส้นหลักด้วยความหนาตาม `capacityTbps` (ฟ้าเรืองแสง = ปกติ, เหลือง = เสียหายบางส่วน, แดงขาดท่อน + ไอคอนสมอเรือ/เรือซ่อมพร้อมตัวเลขนับถอยหลังวันซ่อมเมื่อ `SEVERED`/`UNDER_REPAIR`) และปักหมุดจุดเรืองแสงตามเมืองที่ตั้ง `computeClusters` (แสดงป้าย "โฮสต์ให้ต่างชาติ" เมื่อเป็นสัญญา Swap)
2. **ตารางจัดอันดับอธิปไตยการประมวลผลโลก (Sovereign Compute League Table):**
   - ตารางเรียงลำดับได้ครบทั้ง 60+ รัฐ แสดง 6 คอลัมน์หลัก: **(1) อันดับและรัฐ**, **(2) พลังประมวลผลใช้งานจริง (`effectiveEFLOPS`)** พร้อมแถบสีแสดงส่วนที่ถูกตัดทอนจากไฟ/ชิป/เคเบิล, **(3) กำลังสำรองไฟฟ้าฐาน (`reserveMarginPct` & `GW`)**, **(4) ดัชนีพึ่งพาตนเองซิลิคอน (`Mineral / Litho / Fab` 0–5)**, **(5) ความทนทานเคเบิลใต้น้ำ (`sovereignCloudResilience %`)**, และ **(6) พันธมิตร Compute Cartel / สัญญา Swap ที่สังกัด**
3. **แฟ้มวิกฤตโครงข่ายไฟฟ้าและเหตุเคเบิลใต้น้ำ (Grid Crisis & Cable Incident Dossiers):**
   - เปิดอ่านได้จากแถบพงศาวดาร (`Deep Chronicle`) หรือคลิกบนเส้นเคเบิล/รัฐที่กำลังวิกฤต แสดงโครงสร้าง 4 ส่วนแบบครบวงจร:
     - **หัวข้อและสถานะวิกฤต:** เช่น *"วิกฤตสายเคเบิลใต้น้ำทะเลแดงขาดสะบั้น — แบนด์วิดท์ยุโรป-เอเชียหาย 62%"* หรือ *"ภาวะไฟตกเรื้อรังในเขตศูนย์ข้อมูล — ค่าไฟอุตสาหกรรมพุ่ง 24.8 เซนต์/kWh"*
     - **รายงานนิติวิทยาศาสตร์และการระบุตัวผู้ก่อเหตุ (Forensic Attribution):** แสดงระดับความมั่นใจ (`attributionConfidence %`), รัฐต้องสงสัย, และสถานะเรือซ่อมเคเบิล/กองเรือคุ้มกัน
     - **ห่วงโซ่ผลกระทบข้ามระบบ (Domino Impact Trace):** แสดงตัวเลขจริงที่กระทบ `cb.currencyStability`, `bondYieldPct`, `inflationPct`, โบนัส C2 ทางทหาร, และรายชื่อบริษัท/รัฐที่ได้รับผลกระทบ
     - **ปฏิกิริยาทางการเมืองและการทูต:** แสดงมาตรการคว่ำบาตรซิลิคอนตอบโต้, ร่างกฎหมายจำกัดศูนย์ข้อมูล, หรือสัญญา Swap ฉุกเฉินที่เกิดขึ้นตามมา

## 5. เครื่องมือทดลองใน God-Sandbox (Edit-Only Experiment Hooks) และ CI Probes

ทุกคำสั่งทดลองใน God-Sandbox ของ IDEA-05 ทำงานแบบ **Edit-Only** ผ่าน `applyPlayerEditCascade` ➔ ยิง `sandbox.entity_edited` เข้า `WorldEventBus` เพื่อล้างแคช, ตั้ง Field-Level TTL (`+90 ticks`), และกระตุ้นให้ AI ทั่วโลกประเมินสถานการณ์ใหม่ทันทีโดยไม่บังคับผลลัพธ์ปลายทาง:

| ชื่อการทดลอง (God-Sandbox Hook) | พารามิเตอร์ที่ผู้เล่นปรับได้ใน Edit Hub | ปฏิกิริยาลูกโซ่แบบออร์แกนิกที่คาดหวังให้สังเกตการณ์ |
| :--- | :--- | :--- |
| **1. SMR / Fusion Breakthrough Injection** (มอบเทคโนโลยีเตาปฏิกรณ์ SMR/ฟิวชัน) | เลือกรัฐเป้าหมาย (เช่น รัฐขนาดเล็กที่ขาดพลังงาน), เพิ่ม `capacityGW.smrFusion` (+15 ถึง +80 GW) หรือปลดล็อกต้นทุนสร้าง SMR ต่ำ | ค่าไฟอุตสาหกรรมรัฐนั้นดิ่งลงทันที ➔ `reserveMarginPct` พุ่งเกินดุล ➔ มหาอำนาจชิปและบริษัทเทคทั่วโลกแห่ยื่นข้อเสนอ **Energy-for-Compute Swap** ➔ รัฐเล็กกลายเป็นศูนย์กลาง AI โลก มีรายได้ FX พุ่ง และดึงดูดการแย่งชิงอิทธิพลทางการทูต |
| **2. Subsea Cable Corridor Severance** (ตัดสายเคเบิลใต้น้ำยุทธศาสตร์) | เลือก `subseaCableId` (เช่น ทะเลแดง, ลูซอน, ข้ามแอตแลนติก), ตั้ง `integrityPct = 0`, เลือก `damageCause` (`NATURAL_QUAKE` vs `COVERT_SABOTAGE`) และตั้ง `suspectedActorId` + `attributionConfidence` | ประเทศที่พึ่งพาเส้นนั้นเผชิญแรงกระแทกค่าเงินและ Bond Yield ทันที ➔ เครือข่าย C2/โดรนลดประสิทธิภาพ ➔ หากตั้ง `attributionConfidence >= 70` รัฐผู้เสียหายและพันธมิตรจะคว่ำบาตร/ส่งกองเรือคุ้มกันเรือซ่อมเคเบิลและยกระดับความตึงเครียดทางทะเล |
| **3. Global Silicon Export-Control War** (จุดชนวนสงครามควบคุมชิปและแร่) | สร้างหรือปรับ `SiliconExportControlV3` เลือกกลุ่มผู้ควบคุม, รัฐเป้าหมาย, ข้อต่อที่ถูกตัด (`LITHOGRAPHY`, `FOUNDRY_HBM`, `MINERAL_REFINING`), และ `severity = 1..3` | รัฐเป้าหมายถูกกด `η_siliconMaint` ➔ แตกแขนงเป็น 3 เส้นทางพร้อมกัน: ก่อตั้ง `SOVEREIGN_COUNTER_CARTEL` ตอบโต้ด้วยแร่หายาก, เกิด **Smuggling Hubs** ในประเทศที่สามรับกำไรส่วนต่างตลาดมืด, และทุ่มงบ R&D ดัน `indigenousRnDProgress` จนเกิดการเปลี่ยนขั้วเทคโนโลยีในอีก 4–7 ปีข้างหน้า |
| **4. Cross-Border Grid Decoupling / Cooling Drought** (ตัดสายส่งไฟข้ามพรมแดน หรือจำลองภัยแล้งน้ำหล่อเย็น) | สลับ `gridInterconnectors[id].status = 'DECOUPLED_POLITICAL'` หรือปรับ `coolingWaterStress = 95` บนรัฐที่มี Data Center หนาแน่น | รัฐผู้นำเข้าไฟตกลงสู่ `BROWNOUT`/`BLACKOUT` ภายใน 1 รอบ ➔ ค่าไฟและเงินเฟ้อพุ่ง ➔ เกิดการประท้วงต้านศูนย์ข้อมูล ➔ สะเทือนคะแนนนิยมรัฐบาลและผลเลือกตั้งใน `partyV260` |
| **5. Sovereign Compute Cartel Architect** (ปรับโครงสร้างพันธมิตรพลังงาน-ชิป) | เพิ่ม/ถอดสมาชิก `ComputeCartelV3` หรือแก้ไข `swapContracts` (`committedGW`, `sharedEFLOPS`) พร้อมตั้ง `playerEdited: true` | ทดสอบฉากทัศน์สมมติ เช่น การจับมือข้ามขั้วระหว่างรัฐพลังงานอ่าวอาหรับ/นอร์ดิกกับรัฐผู้ผลิตชิปเอเชียตะวันออก โดยดูผลกระทบต่อดุลอำนาจ AI และปฏิกิริยาของขั้วเดิม |

### 5.1 ชุดทดสอบอัตโนมัติระดับ CI Gate สำหรับ IDEA-05 (3 Mandatory E2E Probes)
ก่อนผนวก IDEA-05 เข้าสู่ `v3.0+` สคริปต์ CI (`test_idea05_compute_grid_e2e.js`) ต้องรันผ่าน `stepDay` จริง 365–1,825 วัน โดยผ่านเกณฑ์ครบทั้ง 3 Probes:
1. **Probe C1 (Power-Grid & Swap Conservation 365 วัน):** เมื่อเสก `+40 GW` SMR ให้รัฐขนาดเล็กที่เป็นกลาง ต้องเกิดสัญญา `compute.swap_signed` อย่างน้อย 1 ฉบับภายใน 180 วัน โดยยอดโอน `annualFeeB / 12` หักจาก `computeOwnerId.treasuryB` และบวกเข้า `energyHostId.treasuryB` ตรงกัน `1:1` (Drift `= $0.00B`) ขณะที่รัฐที่ขยาย AI เกินกำลังไฟฟ้าต้องเข้าสู่ `BROWNOUT` และเพิ่ม `pp.economicPressure > +6` จริง
2. **Probe C2 (Silicon Control, Smuggling Neutrality & Counter-Cartel 1,095 วัน):** เมื่อจุดชนวน `severity = 3` ตัด `LITHOGRAPHY` ใส่รัฐมหาอำนาจ ต้องไม่เลือกศัตรูของเป้าหมายหรือสมาชิกบล็อกเป็น `smugglingHubStateIds` (`0` บั๊กแบบ Evasion Hub เดิม), `indigenousRnDProgress` ต้องเพิ่มขึ้นตามงบวิจัยจริง, และฝั่งผู้ควบคุมต้องรับผลกระทบยอดส่งออกบริษัทชิปอย่างมีสัดส่วน
3. **Probe C3 (Subsea Cable Severance, Attribution & Performance Gate 365 วัน):** เมื่อตัดเคเบิลหลักด้วย `COVERT_SABOTAGE` (`attributionConfidence = 85`) ค่า `cb.currencyStability` ของรัฐปลายทางต้องลดลงอย่างมีนัยสำคัญ, `repairEtaTick` นับถอยหลังจนฟื้นฟูหลังมีเรือคุ้มกัน, การรวมชาติ/แยกตัวทิ้ง `0` Dangling Refs ในทั้ง 6 ตาราง, และ Mean Overhead ของ IDEA-05 ต้อง **`<= 0.25 ms/tick`** พร้อม Bit-Exact Save/Load Determinism 100%
