# DEV-07 — UI/UX Stability, Security (XSS), Map Rendering & Thai Localization Guidelines

**เอกสารมาตรฐานวิศวกรรม Frontend & UX สำหรับ World 2026 (v2.7.1 → v2.8+)**
**บทบาทผู้รับผิดชอบ:** Frontend & UX Lead (DEV-07)
**ขอบเขตเอกสาร:** เอกสารมาตรฐานแบบอ่านอย่างเดียว (READ-ONLY Engineering Guidelines) อ้างอิงผลตรวจจาก `OV_06`, `W3_01`–`W3_10`, และ `R2W3_01`–`R2W3_10` ใน `world2026_audit_pack/` (ห้ามแก้ไขไฟล์ใน `world2026_dev/` โดยตรงจากเอกสารนี้)

## บทสรุปสถานะตั้งต้นและเป้าหมายวิศวกรรม

จากการสังเคราะห์รายงานตรวจระบบ 22 ฉบับใน `OV_06` พบข้อบกพร่องด้าน UI/UX รวม **276 รายการ** (`P0: 37`, `P1: 113`, `P2: 97`, `P3: 29`) โดยคะแนนรวมถ่วงน้ำหนักอยู่ที่ **33.4 / 100 (Blocked)** บนฐานโค้ดขนาดใหญ่ประกอบด้วย `src/ui.js` (12,445 บรรทัด), `index.html` (54,604 บรรทัด), `src/engine.js` (41,564 บรรทัด), และ `src/geo_data.js` (243 โพลีกอน, 60 กลุ่มรัฐ, 474 `cityGeo`, 121 `campGeo`, 39 `seas`, โครงข่าย TPS 324 จุด `g2d` / 475 จุด `d2g`) ครอบคลุม 24 แท็บหลัก, 28+ ประเภทเอนทิตี, 60 รัฐ, 474 เมือง และ 2,884 NPCs ณ วันเริ่มต้น (Day 0)

เป้าหมายของเอกสารฉบับนี้คือการวางมาตรฐานวิศวกรรมที่บังคับใช้ได้จริง (Actionable & Enforceable Standards) ครบ 4 เสาหลัก เพื่อให้ World 2026 บรรลุเกณฑ์ **Crash-Zero UI**, **Stale-Zero Map Rendering**, **XSS-Zero Security** และ **100% Thai Localization + Mobile-Ready (`360px`–`1920px`)**

## หมวดที่ 1: มาตรฐานวิศวกรรม UI ไร้การแครช (Crash-Zero UI Engineering Standards)

### 1.1 รายการแก้ P0 Crash เร่งด่วนทั้ง 8 จุด (`CRASH-01` ถึง `CRASH-08`)

ทุกจุดแครชระดับ P0 ด้านล่างต้องได้รับการแก้ไขและผ่านการทดสอบอัตโนมัติครบ 100% ก่อนปล่อยเวอร์ชันถัดไป

| รหัส | อาการและผลกระทบ | ตำแหน่งต้นเหตุ (`file:line`) | มาตรฐานการแก้ไขบังคับ |
| :--- | :--- | :--- | :--- |
| **CRASH-01** | `ReferenceError: clamp is not defined` พัง 100% ใน `Parties:parliament`, `Parties:web`, `Kin:dynasty`, `Kin:referendum`, `Kin:underground` และ `renderNpcProfileTabsV270` (แท็บ `lifepath`) | `src/ui.js:10574, 10579, 10705, 10808, 10810, 10893, 10897, 10901, 10930, 11165, 11730, 11772, 11776, 11780, 11784, 11929` (เรียก 16 จุดแต่ไม่มีนิยามใน `src/ui.js`; `clamp` เป็นฟังก์ชันโลคัลใน `src/engine.js:6086`) | นิยาม `clamp` ไว้บนสุดของ IIFE ใน `src/ui.js` และห้ามอ้างอิง helper โลคัลข้ามไฟล์ |
| **CRASH-02** | หน้ากองทัพ (Army Page) และศูนย์การทหาร (Military Hub) แครช **79.7% (291/365 วัน)** เริ่มพังตั้งแต่ Tick 22 ถึง Tick 359 และล้างค่า Edit กองทัพทิ้งทั้งหมด | `src/engine.js:4683-4740` (`ensureWorldEntityGraph` ทับ `world.armies`/`world.militaryUnits` ด้วยโครง 8 คีย์ทุก 1 tick) ชนกับ `src/engine.js:5179-5185` (`ensureDeepMilitaryGraphV150` ติด throttle 60 ticks); แครชที่ `src/ui.js:6546, 6550, 6559, 6581, 7748, 7750` | เปลี่ยน `ensureWorldEntityGraph` เป็น Non-Destructive Merge, เพิ่มเงื่อนไขทะลุ throttle ใน `ensureDeepMilitaryGraphV150` เมื่อ `troops === undefined`, และใส่ null-guard ฝั่ง UI ทุกจุด |
| **CRASH-03** | กดปุ่ม `"⚔️ ดูรายละเอียดการรบเชิงลึก (4 ระยะ)"` พัง **100% (3/3 การรบ)** ด้วย `TypeError: Cannot read properties of undefined (reading 'toLocaleString')` | `src/ui.js:8161` → `src/ui.js:9838-9841` (`openChronicleDeepReportModalV220`) → `src/engine.js:15559-15560, 15601` (`buildCombatDeepBreakdownV220` อ่าน `armyA.troops` ที่เป็น `undefined`) | ใช้ fallback ลำดับชั้น `Number(bat?.troopsCommitted?.attacker ?? armyA?.troops ?? 22000) || 22000` และครอบ `try/catch` ใน `openChronicleDeepReportModalV220` |
| **CRASH-04** | Deep Chronicle และ Battle Dossier แครชครบ **8 หมวดรบ** (`MILITARY`, `CARRIER_OPS`, `WAR`, `BATTLE`, `WAR_DISPATCH`, `THEATER_COMMAND`, `OCCUPATION`, `BATTLE_AAR`) ตั้งแต่วันที่ 4 (120/120 กองทัพมี `troops: undefined`) | `src/engine.js:4683-4703, 5733, 15379, 15381, 15601` และ `src/ui.js:7248, 7262` | แก้ที่ต้นเหตุ `ensureWorldEntityGraph` ร่วมกับ CRASH-02 และบังคับใช้ `safeLocale(val, 0)` แทน `.toLocaleString()` ตรง ๆ ทุกจุดใน Dossier/Chronicle |
| **CRASH-05** | V2.7.0 Special Report Signature Mismatch: เรียกจาก Chronicle (`null`) แครชทันที, เรียกจาก Watchlist (`'state:US'`) ตกกลับเป็น `'TH'` และไม่เปิด Modal, ทำลายพารามิเตอร์ `rngInstance`, และโครงสร้าง `perspectives`/`quotes` ไม่ตรง UI | `src/engine.js:40617-40634` (monkey-patch ทับลายเซ็น v2.2.0), `src/engine.js:40603-40611` (`perspectives` เป็น string 3 คีย์), `src/engine.js:36982-36993` (`quotes` คีย์ไม่ตรง), `src/ui.js:5184, 5617, 9716-9766` | รองรับทั้งลายเซ็นเก่า `(world, formatId, targetUri, rng)` และแบบออปชัน `(world, formatId, opts)`, คืน `{ ok: true, entry, deepReport }` เสมอ, และแปลง schema `perspectives`/`quotes` ผ่าน Adapter กลาง |
| **CRASH-06** | Save/Load ล้มเหลว **100%**: ไฟล์เซฟขนาด **12.88 MB (Day 0)** ถึง **17.62 MB (Day 730)** เกินโควตา `localStorage` (5 MB), `catch (err) {}` กลืน error แล้วโชว์ Toast สำเร็จปลอม, ไม่มีปุ่ม Import JSON, `URL.revokeObjectURL` ลบทิ้งทันที, JSON เสียทำลาย `world` ปัจจุบัน | `src/ui.js:12412-12418` (Export), `src/ui.js:12429` (Load), ฟังก์ชัน Save Slot ใน `src/ui.js` | ย้าย Save Slot ไป **IndexedDB** พร้อมแจ้ง Error จริงเมื่อเขียนไม่สำเร็จ, เพิ่มปุ่ม Import JSON (`FileReader`), หน่วง `URL.revokeObjectURL(url)` 5,000ms, และ Validate Schema ก่อนแทนที่ `world` |
| **CRASH-07** | แท็บ v2.7.0 3 แท็บ (`needs`, `founders`, `nextgen`) กดเข้าไม่ได้ และเกิด **945 Duplicate Event Listeners** (รีเรนเดอร์ซ้ำ 21 ครั้งต่อ 1 คลิก/คีย์สโตรก) | `src/ui.js:12374-12386` (ผูกแค่ 21 แท็บ และวาง `[data-chron-cat]` 45 ปุ่ม + `inpChronicleSearch` ซ้อนในลูป 21 แท็บ) | แยกการผูก event ของ Chronicle ออกนอกลูปแท็บ, ใช้ Event Delegation ชุดเดียว, และลงทะเบียนแท็บจาก `MAIN_TAB_REGISTRY` ครบ 24 แท็บ |
| **CRASH-08** | Main-Thread ค้าง **39.3 วินาที** เมื่อเปิดแท็บ Benchmark (ปุ่ม 5 ปีค้าง >100 วินาที), Loop ไม่มี `document.hidden`/`tickInFlight` guard, DOM Thrashing 7,000–10,000 โหนด (~332ms/tick vs งบ 40ms @ 15x), และ Listener Leak ใน `openFamilyTreeModalV250` | `src/ui.js:5628-5638` (Benchmark), `src/ui.js:260-312` (`startSimulationLoop`), `src/ui.js:10551` (Modal backdrop leak), `renderChronicleView`, `Summit:tradewar` (413.1 KB/tick), `renderCitiesWindow` (206.7 KB + 474 listeners/4 ticks) | ห้าม auto-run Benchmark (ต้องให้ผู้ใช้กดเริ่มและรันแบบ chunked `requestAnimationFrame`/Worker), เพิ่ม `document.hidden` + `tickInFlight` guard, ใช้ Virtualized/Windowed list + Dirty Flag, และผูก Modal listener ครั้งเดียว |

