'use strict';

const fs = require('fs');
const path = require('path');
const Engine = require('../src/engine.js');

let pass = 0;
let fail = 0;
function check(cond, msg) {
  if (cond) {
    console.log(`  [PASS] ${msg}`);
    pass++;
  } else {
    console.error(`  [FAIL] ${msg}`);
    fail++;
  }
}

console.log('=== PR-205 REGRESSION SUITE: 40+ Cross-Version Schema Drift Fixes ===');

const w = Engine.createInitialWorld(2026);
const uiSrc = fs.readFileSync(path.join(__dirname, '../src/ui.js'), 'utf8');
const engSrc = fs.readFileSync(path.join(__dirname, '../src/engine.js'), 'utf8');

// 1. Coalition theater commands populated on war creation in engine (renderWarsWindow stays read-only)
Engine.setDiplomaticStatus(w, 'US', 'CN', 'War');
const warUSCN = (w.wars || []).find((x) => x.status === 'War' && ((x.attackerId === 'US' && x.defenderId === 'CN') || (x.attackerId === 'CN' && x.defenderId === 'US')));
check(Boolean(warUSCN && warUSCN.attackerCoalitionCommand && warUSCN.defenderCoalitionCommand), 'setDiplomaticStatus(War) initializes coalition theater commands in engine');
check(!uiSrc.includes('ensureCoalitionTheaterCommandsV210'), 'ui.js renderWarsWindow remains 100% read-only (no ensureCoalitionTheaterCommandsV210)');

// 2. Global finance: foreignHeldB, domesticHeldB, globalFinancialVolatility
const sdUS = w.states.US.sovereignDebt;
check(typeof sdUS.foreignHeldB === 'number' && Number.isFinite(sdUS.foreignHeldB), 'sovereignDebt.foreignHeldB is populated finite number');
check(typeof sdUS.domesticHeldB === 'number' && Number.isFinite(sdUS.domesticHeldB), 'sovereignDebt.domesticHeldB is populated finite number');
check(Math.abs((sdUS.foreignHeldB + sdUS.domesticHeldB) - sdUS.totalDebtB) <= 0.5, 'foreignHeldB + domesticHeldB === totalDebtB');
check(typeof w.globalFinancialSystem.globalFinancialVolatility === 'number' && w.globalFinancialSystem.globalFinancialVolatility >= 5, 'globalFinancialSystem.globalFinancialVolatility is computed');

// 3. resolveEntity centralbank uses bankName (zero undefined)
const cbResolved = Engine.resolveEntity(w, 'centralbank:US');
check(Boolean(cbResolved && cbResolved.title && !cbResolved.title.includes('undefined')), 'resolveEntity(centralbank:US) has valid title without undefined');

// 4. FORMAL_POSITION_MAP_V200 string category
check(typeof Engine.FORMAL_POSITION_MAP_V200.CENTRAL_BANK_GOVERNOR === 'string', 'FORMAL_POSITION_MAP_V200.CENTRAL_BANK_GOVERNOR is string');
check(typeof Engine.FORMAL_POSITION_MAP_V200.SUPREME_THEATER_COMMANDER === 'string', 'FORMAL_POSITION_MAP_V200.SUPREME_THEATER_COMMANDER is string');

// 5. recalculateUnitCombatPowerV200 computes real u.equipmentCount from camp
const u0 = Object.values(w.militaryUnits || {}).find((u) => u && u.campId && w.camps[u.campId]);
if (u0) {
  delete u0.equipmentCount;
  Engine.recalculateUnitCombatPowerV200(w, u0);
  check(typeof u0.equipmentCount === 'number' && u0.equipmentCount >= 0, 'recalculateUnitCombatPowerV200 populates real equipmentCount from camp');
} else {
  check(false, 'Expected at least one military unit with valid campId');
}

// 6. V2.2.0 Deep Chronicle & Special Reports zero "undefined"
const repEcon = Engine.generateSpecialChronicleReportV220(w, 'ECONOMIC_BULLETIN', 'state:US');
const repMetro = Engine.generateSpecialChronicleReportV220(w, 'METROPOLIS_PULSE', 'state:US');
const repEconStr = JSON.stringify(repEcon || {});
const repMetroStr = JSON.stringify(repMetro || {});
check(!repEconStr.includes('undefined'), 'ECONOMIC_BULLETIN deep report contains 0 "undefined"');
check(!repMetroStr.includes('undefined'), 'METROPOLIS_PULSE deep report contains 0 "undefined"');

// 7. computeOpportunityScoreV270 reads enactedLaws + real law IDs + One_Party
const stCN = w.states.CN;
const npcCN = Object.values(w.npcs).find((n) => n && n.alive && n.stateId === 'CN');
const beforeOpp = Engine.computeOpportunityScoreV270(w, npcCN, 'SEMICONDUCTORS', 'CN');
if (!stCN.legislationV230) stCN.legislationV230 = { enactedLaws: [] };
if (!Array.isArray(stCN.legislationV230.enactedLaws)) stCN.legislationV230.enactedLaws = [];
stCN.legislationV230.enactedLaws.push({ lawId: 'LAW_STRATEGIC_CHIPS_SUBSIDY' });
const afterOpp = Engine.computeOpportunityScoreV270(w, npcCN, 'SEMICONDUCTORS', 'CN');
check(afterOpp.policyTailwind > beforeOpp.policyTailwind, 'computeOpportunityScoreV270 reads enactedLaws and boosts SEMICONDUCTORS on LAW_STRATEGIC_CHIPS_SUBSIDY');

