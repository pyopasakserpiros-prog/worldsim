# รายงานการ Re-Audit เชิงลึก รอบที่ 2 (Pass-2 Deep Forensic Re-Audit) — เศรษฐกิจ ห่วงโซ่อุปทาน งบประมาณ ภาษี และ Anti-Snowball (`R2W1-03`)

- **เป้าหมาย:** World 2026 v2.7.1 (`/working_dir/c_e0709140ac013b10/world2026_dev/src/engine.js`, 41,565 บรรทัด — ตรวจสอบแบบ READ-ONLY 100%)
- **วันที่ตรวจสอบ:** 2026-12-10
- **ขอบเขตและหลักการไม่ซ้ำซ้อน:** ตรวจคัดกรองเทียบกับรายงาน `W1_03_economy_supply_budget.md` (`W1-03-01` ถึง `W1-03-07`) และ `W1R_03_economy_supply_budget.md` (`W1R-03-01` ถึง `W1R-03-06`) แล้ว รายงานฉบับนี้บรรจุเฉพาะ **ข้อค้นพบใหม่เชิงลึก (100% NEW Verified Findings)** ที่ผ่านการพิสูจน์เชิงตัวเลขและ Edge-Case ด้วย Node.js จริง
- **วิธีวิทยา (Node.js Forensic Probes):**
  1. Instrument `Object.defineProperty` บน `st.treasuryB` ของทั้ง 60 รัฐ เพื่อสร้าง **365-Day Exact Global Treasury Ledger** แยกตาม Callsite (บรรทัดโค้ด)
  2. จำลองโลก 1 ปี (365 วัน), 2 ปี (730 วัน) และ 3 ปี (1,095 วัน) เพื่อวัดวิวัฒนาการของ `globalMarket`, `resources12`, `industrialSectors`, `researchPoints`, `techBranches`, `sovereignDebt` และ `city.popM`
  3. ทดสอบ Counterfactual & Edge-Case: ตัดประชากรฝรั่งเศส `-99%`, ทดสอบรัฐคลัง `$0B`, รัฐเล็ก `gdpB = $20B`, รัฐที่ถูกปิดล้อมทางทะเล + คว่ำบาตรครบ 59 รัฐ, และ `techBranches = {}`

## สรุปภาพรวมข้อค้นพบใหม่ (10 รายการ)

| ระดับความรุนแรง | จำนวน | รหัสข้อค้นพบ |
|---|---:|---|
| **P0 (วิกฤต)** | 2 | `R2W1-03-01`, `R2W1-03-02` |
| **P1 (สูง)** | 5 | `R2W1-03-03`, `R2W1-03-04`, `R2W1-03-05`, `R2W1-03-06`, `R2W1-03-07` |
| **P2 (ปานกลาง)** | 3 | `R2W1-03-08`, `R2W1-03-09`, `R2W1-03-10` |

---

### `R2W1-03-01` — บั๊ก Falsy-Zero (`treasuryB || 50` / `|| 100` / `|| 20` และ `fxReservesB || 50`) เสกเงินคลังจาก `$0B` พุ่งขึ้น `$50B–$100B` ทันทีเมื่อรัฐถังแตกจ่ายเงิน

**ระดับความรุนแรง:** P0

**ตำแหน่งที่พบ (`src/engine.js`):**
- `runTradeWarMonthlyCycleV230` (บรรทัด `18632`): `imp.treasuryB = rnd1(Math.max(0, (imp.treasuryB || 50) - impFiscalCostB));`
- `enactBillV230` / `enactExecutivePolicyV230` (บรรทัด `20190`, `20198`, `20203`, `20212`, `20220`, `20238`, `20246`, `20332`, `20349`, `20354`, `20361`, `20368`, `20379`, `20386`): ใช้ `(st.treasuryB || 50)` ทั้งหมด 14 จุด
- ระบบการเมือง/งบประมาณเฉพาะกิจ (บรรทัด `27833`, `27912`): ใช้ `(st.treasuryB || 100) - costB`
- `bankruptCompanyV270` / ยึดกิจการ (บรรทัด `38955`): `st.treasuryB = +((st.treasuryB || 20) + (comp.capitalB || 1) * 0.15).toFixed(2);`
- `fxReservesB` (บรรทัด `18494`, `20406`, `34365`): ใช้ `(st.centralBank.fxReservesB || 20)` และ `(st.centralBank.fxReservesB || 50)`

**ผลการวัดเชิงตัวเลขด้วย Node.js:**
1. **365-Day Global Treasury Ledger (seed `202611717`):** Callsite `engine.js:18632` ซึ่งออกแบบมาให้ **หัก** `impFiscalCostB` จากคลังผู้คว่ำบาตร กลับมีผลรวมสุทธิทั้งปีเป็น **บวก `+$45.2B`** (`count: 49`, `min: -0.1`, **`max: +50.0`**) เพราะรัฐที่คลังแตะ `$0B` ถูกดีดกลับเป็น `+$50B`!
2. **Reproduction Test (`[TEST 1a]`):** ตั้งค่า `MM.treasuryB = 0` แล้วสั่ง `imposeTradeMeasureV230(w, 'MM', 'TH', 2)` + รัน `runTradeWarMonthlyCycleV230` 1 รอบ → `MM.treasuryB` กระโดดจาก **`0` → `50`** (`+$50.0B` จากอากาศขณะกำลังจ่ายต้นทุนสงครามการค้า)

**สาเหตุรากเหง้า (Root Cause):**
ใน JavaScript ค่าตัวเลข `0` เป็น falsy การเขียน `(st.treasuryB || 50)` แทน Nullish Coalescing `(st.treasuryB ?? 50)` ทำให้ทันทีที่รัฐใดคลังหมด (`treasuryB === 0` ซึ่งเกิดขึ้นจริงจาก Link 6 บรรทัด `19370` ที่ clamp คลังไว้ที่ `0` และบรรทัด `18632` ที่ใช้ `Math.max(0, ...)`) การหักเงินครั้งถัดไปจะแปลง `0` เป็น `50` หรือ `100` แล้วค่อยหักค่าใช้จ่ายเล็กน้อย กลายเป็นเครื่องเสกเงิน `+$34B` ถึง `+$99.9B` ต่อครั้ง ทำนองเดียวกันที่ `34365` เมื่อ `fxReservesB === 0` การหัก `-0.3%` จะดีดทุนสำรองกลับเป็น `+$49.85B`