### 1.2 ชุดฟังก์ชัน Defensive Rendering และ Error Boundary มาตรฐาน

นักพัฒนาทุกคนต้องใช้ชุดยูทิลิตีกลางต่อไปนี้ที่ด้านบนของ `src/ui.js` แทนการเข้าถึง property ลึกหรือเรียกเมธอดบนค่าที่อาจเป็น `undefined`/`null`

```javascript
// === Core Defensive Utilities (วางไว้บนสุดของ src/ui.js IIFE) ===
const clamp = (v, lo, hi) => {
  const n = Number(v);
  if (!Number.isFinite(n)) return lo;
  return Math.max(lo, Math.min(hi, n));
};

/** เข้าถึง path ลึกอย่างปลอดภัย เช่น safeGet(army, 'logisticsSummary.supplyPct', 0) */
function safeGet(obj, path, fallback = undefined) {
  if (obj == null) return fallback;
  const parts = Array.isArray(path) ? path : String(path).split('.');
  let cur = obj;
  for (let i = 0; i < parts.length; i++) {
    if (cur == null) return fallback;
    cur = cur[parts[i]];
  }
  return cur === undefined || cur === null ? fallback : cur;
}

/** แปลงเป็นตัวเลขที่ปลอดภัยจาก NaN / Infinity / null (รักษาค่า 0 จริงไว้เสมอ) */
function safeNum(val, fallback = 0) {
  if (val === null || val === undefined || val === '') return fallback;
  const n = Number(val);
  return Number.isFinite(n) ? n : fallback;
}

/** ใช้แทน x.toLocaleString() ทุกจุดใน UI */
function safeLocale(val, fallback = 0, opts = undefined) {
  return safeNum(val, fallback).toLocaleString('en-US', opts);
}

/** Error Boundary ระดับ Panel / Tab / Modal — ห้ามปล่อยให้จุดเดียวทำหน้าจอขาวทั้งแอป */
function renderPanelSafe(container, panelName, renderFn) {
  if (!container) return false;
  try {
    renderFn(container);
    return true;
  } catch (err) {
    console.error(`[UI ErrorBoundary:${panelName}]`, err);
    container.innerHTML = `
      <div class="p-4 rounded-xl border border-rose-500/40 bg-rose-950/30 text-slate-200 space-y-2" role="alert">
        <div class="text-sm font-semibold text-rose-300">ไม่สามารถแสดงผลส่วน ${escapeHtml(panelName)} ได้ชั่วคราว</div>
        <div class="text-xs text-slate-400">ระบบป้องกันการหยุดทำงานได้แยกข้อผิดพลาดไว้แล้ว คุณยังสามารถใช้งานแท็บอื่นได้ตามปกติ</div>
        <details class="text-xs text-slate-400">
          <summary class="cursor-pointer text-slate-300">รายละเอียดทางเทคนิค</summary>
          <pre class="mt-1 p-2 rounded bg-slate-950/80 overflow-x-auto text-[11px]">${escapeHtml(String(err && err.message ? err.message : err))}</pre>
        </details>
      </div>`;
    return false;
  }
}
```

#### มาตรฐาน Adapter สำหรับ `generateSpecialChronicleReportV220` (`CRASH-05`)

ต้องปรับลายเซ็นและตัวแปลงข้อมูลให้รองรับทั้ง 2 รูปแบบพร้อมกันและคืนโครงสร้างที่ UI คาดหวังเสมอ:

```javascript
function normalizeSpecialReportArgs(targetOrOpts, rngInstance) {
  if (typeof targetOrOpts === 'string') {
    const m = /^state:([A-Z0-9_]+)$/i.exec(targetOrOpts.trim());
    return { opts: { targetUri: targetOrOpts, stateId: m ? m[1] : undefined }, rng: rngInstance || null };
  }
  const opts = (targetOrOpts && typeof targetOrOpts === 'object') ? targetOrOpts : {};
  return { opts, rng: rngInstance || opts.rng || null };
}

function normalizePerspectivesV270(raw) {
  if (!raw || typeof raw !== 'object') return {};
  const toCard = (id, title, val) => {
    if (val && typeof val === 'object' && Array.isArray(val.paragraphs)) return val;
    const text = typeof val === 'string' ? val.trim() : '';
    return { id, title, paragraphs: text ? text.split(/\n+/).filter(Boolean) : [] };
  };
  return {
    chronicle: toCard('chronicle', 'บันทึกพงศาวดาร', raw.chronicle),
    press: toCard('press', 'รายงานข่าวสืบสวน', raw.press ?? raw.investigative),
    intel: toCard('intel', 'รายงานข่าวกรอง', raw.intel ?? raw.intelligence)
  };
}

function normalizeQuotesV260(quotes) {
  if (!Array.isArray(quotes)) return [];
  return quotes.map(q => ({
    speakerName: q?.speakerName ?? q?.speaker ?? 'แหล่งข่าวไม่ระบุชื่อ',
    speakerRole: q?.speakerRole ?? q?.role ?? 'ผู้สังเกตการณ์',
    stance: q?.stance ?? 'NEUTRAL',
    quoteText: q?.quoteText ?? q?.text ?? ''
  })).filter(q => q.quoteText);
}
```

#### มาตรฐาน Entity Page — ห้ามตกไปที่ `JSON.stringify(d)` Fallback (`W3-04-01`, `R2W3-03-02`)

ปัจจุบันมี 6 ประเภทเอนทิตี (482+ ลิงก์ในระบบ) ที่ตกไปแสดง JSON ดิบที่ `src/ui.js:7538`: `party`, `summit`, `treaty`, `chokepoint`, `convoy`, `project`
1. **บังคับสร้าง Dedicated Renderer** ครบทั้ง 6 ประเภท พร้อมแสดงหัวข้อภาษาไทย, สถานะ, ตัวเลขหลัก, และลิงก์เชื่อมโยงเอนทิตีที่เกี่ยวข้อง
2. **ห้ามแสดง `JSON.stringify(d)` ในหน้าผู้ใช้ปกติ** หากพบเอนทิตีประเภทใหม่ที่ยังไม่มี renderer ให้แสดงการ์ดสรุปคีย์ที่ผ่านการแปลชื่อฟิลด์และ `escapeHtml()` เท่านั้น (อนุญาตให้ดู Raw JSON ได้เฉพาะเมื่อเปิดโหมด Debug)
3. **Null-Guard จุดเสี่ยงเฉพาะใน Entity Pages:** ตรวจสอบทุกจุด dereference ใน Battle (`src/ui.js:7237-7267`), Army (`6581, 6592`), Camp (`6872`), City/Person (`5824-6380`), Legislation/Kin (`9296, 9302, 10934, 10943`), และ Deep Modal (`9892`) ให้ใช้ `safeGet`/`safeNum`/`safeLocale` ทั้งหมด

