# เอกสารข้อกำหนดวิศวกรรม DEV-09: สถาปัตยกรรมชุดทดสอบอัตโนมัติ, Multi-Seed Soak, Live Domino, Strict Neutrality และ CI Test Harness (World 2026)

**รหัสเอกสาร:** `DEV-09` (QA Automation & CI Architecture Specification)  
**บทบาทผู้จัดทำ:** QA Automation Architect DEV-09 (Read-Only Specification — ไม่มีการแก้ไขไฟล์ใน `world2026_dev/`)  
**อ้างอิงฐานข้อมูลตรวจสอบ:** `W4_09`, `R2W4_09`, `OV_01`, `OV_07`, `OV_08`, `OV_09` และโค้ดจริง `world2026_dev/tests/test_and_benchmark.js` (`4,265` บรรทัด) + `world2026_dev/tools/build_index.js`  
**สถานะเอกสาร:** Actionable Engineering Blueprint สำหรับเปลี่ยนผ่านจาก `v2.7.1` สู่ `v2.8.0 / v3.0.0`

## บทสรุปผู้บริหาร (Executive Summary)

ใน World 2026 `v2.7.1` ชุดทดสอบเดิม `tests/test_and_benchmark.js` (4,265 บรรทัด / 330 จุดเรียก `ok()`) รายงานผล **466 / 466 PASS (100%)** แต่การตรวจสอบเชิงลึก 90 รายงานใน `world2026_audit_pack/` กลับพบข้อบกพร่องที่ยืนยันแล้วถึง **992 รายการ** รวมถึง **178 P0 Critical Bugs** (สุขภาพเอนจินรวม `36/100`, ความยั่งยืนระยะยาว `28.7/100`, คะแนนกฎบัตร 3 เสาหลัก `32.3/100` และข้อต่อโดมิโนพัง/กลับขั้ว/ไม่ต่อสายถึง `83.3%`)

เอกสาร `DEV-09` ฉบับนี้กำหนดพิมพ์เขียวเชิงวิศวกรรมสำหรับ **8-Suite Automated QA Architecture (`tests/run_all.js`)** และ **GitHub Actions Blocking CI Pipeline** เพื่อกำจัดปรากฏการณ์ "เขียวลวงตา (False Green)" อย่างถาวร บังคับใช้เกณฑ์เชิงปริมาณที่วัดผลได้จริงทุก Commit และประกันความถูกต้องของเอนจิน 60 รัฐ, 336 เมือง, 2,550+ NPCs และ Single-File HTML (`index.html`) ในระยะยาว 10–20 ปี

## ส่วนที่ 1: การวินิจฉัยเชิงนิติวิทยาศาสตร์ — เหตุใด `tests/test_and_benchmark.js` (4,265 บรรทัด) จึงปล่อยให้ 178 P0 Bugs หลุดรอดไปได้

จากการวิเคราะห์ AST และตรวจโค้ดจริงใน `world2026_dev/tests/test_and_benchmark.js` ร่วมกับรายงาน `W4_09`, `R2W4_09`, `OV_01`, `OV_07`, `OV_08`, และ `OV_09` พบว่าชุดทดสอบเดิมมี **8 จุดบอดเชิงโครงสร้าง** ที่ทำให้รายงานผลเขียวลวงตา 466/466 แม้ระบบจริงจะพังใน Production:

### 1.1 การทดสอบแบบแยกส่วนและเรียกฟังก์ชันตายโดยตรง (Isolated Unit Calls & Force-Seed Hacks)
* **เรียก Dead Code ตรงๆ จนผ่าน 12/12 (`W4-09-01`, `test_and_benchmark.js:3602–3615`):** สายใยเชื่อมโยง V2.7.0 ทั้ง 12 สาย (`WEB_LINKS_V270`, `src/engine.js:40247–40522`) ไม่มี Call-Site ใน `stepDay()` เลย (Dead Code 100% ใน Production) แต่เทสต์ `[V2.7.0 #9]` วนลูปเรียก `Engine[lnk.functionName](w1)` โดยตรง ทำให้ผ่านทั้ง 12 ข้อ ทั้งที่ในเกมจริงไม่เคยทำงานแม้แต่วันเดียว
* **บังคับเสกเหตุการณ์และวนลูป Force-Seed (`W4-09-06`, `W4-09-07`):** ระบบ Separatism ถูกทดสอบผ่าน `Engine.spawnMovementV250(...)` ที่เสกขบวนการขึ้นมาเอง (`L1945, 2013, 2038, 3956, 3977, 3983`), รัฐประหารบังคับตั้ง `stability = 12, approval = 20, authority = 99` แล้วข้ามเวลาปลอมด้วย `w.tick += 30` (`L200–218`), และ `[V2.7.1 #12]` (`L4244–4259`) ตั้ง `score: 96` เองแล้ววนลูปเรียก `runAutonomousFullAgencyCycleV271` ตรงๆ ถึง 120 seed เพื่อบังคับให้รวมชาติติด 1 ครั้ง แทนที่จะพิสูจน์ว่าเกิดเองตามธรรมชาติใน `stepDay()`

### 1.2 ไร้การทดสอบ Live Domino Integration และการลัดวงจรข้าม `stepDay()` 67%–84% ใน Soak Test
* **10-Year Soak ปลอม (`W4-09-02`, `test_and_benchmark.js:3989–4016`):** ตัวแปร `fullStepLimit` ถูกล็อกไว้ที่ `1200` วัน (Seed 0) และ `600` วัน (Seed 1) หลังจากนั้นในวันที่ 1200–2930 / 600–2930 เทสต์ **หยุดเรียก `Engine.stepDay(wSoak)`** แล้วไปบวก `wSoak.tick++` พร้อมเรียกเพียง 6 ฟังก์ชันของ V2.5.0 ส่งผลให้เศรษฐกิจ การคลัง หนี้ สงคราม การทูต พรรคการเมือง V2.6.0 และ V2.7.0/V2.7.1 **ไม่ถูกรันเลยในปีที่ 2–10** จึงพลาด P0 Fatal Crash ที่ปีที่ 6 (`Tick 2192`, Orphan Party — `W4-06-01`), GDP โลกร่วง `-24.8%`, หนี้พุ่ง `2,654%`, และบริษัท 96.8% ยุบเหลือ 3 สาย
* **1,095-Day Determinism ปลอม (`test_and_benchmark.js:4100–4120`):** เรียก `stepDay` จริงเพียง 180 วันแรก แล้วข้าม 915 วันที่เหลือด้วย 6 ฟังก์ชัน V2.5.0
* **ไม่เคยตรวจ 6 ห่วงโซ่โดมิโนข้ามระบบ (`OV_07`):** ไม่มีเทสต์ใดตรวจสอบความเชื่อมโยงเหตุและผลแบบ End-to-End จึงพลาดที่ 25 จาก 30 ข้อต่อโดมิโน (`83.3%`) อยู่ในสถานะ `BROKEN`, `INVERTED` หรือ `DEAD-WIRED` เช่น `world.chokepoints` ค้าง `"Open"` 100%, ดอกเบี้ยหนี้หักจริง `$0`, `dump_bonds` ปั๊ม FX พุ่ง `+$5.28T`, รัฐประหารเพิ่มเสถียรภาพ `14 ➔ 45`, และแพ้สงครามแล้วคะแนนนิยมพุ่ง `94.7%`

### 1.3 ความครอบคลุมรันไทม์ฝั่ง UI และแผนที่เท่ากับ 0% (Zero UI Render Fuzzing)
* **Static String Check แทน Runtime (`W4-09-04`, `test_and_benchmark.js:4189–4207`):** ฟังก์ชันใน `src/ui.js` ทั้ง 150 ฟังก์ชัน (`12,446` บรรทัด) มี **0 ฟังก์ชันที่ถูกรันจริงในเทสต์** ชุดทดสอบตรวจแค่ `uiCode.includes('renderEditCenter')` และเช็กชื่อปุ่มต้องห้าม 39 ปุ่มแบบ Text Match
* **ปล่อย P0 UI Crash และ Observer Corruption หลุดทั้งหมด:** เทสต์จึงตรวจไม่พบ `ReferenceError: clamp is not defined` 16 จุด (`R2W3-06-01`), การพ่น `"undefined"` จาก Schema Drift 15+ ฟิลด์ในหน้าการเงินโลก/ทรัพยากร/สถาบันวิจัย (`R2W4-09-03`), `TypeError` เมื่อเรียก `generateSpecialChronicleReportV220(w, 'NEEDS_ASSESSMENT', null)` (`R2W4-09-01`), Stored XSS ผ่าน `innerHTML` (`W3-07-03`), และ **4 P0 Read-Path Corruptors** ที่เปิดดูโปรไฟล์แล้วปลดประมุข 52/60 ประเทศ, เปิดหน้าบริษัทแล้วดูดทุน `-$83.1B`, หรืออ่าน `getStateSummaryMetrics` แล้วพลังทหารนิวเคลียร์เฟ้อ `+2,500`/ครั้ง (`OV_09`)

