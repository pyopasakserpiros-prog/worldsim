# รายงานการตรวจสอบ Auditor W3-10: ภาษาไทย คำศัพท์ รูปแบบตัวเลข และความสม่ำเสมอของ UX (World 2026 v2.7.1)

- **ผู้ตรวจ (Auditor):** W3-10 (Thai Localization, Terminology, Formatting, Numbers & UX Consistency)
- **วันที่ตรวจสอบ:** 2026-12-10
- **เป้าหมายการตรวจสอบ (Read-Only):** `/working_dir/c_e0709140ac013b10/world2026_dev/` (`index.html`, `src/ui.js`, `src/engine.js`)
- **เวอร์ชันปัจจุบัน:** World 2026 v2.7.1 (Pure Observer & Edit-Only Sandbox + Full Autonomy Wiring)
- **กรอบการประเมินหลัก (Core Design Lens):** UI ภาษาไทย 100% เป็นสิ่งที่ต้องการและ **ไม่ใช่** อคติ (Bias) แต่ต้องกำจัดอคติแบบตัวเอก/ประเทศไทยเป็นศูนย์กลาง, กำจัด Raw English Enum/Internal Code ที่รั่วไหลเข้า UI, แก้ไขข้อความ/ป้ายแผนที่/เวอร์ชัน/คำสั่งผู้เล่นที่ค้างจากเวอร์ชันเก่า และปรับปรุงความอ่านง่ายของตาราง การ์ด และแถบนำทางบนมือถือและเดสก์ท็อป
- **วิธีการตรวจสอบ:** วิเคราะห์ซอร์สโค้ดแบบ Static ด้วย Python (`index.html` 54,604 บรรทัด, `src/ui.js` 12,445 บรรทัด, `src/engine.js` 41,564 บรรทัด) ร่วมกับการจำลองรันไทม์จริงด้วย Node.js (`Engine.createInitialWorld()` + `Engine.stepDay()` 90–120 วัน) เพื่อยืนยันค่า Enum, ป้ายแผนที่ และข้อความพงศาวดารที่เกิดขึ้นจริง

---

## สรุปภาพรวมผลการตรวจสอบ (Executive Summary)

| ระดับความรุนแรง (Severity) | จำนวนรายการ | หมวดหมู่หลักที่พบ |
|---|---:|---|
| **P0 (Critical)** | 0 | — (ไม่พบข้อความภาษาพัง/Mojibake/UTF-8 เสียหาย หรือหน้าจอแตกจนใช้งานไม่ได้) |
| **P1 (High)** | 5 | `undefined` โผล่จริงในพงศาวดาร 62 ครั้ง/90 วัน, ป้ายแผนที่ผิดเมือง/ผิดประเทศ, ข้อความชี้ไปปุ่มคำสั่งที่ถูกลบใน v2.7.1, Raw English Enum รั่วกว่า 20 ฟิลด์, แถบนำทางมือถือ `grid-cols-9` แน่นและขาด 3 แท็บ v2.7.0 |
| **P2 (Medium)** | 7 | เลขเวอร์ชันล้าสมัยกระจายทั่ว UI (`v1.5.0`–`v2.7.0`), `cityNameTh()` คืนภาษาอังกฤษ 170/474 เมือง + `governmentType` อังกฤษ 35/60 รัฐ, Markdown `**...**` ไม่ถูกแปลงในพงศาวดาร, ปุ่ม/หัวตารางภาษาอังกฤษล้วน, ตัวกรองแผนที่ `ASEAN_TH` ชูธงไทย, ผนังปุ่มกรองพงศาวดาร 46 ปุ่ม + `break-all` 9px, ตารางขาด `overflow-x-auto` และสไตล์แท็บไม่เท่ากัน |
| **P3 (Low)** | 2 | คำศัพท์ไทย/อังกฤษเรียกชื่อหน้าต่างและตัวชี้วัดไม่สม่ำเสมอ, ค่าความกว้าง CSS ไม่ปัดเศษและป้ายเมือง `CITY_JP_YOK` ไม่ตรงกันระหว่างแผนที่กับพงศาวดาร |
| **รวมทั้งหมด** | **14** | **ยืนยันแล้ว 100% จากซอร์สโค้ดและรันไทม์จริง** |

---

## รายละเอียดข้อค้นพบทั้งหมด (Detailed Findings)

### W3-10-01 — ข้อความ `undefined` ปรากฏจริงในพงศาวดารเศรษฐกิจและสภาท้องถิ่นทุกครั้งที่เกิดเหตุการณ์
- **Severity:** `P1`
- **Category:** Broken Template Literals / Data-Binding Defect
- **Exact File:Line:**
  - `src/engine.js:15476`
  - `src/engine.js:15491`, `src/engine.js:15495`
- **Evidence & Root Cause:**
  1. ที่ `src/engine.js:15476` ฟังก์ชันเสริมรายละเอียดพงศาวดาร (`enrichChronicleEventV220`) อ้างฟิลด์ `${cb.goldReservesTons}` เพื่อแสดงปริมาณทองคำสำรอง:
     ```js
     (ทองคำสำรอง ${cb.goldReservesTons} ตัน...)
     ```
     แต่โครงสร้างข้อมูลจริงของ `st.centralBank` (ยืนยันจากรันไทม์ `Object.keys(sampleState.centralBank)` และ `src/engine.js:13416`) ใช้ชื่อฟิลด์ว่า **`cb.goldTonnes`** ไม่ใช่ `cb.goldReservesTons` ส่งผลให้ข้อความพงศาวดารทุกเหตุการณ์ในหมวด `CENTRAL_BANK`, `FINANCIAL_WARFARE`, `ECONOMIC`, `SOVEREIGN_DEBT`, `ECONOMIC_BULLETIN`, `COMPANY` พิมพ์คำว่า **`ทองคำสำรอง undefined ตัน`** ออกหน้าจอจริง
  2. ที่ `src/engine.js:15491` และ `15495` อ้างฟิลด์ `${par.rulingCoalitionSeats}` ในสภาท้องถิ่น:
     ```js
     สภาท้องถิ่นมีสัดส่วนที่นั่งฝ่ายบริหาร ${par ? par.rulingCoalitionSeats : 30} ที่นั่ง ต่อฝ่ายค้าน ${par ? par.oppositionSeats : 20} ที่นั่ง
     ```
     แต่โครงสร้างข้อมูลจริงของ `city.regionalPolitics.regionalParliament` ใช้ชื่อฟิลด์ว่า **`par.rulingSeats`** (ยืนยันจากรันไทม์ `Object.keys(regionalParliament)`) ส่งผลให้ทุกเหตุการณ์ในหมวด `REGIONAL_ELECTION`, `METROPOLIS_PULSE`, `CITY`, `DEVELOPMENT` พิมพ์ **`ที่นั่งฝ่ายบริหาร undefined ที่นั่ง`** และป้าย Badge **`🗳️ สภาเมือง undefined:18`**
  3. **การยืนยันรันไทม์ (90 วัน):** พบ `undefined` หลุดเข้า `world.chronicle` จริงจำนวน **62 รายการจาก 344 รายการ (18.0%)** ภายในเวลาจำลองเพียง 3 เดือน
