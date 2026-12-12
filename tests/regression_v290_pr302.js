'use strict';
const Engine = require('../src/engine.js');

let passed = 0;
let failed = 0;
function assert(cond, msg) {
  if (cond) {
    passed++;
    console.log(`  PASS  ${msg}`);
  } else {
    failed++;
    console.error(`  FAIL  ${msg}`);
  }
}

console.log('=== PR-302 REGRESSION SUITE (Superpower Cartels & Q1-Q4 Starvation) ===');

// 1. deriveDomainRng & getShuffledIds canonical insertion-order invariance
const r1 = Engine.deriveDomainRng(2026, 42, 'ai_stagger').next();
const r2 = Engine.deriveDomainRng(2026, 42, 'ai_stagger').next();
const r3 = Engine.deriveDomainRng(2026, 42, 'different_domain').next();
assert(r1 === r2 && r1 !== r3, 'deriveDomainRng is deterministic and domain-isolated');

const objA = { US: 1, CN: 2, TH: 3, JP: 4, DE: 5, BR: 6, ZA: 7, VN: 8 };
const objB = { VN: 8, ZA: 7, BR: 6, DE: 5, JP: 4, TH: 3, CN: 2, US: 1 };
const shufA = Engine.getShuffledIds(objA, 2026, 99, 'test_shuffle');
const shufB = Engine.getShuffledIds(objB, 2026, 99, 'test_shuffle');
assert(JSON.stringify(shufA) === JSON.stringify(shufB), `getShuffledIds is 100% insertion-order invariant (${shufA.join(',')})`);
assert(shufA.join(',') !== Object.keys(objA).sort().join(','), 'getShuffledIds actually shuffles rather than staying alphabetical');

// 2. Dynamic arms exporter predicate (mid-tier state boosted to defenseIndustry=85 can export)
const w1 = Engine.createInitialWorld(2026302);
const vn = w1.states.VN;
vn.defenseIndustry = 85;
vn.techLevel = 84;
vn.gdpB = 600;
assert(Engine.isMajorArmsExporter(vn) === true, 'Dynamic isMajorArmsExporter accepts VN once defenseIndustry >= 75');
const dynPkg = Engine.buildDynamicArmsPackage(vn);
assert(dynPkg && dynPkg.sellerId === 'VN' && dynPkg.costB >= 26 && dynPkg.costB <= 46, `buildDynamicArmsPackage builds valid package for VN (costB=${dynPkg?.costB})`);
w1.states.TH.treasuryB = 200;
w1.states.TH.relations.VN = { score: 80, status: 'Peace' };
vn.relations.TH = { score: 80, status: 'Peace' };
const deal = Engine.executeInternationalArmsDeal(w1, 'TH', 'VN');
assert(deal && deal.ok === true, `executeInternationalArmsDeal succeeds with dynamic exporter VN (${deal?.reason || 'ok'})`);

// 3. Dynamic nuclear sanctioners (no dead 'EU', respects gdpB/warheads & relations)
const w2 = Engine.createInitialWorld(2026303);
const targetNuc = w2.states.VN;
targetNuc.treasuryB = 300;
targetNuc.nuclear = targetNuc.nuclear || { programProgress: 60, warheads: 0, defcon: 5, sanctionedBy: [] };
targetNuc.nuclear.programProgress = 60;
targetNuc.nuclear.sanctionedBy = [];
// Make a major power hostile (< 60) and another allied
w2.states.US.relations.VN = targetNuc.relations.US = { score: 30, status: 'Hostile' };
w2.states.CN.relations.VN = targetNuc.relations.CN = { score: 85, status: 'Alliance' };
Engine.advanceNuclearProgram(w2, 'VN');
assert(!targetNuc.nuclear.sanctionedBy.includes('EU'), 'advanceNuclearProgram never adds dead EU id to sanctionedBy');
assert(targetNuc.nuclear.sanctionedBy.includes('US'), 'advanceNuclearProgram includes non-allied major power US');
assert(!targetNuc.nuclear.sanctionedBy.includes('CN'), 'advanceNuclearProgram excludes allied major power CN');

// 4. Dynamic sovereign creditors (no hardcoded 10-state cartel)
const w3 = Engine.createInitialWorld(2026304);
const brCreds = Object.keys(w3.states.BR.sovereignDebt?.foreignCreditors || {});
assert(brCreds.length >= 1 && brCreds.length <= 4, `ensureGlobalFinanceAndCurrencyV210 assigns dynamic foreign creditors (${brCreds.join(',')})`);
assert(!brCreds.includes('BR'), 'State is never its own foreign creditor');

