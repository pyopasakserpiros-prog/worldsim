# รายงานการตรวจสอบเชิงลึก (Audit Report) — W3-04: Dedicated Entity Pages Part 2 (Army, Base, Carrier, Ship, Equipment, War, Battle, Company, Party, House & Other Entities)

- **รหัสผู้ตรวจสอบ (Auditor ID):** `W3-04`
- **เป้าหมายการตรวจสอบ:** World 2026 v2.7.1 (`/working_dir/c_e0709140ac013b10/world2026_dev/`)
- **วันที่ตรวจสอบ:** 2026-12-10
- **กรอบแนวคิดหลัก (Core Design Lens):** Pure Observer & Edit-Only + Strict Neutrality (อ่านอย่างเดียว / ไม่แก้ไขซอร์สโค้ด)
- **ขอบเขตที่ตรวจสอบ:**
  - `src/ui.js`: `renderDedicatedEntityPage` (บรรทัด 6490–7706) ครอบคลุม Army (7 sub-tabs), Unit, Navy, Air Force, Camp/Airbase/Forward Base, Carrier (CSG), Ship Vessel, Equipment/Aircraft/Ship Model, War, Battle, Alliance, Theater Command, Central Bank, Company, Power Network, Intel Op, Front, Government, Policy, Faction, Research Institute, Technology, Dynasty, Chronicle Report, Top Router Bar และ Inline Edit Handlers รวมถึง `navigateToEntity` (109–157) และ `bindDynamicDossierLinks` (191–245)
  - ตรวจสอบไขว้กับ `src/engine.js`: `resolveEntity` (ทุก wrapper ตั้งแต่ v1.4.0 ถึง v2.6.0), `ensureDeepMilitaryGraphV150`, `ensureWarCampaignsAndBattles`, `ensureWarMultiFrontsV200`, `ensureGlobalFinanceAndCurrencyV210`, `enrichCompaniesConnectionV200`, `entrepreneurV270`, `kinV250`, `undergroundV250`, `partyV260`, `serializeWorldForSave` และการทดสอบรันจริงด้วย Node.js (Day 0, Day 15, Day 90, จำลองสงคราม-จบสงคราม, ลบรัฐ, ตรวจสอบ Ghost EU)

---

## สรุปภาพรวมผลการตรวจสอบ (Executive Summary)

| ระดับความรุนแรง (Severity) | จำนวนที่พบ | รายการ ID |
|---|---:|---|
| **P0 (Critical / Blocker)** | 1 | `W3-04-01` |
| **P1 (High / Major Defect)** | 7 | `W3-04-02`, `W3-04-03`, `W3-04-04`, `W3-04-05`, `W3-04-06`, `W3-04-07`, `W3-04-08` |
| **P2 (Medium / Stability & UX)** | 5 | `W3-04-09`, `W3-04-10`, `W3-04-11`, `W3-04-12`, `W3-04-13` |
| **P3 (Low / Polish)** | 1 | `W3-04-14` |
| **รวมทั้งหมด** | **14** | `W3-04-01` – `W3-04-14` |

---

## รายละเอียดข้อค้นพบทั้งหมด (Verified Findings)

---

### W3-04-01 — หน้า Entity ที่ `resolveEntity` รองรับแล้ว (`party`, `summit`, `treaty`, `chokepoint`, `convoy`, `project`) ไม่มี Handler ใน `renderDedicatedEntityPage` ทำให้พ่น Raw `JSON.stringify(d)` และ `house`/`movement` ไม่สามารถเปิดหน้าเฉพาะได้
- **Severity:** `P0`
- **Category:** Missing Dedicated Entity Pages / Raw JSON Leak / Entity Graph Coverage
- **Location:**
  - `src/ui.js:7535-7539` (fallback `else { bodyHtml = ... JSON.stringify(d) ... }`)
  - `src/engine.js:36928-36944` (`party:<id>` wrapper v2.6.0 — 356 พรรคในเกมจริง)
  - `src/engine.js:20764-20796` (`summit:<id>`, `treaty:<id>` wrapper v2.3.0)
  - `src/engine.js:4921-4934` (`project:<id>`, `chokepoint:<id>`, `convoy:<id>` base resolver v1.4.0)
  - `src/ui.js:7525-7534` (มีเฉพาะ `dynasty` รุ่นเก่า ไม่เชื่อม `world.kinV250.houses` 1,758 ตระกูล และไม่มี `house:` / `movement:`)
- **Evidence & Root Cause:**
  - จากการทดสอบรัน `Engine.resolveEntity(w, uri)` ใน Node.js หลังเดินเวลา 90 วัน:
    - `party:PTY_1` → คืน `{ type: 'party', uri: 'party:PTY_1', title: '🏛️ พรรคพลังลุ่มเจ้าพระยา (Chao Phraya Basin Power Party)', badge: 'PARTY (ACTIVE)', data: p }`
    - `chokepoint:CHK_MALACCA` → คืน `{ type: 'chokepoint', ... }`
    - `convoy:CONVOY_4178` → คืน `{ type: 'convoy', ... }`
    - `project:CITY_TH_BKK` → คืน `{ type: 'project', ... }`
    - `summit:<id>` / `treaty:<id>` → คืน `{ type: 'summit' }` / `{ type: 'treaty' }`
  - แต่ใน `renderDedicatedEntityPage()` (`src/ui.js:5801-7539`) **ไม่มีสาขา `else if` สำหรับทั้ง 6 ประเภทนี้เลย** ทำให้ทุกประเภทตกลงไปที่ `else` บรรทัด 7537–7538 และแสดงผล `JSON.stringify(d)` ดิบ ๆ (รวมถึง internal keys เช่น `popHistory`, `memberIds`, `patronHouseIds`, `bannedUntilTick`) ออกสู่หน้าจอผู้ใช้โดยตรง
  - นอกจากนี้ `house:<id>` (ตระกูลใน `world.kinV250.houses` จำนวน 1,758 ตระกูล) และ `movement:<id>` (ขบวนการใน `world.undergroundV250.movements`) ไม่ถูกประกาศใน `resolveEntity` ทำให้เรียกแล้วเด้งกลับ `world:WORLD` เงียบ ๆ ส่วนหน้า `dynasty:<id>` (`src/ui.js:7525-7534`) อ่านเฉพาะ `world.dynasties` รุ่นเก่า (โชว์แค่ `prestige`, `wealthM`, `members`) โดยละเลยข้อมูล v2.5.0 (`type`, `headOfHouseId`, `feuds`, `alliances`, `claims`, `history`, `extinct`)
