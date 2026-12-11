# รายงานสถานะโครงการและคู่มือปฏิบัติการวิศวกรรม WORLD 2026 (`GEMINI_HANDOFF_REPORT.md`)

> เอกสารฉบับนี้ออกแบบมาเพื่อให้ AI ตัวถัดไป (ในแอป Gemini) เข้าใจบริบททั้งหมดของโครงการ **WORLD 2026 (`worldsim`)** ได้ทันที สามารถทำงานต่อจากจุดที่ค้างไว้ได้ด้วย **มาตรฐานวิศวกรรมเดียวกับ AGY** ครบถ้วน ปลอดภัย ไม่ทำลายเทสต์เดิม และไม่หลงทาง

---

## 1. บริบทโครงการ ฐานการตรวจเชิงลึก และกฎเหล็กจากเจ้าของโครงการ

### 1.1 ภาพรวมฐานโค้ดและเอกสารอ้างอิง
- **Repository**: `https://github.com/pyopasakserpiros-prog/worldsim`
- **ฐานตรวจเชิงลึก (`docs/audit_v271/`)**: มีรายงานตรวจเชิงลึก 120 ไฟล์ (`90` รายงานตรวจ + `10` ภาพรวม `OV-01..OV-10` + `10` แผนพัฒนา `DEV-01..DEV-10` + `9` ไอเดีย Wave 7 + `1` ดัชนีกลาง) รวม **992 ข้อค้นพบ** (`178 P0 | 440 P1 | 300 P2 | 74 P3`) และ **9 สาเหตุรากเหง้า (`RC-1..RC-9`)**:
  - `RC-1` Monkey-Patch Stacking 16 ชั้น (`113` `_orig*` บน `51` ฟังก์ชัน)
  - `RC-2` Cross-Version Schema Drift (`40+` จุด)
  - `RC-3` Broken Domino & 3 Modulo Deadlocks (`WEB_LINKS_V270` 12 สายไม่เคยถูกเรียกใน `stepDay`)
  - `RC-4` Entity Lifecycle Corruption (เช่น `executeStateUnification` ทิ้ง Dangling IDs, `ST_` ID ชนกัน)
  - `RC-5` Broken Conservation & Sign Inversions (เช่น `dump_bonds` พิมพ์เงิน, รัฐประหารดีด stability ขึ้น, Phantom Attrition)
  - `RC-6` Save/Load Corruption & Bloat
  - `RC-7` 3-Pillar Violations (`'TH'` bias, `playerStateId`, Superpower Cartels, Array-Order Starvation Q1–Q4)
  - `RC-8` UI Fragility, Read-Path Mutation & XSS
  - `RC-9` False-Green QA & Silent Catch (`EMPTY_CATCH`)
- **โครงสร้างไฟล์หลัก**:
  - `src/geo_data.js` (ข้อมูลแผนที่/พิกัดเมืองและค่ายทหาร)
  - `src/engine.js` (~43,600+ บรรทัด — Simulation Engine ทั้งหมด)
  - `src/ui.js` (~12,770+ บรรทัด — Wuxia/Geopolitics Canvas+DOM UI)
  - `index.html` (สร้างอัตโนมัติจาก `npm run build` โดยรวม 3 ไฟล์ข้างต้นเป็น **3 inline `<script>` blocks พอดี**)

