// Targeted Regression Tests for Phase 1 PR-102 (v2.7.2)
'use strict';

const fs = require('fs');
const path = require('path');
const Engine = require('../src/engine.js');

const ROOT = path.resolve(__dirname, '..');
const uiSrc = fs.readFileSync(path.join(ROOT, 'src/ui.js'), 'utf8');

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

console.log('=== PR-102 REGRESSION SUITE ===');

// 1. getStateSummaryMetrics called 20x on Tick 1 does not inflate militaryPowerScore (R2W4-10-01)
const w = Engine.createInitialWorld(202611717);
const rng = new Engine.SeededRNG(202611717);
Engine.stepDay(w, rng);
const firstScore = Engine.getStateSummaryMetrics(w, 'US').militaryPowerScore;
let maxScore = firstScore;
let minScore = firstScore;
for (let i = 0; i < 20; i++) {
  const s = Engine.getStateSummaryMetrics(w, 'US').militaryPowerScore;
  if (s > maxScore) maxScore = s;
  if (s < minScore) minScore = s;
}
check('getStateSummaryMetrics(US) x20 returns identical militaryPowerScore (0 nuclear inflation)', firstScore === maxScore && firstScore === minScore, `${minScore}..${maxScore}`);

// 2. calculateStateCombatPotential does not mutate state (R2W4-10)
const stSnap = JSON.stringify(w.states.US);
Engine.calculateStateCombatPotential(w, 'US');
check('calculateStateCombatPotential(US) causes 0 mutations to state', JSON.stringify(w.states.US) === stSnap);

// 3. decideLifePathV270 with { silent: true, readOnly: true } across all 60 Heads of State causes 0 mutations (R2W3-03-01)
const hosNpcs = Object.values(w.states).map((s) => w.npcs[s.positions?.HEAD_OF_STATE]).filter(Boolean);
const preWorldSnap = JSON.stringify({
  hosPos: hosNpcs.map((n) => n.positionId),
  hosLp: hosNpcs.map((n) => n.lifePathV270 || null),
  compLen: w.companies.length,
  ledgerLen: w.actionLedgerV270.length
});
hosNpcs.forEach((n) => {
  const preview = Engine.decideLifePathV270(w, n, null, { silent: true, readOnly: true });
  check(`readOnly decideLifePathV270 returns preview for ${n.id}`, preview && preview.choice && Array.isArray(preview.reasonsTh));
});
const postWorldSnap = JSON.stringify({
  hosPos: hosNpcs.map((n) => n.positionId),
  hosLp: hosNpcs.map((n) => n.lifePathV270 || null),
  compLen: w.companies.length,
  ledgerLen: w.actionLedgerV270.length
});
check('readOnly decideLifePathV270 across all Heads of State causes 0 mutations', preWorldSnap === postWorldSnap);

// Legacy { stage: 'EDUCATION', silent: true } still works for [V2.7.0 #11]
const dummy = { id: 'TEST_YOUTH_1', age: 18, stateId: 'US', traits: { intelligence: 80, ambition: 75, aggression: 40, caution: 60, integrity: 70, charisma: 65, ideology: 'Reformist' } };
const eduRes = Engine.decideLifePathV270(w, dummy, new Engine.SeededRNG(99), { stage: 'EDUCATION', silent: true });
check('Legacy decideLifePathV270({ stage: EDUCATION, silent: true }) still populates lifePathV270', eduRes && eduRes.choice && dummy.lifePathV270?.choice === eduRes.choice);

// 4. UI render paths do not call mutators or inject SYN_* (R2W3-04-02, R2W3-09-01, R2W3-09-03)
check('ui.js no longer calls Engine.enrichCompaniesConnectionV200', !uiSrc.includes('Engine.enrichCompaniesConnectionV200'));
check('ui.js no longer calls Engine.ensureWarCampaignsAndBattles', !uiSrc.includes('Engine.ensureWarCampaignsAndBattles'));
check('ui.js no longer calls Engine.ensureWarMultiFrontsV200', !uiSrc.includes('Engine.ensureWarMultiFrontsV200'));
check('ui.js no longer calls Engine.ensureCoalitionTheaterCommandsV210', !uiSrc.includes('Engine.ensureCoalitionTheaterCommandsV210'));
check('ui.js no longer calls world.chronicle.unshift(synEv)', !uiSrc.includes('world.chronicle.unshift(synEv)'));
check('ui.js renderNpcProfileTabsV270 passes readOnly: true', /decideLifePathV270\(world,\s*n,\s*null,\s*\{\s*silent:\s*true,\s*readOnly:\s*true\s*\}\)/.test(uiSrc));
check('openChronicleDeepReportModalV220 supports _ephemeral objects', uiSrc.includes('isEphemeral') && uiSrc.includes('modalSource'));

console.log(`\nPR-102 Regression Summary: ${pass} PASS`);
