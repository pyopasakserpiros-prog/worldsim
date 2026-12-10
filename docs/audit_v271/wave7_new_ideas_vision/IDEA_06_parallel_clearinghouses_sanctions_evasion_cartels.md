# IDEA-06 — พิมพ์เขียวระบบการเงินคู่ขนาน กลุ่มค้าเถื่อนข้ามชาติ และการยึดทรัพย์สินข้ามแดน (Parallel Financial Clearinghouses, Barter Corridors & Sovereign Asset Seizure Cascades)

**รหัสพิมพ์เขียว:** `IDEA-06` (Wave 7 — World 2026 `v3.0+` Living-World Systems Vision)  
**ผู้จัดทำ:** Lead Systems Designer `IDEA-06` (READ-ONLY — ไม่มีการแก้ไขไฟล์ใน `world2026_dev/`)  
**เอกสารอ้างอิงหลัก:** `OV_02_holistic_macro_economy_finance.md`, `OV_07_holistic_cross_system_domino_matrix.md`, `DEV_06_unified_domino_event_bus_spec.md`, `DEV_08_performance_memory_budget_guide.md`  
**สถานะความพร้อม:** Implementation-Ready Architectural Blueprint (`v3.0+` Modular Pipeline)

## บทสรุปแนวคิดและปรัชญาการออกแบบ (Vision & Non-Negotiable Philosophy)

ในโลกแห่งความเป็นจริง การคว่ำบาตรทางการเงินและการลดการพึ่งพาสกุลเงินสำรองหลัก (De-Dollarization หรือ De-Risking จากสกุลเงินครอบงำใดๆ) ไม่ใช่ "ปุ่มสวิตช์เปิด-ปิด" ที่กดแล้วการค้าหายวับไปในอากาศ แต่คือ **เครือข่ายท่อส่งเงินตราที่มีชีวิต (Living Settlement Network)** ซึ่งเต็มไปด้วยแรงเสียดทาน ต้นทุนธุรกรรม ความเชื่อมั่นเชิงสถาบัน และผลกระทบภายนอกที่ไม่ได้ตั้งใจ (Unintended Trust Externalities)

พิมพ์เขียว `IDEA-06` เปลี่ยนระบบคว่ำบาตรของ **World 2026 `v3.0+`** จากกลไกหักเปอร์เซ็นต์แบบทวิภาคีใน `v2.7.1` ให้กลายเป็น **ระบบนิเวศรางชำระเงินหลายชั้น (Multi-Rail International Settlement Ecosystem)** ภายใต้กฎเหล็ก 3 ประการที่ห้ามละเมิด:

1. **การอุบัติขึ้นแบบออร์แกนิก 100% (100% Organic & Natural Emergence):** ไม่มีสคริปต์บังคับให้โลกทิ้งสกุลเงินหลักหรือบังคับให้เกิดศูนย์เลี่ยงคว่ำบาตร ทุกการย้ายทุนสำรอง การเปิดเส้นทางแลกเปลี่ยนสินค้า (Barter) และการเติบโตของเครือข่ายค้าเถื่อนข้ามชาติต้องเกิดจาก **ส่วนต่างราคา (Price Arbitrage), ต้นทุนแรงเสียดทาน (Settlement Friction), และความเสี่ยงการถูกอายัดทรัพย์สิน (Custody Risk)** ภายใต้กฎอนุรักษ์เงินตรา 1:1 (Zero Money Printing)
2. **ความเป็นกลางสมบูรณ์ 100% (100% Strict Neutrality):** กลไกทั้งหมดทำงานแบบ **Currency-Agnostic และ Bloc-Agnostic** หากในปี 2036 สกุลเงินของมหาอำนาจใด หรือสกุลเงินร่วมของพันธมิตรใหม่ที่เกิดจากการรวมชาติกลายเป็นสกุลเงินสำรองอันดับ 1 ของโลก กฎความเชื่อมั่น แรงกระเพื่อมการอายัดทรัพย์สิน และศูนย์กลางเลี่ยงคว่ำบาตรจะทำงานกับสกุลเงินนั้นด้วยสูตรคณิตศาสตร์เดียวกันทุกประการ ห้ามฮาร์ดโค้ดสิทธิ์พิเศษหรืออคติต่อรัฐใด (`US`, `CN`, `EU`, `RU`, `TH`, `AE`, `CH` ฯลฯ)
3. **โหมดผู้สังเกตการณ์บริสุทธิ์และกล่องทรายพระเจ้าแบบแก้ไขอย่างเดียว (Pure Observer + God-Sandbox Edit-Only):** โลกเดินหน้าด้วย AI ของธนาคารกลาง รัฐบาล บริษัท และแก๊งค้าเถื่อนอย่างสมบูรณ์ ผู้เล่นเฝ้าสังเกตการณ์ผ่านแดชบอร์ดและแผนที่กระแสเงินเงา หรือใช้เครื่องมือ Edit-Only ใน God-Sandbox เพื่อทดลองจุดชนวนเหตุการณ์ (เช่น สั่งอายัดทุนสำรองมหาอำนาจ หรือตั้งสหภาพชำระเงินหนุนด้วยโภคภัณฑ์) แล้วดูโดมิโนลุกลามเองทั้งโลก

## ส่วนที่ 1: ทำไมระบบคว่ำบาตรเดิมจึงรู้สึกเป็น "สวิตช์ 0/1" และกระบวนทัศน์ใหม่แบบเครือข่ายรางชำระเงิน

### 1.1 ข้อบกพร่องเชิงโครงสร้างของระบบคว่ำบาตรใน `v2.7.1` (อ้างอิง `OV_02` & `OV_07`)

จากการตรวจสอบ `OV_02` (หมวด 2.3 และ 3.2) และ `OV_07` (ห่วงโซ่ที่ 2: ข้อต่อ `#11`–`#14`) ระบบคว่ำบาตรและสงครามการค้าใน `v2.7.1` มีความรู้สึกแข็งทื่อและผิดธรรมชาติจาก 5 สาเหตุรากเหง้า:

1. **การคว่ำบาตรเป็นแค่ตัวเลขลดทอนแบบ Binary:** การประกาศคว่ำบาตรระดับ 1–5 ใน `runTradeWarMonthlyCycleV230` เป็นเพียงการหักตัวคูณ GDP/เงินเฟ้อโดยตรง ไม่มี "ท่อส่งเงิน" จริง จึงเกิดช่องโหว่ย้อนแย้ง เช่น `JP` ถูกคว่ำบาตรครบ 59 รัฐแต่ส่งออกโต `+111.8%` (`R2W1-03-04`) หรือฝั่งผู้คว่ำบาตรไม่มีเพดานความเสียหายจนเศรษฐกิจโลกหดตัว `-22.7%` ใน 10 ปี
2. **การอายัดทุนสำรองขาดบัญชีรับฝากจริง (No Custody Ledger):** ใน `v2.7.1` การอายัด FX (`fxFrozenBy`) ไม่รู้ว่าเงินของรัฐเป้าหมายฝากอยู่ที่ประเทศใด และเมื่อปลดอายัด (`liftMeasuresBetweenV230:L18494`) ดันคืนเงินแบบฮาร์ดโค้ด `+$15B` เสมอ ทำให้เงินหายหรือเสกเพิ่มได้ ขณะที่ `dump_bonds` เสกทุนสำรองปลอมให้ `JP` ทะลุ `$5,484.1B` (`R2W4-02-01`)
3. **การย้ายทุนสำรองไปทองคำ/กลุ่มคู่แข่งไร้ต้นทุนและไร้แรงจูงใจ:** คำสั่ง `shift_reserves_to_gold_brics` (`L13405`) เสกทองคำจากอากาศจน `CN` สะสมทองคำ `1,068,018` ตันโดยไม่หัก `fxReservesB` และรัฐที่เป็นกลาง (Third-Party) ไม่เคยรู้สึกหวาดกลัวเมื่อเห็นผู้ออกสกุลเงินหลักยึดทรัพย์สินรัฐอื่น
4. **Evasion Hub สุ่มมั่วและไร้เศรษฐกิจจริง:** ระบบ Evasion Hub เดิมสุ่มเลือกรัฐศัตรูหรือผู้คว่ำบาตรเองมาเป็นทางผ่านถึง `38` ครั้งใน 36 เดือน และไม่มีรายได้ค่าธรรมเนียมตัวกลางหรือความเสี่ยงถูกคว่ำบาตรขั้นทุติยภูมิ (Secondary Sanctions)
5. **ไร้เศรษฐกิจนอกระบบและผลกระทบต่อความมั่นคงชายแดน:** เมื่อสินค้าขาดแคลนหนักใต้ Embargo ระดับ 4–5 ราคาตลาดมืดในโลกจริงจะพุ่งทะยานจนดึงดูดเครือข่ายลักลอบค้าเถื่อน แต่ใน `v2.7.1` ไม่มีกลไกรับช่วงส่วนต่างราคานี้ไปหล่อเลี้ยงการทุจริตผู้ว่าฯ ชายแดน หรือกลุ่มติดอาวุธ

