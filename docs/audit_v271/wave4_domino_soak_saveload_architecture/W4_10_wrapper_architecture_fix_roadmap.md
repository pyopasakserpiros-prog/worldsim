# รายงานการตรวจสอบ (Audit Report) — Auditor W4-10
**ขอบเขต:** Master Architecture, 16-Layer Wrapper Stacking Order (`src/engine.js`), Structural Debt & Prioritized GitHub / AGY Fix Roadmap
**เป้าหมาย:** World 2026 `v2.7.1` (`world2026_dev/` — Read-Only Audit) | **วันที่ตรวจสอบ:** 2026-12-10

---

## บทสรุปผู้บริหาร (Executive Summary)

จากการตรวจสอบสถาปัตยกรรมระดับมหภาคของ `world2026_dev/` (`src/engine.js` 41,564 บรรทัด, `src/ui.js` 12,445 บรรทัด, `src/geo_data.js`, `tools/build_index.js`, `index.html` 54,604 บรรทัด) และเชื่อมโยงกับผลการตรวจสอบจาก Wave 1–3 (รวม 406 ข้อค้นพบ / 64 P0) พบว่าความเสี่ยงเชิงโครงสร้างที่ใหญ่ที่สุดของโปรเจกต์ไม่ได้เกิดจากบั๊กเฉพาะจุด แต่เกิดจาก **รูปแบบการขยายระบบแบบ Incremental Monkey-Patch Stacking** ต่อเนื่องตั้งแต่ `v1.0.0` จนถึง `v2.7.1` ภายในไฟล์เดียว:

- **`stepDay` ถูกห่อซ้อน 16 ชั้น** (1 base + 15 wrappers) พร้อม **64 scheduled tick hooks** ที่รันแบบ LIFO pre-hook + post-hook
- **`createInitialWorld` ถูกห่อซ้อน 16 ชั้น** ขณะที่ **`migrateWorld` ถูกห่อเพียง 10 ชั้น** (ขาด `v1.1`–`v1.5` และรัน `validateAndHealWorld` กลางสาย)
- **มี `_orig*` monkey-patches มากถึง 98 จุด** ใน `src/engine.js` กระจายอยู่บนฟังก์ชันแกนหลักอย่าง `resolveEntity` (7 ชั้น), `setDiplomaticStatus` (4 ชั้น), `triggerMilitaryCoup` (3 ชั้น), `holdParliamentSession` (2 ชั้น), และ `getChronicleDeepReportV220` (2 ชั้น)

การตรวจสอบเชิงลึกพบข้อค้นพบด้านสถาปัตยกรรมที่ยืนยันแล้ว **9 รายการ** (`P0`: 2 | `P1`: 4 | `P2`: 3 | `P3`: 0) พร้อมแผน **GitHub / AGY Remediation Roadmap 5 เฟส (Phase 0 -> Phase 4)** ที่จัดลำดับตาม Dependency Graph เพื่อไม่ให้การแก้บั๊กเกิด Regression ข้ามระบบ

---

## ส่วนที่ 1: แผนที่สถาปัตยกรรม Wrapper Stacking & Call Order (`src/engine.js`)

### 1.1 ตารางลำดับการซ้อนทับของ `stepDay` (16 ชั้น)

เมื่อ UI หรือ Test เรียก `Engine.stepDay(world, rngInstance)` ระบบจะเข้าจากชั้นนอกสุด (**Layer 16: v2.7.1**) ลงไปยังฐาน (**Layer 1: v1.0.0**) แล้วจึงคลายออก (Unwind) จาก **Layer 1 -> Layer 16**:

