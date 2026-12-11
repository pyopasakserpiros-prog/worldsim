# WORLD 2026 — HANDOFF CHECKPOINT (Mid-Phase 2: Post PR-204)

> **สำคัญ**: อ่าน [GEMINI_HANDOFF_REPORT.md](./GEMINI_HANDOFF_REPORT.md) ควบคู่กันเพื่อดูรายงานความคืบหน้าฉบับเต็ม, ข้อห้ามไม่ให้ทำซ้ำ และคู่มือมาตรฐานวิศวกรรม AGY ฉบับสมบูรณ์

This document is the authoritative cross-session handoff checkpoint for continuing the **WORLD 2026 (`worldsim`)** 3-phase remediation & release roadmap.

---

## 1. Current Repository & Branch State

- **Workspace Path**: `/data/data/com.termux/files/home/AGY/workspaces/worldsim` (Termux Android — always use Termux Agent Runner `.agent_cmd` / `.agent_status` / `.agent_out` if `run_command` is restricted; never stage `.agent_*` or `dist/*.zip` on `main`).
- **Released Baseline (`main`)**: `v2.7.2` (`6ef7b34`, `471/471` `npm test` + `162/162` PR-101..106 + `31/31` Hard-Lock Invariants).
- **Release ZIP Archive Branch (`archive/release-zips`)**: `5baa8d9` (contains `World2026_v2_7_2_StopTheBleeding.zip`).
- **Active Development Branch**: `feat/v2.8.0-domino-conservation` (pushed to `origin`).
- **Completed & Verified on `feat/v2.8.0-domino-conservation`**:
  - `PR-201` (`d1c2599`): Economic & Fiscal Conservation (`tests/regression_v280_pr201.js`: 14/14 PASS, 31/31 invariants).
  - `PR-202` (`6f55aae`): Military, Warfare & Logistics Conservation (`tests/regression_v280_pr202.js`: 25/25 PASS, 31/31 invariants).
  - `PR-203` (`9f0ebd8`): Politics, Elections, Coups, Parliament, Regional/Parties & Courts (`tests/regression_v280_pr203.js`: 19/19 PASS, 31/31 invariants).
  - `PR-204`: Territorial Lifecycle, 25-Subsystem Unification/Rebel Cleanup, Immutable `geoGroupId`, Collision-free `ST_` IDs, Separatism Debt Conservation & `geo_data.js` 4 Coordinate Fixes (`tests/regression_v280_pr204.js`: 26/26 PASS, 31/31 invariants).

---

## 2. Immutable Constitution & Hard-Lock Rules (NON-NEGOTIABLE)

1. **NEVER modify, rename, or delete `Agents.docx`**, and **NEVER create `AGENTS.md`**.
2. **Exact 3 `<script>` blocks in `index.html`**: `tools/build_index.js` builds `index.html` from `src/geo_data.js`, `src/engine.js`, `src/ui.js`. Always run `npm run build` after any `src/*` edit.
3. **Zero `Math.random()`**: Must remain `0` across `src/engine.js`, `src/geo_data.js`, `src/ui.js`, and `index.html`. Always use `SeededRNG` or deterministic logic.
4. **Hard-Lock Invariants Gate**: Run `npm run build && npm run check:invariants` after EVERY PR — must report `31 PASS, 0 FAIL`.
5. **Feature Freeze**: Do NOT add new gameplay features or new UI panels until Phase 3 (`v2.9.0`) is 100% completed and released.
6. **Clean `main` Branch**: Keep `dist/*.zip` out of `main`. Store all release `.zip` artifacts on `archive/release-zips` branch only.
7. **Audit Grounding**: Before editing each PR, read the relevant Audit IDs in `docs/audit_v271/`.

---

## 3. Remaining Work — Phase 2 (`v2.8.0` on `feat/v2.8.0-domino-conservation`)