### 1.2 กระบวนทัศน์ใหม่: เครือข่ายรางชำระเงิน 4 ชั้น (4-Tier Multi-Rail Settlement Paradigm)

ใน `v3.0+` การค้าระหว่างประเทศทุกรายการระหว่างรัฐคู่ค้า $A \leftrightarrow B$ จะถูกจัดเส้นทาง (Routed) ผ่าน **4 ประเภทรางชำระเงิน** โดยอัตโนมัติตามต้นทุนรวมต่ำสุดที่ถูกกฎหมาย (หรือหลีกเลี่ยงกฎหมายเมื่อรางหลักถูกตัด):

| ประเภทรางชำระเงิน (`railType`) | ตัวอย่างเชิงแนวคิด (Dynamic ในเกม) | ค่าเสียดทานธุรกรรม (`frictionPct`) | ขีดความสามารถรองรับ (`capacityFactor`) | ความเสี่ยงเชิงโครงสร้าง & ผลข้างเคียง (Structural Trade-Offs) |
| :--- | :--- | :---: | :---: | :--- |
| **1. `RESERVE_NETWORK`** (รางสกุลเงินสำรองหลัก) | รางสกุลเงินครอบงำโลก (เช่น รางดอลลาร์, รางยูโร, รางหยวน หรือรางพันธมิตรใหม่) | **`0.15% – 0.45%`** | **`1.00`** (สภาพคล่องลึกสุด) | ผู้ออกราง (`issuerStateId` / `governingBlocId`) มีอำนาจสั่ง **Disconnect** และ **Freeze/Confiscate** ทุนสำรองที่ฝากในเครือข่ายได้ แต่การใช้บ่อยจะทำลาย `sovereignTrustIndex` ของรางเอง |
| **2. `BILATERAL_SWAP`** (รางสวอปสกุลเงินท้องถิ่นทวิภาคี) | ข้อตกลงแลกเปลี่ยนสกุลเงินตรงระหว่าง 2 ธนาคารกลาง (Local-Currency Swap Line) | **`1.20% – 3.00%`** | **`0.45 – 0.70`** | ไม่ขึ้นกับผู้ออกรางหลัก แต่เกิดปัญหา **Trapped Currency Imbalance** หากดุลการค้าเอียงข้าง (รัฐผู้ส่งออกสะสมเงินสกุลท้องถิ่นที่เอาไปใช้ที่อื่นไม่ได้ ต้องเอาไปซื้อพันธบัตรหรือสินค้าจากคู่ค้าแทน) |
| **3. `COMMODITY_BARTER`** (ระเบียงแลกเปลี่ยนโภคภัณฑ์โดยตรง) | แลกน้ำมัน/ธัญพืช/แร่หายาก/ทองคำแท่งกับเครื่องจักร/ชิป/อาวุธแบบ Physical Clearing | **`4.50% – 9.50%`** | **`0.25 – 0.50`** | ภูมิคุ้มกันสูงต่อการตัดระบบธนาคาร **แต่ผูกติดกับเส้นทางกายภาพ 100%** — หากช่องแคบ (`world.chokepoints`) ถูกปิดหรือถูก Naval Blockade ปริมาณการค้าจะร่วงทันทีตาม `throughputFactor` |
| **4. `GREY_CLEARINGHOUSE`** (สำนักหักบัญชีสีเทา / ค้าเถื่อนข้ามแดน) | บริษัทเปลือกนอก (Shell Re-Invoicing), กองเรือมืด (Dark Fleet), โพยก๊วน/คริปโต, แก๊งลักลอบชายแดน | **`6.50% – 18.00%`** | **`0.10 – 0.35`** | รอดพ้นการคว่ำบาตร L4–L5 ได้บางส่วน **แต่สูบส่วนต่างราคามหาศาล** เข้าสู่ศูนย์เลี่ยงคว่ำบาตร (`sanctionEvasionHubs`) และกลุ่มค้าเถื่อน (`cartels`) ก่อให้เกิดคอร์รัปชันผู้ว่าฯ และทุนหนุนกลุ่มติดอาวุธ |

**กฎการจัดเส้นทางออร์แกนิก (Organic Settlement Routing Rule):**  
ทุกคู่ค้า $(A, B)$ จะคำนวณต้นทุนประสิทธิผลของแต่ละรางที่เชื่อมต่อได้:  
$$\text{EffectiveCost}(r) = \text{frictionPct}_r + \text{fxVolatilitySpread}_{A,B,r} + \text{custodyRiskPremium}_{A,B,r}$$  
ตราบใดที่ราง `RESERVE_NETWORK` เปิดให้ใช้และมี `sovereignTrustIndex` สูง รัฐและบริษัทเอกชนจะใช้รางหลักโดยธรรมชาติเพราะต้นทุนต่ำกว่า 10–30 เท่า **รางคู่ขนานจะเกิดและเติบโตได้จริงก็ต่อเมื่อรางหลักถูกใช้เป็นอาวุธ (Weaponized) หรือเกิดความหวาดระแวงเชิงระบบจนส่วนต่างความเสี่ยงสูงกว่าต้นทุนความเสียดทาน**

## ส่วนที่ 2: โครงสร้างข้อมูลหลักและ Unified Schema v3 Fields

เพื่อให้สอดคล้องกับ `DEV_03` (Unified Schema v3) และ `DEV_08` (Serialized Save `< 3.0 MB`, Zero Object Duplication) ข้อมูลทั้งหมดของ `IDEA-06` จะอยู่ภายใต้ namespace เดียวคือ `world.parallelFinanceV3` พร้อมฟิลด์ส่วนต่อขยายขนาดเล็กบน `world.states[stateId]` โดยเก็บเฉพาะ **Primitive Scalars และ ID References** เท่านั้น