- **Domino Impact:** ผู้เล่น/ผู้สังเกตการณ์เห็นคำว่า `undefined` เต็มหน้าฟีดพงศาวดารและหน้าต่างรายงานเชิงลึกตั้งแต่เดือนแรก ทำลายความน่าเชื่อถือของระบบรายงานเศรษฐกิจและการเมืองท้องถิ่นทันที
- **Recommended Fix:**
  - แก้ `src/engine.js:15476` เป็น `${cb.goldTonnes ?? cb.goldReservesTons ?? 0}`
  - แก้ `src/engine.js:15491` และ `15495` เป็น `${par ? (par.rulingSeats ?? par.rulingCoalitionSeats ?? 30) : 30}`
  - เพิ่มการตรวจสอบ `assert(!text.includes('undefined') && !text.includes('NaN'))` ในชุดทดสอบอัตโนมัติสำหรับทุก Chronicle และ Deep Report

---

### W3-10-02 — ป้ายชื่อภาษาไทยบนแผนที่ผิดเมืองและผิดประเทศหลังการแยก/ย้ายดินแดนใน v1.7.0–v2.1.0
- **Severity:** `P1`
- **Category:** Map Localization / Geographic Accuracy
- **Exact File:Line:**
  - `src/ui.js:429` (`MAP_TH_CITY.CITY_EU_BR`)
  - `src/ui.js:443` (`MAP_TH_CAMP.AFB_EU_RAMSTEIN`, `CAMP_EU_EAST`)
  - `src/ui.js:444` (`MAP_TH_CAMP.AFB_IN_AMBALA`)
  - `src/ui.js:445` (`MAP_TH_CAMP.CAMP_SG_MAIN`)
  - `src/engine.js` (นิยามรัฐ `SG` ที่ยังคงชื่อเดิมหลังแยก `MY` ออกมา)
- **Evidence & Root Cause:**
  จากการรัน `Engine.createInitialWorld()` แล้วเทียบ `MAP_TH_CITY` / `MAP_TH_CAMP` (รวมการผสาน `MAP_TH_CITY_V170/V210` และ `MAP_TH_CAMP_V170/V210`) กับข้อมูลจริงของเมืองและฐานทัพ พบป้ายผิดตำแหน่งชัดเจน:
  1. **`CITY_EU_BR`** (`src/ui.js:429`): อยู่ในรัฐ `NL` (`เนเธอร์แลนด์และเบเนลักซ์`), ชื่อเต็ม `"Brussels EU & NATO HQ (บรัสเซลส์)"`, `Engine.cityNameTh(c)` = `"บรัสเซลส์"` แต่ `MAP_TH_CITY.CITY_EU_BR` ฮาร์ดโค้ดไว้เป็น **`'ปารีส'`** ทำให้บรัสเซลส์ถูกแปะป้ายว่า "ปารีส" บนแผนที่ (ซ้ำกับปารีสของฝรั่งเศส `FR`)
  2. **`CAMP_SG_MAIN`** (`src/ui.js:445`): อยู่ในรัฐ `SG`, ชื่อ `"SGM Strategic Combined Base"` แต่ `MAP_TH_CAMP.CAMP_SG_MAIN` ฮาร์ดโค้ดไว้เป็น **`'ฐานทัพมาเลเซีย'`** ทั้งที่มีรัฐมาเลเซีย (`MY`) แยกเป็นเอกเทศอยู่แล้ว นอกจากนี้ตัวรัฐ `SG` เองยังใช้ชื่อ `"สหพันธรัฐสิงคโปร์-มาเลเซีย (Malacca Federation)"` (`shortName: "SGM"`) ค้างจากยุคก่อนแยก `MY`
  3. **`AFB_EU_RAMSTEIN`** (`src/ui.js:443`): ถูกย้ายไปอยู่รัฐ `NL` ชื่อ `"SHAPE Brussels / Eindhoven Joint Allied Airbase"` แต่ป้ายแผนที่ยังเขียน **`'แรมสไตน์'`** (ซึ่งอยู่ในเยอรมนี `DE`)
  4. **`AFB_IN_AMBALA`** (`src/ui.js:444`): ชื่อ `"Ambala / Southern Air Command"` แต่ป้ายแผนที่เขียน **`'ฐานบินอินเดียใต้'`** ทั้งที่เมืองอัมบาลา (Ambala) ตั้งอยู่ทางตอนเหนือของอินเดีย (รัฐหรยาณา)
  5. **`CAMP_EU_EAST`** (`src/ui.js:443`): ถูกย้ายไปอยู่รัฐ `CZ` ชื่อ `"Central European Visegrád Armored Base (Prague)"` แต่ป้ายแผนที่ยังใช้ชื่อเดิม **`'ฐานแนวรบตะวันออก'`**
- **Domino Impact:** ผู้สังเกตการณ์ที่ดูแผนที่ยุโรปหรือเอเชียตะวันออกเฉียงใต้จะเห็นเมืองปารีสโผล่สองแห่ง (ในฝรั่งเศสและเบลเยียม/เนเธอร์แลนด์) และเห็นฐานทัพของสิงคโปร์ถูกเรียกว่า "ฐานทัพมาเลเซีย" ก่อให้เกิดความสับสนเชิงภูมิรัฐศาสตร์และขัดกับข้อมูลในแฟ้มรัฐ/เมือง
- **Recommended Fix:**
  - แก้ `src/ui.js:429`: `CITY_EU_BR: 'บรัสเซลส์'`
  - แก้ `src/ui.js:445`: `CAMP_SG_MAIN: 'ฐานทัพสิงคโปร์'` (และพิจารณาปรับชื่อรัฐ `SG` ให้ไม่ทับซ้อนกับ `MY` เป็น `"สาธารณรัฐสิงคโปร์ (Singapore)"` / `SGP`)
  - แก้ `src/ui.js:443`: `AFB_EU_RAMSTEIN: 'ฐานบินไอนด์โฮเฟน'`, `CAMP_EU_EAST: 'ฐานยานเกราะปราก'`
  - แก้ `src/ui.js:444`: `AFB_IN_AMBALA: 'ฐานบินอัมบาลา'`

---