**แนวทางแก้ไข (Fix Recommendation):**
เปลี่ยน `(x.treasuryB || N)`, `(x.fxReservesB || N)`, `(x.gdpB || N)`, `(x.totalDebtB || N)` ในทุกจุดที่มีการอ่าน/คำนวณเงิน (ทั้งหมด 18+ จุดข้างต้น) เป็น Nullish Coalescing `Number.isFinite(x.treasuryB) ? x.treasuryB : N` (หรือ `??`) และห้ามให้การหักค่าใช้จ่ายเพิ่มยอดคงเหลือเด็ดขาด

---

### `R2W1-03-02` — ความล้มเหลวของเอกลักษณ์ทางบัญชีภาษี vs รายจ่าย (Tax-to-GDP ต่ำกว่าความจริง 18.8 เท่าที่ `1.24%` + ไม่มีงบรายจ่ายประจำตาม `budgetAllocation`)

**ระดับความรุนแรง:** P0

**ตำแหน่งที่พบ (`src/engine.js`):**
- `stepDay` (บรรทัด `2797–2801`): `const taxIncomeB = +(st.gdpB * st.taxRate * 0.0045).toFixed(1);` (ทำงานทุก `world.tick % 30 === 0`)
- `runRnDCycle` (บรรทัด `7453`): คำนวณ `st.industrialProfile.rndBudgetB` แต่ไม่หักจากคลัง
- `runGlobalFinanceAndCurrencyCycleV210` (บรรทัด `13563`): คำนวณ `annualDebtServiceB` แต่ไม่หักจากคลัง
- `ensureStateWorldSystems` / `budgetAllocation`: ไม่มีฟังก์ชันหักรายจ่ายประจำหมวด `military`, `infrastructure`, `education`, `logistics` จาก `st.treasuryB`

**ผลการวัดเชิงตัวเลขด้วย Node.js (seed `202611717`, 365 วัน):**
- **GDP โลกตั้งต้น:** `$160,400.0B` | **ภาษีพึงจัดเก็บจริงต่อปี (`Σ gdpB × taxRate`):** **`$37,291.6B/ปี`** (เฉลี่ย `23.25%` ของ GDP)
- **ภาษีที่ระบบจัดเก็บได้จริงทั้งปี (`engine.js:2800`, 720 ครั้ง):** **`$1,986.5B/ปี`** (คิดเป็น Effective Tax-to-GDP เพียง **`1.24%`** — ต่ำกว่าอัตราภาษีที่แสดงบน UI ถึง **18.77 เท่า**!)
  - ตัวอย่างสหรัฐฯ (`gdpB = $28,500B`, `taxRate = 22%`): ภาษีจริงควรเป็น `$522.5B/เดือน` (`$6,270B/ปี`) แต่เก็บจริงได้แค่ **`$28.2B/เดือน`** (`$338.4B/ปี`)
  - ตัวอย่างไทย (`gdpB = $1,650B`, `taxRate = 20%`): เก็บได้เพียง `$1.5B/เดือน` (`$18.0B/ปี`)
- **ความไม่สมดุลของมาตราส่วน (Scale Mismatch):**
  - เฉพาะ `initAnnualDebtSvc` ทั่วโลก (`$3,536.1B/ปี`) ก็สูงกว่าภาษีรวมทั้งโลกที่เก็บได้จริง (`$1,986.5B/ปี`) ถึง **1.78 เท่า**
  - เฉพาะ `rndBudgetB` ของสหรัฐฯ (`$389.7B/ปี` ที่ปี 3) ก็สูงกว่ารายรับภาษีทั้งปีของสหรัฐฯ (`$338.4B/ปี`) แล้ว
- **365-Day Global Treasury Accounting Ledger:**
  - เงินคลังรวมทั่วโลก: `$20,170.0B` (T=0) → `$16,534.0B` (T=1) → **`$5,898.6B` (T=365)** — หายสุทธิ **`-$14,271.4B` (-70.8%)** ในปีเดียว!
  - รายรับรวมทุกแหล่ง (Inflows): `+$4,056.4B` (ภาษี `+$1,986.5B`, พ.ร.บ. ภาษีความมั่งคั่ง `+$648.2B` จากแค่ 4 ฉบับ, ขายอาวุธ `+$474.0B`, โบนัส Section 88 `+$437.2B`, ภาษีส่งออกบริษัท `+$192.1B`, ฯลฯ)
  - รายจ่ายรวมทุกแหล่ง (Outflows): `-$18,327.8B` (ผู้ว่าฯ เมือง `2447` `-$16,216.0B`, R&D Surge `7369` `-$734.5B`, โครงการเมือง `2458` `-$480.0B`, ซื้ออาวุธ `4127` `-$474.0B`, ฯลฯ)

**สาเหตุรากเหง้า (Root Cause):**
ตัวคูณ `0.0045` ที่บรรทัด `2799` ถูกตั้งไว้โดยเข้าใจผิดเหมือนเป็นการเก็บภาษีรายวัน (`0.0045 × 365 ≈ 1.64`) หรือลดทอนมากเกินไปเมื่ออยู่ในบล็อกรายเดือน (`tick % 30 === 0` แค่ 12 ครั้ง/ปี ทำให้ `0.0045 × 12 = 0.054` หรือแค่ 5.4% ของภาษีจริง) ขณะเดียวกันระบบก็ไม่มีสมการรายจ่ายประจำงบประมาณ (`Monthly Expenditure = Military Upkeep + Education + Infra + Logistics + Debt Service/12`) จึงเกิดสภาวะ "ภาษีจิ๋วแต่รายจ่ายประจำเป็น $0 ส่วนรายจ่ายอีเวนต์เป็นหลักร้อยพันล้าน" ทำลายเอกลักษณ์งบประมาณภาครัฐโดยสิ้นเชิง

