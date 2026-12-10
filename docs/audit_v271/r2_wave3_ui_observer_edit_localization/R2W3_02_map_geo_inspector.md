# รายงานการตรวจสอบเชิงลึก รอบที่ 2 (Pass-2 Deep Forensic Re-Audit) — Auditor R2W3-02

## ขอบเขตการตรวจสอบ
- **โปรเจกต์**: World 2026 v2.7.1 (`/working_dir/c_e0709140ac013b10/world2026_dev/`)
- **ผู้ตรวจสอบ**: Auditor R2W3-02 (Read-Only Forensic Re-Audit — ไม่มีการแก้ไขไฟล์ใน `world2026_dev/`)
- **วันที่ตรวจสอบ**: 2026-12-10
- **ไฟล์ที่ตรวจสอบ**:
  - `src/geo_data.js` (`W26_GEO`: 243 country polygons, 60 state groups, 474 `cityGeo`, 121 `campGeo`, 39 `seas`, 324-pt `g2d` / 475-pt `d2g` TPS)
  - `src/ui.js` (Map renderer บรรทัด 400–1940, Map Inspector บรรทัด 1780–2282, Save/Load & event bindings บรรทัด 12350–12445)
  - `src/engine.js` (พิกัดเมือง/รัฐ/กองเรือ, `triggerNPCFoundNewState`, `centralBank`, `resources`, `intelligenceOps`, `nuclear`, `refugeeV230`, `tradeWarV230`)
  - `index.html` (บรรทัด 147–249)
- **การหลีกเลี่ยงความซ้ำซ้อนกับ Wave 3 (`W3-02-01` – `W3-02-14`)**: ตรวจสอบรายงาน Wave 3 ครบทั้ง 14 รายการก่อนเริ่มงาน และรายงานฉบับนี้บันทึกเฉพาะ **ข้อบกพร่องใหม่ (NEW Findings)** ที่ค้นพบเพิ่มเติมจากการรัน Node.js Forensic Probes เชิงลึก (Point-in-Polygon ครบ 243 โพลีกอน / 474 เมือง / 121 ค่าย / 60 `mapCenter` / 6 กองเรือ, ตรวจฟิลด์จริงครบทั้ง 15 โหมดสีแผนที่ที่ Tick 0 และ Tick 60, ทดสอบ Save/Load, Antimeridian, Gesture/Inertia, และ Performance Benchmark)

---

## สรุปภาพรวมข้อบกพร่องใหม่ (Pass-2 Executive Summary)

พบข้อบกพร่อง **ใหม่ทั้งหมด 12 รายการ** (`P0: 1`, `P1: 5`, `P2: 5`, `P3: 1`) ที่ยังไม่ปรากฏในรายงาน Wave 3 โดยมีจุดวิกฤตสูงสุดคือ:
1. **Save/Load แช่แข็งแผนที่ดินแดนถาวร (`R2W3-02-01`, P0)**: `btnLoadWorldSlot` แทนที่ `world = JSON.parse(raw)` แต่ไม่ล้าง `MS.terrSig`/`MS.ownSig`/`MS.baseKey` ทำให้ `MS.terr` ยึดอ้างอิงอ็อบเจกต์เมืองเก่าก่อนโหลด (`cell.c`) ค้างถาวร
2. **โหมดสีแผนที่ 2 โหมดพัง 100% เป็นสีเดียวทั้งโลก (`R2W3-02-02`, `R2W3-02-03`, P1)**: โหมด `resources` (474/474 เมืองเป็นสีเทา `#64748b` ล้วน) และโหมด `currency_stability` (474/474 เมืองเป็นสีฟ้า `#38bdf8` ล้วน) อ่านชื่อฟิลด์ที่ไม่มีอยู่จริงและใช้เกณฑ์ threshold ที่ไม่มีวันถึง
3. **เรือบรรทุกเครื่องบินเกิดบนแผ่นดินโปรตุเกส + เมืองและฐานบินอยู่นอกประเทศเจ้าของเพิ่มอีก 3 จุด (`R2W3-02-04`, P1)**: `CSG_EU_QE` (Charles de Gaulle) เกิดกลางประเทศโปรตุเกส (`PT`), `CITY_GR_NIC` (`GR`) อยู่ในโพลีกอนไซปรัสเหนือ (`TR`), และ `AFB_EU_RAMSTEIN` (`NL` ใน `DE`) + `AFB_ME_DHAFR` (`ME` ใน `AE`)
4. **ความคลาดเคลื่อน TPS สูงสุด 536 หน่วย (~2,500+ กม.) และ `mapCenter` ของ 16/60 รัฐตกทะเล/เข้าประเทศเพื่อนบ้าน (`R2W3-02-05`, P1)**
5. **ขาด Overlay แผนที่สำหรับ 3 ระบบจำลองหลัก (`R2W3-02-06`, P1)**: Nuclear/DEFCON, Refugee Flows (`refugeeV230`), และ Trade War / Naval Blockade (`tradeWarV230` / `blockadedBy`)

| ระดับความรุนแรง | จำนวน | รหัสรายการใหม่ |
|---|---:|---|
| **P0 (Critical)** | 1 | `R2W3-02-01` |
| **P1 (High)** | 5 | `R2W3-02-02`, `R2W3-02-03`, `R2W3-02-04`, `R2W3-02-05`, `R2W3-02-06` |
| **P2 (Medium)** | 5 | `R2W3-02-07`, `R2W3-02-08`, `R2W3-02-09`, `R2W3-02-10`, `R2W3-02-11` |
| **P3 (Low)** | 1 | `R2W3-02-12` |
| **รวมทั้งหมด** | **12** | `R2W3-02-01` – `R2W3-02-12` |

---

## รายละเอียดข้อบกพร่องใหม่ที่ตรวจพบ (Pass-2 Verified Findings)

### `R2W3-02-01` — โหลดเซฟเกม (`btnLoadWorldSlot`) ไม่ล้างแคช `MS.terrSig` / `MS.ownSig` / `MS.baseKey` ทำให้ `MS.terr` ยึดอ้างอิงอ็อบเจกต์เมืองเก่าก่อนโหลดค้างถาวร (แผนที่ดินแดนไม่ขยับอีกเลยหลังโหลดเซฟ)
- **ระดับความรุนแรง:** P0
- **ตำแหน่งโค้ด:**
  - `src/ui.js:638-643, 684-685` (`buildTerritory`)
  - `src/ui.js:760-775` (`updateOwnership`)
  - `src/ui.js:1571-1574` (`handleMapTap` empty-tap owner lookup)
  - `src/ui.js:12422-12436` (`btnLoadWorldSlot` click handler)