### 1.2 กฎเหล็กและมติอนุมัติจากเจ้าของโครงการ (NON-NEGOTIABLE)
1. **ห้ามแก้ไข ลบ เปลี่ยนชื่อ หรือแทนที่ `Agents.docx` โดยเด็ดขาด** และ **ห้ามสร้าง `AGENTS.md` มาทับ**
2. **ห้ามแก้ `index.html` ด้วยมือ**: แก้เฉพาะ `src/*` แล้วรัน `npm run build` เสมอ (`index.html` ต้องมี inline `<script>` **ครบ 3 บล็อกพอดี**)
3. **Zero `Math.random()`**: ต้องเป็น `0` ทั้งโปรเจกต์ (`src/engine.js`, `src/geo_data.js`, `src/ui.js`, `index.html`) ใช้ `SeededRNG` เท่านั้น
4. **Hard-Lock Invariants**: ต้องรัน `npm run build && npm run check:invariants` หลังจบทุก PR และต้องได้ **`31 PASS, 0 FAIL`** เสมอ
5. **Feature Freeze 100%**: ห้ามเพิ่มฟีเจอร์ใหม่จาก `ideas/` หรือ `wave7_new_ideas_vision/` จนกว่าจะปิด **Phase 2 (`v2.8.0`)** และ **Phase 3 (`v2.9.0`)** ครบและผ่าน Hard Exit Gate แล้วเท่านั้น
6. **นิยามความเป็นกลาง (`v2.9.0`)**: **สมจริงตามโลกจริงปี 2026** — ตัดอภิสิทธิ์ไทย (`TH`), ตัวเอก (`playerStateId`), `'TH'` fallbacks, Hardcoded Superpower Cartels และ Array-Order Starvation (Q1–Q4) ออก 100% แต่คงความแตกต่างของขนาดเศรษฐกิจ/ประชากร/กำลังทหารตามภูมิรัฐศาสตร์จริงปี 2026
7. **Git & Release Hygiene**:
   - ห้ามเก็บ `dist/*.zip` ไว้บนสาขา `main` (ให้เก็บ ZIP ในสาขา `archive/release-zips` เท่านั้น)
   - ห้าม commit ไฟล์ชั่วคราวหรือ runner files (`.agent_cmd`, `.agent_out`, `.agent_status`, `agent_runner.sh`)

---

## 2. รายงานความคืบหน้า: สิ่งที่ทำเสร็จและตรวจสอบผ่านแล้ว

### 2.1 Phase 1 (`v2.7.2` — Stop-the-Bleeding) — เสร็จสมบูรณ์ 100% & ปล่อยแล้ว
- **Branch / Commit**: `main` @ `6ef7b34` | **Archive ZIP**: `archive/release-zips` @ `5baa8d9` (`World2026_v2_7_2_StopTheBleeding.zip`)
- **ผลตรวจ**: `471 / 471` `npm test` + `162 / 162` targeted regression (`tests/regression_v272_pr101..pr106.js`) + `31 / 31` Hard-Lock Invariants + 360-Day Benchmark `9,075.75 ms` (`25.21 ms/day`)
- **สรุปงานที่ปิดแล้ว**:
  - `PR-101`: ประกาศ `clamp` ใน `ui.js`, กัน `ensureWorldEntityGraph` ทับ `world.armies`/`.troops`, แก้ 4-Phase Battle & `generateSpecialChronicleReportV220(null)` crash, fallback `SeededRNG` ใน `runMigrationPolicyReviewV230`, guard Orphan Party Tick 2192, async Benchmark, เชื่อมปุ่มแท็บ v2.7.0
  - `PR-102`: ล้าง Read-Path Mutations (`getStateSummaryMetrics`, หน้าโปรไฟล์ NPC, หน้าบริษัท, `openV230SyntheticDeepModal`, `calculateStateCombatPotential`) — **0 State Diff เมื่อเปิดดู UI ขณะ Pause**
  - `PR-103`: ตัด Legacy No-Confidence ใน Base `holdParliamentSession` (หยุด Dual `HEAD_OF_STATE`), ใช้ `world._chronSeq`, เพิ่ม `escapeHtml()`/`escapeAttr()` ปิด Stored XSS, คืน Cache ใน `finally`, เปลี่ยน `EMPTY_CATCH` 5/5 เป็น `world.metrics.suppressedErrors`, แสดง Alert จริงเมื่อ `localStorage` เต็ม
  - `PR-104`: แก้ `'Collective Defence'` → `'COLLECTIVE_DEFENSE'`, `Number.isFinite()` + clamp Edit Hub, `promoteNPC` ล้างตำแหน่งเก่า, `setDiplomaticStatus` merge 19 ฟิลด์ + `finally`
  - `PR-105`: Save/Load Round-Trip Day 365 → 0% NPC Mutation, 0 Divergence ที่ Tick 366
  - `PR-106`: `migrateWorld` Idempotent 100%, `autonomousSandbox = true`, ปุ่ม Export/Import `.json` + ล้าง Map Voronoi Cache

