# DEV-02 — แผนผ่าตัดสถาปัตยกรรมจาก Monolith สู่ Modular Architecture (การยุบ 16-Layer Wrapper Stack)

**เอกสาร:** Engineering Blueprint (Read-Only Specification — ห้ามแก้ไขไฟล์ใน `world2026_dev/` โดยตรงจนกว่าจะเปิด PR ตามเฟส)
**ผู้จัดทำ:** Systems Architect DEV-02
**ระบบเป้าหมาย:** World 2026 `v2.7.1` (`world2026_dev/src/engine.js` 41,564 บรรทัด / `src/ui.js` 12,445 บรรทัด / `src/geo_data.js` / `tools/build_index.js`)
**เอกสารอ้างอิงหลัก:** `W4_10_wrapper_architecture_fix_roadmap.md`, `R2W4_10_wrapper_architecture_fix_roadmap.md`, `OV_01_holistic_world_simulation_health.md` และการตรวจสอบโค้ดจริงใน `src/engine.js` และ `tools/build_index.js`
**วันที่จัดทำ:** 11 ธันวาคม 2026

## บทสรุปผู้บริหาร (Executive Summary)

World 2026 `v2.7.1` เดินทางมาถึงจุด **"เพดานสถาปัตยกรรม (Architectural Ceiling)"** (คะแนนสุขภาพเอนจินองค์รวม `36/100`, 992 ข้อค้นพบ / 178 P0 จาก `OV_01`) สาเหตุรากเหง้าอันดับ 1 (`RC-1` ~16% ของข้อค้นพบทั้งหมด และเป็นตัวเร่งให้เกิด `RC-2` ถึง `RC-9`) ไม่ใช่ความซับซ้อนของโดเมนเกม แต่คือรูปแบบการพัฒนาแบบ **Append-Only Incremental Monkey-Patch Stacking** ที่ต่อเติมโค้ด 16 เวอร์ชัน (`v1.0.0` → `v2.7.1`) ลงใน IIFE เดียวของ `src/engine.js` (41,564 บรรทัด, 3.44 MB, 559 Exports) จนเกิด **`113` `_orig*` Monkey-Patches ครอบคลุม `51` ฟังก์ชัน**

พิมพ์เขียวฉบับนี้กำหนดแนวทางปฏิบัติระดับวิศวกรรม 4 ด้านเพื่อให้ทีมพัฒนาสามารถรื้อถอน Wrapper 16 ชั้นและแตก Monolith ออกเป็น **10 Domain Packages** ได้แบบ **Zero-Regression** ด้วยกลยุทธ์ **Strangler-Fig Migration** โดยยังคงเงื่อนไขหลักของโปรเจกต์คือ **Offline Single-File HTML Bundle (`index.html`)** ไว้ครบถ้วน 100%

## ส่วนที่ 1: แผนที่นิติเวชของ 16-Layer Wrapper Stack (Forensic Map of Structural Failures)

จากการตรวจสอบ AST/Lexical และ Live Execution ใน `src/engine.js` (`L1–L41564`) พบว่าโครงสร้าง IIFE แบบต่อท้ายเวอร์ชันสร้างความล้มเหลวเชิงระบบ 5 ประเภทหลักที่ซ้ำซ้อนและแก้ไม่จบหากยังคงรูปแบบ Wrapper ไว้

### 1.1 Anatomy ของ `src/engine.js` (41,564 บรรทัด) และห่วงโซ่ Wrapper ที่อันตรายที่สุด

โครงสร้างปัจจุบันห่อทุกอย่างใน UMD Factory (`L7–L41564`) ที่ประกาศ `root.World2026Engine = _exportedEngineObjV250` โดยแบ่งมวลโค้ดออกเป็น 8 บล็อกเวอร์ชัน (`v1.0.0` `L1–L4084`, `v1.1–1.4` `L4085–L6019`, `v1.5–1.7` `L6020–L10184`, `v2.0–2.2` `L10185–L16629`, `v2.3–2.4` `L16630–L24569`, `v2.5` `L24570–L29659`, `v2.6` `L29660–L37109` ใหญ่สุด 7,450 บรรทัด, และ `v2.7.0–2.7.1` `L37110–L41564`) พร้อมมลพิษ Private State อีก **65 ตัว** (`33` `world._*` + `32` `st._*`)

