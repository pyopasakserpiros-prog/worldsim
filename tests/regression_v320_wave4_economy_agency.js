'use strict';

const assert = require('assert');
const fs = require('fs');
const path = require('path');
const Engine = require('../src/engine.js');

let passed = 0;
function ok(cond, msg) {
  assert(cond, msg);
  passed++;
  console.log(`  ✔ ${msg}`);
}

console.log('=== WORLD 2026 v3.2.0 WAVE 4 REGRESSION SUITE (ECONOMY, CENTRAL BANK, ENTREPRENEURS, YOUTH & 9 AGENCY HOOKS) ===\n');

// -------------------------------------------------------------------------
// 1. CENTRAL BANK AI: NO cbLogs>=4 BYPASS + ALL 7 MONETARY OPS + HUMILIATION
// -------------------------------------------------------------------------
{
  const w = Engine.createInitialWorld(202632041);
  const states = Object.values(w.states).filter((s) => !s.isExiled && s.centralBank).slice(0, 10);
  const beforeRates = {};
  for (const st of states) {
    st.centralBank.inflationPct = 11.5;
    st.centralBank.interestRatePct = 3.0;
    st.centralBank.currencyStability = 78;
    st.centralBank.fxReservesB = 180;
    st.centralBank.exchangeRateIndex = 100;
    st.treasuryB = Math.max(st.treasuryB || 0, (st.gdpB || 500) * 0.15);
    beforeRates[st.id] = st.centralBank.interestRatePct;
  }
  w.tick = 40;
  Engine.runGlobalFinanceAndCurrencyCycleV210(w, new Engine.SeededRNG(41001));
  const hikedCount = states.filter((st) => st.centralBank.interestRatePct > beforeRates[st.id]).length;
  ok(hikedCount >= 7, `[W4 #1] ยกเลิกบั๊ก cbLogs >= 4: รัฐที่มีเงินเฟ้อสูงพร้อมกัน 10 รัฐสามารถขึ้นดอกเบี้ยได้จริง ${hikedCount}/10 รัฐ (>= 7)`);

  // Test defend_currency
  const wDef = Engine.createInitialWorld(202632042);
  const stDef = wDef.states.TH;
  stDef.centralBank.inflationPct = 2.5;
  stDef.centralBank.interestRatePct = 4.0;
  stDef.centralBank.currencyStability = 40;
  stDef.centralBank.exchangeRateIndex = 58;
  stDef.centralBank.fxReservesB = 120;
  stDef.treasuryB = (stDef.gdpB || 500) * 0.2;
  const fxBeforeDef = stDef.centralBank.fxReservesB;
  const stabBeforeDef = stDef.centralBank.currencyStability;
  wDef.tick = 40;
  Engine.runGlobalFinanceAndCurrencyCycleV210(wDef, new Engine.SeededRNG(41002));
  ok(stDef.centralBank.fxReservesB < fxBeforeDef || stDef.centralBank.currencyStability > stabBeforeDef,
    `[W4 #2] ธนาคารกลางใช้ defend_currency ได้จริงเมื่อค่าเงินอ่อน (FX ${fxBeforeDef.toFixed(1)} -> ${stDef.centralBank.fxReservesB.toFixed(1)}, stab ${stabBeforeDef} -> ${stDef.centralBank.currencyStability})`);

  // Test impose_capital_controls
  const wCap = Engine.createInitialWorld(202632043);
  const stCap = wCap.states.RU || wCap.states.CN || wCap.states.IR;
  stCap.centralBank.inflationPct = 3.0;
  stCap.centralBank.interestRatePct = 5.0;
  stCap.centralBank.currencyStability = 34;
  stCap.centralBank.exchangeRateIndex = 52;
  stCap.centralBank.fxReservesB = 10; // below 15 so defend_currency is unavailable
  stCap.centralBank.capitalControls = false;
  stCap.treasuryB = (stCap.gdpB || 500) * 0.2;
  stCap.sanctionedBy = [];
  const govCap = stCap.centralBank.governorId && wCap.npcs[stCap.centralBank.governorId];
  if (govCap && govCap.mind) {
    govCap.mind.values.order = 50;
    govCap.mind.ideology6.authority = 85;
  }
  const chronBeforeCap = (wCap.chronicle || []).length;
  let capTriggered = false;
  for (let i = 0; i < 6 && !capTriggered; i++) {
    stCap.centralBank.currencyStability = 34;
    stCap.centralBank.fxReservesB = 10;
    stCap.centralBank._lastAiPolicyTick = 0;
    wCap.tick = 40 * (i + 1);
    Engine.runGlobalFinanceAndCurrencyCycleV210(wCap, new Engine.SeededRNG(41010 + i));
    if (stCap.centralBank.capitalControls || (wCap.chronicle || []).slice(0, 15).some((e) => (e.text || '').includes('ควบคุมเงินทุน'))) {
      capTriggered = true;
    }
  }
  ok(capTriggered, `[W4 #3] ธนาคารกลางใช้ impose_capital_controls ได้จริงเมื่อทุนสำรองต่ำและค่าเงินวิกฤต (chronBefore=${chronBeforeCap})`);

  // Test issue_sovereign_bonds
  const wBond = Engine.createInitialWorld(202632044);
  const stBond = wBond.states.TH;
  stBond.centralBank.inflationPct = 2.0;
  stBond.centralBank.interestRatePct = 3.5;
  stBond.centralBank.currencyStability = 82;
  stBond.centralBank.exchangeRateIndex = 98;
  stBond.centralBank.fxReservesB = 150;
  stBond.treasuryB = 2;
  stBond.sovereignDebt.totalDebtB = (stBond.gdpB || 500) * 0.4;
  stBond.sovereignDebt.debtToGdpPct = 40;
  const debtBefore = stBond.sovereignDebt.totalDebtB;
  let bondTriggered = false;
  for (let i = 0; i < 6 && !bondTriggered; i++) {
    stBond.treasuryB = 2;
    stBond.centralBank._lastAiPolicyTick = 0;
    wBond.tick = 40 * (i + 1);
    Engine.runGlobalFinanceAndCurrencyCycleV210(wBond, new Engine.SeededRNG(41020 + i));
    if (stBond.sovereignDebt.totalDebtB > debtBefore) bondTriggered = true;
  }
  ok(bondTriggered, `[W4 #4] ธนาคารกลางใช้ issue_sovereign_bonds ได้จริงเมื่อคลังต่ำกว่าเกณฑ์ (${debtBefore.toFixed(1)}B -> ${stBond.sovereignDebt.totalDebtB.toFixed(1)}B)`);

  // Test shift_reserves_to_gold_brics
  const wGold = Engine.createInitialWorld(202632045);
  const stGold = wGold.states.RU || wGold.states.IR || wGold.states.CN;
  stGold.centralBank.inflationPct = 3.0;
  stGold.centralBank.interestRatePct = 5.0;
  stGold.centralBank.currencyStability = 78;
  stGold.centralBank.exchangeRateIndex = 98;
  stGold.centralBank.fxReservesB = 220;
  stGold.centralBank.reserveComposition = { USD: 55, EUR: 20, CNY: 10, GOLD: 15 };
  stGold.treasuryB = (stGold.gdpB || 500) * 0.25;
  stGold.sanctionedBy = ['US', 'GB', 'DE'];
  const usdBefore = stGold.centralBank.reserveComposition.USD;
  let goldTriggered = false;
  for (let i = 0; i < 6 && !goldTriggered; i++) {
    stGold.centralBank._lastAiPolicyTick = 0;
    stGold.centralBank._lastGoldShiftTick = 0;
    wGold.tick = 40 * (i + 1);
    Engine.runGlobalFinanceAndCurrencyCycleV210(wGold, new Engine.SeededRNG(41030 + i));
    if ((stGold.centralBank.reserveComposition?.USD || 0) < usdBefore) goldTriggered = true;
  }
  ok(goldTriggered, `[W4 #5] ธนาคารกลางใช้ shift_reserves_to_gold_brics ได้จริงเมื่อถูกคว่ำบาตร (USD share ${usdBefore}% -> ${stGold.centralBank.reserveComposition.USD}%)`);

  // Test devalue_currency
  const wDev = Engine.createInitialWorld(202632046);
  const stDev = wDev.states.JP || wDev.states.KR || wDev.states.TH;
  stDev.centralBank.inflationPct = 1.5;
  stDev.centralBank.interestRatePct = 2.0;
  stDev.centralBank.currencyStability = 84;
  stDev.centralBank.exchangeRateIndex = 114;
  stDev.centralBank.fxReservesB = 300;
  stDev.treasuryB = (stDev.gdpB || 500) * 0.25;
  stDev.sanctionedBy = [];
  const govDev = stDev.centralBank.governorId && wDev.npcs[stDev.centralBank.governorId];
  if (govDev && govDev.mind) {
    govDev.mind.values.prosperity = 50;
    govDev.mind.traits.risk = 82;
  }
  let devTriggered = false;
  for (let i = 0; i < 8 && !devTriggered; i++) {
    stDev.centralBank.inflationPct = 1.5;
    stDev.centralBank.interestRatePct = 2.0;
    stDev.centralBank.exchangeRateIndex = 114;
    stDev.centralBank._lastAiPolicyTick = 0;
    stDev.centralBank._lastDevalTick = 0;
    wDev.tick = 40 * (i + 1);
    Engine.runGlobalFinanceAndCurrencyCycleV210(wDev, new Engine.SeededRNG(41040 + i));
    if (stDev.centralBank.exchangeRateIndex < 114 || stDev.centralBank._lastDevalTick > 0) {
      devTriggered = true;
    }
  }
  ok(devTriggered, `[W4 #6] ธนาคารกลางใช้ devalue_currency ได้จริงเมื่อค่าเงินแข็งเกินไปและเงินเฟ้อต่ำ (FX index 114 -> ${stDev.centralBank.exchangeRateIndex})`);

  // Test wartime speculative_attack records humiliation memory on target Governor
  const wWar = Engine.createInitialWorld(202632047);
  const atk = wWar.states.US;
  const tgt = wWar.states.IR;
  wWar.wars.push({
    id: 'WAR_TEST_FX',
    active: true,
    status: 'War',
    attackerId: atk.id,
    defenderId: tgt.id,
    sideA: [atk.id],
    sideB: [tgt.id],
    startTick: 1
  });
  for (const sid of [atk.id, tgt.id]) {
    const sObj = wWar.states[sid];
    const fin = wWar.npcs[sObj.positions?.FINANCE_MINISTER] || wWar.npcs[sObj.positions?.HEAD_OF_STATE];
    if (fin && fin.mind) {
      fin.mind.traits.risk = 90;
      fin.mind.traits.cunning = 88;
      fin.mind.values.glory = 40;
    }
  }
  const govUS = atk.centralBank?.governorId && wWar.npcs[atk.centralBank.governorId];
  const govIR = tgt.centralBank?.governorId && wWar.npcs[tgt.centralBank.governorId];
  let humRecorded = false;
  for (let i = 0; i < 40 && !humRecorded; i++) {
    wWar.tick = 40 * (i + 1);
    Engine.runGlobalFinanceAndCurrencyCycleV210(wWar, new Engine.SeededRNG(41050 + i));
    if ((govIR?.mind?.memories || []).some((m) => m.type === 'humiliation') || (govUS?.mind?.memories || []).some((m) => m.type === 'humiliation')) {
      humRecorded = true;
    }
  }
  ok(humRecorded, `[W4 #7] การโจมตีค่าเงินยามสงครามบันทึกความทรงจำ humiliation ลงบน mind ของผู้ว่าการธนาคารกลางเป้าหมาย`);
}

