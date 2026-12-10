## [v2.7.2] — Phase 1: Stop-the-Bleeding Hotfix (PR-101..PR-106)
- **PR-101 (Crash & Soft-Lock Guards)**: Defined `clamp()` in `src/ui.js`; added `needs`/`founders`/`nextgen` to `MAIN_TABS` & mobile drawer; chunked async Benchmark; made `ensureWorldEntityGraph` idempotent preserving `.troops`; fixed Year-6 Tick 2192 orphan party crash, 4-phase battle null guards, `runMigrationPolicyReviewV230(w, null)` RNG fallback, and `generateSpecialChronicleReportV220(null)` dual-contract aliases.
- **PR-102 (Read-Path Mutation Elimination)**: Removed `+2,500`/read nuclear inflation in `getStateSummaryMetrics`; removed read-time mutations in `calculateStateCombatPotential`, `computeLifePathScoresV270`/`decideLifePathV270`, and UI render loops; prevented deep-report modals from mutating `world.chronicle`.
- **PR-103 (Parliament Dual-HOS, Stored XSS & Silent Catches)**: Fixed `holdParliamentSession` dual `HEAD_OF_STATE` ghost & `world._chronSeq` 480-cap bug; added `escapeHtml()`/`escapeAttr()` across `linkifySimulationText`, `entLink`, and UI inputs/cards/modals; wired `recordSuppressedError` into all empty `catch` blocks; restored `_seedSnapshotCacheV270` caches in `finally`; added explicit `QuotaExceededError` save reporting.
- **PR-104 (Edit Hub Validation, Diplomacy & Succession Safety)**: Exported `sanitizeEditNumber` & `assignNPCPositionSafe` and hardened all 14 Edit Hub / Inline Edit handlers; fixed `'Collective Defence'` → `'Collective Defense'` + warring-member alliance guard; hardened `setDiplomaticStatus` across Base/V140/V160/V230 (preserving Diplomacy 2.0 fields, collision-free War IDs, `{ blocked: true, reason }` at war cap, `try/finally` on `allowTruceBreak`); fixed `unassignNPCFromPosts` & `handleNPCSuccession` double-arrest/dual-office split-brain; scoped civilian `applyPlayerEditCascade`.
- **PR-105 (Lossless Save/Load & Determinism)**: Replaced destructive `serializeWorldForSave` with lossless single-pass `JSON.stringify` replacer (cycle/BigInt/Set/Map safe); converted `_negCacheV230` & `_lastDebutNpcsV260` to ID-only; switched `ensureNPCDeepProfileV170` to deterministic per-NPC `SeededRNG`; standardized `'politicalPartner'`; re-bound `resources`/`_worldRefV260`/`globalFinance` aliases; cleaned stale `'EU'` naval/air/ship entries.
- **PR-106 (Idempotent `migrateWorld`, JSON Import/IndexedDB & Map Cache Reset)**: Added `sanitizeWorldSchema`; made all 6+ `migrateWorld` subsystems idempotent; moved `validateAndHealWorld` to outermost `migrateWorld`; added `ensureWorldSystemsV271` & synced `autonomousSandbox`; added IndexedDB (`World2026_SaveDB`), `btnImportWorldJson`/`inpImportWorldJson`, atomic `applyLoadedWorldJson`, and `resetMapCachesOnWorldLoad` + `cell.cityId` live lookup.

## [v2.7.1] — Pure Observer & Edit-Only Sandbox + Full Autonomous AI Wiring
- **Pure Observer & Edit-Only UI Cleanup (`src/ui.js`, `index.html`)**:
  - Removed all manual player command, trigger, and What-If action buttons across all observer windows (`World Systems`, `Map Inspector`, `States`, `Cities`, `NPC Minds`, `Logistics`, `Watchlist`, `Dedicated Entity Page`, `Wars`, `Alliances`, `Finance`, `Summit/Trade War/Refugees`, `Legislation`, `Shadow Ops`, `Dynasties & Underground`, `Parties`, `Founders`, `NextGen`, plus command forms inside `Edit States` and `Edit Intelligence`).
  - Removed the manual AI on/off toggle (`btnToggleAiTop`) so the living world always runs 100% autonomously (Play/Pause controls time cleanly).
  - Preserved 100% of Observation tools (tabs, filters, deep reports, family trees, party modals, watchlist, benchmark, save/load) and God-Sandbox Editing (`Edit Hub`, `Inline Entity Edit`, `+เพิ่มเมือง`).