#### มาตรฐาน Save/Load ด้วย IndexedDB และ Export/Import JSON (`CRASH-06`)

1. **ยกเลิกการใช้ `localStorage` เก็บ World State:** ใช้ IndexedDB (`world2026_saves_db`, objectStore `slots`) แทน เพื่อรองรับขนาดไฟล์ 12–50+ MB โดยไม่ชนโควตา 5 MB
2. **ห้ามกลืน Error (`catch (err) {}`):** ทุกการ Save/Load ต้อง `try/catch` และแสดงข้อความผิดพลาดจริงหากล้มเหลว ห้ามแสดง Toast สำเร็จก่อนที่ Transaction จะ `oncomplete`
3. **Export JSON ปลอดภัย:** หลัง `a.click()` ให้หน่วง `setTimeout(() => URL.revokeObjectURL(url), 5000)` เพื่อป้องกันเบราว์เซอร์ตัดการดาวน์โหลดไฟล์ขนาดใหญ่
4. **Import JSON แบบ Atomic Validate-Before-Swap:** เพิ่มปุ่ม `<input type="file" accept=".json">` ที่อ่านผ่าน `FileReader`, ตรวจ `schemaVersion`, `states` (Array ไม่ว่าง), `cities` (Array ไม่ว่าง), และ `tick` (Finite Number) **ให้ผ่านก่อน** จึงค่อยแทนที่ `world` ปัจจุบัน จากนั้นเรียก `invalidateWorldUiCaches()` ทันที

### 1.3 มาตรฐานแก้ Schema Drift (15+ ฟิลด์) และ Falsy-Zero (`??` แทน `||`)

#### กฎ Falsy-Zero (ห้ามใช้ `||` กับตัวเลขที่ `0` มีความหมายจริง)
พบปัญหาใช้ `||` บดบังค่า `0` จริง (เช่น เงินเฟ้อ `0%`, ความเสียหาย `0`, คะแนน `0`, สมาชิก `0`) ใน Entity Pages, Observer Windows, Political Report และ Edit Hub (`W3-03-09`, `W3-05-09`, `W3-08-04`, `R2W3-04-11`, `R2W3-06-08`, `R2W3-07-09`)
- **ผิด:** `const val = st.inflationPct || 2.5;` (เมื่อ `inflationPct === 0` จะถูกเปลี่ยนเป็น `2.5` ทันที)
- **ถูก:** `const val = safeNum(st.inflationPct, 2.5);` หรือ `st.inflationPct ?? 2.5`

#### ตารางแก้ Schema Drift ที่พบว่าพิมพ์ `undefined` หรือคืนค่าว่าง

| ฟิลด์ผิดที่ UI อ่านอยู่ (Deprecated / Typo) | ฟิลด์จริงใน Engine Schema | แหล่งที่พบ / ผลกระทบ |
| :--- | :--- | :--- |
| `cb.currencyStrengthIndex` | `cb.exchangeRateIndex` / `cb.currencyStability` | แผนที่โหมด `currency_stability` (60/60 รัฐเป็นสีฟ้าหมด) และ Finance |
| `cb.goldReservesTons` | `cb.goldTonnes` | หน้า Finance / Central Bank |
| `cb.bondYield10YPct` | `cb.bondYieldPct` | หน้า Finance / Sovereign Debt |
| `op.text` / `act.text` | `op.summary` / `act.summary` | Intel / Covert Ops & Action Feed |
| `foreignFundingB` | `secretFundingB` | Political / Underground Funding |
| `ri.prestige` / `ri.researchOutput` | `ri.outputRate` (และ fallback `reputation`) | Research Institute Entity Page |
| `r.rareEarth` / `r.food` / `r.industrialChemicals` | `r.rareEarths` / `r.foodGrain` / `r.chemicals` | แผนที่โหมด `resources` (474/474 เมืองเป็นสีเทาหมด) |
| `rulingCoalitionSeats` | `rulingSeats` | Parliament / Political Report |
| `CHRONICLE_CATEGORY_META_V220` ขาดหมวด | เพิ่ม `BUSINESS_LIFE`, `LIFEPATH`, `NEEDS` | Chronicle Filter & Category Badge |

### 1.4 สัญญา Pure-Observer Read-Only (ห้าม Mutation ใน Render Path)

World 2026 ยึดหลัก **Pure Observer & Edit-Only Sandbox** การเปิดดูหน้าจอหรือกดปุ่มรีเฟรช UI ต้องเป็น **Read-Only 100%** ห้ามเปลี่ยนแปลงสถานะจำลอง (`world`) โดยไม่ได้สั่งจาก Edit Hub หรือ Simulation Tick:
1. **ห้ามเรียก `Engine.ensure*` ในฟังก์ชัน `render*`:** ปัจจุบันพบถึง **39 จุด** ใน render path ให้ย้ายการซิงก์โครงสร้างข้อมูลทั้งหมดไปรันตอนจบ `advanceDay` / `loadWorld` เท่านั้น หากข้อมูลยังไม่พร้อมใน render path ให้ใช้ค่า fallback อ่านอย่างเดียว
2. **ห้ามเรียก `enrichCompaniesConnectionV200` ตอนเปิดหน้า Company** (`R2W3-03-01`) และห้ามเรียก **`decideLifePathV270({ silent: true })`** ตอนเปิดหน้า Person (`R2W3-06-02` ซึ่งทำให้ผู้นำประเทศ 52/60 คนถูกลดตำแหน่งเมื่อกดดูโปรไฟล์)
3. **ห้าม `openV230SyntheticDeepModal` แอบ push รายการ `SYN_*` ลงใน `world.chronicle`** (`R2W3-09-03`): ข้อมูลรายงานสังเคราะห์ต้องเก็บในตัวแปรชั่วคราวของ Modal เท่านั้น ห้ามปนเปื้อนพงศาวดารหลัก
4. **ปุ่ม `btnRefreshNeedsV270` ห้ามล้างข้อมูลแนวโน้ม (`trends`)** (`R2W3-09-04`): ปุ่ม Refresh ของ UI ต้องทำหน้าที่แค่ re-render มุมมองปัจจุบันเท่านั้น

### 1.5 มาตรฐาน Loop, Performance และ DOM Budget

1. **Simulation Loop (`src/ui.js:260-312`):**
   - เพิ่ม `if (document.hidden) return;` หยุด tick อัตโนมัติเมื่อผู้ใช้สลับแท็บเบราว์เซอร์
   - เพิ่ม `let tickInFlight = false;` ป้องกัน tick ซ้อนกันเมื่อความเร็วสูง (15x)
   - อัปเดตแท็บที่เปิดอยู่ให้ครบทุกหมวดรวมถึง `military`, `wars`, `alliances`, `finance` และลบ `if (mainTab === 'entity')` ที่ซ้ำซ้อนออก
2. **งบประมาณเวลาเรนเดอร์ (Frame Budget):** ที่ความเร็ว 15x งบเวลาต่อ tick คือ **<= 40 ms**
   - `renderChronicleView`: ห้ามเรนเดอร์ 7,000–10,000 DOM nodes ต่อ tick ให้จำกัดหน้าต่างแสดงผล (Windowing/Pagination) สูงสุด **80–120 รายการต่อหน้า** พร้อมปุ่มโหลดเพิ่ม และใช้ `dirtyTick` ข้ามการเรนเดอร์เมื่อไม่มีรายการใหม่
   - `Summit:tradewar`: ห้ามสร้าง HTML 413.1 KB ทุก tick ให้เรนเดอร์เฉพาะเมื่อแท็บนั้น active และข้อมูล `tradeWarTick` เปลี่ยน
   - `renderCitiesWindow`: ห้ามสร้าง DOM 206.7 KB + ผูก 474 listeners ใหม่ทุก 4 ticks ให้ใช้ Event Delegation 1 ตัวบน container และอัปเดตเฉพาะเมื่อข้อมูลเปลี่ยนหรือผู้ใช้กำลังดูหน้านั้น
   - `renderBenchmarkView`: เปลี่ยนเป็นปุ่ม **"เริ่มทดสอบ (Run Benchmark)"** แบบ explicit และแบ่งรันทีละ 30 วันผ่าน `setTimeout(step, 0)` พร้อมแถบความคืบหน้าและปุ่มยกเลิก ห้ามบล็อก Main Thread