### W3-10-03 — ข้อความ UI และ Empty State ยังอ้างอิง "ปุ่มคำสั่ง/ปุ่มจำลอง" ที่ถูกลบออกแล้วในโหมด Pure Observer v2.7.1
- **Severity:** `P1`
- **Category:** Outdated Observer Copy / Ghost Button Instructions
- **Exact File:Line:**
  - `src/ui.js:4836` (Logistics Feed Empty State)
  - `src/ui.js:5304` (Observer/Watchlist Active Wars Empty State)
  - `src/ui.js:8025` (Wars Window Empty State)
  - `src/ui.js:8180` (Wars Window Header Subtitle)
  - `src/ui.js:8667` (Summit Talks Empty State)
  - `src/ui.js:8880`, `src/ui.js:8890` (Trade War Panel Header & Empty State)
  - `src/ui.js:9961` (Disasters Empty State)
  - `src/ui.js:10158` (Scandals Empty State)
  - `src/ui.js:11342` (Founders/Startups Feed Empty State)
- **Evidence & Root Cause:**
  ใน v2.7.1 ปุ่มกดสั่งการและปุ่ม Trigger เหตุการณ์ด้วยมือของผู้เล่นถูกถอดออกเพื่อให้เป็น Pure Observer & Edit-Only Sandbox แต่ข้อความอธิบายและ Empty State อย่างน้อย **10 จุด** ใน `src/ui.js` ไม่ได้ถูกอัปเดตตาม (ตรวจสอบแล้วว่าปุ่มที่ถูกอ้างถึงไม่มีอยู่จริงในหน้าต่างนั้นแล้ว):
  - `L4836`: `"หรือกดปุ่มทดสอบอัดทรัพยากรไว้เมืองเดียวด้านบน"` (ไม่มีปุ่มนั้นในหน้า Logistics แล้ว)
  - `L5304`: `"สามารถกดปุ่มจำลองสงครามหลายแนวรบด้านขวา..."` (ไม่มีปุ่มด้านขวา)
  - `L8025`: `"คุณสามารถกดปุ่มจำลองจุดปะทะยุทธศาสตร์ (Flashpoints) ด้านบน..."` (ไม่มีปุ่ม Flashpoints)
  - `L8180`: `"และสั่งการผู้บัญชาการกองกำลังผสม..."` (ไม่มีระบบสั่งการผู้เล่นในโหมด Pure Observer)
  - `L8667`: `'กดปุ่ม "🕊️ จัดซัมมิตทันที" ด้านบน'` (ไม่มีปุ่มจัดซัมมิตทันทีแล้ว)
  - `L8880` & `L8890`: หัวข้อ `"⚔️ แผงควบคุมผู้สังเกตการณ์: ประกาศมาตรการสงครามการค้าและคว่ำบาตร (5 ระดับ)"` และ `'กดปุ่ม "⚔️ ประกาศมาตรการ" ด้านบนเพื่อเริ่มทดสอบบันไดคว่ำบาตร 5 ระดับ'` (ไม่มีปุ่มประกาศมาตรการแล้ว)
  - `L9961`: `'สามารถกดปุ่ม "🌪️ สร้างภัยพิบัติ" ด้านบนเพื่อจำลองสถานการณ์ได้ทันที'` (ไม่มีปุ่มสร้างภัยพิบัติแล้ว)
  - `L10158`: `'สามารถกดปุ่ม "📰 จุดชนวนเรื่องอื้อฉาว" ด้านบนเพื่อเปิดโปงคดีได้ทันที'` (ไม่มีปุ่มจุดชนวนเรื่องอื้อฉาวแล้ว)
  - `L11342`: `"ยังไม่มีบริษัทเกิดใหม่ในรอบนี้ กดปุ่มด้านบนหรือเดินเวลาเพื่อให้ผู้ประกอบการ..."` (ไม่มีปุ่มด้านบนแล้ว)
- **Domino Impact:** ผู้ใช้ใหม่หรือผู้สังเกตการณ์จะสับสนและเลื่อนหาปุ่มที่ไม่มีอยู่จริง ทำให้เข้าใจผิดว่า UI บั๊กหรือปุ่มหายไป
- **Recommended Fix:**
  - ปรับข้อความทั้ง 10 จุดให้สื่อสารตามปรัชญา Pure Observer v2.7.1 เช่น `"ขณะนี้ยังไม่มี... ปล่อยให้เวลาเดินหน้าเพื่อให้ระบบ AI ตัดสินใจเปิดฉากเองโดยอัตโนมัติ (หรือปรับแก้เงื่อนไขโลกได้ที่ศูนย์แก้ไข Edit Hub)"`
  - เปลี่ยนหัวข้อ `L8880` จาก `"แผงควบคุมผู้สังเกตการณ์: ประกาศมาตรการ..."` เป็น `"สถานะระบบสงครามการค้าและคว่ำบาตรอัตโนมัติ (5 ระดับ)"`

---

