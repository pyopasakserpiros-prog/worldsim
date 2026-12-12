/**
 * WORLD 2026 v3.2.0 — Wave 3 Regression Test Suite
 * Domestic Politics, Parties (07_), Coups, Kinship (NEPOTISTIC), Scandals,
 * Assassination Survivor Trauma, Hostage Crises, Referendums & Protests
 */
'use strict';

const Engine = require('../src/engine.js');

let passed = 0;
let failed = 0;

function check(label, cond, detail = '') {
  if (cond) {
    passed++;
    console.log(`  ✔ ${label}${detail ? ` (${detail})` : ''}`);
  } else {
    failed++;
    console.error(`  ✘ ${label}${detail ? ` — ${detail}` : ''}`);
  }
}

function getRel(npc, targetId) {
  if (!npc || !npc.mind || !Array.isArray(npc.mind.relations) || !targetId) return null;
  return npc.mind.relations.find((r) => r && r.targetId === targetId) || null;
}

function hasMem(npc, type, actorId = null, minImportance = 0) {
  if (!npc || !npc.mind || !Array.isArray(npc.mind.memories)) return false;
  return npc.mind.memories.some(
    (m) => m && m.type === type
      && (m.importance || 0) >= minImportance
      && (!actorId || (Array.isArray(m.actorIds) && m.actorIds.includes(actorId)))
  );
}

console.log('=== WORLD 2026 v3.2.0 WAVE 3 REGRESSION SUITE (DOMESTIC, PARTIES, KINSHIP, SCANDALS, ASSASSINATIONS) ===\n');

// ---------------------------------------------------------------------------
// 1. 03_ executeAuthoritarianAction: NEVER_ORDER_MASS_CRACKDOWN when fromAI
// ---------------------------------------------------------------------------
{
  const w = Engine.createInitialWorld(320301);
  const st = w.states.TH || Object.values(w.states)[0];
  st.stability = 65;
  const head = w.npcs[st.positions.HEAD_OF_STATE];
  head.mind.redLines = ['NEVER_ORDER_MASS_CRACKDOWN'];
  head.mind.locks = { redLines: true };
  const resAI = Engine.executeAuthoritarianAction(w, st.id, 'arrest', { fromAI: true });

  const w2 = Engine.createInitialWorld(320301);
  const st2 = w2.states[st.id];
  st2.stability = 65;
  const head2 = w2.npcs[st2.positions.HEAD_OF_STATE];
  head2.mind.redLines = ['NEVER_ORDER_MASS_CRACKDOWN'];
  head2.mind.locks = { redLines: true };
  const resManual = Engine.executeAuthoritarianAction(w2, st2.id, 'arrest');

  check(
    'W3.1a executeAuthoritarianAction (fromAI) redirects crackdown to negotiate under NEVER_ORDER_MASS_CRACKDOWN',
    !!(resAI && resAI.ok && resAI.actionType === 'negotiate'),
    `actionType=${resAI?.actionType}`
  );
  check(
    'W3.1b executeAuthoritarianAction (manual/non-fromAI) preserves explicit arrest command',
    !!(resManual && resManual.ok && resManual.actionType === 'arrest'),
    `actionType=${resManual?.actionType}`
  );
}

// ---------------------------------------------------------------------------
// 2. 03_ evaluatePoliticalCrisesV200: military_intervention trauma + betrayal memory
// ---------------------------------------------------------------------------
{
  const w = Engine.createInitialWorld(320302);
  const st = w.states.TH || Object.values(w.states)[0];
  const head = w.npcs[st.positions.HEAD_OF_STATE];
  const gen = w.npcs[st.positions.SUPREME_COMMANDER];
  st.stability = 25;
  st.militaryLoyalty = 20;
  st.politicalPressures = st.politicalPressures || {};
  st.politicalPressures.militaryInfluence = 88;
  const paranoiaBefore = head.mind.affect.paranoia || 0;
  const stressBefore = head.mind.affect.stress || 0;
  Engine.evaluatePoliticalCrisesV200(w, st);
  const hasBetrayal = hasMem(head, 'betrayal', gen ? gen.id : null, 70);
  const rel = gen ? getRel(head, gen.id) : null;
  const relGrudge = rel ? (rel.grudge || 0) : 0;
  check(
    'W3.2 evaluatePoliticalCrisesV200 (military_intervention) spikes Head paranoia/stress & records betrayal memory + grudge',
    (head.mind.affect.paranoia || 0) > paranoiaBefore && (head.mind.affect.stress || 0) > stressBefore && hasBetrayal && relGrudge >= 35,
    `paranoia=${paranoiaBefore}->${head.mind.affect.paranoia}, stress=${stressBefore}->${head.mind.affect.stress}, betrayal=${hasBetrayal}, grudge=${relGrudge}`
  );
}

