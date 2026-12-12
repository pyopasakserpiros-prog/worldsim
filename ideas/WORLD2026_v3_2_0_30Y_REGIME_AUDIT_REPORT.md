# WORLD 2026 (v3.2.0) — 30-Year Multi-Regime Empirical Simulation & Static Code Audit Report

**Baseline Build:** `World2026 v3.2.0 (Deep NPC Mind Wiring)` (`src/engine.js` compiled from `src/engine/01_*.js`–`10_*.js`, `47,942` lines)  
**Audit Date:** `2026-12-12`  
**Methodology:**
1. **7-Agent Parallel Deep Audit**: One dedicated auditor per regime defined in `REGIME_POWER_RULES_V230` (`Democracy`, `Constitutional_Monarchy`, `Authoritarian`, `One_Party`, `Military_Junta`, `Oligarchy`, `Federal_Union`).
2. **Full 30-Year Real-Tick Simulation**: `10,950` `Engine.stepDay(world)` ticks (`2026-01-01` → `2055-12-31`, `Seed 2026`) executed per regime auditor, plus an in-memory 30-year sandbox stress test for `Federal_Union` (`US`, `DE`, `IN`, `BR` initialized as `Federal_Union` at Day 0).
3. **Static Code & Human Core 3.0 Wiring Trace**: Line-level inspection across `src/engine/01_`–`10_` and `src/ui.js`, cross-referenced with two external audit/design documents (`WORLD2026_REGIME_SYSTEM_SPEC.md` and `World 2026 v3.2.0 Regime Audit and Religious State Design.docx`).

---

## 1. Executive Summary & 30-Year Global Scorecard

The simulation engine is **computationally stable** over 30 full years (`0` runtime exceptions, `0` `NaN`/`Infinity` values across all 60+ states, `27.06 ms/tick`, `409.4 MB` peak heap). However, the **political regime layer exhibits severe structural, logical, and data-integrity failures across all 7 regimes**:

| Regime (`REGIME_POWER_RULES_V230`) | Day 0 (`2026`) | Year 10 (`2035`) | Year 20 (`2045`) | Year 30 (`2055`) | Unbroken 30y Survival | Primary Pathology |
| :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| **`Democracy`** | `37` | `28–30` | `22–25` | `31–36` | **`0 / 37` (`0%`)** | Misclassified `KP`/`DZ`; `299` exits / `293` entries; `gdpB < 800` ping-pong & coup loops |
| **`Constitutional_Monarchy`** | `12` | `5` | `1` | **`0`** | **`0 / 12` (`0%`)** | **100% permanently extinct by Day 7,363 (`2046-02-28`)**; 3 one-way exit traps; Human Core classifies as autocracy; monarchs join parties & win PM |
| **`Authoritarian`** | `7` | `5` | `11` | `8–9` | **`0 / 7` (`0%`)** | Flattens `Absolute_Monarchy` (`SA`/`AE`) & `Theocracy` (`IR`) into `PRESIDENTIAL`/`MANAGED`; `suppressionIntensity` ratchets to `99` permanently; `AE` 40 regime flips |
| **`One_Party`** | `2` | **`0`** | **`0`** | **`0`** | **`0 / 2` (`0%`)** | **100% permanently extinct by Day 3,259 (`2034-12-05`)**; zero autonomous entry paths; `LAW_SUPREME_EXECUTIVE_CONSOLIDATION` overwrites `One_Party → Authoritarian` |
| **`Military_Junta`** | `2` | `14–16` | `21–27` | `17–23` *(peak `34` / `46.6%`)* | — | Hyper-permissive coup/struggle entry (`444` entries) vs. broken exits (`0` legislative exits); avg stability collapses to `15.4–24.1`; `159` snap elections fired while Junta |
| **`Oligarchy`** | `0` | `8–9` *(peak `11`)* | `5` | `4` | — | Pure cosmetic label over `Democracy` (`electionIntegrity: 85`, `judiciaryCapture: 15`, `0%` oligarch house heads); `77` entries / `73` exits driven by `gdpB < 800` toggle |
| **`Federal_Union`** | **`0`** | **`0`** | **`0`** | **`0`** | **`0 / 4`** *(sandbox)* | **100% unreachable dead regime** (`EU` deleted at boot, omitted from `validRegimes`); sandbox test shows `17+` missing `isDem` checks & `0/4` survival past Year 18 |