| กลุ่มความล้มเหลว | กลไกที่ทำให้พังใน 16-Layer Stack | หลักฐานเชิงนิติเวชและตำแหน่งใน `src/engine.js` | ผลกระทบจริงต่อโลกจำลอง |
| :--- | :--- | :--- | :--- |
| **1. Shadowing & Contract Breakage** | ชั้นนอกเขียนทับ Signature, Default Parameter หรือ Return Type ของชั้นในโดยไม่รักษาสัญญาเดิม | `generateSpecialChronicleReportV220` (3 ชั้น `L16325 → L37023 → L40619`): `V270` เปลี่ยนพารามิเตอร์จาก `(world, formatId, targetUri, rngInstance)` เป็น `(world, formatId, opts = {})` ตัด `rngInstance` ทิ้ง และคืน `deepReport` แทน `{ ok, formatId, entry, deepReport }`<br>`setDiplomaticStatus` (5 ชั้น `L2868 → L20694`): `V230` คืน `undefined` เมื่อสงคราม ≥ 6 แทน `{ blocked: true }` และ `finally` ทับ `world.allowTruceBreak = false`<br>`handleNPCSuccession` (`L14855 → L29318`): `V250` ตั้ง default `causeType = 'resigned'` ทับ `'dismissed'` ของ `V210` | UI โยน `TypeError` เมื่อส่ง `targetUri = null` (`opts.stateId` crash); ผู้เรียกตรวจ `res.blocked` พัง; สิทธิ์ `allowTruceBreak` ของ Edit Hub ถูกทำลาย |
| **2. Read-Time Mutation & Double-Execution** | ชั้นนอกแก้ Cached Reference แบบ In-Place หรือรันฟังก์ชันเดียวกันซ้ำหลายชั้นใน 1 Tick | `getStateSummaryMetrics` (2 ชั้น `L1470 → L4364`): Base คืน reference ของ `world._summaryCache[stateId].data` (TTL 6 ticks) แล้ว `V120` (`L4369`) บวก `res.militaryPowerScore += Math.min(2500, warheads * 8)` ทับ Object เดิมทุกครั้งที่ถูกอ่าน<br>`runRnDCycle` รันทั้งใน Layer 6 (`t%30===5`) และซ้ำใน Layer 16 (`L40903+`); `ensureWarMultiFronts` รันซ้ำทั้ง Layer 2 (`%3`) และ Layer 8 (`%35`) | รัฐนิวเคลียร์อย่าง `'US'` มี `militaryPowerScore` เฟ้อจาก `8,801 → 41,301` ภายใน 14 การอ่านบน tick เดียวกัน (`+2,500`/read); AI และตารางอันดับเพี้ยนทันที |
| **3. Broken Rollbacks & Post-Hoc Rewrites** | ชั้นใหม่ (`V260`) ปล่อยให้ชั้นเก่า (`Base`/`V250`) แก้ State และเขียน Chronicle ไปก่อนแล้วค่อยพยายามย้อนกลับ (Rollback) หรือแก้ข้อความทีหลัง | `holdParliamentSession` (3 ชั้น `L4388 → L29569 → L35702`): Base สั่ง `retireNPC(head)` + `promoteNPC(newPM, 'HEAD_OF_STATE')` (`L4412–L4413`) แล้ว `V260` (`L35731–L35736`) คืนแค่ `preHead` โดยไม่ปลด `newPM` และเช็ค `world.chronicle.length > preChronLen` ซึ่งพังเมื่อแตะเพดาน 480 รายการ<br>`proposeLegislationBillV230` (`L36440–L36445`): แก้ `chronicle[0].text` หลัง `addChronicle` V270 บันทึก `actionLedgerV270` ไปแล้ว<br>`holdGubernatorialElectionV210` (`L29484 → L35745`): `V250` ประกาศข่าวฝ่ายแยกดินแดนชนะ แต่ `V260` เขียนทับ `rp.governorParty` เป็นพรรคระดับชาติทันที | เกิด `HEAD_OF_STATE` ผีซ้อน 2 คนในรัฐเดียว; ข่าวปลอมค้างใน Chronicle ถาวร; `chronicle` กับ `actionLedgerV270` บน ID `CHRON_0_16` ชี้ตัวผู้ลงมือคนละคน |
| **4. Ordering Inversions & Asymmetric Gates** | ลำดับเข้า (Pre-Hook LIFO `16→1`) และลำดับคลาย (Post-Hook `1→16`) ทำให้ Maintenance/Reporting รันกลางสาย และ Gate ป้องกันไม่ครอบคลุม | `stepDay` (16 ชั้น `L2727 → L40992`): `syncCityIndex` (Layer 6), `compressWorldHistoryAndChronicle` & `validateAndHealWorld` (Layer 7), `detectEmergentStories` (Layer 8), `runRichMultiFormatReportingCycleV220` (Layer 10) ล้วนรัน **ก่อน** Layers 11–16<br>`runSmartWarAI` (Layer 5) รบก่อน `ensureCoalitionTheaterCommandsV210` (Layer 9); Finance (Layer 9) คำนวณดอกเบี้ยก่อน Disaster Bond Decay (Layer 12) ในรอบ `t%30===14` เดียวกัน<br>`world._inTick160` (`L7791–L7795`) ครอบเฉพาะ Layers 1–5 ทำให้ Coup ใน Layers 6–16 ทะลุเกณฑ์วิกฤต และขาด `try/finally` เสี่ยง Deadlock ถาวร | Lazy Migration รันย้อนหลัง `V270 → V160`; รายงานข่าวตาบอดต่อเหตุการณ์ `v2.3–v2.7.1`; `tickTimesMs` จับเฉพาะ Layer 1 ซ่อนเวลาจริง 70–81% (`2.74–3.12 ms` vs `10.12–21.08 ms`) |
| **5. Dead-Wired Hooks, Lost `_orig` & Modulo Deadlocks** | ชั้นใหม่ลืมต่อสายเข้า `stepDay`, เขียนทับฟังก์ชันโดยไม่เรียก `_orig`, หรือตั้งเงื่อนไข Modulo ขัดกันข้ามชั้น | `WEB_LINKS_V270` ทั้ง 12 ฟังก์ชัน (`applyLink*V270` `L40247–L40522`) ไม่เคยถูกเรียกใน `stepDay` เลย (Dead Code 100%)<br>`runRandomEvents` `V240` (`L22188`) เขียนทับโดยไม่เรียก `_origRunRandomEventsV230` ทำให้ `L20736–20760` ตายสนิทและ `world._v240Handled = true` รั่วลง Save ถาวร<br>3 Mathematical Modulo Deadlocks: `t%3===1` vs `tick%3===0` (ฆ่า Vassalization `L7805/L7002`), `t%30===5` vs `%90/%6===0` (ฆ่า Exile/Vassal Independence `L7808/L6804`), `t%45===25` vs `%180===0` (ฆ่า Oil Crisis `L10164/L9856`)<br>Navigation Drift: `resolveEntity` (8 ชั้น) vs `searchAllEntities` (5 ชั้น หยุดที่ v2.1) vs `getEntityBreadcrumbs` (3 ชั้น หยุดที่ v1.7) | 12 สายใยเศรษฐกิจ-การเมือง-ตระกูล V2.7.0 ไม่ทำงานจริง; ระบบยอมจำนน/เอกราช/วิกฤตน้ำมันตายสนิททางคณิตศาสตร์; ค้นหาพรรคการเมืองใน Global Search ไม่เจอ |

### 1.2 ความเปราะบางของ Build Pipeline ปัจจุบัน (`tools/build_index.js`)

ไฟล์ `tools/build_index.js` มีเพียง 14 บรรทัด ใช้ `html.replace(/<script>([\s\S]*?)<\/script>/g, ...)` เขียนทับ `index.html` (54,604 บรรทัด / 4.99 MB) แบบ **In-Place Overwrite** โดยไม่มี Template แยก หากโมดูลใดในอนาคตมีสตริง `</script>` (เช่นใน HTML report template หรือ Regex) การรัน build จะตัดแท็กผิดตำแหน่งและทำลาย `index.html` ทันที อีกทั้งยังรองรับเฉพาะ 3 ไฟล์ตายตัว (`engine.js`, `geo_data.js`, `ui.js`) ทำให้ไม่สามารถแยกซอร์สเป็นโมดูลย่อยได้หากไม่ปฏิรูป Build Step ก่อนเป็นลำดับแรก

## ส่วนที่ 2: โครงสร้างไดเรกทอรีและโมดูลเป้าหมาย (Concrete Target Directory & Module Layout)

สถาปัตยกรรมใหม่จะแยกซอร์สโค้ดออกเป็น **ES Modules (`type: "module"` หรือ CommonJS/ESM hybrid ที่ bundle ด้วย script เดียว)** ภายใต้ `src/` เพื่อความเป็นระเบียบ แยกทดสอบ Unit Test รายโดเมนได้ และยังคงส่งออกเป็น **Offline Single-File `index.html`** ที่เปิดเล่นได้ทันทีจาก `file://` โดยไม่ต้องพึ่งเซิร์ฟเวอร์ (พร้อมคงตัวแปร Global `window.World2026Engine` สำหรับ Backward Compatibility ของ Test Harness และ UI)

### 2.1 โครงสร้างโฟลเดอร์เป้าหมาย (Target Directory Tree)

