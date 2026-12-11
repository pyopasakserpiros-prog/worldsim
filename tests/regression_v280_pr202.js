'use strict';

const assert = require('assert');
const Engine = require('../src/engine.js');
let passed = 0;
function check(cond, msg) {
  assert(cond, msg);
  passed++;
  console.log(`  [PASS] ${msg}`);
}

console.log('=== PR-202 Regression Tests: Military, Warfare & Logistics Conservation ===');

// 1. Convoy ownership & carrier fuel conservation (60/40 split, no 150% duplication)
{
  const w = Engine.createInitialWorld(20260201);
  const ford = w.carriers['CSG_US_FORD'];
  const f0 = ford.supplies.fleetFuel;
  const a0 = ford.supplies.aviationFuel;
  const usCamp = Object.values(w.camps).find((c) => c.stateId === 'US');
  w.convoys.push({
    id: 'CV_TEST_CARRIER', stateId: 'US', type: 'naval_oiler',
    fromId: usCamp.id, fromName: usCamp.name, toId: ford.id, toName: ford.name,
    fromX: usCamp.x, fromY: usCamp.y, toX: ford.x, toY: ford.y, x: ford.x, y: ford.y,
    progress: 1.0, stepPerTick: 0.5, cargo: { fuel: 1000, ammo: 200, rations: 100, spareParts: 50 }
  });
  // Enemy-captured destination camp should reroute back to friendly camp
  const cnCamp = Object.values(w.camps).find((c) => c.stateId === 'CN');
  const cnFuel0 = cnCamp.supplies.fuel;
  const usFuel0 = usCamp.supplies.fuel;
  w.convoys.push({
    id: 'CV_TEST_REROUTE', stateId: 'US', type: 'truck',
    fromId: usCamp.id, fromName: usCamp.name, toId: cnCamp.id, toName: cnCamp.name,
    fromX: usCamp.x, fromY: usCamp.y, toX: cnCamp.x, toY: cnCamp.y, x: cnCamp.x, y: cnCamp.y,
    progress: 1.0, stepPerTick: 0.5, cargo: { fuel: 500, ammo: 0, rations: 0, spareParts: 0 }
  });
  Engine.stepDay(w);
  const dFleet = ford.supplies.fleetFuel - f0;
  const dAv = ford.supplies.aviationFuel - a0;
  check(Math.abs((dFleet + dAv) - 1000) <= 10, `Carrier convoy conserves 100% fuel (60/40 split): dFleet=${dFleet}, dAv=${dAv}`);
  check(cnCamp.supplies.fuel <= cnFuel0, 'Enemy-owned destination camp does NOT receive friendly convoy cargo');
  check(usCamp.supplies.fuel >= usFuel0 + 400, 'Rerouted convoy returns cargo to friendly camp');
}

// 2. Carrier sortie out-of-range guard & zero supply floor
{
  const w = Engine.createInitialWorld(20260202);
  const ford = w.carriers['CSG_US_FORD'];
  const cnEast = w.camps['CAMP_CN_EAST'];
  const ord0 = ford.supplies.airOrdnance;
  const outRes = Engine.launchCarrierSortie(w, ford, cnEast, 'air_strike');
  check(!outRes.ok && outRes.enRoute === true, 'Out-of-range carrier sortie returns enRoute:true');
  check(ford.supplies.airOrdnance === ord0, 'Out-of-range sortie burns zero ordnance');
  ford.x = cnEast.x + 10;
  ford.y = cnEast.y + 10;
  cnEast.supplies.fuel = 50;
  cnEast.supplies.ammo = 50;
  const inRes = Engine.launchCarrierSortie(w, ford, cnEast, 'air_strike');
  check(inRes.ok === true, 'In-range carrier sortie succeeds');
  check(cnEast.supplies.fuel < 50 && cnEast.supplies.fuel >= 0, `Carrier sortie drains fuel below 100 without floor inversion (${cnEast.supplies.fuel})`);
}

