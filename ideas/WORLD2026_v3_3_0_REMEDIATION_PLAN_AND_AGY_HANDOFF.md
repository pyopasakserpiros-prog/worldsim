# WORLD 2026 (v3.3.0) — Master Remediation Plan & Context Handoff Brief for Agy

**Purpose:** Full engineering context, session chronology, cross-spec reconciliation, and 5-Wave implementation blueprint for **WORLD 2026 v3.3.0 (Regime System Overhaul, Structural Stability & Theocracy)** — prepared for architectural review with **Agy** before modifying any engine source files.  
**Current Repo State:** Clean **v3.2.0** (`src/engine/` and `src/ui.js` completely unmodified since v3.2.0 verified release; all audit reports and external specs archived inside `ideas/`).  
**Constitution (`Agents.docx`, read-only):** 60 sovereign states, 474 cities, 121 military camps, 6 CSGs, `Math.random() = 0` (`Engine.SeededRNG` only), 100% determinism, Zero-Detail-Loss Mandate, Strict World Symmetry, exact 3 inline `<script>` blocks in `index.html` (`npm run build`), Actor Attribution `>= 92%` (`100%` baseline), Array Hard Caps, Raw JSON `< 50 MB`, 10-Year & 20-Year Soak `0` exceptions / `0` NaN.

---

## 1. Session Chronology & Current Context (What Happened in This Chat)

1. **Completed & Shipped v3.2.0 (4-Wave Deep NPC Mind Wiring):**
   - Wired Human Core 3.0 (`09_human_core_v310.js`) across Waves 1–4 (core kernel, war/diplomacy, domestic politics/parties/coups/scandals/hostages/referendums, central bank/entrepreneurs/youth/full-agency).
   - Verified `501/501` `npm test`, `91/91` targeted regression suites, `19/19` `test:qa`, `4/4` 20-year soak (`7,300` ticks, `0` exceptions/`0` NaN), `14/14` lint, `31/31` invariants, and Clean-Extract ZIP (`World2026_v3_2_0_Deep_NPC_Mind_Wiring.zip`).
2. **Owner Requested Deep 30-Year Audit of All Government Regimes:**
   - Prompted a 7-subagent parallel audit (1 subagent per regime: `Democracy`, `Constitutional_Monarchy`, `Authoritarian`, `One_Party`, `Military_Junta`, `Oligarchy`, `Federal_Union`), each running a full **30-year simulation (`10,950` `stepDay` ticks, Seed `2026`)** + static code & NPC-weight audit.
   - Full empirical findings are documented in `ideas/WORLD2026_v3_2_0_30Y_REGIME_AUDIT_REPORT.md`.
3. **Owner Shared 4 External Audit & Design Specs (Now Archived in `ideas/`):**
   - `ideas/WORLD2026_REGIME_SYSTEM_SPEC.md` — Comprehensive 14-section engineering spec for an 8-regime closed enum (`REGIME_IDS_VNEXT`), `regimeProfile(st)` Single Source of Truth, `territorialStructure`, `regimeSubtype`, `transitionRegime` contest, `Absolute_Monarchy`, and `Theocracy` (3 institutional forms).
   - `ideas/World 2026 v3.2.0 Regime Audit and Religious State Design.docx` — 8-page audit & religious-state design proposing `transitionRegime`, a full `faithShares`/`religiosity`/`religiousMovements[]` religion layer, 4 additional categories (`Transitional_Government`, `Failed_State`, `Absolute_Monarchy`, `Personalist_Dictatorship`), and 2 new states (`Afghanistan`, `Vatican City`).
   - `ideas/WORLD 2026 v3.2.0 — Military Equipment Subsystem Audit & Remediation Spec.docx` — 13-page equipment/arms-trade/attrition audit & PR-501–PR-507 remediation spec (parked for `v3.4.0+`).
   - `ideas/รายงานข้อเสนอขยายโลก WORLD 2026 เมืองและประเทศที่ควรเพิ่ม.docx` — 14-page city & sovereign-state expansion proposal (`474 → 529+` cities, `60 → 74` states; parked for `v3.4.0+` / requires `Agents.docx` amendment approval).