```js
// Canonical Schema v3 Extension — world.parallelFinanceV3
export const PARALLEL_FINANCE_SCHEMA_V3 = {
  schemaVersion: 3,
  lastRebalanceTick: 0,

  // 1. รางชำระเงินระหว่างประเทศทั้งหมด (Hard Cap: <= 8 Rails)
  clearingRails: {
    // Key: railId (เช่น 'RAIL_USD_CORE', 'RAIL_EUR_SEPA', 'RAIL_CNY_CIPS', หรือ 'RAIL_DYN_01' ที่ AI/Sandbox สร้างใหม่)
    RAIL_USD_CORE: {
      id: 'RAIL_USD_CORE',
      name: 'Dollar-Linked Reserve Clearing Network',
      railType: 'RESERVE_NETWORK',        // 'RESERVE_NETWORK' | 'COMMODITY_UNION'
      issuerStateId: 'US',                // รัฐผู้ออก หรือ null หากเป็นสหภาพหลายรัฐ
      governingBlocId: null,              // allianceId หากบริหารร่วมแบบสหภาพ
      currencyCode: 'USD',
      commodityBacking: null,             // null | 'GOLD' | 'ENERGY_BASKET' | 'MULTI_COMMODITY'
      memberStateIds: ['US', 'GB', 'JP', 'DE'], // รัฐสมาชิกที่เชื่อมรางตรง
      disconnectedStateIds: [],           // รัฐที่ถูกตัดออกจากราง (เก็บคู่กับ reason/sinceTick)
      frictionPct: 0.22,                  // ค่าธรรมเนียม/ความเสียดทานพื้นฐาน (%)
      liquidityMoat: 92.0,                // ความลึกสภาพคล่อง (0-100) — ลดช้าด้วย Hysteresis
      globalSettlementSharePct: 54.0,     // สัดส่วนการชำระเงินโลกจริง (ผลรวมทุกราง <= 100%)
      sovereignTrustIndex: 86.0,          // ดัชนีความเชื่อมั่นผู้รับฝาก (0-100) — หัวใจ Layer 1
      freezeHistoryCount: 0,              // จำนวนครั้งที่สั่งอายัดทรัพย์สิน
      confiscationHistoryCount: 0,        // จำนวนครั้งที่สั่งยึดทรัพย์ถาวร (ทำลาย Trust หนัก 3x)
      foundedTick: 0
    }
  },

  // 2. บัญชีรับฝากทุนสำรองข้ามแดนแบบ Double-Entry (Conservation-Safe 100%)
  // Key: ownerStateId -> บอกว่าทุนสำรอง FX ของรัฐนี้ฝากไว้ที่ราง/รัฐรับฝากใดบ้าง
  fxReserveCustody: {
    // ตัวอย่าง: เงินสำรองของรัฐ X แบ่งฝากในรัฐรับฝากต่างๆ
    // กฎอนุรักษ์: sum(holdings[c].liquidB) + domesticVaultB === st.centralBank.fxReservesB (liquid)
    // เงินที่ถูกอายัดจะย้ายไป frozenB (ไม่หาย ไม่เสกเพิ่ม)
    STATE_X: {
      domesticVaultB: 18.5,               // เงินสด/สภาพคล่องในประเทศ (อายัดข้ามแดนไม่ได้)
      holdings: {
        // custodianStateId (หรือ railId) -> บัญชีรับฝาก
        US: { railId: 'RAIL_USD_CORE', liquidB: 45.0, frozenB: 0.0, confiscatedB: 0.0, yieldSkimmedB: 0.0, freezeStage: 'NONE', frozenSinceTick: 0 },
        DE: { railId: 'RAIL_EUR_CORE', liquidB: 22.0, frozenB: 0.0, confiscatedB: 0.0, yieldSkimmedB: 0.0, freezeStage: 'NONE', frozenSinceTick: 0 }
      },
      // ตัววัดความเสี่ยงที่รัฐนี้ประเมินต่อแต่ละราง (คำนวณใหม่รายเดือน, ไม่ต้องเก็บซ้ำใน Cache ใหญ่)
      perceivedRailRisk: {
        RAIL_USD_CORE: 14.2,
        RAIL_EUR_CORE: 11.8
      }
    }
  },

  // 3. ศูนย์กลางหักบัญชีและเลี่ยงการคว่ำบาตรที่อุบัติขึ้นเอง (Hard Cap: <= 16 Hubs)
  sanctionEvasionHubs: {
    // Key: hubStateId (เกิดแบบไดนามิกกับรัฐใดก็ได้ที่ผ่านเกณฑ์ภูมิศาสตร์/ความเป็นกลาง)
    HUB_STATE_ID: {
      stateId: 'HUB_STATE_ID',
      hubCityId: 'CITY_...',              // เมืองท่า/ศูนย์การเงินหลักของรัฐนั้น
      activeSinceTick: 120,
      servicedTargetIds: ['TARGET_A'],    // รัฐที่ถูกคว่ำบาตรซึ่งใช้ฮับนี้เป็นทางผ่าน
      monthlyTransitVolB: 8.4,            // มูลค่าการค้า/โอนเงินสีเทาที่ไหลผ่านต่อเดือน ($B)
      feeSpreadPct: 7.5,                  // ส่วนต่างค่าธรรมเนียมตัวกลางที่ฮับเก็บได้ (%)
      monthlyFeeRevenueB: 0.63,           // รายได้จริงเข้าคลัง/บริษัทการเงินของฮับ ($B/เดือน)
      secondarySanctionHeat: 42.0,        // ความร้อนแรงที่กลุ่มผู้คว่ำบาตรจับตามอง (0-100)
      complianceCrackdownLevel: 0,        // 0=ปล่อยผ่าน, 1=ตรวจเข้มบางส่วน, 2=กวาดล้าง (ลด Heat แต่เสียรายได้)
      shellCompanyCount: 14               // จำนวนบริษัทเปลือกนอกที่จดทะเบียน (เชื่อม Needs/Laundering)
    }
  },

  // 4. ระเบียงแลกเปลี่ยนโภคภัณฑ์และสวอปทวิภาคี (Hard Cap: <= 32 Corridors)
  barterCorridors: {
    // Key: corridorId (เช่น 'BARTER_A_B')
    BARTER_A_B: {
      id: 'BARTER_A_B',
      stateAId: 'STATE_A',
      stateBId: 'STATE_B',
      mode: 'COMMODITY_BARTER',           // 'BILATERAL_SWAP' | 'COMMODITY_BARTER'
      aExportsResource: 'oil',            // อ้างอิง Canonical Resource Keys ('oil', 'foodGrain', 'rareEarth', 'semiconductors', 'gold')
      bExportsResource: 'semiconductors',
      monthlyVolumeB: 3.2,                // มูลค่าสินค้าที่แลกเปลี่ยนต่อเดือน ($B)
      trappedCurrencyImbalanceB: 0.0,     // สำหรับ BILATERAL_SWAP: ยอดเงินสกุลคู่ค้าที่ค้างท่อ
      frictionPct: 6.2,
      chokepointIds: ['CHK_HORMUZ', 'CHK_MALACCA'], // ช่องแคบที่เส้นทางนี้พึ่งพา (เชื่อม Phase 2)
      effectiveThroughput: 1.0,           // อัปเดตจาก world.chokepoints และ Naval Blockade
      active: true
    }
  },

  // 5. เครือข่ายค้าเถื่อนข้ามชาติและเงินนอกระบบ (Hard Cap: <= 24 Cartels)
  cartels: {
    // Key: cartelId (สร้างจาก world.nextId)
    CARTEL_101: {
      id: 'CARTEL_101',
      name: 'Northern Border Shadow Syndicate', // สร้างชื่อแบบออร์แกนิกจากภูมิภาค/เมือง ไม่ฮาร์ดโค้ด
      sanctionedStateId: 'TARGET_A',
      transitStateId: 'NEIGHBOR_B',
      borderCityAId: 'CITY_A1',
      borderCityBId: 'CITY_B1',
      smuggledCategory: 'energy_and_chips',
      priceArbitragePct: 38.5,            // ส่วนต่างราคาตลาดมืด (%)
      monthlySmuggleVolB: 1.4,            // ปริมาณค้าเถื่อน ($B/เดือน)
      offBooksCapitalB: 4.8,              // ทุนสะสมนอกระบบ (อนุรักษ์จากส่วนต่างราคาจริง)
      corruptedGovernorIds: ['NPC_412'],  // ผู้ว่าฯ เมืองชายแดนที่รับสินบน (เชื่อม Scandal V240)
      fundedInsurgentStateIds: [],        // รัฐ/พื้นที่ที่มีกลุ่มติดอาวุธรับทุนจากแก๊งนี้
      launderedCompanyIds: ['COMP_88'],   // บริษัทอสังหาฯ/โลจิสติกส์ที่ใช้ฟอกเงิน
      heatLevel: 35.0,                    // แรงกดดันจากการปราบปราม (0-100)
      active: true
    }
  },

  // 6. ดัชนีสรุประดับโลกและ Ring Buffer สำหรับ Observer UI (Hard Cap: 64 Events)
  globalMetrics: {
    dominantRailId: 'RAIL_USD_CORE',
    worldReserveShareByRail: {},          // { railId: pct } ผลรวม === 100.0% เสมอ
    totalFrozenReservesB: 0.0,
    totalShadowTradeMonthlyB: 0.0,
    globalDeRiskingMomentum: 0.0          // อัตราเร่งการกระจายทุนสำรองโลก (-100 ถึง +100)
  },
  freezeRippleLog: []                     // Ring Buffer สูงสุด 64 รายการสำหรับ Asset-Freeze Ripple Tracker
};
```