### W3-10-04 — รหัส Enum และค่า Internal ภาษาอังกฤษรั่วไหลเข้า UI ภาษาไทยและพงศาวดารเป็นวงกว้าง (กว่า 20 ฟิลด์)
- **Severity:** `P1`
- **Category:** Raw English Enum Leakage
- **Exact File:Line:**
  - **ระบอบการปกครองและนโยบายรัฐ:** `src/engine.js:15440,15442` (`stA.regimeCategory` → `Constitutional_Monarchy`, `Military_Junta`, `One_Party`, `Authoritarian`, `Democracy`); `src/ui.js:2511,5833,5934,8267,9303` (`st.policy` → `Balanced Development`, `Naval Expansion`, `Industrialization`, `Militarist`)
  - **การทูตและพันธมิตร:** `src/ui.js:2468`, `src/engine.js:15454,15457` (`rel.status` → `Peace`, `Hostile`, `Alliance`); `src/ui.js:4572` (`al.type` → `Mutual Defense Treaty`, `Anti-Hegemonic Resistance Coalition`)
  - **ซัมมิต การค้า ผู้ลี้ภัย และกฎหมาย (v2.3.0):** `src/ui.js:8800` (`tr.status`), `src/ui.js:8822` (`ar.type`, `ar.outcome`), `src/ui.js:8907` (`m.status` → `ACTIVE`), `src/ui.js:8994` (`h.policy` → `OPEN`/`RESTRICTED`/`CLOSED`), `src/ui.js:9028` (`fl.status` → `STRANDED`/`RETURNING`), `src/ui.js:9234` (`b.stage`), `src/engine.js:18942,18944` (`QUOTA ➔ OPEN`, `**OPEN**`)
  - **ภัยพิบัติ เรื่องอื้อฉาว และปฏิบัติการลับ (v2.4.0):** `src/ui.js:10006` (`ep.phase`), `src/ui.js:10305,10309,10318` (`p.stage`, `p.outcome`, `p.kind`)
  - **ตระกูลและขบวนการใต้ดิน (v2.5.0):** `src/ui.js:10521,10697` (`house.type` / `h.type` → `ROYAL`, `MILITARY`, `POLITICAL`, `BUSINESS`), `src/ui.js:10644` (`activeCrisis.stage`), `src/ui.js:10881` (`m.ideology`), `src/ui.js:10934,10943` (`a.kind` / `lastAtk.kind` → `INFRASTRUCTURE_SABOTAGE`)
  - **พรรคการเมืองและเส้นทางชีวิต (v2.6.0–v2.7.0):** `src/ui.js:11618,11872` (`p.status` → `RULING`, `OPPOSITION`, `COALITION_PARTNER`, `UNDERGROUND`), `src/ui.js:11621` (`p.archetype` → `ROYALIST_TRADITIONAL`, `MILITARY_BACKED`, `BUSINESS_TECHNOCRAT` ฯลฯ), `src/ui.js:11150` (`n.politicsLadderV270.stage`), `src/ui.js:11575` (`a.category` → `CARRIER_OPS`, `BUSINESS_LIFE`, `LIFEPATH`), `src/ui.js:11095` (`row.category`), `src/ui.js:11994` (`e.kind`), `src/ui.js:12336` (`r.type`)
  - **ค่ายทหาร บริษัท สถาบันวิจัย และหมวดพงศาวดาร:** `src/ui.js:3818` (`camp.type` → `permanent_camp`, `airbase`, `naval_base`), `src/ui.js:4758,7384,7391` (`co.specialty` → `F35C`, `J35_Gyrfalcon`, `co.sector` → `defense_land_logistics`), `src/ui.js:7505` (`ri.type` → `Government Lab`, `Military Lab`), `src/ui.js:3345` (`f.ideology` → `Pragmatic Governance`), `src/ui.js:2311,4962,9726,12130` (`item.category` / `ev.category` / `rep.category` → `SHADOW_INTEL_DOSSIER`, `ECONOMIC_BULLETIN`, `EXECUTIVE_POLICY`)
- **Evidence & Root Cause:**
  ระบบมีตารางแปลภาษาไทยเฉพาะบางจุด (เช่น `LIFE_PATH_LABELS_TH_V270` ใน `src/engine.js:39258` หรือ `statusChipMap` ใน `src/ui.js:8761`) แต่ไม่มี **Centralized Thai Enum Dictionary (`TH_ENUM_LABELS`)** ทำให้ทุกแพตช์ตั้งแต่ v1.7.0 ถึง v2.7.0 แทรกค่า raw string จากอ็อบเจกต์ลงใน Template HTML และข้อความพงศาวดารโดยตรง
- **Domino Impact:** หน้าจอที่เป็นภาษาไทยถูกคั่นด้วยรหัสตัวพิมพ์ใหญ่และขีดล่าง (`Constitutional_Monarchy`, `INFRASTRUCTURE_SABOTAGE`, `COALITION_PARTNER`, `permanent_camp`, `defense_land_logistics`) ทั่วทั้งเกม ทำให้ดูเหมือนหน้า Debug ของนักพัฒนามากกว่าเกมจำลองภาษาไทยที่สมบูรณ์
- **Recommended Fix:**
  - สร้างฟังก์ชันกลาง `thEnum(domain, value)` ใน `src/engine.js` (หรือ `src/ui.js`) ที่มี Dictionary แปลครบทุกหมวด (Regime, Policy, RelationStatus, BorderPolicy, RefugeeStatus, BillStage, PartyStatus, PartyArchetype, HouseType, AttackKind, CampType, CompanySector, ChronicleCategory, ActionCategory ฯลฯ) และเรียกใช้ทุกจุดที่แสดงผลให้ผู้ใช้เห็น

---

### W3-10-05 — แถบนำทางมือถือ `grid-cols-9` แออัดเกินขนาดจอ 360px และเมนู "อื่น ๆ" ขาด 3 หน้าต่างหลักของ v2.7.0
- **Severity:** `P1`
- **Category:** UX Readability & Mobile Navigation Parity
- **Exact File:Line:**
  - `index.html:551-581` (`#compactBottomNav` ใช้ `grid-cols-9`)
  - `index.html:533-548` (`#bottomNavMoreDrawer`)
- **Evidence & Root Cause:**
  1. แถบนำทางด้านล่างสำหรับมือถือ (`index.html:552`) แบ่งเป็น **`grid-cols-9`** (9 ปุ่มในแถวเดียว) บนหน้าจอมือถือมาตรฐานกว้าง 360px–390px แต่ละปุ่มจะเหลือความกว้างเพียง ~38–40px เท่านั้น แต่ข้อความปุ่มมี `whitespace-nowrap` เช่น `โลก/แผนที่`, `พงศาวดาร`, `Edit Hub` ทำให้ตัวอักษรล้นทับกันหรือดันหน้าจอให้เกิด Horizontal Overflow
  2. เมนู Drawer "⋯ หมวดหมู่เพิ่มเติม" (`index.html:533-548`) มีรายการปุ่ม 13 ปุ่มโดย **ไม่มี `max-h-[70vh] overflow-y-auto`** (บนมือถือแนวนอนหรือจอเล็ก รายการด้านบนจะหลุดขอบจอด้านบนจนกดไม่ได้) และที่สำคัญที่สุดคือ **ไม่มีปุ่มเข้าถึง 3 แท็บใหม่ของ v2.7.0** ได้แก่ `needs` (📉 ความต้องการโลก), `founders` (🏭 ผู้ประกอบการ), และ `nextgen` (🌱 คนรุ่นใหม่) ส่งผลให้ผู้ใช้มือถือไม่สามารถเปิด 3 ระบบหลักของ v2.7.0 ได้เลย
- **Domino Impact:** ผู้ใช้มือถือ/Android (ซึ่งโค้ดระบุเองในคอมเมนต์ `Mobile & Android Priority`) เจอแถบเมนูด้านล่างบีบทับกัน และเข้าถึงหน้าต่างใหม่ทั้ง 3 แห่งของ v2.7.0 ไม่ได้
- **Recommended Fix:**
  - ลดแถบ Bottom Nav เหลือ 5–6 ปุ่มหลัก (`grid-cols-5` หรือ `grid-cols-6`) เช่น แผนที่, รัฐ/เมือง, บุคคล, สงคราม/กองทัพ, พงศาวดาร, อื่น ๆ และย้ายที่เหลือเข้า Drawer
  - เพิ่ม `max-h-[75vh] overflow-y-auto` ให้ `#bottomNavMoreDrawer` และเพิ่มปุ่ม `data-bottom-nav="needs"`, `data-bottom-nav="founders"`, `data-bottom-nav="nextgen"` ให้ครบทุกแท็บเดียวกับ Desktop Nav