### 1.4 ไร้การทดสอบ Permutation Neutrality และ Anti-Railroad
* **Neutrality Blind Spot (`W4-09-07`, `OV_09`):** คำว่า `neutral` ปรากฏใน `test_and_benchmark.js` เพียง **1 ครั้ง** (`L2593`: `MONARCH_NEUTRAL`) ไม่มีการสแกนจุดรั่ว `'TH'` fallback หรือ `playerStateId` 14 จุด และไม่เคยรัน A/B Array-Order Permutation Test จึงพลาดวิกฤต **Array-Order Starvation (Q1 vs Q4)** ที่ทำให้ `marriagesDom` ต่างกัน `204x`, ข่าวกำเนิดทายาทของ `TH` ครองสัดส่วน `53.3%` แล้วพลิกเป็น `0%` เมื่อกลับลำดับอาเรย์, และผู้บริจาคภัยพิบัติถูกล็อกที่ 6 รัฐแรก 100% (`R2W4-08-01..06`)

### 1.5 ไร้การทดสอบ Save/Load Divergence และ Real Legacy Migration
* **ตรวจแค่ Day 0 ไม่เคยเดินต่อหลังโหลด (`W4-09-03`, `test_and_benchmark.js:255–256, 382–386`):** ทดสอบ `serializeWorldForSave` เฉพาะบน `fresh()` Day 0 และตรวจแค่ `states.length === 60` ไม่เคยเดิน `stepDay(reloaded, 180)` เทียบกับโลกต่อเนื่อง จึงไม่รู้ว่า Save/Load ทำให้ NPC **95.7% กลายพันธุ์อุดมการณ์** และ **97.5% เปลี่ยนสายอาชีพ** (`R2W1-01-02`), `_negCacheV230` แตกเป็น Zombie Clone ทำ Timeline แยกสายทันทีที่ Tick 181 (`R2W4-07-01`), `migrateWorld` เขียนทับ 7 ระบบจน `ALLIANCE_NATO` เสียสมาชิก (`R2W4-07-02`) และพัง `TypeError` 13/29 เคส (`R2W4-07-04`), รวมถึง Save Size ทะลุ `15.7–43.7 MB` พัง `localStorage` ตั้งแต่วันที่ 0 (`OV_08`)

### 1.6 Tautological Assertions, Hardcoded Benchmarks และ Silent Catch
* **Benchmark ลวงตา (`W4-09-05`, `test_and_benchmark.js:4148–4165`):** คำนวณ `addedVsV230 = v240BaselineMsPerDay - v230BaselineMsPerDay` จากค่าคงที่ Hardcode (`3.02 <= 4.0` และ `0.18 <= 4.0` ตลอดกาล) ขณะที่ `world.metrics.tickTimesMs` จับเวลาเฉพาะ Layer 1 ซ่อนต้นทุนจริงของอีก 15 Wrapper Layers ไป `70.2%–80.7%` (`True 21.08 ms/t` vs รายงาน `3.12–8.52 ms/t`)
* **Assertions ที่เป็นจริงเสมอ (`W4-09-06`):** `ok(true)` (`L35, L194`), เงื่อนไข `|| Object.keys(wAuto.states).length >= 50` ที่ `L4241` (เป็นจริงเสมอในโลก 60 รัฐต่อให้ Proxy/Nuclear ไม่เกิดเลย), `typeof`-only checks (`L407, L421, L4186`), และ `treasuryB >= 0` เมื่อค่าถูก clamp ที่ 0
* **9 Invariants หลัก = 0–1 Mentions (`R2W4-09-08`) และ Silent `EMPTY_CATCH` 5/5 (`R2W4-09-06`):** ไม่มีการตรวจ Schema Contract, Nuclear/DEFCON, Watchlist, Arms Contracts, Research Institutes, Reserve Currency Conservation, Cross-Table Referential Integrity หรือ Edit Cascade ขณะที่ `catch (e) {}` ทั้ง 5 จุดใน `src/engine.js` กลืน Runtime Exception เงียบสนิท

### 1.7 ตารางเชื่อมโยงจุดบอด QA กับ 178 P0 Bugs ที่หลุดรอด

| จุดบอดใน `test_and_benchmark.js` | รหัส Root Cause (`OV_01`) | ตัวอย่าง P0 Bugs ที่หลุดรอดจริง | Suite ใหม่ที่ดักจับได้ 100% |
| :--- | :--- | :--- | :--- |
| เรียกฟังก์ชันตายตรงๆ ไม่ผ่าน `stepDay` | `RC-3`, `RC-9` | `WEB_LINKS_V270` 12 สาย Dead Code (`W4-09-01`), 3 Modulo Deadlocks (`R2W1-01-01`, `W1R-01-05/06`) | **Suite 2** (Live Domino) |
| ไร้ Schema Contract & Conservation Check | `RC-2`, `RC-4`, `RC-5` | Schema Drift 40+ จุด (`R2W4-09-02..05`), Orphan Party Crash Y6 (`W4-06-01`), `dump_bonds` FX Printer, `advanceNuclearProgram` `+$60B` | **Suite 1** (Schema & Conservation) |
| 0% UI Runtime & ไร้ Read-Only Check | `RC-1`, `RC-7`, `RC-8` | `clamp` crash 16 จุด, `"undefined"` ใน UI, `generateSpecialChronicleReportV220(null)` crash, 4 P0 Read-Path Corruptors (`+2,500`/read, ปลดประมุข 52/60) | **Suite 6** (Observer Read-Only Fuzz) |
| ไร้ Permutation & Organic Control Test | `RC-7`, `RC-5` | Q1/Q4 Starvation 204x (`R2W4-08-01`), `'TH'` 53.3%→0%, บังคับเปลี่ยนระบอบทุก 12 วัน (`W2-02-01`), Startup วาร์ป `$5B` | **Suite 3** (Neutrality) & **Suite 4** (Organic) |
| Save/Load แค่ Day 0 ไม่เดินต่อ | `RC-6` | NPC กลายพันธุ์ 95.7%/97.5% (`R2W1-01-02`), `_negCacheV230` Diverge Tick 181, `migrateWorld` พัง 13/29 เคส, Save `15.7–43.7 MB` | **Suite 5** (Save/Load Determinism) |
| Soak ข้าม `stepDay` 67%–84% & Hardcode Bench | `RC-6`, `RC-9` | True Latency `21.08 ms/t` (Spike `643 ms`), Heap `975 MB`, GDP `-24.8%`, บริษัท 96.8% เหลือ 3 สาย | **Suite 7** (10–20y Soak & Perf) |
| ไร้ Build Parity & Static Hygiene Gate | `RC-8`, `RC-9` | `index.html` หลุดซิงก์, `#btnToggleAiTop` orphaned ID, `promoteNPC` duplicate export, `EMPTY_CATCH` 5/5, เขียนทับ `benchmark_results.json` | **Suite 8** (Build Parity & Hygiene) |

## ส่วนที่ 2: สถาปัตยกรรมชุดทดสอบอัตโนมัติ 8-Suite (`tests/run_all.js`)

### 2.1 โครงสร้างไดเรกทอรีและมาตรฐาน Test Runner

แทนการยัดเทสต์ทุกอย่างไว้ในไฟล์เดี่ยว 4,265 บรรทัด ให้จัดโครงสร้าง `tests/` แบบ Modular Zero-Side-Effect โดย `tests/run_all.js` เป็น Orchestrator กลางเพียงตัวเดียว:

```text
tests/
├── run_all.js                          # CLI Orchestrator (8 Suites, Exit Codes, JSON Report)
├── lib/
│   ├── harness.js                      # Assertions (ห้ามมี ok(true)), DeepFreeze, CanonicalHash, Timer
│   ├── schema_registry.js              # Canonical Field Contracts (Engine + UI)
│   └── dom_sandbox.js                  # jsdom + Playwright Bridge สำหรับ Suite 6
├── fixtures/
│   ├── legacy_v1_6_minimal.json        # Real Legacy Save Fixture (ไม่มี companies/v2.x)
│   ├── legacy_v2_0_sample.json         # Real Legacy Save Fixture v2.0
│   ├── legacy_v2_6_sample.json         # Real Legacy Save Fixture v2.6
│   └── torture_payloads.json           # 29 Corrupted / Partial Save Payloads (R2W4-07-04)
├── suites/
│   ├── 01_schema_conservation.js       # Suite 1: Schema, FK Integrity & Conservation
│   ├── 02_live_domino.js               # Suite 2: 6 Master Domino Chains (180–365 ticks)
│   ├── 03_neutrality_permutation.js    # Suite 3: Zero 'TH' Bias & Shuffled Q1–Q4 Symmetry
│   ├── 04_organic_emergence.js         # Suite 4: Anti-Railroad, Peaceful vs Pressured Worlds
│   ├── 05_saveload_determinism.js      # Suite 5: Bit-Exact Save/Load + migrateWorld Torture
│   ├── 06_observer_readonly_fuzz.js    # Suite 6: Pure Observer Freeze + UI Fuzz + XSS
│   ├── 07_soak_perf_gate.js            # Suite 7: 10–20y Multi-Seed Soak, Perf & Heap Gate
│   └── 08_build_parity.js              # Suite 8: src/ <-> index.html Parity & Static Hygiene
└── legacy_regression.js                # (Optional) ชุด Regression เดิมที่ตัด Tautology/Shortcut ออกแล้ว
```

