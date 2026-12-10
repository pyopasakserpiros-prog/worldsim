# รายงานการตรวจสอบเชิงลึก รอบที่ 2 (Pass-2 Deep Forensic Re-Audit) — R2W3-03: Entity Pages Part 1 (World, State, City, Person)

- **โครงการ**: World 2026 v2.7.1 (`/working_dir/c_e0709140ac013b10/world2026_dev/`)
- **ผู้ตรวจสอบ**: Auditor R2W3-03 (Read-Only Pass-2 Forensic Audit — ไม่มีการแก้ไขไฟล์ใดๆ ใน `world2026_dev/`)
- **วันที่ตรวจสอบ**: 2026-12-10
- **รายงานอ้างอิงที่ตรวจเทียบเพื่อไม่ให้ซ้ำซ้อน**: `W3_03_entity_pages_world_state_city_person.md` (`W3-03-01` – `W3-03-12`)
- **ขอบเขตและวิธีทดสอบ (Methodology)**:
  - รัน Node.js Forensic Cross-Reference Probes เทียบทุกฟิลด์และลิงก์ที่อ่านโดยหน้า **World**, **State**, **City**, **Person** (`src/ui.js:5770–6489`, `7535–7646`, `11063–11206`) กับอ็อบเจกต์ runtime จริงจาก `src/engine.js` ทั้งที่ **Day 0** (`tick = 0`) และหลังจำลอง **400 ticks** (`year = 2027`, มีรัฐพลัดถิ่น `MN`, เมืองถูกยึดครอง 3 แห่ง, NPC เกิดใหม่ 116 คน, `youthV270` จบการศึกษาเป็น NPC เต็มตัว 4 คน, NPC เกษียณ 6 คน, และ NPC ตาย/ถูกลบ 323+ คน)
  - ทดสอบสถานการณ์สุดโต่งเพิ่มเติมใน Node.js: การรวมชาติ/ผนวกดินแดน (`Engine.executeStateUnification` กับ `TH+LA`, `MY+SG`, `US+JP`), สงครามพันธมิตร (`Engine.setDiplomaticStatus(w, 'US', 'CN', 'War')`), การแก้ไขผ่าน Inline Editor ขณะหยุดเวลา (`tick > 0`), และการตรวจจับ **Hidden State Mutations** ระหว่างการเรนเดอร์หน้าแบบ Read-Only

---

## สรุปภาพรวมข้อค้นพบใหม่ทั้งหมด (Executive Summary — Pass-2 New Findings)

| ระดับความรุนแรง | จำนวน | รายการ ID |
|---|---:|---|
| **P0 (Critical / Hidden World Corruption)** | **1** | `R2W3-03-01` |
| **P1 (High / Broken Links, Raw JSON Dump, Wrong State)** | **5** | `R2W3-03-02`, `R2W3-03-03`, `R2W3-03-04`, `R2W3-03-05`, `R2W3-03-06` |
| **P2 (Medium / Misleading KPI, Stale Cache, Missing Metrics)** | **3** | `R2W3-03-07`, `R2W3-03-08`, `R2W3-03-09` |
| **P3 (Low / Counter Precision & Display Polish)** | **1** | `R2W3-03-10` |
| **รวมข้อค้นพบใหม่ทั้งหมด (ไม่ซ้ำ Wave 3)** | **10** | `R2W3-03-01` – `R2W3-03-10` |

---

## รายละเอียดข้อค้นพบใหม่ทั้งหมด (Verified Pass-2 Findings)

### `R2W3-03-01` — การกลายพันธุ์ข้อมูลโลกร้ายแรงขณะเรนเดอร์หน้าโปรไฟล์บุคคล: `decideLifePathV270({ silent: true })` ปลดประมุขรัฐ 52/60 ประเทศ, สั่งย้ายสัญชาติผู้นำ และตั้งบริษัทใหม่เพียงแค่ "เปิดดู" โปรไฟล์

- **ระดับความรุนแรง:** P0
- **หมวดหมู่**: Hidden State Mutation During Render / Pure Observer Violation
- **ตำแหน่งโค้ด**:
  - `src/ui.js:11070` (`renderNpcProfileTabsV270`)
  - `src/engine.js:39628–39720` (`decideLifePathV270`)
- **สาเหตุและรายละเอียดเชิงเทคนิค**:
  - ใน `renderNpcProfileTabsV270(n)` บรรทัด `11070` เมื่อ NPC ยังไม่มี `n.lifePathV270` (ซึ่งเป็นสถานะของ NPC รุ่น Day 0 เกือบทั้งหมด 2,884 คน) UI เรียกใช้:
    ```js
    const lp = n.lifePathV270 || (typeof Engine.decideLifePathV270 === 'function' ? Engine.decideLifePathV270(world, n, null, { silent: true }) : null);
    ```
  - ฝั่ง UI เข้าใจว่า `{ silent: true }` เป็นโหมดคำนวณอ่านอย่างเดียว (read-only preview) แต่ใน `src/engine.js:39664–39720` แฟล็ก `opts.silent` **ไม่ได้ป้องกันการเขียนทับข้อมูลโลกเลย** โค้ดยังคง:
    1. เขียนทับ `person.lifePathV270 = lifePathRecord` (`src/engine.js:39664`)
    2. เขียนทับ `person.track`, `person.occupationTrack`, และ **ลดตำแหน่ง `person.positionId` ลงเป็น `'JUNIOR_OFFICER'` หรือ `'CEO_DIRECTOR'`** (`src/engine.js:39668–39712`)
    3. หาก Softmax สุ่มได้ `BUSINESS` จะเรียก `foundCompanyV270(...)` **สร้างบริษัทใหม่เข้า `world.companies`** (`src/engine.js:39682`)
    4. หากสุ่มได้ `POLITICS` จะเรียก `enrollNpcInPartyPoliticsV270(...)` (`src/engine.js:39677`)
    5. หากสุ่มได้ `EMIGRATE` จะ **เขียนทับ `person.stateId = safeSt.id` ย้ายสัญชาติผู้นำไปประเทศอื่นทันที** (`src/engine.js:39711`)
    6. บันทึกความทรงจำปลอม (`recordNPCMemory` บรรทัด `39715`, เช่น ผู้นำอายุ 65 ปี "เลือกเส้นทางชีวิตเมื่ออายุ 65 ปี") และเพิ่มตัวนับใน `world.lifePathV270.trackCounts` / `recentDecisions` (`39718–39719`)
