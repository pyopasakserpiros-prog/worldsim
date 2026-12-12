# WORLD 2026 — Human Core v3.1 Master Specification (Full-Depth Living Mind)

**Version:** `3.1.0` (built on `v3.0.0` Modular 10-Module Engine + `WorldEventBus` + Save v3)  
**Constitution:** `Agents.docx` remains untouched and authoritative (`0 Math.random()`, exact 3 `<script>` blocks in `index.html`, Pure Observer & Edit-Only Sandbox, Strict World Symmetry across all 60 states, Zero-Detail-Loss).  
**Save Budget:** Up to `50 MB` Gzipped Save v3 (actual expected: `~8–16 MB` at 20 years) — unlocking rich lifelong memory, deep social graphs, and full decision biographies.

---

## 1. Architecture Overview (Merged Best-of-3 Design)

Human Core v3.1 merges the architectural discipline of `HUMANKIND_CORE_SPEC_EN.md` with the Observer/Geo-Sim richness of `World2026 Human Core V3 Design Blueprint.txt` and the empirical depth of `Human Core v3 (.docx)`:

- **Single Frozen Decision Kernel (`Mind`)** in `src/engine/08b_human_core_v310.js` — replaces greedy argmax (`proposals[0]`), scripted `if/else` ladders (`evaluateNPCDecision20`), and person-less state RNG (`runAutonomousStateAI`).
- **Separation of Mind & Domain (Future-Proof Plugin API)**:
  - `Mind.registerSensor(id, positionIds, fn)`
  - `Mind.registerActions(moduleId, fn)`
  - `Mind.registerEffector(actionId, fn)`
  - `Mind.consider(world, npc, rng)` — 9-Step Human Decision Kernel
  - `Mind.evaluateOptions(world, npc, domain, options, rng, ctx)` — Universal Adapter for domain hooks
  - `Mind.evaluateStateCouncil(world, state, domain, options, rng, ctx)` — Executive Council Aggregator weighted by regime & `realInfluence`
  - `Mind.observeOutcome(world, npc, outcome, rng)` — Standardized write-back (affect, memory, symmetric relations, habits, commitments, `integrityScar`)
  - `Mind.deriveFacets(npc)` — Live derived facets (`displayedEQ`, `archetypeLabel`, `riskTolerance`, `formalPosition`, `competence`, `corruptionRisk`)
  - `Mind.plantMemory(world, npc, mem)`, `Mind.injectAffect(npc, delta)`, `Mind.applyPreset(npc, presetId, lockFields)`
- **Compat Facade (`syncLegacyNpcFields`)**: Keeps `npc.intelligence`, `npc.personality.*`, `npc.loyalty`, `npc.satisfaction`, `npc.grievance`, `npc.humanThought`, `npc.formalPosition` synchronized with `npc.mind` so all 489 legacy & PR regression checks remain green.

---

## 2. Full-Depth Data Contract (`npc.mind`, `v: 31`)

1. **11 Action-Bound Traits (`traits`, `0–100`, Correlated Generation + 40% `kinV250` Inheritance)**:
   - Cognition & Social: `intelligence`, `cunning` (PQ), `empathy`, `selfRegulation`, `socialAttunement` (derived `displayedEQ = round((empathy + selfRegulation + socialAttunement)/3)`)
   - Temperament: `ambition`, `caution`, `integrity`, `aggression`, `loyaltyToOffice`, `reformDrive`
2. **8 Values (`values`, integer shares summing to `100`)**:
   - `order`, `prosperity`, `glory`, `kin`, `justice`, `autonomy`, `ideology`, `legacy`
   - Plus **7 Presets** (`GLORY_SOLDIER`, `TREASURY_TECHNOCRAT`, `DYNASTY_LOYALIST`, `REFORMER`, `NATIONALIST`, `LOCAL_AUTONOMIST`, `SATISFICER`)
3. **Sacred Red Lines (`redLines`, `<= 3`) & Held Identity (`identity`, `<= 3`)**:
   - Red Lines: `NEVER_CEDE_TERRITORY`, `NEVER_BETRAY_KIN`, `NEVER_SURRENDER_TO_RIVAL`, `NEVER_ORDER_MASS_CRACKDOWN`, `NEVER_ACCEPT_FOREIGN_VASSALAGE`, `NEVER_CUT_MILITARY_CORE`, `NEVER_TAKE_DIRTY_BRIBE`, `NEVER_ABANDON_ALLIES`
   - Identity tags: `soldier`, `patron`, `reformer`, `merchant`, `technocrat`, `ideologue`, `diplomat`, `nationalist`
4. **8 Organic Drives (`drives`, weight `0–100` + live deficit `0–100`)**:
   - `security`, `wealth`, `honor`, `power`, `belonging`, `autonomy`, `purpose`, `vengeance`
   - Replaces the broken single `satisfaction` decay (`F4`): `npc.satisfaction = round(100 - weightedMeanDeficit)`
5. **6-Axis Ideology (`ideology6`, `-100..+100`)**:
   - `econ`, `social`, `national`, `authority`, `security`, `faith` (synced with `partyV260`)
