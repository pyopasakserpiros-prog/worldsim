'use strict';
const assert = require('assert');
const fs = require('fs');
const Engine = require('../src/engine.js');

let passed = 0;
function check(cond, msg) {
  assert(cond, msg);
  passed++;
  console.log('  [PASS]', msg);
}

// 1. geo_data.js 4 coordinate fixes + count preservation
{
  const geoRaw = fs.readFileSync(require.resolve('../src/geo_data.js'), 'utf8');
  const win = {};
  new Function('window', geoRaw)(win);
  const g = win.W26_GEO;
  check(Object.keys(g.cityGeo).length === 474, 'geo_data.js preserves 474 cityGeo entries');
  check(Object.keys(g.campGeo).length === 121, 'geo_data.js preserves 121 campGeo entries');
  check(g.cityGeo.CITY_JP_YOK[0] === 6393 && g.cityGeo.CITY_JP_YOK[1] === 1558, 'CITY_JP_YOK fixed to [6393, 1558]');
  check(g.campGeo.CAMP_SG_MAIN[0] === 5676 && g.campGeo.CAMP_SG_MAIN[1] === 2266, 'CAMP_SG_MAIN fixed to [5676, 2266]');
  check(g.campGeo.CAMP_EU_EAST[0] === 3889 && g.campGeo.CAMP_EU_EAST[1] === 1199, 'CAMP_EU_EAST fixed to [3889, 1199]');
  check(g.campGeo.CAMP_ME_CENTRAL[0] === 4631 && g.campGeo.CAMP_ME_CENTRAL[1] === 1777, 'CAMP_ME_CENTRAL fixed to [4631, 1777]');
}

// 2. Immutable geoGroupId across custom city, occupation assimilation, unification, and new state founding
{
  const w = Engine.createInitialWorld(20260401);
  const cc = Engine.createCustomCity(w, { stateId: 'TH', name: 'Testville', x: 500, y: 260 });
  check(cc.geoGroupId === 'TH' && cc.originalOwnerId === 'TH' && cc.isOccupied === false, 'createCustomCity sets geoGroupId & occupation defaults');

  // Simulate occupation -> 100% assimilation
  const cOcc = Object.values(w.cities).find((c) => c.stateId === 'SG' && !c.isCapital) || Object.values(w.cities).find((c) => c.stateId === 'SG');
  const origGeo = cOcc.geoGroupId;
  cOcc.stateId = 'TH';
  cOcc.originalOwnerId = 'SG';
  cOcc.isOccupied = true;
  cOcc.assimilation = 99.95;
  Engine.syncCityIndex(w);
  Engine.runOccupationTick(w, new Engine.SeededRNG(1));
  check(cOcc.isOccupied === false && cOcc.originalOwnerId === 'TH' && cOcc.geoGroupId === origGeo, 'runOccupationTick assimilation preserves immutable geoGroupId');
}

// 3. executeStateUnification: 25-subsystem cleanup, debt merge, shortName cap, war/exile guards
{
  const w = Engine.createInitialWorld(20260402);
  Engine.ensureGlobalFinanceAndCurrencyV210(w);
  Engine.ensureWorldSystemsV230(w);
  Engine.ensureLifePathStateV270(w);
  Engine.ensurePartiesV260(w);
  Engine.ensureKinV250(w);

  // Guard: cannot unify states at war
  Engine.setDiplomaticStatus(w, 'US', 'RU', 'War');
  const warUni = Engine.executeStateUnification(w, 'US', 'RU');
  check(!warUni.ok, 'executeStateUnification rejects unifying states at war');

  // Seed dangling refs on SG before unifying TH + SG
  const debtBefore = (w.states.TH.sovereignDebt.totalDebtB || 0) + (w.states.SG.sovereignDebt.totalDebtB || 0);
  w.youthV270.push({ id: 'Y_TEST_SG', stateId: 'SG', age: 17 });
  w.chronicle.push({ id: 'EV_TEST_SG', stateId: 'SG', secondStateId: 'US', text: 'test' });
  w.tradeWarV230.measures.push({ id: 'TW_TEST_SG', imposerId: 'US', targetId: 'SG', status: 'ACTIVE', level: 3 });
  w.reparations.push({ id: 'REP_TEST_SG', payerId: 'SG', payeeId: 'US', remainingB: 5 });

  const uniRes = Engine.executeStateUnification(w, 'TH', 'SG');
  check(uniRes.ok === true, 'executeStateUnification succeeds for peaceful partners TH + SG');
  check(!w.states.SG, 'Unification deletes absorbed state SG');
  check(Math.abs(w.states.TH.sovereignDebt.totalDebtB - debtBefore) < 0.5, 'Unification conserves sovereignDebt totalDebtB');
  check(w.youthV270.find((y) => y.id === 'Y_TEST_SG').stateId === 'TH', 'Unification remaps youthV270 stateId');
  check(w.chronicle.find((e) => e.id === 'EV_TEST_SG').stateId === 'TH', 'Unification remaps chronicle stateId (Test [11])');
  check(w.tradeWarV230.measures.find((m) => m.id === 'TW_TEST_SG').status === 'ARCHIVED', 'Unification archives tradeWar measures referencing SG');
  check(!w.reparations.some((r) => r.payerId === 'SG'), 'Unification cleans reparations referencing SG');
  const sgCities = ['CITY_SG_SIN', 'CITY_SG_JUR', 'CITY_SG_CHG', 'CITY_SG_WDL'].map((id) => w.cities[id]).filter(Boolean);
  check(sgCities.length === 4 && sgCities.every((c) => c.stateId === 'TH' && c.geoGroupId === 'SG'), 'Unification preserves geoGroupId on absorbed cities');
}