**ข้อกำหนดการทำงานของ `tests/run_all.js`:**
* **CLI Flags:**
  * `node --expose-gc tests/run_all.js --mode=pr` (รันครบ 8 Suites โดย Suite 3 ใช้ 1 ปี × 3 Permutations และ Suite 7 ใช้ 3 ปี × 3 Seeds — เป้าหมายเวลา `< 4 นาที`)
  * `node --expose-gc tests/run_all.js --mode=full` (โหมด Nightly/Release: Suite 3 เต็ม 3 ปี × 5 Permutations และ Suite 7 เต็ม 10–20 ปี × 5 Seeds)
  * `--suite=1,2,6` (เลือกรันเฉพาะ Suite), `--json-out=artifacts/qa_report.json` (เขียนรายงานเฉพาะเมื่อระบุ Flag เท่านั้น — ห้ามเขียนทับไฟล์ใน Repo อัตโนมัติ)
* **Strict Harness Rules (`tests/lib/harness.js`):**
  * ห้ามมี `ok(true, ...)` หรือ `assert(cond || true)` — ตัว runner ต้องตรวจ static ว่าทุก assertion มี predicate จริง
  * ฟังก์ชัน `stepFull(world, days, rng)` ต้องเรียก `Engine.stepDay(world, rng)` ครบทุกวันโดยห้ามมีทางลัดข้าม tick
  * จับเวลา **Outer Wall-Clock Latency** ด้วย `performance.now()` รอบนอก `Engine.stepDay()` โดยตรง ไม่เชื่อ `world.metrics.tickTimesMs`
  * Exit Code `0` เฉพาะเมื่อทุก Suite ที่รันผ่าน `100%` และไม่มี uncaught exception หรือ unhandled rejection; Exit Code `1` เมื่อ Assertion fail; Exit Code `2` เมื่อ Environment/Fixture error

### 2.2 Suite 1: Schema & Conservation Invariant Validator (`tests/suites/01_schema_conservation.js`)

**เป้าหมาย:** ดักจับ `RC-2` (Schema Drift 40+ จุด), `RC-4` (Orphaned Foreign Keys & Dual-Office Split-Brain), และ `RC-5` (Falsy-Zero, Magic Spawns, Conservation Violations) ตั้งแต่ Tick 0 ถึง Tick 365

**รายการตรวจสอบบังคับ (Automated Assertions):**
1. **Recursive Finite Number Walk (Zero `NaN`/`Infinity`):**
   * เดิน DFS ทั่วทั้ง Object Graph ของ `world` ที่ Tick `0`, `90`, `180`, `365` (ป้องกัน cycle ด้วย `WeakSet`)
   * ยืนยันทุกค่าที่เป็น `typeof v === 'number'` ต้องผ่าน `Number.isFinite(v) === true` (0 `NaN`, 0 `Infinity`, 0 `-Infinity`)
   * ยืนยัน Bounds ของตัวแปรหลัก: `stability`, `approval`, `unrest`, `resentment`, `assimilation`, `readiness` ∈ `[0, 100]`; `popM > 0`, `gdpB > 0`, `warheads >= 0`, `defcon` ∈ `[1, 5]`
2. **Cross-Version Canonical Schema Contract Check:**
   * ตรวจสอบ Runtime Object ของ `world` ที่ Day 0 และ Day 180 ว่าคีย์ Canonical มีอยู่จริงและชนิดข้อมูลถูกต้อง:
     * `st.legislationV230.enactedLaws` (Array) — และยืนยันด้วย AST scan ใน `src/engine.js` & `src/ui.js` ว่ามี 0 การอ้างอิงฟิลด์ผี (`enacted`, `d.type`, `sr.food`, `mr.overall`, `internallyDisplacedM`, `founder.cityId`, `h.headId`, `f.otherHouseId`, `cb.currencyStrengthIndex`, `cb.goldReservesTons`, `sd.bondYield10YPct`, `ri.prestige`, `ri.researchOutput`, `st.nuclear.programStage`, `'political_partner'`)
   * ตรวจ `w.status` ของทุกสงครามต้องเป็น `'War'` หรือ `'Ended'` เท่านั้น (Case-Sensitive)
3. **Cross-Table Referential Integrity (Zero Orphaned IDs & Zero Dual-Office):**
   * ทุก `city.stateId` ต้องมีอยู่ใน `world.states` และรัฐอธิปไตยทุกแห่งต้องมีเมืองอย่างน้อย 1 เมือง + มี `isCapital === true` พอดี 1 เมือง
   * ทุก `party` ที่ `status !== 'DISSOLVED'` ต้องมี `world.states[party.stateId]` อยู่จริง (`0 Orphan Parties` — ป้องกัน Crash ปีที่ 6) และ `party.leaderId` ต้องชี้ไปที่ NPC ที่มีชีวิต ไม่ติดคุก และ `npc.stateId === party.stateId`
   * ทุก `house.headOfHouseId`, `company.founderId/ceoId`, `npc.homeCityId` ต้องชี้ไปที่ Entity ที่มีอยู่จริง
   * **Zero Dual-Office Split-Brain:** ห้าม NPC 1 คนถือตำแหน่งระดับสูง (`HEAD_OF_STATE`, `HEAD_OF_GOV`, `DEFENSE_MINISTER`, `FINANCE_MINISTER`, `FOREIGN_MINISTER`) เกิน 1 ตำแหน่ง หรือเป็นประมุขพร้อมกัน 2 รัฐ และ `st.positions.HEAD_OF_STATE` ต้องตรงกับ `npc.role` 100%
   * **Parliament Seat Normalization:** ในทุกรัฐที่มีสภา ผลรวมที่นั่งพรรคทั้งหมดต้องเท่ากับ `parliament.totalSeats` (คลาดเคลื่อน `<= 1` ที่นั่งจากการปัดเศษ) และผลรวม `voteShare` ∈ `[99.5, 100.5]`
4. **Fiscal, Reserve Currency & Population Conservation Laws:**
   * **Reserve Currency Conservation:** ผลรวมค่าใน `world.globalFinancialSystem.reserveCurrencyShares` ต้องอยู่ในช่วง `[99.5, 100.5]` ที่ Tick 0, 180, 365
   * **Zero Nuclear Magic Money:** ทดสอบเรียก `advanceNuclearProgram` บนรัฐที่ `treasuryB = 10` (`< cost`) ต้องปฏิเสธหรือเพิ่ม `sovereignDebt.totalDebtB` เท่ากับส่วนต่างที่กู้จริง — ห้าม `treasuryB` เพิ่มสุทธิโดยหนี้ไม่เพิ่ม (`R2W4-08-07`)
   * **Zero Falsy-Zero Resurrection:** ตั้ง `st.treasuryB = 0` แล้วเดิน `stepDay` 5 วัน ต้องไม่เด้งกลับเป็น `50` หรือ `100` จาก `treasuryB || 50` (`R2W1-03-01`)
   * **Population Conservation:** ผลรวม `city.popM` + `hostedRefugeesM` + `displacedInternalM` ก่อนและหลังเหตุการณ์ภัยพิบัติ/สงคราม (หักลบยอดผู้เสียชีวิตที่บันทึกจริงและอัตราเกิดตามธรรมชาติ) ต้องคลาดเคลื่อนไม่เกิน `±0.5%` (ห้ามผู้พลัดถิ่นหาย 55% หรือชุบชีวิตคนตาย)