- **Domino Impact:**
  - ผู้เล่นที่ค้นหาพรรคการเมือง (`party:`), ช่องแคบยุทธศาสตร์ (`chokepoint:`), ขบวนส่งกำลัง (`convoy:`), ซัมมิต/สนธิสัญญา (`summit:`, `treaty:`) จาก Global Search หรือลิงก์ใน Chronicle จะเจอหน้าเว็บที่พ่นโค้ด JSON ดิบเต็มจอ ทำลายประสบการณ์ Observer Sandbox โดยสิ้นเชิง
  - ระบบตระกูล (`kinV250.houses`) และขบวนการใต้ดิน (`undergroundV250.movements`) ไม่มีหน้า Entity เฉพาะสำหรับติดตามและตรวจสอบสายสัมพันธ์
- **Recommended Fix:**
  1. เพิ่มสาขา `else if (resolved.type === 'party')`, `'summit'`, `'treaty'`, `'chokepoint'`, `'convoy'`, `'project'` ใน `renderDedicatedEntityPage()` ให้แสดง UI การ์ดภาษาไทยที่อ่านง่าย มี `entLink` เชื่อมไปยังรัฐ ผู้นำ สมาชิก และตระกูลอุปถัมภ์
  2. เพิ่ม `case 'house'` (เชื่อม `world.kinV250.houses` หรือผสานเข้ากับ `dynasty`) และ `case 'movement'` (เชื่อม `world.undergroundV250.movements`) ทั้งใน `Engine.resolveEntity` และ `renderDedicatedEntityPage()`
  3. แทนที่ fallback `JSON.stringify(d)` ด้วยการ์ดแจ้งเตือนที่เป็นมิตร (เช่น แสดง key-value ที่ปลอดภัยเฉพาะระดับบนสุด) เพื่อไม่ให้พ่น raw JSON หากมี entity type ใหม่ในอนาคต

---

### W3-04-02 — Schema Mismatch บนหน้า Central Bank (`centralbank:<id>`): แสดงผล `undefined` ทั้งชื่อธนาคารกลางและทองคำสำรอง
- **Severity:** `P1`
- **Category:** Schema Mismatch (`undefined` Display)
- **Location:**
  - `src/ui.js:7363-7372`
  - `src/engine.js:14897-14901` (`resolveEntity` v2.1.0 wrapper) และ `ensureGlobalFinanceAndCurrencyV210`
- **Evidence & Root Cause:**
  - ใน `src/ui.js:7369-7370` โค้ดอ่านฟิลด์:
    - `${cb.name}` (บรรทัด 7369)
    - `${cb.goldReservesTons}` (บรรทัด 7370)
  - แต่จากการตรวจสอบอ็อบเจกต์จริงของ `Engine.resolveEntity(w, 'centralbank:TH')` ใน Node.js:
    - ฟิลด์จริงใน `st.centralBank` คือ **`cb.bankName`** (`"ธนาคารแห่งประเทศไทย (BOT)"`) ไม่ใช่ `cb.name` (`undefined`)
    - ฟิลด์จริงของทองคำสำรองคือ **`cb.goldTonnes`** (`244`) ไม่ใช่ `cb.goldReservesTons` (`undefined`)
  - นอกจากนี้ `engine.js:14900` คืน `data: { state: st, centralBank: st.centralBank, sovereignDebt: st.sovereignDebt }` ในขณะที่ `ui.js:7364` ตั้งชื่อตัวแปรว่า `const st = d;` (ซึ่งจริง ๆ เป็น wrapper object ไม่ใช่ `state` โดยตรง แม้จะมี `.centralBank` และ `.sovereignDebt` อยู่เหมือนกันก็ตาม ทำให้หากต้องการลิงก์กลับรัฐ `st.id` จะได้ `undefined` ต้องใช้ `d.state?.id || resolved.id`)
- **Domino Impact:**
  - ทุกครั้งที่เปิดหน้าธนาคารกลางของรัฐใดก็ตาม (ครบทั้ง 60 รัฐ) จะแสดงข้อความ `🏦 undefined — สกุลเงิน ...` และ `ทองคำ: undefined ตัน` ทันที
- **Recommended Fix:**
  - แก้ `src/ui.js:7369` เป็น `${cb.bankName || cb.name || '-'}` และบรรทัด 7370 เป็น `${cb.goldTonnes ?? cb.goldReservesTons ?? 0}`
  - ใช้ `const st = d.state || d;` เพื่อเข้าถึงข้อมูลรัฐและเพิ่ม `entLink` กลับไปยังหน้ารัฐ รวมถึงลิงก์ผู้ว่าการธนาคารกลาง (`cb.governorId`)

---

### W3-04-03 — Schema Mismatch บนหน้า Research Institute (`institute:<id>`): แสดงผล `undefined/100` และ `+undefined/รอบ`
- **Severity:** `P1`
- **Category:** Schema Mismatch (`undefined` Display)
- **Location:**
  - `src/ui.js:7497-7508` (เฉพาะบรรทัด 7506)
  - `src/engine.js:9219+` (`world.researchInstitutes`)