- **Full Autonomous AI Agency Wiring (`runAutonomousFullAgencyCycleV271` in `src/engine.js`)**:
  - Audited all 64 action systems against `stepDay` reachability: 55 were already autonomous; wired the remaining **9 previously player-only systems** into organic, condition-driven monthly/quarterly/annual AI cycles (never forced, respecting budgets, rivalries, and cooldowns):
    1. `advanceNuclearProgram` (rare quarterly check for threatened/militarist powers with `treasuryB >= 75`)
    2. `launchSatelliteMission` (monthly space-capable states)
    3. `executeCyberWarfareOp` (monthly cyber-capable states vs rivals/war enemies)
    4. `executeInformationCampaign` (monthly domestic/war PR & propaganda)
    5. `executeMilitaryIntelOp` (monthly recon/SIGINT/satellite intel vs rivals/war foes)
    6. `executeProxyWarOperation` (rare quarterly covert backing against hostile non-war rivals)
    7. `executeDiplomaticAction20` (monthly bilateral aid, exercises, negotiations, warnings)
    8. `executeStateUnification` (ultra-rare annual unification for deeply bonded `>=92` same-region allies at peace)
    9. `setRegionalAutonomyPolicyV210` (quarterly city council/governor policy focus shifts)

# CHANGELOG — WORLD 2026

## [v2.7.0] — Actors, Dynamic 16-Needs Engine, Entrepreneurs & Life Paths (Q1–Q5)
- **Q1 — Universal Actor Attribution & Action Ledger (`docs/ACTOR_AUDIT_V270.md`, `ACTOR_ROLE_MAP_V270`, `world.actionLedgerV270`, `npc.actionLogV270`)**:
  - Audited all 221 `addChronicle(...)` call sites in `docs/ACTOR_AUDIT_V270.md`.
  - Wrapped `addChronicle` to automatically resolve alive, non-retired actors via `ACTOR_ROLE_MAP_V270` when `personId`/`actorIds` are omitted (never altering existing `personId`), achieving **100.0% actor coverage** across non-calendar chronicle entries.
  - Added `world.actionLedgerV270` (cap 1,500), per-NPC `npc.actionLogV270` (cap 20), `decideV270`, and `getActionExplainV270`.
- **Q2 — Dynamic 16-Needs Engine (`NEEDS_CATALOGUE_V270`, `SECTOR_NEED_MAP_V270`, `computeStateNeedsV270`, `computeWorldNeedsV270`, `getTopNeedsV270`)**:
  - Monthly calculation (`t % 30 === 25`) of 16 strategic needs per non-exiled state (`ENERGY`, `FOOD`, `SEMICONDUCTORS`, `RARE_EARTHS`, `DEFENSE_EQUIPMENT`, `LOGISTICS_SHIPPING`, `RECONSTRUCTION`, `HOUSING_REFUGEE_SERVICES`, `HEALTH`, `FINANCE_CREDIT`, `AI_TECH_EDUCATION`, `GREEN_ENERGY`, `CYBER_INFO_SECURITY`, `CONSUMER_GOODS`, `CONSTRUCTION_INFRA`, `MEDIA_ENTERTAINMENT`) from live resource, war, sanction, disaster, migration, central bank, and infrastructure data.
  - Mapped 100% of company sectors via `SECTOR_NEED_MAP_V270` to compute `unmetPct` and GDP-weighted global needs.
- **Q3 — NPC Entrepreneurs & Corporate Lifecycle (`entrepreneurScoreV270`, `computeOpportunityScoreV270`, `foundCompanyV270`, `runMonthlyEntrepreneurAndLifecycleV270`)**:
  - Weekly founder evaluation (`t % 7 === 2`, rotating <= 60 NPCs) and monthly founding/lifecycle (`t % 30 === 27`) with caps (<= 4/month worldwide, <= 3/state/year, <= 220 total companies).
  - Supports domestic and cross-border relocation founding (when home risk > 60 and abroad opportunity >= +20), equity structure `ownersV270`, stages (`STARTUP ➔ GROWTH ➔ MATURE ➔ DECLINE`), IPOs, M&A mergers (conserving capital), bankruptcies, nationalisations, relocations, and CEO succession.
- **Q4 — Youth Pipeline, Softmax Life-Paths, Politics Ladder & Mid-Life Switches (`world.youthV270`, `decideLifePathV270`, `stepPoliticsCareerLadderV270`, `executeMidLifeSwitchV270`)**:
  - Youth pipeline (cap 400) inheriting traits from parents (Pearson `r = 0.82 > 0.30`), deciding education at 18 and converting to full NPCs at 22.
  - Softmax (`T = 12`) career decision across 8 paths (`MILITARY`, `POLITICS`, `BUSINESS`, `ACADEMIA`, `CIVIL_SERVICE`, `MEDIA`, `UNDERGROUND`, `EMIGRATE`), politics ladder into V2.6.0 parties & micro-party founding, and all 6 mid-life switch kinds (`t % 30 === 28`).