- **หลักฐานจาก Node.js Runtime Probe**:
  - ทดสอบเรียก `Engine.decideLifePathV270(w, headNpc, null, { silent: true })` (คำสั่งเดียวกับ `src/ui.js:11070`) กับประมุขรัฐ (`HEAD_OF_STATE`) ที่ Day 0:
    - `NPC_1020` (Evelyn Sinclair, US): `positionId: 'HEAD_OF_STATE' → 'CEO_DIRECTOR'`, `track: 'political' → 'business'`
    - `NPC_1001` (กุลธิดา โสภณพนิช, TH): `positionId: 'HEAD_OF_STATE' → 'JUNIOR_OFFICER'`, `track: 'political' → 'civilian'`
    - `NPC_1082` (Vera Sorokin, RU): `positionId: 'HEAD_OF_STATE' → 'JUNIOR_OFFICER'`
  - เมื่อทดสอบวนเปิดดูประมุขรัฐครบทั้ง **60 ประเทศ**:
    ```text
    Across all 60 Heads of State simply viewed via renderNpcProfileTabsV270:
    { demoted: 52, emigrated: 1, companiesCreated: 4 }
    ```
    เพียงแค่ผู้สังเกตการณ์ "คลิกดู" หน้าโปรไฟล์ประมุข 60 คน ทำให้ประมุข **52 คนถูกปลดตำแหน่ง**, **1 คนถูกย้ายสัญชาติไปต่างแดน**, และ **เกิดบริษัทใหม่ 4 แห่ง** (`world.companies: 50 → 54`)
- **ผลกระทบแบบโดมิโน**: ทำลายหลักการ **Pure Observer** อย่างสิ้นเชิง และทำให้โครงสร้างผู้นำ/เศรษฐกิจของโลกพังทันทีเมื่อผู้ใช้เปิดดูแท็บตัวละคร (และจะยิ่งรุนแรงขึ้นทันทีหลังแก้ `W3-03-01` ที่นำ `renderNpcProfileTabsV270` มาเชื่อมเข้า Person Page)
- **แนวทางแก้ไขที่แนะนำ**:
  - แยกฟังก์ชันอ่านอย่างเดียว เช่น `Engine.previewLifePathScoresV270(world, person)` (เรียกเฉพาะ `computeLifePathScoresV270` โดยไม่ mutate `person` หรือ `world`) หรือเพิ่ม `if (opts.dryRun || opts.readOnly) return lifePathRecord;` ก่อนบรรทัด `39664` และให้ `renderNpcProfileTabsV270` ส่ง `{ readOnly: true }`

---

### `R2W3-03-02` — ลิงก์ `chokepoint:<id>` และ `project:<cityId>` กว่า 482 จุดบนหน้า World / State / City ไม่มี Renderer รองรับ ทำให้คลิกแล้วพ่น Raw `JSON.stringify(d)` เต็มหน้าจอ

- **ระดับความรุนแรง:** P1
- **หมวดหมู่**: Missing Entity Page Handler / Raw JSON Leak
- **ตำแหน่งโค้ด**:
  - World Page: `src/ui.js:5851` (`entLink('chokepoint:' + chk.id, ...)`)
  - State Page: `src/ui.js:5963` (`entLink('project:' + c.id, c.activeProject, ...)`)
  - City Page: `src/ui.js:6238` (`entLink('project:' + c.id, ...)`)
  - Fallback Catch-All: `src/ui.js:7537–7539` (`renderDedicatedEntityPage`)
- **สาเหตุและรายละเอียดเชิงเทคนิค**:
  - `Engine.resolveEntity(world, uri)` รองรับ URI ประเภท `chokepoint:<id>` (คืน `type: 'chokepoint'`) และ `project:<cityId>` (คืน `type: 'project'` โดยแนบอ็อบเจกต์เมืองทั้งก้อนใน `data`)
  - แต่ใน `renderDedicatedEntityPage()` (`src/ui.js:5770–7539`) มี `if / else if` รองรับทั้งหมด 30 ประเภท **โดยไม่มี `resolved.type === 'chokepoint'` และไม่มี `resolved.type === 'project'`**
  - ส่งผลให้เมื่อผู้ใช้คลิกลิงก์ช่องแคบยุทธศาสตร์ 8 แห่งบน World Page หรือคลิกลิงก์โครงการพัฒนาเมืองของเมืองใดก็ได้ทั้ง 474 เมืองบน State Page / City Page โค้ดจะตกไปที่ `else` บรรทัด `7538`:
    ```js
    bodyHtml = `<div class="bg-slate-950 p-4 rounded-xl border border-slate-800 text-xs">${JSON.stringify(d)}</div>`;
    ```
    พ่นข้อความ JSON ดิบของอ็อบเจกต์ช่องแคบหรืออ็อบเจกต์เมืองทั้งก้อน (ยาวหลายพันตัวอักษร) ใส่หน้าจอทันที