- **Evidence & Root Cause:**
  - `src/ui.js:7506` แสดงผล:
    ```js
    <div>🏆 ชื่อเสียงวิชาการ (Prestige): <b class="text-amber-300">${ri.prestige}/100</b> • โบนัสแต้มวิจัย: <b>+${ri.researchOutput}/รอบ</b></div>
    ```
  - จากการตรวจสอบ schema จริงของ `world.researchInstitutes` ใน Node.js (เช่น `RINST_TH_NSTDA`) ฟิลด์ที่มีจริงคือ:
    `['id', 'name', 'stateId', 'cityId', 'type', 'specialty', 'outputRate', 'directorNpcId', 'projectsCompleted']`
  - ทั้ง `ri.prestige` และ `ri.researchOutput` **ไม่มีอยู่จริง** (`undefined` ทั้งคู่)
- **Domino Impact:**
  - ทุกหน้าสถาบันวิจัยที่เปิดจาก Global Search หรือหน้ารัฐ/เมืองจะแสดง `undefined/100` และ `+undefined/รอบ` 100% ของกรณี
- **Recommended Fix:**
  - แก้ `src/ui.js:7506` ให้ใช้ฟิลด์จริง `ri.outputRate` (อัตราผลผลิตวิจัย), `ri.projectsCompleted` (โครงการวิจัยที่สำเร็จ) และแสดงลิงก์ผู้อำนวยการสถาบัน `ri.directorNpcId` (`entLink('person:' + ri.directorNpcId, ...)`) พร้อม fallback หาก `ri.prestige` ไม่มีค่า

---

### W3-04-04 — Ghost `EU` Military Entities ค้างอยู่ในโลกหลังการลบรัฐ `EU` ใน v2.1.0 (`world.navies.EU`, `world.airForces.EU` และเรือรบ 6 ลำ)
- **Severity:** `P1`
- **Category:** Ghost EU Entities / Broken Cross-State References
- **Location:**
  - `src/engine.js:13052` (`delete world.states.EU`)
  - `src/ui.js:6751-6862` (Navy Page, Air Force Page)
  - `src/ui.js:7004-7068` (Ship Vessel Page)
- **Evidence & Root Cause:**
  - หลังการแยกยุโรปเป็น 18 ประเทศใน v2.1.0 (`delete world.states.EU`) โลกมี 60 รัฐ (`world.states.EU` เป็น `undefined`) แต่จากการตรวจสอบใน Node.js พบว่าโครงสร้างทหารของ `EU` ไม่ได้ถูก migrate/ลบออกครบ:
    - `world.navies` มี **61** รายการ รวม `world.navies.EU` (`stateId: 'EU'`, `navalBaseCityId: 'CITY_EU_AMS'` ซึ่งเป็นเมืองของ `NL`, `commanderId: 'NPC_1072'` ซึ่งเป็นคนของ `NL`, `carrierGroupIds: ['CSG_EU_QE']` ซึ่งเป็นกองเรือของ `FR`)
    - `world.airForces` มี **61** รายการ รวม `world.airForces.EU` (`stateId: 'EU'`, `airbaseIds: ['AFB_EU_RAMSTEIN']` ซึ่งเป็นฐานของ `NL`, `commanderId: 'NPC_1071'` ซึ่งเป็นคนของ `NL`)
    - `world.ships` มีเรือรบ **6 ลำ** ที่ยังมี `stateId: 'EU'` ได้แก่ `SHIP_CSG_EU_QE_FLAG`, `SHIP_CSG_EU_QE_DDG1`, `SHIP_CSG_EU_QE_SSN1`, `SHIP_EU_FFG1`, `SHIP_EU_LHD1`, `SHIP_EU_AOE1` ทั้งหมดผูก `taskForceId: 'CSG_EU_QE'` (ซึ่งถูกย้ายไปเป็นของ `FR` แล้ว)
  - เมื่อเปิดหน้า `navy:EU`, `airforce:EU` หรือเรือทั้ง 6 ลำใน `renderDedicatedEntityPage`:
    - `world.states['EU']` เป็น `undefined` จึงแสดง `ประเทศ/รัฐ: EU` เป็นข้อความธรรมดากดไม่ได้
    - บนหน้าเรือรบ (`ui.js:7035-7036`) กองเรือชี้ไป `navy:EU` (Ghost EU) แต่ Task Force ชี้ไป `carrier:CSG_EU_QE` (ฝรั่งเศส `FR`) ทำให้ข้อมูลสังกัดขัดแย้งกันเอง
- **Domino Impact:**
  - Ghost EU Navy, Air Force และเรือรบ 6 ลำโผล่ใน Military Hub และ Global Search ทำให้ผู้เล่นเปิดเข้าไปเจอประเทศผี (`EU`) ที่ข้อมูลฐานทัพ ผู้บัญชาการ และกองเรือชี้ข้ามประเทศมั่วระหว่าง `EU` / `NL` / `FR`
- **Recommended Fix:**
  - ใน migration v2.1.0 ของ `src/engine.js` (หลัง `delete world.states.EU`): ลบ `world.navies.EU` และ `world.airForces.EU` และโอนย้ายเรือทั้ง 6 ลำ (`SHIP_CSG_EU_QE_*`, `SHIP_EU_*`) ไปยัง `FR` (หรือลบเรือซ้ำและ sync `world.navies.FR.shipIds`)
  - ใน `src/ui.js` (`navy`, `airforce`, `ship_vessel`, `army`, `camp`, `carrier`): หาก `world.states[entity.stateId]` ไม่มีอยู่จริง ให้แสดงป้ายกำกับสถานะ `(รัฐเดิม/ไม่พบข้อมูลรัฐ)` แทนการปล่อยรหัสเปล่า

---