---

### W3-10-06 — เลขเวอร์ชันที่แสดงผลใน UI ล้าสมัยและไม่ตรงกันเลย (ค้างตั้งแต่ `v1.5.0` ถึง `v2.7.0` ไม่มีจุดใดแสดง `v2.7.1`)
- **Severity:** `P2`
- **Category:** Outdated Version Text
- **Exact File:Line:**
  - `index.html:6` (`<title>World 2026 v2.3.0 — Unified NPC Minds, ...`)
  - `index.html:54` (`WORLD 2026 <span ...>v2.3.0</span>`)
  - `index.html:501`, `index.html:515` (`v1.17.16 vs v1.5.0`)
  - `src/ui.js:2040` (`(v1.7.0 Deep Systems)`)
  - `src/ui.js:3524` (`📰 OBSERVER & INTELLIGENCE REPORTS HUB (World 2026 v2.0.0)`)
  - `src/ui.js:10362` (`v2.4.0`), `src/ui.js:10991` (`v2.5.0`), `src/ui.js:12147` (`v2.6.0`), `src/ui.js:11186` (`v2.7.0`)
- **Evidence & Root Cause:**
  แต่ละหน้าต่างและ Header ฮาร์ดโค้ดเลขเวอร์ชันที่ฟีเจอร์นั้นถูกสร้างขึ้นแทนที่จะดึงจากค่าคงที่ `WORLD_VERSION = 'v2.7.1'` จุดเดียว โดยเฉพาะ Header หลักบนสุด (`index.html:54`) และ `<title>` (`index.html:6`) ยังแสดง **`v2.3.0`** และเป็นภาษาอังกฤษล้วนใน `<title>`
- **Domino Impact:** ผู้ใช้เปิดเกม v2.7.1 ขึ้นมาแต่เห็นป้าย `v2.3.0` ที่มุมซ้ายบน, `v2.0.0` ในหน้า Observer, `v2.4.0`/`v2.5.0`/`v2.6.0`/`v2.7.0` ในหน้าอื่น ๆ ทำให้เข้าใจผิดว่าเปิดไฟล์ผิดเวอร์ชัน
- **Recommended Fix:**
  - กำหนดค่าคงที่กลาง `APP_VERSION = 'v2.7.1'` แสดงใน `<title>` (เป็นภาษาไทย เช่น `World 2026 v2.7.1 — โลกจำลองภูมิรัฐศาสตร์และผู้สังเกตการณ์อัตโนมัติ`) และ Header หลัก (`index.html:54`)
  - ถอดเลขเวอร์ชันรายแพตช์ (`v1.7.0`, `v2.0.0`, `v2.4.0`, `v2.5.0`, `v2.6.0`, `v2.7.0`) ออกจากหัวข้อ UI ฝั่งผู้ใช้

---

### W3-10-07 — `Engine.cityNameTh()` คืนค่าภาษาอังกฤษล้วนถึง 170 จาก 474 เมือง (35.9%) และ `governmentType` เป็นอังกฤษล้วน 35 จาก 60 รัฐ (58.3%)
- **Severity:** `P2`
- **Category:** Incomplete Thai Localization (Data Layer)
- **Exact File:Line:**
  - `src/engine.js:809-833`, `src/engine.js:3096-3202` (นิยามเมืองตั้งต้นที่ไม่มีชื่อไทยในวงเล็บ)
  - `src/engine.js` (ฟังก์ชัน `cityNameTh(c)` และนิยามรัฐ `VN`, `ID`, `MM`, `SG`, `KR`, `AU`, `GB`, `TR`, `EG`, `BR` และรัฐใหม่ใน v2.1.0 ทั้ง 25 รัฐ)
- **Evidence & Root Cause:**
  1. จากการรันตรวจทุกเมืองทั้ง 474 เมืองด้วย Node.js พบว่า **`Engine.cityNameTh(c)` คืนค่าที่ไม่มีอักษรไทยเลยถึง 170 เมือง** เช่น `Washington D.C.`, `New York`, `Los Angeles`, `Chicago`, `Mumbai`, `Surabaya`, `Busan`, `Sydney`, `Istanbul`, `Brasília` ทั้งที่ใน `src/ui.js:428-440` (`MAP_TH_CITY`) มีชื่อไทยของเมืองเหล่านี้อยู่แล้ว! สาเหตุเพราะ `cityNameTh()` ตัดข้อความจาก `c.name` เท่านั้น ไม่ได้ดึงจาก `MAP_TH_CITY` ทำให้บนแผนที่แสดง `"นิวยอร์ก"` แต่ในพงศาวดาร/ข่าว/แฟ้มบุคคลแสดง `"New York"`
  2. จากการรันตรวจทั้ง 60 รัฐ พบว่า **35 รัฐ** มี `st.governmentType` เป็นภาษาอังกฤษล้วน (เช่น `Socialist Republic`, `Presidential Republic`, `Military Council`, `Constitutional Monarchy & Benelux Union`, `Single-Party Military State`, `Mekong States Council`, `Maghreb Sovereign Directorate`) ขณะที่อีก **25 รัฐ** เป็นรูปแบบไทย+อังกฤษ (`ประชาธิปไตยระบบรัฐสภา (Parliamentary Democracy)`)
- **Domino Impact:** ประโยคพงศาวดารและหน้าต่างข้อมูลรัฐมีภาษาไทยสลับอังกฤษกระจัดกระจายไม่เป็นมาตรฐานเดียวกัน และชื่อเมืองเดียวกันสะกดไม่เหมือนกันระหว่างแผนที่กับข้อความข่าว
- **Recommended Fix:**
  - ย้าย `MAP_TH_CITY` ไปไว้เป็น Single Source of Truth ใน `src/engine.js` และให้ `Engine.cityNameTh(c)` เช็ค `MAP_TH_CITY[c.id]` ก่อนเสมอ พร้อมเติมชื่อไทยให้ครบทั้ง 170 เมืองที่เหลือ
  - แปล `governmentType` ของทั้ง 35 รัฐให้เป็นภาษาไทยมาตรฐานเดียวกันครบทั้ง 60 รัฐ

---