```text
world2026_dev/
├── package.json                          # scripts: build, build:check, test:unit, test:parity, test:soak, lint
├── src/
│   ├── template.html                     # HTML/CSS shell แยกขาดจาก index.html (มี token /*__ENGINE_BUNDLE__*/ ฯลฯ)
│   ├── engine.entry.js                   # Composition Root: ประกอบ Public API ของ World2026Engine (Immutable Object.freeze)
│   ├── core/
│   │   ├── constants.js                  # VERSION, BASELINE_VERSION, Cadence constants, Status enums ('War', 'Ended')
│   │   ├── rng.js                        # SeededRNG, Deterministic sub-stream splitter (hashStr + unique prime table)
│   │   ├── runtime.js                    # Transient Runtime Container (WeakMap<world, RuntimeBag> สำหรับ cache/locks ไม่รั่วลง Save)
│   │   ├── hooks.js                      # Typed Hook Registry (onBeforePhase, onAfterPhase, onDomainEvent) แทน monkey-patching
│   │   ├── scheduler.js                  # Single Cadence Scheduler Table (Daily/Weekly/Monthly/Quarterly/Annual ไร้ Modulo Deadlock)
│   │   ├── tickPipeline.js               # Canonical 8-Phase stepDay() + True Wall-Clock Telemetry
│   │   ├── worldFactory.js               # Canonical createInitialWorld() (Forward order เดียว, ไร้ _seedSnapshotCache mismatch)
│   │   ├── migration.js                  # Canonical migrateWorld() (v1.0 -> v2.7.1 forward order + validateAndHealWorld ท้ายสุด)
│   │   ├── serializer.js                 # Save/Load Schema v3 (ตัด derived/runtime, เก็บเฉพาะ IDs, เป้าหมาย < 3 MB)
│   │   ├── validator.js                  # validateAndHealWorld(), Referential Integrity & Orphan Cleaner
│   │   ├── entityRegistry.js             # Single ENTITY_REGISTRY รวม resolveEntity + searchAllEntities + getEntityBreadcrumbs
│   │   └── selectors.js                  # Pure Read-Only Selectors กลาง (getStateSummaryMetrics, getWorldRankings ไร้ mutation)
│   ├── data/
│   │   ├── geoData.js                    # ย้ายจาก src/geo_data.js (พิกัดเมือง, เส้นทาง, ทะเล/เกาะ, ช่องแคบ)
│   │   ├── statesCatalog.js              # ข้อมูลตั้งต้น 60 รัฐ, 336 เมือง (ไร้ 'TH' bias, กราฟเมืองสมมาตร 100%)
│   │   ├── militaryCatalog.js            # EQUIPMENT_CATALOG, naval/air specs, doctrine templates
│   │   ├── politicsCatalog.js            # POLICIES, POSITION_MATRIX, ALLIANCE_TYPES, party/ideology archetypes
│   │   └── namesAndCulture.js            # NAME_POOLS, ACADEMIES_BY_REGION, 16 Strategic Needs Catalog (V270)
│   ├── systems/
│   │   ├── economy/
│   │   │   ├── macroBudget.js            # ภาษี, GDP, เงินเฟ้อ, งบประมาณ, Falsy-zero safe math
│   │   │   ├── financeCurrency.js        # ธนาคารกลาง, อัตราดอกเบี้ย, หนี้สาธารณะ, Credit Rating, Sovereign Default, FX
│   │   │   ├── tradeSanctions.js         # Trade Wars, การคว่ำบาตร, Chokepoints, Strategic Resources
│   │   │   ├── companiesNeeds.js         # บริษัท, สตาร์ทอัพ, 16 Strategic Needs (V270), R&D Cycle เดียว
│   │   │   └── selectors.js              # Pure read-only economy/finance selectors
│   │   ├── military/
│   │   │   ├── forceStructure.js         # Armies, Camps, Equipment Bags, Over-Capacity Penalty, Deep Military Graph
│   │   │   ├── navalAndAir.js            # CSG Carriers, Sorties, Blockades (เฉพาะยามสงคราม), Amphibious/Geo Guards
│   │   │   ├── logisticsAndArms.js       # Convoys, Stockpiles, Arms Deals (ห้ามขายศัตรู), Combat Supply Link
│   │   │   ├── warfareAndFronts.js       # Multi-Fronts, Tactical Battles, Real Attrition, Occupation, Capitulation/Vassalization
│   │   │   ├── theaterAi.js              # Coalition Theater Commands (รันก่อน War AI) + Smart War AI
│   │   │   └── selectors.js              # Pure read-only combat potential & military power selectors
│   │   ├── diplomacy/
│   │   │   ├── relations.js              # Canonical setDiplomaticStatus() (merge ไม่ทับ 19 ฟิลด์), Truce/Peace, Alliances
│   │   │   ├── summitsTreaties.js        # Summits, State Visits, Treaties, Unification (cascade cleanup 9 ระบบ)
│   │   │   ├── intelCovertSpace.js       # Intel Ops, Covert, Cyber, InfoOps, Satellites, Proxy, Nuclear/DEFCON
│   │   │   └── selectors.js              # Pure read-only diplomacy selectors
│   │   ├── politics/
│   │   │   ├── parliament.js             # Canonical holdParliamentSession() (ไร้ legacy rollback), No-Confidence
│   │   │   ├── partiesElections.js       # National & Gubernatorial Elections (รวม V210/V250/V260/V270), Coalitions
│   │   │   ├── legislation.js            # proposeLegislationBill, enactLegislationBill, Executive Policies, Anti-Stacking
│   │   │   ├── stabilityCoups.js         # Stability/Approval Single Source of Truth, Canonical triggerMilitaryCoup()
│   │   │   ├── separatismReferendum.js   # Underground Movements, Referendums, Independence (ST_ unique ID), Exiles
│   │   │   └── selectors.js              # Pure read-only politics selectors
│   │   └── society/
│   │       ├── npcCore.js                # NPC Unified Mind, Deep Profile (deterministic seed), Aging, Death, Succession
│   │       ├── dynastiesHouses.js        # Kin Graph, Houses, Blood Feuds, Monarchy, Share Inheritance
│   │       ├── lifepathsFounders.js      # Youth Cohort (V270), Founders, Mid-Life Switch, 12 Wired Web Links (WEB_LINKS)
│   │       ├── disastersMigration.js     # Disasters (bond decay ก่อน finance), Epidemics, Refugees, Migration Policy
│   │       ├── scandalsIntrigue.js       # Scandals, Courts, Defections, Assassinations, Influence Web
│   │       └── selectors.js              # Pure read-only society/NPC selectors
│   ├── chronicle/
│   │   ├── store.js                      # addChronicle() + Monotonic _chronSeq + actionLedgerV270 (atomic write ครั้งเดียว)
│   │   ├── enricher.js                   # Rich Chronicle Metadata & Perspectives
│   │   ├── specialReports.js             # Canonical generateSpecialChronicleReport() + REPORT_FORMAT_REGISTRY
│   │   ├── deepReports.js                # Canonical getChronicleDeepReport() + Annual Digest + Emergent Stories
│   │   └── compressor.js                 # compressWorldHistoryAndChronicle() (รันใน Phase 8 เท่านั้น)
│   ├── ui/                               # Pure Observer UI (Read-Only 100% — ห้าม mutate world)
│   │   ├── ui.entry.js                   # App bootstrap, event delegation, render loop
│   │   ├── state/uiStore.js              # uiState ที่ล้าง dead fields 32 ตัวแล้ว + cache invalidation on load
│   │   ├── utils/sanitize.js             # escapeHtml(), escapeAttr(), clamp(), formatters (แก้ ReferenceError 16 จุด & XSS)
│   │   ├── map/tacticalMap.js            # Map renderer, geo layers, inspector
│   │   ├── windows/                      # States, Cities, Military, Wars, Finance, Diplomacy, Politics, Society, V270 tabs
│   │   ├── entities/entityPages.js       # Dedicated Entity Pages (ใช้ ENTITY_REGISTRY)
│   │   └── chronicle/chronicleView.js    # Chronicle Feed, Watchlist, Deep Report Dossier Modal
│   └── edithub/                          # God-Sandbox Write Boundary (ทางเข้าเดียวที่อนุญาตให้ผู้เล่นแก้ State โลก)
│       ├── commandBus.js                 # Input validation (Number.isFinite, range clamps), atomic apply, audit log
│       ├── stateMutations.js             # Edit States, Cities, Policies, Wars, Alliances, Intel
│       ├── militaryMutations.js          # Edit Camps, Carriers, Equipment, Stockpiles
│       ├── npcMutations.js               # Edit NPCs, Promote/Demote (ปลดตำแหน่งเก่าเสมอ), Companies
│       └── editHubView.js                # แยกมาจาก src/ui.js:L3562–L4826 (renderEditCenter และ 9 sub-renderers)
├── tools/
│   ├── build_index.js                    # Safe Single-File HTML Bundler (ESM -> IIFE bundle + template.html + --check)
│   └── check_boundaries.js               # Static AST/Import Guard ตรวจ circular deps, UI write violations, banned globals
├── tests/
│   ├── unit/                             # แตกจาก tests/test_and_benchmark.js เป็นรายโดเมน (core, econ, mil, pol, soc, chron)
│   ├── parity/                           # Strangler-Fig Golden Parity Tests (Old Wrapper vs New Module)
│   ├── soak/                             # 10–20 Year Full stepDay Soak + Save/Load Round-Trip Determinism
│   └── e2e/                              # Headless Chromium/Playwright UI + Edit Hub Smoke Tests
└── index.html                            # Generated Artifact (ห้ามแก้ด้วยมือ — สร้างจาก tools/build_index.js เท่านั้น)
```

