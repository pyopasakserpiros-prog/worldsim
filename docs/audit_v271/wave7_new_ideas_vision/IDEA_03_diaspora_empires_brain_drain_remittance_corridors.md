# IDEA-03 — พิมพ์เขียวระบบโลกมีชีวิต v3.0+: จักรวรรดิพลัดถิ่น ภาวะสมองไหล และเครือข่ายเงินโอนข้ามชาติ (Diaspora Networks, Talent Poaching & Remittance Geopolitics)

**รหัสเอกสาร:** `IDEA-03` (Wave 7 — New Living-World Vision & Implementation Blueprint)  
**ผู้จัดทำ:** Lead Systems Designer `IDEA-03`  
**ระบบเป้าหมาย:** World 2026 `v3.0+` (ต่อยอดบนสถาปัตยกรรม Unified Schema v3 และ `WorldEventBus` — โหมด Read-Only Reference ห้ามแก้ไขไฟล์ใดๆ ใน `world2026_dev/`)  
**เอกสารอ้างอิงหลัก:** `OV_05_holistic_society_npc_houses_entrepreneurs.md`, `OV_02_holistic_macro_economy_finance.md`, `DEV_06_unified_domino_event_bus_spec.md`, `DEV_03_unified_schema_saveload_v3.md`, `DEV_08_performance_memory_budget_guide.md`  
**ปรัชญาการออกแบบขั้นเด็ดขาด (Non-Negotiable Invariants):**
1. **100% Organic & Natural Emergence:** การอพยพของหัวกะทิ การก่อตัวของชุมชนพลัดถิ่น การโอนเงินกลับบ้าน และการคืนถิ่นของผู้ก่อตั้ง ต้องถือกำเนิดจากแรงผลัก-แรงดึงเชิงโครงสร้างจริง (ส่วนต่างรายได้ ความปลอดภัย คุณภาพธรรมาภิบาล ระบบนิเวศ R&D และนโยบายวีซ่า) **ห้ามมีสคริปต์คลื่นอพยพตายตัวหรืออีเวนต์บังคับ**
2. **100% Strict Neutrality:** ไม่มีรัฐใดถูกฮาร์ดโค้ดให้เป็น "แม่เหล็กดูดสมอง" หรือ "รัฐสมองไหล" ถาวร รัฐใดก็ตามจากทั้ง 60+ รัฐสามารถกลายเป็นศูนย์กลางนวัตกรรมโลกหรือเผชิญภาวะสมองไหลได้เท่าเทียมกันตามเงื่อนไขที่วิวัฒนาการจริงในโลกจำลอง
3. **Pure Observer + God-Sandbox Edit-Only:** โลกดำเนินไปเองโดยสมบูรณ์ 100% ผ่าน AI ของรัฐ ธนาคารกลาง บริษัท และ NPC ผู้เล่นสวมบทบาทผู้สังเกตการณ์ หรือใช้ God-Sandbox Edit Hub ปรับเงื่อนไขเชิงโครงสร้าง (เช่น เปิดวีซ่าดึงดูดหัวกะทิ แช่แข็งเส้นทางเงินโอน หรือเร่งการปฏิรูป) แล้วเฝ้าดูห่วงโซ่โดมิโนที่ตอบสนองอย่างสมมาตรผ่าน `WorldEventBus`

## 1. ก้าวข้าม "ตัวนับผู้ลี้ภัย": ทำไมทุนมนุษย์ ชุมชนพลัดถิ่น และเส้นทางเงินโอนจึงเป็นเครื่องยนต์ภูมิรัฐศาสตร์ที่ขาดหายไป (Beyond Simple Refugee Counters)

ในเกมวางแผนภูมิรัฐศาสตร์ (Grand-Strategy & World Simulators) ส่วนใหญ่ รวมถึงฐานเดิมของ World 2026 `v2.7.1` ที่ถูกวิเคราะห์ใน `OV_05` และ `OV_02` การเคลื่อนย้ายมนุษย์ถูกมองเพียงมิติเดียวคือ **"ผู้ลี้ภัยจากสงครามและภัยพิบัติ" (`refugeeV230`)** ซึ่งเป็นตัวเลขแบบตั้งรับ (Reactive Counter) ที่แยกขาดจากเศรษฐกิจมหภาคและนวัตกรรม ยิ่งไปกว่านั้นใน `v2.7.1` ระบบดังกล่าวยังมีช่องโหว่เชิงโครงสร้าง 4 ประการที่บั่นทอนความสมจริง:

1. **การเคลื่อนย้ายมนุษย์ไม่เคยส่งผลต่อทุนมนุษย์และนวัตกรรม:** ดังที่ `OV_02` ชี้ไว้ การลดประชากรในรัฐหนึ่งถึง `-99%` ทำให้ GDP และคลังเปลี่ยน `$0.0000B` และเส้นทางชีวิต `EMIGRATE` ใน `youthV270` (`OV_05`) ถูก `.find()` ดูด 100% ไปลงที่รัฐลำดับ 0 (`'TH'`) โดยไม่สร้างเครือข่ายชุมชน ไม่เชื่อมกับภาคเอกชน และไม่ส่งเงินกลับประเทศ
2. **ละเมิดกฎอนุรักษ์ประชากรและสร้างเครื่องพิมพ์เงินเทียม:** ผู้ลี้ภัยสงคราม `55%` สูญสลายถาวรใน `displacedInternalM` ขณะที่ `runMigrationPolicyReviewV230` ปั๊ม GDP ทบต้นให้รัฐเจ้าบ้านไม่หยุดโดยไม่หักคืนเมื่อกลับประเทศ (`OV_05` ส่วนที่ 3.1 และ 3.3)
3. **ไร้กระแสทุนข้ามชาติจากแรงงานและหัวกะทิ (Zero Remittance & FX Link):** ในโลกจริงปี 2026 เงินโอนข้ามชาติจากแรงงานและชุมชนพลัดถิ่นทั่วโลกมีมูลค่าสูงกว่า **\$850–\$900 พันล้านดอลลาร์ต่อปี** — ใหญ่กว่าเงินช่วยเหลือเพื่อการพัฒนาอย่างเป็นทางการ (ODA) กว่า 3 เท่า และในหลายประเทศคิดเป็น **5%–35% ของ GDP** เป็นเส้นเลือดใหญ่ที่พยุงทุนสำรองระหว่างประเทศ (`fxReservesB`) และค่าเงิน (`exchangeRateIndex`) ยามเกิดวิกฤต
4. **มองข้าม "อำนาจอ่อนและอำนาจต่อรองของจักรวรรดิพลัดถิ่น" (Diaspora Geopolitics):** ในโลกจริง ชุมชนพลัดถิ่นไม่ได้เป็นเพียงแรงงานในต่างแดน แต่เป็น **กลุ่มล็อบบี้ในสภาประเทศเจ้าบ้าน** (ผลักดันการคว่ำบาตร การค้า หรือความช่วยเหลือทางทหาร), เป็น **ท่อน้ำเลี้ยงขบวนการปฏิรูปและฝ่ายค้านพลัดถิ่น**, เป็น **จุดอ่อนทางภูมิรัฐศาสตร์เมื่อเส้นทางเงินโอนถูกใช้เป็นอาวุธ (Remittance Weaponization)** และเป็น **เมล็ดพันธุ์ของปาฏิหาริย์ทางเศรษฐกิจเมื่อ "ผู้ก่อตั้งคืนถิ่น" (Boomerang Founders)** นำทุน เทคโนโลยี และเครือข่ายตลาดโลกกลับมาก่อร่างสร้างอุตสาหกรรมในบ้านเกิด (เช่น ปรากฏการณ์ที่เคยเกิดกับไต้หวัน เกาหลีใต้ ไอร์แลนด์ เอสโตเนีย หรืออินเดียในโลกจริง — ซึ่งใน World 2026 v3.0+ สามารถเกิดขึ้นแบบออร์แกนิกกับ *รัฐใดก็ได้ในโลก*)

**IDEA-03** จึงยกระดับการเคลื่อนย้ายมนุษย์จากการเป็นเพียง "ผลข้างเคียงของสงคราม" ให้กลายเป็น **เครื่องยนต์หลักด้านภูมิเศรษฐศาสตร์และภูมิรัฐศาสตร์ระดับโลก (Geo-Economic Human Capital Engine)** ที่ผสานระบบประชากร เมือง เยาวชน `youthV270` ผู้ประกอบการ 16 เซกเตอร์ ธนาคารกลาง หนี้สาธารณะ พรรคการเมือง `partyV260` ขบวนการใต้ดิน และการทูตเข้าเป็นผืนผ้าเดียวกันอย่างไร้รอยต่อ

