# รายงานการตรวจสอบเชิงลึก รอบที่ 2 (Pass-2 Deep Forensic Re-Audit) — R2W4-07: Save/Load JSON Round-Trip, `migrateWorld`, Schema Versioning & Multi-Seed Determinism

**เป้าหมายการตรวจสอบ:** World 2026 v2.7.1 (`/working_dir/c_e0709140ac013b10/world2026_dev/`)  
**ขอบเขต:** `src/engine.js` (41,565 บรรทัด) และ `src/ui.js` (12,446 บรรทัด) — ตรวจสอบแบบ Read-Only ด้วย Node.js เฮดเลส  
**ผู้ตรวจสอบ:** Auditor R2W4-07  
**ความต่อเนื่องจาก Wave 4:** รายงานฉบับนี้ตรวจเช็กข้ามข้อค้นพบเดิม `W4-07-01` ถึง `W4-07-06` แล้ว และมุ่งเน้นเฉพาะ **ข้อค้นพบใหม่เชิงลึก (7 รายการ: `R2W4-07-01` ถึง `R2W4-07-07`)** ที่พิสูจน์ด้วยชุดทดสอบใหม่ 180+180 ticks หลาย Seed, การทรมาน `migrateWorld` ด้วย payload เก่า/ไม่สมบูรณ์/เสียหาย และการสแกนแหล่งความไม่แน่นอน (non-determinism) ทั้งระบบ

---

## สรุปผลการทดสอบเชิงปริมาณ (Pass-2 Measured Forensic Telemetry)

### 1. การทดสอบ 180 Ticks → JSON Round-Trip → +180 Ticks (รวม 360 Ticks) เทียบ Uninterrupted Run ข้าม 3 Seeds
เปรียบเทียบ 3 เส้นทางพร้อมกัน:
- **`wBase`**: รันต่อเนื่อง 360 ticks โดยไม่คั่น
- **`wRawOnly`**: รัน 180 ticks → `JSON.parse(JSON.stringify(w))` (**ไม่เรียก `migrateWorld`**) → รันต่อ 180 ticks
- **`wRawMig`**: รัน 180 ticks → `JSON.parse(JSON.stringify(w))` → `Engine.migrateWorld()` → รันต่อ 180 ticks

| Seed | De-Alias ที่ Tick 180 (`_negCacheV230.head` / `resources===resources12`) | `migrateWorld` เขียนทับทันทีที่ Tick 180 (นอกเหนือจาก `W4-07-03`) | Diverge แรกของ `wRawOnly` | Tick 360 `wRawOnly` vs `wBase` (NPCs ต่าง) | Tick 360 `wRawMig` vs `wBase` (NPCs ต่าง / พันธมิตรเปลี่ยน) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`202611717`** | **60 → 0** / **60 → 0** | `stratRes`: **30/60**, `cityStep`: **153**, `allianceApp`: **3**, `compStrat`: **40**, `airForces`: **12/60**, `relRename`: **947** | **Tick 181** | **6 NPCs** (`NPC_1020.memories`: `3 vs 1`) | **2,220 NPCs** / **`ALLIANCE_NATO`: 19 → 18 สมาชิก** |
| **`42`** | **60 → 0** / **60 → 0** | `stratRes`: **30/60**, `cityStep`: **144**, `allianceApp`: **1**, `compStrat`: **35**, `airForces`: **12/60**, `relRename`: **976** | **Tick 181** | **8 NPCs** | **2,191 NPCs** |
| **`999999`** | **60 → 0** / **60 → 0** | `stratRes`: **31/60**, `cityStep`: **145**, `allianceApp`: **2**, `compStrat`: **36**, `airForces`: **11/60**, `relRename`: **922** | **Tick 181** | **0 NPCs** (cache หมดอายุก่อน mutate) | **2,221 NPCs** |

