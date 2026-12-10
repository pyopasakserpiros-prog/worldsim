# รายงานการตรวจสอบเชิงลึก (Audit Report) — W2-08: Disasters, Refugees, Migration & Global Crises

- **รหัสผู้ตรวจสอบ:** Auditor W2-08
- **โปรเจกต์ / เวอร์ชัน:** World 2026 v2.7.1 (`/working_dir/c_e0709140ac013b10/world2026_dev/`)
- **วันที่ตรวจสอบ:** 2026-12-10
- **ขอบเขตที่ตรวจสอบ (`src/engine.js`):**
  1. Conditional Dynamic Events & Global Crises (`9849–9895`, `9413–9421`, `10164–10166`)
  2. V2.3.0 Refugee Flows, Returns, Camp Conditions, Anti-Refugee Riots, International Aid Conferences, State Collapse Outflows & Skilled Migration (`18795–19475`, `20735–20760`)
  3. V2.4.0 Living Disasters, Epidemics, International Aid, Relief/Recovery Lifecycle & Cross-System Wrappers (`20840–22220`, `24380–24566`)
- **เลนส์หลักในการตรวจ:** 100% Organic & Natural Emergence และ 100% Strict Neutrality (ไม่มี `'TH'` / `playerStateId` bias หรือข้อยกเว้นเฉพาะประเทศ)

---

## สรุปภาพรวม (Executive Summary)

| ระดับความรุนแรง | จำนวนที่พบ | รหัสประเด็น |
|---|---:|---|
| **P0 (Critical)** | **3** | `W2-08-01`, `W2-08-02`, `W2-08-03` |
| **P1 (High)** | **5** | `W2-08-04`, `W2-08-05`, `W2-08-06`, `W2-08-07`, `W2-08-08` |
| **P2 (Medium)** | **6** | `W2-08-09`, `W2-08-10`, `W2-08-11`, `W2-08-12`, `W2-08-13`, `W2-08-14` |
| **P3 (Low)** | **3** | `W2-08-15`, `W2-08-16`, `W2-08-17` |
| **รวมทั้งหมด** | **17** | `W2-08-01` – `W2-08-17` |

---

## รายละเอียดข้อค้นพบทั้งหมด (Verified Findings)

### W2-08-01
- **Severity:** `P0`
- **Category:** Dead Code / Impossible Tick Modulo / Unwired Global Crisis
- **Location:** `src/engine.js:9855-9867`, `src/engine.js:10164-10166`, `src/engine.js:9413-9421`
- **Evidence & Root Cause:**
  1. ใน `stepDay` (บรรทัด 10164–10165) ระบบเรียก `runDynamicEventsCycleV170(world, rng)` เฉพาะเมื่อ `t % 45 === 25` (คือ `t = 45k + 25`)
  2. แต่ภายใน `runDynamicEventsCycleV170` บรรทัด 9856 ตรวจเงื่อนไข Global Crisis ด้วย `if (world.tick % 180 === 0 && rng.chance(0.18))`
  3. ในทางคณิตศาสตร์ `(45k + 25) % 180` มีค่าได้เพียง `{25, 70, 115, 160}` เท่านั้น **ไม่มีทางเท่ากับ `0` ได้เลย** (ทดสอบวน 100,000 ticks ได้ `0` hits) ส่งผลให้บล็อก Global Crisis Check (บรรทัด 9855–9867) เป็น Dead Code 100%
  4. นอกจากนี้จากการสแกนทั้งไฟล์ `src/engine.js` พบว่า `world.globalMarket` (`oilPriceIndex`, `chipSupplyIndex`, `foodPriceIndex`, `activeGlobalCrisis`) ถูกสร้างที่บรรทัด 9414 และถูกแก้ค่าเฉพาะในบล็อกที่ไม่มีวันทำงานนี้เท่านั้น **ไม่เคยถูกอ่านไปคำนวณผลกระทบทางเศรษฐกิจ เงินเฟ้อ หรือรายได้พลังงานของรัฐใดๆ เลย**
- **Domino Impact:**
  ระบบวิกฤตพลังงานและห่วงโซ่อุปทานโลกเมื่อเกิดสงครามภูมิภาค (`activeWarsCount >= 2`) ไม่เคยเกิดขึ้นจริงตลอดทั้งเกม ทำให้สงครามหลายแนวรบพร้อมกันไม่ก่อให้เกิดแรงกระเพื่อมด้านราคาน้ำมันหรือเงินเฟ้อระดับโลกตามที่ออกแบบไว้
- **Recommended Fix:**
  1. เปลี่ยนเงื่อนไขใน `runDynamicEventsCycleV170` ให้สอดคล้องกับรอบ `t % 45 === 25` เช่น `if ((world.tick - 25) % 180 === 0 && rng.chance(0.18))` หรือย้าย Global Crisis Check ไปรันที่ `stepDay` ในรอบ `t % 180 === 0` โดยตรง
  2. เชื่อม `world.globalMarket.oilPriceIndex` เข้ากับรอบเศรษฐกิจรายเดือนจริง (เช่น รัฐผู้ส่งออกพลังงานได้รายได้คลัง/GDP เพิ่มเล็กน้อย ส่วนรัฐผู้นำเข้าเผชิญแรงกดดัน `inflationPct` และ `stability`) และให้ดัชนีค่อยๆ กลับสู่ฐาน `100` อย่างเป็นธรรมชาติเมื่อสงครามลดลง

---

### W2-08-02
- **Severity:** `P0`
- **Category:** Economy Balance / Infinite GDP Compounding
- **Location:** `src/engine.js:19365-19385` (`runMigrationPolicyReviewV230`)
- **Evidence & Root Cause:**
  ในรอบทบทวนนโยบายผู้ลี้ภัยรายเดือน (`t % 30 === 26`) บรรทัด 19367 และ 19384 ทำงานดังนี้:
  ```js
  const gdpGainB = hostedM * (m.integrationPct / 100) * 0.8;
  ...
  st.gdpB = rnd1(st.gdpB + gdpGainB);
  ```
  ค่า `gdpGainB` คำนวณจาก **ยอดผู้ลี้ภัยสะสมทั้งหมด (`hostedM`)** แล้วนำไป **บวกทบต้นถาวรเข้า `st.gdpB` ทุกๆ เดือน** โดยไม่มีการหักออกเมื่อผู้ลี้ภัยเดินทางกลับ และไม่ได้คิดจากส่วนเพิ่มของแรงงาน (delta) แต่คิดจาก stock เดิมซ้ำทุก 30 วัน