- **Q5 — 12-Link Cross-System Wiring & UI**:
  - Exported `WEB_LINKS_V270` (12 bidirectional links) and added UI windows `view_needs` (ความต้องการของโลก), `view_founders` (บริษัทและผู้ก่อตั้ง), `view_nextgen` (คนรุ่นใหม่), NPC profile tabs (*การกระทำล่าสุด, ธุรกิจของฉัน, เส้นทางชีวิต*), Watchlist section *ใครทำอะไร*, and Chronicle actor bylines.


## [v2.6.0] — Political Parties, Elections, Coalitions, 14-Link Influence Web & Legislation Rewrite
- **P1 — Political Parties Data Model & Naming Engine (`world.partyV260`, `state.partySystemV260`)**:
  - Added 14 ideological party archetypes (`SOCIAL_DEMOCRAT`, `CONSERVATIVE_ESTABLISHMENT`, `CENTRIST_LIBERAL`, `NATIONALIST_POPULIST`, `MILITARY_BACKED`, `GREEN_PROGRESSIVE`, `RELIGIOUS_TRADITIONALIST`, `COMMUNIST_REVOLUTIONARY`, `REGIONAL_AUTONOMIST`, `ROYALIST_TRADITIONAL`, `BUSINESS_TECHNOCRAT`, `SINGLE_ISSUE`, `RULING_STATE_PARTY`, `UNDERGROUND_DISSIDENT`) with 4-axis coordinates (`economic`, `social`, `nationalism`, `authoritarian`), policy platforms, and 6 single-issue subtypes.
  - Added 120 curated regional party names across 12 geographic regions plus deterministic Thai/English procedural generator `generatePartyNameV260` (0 digits, 1,296+ unique names per 2,000 draws).
- **P2 — Bootstrap & Legacy Faction/Parliament Sync**:
  - Implemented idempotent `ensurePartiesV260`, `syncLegacyParliamentV260`, and `syncLegacyPoliticsV260` syncing national parliaments, legacy `st.factions`, and all 474 city councils & governor party labels.
  - Assigned every alive政治/political NPC to a compatible party (capped at 60 members/party) with `PARTY_LEADER` and `OPPOSITION_LEADER` positions synced across democracies.
- **P3 — Party Lifecycle**:
  - Implemented `foundPartyV260` (7 founding paths), `splitPartyV260`, `mergePartiesV260`, `banPartyV260`, `unbanPartyV260`, `startLeadershipContestV260`, `resolveLeadershipContestV260`, and `rebrandPartyV260` with strict member and funding conservation.
