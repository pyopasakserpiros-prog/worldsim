# IDEA-04 — พิมพ์เขียวระบบโลกมีชีวิต v3.0+: ภูมิรัฐศาสตร์ลุ่มน้ำข้ามพรมแดน วิกฤตประกันภัยสภาพภูมิอากาศ และเมืองที่ถอนสมอ
**Transboundary Water-Basin Bargaining, Uninsurable Zones & Managed Retreat (World 2026 v3.0+ Architecture Blueprint)**

**รหัสเอกสาร:** `IDEA-04` (Wave 7 — Next-Generation Living-World Mechanic Blueprint)  
**ผู้จัดทำ:** Lead Systems Designer `IDEA-04`  
**สถานะเอกสาร:** Read-Only Design Specification (ไม่มีการแก้ไขไฟล์ใดๆ ใน `world2026_dev/`)  
**เอกสารอ้างอิงสถาปัตยกรรม:** `OV_02_holistic_macro_economy_finance.md`, `OV_05_holistic_society_npc_houses_entrepreneurs.md`, `DEV_03_unified_schema_saveload_v3.md`, `DEV_04_strict_neutrality_organic_invariants.md`, `DEV_06_unified_domino_event_bus_spec.md`, `DEV_08_performance_memory_budget_guide.md`  
**วันที่จัดทำ:** 11 ธันวาคม 2026

## บทสรุปแนวคิดและหลักการที่ไม่สามารถต่อรองได้ (Executive Vision & Non-Negotiable Pillars)

**IDEA-04** เสนอกลไกโลกมีชีวิตระดับแกนกลางสำหรับ **World 2026 v3.0+** ที่เปลี่ยนความท้าทายด้านน้ำและสภาพภูมิอากาศจาก "ภัยพิบัติแบบสุ่มเกิดแล้วหาย" ให้กลายเป็น **ระบบเศรษฐกิจ-การทูต-การเงิน-ประชากรที่เชื่อมต่อกันด้วยฟิสิกส์ของลุ่มน้ำและคณิตศาสตร์ประกันภัยจริง** ภายใต้ปรัชญา 3 ข้อที่ไม่สามารถประนีประนอมได้:

1. **100% Organic & Natural Emergence (ไร้เกจหายนะการ์ตูน):** ไม่มี "Climate Doom Meter", ไม่มีแถบอุณหภูมิโลกที่พอแตะ 100 แล้วสุ่มทำลายประเทศ แต่ทุกวิกฤตต้องถือกำเนิดจาก **สมดุลมวลน้ำรายลุ่มน้ำ (Hydrological Mass Balance)**, **การตัดสินใจสร้างเขื่อน/โรงผลิตน้ำจืดของ AI**, **งบดุลความเสี่ยงของบริษัทประกันภัยเอกชน (Actuarial Expected Annual Loss)**, และ **การย้ายถิ่นเพื่อเอาตัวรอดของครัวเรือนและบริษัท**
2. **100% Strict Neutrality (สมมาตรทั่วโลกทุกทวีป):** ใช้สมการและโครงสร้างข้อมูลชุดเดียวกันกับลุ่มน้ำข้ามพรมแดนขนาดใหญ่ทุกแห่งทั่วโลก (ไนล์, โขง, สินธุ, ไทกริส-ยูเฟรติส, พรหมบุตร-คงคา, ดานูบ, โคโลราโด-ริโอแกรนด์, ปารานา-ลาปลาตา, แซมเบซี, อามูร์ดาร์ยา-ซีร์ดาร์ยา, ไรน์ ฯลฯ) และมหานครชายฝั่ง/สามเหลี่ยมปากแม่น้ำ/เขตแห้งแล้งทุกทวีป โดย **ห้ามฮาร์ดโค้ดรหัสประเทศใดๆ (`TH`, `US`, `CN`, `EG`, `ET` ฯลฯ)** ในตรรกะการจำลอง และใช้การสุ่มลำดับแบบ Seeded Fisher-Yates เสมอเพื่อกำจัดอคติลำดับอาเรย์ (`DEV_04` Axiom N-0)
3. **Pure Observer + God-Sandbox Edit-Only:** รัฐทั้ง 60+ รัฐ ผู้ว่าการเมือง บริษัทประกัน/ธนาคาร และประชาชนทุกกลุ่มตัดสินใจด้วย AI อิสระ 100% ผู้เล่นทำหน้าที่เป็นผู้สังเกตการณ์และสามารถใช้เครื่องมือ **God-Sandbox Edit-Only** ปรับค่าทางกายภาพหรือโครงสร้างพื้นฐาน (เช่น สั่งภัยแล้งภูมิภาค 3 ปี, อนุมัติเขื่อนต้นน้ำ, หรืออัดงบเขื่อนกันคลื่น) ผ่าน `WorldEventBus` เพื่อดูห่วงโซ่โดมิโนที่เกิดขึ้นเองตามธรรมชาติ

## ส่วนที่ 1: การเปลี่ยนกระบวนทัศน์ — ทำไม "สนธิสัญญาลุ่มน้ำ + ตลาดประกันภัยล่มสลาย" จึงเป็นชนวนวิกฤตศตวรรษที่ 21 ที่แท้จริง

### 1.1 ข้อจำกัดของโมเดลภัยพิบัติแบบเดิมใน `v2.7.1` (เชื่อมโยงหลักฐานจาก `OV_02` และ `OV_05`)

จากการตรวจสอบองค์รวมใน `OV_02` และ `OV_05` ระบบภัยพิบัติและเศรษฐกิจของ World 2026 `v2.7.1` มีช่องโหว่เชิงโครงสร้างที่ทำให้โลกขาด "แรงตึงเครียดทางกายภาพระยะยาว":

- **ภัยพิบัติเป็นเหตุการณ์ชั่วคราวที่ไร้ความทรงจำทางการเงิน (`OV_02`, `OV_05`):** เมื่อน้ำท่วมหรือพายุพัดถล่มเมืองชายฝั่งใน `v2.7.1` เมืองอาจเสียค่าความเสียหายครั้งเดียว แต่ไม่มีการปรับราคาความเสี่ยง (Risk Repricing), ไม่กระทบดอกเบี้ยพันธบัตรระยะยาว, ไม่กระทบสินเชื่อที่อยู่อาศัย, และ `computeStateNeedsV270` อ่านฟิลด์ `d.type` กับ `sr.food` ผิดจนภาคธุรกิจและรัฐไม่เคยปรับโครงสร้างหนีภัย (`DEV_03` `SD-03`, `SD-05`)
- **ประชากรไม่เคย "ย้ายเมืองถาวรอย่างสมเหตุสมผล" (`OV_05` ส่วนที่ 3.1):** ใน `v2.7.1` ผู้ลี้ภัยภัยพิบัติถูกเสกกลางอากาศด้วย `preserveCityPop: true` และไหลกลับเมืองหลวงภายใน 15 วันทั้งที่ภัยยังไม่จบ ส่วนผู้พลัดถิ่นสงคราม `55%` หายสาบสูญถาวรจากโลก ส่งผลให้โครงสร้างประชากรและแผนที่การเมืองของประเทศไม่เคยเปลี่ยนตามภูมิศาสตร์จริง
- **ทรัพยากรน้ำและอาหารขาดมิติภูมิรัฐศาสตร์ต้นน้ำ-ปลายน้ำ (`OV_02` ส่วนที่ 2.3):** `st.strategicResources.foodGrain` และ `st.resources12` ถูกแช่แข็งในหลายวงจร และไม่มีโครงสร้างกราฟแม่น้ำเชื่อมระหว่างประเทศ ทำให้ประเทศต้นน้ำกับปลายน้ำไม่มีความสัมพันธ์เชิงพึ่งพาทางกายภาพ ทั้งที่ในโลกจริงศตวรรษที่ 21 แม่น้ำข้ามพรมแดน 1 สายสามารถสร้างวิกฤตการทูตที่รุนแรงพอๆ กับช่องแคบเดินเรือ (`world.chokepoints`)

### 1.2 ทำไม "นักคณิตศาสตร์ประกันภัย" และ "วิศวกรเขื่อน" จึงเคลื่อนโลกได้ก่อนนักการเมือง

เกมกลยุทธ์ส่วนใหญ่จำลองวิกฤตภูมิอากาศผิดพลาดด้วยการสร้างแถบ "Global Warming" ที่เพิ่มความไม่สงบทั่วโลกเท่ากันหมด ซึ่งขัดกับความเป็นจริงและทำลายความสมจริงของโลกจำลอง ในความเป็นจริงของปี 2026–2050 วิกฤตไม่ได้มาพร้อมกันทั่วโลกในวันเดียว แต่เกิดขึ้นผ่าน **2 กลไกที่เป็นรูปธรรม วัดผลได้ และขับเคลื่อนด้วยผลประโยชน์ของแต่ละฝ่าย**:

1. **ความขัดแย้งลุ่มน้ำข้ามพรมแดน (Zero-Sum Hydro-Geopolitics ในปีแล้ง):** รัฐต้นน้ำไม่ได้สร้างเขื่อนเพราะ "เป็นตัวร้าย" แต่สร้างเพราะต้องแก้ปัญหาขาดแคลนไฟฟ้า (`cleanEnergy`) และความมั่นคงทางอาหาร (`foodGrain`) ของประชาชนตัวเอง ทว่าในช่วง **ปีน้ำน้อย (Dry Hydrological Cycle)** หรือช่วง **กักเก็บน้ำเข้าอ่างครั้งแรก (Reservoir Filling Phase)** น้ำทุกพันล้านลูกบาศก์เมตรที่ถูกกักไว้ต้นน้ำคือน้ำที่หายไปจากนาข้าวและเขื่อนไฟฟ้าของรัฐปลายน้ำโดยตรง นี่คือจุดเริ่มต้นของการต่อรองเชิงยุทธศาสตร์ที่สมจริงที่สุด: รัฐปลายน้ำต้องชั่งน้ำหนักระหว่าง *การแลกเปลี่ยนผลประโยชน์* (ซื้อไฟฟ้า, ให้สิทธิ์ท่าเรือผ่านแดนแก่รัฐต้นน้ำที่ไม่มีทางออกทะเล) *การลงทุนเทคโนโลยี* (โรงผลิตน้ำจืดจากทะเล) หรือ *การกดดันทางการทูตและทางทหาร*
2. **การถอนตัวของตลาดประกันภัยเอกชน (The Actuarial Tipping Point):** รัฐบาลอาจปฏิเสธความเสี่ยงด้านสภาพภูมิอากาศได้หลายสิบปี แต่ **บริษัทประกันภัยและบริษัทประกันภัยต่อ (Reinsurers)** ไม่สามารถปฏิเสธคณิตศาสตร์ได้ เพราะหากอัตราความสูญเสียเฉลี่ยต่อปี (Expected Annual Loss: `EAL`) ทำให้อัตราส่วนรวม (Combined Ratio) ทะลุ `105%–110%` ต่อเนื่อง บริษัทจะล้มละลายทันที เมื่อบริษัทประกันเอกชนหยุดรับประกันภัยในมหานครชายฝั่งหรือสามเหลี่ยมปากแม่น้ำ **ธนาคารพาณิชย์จะหยุดปล่อยสินเชื่อจำนอง (Mortgage Freeze)** โดยอัตโนมัติเพราะกฎหมายธนาคารห้ามปล่อยกู้อสังหาริมทรัพย์ที่ไม่มีประกันภัยรองรับ ผลลัพธ์คือราคาอสังหาฯ ดิ่งลง ฐานภาษีท้องถิ่นพังทลาย และบังคับให้ทั้งครัวเรือนและบริษัทต้อง **"ถอนสมอย้ายเข้าพื้นที่ตอนใน (Managed Retreat)"** ซึ่งพลิกโฉมแผนที่เศรษฐกิจและเขตเลือกตั้งของประเทศอย่างถาวร

## ส่วนที่ 2: โมเดลข้อมูลหลักและฟิลด์มาตรฐาน Unified Schema v3 (`schemaVersion: 3`)

โครงสร้างข้อมูลทั้งหมดออกแบบให้สอดคล้องกับ `DEV_03` (**One Concept = One Canonical Key**, อ้างอิงด้วย String ID เท่านั้น, ห้ามมี Object Alias / Circular Reference, แยก Derived Cache ออกนอก `world` เพื่อคุมขนาดไฟล์เซฟ Gzip `< 800 KB` และ Bit-Exact JSON Round-Trip)

### 2.1 โครงสร้างระดับโลก (`world.riverBasins`, `world.upstreamDams`, `world.aquiferReserves`, `world.waterTreaties`)

```js
// 1) world.riverBasins: Record<BasinId, RiverBasinV3>
// กราฟแม่น้ำแบบทิศทางเดียว (Directed Riparian Chain) จัดเรียงจากต้นน้ำ -> ปลายน้ำ
{
  "BASIN_MEKONG": {
    "id": "BASIN_MEKONG",
    "nameKey": "BASIN_NAME_MEKONG",          // I18N key เท่านั้น (ไม่ใช้ในตรรกะจำลอง)
    "region": "SE_ASIA",
    "annualNaturalRunoffKm3": 475.0,         // ปริมาณน้ำท่าเฉลี่ยระยะยาว (พันล้าน ลบ.ม./ปี)
    "seasonalPeakMonths": [7, 8, 9, 10],     // เดือนฤดูน้ำหลาก (มรสุม/หิมะละลาย)
    "variabilityIndex": 0.28,                // ความผันผวนรายปีตามภูมิศาสตร์ (0.10 - 0.55)
    "currentHydroFactor": 1.00,              // ตัวคูณน้ำปีปัจจุบัน (0.45 = ภัยแล้งรุนแรง, 1.35 = น้ำหลาก)
    "megadroughtUntilTick": 0,               // 0 = ปกติ, > world.tick = อยู่ใต้ภัยแล้งต่อเนื่อง (ธรรมชาติหรือ God-Sandbox)
    "megadroughtFactor": 1.00,               // ตัวคูณกดน้ำท่าช่วงภัยแล้ง
    "riparianNodes": [                       // เรียงจากต้นน้ำ (order 0) -> ปลายน้ำ (order N)
      {
        "nodeId": "NODE_MK_0",
        "order": 0,
        "stateId": "CN",                     // อัปเดตอัตโนมัติจาก city.stateId เมื่อดินแดนเปลี่ยนมือ!
        "cityIds": ["CITY_CN_KMG"],
        "localRunoffShare": 0.18,            // สัดส่วนน้ำท่าที่เกิดในช่วงนี้ (ผลรวมทุกโหนด = 1.00)
        "irrigatedAgDependency": 0.25,       // ระดับการพึ่งพาน้ำลุ่มน้ำสำหรับเกษตรกรรม (0..1)
        "hydroPowerDependency": 0.45,        // ระดับการพึ่งพาไฟฟ้าพลังน้ำ (0..1)
        "currentFlowRatio": 1.00,            // Q_actual / Q_baseline (0.00..1.50)
        "salinityIntrusionPct": 0.0          // >0 เฉพาะโหนดปากแม่น้ำ (deltaNode: true) เมื่อ flowRatio < 0.65
      }
      // ... โหนดถัดไปตามลำน้ำจนถึงปากแม่น้ำ (deltaNode: true)
    ],
    "basinTensionIndex": 18.0,               // 0..100 คำนวณจาก flow deficit + dam hoarding + treaty violations
    "activeTreatyId": "WT_MEKONG_1995"       // string | null
  }
}

// 2) world.upstreamDams: Record<DamId, UpstreamDamV3>
{
  "DAM_NILE_GERD": {
    "id": "DAM_NILE_GERD",
    "basinId": "BASIN_NILE",
    "nodeId": "NODE_NILE_1",
    "cityId": "CITY_ET_ADD",                 // เจ้าของแท้จริงอ่านจาก world.cities[cityId].stateId เสมอ
    "ownerStateId": "ET",                    // ซิงก์อัตโนมัติเมื่อ city เปลี่ยนเจ้าของ (DEV_06 Chain 4)
    "storageCapacityKm3": 74.0,              // ความจุอ่างเก็บน้ำ
    "currentStorageKm3": 62.0,               // น้ำที่กักเก็บอยู่จริง (0..storageCapacityKm3)
    "hydropowerCapacityMW": 5150,            // กำลังผลิตไฟฟ้าติดตั้ง
    "irrigationDiversionKm3Yr": 1.2,         // น้ำที่ผันออกเพื่อชลประทาน (สูญหายจากลำน้ำหลัก)
    "status": "OPERATING",                   // 'PLANNED' | 'CONSTRUCTING' | 'FILLING' | 'OPERATING' | 'DAMAGED' | 'DECOMMISSIONED'
    "constructionProgressPct": 100.0,        // 0..100
    "capexCostB": 5.0,                       // งบลงทุนทั้งหมด ($B)
    "targetFillRateKm3Yr": 12.0,             // อัตรากักเก็บช่วง FILLING (ปรับได้ทั้งโดย AI และ God-Sandbox)
    "operatingMode": "NORMAL",               // 'NORMAL' | 'HOARDING' | 'COERCIVE_THROTTLE' | 'EMERGENCY_RELEASE'
    "builtAtTick": 0
  }
}

// 3) world.aquiferReserves: Record<AquiferId, AquiferReserveV3>
// ผูกกับกลุ่มเมือง/รัฐ เพื่อจำลองการสูบน้ำบาดาลทดแทนน้ำผิวดินและผลข้างเคียง "แผ่นดินทรุด"
{
  "AQ_INDUS_PLAINS": {
    "id": "AQ_INDUS_PLAINS",
    "basinId": "BASIN_INDUS",                // string | null (null สำหรับชั้นหินอุ้มน้ำเขตแห้งแล้งที่ไม่มีแม่น้ำหลัก)
    "cityIds": ["CITY_PK_LHE", "CITY_PK_KHI", "CITY_IN_DEL"],
    "maxStockKm3": 850.0,
    "currentStockKm3": 510.0,                // เหลือ 60% ณ ปี 2026
    "annualRechargeKm3": 24.0,               // อัตราเติมน้ำตามธรรมชาติ (แปรผันตาม currentHydroFactor)
    "annualExtractionKm3": 36.5,             // อัตราสูบใช้จริง (พุ่งสูงเมื่อน้ำผิวดินขาดแคลน!)
    "subsidenceSensitivity": 0.85,           // ความอ่อนไหวต่อแผ่นดินทรุดของชั้นดินเหนียว/สามเหลี่ยมปากแม่น้ำ (0..1)
    "stressTier": "OVERDRAFTED"              // 'SUSTAINABLE' | 'STRESSED' | 'OVERDRAFTED' | 'DEPLETED'
  }
}

// 4) world.waterTreaties: Record<TreatyId, WaterTreatyV3>
{
  "WT_INDUS_1960": {
    "id": "WT_INDUS_1960",
    "basinId": "BASIN_INDUS",
    "upstreamStateIds": ["IN"],
    "downstreamStateIds": ["PK"],
    "guaranteedMinFlowPct": 0.72,            // สัดส่วนน้ำขั้นต่ำที่รับประกันต่อ Q_baseline (0.40..0.90)
    "dryYearFormula": "PROPORTIONAL",        // 'PROPORTIONAL' | 'FIXED_FLOOR' | 'COMPENSATED_FLEX'
    "quidProQuo": {                          // ผลประโยชน์ต่างตอบแทนที่ฝั่งปลายน้ำให้ฝั่งต้นน้ำ
      "powerPurchaseBPerYr": 0.0,            // ซื้อไฟฟ้าพลังน้ำรายปี ($B)
      "transitPortAccess": false,            // สิทธิ์ใช้ท่าเรือผ่านแดนสำหรับรัฐต้นน้ำไม่มีทางออกทะเล
      "tariffDiscountPct": 0.0,              // ส่วนลดภาษีศุลกากรทวิภาคี
      "jointMaintenanceBPerYr": 0.25         // เงินร่วมบำรุงรักษา/ชดเชย
    },
    "complianceScore": 78.0,                 // 0..100
    "violationStreakMonths": 0,              // จำนวนเดือนละเมิดติดกัน (ทริกเกอร์คว่ำบาตร/ยกระดับ)
    "status": "ACTIVE",                      // 'ACTIVE' | 'STRAINED' | 'SUSPENDED' | 'COLLAPSED'
    "signedAtTick": 0,
    "lastReviewTick": 0
  }
}
```