### W3-04-05 — สงครามที่จบแล้ว (Ended Wars) และแนวรบที่ถูกลบเด้งกลับ `world:WORLD` เงียบ ๆ ทำให้ลิงก์จาก Battle Page ขาด และ Carrier Page ไม่กรองสงครามที่จบแล้ว
- **Severity:** `P1`
- **Category:** Ended War Handling / Broken Navigation
- **Location:**
  - `src/engine.js:2906, 4541, 6689` (ลบสงครามออกจาก `world.wars` เมื่อสันติภาพ/จบศึก)
  - `src/engine.js:4855-4860, 12603-12614` (`resolveEntity` สำหรับ `war:` และ `front:`)
  - `src/ui.js:7234` (Battle Page: `entLink('war:' + b.warId, b.warName)`)
  - `src/ui.js:6945` (Carrier Page: `activeWar` lookup ไม่กรอง `w.status !== 'ended'`)
- **Evidence & Root Cause:**
  - จากการทดสอบใน Node.js: สร้างสงคราม `WAR_US_CN_2026` → รัน 5 วันจนเกิดสมรภูมิ `BAT_WAR_US_CN_2026_1_0` และแนวรบ `WAR_US_CN_2026_FRONT_1` → จบสงครามด้วย `Engine.setDiplomaticStatus(w, 'US', 'CN', 'Peace')`:
    - `world.wars` กลายเป็น `[]` (สงครามถูก splice ทิ้งไม่มี archive)
    - `world.battles['BAT_WAR_US_CN_2026_1_0']` **ยังคงอยู่** และเปิดหน้า Battle Page ได้ปกติ
    - แต่เมื่อคลิกลิงก์ `สงครามต้นสังกัด` (`war:WAR_US_CN_2026`) บน Battle Page (`src/ui.js:7234`) หรือคลิกลิงก์ `front:WAR_US_CN_2026_FRONT_1` จากประวัติ/Breadcrumb → `resolveEntity` หาไม่เจอและ **เด้งกลับไปหน้า `world:WORLD` เงียบ ๆ โดยไม่มีการแจ้งเตือนใด ๆ**
  - ขณะเดียวกัน ใน `src/ui.js:6945` (Carrier Page):
    ```js
    const activeWar = (world.wars || []).find((w) => w.attackerId === csg.stateId || w.defenderId === csg.stateId);
    ```
    ไม่ได้เช็ก `w.status !== 'ended'` ดังนั้นหากมีสงครามที่ถูกตั้ง `status = 'ended'` (ตามเงื่อนไขที่ `engine.js:40779` รองรับ) หน้า Carrier จะยังคงแสดงว่าเป็นสงครามที่กำลังรบอยู่
- **Domino Impact:**
  - ผู้สังเกตการณ์ที่ย้อนดูประวัติสมรภูมิ (Battle Page) ของสงครามที่จบไปแล้วจะไม่สามารถกดดูภาพรวมสงครามนั้นได้ แถมถูกดีดกลับหน้า World ทำให้หลงบริบท
- **Recommended Fix:**
  1. เก็บสงครามที่จบแล้วลงใน `world.warArchive` (หรือคงไว้ใน `world.wars` ด้วย `status: 'ended'` และกรองเฉพาะ active war ในจุดที่คำนวณการรบ) และให้ `resolveEntity('war:...')` / `resolveEntity('front:...')` ค้นหาใน archive ด้วย พร้อมแสดงแบนเนอร์ `🕊️ สงครามสิ้นสุดแล้ว (Ended War)` บน War Page
  2. ใน `src/ui.js:6945` เพิ่มเงื่อนไข `w.status !== 'ended'` เมื่อหา `activeWar` ของ Carrier

---

### W3-04-06 — ลิงก์สายการผลิตยุทโธปกรณ์บนหน้า Company (`src/ui.js:7384`) เสีย 100% สำหรับบริษัทที่เกิดใหม่ในระบบ v2.7.0 (`entrepreneurV270`)
- **Severity:** `P1`
- **Category:** Broken Entity Link / v2.7.0 Schema Mismatch
- **Location:**
  - `src/ui.js:7384, 7392-7393`
  - `src/engine.js:38593-38628` (`entrepreneurV270` company creation)
- **Evidence & Root Cause:**
  - `src/ui.js:7384` แสดงผล:
    ```js
    <div>🚜 สายการผลิตยุทโธปกรณ์หลัก: ${entLink(`equipment:${co.specialty}`, co.specialty)}</div>
    ```
  - จากการทดสอบรัน 90 วันใน Node.js พบว่ามีบริษัทใหม่จากระบบ v2.7.0 เกิดขึ้น 12 แห่ง (เช่น `COMP_V270_TH_1`, `COMP_V270_US_4`) และ **ทั้ง 12 แห่ง (100%)** มีค่า `co.specialty` เป็นชื่อสาขาความต้องการ/อุตสาหกรรม เช่น `'Cyber & Information Security'`, `'Finance & Credit Liquidity'` ซึ่ง **ไม่อยู่ใน `EQUIPMENT_CATALOG`**
  - เมื่อผู้ใช้คลิกลิงก์ดังกล่าว `Engine.resolveEntity(world, 'equipment:Cyber & Information Security')` จะหาไม่เจอและ **เด้งกลับหน้า `world:WORLD` เงียบ ๆ**
  - นอกจากนี้ใน `src/ui.js:7392-7393`:
    - `co.founderId` แสดงเป็นชื่อตัวอักษรธรรมดาไม่ทำ `entLink('person:' + co.founderId, ...)`
    - `co.ownersV270` แสดง `o.houseId` (`TH_จันทรางกูร`) และ `o.fundType` (`DOMESTIC_VENTURE`) เป็นรหัส/enum ดิบภาษาอังกฤษโดยไม่มีลิงก์หรือคำแปลไทย
- **Domino Impact:**
  - บริษัทเกิดใหม่ทั้งหมดในโลกจำลอง v2.7.0 มีปุ่มลิงก์เสียที่พาผู้ใช้หลุดไปหน้า World และแสดงรหัสภายใน (`TH_จันทรางกูร`, `DOMESTIC_VENTURE`) ในส่วนผู้ถือหุ้น