**ฟิลด์เสริมระดับรัฐ (`world.states[stateId]` — เพิ่มเพียง 3 ฟิลด์ Scalar/Shallow):**
- `st.sovereignTrustIndex` (0–100): ความน่าเชื่อถือของรัฐนี้ในฐานะ "ผู้รับฝากทรัพย์สินและศูนย์กลางการเงิน" (หากรัฐนี้เป็นผู้ออกรางชำระเงิน ค่านี้จะซิงก์กับ `rail.sovereignTrustIndex`)
- `st.settlementFrictionAvgPct` (Number): ค่าเสียดทานการชำระเงินเฉลี่ยถ่วงน้ำหนักที่รัฐนี้กำลังแบกรับอยู่ (ส่งตรงเข้าสูตรต้นทุนนำเข้าและ `cb.inflationPct`)
- `st.shadowEconomySharePct` (0–45): สัดส่วนเศรษฐกิจนอกระบบที่หลุดจากฐานภาษี (ลดรายรับภาษีจริงของรัฐที่ถูกคว่ำบาตรหรือรัฐชายแดนที่ถูกแก๊งค้าเถื่อนแทรกซึม)

**กฎการอนุรักษ์ทางบัญชี (Double-Entry Conservation Invariants):**
1. **Reserve Custody Identity:** สำหรับทุกรัฐ $S$ ในโลก ยอดรวม `domesticVaultB + sum(holdings[c].liquidB)` ต้องเท่ากับ `st.centralBank.fxReservesB` ทุก Tick (tolerance `< 0.01B`) การอายัด (`FREEZE`) ย้ายเงินจาก `liquidB` ไป `frozenB` แบบ 1:1 และเมื่อปลดอายัด (`UNFREEZE`) ย้ายคืนจาก `frozenB` กลับ `liquidB` ตามยอดจริง 100% (กำจัดบั๊ก `+$15B` ใน `liftMeasuresBetweenV230` ถาวร)
2. **Gold Repatriation Identity:** การเพิ่มทองคำในทุนสำรอง (`shift_reserves_to_gold`) ต้องหัก `fxReservesB` จริงตามราคาทองคำตลาดโลก (`costB = deltaTonnes * goldPricePerTonneB`) ห้ามเสกทองคำฟรีเด็ดขาด (`OV_02` หมวด 2.1 ข้อ 5)
3. **Zero-Sum Fee & Arbitrage Identity:** รายได้ค่าธรรมเนียม `monthlyFeeRevenueB` ของ Evasion Hub และกำไร `offBooksCapitalB` ของ Cartel ต้องหักมาจากต้นทุนนำเข้า/ส่วนต่างราคาที่ผู้ซื้อในรัฐเป้าหมายจ่ายจริง (สะท้อนผ่าน `st.settlementFrictionAvgPct` และ `cb.inflationPct` ของรัฐเป้าหมาย)

## ส่วนที่ 3: กลไกเหตุและผลเชิงอุบัติ (Emergent Causal Mechanics) และห่วงโซ่โดมิโน 3 ชั้น

หัวใจของ `IDEA-06` คือการออกแบบ **ห่วงโซ่โดมิโน 3 ชั้นที่ป้อนกลับหากันอย่างเป็นธรรมชาติ** โดยทุกชั้นมีสมการคณิตศาสตร์ชัดเจน มี Schmitt-Trigger Hysteresis กันการแกว่งตัว และเชื่อมเข้ากับระบบที่มีอยู่แล้วใน World 2026

### ชั้นที่ 1 (Layer 1): การอายัดทรัพย์สินข้ามแดน ➔ วิกฤตสภาพคล่องฉับพลัน ➔ การประเมินความเสี่ยงการฝากทรัพย์สินใหม่ของชาติที่ 3 (`sovereignTrustIndex` Cascade)

เมื่อผู้ออกรางสกุลเงินสำรอง $I$ (หรือกลุ่มพันธมิตรผู้คุมราง $R$) ใช้มาตรการคว่ำบาตรการเงินขั้นสูงต่อรัฐเป้าหมาย $T$ จะแบ่งความรุนแรงเป็น **3 ขั้นตอนทางกฎหมาย (`freezeStage`)**:
- **Stage 1 — `FROZEN` (อายัดชั่วคราว):** ล็อก `holdings[I].liquidB -> frozenB` ทันที และตัด $T$ ออกจาก `rail.memberStateIds` (เข้า `disconnectedStateIds`)
- **Stage 2 — `YIELD_SKIMMED` (ริบดอกผล):** นำดอกเบี้ยพันธบัตร (`frozenB * bondYieldPct / 12`) โอนให้พันธมิตรหรือกองทุนฟื้นฟูของฝ่ายผู้คว่ำบาตร
- **Stage 3 — `CONFISCATED` (ยึดทรัพย์ถาวร):** โอนเงินต้น `frozenB` ออกจากบัญชีของ $T$ อย่างถาวร (`frozenB -> confiscatedB`)

**ผลกระทบ 2 ทางพร้อมกัน (Dual-Track Shock):**

1. **แรงกระแทกตรงต่อรัฐเป้าหมาย $T$ (Immediate Liquidity Shock):**
   - `T.centralBank.fxReservesB` ลดลงทันทีตามยอด `frozenB` จริง
   - หากสัดส่วนเงินที่ถูกอายัด `frozenRatio = frozenB / (liquidBefore + 0.01) >= 0.25`:
     - อัตราแลกเปลี่ยนร่วงทันที: `T.centralBank.exchangeRateIndex *= (1 - clamp(frozenRatio * 0.35, 0.05, 0.28))`
     - ความสามารถในการพยุงค่าเงิน (`defend_currency`) หดหาย และเสี่ยงผิดนัดชำระหนี้ (`finance.debt_default`) หากไม่สามารถจ่าย `annualDebtServiceB / 12` ในสกุลเงินรางหลักได้ (Technical Default)
     - ต้นทุนชำระเงินของ $T$ พุ่งขึ้นเพราะต้องหนีไปใช้ราง Layer 2 (`BILATERAL_SWAP` / `COMMODITY_BARTER`) และ Layer 3 (`GREY_CLEARINGHOUSE`)

2. **แรงกระเพื่อมภายนอกต่อชาติที่ 3 ที่ไม่เกี่ยวข้อง (Third-Party Custody Risk Reassessment):**
   - **ความเสียหายต่อ `rail.sovereignTrustIndex`:** ผู้ออกรางต้องจ่าย "ต้นทุนความเชื่อมั่น" ทุกครั้งที่ใช้รางเป็นอาวุธ โดยขึ้นกับระดับความรุนแรง ขนาดเศรษฐกิจเหยื่อ และความชอบธรรมทางการทูต:
     $$\Delta \text{Trust}_R = -\text{StageWeight} \times \ln\left(1 + \frac{\text{frozenB}}{25}\right) \times (1 - 0.45 \times \text{GlobalConsensusFactor})$$
     โดย $\text{StageWeight} = 3.5$ (`FROZEN`), $6.0$ (`YIELD_SKIMMED`), $12.5$ (`CONFISCATED`) และ $\text{GlobalConsensusFactor} \in [0, 1]$ คือสัดส่วนรัฐทั่วโลกที่เห็นพ้อง (เช่น ถ้ารัฐเป้าหมาย $T$ เป็นฝ่ายรุกรานในสงครามที่ชาติส่วนใหญ่ประณาม $\text{GlobalConsensusFactor}$ จะสูง ทำให้ความเชื่อมั่นรางลดลงน้อย แต่หากเป็นการอายัดฝ่ายเดียวโดยไร้ฉันทามติโลก ความเชื่อมั่นรางจะดิ่งหนัก!)
   - **การประเมินความเสี่ยงรายประเทศ (Per-State Custody Risk Assessment):** ในทุกๆ 30 วัน รัฐที่ 3 ทุกประเทศ $K \notin \{I, T\}$ จะคำนวณความเสี่ยงการถูกอายัดของตนเองบนราง $R$:
     $$\text{PerceivedRisk}(K, R) = (100 - \text{Trust}_R) \times \left(0.25 + 0.75 \times \frac{100 - \text{Relation}(K, I)}{100}\right) \times \text{IdeologyGapMult}(K, I)$$
   - **Schmitt-Trigger Rebalancing (ออร์แกนิก ไม่วาร์ป):**
     - เมื่อ `PerceivedRisk(K, R) >= 42` ธนาคารกลาง AI ของ $K$ เข้าสู่โหมด **`QUIET_DERISKING`** (ออกเมื่อ `< 30`) โดยทยอยโยกทุนสำรองออกจากราง $R$ ในอัตราจำกัด **`1.5% – 3.5%` ของยอดฝากต่อเดือน** (เพื่อไม่ให้ตลาดพันธบัตรพังทลายจนตัวเองขาดทุน) ไปยัง:
       1. **ทองคำในประเทศ (`goldTonnes`):** ซื้อทองคำจริงหัก `fxReservesB` 1:1 และดึงกลับห้องนิรภัยในประเทศ (`domesticVaultB`) — ดันราคาทองคำโลกสูงขึ้น
       2. **รางคู่แข่ง (`RESERVE_NETWORK` อื่นที่มี `PerceivedRisk` ต่ำกว่า)**
       3. **ข้อตกลง `BILATERAL_SWAP` หรือ `COMMODITY_BARTER`** กับคู่ค้าหลักด้านพลังงาน/อาหาร
   - **Liquidity Moat & Tipping Point:** แม้ `sovereignTrustIndex` ของรางหลักจะร่วงลง แต่ค่า `liquidityMoat` จะลดลงช้ากว่า (EWMA damping) เพราะโลกยังต้องการสภาพคล่อง รางหลักจะเริ่มเสียตำแหน่งเจ้าโลกอย่างถาวรก็ต่อเมื่อ **รางคู่แข่งหรือสหภาพโภคภัณฑ์สะสม `globalSettlementSharePct >= 18%`** จนเกิด Network Effect ดึงดูดประเทศเป็นกลางให้ย้ายตามแบบหิมะถล่ม (Organic Reserve Transition)