```js
// ตัวอย่างโครงสร้าง Assertion ใน 01_schema_conservation.js
function assertZeroSchemaDriftAST(engineSrc, uiSrc) {
  const forbiddenEngineReads = [
    /\bleg\.enacted\b(?!Laws)/, /\bd\.type\b(?!Id)/, /\bsr\.food\b(?!Grain)/,
    /\bmr\.overall\b(?!Score)/, /\binternallyDisplacedM\b/, /\bfounder\.cityId\b/,
    /\bf\.otherHouseId\b/, /\bh\?\.headId\b/, /\bprogramStage\b/, /'political_partner'/
  ];
  const forbiddenUiReads = [
    /\bcurrencyStrengthIndex\b/, /\bgoldReservesTons\b/, /\bbondYield10YPct\b/,
    /\bdomesticHeldB\b/, /\bforeignHeldB\b/, /\bunderSpeculativeAttack\b(?!By)/,
    /\bglobalFinancialVolatility\b/, /\bforeignFundingB\b/, /\bri\.prestige\b/, /\bri\.researchOutput\b/
  ];
  // Assert zero matches for every pattern
}
```

### 2.3 Suite 2: Live Domino Integration Suite (`tests/suites/02_live_domino.js`)

**เป้าหมาย:** พิสูจน์ว่าทั้ง **6 Master Domino Chains** จาก `OV_07` และ **12 สายใย `WEB_LINKS_V270`** ทำงานจริงผ่าน `Engine.stepDay()` ตลอด 180–365 ticks โดย **ห้ามเรียก `Engine[lnk.functionName]` ตรง**

| Chain | การตั้งค่าฉากทดสอบ (Scenario Setup) | ระยะเวลา (`stepDay`) | เกณฑ์ผ่านแบบ Live Assertions (Pass Gate) |
| :---: | :--- | :---: | :--- |
| **Chain 1** | `War ➔ Chokepoints ➔ Inflation ➔ Politics`: เปิดสงครามจริงในอ่าวเปอร์เซีย (`IR` vs `AE`/`SA`) และยุโรป (`RU` vs `DE`) ผ่าน API การทูตมาตรฐาน | `365 ticks` | 1) `CHK_HORMUZ.status !== 'Open'` (และเจ้าของไม่ใช่ `'ME'`)<br>2) `world.globalMarket.oilPriceIndex` สูงกว่า Control World ที่ไม่มีสงคราม `>= +10%`<br>3) รัฐที่เสียเมืองและมี `casualtiesTotal > 0` มี `approval` และคะแนนเลือกตั้งพรรครัฐบาล *ลดลง* เทียบ Control World (ห้ามพุ่ง 94%)<br>4) ผู้ยึดเมืองไม่รวยขึ้นแบบ Inverted (`gdpDiff` หักความเสียหายสงคราม)<br>5) `camp.troops` ลดลงสอดคล้องกับความสูญเสียจริง (ไม่ใช่ Phantom Attrition) และหลัง `endWarPeace` `warExhaustion` ค่อยๆ ลดลง (ไม่ล้างเป็น `0` ใน 1 วัน) |
| **Chain 2** | `Sanctions ➔ Debt ➔ FX ➔ Coup`: รัฐเป้าหมายถูกคว่ำบาตร Level 5 จาก 3 มหาอำนาจ + ตั้งหนี้เริ่มต้น `220% GDP` และเงินเฟ้อสูง | `365 ticks` | 1) `fxReservesB` ของเหยื่อคว่ำบาตรต้อง *ลดลง* หรือคงที่ (ห้าม `dump_bonds` ปั๊ม FX พุ่ง `> 1.5x` แบบ `JP +$5.28T`)<br>2) `annualDebtServiceB` ถูกหักออกจาก `treasuryB` จริงทุกเดือน และตั้ง `inDebtCrisis = true` เมื่อเข้าเกณฑ์ `SD`<br>3) `pp.economicPressure` เพิ่มขึ้นเมื่อเงินเฟ้อ `> 15%` หรือ FX อ่อนค่าหนัก<br>4) เมื่อเกิดรัฐประหาร (หรือทดสอบ `triggerMilitaryCoup` บนรัฐ `stability=18, approval=20`) ค่า `stability` และ `approval` ต้อง *ลดลงหรือทรงตัวต่ำ* (ห้าม Sign Inversion ดีดขึ้นเป็น `45`/`42`)<br>5) คู่ค้าหลักของเหยื่อคว่ำบาตรได้รับผล Trade Contagion (`gdpDiff < 0` ไม่ใช่ `0.000%`) |
| **Chain 3** | `Death/Scandal/Defection ➔ Succession ➔ Shares & WEB_LINKS_V270`: รันโลกปกติ + จำลองการตายของกษัตริย์/ผู้ก่อตั้งบริษัท และการแปรพักตร์ของรัฐมนตรี | `365 ticks` | 1) **12/12 `WEB_LINKS_V270` Alive Naturally:** หลังเดิน `stepDay` 365 วัน `world.entrepreneurV270.linkFires[id] > 0` อย่างน้อย `10/12` สาย (และครบ `12/12` เมื่อรวมฉากสงคราม/ข่าวฉาว) โดยไม่ได้เรียก `applyLink*V270` ตรงแม้แต่ครั้งเดียว<br>2) หุ้นของผู้ก่อตั้งที่ตายถูกโอนให้ทายาทโดยไม่ค้าง ID คนตายและไม่มีแถวผู้ถือหุ้นซ้ำซ้อน<br>3) ผู้แปรพักตร์ถูกล้างออกจาก `st.positions`, `party.leaderId`, `house.headOfHouseId` ครบ 6 ระบบและไม่ถูกซิงก์กลับเป็นผู้นำฝ่ายค้านรัฐเดิม<br>4) เยาวชน `youthV270` ที่โตเป็น NPC ยังคง `kinV250.fatherId` ตรงตามสายเลือด (ไม่ใช่ `parents.fatherId`) |
| **Chain 4** | `Separatism/Unification ➔ Map/Wars/Graph`: ทดสอบ 2 ฉาก: (A) รัฐเอกราชใหม่จาก `executeClusterIndependenceV250` (3 เมือง) และ (B) รวมชาติ `executeStateUnification(w, 'DE', 'FR')` ขณะ `FR` มีสงครามและหนี้ | `180–365 ticks` | 1) **ฉาก A:** เมืองร่วมก่อตั้งทั้ง 3 เมืองมี `originalOwnerId === newState.id` และ `isOccupied === false`, `occupationCostB === 0`, บริษัทในเมืองถูกโอนให้รัฐใหม่ และ `geoGroupId` ยังคงอยู่ในแผนที่<br>2) **ฉาก B:** หนี้สาธารณะของ `FR` ถูกโอนเข้า `DE` (ไม่หาย `$4.6T`), สงครามของ `FR` ถูกโอนหรือปิดอย่างถูกต้อง (0 Dangling `'FR'` ใน `theaterCommands`, `battles`, `spyNetworks`, `sanctionedBy`, `alliances`, `refugeeFlows`), ที่นั่งสภา `DE` Normalize เท่ากับ `totalSeats`, และเยาวชนของ `FR` ถูกโอน `stateId` |
| **Chain 5** | `God-Sandbox Edits ➔ AI Threat Response`: แก้ไขผ่าน Safe Mutator: (A) เพิ่ม `500` หัวรบนิวเคลียร์ + `$5T` ให้รัฐเล็ก (`IQ`), (B) พลิก `DE` เป็น `Military_Junta`, (C) สร้างพันธมิตร `'Collective Defense'` | `180–365 ticks` | 1) **ฉาก A:** ภายใน 60 ticks เพื่อนบ้านและมหาอำนาจมี `threatPerception` เพิ่มขึ้นชัดเจน, คะแนนความสัมพันธ์ลดลง (`delta < -5` ไม่ใช่ `0.00`), และเกิดการตอบโต้ทางการทูต/คว่ำบาตร/Counter-Coalition<br>2) **ฉาก B:** พันธมิตรประชาธิปไตยตอบสนองต่อการพลิกเป็นเผด็จการ (`NATO`/`EU` ลดความสัมพันธ์หรือขับออก) และ `st.playerEdited` ไม่แช่แข็ง `economicPressure`/`militaryLoyalty` ตลอดไป<br>3) **ฉาก C:** พันธมิตรที่สร้างมีชนิดเป็น Defense Pact จริงและช่วยรบเมื่อพันธมิตรถูกโจมตี (ตรวจจับ typo `'Collective Defence'`) |
| **Chain 6** | `Disasters ➔ Refugees ➔ Host Economy/Politics`: กระตุ้นภัยพิบัติระดับ 4–5 และโรคระบาดบนรัฐต้นทาง | `180–365 ticks` | 1) `computeStateNeedsV270` เพิ่มคะแนนความต้องการ `FOOD`/`HEALTH`/`HOUSING` จริง (ตรวจจับ Schema Drift `d.typeId`)<br>2) เงินกู้ภัยพิบัติ (`isLoan`) เพิ่ม `treasuryB` ของผู้รับจริง (ไม่ใช่ `$0`) และคู่สงครามไม่ส่งเงินช่วยกัน<br>3) วัคซีนโรคระบาดพัฒนาถึง `100%` ได้จริงภายในรอบการระบาด<br>4) รัฐเจ้าภาพที่รับผู้ลี้ภัยไม่เกิด Infinite Compound GDP Printer และเมื่อรับผู้ลี้ภัยจำนวนมาก ค่า `xenophobia`/แรงกดดันการเมืองเปลี่ยนจริงแม้ `chronicle.length === 480` |