## 2. โครงสร้างข้อมูลหลักและฟิลด์มาตรฐาน Unified Schema v3 (Core Data Model & Unified Schema v3 Fields)

ตามกฎเหล็กของ `DEV-03` (**One Concept = One Canonical Key**, ID-Only References, Zero Object Duplication) และข้อจำกัดหน่วยความจำของ `DEV-08` ระบบทั้งหมดถูกบรรจุไว้ใต้โหนดกลาง **`world.diasporaV300`** และฟิลด์ขยายระดับรัฐ/NPC ดังนี้

### 2.1 สัญญาโครงสร้างข้อมูล TypeScript / JSDoc (`schema_v3_diaspora.d.ts`)

```ts
/** นโยบายวีซ่าและการดึงดูดทุนมนุษย์ประจำรัฐ (เก็บบน State: st.visaPolicyV300) */
export type VisaStanceV300 =
  | 'FAST_TRACK_TALENT'   // เปิดประตูเร่งด่วนสำหรับวิศวกร แพทย์ นักวิจัย ผู้ก่อตั้ง (ดึงดูดสูงมาก แต่เพิ่มแรงเสียดทานเจ้าภาพหากปรับตัวไม่ทัน)
  | 'POINTS_BASED'        // คัดกรองตามทักษะและสายอาชีพที่ขาดแคลนจาก needsV270 (สมดุลสูงสุด)
  | 'BALANCED'            // เปิดรับปกติทั้งแรงงานทั่วไปและผู้เชี่ยวชาญ
  | 'SELECTIVE_QUOTA'     // จำกัดโควตาเข้มงวด รับเฉพาะสาขาวิกฤต
  | 'CLOSED_RESTRICTIVE'; // ปิดพรมแดนแรงงาน/หัวกะทิ ลดแรงเสียดทานภายในแต่เสียโอกาสรับทุนมนุษย์

export interface StateVisaPolicyV300 {
  stance: VisaStanceV300;
  opennessScore: number;             // 0..100 (คำนวณ/ซิงก์จาก stance + กฎหมาย enactedLawIds)
  prioritySectors: string[];         // สูงสุด 3 เซกเตอร์จาก 16 เซกเตอร์ของ v2.7.0 ที่เปิด Fast-Track
  dualCitizenshipAllowed: boolean;   // อนุญาตถือสองสัญชาติ (เพิ่มอัตรา Remittance และ Boomerang Return)
  returneeTaxHolidayPct: number;     // 0..100 สิทธิประโยชน์ดึงคนเก่งคืนถิ่น (เช่น ยกเว้นภาษี 5 ปี)
  remittanceOutflowTaxPct: number;   // 0..40 ภาษีเงินโอนออกทั่วไป (0 = เสรี, >10 = กดดันเส้นทางเงินโอน)
  lastReviewedTick: number;
}

/** ชุมชนพลัดถิ่นระดับทวิภาคี (เก็บบน world.diasporaV300.communities[commId]) */
/** commId รูปแบบมาตรฐาน: `DIA_${originStateId}_${hostStateId}` */
export interface DiasporaCommunityV300 {
  id: string;                        // e.g. 'DIA_VN_JP' (Canonical Key)
  originStateId: string;
  hostStateId: string;
  primaryHostCityId: string;         // เมืองศูนย์กลางชุมชนในรัฐเจ้าบ้าน (ID-Only)
  popM: number;                      // ประชากรพลัดถิ่นรวม (หน่วยล้านคน, อนุรักษ์ 100% จาก originCity -> hostCity)
  highSkillShare: number;            // 0..1 สัดส่วนแรงงานทักษะสูง (วิศวกร แพทย์ นักวิจัย ผู้ประกอบการ)
  avgWealthIndex: number;            // 0..100 ระดับความมั่งคั่งเฉลี่ยของชุมชน
  integrationPct: number;            // 0..100 ระดับการกลมกลืนในสังคมเจ้าบ้าน
  originAttachmentPct: number;       // 0..100 ความผูกพันต่อประเทศต้นทาง (ลดลงช้าๆ ข้ามรุ่น เว้นแต่มี Dual Citizenship/วิกฤต)
  politicalAlignment: 'PRO_ORIGIN_GOV' | 'REFORMIST' | 'DISSIDENT' | 'APOLITICAL';
  lobbyPowerScore: number;           // 0..100 อิทธิพลทางการเมืองในสภารัฐเจ้าบ้าน
  alignedHostPartyId: string | null; // ID พรรคในรัฐเจ้าบ้านที่ชุมชนมีอิทธิพล (partyV260)
  notableNpcIds: string[];           // IDs ของ NPC/ผู้ก่อตั้ง/นักวิชาการพลัดถิ่น (Cap <= 12 ต่อชุมชน)
  formedTick: number;
  lastUpdatedTick: number;
}

/** เส้นทางเคลื่อนย้ายทุนมนุษย์ทวิภาคี (เก็บบน world.diasporaV300.corridors[corrId]) */
/** corrId รูปแบบมาตรฐาน: `CORR_${originStateId}_${hostStateId}` */
export interface TalentMigrationCorridorV300 {
  id: string;                        // e.g. 'CORR_AR_ES'
  originStateId: string;
  hostStateId: string;
  status: 'OPEN' | 'RESTRICTED' | 'TAXED' | 'FROZEN' | 'SEVERED';
  utilityDifferential: number;       // -100..+100 แรงดึงสุทธิ (บวก = ไหลจาก origin -> host, ลบ = ไหลย้อนกลับ)
  monthlySkilledFlowK: number;       // จำนวนผู้มีทักษะสูงที่ย้ายต่อเดือน (หน่วยพันคน)
  monthlyGeneralFlowK: number;       // จำนวนแรงงานทั่วไปที่ย้ายต่อเดือน (หน่วยพันคน)
  cumulativeBrainDrainK: number;     // ยอดสะสมทักษะสูงที่ไหลออกผ่านเส้นทางนี้
  corridorFriction: number;          // 0..100 อุปสรรค (วีซ่า ระยะทาง สงคราม คว่ำบาตร)
  bilateralTaxPct: number;           // 0..50 ภาษีเฉพาะเส้นทาง (สูงกว่าหรือเท่ากับ remittanceOutflowTaxPct)
  weaponizedByHost: boolean;         // true เมื่อรัฐเจ้าบ้านจงใจเก็บภาษีหนัก/แช่แข็งเพื่อกดดันต้นทาง
  weaponizedSinceTick: number | null;
  shadowRerouteShare: number;        // 0..0.65 สัดส่วนเงินที่เล็ดลอดผ่านช่องทางนอกระบบ (Hawala/Crypto/Third-Hub)
  shadowHubStateId: string | null;   // รัฐตัวกลางที่เป็นทางผ่านเมื่อถูกแช่แข็ง (Organic Neutral Hub)
  isInnovationBridge: boolean;       // true เมื่อมี Boomerang Founders >= 2 คนเชื่อมต่อสองฝั่ง
}

/** กระแสเงินโอนข้ามชาติและการเงิน (เก็บบน world.diasporaV300.remittances[corrId]) */
export interface RemittanceFlowV300 {
  corridorId: string;                // อ้างอิง 1-to-1 กับ TalentMigrationCorridorV300
  originStateId: string;
  hostStateId: string;
  monthlyGrossB: number;             // ยอดเงินโอนรวมต่อเดือน ($B)
  monthlyFormalNetB: number;         // ยอดเข้าถึงระบบธนาคารต้นทางจริงหลังหักค่าธรรมเนียมและภาษี ($B)
  monthlyShadowNetB: number;         // ยอดเข้าถึงต้นทางผ่านช่องทางนอกระบบหลังหักส่วนต่าง ($B)
  monthlyHostTaxRevB: number;        // รายได้ภาษีที่รัฐเจ้าบ้านเก็บได้จากเส้นทางนี้ ($B)
  annualizedFlowB: number;           // ยอดสะสม 12 เดือนล่าสุด ($B) สำหรับ UI & Risk Scoring
  originGdpSharePct: number;         // สัดส่วนเงินโอนเส้นทางนี้ต่อ GDP รัฐต้นทาง (%)
  lastSettledTick: number;
}

/** ผู้ก่อตั้งคืนถิ่นและหัวกะทิผู้สร้างปาฏิหาริย์ (เก็บบน world.diasporaV300.boomerangFounders[npcId]) */
export interface BoomerangFounderRecordV300 {
  npcId: string;                     // ID ของ NPC จริงใน world.npcs
  originStateId: string;
  hostStateId: string;
  emigratedTick: number;
  returnedTick: number | null;       // null = ยังอยู่ต่างแดนแต่กำลังจับตาโอกาสกลับบ้าน
  sectorId: string;                  // 1 ใน 16 เซกเตอร์ของ v2.7.0
  abroadYears: number;
  accumulatedCapitalM: number;       // ทุนสะสมที่สร้างในต่างแดน ($M) — อนุรักษ์เมื่อโอนกลับ
  techTransferScore: number;         // 0..100 ความรู้/สิทธิบัตร/เครือข่ายเทคโนโลยีที่นำติดตัวมาด้วย
  foundedCompanyId: string | null;   // บริษัทที่ก่อตั้งหลังคืนถิ่น (เชื่อม world.companies)
  mentoredYouthCount: number;        // จำนวนเยาวชน youthV270 ที่ได้รับการบ่มเพาะ
  status: 'ABROAD_BUILDING' | 'EVALUATING_RETURN' | 'RETURNED_ACTIVE' | 'BRIDGE_MENTOR' | 'RETIRED';
}

/** โหนดรากใน world (world.diasporaV300) */
export interface WorldDiasporaStateV300 {
  version: 3;
  communities: Record<string, DiasporaCommunityV300>;      // Hard Cap: 240
  corridors: Record<string, TalentMigrationCorridorV300>;   // Hard Cap: 180
  remittances: Record<string, RemittanceFlowV300>;          // 1-to-1 กับ active corridors
  boomerangFounders: Record<string, BoomerangFounderRecordV300>; // Hard Cap: 120
  stateMetrics: Record<string, {
    netBrainDrainIndex: number;      // -100 (สมองไหลรุนแรง) .. +100 (แม่เหล็กดูดสมอง)
    remittanceInflowAnnualB: number;
    remittanceOutflowAnnualB: number;
    remittanceGdpDependencyPct: number;
    remittanceShockActive: boolean;
    activeBoomerangCount: number;
    innovationBridgeCount: number;
  }>;
  recentEventsRing: Array<{          // Ring Buffer Cap: 64 (ประหยัดเซฟตาม DEV-08)
    tick: number;
    type: 'CORRIDOR_SURGE' | 'CORRIDOR_WEAPONIZED' | 'LOBBY_WIN' | 'BOOMERANG_MIRACLE';
    originStateId: string;
    hostStateId: string;
    npcId?: string;
    valueB?: number;
  }>;
}
```

