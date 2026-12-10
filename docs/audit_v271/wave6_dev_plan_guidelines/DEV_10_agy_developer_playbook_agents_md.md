# DEV-10 — AGY & GitHub Developer Playbook (`AGENTS.md` Constitutional Runbook & 2026 Data Calibration Guide)

**รหัสเอกสาร:** DEV-10 (Engineering Process & Geopolitical Data Lead — Read-Only Developer Playbook)  
**ระบบเป้าหมาย:** World 2026 (`world2026_dev/` — ฐานอ้างอิงปัจจุบัน `v2.7.1`: `src/engine.js` 41,564 บรรทัด, `src/geo_data.js` 243 โพลีกอน / 474 เมือง / 121 ฐานทัพ, `src/ui.js` 12,446 บรรทัด, `tools/build_index.js`)  
**เอกสารอ้างอิงหลัก:** สังเคราะห์จาก `OV_01` (คะแนนสุขภาพเอนจิน `36/100`), `OV_09` (คะแนน 3 เสาหลัก `32.3/100`), `OV_10` (คะแนนความสมจริงปี 2026 `46.7/100`), `W1_02`, `R2W1_02`, และ `W3_10` ใน `world2026_audit_pack/`  
**วันที่จัดทำ:** 11 ธันวาคม 2026  
**สถานะการแก้ไขโค้ด:** เอกสารคู่มือแบบอ่านอย่างเดียว (ไม่มีการแก้ไขไฟล์ใดใน `world2026_dev/`)

## บทนำ: ทำไม World 2026 ต้องมีรัฐธรรมนูญนักพัฒนา (`AGENTS.md`) และคู่มือปรับเทียบปี 2026

ผลการตรวจสอบเชิงลึกครบ 90 รายงาน (`992` ข้อค้นพบ: `178 P0`, `440 P1`, `300 P2`, `74 P3`) ยืนยันตรงกันว่าข้อบกพร่องเชิงโครงสร้างของ World 2026 v2.7.1 ไม่ได้เกิดจากความบกพร่องทางแนวคิดเกม แต่เกิดจาก 3 ปัจจัยหลักทางวิศวกรรม: (1) การต่อเติมโค้ดแบบ Append-Only Monkey-Patch ซ้อนกัน 16 ชั้น (`113` `_orig*` บน `51` ฟังก์ชัน) โดยไม่มีกฎห้ามและไม่มี Schema Contract เดียว, (2) การขาดชุดทดสอบที่จับบั๊กได้จริง (`tests/test_and_benchmark.js` 466/466 เป็น False Green ที่ข้าม `stepDay` 67%–84% และมี UI Runtime Coverage `0%`), และ (3) การปล่อยให้ข้อมูลตั้งต้นปี 2026 ปะปนกับมรดกการผ่าตัดรัฐยุค `EU`/`ME`/`SG-MY`, อคติรัฐตัวเอก `'TH'`, และสคริปต์ยัดเหตุการณ์ Day 0

เอกสาร DEV-10 ฉบับนี้จัดทำขึ้นเป็น **คู่มือปฏิบัติการมาตรฐาน (Operational Runbook)** สำหรับทั้ง **AGY Sessions (AI Coding Agents)** และ **GitHub Pull Requests** ประกอบด้วย 3 ส่วนที่นำไปใช้งานได้ทันที:
1. **รัฐธรรมนูญ `AGENTS.md` ฉบับพร้อมคัดลอกใช้งานจริง** (5 Hard Locks, Pre-Patch Checklist และ Post-Patch Checklist ครบวงจร)
2. **คู่มือปรับเทียบฐานข้อมูลภูมิรัฐศาสตร์โลกปี 2026** (กฎทองคำ Day 1 Authentic / Day 2+ Emergent พร้อมรายการซ่อมข้อมูลระดับบรรทัด)
3. **เทมเพลต Patch Report มาตรฐานและ Definition of Done (DoD)** สำหรับการปิดงานทุกแพตช์และทุก PR

## ส่วนที่ 1: รัฐธรรมนูญนักพัฒนา `AGENTS.md` สำหรับ World 2026 (Ready-to-Adopt Constitutional Rules)

โครงสร้างต่อไปนี้สามารถนำไปวางเป็นไฟล์ `world2026_dev/AGENTS.md` ได้โดยตรง เพื่อให้ AI Agent ทุกเซสชันและนักพัฒนาบน GitHub ปฏิบัติตามมาตรฐานเดียวกัน 100% (ห้ามแก้ไขหรือลดทอนกฎใน `AGENTS.md` เว้นแต่เจ้าของโครงการสั่งเป็นลายลักษณ์อักษร)

### 1.1 กฎเหล็ก 5 ประการ (The 5 Non-Negotiable Hard Locks)

#### Hard Lock #1: Strict Neutrality 100% (ไร้รัฐตัวเอก ไร้อคติ `'TH'` ไร้อคติลำดับอาเรย์)
1. **ห้ามมีรัฐตัวเอกหรือโหมดผู้เล่นสั่งการ:** `world.playerStateId` ต้องเป็น `null` เสมอ (หรือลบทิ้งจากตรรกะจำลองทั้งหมด) และรวม `world.aiSandbox` / `world.autonomousSandbox` เป็นความจริงเดียวที่เปิดทำงานอัตโนมัติตลอดเวลา ห้ามมีเงื่อนไข `if (!world.aiSandbox && st.id === world.playerStateId)` หลงเหลือแม้แต่จุดเดียว
2. **ห้าม Hardcode `'TH'` ในตรรกะเกมหรือค่าเริ่มต้น UI:** UI ภาษาไทย 100% คือภาษาของอินเทอร์เฟซ (**ไม่ใช่**อคติ) แต่ห้ามใส่ `'TH'` เป็น fallback ของตัวละคร/พงศาวดาร (`resolveActorForChronicleV270`), ความสัมพันธ์ตั้งต้น (`score = 75`), ผู้นำพันธมิตร, ชื่อกองเรือ (`Chakri-Vanguard`), บัฟเมือง/โรงงานชิป (`CITY_TH_NKI`, `CITY_TH_PTE`, `CITY_TH_AYA`), `watchlist`/`trackedEntities` วันแรก, หรือกล้องแผนที่เปิดเกม (`'ASIA'` / `ASEAN_TH`) ค่าเริ่มต้น UI ต้องเปิดที่ `world:WORLD` และมุมมองแผนที่ `'ALL'`
3. **ห้าม Hardcode กลุ่มผูกขาดมหาอำนาจใน Runtime:** ห้ามตรวจรหัสประเทศตายตัวในลูปจำลอง เช่น `['US','CN','DE','FR','RU','KR']` (ส่งออกอาวุธ), `st.id !== 'US' && st.id !== 'CN'`, `st.id === 'CN' || st.id === 'VN'` (บังคับคอมมิวนิสต์), หรือแพะรับบาป `'US'`/`'RU'` ทุกสิทธิ์ต้องคำนวณแบบไดนามิกจากค่าสถานะจริงของรัฐ (เช่น `defenseIndustry`, `techLevel`, `gdpB`, `warheads`, `regimeCategory`, `relations`)
4. **ห้ามเกิด Array-Order Starvation (Q1 vs Q4):** ทุกลูปที่มี Global Cap หรือ Break เร็ว (เช่น ตระกูล/สมรส, ทายาท, สตาร์ทอัพ, เส้นทางชีวิต, ประชามติ, สงคราม, บริจาคภัยพิบัติ, รวมชาติ, ตัดยอด NPC) **ต้องทำการ Fisher-Yates Shuffle ด้วย Seeded RNG หรือจัดสรรแบบ Round-Robin ข้ามทั้ง 60 รัฐ** และห้ามใช้ fallback `if (count === 0)` ที่ปั๊มค่าให้ `parties[0]` หรือ `states[0]`