### 2.4 Suite 3: Strict Neutrality Permutation Suite (`tests/suites/03_neutrality_permutation.js`)

**เป้าหมาย:** บังคับใช้ **เสาหลักที่ 1 (100% Strict Neutrality)** จาก `OV_09` — ยืนยันว่าไม่มี Protagonist Bias, ไม่มี `'TH'` Hardcode, ไม่มี Hardcoded Superpower Cartels และไม่มี Array-Order Starvation (Q1 vs Q4)

**รายการตรวจสอบบังคับ:**
1. **Static Neutrality & Anti-Protagonist AST Scan:**
   * สแกน `src/engine.js` (ยกเว้นส่วนตารางข้อมูลภูมิศาสตร์ตั้งต้นปี 2026 และ Localization ภาษาไทย):
     * **0 matches** ของ `playerStateId` bypass (`!world.aiSandbox && st.id === world.playerStateId`)
     * **0 matches** ของ `a === 'TH' || b === 'TH'` หรือ fallback `|| 'TH'` / `world.states.TH` ในตรรกะ Runtime (เช่น `resolveActorForChronicleV270`, `applyLinkNeedsCareerWeightsV270`, `generateSpecialChronicleReportV220`)
     * **0 matches** ของ Hardcoded Superpower Cartels (`['US', 'CN', 'DE', 'FR', 'RU', 'KR']`, `st.id !== 'US' && st.id !== 'CN'`, `'EU'` ใน nuclear sanctions, `st.id === 'CN' || st.id === 'VN'` ใน party system)
   * สแกน `src/ui.js` & `index.html`:
     * **0 matches** ของ `currentEntityUri: 'state:TH'`, `dossierStateId: 'TH'`, `selectedEditStateId: 'TH'`, `Chakri-Vanguard`, `members: ['TH', 'US']`, `ASEAN_TH`, หรือ Boot Camera Hijack ซูม `'ASIA'`
     * `world.watchlist`, `world.watchlistItems`, `world.trackedEntities` ที่ Tick 0 ต้องว่าง (`length === 0`)
2. **Global Null-State Actor Neutrality Probe:**
   * เรียก `resolveActorForChronicleV270(world, { stateId: null, category: 'Economy' })` ต้องคืน `null` หรือ non-state actor — **ห้าม**คืน NPC ของ `'TH'` (`R2W4-08-06`)
3. **Multi-Seed Array-Order Permutation Symmetry Test:**
   * สำหรับแต่ละ Seed (PR Mode: 3 Seeds × 365 ticks; Full Mode: 3 Seeds × 1,095 ticks) สร้างโลก 3 รูปแบบ:
     * **Order A (Original):** ลำดับคีย์ `world.states` เดิม (`Q1` = ดัชนี `0..14`, `Q4` = ดัชนี `45..59`)
     * **Order B (Reversed):** สลับลำดับคีย์ `world.states` กลับหลังมาหน้า (`NZ` อยู่ดัชนี 0, `TH` อยู่ดัชนี 59)
     * **Order C (Seeded Fisher-Yates Permuted):** สุ่มลำดับคีย์ทั้งหมด
   * วัด 9 ตัวชี้วัดที่เคยเกิด Starvation (`marriagesDom`, `marriagesCross`, `debuts`, `birthChronicles`, `companiesY1`, `referendums`, `lifePath`, `warsDeclared`, `disasterAidCount`) แบ่งตาม Quartile ของ *ตำแหน่งในอาเรย์* (Index Q1 vs Index Q4):
     * **Gate 3.1 (Quartile Ratio Gate):** อัตราส่วน `IndexQ1 / IndexQ4` ในทุกตัวชี้วัดที่มีจำนวนเหตุการณ์รวม `>= 20` ต้องอยู่ในช่วง **`[0.70, 1.40]`** (โหมด Full 3 ปี: **`[0.75, 1.35]`**)
     * **Gate 3.2 (Rank Correlation Gate):** ค่าสหสัมพันธ์อันดับ `|Spearman ρ(arrayIndex, metricCount)| < 0.25` (จากเดิม `-0.810` ถึง `-0.853`)
     * **Gate 3.3 (Position Invariance Gate):** ผลลัพธ์ของรัฐ `'TH'` ใน Order A เทียบกับ Order B (เมื่อจัดกลุ่มตาม `stateId` เดิม) ต้องไม่เปลี่ยนแปลงอย่างสุดโต่ง (เช่น ห้าม `birthChronicles` ของ `'TH'` พลิกจาก `53.3% → 0%`)
     * **Gate 3.4 (Disaster Aid Regionality):** จำลองแผ่นดินไหวใน `PE` (เปรู) 10 รอบ ผู้บริจาคต้องกระจายตามภูมิภาค/ความสัมพันธ์/คลังจริง ห้าม 6 รัฐแรกของอ็อบเจกต์ (`TH, US, CN, JP, RU, IN`) กินรวบ `> 50%`

### 2.5 Suite 4: Organic Emergence & Anti-Railroad Suite (`tests/suites/04_organic_emergence.js`)

**เป้าหมาย:** บังคับใช้ **เสาหลักที่ 2 (100% Organic & Natural Emergence)** จาก `OV_09` — ยืนยันว่าเหตุการณ์เกิดจากเงื่อนไขโลกจริง ไม่ใช่ตัวจับเวลาบังคับ ลอตเตอรี่สุ่ม หรือ Magic Spawns

**รายการตรวจสอบบังคับ:**
1. **Zero Day-0 Scripted Seeding:**
   * ที่ Tick 0 หลัง `createInitialWorld(seed)`: ต้องไม่มีการยัดกฎหมายบังคับ 4 ฉบับ (`US/CN/TH/RU`), ไม่มีการยัดปฏิบัติการสายลับตายตัว 5 คู่ (`US->CN`, `TH->MM` ฯลฯ), และไม่มียัดข่าวไทย 3/6 ฉบับลง `world.chronicle`
2. **Peaceful World Stays Peaceful (Anti-Railroad Control):**
   * สร้างโลกควบคุมที่ตั้งค่า `stability = 88`, `approval = 82`, `inflation = 2.0`, `unrest = 5`, และปรับความสัมพันธ์ทุกคู่เป็น `Peace (score = 75)` จากนั้นเดิน `Engine.stepDay()` นาน **365 ticks**
   * **Assertions:**
     * **0 Forced Regime Changes:** รัฐที่มี `stability >= 75` ต้องไม่ถูกสุ่มเปลี่ยนระบอบทุก 12 วัน (`W2-02-01`)
     * **0 Spontaneous Coups:** ห้ามเกิดรัฐประหารในรัฐที่ `stability >= 70`
     * **Low/Zero Unprovoked Wars:** จำนวนสงครามที่ปะทุขึ้นในโลกสันติภาพสมบูรณ์ต้อง `<= 1` ตลอดทั้งปี
     * **Zero `{ forced: true }` Bypass:** ไม่มีบริษัทเกิดใหม่ในตลาดที่ `unmetPct < 15` จากการบังคับ `{ force: true }`
3. **Pressured World Erupts Naturally (Organic Sensitivity):**
   * สร้างโลกกดดันบนกลุ่มรัฐตัวอย่าง (ตั้ง `inflation = 32%`, `stability = 22`, `approval = 18`, `city.unrest = 65`, `city.resentment = 55`, และคู่ขัดแย้งชายแดน `Hostile (score = 8)`) โดย **ไม่เรียกฟังก์ชัน spawn ใดๆ** แล้วเดิน `Engine.stepDay()` **365 ticks**
   * **Assertions:**
     * เกิดเหตุการณ์ตอบสนองตามธรรมชาติครบอย่างน้อย 4 ประเภท: (ก) สงครามหรือการปะทะชายแดน, (ข) ขบวนการแยกดินแดนหรือประท้วงใหญ่ในเมืองที่ `resentment` สูง (ตรวจจับแก้ `R2W2-07-01`), (ค) รัฐประหารหรือการเปลี่ยนรัฐบาลผ่านสภา/เลือกตั้ง, (ง) การปรับนโยบายธนาคารกลาง/คลังเพื่อรับมือวิกฤต