- **Recommended Fix:**
  - เช็ก `Engine.findEquipmentSpec(co.specialty)` ก่อน: ถ้ามีในแค็ตตาล็อกให้แสดงเป็น `entLink('equipment:' + co.specialty, spec.name)` แต่ถ้าไม่ใช่ยุทโธปกรณ์ให้แสดงเป็นข้อความสาขาธุรกิจ/ความต้องการ (`co.needNameTh || co.specialty`) โดยไม่สร้างลิงก์เสีย
  - ทำ `entLink` สำหรับผู้ก่อตั้ง (`person:`) และผู้ถือหุ้นที่เป็นบุคคล (`person:`) / ตระกูล (`dynasty:` หรือ `house:`) พร้อมแมปชื่อไทยสำหรับ `fundType` (เช่น `DOMESTIC_VENTURE` → `กองทุนร่วมลงทุนในประเทศ`)

---

### W3-04-07 — หน้าสเปกเรือรบ (`ship:<classId>` / `src/ui.js:7073-7088`) ไม่นับเรือรบประจำการใน `world.ships` ทำให้เรือบรรทุกเครื่องบินและเรือยกพลขึ้นบกแสดง "0 หน่วย / ยังไม่มีหน่วยประจำการ"
- **Severity:** `P1`
- **Category:** Schema Mismatch / Incomplete Data Aggregation
- **Location:**
  - `src/ui.js:7073-7088`
- **Evidence & Root Cause:**
  - เมื่อผู้ใช้คลิกชั้นเรือ (Class) จากหน้า Navy (`ui.js:6805`) หรือหน้า Ship Vessel (`ui.js:7033`) จะเปิดหน้า Model Page (`resolved.type === 'ship'`) ซึ่งคำนวณรายชื่อผู้ประจำการ (`operators`) โดยวนลูปเฉพาะ `world.camps`, `world.cities` และ `world.carriers` (`embarkedAircraft` + `escorts`) — **ไม่ได้วนลูป `world.ships` (เรือรบประจำการรายลำ 202 ลำ) เลย**
  - ผลการตรวจสอบจาก Node.js ยืนยันความคลาดเคลื่อนรุนแรง:
    - `CVN_Ford`: หน้า Model แสดง **0 แห่ง** (จริงมี **2 ลำ** ใน `world.ships`)
    - `CV_Fujian`: หน้า Model แสดง **0 แห่ง** (จริงมี **2 ลำ**)
    - `CV_QueenElizabeth`: หน้า Model แสดง **0 แห่ง** (จริงมี **2 ลำ**)
    - `LHD_Amphibious`: หน้า Model แสดง **0 แห่ง** (จริงมี **62 ลำ**)
    - `AOE_SupplyOiler`: หน้า Model แสดง **6 แห่ง** (จริงมี **61 ลำ**)
- **Domino Impact:**
  - ผู้สังเกตการณ์ที่กดดูสเปกชั้นเรือรบจากหน้าเรือรบของตัวเองจะเห็นข้อความ *"ยังไม่มีหน่วยประจำการ"* ทั้งที่เพิ่งกดลิงก์มาจากเรือรบชั้นนั้นจริง ๆ
- **Recommended Fix:**
  - เพิ่มการสแกน `Object.values(world.ships || {})` ในบล็อก `resolved.type === 'ship'` (บรรทัด 7087) เพื่อเพิ่มเรือรบทุกลำที่ `sh.classId === spec.id` เข้าในรายการ `operators` พร้อมลิงก์ `entLink('ship:' + sh.id, ...)`

---

### W3-04-08 — ละเมิดหลัก Pure Observer & Edit-Only: ป้ายปุ่ม "สั่งการช่วยเหลือ" ตกค้างอยู่บนหน้า Alliance (`src/ui.js:7320`)
- **Severity:** `P1`
- **Category:** Pure Observer & Edit-Only Violation (Leftover Command UI Copy)
- **Location:**
  - `src/ui.js:7320`
- **Evidence & Root Cause:**
  - บนหน้า Alliance (`resolved.type === 'alliance'`) บรรทัด 7320 มีปุ่ม:
    ```html
    <button type="button" data-jump-main-tab="alliances" class="px-3 py-1.5 rounded bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs">🤝 เปิดหน้าต่างพันธมิตร & สั่งการช่วยเหลือ ➔</button>
    ```
  - แม้ในหน้าต่าง `renderAlliancesWindow` (`src/ui.js:8196+`) จะถอดปุ่มสั่งการออกแล้วใน v2.7.1 แต่ข้อความปุ่มบนหน้า Alliance Entity Page ยังคงคำว่า **"สั่งการช่วยเหลือ"** ตกค้างอยู่ (ตรวจยืนยันแล้วว่าหน้า War, Army, Camp, Carrier, Ship, Battle ไม่มีปุ่มสั่งการรบ/ส่งกำลังตกค้างแล้ว เหลือเฉพาะปุ่มข้อความนี้บนหน้า Alliance)
- **Domino Impact:**
  - ขัดต่อหลัก Pure Observer & Edit-Only ของ v2.7.1 และทำให้ผู้เล่นเข้าใจผิดว่าสามารถกดเข้าไปสั่งการพันธมิตรได้
- **Recommended Fix:**
  - เปลี่ยนข้อความปุ่มบรรทัด 7320 เป็น `🤝 เปิดหน้าต่างพันธมิตรและรายงานความเคลื่อนไหว ➔` (ตัดคำว่า "สั่งการช่วยเหลือ" ออก)

---

### W3-04-09 — การเข้าถึง Nested Property โดยไม่มี Optional Chaining เสี่ยงเกิด `TypeError` Crash บนหน้า Battle, Army, Camp และแสดง `undefined` บนหน้า War เมื่อรัฐ/ผู้บัญชาการถูกลบหรือข้อมูลไม่ครบ
- **Severity:** `P2`
- **Category:** Crash Resilience / Defensive Rendering
- **Location:**
  - `src/ui.js:7237, 7248, 7251-7253, 7262, 7265-7267` (Battle Page)
  - `src/ui.js:6581` (Army Units sub-tab: `u.brigades.join(', ')`)
  - `src/ui.js:6592` (Army Command sub-tab: `cmd.knowledge.military`)
  - `src/ui.js:6872` (Camp Page: `a.campIds.includes(cp.id)`)
  - `src/ui.js:7176, 7184` (War Page: `atk.stateName` / `def.stateName`)
