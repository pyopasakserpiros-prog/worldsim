# รายงานการตรวจสอบซ้ำ (Wave 1 Re-Audit Report) — Auditor W1R-01

**ขอบเขต:** Core Loop, RNG, `createInitialWorld`, `migrateWorld`, `stepDay` Wrappers (16 ชั้น), `runAutonomousFullAgencyCycleV271` และ Pure Observer / Strict Neutrality / Organic Emergence (`src/engine.js` — 41,565 บรรทัด, ตรวจสอบร่วม `src/ui.js` เฉพาะจุดเชื่อมโยง)  
**เป้าหมาย:** World 2026 `v2.7.1` (`/working_dir/c_e0709140ac013b10/world2026_dev/`) | **โหมด:** Read-Only Re-Audit  
**หมายเหตุ:** รายงานนี้คัดเฉพาะ **ประเด็นใหม่ที่ยังไม่ซ้ำ** กับรายงาน Wave 1 เดิม (`W1_01_core_loop_wrappers.md`)

---

## สรุปภาพรวม (Executive Summary)

จากการตรวจสอบซ้ำเชิงลึกตามวิสัยทัศน์หลักทั้ง 3 ข้อ (100% Strict Neutrality, 100% Organic & Natural Emergence, Pure Observer + Edit-Only Sandbox) และการตรวจหา Code/Logic/Domino Bugs ที่หลุดรอดใน Core Loop และ Wrappers พบประเด็นใหม่ที่ยืนยันได้จริง **10 รายการ** (**P0:** 0 | **P1:** 6 | **P2:** 3 | **P3:** 1):

- **ละเมิด Strict Neutrality (No Protagonist):** พบการให้แต้มความสัมพันธ์เริ่มต้น `+15` แก่ `'TH'` กับทุกประเทศ (`score = 75` เทียบ `60`), Hardcode `leaderId: 'TH'` ในพันธมิตร, แยกสาขา `st.id === 'TH'` ในกองทัพ/เรือดำน้ำ, Hardcode `playerStateId = 'TH'`, Default Watchlist, และ Fallback `'TH'` ในหลายระบบ (รวมถึง Bug ลายเซ็น `generateSpecialChronicleReportV220` ใน v2.7.0 ที่ทำให้รายงานของประเทศอื่นตกกลับเป็น `'TH'`)
- **เศษระบบ Player-Control & Edit Freeze:** พบ `!world.aiSandbox && st.id === world.playerStateId` หลงเหลือถึง **14 จุด** ใน Engine และ UI ซึ่งยกเว้น `'TH'` จากกลไกวิกฤตหลายระบบ และ `st.playerEdited = true` แช่แข็งตัวแปรการเมือง 4 ตัวถาวรหลังผู้ใช้แก้ไขใน Edit-Only Sandbox
- **Dead Code ทางคณิตศาสตร์ & Non-Organic Spawns:** พบ Modulo Mismatch ที่ทำให้ฟังก์ชันสำคัญ **ไม่มีวันทำงานตลอดกาล** ใน `stepDay` v1.6.0 (รัฐบริวารประกาศเอกราชไม่ได้, เจ้าบ้านชนะสงครามปลดปล่อยรัฐบาลพลัดถิ่นไม่ได้) และ v1.7.0 (วิกฤตราคาน้ำมันโลกใน `runDynamicEventsCycleV170` ไม่เคยเกิด) รวมถึง `runRandomEvents` แบบ Magic Spawn และลำดับ Insertion-Order Bias (`TH` อยู่ index 0) ใน `runAutonomousFullAgencyCycleV271`

---

## รายละเอียดประเด็นที่พบ (Verified New Findings)

### `W1R-01-01` — อคติเชิงโครงสร้างให้ `'TH'` ใน `createInitialWorld`, `ensureDeepMilitaryGraphV150` และ `ensureWorldSystemsV210`
**ระดับความรุนแรง:** P1  
**หมวดหมู่:** Strict Neutrality Violation / Hardcoded Protagonist Bias  
**ตำแหน่งในโค้ด:**
- `src/engine.js:L766-769` (`createInitialWorld`)
- `src/engine.js:L793-799` (`createInitialWorld`), `L14220`, `L14380` (`ensureWorldSystemsV210`)
- `src/engine.js:L890-896` (`createInitialWorld`)
- `src/engine.js:L5436-5499`, `L5537` (`ensureDeepMilitaryGraphV150`)