| ลำดับเข้า (Call) | เวอร์ชัน | ช่วงบรรทัด | Pre-Hook (ก่อน `_origStepDay`) | Post-Hook (หลัง `_origStepDay`) | RNG & Multiplier |
| :---: | :---: | :---: | :--- | :--- | :--- |
| 16 | `v2.7.1` | `L40991–L40998` | ตั้ง `world.autonomousSandbox = true` | `runAutonomousFullAgencyCycleV271` (`t%30===19`, `t%90===19`) | **เมิน `rngInstance`**, `* 193877` |
| 15 | `v2.7.0` | `L40733–L40759` | `if (!world._v270) ensureWorldSystemsV270` | Weekly/Monthly Entrepreneurs & Needs (`t%7===2`, `t%30===25/27/28`) | **เมิน `rngInstance`**, `* 179424673` |
| 14 | `v2.6.0` | `L37083–L37105` | `if (!world._v260) ensureWorldSystemsV260` | Party weekly/monthly & Influence Web (`t%7===1`, `t%30===8/23`) | **เมิน `rngInstance`**, `* 15485863` |
| 13 | `v2.5.0` | `L29623–L29658` | `if (!world._v250) ensureWorldSystemsV250` | Succession, Hostage, Referendum, Terror, Movement, Feuds (`%5/%3/%7/%9/%15/%30`) | `rngInstance \|\| ...`, `* 1299709` |
| 12 | `v2.4.0` | `L24524–L24564` | `if (!world._v240) ensureWorldSystemsV240` | Disasters (`%2`), Epidemics (`%5`), Bond Decay (`t%30===14`), Scandal/Defect/Assassinate (`%7/%11/%13`) | `rngInstance \|\| ...`, `* 104729` |
| 11 | `v2.3.0` | `L20813–L20838` | `if (!world._v230) ensureWorldSystemsV230` | Summits (daily + `%10`), Visits (`%20`), TradeWar (`%5/%30`), Migration (`%15/%30`), Legislation (`%12`) | `rngInstance \|\| ...`, `* 9973` **(ซ้ำ v1.0.x)** |
| 10 | `v2.2.0` | `L16597–L16606` | `if (!world._v220) ensureChronicleV220` | `runRichMultiFormatReportingCycleV220` (`t%9===4`) | `rngInstance \|\| ...`, `* 9421` |
| 9 | `v2.1.0` | `L14942–L14965` | `if (!world._v210) ensureWorldSystemsV210` | Finance (`t%30===14`), Regional (`%40`), Alliances (`%28`), Coalition Theater (`t%6===0`) | `rngInstance \|\| ...`, `* 8837` |
| 8 | `v2.0.0` | `L12667–L12750` | `if (!world._v200) ensureWorldSystemsV200` | Tier 0/1 NPC (`%15`), PolSim2.0 (`%25`), Covert/Allies (`%35`), Anti-Snowball & `detectEmergentStories` (`%45`) | `rngInstance \|\| ...`, `* 6151` **(ซ้ำ v1.1.0)** |
| 7 | `v1.7.0` | `L10134–L10173` | `if (!world._v170) ensureWorldSystemsV170` | WarEsc (`%6`), Readiness (`%15`), CityAI (`%20`), EconNet (`%30`), Factions (`%30`), `compressWorldHistoryAndChronicle` (`%45`), `validateAndHealWorld` (`%60`) | `rngInstance \|\| ...`, `* 4999` |
| 6 | `v1.6.0` | `L7784–L7830` | `ensureTrackers`, `if (!world._v160) ensureWorldSystemsV160`, `_inTick160 = true` | Occupation, Exhaustion, FieldArmies (daily), CounterOff (`%6`), Capitulate (`%3`), Carriers (`%6`), `syncCityIndex` (`%15`), Monthly (`t%30===5`), `runCoupWatch` (`%30`), StateAI (`%60`), `generateAnnualDigest` | **เมิน `rngInstance`**, `* 6271` |
| 5 | `v1.4.0` | `L6010–L6018` | — | `runSmartWarAI` (`t%6===0 && wars.length > 0`) | `rngInstance \|\| ...`, `* 8191` |
| 4 | `v1.2.0` | `L4625–L4644` | — | DEFCON update + `holdParliamentSession` (`t%45===0`) | `rngInstance \|\| ...`, `* 4099` |
| 3 | `v1.1.0` | `L4250–L4320` | — | `ensureDynastyTracking` (`%60`), Blockades/ArmsDeals/Unrest (`t%20===0`) | `rngInstance \|\| ...`, `* 6151` |
| 2 | `v1.0.x` | `L3949–L3993` | — | `ensureWarMultiFronts` (`t%3===0`), NPC Psychology & Spontaneous Coup (`t%15===0`) | `rngInstance \|\| ...`, `* 9973` |
| 1 | `v1.0.0` (Base) | `L2727–L2819` | — | **`world.tick += 1`**, Date, `runAnnualGenerationalAndCareerCycle` (`dayOfYear > 365`), Carriers, Convoys, Sorties, Logistics, `evaluateNPCUnifiedMind`, Tax (`%30`), `metrics.tickTimesMs` | `rngInstance \|\| ...`, `* 7919` (ก่อน tick++) |

---

## ส่วนที่ 2: ข้อค้นพบเชิงสถาปัตยกรรม (Architectural Findings)

### `W4-10-01` — ลำดับการทำงานของ Mid-Stack Maintenance, Reporting และ Reverse-Order Lazy Migration ใน `stepDay`
**ระดับความรุนแรง:** P0
- **ตำแหน่ง:** `src/engine.js:L7787–L7828` (v1.6.0), `L10136–L10170` (v1.7.0), `L12745` (v2.0.0), `L16603` (v2.2.0), `L2736` (v1.0.0), `L40735` (v2.7.0)
- **หลักฐานและสาเหตุ:**
  1. **Mid-Stack Maintenance & Healing:** ฟังก์ชันซ่อมแซมและจัดดัชนีโลกทั้งหมดถูกรันในชั้นกลางแทนที่จะอยู่ท้ายสุดของ tick:
     - `syncCityIndex(world)` รันที่ **Layer 6 (`L7807`)** ก่อนระบบยึดครอง/แยกตัว/ภัยพิบัติใน Layer 7–16
     - `compressWorldHistoryAndChronicle(world)` รันที่ **Layer 7 (`L10166`)** ก่อนที่ Layer 8–16 (`v2.0`–`v2.7.1`) จะเขียน Chronicle ประจำวัน
     - `validateAndHealWorld(world, rng)` รันที่ **Layer 7 (`L10170`)** ก่อน Layer 8–16 ทำให้ Entity, พรรคการเมือง, หรือผู้ดำรงตำแหน่งที่ถูกสร้างหรือทำพังใน `v2.0`–`v2.7.1` (เช่น รัฐแยกตัวใหม่ใน `v2.5`, รัฐประหารใน `v2.5/v2.6`, ผู้ประกอบการใน `v2.7.0`) ไม่ผ่านการ Heal ในรอบนั้นทันที
  2. **Mid-Stack Reporting:** `detectEmergentStories` (`L12745`, Layer 8) และ `runRichMultiFormatReportingCycleV220` (`L16603`, Layer 10) รัน **ก่อน** Layer 11–16 (การทูต/กฎหมาย `v2.3`, ภัยพิบัติ/คดีอื้อฉาว `v2.4`, ราชวงศ์/เอกราช `v2.5`, พรรค `v2.6`, ผู้ประกอบการ `v2.7.0`, ไซเบอร์/อวกาศ `v2.7.1`) เช่นเดียวกับ `generateAnnualDigest` (`L7828`, Layer 6) ที่รันก่อน Layer 7–16 ในวันขึ้นปีใหม่
  3. **Reverse-Order Lazy Migration:** การเช็ค `if (!world._vXXX) ensureWorldSystemsVXXX(world)` ใน Pre-hook ของ Layer 15 -> Layer 6 ทำให้เมื่อโหลดเซฟเก่าแล้วเข้า `stepDay()` โดยไม่ผ่าน `migrateWorld()` ระบบจะรัน `ensureWorldSystems` **ย้อนลำดับจาก `V270 -> V260 -> ... -> V170 -> V160`** (ยืนยันซ้ำกับ `W1-01-03`)