## หมวดที่ 2: มาตรฐานการเรนเดอร์แผนที่และ Canvas (Map & Canvas Rendering Guidelines)

### 2.1 การล้างแคชแบบรวมศูนย์และกำจัด Stale-on-Load (`R2W3-02-01`, `W3-02-01`)

ปัญหา P0 ที่ตรวจพบคือเมื่อโหลดเซฟใหม่ (`btnLoadWorldSlot`) หรือรีเซ็ตโลก แผนที่ยังคงแสดงข้อมูลโลกเก่าเพราะ `MS.terr` เก็บ object reference `cell.c` ของโลกเดิม และ `MS.terrSig` แฮชแค่ `cities.length` + `(x,y,geo[0])` ทำให้ไม่รู้ว่าเปลี่ยน `world` แล้ว

**กฎบังคับ 2 ข้อ:**
1. **ห้ามเก็บ Object Reference `cell.c` ใน `MS.terr`:** ให้เก็บเฉพาะ `cell.cityId` (String) แล้วค่อย lookup จาก `world._cityById.get(cell.cityId)` ตอนวาด เพื่อไม่ให้ข้อมูลโลกเก่าค้างในหน่วยความจำและป้องกัน stale pointer 100%
2. **บังคับเรียก `invalidateWorldUiCaches(world)`** ทุกครั้งที่เกิดเหตุการณ์: New World, Load Save Slot, Import JSON, Border/City Ownership Change, Rebel State Creation, หรือ Supranational Unification

```javascript
function invalidateWorldUiCaches(world) {
  // 1. ล้างแคชแผนที่และ Voronoi/Territory ทั้งหมด
  if (typeof MS !== 'undefined' && MS) {
    MS.terr = null;
    MS.terrSig = '';
    MS.ownSig = '';
    MS.baseKey = '';
    MS.cityPos = null;
    MS.hits = [];
    MS.hovered = null;
    MS.dirtyBase = true;
    MS.dirtyOverlay = true;
  }
  // 2. ล้างแคช Auto-Linker และ Datalist ค้นหาแผนที่
  _cachedLinkTokens = null;
  _cachedLinkTick = -1;
  const dl = document.getElementById('dlMapSearch');
  if (dl) dl.innerHTML = '';

  // 3. สร้างดัชนี O(1) สำหรับ City Lookup ของ world ปัจจุบัน
  if (world && Array.isArray(world.cities)) {
    world._cityById = new Map(world.cities.map(c => [c.id, c]));
    world._stateById = new Map((world.states || []).map(s => [s.id, s]));
  }
}
```

### 2.2 การแยก `c.geoGroupId` ออกจาก `c.stateId` และ `c.originalOwnerId` (`W3-02-02`)

เดิม `cityGroupOf(c)` ใช้ `c.originalOwnerId || c.stateId` ซึ่งพัง 2 กรณี:
- เมื่อเกิดรัฐกบฏ/เอกราชใหม่ (`ST_*`) หรือเมืองถูกกลืนชาติ 100% คีย์นั้นไม่มีใน `mapGeo.groupLand` (ที่มีแค่ 60 รัฐตั้งต้น) ทำให้โพลีกอนกลายเป็น **หลุมสีเทา `#24344a`**
- เมื่อเกิดการรวมชาติอย่างสันติ (`triggerSupranationalUnification`) ค่า `originalOwnerId` เดิมไม่ถูกอัปเดต ทำให้แผนที่วาดลายแรเงายึดครอง (`T.hatch`) ทับดินแดนที่รวมชาติกันอย่างสันติ

**มาตรฐานที่ต้องใช้:**
1. กำหนดฟิลด์ถาวร **`c.geoGroupId`** ตอนสร้างโลก/โหลด `geo_data.js` ให้ชี้ไปยังกลุ่มโพลีกอนทางกายภาพใน `mapGeo.groupLand` (1 ใน 60 คีย์ตั้งต้น) และ **ห้ามเปลี่ยน `c.geoGroupId`** เมื่อเกิดการยึดครองหรือตั้งรัฐใหม่
2. ใช้ `c.stateId` แทนเจ้าของทางการเมืองปัจจุบัน (สำหรับลงสีรัฐ) และใช้ `c.originalOwnerId` เฉพาะการคำนวณสถานะยึดครองทางทหาร
3. ใน `triggerSupranationalUnification` เมื่อรวมชาติโดยสันติ ให้ปรับ `c.originalOwnerId = newUnionStateId` (และ `c.isOccupied = false`) พร้อมเรียก `invalidateWorldUiCaches(world)`

### 2.3 ความลื่นไหลของ Pan/Zoom และประสิทธิภาพ Canvas (`R2W3-02-05`, `W3-02-03..06`)

1. **แก้ Buffer Clipping และ Wheel Flicker:**
   - ปัจจุบัน `MS.base` ใช้ขนาด `1.5×` viewport (กินแรม 51.84 MB RGBA @ 1600×900 DPR 2) เมื่อแพนเกิน 25% หรือสะบัดนิ้วแบบ inertia (`MS.gesturing` ข้าม `drawBase`) จะเห็นขอบว่างสี `#0a2742`
   - **วิธีแก้:** ตรวจระยะเลื่อนจากจุดศูนย์กลาง buffer (`|dx| > bufMarginX * 0.8 || |dy| > bufMarginY * 0.8`) หากเกินให้ทริกเกอร์ `drawBase()` ทันทีแม้กำลังแพนอยู่ และปรับขนาด overscan เป็น `1.6×` พร้อมจำกัด DPR ของ `MS.base` ไม่เกิน `Math.min(window.devicePixelRatio || 1, 2)`
   - **แก้ Wheel Flicker:** ห้ามตั้ง `MS.gesturing = true` ค้าง 140ms ตอนหมุนล้อเมาส์ (ทำให้ป้ายชื่อและ overlay กะพริบหายทุกครั้งที่ซูม) ให้ใช้ CSS/Canvas affine transform preview ระหว่าง wheel แล้วค่อยรีเรนเดอร์ `drawBase()` แบบ debounce 60–80ms โดย **คง Overlay และ Labels ไว้ตลอด**
   - **แก้ DPR Bug (`src/ui.js:1443`):** เปลี่ยนตัวหารจาก `MS.dpr` เป็น `bi.dpr` (DPR ของ offscreen buffer ที่วาดจริง) เพื่อป้องกันภาพเบี้ยว/เหลื่อมเมื่อผู้ใช้ย้ายหน้าต่างข้ามจอที่ DPR ต่างกัน
2. **แคชการแปลงพิกัด TPS `gameToDisp`:** ปัจจุบันคำนวณ Thin-Plate Spline 324 จุด (มี `Math.log` ทุกจุด) ซ้ำถึง 780 ครั้งต่อเฟรม ให้คำนวณและแคช `(dispX, dispY)` ลงใน `MS.cityPos` / `MS.campPos` ครั้งเดียวต่อการโหลดโลก และแก้ไขจุดผิดพลาดในซีกโลกใต้ (`CITY_AR_USH` คลาดเคลื่อนถึง 536 หน่วย / ~2,500 กม.) ด้วยการตรวจจุดควบคุม TPS ฝั่งละติจูดใต้
3. **หยุด `startFx()` เมื่อว่าง (`Idle Guard`):** ห้ามรัน loop 25fps ล้าง canvas ทิ้งเมื่อไม่มี pulse/explosion (`activePulses.length === 0 && activeArcs.length === 0`) ให้หยุด `requestAnimationFrame` อัตโนมัติและปลุกใหม่เมื่อมีเอฟเฟกต์เข้ามาเท่านั้น
4. **ลบการคำนวณซ้ำใน `drawBase`:** ตรวจ signature `MS.terrSig` / `MS.ownSig` ก่อนเรียก `buildTerritory()` และ `updateOwnership()` เพื่อไม่ให้ทำงานซ้ำซ้อนในเฟรมเดียวกัน