### 2.2 การเชื่อมต่อกับฟิลด์ Canonical เดิมของ `v3.0` (`DEV-03`) และกฎอนุรักษ์ 100%

เพื่อไม่ให้เกิดปัญหา Schema Drift หรือ Money/Population Printers ซ้ำรอย `v2.7.1` ระบบ `IDEA-03` บังคับใช้ **2 กฎอนุรักษ์ขั้นเด็ดขาด**:

1. **Population Conservation Law (กฎอนุรักษ์ประชากร):** ทุกครั้งที่มีการย้ายถิ่น $\Delta P$ (หน่วยล้านคน) จากรัฐต้นทาง $O$ ไปยังรัฐเจ้าบ้าน $H$ ใน `Phase 4`:
   - ต้องหัก $\Delta P$ ออกจากเมืองจริงที่มีแรงผลักสูงสุดของ $O$ (`originCity.popM -= deltaP`, ห้ามหักจนต่ำกว่าพื้นเมือง `0.05M`)
   - ต้องบวก $\Delta P$ เข้าเมืองศูนย์กลางชุมชนของ $H$ (`hostCity.popM += deltaP`) และบวกเข้า `comm.popM += deltaP`
   - เมื่อเกิดการคืนถิ่น (Return Migration / Boomerang Wave) ต้องหักจาก `hostCity.popM` และ `comm.popM` แล้วบวกคืนเข้า `originCity.popM` ในจำนวนเท่ากันทุกทศนิยม ผลรวมประชากรโลกต้องคลาดเคลื่อน **`0.0000M`**
2. **FX & Capital Accounting Identity (กฎอนุรักษ์เงินตราและทุน):**
   - เงินโอนข้ามชาติ `monthlyGrossB` ห้ามเสกจากความว่างเปล่า แต่คำนวณจากสัดส่วนรายได้จริงของชุมชนพลัดถิ่นในรัฐเจ้าบ้าน (ผูกกับ `host.gdpPerCapitaK` และถูกจำกัดเพดานไม่เกิน `0.18%` ของ GDP รัฐเจ้าบ้านต่อเดือน) เมื่อโอนออก:
     - `host.centralBank.fxReservesB` รับแรงไหลออกสุทธิ (ชดเชยบางส่วนด้วยผลิตภาพแรงงานพลัดถิ่นที่สร้างให้ `host.gdpB` แบบ Non-Compounding Flow)
     - `host.treasuryB += monthlyHostTaxRevB` (เฉพาะส่วนภาษีที่จัดเก็บจริง)
     - `origin.centralBank.fxReservesB += monthlyFormalNetB * 0.65` (ส่วนที่เข้าสู่ระบบธนาคารกลางเพื่อเสริมทุนสำรอง ส่วนที่เหลือ `0.35` + `monthlyShadowNetB` ไหลตรงสู่การบริโภคครัวเรือน ลด `pp.economicPressure` และเพิ่ม `livingStandardIndex`)
   - ทุนของ Boomerang Founder (`accumulatedCapitalM`) เมื่อโอนกลับไปตั้งบริษัทในประเทศต้นทาง จะถูกหักออกจากสัดส่วนทุนไหลออกของเจ้าบ้าน (`host.centralBank.fxReservesB -= capB * 0.5`) และนำไปตั้งเป็นทุนจดทะเบียนเริ่มต้นจริงของบริษัทใหม่ใน `world.companies` (ภายใต้ Single-Writer ของ `v2.7.0` ตาม `DEV-06` ห้ามโดนวาร์ป `$5B`)

## 3. กลไกเหตุและผลแบบออร์แกนิกและห่วงโซ่โดมิโน 3 ชั้น (Emergent Causal Mechanics & 3-Layer Domino Chains)

### 3.1 ชั้นที่ 1 (Layer 1): ภาวะสมองไหลและการดึงดูดหัวกะทิแบบออร์แกนิก (Organic Brain Drain & Talent Poaching)

ไม่มีประเทศใดถูกกำหนดล่วงหน้าให้เป็นประเทศยากจนหรือศูนย์กลางเทคโนโลยี ทุกไตรมาส (Staggered 20 รัฐ/เดือนเพื่อคุมงบ CPU) ระบบจะคำนวณ **ดัชนีแรงดึงดูดทุนมนุษย์ (`TalentAttractivenessIndex`, 0–100)** ของทุกรัฐจากสถานะจริงในขณะนั้น:

$$\text{TAI}(s) = 0.28 \cdot \text{WageScore}(s) + 0.22 \cdot \text{SafetyScore}(s) + 0.18 \cdot \text{GovLibertyScore}(s) + 0.18 \cdot \text{RnDStartupScore}(s) + 0.14 \cdot \text{VisaOpenness}(s)$$

โดยแต่ละองค์ประกอบอ่านจากฟิลด์ Canonical ของ `v3.0` (`DEV-03`) ดังนี้:
- **`WageScore(s)`:** คำนวณจาก $\log_2(\text{gdpPerCapitaK} + 1)$ หักด้วยแรงกดดันเงินเฟ้อ $\max(0, (\text{cb.inflationPct} - 5) \cdot 1.6)$ และลดลงหาก `sovereignDebt.inDebtCrisis === true`
- **`SafetyScore(s)`:** เริ่มจาก `100` หักด้วย `warExhaustion * 0.85`, สัดส่วนเมืองที่เป็น `isFrontline`, `avgCityUnrest * 0.5`, และภัยพิบัติ/โรคระบาดที่กำลังเกิดใน `disasterV240.active`
- **`GovLibertyScore(s)`:** อ่านจาก `st.stability`, `st.livingStandardIndex`, เสรีภาพพลเมือง/การกดขี่ (`authoritarianOpposition.repressionLevel` หรือระดับความเสรีในระบอบประชาธิปไตย) และระดับ `scandalLoad`
- **`RnDStartupScore(s)`:** ค่าเฉลี่ยของ `st.techBranches` (รวม `cyber`, `ai`, `biotech`, `cleanEnergy`), จำนวน `researchInstitutes` และความหลากหลายของภาคเอกชน 16 เซกเตอร์
- **`VisaOpenness(s)`:** อ่านจาก `st.visaPolicyV300.opennessScore`

