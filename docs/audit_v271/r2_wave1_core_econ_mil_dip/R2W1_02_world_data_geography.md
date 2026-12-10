# รายงานการตรวจสอบเชิงลึก รอบที่ 2 (Pass-2 Deep Forensic Re-Audit): ข้อมูลโลก 60 รัฐ เมือง พรมแดน และภูมิศาสตร์ (`R2W1-02`)

**ผู้ตรวจสอบ:** Auditor R2W1-02 (โหมดอ่านอย่างเดียว / Read-Only)  
**เป้าหมาย:** World 2026 v2.7.1 — `src/engine.js` (41,565 บรรทัด) และ `src/geo_data.js` (`W26_GEO`: 243 ดินแดน, 474 เมือง, 121 ฐานทัพ)  
**ขอบเขตการป้องกันการซ้ำซ้อน:** ตรวจสอบเทียบกับรายงานรอบก่อนหน้าทั้งหมด (`W1_02_world_data_geography.md`: `W1-02-01` ถึง `W1-02-09` และ `W1R_02_world_data_geography.md`: `W1R-02-01` ถึง `W1R-02-12`) รายงานฉบับนี้รวบรวมเฉพาะ **ข้อบกพร่องใหม่ที่ตรวจพบเชิงโปรแกรมด้วย Node.js** ทั้ง 60 รัฐ, 474 เมือง, 121 ฐานทัพ และ 243 โพลีกอนภูมิศาสตร์เท่านั้น

---

## สรุปภาพรวมผลการตรวจสอบ (Executive Summary)

จากการรันสคริปต์ตรวจสอบเชิงนิติวิทยาศาสตร์บน Node.js (`createInitialWorld(202611717)` ร่วมกับการแตก SVG Path ของ `W26_GEO.countries` เป็นโพลีกอนเพื่อทดสอบ Point-in-Polygon, Bounding Box และ Miller Projection) พบข้อบกพร่องใหม่ทั้งหมด **10 รายการ**:
- **P0 (Critical):** 1 รายการ (`R2W1-02-01`)
- **P1 (High):** 5 รายการ (`R2W1-02-02` ถึง `R2W1-02-06`)
- **P2 (Medium):** 4 รายการ (`R2W1-02-07` ถึง `R2W1-02-10`)
- **P3 (Low):** 0 รายการ

| รหัส | ความรุนแรง | หัวข้อข้อบกพร่อง | ไฟล์หลัก |
| :--- | :---: | :--- | :--- |
| `R2W1-02-01` | **P0** | กราฟเส้นทางเมือง (`connectedCityIds`) ไม่สมมาตร 39.3%, ขาดพรมแดนบกจริง 20 คู่ และ Bug ข้ามเมืองเก่าใน v2.10 | `src/engine.js` |
| `R2W1-02-02` | **P1** | ฐานทัพ 4 แห่งวางพิกัดอยู่ในดินแดนของประเทศอื่นบนแผนที่ (`campGeo`) + 1 แห่งลอยกลางทะเล | `src/engine.js`, `src/geo_data.js` |
| `R2W1-02-03` | **P1** | ช่องแคบ `CHK_HORMUZ` เจ้าของรัฐ (`ME`) ขัดแย้งกับเจ้าของเมืองอ้างอิง (`CITY_ME_DB` ของ `AE`) | `src/engine.js` |
| `R2W1-02-04` | **P1** | Bug Regex ตรวจจับชายฝั่ง (`isCoastal`) ให้ท่าเรือทะเลระดับ 3–5 แก่เมืองกลางทวีป/รัฐปิด และ `CAMP_EU_EAST` มี `navalFacilityLevel: 3` | `src/engine.js` |
| `R2W1-02-05` | **P1** | อคติ `'TH'` ซ่อนในโค้ดสร้างโครงสร้างพื้นฐาน: ไทยมีโรงงานชิป 5 แห่งมากสุดในโลก (เหนือ TW/US/CN/KR) และ `CITY_TH_NKI` ได้บัฟพิเศษ 5 จุด | `src/engine.js` |
| `R2W1-02-06` | **P1** | ระบบประชากรขาดฟิลด์ระดับรัฐ (รวมทั้งโลกเหลือ 1,805.2M = 22% ของจริง) ดันไทยติดอันดับ 7 โลก และ SG/AE เกิน 100% ของจริง | `src/engine.js` |
| `R2W1-02-07` | **P2** | เมืองหลวงผิดความจริง (`NZ` เป็น Auckland, `AU` เป็น Sydney, `BR` นับซ้ำ São Paulo) และ `CITY_JP_YOK`/`CITY_JP_OSA` ทับพิกัด 0.0px | `src/engine.js`, `src/geo_data.js` |
| `R2W1-02-08` | **P2** | การผูกดินแดนใน `W26_GEO.countries` ผิดภูมิศาสตร์เพิ่มเติม (`YEM→IQ`, `PNG→NZ`, `CPV→PT`, `ARM→TR`, `KAS→PK`, แอฟริกาใต้→`KE`) | `src/geo_data.js` |
| `R2W1-02-09` | **P2** | ค่าทรัพยากร `resources12` ของ 35 รัฐหลักขัดแย้งกับความจริงปี 2026 (`SG` น้ำมัน 80, `FR` ยูเรเนียม 86, `TH` ธัญพืช 97) | `src/engine.js` |
| `R2W1-02-10` | **P2** | ความสัมพันธ์ `rivalries` (6 คู่) และ `tradePartners` (190 คู่) ไม่สมมาตรทางเดียว | `src/engine.js` |

*(หมายเหตุเชิงบวกที่ตรวจยืนยันผ่าน 100%: ทั้ง 60 รัฐไม่มีเมืองกำพร้า (`orphanCities = 0`), เมืองทั้ง 474 แห่งมีพิกัดใน `W26_GEO.cityGeo` ครบถ้วน, ไม่มีเมืองใดหลุดออกนอก Bounding Box ของรัฐตนเอง หรือคำนวณ Miller Projection จาก `lat/lon` คลาดเคลื่อนเกิน 25px และทุกฐานทัพมี `linkedCityId` ตรงกับรัฐเจ้าของปัจจุบัน)*

---

## รายละเอียดข้อบกพร่องใหม่ที่ตรวจพบ

### `R2W1-02-01` — กราฟเส้นทางเมือง (`connectedCityIds`) แตกสลาย: เส้นทางทิศทางเดียว 629/1,601 เส้น (39.3%), พรมแดนบกจริงหาย 20 คู่ + ทางเดียว 19 คู่ และ Bug ข้ามเมืองเดิมใน v2.10

