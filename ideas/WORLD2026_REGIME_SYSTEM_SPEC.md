# WORLD 2026 — Regime System Defect Report and Redesign Spec

**Audience:** the agent that edits this codebase. Implement this document. Do not re-audit from scratch and do not invent a parallel regime enum.
**Language of this spec:** English. In-game strings stay bilingual (Thai label + English gloss), matching `REGIME_POWER_RULES_V230`.
**Code under audit:** World2026 v3.2.0 Deep NPC Mind Wiring. Edit the modules in `src/engine/`. Never hand-edit `src/engine.js`. Rebuild with `node tools/build_engine.js`.
**Scope:** regime taxonomy, regime-change pipeline, NPC regime preference, and one new first-class regime family: **Theocracy**, with three forms (Iran-like clerical republic, Afghanistan-like religious emirate, Vatican-like elective ecclesiastical state). Other collapsed regime types are promoted to real rules in the same pass.

---

## 0. Non-negotiable rules for the implementer

1. Patch modules only: `src/engine/01_*.js` through `src/engine/10_*.js`, plus `src/ui.js` where noted. Then run `node tools/build_engine.js`. `src/engine.js` is a concatenation; editing it creates drift.
2. Do not add a regime id that is not in the closed enum in section 5. `Absolute_Monarchy` and `Communist` are currently ghost strings. `Communist` must die. `Absolute_Monarchy` becomes real.
3. Do not classify regimes with regex on `governmentType` or `regimeCategory`. The current regexes are the root cause of the NPC bug.
4. Do not let a regime change succeed automatically. A change is a contest with an actor, a power check, a failure path, and a cooldown.
5. Do not give the highest-`radicalism` opposition party 56% of the seats after every regime change. The incoming ruling bloc must match the target regime (section 8.4).
6. Do not default unknown regimes to democratic institutions. `judMap` currently falls through to `0.80` (democracy-level courts). Missing keys must be explicit.
7. `territorialStructure` (unitary / federal / confederal) is **not** a regime. Stop using `Federal_Union` as a peer of `Democracy`.
8. Keep the simulation secular in its mechanics: institutions, vetoes, succession, sanctions, education, and cohesion. Do not write theology, slurs, or sexualized content into chronicle templates.
9. Every new branch must have a failing test before you call the work done (section 12). Existing regime tests must still pass after you update fixtures that encoded the bugs (KP as democracy, LA as junta, radical party inheriting a junta).

---

## 1. How the system works today

There is one string field, `state.regimeCategory`, plus a display string `state.governmentType` that is **not** authoritative. Rules live in `REGIME_POWER_RULES_V230` inside `src/engine/04_finance_alliances_diplomacy_v210_v230.js` (also concatenated into `src/engine.js`).

Closed table today:

| id | decreeEase | Used as a real rule? |
|---|---|---|
| `Democracy` | 0.35 | Yes. Competitive elections, military is not a party. |
| `Constitutional_Monarchy` | 0.45 | Yes, but the mind layer treats it as an autocracy. |
| `Federal_Union` | 0.40 | Only the EU. Label text calls it a technocratic oligarchy. Elections are democratic. Not a legal target of regime change. |
| `Oligarchy` | 0.72 | No starting state. `decreeEase` is never read. Elections stay at integrity 85. |
| `One_Party` | 0.88 | China, Vietnam. `decreeEase` is never read. Mind layer does not treat it as centralized. |
| `Authoritarian` | 0.92 | Russia, Egypt, Saudi Arabia, Iran, UAE, Ethiopia. Same mind bug. Saudi / Iran / UAE have no special institutions. |
| `Military_Junta` | 0.95 | Myanmar, and Laos by a bad inference. Only regime whose `decreeEase` is actually read. |

Ghost ids checked in a few `includes([...])` lists but never assigned: `Absolute_Monarchy`, `Communist`.

### 1.1 Boot

`ensureStateDeepProfileV170` (`src/engine/03_deep_sim_v170_v200.js`):

```js
if (!st.regimeCategory) st.regimeCategory = prof.regimeCategory ||
  (/Monarchy/i.test(st.governmentType) ? 'Constitutional_Monarchy'
    : /Junta|Council/i.test(st.governmentType) ? 'Military_Junta'
    : /Socialist/i.test(st.governmentType) ? 'One_Party'
    : 'Democracy');
```

v1.7 profiles set `regimeCategory` explicitly for the original 18 states. The 25 states in `NEW_STATES_V210` do **not**. They are classified only by that regex.

Faction templates: `COUNTRY_FACTION_ECOSYSTEMS[regimeCategory]`, fallback `Democracy`.
Party system: `computeDefaultPartySystemForStateV260` (`src/engine/06_underground_parties_boot_v250_v260.js`).
Auth predicate used by parties, scandals, firms: `isAuthRegimeV260` = `Authoritarian | One_Party | Military_Junta` only.

### 1.2 Change paths that exist

| Path | Where | What it actually does |
|---|---|---|
| Autonomous "struggle" | `triggerRegimeChangeStruggleV230`, called from `runLegislationAndPolicyCycleV230` when `rng.chance(0.15)`. Cycle is scheduled at `t % 12 === 7` in `src/engine/10_pipeline_registry_exports.js`. | Always succeeds. Target filter is `stability < 62` **OR** `gdpB < 800`. No actor. Sponsor is a random state with `gdpB > 1500`. |
| Military coup | `triggerMilitaryCoup` + `runCoupWatch` (`02_military_politics_v110_v160.js`) | Crisis gate, then 12% roll, then the first living general. Power formula vs loyalists. Sets `Military_Junta`. Does **not** read `npc.coupReadiness` or the mind kernel. |
| Exile restoration | `restorePoliticalExile` when junta `stability < 15` | Restores `previousRegimeCategory`. This path is fine; keep it. |
| `LAW_CONSTITUTIONAL_DEMILITARIZATION` | `enactLegislationBillV230` | Forces `Democracy`, including over a monarchy or federation. |
| `LAW_SUPREME_EXECUTIVE_CONSOLIDATION` | same, then wrapped in `07_parties_elections_influence_v260.js` | Intended: become `Authoritarian` (junta stays junta). Wrapper rewrites `lawId` to `LAW_INTERNAL_SECURITY_CYBER` before the original enact, so cyber-law side effects also fire. |
| Coup wrapper | `triggerMilitaryCoup` wrap in `07_...js` ~P7-5 | Creates/promotes `MILITARY_BACKED`, bans rivals, `electoralSystem = APPOINTED`. This part is the correct pattern. Copy it. Do not copy the struggle wrapper. |
| Struggle wrapper | `triggerRegimeChangeStruggleV230` wrap ~P8.6 | Most radical non-ruling party becomes ruling with 56% seats / 24% for the old ruling party, or the old ruling party is banned if the *new* regime is auth. Ideology is ignored. |

Automatic struggle formula, verbatim:

```js
const validRegimes = ['Democracy', 'Oligarchy', 'Authoritarian', 'Military_Junta', 'One_Party', 'Constitutional_Monarchy'];
// Federal_Union is absent, so an explicit Federal_Union target is discarded.
if (!newRegime) {
  if (oldRegime === 'Democracy' || oldRegime === 'Constitutional_Monarchy') {
    newRegime = (militaryInfluence > businessInfluence) ? 'Military_Junta' : 'Oligarchy';
  } else {
    newRegime = 'Democracy';
  }
}
```

Consequences:

- `One_Party`, `Authoritarian`, `Military_Junta`, `Oligarchy`, and `Federal_Union` all collapse to `Democracy` the first time the roll hits.
- A poor democracy then flips to junta or oligarchy, stays poor, and flips back. Oscillation.
- There is no autonomous path into `Authoritarian`, `One_Party`, `Constitutional_Monarchy`, or `Federal_Union`.
- A democratic great power can be rolled as the "sponsor" of a junta.
- `newRegime === oldRegime` is not rejected. Chronicle and party purge still run.

### 1.3 What NPCs actually decide with

`evaluateOptionsV310` / `evaluateStateCouncilV310` in `src/engine/09_human_core_v310.js` score actions from values, drives, relations, memory, mood, risk, quirks, office loyalty, and `mind.ideology6` (`econ`, `social`, `national`, `authority`, `security`, `faith`).

That kernel is **not** on the regime-change path. No option carries a regime target. `coupReadiness` is incremented by scandals, retaliations, and military parties, and is read only for:

- assassination plots (`DOMESTIC_COUP_PLOT`, threshold 60, then 1% roll) in `05_disasters_scandals_kinship_v240_v250.js`
- a small weight when founding a `MILITARY_BACKED` party

`faith` is `sampleGaussianV310(rng) * 28` at mind creation. It is not tied to the state's religion, the NPC's office, or any regime. A cleric and a central banker are equally likely to be devout.

Council weight:

```js
const isCentralized = /Autocracy|Military|Junta|One-Party|Monarchy|Dictator/i.test(reg);
const headWeight = council.length === 1 ? 1.0 : (isCentralized ? 0.78 : 0.48);
```

`regimeCategory` is `One_Party` (underscore) and `Authoritarian` (no synonym in the regex). `Constitutional_Monarchy` matches `Monarchy`.

| Real category | isCentralized today | Should be |
|---|---|---|
| Democracy | false | false. Head weight 0.48. |
| Constitutional_Monarchy | **true** | false for policy and war. The monarch is not the government. Head of government (PM) leads those councils. |
| Federal_Union | false | false, and the category should not exist (section 5). |
| Oligarchy | false | head 0.48, but business councilors must be in the finance council. |
| One_Party | **false** | true. Head weight ~0.72. |
| Authoritarian | **false** | true. Head weight ~0.78. |
| Military_Junta | true | true. Head weight ~0.80. |