### 2.2 การรักษา Offline Single-File HTML Bundling (`tools/build_index.js`)

เพื่อคงความสะดวกในการแจกจ่ายเป็นไฟล์เดี่ยว `index.html` แบบ Offline 100% และแก้ปัญหา Regex Footgun (`W4-10-07`) ให้เปลี่ยน `tools/build_index.js` เป็น 3 ขั้นตอนที่ปลอดภัย:

1. **แยก `src/template.html` ออกจาก `index.html`:** ใส่ Placeholder Tokens ที่ไม่ซ้ำกัน ได้แก่ `/*__WORLD2026_ENGINE_JS__*/`, `/*__WORLD2026_GEO_JS__*/`, `/*__WORLD2026_UI_JS__*/` ภายใน `<script>` tags
2. **Zero-Config Deterministic Bundling:**
   - **ตัวเลือกหลัก (แนะนำ):** ใช้ `esbuild` (`devDependencies` ใน `package.json`, รันตอน build เท่านั้น ผลลัพธ์ `index.html` ยังคงเป็น Zero-Dependency Offline 100%) สั่ง `esbuild.buildSync({ entryPoints: ['src/engine.entry.js'], bundle: true, format: 'iife', globalName: 'World2026Engine', write: false })` และทำแบบเดียวกันกับ `src/ui/ui.entry.js` (รวม `src/edithub/`)
   - **ตัวเลือกสำรอง (Zero-npm Fallback):** หากสภาพแวดล้อมห้ามลง `esbuild` สามารถใช้ Zero-Dependency Topological Concatenator ใน Node.js ที่เรียงโมดูลตาม Dependency Graph ในส่วนที่ 4 แล้วห่อใน UMD IIFE เดียว
3. **Safe String Injection + `</script>` Escaping + `--check` Mode:**
   - แปลงทุกสตริง `</script` ในโค้ดที่ bundle แล้วเป็น `<\/script` ก่อนแทรก
   - ใช้ `template.split(TOKEN).join(safeBundle)` (ห้ามใช้ `String.prototype.replace` เพราะ `$&`/`$'` ใน JS string จะถูกตีความเป็น replacement pattern!)
   - รองรับ `node tools/build_index.js --check` สำหรับ CI เพื่อยืนยันว่า `index.html` ตรงกับซอร์สใน `src/` แบบ Byte-for-Byte

## ส่วนที่ 3: กลยุทธ์การย้ายระบบแบบ Strangler-Fig (Step-by-Step Zero-Regression Migration)

ห้ามทำการ "Big-Bang Rewrite" ทิ้ง `src/engine.js` ทั้งไฟล์ในครั้งเดียว เพราะจะสูญเสียความสามารถในการตรวจจับ Regression และทำให้ระบบ 41.5K บรรทัดพังพร้อมกัน ให้ใช้ **Strangler-Fig Pattern 6 ระยะ (Stage S0 → S5)** ที่ค่อยๆ ยุบห่วงโซ่ Wrapper ทีละฟังก์ชัน โดยมี **Golden Parity Harness** คุมทุก PR

### 3.1 วงจรมาตรฐานของทุก PR ใน Strangler-Fig (The 4-Step Strangler Loop)

1. **Freeze & Snapshot:** เขียน Parity Test จับผลลัพธ์ของฟังก์ชันเป้าหมาย (Seed 3 ชุด × 180–365 ticks) พร้อมระบุพฤติกรรมบั๊กที่ "ตั้งใจแก้" แยกออกจากพฤติกรรมที่ "ต้องคงเดิม 100%"
2. **Extract & Flatten:** สร้างฟังก์ชัน Canonical เดี่ยวในโมดูลใหม่ (เช่น `src/systems/politics/parliament.js`) พร้อมย้าย Logic ทุกชั้นมารวมกันตามลำดับที่ถูกต้อง
3. **Bridge & Delegate:** เปลี่ยน Wrapper เดิมใน `src/engine.js` ให้ชี้มาเรียกฟังก์ชันใหม่ผ่าน `src/engine.entry.js` แล้วลบ `_orig*` ของฟังก์ชันนั้นทิ้งทันที
4. **Verify & Lock:** รัน Unit + Parity + Save/Load Round-Trip + Boundary Check (`tools/check_boundaries.js`) ให้ผ่าน 100% ก่อนขยับไปฟังก์ชันถัดไป

### 3.2 แผนยุบ 4 ฟังก์ชันแกนหลัก (Concrete Flattening Blueprints)

#### Blueprint A: ยุบ `stepDay` (16 ชั้น → 1 Canonical 8-Phase Pipeline + Hook Registry)

**ปัญหาเดิม:** `stepDay` ซ้อน 16 ชั้น (`L2727` → `L40992`) มี 64 modulo hooks, 4 ชั้นเมิน `rngInstance`, ซ้ำ Prime (`6151`, `9973`), Maintenance/Reporting รันกลางสาย (Layers 6–10), และ 3 Modulo Deadlocks

**เป้าหมายใหม่ (`src/core/tickPipeline.js` + `src/core/scheduler.js`):** ยุบเหลือฟังก์ชันเดียวที่รับ `(world, rngInstance = null)` ควบคุมด้วย **8 Explicit Phases** และ **Central Cadence Table** โดยไม่มีการเรียก `_origStepDay*` อีกต่อไป