**ระดับความรุนแรง:** P0

**ตำแหน่งไฟล์และบรรทัด:**
- `src/engine.js:8655-8688` (`buildCityRouteNetworkV170`)
- `src/engine.js:9399` (การเรียกครั้งที่ 1 ในช่วง v1.7.0)
- `src/engine.js:13207` (การเรียกครั้งที่ 2 หลังเพิ่ม 25 รัฐและ 138 เมืองใน v2.1.0)

**ผลการตรวจสอบจาก Node.js:**
```text
=== 1. CITY CONNECTED GRAPH (connectedCityIds) ===
Total directed city edges: 1601
Asymmetric city edges: 629 (39.3%)
Sample asym:
  CITY_TH_BKK(TH)->CITY_MM_MLM(MM), CITY_TH_CBI(TH)->CITY_VN_SGN(VN),
  CITY_US_DC(US)->CITY_CA_YOW(CA), CITY_CN_BJ(CN)->CITY_KR_ICN(KR),
  CITY_RU_MO(RU)->CITY_EU_HEL(FI), CITY_RU_MO(RU)->CITY_EU_WA(PL)

=== DERIVED CROSS-STATE ADJACENCY ===
Asymmetric cross-state links: 62
Edges pre-v2.1 -> v2.1 states: 11 (legacy EU cities only; 0 links from RU/PL->UA, CN/RU->KZ/MN, TH->LA, KR->KP, CN->TW, IR->IQ, BR->CO/PE, AU->NZ)
Edges v2.1 -> pre-v2.1 states: 33

CITY_TH_NKI connectedCityIds: ['CITY_TH_UDN','CITY_TH_KKN','CITY_TH_BKK','CITY_CN_KM','CITY_VN_HAN','CITY_TH_PHS','CITY_VN_HPH']
CITY_LA_VTE connectedCityIds: ['CITY_LA_LPQ','CITY_LA_PNH','CITY_LA_KOS','CITY_TH_UDN','CITY_TH_NKI']

=== MISSING REAL-WORLD LAND BORDERS ===
COMPLETELY MISSING both ways (20): CN<->IN, CN<->MM, CN<->LA, CN<->KP, CN<->PK, RU<->NO, RU<->KP, TH<->MY, DE<->FR, DE<->AT, DE<->CZ, FR<->AT, SA<->IQ, SA<->AE, TR<->IQ, UA<->RO, UA<->CZ, EG<->DZ, EG<->KE, ZA<->KE
ONE-WAY ONLY (19): VN->CN, KZ->CN, MN->CN, UA->RU, KZ->RU, MN->RU, LA->TH, NL->DE, DE->PL, ES->FR, CO->BR, PE->BR, KP->KR, IQ->IR, PK->IR, TR->GR, UA->PL, CD->NG, SN->NG

=== ABSURD CROSS-STATE EDGES (geoDist > 350px, 29 edges) ===
  CITY_AU_SYD(AU) -> CITY_ID_SUB(ID) | geoDist=951px, reciprocal=false
  CITY_ZA_CPT(ZA) -> CITY_NG_ENU(NG) | geoDist=863px, reciprocal=false
  CITY_ZA_DUR(ZA) -> CITY_ET_AWA(ET) | geoDist=772px, reciprocal=false
  CITY_NG_ABV(NG) -> CITY_EG_ASW(EG) | geoDist=596px, reciprocal=false
  CITY_EU_LIS(PT) -> CITY_EU_AMS(NL) | geoDist=441px, reciprocal=false
```

**สาเหตุรากเหง้า (Root Cause):**
เกิดจากข้อบกพร่องเชิงโครงสร้าง 3 ชั้นซ้อนกันใน `buildCityRouteNetworkV170` (`src/engine.js:8655-8688`):
1. **ไม่มีการทำให้กราฟสมมาตร (No Edge Symmetrization):** ฟังก์ชันเลือกเมืองในประเทศใกล้สุด 3 เมืองและเมืองต่างประเทศใกล้สุด 2 เมืองแบบ K-Nearest Neighbors (`L8659-8671`) แล้วใส่ลงใน `c.connectedCityIds` ของเมืองต้นทางเพียงฝั่งเดียว โดยไม่เพิ่ม `c.id` กลับเข้า `target.connectedCityIds` ส่งผลให้เส้นทาง 39.3% และความเชื่อมโยงข้ามรัฐ 62 คู่เป็นแบบ "เดินได้ขาเดียว" (รัฐ A ส่งกำลัง/โลจิสติกส์/เส้นทางรุกเข้า B ได้ แต่ B ไม่เห็น A เป็นเมืองเชื่อมต่อ)
2. **Bug `early return` ข้ามเมืองยุคเก่าเมื่อขยายโลกใน v2.1.0 (`L8658`):** บรรทัด `if (c.connectedCityIds && c.connectedCityIds.length >= 2) return;` ทำให้เมื่อ `buildCityRouteNetworkV170` ถูกเรียกซ้ำที่ `L13207` หลังเพิ่ม 25 รัฐใหม่ (138 เมือง) เมืองเก่าทั้ง 336 แห่งถูกข้ามทั้งหมด ส่งผลให้รัฐเดิมเกือบทั้งหมดไม่มีเส้นทางขาออกไปยัง 25 รัฐใหม่เลย (แม้แต่ `CITY_TH_NKI` หนองคายที่อยู่ฝั่งตรงข้ามสะพานมิตรภาพกับเวียงจันทน์ `CITY_LA_VTE` ก็เชื่อมไปคุนหมิงและฮานอย แต่ไม่มีลิงก์ไป `CITY_LA_VTE` ในขณะที่ `CITY_LA_VTE` เชื่อมมา `CITY_TH_NKI` ขาเดียว)
3. **ใช้ระยะ Euclidean 2 มิติจาก `city.x, city.y` โดยไม่รู้จักพรมแดนบกจริงหรือมหาสมุทร:** ทำให้เมืองในแอฟริกาใต้เชื่อมข้ามทวีปตรงไปไนจีเรีย/เอธิโอเปีย (750–863px), ซิดนีย์เชื่อมตรงไปสุราบายา (951px) และลิสบอนเชื่อมตรงไปอัมสเตอร์ดัม (441px) ขณะที่พรมแดนบกยุทธศาสตร์จริง 20 คู่ (เช่น `CN<->IN`, `DE<->FR`, `TH<->MY`, `SA<->AE`, `UA<->RO`) หายไปทั้งสองฝั่ง