4. **Anti-Magic-Spawn & Anti-Rubber-Band Checks:**
   * **No Startup Teleport:** ติดตามบริษัทเกิดใหม่ (`initialCapital < $1B`) ตลอด 30 วันแรก ทุนต้องเติบโตตามรายได้/การระดมทุนจริง ห้ามวาร์ปเป็น `$5.00B` ใน 15 วัน (`R2W2-10-01`)
   * **No Resource Rubber-Band:** เมื่อรัฐถูกยึดเมืองที่มีบ่อน้ำมัน/โรงงานชิป ค่า `sr.oil`/`sr.semiconductors` ต้องลดลงและคงระดับต่ำหลังผ่านไป 60 วัน (ห้ามถูกดึงกลับหา `STRATEGIC_RESOURCE_PROFILES` ทีละ 20% ทุก 20 วัน)
   * **Judicial Acquittal Non-Zero:** รันคดีอื้อฉาว 30 คดีในระบอบศาลอิสระ อัตราการยกฟ้อง (`ACQUITTED`) ต้อง `> 0%` (แก้ `R2W2-09-02` ที่เคยเป็น `0.0%` ทั่วโลก)

### 2.6 Suite 5: Lossless Save/Load & Determinism Suite (`tests/suites/05_saveload_determinism.js`)

**เป้าหมาย:** แก้ปัญหา `RC-6` (`OV_08`) — พิสูจน์ว่า Save → JSON/Gzip Round-Trip → `migrateWorld` → เดินต่อ 180 วัน ให้ผลลัพธ์ **Bit-Exact 100%** กับการเดินต่อเนื่อง และ `migrateWorld` รอดทุก Legacy/Torture Payload

**รายการตรวจสอบบังคับ:**
1. **Split-Timeline Bit-Exact Save/Load Determinism (3 Seeds: `202611717`, `0`, `'WORLD_SEED_ALPHA'`):**
   * *หมายเหตุ:* การรวม `seed = 0` และ `'WORLD_SEED_ALPHA'` เป็นการดักจับบั๊ก `(world.seed || 2026)` และ `'abc' >>> 0 === 0` (`R2W4-07-06`, `R2W1-01-05`) โดยตรง
   * **Branch A (Continuous):** `createInitialWorld(seed)` → `stepFull(wA, 360)`
   * **Branch B (Round-Trip at Tick 180):**
     1. `createInitialWorld(seed)` → `stepFull(wB, 180)`
     2. `raw = Engine.serializeWorldForSave(wB)` (วัดเวลา Serialize ต้อง `< 150 ms`)
     3. `gz = zlib.gzipSync(Buffer.from(raw, 'utf8'))` (วัดขนาด `gz.length < 3.0 * 1024 * 1024`)
     4. `reloaded = JSON.parse(zlib.gunzipSync(gz).toString('utf8'))`
     5. `Engine.migrateWorld(reloaded)`
     6. ตรวจสอบ Post-Load Integrity ทันทีที่ Tick 180:
        * **0% NPC Ideology/Track/Competence Mutation** เทียบกับ `wB` ก่อนเซฟ (จากเดิม 95.7% / 97.5%)
        * `Object.keys(reloaded.dynasties).length === Object.keys(wB.dynasties).length`
        * **Zero De-Aliasing:** `reloaded.states[id].resources === reloaded.states[id].resources12` ครบ 60/60 รัฐ, ไม่มี Object NPC เต็มก้อนฝังใน `_negCacheV230`, ไม่มี `_in*` reentrancy flags ค้าง `true`
        * **Zero Wall-Clock Leak:** `reloaded` ต้องไม่มีค่า `performance.now()` หรือ `Date.now()` ปะปนใน State
     7. `stepFull(reloaded, 180)` (รวมเป็น Tick 360)
   * **Final Bit-Exact Assertion:** `canonicalHash(stripExternalProfiler(wA)) === canonicalHash(stripExternalProfiler(reloaded))` — หากไม่ตรง ให้พิมพ์ First-Divergence JSON Path (เช่น `states.DE.treasuryB` หรือ `npcs.NPC_1020.memories`) พร้อมค่า Diff ทันที
2. **`migrateWorld` Idempotency & Zero-Overwrite Gate:**
   * บนโลก v2.8+/v3.0 ที่เดินไปแล้ว 180 วัน:
     * `h0 = canonicalHash(w)` → `Engine.migrateWorld(w)` → `h1 = canonicalHash(w)` → `Engine.migrateWorld(w)` → `h2 = canonicalHash(w)`
     * ยืนยัน `h0 === h1 === h2` (ไม่เขียนทับ `realInfluence`, `armies`, `strategicResources`, `ALLIANCE_NATO`, `politicalPartner` แม้แต่ 1 ฟิลด์)
3. **Legacy Fixtures & 29-Case Torture Matrix (`R2W4-07-04`, `W4-07-04`):**
   * โหลด `legacy_v1_6_minimal.json`, `legacy_v2_0_sample.json`, `legacy_v2_6_sample.json` และ 29 Corrupted/Partial Payloads (เช่น `partyV260: {}`, `summitV230: {}`, missing `companies`/`cities`/`camps`/`carriers`/`npcs`/`wars`/`metrics`, `tick: NaN`, `gdpB: NaN`, `null` array entries)
   * เรียก `Engine.migrateWorld(payload)` ตามด้วย `stepFull(payload, 30)`
   * **Gate:** **0 `TypeError`**, **0 `NaN`/`Infinity`** หลัง Migration

### 2.7 Suite 6: Pure-Observer Read-Only Fuzz Suite (`tests/suites/06_observer_readonly_fuzz.js`)

**เป้าหมาย:** บังคับใช้ **เสาหลักที่ 3 (Pure Observer + Safe God-Sandbox)** จาก `OV_09` และแก้จุดบอด 0% UI Coverage (`W4-09-04`, `R2W4-09-01`, `R2W4-09-03`)

**รายการตรวจสอบบังคับ:**
1. **Frozen Snapshot Read-Only Guard (`Object.freeze` Deep Proxy + Hash Diff):**
   * เตรียมโลกที่เดินไปแล้ว 180 วัน (`w180`), สร้าง `beforeHash = canonicalHash(w180)` และครอบด้วย Deep Read-Only Proxy (ที่ throw `MutationViolationError(path)` ทันทีหากมีการ write/delete property ใดๆ บน `world` หรือขยับ RNG seed)
   * **Engine Read APIs Sweep:** เรียกทุกฟังก์ชันอ่านข้อมูลบน Frozen World:
     * `getStateSummaryMetrics(w, id)` ซ้ำ 20 ครั้งบน `US`, `CN`, `RU` (ตรวจจับ `+2,500`/read — `R2W4-10-01`)
     * `resolveEntity(w, uri)` และ `getEntityBreadcrumbs(w, uri)` ครบทุก 28 Entity Types (`world`, `state`, `city`, `person`, `army`, `camp`, `ship`, `carrier`, `war`, `alliance`, `company`, `party`, `house`, `movement`, `disaster`, `scandal` ฯลฯ)
     * `searchAllEntities(w, 'a')`, `getTopNeedsV270(w, id)`, `getInfluenceSummaryV260(w, id)`, `getLineOfSuccessionV250(w, id)`
     * `generateSpecialChronicleReportV220(w, 'NEEDS_ASSESSMENT', null)` และ `'state:US'` (ต้องไม่โยน `TypeError`, คืน `{ ok: true, entry, deepReport }` และไม่ mutate `world.chronicle` หากเป็นโหมด preview)
   * **UI Renderers Sweep (`jsdom` ใน PR Gate + Headless Chromium ใน Full Gate):**
     * โหลด `index.html` จริง, ผูก `w180` แบบ Frozen Proxy, แล้วเรียกทุกหน้าจอและแท็บ:
       * `renderAll()`, `renderTopBar()`, `renderTacticalMap()` (ทุก Map Overlay Layer)
       * `renderDedicatedEntityPage()` ครบ 28 ประเภท (รวม `company` 10 ครั้งติดกัน — จับ `enrichCompaniesConnectionV200` `-$83.1B`)
       * `renderNpcProfileTabsV270()` บนประมุขรัฐครบทั้ง 60 ประเทศ (จับการปลดประมุข 52/60 ประเทศ — `R2W3-03-01`)
       * `renderObserverHub()`, `renderChronicleView()`, `openV230SyntheticDeepModal()`, `renderEditCenter()` ทุกซับแท็บ
   * **Hard Assertions หลัง Sweep ทั้งหมด:**
     * **0 State Mutations** (`canonicalHash(w180) === beforeHash` และ 0 `MutationViolationError`)
     * **0 RNG Consumption** (สถานะ PRNG ไม่ขยับ)
     * **0 Uncaught `TypeError` / `ReferenceError`** (จับ `clamp is not defined` 16 จุด และ 4-Phase Battle Crash)
     * **0 Broken Template Strings ใน DOM & Chronicle:** Regex Scan `document.body.innerHTML` และข้อความ Chronicle ทั้งหมดต้องมี **0 matches** ของ `\bundefined\b`, `\bNaN\b`, `\[object Object\]`, `\$undefinedB`, `undefinedt`, `undefined%`