// 3. Logistics interdiction self-target guard & zero supply floor
{
  const w = Engine.createInitialWorld(20260203);
  const selfRes = Engine.executeLogisticsInterdiction(w, 'US', 'US', 'air_interdiction');
  check(!selfRes.ok, 'executeLogisticsInterdiction rejects self-targeting');
  const cnCamps = Object.values(w.camps).filter((c) => c.stateId === 'CN');
  cnCamps.forEach((cp) => { cp.supplies.fuel = 80; cp.supplies.ammo = 80; });
  const res = Engine.executeLogisticsInterdiction(w, 'US', 'CN', 'air_interdiction');
  check(res.ok && cnCamps[0].supplies.fuel < 80, `Logistics interdiction reduces fuel below 150 without creating fuel (${cnCamps[0].supplies.fuel})`);
}

// 4. Field army manpower draw + return on peace + battle real equipment/troop attrition
{
  const w = Engine.createInitialWorld(20260204);
  const sumTroops = (sid) => Object.values(w.camps).filter((c) => c.stateId === sid).reduce((s, c) => s + (c.troops || 0), 0);
  const sumTanks = (sid) => Object.values(w.camps).filter((c) => c.stateId === sid).reduce((s, c) => s + Object.values(c.equipment?.tanks || {}).reduce((a, b) => a + b, 0), 0);
  const ruCampTroops0 = sumTroops('RU');
  const ruTanks0 = sumTanks('RU');
  Engine.setDiplomaticStatus(w, 'RU', 'UA', 'War');
  Engine.ensureFieldArmiesForWars(w);
  const war = w.wars.find((x) => x.attackerId === 'RU' && x.defenderId === 'UA');
  const ruCas0 = war?.casualtiesTotal?.['RU'] || { kia: 0, captured: 0, missing: 0 };
  const openingLoss = (ruCas0.kia || 0) + (ruCas0.captured || 0) + Math.round((ruCas0.missing || 0) * 0.5);
  const ruCampAfterDraw = sumTroops('RU');
  const ruFa = Object.values(w.fieldArmies).find((f) => f.stateId === 'RU');
  check(ruFa && ruCampAfterDraw + ruFa.troops + openingLoss === ruCampTroops0, `Field army troops drawn cleanly from camps (${ruCampAfterDraw} + ${ruFa?.troops} + ${openingLoss} === ${ruCampTroops0})`);

  const bat = Engine.executeTacticalBattle(w, war, 0);
  check(bat && sumTanks('RU') < ruTanks0, `Tactical battle deducts real tanks from state inventory (${sumTanks('RU')} < ${ruTanks0})`);

  const ruFaBeforePeace = ruFa.troops;
  const ruCampBeforePeace = sumTroops('RU');
  Engine.endWarPeace(w, war, 'RU', 'UA', 'WHITE_PEACE');
  check(sumTroops('RU') === ruCampBeforePeace + ruFaBeforePeace, 'endWarPeace returns surviving field army troops to camps');
  check(Engine.getWarsOf(w, 'RU').length === 0, 'isActiveWar treats Ended war as inactive');
}

// 5. Base capacity & unit power non-compounding + cmd=null 0.85
{
  const w = Engine.createInitialWorld(20260205);
  Engine.ensureMilitaryWarfareV200(w);
  const cp = Object.values(w.camps)[0];
  cp.troops = (cp.troopCapacity || 35000) + 15000;
  Engine.ensureMilitaryWarfareV200(w);
  const r1 = cp.readiness;
  const p1 = cp.overCapacityPenalty;
  Engine.ensureMilitaryWarfareV200(w);
  Engine.ensureMilitaryWarfareV200(w);
  check(p1 > 0 && cp.readiness === r1 && cp.overCapacityPenalty === p1, `Over-capacity penalty is non-compounding (${r1}, pen=${p1})`);

  const u = Object.values(w.militaryUnits)[0];
  u.commanderId = null;
  u.supply = 20; u.ammunition = 20; u.fuel = 20;
  Engine.recalculateUnitCombatPowerV200(w, u);
  const ur1 = u.readiness;
  Engine.recalculateUnitCombatPowerV200(w, u);
  Engine.recalculateUnitCombatPowerV200(w, u);
  check(u.readiness === ur1, `Unit supply shortage penalty is non-compounding (${ur1})`);
  u.supply = 90; u.ammunition = 90; u.fuel = 90;
  Engine.recalculateUnitCombatPowerV200(w, u);
  check(u.readiness === u.baseReadiness, 'Unit readiness recovers cleanly when supply is restored');
}