**แนวทางแก้ไข (Fix Recommendation):**
1. สร้างตารางพรมแดนบกจริงแบบสมมาตร (`LAND_BORDER_GRAPH` สำหรับ 60 รัฐ) และตารางเส้นทางเดินเรือข้ามทะเล (`MARITIME_CORRIDORS`) แยกออกจากกันอย่างชัดเจน
2. ลบเงื่อนไข early-return ที่ `L8658` (หรือล้างและสร้างกราฟใหม่ทั้งหมดหลังโหลดเมือง v2.1.0 ครบ 474 เมืองที่ `L13207`)
3. หลังสร้างเส้นทางให้รันขั้นตอนบังคับสมมาตร (`for (const toId of c.connectedCityIds) addIfMissing(world.cities[toId].connectedCityIds, c.id)`) และตรวจสอบอัตโนมัติใน test ว่า `asymEdges === 0` และทุกคู่รัฐที่มีพรมแดนบกจริงเชื่อมต่อกันครบทั้งสองฝั่ง

---

### `R2W1-02-02` — ฐานทัพ 4 แห่งวางพิกัดอยู่ในดินแดนของประเทศอื่นบนแผนที่ (`W26_GEO.campGeo`) และ 1 แห่งลอยกลางทะเล

**ระดับความรุนแรง:** P1

**ตำแหน่งไฟล์และบรรทัด:**
- `src/engine.js:870-871, 882-883` (นิยามฐานทัพเดิมยุค `EU` และ `ME`)
- `src/engine.js:12932-12940` (การโอนย้าย `CAMP_EU_EAST` ให้ `CZ` และ `AFB_EU_RAMSTEIN` ให้ `NL` โดยไม่ย้ายพิกัด)
- `src/geo_data.js` (`W26_GEO.campGeo` คีย์ `CAMP_EU_EAST`, `AFB_EU_RAMSTEIN`, `CAMP_ME_CENTRAL`, `AFB_ME_DHAFR`, `CAMP_SG_MAIN`)

**ผลการตรวจสอบจาก Node.js (SVG Polygon Ray-Casting Point-in-Polygon):**
```text
Camps landing INSIDE ANOTHER state's polygon (dist > 15px from own): 4
  CAMP_EU_EAST (stateId=CZ, "Central European Visegrád Armored Base (Prague)", linkedCityId=CITY_EU_PRG)
    -> campGeo=[3988, 1154], engXY=[542, 158] | lands inside PL (POL) | distToOwn=51.7px
  AFB_EU_RAMSTEIN (stateId=NL, "SHAPE Brussels / Eindhoven Joint Allied Airbase", linkedCityId=CITY_EU_BR)
    -> campGeo=[3752, 1215], engXY=[492, 182] | lands inside DE (DEU) | distToOwn=23.1px
  CAMP_ME_CENTRAL (stateId=ME, "Peninsula Shield Armored Camp", linkedCityId=CITY_ME_BAH)
    -> campGeo=[4502, 1758], engXY=[585, 280] | lands inside SA (SAU) | distToOwn=69.4px
  AFB_ME_DHAFR (stateId=ME, "Al Dhafra Joint Airbase", linkedCityId=CITY_ME_DOH)
    -> campGeo=[4691, 1799], engXY=[610, 285] | lands inside AE (ARE) | distToOwn=19.0px

Camps far from own polygon (>30px): 1
  CAMP_SG_MAIN (stateId=SG, "SGM Strategic Combined Base", linkedCityId=CITY_SG_SIN)
    -> campGeo=[5628, 2242], engXY=[758, 377] | at=OCEAN | distToOwn=51.4px
```

**สาเหตุรากเหง้า (Root Cause):**
เมื่อมีการแยกรัฐ `EU` และ `ME` ออกเป็นรัฐเอกราชหลายรัฐใน v2.0–v2.1 โค้ดที่ `src/engine.js:12932-12940` เปลี่ยนเพียง `stateId`, `linkedCityId` และ `name` ของ `CAMP_EU_EAST` (เดิมอยู่โปแลนด์) และ `AFB_EU_RAMSTEIN` (ฐานบินแรมสไตน์ในเยอรมนี) แต่ไม่ได้อัปเดตพิกัด `x, y` ใน `engine.js` และไม่ได้อัปเดตพิกัดใน `W26_GEO.campGeo` ของ `src/geo_data.js` ส่วน `CAMP_ME_CENTRAL` (อยู่ในซาอุดีอาระเบีย) และ `AFB_ME_DHAFR` (ฐานบิน Al Dhafra ซึ่งอยู่ในอาบูดาบี สหรัฐอาหรับเอมิเรตส์จริง ๆ) ยังคงถูกผูกไว้กับ `stateId: 'ME'` ขณะที่ `CAMP_SG_MAIN` มีพิกัด `campGeo=[5628, 2242]` ซึ่งคลาดเคลื่อนไปทางตะวันตกเฉียงเหนือในช่องแคบมะละกา/สุมาตราห่างจากสิงคโปร์ (`[5677, 2267]`) ถึง 51.4px

**แนวทางแก้ไข (Fix Recommendation):**
1. ย้ายพิกัด `x, y` และ `W26_GEO.campGeo` ของ `CAMP_EU_EAST` ไปใกล้ `CITY_EU_PRG` (`[3889, 1199]`), `AFB_EU_RAMSTEIN` ไปใกล้ `CITY_EU_BR`/`CITY_NL_EIN` (`[3709, 1163]`) และ `CAMP_SG_MAIN` ไปที่เกาะสิงคโปร์ (`[5677, 2267]`)
2. โอน `AFB_ME_DHAFR` ไปเป็นของ `AE` (`linkedCityId: 'CITY_ME_DB'`) และย้าย `CAMP_ME_CENTRAL` ไปใกล้ `CITY_ME_BAH`/`CITY_ME_DOH` (หรือโอนให้ `SA` หากคงฐานทัพ Peninsula Shield ที่ Hafr Al-Batin)

---

### `R2W1-02-03` — ช่องแคบยุทธศาสตร์ `CHK_HORMUZ` เจ้าของรัฐ (`ME`) ขัดแย้งกับเจ้าของเมืองอ้างอิง (`CITY_ME_DB` ของ `AE`)

**ระดับความรุนแรง:** P1

**ตำแหน่งไฟล์และบรรทัด:**
- `src/engine.js:4654` (`STRATEGIC_CHOKEPOINTS.CHK_HORMUZ`)