### 2.2 โครงสร้างระดับเมือง (`city.cityClimateRisk` และ `city.insurabilityStatus`)

เพิ่มฟิลด์มาตรฐาน 2 ก้อนลงบนออบเจกต์ `world.cities[cityId]` ทุกเมืองทั่วโลกอย่างสมมาตร (ไม่มีเมืองใดถูกยกเว้น):

```js
// 5) city.cityClimateRisk (Canonical Physical Hazard & Adaptation Profile)
"cityClimateRisk": {
  "elevationM": 2.4,                         // ระดับความสูงเฉลี่ยจากระดับน้ำทะเล (เมตร) — ใช้คัดกรองเมืองปลายทาง Managed Retreat
  "isCoastalOrDelta": true,                  // ภูมิศาสตร์ชายฝั่ง/สามเหลี่ยมปากแม่น้ำ (Immutable)
  "isAridBasin": false,                      // ภูมิศาสตร์เขตแห้งแล้ง/ไฟป่า/ขาดแคลนน้ำ (Immutable)
  "aquiferId": "AQ_CHAO_PHRAYA",             // string | null
  "basinId": "BASIN_MEKONG",                 // string | null (ลุ่มน้ำที่เมืองพึ่งพา)
  "subsidenceCumulativeCm": 18.0,            // แผ่นดินทรุดสะสม (ซม.) ลด effectiveElevationM จริง!
  "floodDefenseLevel": 35.0,                 // 0..100 (เขื่อนกันคลื่น, คลองระบายน้ำ, Sponge City)
  "defenseMaintenanceBPerYr": 0.45,          // ค่าบำรุงรักษารายปี (หักจากคลังรัฐ/เทศบาลจริง)
  "desalinationCapacityIndex": 0.0,          // 0..100 (ความสามารถผลิตน้ำจืดทดแทนสำหรับเมืองชายฝั่งแห้งแล้ง)
  "heatStressDaysYr": 42,                    // วันคลื่นความร้อน/ปี (กระทบผลิตภาพแรงงานและโหลดไฟฟ้า)
  "expectedAnnualLossPct": 1.45,             // EAL (% ของมูลค่าทรัพย์สินเมืองที่เสี่ยงเสียหายเฉลี่ย/ปี)
  "rollingLoss5YPct": [0.4, 1.1, 0.3, 2.8, 1.9], // Fixed Ring Buffer 5 ปี (5 floats เท่านั้น — ประหยัด RAM/Save!)
  "climateHazardScore": 58.0                 // 0..100 ดัชนีความเสี่ยงรวมที่คำนวณจากกายภาพจริง
}

// 6) city.insurabilityStatus (Canonical Actuarial, Mortgage & Fiscal State)
"insurabilityStatus": {
  "tier": "ELEVATED_PREMIUM",                // 'INSURABLE' | 'ELEVATED_PREMIUM' | 'STATE_BACKSTOP_ONLY' | 'UNINSURABLE'
  "tierEnteredAtTick": 180,                  // ใช้ตรวจ Schmitt-Trigger Hysteresis (24 เดือนก่อนฟื้นสถานะ)
  "avgPremiumRatePct": 2.15,                 // เบี้ยประกันภัยทรัพย์สิน (% ของมูลค่า/ปี; ปกติ 0.35% - 0.80%)
  "privateCarrierSharePct": 68.0,            // สัดส่วนการรับประกันโดยภาคเอกชน (0..100%)
  "reinsuranceSpreadBps": 240,               // ส่วนต่างต้นทุนประกันภัยต่อโลก (Basis Points)
  "mortgageAvailabilityPct": 82.0,           // 0..100% (ลดฮวบเมื่อ privateCarrierSharePct < 30%)
  "realEstateValuationIndex": 91.5,          // ฐาน 100 (สะท้อนราคาอสังหาฯ ในเมือง)
  "municipalTaxBaseMultiplier": 0.94,        // 0.35..1.15 (ตัวคูณฐานภาษีท้องถิ่นของเมือง)
  "stateBackstopActive": false,              // รัฐเปิดโครงการประกันภัยแห่งรัฐ (Insurer of Last Resort) หรือไม่
  "stateBackstopExposureB": 0.0,             // มูลค่าความคุ้มครองที่รัฐบาลกลางแบกรับไว้ ($B)
  "cumulativeRetreatOutflowM": 0.0,          // ยอดประชากรสะสมที่ถอนสมอย้ายออก (ล้านคน)
  "electoralWeight": 1.00                    // น้ำหนักเขตเลือกตั้ง (สัดส่วน city.popM / stateTotalPopM อัปเดตไดนามิก!)
}
```

### 2.3 การเชื่อมต่อกับฟิลด์ Canonical เดิมของ World 2026 v3.0 (Zero Schema Drift)

| ฟิลด์ใหม่ใน IDEA-04 | เชื่อมต่อกับ Canonical Field ใน v3.0 (`DEV_03`/`DEV_06`) | ทิศทางและผลลัพธ์เชิงระบบ |
| :--- | :--- | :--- |
| `node.currentFlowRatio` | `st.strategicResources.foodGrain`, `st.resources12.cleanEnergy`, `st.supplyChainHealthPct` | น้ำน้อยลง ➔ ผลผลิตธัญพืชและไฟฟ้าพลังน้ำลดลงจริง ➔ ดัน `world.globalMarket.grainPriceIndex` และเงินเฟ้ออาหาร |
| `dam.capexCostB` / `desalination` | `st.treasuryB`, `st.sovereignDebt.totalDebtB`, `world.companies` (`CONSTRUCTION`/`ENERGY`) | หักเงินคลัง 1:1 จริง (ไม่เสกฟรี) และสร้างอุปสงค์จริงให้ `computeStateNeedsV270` |
| `insurabilityStatus.stateBackstopExposureB` | `st.treasuryB`, `st.sovereignDebt.totalDebtB`, `st.sovereignDebt.bondYieldPct` | ภัยพิบัติเกิดในเมืองที่รัฐค้ำประกัน ➔ หักคลัง/เพิ่มหนี้ ➔ เข้าห่วงโซ่ `DEV_06` Chain 2 (`inDebtCrisis`) |
| `insurabilityStatus.tier === 'UNINSURABLE'` | `world.companies` (`FINANCE_CREDIT`), `city.economy`, `city.popM` | บริษัทประกันถอนตัว ➔ สินเชื่อจำนองหยุดชะงัก ➔ บริษัทและครัวเรือนย้ายไปเมืองตอนในแบบอนุรักษ์ 100% |
| `city.electoralWeight` | `st.partyV260` (คะแนนนิยม/ที่นั่งสภา), `st.legislation.enactedLawIds`, `pp.economicPressure` | เมืองชายฝั่งเสียประชากร/เมืองตอนในโต ➔ น้ำหนักเขตเลือกตั้งเปลี่ยน ➔ เกิดความขัดแย้งทางการคลังระหว่างภูมิภาค |