- **แนวทางแก้ไข:** ยുบ Wrapper 16 ชั้นเป็น **Single Explicit Tick Pipeline** ที่แบ่ง Phase ชัดเจน: (1) Forward Migration Guard -> (2) Calendar/Annual -> (3) Daily Physics/Logistics -> (4) Economy/Finance -> (5) Politics/Diplomacy/Society -> (6) Warfare/Fronts -> (7) Reporting/Stories -> (8) `syncCityIndex` -> `compressWorldHistoryAndChronicle` -> `validateAndHealWorld` -> Metrics

### `W4-10-02` — Ordering Hazards, Cadence Collisions และ Duplicate Work ข้ามชั้นใน 1 Tick
**ระดับความรุนแรง:** P0
- **ตำแหน่ง:** `src/engine.js:L3955–L3956`, `L4634–L4635`, `L6014–L6015`, `L7802–L7806`, `L10144–L10145`, `L12702–L12743`, `L14951–L14961`, `L24541–L24548`, `L40778–L40903`
- **หลักฐานและสาเหตุ:**
  1. **War & Theater Command Order Inversion:** ในรอบ `t % 6 === 0` (`L6014`, `L7802`, `L7806`, `L14960`): `runSmartWarAI` (Layer 5) และ `runCarrierPatrols` (Layer 6) ประมวลผลการรบ **ก่อน** `ensureCoalitionTheaterCommandsV210` (Layer 9 `L14961`) จะสร้าง/อัปเดตคำสั่งแนวร่วม ทำให้ AI รบด้วยข้อมูล Theater เก่า 1 รอบ (ประกอบกับ `W1-08-02` ที่ `combatMultiplier` ยังไม่ถูกเชื่อมเข้าสมรภูมิ)
  2. **Finance vs Disaster Bond Yield Inversion (`t % 30 === 14`):** `runGlobalFinanceAndCurrencyCycleV210` (Layer 9 `L14952`) คำนวณดอกเบี้ยพันธบัตรและ Credit Rating **ก่อน** Layer 12 (`L24541–L24548`) จะลดค่า `st._disasterBondYieldAddV240` และ `st.sovereignDebt.bondYieldPct` บน tick เดียวกันเป๊ะ
  3. **24-Tick Stability Field Desync:** Layer 8 (`L12702–L12703`) ซิงก์ `st.governmentStability = st.stability` และ `st.publicApproval = st.approval` เฉพาะเมื่อ `t % 25 === 11` ทำให้ระบบที่อ่าน `governmentStability` (v2.0–v2.6) กับระบบที่แก้ `stability` (ทุกชั้นอื่น) ค่าคลาดเคลื่อนกันนานถึง 24 วัน
  4. **Duplicate Work & Status Filter Drift:** `ensureWarMultiFronts` รันทั้งใน Layer 2 (`t % 3 === 0`) และ `ensureWarMultiFrontsV200` ใน Layer 8 (`t % 35 === 19`); `runRnDCycle` รันทั้งใน Layer 6 (`t % 30 === 5`) และซ้ำใน v2.7.1 (`L40903+`); ขณะที่ v1.2.0 (`L4634`), v1.7.0 (`L10145`), v2.0.0 (`L12730`) วนลูป `world.wars` โดยไม่กรอง `w.status === 'War'` และ v2.7.1 (`L40779`) เช็ค `w.status !== 'ended'` (ตัวเล็ก) ทั้งที่ `endWarPeace` ตั้งค่า `'Ended'` (ตัวใหญ่)
- **แนวทางแก้ไข:** รวมศูนย์ Cadence Scheduler เป็นตารางเดียว, ย้าย `ensureCoalitionTheaterCommandsV210` และ `disasterBondYield` decay มาก่อน Combat/Finance, ซิงก์ `governmentStability`/`publicApproval` ผ่าน helper เดียวหลัง mutator, และมาตรฐาน `w.status === 'War'` ทุกจุด

### `W4-10-03` — ห่วงโซ่ Monkey-Patch รอง (Secondary `_orig*` Chains 80+ จุด) ทำลาย Data Contract และเกิด Dead Code
**ระดับความรุนแรง:** P1
- **ตำแหน่ง:** `src/engine.js:L5893–L36927` (`resolveEntity` 7 ชั้น), `L5999–L20693` (`setDiplomaticStatus` 4 ชั้น), `L7302–L36110` (`triggerMilitaryCoup` 3 ชั้น), `L36330` & `L40530` (`resolveBehindTheScenesSponsorV230`), `L36949` & `L40589` (`getChronicleDeepReportV220`), `L37022` & `L40618` (`generateSpecialChronicleReportV220`)
- **หลักฐานและสาเหตุ:** นอกจาก `stepDay` / `createInitialWorld` / `migrateWorld` ยังมีการเขียนทับฟังก์ชันเดียวกันซ้ำหลายเวอร์ชันภายในไฟล์เดียวถึง ~60 จุด:
  1. `setDiplomaticStatus` ถูกห่อ 4 ชั้น (`V140`, `V160`, `V210`, `V230`) แต่ตัวฐานยังคงเขียนทับอ็อบเจกต์ `st.relations[targetId]` ทั้งก้อน ทำลายฟิลด์ Diplomacy 2.0 ทั้ง 19 ฟิลด์ (`W1-09-02`, `W3-08-02`)
  2. `resolveBehindTheScenesSponsorV230` ถูกห่อใน `V260` (`L36330`) แล้วถูกห่อทับอีกชั้นใน `V270` (`L40530`) โดยที่สัญญาข้อมูลไม่ตรงกันจนกลายเป็น Dead Code พัง 3 ชั้น (`W2-04-03`)
  3. `getChronicleDeepReportV220` และ `generateSpecialChronicleReportV220` ถูกห่อทับใน `V260` และ `V270` (`L40589`, `L40618`) ทำให้โครงสร้าง `rep.perspectives` และ return signature เปลี่ยนไปจน UI ใน `src/ui.js` เกิด `TypeError` และแสดงผลว่างเปล่า (`W3-07-01`, `W3-07-02`)
  4. `resolveEntity` ถูกห่อซ้อนถึง 7 ชั้น (`V140`, `V170`, `V200`, `V210`, `V220`, `V230`, `V260`) ทำให้เมื่อเพิ่ม entity ใหม่ใน `v2.7.0` หรือตกหล่นในบางชั้น การ Routing และ Breadcrumbs เกิด inconsistency (`W3-04-01`)