### W3-10-08 — ข้อความพงศาวดารมีไวยากรณ์ Markdown `**...**` ที่ไม่ถูกแปลงเป็น HTML และคำไทยติดกับชื่อเมืองภาษาอังกฤษโดยไม่มีเว้นวรรค
- **Severity:** `P2`
- **Category:** Formatting / Broken Markup in Chronicle
- **Exact File:Line:**
  - `src/engine.js:15818`, `src/engine.js:17582-17587`, `src/engine.js:17780-17785`, `src/engine.js:18942`, `src/engine.js:18944` (รวม 28 ตำแหน่งที่มี `**...**`)
  - `src/engine.js:19465` (`มุ่งหน้าสู่เมือง${hostCityName}`)
  - `src/ui.js:2315`, `src/ui.js:9734` (`linkifySimulationText(...)` ไม่แปลง `**...**`)
- **Evidence & Root Cause:**
  1. ฟังก์ชัน `linkifySimulationText()` ใน `src/ui.js` ไม่ได้แปลง Markdown `**bold**` เป็น `<strong>bold</strong>` ส่งผลให้ข้อความพงศาวดารที่เขียน `**...**` ไว้ใน `src/engine.js` แสดงเครื่องหมายดอกจันดิบ ๆ บนหน้าจอจริง เช่น `สู่ **Oligarchy**`, `แบบ **OPEN**`, `มีชนวนมาจาก **เสนาธิการทหารและกลุ่มอุตสาหกรรมอาวุธ...**` (ยืนยันพบจริง **12 รายการ** ในการจำลอง 90 วัน)
  2. ที่ `src/engine.js:19465` (`มุ่งหน้าสู่เมือง${hostCityName}`) รวมถึง `L17582,17584,17586,17780,17781,17784` (`เมือง${venueName}`) ไม่มีเว้นวรรคระหว่างคำว่า `เมือง` กับชื่อเมือง เมื่อชื่อเมืองคืนค่าภาษาอังกฤษจะกลายเป็น **`มุ่งหน้าสู่เมืองBrasília`**
- **Domino Impact:** ดอกจัน `**` ดิบและคำติดกันทำให้ข้อความพงศาวดารดูไม่เรียบร้อยและอ่านสะดุด
- **Recommended Fix:**
  - ใน `linkifySimulationText()` เพิ่ม `.replace(/\*\*([^*]+)\*\*/g, '<strong class="text-white font-semibold">$1</strong>')` (หรือเปลี่ยน `**...**` ใน `src/engine.js` ให้เป็นข้อความปกติ/แท็กที่รองรับ)
  - เว้นวรรคเป็น `เมือง ${hostCityName}` / `เมือง ${venueName}` (และเมื่อแก้ `W3-10-07` ให้คืนชื่อไทยแล้ว ข้อความจะกลมกลืนยิ่งขึ้น)

---

### W3-10-09 — องค์ประกอบ UI หลายจุดยังเป็นภาษาอังกฤษล้วน (แถบเวลา, เมนูระบบ, ปุ่มกรองพงศาวดาร 12 ปุ่ม, หัวตาราง และหน้า Observer)
- **Severity:** `P2`
- **Category:** Unlocalized English UI Elements
- **Exact File:Line:**
  - `index.html:59,64,69-70` (`(Day 0)`, `▶️ Play`, `+30D`, `+1Y`)
  - `index.html:84,89-90,94-97` (`⚙️ เมนู/Save`, `💾 Save`, `📂 Load`, `NPCs`, `CSG`, `Convoy`, `Wars`)
  - `index.html:440-451` (ปุ่มกรองพงศาวดาร 12 ปุ่มแรกเป็นอังกฤษล้วน: `Highlights`, `World`, `State`, `Battle`, `City`, `Military`, `Political`, `Economic`, `Company`, `Person`, `Disaster`, `Diplomacy` ขณะที่อีก 32 ปุ่มถัดมาเป็นภาษาไทย)
  - `index.html:517-520` (หัวตาราง Benchmark: `Decisions`, `Military / Logistics Calls`, `Political / Admin Calls`, `Convoys / Carrier Sorties`)
  - `src/ui.js:3524` (`📰 OBSERVER & INTELLIGENCE REPORTS HUB (World 2026 v2.0.0)`)
  - `src/ui.js:4101` (`Origin: ${m.origin || 'Global'} • Cost: $${m.costM}M`)
  - `src/ui.js:10968-10969` (`<th>Terror Threat</th>`, `<th>Security Posture</th>`)
- **Evidence & Root Cause:**
  องค์ประกอบรุ่นแรก ๆ (Header, Chronicle หมวดพื้นฐาน, Benchmark, Observer Hub, Equipment Card) และตารางใหม่บางส่วนใน v2.5.0 (`Terror Threat` / `Security Posture`) ถูกเขียนเป็นภาษาอังกฤษล้วน ขัดกับแนวทาง 100% Thai UI
- **Domino Impact:** ผู้ใช้เจอภาษาไทยสลับอังกฤษล้วนแบบไม่มีระบบ โดยเฉพาะในแถบปุ่มกรองพงศาวดารที่ครึ่งบนเป็นภาษาอังกฤษล้วน ครึ่งล่างเป็นภาษาไทย
- **Recommended Fix:**
  - แปลทุกจุดเป็นภาษาไทยที่กระชับ เช่น `(วันที่ 0)`, `▶️ เล่น`, `+30 วัน`, `+1 ปี`, `💾 บันทึก`, `📂 โหลด`, `ไฮไลต์`, `โลก`, `รัฐ`, `สมรภูมิ`, `เมือง`, `การทหาร`, `การเมือง`, `เศรษฐกิจ`, `บริษัท`, `บุคคล`, `ภัยพิบัติ`, `การทูต`, `ระดับภัยก่อการร้าย`, `ท่าทีความมั่นคง`, `แหล่งผลิต: ... • ราคา: $...M`

---

### W3-10-10 — ตัวเลือกภูมิภาคบนแผนที่ยังชูประเทศไทยเป็นพิเศษ (`ASEAN_TH` / `🇹🇭 เอเชียตะวันออกเฉียงใต้ & ไทย`)
- **Severity:** `P2`
- **Category:** Anti-Protagonist / Thailand-Bias Remnant in UI
- **Exact File:Line:**
  - `index.html:165` (`<option value="ASEAN_TH">🇹🇭 เอเชียตะวันออกเฉียงใต้ & ไทย</option>`)
  - `src/ui.js:37,418` (`ASEAN_TH: [92, -9, 122, 24]`)
- **Evidence & Root Cause:**
  ในดรอปดาวน์เลือกภูมิภาคแผนที่ (`#selMapRegionFilter`) ตัวเลือกอาเซียนยังใช้ธงชาติไทย `🇹🇭` และเขียนเจาะจงว่า **`เอเชียตะวันออกเฉียงใต้ & ไทย`** พร้อมรหัสภายใน `ASEAN_TH` ซึ่งตกค้างจากยุคที่ประเทศไทยเป็นตัวเอกของเกม