The same regex drives echo chamber, paranoia, hubris of the head, and the autonomy drive. Britain, Japan, and Thailand therefore get junta-like palace politics. China and Russia get parliamentary deliberation.

Inter-state ideological affinity is binary: same `regimeCategory` → 78, else 42 (`03_deep_sim_v170_v200.js`). A constitutional monarchy and a democracy are treated as ideological strangers. A theocracy and a junta would be too, which is wrong for security cooperation and right for values. Replace with the distance function in section 8.3.

---

## 2. Defect catalogue

Severity: **P0** wrong simulation outcome, **P1** systemic logic hole, **P2** data/UI inconsistency.

### P0-1. Mind regex inverts who holds power

Files: `src/engine/09_human_core_v310.js` — `computeEchoChamberPctV310`, `updateNpcAffectAndDrivesV310`, `evaluateStateCouncilV310`.

Fix: delete the regex. Call `regimeProfile(st).centralized` and `regimeProfile(st).councilHeadWeight` from section 6. For `Constitutional_Monarchy`, war/diplomacy/finance/politics councils are chaired by `PRIME_MINISTER`, not `HEAD_OF_STATE`. The monarch is consulted only on domains `succession` and `crown` (veto on republican bills, not on the daily agenda). `launchGovernorNationalBidV210` already redirects an autonomous head-of-state bid to PM in a constitutional monarchy. The council must match that.

### P0-2. v2.1.0 inference mislabels states

File: `ensureStateDeepProfileV170`.

| id | governmentType | Inferred today | Required |
|---|---|---|---|
| KP | Single-Party Military State | Democracy | `One_Party` + `partyMilitaryFusion: true` |
| LA | Mekong States Council | Military_Junta (substring `Council`) | `One_Party` |
| KZ | Presidential Republic | Democracy | `Authoritarian` |
| DZ | Maghreb Sovereign Directorate | Democracy | `Authoritarian` |
| SA | Absolute Monarchy (profile already `Authoritarian`) | profile wins, so Authoritarian | `Absolute_Monarchy` |
| AE | Federal Elective Monarchy (profile `Authoritarian`) | Authoritarian | `Absolute_Monarchy` + `successionMode: 'ELECTIVE_COUNCIL'` + `territorialStructure: 'FEDERAL'` |
| IR | Islamic Theocratic Republic (profile `Authoritarian`) | Authoritarian | `Theocracy` / `CLERICAL_REPUBLIC` |
| ET | Federal Parliamentary Republic but profile `Authoritarian` | Authoritarian | Keep `Authoritarian`. Fix the display `governmentType` so it does not say parliamentary republic. `territorialStructure: 'FEDERAL'`. |

Also stop matching `\bCouncil\b` as a junta. A council is not a junta. Match junta only on `\b(junta|military council|coup)\b` if a fallback is still required. After migration, every state must have an explicit `regimeCategory`. The regex may remain only as a last-resort assert that logs, not as silent Democracy.

### P0-3. Regime struggle is not a struggle

`triggerRegimeChangeStruggleV230` writes the new regime, chronicle, and (via the v2.6 wrapper) a party purge with no opposition roll.

Required behavior is section 9. Until that lands, the 15% autonomous call in `runLegislationAndPolicyCycleV230` must stop calling the old function. Leaving it in place recreates the oscillation on the next tick cycle.

### P0-4. Incoming ruler is the most radical party, regardless of regime

`07_parties_elections_influence_v260.js`, wrapper marked P8.6. A green or labor party can be handed a military junta. Replace with section 8.4.

### P0-5. `decreeEase` is dead data except for juntas

Only read site: junta override inside the enact wrapper (`juntaOverride = isJunta && r.chance(decreeEase)`). Authoritarian 0.92 and one-party 0.88 do nothing. Bills still need floor votes. Wire `regimeProfile(st).decreeEase` as specified in section 6.2.

### P0-6. Consolidation law applies the cyber-security law

In the enact wrapper, `LAW_SUPREME_EXECUTIVE_CONSOLIDATION` is temporarily renamed to `LAW_INTERNAL_SECURITY_CYBER` to avoid a direct `coalitionSeats += 45` write. The original switch then applies media-control +12, intel suppression +10, dissident −6, stability +4, approval −4. That is an accidental second law.

Fix: pass a flag `skipLawEffects: ['LAW_SUPREME_EXECUTIVE_CONSOLIDATION']` or split effect application from the lawId switch. Do not alias law ids. After a real consolidation, regime becomes `Authoritarian` (junta stays junta), `electoralSystem = 'MANAGED'`, election integrity −8, top two opposition parties banned through `banPartyV260`. No cyber side effects unless that law actually passed.

### P0-7. Demilitarization deletes monarchies and federations

`LAW_CONSTITUTIONAL_DEMILITARIZATION` sets `regimeCategory = 'Democracy'` unconditionally. It may cut `militaryInfluence` and detach `militaryBackerIds`. It must not change `regimeCategory` if the current regime is `Constitutional_Monarchy`, `Absolute_Monarchy`, or `Theocracy`. Republican transition is a separate bill, `LAW_REPUBLICAN_SETTLEMENT`, which can only pass under the rules in section 9.

### P1-1. Unknown regimes get democratic courts

`rollVerdictV240` `judMap` has five keys and defaults to `0.80`. `Federal_Union` and `Oligarchy` are judged like Denmark. Add every canonical id. No default above `0.40`. If the key is missing, use `0.40` and `console.warn` once per category.

### P1-2. Oligarchy is a label

Transition into oligarchy adds `gdpB * 1.012` and `businessInfluence + 15`. Party system treats it as democracy (`electionIntegrity` 85, 6–8 parties, military not a party). The rule text says the public does not matter. Implement section 7.4 or stop transitioning into it.

### P1-3. `Federal_Union` mixes a structure with a regime

EU is the only member. The rule label says "technocratic oligarchy". US, Germany, India, Brazil are federal and coded `Democracy`. Demote `Federal_Union` (section 5.2). Do not leave EU able to fall into the struggle `else` branch and become a generic democracy chronicle while it already is one.

### P1-4. Absolute monarchy, elective monarchy, and theocracy are flattened into `Authoritarian`

Dynastic succession (`selectBestCandidateForRole` branch A) runs only when `regimeCategory === 'Constitutional_Monarchy'`. Saudi Arabia therefore uses ordinary political recruitment when the king dies. Iran has no guardian veto. UAE has no council of rulers. `faith` does not move. See section 7.

### P1-5. Coups ignore the officer's mind and `coupReadiness`

`runCoupWatch` picks the first living `SUPREME_COMMANDER | ARMY_CHIEF | DEFENSE_MINISTER` after a crisis roll. An officer with `coupReadiness` 95 and authority-seeking ideology is equal to a loyal quartermaster who happens to sit in the chair.

`coupReadiness` must be an input to candidacy, not a parallel unused meter. Plotting an assassination is not a coup. Keep assassination plots, but do not pretend they are the coup system.

### P1-6. Binary ideological affinity

Same category 78 / else 42. Replace with section 8.3. Democracy and constitutional monarchy must be near each other. Theocracy and democracy must be far. Junta and authoritarian must be near on security and far on legitimacy.

### P1-7. Sponsor of a regime change is not an ideological patron

`runLegislationAndPolicyCycleV230` picks any `gdpB > 1500`. A sponsor may back a transition only if `regimeAffinityDistance(sponsorRegime, targetRegime) <= 35`, or if the sponsor is at war / hostile with the target and the target regime would hurt the target (opportunistic meddling: distance to the *incumbent* regime `>= 40`). Record `sponsorMotive: 'IDEOLOGICAL' | 'OPPORTUNISTIC'` on the shift record.

### P1-8. Constitutional monarchies are assigned worse elections for no institutional reason

`computeDefaultPartySystemForStateV260` sets democracy integrity 85 and constitutional monarchy 70, judiciary capture 15 vs 25. Britain and Japan are not 15 points less free than a random presidential democracy because they have a king. Set integrity from the profile table, not from a monarchy penalty. Capture may be +5 if `successionMode` is dynastic **and** the monarch actually dismisses governments (absolute only).

### P1-9. Exile host selection uses `governmentType` text

`createPoliticalExile` sorts hosts with `/Junta|Military/i.test(governmentType)`. After a struggle, `governmentType` is replaced by the long rule label, so the test becomes accidental. Use `regimeProfile(host).closed` and `regimeProfile(host).category === 'Military_Junta'`.

### P1-10. Several auth checks forget different members

These lists disagree with each other. After the patch they must all go through `regimeProfile`:

- `isAuthRegimeV260`: Authoritarian, One_Party, Military_Junta. Misses any future theocracy and absolute monarchy.
- Scandal / repression lists in `05_...js`: sometimes include `Constitutional_Monarchy` (line ~750, coupReadiness +4). A constitutional monarchy must not farm coup readiness the way a junta does.
- Central bank and firms in `04_...js` and `08_...js`: add ghost ids `Absolute_Monarchy` and `Communist`. `Communist` never matches. Delete it.
- UI chip list in `src/ui.js` ~10082: only Democracy, Oligarchy, Military_Junta, One_Party, and it **folds constitutional monarchies into the democracy count**. Render one chip per canonical category from `REGIME_POWER_RULES`. Do not merge categories in the count.

