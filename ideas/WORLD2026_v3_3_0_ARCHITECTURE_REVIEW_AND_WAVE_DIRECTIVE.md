# WORLD 2026 v3.3.0 — บทวิจารณ์แผน, มติตัดสินใจ และคำสั่งเริ่มงาน (Architecture Review & Binding Wave Directive)

> **สถานะเอกสาร:** มติผูกพัน (Binding) ใช้แทนส่วนที่ขัดกันในเอกสาร 4 ฉบับใน `ideas/`
> **ฐานโค้ด:** `v3.2.0` บนสาขา `main` (ยังไม่แก้ `src/engine/*` ใด ๆ หลังปล่อย v3.2.0)
> **ลำดับความสำคัญของเอกสาร (สูง → ต่ำ):**
> 1. `Agents.docx` (รัฐธรรมนูญ — ห้ามแก้)
> 2. **เอกสารนี้** (มติและลำดับงาน)
> 3. `ideas/WORLD2026_REGIME_SYSTEM_SPEC.md` (สเปกเทคนิคหลักของระบบระบอบ)
> 4. `ideas/WORLD2026_v3_3_0_REMEDIATION_PLAN_AND_AGY_HANDOFF.md` (แผน 5 Wave เดิม — ถูกปรับโดยเอกสารนี้)
> 5. `ideas/WORLD2026_v3_2_0_30Y_REGIME_AUDIT_REPORT.md` (หลักฐาน/บรรทัดโค้ด)
> 6. `ideas/World 2026 v3.2.0 Regime Audit and Religious State Design.docx`, `ideas/WORLD 2026 v3.2.0 — Military Equipment ... .docx`, `ideas/รายงานข้อเสนอขยายโลก ... .docx` (ข้อมูลอ้างอิง/งานอนาคต)
>
> ถ้าเอกสารล่างขัดกับเอกสารบน ให้ยึดเอกสารบนเสมอ

---

## ส่วนที่ 1 — จุดบอด ช่องโหว่ และความขัดแย้งระหว่างสเปก

### 1.1 ความขัดแย้งตรงระหว่างเอกสาร (ต้องตัดสิน)

| # | ประเด็น | เอกสาร A | เอกสาร B | **มติ** |
|---|---|---|---|---|
| C1 | จำนวนระบอบ | MD Spec: 8 ระบอบปิด | Docx ศาสนา: 11+ (`Transitional_Government`, `Failed_State`, `Personalist_Dictatorship`, …) | **8 ระบอบ** (`REGIME_IDS_VNEXT`). `Personalist` = `Authoritarian/PERSONALIST`. `Transitional_Government` ใช้เป็น **สถานะเปลี่ยนผ่าน** (`st.regimeTransitionV33`) ไม่ใช่ enum ใหม่ (ดู 3.2). `Failed_State` เลื่อนไป v3.5.0 |
| C2 | ระบอบของ `KP` | MD Spec: `One_Party/PARTY_MILITARY` | Docx: `Personalist_Dictatorship` + สืบทอดในตระกูล | **`One_Party` + `regimeSubtype.oneParty = 'PARTY_MILITARY'`** (ไม่มี enum Personalist) |
| C3 | การคืนอำนาจหลังรัฐประหาร (exile restoration) | MD Spec §1.2: "path นี้ดีแล้ว เก็บไว้" | Docx B1: "บั๊กร้ายแรงที่สุด" (คืนภายใน 45 วัน) | **เก็บ path ไว้ แต่ต้อง**: ระบอบทหารอยู่ ≥ 365 วัน + มีผู้กระทำ (ผู้นำพลัดถิ่นที่ยังมีชีวิต = sponsor) + ผ่าน `transitionRegime` + เงื่อนไข `stability < 15` **หรือ** การลุกฮือ (`dissidentNetwork ≥ 70`) |
| C4 | รัฐประหารในรัฐ `Constitutional_Monarchy` | Docx: "กษัตริย์ควรอยู่ต่อ รัฐบาลถูกแทน" | Docx/MD: "Junta ต้องมีหัวหน้าเป็นทหาร" | **รูปแบบ "รัฐบาลทหารใต้ราชบัลลังก์"**: `regimeCategory = 'Military_Junta'` + `st.crownRetainedV33 = true` → กษัตริย์คง `HEAD_OF_STATE` (พิธีการ), นายพลถือตำแหน่ง `PRIME_MINISTER` (ชื่อแสดง "ประธานคณะรัฐประหาร") และเป็น **ประธานสภาตัดสินใจ** (`councilChair = PRIME_MINISTER`). Invariant "Junta นำโดยทหาร" หมายถึง **ประธานสภาบริหารเป็นทหาร** ไม่ใช่ HOS เสมอไป เมื่อออกจาก Junta ให้กลับเป็น `Constitutional_Monarchy` |
| C5 | ใช้รหัสรัฐ (`id === 'KP'`) ในการ migrate | MD Spec §10 ใช้ `if id === 'KP'` | MD Spec §0 ข้อ 3 + Agents.docx Strict Symmetry ห้ามกฎผูกรหัสรัฐ | **ข้อมูลตั้งต้นรายรัฐ = อนุญาต (data), กฎ = ห้าม**. ให้ประทับ `regimeCategory/regimeSubtype/territorialStructure` ลงใน **state literal** ตรง ๆ และสร้างตาราง `STARTING_REGIME_DATA_V33` (data table) ใช้ทั้งโลกใหม่และ migrate เซฟเก่า ห้ามมี `if (st.id === …)` ในโค้ดตรรกะ |
| C6 | `IR` เป็น `Theocracy` ตั้งแต่ Wave 1 แต่กลไกนักบวชมาใน Wave 4 | แผนเดิม Wave 1 ประทับ IR | MD Spec §4: "ห้ามเริ่มเนื้อหา theocracy ก่อนขั้น 1–4" | **ประทับ IR/SA/AE ใน Wave 1 ได้** โดย `regimeProfile` ต้องมีค่าครบทุกฟิลด์สำหรับ `Theocracy` และ `Absolute_Monarchy` ตั้งแต่ Wave 1 (closed, ไม่มีเลือกตั้งที่เปลี่ยน HOS, ศาลต่ำ) และกำหนด **พฤติกรรมชั่วคราว** ที่ระบุใน Wave 1 ข้อ 1.7 — กลไกเต็ม (Assembly of Experts, guardian veto) อยู่ Wave 4 |
| C7 | `LAW_SECULAR_CONSTITUTION` อยู่ Wave 3 | แผนเดิม Wave 3 | ต้องใช้ `sacredVeto` ซึ่งมาใน Wave 4 | **ย้าย `LAW_SECULAR_CONSTITUTION` ไป Wave 4**. `LAW_REPUBLICAN_SETTLEMENT` คงไว้ Wave 3 |
| C8 | ลำดับการขยายโลก | Docx ขยายโลก: v3.3.0 = ล้างข้อมูล + เมืองคลื่น A | แผนเดิม: ขยายโลก v3.5.0 | **v3.5.0** (ต้องขออนุมัติแก้ `Agents.docx` 60 รัฐ / 474 เมือง ก่อน) — v3.3.0 ห้ามเปลี่ยนจำนวนรัฐ/เมือง/ค่าย/CSG |
| C9 | ระบบศาสนาเต็ม (`faithShares`, `religiousMovements[]`) | Docx ศาสนา: ทำทันที | MD Spec: ทำเฉพาะสถาบัน | **v3.3.0 = สถาบัน Theocracy 3 รูปแบบเท่านั้น**. ระบบศาสนาระดับประชากรเลื่อนไป **v3.5.0 พร้อมการแยกรัฐ** (เพื่อไม่ต้องเขียน `faithShares` ซ้ำสองรอบเมื่อรัฐกลุ่มถูกแยก) แต่ Wave 1 ต้องจองฟิลด์ว่าง (schema hook) ไว้ |
| C10 | `MM` | MD Spec: `Military_Junta` | Docx: `Authoritarian (MANAGED)` ตามเหตุการณ์ 2026 | **คง `Military_Junta`** (หลัง `LA` ย้ายเป็น `One_Party` แล้ว `MM` จะเป็นรัฐ Junta เพียงรัฐเดียวตอนเริ่ม — สำคัญต่อการสังเกตการณ์) |
| C11 | คลัง 121 ค่าย vs TH มี 8 ค่าย (EQ-01) | Equipment Docx: ลดค่าย TH หรือแก้รัฐธรรมนูญ | Agents.docx ล็อก 121 ค่าย | **v3.4.0**: คง 121 ค่าย ห้ามลบ/เพิ่ม แก้โดยปรับ **ขนาด/บทบาท/ยุทโธปกรณ์** ให้ผูกกับคุณสมบัติรัฐ (GDP, กำลังพล, doctrine) แทนจำนวนค่าย |

