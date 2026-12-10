# เอกสารข้อกำหนดวิศวกรรม DEV-05: สัญญาผู้สังเกตการณ์บริสุทธิ์แบบอ่านอย่างเดียว และสถาปัตยกรรมศูนย์แก้ไข God-Sandbox แบบปลอดภัย (Pure Observer Read-Only Contract & Safe God-Sandbox Edit Hub Specification)

**รหัสเอกสาร:** `DEV-05`
**เจ้าของงาน (Role):** Sandbox Systems Engineer (`DEV-05`)
**ระบบเป้าหมาย:** World 2026 (อ้างอิงฐานโค้ด `v2.7.1` และผลตรวจสอบเชิงนิติเวชจาก `world2026_audit_pack/`)
**สถานะเอกสาร:** Read-Only Engineering Specification (ไม่มีการแก้ไขไฟล์ใดๆ ใน `world2026_dev/`)
**เอกสารหลักฐานอ้างอิง:** `OV_06`, `OV_09`, `W3_08`, `W3_09`, `R2W3_03`, `R2W3_04`, `R2W3_08`, `R2W3_09`, `W4_05`, `R2W4_05`
**เป้าหมายคะแนน:** ยกระดับเสาหลักที่ 3 (Pure Observer + Safe God-Sandbox Edit-Only) จาก **32 / 100 → 100 / 100** และมิติ Edit Hub Safety จาก **26 / 100 → 100 / 100**

## บทสรุปผู้บริหารเชิงสถาปัตยกรรม (Architectural Executive Summary)

จากการสังเคราะห์หลักฐานเชิงประจักษ์ทั้ง 10 รายงานใน `world2026_audit_pack/` พบว่าสถาปัตยกรรมฝั่ง UI และ God-Sandbox ของ World 2026 `v2.7.1` ล้มเหลวใน 2 แกนหลักที่ทำให้คะแนนเสาหลักผู้สังเกตการณ์ตกอยู่ที่ **32 / 100** (`OV_09`) และคะแนน Edit Hub อยู่ที่ **26 / 100** (`OV_06`):

1. **Observer Effect ขั้นวิกฤต (Read-Path State Corruption):** การ "เปิดดู" หน้าต่างข้อมูลขณะเกมหยุด (`tick` คงที่) กำลังแก้ไขสถานะ `world` โดยตรงผ่าน 4 P0 Read-Path Corruptors ได้แก่ การเปิดโปรไฟล์ปลดประมุขรัฐ **52/60 ประเทศ** (`R2W3-03-01`, `R2W3-09-04`), การเปิดหน้าบริษัทปั๊มทุนอาวุธและหั่นทุนบริษัทยักษ์ใหญ่ **-$83.1B (-18.5%)** (`R2W3-04-02`, `R2W3-09-01`), การอ่าน `getStateSummaryMetrics` เฟ้อพลังนิวเคลียร์ **+2,500 ต่อครั้งที่อ่าน** (`8,801 → 41,301`, `OV_09`), การเรียก `resolveEntity` ล้างข้อมูลกองทัพทั้ง 120 แห่งทำให้หน้า Army พัง **291/365 วัน (79.7%)** (`R2W3-04-01`), การแทรกข่าวปลอม `SYN_*` ลง `world.chronicle` (`R2W3-09-03`), การเรียก `Engine.ensure*` ถึง **39 จุด (20 ฟังก์ชัน)** ในเส้นทางเรนเดอร์ (`R2W3-09-08`) และการใช้ RNG ระหว่างการเรนเดอร์ UI
2. **God-Sandbox Edit Hub ไร้ขอบเขตความปลอดภัยและ AI ตาบอดต่อการแก้ไข:** Edit Hub และ Inline Entity Edit ขาดชั้น Validation (รับ `NaN`, `'1e309'`→`Infinity`→`null` เมื่อ Save/Load, Falsy-Zero 15+ จุด, Stored XSS), ทิ้ง Orphan Pointers ใน 6 ระบบย่อยและสร้าง Dual-Office Split-Brain (`R2W3-08-01`, `W4-05-01`), ยุติสงครามทิ้ง Ghost `fieldArmies` + ชน War ID (`R2W3-08-02`), บั๊กสะกด `'Collective Defence'` ลดชั้นพันธมิตรเป็น `ECONOMIC_TRADE` (`R2W3-08-05`, `R2W4-05-02`), การโอนเมืองหลวงทิ้งรัฐเดิมเหลือ 0 เมืองหลวงและกลายเป็นอมตะไม่ยอมแพ้สงคราม (`R2W4-05-03`), และเมื่อผู้เล่นแจก 500 หัวรบนิวเคลียร์ + `$5T` หรือพลิกระบอบ `DE` เป็น `Military_Junta` โลก AI ตาบอดสนิท 365 วัน (`R2W4-05-01`, `R2W4-05-04`)

ข้อกำหนดวิศวกรรมฉบับนี้กำหนดแบบพิมพ์เขียวพร้อมลงมือสร้าง (Actionable Blueprint) แบ่งเป็น 3 ส่วนหลักคือ **(1) สัญญา Zero Observer-Effect Read-Only Contract (`src/selectors/` + Dev-Mode Guards)**, **(2) API ศูนย์กลาง God-Sandbox แบบ Transactional (`applyGodEdit` + Validation + Atomic Referential Integrity + Immediate AI Re-Evaluation + Undo/Redo & Chronicle Tagging)** และ **(3) เกณฑ์ทดสอบอัตโนมัติ (CI Gatekeepers)** เพื่อล็อกคะแนน **100 / 100** อย่างถาวร

## ส่วนที่ 1: สัญญาผู้สังเกตการณ์บริสุทธิ์แบบอ่านอย่างเดียว (Zero Observer-Effect Read-Only Contract: 32/100 → 100/100)

### 1.1 สถาปัตยกรรมแยกชั้น Pure Selectors (`src/selectors/`) ออกจาก Simulation Mutators

ปัจจุบัน `src/ui.js` เรียกฟังก์ชันใน `src/engine.js` ปะปนกันโดยไม่มีเส้นแบ่งระหว่าง "ฟังก์ชันอ่าน" กับ "ฟังก์ชันเปลี่ยนสถานะโลก" ส่งผลให้เกิดการกลายพันธุ์โดยไม่ตั้งใจถึง 39+ จุด ข้อกำหนดใหม่บังคับใช้สถาปัตยกรรม **Unidirectional Observer Architecture (CQRS-Lite)** ที่แยกสิทธิ์การเข้าถึง `world` ออกเป็น 3 ชั้นอย่างเด็ดขาด:

| ชั้นสถาปัตยกรรม (Layer) | โฟลเดอร์ / โมดูลเป้าหมาย | สิทธิ์ต่อ `world` State | สิทธิ์เรียก RNG | กฎการนำเข้า (Import Boundary) |
| :--- | :--- | :--- | :---: | :--- |
| **1. Simulation Engine & Mutators** | `src/engine.js` (Tick Loop, `createInitialWorld`, `migrateWorld`) | Read / Write เฉพาะใน `stepDay()`, `init`, `migrate` | อนุญาต (`world.rng` / Deterministic `SeededRNG` เท่านั้น) | ห้ามนำเข้า UI (`src/ui.js`) |
| **2. Pure Selectors (Read-Only Projection)** | `src/selectors/*.js` (`world_selectors.js`, `entity_selectors.js`, `military_selectors.js`, `economy_selectors.js`, `npc_selectors.js`, `chronicle_selectors.js`, `map_selectors.js`) | **Strict Read-Only (`DeepReadonly<World>`)** — ห้ามเขียนลง `world` หรือ Cache บน `world` โดยตรง | **ห้ามเด็ดขาด (Zero RNG)** | อ่านได้เฉพาะ `world` และค่าคงที่ Catalog; คืนค่า Plain View-Model Object ใหม่เสมอ |
| **3. Transactional God-Sandbox Gateway** | `src/sandbox/god_edit_hub.js` (`applyGodEdit`, `EditHistoryManager`, `validators.js`, `integrity_hooks.js`) | **Transactional Write** เฉพาะเมื่อผู้ใช้ยืนยันการแก้ไขใน Edit Hub | Deterministic Sub-RNG (`hashSeed(world.seed, world.tick, txId)`) เฉพาะตอนสร้าง ID/Candidate | เป็น **ช่องทางเดียว** ที่ UI สามารถแก้ไข `world` ได้ |
| **4. Presentation UI Layer** | `src/ui.js` | **ห้ามเขียน `world.*` โดยตรงแม้แต่ 1 ฟิลด์** | **ห้ามเด็ดขาด (Zero RNG)** | อ่านข้อมูลผ่าน `src/selectors/` เท่านั้น; เขียนข้อมูลผ่าน `applyGodEdit()` เท่านั้น |

#### โครงสร้างโมดูล `src/selectors/` ที่ต้องสร้าง
1. `src/selectors/index.js`: รวม Export ทุก Pure Selector และครอบด้วย `wrapDevReadOnlyGuard(selectorFn)` เมื่อรันในโหมด Dev/Test
2. `src/selectors/state_selectors.js`: แทนที่ `getStateSummaryMetrics`, `calculateStateCombatPotential`, และ `resolveEntity('state:...')` โดยเก็บ Derived Memoization Cache ไว้ใน **`WeakMap<World, Map<string, MemoEntry>>`** แยกออกจากอ็อบเจกต์ `world` (ผูก Cache Key ด้วย `world.tick + ':' + world._mutationEpoch`) ทำให้การอ่านไม่เพิ่มคีย์ `_summaryCache` หรือ `_powerCache` ลงใน `world` และไม่แก้ข้อมูลใน Cache แบบ In-Place
3. `src/selectors/npc_selectors.js`: แทนที่ `renderNpcProfileTabsV270` fallback (`decideLifePathV270`), `ensureNPCPowerModelV200`, และ `kinV250` family lookup ด้วย `selectNpcProfileView(world, npcId)` และ `selectNpcLifePathPreview(world, npcId)` ที่คำนวณคะแนนแนวโน้มแบบ Pure 100%
4. `src/selectors/economy_selectors.js`: แทนที่ `enrichCompaniesConnectionV200` call ในหน้า Company และ `computeWorldNeedsV270` call ในหน้า Needs ด้วย `selectCompanyDossier(world, companyId)` (รองรับ fallback `world.entrepreneurV270.archive` ตาม `R2W3-04-06`) และ `selectWorldNeedsView(world)`
5. `src/selectors/military_selectors.js`: อ่านข้อมูล `armies`, `militaryUnits`, `ships`, `carriers`, `wars`, `battles`, `theaterCommands` แบบ Pure โดยไม่เรียก `ensureWorldEntityGraph`, `ensureDeepMilitaryGraphV150`, `ensureWarMultiFronts`, หรือ `ensureWarCampaignsAndBattles`
6. `src/selectors/chronicle_selectors.js`: แทนที่ `openV230SyntheticDeepModal` mutation, `watchEventsForUri` global swap, และ `generateSpecialChronicleReportV220` injection ด้วย `selectChronicleEvents(world, filterOpts)` และ `buildEphemeralReportPreview(world, formatId, focusUri)` ที่สร้าง View-Model ชั่วคราวโดยไม่แตะ `world.chronicle` หรือ `world._chronSeq`

### 1.2 แผนการแก้ไข Read-Path Mutations ที่ตรวจพบทั้งหมด (Complete Remediation Matrix)

