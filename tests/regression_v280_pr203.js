'use strict';

const assert = require('assert');
const Engine = require('../src/engine.js');

let passed = 0;
function check(cond, msg) {
  assert(cond, msg);
  passed++;
  console.log(`  [PASS] ${msg}`);
}

console.log('=== PR-203 Regression Tests: Politics, Elections, Coups, Regional/Parties & Courts ===');

// 1. Coups, Exile & _inTick160 depth lock
{
  const w = Engine.createInitialWorld(202611717);
  Engine.stepDay(w);
  check(w._inTick160 === false, '_inTick160 resets cleanly to false after stepDay');

  const br = w.states['BR'];
  br.stability = 30;
  br.approval = 25;
  const gen = Object.values(w.npcs).find((n) => n.stateId === 'BR' && n.alive && !n.retired && n.track === 'military' && n.id !== br.positions.HEAD_OF_STATE);
  gen.authority = 95;
  const coupRes = Engine.triggerMilitaryCoup(w, gen);
  check(coupRes.ok && coupRes.success, 'Military coup succeeds under crisis');
  check(br.stability >= 20 && br.stability < 30, `Post-coup stability drops cleanly without 45 floor (${br.stability})`);
  check(br.regimeCategory === 'Military_Junta', 'Coup syncs regimeCategory to Military_Junta');

  const rest = Engine.restorePoliticalExile(w, br);
  check(rest.ok && br.regimeCategory !== 'Military_Junta', `restorePoliticalExile restores preCoupRegimeCategory (${br.regimeCategory})`);
}

// 2. Macro & War accountability in Election Raw Support
{
  const w = Engine.createInitialWorld(202611717);
  const us = w.states['US'];
  const parties = Engine.getActivePartiesOfStateV260(w, 'US', false);
  const ruling = parties.find((p) => p.status === 'RULING');
  const s0 = Engine.computePartyRawSupportForElectionV260(w, us, ruling, parties);
  us.warExhaustion = 70;
  us.centralBank.inflationPct = 14;
  const s1 = Engine.computePartyRawSupportForElectionV260(w, us, ruling, parties);
  check(s1 < s0, `War exhaustion + high inflation reduce incumbent election support (${s1} < ${s0})`);
}

// 3. Regional Parliaments & Governors (W2-03)
{
  const w = Engine.createInitialWorld(202611717);
  const bkk = w.cities['CITY_TH_BKK'];
  bkk.isOccupied = true;
  const occRes = Engine.holdGubernatorialElectionV210(w, 'CITY_TH_BKK');
  check(!occRes.ok, 'holdGubernatorialElectionV210 blocks occupied cities');
  bkk.isOccupied = false;

  const t0 = bkk.troops || 0;
  const polRes1 = Engine.setRegionalAutonomyPolicyV210(w, 'CITY_TH_BKK', 'GARRISON_SECURITY');
  check(polRes1.ok && (bkk.troops || 0) === t0, 'GARRISON_SECURITY does NOT spawn free troops');
  const polRes2 = Engine.setRegionalAutonomyPolicyV210(w, 'CITY_TH_BKK', 'TECH_FREE_ZONE');
  check(!polRes2.ok, 'setRegionalAutonomyPolicyV210 enforces 180-tick cooldown');
}

// 4. Legislation cooldown & sponsor wrapper (W2-04)
{
  const w = Engine.createInitialWorld(202611717);
  const e1 = Engine.enactLegislationBillV230(w, 'US', 'LAW_NATIONALIZE_RARE_EARTH_ENERGY', null, { force: true });
  check(e1.ok, 'First structural law enactment succeeds');
  const p2 = Engine.proposeLegislationBillV230(w, 'US', 'LAW_NATIONALIZE_RARE_EARTH_ENERGY');
  check(!p2.ok, 'Permanent structural law cannot be re-proposed without force');
  const autoP = Engine.proposeLegislationBillV230(w, 'US', null);
  check(autoP.ok && autoP.bill, 'proposeLegislationBillV230(w, sid, null) auto-picks eligible law (Test D22 compat)');

  const corpP = Engine.proposeLegislationBillV230(w, 'US', 'LAW_CORPORATE_DEREGULATION_SEZ');
  check(corpP.ok && corpP.bill && /กลุ่มทุน/.test(corpP.bill.sponsorLabel || ''), `Corporate bill resolves real corporate sponsor (${corpP.bill?.sponsorLabel})`);
}

// 5. Courts & Scandals (R2W2-09)
{
  const w = Engine.createInitialWorld(202611717);
  const vRul = Engine.rollVerdictV240({ evidence: 65, outrage: 60, judiciaryCaptureIndex: 80, isRulingParty: true });
  const vOpp = Engine.rollVerdictV240({ evidence: 65, outrage: 60, judiciaryCaptureIndex: 80, isRulingParty: false });
  check(vRul.guiltScore < vOpp.guiltScore, `Judiciary capture reduces guiltScore for ruling party (${vRul.guiltScore} < ${vOpp.guiltScore})`);
}

// 6. Parties: 6 passive links, EXILE filter, voteShare=100, Hamilton seats, Global noun (W2-05)
{
  const w = Engine.createInitialWorld(202611717);
  const p0 = Object.values(w.partyV260.parties)[0];
  const coh0 = p0.cohesion;
  const linkRes = Engine.applyLinkPartyHouseV260(w);
  check(linkRes.count >= 1 && p0.cohesion === coh0, 'applyLinkPartyHouseV260 passive scan does not artificially pump parties[0]');

  const usParties = Engine.getActivePartiesOfStateV260(w, 'US', false);
  const opp = usParties.find((p) => p.status === 'OPPOSITION');
  opp.status = 'EXILE';
  w.partyV260._cacheVer = (w.partyV260._cacheVer || 0) + 1;
  const afterExile = Engine.getActivePartiesOfStateV260(w, 'US', false);
  check(!afterExile.some((p) => p.id === opp.id), 'getActivePartiesOfStateV260 excludes EXILE parties');

  const opp2 = afterExile.find((p) => p.status === 'OPPOSITION');
  Engine.banPartyV260(w, opp2.id);
  const legalSum = Engine.getActivePartiesOfStateV260(w, 'US', false).reduce((s, p) => s + (p.voteShare || 0), 0);
  check(Math.abs(legalSum - 100) < 0.1, `banPartyV260 normalizes legal voteShare sum to 100 (${legalSum})`);

  const totalSeats = w.states['US'].parliament.totalSeats;
  const seatSum = Engine.getActivePartiesOfStateV260(w, 'US', false).reduce((s, p) => s + (p.seats || 0), 0);
  check(seatSum === totalSeats, `syncLegacyParliamentV260 Hamilton scaling sums to exact totalSeats (${seatSum} === ${totalSeats})`);
  check(Array.isArray(Engine.PARTY_REGIONAL_NOUNS_V260.Global) && Engine.PARTY_REGIONAL_NOUNS_V260.Global.length > 0, 'PARTY_REGIONAL_NOUNS_V260.Global exists');
}

console.log(`=== PR-203 ALL ${passed} CHECKS PASSED ===`);