// ---------------------------------------------------------------------------
// 3. 03_ executeCovertIntelOp: detected op records betrayal memory on target Head & FM
// ---------------------------------------------------------------------------
{
  const w = Engine.createInitialWorld(320303);
  const attacker = w.states.US;
  const target = w.states.CN;
  const atkHead = w.npcs[attacker.positions.HEAD_OF_STATE];
  const tgtHead = w.npcs[target.positions.HEAD_OF_STATE];
  const tgtFM = w.npcs[target.positions.FOREIGN_MINISTER];
  target.intelNetwork = target.intelNetwork || {};
  target.intelNetwork.counterIntelStrength = 100;
  attacker.intelNetwork = attacker.intelNetwork || {};
  attacker.intelNetwork.strength = 5;
  let detectedOnce = false;
  for (let i = 0; i < 30 && !detectedOnce; i++) {
    w.tick += 1;
    const res = Engine.executeCovertIntelOp(w, attacker.id, target.id, 'destabilize');
    if (res && res.opRecord && res.opRecord.detected) detectedOnce = true;
  }
  const headHasBetrayal = hasMem(tgtHead, 'betrayal', atkHead.id, 60);
  const headRel = getRel(tgtHead, atkHead.id);
  const headGrudge = headRel ? (headRel.grudge || 0) : 0;
  const fmHasBetrayal = tgtFM ? hasMem(tgtFM, 'betrayal', atkHead.id, 60) : true;
  check(
    'W3.3 executeCovertIntelOp (detected) records betrayal memory + grudge on target HEAD_OF_STATE & FOREIGN_MINISTER',
    detectedOnce && headHasBetrayal && fmHasBetrayal && headGrudge >= 25,
    `detected=${detectedOnce}, headBetrayal=${headHasBetrayal}, fmBetrayal=${fmHasBetrayal}, grudge=${headGrudge}`
  );
}

// ---------------------------------------------------------------------------
// 4. 05_ Scandal Cover-Up: evaluateOptionsV310 respects NEVER_TAKE_DIRTY_BRIBE
// ---------------------------------------------------------------------------
{
  let cleanCoverUps = 0;
  let corruptCoverUps = 0;
  for (let trial = 0; trial < 25; trial++) {
    const wClean = Engine.createInitialWorld(320310 + trial);
    const stC = wClean.states.DE || Object.values(wClean.states)[0];
    const hC = wClean.npcs[stC.positions.HEAD_OF_STATE];
    hC.mind.redLines = ['NEVER_TAKE_DIRTY_BRIBE'];
    hC.mind.locks = { redLines: true };
    hC.mind.traits.integrity = 92;
    hC.personality.integrity = 92;
    Engine.spawnScandalV240(wClean, stC.id, 'BRIBERY_PROCUREMENT', { subjectId: hC.id });
    const scC = wClean.scandalV240.active[wClean.scandalV240.active.length - 1];
    if (scC) {
      scC.stage = 'INVESTIGATION';
      scC.stageDay = 0;
      scC.evidence = 55;
      Engine.runScandalCycleV240(wClean);
      if ((scC.coverUpAttempts || 0) > 0) cleanCoverUps++;
    }

    const wCorr = Engine.createInitialWorld(320310 + trial);
    const stK = wCorr.states[stC.id];
    const hK = wCorr.npcs[stK.positions.HEAD_OF_STATE];
    hK.mind.redLines = [];
    hK.mind.traits.integrity = 10;
    hK.mind.traits.cunning = 88;
    hK.mind.affect.integrityScar = 25;
    hK.personality.integrity = 10;
    Engine.spawnScandalV240(wCorr, stK.id, 'BRIBERY_PROCUREMENT', { subjectId: hK.id });
    const scK = wCorr.scandalV240.active[wCorr.scandalV240.active.length - 1];
    if (scK) {
      scK.stage = 'INVESTIGATION';
      scK.stageDay = 0;
      scK.evidence = 55;
      Engine.runScandalCycleV240(wCorr);
      if ((scK.coverUpAttempts || 0) > 0) corruptCoverUps++;
    }
  }
  check(
    'W3.4 Scandal cover-up uses evaluateOptionsV310: NEVER_TAKE_DIRTY_BRIBE blocks cover-up (0/25) while corrupt leader attempts it',
    cleanCoverUps === 0 && corruptCoverUps >= 4,
    `cleanCoverUps=${cleanCoverUps}/25, corruptCoverUps=${corruptCoverUps}/25`
  );
}