ตารางด้านล่างระบุจุดกลายพันธุ์ขณะอ่านที่ยืนยันแล้วครบทุกจุดจาก `OV_06`, `OV_09`, `R2W3_03`, `R2W3_04`, `R2W3_09` และ `W3_09` พร้อมสัญญาการแก้ไขระดับฟังก์ชันและบรรทัดโค้ด:

| รหัสอ้างอิง | ระดับ | จุดเกิดเหตุปัจจุบัน (File & Line) | พฤติกรรมกลายพันธุ์ที่ยืนยันแล้ว | ข้อกำหนดการแก้ไข (Pure Read-Only Contract Fix) |
| :--- | :---: | :--- | :--- | :--- |
| **RO-01** (`R2W3-03-01`, `R2W3-09-04`) | **P0** | `src/ui.js:11070` (`renderNpcProfileTabsV270`) → `src/engine.js:39628–39742` (`decideLifePathV270`) | ส่ง `{ silent: true }` แต่ยังปลดประมุขรัฐ **52/60 ประเทศ** เป็น `JUNIOR_OFFICER`/`CEO_DIRECTOR`, ย้ายสัญชาติผู้นำ 1 คน, ตั้งบริษัทใหม่ 4 แห่ง, ยัด `memories` และเพิ่ม `world.lifePathV270.recentDecisions` + `world.chronicle` | 1) แยกฟังก์ชัน Pure `computeLifePathScoresV270(world, person)` ออกมาเป็น `selectNpcLifePathPreview(world, npcId)` ใน `src/selectors/npc_selectors.js` โดยห้ามเรียก RNG, ห้ามเขียน `person.*`, ห้ามเรียก `foundCompanyV270`/`enrollNpcInPartyPoliticsV270`/`recordNPCMemory` 2) ใน `renderNpcProfileTabsV270` หาก `!n.lifePathV270` ให้แสดงผลคะแนนแนวโน้มจาก Selector พร้อมป้าย `"ยังอยู่ในช่วงพิจารณาเส้นทางชีวิต"` 3) ใน `decideLifePathV270` หากจำเป็นต้องมี dry-run ให้ตรวจ `if (opts.readOnly) return { ...previewRecord };` ก่อนบรรทัด `39664` |
| **RO-02** (`R2W3-04-02`, `R2W3-09-01`) | **P0** | `src/ui.js:7373–7374` (`renderDedicatedEntityPage` — `company`) → `src/engine.js:12063–12090` (`enrichCompaniesConnectionV200`) | เรียกทุกครั้งที่เปิดหน้า Company: ปั๊มทุนบริษัทอาวุธ `+$1.2B/+1 contract` และหั่นทุนบริษัทยักษ์ใหญ่ `> $380B` ลง `-4%` (`COMP_LOCKHEED +$12B/+10 สัญญา`, `COMP_TH_DTI -$83.1B`) พร้อมแก้ `ceo._manualEconomicInfluence` | 1) **ลบ** `Engine.enrichCompaniesConnectionV200(world)` ออกจาก `src/ui.js:7374` ทันที 2) ย้ายตรรกะการปรับทุน/สัญญาและ Anti-Snowball (`* 0.96`) ไปทำงานเฉพาะในรอบรายเดือนของ `stepDay()` เท่านั้น 3) หน้า Company อ่านผ่าน `selectCompanyDossier(world, id)` แบบ Pure และแก้ไข `supplyChainRole` ให้ครอบคลุมทุก sector v2.7.0 (`R2W3-04-06`) |
| **RO-03** (`OV_09` / `R2W4-10-01`) | **P0** | `src/engine.js:1470–1477` (`getStateSummaryMetrics`) → `src/engine.js:4363–4372` (V120 Nuclear Wrapper) | บวก `m.militaryPowerScore += Math.min(2500, warheads * 8)` **ทับลงบนอ็อบเจกต์ `cached.data` เดิมแบบ In-Place** ทำให้อ่าน `US` 14 ครั้งบน tick เดียว ค่าพุ่ง `8,801 → 41,301` (`+2,500`/ครั้ง) | 1) รวมสูตรคำนวณโบนัสนิวเคลียร์เข้าเป็นส่วนหนึ่งของฐานคำนวณใน `selectStateSummaryMetrics(world, stateId)` ก่อนเก็บลง `WeakMap` Memoization Cache 2) ทุก Selector ที่คืน Object จาก Cache ต้องคืน **Frozen Object (`Object.freeze`)** หรือ Shallow Clone ใหม่ ห้าม Wrapper ใดๆ mutate อ็อบเจกต์ที่คืนจาก Cache |
| **RO-04** (`R2W3-04-01`, `R2W3-07-01`) | **P0** | `src/engine.js:4658–4740` (`ensureWorldEntityGraph`), `4783, 5028, 5095` (`resolveEntity`/`searchAllEntities`), `5179–5185` (`ensureDeepMilitaryGraphV150`) | `resolveEntity` ทริกเกอร์ `ensureWorldEntityGraph` (throttle 1 tick) ที่สร้างอ็อบเจกต์โครงเปล่า 8 คีย์เขียนทับ `world.armies` และ `world.militaryUnits` ลบ `troops`/`equipmentSummary`/`brigades` ขณะที่ `ensureDeepMilitaryGraphV150` ติด throttle 60 tick ทำให้ Army/Military Hub/Battle/Deep Chronicle พัง **291/365 วัน (79.7%)** | 1) `resolveEntity` และ `searchAllEntities` ต้องเป็น **Pure Read-Only** ห้ามเรียก `ensureWorldEntityGraph` 2) ย้าย `ensureWorldEntityGraph` และ `ensureDeepMilitaryGraphV150` ไปรันเฉพาะใน `createInitialWorld`, `migrateWorld`, และปลายรอบ `stepDay()` เมื่อมีธง `world._militaryGraphDirty === true` 3) เปลี่ยน `ensureWorldEntityGraph` เป็น **Non-Destructive Merge** คงฟิลด์เชิงลึกและ `playerEditsOverlay` เสมอ พร้อมตัดการนับซ้ำ `ARMY_*_2` ใน 34/60 รัฐ (`R2W3-04-03`) |
| **RO-05** (`R2W3-09-03`, `W3-06-04`) | **P1** | `src/ui.js:8554–8581` (`openV230SyntheticDeepModal`) และจุดเรียก 5 จุด (`9087, 9097, 9544, 9565, 9574`) | สั่ง `world.chronicle.unshift(synEv)` และ `Engine.enrichChronicleEventV220(world, synEv)` แทรกข่าวปลอม `SYN_*` ลง Live `world.chronicle` ถาวรและบวก `world._chronSeq` | สร้างฟังก์ชัน `buildEphemeralDeepReport(world, synSpec)` ใน `src/selectors/chronicle_selectors.js` คืนอ็อบเจกต์ชั่วคราว (`ephemeral: true`) ส่งตรงเข้า `openChronicleDeepReportModalV220(ephemeralEv)` โดย **ไม่แตะ `world.chronicle` และไม่บวก `world._chronSeq`** |
| **RO-06** (`R2W3-06-02`, `R2W3-09-08`) | **P1** | `src/ui.js:11308–11312` (`btnRefreshNeedsV270`) | กดปุ่ม `🔄 คำนวณใหม่` เรียก `computeWorldNeedsV270(world)` เขียนทับ `world.needsV270.global` และ `lastUpdatedTick` ทำลายข้อมูล Trend | แปลง `computeWorldNeedsV270` ให้มีโหมด Pure Selector `selectWorldNeedsSnapshot(world)` สำหรับหน้า UI หรือลบปุ่ม `btnRefreshNeedsV270` แล้วแสดงข้อมูลที่คำนวณจาก `stepDay` โดยตรง (พร้อมแก้ Schema Drift 9 ฟิลด์ใน `computeStateNeedsV270` ตาม `OV_06`) |
| **RO-07** (`R2W3-03-04`, `R2W3-03-08`, `R2W3-04-02`, `R2W3-09-08`) | **P1–P2** | 39 จุดเรียก `Engine.ensure*` ใน `src/ui.js` (20 ฟังก์ชัน) รวม `renderOverlay` (`L1120`), `renderDedicatedEntityPage` (`L6135, 6449, 6493, 7129, 7139, 7308`), `renderAlliancesWindow` (`L8199–8200`), `renderWarsWindow` (`L8028–8029`), `enrichChronicleEventV220` (`L2306, 4929, 5509`) | `renderOverlay` เขียนทับ `war.attackerPotential/defenderPotential` ทุกเฟรมที่ขยับแผนที่; `ensureNPCPowerModelV200` เพิ่ม 31 คีย์และตั้ง `youthV270` อายุ 22 ปีเป็น `'Party Leader'`; `ensurePoliticalSimulationV200` แก้ `st.factions`; `ensureLivingAlliancesAndResistanceV210` แก้ `memberStatesData` | 1) **ห้ามเรียก `Engine.ensure*` หรือ `Engine.enrich*` ใน `src/ui.js` ทุกจุด (39 → 0 จุด)** 2) สร้าง `Engine.hydrateAllWorldSubsystems(world)` ที่รันครบทั้ง 20 ฟังก์ชัน `ensure*` ในตอนจบของ `createInitialWorld()`, `migrateWorld()`, และหลัง `applyGodEdit()` / `stepDay()` เท่านั้น 3) แก้ `getFormalPositionCategory` (`engine.js:10315`) ให้แยก `CADET_TRAINEE`/`JUNIOR_OFFICER` ออกจากการเป็น `'Party Leader'` และ populate ฟิลด์ Deep Profile 11 ตัวทันทีตอนแปลง `youthV270` เป็น NPC |
| **RO-08** (`W3-07-15`, `R2W3-09-08`) | **P2** | `src/ui.js:4981–4984` (`watchEventsForUri`), `4995` (`ensureWatchlistReportChecksV210`), `5210` (`renderWatchlistWindow`) | สลับเขียนทับ `world.trackedEntities = [uri]` ชั่วคราวระหว่างเรนเดอร์ และสร้าง `world.watchlistItems = []` / `world.watchlistReportTypes` ในเส้นทางอ่าน | ปรับ `selectTrackedChronicleEvents(world, overrideUris)` รับพารามิเตอร์ `overrideUris` โดยไม่แตะ `world.trackedEntities` และย้ายการสร้าง `watchlistItems` / `watchlistReportTypes` ไปไว้ใน `hydrateAllWorldSubsystems(world)` |
| **RO-09** (`R2W3-09-06`, `W3-07-02`) | **P1** | `src/ui.js:5179–5191` (`[data-gen-special-report]`), `5613–5625` (`[data-chron-gen-special]`) → `src/engine.js:16546, 40617–40634` | ปุ่มสร้างรายงานพิเศษใน Watchlist/Chronicle เรียก `addChronicle` ฉีดข่าวลง `world.chronicle` ตามคลิกผู้เล่น + ใช้ RNG + พังใน v2.7.0 เมื่อส่ง `null` | แยกเป็น `buildSpecialReportPreview(world, formatId, focusUri)` แบบ Pure Read-Only (ไม่เรียก `addChronicle`, ไม่เรียก RNG, รับได้ทั้ง `null`/URI/Object) เพื่อเปิดอ่านใน Modal โดยไม่ปนเปื้อน `world.chronicle` |

### 1.3 กฎ Zero RNG ในเส้นทาง UI Rendering และ Pure Observer Boundary Cleanup