## ส่วนที่ 3: กลไกเหตุและผลที่เกิดขึ้นเองตามธรรมชาติและห่วงโซ่โดมิโน 3 ชั้น (Emergent Causal Mechanics & 3-Layer Domino Chains)

### 3.1 ชั้นที่ 1 (Layer 1): ฟิสิกส์ลุ่มน้ำ การสร้างเขื่อนต้นน้ำ และโดมิโนพลังงาน-อาหาร-แผ่นดินทรุด

#### 1. เหตุจูงใจแบบออร์แกนิกในการสร้างเขื่อน (Upstream Organic Incentive)
รัฐต้นน้ำไม่ได้สร้างเขื่อนตามสคริปต์ปีปฏิทิน แต่ตัดสินใจสร้างเมื่อ `computeStateNeedsV270` ของรัฐนั้นตรวจพบภาวะขาดแคลนจริง:
- เงื่อนไขประเมินรายไตรมาสของ AI รัฐต้นน้ำ:
  `damNeedScore = (100 - st.resources12.cleanEnergy) * 0.55 + (100 - st.strategicResources.foodGrain) * 0.35 + (st.gdpGrowthTargetGap * 10)`
- หาก `damNeedScore >= 42` และ `st.treasuryB >= capexCostB * 0.4` (หรือกู้พันธบัตรได้โดยไม่ติด `inDebtCrisis`) รัฐจะเริ่มโครงการเขื่อน (`status: 'CONSTRUCTING'`, ใช้เวลา 24–48 เดือน, หักคลังจริงทุกเดือน)

#### 2. สมการอนุรักษ์มวลน้ำรายเดือนตามลำน้ำ (Strict Hydrological Conservation)
ใน `Phase 2` ทุก 30 วัน เอนจินคำนวณการไหลของน้ำตามลำดับโหนด `order = 0 → N` ของแต่ละลุ่มน้ำ:

1. **น้ำท่าธรรมชาติในโหนด $i$:**
   $$R_i(t) = \text{annualNaturalRunoffKm3} \times \text{localRunoffShare}_i \times \frac{\text{seasonalWeight}(m)}{12} \times \text{currentHydroFactor} \times \text{megadroughtFactor}$$
2. **การเปลี่ยนแปลงปริมาณน้ำในอ่างเก็บน้ำของเขื่อนในโหนด $i$ ($\Delta S_i$):**
   - โหมด `FILLING`: กักเก็บน้ำ $\Delta S_i = \min\left(\frac{\text{targetFillRateKm3Yr}}{12},\; 0.35 \cdot (Q_{i-1} + R_i),\; S_{\max} - S_{\text{now}}\right)$
   - โหมด `HOARDING` (เกิดขึ้นเองเมื่อ `currentHydroFactor < 0.78` และ `fillPct < 65%` เพื่อรักษาหัวจ่ายไฟฟ้าพลังน้ำของรัฐต้นน้ำ): กักน้ำเพิ่ม `15%–25%` ของน้ำไหลเข้า
   - โหมด `COERCIVE_THROTTLE` (ใช้เป็นเครื่องมือกดดันทางการทูตเมื่อมีความขัดแย้ง `Hostile`/`War` กับรัฐปลายน้ำ): กักน้ำได้สูงสุด `40%` ของน้ำไหลเข้า (ภายใต้เพดานความจุอ่าง $S_{\max}$ เพื่อไม่ให้เขื่อนแตก)
   - โหมด `EMERGENCY_RELEASE` (เมื่ออ่างเต็ม `> 95%` ในฤดูน้ำหลาก): ปล่อยน้ำส่วนเกินลงท้ายน้ำทันที เพิ่มความเสี่ยงน้ำท่วมฉับพลันให้เมืองปลายน้ำ!
3. **ปริมาณน้ำไหลออกสู่โหนดถัดไป ($Q_i$):**
   $$Q_i = \max\left(0,\; Q_{i-1} + R_i - \Delta S_i - \frac{W_{\text{irrig}, i}}{12} - E_{\text{evap}, i}\right)$$
   $$\text{currentFlowRatio}_i = \text{clamp}\left(\frac{Q_i}{Q_{\text{baseline}, i}},\; 0.05,\; 1.60\right)$$

#### 3. ผลกระทบอัตโนมัติต่อรัฐปลายน้ำและการเชื่อมสู่น้ำบาดาล
เมื่อโหนดปลายน้ำมี `currentFlowRatio < 0.80` (`deficit = 0.80 - currentFlowRatio`):
- **เกษตรกรรมและธัญพืช:** `st.strategicResources.foodGrain` ลดลงตาม `deficit * node.irrigatedAgDependency * 18` และหากหลายลุ่มน้ำหลักขาดน้ำพร้อมกัน จะดัน `world.globalMarket.grainPriceIndex` สูงขึ้นทั่วโลก (สร้างเงินเฟ้ออาหารนำเข้าให้ประเทศผู้นำเข้าอาหารด้วย!)
- **พลังงานไฟฟ้า:** `st.resources12.cleanEnergy` ลดลงตาม `deficit * node.hydroPowerDependency * 15` เพิ่มต้นทุนการผลิตใน `runEconomyCycle`
- **น้ำเค็มรุกฆาตสามเหลี่ยมปากแม่น้ำ:** สำหรับโหนดที่ `deltaNode === true` เมื่อ `currentFlowRatio < 0.65` ค่า `salinityIntrusionPct` จะเพิ่มขึ้น ซ้ำเติมความเสียหายพื้นที่เกษตรและน้ำประปาเมืองปากแม่น้ำ
- **สะพานเชื่อมลับสู่ชั้นที่ 3 (Aquifer Overdraft ➔ Land Subsidence):** เพื่อชดเชยน้ำผิวดินที่หายไป เมืองและภาคเกษตรในโหนดปลายน้ำจะเพิ่ม `aquifer.annualExtractionKm3` โดยอัตโนมัติ เมื่อ `annualExtractionKm3 > annualRechargeKm3` ระดับน้ำบาดาลจะลดลงและก่อให้เกิด **แผ่นดินทรุดตัวจริง**:
  $$\Delta \text{subsidenceCm}_{\text{month}} = \text{subsidenceSensitivity} \times \max\left(0,\; \frac{\text{extraction} - \text{recharge}}{\text{maxStockKm3}}\right) \times 180$$
  แผ่นดินที่ทรุดตัวจะไปลด `effectiveElevationM = Math.max(-3.0, elevationM - subsidenceCumulativeCm / 100)` ซึ่งทำให้เมืองชายฝั่ง/สามเหลี่ยมปากแม่น้ำเจอน้ำท่วมถี่ขึ้นและรุนแรงขึ้นใน **ชั้นที่ 3** อย่างเป็นธรรมชาติ 100%!

### 3.2 ชั้นที่ 2 (Layer 2): การทูตลุ่มน้ำข้ามพรมแดนและสมการอรรถประโยชน์ของ AI (Hydro-Diplomacy & AI Utility Bargaining)

เมื่อรัฐปลายน้ำเผชิญภาวะขาดน้ำต่อเนื่อง (`flowRatio < 0.75` นาน $\ge 3$ เดือน) หรือตรวจพบการสร้าง/กักน้ำเขื่อนต้นน้ำโดยไร้สนธิสัญญา (`hydro.flow_deficit` / `hydro.treaty_violated`), AI ของรัฐปลายน้ำใน `Phase 7` จะประเมินทางเลือก 4 เส้นทางด้วย **Deterministic Utility Function** (ห้ามใช้ Hardcoded Script หรือการสุ่มลอตเตอรี่):