**แนวทางแก้ไข (Fix Recommendation):**
ปรับสมการรายเดือน (`tick % 30 === 0`) ให้สอดคล้องกับเอกลักษณ์บัญชีการคลังจริง:
1. รายรับภาษีรายเดือน: `monthlyTaxB = (st.gdpB * st.taxRate) / 12` (ปรับตามประสิทธิภาพจัดเก็บ/ความสงบ)
2. รายจ่ายประจำรายเดือนตาม `st.budgetAllocation`: หักค่าบำรุงรักษากองทัพ, การศึกษา/R&D, โครงสร้างพื้นฐาน, โลจิสติกส์ และ `annualDebtServiceB / 12` ออกจาก `monthlyTaxB` เพื่อให้ดุลการคลัง (`Surplus/Deficit = Revenue - Expenditure`) ขับเคลื่อน `treasuryB` และ `sovereignDebt.totalDebtB` อย่างเป็นธรรมชาติ

---

### `R2W1-03-03` — ตลาดสินค้าโภคภัณฑ์โลก (`world.globalMarket`) และช่องแคบยุทธศาสตร์ (`world.chokepoints`) แช่แข็ง 100% ไร้ความยืดหยุ่นราคา (Zero Price Elasticity)

**ระดับความรุนแรง:** P1

**ตำแหน่งที่พบ (`src/engine.js`):**
- `ensureDeepWorldSystemsV170` (บรรทัด `9413–9420`): ประกาศ `world.globalMarket = { oilPriceIndex: 100, chipSupplyIndex: 100, foodPriceIndex: 100, rareEarthIndex: 100, globalTradeVolumeB: 28500, activeGlobalCrisis: null }`
- `runDynamicEventsCycleV170` (บรรทัด `9856–9867`): จุดเดียวในไฟล์ที่แตะ `oilPriceIndex`
- `world.chokepoints` (บรรทัด `4663–4664`, `4926`, `6587`): ถูกสร้างและแสดงผลบนหน้า UI แต่ไม่มีจุดใดในลูปเศรษฐกิจอ่านค่า

**ผลการวัดเชิงตัวเลขด้วย Node.js:**
- จำลอง 2 ปีเต็ม (730 วัน, seed `202611717`) แม้มี **82 มาตรการสงครามการค้า** ที่กำลังทำงานพร้อมกัน แต่ค่า `world.globalMarket` ที่ T=0, T=365 และ T=730 ยังคงแช่แข็งเหมือนเดิมทุกช่อง:
  `{"oilPriceIndex":100,"chipSupplyIndex":100,"foodPriceIndex":100,"rareEarthIndex":100,"globalTradeVolumeB":28500,"activeGlobalCrisis":null}`
- ตรวจสอบ Static Reference ทั้ง 41,565 บรรทัด:
  - `chipSupplyIndex`, `foodPriceIndex`, `rareEarthIndex`, `globalTradeVolumeB`: **0 writes หลัง init และ 0 reads** ในสูตรเศรษฐกิจ/การค้า/เงินเฟ้อ
  - `oilPriceIndex`: ถูกแก้ได้เฉพาะเมื่อ `world.tick % 180 === 0 && rng.chance(0.18)` (ความน่าจะเป็นเพียง 18% ทุก 6 เดือน หรือเฉลี่ย 2.8 ปีต่อครั้ง) และแม้ `oilPriceIndex` จะพุ่งถึง `180` ก็มี **0 reads** ในสูตรรายได้ผู้ส่งออกหรือสูตรเงินเฟ้อของผู้นำเข้า — ทำให้ข่าว Chronicle บรรทัด `9862` (`"รัฐผู้ส่งออกพลังงานมีรายได้เพิ่ม ขณะที่รัฐผู้นำเข้าเผชิญแรงกดดันเงินเฟ้อ!"`) เป็นข้อความลวงที่ไร้ผลจริง
  - `world.chokepoints` (เช่น ช่องแคบมะละกา, ฮอร์มุซ, สุเอซ, ไต้หวัน): มีเพียง 4 matches ทั้งไฟล์ (init, UI resolve, state absorb) — การปิดช่องแคบหรือสงครามในช่องแคบไม่ส่งผลต่อราคาน้ำมัน ค่าขนส่ง หรือห่วงโซ่อุปทานโลกเลย

**สาเหตุรากเหง้า (Root Cause):**
โครงสร้าง `world.globalMarket` และ `world.chokepoints` ถูกสร้างขึ้นเป็น Data Shell สำหรับหน้า Dashboard/Entity Page แต่ไม่เคยถูกเชื่อมเข้ากับฟังก์ชันคำนวณอุปสงค์-อุปทานโลก (Global Supply/Demand Clearing) หรือสมการความยืดหยุ่นราคา (Price Elasticity)

**แนวทางแก้ไข (Fix Recommendation):**
สร้างฟังก์ชัน `runGlobalCommodityMarketCycle` (รายเดือน) ที่รวมอุปทานน้ำมัน/ชิป/อาหาร/แร่หายากจากเมืองที่ไม่ถูกยึด/ไม่ติดสงครามและสถานะ `chokepoints` + มาตรการ `tradeWarV230` มาคำนวณดัชนีราคาทั้ง 4 ตัวและ `globalTradeVolumeB` แบบไดนามิก แล้วป้อนผลต่างราคาเข้าสู่ดุลการค้าและเงินเฟ้อ (`centralBank.inflationPct`) ของรัฐผู้ส่งออกสุทธิและผู้นำเข้าสุทธิจริง

---

### `R2W1-03-04` — ระบบการค้าโลกไร้กฎอนุรักษ์ดุลการค้า (`Global Exports ≠ Global Imports`) และรัฐที่ถูกปิดล้อม+คว่ำบาตรครบ 59 รัฐยังส่งออกโต +112%

**ระดับความรุนแรง:** P1