- **Evidence & Root Cause:**
  - **War Page (`7176, 7184`):** จากการทดสอบใน Node.js เมื่อเรียก `Engine.calculateStateCombatPotential(w, 'DELETED')` ฟังก์ชันคืน `{ totalPower: 0, landPower: 0, airPower: 0, navalPower: 0, supplyReadiness: 0, commanderBonus: 1 }` โดย **ไม่มีฟิลด์ `stateName`** ทำให้หน้า War แสดง `ฝ่ายรุก: undefined` หากรัฐต้นสังกัดถูกลบหรือเป็น Ghost State
  - **Battle Page (`7237-7267`):** เข้าถึง `b.airSupportSorties.attacker`, `b.troopsCommitted.attacker.toLocaleString()`, `b.equipmentCommitted.attackerModel`, `b.casualties.attacker.kia.toLocaleString()`, `b.equipmentLosses.attacker.*`, `b.consumption.attacker.*` โดยตรงทั้งหมด หากเปิดสมรภูมิจากเซฟเก่าหรือสมรภูมิที่ข้อมูลบางส่วนขาดหายจะเกิด `TypeError` ทำให้หน้า Entity พังทั้งหน้า
  - **Army Page (`6581, 6592`) & Camp Page (`6872`):** `u.brigades.join(', ')` ไม่มี fallback (ต่างจาก Unit Page บรรทัด 6738 ที่ใช้ `(u.brigades || []).join(', ')`), `cmd.knowledge.military` ไม่ใช้ `cmd.knowledge?.military ?? '-'`, และ `a.campIds.includes(cp.id)` ไม่ใช้ `(a.campIds || []).includes(cp.id)`
- **Domino Impact:**
  - การโหลดเซฟรุ่นเก่า การลบรัฐ/แก้ไขข้อมูล หรือการเปิดสมรภูมิที่โครงสร้างไม่สมบูรณ์อาจทำให้ `renderDedicatedEntityPage()` throw exception ค้างหน้าจอว่าง
- **Recommended Fix:**
  - เพิ่ม optional chaining (`?.`) และ default fallback (`?? 0` / `|| '-'` / `|| []`) ในทุกจุดข้างต้น และใช้ `atk.stateName || world.states[w.attackerId]?.name || w.attackerId` บนหน้า War

---

### W3-04-10 — หน้า Carrier (`src/ui.js:6948-6965`) แสดง `hullIntegrity` เป็น "ความพร้อมรบ" และ Hardcode รุ่นเครื่องบินเพียง 7 รุ่นทำให้ตัวเลขแยกประเภทคลาดเคลื่อน
- **Severity:** `P2`
- **Category:** Schema Mismatch / Hardcoded Model List
- **Location:**
  - `src/ui.js:6948-6952, 6965`
- **Evidence & Root Cause:**
  - บรรทัด 6965 แสดงผล:
    ```html
    <div>ความพร้อมรบ: <b class="text-emerald-400">${csg.hullIntegrity}%</b> • ความเสียหาย (Damage): <b class="text-rose-400">${100 - csg.hullIntegrity}%</b> • ซ่อมบำรุง: <b>${csg.maintenance || 95}%</b></div>
    ```
    จากการตรวจสอบอ็อบเจกต์จริง (`CSG_US_FORD`) ใน Node.js พบว่า Carrier มีฟิลด์ `readiness: 95`, `hullIntegrity: 100`, `damage: 0`, `maintenance: 94` แยกกันชัดเจน แต่ UI กลับนำ `csg.hullIntegrity` มาแสดงใต้ป้าย "ความพร้อมรบ" และคำนวณความเสียหายจาก `100 - csg.hullIntegrity` แทนที่จะใช้ `csg.readiness` และ `csg.damage`
  - บรรทัด 6948–6952 นับจำนวนอากาศยานแยกตามบทบาท (Fighters / Attack / AEW&C / Helicopters) ด้วยการ hardcode เฉพาะ 7 รุ่น (`F35C`, `J35_Gyrfalcon`, `FA18E_SuperHornet`, `J15T_Flanker`, `Rafale_M`, `E2D_Hawkeye`, `MH60R_Seahawk`) หากมีการบรรจุรุ่นอื่น (เช่นผ่าน Edit Center) ตัวเลขแยกบทบาททั้ง 4 ช่องจะไม่นับรวม ทำให้ผลรวมไม่ตรงกับ `totalAircraft`
- **Domino Impact:**
  - ผู้สังเกตการณ์เห็นค่า Readiness ของกองเรือบรรทุกเครื่องบินผิดเพี้ยน (โชว์ 100% แทน 95%) และยอดเครื่องบินแยกประเภทไม่ตรงกับยอดรวมเมื่อมีการปรับแต่งรุ่นเครื่องบิน
- **Recommended Fix:**
  - แยกแสดง `ความพร้อมรบ (Readiness): ${csg.readiness ?? csg.hullIntegrity}%`, `ความสมบูรณ์ตัวเรือ (Hull): ${csg.hullIntegrity}%`, `ความเสียหาย (Damage): ${csg.damage ?? (100 - csg.hullIntegrity)}%`
  - คำนวณจำนวนอากาศยานแยกบทบาทแบบไดนามิกจาก metadata ของ `Engine.findEquipmentSpec(m)` (เช่น `role` / `variantType` / `category`) แทนการ hardcode ชื่อรุ่น

---