#### กลไกการเกิดเส้นทางอพยพและการไหลของ `youthV270` + NPC ตัวจริง
1. **ระดับมหภาค (Corridor Gravity Model):** สำหรับคู่รัฐ $(O, H)$ ที่ไม่ทำสงครามกันและไม่ได้ตัดสัมพันธ์ทางการทูต แรงดึงสุทธิคือ:
   $$\Delta U_{O \to H} = \left(\text{TAI}(H) - \text{TAI}(O)\right) + \text{NetworkPull}(O, H) - \text{CorridorFriction}(O, H)$$
   - **`NetworkPull(O, H)` (Chain Migration):** สูงสุด `+18` คะแนน แปรผันตาม $\log_{10}(\text{comm.popM} \cdot 1000 + 1)$ ยิ่งมีชุมชนพลัดถิ่นเดิมอยู่แล้ว คนรุ่นใหม่ยิ่งตัดสินใจย้ายตามได้ง่ายขึ้น (เกิดปรากฏการณ์ "กลุ่มก้อนพลัดถิ่น" โดยธรรมชาติ)
   - **`CorridorFriction(O, H)`:** คำนวณจากระยะทางภูมิศาสตร์ ความตึงเครียดทางการทูต มาตรการคว่ำบาตร (`tradeWarV230.measures`) และความเข้มงวดของ `H.visaPolicyV300`
   - เมื่อ $\Delta U_{O \to H} > 18$ (Schmitt-Trigger เปิดเส้นทาง; ปิดเมื่อ $< 10$) เส้นทาง `CORR_${O}_${H}` จะก่อตัวขึ้นและเริ่มเคลื่อนย้ายแรงงานทักษะสูง (`monthlySkilledFlowK`) และแรงงานทั่วไป (`monthlyGeneralFlowK`) ตามสัดส่วนประชากรและโควตาวีซ่าของ $H$
2. **ระดับจุลภาค (`youthV270` & Named NPCs):** แก้ไขเส้นทางชีวิต `EMIGRATE` ของ `youthV270` (`OV_05`) ไม่ให้ส่งเข้า `'TH'` แบบฮาร์ดโค้ด แต่เลือกปลายทางจาก Top-5 Active Corridors ของรัฐต้นทางผ่าน **Seeded Softmax** (ใช้ `rng` และอ้างอิง `educationChoiceV270` เช่น เยาวชนสายวิศวกรรม/แพทย์/เทคโนโลยี จะถูกดูดไปยังรัฐที่เปิด `prioritySectors` ตรงสาย)
   - เมื่อผู้ก่อตั้งรุ่นใหม่ แพทย์ หรือนักวิจัยย้ายไปรัฐ $H$: `npc.stateId` และ `npc.homeCityId` ย้ายไปเมืองศูนย์กลางของชุมชนใน $H$, สถานะในรัฐเดิมถูกถอดอย่างสะอาดผ่าน `retireOrTransferNpcReferences` (`DEV-06`), ชื่อถูกบันทึกใน `comm.notableNpcIds` และหากมีทักษะผู้ประกอบการสูง ระบบจะสร้างระเบียนใน `world.diasporaV300.boomerangFounders` (สถานะ `ABROAD_BUILDING`)
3. **ผลกระทบโดมิโนชั้นที่ 1:**
   - **ฝั่งรัฐต้นทาง (Hollowing-Out):** หาก `netBrainDrainIndex < -25` ต่อเนื่อง ความเร็วการวิจัย `researchInstitutes[].outputRate` ลดลงสูงสุด `-25%`, อัตราการเกิดสตาร์ทอัพสายไฮเทค (`ai`, `biotech`, `semiconductors`, `cleanEnergy`) ลดลง, `livingStandardIndex` (สาธารณสุข/บริการ) ค่อยๆ เสื่อมถอย และ `needsV270` ด้าน `HEALTHCARE` / `TECH_TALENT` พุ่งสูงขึ้น
   - **ฝั่งรัฐเจ้าบ้าน (Innovation Supercharge):** รัฐที่ได้ `netBrainDrainIndex > +25` จะได้รับโบนัสผลิตภาพแบบ **Non-Compounding Flow** (`+0.05%` ถึง `+0.35%` GDP growth ต่อปีตามสัดส่วนแรงงานทักษะสูงที่ปรับตัวแล้ว), อัตราความสำเร็จของสตาร์ทอัพ 16 เซกเตอร์เพิ่มขึ้น, และอัตราการเติบโตของ `techBranches` ในเซกเตอร์ที่เปิด `prioritySectors` เร็วขึ้น `+8%` ถึง `+20%`

### 3.2 ชั้นที่ 2 (Layer 2): อำนาจทางเศรษฐกิจและการเมืองของจักรวรรดิพลัดถิ่น (Remittances, Lobbies & Transnational Movements)

เมื่อชุมชนพลัดถิ่น `DiasporaCommunityV300` เติบโตและลงหลักปักฐานในรัฐเจ้าบ้าน มันจะปลดล็อกเครื่องยนต์ 3 ตัวพร้อมกัน:

1. **ท่อน้ำเลี้ยงทุนสำรองและการบริโภคข้ามชาติ (Recurring FX Remittances):**
   - ทุก 30 วัน (`Phase 3`) ระบบคำนวณยอดเงินโอนของแต่ละเส้นทาง:
     $$\text{MonthlyGrossB}_{O \leftarrow H} = \text{comm.popM} \cdot \text{PerCapitaRemitFactor}(H, \text{avgWealthIndex}, \text{highSkillShare}) \cdot \left(\frac{\text{originAttachmentPct}}{100}\right) \cdot \text{CrisisAltruismMult}(O)$$
   - **กลไก Counter-Cyclical Altruism:** เมื่อรัฐต้นทาง $O$ ประสบภัยพิบัติ (`disasterV240.active`), สงคราม หรือเงินเฟ้อพุ่งสูง `CrisisAltruismMult(O)` จะเพิ่มขึ้นอัตโนมัติ (`1.15x` ถึง `1.40x`) เพราะคนพลัดถิ่นส่งเงินช่วยครอบครัวเพิ่มขึ้นยามวิกฤต ทำให้เงินโอนข้ามชาติทำหน้าที่เป็น **กันชนเสถียรภาพค่าเงินและลดความเสี่ยงผิดนัดชำระหนี้ (`sovereignDebt`)** ของประเทศต้นทางอย่างสมจริง
   - **Dependency Trap:** ทว่าหาก `remittanceGdpDependencyPct > 8%` รัฐต้นทางจะเริ่มติดกับดักพึ่งพาทุนต่างแดน — แม้ทุนสำรอง `fxReservesB` จะดูแข็งแรง แต่โครงสร้างการผลิตในประเทศกลับอ่อนแอลง (Dutch Disease อ่อนๆ) และเปราะบางอย่างยิ่งต่อการถูกใช้เป็นอาวุธในชั้นที่ 3
2. **กลุ่มล็อบบี้พลัดถิ่นในสภารัฐเจ้าบ้าน (Host Parliament Lobbying Blocs):**
   - เมื่อชุมชนในรัฐเจ้าบ้าน $H$ มี `popM / hostTotalPopM >= 0.012` (หรือมี `avgWealthIndex >= 65` และ `integrationPct >= 50`) `comm.lobbyPowerScore` จะไต่ระดับข้ามเกณฑ์ `35` และก่อตัวเป็น **Diaspora Lobbying Bloc** ที่ผูกสัมพันธ์กับพรรคการเมืองใน `H.partyV260` ที่มีอุดมการณ์สอดคล้องกัน (`alignedHostPartyId`)
   - **พฤติกรรมออร์แกนิกใน `Phase 6`:**
     - หากชุมชนมีสถานะ `PRO_ORIGIN_GOV` หรือบ้านเกิดถูกรุกราน: กลุ่มล็อบบี้จะกดดันสภาและรัฐบาลเจ้าบ้านให้ **ลดกำแพงภาษีการค้ากับ $O$**, **ส่งความช่วยเหลือทางเศรษฐกิจ/มนุษยธรรม**, หรือ **ร่วมคว่ำบาตรศัตรูของ $O$** (บวกน้ำหนักคะแนนในการตัดสินใจของ AI การทูตของ $H$ สูงสุด `+18` คะแนน)
     - หากชุมชนมีสถานะ `DISSIDENT` (หนีมาจากระบอบกดขี่ของ $O$): กลุ่มล็อบบี้จะกดดันให้ $H$ **คว่ำบาตรรัฐบาล $O$**, **ปฏิเสธการส่งผู้ร้ายข้ามแดน**, และรับรองผู้นำพลัดถิ่น (`politicalExile`)
     - **ปฏิกิริยาโต้กลับแบบสมมาตร (Host Nativist Friction):** หากการไหลเข้าเร็วเกินไปจน `comm.integrationPct < 35` หรือรัฐเจ้าบ้านเกิดภาวะว่างงาน/เงินเฟ้อ พรรคฝ่ายอนุรักษนิยม/ชาตินิยมใน `H.partyV260` จะได้โบนัสคะแนนนิยมจากประเด็นแรงงานต่างชาติ (เชื่อมตรงผ่าน `WorldEventBus` โดยไม่พึ่ง `chronicle.length` ตามที่แก้ใน `DEV-06`) และอาจผลักดันให้เปลี่ยน `visaPolicyV300` เป็น `SELECTIVE_QUOTA` หรือ `CLOSED_RESTRICTIVE`