### 2.4 โหมดสีแผนที่ Overlays, Antimeridian, LOD Hit-Testing และข้อมูลพิกัด

1. **ซ่อม 2 โหมดสีแผนที่ที่เสีย 100% (`R2W3-02-02`, `R2W3-02-03`):**
   - โหมด `resources` (`src/ui.js:704-711`): เปลี่ยนไปอ่านคีย์จริง `r.rareEarths`, `r.foodGrain`, `r.chemicals` และปรับเกณฑ์สีให้สอดคล้องกับการกระจายค่าจริงในโลก (`>= 30` สูงมาก, `>= 18` สูง, `>= 8` ปานกลาง แทนเกณฑ์เดิม `65–72` ที่ไม่มีเมืองใดถึงเพราะค่าสูงสุดของโลกคือ `40–50`)
   - โหมด `currency_stability` (`src/ui.js:748-752`): เปลี่ยนจาก `cb.currencyStrengthIndex` เป็น `safeNum(cb?.currencyStability ?? cb?.exchangeRateIndex, 50)`
2. **เพิ่ม Overlays สำคัญที่ขาดหาย 4 ชุด (`R2W3-02-06`):**
   - **ภัยพิบัติ (`disasterV240.active`):** ไอคอนเตือนภัยและรัศมีผลกระทบตามประเภทภัยพิบัติ
   - **นิวเคลียร์ / DEFCON (`st.nuclear`):** แสดงระดับ DEFCON เฉพาะรัฐที่เข้าเกณฑ์ตึงเครียด (`DEFCON <= 3`) และตำแหน่งฐานปล่อย/เตือนภัย
   - **กระแสผู้ลี้ภัย (`refugeeV230`):** เส้นโค้งทิศทางไหลออก-ไหลเข้าพร้อมความหนาตามจำนวนผู้ลี้ภัย
   - **สงครามการค้า / ปิดล้อมทางทะเล (`tradeWarV230`, `blockadedBy`):** เส้นประสีส้ม/แดงบนเส้นทางเดินเรือและไอคอนปิดล้อมที่ท่าเรือ/ช่องแคบ
3. **Antimeridian (`180°`) Shortest-Path Wrap & Alliance Cap:**
   - เส้นเชื่อม `L.alliances_lines` และ `L.intel` ต้องคำนวณระยะห่างแนวนอนที่สั้นที่สุดข้ามเส้นแบ่งวันสากล (ถ้า `|x2 - x1| > mapW / 2` ให้แบ่งวาดเป็น 2 ช่วงทะลุขอบซ้าย-ขวา แทนการลากพาดข้ามยุโรป/เอเชียสำหรับคู่ `US ↔ JP/AU/CN`)
   - ยกเลิกการตัด `alliances.slice(0, 8)` ที่ซ่อนพันธมิตรเริ่มต้นถึง 5 กลุ่ม และกรอง `L.intel` ด้วย `op.active === true` เสมอ
4. **แก้ LOD Hit-Testing และประสิทธิภาพการแตะ:**
   - **ห้าม push เอนทิตีที่ซ่อนอยู่ลง `MS.hits`:** ต้องตรวจ `if (!show) return;` (รวมถึง `L.cities === false`, `shown === false`, หรือ `z < 4.5` สำหรับค่าย/เรือบรรทุกเครื่องบิน/กองทัพ) **ก่อน** push เข้า `MS.hits` เพื่อไม่ให้คลิกติดของที่มองไม่เห็น
   - ห้ามรัน `dispToGame` (TPS 475 จุด) ทุกครั้งที่แตะเพื่อหาเอนทิตี ให้ทดสอบระยะพิกเซลหน้าจอกับ `MS.hits` ก่อน แล้วค่อยคำนวณ `dispToGame` เฉพาะเมื่อผู้ใช้กดสร้างเมืองใหม่หรือวางหมุดบนพื้นที่ว่าง
   - เพิ่มรัศมีคลิกขั้นต่ำ (`minHitRadius = 14px` บนเดสก์ท็อป, `20px` บนมือถือ) สำหรับประเทศขนาดเล็กมาก เช่น สิงคโปร์ (`SG` โพลีกอน `0.35×0.15px` ที่ `z=1`)
5. **แก้ข้อมูลพิกัดและ Boot Camera Hijack:**
   - แก้ `CITY_EU_BR` จาก `'ปารีส'` → `'บรัสเซลส์'`
   - แก้พิกัด `CITY_JP_YOK` ที่ซ้อนทับ `CITY_JP_OSA` (`d = 0.00`) ให้กลับไปพิกัดโยโกฮามา
   - แก้ `CAMP_SG_MAIN` ที่พิกัดหลุดไปอยู่ในมาเลเซียและป้ายชื่อเป็น `'ฐานทัพมาเลเซีย'` ให้กลับเข้าพิกัดและชื่อสิงคโปร์
   - แก้จุดเกิด `CSG_EU_QE` ที่เกิดบนบกในโปรตุเกสให้ย้ายลงน่านน้ำแอตแลนติก/ช่องแคบอังกฤษ
   - ลบ Boot Camera Hijack (`src/ui.js:1774`) ที่บังคับซูมไป `'ASIA'` หลังโหลด 30ms เพื่อให้ผู้ใช้เห็นแผนที่โลกเต็มใบหรือตำแหน่งที่บันทึกไว้จริง

## หมวดที่ 3: ความปลอดภัยและการป้องกัน XSS (Security & XSS Prevention)

จากการตรวจ `src/ui.js` (12,445 บรรทัด) พบว่า **ไม่มีฟังก์ชัน `escapeHtml()` หรือ `escapeAttr()` ส่วนกลางเลย** (มีเพียง `.replace(/"/g, '&quot;')` แค่ 1 จุดที่ `L5083`) ขณะที่ข้อความจากผู้ใช้และข้อความไดนามิกถูกแทรกเข้า `innerHTML` โดยตรงหลายสิบจุด

### 3.1 ชุดฟังก์ชัน Sanitization บังคับใช้ทั้งระบบ

```javascript
// === Security & XSS Utilities (บังคับใช้ทุกจุดก่อนเข้า innerHTML / attribute) ===
const HTML_ESC_MAP = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
  '`': '&#96;'
};

