'use strict';
const fs = require('fs');
const path = require('path');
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

console.log('=== PR-305 REGRESSION SUITE (Thai Localization/Enums, Search Focus Fix, Mobile 360px+ & Symmetric City Graph) ===');

// 1. 100% Symmetric City Graph on Day 0
const w = Engine.createInitialWorld(2026305);
const cities = Object.values(w.cities);
let totalEdges = 0;
let asymmetricEdges = 0;
let selfLoops = 0;
let danglingEdges = 0;
let routeMismatch = 0;

for (const a of cities) {
  const conns = a.connectedCityIds || [];
  if ((a.strategicRoutes || []).length !== conns.length) routeMismatch++;
  for (const bId of conns) {
    totalEdges++;
    if (bId === a.id) selfLoops++;
    const b = w.cities[bId];
    if (!b) {
      danglingEdges++;
      continue;
    }
    if (!(b.connectedCityIds || []).includes(a.id)) asymmetricEdges++;
  }
}

assert(cities.length >= 470, `World has full city graph (${cities.length} cities, ${totalEdges} directed edges)`);
assert(asymmetricEdges === 0, `City graph is 100% symmetric on Day 0 (asymmetric=${asymmetricEdges}/${totalEdges})`);
assert(selfLoops === 0, `Zero self-loops in city graph (selfLoops=${selfLoops})`);
assert(danglingEdges === 0, `Zero dangling city IDs in city graph (dangling=${danglingEdges})`);
assert(routeMismatch === 0, `strategicRoutes matches connectedCityIds 1:1 across all cities (mismatches=${routeMismatch})`);

// 2. Symmetry preserved after createCustomCity
const custom = Engine.createCustomCity(w, { stateId: 'JP', name: 'เมืองทดสอบสมมาตร', x: 820, y: 210 });
assert(!!custom && (custom.connectedCityIds || []).length >= 2, `createCustomCity connects new city (${custom?.connectedCityIds?.length} edges)`);
let customAsym = 0;
for (const a of Object.values(w.cities)) {
  for (const bId of (a.connectedCityIds || [])) {
    const b = w.cities[bId];
    if (!b || !(b.connectedCityIds || []).includes(a.id)) customAsym++;
  }
}
assert(customAsym === 0, `City graph remains 100% symmetric after createCustomCity (asymmetric=${customAsym})`);

// 3. UI & HTML checks
const uiSrc = fs.readFileSync(path.join(__dirname, '../src/ui.js'), 'utf8');
const htmlSrc = fs.readFileSync(path.join(__dirname, '../index.html'), 'utf8');
const htmlTemplate = htmlSrc.split('<script>')[0];

assert(uiSrc.includes('function thEnum('), 'Central thEnum Thai localization dictionary defined in ui.js');
assert(uiSrc.includes('function renderSafeBold('), 'Safe bold helper renderSafeBold defined in ui.js');
assert(!uiSrc.includes('ASEAN_TH') && uiSrc.includes('SE_ASIA:'), 'ASEAN_TH renamed to neutral SE_ASIA in ui.js');
assert(!htmlTemplate.includes('ASEAN_TH') && htmlTemplate.includes('value="SE_ASIA"'), 'ASEAN_TH renamed to SE_ASIA in index.html');
assert(uiSrc.includes("refreshed.setSelectionRange(caret, caret)"), 'Search input focus & caret preservation wired in ui.js');
assert(uiSrc.includes('#compactBottomNav [data-bottom-nav]'), 'switchMainTab bottom nav highlight scoped to #compactBottomNav');
assert(uiSrc.includes("ev.key === 'Escape'"), 'Global Escape key close handler wired in ui.js');
assert(htmlTemplate.includes('grid-cols-5 sm:grid-cols-9'), 'Mobile 360px+ compactBottomNav uses grid-cols-5 sm:grid-cols-9');
assert(htmlTemplate.includes('min-h-[42px]'), 'Bottom nav buttons meet >=42px touch target height');
assert(htmlTemplate.includes('max-h-[75dvh] overflow-y-auto') && htmlTemplate.includes('z-[60]'), 'bottomNavMoreDrawer is scrollable with z-[60]');
assert(htmlTemplate.includes('role="dialog"'), 'bottomNavMoreDrawer has dialog ARIA role');

console.log(`\nSummary: ${passed} PASS, ${failed} FAIL`);
process.exit(failed > 0 ? 1 : 0);
