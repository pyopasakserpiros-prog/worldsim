---
name: world2026-architecture
description: >-
  Architecture, immutable constitution rules (Agents.docx), 3-script build pipeline,
  and Technical Hard Locks for WORLD 2026 (worldsim). Activate before reading,
  designing, modifying, or auditing any code in src/engine.js, src/geo_data.js,
  src/ui.js, tools/, or index.html.
---

# WORLD 2026 Architecture & Hard Locks

## 1. Immutable Constitution
- `Agents.docx` at the repository root is the supreme constitution of WORLD 2026.
- **Never edit, rename, delete, or weaken `Agents.docx`** unless explicitly instructed by the project owner.
- Before starting any task, read in order: `Agents.docx` → `CHECKPOINT.md` → `ROADMAP.md` → `QA_REPORT.md` → `CHANGELOG.md` (latest section).
- Do not start unauthorized major patches or architectural changes without user approval.

## 2. Core Design Pillars
- **Observer-First Living World Sandbox**: All 60 states, 474 cities, 121 bases, 6 carrier groups, political parties, corporations, dynasties, and NPCs act autonomously from context, ideology, needs, resources, and relationships—never waiting for player micro-commands.
- **Strict World Symmetry**: Same simulation rules apply to all 60 sovereign states (no hidden bonuses, plot armor, or secret favoritism for any state).
- **Zero-Detail-Loss Mandate**: Never strip simulation depth, collapse economic/political/dynastic variables, or replace causal mechanics with crude randomness when optimizing or fixing bugs.
- **Multi-Layer Domino Thinking**: Always evaluate cross-system ripples across Legislation/Parties (`WEB_LINKS_V260`), Macro/Central Bank/Trade/16-Needs (`NEEDS_CATALOGUE_V270`), Social/Disasters/Shadow/Underground (`kinV250`, `undergroundV250`), Diplomacy/Wars/Summits, and Youth/Entrepreneurs/Chronicle (`WEB_LINKS_V270`, `ACTOR_ROLE_MAP_V270`).

## 3. Source Structure & 3-Script Build Invariant
- Authoritative source files:
  1. `src/engine.js` (`window.World2026Engine` / CommonJS `module.exports`)
  2. `src/geo_data.js` (`window.W26_GEO`)
  3. `src/ui.js` (`window.W26_DEBUG` and DOM/Canvas UI)
- `index.html` must contain **exact 3 top-level inline `<script>...</script>` blocks** in that exact order.
- Never edit `index.html` directly without editing `src/*`. Always rebuild via `npm run build` (`node tools/build_index.js`) and verify sync via `npm run check:invariants`.

## 4. Technical Hard Locks
- **Zero `Math.random()`**: Must remain `0` occurrences across `src/*` and `index.html`. Use `Engine.SeededRNG` exclusively for 100% 5-year (1,825-day) determinism.
- **Zero NaN / Infinity**: All state, city, NPC, house, finance, and needs numeric fields must be guarded and pass 10-Year Soak (3,650 days × 2 seeds, 0 exceptions / 0 NaN).
- **Universal Actor Attribution**: Non-calendar chronicle events must maintain `>= 92%` alive-NPC attribution (baseline `100.0%`). Register new `addChronicle` sites in `ACTOR_ROLE_MAP_V270` and update `docs/ACTOR_AUDIT_V270.md`.
- **Zero-Digit Naming**: All NPC and political party names must satisfy `!/\d/.test(name)` and follow regional cultural conventions (`docs/REAL_NAMES_V250.md`).
- **Array Hard Caps**:
  - `chronicle <= 480`, `NPCs <= 2,600`, `parties <= 420`, `companies <= 220`, `youths <= 400`, `actionLedger <= 1,500`
  - `kinV250.marriages <= 150`, `crises <= 6`, `archiveCrises <= 30`
  - `undergroundV250.movements <= 12`, `movementArchive <= 40`, `referendums <= 6`, `referendumArchive <= 40`, `attacks <= 40`, `attackArchive <= 100`, `hostageCrises <= 3`
  - `disasterV240.active <= 6`, `archive <= 40`, `scandalV240.active <= 12`, `archive <= 60`, `defectionV240.defectors <= 80`, `archive <= 60`, `assassinationV240.plots <= 8`, `archive <= 60`
  - `talks <= 8`, `treaties <= 80`, `measures <= 120`, `flows <= 60`
- **Performance Budgets**:
  - Needs Refresh `<= 80 ms`, Weekly Founder Eval `<= 40 ms`, Life-Path Decision `<= 20 ms`, Yearly Kin Cycle `<= 40 ms`, Single National Election `<= 120 ms`, Influence Web Monthly Refresh `<= 100 ms`.
- **Save & Migration Compatibility**:
  - `serializeWorldForSave(world)` must strip transient caches (`_summaryCache`, `_stateBuckets`, `_powerCache`, `_reportsCache`, `powerNetworks`) and restore safely.
  - Every new data field must have an idempotent `ensure*` helper wired into `migrateWorld`.
- **Thai-First UI**: All player-facing strings must be clear, natural geopolitical/news-style Thai.