- **หลักฐานจาก Node.js Runtime Probe**:
  ```text
  chokepoint:CHK_MALACCA -> type=chokepoint, handled=false, title=🌊 ช่องแคบมะละกา (Strait of Malacca)
  project:CITY_US_DC     -> type=project,    handled=false, title=🏗️ โครงการ: ยกระดับโครงข่ายคมนาคมและคลั
  ```
- **ผลกระทบแบบโดมิโน**: ลิงก์หลักบนหน้า World, State และ City กว่า 482 จุดใช้งานไม่ได้จริงและแสดงข้อมูลระบบดิบ (`JSON.stringify`) ต่อผู้ใช้โดยตรง
- **แนวทางแก้ไขที่แนะนำ**: เพิ่มบล็อก `else if (resolved.type === 'chokepoint')` และ `else if (resolved.type === 'project')` ใน `renderDedicatedEntityPage()` เพื่อแสดงรายละเอียดช่องแคบ (รัฐผู้ควบคุม, เมืองท่า, มูลค่าการค้า/วัน, สถานะปิดล้อม) และรายละเอียดโครงการพัฒนาเมือง (ความคืบหน้า, เมืองต้นสังกัด, ผลต่อ Infra/Econ)

---

### `R2W3-03-03` — ลิงก์ข้าม Entity (`state:<id>`) พังเป็นวงกว้างหลังเกิดการรวมชาติ (`executeStateUnification`): ช่องแคบ, พันธมิตร 4 กลุ่ม และเจ้าหนี้พันธบัตรของทุกรัฐที่เหลือ (58/58 รัฐ) ชี้ไปที่รัฐที่ถูกลบแล้ว

- **ระดับความรุนแรง:** P1
- **หมวดหมู่**: Broken Cross-Entity Deep-Links After State Annexation
- **ตำแหน่งโค้ด**:
  - World Page (Chokepoints): `src/ui.js:5852` (`entLink('state:' + chk.controllerStateId, ...)`)
  - World Page (Alliances): `src/ui.js:5870` (`al.members.map((mId) => entLink('state:' + mId, mId, ...))`)
  - State Page (Foreign Creditors): `src/ui.js:6195` (`Object.entries(sd.foreignCreditors || {}).map(([cId, amt]) => entLink('state:' + cId, ...))`)
  - Engine Unification Cleanup: `src/engine.js` (`executeStateUnification`)
- **สาเหตุและรายละเอียดเชิงเทคนิค**:
  - เมื่อรัฐ B ถูกผนวกเข้ากับรัฐ A ผ่าน `Engine.executeStateUnification(world, A, B, newName)` รัฐ B จะถูกลบออกจาก `world.states` (`delete world.states[B]`) และมีการล้าง `st.relations[B]` เรียบร้อย
  - แต่ `executeStateUnification` **ไม่ได้อัปเดตหรือโอนย้าย ID ของรัฐ B ใน 3 โครงสร้างหลัก** ที่หน้า World Page และ State Page นำมาสร้างเป็นลิงก์ `entLink('state:' + id, ...)`:
    1. `world.chokepoints[id].controllerStateId` ยังชี้ไปที่รัฐที่ถูกลบ
    2. `world.alliances[i].members` ยังเก็บ ID รัฐที่ถูกลบไว้ในอาร์เรย์สมาชิก
    3. `st.sovereignDebt.foreignCreditors` ของรัฐอื่นทั่วโลกยังคงมีคีย์ของรัฐที่ถูกลบเป็นเจ้าหนี้พันธบัตร
  - เมื่อผู้ใช้คลิกลิงก์เหล่านี้ `Engine.resolveEntity(world, 'state:<deleted>')` จะหาไม่พบและ fallback กลับไปที่ `world:WORLD` แบบเงียบๆ
- **หลักฐานจาก Node.js Runtime Probe**:
  - ทดสอบเรียก `Engine.executeStateUnification(w3, 'MY', 'SG', ...)` และ `Engine.executeStateUnification(w3, 'US', 'JP', ...)`:
    ```text
    chkDangling: [ { id: 'CHK_MALACCA', controllerStateId: 'SG' } ]
    alDangling:  4 alliances (ALLIANCE_INDO_GULF, ALLIANCE_ASEAN, ALLIANCE_INDO_PACIFIC_QUAD, ALLIANCE_RESIST_FIRST_ISLAND)
    credDanglingCount: 58 (ทุกประเทศที่เหลือ 58/58 รัฐยังมี 'JP' ใน sovereignDebt.foreignCreditors)
    Engine.resolveEntity(w2, 'state:LA') -> { type: 'world', uri: 'world:WORLD' }
    ```
- **ผลกระทบแบบโดมิโน**: หลังเกิดการรวมชาติเพียง 1–2 ครั้ง ลิงก์เจ้าหนี้พันธบัตรบนทุกหน้ารัฐ (58 หน้า), ลิงก์สมาชิกพันธมิตร และลิงก์ผู้ควบคุมช่องแคบยุทธศาสตร์บนหน้า World Page จะกลายเป็นลิงก์เสียที่เด้งกลับหน้าโลกทั้งหมด
- **แนวทางแก้ไขที่แนะนำ**: ใน `executeStateUnification(world, primaryId, absorbedId)` ให้โอน `chokepoint.controllerStateId` ไปยัง `primaryId`, แทนที่/deduplicate `absorbedId` ใน `world.alliances[].members`, และรวมยอดหนี้ `foreignCreditors[absorbedId]` เข้ากับ `foreignCreditors[primaryId]` (พร้อมลบคีย์เดิม)

---

### `R2W3-03-04` — NPC รุ่นใหม่ที่แปลงมาจาก `youthV270` ขาดฟิลด์โปรไฟล์เชิงลึกครบทั้ง 11 ค่า + ถูก `ensureNPCPowerModelV200` กลายพันธุ์ขณะเรนเดอร์ให้เด็กฝึกหัดอายุ 22 ปีกลายเป็น `'Party Leader'`