4. **Owner Directive:**
   - Archive all reference documents in `ideas/` inside the project ZIP.
   - Do **not** rush or cut corners to finish in one pass; split remediation cleanly across multiple phases/waves with full quality and regression testing.
   - **Pause before editing engine code** and produce (1) the detailed English Audit Report and (2) this Master Plan & Handoff Brief so the owner can consult **Agy** first.

---

## 2. Three-Way Spec Reconciliation Matrix

| Design Axis | Our 7-Agent 30Y Audit | `WORLD2026_REGIME_SYSTEM_SPEC.md` | `Regime Audit & Religious State Design.docx` | Proposed v3.3.0 Baseline (Pending Agy Review) |
| :--- | :--- | :--- | :--- | :--- |
| **Regime Enum** | Found `Federal_Union` dead, `CM`/`One_Party` extinct, `Authoritarian` overloaded | **8 closed regimes** + orthogonal `territorialStructure` + `regimeSubtype` | Adds `Transitional_Government`, `Failed_State`, `Absolute_Monarchy`, `Personalist_Dictatorship`, `Theocracy` (11+ regimes) | **Adopt MD Spec 8-regime closed enum + `territorialStructure` + `regimeSubtype`** as v3.3.0 core; optionally layer `Transitional_Government` / `Failed_State` on top if Agy recommends |
| **Theocracy & Religion** | Confirmed `IR` lacks clerical mechanics & `faith` is ungrounded noise | **Secular institutional mechanics** (`CLERICAL_REPUBLIC`, `RELIGIOUS_EMIRATE`, `ECCLESIASTICAL_ELECTIVE`, `officeClass: 'CLERIC'`, `sacredVeto`, `Conclave`) | Full religion simulation (`faithShares`, `religiosity`, `sectarianTension`, `religiousMovements[]`) | **Start with MD Spec 3-form institutional Theocracy** in v3.3.0; keep data hooks clean so full `faithShares`/`religiousMovements` can be added in a later phase without breaking saves |
| **State Roster (`Agents.docx`)** | Audited 60-state baseline | **Keep 60 states** (`IR` = Clerical Republic; Emirate & Ecclesiastical tested via fixtures/transitions) | Proposes adding `Afghanistan` + `Vatican City` (`60 → 62` states; notes `Agents.docx` lock) | **Keep 60 states** in v3.3.0 to honor `Agents.docx` without constitution amendment |
| **`MM` Starting Regime** | Audited as `Military_Junta` | Keep `MM` as `Military_Junta` (`LA → One_Party`) | Suggests `MM` → `Authoritarian (MANAGED)` per Jan–Apr 2026 events | Keep `MM` as `Military_Junta` unless owner/Agy explicitly opt for `Authoritarian (MANAGED)` |
| **Structural Bugs Beyond Specs** | Found 6 `HEAD_OF_STATE` dup/vacancy root causes, `159` Junta snap elections, inverted `militaryLoyalty`, `suppressionIntensity=99` ratchet, `04_:7954` orphaned `autonomyDemandPct`, monarch age-64 retirement & partisan bug | Covers `09_` regex, struggle contest, `decreeEase`, cyber alias, `judMap`, UI chips | Flags missing/dead heads as uninvestigated; covers B1–B7 coup-exile, junta seats, sanctions wipe | **Include ALL 6 extra structural P0 fixes from our 30Y audit** in Wave 2 so zero known bugs survive |

---

## 3. Detailed 5-Wave Engineering Plan (`v3.3.0`)

Every wave edits only `src/engine/01_`–`10_` (and `src/ui.js` in Wave 5), rebuilds via `npm run build`, adds a dedicated regression suite registered in `tests/run_all.js`, and must pass `build:check`, `lint` (`14/14`), `check:invariants` (`31/31`), and `npm test` (`501+` checks) before the next wave begins.