- **Domino Impact:**
  ประเทศเจ้าบ้านที่รับผู้ลี้ภัยคงค้างไว้ (เช่น `hostedM = 2.0M`, `integrationPct = 85%`) จะได้รับโบนัส GDP ถาวร `+$1.36B/เดือน` (`+$16.3B/ปี`) ฟรีๆ ตลอดไปจากกลุ่มคนเดิมซ้ำซาก กลายเป็นเครื่องปั๊ม GDP ไม่สิ้นสุด (Infinite GDP Printer) ทำลายสมดุลเศรษฐกิจโลกในเกมระยะยาว
- **Recommended Fix:**
  เปลี่ยนจากการบวก `gdpGainB` ถาวรเข้า `st.gdpB` ทุกเดือน เป็นการคิดผลผลิตส่วนเพิ่มแบบชั่วคราว (เช่น modifier รายเดือนต่อรายได้ภาษี/การเติบโต GDP ที่มีเพดานชัดเจน เช่น ไม่เกิน `+0.15%` ของ GDP ต่อปี) หรือบันทึก `_refugeeGdpBonusB` เพื่อให้ปรับขึ้น/ลงตาม `hostedM * integrationPct` จริง (เมื่อผู้ลี้ภัยกลับบ้าน โบนัสก็หายไปด้วย)

---

### W2-08-03
- **Severity:** `P0`
- **Category:** Population Conservation Bug (Refugee Creation & Resurrection)
- **Location:** `src/engine.js:19344-19353` (`COLLAPSE`), `src/engine.js:19148-19160` (`onDisasterV230`), `src/engine.js:21530-21537` (`spawnDisasterV240`), `src/engine.js:19249-19252` (`runMigrationCycleV230`)
- **Evidence & Root Cause:**
  พบการละเมิดกฎการอนุรักษ์ประชากร (Population Conservation) 3 จุดเชื่อมต่อกัน:
  1. **State Collapse (`stability < 20`):** บรรทัด 19347–19352 สร้างคลื่นผู้ลี้ภัย `collapseFlowM = totalPop * 0.001` ทุกเดือนแล้วส่งเข้า `createOrUpdateRefugeeFlowsV230` โดย **ไม่เคยหัก `city.popM`** ของประเทศต้นทางเลย (เสกผู้ลี้ภัยขึ้นมาจากอากาศ)
  2. **Disaster Refugees:** `spawnDisasterV240` (บรรทัด 21531–21536) เรียก `onDisasterV230` พร้อมส่ง `preserveCityPop: true` ทำให้ไม่หัก `popM` ของเมืองต้นทางสำหรับผู้ลี้ภัยข้ามพรมแดน (`crossM = 45%` ของ `totalHomelessM`) ยิ่งไปกว่านั้น `onDisasterV230` บรรทัด 19148 ฮาร์ดโค้ด `const targetCity = cities[0]` (เมืองแรก/เมืองหลวงของรัฐ) แทนที่จะรับ `primaryCity` ที่เกิดภัยพิบัติจริง
  3. **Return Resurrection:** เมื่อคลื่นผู้ลี้ภัยจาก `DISASTER` หรือ `COLLAPSE` เข้าสู่สถานะ `RETURNING` บรรทัด 19249–19252 จะบวก `fromSettled + fromStranded` คืนให้ `origCity.popM` (สูงสุดถึง `_popStartV230`) ทั้งที่ `origCity` ไม่เคยถูกหักประชากรตอนอพยพ ส่งผลให้การเดินทางกลับไป "ชุบชีวิต" ประชากรที่เสียชีวิตจริงจากภัยพิบัติ (`cDead`) หรือสงครามกลับมาได้
- **Domino Impact:**
  ประชากรโลกไม่คงที่ เกิดการเสกประชากรซ้ำซ้อนระหว่างประเทศต้นทางกับประเทศเจ้าบ้าน ข่าวผู้ลี้ภัยภัยพิบัติอ้างอิงเมืองหลวงผิดเมืองแทนเมืองที่ประสบภัยจริง และยอดผู้เสียชีวิตจากภัยพิบัติถูกหักล้างหายไปเองเมื่อผู้ลี้ภัยเดินทางกลับ
- **Recommended Fix:**
  1. หัก `city.popM` จริง (แบบมี floor ป้องกันติดลบ เช่น `Math.max(floorPop, ...)`) สำหรับทั้ง `COLLAPSE` และส่วน `crossM` ของ `DISASTER` (ส่ง `originCityId: primaryCity.id` เข้า `onDisasterV230` และบันทึก `deductedM` จริงไว้ใน flow)
  2. เก็บ `fl.returnablePopM` (เท่ากับจำนวนที่หักออกจาก `origCity.popM` จริงเท่านั้น) และเมื่อ `RETURNING` ให้คืนเข้า `origCity.popM` ไม่เกิน `fl.returnablePopM` และไม่เกิน `origCity._popStartV230 - (origCity._deadTotal || 0)` เพื่อไม่ให้ชุบชีวิตคนตาย

---