- **ระดับความรุนแรง:** P1
- **หมวดหมู่**: Schema Gap (`youthV270`) + Render-Time State Mutation & Misclassification
- **ตำแหน่งโค้ด**:
  - Person Page (Career Tracks & Ideologies): `src/ui.js:6406–6423`
  - Person Page (Render-Time Power Model Mutation): `src/ui.js:6449` (`Engine.ensureNPCPowerModelV200(world, n)`)
  - Engine Classification: `src/engine.js:10310–10317` (`getFormalPositionCategory`) และ `10333–10404` (`ensureNPCPowerModelV200`)
- **สาเหตุและรายละเอียดเชิงเทคนิค**:
  1. **ขาดฟิลด์ v1.7.0 ครบ 11 ฟิลด์**: เมื่อเยาวชนใน `world.youthV270` อายุครบ 22 ปีและถูกแปลงเป็น NPC เต็มตัวใน `world.npcs` อ็อบเจกต์ที่ได้ **ไม่มีฟิลด์** `politicalTrack`, `militaryTrack`, `adminTrack`, `businessTrack`, `leadership`, `planning`, `charisma`, `discipline`, `politicalIdeology`, `militaryIdeology`, `economicIdeology` ทำให้ Person Page (`6406–6423`) แสดงค่า fallback คงที่เหมือนกันทุกคน (`50/100` ทั้ง 4 สาย, `70/70/65/75`, `Realist / Combined Arms / Industrial State-Guided`) โดยไม่สอดคล้องกับ `lifePathV270` หรือ `knowledge` จริงของตัวละคร
  2. **กลายพันธุ์และจำแนกตำแหน่งผิดขณะเรนเดอร์**: หน้า Person Page บรรทัด `6449` เรียก `Engine.ensureNPCPowerModelV200(world, n)` ระหว่างการเรนเดอร์ ซึ่งเพิ่มฟิลด์ใหม่ลงบนตัวละครถึง **31 คีย์** (`68 → 99 keys`) และใน `getFormalPositionCategory(npc)` (`src/engine.js:10315`):
     ```js
     if (npc.track === 'political') return npc.stage >= 6 ? 'Minister' : 'Party Leader';
     ```
     เนื่องจากไม่มี mapping สำหรับ `CADET_TRAINEE` หรือ `JUNIOR_OFFICER` ใน `FORMAL_POSITION_MAP_V200` เด็กฝึกหัดอายุ 22 ปีที่เลือกสายการเมือง (`tier: 0`, `authority: 10`) จึงถูกตั้ง `formalPosition = 'Party Leader'` พร้อม `realInfluence = 63` ทันทีที่เปิดดูหน้า Person Page ทำให้หน้าเดียวกันแสดง `ตำแหน่งปัจจุบัน: นักเรียนนายร้อย / ข้าราชการฝึกหัด (Cadet / Trainee)` ขัดแย้งกับ `ตำแหน่งทางการ: Party Leader (Formal Auth 10) vs Real Influence 63/100`
- **หลักฐานจาก Node.js Runtime Probe (หลังจำลอง 400 ticks)**:
  - พบ `youthV270` ที่เพิ่งแปลงเป็น NPC 4/4 คน (`NPC_4811`, `NPC_4812`, `NPC_4813`, `NPC_4814`) ขาดฟิลด์ทั้ง 11 ตัวข้างต้นทั้งหมด (`undef=4/4`)
  - ก่อนเปิดหน้า Person Page ของ `NPC_4811` (Anatoli Makarov, อายุ 22, Cadet/Trainee, `authority: 10`, `tier: 0`): `formalPosition = undefined`, `realInfluence = undefined`
  - หลัง `Engine.ensureNPCPowerModelV200(w, NPC_4811)` ทำงานตอนเรนเดอร์: `formalPosition = 'Party Leader'`, `realInfluence = 63`, `politicalPower = 59`, `reputation = 79`
  - ตรวจทั้งโลกที่ tick 400 พบ NPC ระดับ `tier === 0` / `CADET_TRAINEE` ที่ถูกจำแนกตำแหน่งผิด (เป็น `'Bureaucrat'` หรือ `'Party Leader'` โดยมี `realInfluence` สูงถึง `58–72`) รวม **113 คน** (เช่น `NPC_1081` อายุ 17 ปี `Applicant / Youth` ได้ `formalPosition: 'Bureaucrat'`, `realInfluence: 61`)
- **ผลกระทบแบบโดมิโน**: ยิ่งเล่นไปหลายปี (generation 2–3) ตัวละครรุ่นใหม่ทั้งหมดจะแสดงค่าสกิลปลอมเหมือนกันหมด และได้ตำแหน่งทางการ/อำนาจจริงเกินจริงทันทีเมื่อถูกเปิดดู
- **แนวทางแก้ไขที่แนะนำ**:
  1. เรียกฟังก์ชันเติมฟิลด์ Deep Profile (`politicalTrack`, `leadership`, `ideology` ฯลฯ) และ `ensureNPCPowerModelV200` ตั้งแต่ตอนสร้าง NPC จาก `youthV270` ใน engine (แทนที่จะมา mutate ตอน UI เรนเดอร์)
  2. เพิ่มเงื่อนไข `if (npc.positionId === 'CADET_TRAINEE' || npc.tier === 0) return 'Cadet / Youth';` และ `if (npc.positionId === 'JUNIOR_OFFICER') return 'Junior Official';` ที่ด้านบนของ `getFormalPositionCategory(npc)`

---