// ---------------------------------------------------------------------------
// 5. 05_ resolveAssassinationV240: Survivor Trauma (FAILED_CAUGHT & FAILED_ESCAPED)
// ---------------------------------------------------------------------------
{
  let caughtTested = false;
  let escapedTested = false;
  let allSurvivorOk = true;
  let detailStr = '';
  for (let s = 0; s < 15 && (!caughtTested || !escapedTested); s++) {
    const w = Engine.createInitialWorld(320305 + s);
    const st = w.states.FR || Object.values(w.states)[0];
    const rivalSt = w.states.RU || Object.values(w.states)[1];
    const target = w.npcs[st.positions.HEAD_OF_STATE];
    const sponsorHead = w.npcs[rivalSt.positions.HEAD_OF_STATE];
    const para0 = target.mind.affect.paranoia || 0;
    const str0 = target.mind.affect.stress || 0;
    const plot = {
      id: `PLOT_TEST_${s}`,
      targetId: target.id,
      targetStateId: st.id,
      sponsorStateId: rivalSt.id,
      plannerId: sponsorHead.id,
      kind: 'FOREIGN_AGENT',
      status: 'EXECUTING',
      successP: 0.0,
      chainDepth: 0,
      startedTick: w.tick,
      log: []
    };
    w.assassinationV240.plots.push(plot);
    Engine.resolveAssassinationV240(w, plot, new Engine.SeededRNG(320305 + s * 17));
    const para1 = target.mind.affect.paranoia || 0;
    const str1 = target.mind.affect.stress || 0;
    const traumaMem = hasMem(target, 'betrayal', null, 80);
    const rel = getRel(target, sponsorHead.id);
    const grudge = rel ? (rel.grudge || 0) : 0;
    if (plot.outcome === 'FAILED_CAUGHT') {
      caughtTested = true;
      if (!(para1 > para0 && str1 > str0 && traumaMem && grudge >= 60)) allSurvivorOk = false;
      detailStr += `CAUGHT(para:${para0}->${para1},grudge:${grudge}) `;
    } else if (plot.outcome === 'FAILED_ESCAPED') {
      escapedTested = true;
      if (!(para1 > para0 && str1 > str0 && traumaMem)) allSurvivorOk = false;
      detailStr += `ESCAPED(para:${para0}->${para1},mem:${traumaMem}) `;
    }
  }
  check(
    'W3.5 resolveAssassinationV240 survivor trauma on FAILED_CAUGHT & FAILED_ESCAPED: paranoia/stress spike + betrayal memory + grudge',
    caughtTested && escapedTested && allSurvivorOk,
    detailStr.trim()
  );
}