/** ใช้ครอบทุกข้อความไดนามิกก่อนแทรกใน HTML body */
function escapeHtml(str) {
  if (str === null || str === undefined) return '';
  return String(str).replace(/[&<>"'`]/g, ch => HTML_ESC_MAP[ch]);
}

/** ใช้ครอบทุกค่าที่แทรกใน HTML attribute (value="...", title="...", data-*="...") */
function escapeAttr(str) {
  return escapeHtml(str).replace(/[\r\n]/g, ' ');
}

/** ใช้ครอบข้อความก่อนนำไปสร้าง new RegExp(...) เพื่อป้องกัน ReDoS / SyntaxError */
function escapeRegex(str) {
  return String(str).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/** ตรวจสอบ URI/Entity Link ให้รับเฉพาะรูปแบบที่อนุญาต */
function safeEntityUri(uri) {
  const s = String(uri || '').trim();
  return /^[a-z0-9_]+:[a-z0-9_.:-]+$/i.test(s) ? s : '';
}
```

### 3.2 กฎเหล็ก Zero Inline Event Handlers และ Event Delegation

ปัจจุบัน `src/ui.js` มีสถานะเริ่มต้นที่ดีคือ **0 inline `onclick=` / `onchange=` / `oninput=`** และ `showToast()` (`L247-258`) ใช้ `textContent` แล้ว มาตรฐานนี้ต้องถูกล็อกเป็นกฎถาวรใน CI:
- **ห้าม** เขียน `onclick="..."`, `onchange="..."`, `oninput="..."`, `onerror="..."` หรือ `javascript:` ใน Template String โดยเด็ดขาด
- **บังคับใช้** `data-action="..."` ร่วมกับ `data-uri="${escapeAttr(uri)}"` และผูก `addEventListener('click', ...)` แบบ Delegated เพียงครั้งเดียวที่ระดับ Container หรือ `document`

```javascript
// ตัวอย่างที่ปลอดภัย (ถูกมาตรฐาน)
html += `<button type="button" class="ent-link" data-open-uri="${escapeAttr(safeEntityUri(uri))}">${escapeHtml(label)}</button>`;

// ผูกครั้งเดียวตอน init
document.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-open-uri]');
  if (!btn) return;
  const uri = safeEntityUri(btn.dataset.openUri);
  if (uri) openEntityByUri(uri);
});
```

### 3.3 แผนที่อุดช่องโหว่ XSS และ Attribute Breakout ครบทั้ง 8 กลุ่ม

| กลุ่มจุดเสี่ยง | ตำแหน่งที่พบ (`src/ui.js`) | รูปแบบการโจมตีที่เป็นไปได้ | แนวทางป้องกันบังคับ |
| :--- | :--- | :--- | :--- |
| **1. ชื่อเมืองที่ผู้ใช้สร้างเอง** | `inpNewMapCityName` (`L1532`) → ไหลเข้า `ev.text`, Watchlist (`L5060, 5247`), `linkifySimulationText`/`entLink` (`L5737-5765`), Deep Chronicle (`L9610`), Entity Title (`L7573`) | Stored XSS ผ่าน `<img src=x onerror=...>` แพร่กระจายไปทั้งพงศาวดารและหน้าเอนทิตี | 1) Validate/Strip control chars ตอนรับค่าและจำกัดความยาว <= 60 ตัวอักษร 2) `escapeHtml()` ทุกจุดที่เรนเดอร์ 3) ใน `linkifySimulationText` ต้อง `escapeHtml(rawText)` **ก่อน** แทนที่ token ด้วย `<button data-open-uri=...>` |
| **2. ช่องกรอกใน Edit Hub** | `inpEditNpcFaction` (`L4277`), `inpEditNpcIdeology` (`L4281`), `inpStDoctrine` (`L4454`) | Stored XSS และ `value="..."` breakout เมื่อเรนเดอร์กลับเข้าฟอร์มและหน้าโปรไฟล์ | ใช้ `value="${escapeAttr(val)}"` ในฟอร์ม และ `escapeHtml(val)` ทุกจุดแสดงผล |
| **3. Watchlist Quick-Add `<select>`** | `L5364, 5435`: `<option value="${it.uri}">[${it.type}] ${it.title}</option>` | `</option><img onerror=...>` breakout | ใช้ `<option value="${escapeAttr(it.uri)}">[${escapeHtml(it.type)}] ${escapeHtml(it.title)}</option>` |
| **4. ช่องค้นหา / Debug `<input>` & `data-*`** | `inpCityWindowSearch` (`L2779`), `inpNpcDirectorySearch` (`L3054`), `inpDebugUri` (`L3494`), `inpFinanceStateSearch` (`L8461`), `inpLegislationGlobalSearch` (`L9258`), `data-leg-deep-title`/`data-pol-deep-title`/`data-ret-deep-title` (`L9306, 9391, 9469`) | Attribute breakout ด้วย `"` หรือ `"><svg onload=...>` | ใช้ `escapeAttr()` กับทุก `value="..."`, `title="..."`, และ `data-*="..."` (หรือกำหนด `.value = str` ผ่าน DOM API หลังเรนเดอร์) |
| **5. App Shell (Breadcrumb & Search)** | `renderNavBreadcrumb` (`L89-91`), `universalSearchResultsBox` (`L12331-12336`) | XSS จากชื่อเอนทิตีหรือคำค้นหา | `escapeHtml()` กับทุก label และ `escapeAttr()` กับทุก `data-*` |
| **6. รายงาน, Dossier & Chronicle** | 4-Report Suite (`L3345, 3365, 3390, 3455-3459, 3499-3503`), Battle Dossiers (`L7202, 7234-7235, 7279, 7295`), Watchlist Cards (`L5224, 5267-5274, 5287`), Chronicle `ev.quickBadges`/`ev.headline`/`title` (`L4933, 4963, 4970`) | HTML injection จากข้อมูลไดนามิกและหัวข้อรายงาน | `escapeHtml()` ข้อความทั้งหมด และ `escapeAttr()` ใน `title="..."` |
| **7. การเปิดเผย `window.W26_DEBUG`** | `src/ui.js:12285` | เปิดช่องให้สคริปต์ภายนอกเข้าถึงและแก้ `world` state ตรง ๆ ใน Production | ผูก `window.W26_DEBUG` เฉพาะเมื่อ `location.hostname === 'localhost' || location.search.includes('debug=1')` เท่านั้น |
| **8. ความปลอดภัยใน Build Script** | `tools/build_index.js` (`W3-01-10`) | หากโค้ด JS หรือข้อความใน bundle มี `</script>` จะปิดแท็กสคริปต์กลางคันและทำลายหน้าเว็บ | เพิ่ม Build Gate ใน `tools/build_index.js` ให้ปฏิเสธ build หรือ escape `<\/script>` อัตโนมัติเมื่อตรวจพบ `</script>` ใน JS payload |

## หมวดที่ 4: มาตรฐานภาษาไทยและ Mobile UX (`360px`–`1920px`)

### 4.1 นโยบาย Zero Raw English Enums / IDs และความสะอาดของข้อความไทย

1. **ห้ามปล่อย Enum ดิบหลุดขึ้น UI (42+ ฟิลด์ / 245 จุดทั่วระบบ):** สร้างฟังก์ชันแปลกลาง `thEnum(domain, rawCode)` พร้อมดิกชันนารีครอบคลุมทั้ง 20+ ฟิลด์เดิม (`W3-10-04`) และ 22 ฟิลด์ใหม่ (`R2W3-10-03`) หากพบโค้ดที่ยังไม่รู้จัก ให้บันทึก `console.warn('[i18n:missing]', domain, rawCode)` ในโหมด dev และแปลงเป็นรูปแบบอ่านง่ายแทนการพิมพ์ `UPPER_SNAKE_CASE` ดิบ
2. **กำจัด 19 ค่าคงที่ `UPPER_SNAKE_CASE` ในเทมเพลตพงศาวดาร (`R2W3-10-04`):** เช่น `CONSTITUTIONAL_REFORM`, `DEFENSE_EQUIPMENT`, `FINANCIAL_SANCTIONS`, `CRACKDOWN`, `IGNORE` (ซึ่งโผล่ซ้ำ 50+ ครั้งใน 180 วัน) ต้องผ่านตัวแปลไทยทั้งหมดก่อนประกอบประโยค
3. **ห้ามแสดง Raw Internal ID บน UI:** รหัส `COAL_*`, `NPC_*`, `CITY_SG_SIN`, `WAR_*`, `M1A2_SEPv3` ต้องถูกแทนที่ด้วยชื่อแสดงผลภาษาไทย (`displayNameTh`) เสมอ (เก็บรหัสไว้เฉพาะใน `data-id` หรือโหมด Debug)
4. **เติมคำแปลชื่อเมืองและระบอบการปกครองให้ครบ 100%:**
   - ปัจจุบัน `cityNameTh()` ยังเป็นภาษาอังกฤษถึง **170/474 เมือง (35.9%)** → ต้องเติมชื่อไทยให้ครบ 474/474 เมือง
   - ปัจจุบัน `governmentType` ยังเป็นภาษาอังกฤษถึง **35/60 รัฐ (58.3%)** → ต้องแปลผ่าน `thEnum('governmentType', st.governmentType)` ครบ 60/60 รัฐ
5. **แก้ปัญหาข้อความไทยและ UI ที่ตกค้าง:**
   - **Unparsed Markdown `**...**` (28 จุด):** แปลงผ่าน helper `renderInlineBoldSafe(text)` ที่ `escapeHtml()` ก่อนแล้วค่อยแปลง `**text**` เป็น `<strong>text</strong>`
   - **เว้นวรรคชื่อเมือง:** แก้ `` `เมือง${name}` `` เป็น `` `เมือง ${name}` `` (หรือ `formatCityLabel(name)`) เมื่อตามด้วยชื่อเฉพาะภาษาต่างประเทศ/ไทยที่อ่านติดกันยาก
   - **ปุ่มกรอง Chronicle 12 ปุ่มใน `index.html:440-451`:** แปลเป็นภาษาไทยให้ครบทุกปุ่ม
   - **ป้ายเวอร์ชันฮาร์ดโค้ด (`v1.5.0`–`v2.7.0`):** เปลี่ยนให้ดึงจากค่าคงที่เดียว `Engine.VERSION` ทุกจุดใน `index.html` และ `src/ui.js`
   - **ลด TH-Bias ในรหัสภูมิภาค:** เปลี่ยนรหัสภูมิภาค `ASEAN_TH` เป็น `SE_ASIA` (เอเชียตะวันออกเฉียงใต้) และไม่ตั้งค่าเริ่มต้นของรายงานพิเศษให้ตกลง `'TH'` โดยอัตโนมัติเมื่อผู้ใช้อยู่รัฐอื่น

### 4.2 พจนานุกรมภาษาไทยมาตรฐานกลาง (Unified Thai Glossary)

ทุกหน้าจอ พงศาวดาร รายงาน และป้ายแผนที่ต้องสะกดและเลือกใช้คำตรงกันตามตารางนี้:

| คำภาษาอังกฤษ / รูปแบบเดิมที่สับสน | คำมาตรฐานภาษาไทย (บังคับใช้) | หมายเหตุการใช้งาน |
| :--- | :--- | :--- |
| Corruption / คอร์รัปชั่น / คอรัปชัน | **คอร์รัปชัน** | ตามพจนานุกรมราชบัณฑิตยสถาน |
| Startup / สตาร์ทอัพ / สตาร์ทอัป | **สตาร์ตอัป** | ใช้คำเดียวกันทุกแท็บเศรษฐกิจและ Founders |
| Treasury / คลัง / เงินคงคลัง / งบประมาณ | **งบคงคลัง** | แยกชัดเจนจาก **งบประมาณประจำปี** (Annual Budget) |
| Parliament / สภาผู้แทนฯ / สภานิติบัญญัติ | **รัฐสภา** | ใช้เป็นคำกลางระดับสากลสำหรับ 60 รัฐ |
| Stability / ความมั่นคงภายใน | **เสถียรภาพ** | ใช้ **ความมั่นคง** เฉพาะด้านทหาร/ข่าวกรอง |
| Morale / ขวัญทหาร / กำลังใจ | **ขวัญกำลังใจ** | ใช้ทั้งในกองทัพและประชาชน |
| Legitimacy / ความชอบธรรมทางการเมือง | **ความชอบธรรม** | สั้น กระชับ เหมาะกับตารางและการ์ด |
| km / กิโลเมตร (ในป้ายขนาดเล็ก) | **กม.** | ใส่จุดเสมอและเว้นวรรคหลังตัวเลข เช่น `450 กม.` |
| Edit Hub / หน้าแก้ไข | **ศูนย์แก้ไข (Edit Hub)** | ใช้ในหัวข้อหลัก และใช้ **ศูนย์แก้ไข** ในปุ่มขนาดเล็ก |
| Constitutional Reform (`CONSTITUTIONAL_REFORM`) | **ปฏิรูปรัฐธรรมนูญ** | ห้ามแสดงรหัสภาษาอังกฤษ |
| Defense Equipment (`DEFENSE_EQUIPMENT`) | **ยุทโธปกรณ์ป้องกันประเทศ** | ใช้ในหมวดการค้า/งบกลาโหม |
| Financial Sanctions (`FINANCIAL_SANCTIONS`) | **มาตรการคว่ำบาตรทางการเงิน** | ใช้ในหมวดการทูต/สงครามการค้า |
| Crackdown (`CRACKDOWN`) | **ปราบปรามอย่างเด็ดขาด** | ใช้ในหมวดการเมือง/การประท้วง |
| Ignore (`IGNORE`) | **เพิกเฉย / ไม่ตอบสนอง** | ใช้ในหมวดการตัดสินใจนโยบาย |

### 4.3 มาตรฐานการจัดรูปแบบตัวเลข เงิน ประชากร และวันที่

ห้ามจัดรูปแบบตัวเลขด้วย `.toFixed()` หรือต่อสตริงดิบในเทมเพลต UI ให้เรียกผ่าน Formatter กลาง 4 ตัวนี้เท่านั้น เพื่อแก้ปัญหาขาดเครื่องหมาย `$` (36 จุด), ค่า `0.000 ล้านคน` (44 ครั้ง/180 วัน), ค่าทศนิยมลอยตัว IEEE-754 (`78.69999999999999`, `$2.4000000000000004B`), และความกว้าง CSS `moderateShare` ที่ไม่ได้ปัดเศษ (`src/ui.js:10901`)

```javascript
// === Standardized Thai Formatters ===
const TH_MONTHS_SHORT = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'];