**ตำแหน่งที่พบ (`src/engine.js`):**
- `runEconomicSupplyNetworkCycle` (บรรทัด `9565–9572`, `9611–9612`):
  - `co.exportRevenueB = rnd1(co.capitalB * 0.14);`
  - `st.treasuryB = rnd1(st.treasuryB + co.exportRevenueB * 0.04);`
- `stepCompanyLifecycleV270` (บรรทัด `39153`): `comp.exportRevenueB = +(Math.max(0.02, comp.capitalB * ((comp.exportCap || 50) / 350))).toFixed(2);`

**ผลการวัดเชิงตัวเลขด้วย Node.js:**
1. **365-Day Ledger:** บรรทัด `9612` (`st.treasuryB += co.exportRevenueB * 0.04`) อัดฉีดเงินส่งออกเข้าคลังรัฐทั่วโลก **`+$192.1B/ปี`** (621 ครั้ง) โดย **ไม่มีฝั่งผู้นำเข้า (`importsB`) จ่ายเงินออกแม้แต่ `$0.01B`** ในระบบโลก (Global Net Trade Balance = `+$192.1B` แทนที่จะเป็น `$0`)
2. **Reproduction Test (`[TEST 3]`):** ตั้งค่าให้ญี่ปุ่น (`JP`) ถูกปิดล้อมทางทะเล (`blockadedBy = 'CN'`) **และ** ถูกคว่ำบาตรจากครบทุกประเทศบนโลก (`sanctionedBy.length === 59`) แล้วรัน 60 วัน:
   - ยอดส่งออกรวมบริษัทญี่ปุ่น (`exportRevenueB`): พุ่งจาก **`$18.7B` → `$39.6B` (+111.8%)**!
   - `JP.supplyChainHealthPct`: ยังสูงถึง **`98%`**! (เพราะที่บรรทัด `9567` เขียนเงื่อนไข `(oilSupply > 15 || !blockaded ? 1.0 : 0.72)` — เนื่องจากผลรวม `oilSupply` ของเมืองญี่ปุ่นเกิน `15` ทำให้เงื่อนไข `!blockaded` ถูกลัดวงจรข้ามไปทั้งหมด!)

**สาเหตุรากเหง้า (Root Cause):**
1. เครื่องยนต์ไม่มีตารางการค้าทวิภาคี (`Bilateral Trade Matrix`) ที่บังคับเอกลักษณ์ `Export(A→B) === Import(B←A)` รายได้ส่งออกจึงถูกสร้างจากอากาศตามสูตร `capitalB * 0.14`
2. สูตร `exportRevenueB` ไม่เคยตรวจ `st.sanctionedBy`, `st.strategicResources.blockadedBy`, หรือมาตรการ `world.tradeWarV230`
3. เงื่อนไข `(oilSupply > 15 || !blockaded)` ที่บรรทัด `9567` ทำให้ประเทศใดก็ตามที่มีผลรวม `oilSupply > 15` ไม่ได้รับผลกระทบจากการถูกปิดล้อมทางทะเลเลยใน `supplyChainHealthPct`

**แนวทางแก้ไข (Fix Recommendation):**
- ปรับสูตรรายได้ส่งออกให้ขึ้นกับตลาดคู่ค้าที่เปิดค้าขายจริง (ตัดคู่ค้าที่อยู่ใน `sanctionedBy` หรือติด `tradeWarV230` และลดทอนหนักเมื่อถูก `blockadedBy`) พร้อมหักค่าสินค้านำเข้าสุทธิฝั่งคู่ค้าหรือคำนวณดุลการค้าสุทธิให้ผลรวมโลกสมดุล (`Σ TradeBalance ≈ 0`)
- แยกโทษ `blockadedBy` ออกจาก `oilSupply > 15` ในบรรทัด `9567` เพื่อให้การปิดล้อมทางทะเลกระทบการค้า/ห่วงโซ่อุปทานเสมอ

---

### `R2W1-03-05` — ข้อผิดพลาดเชิงบัญชีและคณิตศาสตร์ 4 จุดซ้อนใน `runTradeWarMonthlyCycleV230` และ `sovereignDebt` (คิดต้นทุนซ้ำ 200%, รัฐเล็กทะลุเพดานความเสียหาย 12%, กดสัดส่วนหนี้ต่ำกว่าจริง 3.1 เท่า)

**ระดับความรุนแรง:** P1

**ตำแหน่งที่พบ (`src/engine.js`):**
- `runTradeWarMonthlyCycleV230` (บรรทัด `18570–18580`, `18603`, `18630–18635`, `18673–18693`)
- `runGlobalFinanceAndCurrencyCycleV210` / `setCentralBankPolicyV210` (บรรทัด `13421`, `13515`, `13562`, `18603`, `18634`, `19375`, `21684`, `24422`): ตัวหาร `Math.max(50, st.gdpB)` ในสูตร `debtToGdpPct`

**ผลการวัดเชิงตัวเลขด้วย Node.js (`[PROBE C]`):**
ทดสอบ `US` ตั้งมาตรการระดับ 5 ต่อรัฐขนาดเล็ก `LA` (`gdpB = $20B`, `totalDebtB = $40B`) เป็นเวลา 24 เดือน:
1. **Imposer 200% Fiscal Double-Counting (`18631–18633`):**
   - โค้ดทั้งหักเงินสด `imp.treasuryB -= impFiscalCostB` (`18632`) **และ** บวกหนี้เต็มจำนวน `imp.sovereignDebt.totalDebtB += impFiscalCostB` (`18633`) ในเดือนเดียวกัน แม้ `US` มีเงินสดในคลังเหลือเฟือ `$1,450B`! ส่งผลให้ `US` เสียทั้งเงินสด (`-$7.0B`) และติดหนี้เพิ่ม (`+$15.3B`) ซ้ำซ้อน