// ---------------------------------------------------------------------------
// 6. 05_ stepSuccessionCrisesV250: Winner victory memory & Loser humiliation + grudge
// ---------------------------------------------------------------------------
{
  const w = Engine.createInitialWorld(320306);
  const royalHouse = Object.values(w.kinV250.houses).find((h) => h && h.kind === 'ROYAL') || Object.values(w.kinV250.houses)[0];
  const royalSt = w.states[royalHouse.stateId] || Object.values(w.states)[0];
  const stateNpcs = Object.values(w.npcs).filter((n) => n && n.alive && n.stateId === royalSt.id && n.id !== royalSt.positions.HEAD_OF_STATE);
  const cList = stateNpcs.slice(0, 3).map((n, idx) => ({ npcId: n.id, name: n.name, power: 80 - idx * 10, backing: 50 }));
  const crisis = {
    id: 'SUCC_TEST_W3',
    stateId: royalSt.id,
    houseId: royalHouse.id,
    stage: 'COUNCIL',
    stageDay: 99,
    claimants: cList,
    startedTick: w.tick
  };
  w.kinV250.crises.push(crisis);
  Engine.stepSuccessionCrisesV250(w);
  const winnerId = crisis.winnerNpcId || crisis.winnerId || royalSt.positions.HEAD_OF_STATE;
  const winner = winnerId ? w.npcs[winnerId] : null;
  const losers = cList.filter((c) => c.npcId !== winnerId).map((c) => w.npcs[c.npcId]).filter(Boolean);
  const winnerHasVictory = winner ? hasMem(winner, 'victory', null, 80) : false;
  const loserHasHumil = losers.some((l) => hasMem(l, 'humiliation', winnerId, 70));
  const loserHasGrudge = losers.some((l) => {
    const r = getRel(l, winnerId);
    return r && (r.grudge || 0) >= 30;
  });
  check(
    'W3.6 stepSuccessionCrisesV250 records victory memory on winner and humiliation + grudge on losing claimants',
    !!winnerId && winnerHasVictory && loserHasHumil && loserHasGrudge,
    `winner=${winnerId}, winnerVictory=${winnerHasVictory}, loserHumil=${loserHasHumil}, loserGrudge=${loserHasGrudge}`
  );
}

// ---------------------------------------------------------------------------
// 7. 06_ chooseGovernmentResponseV250: Strict 0% CRACKDOWN under NEVER_ORDER_MASS_CRACKDOWN
// ---------------------------------------------------------------------------
{
  const w = Engine.createInitialWorld(320307);
  const st = w.states.TH || Object.values(w.states)[0];
  st.regimeCategory = 'Authoritarian';
  st.stability = 60;
  const head = w.npcs[st.positions.HEAD_OF_STATE];
  head.personality.aggression = 82;
  head.mind.redLines = ['NEVER_ORDER_MASS_CRACKDOWN'];
  head.mind.locks = { redLines: true };
  let crackdowns = 0;
  const mov = { id: 'MOV_T', phase: 'MOBILIZED', strength: 45 };
  for (let i = 0; i < 100; i++) {
    const r = Engine.chooseGovernmentResponseV250(w, st, mov, new Engine.SeededRNG(320370 + i));
    if (r === 'CRACKDOWN') crackdowns++;
  }
  check(
    'W3.7 chooseGovernmentResponseV250 enforces strict 0% CRACKDOWN under NEVER_ORDER_MASS_CRACKDOWN',
    crackdowns === 0,
    `crackdowns=${crackdowns}/100`
  );
}

// ---------------------------------------------------------------------------
// 8. 06_ stepHostageCrisesV250: evaluateOptionsV310 respects NEVER_ORDER_MASS_CRACKDOWN
// ---------------------------------------------------------------------------
{
  let pacifistStorms = 0;
  let hawkStorms = 0;
  for (let i = 0; i < 20; i++) {
    const wP = Engine.createInitialWorld(320380 + i);
    const stP = wP.states.DE || Object.values(wP.states)[0];
    const hP = wP.npcs[stP.positions.HEAD_OF_STATE];
    hP.mind.redLines = ['NEVER_ORDER_MASS_CRACKDOWN'];
    hP.mind.locks = { redLines: true };
    hP.mind.traits.empathy = 85;
    const hcP = { id: `HC_P_${i}`, stateId: stP.id, cityId: stP.cities[0], hostageCount: 15, daysRemaining: 1, status: 'ACTIVE', outcome: null };
    wP.undergroundV250.hostageCrises.push(hcP);
    Engine.stepHostageCrisesV250(wP);
    if (hcP.outcome === 'STORM_SUCCESS' || hcP.outcome === 'STORM_FAIL') pacifistStorms++;

    const wH = Engine.createInitialWorld(320380 + i);
    const stH = wH.states[stP.id];
    const hH = wH.npcs[stH.positions.HEAD_OF_STATE];
    hH.mind.redLines = [];
    hH.mind.traits.aggression = 95;
    hH.mind.traits.empathy = 5;
    hH.mind.traits.risk = 95;
    hH.mind.values = { security: 35, glory: 30, order: 25, prosperity: 2, justice: 2, kin: 2, autonomy: 2, faith: 2 };
    const hcH = { id: `HC_H_${i}`, stateId: stH.id, cityId: stH.cities[0], hostageCount: 15, daysRemaining: 1, status: 'ACTIVE', outcome: null };
    wH.undergroundV250.hostageCrises.push(hcH);
    Engine.stepHostageCrisesV250(wH);
    if (hcH.outcome === 'STORM_SUCCESS' || hcH.outcome === 'STORM_FAIL') hawkStorms++;
  }
  check(
    'W3.8 stepHostageCrisesV250 uses evaluateOptionsV310: pacifist (NEVER_ORDER_MASS_CRACKDOWN) 0% storm vs hawk storms',
    pacifistStorms === 0 && hawkStorms >= 5,
    `pacifistStorms=${pacifistStorms}/20, hawkStorms=${hawkStorms}/20`
  );
}