**ผลการตรวจสอบจาก Node.js:**
```text
=== 3. STRATEGIC CHOKEPOINTS ===
  CHK_HORMUZ: ctrl=ME(exists=true), city=CITY_ME_DB(exists=true, cityState=AE, cityName=Abu Dhabi (อาบูดาบี)), dailyTradeB=21
```

**สาเหตุรากเหง้า (Root Cause):**
`STRATEGIC_CHOKEPOINTS.CHK_HORMUZ` ซึ่งเป็นช่องแคบที่มีมูลค่าการค้าสูงสุดในเกม (`$21.0B/day`) ถูกนิยามไว้ตั้งแต่ v1.4.0 ก่อนมีการแยก `AE` ออกจาก `ME` เมื่อ `CITY_ME_DB` (อาบูดาบี) ถูกโอนไปเป็นเมืองหลวงของ `AE` แต่ฟิลด์ `controllerStateId: 'ME'` ของ `CHK_HORMUZ` ไม่ถูกปรับตาม (เช่นเดียวกับ `COMP_ARAMCO_LOG` ใน `W1-02-07` แต่ช่องแคบนี้ตกหล่นจากการตรวจสอบรอบแรก) ส่งผลให้ระบบควบคุมช่องแคบอ้างอิงรัฐหนึ่งแต่ตรวจสถานะเมืองของอีกรัฐหนึ่ง

**แนวทางแก้ไข (Fix Recommendation):**
เปลี่ยน `controllerStateId` ของ `CHK_HORMUZ` เป็น `'AE'` (ให้ตรงกับ `CITY_ME_DB`) หรือเปลี่ยน `cityId` เป็นเมืองฝั่งโอมานของ `ME` (เช่น `CITY_ME_MCT` มัสกัต) พร้อมเพิ่ม Assertion ตรวจสอบว่า `world.cities[chk.cityId].stateId === chk.controllerStateId` สำหรับทุกช่องแคบ

---

### `R2W1-02-04` — Bug ตรวจจับเมืองชายฝั่งด้วย Substring Regex (`isCoastal`) ทำให้เมืองกลางทวีปและรัฐไม่มีทางออกทะเลได้ท่าเรือทะเลระดับ 3–5 และ `CAMP_EU_EAST` ในรัฐปิด `CZ` มี `navalFacilityLevel: 3`

**ระดับความรุนแรง:** P1

**ตำแหน่งไฟล์และบรรทัด:**
- `src/engine.js:8599-8601` (`ensureCityDeepProfileV170`)
- `src/engine.js:870, 12932-12935` (`CAMP_EU_EAST`)

**ผลการตรวจสอบจาก Node.js:**
```text
=== FALSE-POSITIVE isCoastal / PORT ASSIGNMENT ===
  CITY_TR_ANK (TR): port=5 arch=Capital | name="Ankara (อังการา)" | spec="ศูนย์บัญชาการรัฐบาลและอุตสาหกรรมอากาศยาน TAI/Baykar"  <-- matched "Bay" inside "Baykar"!
  CITY_SE_KIR (SE): port=4 arch=Resource & Mining City | name="Kiruna Arctic Iron Ore & Spaceport (คิรูนา)" <-- matched "Port" inside "Spaceport"!
  CITY_TR_TBS (TR): port=5 arch=Logistics Crossroads | name="Tbilisi Caucasus Transit & Black Sea Corridor (ทบิลิซี)" <-- matched "Sea" inside "Black Sea Corridor"!
  CITY_ET_DIR (ET): port=5 arch=Logistics Hub | spec="ชุมทางรถไฟไฟฟ้าและท่อส่งเชื้อเพลิงเชื่อมท่าเรือจิบูตีออกสู่ทะเลแดง" <-- matched "ท่าเรือ" in description of distant Djibouti!
  CITY_CZ_BTS (CZ - landlocked): port=5 arch=Industrial City | name="Bratislava Danube River Port & Auto Core" <-- river port gets ocean port=5!
  CITY_MN_ULN (MN - landlocked): port=3 arch=Political Capital | reg="Tuul River Valley" <-- matched "River" in landlocked Mongolia!
  CITY_TH_CEI (TH - inland mountain): port=3 | spec="การค้าชายแดนลุ่มน้ำโขงตอนบน"
  CITY_IQ_BGW (IQ - inland): port=3 | spec="เมืองหลวงศูนย์กลางลุ่มแม่น้ำไทกริส-ยูเฟรทีส"
  CITY_LA_LPQ (LA - northern mountain): port=3 | spec="เขื่อนผลิตไฟฟ้าพลังน้ำลุ่มน้ำโขงและเส้นทางรถไฟสายเหนือ"

=== LANDLOCKED CAMP NAVAL FACILITY ===
  CAMP_EU_EAST (CZ - landlocked): type=permanent_camp, navLvl=3, berth=0, dryDock=0
```

**สาเหตุรากเหง้า (Root Cause):**
1. ที่ `src/engine.js:8599` โค้ดใช้ Regex แบบ **Substring โดยไม่ใส่ Word Boundary (`\b`)**:
   ```js
   const isCoastal = ['Port City', 'Naval Base City'].includes(arch) || /Port|Naval|Sea|Coast|Bay|Strait|ท่าเรือ|สัตหีบ|ชลบุรี|ระยอง|สงขลา|ภูเก็ต|ตราด|สมุทรปราการ/i.test(city.specialty + ' ' + city.name);
   ```
   ทำให้คำที่ไม่ใช่ชายฝั่งเลยแต่มีตัวอักษรซ้อนอยู่ข้างในถูกตีความเป็นเมืองท่าทะเลระดับ 4–5 ทั้งหมด เช่น:
   - `"Baykar"` (บริษัทโดรนตุรกีในคำอธิบายของกรุงอังการา `CITY_TR_ANK`) ตรงกับ `"Bay"` → **กรุงอังการาบนที่ราบสูงอนาโตเลียได้ `port: 5`** เทียบเท่าสิงคโปร์และรอตเทอร์ดัม!
   - `"Spaceport"` ในเมืองเหมืองแร่บนภูเขาอาร์กติก `CITY_SE_KIR` (คิรูนา) ตรงกับ `"Port"` → ได้ `port: 4`!
   - `"Black Sea Corridor"` ใน `CITY_TR_TBS` (ทบิลิซี เมืองกลางหุบเขาคอเคซัส) ตรงกับ `"Sea"` → ได้ `port: 5`!
   - `"เชื่อมท่าเรือจิบูตี"` ใน `CITY_ET_DIR` (ดิเรดาวา เมืองบนภูเขาในเอธิโอเปีย) ตรงกับ `"ท่าเรือ"` → ได้ `port: 5`!
   - `"River Port"` ใน `CITY_CZ_BTS` (บราติสลาวา ในรัฐปิด `CZ`) ตรงกับ `"Port"` → ได้ `port: 5`!
   - และ `L8601` ให้ `port = 3` กับทุกเมืองที่มีคำว่า `River|แม่น้ำ|โขง` ทำให้เมืองหลวงของมองโกเลียที่ไม่มีทางออกทะเล (`CITY_MN_ULN`, `Tuul River Valley`), แบกแดด, หลวงพระบาง, เชียงราย, บามาโก และกีซังกานี ล้วนได้ `port = 3` ซึ่งถูกนำไปใช้เปิด `"Maritime Trade Route"` ใน `L8683` (`c.port >= 3 && dest.port >= 3`)!