#### กฎห้ามใช้ RNG ในชั้น UI และ Selectors (Zero-RNG Rendering Law)
1. **ห้ามเรียก `Math.random()`, `new Engine.SeededRNG(...)`, `Date.now()` เพื่อการสุ่ม, หรือฟังก์ชัน Engine ใดๆ ที่แตะ `world.rng` ภายใน `src/selectors/` และ `src/ui.js`** โดยเด็ดขาด
2. **จุดละเมิดที่ต้องกำจัด:**
   - `decideLifePathV270` (`src/ui.js:11070`): ใช้ Softmax RNG ระหว่างเปิดโปรไฟล์ → แทนที่ด้วย `selectNpcLifePathPreview` ที่แสดงความน่าจะเป็นเชิงคณิตศาสตร์ (`probabilities: { POLITICS: 0.42, BUSINESS: 0.31, ... }`) โดยไม่ทอยเต๋า
   - `ensurePartiesV260`, `ensureWorldSystemsV230`, `ensureWorldSystemsV270` ที่ถูกเรียกจาก UI renderers (`R2W3-09-08`) → ย้ายออกจาก UI ทั้งหมด
   - `generateSpecialChronicleReportV220` (`src/ui.js:5184, 5617`) → เปลี่ยนเป็น Deterministic Read-Only Summary ที่เลือกข้อมูลตามตัวชี้วัดสูงสุดจริง (เช่น อันดับ GDP/ความรุนแรง/วันล่าสุด) แทนการสุ่ม
   - `btnTriggerAnnualRecruitmentNow` (`src/ui.js:4810–4824`) และ `btnSpawnCustomNPC` (`W3-08-12`, `W3-08-18`) ที่ใช้ `new Engine.SeededRNG(Date.now())` → ลบ `btnTriggerAnnualRecruitmentNow` ออกตาม `W3-09-03` และสำหรับ `SPAWN_NPC` ใน Edit Hub ให้ใช้ Deterministic Sub-Seed จาก `(world.seed, world.tick, world.nextId)` เท่านั้น

#### การอุดช่องรั่วขอบเขต Pure Observer & ล้าง Dead Controls (`W3_09`, `R2W3_09`)
เพื่อให้ UI นอก Edit Hub เป็น Pure Observer 100% อย่างแท้จริง ต้องดำเนินการต่อไปนี้:
1. **ย้ายและรวมศูนย์การแก้ไขทั้งหมดเข้า Edit Hub เท่านั้น:**
   - ลบ `<input id="inpNewMapCityName">` และ `<button id="btnMapToggleAddCity">` ออกจากแถบแผนที่หลัก (`index.html:223–224`, `src/ui.js:1527–1545, 1724–1728` — `R2W3-09-02`) แล้วย้ายเข้าแท็บ `Edit Hub -> Cities` พร้อมพิกัดจาก Map Picker แบบ Read-Only
   - ลบฟอร์ม Inline Edit 7 ชุดใน `renderDedicatedEntityPage` (`btnSaveInlineState/City/Person/Army/Camp/Ship/Eq` ที่ `src/ui.js:7600–7701` — `R2W3-09-06`, `R2W3-09-07`, `W3-08-11`) และเปลี่ยนปุ่ม `✏️ Edit` ที่หัวหน้า Entity Page ให้เป็น **ปุ่มทางลัดเปิด Edit Hub พร้อมโฟกัสเอนทิตีนั้น (`openEditHubForUri(uri)`)** เฉพาะประเภทที่ Edit Hub รองรับ (ตัดปัญหาปุ่มตายบน 21 ประเภทและตัดปัญหา Schema/Validation ไม่ตรงกัน `R2W3-08-12`)
2. **กำจัดปุ่มสั่งการแมนนวล (Manual Action Macros) ใน Edit Hub (`W3-09-01..04`, `W3-08-12..13`):**
   - ลบ `data-boost-comp` และ `btnTriggerAnnualRecruitmentNow` (`src/ui.js:4760–4824`) แปลงแท็บ Companies เป็นฟอร์มแก้ไขฟิลด์บริษัท v2.7.0 ผ่าน `applyGodEdit`
   - ลบ `btnEditCityMegaStockpile` และ `btnEditCampMegaStockpile` ที่แอบดูดเสบียงค่ายอื่น (`src/ui.js:3665, 3820`, `engine.js:2843–2848`) เปลี่ยนเป็นการแก้ไขตัวเลขเสบียง/ยุทโธปกรณ์เฉพาะจุดผ่าน `applyGodEdit` (หากมี Preset "Fill Stockpile" ต้องไม่แตะค่ายอื่น)
   - แปลง `btnApplyDipStatus`, `data-end-war`, `btnNewAlliance`, `btnEditNpcDismiss`, `btnEditNpcArrest` ให้ทั้งหมดผ่าน Transactional API `applyGodEdit` พร้อม Confirmation Modal และ Undo Snapshot (ดูส่วนที่ 2)
3. **เก็บกวาด Dead UI Controls, Listener Leaks & Global Pollution (`W3-09-05..12`, `R2W3-09-05`, `R2W3-09-09..10`):**
   - ลบฟอร์มตายในแผง R&D (`#rdState`, `#rdBranch`, `#rdAmount` ที่ `src/ui.js:1994–2004`) และ Legislation Console (`selRegimeTargetState`, `selRegimeTargetType`, `selRegimeSponsor`, `selPolSponsorState` ที่ `src/ui.js:9345–9451, 9556–9558`)
   - ลบ Orphan Listener `btnToggleAiTop` (`src/ui.js:1955–1959, 12303`), Dead Code `carrierMoveMode` (`L27, 1546–1560`), `allTargets`/`targetOptionsHtml` (`L2091–2104`), `bindOccupationButtons` (`L1932, 1936–1938, 2074`), Dead CSS `.map-node:hover` (`index.html:18–20`), Orphan Attributes (`data-entity-edit`, `data-deep-report-root`), Dead Variables ใน `renderWarsWindow` (`R2W3-04-08`), และ 36 Dead `uiState` Properties (`W3-09-11`)
   - แก้ Event Listener Memory Leak ใน `openFamilyTreeModalV250` (`src/ui.js:10551–10553`) โดยย้าย `modal.addEventListener('click', ...)` เข้าไปในบล็อก `if (!modal)` และย้าย Listener ปุ่มกรองพงศาวดารออกนอกลูป 21 รอบ (`W3-01-04`)
   - เชื่อม `renderWatchlistWhoDidWhatV270` (`src/ui.js:11529–11586`) เข้าหน้า Watchlist หรือลบทิ้ง (`W3-09-05`), ผูก Listener ให้ครบทั้ง 24 แท็บรวม `needs`/`founders`/`nextgen` (`W3-01-02`), แก้ข้อความ What-If/Flashpoints ตกค้าง (`W3-09-12`, `R2W3-04-08`), และครอบ `window.W26_DEBUG` (`src/ui.js:12285`) ด้วย Dev Flag เท่านั้น (คืน Read-Only Proxy ใน Production — `R2W3-09-09`)

### 1.4 กลไกป้องกันระดับ Dev-Mode & Test Suite (`Object.freeze` Proxy + Snapshot-Hash + RNG Sentinel)

เพื่อป้องกันไม่ให้เกิด Regression ด้าน Observer Effect อีกในอนาคต ให้สร้างโมดูล `src/selectors/readonly_guard.js` ที่ทำงานอัตโนมัติในสภาพแวดล้อม `NODE_ENV === 'test'` หรือเมื่อเปิด `?strictObserver=1` บนเบราว์เซอร์:

```js
// src/selectors/readonly_guard.js
/**
 * 1) Recursive Read-Only Proxy Guard:
 * ครอบ world ก่อนส่งเข้า UI Renderer หรือ Pure Selector ทุกตัว
 * จับการเขียนทับ property, deleteProperty, Array mutators (push/unshift/splice/sort),
 * Map/Set mutators และ Object.defineProperty ทันทีพร้อม Stack Trace
 */
export function createReadOnlyWorldProxy(target, path = 'world', cache = new WeakMap()) {
  if (target === null || typeof target !== 'object') return target;
  if (cache.has(target)) return cache.get(target);

  const MUTATING_ARRAY_METHODS = new Set([
    'push', 'pop', 'shift', 'unshift', 'splice', 'sort', 'reverse', 'fill', 'copyWithin'
  ]);

  const proxy = new Proxy(target, {
    get(obj, prop, receiver) {
      if (Array.isArray(obj) && MUTATING_ARRAY_METHODS.has(String(prop))) {
        return () => {
          throw new Error(`[PURE_OBSERVER_VIOLATION] Forbidden Array.${String(prop)}() at ${path}`);
        };
      }
      const val = Reflect.get(obj, prop, receiver);
      return createReadOnlyWorldProxy(val, `${path}.${String(prop)}`, cache);
    },
    set(_obj, prop) {
      throw new Error(`[PURE_OBSERVER_VIOLATION] Forbidden write at ${path}.${String(prop)}`);
    },
    deleteProperty(_obj, prop) {
      throw new Error(`[PURE_OBSERVER_VIOLATION] Forbidden delete at ${path}.${String(prop)}`);
    },
    defineProperty(_obj, prop) {
      throw new Error(`[PURE_OBSERVER_VIOLATION] Forbidden defineProperty at ${path}.${String(prop)}`);
    }
  });
  cache.set(target, proxy);
  return proxy;
}

/**
 * 2) Canonical Snapshot-Hash Guard (ใช้ใน Automated QA & Strict Mode):
 * คำนวณ SHA-256 ของ Canonical JSON ก่อนและหลังเรียก Render/Selector
 * ต้องได้ Diff = 0 bytes (100% Bit-Exact)
 */
export function canonicalWorldHash(world) {
  // ตัดเฉพาะ runtime ephemeral handles ถ้ามี แต่คง state ทั้งหมดรวมถึง chronicle, npcs, companies, armies, states
  const json = JSON.stringify(world, (_k, v) => {
    if (typeof v === 'number' && !Number.isFinite(v)) return `__NON_FINITE_${String(v)}__`;
    return v;
  });
  // ใน Node.js ใช้ crypto.createHash('sha256').update(json).digest('hex')
  // ใน Browser ใช้ FNV-1a 64-bit หรือ SubtleCrypto
  return computeFastHash(json);
}

/**
 * 3) Zero-RNG Sentinel Guard:
 * ครอบ Math.random และ world.rng.next ระหว่างการเรนเดอร์ UI ในโหมด Test
 */
export function withStrictReadOnlyAndNoRng(world, label, fn) {
  const hashBefore = canonicalWorldHash(world);
  const origMathRandom = Math.random;
  const origRngNext = world?.rng?.next;

  Math.random = () => {
    throw new Error(`[ZERO_RNG_VIOLATION] Math.random() called during read-only render: ${label}`);
  };
  if (world?.rng && typeof origRngNext === 'function') {
    world.rng.next = () => {
      throw new Error(`[ZERO_RNG_VIOLATION] world.rng.next() called during read-only render: ${label}`);
    };
  }

  try {
    const roWorld = createReadOnlyWorldProxy(world);
    return fn(roWorld);
  } finally {
    Math.random = origMathRandom;
    if (world?.rng && typeof origRngNext === 'function') {
      world.rng.next = origRngNext;
    }
    const hashAfter = canonicalWorldHash(world);
    if (hashBefore !== hashAfter) {
      throw new Error(`[SNAPSHOT_HASH_DRIFT] World mutated during "${label}" (${hashBefore} !== ${hashAfter})`);
    }
  }
}
```