- **สาเหตุและหลักฐานเชิงนิติวิทยา (Node.js Evidence):**
  1. `buildTerritory()` เก็บ reference ของอ็อบเจกต์เมืองไว้ใน `MS.terr[g].cells[i].c` และใช้ `MS.terrSig` ซึ่งแฮชเพียง `cities.length` กับพิกัด `(c.x, c.y, c.geo[0])` เท่านั้น:
     ```js
     // src/ui.js:639-643
     const cities = Object.values(world.cities);
     let h = cities.length;
     cities.forEach((c) => { h = (h * 31 + c.x * 7 + c.y * 13 + (c.geo ? c.geo[0] : 0)) | 0; });
     const sig = cities.length + ':' + h;
     if (MS.terr && MS.terrSig === sig) return MS.terr;
     ```
  2. เมื่อผู้ใช้กดโหลดเซฟ (`src/ui.js:12429-12431`):
     ```js
     world = JSON.parse(raw);
     Engine.migrateWorld(world);
     renderAll();
     ```
     ระบบ **ไม่เคยรีเซ็ต `MS.terrSig = ''`, `MS.ownSig = ''`, `MS.baseKey = ''`, `MS.cityPos = {}`** เลย (`grep` ทั่วทั้ง `src/ui.js` พบการรีเซ็ต `MS.terrSig = ''` แค่จุดเดียวคือบรรทัด `1537` ใน `addCityMode`)
  3. ผลการพิสูจน์ด้วย Node.js (`probe_verify.js`):
     ```text
     sig1 (before load): 474:-1112061919
     sig2 (after load + capture CITY_TH_BKK -> CN): 474:-1112061919
     sig1 === sig2: true
     w1.cities.CITY_TH_BKK === w2.cities.CITY_TH_BKK: false
     ```
  4. เนื่องจากเซฟเกมทั่วไปมี 474 เมืองและพิกัดเดิม `sig === MS.terrSig` จึงเป็น `true` เสมอ ส่งผลให้ `buildTerritory()` คืนค่า `MS.terr` ก้อนเดิมที่ `cell.c` ยังชี้ไปยัง **อ็อบเจกต์ `world.cities` ตัวเก่าที่ถูกแทนที่ไปแล้ว**
- **ผลกระทบ:**
  - หลังโหลดเซฟเกม สีดินแดน (ทุกโหมดสี), ลายขีดเมืองถูกยึดครอง (`T.hatch`), เส้นแบ่งอธิปไตย (`T.frontier`), และการแตะพื้นที่ว่างเพื่อตรวจเจ้าของดินแดน (`MS.terr[country.g].cells`) จะ **แข็งค้างอยู่ที่สถานะก่อนโหลดตลอดไป** ไม่สะท้อนการยึดเมือง ความไม่สงบ หรือการเปลี่ยนแปลงใดๆ ในเซฟที่โหลดมา จนกว่าจะรีเฟรชหน้าเว็บหรือสร้างเมืองใหม่
- **แนวทางแก้ไข:**
  - ใน `btnLoadWorldSlot` (และทุกจุดที่เปลี่ยนตัวแปร `world`) ต้องรีเซ็ต `MS.terr = null; MS.terrSig = ''; MS.ownSig = ''; MS.baseKey = ''; MS.cityPos = {};` ก่อนเรียก `renderAll()` และควรเก็บ `cell.cityId` แทนการเก็บ object reference `cell.c` โดยตรงแล้ว lookup `world.cities[cell.cityId]` สดใน `updateOwnership()`

---

### `R2W3-02-02` — โหมดสีแผนที่ `resources` พัง 100% (474/474 เมืองเป็นสีเทา `#64748b` ล้วน) จากชื่อฟิลด์ผิดและเกณฑ์ Threshold สูงเกินค่าสูงสุดจริง
- **ระดับความรุนแรง:** P1
- **ตำแหน่งโค้ด:**
  - `src/ui.js:704-711` (`cityBaseColor`, โหมด `'resources'`)
  - `index.html:180` (`<option value="resources">🛢️ สีพื้นที่: ทรัพยากร (Resources)</option>`)
- **สาเหตุและหลักฐานเชิงนิติวิทยา (Node.js Evidence):**
  ใน `cityBaseColor()` (`src/ui.js:704-711`):
  ```js
  if (mode === 'resources') {
    const r = c.resources || {};
    if ((r.oil || 0) >= 68 || (r.gas || 0) >= 68) return '#f59e0b';
    if ((r.semiconductors || 0) >= 68) return '#38bdf8';
    if ((r.iron || 0) >= 68 || (r.rareEarth || 0) >= 65) return '#a855f7';
    if ((r.food || 0) >= 72) return '#10b981';
    return '#64748b';
  }
  ```
  ผลการตรวจฟิลด์จริงจาก `Engine.createInitialWorld()` ครบทั้ง 474 เมือง (`probe_overlays.js` & `probe_deep.js`) พบความผิดพลาดซ้อนกัน 2 ชั้น:
  1. **ชื่อฟิลด์ไม่ตรงกับ Engine**: โค้ดอ่าน `r.rareEarth` (`0/474` เมือง) และ `r.food` (`0/474` เมือง) ขณะที่คีย์จริงบน `c.resources` คือ `rareEarths` และ `foodGrain` (ครบ 12 คีย์: `oil, gas, coal, iron, copper, rareEarths, uranium, foodGrain, water, timber, semiconductors, chemicals`)
  2. **เกณฑ์ Threshold ไม่มีเมืองใดถึงได้จริง**: ค่าสูงสุดทั่วโลกของทุกฟิลด์ใน `c.resources` ต่ำกว่าเกณฑ์ `65–72` ทั้งหมด:
     - `oil`: `min=2, p50=6, p90=10, max=45` (เกณฑ์ `>= 68`)
     - `gas`: `min=3, p50=6, p90=10, max=44` (เกณฑ์ `>= 68`)
     - `semiconductors`: `min=5, p50=5, p90=5, max=49` (เกณฑ์ `>= 68`)
     - `iron`: `min=4, p50=7, p90=24, max=40` (เกณฑ์ `>= 68`)
     - `rareEarths`: `min=3, p50=5, p90=7, max=41` (เกณฑ์ `>= 65`)
     - `foodGrain`: `min=6, p50=14, p90=17, max=50` (เกณฑ์ `>= 72`)
  3. ผลลัพธ์การกระจายสีในโหมด `resources`: **`{ '#64748b': 474 }` (1 สีเดียวทั้งโลก)**
- **ผลกระทบ:**
  - โหมดสีทรัพยากรบนแผนที่ใช้งานไม่ได้จริง 100% ผู้สังเกตการณ์เห็นทั้งโลกเป็นสีเทาเรียบเหมือนกันหมด
- **แนวทางแก้ไข:**
  - แก้คีย์เป็น `r.rareEarths` และ `r.foodGrain` และปรับเกณฑ์ให้สอดคล้องกับการกระจายค่าจริง (เช่น `>= 20` สำหรับ oil/gas/semiconductors/rareEarths, `>= 24` สำหรับ iron, `>= 28` สำหรับ foodGrain หรือเทียบทรัพยากรเด่นสุดของเมืองนั้นเทียบค่า p90)

---