3. **ท่อน้ำเลี้ยงขบวนการปฏิรูปและฝ่ายค้านข้ามแดน (Transnational Reform & Dissident Funding):**
   - ชุมชนพลัดถิ่นที่มี `politicalAlignment === 'REFORMIST'` หรือ `'DISSIDENT'` และมี `avgWealthIndex >= 45` จะแบ่งส่วนหนึ่งของเงินโอน (`2%–6%`) ไปสนับสนุนการเปลี่ยนแปลงทางการเมืองในประเทศต้นทาง $O$:
     - ในรัฐประชาธิปไตย/กึ่งประชาธิปไตย: เพิ่มทุนและคะแนนนิยมให้พรรคฝ่ายค้านสายปฏิรูปใน `O.partyV260`
     - ในรัฐเผด็จการ/ทหาร: เติมเข้าฟิลด์มาตรฐาน **`O.underground.secretFundingB`** (`DEV-03` `UI-08`) โดยตรง เสริมกำลังขบวนการใต้ดินและสื่ออิสระ ซึ่งจะไปกระตุ้นให้รัฐบาล $O$ ตอบโต้ด้วยการปราบปราม หรือเพิ่มความตึงเครียดทางการทูตกับรัฐเจ้าบ้าน $H$ ที่ "ให้ที่พักพิงแก่ฝ่ายต่อต้าน"

### 3.3 ชั้นที่ 3 (Layer 3): การใช้เงินโอนเป็นอาวุธ ช่องทางมืด และปาฏิหาริย์ "ผู้ก่อตั้งคืนถิ่น" (Remittance Weaponization, Shadow Corridors & The Boomerang Effect)

นี่คือจุดไคลแมกซ์ของโดมิโนที่สร้างเรื่องราวระดับมหากาพย์โดยไม่ต้องเขียนสคริปต์แม้แต่บรรทัดเดียว:

#### เส้นทาง A: การใช้เส้นทางเงินโอนเป็นอาวุธ (Remittance Weaponization & Currency Shock)
1. **เงื่อนไขการเกิด (Organic AI Trigger ใน `Phase 7`):** เมื่อความสัมพันธ์ระหว่างรัฐเจ้าบ้าน $H$ และรัฐต้นทาง $O$ ตกต่ำรุนแรง (`rel.score < -35`, มีมาตรการคว่ำบาตร Level `>= 3`, เกิดข้อพิพาทดินแดน/สงคราม, หรือรัฐบาลประชานิยมของ $H$ ต้องการรีดภาษีจากต่างด้าว) AI ของ $H$ สามารถเลือกปฏิบัติการ 2 ระดับ:
   - **Remittance Surtax (`status = 'TAXED'`):** เก็บภาษีเงินโอนเฉพาะเส้นทาง `15%–35%` (สร้างรายได้เข้า `H.treasuryB` แต่บีบคอ $O$)
   - **Corridor Freeze (`status = 'FROZEN'`):** สั่งอายัดช่องทางโอนเงินธนาคารทวิภาคีทั้งหมด (`monthlyFormalNetB = 0`)
2. **ห่วงโซ่โดมิโนสู่วิกฤตค่าเงิน (เชื่อมต่อ `DEV-06` Chain 2):**
   - หาก $O$ พึ่งพาเงินโอนจากเส้นทางนี้เกิน `2.5%` ของ GDP: ทุนสำรอง `O.centralBank.fxReservesB` ดิ่งลงทันที, `O.centralBank.exchangeRateIndex` อ่อนค่าอย่างรุนแรง, `O.centralBank.currencyStability` ลดลง `-8` ถึง `-18`, เงินเฟ้อนำเข้าดีดตัว, `O.pp.economicPressure` พุ่งขึ้น และหากหนี้ต่างประเทศสูงอยู่แล้ว จะผลักให้ `O.sovereignDebt.bondYieldPct` ทะลุเกณฑ์เข้าสู่ `inDebtCrisis` และเสี่ยงต่อการประท้วงหรือเปลี่ยนรัฐบาล!
3. **การถือกำเนิดของ "ช่องทางมืดและรัฐตัวกลาง" (Organic Shadow Corridors: Hawala / Crypto / Neutral Hubs):**
   - เมื่อเส้นทางถูก `TAXED` (`>= 15%`) หรือ `FROZEN` กระแสเงินไม่ได้หายไป 100% — ระบบจะคำนวณ `shadowRerouteShare` เพิ่มขึ้นแบบออร์แกนิก (จาก `0.05` เป็น `0.25–0.55` ภายใน 2–4 เดือน) โดยเลือก **รัฐตัวกลางที่เป็นกลาง (`shadowHubStateId`)** ที่มีความสัมพันธ์ดีกับทั้ง $H$ และ $O$ และมีภาคการเงิน/ฟินเทคแข็งแกร่ง (`FINANCE_CREDIT` / `CYBER_INFO_SECURITY`)
   - รัฐตัวกลางนี้จะได้รับค่าธรรมเนียมบริการทางการเงิน (Transit Fee `3%–6%` ของยอดผ่านมือ) เข้าสู่ภาคการเงินของตน แต่ความเสี่ยงคือรัฐเจ้าบ้าน $H$ อาจตรวจพบและขยายมาตรการคว่ำบาตรทุติยภูมิ (Secondary Sanctions) ไปยังรัฐตัวกลางได้!

#### เส้นทาง B: ปรากฏการณ์บูมเมอแรงและปาฏิหาริย์ทางเศรษฐกิจ (The Boomerang Effect & Innovation Bridges)
1. **เงื่อนไขจุดเปลี่ยน (Hysteresis Return Threshold):** ภาวะสมองไหลไม่ใช่ชะตากรรมถาวร หากรัฐต้นทาง $O$ เกิดการเปลี่ยนแปลงเชิงบวกแบบออร์แกนิก เช่น ผ่านกฎหมายปฏิรูปเศรษฐกิจ/ต้านคอร์รัปชัน, ยุติสงครามเข้าสู่ยุคฟื้นฟู, เปิดนโยบาย `returneeTaxHolidayPct >= 50`, หรือควบคุมเงินเฟ้อและสร้างเสถียรภาพได้จน **ส่วนต่างแรงดึงดูดลดลงและดัชนีโอกาสคืนถิ่นข้ามเกณฑ์**:
   $$\text{ReturnUtility}(O, H) = \text{TAI}(O) - 0.65 \cdot \text{TAI}(H) + 0.25 \cdot \text{returneeTaxHolidayPct}(O) + 0.20 \cdot \text{originAttachmentPct} + \text{NeedsOpportunityBonus}(O, \text{sectorId})$$
   - เมื่อ $\text{ReturnUtility} \ge 28$ (และ $O$ ไม่ได้อยู่ในภาวะสงครามหรือ `inDebtCrisis`) บุคคลใน `boomerangFounders` ที่สะสมประสบการณ์ในต่างแดนมาอย่างน้อย `3` ปี (`abroadYears >= 3`) จะเปลี่ยนสถานะเป็น `EVALUATING_RETURN` และตัดสินใจเดินทางกลับบ้าน (`RETURNED_ACTIVE`) ด้วยความน่าจะเป็นแบบ Softmax