**หมายเหตุประสิทธิภาพ:** ใน Production Build (`!isDevMode`) `withStrictReadOnlyAndNoRng` จะถูก bypass เพื่อไม่เพิ่ม Overhead ต่อ 25 FPS Canvas Loop แต่ใน **Automated Test Suite (`tests/test_pure_observer_contract.js`)** จะรันครอบทุก Renderer และทุก Selector แบบบังคับ 100% นอกจากนี้ในการพัฒนา ให้เปิด `deepFreeze(worldSnapshot)` ใน Unit Tests เพื่อยืนยันว่าไม่มีโค้ดส่วนใดพึ่งพาการเขียนทับอ็อบเจกต์แบบเงียบในโหมด non-strict

## ส่วนที่ 2: API ศูนย์กลาง God-Sandbox แบบ Transactional (`applyGodEdit`)

### 2.1 สถาปัตยกรรมและสัญญาของ `applyGodEdit(world, command, options)`

แทนที่ `applyPlayerEditCascade` เดิม (ที่รองรับเพียง 4 หมวด ขาด Validation และสร้างความเสียหายข้ามระบบ) และแทนที่โค้ดเขียนตรงใน `src/ui.js` ทั้งหมด ด้วยจุดเข้าออกเดียวคือ **`Engine.applyGodEdit(world, command, options)`** ในโมดูล `src/sandbox/god_edit_hub.js` โดยทำงานเป็น **Atomic Transaction 7 ขั้นตอน**:

1. **Schema & Type Validation (Pre-Flight):** ตรวจ `command.type`, ตรวจการมีอยู่ของ `targetId`, Sanitize ตัวเลข/ข้อความ/Enum ทั้งหมดก่อนแตะ `world` — หากไม่ผ่าน **Reject ทันที** คืน `{ ok: false, code: 'VALIDATION_ERROR', errors: [...] }` โดยไม่มีการแก้ไข `world` แม้แต่ 1 Byte
2. **Domain Invariant Pre-Check:** ตรวจเงื่อนไขข้ามฟิลด์ (เช่น `sponsorId !== targetId`, คู่สงครามห้ามอยู่พันธมิตรเดียวกัน, ตรวจสอบน่านน้ำสำหรับ CSG, ป้องกัน Double-Arrest บน NPC ที่ `retired`/`arrested` แล้ว)
3. **Pre-Edit Snapshot Capture (Undo Checkpoint):** บันทึก Pre-Edit Snapshot ลง `EditHistoryManager` (สำหรับคำสั่ง Destructive/Structural เก็บ Compressed World Clone หรือ Subtree Snapshot ที่ย้อนกลับได้ 100% bit-exact)
4. **Atomic Mutation Execution (Try/Catch Rollback):** เขียนค่าที่ผ่านการ Sanitize ลง `world` ภายใต้บล็อก Rollback — หากเกิด Exception กลางทาง ระบบคืนค่า `world` จาก Pre-Edit Snapshot ทันที (`Atomic All-or-Nothing`)
5. **Referential Integrity & Secondary Index Hooks:** รัน Hook รักษาความสอดคล้องของกราฟเอนทิตีทั้งหมด (Single-Capital, 6-System NPC Unassign, War Cleanup ผ่าน `endWarPeace`, Alliance Enum/Conflict, `debtToGdpPct`, `partyV260` Sync, `playerEditsOverlay` สำหรับ Save/Load)
6. **Cache Invalidation & Immediate AI Re-Evaluation:** เพิ่ม `world._mutationEpoch++`, ล้าง `_summaryCache`/`_powerCache`/`_reportsCache`/Map `terrSig`/`ownSig`/`baseKey`, ตั้ง `logisticsDirty`/`frontlineDirty`, และเรียก **`reEvaluateWorldAfterGodEdit(world, command, affectedStateIds)`** เพื่อให้ AI ภัยคุกคาม การทูต พันธมิตร ตลาดการเงิน และเสถียรภาพการเมืองตอบสนองทันทีอย่างเป็นธรรมชาติ
7. **Optional Chronicle Annotation & Audit Result:** หาก `options.annotateChronicle !== false` บันทึกรายการลง `world.chronicle` พร้อมแท็ก `isGodIntervention: true` และคืนผลลัพธ์มาตรฐาน:

```js
/**
 * สัญญา Command & Result ของ applyGodEdit
 * @param {object} world - Live World State
 * @param {{ type: string, targetId?: string, payload: object }} command
 * @param {{ annotateChronicle?: boolean, chronicleNote?: string, recordUndo?: boolean, bypassCap?: boolean }} [options]
 * @returns {{
 *   ok: boolean,
 *   txId?: string,
 *   code: 'OK' | 'VALIDATION_ERROR' | 'INVARIANT_VIOLATION' | 'NOT_FOUND' | 'EXECUTION_ERROR',
 *   warnings: string[],
 *   errors: string[],
 *   affectedStateIds: string[],
 *   aiReactionsTriggered: string[],
 *   chronicleId?: string | null,
 *   undoAvailable?: boolean
 * }}
 */
```

### 2.2 กฎ Input Validation & Sanitization (ปิด P0 `W3-08-01`, `W3-08-04`, `R2W3-08-03`, `R2W3-08-05`, `R2W3-08-11`)

#### 1) Numeric Sanitizer กลาง (ห้ามใช้ `Number(val) || fallback` ทุกจุดในโปรเจกต์)
```js
// src/sandbox/validators.js
export function sanitizeNumber(raw, spec) {
  const { min, max, integer = false, fieldName = 'value' } = spec;
  if (raw === '' || raw === null || raw === undefined || typeof raw === 'boolean') {
    return { ok: false, error: `${fieldName}: ค่าว่างหรือไม่ใช่ตัวเลข` };
  }
  const num = Number(raw);
  // ปฏิเสธ NaN, Infinity, -Infinity, '1e309' ทันที (ปิด Infinity->null Save Corruption)
  if (!Number.isFinite(num)) {
    return { ok: false, error: `${fieldName}: ค่าไม่ถูกต้อง (${String(raw)} ไม่ใช่จำนวนจริงจำกัด)` };
  }
  if (num < min || num > max) {
    return { ok: false, error: `${fieldName}: ค่าต้องอยู่ในช่วง [${min}, ${max}] (ได้รับ ${num})` };
  }
  const value = integer ? Math.round(num) : +num.toFixed(3);
  return { ok: true, value };
}
```

#### ตารางขอบเขตตัวเลขมาตรฐาน (Canonical Numeric Bounds Registry)

| กลุ่มฟิลด์ (Field Domain) | Min | Max | Integer | หมายเหตุและประเด็นที่ปิด |
| :--- | :---: | :---: | :---: | :--- |
| `st.gdpB` (GDP พันล้านดอลลาร์) | `1` | `1000000` (`$1,000T`) | `false` | ปิด `1e309`→`Infinity`→`null` และปิด floor ขัดกัน `50` vs `100` (`R2W3-08-03`, `R2W3-08-12`) |
| `st.treasuryB` (งบคลัง พันล้านดอลลาร์) | `-50000` | `500000` (`$500T`) | `false` | รองรับแจก `$5T` (`5000`) และขาดดุล แต่กัน `Infinity` |
| `st.stability`, `approval`, `legitimacy`, `coalitionStability`, `militaryLoyalty`, `readiness`, `morale`, `training`, `cohesion`, `infrastructure`, `economy` | `0` | `100` | `false` | อนุญาตค่า `0` เต็มรูปแบบ (ปิด Falsy-Zero 15+ จุด `W3-08-04`) |
| `city.popM` (ประชากรเมือง ล้านคน) | `0.01` | `150` | `false` | ปฏิเสธประชากรติดลบหรือ `0` (`W3-08-01`) |
| `city.x`, `city.y` (พิกัดแผนที่) | `0` / `0` | `1000` / `520` | `false` | ป้องกันเมืองหลุดนอกแผนที่ (`W3-08-01`) |
| `troops`, `reserveTroops`, `camp.troops` | `0` | `50000000` | `true` | ปิดทศนิยม `123.75` และปิด floor ขัดกัน `100` vs `0` (`R2W3-08-03`, `R2W3-08-12`) |
| `supplies.fuel`, `ammo`, `rations`, `spareParts` | `0` | `10000000` | `true` | บังคับ `Number()` ปิด String Concat `"500"+18000` (`R2W3-08-03`) |
| `equipment[cat][model]`, `embarkedAircraft[model]` | `0` | `100000` | `true` | ค่า `0` ให้ `delete` คีย์ทิ้งเพื่อป้องกัน Zero-Key Bloat `+86%` (`R2W3-08-10`) |
| `st.nuclear.warheads` | `0` | `20000` | `true` | รองรับแจก `500` หัวรบขึ้นไปพร้อมทริกเกอร์ AI Threat (`R2W4-05-01`) |
| `st.nuclear.defcon` | `1` | `5` | `true` | 1 = สูงสุด, 5 = ปกติ |
| `npc.age` | `18` | `110` | `true` | ปิดทศนิยม `45.8` (`R2W3-08-03`) |
| `npc.intelligence`, `ambition`, `loyalty`, `meritScore`, `knowledge.*`, `satisfaction`, `grievance` | `0` | `100` | `true` | อนุญาตค่า `0` (`W3-08-04`) |
| `spyNet.informantsCount` | `0` | `500` | `true` | อนุญาต `0` (`W3-08-04`) |
| `csg.deckCapacity` | `1` | `200` | `true` | ต้อง `>= getCarrierAircraftTotal(csg)` หรือเตือนปรับสเกล (`R2W3-08-08`) |
| `centralBank.interestRatePct` | `-5` | `100` | `false` | ครอบคลุม v2.1 Finance (`W3-08-10`) |

#### 2) String & Enum Sanitization (XSS Safety + Typo Rejection)
1. **HTML/Attribute Escaping กลาง (`src/ui.js` + `src/sandbox/validators.js`):**
   - สร้าง `escapeHtml(str)` และ `escapeAttr(str)` แปลง `& < > " '` ทุกจุดที่แทรกข้อมูลผู้ใช้ลง `innerHTML`
   - ใน `sanitizeText(raw, { maxLen = 80, allowEmpty = false })`: ตัด whitespace ส่วนเกิน, ปฏิเสธ control characters และแท็ก `<script>`/`onerror=` ดิบ, จำกัดความยาว (เช่น ชื่อเมือง `<= 60`, ชื่ออุดมการณ์/กลุ่มอำนาจ/หลักนิยม `<= 80`) ปิด Stored XSS ใน `inpEditNpcFaction`, `inpEditNpcIdeology`, `inpStDoctrine`, `inpNewMapCityName` (`R2W3-08-11`)
