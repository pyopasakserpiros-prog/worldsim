# รายงานการตรวจสอบเชิงลึกรอบที่ 2 (Pass-2 Deep Forensic Re-Audit): Long-Horizon Soak, Per-Function CPU Profiling, Save-Size Bloat & Late-Game Equilibrium Collapses — World 2026 v2.7.1

**รหัสผู้ตรวจ:** Auditor R2W4-06  
**ขอบเขต:** Read-Only Pass-2 Deep Forensic Re-Audit (In-Memory Instrumented 16-Layer `stepDay` & 84-Function Micro-Profiling, Multi-Seed 10-Year Soak Test 3 Seeds × 3,650 Ticks = 10,950 Ticks, Complete Save JSON Byte Breakdown & Late-Game Equilibrium Audit)  
**เวอร์ชันที่ตรวจ:** World 2026 `v2.7.1` (`/working_dir/c_e0709140ac013b10/world2026_dev/src/engine.js` — Read-Only ไม่มีการแก้ไขไฟล์ใดๆ ใน `world2026_dev/`)  
**สภาพแวดล้อมทดสอบ:** Node.js `v18.20.4`, Headless VM In-Memory Instrumentation (`vm.runInNewContext`)  
**หมายเหตุการไม่ซ้ำซ้อนกับ Wave 4:** ตรวจสอบรายงาน `W4_06_soak_10_20yr_balance_drift.md` (`W4-06-01` ถึง `W4-06-08`) เรียบร้อยแล้ว รายงานฉบับนี้มุ่งเน้น **ข้อค้นพบใหม่ทั้งหมด (10 รายการ)** พร้อมหลักฐานการวัดผลระดับฟังก์ชัน (micro-profiling), ตารางขนาดไบต์ทุกคีย์ของไฟล์เซฟ และปรากฏการณ์ความสมดุลล่มสลายช่วงท้ายเกมที่ยังไม่เคยถูกตรวจพบใน Wave 4

---

## 1. ภาพรวมผลการทดสอบ Multi-Seed 10-Year Instrumented Soak (3 Seeds × 3,650 Ticks)

ทำการทดสอบด้วย 3 Seeds ใหม่ (`10101010`, `20260777`, `88887777`) Seed ละ 10 ปี (`3,650` ticks รวม `10,950` ticks) โดยติดตั้งตัววัดเวลาความละเอียดสูง (`performance.now()`) ในหน่วยความจำครอบครบทั้ง **16 ชั้นของ `stepDay`** และ **84 ฟังก์ชันภายในหลัก** พร้อมวัดขนาด `JSON.stringify(world)` และ `serializeWorldForSave(world)` ที่ `Y0`, `Y1`, `Y3`, `Y5`, `Y10`

### 1.1 ตารางวิวัฒนาการขนาดข้อมูล, เวลา Serialize และตัวชี้วัดมหภาค (3 Seeds)

| Seed | ช่วงเวลา (Tick) | Raw `world` (MB) | Save JSON (MB) | เวลา Serialize (ms) | True `ms/tick` | `metrics.tickTimesMs` (ms) | % เวลาที่ถูกซ่อน | GDP โลก ($B) | Tech Avg / Std | Companies (Active) | Trade Wars (Active/Cap) | Orphan Parties |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **10101010** | Y0 (0) | 78.86 | 15.67 | 2,041.87 | - | - | - | 160,400.0 | 74.87 / 5.23 | 50 | 0 / 120 | 0 |
| **10101010** | Y1 (365) | 84.78 | 20.85 | 955.39 | 29.101 | 7.269 | **75.0%** | 160,879.4 | 75.64 / 5.83 | 72 | 40 / 120 | 0 |
| **10101010** | Y3 (1095) | 105.69 | 29.28 | **3,394.48** | 42.886* | 8.515* | **80.1%** | 154,222.3 | 77.48 / 7.04 | 104 | **120 / 120** | 17 |
| **10101010** | Y5 (1825) | 122.02 | 35.56 | 1,029.73 | 42.886* | 8.515* | **80.1%** | 147,073.5 | 78.20 / 7.76 | 162 | **120 / 120** | 7 |
| **10101010** | **Y10 (3650)** | **144.14** | **43.30** | **1,104.15** | **28.787** | **5.644** | **80.4%** | 131,521.2 | 80.62 / 8.84 | **220** | **120 / 120** | **35** |
| **20260777** | Y0 (0) | 79.08 | 15.76 | 371.66 | - | - | - | 160,394.6 | 74.87 / 5.23 | 50 | 0 / 120 | 0 |
| **20260777** | Y1 (365) | 85.39 | 21.00 | 594.35 | 8.245 | 2.182 | **73.5%** | 160,001.5 | 75.65 / 5.81 | 76 | 57 / 120 | 0 |
| **20260777** | Y5 (1825) | 120.48 | 34.91 | 925.72 | 13.998* | 2.880* | **79.4%** | 147,075.5 | 78.91 / 7.68 | 147 | **120 / 120** | 18 |
| **20260777** | **Y10 (3650)** | **140.82** | **42.71** | **912.48** | **18.018** | **3.754** | **79.2%** | 126,695.0 | 81.38 / 8.38 | **220** | **119 / 120** | **24** |
| **88887777** | Y0 (0) | 79.00 | 15.73 | 441.08 | - | - | - | 160,400.0 | 74.87 / 5.23 | 50 | 0 / 120 | 0 |
| **88887777** | Y1 (365) | 87.82 | 20.11 | 454.01 | 6.537 | 1.951 | **70.2%** | 161,170.0 | 75.66 / 5.86 | 82 | 27 / 120 | 0 |
| **88887777** | Y5 (1825) | 119.14 | 35.38 | 703.65 | 11.553* | 2.399* | **79.2%** | 148,336.9 | 78.54 / 7.75 | 149 | **120 / 120** | 6 |
| **88887777** | **Y10 (3650)** | **141.62** | **43.66** | **1,126.42** | **16.156** | **3.123** | **80.7%** | 120,670.1 | 80.67 / 8.76 | **217** | **120 / 120** | **8** |

> \*ค่าเฉลี่ย `True ms/tick` และ `metrics.tickTimesMs` ของแถว Y3/Y5 เป็นค่าเฉลี่ยช่วง Y2–Y5 (`ticks 366–1825`) และแถว Y10 เป็นค่าเฉลี่ยช่วง Y6–Y10 (`ticks 1826–3650`)

---

## 2. รายละเอียดข้อค้นพบใหม่ทั้งหมด (Pass-2 New Forensic Findings)