### 2.2 Phase 2 (`v2.8.0` — Conservation & Domino Re-Wiring) — กำลังดำเนินการบน `feat/v2.8.0-domino-conservation`
- **Commit ล่าสุด**: `de5d1fc` (push ขึ้น `origin/feat/v2.8.0-domino-conservation` แล้ว)
- **PR ที่ทำเสร็จและผ่านการทดสอบแล้ว (4 / 6 PRs)**:
  1. **`PR-201` (`d1c2599`) — Economic & Fiscal Conservation (`tests/regression_v280_pr201.js`: 14/14 PASS, 31/31 invariants)**
     - หักดอกเบี้ยหนี้จริง + Sovereign Default ล็อกกู้, ปิด `dump_bonds` FX Printer, แก้ Falsy-Zero (`??`), เปิด 8 ช่องแคบ (`CHK_HORMUZ → AE`) + Global Oil Crisis, เลิก Startup `$5B` Teleport, ปลดคอขวดธนาคารกลาง AI
     - **หมายเหตุสำคัญ (ทำแล้ว ห้ามทำซ้ำ)**:
       - แก้ **10 ฟิลด์ผีใน `computeStateNeedsV270`** เรียบร้อยแล้วใน `PR-201`
       - แก้ **Deadlock ใน `runDynamicEventsCycleV170`** (`(world.tick - 25) % 180 === 0`) เรียบร้อยแล้วใน `PR-201`
  2. **`PR-202` (`6f55aae`) — Military, Warfare & Logistics Conservation (`tests/regression_v280_pr202.js`: 25/25 PASS, 31/31 invariants)**
     - เพิ่ม `isActiveWar`, `returnFieldArmyTroopsToCamp`, `deductStateEquipment`, `recomputeBaseCapacityPenalty`, `requiresSeaCrossing`
     - แก้ `updateActiveConvoys`, `launchCarrierSortie` (`enRoute: true`), `executeLogisticsInterdiction`, `ensureFieldArmiesForWars` / `executeTacticalBattle` / `postBattleEffects` / `endWarPeace` / `setDiplomaticStatus` (คืนกำลังพล/ยุทโธปกรณ์ + Coalition `combatMultiplier` + `WAR_EMBARGO`), `ensureMilitaryWarfareV200`, `recalculateUnitCombatPowerV200`, `createOrUpdateCoalitionTheaterCommandV210`, `dispatchCoalitionExpeditionaryForceV210`, Naval Blockade (`War` + `hasCoastalPort`), `amphibious_assault`, `executeInternationalArmsDeal`, `captureCity` (`occupiedPotentialGdpB`)
  3. **`PR-203` (`9f0ebd8`) — Politics, Elections, Coups, Parliament, Regional/Parties & Courts (`tests/regression_v280_pr203.js`: 19/19 PASS, 31/31 invariants)**
     - แก้ `STABILIZE_GOVERNANCE` war cap, `triggerMilitaryCoup` (stability floor 20, approval floor 15, preCoupRegimeCategory), `restorePoliticalExile`, `runWarExhaustionTick`, `postBattleEffects` casualty approval drop, `runEconomyCycle` macro drag, `runInternalPoliticsAndFactionsCycle`, V2.0 `stepDay`, `defectionRiskV240`, outermost `stepDay` `_stepDayDepth`/`_inTick160` lock
     - แก้ `selectBestCandidateForRole`, `runCityGovernanceCycle`, `holdGubernatorialElectionV210`, `launchGovernorNationalBidV210`, `setRegionalAutonomyPolicyV210` (180t cooldown, ไม่เสกทหารฟรี), `runRegionalPoliticsAndGubernatorialCycleV210`
     - แก้ `PERMANENT_STRUCTURAL_LAWS_V230`, `isLawOnCooldownV230`, `enactLegislationBillV230`, `resolveBehindTheScenesSponsorV230`, `rollVerdictV240` (judiciary capture), `runScandalCycleV240`, `runReferendumCycleV250`, `startDefectionV240`
     - แก้ `PARTY_REGIONAL_NOUNS_V260.Global`, `getActivePartiesOfStateV260` (exclude `EXILE`), `syncLegacyParliamentV260` (exclude `EXILE` + Hamilton scaling = exact `totalSeats`), `syncLegacyPoliticsV260`, `banPartyV260`, `applyLink*V260` passive scans, `runPartyWeeklyCycleV260`/`runPartyMonthlyCycleV260`
  4. **`PR-204` (`91e8632`) — Territorial Lifecycle & Map (`tests/regression_v280_pr204.js`: 26/26 PASS, 31/31 invariants)**
     - ล็อก `c.geoGroupId` แบบ immutable ใน `ensureCityOccupationFields`, `createCustomCity`, `runOccupationTick`, `executeStateUnification`, `triggerNPCFoundNewState`, `executeClusterIndependenceV250`
     - เพิ่ม `cleanupOrMergeRemovedState(world, removedId, targetId, opts)` จัดการครบ 25+ ระบบ (รวม `chronicle`, `youthV270`, `tradeWarV230`, `alliances`, `reparations`, `partyV260`, `kinV250`, `dynasties`, third-state `relations`/`cities`, caches) เรียกจากทั้ง `executeStateUnification` และ `absorbRebelState`
     - แก้ `triggerNPCFoundNewState` (`ST_` collision-free IDs + init sub-objects ครบ รวม `needsV270`), `executeClusterIndependenceV250` (0-city parent guard + debt conservation), `handleTotalConquest`/`restoreExiledState` (`preExileStatus` ของพรรค), `runTradeWarLightCycleV230`/`Monthly` (auto-archive orphan measures), `runAnnualLifePathAndYouthCycleV270` (prune orphan youth)
     - **หมายเหตุ (ทำแล้วใน `PR-204`)**: เชื่อม `_wingBannedRiskAddV260` ใน `runMovementMonthV250` และ `_regionalSpawnBoostUntilTickV260` + occupied-unrest path ใน `runMovementCycleV250` แล้ว
     - แก้ `src/ui.js` (`cityGroupOf`, `buildTerritory` hash, `updateOwnership` hatch guard, `handleMapTap`, `cityOccupationBlock`, `renderPointInspector`, ชื่อไทย `CITY_EU_BR`, `CITY_JP_YOK`, `CAMP_SG_MAIN`) และแก้พิกัด 4 จุดใน `src/geo_data.js` (คง 474 `cityGeo` + 121 `campGeo` ครบ)