### `R2W3-02-03` — โหมดสีแผนที่ `currency_stability` พัง 100% (474/474 เมืองเป็นสีฟ้า `#38bdf8` ล้วน) เพราะอ่านฟิลด์ `centralBank.currencyStrengthIndex` ที่ไม่มีอยู่จริง
- **ระดับความรุนแรง:** P1
- **ตำแหน่งโค้ด:**
  - `src/ui.js:748-752` (`cityBaseColor`, โหมด `'currency_stability'`)
  - (ลามไปตาราง/การ์ดการเงินใน `src/ui.js:6187, 8421, 8492` ที่อ่าน `currencyStrengthIndex` เช่นเดียวกัน)
- **สาเหตุและหลักฐานเชิงนิติวิทยา (Node.js Evidence):**
  ใน `cityBaseColor()` (`src/ui.js:748-752`):
  ```js
  if (mode === 'currency_stability') {
    const st = world.states[c.stateId];
    const idx = st?.centralBank?.currencyStrengthIndex ?? 100;
    return idx >= 104 ? '#10b981' : idx >= 95 ? '#38bdf8' : idx >= 82 ? '#f59e0b' : '#ef4444';
  }
  ```
  ผลการตรวจสอบ `st.centralBank` ครบทั้ง 60 รัฐ (`probe_overlays.js` & `probe_deep.js`) ทั้งที่ Tick 0 และหลังจำลอง 60 วัน:
  - `st.centralBank.currencyStrengthIndex` มีค่า **`undefined` ในทั้ง 60/60 รัฐ** (ไม่ปรากฏใน `src/engine.js` เลยแม้แต่บรรทัดเดียว)
  - ฟิลด์ที่มีอยู่จริงบน `st.centralBank` คือ `currencyStability` (เช่น `TH: 97`, `US: 96`, `TR: 71`, `AR: 68`) และ `exchangeRateIndex` (`100`)
  - เพราะ `idx` ตก fallback `?? 100` เสมอ (`100 >= 95`) ผลลัพธ์การกระจายสีทั้งที่ Tick 0 และ Tick 60 คือ **`{ '#38bdf8': 474 }` (สีฟ้าสีเดียวทั้งโลก)**
- **ผลกระทบ:**
  - โหมดสีความแข็งค่าสกุลเงินไม่สามารถแยกความแตกต่างระหว่างประเทศที่ค่าเงินมั่นคง (`US`/`TH`) กับประเทศเงินเฟ้อสูง (`TR`/`AR`) ได้เลย
- **แนวทางแก้ไข:**
  - เปลี่ยนไปอ่าน `st?.centralBank?.currencyStability ?? st?.centralBank?.exchangeRateIndex ?? 80` พร้อมปรับเกณฑ์สีให้เหมาะกับสเกล `0–100` (เช่น `>= 90` เขียว, `>= 78` ฟ้า, `>= 65` ส้ม, `< 65` แดง) และแก้ชื่อฟิลด์ที่จุด `6187, 8421, 8492` ให้สอดคล้องกัน

---

### `R2W3-02-04` — กองเรือบรรทุกเครื่องบิน `CSG_EU_QE` (Charles de Gaulle) เกิดบนแผ่นดินประเทศโปรตุเกส (`PT`) + เมือง `CITY_GR_NIC` อยู่ในโพลีกอนตุรกี (`TR`) + ฐานบินอีก 2 แห่งอยู่นอกประเทศเจ้าของ
- **ระดับความรุนแรง:** P1
- **ตำแหน่งโค้ด:**
  - `src/engine.js` (พิกัดตั้งต้น `CSG_EU_QE`: `x: 435, y: 215`)
  - `src/geo_data.js` (`W26_GEO.cityGeo.CITY_GR_NIC`, `W26_GEO.campGeo.AFB_EU_RAMSTEIN`, `W26_GEO.campGeo.AFB_ME_DHAFR`)
  - `src/ui.js:443` (`MAP_TH_CAMP.AFB_EU_RAMSTEIN: 'แรมสไตน์'`)
- **สาเหตุและหลักฐานเชิงนิติวิทยา (Node.js Evidence):**
  จากการรัน Point-in-Polygon ครบทุกโพลีกอนประเทศ (243 โพลีกอน) กับทั้ง 6 กองเรือ, 474 เมือง, และ 121 ค่ายทหาร (`probe_geo.js`) พบจุดผิดพลาดทางภูมิศาสตร์ **เพิ่มเติมจาก Wave 3** จำนวน 4 จุด:
  1. **กองเรือบรรทุกเครื่องบินบนบก**: `CSG_EU_QE` (`"CSG-FR Charles de Gaulle (European Naval Task Force)"`, สังกัด `FR`) มีพิกัดเกม `[435, 215]` ซึ่ง `gameToDisp(435, 215)` = **`[3429, 1474]`** ตกอยู่ **บนแผ่นดินประเทศโปรตุเกส (`PRT`, group `PT`)** กลางคาบสมุทรไอบีเรีย ไม่ได้อยู่ในทะเลเมดิเตอร์เรเนียนหรือแอตแลนติก!
  2. **เมืองอยู่ในโพลีกอนประเทศคู่ขัดแย้ง**: `CITY_GR_NIC` (`"Nicosia / Limassol Eastern Med Watch (นิโคเซีย ไซปรัส)"`, สังกัด `GR`) มีพิกัด `[4268, 1560]` ซึ่งตกอยู่ในโพลีกอน **`CYN` (N. Cyprus, `group: 'TR'`)** แทนที่จะอยู่ในโพลีกอนของ `CYP` (`group: 'GR'`)
  3. **ฐานบินอยู่นอกประเทศเจ้าของเพิ่มเติม 2 แห่ง** (นอกเหนือจาก 3 แห่งใน `W3-02-04`):
     - `AFB_EU_RAMSTEIN` (`"SHAPE Brussels / Eindhoven Joint Allied Airbase"`, สังกัด `NL`): พิกัด `[3752, 1215]` อยู่ใน **เยอรมนี (`DEU`/`DE`)** (ตำแหน่งฐานทัพ Ramstein เดิม และป้ายชื่อใน `src/ui.js:443` ยังเป็น `'แรมสไตน์'`)
     - `AFB_ME_DHAFR` (`"Al Dhafra Joint Airbase"`, สังกัด `ME`): พิกัด `[4691, 1799]` อยู่ใน **สหรัฐอาหรับเอมิเรตส์ (`ARE`/`AE`)** ไม่ได้อยู่ในกลุ่มประเทศ `ME` (โอมาน/กาตาร์/คูเวต/บาห์เรน)
- **ผลกระทบ:**
  - ผู้สังเกตการณ์เห็นเรือบรรทุกเครื่องบินฝรั่งเศสจอดอยู่กลางแผ่นดินโปรตุเกส, เมืองของกรีซวางทับพื้นที่สีแดงของตุรกี, และฐานทัพอากาศของเนเธอร์แลนด์/ตะวันออกกลางวางอยู่ในเยอรมนีและยูเออี ขัดต่อ Geographic Realism อย่างชัดเจน