### W2-08-04
- **Severity:** `P1`
- **Category:** Refugee Return Logic & Edge-Case Failures
- **Location:** `src/engine.js:19220-19268` (`runMigrationCycleV230`), `src/engine.js:19005-19011` (`accelerateReturnsV230`)
- **Evidence & Root Cause:**
  1. **กลับสู่เมืองที่ถูกยึดครอง / เปลี่ยนเจ้าของ / รัฐที่ลี้ภัยไปแล้ว:** บรรทัด 19226–19227 ตรวจเพียง `origAtPeace = origSt && getWarsOf(world, origSt.id).length === 0` และ `citySafe = !origCity || !origCity.isFrontline` โดย **ไม่ตรวจ `!origSt.isExiled`**, **ไม่ตรวจ `!origCity.isOccupied`**, และ **ไม่ตรวจ `origCity.stateId === fl.originId`** ส่งผลให้:
     - หากรัฐต้นทางล่มสลาย (`isExiled === true`) จะมีสงคราม active = 0 (`origAtPeace === true`) ระบบจึงส่งผู้ลี้ภัย "กลับบ้าน" ไปเติม `popM` ให้เมืองเดิมที่ตอนนี้ตกเป็นของชาติผู้ยึดครองแล้ว พร้อมสร้างข่าวเฉลิมฉลองการกลับคืนสู่มาตุภูมิของรัฐที่ไม่มีอยู่จริง
     - หากเมืองถูกยึดครอง (`isOccupied === true`) แต่ไม่ติดแฟล็ก `isFrontline` ผู้ลี้ภัยก็ยังถูกส่งกลับเข้าพื้นที่ยึดครอง
  2. **ไม่ยกเลิก `RETURNING` เมื่อสงครามปะทุซ้ำ:** เมื่อ flow เปลี่ยนเป็น `RETURNING` แล้ว ไม่มีเงื่อนไขใดเปลี่ยนกลับเป็น `SETTLED`/`STRANDED` หากรัฐต้นทางเข้าสู่สงครามรอบใหม่และเมืองกลับเป็น `isFrontline` ผู้ลี้ภัยยังคงทยอยเดินกลับเข้าสู่สมรภูมิทุก 15 วัน
  3. **`accelerateReturnsV230` กว้างเกินจริง:** บรรทัด 19007 ใช้เงื่อนไข `(fl.originId === aId && fl.hostId === bId) || (fl.originId === bId && fl.hostId === aId) || fl.originId === aId || fl.originId === bId` ทำให้เมื่อ A เซ็นสัญญาสันติภาพกับ B คลื่นผู้ลี้ภัยทั้งหมดของ A ที่ลี้ภัยในประเทศที่สาม (C, D) จะถูกบังคับเป็น `RETURNING` ทันที **แม้ว่า A จะยังทำสงครามอยู่กับประเทศ E ก็ตาม**
  4. **ผู้ลี้ภัย `DISASTER` และ `COLLAPSE` กลับบ้านเร็วเกินจริง:** เพราะตรวจแค่ `origAtPeace && citySafe` ทำให้ผู้ลี้ภัยจากภัยพิบัติหรือรัฐล่มสลายถูกเปลี่ยนเป็น `RETURNING` ทันทีภายใน 15 วัน แม้ภัยพิบัติยังอยู่ในเฟส `RESCUE`/`RELIEF` หรือรัฐยังมี `stability < 20`
- **Domino Impact:**
  เกิดเหตุการณ์ขัดสามัญสำนึกใน Chronicle (ผู้ลี้ภัยกลับเข้าประเทศที่ถูกผนวกไปแล้ว, กลับเข้าเมืองที่ยังมีภัยพิบัติระดับ 5 หรือสงครามกำลังรบกันอยู่) และทำให้ชาติผู้รุกรานได้ประชากรฟรีจากผู้ลี้ภัยของชาติที่แพ้สงคราม
- **Recommended Fix:**
  1. เพิ่มเงื่อนไข `origSt && !origSt.isExiled`, `origCity && origCity.stateId === fl.originId && !origCity.isOccupied && !origCity.isFrontline`
  2. แยกเงื่อนไขการกลับตาม `fl.cause`: `DISASTER` ต้องรอให้ภัยพิบัติของรัฐนั้นเข้าสู่ `RECONSTRUCTION`/`COMPLETE` หรือไม่มี active disaster; `COLLAPSE` ต้องรอให้ `origSt.stability >= 30`
  3. หากเงื่อนไขความปลอดภัยไม่เป็นจริงขณะ `fl.status === 'RETURNING'` ให้หยุดส่งกลับ (`fl.status = fl.settledM > 0 ? 'SETTLED' : 'STRANDED'`)
  4. ใน `accelerateReturnsV230` ตรวจให้แน่ใจว่า `getWarsOf(world, fl.originId).length === 0` และ `!world.states[fl.originId]?.isExiled` ก่อนเปลี่ยนเป็น `RETURNING`

---

### W2-08-05
- **Severity:** `P1`
- **Category:** Disaster Geography & Realism Bug
- **Location:** `src/engine.js:20876-20896` (`DISASTER_TYPES_V240`), `src/engine.js:21133-21139`, `src/engine.js:21161-21180` (`pickCitiesForDisasterV240`), `src/engine.js:21286-21313` (`spawnDisasterV240`), `src/engine.js:21380-21387`
- **Evidence & Root Cause:**
  1. ใน `spawnDisasterV240` (บรรทัด 21289–21303) การคัดเลือกรัฐสำหรับภัยพิบัติประเภท `STORM` (พายุไต้ฝุ่น / เฮอริเคน / ไซโคลน / พายุหมุนเขตร้อน) ใช้น้ำหนักตาม `s.region` เท่านั้น **ไม่มีการกรองรัฐที่ไร้ทางออกทะเล (Landlocked)** ออก
  2. ส่งผลให้ **มองโกเลีย (`MN`)** ซึ่งอยู่ใน `region: 'EastAsia'` ได้น้ำหนัก `STORM = 4` (สูงสุดเทียบเท่าญี่ปุ่นและจีน!) และ **ออสเตรีย-สวิส (`AT`)** ซึ่งอยู่ใน `region: 'Europe'` ได้ fallback weight `0.5` สามารถถูกสุ่มเกิดพายุไต้ฝุ่น/พายุหมุนเขตร้อนพัดขึ้นฝั่งได้ (ทดสอบยืนยันใน Node.js: `AT` เกิด `พายุหมุนเขตร้อนกำลังแรง` ถล่มเวียนนา-กราซ-ซูริก, `MN` เกิด `พายุไต้ฝุ่นกำลังแรง` ถล่มเออร์เดเนต-อูลานบาตอร์)
  3. ใน `pickCitiesForDisasterV240` (บรรทัด 21166–21167) โหมด `picker === 'coastal'` เพียงแค่เรียงเมืองด้วย `(b.port || 0) + (b.terrain === 'coastal' ? 3 : 0)` แล้วเลือก Top 3 โดยไม่เช็กว่ามีเมืองชายฝั่งจริงหรือไม่ และในบรรทัด 21380–21387 ระบบตั้ง `city.portDisruptedV240 = true` ให้ทุกเมืองที่โดน `STORM`/`FLOOD` แม้เมืองนั้นจะมี `port === 0` และ `terrain === 'mountain'` (เช่น ซูริก `CITY_AT_ZRH`, เวียนนา `CITY_EU_VIE`, เออร์เดเนต `CITY_MN_ERD`)
  4. นอกจากนี้ยังพบว่าข้อมูลเมืองเริ่มต้นของรัฐไร้ทางออกทะเลบางแห่งมี `port > 0` (เช่น อูลานบาตอร์ `CITY_MN_ULN` มี `port: 3`, อักเตา `CITY_KZ_SCO` มี `port: 5`, บราติสลาวา `CITY_CZ_BTS` มี `port: 5` ซึ่งเป็นท่าเรือแม่น้ำ/ทะเลปิด) ทำให้แค่เช็ก `port > 0` อย่างเดียวไม่พอสำหรับการคัดกรองพายุหมุนเขตร้อนจากมหาสมุทร