2. **God-Sandbox Input Fuzzing & Stored XSS Security Probe:**
   * ยิง Fuzz Vector `[NaN, Infinity, -Infinity, '1e309', -999999, 0, '', null, '"><img src=x onerror=alert(1)>', '<script>window.__xss=1</script>']` เข้าทุก Edit API (`applyPlayerEditCascade`, `createCustomCity`, Edit State/City/NPC/Camp/Army/Alliance)
   * **Assertions:**
     * ไม่มี `NaN`/`Infinity`/String Concatenation (`"50018000"`) รั่วเข้า `world`
     * การส่งค่า `0` สำหรับ `stability`, `readiness`, `treasuryB`, `informantsCount` ต้องได้ค่า `0` จริง (ไม่ติด Falsy-Zero)
     * หลัง Render DOM ต้องไม่มี `<script>` หรือ attribute `onerror=` ที่ไม่ได้ escape (`window.__xss === undefined`)
3. **Pure Observer Boundary & Event Listener Leak Check:**
   * ตรวจ DOM จริงว่ามี **0 ปุ่มสั่งการต้องห้าม** และ **0 Dead Forms** (เช่น `#rdState`, `selRegimeTargetState` ที่ไม่มี listener)
   * เปิด/ปิด `openFamilyTreeModalV250` และสลับตัวกรอง Chronicle ซ้ำ 10 รอบ ยืนยันจำนวน Event Listener ไม่โตแบบทวีคูณ (`R2W3-09-05`, `W3-01-04`)

### 2.8 Suite 7: 10–20 Year Multi-Seed Soak & Performance Gate (`tests/suites/07_soak_perf_gate.js`)

**เป้าหมาย:** แทนที่ 10-Year Soak ปลอม (`W4-09-02`) และ Hardcoded Benchmark (`W4-09-05`) ด้วยการวัดผลจริง 100% บน `Engine.stepDay()` เต็มระบบ ตามงบประมาณวิศวกรรมใน `OV_08`

**โหมดการทำงาน:**
* **PR Mode (`--mode=pr`):** 3 Seeds (`202611717`, `42424242`, `10101010`) × `1,095 ticks` (3 ปีเต็ม — 3,285 `stepDay` calls)
* **Nightly / Release Mode (`--mode=full`):** 5 Seeds (`202611717`, `42424242`, `99991234`, `10101010`, `20260777`) × `3,650 ticks` (10 ปีเต็ม) + 2 Seeds × `7,300 ticks` (20 ปีเต็ม)

**Hard Quantitative Gates (Fail ทันทีหากหลุดแม้แต่ข้อเดียว):**

| หมวดวัดผล | ตัวชี้วัด (KPI) | เกณฑ์ผ่าน (Hard Gate) | วิธีการวัดที่ป้องกันการหลอกตัวเลข |
| :--- | :--- | :---: | :--- |
| **Stability** | Uncaught Exceptions / Orphan Parties | **`0 Crashes`**, **`0 Orphan Parties`** | รัน `Engine.stepDay()` เต็มทุกวัน (ห้ามมี `fullStepLimit` ลัดวงจร) |
| **CPU Latency** | Mean Outer `ms/tick` (Y0–Y10/Y20) | **`< 5.0 ms/tick`** | วัดด้วย `performance.now()` รอบนอกสุดของ `Engine.stepDay()` ครอบทุก Phase |
| **CPU Spikes** | p99 Latency / Max Single-Tick Spike | **p99 `< 12.0 ms`**, **Max `< 25.0 ms`** | บันทึกเวลาทุก tick แยกคำนวณ p50/p95/p99/max (ห้ามเฉลี่ยกลบ Spike 643 ms) |
| **Save Payload** | Gzipped Save Size @ Y1, Y5, Y10, Y20 | **`< 3.0 MB`** (UTF-8 gzipped) | `zlib.gzipSync(Engine.serializeWorldForSave(w)).length` + Serialize `< 150 ms` |
| **Memory / Heap** | V8 `heapUsed` & Linear Heap Slope | **`< 250 MB`**, Slope **`< 5 MB/yr`** | เรียก `global.gc()` ทุก 365 ticks ก่อนอ่าน `process.memoryUsage().heapUsed` + Raw JSON `< 45 MB` |
| **Macro Balance** | Global GDP / Max Debt / Trade War Cap | **GDP `±25%`**, **TW `< 85%` cap** | ตรวจทุกปี: GDP โลกไม่ดิ่ง `-25%`, สงครามการค้าไม่ตัน 120/120 ถาวร |
| **Economy / NPC** | Max Sector Share / Working Age `30–44` | **Sector `<= 25%`**, **Age 30–44 `>= 18%`** | ป้องกันบริษัทผูกขาด 96.8% เหลือ 3 สาย และป้องกัน Hollow Middle `-82%` |
| **System Vitality** | Liveness Across 10–20 Years | **Active Every Year** | ในช่วง Y5–Y10 ต้องยังเกิดจริง: สงคราม `>= 1`, เลือกตั้ง `>= 20`, บริษัทใหม่ `>= 10`, การเกิด/โตเยาวชน `> 0`, `youthV270` ค้างอายุ 22 `=== 0` |

### 2.9 Suite 8: Build Parity & Single-File HTML Integrity Check (`tests/suites/08_build_parity.js`)

**เป้าหมาย:** ประกันความสมบูรณ์ของ Single-File HTML Delivery (`index.html`), ความสะอาดของซอร์สโค้ด, และปิดจุดบอด `W4-09-08`, `W4-09-10`, `W4-09-12`, `R2W4-09-06`, `R2W4-09-10`

**รายการตรวจสอบบังคับ:**
1. **Byte-Exact Build Parity (`src/` ↔ `index.html`):**
   * แยก `<script>` block ทั้ง 3 ก้อนจาก `index.html` เทียบ SHA-256 กับ `src/engine.js`, `src/geo_data.js`, `src/ui.js` (และหากแยก `src/template.html` แล้ว ให้รัน `node tools/build_index.js --check` แบบ in-memory dry-run)
   * ยืนยันว่าไฟล์ `index.html` ตรงกับ `src/` 100% (0 bytes drift) และมีขนาดไม่เกินเกณฑ์ที่กำหนด
2. **Syntax & Parse Integrity:**
   * ใช้ `new vm.Script(code)` ตรวจ Syntax ของทั้ง 3 บล็อกใน `index.html` และตรวจไม่ให้มี `</script>` หลุดปะปนในสตริงของ JS จนทำ HTML แตก
3. **AST Static Hygiene Gates:**
   * **Zero Duplicate Object Export Keys:** สแกน `_exportedEngineObj*` ต้องไม่มีคีย์ซ้ำ (ดักจับ `promoteNPC` ซ้ำ 2 จุด — `W4-09-10`)
   * **Zero Silent `EMPTY_CATCH`:** สแกน `src/engine.js` และ `src/ui.js` ห้ามมี `catch (e) {}` ว่างเปล่า (ดักจับ 5/5 ใน `engine.js` และ `localStorage` ใน `ui.js` — `R2W4-09-06`) เว้นแต่ระบุคอมเมนต์กำกับ `/* intentional: ... */` ที่อนุญาตเฉพาะกรณีตรวจ environment (เช่น `require('v8')`)
   * **Zero `Math.random()` / `Date.now()` ใน `src/engine.js`:** บังคับ 0 matches นอกส่วน External Profiler
   * **Zero Stale Version Strings:** ตรวจ `src/ui.js` ห้าม hardcode `V1_17_17_SAVE` หรือ `v1_18_0_Save` ต้องดึงจาก `Engine.VERSION` (`R2W4-09-10`)
4. **DOM ID & Dead Handler Parity (`src/ui.js` ↔ `index.html`):**
   * สแกนทุก `document.getElementById('...')` ที่เป็น Static ID ใน `src/ui.js` (ยกเว้น ID ที่สร้างแบบ Dynamic ใน Template Literals) ต้องมี `id="..."` อยู่ใน `index.html` หรือถูกสร้างจริงใน `src/ui.js` — ดักจับ `#btnToggleAiTop` (`W4-09-08`)
5. **Zero Repo Pollution:**
   * ยืนยันว่าการรัน `tests/run_all.js` โดยไม่มี `--write-benchmark` ไม่ได้สร้างหรือแก้ไขไฟล์ใดๆ ใน `world2026_dev/` (`git status --porcelain` ต้องว่างเปล่า)

## ส่วนที่ 3: GitHub Actions CI Workflow Specification & Blocking Merge Gates

### 3.1 สถาปัตยกรรม 3-Tier CI Pipeline