### 1.2 จุดบอดที่แผนเดิมยังไม่ครอบคลุม

| # | จุดบอด | ผลเสีย | การแก้ (อยู่ Wave ไหน) |
|---|---|---|---|
| G1 | **ไม่มี Baseline วัดผลก่อนแก้** แผนเดิมตั้งเป้า "จำนวนการเปลี่ยนระบอบสมเหตุสมผล" แต่ไม่มีเครื่องมือวัดซ้ำได้ | พิสูจน์ไม่ได้ว่าแต่ละ Wave ดีขึ้นหรือแย่ลง | **เพิ่ม Wave 0** (เครื่องมือวัด + baseline v3.2.0) |
| G2 | **ลอตเตอรี่ `gdpB < 800` และลูปรัฐประหาร 45 วัน ยังทำงานอยู่ตลอด Wave 1** (แผนเดิมแก้ใน Wave 2–3) | Soak ของ Wave 1 จะเต็มไปด้วยสัญญาณรบกวน (~950 การพลิก) อ่านผลไม่ได้ และ MD Spec P0-3 สั่งให้ "หยุดเรียกทันที" | **ย้าย stopgap เข้า Wave 1**: ตัดเงื่อนไข `gdpB < 800`, ปฏิเสธ `newRegime === oldRegime`, เพิ่ม cooldown 360 ticks ร่วมกัน |
| G3 | ฟังก์ชันจัดประเภทกระจัดกระจาย (`isAuth`, `isDem`, regex ~30+ จุดใน 10 โมดูล) แผนเดิมกวาดเฉพาะบางจุดใน Wave 1 ที่เหลือไป Wave 3 | ระหว่าง Wave 1–3 จะมี 2 ระบบจัดประเภทพร้อมกัน (SSOT ใหม่ + regex เก่า) → ขัดกันเอง | **Wave 1 ต้องกวาดทุกจุดจัดประเภท (classification) ให้ผ่าน `regimeProfile`** (เฉพาะการจำแนก ไม่ใช่การออกแบบพฤติกรรมใหม่) + เพิ่ม lint กันถอยหลัง |
| G4 | **NPC ideology ตอนเริ่มเกมไม่สัมพันธ์กับระบอบ** (`ideology6` สุ่มเกาส์เซียนทั้งโลก, `faith` เป็น noise) | เมื่อ Wave 3 ใช้ `regimeAffinity` ตัดสินการเปลี่ยนระบอบ ชนชั้นนำของรัฐปิดจะ "อยากเป็นประชาธิปไตย" เป็นส่วนใหญ่ → พลิกระบอบหมู่ซ้ำอีก | **Wave 3**: Day-0 calibration — ชนชั้นนำ (Tier ≥ 3 ในตำแหน่ง) ของรัฐถูกดึง `ideology6` เข้าหา `affinityCentroid` ของระบอบปัจจุบันด้วยน้ำหนักจำกัด (selection effect) ตามคุณสมบัติระบอบ ไม่ใช่รหัสรัฐ; ทำเฉพาะโลกใหม่ เซฟเก่าไม่แตะ mind |
| G5 | ไม่มี **แรงยึดเหนี่ยวของสถาบัน (institutional entrenchment)** | ต่อให้มี cooldown ระบอบใหม่ก็ยังเปราะเท่าระบอบเก่า | **Wave 3**: เพิ่ม `regimeAgeYears` → โบนัสฝั่งผู้ปกป้องใน power check (`+min(15, 1.5 × ปี)`), หายไปเมื่อเกิดวิกฤตรุนแรง |
| G6 | Edit Hub (God-Sandbox) เปลี่ยนระบอบโดยตรงด้วยการเขียน `st.regimeCategory` | ข้ามผลข้างเคียง (พรรค, HOS, ระบบเลือกตั้ง) → เกิดสถานะผิดกฎ | ทุกการแก้ระบอบจาก Edit Hub ต้องผ่าน `transitionRegime(..., cause:'EDIT')` (ข้าม contest แต่บังคับ entry effects + invariants + Undo) — Wave 3 |
| G7 | `regimeProfile(st)` ถูกเรียกถี่มาก (ทุกการตัดสินใจ NPC) | เสี่ยงทำ `ms/tick` เพิ่ม และเสี่ยงหลุดลงไฟล์เซฟ | Profile เป็นออบเจ็กต์ `Object.freeze` สร้างครั้งเดียวต่อ (category, subtype) เก็บแคชใน non-enumerable runtime **ห้ามเขียนลง state/save** |
| G8 | v2.9.0 ประกาศ "Zero TH bias" แต่ EQ-01 พบ TH มี 8 ค่าย/ยุทโธปกรณ์สูงสุด และ Docx ขยายโลกพบไทยมีเมืองหนาแน่นสุด | การทดสอบความเป็นกลางเดิมตรวจแค่ **โค้ด** ไม่ตรวจ **ข้อมูล** | เพิ่ม Hard-Lock HL-11 "Data Symmetry Report" (รายงานอย่างเดียวใน v3.3.0, บังคับผ่านใน v3.4.0/v3.5.0) |
| G9 | แผนเดิมไม่มีนโยบาย **แก้เทสต์เดิมที่ล็อกบั๊กไว้** (เช่นเทสต์ที่ถือว่า KP เป็นประชาธิปไตย) | AI อาจลบเทสต์ทิ้ง หรือหยุดงานเพราะคิดว่าเป็น regression | นโยบาย T-1 ในส่วนที่ 3.4 |
| G10 | Wave 2 เดิมแตะ 8 โมดูลพร้อมกัน (ใหญ่เกิน, debug ยาก) | ถ้าพังหาต้นเหตุยาก | **แยก Wave 2 เป็น 2A และ 2B** |
| G11 | Soak 30 ปี ใช้ ~5 นาที/seed และ heap ~410 MB (ตามรายงาน) บน Termux มือถือ | อาจ OOM / ใช้เวลานานถ้ารันพร้อมกัน | รันทีละ seed แยก process, `--max-old-space-size=4096`, ไม่ใส่ใน `npm test` ปกติ (สคริปต์แยก `npm run soak:regime`) |
| G12 | Equipment: ยานรบบริษัทผลิตฟรี (EQ-03) และ CVN ในค่ายไม่ผูกกับ 6 CSG ที่ล็อกไว้ | สมดุลทหารเพี้ยนระยะยาว (กระทบสงคราม → เสถียรภาพ → ระบอบ) | ไม่แก้ใน v3.3.0 แต่ **ห้าม Wave ใดของ v3.3.0 ไปแตะระบบยุทโธปกรณ์** เพื่อให้เทียบ baseline ได้; บันทึกเป็นปัจจัยรบกวนที่รู้แล้ว |
| G13 | `Absolute_Monarchy` (SA) ระหว่าง Wave 1–3 ไม่มีการสืบราชสมบัติ | ถ้ากษัตริย์ตาย จะได้ technocrat นอกราชวงศ์ | Wave 1 ข้อ 1.7: เปลี่ยนเงื่อนไข branch สืบราชวงศ์จาก `=== 'Constitutional_Monarchy'` เป็น `profile.succession === 'DYNASTIC'` (แก้บรรทัดเดียว ปลอดภัย) |
| G14 | รูปแบบ `RELIGIOUS_EMIRATE` และ `ECCLESIASTICAL_ELECTIVE` ไม่มีรัฐใดเริ่ม | เป็นโค้ดที่ไม่เคยทำงานใน soak (dead path) | ทดสอบด้วย fixture สังเคราะห์ในเทสต์ (ห้ามเปลี่ยนรัฐจริง) + Emirate ต้องมีทางเข้า organic (`Military_Junta → Theocracy/EMIRATE` เมื่อ faith ของนายพล ≥ 50); Ecclesiastical ระบุชัดว่า "fixture-only จนถึง v3.5.0" |