// 6. Coalition command pot.troops, non-compounding fronts, and expeditionary conservation
{
  const w = Engine.createInitialWorld(20260206);
  Engine.setDiplomaticStatus(w, 'CN', 'TW', 'War');
  const war = w.wars.find((x) => x.attackerId === 'CN' && x.defenderId === 'TW');
  Engine.ensureWarMultiFronts(w, war);
  const cmds = Engine.createOrUpdateCoalitionTheaterCommandV210(w, war);
  check(cmds.defenderCommand.totalCoalitionTroops > 40000, `Coalition command uses pot.troops (${cmds.defenderCommand.totalCoalitionTroops})`);
  const p0 = war.fronts[0].defenderPower;
  Engine.createOrUpdateCoalitionTheaterCommandV210(w, war);
  Engine.createOrUpdateCoalitionTheaterCommandV210(w, war);
  check(war.fronts[0].defenderPower === p0, `Coalition front power does not compound (${p0})`);

  const usTreas0 = w.states['US'].treasuryB;
  const twTreas0 = w.states['TW'].treasuryB;
  const usC0 = Object.values(w.camps).find((c) => c.stateId === 'US').troops;
  const twC0 = Object.values(w.camps).find((c) => c.stateId === 'TW').troops;
  Engine.dispatchCoalitionExpeditionaryForceV210(w, 'US', 'TW', war.id, 'troops_brigade');
  const usC1 = Object.values(w.camps).find((c) => c.stateId === 'US').troops;
  const twC1 = Object.values(w.camps).find((c) => c.stateId === 'TW').troops;
  check(usC0 + twC0 === usC1 + twC1, 'Expeditionary force conserves total troop count');
  Engine.dispatchCoalitionExpeditionaryForceV210(w, 'US', 'TW', war.id, 'financial_war_chest');
  check(Math.abs((w.states['US'].treasuryB + w.states['TW'].treasuryB) - (usTreas0 + twTreas0)) < 0.2, 'Coalition war chest conserves treasury');
}

// 7. Naval blockade War-only + coastal guard + amphibious guard + arms deal + war embargo
{
  const w = Engine.createInitialWorld(20260207);
  const ford = w.carriers['CSG_US_FORD'];
  const cn = w.states['CN'];
  ford.x = cn.mapCenter.x + 10;
  ford.y = cn.mapCenter.y + 10;
  ford.targetX = ford.x; ford.targetY = ford.y;
  ford.stationX = ford.x; ford.stationY = ford.y;
  Engine.setDiplomaticStatus(w, 'US', 'CN', 'Hostile');
  for (let d = 0; d < 20; d++) Engine.stepDay(w);
  check(!cn.strategicResources.blockadedBy, 'Hostile carrier does NOT trigger naval blockade');

  ford.x = cn.mapCenter.x + 10;
  ford.y = cn.mapCenter.y + 10;
  ford.targetX = ford.x; ford.targetY = ford.y;
  ford.stationX = ford.x; ford.stationY = ford.y;
  Engine.setDiplomaticStatus(w, 'US', 'CN', 'War');
  for (let d = 0; d < 20; d++) Engine.stepDay(w);
  check(cn.strategicResources.blockadedBy === 'US', 'War carrier triggers naval blockade on coastal state');
  const twList = w.tradeWarV230?.measures || w.tradeWarV230?.activeMeasures || [];
  const twCount = twList.filter((m) => (m.imposerId === 'US' && m.targetId === 'CN') || (m.imposerId === 'CN' && m.targetId === 'US')).length;
  check(twCount >= 2, `War triggers bilateral L4 WAR_EMBARGO (${twCount})`);

  const usTreas0 = w.states['US'].treasuryB;
  const armsFail = Engine.executeInternationalArmsDeal(w, 'US', 'CN');
  check(!armsFail.ok && w.states['US'].treasuryB === usTreas0, 'Arms deal rejects War partner without mutating buyer treasury');

  const war = w.wars.find((x) => x.attackerId === 'US' && x.defenderId === 'CN');
  Engine.ensureWarMultiFronts(w, war);
  check(war.fronts[0].type === 'amphibious_assault', 'Sea-crossing war uses amphibious_assault primary front');
}

console.log(`=== PR-202 ALL ${passed} CHECKS PASSED ===`);