*(Note: Minor count deltas between aggregate and per-regime runs reflect the `12` dynamically seceded states `ST_*` that grow the live roster from `60` to `72` states by 2055.)*

### Headline Systemic Metrics (Seed `2026`, `10,950` Ticks)
- **Total Regime Transitions:** **`921–981`** transitions across 30 years (~`15.3` transitions/state; e.g., `AE: 40`, `ME: 31`, `CN: 29`, `LA: 27`, `VN: 26`, `CA: 26`, `IR: 25`, `ET: 24`, `TH: 23`, `GB: 23`).
- **Duplicate Active `HEAD_OF_STATE` Corruption:** **`45 / 60` states** held `2–4` simultaneous living `HEAD_OF_STATE` NPCs (`FR: 278` state-months, `AT: 238`, `VN: 226`, `IE: 219`, `SA: 213`, `MX: 195`, `US: 119`, `CN: 140`).
- **Missing/Vacated `HEAD_OF_STATE` Corruption:** **`14 / 60` states** operated with **zero** living `HEAD_OF_STATE` NPCs (`SE: 86` state-months / ~`7.2` years, `MN: 28`, `TH: 12`, `NO: 12`).
- **Global Stability Collapse:** Mean stability fell from `77–87` (2026) to `17–53` (2055) as coup-exile spirals and un-decayed `suppressionIntensity = 99` drained legitimacy worldwide.

---

## 2. Cross-Cutting P0 Code Defects (Affecting All Regimes)

### P0-A. Human Core 3.0 Centralized-Regime Regex Inversion (`09_human_core_v310.js:296, 866, 1564`)
All three regime-centralization checks in `09_human_core_v310.js` (`computeEchoChamberPctV310`, `updateNpcAffectAndDrivesV310`, `evaluateStateCouncilV310`) use:
```js
const isCentralized = /Autocracy|Military|Junta|One-Party|Monarchy|Dictator/i.test(reg);
```
- **Fails to match `'Authoritarian'`** (no `Authoritarian` token), **`'One_Party'`** (underscore vs. hyphen `One-Party`), and **`'Oligarchy'`**. Consequently, `CN`, `VN`, `RU`, `SA`, `IR`, `AE`, `EG` receive **democratic deliberation weights** (`headWeight = 0.48`, `echoChamber = +0`).
- **Falsely matches `'Constitutional_Monarchy'`** via `Monarchy`, penalizing `UK`, `JP`, `SE`, `NL`, `CA`, `AU`, `TH`, `NO`, `DK`, `NZ`, `ES`, `MY` with **autocratic centralization** (`headWeight = 0.78`, `echoChamber = +18`, `isCentralized = true`), and erroneously seats the ceremonial Monarch as council chair instead of `PRIME_MINISTER`.
- **Dead Pressure Paths (`09_human_core_v310.js:860–861`)**: Reads `st.economicPressure || 24` and `st.oppositionPressure || 28` instead of `st.politicalPressures.economicPressure` / `st.politicalPressures.oppositionStrength`, preventing `regime_fragile` beliefs (`09_:984`) from tracking real opposition strength.
- **Unused Function (`09_:1545`)**: `councilDecisionV310` has zero call sites across `01_`–`10_`.