### PR-205: 40+ Cross-Version Schema Drift Fixes (Zero `"undefined"`)
- **Note**: `computeStateNeedsV270` 10 fields were ALREADY fixed in `PR-201` — do not duplicate.
- **CRITICAL (`PR-102` Guard)**: Keep `renderWarsWindow()` in `src/ui.js` 100% READ-ONLY. Ensure `ensureCoalitionTheaterCommandsV210(world)` is invoked during war creation in `src/engine.js` (`setDiplomaticStatus` / `ensureWarCampaignsAndBattles`), NEVER inside `src/ui.js`.
- **`src/engine.js` targets**:
  - `computeOpportunityScoreV270`, `runMonthlyEntrepreneurAndLifecycleV270`, `computeLifePathScoresV270`: read `enactedLaws || enacted`, match real law IDs (`LAW_DEFENSE_POWERS_CONSCRIPTION`, `LAW_SUPREME_EXECUTIVE_CONSOLIDATION`, `LAW_NATIONALIZE_RARE_EARTH_ENERGY`, `LAW_STRATEGIC_CHIPS_SUBSIDY`, `.includes('NATIONALIZ')`), include `'One_Party'` in authoritarian list, use `st.informationOps?.mediaControl`.
  - `foundCompanyV270`: read `founder.currentCityId || founder.homeCityId || founder.cityId`; move `founder.assignedNodeId = compId` INSIDE non-HOS/PM/Commander guard; fix `foundPartyV260(world, st.id, null, { ... })` at all 3 V2.7.0 call sites + defensive `if (archetypeId && typeof archetypeId === 'object')` in `foundPartyV260`.
  - Replace ghost `'COMMERCE_MINISTER'` / `'EDUCATION_MINISTER'` / `'JUSTICE_MINISTER'` -> `'INDUSTRY_MINISTER'` / `'CHIEF_SCIENTIST'` / `'INTERIOR_MINISTER'` in `ACTOR_ROLE_MAP_V270` & V2.7.0 career functions; `resolveActorForChronicleV270`: `h.headOfHouseId || h.headId`.
  - `applyLinkPartyHouseV260`: `(f.houseId === h2.id || f.otherHouseId === h2.id)`.
  - `spawnTerrorAttackV250`: add `perpetratorMovementId: perp.movementId || null` (+ check `a.perpetratorMovementId || a.movementId` in `applyLinkPartyUndergroundTerrorV260`).
  - `executeMarriageBetweenNpcsV250`: add `isRoyal` + `applyLinkPartyDynasticSuccessionV260`: `m.stateAId || m.stateA`.
  - `startDefectionV240` (`_isDefectorV240 = true`), `FORMAL_POSITION_MAP_V200` (`category: 'Civilian'` / `'Military'`), `resolveEntity` `centralbank:` (`bankName || name`), `recalculateNPCPowerModel` (`founderId || ownersV270`), `recalculateUnitCombatPowerV200` (real `u.equipmentCount` from camp), `ensureGlobalFinanceAndCurrencyV210`/`runGlobalFinanceAndCurrencyCycleV210` (`foreignHeldB`, `domesticHeldB`, `globalFinancialVolatility`), V2.2.0 Deep Chronicle/Special Reports (`goldTonnes`, `rulingSeats`, `bondYieldPct`, `regimeCategory`, `localPolicyLabel`, `localSupportPct`, `autonomyDemandPct`), `getRegionalDisasterLabelV240` (`programProgress >= 50`), `resolveAssassinationV240` (`rel.targetId || rel.targetNpcId`).
- **`src/ui.js` targets**: fix `rareEarths`, `foodGrain`, `exchangeRateIndex`, `TUG_OF_WAR` 3-way alignment, `secretFundingB`, `energyIndustry`, `chemicals`, `bankName`, `goldTonnes`, `bondYieldPct`, `ri.outputRate`, `['SUPREME_COMMANDER', 'ARMY_CHIEF', 'NAVY_CHIEF', 'AIR_FORCE_CHIEF']`, `act.summary || act.text`, `underSpeculativeAttackBy`, `domesticHeldB`/`foreignHeldB`, `op.summary || op.text`.
- **Verification**: `tests/regression_v280_pr205.js` + `node tests/regression_v272_pr102.js` + `npm run build && npm run check:invariants` -> commit.