- **แนวทางแก้ไข:** ยุบรวมฟังก์ชันที่ถูก `_orig*` ห่อซ้อนทั้งหมดให้เหลือ Single Implementation ต่อหนึ่งฟังก์ชัน พร้อมกำหนด JSDoc/Schema Contract ชัดเจน และลบ dead wrapper layers ทิ้ง

### `W4-10-04` — ความไม่สมมาตรระหว่าง `createInitialWorld` (16 ชั้น) กับ `migrateWorld` (10 ชั้น) และ Round-Trip Loss
**ระดับความรุนแรง:** P1
- **ตำแหน่ง:** `src/engine.js:L472–L40723` (`createInitialWorld` 16 ชั้น), `L7842–L40731` (`migrateWorld` 10 ชั้น), `L2915–L2955` (`serializeWorldForSave`)
- **หลักฐานและสาเหตุ:**
  1. `createInitialWorld` ผ่าน 16 ชั้น (`v1.0.0` ถึง `v2.7.0`) แต่ `migrateWorld` เริ่มต้นที่ `v1.6.0` (`L7842`) และมีเพียง 10 ชั้น ทำให้ขาดการเรียก `ensureStateStrategicResources` (`v1.1.0 L4091`), `ensureDynastyTracking` (`v1.1.0 L4092`), `ensureWorldEntityGraph` (`v1.3/1.4 L5095`), และ `ensureDeepMilitaryGraphV150` (`v1.5 L6024`)
  2. `validateAndHealWorld(world)` ถูกเรียกใน `migrateWorld` ชั้นที่ 2 (`L10180`, v1.7.0) **ก่อน** ที่ชั้นที่ 3–10 (`v2.0`–`v2.7.0`) จะรัน ทำให้ข้อมูลที่เพิ่งถูกสร้างใน `v2.0`–`v2.7.0` ไม่ถูกตรวจสอบหลังโหลดเซฟ
  3. `serializeWorldForSave` (`L2925`) ทำ `JSON.parse(JSON.stringify(world))` ทั้งก้อน (12.88 MB บน Day 0 เกินโควต้า `localStorage` 5–10 MB ตาม `W3-01-01`) แล้วค่อยลบ `dynasties`, `navies`, `airForces`, `armies`, `militaryUnits`, `ships` และตัดทิ้ง non-enumerable `_worldRefV260` ทำให้หลังโหลดเซฟสถานะโลกไม่เหมือนเกมใหม่ (`W1-01-01`)
- **แนวทางแก้ไข:** ให้ `migrateWorld` รันครบทุก subsystem ตามลำดับ `v1.1 -> v2.7.1`, ย้าย `validateAndHealWorld` ไปบรรทัดสุดท้ายของ `migrateWorld`, ผูก `_worldRefV260` ก่อน fast-path ใน `ensurePartiesV260`, และแยก Save Schema ที่บีบอัด/ตัด derived caches ก่อน `JSON.stringify`

### `W4-10-05` — Silent Exception Swallowing (`try/catch` เปล่า) และ Cache Loss Vulnerability
**ระดับความรุนแรง:** P1
- **ตำแหน่ง:** `src/engine.js:L1621` (`addChronicle`), `L7881` (`executeTacticalBattle`), `L15306` (`ensureWarCampaignsAndBattles`), `L40713–L40720` (`_seedSnapshotCacheV270`); `src/ui.js:L12411` (`localStorage.setItem`)
- **หลักฐานและสาเหตุ:**
  1. **กลืน Error เงียบ 5 จุดสำคัญ:** `addChronicle` กลืน error จาก `enrichChronicleEventV220` (`L1621`); `executeTacticalBattle` กลืน error จาก `postBattleEffects` (`L7881`); `L15306` กลืน error จาก `ensureWarCampaignsAndBattles`; และ `ui.js:L12411` กลืน `QuotaExceededError` ตอนบันทึกเซฟ แล้วแสดง Toast ว่าบันทึกสำเร็จทั้งที่ `localStorage` ล้มเหลว (`W3-01-01`)
  2. **Cache Loss ใน `createInitialWorld` v2.7.0 (`L40713–L40720`):** ลบ `world._summaryCache`, `world._stateBuckets`, `world._powerCache`, `world._reportsCache` ก่อนเรียก `_v8ModV270.serialize(world)` แล้วคืนค่ากลับภายนอก `finally` พร้อม `catch (e) {}` เปล่า หาก serialize โยน error cache ทั้ง 4 จะหายถาวร
- **แนวทางแก้ไข:** ย้ายการคืนค่า cache ใน `L40713–L40720` เข้าบล็อก `finally`, เพิ่มตัวนับ `world.metrics.suppressedErrors` + `console.warn` ใน dev/test mode, และแยก Save error handler ใน `ui.js:L12411` ให้แจ้งเตือนผู้ใช้จริงเมื่อ `localStorage` เต็ม