### P0-B. `HEAD_OF_STATE` Single-Holder Invariant Violation (45 Duplicate States, 14 Vacant States)
Six independent code paths break single-holder `HEAD_OF_STATE` integrity:
1. **`promoteNPC` (`01_core_catalogs_world.js:2868–2882`)**: Sets `npc.positionId = newPosId` and `st.positions[newPosId] = npc.id` without demoting any other active NPC currently holding `positionId === newPosId`.
2. **`formGovernmentV260` (`07_parties_elections_influence_v260.js:2058–2065, 2084–2092`)**: The `PARLIAMENTARY` `else` branch (`07_:2096–2100`) demotes `oldHead` to `MP_LEGISLATOR`, but both `SEMI_PRESIDENTIAL` and `PRESIDENTIAL` branches omit `oldHead` demotion — leaking a duplicate `HEAD_OF_STATE` on every presidential/semi-presidential election (`NG`, `IR`, `RU`, `FR`, `US`, `SA`).
3. **`resolveLeadershipContestV260` (`07_parties_elections_influence_v260.js:1561, 1573–1581`)**: Promotes `winner` to `HEAD_OF_STATE` / `PRIME_MINISTER` while setting only `oldL.partyRole = 'MEMBER'`, leaving `oldL.positionId === 'HEAD_OF_STATE'`.
4. **`createPoliticalExile` (`02_military_politics_v110_v160.js:3836–3841, 4480`)**: Un-retires the deposed leader (`retired = false`) and nulls `st.positions[rk]`, but never clears `oldLeader.positionId` from `'HEAD_OF_STATE'`, causing `102` yearly duplicate-head anomalies during Juntas.
5. **`applyScandalVerdictAndFalloutV240` (`05_disasters_scandals_kinship_v240_v250.js:2068–2089`)**: Calls `unassignNPCFromPosts(world, subj)` (setting `st.positions.HEAD_OF_STATE = null`) **before** testing `if (st.positions.HEAD_OF_STATE === subj.id)`, which is then always `false`. Leaves `HEAD_OF_STATE === null` until `validateAndHealWorld` (`03_:2348–2357`) re-appoints the exact scandal-ousted leader!
6. **`handleNPCDeath` (`06_underground_parties_boot_v250_v260.js:2801–2807`)**: Only triggers immediate succession when `wasMonarchHead` is true; non-monarch `HEAD_OF_STATE` deaths leave the slot `null` until the next election/heal sweep.

### P0-C. Unconditional `gdpB < 800` Regime-Overthrow Lottery & Binary Ping-Pong (`04_:8567–8574, 8443–8449`, `07_:5751–5794`)
- `runLegislationAndPolicyCycleV230` runs every **12 ticks** (`10_:614`: `t % 12 === 7` = `912` cycles/30y). On a `15%` roll (`~137` fires/30y), it selects a random state matching `(s.stability || 70) < 62 || (s.gdpB || 200) < 800`.
- Because of `|| (s.gdpB || 200) < 800`, all `13` starting states with `gdpB < 800` (`GR`, `NZ`, `IL`, `MN`, `DK`, `PT`, `FI`, `UA`, `KP`, `CD`, `MM`, `LA`, `ET`) are permanently eligible for spontaneous regime overthrow **even at `80–92%` stability** (`GR` flipped `Democracy → Oligarchy` on Day 55 at `stab=79.2, legit=80.1`; `NZ` flipped `CM → Oligarchy` at `stab=87.7, appr=84.8`; `IL` at `stab=82.9`).
- `triggerRegimeChangeStruggleV230` (`04_:8443–8449`) with `targetRegime = null` is a zero-cooldown, zero-actor, 100%-success binary toggle: `Democracy`/`Constitutional_Monarchy` → `Military_Junta` or `Oligarchy`; **all other regimes** (`One_Party`, `Authoritarian`, `Oligarchy`, `Military_Junta`, `Federal_Union`) → `Democracy`.
- The `07_:5751–5794` wrapper then hands `56%` of parliament seats and `RULING` status to whichever non-ruling party has the highest `radicalism + popularity`, regardless of whether the target regime is a junta, oligarchy, or democracy.