2. **Small-State 12% Damage Cap Bypass (`18570–18576`):**
   - `m.cumulativeDamagePct` รายงานความเสียหายสะสมเพียง **`3.861%`** (ดูเหมือนยังไม่ถึงเพดาน `12%`)
   - แต่ `LA.gdpB` ร่วงจริงจาก **`$20.00B` → `$16.06B` (`-19.7%` — ทะลุเพดาน 12% ไปแล้ว 1.64 เท่า และจะร่วงต่อถึงพื้น `$5B` หรือ `-75%`!)** เพราะบรรทัด `18574` ใช้ `const gdpDrop = Math.max(0.1, tgt.gdpB * (allowedDmgPct / 100))` หักขั้นต่ำ `$0.1B` (`0.5%` ของ GDP) แต่กลับบันทึกเข้า `cumulativeDamagePct` แค่ `allowedDmgPct` (`~0.16%`)!
3. **`debtToGdpPct` Understated by 3.11x (`13562`, `18603`):**
   - `LA` มีหนี้ `$40.3B` ต่อ GDP `$16.06B` = หนี้จริง **`250.9%` ของ GDP** (ควรติดวิกฤตหนี้และถูกลดอันดับเครดิตทันที)
   - แต่ระบบรายงาน `debtToGdpPct` เพียง **`80.6%`** เพราะสูตรใช้ตัวหาร `Math.max(50, tgt.gdpB)` (`40.3 / 50 = 80.6%`) ทำให้รัฐที่มี `gdpB < 50` ทุกรัฐมีภูมิคุ้มกันปลอมต่อเงื่อนไข `debtToGdpPct > 100`
4. **Unbounded Imposer Cost & Zero-Benefit Evasion Hubs (`18578–18580`, `18673–18693`):**
   - `m.cumulativeCostPct` ของผู้คว่ำบาตรไม่มีเพดาน (ต่างจากฝั่งเป้าหมายที่มีเพดาน 12%) ทำให้ผู้คว่ำบาตรไหลเลือดไม่หยุด
   - รัฐที่เป็นศูนย์กลางถ่ายลำ (`m.evasionHubs`) โดนลด `alliance.cohesion -= 4` และเสี่ยงโดน Secondary Sanctions แต่ **ได้รับรายได้การค้า/GDP เพิ่ม = `$0`** (ไร้แรงจูงใจทางเศรษฐกิจจริง)

**สาเหตุรากเหง้า (Root Cause):**
ขาดความสม่ำเสมอของหน่วยและตัวป้องกันขอบล่าง (Floor Clamp) ในสมการความเสียหายและหนี้สาธารณะ รวมถึงการบันทึกบัญชีต้นทุนการคลังผิดหลัก (จ่ายเงินสดแล้วยังกู้หนี้ทับอีก 100%)

**แนวทางแก้ไข (Fix Recommendation):**
- ที่ `18631–18633`: หัก `impFiscalCostB` จาก `imp.treasuryB` ก่อน และโอนเฉพาะส่วนขาดดุล (`shortfall = Math.max(0, impFiscalCostB - imp.treasuryB)`) เข้า `totalDebtB`
- ที่ `18574`: ลบพื้น `Math.max(0.1, ...)` ออก (หรือบันทึก `actualDropPct = (gdpDrop / tgt.gdpB) * 100` ลงใน `m.cumulativeDamagePct` แทน) และเพิ่มเพดาน `cumulativeCostPct` ฝั่งผู้คว่ำบาตร
- เปลี่ยนตัวหาร `Math.max(50, st.gdpB)` ในทุกสูตร `debtToGdpPct` เป็น `Math.max(1, st.gdpB)`
- ให้ `evasionHubs` ได้รับรายได้ค่าผ่านทาง/ภาษีการค้าเล็กน้อยตามสัดส่วนความเสียหายที่ลดทอน (`hubDiscount`)

---

### `R2W1-03-06` — ละเมิดกฎอนุรักษ์สัดส่วนทุนสำรองโลก (`>100%`), เสกทองคำไร้ต้นทุน และบั๊กพื้น GDP `$50B` เมื่อขึ้นดอกเบี้ย (`setCentralBankPolicyV210`)

**ระดับความรุนแรง:** P1

**ตำแหน่งที่พบ (`src/engine.js`):**
- `setCentralBankPolicyV210` กรณี `'hike_rate'` (บรรทัด `13372`): `st.gdpB = rnd1(Math.max(50, st.gdpB * 0.996));`
- `setCentralBankPolicyV210` กรณี `'shift_reserves_to_gold_brics'` (บรรทัด `13405–13416`):
  - `cb.reserveComposition.USD = Math.max(10, ... - 8)` แต่ `Gold` และ `BRICS_LOCAL` บวกเพิ่มไม่หยุดจนชน `45`/`40`
  - `cb.goldTonnes = Math.round((cb.goldTonnes || 100) * 1.08);`
  - `world.globalFinancialSystem.reserveCurrencyShares.USD = Math.max(35, ... - 0.35)` แต่ `Gold += 0.18` และ `BRICS_LOCAL += 0.17` **ไม่มีเพดานและไม่หยุดเมื่อ USD ชนพื้น 35%**

**ผลการวัดเชิงตัวเลขด้วย Node.js:**
1. **`[TEST 2a]` `hike_rate` GDP Floor Teleport:** ให้รัฐเล็ก `LA` (`gdpB = $20B`) สั่งขึ้นอัตราดอกเบี้ย (`hike_rate`, `0.50%`) เพื่อชะลอเศรษฐกิจ → `LA.gdpB` ดีดขึ้นจาก **`$20.0B` → `$50.0B` (+150% GDP ทันทีจากการขึ้นดอกเบี้ย!)**
2. **`[TEST 2b]` `shift_reserves_to_gold_brics` (เรียก 80 ครั้งบน `CN`):**
   - ผลรวมพอร์ตทุนสำรองจีน (`cb.reserveComposition`): พุ่งเป็น **`135.0%`** (ละเมิดกฎ `sum === 100%`)
   - ผลรวมสัดส่วนสกุลเงินสำรองโลก (`globalFinancialSystem.reserveCurrencyShares`): พุ่งเป็น **`108.8%`** (`USD: 35, EUR: 19.6, CNY: 9.4, Gold: 23.2, BRICS_LOCAL: 18.8, OTHER: 2.8`) และพุ่งขึ้นไม่จำกัดเมื่อเรียกต่อ
   - ทองคำสำรองจีน (`cnGoldTonnes`): พุ่งจาก **`2,264 ตัน` → `1,068,018 ตัน`** (มากกว่าทองคำทั้งหมดที่มนุษย์เคยขุดได้ในประวัติศาสตร์โลกกว่า 5 เท่า!) โดย `fxReservesB` และ `treasuryB` **ไม่ลดลงแม้แต่ `$0.01B`** (`cnFxUnchanged: true`, `cnTreasUnchanged: true`)