**สาเหตุ (Root Cause):**
1. ที่ `L766-769` ใน `createInitialWorld`:
   ```js
   } else if (a === 'TH' || b === 'TH') {
     status = 'Peace';
     score = 75;
   }
   ```
   ในขณะที่คู่ประเทศอื่นทั้งหมดได้ค่าเริ่มต้น `score = 60` (`L753`) โค้ดกลับให้ `'TH'` มีความสัมพันธ์เริ่มต้น `75` กับทุกประเทศในโลก (ยกเว้นคู่พันธมิตร/ศัตรูมหาอำนาจที่ระบุเฉพาะ) ทำให้ `'TH'` ได้เกราะป้องกันทางการทูต +15 แต้มแบบไม่สมมาตรตั้งแต่วันแรก
2. ที่ `L793-799`, `L14220`, `L14380` มีการ Hardcode `leaderId: 'TH'` ให้กับ `ALLIANCE_ASEAN` และ `ALLIANCE_INDO_GULF` แทนที่จะคำนวณผู้นำกลุ่มตามน้ำหนัก GDP/พลังอำนาจจริงของสมาชิก
3. ที่ `L890-896` (`camp.stateId === 'TH' ? 110 : 160`, `160 : 220`, `36 : 56`) และ `L5436-5499`, `L5537` (`st.id === 'TH'`) มีการแยก Branch เฉพาะสำหรับ `'TH'` ทั้งชื่อกองเรือ ชื่อเรือรบ และจำนวนเรือดำน้ำ (`+ (st.id === 'TH' ? 1 : 2)`) แทนการใช้ Data-Driven Schema เดียวกันทุกประเทศ

**ผลกระทบแบบโดมิโน:** `'TH'` มีโอกาสถูกโจมตีน้อยกว่าประเทศอื่นในระดับเดียวกันอย่างผิดธรรมชาติ และมีโอกาสเข้าเกณฑ์ความสัมพันธ์สูงสำหรับสนธิสัญญา/การรวมประเทศเร็วกว่าประเทศอื่น

**แนวทางแก้ไข (Recommended Fix):**
- ลบเงื่อนไข `else if (a === 'TH' || b === 'TH')` ที่ `L766-769` และคำนวณความสัมพันธ์เริ่มต้นแบบสมมาตรจาก Region, `rivalries`, `tradePartners` และระบอบการปกครอง
- คำนวณ `leaderId` ของพันธมิตรจากสมาชิกที่มี GDP/อำนาจรวมสูงสุดแบบไดนามิก
- ย้ายข้อมูลเรือรบ/กำลังพลเฉพาะประเทศไปไว้ใน Config กลางของแต่ละรัฐแบบเท่าเทียมกัน (Data-Driven) โดยไม่มี `if (st.id === 'TH')` ใน Logic สร้างโลก

---

### `W1R-01-02` — Hardcode `playerStateId = 'TH'`, Default Watchlist และ Fallback `'TH'` + Bug ลายเซ็น `generateSpecialChronicleReportV220` ใน v2.7.0
**ระดับความรุนแรง:** P1  
**หมวดหมู่:** Strict Neutrality Violation / Code Bug  
**ตำแหน่งในโค้ด:**
- `src/engine.js:L497` (`createInitialWorld`), `L3341` (Watchlist default)
- `src/engine.js:L6112` (`ensureTrackers`)
- `src/engine.js:L9920` (`validateAndHealWorld`)
- `src/engine.js:L36957` (`enrichChronicleEventV220` v2.6.0 wrapper)
- `src/engine.js:L37027` (`generateSpecialChronicleReportV220` v2.6.0 wrapper)
- `src/engine.js:L39410` (`computeLifePathScoresV270`)
- `src/engine.js:L40619-40633` (`generateSpecialChronicleReportV220` v2.7.0 wrapper)