---

## 3. สิ่งที่ต้องทำต่อตามลำดับ (Step-by-Step Roadmap)

### ขั้นตอนที่ 1: `PR-205` — 40+ Cross-Version Schema Drift Fixes (Zero `"undefined"`)
- **สาขา**: `feat/v2.8.0-domino-conservation`
- **อ่าน Audit ก่อนแก้**: `docs/audit_v271/` หมวด Schema Drift (`RC-2`)
- **ข้อห้ามสำคัญ (`PR-102`)**: **ห้ามทำให้ `renderWarsWindow()` ใน `src/ui.js` แก้ไข state โดยเด็ดขาด** (ต้องเป็น 100% Read-Only UI) — ให้เรียก `ensureCoalitionTheaterCommandsV210(world)` ตอนสร้างสงครามใน `src/engine.js` (`setDiplomaticStatus` / `ensureWarCampaignsAndBattles`) แทน
- **จุดที่ต้องแก้ใน `src/engine.js`** *(ข้าม `computeStateNeedsV270` 10 ฟิลด์ที่แก้แล้วใน PR-201)*:
  1. `computeOpportunityScoreV270`, `runMonthlyEntrepreneurAndLifecycleV270`, `computeLifePathScoresV270`: อ่าน `enactedLaws || enacted`, จับคู่ Law ID จริง (`LAW_DEFENSE_POWERS_CONSCRIPTION`, `LAW_SUPREME_EXECUTIVE_CONSOLIDATION`, `LAW_NATIONALIZE_RARE_EARTH_ENERGY`, `LAW_STRATEGIC_CHIPS_SUBSIDY`, `.includes('NATIONALIZ')`), รวม `'One_Party'` ในกลุ่มเผด็จการ, ใช้ `st.informationOps?.mediaControl`
  2. `foundCompanyV270`: อ่าน `founder.currentCityId || founder.homeCityId || founder.cityId`; ย้าย `founder.assignedNodeId = compId` เข้าไปใน guard เฉพาะที่ไม่ใช่ HOS/PM/Commander; แก้ signature `foundPartyV260(world, st.id, null, { ... })` ทั้ง 3 จุดใน V2.7.0 + เพิ่ม defensive guard `if (archetypeId && typeof archetypeId === 'object')` ใน `foundPartyV260`
  3. ลบ Ghost Ministers (`'COMMERCE_MINISTER'` / `'EDUCATION_MINISTER'` / `'JUSTICE_MINISTER'` → `'INDUSTRY_MINISTER'` / `'CHIEF_SCIENTIST'` / `'INTERIOR_MINISTER'`) ใน `ACTOR_ROLE_MAP_V270` และฟังก์ชันอาชีพ V2.7.0; ใน `resolveActorForChronicleV270` ใช้ `h.headOfHouseId || h.headId`
  4. `applyLinkPartyHouseV260`: `(f.houseId === h2.id || f.otherHouseId === h2.id)`
  5. `spawnTerrorAttackV250`: เพิ่ม `perpetratorMovementId: perp.movementId || null` (และตรวจ `a.perpetratorMovementId || a.movementId` ใน `applyLinkPartyUndergroundTerrorV260`)
  6. `executeMarriageBetweenNpcsV250`: เพิ่ม `isRoyal`; ใน `applyLinkPartyDynasticSuccessionV260` ใช้ `m.stateAId || m.stateA`
  7. `startDefectionV240` (`_isDefectorV240 = true`), `FORMAL_POSITION_MAP_V200` (`category: 'Civilian'` / `'Military'`), `resolveEntity` `centralbank:` (`bankName || name`), `recalculateNPCPowerModel` (`founderId || ownersV270`), `recalculateUnitCombatPowerV200` (ดึง `u.equipmentCount` จริงจาก camp), `ensureGlobalFinanceAndCurrencyV210`/`runGlobalFinanceAndCurrencyCycleV210` (`foreignHeldB`, `domesticHeldB`, `globalFinancialVolatility`), V2.2.0 Deep Chronicle/Special Reports (`goldTonnes`, `rulingSeats`, `bondYieldPct`, `regimeCategory`, `localPolicyLabel`, `localSupportPct`, `autonomyDemandPct`), `getRegionalDisasterLabelV240` (`programProgress >= 50`), `resolveAssassinationV240` (`rel.targetId || rel.targetNpcId`)