- **แนวทางแก้ไข:**
  - ย้ายพิกัดตั้งต้น `CSG_EU_QE` ไปน่านน้ำทะเลเมดิเตอร์เรเนียนนอกชายฝั่งตูลง (เช่น display `~[3720, 1410]`) โดยยืนยันด้วย `!isLandAt(dx, dy)`
  - ขยับ `CITY_GR_NIC` ลงใต้เล็กน้อยเข้าสู่โพลีกอน `CYP` (`GR`) เช่น `[4266, 1569]`
  - ย้าย `AFB_EU_RAMSTEIN` ไปไอนด์โฮเฟน/บรัสเซลส์ในกลุ่ม `NL` (พร้อมแก้ป้าย `MAP_TH_CAMP`) และย้าย `AFB_ME_DHAFR` ไป Al Udeid (กาตาร์) ในกลุ่ม `ME` หรือโอนสังกัดเป็น `AE`

---

### `R2W3-02-05` — ความคลาดเคลื่อนของ TPS (`gameToDisp` vs `GEO.cityGeo`) สูงสุด 536 หน่วย (~2,500+ กม.) ทำให้เส้นขบวนส่งกำลัง/แนวรบหลุดจากเมือง และ `mapCenter` ของ 16/60 รัฐตกทะเลหรือเข้าประเทศเพื่อนบ้าน
- **ระดับความรุนแรง:** P1
- **ตำแหน่งโค้ด:**
  - `src/ui.js:464-483` (`tpsEval`, `gameToDisp`)
  - `src/ui.js:1055-1056` (`L.intel` ใช้ `gameToDisp(st.mapCenter)`)
  - `src/ui.js:1075, 1081` (`L.alliances_lines` ใช้ `gameToDisp(st.mapCenter)`)
  - `src/ui.js:1096, 1109, 1122, 1155` (`L.convoys`, `L.sorties`, `L.fronts`, `L.armies` ใช้ `gameToDisp`)
- **สาเหตุและหลักฐานเชิงนิติวิทยา (Node.js Evidence):**
  ตัวเมืองถูกวาดด้วยพิกัดจริง `GEO.cityGeo[c.id]` แต่ขบวนส่งกำลัง (`convoys`), ฝูงบิน (`sorties`), แนวรบ (`fronts`), กองทัพสนาม (`fieldArmies`), เส้นข่าวกรอง (`intel`), และเส้นพันธมิตร (`alliances_lines`) แปลงพิกัดเกม `(x, y)` ผ่าน Thin-Plate Spline `gameToDisp()` จากจุดควบคุม 324 จุด ซึ่งมีความคลาดเคลื่อนรุนแรงมากในซีกโลกใต้ อเมริกาใต้ โอเชียเนีย และเอเชียกลาง (`probe_geo.js`):
  1. **ความคลาดเคลื่อนระหว่าง `gameToDisp(c.x, c.y)` กับ `GEO.cityGeo[c.id]` สูงสุด (หน่วย Display, 1 หน่วย ≈ 5.56 กม. ที่เส้นศูนย์สูตร):**
     - `CITY_AR_USH` (Ushuaia, AR): คลาดเคลื่อน **536 หน่วย** (`[2234, 3516]` vs `[2205, 2981]` — หลุดขึ้นเหนือไป ~2,500+ กม.)
     - `CITY_PE_PUQ` (Punta Arenas, PE): คลาดเคลื่อน **472 หน่วย**
     - `CITY_NZ_CHC` (Christchurch, NZ): **262 หน่วย** | `CITY_AU_TSV`: **249 หน่วย** | `CITY_NZ_WLG`: **217 หน่วย** | `CITY_AU_ASP`: **191 หน่วย**
     - `CITY_CO_BOG` (Bogotá, CO): **175 หน่วย** (หลุดเข้าประเทศบราซิล) | `CITY_CO_UIO`: **171 หน่วย** | `CITY_CO_CTG`: **145 หน่วย** | `CITY_KZ_TAS`: **137 หน่วย**
  2. **`gameToDisp(st.mapCenter)` ของ 16 จาก 60 รัฐ (26.7%) ตกอยู่นอกโพลีกอนประเทศตนเอง:**
     - **หลุดเข้าไปอยู่ในประเทศเพื่อนบ้าน 5 รัฐ**: `ME → ซาอุดีอาระเบีย (SA)`, `SG → มาเลเซีย (MY)`, `PK → อินเดีย (IN)`, `LA → ไทย (TH)`, `CO → บราซิล (BR)`
     - **ตกทะเล 11 รัฐ**: `VN`, `ID`, `PH`, `IL`, `AE`, `FI`, `DK`, `IE`, `TW`, `SN`, `NZ`
- **ผลกระทบ:**
  - เมื่อเปิดเลเยอร์ `convoys`, `fronts`, `armies`, `intel`, หรือ `alliances_lines` เส้นและไอคอนจะลอยอยู่กลางทะเลหรือเริ่มต้นจากประเทศอื่น (เช่น เส้นข่าวกรองของปากีสถานเริ่มจากอินเดีย, เส้นของลาวเริ่มจากไทย, ขบวนเสบียงไปอูซัวยาหยุดห่างจากเมืองหลายร้อยพิกเซล)
- **แนวทางแก้ไข:**
  - สำหรับ `L.intel` และ `L.alliances_lines` ให้ใช้พิกัดเมืองหลวง (`cityDisp(capitalCity)`) ของรัฐนั้นแทน `gameToDisp(st.mapCenter)`
  - สำหรับ `L.convoys` ที่มี `fromCityId`/`toCityId` (หรือ `fromId`/`toId`) ให้ interpolate เชิงเส้นระหว่าง `cityDisp(from)` กับ `cityDisp(to)` ตาม `progress` แทนการแปลงผ่าน `gameToDisp` และสร้างตาราง TPS `GEO.g2d` ใหม่โดยเพิ่มจุดควบคุมในซีกโลกใต้ (อเมริกาใต้/โอเชียเนีย/เอเชียกลาง) ให้ครบทั้ง 474 เมือง

---

### `R2W3-02-06` — ขาด Map Overlay / Color Mode สำหรับ 3 ระบบจำลองหลัก (Nuclear/DEFCON, Refugee Flows, และ Trade War / Naval Blockade)
- **ระดับความรุนแรง:** P1
- **ตำแหน่งโค้ด:**
  - `src/ui.js:499` (`uiState.mapLayers`), `689-759` (`cityBaseColor`), `1000-1383` (`renderOverlay`)
  - `index.html:174-217` (`#selMapColorMode`, `#mapLayersPanel`)
  - `src/engine.js` (`st.nuclear`, `world.refugeeV230`, `st.migrationV230`, `world.tradeWarV230`, `st.strategicResources.blockadedBy`, `st.sanctionedBy`)