#### Hard Lock #2: 100% Organic & Natural Emergence (ขับเคลื่อนด้วยเงื่อนไขจริง ไร้เวทมนตร์ ไร้สคริปต์บังคับ)
1. **กฎอนุรักษ์ทรัพยากร (Zero Magic Spawns):** ห้ามเสกเงินคลังโดยไม่เพิ่มหนี้สาธารณะหรือหักจากแหล่งรายได้จริง (เช่น ปิด `treasuryB += 60` ในโครงการนิวเคลียร์, ปิดเครื่องพิมพ์ FX ใน `dump_bonds`, ปิด Falsy-Zero `treasuryB || 50/100`), ห้ามเสกกำลังพล/อาวุธ/เสบียงจากอากาศ (ความสูญเสียจากการรบต้องหักจากค่าย/กองทัพจริง, การเติมกำลังและกองกำลังพันธมิตรต้องเบิกจากกำลังสำรอง/คลัง/โรงงานจริง), และห้ามวาร์ปทุนบริษัทด้วย Floor Teleport (`$0.39B → $5B`)
2. **ห้ามใช้ Rubber-Banding และ Artificial Clamps ที่ทำลายโดมิโน:** ห้ามดึง `resources12` กลับตารางปี 2026 ทุก 20 วัน, ห้ามดึงความสัมพันธ์กลับ `58/85` โดยไม่สนประวัติความขัดแย้ง, ห้ามแจก `stability +0.6` ฟรีให้รัฐวิกฤตยามสงบ, ห้าม Hard-Reset `militaryReadiness` ทับผลจากสงคราม/ไซเบอร์, ห้ามดึงรัฐที่ลาออกกลับเข้าพันธมิตร, และ Anti-Snowball ต้องนับเฉพาะดินแดนที่ยึดมาเพิ่ม (`cities.length - initialCityCount`) ไม่ใช่นับเมืองตั้งต้น
3. **ห้ามยัด Forced Timers, Scripted Day-0 Crises หรือ Pure-RNG Lotteries:** ห้ามยัดวิกฤต/กฎหมาย/สายลับ/พันธมิตรต้านทานล่วงหน้าตั้งแต่วันที่ 0 (`tick = 0`), ห้ามสุ่มเปลี่ยนระบอบประเทศเล็ก (`gdpB < 800`) เมื่อเสถียรภาพสูง, ห้ามใช้ `{ forced: true }` / `{ force: true }` ข้ามเงื่อนไขเศรษฐกิจ-การเมือง, และห้ามแจกบัฟ GDP แบบสุ่มลอตเตอรี่โดยไม่ผูกกับ R&D หรือการลงทุนจริง
4. **ห้ามมี Sign Inversion และ Mathematical Deadlock:** รัฐประหารต้องลดเสถียรภาพ/ความชอบธรรมและเพิ่มแรงต้าน (ไม่ใช่บวก `+20–25%`), ความเป็นอิสระศาลต้องเพิ่มโอกาสยกฟ้องจริง (ไม่ใช่อัตรายกฟ้อง `0.0%`), และห้ามตั้งเงื่อนไข modulo ซ้อนขัดกัน (เช่น ฟังก์ชันถูกเรียกที่ `t % 3 === 1` แต่ข้างในเช็ค `tick % 3 === 0`)

#### Hard Lock #3: Pure Observer Read-Only & Safe God-Sandbox Edit-Only
1. **Zero Read-Path State Mutation (0 Bytes Diff):** การเปิดดูหน้าต่าง, Entity Page, โปรไฟล์ NPC, บริษัท, กองทัพ, แผนที่, Tooltip, Modal รายงาน หรือฟังก์ชัน Read API (`getStateSummaryMetrics`, `resolveEntity`, `searchAllEntities`, `renderNpcProfileTabsV270`, `renderOverlay`) **ห้ามแก้ไข `world` หรือ `world.chronicle` และห้ามเรียก `Engine.ensure*` ในเส้นทางเรนเดอร์ UI** (`ensure*` ทั้งหมดต้องรันจบครั้งเดียวใน `createInitialWorld()` และ `migrateWorld()`)
2. **แยกขอบเขต Pure Observer ออกจาก Edit Hub เด็ดขาด:** ห้ามมีปุ่มสั่งการแมนนวล (เช่น ยุติสงครามทันที, สั่งปลด/จับกุม, เสกทุน/เกณฑ์คน, MegaStockpile) หรือปุ่ม `+เพิ่มเมือง` / Inline Edit / เสกรายงานลงพงศาวดารอยู่นอกศูนย์แก้ไข (Edit Hub)
3. **Safe God-Sandbox Mutation (`SandboxMutator`):** ทุกการแก้ไขใน Edit Hub ต้องผ่านตัวกรอง `sanitizeNumber(raw, { min, max, integer, fallback })` (กัน `NaN`, `Infinity`, Falsy-Zero, String Concatenation), ป้องกัน Stored XSS ด้วย `escHtml()` ทุกจุดก่อนเข้า `innerHTML`, รักษา Referential Integrity (ห้ามทิ้ง Orphan Pointers หรือ Dual-Office Split-Brain), ห้ามให้ `st.playerEdited` แช่แข็งตัวแปรการเมืองถาวร, มี Confirmation สำหรับการแก้ที่มีผลกระทบสูง, มี Undo Stack (3–5 ขั้น), และต้องให้ AI ของโลกตอบสนองต่อการแก้แบบโดมิโนได้จริง

#### Hard Lock #4: No New Monkey-Patch Wrappers & Single Architectural Pipeline
1. **ห้ามเพิ่ม `_orig*` Monkey-Patch Wrapper ชั้นใหม่ (Feature Freeze on Layer 17+):** ห้ามห่อ `stepDay`, `createInitialWorld`, `migrateWorld`, `resolveEntity`, `setDiplomaticStatus`, `holdParliamentSession`, หรือฟังก์ชันใดๆ ด้วยรูปแบบ `const _origX = X; X = function(...)` อีกต่อไป การเพิ่มหรือแก้ระบบใหม่ต้องจดทะเบียนเข้าสู่ **Single Explicit 8-Phase Tick Pipeline** และ `ENTITY_REGISTRY` เดียวเท่านั้น
2. **ห้ามมี Feature ใหม่ก่อนผ่าน Tier 0–1 Gate:** ตามคำวินิจฉัย `OV_01` ห้ามสร้างระบบฟีเจอร์ขนาดใหญ่ใหม่ (v2.8.0+) จนกว่าปัญหา Crash, Read-Path Mutation, Schema Drift 40+ จุด, Save/Load Determinism และ Save Size (`< 3 MB`) จะผ่านเกณฑ์ตรวจสอบครบถ้วน
3. **Determinism & Save/Load Contract:** ห้ามใช้ `Math.random()` หรือ `Date.now()` หรือ `performance.now()` ในการสร้าง State/ID ของเกม; ทุก Phase ใน `stepDay` ต้องรับและส่งต่อ `rngInstance` เดียวกัน; ห้ามเก็บ Transient Cache หรือ Object ซ้ำซ้อนลงไฟล์เซฟ (เช่น `_negCacheV230`); `migrateWorld` ต้องทำงานแบบ Forward-Order และ Idempotent 100%
4. **Zero Silent Exception Swallowing:** ห้ามเขียน `catch (e) {}` ว่างเปล่าใน `src/engine.js` หรือ `src/ui.js` (โดยเฉพาะเมื่อ `localStorage` เต็ม ต้องแจ้งผู้ใช้และเสนอ Export JSON ทันที) และห้ามปล่อย `build_index.js` เขียนทับ `index.html` แบบเปราะบางโดยไม่มีการตรวจ `--check` หรือแยก `src/template.html`

#### Hard Lock #5: No Raw Internal IDs or Untranslated Enums in Thai UI
1. **Centralized Thai Enum Dictionary (`TH_ENUM_LABELS`):** ทุกค่า Enum ภาษาอังกฤษและรหัสภายในระบบ (เช่น `Constitutional_Monarchy`, `Military_Junta`, `One_Party`, `RULING`, `INFRASTRUCTURE_SABOTAGE`, `SHADOW_INTEL_DOSSIER`, `permanent_camp`, `defense_land_logistics`, `STRANDED`, `ACTIVE`) **ต้องผ่านฟังก์ชันแปลกลางเป็นภาษาไทยที่เป็นธรรมชาติ 100%** ห้ามแทรก Raw Enum หรือ Internal ID (`CITY_*`, `NPC_*`, `PTY_*`, `CAMP_*`, `SYN_*`, `WAR_*`) ให้ผู้เล่นเห็นในเนื้อหา UI และพงศาวดาร
2. **Zero `undefined` / `NaN` / Raw Markdown Leak:** ข้อความพงศาวดาร, รายงานเจาะลึก, และหน้าต่าง Entity ทุกบานต้องผ่านการตรวจว่าไม่มีสตริง `"undefined"`, `"NaN"`, หรือสัญลักษณ์ Markdown ดิบ (`**...**`) หลุดออกหน้าจอ (เช่น แก้ Schema Drift `cb.goldTonnes`, `par.rulingSeats`)
3. **ป้ายชื่อแผนที่และข้อความ Pure Observer ต้องแม่นยำ:** ป้ายชื่อเมือง/ฐานทัพใน `MAP_TH_CITY` / `MAP_TH_CAMP` ต้องตรงกับประเทศเจ้าของจริง (เช่น `CITY_EU_BR: 'บรัสเซลส์'`, `CAMP_SG_MAIN: 'ฐานทัพสิงคโปร์'`) และ Empty State ทุกหน้าต่างต้องสื่อสารตามแนวทาง Pure Observer (ห้ามชี้ไปปุ่มคำสั่งที่ถูกลบไปแล้ว)