2. **Strict Enum Whitelist & Canonicalizer (ปิดบั๊ก `'Collective Defence'` `R2W3-08-05`, `R2W4-05-02`):**
   - **Alliance Type Enum:** รับเฉพาะค่าในชุด `['Collective Defense', 'Economic & Trade', 'Strategic Partnership', 'Supranational Union', 'Resistance Coalition']` พร้อมตาราง alias เฉพาะทางตอน Migrate เซฟเก่า (`'Collective Defence' → 'Collective Defense'`), และปฏิเสธค่าพิมพ์ผิดใน API ใหม่ทันที (พร้อมแก้ regex ใน Engine ที่ `engine.js:11786, 14419` เป็น `/defen[cs]e/i` และยึด `al.category === 'MILITARY_DEFENSE'` เป็น Single Source of Truth)
   - **Regime Category Enum:** `['Democracy', 'Constitutional_Monarchy', 'One_Party', 'Authoritarian', 'Military_Junta', 'Absolute_Monarchy']`
   - **Diplomatic Status Enum:** `['War', 'Hostile', 'Tension', 'Neutral', 'Peace', 'Truce', 'Friendly', 'Alliance']`
   - **State Policy Enum:** `['Expansionist', 'Defensive', 'Diplomatic', 'Economic_Focus', 'Isolationist', 'Neutral']`
   - **NPC Position Enum:** ตรวจกับ `Engine.POSITION_CATALOG` เท่านั้น ห้ามส่ง String อิสระ

### 2.3 Atomic Referential Integrity Hooks & Immediate AI Organic Re-Evaluation

ตารางด้านล่างกำหนดสัญญา **Atomic Integrity Hook** และ **Immediate AI Re-Evaluation Hook** สำหรับคำสั่งสำคัญทุกกลุ่มใน `applyGodEdit`:

#### 1) การโอนย้ายเมืองและเมืองหลวง (`TRANSFER_CITY`, `SET_CAPITAL`, `CREATE_CITY`) — ปิด `R2W4-05-03`, `W3-08-14`, `R2W3-08-12`
- **Atomic Referential Integrity Hook (`hookTransferCity`):**
  1. ตรวจ `oldStateId !== newStateId` และทั้งสองรัฐมีอยู่จริงใน `world.states`
  2. **Single-Capital Invariant (บังคับทุกรัฐที่มีเมือง `>= 1` ต้องมีเมืองหลวง **1 แห่งพอดี**):**
     - หากเมืองที่โอนมี `city.isCapital === true`: ตรวจรัฐใหม่ (`newStateId`) — ถ้ารัฐใหม่มีเมืองหลวงอยู่แล้ว ให้ตั้ง `city.isCapital = false` ทันที (ป้องกันรัฐใหม่มี 2 เมืองหลวงซ้ำซ้อน)
     - ตรวจรัฐเดิม (`oldStateId`) — หากไม่เหลือเมืองหลวง (`capitals.length === 0`) และยังมีเมืองอื่นเหลืออยู่ ให้เลือกเมืองที่มีคะแนน `popM * economy` สูงสุดของรัฐเดิมขึ้นเป็น `isCapital = true` ทันที และบันทึกการย้ายเมืองหลวงลง `oldState.capitalCityId` (หากไม่เหลือเมืองเลย ให้ตั้ง `oldState.isExiled = true`)
     - ปรับ `evaluateWarCapitulations` (`src/engine.js:7013–7017`) ให้ตรวจเมืองหลวงปัจจุบัน (`stateCities(world, L.id).find(c => c.isCapital)`) แทนการล็อก `continue` เมื่อ `originalOwnerId` ถูกโอน เพื่อปิดบั๊ก "รัฐอมตะไม่ยอมแพ้สงคราม" (`R2W4-05-03`)
  3. **Governor Cleanup & Reassignment:** หาก `city.governorId` เป็น NPC ที่สังกัด `oldStateId` ให้เรียก `unassignNPCFromPosts(world, oldGov)` (ล้าง `governorId` และ `assignedNodeId`) แล้วแต่งตั้งผู้ว่าฯ จาก `newStateId` ผ่าน `selectBestCandidateForRole(world, newStateId, 'CITY_GOVERNOR', city.id)`
  4. **Economic & Border Recalculation:** ปรับ `city.stateId = newStateId`, คำนวณ `city.economicOutput` และสัดส่วน GDP ที่ย้ายตามเมือง, ตั้ง `logisticsDirty = true` และ `frontlineDirty = true` บนทั้งสองรัฐ, และเพิ่ม `world._geoDirtyEpoch++` ให้ UI ล้าง `MS.terrSig` / `MS.ownSig` ทันที
  5. สำหรับ `CREATE_CITY`: เรียก `ensureCityDeepProfileV170` เติมฟิลด์ครบทั้ง 15 ฟิลด์ v1.7–v2.7 และเชื่อม `strategicRoutes` ไปเมืองที่ใกล้ที่สุดของรัฐนั้น (`W3-08-14`) ห้าม fallback ไป `'TH'`
- **Immediate AI Re-Evaluation Hook:**
  - ลดความสัมพันธ์ระหว่าง `oldState` กับ `newState` ทันที (เช่น `-35` หากเป็นเมืองหลวง หรือ `-18` สำหรับเมืองทั่วไป), เพิ่ม `historicalGrievance += 40` และ `borderTension += 35` พร้อม `syncDiplomaticTierV200`
  - สั่ง `recalculateThreatPerceptionsForStates(world, [oldStateId, newStateId, ...neighbors])` เพื่อให้รัฐเดิมและพันธมิตรประเมินการทวงคืนหรือการระดมพลในรอบถัดไปทันที

#### 2) การเปลี่ยนผู้นำ / เลื่อนตำแหน่ง / ปลด / จับกุม / คืนสถานะ NPC (`SET_NPC_POSITION`, `DISMISS_NPC`, `ARREST_NPC`, `RESTORE_NPC`, `EDIT_NPC_STATS`) — ปิด `R2W3-08-01`, `R2W3-08-04`, `R2W3-08-06`, `W3-08-03`, `W3-08-07`, `W4-05-01`, `W4-05-02`
- **Atomic Referential Integrity Hook (`hookNpcPositionAndSuccession`):**
  1. **ขยาย `unassignNPCFromPosts(world, npc)` ให้ล้างครบทั้ง 11 จุดอ้างอิง:**
     - เดิม 5 จุด: `st.positions[*]`, `world.cities[*].governorId`, `world.camps[*].commanderId`, `world.carriers[*].commanderId`, `world.companies[*].ceoId`
     - เพิ่มใหม่ 6 จุด (`R2W3-08-01`): `st.factions[*].leaderNpcId`, `world.armies[*].commanderId`, `world.militaryUnits[*].commanderId`, `world.partyV260.parties[*].leaderId`, `world.kinV250.houses[*].headOfHouseId`, และตั้ง `npc.assignedNodeId = null` (พร้อมเติมผู้แทนชั่วคราวให้ค่าย/พรรค/ตระกูลหากจำเป็น)
  2. **Zero Dual-Office Split-Brain (`SET_NPC_POSITION`):**
     - ขั้นที่ 1: เรียก `unassignNPCFromPosts(world, targetNpc)` เพื่อล้างตำแหน่งเก่าของคนที่จะขึ้นรับตำแหน่ง
     - ขั้นที่ 2: หาก `st.positions[newPosId]` (หรือ `node.governorId` / `node.commanderId` / `node.ceoId`) มีผู้ดำรงตำแหน่งเดิม (`incumbent`) อยู่และ `incumbent.id !== targetNpc.id` ให้เรียก `unassignNPCFromPosts(world, incumbent)` และลดตำแหน่ง `incumbent` เป็น `SENIOR_OFFICIAL`
     - ขั้นที่ 3: ตั้ง `st.positions[newPosId] = targetNpc.id`, อัปเดต Node Pointer (`governorId`/`commanderId`/`ceoId`) และ `targetNpc.assignedNodeId`, แล้วเรียก `promoteNPC` + `analyzeStatePowerNetwork(world, st.id)`
  3. **Safe Succession & Anti-Double-Arrest (`DISMISS_NPC` / `ARREST_NPC`):**
     - Guard: หาก `npc.retired || npc.statusState === 'arrested'` ให้ปฏิเสธด้วย `INVARIANT_VIOLATION` (`"NPC ถูกปลด/จับกุมไปแล้ว"`) ปิดบั๊ก Double-Arrest ลดขั้น ส.ส. (`R2W3-08-06`)
     - ส่ง `excludeNpcIds: [npc.id]` เข้า `selectBestCandidateForRole` เพื่อห้ามแต่งตั้งคนเดิมที่เพิ่งปลดกลับมารับตำแหน่งทันที (`W4-05-02`)
     - เรียก `unassignNPCFromPosts(world, successor)` ก่อนเลื่อนตำแหน่ง `successor` เสมอ (ปิด Dual-Office `HEAD_OF_STATE + FOREIGN_MINISTER` — `R2W3-08-01`) และหาคนมาแทนตำแหน่งที่ `successor` เพิ่งสละ
     - รองรับ `RESTORE_NPC`: คืน `retired = false`, `statusState = 'active'`, `alive = true` เพื่อให้การจับกุม/ปลดย้อนกลับได้จริง (`R2W3-08-06`)
  4. **Safe Stat Edit (`EDIT_NPC_STATS`):**
     - ซิงก์ `npc.ambition = npc.personality.ambition` เสมอ (`W3-08-07`)
     - คำนวณ Derived Abilities (`militaryAbility`, `adminAbility`, `politicalAbility`, `competence`, `strategicAbility`) ใหม่ทันทีเมื่อแก้ `intelligence` หรือ `knowledge.*` และตั้ง `npc._powerDirty = true`
     - ตั้ง `_manualRealInfluence` / `_manualPoliticalPower` / `_manualMilitaryInfluence` **เฉพาะเมื่อฟิลด์นั้นถูกเปลี่ยนจริงใน `payload`** (พร้อมปุ่ม `clearManualPowerLock: true`) ไม่ล็อกถาวรโดยไม่ตั้งใจ
     - **ปิดบั๊ก Civilian-Breaks-Army (`R2W3-08-04`):** จำกัดการอัปเดต `world.armies[*].readiness` เฉพาะเมื่อ `a.commanderId === npc.id` หรือ `npc.positionId === 'SUPREME_COMMANDER' || npc.positionId === 'DEFENSE_MINISTER'` และคำนวณจาก `baseReadiness + commanderBonus` แทนการคูณทับ `readiness * 0.7` ซ้ำๆ
- **Immediate AI Re-Evaluation Hook:**
  - เรียก `analyzeStatePowerNetwork(world, st.id)` และ `recalculateNPCPowerModel(world, npc)` ทันที
  - หากเปลี่ยน `HEAD_OF_STATE` หรือจับกุมประมุขรัฐ ให้ประเมินแรงกระเพื่อมทางการเมือง (`coalitionStability`, `factionLoyalty`, และความสัมพันธ์พันธมิตรตามอุดมการณ์ของผู้นำคนใหม่) ทันที