---

## ส่วนที่ 2 — ลำดับ Wave ที่ปรับใหม่ (มติ)

```mermaid
flowchart LR
  W0["Wave 0: เครื่องมือวัด + Baseline v3.2.0 (ไม่เปลี่ยนพฤติกรรม)"] --> W1["Wave 1: SSOT regimeProfile + ข้อมูล Day-0 + แก้ regex + Stopgap หยุดลอตเตอรี่"]
  W1 --> W2A["Wave 2A: HEAD_OF_STATE/PM ไม่ซ้ำ-ไม่ว่าง"]
  W2A --> W2B["Wave 2B: ลูปรัฐประหาร/Junta/กษัตริย์/เผด็จการ"]
  W2B --> W3["Wave 3: transitionRegime + Affinity + Coup Mind + กฎหมาย + Entrenchment"]
  W3 --> W4["Wave 4: Absolute Monarchy, Theocracy 3 แบบ, Oligarchy, One_Party"]
  W4 --> W5["Wave 5: UI + Soak 30 ปี x 3 seeds + ปล่อย v3.3.0"]
  W5 --> V34["v3.4.0: ยุทโธปกรณ์ PR-501..507"]
  V34 --> V35["v3.5.0: ขยายโลก + ระบบศาสนาประชากร + Failed_State (ต้องอนุมัติแก้ Agents.docx)"]
```

**เหตุผลหลัก:**
1. **Wave 0 ก่อนทุกอย่าง** — ไม่มีตัวเลขก่อนแก้ = พิสูจน์ผลไม่ได้
2. **Stopgap หยุดลอตเตอรี่อยู่ใน Wave 1** — มิฉะนั้นผลทดสอบทุก Wave จะถูกกลบด้วยการพลิกระบอบสุ่ม
3. **2A ก่อน 2B** — ความถูกต้องของ "ใครเป็นประมุข" เป็นฐานของทุกระบบ (council, coup, succession, chronicle)
4. **Wave 3 (contest) ก่อน Wave 4 (Theocracy ลึก)** — ตาม MD Spec §4 ไม่ให้ระบอบใหม่รับบั๊ก transition เดิม
5. **ยุทโธปกรณ์ (v3.4.0) หลังระบอบ** — เพราะเปลี่ยนสมดุลสงครามทั้งโลก จะทำให้ baseline ของระบอบเทียบไม่ได้
6. **ขยายโลก + ศาสนาประชากร (v3.5.0) ทำพร้อมกัน** — เขียนข้อมูลศาสนาครั้งเดียวต่อรายชื่อรัฐชุดสุดท้าย และแก้ `Agents.docx` ครั้งเดียว

---

## ส่วนที่ 3 — สถาปัตยกรรม สมดุล ระบบเสริม และ Hard-Lock ใหม่