### `R2W4-06-01` — Telemetry Blindness: `world.metrics.tickTimesMs` ซ่อนเวลาประมวลผลจริงถึง 70.2%–80.7% และตารางจัดอันดับ 16 ชั้น `stepDay`

- **ระดับความรุนแรง:** P1
- **ตำแหน่งในโค้ด:**
  - `stepDay` ชั้นฐาน (`src/engine.js:2727-2818`, โดยเฉพาะการจับเวลาที่ `2728`, `2812-2816`)
  - Wrapper chain ทั้ง 15 ชั้นนอก (`src/engine.js:3950`, `4251`, `4626`, `6011`, `7785`, `10135`, `12668`, `14943`, `16598`, `20814`, `24525`, `29624`, `37084`, `40734`, `40992`)

- **หลักฐานจากการวัดผลจริง (10,950 Ticks / 3 Seeds):**
  - `world.metrics.tickTimesMs` ถูกบันทึกไว้เฉพาะใน `stepDay` ชั้นในสุด (`L2727-2816`) ซึ่งมีสัดส่วนเพียง **20.5%** ของเวลารวมทั้ง tick ทำให้ตัวเลขสมรรถนะที่รายงานบน UI/Benchmark **ต่ำกว่าความเป็นจริง 3.4x–5.2x (ซ่อนเวลาจริง 70.2%–80.7%)**
  - ค่าเฉลี่ย `True stepDay` ข้าม 3 Seeds = **`21.077 ms/tick`** (เกินงบ 16.67 ms ของ 60 FPS) ขณะที่ `world.metrics.tickTimesMs` รายงานเพียง `3.12–8.52 ms/tick`

#### ตารางที่ 2.1: เวลาแบบ Exclusive (`L_i - L_{i-1}`) ของทั้ง 16 ชั้น `stepDay` (ค่าเฉลี่ย 3 Seeds × 3,650 Ticks)

| อันดับ | ชั้นของ `stepDay` (บรรทัดใน `src/engine.js`) | Exclusive `ms/tick` | สัดส่วน (%) | Y1 (`ms/t`) | Y6–Y10 (`ms/t`) | แนวโน้ม Drift |
| :---: | :--- | :---: | :---: | :---: | :---: | :---: |
| 1 | `L01_Base_stepDay` (`L2727`) | **4.327** | 20.5% | 3.837 | 4.189 | +9.2% |
| 2 | `L06_V160_WorldSystems` (`L7785`) | **2.543** | 12.1% | 1.434 | 2.500 | **+74.3%** |
| 3 | `L09_V210_FinanceAlliance` (`L14943`) | **2.166** | 10.3% | 0.985 | 2.344 | **+137.9%** |
| 4 | `L02_V105_PsychMultiFront` (`L3950`) | **1.858** | 8.8% | 0.859 | 1.893 | **+120.3%** |
| 5 | `L05_V140_SmartWarAI` (`L6011`) | **1.846** | 8.8% | 0.219 | **2.313** | **+956.0%** |
| 6 | `L11_V230_SummitTradeMig` (`L20814`) | **1.738** | 8.2% | 0.798 | 1.603 | **+100.9%** |
| 7 | `L10_V220_RichChronicle` (`L16598`) | **1.150** | 5.5% | 1.828 | 0.741 | -59.5% |
| 8 | `L14_V260_PartyInfluence` (`L37084`) | **1.100** | 5.2% | 1.237 | 1.034 | -16.4% |
| 9 | `L12_V240_DisasterScandal` (`L24525`) | **1.044** | 5.0% | 0.487 | 1.128 | **+131.4%** |
| 10 | `L13_V250_KinUnderground` (`L29624`) | **0.847** | 4.0% | 0.812 | 0.858 | +5.7% |
| 11 | `L07_V170_DeepSimHeal` (`L10135`) | 0.678 | 3.2% | 0.421 | 0.650 | +54.5% |
| 12 | `L15_V270_NeedsEntreLife` (`L40734`) | 0.665 | 3.2% | 0.795 | 0.576 | -27.6% |
| 13 | `L16_V271_FullAutonomy` (`L40992`) | 0.387 | 1.8% | 0.195 | 0.437 | +123.8% |
| 14 | `L08_V200_PolSimPower` (`L12668`) | 0.315 | 1.5% | 0.349 | 0.312 | -10.6% |
| 15 | `L03_V110_BlockadeResources` (`L4251`) | 0.294 | 1.4% | 0.300 | 0.277 | -7.7% |
| 16 | `L04_V120_ParliamentDefcon` (`L4626`) | 0.118 | 0.6% | 0.068 | 0.129 | +89.6% |
| — | **รวมทั้งหมด (`True stepDay`)** | **21.077** | **100.0%** | **14.589** | **21.984** | **+50.7%** |

- **แนวทางแก้ไข:** ย้ายการจับเวลา `world.metrics.tickTimesMs` ไปครอบที่ชั้นนอกสุด (`L40992`) แทนชั้นฐาน (`L2728/2812`) เพื่อสะท้อนต้นทุนจริงของทุกระบบย่อย

---

### `R2W4-06-02` — Top-10 CPU Hotspots: คอขวดสงครามช้าลง +956% ถึง +1,585% และหน่วยความจำรั่วใน `world.theaterCommands`

- **ระดับความรุนแรง:** P1
- **ตำแหน่งในโค้ด:**
  - `runSmartWarAI` (`src/engine.js:5806-5834`)
  - `ensureDeepMilitaryGraphV150` (`src/engine.js:5179-5225`)
  - `ensureCoalitionTheaterCommandsV210` (`src/engine.js:13977-13984`) และ `createOrUpdateCoalitionTheaterCommandV210` (`src/engine.js:13860-13895`)
  - `runLivingAlliancesAndResistanceCycleV210` (`src/engine.js:14791`)
  - `runRichMultiFormatReportingCycleV220` (`src/engine.js:16555`)

- **หลักฐานจากการวัดผลจริง (Top-10 CPU Function Hotspots ข้าม 3 Seeds × 3,650 Ticks):**