- **Domino Impact:** ขัดกับหลักความสมมาตรของโลก (Anti-Protagonist Symmetry) ใน v2.7.1 ที่ไม่ควรยกประเทศใดประเทศหนึ่งเหนือภูมิภาค
- **Recommended Fix:**
  - เปลี่ยนป้ายใน `index.html:165` เป็น `<option value="SE_ASIA">🌏 เอเชียตะวันออกเฉียงใต้ (ASEAN)</option>` (ยังคงรองรับ alias `ASEAN_TH` ใน `MAP_REGIONS` เพื่อความเข้ากันได้กับโค้ด/Save เก่า)

---

### W3-10-11 — ปัญหาความอ่านง่ายในพงศาวดาร: ผนังปุ่มกรอง 46 ปุ่ม และป้ายหมวดหมู่ `text-[9px] break-all` ถูกตัดคำกลางคำ
- **Severity:** `P2`
- **Category:** UX Readability / Dense Filter & Badge Layout
- **Exact File:Line:**
  - `index.html:438-484` (ปุ่ม `data-chron-cat` จำนวน 46 ปุ่มเรียงแผ่เต็มหน้าจอ)
  - `src/ui.js:2309-2311` (`w-[78px]` + `text-[9px] ... break-all`)
  - `src/ui.js:4962-4963` (`text-[9px] sm:text-[10px] ... break-all`)
- **Evidence & Root Cause:**
  1. หน้าต่างพงศาวดาร (`index.html:438-484`) วางปุ่มกรองหมวดหมู่ไว้ถึง **46 ปุ่ม** ในกล่อง `flex-wrap` เดียวโดยไม่มีการจัดกลุ่มหรือพับเก็บ (Collapsible) บนหน้าจอมือถือ ปุ่มเหล่านี้จะกินความสูงเกือบเต็มหน้าจอ ทำให้ต้องเลื่อนลงไกลมากจึงจะเห็นรายการพงศาวดารจริง
  2. ฟีดพงศาวดารด่วน (`src/ui.js:2309-2311`) และศูนย์ติดตาม (`src/ui.js:4962`) บีบป้ายหมวดหมู่ภาษาอังกฤษยาว ๆ (เช่น `SHADOW_INTEL_DOSSIER`, `ECONOMIC_BULLETIN`, `EXECUTIVE_POLICY`) ลงในคอลัมน์กว้าง `78px` ด้วยขนาดตัวอักษร `9px` และ **`break-all`** ทำให้คำถูกหั่นขาดกลางคำเป็น 2–3 บรรทัด (เช่น `SHADOW_I / NTEL_DOS / SIER`) อ่านแทบไม่ออก
- **Domino Impact:** ประสบการณ์อ่านข่าว/พงศาวดาร (ซึ่งเป็นหัวใจหลักของเกมสาย Pure Observer) อึดอัดและรกสายตาโดยเฉพาะบนมือถือ
- **Recommended Fix:**
  - จัดกลุ่มตัวกรองพงศาวดารเป็น 6–8 หมวดหลัก (หรือ `<select>` / แถบหมวดหลัก + ปุ่ม "ตัวกรองละเอียด ▾" แบบพับได้)
  - แปลป้ายหมวดหมู่เป็นชื่อไทยสั้น ๆ (ตาม `W3-10-04`), เพิ่มขนาดตัวอักษรขั้นต่ำเป็น `text-[10px]` และเอา `break-all` ออก โดยเปลี่ยนเป็นวางป้ายหมวดหมู่ไว้ในแถวเดียวกับวันที่ด้านบนหัวข่าวแทนการบีบไว้ในคอลัมน์ `78px` ด้านซ้าย

---

### W3-10-12 — ตารางข้อมูลบางจุดขาด `overflow-x-auto` และปุ่มแท็บ v2.7.0 บน Desktop มีสไตล์ไม่สม่ำเสมอกับแท็บอื่น
- **Severity:** `P2`
- **Category:** UX Layout Consistency / Responsive Tables
- **Exact File:Line:**
  - `src/ui.js:11857` และ `src/ui.js:12050` (`<table>` ไม่มี `overflow-x-auto` ครอบ)
  - `src/ui.js:8464` (ตารางการเงิน 9 คอลัมน์ที่แน่นมากบนจอแคบ)
  - `index.html:121-123` (`nav_needs`, `nav_founders`, `nav_nextgen`)
- **Evidence & Root Cause:**
  1. ตารางในหน้าต่างพรรคการเมือง/ใยอำนาจ (`src/ui.js:11857` และ `12050`) ไม่ได้ห่อด้วย `<div class="overflow-x-auto">` ทำให้เมื่อเปิดบนจอแคบหรือการ์ดคอลัมน์ย่อย ตารางอาจล้นขอบการ์ด
  2. ในแถบนำทาง Desktop (`index.html:106-131`) ปุ่ม 21 ปุ่มใช้คลาส `px-2.5 py-1 rounded text-[11px] font-medium bg-slate-800/80` แต่ 3 ปุ่มของ v2.7.0 (`L121-123`) ใช้คลาส `dock-btn px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-900/90 border ...` ทำให้สูงกว่า ใหญ่กว่า และมีกรอบโดดออกจากแถวเดียวกันอย่างเห็นได้ชัด
- **Domino Impact:** แถบเมนูด้านบนดูไม่เรียบร้อยเหมือนแปะเพิ่มทีหลัง และตารางในหน้าต่างพรรคการเมืองเสี่ยงล้นขอบเมื่อย่อหน้าจอ
- **Recommended Fix:**
  - ห่อ `<table>` ที่ `src/ui.js:11857` และ `12050` ด้วย `<div class="overflow-x-auto">`
  - ปรับคลาส CSS ของ `nav_needs`, `nav_founders`, `nav_nextgen` ใน `index.html:121-123` ให้ใช้ขนาดและรูปแบบเดียวกับปุ่มอื่นในแถบเดียวกัน (`px-2.5 py-1 rounded text-[11px] font-medium bg-slate-800/80 hover:bg-slate-700 whitespace-nowrap`)

---

### W3-10-13 — คำศัพท์ไทย/อังกฤษสำหรับชื่อหน้าต่างและตัวชี้วัดหลักไม่สม่ำเสมอข้ามหน้าจอ
- **Severity:** `P3`
- **Category:** Thai Terminology Consistency
- **Exact File:Line:**
  - `index.html:108,126-128,130,368,543-547,575`
  - `src/ui.js` (กระจายตามหน้าต่างย่อย)