- **สาเหตุและหลักฐานเชิงนิติวิทยา (Node.js Evidence):**
  จากการตรวจสอบโครงสร้าง `world` และ `world.states` ใน `probe_deep.js` พบว่า Engine จำลอง 3 ระบบสำคัญเหล่านี้ตลอดเวลา (เช่น ที่ Tick 60 มี `blockadedBy` ทำงานอยู่แล้ว 2 รัฐ, `US.nuclear` มี `warheads: 1700, defcon: 5, programProgress: 100`, มี `world.refugeeV230` และ `world.tradeWarV230`) **แต่ใน `src/ui.js` (บรรทัด 400–1945) และ `index.html` (บรรทัด 174–217) ไม่มีการอ่านหรือแสดงผลทั้ง 3 ระบบบนแผนที่เลย** (นอกเหนือจาก `disasterV240` ที่รายงานแล้วใน `W3-02-07`):
  1. **Nuclear / DEFCON**: ไม่มีโหมดสีระดับ DEFCON/คลังหัวรบ หรือไอคอนเตือนภัยนิวเคลียร์
  2. **Refugee / Migration Flows (`world.refugeeV230`)**: ไม่มีเส้นลูกศรหรือคลื่นผู้ลี้ภัยข้ามแดนระหว่างประเทศต้นทาง–ปลายทาง
  3. **Trade War / Naval Blockade (`world.tradeWarV230`, `st.strategicResources.blockadedBy`)**: แม้ `carrierInspectorBlock` (`src/ui.js:1826`) จะแสดงข้อความปิดล้อมทางทะเล แต่บนแผนที่ไม่มีวงแหวน/เส้นปิดล้อมท่าเรือหรือสัญลักษณ์รัฐที่ถูกคว่ำบาตร/สงครามการค้า
- **ผลกระทบ:**
  - ในโหมด Pure Observer ผู้สังเกตการณ์ไม่สามารถเห็นวิกฤตนิวเคลียร์ การปิดล้อมทางทะเล สงครามการค้า หรือกระแสผู้ลี้ภัยในมุมมองภูมิรัฐศาสตร์บนแผนที่โลกได้
- **แนวทางแก้ไข:**
  - เพิ่มโหมดสี `nuclear` (ตาม `st.nuclear.defcon` / `warheads`) และ `trade_sanctions` (ตาม `blockadedBy` / `sanctionedBy` / `tradeWarV230`) ใน `#selMapColorMode` และเพิ่มเลเยอร์ `refugees` / `blockades` ใน `renderOverlay()`

---

### `R2W3-02-07` — ฐานทัพที่ถูกซ่อนตาม LOD (`z < 4.5` ทั้ง 121 ฐาน) ถูกดันเข้า `MS.hits` ก่อน `if (!show) return;` ทำให้คลิกโดนค่ายล่องหน + คำนวณ `dispToGame` (TPS 475 จุด) ทิ้งฟรีทุกครั้งที่แตะ
- **ระดับความรุนแรง:** P2
- **ตำแหน่งโค้ด:**
  - `src/ui.js:1227-1229` (`camps`), `1249-1251` (`carriers`), `1273-1275` (`armies`)
  - `src/ui.js:1503-1526` (`hitTestMap`, `handleMapTap`)
- **สาเหตุและหลักฐานเชิงนิติวิทยา:**
  1. Wave 3 (`W3-02-10`) ตรวจพบเฉพาะกรณีเมือง (`1190`) แต่ใน `renderOverlay()` พบแพตเทิร์นบั๊กเดียวกันใน **ฐานทัพ (`camps`, `1228`), กองเรือ (`carriers`, `1250`), และกองทัพสนาม (`armies`, `1274`)**:
     ```js
     // src/ui.js:1227-1229
     const show = (z >= 4.5 || sel || tracked) && inView(x, y, 20);
     hits.push({ kind: 'camp', id: camp.id, sx: x, sy: y, dx: p[0], dy: p[1], shown: show, rank: 0, title: mapCampName(camp), tracked });
     if (!show) return;
     ```
     ที่ระดับซูมปกติ (`z = 1.0 – 4.4`) ฐานทัพทั้ง **121 แห่ง** ไม่ถูกวาดบนจอเลย (`show === false`) แต่ทั้งหมดถูกใส่เข้า `MS.hits` และใน `hitTestMap()` (`R = 26px`) ยังรับคลิกและถูกใส่เข้าชิป `📍 จุดใกล้กัน` (`uiState.mapNearby`)
  2. ใน `handleMapTap()` (`src/ui.js:1526`): บรรทัด `const coords = dispToGame(wp.x, wp.y);` รัน `tpsEval(GEO.d2g, ...)` ซึ่งวนลูป **475 จุดควบคุม × `Math.log`** ใน **ทุกครั้งที่แตะแผนที่** แม้ว่าตัวแปร `coords` จะถูกใช้งานเฉพาะเมื่อเปิด `uiState.addCityMode` (หรือ dead branch `carrierMoveMode`) เท่านั้น
- **ผลกระทบ:**
  - ผู้ใช้ซูมดูภาพรวมโลก (`z < 4.5`) แล้วแตะพื้นที่ว่างเพื่อดูข้อมูลประเทศ แต่กลับเปิด Inspector ของฐานทัพที่มองไม่เห็นบนจอ และเสียเวลาคำนวณ TPS 475 จุดฟรีทุกการแตะ
- **แนวทางแก้ไข:**
  - ย้าย `if (!show) return;` ขึ้นมาก่อน `hits.push(...)` สำหรับ `camps`, `carriers`, และ `armies` (คงไว้เฉพาะรายการที่มองเห็นจริง) และย้าย `dispToGame(wp.x, wp.y)` เข้าไปไว้ในบล็อก `if (uiState.addCityMode)` เท่านั้น

---

### `R2W3-02-08` — เส้น `alliances_lines` และ `intel` ข้ามเส้นแบ่งวัน (Antimeridian) ลากผ่ากลางทวีป + ตัดทิ้งพันธมิตรที่ 9–13 (`slice(0, 8)`) + `intel` ไม่กรองปฏิบัติการที่จบแล้ว (`op.active`)
- **ระดับความรุนแรง:** P2
- **ตำแหน่งโค้ด:**
  - `src/ui.js:744-747` (`cityBaseColor` โหมด `intelligence_activity`)
  - `src/ui.js:1051-1091` (`renderOverlay` `L.intel` และ `L.alliances_lines`)