| อันดับ | ฟังก์ชัน (`src/engine.js`) | Inclusive `ms/t` | Self `ms/t` | Calls/10y | Avg/Call (ms) | Max Spike (ms) | Y1 -> Y6–10 (`ms/t`) | Drift |
| :---: | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| 1 | `runSmartWarAI` (`L5806`) | **1.840** | 0.823 | 489 | 13.73 | **303.13** | 0.202 -> **2.307** | **+1,042%** |
| 2 | `evaluateNPCUnifiedMind` (`L2122`) | **1.744** | 0.523 | 303,336 | 0.02 | 29.50 | 1.263 -> 1.748 | +38% |
| 3 | `ensureDeepMilitaryGraphV150` (`L5179`) | **1.592** | **1.537** | 1,224 | 4.75 | **332.77** | 1.519 -> 1.545 | +2% |
| 4 | `executeArbiterAction` (`L2293`) | **1.221** | 0.251 | 38,085 | 0.12 | 29.47 | 0.845 -> 1.229 | +45% |
| 5 | `ensureCoalitionTheaterCommandsV210` (`L13977`) | **1.162** | 0.949 | 706 | 6.01 | 52.88 | 0.083 -> **1.399** | **+1,585%** |
| 6 | `runRichMultiFormatReportingCycleV220` (`L16555`) | **1.147** | 0.058 | 406 | 10.31 | **333.20** | 1.824 -> 0.739 | -59% |
| 7 | `runLivingAlliancesAndResistanceCycleV210` (`L14791`) | **1.133** | 0.804 | 131 | **31.55** | **177.39** | 0.832 -> 1.138 | +37% |
| 8 | `getStateSummaryMetrics` (`L1470`) | **1.119** | 1.119 | 104,860 | 0.04 | 32.10 | 0.580 -> 1.153 | +99% |
| 9 | `runAutonomousStateAI` (`L7577`) | **1.071** | 0.597 | 3,733 | 1.05 | **274.57** | 0.513 -> 1.017 | +98% |
| 10 | `addChronicle` (`L1605`/`L37579`) | **1.067** | 0.842 | 42,188 | 0.09 | 88.28 | 0.450 -> 1.054 | **+134%** |

- **Root Cause:**
  1. `createOrUpdateCoalitionTheaterCommandV210` (`L13860-13895`) ถูกรันทุก 6 ticks (`L14960`) สำหรับทุกสงคราม และในแต่ละรอบจะวน `partners.forEach` เรียก `calculateStateCombatPotential` พร้อมทำ `Object.values(world.militaryUnits).filter(...)` ซ้ำเป็น $O(W \times P \times U)$ นอกจากนี้ยังเขียนสะสมลง `world.theaterCommands[cmdId]` **โดยไม่เคยลบ entry เมื่อสงครามจบ** — ตรวจพบที่ Seed `10101010` Y3 มี `world.theaterCommands` ค้างอยู่ **50 รายการ** ทั้งที่ `world.wars.length === 0` และโตเป็น **`455.8 KB`** ในไฟล์เซฟที่ Y10
  2. `ensureDeepMilitaryGraphV150` (`L5179`) ถูกเรียกถึง `1,224` ครั้งใน 10 ปี (ทั้งจาก `L5841`, `L5858` และระบบรายงาน V2.20) และในบรรทัด `5221` วน `Object.values(world.camps)` ซ้อน `Object.values(world.armies).find(...)` ทุกครั้งที่ cache หมดอายุ (60 ticks)
  3. `runSmartWarAI` (`L5806`) เรียก `ensureWarCampaignsAndBattles` และ `executeTacticalBattle` ทุก 6 ticks ทำให้สร้าง record สะสมลง `world.battles` ไม่จำกัด (`0 -> 515.6 KB` ที่ Y10)

- **แนวทางแก้ไข:**
  1. ลบ `world.theaterCommands[cmdId]` ที่ไม่มีสงคราม active รองรับออกเมื่อสงครามยุติ และทำ index `militaryUnitsByState` แทนการ `Object.values().filter()` ซ้อนในลูป
  2. จำกัดขนาด `world.battles` (เช่น archive/cap ไม่เกิน 60 รายการล่าสุด) และ cache `parentArmy` map ใน `ensureDeepMilitaryGraphV150`

---

### `R2W4-06-03` — Top-10 Save-Size Bloat (Day 0 ทะลุ 15.7 MB -> Y10 พุ่ง 43.7 MB) และ Double-Serialization Freeze นาน 1–3.4 วินาที

- **ระดับความรุนแรง:** P1
- **ตำแหน่งในโค้ด:**
  - `serializeWorldForSave` (`src/engine.js:2912-2985`, โดยเฉพาะ `2925` double `JSON.parse(JSON.stringify(world))`)
  - `world.actionLedgerV270` (`recordActionLedgerEntryV270`)
  - `state.legislationV230` และ `world.legislationV230` (เก็บกฎหมายและนโยบายซ้ำซ้อนสองที่)
  - `world.battles`, `world.theaterCommands`, `world.scandalV240.archive`, `world.entrepreneurV270`

- **หลักฐานจากการวัดผลจริง (ขนาดไบต์ทุกคีย์ใน `serializeWorldForSave(world)` — Seed `10101010`):**
  - ไฟล์เซฟตั้งแต่วันที่ 0 (`Y0`) มีขนาด **`15.67–15.76 MB`** อยู่แล้ว (เกินขีดจำกัด `localStorage` 5–10 MB ของเบราว์เซอร์ตั้งแต่ Tick 0!) และโตเป็น **`42.71–43.66 MB` (+175% / 2.75x)** ในปีที่ 10
  - เวลาเรียก `serializeWorldForSave(world)` พุ่งจาก **`371–441 ms` (Y0)** เป็น **`912–1,126 ms` (Y10)** และพุ่งสูงสุดถึง **`3,394.48 ms`** (>3.3 วินาที Main-Thread Freeze!)

#### ตารางที่ 2.2: Top-12 ตัวการขนาดไฟล์เซฟ (`serializeWorldForSave` — Y0 ถึง Y10)