### ชั้นที่ 2 (Layer 2): การอุบัติของศูนย์กลางเลี่ยงการคว่ำบาตร และสมดุลอันตรายของ "การคว่ำบาตรขั้นทุติยภูมิ" (Sanctions-Evasion Clearinghouses & Secondary Sanctions)

เมื่อรัฐเป้าหมาย $T$ ถูกตัดจากรางหลักแต่ยังมีสินค้าที่โลกต้องการ (เช่น พลังงาน แร่ธาตุ อาหาร) หรือยังต้องการนำเข้าสินค้าจำเป็น (เช่น ชิป อะไหล่ เครื่องจักร ยา) แรงดันทางเศรษฐกิจจะแสวงหา "ท่อระบาย" โดยอัตโนมัติ

1. **เกณฑ์การอุบัติขึ้นของ `SanctionEvasionHub` (100% Neutral & Geographic):**
   - ทุก 30 วัน เอนจินสแกนรัฐที่เป็นกลางต่อความขัดแย้ง (`H` ไม่ได้ทำสงครามกับ `T`, ไม่ได้คว่ำบาตร `T` ในระดับ `>= 3`, และไม่ได้อยู่ในสถานะ `War` กับผู้คว่ำบาตร `I`) โดยคำนวณคะแนนความเหมาะสม:
     $$\text{HubScore}(H, T) = 0.30 \cdot \text{GeoProximity}(H, T) + 0.25 \cdot \text{FinancePortCap}(H) + 0.25 \cdot \text{RailDualAccess}(H, I, T) + 0.20 \cdot \text{NeutralityBonus}(H)$$
     *(หมายเหตุ: `RailDualAccess` คือการที่ `H` ยังเชื่อมต่อกับรางหลักของ `I` ได้ ขณะเดียวกันก็มีสายสัมพันธ์/สวอปหรือพรมแดนเชื่อมกับ `T`)*
   - รัฐที่ทำคะแนนสูงสุด (`HubScore >= 58`) จะอุบัติเป็น **ศูนย์กลางเลี่ยงคว่ำบาตร (`sanctionEvasionHubs[H]`)** โดยอัตโนมัติ (จำกัดสูงสุด 16 แห่งทั่วโลก)
2. **การเก็บค่าเช่าทางเศรษฐกิจ (Lucrative Intermediary Rents):**
   - การค้าของ $T$ ที่ถูกบล็อกจะไหลอ้อมผ่าน $H$ ในสัดส่วนที่ขึ้นกับขนาดท่าเรือ/ระบบการเงินของ $H$ (สูงสุด 35%–55% ของยอดที่หายไป)
   - $H$ เก็บส่วนต่างค่าธรรมเนียม `feeSpreadPct` (`6.5% – 14.0%` ผันแปรตามความรุนแรงของ Embargo) ทำให้เกิด `monthlyFeeRevenueB`:
     - `40%` เข้าคลังรัฐ `H.treasuryB` (ภาษีศุลกากร/ค่าจดทะเบียน)
     - `60%` ไหลเข้าบริษัทกลุ่ม `fintech_credit`, `logistics`, และ `trade` ในรัฐ $H$ (ช่วยกระตุ้น GDP และกำไรบริษัทใน $H$ จริง)
   - $T$ สามารถรักษา `supplyChainHealthPct` ไม่ให้ล่มสลายได้บางส่วน แต่ต้องจ่ายสินค้านำเข้าแพงขึ้นตาม `feeSpreadPct` (ป้อนเข้า `T.cb.inflationPct`)
3. **เส้นด้ายอันตราย: Secondary Sanctions Tightrope:**
   - ทุกเดือนที่ $H$ เป็นทางผ่าน ค่า `H.secondarySanctionHeat` จะเพิ่มขึ้นตามสัดส่วน `monthlyTransitVolB / H.gdpB` และระดับความขัดแย้งระหว่าง $I$ กับ $T$
   - เมื่อ `secondarySanctionHeat >= 65` กลุ่มผู้คว่ำบาตร $I$ จะยื่น **คำเตือนการคว่ำบาตรขั้นทุติยภูมิ (`diplomacy.secondary_sanction_warning`)** ทำให้ทั้งสองฝ่ายต้องตัดสินใจผ่าน AI Utility:
     - **ทางเลือกของฮับ $H$:**
       - *ยอมกวาดล้าง (`complianceCrackdownLevel = 2`):* ลด `Heat` ลงเร็วและรักษาสิทธิ์ในรางหลักของ $I$ ไว้ได้ แต่สูญเสียรายได้ `monthlyFeeRevenueB` ทันที และทำให้ความสัมพันธ์กับ $T$ เย็นชาลง
       - *เพิกเฉย/ยอมรับความเสี่ยง:* รับเงินต่อและหันไปเร่งเชื่อมรางคู่ขนาน (`BILATERAL_SWAP` / `COMMODITY_BARTER`) เพื่อลดการพึ่งพารางของ $I$
     - **ทางเลือกของผู้คว่ำบาตร $I$:**
       - หาก $I$ ตัดสินใจลงดาบ **Secondary Sanctions** ใส่ธนาคาร/บริษัทของ $H$ จริง จะตัดท่อหายใจของ $T$ ได้สำเร็จ **แต่** (ก) ทำให้ `I.sovereignTrustIndex` ลดลงอีก, (ข) เพิ่มต้นทุนนำเข้าของ $I$ เองหาก $H$ เป็นคู่ค้าสำคัญ, และ (ค) ผลักรัฐเป็นกลาง $H$ ให้ย้ายขั้วเข้าสู่รางชำระเงินคู่แข่งอย่างถาวร!

### ชั้นที่ 3 (Layer 3): กลุ่มค้าเถื่อนข้ามชาติ คอร์รัปชันผู้ว่าฯ ชายแดน เงินทุนกลุ่มติดอาวุธ และการฟอกเงิน (Smuggling Cartels, Corruption & Laundering)

เมื่อการคว่ำบาตรรุนแรงถึง L4–L5 หรือฮับถูกกวาดล้างจนสินค้าจำเป็นขาดแคลนหนัก **ส่วนต่างราคาข้ามชายแดน ($\Delta P$)** ระหว่างเมืองชายแดนของรัฐถูกคว่ำบาตร (`borderCityAId`) กับเมืองชายแดนของเพื่อนบ้าน (`borderCityBId`) จะพุ่งทะลุเกณฑ์ **25%** ซึ่งเป็นเชื้อเพลิงให้ **กลุ่มค้าเถื่อนข้ามชาติ (`cartels`)** ก่อตัวขึ้น