2. **ปาฏิหาริย์ทางเศรษฐกิจแบบไร้สคริปต์ (Organic Economic Miracle):**
   - **การก่อตั้งบริษัทยุคใหม่:** Boomerang Founder แต่ละคนนำทุนสะสม `accumulatedCapitalM` (อนุรักษ์จากฝั่งเจ้าบ้าน) และ `techTransferScore` กลับมาก่อตั้งบริษัทใหม่ใน `world.companies` (ในเซกเตอร์ที่ $O$ กำลังขาดแคลนตาม `needsV270`) ด้วยระดับเทคโนโลยีเริ่มต้นที่สูงกว่าบริษัทในประเทศทั่วไป `+15` ถึง `+30` จุด
   - **Tech Spillover & Youth Mentorship:** การกลับมาของ Boomerang Founder ยิงอีเวนต์ `diaspora.boomerang_returned` ซึ่งเพิ่มความเร็ว `techBranches[sector]` ของ $O$, ยกระดับอัตราความสำเร็จของ `youthV270` ที่กำลังเลือกเส้นทางผู้ประกอบการในรัฐ $O$ (`mentoredYouthCount++`), และสร้างแรงดึงดูดย้อนกลับให้ชุมชนพลัดถิ่นที่เหลือทยอยส่งเงินลงทุน (FDI) กลับบ้าน
   - **สะพานนวัตกรรมสองทาง (Two-Way Innovation Bridge):** เมื่อเส้นทางใดมี Boomerang Founders ที่กลับมาสำเร็จอย่างน้อย `2` คน (`isInnovationBridge = true`) เส้นทางที่เคยเป็น "ภาวะสมองไหลทางเดียว" จะยกระดับเป็น **สะพานนวัตกรรมทวิภาคี** ที่เพิ่มปริมาณการค้าทวิภาคี ลดความเสี่ยงสงครามการค้าระหว่าง $O$ และ $H$ และทำหน้าที่เป็นเครือข่ายหมุนเวียนสมอง (Brain Circulation) ที่ทั้งสองประเทศได้ประโยชน์ร่วมกัน

## 4. การบูรณาการกับ `WorldEventBus`, งบประมาณสมรรถนะ, กฎความเป็นกลาง และหน้าจอ Observer UI

### 4.1 ตำแหน่งการทำงานใน Single 9-Phase `stepDay` Pipeline (`DEV-06`)

เพื่อรับประกัน **100% Seeded Determinism** และไม่ก่อให้เกิด Race Condition หรือ Monkey-Patching ระบบ `IDEA-03` แบ่งการทำงานลงใน Pipeline มาตรฐานของ `v3.0` ดังนี้:

| เฟส (`stepDay`) | รอบความถี่ (Cadence) | ฟังก์ชันหลักของ `IDEA-03` | สัญญาณที่ยิง/รับบน `WorldEventBus` |
| :---: | :--- | :--- | :--- |
| **P0** | รายวัน (เมื่อมีคำสั่ง) | ประมวลผลคำสั่ง God-Sandbox `sandbox.diaspora_edited` + ตั้ง Field-Level TTL (`+90 ticks`) | Drain `sandbox.diaspora_edited` |
| **P3** | ทุก 30 วัน (Staggered) | `settleMonthlyRemittancesV300`: คำนวณเงินโอน หักภาษี/ส่วนต่างช่องทางมืด ปรับ `fxReservesB`, `exchangeRateIndex`, `treasuryB`, `pp.economicPressure` | Emit `diaspora.remittance_settled` |
| **P4** | ทุก 30 วัน (Staggered 20 รัฐ/รอบ) | `evaluateTalentCorridorsAndFlowsV300`: คำนวณ `TAI`, เปิด/ปรับเส้นทาง `corridors`, ย้ายประชากรแบบอนุรักษ์ 100% (`originCity` ➔ `hostCity`), อัปเดต `communities` | Emit `diaspora.talent_migrated` |
| **P5** | ทุก 90 วัน (รายไตรมาส) | `evaluateYouthEmigrationAndBoomerangV300`: เชื่อม `youthV270` (`EMIGRATE`) เข้าเส้นทางจริง, อัปเดต `boomerangFounders`, ประเมินการคืนถิ่นและตั้งบริษัทใหม่ | Emit `diaspora.boomerang_returned` / Listen `npc.exited_office` |
| **P6** | ทุก 60 วัน | `evaluateDiasporaLobbiesAndDissidentsV300`: อัปเดต `lobbyPowerScore`, ส่งผลต่อ `partyV260`/`legislationV230`, เติมทุนฝ่ายค้าน/`O.underground.secretFundingB` | Emit `diaspora.lobby_activated` |
| **P7** | เชิงปฏิกิริยา + ทุก 60 วัน | `evaluateRemittanceWeaponizationAIV300`: AI พิจารณาปรับ `visaPolicyV300`, เก็บภาษี/แช่แข็งเส้นทางเมื่อเกิดวิกฤตการทูตหรือสงคราม | Emit `diaspora.corridor_weaponized` / Listen `war.declared`, `finance.sanction_imposed`, `territory.state_extinct` |
| **P8** | ทุก 30 วัน / Final Drain | ตรวจ Population & FX Conservation Assertions, โอน/รวมชุมชนเมื่อรัฐถูกผนวกหรือแยกตัว (`retireOrTransferStateGraph`), ล้าง Cache UI | `drainAll()` |

### 4.2 สัญญา Payload ของ `WorldEventBus` (`DomainSignals`) และกฎหน่วงการแกว่งตัว

| Topic | Required Payload Contract | Subscribers & Priority (`P0`–`P5`) |
| :--- | :--- | :--- |
| **`diaspora.talent_migrated`** | `{ corridorId: string, originStateId: string, hostStateId: string, originCityId: string, hostCityId: string, popM: number, skilledShare: number }` | `P1`: Verify `originCity.popM` ↔ `hostCity.popM` Conservation ➔ `P2`: Update `netBrainDrainIndex`, R&D Velocity & `needsV270` ➔ `P3`: Host Integration/Friction ➔ `P5`: Chronicle (เมื่อแตะ Milestone) |
| **`diaspora.remittance_settled`** | `{ corridorId: string, originStateId: string, hostStateId: string, grossB: number, formalNetB: number, shadowNetB: number, hostTaxB: number, shadowHubId: string\|null }` | `P1`: Transfer FX (`fxReservesB`), `host.treasuryB`, Shadow Hub Fee ➔ `P2`: Update `origin.exchangeRateIndex`, `livingStandardIndex`, `pp.economicPressure` ➔ `P3`: Debt Stress Relief/Shock |
| **`diaspora.corridor_weaponized`** | `{ corridorId: string, originStateId: string, hostStateId: string, action: 'TAXED'\|'FROZEN'\|'LIFTED', taxPct: number, actorType: 'AI'\|'GOD_SANDBOX' }` | `P2`: Update Corridor Status & FX Cliff Penalty ➔ `P3`: Origin FX Crash + Shadow Hub Activation (`shadowRerouteShare`) ➔ `P4`: Origin Diplomatic Retaliation AI + Threat Recalc ➔ `P5`: Deep Chronicle |
| **`diaspora.lobby_activated`** | `{ communityId: string, originStateId: string, hostStateId: string, partyId: string, alignment: string, lobbyPower: number, fundingB: number }` | `P2`: Apply Party Support / `O.underground.secretFundingB` ➔ `P3`: Host Diplomatic Stance Bias ➔ `P5`: Chronicle |
| **`diaspora.boomerang_returned`** | `{ npcId: string, originStateId: string, hostStateId: string, sectorId: string, capitalM: number, techTransferScore: number, companyId: string }` | `P0`: Transfer `npc.stateId`/`homeCityId` + Update `world._idx` ➔ `P1`: Conserved Capital Transfer ➔ `P2`: Tech Spillover + `youthV270` Mentorship + Innovation Bridge Check ➔ `P5`: Biography & Chronicle |
| **`sandbox.diaspora_edited`** | `{ subAction: 'VISA_POLICY'\|'CORRIDOR_STATUS'\|'REFORM_CATALYST'\|'LOBBY_SURGE', stateId: string, targetStateId?: string, params: Record<string, any> }` | `P0`: Invalidate Caches + Set Field-Level TTL (`+90 ticks`) ➔ `P2`: Apply Structural Edit ➔ `P4`: Immediate Corridor Gravity & Rival Visa AI Recalc |