- **สาเหตุและหลักฐานเชิงนิติวิทยา (Node.js Evidence):**
  1. **Antimeridian Wrap Artifact**: `renderOverlay()` วาดเส้นตรง `g.moveTo(ax, ay); g.lineTo(bx, by);` โดยไม่ตรวจระยะข้ามเส้นแวง `180°` (`|a[0] - b[0]| > MAP_W / 2`) ผลจาก `probe_deep.js` พบเส้นข้ามแปซิฟิกลากย้อนผ่ากลางยุโรป/เอเชียทันทีตั้งแต่ Tick 0:
     - `ALLIANCE_INDO_PACIFIC_QUAD`: `US(x=1748) → JP(6377)` (`dx=4629`), `US → AU(6440)` (`dx=4692`), `US → KR(6162)` (`dx=4415`), `US → NZ(7078)` (`dx=5330` = 74% ของความกว้างแผนที่โลก!)
     - `INTELOP_US_CN_1` & `INTELOP_CN_US_2`: `US(1748) ↔ CN(5847)` (`dx=4099`) และไอคอนสายลับ `🕵` ที่กึ่งกลาง `(ax+bx)*0.5` ไปโผล่กลางมหาสมุทรแอตแลนติก/ยุโรปแทนแปซิฟิก!
  2. **Silent Truncation ของพันธมิตร**: `world.alliances` มี **13 กลุ่มตั้งแต่เริ่มต้น** (และเพิ่มขึ้นได้ระหว่างเล่น) แต่บรรทัด `1072` เขียน `(world.alliances || []).slice(0, 8).forEach(...)` ทำให้ **5 พันธมิตรตั้งต้น** (`ALLIANCE_AFRICAN_UNION`, `ALLIANCE_AMERICAS_TRADE`, `ALLIANCE_RESIST_EAST_EUROPE`, `ALLIANCE_RESIST_FIRST_ISLAND`, `ALLIANCE_RESIST_MESOPOTAMIA_SHIELD`) และพันธมิตรที่ก่อตั้งใหม่ทั้งหมด **ไม่เคยถูกวาดเส้นเลย**
  3. **แสดงปฏิบัติการข่าวกรองที่หมดอายุแล้ว**: `engine.js` เก็บประวัติ `world.intelligenceOps` สูงสุด 45 รายการโดยตั้ง `op.active = false` เมื่อจบภารกิจ แต่ทั้ง `src/ui.js:745` (`intelligence_activity`) และ `src/ui.js:1051` (`L.intel`) ไม่กรอง `op.active` ทำให้ปฏิบัติการเก่าที่จบไปแล้วค้างสีและเส้นบนแผนที่ตลอดไป
- **ผลกระทบ:**
  - แผนที่ดูรกด้วยเส้นข้ามทวีปผิดทิศทาง, ทวีปแอฟริกาและอเมริกาใต้ไม่มีเส้นพันธมิตรแสดงเลย, และเลเยอร์ข่าวกรองแสดงข้อมูลล้าสมัย
- **แนวทางแก้ไข:**
  - เพิ่มฟังก์ชันวาดเส้นรองรับ Antimeridian (แบ่งเส้นออก 2 ช่วงทะลุขอบซ้าย/ขวา `x=0` และ `x=MAP_W` เมื่อ `|bx - ax| > MAP_W / 2`)
  - เอา `.slice(0, 8)` ออกใน `L.alliances_lines` และเพิ่ม `.filter((op) => op.active)` ในทั้ง `src/ui.js:745` และ `1051`

---

### `R2W3-02-09` — โพลีกอนพื้นที่เป็นศูนย์ (`area === 0`) 5 แห่ง, รัฐสิงคโปร์ (`SG`) เล็กจนคลิกโพลีกอนไม่ได้ (`0.35×0.15px` ที่ `z=1`), คู่เมืองซ้อนประชิด `< 5` หน่วย 19 คู่, และป้ายชื่อรัฐ/ประเทศหลุดนอกโพลีกอน
- **ระดับความรุนแรง:** P2
- **ตำแหน่งโค้ด:**
  - `src/geo_data.js` (`W26_GEO.countries`, `W26_GEO.cityGeo`)
  - `src/ui.js:548-563, 593-601, 1300-1322` (`initGeo`, `countryAt`, `bigLabels`)
- **สาเหตุและหลักฐานเชิงนิติวิทยา (Node.js Evidence):**
  ผลจากการสแกน SVG Path ทั้ง 243 ประเทศและ 474 เมือง (`probe_geo.js` & `probe_verify.js`):
  1. **Zero-area / Degenerate Polygons (5 แห่ง)**: `MHL` (Marshall Is., `g:'NZ'`, `zeroAreaRings: 1`), `MDV` (Maldives, `g:'IN'`, `zeroAreaRings: 1`), `BLM` (`FR`), `IOT` (`GB`), `MAC` (`CN`) มี `area === 0` และอีก 55 ประเทศมี `area < 50` ตร.หน่วย
  2. **Unclickable Tiny Playable State (`SG`)**: รัฐสิงคโปร์ทั้งรัฐมีพื้นที่รวมเพียง **`14` ตร.หน่วย** (ขนาด `7 × 3` display units) ที่ `z = 1` บนมือถือ (`w = 360px, s = 0.05`) โพลีกอนสิงคโปร์มีขนาดเพียง **`0.35 × 0.15` CSS pixels** และบนเดสก์ท็อป (`1200px`) เพียง **`1.17 × 0.5` px** ทำให้แทบมองไม่เห็นสีดินแดนและคลิกโดนโพลีกอนไม่ได้จนกว่าจะซูม >20x (และ 2 ใน 4 เมืองของ `SG` คือ `CITY_SG_JUR`, `CITY_SG_CHG` อยู่นอกโพลีกอนลงทะเล)
  3. **เมืองซ้อนทับระยะประชิดมาก (ไม่นับ `CITY_JP_YOK`/`CITY_JP_OSA` จาก W3)**: พบ **57 คู่เมือง** ห่างกัน `< 12` หน่วย โดย **19 คู่** ห่างกัน `<= 4.5` หน่วย เช่น `CITY_ID_NUS`–`CITY_ID_BPN` (`d = 1.00`), `CITY_EG_CAI`–`CITY_EG_GIZ` (`d = 1.41`), `CITY_MY_JHB`–`CITY_SG_WDL` (`d = 1.41`), `CITY_TH_BKK`–`CITY_TH_NBI` (`d = 2.00`), `CITY_SG_SIN`–`CITY_SG_WDL` (`d = 2.00`), `CITY_PH_MNL`–`CITY_PH_QZN` (`d = 2.24`), `CITY_PK_ISB`–`CITY_PK_RWP` (`d = 2.24`), `CITY_TH_NKI`–`CITY_LA_VTE` (`d = 2.83`) — ที่ `z < 15` จุดเหล่านี้ซ้อนเป็นจุดเดียวกันและต้องซูมลึกมากจึงจะแยกคลิกได้
  4. **ป้ายชื่อรัฐและประเทศหลุดนอกโพลีกอน**: `median(xs), median(ys)` (`src/ui.js:1306`) ทำให้ป้ายชื่อของ **7/60 รัฐ** หลุดออกนอกโพลีกอนตนเอง (โดยเฉพาะ **`ME` ไปวางอยู่กลางประเทศ `AE` สหรัฐอาหรับเอมิเรตส์** และ `ID, NL, SE, DK, PE, NZ` ตกทะเล) และ `c.lx, c.ly` ของ **18 ประเทศในกลุ่มรัฐเล่นได้** (รวมถึง `ISR`, `NOR`, `VNM`, `HTI`) อยู่นอกโพลีกอนตนเอง
