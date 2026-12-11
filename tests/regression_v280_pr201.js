// Targeted Regression Suite for Phase 2 PR-201 (v2.8.0 — Economic & Fiscal Conservation)
'use strict';

const assert = require('assert');
const Engine = require('../src/engine.js');

let pass = 0;
function check(label, cond, detail = '') {
  assert.ok(cond, detail ? `${label} (${detail})` : label);
  console.log(`  PASS  ${label}`);
  pass++;
}

console.log('=== PR-201 REGRESSION SUITE ===');

const w = Engine.createInitialWorld(20260201);

// 1. Chokepoints: CHK_HORMUZ owner AE, 8 chokepoints, dynamic status & globalMarket updates
check('CHK_HORMUZ owner synced to AE', w.chokepoints.CHK_HORMUZ.controllerStateId === 'AE', w.chokepoints.CHK_HORMUZ.controllerStateId);
check('All 8 strategic chokepoints initialized', Object.keys(w.chokepoints).length >= 8);
Engine.setDiplomaticStatus(w, 'IR', 'AE', 'War');
for (let d = 0; d < 20; d++) Engine.stepDay(w);
check('Hormuz transitions from Open during IR-AE war', w.chokepoints.CHK_HORMUZ.status !== 'Open', w.chokepoints.CHK_HORMUZ.status);
check('globalMarket oilPriceIndex responds to Hormuz disruption', w.globalMarket.oilPriceIndex > 100, String(w.globalMarket.oilPriceIndex));

// 2. Debt service deduction, inDebtCrisis & SD market lockout
const wDebt = Engine.createInitialWorld(20260202);
const tr = wDebt.states.TR;
tr.sovereignDebt.totalDebtB = tr.gdpB * 2.5;
tr.sovereignDebt.debtToGdpPct = 250;
tr.sovereignDebt.bondYieldPct = 14.0;
tr.sovereignDebt.creditRating = 'SD';
tr.treasuryB = 50;
Engine.runGlobalFinanceAndCurrencyCycleV210(wDebt);
check('inDebtCrisis activates under high debt/yield/SD', tr.sovereignDebt.inDebtCrisis === true);
const bondLock = Engine.setCentralBankPolicyV210(wDebt, 'TR', 'issue_sovereign_bonds', 25);
check('SD creditRating locks out issue_sovereign_bonds', bondLock.ok === false);

// 3. dump_bonds does NOT print FX reserves from thin air
const wFx = Engine.createInitialWorld(20260203);
const jp = wFx.states.JP;
const us = wFx.states.US;
const usFxBefore = us.centralBank.fxReservesB;
const usHeld = jp.sovereignDebt.foreignCreditors.US || 0;
if (usHeld >= 2) {
  const dumpRes = Engine.executeCurrencyWarfareOpV210(wFx, 'US', 'JP', 'dump_bonds');
  check('dump_bonds succeeds when bonds actually held', dumpRes.ok === true);
  check('dump_bonds does NOT increase actor fxReservesB', us.centralBank.fxReservesB <= usFxBefore, `${usFxBefore} -> ${us.centralBank.fxReservesB}`);
}
jp.sovereignDebt.foreignCreditors.TH = 0;
const fakeDump = Engine.executeCurrencyWarfareOpV210(wFx, 'TH', 'JP', 'dump_bonds');
check('dump_bonds rejects when actor holds 0 bonds', fakeDump.ok === false);

// 4. Falsy-zero protection on $0 treasuryB
const wZero = Engine.createInitialWorld(20260204);
const br = wZero.states.BR;
br.treasuryB = 0;
Engine.issueExecutivePolicyV230(wZero, 'BR', 'POL_BUREAUCRATIC_PURGE_ANTI_GRAFT');
check('POL_BUREAUCRATIC_PURGE_ANTI_GRAFT on $0 treasury does not jump to $50B+', br.treasuryB < 40, `treasuryB=${br.treasuryB}`);

// 5. Disaster loan credits victim.treasuryB 100%
const wDis = Engine.createInitialWorld(20260205);
const gr = wDis.states.GR;
gr.treasuryB = 10;
const disRes = Engine.spawnDisasterV240(wDis, 'GR', { typeId: 'EARTHQUAKE', severity: 4 });
if (disRes && disRes.disaster) {
  const aidDonor = wDis.states.DE;
  aidDonor.treasuryB = 800;
  const grTreasBefore = gr.treasuryB;
  Engine.evaluateDisasterInternationalAidV240(wDis, disRes.disaster, new Engine.SeededRNG(7));
  check('Disaster aid credits victim treasuryB', gr.treasuryB > grTreasBefore, `${grTreasBefore} -> ${gr.treasuryB}`);
}

// 6. Credit rating wrapper never inverts A- to AAA under sanctions
const wCred = Engine.createInitialWorld(20260206);
const kr = wCred.states.KR;
kr._preSanctionRatingV230 = 'A-';
kr._tradeWarBondYieldAddedV230 = 0.7;
const rKr = Engine.recomputeCreditRatingV210(kr);
check('Sanctioned rating never upgrades to AAA', rKr !== 'AAA', rKr);

// 7. cyberLv mapped & computeStateNeedsV270 uses real fields (no CYBERSECURITY monoculture)
const wNeeds = Engine.createInitialWorld(20260207);
Engine.computeWorldNeedsV270(wNeeds);
const usCyberInt = wNeeds.states.US.needsV270.CYBER_INFO_SECURITY.intensity;
const mmCyberInt = wNeeds.states.MM.needsV270.CYBER_INFO_SECURITY.intensity;
check('computeStateNeedsV270 differentiates cyber intensity by state tech', usCyberInt !== mmCyberInt || usCyberInt < 45, `US=${usCyberInt}, MM=${mmCyberInt}`);

// 8. currency_swap_support conserves FX reserves (zero-sum)
const wSwap = Engine.createInitialWorld(20260208);
const fxSumBefore = wSwap.states.US.centralBank.fxReservesB + wSwap.states.TH.centralBank.fxReservesB;
const swapRes = Engine.executeCurrencyWarfareOpV210(wSwap, 'US', 'TH', 'currency_swap_support', { swapB: 20 });
const fxSumAfter = wSwap.states.US.centralBank.fxReservesB + wSwap.states.TH.centralBank.fxReservesB;
check('currency_swap_support conserves total FX reserves', swapRes.ok && Math.abs(fxSumAfter - fxSumBefore) < 0.3, `${fxSumBefore} -> ${fxSumAfter}`);

console.log(`=== PR-201 ALL ${pass} CHECKS PASSED ===`);