### Wave 1 — Core Regime Architecture, Single Source of Truth & Day-0 Migration
**Modules:** `03_`, `04_`, `06_`, `09_`, `10_`
1. **Closed Enum & Unified Capability Table (`04_`, exported in `10_`)**:
   - Define `REGIME_IDS_VNEXT` (`Democracy`, `Constitutional_Monarchy`, `Absolute_Monarchy`, `Oligarchy`, `One_Party`, `Authoritarian`, `Military_Junta`, `Theocracy`), `REGIME_POWER_RULES_VNEXT`, and `THEOCRACY_FORMS` (`CLERICAL_REPUBLIC`, `RELIGIOUS_EMIRATE`, `ECCLESIASTICAL_ELECTIVE`).
   - Implement `regimeProfile(st)`, `isClosedRegime(st)`, `isDemocraticRegime(st)` (`Democracy | Constitutional_Monarchy`), and update `isAuthRegimeV260(st)` to delegate to `regimeProfile(st)`.
   - Add orthogonal fields `st.territorialStructure` (`UNITARY | FEDERAL | CONFEDERAL`) and `st.regimeSubtype` (`{ oneParty, monarchy, theocracy, authoritarian }`).
2. **Human Core 3.0 Fix (`09_human_core_v310.js`)**:
   - Delete the broken centralized-regime regex at lines `296`, `866`, `1564`; read `regimeProfile(st).centralized`, `councilHeadWeight`, and `councilChair`.
   - Route `Constitutional_Monarchy` war/diplomacy/finance/politics councils to `PRIME_MINISTER` (`headWeight = 0.48`), reserving `HEAD_OF_STATE` (Monarch) for `succession` / `crown` domains.
   - Fix `formalPosition` (`Monarch`, `Supreme Leader`, `Emir`, `Pontiff`, `General`, `General Secretary`, `President`) and fix `09_:860–861` to read `st.politicalPressures.economicPressure` / `oppositionStrength`.
3. **Explicit Day-0 Data & Idempotent Migration (`03_`, `04_`, `06_`)**:
   - Stamp explicit `regimeCategory`, `territorialStructure`, `regimeSubtype` on all `NEW_STATES_V170` and `NEW_STATES_V210` entries (`KP → One_Party/PARTY_MILITARY`, `LA → One_Party/LENINIST`, `KZ`/`DZ → Authoritarian/PERSONALIST`, `SA → Absolute_Monarchy/HEREDITARY`, `AE → Absolute_Monarchy/ELECTIVE_COUNCIL + FEDERAL`, `IR → Theocracy/CLERICAL_REPUBLIC`, `ET → Authoritarian/ELECTORAL_AUTHORITARIAN + FEDERAL`, federal democracies tagged `FEDERAL`).
   - Migrate legacy `Federal_Union → Democracy + FEDERAL/CONFEDERAL` and `Communist → One_Party/LENINIST` silently inside `ensureStateDeepProfileV170` and `migrateWorld` (idempotent via `regimeMigratedV33`).
   - Refactor `computeDefaultPartySystemForStateV260` (`06_:4455`) to project from `regimeProfile(st)` and explicitly parse `/Semi-Presidential/i`, `/Presidential/i`, `/Parliamentary/i` before hashing.