| ทางเลือกเชิงยุทธศาสตร์ของ AI | สูตรคำนวณคะแนนอรรถประโยชน์ (`Utility Score`) | ผลลัพธ์และเงื่อนไขความสำเร็จในโลกจำลอง |
| :--- | :--- | :--- |
| **1. เจรจา/อัปเกรดสนธิสัญญาลุ่มน้ำ (`NEGOTIATE_HYDRO_TREATY`)** | `U_treaty = 45 + (relScore * 0.45) + (tradeIntegration * 20) + (upstreamNeedForPowerOrPort * 25) - (violationStreak * 12)` | เสนอแพ็กเกจต่างตอบแทนจริง (เช่น รับซื้อไฟฟ้าพลังน้ำ `powerPurchaseBPerYr`, เปิดสิทธิ์ท่าเรือผ่านแดน `transitPortAccess` ให้รัฐต้นน้ำที่ไม่มีทางออกทะเล, หรือลดภาษีนำเข้า) แลกกับ `guaranteedMinFlowPct` รัฐต้นน้ำจะตอบตกลงก็ต่อเมื่อมูลค่าผลตอบแทนสูงกว่ามูลค่าการกักน้ำเพื่อใช้เอง |
| **2. ลงทุนทดแทนในประเทศ (`BUILD_DESALINATION_OR_EFFICIENCY`)** | `U_adapt = 25 + (st.treasuryB / st.gdpB * 180) + (st.techLevel * 0.35) + (hasCoastalCities ? 20 : -30) - (debtToGdpPct * 0.25)` | สร้างโรงผลิตน้ำจืดจากทะเลหรือระบบชลประทานอัจฉริยะ: หักคลังจริง `capex`, เพิ่มการใช้พลังงาน `oil`/`cleanEnergy` ถาวร แต่ลดการพึ่งพาลุ่มน้ำข้ามพรมแดนลงอย่างยั่งยืน (เหมาะกับรัฐร่ำรวยหรือมีชายฝั่งยาว) |
| **3. บีบคั้นทางการทูตและคว่ำบาตร (`HYDRO_COERCION`)** | `U_coerce = 20 + (flowDeficitPct * 80) + (diplomaticClout * 0.30) + (treatyViolations * 15) - (relScore * 0.40)` | ยิง `finance.sanction_imposed` (`reason: 'HYDRO_DISPUTE'`), ระงับเส้นทางผ่านแดน/สินค้า, ยื่นเรื่องกดดันผ่านพันธมิตรภูมิภาค, และเพิ่ม `basinTensionIndex` + `threatPerception` |
| **4. ยกระดับสู่การปะทะชายแดน (`HYDRO_BORDER_CLASH`)** | `U_clash = -20 + (flowDeficitPct > 0.40 ? 45 : 0) + (pp.economicPressure * 0.55) + (militaryRatio * 25) - (downstreamFloodRiskPenalty) - (allyDeterrencePenalty)` | เกิดขึ้นได้เฉพาะเมื่อขาดน้ำวิกฤต (`> 40%`), เศรษฐกิจ/อาหารวิกฤตหนัก, และการเจรจาล้มเหลว โดยมี **Hydro-Deterrence Guard** ในสูตร AI (การโจมตีเขื่อนขนาดใหญ่ที่เต็มอ่างจะก่อคลื่นน้ำท่วมทำลายเมืองของฝ่ายปลายน้ำเอง จึงยับยั้ง AI ไม่ให้ทำลายเขื่อนอย่างไร้เหตุผล และมักเลือกกดดัน/ยึดพื้นที่ชายแดนแทน) |

### 3.3 ชั้นที่ 3 (Layer 3): ห่วงโซ่เมืองที่ถอดประกันภัยและการถอนสมอย้ายถิ่น (The Uninsurable City Cascade & Managed Retreat)

นี่คือหัวใจที่เชื่อมโยง **สภาพภูมิอากาศ ➔ ตลาดการเงิน/ประกันภัย ➔ งบดุลรัฐ ➔ การย้ายถิ่นประชากร ➔ แผนที่การเลือกตั้ง** เข้าด้วยกันอย่างสมบูรณ์แบบ:

#### ขั้นที่ 3A: คณิตศาสตร์ประกันภัยและการถอนตัวของเอกชน (Actuarial Repricing & Insurer Exit)
ทุกเดือนใน `Phase 3` เอนจินอัปเดต `expectedAnnualLossPct` (`EAL`) ของแต่ละเมืองจาก 2 ปัจจัยหลัก:
1. **ความเสี่ยงเชิงโครงสร้าง (Structural Hazard):** คำนวณจาก `effectiveElevationM` (ซึ่งลดลงจริงจากแผ่นดินทรุด!), `isCoastalOrDelta`, `heatStressDaysYr`, และลบด้วยประสิทธิภาพของ `floodDefenseLevel` (ซึ่งจะค่อยๆ เสื่อมสภาพ `-1.5/ปี` หากรัฐไม่จ่าย `defenseMaintenanceBPerYr`)
2. **ความทรงจำความสูญเสีย 5 ปีย้อนหลัง (5-Year Rolling Loss Experience):** ทุกครั้งที่เกิดภัยพิบัติ (`society.disaster_started`: น้ำท่วม, พายุไซโคลน, คลื่นความร้อน, ไฟป่า) สัดส่วนความเสียหายต่อทรัพย์สินเมืองจะถูกบันทึกเข้า `rollingLoss5YPct`
$$\text{EAL}_{\text{city}} = 0.45 \cdot \text{StructuralHazardLossPct} + 0.55 \cdot \text{WeightedAvg}(\text{rollingLoss5YPct})$$
$$\text{CombinedRatio} = \frac{\text{EAL}_{\text{city}} + \text{AdminAndReinsuranceCostPct}}{\text{avgPremiumRatePct}}$$

เมื่อบริษัทประกันเอกชน (`FINANCE_CREDIT` หรือ Global Reinsurance Pool) ขาดทุนต่อเนื่อง (`CombinedRatio > 1.05`) จะปรับเบี้ยขึ้น แต่เมื่อเบี้ยประกันทะลุขีดจำกัดความสามารถในการจ่ายของครัวเรือน (`avgPremiumRatePct > 3.2%` ของมูลค่าบ้าน/ปี) เอกชนจะเริ่มลด `privateCarrierSharePct` และเปลี่ยนสถานะเมืองด้วย **Schmitt-Trigger Hysteresis** (กันสถานะกระพริบไป-มาทุกเดือนตาม `DEV_06` ส่วนที่ 3.3):

| สถานะ `insurabilityStatus.tier` | เงื่อนไขเข้าสู่สถานะ (Entry Threshold) | เงื่อนไขฟื้นคืนสถานะ (Exit Hysteresis) | ผลกระทบทางเศรษฐกิจและการเงินทันที |
| :--- | :--- | :--- | :--- |
| **`INSURABLE`** | สถานะเริ่มต้น (`EAL < 1.2%`) | — | เบี้ยปกติ (`0.4%–0.9%`), สินเชื่อจำนอง `95%–100%`, ฐานภาษี `1.00x` |
| **`ELEVATED_PREMIUM`** | `EAL >= 1.2%` หรือ `privateCarrierSharePct < 75%` | `EAL < 0.9%` ต่อเนื่อง `12 เดือน` | เบี้ยพุ่ง `1.5%–3.0%`, `realEstateValuationIndex` ลด `-10%` ถึง `-20%`, ค่าครองชีพเพิ่ม (`pp.economicPressure`) |
| **`STATE_BACKSTOP_ONLY`** | `EAL >= 2.2%` & `privateCarrierSharePct < 35%` & รัฐเปิด `stateBackstopActive = true` | `EAL < 1.6%` & `privateCarrierSharePct >= 50%` ต่อเนื่อง `18 เดือน` | สินเชื่อจำนองประคองที่ `55%–70%` **แต่ทุกภัยพิบัติหักเงินสด `st.treasuryB` และบวกหนี้ `st.sovereignDebt.totalDebtB` โดยตรง** |
| **`UNINSURABLE`** | `EAL >= 3.2%` & `privateCarrierSharePct < 15%` (และรัฐไม่ค้ำประกันหรือค้ำไม่ไหวเพราะ `inDebtCrisis`) | `EAL < 1.8%` & `floodDefenseLevel >= 75` ต่อเนื่อง `24 เดือน` | **Mortgage Freeze:** `mortgageAvailabilityPct` ดิ่งเหลือ `5%–15%`, ราคาอสังหาฯ ดิ่ง `-35%` ถึง `-65%`, `municipalTaxBaseMultiplier` ร่วงเหลือ `0.40x–0.55x` |

#### ขั้นที่ 3B: กับดักการคลังของประกันภัยแห่งรัฐ (The State Backstop Fiscal Trap)
เมื่อเมืองเศรษฐกิจสำคัญเข้าใกล้ภาวะ `UNINSURABLE` รัฐบาล AI จะเผชิญทางแยกทางการเมือง:
- **เลือกอุ้มด้วยประกันภัยแห่งรัฐ (`ENABLE_STATE_BACKSTOP`):** ช่วยชะลอการพังทลายของราคาบ้านและรักษาคะแนนนิยมในเมืองชายฝั่งได้ชั่วคราว แต่เพิ่ม `stateBackstopExposureB` มหาศาล หากเกิดพายุใหญ่หรือน้ำท่วมซ้ำในเมืองนั้น เงินชดเชย (`damagePct * stateBackstopExposureB`) จะถูกหักออกจาก `st.treasuryB` ทันที และหากคลังไม่พอจะทบเข้า `st.sovereignDebt.totalDebtB` ยิง Event `climate.backstop_fiscal_shock` ตรงเข้าสู่ `DEV_06` Chain 2 (ดัน `bondYieldPct` สูงขึ้น และอาจลุกลามถึง `inDebtCrisis`!)
- **ไม่เข้าอุ้ม หรือยกเลิกการอุ้มเพราะคลังตึงตัว:** เมืองเข้าสู่สถานะ `UNINSURABLE` เต็มรูปแบบ กระตุ้นให้เกิด **Managed Retreat** เร็วขึ้นแต่รักษาวินัยการคลังของประเทศไว้ได้