### 1.2 รายการตรวจสอบก่อนลงมือแพตช์ (Mandatory Pre-Patch Checklist)

นักพัฒนาและ AGY Agent ต้องทำครบทุกข้อต่อไปนี้ **ก่อนแก้ไขโค้ดบรรทัดแรก**:
1. **อ่านเอกสารบริบทล่าสุดครบ 4 จุด:**
   - อ่าน `AGENTS.md` (ทบทวน 5 Hard Locks และขอบเขตไฟล์ห้ามแตะ)
   - อ่าน `PROJECT_STATUS.md` (ตรวจสอบเวอร์ชันปัจจุบัน, คะแนนสุขภาพ, หนี้ทางเทคนิคค้างอยู่, และ Tier ปัจจุบัน)
   - อ่านรายงานแพตช์ล่าสุด 2–3 ฉบับใน `PATCH_REPORTS/` เพื่อเข้าใจการตัดสินใจและข้อจำกัดล่าสุด
   - อ่านไฟล์สกิลประจำโครงการใน `.agents/skills/` เพื่อให้ตรงกับสถาปัตยกรรมและชุดทดสอบล่าสุด
2. **ตรวจ Baseline ก่อนแก้:** รัน `node tests/run_all.js` (หรือ `node tests/test_and_benchmark.js` ในช่วงก่อนแตก 8 ชุด) เพื่อบันทึกผล Baseline ก่อนแก้ไข และยืนยันว่าไม่มีไฟล์ค้างหรือ `index.html` ไม่ตรงกับ `src/`
3. **วิเคราะห์ผลกระทบลูกโซ่ข้ามระบบ (Domino-Link Impact Check):** ระบุให้ชัดว่าฟีเจอร์หรือการแก้บั๊กนี้กระทบต่อมิติใดบ้างอย่างน้อย 7 มิติ:
   - *Tick Pipeline & Order:* ลำดับการทำงานชนหรือสลับลำดับกับระบบอื่นหรือไม่? มีโอกาสเกิด Modulo Deadlock หรือไม่?
   - *Schema & Save/Load:* มีการเพิ่ม/เปลี่ยนชื่อฟิลด์หรือไม่? `serializeWorldForSave` และ `migrateWorld` รองรับเซฟเก่าแบบ Idempotent หรือไม่?
   - *Neutrality & Symmetry:* ทุก 60 รัฐเข้าถึงกลไกนี้เท่าเทียมกันหรือไม่? มีลูปที่ต้อง Shuffle เพื่อกัน Q1 vs Q4 Starvation หรือไม่?
   - *Conservation & Organic Rules:* แหล่งที่มาของเงิน/กำลังพล/อาวุธ/NPC ถูกหักอย่างสมเหตุสมผลหรือไม่?
   - *Lifecycle & Foreign Keys:* เมื่อรัฐรวมชาติ แยกตัว เปลี่ยนระบอบ หรือ NPC ตาย/พ้นตำแหน่ง มีการล้าง Foreign Key ครบทุกตารางหรือไม่?
   - *Pure Observer & Thai UI:* มี Read-Path Mutation หรือไม่? มี Raw Enum, Internal ID หรือ `undefined` รั่วเข้าหน้าจอหรือไม่?
   - *Performance & Save Size:* ใช้เวลาเพิ่มกี่ `ms/tick` (เป้าหมายรวม `< 15 ms/tick`) และเพิ่มขนาดไฟล์เซฟเท่าไร (เป้าหมาย `< 3 MB`)?
4. **กำหนด Scope & Rollback Boundary:** ระบุรายการไฟล์ที่จะแก้และสร้างรายการทดสอบใหม่ (Regression Test) ที่พิสูจน์ทั้งกรณี Positive (กลไกเกิดเองได้จริงตามเงื่อนไข) และ Negative (ไม่บังคับเกิดเมื่อเงื่อนไขไม่ครบ)

### 1.3 รายการตรวจสอบหลังแก้แพตช์ (Mandatory Post-Patch Checklist)

ห้ามถือว่าแพตช์หรือ PR เสร็จสมบูรณ์จนกว่าจะผ่านครบทั้ง 6 ขั้นตอนนี้:

1. **Rebuild ไฟล์ออฟไลน์เดี่ยว (`index.html`) และตรวจความตรงกัน:**
   - รัน `node tools/build_index.js` ทุกครั้งหลังแก้ไข `src/engine.js`, `src/geo_data.js`, หรือ `src/ui.js` (และเมื่ออัปเกรดแยก `src/template.html` แล้ว ให้รัน `node tools/build_index.js --check` เพื่อยืนยันว่า `index.html` ตรงกับซอร์ส 100%)
2. **รันชุดทดสอบเต็ม 8 ชุดผ่าน `node tests/run_all.js` (ห้ามลบหรือผ่อนเกณฑ์เทสต์เพื่อให้ผ่าน):**
   โครงสร้างชุดทดสอบเป้าหมาย 8 ชุดใน `tests/run_all.js` ที่ทุกแพตช์ต้องรันผ่าน 100% ได้แก่:

| ชุดที่ | ชื่อไฟล์ชุดทดสอบ (Suite) | ขอบเขตการตรวจสอบหลัก (Mandatory Assertions) |
| :---: | :--- | :--- |
| **1** | `tests/01_core_pipeline_schema.js` | Single 8-Phase Pipeline (0 nested `_origStepDay` ใหม่), 0 Modulo Deadlocks, 0 Schema Drift / Ghost Fields, 0 `EMPTY_CATCH`, 0 `Math.random()` ใน Engine |
| **2** | `tests/02_2026_fidelity_geo.js` | 10 Invariants ความสมจริงปี 2026 (`Zero Ghost EU`, กราฟเมืองสมมาตร 100%, พรมแดนบก 60 รัฐ, ช่องแคบรวมปานามา, Geo-Containment 474 เมือง / 121 ฐานทัพ / CSG ในทะเล, รัฐปิดไร้กองเรือ, กษัตริย์ไม่สังกัดพรรค, GDP/Pop Bounds, `KP` นิวเคลียร์, Clean Day-0) |
| **3** | `tests/03_strict_neutrality_symmetry.js` | Static Scan 0 `'TH'`/`playerStateId` bias ในตรรกะ/UI defaults, 0 Hardcoded Superpower Cartels, และ **A/B Reversed-Order Symmetry Test 3 ปี** (Q1/Q4 ratio ของสมรส ทายาท สตาร์ทอัพ ประชามติ สงคราม บริจาค อยู่ในช่วง `[0.75, 1.35]`) |
| **4** | `tests/04_organic_conservation_domino.js` | Zero Magic Spawns (นิวเคลียร์, `dump_bonds`, ค่าปฏิกรรม, Attrition สงคราม, Startup), 0 Sign Inversions (รัฐประหาร, ศาลยกฟ้อง `> 0%`), 0 Forced Regime Change เมื่อ `stability >= 75`, และทดสอบ 12 สาย `WEB_LINKS_V270` + โดมิโนข้ามระบบเกิดเองได้จริง |
| **5** | `tests/05_pure_observer_edithub_safety.js` | **Zero-Diff Read-Path Gate** (`JSON.stringify(world)` diff = `0 bytes` หลังเรียก Read/Render ทุกเส้นทาง), 0 Residual Command Buttons, Edit Hub Fuzzing (`NaN`, `Infinity`, `1e309`, `0`, XSS payloads), และ 0 Orphan Pointers / Dual-Office หลังแก้ไข |
| **6** | `tests/06_saveload_determinism_size.js` | Save/Load Round-Trip ที่ **Day 365 → `+180` วัน** (0% NPC Mutation, 0 Divergence, NATO/Alliances ไม่เสียสมาชิก, `migrateWorld` Idempotent 100%), และขนาด Save JSON `< 3 MB` (Day 0–Year 10) |
| **7** | `tests/07_soak_perf_sustainability.js` | **Full `stepDay` Soak Test** (ห้ามข้าม `stepDay` เหมือนสคริปต์เก่า!) อย่างน้อย 3 Seeds × 10 ปี (3,650 วัน), จับเวลา **True Wall-Clock `ms/tick < 15 ms`**, ตรวจ Memory/Array Cap และไม่เกิด NaN/Crash ระยะยาว |
| **8** | `tests/08_bundle_ui_thai_smoke.js` | ตรวจความสมบูรณ์ของ `index.html` ออฟไลน์, Headless Browser/DOM Smoke Test ทุกแท็บ (0 Console Errors, 0 `ReferenceError: clamp`), ตรวจ Thai Localization Lint (`0` `"undefined"`, `0` Raw English Enums, ป้ายแผนที่ถูกต้อง) |