### 2. การทดสอบ `migrateWorld` บน Legacy Schemas & Corrupted Payloads (29 เคส)
- **Legacy Schemas (v2.0.0 พร้อม EU รวม, v2.3.0, v2.5.0, v2.6.0):** ผ่าน `migrateWorld` + `stepDay` 10 ticks ทั้ง 4 เวอร์ชัน (`version='2.7.1'`, `NaNs=none`)
- **Missing Sub-Objects / Partial Payloads / `null` Entries:** **พังด้วย `TypeError` 13 เคส** (เช่น `partyV260: {}` → `PTY_NaN`, `summitV230: {}`, missing `cities`/`camps`/`carriers`/`npcs`/`wars`/`metrics`/`convoys`/`state.positions`, และ `null` entries ใน `npcs`/`cities`/`wars`)
- **`NaN` / `null` Primitives:** ไม่พังแต่ **ปล่อย `NaN` แพร่กระจายเงียบๆ** (`world.tick=NaN`, `world.seed=NaN`, `world.dateString="null-01-NaN"`, `TH.gdpB=NaN`, `TH.treasuryB=NaN`)
- **Non-JSON / Circular Payloads ใน `serializeWorldForSave`:** Circular reference และ `BigInt` พังทันทีด้วย `TypeError`; `Set` และ `Map` ถูกลบข้อมูลเหลือ `{}` เงียบๆ

### 3. การสแกน `Math.random()`, `Date.now()`, `performance.now()` ทั้งระบบ
- `src/engine.js`: `Math.random()` = **0 จุด**, `new Date()` = **0 จุด**, `Date.now()` / `performance.now()` = **4 จุด** (`L2728`, `L2812`, `L3013`, `L3017`) — โดย **`L2728`/`L2812` รั่วไหลเข้าสู่ `world.metrics.tickTimesMs`** ทำให้ Fresh Run 2 รอบบน Seed เดียวกันให้ JSON ต่างกันทุก tick
- `src/ui.js`: พบ **`new Engine.SeededRNG(Date.now())` 2 จุด** (`L4329`, `L4811`) ที่เขียนสร้าง NPC ลง `world.npcs` โดยตรง

---

## รายละเอียดข้อค้นพบใหม่ (Pass-2 Forensic Findings)

### `R2W4-07-01` — JSON Round-Trip De-Aliasing สร้าง "Zombie NPC Clones" ใน `st._negCacheV230` และแยก `st.resources !== st.resources12` ทำให้ Simulation Diverge ทันทีที่ Tick 181 แม้ไม่เรียก `migrateWorld`
- **ระดับความรุนแรง:** P0
- **ตำแหน่งโค้ด:** `src/engine.js:16797-16834` (`pickNegotiatorsV230`, และ 32 จุดเรียกใช้ตั้งแต่ `L16910` ถึง `L20567`), `src/engine.js:8417` (`ensureStateDeepProfileV170`)

**หลักฐานจาก Node.js Diff (Seed `202611717`, `wBase` vs `wRawOnly` ที่ไม่เรียก `migrateWorld`):**
```text
Tick 180 De-Aliasing:
  _negCacheV230.head === world.npcs[headId]: 60 -> 0 states (3/3 seeds)
  st.resources === st.resources12:           60 -> 0 states (3/3 seeds)

[wBase vs wRawOnly (NO migrateWorld)] First divergence tick: 181
  states.TH._negCacheV230.res.hardliner.cooldownUntilTick: a=193 vs b=181
  states.US._negCacheV230.res.hardliner.lastDecisionText:  a='ตรวจสอบและกระจาย...' vs b='สั่งปล่อยขบวนขนส่ง...'
  states.RU._negCacheV230.res.head.cooldownUntilTick:      a=196 vs b=181

[Tick 360] wBase vs wRawOnly differing top-level keys: 2
  states: states.US._negCacheV230.res.head.memories.length: a=3 vs b=1
  npcs:   npcs.NPC_1020.memories.length:                    a=3 vs b=1
  (Seed 202611717: 6 live NPCs diverged | Seed 42: 8 live NPCs diverged)
```