**สาเหตุรากเหง้า (Root Cause):**
1. บรรทัด `13372` ใช้พื้นแข็ง `50` ในการลดทอนแบบคูณ (`Math.max(50, st.gdpB * 0.996)`) ทำให้รัฐใดที่มี `gdpB < 50` ถูกดีด GDP ขึ้นแทนที่จะลดลง
2. `shift_reserves_to_gold_brics` บวกส่วนเพิ่มของ `Gold` และ `BRICS_LOCAL` โดยไม่คำนวณยอดที่หักได้จริง (`actualDelta = prevUSD - newUSD`) และไม่หัก `fxReservesB` เมื่อซื้อทองคำเพิ่ม

**แนวทางแก้ไข (Fix Recommendation):**
- บรรทัด `13372`: เปลี่ยนเป็น `st.gdpB = rnd1(Math.max(5, Math.min(st.gdpB, st.gdpB * 0.996)))`
- บรรทัด `13406–13415`: คำนวณ `actualShift = cb.reserveComposition.USD - Math.max(10, cb.reserveComposition.USD - shift)` แล้วค่อยกระจาย `actualShift` ไปยัง `Gold` และ `BRICS_LOCAL` (ทำเช่นเดียวกันกับ `globalFinancialSystem.reserveCurrencyShares` โดยเช็ก `actualGlobalShift` ก่อนบวก) พร้อมจำกัด `goldTonnes` ให้แปลงมาจากสัดส่วน `fxReservesB` จริงและใส่ cooldown

---

### `R2W1-03-07` — ความตัดขาดโดยสิ้นเชิงของโครงสร้าง GDP (`st.gdpB` vs `city.economicOutput`) และกลไกประชากร-เศรษฐกิจ (`Demographic-Economic Feedback = 0%`)

**ระดับความรุนแรง:** P1

**ตำแหน่งที่พบ (`src/engine.js`):**
- `ensureCityDeepProfileV170` (บรรทัด `8583`) และ `runCityGovernanceCycle` (บรรทัด `9641`): เขียน `city.economicOutput = +(Math.max(8, (city.popM || 1.5) * (city.economy || 82) * 0.22)).toFixed(1)`
- `runEconomyCycle` (บรรทัด `7690–7703`) และ `stepDay` (บรรทัด `2799`): คำนวณการเติบโต GDP และภาษีโดยไม่อ่าน `city.popM` หรือ `city.economicOutput`
- การเปลี่ยนแปลง `city.popM` ทั้งไฟล์ (เพียง 5 จุด: `19154`, `19197`, `19210`, `19251` จากระบบผู้ลี้ภัย และ `21360` จากภัยพิบัติ): **ไม่มีวงจรเกิด-ตาย/การเติบโตประชากรตามธรรมชาติ**

**ผลการวัดเชิงตัวเลขด้วย Node.js:**
1. **Counterfactual Probe (`[PROBE A]` — ลบประชากรฝรั่งเศส `-99%` แล้วจำลอง 180 วัน):**
   - `FR` ปกติ (`popM = 21.00M`): `gdpB = $4,190.67B`, `treasuryB = $164.1B`, `sumCityEconOut = $435.9B`
   - `FR` เสียประชากร `-99%` (`popM = 0.21M`): `gdpB = $4,190.67B`, `treasuryB = $164.1B`, `sumCityEconOut = $164.1B`
   - **ผลต่าง GDP = `$0.0000B` | ผลต่างคลัง = `$0.0000B`!** แม้ประชากรหายไป 99% เศรษฐกิจและรายได้ภาษีของชาติยังคงเดิมทุกทศนิยม! (และ `sumCityEconOut` ลดลงแค่ `-62.4%` เพราะ `Math.max(8, ...)` ดันเมืองร้างทุกเมืองให้มีผลผลิตขั้นต่ำ `$8B`)
2. **GDP Composition Audit (`[PROBE B]` — `Σ city.economicOutput / st.gdpB` ที่ T=0):**
   - ต่ำสุด: `ME` = **`4.9%`** (`$224.3B / $4,600B`, Implied GDP/capita = `$418.2k`!), `IE` = `8.3%`, `US` = **`8.4%`** (`$2,406.9B / $28,500B`, Implied GDP/capita = `$240.9k`)
   - สูงสุด: `CD` = **`80.1%`** (`$624.9B / $780B`), `KE` = `65.6%`, `EG` = `55.1%`, `TH` = `53.9%` — แกว่งต่างกันถึง **16.3 เท่า**!
3. **Global Population Stagnation (730 วัน):** ประชากรโลกเริ่มต้น `1,805.20M` → ปีที่ 1 `1,805.20M` (เปลี่ยน `0.00M`) → ปีที่ 2 `1,802.10M` (ลดลงเฉพาะจากภัยพิบัติ/ผู้ลี้ภัยเท่านั้น ไม่มีอัตราการเกิดเลย)
4. **Orphan Field Check:** `economicOutput` ปรากฏเพียง **2 บรรทัด** ในไฟล์ 41,565 บรรทัด (`8583`, `9641`) โดยทั้งสองจุดเป็นคำสั่ง **เขียนอย่างเดียว (0 reads)** และเมือง Tier 3–4 (`9644–9648`) ไม่แม้แต่จะอัปเดต `economicOutput` เมื่อ `c.economy` เปลี่ยน