### 3.1 ข้อกำหนดสถาปัตยกรรม
- **A-1 Single Source of Truth:** `REGIME_IDS_VNEXT`, `REGIME_POWER_RULES_VNEXT`, `THEOCRACY_FORMS`, `regimeProfile`, `isClosedRegime`, `isDemocraticRegime` อยู่ใน `src/engine/04_finance_alliances_diplomacy_v210_v230.js` และ export จาก `10_pipeline_registry_exports.js`
- **A-2 Compat alias:** คง `REGIME_POWER_RULES_V230` ไว้เป็น **มุมมองที่สร้างจาก VNEXT** (ไม่ใช่ตารางแยก) เพื่อให้โค้ด/UI เก่าที่อ่านยังทำงาน; ห้ามมีค่าตัวเลขซ้ำสองแหล่ง
- **A-3 Single Writer:** หลัง Wave 3 การเขียน `st.regimeCategory =` อนุญาตเฉพาะใน `transitionRegime`, ฟังก์ชัน migration และ data literal เท่านั้น (บังคับด้วย lint)
- **A-4 Read-only profile:** profile เป็น frozen object, แคชใน runtime ที่ไม่ถูก serialize; `src/ui.js` อ่าน profile ได้ แต่ต้องคง `0` การเรียก `Engine.ensure*/enrich*`
- **A-5 Save schema:** ฟิลด์ใหม่ที่อนุญาตให้บันทึก: `regimeSubtype`, `territorialStructure`, `regimeMigratedV33`, `_lastRegimeAttemptTick`, `regimeTransitionV33`, `regimeSinceTick`, `crownRetainedV33`, `religionHookV33` (ว่าง/`null`). ทุกฟิลด์มี `ensure*` แบบ idempotent ที่เรียกจาก `migrateWorld`
- **A-6 ห้ามแตะ** `src/engine.js` และ `index.html` ด้วยมือ — แก้ `src/engine/*.js` + `src/ui.js` แล้ว `npm run build`

### 3.2 ปรับจูนสมดุล/ระบบเสริม (เพิ่มจากสเปกเดิม)
1. **สถานะเปลี่ยนผ่าน (`st.regimeTransitionV33 = { fromId, toId, sinceTick, untilTick, caretakerNpcId }`)** — ใช้แทน `Transitional_Government`: หลังเปลี่ยนระบอบสำเร็จ 180–720 วัน (ตามประเภท) ห้ามพยายามเปลี่ยนซ้ำ, การเลือกตั้งครั้งแรกถูกนัดภายใน window นี้ (กรณีไปประชาธิปไตย) — Wave 3
2. **Entrenchment** (G5) — Wave 3
3. **ความชอบธรรมของราชบัลลังก์แยกเป็นอีกถังหนึ่ง** สำหรับ `Constitutional_Monarchy`: loyalist power ×1.15 เมื่อ approval ของกษัตริย์ > 55 (ตาม MD Spec §7.3) — Wave 3
4. **Day-0 elite calibration** (G4) — Wave 3
5. **Sanction tagging**: `st._coupSanctionedBy` แยกจาก `st.sanctionedBy` — Wave 2B
6. **ห้ามลอตเตอรี่ตามความจน**: GDP ไม่ใช่ตัวคัดเลือกการเปลี่ยนระบอบในทุก path — Wave 1

### 3.3 Hard-Lock ใหม่ (ต้องเพิ่มลง `tools/check_invariants.js` / `tools/lint_hygiene.js` / เทสต์ ตามที่ระบุ ไม่ลดของเดิม 31 ข้อและ 14 lint)

| ID | กฎ | บังคับที่ | เริ่ม Wave |
|---|---|---|---|
| HL-01 | `Agents.docx` ไม่เปลี่ยน (MD5 `8d482a88099826747b0e8c2645611812`), ห้ามสร้าง `AGENTS.md`, จำนวนรัฐ 60 / เมือง 474 / ค่าย 121 / CSG 6 คงเดิมตลอด v3.3.0 | invariants | 0 |
| HL-02 | ทุกรัฐที่มีชีวิตมี `regimeCategory ∈ REGIME_IDS_VNEXT`; ไม่มี `Federal_Union`/`Communist` หลัง migrate | test + monitor | 1 |
| HL-03 | ห้ามจัดประเภทระบอบด้วย regex บน `regimeCategory`/`governmentType` ใน `src/engine/*` (นอกฟังก์ชัน migration ที่ระบุชื่อ) | lint | 1 |
| HL-04 | ห้ามมีกฎตรรกะที่ผูกรหัสรัฐ (`st.id === 'XX'`, `stateId === 'TH'` ฯลฯ) ในโค้ดระบอบใหม่; ข้อมูลรายรัฐอยู่ใน data table เท่านั้น | lint (allow-list ตาราง data) | 1 |
| HL-05 | ตำแหน่งเดี่ยว `HEAD_OF_STATE`, `PRIME_MINISTER`, `SUPREME_COMMANDER`: ผู้ถือที่มีชีวิตต่อรัฐ = 1 (PM อาจเป็น 0 ถ้าระบอบไม่มี PM); `HEAD_OF_STATE` ว่างได้ไม่เกิน 0 วัน (ต้องมี acting) | monitor รายเดือน + test | 2A |
| HL-06 | พรรค `RULING` ≤ 1 ต่อรัฐ และผลรวมที่นั่ง = `totalSeats` | monitor + test | 2B |
| HL-07 | ระยะห่างการพยายามเปลี่ยนระบอบ/รัฐประหารในรัฐเดียวกัน ≥ 360 ticks (ทุก path) และ Junta อยู่ ≥ 365 วันก่อนฟื้นฟู | test | 1 (cooldown) / 2B (365) |
| HL-08 | ทุกการเปลี่ยนระบอบหลัง Wave 3 ผ่าน `transitionRegime` และมีบันทึก `regimeShifts` + actor (`sponsorNpcId`) | lint (single writer) + test | 3 |
| HL-09 | ระบอบ `electoral ∈ {NONE, CONCLAVE}` ไม่มีการเลือกตั้งระดับชาติ; ระบอบ `headIsSovereign` การเลือกตั้งเปลี่ยนได้แค่ PM | test + monitor | 1 (gate) |
| HL-10 | Determinism: seed เดียวกัน 365 วันได้ผลเหมือนกันทุกไบต์; เซฟ v3.2.0 โหลดได้, `migrateWorld` idempotent (`regimeMigratedV33`) | test | 1 |
| HL-11 | Data Symmetry Report: ค่าย/ยุทโธปกรณ์/เมืองต่อ GDP และต่อประชากร รายรัฐ (รายงานอย่างเดียวใน v3.3.0) | tool `tools/data_symmetry_report.js` | 0 |
| HL-12 | งบประสิทธิภาพ: `ms/tick` (360 วัน) ≤ ค่า v3.2.0 × 1.15; raw JSON Day 0 < 50 MB; heap 30 ปี ≤ 450 MB | benchmark + soak | ทุก Wave |
| HL-13 | Chronicle เหตุการณ์ระบอบทุกชิ้นมี actor (attribution 100%) และไม่ใช้คำ "President/Prime Minister" กับตำแหน่ง Emir/Supreme Leader/Pontiff/Monarch | test | 3–4 |
| HL-14 | `0` `Math.random()`, `0` `_orig*` wrapper ใหม่, 3 inline `<script>` ใน `index.html`, build parity (`npm run build:check`) | lint/invariants (มีอยู่แล้ว) | ทุก Wave |