### P0-D. Coup ↔ Exile-Restoration Ping-Pong Loop (`02_:169–213, 3824–3905, 4494–4505`, `10_:500–502`)
- **Hyper-permissive Coup Entries (`444` Junta entries in 30y)**:
  - `runCoupWatch` (`02_:4494–4505`): Fires every 30 ticks at `12%` with **zero cooldown**, **zero NPC mind/loyalty check**, grabbing the first living `[SUPREME_COMMANDER, ARMY_CHIEF, DEFENSE_MINISTER]` (accounted for **`331 / 444` = `74.5%`** of Junta entries). Even fiercely loyal generals (`loyalty: 81–94`, `satisfaction: 92`, `coupReadiness: 0`) are drafted to overthrow their own governments.
  - `triggerMilitaryCoup` (`02_:169–181`): `coupPower` (5 terms, ceiling `~460`) beats `loyalistPower * 0.82` (4 terms, threshold `<= 328`) with zero institutional resistance for stable democracies.
  - `10_:500–502`: Every 15 days, any Tier 3+ military NPC with `satisfaction <= 24 && authority >= 68 && ambition >= 75` has a `6%` coup chance with zero stability/regime check.
  - **`npc.coupReadiness` (`01_:4116`) is dead for coups**: Incremented in 6 files (`04_:7932`, `05_:753, 2160, 3340, 4897`, `07_:2436, 3195, 5611`), never read by any coup trigger.
- **Zero-Grace-Period `restorePoliticalExile` (`374` exits in 30y)**:
  - `triggerMilitaryCoup` clamps Junta `stability` to `20.0` (`02_:212`). `runExileCycle` (`02_:3824`, `t % 30 === 5`) restores `preCoupRegimeCategory` the instant `stability < 15` with **zero minimum duration** — producing **`54` exact 45-day Juntas** (e.g., `IR` tick `650 → 695`) and **`125` Juntas lasting `<= 90` days**.
  - On restoration (`02_:3882–3903`), `st.sanctionedBy = []` wipes unrelated sanctions, `MILITARY_BACKED` retains `500/500` seats as `RULING` simultaneously with the restored party (`0` seats) creating **dual `RULING` parties**, `preCoupRegimeCategory` is never cleared, and active exiles can overwrite a later, different regime (`5` democratic flips caused by stale exiles).

### P0-E. Dead `decreeEase`, Broken Law Switches & `judMap` Fallthrough
- **`decreeEase` (`04_:7389–7437`)**: Only read once across all 10 modules (`07_:5427`, `juntaOverride`). Completely ignored for the other 6 regimes.
- **`LAW_SUPREME_EXECUTIVE_CONSOLIDATION` (`07_:5496–5515`)**:
  1. Temporarily aliases `lawId` to `LAW_INTERNAL_SECURITY_CYBER`, accidentally applying cyber-law effects (`mediaControl +12`, `intelSuppression +10`, `dissident -6`).
  2. Overwrites `One_Party → Authoritarian` and `Constitutional_Monarchy → Authoritarian` (`07_:5498`).
  3. Unconditionally writes `st.partySystemV260.electoralSystem = 'MANAGED'` (`07_:5503`) even on `Military_Junta` states (`22` `APPOINTED → MANAGED` corruptions across `21` states including `US`, `JP`, `FR`, `NL`, `PK`, `AU`, `ET`).
- **`LAW_CONSTITUTIONAL_DEMILITARIZATION` (`04_:8203–8209`)**: Unconditionally overwrites `st.regimeCategory = 'Democracy'` and `st.governmentType = 'Reformed Parliamentary Democracy'`, abolishing `Constitutional_Monarchy` (`NL` Day 1267 at `stab=76.0`), `One_Party`, and `Federal_Union`.
- **`judMap` (`05_:2003–2010`)**: Missing keys (`Oligarchy`, `Federal_Union`, any new regime) silently default to `0.80` (full liberal-democracy judicial independence).

---

## 3. Per-Regime Empirical & Code Findings (All 7 Regimes)

