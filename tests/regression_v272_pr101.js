// Targeted Regression Tests for Phase 1 PR-101 (v2.7.2)
'use strict';

const fs = require('fs');
const path = require('path');
const assert = require('assert');
const Engine = require('../src/engine.js');

const ROOT = path.resolve(__dirname, '..');
const uiSrc = fs.readFileSync(path.join(ROOT, 'src/ui.js'), 'utf8');
const htmlSrc = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');

let pass = 0;
function check(label, cond, detail) {
  if (!cond) {
    console.error(`FAIL: ${label}${detail ? ` — ${detail}` : ''}`);
    process.exitCode = 1;
    throw new Error(`Assertion failed: ${label}`);
  }
  pass++;
  console.log(`  PASS  ${label}`);
}

console.log('=== PR-101 REGRESSION SUITE ===');

// 1. clamp declared in src/ui.js (R2W3-06-01)
check('ui.js declares clamp helper with finite guard', /const\s+clamp\s*=\s*\(v,\s*lo,\s*hi\)\s*=>/.test(uiSrc) && uiSrc.includes('Number.isFinite(n)'));

// 2. ensureWorldEntityGraph preserves army & unit fields across 130 days + inline playerEdited (W1-05-01, R2W3-04-01)
const w = Engine.createInitialWorld(202611717);
const rng = new Engine.SeededRNG(202611717);
const arSample = w.armies.ARMY_TH_1;
arSample.playerEdited = true;
arSample.troops = 12345;
arSample.morale = 55;
arSample.fatigue = 77;
for (let d = 0; d < 130; d++) {
  Engine.stepDay(w, rng);
  if (d % 10 === 0) Engine.resolveEntity(w, 'army:ARMY_TH_1');
}
const allArmiesIntact = Object.values(w.armies).every((a) =>
  Number.isFinite(a.troops) && Number.isFinite(a.reserveTroops) &&
  Number.isFinite(a.readiness) && Number.isFinite(a.morale) &&
  a.equipmentSummary && a.logisticsSummary
);
check('All 120 armies retain troops/readiness/morale/equipmentSummary/logisticsSummary across 130 days', allArmiesIntact);
check('Inline army playerEdited troops/morale/fatigue survive 130 days', arSample.troops === 12345 && arSample.morale === 55 && arSample.fatigue === 77);
const allUnitsIntact = Object.values(w.militaryUnits).every((u) => Array.isArray(u.brigades) && Number.isFinite(u.troops));
check('All militaryUnits retain brigades array & numeric troops', allUnitsIntact);

// 3. 4-Phase Battle & Deep Chronicle combat breakdown do not crash (R2W3-05-01, R2W3-07-01)
Engine.setDiplomaticStatus(w, 'US', 'CN', 'War');
const war = w.wars.find((x) => x.status === 'War');
if (war) {
  const bat = Engine.executeTacticalBattle(w, war, rng);
  check('executeTacticalBattle returns numeric troopsCommitted', Number.isFinite(bat.troopsCommitted.attacker) && Number.isFinite(bat.troopsCommitted.defender));
  const ev = w.chronicle.find((c) => c && c.isCombatReport);
  if (ev) {
    const rep = Engine.getChronicleDeepReportV220(w, ev);
    check('getChronicleDeepReportV220 renders combat breakdown without throwing or undefined', rep && rep.combatDetails && rep.perspectives?.chronicle?.paragraphs?.length > 0);
  }
}

// 4. generateSpecialChronicleReportV220(null) & dual contract (R2W4-09-01)
for (const fmt of ['NEEDS_ASSESSMENT', 'FOUNDER_SPOTLIGHT', 'GENERATION_REPORT']) {
  const rNull = Engine.generateSpecialChronicleReportV220(w, fmt, null);
  check(`generateSpecialChronicleReportV220(${fmt}, null) returns ok+entry+deepReport+perspectives`,
    rNull && rNull.ok === true && rNull.entry && rNull.deepReport &&
    rNull.perspectives?.chronicle?.paragraphs?.length > 0 &&
    rNull.perspectives?.press?.paragraphs?.length > 0 &&
    rNull.perspectives?.intel?.paragraphs?.length > 0 &&
    rNull.perspectives?.investigative?.paragraphs?.length > 0 &&
    rNull.perspectives?.intelligence?.paragraphs?.length > 0
  );
  const rUri = Engine.generateSpecialChronicleReportV220(w, fmt, 'state:US');
  check(`generateSpecialChronicleReportV220(${fmt}, 'state:US') resolves US`, rUri && rUri.ok === true && rUri.entry.stateId === 'US');
}

// 5. runMigrationPolicyReviewV230(w, null) at 480-cap (R2W4-10-04)
while (w.chronicle.length < 480) Engine.addChronicle(w, 'DIPLOMACY', 'Test filler entry', 'US');
const preSeq = w._chronSeq;
Engine.runMigrationPolicyReviewV230(w, null);
check('runMigrationPolicyReviewV230(w, null) succeeds at 480-cap without throwing', (w._chronSeq || 0) >= preSeq);

// 6. Orphan party crash guard (W4-06-01, R2W4-06-10)
const wOrph = Engine.createInitialWorld(202611718);
const orphParty = Object.values(wOrph.partyV260.parties).find((p) => p && p.stateId !== 'TH');
if (orphParty) {
  const deadStateId = orphParty.stateId;
  delete wOrph.states[deadStateId];
  orphParty.leaderId = 'NPC_DEAD_ORPHAN';
  orphParty.memberIds = [];
  const resContest = Engine.startLeadershipContestV260(wOrph, orphParty.id, 'test orphan', new Engine.SeededRNG(1));
  check('startLeadershipContestV260 dissolves orphan party safely instead of crashing', resContest && resContest.ok === false && orphParty.status === 'DISSOLVED');
  const npcFallback = Engine.generateContextualNPC(wOrph, new Engine.SeededRNG(2), { stateId: 'NON_EXISTENT_STATE' });
  check('generateContextualNPC handles missing stateId without crashing', npcFallback && npcFallback.id && npcFallback.region === 'NorthAmerica');
}

// 7. v2.7.0 tabs & benchmark async UI check (W3-06-01, W3-06-06, R2W3-01-01)
check('MAIN_TABS in ui.js includes needs, founders, nextgen', /const\s+MAIN_TABS\s*=\s*\[[^\]]*'needs'[^\]]*'founders'[^\]]*'nextgen'/.test(uiSrc));
check('index.html bottomNavMoreDrawer includes needs, founders, nextgen', htmlSrc.includes('data-bottom-nav="needs"') && htmlSrc.includes('data-bottom-nav="founders"') && htmlSrc.includes('data-bottom-nav="nextgen"'));
check('[data-chron-cat] listener hoisted out of MAIN_TABS loop', uiSrc.lastIndexOf("querySelectorAll('[data-chron-cat]')") < uiSrc.lastIndexOf('MAIN_TABS.forEach'));
check('renderBenchmarkView does not auto-run Engine.runBenchmarkSuite synchronously', !/function\s+renderBenchmarkView[\s\S]{0,200}populateBenchmarkRows/.test(uiSrc));

console.log(`\nPR-101 Regression Summary: ${pass} PASS`);