### `W4-10-06` — โครงสร้าง Monolith (`engine.js` 41.5K บรรทัด / `ui.js` 12.4K บรรทัด) และ State Pollution
**ระดับความรุนแรง:** P1
- **ตำแหน่ง:** `src/engine.js` (41,564 บรรทัด, 2.69 MB), `src/ui.js` (12,445 บรรทัด, 795 KB), `world._*` (31 transient keys), `_exportedEngineObjV250` (`L24571`, `L41501+`)
- **หลักฐานและสาเหตุ:**
  1. **Monolith Over-Coupling:** ระบบทั้งหมดจาก 16 เวอร์ชันถูกต่อท้ายลงใน IIFE เดียวกันของ `src/engine.js` ทำให้ไม่มี Module Boundary, ค้นหาจุดแก้ไขยาก, และเกิด Bug ที่ซ้ำซ้อนกันข้ามเวอร์ชัน (เช่น Hardcode `'TH'` กว่า 15 จุด, `FORMAL_POSITION_MAP_V200` ถูกเขียนทับใน `v2.5`, `clamp` หายใน `ui.js` Scope)
  2. **Transient vs Persistent State Mixing:** `world` มีฟิลด์ `world._*` มากถึง **31 ตัว** ปะปนกันระหว่าง Schema Migration Flags (`_v160.._v270`), Runtime Caches (`_summaryCache`, `_stateBuckets`, `_powerCache`, `_reportsCache`, `_capCityCacheV250`, `_deepGraphTick`, `_entityGraphTick`), และ Re-entrancy Locks (`_inTick160`, `_inEnsureDeepV150`, `_inHandleSuccessionV250`, `_v240Handled`, `_oppV240`) ซึ่งหลายตัวหลุดเข้าไปใน JSON Save File และต้องคอยตามลบเฉพาะกิจ
  3. **Export Mutation Pattern:** `_exportedEngineObjV250` ถูกประกาศที่ `L24571` แล้วค่อยเติม/แก้ไขภายหลังแทนที่จะเป็น Immutable Export Object
- **แนวทางแก้ไข:** แยก `engine.js` ออกเป็นโมดูลย่อยตาม Domain (เช่น `core/`, `world_data/`, `economy/`, `military/`, `politics/`, `society/`, `chronicle/`) แล้ว bundle ด้วย `esbuild` หรือ build script, และแยก `world._runtime` (non-enumerable WeakMap/Transient container) ออกจาก Serializable `world` State

### `W4-10-07` — Build Pipeline Footgun (`tools/build_index.js` vs `index.html` 54,604 บรรทัด)
**ระดับความรุนแรง:** P2
- **ตำแหน่ง:** `tools/build_index.js:L1–L13`, `index.html` (54,604 บรรทัด, 4.99 MB)
- **หลักฐานและสาเหตุ:**
  1. `tools/build_index.js` อ่าน `index.html` **เป็นทั้ง Template และ Output File (In-Place Overwrite)** และใช้ Regex แบบ non-greedy `/<script>([\s\S]*?)<\/script>/g` แทนที่ `<script>` 3 บล็อกแรก
  2. หากในอนาคตโค้ดใน `src/engine.js`, `src/geo_data.js`, หรือ `src/ui.js` มีสตริง literal `</script>` (เช่นใน HTML report template หรือ RegExp) การรัน `node tools/build_index.js` ครั้งถัดไปจะ **ตัด `<script>` ผิดตำแหน่งและทำลาย `index.html` ทันที**
  3. ขาด Automated Pre-Commit / CI Check ว่า `index.html` ซิงก์กับ `src/*.js` เสมอ (แม้ ณ วันที่ตรวจสอบยังซิงก์ตรงกัน 100%)
- **แนวทางแก้ไข:** แยก `src/template.html` ที่มี placeholder tokens (`/*__ENGINE_JS__*/`, `/*__GEO_DATA_JS__*/`, `/*__UI_JS__*/`) ออกมาต่างหาก, ใช้ String Replacement แบบไม่ผ่าน Regex, และเพิ่ม `--check` mode ใน `build_index.js`

### `W4-10-08` — RNG Injection Bypass, Seed Multiplier Collisions และ Benchmark Under-Reporting 3.7x
**ระดับความรุนแรง:** P2
- **ตำแหน่ง:** `src/engine.js:L2728–2816`, `L3952`, `L4253`, `L7797`, `L12673`, `L20817`, `L37087`, `L40737`, `L40995`
- **หลักฐานและสาเหตุ:** (ยืนยันร่วมกับ `W1-01-04` และ `W1-01-06`)
  1. ชั้น `v1.6` (`L7797`), `v2.6` (`L37087`), `v2.7.0` (`L40737`), `v2.7.1` (`L40995`) สร้าง `new SeededRNG(...)` ใหม่โดย **ไม่เช็ค `rngInstance || ...`** ทำให้ Unit Tests ที่ inject mock RNG คุมชั้นเหล่านี้ไม่ได้
  2. ตัวคูณ `6151` ซ้ำใน `v1.1.0` (`L4253`) และ `v2.0.0` (`L12673`), ตัวคูณ `9973` ซ้ำใน `v1.0.x` (`L3952`) และ `v2.3.0` (`L20817`) ทำให้เกิด PRNG Stream Collision; และการใช้ `(world.seed || 2026)` เปลี่ยน `seed === 0` เป็น `2026`
  3. `world.metrics.tickTimesMs` จับเวลา `t0`–`t1` เฉพาะใน Base `stepDay` (`L2728–L2816`) **ไม่รวม Wrapper อีก 15 ชั้น** ทำให้รายงาน `avgTickMs` ต่ำกว่า Wall-Clock Time จริง ~3.7 เท่า (`2.74 ms` vs `10.12 ms`)