2. นอกจากนี้ `CAMP_EU_EAST` ซึ่งถูกโอนให้รัฐปิด `CZ` ยังคงค่า `navalFacilityLevel: 3` ค้างอยู่ (นอกเหนือจากประเด็น `world.navies` ใน `W1R-02-05`)

**แนวทางแก้ไข (Fix Recommendation):**
1. เลิกใช้การเดาชายฝั่งด้วย Substring Regex และเพิ่มฟิลด์ `isCoastal: boolean` (และแยก `riverPort: boolean` ออกจาก `seaPort`) แบบชัดเจนลงในข้อมูลเมืองแต่ละแห่ง หรืออย่างน้อยบังคับให้รัฐปิด (`AT`, `CZ`, `MN`, `KZ` — ยกเว้นทะเลแคสเปียนปิด) มี `seaPort = 0` และ `navalFacilityLevel = 0`
2. แยกเงื่อนไข `'Maritime Trade Route'` ที่ `L8683` ให้ตรวจสอบเฉพาะ `c.isCoastal && dest.isCoastal` ไม่ใช่ `port >= 3` เพื่อไม่ให้มองโกเลียหรือเชียงรายเปิดเส้นทางเดินเรือสมุทร

---

### `R2W1-02-05` — อคติ `'TH'` เชิงโครงสร้างซ่อนในโค้ดสร้างโครงสร้างพื้นฐาน: ไทยมี `semiconductorPlant` 5 แห่งมากที่สุดในโลก (5 เท่าของไต้หวัน) และ `CITY_TH_NKI` ได้บัฟพิเศษ 5 จุด

**ระดับความรุนแรง:** P1

**ตำแหน่งไฟล์และบรรทัด:**
- `src/engine.js:8599` (hardcode ชื่อ 7 จังหวัด/อำเภอชายฝั่งไทยใน Regex ระดับโลก)
- `src/engine.js:8601-8605, 8624` (hardcode บัฟ `CITY_TH_NKI` 4 ฟิลด์)
- `src/engine.js:8621` (hardcode `CITY_TH_PTE`, `CITY_TH_AYA` ใน whitelist `semiconductorPlant`)
- `src/engine.js:8664, 8674-8677` (hardcode เส้นทางรถไฟพิเศษเฉพาะ `CITY_TH_NKI`)

**ผลการตรวจสอบจาก Node.js:**
```text
=== SEMICONDUCTOR PLANT DISTRIBUTION (ALL 60 STATES) ===
  TH (5): CITY_TH_CNX, CITY_TH_CEI, CITY_TH_NBI, CITY_TH_PTE, CITY_TH_AYA   <-- #1 IN THE WORLD!
  US (3): CITY_US_DEN, CITY_US_SFO, CITY_US_PHX
  CN (3): CITY_CN_SZ, CITY_CN_HZ, CITY_CN_LHW
  KR (3): CITY_KR_SEL, CITY_KR_DJN, CITY_KR_KWJ
  JP (2): CITY_JP_TYO, CITY_JP_SDJ
  NL (2): CITY_EU_AMS, CITY_NL_EIN
  TW (1): CITY_TW_HSZ   <-- Taiwan has only 1 (CITY_TW_TPE and CITY_TW_KHH are false)!

=== CITY_TH_NKI SPECIAL-CASE STATS vs GLOBAL CAPITALS ===
  CITY_TH_NKI (TH): tier=2 popM=1.1 rail=5 port=3 stratImp=94 logHub=true
  CITY_US_DC  (US): tier=1 popM=6.4 rail=4 port=0 stratImp=95 logHub=true
  CITY_CN_BJ  (CN): tier=1 popM=21.5 rail=4 port=0 stratImp=95 logHub=true
  CITY_JP_TYO (JP): tier=1 popM=14.0 rail=4 port=0 stratImp=95 logHub=true
  CITY_EU_BER (DE): tier=1 popM=6.1 rail=4 port=0 stratImp=95 logHub=true
```

**สาเหตุรากเหง้า (Root Cause):**
นอกเหนือจากอคติที่รายงานไปแล้วใน `W1R-02-01` ถึง `W1R-02-03` ยังมีโค้ด hardcode เฉพาะประเทศไทยฝังอยู่ในฟังก์ชัน `ensureCityDeepProfileV170` และ `buildCityRouteNetworkV170`:
1. `L8621` ใส่ `'CITY_TH_PTE'` และ `'CITY_TH_AYA'` ลงใน whitelist โรงงานชิปโดยตรง เมื่อรวมกับเมืองไทยอีก 3 แห่งที่มี `archetype === 'Technology City'` (`CITY_TH_CNX`, `CITY_TH_CEI`, `CITY_TH_NBI`) ทำให้ **ประเทศไทยมีโรงงานผลิตเซมิคอนดักเตอร์มากที่สุดในโลก (5 แห่ง)** เหนือสหรัฐฯ (3), จีน (3), เกาหลีใต้ (3), ญี่ปุ่น (2), เนเธอร์แลนด์ (2) และมากกว่าไต้หวัน (`TW`, 1 แห่ง) ถึง 5 เท่า
2. `CITY_TH_NKI` (หนองคาย ประชากร 1.1M) ได้รับเงื่อนไขพิเศษแบบ hardcode ถึง 5 จุด ทำให้ได้ `rail: 5` (สูงกว่าโตเกียว ปักกิ่ง เบอร์ลิน ปารีส และวอชิงตัน ดี.ซี. ซึ่งได้เพียง `4`), `strategicImportance: 94` (เกือบเท่าเมืองหลวงมหาอำนาจ `95`), `port: 3`, `logisticsHub: true` และเส้นทางเชื่อมตรงไปคุนหมิง/ฮานอย (`L8675`)
3. `L8599` ฝังชื่อสถานที่ไทย 7 แห่ง (`สัตหีบ|ชลบุรี|ระยอง|สงขลา|ภูเก็ต|ตราด|สมุทรปราการ`) ไว้ใน Regex ชายฝั่งระดับโลก