- **ผลกระทบ:**
  - สิงคโปร์แทบหายไปจากแผนที่โลกในโหมดสีดินแดน, ป้ายชื่อกลุ่ม `ME` ไปแปะทับประเทศ `AE` ชวนเข้าใจผิด, และเมืองแฝด/ปริมณฑลจำนวนมากคลิกแยกได้ยาก
- **แนวทางแก้ไข:**
  - เพิ่มวงแหวนเน้นสีหรือป้ายรัฐย่อสำหรับรัฐเกาะ/นครรัฐขนาดเล็ก (`area < 500` เช่น `SG`), เปลี่ยนตำแหน่งป้ายชื่อรัฐจาก `median(xs), median(ys)` ไปใช้พิกัดเมืองหลวงหรือ centroid ของโพลีกอนหลักที่ใหญ่ที่สุดของรัฐนั้น, และกรอง/ขยายโพลีกอน `area === 0` ใน `geo_data.js`

---

### `R2W3-02-10` — Gesture/Inertia เลื่อนหลุดขอบบัฟเฟอร์ `1.5×` เห็นจอว่างสีน้ำเงิน + ป้ายชื่อและเส้นกะพริบหายทุกครั้งที่เลื่อนล้อเมาส์ (140ms) + บัฟเฟอร์ `MS.base` กินแรม 51.8 MB และหาร `MS.dpr` ผิดตัวแปร
- **ระดับความรุนแรง:** P2
- **ตำแหน่งโค้ด:**
  - `src/ui.js:903-906` (`drawBase` `1.5×` offscreen canvas)
  - `src/ui.js:1022, 1372` (`renderOverlay` `if (!light)`)
  - `src/ui.js:1434, 1438-1445` (`renderTacticalMap` `MS.gesturing` skip & `drawImage`)
  - `src/ui.js:1612, 1619, 1664-1679, 1688-1696` (pan, inertia, wheel zoom)
- **สาเหตุและหลักฐานเชิงนิติวิทยา:**
  1. **Blank-Canvas Clipping ระหว่างลาก/ปัด Inertia/ซูมออก**: `drawBase()` สร้างบัฟเฟอร์ `MS.base` ใหญ่กว่าหน้าจอเพียง `1.5×` (`bw = ceil(view.w * 1.5)`) หรือมีขอบเผื่อด้านละแค่ `25%` ของหน้าจอ แต่ `renderTacticalMap()` (`1434`) ข้าม `drawBase()` ตลอดเวลาที่ `MS.gesturing === true` (รวมถึงช่วงปัดแรง `inertia` บรรทัด `1664-1679`) ส่งผลให้:
     - ลากแผนที่เกิน `25%` ของหน้าจอ หรือปัด inertia แรงๆ จะเห็น **พื้นว่างสีน้ำเงินเข้ม `#0a2742` ไม่มีทวีป** จนกว่าจะหยุดนิ่ง
     - ซูมออกด้วยล้อเมาส์/จีบนิ้วเกิน `1.5×` ในครั้งเดียวจะเห็นกรอบว่างล้อมรอบแผนที่
  2. **140ms Label/Overlay Flicker ทุกครั้งที่ซูมล้อเมาส์**: `wheel` handler (`1692-1695`) ตั้ง `MS.gesturing = true` และตั้ง `setTimeout(endGestureRender, 140)` ทำให้ `renderOverlay(view, true)` ข้ามการวาดป้ายชื่อ เส้นการค้า ขบวนส่งกำลัง และเส้นพันธมิตรทั้งหมด (`if (!light)`) ทุกครั้งที่หมุนล้อเมาส์ 1 คลิก แล้วค่อยเด้งกลับมาหลัง 140ms เกิดอาการกะพริบรุนแรง
  3. **GPU Memory & `bi.dpr` Scaling Mismatch**: บนจอเดสก์ท็อป `1600×900` ที่ `dpr = 2` บัฟเฟอร์ `MS.base` มีขนาด `4800 × 2700` = **`51.84 MB` RGBA** (รวม `MS.cv` + `MS.fx` + `shelf` ทะลุ `81 MB`) และที่บรรทัด `1443` ใช้ `(MS.base.width / MS.dpr) * ratio` แทน `bi.dpr` ซึ่งจะสเกลเพี้ยนชั่วขณะหาก `dpr` เปลี่ยน (เช่น ย้ายหน้าต่างข้ามจอ Retina/Non-Retina) ระหว่าง `MS.gesturing`
- **ผลกระทบ:**
  - ประสบการณ์การแพน/ซูมแผนที่ขาดความลื่นไหล เห็นแผนที่ขาดแหว่งขณะลากไกลหรือซูมออก และข้อความกะพริบหายทุกครั้งที่หมุนล้อเมาส์
- **แนวทางแก้ไข:**
  - ใน `renderTacticalMap()` ตรวจว่ากรอบ viewport ปัจจุบันยังอยู่ภายใน `MS.baseInfo` (`vx >= bi.vx && vx + vw <= bi.vx + bi.bw / bi.s` และ `ratio` อยู่ในช่วง `[0.7, 1.45]`) หรือไม่ หากหลุดขอบให้สั่ง `drawBase(view)` ทันทีแม้ `MS.gesturing === true`
  - คงการวาด `labels` ในช่วง `wheel` zoom (หรือใช้ `light` เฉพาะช่วง `pan`/`pinch` ที่มี pointer กดค้าง) และใช้ `bi.dpr` แทน `MS.dpr` ที่บรรทัด `1443`

---

### `R2W3-02-11` — รัฐแยกตัวเกิดใหม่ (`ST_*`) ขาดฟิลด์การเงิน/หนี้/นิวเคลียร์ทำให้ค้างค่า Fallback คงที่ในโหมดสี + สีรัฐตั้งต้นซ้ำกันเองเหลือเพียง 32 สีจาก 60 รัฐ (มี 4 คู่ภูมิภาคเดียวกันสีเหมือนกันเป๊ะ)
- **ระดับความรุนแรง:** P2
- **ตำแหน่งโค้ด:**
  - `src/engine.js:3476-3513` (`triggerNPCFoundNewState`)
  - `src/engine.js` (นิยามสีตั้งต้นของ 60 รัฐ)
  - `src/ui.js:539, 733-758` (`stateColor`, `cityBaseColor`)