| ระดับ CI | Trigger | Suites ที่รัน | เวลาเป้าหมาย | นโยบายการบล็อก (Enforcement) |
| :--- | :--- | :--- | :---: | :--- |
| **Tier A: PR Gate** | `pull_request`, `push` ไปยัง `main`/`dev` | Suites 1, 2, 3 (PR 1y), 4, 5, 6 (`jsdom` + Chromium Smoke), 7 (PR 3y × 3 Seeds), 8 | **`<= 7 นาที`** | **Hard-Block Merge** — ต้องผ่าน 100% ทุก Job จึงจะ Merge ได้ |
| **Tier B: Nightly Soak** | `schedule` (`0 2 * * *` UTC) + `workflow_dispatch` | Suite 3 (Full 3y × 5 Permutations) + Suite 7 (Full 10y × 5 Seeds & 20y × 2 Seeds) + Suite 6 (Full Chromium E2E) | **`<= 25 นาที`** | เปิด GitHub Issue อัตโนมัติติดป้าย `P0-soak-regression` + บล็อกการตัด Release จนกว่าจะแก้ |
| **Tier C: Release Gate** | Tag `v*.*.*` | ครบทั้ง **8 Suites โหมด Full 100%** + สร้าง `QA_REPORT_vX.Y.Z.json` & Checksum | **`<= 30 นาที`** | **Hard-Block Release Publish** — ห้ามสร้าง Release ZIP/Tag หากไม่ผ่านทุก Gate |

### 3.2 ข้อกำหนดไฟล์ `.github/workflows/world2026-ci.yml`

```yaml
name: World 2026 QA & CI Harness

on:
  pull_request:
    branches: [ main, develop ]
  push:
    branches: [ main ]
    tags: [ 'v*' ]
  schedule:
    - cron: '0 2 * * *'
  workflow_dispatch:
    inputs:
      mode:
        description: 'QA execution mode (pr | full)'
        required: true
        default: 'full'
        type: choice
        options: [ pr, full ]

concurrency:
  group: w26-ci-${{ github.workflow }}-${{ github.ref }}
  cancel-in-progress: true

jobs:
  static-build-and-schema:
    name: "Gate 1: Build Parity, Schema & Save/Load (Suites 1, 5, 8)"
    runs-on: ubuntu-latest
    timeout-minutes: 10
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'
      - run: npm ci
      - name: Run Suites 8, 1, 5 (Parity, Schema, Conservation, Save/Load)
        run: |
          mkdir -p qa-artifacts
          node --expose-gc tests/run_all.js --suite=8,1,5 --mode=pr --json-out=qa-artifacts/gate1.json
      - name: Verify Zero Working Tree Pollution
        run: |
          if [ -n "$(git status --porcelain -- src/ tests/ index.html)" ]; then
            echo "ERROR: Test suite modified tracked repository files!"
            git status --short
            exit 1
          fi
      - uses: actions/upload-artifact@v4
        if: always()
        with:
          name: qa-gate1-report
          path: qa-artifacts/gate1.json

  domino-neutrality-organic:
    name: "Gate 2: Live Domino, Neutrality & Organic (Suites 2, 3, 4)"
    runs-on: ubuntu-latest
    needs: static-build-and-schema
    timeout-minutes: 15
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'
      - run: npm ci
      - name: Run Suites 2, 3, 4
        run: |
          mkdir -p qa-artifacts
          MODE="${{ (github.event_name == 'schedule' || startsWith(github.ref, 'refs/tags/v') || github.event.inputs.mode == 'full') && 'full' || 'pr' }}"
          node --expose-gc tests/run_all.js --suite=2,3,4 --mode="$MODE" --json-out=qa-artifacts/gate2.json
      - uses: actions/upload-artifact@v4
        if: always()
        with:
          name: qa-gate2-report
          path: qa-artifacts/gate2.json

  observer-ui-fuzz:
    name: "Gate 3: Pure-Observer Read-Only & Chromium Fuzz (Suite 6)"
    runs-on: ubuntu-latest
    needs: static-build-and-schema
    timeout-minutes: 15
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'
      - run: npm ci
      - name: Install Playwright Chromium
        run: npx playwright install --with-deps chromium
      - name: Run Suite 6 (jsdom + Headless Chromium Freeze & XSS Fuzz)
        run: |
          mkdir -p qa-artifacts
          node --expose-gc tests/run_all.js --suite=6 --mode=pr --browser=chromium --json-out=qa-artifacts/gate3.json
      - uses: actions/upload-artifact@v4
        if: always()
        with:
          name: qa-gate3-report
          path: qa-artifacts/gate3.json

  soak-and-perf-gate:
    name: "Gate 4: Multi-Seed Soak, Latency & Heap Gate (Suite 7)"
    runs-on: ubuntu-latest
    needs: [ domino-neutrality-organic, observer-ui-fuzz ]
    timeout-minutes: 30
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'
      - run: npm ci
      - name: Run Suite 7 (PR 3y or Nightly/Release 10y-20y Soak)
        run: |
          mkdir -p qa-artifacts
          MODE="${{ (github.event_name == 'schedule' || startsWith(github.ref, 'refs/tags/v') || github.event.inputs.mode == 'full') && 'full' || 'pr' }}"
          node --expose-gc --max-old-space-size=2048 tests/run_all.js --suite=7 --mode="$MODE" --json-out=qa-artifacts/gate4.json
      - uses: actions/upload-artifact@v4
        if: always()
        with:
          name: qa-gate4-soak-report
          path: qa-artifacts/gate4.json
```

### 3.3 นโยบาย Blocking Merge Gates & Branch Protection Rules

1. **Required Status Checks บน Branch `main` (ห้าม Bypass แม้เป็น Admin):**
   * `Gate 1: Build Parity, Schema & Save/Load (Suites 1, 5, 8)`
   * `Gate 2: Live Domino, Neutrality & Organic (Suites 2, 3, 4)`
   * `Gate 3: Pure-Observer Read-Only & Chromium Fuzz (Suite 6)`
   * `Gate 4: Multi-Seed Soak, Latency & Heap Gate (Suite 7)`
2. **กฎ Zero-Flakiness & Zero-Skip:**
   * เนื่องจากเอนจิน World 2026 เป็น Seeded Deterministic 100% **ห้ามตั้ง `retry` เพื่อกลบเทสต์ที่พัง** หากเทสต์ใดให้ผลไม่คงที่ถือเป็น P0 Determinism Bug ทันที
   * ห้ามใส่ `.skip()` หรือผ่อนปรนเกณฑ์ตัวเลข (`< 5 ms/tick`, `< 3 MB` save, `0 mutations`, `0 NaN`) ใน PR ที่เพิ่มฟีเจอร์ใหม่
3. **Failure Diagnostics Contract (JSON Output):**
   * ทุกความล้มเหลวใน `qa-artifacts/*.json` ต้องบันทึก `{ suiteId, checkId, seed, tick, expected, actual, firstDiffPath, reproCommand }` เพื่อให้วิศวกรสามารถรันซ้ำเฉพาะจุดด้วยคำสั่งเดียว เช่น `node --expose-gc tests/run_all.js --suite=5 --seed=202611717`

### 3.4 แผนการเปลี่ยนผ่าน (Cutover Plan) จาก `test_and_benchmark.js` สู่ `tests/run_all.js`

* **ขั้นที่ 1 (วางฐานโครงสร้าง — ควบคู่ Tier 0–1 ของ `OV_01`):** เพิ่ม `package.json` (devDependencies: `acorn`, `jsdom`, `playwright`), สร้าง `tests/run_all.js` + Suites 1, 5, 6, 8 และเปิดใช้งานใน CI แบบ Blocking สำหรับข้อค้นพบ P0 ที่แก้แล้ว
* **ขั้นที่ 2 (เปิด Domino, Neutrality & Organic Gates — ควบคู่ Tier 2–3):** เปิดใช้งาน Suites 2, 3, 4 เต็มรูปแบบหลังยุบ `stepDay` Pipeline, เชื่อม `WEB_LINKS_V270` 12 สาย, และลบ `'TH'`/Array-Order Bias
* **ขั้นที่ 3 (ปลดระวางจุดบอดเดิม & ล็อก 10–20y Soak):** เปิด Suite 7 โหมด `< 5 ms/tick` & `< 3 MB` เป็น Hard Gate, ย้ายเฉพาะ Unit Tests ที่มีคุณค่าจริงจาก `tests/test_and_benchmark.js` ไปไว้ใน `tests/legacy_regression.js` (โดยตัด `ok(true)`, Hardcoded Benchmarks, Force-Seed Loops และ Soak Shortcut ทิ้งทั้งหมด) แล้วปิดการใช้งานไฟล์ Monolith เดิมถาวร