**สาเหตุรากเหง้า (Root Cause):**
1. `pickNegotiatorsV230` (`src/engine.js:16824-16832`) เก็บอ้างอิงออบเจกต์ NPC ตัวจริง (`head`, `chief`, `hardliner`) ลงใน `st._negCacheV230.res` โดยมีอายุแคช 30 ticks (`L16802`: `world.tick - st._negCacheV230.tick < 30`)
2. เมื่อผ่าน `JSON.parse(JSON.stringify(world))` ออบเจกต์ใน `st._negCacheV230.res.{head,chief,hardliner}` จะถูก **De-Alias** กลายเป็นสำเนา NPC แบบค้างแข็ง (detached zombie clones) ณ Tick 180
3. ใน Tick 181–209 เมื่อผู้เรียกทั้ง **32 จุด** ในระบบเจรจา/คว่ำบาตร/สนธิสัญญา v2.3.0 เรียก `pickNegotiatorsV230`, บรรทัด `L16804` เช็กเพียง `getValidNpc(c.headId)` (ซึ่งเป็น `true` เพราะตัวจริงยังมีชีวิต) แล้วคืนค่า `c` ที่มี zombie clones กลับไป ทำให้การอ่านค่าสถิติ/คูลดาวน์ได้ค่าเก่า และ **การเขียนความทรงจำ (`memories.push`) หรือการอัปเดตสถานะลงบน `neg.head` ไปลงที่ zombie clone แทน `world.npcs[id]`** ส่งผลให้ `npcs.NPC_1020` สูญเสียความทรงจำถาวร (`3` เหลือ `1`)
4. เช่นเดียวกัน `st.resources = st.resources12` (`L8417`) ถูกแยกเป็นสองออบเจกต์อิสระหลัง JSON round-trip ทำให้ระบบที่แก้ `st.resources` กับระบบที่อ่าน `st.resources12` ไม่ซิงก์กันอีกต่อไป

**แนวทางแก้ไข (Fix Recommendation):**
- เก็บเฉพาะ ID (`headId`, `chiefId`, `hardlinerId`) ใน `st._negCacheV230` และ resolve `world.npcs[id]` สดตอนคืนค่า (หรือไม่ serialize `_negCacheV230` เลย)
- ลบ alias `st.resources = st.resources12` หรือ re-bind `st.resources = st.resources12` ใน `migrateWorld` และลบ `_negCacheV230` ทุกครั้งตอน save/load

---

### `R2W4-07-02` — `migrateWorld` เขียนทับ State ที่วิวัฒนาการแล้วถึง 5 ระบบย่อยเพิ่มเติม (Strategic Resources, City Stepping-Stone, Company Importance, AirForce Counts, Alliance Approval) จน NATO เสียสมาชิกจริงหลัง Reload
- **ระดับความรุนแรง:** P0
- **ตำแหน่งโค้ด:** `src/engine.js:8419-8422` (`ensureStateDeepProfileV170`), `src/engine.js:13644` (`ensureRegionalParliamentsAndGovernorsV210`), `src/engine.js:12077-12088` (`enrichCompaniesConnectionV200`), `src/engine.js:5547-5556` (`ensureDeepMilitaryGraphV150`), `src/engine.js:14499-14509` (`evaluateStateAllianceCalculusV210`)