- **จุดที่ต้องแก้ใน `src/ui.js`**:
  - แก้ `rareEarths`, `foodGrain`, `exchangeRateIndex`, `TUG_OF_WAR` 3-way alignment, `secretFundingB`, `energyIndustry`, `chemicals`, `bankName`, `goldTonnes`, `bondYieldPct`, `ri.outputRate`, `['SUPREME_COMMANDER', 'ARMY_CHIEF', 'NAVY_CHIEF', 'AIR_FORCE_CHIEF']`, `act.summary || act.text`, `underSpeculativeAttackBy`, `domesticHeldB`/`foreignHeldB`, `op.summary || op.text`
- **Verification**: เขียน `tests/regression_v280_pr205.js` + รัน `node tests/regression_v272_pr102.js` + `npm run build && npm run check:invariants` → commit

### ขั้นตอนที่ 2: `PR-206` — 3 Modulo Deadlocks, 12 `WEB_LINKS_V270`, Demographics, Dynasties, Refugees & Safe GC
- **สาขา**: `feat/v2.8.0-domino-conservation`
- **อ่าน Audit ก่อนแก้**: `docs/audit_v271/` หมวด Deadlocks (`RC-3`), `WEB_LINKS_V270`, Demographics/Kinship/GC (`RC-4`, `RC-6`)
- **รายการแก้ไข** *(ข้าม `runDynamicEventsCycleV170` ที่แก้แล้วใน PR-201)*:
  1. **3 Modulo Deadlocks**: `evaluateWarCapitulations` (ลบ `world.tick % 3 === 0` guard), `runExileCycle` & `runReparationsAndTribute` (`(world.tick - 5) % 90 === 0`, ลบ `world.tick % 6 === 0`), quarterly MidLife switch (`t % 90 === 28`)
  2. **12 `WEB_LINKS_V270`**: เพิ่ม `runInfluenceWebCycleV270(world, rng)` เรียกทุกเดือน (`t % 30 === 26`, Links 2/5/7/8/10/11 `{ scheduled: true }`) และทุกไตรมาส (`t % 90 === 56`, Links 4/6/12 `{ scheduled: true }`), บันทึก Links 1/3/9 ใน cycle จริงของมัน; แก้ Link 2 (`TH` fallback), Link 4 cap, Link 6 & 12 (แยก `opts.scheduled === true` กับ direct call เพื่อรักษา Test `[V2.7.0 #9]`), Link 7 (`phase !== 'COMPLETE'`), Link 11 (ตรวจคนตาย/โดน purge + รวม duplicate share + `PUBLIC_FLOAT`)
  3. **Refugees & Demographics**: `runMigrationCycleV230` ย้าย IDP ไปเมืองในประเทศที่ปลอดภัย (คง `idpPendingReturnByCity` fallback เมื่อทุกเมืองเป็นแนวหน้า เพื่อรักษา `[V2.3.0 #13/#15]`) + ลด `emigratedM` เมื่อเดินทางกลับ; Peacetime pop growth แบบมีขอบเขต (`+0.18..0.55%/yr`)
  4. **Contests, Monarchy, Exile, Kinship**: ป้องกัน HOS ในระบบรัฐสภาใน `resolveLeadershipContestV260` + กรอง state/defection/prison; Monarchy `_royalHouseIdV250` + `triggerRegimeChangeStruggleV230` + `openSuccessionCrisisV250` + `stepSuccessionCrisesV250` (ล้าง claimant ที่ตาย, ล้าง regent, ไม่สร้าง fake `COUP` event) + `getLineOfSuccessionV250` + `AGNATIC`/`ROTATING_BRANCHES`; `createPoliticalExile`/`restorePoliticalExile` dead-leader guard; Kinship (`childRec` mirror dedup, `ensureDynastyTracking` delegate ไป `syncDynastiesWithKinV250` `[V2.5.0 Addendum (g)]`, bounded prestige EMA, `spouse` sync, non-Royal rival feud fallback `[V2.5.0 #10]`, `siblingIds` gen guard, extinct house cleanup, ใส่ guard ใน V2.5.0 `holdParliamentSession` เพื่อรักษา `D17`, `ensureStateFactions` & `recalculateNPCPowerModel` กรองคนมีชีวิต/rel บวก)
  5. **Youth, Career & Safe GC**: `generateContextualNPC` เคารพ `opts.name`/`firstName`/`lastName`; `convertYouthToNpcV270` เชื่อม `kinV250` + family rels + revive house + profiles; ล้าง converted youths ใน `runAnnualLifePathAndYouthCycleV270`; แก้ `spouse?.npcId`; rotating offset; สร้าง `purgeNpcSafely` ปกป้อง `h.headOfHouseId || h.headId` + ผู้ดำรงตำแหน่งทุกคนและล้าง dangling IDs; ป้องกัน HOS/cabinet ใน `stepPoliticsCareerLadderV270`/`executeMidLifeSwitchV270`/`runNationalElectionV260` V2.7.0 wrapper