```js
// src/core/tickPipeline.js — Canonical Single-Pass Tick Pipeline
export function stepDay(world, rngInstance = null) {
  const t0 = typeof performance !== 'undefined' ? performance.now() : Date.now();
  const rt = getRuntime(world); // WeakMap non-enumerable runtime bag
  if (rt.inStepDay) throw new Error('Re-entrant stepDay() detected');
  rt.inStepDay = true;

  try {
    // Phase 0: Forward Migration Guard (แทน LIFO lazy migration V270->V160)
    if (world.schemaVersion !== CURRENT_SCHEMA_VERSION) {
      migrateWorld(world);
    }

    // Phase 1: Calendar & Deterministic RNG Root (แก้ข้ามวันแรก 2026-01-01 และ Calendar Drift)
    const tick = advanceCalendar(world); // เริ่มจำลองที่ dayOfYear 1 ก่อน increment หรือเริ่ม 0->1
    const baseSeed = world.seed ?? 2026; // แก้ falsy-zero (seed === 0)
    const makeRng = (phasePrime) => rngInstance || new SeededRNG((baseSeed + tick * phasePrime) >>> 0);

    // Phase 2: Economy, Disasters Bond Decay & Finance (Bond Decay รันก่อน Finance เสมอ)
    runPhase('ECONOMY_FINANCE', world, tick, makeRng, [
      { id: 'disaster_bond_decay',   cadence: 'MONTHLY',   day: 14, fn: decayDisasterBondYields },
      { id: 'tax_and_macro',         cadence: 'MONTHLY',   day: 1,  fn: runMacroTaxAndBudget },
      { id: 'global_finance',        cadence: 'MONTHLY',   day: 14, fn: runGlobalFinanceAndCurrency },
      { id: 'trade_and_sanctions',   cadence: 'EVERY_N',   n: 5, offset: 2, fn: runTradeAndSanctions },
      { id: 'econ_network_and_rnd',  cadence: 'MONTHLY',   day: 5,  fn: runEconNetworkAndRnD }, // รวม R&D เหลือจุดเดียว
      { id: 'entrepreneurs_needs',   cadence: 'WEEKLY',    day: 2,  fn: runWeeklyEntrepreneursAndNeeds },
      { id: 'v270_econ_web_links',   cadence: 'MONTHLY',   day: 25, fn: runWiredEconomyWebLinks } // ต่อสาย WEB_LINKS_V270 จริง
    ]);

    // Phase 3: Politics, Parties, Legislation & Society (Stability/Approval sync ผ่าน mutator helper ทันที)
    runPhase('POLITICS_SOCIETY', world, tick, makeRng, [
      { id: 'npc_unified_mind',      cadence: 'DAILY',              fn: evaluateNPCUnifiedMind },
      { id: 'disasters_epidemics',   cadence: 'EVERY_N',   n: 2, offset: 0, fn: runDisastersAndEpidemics },
      { id: 'scandals_intrigue',     cadence: 'EVERY_N',   n: 7, offset: 3, fn: runScandalsDefectionsAssassinations },
      { id: 'parties_weekly',        cadence: 'WEEKLY',    day: 1,  fn: runPartyWeeklyCycle },
      { id: 'legislation_cycle',     cadence: 'EVERY_N',   n: 12, offset: 4, fn: runLegislationCycle },
      { id: 'parliament_session',    cadence: 'EVERY_N',   n: 45, offset: 15, fn: runScheduledParliaments },
      { id: 'separatism_referendum', cadence: 'EVERY_N',   n: 9, offset: 5, fn: runSeparatismAndReferendums },
      { id: 'migration_refugees',    cadence: 'EVERY_N',   n: 15, offset: 7, fn: runMigrationAndRefugees },
      { id: 'v270_soc_web_links',    cadence: 'MONTHLY',   day: 27, fn: runWiredSocietyWebLinks },
      { id: 'annual_lifecycle',      cadence: 'YEAR_END',           fn: runAnnualLifecycleAndKin } // ผูกกับ dayOfYear === 365
    ]);

    // Phase 4: Diplomacy, Intel, Space/Cyber & Coalition Theater Command (รันก่อน Combat เสมอ)
    runPhase('DIPLOMACY_THEATER', world, tick, makeRng, [
      { id: 'summits_daily',         cadence: 'DAILY',              fn: runDailySummitsAndDiplomacy },
      { id: 'alliance_and_exile',    cadence: 'MONTHLY',   day: 6,  fn: runAllianceExileAndDrift }, // ไร้ Modulo Deadlock
      { id: 'coalition_theater',     cadence: 'EVERY_N',   n: 6, offset: 0, fn: ensureCoalitionTheaterCommands },
      { id: 'autonomous_agency',     cadence: 'MONTHLY',   day: 19, fn: runAutonomousAgencyCycle }, // รวม V271 (แก้ w.status === 'War')
      { id: 'oil_and_dynamic_macro', cadence: 'QUARTERLY', day: 90, fn: runDynamicMacroEvents }     // แก้ Oil Crisis Deadlock
    ]);

    // Phase 5: Warfare, Naval, Logistics & Capitulation (อ่าน Coalition Theater ล่าสุด + กรอง w.status === 'War')
    runPhase('WARFARE_LOGISTICS', world, tick, makeRng, [
      { id: 'logistics_convoys',     cadence: 'DAILY',              fn: runLogisticsConvoysAndSorties },
      { id: 'occupation_exhaustion', cadence: 'DAILY',              fn: runOccupationAndFieldArmies },
      { id: 'war_fronts_and_cap',    cadence: 'EVERY_N',   n: 3, offset: 0, fn: runMultiFrontsAndCapitulations }, // แก้ Vassalization Deadlock
      { id: 'smart_war_ai_naval',    cadence: 'EVERY_N',   n: 6, offset: 0, fn: runSmartWarAIAndCarriers }
    ]);

    // Phase 6: Reporting, Emergent Stories & Annual Digest (เห็นผลครบทุกโดเมนแล้ว 100%)
    runPhase('REPORTING', world, tick, makeRng, [
      { id: 'rich_multi_report',     cadence: 'EVERY_N',   n: 9, offset: 4, fn: runRichMultiFormatReporting },
      { id: 'emergent_stories',      cadence: 'EVERY_N',   n: 45, offset: 30, fn: detectEmergentStories },
      { id: 'annual_digest',         cadence: 'YEAR_END',           fn: generateAnnualDigest }
    ]);

    // Phase 7: End-of-Tick Maintenance, Indexing & Self-Healing (อยู่ท้ายสุดเสมอ)
    runPhase('MAINTENANCE', world, tick, makeRng, [
      { id: 'sync_city_index',       cadence: 'EVERY_N',   n: 15, offset: 0, fn: syncCityIndex },
      { id: 'compress_chronicle',    cadence: 'EVERY_N',   n: 45, offset: 35, fn: compressWorldHistoryAndChronicle },
      { id: 'validate_and_heal',     cadence: 'EVERY_N',   n: 60, offset: 0, fn: validateAndHealWorld }
    ]);
  } finally {
    rt.inStepDay = false;
    // Phase 8: True Outer Wall-Clock Telemetry (เก็บใน runtime bag ไม่รั่วเข้า deterministic state)
    const elapsed = (typeof performance !== 'undefined' ? performance.now() : Date.now()) - t0;
    recordTickTiming(rt, elapsed);
  }
}
```

**ข้อกำหนดสำคัญในการย้าย `stepDay`:**
- ย้าย `world._inTick160` ออกจาก global flag เป็นการส่ง `{ source: 'SIM_TICK', bypassCrisisGate: false }` เข้า mutators (`triggerMilitaryCoup`, `triggerArmedRebellion`, `triggerNPCFoundNewState`) โดยตรง
- ตาราง Prime Multiplier ใน `src/core/rng.js` ต้องผ่านการตรวจสอบ Uniqueness อัตโนมัติ (ห้ามเลขเฉพาะซ้ำกันเด็ดขาด)
- Registered Hooks (`hooks.register('after:POLITICS_SOCIETY', fn)`) อนุญาตเฉพาะการสังเกต/ต่อเติมแบบ Explicit ที่มีลำดับ `priority` ชัดเจน ห้าม monkey-patch `stepDay` อีกต่อไป