3. **เขียนรายงานแพตช์ประจำเวอร์ชัน:** สร้างไฟล์ `PATCH_REPORTS/vX.Y.Z.md` ตามเทมเพลตมาตรฐานในส่วนที่ 3 (ห้ามข้ามแม้เป็น Hotfix เล็ก)
4. **อัปเดตเอกสารสถานะและสกิลโครงการในแพตช์เดียวกัน:**
   - อัปเดต `PROJECT_STATUS.md` (เวอร์ชัน, คะแนนสุขภาพ, จำนวนเทสต์จริง, รายการที่เสร็จ/ค้าง) และ `CHANGELOG.md`
   - ตรวจสอบและอัปเดตไฟล์สกิลใน `.agents/skills/` (และ `.agents/skills/README.md` หากขอบเขตเปลี่ยน) ให้ตรงกับโครงสร้างโค้ดและตัวเลขจริง
5. **แพ็กเกจ ZIP เต็มโครงการ (เมื่อส่งมอบไฟล์ Release / จาก AGY):**
   - แพ็กเกจทั้งโฟลเดอร์โครงการ (`src/`, `tools/`, `tests/`, `docs/`, `index.html` ที่ rebuild แล้ว, `AGENTS.md`, `PROJECT_STATUS.md`, `PATCH_REPORTS/` ครบทุกฉบับ, และ `.agents/skills/`) ห้ามส่งแค่ `index.html` เดี่ยวๆ
   - สร้าง **Explicit Directory Entries** สำหรับทุกโฟลเดอร์และโฟลเดอร์ย่อย (เพื่อให้ตัวจัดการไฟล์บนมือถือแสดงโครงสร้างโฟลเดอร์ครบ) และคัดออกเฉพาะ `.git/`, `node_modules/`, ไฟล์ชั่วคราว, และ ZIP เก่าซ้ำซ้อน
6. **ตรวจสอบความสมบูรณ์ของ ZIP และแตกทดสอบในโฟลเดอร์ใหม่ (Mandatory Extract-and-Test):**
   - ปิด ZIP writer ให้สมบูรณ์, เปิดอ่านซ้ำด้วย Python `zipfile.ZipFile.testzip()` (ต้องคืนค่า `None`), ตรวจรายชื่อไฟล์บังคับครบทุกไฟล์, แล้ว **แตกไฟล์ไปยัง Temp Directory เปล่า (`/tmp/w26_zip_verify_*`) และรัน `node tests/run_all.js` จากสำเนาที่แตกออกมา** ก่อนส่งมอบให้ผู้ใช้

## ส่วนที่ 2: คู่มือปรับเทียบฐานข้อมูลภูมิรัฐศาสตร์โลกปี 2026 (2026 Real-World Baseline Calibration Playbook)

### 2.1 กฎทองคำ: "Authentic Day 1 (Jan 1, 2026), 100% Unscripted Emergent Day 2+"

หัวใจของเกมจำลองโลกแบบ Pure Observer Sandbox คือการขีดเส้นแบ่งที่คมชัดระหว่าง **ภาพถ่ายความจริง ณ วันที่ 1 มกราคม 2026 (Initial Conditions — Day 0/1)** กับ **กฎฟิสิกส์ของโลกที่ปล่อยให้ประวัติศาสตร์แตกแขนงอย่างอิสระตั้งแต่วันที่ 2 เป็นต้นไป (Simulation Laws — Day 2+)**

| มิติของโลกจำลอง | สิ่งที่ต้อง "สมจริง 100% ตามปี 2026" ณ วันที่ 1 ม.ค. 2026 (Day 1 Baseline) | สิ่งที่ต้อง "ปล่อยอิสระ 100% ไร้การบังคับเส้นทาง" ตั้งแต่วันที่ 2 เป็นต้นไป (Day 2+ Emergent Rules) | Anti-Patterns ที่ห้ามทำเด็ดขาด (ต้องรื้อถอนจาก v2.7.1) |
| :--- | :--- | :--- | :--- |
| **ภูมิศาสตร์และช่องแคบ** | 60 รัฐ, 243 โพลีกอน, 474 เมือง, พรมแดนบกสมมาตร 100%, ธง `isLandlocked`/`isCoastal`, 9 ช่องแคบโลก (รวมคลองปานามา) พร้อมเจ้าของและมูลค่าการค้าจริง | สงคราม/การปิดล้อมเปลี่ยนสถานะช่องแคบเป็น `Contested`/`Closed` และส่ง Supply Shock ทั่วโลก; การยึดครองเปลี่ยนเจ้าของช่องแคบ; รัฐแยกตัว/รวมชาติปรับพรมแดนผ่าน `geoGroupId` คงที่ | `world.chokepoints` เป็นข้อมูลตายไม่ขยับ; พรมแดนบกหาย 20 คู่; เรือแล่นผ่าทวีป; รัฐปิดมีกองเรือ |
| **เศรษฐกิจ ประชากร และทรัพยากร** | `gdpB` อิง IMF 2026 (`~$115T`), `populationM` อิง UN 2026 (`~8,200M`), แยกทรัพยากรดิบ (`resources12`) ออกจากอุตสาหกรรมปลายน้ำ (`industrialSectors`), โรงงานชิปจริง (`TW`/`NL`/`KR`/`US`) | รัฐใดก็ตามลงทุนสร้างโรงงานชิป พัฒนาอวกาศ เติบโตแซงมหาอำนาจเดิม หรือล้มละลายจากหนี้สงคราม/เงินเฟ้อได้ตามนโยบายและตลาดโลก | ดึงทรัพยากรกลับตารางปี 2026 ทุก 20 วัน; รัฐเล็ก GDP เฟ้อ 3x–9x; ไทยมีโรงงานชิป 5 แห่งอันดับ 1 โลก |
| **ระบอบการปกครองและสถาบัน** | ระบอบจริงปี 2026 (`KP`/`LA` = `One_Party`, `SA`/`AE` = Monarchy), แยกประมุขใน 12 รัฐ `Constitutional_Monarchy` ออกจากพรรคการเมือง, แยกฝ่ายบริหารออกจากประมุข | ทุกระบอบเปลี่ยนผ่านได้จริงจากแรงกดดันภายใน (เสถียรภาพต่ำ + เงินเฟ้อ + แพ้สงคราม), รัฐประหาร, ปฏิวัติ, การเลือกตั้ง หรือกฎหมายแก้รัฐธรรมนูญ | สุ่มเปลี่ยนระบอบประเทศเล็ก (`gdpB < 800`) ทุก 12 วันแม้เสถียรภาพ 90%; รัฐประหารเพิ่มเสถียรภาพ `+25%`; กษัตริย์เป็นรองหัวหน้าพรรค |
| **พันธมิตรและการทูต** | สมาชิกจริงปี 2026 ของ NATO, EU, ASEAN, BRICS+ (รวม `ID`/`SA`), SCO (ตัด `KP`/`MN`, เพิ่ม `IN`), GCC (ตัด `EG`), QUAD/AUKUS; ความสัมพันธ์ตั้งต้นคำนวณจากสูตรสมมาตร | สมาชิกใดก็ลาออกหรือถูกขับออกได้เมื่อเปลี่ยนระบอบขัดกฎบัตรหรือทำสงครามกันเอง; พันธมิตรต้านทาน (`RESIST_*`) ก่อตั้งขึ้นเองเมื่อมีการรุกรานจริง | ยัด 3 พันธมิตรต้านทาน + 5 ปฏิบัติการสายลับ + วิกฤตญี่ปุ่นตั้งแต่วันที่ 0; บังคับ `relations['TH'] = 75`; ดึงรัฐที่ลาออกกลับเข้ากลุ่ม |
| **กำลังทหาร กองทัพเรือ และนิวเคลียร์** | หัวรบนิวเคลียร์จริงปี 2026 (`KP: 50`, `IR: prog 80`, ลบ `EU: 290`), ค่ายอาวุธเริ่มต้นตรงความจริง, ตำแหน่ง CSG อยู่ในน่านน้ำจริง | ทุกรัฐจัดซื้ออาวุธข้ามค่ายได้เองในภายหลังตามงบและความสัมพันธ์, พัฒนานิวเคลียร์ได้เมื่อถูกคุกคาม, หรือต่อเรือบรรทุกเครื่องบินได้หากมีท่าเรือสมุทรและงบพอ | `KP` หัวรบ `0`; `EU` ผีมี `290`; `TH` เริ่มด้วย F-35/Type 99A; แจกจรวดจีนให้ฐานสหรัฐฯ; ปิดล้อมทางทะเลทำงานยามสงบ |