- **Evidence & Root Cause:**
  พบการใช้ชื่อเรียกสิ่งเดียวกันไม่ตรงกันระหว่างแถบนำทางบน, เมนูล่าง, และหัวข้อภายในหน้าต่าง:
  - **ศูนย์แก้ไข:** แถบนำทางเขียน `✏️ Edit Hub` (`index.html:126,575`) แต่หัวข้อในหน้าเขียน `🛠️ EDIT CENTER — ศูนย์กลางการแก้ไขโลกครบวงจร` (`index.html:368`)
  - **หน้า Entity:** เขียนกึ่งไทยกึ่งอังกฤษว่า `📄 หน้า Entity ปัจจุบัน` (`index.html:108,543`) แทนที่จะใช้ `📄 แฟ้มข้อมูลปัจจุบัน`
  - **ศูนย์ผู้สังเกตการณ์ / ส่งกำลังบำรุง / ทดสอบความเร็ว:** แถบ Desktop เขียนอังกฤษล้วน `Observer`, `Logistics`, `Benchmark` (`index.html:127,128,130`) แต่ในเมนู More Drawer เขียนภาษาไทย `ศูนย์ผู้สังเกตการณ์`, `ส่งกำลังบำรุงอัตโนมัติ`, `ทดสอบความเร็ว` (`index.html:544,545,547`)
  - **ตัวชี้วัดภายใน `src/ui.js`:** ใช้สลับกันระหว่าง `คะแนนนิยม` กับ `ความนิยม`, `ผู้ลี้ภัย` กับ `ผู้อพยพ`, และ `ส่งกำลังบำรุง` (20 จุด) กับ `โลจิสติกส์` (2 จุด) / `Logistics` (19 จุด)
- **Domino Impact:** ลดความกลมกลืนของภาษาและทำให้ผู้ใช้ต้องจำหลายชื่อสำหรับหน้าต่างเดียวกัน
- **Recommended Fix:**
  - กำหนด Glossary กลางของเกมแล้วปรับป้ายให้ตรงกันทุกจุด: `✏️ ศูนย์แก้ไข`, `📄 แฟ้มปัจจุบัน`, `📰 ศูนย์ผู้สังเกตการณ์`, `🚚 ส่งกำลังบำรุง`, `📊 ทดสอบประสิทธิภาพ`, `คะแนนนิยม`, `ผู้ลี้ภัย`

---

### W3-10-14 — นิพจน์ความกว้างแถบ CSS ไม่ปัดเศษ และความไม่สอดคล้องของป้ายเมือง `CITY_JP_YOK` / รหัส `CITY_RU_ek`
- **Severity:** `P3`
- **Category:** Number Formatting & Minor Localization Polish
- **Exact File:Line:**
  - `src/ui.js:11772`, `src/ui.js:11776` (`style="width:${clamp(((p.axes?.economic || 0) + 100) / 2, 0, 100)}%"`)
  - `src/ui.js:430` (`CITY_RU_ek: 'เยคาเตรินบวร์ก'`, `CITY_JP_YOK: 'โอซากา'`)
- **Evidence & Root Cause:**
  1. ที่ `src/ui.js:11772` และ `11776` คำนวณเปอร์เซ็นต์ความกว้างแถบอุดมการณ์พรรคด้วย `(val + 100) / 2` โดยไม่ครอบ `Math.round(...)` หรือ `.toFixed(1)` หากค่า `axes` เป็นทศนิยมจะสร้างสตริง CSS ทศนิยมยาว
  2. เมือง `CITY_JP_YOK` มีชื่อ `"Yokosuka / Osaka Maritime Hub"` แต่บนแผนที่ (`src/ui.js:430`) แสดงเป็น `'โอซากา'` ขณะที่ `Engine.cityNameTh()` คืนค่า `'Yokosuka'` (คนละเมืองและคนละภาษา)
- **Domino Impact:** ผลกระทบเชิงความสวยงามและความสม่ำเสมอระดับเล็กน้อย
- **Recommended Fix:**
  - ครอบ `Math.round(...)` ใน `src/ui.js:11772,11776`
  - ปรับชื่อ `CITY_JP_YOK` ให้สอดคล้องกันทั้งแผนที่และ `cityNameTh()` (เช่น `'โอซากา-โยโกสุกะ'` หรือ `'โอซากา'`)

---

## ลำดับความสำคัญที่แนะนำในการแก้ไข (Recommended Remediation Order)

1. **เร่งด่วนที่สุด (P1 — แก้ไขได้ทันทีและผลกระทบสูง):**
   - แก้ฟิลด์ `cb.goldTonnes` และ `par.rulingSeats` ใน `src/engine.js:15476,15491,15495` เพื่อกำจัด `undefined` ทั้งหมดในพงศาวดาร (`W3-10-01`)
   - แก้ป้ายแผนที่ผิดเมือง/ผิดประเทศ `CITY_EU_BR`, `CAMP_SG_MAIN`, `AFB_EU_RAMSTEIN`, `AFB_IN_AMBALA`, `CAMP_EU_EAST` (`W3-10-02`)
   - ลบ/ปรับข้อความชี้ไปปุ่มคำสั่งที่ถูกลบทั้ง 10 จุดในโหมด Pure Observer v2.7.1 (`W3-10-03`)
   - แก้แถบนำทางมือถือ (`grid-cols-9` → `grid-cols-5/6`) และเพิ่ม 3 แท็บ v2.7.0 + `overflow-y-auto` ใน `#bottomNavMoreDrawer` (`W3-10-05`)
2. **สำคัญมาก (P1/P2 — ยกระดับความเป็น 100% Thai UI):**
   - สร้าง `thEnum(domain, value)` กลางเพื่อแปล Raw English Enum ทั้งหมดกว่า 20 ฟิลด์ (`W3-10-04`)
   - รวม `MAP_TH_CITY` เข้า `Engine.cityNameTh()` ให้ครบ 474 เมือง และแปล `governmentType` อีก 35 รัฐ (`W3-10-07`)
   - รองรับ `**bold**` ใน `linkifySimulationText()` และแก้เว้นวรรค `เมือง ${...}` (`W3-10-08`)
3. **ปรับปรุงความเรียบร้อยและ UX (P2/P3):**
   - อัปเดตเลขเวอร์ชันเป็น `v2.7.1` จุดเดียว, แปลปุ่ม/หัวตารางอังกฤษที่เหลือ, เปลี่ยน `ASEAN_TH` เป็น `SE_ASIA`, จัดกลุ่มตัวกรองพงศาวดาร 46 ปุ่ม และถอด `break-all` 9px (`W3-10-06`, `W3-10-09`, `W3-10-10`, `W3-10-11`, `W3-10-12`, `W3-10-13`, `W3-10-14`)