#### 3) การสร้าง/ยุติสงคราม และจัดการพันธมิตร (`SET_DIPLOMATIC_STATUS`, `END_WAR`, `CREATE_ALLIANCE`, `UPDATE_ALLIANCE_MEMBERS`, `DELETE_ALLIANCE`) — ปิด `W3-08-02`, `W3-08-08`, `R2W3-08-02`, `R2W3-08-05`, `W4-05-05`, `W4-05-07`, `R2W4-05-02`, `R2W4-05-05`
- **Atomic Referential Integrity Hook (`hookDiplomacyAndWar`):**
  1. **19-Field Preservation:** ใน `setDiplomaticStatus` ใช้การ Merge ฟิลด์ `{ ...(stA.relations[b] || {}), status: newStatus, score }` แทนการสร้างอ็อบเจกต์ใหม่ทับ แล้วเรียก `syncDiplomaticTierV200` ทั้งสองฝั่ง (`W3-08-02`)
  2. **Clean War Termination:** เมื่อเปลี่ยนจาก `'War'` เป็นสถานะอื่น (`Peace`/`Truce`/`Alliance`) หรือเรียก `END_WAR` ให้เรียก `endWarPeace(world, war, { reason: 'God-Sandbox Edit' })` เพื่อ:
     - ลบ `world.fieldArmies` ทุกหน่วยที่ `fa.warId === war.id`
     - ปิด `world.battles` ของสงครามนั้น (`b.status = 'ended'`) และติดแท็ก `world.theaterCommands` เป็น `status = 'ended'` (`R2W3-04-09`)
     - รีเซ็ต `city.isFrontline = false` สำหรับเมืองที่ไม่มีสงครามอื่นพาดผ่าน
     - ตั้ง `stA.truceUntil[b] = world.tick + 180` และ `stB.truceUntil[a] = world.tick + 180` พร้อมอัปเดต `world.yearStats.warsEnded++`
  3. **Collision-Free War ID & Cap Bypass:** ใช้รูปแบบ `WAR_${a}_${b}_${world.year}_${++world.nextId}` เพื่อกันชน ID เดิมในปีเดียวกัน 100% (`R2W3-08-02`) และเมื่อ `options.bypassCap === true` (God-Sandbox) ให้ข้ามเพดาน 6 สงครามโลกของ AI (`W4-05-07`)
  4. **Intra-Alliance War Resolution (`R2W4-05-05`):** เมื่อสั่ง `War` ระหว่าง `A` กับ `B` ที่อยู่ในพันธมิตรเดียวกัน ให้ขับผู้รุกราน (`A`) ออกจากพันธมิตรนั้นทันที (หรือยุบ/แยกพันธมิตรหาก `A === al.leaderId`), ลด `al.cohesion -= 35`, และเพิ่ม Guard ใน `runLivingAlliancesAndResistanceCycleV210` ห้ามบวกความสัมพันธ์หรือส่งอาวุธให้คู่ที่ `rel.status === 'War'`
  5. **Alliance Creation & Membership Integrity (`R2W3-08-05`, `R2W4-05-02`):**
     - `CREATE_ALLIANCE` บังคับตั้ง `type: 'Collective Defense'` (canonical), `category: 'MILITARY_DEFENSE'` (ตามประเภทที่เลือก), `playerEdited: true`, `leaderId` จากสมาชิกคนแรก (ไม่ hardcode `'TH'`/`['TH','US']`), และปฏิเสธหากมีสมาชิกคู่ใดกำลังทำสงครามกันอยู่
     - `UPDATE_ALLIANCE_MEMBERS` ตั้ง `al.playerEdited = true` เสมอ (ปิดสมาชิกเด้งกลับหลัง Save/Load `W3-08-08`), ปฏิเสธการเพิ่มรัฐที่กำลังรบกับสมาชิกเดิมในกลุ่ม, และหากเหลือ `members.length < 2` ให้แจ้งเตือนและเสนอ `DELETE_ALLIANCE` แทนการทิ้ง Ghost 0-Member Alliance
- **Immediate AI Re-Evaluation Hook:**
  - เรียก `evaluateStateAllianceCalculusV210` และ `calculateStateThreatPerceptionsV210` สำหรับคู่กรณีและสมาชิกพันธมิตรที่เกี่ยวข้องทั้งหมดทันที รวมถึง `evaluateAllyIntervention` เมื่อเปิดสงครามใหม่

#### 4) การแจกหัวรบนิวเคลียร์ + งบคลังมหาศาล และการแก้ไขเศรษฐกิจ/การทหาร (`EDIT_STATE_NUCLEAR`, `EDIT_STATE_ECONOMY`, `EDIT_CITY_MILITARY`, `EDIT_CAMP`, `EDIT_CARRIER`, `EDIT_EQUIPMENT_OVERRIDE`) — ปิด `R2W4-05-01`, `W3-08-05`, `W3-08-09`, `R2W3-08-07`, `R2W3-08-08`, `W4-05-06`
- **Atomic Referential Integrity Hook (`hookNuclearEconomyMilitary`):**
  1. **Nuclear & Treasury Sync:** เมื่อแก้ `st.nuclear.warheads` (เช่น +500 หัวรบ) ให้ตั้ง `st.nuclear.hasNuclear = warheads > 0`, `st.nuclear.programProgress = warheads > 0 ? 100 : st.nuclear.programProgress`; เมื่อแก้ `st.gdpB` หรือ `st.treasuryB` (เช่น `+$5T`) ให้คำนวณ `st.sovereignDebt.debtToGdpPct = +(totalDebtB / st.gdpB * 100).toFixed(1)` ทันที (`W3-08-06`)
  2. **Persistent Sandbox Overlays (`W3-08-05`, `W3-08-09`):**
     - สำหรับ `EDIT_ARMY` / `EDIT_SHIP`: เก็บ override ไว้ใน `world.playerEditsOverlay = { armies: {}, ships: {} }` และกระจายส่วนต่าง `troops` ลงค่ายสังกัด เพื่อให้ไม่ถูก `ensureDeepMilitaryGraphV150` เขียนทับและรอด 100% หลัง `serializeWorldForSave` → `migrateWorld`
     - สำหรับ `EDIT_EQUIPMENT_OVERRIDE`: เขียนลง `world.equipmentOverrides[modelId]` แทนการแก้ Singleton `Engine.EQUIPMENT_CATALOG` (`W3-08-09`, `R2W3-09-07`)
  3. **Carrier & SpyNet Domain Guards (`R2W3-08-07`, `R2W3-08-08`, `R2W3-08-09`):**
     - `CREATE_CARRIER`: ใช้ `findNearestWaterPoint(st.mapCenter)` หากประเทศไม่มีทางออกทะเลให้คืน `INVARIANT_VIOLATION` (หรือวางที่น่านน้ำสากลที่ใกล้ที่สุดพร้อม warning), ตั้งชื่อเป็นกลาง `CSG ${st.shortName} Strike Group #N` (เลิกใช้ `Chakri-Vanguard`), แต่งตั้ง `CARRIER_ADMIRAL` แยกจาก `SUPREME_COMMANDER`, และซิงก์เข้า `world.ships`/`world.navies` ทันที
     - `EDIT_CARRIER`: ตรวจ `totalEmbarked <= deckCapacity` (หากเกินให้ปฏิเสธหรือปรับ `deckCapacity` ตาม flag ที่ผู้ใช้ยืนยัน)
     - `EDIT_SPYNET`: ปฏิเสธทันทีหาก `sponsorId === targetId` (`R2W3-08-09`)
  4. **Immediate Cache Invalidation (`W4-05-06`):** เพิ่ม `world._mutationEpoch++`, ตั้ง `st.logisticsDirty = true` + `st.frontlineDirty = true`, และล้าง WeakMap Memoization Cache ของรัฐนั้นทันที
- **Immediate AI Re-Evaluation Hook (`reEvaluateNuclearAndTreasuryShock` — ปิด `R2W4-05-01`):**
  - **1) Threat Perception Engine (`calculateStateThreatPerceptionsV210`):** เพิ่ม 2 เทอมแบบไดนามิก:
    - `nuclearThreatBonus = Math.min(35, Math.round(Math.log2((other.nuclear?.warheads || 0) + 1) * 4))` (500 หัวรบ → `+35` ภัยคุกคามทันที!)
    - `treasurySurgeBonus = Math.min(20, Math.round(Math.max(0, (other.treasuryB / Math.max(50, other.gdpB)) - 0.5) * 6))` (`$5T` บน GDP `$890B` → `+20` ภัยคุกคาม!)
  - **2) Stateful Proliferation Sanctions & Neighbor Diplomacy:** หากรัฐที่ไม่ได้เป็น NPT Nuclear-Weapon State (`!st.nuclear.nptRecognized`) มี `warheads` เพิ่มขึ้นอย่างก้าวกระโดด (เช่น `delta >= 5` หรือ `warheads >= 10`) ให้เพื่อนบ้านและมหาอำนาจที่ไม่ใช่พันธมิตรประเมินการคว่ำบาตรทันที:
    - ลดความสัมพันธ์เพื่อนบ้านและคู่แข่ง `-15` ถึง `-30` (ไม่เป็น `0.00` เหมือนเดิม)
    - บังคับใช้คว่ำบาตรนิวเคลียร์ลง **ทั้ง** `st.sanctionedBy`, `st.nuclear.sanctionedBy` และ `tradeWarV230` (เชื่อมให้ `runEconomyCycle` อ่านแหล่งเดียวกัน)
    - ปรับ `formTargetedResistanceCoalitionV210` (`engine.js:14640`) ให้ประเมินจาก `threatPerception >= 65 || target.nuclear.warheads >= 50` โดย **ยกเลิกเงื่อนไขล็อก `s.gdpB < target.gdpB * 0.85`** เพื่อให้เพื่อนบ้านที่มี GDP สูงกว่า (เช่น `SA`, `TR`, `IR`, `IL`, `AE` ต่อ `IQ`) สามารถตั้งแนวร่วมต้านภัยได้จริง
  - **3) Macro-Market & Inflation Shock:** หากอัดฉีดเงินคลัง (`deltaTreasuryB / gdpB >= 0.5`) ให้กระตุ้นแรงกดดันเงินเฟ้อ (`centralBank.inflationPct`), ปรับ `bondYieldPct`, และส่งสัญญาณความผันผวนเข้า `globalFinancialSystem`

#### 5) การพลิกระบอบการปกครองและการเมือง (`SET_STATE_REGIME`, `EDIT_STATE_POLITICS`) — ปิด `W3-08-06`, `W4-05-03`, `W4-05-04`, `W4-05-08`, `R2W4-05-04`, `R2W3-08-08`
- **Atomic Referential Integrity Hook (`hookRegimeAndPolitics`):**
  1. **No Permanent Freeze (`W3-08-06`, `W4-05-04`):** **ลบ** `if (!st.playerEdited)` แบบถาวรที่ `src/engine.js:12704` แทนที่ด้วย `st.playerEditedUntilTick = world.tick + 30` สำหรับตัวแปรแรงกดดัน (หรือใช้สูตร Delta Incremental จากค่าที่ผู้เล่นตั้งเป็นฐานใหม่) และตั้ง `st.playerEditedPolicyUntilRulingChange = true` เพื่อไม่ให้ `applyRulingPartyPolicyEffectsForStateV260` เขียนทับ `st.policy` จนกว่าพรรครัฐบาลจะเปลี่ยนจริง (`W4-05-03`)
  2. **Single Source of Truth สำหรับ `coalitionStability` & Factions:** ซิงก์ `st.democracyState.coalitionStability = st.coalitionStability` เสมอ, เชื่อมสัดส่วน `st.factions` ↔ `world.partyV260.parties`, และ Normalize ผลรวม `st.factions[*].power` ให้เท่ากับ `100` (ปิดผลรวมทะลุ `475%` — `R2W3-08-08`)
  3. **Regime-Flip Structural Sync (`SET_STATE_REGIME` — ปิด `R2W4-05-04`, `W4-05-08`):**
     - เมื่อเปลี่ยนจาก `Democracy`/`Constitutional_Monarchy` เป็น `Military_Junta`/`Authoritarian`/`One_Party`:
       - ปิด/ระงับ `st.democracyState.active = false` (ไม่แสดงกล่องประชาธิปไตยซ้อนบนรัฐเผด็จการ — `R2W3-03-06`) และเปิด `st.authoritarianOpposition.active = true` / `st.underground.active = true`
       - ยุบ/ระงับรัฐสภาใน `runLegislationAndPolicyCycleV230` (ห้ามโหวตผ่าน พ.ร.บ. แบบ `261:234 เสียง` ในระบอบเผด็จการทหาร) และปรับสถานะพรรคฝ่ายค้านใน `world.partyV260` เป็น `SUSPENDED`/`UNDERGROUND` พร้อมตั้ง `seats = 0` (`R2W3-04-12`)
       - อัปเดต `st.governmentType` ให้สอดคล้องกับ `regimeCategory` ใหม่