### P2-1. `governmentType` and `regimeCategory` diverge on purpose and by accident

Australia's profile is `Constitutional_Monarchy` while the short government string does not contain "Monarchy". That one is correct only because the profile is explicit. Ethiopia's string says parliamentary republic and the profile says authoritarian. After this patch, `governmentType` is always written from `regimeProfile(st).labelEn/labelTh` plus structure and executive gloss. It is a cache, not an input.

### P2-2. One-party communist detection is a name regex

`mapLegacyFactionToArchetypeV260` returns `COMMUNIST_REVOLUTIONARY` if government text matches `/Socialist|Communist|People|Worker|พรรคคอมมิวนิสต์/i`. "People" false-positives. Use `onePartySubtype === 'LENINIST'` instead.

### P2-3. Head of state formal title is hardcoded "President"

`deriveMindFacetsV310` sets `HEAD_OF_STATE` → `President`. Under a monarchy, junta, one-party state, or theocracy that lie breaks the mind's office bonus. Set `formalPosition` from the profile (`Monarch`, `Supreme Leader`, `Emir`, `Pontiff`, `General`, `General Secretary`, `President`).

### P2-4. Party founding rate has no theocracy / oligarchy / absolute branch

`regFactor` is 1.0 / 0.8 / 0.25 / else 0.10. The `else` silently covers juntas, one-party states, oligarchies, and anything new. Put the number on the profile (`partyFoundRate`).

---

## 3. Invariants after the patch

1. `state.regimeCategory` is always a member of `REGIME_IDS_VNEXT`.
2. `regimeProfile(st)` never returns null for a live state.
3. `governmentType` is output, never input.
4. A regime change that fails leaves category, parties, offices, and treasury untouched except documented stress costs (stability −3 to −6, plotter `coupReadiness` −10, maybe retirement on a failed coup — already true for coups).
5. `newRegime === oldRegime` is a no-op `{ ok: false, reason: 'already' }`.
6. Minimum 360 ticks between regime-change attempts in the same state (reuse the coup window `_lastCoupTick` / add `_lastRegimeAttemptTick`). Coups and regime struggles share this cooldown so they cannot chain on the same day.
7. Competitive elections (`electoral === 'COMPETITIVE'`) never run in `Military_Junta`, `Theocracy/RELIGIOUS_EMIRATE`, `Theocracy/ECCLESIASTICAL_ELECTIVE`, or `Absolute_Monarchy`.
8. `Constitutional_Monarchy` never sets `centralized: true`.
9. `One_Party` and `Authoritarian` never set `centralized: false`.
10. The NPC who benefits from a transition has positive affinity for the **target** regime (section 8). If nobody does, the attempt does not start.
11. Judicial independence, media control, decree ease, and head weight come from the profile table, not from a second switch that can drift.
12. `Federal_Union` is not readable after migration. Load-time migrates it.
13. Save games from v3.2.0 load: unknown or ghost categories are migrated by the table in section 10, not dropped.

---

## 4. Implementation order

Do these in order. Do not start theocracy content before steps 1–4, or the new regime will inherit the regex bug.

1. Add `regimeProfile` + `REGIME_IDS_VNEXT` + `REGIME_POWER_RULES` rows (section 6) in `04_finance_alliances_diplomacy_v210_v230.js`. Export them from `10_pipeline_registry_exports.js`.
2. Replace the mind regex and the `isAuthRegimeV260` body with profile lookups. Fix council chair for constitutional monarchies.
3. Replace inference. Add explicit categories on every `NEW_STATES_V210` entry. Add the migration function and call it from `ensureStateDeepProfileV170` and from save load.
4. Replace `triggerRegimeChangeStruggleV230` with the contest in section 9. Delete the P8.6 "radical party gets 56%" behavior. Keep a thin wrapper only for party-seat legality (`coalitionSeats + oppositionSeats === totalSeats`).
5. Fix demilitarization, consolidation law-id alias, `judMap`, exile host test, `decreeEase` consumer.
6. Implement absolute / elective monarchy succession.
7. Implement theocracy forms and the `CLERICAL` party archetype.
8. Wire NPC affinity and coup candidacy.
9. UI chips from the rule table. No hardcoded four-key list. Do not count monarchies as democracies.
10. Tests in section 12. Rebuild engine.

---

## 5. Taxonomy vNext

### 5.1 Closed regime enum

```js
const REGIME_IDS_VNEXT = [
  'Democracy',
  'Constitutional_Monarchy',
  'Absolute_Monarchy',
  'Oligarchy',
  'One_Party',
  'Authoritarian',
  'Military_Junta',
  'Theocracy'
];
```

Removed as regime ids: `Federal_Union`, `Communist`.

`Federal_Union` on load → `regimeCategory: 'Democracy'`, `territorialStructure: 'CONFEDERAL'` if `st.id === 'EU'`, else `'FEDERAL'`. Do not emit a "regime changed" chronicle for this migration. It is a schema fix, not a political event.

### 5.2 Orthogonal fields (do not encode these as regimeCategory)

```js
st.territorialStructure = 'UNITARY' | 'FEDERAL' | 'CONFEDERAL';
st.regimeSubtype = null | {
  // only the relevant key is set
  oneParty: 'LENINIST' | 'PARTY_MILITARY' | 'DOMINANT_PARTY',
  monarchy: 'HEREDITARY' | 'ELECTIVE_COUNCIL',
  theocracy: 'CLERICAL_REPUBLIC' | 'RELIGIOUS_EMIRATE' | 'ECCLESIASTICAL_ELECTIVE',
  authoritarian: 'PERSONALIST' | 'ELECTORAL_AUTHORITARIAN' | 'PARTY_PERSONALIST'
};
```

Federalism changes tax boycotts and regional parliaments (that system already exists). It does not change who may legally remove the head of state.

Suggested `territorialStructure` for states that are federal in their own strings: US, IN, DE, BR, NG, MX, AR, PK, AE, ET, AT (`Federal Alpine Republic`), KE, IQ, CA, MY, EU (`CONFEDERAL`). Do not guess the rest; default `UNITARY`.

### 5.3 Profile object

One function, no duplicated arrays:

```js
function regimeProfile(st) {
  const category = st && REGIME_IDS_VNEXT.includes(st.regimeCategory) ? st.regimeCategory : 'Democracy';
  const sub = (st && st.regimeSubtype) || {};
  const base = REGIME_POWER_RULES_VNEXT[category];
  const form = category === 'Theocracy' ? (THEOCRACY_FORMS[sub.theocracy] || THEOCRACY_FORMS.CLERICAL_REPUBLIC) : null;
  const merged = Object.assign({}, base, form || {});
  merged.category = category;
  merged.subtype = sub;
  return merged;
}

function isClosedRegime(st) {
  return regimeProfile(st).closed === true;
}
```

`isAuthRegimeV260(st)` becomes `return isClosedRegime(st) && regimeProfile(st).category !== 'Oligarchy';`

Oligarchy is not "auth" in the ban-the-opposition sense, but it is not a liberal democracy either. Give it its own branch everywhere the old code used `isAuth ? junta : democracy`. If a callsite only has two branches, oligarchy follows the **electoral** column of its profile (`MANAGED`), not the democracy column.

Absolute monarchy and all three theocratic forms are closed.

---

## 6. Shared mechanical contract

Every category and every theocratic form must fill this record. Numbers are baselines at regime **entry**, not per-tick drains, unless a column says "per 30 ticks".

```js
{
  id, labelEn, labelTh,
  closed,                  // no competitive alternation of the sovereign
  centralized,             // mind + echo chamber + paranoia
  councilHeadWeight,       // 0..1, used when council length > 1
  councilChair,            // 'HEAD_OF_STATE' | 'PRIME_MINISTER'
  electoral,               // 'COMPETITIVE' | 'MANAGED' | 'NONE' | 'CLERICAL_FILTERED' | 'CONCLAVE'
  succession,              // 'ELECTION' | 'DYNASTIC' | 'ELECTIVE_COUNCIL' | 'CLERICAL_DESIGNATION' | 'CONCLAVE' | 'JUNTA_SENIORITY' | 'PARTY_CONGRESS'
  headIsSovereign,         // title-holder is HEAD_OF_STATE and is not replaceable by a normal election
  decreeEase,              // 0..1 chance an executive/closed regime skips a floor vote
  electionIntegrity,       // 0..100, ignored when electoral === 'NONE' | 'CONCLAVE'
  judiciaryIndependence,   // 0..1, the judMap value
  mediaControlBase,        // written to informationOps.mediaControl on entry, then drifts ±5
  partyFoundRate,          // multiplier on the monthly founding probability
  partyCount: [min, max],
  militaryIsParty,         // false in competitive regimes
  sacredVeto,              // a clerical body can kill a bill after it "passes"
  sanctionProneness,       // added to monthly chance democratic sponsors sanction this state, 0..0.25
  educationDriftPerYear,   // added to educationIndex, usually 0, negative only for RELIGIOUS_EMIRATE doctrine vs secular schooling
  affinityCentroid: { econ, social, national, authority, security, faith } // -100..100
}
```

### 6.1 Baselines