| อันดับ | คีย์ในไฟล์เซฟ (`world.*`) | Y0 (KB) | % Y0 | Y1 (KB) | Y5 (KB) | Y10 (KB) | % Y10 | การเติบโต Y0->Y10 | รายละเอียดไส้ในหลัก (Y10) |
| :---: | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| 1 | `npcs` | 7,296.4 | 45.5% | 8,659.6 | 17,421.4 | **21,670.2** | **48.9%** | +197.0% | `actionLogV270` (`13,594.5 KB`), `relationships` (`2,592.9 KB`), `memories` (`657.5 KB`), `kinV250` (`621.5 KB`), `lifePathV270` (`385.8 KB`), `politicsLadderV270` (`355.5 KB`) |
| 2 | `states` | 4,964.4 | 30.9% | 6,038.0 | 9,098.2 | **10,813.5** | **24.4%** | +117.8% | `_negCacheV230` (`5,158.8 KB`), `relations` (`2,140.0 KB`), **`legislationV230` (`1,654.4 KB`)**, `needsV270` (`458.8 KB`), `factions` (`353.6 KB`), `allianceEvaluation` (`151.4 KB`), `history` (`105.5 KB`) |
| 3 | `cities` | **1,770.8** | **11.0%** | 1,788.3 | 1,789.5 | **1,791.1** | 4.0% | +1.1% | `regionalPolitics` (`413.8 KB`), `localHistory` (`146.7 KB`), `strategicRoutes` (`129.0 KB`), `facilities` (`101.1 KB`) |
| 4 | **`actionLedgerV270`** | 17.5 | 0.1% | 1,675.9 | 1,734.7 | **1,748.7** | **3.9%** | **+9,911.2%** | สะสมเต็ม 1,500 รายการ (~1.16 KB/entry) โดยไม่ถูก trim ใน `serializeWorldForSave` |
| 5 | `partyV260` | 706.8 | 4.4% | 762.4 | 1,135.3 | **1,632.9** | 3.7% | +131.0% | `parties` (`1,160.7 KB`), `archive` (`242.7 KB`), `elections` (`188.4 KB`) |
| 6 | `kinV250` | 890.8 | 5.6% | 1,013.5 | 1,100.4 | **1,238.1** | 2.8% | +39.0% | `houses` (`1,201.8 KB`), `marriages` (`36.0 KB`) |
| 7 | **`legislationV230`** | 15.6 | 0.1% | 198.3 | 731.2 | **815.8** | 1.8% | **+5,145.6%** | `enactedLaws` (`330.2 KB`), `retaliations` (`207.3 KB`), `executivePolicies` (`178.9 KB`) — **ซ้ำซ้อนกับ `state.legislationV230` (`1,654.4 KB`) รวม `2.47 MB`!** |
| 8 | **`battles`** | 0.0 | 0.0% | 39.6 | 501.2 | **515.6** | 1.2% | Unbounded | Dictionary สะสมประวัติการรบทั้งหมดไม่จำกัด |
| 9 | **`theaterCommands`** | 0.0 | 0.0% | 16.7 | 203.5 | **455.8** | 1.0% | Unbounded | ค้างซากกองบัญชาการสงครามที่จบไปแล้วไม่เคยลบ |
| 10 | `youthV270` | 23.4 | 0.1% | 54.0 | 202.5 | **423.4** | 1.0% | +1,707.1% | ซากเยาวชนอายุ 22 ที่ convert แล้ว (ยืนยันต่อจาก `W4-06-07`) |
| 11 | `companies` | 30.4 | 0.2% | 94.0 | 304.5 | **423.1** | 1.0% | +1,293.5% | โตจาก 50 -> 220 บริษัท |
| 12 | **`scandalV240`** | 0.1 | 0.0% | 32.7 | 193.9 | **367.7** | 0.8% | Unbounded | `archive` (`367.6 KB`) ไม่ถูก trim ใน `serializeWorldForSave` |

- **Root Cause (ปัญหาใหม่เพิ่มเติมจาก Wave 4):**
  1. **Double-Serialization Anti-Pattern (`L2925`):** `serializeWorldForSave` เรียก `clone = JSON.parse(JSON.stringify(world))` เพื่อ clone ก่อน แล้วค่อยมา `delete` ฟิลด์ใหญ่ทิ้งภายหลัง (`dynasties`, `navies`, `airForces`, `armies`, `militaryUnits`, `ships` และ 26 ฟิลด์บน NPC ทั้ง 2,550 คน) จากนั้นจึง `JSON.stringify(clone)` ซ้ำรอบที่ 2! ทำให้เบราว์เซอร์ต้อง serialize+parse ข้อมูลขยะมหาศาลถึง 2 รอบ ค้าง Main Thread นาน **1–3.4 วินาที**
  2. **Day-0 Bloat (15.7 MB ตั้งแต่เริ่มเกม):** เกิดจาก `npc.relationships` (`2.30 MB`), เมทริกซ์ความสัมพันธ์สองทิศทาง `state.relations` (`2.23 MB` สำหรับ $60 \times 60$ คู่), `state._negCacheV230` (`1.30 MB` ตั้งแต่วันที่ 0!), และข้อมูลเมือง `cities` (`1.77 MB` โดยเฉพาะ `regionalPolitics` `412 KB`)
  3. **การเก็บข้อมูลซ้ำซ้อน (`legislationV230`) และคีย์ไร้เพดาน (`actionLedgerV270`, `battles`, `theaterCommands`, `scandalV240.archive`, `entrepreneurV270.archive`):** รวมกันเพิ่มขนาดไฟล์เซฟอีกกว่า **`+5.7 MB`** ใน 10 ปี

- **แนวทางแก้ไข:**
  1. เปลี่ยน `serializeWorldForSave` ให้ใช้ `JSON.stringify(world, replacer)` รอบเดียวโดยข้าม derived/transient keys ทันทีใน replacer (ลดเวลา serialize ลง 60%–75% และไม่ต้องสร้าง deep clone ใน RAM)
  2. ยุบ `state.legislationV230` ให้เก็บเฉพาะ ID อ้างอิง `world.legislationV230`, ตัด `actionLedgerV270` เหลือ 150–200 รายการในไฟล์เซฟ, และจำกัดขนาด `battles`, `theaterCommands`, `scandalV240.archive`, `entrepreneurV270.archive`

---

### `R2W4-06-04` — Corporate Monoculture Collapse: 95.0%–96.8% ของบริษัททั่วโลกล่มสลายเหลือแค่ 3 อุตสาหกรรม จากบั๊ก `st.techBranches.cyber` เป็น `undefined`

- **ระดับความรุนแรง:** P1
- **ตำแหน่งในโค้ด:**
  - `computeStateNeedsV270` (`src/engine.js:37874-37925`, โดยเฉพาะ **`L37906`** อ่าน `st.techBranches.cyber` ที่ไม่มีอยู่จริง!)
  - `TECH_BRANCH_KEYS` (`src/engine.js:6038`)
  - `runMonthlyEntrepreneurAndLifecycleV270` (`src/engine.js:39108`, `39146-39177`)

- **หลักฐานจากการวัดผลจริง (Y0 -> Y10 ข้ามทุก Seed):**