### 3.4 นโยบายเทสต์ (T-1..T-3)
- **T-1:** อนุญาตแก้เทสต์เดิม **เฉพาะ** assertion ที่ล็อกพฤติกรรมบั๊กตามที่เอกสารนี้/MD Spec ระบุ (เช่น KP เป็น Democracy, LA เป็น Junta, พรรคหัวรุนแรงได้ที่นั่ง 56% หลังเปลี่ยนระบอบ, `Federal_Union` ยังเป็นระบอบ). ทุกการแก้ต้องลงรายการในหัวข้อ `### Test fixture changes` ใน `CHANGELOG.md` พร้อมเหตุผล **ห้ามลบเทสต์ทั้งข้อ**
- **T-2:** ทุก Wave มีไฟล์ `tests/regression_v330_wave{N}_*.js` และลงทะเบียนใน `tests/run_all.js`
- **T-3:** ผ่านครบก่อนขึ้น Wave ถัดไป: `npm run build:check`, `npm run check`, `npm run lint`, `npm run check:invariants`, `npm test`, เทสต์ v310 + v320 wave1–4 ทั้งหมด (91 ข้อ), เทสต์ของ Wave ปัจจุบันและก่อนหน้า, และ soak ตามที่ระบุในแต่ละ Wave

### 3.5 เกณฑ์ยอมรับเชิงประวัติศาสตร์ (ใช้ใน Wave 5; ระหว่างทางใช้รายงานเทียบ baseline)
วัดจาก Soak 30 ปี × 3 seeds (`2026`, `7`, `42`) ใช้ค่ามัธยฐาน:

| ตัวชี้วัด | v3.2.0 (baseline) | เป้า v3.3.0 |
|---|---|---|
| exceptions / NaN | 0 / 0 | 0 / 0 |
| state-month ที่มี HOS ซ้อน / ว่าง | 45 รัฐ / 14 รัฐ | 0 / 0 |
| state-month ที่มีพรรค RULING > 1 | > 0 | 0 |
| จำนวนการเปลี่ยนระบอบทั้งโลกใน 30 ปี | 921–981 | **60–240** |
| รัฐที่เปลี่ยนระบอบ > 6 ครั้งใน 30 ปี | หลายรัฐ (AE 40) | 0 |
| ระยะ Junta ต่ำสุด / มัธยฐาน | 45 วัน / — | ≥ 365 วัน / ≥ 3 ปี |
| `Constitutional_Monarchy` ที่ยังอยู่ปีที่ 30 (จาก 12) | 0 | ≥ 7 |
| `One_Party` ที่ยังอยู่ปีที่ 30 (จาก 4: CN VN LA KP) | 0 | ≥ 2 |
| สัดส่วนรัฐ Junta ปีที่ 30 | สูงสุด 46.6% | ≤ 20% |
| Junta ที่จัดเลือกตั้งฉับพลัน | 159 | 0 |

> ถ้าตัวเลขหลุดเกณฑ์: **ห้ามแก้ด้วยการผูกรหัสรัฐหรือบังคับผลลัพธ์** ให้หาสาเหตุเชิงกลไก แล้วรายงานเจ้าของโครงการเพื่ออนุมัติปรับเกณฑ์ (เกณฑ์นี้เป็น guard band ไม่ใช่สคริปต์ประวัติศาสตร์)

---

## ส่วนที่ 4 — คำสั่งงานแบบผูกพัน (Binding Directive)

### 4.0 กติกาการทำงานทั่วไป
1. อ่านตามลำดับ: `Agents.docx` → เอกสารนี้ → `WORLD2026_REGIME_SYSTEM_SPEC.md` → `WORLD2026_v3_2_0_30Y_REGIME_AUDIT_REPORT.md` (ใช้เลขบรรทัดอ้างอิง — **ยืนยันเลขบรรทัดใหม่ก่อนแก้ทุกครั้ง** เพราะอาจเลื่อน)
2. สาขาทำงาน: `feat/v3.3.0-regime-overhaul` (แตกจาก `main`). 1 Wave = commit อย่างน้อย 1 ชุดที่ผ่าน T-3. `VERSION` คง `3.2.0` จนจบ Wave 5
3. แก้เฉพาะโมดูลที่ Wave นั้นอนุญาต ถ้าจำเป็นต้องแตะโมดูลอื่น ให้ระบุเหตุผลใน commit message
4. ถ้าเจอบั๊กนอกขอบเขต ให้ **บันทึกลง `ideas/BACKLOG_v3_3_0_FINDINGS.md`** ห้ามแก้แทรก (ยกเว้นทำให้เทสต์ของ Wave พัง)
5. ถ้าสภาพแวดล้อมรัน `node`/`npm` ไม่ได้: ส่งแพตช์แบบเฉพาะจุดเป็นรายไฟล์ + คำสั่งตรวจที่ผู้ใช้ต้องรัน + ผลที่คาดหวัง แล้วรอผลจริงก่อนไปต่อ **ห้ามรายงานว่า "ผ่าน" โดยไม่มีผลรันจริง**