### 3.1 `Democracy` (`37` starting states → `0/37` unbroken in 30y)
- **Day-0 Misclassification (`03_:516`, `04_:9`)**: `NEW_STATES_V210` omits `regimeCategory`; fallback regex defaults `KP` (`"Single-Party Military State"`), `DZ` (`"Maghreb Sovereign Directorate"`), `CD`, and `KZ` to `Democracy` (`electionIntegrity: 85`). `KP` spent `5,796` days as a `Democracy` and held `6` democratic elections.
- **Broken `executiveType` Hash (`06_:4455–4464`)**: Checks only `/Parliamentary/i`, then hashes `st.id` — turning presidential republics (`KR`, `KZ`) into `PARLIAMENTARY` and `AT` into `PRESIDENTIAL`.
- **Referendum Sync Clobber (`06_:1892–1920`)**: Constitutional reforms mutate `st.democracyState.nextElectionYear` without updating `st.partySystemV260.nextElectionYear`, immediately overwritten by `syncLegacyPoliticsV260` (`06_:4944`).
- **Binary Diplomatic Penalty (`02_:4905`, `03_:4091`)**: `sameRegime = (A.regimeCategory === B.regimeCategory)` penalizes `US`/`FR`/`DE` against `UK`/`JP`/`CA`/`AU` (`-4` equilibrium, `42` affinity) while rewarding `US`–`KP` (`+5`, `78`).