| id | closed | centralized | headW | chair | electoral | succession | decree | integ. | jud. | media | partyRate | parties | milParty | sacredVeto |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Democracy | no | no | 0.48 | HEAD or PM by executiveType | COMPETITIVE | ELECTION | 0.35 | 85 | 0.80 | 38 | 1.00 | 6–8 | no | no |
| Constitutional_Monarchy | no | no | 0.48 | **PRIME_MINISTER** | COMPETITIVE | DYNASTIC for head, ELECTION for PM | 0.40 | 82 | 0.72 | 40 | 0.90 | 5–7 | no | no |
| Absolute_Monarchy | yes | yes | 0.84 | HEAD_OF_STATE | NONE if hereditary; MANAGED rubber stamp optional | DYNASTIC or ELECTIVE_COUNCIL | 0.90 | 25 | 0.22 | 78 | 0.15 | 0–2 | no | no |
| Oligarchy | no | no | 0.50 | HEAD_OF_STATE | MANAGED | ELECTION inside the wealth selectorate | 0.70 | 55 | 0.45 | 48 | 0.45 | 3–5 | no | no |
| One_Party | yes | yes | 0.72 | HEAD_OF_STATE | MANAGED | PARTY_CONGRESS | 0.88 | 20 | 0.20 | 84 | 0.12 | 1–3 puppets | only if partyMilitaryFusion | no |
| Authoritarian | yes | yes | 0.78 | HEAD_OF_STATE | MANAGED | ELECTION (managed) or personalist continuation | 0.90 | 35 | 0.25 | 80 | 0.25 | 2–4 | allowed as a party, not the sovereign | no |
| Military_Junta | yes | yes | 0.82 | HEAD_OF_STATE | NONE | JUNTA_SENIORITY | 0.95 | 10 | 0.15 | 86 | 0.08 | 1 + underground | yes | no |
| Theocracy | yes | yes | see §7.1 | HEAD_OF_STATE | see §7.1 | see §7.1 | see §7.1 | see §7.1 | see §7.1 | see §7.1 | see §7.1 | see §7.1 | form-dependent | **yes** |

`educationDriftPerYear`: 0 for every regime except `RELIGIOUS_EMIRATE` (−1.2, floored at 25) and `Democracy` / `Constitutional_Monarchy` (+0.2 if `educationIndex < 90`, cap 98). Do not stack with existing education events; this is the regime residual only.

`sanctionProneness`: Democracy 0, Constitutional_Monarchy 0, Oligarchy 0.02, Authoritarian 0.06, One_Party 0.05, Absolute_Monarchy 0.04, Military_Junta 0.12, Theocracy clerical republic 0.08, religious emirate 0.14, ecclesiastical 0.01. This is a monthly chance a `COMPETITIVE` state with `ideologicalAffinity < 35` opens or tightens a sanction, not an automatic embargo.

### 6.2 decreeEase rule (one implementation)

When a bill or executive policy is issued:

```text
needFloor = electoral === 'COMPETITIVE' || electoral === 'MANAGED'
if regime is junta OR decreeEase >= 0.85:
  if rng < decreeEase: pass without floor  // still run loser retaliation
  else: floor vote
else:
  floor vote
if sacredVeto and bill.category in SACRED_DOMAINS and floor passed:
  guardian roll (section 7.1) may kill it
```

`SACRED_DOMAINS = ['CONSTITUTION_REGIME', 'PERSONAL_STATUS', 'EDUCATION', 'RELIGION_OFFICE']`. Economic bills are not sacred unless the form says so (`RELIGIOUS_EMIRATE` adds `'FINANCE'` at half weight).

Competitive regimes never skip the floor, even if someone edits `decreeEase` upward. Clamp: if `electoral === 'COMPETITIVE'` then effective decree ease is `min(decreeEase, 0.0)` for skip purposes. The 0.35 figure stays as a flavor of executive initiative, not a skip.

### 6.3 On entering a regime (single function `applyRegimeEntryEffects`)

Do not scatter +8 approval / +18 military influence across `triggerRegimeChangeStruggleV230`.

```text
Democracy:               militaryInfluence −14, mediaControl → 38, underground.active = false, approval +6
Constitutional_Monarchy: militaryInfluence −8,  ensure royal house, successionRule if missing, mediaControl → 40
Absolute_Monarchy:       militaryInfluence +6,  mediaControl → 78, underground.active = true at dissident 18, ensure royal house
Oligarchy:               businessInfluence +15, corruptionPressure +8, electionIntegrity = 55, mediaControl → 48
One_Party:               mediaControl → 84, electionIntegrity = 20, underground.active = true, dissident max(dissident, 20)
Authoritarian:           militaryInfluence +10, mediaControl → 80, electionIntegrity = 35, underground.active = true
Military_Junta:          militaryInfluence +18, mediaControl → 86, policy may shift to Militarist only if the plotter track is military, underground.active = true
Theocracy:               form table in section 7
```

Caps stay inside existing `clamp` ranges. Do not multiply GDP by a fixed 1.012 on oligarchy entry; that was a free lunch. Oligarchy entry does **not** create GDP. It raises `businessInfluence` and lowers `electionIntegrity`.

---

## 7. Regime designs

### 7.1 Theocracy (new)

One `regimeCategory: 'Theocracy'`. The form is `st.regimeSubtype.theocracy`. Institutions differ. The closed-regime flag does not.

Shared:

- New party archetype `CLERICAL_ESTABLISHMENT` (do not reuse `RELIGIOUS_CONSERVATIVE` as the ruling party; that archetype already means a competitive religious party). Axes centroid: `econ 10, social 55, nationalism 45, authoritarian 75`. `faith` centroid on the NPC side is +70.
- `sacredVeto: true`.
- Clerical NPCs: `track: 'clerical'` **or** tag `npc.officeClass = 'CLERIC'` if adding a track would break career code. Prefer a tag plus `positionId` so you do not have to retune every `track === 'military'` check. Positions of clerics: `SUPREME_LEADER` is not a new id — it is `HEAD_OF_STATE` with `formalPosition` from the form. Add one new position id only: `GUARDIAN_CHAIR` (authority 70, sits on politics councils). If adding a position is too invasive, alias `GUARDIAN_CHAIR` to the existing `INTERIOR_MINISTER` slot **only** under theocracy and set the title. Do not leave the title as "Interior Minister" in the chronicle.
- `mind.ideology6.faith` for NPCs with `officeClass === 'CLERIC'` is initialized at `+55 + gaussian*10`, clamped 20..95, not `gaussian*28`.
- Lay NPCs in a theocracy drift `faith` toward the state's clerical mean by 4 points per year, capped. They do not all become identical.
- War councils include `HEAD_OF_STATE`, `GUARDIAN_CHAIR`, `SUPREME_COMMANDER`. Head weight is the form's `councilHeadWeight`.
- Foreign ideological affinity uses the form centroid, not a single theocracy point (section 8.3).
- A theocracy does not transition because GDP < 800. Poverty is not a regime selector.

#### Form A — `CLERICAL_REPUBLIC` (Iran pattern)

Dual executive. The sovereign is not elected. The president is.

| Field | Value |
|---|---|
| labelEn | Clerical Republic (Supreme Leader and filtered presidency) |
| labelTh | สาธารณรัฐนักบวช (ผู้นำสูงสุดทางศาสนาและประธานาธิบดีภายใต้การคัดกรอง) |
| electoral | `CLERICAL_FILTERED` |
| succession | `CLERICAL_DESIGNATION` for HEAD_OF_STATE; president via filtered election |
| councilHeadWeight | 0.70 |
| councilChair | HEAD_OF_STATE on religion, security, foreign policy; the president (`PRIME_MINISTER` slot, title "President") on budget and day-to-day administration |
| decreeEase | 0.84 |
| electionIntegrity | 40 (presidential only) |
| judiciaryIndependence | 0.28 |
| mediaControlBase | 76 |
| partyFoundRate | 0.22 |
| partyCount | 3–5, all must pass guardian filter |
| militaryIsParty | no |
| educationDriftPerYear | 0 |
| affinityCentroid | econ −10, social 40, national 35, authority 65, security 30, faith 75 |

Institutions:

- `HEAD_OF_STATE` title Supreme Leader. On death or incapacity, `GUARDIAN_CHAIR` plus up to 4 living clerics with highest `faith` and `authority` form an Assembly of Experts (do not spawn 80 NPCs). They pick the candidate with max `0.45*faith + 0.25*authority + 0.20*officeTenureYears + 0.10*popularityAmongClerics`. Not primogeniture. A son may win only if he tops that score.
- Presidential election every 4 years uses `runNationalElectionV260` **only if** `electoral === 'CLERICAL_FILTERED'`. Candidates with `ideology6.faith < 15` or `authority < 0` are disqualified before the ballot. Turnout is real (55–75), but the menu is filtered. This is not a free election and must use the managed chronicle template, with a clause that the guardian body struck names.
- Guardian veto: after a bill passes the floor, if `sacredVeto` and the bill is in a sacred domain, roll `passVeto` if `rng() < 0.35 + (guardian.faith/100)*0.40`. A veto kills the bill the way a floor defeat does (no legal effects) and writes a chronicle. It does not silently apply the law.
- Parties: ruling party should be `CLERICAL_ESTABLISHMENT` or a conservative ally. A communist or separatist party is `UNDERGROUND`, not a legal coalition partner. Do not create puppet "coalition partners" the way `One_Party` does, unless their archetype distance to the clerical centroid is `< 30`.
- Starting assignment: **IR**.

Failure modes that are legal, not automatic:

- President `popularity` high, leader `faith` legitimacy low (`approval < 40` and clerical cohesion low) → protest pressure, not an instant regime change.
- Only a failed leader plus a military plot can move this form to `Military_Junta` (section 9). A liberal president cannot flip the regime by winning one filtered election.