**แนวทางแก้ไข (Fix Recommendation):**
ลบ hardcode เฉพาะเมืองไทยทั้งหมด (`CITY_TH_NKI`, `CITY_TH_PTE`, `CITY_TH_AYA`, รายชื่อ 7 จังหวัดไทย) ออกจากฟังก์ชันระดับโลก และคำนวณ `semiconductorPlant`, `rail`, `port`, `strategicImportance` จากข้อมูลสากลที่สมมาตรตามความจริงปี 2026 (เช่น กำหนดสัดส่วน fab ตาม `state.resources12.semiconductors` และเมืองเทคโนโลยีจริงของ `TW`, `KR`, `US`, `JP`, `CN`, `NL`, `DE`)

---

### `R2W1-02-06` — ระบบประชากรบิดเบือนรุนแรง: ไม่มีฟิลด์ประชากรระดับรัฐ (รวมทั้งโลกเหลือ 1,805.2M = 22% ของจริง) ดันไทยติดอันดับ 7 โลก และ SG/AE เกิน 100% ของประชากรจริง

**ระดับความรุนแรง:** P1

**ตำแหน่งไฟล์และบรรทัด:**
- `src/engine.js` (`INITIAL_STATES` ไม่มีฟิลด์ `populationM` / `population`; ข้อมูลประชากรมีเฉพาะ `city.popM` ใน `INITIAL_CITIES`, `NEW_CITIES_V170:8046`, `NEW_CITIES_V210:12763`)

**ผลการตรวจสอบจาก Node.js:**
```text
Total world city popM sum across 60 states (474 cities): 1805.20M (~22% of ~8,200M real 2026 world pop)
Top rankings by sum(city.popM):
  #1 CN: 260.9M (24 cities) vs real ~1,408M (18.5%)
  #2 IN: 161.4M (17 cities) vs real ~1,450M+ incl. BD/NP/LK (~1,670M -> 9.7%)
  #3 US: 118.3M (19 cities) vs real ~342M (34.6%)
  #4 BR:  90.6M (12 cities) vs real ~212M (42.7% — inflated by double-counting São Paulo 22.4M + 22.6M)
  #5 JP:  71.1M (12 cities) vs real ~123M (57.8%)
  #6 EG:  47.3M ( 8 cities) vs real ~116M (40.8%)
  #7 TH:  46.6M (26 cities) vs real  ~71M (65.6% — ranks #7 IN THE WORLD!)
  #8 RU:  45.5M (19 cities) vs real ~144M (31.6%)
  #9 PK:  44.7M ( 8 cities) vs real ~255M (17.5%)
 #13 NG:  35.0M ( 7 cities) vs real ~235M (14.9%)
 #17 ID:  33.7M (11 cities) vs real ~284M (11.9%)
 #18 DE:  31.8M ( 9 cities) vs real  ~84M (37.9%)
 #28 FR:  21.0M ( 9 cities) vs real  ~68M (30.9%)
 #45 ET:   8.3M ( 6 cities) vs real ~135M+ (6.1%)

Over-100% double-counting anomalies:
  SG: sumPopM = 9.7M (4 cities) vs real ~6.0M (161.7% of real pop!)
  AE: sumPopM = 12.3M (6 cities) vs real ~10.0M (123.0% of real pop!)
```

**สาเหตุรากเหง้า (Root Cause):**
อ็อบเจกต์ `world.states[id]` ไม่มีฟิลด์ `populationM` ระดับรัฐ ทำให้ระบบเศรษฐกิจ แรงงาน การเกณฑ์ทหาร และสถิติประชากรต้องพึ่งผลรวม `sum(city.popM)` เท่านั้น แต่จำนวนเมืองต่อรัฐไม่สมมาตร (ไทยมี 26 เมือง ขณะที่อินโดนีเซียมี 11, ไนจีเรีย 7, เอธิโอเปีย 6) ทำให้:
1. ประเทศไทยถูกดันขึ้นเป็น **ประเทศที่มีประชากรมากที่สุดอันดับ 7 ของโลก (`46.6M`)** แซงหน้ารัสเซีย (`45.5M`), ปากีสถาน (`44.7M`), เม็กซิโก (`41.6M`), ตุรกี (`41.4M`), ไนจีเรีย (`35.0M`), อินโดนีเซีย (`33.7M`), เยอรมนี (`31.8M`), ฝรั่งเศส (`21.0M`) และเอธิโอเปีย (`8.3M`)
2. รัฐขนาดเล็กที่มีหลายเขตเมืองซ้อนทับ เช่น `SG` (`CITY_SG_SIN` 5.9M + `JUR` 1.5M + `CHG` 1.1M + `WDL` 1.2M = `9.7M`) และ `AE` (`12.3M`) มีผลรวมประชากรเมืองเกิน 100% ของประชากรจริงทั้งประเทศ

**แนวทางแก้ไข (Fix Recommendation):**
เพิ่มฟิลด์ `populationM` ระดับรัฐที่อ้างอิงข้อมูล UN 2026 สำหรับทั้ง 60 รัฐ (ครอบคลุมดินแดนในกลุ่มที่ควบรวมด้วย) แยกจาก `urbanPopM = sum(city.popM)` และปรับ `city.popM` ของ `SG`, `AE`, `BR` ไม่ให้เกิน `populationM` ของรัฐนั้น

---

### `R2W1-02-07` — เมืองหลวงผิดความจริงใน `NZ` (`Auckland`), `AU` (`Sydney`), `BR` (รวม `Brasília / São Paulo` 22.4M) และพิกัดเมืองซ้อนทับ 0.0px (`CITY_JP_YOK` กับ `CITY_JP_OSA`)

**ระดับความรุนแรง:** P2

**ตำแหน่งไฟล์และบรรทัด:**
- `src/engine.js:826` (`CITY_JP_YOK`), `L3180` (`CITY_AU_SYD`), `L3200` (`CITY_BR_BSB`), `L8046` (`CITY_JP_OSA`, `CITY_AU_CBR`, `CITY_BR_SAO`), `L12763` (`CITY_NZ_AKL`, `CITY_NZ_WLG`, `CITY_NZ_CHC`)
- `src/geo_data.js` (`W26_GEO.cityGeo`)