// 4. triggerNPCFoundNewState: collision-free ST_ IDs & full state init
{
  const w = Engine.createInitialWorld(20260403);
  const founder = Object.values(w.npcs).find((n) => n.alive && n.stateId === 'US' && n.positionId !== 'HEAD_OF_STATE');
  w.nextId = 999;
  const f1 = Engine.triggerNPCFoundNewState(w, founder);
  check(f1.ok && f1.newState.id === 'ST_1000', `triggerNPCFoundNewState avoids % 1000 wrap (${f1.newState && f1.newState.id})`);
  check(!!f1.newState.sovereignDebt && !!f1.newState.centralBank && !!f1.newState.needsV270, 'triggerNPCFoundNewState initializes full state sub-objects');

  // absorbRebelState cleans up all refs
  const abs = Engine.absorbRebelState(w, f1.newState.id, 'US', 'test');
  check(abs.ok && !w.states[f1.newState.id], 'absorbRebelState removes rebel state cleanly');
}

// 5. executeClusterIndependenceV250: debt conservation + 0-city parent handling
{
  const w = Engine.createInitialWorld(20260404);
  Engine.ensureGlobalFinanceAndCurrencyV210(w);
  const sgCities = Object.values(w.cities).filter((c) => c.stateId === 'SG');
  const sgDebtBefore = w.states.SG.sovereignDebt.totalDebtB;
  const mov = { id: 'MOV_TEST_SG', name: 'SG Separatists', stateId: 'SG', cityIds: sgCities.map((c) => c.id), strength: 90, fighters: 3000, _forceNewState: true };
  const ind = Engine.executeClusterIndependenceV250(w, mov, false, new Engine.SeededRNG(4));
  check(ind.ok && ind.newState, 'executeClusterIndependenceV250 creates new state');
  const debtAfter = (w.states.SG.sovereignDebt.totalDebtB || 0) + (ind.newState.sovereignDebt.totalDebtB || 0);
  check(Math.abs(debtAfter - sgDebtBefore) < 0.5, 'executeClusterIndependenceV250 conserves sovereignDebt');
  check(w.states.SG.isExiled === true, '0-city parent state transitions cleanly to exile');
}

// 6. handleTotalConquest & restoreExiledState party status preservation
{
  const w = Engine.createInitialWorld(20260405);
  Engine.ensurePartiesV260(w);
  const target = w.states.SG;
  const conq = w.states.US;
  Object.values(w.cities).forEach((c) => {
    if (c.stateId === 'SG') { c.stateId = 'US'; c.originalOwnerId = 'SG'; c.isOccupied = true; }
  });
  Engine.handleTotalConquest(w, target, conq, null);
  const sgParties = Object.values(w.partyV260.parties).filter((p) => p.stateId === 'SG');
  check(sgParties.length > 0 && sgParties.every((p) => p.status === 'EXILE'), 'handleTotalConquest marks parties EXILE');
  const cap = Object.values(w.cities).find((c) => c.originalOwnerId === 'SG');
  cap.stateId = 'SG'; cap.isOccupied = false;
  Engine.restoreExiledState(w, 'SG', cap.id, 'liberation');
  check(sgParties.some((p) => p.status !== 'EXILE'), 'restoreExiledState restores party statuses from preExileStatus');
}

// 7. runTradeWarLightCycleV230 orphan archive
{
  const w = Engine.createInitialWorld(20260406);
  Engine.ensureWorldSystemsV230(w);
  w.tradeWarV230.measures.push({ id: 'TW_ORPHAN', imposerId: 'GHOST_STATE', targetId: 'US', status: 'ACTIVE', level: 3 });
  Engine.runTradeWarLightCycleV230(w, new Engine.SeededRNG(1));
  check(w.tradeWarV230.measures.find((m) => m.id === 'TW_ORPHAN').status === 'ARCHIVED', 'runTradeWarLightCycleV230 archives orphan measures');
}

console.log(`=== PR-204 ALL ${passed} CHECKS PASSED ===`);