- **Domino Impact:**
  ทำลายความสมจริงเชิงภูมิศาสตร์อย่างรุนแรง เช่น ข่าว "พายุไต้ฝุ่นกำลังแรงพัดขึ้นฝั่งถล่มท่าเรือเมืองอูลานบาตอร์/เออร์เดเนต (มองโกเลีย)" หรือ "พายุหมุนเขตร้อนซัดถล่มท่าเรือเมืองซูริก/เวียนนา (ออสเตรีย-สวิส)"
- **Recommended Fix:**
  1. สำหรับ `STORM` ให้คัดกรองเฉพาะรัฐที่มีเมืองชายฝั่งทะเลจริง (`cities.some((c) => c.terrain === 'coastal')` หรือมีแฟล็ก `hasOceanCoast` โดยไม่รวมรัฐ landlocked เช่น `AT`, `MN`, `CZ`, `KZ`, `ET`) และใน `pickCitiesForDisasterV240` ให้กรอง `coastalCities` ก่อนหากมี
  2. ตั้ง `city.portDisruptedV240 = true` เฉพาะเมื่อ `city.port` มีค่า `> 0` (หรือ `=== true`) เท่านั้น และปรับข้อความข่าว `STORM`/`FLOOD` ไม่ให้กล่าวถึง "พัดขึ้นฝั่ง/ท่าเรือ" เมื่อเกิดในเมืองที่ไม่ใช่ชายฝั่ง

---

### W2-08-06
- **Severity:** `P1`
- **Category:** Strict Neutrality Violation (`'TH'` / `Thailand` Hardcoding)
- **Location:** `src/engine.js:18799` (`ANTI_IMMIGRATION_PARTIES_V230`), `src/engine.js:18892-18897` (`recomputeHostMigrationTotalsV230`), `src/engine.js:20870, 20881, 20892, 20914, 20947, 21135` (`DISASTER_TYPES_V240` & `getRegionalDisasterLabelV240`)
- **Evidence & Root Cause:**
  พบการละเมิดหลัก 100% Strict Neutrality ในขอบเขตที่ตรวจ 3 จุดชัดเจน:
  1. **ชื่อพรรคต้านผู้อพยพฮาร์ดโค้ดคำว่า "ไทย":** บรรทัด 18799 ใน `ANTI_IMMIGRATION_PARTIES_V230` ระบุ `'ขบวนการฟื้นฟูอัตลักษณ์และคุ้มครองแรงงานไทย-ท้องถิ่น'` ซึ่งเป็นอาร์เรย์กลางที่ใช้กับทุกประเทศทั้ง 60 รัฐ ทำให้เมื่อเยอรมนี สหรัฐฯ หรือญี่ปุ่นมี `xenophobia > 65` อาจมีพรรค "คุ้มครองแรงงานไทย-ท้องถิ่น" กวาดที่นั่งในสภาของประเทศนั้นได้
  2. **`recomputeHostMigrationTotalsV230` โยนยอดเกินไปใส่ `'TH'` เสมอ:** บรรทัด 18892–18897 เมื่อ `totalHosted > totalEmigrated` โค้ดบวกส่วนต่างเข้า `originStates[0].migrationV230.emigratedM` ซึ่งใน `world.states` รัฐลำดับที่ 0 คือ `'TH'` เสมอ (ทดสอบยืนยันใน Node.js: สร้าง flow `US -> CA` 5M โดย `emigratedM = 0` พบว่า `TH.migrationV230.emigratedM` พุ่งเป็น `5.005` ทันที)
  3. **ภูมิภาคพิเศษ `'Thailand'` แยกจาก `'SoutheastAsia'`:** บรรทัด 20870, 20881, 20892, 20914, 20947 และ 21135 กำหนดน้ำหนักภัยพิบัติพิเศษเฉพาะคีย์ `'Thailand'` (ที่มีรัฐเดียวคือ `TH`) แยกจาก `'SoutheastAsia'` ทำให้ไทยได้น้ำหนักแผ่นดินไหวต่ำกว่า (`1` เทียบกับ `3`) และน้ำหนักพายุต่างจากเพื่อนบ้านในภูมิภาคเดียวกัน (`3` เทียบกับ `4`)
- **Domino Impact:**
  ขัดต่อเป้าหมายหลัก "ไม่มีตัวเอก ไม่มีประเทศหลัก" ทำให้ข้อมูลสถิติผู้ลี้ภัยของไทยบิดเบี้ยวจากบั๊กของประเทศอื่น เกิดข้อความข่าวพรรคการเมืองไทยในสภาต่างชาติ และให้โปรไฟล์ความเสี่ยงภัยพิบัติแบบพิเศษเฉพาะไทย
- **Recommended Fix:**
  1. เปลี่ยนบรรทัด 18799 เป็น `'ขบวนการฟื้นฟูอัตลักษณ์และคุ้มครองแรงงานท้องถิ่น'` (ลบคำว่า "ไทย-")
  2. ใน `recomputeHostMigrationTotalsV230` ให้คำนวณ `emigratedM` แยกราย `fl.originId` จริงจาก flow ที่เกี่ยวข้อง แทนการโยนส่วนต่างทั้งหมดให้ `originStates[0]`
  3. รวมรัฐไทยเข้าใน `region: 'SoutheastAsia'` (และญี่ปุ่นเข้า `EastAsia` ตามโครงสร้างภูมิภาคกลาง) แล้วลบคีย์ `'Thailand'` ออกจาก `regionWeights` และ `getRegionalDisasterLabelV240`

---