// ---------------------------------------------------------------------------
// 9. 06_ Nepotism: NEPOTISTIC quirk + mind.values.kin boosts kin appointment rate
// ---------------------------------------------------------------------------
{
  const runNepotismRate = (isNepotistic) => {
    const w = Engine.createInitialWorld(320309);
    const st = w.states.US;
    const head = w.npcs[st.positions.HEAD_OF_STATE];
    head.quirks = isNepotistic ? ['NEPOTISTIC'] : [];
    head.mind.values = isNepotistic
      ? { kin: 38, order: 14, security: 14, prosperity: 10, glory: 10, justice: 5, autonomy: 5, faith: 4 }
      : { kin: 2, order: 18, security: 18, prosperity: 18, glory: 14, justice: 14, autonomy: 8, faith: 8 };
    const house = w.kinV250.houses[head.kinV250.houseId];
    const kinNpc = Object.values(w.npcs).find((n) => n && n.alive && n.stateId === 'US' && n.id !== head.id && !n.retired);
    kinNpc.positionId = null;
    kinNpc.competence = 80;
    kinNpc.meritScore = 80;
    kinNpc.stage = 6;
    kinNpc.kinV250 = { houseId: house.id, fatherId: head.id, children: [], siblingIds: [], generation: 1, role: 'HEIR' };
    house.memberIds = [head.id, kinNpc.id];
    st._ignoreNepotismCooldownForTestV250 = true;
    let kinHits = 0;
    const rng = new Engine.SeededRNG(320309);
    for (let t = 0; t < 200; t++) {
      const picked = Engine.selectBestCandidateForRole(w, 'US', 'PRIME_MINISTER', null, rng);
      if (picked && picked.id === kinNpc.id) kinHits++;
    }
    st._ignoreNepotismCooldownForTestV250 = false;
    return kinHits;
  };
  const nepHits = runNepotismRate(true);
  const nonNepHits = runNepotismRate(false);
  check(
    'W3.9 Nepotism respects NEPOTISTIC quirk & mind.values.kin (higher kin appointment rate)',
    nepHits > nonNepHits,
    `NEPOTISTIC=${nepHits}/200 vs non-NEPOTISTIC=${nonNepHits}/200`
  );
}

// ---------------------------------------------------------------------------
// 10. 07_ foundPartyV260: picks high-ambition/power-driven founder (not blind cands[0])
// ---------------------------------------------------------------------------
{
  const w = Engine.createInitialWorld(320310);
  const st = w.states.TH || Object.values(w.states)[0];
  const existingLeaderIds = new Set(Object.values(w.partyV260.parties).map((p) => p && p.leaderId).filter(Boolean));
  const eligible = Object.values(w.npcs).filter(
    (n) => n && n.alive && n.stateId === st.id && !existingLeaderIds.has(n.id) && n.id !== st.positions.HEAD_OF_STATE && !n.retired
  );
  for (const n of eligible) {
    if (n.personality) n.personality.ambition = 56;
    if (n.mind && n.mind.traits) {
      n.mind.traits.ambition = 5;
      if (n.mind.drives && n.mind.drives.power) n.mind.drives.power.deficit = 0;
      if (n.mind.drives && n.mind.drives.legacy) n.mind.drives.legacy.deficit = 0;
    }
  }
  const star = eligible[eligible.length - 1];
  star.track = 'political';
  if (star.personality) star.personality.ambition = 99;
  star.mind.traits.ambition = 99;
  if (star.mind.drives && star.mind.drives.power) star.mind.drives.power.deficit = 95;
  if (star.mind.drives && star.mind.drives.legacy) star.mind.drives.legacy.deficit = 95;
  star.politicalInfluence = 90;
  star.realInfluence = 90;
  const res = Engine.foundPartyV260(w, st.id, 'POPULIST_REFORM', { triggerKind: 'GRASSROOTS_SURGE', rng: new Engine.SeededRNG(320310) });
  const party = res && res.party ? res.party : res;
  check(
    'W3.10 foundPartyV260 selects high-ambition/power-driven founder instead of blind cands[0]',
    !!(party && party.leaderId === star.id),
    `picked=${party?.leaderId}, star=${star.id}, firstCand=${eligible[0]?.id}`
  );
}