- **Verification**: เขียน `tests/regression_v280_pr206.js` + `npm run build && npm run check:invariants` → commit

### ขั้นตอนที่ 3: ปิดเฟส `v2.8.0` Hard Exit Gate & ปล่อย Release
1. อัปเดต `VERSION = '2.8.0'` ใน `src/engine.js` และ `"version": "2.8.0"` ใน `package.json`; อัปเดต version check + เพิ่ม `[V2.8.0]` checks ใน `tests/test_and_benchmark.js`
2. อัปเดตเอกสาร `CHANGELOG.md`, `CHECKPOINT.md`, `QA_REPORT.md`, `ROADMAP.md` (header `2.8.0` และผลทดสอบจริง)
3. รันและต้องผ่าน **100% ทุกชุด**:
   - `npm run build && npm run check:invariants` (`31 PASS, 0 FAIL`)
   - Regression ครบทั้ง 12 ไฟล์ (`tests/regression_v272_pr101..106.js` และ `tests/regression_v280_pr201..206.js`)
   - Full `NODE_OPTIONS="--max-old-space-size=4096" npm test` (**0 FAIL** + อัปเดต `tests/benchmark_results.json`)
4. Commit บน `feat/v2.8.0-domino-conservation` → `git checkout main && git merge --no-ff feat/v2.8.0-domino-conservation` → `git push origin main`
5. รัน `npm run pack -- DominoConservation` → นำ ZIP ไป commit ลงสาขา `archive/release-zips` แล้ว `git push origin archive/release-zips` → กลับมาที่ `main` แล้วลบ `dist/*.zip` ออกจาก working tree ของ `main`