**สาเหตุ (Root Cause):**
1. มีการ Hardcode `'TH'` เป็นประเทศหลักของระบบและ Fallback ใน 7 จุดทั่ว Engine เช่น `world.watchlist = ['TH', 'CITY_TH_BKK', 'CSG_US_FORD']` (`L497`), `if (!world.playerStateId) world.playerStateId = 'TH'` (`L6112`), `const stId = (ev && ev.stateId) || 'TH'` (`L36957`), `let stId = 'TH'` (`L37027`), และ `opts.stateId || person.stateId || 'TH'` (`L39410`)
2. **Code Bug เพิ่มเติมที่ `L40619-40633`:** Wrapper `generateSpecialChronicleReportV220` ของ v2.7.0 ประกาศพารามิเตอร์ `(world, formatId, opts = {})` ในขณะที่ฟังก์ชันเดิม v2.6.0 (`L37023`) ใช้ลายเซ็น `(world, formatId = 'AUTO', targetUri = null, rngInstance = null)`:
   - หากผู้เรียกส่ง `targetUri` เป็นสตริง เช่น `'state:US'` และ `rng` เป็นอาร์กิวเมนต์ที่ 4, `opts.stateId` จะเป็น `undefined` ทำให้รายงาน `'NEEDS_ASSESSMENT'`, `'FOUNDER_SPOTLIGHT'`, `'GENERATION_REPORT'` **ตกกลับไปสร้างรายงานของ `'TH'` แทน `'US'`**
   - เมื่อส่งต่อไปยัง `_origGenSpecialReportV270(world, formatId, opts)` (`L40632`) อาร์กิวเมนต์ที่ 4 (`rngInstance`) จะถูก **ตัดทิ้งทั้งหมด**

**ผลกระทบแบบโดมิโน:** ระบบ UI/รายงานที่เรียกสร้างรายงานพิเศษด้วย `targetUri` หรือ `rngInstance` จะได้ข้อมูลผิดประเทศ (เอนเอียงไป `'TH'` เสมอ) และสูญเสีย Determinism จาก `rngInstance`

**แนวทางแก้ไข (Recommended Fix):**
- ลบ `world.playerStateId` ทิ้งทั้งหมด; ตั้ง `watchlist: []` เป็นค่าว่างสำหรับ Pure Observer
- เปลี่ยน Fallback `'TH'` ทั้งหมดเป็น `Object.keys(world.states)[0] || null` (และข้ามการทำงานอย่างปลอดภัยหากไม่มีรัฐเหลือ)
- แก้ `generateSpecialChronicleReportV220` v2.7.0 (`L40619`) ให้รับ `(world, formatId = 'AUTO', targetUri = null, rngInstance = null)`, รองรับทั้ง `targetUri` รูปแบบ `'state:XX'` และ Object `{ stateId }`, และส่งต่อครบ 4 อาร์กิวเมนต์ไปยัง `_origGenSpecialReportV270(world, formatId, targetUri, rngInstance)`

---

### `W1R-01-03` — เศษระบบ Player-Control Mode (`!world.aiSandbox && st.id === world.playerStateId`) ยังฝังอยู่ 14 จุดทั่ว Engine และ UI
**ระดับความรุนแรง:** P1  
**หมวดหมู่:** Pure Observer Violation / Asymmetric Protection  
**ตำแหน่งในโค้ด:**
- `src/engine.js:L6111-6112` (`ensureTrackers`), `L7872-7876` (`toggleAutonomousSandbox`)
- `src/engine.js:L6409-6413` (`triggerCityRiot`), `L6432-6433` (`runOccupationTick`), `L6500-6503` (`pendingRiots` deadline)
- `src/engine.js:L7825` (`stepDay` v1.6.0)
- `src/engine.js:L12719` (`stepDay` v2.0.0), `L13573` (`runGlobalFinanceAndCurrencyCycleV210`), `L17845` (`runSummitCycleV230`), `L18747` (`runTradeWarMonthlyCycleV230`), `L19425` (`runMigrationPolicyReviewV230`), `L20543` (`runLegislationAndPolicyCycleV230`)
- `src/engine.js:L23235` (`runScandalCycleV240`), `L23800` (`runDefectionCycleV240`), `L24320`, `L24349` (`runAssassinationCycleV240`)
- `src/engine.js:L28060` (`runMovementCycleV250`), `L28609` (`runReferendumCycleV250`), `L29163` (`runTerrorCycleV250`)
- `src/engine.js:L35506` (`runPartyMonthlyCycleV260`)
- `src/ui.js:L1955-1959` (`btnToggleAiTop`), `L1983` (`world.states[world.playerStateId]`)