// 8. foundCompanyV270 preserves HOS assignedNodeId & reads currentCityId/homeCityId
const hosJP = w.npcs[w.states.JP.positions.HEAD_OF_STATE];
const origNode = hosJP.assignedNodeId;
const fRes = Engine.foundCompanyV270(w, hosJP, 'JP', 'SEMICONDUCTORS', { force: true, ignoreRateLimits: true });
check(Boolean(fRes && fRes.ok), 'foundCompanyV270 succeeds for JP test');
check(hosJP.assignedNodeId === origNode, 'foundCompanyV270 does not overwrite HEAD_OF_STATE assignedNodeId');

// 9. foundPartyV260 defensive object guard
const fpRes = Engine.foundPartyV260(w, 'JP', { foundedBy: 'BUSINESS_TYCOON', archetype: 'BUSINESS_TECHNOCRAT', ignoreStateCap: true });
check(Boolean(fpRes && fpRes.ok && fpRes.party), 'foundPartyV260 defensive object-arg guard works cleanly');

// 10. Ghost ministers removed from ACTOR_ROLE_MAP_V270
const roleMapStr = JSON.stringify(Engine.ACTOR_ROLE_MAP_V270 || {});
check(!roleMapStr.includes('COMMERCE_MINISTER') && !roleMapStr.includes('EDUCATION_MINISTER') && !roleMapStr.includes('JUSTICE_MINISTER'), 'ACTOR_ROLE_MAP_V270 has zero ghost ministers');

// 11. startDefectionV240 sets _isDefectorV240
const defCand = Object.values(w.npcs).find((n) => n && n.alive && n.stateId === 'RU' && n.positionId !== 'HEAD_OF_STATE' && n.positionId !== 'PRIME_MINISTER');
const defRes = Engine.startDefectionV240(w, defCand.id, 'US');
check(Boolean(defRes && defRes.ok && defCand._isDefectorV240 === true), 'startDefectionV240 sets npc._isDefectorV240 = true');

// 12. spawnTerrorAttackV250 populates perpetratorMovementId & executeMarriageBetweenNpcsV250 sets isRoyal
const atkRes = Engine.spawnTerrorAttackV250(w, 'US', 'INFRASTRUCTURE_SABOTAGE');
check(Boolean(atkRes && atkRes.ok && Object.prototype.hasOwnProperty.call(atkRes.attack || w.undergroundV250.attacks[0], 'perpetratorMovementId')), 'spawnTerrorAttackV250 sets perpetratorMovementId property');
const jpNpcs = Object.values(w.npcs).filter((n) => n && n.alive && n.stateId === 'JP');
const marRec = Engine.executeMarriageBetweenNpcsV250(w, jpNpcs[0], jpNpcs[1]);
check(typeof marRec.isRoyal === 'boolean', 'executeMarriageBetweenNpcsV250 sets boolean isRoyal');

// 13. applyLinkPartyHouseV260 matches f.houseId
const housesJP = Object.values(w.kinV250.houses).filter((h) => h && h.stateId === 'JP' && !h.extinct);
const partyJP = Object.values(w.partyV260.parties).find((p) => p && p.stateId === 'JP' && p.status !== 'DISSOLVED');
if (housesJP.length >= 2 && partyJP) {
  partyJP.patronHouseIds = [housesJP[0].id, housesJP[1].id];
  partyJP.cohesion = 80;
  housesJP[0].feuds = [{ houseId: housesJP[1].id, intensity: 85, cause: 'test', sinceTick: 1 }];
  Engine.applyLinkPartyHouseV260(w);
  check(partyJP.cohesion <= 60, 'applyLinkPartyHouseV260 triggers cohesion drop on f.houseId feud');
} else {
  check(false, 'Expected >=2 houses and a party in JP');
}

// 14. Static zero-drift check in src/ui.js
const forbiddenUiTokens = [
  '${cb.goldReservesTons}',
  '${c.goldReservesTons}',
  '${sd.bondYield10YPct}',
  '${d.bondYield10YPct}',
  '${st.underground.foreignFundingB}',
  'ri.prestige',
  '${ri.researchOutput}',
  '${res12.industrialChemicals',
  'ARMY_COMMANDER',
  'NAVY_COMMANDER',
  'AIRFORCE_COMMANDER'
];
for (const tok of forbiddenUiTokens) {
  check(!uiSrc.includes(tok), `src/ui.js has zero occurrences of stale token: ${tok}`);
}
check(uiSrc.includes("rp.centralGovAlignment === 'TUG_OF_WAR'"), 'src/ui.js renders 3-way TUG_OF_WAR alignment');
check(uiSrc.includes('op.summary || op.text'), 'src/ui.js reads op.summary || op.text');
check(uiSrc.includes('act.summary || act.text'), 'src/ui.js reads act.summary || act.text');
check(!engSrc.includes('state.nuclear.programStage'), 'src/engine.js replaced state.nuclear.programStage with programProgress');

console.log(`=== PR-205 SUMMARY: ${pass} PASS, ${fail} FAIL ===`);
if (fail > 0) process.exit(1);