### 4.1 Wave 0 — เครื่องมือวัดและ Baseline (ห้ามเปลี่ยนพฤติกรรมการจำลอง)
**ไฟล์ที่อนุญาต:** `tools/`, `tests/`, `package.json` (เฉพาะ scripts), `src/engine/10_pipeline_registry_exports.js` (เฉพาะ export ฟังก์ชันอ่านอย่างเดียว), โมดูลที่จำเป็นสำหรับฟังก์ชันอ่านอย่างเดียว
1. `auditRegimeInvariantsV330(world)` — อ่านอย่างเดียว (ผ่าน Deep-Freeze Proxy), คืนค่า: `{ dupHos:[], vacantHos:[], dupPm:[], multiRuling:[], seatMismatch:[], unknownRegime:[], electionInClosed:[] }`
2. `tools/regime_soak.js --seed=N --years=Y --out=path.json` — รัน `stepDay` จริงทุก tick, เก็บรายเดือน: จำนวนรัฐต่อระบอบ, transitions (from→to, cause, tick), ผลจาก (1), ระยะเวลา Junta, เลือกตั้งในระบอบปิด, exceptions/NaN, ms/tick, heap. เพิ่ม `npm run soak:regime`
3. `tools/data_symmetry_report.js` (HL-11) — รายงานค่าย/ยุทโธปกรณ์/เมืองต่อ GDP/ประชากร
4. Baseline ของ v3.2.0: `tests/baselines/regime_v320_s2026_30y.json` (30 ปี) และ `regime_v320_s7_10y.json`, `regime_v320_s42_10y.json`
5. **Gate:** แฮช state หลัง 365 วัน (seed 2026) **เหมือน v3.2.0 ทุกไบต์**; `npm test` 501/501; T-3 ครบ

### 4.2 Wave 1 — SSOT, ข้อมูล Day-0, Human Core regex, Stopgap
**โมดูล:** `03_`, `04_`, `05_`(เฉพาะ classification), `06_`, `07_`(เฉพาะ classification + election gate), `08_`(เฉพาะ classification), `09_`, `10_`
1. **1.1** เพิ่ม A-1/A-2 ครบ 8 ระบอบ + `THEOCRACY_FORMS` 3 แบบ ด้วยค่าจาก MD Spec §6.1 และ §7 (ทุกฟิลด์ใน contract §6 ต้องมีค่า)
2. **1.2** `09_human_core_v310.js`: ลบ regex 3 จุด → ใช้ `profile.centralized`, `profile.councilHeadWeight`, `profile.councilChair`; `Constitutional_Monarchy` ใช้ PM เป็นประธานสภา (war/diplomacy/finance/politics), HOS เฉพาะ `succession`/`crown`; แก้ `formalPosition` ตาม profile; แก้การอ่าน `st.politicalPressures.economicPressure` / `oppositionStrength`
3. **1.3** กวาดทุกจุดจำแนกระบอบ (G3) ใน 10 โมดูลให้ผ่าน `regimeProfile`/`isClosedRegime`/`isDemocraticRegime`; ลบสตริงผี `Communist`; `judMap` อ่าน `profile.judiciaryIndependence` (ไม่มี default 0.80, fallback 0.40 + warn ครั้งเดียว)
4. **1.4** ข้อมูล Day-0 (C5): ประทับ `regimeCategory`, `regimeSubtype`, `territorialStructure` ลงทุก state literal (`NEW_STATES_V170`, `NEW_STATES_V210`, profile เดิม) + ตาราง `STARTING_REGIME_DATA_V33`:
   - `KP → One_Party/PARTY_MILITARY`, `LA → One_Party/LENINIST`, `CN`, `VN → One_Party/LENINIST`
   - `KZ`, `DZ → Authoritarian/PERSONALIST`, `RU`, `EG → Authoritarian/PERSONALIST`, `ET → Authoritarian/ELECTORAL_AUTHORITARIAN + FEDERAL` (แก้ `governmentType` ให้ไม่บอกว่าเป็นสาธารณรัฐรัฐสภา)
   - `SA → Absolute_Monarchy/HEREDITARY`, `AE → Absolute_Monarchy/ELECTIVE_COUNCIL + FEDERAL`, `IR → Theocracy/CLERICAL_REPUBLIC`
   - `MM → Military_Junta` (คงเดิม)
   - `territorialStructure = FEDERAL`: US, IN, DE, BR, NG, MX, AR, PK, AE, ET, AT, KE, IQ, CA, MY; `EU`(ถ้ามีในเซฟเก่า) = `CONFEDERAL`; ที่เหลือ `UNITARY`
   - **ห้ามเปลี่ยนรัฐอื่นนอกรายการนี้** ให้ยืนยันว่าค่าที่ประทับตรงกับที่ regex เดิมให้ผลถูกต้องอยู่แล้ว
5. **1.5** Migration idempotent (`regimeMigratedV33`) ใน `ensureStateDeepProfileV170` และ `migrateWorld`: `Federal_Union → Democracy + FEDERAL/CONFEDERAL` (ไม่มี chronicle), `Communist → One_Party/LENINIST`, รัฐที่อยู่ในตาราง V33 และค่าปัจจุบันยังเป็นค่าที่ regex เดิมอนุมานผิด → แก้ตามตาราง; `governmentType` เขียนจาก profile (เป็น output)
6. **1.6** `computeDefaultPartySystemForStateV260` เป็น projection ของ profile + parse `/Semi-Presidential/` → `/Presidential/` → `/Parliamentary/` ก่อน fallback hash
7. **1.7** พฤติกรรมชั่วคราวสำหรับระบอบใหม่ (C6, G13, HL-09):
   - `runNationalElectionV260`: ข้ามเมื่อ `profile.electoral ∈ {NONE, CONCLAVE}` (เลื่อน `nextElectionYear` +4 แบบเดียวกับ junta, chronicle แจ้งครั้งแรกครั้งเดียว); ถ้า `profile.headIsSovereign` การเลือกตั้งเปลี่ยนได้เฉพาะ PM
   - เงื่อนไขสืบราชวงศ์ใน `selectBestCandidateForRole` (และจุด ensure succession ใน `05_`) เปลี่ยนเป็น `profile.succession === 'DYNASTIC'`
   - Theocracy (IR) ระหว่าง Wave 1–3: HOS สืบทอดด้วยกลไกเดิมแต่จำกัดผู้สมัครในรัฐเดียวกันที่ไม่ใช่สาย military — ระบุเป็นข้อจำกัดชั่วคราวใน CHANGELOG
   - จองฟิลด์ `st.religionHookV33 = null` (C9)