6. **Dynamic Affect, Integrity Scar & Echo Chamber**:
   - `affect`: `mood` (`-100..+100`), `stress` (`0–100`), `hubris` (`0–100`), `paranoia` (`0–100`), `fatigue` (`0–100`), `confidence` (`0–100`), `integrityScar` (`0–30`, `effectiveIntegrity = integrity - integrityScar`)
   - `echoChamberPct` (`0–80`): Yes-Men distortion in centralized / high-paranoia / low-attunement leadership
7. **Player Locks (`locks`)**:
   - Any trait, value, redLine, or identity edited by the player is locked against mean-reversion and event overwrites; world events still bend affect, `integrityScar`, memories, and habits.
8. **Rich Lifelong History (50 MB Save Budget)**:
   - `beliefs` (cap `24`), `memories` (cap `28`, 10 closed types, importance-weighted decay, `permanent` never evicted), `relations` (cap `18`, `{targetId, warmth, trust, respect, fear, debt, grudge}`, symmetric updates, high grudge/debt protected), `habits` (cap `8`), `commitments` (cap `4`), `formativeEvents` (cap `3`), `quirks` (cap `2`), `log` (cap `16` full `decisionRecord`s).

---

## 3. Frozen 9-Step Decision Kernel (`Mind.consider`)

0. **Step 0 — 3-Tier Cognitive LOD & Drive-Wakeup**: Tier A (~250–300 principals + Watchlist) full deliberation; Tier B (~700) monthly/event deliberation; Tier C (~1,500+) habit/event-driven. High drive deficit wakes NPCs organically.
1. **Step 1 — Top-K Sensors & Echo Chamber**: `K = 2 + round(intelligence / 34)` (`2..5` facts). Foreign facts pass through `beliefs` + `echoChamberPct` distortion.
2. **Step 2 — Affect & 8-Drive Update**: Updates mood, stress, hubris, paranoia, fatigue, confidence, and drive deficits before choosing.
3. **Step 3 — Action Generation + Top-N Consideration Cut**: Injects `mind.wait` + top legal habit, applies habit/identity salience bonus, then cuts to top `N = 2 + round(intelligence / 40)` (`2..5`) BEFORE scoring.
4. **Step 4 — Veto Before Utility**: Blocks corrupt acts (`corrupt >= 60 && effectiveIntegrity >= 75` unless `stress >= 80 && selfRegulation < 40`), force against warm non-grudge allies, `betrayIdentity`, and `redLines` (unless survival critical). Records all `vetoed` IDs.
5. **Step 5 — Human Utility Scoring (`U`)**:
   `U = valueFit + drivePull + relationPull + memoryPull + moodPush - prospectRiskCost - futureDiscount(gamma^years) + habitBonus + commitmentBonus + faceBonus + quirkBias + seededGaussianNoise`
6. **Step 6 — Satisficing**: `aspiration = 35 + ambition * 0.45`. Walks veto-surviving options in salience order (unless `caution > 75`), stopping at the first `U >= aspiration`.
7. **Step 7 — Dynamic-Temperature Softmax**:
   `T = clamp(10 * (0.65 + 0.7*(1 - caution/100)) * (0.75 + 0.7*(1 - selfRegulation/100)) * (1 + stress/200) * (1 + fatigue/260), 4, 38)`. Sampled via `SeededRNG` (0 `Math.random()`).
8. **Step 8 — Explainable Thai `reasonTh` & Decision Record**: Records `seen`, `vetoed`, `ignoredBecauseUnseen`, `temperature`, `aspirationStopped`, `dominantTerms` (top 3), and human-readable Thai `reasonTh` synced to `npc.humanThought`.
9. **Step 9 — Effector Execution & `observeOutcome` Write-Back**: Dispatches effector, updates affect/memory/symmetric relations/habits/commitments/`integrityScar`, never overwrites `locks`.

---

## 4. Rollout Phases (`v3.1.0`)

- **Phase A**: `src/engine/08b_human_core_v310.js` (Data Contract, Correlated Gen, Compat Facade, 9-Step Kernel, Plugin API, Executive Council Aggregator).
- **Phase B**: Unify Circle 1 (5 Core Brains: `evaluateNPCUnifiedMind`, `evaluateNPCDecision20`, `ensureNPCHumanPsychology`, `decideV270`/`decideLifePathV270`, `runAutonomousStateAI` + `runAutonomousFullAgencyCycleV271`).
- **Phase C**: Wire Circle 2 Domain Hooks (Summit, Trade War, Legislation, Defection, Assassination, Separatism, Party/Coalition) + `stepDayUnified` / `migrateWorldUnified`.
- **Phase D**: God-Sandbox 2-Layer Edit Hub (`Quick Mind` + `Deep Psychology` + Plant Memory + Inject Affect + Clear Scar + Locks) & Observer "ผ่าสมอง NPC" Inspector in `src/ui.js` (0 `Engine.ensure*/enrich*` calls).
- **Phase E**: Full Acceptance Suite (`tests/regression_v310_human_core.js` with 400-trial counterfactuals), `npm test`, `test:qa`, `test:soak20`, and Clean-Extract Verified `World2026_v3_1_0_HumanCore.zip`.