**สาเหตุรากเหง้า (Root Cause):**
`st.gdpB` ถูกสร้างแบบ Top-Down ขณะที่ `city.popM` และ `city.economicOutput` ถูกสร้างแบบ Bottom-Up ในแพตช์หลังโดยไม่ได้เชื่อมสมการเข้าหากัน จึงไม่มีความสัมพันธ์ระหว่างกำลังแรงงาน การสูญเสียประชากรจากสงคราม/ภัยพิบัติ/สมองไหล กับศักยภาพการผลิตของรัฐ

**แนวทางแก้ไข (Fix Recommendation):**
- เพิ่มตัวคูณการเปลี่ยนแปลงประชากร/แรงงาน (`popRatio = currentPopM / baselinePopM`) และค่าเฉลี่ย `city.economy` เข้าในสมการ `runEconomyCycle` เพื่อให้วิกฤตประชากร ผู้ลี้ภัย หรือการพัฒนาเมืองส่งผลต่อ `st.gdpB` จริง
- เพิ่มอัตราการเติบโตประชากรตามธรรมชาติรายปี (ผูกกับ `educationIndex`, `stability`, `health` และ `city.tier`)
- ปรับ `city.economicOutput` ให้ normalize เท่ากับส่วนแบ่งของ `st.gdpB` จริง (ตัดพื้น `Math.max(8, ...)` ที่บิดเบือนเมืองร้างออก)

---

### `R2W1-03-08` — `st.resources12` และ `st.industrialSectors` แช่แข็ง 100% ตลอดการจำลอง (`0/60` รัฐเปลี่ยน) + ตัวแปรคอขวดอุตสาหกรรม 5 ตัวเป็น Dead Variables

**ระดับความรุนแรง:** P2

**ตำแหน่งที่พบ (`src/engine.js`):**
- `ensureStateDeepProfileV170` (บรรทัด `8414–8436`): สร้าง `st.resources12` และ `st.industrialSectors`
- `runEconomicSupplyNetworkCycle` (บรรทัด `9538–9572`): ประกาศและคำนวณ `portCount`, `tankFacCount`, `aeroFacCount`, `shipFacCount`, `chipFacCount` แต่ไม่เคยนำไปใช้งาน

**ผลการวัดเชิงตัวเลขด้วย Node.js:**
- **`[TEST 4]` (จำลอง 365 วัน, seed `202611717`):** จำนวนรัฐที่มีการเปลี่ยนแปลงแม้แต่ 1 ฟิลด์ใน `st.resources12` หรือ `st.industrialSectors` = **`0 / 60 รัฐ`** (แช่แข็ง 100%)
- **Dead Local Variables Audit (`9538–9556`):** ใน `runEconomicSupplyNetworkCycle` ลูปวนทุกเมืองของรัฐเพื่อคำนวณตัวแปรคอขวดอุตสาหกรรมทั้ง 5 ตัว (`portCount`, `tankFacCount`, `aeroFacCount`, `shipFacCount`, `chipFacCount`) อย่างละเอียดพร้อมตัวคูณความเสียหาย (`dmgFactor = 0.55 / 0.65 / 1.0`) แต่ **ไม่มีบรรทัดใดหลังบรรทัด 9556 อ่านค่าตัวแปรทั้ง 5 ตัวนี้เลย** — ส่งผลให้การยึดเมืองที่มีโรงงานชิป โรงงานรถถัง อู่ต่อเรือ หรือท่าเรือใหญ่ไม่สร้างคอขวดอุตสาหกรรมต่อ `supplyChainHealthPct` หรือ `industrialSectors` เลย

**สาเหตุรากเหง้า (Root Cause):**
โค้ดใน `runEconomicSupplyNetworkCycle` ถูกเขียนเตรียมไว้สำหรับเชื่อมระบบโรงงานเมืองเข้ากับกำลังผลิตอุตสาหกรรมระดับชาติ แต่หยุดไว้แค่การนับตัวแปร `let ...Count = 0` แล้วข้ามไปคำนวณ `supplyChainHealth` จากแค่ `ironSupply > 15` และ `oilSupply > 15`

**แนวทางแก้ไข (Fix Recommendation):**
นำ `portCount`, `tankFacCount`, `aeroFacCount`, `shipFacCount`, `chipFacCount` และผลรวม `c.resourceProduction` ของเมืองที่ควบคุมอยู่จริงมาอัปเดต `st.resources12`, `st.industrialSectors` และ `supplyChainHealthPct` แบบไดนามิกทุกวงจร

---

### `R2W1-03-09` — ระบบ R&D ไร้ผลตอบแทนทางเศรษฐกิจ (`Economic ROI = 0%`), งบวิจัยลวง (`rndBudgetB`), AI เผาคลังสั่ง Surge ทั้งที่แต้มล้น (`5,304 RP`) และความเสี่ยง `NaN` ใน `techMultiplier`

**ระดับความรุนแรง:** P2

**ตำแหน่งที่พบ (`src/engine.js`):**
- `orderRnDSurge` (บรรทัด `7361–7384`): บรรทัด `7370` บวก `rndBudgetB += amountB * 0.05` แต่ถูกเขียนทับที่ `7453`
- `techMultiplier` (บรรทัด `7425–7431`): บรรทัด `7428` หารด้วย `vals.length` โดยไม่เช็ก `vals.length === 0`
- `runRnDCycle` (บรรทัด `7448–7456`): บรรทัด `7453` เขียนทับ `rndBudgetB` โดยไม่หักเงินจาก `st.treasuryB`
- `runAutonomousRnD` (บรรทัด `7458–7482`): ไม่เช็กว่าแต้มวิจัยล้นหรือเทคเต็ม 99 แล้วก่อนสั่ง `orderRnDSurge`

**ผลการวัดเชิงตัวเลขด้วย Node.js:**
1. **3-Year R&D Telemetry (T=1,095, seed `202611717`):**
   - แต้มวิจัยค้างท่อทั่วโลก: **`9,635 RP`** โดยสหรัฐฯ กักตุน **`5,304 RP`** (เทคเฉลี่ย **`98.5 / 99`**) และจีนกักตุน **`1,162 RP`** (เทคเฉลี่ย **`98.8 / 99`**)
   - แม้สหรัฐฯ มี `5,304 RP` ค้างท่อและเทคเกือบตัน 99 ทุกสาย แต่ AI ยังเผาเงินคลังสั่ง `orderRnDSurge` ไปแล้วถึง **9 ครั้ง** (ทั่วโลกเสียเงินคลังให้ `orderRnDSurge` รวม **`-$734.5B/ปี`** ใน Ledger)