**หลักฐานจาก Node.js Diff (180 ticks → `JSON.parse(JSON.stringify)` → `migrateWorld()` → +180 ticks):**
```text
=== Immediate Tick-180 Overwrites by migrateWorld (on ALREADY v2.7.1 world) ===
Seed 202611717: stratRes=30/60 states | citySteppingStone=153 cities | allianceApproval=3 slots | companyStratImp=40 cos | airForces.countsByRole=12/60 states
Seed 42:        stratRes=30/60 states | citySteppingStone=144 cities | allianceApproval=1 slot  | companyStratImp=35 cos | airForces.countsByRole=12/60 states
Seed 999999:    stratRes=31/60 states | citySteppingStone=145 cities | allianceApproval=2 slots | companyStratImp=36 cos | airForces.countsByRole=11/60 states

Sample Exact Diffs (Seed 202611717):
  Tick 180: states.TH.strategicResources.semiconductors: 65 -> 66
  Tick 180: cities.CITY_TH_CBI.regionalPolitics.nationalSteppingStoneScore: 62 -> 63
  Tick 180: alliances[0].memberStatesData.SG.publicApprovalPct: 63 -> 62
  Tick 180: companies[0].strategicImportance: 83 -> 82
  Tick 180: airForces.TH.countsByRole.reconnaissance: 18 -> 24
  Tick 360: airForces.TH.countsByRole.reconnaissance: 42 (wBase) vs 38 (wRawMig)
  Tick 360: alliances[1] (ALLIANCE_NATO) members.length: 19 (wBase) vs 18 (wRawMig)
  Tick 360: partyV260.parties.PTY_369.links.allianceStance.ALLIANCE_NATO: "ANTI" vs <MISSING>
  Tick 360: Total diverged NPCs: 2,220 (seed 202611717) / 2,191 (seed 42) / 2,221 (seed 999999)
```

**สาเหตุรากเหง้า (Root Cause):**
นอกเหนือจาก `analyzeStatePowerNetwork` (`realInfluence`) และ `armies`/`militaryUnits` ที่พบใน `W4-07-03` แล้ว ห่วงโซ่ `migrateWorld` ยังรันฟังก์ชัน initializer แบบ **ไม่มี guard ตรวจว่าโลกอยู่ในเวอร์ชันปัจจุบันแล้ว** ทำให้เกิดการเขียนทับ state จริง 5 จุดใหญ่:
1. `ensureStateDeepProfileV170` (`L8419-8422`) บังคับคัดลอก `st.resources12.{oil, semiconductors, rareEarths, foodGrain}` ทับ `st.strategicResources.*` ทุกครั้ง ล้างผลกระทบจากสงคราม/มาตรการคว่ำบาตร (`L4276`, `L20216`) ในกว่าครึ่งโลก (30–31/60 รัฐ)
2. `ensureRegionalParliamentsAndGovernorsV210` (`L13644`) คำนวณ `rp.nationalSteppingStoneScore` ทับใหม่ใน 144–153 เมือง
3. `enrichCompaniesConnectionV200` (`L12077-12088`) เขียนทับ `governmentRelations`, `politicalInfluence`, `strategicImportance` ของบริษัท (35–40 แห่ง) และตั้ง `ceo._powerDirty = true`
4. `ensureDeepMilitaryGraphV150` (`L5547-5556`) รีเซ็ตตารางจำนวนเครื่องบิน `airForces[stId].countsByRole` ใน 11–12 รัฐ
5. `evaluateStateAllianceCalculusV210` (`L14499-14509`) เขียนทับ `publicApprovalPct` ของสมาชิกพันธมิตรก่อนรอบประเมินปกติใน `stepDay` ส่งผลให้เกิดโดมิโนจน **ประเทศสมาชิก 1 รัฐถอนตัวออกจาก `ALLIANCE_NATO`** (`19 → 18` สมาชิก) ที่ Tick 360

**แนวทางแก้ไข (Fix Recommendation):**
- เพิ่ม version/flag guard ที่ชัดเจนในทุก `ensureWorldSystemsV*` wrapper (เช่น `if (world._v170) return;`, `if (world._v200) return;`, `if (world._v210) return;`) และแยก "schema migration" ออกจาก "runtime cache rebuild" โดยเด็ดขาด

---

### `R2W4-07-03` — Schema Split ระหว่าง v2.6.0 (`political_partner`) กับ v2.0.0 `migrateWorld` (`politicalPartner`) เปลี่ยน Relationship Type ถึง 922–976 รายการต่อการโหลด และทำให้สูตรคำนวณอำนาจสลับข้าง
- **ระดับความรุนแรง:** P1
- **ตำแหน่งโค้ด:** `src/engine.js:34558` (`partyV260` co-partisan builder), `src/engine.js:10386` (`ensureNPCPowerModelV200`), `src/engine.js:9119` (loyalty/support check), `src/engine.js:10514` (power network check)

