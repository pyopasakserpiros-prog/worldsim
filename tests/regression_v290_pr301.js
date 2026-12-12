'use strict';
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const Engine = require('../src/engine.js');

let passed = 0;
function ok(cond, msg) {
  assert.strictEqual(!!cond, true, `FAIL: ${msg}`);
  passed++;
  console.log(`  PASS  ${msg}`);
}

console.log('=== PR-301 REGRESSION SUITE (STRICT NEUTRALITY & ZERO TH BIAS) ===');

const w = Engine.createInitialWorld(20260301);

// 1. Day-0 Observer Cleanliness
ok(Array.isArray(w.watchlist) && w.watchlist.length === 0, 'Day-0 watchlist is empty (no TH protagonist pins)');
ok(Array.isArray(w.watchlistItems) && w.watchlistItems.length === 0, 'Day-0 watchlistItems is empty');
ok(Array.isArray(w.trackedEntities) && w.trackedEntities.length === 0, 'Day-0 trackedEntities is empty');

// 2. playerStateId & aiSandbox neutrality
ok(w.playerStateId === null, 'world.playerStateId defaults to null (never TH)');
ok(w.aiSandbox === true && w.autonomousSandbox === true, 'aiSandbox & autonomousSandbox are always true');
ok(Engine.toggleAutonomousSandbox(w, false) === true && w.aiSandbox === true, 'toggleAutonomousSandbox keeps world 100% autonomous');

// 3. No TH +15 diplomatic shield
const thRels = Object.values(w.states.TH.relations || {});
const avgThRel = thRels.reduce((s, r) => s + (r.score || 50), 0) / Math.max(1, thRels.length);
const vnRels = Object.values(w.states.VN.relations || {});
const avgVnRel = vnRels.reduce((s, r) => s + (r.score || 50), 0) / Math.max(1, vnRels.length);
ok(Math.abs(avgThRel - avgVnRel) < 12 && avgThRel < 70, `TH average relation (${avgThRel.toFixed(1)}) matches regional peer VN (${avgVnRel.toFixed(1)}) with no flat 75 shield`);

// 4. Uniform ship/navy/airforce schema (no SHIP_TH_CHAKRI special branch)
ok(!w.ships['SHIP_TH_CHAKRI'], 'SHIP_TH_CHAKRI hardcoded branch removed');
ok(!!w.ships['SHIP_TH_FFG1'] && !!w.ships['SHIP_VN_FFG1'], 'TH and VN share uniform commissioned ship schema');

// 5. Dynamic ASEAN leaderId (Indonesia highest GDP in ASEAN, not hardcoded TH)
const asean = (w.alliances || []).find((a) => a.id === 'ALLIANCE_ASEAN');
ok(asean && asean.leaderId === 'ID', `ASEAN leaderId computed dynamically by GDP (${asean ? asean.leaderId : 'missing'})`);

// 6. Zero Day-0 TH->MM spy op & Day-0 TH special reports
const thMmSpy = (w.intelligenceOps || []).some((op) => op.sourceStateId === 'TH' && op.targetStateId === 'MM');
ok(!thMmSpy, 'Hardcoded Day-0 TH->MM intelligence op removed');
const day0ThReports = (w.chronicle || []).filter((ev) => ev.stateId === 'TH' && ev.tick === 0 && ['HISTORICAL_ANNALS', 'CABINET_MINUTES', 'METROPOLIS_PULSE'].includes(ev.category));
ok(day0ThReports.length === 0, 'Hardcoded Day-0 TH special chronicle reports removed');

// 7. Zero Actor Leak on Global Events (stateId === null)
const globalActors = Engine.resolveActorForChronicleV270(w, 'ECONOMIC', 'Global Energy Shock', null, {});
ok(Array.isArray(globalActors) && globalActors.length === 0, 'Global event (stateId===null) returns [] actors (zero TH leak)');

// 8. Edited state does NOT freeze permanently
const stTest = w.states.BR;
stTest.playerEdited = true;
stTest.warExhaustion = 40;
const preEconPress = stTest.economicPressure;
for (let d = 0; d < 20; d++) Engine.stepDay(w);
ok(stTest.economicPressure !== preEconPress, `playerEdited state continues organic evolution (${preEconPress} -> ${stTest.economicPressure})`);

// 9. Static source checks
const engSrc = fs.readFileSync(path.join(__dirname, '../src/engine.js'), 'utf8');
ok(!engSrc.includes("playerStateId = 'TH'"), 'Zero playerStateId = "TH" in engine.js');
ok(!engSrc.includes("city.id === 'CITY_TH_NKI'"), 'Zero runtime CITY_TH_NKI overrides in engine.js');
ok(!engSrc.includes("st.id === 'TH' ?"), 'Zero runtime st.id === "TH" ternaries in engine.js');
ok(!engSrc.includes("world.states.TH || world.states.US"), 'Zero world.states.TH fallback in resolveActorForChronicleV270');

// 10. TH spaceTier realistic (1, not inflated 2)
ok(w.states.TH.spaceProgram && w.states.TH.spaceProgram.spaceTier === 1, 'TH spaceTier is realistic Tier 1 (not inflated Tier 2)');

console.log(`\n=== PR-301 SUMMARY: ${passed} PASS, 0 FAIL ===`);