**สาเหตุ (Root Cause):**
ระบบ v2.7.1 ตั้งใจให้เกมเป็น Pure Observer + Edit-Only Sandbox โดยตั้ง `world.autonomousSandbox = true` แต่ในโค้ด v1.6.0–v2.6.0 ยังมีเงื่อนไข `world.aiSandbox === false` และ `st.id === world.playerStateId` ค้างอยู่ 14 จุด:
- หาก `world.aiSandbox` เป็น `false` (เช่นจากเซฟเก่า หรือถูกสลับผ่าน `toggleAutonomousSandbox` / ปุ่ม `btnToggleAiTop` ใน UI) ระบบจะ **ปิด AI ทั้งโลก** ใน Summit, Legislation, Trade War, Migration, Central Bank และ **ให้ภูมิคุ้มกัน `'TH'` (`playerStateId`)** ไม่ให้เกิด Scandal, Defection, Assassination, Coup Plot, Separatist Movement, Referendum, Terrorism หรือ Party Crisis รวมถึงค้างจลาจลใน `world.pendingRiots` รอคำสั่งผู้เล่นที่ไม่มีอยู่จริง

**แนวทางแก้ไข (Recommended Fix):**
- ถอด `world.playerStateId`, `world.pendingRiots` manual-wait branch และเงื่อนไข `world.aiSandbox === false` / `st.id === world.playerStateId` ออกจาก Engine ทั้งหมด
- ให้ `toggleAutonomousSandbox` เป็น No-Op หรือถอดปุ่มปิด AI (`btnToggleAiTop`) ออกจาก UI เพื่อให้ทุกรัฐทำงานอัตโนมัติ 100% ตลอดเวลาใน Pure Observer Mode

---

### `W1R-01-04` — Flag `st.playerEdited = true` แช่แข็งตัวแปรการเมือง 4 ตัวถาวรหลังผู้ใช้แก้ไขใน Edit-Only Sandbox
**ระดับความรุนแรง:** P1  
**หมวดหมู่:** Logic Bug / Edit-Only Sandbox Violation  
**ตำแหน่งในโค้ด:**
- `src/engine.js:L12377` (`applyPlayerEditCascade`)
- `src/engine.js:L12704-12709` (`stepDay` v2.0.0 wrapper)
- `src/engine.js:L14399` (`ensureWorldSystemsV210`)

**สาเหตุ (Root Cause):**
เมื่อผู้ใช้ใช้ Edit-Only Sandbox (`applyPlayerEditCascade(world, 'state', id, changes)`) เพื่อทดลองเปลี่ยนค่าประเทศ (What-If Edit) ระบบจะตั้ง `st.playerEdited = true` (`L12377`) จากนั้นใน `stepDay` v2.0.0 (`L12704`):
```js
if (!st.playerEdited) {
  st.economicPressure = ...
  st.oppositionPressure = ...
  st.militaryLoyalty = ...
  st.coalitionStability = ...
}
```
ทำให้รัฐที่เคยถูกแก้ไขแม้เพียงครั้งเดียว **หยุดอัปเดตตัวแปรการเมืองทั้ง 4 ตัวนี้ไปตลอดกาล** ไม่ว่าเศรษฐกิจจะพัง สงครามจะยืดเยื้อ หรือค่า `warExhaustion` จะพุ่งสูงแค่ไหนก็ตาม ซึ่งขัดกับหลักการ Edit-Only Sandbox ที่การแก้ไขควรเป็นจุดเริ่มต้นให้โลกจำลองวิวัฒนาการต่อตามธรรมชาติ