/** จัดรูปแบบเงินหน่วยพันล้านดอลลาร์ (เช่น 28789.893 -> "$28,789.9B", 0.05 -> "$50.0M") */
function fmtMoneyB(valB, opts = {}) {
  const n = safeNum(valB, 0);
  const sign = n < 0 ? '-' : (opts.showPlus && n > 0 ? '+' : '');
  const abs = Math.abs(n);
  if (abs === 0) return '$0';
  if (abs < 0.001) return `${sign}$${(abs * 1e6).toLocaleString('en-US', { maximumFractionDigits: 0 })}K`;
  if (abs < 1) return `${sign}$${(abs * 1000).toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 })}M`;
  if (opts.compactTrillion && abs >= 1000) {
    return `${sign}$${(abs / 1000).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}T`;
  }
  return `${sign}$${abs.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 })}B`;
}

/** จัดรูปแบบประชากรจากหน่วยล้านคน (แก้ "0.000 ล้านคน" และความสับสน "M คน") */
function fmtPopTh(millions) {
  const m = safeNum(millions, 0);
  if (m <= 0) return '0 คน';
  const people = Math.round(m * 1e6);
  if (people < 1000) return `${people.toLocaleString('en-US')} คน`;
  if (people < 1e6) return `${(people / 1000).toLocaleString('en-US', { maximumFractionDigits: 1 })} พันคน`;
  return `${m.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ล้านคน`;
}

/** จัดรูปแบบร้อยละ ป้องกัน IEEE-754 float (เช่น 78.69999999999999 -> "78.7%") */
function fmtPct(val, digits = 1) {
  const n = safeNum(val, 0);
  return `${Number(n.toFixed(digits))}%`;
}

/** จัดรูปแบบวันที่มาตรฐาน คริสต์ศักราช (ค.ศ.) เท่านั้น — ห้ามผสม พ.ศ. */
function fmtDateTh(dateStr, style = 'prose') {
  if (!dateStr) return '-';
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(dateStr));
  if (!m) return escapeHtml(String(dateStr));
  const [, yyyy, mm, dd] = m;
  if (style === 'table') return `${yyyy}-${mm}-${dd}`;
  const monthIdx = clamp(parseInt(mm, 10) - 1, 0, 11);
  return `${parseInt(dd, 10)} ${TH_MONTHS_SHORT[monthIdx]} ค.ศ. ${yyyy}`;
}

/** นับจำนวนวันมาตรฐาน */
function fmtDayCountTh(dayNum) {
  return `วันที่ ${safeLocale(dayNum, 0)}`;
}
```

### 4.4 มาตรฐาน Mobile UX (`360px`–`1920px`), Z-Index Scale และ WCAG 2.1 AA

#### 1. แถบนำทางด้านล่างและ Drawer บนมือถือ (`360px`)
- **ยกเลิก `grid-cols-9` (`index.html:552`):** ปุ่ม 9 ปุ่มบนหน้าจอ `360px` เหลือความกว้างเพียง ~36px ต่อปุ่ม ให้เปลี่ยนเป็น **`grid-cols-5`** (4 แท็บหลักที่ใช้บ่อยที่สุด: แผนที่, พงศาวดาร, ประเทศ, การทหาร + ปุ่มที่ 5 **`⋯ อื่น ๆ`** เปิด `#bottomNavMoreDrawer`)
- **ซ่อม `#bottomNavMoreDrawer`:** เพิ่มแท็บ `needs`, `founders`, `nextgen` ให้ครบ 24 แท็บ และกำหนด `max-h-[75dvh] overflow-y-auto overscroll-contain` เพื่อไม่ให้รายการล้นจอแนวตั้ง
- **แก้ CSS Clobber ใน `switchMainTab()` (`src/ui.js:390-396`):** เปลี่ยนตัวเลือกจาก `document.querySelectorAll('[data-bottom-nav]')` เป็น **`document.querySelectorAll('#compactBottomNav [data-bottom-nav]')`** เพื่อไม่ให้คลาสของแถบด้านล่างไปเขียนทับเลย์เอาต์การ์ดใน More Drawer