### `R2W3-03-05` — หน้า State Page ซ่อนสงครามพันธมิตร (Coalition Wars): 18 ประเทศที่กำลังรบจริงในแนวร่วมแสดงสถานะ `"ภาวะสันติภาพ"`

- **ระดับความรุนแรง:** P1
- **หมวดหมู่**: Missing Data / Misleading War Status
- **ตำแหน่งโค้ด**: `src/ui.js:5900, 6030` (`renderDedicatedEntityPage` — State Page)
- **สาเหตุและรายละเอียดเชิงเทคนิค**:
  - บรรทัด `5900` กรองสงครามของรัฐเฉพาะคู่กรณีหลักเท่านั้น:
    ```js
    const stateWars = (world.wars || []).filter((w) => w.attackerId === st.id || w.defenderId === st.id);
    ```
  - แต่ใน engine สงครามขนาดใหญ่เป็นสงครามแนวร่วมพหุชาติ ซึ่งเก็บรายชื่อประเทศพันธมิตรที่เข้าร่วมรบจริงไว้ใน `w.attackerCoalitionCommand.participatingStates` และ `w.defenderCoalitionCommand.participatingStates`
  - ทำให้ทุกประเทศพันธมิตรที่ไม่ใช่ `attackerId` หรือ `defenderId` ตัวหลัก ได้ `stateWars = []` และหน้า State Page บรรทัด `6030` แสดง **`สงครามปัจจุบัน: ภาวะสันติภาพ`** ทั้งที่กำลังส่งกำลังพลร่วมรบอยู่
- **หลักฐานจาก Node.js Runtime Probe**:
  - ทดสอบประกาศสงคราม `Engine.setDiplomaticStatus(w, 'US', 'CN', 'War')` แล้วเดิน 5 ticks:
    ```text
    War WAR_US_CN_2026:
      attackerId=US, defenderId=CN
      atkCoalition=["US","GB","FR","DE","IT","PL","ES","CA","NL","SE","NO","FI","DK","CZ","RO","GR","PT","JP"]
      defCoalition=["CN","RU"]
    ```
    ทั้ง **18 ประเทศแนวร่วม** (`GB`, `FR`, `DE`, `IT`, `PL`, `ES`, `CA`, `NL`, `SE`, `NO`, `FI`, `DK`, `CZ`, `RO`, `GR`, `PT`, `JP`, `RU`) มี `stateWars.length === 0` บน State Page และแสดง `"ภาวะสันติภาพ"` ทั้งที่อยู่ใน `WAR_US_CN_2026`
- **ผลกระทบแบบโดมิโน**: ผู้สังเกตการณ์ที่เปิดดู State Page ของพันธมิตร NATO/Quad/RU ระหว่างสงครามโลกจะเข้าใจผิดว่าประเทศเหล่านั้นไม่ได้เข้าร่วมสงคราม และไม่มีลิงก์ `war:<id>` ให้คลิกเข้าไปดูแนวรบ
- **แนวทางแก้ไขที่แนะนำ**: ขยายเงื่อนไขบรรทัด `5900` ให้ครอบคลุม `(w.attackerCoalitionCommand?.participatingStates || []).includes(st.id) || (w.defenderCoalitionCommand?.participatingStates || []).includes(st.id)`

---

### `R2W3-03-06` — บั๊กเงื่อนไข `st.democracyState` แสดงกล่องประชาธิปไตยบนรัฐเผด็จการ/สมบูรณาญาสิทธิราชย์ครบทุกประเทศ (11/11) + ค่า `coalitionStability` ขัดแย้งกันเอง 2 จุดบน State Page หน้าเดียวกัน

- **ระดับความรุนแรง:** P1
- **หมวดหมู่**: Contradictory UI Display / Dual-Source Metric Drift
- **ตำแหน่งโค้ด**:
  - กล่องประชาธิปไตย: `src/ui.js:6068` (`st.democracyState.coalitionStability`)
  - กล่อง Power Network & Stability: `src/ui.js:6156` (`st.coalitionStability`)
- **สาเหตุและรายละเอียดเชิงเทคนิค**:
  1. **Mirror Bug ของ `st.underground` (`W3-03-02`)**: บรรทัด `6068` ตรวจเพียง `${st.democracyState ? ... : ''}` แต่ใน engine **ทุกรัฐทั้ง 60/60 รัฐมีอ็อบเจกต์ `st.democracyState` อยู่เสมอ** ส่งผลให้รัฐเผด็จการ/พรรคเดียว/คณะทหาร/สมบูรณาญาสิทธิราชย์ทุกประเทศ (11/11 รัฐที่ `underground.active === true` รวมถึงซาอุดีอาระเบีย `SA` ที่เป็น `สมบูรณาญาสิทธิราชย์`) แสดงกล่อง **`🗳️ ระบบประชาธิปไตย & รัฐบาลผสม: เสถียรภาพพรรคร่วม ... • เลือกตั้งครั้งถัดไป ค.ศ. ...`** ซ้อนอยู่ใต้กล่องเครือข่ายใต้ดินเผด็จการทันที
  2. **ค่า `coalitionStability` ขัดแย้งกันบนหน้าเดียวกัน**: บรรทัด `6068` อ่าน `st.democracyState.coalitionStability` ขณะที่บรรทัด `6156` ในหน้า State Page เดียวกันอ่าน `st.coalitionStability` ซึ่งเป็นคนละฟิลด์และอัปเดตไม่พร้อมกัน