### W2-08-07
- **Severity:** `P1`
- **Category:** Economy / International Aid Accounting Bug
- **Location:** `src/engine.js:21674-21688` (`evaluateDisasterInternationalAidV240`)
- **Evidence & Root Cause:**
  ใน `evaluateDisasterInternationalAidV240` บรรทัด 21675–21688:
  ```js
  const isLoan = (donor.treasuryB || 0) > 500 && rng.chance(0.30);
  donor.treasuryB = rnd1(Math.max(0, (donor.treasuryB || 0) - amountB));
  d.aidReceivedB = +(d.aidReceivedB + amountB).toFixed(2);
  ...
  if (isLoan && victim.sovereignDebt) {
    victim.sovereignDebt.foreignCreditors[donor.id] = ... + amountB;
    victim.sovereignDebt.totalDebtB = rnd1((victim.sovereignDebt.totalDebtB || 0) + amountB);
    ...
  } else {
    victim.treasuryB = rnd1((victim.treasuryB || 0) + amountB * 0.5);
  }
  ```
  - เมื่อ `isLoan === true` ผู้บริจาคถูกหักเงินสด `amountB` และผู้รับถูกเพิ่มหนี้ต่างประเทศเต็ม `amountB` + ถูกปรับลด Credit Rating **แต่ผู้รับได้รับเงินเข้าคลัง `$0`** (เพราะการเติม `victim.treasuryB` อยู่ใน `else` branch!)
  - เมื่อ `isLoan === false` (เงินให้เปล่า) ผู้บริจาคเสียเงิน `100%` ของ `amountB` แต่ผู้รับได้เข้าคลังแค่ `50%` (`amountB * 0.5`) โดยอีก `50%` หายสาบสูญออกจากระบบ (หากตั้งใจให้เป็นสิ่งของบรรเทาทุกข์ ก็ควรสะท้อนเป็นส่วนลดค่าฟื้นฟูหรือความเร็วฟื้นตัวที่ชัดเจน แทนที่จะให้กรณีเงินกู้ไม่ได้เงินเลย)
- **Domino Impact:**
  รัฐผู้ประสบภัยที่รับ "เงินกู้ดอกเบี้ยต่ำฉุกเฉิน" จะได้แต่หนี้สินและเครดิตเรตติ้งที่แย่ลงโดยไม่มีสภาพคล่องเข้าคลังมาจ่าย `sliceB` ในเฟส `RELIEF` ส่งผลให้ต้องไปกู้พันธบัตรในประเทศซ้ำซ้อน (`issue_bonds`) และเข้าสู่วิกฤตหนี้สาธารณะเร็วเกินจริง
- **Recommended Fix:**
  เติม `victim.treasuryB = rnd1((victim.treasuryB || 0) + amountB)` ในกรณี `isLoan === true` (เงินกู้เข้าคลังเต็มจำนวน) และในกรณีเงินให้เปล่าให้เติม `victim.treasuryB` อย่างน้อยตามสัดส่วนเงินสดที่สอดคล้องกับระบบการคลัง (เช่น `amountB * 0.8` หรือ `1.0`)

---

### W2-08-08
- **Severity:** `P1`
- **Category:** Epidemic Lifecycle, Permanent Commerce Penalty & Uncoupled Deaths
- **Location:** `src/engine.js:22021-22097`, `src/engine.js:22137-22143`, `src/engine.js:21968-22013`
- **Evidence & Root Cause:**
  1. **ปิดพรมแดนและลด `city.commerce` ถาวรไม่เคยคืนค่า:** ใน `stepEpidemicsV240` บรรทัด 22087–22096 เมื่อรัฐใดๆ (สูงสุด 10 รัฐทั่วโลก) มีผู้ติดเชื้อเกิน 1% ระบบจะเพิ่มรัฐนั้นเข้า `ep.borderClosedBy` และลด `c.commerce -= 4` ของทุกเมืองที่มี `port > 0 || airport > 0` แต่เมื่อโรคระบาดเข้าสู่ `ep.phase = 'ENDED'` (บรรทัด 22139–22142) ข่าวประกาศว่า "เปิดพรมแดนและท่าเรือทั้งหมดแล้ว" ทว่าโค้ด **ไม่เคยล้าง `ep.borderClosedBy`** และ **ไม่เคยคืนค่า `c.commerce`** ให้รัฐอื่นๆ ที่ติดเชื้อ (และแม้แต่เมืองท่าอื่นของประเทศต้นทางที่ไม่ได้อยู่ใน `d.cityIds` ก็ไม่ถูกคืนค่า)
  2. **ผู้เสียชีวิตจากโรคระบาดไม่หัก `city.popM`:** บรรทัด 22074–22076 คำนวณ `addDead` และบวกเข้า `ep.deadTotal` กับ `d.casualties.dead` เท่านั้น โดย **ไม่เคยหักออกจาก `city.popM`** ของรัฐที่ติดเชื้อเลย (ต่างจากภัยพิบัติอื่นที่หัก `cDead / 1e6`)
  3. **โรคระบาดถูกแช่แข็งไม่ถึง `ENDED` เมื่อครบ 365 วัน:** `stepDisastersLifecycleV240` บรรทัด 21968–22011 จะย้าย `d` จาก `world.disasterV240.active` ไป `archive` ทันทีเมื่อ `elapsed >= 365` แต่ `stepEpidemicsV240` (บรรทัด 22021) วนลูปเฉพาะ `world.disasterV240.active` ดังนั้นหากโรคระบาดยังไม่ทันลดต่ำกว่า `0.001M` ภายใน 365 วัน มันจะค้างอยู่ที่เฟส `DECLINE` ใน `archive` ตลอดกาลโดยไม่มีวันจบ
- **Domino Impact:**
  ทุกครั้งที่เกิดโรคระบาดใหญ่ เมืองท่าและศูนย์กลางการบินของรัฐต่างๆ สูญเสีย `city.commerce` ไปอย่างถาวรสะสมทุกครั้งที่ระบาด และยอดผู้เสียชีวิตโรคระบาดในสถิติไม่สอดคล้องกับประชากรจริงของเมือง
- **Recommended Fix:**
  1. บันทึกส่วนลด `commerce` ที่หักไปต่อเมืองใน `ep._commerceCutByCity[cityId] = 4` และเมื่อ `ep.phase === 'ENDED'` (หรือเมื่อ `d` ถูก archive) ให้คืน `c.commerce` กลับคืนพร้อมเคลียร์ `ep.borderClosedBy = []`
  2. หัก `addDead / 1e6` ออกจากเมืองของรัฐที่ติดเชื้อ (กระจายตามสัดส่วนประชากรโดยมี floor `>= 0.01`)
  3. ใน `stepDisastersLifecycleV240` บรรทัด 21968 หาก `d.typeId === 'EPIDEMIC' && d.epidemic && d.epidemic.phase !== 'ENDED'` ให้บังคับปิดเฟสโรคระบาดเป็น `'ENDED'` และคืนค่าผลกระทบก่อนย้ายเข้า `archive` (หรือรอจน `ENDED` ก่อน archive)