**กฎหน่วงการแกว่งตัว (Organic Anti-Oscillation & Hysteresis):**
- **เปิด/ปิดเส้นทาง:** เปิดเมื่อ $\Delta U \ge 18$ ต่อเนื่อง 2 รอบเดือน แต่ยุบ/แช่พักเส้นทางเมื่อ $\Delta U < 8$ และ `popM < 0.005M`
- **การเปลี่ยนแปลงนโยบายวีซ่า (`visaPolicyV300`):** AI มี Cooldown ขั้นต่ำ `180 ticks` ต่อรัฐ และเปลี่ยนได้ทีละ 1 ขั้น (เช่น `BALANCED ➔ POINTS_BASED ➔ FAST_TRACK_TALENT`) ยกเว้นเมื่อเกิดสงครามหรือคำสั่ง God-Sandbox
- **การคืนถิ่น (Boomerang Hysteresis):** เมื่อ Boomerang Founder กลับประเทศแล้ว จะมีช่วงผูกพันสร้างธุรกิจอย่างน้อย `730 ticks` (2 ปี) ก่อนจะพิจารณาอพยพซ้ำหากประเทศต้นทางกลับไปล่มสลาย เพื่อป้องกันอาการย้ายไป-ย้ายกลับทุกไตรมาส
- **การจัดการรัฐยุบ/แยกตัว (`territory.state_extinct` / `territory.state_seceded`):** Subscriber `P0_INTEGRITY_GC` จะโอน/ควบรวม `communities` และ `corridors` ที่อ้างอิง `deadStateId` ไปยัง `successorStateId` (หรือปิดเส้นทางและคืนประชากรเข้าสถิติเมืองเจ้าบ้านอย่างสะอาด) เพื่อรักษา `0 Dangling State Refs` ตลอด 20 ปี

### 4.3 งบประมาณสมรรถนะและหน่วยความจำ (`DEV-08` Compliance)

| ตัวชี้วัดสมรรถนะ (`IDEA-03`) | งบประมาณเป้าหมาย (Hard Budget) | กลไกวิศวกรรมที่ใช้คุมงบ |
| :--- | :---: | :--- |
| **CPU Time (Amortized Mean)** | **`<= 0.18 ms/tick`** (3.6% ของงบ `5.0 ms/tick`) | Staggered 20 รัฐ/เดือน, ใช้ `world._idx` Map O(1) (`corridorsByOriginId`, `corridorsByHostId`, `communitiesByHostId`) ห้ามใช้ `.filter()` ซ้อนลูป |
| **Max Single-Tick Spike** | **`<= 1.20 ms`** | กระจายวันรัน Remittance (`t % 30 === 7`), Corridor (`t % 30 === 19`), Lobby (`t % 60 === 11`), Boomerang (`t % 90 === 23`) ไม่ให้ชนวันสิ้นปี |
| **Memory Footprint (Live RAM)** | **`<= 0.65 MB`** | เก็บเฉพาะ ID-Only References และ Scalars; Hard Cap `240` communities, `180` corridors, `120` boomerangFounders, `64` recentEventsRing |
| **Save Payload Overhead** | **`<= 45 KB` (UTF-8) / `<= 12 KB` (Gzip)** | คงเส้นคงวาไม่โตตามปี (Flat Plateau Y2 ➔ Y20) ด้วยการยุบรวมชุมชนจิ๋ว (`< 0.002M` ที่ไม่มี NPC สำคัญ) อัตโนมัติ |

### 4.4 กฎเหล็กความเป็นกลางและชุดตรวจรับอัตโนมัติ (Strict Neutrality Guardrails & CI Probes)

1. **Zero Hardcoded Hubs or Victims:** ห้ามมีอาร์เรย์ชื่อรัฐ (เช่น `['US', 'SG', 'TH', 'DE']`) ในสมการแรงดึงดูด วีซ่า หรือ Shadow Hub โดยเด็ดขาด รัฐทุกแห่งถูกประเมินด้วยสมการคณิตศาสตร์ชุดเดียวกัน 100%
2. **Eliminate Array-Order Bias:** ก่อนประมวลผลทุกลูปที่มี Global Cap (เช่น การเปิด Corridor ใหม่ใต้เพดาน `180` หรือการคัดเลือก Boomerang Founder) ต้องเรียงสุ่มด้วย **Seeded Fisher-Yates Shuffle** จาก `rng` เสมอ (ขจัดปัญหา Q1 Monopoly / Q4 Starvation ที่พบใน `OV_05`)
3. **ชุดทดสอบ CI ประจำระบบ (`test_diaspora_v300.js`):**
   - **Symmetry Probe (3 Seeds × Reversed State Order):** ทดสอบกลับลำดับอาเรย์ `world.states` อัตราส่วนจำนวน Corridor และ Boomerang Founders ระหว่าง Q1 vs Q4 ต้องอยู่ในช่วง `0.85x–1.15x`
   - **Conservation Probe (5-Year Soak):** ความคลาดเคลื่อนของประชากรโลกจากการอพยพ/คืนถิ่นต้องเป็น `0.0000M` และเงินโอนสุทธิ + ภาษี + ส่วนต่างช่องทางมืดต้องเท่ากับยอดโอนรวม (`error < 0.001B`)
   - **3-Layer Domino E2E Probe:** จำลองสถานการณ์ (ก) รัฐหนึ่งถูกแช่แข็งเส้นทางเงินโอนที่พึ่งพา `> 8% GDP` ➔ ค่าเงินต้องอ่อนตัวจริงและเกิด Shadow Hub ภายใน 120 วัน; (ข) รัฐที่เคยสมองไหลปฏิรูปเศรษฐกิจและเปิด `returneeTaxHolidayPct = 80` ➔ ต้องเกิด Boomerang Founder คืนถิ่นและก่อตั้งบริษัทจริงภายใน 730 วัน

### 4.5 หน้าจอผู้สังเกตการณ์ภาษาไทย 100% (Observer UI Views & Thai Narrative Templates)

ออกแบบตามหลัก **Pure Observer First** (อ่านข้อมูลอย่างเดียว ไม่แก้สถานะโลกใน Render Loop และใช้ Canonical Fields 100% ไม่มี `"undefined"`):

1. **ชั้นแผนที่เครือข่ายพลัดถิ่นและกระแสสมองไหล (Diaspora & Talent Flow Map Layer):**
   - แสดงเส้นโค้งทิศทาง (Directional Bézier Arcs) เชื่อมเมืองต้นทางกับเมืองศูนย์กลางพลัดถิ่นของรัฐเจ้าบ้าน ความหนาเส้นแปรผันตามปริมาณผู้มีทักษะสูง/ยอดเงินโอน
   - **รหัสสีสื่อความหมายทันที:** สีฟ้านีออน = เส้นทางสมองไหลปกติ, สีเขียวอมทอง (เส้นคู่สองทิศ) = สะพานนวัตกรรม (Innovation Bridge), สีแดงประ = เส้นทางที่ถูกเก็บภาษีหนัก/แช่แข็ง (Weaponized Corridor), สีม่วงบาง = เส้นทางมืดผ่านรัฐตัวกลาง (Shadow Rerouting)
   - คลิกที่เส้นทางใดก็ได้เพื่อเปิด **การ์ดวิเคราะห์เส้นทางทวิภาคี** (ยอดเงินโอน/ปี, % ของ GDP ต้นทาง, สัดส่วนทักษะสูง, สถานะล็อบบี้, และประวัติการเคลื่อนไหว)
2. **กระดานจัดอันดับเส้นทางเงินโอนข้ามชาติและความเปราะบาง (Top Remittance Corridors Dashboard):**
   - ตารางสรุป Top-15 เส้นทางเงินโอนใหญ่ที่สุดในโลก พร้อมคอลัมน์: **เส้นทาง (ต้นทาง ← เจ้าบ้าน)**, **เงินโอน/ปี (\$B)**, **สัดส่วนต่อ GDP ต้นทาง (%)**, **สถานะเส้นทาง** (`เปิดเสรี` / `เก็บภาษี XX%` / `ถูกแช่แข็ง`), **เล็ดลอดผ่านช่องทางมืด (%)**, และ **ป้ายเตือนความเปราะบาง (`FX Risk: สูงมาก`)**
   - มีแผงสลับดู **"ดัชนีสมองไหล vs แม่เหล็กดูดสมองโลก"** (จัดอันดับ Top-10 รัฐดูดหัวกะทิ และ Top-10 รัฐสมองไหล พร้อมกราฟแนวโน้ม 5 ปี)
