# START HERE — คู่มือเริ่มต้นพัฒนา WORLD 2026 ต่อใน Gemini App (`GEMINI_START_HERE.md`)

> ยินดีต้อนรับสู่โปรเจกต์ **WORLD 2026 (`worldsim`)** — ซิปจากสาขา `main` ฉบับนี้เตรียมความพร้อมไว้ครบทั้ง **ซอร์สโค้ดล่าสุดที่ผ่านการทดสอบแล้วถึง `PR-204`**, **ชุดทดสอบ Regression ทั้ง 10 ไฟล์**, **เอกสารตรวจเชิงลึก `docs/audit_v271/`**, และ **ชุดเอกสารส่งต่องานมาตรฐาน AGY**

---

## 1. สถานะปัจจุบันของซิปนี้ (Snapshot Summary)

- **Released Baseline**: `v2.7.2` (`PR-101..PR-106` เสร็จสมบูรณ์ 100%, `471/471` `npm test`, `31/31` Hard-Lock Invariants)
- **Work-In-Progress Included (`v2.8.0` ถึง `PR-204`)**:
  - `PR-201` Economy & Fiscal Conservation — **เสร็จ & ผ่านแล้ว** (`tests/regression_v280_pr201.js`: 14/14 PASS)
  - `PR-202` Military, Warfare & Logistics Conservation — **เสร็จ & ผ่านแล้ว** (`tests/regression_v280_pr202.js`: 25/25 PASS)
  - `PR-203` Politics, Elections, Coups, Parliament, Regional/Parties & Courts — **เสร็จ & ผ่านแล้ว** (`tests/regression_v280_pr203.js`: 19/19 PASS)
  - `PR-204` Territorial Lifecycle, 25-Subsystem Unification/Rebel Cleanup, Immutable `geoGroupId` & `geo_data.js` Coords — **เสร็จ & ผ่านแล้ว** (`tests/regression_v280_pr204.js`: 26/26 PASS)
- **หมายเหตุเวอร์ชัน**: ค่า `VERSION` ใน `src/engine.js` และ `package.json` ยังเป็น `'2.7.2'` จนกว่าจะทำ `PR-205` และ `PR-206` เสร็จและผ่าน `v2.8.0` Hard Exit Gate

---

## 2. ลำดับการอ่านบังคับก่อนเริ่มแก้โค้ด (Mandatory 5-Step Reading Order)

**ต้องอ่านตามลำดับนี้ก่อนเริ่มแก้โค้ดแม้แต่บรรทัดเดียว:**

1. **อ่าน [`Agents.docx`](./Agents.docx) ก่อนเป็นอันดับแรก** — นี่คือ **รัฐธรรมนูญของเกม**
   - **กฎเหล็ก**: ห้ามแก้ไข ลบ เปลี่ยนชื่อ หรือแทนที่ `Agents.docx` และ **ห้ามสร้าง `AGENTS.md` มาทับ**
   - *(หมายเหตุทางเทคนิคสำหรับ Gemini)*: หากอ่าน `.docx` ด้วย Python ให้แตกไฟล์ด้วย `zipfile` + `xml.etree.ElementTree` จาก `word/document.xml` (หรือ `python-docx`)
2. **อ่าน `GEMINI_START_HERE.md` (ไฟล์นี้)** — เพื่อเข้าใจโครงสร้างโฟลเดอร์ สารบัญทั้งโปรเจกต์ และขั้นตอนการทำงาน
3. **อ่าน [`GEMINI_HANDOFF_REPORT.md`](./GEMINI_HANDOFF_REPORT.md)** — เพื่อดู:
   - รายละเอียดสิ่งที่ทำไปแล้วใน `PR-201..PR-204` (**และจุดที่แก้ไปแล้ว ห้ามทำซ้ำ**)
   - สเปกงานที่เหลือแบบละเอียด (`PR-205`, `PR-206`, `v2.8.0` Hard Exit Gate, และ `Phase 3 v2.9.0`: `PR-301..PR-305`)
   - คู่มือวิศวกรรมมาตรฐาน AGY และ **ตารางกับดัก Legacy Tests 10 ข้อ**
4. **อ่าน [`HANDOFF_CHECKPOINT.md`](./HANDOFF_CHECKPOINT.md)** — เช็กลิสต์ย่อสำหรับตรวจทานก่อนส่งมอบแต่ละเฟส
5. **เปิดอ่านรายงานตรวจเชิงลึกใน [`docs/audit_v271/`](./docs/audit_v271/)** (เริ่มจาก `docs/audit_v271/00_MASTER_AUDIT_INDEX.md`) **ก่อนแก้แต่ละ PR** เพื่อตรวจสอบ Audit IDs ที่เกี่ยวข้อง