### W3-04-11 — บั๊กในระบบ Inline Edit: Falsy-Zero Revert, การแก้ไขสเปกยุทโธปกรณ์ทับ Global Catalog ไม่ถูกบันทึกในเซฟ, และปุ่ม `✏️ Edit` ไร้การทำงานบน Entity กว่า 18 ประเภท
- **Severity:** `P2`
- **Category:** Edit-Only Sandbox Defects
- **Location:**
  - `src/ui.js:7662, 7685-7687` (Falsy-zero bug & damage cap 95%)
  - `src/ui.js:7693-7702` vs `src/engine.js:2912` (`EQUIPMENT_CATALOG` non-persistent global mutation)
  - `src/ui.js:7560-7562` (`btnToggleInlineEntityEdit` แสดงทุกหน้าแม้ไม่มีฟอร์มแก้ไข)
- **Evidence & Root Cause:**
  1. **Falsy-Zero Bug:** ใน `btnSaveInlineArmy` (`ui.js:7662`: `Number(...) || ar.reserveTroops`) และ `btnSaveInlineShip` (`ui.js:7686-7687`: `Number(...) || sh.fuel`, `Number(...) || sh.ammo`) เมื่อผู้ใช้กรอก `0` จะได้ `0 || oldVal` ทำให้ระบบ **ดีดกลับเป็นค่าเดิมเงียบ ๆ** ไม่สามารถตั้งค่าเป็นศูนย์ได้ (และ `sh.damage` ถูกจำกัดเพดานไว้ที่ `Math.min(95, ...)` จึงไม่สามารถจำลองเรือจม `100%` ผ่านหน้า Edit ได้)
  2. **Global Singleton Mutation ไม่ลงเซฟ:** `btnSaveInlineEq` (`ui.js:7696-7698`) แก้ไข `sp.costM`, `sp.fuelUse`, `sp.maintNeed` ลงบนอ็อบเจกต์ใน `Engine.EQUIPMENT_CATALOG` โดยตรง ซึ่ง `serializeWorldForSave` (`engine.js:2912`) ไม่ได้เซฟ `EQUIPMENT_CATALOG` ลงไฟล์เซฟ ทำให้ค่าที่แก้ไว้รั่วข้ามไปเกมใหม่ในเซสชันเดียวกัน และหายทันทีเมื่อรีเฟรชหน้าเว็บ
  3. **ปุ่ม `✏️ Edit` ว่างเปล่า (Dead Button):** `btnToggleInlineEntityEdit` (`ui.js:7560`) แสดงอยู่บนแถบด้านบนของ **ทุกหน้า** แต่มีเพียง 7 ประเภท (`state`, `city`, `person`, `army`, `camp`, `ship_vessel`, `equipment/aircraft/ship`) ที่มีฟอร์มแก้ไขจริง อีก ~18 ประเภท (`navy`, `airforce`, `carrier`, `unit`, `war`, `battle`, `front`, `alliance`, `theater`, `centralbank`, `company`, `powernet`, `intelop`, `government`, `policy`, `faction`, `institute`, `technology`, `dynasty`, `world`) กดแล้วปุ่มเปลี่ยนเป็น `✕ ปิดแก้ไข` เฉย ๆ โดยไม่มีฟอร์มใดปรากฏขึ้น
- **Domino Impact:**
  - กระทบแกน **Edit-Only Sandbox** โดยตรง: ผู้เล่นตั้งค่าทรัพยากร/กำลังสำรองเป็น 0 ไม่ได้, แก้สเปกยุทโธปกรณ์แล้วไม่ถูกบันทึกในเซฟ, และกดปุ่ม Edit บนหน้า Carrier/War/Company/Alliance แล้วไม่เกิดอะไรขึ้น
- **Recommended Fix:**
  1. เปลี่ยน `Number(val) || fallback` เป็น `const v = Number(val); Number.isFinite(v) ? v : fallback` ในทุก inline save handler และเปิดให้ `sh.damage` ตั้งได้ถึง `100`
  2. เก็บ override ของสเปกยุทโธปกรณ์ไว้ใน `world.equipmentOverrides[sp.id]` เพื่อให้บันทึกไปกับเซฟและไม่รั่วข้ามเกม
  3. แสดงปุ่ม `btnToggleInlineEntityEdit` เฉพาะประเภทที่มี inline edit form (หรือเพิ่ม inline edit form ให้หน้าสำคัญอย่าง `carrier`, `unit`, `war`, `company`, `alliance`)

---

### W3-04-12 — หน้า Faction (`faction:<name>`) แสดงสมาชิก "0 คน" เสมอเมื่อเปิดจากพรรค/กลุ่มการเมืองของรัฐ (`s.factions`) เนื่องจาก Namespace ไม่ตรงกัน
- **Severity:** `P2`
- **Category:** Schema Mismatch / Empty View
- **Location:**
  - `src/ui.js:7486-7496`
  - `src/engine.js:12631-12633` (`searchAllEntities` v2.0.0)
- **Evidence & Root Cause:**
  - `searchAllEntities` (`engine.js:12632`) สร้างลิงก์ `faction:${f.name}` จาก `s.factions` ของแต่ละรัฐ (เช่น `'พรรคร่วมรัฐบาลสายปฏิรูปเศรษฐกิจ (Coalition Economic Reformers)'`)
  - แต่ `renderDedicatedEntityPage` (`ui.js:7488`) กรองสมาชิกด้วย:
    ```js
    const members = Object.values(world.npcs).filter((n) => n.alive && n.faction === facName);
    ```
  - จากการตรวจสอบใน Node.js พบว่า `n.faction` บน NPC ทุกคนเก็บเฉพาะ 5 ชื่ออุดมการณ์กลาง (`'สายพัฒนาเศรษฐกิจและเมือง (Urban & Economic Reformer)'`, `'สายการทูตและเสถียรภาพ (Diplomatic Stabilizer)'`, ฯลฯ) ซึ่ง **ไม่ตรงกับชื่อใน `s.factions` แม้แต่รายการเดียว**
