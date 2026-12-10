// Targeted Regression Tests for Phase 1 PR-103 (v2.7.2)
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const Engine = require('../src/engine.js');

const ROOT = path.resolve(__dirname, '..');
const engineSrc = fs.readFileSync(path.join(ROOT, 'src/engine.js'), 'utf8');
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

console.log('=== PR-103 REGRESSION SUITE ===');

// 1. holdParliamentSession under low approval/stability at 480-cap produces 0 dual HEAD_OF_STATE (R2W4-10-02)
const w = Engine.createInitialWorld(202611717);
const st = w.states.US;
st.approval = 25;
st.stability = 30;
while (w.chronicle.length < 480) Engine.addChronicle(w, 'DIPLOMACY', 'Filler event', 'US');
const preHeadId = st.positions.HEAD_OF_STATE;
const res = Engine.holdParliamentSession(w, 'US', 'auto');
const aliveHosCount = Object.values(w.npcs).filter((n) => n && n.alive && !n.retired && n.stateId === 'US' && n.positionId === 'HEAD_OF_STATE').length;
const curHeadNpc = w.npcs[st.positions.HEAD_OF_STATE];
check('holdParliamentSession(auto) at 480-cap has <= 1 alive HEAD_OF_STATE (0 dual HOS)', aliveHosCount <= 1, `aliveHosCount=${aliveHosCount}`);
check('Current st.positions.HEAD_OF_STATE is alive and not retired', curHeadNpc && curHeadNpc.alive && !curHeadNpc.retired && curHeadNpc.positionId === 'HEAD_OF_STATE');
check('No leaked fake legacy "[มติรัฐสภาเปลี่ยนขั้วรัฐบาล!]" entry', !w.chronicle.some((e) => e && String(e.text || '').includes('มติรัฐสภาเปลี่ยนขั้วรัฐบาล!')));
check('No Korean typo 통과 in src/engine.js', !engineSrc.includes('통과'));

// 2. Zero EMPTY_CATCH blocks in src/engine.js and btnSaveWorldJson (W4-10-05, R2W4-09-06)
const emptyCatchesEngine = engineSrc.match(/catch\s*\([^)]*\)\s*\{\s*\}/g) || [];
check('0 empty catch {} blocks remain in src/engine.js', emptyCatchesEngine.length === 0, `found=${emptyCatchesEngine.length}`);
check('btnSaveWorldJson handles QuotaExceededError explicitly', uiSrc.includes('QuotaExceededError') && uiSrc.includes("console.warn('[World2026UI] localStorage save failed:'"));
check('_seedSnapshotCacheV270 restores caches in finally', /_seedSnapshotCacheV270\.set\([\s\S]{0,250}finally\s*\{[\s\S]{0,200}world\._summaryCache\s*=\s*s1/.test(engineSrc));

// 3. Stored XSS escaping in src/ui.js (W3-07-03, R2W3-07-06)
check('ui.js declares escapeHtml and escapeAttr', uiSrc.includes('function escapeHtml(') && uiSrc.includes('const escapeAttr = escapeHtml;'));
check('ui.js L3359 no longer passes raw <b> tag to entLink', !uiSrc.includes("entLink(`faction:${f.name}`, `<b>"));

// Extract & test escapeHtml, entLink, and linkifySimulationText in isolated VM sandbox
const escapeMatch = uiSrc.match(/function escapeHtml\(str\)\s*\{[\s\S]*?\n  \}/);
const entLinkMatch = uiSrc.match(/function entLink\([^)]*\)\s*\{[\s\S]*?\n  \}/);
const linkifyMatch = uiSrc.match(/function linkifySimulationText\(rawText\)\s*\{[\s\S]*?\n  \}/);
check('Extracted escapeHtml, entLink, linkifySimulationText for VM test', Boolean(escapeMatch && entLinkMatch && linkifyMatch));

const sandbox = {
  buildEntityTokenDictionary: () => [{ text: 'United States', uri: 'state:US" onclick="alert(1)' }]
};
vm.runInNewContext(`${escapeMatch[0]}\nconst escapeAttr = escapeHtml;\n${entLinkMatch[0]}\n${linkifyMatch[0]}`, sandbox);

const xssPayload = 'United States <img src=x onerror=alert(1)> " onmouseover="alert(2)';
const linked = sandbox.linkifySimulationText(xssPayload);
check('linkifySimulationText escapes <img and attribute breakouts', !linked.includes('<img') && !linked.includes('onclick="alert(1)') && linked.includes('&lt;img') && linked.includes('&quot;'));
const entLinked = sandbox.entLink('state:US" onclick="x', '<script>alert(1)</script>');
check('entLink escapes uri and label', !entLinked.includes('<script>') && !entLinked.includes('onclick="x') && entLinked.includes('&lt;script&gt;'));

console.log(`\nPR-103 Regression Summary: ${pass} PASS`);