**ผลการตรวจสอบจาก Node.js:**
```text
  CITY_NZ_AKL: stateId=NZ, isCapital=true,  archetype="Political Capital", popM=1.7, name="Auckland / Devonport...", cityGeo=[7095,3066], engXY=[935,510]
  CITY_NZ_WLG: stateId=NZ, isCapital=false, archetype="Political Capital", popM=0.6, name="Wellington Cook Strait Government Core (เวลลิงตัน)", cityGeo=[7096,3169], engXY=[934,510]
  CITY_AU_SYD: stateId=AU, isCapital=true,  popM=5.8,  name="Sydney / Canberra Core", cityGeo=[6624,2998]
  CITY_AU_CBR: stateId=AU, isCapital=false, popM=0.5,  name="Canberra Federal Defense HQ (แคนเบอร์รา)", cityGeo=[6583,3030]
  CITY_BR_BSB: stateId=BR, isCapital=true,  popM=22.4, name="Brasília / São Paulo Core", cityGeo=[2641,2612]
  CITY_BR_SAO: stateId=BR, isCapital=false, popM=22.6, name="São Paulo South American Megalopolis", cityGeo=[2667,2773]
  CITY_JP_YOK: stateId=JP, isCapital=false, popM=8.8,  name="Yokosuka / Osaka Maritime Hub", cityGeo=[6310,1571]
  CITY_JP_OSA: stateId=JP, isCapital=false, popM=19.0, name="Osaka Kansai Metropolis (โอซากา)", cityGeo=[6310,1571]  <-- geoDist = 0.0px!
```

**สาเหตุรากเหง้า (Root Cause):**
1. ใน `NZ` (`L12763`) ทั้ง `CITY_NZ_AKL` และ `CITY_NZ_WLG` ถูกกำหนด `archetype: "Political Capital"` ทั้งคู่ แต่ธง `isCapital: true` ไปตกอยู่ที่โอ๊กแลนด์แทนที่จะเป็นเวลลิงตัน นอกจากนี้เมืองนิวซีแลนด์ทั้ง 3 แห่ง (`AKL`, `WLG`, `CHC`) ถูก clamp ค่า `y` ใน `engine.js` ไว้ที่ `510` เท่ากันหมด ทำให้ละติจูด `-36.8°` ถึง `-43.5°` ยุบเหลือเส้นตรงเดียวกัน
2. ใน `AU` (`L3180`, `L8046`) และ `BR` (`L3200`, `L8046`) เมืองรุ่น v1.0 รวมเมืองหลวงเข้ากับเมืองเศรษฐกิจใหญ่ (`Sydney / Canberra Core`, `Brasília / São Paulo Core` พร้อมประชากรเซาเปาโล 22.4M) เมื่อเพิ่มเมือง `CITY_AU_CBR` และ `CITY_BR_SAO` ใน v1.7.0 ไม่ได้สลับธง `isCapital` และไม่ได้ปรับชื่อ/ประชากรของเมืองเดิม (ขยายผลจาก `W1-02-08`)
3. `CITY_JP_YOK` และ `CITY_JP_OSA` มีพิกัด `W26_GEO.cityGeo` ซ้อนทับกันที่พิกเซล `[6310, 1571]` เป๊ะ (`0.0px`) ทั้งที่โยโกสุกะอยู่ใกล้อ่าวโตเกียว (~`[6393, 1558]`) ไม่ใช่โอซากา

**แนวทางแก้ไข (Fix Recommendation):**
ย้าย `isCapital: true` ของ `NZ` ไปที่ `CITY_NZ_WLG` และของ `AU` ไปที่ `CITY_AU_CBR`; แยกชื่อ `CITY_AU_SYD` เป็น Sydney และ `CITY_BR_BSB` เป็น Brasília (ปรับ `popM` เหลือ ~3.1M); ย้าย `CITY_JP_YOK` ไปพิกัดโยโกสุกะจริง (`~[6393, 1558]`)

---

### `R2W1-02-08` — การผูกดินแดนใน `src/geo_data.js` (`W26_GEO.countries`) ผิดภูมิศาสตร์เพิ่มเติม 6 กลุ่มดินแดน (นอกเหนือจาก `W1R-02-09`)

**ระดับความรุนแรง:** P2

**ตำแหน่งไฟล์และบรรทัด:**
- `src/geo_data.js` (`W26_GEO.countries`, บรรทัด 1 — ข้อมูลโพลีกอน 243 ดินแดน)

**ผลการตรวจสอบจาก Node.js (ตรวจครบ 243 ดินแดน ยกเว้น 5 ดินแดนใน `W1R-02-09`):**
```text
  IQ (7):  ..., YEM(เยเมน), ...                           <-- Yemen (southern Arabia, ~1,500 km across SA) mapped to Iraq/Levant!
  NZ (14): PNG(ปาปัวนิวกินี), FJI, NZL, ...               <-- Papua New Guinea (bordering ID & north of AU) mapped to NZ (>4,000 km away)!
  PT (2):  PRT(โปรตุเกส), CPV(Cabo Verde)                 <-- Cabo Verde (independent West African nation since 1975) mapped to former colonial power PT!
  TR (5):  GEO(จอร์เจีย), AZE(อาเซอร์ไบจาน), TUR(ตุรกี), ARM(อาร์เมเนีย), CYN <-- Armenia mapped under Turkey!
  PK (2):  PAK(ปากีสถาน), KAS(Siachen Glacier)            <-- Siachen Glacier (Indian-controlled since 1984) mapped to PK!
  KE (17): SDS, SOM, KEN, MWI, TZA, SOL, ZMB(แซมเบีย), SDN(ซูดาน), ZWE(ซิมบับเว), MOZ(โมซัมบิก), BDI, RWA, UGA, MDG(มาดากัสการ์), SYC, MUS, COM
           <-- Sudan (North Africa/Nile) + Southern Africa (Zambia/Zimbabwe/Mozambique/Madagascar/Mauritius) all merged into East Africa KE!
```

**สาเหตุรากเหง้า (Root Cause):**
การจัดกลุ่ม 243 ดินแดนเข้าสู่ 60 รัฐใน `src/geo_data.js` ไม่ได้ตรวจสอบความต่อเนื่องทางภูมิศาสตร์และภูมิรัฐศาสตร์ปี 2026 ทำให้ดินแดนที่ไม่มีทางเชื่อมทางบกถูกจับไปรวมกับรัฐห่างไกลข้ามประเทศอื่น (`YEM→IQ`, `PNG→NZ`, `CPV→PT`) หรือรวมประเทศที่มีความขัดแย้งทางประวัติศาสตร์เข้าด้วยกัน (`ARM→TR`, `KAS→PK`)