- **Immediate AI Re-Evaluation Hook (`reEvaluateRegimeFlip`):**
  - ภายในประเทศ: ลด `st.stability -= 18`, `st.legitimacy -= 25`, เพิ่ม `st.oppositionPressure += 30` และทริกเกอร์ `pendingRiots`/การประท้วงต้านรัฐประหารในเมืองใหญ่ (เว้นแต่ผู้เล่นกำหนดค่า `stability` เองพร้อมกันในคำสั่ง)
  - ระดับพันธมิตรและโลก: ให้สมาชิกพันธมิตรประชาธิปไตย (`ALLIANCE_NATO`, `ALLIANCE_EU_SINGLE_MARKET`) ลดความสัมพันธ์ `-15` ถึง `-25`, ประเมินการคว่ำบาตร, และบังคับใช้ `exitConditions` ("เปลี่ยนระบอบการปกครอง") ใน `evaluateStateAllianceMembershipV210` ให้ระงับสมาชิกภาพหรือขับออกได้จริง (`R2W4-05-04`)

### 2.4 ขอบเขตคำสั่ง `applyGodEdit` ครบทุกโมดูล v1.0–v2.7 (ปิด Coverage Gap 9 กลุ่มใน `W3-08-10`, `R2W3-08-13`, `R2W4-05-07`)

| ลำดับ | `command.type` | แท็บ Edit Hub เป้าหมาย | ฟิลด์หลักที่แก้ไขได้ | ต้องยืนยัน (Confirm)? |
| :---: | :--- | :--- | :--- | :---: |
| 1 | `EDIT_STATE_POLITICS` / `SET_STATE_REGIME` | States & Regimes | `regimeCategory`, `policy`, `stability`, `approval`, `legitimacy`, `coalitionStability`, `militaryLoyalty`, `doctrineType`, `factions` (Auto-Normalize 100%) | เฉพาะ `SET_STATE_REGIME` |
| 2 | `EDIT_STATE_ECONOMY` / `EDIT_CENTRAL_BANK` | Finance & Central Bank *(ใหม่ v2.1)* | `gdpB`, `treasuryB`, `interestRatePct`, `inflationPct`, `fxReservesB`, `goldTonnes`, `exchangeRateIndex`, `totalDebtB` (Auto-Sync `debtToGdpPct`) | เมื่อเปลี่ยนเกิน ±50% |
| 3 | `EDIT_STATE_NUCLEAR` | States / Nuclear *(ใหม่)* | `warheads`, `defcon`, `programProgress` (พร้อม AI Threat & Sanctions Hook) | ใช่ (เมื่อ `warheads >= 10` หรือ `defcon <= 2`) |
| 4 | `EDIT_CITY` / `CREATE_CITY` / `TRANSFER_CITY` / `SET_CAPITAL` | Cities | `name`, `popM`, `infrastructure`, `economy`, `troops`, `supplies`, `stateId` (โอนเมือง), `isCapital` | ใช่ (`TRANSFER_CITY`, `SET_CAPITAL`) |
| 5 | `EDIT_CAMP` / `EDIT_ARMY` / `EDIT_SHIP` / `CREATE_CARRIER` / `EDIT_CARRIER` | Camps, Armies & Carriers | `troops`, `readiness`, `morale`, `training`, `supplies`, `deckCapacity`, `embarkedAircraft` (เก็บลง `playerEditsOverlay`) | เฉพาะ `CREATE_CARRIER` |
| 6 | `EDIT_EQUIPMENT_NODE` / `EDIT_EQUIPMENT_OVERRIDE` | Equipment (ครบ 7 หมวดรวม `ships`) | จำนวนรุ่นอาวุธต่อค่าย/เมือง (ลบคีย์ `0` อัตโนมัติ) และสเปก Override ใน `world.equipmentOverrides` | ไม่ |
| 7 | `EDIT_NPC_STATS` / `SET_NPC_POSITION` / `DISMISS_NPC` / `ARREST_NPC` / `RESTORE_NPC` / `SPAWN_NPC` | NPCs & Leadership | `name`, `age`, `stateId`, `intelligence`, `ambition`, `loyalty`, `knowledge.*`, `positionId`, ปลด/จับกุม/ปล่อยตัว | ใช่ (`DISMISS`, `ARREST`, `SET_NPC_POSITION` ระดับประมุข/ผบ.สส.) |
| 8 | `SET_DIPLOMATIC_STATUS` / `END_WAR` / `EDIT_WAR` | Wars & Diplomacy | `status`, `score`, `tradeDependency`, `militaryDependency`, `strategicObjective`, `intensity` | ใช่ (`War`, `END_WAR`) |
| 9 | `CREATE_ALLIANCE` / `UPDATE_ALLIANCE_MEMBERS` / `EDIT_ALLIANCE` / `DELETE_ALLIANCE` | Wars & Alliances | `name`, `type` (Canonical), `category`, `cohesion`, `members`, ลบพันธมิตร | ใช่ (`DELETE_ALLIANCE`) |
| 10 | `EDIT_SPYNET` | Intelligence | `informantsCount`, `covertBudgetB`, `penetration` (ตรวจ `sponsorId !== targetId`) | ไม่ |
| 11 | `EDIT_PARTY` / `EDIT_HOUSE` | Parties & Houses *(ใหม่ v2.5–v2.6)* | `supportPct`, `seats`, `status` (`ACTIVE`/`BANNED`/`UNDERGROUND`), `leaderId`, `prestige`, `wealthM`, `headOfHouseId` | ไม่ |
| 12 | `EDIT_UNDERGROUND_MOVEMENT` / `EDIT_REFERENDUM` | Movements & Crises *(ใหม่ v2.4–v2.5)* | `strength`, `phase`, `armed`, `supportPct`, สร้าง/ยุติภัยพิบัติ, เรื่องอื้อฉาว, การแปรพักตร์ | ใช่ (เมื่อเปิด/ยุติวิกฤตใหญ่) |
| 13 | `EDIT_COMPANY_V270` / `EDIT_WORLD_NEEDS` | Companies & Needs *(ใหม่ v2.7)* | `capitalB`, `solvency`, `stage`, `marketShare`, `ceoId`, `ownersV270`, `needsV270.intensity` | ไม่ |
| 14 | `EDIT_TRADE_WAR` / `EDIT_LEGISLATION` / `EDIT_REFUGEE_POLICY` / `EDIT_YOUTH` | Trade, Laws & Youth *(ใหม่ v2.3–v2.7)* | ระดับ Trade War (`0–5`), มาตรการคว่ำบาตร, นโยบายพรมแดนผู้ลี้ภัย, สถานะกฎหมาย, ฟิลด์ `youthV270` | ไม่ |

### 2.5 ระบบ Edit History / Undo-Redo และ Chronicle Annotation ("God Intervention")

#### 1) Transactional Undo / Redo Manager (`src/sandbox/edit_history.js`)
ปิดข้อค้นพบ `R2W3-08-06` (0 Confirmation, 0 Undo/Redo ทั้งโปรเจกต์) ด้วย **Bounded Ring Buffer** ที่เก็บได้สูงสุด `MAX_UNDO_DEPTH = 15` ขั้น (ปรับลดอัตโนมัติหาก Memory > 50 MB):
- **โครงสร้างรายการประวัติ (`EditHistoryEntry`):**
  ```js
  {
    txId: 'GOD_TX_2026_0001',
    tick: world.tick,
    year: world.year,
    timestampIso: '2026-12-11T00:15:26+07:00',
    command: { type, targetId, payload },
    summaryTh: 'โอนย้ายเมืองหลวง กรุงเทพฯ (TH → VN) และตั้งเชียงใหม่เป็นเมืองหลวงใหม่ของ TH',
    preSnapshotJson: '...', // Full serialized snapshot สำหรับคำสั่ง Structural/Destructive หรือ Targeted Subtree Diff
    postHash: 'sha256...',
    chronicleId: 'CHR_GOD_...',
    isDestructive: true
  }
  ```
- **กฎการทำงานของ `undoGodEdit(world)` และ `redoGodEdit(world)`:**
  1. **Tick-Guard Warning:** หาก `world.tick === entry.tick` (ผู้เล่นยังหยุดเวลาอยู่) `undoGodEdit` จะกู้คืน `preSnapshot` กลับมา **Bit-Exact 100%**, ลบ/ทำเครื่องหมาย `reverted: true` บน Chronicle Entry ที่เกี่ยวข้อง, ล้างแคชทั้งหมด และดันเข้า `redoStack`
  2. หากเวลาเดินไปแล้ว (`world.tick > entry.tick`) UI แสดงกล่องยืนยันก่อนว่า *"การย้อนกลับจะย้อนสถานะโลกกลับไปที่วันที่ X (ก่อนการแก้ไขนี้)"* เพื่อไม่ให้เกิด State Inconsistency จากการย้อนเฉพาะบางฟิลด์ข้ามเวลา
  3. ทุกครั้งที่ผู้ใช้สั่ง `applyGodEdit` ใหม่สำเร็จ ให้ล้าง `redoStack`
  4. **UI Controls ในแถบหัว Edit Hub:** ปุ่ม `↩️ ย้อนกลับ (Undo)` พร้อมจำนวนขั้นคงเหลือ, ปุ่ม `↪️ ทำซ้ำ (Redo)`, และลิ้นชัก `📜 ประวัติการแทรกแซง (Edit Log)` ที่แสดงรายการ `txId` + คำอธิบายภาษาไทย

#### 2) Confirmation Modal Gate สำหรับคำสั่งผลกระทบสูง
- สร้าง Component กลาง `openGodEditConfirmModal({ title, impactBullets, warnings, onConfirm })` (รองรับปุ่ม `Escape` และ `role="dialog" aria-modal="true"`)
- แสดงผลกระทบแบบ Preview ก่อนกดยืนยันจริง เช่น:
  - กรณี `TRANSFER_CITY` (เมืองหลวง): *"กรุงเทพฯ จะถูกโอนจาก TH ไป VN • เชียงใหม่จะถูกตั้งเป็นเมืองหลวงใหม่ของ TH อัตโนมัติ • ผู้ว่าฯ เดิมจะถูกปลดและแต่งตั้งผู้ว่าฯ ใหม่จาก VN • ความสัมพันธ์ TH–VN จะลดลง -35"*
  - กรณี `SET_STATE_REGIME`: *"เยอรมนีจะเปลี่ยนเป็นเผด็จการทหาร • รัฐสภาจะถูกระงับ • พันธมิตร NATO/EU จะประเมินการคว่ำบาตรและระงับสมาชิกภาพทันที"*