// ---------------------------------------------------------------------------
// 11. 07_ banPartyV260, runNoConfidenceV260, runFloorCrossingForStateV260 betrayal memories
// ---------------------------------------------------------------------------
{
  // 11a. banPartyV260
  const w = Engine.createInitialWorld(320311);
  const st = w.states.RU || Object.values(w.states)[0];
  const headId = st.positions.HEAD_OF_STATE;
  const oppParty = Object.values(w.partyV260.parties).find((p) => p && p.stateId === st.id && p.leaderId && p.leaderId !== headId && p.status !== 'BANNED' && p.status !== 'DISSOLVED');
  const oppLdr = oppParty ? w.npcs[oppParty.leaderId] : null;
  if (oppParty) Engine.banPartyV260(w, oppParty.id, { reason: 'Test ban', force: true });
  const banMem = hasMem(oppLdr, 'betrayal', headId, 75);
  const banRel = getRel(oppLdr, headId);
  const banGrudge = banRel ? (banRel.grudge || 0) : 0;
  check(
    'W3.11a banPartyV260 records permanent betrayal memory + grudge on banned party leader against HEAD_OF_STATE',
    banMem && banGrudge >= 45,
    `banMem=${banMem}, grudge=${banGrudge}`
  );

  // 11b. runNoConfidenceV260
  const w2 = Engine.createInitialWorld(320312);
  const demSt = Object.values(w2.states).find((s) => s.regimeCategory === 'Democracy' && s.partySystemV260) || w2.states.DE;
  const parties = Object.values(w2.partyV260.parties).filter((p) => p && p.stateId === demSt.id && p.status !== 'BANNED' && p.status !== 'DISSOLVED');
  if (parties.length >= 2 && demSt.partySystemV260) {
    demSt.partySystemV260.rulingPartyId = parties[0].id;
    demSt.partySystemV260.rulingPartyIds = [parties[0].id, parties[1].id];
    let coal = (w2.partyV260.coalitions || []).find((c) => c.stateId === demSt.id);
    if (!coal) {
      coal = { id: 'COAL_TEST_W3', stateId: demSt.id, partyIds: [parties[0].id, parties[1].id], stability: 5 };
      w2.partyV260.coalitions.push(coal);
    } else {
      coal.partyIds = [parties[0].id, parties[1].id];
      coal.stability = 5;
    }
    const pmId = parties[0].leaderId || demSt.positions.HEAD_OF_STATE;
    const pm = w2.npcs[pmId];
    const defLdrId = parties[1].leaderId;
    Engine.runNoConfidenceV260(w2, demSt.id, { force: true, rng: new Engine.SeededRNG(320312) });
    const ncMem = hasMem(pm, 'betrayal', defLdrId || null, 70);
    const ncRel = getRel(pm, defLdrId);
    const ncGrudge = ncRel ? (ncRel.grudge || 0) : 0;
    check(
      'W3.11b runNoConfidenceV260 records betrayal memory + grudge on ousted PM against defecting party leader',
      ncMem && ncGrudge >= 40,
      `ncMem=${ncMem}, grudge=${ncGrudge}`
    );
  } else {
    check('W3.11b runNoConfidenceV260 (skipped: <2 parties)', false, 'no multi-party state');
  }

  // 11c. runFloorCrossingForStateV260
  const w3 = Engine.createInitialWorld(320313);
  const st3 = Object.values(w3.states).find((s) => {
    const ps3 = Object.values(w3.partyV260.parties).filter((p) => p && p.stateId === s.id && p.status !== 'BANNED' && p.status !== 'DISSOLVED' && (p.memberIds || []).length >= 3);
    return ps3.length >= 2;
  });
  let fcBetrayal = false;
  let fcGrudge = 0;
  if (st3) {
    const ps3 = Object.values(w3.partyV260.parties).filter((p) => p && p.stateId === st3.id && p.status !== 'BANNED' && p.status !== 'DISSOLVED');
    for (const p of ps3) p.cohesion = 15;
    for (let attempt = 0; attempt < 30 && !fcBetrayal; attempt++) {
      Engine.runFloorCrossingForStateV260(w3, st3, new Engine.SeededRNG(320313 + attempt));
      for (const p of ps3) {
        const ldr = p.leaderId ? w3.npcs[p.leaderId] : null;
        if (ldr && hasMem(ldr, 'betrayal', null, 60)) {
          const mem = ldr.mind.memories.find((m) => m && m.type === 'betrayal' && (m.importance || 0) >= 60);
          const defId = mem && Array.isArray(mem.actorIds) ? mem.actorIds[0] : null;
          const rel = getRel(ldr, defId);
          fcBetrayal = true;
          fcGrudge = rel ? (rel.grudge || 0) : 0;
          break;
        }
      }
    }
  }
  check(
    'W3.11c runFloorCrossingForStateV260 records betrayal memory + grudge on abandoned party leader',
    fcBetrayal && fcGrudge >= 30,
    `fcBetrayal=${fcBetrayal}, grudge=${fcGrudge}`
  );
}