---

### W2-08-09
- **Severity:** `P2`
- **Category:** Disaster Phase State Machine Bug
- **Location:** `src/engine.js:20907`, `src/engine.js:21799-21825` (`stepDisastersLifecycleV240`)
- **Evidence & Root Cause:**
  ใน `DISASTER_TYPES_V240` บรรทัด 20907 ระบุชัดเจนว่า `DROUGHT_FAMINE` มี `phasesApplicable: ['IMPACT', 'RELIEF', 'RECONSTRUCTION', 'COMPLETE']` (จงใจข้ามเฟส `RESCUE`) แต่ใน `stepDisastersLifecycleV240` บรรทัด 21799–21804 โค้ดเขียนไว้ว่า:
  ```js
  if (d.phase === 'IMPACT' && elapsed >= 1) {
    if (d.typeId === 'DROUGHT_FAMINE') {
      d.phase = 'RESCUE';
    } else {
      d.phase = 'RESCUE';
    }
  ```
  ทั้งสองกิ่งกำหนด `d.phase = 'RESCUE'` เหมือนกัน! (ทดสอบยืนยันใน Node.js แล้วว่า `DROUGHT_FAMINE` เข้า `RESCUE` และบันทึก `phasesVisited: ['IMPACT', 'RESCUE']`)
- **Domino Impact:**
  ภัยแล้งและวิกฤตขาดแคลนอาหารถูกส่งเข้าเฟส `RESCUE` และสุ่มข้อความจาก `DISASTER_RESCUE_TEMPLATES_V240` เช่น "ค้นหาผู้รอดชีวิตใต้ซากปรักหักพัง" และ "กู้ภัยท่ามกลางความมืดและอาฟเตอร์ช็อก" ซึ่งไม่ตรงกับธรรมชาติของภัยแล้ง
- **Recommended Fix:**
  แก้กิ่ง `if (d.typeId === 'DROUGHT_FAMINE')` ให้ข้ามไป `d.phase = 'RELIEF'` โดยตรง (และข้ามการส่งข้อความจาก `DISASTER_RESCUE_TEMPLATES_V240`)

---

### W2-08-10
- **Severity:** `P2`
- **Category:** Stale Disaster Snapshot & Destructive Recovery Overwrite
- **Location:** `src/engine.js:21258-21261`, `src/engine.js:21270-21274`, `src/engine.js:21336-21348`, `src/engine.js:21742-21760`
- **Evidence & Root Cause:**
  1. **ไม่ลบ `_preDisasterV240` เมื่อ archive ก่อนครบ 365 วัน:** ใน `spawnDisasterV240` บรรทัด 21258–21261 และ 21270–21274 เมื่อย้ายภัยพิบัติสถานะ `COMPLETE` ออกจาก `active` เพื่อเปิดที่ว่างให้ภัยพิบัติใหม่ โค้ดไม่ได้สั่ง `delete c._preDisasterV240` (ต่างจากบรรทัด 22008 ตอนครบรอบปี) ทำให้หากเมืองเดิมเกิดภัยพิบัติอีกในอนาคต บรรทัด 21336 (`if (!city._preDisasterV240)`) จะไม่บันทึกค่าใหม่และใช้ค่า snapshot เก่าจากหลายปีก่อนแทน
  2. **ไม่คืนค่า `foodStorage` และทับค่าเศรษฐกิจเมืองทั้งหมด:** บรรทัด 21346 บันทึก `foodStorage` ลงใน `city._preDisasterV240` และ `DROUGHT_FAMINE` ลด `city.foodStorage` (บรรทัด 21376) แต่ `restoreCityPreDisasterMetricsV240` (บรรทัด 21742–21760) **ลืมคืนค่า `foodStorage`** ขณะเดียวกันกลับเขียนทับ `city.industry = pre.industry`, `commerce = pre.commerce`, `agriculture = pre.agriculture`, `energy = pre.energy` โดยตรง ซึ่งลบความเปลี่ยนแปลงทั้งหมดที่เกิดขึ้นตามธรรมชาติ (ทั้งการเติบโตของเมืองและความเสียหายจากสงคราม) ตลอด 100–365 วันที่ผ่านมา
- **Domino Impact:**
  เมืองที่ถูกภัยพิบัติซ้ำซากถูกย้อนเวลาค่าสถิติกลับไปหลายปีก่อน, คลังอาหารของเมืองที่เคยเจอภัยแล้งไม่ฟื้นกลับคืน, และความเสียหายจากการโจมตีทางทหารในระหว่างฟื้นฟูภัยพิบัติถูกรีเซ็ตหายไปเฉยๆ
- **Recommended Fix:**
  1. ล้าง `delete c._preDisasterV240` ทุกจุดที่ย้ายภัยพิบัติออกจาก `active` (รวมบรรทัด 21259 และ 21272)
  2. เปลี่ยนจากการเก็บ snapshot แบบเขียนทับ (`city.industry = pre.industry`) เป็นการเก็บ **delta ที่ถูกหักจริง** (`city._disasterDeltaV240 = { industry: hit, ..., foodStorage: hit }`) แล้วค่อยๆ คืนค่าตามสัดส่วน `stepFrac` จนครบโดยไม่ไปทับผลจากการพัฒนาหรือสงคราม

---

### W2-08-11
- **Severity:** `P2`
- **Category:** Exiled State Lifecycle Leak
- **Location:** `src/engine.js:21769-21773`, `src/engine.js:21543-21544`, `src/engine.js:21609-21610`, `src/engine.js:22063-22064`, `src/engine.js:24542-24548`
- **Evidence & Root Cause:**
  `stepDisastersLifecycleV240` (บรรทัด 21770), `evaluateDisasterGovResponseV240` (บรรทัด 21544), `evaluateDisasterInternationalAidV240` (บรรทัด 21610), `stepEpidemicsV240` (บรรทัด 22064) และตัวลด `bondYieldPct` รายเดือน (บรรทัด 24543) ตรวจเฉพาะ `if (!st)` แต่ **ไม่ตรวจ `st.isExiled`**