#### ขั้นที่ 3C: การถอนสมอย้ายถิ่นแบบอนุรักษ์ประชากร 100% และการพลิกแผนที่เลือกตั้ง (Managed Retreat & Electoral Redistricting)
เมื่อเมืองอยู่ในสถานะ `UNINSURABLE` (หรือ `ELEVATED_PREMIUM` ขั้นรุนแรงต่อเนื่อง) แรงผลักทางเศรษฐกิจจะก่อให้เกิดการย้ายถิ่นภายในประเทศแบบถาวรใน `Phase 4` โดย **แก้ปัญหาประชากรหาย 55% จาก `OV_05` อย่างเด็ดขาด**:

1. **อัตราการย้ายออกรายเดือน (Organic Out-Migration Flow):**
   $$\Delta P_{\text{retreat}} = \text{city.popM} \times \text{clamp}\left(0.0015 + (1 - \text{mortgageAvailabilityPct}/100) \cdot 0.0045 + (\text{buyoutBonus}),\; 0,\; 0.009\right)$$
   *(ย้ายออกเฉลี่ย `2%–10%` ต่อปีตามความรุนแรงและโครงการซื้อคืนบ้านของรัฐ ไม่ใช่วาร์ปหายทั้งเมืองในเดือนเดียว)*
2. **การเลือกเมืองปลายทางตอนในอย่างเป็นกลาง 100% (Neutral Inland Destination Scoring):**
   คัดเลือกเมืองในรัฐเดียวกัน (ที่ `!dest.isOccupied && dest.id !== origin.id`) ด้วยคะแนนแรงดึงดูด:
   $$\text{Attractiveness}(d) = (d.\text{insurabilityStatus.tier} === \text{'INSURABLE'} ? 40 : 5) + \min(25, d.\text{elevationM} \cdot 0.25) + d.\text{economy} \cdot 0.25 + d.\text{infrastructure} \cdot 0.20 - d.\text{climateHazardScore} \cdot 0.35$$
   *(ใช้ Seeded Fisher-Yates tie-break เมื่อคะแนนใกล้เคียง ห้ามใช้ `.find()` จากลำดับอาเรย์)*
3. **กฎอนุรักษ์ประชากรและทุน 1:1 (Strict Conservation Law):**
   - หัก `originCity.popM -= deltaPopM` และบวก `destCity.popM += deltaPopM` ในสัดส่วน **1.0000 เท่ากันเป๊ะ** (บันทึกประวัติลง `originCity.insurabilityStatus.cumulativeRetreatOutflowM += deltaPopM` — ไม่มีประชากรหายลงหลุมดำ!)
   - **การย้ายฐานบริษัท (`world.companies`):** บริษัทเอกชน (ยกเว้นท่าเรือ/เหมืองแร่ที่ติดภูมิศาสตร์) ที่มีสำนักงานใหญ่ในเมือง `UNINSURABLE` จะเพิ่มโอกาสย้าย `co.cityId` ไปยัง `destCity.id` พร้อมโอนฐานเศรษฐกิจ `city.economy` และภาษีอย่างอนุรักษ์
4. **การพลิกแผนที่การเมืองและเขตเลือกตั้ง (Electoral Redistricting & Fiscal Cleavage):**
   - ทุกสิ้นไตรมาสใน `Phase 6` คำนวณ `city.insurabilityStatus.electoralWeight = city.popM / stateTotalPopM` ใหม่ทั้งประเทศ
   - เมื่อเมืองตอนในมีประชากรและน้ำหนักเขตเลือกตั้งเพิ่มขึ้น ขณะที่เมืองชายฝั่งหดตัวและต้องการงบสร้างเขื่อนกันคลื่น/อุ้มประกันภัย เกิด **ความแตกแยกเชิงผลประโยชน์ทางภูมิศาสตร์ (Coastal Relief vs. Inland Taxpayer Cleavage)** ใน `st.partyV260`:
     - พรรคที่มีฐานเสียงหลักในเมืองเสี่ยงภัยจะผลักดันกฎหมาย `FLOOD_DEFENSE_BOND` หรือ `STATE_INSURER_BACKSTOP`
     - พรรคที่มีฐานเสียงในเมืองตอนในที่กำลังเติบโต (ซึ่งต้องแบกรับราคาที่ดินที่สูงขึ้นและภาระภาษี) จะผลักดัน `MANAGED_RETREAT_BUYOUT` หรือคัดค้านการอุ้มหนี้เมืองชายฝั่ง ส่งผลต่อผลการเลือกตั้ง การจัดตั้งรัฐบาลผสม และการจัดสรรงบประมาณชาติอย่างเป็นธรรมชาติ!

## ส่วนที่ 4: การบูรณาการกับ `WorldEventBus`, งบประมาณสมรรถนะ, เกราะป้องกันความเป็นกลาง และหน้าจอ Observer UI

### 4.1 ตำแหน่งการทำงานใน Single 9-Phase `stepDay` Pipeline (`DEV_06`)

เพื่อไม่ให้เกิด Monkey-Patching หรือ Race Condition, IDEA-04 ถูกผูกเข้ากับ 9 เฟสของ `stepDay` อย่างเป็นระเบียบ:

| เฟส (`DEV_06`) | หน้าที่ของโมดูล IDEA-04 | ความถี่ (Cadence) | สัญญาณที่ยิงเข้า `WorldEventBus` |
| :---: | :--- | :--- | :--- |
| **P0** | รับคำสั่ง God-Sandbox (`sandbox.hydro_megadrought`, `sandbox.dam_commissioned`, `sandbox.city_flood_defense`) ➔ ล้างแคชทันที | ทุก Tick (เมื่อมีคิว) | `sandbox.entity_edited` |
| **P2** | คำนวณสมดุลมวลน้ำลุ่มน้ำ (`stepRiverBasinsMonthly`), ความคืบหน้าเขื่อน, การสูบน้ำบาดาล & แผ่นดินทรุด ➔ อัปเดต `foodGrain`, `cleanEnergy`, `grainPriceIndex` | ทุก 30 วัน (`t % 30 === 5`) | `hydro.flow_deficit`, `hydro.dam_state_changed`, `hydro.treaty_violated` |
| **P3** | คำนวณ `EAL` ประกันภัย, อัปเดต `insurabilityStatus` (พร้อม Hysteresis), คิด `municipalTaxBaseMultiplier`, หักค่าบำรุงเขื่อนกันคลื่น และตัดจ่าย `stateBackstop` เมื่อมีภัยพิบัติ | ทุก 30 วัน (`t % 30 === 12`) + Reactive เมื่อเกิดภัยพิบัติ | `climate.insurability_changed`, `climate.backstop_fiscal_shock` |
| **P4** | ประมวลผลคลื่น `Managed Retreat` (ย้าย `city.popM` แบบอนุรักษ์ 1:1 และย้าย `co.cityId` ของบริษัท) | ทุก 30 วัน (`t % 30 === 19`) | `climate.managed_retreat_wave` |
| **P6** | อัปเดต `electoralWeight` ตามประชากรใหม่, ป้อนแรงเสียดทาน `Coastal vs. Inland` เข้า `st.partyV260` และคิวร่างกฎหมาย | ทุก 90 วัน (`t % 90 === 25`) | `politics.redistricting_shifted` |
| **P7** | รัน Hydro-Diplomacy AI (เจรจาสนธิสัญญาลุ่มน้ำ, ลงทุนน้ำจืด, คว่ำบาตร, ปะทะชายแดน) บนรัฐที่ได้รับผลกระทบ | ทุก 30 วัน (`t % 30 === 26`) | `hydro.treaty_signed`, `finance.sanction_imposed` |
| **P8** | ตรวจ Conservation Assertions (มวลน้ำ + ประชากรย้ายเมือง `drift < 0.001M`), เขียน Chronicle ภาษาไทยแบบ Atomic | ท้ายทุก Tick ที่มีการยิง Event | `drainAll()` (Final Barrier) |

### 4.2 สัญญา Payload มาตรฐานของ `WorldEventBus` (Signal Contracts)