// ---------------------------------------------------------------------------
// 12. 07_ formGovernmentV260: Personal grudge penalizes rival coalition partner
// ---------------------------------------------------------------------------
{
  const w = Engine.createInitialWorld(320314);
  const st = Object.values(w.states).find((s) => s.regimeCategory === 'Democracy' && s.partySystemV260 && ['PARLIAMENTARY', 'MONARCH_WITH_PARLIAMENT', 'SEMI_PRESIDENTIAL'].includes(s.partySystemV260.executiveType) && Object.values(w.partyV260.parties).filter((p) => p.stateId === s.id && p.status !== 'BANNED' && p.status !== 'DISSOLVED').length >= 3);
  st.parliament = st.parliament || {};
  st.parliament.totalSeats = 100;
  const ps = Object.values(w.partyV260.parties).filter((p) => p.stateId === st.id && p.status !== 'BANNED' && p.status !== 'DISSOLVED').slice(0, 3);
  ps[0].seats = 40;
  ps[1].seats = 25;
  ps[2].seats = 25;
  ps[1].archetype = ps[0].archetype;
  ps[2].archetype = ps[0].archetype;
  ps[1].ideology = { ...ps[0].ideology };
  ps[2].ideology = { ...ps[0].ideology };
  // Clear previous coalition bonus so ps[1] and ps[2] are 100% symmetric except mind.relations
  w.partyV260.coalitions = (w.partyV260.coalitions || []).filter((c) => c.stateId !== st.id);
  ps[0].patronHouseIds = [];
  ps[1].patronHouseIds = [];
  ps[2].patronHouseIds = [];
  ps[0].parentIds = [];
  ps[1].parentIds = [];
  ps[2].parentIds = [];
  const formLdr = w.npcs[ps[0].leaderId];
  const rivalLdrId = ps[1].leaderId;
  const allyLdrId = ps[2].leaderId;
  formLdr.mind.relations = [
    { targetId: rivalLdrId, warmth: -50, trust: 5, respect: 20, fear: 10, debt: 0, grudge: 95 },
    { targetId: allyLdrId, warmth: 90, trust: 90, respect: 80, fear: 0, debt: 0, grudge: 0 }
  ];
  const sortedVotes = [
    { partyId: ps[0].id, votePct: 40, seats: 40 },
    { partyId: ps[1].id, votePct: 25, seats: 25 },
    { partyId: ps[2].id, votePct: 25, seats: 25 }
  ];
  const res = Engine.formGovernmentV260(w, st, sortedVotes, new Engine.SeededRNG(320314));
  const coalObj = (w.partyV260.coalitions || []).find((c) => c.stateId === st.id);
  const ruling = (res && Array.isArray(res.coalitionIds)) ? res.coalitionIds
    : (res && Array.isArray(res.rulingPartyIds)) ? res.rulingPartyIds
    : (coalObj && Array.isArray(coalObj.partyIds)) ? coalObj.partyIds
    : (st.partySystemV260.rulingPartyIds || []);
  check(
    'W3.12 formGovernmentV260 prefers warm ally over high-grudge rival when forming coalition',
    ruling.includes(ps[0].id) && ruling.includes(ps[2].id) && !ruling.includes(ps[1].id),
    `ruling=${JSON.stringify(ruling)}, ally=${ps[2].id}, rival=${ps[1].id}`
  );
}