- **Domino Impact:**
  หากรัฐหนึ่งถูกพิชิตจนกลายเป็นรัฐบาลพลัดถิ่น (`isExiled === true`) ระหว่างที่ยังมีภัยพิบัติใน `active` ระบบจะยังคงออกข่าวประเมินผลงานรัฐบาลของรัฐนั้น, ส่งเงินช่วยเหลือนานาชาติ/เงินกู้เข้าคลังรัฐที่ล่มสลายไปแล้ว, สั่งธนาคารกลางออกพันธบัตรจ่ายค่าเยียวยา (`issue_bonds`), และจัดพิธีรำลึกครบรอบ 1 ปีในเมืองที่ตกเป็นของชาติอื่นไปแล้ว
- **Recommended Fix:**
  เพิ่มการตรวจ `if (!st || st.isExiled)` ใน `stepDisastersLifecycleV240` โดยเมื่อพบว่า `st.isExiled` ให้ล้าง `_preDisasterV240` / `portDisruptedV240` / `railDisruptedV240` (หรือถ่ายโอนความรับผิดชอบการฟื้นฟูให้เจ้าของเมืองปัจจุบัน) และย้ายภัยพิบัติเข้า `archive` ทันที รวมถึงกรอง `!st.isExiled` ใน `stepEpidemicsV240`

---

### W2-08-12
- **Severity:** `P2`
- **Category:** Refugee Cap Eviction Loss & Unbounded `displacedInternalM`
- **Location:** `src/engine.js:19082-19089` (`createOrUpdateRefugeeFlowsV230`), `src/engine.js:19159, 19201, 19214`
- **Evidence & Root Cause:**
  1. เมื่อ `world.refugeeV230.flows.length >= 60` บรรทัด 19083–19086 จะ `pop()` flow ที่เก่าที่สุด ตั้ง `oldest.status = 'ENDED'` และย้ายลง `archive` ทันที ส่งผลให้ประชากรที่ยังค้างอยู่ใน `settledM`/`strandedM` ของ flow นั้นหายไปจาก `recomputeHostMigrationTotalsV230` โดยไม่ได้กลับบ้านและไม่ได้บูรณาการ
  2. `st.migrationV230.displacedInternalM` ถูกบวกสะสมใน `onDisasterV230` (บรรทัด 19159) และ `runMigrationCycleV230` (บรรทัด 19201, 19214) แต่ไม่มีฟังก์ชันใดใน `engine.js` ที่ลดค่านี้ลงเลยแม้ประเทศจะสงบสุขหรือฟื้นฟูภัยพิบัติเสร็จสิ้นแล้ว
- **Domino Impact:**
  ในโลกที่มีสงครามหลายจุด ผู้ลี้ภัยหลายล้านคนอาจหายสาบสูญเมื่อเกินเพดาน 60 flows และค่า `totalDisplacedInternalM` ในรายงานสรุปจะพุ่งขึ้นอย่างเดียวจนสูงกว่าประชากรจริงของประเทศในเกมระยะยาว
- **Recommended Fix:**
  1. ก่อน `pop()` ให้กวาดลบเฉพาะ flow ที่ `status === 'ENDED'` ออกก่อน หากยังเต็ม 60 ให้รวม flow ที่มี `(originId, hostId)` เดียวกัน หรือค่อยๆ บูรณาการ (integrate) flow เก่าสุดเข้าสู่ `host` แทนการลบทิ้งเฉยๆ
  2. เพิ่มการลดตัวของ `st.migrationV230.displacedInternalM` ใน `runMigrationCycleV230` เมื่อรัฐอยู่อย่างสงบ (`getWarsOf(world, st.id).length === 0`) และไม่มีภัยพิบัติรุนแรง (เช่น ลดลง 5–10% ต่อรอบ 15 วัน)

---

### W2-08-13
- **Severity:** `P2`
- **Category:** Cross-System Wrapper Side Effect & Memory Leak
- **Location:** `src/engine.js:21839, 21854`, `src/engine.js:24470-24487`
- **Evidence & Root Cause:**
  เมื่อรัฐที่กำลังทำสงครามเข้าสู่เฟส `RELIEF` ระบบตั้ง `world._oppV240[enemyId] = world.tick + 55` และใน wrapper ของ `runSmartWarAI` (บรรทัด 24473–24484) ทุกครั้งที่ `runSmartWarAI` ทำงาน โค้ดจะบังคับตั้ง `camp.supplies.ammo = Math.max(..., 720)` และ `camp.supplies.fuel = Math.max(..., 720)` ให้ค่ายแรกของ `enemyId` โดย **ไม่ตรวจว่า `enemyId` ยังทำสงครามกับรัฐผู้ประสบภัยอยู่หรือไม่** และไม่เคยลบ key ที่หมดอายุแล้วออกจาก `world._oppV240`
- **Domino Impact:**
  รัฐศัตรูได้รับโบนัสเสกกระสุน/เชื้อเพลิงฟรีขั้นต่ำ 720 หน่วยต่อเนื่องถึง 55 วันแม้จะเซ็นสัญญาสันติภาพไปแล้ว หรือเอาไปใช้รบกับประเทศที่สามที่ไม่เกี่ยวกับภัยพิบัติเลย
- **Recommended Fix:**
  เก็บ `world._oppV240[enemyId] = { untilTick: world.tick + 55, targetId: st.id }` ตรวจว่า `enemyId` ยังทำสงครามกับ `targetId` อยู่ก่อนให้โบนัส และ `delete world._oppV240[sid]` เมื่อหมดอายุหรือสงครามสิ้นสุด

---

### W2-08-14
- **Severity:** `P2`
- **Category:** Dead Code / Overwritten Wrapper & Always-True Filter
- **Location:** `src/engine.js:20735-20760`, `src/engine.js:21516`, `src/engine.js:22188-22216`, `src/engine.js:19440-19473`
- **Evidence & Root Cause:**
  1. `runRandomEvents` ที่ถูก wrap ใน V2.3.0 (บรรทัด 20736–20760) เพื่อตรวจ `world._v240Handled` และเชื่อมเข้า `onDisasterV230` ถูก **เขียนทับทั้งฟังก์ชัน** ใน V2.4.0 (บรรทัด 22188) ทำให้โค้ด V2.3.0 wrapper และแฟล็ก `world._v240Handled = true` (บรรทัด 21516) ไม่เคยถูกใช้งานจริงอีกเลย
  2. ใน Skilled Migration บรรทัด 19454 เขียนว่า `poorerPool.filter((o) => o.id !== host.id && (o.region === host.region || true))` ซึ่ง `(o.region === host.region || true)` เป็น `true` เสมอ (dead regional preference) อีกทั้ง comment บรรทัด 19440 ระบุโอกาส `10%` แต่โค้ดใช้ `0.18` (18%) และจำนวนผู้ย้ายถิ่นทักษะสูง (`talentCount` 12,000–45,000 คน) ไม่ถูกหักหรือเพิ่มใน `city.popM`