---

## 3. สารบัญทั้งโปรเจกต์ (Complete Repository Table of Contents)

| ไฟล์ / โฟลเดอร์ | หน้าที่และความสำคัญ | สิทธิ์การแก้ไข |
| :--- | :--- | :--- |
| **`Agents.docx`** | **รัฐธรรมนูญหลักของเกม** (กฎสถาปัตยกรรม, 3 `<script>` blocks, Zero `Math.random()`, Strict Symmetry) | **ห้ามแก้/ลบ/เปลี่ยนชื่อ 100%** |
| **`GEMINI_START_HERE.md`** | คู่มือเริ่มต้นและสารบัญทั้งโปรเจกต์ (ไฟล์นี้) | อ้างอิง |
| **`GEMINI_HANDOFF_REPORT.md`** | รายงานความคืบหน้า + สเปก `PR-205..206`, `PR-301..305` + คู่มือ AGY + กับดักเทสต์ 10 ข้อ | อ้างอิง |
| **`GEMINI_PROMPT.txt`** | ข้อความ Prompt สำเร็จรูปสำหรับก๊อปปี้วางเริ่มงานใน Gemini | อ้างอิง |
| **`HANDOFF_CHECKPOINT.md`** | เช็กลิสต์ส่งต่องานระดับเทคนิคหลังจบ `PR-204` | อ้างอิง |
| **`src/geo_data.js`** | พิกัดแผนที่โลก 474 เมือง + 121 ค่ายทหาร (แก้พิกัด 4 จุดแล้วใน `PR-204`) | แก้ได้ตามแผน |
| **`src/engine.js`** | Simulation Engine หลัก (~43,600+ บรรทัด) | แก้เฉพาะจุด (Surgical Edit) |
| **`src/ui.js`** | ระบบ UI/Canvas/Inspector (~12,770+ บรรทัด) | แก้เฉพาะจุด (Surgical Edit) |
| **`index.html`** | ไฟล์เกมแบบ Single-File (3 inline `<script>` blocks) | **ห้ามแก้ตรง** — สร้างด้วย `npm run build` |
| **`package.json`** | สคริปต์ `build`, `check:invariants`, `test`, `pack` และเลขเวอร์ชัน | อัปเดต `version` ตอนปิดเฟสเท่านั้น |
| **`tools/build_index.js`** | รวม `src/geo_data.js` + `src/engine.js` + `src/ui.js` เป็น `index.html` | ห้ามแก้ |
| **`tools/check_invariants.js`** | ตรวจ Hard-Lock 31 ข้อ (ต้อง **31 PASS, 0 FAIL** ทุก PR) | ห้ามแก้ |
| **`tools/pack_release.js`** | แพ็กไฟล์ปล่อย Clean Release ZIP ลง `dist/` | ห้ามแก้ |
| **`tests/test_and_benchmark.js`** | ชุด QA Regression หลักของเกม (`471` checks + 360-Day Benchmark) | ห้ามลบเทสต์เดิม; เพิ่ม `[V2.8.0]`/`[V2.9.0]` ตอนปิดเฟส |
| **`tests/regression_v272_pr101..106.js`** | Targeted Regression ของ Phase 1 (`v2.7.2`) ทั้ง 6 PR | รันตรวจซ้ำตอนปิดเฟส |
| **`tests/regression_v280_pr201..204.js`** | Targeted Regression ของ Phase 2 (`PR-201..204`) | รันตรวจซ้ำตอนปิดเฟส |
| **`tests/benchmark_results.json`** | ผล Benchmark ล่าสุดของเวอร์ชัน | อัปเดตอัตโนมัติเมื่อรัน `npm test` |
| **`CHANGELOG.md`**, **`CHECKPOINT.md`**, **`QA_REPORT.md`**, **`ROADMAP.md`** | เอกสารสถานะเวอร์ชัน (ต้องมีเลขเวอร์ชันใน header ตรงกับ `src/engine.js` และ `package.json`) | อัปเดตเฉพาะตอนปิดเฟส `v2.8.0` / `v2.9.0` |
| **`docs/audit_v271/`** | ดัชนี + รายงานตรวจเชิงลึก 120 ไฟล์ (ดูแผนที่หัวข้อย่อยด้านล่าง) | **Read-Only** |
| **`docs/ACTOR_AUDIT_V270.md`**, **`docs/REAL_NAMES_V250.md`** | รายงานตรวจสอบบทบาทและชื่อจริงในเกม | **Read-Only** |
| **`World2026_v2_7_0_BugReport.md`**, **`World2026_v2_7_0_NeutralityReport.md`** | รายงานบั๊กและความเป็นกลางตั้งต้นของ `v2.7.0` | **Read-Only** |
| **`ideas/`** | คลังไอเดียฟีเจอร์ใหม่ (`001_observer_storytelling_pack.md`, `002_world_forces_and_new_actors_pack.md`) | **ห้ามทำ (Feature Freeze จนกว่าจบ `v2.9.0`)** |
| **`dist/`** | โฟลเดอร์ชั่วคราวสำหรับ `npm run pack` | **ห้าม commit `.zip` ลง `main`** (เก็บลงสาขา `archive/release-zips` เท่านั้น) |