// ---------------------------------------------------------------------------
// 13. 07_ computeBillSupportV260 & applyRulingPartyPolicyEffectsForStateV260
// ---------------------------------------------------------------------------
{
  const w = Engine.createInitialWorld(320315);
  const st = Object.values(w.states).find((s) => s.regimeCategory === 'Democracy');
  const seated = Object.values(w.partyV260.parties).filter((x) => x.stateId === st.id && x.status !== 'BANNED' && x.status !== 'DISSOLVED' && (x.seats || 0) > 0 && x.leaderId);
  for (const p of seated) {
    const ldr = w.npcs[p.leaderId];
    if (ldr && ldr.mind) ldr.mind.redLines = [];
  }
  const supBase = Engine.computeBillSupportV260(w, st, 'LAW_CONSTITUTIONAL_DEMILITARIZATION', new Engine.SeededRNG(320315));
  for (const p of seated) {
    const ldr = w.npcs[p.leaderId];
    if (ldr && ldr.mind) ldr.mind.redLines = ['NEVER_CUT_MILITARY_CORE'];
  }
  const supRedLine = Engine.computeBillSupportV260(w, st, 'LAW_CONSTITUTIONAL_DEMILITARIZATION', new Engine.SeededRNG(320315));
  check(
    'W3.13a computeBillSupportV260 applies strong opposition penalty when party leaders hold NEVER_CUT_MILITARY_CORE',
    supRedLine.expectedYesVotes < supBase.expectedYesVotes - 30,
    `baseYes=${supBase.expectedYesVotes}, withRedLineYes=${supRedLine.expectedYesVotes}`
  );

  const w2 = Engine.createInitialWorld(320316);
  const st2 = w2.states.TH || Object.values(w2.states)[0];
  st2.policy = 'Balanced';
  const head2 = w2.npcs[st2.positions.HEAD_OF_STATE];
  head2.mind.redLines = ['NEVER_ORDER_MASS_CRACKDOWN'];
  head2.mind.identity = 'reformer';
  head2.mind.traits.aggression = 20;
  head2.personality.aggression = 20;
  const rpId = st2.partySystemV260 && st2.partySystemV260.rulingPartyIds ? st2.partySystemV260.rulingPartyIds[0] : null;
  if (rpId && w2.partyV260.parties[rpId]) {
    w2.partyV260.parties[rpId].archetype = 'MILITARY_BACKED';
  }
  Engine.applyRulingPartyPolicyEffectsForStateV260(w2, st2, new Engine.SeededRNG(320316));
  check(
    'W3.13b applyRulingPartyPolicyEffectsForStateV260 respects pacifist/reformer HEAD_OF_STATE (blocks Expansionist override)',
    st2.policy !== 'Expansionist',
    `policy=${st2.policy}`
  );
}

// ---------------------------------------------------------------------------
// 14. 365-Day Determinism Check
// ---------------------------------------------------------------------------
{
  const run365 = (seed) => {
    const w = Engine.createInitialWorld(seed);
    for (let d = 0; d < 365; d++) Engine.stepDay(w);
    const totalMindLogs = Object.values(w.npcs).reduce((acc, n) => acc + ((n && n.mind && Array.isArray(n.mind.log)) ? n.mind.log.length : 0), 0);
    return {
      chronLen: w.chronicle.length,
      parties: Object.keys(w.partyV260.parties).length,
      scandals: (w.scandalV240.active.length) + (w.scandalV240.archive.length),
      assass: (w.assassinationV240.plots.length) + (w.assassinationV240.archive.length),
      totalMindLogs
    };
  };
  const a = run365(320399);
  const b = run365(320399);
  check(
    'W3.14 365-Day Determinism 100% identical across two worlds (seed=320399)',
    JSON.stringify(a) === JSON.stringify(b),
    JSON.stringify(a)
  );
}

console.log(`\n=== WAVE 3 RESULT: ${passed}/${passed + failed} PASSED (${failed} failed) ===`);
if (failed > 0) process.exit(1);