#### Blueprint B: ยุบ `holdParliamentSession` (3 ชั้น → 1 Canonical Function ไร้ Rollback)

**ปัญหาเดิม:** `Base` (`L4388`) ทำ Legacy No-Confidence (`retireNPC` + `promoteNPC`) → `V250` (`L29569`) บวกโบนัสที่นั่งตระกูล → `V260` (`L35702`) พยายาม Rollback การแต่งตั้งและลบข่าวที่เพดาน 480 จนเกิด `HEAD_OF_STATE` ผีซ้อน 2 คน ข่าวปลอมค้าง และทับโบนัส `V250`

**ขั้นตอน Strangler-Fig:**
1. สร้าง `holdParliamentSession(world, stateId, mode = 'auto', opts = {})` ใน `src/systems/politics/parliament.js`
2. **Eliminate Rollback by Routing Upfront:** ตัดสินใจเส้นทางตั้งแต่ต้นฟังก์ชัน (Single Dispatch):
   - หาก `mode === 'election'` หรือครบวาระ → เรียก `runNationalElection(world, stateId, opts)` โดยรวม `enrollNpcInPartyPolitics` (V270) เป็น **Pre-Step** ก่อนนับคะแนน (แก้ `R2W4-10-10`)
   - หาก `mode === 'no_confidence'` หรือ `(mode === 'auto' && isNoConfidenceTriggered(st))` → เรียก `runNoConfidence(world, stateId, opts)` โดยตรง **ห้ามรัน Legacy No-Confidence ใน Base แล้วค่อย Rollback เด็ดขาด**
   - หากเป็นวาระปกติ → คำนวณโบนัสตระกูล (`V250`) เข้าสู่ **Party Support / Coalition Seats ของระบบพรรค (`V260`) โดยตรง** แล้วเรียก `syncLegacyPolitics(world, stateId)` เพียงครั้งเดียวที่ท้ายฟังก์ชัน
3. ลบ `_origHoldParliamentSessionV250` (`L29568`) และ `_origHoldParliamentSessionV260` (`L35701`) ออกทั้งหมด พร้อม Unit Test ยืนยันว่า `countAliveHolders(st, 'HEAD_OF_STATE') === 1` เสมอ แม้ `world.chronicle.length === 480`

#### Blueprint C: ยุบ `getStateSummaryMetrics` (2 ชั้น → Pure Read-Only Selector)

**ปัญหาเดิม:** Base (`L1470`) คืน Reference ใน `world._summaryCache[stateId].data` แล้ว Wrapper `V120` (`L4364`) ทำ Read-side mutation (`ensureStateParliamentAndStrategicStatus`) และบวก `res.militaryPowerScore += Math.min(2500, warheads * 8)` ทับ Object เดิมทุกครั้งที่อ่าน

**ขั้นตอน Strangler-Fig:**
1. สร้าง `getStateSummaryMetrics(world, stateId)` ใน `src/core/selectors.js` โดยย้าย Cache ไปเก็บใน `getRuntime(world).summaryCache` (WeakMap ไม่รั่วลง Save JSON)
2. **Zero Read-Side Mutation:** ลบการเรียก `ensureStateParliamentAndStrategicStatus(world, st)` ออกจาก Selector (หน้าที่สร้างฟิลด์เริ่มต้นอยู่ที่ `worldFactory.js` และ `migration.js` เท่านั้น)
3. **Compute Complete Metric Before Caching:** คำนวณ `nuclearBonus = st.nuclear?.warheads > 0 ? Math.min(2500, st.nuclear.warheads * 8) : 0` รวมเข้าใน `militaryPowerScore` **ก่อน** เก็บลง Cache และใช้ `Object.freeze(summary)` ในโหมด Dev/Test เพื่อจับการเผลอ Mutate Cache ทันที
4. ลบ `_origGetStateSummaryMetricsV120` (`L4363`) พร้อม Unit Test เรียกซ้ำ 20 ครั้งใน tick เดียวกันแล้ว Assert ว่า `militaryPowerScore` คงที่ 100%

#### Blueprint D: ยุบ `generateSpecialChronicleReportV220` (3 ชั้น → Registry-Driven Report Generator)

**ปัญหาเดิม:** Base (`L16325`) รับ `(world, formatId, targetUri, rngInstance)` → `V260` (`L37023`) คง signature เดิมแต่ hardcode `'TH'` → `V270` (`L40619`) เปลี่ยน signature เป็น `(world, formatId, opts = {})` ทำ `opts.stateId` crash เมื่อส่ง `null`, ทิ้ง `rngInstance`, และคืน `deepReport` แทน `{ ok, formatId, entry, deepReport }`

**ขั้นตอน Strangler-Fig:**
1. สร้าง `REPORT_FORMAT_REGISTRY` ใน `src/chronicle/specialReports.js` ที่ลงทะเบียน Handler ของทุก Format (`AUTO`, `ELECTION_NIGHT`, `PARTY_BACKROOM`, `COALITION_TALKS`, `NEEDS_ASSESSMENT`, `FOUNDER_SPOTLIGHT`, `GENERATION_REPORT`, และ formats เดิมของ V220) ไว้ในตารางเดียว
2. **Canonical Polymorphic Adapter (Zero-Regression Contract):**
   ```js
   // src/chronicle/specialReports.js
   export function generateSpecialChronicleReport(world, formatId = 'AUTO', targetOrOpts = null, rngInstance = null) {
     // รองรับทั้ง legacy (world, formatId, targetUri, rng) และ v270 (world, formatId, { stateId, targetUri, rng })
     const opts = (targetOrOpts && typeof targetOrOpts === 'object')
       ? targetOrOpts
       : { targetUri: targetOrOpts };
     const rng = rngInstance || opts.rng || createSubRng(world, PRIME_SPECIAL_REPORT);
     const st = resolveTargetStateNeutral(world, opts.stateId, opts.targetUri); // ไร้ hardcode 'TH'
     const handler = REPORT_FORMAT_REGISTRY[formatId] || REPORT_FORMAT_REGISTRY.AUTO;
     const payload = handler(world, st, opts, rng);
     const entry = addChronicle(world, payload.category, payload.text, st.id, payload.meta);
     return {
       ok: true,
       formatId: payload.formatId,
       entry,
       deepReport: getChronicleDeepReport(world, entry)
     };
   }
   ```
3. Export ชื่อเดิม `generateSpecialChronicleReportV220` เป็น Alias ชี้มายังฟังก์ชันนี้เพื่อไม่ให้ `src/ui.js` หรือ Test เดิมพัง แล้วลบ Wrapper `L37022` และ `L40618` ทิ้ง

#### Blueprint E: สรุปแผนยุบ Secondary Chains ที่เหลือใน Strangler-Fig