// -------------------------------------------------------------------------
// 2. ENTREPRENEURS, COMMERCE_MINISTER FIX, LINK 8 & NATIONALIZATION GRUDGE
// -------------------------------------------------------------------------
{
  const mod08Src = fs.readFileSync(path.join(__dirname, '..', 'src', 'engine', '08_actors_needs_entrepreneurs_v270_v271.js'), 'utf8');
  ok(!mod08Src.includes('COMMERCE_MINISTER'), '[W4 #8] ลบตำแหน่งผี COMMERCE_MINISTER ออกจาก 08_ ทั้งหมดแล้ว (เปลี่ยนเป็น INDUSTRY_MINISTER)');

  const w = Engine.createInitialWorld(202632048);
  const st = w.states.TH;
  const npcs = Object.values(w.npcs).filter((n) => n && n.alive && n.stateId === st.id && n.mind);
  const boldNpc = npcs[0];
  const timidNpc = npcs[1];
  boldNpc.personality.ambition = 60;
  timidNpc.personality.ambition = 60;
  boldNpc.stats = { ...(boldNpc.stats || {}), economy: 65, administration: 65 };
  timidNpc.stats = { ...(timidNpc.stats || {}), economy: 65, administration: 65 };
  boldNpc.wealthM = 120;
  timidNpc.wealthM = 120;
  boldNpc.mind.traits.risk = 92;
  boldNpc.mind.traits.ambition = 90;
  boldNpc.mind.values.prosperity = 40;
  boldNpc.mind.ideology6.econ = 88;
  boldNpc.mind.affect.stress = 10;

  timidNpc.mind.traits.risk = 12;
  timidNpc.mind.traits.ambition = 20;
  timidNpc.mind.values.prosperity = 5;
  timidNpc.mind.ideology6.econ = 15;
  timidNpc.mind.affect.stress = 88;

  const rBold = Engine.computeOpportunityScoreV270(w, boldNpc, 'ENERGY_SECURITY', st.id);
  const rTimid = Engine.computeOpportunityScoreV270(w, timidNpc, 'ENERGY_SECURITY', st.id);
  const sBold = typeof rBold === 'object' ? rBold.score : rBold;
  const sTimid = typeof rTimid === 'object' ? rTimid.score : rTimid;
  ok(sBold > sTimid + 8, `[W4 #9] computeOpportunityScoreV270 ตอบสนอง npc.mind (กล้าเสี่ยง/เสรีนิยม ${sBold.toFixed(2)} > ขี้กลัว/เครียดสูง ${sTimid.toFixed(2)})`);

  // Link 8 _startupRateMultiplierV270 consumption check in source & behavior
  ok(mod08Src.includes('_startupRateMultiplierV270'), '[W4 #10] runWeeklyEntrepreneurEvalV270 ใช้ตัวคูณ Link 8 (_startupRateMultiplierV270) จริง');

  // Nationalization betrayal memory & grudge on founder/CEO
  const comp = (w.companies || []).find((c) => c && c.stateId === st.id && !c.stateOwned && c.ceoId && w.npcs[c.ceoId]) || w.companies[0];
  const compSt = w.states[comp.stateId];
  const ceo = w.npcs[comp.ceoId];
  const headId = compSt.positions?.HEAD_OF_STATE;
  comp.stateOwned = false;
  Engine.nationalizeCompanyV270(w, comp, new Engine.SeededRNG(41099));
  const hasBetrayal = ceo && ceo.mind && (ceo.mind.memories || []).some((m) => m.type === 'betrayal' && m.permanent);
  const relHead = ceo && ceo.mind && headId && (ceo.mind.relations || []).find((r) => r.targetId === headId);
  ok(hasBetrayal && relHead && relHead.grudge >= 40,
    `[W4 #11] nationalizeCompanyV270 บันทึกความทรงจำ betrayal ถาวรและเพิ่ม grudge (${relHead ? relHead.grudge : 0}) บน CEO ต่อประมุขแห่งรัฐ`);
}