// 5. pickDefectionHostV240 diversity (no single-state > 45% monopoly across 30 origins)
const hostCounts = {};
const sampleOrigins = Object.keys(w3.states).sort().slice(0, 30);
for (const sid of sampleOrigins) {
  const h = Engine.pickDefectionHostV240(w3, sid);
  if (h && h.id) hostCounts[h.id] = (hostCounts[h.id] || 0) + 1;
}
const maxHostCount = Math.max(0, ...Object.values(hostCounts));
const uniqueHosts = Object.keys(hostCounts).length;
assert(uniqueHosts >= 4 && maxHostCount <= 14, `pickDefectionHostV240 spreads hosts across ${uniqueHosts} states (max=${maxHostCount}/30)`);

// 6. rollAssassinationAttributionV240 never falls back to 'US' on isolated world
const tinyWorld = { seed: 2026, states: { SOLO: { id: 'SOLO', relations: {}, rivalries: [] } }, npcs: { N1: { id: 'N1', stateId: 'SOLO' } } };
let sawUSFallback = false;
for (let k = 0; k < 20; k++) {
  const attr = Engine.rollAssassinationAttributionV240(tinyWorld, { id: 'P_' + k, targetId: 'N1', sponsorStateId: 'SOLO' });
  if (attr.attributedStateId === 'US') sawUSFallback = true;
}
assert(!sawUSFallback, 'rollAssassinationAttributionV240 never falls back to hardcoded US');

// 7. Scheduled vs direct call on applyLinkPartyHouseV260 (preserves [V2.6.0 #16] while stopping scheduled inflation)
const wParty = Engine.createInitialWorld(2026305);
// Clear houses feuds/patron links temporarily to test count===0 path
if (wParty.kinV250 && wParty.kinV250.houses) {
  Object.values(wParty.kinV250.houses).forEach((h) => { h.patronPartyId = null; });
}
const beforeFires = wParty.partyV260?.stats?.linkFires?.PARTY_HOUSE || 0;
const schedRes = Engine.applyLinkPartyHouseV260(wParty, null, { scheduled: true });
const midFires = wParty.partyV260?.stats?.linkFires?.PARTY_HOUSE || 0;
const directRes = Engine.applyLinkPartyHouseV260(wParty);
const afterFires = wParty.partyV260?.stats?.linkFires?.PARTY_HOUSE || 0;
assert(schedRes && (schedRes.count === 0 ? midFires === beforeFires : true), `Scheduled applyLinkPartyHouseV260 does not inflate on 0-count (schedCount=${schedRes?.count})`);
assert(directRes && directRes.count >= 1 && afterFires > midFires, `Direct applyLinkPartyHouseV260 preserves [V2.6.0 #16] compat (directCount=${directRes?.count})`);

// 8. A/B Reversed State-Key Insertion-Order Symmetry Test (180 ticks)
const wA = Engine.createInitialWorld(2026306);
const wB = Engine.createInitialWorld(2026306);
// Reverse wB.states insertion order
const revStates = {};
Object.keys(wB.states).reverse().forEach((k) => { revStates[k] = wB.states[k]; });
wB.states = revStates;

for (let d = 0; d < 180; d++) {
  Engine.stepDay(wA);
  Engine.stepDay(wB);
}
const nanA = Object.values(wA.states).some((s) => !Number.isFinite(s.gdpB) || !Number.isFinite(s.treasuryB));
const nanB = Object.values(wB.states).some((s) => !Number.isFinite(s.gdpB) || !Number.isFinite(s.treasuryB));
assert(!nanA && !nanB, '180-tick A/B reversed-key worlds have zero NaN');

const sumGdpA = Object.values(wA.states).reduce((acc, s) => acc + (s.gdpB || 0), 0);
const sumGdpB = Object.values(wB.states).reduce((acc, s) => acc + (s.gdpB || 0), 0);
const gdpDiffPct = Math.abs(sumGdpA - sumGdpB) / Math.max(1, sumGdpA) * 100;
assert(gdpDiffPct < 5.0, `A/B reversed-key global GDP divergence < 5% (${gdpDiffPct.toFixed(2)}%)`);

// Check Q1 vs Q4 state activity distribution in wA (no total Q4 starvation)
const stateIds = Object.keys(wA.states);
const q4Ids = new Set(stateIds.slice(Math.floor(stateIds.length * 0.75)));
const q4Events = (wA.chronicle || []).filter((e) => e && e.stateId && q4Ids.has(e.stateId)).length;
assert(q4Events > 0, `Q4 states remain active in 180-tick Chronicle (q4Events=${q4Events})`);

console.log(`\nSummary: ${passed} PASS, ${failed} FAIL`);
process.exit(failed > 0 ? 1 : 0);