### PR-206: 3 Modulo Deadlocks, 12 `WEB_LINKS_V270`, Demographics, Dynasties, Refugees & Safe GC
- **Note**: `runDynamicEventsCycleV170` `(world.tick - 25) % 180 === 0` was ALREADY fixed in `PR-201`.
- **3 Modulo Deadlocks**:
  - `evaluateWarCapitulations` (remove `world.tick % 3 === 0` guard).
  - `runExileCycle` & `runReparationsAndTribute` (`(world.tick - 5) % 90 === 0`, remove `world.tick % 6 === 0`).
  - Quarterly MidLife switch (`t % 90 === 28`).
- **12 `WEB_LINKS_V270`**:
  - Add `runInfluenceWebCycleV270(world, rng)` called monthly (`t % 30 === 26`, Links 2/5/7/8/10/11 `{ scheduled: true }`) & quarterly (`t % 90 === 56`, Links 4/6/12 `{ scheduled: true }`), record Links 1/3/9 in their existing real cycles.
  - Fix Link 2 (`TH` fallback), Link 4 cap, Link 6 & 12 (`opts.scheduled === true` vs direct `[V2.7.0 #9]` compat!), Link 7 (`phase !== 'COMPLETE'`), Link 11 (dead/purged check + duplicate share merge + `PUBLIC_FLOAT`).
- **Refugees & Demographics**:
  - `runMigrationCycleV230`: IDP relocation to safe domestic cities (with `idpPendingReturnByCity` fallback when all cities frontline — preserves `[V2.3.0 #13/#15]`) + decrement `emigratedM` on return.
  - Bounded annual peacetime pop growth (`+0.18..0.55%/yr`).
- **Contests, Dynasties, Monarchy, Exile & PowerNet**:
  - Parliamentary HOS protection in `resolveLeadershipContestV260` + state/defection/prison filters.
  - Monarchy `_royalHouseIdV250` + `triggerRegimeChangeStruggleV230` + `openSuccessionCrisisV250` + `stepSuccessionCrisesV250` (dead claimants, regent cleanup, no fake `COUP` event on loser) + `getLineOfSuccessionV250` + `AGNATIC`/`ROTATING_BRANCHES`.
  - `createPoliticalExile`/`restorePoliticalExile` dead-leader guard.
  - Kinship (`childRec` mirror dedup, `ensureDynastyTracking` delegation `[V2.5.0 Addendum (g)]`, bounded prestige EMA, `spouse` sync, non-Royal rival feud fallback `[V2.5.0 #10]`, `siblingIds` gen guard, extinct house cleanup, `holdParliamentSession` V2.5.0 guard for `D17`, `ensureStateFactions` & `recalculateNPCPowerModel` alive/positive rels).
- **Youth, Career & Safe GC**:
  - `generateContextualNPC` honor `opts.name`/`firstName`/`lastName`; `convertYouthToNpcV270` full `kinV250` + family rels + revive house + profiles; prune converted youths in `runAnnualLifePathAndYouthCycleV270`; fix `spouse?.npcId`; rotating offset; shared `purgeNpcSafely` protecting `h.headOfHouseId || h.headId` + all active holders and scrubbing dangling IDs; guard HOS/cabinet in `stepPoliticsCareerLadderV270`/`executeMidLifeSwitchV270`/`runNationalElectionV260` V2.7.0 wrapper.
- **Verification**: `tests/regression_v280_pr206.js` + `npm run build && npm run check:invariants` -> commit.