#### 3) Chronicle Annotation แบบเลือกเปิด/ปิดได้ (`⚡ God Intervention`)
- ในทุกหน้าของ Edit Hub มีตัวเลือก Global Toggle (และ Override รายคำสั่ง): **`[✓] บันทึกการแก้ไขลงพงศาวดาร (แท็ก "⚡ แทรกแซงโดยผู้สร้าง")`** (`options.annotateChronicle`, ค่าเริ่มต้น `true`)
- เมื่อเปิดใช้งาน ระบบจะบันทึกเหตุการณ์ลง `world.chronicle` ด้วยโครงสร้างมาตรฐานที่แยกออกจากเหตุการณ์ Organic ของ AI อย่างชัดเจน:
  ```js
  {
    id: `CHR_GOD_${world.tick}_${++world._chronSeq}`,
    tick: world.tick,
    year: world.year,
    category: 'GOD_INTERVENTION',
    categoryLabelTh: 'การแทรกแซงโดยผู้สร้าง (God Intervention)',
    isGodIntervention: true,
    godTxId: txId,
    godCommandType: command.type,
    stateId: primaryAffectedStateId || null,
    headline: `[⚡ God Intervention] ${summaryTh}`,
    text: detailsTh,
    refs: affectedUris
  }
  ```
- **การรองรับในหน้า Chronicle UI:** เพิ่มปุ่มฟิลเตอร์ `⚡ God Intervention` ในแถบกรองพงศาวดาร พร้อมสวิตช์ **"ซ่อน/แสดงบันทึกการแทรกแซง"** เพื่อให้ผู้สังเกตการณ์ที่ต้องการอ่านเฉพาะประวัติศาสตร์ Organic หรือต้องการเปรียบเทียบจุดเปลี่ยนจากการแทรกแซงสามารถกรองดูได้ทันทีโดยไม่ปนเปื้อนสถิติ Organic ของระบบ

## ส่วนที่ 3: เกณฑ์การตรวจสอบและชุดทดสอบอัตโนมัติ (Automated Verification & CI Gatekeepers)

เพื่อให้คะแนนเสาหลักที่ 3 คงอยู่ที่ **100 / 100** อย่างยั่งยืนและปิดจุดบอด QA (`R2W4-09-08`) ต้องเพิ่มชุดทดสอบ 2 ไฟล์ใน `tests/` และรันผ่าน 100% ทุกครั้งก่อน Build `index.html`:

### 3.1 `tests/test_pure_observer_contract.js` (Gate 3 — Zero Observer-Effect & Zero RNG)

| รหัสเคสทดสอบ | สิ่งที่ทดสอบ (Assertion) | เกณฑ์ผ่าน (Pass Criteria) |
| :--- | :--- | :--- |
| **PO-T01** | เรียก `selectStateSummaryMetrics(world, 'US')` ซ้ำ 15 ครั้งที่ `tick = 0` และ `tick = 30` | `militaryPowerScore` คงที่เท่าเดิมทุกครั้ง (`diff === 0`), Hash ของ `world` ไม่เปลี่ยน (`0 bytes diff`) |
| **PO-T02** | วนเปิด `selectNpcProfileView` + `selectNpcLifePathPreview` ครบทั้ง **60 ประมุขรัฐ** ที่ Day 0 และ Day 365 | `demoted === 0`, `emigrated === 0`, `companiesCreated === 0`, `chronicleDelta === 0`, Hash Diff = 0 |
| **PO-T03** | เปิด `selectCompanyDossier` ซ้ำ 10 ครั้งระหว่างสงคราม `US–CN` โดยมีบริษัททุน `$450B` | `COMP_LOCKHEED.capitalB` และ `COMP_TH_DTI.capitalB` คงที่ 100% (`diff === 0`) |
| **PO-T04** | รัน `stepDay` 365 วัน และเรียก `resolveEntity` / `selectArmyView` / `selectBattleDossier` ทุกวัน | **0/365 วัน Crash** (`armies[*].troops !== undefined` ครบ 100%), Hash Diff ระหว่างเรียก Selector = 0 |
| **PO-T05** | เปิด Modal รายงานเจาะลึก v2.3 (`buildEphemeralDeepReport`) และรายงานพิเศษ v2.7.0 (`buildSpecialReportPreview` ด้วย `null`, URI, Object) | `world.chronicle.length` และ `world._chronSeq` ไม่เพิ่มแม้แต่ 1 รายการ, 0 `TypeError` |
| **PO-T06** | ครอบทุก Renderer และทุก Selector ด้วย `withStrictReadOnlyAndNoRng` (Proxy + RNG Sentinel + SHA-256 Hash) | **0 `PURE_OBSERVER_VIOLATION`**, **0 `ZERO_RNG_VIOLATION`**, **0 `SNAPSHOT_HASH_DRIFT`** |
| **PO-T07** | Static AST Scan บน `src/ui.js` และ `src/selectors/` | จำนวน `Engine.ensure*` ใน `src/ui.js` = `0`, จำนวน `Math.random()` ใน `src/ui.js` & `src/selectors/` = `0`, จำนวน `btnSaveInline*` / `btnMapToggleAddCity` นอก Edit Hub = `0` |

### 3.2 `tests/test_god_edit_hub_safety.js` (Gate 4 — Validation, Atomic Integrity, AI Reaction & Undo)

| รหัสเคสทดสอบ | สิ่งที่ทดสอบ (Assertion) | เกณฑ์ผ่าน (Pass Criteria) |
| :--- | :--- | :--- |
| **GE-T01 (Fuzzing)** | ส่ง `NaN`, `Infinity`, `-Infinity`, `'1e309'`, `-999`, `123.75` (ในฟิลด์ int), `'Collective Defence'`, `<img src=x onerror=1>` เข้า `applyGodEdit` ทุก `command.type` | ปฏิเสธค่าผิดทุกตัวด้วย `code: 'VALIDATION_ERROR'` (0 Byte Mutated); ยอมรับค่า `0` ในฟิลด์ที่อนุญาต (`stability: 0`, `informantsCount: 0`); Save/Load ไม่มี `null` |
| **GE-T02 (Capital Transfer)** | รัน `applyGodEdit(w, { type: 'TRANSFER_CITY', targetId: 'CITY_TH_BKK', payload: { newStateId: 'VN' } })` แล้วเดิน 365 วัน | `TH` มีเมืองหลวงใหม่ 1 แห่ง (`thCapitals.length === 1`), `VN` มีเมืองหลวง 1 แห่ง (`vnCapitals.length === 1`), `bkk.governorId` สังกัด `VN`, ความสัมพันธ์ `TH–VN` ลดลงทันที, และ `TH` ยังยอมแพ้สงครามได้ตามปกติ |
| **GE-T03 (NPC Succession)** | รัน `ARREST_NPC` และ `DISMISS_NPC` บน `HEAD_OF_STATE` และ `SUPREME_COMMANDER`, ทดสอบ Double-Arrest, และแก้ `loyalty` ของพลเรือน 3 ครั้ง | `0` Orphan Pointers ในทั้ง 11 ระบบ, `0` Dual-Officeholders, `dismissed` ไม่แต่งตั้งคนเดิมกลับ, Double-Arrest ถูกปฏิเสธด้วย `INVARIANT_VIOLATION`, `ARMY_US_1.readiness` ไม่ลดจากการแก้พลเรือน |
| **GE-T04 (War & Alliance)** | สร้างพันธมิตร `Collective Defense` (`TH+US`), เปิดสงคราม `MM→TH`, เปิดสงคราม `US→FR` (ใน NATO), แล้วสั่ง `END_WAR` และเปิดศึกซ้ำในปีเดียว | `category === 'MILITARY_DEFENSE'`, `US` ประเมินช่วยรบด้วย `treatyObligation === 82`, `US` ถูกขับ/แยกจาก NATO เมื่อรบกับ `FR`, `END_WAR` ล้าง `fieldArmies`/`isFrontline` เหลือ `0`, War ID รอบ 2 ไม่ชนรอบ 1 |
| **GE-T05 (500 Nukes + $5T AI Shock)** | รัน `EDIT_STATE_NUCLEAR` (`warheads: 500`) + `EDIT_STATE_ECONOMY` (`treasuryB: 5000`) บน `IQ` แล้วเดิน 365 วันเทียบ Baseline | `threatPerception` ของเพื่อนบ้านพุ่งทันที, ความสัมพันธ์ `IR/SA/TR/IL/US` ลดลงจริง (ไม่เท่า `0.00`), เกิด Sanctions ใน `st.sanctionedBy` และ `tradeWarV230`, และมี Counter-Coalition เกิดขึ้นได้ |
| **GE-T06 (Regime Flip)** | รัน `SET_STATE_REGIME` พลิก `DE` เป็น `Military_Junta` แล้วเดิน 365 วัน | `democracyState.active === false`, พรรคฝ่ายค้านถูกระงับ (`seats === 0`), สภาไม่โหวตผ่าน พ.ร.บ. แบบประชาธิปไตย, `stability` ลดลงและเกิดแรงต้าน, `NATO/EU` ลดความสัมพันธ์และประเมินลงโทษ |
| **GE-T07 (Undo/Redo & Save/Load)** | รันชุดคำสั่ง `applyGodEdit` 5 ขั้น → `undoGodEdit` 5 ขั้น → `redoGodEdit` 3 ขั้น → `serializeWorldForSave` → `migrateWorld` | หลัง Undo 5 ขั้น Hash ของ `world` ตรงกับก่อนแก้ **100% Bit-Exact**; หลัง Redo + Save/Load ค่าที่แก้ไขทั้งหมด (รวม `armies`/`ships`/`equipmentOverrides`/`alliances`) คงอยู่ 100% และมีแท็ก `isGodIntervention: true` ใน Chronicle เมื่อเปิด option |

## ลำดับขั้นการลงมือพัฒนา (Implementation Roadmap สำหรับทีม DEV-05)

1. **Sprint 1 — Read-Only Isolation & Crash Zero (เป้าหมาย: 32 → 70/100):** สร้าง `src/selectors/` + `readonly_guard.js`, ปิด P0 Read-Path Corruptors ทั้ง 4 จุด (`RO-01` ถึง `RO-04`), ลบ `Engine.ensure*` ทั้ง 39 จุดออกจาก `src/ui.js` ไปไว้ใน `hydrateAllWorldSubsystems`, และเปิดใช้งาน `tests/test_pure_observer_contract.js`
2. **Sprint 2 — Transactional `applyGodEdit` Core & Integrity Hooks (เป้าหมาย: 70 → 90/100):** สร้าง `src/sandbox/god_edit_hub.js`, `validators.js`, `integrity_hooks.js`, `edit_history.js`, เชื่อมทุกคำสั่ง Edit Hub เข้า Gateway เดียว, ย้าย `+เพิ่มเมือง` และแปลง Inline Edit 7 ชุดเป็นปุ่มลิงก์เข้า Edit Hub, และแก้บั๊ก P0/P1 ของ Edit Hub ครบทุกข้อ
3. **Sprint 3 — Immediate AI Organic Reaction, v2.1–v2.7 Coverage & CI Gates (เป้าหมาย: 90 → 100/100):** เพิ่ม AI Re-Evaluation Hooks (500 Nukes/`$5T`, Capital Transfer, Regime Flip, Intra-Alliance War), ขยาย UI Edit Hub ให้ครบ 14 กลุ่มคำสั่ง v2.1–v2.7 พร้อม Confirmation Modal, Undo/Redo, และ Chronicle `⚡ God Intervention` Filter, แล้วล็อกด้วย `tests/test_god_edit_hub_safety.js`