**วิธีป้องกัน Railroading:** เมื่อนักพัฒนาปรับเทียบข้อมูล Day 1 ให้แม่นยำแล้ว **ห้ามเขียน `if (st.id === '...')` เพื่อชี้นำผลลัพธ์ใน Day 2+ เด็ดขาด** หากฐานตั้งต้นถูกต้อง (เช่น `TW`/`NL` ครองคอขวดชิป, `SA`/`AE`/`IR`/`IQ` ล้อมรอบ `CHK_HORMUZ`, พรมแดนบกสมมาตรครบ 60 รัฐ) ความขัดแย้งทางเศรษฐกิจ การทูต และสงครามจะปะทุขึ้นเองอย่างสมจริงและแตกต่างกันไปในแต่ละ Seed โดยไม่ต้องเขียนสคริปต์แม้แต่บรรทัดเดียว

### 2.2 รายการตรวจสอบและแก้ไขข้อมูลฐานปี 2026 เชิงปฏิบัติการ (Concrete 2026 Data-Fixing Checklist)

ดำเนินการตามลำดับ 7 หมวดต่อไปนี้ โดยอ้างอิงเลขบรรทัดที่ยืนยันแล้วจาก `OV_10`, `W1_02` และ `R2W1_02`:

#### หมวดที่ 1: กวาดล้างมรดกผี `'EU'`, `'ME'`, `'SG-MY'` และรหัสรัฐตาย (P0)
- [ ] **ล้างกองทัพเรือ/อากาศผี `EU` (`W1-02-01`):** แก้ `src/engine.js:13058–13059` จาก `delete world.navies.NAVY_EU; delete world.airForces.AF_EU;` เป็น `delete world.navies.EU; delete world.airForces.EU;` และโอนเรือรบกำพร้า 6 ลำ (`SHIP_CSG_EU_QE_*`, `SHIP_EU_*`) พร้อม ผบ.เรือธง `NPC_1072` ไปสังกัด `'FR'`
- [ ] **อัปเดตสัญชาติ NPC ยุโรป 80 คน (`W1-02-05`):** เพิ่ม `if (n.nationality === 'EU') n.nationality = targetSt;` และอัปเดต `n.careerHistory[].note` ที่ `src/engine.js:13034–13048`
- [ ] **ล้าง `'EU'` ในอาวุธ นิวเคลียร์ อวกาศ และคู่ค้า (`W1-02-03`, `W1-02-06`):**
  - แยก `ARMS_EXPORT_PACKAGES.EU` (`L4024`) เป็นแพ็กเกจ `'DE'` และ `'FR'`
  - ลบ `'EU'` ออกจากชมรมคว่ำบาตรนิวเคลียร์ (`L4572`) และ `spaceTier` (`L8494`) และลบ `EU: 290` ออกจาก `INITIAL_NUCLEAR_WARHEADS` (`L4330–4334`)
  - เปลี่ยน fallback `tradePartners` (`L8410`) จาก `['US','CN','TH','EU','JP']` เป็นโครงสร้างตามภูมิภาค/คู่ค้าจริง, ย้าย cleanup ไปหลัง `L13161`, กำหนดคู่ค้า `KP` เป็น `['CN','RU']`, และลบ `'AZ'` ที่ไม่มีอยู่จริงออกจาก `TR` (`L8274`)
- [ ] **โอนบริษัทและแยกชื่อรัฐค้างเก่า (`W1-02-07`, `W1-02-09`):** ย้าย `COMP_ARAMCO_LOG` (`L1151`) ไป `stateId: 'AE'` (หรือย้ายไป `SA`/`CITY_SA_DMM`), เปลี่ยนชื่อ `SG` (`L3070`) จาก `"สหพันธรัฐสิงคโปร์-มาเลเซีย"` เป็น `"สาธารณรัฐสิงคโปร์ (Singapore)"` (`shortName: 'SGP'`)

#### หมวดที่ 2: ช่องแคบ `CHK_HORMUZ` และช่องแคบยุทธศาสตร์โลก (P0/P1)
- [ ] **แก้เจ้าของ `CHK_HORMUZ` ให้ตรงกับเมืองอ้างอิง (`R2W1-02-03`):** ที่ `src/engine.js:4654` เปลี่ยน `controllerStateId` ของ `CHK_HORMUZ` จาก `'ME'` เป็น `'AE'` (ให้ตรงกับ `CITY_ME_DB` อาบูดาบี) หรือชี้ `cityId` ไปเมืองฝั่งโอมานของ `ME` (`CITY_ME_MCT`) และคำนวณ `controllerStateId` แบบไดนามิกจาก `world.cities[cp.cityId].stateId`
- [ ] **เติมพิกัด `lat/lon` และเพิ่มช่องแคบที่ขาด (`OV_10 §2.1`):** ใส่พิกัดภูมิศาสตร์ให้ครบทุกช่องแคบ (แก้ค่า `undefined` ทั้ง 8 แห่ง) และเพิ่ม **`CHK_PANAMA` (คลองปานามา)** (และพิจารณาเพิ่ม `CHK_TAIWAN` / `CHK_DANISH_STRAITS`) พร้อมมูลค่าการค้าต่อวันตามความจริงปี 2026
- [ ] **ปลุกชีพกลไก Supply Shock ของช่องแคบ (`R2W4-01-01`):** เชื่อมสถานะ `Open / Contested / Closed` เข้ากับสงครามและการปิดล้อมทางทะเลรอบช่องแคบ เพื่อส่งผลกระทบต่อ `oilPriceIndex`, เสบียงพลังงาน/ชิป, และเงินเฟ้อของรัฐที่พึ่งพาเส้นทางเดินเรือจริง