#### Form B — `RELIGIOUS_EMIRATE` (Taliban-era Afghanistan pattern)

No popular election. Clergy and commanders are the same selectorate.

| Field | Value |
|---|---|
| labelEn | Religious Emirate (clerical-military council, no elections) |
| labelTh | เอมิเรตทางศาสนา (สภาคลีริก-ทหาร ไม่มีการเลือกตั้ง) |
| electoral | `NONE` |
| succession | `CLERICAL_DESIGNATION` by the shura, weighted toward commanders if `partyMilitaryFusion`-equivalent `clergyMilitaryFusion: true` |
| councilHeadWeight | 0.80 |
| councilChair | HEAD_OF_STATE |
| decreeEase | 0.93 |
| electionIntegrity | 5 (unused; elections postponed like a junta) |
| judiciaryIndependence | 0.12 |
| mediaControlBase | 90 |
| partyFoundRate | 0.05 |
| partyCount | 1 ruling clerical council + 0–1 underground |
| militaryIsParty | yes, fused |
| educationDriftPerYear | −1.2 (floor 25) |
| sanctionProneness | 0.14 |
| affinityCentroid | econ −20, social 60, national 45, authority 70, security 55, faith 85 |

Institutions:

- `HEAD_OF_STATE` title Emir. Chronicle must not use "President" or "Prime Minister" for this seat.
- Legal parties banned on entry the same way a successful coup bans them, except the clerical council party. Use the coup wrapper's ban path, not the radical-party path.
- No `runNationalElectionV260`. `nextElectionYear` is pushed +4 each time it comes due, same as today's junta branch. Say so in the chronicle only the first time ("no national ballot under the emirate"), then stay quiet. Do not spam.
- Education drift represents closure of secular schooling, not a cartoon. If `educationIndex` falls below 40, `researchPoints` gain from civilian laws is halved. Military readiness is **not** halved; this form fights.
- Internal split is the real threat: if `SUPREME_COMMANDER.mind.ideology6.faith < 20` and `coupReadiness >= 55`, the commander can attempt a junta transition (section 9) rather than an assassination. Assassination stays a separate plot.
- There is no Afghanistan state in the current roster. Do **not** rename a random poor Muslim-majority country into this form. Add the form so a secession, a coup with a clerical sponsor, or a later state entry can use it. If a test needs a fixture, build a synthetic state in the test, not in `NEW_STATES`.
- International: `sanctionProneness` 0.14. Diplomatic personality default `Security_Focused`. Trade does not stop automatically.

#### Form C — `ECCLESIASTICAL_ELECTIVE` (Vatican pattern)

An elective clerical monarchy with almost no coercive capacity. This is a **template for a microstate or a non-territorial see**, not a great power.

| Field | Value |
|---|---|
| labelEn | Ecclesiastical State (elective pontiff, no parties, no war policy) |
| labelTh | รัฐนักบวชเลือกตั้ง (คอนเคลฟ, ไม่มีพรรค, ไม่ใช้นโยบายสงคราม) |
| electoral | `CONCLAVE` |
| succession | `CONCLAVE` |
| councilHeadWeight | 0.62 on doctrine and diplomacy; war options are vetoed |
| councilChair | HEAD_OF_STATE |
| decreeEase | 0.70 on sacred domains only; 0 on military bills |
| electionIntegrity | n/a (conclave, not a mass election) |
| judiciaryIndependence | 0.35 (canon process; not a civil supreme court) |
| mediaControlBase | 55 |
| partyFoundRate | 0 |
| partyCount | 0 |
| militaryIsParty | no |
| educationDriftPerYear | +0.4 (floor irrelevant; this form is small) |
| sanctionProneness | 0.01 |
| affinityCentroid | econ −10, social 25, national −15, authority 35, security −40, faith 90 |

Institutions:

- Do not spawn a Vatican great power with tank templates, carriers, or a 500-seat parliament. If you add a state later, cap `gdpB` guidance at `< 40`, `partyCount` 0, military to a token guard (`personnel` scale already driven by GDP — do not special-case a hidden army).
- Conclave: on death of `HEAD_OF_STATE`, eligible electors are living NPCs with `officeClass === 'CLERIC'` and `age >= 40`, max 12, highest authority. Each elector's mind scores the candidates with `evaluateOptionsV310` domain `'succession'`. Winner needs a 2/3 tally of elector weight. If nobody reaches 2/3 in one pass, drop the last-place candidate and repeat up to 4 passes, then take the plurality. No popular vote. No parties.
- War: `evaluateStateCouncilV310` domain `'war'` returns the status-quo / neutral option unless `survivalCrisis` is already true in the mind kernel (existential). Do not let a pontiff open an offensive war because `glory` was high.
- Diplomacy domain works normally. This form's foreign power is reputational: `diplomaticReputation` +8 on entry, decays with scandals as usual.
- There is no current Vatican state. Same rule as the emirate: form exists, no silent reassignment of Italy or any Catholic-majority democracy.
- A state may host an ecclesiastical **see** later without being this regime. Do not implement that in this pass.

#### Theocracy entry effects

```text
CLERICAL_REPUBLIC:
  mediaControl = 76
  underground.active = true, dissidentNetwork = max(existing, 24)
  electionIntegrity = 40
  electoralSystem = 'MANAGED'
  executiveType = 'CLERICAL_DUAL'   // new enum value; document it next to PRESIDENTIAL
  ensure at least 3 NPCs tagged CLERIC or the designation step has an empty college — then tag the 3 highest-faith senior political NPCs and chronicle it as co-optation, not a miracle

RELIGIOUS_EMIRATE:
  mediaControl = 90
  electoralSystem = 'APPOINTED'
  executiveType = 'EMIRATE_COUNCIL'
  ban legal opposition the coup way
  clergyMilitaryFusion = true
  educationIndex = min(current, current) and start the yearly drift

ECCLESIASTICAL_ELECTIVE:
  mediaControl = 55
  electoralSystem = 'CONCLAVE'
  executiveType = 'PONTIFF'
  dissolve competitive parties to archive, do not ban them as criminals
  set a red line on the head: NEVER_OPEN_OFFENSIVE_WAR if the mind red-line list exists
```

#### Theocracy leave conditions

Only through section 9, never through the GDP/stability lottery.