**หลักฐานจาก Node.js Diff:**
```text
Before migrateWorld (Tick 180): npcs.NPC_1001.relationships[2].type = "political_partner"
After  migrateWorld (Tick 180): npcs.NPC_1001.relationships[2].type = "politicalPartner"
Total relationships silently renamed per migrateWorld call:
  Seed 202611717: 947 relationships
  Seed 42:        976 relationships
  Seed 999999:    922 relationships
```

**สาเหตุรากเหง้า (Root Cause):**
1. ระบบพรรคการเมือง v2.6.0 (`src/engine.js:34558`) สร้างความสัมพันธ์ร่วมพรรคกับหัวหน้าพรรคโดยใช้ค่า enum แบบ snake_case: `type: 'political_partner'`
2. แต่ใน `migrateWorld`, `ensureNPCPowerModelV200` (`src/engine.js:10386`) มีโค้ดแปลง schema เก่า: `if (r.type === 'political_partner') r.type = 'politicalPartner';` (camelCase)
3. ปัญหาคือโค้ดที่อ่าน `r.type` ในเอนจินแตกออกเป็น 2 มาตรฐาน:
   - `src/engine.js:9119`: `['ally', 'friend', 'political_partner', 'mentor', 'family'].includes(relToHead.type)` → ให้โบนัส `+16` เฉพาะ **snake_case**
   - `src/engine.js:10514`: `['ally', 'friend', 'mentor', 'protege', 'politicalPartner', ...].includes(r.type)` → นับเข้า Power Network เฉพาะ **camelCase**
4. ผลคือ **ก่อน Save/Load** สมาชิกพรรคเกือบพันคนได้โบนัสจาก `L9119` แต่ตกหล่นจาก `L10514`; **หลัง Save/Load** พวกเขาจะถูกเปลี่ยนชื่อเป็น `politicalPartner` ทำให้เสียโบนัส `L9119` และเพิ่งไปเข้า `L10514` แทน!

**แนวทางแก้ไข (Fix Recommendation):**
- ปรับ `src/engine.js:34558` ให้ใช้ `'politicalPartner'` (canonical v2.0+ enum) และปรับ `src/engine.js:9119` ให้รองรับ `'politicalPartner'` (หรือทำ helper `isPoliticalPartnerRel(type)`)

---

### `R2W4-07-04` — `migrateWorld` พังด้วย `TypeError` 13 กรณีบน Partial / Corrupted Payloads (รวมถึง `partyV260: {}` → `PTY_NaN`, `summitV230: {}`, missing containers และ `null` entries) และไม่ซ่อม `NaN` Primitives
- **ระดับความรุนแรง:** P1
- **ตำแหน่งโค้ด:** `src/engine.js:31733` (`ensureWorldSystemsV260`), `src/engine.js:17884` (`runSummitCycleV230`), `src/engine.js:9318` (`ensureWorldSystemsV170`), `src/engine.js:4688`, `src/engine.js:5243`, `src/engine.js:6144`, `src/engine.js:7086`, `src/engine.js:9915` (`validateAndHealWorld`), `src/engine.js:1953`, `src/engine.js:2133`, `src/engine.js:2165`