- **สาเหตุและหลักฐานเชิงนิติวิทยา (Node.js Evidence):**
  1. จากการทดสอบเรียก `Engine.triggerNPCFoundNewState(world, npc, city)` ใน Node.js (`probe_verify.js`) รัฐเกิดใหม่ `ST_885` ได้รับ `color: '#f97316'` และ `mapCenter` แต่ **ขาดฟิลด์สำคัญทั้งหมดที่โหมดสีแผนที่และ Map Inspector อ่าน**:
     ```text
     Created ST_* state: { id: 'ST_885', hasCentralBank: false, hasSovereignDebt: false,
       hasNuclear: false, hasStrategicResources: false, hasGovStab: false }
     ```
     ทำให้รัฐ `ST_*` ทุกแห่งค้างค่า fallback คงที่ในโหมด `sovereign_debt` (`?? 60`), `currency_stability` (`?? 100`), และไม่มีข้อมูลธนาคารกลาง/ทรัพยากรยุทธศาสตร์
  2. จากการสแกนสีตั้งต้นของทั้ง 60 รัฐ (`probe_deep.js`) พบว่าใช้สีไม่ซ้ำกันเพียง **32 สีจาก 60 รัฐ** (มี 16 รหัสสีที่ใช้ซ้ำกัน 2–4 ประเทศ) โดยมี **4 คู่ประเทศในภูมิภาคเดียวกัน** (ห่างกัน `< 350` หน่วย) ที่ใช้รหัสสีเดียวกันเป๊ะ:
     - `#2563eb`: **`KR` ↔ `TW`** (`dist = 268`) และ **`FR` ↔ `CZ`** (`dist = 301`)
     - `#eab308`: **`DE` ↔ `RO`** (`dist = 319`)
     - `#f97316`: **`ES` ↔ `NL`** (`dist = 333`)
- **ผลกระทบ:**
  - ในโหมดสีการเมือง ประเทศในภูมิภาคเดียวกันสีเหมือนกันจนแยกพรมแดน/การยึดครองข้ามประเทศได้ยาก และรัฐเกิดใหม่ `ST_*` แสดงค่าหลอก (fallback) ในโหมดสีเศรษฐกิจ-การเงิน
- **แนวทางแก้ไข:**
  - ใน `triggerNPCFoundNewState()` ให้กำหนดค่าเริ่มต้นของ `centralBank`, `sovereignDebt`, `nuclear`, `strategicResources`, และ `governmentStability` ให้ครบตาม schema รัฐมาตรฐาน
  - กระจายสีของ 60 รัฐตั้งต้นด้วย algorithm แบบ Graph Coloring / HSL distinct palette เพื่อไม่ให้รัฐในภูมิภาคเดียวกันใช้สีซ้ำกัน

---

### `R2W3-02-12` — `MS.mouse` เก็บพิกัดเมาส์ทุก `pointermove` แต่เป็น Dead Code — ไม่มี Hover Tooltip และ Cursor แข็งค้างเป็น `cursor:grab` ตลอดเวลา
- **ระดับความรุนแรง:** P3
- **ตำแหน่งโค้ด:**
  - `src/ui.js:494` (`mouse: null`), `src/ui.js:1615` (`MS.mouse = { x: e.clientX, y: e.clientY }`)
  - `index.html:232` (`style="touch-action:none;cursor:grab"`)
- **สาเหตุและหลักฐานเชิงนิติวิทยา:**
  `grep` ทั่วทั้ง `src/ui.js` ยืนยันว่า `MS.mouse` ถูกเขียนค่าทุกครั้งที่ขยับเมาส์ (`src/ui.js:1615`) แต่ **ไม่ถูกอ่านไปใช้งานเลยแม้แต่บรรทัดเดียว** ส่งผลให้บนเดสก์ท็อป:
  - ไม่มี Hover Tooltip แสดงชื่อเมือง/ฐานทัพ/กองเรือ/ประเทศ เมื่อชี้เมาส์ค้างไว้ (ต้องคลิกเปิด Inspector ด้านล่างทุกครั้ง)
  - Cursor ค้างเป็นรูปมือ `grab` ตลอดเวลา แม้ขณะชี้บนเมืองที่คลิกได้, ชี้บน Minimap, เปิดโหมดสร้างเมือง (`addCityMode` ควรเป็น `crosshair`), หรือขณะกำลังลากแผนที่ (`grabbing`)
- **แนวทางแก้ไข:**
  - ใช้ `MS.mouse` (พร้อม throttle ผ่าน rAF และเช็คขอบจอไม่ให้ tooltip ล้น viewport) แสดง compact hover tooltip บน FX canvas เมื่อชี้โดน `MS.hits` และสลับ `cv.style.cursor` ตามบริบท (`crosshair` / `pointer` / `grabbing` / `grab`)

---

## สรุปผลการตรวจสอบที่ผ่านเกณฑ์เพิ่มเติมในรอบที่ 2 (Verified Clean Checks)
- **Antimeridian ของโพลีกอนประเทศ (`GEO.countries`)**: ไม่พบโพลีกอนใดที่มีเส้นขอบ (single segment) ลากข้ามเส้นแวง `180°` (`maxSegDx > 40% MAP_W = 0` รายการ) โพลีกอนของ `RUS`, `USA`, `FJI`, `NZL` ถูกตัดแยกซ้าย–ขวาเรียบร้อยแล้ว (มีเฉพาะ `bbox` ที่กว้างเต็มแผนที่)
- **Antimeridian ของ `strategicRoutes`**: ครบทั้ง 1,115 เส้นทางยุทธศาสตร์ไม่มีเส้นใดลากข้าม `> 50%` ของความกว้างแผนที่ (`0` รายการ) และไม่มี `toCityId` หรือ `rt.type` ที่ขาดหาย
- **ตำแหน่งชื่อทะเล (`GEO.seas`)**: ทั้ง 39 ชื่อทะเลวางอยู่ในพื้นน้ำทั้งหมด (`0` รายการตกบนบก)
- **สถานะสงครามที่จบแล้ว (`world.wars`)**: ยืนยันแล้วว่า `endWarPeace()` เรียก `setDiplomaticStatus(..., 'Peace')` ซึ่งทำการ `world.wars.splice(existingWarIdx, 1)` (`src/engine.js:2906`) จึงไม่ทิ้งแนวรบผีค้างใน `L.fronts`
- **ระยะห่างของเมืองชายฝั่ง 56 เมือง**: เมืองชายฝั่งทั้ง 56 เมืองที่ตกอยู่นอกโพลีกอนประเทศเล็กน้อย (เช่น `CITY_ME_DB`, `CITY_US_NY`, `CITY_SG_JUR`) อยู่ห่างจากขอบฝั่งประเทศตนเองไม่เกิน `1.7` หน่วย (`0` เมืองที่ห่างเกิน 5 หน่วย) ซึ่งเป็นผลปกติจากการ simplify แนวชายฝั่ง 1:10m
- **ประสิทธิภาพการคำนวณดิบใน Node.js**: `780× tpsEval` (260 convoys × 3 จุด) ใช้เวลา ~10 ms/เฟรมใน V8 (CPU เดสก์ท็อป) และ `474 cities sort + collision thinning` ใช้ ~1.53 ms/เฟรม — ยืนยันว่าคอขวดหลักบนมือถือคือการเรียก TPS ซ้ำทุก 40ms + การวาด `drawBase()` ขนาด 51.8 MB บน Main Thread