- To `Authoritarian`: president or security chief affinity for Authoritarian `>= 40`, sacred college split (top two clerics' mutual `warmth < 0`), stability `< 45`.
- To `Military_Junta`: commander affinity for junta `>= 35` and `coupReadiness >= 60`, **or** the emirate's own commander-split rule.
- To `Democracy` or `Constitutional_Monarchy`: only after a successful `LAW_REPUBLICAN_SETTLEMENT` or `LAW_SECULAR_CONSTITUTION`, which need `sacredVeto` to fail and a floor supermajority. Not a random struggle.
- Ecclesiastical form almost never leaves. Allowed exit is annexation / loss of all cities (existing state-death rules), not an ideological coin flip.

### 7.2 Democracy

Keep. It is the competitive baseline.

- `executiveType` stays `PARLIAMENTARY | PRESIDENTIAL | SEMI_PRESIDENTIAL`. That is not a new regime.
- Chair is PM when parliamentary, head of state when presidential.
- Military factions stay non-parties.
- Regime change **out** requires crisis (section 9), not merely `gdpB < 800`.
- A democracy with a federal structure uses the same regime row. Regional tax boycotts already exist; gate them on `territorialStructure !== 'UNITARY'`, not on `regimeCategory === 'Federal_Union'`.

### 7.3 Constitutional monarchy

Keep as a competitive regime with a dynastic head of state and an elected government.

- `HEAD_OF_STATE` is the monarch. Succession stays on the existing v2.5 dynastic rules (`PRIMOGENITURE` and the other rules already in `SUCCESSION_RULES_V250`). Do not invent new succession flavors.
- `PRIME_MINISTER` is the government. Politics, war, finance, and legislation councils use the PM as chair and weight 0.48.
- The monarch's mind may veto only `LAW_REPUBLICAN_SETTLEMENT` and `LAW_ABOLISH_MONARCHY`. Veto succeeds if monarch `loyaltyToOffice > 40` or `values.legacy` is in the monarch's top 3. A veto is a political event (stability −4, republican party popularity +4), not a silent block forever. Three vetoes in 4 years add +15 to republican bill support.
- Election integrity 82, judiciary 0.72. No junta paranoia, no echo-chamber +18.
- Coup against a constitutional monarchy is allowed under the normal coup crisis gate. It is harder: loyalist power `* 1.15` if monarch approval `> 55`, because the crown is a separate legitimacy pool. Do not make it impossible.
- States: TH, JP, GB, AU, ES, CA, MY, NL, SE, NO, DK, NZ, and any other profile already set to this category. Do not convert SA or AE to this category.

### 7.4 Oligarchy

Make the rule true or delete transitions into it. Implement the following; do not leave the 1.2% GDP gift.

Selectorate is wealth, not the barracks and not the clergy.

- Legal parties: 3–5. Ruling archetype must be `BUSINESS_TECHNOCRAT` or `CONSERVATIVE_ESTABLISHMENT`. If neither exists, found `BUSINESS_TECHNOCRAT` at transition. Do not promote a revolutionary party.
- Elections run, but the ballot weight is `0.55 * voteShare + 0.45 * (partyFundingPercentile)`. Implement inside `runNationalElectionV260` when `electoral === 'MANAGED'` **and** category is `Oligarchy`. Do not apply this weight to authoritarian managed elections; those already have their own integrity penalty.
- `electionIntegrity` 55. Foreign funding scandal rules still apply.
- `decreeEase` 0.70 means the executive skips the floor only when the ruling party's funding share from companies `>= 0.40`. Otherwise the floor votes. This is the "money is the whip" rule.
- Judiciary 0.45. A corruption case against a top donor is discounted, but not impossible (do not force acquittal).
- No military party. A junta transition is the threat if `militaryInfluence > businessInfluence + 15` and a general's affinity for junta is positive.
- Labor retaliation (`NPC_COALITION_REBEL_OR_LABOR_STRIKE`) gets +50% magnitude while this regime holds. The vulnerability text already promises union unrest; the numbers must move.
- No starting state is required. It remains a destination from a captured democracy (section 9), not a 2026 starting condition. Do not relabel the United States or Singapore as oligarchies in data.

### 7.5 One-party state

Keep China and Vietnam. Add Laos and North Korea via migration.

Subtypes:

- `LENINIST` — CN, VN, LA. Ruling archetype `COMMUNIST_REVOLUTIONARY` only if subtype is `LENINIST`. Stop matching the word "People".
- `PARTY_MILITARY` — KP. Same institutions as one-party, plus `partyMilitaryFusion: true`, `militaryInfluence` baseline 80, `SUPREME_COMMANDER` is in the ruling party, coups from inside the party are succession fights (`PARTY_CONGRESS`) not a new junta unless the plotter's affinity for `Military_Junta` exceeds affinity for `One_Party` by 25.
- `DOMINANT_PARTY` — reserved, no starting state. One legal ruling party, satellites optional, integrity 30. Do not use it for KP.

Shared mechanics that must become true:

- `decreeEase` 0.88 actually skips the floor except on bills tagged `succession` (party congress).
- Elections are managed, not postponed. Postponement is the junta/emirate behavior. A one-party election cannot unseat the ruling party. Opposition vote share is capped at 15. If the simulation produces a higher share, convert the excess into `underground.dissidentNetwork` (+ the excess) instead of seats.
- Mind: centralized, head weight 0.72. Politburo members sit on the politics council: `PARTY_LEADER` and up to two faction leaders. They are not decorative.
- Exit to democracy is a collapse: `dissidentNetwork >= 70` and `stability < 35` and a non-banned opposition exists, then section 9 may open a democratic transition. It is not the default `else` branch of a coin flip.
- Do not let the autonomous struggle turn CN into a liberal democracy because stability dipped under 62.

### 7.6 Authoritarian (personalist / electoral authoritarian)

Keep as the closed regime that still holds managed elections and has not (yet) abolished the state for the military or the clergy.

- Subtype `PERSONALIST` (RU, EG, DZ, KZ) or `ELECTORAL_AUTHORITARIAN` (ET after the label fix).
- Managed elections can change the **prime minister** if `executiveType` is parliamentary; they cannot change `HEAD_OF_STATE` while `closed && headIsSovereign`. If the head loses a managed election, chronicle a stolen or confirmed result based on `electionIntegrity`, and add dissident pressure. Do not hand the state to a random radical party.
- `decreeEase` 0.90 skips the floor. Losing factions still run retaliation.
- This is the landing zone for a failed theocracy and for `LAW_SUPREME_EXECUTIVE_CONSOLIDATION`.
- It is **not** the bucket for Saudi Arabia, Iran, or the UAE anymore.

### 7.7 Military junta

Keep Myanmar. Remove Laos.

- Existing coup success path and the P7-5 party wrapper are the model for every closed takeover. Reuse them.
- `runCoupWatch` must pick the candidate by score, not by chair order:

```text
score = coupReadiness
      + 0.4 * authority
      + 0.3 * max(0, affinityJunta)
      + 0.2 * (100 - loyaltyToOffice)
      - 0.3 * max(0, warmth toward current head)
Eligible if track is military OR position is SUPREME_COMMANDER | ARMY_CHIEF | DEFENSE_MINISTER,
alive, not imprisoned, not the current head.
Attempt only if top score >= 70 and the existing crisis gate passes.
Then the existing coupPower vs loyalistPower check. Failure still retires the plotter.
```

- Already-junta states refuse a second coup that would "change regime", but a **palace coup** (same regime, new head) is allowed at half the crisis threshold if the incumbent's `militaryLoyalty < 40`. Same regime id, new head, chronicle "coup within the junta". Do not run regime-entry effects again. Cooldown still applies.
- Exit: exile restoration (keep), or a negotiated `LAW_CONSTITUTIONAL_DEMILITARIZATION` that sets `Democracy` **only if** the pre-coup category was not a monarchy or theocracy. If it was, restore `previousRegimeCategory` instead of forcing democracy. Today's exile path already stores the previous category; the law must look at the same field.

### 7.8 Absolute monarchy (promoted from a ghost string)

Saudi Arabia pattern, plus UAE as the elective subtype. Not a constitutional monarchy. Not an authoritarian republic with a crown sticker.

| Field | Hereditary (`HEREDITARY`) | Elective (`ELECTIVE_COUNCIL`) |
|---|---|---|
| Example | SA | AE |
| electoral | NONE | NONE for the sovereign; federal units may keep local notables |
| succession | existing dynastic order, same code as constitutional monarchies, but the heir becomes **government**, not a ceremonial head | council of adult house heads in the state (max 7, highest `authority`) elects the next `HEAD_OF_STATE` by mind vote, domain `succession`. No primogeniture. |
| councilHeadWeight | 0.84 | 0.74 (the council that elected him still has weight) |
| decreeEase | 0.90 | 0.80 |
| judiciaryIndependence | 0.22 | 0.30 |
| media | 78 | 70 |
| parties | 0–2, none ruling except a royal court list | same |
| territorialStructure | UNITARY unless set | FEDERAL for AE |

Rules:

- `HEAD_OF_STATE` is the government. There is no elected PM with independent legitimacy. You may keep a `PRIME_MINISTER` as chief minister appointed by the monarch (`selectBestCandidate` restricted to the royal house and its clients). A chief minister's dismissal does not change the regime.
- Dynastic succession code must key off `succession === 'DYNASTIC'`, not off `regimeCategory === 'Constitutional_Monarchy'`.
- Constitutional monarchies remain dynastic **and** competitive. Absolute monarchies are dynastic **and** closed. Share the heir picker; do not share the council chair.
- A republican or constitutional settlement is a bill plus a dynastic crisis (`no eligible heir` already opens a succession crisis). It is not a GDP check.
- Oil wealth does not imply this regime. Do not move Norway.

### 7.9 What not to add in this pass

- Do not add `Communist` as a regime. It is a one-party subtype.
- Do not add `Fascist`, `Technocracy`, `Anarchy`, or `Hybrid` ids. Authoritarian + oligarchy + junta already cover the mechanics those words usually hide. A hybrid "competitive authoritarian" is `Authoritarian` with `electionIntegrity` around 45, not a new id.
- Do not add a separate `Federal_Democracy`. Use `territorialStructure`.

---

## 8. NPC regime preference

### 8.1 Affinity

Store nothing that can drift from the formula except a slow personal bias.

```js
function regimeAffinity(npc, regimeId, formId) {
  const c = centroidFor(regimeId, formId); // affinityCentroid
  const a = npc.mind.ideology6;
  // lower distance = higher affinity. Each axis -100..100, max distance per axis 200.
  const axes = ['econ', 'social', 'national', 'authority', 'security', 'faith'];
  let dist = 0;
  for (const k of axes) dist += Math.abs((a[k] || 0) - c[k]);
  let affinity = 100 - dist / 6; // roughly -100..100
  if (npc.officeClass === 'CLERIC' && regimeId === 'Theocracy') affinity += 20;
  if (npc.track === 'military' && regimeId === 'Military_Junta') affinity += 12;
  if (npc.track === 'military' && regimeId === 'Democracy') affinity -= 6;
  if (npc.mind.formativeEvents includes 'POLITICAL_DETENTION' && closedRegime(regimeId)) affinity -= 10;
  if (npc.mind.formativeEvents includes 'DYNASTIC_TUTELAGE' && monarchyRegime(regimeId)) affinity += 10;
  if (npc.track === 'business' || identity includes 'merchant') {
    if (regimeId === 'Oligarchy') affinity += 14;
    if (regimeId === 'Military_Junta' || formId === 'RELIGIOUS_EMIRATE') affinity -= 8;
  }
  return clamp(affinity, -100, 100);
}
```

`faith` must stop being pure noise for clerics (section 7.1). For everyone else, keep the gaussian prior, then yearly drift only inside a theocracy.

This function is what "ฝักใฝ่ระบอบ" means in code. An NPC supports a regime when `regimeAffinity >= 25`. An NPC opposes it when `<= -15`. Between those, they are status-quo.

### 8.2 Using the mind kernel on the attempt

When a sponsor considers a transition, build options and call `evaluateOptionsV310`. Do not add a second hidden dice that ignores the mind.

```js
{
  id: 'regime.attempt.' + targetId,
  labelTh: '...',
  baseScore: 40,
  salience: 80,
  ideologyTarget: centroidFor(targetId, formId),
  reformLevel: targetIsMoreOpen ? 60 : 0,
  appeals: appealsForTransition(oldId, targetId),
  tags: { risk: 70, force: targetIsClosed ? 60 : 20, public: 1, years: 2 },
  violatesRedLines: targetId === 'Military_Junta' ? ['NEVER_MILITARY_RULE'] : [],
  relievesDrives: { power: 30, purpose: 20 }
}
```

Also offer `regime.hold` with `isStatusQuo: true`, low risk, appeals to `order`. If the kernel picks `hold`, do not start the attempt. This is the check that is missing today.

Appeal sketches (tune in tests, do not hardcode chronicle around them):

| Target | order | prosperity | glory | justice | autonomy | ideology | legacy |
|---|---|---|---|---|---|---|---|
| Democracy | 10 | 8 | −4 | 28 | 22 | 12 | 4 |
| Constitutional_Monarchy | 16 | 6 | 4 | 12 | 6 | 6 | 22 |
| Absolute_Monarchy | 28 | 4 | 18 | −20 | −18 | 8 | 26 |
| Oligarchy | 12 | 26 | 6 | −16 | −8 | 4 | 8 |
| One_Party | 26 | 8 | 8 | −18 | −16 | 16 | 10 |
| Authoritarian | 30 | 4 | 14 | −24 | −20 | 10 | 12 |
| Military_Junta | 34 | −12 | 16 | −30 | −18 | 6 | −8 |
| Theocracy clerical | 22 | −4 | 8 | −8 | −14 | 22 | 14 |
| Theocracy emirate | 30 | −16 | 12 | −22 | −24 | 24 | 8 |
| Theocracy ecclesiastical | 14 | −6 | 2 | 6 | −4 | 18 | 20 |

`ideology` here is the existing values axis, not `ideology6`. The centroid still rides in `ideologyTarget`, which the kernel already knows how to score.

### 8.3 State-to-state distance

Replace the 78/42 switch.

```js
function regimeDistance(stA, stB) {
  const ca = regimeProfile(stA).affinityCentroid;
  const cb = regimeProfile(stB).affinityCentroid;
  const axes = ['econ', 'social', 'national', 'authority', 'security', 'faith'];
  let d = 0;
  for (const k of axes) d += Math.abs(ca[k] - cb[k]);
  return d / 6; // 0 identical, 200 opposite
}
ideologicalAffinity = clamp(Math.round(100 - regimeDistance(stA, stB) * 0.9), 5, 95);
```

Expectations to lock in a test: democracy vs constitutional monarchy distance `< 25`. Democracy vs religious emirate `> 55`. Junta vs authoritarian `< 30`. Clerical republic vs emirate `< 25` (same family, emirate is harsher on security and social). Ecclesiastical vs junta `> 50` because security centroids are −40 vs +70.

### 8.4 Who may sponsor, and who takes the seats

| Target | Legal sponsor | Ruling bloc after success |
|---|---|---|
| Military_Junta | military NPC passing the coup score | existing P7-5 behavior: `MILITARY_BACKED`, rivals banned |
| Theocracy / CLERICAL_REPUBLIC | `GUARDIAN_CHAIR` or cleric with affinity ≥ 40 | `CLERICAL_ESTABLISHMENT` founded or promoted; parties outside distance 30 go underground, not necessarily banned |
| Theocracy / RELIGIOUS_EMIRATE | cleric-commander (military track AND faith ≥ 40) | one clerical party, others banned |
| Theocracy / ECCLESIASTICAL | not a normal transition target for a territorial state in this pass | n/a |
| Authoritarian | incumbent head with affinity, or a successful consolidation law | incumbent party stays ruling; integrity drops; do not swap in the radical opposition |
| One_Party | mass movement with `dissidentNetwork >= 70` is an **exit**, not an entry. Entry only from authoritarian if a ruling party already has ≥ 60% seats and subtype is set by the sponsor's ideology (`faith` low, `econ` negative → `LENINIST`) | that party, puppets capped |
| Oligarchy | business party leader or house head, affinity ≥ 25, `businessInfluence >= 65` | `BUSINESS_TECHNOCRAT` |
| Democracy | opposition leader, affinity ≥ 25, only as an exit from a closed regime | new election within 1 year, not an instant 56% gift. Caretaker government: largest non-banned party with affinity toward democracy ≥ 15 |
| Constitutional_Monarchy | restoration only if a living royal house exists | monarch restored as head, PM from the largest competitive party |
| Absolute_Monarchy | royal house head, and only if the state was a monarchy in the last 20 years or still has `_royalHouseIdV250` | royal house, parties sidelined |

If the legal sponsor is missing, the attempt does not fire. A random superpower is not a sponsor of the **domestic** mechanism. A foreign sponsor may add `+8` to coup power or `+6` dissident funding only when section 1.3 / P1-7 motive rules pass. The foreign state does not pick the ruling party.

---

## 9. Transition contest

Replace `triggerRegimeChangeStruggleV230` body. Keep the function name so call sites compile. Change the semantics.

```js
function triggerRegimeChangeStruggleV230(world, stateId, targetRegime = null, sponsorId = null, rng = null)
```

`sponsorId` may be a **state id** (foreign patron) or, new, an NPC id passed as `opts.sponsorNpcId`. Do not overload silently: add `opts`.

Algorithm:

1. Reject if state missing, exiled, or no cities.
2. Reject if `world.tick - st._lastRegimeAttemptTick < 360`.
3. Resolve `targetRegime`. If null, the domestic sponsor (below) chooses the target with the highest `regimeAffinity` among **legal exits** from the current regime (table below), and only if that affinity `>= 25` and it beats affinity for the current regime by `>= 15`. If nobody qualifies, return `{ ok: false, reason: 'no_actor' }`. Do not default to Democracy or Junta.
4. Set `_lastRegimeAttemptTick` even on a failed roll so poor countries cannot retry every cycle.
5. Build mind options for the sponsor NPC. If they pick hold, stop with `{ ok: false, reason: 'sponsor_declined' }`. No chronicle beyond an optional debug counter. Do not spam the player.
6. Power check, same shape as the coup but regime-specific:
   - Junta / emirate: existing `coupPower` vs `loyalistPower * 0.82`.
   - Oligarchy: `businessInfluence + sponsor.authority` vs `militaryInfluence + approval`.
   - Opening a closed regime toward democracy: `dissidentNetwork + opposition popularity + (100 - mediaControl)` vs `militaryInfluence + mediaControl + approval`.
   - Theocracy entry: `mean clerical faith + guardian authority` vs `approval + judiciaryIndependence*100`.
7. On failure: stability −4, sponsor `coupReadiness` or grievance shifts, chronicle "attempt failed". Do not change `regimeCategory`. Do not purge parties.
8. On success: `applyRegimeEntryEffects`, party rule from 8.4, write `regimeShifts` record with `sponsorNpcId`, `sponsorStateId`, `sponsorMotive`, `oldRegime`, `newRegime`, `form`. One chronicle entry.
9. Foreign patron never overrides step 3's target. They only modify power by ±8.

### 9.1 Legal exits (everything else is illegal)

| From | May attempt |
|---|---|
| Democracy | Oligarchy, Authoritarian (via consolidation law **or** this contest if head affinity is high and coalition stability `< 40`), Military_Junta (coup path only), Theocracy clerical (only if a cleric sponsor exists and mean elite `faith >= 40`) |
| Constitutional_Monarchy | same as democracy, plus Absolute_Monarchy only via a royal coup (monarch affinity and military sponsor together). Not via GDP. |
| Absolute_Monarchy | Constitutional_Monarchy (settlement), Authoritarian (palace republic), Military_Junta (coup) |
| Oligarchy | Democracy (election integrity reform), Authoritarian, Military_Junta |
| One_Party | Authoritarian (personalist capture), Democracy (collapse gate only), Military_Junta (only if not `partyMilitaryFusion` or the fusion exception in 7.5) |
| Authoritarian | One_Party, Military_Junta, Theocracy clerical, Democracy (collapse), Absolute_Monarchy only if a royal house exists |
| Military_Junta | previous regime if exile active and stability `< 15` (existing restore), else Democracy via demilitarization law, Authoritarian via the general civilianizing, Theocracy emirate if the general's `faith >= 50` |
| Theocracy clerical | Authoritarian, Military_Junta, Democracy only by secular constitution bill |
| Theocracy emirate | Military_Junta, Authoritarian. Not democracy by lottery |
| Theocracy ecclesiastical | no ideological exit this pass |

`Federal_Union` is not in the table. Migrate it before the contest runs.

### 9.2 Delete the autonomous 15% call

`runLegislationAndPolicyCycleV230` step 4 must not call the struggle with a random poor state. Replace with:

```text
for each live state, at most 1 evaluated per cycle (round-robin):
  if crisis (stability < 45 OR approval < 35 OR dissidentNetwork >= 65 OR militaryPlotLevel >= 50):
    if rng() < 0.25:
      try the contest (which will usually no-op at no_actor)
```

`gdpB < 800` is **not** a crisis. A stable poor democracy stays a democracy.

### 9.3 Laws

- `LAW_CONSTITUTIONAL_DEMILITARIZATION`: cuts military political power. Sets regime to `Democracy` only when current category is `Military_Junta` or `Authoritarian` or `Oligarchy`. Restores `preCoupRegimeCategory` when that value is a monarchy or theocracy. Never strips a constitutional monarchy.
- `LAW_SUPREME_EXECUTIVE_CONSOLIDATION`: from a competitive regime or oligarchy → `Authoritarian`. Does not apply cyber-law effects. Does not run if already `Theocracy` or `Absolute_Monarchy` (those already have decree power; stacking this law only bans extra parties).
- New `LAW_SECULAR_CONSTITUTION`: only offered when category is `Theocracy` and `dissidentNetwork >= 50`. Sacred veto applies. On success, go to `Democracy` (or `Constitutional_Monarchy` if a royal house with `type === 'ROYAL'` exists and the bill text is restoration — pick one in the bill, do not pick both).
- New `LAW_REPUBLICAN_SETTLEMENT`: from `Constitutional_Monarchy` or `Absolute_Monarchy`. Monarch veto rules in 7.3 / dynastic crisis. On success, `Democracy`, house type `ROYAL` → `POLITICAL` (this downgrade already exists in the old struggle; keep it here only).

---

## 10. Data migration

Run once per state, idempotent, from `ensureStateDeepProfileV170` and from save import.

```text
if regimeCategory === 'Federal_Union':
  regimeCategory = 'Democracy'
  territorialStructure = (id === 'EU') ? 'CONFEDERAL' : 'FEDERAL'
  no chronicle

if regimeCategory === 'Communist':
  regimeCategory = 'One_Party'
  regimeSubtype.oneParty = 'LENINIST'

if id === 'KP' or governmentType matches /Single-Party Military/:
  regimeCategory = 'One_Party'
  regimeSubtype.oneParty = 'PARTY_MILITARY'

if id === 'LA' or (governmentType matches /Council/ and regime was inferred junta and id is not a real junta):
  only the explicit list: LA → One_Party / LENINIST
  MM stays Military_Junta

if id === 'SA':
  Absolute_Monarchy / HEREDITARY

if id === 'AE':
  Absolute_Monarchy / ELECTIVE_COUNCIL
  territorialStructure = FEDERAL

if id === 'IR':
  Theocracy / CLERICAL_REPUBLIC

if id === 'KZ' or id === 'DZ':
  Authoritarian / PERSONALIST
  only if current category is Democracy (do not override a later player edit: if save version already has a post-3.2 flag `regimeMigratedV32: true`, skip)

if id === 'ET':
  keep Authoritarian
  rewrite governmentType from the profile label
  territorialStructure = FEDERAL

set regimeMigratedV32 = true
rewrite governmentType from regimeProfile().labelTh
```

Explicit v2.1.0 categories to stamp in the state literals so a fresh game does not depend on inference:

KP One_Party, LA One_Party, KZ Authoritarian, DZ Authoritarian. Others in that list that regex already got right (NL, SE, NO, DK, NZ monarchies; the European republics as Democracy) should still be stamped explicit so the regex can be deleted.

Do not migrate IR/SA/AE only in the save path. Stamp `NEW_STATES_V170` / the deep profile too, or the next new game recreates the bug.

---

## 11. Call sites that must use `regimeProfile`

If you add `Theocracy` or `Absolute_Monarchy` and miss one of these, the new regime will behave like a democracy (judiciary default 0.80, elections, head weight 0.48) or like nothing.

- `09_human_core_v310.js`: echo chamber, affect, council weight, council chair, formal position title.
- `07_parties_elections_influence_v260.js`: `isAuthRegimeV260`, party counts, military-as-party, election runner, junta postponement, founding rate, subsidy, coup wrapper, struggle wrapper, consolidation, demilitarization.
- `06_underground_parties_boot_v250_v260.js`: `computeDefaultPartySystemForStateV260` must `return` the profile fields (`electoralSystem`, integrity, executiveType) instead of its own if/else. Keep the function; make it a projection of the profile so old callers work.
- `05_disasters_scandals_kinship_v240_v250.js`: every `includes([Authoritarian...])`, the `judMap`, the constitutional-monarchy-only succession ensure (extend to any `succession === 'DYNASTIC'`), coupReadiness farming that currently includes constitutional monarchies.
- `04_finance_alliances_diplomacy_v210_v230.js`: central-bank `isAuth` (delete `Communist`), struggle, law effects, decree path.
- `03_deep_sim_v170_v200.js`: inference, faction ecosystem key, media control, underground active flag, ideological affinity.
- `02_military_politics_v110_v160.js`: coup, exile host sort, `wasJunta` text test, new-state founder regime (rebel states: military founder → junta, civilian → democracy; do not infer from the word Council).
- `08_actors_needs_entrepreneurs_v270_v271.js`: nationalization eligibility. Theocracies and absolute monarchies qualify as closed. `Communist` string must be removed. Ecclesiastical form does **not** nationalize (no coercive economy); exclude `ECCLESIASTICAL_ELECTIVE`.
- `src/ui.js`: chips built from `Object.keys(REGIME_POWER_RULES_VNEXT)`. Stop folding monarchies into democracy. Show subtype in the state header (`Clerical Republic`, not only `Theocracy`).
- `10_pipeline_registry_exports.js`: export `regimeProfile`, `REGIME_IDS_VNEXT`, `regimeAffinity`.

Faction ecosystems: add tables for `Absolute_Monarchy`, `Oligarchy` (real one), `Theocracy` with three template variants selected by subtype. Do not fall through to `Democracy` for a theocracy; that spawns a loyal opposition party and then the election code will try to seat it.

---

## 12. Tests the implementer must add

Put them next to the existing regression files under `tests/`. Names are normative.

1. `regime_profile_closed_set` — every live state after `ensure` has a `REGIME_IDS_VNEXT` category. No state has `Federal_Union` or `Communist`.
2. `inference_kp_la_kz_dz` — fresh world: KP and LA are `One_Party`, KZ and DZ are `Authoritarian`, LA is not a junta, KP is not a democracy. KP `regimeSubtype.oneParty === 'PARTY_MILITARY'`.
3. `mind_council_weights` — fixture states: Authoritarian and One_Party head weight `> 0.65`; Constitutional_Monarchy politics council chair is PM and head weight `< 0.55`; Military_Junta head weight `> 0.75`.
4. `no_gdp_oscillation` — a democracy with `gdpB = 400`, stability 80, approval 70, run 40 legislation cycles: `regimeCategory` unchanged.
5. `struggle_requires_actor` — crisis state with all elites' affinity for every other regime `< 10`: contest returns `no_actor`, category unchanged.
6. `struggle_failure_is_clean` — force the power check to fail: category, ruling party id, and treasury unchanged; `_lastRegimeAttemptTick` set.
7. `junta_party_not_green` — successful coup or junta transition: ruling archetype is `MILITARY_BACKED`.
8. `oligarchy_party_is_business` — successful oligarchy transition: ruling archetype is `BUSINESS_TECHNOCRAT` or `CONSERVATIVE_ESTABLISHMENT`, integrity `<= 60`.
9. `demilitarization_spares_monarchy` — constitutional monarchy enacting demilitarization keeps the category and loses military influence.
10. `consolidation_does_not_apply_cyber` — spy on `informationOps.mediaControl` and `underground.intelSuppression`. Consolidation must not apply the cyber deltas.
11. `judiciary_theocracy_not_080` — clerical republic judicial independence `<= 0.35`.
12. `iran_saudi_uae_forms` — IR clerical republic, SA hereditary absolute, AE elective absolute and federal.
13. `absolute_succession_not_open_recruitment` — kill the Saudi head: successor is a dynastic heir, not the highest-politics technocrat outside the house.
14. `uae_elective_not_primogeniture` — kill the UAE head: successor is the council winner, and a younger high-authority brother can beat an eldest low-authority son.
15. `clerical_election_filters_secular_candidates` — faith `< 15` NPC is not on the presidential ballot.
16. `emirate_skips_election` — `nextElectionYear` advances, `runNationalElectionV260` does not change the ruling party.
17. `conclave_two_thirds` — ecclesiastical fixture, 6 electors, winner has a 2/3 path; a plurality-only candidate does not win on pass 1.
18. `affinity_distance_order` — democracy–constitutional monarchy `<` democracy–emirate; junta–authoritarian `<` ecclesiastical–junta.
19. `coup_uses_coupReadiness` — two generals, only the high `coupReadiness` one is selected when both are eligible.
20. `cooldown_360` — a failed attempt blocks a second attempt on the next cycle.
21. UI smoke — regime chip counts do not add constitutional monarchies into the democracy bucket.

Update any old test that asserted KP is a democracy, that a radical party inherits a regime change, or that `Federal_Union` remains a category.

---

## 13. Chronicle and UI copy (short)

One template set, filled with profile labels. Do not write five near-duplicate paragraphs that only change the adjective.

Success:

`[Regime change in {state}: {oldLabel} → {newLabel}] {sponsorName} ({sponsorRole}) prevailed. Real holders: {realHolders}. {foreignClause}`

Failure:

`[Failed regime attempt in {state}] {sponsorName} could not replace {oldLabel}. The constitution stands. Stability {stability}%.`

Guardian veto:

`[Guardian veto in {state}] "{bill}" passed the floor and was struck on a sacred domain.`

Conclave:

`[Conclave in {state}] {winner} elected on ballot {n} with {pct}% of the college.`

Do not claim a foreign great power "installed" a regime unless `sponsorMotive` is set and the power check actually used their bonus.

UI: state header shows `labelTh` and, for theocracy and monarchy, the form in parentheses. The legislation target dropdown lists `REGIME_IDS_VNEXT` and disables illegal targets for the selected state (section 9.1) instead of offering every regime to every country.

---

## 14. Out of scope

- Do not retune GDP, combat, or the map in this change.
- Do not add Vatican, Afghanistan, or a second Iran as new countries unless a separate content task says so. The forms must work on IR and on test fixtures first.
- Do not rewrite the mind kernel's scoring math. Feed it `ideologyTarget` and a chair fix only.
- Do not translate this spec into Thai in the repo. Thai stays in `labelTh` and chronicle templates.

End of spec.