3. **ทำเนียบ "ผู้ก่อตั้งคืนถิ่น" และชีวประวัติภาษาไทย (Boomerang Founder Biographies & Deep Chronicle):**
   - การ์ดชีวประวัติแบบไทม์ไลน์ของ NPC ตัวจริงที่ผ่านเส้นทางอพยพจนกลับมาสร้างปาฏิหาริย์ ตัวอย่างการเรนเดอร์ข้อความภาษาไทยจากข้อมูลจริง:
     > **ดร. อาทิตย์ วัฒนากูล** *(สายเทคโนโลยีชีวภาพ — ผู้ก่อตั้งคืนถิ่น)*  
     > ออกจาก **กรุงเทพฯ** เมื่อปี 2027 ขณะภาวะเศรษฐกิจชะลอตัว เดินทางสู่ศูนย์กลางวิจัยใน **ซูริก** ภายใต้โครงการวีซ่าหัวกะทิ สั่งสมประสบการณ์ 6 ปี และระดมทุนข้ามชาติ **\$145M** ก่อนตัดสินใจหวนคืนมาตุภูมิในปี 2033 หลังกฎหมายปฏิรูปสตาร์ทอัพมีผลบังคับใช้ ปัจจุบันก่อตั้ง **SiamBio Therapeutics** ถ่ายทอดเทคโนโลยีระดับ **84/100** และบ่มเพาะเยาวชนรุ่นใหม่แล้ว **7 ราย** พร้อมเปิด "สะพานนวัตกรรม" เชื่อมสองประเทศ
   - **แม่แบบข่าวพงศาวดาร (Deep Chronicle Templates — 4 หมวดใหม่ใน `CHRONICLE_CATEGORY_REGISTRY`):**
     - `DIASPORA_BRAIN_DRAIN`: *"วิกฤตสมองไหล: บุคลากรทักษะสูงกว่า {flowK} พันรายไหลออกจาก {originName} สู่ {hostName} ภายในไตรมาสเดียว"*
     - `REMITTANCE_WEAPONIZED`: *"อาวุธการเงินข้ามแดน: {hostName} สั่ง{actionTh}เส้นทางเงินโอนสู่ {originName} มูลค่า \${annualB}B/ปี — ค่าเงิน {originCurrency} ดิ่งรับแรงกระแทก"*
     - `DIASPORA_LOBBY_INFLUENCE`: *"พลังพลัดถิ่นในสภา: เครือข่ายชาว {originName} ใน {hostName} ผลักดันพรรค {partyName} ผ่านญัตติ{policyTh}"*
     - `BOOMERANG_MIRACLE`: *"คลื่นบูมเมอแรงคืนถิ่น: {npcName} นำทุน \${capM}M และเทคโนโลยีจาก {hostName} กลับมาก่อตั้ง {companyName} จุดประกายฟื้นฟูภาค{sectorTh}ใน {originName}"*

## 5. ตะขอการทดลองสำหรับ God-Sandbox Edit Hub (God-Sandbox Experiment Hooks)

ทุกปุ่มและช่องแก้ไขใน God-Sandbox Edit Hub สำหรับ `IDEA-03` ปฏิบัติตามสถาปัตยกรรม **Edit-Only + Universal Reactive Propagation** (`DEV-06` Chain 6): ผู้เล่นไม่ได้สั่งการกองทัพหรือควบคุมรัฐโดยตรง แต่ปรับ **"เงื่อนไขโครงสร้างของโลก"** ผ่าน `applyPlayerEditCascade` ที่ยิง `sandbox.diaspora_edited` เข้า `WorldEventBus` พร้อม Field-Level TTL (`+90 ticks`) เพื่อเปิดทางให้ AI ทั่วโลกตอบสนองอย่างออร์แกนิก

| การทดลอง (Sandbox Experiment) | ช่องแก้ไขใน Edit Hub UI | กลไก `sandbox.diaspora_edited` ที่ทำงานทันที | ห่วงโซ่โดมิโนที่ผู้สังเกตการณ์จะได้เฝ้าดู |
| :--- | :--- | :--- | :--- |
| **1. ปฏิบัติการดูดหัวกะทิสายฟ้าแลบ (Fast-Track Talent Visa Blitz)** | หน้าแก้ไขรัฐ ➔ ตั้ง `visaPolicyV300.stance = 'FAST_TRACK_TALENT'`, เลือก `prioritySectors` 3 สาย, เปิด `dualCitizenshipAllowed = true` | ยิง `sandbox.diaspora_edited` (`VISA_POLICY`) ➔ คำนวณ `TAI` ใหม่ทันที ➔ เปิด Corridor ดูดหัวกะทิจากรัฐใกล้เคียงและรัฐที่มีปัญหา | สตาร์ทอัพและ R&D ของรัฐเป้าหมายพุ่งทะยานภายใน 1–2 ปี ขณะที่รัฐเพื่อนบ้านที่ถูกดูดสมองเริ่มเกิด `netBrainDrainIndex` ติดลบ และ AI คู่แข่งอาจเปิดสงครามวีซ่าตอบโต้ |
| **2. ทดลองแช่แข็ง/รีดภาษีเส้นทางเงินโอน (Weaponize Remittance Corridor)** | หน้าแก้ไขเส้นทางพลัดถิ่น ➔ เลือกคู่รัฐ $(H, O)$ ➔ สลับ `status` เป็น `TAXED (30%)` หรือ `FROZEN` | ยิง `diaspora.corridor_weaponized` (`actorType: 'GOD_SANDBOX'`) ➔ ตัด `monthlyFormalNetB` ทันที ➔ ล้าง Cache การเงิน | ชมโดมิโน 3 ชั้นสดๆ: ทุนสำรอง `fxReservesB` รัฐต้นทางลดฮวบ ➔ ค่าเงินอ่อน+เงินเฟ้อพุ่ง ➔ รัฐตัวกลางที่เป็นกลางผุดขึ้นรับยอด Hawala/Crypto ➔ ความตึงเครียดทางการทูตปะทุ |
| **3. จุดชนวนการปฏิรูปและปาฏิหาริย์คืนถิ่น (Origin Reform & Boomerang Catalyst)** | หน้าแก้ไขรัฐต้นทาง ➔ ตั้ง `returneeTaxHolidayPct = 90`, ปรับ `GovLibertyScore` / ผ่านกฎหมายปฏิรูป ➔ เปิดแคมเปญดึงคนเก่งคืนถิ่น | ยิง `sandbox.diaspora_edited` (`REFORM_CATALYST`) ➔ อัปเดต `ReturnUtility` ให้ `boomerangFounders` ทุกรายที่สังกัดรัฐนั้น | ผู้ก่อตั้งและนักวิจัยพลัดถิ่นที่สะสมทุนในต่างแดนเริ่มทยอยบินกลับ ตั้งบริษัทไฮเทคในบ้านเกิด สร้างงาน ถ่ายทอดเทคโนโลยีให้ `youthV270` และพลิกเส้นทางสมองไหลเป็นสะพานนวัตกรรม |
| **4. ปลุกพลังล็อบบี้พลัดถิ่น (Diaspora Lobby Mobilization)** | หน้าแก้ไขชุมชนพลัดถิ่น ➔ ปรับ `politicalAlignment` (`REFORMIST` / `DISSIDENT` / `PRO_ORIGIN_GOV`) หรือเพิ่ม `integrationPct` | ยิง `sandbox.diaspora_edited` (`LOBBY_SURGE`) ➔ คำนวณ `lobbyPowerScore` ใหม่และซิงก์กับ `partyV260` เจ้าบ้าน | สังเกตพรรคการเมืองในรัฐเจ้าบ้านเปลี่ยนท่าทีต่อรัฐต้นทาง หรือเห็นเงินทุนลับไหลเข้า `underground.secretFundingB` เพื่อท้าทายระบอบเก่า |
| **5. สนธิสัญญาสองสัญชาติและพกพาสิทธิ์ทวิภาคี (Bilateral Portability Pact)** | หน้าแก้ไขความสัมพันธ์ทวิภาคี ➔ เปิดธง `bilateralPortabilityPact = true` ลด `corridorFriction` ลง 40% | ยิง `sandbox.diaspora_edited` ➔ ลดค่าธรรมเนียมเงินโอนและเร่งการหมุนเวียนบุคลากรสองทาง | เส้นทางพัฒนาเป็น **Brain Circulation** อย่างรวดเร็ว เพิ่มทั้งยอดเงินโอนและจำนวน Boomerang Founders โดยไม่ก่อแรงเสียดทานชาตินิยมในรัฐเจ้าบ้าน |