**แนวทางแก้ไข (Recommended Fix):**
- ลบเงื่อนไข `if (!st.playerEdited)` ที่ `L12704` ออก เพื่อให้ค่าที่ผู้ใช้แก้ไขค่อยๆ เปลี่ยนแปลงและปรับตัวตามกลไกโลกใน Tick ถัดๆ ไปตามธรรมชาติ (หรือคง `playerEdited` ไว้เฉพาะ Metadata แสดงผลใน UI เท่านั้น)

---

### `W1R-01-05` — Dead Code ทางคณิตศาสตร์ใน `stepDay` v1.6.0 (`t % 30 === 5` ขัดกับ `% 90 === 0` และ `% 6 === 0`) ทำให้รัฐบริวารประกาศเอกราชไม่ได้และปลดปล่อยรัฐบาลพลัดถิ่นไม่ได้
**ระดับความรุนแรง:** P1  
**หมวดหมู่:** Code Bug / Dead Code / Domino Effect  
**ตำแหน่งในโค้ด:**
- `src/engine.js:L7808-7811` (`stepDay` v1.6.0 wrapper)
- `src/engine.js:L6804`, `L6809`, `L6855` (`runExileCycle`)
- `src/engine.js:L7073` (`runDiplomacyDrift`)

**สาเหตุ (Root Cause):**
ใน `stepDay` v1.6.0 (`L7808-7811`) ฟังก์ชัน `runExileCycle` และ `runDiplomacyDrift` ถูกเรียก **เฉพาะ** เมื่อ `t % 30 === 5` (นั่นคือ `t = 30k + 5` ซึ่งเป็นเลขคี่เสมอ และมีเศษหาร 90 เป็น `5, 35, 65` เท่านั้น):
1. `L6804` & `L6855` (`runExileCycle`): ตรวจ `if (world.tick % 90 === 0)` — **เป็นไปไม่ได้ทางคณิตศาสตร์** (`t % 90` ไม่มีวันเท่ากับ `0`)
2. `L6809` (`runExileCycle`): ตรวจ `if (hostWar && world.tick % 6 === 0)` — **เป็นไปไม่ได้ทางคณิตศาสตร์** เพราะ `t = 30k + 5` เป็นเลขคี่เสมอ ไม่มีวันหารด้วย 6 ลงตัว ส่งผลให้แม้ประเทศเจ้าบ้านจะรบชนะผู้ยึดครองได้ ก็ **ไม่มีวันปลดปล่อยแผ่นดินคืนให้รัฐบาลพลัดถิ่น** (`liberateCity`)
3. `L7073` (`runDiplomacyDrift`): ตรวจ `if (st.stability > 72 && lord.stability < 38 && world.tick % 90 === 0)` — **เป็นไปไม่ได้ทางคณิตศาสตร์** ส่งผลให้ **รัฐบริวาร (Vassal) ไม่มีวันประกาศเอกราชหลุดพ้นจากเจ้าอาณานิคมได้เลยตลอดกาล** แม้เจ้าอาณานิคมจะล่มสลาย (`stability < 38`) แล้วก็ตาม

**แนวทางแก้ไข (Recommended Fix):**
- เปลี่ยนเงื่อนไข Modulo ภายใน `runExileCycle` และ `runDiplomacyDrift` ให้สอดคล้องกับรอบเรียกของ `stepDay` (เช่น `(world.tick - 5) % 90 === 0` หรือใช้ `rng.chance(...)` / Cooldown รายวันแทน) และถอด `world.tick % 6 === 0` ออกจาก `L6809` เพื่อให้การปลดปล่อยรัฐบาลพลัดถิ่นทำงานได้จริงตามผลสงคราม

---

### `W1R-01-06` — Dead Code ทางคณิตศาสตร์ใน `stepDay` v1.7.0 (`t % 45 === 25` ขัดกับ `world.tick % 180 === 0` ใน `runDynamicEventsCycleV170`)
**ระดับความรุนแรง:** P1  
**หมวดหมู่:** Code Bug / Dead Code  
**ตำแหน่งในโค้ด:**
- `src/engine.js:L10164-10165` (`stepDay` v1.7.0 wrapper)
- `src/engine.js:L9856-9867` (`runDynamicEventsCycleV170`)