### 3.2 `Constitutional_Monarchy` (`12` starting states → `0` by Year 2046)
- **100% Permanent Extinction**: `12 → 7 (2031) → 5 (2036) → 1 (2044) → 0 (2047–2056)`. All `32` re-entries were temporary `restorePoliticalExile` coup reversals; **zero** other paths can create or restore `Constitutional_Monarchy`. Permanent deaths: `7` via `triggerRegimeChangeStruggleV230`, `4` via `LAW_SUPREME_EXECUTIVE_CONSOLIDATION` (`CA`, `SE`, `JP`, `ES`), `1` via `LAW_CONSTITUTIONAL_DEMILITARIZATION` (`NL`).
- **Systemic `Democracy`-Only Exclusions (`10+` sites)**: `06_:441` initializes `executivePowerV250 = 85` (dictator level); `04_:574` sets Central Bank independence to `52` (vs. `84`); `06_:1653` flags all referendums `ILLEGAL`; `06_:537, 1057, 1535` strip democratic protest-negotiation and separatist-autonomy bonuses.
- **Monarch–PM Conflation & Partisan Monarchs (`07_:430, 1575, 2051`)**: Neutrality guard checks `if (npc.track !== 'political')`, which **always fails** because all 12 monarchs spawn with `track === 'political'`. All 12 join parties (`DEPUTY`/`MP`) and get elected `PRIME_MINISTER`, overwriting their own `npc.positionId` from `'HEAD_OF_STATE'` to `'PRIME_MINISTER'` (causing `SE`'s 86-month missing-head anomaly and `1,607–5,463` conflation days across every CM state).
- **Age-64 Retirement & Bypassed Succession (`01_:2814, 3049`)**: Reigning monarchs retire at age `64` and are replaced by random civilians (`pickCandidate('civilian')`), bypassing `computeOrderedSuccessionHeirsV250`. Five of 12 royal houses spawn with `1` member (`0` heirs). `DYNASTY_LOYALIST` (`09_:108, 241`) is never bound to royal houses or `ROYALIST_TRADITIONAL` parties.

### 3.3 `Authoritarian` (`7` starting states; `21` non-starting entrants)
- **Six-in-One Taxonomy Flattening**: Lumps `SA` (`Absolute Monarchy`), `AE` (`Federal Elective Monarchy`), `IR` (`Islamic Theocratic Republic`), `RU` (`Presidential Directorate`), `ME` (`Sovereign Council`), `EG`, and `ET` into identical `PRESIDENTIAL` / `MANAGED` / `2–4` party templates with zero royal succession (`05_:4299` gates `successionRuleV250` strictly on `Constitutional_Monarchy`, even though `04_:1000` and `08_:1245` already reference `'Absolute_Monarchy'`).
- **One-Way `suppressionIntensity` Ratchet (`03_:3541–3633`)**: Initializes at `58` (backfire threshold `>= 62`). Zero passive decay exists, and `negotiate`/`co_opt_opposition` are never called autonomously. All `7` states pin permanently at `99`, driving chronic collapse (`AE: 40` regime changes, `ME: 31`, `IR: 25`, `ET: 24`, `SA: 20`, `RU: 18`). `ao.sanctionsRisk` and `ao.foreignCriticism` are write-only (`0` sanctions triggered); `ao.militaryConspirators` stays frozen at `14`.
- **Crackdown Red-Line Bypass (`03_:3396`)**: Calls `executeAuthoritarianAction(..., 'intimidate', { silent: true })` without `{ fromAI: true }`, bypassing `NEVER_ORDER_MASS_CRACKDOWN`.

### 3.4 `One_Party` (`2` starting states: `CN`, `VN` → `0` by Year 2034)
- **100% Permanent Extinction**: `CN` exited permanently Day `1,015` (`2028-10-12`); `VN` exited permanently Day `3,259` (`2034-12-05` via `LAW_SUPREME_EXECUTIVE_CONSOLIDATION` overwriting `One_Party → Authoritarian`). Zero autonomous entry paths exist anywhere in `01_`–`10_`.
- **Day-0 Misclassifications**: `KP` → `Democracy`; `LA` (`"Mekong States Council"`) → `Military_Junta` via `/Junta|Council/i` (`03_:516`).
- **Missing Politburo & Multi-Party Leaks**: `ensurePartiesV260` (`07_:224`) creates `2–3` separate parties; `runFloorCrossingForStateV260` (`07_:4461`) allows MPs to defect out of the ruling party; `resolveLeadershipContestV260` (`07_:1602`) allows losing contenders to split the ruling party (`35%` chance, spawning `PTY_362` in `CN`); `runReferendumCycleV250` (`06_:2069`) triggered `45` constitutional referendums across `CN`/`VN`.

### 3.5 `Military_Junta` (`2` starting → peak `34` states / `46.6%` of world)
- **Asymmetric Entry/Exit Ratchet**: `444` entries (`331` `runCoupWatch`, `62` `runInternalPolitics`, `33` non-coup `triggerRegimeChangeStruggleV230`, `13` breakaway `NEW_MILITARY_STATE`, `5` Tier-3 psych) vs. `417` exits (`374` exile collapses, `43` struggles, **`0` legislative demilitarizations** because `07_:5222` zeroes `LAW_CONSTITUTIONAL_DEMILITARIZATION` for `MILITARY_BACKED`). Non-coup Junta entries (`33` + `13`) have `exileActive: false`, forming a permanent zombie Junta stock (`21/23` final Juntas at Y2055; `16/23` ruled by non-military `HEAD_OF_STATE`).
- **Unguarded Parliamentary Snap Elections (`159` Junta Elections)**: `holdParliamentSession` (`10_:543–552`, `07_:4563–4572`) and `runNoConfidenceV260` (`07_:2474–2594`) lack `Military_Junta` guards, firing `159` `SNAP_ELECTION` cycles (`28` while `electoralSystem === 'MANAGED'` due to `07_:5503`) and collapsing `HEAD_OF_STATE` & `PRIME_MINISTER` into one person (`325` yearly occurrences).
- **Inverted `militaryLoyalty` Formula (`10_:596`, `03_:3645`)**: `100 - militaryInfluence * 0.45 - warExhaustion * 0.25` pins Juntas (`militaryInfluence: 88–96`) at `~57` loyalty, triggering `military_intervention` (`stability -5`) **against the Junta itself**. Counter-coups inside Juntas are blocked during ticks (`02_:4470–4473`).

### 3.6 `Oligarchy` (`0` starting → peak `11` states; `77` entries / `73` exits)
- **No-Man's-Land Contradictions**: Treated as `Democracy` in `06_:4455` (`electionIntegrity: 85`, `judiciaryCapture: 15`, `mediaPartisanship: 32`) and `07_:60` (`isAuthRegimeV260 === false`), treated as `isAuth` in `04_:8525`, and falls between *both* branches in `07_:126` (`$0` state party subsidies: `4.11%` vs `99.62%` in `Democracy`), `07_:4399` (`regFactor = 0.10`), `05_:2140` (immune to scandal snap elections & auth fallout), `06_:536` (neither crackdown nor negotiate bonus), and `08_:2500` (penalizes `BUSINESS` career score vs. `Democracy`).
- **Zero Corporate Rule**: `CEO_DIRECTOR` and `OLIGARCH` houses are never seated in `evaluateStateCouncilV310` (`09_:1547`); `0.00%` of `Oligarchy` heads are from `OLIGARCH` houses; `LAW_WEALTH_TAX_WELFARE` passed `10` times (equal to `LAW_CORPORATE_DEREGULATION_SEZ`); `0/48` executive policies were fast-tracked despite `decreeEase: 0.72`.
- **Ghost Military Party Inheritance**: `41` `Military_Junta → Oligarchy` exile restorations left `MILITARY_BACKED` with `500/500` seats, winning `54 / 69` (`78.3%`) elections held under `Oligarchy`.

### 3.7 `Federal_Union` (`0` starting → `0` baseline ticks; `0/4` sandbox survival)
- **Orphaned & Unreachable**: Its sole owner (`EU`, `03_:212`) is deleted at boot (`04_:298–301`), and `'Federal_Union'` is omitted from `validRegimes` (`04_:8441`). Untargeted struggles (`04_:8444–8448`) hit `else { newRegime = 'Democracy'; }`.
- **17+ Missing `isDem` Checks**: In the 30-year sandbox test (`US`, `DE`, `IN`, `BR` → `Federal_Union`), `US`/`DE` booted with `executivePowerV250 = 85` (climbing to `100`) and `centralBank.independence = 52` (dropping to `15.0`); `IN`'s `5/5` referendums were marked `ILLEGAL`; state party subsidies dropped to `$0` (`96.6%` revenue loss); youth `MEDIA` career score took a `-10` censorship penalty (`17`-point swing).
- **Orphaned Regional Tax-Boycott Key (`04_:7954`)**: `executeLoserRetaliationV230` writes `+12` to `majorCity.regionalPolitics.autonomyDemandPct`, whereas all engine readers inspect `majorCity.regionalPolitics.regionalParliament.autonomyDemandPct` — leaving `117–136` cities globally with dead orphaned values (e.g., `CITY_EU_BR` orphaned `100` vs. real `43.4`).

---

## 4. UI & Presentation Gaps (`src/ui.js`)

- The regime overview (`src/ui.js` ~line `10082`) renders only 4 hardcoded chips (`Democracy`, `Oligarchy`, `Military_Junta`, `One_Party`), omits `Authoritarian`, and folds `Constitutional_Monarchy` counts into `Democracy`.
- Labels exist for `Theocracy` and `Absolute_Monarchy` in parts of `src/ui.js` without backing engine rules.
- Legislation regime-target dropdown offers all regimes indiscriminately without filtering legal exits per state.

---

## 5. Cross-Reference with External Audits & Specs

This audit independently confirms **>85%** of findings in `WORLD2026_REGIME_SYSTEM_SPEC.md` and `World 2026 v3.2.0 Regime Audit and Religious State Design.docx`, while **resolving all open "uninvestigated" gaps** noted in those documents:
- Identified all **6 exact code root causes** of the missing/duplicate `HEAD_OF_STATE` anomalies (flagged as uninvestigated in Docx p. 3).
- Quantified `Constitutional_Monarchy` (`100%` extinct by 2046) and `One_Party` (`100%` extinct by 2034) extinction curves, `159` unguarded Junta snap elections, the inverted `militaryLoyalty` self-intervention bug, the `suppressionIntensity = 99` ratchet, and the `04_:7954` orphaned `autonomyDemandPct` key.
- Confirmed the exact `LAW_SUPREME_EXECUTIVE_CONSOLIDATION` cyber-alias & `MANAGED`-overwrite bug, `09_human_core_v310.js` regex inversion, `gdpB < 800` struggle lottery, and `restorePoliticalExile` 45-day ping-pong loop.