8. **1.8** Stopgap (G2): ใน `runLegislationAndPolicyCycleV230` ตัด `|| gdpB < 800` ออกจากตัวกรอง ให้ใช้เกณฑ์วิกฤต (`stability < 45 || approval < 35 || dissidentNetwork >= 65 || militaryPlotLevel >= 50`) แบบ round-robin ≤ 1 รัฐ/รอบ; ใน `triggerRegimeChangeStruggleV230` ปฏิเสธ `newRegime === oldRegime` และใช้ `_lastRegimeAttemptTick` ร่วมกับ `_lastCoupTick` (≥ 360 ticks) **ทุก path** (ไม่ขึ้นกับ `_inTick160`)
9. **1.9** Lint ใหม่: HL-03, HL-04 (allow-list เฉพาะ data table)
10. **Gate Wave 1:** `tests/regression_v330_wave1_regime_core.js` ครอบคลุม MD Spec test #1, #2, #3, #4 (`no_gdp_oscillation`), #11, #12, #20 + migration idempotence + โหลดเซฟ v3.2.0 + election gate (SA/IR ไม่มีการเลือกตั้งที่เปลี่ยน HOS) + SA สืบราชวงศ์เมื่อกษัตริย์ตาย + determinism 365 วัน; T-3 ครบ; soak 10 ปี seed 2026 รายงานเทียบ baseline (ต้อง 0 exceptions/NaN และจำนวนการเปลี่ยนระบอบลดลงชัดเจน)

### 4.3 Wave 2A — ความถูกต้องของตำแหน่งเดี่ยว (HOS/PM)
**โมดูล:** `01_`, `02_`, `05_`, `06_`, `07_`, `10_`
- `assignUniqueStatePosition(world, st, posId, npc)` ใช้ใน `promoteNPC` และทุกจุดแต่งตั้งตำแหน่งเดี่ยว; แก้ราก 6 จุดตามรายงาน 30Y §P0-B (`formGovernmentV260` PRESIDENTIAL/SEMI_PRESIDENTIAL, `resolveLeadershipContestV260`, `createPoliticalExile` → `positionId = 'EXILED_LEADER'`, `applyScandalVerdictAndFalloutV240` จับ `wasHead` ก่อน unassign + ห้ามแต่งตั้งคนที่ถูกปลดจากคดีกลับทันที, `handleNPCDeath` แต่งตั้ง acting ทันทีสำหรับ HOS ที่ไม่ใช่กษัตริย์, `validateAndHealWorld`)
- **Gate:** `tests/regression_v330_wave2a_unique_offices.js` + HL-05 = 0 ตลอด soak 10 ปี (seed 2026, 7)

### 4.4 Wave 2B — ลูปรัฐประหาร, Junta, กษัตริย์, เผด็จการ
**โมดูล:** `01_`, `02_`, `03_`, `04_`, `06_`, `07_`, `10_`
- Junta ≥ 365 วันก่อนฟื้นฟู + ฟื้นฟูต้องมีผู้นำพลัดถิ่นที่ยังมีชีวิต (C3); ปิด exile เก่าเมื่อระบอบเปลี่ยน; ล้าง `preCoupRegimeCategory` หลังใช้
- ออกจาก Junta: ยุบ/ลดพรรค `MILITARY_BACKED` และสร้างที่นั่งใหม่ (HL-06); ล้างเฉพาะ `_coupSanctionedBy`
- รูปแบบ "Junta ใต้ราชบัลลังก์" (C4) สำหรับรัฐประหารใน `Constitutional_Monarchy`
- กัน `holdParliamentSession` และ `runNoConfidenceV260` ในระบอบที่ไม่มีการเลือกตั้งแข่งขัน; แก้สูตร `militaryLoyalty` สำหรับ Junta และไม่ให้ `military_intervention` โจมตี Junta เอง
- กษัตริย์: guard ความเป็นกลางเช็ก `st.positions.HEAD_OF_STATE === npc.id` (ไม่ใช่ `track`), ยกเว้นเกษียณอายุ 64 สำหรับกษัตริย์ที่ครองราชย์, เติมสมาชิกราชวงศ์ Day 0 ≥ 2–3 คน (โลกใหม่เท่านั้น)
- เผด็จการ: decay รายเดือน `suppressionIntensity` (−1.5 ถึง −2.5), ส่ง `{ fromAI: true }` ที่ `03_` intimidate, เปิด `negotiate`/`co_opt_opposition` อัตโนมัติ, ผูก `sanctionsRisk ≥ 75` เข้ากับมาตรการคว่ำบาตรจริง
- แก้คีย์กำพร้า `autonomyDemandPct` (`04_` → `regionalPolitics.regionalParliament.autonomyDemandPct`), tax boycott เฉพาะ `territorialStructure !== 'UNITARY'`, sync ปีเลือกตั้งจากประชามติไปที่ `partySystemV260.nextElectionYear`
- **Gate:** `tests/regression_v330_wave2b_coup_junta_monarchy.js` + HL-06/HL-07 + soak 10 ปี × 2 seeds รายงานเทียบ baseline

### 4.5 Wave 3 — `transitionRegime`, Affinity, Coup Mind, กฎหมาย, Entrenchment
**โมดูล:** `02_`, `03_`, `04_`, `05_`, `07_`, `09_`, `10_`, `src/ui.js` (เฉพาะ Edit Hub เรียก `transitionRegime`)
- `transitionRegime(world, stateId, targetId, { cause, sponsorNpcId, sponsorStateId, form, rng })` = จุดเดียวที่เขียนระบอบ (HL-08); `triggerRegimeChangeStruggleV230`, coup, restore, กฎหมาย, Edit Hub เรียกผ่านฟังก์ชันนี้ทั้งหมด
- Contest ตาม MD Spec §9 + legal exits §9.1 + ruling bloc §8.4 (ลบพฤติกรรม "พรรคหัวรุนแรงได้ 56%")
- `regimeAffinity`, `regimeDistance` (แทน 78/42), ตัวเลือก `regime.attempt.*`/`regime.hold` ผ่าน `evaluateOptionsV310`
- Coup scoring ด้วย `coupReadiness` (MD Spec §7.7) + palace coup ใน Junta
- `decreeEase` ตาม §6.2 ทุกระบอบ; แก้ `LAW_CONSTITUTIONAL_DEMILITARIZATION`, `LAW_SUPREME_EXECUTIVE_CONSOLIDATION` (เลิก alias กฎหมายไซเบอร์, คง `APPOINTED` ของ Junta); เพิ่ม `LAW_REPUBLICAN_SETTLEMENT`
- ระบบเสริม §3.2 ข้อ 1–4 (สถานะเปลี่ยนผ่าน, entrenchment, ถังความชอบธรรมราชบัลลังก์, Day-0 elite calibration)
- **Gate:** `tests/regression_v330_wave3_transitions_mind.js` ครอบคลุม MD Spec test #5–#10, #18, #19 + Edit Hub ผ่าน `transitionRegime` + Undo; soak 30 ปี seed 2026 รายงานเทียบ baseline