- **แนวทางแก้ไข:** บังคับใช้ `rngInstance || new SeededRNG((world.seed ?? 2026) + ...)` พร้อม prime multiplier เฉพาะตัวในทุก Sub-Phase และย้ายตัวจับเวลา `tickTimesMs` ไปหุ้มที่ชั้นนอกสุดของ `stepDay`

### `W4-10-09` — Calendar Drift 5 วัน/ปี, ข้ามวันแรก `2026-01-01` และ Cadence Collisions
**ระดับความรุนแรง:** P2
- **ตำแหน่ง:** `src/engine.js:L478–L481`, `L2731–L2737`, `L6014`, `L7806`, `L14951`, `L14960`, `L24541`, `L40807`, `L40903`
- **หลักฐานและสาเหตุ:**
  1. `createInitialWorld` ตั้ง `dayOfYear: 1` (`2026-01-01`) แต่ Base `stepDay` บวก `world.dayOfYear += 1` ก่อนคำนวณวันที่ (`L2732`) ทำให้ Tick แรกกลายเป็น `2026-01-02` ข้ามวันแรกของปีเสมอ
  2. ปฏิทินใช้ 365 วัน/ปี (`L2733`) แต่วงจรรายปีบางส่วนใช้ `t % 360 === 180` เกิด Calendar Drift 5 วัน/ปี
  3. เกิด Frame-Time Spike จาก Cadence Collisions ที่ `t % 6 === 0` (4 ระบบ), `t % 30 === 14` (2 ระบบ), `t % 30 === 19` vs `t % 90 === 19` (ซ้ำซ้อน)
- **แนวทางแก้ไข:** Increment `dayOfYear` หลังจำลองวันแรก หรือเริ่มที่ `dayOfYear: 0`, ผูกงานรายปีกับ `world.dayOfYear`, และกระจาย Modulo Offsets ให้ไม่ชนกัน

---

## ส่วนที่ 3: GitHub / AGY Remediation Roadmap (5 Phases — Dependency-Ordered)

แผนแก้ไขฉบับนี้ออกแบบให้ทีมวิศวกร / AGY สามารถแตกเป็น GitHub Issues & PRs ตามลำดับ Dependency ได้ทันที โดย **ห้ามข้ามเฟส** เพื่อป้องกันปัญหา Schema มั่วหรือ UI พังซ้ำระหว่างแก้:

### Phase 0: P0 Hotfixes, Safety Guards & Crash Blockers (เร่งด่วนสุด — ปลดล็อกแอปให้รันและทดสอบได้)
> **เป้าหมาย:** หยุด Crash, หยุดการกลืน Error, หยุดการแก้สถานะโลกตอนอ่าน (Pure Observer), และปลดล็อก Save/Load + Tab v2.7.0

- [ ] **P0-1: แก้ UI Crashes & Unreachable Tabs**
  - ส่ง/ประกาศ `clamp` ใน `src/ui.js` แก้ `ReferenceError` ใน `renderNpcProfileTabsV270` (`W3-03-01`)
  - เชื่อมปุ่ม/ทางเข้าแท็บ v2.7.0 (`Needs`, `Founders`, `NextGen`) บนทั้ง Desktop & Mobile (`W3-06-01`)
  - แก้ `openV230SyntheticDeepModal` / `renderNpcProfileTabsV270` ห้ามแก้ไข `world` หรือยัด Chronicle ตอนเปิดอ่าน (`W3-06-02`)
  - แก้ `getChronicleDeepReportV220` / `generateSpecialChronicleReportV220` ใน `v2.7.0` ให้ตรง Contract ของ UI (`W3-07-01`, `W3-07-02`)
- [ ] **P0-2: อุดช่องโหว่ Pure Observer, Stored XSS & Silent Save Failure**
  - เพิ่ม `escapeHtml()` / `escapeAttr()` ครอบทุก User/Entity/Chronicle string ที่เรนเดอร์ผ่าน `innerHTML` (`W3-07-03`)
  - แสดง Error จริงเมื่อ `localStorage.setItem` โยน `QuotaExceededError` ใน `ui.js:L12411` และเพิ่มปุ่ม Export/Import JSON (`W3-01-01`, `W4-10-05`)
  - ย้ายการคืนค่า cache ใน `_seedSnapshotCacheV270` (`L40713–L40720`) เข้า `finally` และเพิ่ม error logging ให้ `catch` เปล่า (`W4-10-05`)
- [ ] **P0-3: หยุด Bug ที่ทำลาย Simulation ทันทีที่กด Play**
  - แก้ Sign Inversion ใน `triggerMilitaryCoup` (รัฐประหารต้อง *ลด* เสถียรภาพ/ความนิยม ไม่ใช่ `+20/+30`) + เพิ่ม Guard ห้ามรัฐพลัดถิ่น/ไร้ทัพ/นายพลเกษียณก่อรัฐประหาร + ปลด `PRIME_MINISTER` เดิม (`W2-02-02`, `W2-02-03`, `W2-02-04`)
  - หยุดการสุ่มเปลี่ยนระบอบประเทศเล็ก (`gdpB < 800`) ทุก 12 วันเมื่อเสถียรภาพสูง (`W2-02-01`)
  - แก้ Infinite Money Glitch ใน `dump_bonds` / `currency` (`W1-04-02`) และพายุหักเงิน `-$8B/เมือง` (`W1-03-02`) และ Floor Teleport `$5B` ในบริษัท (`W1-03-01`)
  - แก้ `setDiplomaticStatus` (`W1-09-02`, `W3-08-02`) ให้ merge แทนการเขียนทับอ็อบเจกต์ `relations` ทั้งก้อน
  - แก้ `applyPlayerEditCascade`, `createCustomCity`, `promoteNPC` ให้ validate `NaN`/ค่าติดลบ และปลดตำแหน่งเก่าเสมอ (`W3-08-01`, `W3-08-03`)