#### หมวดที่ 3: กราฟพรมแดนบกสมมาตร 60 รัฐ, `state.region`, `geo_data.js` และพิกัดแผนที่ (P0/P1/P2)
- [ ] **สร้าง `LAND_BORDER_GRAPH` สมมาตร 100% (`R2W1-02-01`):** แทนที่ K-Nearest Neighbors 2 มิติใน `buildCityRouteNetworkV170` (`src/engine.js:8655–8688`) ด้วยตารางพรมแดนบกจริง 60 รัฐ (เติมครบ 20 คู่ที่หาย เช่น `CN<->IN`, `DE<->FR`, `TH<->MY`, `SA<->AE`, `SA<->IQ`, `UA<->RO`, `CN<->PK`, `RU<->NO` และแก้ 19 คู่ทางเดียว) แยกจาก `MARITIME_CORRIDORS`, ลบ early-return (`L8658`) ที่ข้าม 336 เมืองเก่าใน v2.1, และบังคับ symmetrization ทุกขอบ (`asymEdges === 0`)
- [ ] **แยก `geoRegion` ออกจาก `namePool` (`W1-02-02`):** แก้ `src/engine.js:522, 647, 3067–3076, 12761` ย้าย `BR → LatinAmerica`, `AU → Oceania`, `TH/VN/SG/ID/MM/MY/PH/LA → SoutheastAsia`, `JP/CN/KR/KP/TW/MN → EastAsia` ไม่ให้มีรัฐโดดเดี่ยวภูมิภาคละ 1 รัฐ
- [ ] **ซ่อมการผูกโพลีกอน 11+ ดินแดนใน `src/geo_data.js` (`R2W1-02-08`, `OV_10 §2.1`):** ปรับการผูกดินแดนให้ต่อเนื่องทางภูมิศาสตร์และตรงปี 2026: `BLR → RU`, `IOA → AU`, `PNG → AU`, `CPV → SN`, `YEM → SA` (หรือ `ME`), `SDN → EG`, `ZMB/ZWE/MOZ → ZA`, และทบทวน `AFG/PSX/ARM/KAS` ให้สอดคล้องข้อเท็จจริง
- [ ] **ย้ายพิกัดกองเรือ ฐานทัพ และแก้เมืองหลวง/ป้ายชื่อ (`R2W1-02-02`, `R2W1-02-07`, `W1-02-08`, `W3-10-02`):**
  - ย้าย `CSG_EU_QE` จากแผ่นดินโปรตุเกส (`[3429, 1474]`) ลงน่านน้ำทะเลเมดิเตอร์เรเนียน
  - ย้าย 5 ฐานทัพข้ามแดนกลับเข้าประเทศเจ้าของ: `CAMP_EU_EAST` (`CZ` → ใกล้ปราก `[3889, 1199]`), `AFB_EU_RAMSTEIN` (`NL` → ใกล้บรัสเซลส์/ไอนด์โฮเฟน `[3709, 1163]`), `CAMP_SG_MAIN` (`SG` → เกาะสิงคโปร์ `[5677, 2267]`), โอน `AFB_ME_DHAFR` ไป `'AE'` (`CITY_ME_DB`), และย้าย/โอน `CAMP_ME_CENTRAL` ให้ตรงกับประเทศที่ตั้งจริง (`ME` หรือ `SA`)
  - แก้เมืองหลวง: `NZ` → `CITY_NZ_WLG` (เวลลิงตัน, แก้ `y=510` clamp), `AU` → `CITY_AU_CBR` (แคนเบอร์รา), `BR` → แยก `CITY_BR_BSB` (บราซิเลีย `~3.1M`) ออกจาก `CITY_BR_SAO` (เซาเปาโล), ย้าย `CITY_JP_YOK` ออกจากพิกัดซ้ำ `CITY_JP_OSA` (`[6310, 1571]` → `~[6393, 1558]`), ตัดชื่อควบซ้ำ 13 เมือง, ขยับ `CITY_GR_NIC` เข้าฝั่งไซปรัส (`CYP`), และแก้ `src/ui.js:429, 443–445` (`CITY_EU_BR: 'บรัสเซลส์'`, `CITY_JP_YOK: 'โยโกซูกะ'`, `CAMP_SG_MAIN: 'ฐานทัพสิงคโปร์'`, `AFB_IN_AMBALA: 'ฐานบินอัมบาลา'`)
  - บังคับสมมาตร `rivalries` (6 คู่) และ `tradePartners` (190 คู่) ใน `STATE_DEEP_PROFILES_V170` (`R2W1-02-10`)

#### หมวดที่ 4: พันธมิตรโลกปี 2026 (NATO, EU, ASEAN, BRICS+, SCO, GCC) และกฎสมาชิกภาพ (P0/P1)
- [ ] **ปรับเทียบสมาชิกเริ่มต้นปี 2026 (`OV_10 §2.3`):**
  - `ALLIANCE_SCO_EURASIA`: ตัด `KP` และ `MN` ออกจากสมาชิกเต็ม และเพิ่ม `IN` (อินเดีย)
  - `ALLIANCE_BRICS_PLUS`: เพิ่ม **`ID` (อินโดนีเซีย — เข้าเป็นสมาชิกเต็ม ม.ค. 2025)** และ `SA`
  - `ALLIANCE_GCC_GULF`: ตัด `EG` (อียิปต์ไม่ใช่สมาชิก GCC)
  - `ALLIANCE_INDO_GULF` & `ALLIANCE_ASEAN`: คำนวณ `leaderId` แบบไดนามิกจากดัชนีอำนาจ/GDP แทนล็อก `'TH'` และลบเทมเพลต `'EU'` ค้างที่ `L9172`
  - ลบ 3 พันธมิตรต้านทานล่วงหน้า (`RESIST_*`) ออกจาก Day 0 ให้ก่อตั้งเองเมื่อเกิดการรุกรานจริง
- [ ] **ปิดบั๊กพันธมิตรแตกแยกและ Reload Drift (`R2W4-07-02`, `W1-09-03`, `R2W1-09-04`, `R2W4-05-04/05`):**
  - ห้ามเรียก `evaluateStateAllianceCalculusV210` เขียนทับ `publicApprovalPct` ระหว่าง `migrateWorld` เพื่อหยุดการที่ `NATO` เสียสมาชิก (`19 → 18`) หลัง Save/Load
  - บังคับขับออก/ระงับสมาชิกภาพทันทีเมื่อสมาชิกทำสงครามกันเองหรือเปลี่ยนระบอบขัดกฎบัตร (เช่น รัฐใน NATO/EU กลายเป็น `Military_Junta`)
  - แก้บั๊ก `||` ใน Evasion Hub ไม่ให้พันธมิตรเดียวกันคว่ำบาตรกันเอง, ลบ `.slice(0, 8)` ในเลเยอร์เส้นพันธมิตรบนแผนที่ (`R2W3-02-08`), และเคารพการถอนตัวของสมาชิก (ไม่ดึงกลับใน `ensureLivingAlliancesAndResistanceV210`)

#### หมวดที่ 5: แยกบทบาทราชาธิปไตยภายใต้รัฐธรรมนูญ vs สาธารณรัฐ และระบอบปี 2026 (P0/P1)
- [ ] **แยกประมุขออกจากพรรคการเมืองใน 12 รัฐ `Constitutional_Monarchy` (`OV_10 §2.2`):** สำหรับ `TH`, `JP`, `GB`, `AU`, `CA`, `NZ`, `ES`, `NL`, `SE`, `NO`, `DK`, `MY` ต้องบังคับให้ `HEAD_OF_STATE` มี `partyId: null`, `partyRole: null`, `track: 'royal'` ไม่ถูกดึงเข้าเป็น `DEPUTY` หรือ `MP` ของพรรคการเมืองใดๆ
- [ ] **แยกอำนาจบริหาร (Prime Minister) ออกจากประมุข (Head of State) (`W2-02-04`, `R2W2-02-02`, `W2-06-09`):**
  - แก้ `triggerMilitaryCoup` (`src/engine.js:3603–3610`): ในระบอบรัฐสภา/ราชาธิปไตยภายใต้รัฐธรรมนูญ รัฐประหารต้องปลด `PRIME_MINISTER` (หัวหน้ารัฐบาลฝ่ายบริหาร) ไม่ใช่ปลดกษัตริย์แล้วทิ้งนายกฯ เดิมนั่งทำงานต่อ
  - สร้าง helper `isDemocraticRegime(st)` ที่รวมทั้ง `Democracy` และ `Constitutional_Monarchy` เพื่อไม่ให้ประชามติรัฐบาลใน 12 ประเทศราชาธิปไตยถูกตีตราเป็น `ILLEGAL`
  - ขยาย `isMonarchyStateV250(st)` ให้ครอบคลุม `SA` (สมบูรณาญาสิทธิราชย์) และ `AE` (สหพันธรัฐเจ้าผู้ครองนคร) เพื่อให้มีราชวงศ์และการสืบสันตติวงศ์จริง
  - หยุดส่งผู้แพ้ศึกสืบราชสมบัติเข้า `createPoliticalExile` (กันข่าว `COUP` ปลอม), ป้องกันการครองตำแหน่ง `HEAD_OF_STATE` 2 ประเทศพร้อมกัน, และยกเลิกวิกฤตสืบราชสมบัติทันทีหากรัฐเปลี่ยนเป็น `Democracy` หรือ `Military_Junta`