| ห่วงโซ่เดิม | จำนวนชั้น | โมดูลปลายทาง | แนวทางยุบให้เหลือ Single Implementation |
| :--- | :---: | :--- | :--- |
| `createInitialWorld` + `migrateWorld` | 16 + 10 | `src/core/worldFactory.js` & `migration.js` | ใช้ Forward Subsystem Initializer List เดียวกัน (`v1.0 → v2.7.1`), ย้าย `validateAndHealWorld` ไปบรรทัดสุดท้าย, ตั้ง `world.autonomousSandbox = true` ตั้งแต่ Day 0, ลบ `_seedSnapshotCacheV270` asymmetry |
| `resolveEntity` + `searchAllEntities` + `getEntityBreadcrumbs` | 8 + 5 + 3 | `src/core/entityRegistry.js` | รวมภายใต้ `ENTITY_REGISTRY` ตารางเดียว ทุก Entity Type ต้องประกาศ `{ prefix, resolve, searchItems, getParentUri }` ครบทั้ง 3 ฟังก์ชันพร้อมกัน |
| `setDiplomaticStatus` | 5 | `src/systems/diplomacy/relations.js` | Merge ฟิลด์ใน `st.relations[targetId]` ไม่เขียนทับ 19 ฟิลด์, คืน `{ ok: false, blocked: true, reason }` เสมอเมื่อเกินโควตาสงคราม, สร้างสงครามผ่าน `createWarRecord()` ตัวเดียวที่สร้าง Campaign/Armies/Coalition ครบ, คืนค่า `prevAllowTruceBreak` ใน `finally` |
| `triggerMilitaryCoup` | 4 | `src/systems/politics/stabilityCoups.js` | รับ `opts = { bypassCrisisGate: false }` แทน `world._inTick160`, แก้ Sign Inversion, เพิ่ม Guard รัฐพลัดถิ่น/นายพลเกษียณ, ปลดตำแหน่งเก่าเสมอ |
| `proposeLegislationBillV230` & `holdGubernatorialElectionV210` | 2 + 3 | `src/systems/politics/` | คำนวณ Party/Separatist Winner ให้จบก่อนแล้วจึงเรียก `addChronicle` ครั้งเดียวพร้อม `personId`/`partyId` ที่ถูกต้อง (ห้ามแก้ `world.chronicle[0].text` ย้อนหลัง) |
| `runRandomEvents` | 3 (พัง) | `src/systems/society/disastersMigration.js` | ลบ Base `L7715`, Dead Wrapper `L20736–20760` และ `world._v240Handled` ให้เหลือ Implementation ของ V240 ตัวเดียว |
| `runMigrationPolicyReviewV230` | 2 | `src/systems/society/disastersMigration.js` | บังคับ fallback `SeededRNG`, เลิกเทียบ `world.chronicle.length` (แก้ 480-cap bug) โดยคืน `addedEntries` หรือติดตาม `world._chronSeq` |

### 3.3 ลำดับเฟสการย้ายระบบ (6-Stage Strangler Execution Roadmap)

| เฟส | ขอบเขตงานหลัก | เกณฑ์ผ่าน (Hard Verification Gate) |
| :---: | :--- | :--- |
| **Stage S0** | ปฏิรูป Toolchain & Build (`package.json`, `src/template.html`, `tools/build_index.js --check`, `tools/check_boundaries.js`, แยก `tests/unit/` + `tests/parity/`) | `index.html` ที่ build ใหม่ทำงานเหมือนเดิม 100%, ผ่าน `--check`, และ `tests/parity/` จับ Golden Snapshot ได้ครบ |
| **Stage S1** | แยก `src/data/*` และ `src/core/{constants,rng,runtime,selectors,entityRegistry}.js` + ยุบ `getStateSummaryMetrics` และ `ENTITY_REGISTRY` | 0 Read-Time Mutation (`militaryPowerScore` คงที่เมื่ออ่านซ้ำ 20 ครั้ง); Global Search ค้นหา `party:`/`house:`/`disaster:` เจอครบ |
| **Stage S2** | แยก `src/chronicle/*` + ยุบ `generateSpecialChronicleReportV220`, `getChronicleDeepReportV220`, `addChronicle` (atomic `_chronSeq` + `actionLedger`) | 0 `TypeError` เมื่อส่ง `null` ให้ Special Report; `chronicle[0]` ตรงกับ `actionLedgerV270` 100% |
| **Stage S3** | แยก `src/systems/{politics,diplomacy,economy,military,society}/*` + ยุบ Secondary Chains (`holdParliamentSession`, `setDiplomaticStatus`, `triggerMilitaryCoup`, `runRandomEvents`, `holdGubernatorialElection`) | 0 Ghost `HEAD_OF_STATE`; 0 `_orig*` คงค้างในระบบย่อย; 0 Circular Dependencies จาก `check_boundaries.js` |
| **Stage S4** | แยก `src/core/{scheduler,tickPipeline,worldFactory,migration,serializer,validator}.js` + ยุบ 16-Layer `stepDay`, `createInitialWorld`, `migrateWorld` และต่อสาย `WEB_LINKS_V270` ทั้ง 12 สาย | **0 `_orig*` ในทั้งโปรเจกต์**; Save JSON `< 3 MB`; Save/Load Day-365 Round-Trip 0% NPC Mutation & 0 Divergence; 3 Modulo Deadlocks ทำงานได้จริง |
| **Stage S5** | แตก `src/ui.js` ออกเป็น `src/ui/*` (Pure Observer Read-Only) และ `src/edithub/*` (Validated Command Bus) + ล้าง 262 Dead Exports & 32 Dead `uiState` fields | 0 Console Errors ใน Headless Chromium ทุกแท็บ (รวม V270 tabs); `src/ui/*` มี 0 direct writes ลง `world`; 10–20 Year Soak `< 15 ms/tick` |

## ส่วนที่ 4: กฎขอบเขตโมดูลและกราฟการพึ่งพา (Strict Module Boundary Rules & Dependency Graph)

เพื่อป้องกันไม่ให้โครงสร้างใหม่เสื่อมสภาพกลับไปเป็น Spaghetti Monolith อีกครั้ง ทุกไฟล์ใน `src/` ต้องอยู่ภายใต้ **Directed Acyclic Graph (DAG)** 5 ชั้นที่บังคับตรวจอัตโนมัติใน CI ด้วย `tools/check_boundaries.js`

### 4.1 กราฟการพึ่งพาแบบไร้การวนซ้ำ (Acyclic 5-Layer Dependency Graph)

```mermaid
graph TD
  L5_UI["Layer 5: src/ui/* (Pure Observer — Read-Only)"]
  L5_EDIT["Layer 5: src/edithub/* (God-Sandbox Command Bus)"]
  L4_ENTRY["Layer 4: src/engine.entry.js (Public Facade & Composition Root)"]
  L3_PIPE["Layer 3: src/core/tickPipeline.js, worldFactory.js, migration.js, serializer.js"]
  L2_ECON["Layer 2: src/systems/economy/*"]
  L2_MIL["Layer 2: src/systems/military/*"]
  L2_DIP["Layer 2: src/systems/diplomacy/*"]
  L2_POL["Layer 2: src/systems/politics/*"]
  L2_SOC["Layer 2: src/systems/society/*"]
  L1_CHRON["Layer 1: src/chronicle/* (Event Log & Reports)"]
  L1_CORE["Layer 1: src/core/{rng,runtime,hooks,scheduler,entityRegistry,selectors}.js"]
  L0_DATA["Layer 0: src/data/* & src/core/constants.js (Immutable Static Data)"]

  L5_UI --> L4_ENTRY
  L5_EDIT --> L4_ENTRY
  L4_ENTRY --> L3_PIPE
  L4_ENTRY --> L1_CORE
  L4_ENTRY --> L1_CHRON
  L3_PIPE --> L2_ECON
  L3_PIPE --> L2_MIL
  L3_PIPE --> L2_DIP
  L3_PIPE --> L2_POL
  L3_PIPE --> L2_SOC
  L3_PIPE --> L1_CHRON
  L3_PIPE --> L1_CORE
  L2_ECON --> L1_CHRON
  L2_ECON --> L1_CORE
  L2_MIL --> L1_CHRON
  L2_MIL --> L1_CORE
  L2_DIP --> L1_CHRON
  L2_DIP --> L1_CORE
  L2_POL --> L1_CHRON
  L2_POL --> L1_CORE
  L2_SOC --> L1_CHRON
  L2_SOC --> L1_CORE
  L1_CHRON --> L1_CORE
  L1_CORE --> L0_DATA
  L2_ECON --> L0_DATA
  L2_MIL --> L0_DATA
  L2_DIP --> L0_DATA
  L2_POL --> L0_DATA
  L2_SOC --> L0_DATA
```