**หลักฐานจาก Node.js Torture Test (29 Payloads):**
```text
=== Hard TypeError Crashes (13 cases) ===
1.  world.partyV260 = {}         -> migrateWorld: TypeError: Cannot set properties of undefined (setting 'PTY_NaN') @ src/engine.js:31733
2.  world.summitV230 = {}        -> stepDay:      TypeError: Cannot read properties of undefined (reading 'length') @ runSummitCycleV230 (src/engine.js:17884)
3.  Missing world.cities         -> migrateWorld: TypeError: Cannot convert undefined or null to object @ Object.values
4.  Missing world.camps          -> migrateWorld: TypeError: Cannot read properties of undefined (reading 'NAVB_TH_SATTAHIP') @ src/engine.js:9318
5.  Missing world.carriers       -> migrateWorld: TypeError: Cannot convert undefined or null to object @ Object.values
6.  Missing world.npcs           -> migrateWorld: TypeError: Cannot convert undefined or null to object @ Object.keys
7.  Missing world.wars           -> stepDay:      TypeError: Cannot read properties of undefined (reading 'find') @ evaluateNPCUnifiedMind (src/engine.js:2165)
8.  Missing world.metrics        -> stepDay:      TypeError: Cannot read properties of undefined (reading 'coreEvaluations') @ evaluateNPCUnifiedMind (src/engine.js:2133)
9.  Missing world.convoys/sorties-> stepDay:      TypeError: Cannot read properties of undefined (reading 'length') @ updateActiveConvoys (src/engine.js:1953)
10. Missing state.positions (TH) -> migrateWorld: TypeError: Cannot read properties of undefined (reading 'SUPREME_COMMANDER') @ src/engine.js:4688
11. world.npcs.NPC_1001 = null   -> migrateWorld: TypeError: Cannot read properties of null (reading 'alive') @ src/engine.js:5243
12. world.cities.CITY_TH_BKK=null-> migrateWorld: TypeError: Cannot read properties of null (reading 'stateId') @ src/engine.js:6144
13. world.wars = [null]          -> migrateWorld: TypeError: Cannot read properties of null (reading 'status') @ src/engine.js:7086

=== Silent NaN / null Poisoning (No Validation or Healing) ===
- world.tick = NaN               -> stays NaN forever (all periodic % N systems silently dead)
- world.seed = NaN               -> stays NaN (SeededRNG silently collapses to seed 0)
- world.year=null, dayOfYear=NaN -> world.dateString becomes "null-01-NaN"
- TH.gdpB=NaN, TH.treasuryB=NaN  -> validateAndHealWorld() ignores NaN; remains NaN after 5 ticks
```

**สาเหตุรากเหง้า (Root Cause):**
1. ฟังก์ชัน `ensureWorldSystemsV260` และ `ensureWorldSystemsV230` ตรวจเพียงการมีอยู่ของออบเจกต์ชั้นนอก (`if (!world.partyV260)`) โดยไม่ตรวจฟิลด์ภายใน (`parties`, `nextPartyId`, `talks`) ทำให้ `{}` ก่อให้เกิด `PTY_NaN` และ `TypeError`
2. `migrateWorld` และ `validateAndHealWorld` (`L9915`) ไม่ได้สร้างค่าเริ่มต้นให้โครงสร้างหลักที่ขาดหาย (`cities`, `camps`, `carriers`, `npcs`, `wars`, `metrics`, `convoys`, `sorties`, `state.positions`), ไม่กรอง `null` entries ออกจาก dictionary/array, และไม่มีการตรวจสอบ `Number.isFinite(...)` สำหรับฟิลด์ตัวเลขสำคัญ (`tick`, `seed`, `year`, `dayOfYear`, `gdpB`, `treasuryB`)

**แนวทางแก้ไข (Fix Recommendation):**
- เพิ่มขั้นตอน `sanitizeWorldSchema(world)` ที่ต้น `migrateWorld` เพื่อบังคับโครงสร้างหลักทุกตัวให้มีชนิดถูกต้อง, ลบ `null`/non-object entries ใน `npcs`/`cities`/`camps`/`wars`, ตรวจ sub-fields ของ `partyV260`/`summitV230`/`kinV250`/`disasterV240`, และแทนที่ `NaN`/`Infinity` ด้วยค่า fallback ที่ปลอดภัย (`Number.isFinite`)

---

### `R2W4-07-05` — การรั่วไหลของ `performance.now()` / `Date.now()` เข้าสู่ `world.metrics.tickTimesMs` และ Edit-Center PRNG (`src/ui.js:4329, 4811`) ทำลาย Bit-Exact Determinism
- **ระดับความรุนแรง:** P1
- **ตำแหน่งโค้ด:** `src/engine.js:2728, 2812-2816` (`stepDay`), `src/ui.js:4329` (`btnSpawnCustomNPC`), `src/ui.js:4811` (`btnTriggerAnnualRecruitmentNow`)