2. **Economic ROI = 0%:** จากการสแกนการอ่าน `techBranches` ทั้ง 25 จุดในไฟล์ พบว่า **0 จุด** ที่นำ `techBranches` (`general`, `manufacturing`, `electronics`, `materials`, `softwareAvionics`) ไปเพิ่ม GDP, ผลิตภาพบริษัท, หรือเศรษฐกิจเมือง — เทคโนโลยีมีผลเฉพาะ `calculateStateCombatPotential` (กำลังรบ) และตัวคูณ `orderRnDSurge` ของตัวมันเองเท่านั้น
3. **Silent `NaN` Edge Case (`[TEST 6]`):** เรียก `Engine.techMultiplier({ techBranches: {} })` → คืนค่า **`NaN`** (จาก `0 / 0` ที่บรรทัด `7428`) ซึ่งจะแพร่เชื้อ `NaN` ต่อไปยัง `landPower`, `airPower`, `navalPower`, `totalPower` ใน `calculateStateCombatPotential` (`7441–7444`) ทันที

**สาเหตุรากเหง้า (Root Cause):**
1. อัตราการผลิต RP ใน `runRnDCycle` (`rndBudgetB * 0.6 * edu`) โตตาม GDP แบบเส้นตรงโดยไม่มีเพดานหรือความลดน้อยถอยลง (Diminishing Returns) ขณะที่ `runAutonomousRnD` ใช้ได้ไม่เกิน 4 รอบต่อครั้ง
2. `runAutonomousRnD` ไม่มี guard ตรวจ `avgTech >= 98` หรือ `st.researchPoints > 500` ก่อนสั่ง `orderRnDSurge`
3. `techMultiplier` ไม่ป้องกัน `vals.length === 0`

**แนวทางแก้ไข (Fix Recommendation):**
- ป้องกัน `if (vals.length === 0) return 1;` ใน `techMultiplier` (`7428`)
- เพิ่ม guard ใน `runAutonomousRnD`: ห้ามสั่ง `orderRnDSurge` หาก `st.researchPoints >= 300` หรือสายเทคหลักเต็ม `99` แล้ว
- เชื่อม `techBranches.general`, `manufacturing`, `electronics` เข้ากับตัวคูณการเติบโต GDP (`runEconomyCycle`) และผลิตภาพบริษัท (`productivity`) เพื่อให้ R&D มีผลตอบแทนทางเศรษฐกิจจริง

---

### `R2W1-03-10` — คีย์ Schema ที่ไม่มีอยู่จริงในระบบ `needsV270` และ `resources12` (`techBranches.cyber`, `strategicResources.cleanEnergy`, `resources12.energy` = `0/60` รัฐ)

**ระดับความรุนแรง:** P2

**ตำแหน่งที่พบ (`src/engine.js`):**
- `computeStateNeedsV270` (บรรทัด `37893`): `const cleanRes = sr.cleanEnergy ?? 45;`
- `computeStateNeedsV270` (บรรทัด `37903`): `const cyberLv = (st.techBranches && st.techBranches.cyber) || 2;`
- ระบบลดทอนทรัพยากรพลังงาน (บรรทัด `28859–28860`): `if (st.resources12 && st.resources12.energy !== undefined) { st.resources12.energy = clamp(rnd1((st.resources12.energy || 70) - 3), 5, 100); }`

**ผลการวัดเชิงตัวเลขด้วย Node.js (`[TEST 5]`):**
ตรวจสอบทั้ง 60 รัฐใน `createInitialWorld(202611717)`:
- รัฐที่มี `st.techBranches.cyber !== undefined`: **`0 / 60`**
- รัฐที่มี `st.strategicResources.cleanEnergy !== undefined`: **`0 / 60`**
- รัฐที่มี `st.resources12.energy !== undefined`: **`0 / 60`**

**สาเหตุรากเหง้า (Root Cause):**
ชื่อฟิลด์ไม่ตรงกับ Schema จริงของระบบ (`techBranches` ใช้ `softwareAvionics` / `electronics` / `communications` ไม่มี `cyber`; `strategicResources` ใช้ `oil`, `semiconductors`, `rareEarths`, `foodGrain` ไม่มี `cleanEnergy`; `resources12` ใช้ `oil`, `gas`, `coal`, `uranium` ไม่มี `energy`) ส่งผลให้:
1. ทุกรัฐบนโลกตั้งแต่สหรัฐฯ ยันรัฐเล็กถูกประเมิน `cyberLv = 2` เท่ากันหมด (ทำให้นี๊ด `CYBER_INFO_SECURITY` ถูกบวก `(6 - 2) * 8 = +32` คะแนนตายตัวทุกรัฐ)
2. ทุกรัฐมี `cleanRes = 45` เท่ากันหมดใน `GREEN_ENERGY`
3. บล็อกตัดลดพลังงานที่บรรทัด `28859–28860` เป็น **Dead Branch ที่ไม่มีวันทำงาน**

**แนวทางแก้ไข (Fix Recommendation):**
- บรรทัด `37903`: แมพ `cyberLv` จาก `Math.round(((st.techBranches?.softwareAvionics || 50) + (st.techBranches?.communications || 50)) / 40)` (สเกล 1–5)
- บรรทัด `37893`: คำนวณ `cleanRes` จาก `st.industrialSectors?.energyIndustry` ร่วมกับระดับการศึกษา/กฎหมายพลังงานสะอาด หรือเพิ่มฟิลด์ `cleanEnergy` ใน schema ตั้งต้น
- บรรทัด `28859–28860`: เปลี่ยนจาก `st.resources12.energy` เป็นการลด `st.resources12.oil` และ `st.resources12.gas` (หรือ `st.strategicResources.oil`) ตาม schema จริง