### 4.2 กฎเหล็กขอบเขตโมดูล 7 ข้อ (7 Strict Architectural Boundary Rules)

1. **Zero Circular Dependencies (ห้ามวนซ้ำเด็ดขาด):** การ import ต้องไหลลงจาก Layer สูงไปต่ำเท่านั้น (`L5 → L4 → L3 → L2 → L1 → L0`) ห้ามโมดูลใน `L2` (`systems/*`) import ไฟล์ mutator ข้ามโดเมนกันโดยตรง หากระบบหนึ่งต้องการอ่านสถานะของอีกโดเมน ให้อ่านผ่าน **`selectors.js` ของโดเมนนั้น** (Pure Read-Only) หรือส่งผลกระทบข้ามโดเมนผ่าน **Domain Event / Hook (`src/core/hooks.js`)** หรือให้ **Layer 3 (`tickPipeline.js`)** เป็นตัวกลางประสานงาน (Orchestrator)
2. **Strict Separation of Pure Selectors vs State Mutators:**
   - **Pure Read-Only Selectors (`*/selectors.js`, `get*`, `compute*`, `resolve*`, `search*`, `list*`):** **ห้ามแก้ไข `world`, `st`, `city`, `npc` หรือเรียก `ensure*` / `addChronicle` โดยเด็ดขาด** (แก้ `R2W4-10-01`, `W3-06-02`, `R2W3-03-01`) และในชุดทดสอบ Unit Test จะส่ง `deepFreeze(world)` เข้าไปเพื่อยืนยันทางรันไทม์ว่า Selector ไม่แตะต้อง State แม้แต่บิตเดียว
   - **State Mutators (`run*`, `apply*`, `trigger*`, `hold*`, `enact*`, `set*`, `create*`):** เป็นกลุ่มเดียวที่แก้ไข `world` ได้ โดยต้องรับ `(world, ...args, rng)` ชัดเจน, ห้ามอ่าน/เขียน global mutable state, และต้องอัปเดตฟิลด์ที่ผูกกัน (เช่น `stability`/`governmentStability`) ผ่าน Helper เดียวกันทันที
3. **Zero Private-Key Pollution บน Serializable `world`:** ห้ามสร้างฟิลด์ `world._*` หรือ `st._*` ใหม่สำหรับเก็บ Cache, Lock, หรือ Object Reference ทั้งหมด (เช่น `summaryCache`, `stateBuckets`, `powerCache`, `reportsCache`, `inStepDay`, `tickTimesMs`) ต้องเก็บใน `src/core/runtime.js` (`WeakMap<world, RuntimeBag>`) ทำให้ `JSON.stringify(world)` สะอาด 100% โดยไม่ต้องไล่ `delete` ใน `serializeWorldForSave`
4. **Pure Observer UI Boundary (`src/ui/*`) vs Write-Only Edit Hub (`src/edithub/*`):**
   - `src/ui/*` อนุญาตให้เรียกเฉพาะ **Read-Only Selectors** และ `stepDay`/`createInitialWorld`/`migrateWorld` ผ่าน `World2026Engine` เท่านั้น **ห้ามแก้ไข property ของ `world` โดยตรง** และห้ามอ่าน `world._*`
   - ทุกการแก้ไขจากผู้เล่นต้องวิ่งผ่าน `src/edithub/commandBus.js` เท่านั้น ซึ่งบังคับตรวจ `Number.isFinite()`, ช่วงค่า (Clamp), ล้างตำแหน่งซ้อน, และบันทึก Audit Log ลง Chronicle
5. **No Monkey-Patching After Composition (`Object.freeze`):** `src/engine.entry.js` จะประกอบ Public API ของ `World2026Engine` และสั่ง `Object.freeze()` ทันที ห้ามมีรูปแบบ `const _origX = X; X = function(...)` ในซอร์สโค้ดหลังจบ Stage S4 (ตรวจจับด้วย Regex/AST ban ใน `tools/check_boundaries.js`)
6. **Zero Silent Catch & Mandatory `try/finally` on Locks:** ห้ามมีบล็อก `catch (e) {}` เปล่าในทุกโมดูล (ต้อง log ผ่าน `recordRuntimeError(world, context, err)` หรือ rethrow ในโหมด test) และทุก Re-entrancy Lock หรือ Temporary State Override ต้องอยู่ใน `try { ... } finally { ... }` เสมอ
7. **Strict Neutrality & Single Source of Truth:** ห้าม Hardcode รหัสประเทศ (`'TH'`, `'US'`, `'CN'`) ในโค้ด Logic ของ `src/systems/*`, `src/chronicle/*`, หรือ `src/ui/*` (อนุญาตเฉพาะในไฟล์ข้อมูลตั้งต้น `src/data/*`) และห้ามใช้ `w.status !== 'ended'` — ให้ใช้ Constant `WAR_STATUS.ACTIVE` (`'War'`) จาก `src/core/constants.js` เป็นแหล่งความจริงเดียว

### 4.3 Automated Boundary Gate (`tools/check_boundaries.js`)

ให้รัน `node tools/check_boundaries.js` เป็นส่วนหนึ่งของ `npm run lint` และ CI ทุก PR โดยตรวจสอบ 6 เงื่อนไขอัตโนมัติ (Exit code 1 ทันทีหากละเมิด):
1. **Cycle Detection:** ตรวจ Import Graph ทั้งหมดใน `src/` ต้องไม่มี Circular Dependency (DFS 0 cycles)
2. **Layer Direction Check:** ห้าม `L0` import `L1+`, ห้าม `L1` import `L2+`, ห้าม `L2` cross-import mutators ข้ามโดเมน, ห้าม `src/ui/*` import `src/edithub/*` mutation internals
3. **Banned Pattern Check:** ห้ามพบ `const _orig\w+\s*=` ในโมดูลที่ migrate แล้ว, ห้ามพบ `Math.random()`, ห้ามพบ empty `catch\s*(\([^)]*\))?\s*\{\s*\}`, ห้ามพบ `localStorage` ใน `src/core/*` หรือ `src/systems/*`
4. **UI Read-Only Check:** ห้ามพบการ assign `world\.\w+\s*=` หรือ `st\.\w+\s*=` ภายใน `src/ui/*`
5. **Selector Purity Check:** รัน Automated `deepFreeze(world)` Test บนทุกฟังก์ชันที่ Export จาก `*/selectors.js`
6. **Build Sync Check:** รัน `node tools/build_index.js --check` เพื่อยืนยันว่า `index.html` ซิงก์กับโมดูลใน `src/` 100%