| Seed | บริษัททั้งหมด Y10 | `fintech_credit` | `cyber_security` | `consumer_retail` | **สัดส่วน 3 อุตสาหกรรมนี้** | จำนวน Sector ที่เหลือรอด (จาก 12+) | `semiconductor_ai` / `defense_*` ที่เหลือ |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **10101010** | 220 | 88 | 82 | 39 | **209 / 220 (95.0%)** | 8 | 0 / 0 |
| **20260777** | 220 | 104 | 67 | 42 | **213 / 220 (96.8%)** | 6 | 0 / 0 |
| **88887777** | 217 | 97 | 75 | 37 | **209 / 217 (96.3%)** | 8 | 1 / 0 |

- **Root Cause:**
  1. ใน `computeStateNeedsV270` บรรทัด **`37906`**:
     ```js
     const cyberLv = (st.techBranches && st.techBranches.cyber) || 2;
     rawNeeds.CYBER_INFO_SECURITY = {
       intensity: clamp(Math.round(28 + interferenceCount * 14 + infoOpsCount * 10 + (6 - Math.min(5, cyberLv)) * 8 + (atWar ? 15 : 0)), 10, 100),
     ```
     แต่ใน `TECH_BRANCH_KEYS` (`L6038`) **ไม่มีคีย์ `cyber`** (มีเฉพาะ `softwareAvionics`, `electronics`, `communications` ฯลฯ) ทำให้ `cyberLv` ตกกลับไปเป็น **`2` ตลอดกาล** บวกคะแนนพื้นฐาน `(6 - 2) * 8 = +32` รวมเป็น `60+` ทุกประเทศทั่วโลกตลอดเกม!
  2. ขณะเดียวกัน `FINANCE_CREDIT` (`L37874`) และ `CONSUMER_GOODS` (`L37918`) พุ่งแตะ `100` ถาวรจากวงจรหนี้/ดอกเบี้ย/เงินเฟ้อ/คว่ำบาตร (`W4-06-02`, `W4-06-04`)
  3. ใน `runMonthlyEntrepreneurAndLifecycleV270` (`L39146-39177`) บริษัทเริ่มต้น 50 แห่งของโลกจริง (เช่น NVIDIA, ASML, Samsung, Dassault, Lockheed) อยู่ใน sector ที่ `needInt` ต่ำกว่า จึงโดน `rateDrag + sanctionDrag` กดจนล้มละลาย (`bankruptcies = 217–251` แห่งใน 10 ปี) แล้วช่องว่างทั้งหมดจนถึง **Hard Cap 220 บริษัท (`L39108`)** ถูกแทนที่ด้วยบริษัท `fintech_credit`, `cyber_security`, และ `consumer_retail` จนหมดสิ้น (95–97% ของเศรษฐกิจโลก!)

- **แนวทางแก้ไข:**
  1. แก้ `L37906` ให้ map `cyberLv` จาก `st.techBranches.softwareAvionics` หรือ `electronics` (ปรับสเกล 0–100 แทน 1–5)
  2. เพิ่มกลไก **Market Saturation Penalty** ใน `computeStateNeedsV270` / `runWeeklyEntrepreneurEvalV270` เพื่อลดโอกาสเปิดบริษัทใหม่ใน sector ที่มีผู้เล่นล้นตลาดอยู่แล้ว และจำกัดสัดส่วนบริษัทต่อ 1 sector ไม่เกิน 18%–20% ของ global cap

---

### `R2W4-06-05` — Trade War Permanent Cap Saturation (`120/120` ตั้งแต่ปีที่ 3) และภาวะความสัมพันธ์เป็นศัตรูพุ่ง 88x–140x

- **ระดับความรุนแรง:** P1
- **ตำแหน่งในโค้ด:**
  - `world.tradeWarV230.measures` cap 120 (`src/engine.js:18168`, `imposeTradeMeasureV230` `18326-18400`)
  - `runTradeWarMonthlyCycleV230` (`src/engine.js:18651-18705` — กลไก `RETALIATION` และ `SECONDARY` sanctions)

- **หลักฐานจากการวัดผลจริง (3 Seeds × 10 ปี):**
  - จำนวนมาตรการสงครามการค้า (`tradeWarV230.measures`) พุ่งเต็มเพดาน **`120 / 120` ตั้งแต่ปีที่ 3** และค้างแน่นที่ **`118–120 / 120` (99%–100%) ตลอดช่วง Y3–Y10 ในทุก Seed**
  - คู่ความสัมพันธ์ระดับ **`Hostile`** ระเบิดขึ้น **88x–140x** ใน 10 ปี:
    - Seed `10101010`: `2` (Y0) -> `31` (Y3) -> `143` (Y5) -> **`248` คู่ (Y10, +124x)**
    - Seed `20260777`: `2` (Y0) -> `47` (Y3) -> `76` (Y5) -> **`177` คู่ (Y10, +88.5x)**
    - Seed `88887777`: `2` (Y0) -> `34` (Y3) -> `116` (Y5) -> **`281` คู่ (Y10, +140.5x — 13.9% ของคู่ประเทศทั้งโลก!)**
  - คู่ความสัมพันธ์เชิงบวก (`score 61–80`) ล่มสลายลง **-87% ถึง -93%** หลังปีที่ 1 (`850–901` คู่ ณ Y1 -> เหลือเพียง **`63–116`** คู่ ณ Y10) ขณะที่จำนวนพันธมิตร (`alliances`) เพิ่มเท่าตัวจาก `13 -> 23–26` กลุ่ม เกิดภาวะขั้วอำนาจแข็งตัว (Polarization Freeze)

- **Root Cause:**
  ใน `runTradeWarMonthlyCycleV230` (`L18651-18705`) มาตรการสงครามการค้า 1 รายการมีโอกาสสูงถึง 70% ที่จะแตกหน่อเป็นมาตรการตอบโต้ (`RETALIATION`, `L18659`) และมีโอกาส 25% สร้าง evasion hub แล้วแตกหน่อต่อเป็น `SECONDARY` sanctions (`L18701`) แบบทวีคูณ ในขณะที่เงื่อนไขการยกเลิก/เจรจาจบมาตรการเกิดช้ากว่ามาก ทำให้คิว 120 ช่องเต็มถาวรตั้งแต่ปีที่ 3 เป็นต้นไป ส่งผลให้ระบบลงโทษการค้าค้างตัวและฉุดความสัมพันธ์ทวิภาคีทั่วโลกลงสู่โซน `Hostile`