### `v2.8.0` Hard Exit Gate & Release
1. Bump `VERSION = '2.8.0'` in `src/engine.js` & `package.json`; update version expectations and add `[V2.8.0]` checks in `tests/test_and_benchmark.js`.
2. Sync `CHANGELOG.md`, `CHECKPOINT.md`, `QA_REPORT.md`, `ROADMAP.md` (`2.8.0` headers & verified metrics).
3. Run:
   - `npm run build && npm run check:invariants` (`31 PASS, 0 FAIL`)
   - All 12 PR suites (`tests/regression_v272_pr101..106.js` + `tests/regression_v280_pr201..206.js`) — 100% PASS
   - Full `NODE_OPTIONS="--max-old-space-size=4096" npm test` — 100% PASS, 0 FAIL (`tests/benchmark_results.json` updated).
4. Commit on `feat/v2.8.0-domino-conservation`, merge `--no-ff` to `main`, `git push origin main`.
5. Run `npm run pack -- DominoConservation`, archive resulting ZIP to `archive/release-zips` branch and `git push origin archive/release-zips`, switch back to `main`, and remove `dist/*.zip` from `main` working tree.

---

## 4. Remaining Work — Phase 3 (`v2.9.0` on `feat/v2.9.0-strict-neutrality`)

- **`PR-301`**: Zero `'TH'` bias & `playerStateId` defaults across `src/engine.js` & `src/ui.js`.
- **`PR-302`**: Zero Superpower Cartels & Q1–Q4 Fisher-Yates state iteration shuffle (`< 10%` A/B permutation variance).
- **`PR-303`**: Zero Magic Spawns/Rubber-Bands & Reactive Threat AI.
- **`PR-304` / `PR-305`**: Pure Observer UI (`world:WORLD` defaults), Deep-Freeze gate, Edit Hub Undo, Thai UX polish, symmetric city graph.
- **`v2.9.0` Hard Exit Gate & Release**: A/B permutation `< 10%`, zero `'TH'` bias check, Deep-Freeze gate, `npm run build && npm run check:invariants` (31/31), all PR suites + full `npm test` (100% PASS), docs sync, merge `--no-ff` to `main`, `git push origin main`, `npm run pack`, archive ZIP to `archive/release-zips`, remove `dist/*.zip` on `main`.

---

## 5. Legacy Test Traps Matrix (DO NOT BREAK)

- **`[4]` (`L201-218`)**: Coup success stability floor must stay `>= 20` (`> 15`).
- **`[9] #5` (`L516-519`)**: Allow `Constitutional_Monarchy` `launchGovernorNationalBidV210` on manual calls.
- **`D17` (`L3130-3163`)**: NEVER write `parliament.coalitionSeats` outside `_inSyncLegacyParliamentV260` (guard V2.5.0 `holdParliamentSession`).
- **`D22` (`L3246-3256`)**: `proposeLegislationBillV230(w, sid, null)` across 60 states must succeed.
- **`[11]` (`L4036`)**: Every v240/v250 chronicle `ev.stateId` must exist in `world.states`.
- **`[V2.3.0 #13/#15]`**: Preserve `idpPendingReturnByCity` fallback when all cities are frontline.
- **`[V2.5.0 #10, #11, Add.(g)]`**: Keep non-Royal rival feud fallback on `handleNPCDeath`, wealth conservation in `kinV250.children[].inheritedM`, and `ensureDynastyTracking` delegation to `syncDynastiesWithKinV250`.
- **`[V2.6.0 #2, #6, #9, #11, #16, #22]`**: NEVER add `'Global'` to `CURATED_PARTY_NAMES_BY_REGION_V260`; keep Junta `turnoutPct === null`; keep `democracyState.nextElectionYear === partySystemV260.nextElectionYear`; keep `[V2.6.0 #16]` unscheduled link calls deterministic (`count >= 1`).
- **`[V2.7.0 #9]`**: Unscheduled direct link calls must return `count >= 1`.
- **`[V2.7.1 #12]`**: Preserve `executeStateUnification` auto-selection compatibility.