### 4.6 Wave 4 — ระบอบลึก
**โมดูล:** `03_`, `04_`, `05_`, `06_`, `07_`, `08_`, `09_`
- `Absolute_Monarchy` (HEREDITARY + ELECTIVE_COUNCIL), `Theocracy` 3 รูปแบบ (MD Spec §7.1), `CLERICAL_ESTABLISHMENT`, `GUARDIAN_CHAIR`, `officeClass: 'CLERIC'` (IR ต้องมีนักบวช ≥ 3 คนตั้งแต่ Day 0), guardian veto, `LAW_SECULAR_CONSTITUTION` (C7), Oligarchy จริง (§7.4), One_Party subtype (§7.5), faction ecosystem ใหม่ทุกระบอบ, `08_` nationalization ใช้ `isClosedRegime` (ยกเว้น ECCLESIASTICAL)
- ทาง organic `Military_Junta → Theocracy/RELIGIOUS_EMIRATE` (G14); `ECCLESIASTICAL_ELECTIVE` = fixture-only
- **Gate:** `tests/regression_v330_wave4_regimes_theocracy.js` ครอบคลุม MD Spec test #13–#17 + Oligarchy/One_Party invariants

### 4.7 Wave 5 — UI, Soak เต็ม, ปล่อยเวอร์ชัน
- `src/ui.js`: ชิปภาพรวมระบอบสร้างจาก `Object.keys(REGIME_POWER_RULES_VNEXT)` (ไม่รวมกษัตริย์เข้าประชาธิปไตย), หัวรัฐแสดง `labelTh` + รูปแบบย่อย, dropdown ใน Edit Hub ปิดเป้าหมายที่ผิดกฎ §9.1; MD Spec test #21
- Soak 30 ปี × 3 seeds ต้องผ่านเกณฑ์ §3.5; `npm test`, `test:qa`, `test:soak20` ผ่าน
- อัปเดต `VERSION = '3.3.0'`, `package.json`, `CHANGELOG.md` (รวม Test fixture changes), `CHECKPOINT.md`, `QA_REPORT.md`, `ROADMAP.md`, `tests/benchmark_results.json`; merge `--no-ff` เข้า `main`, push, `npm run pack`, เก็บ ZIP ใน `archive/release-zips`, ไม่เหลือ `.zip` บน `main`

---

## ส่วนที่ 5 — งานหลัง v3.3.0 (อนุมัติแนวทาง ไม่ต้องทำตอนนี้)
- **v3.4.0 — ยุทโธปกรณ์:** `PR-501..PR-507` ตาม Equipment Docx โดยใช้มติ C11 (คง 121 ค่าย), แก้ชื่อเรือไทยบนโมเดลกลาง (EQ-11), ผูก CVN ในค่ายกับ 6 CSG, Data Symmetry (HL-11) ต้องผ่านเกณฑ์ band
- **v3.5.0 — ขยายโลก + ศาสนา:** ต้องได้รับอนุมัติแก้ `Agents.docx` จากเจ้าของก่อน; ล้างข้อมูลซ้ำ (ภาคผนวก B), เมืองคลื่น A, แยกรัฐชุด S1 (รวม AF แยกจาก IQ และแก้ `CITY_IQ_KBL`), `faithShares`/`religiosity`/`religiousMovements[]` ทั้งโลก, `Failed_State`, พิจารณาวาติกัน (`ECCLESIASTICAL_ELECTIVE`) และ `MM` ใหม่

## ส่วนที่ 6 — จุดที่เจ้าของโครงการสามารถคัดค้านได้ (ถ้าไม่คัดค้าน ถือว่าอนุมัติ)
1. C4 รูปแบบ "รัฐบาลทหารใต้ราชบัลลังก์"
2. เกณฑ์ตัวเลข §3.5 (โดยเฉพาะช่วง 60–240 การเปลี่ยนระบอบใน 30 ปี)
3. C10 คง `MM` เป็น `Military_Junta`
4. C11 แนวทางคง 121 ค่ายใน v3.4.0

---

## ภาคผนวก — ข้อความสั่งงานสำหรับวางใน Gemini

```text
โปรเจกต์ WORLD 2026 (worldsim) ฐาน v3.2.0 บนสาขา main
ก่อนแก้โค้ด ให้อ่านตามลำดับ:
1) Agents.docx (รัฐธรรมนูญ ห้ามแก้ ห้ามสร้าง AGENTS.md)
2) ideas/WORLD2026_v3_3_0_ARCHITECTURE_REVIEW_AND_WAVE_DIRECTIVE.md (มติผูกพัน ใช้แทนส่วนที่ขัดกันในเอกสารอื่น)
3) ideas/WORLD2026_REGIME_SYSTEM_SPEC.md (สเปกเทคนิค)
4) ideas/WORLD2026_v3_2_0_30Y_REGIME_AUDIT_REPORT.md (หลักฐานและเลขบรรทัด — ยืนยันเลขบรรทัดใหม่ก่อนแก้)

งานรอบนี้: ทำ Wave 0 ให้เสร็จและผ่าน Gate ก่อน จากนั้นทำ Wave 1 ตามส่วนที่ 4.2 บนสาขา feat/v3.3.0-regime-overhaul
- แก้เฉพาะ src/engine/*.js, src/ui.js (เมื่อระบุ), tools/, tests/ แล้วรัน npm run build (ห้ามแก้ src/engine.js หรือ index.html ด้วยมือ)
- ทุก Wave ต้องผ่าน: npm run build:check, npm run check, npm run lint, npm run check:invariants, npm test, เทสต์ v310 + v320 wave1-4 และเทสต์ของ Wave นั้น
- ห้ามแตะระบบยุทโธปกรณ์ ห้ามเปลี่ยนจำนวนรัฐ/เมือง/ค่าย/CSG
- แก้เทสต์เดิมได้เฉพาะ assertion ที่ล็อกบั๊กตามนโยบาย T-1 และต้องลงรายการใน CHANGELOG
- เจอบั๊กนอกขอบเขต ให้จดลง ideas/BACKLOG_v3_3_0_FINDINGS.md
- ถ้ารัน node/npm ไม่ได้ ให้บอกชัดเจน แล้วส่งแพตช์รายไฟล์ + คำสั่งตรวจ + ผลที่คาดหวัง และรอผลรันจริงก่อนไปต่อ ห้ามรายงานว่าผ่านโดยไม่มีผลรันจริง
เมื่อจบแต่ละ Wave ให้สรุปเป็นภาษาไทยแบบเข้าใจง่าย: ทำอะไรไป ผลทดสอบจริง ตัวเลขเทียบ baseline และสิ่งที่ต้องตัดสินใจ
```