- **แนวทางแก้ไข:**
  1. เพิ่ม **Sunset / Auto-Expiration Timer** (เช่น มาตรการระดับ 1–2 หมดอายุใน 18–24 เดือนหากไม่มีการยกระดับ และทุกมาตรการถูกทบทวนยกเลิกเมื่อ `cumulativeCostPct >= 4%`)
  2. ลดอัตราการแตกหน่อ `SECONDARY` sanctions (`L18696`) และเพิ่มแรงดึงกลับ (mean-reversion) ของคะแนนความสัมพันธ์ในยามสงบ

---

### `R2W4-06-06` — Global Tech Ceiling Saturation (ชนเพดาน `99.00` ทุกสายตั้งแต่ปีที่ 3) และช่องว่าง R&D ถ่างกว้าง 100 เท่า

- **ระดับความรุนแรง:** P2
- **ตำแหน่งในโค้ด:**
  - `spendResearchPoints` (`src/engine.js:7386-7399`, โดยเฉพาะ `L7393-7397`)
  - `runRnDCycle` (`src/engine.js:7448-7456`, โดยเฉพาะ `L7453-7454`)

- **หลักฐานจากการวัดผลจริง (ค่าเฉลี่ย 13 สายเทคโนโลยี `st.techBranches` ข้าม 3 Seeds):**

| Seed | Y0 Avg / Std / Min / Max | Y3 Max (`>=99`) | Y5 (`>=90` / `>=95` / `>=99`) | Y10 Avg / Std / Min / Max | Y10 รัฐที่ชนเพดาน `99.00` ทุกสาย |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **10101010** | 74.87 / 5.23 / 61.69 / 88.54 | **99.00** (1 รัฐ) | 8 / 4 / 2 | 80.62 / **8.84** / 63.00 / **99.00** | **5 รัฐ** |
| **20260777** | 74.87 / 5.23 / 61.69 / 88.54 | 98.92 (0 รัฐ) | 7 / 4 / 2 | 81.38 / **8.38** / 69.31 / **99.00** | **6 รัฐ** |
| **88887777** | 74.87 / 5.23 / 61.69 / 88.54 | **99.00** (1 รัฐ) | 7 / 4 / 2 | 80.67 / **8.76** / 62.77 / **99.00** | **5 รัฐ** |

- **Root Cause:**
  1. `runRnDCycle` (`L7453-7454`) คำนวณ `rndBudgetB = st.gdpB * 0.012 * ...` เป็นสัดส่วน **เชิงเส้นตรงกับ GDP ดิบ** ทำให้มหาอำนาจ GDP `$27,000B` ได้แต้มวิจัย ~200+ RP/เดือน ขณะที่ประเทศกำลังพัฒนา GDP `$150B` ได้เพียง ~2 RP/เดือน (**ต่างกันกว่า 100 เท่า**)
  2. ใน `spendResearchPoints` (`L7393-7394`) ราคาอัปเกรด `cost = points * (8 + lvl * 0.25)` แทบไม่เพิ่มตามระดับสูง (`lvl 95` ใช้เพียง `32 RP/pt`) และติดเพดานแข็งที่ `lvl >= 99` ทำให้มหาอำนาจ 5–6 ประเทศชนเพดาน `99.00` ครบทั้ง 13 สายตั้งแต่ปีที่ 3–5 แล้วทิ้งแต้มวิจัยสูญเปล่า ขณะที่กลุ่มประเทศกำลังพัฒนาขยับขึ้นเพียง `+1.1` คะแนนตลอด 10 ปี (`std` ถ่างกว้างขึ้น **+69%**)

- **แนวทางแก้ไข:**
  1. เปลี่ยนสูตร `researchPoints` ใน `L7454` ให้ใช้ **Logarithmic / Square-Root Diminishing Returns** ตาม GDP (เช่น `Math.sqrt(rndBudgetB) * ...`) และเพิ่ม **Tech Diffusion / Catch-up Bonus** สำหรับรัฐที่ตามหลังค่าเฉลี่ยโลก
  2. ปรับต้นทุน `spendResearchPoints` ช่วง `lvl > 85` ให้เพิ่มแบบ Exponential (เช่น `cost *= 1 + Math.pow((lvl - 80) / 10, 2)`) เพื่อไม่ให้ชนเพดาน `99` ภายใน 3 ปี

---

### `R2W4-06-07` — NPC "Hollow Middle" Demographic Collapse: กลุ่มวัยกลางคน (30–44 ปี) หายไป -80% ถึง -82% และ Tier 1 ทรุดฮวบ

- **ระดับความรุนแรง:** P2
- **ตำแหน่งในโค้ด:**
  - `runAnnualGenerationalAndCareerCycle` (`src/engine.js:2491-2581`, โดยเฉพาะ `2555-2579`)

- **หลักฐานจากการวัดผลจริง (โครงสร้างประชากร NPC ข้าม 3 Seeds, Y0 -> Y10):**

| Seed | ปี | `<30 ปี` | **`30–44 ปี` (วัยทำงานหลัก)** | `45–59 ปี` | **`60–74 ปี` (วัยเกษียณ)** | Median Age | Tier 0 / **Tier 1** / Tier 2 / Tier 3 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **10101010** | Y0 | 255 | **802** (27.8%) | 1,579 | **234** (8.1%) | 48 | 160 / **500** / 683 / 1,301 |
| **10101010** | **Y10** | **478** (+87%) | **165** (**-79.4%**) | 1,175 | **729** (**+211.5%**) | **55** | **290** / **174 (-65%)** / 679 / 1,102 |
| **20260777** | Y0 | 250 | **825** (28.6%) | 1,561 | **233** (8.1%) | 48 | 160 / **500** / 683 / 1,301 |
| **20260777** | **Y10** | **538** (+115%) | **145** (**-82.4%**) | 1,126 | **741** (**+218.0%**) | **55** | **311** / **223 (-55%)** / 680 / 1,052 |
| **88887777** | Y0 | 242 | **826** (28.6%) | 1,572 | **225** (7.8%) | 48 | 160 / **500** / 683 / 1,301 |
| **88887777** | **Y10** | **497** (+105%) | **147** (**-82.2%**) | 1,168 | **738** (**+228.0%**) | **55** | **332** / **180 (-64%)** / 670 / 1,096 |