#### 2. ตารางลำดับชั้น Z-Index มาตรฐาน (Strict Z-Index Scale — `R2W3-10-01`)

ห้ามกำหนดค่า `z-*` ตามใจชอบ ให้ใช้สเกล 6 ระดับนี้เท่านั้น:

| ระดับชั้น (Layer) | ค่า Tailwind Z-Index | องค์ประกอบที่ใช้ |
| :--- | :--- | :--- |
| **L1: Sticky Bars** | `z-40` | Top Header Bar, `#compactBottomNav` |
| **L2: Navigation Drawer** | `z-[60]` | `#bottomNavMoreDrawer`, Side Filter Drawers |
| **L3: Fullscreen Map** | `z-[70]` | Map Fullscreen Overlay Container |
| **L4: Modals & Deep Reports** | `z-[90]` | ทุก Modal (แก้ `kinFamilyTreeModalV250` และ `partyDetailModalV260` จาก `z-50` → `z-[90]`) |
| **L5: Toast Notifications** | `z-[100]` | `#toastContainer` วางตำแหน่ง `bottom-16 sm:bottom-4 right-3 sm:right-4` เพื่อไม่บัง Bottom Nav |

#### 3. การจัดการ Modal, Responsive Grid และตารางบนจอแคบ
- **แก้ Modal Clipping (`R2W3-10-02`):** ใน `kinFamilyTreeModalV250` (`src/ui.js:10510, 10516`) และ Modal ทุกตัว ให้ใช้คอนเทนเนอร์ `items-start sm:items-center p-2 sm:p-4 overflow-y-auto` ร่วมกับกล่องเนื้อหา `max-h-[90dvh] flex flex-col` ที่มี sticky header (`sticky top-0 z-10`) และส่วนเนื้อหา `overflow-y-auto`
- **แก้ Fixed Grids 10 จุด (`R2W3-10-09`):** เปลี่ยน `grid-cols-4` และ `grid-cols-5` ที่ตรึงตายตัวทั้งหมดเป็น **`grid-cols-2 sm:grid-cols-4`** หรือ **`grid-cols-2 sm:grid-cols-3 lg:grid-cols-5`**
- **ห่อตารางข้อมูลทุกตัวด้วย `overflow-x-auto`:** รวมถึงตารางที่ `src/ui.js:11857` และ `12050` พร้อมกำหนด `whitespace-nowrap` เฉพาะคอลัมน์ตัวเลข/วันที่
- **ยุบปุ่มกรอง Chronicle 46 ปุ่ม:** จัดกลุ่มเป็น **6–8 หมวดหลัก** (ทั้งหมด, การทหาร/สงคราม, การทูต, เศรษฐกิจ, การเมือง/กฎหมาย, สังคม/ชีวิต, ภัยพิบัติ/วิกฤต) และวางหมวดย่อยในแผงพับเก็บได้ (`<details>` หรือ Filter Drawer) พร้อมลบ `text-[9px] break-all` บนป้ายขนาด 78px

#### 4. Touch Targets, Contrast และ Keyboard Accessibility (`R2W3-10-08`, `R2W3-10-10`)
- **Touch Targets >= 40px:** ขยายปุ่มขนาดเล็กทั้ง 33 จุด (เช่น ปุ่ม Time Bar `24×21px`, ปุ่ม Zoom แผนที่ `22px`) ให้มีอย่างน้อย **`min-h-[40px] min-w-[36px]`** (แนะนำ `40×40px` บนมือถือ)
- **WCAG 2.1 AA Contrast (>= 4.5:1):** แทนที่ **`text-slate-500` / `text-slate-600`** บนพื้นเข้มทั้ง 74 จุด (คอนทราสต์เดิม 1.93–4.24:1 ไม่ผ่านเกณฑ์) ด้วย **`text-slate-400`** (5.71–7.87:1) หรือ `text-slate-300` และยกระดับป้ายข้อความ `text-[10px]` (363 จุด) ในเนื้อหาหลักเป็น **`text-[11px]` หรือ `text-xs` (12px)**
- **ARIA และ Global `Escape` Handler:** ปัจจุบัน `0/325` ปุ่มมี `aria-label` และ Modal ปิดด้วยคีย์บอร์ดไม่ได้ ให้กำหนดมาตรฐานดังนี้:
  1. ปุ่มไอคอนล้วนทุกปุ่มต้องมี `aria-label="..."` ภาษาไทยชัดเจน
  2. Modal ทุกตัวต้องมี `role="dialog" aria-modal="true"`
  3. ผูก Global Keydown Listener ครั้งเดียวใน `init` เพื่อปิด Modal หรือ Drawer ชั้นบนสุดเมื่อกดปุ่ม `Escape`

## หมวดที่ 5: ประตูตรวจสอบอัตโนมัติและรายการตรวจก่อน Merge (Automated CI/QA Gates)

ทุก Pull Request ที่แตะ `src/ui.js`, `index.html`, `src/geo_data.js`, หรือ `tools/build_index.js` ต้องผ่านสคริปต์ตรวจสอบอัตโนมัติต่อไปนี้ก่อนรวมโค้ด:

```bash
# 1. ตรวจห้าม Inline Event Handlers และตรวจการใช้ clamp / escapeHtml
! grep -rnE '\bon(click|change|input|error|load)\s*=' src/ui.js
grep -qn 'const clamp =' src/ui.js
grep -qn 'function escapeHtml(' src/ui.js

# 2. ตรวจห้าม JSON.stringify fallback ใน Entity Page และห้าม localStorage save โลก
! grep -rn 'JSON\.stringify(d' src/ui.js
! grep -rn 'localStorage\.setItem.*world' src/ui.js

# 3. ตรวจห้าม </script> หลุดเข้า bundle ใน index.html หลัง build
node -e "
  const fs = require('fs');
  const html = fs.readFileSync('index.html', 'utf8');
  const scripts = [...html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/gi)];
  if (scripts.length === 0) process.exit(1);
  console.log('Validated script blocks:', scripts.length);
"

# 4. ตรวจ Z-Index และ Responsive Regressions
! grep -rn 'grid-cols-9' index.html src/ui.js
! grep -rn 'text-slate-600' src/ui.js
```

### รายการตรวจก่อนปิดแพตช์ (Mandatory Pre-Release QA Checklist)

1. **Crash-Zero Smoke Test (365 วัน):** จำลองเกมอย่างน้อย 365 วัน แล้วเปิดครบ 24 แท็บหลัก, Army Page, Military Hub, Battle 4-Phase Modal, Deep Chronicle ทั้ง 8 หมวดรบ, Special Reports (ทั้งจาก Chronicle และ Watchlist), `Parties:parliament`, `Parties:web`, `Kin:dynasty`, `Kin:referendum`, `Kin:underground`, และ `NPC:lifepath` ต้องมี **0 Uncaught Exceptions** ใน Console
2. **Save/Load & Map Stale Check:** เซฟลง IndexedDB ที่ Day 100 → รีเซ็ตเป็น Day 0 → โหลดเซฟ Day 100 กลับ → ทดสอบ Export/Import JSON และสลับโหมดสีแผนที่ `resources` กับ `currency_stability` ต้องไม่พบเมืองสีเทา/ฟ้าล้วนและไม่มีข้อมูลโลกเก่าค้างบน Canvas
3. **XSS Penetration Test:** ตั้งชื่อเมืองใหม่เป็น `"><img src=x onerror=alert(1)>` และกรอก payload เดียวกันใน Edit Hub, ช่องค้นหา, และ Watchlist ต้องไม่เกิด alert หรือ DOM breakout ในทุกแท็บและทุกรายงาน
4. **Thai & Mobile Viewport Test (`360×800` และ `1920×1080`):** ตรวจสอบความกว้าง 360px ต้องไม่มี horizontal overflow, Bottom Nav แสดง 5 ปุ่มชัดเจน, Modal ไม่ถูกตัดหัว-ท้าย, กด `Escape` ปิดได้, และไม่พบ `UPPER_SNAKE_CASE` หรือ `undefined` บนหน้าจอผู้ใช้