### ขั้นตอนที่ 4: Phase 3 (`v2.9.0` — 3-Pillar 100/100 Compliance) บน `feat/v2.9.0-strict-neutrality`
1. **`PR-301` (Zero `'TH'` Protagonist & `playerStateId`)**: ปรับข้อมูลตั้งต้นไทยสมส่วนตามโลกจริงปี 2026, ลบ `a === 'TH' || b === 'TH'`, ลบ `'TH'` fallbacks ใน Engine/Chronicle Day 0, ถอด `playerStateId` + 14 `!world.aiSandbox` bypasses
2. **`PR-302` (Zero Superpower Cartels & Zero Q1–Q4 Array-Order Bias)**: เปลี่ยนกลุ่มส่งออกอาวุธ/คว่ำบาตรนิวเคลียร์เป็นสูตรไดนามิก, ใช้ Deterministic Fisher-Yates Shuffle แทน Insertion-Order Loop + Global Cap (A/B Permutation Q1↔Q4 เบี่ยงเบน `< 10%`)
3. **`PR-303` (100% Organic Emergence & Reactive God-Sandbox)**: ล้าง Magic Spawns 12+ จุด & Rubber-Bands, เชื่อมการแก้ไขใน Edit Hub เข้า AI Threat Perception & พันธมิตร
4. **`PR-304` & `PR-305` (Pure Observer UI, Deep-Freeze & Polish)**: UI เปิดที่ `world:WORLD`, ถอด Boot Camera Hijack `'ASIA'`, ลบปุ่มตาย & 32 dead `uiState`, Edit Hub Undo 1 ขั้น, ล้าง Raw Enum Leaks, Mobile `360px+`, กราฟเมืองสมมาตร 100%
5. **`v2.9.0` Hard Exit Gate & Release**: A/B permutation `< 10%`, zero `'TH'` bias check, Deep-Freeze gate, `npm run build && npm run check:invariants` (`31/31`), PR suites ครบทุกตัว, Full `NODE_OPTIONS="--max-old-space-size=4096" npm test` (100% PASS), sync docs, merge `--no-ff` เข้า `main`, `git push origin main`, `npm run pack`, เก็บ ZIP ลง `archive/release-zips`, ลบ `dist/*.zip` บน `main`

> **หมายเหตุ**: Phase 4 (`v3.0.0`) และฟีเจอร์ใหม่ใน `ideas/` / `wave7_new_ideas_vision/` **ยังห้ามเริ่ม** จนกว่า `v2.9.0` จะปิด 100% และเจ้าของโครงการสั่งเริ่ม Phase 4

---

## 4. คู่มือปฏิบัติการมาตรฐาน AGY (วิธีทำงานให้เนี้ยบเท่าทำใน AGY)