- **Root Cause:**
  1. เมื่อเริ่มเกม NPC กลุ่มอายุ 30–44 ปีมี 28% แต่เมื่อเวลาผ่านไป 10 ปี กลุ่มนี้ขยับขึ้นไปเป็น 45–59 และ 60–74 ปีทั้งหมด ขณะที่การรับคนใหม่ใน `L2559-2565` และ `youthV270` สร้างเฉพาะคนอายุ `20–30 ปี` (และถูกจำกัดด้วยเพดานประชากร NPC ที่ `2,550`) ทำให้ช่วงอายุ `30–44 ปี` เกิดภาวะ **"กลวงตรงกลาง" (Hollow Middle / Hourglass Collapse)** เหลือเพียง `5.7%–6.5%` ของโลก
  2. นอกจากนี้ `Tier 1` ทรุดฮวบจาก `500 -> 182–188` ตั้งแต่ปีที่ 1 (และคงอยู่ที่ `174–223` ถึงปีที่ 10) ขณะที่ `Tier 0` โตเป็น 2 เท่า (`160 -> 290–332`) และ NPC ที่เสียชีวิตถูกลบทิ้งทันที (`dead = 0`, `npcsWithParents = 0`) ทำลายความต่อเนื่องทางสายเลือดในระยะยาว

- **แนวทางแก้ไข:**
  1. กระจายช่วงอายุของ NPC ที่รับเข้าใหม่ในตำแหน่งสายกลาง (`MID_OFFICER` / `business` / `academic`) ให้ครอบคลุม `26–38 ปี` เพื่อเติมช่องว่างช่วงอายุ 30–44 ปี
  2. เพิ่มอัตราการเลื่อนขั้นจาก `Tier 0 -> Tier 1` ใน `L2522-2526` และปรับอัตราการเกษียณ (`L2530`) เพื่อไม่ให้กลุ่ม `60–74 ปี` กองทับกันเกือบ 30% ของ NPC ทั้งโลก

---

### `R2W4-06-08` — 86.6 MB RAM Amplification ใน `world._summaryCache` (49.5 MB) และ `world._stateBuckets` (37.1 MB)

- **ระดับความรุนแรง:** P2
- **ตำแหน่งในโค้ด:**
  - `getStateSummaryMetrics` (`src/engine.js:1470-1555`, โดยเฉพาะ `L1479-1488` และ `L1535-1554`)

- **หลักฐานจากการวัดผลจริง (Seed `10101010`, Y0 -> Y10):**
  - `world._summaryCache` โตจาก **`26.84 MB` (Y0) -> `49.49 MB` (Y10, +22.65 MB)** โดยแต่ละรัฐ (เช่น `TH`) เก็บข้อมูลขนาด **`1,037,490 bytes` (~1.04 MB/รัฐ)**!
  - `world._stateBuckets` โตจาก **`21.97 MB` (Y0) -> `37.11 MB` (Y10, +15.13 MB)**
  - รวม 2 แคชชั่วคราวนี้กินสัดส่วนถึง **`86.60 MB` (60.1%)** ของ Raw World Footprint (`144.14 MB`) และ `getStateSummaryMetrics` ถูกเรียกถึง `104,860` ครั้ง/10 ปี กิน CPU อันดับ 8 (`1.119 ms/t`, โต +99% จาก Y1)

- **Root Cause:**
  ใน `L1535-1554` ฟังก์ชัน `getStateSummaryMetrics` นำ **array ของ object เต็มรูปแบบ (`state`, `cities`, `camps`, `carriers`, `npcs`, `companies`)** ยัดกลับเข้าไปใน `world._summaryCache[stateId].data` ส่งผลให้ข้อมูลทั้งโลกถูกอ้างอิงซ้อนทับกันถึง 3 ชั้น (`world.*` + `_stateBuckets` + `_summaryCache`) ทำให้ทุกครั้งที่มีการ inspect/clone/serialize ผิดจุดหรือ GC กวาด heap จะเกิดแรงกดดันหน่วยความจำรุนแรง (Heap พุ่งแตะ `676–780 MB`)

- **แนวทางแก้ไข:**
  1. แยกตัวเลขสรุป (`totalPopM`, `avgInfra`, `totalTroops`, `eqTotals`, `militaryPowerScore`) ออกจาก array อ้างอิงวัตถุ หรือเก็บเฉพาะ ID list ใน `_summaryCache`
  2. ใช้ `WeakMap` นอก `world` object สำหรับ `_summaryCache` และ `_stateBuckets` เพื่อไม่ให้ปนเปื้อนใน `Object.keys(world)` และไม่เสี่ยงหลุดเข้า `JSON.stringify`

---

### `R2W4-06-09` — Main-Thread Frame-Drop Spikes รุนแรง `318–643 ms` จากรอบงานประจำปีและรอบรายเดือนที่ประมวลผลพร้อมกัน

- **ระดับความรุนแรง:** P2
- **ตำแหน่งในโค้ด:**
  - `runAnnualGenerationalAndCareerCycle` (`src/engine.js:2491`, wrapped ที่ `L29206`, `L40579`)
  - `runAutonomousFullAgencyCycleV271` (`src/engine.js:40769`)
  - `runRichMultiFormatReportingCycleV220` (`src/engine.js:16555`)
  - `runInternalPoliticsAndFactionsCycle` (`src/engine.js:10161`)
  - `runLivingAlliancesAndResistanceCycleV210` (`src/engine.js:14791`)

- **หลักฐานจากการวัดผลจริง (Max Single-Tick Latency Spikes ข้าม 3 Seeds):**
  - **Seed `10101010`:** Max Spike = **`642.89 ms`** (Tick `1095` = สิ้นปีที่ 3) และ **`524.35 ms`** (Tick `2920` = สิ้นปีที่ 8)
  - **Seed `20260777`:** Max Spike = **`317.65 ms`** (Tick `2920` = สิ้นปีที่ 8)
  - **Seed `88887777`:** Max Spike = **`212.37 ms`** (Tick `3285` = สิ้นปีที่ 9)
  - ตัวการหลักที่ก่อ Spike เกิน 100 ms ต่อ 1 การเรียก:
    - `runAnnualGenerationalAndCareerCycle`: Avg **`124.27 ms/call`**, Max **`395.74 ms`**
    - `runAutonomousFullAgencyCycleV271`: Max **`366.53 ms`**
    - `runRichMultiFormatReportingCycleV220`: Max **`333.20 ms`**
    - `ensureDeepMilitaryGraphV150`: Max **`332.77 ms`**
    - `runInternalPoliticsAndFactionsCycle`: Max **`321.11 ms`**
    - `runSmartWarAI`: Max **`303.13 ms`**
    - `runAutonomousStateAI`: Max **`274.57 ms`**
    - `runLivingAlliancesAndResistanceCycleV210`: Avg **`31.55 ms/call`**, Max **`177.39 ms`**