**แนวทางแก้ไข (Fix Recommendation):**
ปรับการผูกดินแดนใน `W26_GEO.countries` ให้ต่อเนื่องทางภูมิศาสตร์: ย้าย `YEM` ไป `SA` หรือ `ME`, `PNG` ไป `AU` (หรือ `ID`), `CPV` ไป `SN` (แอฟริกาตะวันตก), `ZWE`/`ZMB`/`MOZ` ไป `ZA` (แอฟริกาตอนใต้), `SDN` ไป `EG` และทบทวน `ARM`/`KAS` ให้สอดคล้องข้อเท็จจริงปี 2026

---

### `R2W1-02-09` — ค่าทรัพยากร (`resources12`) ของรัฐที่มีโปรไฟล์เฉพาะ (35 รัฐหลัก นอกเหนือจาก 25 รัฐ fallback ใน `W1R-02-04`) ขัดแย้งกับความจริงปี 2026 อย่างรุนแรง

**ระดับความรุนแรง:** P2

**ตำแหน่งไฟล์และบรรทัด:**
- `src/engine.js:4001-4020` (`STATE_STRATEGIC_RESOURCES`), `L8066` (`TH`), `L8220` (`SG`), `L8313-8317` (`SA`, `IL`, `FR`)

**ผลการตรวจสอบจาก Node.js:**
```text
  SG: oil=80, gas=72, semiconductors=93, foodGrain=35  (Higher oil than CN=68, GB=68, AU=72, ID=76, MY=78, AR=78!)
  FR: uranium=86, oil=38, gas=40                       (Higher uranium than US=75, CN=72, IN=65 — despite 0 active uranium mines since 2001!)
  TH: foodGrain=97, gas=68, semiconductors=66          (#2 foodGrain in the world above US=96, AR=96, CA=94, IN=91, RU=90, CN=86!)
  IL: uranium=60                                       (Zero domestic uranium mines)
  SA: foodGrain=42, uranium=55, rareEarths=68          (Desert state with ~80% food import dependency)
```

**สาเหตุรากเหง้า (Root Cause):**
โปรไฟล์ `resourceProfile` ของ 35 รัฐหลักปะปนระหว่าง **"ทรัพยากรธรรมชาติในประเทศ (Natural Endowment)"** กับ **"อุตสาหกรรมปลายน้ำ/การแปรรูป (Downstream Refining / Power Generation)"** ทำให้สิงคโปร์ซึ่งเป็นนครรัฐที่ไม่มีบ่อน้ำมันดิบเลยได้ `oil: 80` สูงกว่าจีน ออสเตรเลีย อินโดนีเซีย และมาเลเซีย; ฝรั่งเศสซึ่งนำเข้ายูเรเนียม 100% ได้ `uranium: 86` สูงกว่าสหรัฐฯ และจีน; และไทยได้ `foodGrain: 97` สูงเป็นอันดับ 2 ของโลกรองจากบราซิล (`99`) แซงหน้ามหาอำนาจผู้ผลิตธัญพืชโลกอย่างสหรัฐฯ รัสเซีย อินเดีย แคนาดา จีน และอาร์เจนตินา

**แนวทางแก้ไข (Fix Recommendation):**
แยกค่าทรัพยากรดิบ (`resources12`) ออกจากกำลังการผลิต/การกลั่น (`industrialSectors`): ปรับ `SG` เป็น `oil: 5, gas: 5` (คง `chemicals: 91`, `semiconductors: 93`), ปรับ `FR` เป็น `uranium: 10`, ปรับ `IL` เป็น `uranium: 5`, ปรับ `SA` เป็น `foodGrain: 15`, และปรับ `TH` `foodGrain` เป็น `~78–82` ให้ได้สัดส่วนเทียบกับมหาอำนาจเกษตรโลก

---

### `R2W1-02-10` — ความสัมพันธ์ `rivalries` (6 คู่) และ `tradePartners` (190 คู่) ไม่สมมาตรทางเดียว

**ระดับความรุนแรง:** P2

**ตำแหน่งไฟล์และบรรทัด:**
- `src/engine.js:8063-8302` (`STATE_DEEP_PROFILES_V170`)

**ผลการตรวจสอบจาก Node.js:**
```text
Asymmetric rivalries (6): [ 'JP->RU', 'VN->CN', 'KR->CN', 'KR->RU', 'AU->CN', 'CA->RU' ]
Asymmetric tradePartners (190):
  Sample: 'IN->SG', 'ME->US', 'ME->DE', 'ME->CN', 'VN->US', 'VN->SG', 'ID->CN', 'ID->TH', 'KR->TH', 'KR->JP', 'AU->US', 'GB->JP', 'TR->DE', 'EG->AE', 'BR->US', 'PH->US', ...
```

**สาเหตุรากเหง้า (Root Cause):**
รายชื่อ `rivalries` และ `tradePartners` ถูกเขียนด้วยมือแยกทีละรัฐใน `STATE_DEEP_PROFILES_V170` โดยไม่มีขั้นตอนสร้างความสมมาตร (Symmetrization) ส่งผลให้ `JP`, `VN`, `KR`, `AU`, `CA` ระบุว่า `CN`/`RU` เป็นคู่แข่ง แต่ `CN`/`RU` ไม่ได้ระบุกลับใน `rivalries` ของตน (และ `tradePartners` กว่า 190 คู่เป็นแบบฝ่ายเดียว นอกเหนือจาก dead IDs `EU`/`AZ` ที่รายงานไว้ใน `W1-02-03`) ทำให้ AI ฝ่ายหนึ่งคำนวณภัยคุกคามหรือโบนัสการค้าจากอีกฝ่ายไม่สอดคล้องกัน

**แนวทางแก้ไข (Fix Recommendation):**
หลังสร้าง `world.states` ให้เพิ่มฟังก์ชัน `symmetrizeDiplomaticLists(world)` เพื่อบังคับให้ `rivalries` เป็นความสัมพันธ์สมมาตร (หรือแยกเป็น `threatenedBy` vs `rivalries` อย่างชัดเจน) และซิงก์ `tradePartners` ให้สอดคล้องกันทั้งสองฝั่ง (พร้อมกรอง dead state IDs ออกก่อน)