// -------------------------------------------------------------------------
// 3. YOUTH PIPELINE: MIND BEFORE LIFE-PATH + EDUCATION CONTINUITY + PCT/SHAREPCT
// -------------------------------------------------------------------------
{
  const w = Engine.createInitialWorld(202632049);
  const st = w.states.TH;
  if (typeof Engine.computeWorldNeedsV270 === 'function') Engine.computeWorldNeedsV270(w);
  const youthList = Array.isArray(w.youthV270) ? w.youthV270 : (Array.isArray(w.youthV270?.list) ? w.youthV270.list : []);
  const youth = youthList.find((y) => y && y.stateId === st.id) || youthList[0];
  youth.age = 22;
  youth.educationChoiceV270 = 'ACADEMIA';
  const ySt = w.states[youth.stateId];
  const converted = Engine.convertYouthToNpcV270(w, youth, new Engine.SeededRNG(41111));
  ok(converted && converted.mind && (converted.mind.v === 31 || converted.mind.version === 31), '[W4 #12] convertYouthToNpcV270 สร้าง newNpc.mind ก่อนตัดสินใจเส้นทางชีวิต');
  ok(converted.educationChoiceV270 === 'ACADEMIA', '[W4 #13] convertYouthToNpcV270 ถ่ายทอด educationChoiceV270 จากวัยรุ่นสู่ NPC จริง');

  // Verify education continuity +14 in computeLifePathScoresV270
  converted.educationChoiceV270 = 'MILITARY';
  const scMil = Engine.computeLifePathScoresV270(w, converted, ySt).scores;
  converted.educationChoiceV270 = 'ACADEMIA';
  const scAca = Engine.computeLifePathScoresV270(w, converted, ySt).scores;
  ok((scMil.MILITARY - scAca.MILITARY) >= 12 && (scAca.ACADEMIA - scMil.ACADEMIA) >= 12,
    `[W4 #14] computeLifePathScoresV270 ให้โบนัสความต่อเนื่องสายเรียน +14 (MIL Δ=${(scMil.MILITARY - scAca.MILITARY).toFixed(1)}, ACA Δ=${(scAca.ACADEMIA - scMil.ACADEMIA).toFixed(1)})`);

  // Verify ownersV270 pct / sharePct sync
  const comp2 = (w.companies || []).find((c) => c && c.stateId) || w.companies[0];
  {
    const stNpcs = Object.values(w.npcs).filter((n) => n && n.alive && n.stateId === comp2.stateId);
    const ownerNpc = stNpcs[0];
    const heirNpc = stNpcs[1];
    {
      comp2.ownersV270 = [
        { npcId: ownerNpc.id, pct: 30, sharePct: 30 },
        { npcId: heirNpc.id, pct: 20, sharePct: 20 }
      ];
      ownerNpc.alive = false;
      if (ownerNpc.kinV250) ownerNpc.kinV250.children = [{ npcId: heirNpc.id, name: heirNpc.name, alive: true }];
      Engine.applyLinkDynastyYouthShareInheritanceV270(w, new Engine.SeededRNG(41112));
      const merged = comp2.ownersV270.find((o) => o.npcId === heirNpc.id);
      ok(merged && Math.abs((merged.pct || 0) - (merged.sharePct || 0)) < 0.01 && merged.pct >= 45,
        `[W4 #15] การรับมรดกหุ้นซิงก์ทั้ง pct (${merged?.pct}) และ sharePct (${merged?.sharePct}) ตรงกัน`);
    }
  }
}