- **Root Cause:**
  รอบงานประจำปี (`world.dayOfYear === 365` / `t % 365 === 0`) ซ้อนทับกับรอบงานที่หารลงตัว (`t % 5`, `t % 15`, `t % 30` เช่น Tick `1095` และ `2920`) ทำให้ฟังก์ชันที่ต้องวน NPC 2,550 คน + 60 รัฐ + สร้างข่าว V2.20 ทำงานพร้อมกันใน Tick เดียว ก่ออาการกระตุก 15–40 เฟรมบนเบราว์เซอร์ (60 FPS)

- **แนวทางแก้ไข:**
  กระจายงานประจำปี (`runAnnualGenerationalAndCareerCycle`) ให้ทำแบบ Staggered Batch (เช่น ประมวลผล 5 รัฐต่อ tick ในช่วง 12 วันแรกของปี) และกระจาย offset ของรอบรายเดือนไม่ให้ชนกับวันสิ้นปี (`dayOfYear === 365`)

---

### `R2W4-06-10` — การสะสมพรรคการเมืองกำพร้า (8–35 พรรค) เกิดขึ้นในทุก Seed แม้ไม่ Crash และดัน `partyV260` โต +131%

- **ระดับความรุนแรง:** P2
- **ตำแหน่งในโค้ด:**
  - `world.partyV260.parties` (`src/engine.js:35487`, `32746-32758`, `37093`, `37101`)
  - ฟังก์ชันผนวกรัฐ/ยุบรัฐกบฏที่ไม่ทำความสะอาด `partyV260.parties`

- **หลักฐานจากการวัดผลจริง (ขยายผลต่อจาก `W4-06-01`):**
  - แม้ทั้ง 3 Seeds ใหม่จะรันครบ 10 ปีโดยไม่เกิด Crash ทันที แต่จากการสแกนเชิงลึกพบว่า **ทุก Seed ล้วนมีพรรคการเมืองกำพร้า (`status !== 'DISSOLVED'` แต่รัฐต้นสังกัดหายไปหรือถูกเนรเทศ) สะสมอยู่จำนวนมาก**:
    - Seed `10101010`: `0` (Y0) -> `17` (Y3) -> **`35` พรรคกำพร้า (Y10)** (`parties = 444`, `elections = 120`)
    - Seed `20260777`: `0` (Y0) -> `18` (Y5) -> **`24` พรรคกำพร้า (Y10)** (`parties = 416`, `elections = 120`)
    - Seed `88887777`: `0` (Y0) -> `8` (Y3) -> **`8` พรรคกำพร้า (Y10)** (`parties = 425`, `elections = 120`)
  - ส่งผลให้ `world.partyV260` โตจาก **`706.8 KB -> 1,632.9 KB` (+131.0%)** และทุกพรรคกำพร้ายังคงถูกวนประมวลผลใน `runPartyMonthlyCycleV260` (`11.69 ms/call`) และเป็นระเบิดเวลารอจุดชนวน P0 Crash (`W4-06-01`) ทันทีที่สมาชิกพรรคลดต่ำกว่า 3 คน

- **แนวทางแก้ไข:**
  เพิ่มขั้นตอน sweep พรรคกำพร้าใน `validateAndHealWorld` (`L10170`) และในจุดยุบ/ผนวกรัฐ ให้ตั้ง `party.status = 'DISSOLVED'` และย้ายเข้า archive ที่มีการจำกัดขนาดทันที

---

## 3. ตารางสรุปลำดับความสำคัญข้อค้นพบใหม่ (Pass-2 Summary)

| รหัส | ระดับ | ประเด็นที่ตรวจพบใหม่ (Pass-2) | ตัวเลขหลักฐานสำคัญ (3 Seeds × 10 ปี) |
| :--- | :---: | :--- | :--- |
| `R2W4-06-01` | **P1** | Telemetry Blindness ใน `world.metrics.tickTimesMs` & 16-Layer Profile | ซ่อนเวลาจริง **70.2%–80.7%** (`True 21.08 ms/t` vs `Reported 3–8 ms/t`) |
| `R2W4-06-02` | **P1** | War-Time CPU Meltdown & `world.theaterCommands` Leak | `runSmartWarAI` **+1,042%**, `ensureCoalitionTheaterCommandsV210` **+1,585%**, `theaterCommands` รั่ว **455.8 KB** |
| `R2W4-06-03` | **P1** | Day-0 Save 15.7 MB -> Y10 43.7 MB & Double-Serialization Freeze | `actionLedgerV270` **+9,911% (1.75 MB)**, `legislationV230` ซ้ำซ้อน **2.47 MB**, Serialize ค้าง **912–3,394 ms** |
| `R2W4-06-04` | **P1** | Corporate Monoculture Collapse (95–97%) จากบั๊ก `techBranches.cyber` | **95.0%–96.8%** ของบริษัททั้งหมดยุบเหลือแค่ `fintech`/`cyber`/`retail` (`L37906` อ่านคีย์ที่ไม่มีจริง) |
| `R2W4-06-05` | **P1** | Trade War Cap Saturation (`120/120`) & Hostility Explosion | ค้าง **`118–120/120`** ตั้งแต่ Y3–Y10, `Hostile` พุ่ง **88x–140x** (`2 -> 177–281` คู่) |
| `R2W4-06-06` | **P2** | Tech Ceiling Saturation (`99.00` ที่ Y3) & 100x R&D Divergence | 5–6 มหาอำนาจตัน `99.00` ทุกสาย, `std` ถ่าง **+69%** (`5.23 -> 8.84`), รัฐเล็กขยับแค่ `+1.1` |
| `R2W4-06-07` | **P2** | NPC "Hollow Middle" Demographic Collapse & Tier-1 Crash | วัย `30–44` หาย **-79.4% ถึง -82.4%**, วัย `60–74` พุ่ง **+211%..+228%**, `Tier 1` ทรุด **-55%..-65%** |
| `R2W4-06-08` | **P2** | 86.6 MB RAM Amplification (`_summaryCache` + `_stateBuckets`) | แคชซ้ำซ้อนกิน **60.1%** ของ Raw World (`49.49 + 37.11 MB`), `1.04 MB/รัฐ` |
| `R2W4-06-09` | **P2** | Synchronized Annual/Periodic Lag Spikes | Frame freeze สูงสุด **212–642.89 ms** (Annual cycle avg `124.27 ms`, max `395.74 ms`) |
| `R2W4-06-10` | **P2** | Latent Orphan Party Accumulation ในทุก Seed ที่ไม่ Crash | สะสม **8–35 พรรคกำพร้า/Seed** ณ Y10, ดัน `partyV260` โต **+131% (1.63 MB)** |