| Topic | Canonical Payload Contract | Priority Chain (`P0` ➔ `P5`) |
| :--- | :--- | :--- |
| **`hydro.flow_deficit`** | `{ basinId, nodeId, stateId, flowRatio, deficitPct, primaryCause: 'DROUGHT'\|'DAM_FILLING'\|'HOARDING'\|'COERCION' }` | `P2`: ลด `foodGrain`/`cleanEnergy` + เพิ่มสูบน้ำบาดาล ➔ `P3`: ดัน `grainPriceIndex` ➔ `P4`: กระตุ้น Hydro-Diplomacy AI ➔ `P5`: Chronicle |
| **`hydro.dam_state_changed`** | `{ damId, basinId, ownerStateId, prevStatus, status, operatingMode, capacityKm3 }` | `P0`: อัปเดตดัชนีเขื่อน ➔ `P2`: ปรับ `basinTensionIndex` ➔ `P4`: รัฐปลายน้ำคำนวณ `ThreatPerception` & Utility ➔ `P5`: Chronicle |
| **`hydro.treaty_violated`** | `{ treatyId, basinId, violatorStateId, affectedStateIds, shortfallPct, streakMonths }` | `P2`: ลด `complianceScore` & ความสัมพันธ์ทวิภาคี ➔ `P4`: พิจารณา `HYDRO_COERCION` / ระงับข้อตกลงไฟฟ้า-ท่าเรือ ➔ `P5`: Chronicle |
| **`hydro.treaty_signed`** | `{ treatyId, basinId, upstreamStateIds, downstreamStateIds, guaranteedMinFlowPct, quidProQuo }` | `P1`: ผูกสัญญาซื้อไฟฟ้า/ท่าเรือ/ลดภาษี ➔ `P2`: ลด `basinTensionIndex` ➔ `P5`: Chronicle |
| **`climate.insurability_changed`** | `{ cityId, stateId, prevTier, tier, ealPct, privateCarrierSharePct, mortgageAvailabilityPct }` | `P2`: ปรับ `realEstateValuationIndex` & `municipalTaxBaseMultiplier` ➔ `P3`: ปรับ `needsV270` (`CONSTRUCTION`/`FINANCE`) ➔ `P4`: รัฐประเมิน `STATE_BACKSTOP` ➔ `P5`: Chronicle |
| **`climate.backstop_fiscal_shock`** | `{ cityId, stateId, payoutB, addedDebtB, newBondYieldPct }` | `P1`: หัก `st.treasuryB` / บวก `sovereignDebt.totalDebtB` ➔ `P2`: `recomputeCreditRatingV210` ➔ `P3`: ส่งต่อ Chain 2 (`inDebtCrisis`) ➔ `P5`: Chronicle |
| **`climate.managed_retreat_wave`** | `{ stateId, originCityId, destCityId, movedPopM, relocatedCompaniesCount }` | `P1`: ยืนยัน `origin.popM + dest.popM` คงที่ 100% ➔ `P2`: อัปเดต `electoralWeight` + แรงกดดันที่อยู่อาศัยเมืองปลายทาง ➔ `P5`: Chronicle |

### 4.3 งบประมาณสมรรถนะและหน่วยความจำ (Performance & Memory Budget ตาม `DEV_08`)

เพื่อรักษาเพดานรวมของทั้งเอนจินให้ต่ำกว่า **`< 5.0 ms/tick`**, P99 `< 15 ms`, และ Save Gzipped `< 800 KB` ณ Year 20:

- **งบเวลา CPU ของ IDEA-04:** จัดสรรเพดานไม่เกิน **`<= 0.18 ms/tick` (Amortized)** และ Max Spike **`<= 1.2 ms`** ในวันที่รันรอบรายเดือน โดยแยกวันรัน (Staggered Cadence: `t % 30 === 5, 12, 19, 26`) ไม่ให้ไปชนกับวันขึ้นเดือนใหม่ (`t % 30 === 0`) หรือวันสิ้นปี (`dayOfYear === 365`)
- **ความซับซ้อนเชิงอัลกอริทึม:**
  - `stepRiverBasinsMonthly`: `O(B + N + D)` โดย $B \approx 16$ ลุ่มน้ำ, $N \approx 65$ โหนด, $D \le 80$ เขื่อน ➔ ใช้เวลา `< 0.08 ms`
  - `stepCityInsurabilityMonthly`: `O(C)` โดย $C \approx 320$ เมือง ➔ ใช้เวลา `< 0.25 ms` (และ Cache `inlandCandidatesByStateId` แบบ Dirty-Flag เฉพาะเมื่อเมืองเปลี่ยนเจ้าของหรือเปลี่ยน `tier` เพื่อหลีกเลี่ยง `O(C^2)` ในขั้นตอน Managed Retreat)
- **งบหน่วยความจำและไฟล์เซฟ:**
  - `rollingLoss5YPct` เป็น Fixed Array ขนาด 5 ช่องเสมอ (Zero Unbounded Growth ตลอด 20 ปี)
  - ประวัติสนธิสัญญาที่สิ้นสุดแล้วและรายงานรายปีเก็บใน Ring Buffer สูงสุด 32 รายการ
  - พื้นที่จัดเก็บส่วนเพิ่มรวมใน RAM **`<= 1.2 MB`** และขนาดไฟล์เซฟหลังบีบอัด Gzip เพิ่มขึ้นไม่เกิน **`+35 ถึง +45 KB`** (คิดเป็น `< 5.5%` ของงบ `800 KB`)

### 4.4 เกราะป้องกันความเป็นกลางสมบูรณ์ 100% (Strict Neutrality Guardrails ตาม `DEV_04`)

1. **ชุดข้อมูลตั้งต้นสมมาตรทั่วโลก (Global Symmetrical Basin Seed):** ณ ปี 2026 สร้างลุ่มน้ำข้ามพรมแดนครอบคลุมครบทุกทวีปอย่างเท่าเทียม ได้แก่ **เอเชีย** (โขง, สินธุ, พรหมบุตร-คงคา, อามูร์ดาร์ยา-ซีร์ดาร์ยา, ไทกริส-ยูเฟรติส), **แอฟริกา** (ไนล์, แซมเบซี, ไนเจอร์, คองโก), **ยุโรป** (ดานูบ, ไรน์), **อเมริกาเหนือ** (โคโลราโด-ริโอแกรนด์, โคลัมเบีย), และ **อเมริกาใต้** (ปารานา-ลาปลาตา, แอมะซอน) พร้อมข้อมูลภูมิศาสตร์ชายฝั่ง/ความสูง/ชั้นหินอุ้มน้ำจริงครบทุกเมืองของทั้ง 60 รัฐ
2. **ห้ามมีเงื่อนไขชื่อประเทศ (Zero Country-ID Branching):** Static Neutrality Linter ต้องตรวจจับและบล็อกโค้ดทุกบรรทัดใน `src/hydro_climate.js` ที่อ้างอิง String Literal ของรหัสประเทศ (เช่น `'EG'`, `'ET'`, `'TH'`, `'US'`, `'CN'`, `'IN'`, `'PK'`) หรือชื่อลุ่มน้ำเฉพาะเจาะจงในตรรกะการคำนวณ
3. **Zero Array-Order Bias:** การวนลูปประเมินการเจรจาสนธิสัญญา การสร้างเขื่อน และการย้ายฐานบริษัทต้องวนผ่านดัชนีที่สับเปลี่ยนด้วย `seededShuffle(keys, rng)` ทุกครั้ง และต้องผ่าน **A/B Reversed-Order Symmetry Probe** (สลับลำดับ `Object.keys(world.states)` และ `world.riverBasins` แล้วค่าเฉลี่ยสถิติ 5 ปีต้องไม่เอียงเข้าข้างกลุ่มต้นแถว)

### 4.5 หน้าจอผู้สังเกตการณ์ (Observer UI Views — ภาษาไทยสมบูรณ์ตาม `DEV_07`)

1. **แผนที่ซ้อนทับกระแสน้ำลุ่มน้ำข้ามพรมแดน (River Basin Flow Overlay):**
   - ปุ่มสลับเลเยอร์บนแผนที่โลก (`แผนที่ลุ่มน้ำ`) วาดเส้นลำน้ำเชื่อมระหว่างโหนดต้นน้ำ-ปลายน้ำด้วยสีตาม `currentFlowRatio`: ฟ้าเข้ม (`>= 0.95` ปกติ), เหลืองอำพัน (`0.75–0.94` ตึงเครียด), แดงเข้ม (`< 0.75` ขาดน้ำวิกฤต)
   - หมุดเขื่อนแสดงสถานะ (`กำลังก่อสร้าง`, `กำลังกักเก็บน้ำ`, `กักน้ำเชิงยุทธศาสตร์`) คลิกที่เส้นลุ่มน้ำเพื่อเปิด **Basin Dossier** แสดงกราฟน้ำท่า 5 ปี, สนธิสัญญาที่ใช้อยู่, และรายการผลประโยชน์ต่างตอบแทน
2. **ตารางเฝ้าระวังเมืองเสี่ยงถอดประกัน (Uninsurable Cities Watchlist):**
   - แท็บย่อยในหน้าต่างเศรษฐกิจ/สังคมโลก แสดงรายการเมืองทั่วโลกที่อยู่ในสถานะ `ถอดประกันภัย (UNINSURABLE)`, `รัฐค้ำประกันฉุกเฉิน (STATE BACKSTOP)`, หรือ `เบี้ยเสี่ยงสูง (ELEVATED)` เรียงตาม `EAL%` หรือยอดประชากรถอนสมอ (`cumulativeRetreatOutflowM`)
   - คอลัมน์หลัก: `เมือง / ประเทศ`, `ระดับความสูงสุทธิ (รวมแผ่นดินทรุด)`, `สถานะประกันภัย`, `สัดส่วนประกันเอกชน %`, `สินเชื่อจำนอง %`, `ภาระค้ำประกันรัฐ ($B)`, และ `ยอดย้ายถิ่นตอนใน (ล้านคน)` — โดยไม่มีการล็อก default เป็นประเทศใดประเทศหนึ่ง