- **Domino Impact:**
  - การคลิกเปิดกลุ่มการเมืองของรัฐใด ๆ จาก Global Search จะเห็นสมาชิก `0 คน` เสมอ
- **Recommended Fix:**
  - บนหน้า `faction:` ให้ตรวจสอบว่า `facName` ตรงกับ `s.factions` ของรัฐใดหรือไม่ ถ้าใช่ให้แสดงข้อมูลกลุ่มการเมืองของรัฐนั้น (`power`, `ideology`, `stateId`, ความสัมพันธ์กับผู้นำ) พร้อมจับคู่ NPC ในรัฐนั้นตามแนวอุดมการณ์/บทบาท หรือแสดงข้อความอธิบายชัดเจน

---

### W3-04-13 — `resolveEntity` คืน Entity อื่นแบบผิดตัวเงียบ ๆ (`[0]` Fallback) เมื่อเปิด `alliance:`, `theater:`, `intelop:`, `project:` ที่ถูกลบหรือหมดอายุแล้ว
- **Severity:** `P2`
- **Category:** Silent Wrong-Entity Fallback
- **Location:**
  - `src/engine.js:14885` (`alliance` fallback เป็น `world.alliances[0]`)
  - `src/engine.js:14892` (`theater` fallback เป็น `Object.values(world.theaterCommands)[0]`)
  - `src/engine.js:12598` (`intelop` fallback เป็น `world.intelligenceOps[0]`)
  - `src/engine.js:4922` (`project` fallback เป็น `Object.values(world.cities)[0]`)
- **Evidence & Root Cause:**
  - ทั้ง 4 ประเภทใช้แพตเทิร์น `find((x) => x.id === id) || list[0]` ใน `resolveEntity` ทำให้เมื่อผู้ใช้กดลิงก์จาก Chronicle หรือ History Stack ไปยังพันธมิตรที่ยุบไปแล้ว, กองบัญชาการผสมของสงครามที่จบไปแล้ว หรือปฏิบัติการข่าวกรองที่หมดอายุแล้ว ระบบจะ **ไม่แจ้งว่าไม่พบข้อมูล แต่แอบเปิด Entity ตัวแรกของโลกขึ้นมาแทน** (เช่น กดดู Theater Command ของสงคราม A ที่จบแล้ว แต่หน้าจอเปิด Theater Command ของสงคราม B ที่ไม่เกี่ยวข้องกันเลย)
- **Domino Impact:**
  - สร้างความสับสนอย่างสูงในการสืบย้อนเหตุการณ์ (Chronicle Investigation) เพราะลิงก์ชี้ไปยังข้อมูลของคนละเหตุการณ์โดยไม่มีคำเตือน
- **Recommended Fix:**
  - ตัด `|| list[0]` ออก และคืนสถานะ archived/not-found เพื่อให้ `renderDedicatedEntityPage` แสดงข้อความแจ้งว่า Entity นี้สิ้นสุด/ถูกยุบไปแล้ว พร้อมปุ่มย้อนกลับ

---

### W3-04-14 — State ของ Army Sub-Tab (`uiState.armyPageSubTab`) ไม่รีเซ็ตเมื่อเปลี่ยนกองทัพ + แสดง Raw Internal IDs ในหน้า Army Operations / Unit / Battle + ตัวแปรตายในหน้า Carrier
- **Severity:** `P3`
- **Category:** Sub-Tab UX / Localization & Polish / Dead Code
- **Location:**
  - `src/ui.js:109-157` (`navigateToEntity` ไม่รีเซ็ต `uiState.armyPageSubTab`)
  - `src/ui.js:6676` (Army Operations sub-tab แสดง raw `ar.currentWarId` แทน `war.name`)
  - `src/ui.js:6580, 6732-6733, 7248, 7262` (แสดง raw model IDs เช่น `M1A2_SEPv3`, `F35A` แทน `Engine.findEquipmentSpec(id)?.name`)
  - `src/ui.js:6941` (Carrier Page: ตัวแปรตาย `const parentArmy = world.armies['ARMY_' + csg.stateId + '_2'];` ไม่ถูกใช้งาน)
- **Evidence & Root Cause:**
  - `uiState.armyPageSubTab` ถูกเก็บเป็น global state ตัวเดียว เมื่อผู้ใช้เปิด Army A แล้วสลับไปแท็บ `History` จากนั้นคลิกลิงก์ไปเปิด Army B หน้า Army B จะค้างอยู่ที่แท็บ `History` แทนที่จะเริ่มที่ `Overview`
  - ใน Army Operations sub-tab (`ui.js:6676`) แสดง `entLink('war:' + ar.currentWarId, ar.currentWarId)` เป็นรหัส `WAR_US_CN_2026` แทนชื่อสงคราม (ทั้งที่ Overview sub-tab บรรทัด 6558 แปลงเป็น `war.name` ถูกต้องแล้ว)
  - หน้า Army Units, Unit Page และ Battle Page แสดงรหัสรุ่นยุทโธปกรณ์ดิบ (`u.primaryModelId`, `b.equipmentCommitted.attackerModel`) แทนชื่อเต็มจาก `findEquipmentSpec`
- **Domino Impact:**
  - ลดความลื่นไหลในการสำรวจหลายกองทัพต่อเนื่อง และแสดงรหัสภายในดิบปะปนกับข้อความภาษาไทย
- **Recommended Fix:**
  - รีเซ็ต `uiState.armyPageSubTab = 'overview'` เมื่อเปลี่ยนไปหน้า `army:` ตัวใหม่ (id เปลี่ยนจากเดิม)
  - ใช้ `world.wars.find((w) => w.id === ar.currentWarId)?.name || ar.currentWarId` ที่บรรทัด 6676, ใช้ `Engine.findEquipmentSpec(id)?.name || id` ในหน้า Army Units / Unit / Battle และลบตัวแปรตาย `parentArmy` ที่บรรทัด 6941