**สาเหตุ (Root Cause):**
`stepDay` v1.7.0 เรียก `runDynamicEventsCycleV170(world, rng)` เฉพาะเมื่อ `t % 45 === 25` (`L10164`) แต่บรรทัดแรกใน `runDynamicEventsCycleV170` (`L9856`) กลับตรวจ:
```js
if (world.tick % 180 === 0 && rng.chance(0.18)) {
```
เนื่องจาก `180 = 4 × 45` และ `t = 45k + 25` ค่า `t % 180` จึงเป็นได้เพียง `25, 70, 115, 160` เท่านั้น **ไม่มีวันเท่ากับ `0` ตลอดกาล** ทำให้ระบบ Global Oil Crisis (`world.globalMarket.oilPriceIndex`, `activeGlobalCrisis`) เป็น Dead Code ที่ไม่เคยทำงานเลย

**แนวทางแก้ไข (Recommended Fix):**
- ลบเงื่อนไข `world.tick % 180 === 0` ออกจาก `L9856` หรือคำนวณ `oilPriceIndex` จากสถานะสงคราม/การปิดล้อมช่องแคบจริงทุก 45 วัน (หรือใช้ `(world.tick - 25) % 180 === 0`)

---

### `W1R-01-07` — ข้อยกเว้นไม่สมมาตร `(st.id !== 'US' && st.id !== 'CN')` ในระบบจัดซื้ออาวุธอัตโนมัติ (v1.1.0 `stepDay` Wrapper)
**ระดับความรุนแรง:** P2  
**หมวดหมู่:** Strict Neutrality / Hardcoded Country Exemption  
**ตำแหน่งในโค้ด:**
- `src/engine.js:L4295-4303` (`stepDay` v1.1.0 wrapper)

**สาเหตุ (Root Cause):**
ระบบจัดซื้ออาวุธระหว่างประเทศอัตโนมัติ (เมื่อ `st.treasuryB >= 380`) ยกเว้น `'US'` และ `'CN'` แบบ Hardcode (`(st.id !== 'US' && st.id !== 'CN')`) แทนที่จะตรวจจากศักยภาพการผลิตอาวุธในประเทศจริงหรือระดับความขาดแคลนยุทโธปกรณ์ หาก `'US'` หรือ `'CN'` สูญเสียเมืองอุตสาหกรรมในสงครามจะซื้ออาวุธไม่ได้ ขณะที่มหาอำนาจผู้ผลิตอื่น (`'RU'`, `'DE'`, `'FR'`, `'GB'`) กลับซื้อได้ตามปกติ

**แนวทางแก้ไข (Recommended Fix):**
- แทนที่ `(st.id !== 'US' && st.id !== 'CN')` ด้วยเงื่อนไขเชิงระบบ เช่น ตรวจกำลังการผลิตอุตสาหกรรมป้องกันประเทศภายในรัฐหรืออัตราส่วนยุทโธปกรณ์ต่อกำลังพล

---

### `W1R-01-08` — ระบบ `runRandomEvents` (v1.6.0) สุ่มเสกภัยพิบัติ/บูมเศรษฐกิจแบบ Magic Spawn ข้ามเงื่อนไขจริงของโลก
**ระดับความรุนแรง:** P2  
**หมวดหมู่:** Non-Organic Emergence / Legacy Duplicate System  
**ตำแหน่งในโค้ด:**
- `src/engine.js:L7715-7727` (`runRandomEvents`)
- `src/engine.js:L7814` (`stepDay` v1.6.0 wrapper)

**สาเหตุ (Root Cause):**
ทุกๆ 30 วัน (`t % 30 === 5`) `runRandomEvents` ทอยลูกเต๋า 20% (`rng.chance(0.2)`) แล้วสุ่มเลือกประเทศ (`rng.pick(live)`) และเหตุการณ์ (`rng.pick(DISASTERS)`) แบบ Uniform โดยไม่ดูภูมิศาสตร์ ภูมิอากาศ โครงสร้างพื้นฐาน เศรษฐกิจ หรือความมั่นคงของประเทศนั้นเลย อีกทั้งยังซ้ำซ้อนกับระบบ Living Disasters (`disasterV240`) ที่คำนวณจากเงื่อนไขจริง