1. **Locate-Before-Read & Surgical Edits**:
   - `src/engine.js` ยาวกว่า 43,600 บรรทัด และ `src/ui.js` ยาวกว่า 12,770 บรรทัด **ห้ามอ่านทั้งไฟล์หรือเขียนทับทั้งไฟล์**
   - ใช้คำสั่งค้นหาเลขบรรทัด (เช่น `node -e` หรือ `grep -n`) หาฟังก์ชันเป้าหมายก่อน แล้วอ่านเฉพาะช่วง 50–150 บรรทัดที่เกี่ยวข้อง และแก้แบบเฉพาะจุด (Surgical Edit)
2. **ระวัง Monkey-Patch (`_orig*`) ซ้อนทับ**:
   - ฟังก์ชันหลักอย่าง `stepDay`, `createInitialWorld`, `holdParliamentSession`, `enactLegislationBillV230`, `startDefectionV240` มี wrapper หลายชั้น ให้เช็กทั้งตัวต้นฉบับและตัวห่อหุ้ม (wrappers) เสมอ
3. **ชื่อ Export & Build Pipeline**:
   - ฟังก์ชันสร้างโลกใน Engine ชื่อ `Engine.createInitialWorld(seed)` (ไม่ใช่ `createWorld`)
   - ทุกครั้งที่แก้ `src/*` ต้องรัน `npm run build` เพื่อให้ `index.html` ตรงกับ `src/*` 100% (ไม่งั้น `check:invariants` จะ FAIL)
4. **ตารางกับดัก Legacy Tests 10 ข้อ (ห้ามทำให้พังเด็ดขาด)**:
   - **`[4]` (`L201-218`)**: Coup success stability floor ต้อง `>= 20` (`> 15`)
   - **`[9] #5` (`L516-519`)**: อนุญาตให้ `Constitutional_Monarchy` เรียก `launchGovernorNationalBidV210` แบบ manual ได้
   - **`D17` (`L3130-3163`)**: ห้ามเขียนทับ `parliament.coalitionSeats` นอก `_inSyncLegacyParliamentV260` (ต้องใส่ guard ใน V2.5.0 `holdParliamentSession`)
   - **`D22` (`L3246-3256`)**: `proposeLegislationBillV230(w, sid, null)` ครบ 60 รัฐต้องสำเร็จ
   - **`[11]` (`L4036`)**: ทุก `ev.stateId` ใน chronicle v240/v250 ต้องชี้ไปรัฐที่มีอยู่จริงใน `world.states`
   - **`[V2.3.0 #13/#15]`**: คง `idpPendingReturnByCity` fallback เมื่อทุกเมืองเป็นแนวหน้า
   - **`[V2.5.0 #10, #11, Add.(g)]`**: คง non-Royal rival feud fallback ใน `handleNPCDeath`, คง wealth conservation ใน `kinV250.children[].inheritedM`, และให้ `ensureDynastyTracking` delegate ไป `syncDynastiesWithKinV250`
   - **`[V2.6.0 #2, #6, #9, #11, #16, #22]`**: ห้ามใส่ `'Global'` ลง `CURATED_PARTY_NAMES_BY_REGION_V260`; คง Junta `turnoutPct === null`; คง `democracyState.nextElectionYear === partySystemV260.nextElectionYear`; คงผลลัพธ์ deterministic (`count >= 1`) เมื่อเรียก `applyLink*V260` แบบไม่ส่ง `scheduled`
   - **`[V2.7.0 #9]`**: การเรียก link โดยตรงแบบ unscheduled ต้องคืน `count >= 1`
   - **`[V2.7.1 #12]`**: คงความเข้ากันได้ของการเลือกคู่รวมชาติอัตโนมัติใน `executeStateUnification`
5. **ระเบียบวินัยก่อนรายงานผล**:
   - ห้ามเดาว่าผ่าน — ต้องรันจริงหลังแก้ครั้งสุดท้ายเท่านั้น (`npm run build && npm run check:invariants` + Targeted Regression + `npm test` ตอนปิดเฟส)
   - Commit แยก 1 PR ต่อ 1 commit พร้อมข้อความชัดเจน และตรวจสอบ `git status` ให้สะอาดก่อนจบงาน