1. **การก่อตัวและสะสมทุนนอกระบบ (Arbitrage Capital Accumulation):**
   - ส่วนต่างราคา $\Delta P = \text{clamp}(\text{sanctionPain}_T \times 0.45 + (100 - \text{supplyChainHealthPct}_T) \times 0.35, 0, 85)$
   - แก๊งค้าเถื่อนลักลอบขนสินค้าข้ามแดน (พลังงาน, ชิป, อาวุธเบา, ยา, สินค้าอุปโภคบริโภค) สร้าง `monthlySmuggleVolB` และเก็บกำไรสุทธิ `(priceArbitragePct * 0.35)` เข้าสู่ `cartel.offBooksCapitalB` (หักจากกำลังซื้อและฐานภาษีของ $T$ ทำให้ `T.shadowEconomySharePct` เพิ่มขึ้น)
2. **3 เส้นทางโดมิโนของทุนนอกระบบ (Where Dirty Capital Flows):**
   - **เส้นทาง A — การซื้อตัวผู้ว่าฯ ชายแดนและการพังทลายของหลักนิติธรรม (Governor Corruption):**
     - เมื่อ `cartel.offBooksCapitalB >= 1.5B` แก๊งจะพยายามติดสินบน `city.governorId` (NPC จริงใน `world.npcs`) ทั้งฝั่ง $A$ และฝั่ง $B$ โดยโอกาสสำเร็จขึ้นกับ `(100 - npc.integrity)` และ `state.corruptionIndex`
     - **ผลลัพธ์:** หากสำเร็จ `npc.wealthM` เพิ่มขึ้น, ผู้ว่าฯ ลดการตรวจตราชายแดน (เพิ่ม `monthlySmuggleVolB` อีก `+30%`), เพิ่ม `state.corruptionIndex`, และสร้าง **ร่องรอยหลักฐาน** ที่อาจแตกเป็นคดีอื้อฉาวระดับชาติผ่าน `scandalV240` (`DEV_06` Chain 3) จนลามไปถึงการปลดผู้ว่าฯ หรือกระทบพรรครัฐบาล!
   - **เส้นทาง B — การหล่อเลี้ยงกลุ่มติดอาวุธและขบวนการแบ่งแยกดินแดน (Insurgent Militia Financing):**
     - หากรัฐชายแดนมี `city.unrest >= 45` หรือมีขบวนการแบ่งแยกดินแดน/กบฏอยู่แล้ว แก๊งค้าเถื่อนที่มีทุน `>= 3.0B` จะโอนเงินและอาวุธให้กลุ่มติดอาวุธเพื่อสร้าง "เขตไร้กฎหมาย (Lawless Buffer Zone)" ที่สะดวกต่อการขนของเถื่อน
     - **ผลลัพธ์:** เพิ่มความรุนแรงของ `city.unrest`, เร่งเกจ `separatism` (เชื่อมเข้า `OV_07` Chain 4), และบังคับให้รัฐบาลกลางต้องโยกกำลังทหาร (`camps`) มาตรึงชายแดน ซึ่งเพิ่มค่าใช้จ่ายคลังและลดความพร้อมรบแนวหน้าอื่น
   - **เส้นทาง C — การฟอกเงินเข้าสู่อสังหาริมทรัพย์และบริษัทเปลือกนอก (Shadow Laundering into Legitimate Economy):**
     - ทุนส่วนเกินของแก๊ง (`offBooksCapitalB > 5.0B`) จะถูกฟอกกลับเข้าสู่ระบบเศรษฐกิจถูกกฎหมายผ่านบริษัทกลุ่ม `real_estate`, `logistics`, และ `fintech_credit` ในรัฐเพื่อนบ้านหรือ `sanctionEvasionHubs`
     - **ผลลัพธ์สองด้านที่สมจริง:** บริษัทเป้าหมายได้ทุนเสริม (`comp.capitalB` เพิ่มขึ้นอย่างเป็นธรรมชาติโดยหักจาก `cartel.offBooksCapitalB` 1:1) **แต่** ทำให้ราคาอสังหาริมทรัพย์ในเมืองนั้นเฟ้อขึ้นอย่างรุนแรง — กดดัน **`needsV270.HOUSING`** ของประชาชนท้องถิ่นในรัฐเจ้าภาพ เพิ่มความไม่พอใจทางการเมือง (`pp.economicPressure`) และสร้างภาวะ "เศรษฐกิจติดยาเสพติดเงินเทา" (หากรัฐบาลกวาดล้างแก๊ง ฟองสบู่อสังหาฯ และบริษัทบังหน้าจะแตกและกระทบ GDP ท้องถิ่นทันที!)

## ส่วนที่ 4: การบูรณาการกับ `WorldEventBus`, งบประมาณสมรรถนะ, เกราะป้องกันความเป็นกลาง และ Observer UI ภาษาไทย

### 4.1 การต่อสายเข้า `WorldEventBus` และ Single 9-Phase `stepDay` Pipeline (อ้างอิง `DEV_06`)

ระบบ `IDEA-06` จะไม่เพิ่ม Monkey-Patch แม้แต่บรรทัดเดียว แต่ทำงานเป็นโมดูลมาตรฐาน (`src/parallel_finance_v3.js`) ที่ลงทะเบียนใน 9-Phase Pipeline ของ `DEV_06` ดังนี้:

| เฟสใน `stepDay` (`DEV_06`) | งานของ `parallel_finance_v3.js` | Event ที่ปล่อย (`bus.emit`) | Event ที่รับฟัง (`bus.subscribe`) |
| :--- | :--- | :--- | :--- |
| **P0 (Queue & Intake)** | รับคำสั่ง God-Sandbox (`sandbox.reserve_frozen`, `sandbox.clearing_union_created`, `sandbox.hub_crackdown`) | `finance.reserves_frozen`, `finance.rail_created` | `sandbox.entity_edited` (`P0`) |
| **P2 (Chokepoints & Supply)** | อัปเดต `barterCorridors[].effectiveThroughput` ตามสถานะ `world.chokepoints` และ Naval Blockade จริง | `finance.barter_disrupted` | `chokepoint.status_changed` (`P2`), `supply.blockade_shock` (`P2`) |
| **P3 (Macro Economy & Finance)** | รันรอบรายเดือน (Staggered): คำนวณ Custody Risk ➔ Rebalance ทุนสำรอง ➔ อัปเดต `clearingRails` Share ➔ ประมวลผล `sanctionEvasionHubs` & `cartels` ➔ อัปเดต `settlementFrictionAvgPct` | `finance.trust_reassessed`, `finance.evasion_hub_emerged`, `finance.shadow_capital_laundered` | `finance.sanction_imposed` (`P2`), `finance.debt_default` (`P3`), `war.declared` (`P2`), `war.ended` (`P2`) |
| **P5 (NPCs & Scandals)** | ตรวจการติดสินบนผู้ว่าฯ ชายแดน (`corruptedGovernorIds`) และปล่อยสัญญาณคดีอื้อฉาวเข้า `scandalV240` | `npc.bribery_detected` | `npc.exited_office` (`P0`: ล้างผู้ว่าฯ ที่ตาย/ถูกจับออกจาก `corruptedGovernorIds`) |
| **P6 (Politics & Unrest)** | ส่งผลเงินฟอกอสังหาฯ เข้า `needsV270.HOUSING`, ส่งเงินทุนแก๊งเข้า `city.unrest`/กลุ่มกบฏ | `society.shadow_insurgency_funded` | `territory.state_extinct` (`P0`: โอน/ปิดราง, ฮับ, บัญชี Custody แบบ Zero Dangling Refs) |
| **P7 (Diplomacy & Threat)** | ประเมินคำเตือนและการลงดาบ Secondary Sanctions ต่อ Evasion Hubs ที่มี `Heat >= 65` | `diplomacy.secondary_sanction_warning` | `territory.state_seceded` (`P1`: สร้างบัญชี Custody ตั้งต้นแบบอนุรักษ์จากรัฐแม่) |
| **P8 (GC & Chronicle)** | ตรวจสมการอนุรักษ์ Custody 1:1, ตัด Ring Buffer `freezeRippleLog <= 64`, เขียน Chronicle | — | `drainAll()` |