- **P4 — National Elections, Coalitions, Floor-Crossing & No-Confidence**:
  - Implemented `runNationalElectionV260`, `allocateSeatsFromVotesV260` (PR D'Hondt, FPTP cube-law, MIXED, APPOINTED), `formGovernmentV260` across all 5 executive types (including Semi-Presidential cohabitation and Constitutional Monarchy preservation of royal `HEAD_OF_STATE`), `runNoConfidenceV260`, and `runFloorCrossingForStateV260`.
- **P5 — Policy & Platform Engine**:
  - Implemented `computeGoverningAxesAndPlatformV260` and `applyRulingPartyPolicyEffectsForStateV260` driving tax rates, budget allocations, foreign policy stance, border policy, central bank independence, security posture, and judiciary capture.
- **P6 — 14-Link Bidirectional Influence Web**:
  - Implemented `WEB_LINKS_V260` and all 14 `applyLinkXXXV260` functions connecting parties with Noble/Royal Houses, Separatist Movements & Referendums, Underground/Terror, Business & Central Bank, Military & Coups, Alliances, Foreign Relations, NPC Careers & Minds, Scandals & Courts (plus `FOREIGN_ELECTION_FUNDING`), Disasters & Macro Crises, Cities & Governors, Foreign Interference (`interfereInElectionV260`, `exposeElectionInterferenceV260`), Summits & Treaties, and Dynastic Succession.
  - Added `getInfluenceEdgesV260`, `getInfluenceSummaryV260`, and BFS pathfinder `explainInfluenceV260`.
- **P7 — Chronicle Categories, Templates & Deep Reports**:
  - Registered `PARTY`, `NATIONAL_ELECTION`, and `COALITION` categories, 120+ Thai chronicle templates, and 3 special report formats (`ELECTION_NIGHT`, `PARTY_BACKROOM`, `COALITION_TALKS`).
- **P8 — Legislation Rewrite**:
  - Replaced abstract probability legislative voting with party-by-party seat tallies via `computeBillSupportV260`, 2/3 supermajority for constitutional bills in democracies, party-layer loser retaliation across all 12 retaliation types, ideological law selection in `pickContextualLawForStateV230`, real entity sponsors, and real nationalist party names in migration policy reviews.
- **UI**:
  - Built 5-tab `renderPartiesWindow` (`view_parties`: ภาพรวมและสภา, การเลือกตั้งและรัฐบาลผสม, ใยอำนาจและการหนุนหลัง with radial SVG & BFS pathfinder, ร่างกฎหมายในสภา, ประวัติพรรคและการยุบ/ควบรวม) and `openPartyDetailModalV260`.

# WORLD 2026 — CHANGELOG

## v2.5.0 — "Houses & Bloodlines, Referendums, Separatists & Terror" + 9 Cross-System Integration Links (2026-10-18)
- **T5 — ระบบตระกูล สายเลือด และการสืบราชสมบัติ (`DYNASTY`)**:
  - สร้างกราฟสายตระกูลจริง (`world.kinV250`) ต่อยอดจาก `world.dynasties` เดิมโดยใช้คีย์ `${stateId}_${lastName}` ร่วมกัน พร้อมรักษาความสอดคล้องของ `membersCount` และ `prestige`
  - จำแนกตระกูล 4 ประเภท (`ROYAL`, `POLITICAL`, `MILITARY`, `BUSINESS`), อนุมานความสัมพันธ์บิดา/มารดา-บุตร (ช่องว่างอายุ 20–40 ปี) และพี่น้อง (ช่องว่างอายุ ≤ 12 ปี) แบบ Deterministic และแปลงข้อมูลคู่สมรส/บุตรเริ่มต้นโดยจำกัดเพดานบันทึกบุตรตอนเริ่มต้นไม่เกิน 600 รายการ
  - กฎการสืบราชสมบัติ 5 รูปแบบ (`SUCCESSION_RULES_V250`: `PRIMOGENITURE`, `AGNATIC`, `ABSOLUTE_PRIMOGENITURE`, `ELECTIVE_COUNCIL`, `ROTATING_BRANCHES`) สำหรับรัฐ `Constitutional_Monarchy`
  - วงจรชีวิตรายปี (`runAnnualKinCycleV250`): การเกิดของทายาทใหม่ (`BIRTH_OF_HEIR`), การบรรลุนิติภาวะที่อายุ 22 ปีเป็น NPC จริงพร้อมโบนัสเครือญาติ (`COMING_OF_AGE_DEBUT`), พิธีสมรสการเมืองในประเทศ (`DOMESTIC_POLITICAL_MARRIAGE`) และพิธีอภิเษกสมรสข้ามรัฐ (`ROYAL_WEDDING`), การคำนวณเกียรติยศ/ความมั่งคั่งตระกูล (`HOUSE_RISE`, `HOUSE_FALL`) และการแบ่งมรดก 50/50 เมื่อเสียชีวิต (`FUNERAL_AND_INHERITANCE`)
  - ระบบการสืบราชสมบัติและวิกฤตสืบราชสมบัติ (`DISPUTE` → `COUNCIL` → `RESOLVED`) พร้อมสงครามสืบราชสมบัติ (`WAR_OF_SUCCESSION`), การแต่งตั้งเครือญาติ (`NEPOTISM_APPOINTMENT` พร้อม Cooldown 180 ticks) และวงจรความแค้นสายเลือด/การสมานฉันท์รายเดือน (`FEUD_START`, `FEUD_ESCALATION`, `REVENGE`, `RECONCILIATION`)
- **T8 — ระบบการเมืองใต้ดิน: ประชามติ ขบวนการแบ่งแยกดินแดน และการก่อการร้าย (`REFERENDUM`, `SEPARATISM`, `TERROR`)**:
  - ขบวนการแบ่งแยกดินแดนและเรียกร้องปกครองตนเอง (`world.undergroundV250.movements`) 4 อุดมการณ์ (`ETHNIC`, `ECONOMIC`, `RELIGIOUS`, `ANTI_CENTRAL`), 8 ระยะ (`LATENT`, `AGITATION`, `MOBILIZED`, `ARMED`, `NEGOTIATING`, `AUTONOMY_DEAL`, `SUPPRESSED`, `INDEPENDENT`), ท่าทีรัฐบาล 5 รูปแบบ (`CRACKDOWN`, `NEGOTIATE`, `CONCEDE`, `CO_OPT`, `IGNORE`), การจับกุม/สังหารผู้นำ, การแตกกลุ่ม (`SPLIT`), การแยกประเทศเป็นเอกราชพร้อมแบ่งหนี้สาธารณะตามสัดส่วน GDP และการเปิดโปงผู้สนับสนุนต่างชาติ
  - ระบบประชามติ 4 ประเภท (`REFERENDUM_TYPES_V250`: `AUTONOMY`, `INDEPENDENCE`, `ALLIANCE_MEMBERSHIP`, `CONSTITUTIONAL_REFORM`), สถานะความชอบธรรม 3 ระดับ (`LEGAL`, `CONTESTED`, `ILLEGAL`), เครื่องจักร 5 ระยะ (`CALLED` → `CAMPAIGN` → `VOTE` → `RESULT` → `AFTERMATH`), การคำนวณ `initialYesPctV250` และอัตราผู้มาใช้สิทธิ์ (`turnoutPct`)
  - ระบบการก่อการร้ายและรัฐความมั่นคง (`TERROR_KINDS_V250` 6 รูปแบบ: `CAR_BOMB_MARKET`, `METRO_ATTACK`, `OFFICIAL_ASSASSINATION`, `HOSTAGE_CRISIS`, `INFRASTRUCTURE_SABOTAGE`, `AIRPORT_OR_PORT_ATTACK`), วิกฤตตัวประกันหลายวัน (`NEGOTIATE` vs `STORM`), สารแสดงความเสียใจนานาชาติ (`SOLIDARITY`) และสมดุลรัฐความมั่นคง (`securityPostureV250 >= 70`)
- **9 จุดเชื่อมต่อระบบเดิม (Cross-System Integration Addendum)**:
  1. การเมืองภูมิภาค (`centralGovAlignment`, `rulingSeats/oppositionSeats`, `holdGubernatorialElectionV210`, `launchGovernorNationalBidV210`)
  2. เมืองถูกยึดครองและการลุกฮือ (`isOccupied`, `insurgentCells`, `garrisonStrength`, `originalOwnerId`, `pendingRiots`)
  3. รัฐประหาร กบฏ และรัฐบาลพลัดถิ่น (`coupReadiness`, `createPoliticalExile`, `triggerMilitaryCoup`)
  4. พันธมิตรและแนวร่วมต่อต้าน (`cohesion`, `calculateStateThreatPerceptionsV210`, `alliances`)
  5. การเงินและหนี้สาธารณะ (`ensureGlobalFinanceAndCurrencyV210`, แบ่ง `sovereignDebt.totalDebtB` & `foreignCreditors`, `bondYieldPct`, `recomputeCreditRatingV210`, `setCentralBankPolicyV210`)
  6. ความพร้อมรบและสงครามตัวแทน (`militaryReadiness.morale/personnelReadiness/logisticsCapacity`, `camps.supplies`, `logisticsDirty`, `world.proxyOps`)
  7. จิตวิทยาและเครือข่ายอำนาจ NPC (`ensureNPCDeepProfileV170`, `ensureNPCPowerModelV200`, `npc.relationships`, `world.dynasties`)
  8. การเลือกตั้งระดับชาติ (`factions[].publicSupport +2%` จากบารมีตระกูล ≥ 70, `democracyState.nextElectionYear`)
  9. การรับรองเอกราชโดยนานาชาติ (`movement.recognisedBy` สูงสุด 12 รัฐ)
- **UI & รายงานเจาะลึกใหม่**:
  - เพิ่มแท็บหลัก `👑 ตระกูล & การเมืองใต้ดิน` (`view_kin` / `renderKinWindow`) พร้อม 3 แท็บย่อย, หน้าต่าง Modal ผังสายเลือด 3 รุ่น (`openFamilyTreeModalV250`) และปุ่ม `🌳 ผังตระกูล` ในหน้าประวัติตัวละคร (NPC Dossier)
  - เพิ่มรูปแบบรายงานพิเศษ 3 รูปแบบ (`ROYAL_COURT_CHRONICLE`, `REFERENDUM_SPECIAL`, `INSURGENCY_BRIEF`) และบทวิเคราะห์ 3 มุมมองสำหรับทั้ง 4 หมวดใหม่ (`DYNASTY`, `REFERENDUM`, `SEPARATISM`, `TERROR`) ใน `getChronicleDeepReportV220`


## v2.4.0 — "Living Disasters, Scandals & Defections" + 9 Cross-System Integration Links (2026-10-18)
- **T4 — ระบบภัยพิบัติหลายระยะ & โรคระบาด (`DISASTER`, `DISASTER_AID`)**:
  - แทนที่การสุ่มภัยพิบัติแบบครั้งเดียวจบใน `runRandomEvents` (คงสัดส่วน 20% รายเดือน: 70% สร้างภัยพิบัติแบบมีวงจรชีวิตผ่าน `spawnDisasterV240` และ 30% เหตุการณ์เชิงบวกเดิมในหมวด `ECONOMIC` โดยใช้แฟล็ก `world._v240Handled` ป้องกันการนับซ้ำกับระบบผู้ลี้ภัย `onDisasterV230`)
  - รองรับภัยพิบัติ 8 ประเภท (`DISASTER_TYPES_V240`): `EARTHQUAKE`, `STORM` (ไต้ฝุ่น/เฮอริเคน/ไซโคลนตามภูมิภาค), `FLOOD`, `DROUGHT_FAMINE`, `EPIDEMIC`, `VOLCANO`, `WILDFIRE`, `INDUSTRIAL_CATASTROPHE` พร้อมน้ำหนักตามภูมิภาคและระดับความรุนแรง 1–5
  - วงจรชีวิต 5 ระยะ (`IMPACT` → `RESCUE` → `RELIEF` → `RECONSTRUCTION` → `COMPLETE`) พร้อมหน้าต่างรับความช่วยเหลือนานาชาติ (วัน 3–20), การประเมินคะแนนการรับมือของรัฐบาล (`responseScoreV240`) ที่วัน 3 และ 14, การทูตภัยพิบัติ (Disaster Diplomacy) และข่าวรำลึกครบรอบ 1 ปี (วัน 365) ก่อนย้ายเข้า Archive
  - โมเดลย่อยโรคระบาด (`EPIDEMIC`): 5 ระยะ (`OUTBREAK` → `SPREAD` → `PEAK` → `DECLINE` → `ENDED`), การแพร่ระบาดข้ามพรมแดนผ่านสนามบิน/ท่าเรือ, การปิดพรมแดน (`borderClosedBy`) และการพัฒนาวัคซีนโดย 3 รัฐที่มีแต้มวิจัยสูงสุดพร้อมการบริจาควัคซีน
- **T6 — ระบบเรื่องอื้อฉาว การไต่สวน และการพิจารณาคดี (`SCANDAL`, `TRIAL`)**:
  - รองรับเรื่องอื้อฉาว 10 ประเภท (`SCANDAL_TYPES_V240`): `BRIBERY_PROCUREMENT`, `EMBEZZLEMENT`, `ELECTION_FRAUD`, `CLASSIFIED_LEAK`, `CONFLICT_OF_INTEREST`, `INSIDER_TRADING`, `ARMS_KICKBACK`, `WAR_CRIME_ALLEGATION`, `ABUSE_OF_POWER`, `DISASTER_NEGLIGENCE`
  - เครื่องจักร 6 ขั้นตอน (`LEAK` → `MEDIA_STORM` → `INVESTIGATION` → `HEARING` → `VERDICT` → `AFTERMATH`) ซิงก์กับ `state.democracyState.activeScandal`
  - กลไกความพยายามปกปิดคดี (`rollCoverUpV240`) คำพิพากษา (`rollVerdictV240`: `CONVICTED`, `RESIGNED_OR_DISMISSED`, `ACQUITTED`) การจำคุก (`imprisonedUntilTick`) การสืบทอดตำแหน่ง การยุบสภาเลือกตั้งฉับพลัน และการสะสมแผนกบฏทหารในรัฐอำนาจนิยม
- **T7 — ระบบการแปรพักตร์ & แผนลอบสังหาร (`DEFECTION`, `ASSASSINATION`)**:
  - การคำนวณความเสี่ยงแปรพักตร์ (`defectionRiskV240`) แรงจูงใจ 6 รูปแบบ (`DEFECTION_MOTIVES_V240`) การเลือกรัฐเจ้าบ้าน (`pickDefectionHostV240`) ผลกระทบเฉพาะตำแหน่งต่อรัฐต้นทางและรัฐปลายทาง การเรียกร้องส่งผู้ร้ายข้ามแดน และการเปิดแผนล่าตัวคนทรยศ (`TRAITOR_HUNT`)
  - แผนลอบสังหาร 4 ประเภท (`FOREIGN_OP`, `DOMESTIC_COUP_PLOT`, `TRAITOR_HUNT`, `REVENGE` จำกัดห่วงโซ่ล้างแค้นไม่เกิน 3 ขั้น) การคำนวณโอกาสสำเร็จ (`computeAssassinationSuccessPV240`) การชี้เป้าผู้บงการ (`TRUE_SPONSOR` 45% / `FALSE_FLAG` 20% / `UNKNOWN` 35%) และการกวาดล้างจับกุมผู้ร่วมขบวนการ
- **9 จุดเชื่อมต่อระบบเดิม (Cross-System Integration Addendum)**:
  1. การเงินภัยพิบัติผ่าน `setCentralBankPolicyV210('issue_bonds' / 'qe_stimulus')`, `bondYieldPct`, `recomputeCreditRatingV210` และ `foreignCreditors`
  2. ผลกระทบต่อห่วงโซ่อุปทานและเศรษฐกิจเมือง (`city.industry`, `commerce`, `agriculture`, `energy`, `port`, `rail`, `foodStorage`)
  3. ความพร้อมรบและสงคราม (`militaryReadiness.logisticsCapacity`, `personnelReadiness`, `world._oppV240` ใน `runSmartWarAI`, และการเปลี่ยนตัวผู้บัญชาการ `world.fieldArmies`)
  4. ความมั่นคงภายในและแผนกบฏ (`underground.militaryPlotLevel`, `coupReadiness`, และผลกระทบการปิดพรมแดนต่อ `city.commerce`)
  5. เครือข่ายสายลับ (`world.spyNetworks` และ `world.intelligenceOps` สถานะ `'compromised'`)
  6. สถาบันวิจัยและสายเทคโนโลยี (`researchInstitutes[*].researchSlowMonths`, `researchPoints`, และโอนย้าย `techBranches`)
  7. การเมืองภายใน พรรคร่วม และกลุ่มอิทธิพล (`parliament.coalitionSeats`, `factions[].publicSupport`, `handleNPCSuccession`)
  8. การทูตและมาตรการคว่ำบาตร (`setDiplomaticStatus`, `imposeTradeMeasureV230`, `trustV230`)
  9. การเชื่อมโยง Watchlist & NPC Dossier (`refs` และหัวข้อ `"ประวัติคดีและเหตุการณ์ชีวิต"`)
- **UI & รายงานเจาะลึกใหม่**:
  - เพิ่มแท็บหลัก `🌪️ ภัยพิบัติ & การเมืองใต้เงา` (`view_shadow` / `renderShadowWindow`) พร้อม 3 แท็บย่อยและปุ่มควบคุมสำหรับผู้สังเกตการณ์ครบถ้วน
  - เพิ่มรูปแบบรายงานพิเศษ 3 รูปแบบ (`DISASTER_SITREP`, `SCANDAL_EXPOSE`, `SHADOW_OPS_FILE`) และบทวิเคราะห์ 3 มุมมองสำหรับทั้ง 6 หมวดใหม่ใน `getChronicleDeepReportV220`


## Version 2.3.0 (Summits, Trade Wars, Refugees, Legislation, Executive Policies & Cross-System Integration Patch)
- **T1 — International Summit & Peace-Treaty Drafting Table (`SUMMIT`, `TREATY`, `STATE_VISIT`)**:
  - เพิ่มระบบการประชุมสุดยอด 5 ประเภท (`PEACE_TREATY`, `CEASEFIRE`, `TRADE_ACCORD`, `SANCTION_RELIEF`, `SECURITY_PACT`) และเงื่อนไขข้อตกลง 10 มาตรา (`TERRITORY_SWAP`, `DMZ`, `SANCTION_LIFT`, `RESOURCE_CONCESSION`, `REPARATIONS`, `TROOP_WITHDRAWAL`, `PRISONER_EXCHANGE`, `TRADE_PREFERENCE`, `JOINT_COMMISSION`, `REFUGEE_RETURN_GUARANTEE`)
  - จำลองกระบวนการเจรจา 5 ระยะ (`PREPARATION` → `OPENING` → `BARGAINING` → `DRAFTING` → `SIGNING`) พร้อมสูตรคำนวณ `pressureV230`, `temperamentV230`, `willingnessV230`, การล้มโต๊ะโดยสายเหยี่ยว (`Hardliner Sabotage`), ข่าวรั่วไหล (`Leak`) และการแทรกแซงจากมหาอำนาจที่สาม
  - เพิ่มวงจรชีวิตสนธิสัญญา (`ACTIVE`, `EXTENDED`, `EXPIRED`, `BROKEN`) การหักหลังสนธิสัญญา (`trustV230 -25`, พันธมิตรลดความสัมพันธ์ `-5`, ความเหนียวแน่นพันธมิตร `-6`) และการเยือนสันถวไมตรี (`STATE_VISIT`)
- **T2 — Trade War & Sanction Escalation Ladder (`TRADE_WAR`)**:
  - เพิ่มบันไดสงครามการค้า 5 ระดับ (`TARIFF_SELECTIVE` 8%, `TARIFF_BROAD` 25%, `TECH_EXPORT_CONTROL`, `FINANCIAL_SANCTIONS`, `FULL_EMBARGO`) ใน 8 อุตสาหกรรมยุทธศาสตร์
  - คำนวณความเชื่อมโยงทางการค้า (`getTradeExposureV230`), ความเสียหายต่อ GDP (เพดานสะสม 12%), ผลกระทบต่อเงินเฟ้อ/ค่าเงิน/ดอกเบี้ยพันธบัตร (`bondYieldPct`), การตอบโต้ (`Retaliation`), พันธมิตรร่วมวงคว่ำบาตร และเมืองท่าหลบเลี่ยงคว่ำบาตร (`Evasion Hubs`)
  - เชื่อมโยงเข้ากับระบบสงครามค่าเงินและธนาคารกลางเดิม (`executeCurrencyWarfareOpV210` สำหรับ `freeze_fx_reserves` ที่ระดับ 4 และ `dump_bonds` ที่ระดับ 5, การปลดอายัด `fxFrozenBy` เมื่อยกเลิกคว่ำบาตร และการตอบสนองของธนาคารกลางผ่าน `setCentralBankPolicyV210`)
- **T3 — Refugee & Migration Waves (`MIGRATION`)**:
  - สร้างคลื่นผู้ลี้ภัยและผู้พลัดถิ่นอัตโนมัติจากสมรภูมิแนวหน้า (`WAR`), เมืองถูกยึดครอง (`OCCUPATION`), ภัยพิบัติ (`DISASTER` ผ่าน `onDisasterV230`) และรัฐเสถียรภาพต่ำ (`COLLAPSE`)
  - ระบบนโยบายพรมแดน 3 ระดับ (`OPEN`, `QUOTA`, `CLOSED`), ผู้ลี้ภัยตกค้างที่ชายแดน (`STRANDED`), การจลาจลต้านผู้ลี้ภัยที่เชื่อมกับ `world.pendingRiots`, พรรคขวาจัดต้านผู้อพยพชิงที่นั่งในสภา, การเดินทางกลับภูมิลำเนาเมื่อสงครามยุติ (`RETURNING`) และการโอนภาระงบประมาณขาดดุลเข้าสู่หนี้สาธารณะ (`sovereignDebt.totalDebtB`)
- **T4 — Legislation & Regime Hub + Executive Policies & Retaliation (`LEGISLATION`, `EXECUTIVE_POLICY`, `RETALIATION`)**:
  - เพิ่มหน้าต่างแยก **`⚖️ สภานิติบัญญัติ & กฎหมาย (Legislation & Regime Hub)`** (`view_legislation`) และ **`🕊️ ซัมมิต/การค้า/ผู้ลี้ภัย`** (`view_summit`) ครอบคลุมทั้ง 60 ประเทศทั่วโลก
  - ออกแบบกฎหมายอ้างอิงโลกจริง 12 ฉบับ (`LAW_CATALOGUE_V230`) และนโยบายฝ่ายบริหาร/นโยบายต่างประเทศ 12 รูปแบบ (`EXECUTIVE_POLICY_CATALOGUE_V230`) พร้อมระบุผู้ได้ประโยชน์ (`Winners`), ผู้เสียประโยชน์ (`Losers`), ผู้อยู่เบื้องหลัง (`Sponsor`) และกลไกการตอบโต้ 3 ระดับ (`NPCs`, `Corporations`, `Foreign Powers`)
- **Chronicle & Watchlist Multi-Select Category Checkboxes**:
  - เพิ่มตัวเลือกติ๊กกรองหมวดหมู่รายงานได้อิสระทั้งในหน้าต่าง **พงศาวดาร (`view_chronicle`)** และ **ศูนย์ติดตาม (`view_watchlist`)** พร้อมรูปแบบรายงานพิเศษใหม่ 4 รูปแบบ (`SUMMIT_COMMUNIQUE`, `TRADE_WAR_BRIEF`, `REFUGEE_FIELD_REPORT`, `LEGISLATIVE_HANSARD`)

## Version 2.2.0 (Rich Chronicle, Deep Battle Reports & Multi-Format Reporting Patch)
- **UI Layout Upgrade**: ย้ายป้ายหมวดหมู่ลงมาไว้ใต้วันที่ `[YYYY-MM-DD]`
- **Detailed Initial Reports (`enrichChronicleEventV220`)**: ขยายความเนื้อหารายงานตั้งแต่ในหน้าฟีดแรก พร้อมพาดหัวข่าว (`headline`) และแถบตัวเลขสำคัญ (`quickBadges`)
- **Deep Battle & Chronicle Report Reader (`getChronicleDeepReportV220` & `openChronicleDeepReportModalV220`)**: ลิ้งค์กดเข้าไปดูรายละเอียดการรบเชิงลึก 4 ระยะ และแฟ้มรายงานฉบับเต็ม 3 มุมมอง
- **8 New Report Formats (`CHRONICLE_REPORT_FORMATS_V220`)**: เพิ่มรูปแบบการรายงานใหม่ 8 หมวดหมู่