- **Domino Impact:**
  โค้ดซ้ำซ้อนสร้างความสับสนในการบำรุงรักษา และระบบสมองไหลไม่ให้ลำดับความสำคัญแก่ภูมิภาคเดียวกันตามเจตนาเดิมรวมถึงไม่สะท้อนการย้ายประชากรจริง
- **Recommended Fix:**
  ลบ dead wrapper บรรทัด 20735–20760 และแฟล็ก `world._v240Handled` ออกให้สะอาด และปรับ Skilled Migration ให้ถ่วงน้ำหนักภูมิภาคเดียวกัน (เช่น น้ำหนัก 2x) แทน `|| true` พร้อมโอนย้าย `talentCount / 1000` (ล้านคน) ระหว่างเมืองหลักของ `origin` และ `host` อย่างสมดุล

---

### W2-08-15
- **Severity:** `P3`
- **Category:** Dynamic Events Selection Bias & Exiled War Count
- **Location:** `src/engine.js:9857`, `src/engine.js:9884-9892` (`runDynamicEventsCycleV170`)
- **Evidence & Root Cause:**
  1. บรรทัด 9857 นับ `activeWarsCount` จาก `w.status === 'War'` โดยไม่กรองกรณีที่คู่กรณีฝ่ายใดฝ่ายหนึ่ง `isExiled` ไปแล้ว
  2. บรรทัด 9885–9891 ใช้ `(st.tradePartners || []).find(...)` ซึ่งจะเลือก **คู่ค้ารายแรกในอาร์เรย์ซ้ำๆ ทุกครั้ง** แทนที่จะสุ่มจากคู่ค้าที่เข้าเงื่อนไขด้วย `rng.pick(...)` ทำให้คู่ค้ารายแรกได้รับความสัมพันธ์ `+2` ซ้ำซากจนเต็ม `100`
- **Domino Impact:**
  คู่ค้าลำดับแรกใน `st.tradePartners` มีแนวโน้มความสัมพันธ์พุ่งสูงกว่าคู่ค้าอื่นอย่างไม่เป็นธรรมชาติ
- **Recommended Fix:**
  เปลี่ยน `.find(...)` เป็น `.filter(...)` แล้วใช้ `rng.pick(eligiblePartners)` และกรองรัฐที่ไม่ `isExiled` ในการนับ `activeWarsCount`

---

### W2-08-16
- **Severity:** `P3`
- **Category:** Refugee Ratio Inconsistency & Stale `flow.sizeM`
- **Location:** `src/engine.js:18923-18927`, `src/engine.js:19065-19068`, `src/engine.js:19244-19248`
- **Evidence & Root Cause:**
  1. นโยบาย `QUOTA` แบ่งสัดส่วนผู้ลี้ภัยไม่เท่ากัน: ตอนสร้าง flow ใหม่ (`createOrUpdateRefugeeFlowsV230` บรรทัด 19066) ใช้ `80% settled / 20% stranded` แต่ตอนเปลี่ยนนโยบาย (`setMigrationPolicyV230` บรรทัด 18925) ใช้ `75% settled / 25% stranded`
  2. ระหว่างการเดินทางกลับ (`runMigrationCycleV230` บรรทัด 19247–19248) โค้ดลดเฉพาะ `fl.settledM` และ `fl.strandedM` โดยไม่ปรับ `fl.sizeM` ทำให้ `fl.sizeM` ค้างอยู่ที่ยอดสูงสุดตลอดกาล ไม่ตรงกับ `fl.settledM + fl.strandedM`
- **Domino Impact:**
  ตัวเลขขนาดคลื่นผู้ลี้ภัยไม่สอดคล้องกันระหว่าง UI ที่อ่าน `sizeM` กับยอดคงเหลือจริง และผู้เล่น/AI ที่สลับนโยบายไปมาทำให้สัดส่วน `settled/stranded` กระโดดไม่คงที่
- **Recommended Fix:**
  ใช้ค่าคงที่สัดส่วน `QUOTA` เดียวกันทั้งสองจุด (เช่น `0.80`) และอัปเดต `fl.sizeM = +(fl.settledM + fl.strandedM).toFixed(4)` ทุกครั้งที่มีการลดยอดระหว่าง `RETURNING` (หรือใช้ `settledM + strandedM` เป็นฐานเมื่อเปลี่ยนนโยบาย)

---

### W2-08-17
- **Severity:** `P3`
- **Category:** Disaster Duration Constant Drift & Exact-Tick Check Fragility
- **Location:** `src/engine.js:20860`, `src/engine.js:21921`, `src/engine.js:21941`, `src/engine.js:21968`
- **Evidence & Root Cause:**
  1. ค่าคงที่ `DISASTER_PHASE_DURATIONS_V240.RECONSTRUCTION_END` ถูกกำหนดไว้ที่ `540` วัน (บรรทัด 20860) แต่โค้ดจริงบังคับจบที่ `elapsed >= 340` (บรรทัด 21941) และ archive ที่ `elapsed >= 365` (บรรทัด 21968) ทำให้ค่า `540` ไม่เคยถูกใช้งาน
  2. บรรทัด 21921 ตรวจช่วงบันทึกข่าวฟื้นฟูแบบ exact tick `(elapsed === 30 || elapsed === 31 || elapsed === 90 || elapsed === 91)` ซึ่งเปราะบางหากมีการข้าม tick มากกว่า 2 วัน
- **Domino Impact:**
  ค่าคงที่กำหนดระยะเวลาไม่ตรงกับพฤติกรรมจริง และข่าวความคืบหน้าการฟื้นฟูอาจหายไปในโหมดจำลองที่ข้ามหลาย tick
- **Recommended Fix:**
  ปรับ `DISASTER_PHASE_DURATIONS_V240.RECONSTRUCTION_END` ให้ตรงกับค่าที่ใช้จริง (340) และเปลี่ยนเงื่อนไขข่าวฟื้นฟูเป็นช่วง `elapsed >= 30 && !d._loggedRecoveryProgress`