---

## 4. แผนที่เจาะจงไฟล์ Audit ใน `docs/audit_v271/` สำหรับงานที่เหลือ

- **ดัชนีกลาง**: `docs/audit_v271/00_MASTER_AUDIT_INDEX.md`
- **สำหรับ `PR-205` (Schema Drift 40+ จุด)**:
  - `docs/audit_v271/wave1_core_econ_mil_dip/` & `r2_wave1_core_econ_mil_dip/`
  - `docs/audit_v271/wave2_politics_society_lifepaths/` & `r2_wave2_politics_society_lifepaths/`
  - `docs/audit_v271/wave3_ui_observer_edit_localization/` & `r2_wave3_ui_observer_edit_localization/` (เช็กฟิลด์ `src/ui.js`)
  - `docs/audit_v271/wave5_holistic_overview/` (`RC-2` Schema Drift)
- **สำหรับ `PR-206` (Deadlocks, 12 `WEB_LINKS_V270`, Demographics/Dynasties/Refugees/GC)**:
  - `docs/audit_v271/wave2_politics_society_lifepaths/` & `r2_wave2_politics_society_lifepaths/`
  - `docs/audit_v271/wave4_domino_soak_saveload_architecture/` & `r2_wave4_domino_soak_saveload_architecture/`
  - `docs/audit_v271/wave5_holistic_overview/` (`OV-07` Domino Matrix, `RC-3`, `RC-4`)
- **สำหรับ Phase 3 `v2.9.0` (`PR-301..PR-305`: 3-Pillar Neutrality & Pure Observer)**:
  - `docs/audit_v271/wave1r_reaudit_neutrality_organic/`
  - `docs/audit_v271/wave3_ui_observer_edit_localization/` & `r2_wave3_ui_observer_edit_localization/`
  - `docs/audit_v271/wave5_holistic_overview/` (`OV-09` 3-Pillar Scorecard, `RC-7`, `RC-8`)
  - `docs/audit_v271/wave6_dev_plan_guidelines/` (`DEV-07`, `DEV-08`, `DEV-09`)

---

## 5. ขั้นตอนการทำงานให้มีคุณภาพเท่าทำใน AGY

### 5.1 วงจรการทำงานต่อ 1 PR (`PR-205`, `PR-206`, `PR-301..PR-305`)
1. **อ่าน Audit IDs** ใน `docs/audit_v271/` + เช็กรายละเอียดใน `GEMINI_HANDOFF_REPORT.md` ข้อ 3
2. **Locate Before Read**: ค้นหาเลขบรรทัดฟังก์ชันเป้าหมายใน `src/engine.js` / `src/ui.js` ก่อนอ่าน (ห้ามเดาเลขบรรทัดหรือเขียนทับทั้งไฟล์)
3. **ตรวจ Monkey-Patch (`_orig*`)**: ถ้าฟังก์ชันถูกห่อหลายชั้น (`stepDay`, `holdParliamentSession`, `enactLegislationBillV230`, `startDefectionV240` ฯลฯ) ต้องตรวจทุกชั้นให้สอดคล้องกัน
4. **ตรวจ Legacy Test Traps 10 ข้อ** ใน `GEMINI_HANDOFF_REPORT.md` ข้อ 4 ก่อนแก้ทุกครั้ง
5. **เขียน Targeted Regression Test** (`tests/regression_v280_pr205.js`, `regression_v280_pr206.js`, `regression_v290_pr301..305.js`) โดยใช้ `Engine.createInitialWorld(seed)`
6. **Verify 100% ทุก PR**:
   ```bash
   npm run build && npm run check:invariants
   node tests/regression_v280_pr20X.js
   ```
   *(สำหรับ `PR-205` ให้รัน `node tests/regression_v272_pr102.js` พ่วงด้วยเพื่อยืนยันว่า `renderWarsWindow` ยัง Read-Only 100%)*