- **หลักฐานจาก Node.js Runtime Probe (หลังจำลอง 400 ticks)**:
  - รัฐที่มี `underground.active === true` จำนวน **11/11 รัฐ** มี `st.democracyState` ครบทั้งหมด เช่น:
    - `CN` (`สาธารณรัฐสังคมนิยมรวมศูนย์`): แสดง `เลือกตั้งครั้งถัดไป ค.ศ. 2029, เสถียรภาพพรรคร่วม 84%`
    - `MM` (`อำนาจนิยมฝ่ายบริหารเบ็ดเสร็จ`): แสดง `เลือกตั้งครั้งถัดไป ค.ศ. 2030, เสถียรภาพพรรคร่วม 48%`
    - `SA` (`สมบูรณาญาสิทธิราชย์`): แสดง `เลือกตั้งครั้งถัดไป ค.ศ. 2028, เสถียรภาพพรรคร่วม 88%`
  - ความขัดแย้งของค่า Coalition Stability บนหน้า State Page ของ `MN` ที่ tick 400:
    - บรรทัด `6068` (`st.democracyState.coalitionStability`): **`73.3%`**
    - บรรทัด `6156` (`st.coalitionStability`): **`84%`** (ต่างกัน **10.7%** บนหน้าเดียวกัน)
- **ผลกระทบแบบโดมิโน**: ข้อมูลระบอบการปกครองขัดแย้งกันเองอย่างชัดเจนต่อสายตาผู้สังเกตการณ์ และตัวเลขเสถียรภาพรัฐบาลผสมบนหน้าเดียวกันไม่ตรงกัน
- **แนวทางแก้ไขที่แนะนำ**: แสดงกล่อง `st.democracyState` เฉพาะรัฐที่ `!['Authoritarian', 'One_Party', 'Military_Junta', 'Absolute_Monarchy'].includes(st.regimeCategory)` และเชื่อมค่า `coalitionStability` ให้ใช้แหล่งข้อมูลเดียวกัน (Single Source of Truth)

---

### `R2W3-03-07` — สูตร KPI `GDP เมือง` (`c.economicOutput`) คลาดเคลื่อนจาก `st.gdpB` ถึง 1.9–11.8 เท่า + Cache ของ State/City/Person ค้างไม่ยอมอัปเดตหลังกดบันทึก Inline Edit ขณะหยุดเวลา

- **ระดับความรุนแรง:** P2
- **หมวดหมู่**: Misleading KPI Formula & Stale Cache After Inline Edit
- **ตำแหน่งโค้ด**:
  - City Page KPI: `src/ui.js:6270` (`GDP เมือง: $${c.economicOutput || c.economy}B`) เทียบกับ `src/engine.js:8583, 9641`
  - Inline City Save: `src/ui.js:7614–7624` เทียบกับ `src/engine.js:1475` (`getStateSummaryMetrics` cache 6 ticks)
  - Inline Person Save: `src/ui.js:7629–7638` เทียบกับ `src/engine.js:10401` (`ensureNPCPowerModelV200` ตรวจ `npc._powerDirty`)
- **สาเหตุและรายละเอียดเชิงเทคนิค**:
  1. **สูตร `GDP เมือง` ไม่ได้สเกลตาม `st.gdpB`**: ใน `src/engine.js:8583, 9641` คำนวณ `city.economicOutput = +(Math.max(8, (city.popM || 1.5) * (city.economy || 82) * 0.22)).toFixed(1)` ซึ่งเป็นดัชนีดิบที่ไม่ได้อิง GDP ของประเทศ แต่ City Page (`6270`) ติดป้ายหน่วยเป็น **`GDP เมือง: $...B`** ทำให้ผลรวม GDP ทุกเมืองในประเทศห่างจาก GDP ประเทศมหาศาล
  2. **Stale `_summaryCache` & `economicOutput` หลัง Inline City Edit**: เมื่อผู้ใช้แก้ `popM`, `economy`, หรือ `troops` ของเมืองขณะเกมหยุด (`world.tick > 0`) ตัวจัดการ `btnSaveInlineCity` (`7614–7624`) **ไม่ตั้ง `st.frontlineDirty = true`** และไม่ลบ `world._summaryCache[c.stateId]` ทำให้ `Engine.getStateSummaryMetrics` (`src/engine.js:1475`) คืนค่า cache เก่าต่อไปอีกสูงสุด 6 ticks เมื่อผู้ใช้กลับไปหน้า State/World Page รวมถึง **ไม่คำนวณ `c.economicOutput` ใหม่** ทำให้ `GDP เมือง` บนหน้า City Page เองก็ไม่เปลี่ยน
  3. **Stale Power Model หลัง Inline Person Edit**: ตัวจัดการ `btnSaveInlinePerson` (`7629–7638`) แก้ `n.intelligence`, `n.personality.ambition`, `n.knowledge.military` แต่ **ไม่ตั้ง `n._powerDirty = true`** และไม่คำนวณ `competence` / `strategicAbility` ใหม่ ทำให้แผง Personal Power Network 2.0 ด้านล่างของหน้า Person Page เดียวกันยังคงแสดงค่าเก่าทั้งหมด
- **หลักฐานจาก Node.js Runtime Probe**:
  - เทียบผลรวม `city.economicOutput` กับ `st.gdpB` ที่ Day 0:
    - **US**: `st.gdpB = $28,500B` vs `sum(city.economicOutput) = $2,406.9B` (**ต่างกัน 11.8 เท่า**)
    - **SG**: `st.gdpB = $1,950B` vs `sum(city.economicOutput) = $207.7B` (**ต่างกัน 9.4 เท่า**)
    - **CN**: `st.gdpB = $19,800B` vs `sum(city.economicOutput) = $5,203.8B` (**ต่างกัน 3.8 เท่า**)
    - **TH**: `st.gdpB = $1,662.6B` vs `sum(city.economicOutput) = $889.7B` (**ต่างกัน 1.9 เท่า**)
  - ทดสอบ Inline City Edit ที่ `tick = 10` เพิ่ม `CITY_US_DC` (`popM +50`, `troops +100,000`): `getStateSummaryMetrics(w, 'US')` ยังคงคืน `pop = 118.3, troops = 130000` (Stale = `true`) และแก้ `CITY_TH_BKK` (`popM = 50, economy = 100`) ค่า `c.economicOutput` ยังค้างที่ `221.8` (แทนที่จะเป็น `1100`)
  - ทดสอบ Inline Person Edit บน `NPC_1001` ตั้ง `intelligence = 99, knowledge.military = 100, ambition = 99` แล้วเรียก `ensureNPCPowerModelV200`: `competence: 62`, `strategicAbility: 47`, `realInfluence: 76` **ไม่เปลี่ยนแปลงแม้แต่จุดเดียว**