**แนวทางแก้ไข (Recommended Fix):**
- ถอด `runRandomEvents` ออกจาก `stepDay` v1.6.0 (`L7814`) และให้ภัยพิบัติ/แรงกระแทกทางเศรษฐกิจทั้งหมดเกิดจากระบบที่ผูกกับเงื่อนไขจริงของโลก (`disasterV240`, Supply Chain, Chokepoints, War)

---

### `W1R-01-09` — Insertion-Order Bias (`TH` เป็น index 0), Sampling With Replacement และ Global Quota Caps ใน `runAutonomousFullAgencyCycleV271`
**ระดับความรุนแรง:** P2  
**หมวดหมู่:** Organic Emergence / Order Bias  
**ตำแหน่งในโค้ด:**
- `src/engine.js:L40807-40988` (`runAutonomousFullAgencyCycleV271`)

**สาเหตุ (Root Cause):**
1. **Unification Order Bias (`L40962-40988`):** วนลูป `activeStates` ตามลำดับ Key insertion order ของ `world.states` (ซึ่ง `'TH'` อยู่ลำดับที่ 0 เสมอ) และ `break` ทันทีเมื่อเจอ `stB` แรกใน Region เดียวกันที่ผ่านเกณฑ์ (`L40977`) แล้วทอย `rng.chance(0.03)` และ `break` ออกจากลูปรวม (`L40985`) ทำให้รัฐลำดับต้นๆ ได้สิทธิรวมประเทศก่อนรัฐลำดับท้ายเสมอ
2. **Sampling With Replacement (`L40811-40860`):** `satCandidates[rng.int(0, satCandidates.length - 1)]` (และ `cyberPool`, `infoPool`, `intelPool`) สุ่มแบบใส่คืน (with replacement) ทำให้รัฐเดิมอาจถูกสุ่มซ้ำและยิงดาวเทียมได้ 2 ดวงใน Tick เดียวกัน ขณะที่รัฐอื่นถูกข้าม และถูกจำกัดด้วย Global Quota Cap (`satCount < 2`, `cyberCount < 1` บน Tick เดียว `t % 30 === 19`) แทนการประเมินตามเงื่อนไข/Cooldown ของแต่ละรัฐอย่างอิสระ

**แนวทางแก้ไข (Recommended Fix):**
- ใช้ Fisher-Yates shuffle ด้วย `rng` ก่อนวนลูปรวมประเทศและสุ่ม Pool แบบไม่ใส่คืน (without replacement)
- กระจายการประเมินตาม Per-State Cooldown/Readiness แทน Global Quota Cap ที่กระจุกตัวใน Tick เดียว

---

### `W1R-01-10` — Insertion-Order Coupling ใน Base `stepDay` (`npcList` Tier Modulo)
**ระดับความรุนแรง:** P3  
**หมวดหมู่:** Architecture / Determinism Hygiene  
**ตำแหน่งในโค้ด:**
- `src/engine.js:L2784-2795` (`stepDay`)

**สาเหตุ (Root Cause):**
Base `stepDay` ใช้ `i % 30 === (world.tick % 30)` และ `i % 5 === tickMod` กับ `Object.values(world.npcs)` โดยอิงดัชนีลำดับ Insertion Order ของ Object `world.npcs` หากมีการเพิ่ม/ลบ/Migration NPC แล้วลำดับ Key เปลี่ยน จะทำให้รอบการตัดสินใจของ NPC อื่นๆ ทั้งโลกเลื่อนจังหวะตามไปด้วย

**แนวทางแก้ไข (Recommended Fix):**
- เปลี่ยนจาก `i % N` เป็น `hashStr(npc.id) % N` (เช่นเดียวกับที่ `runOccupationTick` ที่ `L6431` ทำกับ `c.id`) เพื่อให้รอบประเมินผูกกับตัวตนของ NPC เสมอไม่ว่าจะโหลดเซฟหรือ Migration กี่ครั้ง