**หลักฐานจาก Node.js (Fresh Run A vs Fresh Run B, Seed `202611717`, 60 ticks):**
```text
Fresh A vs B diffs (excluding world.metrics.tickTimesMs): 0
world.metrics.tickTimesMs A[0..2]: [ 49.752, 1.506, 1.514 ]
world.metrics.tickTimesMs B[0..2]: [ 31.306, 7.011, 3.935 ]
JSON.stringify(wA) === JSON.stringify(wB): false (differs on EVERY run!)

src/ui.js wall-clock PRNG leaks into live world state:
  L4329: const rng = new Engine.SeededRNG(Date.now()); // btnSpawnCustomNPC -> Engine.generateContextualNPC(world, rng, ...)
  L4811: const rng = new Engine.SeededRNG(Date.now()); // btnTriggerAnnualRecruitmentNow -> 60x generateContextualNPC(world, rng, ...)
```

**สาเหตุรากเหง้า (Root Cause):**
1. แม้ `src/engine.js` จะไม่มี `Math.random()` เลย (0 จุด) แต่ `stepDay` (`L2728`, `L2812-2816`) วัดเวลา wall-clock ด้วย `performance.now()` / `Date.now()` แล้ว push ลง `world.metrics.tickTimesMs` ซึ่งอยู่ในโครงสร้าง `world` ที่ถูก serialize ทำให้ snapshot ของโลกไม่เคย bit-exact deterministic ข้ามการรันสองครั้ง
2. ใน `src/ui.js` ปุ่ม Edit Center 2 ปุ่ม (`btnSpawnCustomNPC` `L4329` และ `btnTriggerAnnualRecruitmentNow` `L4811`) ใช้ `Date.now()` เป็น seed ให้ `SeededRNG` เพื่อสุ่มคุณสมบัติ/ชื่อของ NPC ใหม่ลงใน `world.npcs` โดยตรง ทำให้การจำลองไม่สามารถทำซ้ำจาก seed เดิมได้

**แนวทางแก้ไข (Fix Recommendation):**
- แยก `tickTimesMs` ไปเก็บใน runtime profiler นอก `world` (หรือยกเว้นจาก `serializeWorldForSave` และ checksum)
- ใน `src/ui.js:4329` และ `L4811` ให้ใช้ seed ที่คำนวณจาก `(world.seed + world.tick * 7919 + world.nextId * 31) >>> 0` แทน `Date.now()`

---

### `R2W4-07-06` — PRNG Seed Coercion & Wrapper Inconsistency: `world.seed = 0` ชนกับ `seed = 2026` ใน Wrapper v2.0–v2.7 และ `stepDay` v2.6.0 / v2.7.0 เมิน `rngInstance` ที่ส่งเข้ามา
- **ระดับความรุนแรง:** P2
- **ตำแหน่งโค้ด:** `src/engine.js:12673, 14948, 16601, 20817, 24528, 29627` (`world.seed || 2026`), `src/engine.js:37087` (`stepDay` v2.6.0), `src/engine.js:40737` (`stepDay` v2.7.0)

**หลักฐานจาก Node.js:**
```text
1. SeededRNG edge cases:
   SeededRNG(0):   seed=0, next()=[0.26642920868471265, 0.0003297457005828619]
   SeededRNG(NaN): seed=0, next()=[0.26642920868471265, 0.0003297457005828619]
   SeededRNG('abc'): seed=0, next()=[0.26642920868471265, 0.0003297457005828619]
   SeededRNG(null):  seed=0, next()=[0.26642920868471265, 0.0003297457005828619]

2. Seed 0 vs Seed 2026 collision (30 ticks):
   w0.seed: 0 | w2026.seed: 2026
   w0.summitV230 === w2026.summitV230: true (IDENTICAL PRNG stream in v2.0-v2.7 wrappers!)

3. stepDay v2.6.0 (L37087) & v2.7.0 (L40737) ignore explicit rngInstance:
   L37087: const rng = new SeededRNG(((world.seed || 2026) + (world.tick || 1) * 15485863) >>> 0);
   L40737: const rng = new SeededRNG(((world.seed || 2026) + (world.tick || 1) * 179424673) >>> 0);
   (Both accept `rngInstance = null` in signature but discard it completely!)
```