**สัญญา Payload มาตรฐานใหม่ (New DomainSignals Contracts):**
- **`finance.reserves_frozen`**: `{ custodianStateId, targetStateId, railId, amountB, stage: 'FROZEN'|'YIELD_SKIMMED'|'CONFISCATED', trustDelta, causalId }`
- **`finance.evasion_hub_emerged`**: `{ hubStateId, hubCityId, servicedTargetId, feeSpreadPct, monthlyTransitVolB }`
- **`finance.secondary_sanction_applied`**: `{ imposerId, hubStateId, targetStateId, heatBefore, economicHitB }`
- **`finance.cartel_corrupted_governor`**: `{ cartelId, npcId, cityId, stateId, bribeM, borderEnforcementDrop }`

### 4.2 งบประมาณสมรรถนะและหน่วยความจำ (Performance & Memory Budget — อ้างอิง `DEV_08`)

ภายใต้เพดาน `<= 1.10 ms/tick` ของกลุ่ม Economy/Finance ใน `DEV_08` ระบบ `IDEA-06` ถูกจำกัดงบประมาณอย่างเคร่งครัดที่ **`<= 0.18 ms/tick` (เฉลี่ย) และ `< 1.2 ms` ในวันขึ้นรอบเดือน**:

1. **Staggered Execution (Zero Daily Heavy Loops):**
   - `P2` อัปเดต `barterCorridors` เฉพาะเมื่อได้รับ Event `chokepoint.status_changed` หรือทุก 15 วัน (ใช้เวลา `< 0.02 ms` เพราะจำกัด `<= 32` corridors)
   - `P3` คำนวณ Custody Reassessment, Evasion Hubs และ Cartels เดือนละ 1 ครั้ง โดยแบ่ง Stagger 60 รัฐออกเป็น 3 กลุ่ม (วันขึ้น 5, 15, 25 ของเดือน กลุ่มละ 20 รัฐ) ทำให้ไม่มี Spike ในวันสิ้นเดือน
2. **Hard Collection Caps & Save Footprint:**
   - `clearingRails <= 8`, `sanctionEvasionHubs <= 16`, `barterCorridors <= 32`, `cartels <= 24`, `freezeRippleLog <= 64`
   - ขนาดข้อมูล JSON ที่เพิ่มขึ้นในไฟล์เซฟทั้งหมด `< 45 KB` (คิดเป็น `< 1.5%` ของงบ `< 3.0 MB` ใน `DEV_08`) และใช้ Non-Enumerable O(1) Index ใน `world._idx`
3. **Organic Anti-Oscillation:**
   - ใช้ Schmitt-Trigger Hysteresis ทุกจุด (`PerceivedRisk`: เข้า De-Risking `>= 42`, ออก `< 30`; `EvasionHub`: เกิด `>= 58`, ยุบ `< 35`; `Cartel`: เกิดเมื่อ $\Delta P \ge 25\%$, สลายเมื่อ $\Delta P < 12\%$ ต่อเนื่อง 90 วัน)

### 4.3 เกราะป้องกันความเป็นกลาง 100% (Strict Neutrality Guardrails)

เพื่อไม่ให้เกิดอคติเหมือน `v2.7.1` (`OV_02` หมวด 3.3 ที่ฮาร์ดโค้ด `'TH'`, `'CH'` หรือตัด `JPY`/`GBP` ทิ้ง):
1. **Zero Hardcoded State IDs in Logic:** ไม่มีคำสั่ง `if (st.id === 'US')` หรือ `if (st.id === 'CN')` หรือรายชื่อ Safe-Haven ตายตัวในโค้ดตรรกะ ค่าตั้งต้นปี 2026 อ่านจาก **Data Seed Table** (สัดส่วนทุนสำรอง IMF COFER ปี 2026 จริง: USD, EUR, JPY, GBP, CNY, อื่นๆ) เท่านั้น หลังจาก Tick 1 เป็นต้นไป ทุกอย่างขับเคลื่อนด้วยสูตรเดียวกัน 100%
2. **Dynamic Rail Founding & Collapse:** รัฐหรือพันธมิตรใดก็ตามที่มี GDP รวม `>= 12%` ของโลก มี `sovereignTrustIndex >= 65` และมีระบบการเงินเสถียร สามารถก่อตั้ง `RESERVE_NETWORK` หรือ `COMMODITY_UNION` แข่งได้ และรางเดิมที่เสีย `sovereignTrustIndex < 25` และ `globalSettlementSharePct < 8%` ต่อเนื่อง 3 ปีจะถูกลดชั้นเป็นรางภูมิภาคอย่างเป็นธรรมชาติ
3. **Neutral Terminology:** ใน Chronicle และ UI หลีกเลี่ยงถ้อยคำตัดสินคุณค่าเชิงอุดมการณ์ (เช่น "ฝ่ายอธรรม/ฝ่ายเสรี") ใช้ศัพท์เศรษฐศาสตร์และภูมิรัฐศาสตร์ที่เป็นกลาง เช่น *"มาตรการอายัดทรัพย์สินข้ามแดน"*, *"ศูนย์กลางหักบัญชีคู่ขนาน"*, *"การกระจายความเสี่ยงทุนสำรอง"*

### 4.4 หน้าต่างผู้สังเกตการณ์ภาษาไทย (Pure Observer UI Views)

ออกแบบ 3 หน้าต่างหลักในแท็บ **การเงินคู่ขนานและเงาเศรษฐกิจ (Parallel Finance & Shadow Economy)** โดยอ่านข้อมูลแบบ Pure Read-Only (ไม่แก้ค่าบน `world`):

1. **แดชบอร์ดรางชำระเงินโลกและสัดส่วนทุนสำรอง (`Global Clearing Rails & Reserve Share Dashboard`)**
   - **กราฟแท่งซ้อนตามเวลา (Stacked Area / Trend):** แสดงส่วนแบ่งการชำระเงินโลก (`globalSettlementSharePct`) ของทุกรางตลอด 20 ปี เทียบกับสัดส่วนทองคำในทุนสำรองโลก (เห็นคลื่น De-Risking แบบค่อยเป็นค่อยไปอย่างชัดเจน)
   - **ตารางสุขภาพรางชำระเงิน:** แสดงชื่อราง, ผู้ออก/สหภาพ, ค่าเสียดทาน (`%`), ปราการสภาพคล่อง (`Liquidity Moat`), **ดัชนีความเชื่อมั่นผู้รับฝาก (`sovereignTrustIndex`)**, ยอดทุนสำรองที่ถูกอายัด (`$B`), และรายชื่อรัฐที่ถูกตัดออกจากราง
   - **แผงส่องบัญชีรับฝากรายประเทศ (Custody Inspector):** คลิกที่ประเทศใดก็ได้เพื่อดู Pie Chart ว่าทุนสำรอง FX ของประเทศนั้นฝากไว้ในห้องนิรภัยในประเทศ vs ต่างประเทศกี่เปอร์เซ็นต์ และกำลังทยอยโยกออกด้วยอัตราเท่าไร
2. **แผนที่กระแสการค้าเงาและระเบียงแลกเปลี่ยน (`Shadow Trade Flows & Barter Corridors Map`)**
   - **Map Overlay Layer สลับเปิด-ปิดได้บนแผนที่โลก:**
     - **เส้นประสีทองอำพัน (`COMMODITY_BARTER`):** แสดงเส้นทางแลกเปลี่ยนโภคภัณฑ์พร้อมไอคอนสินค้า (น้ำมัน $\leftrightarrow$ ชิป) และสีสถานะตามคอขวดช่องแคบ (เขียว=คล่อง, ส้ม=ติดขัด, แดง=ถูกปิดล้อม)
     - **โหนดวงแหวนสีม่วง (`sanctionEvasionHubs`):** แสดงขนาดวงแหวนตาม `monthlyTransitVolB` พร้อมแถบปรอท `Secondary Sanction Heat` และตัวเลขรายได้ค่าธรรมเนียมตัวกลาง (`+$X.XB/เดือน`)
     - **เส้นหยักสีแดงเข้มข้ามชายแดน (`cartels`):** แสดงจุดลักลอบค้าเถื่อน ไอคอนรูปเหรียญเปื้อนเงาบนเมืองที่ผู้ว่าฯ ถูกซื้อตัว และลูกศรทุนไหลเข้าสู่พื้นที่กบฏหรือบริษัทฟอกเงินอสังหาฯ