### Phase 1: Data, Schema & Save/Load Integrity (วางรากฐานข้อมูลให้ตรงกัน 100%)
> **เป้าหมาย:** แก้ Schema Mismatch ระหว่าง Engine/UI/Save, กำจัด Dangling IDs, และยุติ Reverse-Order Migration

- [ ] **P1-1: Unify `migrateWorld` & `createInitialWorld` + Save Compression**
  - รวม `createInitialWorld` และ `migrateWorld` ให้เรียก `ensure*` ครบทุกเวอร์ชันตามลำดับเดินหน้า `v1.0 -> v2.7.1`, ย้าย `validateAndHealWorld` ไปท้ายสุดของ `migrateWorld` (`W1-01-03`, `W4-10-04`)
  - ลบ `EU` ค้างใน `navies`/`airForces`/`ships` (`W1-02-01`) และแก้ไข `state.region` ที่แตกกระจาย (`W1-02-02`)
  - ผูก `_worldRefV260` ก่อน fast-path ใน `ensurePartiesV260` และซิงก์ `world.aiSandbox` กับ `world.autonomousSandbox` เป็น Single Source of Truth (`W1-01-01`, `W1-01-02`)
  - ลดขนาด Save File จาก 12.88 MB ให้ต่ำกว่า 3 MB (ตัด derived graphs, `world._*` transient flags, และ empty equipment keys ก่อน `JSON.stringify`) (`W3-01-01`, `W4-10-04`)
- [ ] **P1-2: แก้ Schema Mismatch ระดับ Core & UI**
  - แก้ฟิลด์ธนาคารกลางและหนี้สาธารณะให้ตรงกันระหว่าง Engine, Chronicle และ `renderFinanceWindow` (`W1-04-01`, `W3-05-01`)
  - แก้ `FORMAL_POSITION_MAP_V200` ไม่ให้ถูกเขียนทับด้วย Object (`W2-01-03`) และแก้ `fillInstitutionalVacancies` ไม่ให้ปล่อย 12 ตำแหน่ง ครม./CEO ว่างถาวร (`W2-01-02`)
  - แก้ `convertYouthToNpcV270` ให้รักษาชื่อ-นามสกุล/ตระกูล ตรง Schema `kinV250` และปลดล็อกเพดาน `youthV270.length < 400` (`W2-06-01`, `W2-10-02`, `W2-10-03`)
  - แก้ `ensureWorldEntityGraph()` ไม่ให้เขียนทับ `world.armies`/`world.militaryUnits` ทิ้งกองทัพแยกตัว (`W1-05-01`)
- [ ] **P1-3: Reference Integrity & Lifecycle Cleanup**
  - แก้ Dangling IDs หลัง NPC ตาย/ถูกลบ (`capStateAliveNpcsV250`, GC v2.7.0, `world.powerNetworks`) และหลัง `executeStateUnification` / `executeClusterIndependenceV250` (`W1-09-01`, `W2-01-04`, `W2-06-02`, `W2-07-01`, `W2-07-02`)
  - ป้องกันผู้ดำรงตำแหน่งซ้อน (Duplicate Post Holders & Duplicate Party Leaders) และการแปรพักตร์เป็น `'EXILE'` ที่ระบบไม่รองรับ (`W2-01-01`, `W2-05-02`, `W2-05-03`)

### Phase 2: Strict Neutrality & Pure Observer Compliance (ความเป็นกลาง 100% และไร้การบังคับ)
> **เป้าหมาย:** ล้าง Hardcode `'TH'` / Bias ต่อมหาอำนาจ และลบปุ่ม/กลไกควบคุมผู้เล่นที่ขัดหลัก Pure Observer

- [ ] **P2-1: กำจัด `'TH'` Hardcode & Player-State Bias**
  - ลบการอ้างอิง `'TH'` / `world.states.TH` แบบ Hardcode ทั้งหมดในระบบกฎหมาย (`W2-04-04`), ผู้ประกอบการ (`W2-10-04`), Watchlist, R&D Panel (`W3-05-03`), และ UI Default Selection (`uiState.currentEntityUri`) ให้ใช้ Dynamic First-Active State หรือ World Overview
  - ปิดการแจกโบนัส/กฎหมายวันแรกให้มหาอำนาจแบบไม่สมมาตร (`W2-04-04`)
- [ ] **P2-2: Pure Observer Enforcement**
  - ลบปุ่มควบคุมตาย (`#rdState`, `#rdBranch`, ฯลฯ) และ dead UI listeners (`W3-05-03`, `W3-09`)
  - ตรวจสอบให้แน่ใจว่า Player Edit ทำได้เฉพาะใน **Edit Hub / God-Sandbox** และเมื่อแก้แล้วไม่ถูก AI เขียนทับภายใน 60 tick หรือหายหลัง Save/Load (`W3-08`)

### Phase 3: Wrapper Flattening, Domino Chains & Organic AI Symmetry (รื้อสถาปัตยกรรม Tick และความสมจริง)
> **เป้าหมาย:** แกะ Wrapper 16 ชั้นเป็น Tick Pipeline เดียว แก้ Ordering Hazards และเชื่อมผลกระทบลูกโซ่ (Domino Effects) ให้ครบวงจร