- **แนวทางแก้ไขที่แนะนำ**:
  1. ปรับสูตร `city.economicOutput` ให้แจกแจงสัดส่วนจาก `st.gdpB` (หรือเปลี่ยนป้ายแสดงผลเป็น "ดัชนีผลผลิตเมือง" หากไม่สเกลตาม GDP)
  2. ใน `btnSaveInlineCity` ให้ตั้ง `if (world.states[c.stateId]) world.states[c.stateId].frontlineDirty = true;` และอัปเดต `c.economicOutput` ทันที
  3. ใน `btnSaveInlinePerson` ให้คำนวณ `competence` / `strategicAbility` ใหม่และตั้ง `n._powerDirty = true` ก่อน `renderDedicatedEntityPage()`

---

### `R2W3-03-08` — State Page เรียก `ensurePoliticalSimulationV200` กลายพันธุ์ `st.factions` ขณะเรนเดอร์ + ตารางแสดงมิติความพร้อมรบ/เสถียรภาพ/สิ่งอำนวยความสะดวกเมืองแสดงไม่ครบตามหัวข้อ (และ `c.tierLabel` เป็น `undefined` 474/474 เมือง)

- **ระดับความรุนแรง:** P2
- **หมวดหมู่**: Hidden Render-Time Mutation + Incomplete Metric Grids / Missing Property
- **ตำแหน่งโค้ด**:
  - State Page Render-Time Mutation: `src/ui.js:6135` (`Engine.ensurePoliticalSimulationV200(world, st)`)
  - State Page Readiness Grid ("12 มิติ" แต่แสดง 9): `src/ui.js:6108–6123`
  - State Page Stability Grid ("9 มิติ" แต่แสดง 6): `src/ui.js:6145–6161`
  - City Page Facilities ("10 Facilities" แต่แสดง 7) & `c.tierLabel`: `src/ui.js:6258, 6268, 6291–6297`
- **สาเหตุและรายละเอียดเชิงเทคนิค**:
  1. **Render-Time Mutation**: บรรทัด `6135` เรียก `Engine.ensurePoliticalSimulationV200(world, st)` ระหว่างเรนเดอร์ State Page ซึ่งจะแก้ไข `st.factions` แบบ in-place (เพิ่ม faction ใหม่หรือแต่งตั้ง `leaderNpcId` ใหม่ทันทีหากหัวหน้ากลุ่มเดิมเสียชีวิต)
  2. **แสดงข้อมูลไม่ครบตามหัวข้อ/schema จริง**:
     - `st.militaryReadiness` มีครบ **12 มิติ** แต่ State Page (`6113–6123`) แสดงเพียง **9 ช่อง** โดยตัด **`spareParts`, `intelligence`, `communications`** ออกทั้งหมด ทั้งที่หัวข้อเขียนว่า `ความพร้อมรบ 12 มิติ`
     - หัวข้อบรรทัด `6145` เขียนว่า `Government Stability 9 มิติ` แต่ตาราง (`6154–6161`) แสดงเพียง **6 ช่อง**
     - `c.facilities` บนเมืองมี **10 สิ่งอำนวยความสะดวก** (`university`, `industrialZones`, `techSector`, `shipyard`, `aircraftFactory`, `tankFactory`, `semiconductorPlant`, `refinery`, `powerPlant`, `logisticsHub`) แต่ City Page (`6291–6297`) แสดงเพียง **7 badge** โดยตัด **`industrialZones`, `techSector`, `powerPlant`** ออกทั้งหมด
     - บรรทัด `6268` อ่าน `c.tierLabel || ('Tier ' + (c.tier || 3))` แต่ฟิลด์ `c.tierLabel` ไม่มีอยู่จริงบนเมืองใดเลย (`undef = 474/474`)
- **หลักฐานจาก Node.js Runtime Probe**:
  - ที่ tick 400: `ensurePoliticalSimulationV200(w, w.states['US'])` กลายพันธุ์คีย์ `factions` บน `US` ระหว่างเรนเดอร์ (`mutated: true`)
  - `Object.keys(stUS.militaryReadiness)` คืน 12 มิติ + `overallScore` (ขาด 3 มิติบน UI)
  - `CITY_TH_BKK.facilities` มี `industrialZones: true`, `techSector: true`, `powerPlant: true` แต่ไม่ปรากฏ badge ทั้ง 3 บน City Page
  - `c.tierLabel`: `undef = 474/474` เมือง
- **แนวทางแก้ไขที่แนะนำ**: ย้าย `ensurePoliticalSimulationV200` ไปรันเฉพาะใน engine tick/init, เพิ่ม 3 มิติที่ขาดในกริด Readiness และ 3 badge ที่ขาดใน City Facilities, และปรับหัวข้อ Stability ให้ตรงจำนวนมิติที่แสดง

---

### `R2W3-03-09` — ลิงก์กองพลบน State Page ใช้ `.split(' ')[0]` ตัดเลขหน่วยและชื่อค่ายทิ้งจนแสดงข้อความซ้ำกันทุกปุ่ม + ตัวกรองพงศาวดารรัฐดึงข่าวประเทศอื่นมาปน