### 5.2 เกณฑ์ปิดเฟส (`v2.8.0` และ `v2.9.0` Hard Exit Gate)
1. อัปเดต `VERSION` ใน `src/engine.js` และ `package.json` ให้ตรงกัน (`2.8.0` → แล้วค่อย `2.9.0` ใน Phase 3)
2. อัปเดต `CHANGELOG.md`, `CHECKPOINT.md`, `QA_REPORT.md`, `ROADMAP.md` (header ต้องมีเลขเวอร์ชันใหม่) และเพิ่มชุดตรวจ `[V2.8.0]` / `[V2.9.0]` ใน `tests/test_and_benchmark.js`
3. รันตรวจเต็มรูปแบบและต้องผ่าน 100%:
   ```bash
   npm run build && npm run check:invariants
   NODE_OPTIONS="--max-old-space-size=4096" npm test
   ```
   *(พร้อมรัน `tests/regression_v272_pr101..106.js` และ `tests/regression_v280_pr201..206.js` ครบทุกไฟล์)*
4. แพ็ก Release ZIP ด้วย `npm run pack` และเก็บ ZIP ลงสาขา `archive/release-zips` เท่านั้น (อย่าทิ้ง `.zip` ไว้บน `main`)

### 5.3 กรณีใช้งานในแอป Gemini ที่ไม่มีสิทธิ์รัน Node/Bash โดยตรง
หากสภาพแวดล้อมในแอป Gemini ไม่สามารถรันคำสั่ง `node` / `npm` ได้เอง:
- ให้ Gemini อ่านไฟล์ทั้งหมดจากซิปนี้, วิเคราะห์ตาม `GEMINI_HANDOFF_REPORT.md` + `docs/audit_v271/`, แล้วส่งมอบโค้ดแก้ไขแบบ **Surgical Diff / ไฟล์ `src/*` และ `tests/*` ที่แก้ครบสมบูรณ์** ให้ผู้ใช้ดาวน์โหลดไปวางทับ แล้วรันคำสั่ง `npm run build && npm run check:invariants` และ `node tests/...` ใน Termux พร้อมนำผลลัพธ์กลับมาตรวจจนผ่าน 100%

---

## 6. Prompt พร้อมใช้งานสำหรับก๊อปปี้ไปวางใน Gemini App

ดูไฟล์ [`GEMINI_PROMPT.txt`](./GEMINI_PROMPT.txt) หรือก๊อปปี้ข้อความด้านล่างนี้ไปวางพร้อมกับอัปโหลดไฟล์ `.zip` ได้เลย:

```text
ฉันอัปโหลดซิปโปรเจกต์ WORLD 2026 (`worldsim`) จากสาขา `main` (รวมงานที่เสร็จแล้วถึง `PR-204` และชุดเอกสารส่งต่อครบชุด)
ก่อนเริ่มทำงานหรือแก้โค้ดแม้แต่บรรทัดเดียว ให้ทำตามลำดับนี้:
1. อ่าน `Agents.docx` (รัฐธรรมนูญเกม — ห้ามแก้/ลบ/เปลี่ยนชื่อ และห้ามสร้าง `AGENTS.md`)
2. อ่าน `GEMINI_START_HERE.md` เพื่อดูสารบัญทั้งโปรเจกต์และขั้นตอนการทำงานมาตรฐาน AGY
3. อ่าน `GEMINI_HANDOFF_REPORT.md` และ `HANDOFF_CHECKPOINT.md` เพื่อดูสิ่งที่ทำเสร็จแล้วถึง PR-204, จุดที่แก้แล้วห้ามทำซ้ำ, งานที่เหลือ (`PR-205`, `PR-206`, `v2.8.0` Release, และ `Phase 3 v2.9.0: PR-301..PR-305`), และตารางกับดัก Legacy Tests 10 ข้อ
4. ก่อนแก้แต่ละ PR ให้อ่าน Audit IDs ใน `docs/audit_v271/` ตามแผนที่ใน `GEMINI_START_HERE.md`

เป้าหมาย: ทำงานต่อตั้งแต่ `PR-205` -> `PR-206` -> ปิด `v2.8.0` Hard Exit Gate -> ทำ `Phase 3 (v2.9.0: PR-301..PR-305)` ให้มาตรฐานและความละเอียดเทียบเท่าการทำงานใน AGY โดยยึด Feature Freeze (ห้ามทำ `ideas/` หรือ Phase 4) และกฎ 0 `Math.random()` / 3 `<script>` blocks ใน `index.html` อย่างเคร่งครัด

หากสภาพแวดล้อมนี้รัน `node`/`npm` ไม่ได้ ให้บอกฉันชัดเจน และส่งโค้ดแก้ไขแบบเฉพาะจุด (Surgical Edit) พร้อมไฟล์ทดสอบ `tests/regression_*.js` และคำสั่งที่ฉันต้องนำไปรันตรวจใน Termux ทีละ PR จนกว่าจะผ่าน 100%
```