- [ ] **แก้ระบอบปี 2026 ที่ผิดพลาดและเปิดรอบเลือกตั้งครบทุกระบอบ (`W1-02-04`, `W2-05-05`):** ระบุ `regimeCategory` ชัดเจนให้รัฐ v2.1 (`KP: 'One_Party'`, `LA: 'One_Party'`, `DZ: 'Authoritarian'`, `KZ: 'Authoritarian'`) แทน regex fallback (`L8401`), เปิดทางให้รัฐเผด็จการ/พรรคเดียวมีรอบเลือกตั้งแบบ `MANAGED`/`APPOINTED` (`L9499`), และลบเงื่อนไขสุ่มเปลี่ยนระบอบ `|| gdpB < 800` ทุก 12 วัน (`L20600`)

#### หมวดที่ 6: ล้างกองเรือรัฐไร้ทางออกทะเล, เลิกใช้ Regex ชายฝั่ง และปรับเทียบกำลังรบ/นิวเคลียร์ (P0/P1)
- [ ] **แทนที่ Substring Regex `isCoastal` ด้วยฟิลด์ Boolean ชัดเจน (`R2W1-02-04`):** ลบ regex `L8599` ที่จับ `"Bay"` ใน `"Baykar"`, `"Port"` ใน `"Spaceport"`, `"Sea"` ใน `"Black Sea Corridor"`, `"ท่าเรือ"` ในจิบูตี และ `"River"` ในมองโกเลีย; เปลี่ยนเป็น `city.isCoastal: boolean` (แยก `riverPort` ออกจาก `seaPort`) และให้ `'Maritime Trade Route'` (`L8683`) เช็คเฉพาะ `c.isCoastal && dest.isCoastal`
- [ ] **ล้างกองเรือสมุทรและฐานทัพเรือในรัฐไร้ทางออกทะเล (`W1R-02-05`, `R2W1-02-04`):** เพิ่ม `st.isLandlocked: boolean` สำหรับ `AT`, `CZ`, `KZ`, `MN`, `ET`, `LA` (6 รัฐปิด/ไร้ท่าเรือสมุทร): ลบ `world.navies` และเรือรบทะเลหลวง 18 ลำออก, ห้ามสั่งต่อเรือรบ/เรือบรรทุกเครื่องบินในรัฐปิด, ตั้ง `navalFacilityLevel: 0` ให้ `CAMP_EU_EAST` (ปราก) และ `AFB_TH_TAKHLI` (นครสวรรค์), และตั้ง `primaryCarrierFighter: null` ให้รัฐที่ไม่มีเรือบรรทุกเครื่องบิน
- [ ] **ปรับเทียบหัวรบนิวเคลียร์และค่ายอาวุธปี 2026 (`W1-02-04`, `W1-05-07`, `W1R-02-06`):**
  - เพิ่ม `KP: 50` หัวรบ (`programProgress: 100`) และตั้ง `IR.programProgress: 80` (ใกล้ขีดความสามารถแต่ยัง `0` หัวรบ) ใน `INITIAL_NUCLEAR_WARHEADS`
  - จัดกลุ่มค่ายอาวุธเริ่มต้น (Western / Russian / Chinese / Indigenous) ไม่ให้ฐานทัพสหรัฐฯ (`MSLB_US_VANDENBERG`) ถือจรวดจีน `PHL191_MLRS` หรือฐานทัพเรือจีน (`NAVB_CN_YULIN`) ถือเรือพิฆาต/ฮ.สหรัฐฯ, ลบ `F35A`/`F35C`/`Type99A` จากคลังเริ่มต้นของ `TH` และลบ `Su57`/`J20` จากรัฐที่ไม่ได้ประจำการจริงในปี 2026 โดยเพิ่มรุ่นกลาง (`F16V`, `Gripen_E`, `JF17`, `Su30`, `VT4`, `T72B3`)
  - จำกัดการปิดล้อมทางทะเลให้ทำงานเฉพาะ `status === 'War'` (`W1-06-01`, `R2W4-01-02`) และบล็อก `launchCarrierSortie` เมื่อเป้าหมายอยู่นอกระยะปฏิบัติการ (`W1-06-02`)

#### หมวดที่ 7: ปรับเทียบเศรษฐกิจ ประชากร ทรัพยากร และจำนวนเมืองครบ 60 รัฐ (P1/P2)
- [ ] **ปรับเทียบ `gdpB` อิง IMF 2026 (`~$115T` รวมทั้งโลก — `W1-02-09`, `W1R-02-07`):** ลดภาวะ GDP เฟ้อ 3x–9x ในรัฐกลาง-เล็ก (`ME: 4,600 → ~650B`, `SG: 1,950 → ~550B`, `TH: 1,650 → ~540B`, `KP: 280 → ~30B`, `MN: 210 → ~23B`, `MM: 420 → ~65B`, `NG: 1,460 → ~250–300B`, `LA: 340 → ~65B`) ให้ยอดรวม 60 รัฐอยู่ในช่วง `$105T–$125T`
- [ ] **เพิ่มฟิลด์ `st.populationM` ระดับรัฐอิง UN 2026 (`~8,200M` — `R2W1-02-06`):** แยก `st.populationM` (ประชากรรวมทั้งรัฐและดินแดนที่ควบรวม) ออกจาก `urbanPopM = sum(city.popM)` และปรับ `city.popM` ของ `SG` (`9.7M → <= 6.0M`), `AE` (`12.3M → <= 10.0M`), และ `BR` (แก้การนับซ้ำเซาเปาโล 2 รอบ) ไม่ให้ `sum(city.popM) > st.populationM`
- [ ] **แยกทรัพยากรดิบ (`resources12`) ออกจากอุตสาหกรรมปลายน้ำ (`industrialSectors`) และเติม 25 รัฐ v2.1 (`R2W1-02-09`, `W1R-02-04`):**
  - ระบุโปรไฟล์เฉพาะครบทั้ง 25 รัฐ v2.1 แทน fallback เดียวกัน (`TW.semiconductors: 99`, `NL.semiconductors: 94`, `KZ.uranium: 98`, `IQ.oil: 92`, `CD.copper: 95, rareEarths: 92`)
  - แก้ค่าที่ปะปนปลายน้ำกับวัตถุดิบใน 35 รัฐหลัก (`SG.oil: 5, gas: 5` คง `chemicals: 91, semiconductors: 93`; `FR.uranium: 10`; `IL.uranium: 5`; `SA.foodGrain: 15`; `TH.foodGrain: 80`)
  - เพิ่มบริษัท/ผู้ผลิตยุทธศาสตร์จริงให้สมดุล (เช่น `TSMC` ให้ `TW`, `ASML` ให้ `NL`, `Saab` ให้ `SE`, `Kongsberg` ให้ `NO`, `Ukroboronprom` ให้ `UA`)
- [ ] **ปรับสมดุล `'TH'` และล้าง Day-0 Scripted Events (`R2W1-02-05`, `W1R-02-01`–`03`, `W2-02-08`):**
  - ปรับ `'TH'` ให้สมส่วนปี 2026: เมือง `26 → 6–8` เมือง, ฐานทัพ `8 → 2–3` แห่ง, กำลังทหารสเกลตามขนาดกองทัพจริงแทน flat per city, `spaceTier: 1`, โรงงานชิปคำนวณตาม `resources12.semiconductors` และเมืองเทคโนโลยีจริงทั่วโลก (ลบ whitelist `CITY_TH_PTE`/`CITY_TH_AYA` และบัฟ 5 จุดของ `CITY_TH_NKI`)
  - ลบ hardcode `st.id === 'MM'` 5 จุด (ใช้สูตรจาก `stability`/`regimeCategory` แทน)
  - ล้าง Day-0 Scripted Seeding (`_v230SeededInitialActivity` ออกกฎหมาย/วิกฤตญี่ปุ่น, 5 `INTELOP_*` ตั้งต้น, รายงาน Day-1 เฉพาะไทย 3/6 ฉบับ) เพื่อให้ Day 1 เริ่มต้นอย่างสะอาดและสมจริง

## ส่วนที่ 3: เทมเพลต Patch Report มาตรฐานและ Definition of Done (DoD)

### 3.1 เทมเพลต `PATCH_REPORTS/vX.Y.Z.md` (Standard Patch Report Template)

ทุกแพตช์ (ทั้งจาก AGY Session และ GitHub PR) ต้องสร้างไฟล์รายงานใหม่ใน `PATCH_REPORTS/vX.Y.Z.md` ตามโครงสร้างต่อไปนี้:

```markdown
# Patch Report: World 2026 vX.Y.Z — <ชื่อแพตช์สั้นกระชับ>

**วันที่:** YYYY-MM-DD
**เวอร์ชันฐาน (Base Version):** vX.Y.(Z-1)
**ขอบเขตงาน (Tier / Track):** Tier <0|1|2|3|4> — <เช่น Stop the Bleeding / Schema Bedrock / 2026 Calibration>
**รหัส Audit ที่ปิดงาน:** <เช่น R2W1-02-01, R2W1-02-03, W4-08-01>

## 1. สรุปการเปลี่ยนแปลงและเหตุผล (Summary & Rationale)
- <รายการเปลี่ยนแปลงหลัก 1 พร้อมระบุไฟล์และฟังก์ชันที่แก้>
- <รายการเปลี่ยนแปลงหลัก 2>

## 2. การตรวจสอบ Hard Locks & Domino Impacts
- **Strict Neutrality:** <ยืนยัน 0 'TH'/playerStateId/Array-Order bias>
- **Organic Emergence:** <ยืนยัน 0 Magic Spawns/Rubber-Banding/Forced Timers>
- **Pure Observer & Edit-Only:** <ยืนยัน 0 Read-Path Mutation / 0 XSS>
- **Architecture & Schema:** <ยืนยัน 0 `_orig*` wrapper ใหม่ / Migration Idempotent>
- **Thai UI & Localization:** <ยืนยัน 0 Raw Enum / 0 `undefined`>
- **Domino Links ที่กระทบ:** <ระบุระบบต้นน้ำ-ปลายน้ำที่ทดสอบร่วมกันแล้ว>

## 3. ผลการทดสอบและคำสั่งที่รันจริง (Exact Commands & Verification Results)
- `node tools/build_index.js` → <PASS/FAIL + ขนาดไฟล์ `index.html`>
- `node tests/run_all.js` → <PASS X/8 suites, Y/Y assertions>
  - True Wall-Clock Perf (10-Yr Soak): `<X.XX> ms/tick` (เกณฑ์ `< 15 ms/tick`)
  - Save JSON Size (Day 0 / Year 10): `<X.XX> MB / <Y.YY> MB` (เกณฑ์ `< 3 MB`)
  - Pure Observer Zero-Diff Read Test: `0 bytes diff`
  - A/B Reversed-Order Symmetry (Q1/Q4): `<min>–<max>` (เกณฑ์ `0.75–1.35`)
- **ZIP Integrity & Extract-and-Test:**
  - `testzip()` → `None (OK)`
  - Extract to `/tmp/w26_verify_vX.Y.Z/` & `node tests/run_all.js` → `PASS 8/8`

## 4. ข้อจำกัดหรือรายการยกยอด (Known Limitations / Follow-Ups)
- <ระบุอย่างตรงไปตรงมาหากมีข้อจำกัดด้านสภาพแวดล้อมหรือรายการที่แยกไปแพตช์ถัดไป>

## 5. เอกสารและสกิลที่อัปเดตในแพตช์นี้ (Synced Docs & Skills)
- [ ] `index.html` (rebuilt)
- [ ] `PROJECT_STATUS.md`
- [ ] `CHANGELOG.md`
- [ ] `.agents/skills/<skill_name>.md` (และ `README.md` หากมีการเปลี่ยนขอบเขต)
```

### 3.2 ขั้นตอนการตรวจรับ ZIP อัตโนมัติสำหรับ AGY Release Sessions

ทุกครั้งที่ AGY สร้างไฟล์ ZIP ส่งมอบงาน ต้องรันสคริปต์ตรวจสอบ 3 ขั้นตอน (สร้าง Explicit Directory Entries → `testzip()` → แตกไฟล์ลง Temp Directory เปล่าแล้วรัน `node tests/run_all.js`):

```python
import os, shutil, subprocess, tempfile, zipfile

def verify_release_zip(zip_path: str, required_entries: list[str]) -> None:
    with zipfile.ZipFile(zip_path, 'r') as zf:
        bad = zf.testzip()
        assert bad is None, f"Corrupted ZIP entry: {bad}"
        names = set(zf.namelist())
        for req in required_entries:
            assert req in names, f"Missing required file in ZIP: {req}"
        # ตรวจว่ามี explicit directory entries สำหรับมือถือ
        assert any(n.endswith('/') for n in names), "Missing explicit directory entries"
        tmp_dir = tempfile.mkdtemp(prefix="w26_zip_verify_")
        try:
            zf.extractall(tmp_dir)
            res = subprocess.run(
                ["node", "tests/run_all.js"],
                cwd=tmp_dir,
                capture_output=True,
                text=True,
                check=False,
            )
            assert res.returncode == 0, f"Extracted tests failed:\n{res.stdout}\n{res.stderr}"
        finally:
            shutil.rmtree(tmp_dir, ignore_errors=True)
```

### 3.3 เกณฑ์ความเสร็จสมบูรณ์ (Definition of Done — DoD) สำหรับ GitHub PRs และ AGY Sessions

| หมวดเกณฑ์ (Gate Category) | เกณฑ์ผ่านบังคับ (Mandatory Pass Criteria) | วิธีตรวจสอบ (Verification Method) | บังคับสำหรับ |
| :--- | :--- | :--- | :---: |
| **1. Constitutional Compliance** | ผ่านครบทั้ง 5 Hard Locks: 0 `'TH'`/`playerStateId` bias ใหม่, 0 `_orig*` wrapper ใหม่, 0 `Math.random()` ใน Engine, 0 `EMPTY_CATCH`, 0 Raw Enum/`undefined` ใน UI | Code Review + `tests/01`, `03`, `08` | PR & AGY |
| **2. Build & Single-File Parity** | `index.html` ถูก rebuild จาก `src/` ล่าสุด ตรงกัน 100% ไม่มี diff ค้างหลังรัน `node tools/build_index.js` | `node tools/build_index.js` + `git diff` / `--check` | PR & AGY |
| **3. Full 8-Suite Automated QA** | `node tests/run_all.js` ผ่าน 8/8 ชุด (0 failures, 0 skipped invariants, ไม่ลบหรือลดเกณฑ์เทสต์เดิม) และมี Regression Test ใหม่ครอบคลุมสิ่งที่แก้ | `node tests/run_all.js` | PR & AGY |
| **4. Pure Observer Zero-Diff** | การเปิดดูทุก Entity/Window/Read API ที่ `tick` คงที่ สร้าง State Diff = `0 bytes` และ 0 Console Errors บน Headless Browser | `tests/05` + `tests/08` | PR & AGY |
| **5. Save/Load & Performance Budget** | Day-365 Round-Trip 0% NPC Mutation & 0 Divergence; ขนาด Save `< 3 MB`; True Wall-Clock `< 15 ms/tick` บน Full `stepDay` Soak | `tests/06` + `tests/07` | PR & AGY |
| **6. 2026 Data Fidelity Gate** | ผ่านครบ 10 Invariants ของ `tests/02_2026_fidelity_geo.js` (0 Ghost `EU`, พรมแดนสมมาตร, `CHK_HORMUZ`+`CHK_PANAMA`, รัฐปิดไร้กองเรือ, กษัตริย์ไร้พรรค) | `tests/02_2026_fidelity_geo.js` | PR & AGY |
| **7. Documentation & Skill Sync** | มี `PATCH_REPORTS/vX.Y.Z.md` ครบทุกหัวข้อ, อัปเดต `PROJECT_STATUS.md`, `CHANGELOG.md`, และ `.agents/skills/` ใน Commit/Session เดียวกัน | File Presence & Diff Check | PR & AGY |
| **8. Verified Full-Project ZIP** | ZIP เต็มโครงการมี Explicit Directory Entries, มี `.agents/` และ `PATCH_REPORTS/` ครบ, `testzip() == None`, และ Extract-and-Test ผ่าน 8/8 | Python `verify_release_zip()` | AGY Release |

**กฎการปิด PR / จบเซสชัน AGY:** ห้ามรายงานว่า "เสร็จสมบูรณ์" หากมีข้อใดในตาราง DoD ข้างต้นยังไม่ผ่าน หรือหากติดข้อจำกัดของสภาพแวดล้อม (เช่น ไม่มี Headless Chromium) ให้รายงานข้อจำกัดนั้นอย่างตรงไปตรงมาพร้อมหลักฐานคำสั่งที่รันจริง และระบุรายการที่ต้องตรวจซ้ำไว้ในหัวข้อที่ 4 ของ `PATCH_REPORTS/vX.Y.Z.md` เสมอ