- **ระดับความรุนแรง:** P2
- **หมวดหมู่**: UI Readability / Link Label Truncation & Filter False-Positives
- **ตำแหน่งโค้ด**:
  - State Page (Unit Links): `src/ui.js:5985`
  - State Page (State Chronicle Filter): `src/ui.js:5902`
- **สาเหตุและรายละเอียดเชิงเทคนิค**:
  1. บรรทัด `5985` สร้างป้ายชื่อลิงก์ของแต่ละกองพลในกองทัพด้วย `world.militaryUnits[uId].name.split(' ')[0]` แต่ชื่อกองพลภาษาไทยวางหมายเลขกองพลไว้หลังช่องว่าง (เช่น `'กองพลยานเกราะและรถถังที่ 1 (ค่ายอดิศร)'`) การตัดเอาเฉพาะ token แรกทำให้เลขกองพลและชื่อค่ายหายไปหมด ทุกปุ่มในกองทัพจึงแสดงข้อความซ้ำซากเหมือนกันทุกอัน
  2. บรรทัด `5902` กรองพงศาวดารของรัฐด้วย `c.stateId === st.id || c.text.includes(st.shortName) || c.text.includes(st.name.split(' ')[0])` ทำให้เหตุการณ์ที่เกิดขึ้นในประเทศอื่น (`c.stateId !== st.id`) แต่มีการพาดพิงชื่อประเทศถูกดึงเข้ามาแย่งพื้นที่ 12 รายการล่าสุดของพงศาวดารรัฐนั้น
- **หลักฐานจาก Node.js Runtime Probe**:
  - บน `ARMY_TH_1` (12 กองพล) ป้ายลิงก์ที่เรนเดอร์จริงจากบรรทัด `5985` คือ:
    ```text
    ['กองพลยานเกราะและรถถังที่', 'กองพลทหารปืนใหญ่และขีปนาวุธที่', 'กองพลยานเกราะและรถถังที่', ...] (ซ้ำกัน 12 ปุ่มโดยไม่มีเลข 1, 3, 5, 6, 7, 8)
    ```
  - บน `stateChronicle` ที่ tick 400 พบข่าวที่มี `c.stateId` เป็นประเทศอื่นปะปนเข้ามา: `TH` 11 รายการ, `US` 10 รายการ, `CN` 6 รายการ, `LA` 5 รายการ
- **แนวทางแก้ไขที่แนะนำ**: แสดงชื่อย่อที่คงหมายเลขหน่วยไว้ (เช่น `u.name.split(' (')[0]` หรือ `u.shortName`) แทน `.split(' ')[0]` และจัดลำดับความสำคัญของ `stateChronicle` ให้แสดง `c.stateId === st.id` ก่อนข่าวพาดพิง

---

### `R2W3-03-10` — ตัวนับ `"Active NPCs"` บน World Page นับรวม NPC เกษียณ + `renderNpcProfileTabsV270` แสดง Raw ID เมื่อพ่อ/แม่/ลูกเสียชีวิต และขาดเครื่องหมาย `$`

- **ระดับความรุนแรง:** P3
- **หมวดหมู่**: Counter Precision / Localization & Dead-Link Polish
- **ตำแหน่งโค้ด**:
  - World Page: `src/ui.js:5814` (`Object.values(world.npcs).filter((n) => n.alive).length`)
  - Person Page (Dead Variable): `src/ui.js:6450` (`const ps = n.powerSources || {};`)
  - NPC Profile Tabs v2.7.0: `src/ui.js:11109, 11121, 11141, 11145`
- **สาเหตุและรายละเอียดเชิงเทคนิค**:
  1. World Page (`5814`) แสดงป้าย `"บุคคลสำคัญ (Active NPCs)"` แต่กรองเพียง `n.alive` โดยไม่ตัด `!n.retired` (และไม่ตัดผู้ถูกคุมขัง) ทำให้ตัวเลข Active NPCs รวมผู้เกษียณไปแล้วด้วย (ที่ tick 400 พบ `aliveButRetired = 6` คน)
  2. ใน `renderNpcProfileTabsV270`:
     - บรรทัด `11141` และ `11145` แสดงรายชื่อบิดา/มารดาและบุตรด้วย `world.npcs[pid] ? <button>...</button> : pid` เนื่องจาก engine ลบ NPC ที่เสียชีวิตออกจาก `world.npcs` (หลัง 400 ticks ถูกลบไปแล้ว 323+ คน) ทันทีที่พ่อแม่หรือบุตรเสียชีวิต หน้าโปรไฟล์จะแสดงรหัสดิบเช่น `NPC_1082` แทนชื่อหรือป้าย `(ล่วงลับ)`
     - บรรทัด `11109` (`${(n.wealthM ?? 25).toFixed(1)}M`) และ `11121` (`${c.capitalB}B`) ขาดเครื่องหมาย `$` ไม่สอดคล้องกับหน้า Person Page (`6425`: `$${n.wealthM}M`)
  3. บรรทัด `6450` ประกาศ `const ps = n.powerSources || {};` แต่ไม่ได้ใช้งานตัวแปร `ps` เลย (dead code)
- **แนวทางแก้ไขที่แนะนำ**: กรอง `n.alive && !n.retired` สำหรับตัวนับ Active NPCs (หรือแสดงแยก `Active / Retired`), เก็บชื่อบิดา/มารดาหรือตรวจตารางประวัติผู้เสียชีวิตก่อนแสดง raw ID ใน `renderNpcProfileTabsV270`, เติมเครื่องหมาย `$` หน้า `wealthM`/`capitalB`, และลบตัวแปร `ps` ที่ไม่ได้ใช้