**สาเหตุรากเหง้า (Root Cause):**
1. `stepDay` base (`L2729`) ใช้ `world.seed + world.tick * 7919` (รักษา `seed = 0`) แต่ wrapper ทั้ง 8 ชั้นตั้งแต่ v2.0.0–v2.7.0 ใช้ `(world.seed || 2026)` ซึ่งใน JavaScript `0` เป็น falsy จึงถูกแปลงเป็น `2026` ทำให้ `seed = 0` ชนกับ `seed = 2026` ในระบบ v2.0–v2.7 ทั้งหมด
2. `stepDay` v2.6.0 (`L37087`) และ v2.7.0 (`L40737`) ไม่ได้เขียน `const rng = rngInstance || new SeededRNG(...)` เหมือนชั้นก่อนหน้า ทำให้การฉีด custom `rngInstance` (เช่นใน `runBenchmarkSuite` หรือ deterministic replay harness) ไม่มีผลกับระบบพรรคการเมืองและระบบผู้ประกอบการ/Action Ledger

**แนวทางแก้ไข (Fix Recommendation):**
- เปลี่ยน `(world.seed || 2026)` เป็น `(Number.isFinite(world.seed) ? world.seed : 2026)` ทุกชั้น
- เปลี่ยน `L37087` และ `L40737` เป็น `const rng = rngInstance || new SeededRNG(...)` ให้สอดคล้องกับชั้น v1.7–v2.5

---

### `R2W4-07-07` — `serializeWorldForSave` ไม่มีตัวป้องกัน Circular References และทำลาย `Set` / `Map` / `BigInt` เงียบๆ หรือพังทันที
- **ระดับความรุนแรง:** P2
- **ตำแหน่งโค้ด:** `src/engine.js:2912-2925` (`serializeWorldForSave`)

**หลักฐานจาก Node.js:**
```text
1. Circular ref (w.states.TH._circularSelf = w.states.TH):
   serializeWorldForSave -> TypeError: Converting circular structure to JSON
     --> starting at object with constructor 'Object'
     --- property '_circularSelf' closes the circle
2. BigInt (w._testBigInt = 123n):
   serializeWorldForSave -> TypeError: Do not know how to serialize a BigInt
3. Set / Map / Function:
   Input:  { _testSet: new Set(['US','CN']), _testMap: new Map([['k',123]]), _testFn: () => 1 }
   Output: { _testSet: {}, _testMap: {}, _testFn: undefined } (silent data loss!)
```

**สาเหตุรากเหง้า (Root Cause):**
`serializeWorldForSave` (`src/engine.js:2925`) ทำ deep clone ด้วย `JSON.parse(JSON.stringify(world))` โดยไม่มี `replacer` ที่ตรวจจับ `WeakSet` (cycle guard) หรือแปลงชนิดข้อมูลที่ไม่ใช่ JSON (`Set` → Array, `Map` → Object, `BigInt` → String/Number) หากมีปลั๊กอิน โหมดแก้ไข หรือแพตช์ในอนาคตเผลอเก็บ `Set`/`Map` หรือ circular pointer ใน `world` ระบบ Save จะพังหรือทำข้อมูลหายทันที

**แนวทางแก้ไข (Fix Recommendation):**
- ใช้ `replacer` ที่มี `WeakSet` สำหรับกัน circular reference (เตือนและตัดเฉพาะวงจร) พร้อมแปลง `Set`/`Map`/`BigInt` อย่างปลอดภัย (หรือใช้ `structuredClone` ก่อนตัดฟิลด์ cache แล้วค่อย `JSON.stringify` ด้วย safe replacer)