3. **ตัวติดตามแรงกระเพื่อมการอายัดทรัพย์สินข้ามแดน (`Asset-Freeze Ripple Tracker`)**
   - **ไทม์ไลน์ลูกโซ่เหตุและผล (Causal Ripple Tree):** เมื่อคลิกที่เหตุการณ์อายัดหรือยึดทรัพย์ใน `freezeRippleLog` จะคลี่แผนภาพโดมิโน 3 ชั้นให้ผู้สังเกตการณ์เห็นแบบเรียลไทม์:
     - *ต้นเหตุ:* รัฐ $A$ อายัดทุนสำรอง `$XX.XB` ของรัฐ $B$ บนราง $R$ ➔ `sovereignTrustIndex` ของราง $R$ ลดลง `-X.X`
     - *แรงกระเพื่อมชั้นที่ 1:* รัฐที่ 3 จำนวน `N` ประเทศ (แสดงชื่อรัฐที่โยกเงินสูงสุด 5 อันดับแรก) เริ่มโหมด `QUIET_DERISKING` ซื้อทองคำเพิ่ม `+XXX` ตัน และเปิดสวอปทวิภาคี `M` คู่
     - *แรงกระเพื่อมชั้นที่ 2–3:* รัฐ $H$ ผงาดเป็นศูนย์กลางเลี่ยงคว่ำบาตรเก็บค่าธรรมเนียม `+$X.XB/เดือน` ขณะที่แก๊งค้าเถื่อนชายแดนสะสมทุน `$X.XB` และพัวพันคดีสินบนผู้ว่าฯ เมือง $C$

## ส่วนที่ 5: เครื่องมือทดลองกล่องทรายพระเจ้า (God-Sandbox Experiment Hooks — Edit-Only)

ทุกเครื่องมือทดลองถูกติดตั้งใน **Edit Hub ➔ หมวดการเงินโลกและรางชำระเงิน (Global Finance & Clearing Rails)** และทำงานผ่าน `applyPlayerEditCascade` ➔ `WorldEventBus` เพื่อรับประกันว่า AI ทั้ง 60 รัฐจะตอบสนองอย่างสมมาตร 100% (`DEV_06` Chain 6):

1. **ทดลองสั่งอายัดหรือยึดทรัพย์สินข้ามแดนของมหาอำนาจ (`Trigger Sovereign Reserve Freeze / Confiscation`)**
   - **พารามิเตอร์ที่ผู้เล่นเลือกได้:** รัฐผู้รับฝาก/ผู้ออกราง (`custodianStateId`), รัฐเป้าหมาย (`targetStateId`), ระดับมาตรการ (`FROZEN` / `YIELD_SKIMMED` / `CONFISCATED`)
   - **คำถามการทดลองที่ผู้เล่นจะได้เฝ้าดู:** *"ถ้ามหาอำนาจเจ้าของสกุลเงินสำรองอันดับ 1 สั่งยึดทุนสำรอง `$300B` ของมหาอำนาจเศรษฐกิจอันดับ 2 แบบฝ่ายเดียว โลกจะใช้เวลากี่ปีในการสร้างรางชำระเงินคู่แข่ง และสกุลเงินหลักจะสูญเสียตำแหน่งเจ้าโลกหรือไม่?"*
2. **ทดลองก่อตั้งสหภาพชำระเงินหนุนด้วยโภคภัณฑ์คู่แข่ง (`Launch Rival Commodity-Backed Clearing Union`)**
   - **พารามิเตอร์ที่ผู้เล่นเลือกได้:** ชื่อรางใหม่, รัฐผู้ร่วมก่อตั้ง (2–6 รัฐ), สินทรัพย์หนุนหลัง (`GOLD` / `ENERGY_BASKET` / `MULTI_COMMODITY`), ค่าเสียดทานเริ่มต้น
   - **คำถามการทดลองที่ผู้เล่นจะได้เฝ้าดู:** *"สหภาพการเงินที่หนุนด้วยทองคำและพลังงานจะสามารถเจาะปราการสภาพคล่อง (`liquidityMoat`) ของรางดั้งเดิมได้หรือไม่ หรือจะติดหล่มปัญหาดุลการค้าเอียงข้างและช่องแคบถูกปิดล้อม?"*
3. **ทดลองกวาดล้างศูนย์กลางเลี่ยงการคว่ำบาตรด้วย Secondary Sanctions (`Crack Down on Offshore Evasion Hub`)**
   - **พารามิเตอร์ที่ผู้เล่นเลือกได้:** รัฐผู้สั่งการ (`imposerId`), รัฐฮับเป้าหมาย (`hubStateId`), ระดับการลงโทษ (เตือนทางการทูต / ตัดธนาคารออกจากรางหลัก)
   - **คำถามการทดลองที่ผู้เล่นจะได้เฝ้าดู:** *"การบีบคอศูนย์กลางเลี่ยงคว่ำบาตรจะทำให้รัฐเป้าหมายยอมจำนนทางเศรษฐกิจ หรือจะยิ่งผลักให้รัฐเป็นกลางย้ายขั้วและทำให้แก๊งค้าเถื่อนชายแดนเติบโตจนควบคุมไม่ได้?"*
4. **ทดลองเปิด/ปิดการปราบปรามคอร์รัปชันและการค้าเถื่อนชายแดน (`Border Cartel Crackdown / Liquidity Shock`)**
   - **พารามิเตอร์ที่ผู้เล่นเลือกได้:** แก๊งค้าเถื่อนเป้าหมาย (`cartelId`) หรือเมืองชายแดน (`cityId`), สั่งเปิดปฏิบัติการกวาดล้างใหญ่ (จับกุมผู้ว่าฯ ที่รับสินบน + อายัดทุนฟอกเงินในบริษัทอสังหาฯ)
   - **คำถามการทดลองที่ผู้เล่นจะได้เฝ้าดู:** *"เมื่อกวาดล้างเงินเทาออกจากเมืองชายแดนและศูนย์การเงินนอกฝั่ง ฟองสบู่อสังหาริมทรัพย์และบริษัทบังหน้าจะแตกจนกระทบเสถียรภาพการเมืองของรัฐเจ้าภาพมากเพียงใด?"*

## เกณฑ์ตรวจรับอัตโนมัติระดับ CI Gate (IDEA-06 Verification Probes)

ก่อนผนวกรวมเข้า `v3.0+` ระบบต้องผ่านชุดทดสอบอัตโนมัติ 4 ข้อผ่าน `stepDay` จริง:
1. **Probe A (Custody Conservation & Zero Money Printer):** สั่ง `FROZEN` ➔ `UNFREEZE` ทุนสำรอง `$150B` ยอด `liquidB + frozenB + domesticVaultB` ต้องคงที่ 100% (`drift < 0.01B`) และการซื้อทองคำต้องหัก `fxReservesB` ตรงตามมูลค่าจริงทุกครั้ง
2. **Probe B (Third-Party Trust Cascade):** สั่ง `CONFISCATED` ฝ่ายเดียวใส่รัฐใหญ่ ➔ `rail.sovereignTrustIndex` ลดลงอย่างมีนัยสำคัญ และภายใน 365 วัน ต้องมีรัฐที่ 3 ที่ไม่เกี่ยวข้องอย่างน้อย `>= 5` รัฐเข้าโหมด `QUIET_DERISKING` เพิ่มสัดส่วนทองคำหรือรางคู่แข่งจริง
3. **Probe C (Organic Evasion Hub & Cartel Emergence):** ใส่ L5 Embargo ครบ 3 มหาอำนาจใส่รัฐที่มีชายแดนติดเพื่อนบ้านเป็นกลาง ➔ ภายใน 180 วัน ต้องอุบัติ `sanctionEvasionHub` ที่ไม่ใช่ศัตรู/ผู้คว่ำบาตร และเกิด `cartel` ที่สะสม `offBooksCapitalB > 0` พร้อมสร้างผลกระทบจริงต่อผู้ว่าฯ ชายแดนหรือบริษัทอสังหาฯ
4. **Probe D (20-Year Neutrality & Performance Gate):** รัน 7,300 ticks ข้าม 3 Seeds โดยสลับให้รางคู่แข่งขึ้นเป็นอันดับ 1 ➔ ค่าเฉลี่ย CPU ของ `parallel_finance_v3.js` ต้อง `<= 0.18 ms/tick`, ขนาด JSON `< 45 KB`, `0` Dangling Refs หลัง `territory.state_extinct`, และ `0` NaN