4. **Gate:** `tests/regression_v330_wave1_regime_core.js` (covers spec tests #1, #2, #3, #12 + migration idempotence).

### Wave 2 — P0 Structural Integrity: `HEAD_OF_STATE`, Coup/Exile Loop, Junta, Monarch & Authoritarian Fixes
**Modules:** `01_`, `02_`, `03_`, `04_`, `05_`, `06_`, `07_`, `10_`
1. **Single-Holder `HEAD_OF_STATE` Invariant (`01_`, `02_`, `05_`, `06_`, `07_`)**:
   - Implement `assignUniqueStatePosition(world, st, posId, npc)` and enforce inside `promoteNPC` (`01_:2868`) for unique executive roles (`HEAD_OF_STATE`, `PRIME_MINISTER`, `SUPREME_COMMANDER`).
   - Fix `formGovernmentV260` (`07_:2058, 2084`) to demote `oldHead` in `PRESIDENTIAL` & `SEMI_PRESIDENTIAL`; fix `resolveLeadershipContestV260` (`07_:1577`); set `oldLeader.positionId = 'EXILED_LEADER'` in `createPoliticalExile` (`02_:3838`); capture `wasHead` *before* `unassignNPCFromPosts` in `applyScandalVerdictAndFalloutV240` (`05_:2068`) and block immediate re-appointment of scandal-ousted heads; add immediate acting succession for non-monarch `HEAD_OF_STATE` deaths in `handleNPCDeath` (`06_:2801`).
2. **Break Coup ↔ Exile-Restoration Ping-Pong (`02_`, `07_`)**:
   - Enforce minimum **365-day Junta duration** (`world.tick - pe.sinceTick >= 365`) before `restorePoliticalExile` (`02_:3824`) can fire, plus shared **360-day cooldown** (`_lastRegimeAttemptTick` / `_lastCoupTick`) across all coup and struggle paths.
   - Tag coup-triggered sanctions separately (`st._coupSanctionedBy`) so restoration clears only coup sanctions and preserves unrelated sanctions.
   - On leaving a Junta (`02_:3882`), demote/dissolve the `MILITARY_BACKED` 500-seat junta party, rebuild seats cleanly (eliminating dual `RULING` parties), clear `st.preCoupRegimeCategory`, and close stale `politicalExile` records on any regime change.
   - Fix exile host sorting (`02_`) to use `regimeProfile(host)` instead of `/Junta|Military/i` regex on `governmentType`.
3. **Junta, Monarch, Authoritarian & Federal Fixes (`01_`, `03_`, `04_`, `06_`, `07_`, `10_`)**:
   - Guard `holdParliamentSession` (`10_:543`, `07_:4563`) and `runNoConfidenceV260` (`07_:2474`) against non-electoral/closed regimes (`electoral === 'NONE' || electoral === 'CONCLAVE' || Military_Junta`).
   - Fix inverted `militaryLoyalty` formula (`10_:596`) for `Military_Junta` and exclude `Military_Junta` from self-targeted `military_intervention` (`03_:3645`).
   - Fix `Constitutional_Monarchy` neutrality guard (`07_:430`, check `st.positions.HEAD_OF_STATE === npc.id` rather than `npc.track !== 'political'`), exempt reigning monarchs from age-64 retirement (`01_:2814`), route `fillInstitutionalVacancies` / `validateAndHealWorld` through `computeOrderedSuccessionHeirsV250` for all `succession === 'DYNASTIC'` states, and ensure `>= 2–3` royal house members at Day 0.
   - Add monthly passive decay (`-1.5` to `-2.5`) on `authoritarianOpposition.suppressionIntensity` (`03_:3552–3633`), pass `{ fromAI: true }` at `03_:3396`, enable autonomous `negotiate`/`co_opt_opposition`, sync `ao.militaryConspirators`, and wire `ao.sanctionsRisk >= 75` to sanctions.
   - Fix orphaned `autonomyDemandPct` write (`04_:7954` → `majorCity.regionalPolitics.regionalParliament.autonomyDemandPct`), gate regional tax boycotts on `territorialStructure !== 'UNITARY'`, and fix `06_:1892` referendum election-year sync to `partySystemV260.nextElectionYear`.
4. **Gate:** `tests/regression_v330_wave2_structural_fixes.js` (verifies `0` duplicate/missing heads, `>= 365d` minimum junta duration, `0` junta snap elections, `0` dual `RULING` parties, `0` orphaned autonomy keys).

### Wave 3 — Unified `transitionRegime` Contest, NPC Regime Affinity, Coup Mind & Laws/DecreeEase
**Modules:** `02_`, `03_`, `04_`, `05_`, `07_`, `09_`, `10_`
1. **NPC Regime Affinity & Continuous Diplomatic Distance (`03_`, `09_`, `10_`)**:
   - Implement `regimeAffinity(npc, regimeId, formId)` from `mind.ideology6` distance to `affinityCentroid` + track/office/formative-event modifiers (`CLERIC`, `military`, `business`, `POLITICAL_DETENTION`, `DYNASTIC_TUTELAGE`).
   - Replace binary `78/42` inter-state `ideologicalAffinity` (`02_:4905`, `03_:4091`) with continuous `regimeDistance(stA, stB)` recalculated on every regime transition.
2. **Actor-Driven `transitionRegime` / `triggerRegimeChangeStruggleV230` (`04_`, `07_`, `10_`)**:
   - Replace the 15% `gdpB < 800` lottery in `runLegislationAndPolicyCycleV230` (`04_:8567`) with a crisis-gated round-robin (`stability < 45 || approval < 35 || dissidentNetwork >= 65 || militaryPlotLevel >= 50`).
   - Enforce legal exits table (`§9.1`), reject `newRegime === oldRegime`, require a domestic sponsor NPC with `regimeAffinity >= 25` (beating current regime by `>= 15`), evaluate `evaluateOptionsV310` (`regime.attempt.<target>` vs `regime.hold`), run regime-specific power checks with clean failure path (`_lastRegimeAttemptTick` set, zero party/treasury mutation on failure), and apply `applyRegimeEntryEffects` + regime-matched ruling bloc (`§8.4`, deleting the P8.6 radical-party 56% gift).
   - Restrict foreign patrons to ideological (`distance <= 35`) or hostile-opportunistic (`distanceToIncumbent >= 40`) motives (`sponsorMotive`), modifying power by `±8` without overriding domestic target/party.
3. **Mind-Wired Coups & Palace Coups (`02_`, `03_`, `09_`, `10_`)**:
   - Score coup candidates in `runCoupWatch` using `coupReadiness + 0.4*authority + 0.3*max(0, affinityJunta) + 0.2*(100 - loyaltyToOffice) - 0.3*max(0, warmthToHead)` (`>= 70` threshold) + `NEVER_MILITARY_RULE` / `CONSTITUTIONAL_OATH` red lines; gate `10_:500–502` on crisis & institutional resistance (`loyalistPower * 1.15` for popular `Constitutional_Monarchy`).
   - Permit internal **palace coups** within existing Juntas when `militaryLoyalty < 40` (swapping head general without changing `regimeCategory`).
4. **Constitutional Laws, `decreeEase` & Profile-Driven Institutions (`04_`, `05_`, `07_`)**:
   - Wire `regimeProfile(st).decreeEase` across all regimes (`§6.2`: skip floor when `junta || decreeEase >= 0.85` or `Oligarchy` with `>= 40%` corporate funding; competitive regimes never skip).
   - Fix `LAW_CONSTITUTIONAL_DEMILITARIZATION` (spares `Constitutional_Monarchy`, `Absolute_Monarchy`, `One_Party`, `Theocracy`; restores `preCoupRegimeCategory` when leaving a junta).
   - Fix `LAW_SUPREME_EXECUTIVE_CONSOLIDATION` (remove cyber-law `lawId` alias via `skipLawEffects` flag; preserve `Military_Junta` `APPOINTED` & `One_Party`).
   - Add `LAW_SECULAR_CONSTITUTION` (Theocracy → Democracy/CM, subject to `sacredVeto`) and `LAW_REPUBLICAN_SETTLEMENT` (Monarchy → Democracy, subject to Monarch veto & 3-veto escalation rule).
   - Route `judMap` (`05_:2003`, fallback `0.40` + warn), `partyFoundRate` (`07_:4399`), state party subsidies (`07_:126`), scandal fallout (`05_:2140`), and career scoring (`08_:2500`) through `regimeProfile(st)`.
5. **Gate:** `tests/regression_v330_wave3_transitions_mind.js` (covers spec tests #4, #5, #6, #7, #8, #9, #10, #11, #18, #19, #20).

### Wave 4 — Deep Regime Mechanics: `Absolute_Monarchy`, `Theocracy` (3 Forms), `Oligarchy` & `One_Party`
**Modules:** `03_`, `04_`, `05_`, `06_`, `07_`, `08_`, `09_`
1. **`Absolute_Monarchy` (`SA` `HEREDITARY`, `AE` `ELECTIVE_COUNCIL`)**:
   - Key dynastic succession (`05_`, `06_`) off `regimeProfile(st).succession === 'DYNASTIC'` so `SA` uses true royal succession as sovereign government (`councilHeadWeight = 0.84`).
   - Implement `ELECTIVE_COUNCIL` succession for `AE`: up to `7` highest-authority adult house heads vote via `evaluateOptionsV310` (`succession` domain), allowing a younger high-authority relative to defeat an eldest son.
2. **`Theocracy` (3 Institutional Forms + `officeClass: 'CLERIC'` + `CLERICAL_ESTABLISHMENT`)**:
   - Add `CLERICAL_ESTABLISHMENT` party archetype (`econ 10, social 55, nationalism 45, authoritarian 75`), `GUARDIAN_CHAIR` office/alias, `officeClass: 'CLERIC'` initialization (`faith = +55 + gaussian*10`), and yearly lay `faith` drift (`+4/yr` toward clerical mean inside Theocracies).
   - **`CLERICAL_REPUBLIC` (`IR`)**: Dual executive (Supreme Leader + filtered President); Assembly of Experts (`GUARDIAN_CHAIR` + up to 4 clerics) selects successor by `0.45*faith + 0.25*authority + 0.20*tenure + 0.10*popularity`; presidential elections filter out `faith < 15 || authority < 0`; `sacredVeto` on `SACRED_DOMAINS` (`0.35 + (guardian.faith/100)*0.40`).
   - **`RELIGIOUS_EMIRATE`**: Emir title, `electoral: 'NONE'` (postpones elections silently after first notice), `clergyMilitaryFusion`, `educationDriftPerYear: -1.2` (floor `25`; halves civilian research below `40`), commander-split junta threat (`faith < 20 && coupReadiness >= 55`).
   - **`ECCLESIASTICAL_ELECTIVE`**: `CONCLAVE` succession (up to `12` clerics `age >= 40`, `2/3` supermajority across up to 4 elimination ballots), `0` parties, offensive war veto (`NEVER_OPEN_OFFENSIVE_WAR`), reputational diplomacy (`+8`), excluded from nationalization (`08_`).
3. **`Oligarchy` (Real Corporate Selectorate)**:
   - Ruling bloc `BUSINESS_TECHNOCRAT` / `CONSERVATIVE_ESTABLISHMENT`; weighted ballot `0.55*voteShare + 0.45*partyFundingPercentile`; `electionIntegrity: 55`; `decreeEase: 0.70` gated on `>= 40%` corporate funding; seat top `1–2` domestic `CEO_DIRECTOR` / `OLIGARCH` house heads on `finance`/`politics` councils; `+50%` labor strike retaliation magnitude; remove free `1.012x` GDP entry multiplier; add `Oligarchy` faction ecosystem (`CONGLOMERATE_CARTEL`, `BANKING_ELITE`, `PATRONAGE_PARTY`, `LABOR_UNION`).
4. **`One_Party` (`LENINIST` & `PARTY_MILITARY`)**:
   - Replace `/People/i` regex with `regimeSubtype.oneParty === 'LENINIST'`; Politburo (`PARTY_LEADER` + 2 faction leaders) on `politics` council (`headWeight = 0.72`); cap managed opposition vote at `15%` (excess → `underground.dissidentNetwork`); disable floor-crossing (`07_:4461`), ruling-party splitting (`07_:1602`), and Western constitutional referendums (`06_:2069`); `PARTY_MILITARY` (`KP`) routes internal military plots to `PARTY_CONGRESS` unless `affinityJunta - affinityOneParty >= 25`.
   - Add dedicated faction ecosystems for `Absolute_Monarchy`, `Oligarchy`, and all 3 `Theocracy` forms (`03_`), and update `08_` nationalization to use `isClosedRegime(st)`.
5. **Gate:** `tests/regression_v330_wave4_regimes_theocracy.js` (covers spec tests #13, #14, #15, #16, #17 + Oligarchy & One_Party invariants).

### Wave 5 — UI Overhaul, 30-Year Multi-Seed Soak, Docs Sync & Verified v3.3.0 ZIP Release
**Modules:** `src/ui.js`, `tests/`, docs, `tools/pack_release.js`
1. **UI Overhaul (`src/ui.js`)**:
   - Dynamically render all `8` regime overview chips from `Object.keys(REGIME_POWER_RULES_VNEXT)` (stop merging `Constitutional_Monarchy` into `Democracy`).
   - Display `labelTh` + subtype/form in parentheses in state headers; filter/disable illegal transition targets in the legislation dropdown (`§9.1`).
   - Add UI smoke test (#21).
2. **Full Verification & Multi-Seed 30-Year Soak**:
   - Run all `21` spec tests + all `4` Wave regression suites + `npm test` (`501+` checks) + `test:qa` + `test:soak20` + a **3-Seed × 30-Year Regime Soak** verifying:
     - `0` exceptions, `0` `NaN`, `0` duplicate/missing `HEAD_OF_STATE`, `0` dual `RULING` parties, `0` restoration under `365` days.
     - `Constitutional_Monarchy` and `One_Party` remain healthy over 30 years (no extinction).
     - Regime transition counts per decade are historically plausible (not `921` random flips).
     - `v3.2.0` save loads cleanly via `migrateWorld` with deterministic continuation.
3. **Release Packaging (`v3.3.0`)**:
   - Bump version to `3.3.0`, update `CHANGELOG.md`, `CHECKPOINT.md`, `QA_REPORT.md`, `ROADMAP.md`, rebuild `src/engine.js` & `index.html`, pack clean ZIP (preserving all `ideas/` files), and run Clean-Extract Verification (`check_invariants.js` + `test_and_benchmark.js`).

---

## 4. Open Decisions for Agy Review (Before Starting Wave 1)

1. **Regime Enum Scope (`8` vs. `10–11`):** Confirm whether v3.3.0 should lock on the MD Spec's **8 closed regimes** (`+ territorialStructure + regimeSubtype`), or also add `Transitional_Government` / `Failed_State` from the Docx in this same release (vs. deferring them to v3.3.1 / v3.4.0).
2. **Religion Layer Scope:** Confirm whether v3.3.0 should implement the MD Spec's **secular institutional 3-form Theocracy** first, or also wire `faithShares` / `religiosity` / `sectarianTension` / `religiousMovements[]` across all 60 states immediately.
3. **Starting State Overrides:** Confirm whether `MM` stays `Military_Junta` (MD Spec) or shifts to `Authoritarian (MANAGED)` (Docx), and confirm keeping the `60`-state baseline (`Agents.docx`) rather than adding `Afghanistan` / `Vatican City` in v3.3.0.
4. **Sequencing of `ideas/` Backlog:** Confirm that Military Equipment (`PR-501–507`) and World Expansion (`474 → 529+` cities / `60 → 74` states) remain separate subsequent releases (`v3.4.0` and `v3.5.0`) after v3.3.0's regime foundation passes 30-year multi-seed soak.