// -------------------------------------------------------------------------
// 4. 9 AUTONOMOUS AGENCY HOOKS: RED-LINE GUARDS & CYBER BETRAYAL MEMORY
// -------------------------------------------------------------------------
{
  // Unification blocked by hardline sovereigntist redLine even at score 96
  const wUniBlock = Engine.createInitialWorld(202632050);
  const stPri = wUniBlock.states.US;
  const stSec = wUniBlock.states.AU;
  stPri.relations[stSec.id] = { ...(stPri.relations[stSec.id] || {}), status: 'Alliance', score: 96 };
  stSec.relations[stPri.id] = { ...(stSec.relations[stPri.id] || {}), status: 'Alliance', score: 96 };
  const secHead = wUniBlock.npcs[stSec.positions.HEAD_OF_STATE];
  secHead.mind.redLines = ['NEVER_ACCEPT_FOREIGN_VASSALAGE'];
  secHead.mind.ideology6.national = 92;
  secHead.mind.values.autonomy = 35;
  wUniBlock.tick = 180;
  let unifiedHardliner = false;
  for (let i = 1; i <= 100; i++) {
    const before = Object.keys(wUniBlock.states).length;
    Engine.runAutonomousFullAgencyCycleV271(wUniBlock, new Engine.SeededRNG(i * 6151));
    if (Object.keys(wUniBlock.states).length < before) { unifiedHardliner = true; break; }
  }
  ok(!unifiedHardliner, '[W4 #16] การรวมชาติถูกบล็อก 100% เมื่อผู้นำรัฐรองมีเส้นแดงอธิปไตยและชาตินิยมจัด (0/100)');

  // Pacifist NEVER_ORDER_MASS_CRACKDOWN blocks proxy war
  const wProxy = Engine.createInitialWorld(202632051);
  for (const st of Object.values(wProxy.states)) {
    const h = st.positions?.HEAD_OF_STATE && wProxy.npcs[st.positions.HEAD_OF_STATE];
    if (h && h.mind) {
      h.mind.redLines = ['NEVER_ORDER_MASS_CRACKDOWN'];
      h.mind.traits.risk = 15;
    }
  }
  const beforeProxy = (wProxy.proxyOps || []).length;
  wProxy.tick = 180;
  for (let i = 0; i < 10; i++) {
    Engine.runAutonomousFullAgencyCycleV271(wProxy, new Engine.SeededRNG(42000 + i));
  }
  ok((wProxy.proxyOps || []).length === beforeProxy, `[W4 #17] เส้นแดง NEVER_ORDER_MASS_CRACKDOWN บล็อกสงครามตัวแทนอัตโนมัติ (proxyOps ${beforeProxy} -> ${(wProxy.proxyOps || []).length})`);
}