3. **พงศาวดารสนธิสัญญาลุ่มน้ำและการย้ายเมือง (Hydro-Treaty & Retreat Chronicle — ภาษาไทย):**
   - เทมเพลตภาษาไทยที่ผ่าน Null-Safe Contract (ห้ามมี `"undefined"` โดยเด็ดขาด) และมีลิงก์คลิกเปิดหน้า Dossier (`basin:<id>`, `city:<id>`, `state:<id>`, `treaty:<id>`) ตัวอย่าง:
     - *"[ลุ่มน้ำ] การกักเก็บน้ำของเขื่อนตอนบนใน [รัฐต้นน้ำ] ประกอบกับภาวะน้ำน้อย ทำให้ปริมาณน้ำไหลลง [รัฐปลายน้ำ] ลดลงเหลือ [62%] ของค่าปกติ — ผลผลิตธัญพืชและไฟฟ้าพลังน้ำเริ่มหดตัว"*
     - *"[สนธิสัญญาน้ำ] [รัฐต้นน้ำ] และ [รัฐปลายน้ำ] ลงนามข้อตกลงแบ่งปันน้ำลุ่มน้ำ [ชื่อลุ่มน้ำ] รับประกันน้ำขั้นต่ำ [75%] แลกกับสัญญารับซื้อไฟฟ้าพลังน้ำมูลค่า [$1.8B/ปี] และสิทธิ์ใช้ท่าเรือผ่านแดน"*
     - *"[วิกฤตประกันภัย] บริษัทประกันภัยเอกชนถอนตัวจาก [ชื่อเมือง] หลังอัตราความสูญเสียเฉลี่ยทะลุ [3.6%/ปี] — สินเชื่อจำนองหดตัวเหลือ [12%] และเริ่มเกิดกระแสการย้ายถิ่นฐานและสำนักงานใหญ่สู่ [เมืองตอนใน]"*

## ส่วนที่ 5: เครื่องมือทดลอง God-Sandbox (Edit-Only Experiment Hooks) และชุดทดสอบ CI

### 5.1 ชุดทดลองใน Edit Hub (ผ่าน `world._pendingSandboxEdits` ➔ `Phase 0` ➔ `WorldEventBus`)

ทุกการแก้ไขใน God-Sandbox เป็นการปรับสถานะทางกายภาพหรือโครงสร้างพื้นฐาน ณ ปัจจุบัน แล้วปล่อยให้ AI และกฎฟิสิกส์ของโลกตอบสนองต่อเอง 100% (พร้อมล้างแคชและกระตุ้น `ThreatPerception` ทันทีตาม `DEV_06` Chain 6):

| เครื่องมือ God-Sandbox | พารามิเตอร์ที่ผู้เล่นปรับได้ | ห่วงโซ่โดมิโนที่คาดว่าจะสังเกตเห็นได้ |
| :--- | :--- | :--- |
| **1. สั่งภัยแล้งภูมิภาคต่อเนื่อง (`Trigger Regional Megadrought`)** | เลือกลุ่มน้ำ (`basinId`), ระยะเวลา (`12–60 เดือน`), ระดับความรุนแรง (`0.45x–0.70x` น้ำท่า) | รัฐต้นน้ำเปลี่ยนเขื่อนเป็นโหมด `HOARDING` เพื่อรักษาไฟฟ้า ➔ รัฐปลายน้ำขาดน้ำ/สูบน้ำบาดาลจนแผ่นดินทรุด ➔ ทดสอบว่าสนธิสัญญาน้ำจะรอดหรือพังทลาย |
| **2. สร้างหรือปรับโหมดเขื่อนต้นน้ำ (`Commission / Throttle Upstream Dam`)** | เลือกโหนดต้นน้ำ, ตั้งความจุอ่าง (`10–120 km³`), กำลังผลิตไฟฟ้า, สลับสถานะ `FILLING` หรือโหมด `COERCIVE_THROTTLE` | ทดสอบสมดุลการต่อรอง: รัฐปลายน้ำจะยอมเซ็นสัญญารับซื้อไฟฟ้า/เปิดท่าเรือ, ทุ่มงบสร้างโรงผลิตน้ำจืด, หรือเปิดศึกคว่ำบาตร/ปะทะชายแดน |
| **3. อัดงบเขื่อนกันคลื่นหรือสลับนโยบายประกันภัย (`Flood-Barrier & Backstop Sandbox`)** | เลือกเมืองใดก็ได้, ปรับ `floodDefenseLevel` (`0–100`), เปิด/ปิด `stateBackstopActive`, หรือปรับ `subsidenceCumulativeCm` | ทดสอบ 2 ทฤษฎีตรงข้าม: (ก) การสร้างเขื่อนกันคลื่นระดับ `85+` ดึงบริษัทประกันเอกชนกลับมาได้จริงหลังผ่าน Hysteresis 24 เดือนหรือไม่ และ (ข) การเปิด `State Backstop` โดยไม่สร้างเขื่อนกันคลื่นจะลากคลังประเทศเข้าสู่ `inDebtCrisis` เร็วแค่ไหน |
| **4. วิกฤตตลาดประกันภัยต่อโลก (`Global Reinsurance Shock`)** | เพิ่ม `reinsuranceSpreadBps` ทั่วโลก (`+150` ถึง `+500 bps`) นาน `12–36 เดือน` | สังเกตว่ามหานครชายฝั่งกลุ่มเปราะบางในหลายทวีปเข้าสู่ `UNINSURABLE` พร้อมกัน เกิดคลื่น `Managed Retreat` และพลิกขั้วการเมืองภายในหลายประเทศพร้อมกันอย่างไร |

### 5.2 ชุดทดสอบอัตโนมัติระดับ CI Gate (4 Mandatory Verification Probes)

ก่อนผนวกรวม IDEA-04 เข้าสู่สายหลักของ World 2026 v3.0+ สคริปต์ทดสอบ `test_idea04_hydro_insurance_v300.js` ต้องผ่านเกณฑ์ 100% บน `stepDay` จริง:

1. **Probe H-1 (Hydrological Mass Conservation & Layer 1–2 Cascade):** สั่ง `megadroughtFactor = 0.55` นาน 36 เดือนบนลุ่มน้ำที่มีเขื่อนต้นน้ำ ➔ ตรวจว่าสมการ $Q_i$ อนุรักษ์มวลน้ำ (`drift < 0.01 km³`), `foodGrain` และ `cleanEnergy` ของรัฐปลายน้ำลดลงจริง, `aquifer.currentStockKm3` ลดลงและ `subsidenceCumulativeCm` เพิ่มขึ้น, และรัฐปลายน้ำตัดสินใจผ่าน AI Utility (เจรจา/สร้างน้ำจืด/คว่ำบาตร) ภายใน 365 วัน
2. **Probe H-2 (Actuarial Hysteresis & State Backstop Fiscal Contagion):** ยิงภัยพิบัติน้ำท่วมซ้ำ 3 ครั้งในเมืองชายฝั่งที่เปิด `stateBackstopActive = true` ➔ ตรวจว่า `EAL` พุ่ง, `st.treasuryB` ถูกหักจริง (หรือ `sovereignDebt.totalDebtB` เพิ่มขึ้นและ `bondYieldPct` สูงขึ้น), และเมื่อปิด Backstop เมืองต้องเปลี่ยนเป็น `UNINSURABLE` พร้อม `mortgageAvailabilityPct <= 20%` โดยไม่กระพริบสถานะสลับไป-มาในรอบ 12 เดือน
3. **Probe H-3 (100% Population Conservation on Managed Retreat & Electoral Shift):** รันเมือง `UNINSURABLE` ต่อเนื่อง 730 วัน ➔ ตรวจว่า `originCity.popM` ลดลง, `destCity.popM` (เมืองตอนในที่ `elevationM` สูงกว่าและ `INSURABLE`) เพิ่มขึ้นในจำนวนเท่ากันเป๊ะ (`|sumPopBefore - sumPopAfter| < 0.001M`), `destCity.insurabilityStatus.electoralWeight` เพิ่มขึ้น, และมีบริษัทเอกชนย้าย `co.cityId` เข้าเมืองตอนในจริง
4. **Probe H-4 (Strict Neutrality, Perf Budget & Save/Load Determinism):** รัน A/B Test สลับลำดับคีย์ลุ่มน้ำและเมือง ➔ ความเบี่ยงเบนเชิงสถิติ `< 5%`, Static Linter พบ `0` Country-ID Hardcodes, เวลาเฉลี่ยของโมดูล IDEA-04 `<= 0.18 ms/tick`, และ `Save → Load → +180 ticks` ตรงกับ Uninterrupted Run ระดับ Bit-Exact `100%`