- [ ] **P3-1: Flatten 16-Layer `stepDay` & Secondary `_orig*` Chains (`W4-10-01`, `W4-10-02`, `W4-10-03`)**
  - ยุบ `stepDay` 16 ชั้นเป็น Single Deterministic Pipeline ที่มีลำดับ Phase ชัดเจน:
    1. Forward Migration Guard -> 2. Calendar & Annual Cycle -> 3. Economy, Supply & Finance (รวม Disaster Bond Decay ก่อน Finance) -> 4. Politics, Parties, Legislation & Society -> 5. Diplomacy, Intel & Coalition Theater Commands -> 6. Warfare, Naval, Sorties & Battles -> 7. Reporting & Emergent Stories -> 8. `syncCityIndex` -> `compressWorldHistoryAndChronicle` -> `validateAndHealWorld` -> Total Tick Metrics (`W4-10-08`, `W4-10-09`)
  - ยุบ `_orig*` chains ของ `resolveEntity`, `setDiplomaticStatus`, `triggerMilitaryCoup`, `holdParliamentSession`, `resolveBehindTheScenesSponsorV230` (`W2-04-03`) ให้เหลือ Single Implementation
  - มาตรฐาน `w.status === 'War'` ทุกจุด (`W1-01-05`) และแก้ `rngInstance` + prime multipliers (`W4-10-08`)
- [ ] **P3-2: เชื่อม Domino Chains ที่ขาดตอน (Economy, Military, Politics)**
  - **Economy & Finance:** หักดอกเบี้ยหนี้สาธารณะจริง + Sovereign Default (`W1-04-03`), แก้การกระจาย 16 Sectors ให้เกิดครบ (`W2-10-01`)
  - **Military & Logistics:** เชื่อม `recalculateUnitCombatPowerV200` กับคลังเสบียงจริง (`W1-07-01`), หักยอดสูญเสียในสมรภูมิออกจากกำลังพล-คลังอาวุธ-ประชากร-GDP (`W1-08-01`), เชื่อม `overCapacityPenalty` (`W1-05-02`) และ Coalition `combatMultiplier` (`W1-08-02`), ตรวจภูมิศาสตร์/ระยะทางเรือบรรทุกเครื่องบิน/ปิดล้อมทางทะเลเฉพาะตอนสงคราม (`W1-06-01`, `W1-06-02`, `W1-08-03`), ห้ามขายอาวุธให้ศัตรูและตรวจเจ้าของปลายทางขบวนขนส่ง (`W1-07-02`, `W1-07-03`)
  - **Politics & Society:** ป้องกัน Infinite Law Stacking (`W2-04-01`), ลบ `if (count === 0)` fallback ที่ปั๊มค่าให้ `parties[0]` (`W2-05-01`), ห้ามผู้ว่าฯ ที่ตาย/ติดคุกชิงผู้นำ (`W2-03-01`), ตรวจสิทธิ์เจ้าของเมืองในขบวนการ/ประชามติ (`W2-07-03`), แก้ระบบผู้ลี้ภัย/ภัยพิบัติ (`W2-08`) และคดี/ลอบสังหารไม่ให้วางแผนฆ่าตัวเอง (`W2-09`)

### Phase 4: UI/UX Polish, Modularization & Long-Horizon Stability (ความเสถียรระยะยาว 20+ ปี)
> **เป้าหมาย:** ทำให้ UI แสดงผลครบ 100%, โค้ดแยกโมดูลดูแลรักษาง่าย, และรัน Soak Test 20 ปีได้โดยไม่เสื่อม

- [ ] **P4-1: Map, Entity Pages & Localization Fixes**
  - แก้สีแผนที่รัฐแยกตัวใหม่ (`ST_*`), เมืองที่ `assimilation >= 100`, ล้าง `originalOwnerId` หลังรวมมหาสหพันธรัฐ, และแก้ป้าย/พิกัด `CITY_EU_BR` & `CITY_JP_YOK` (`W3-02-01`–`W3-02-04`)
  - แก้ช่องค้นหาใน `renderCitiesWindow` / `renderFinanceWindow` ไม่ให้ทำลาย DOM ของตัวเอง (`W3-05-02`), เปิดหน้า Entity ครบทุกประเภท (`W3-04-01`), และขัดเกลาภาษาไทย/Mobile UX (`W3-10`)
- [ ] **P4-2: Modularization & Build Safety (`W4-10-06`, `W4-10-07`)**
  - แยก `src/template.html` ออกจาก `index.html` และเปลี่ยน `tools/build_index.js` ให้ไม่ใช้ Regex `</script>` พร้อม `--check` flag
  - ทยอยแตก `src/engine.js` (41.5K บรรทัด) เป็น Domain Modules และแยก `world._runtime` ออกจาก Serializable State
- [ ] **P4-3: Automated Verification Gates (เกณฑ์ผ่านก่อนปล่อย Release)**
  1. **Unit & Contract Gate:** ทดสอบ `createInitialWorld`, `migrateWorld` (จากเซฟเก่า v1.6–v2.6), Save/Load Round-Trip (ขนาดไฟล์ < 3 MB, จำนวน entity/units/dynasties เท่าเดิม 100%)
  2. **Determinism & RNG Gate:** รัน 2 seeds x 365 ticks ซ้ำ 2 รอบ ต้องได้ hash ตรงกัน 100% แม้ส่ง `mockRng`
  3. **20-Year Soak Test Gate (7,300 ticks):** ตรวจ Memory/Array Bounds (`chronicle`, `wars`, `youthV270`, `powerNetworks`), ไม่มี Dangling IDs, ไม่มี `NaN`/`Infinity`, และ Total Wall-Clock Time < 15 ms/tick
  4. **Headless Browser (Chromium/Playwright) Gate:** เปิดทุกแท็บหลัก + แท็บ v2.7.0 (`Needs`/`Founders`/`NextGen`) + Entity Pages + Edit Hub โดย 0 Console Errors, 0 `ReferenceError`/`TypeError`, และ Save/Load ผ่าน `localStorage` สำเร็จ