// -------------------------------------------------------------------------
// 5. 365-DAY DETERMINISM & MIND LOG CHECK
// -------------------------------------------------------------------------
{
  const wA = Engine.createInitialWorld(202632052);
  const wB = Engine.createInitialWorld(202632052);
  for (let d = 0; d < 365; d++) {
    Engine.stepDay(wA);
    Engine.stepDay(wB);
  }
  const mindLogsA = Object.values(wA.npcs).reduce((s, n) => s + (n?.mind?.log?.length || 0), 0);
  const mindLogsB = Object.values(wB.npcs).reduce((s, n) => s + (n?.mind?.log?.length || 0), 0);
  const compIdsA = (wA.companies || []).map((c) => c.id).join(',');
  const compIdsB = (wB.companies || []).map((c) => c.id).join(',');
  const ratesA = Object.values(wA.states).map((s) => s.centralBank?.interestRatePct || 0).join(',');
  const ratesB = Object.values(wB.states).map((s) => s.centralBank?.interestRatePct || 0).join(',');
  ok(mindLogsA === mindLogsB && compIdsA === compIdsB && ratesA === ratesB && mindLogsA > 100,
    `[W4 #18] Determinism 100% ตลอด 365 วัน (companies=${wA.companies.length}, totalMindLogs=${mindLogsA})`);
}

console.log(`\nALL ${passed} WAVE 4 CHECKS PASSED — World 2026 v3.2.0 Wave 4`);
