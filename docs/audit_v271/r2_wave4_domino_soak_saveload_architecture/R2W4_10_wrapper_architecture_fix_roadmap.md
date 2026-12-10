# รายงานการตรวจสอบเชิงลึก รอบที่ 2 (Pass-2 Deep Forensic Re-Audit) — Auditor R2W4-10
**ขอบเขต:** การทำแผนที่ห่วงโซ่ Wrapper ทั้งหมดใน `src/engine.js` (51 ฟังก์ชัน / 113 `_orig*` Monkey-Patches), ความเสี่ยงด้านลำดับการรัน (Pre-Hook / Post-Hook Ordering), Double-Mutation, Monkey-Patch Leaks & Bypasses, Global Mutable State Coupling และหนี้ทางเทคนิค (Architectural & Build/Test Debt)
**เป้าหมาย:** World 2026 `v2.7.1` (`/working_dir/c_e0709140ac013b10/world2026_dev/` — Read-Only Audit, ไม่มีการแก้ไขไฟล์ใดๆ ใน `world2026_dev/`)
**วันที่ตรวจสอบ:** 2026-12-10
**เอกสารอ้างอิงเพื่อไม่ให้ซ้ำซ้อน:** `W4_10_wrapper_architecture_fix_roadmap.md` (Wave 4 — 9 ข้อค้นพบ `W4-10-01` ถึง `W4-10-09`)

---

## บทสรุปผู้บริหาร (Executive Summary)

จากการทำ **Node.js Forensic Mapping** แบบครบถ้วนบนทุกฟังก์ชันที่ถูกห่อซ้อน (Monkey-Patched / Wrapped) ใน `src/engine.js` (`41,565` บรรทัด, `3.28 MB`) พร้อมการทดสอบยืนยันแบบ Live Execution ใน Node.js (`v18.20.4`) โดยไม่ซ้ำกับข้อค้นพบทั้ง 9 รายการของ Wave 4 (`W4-10-01`–`W4-10-09`) พบว่าจำนวน `_orig*` Monkey-Patch ที่แท้จริงใน `src/engine.js` สูงถึง **113 จุด ครอบคลุม 51 ฟังก์ชัน** (มากกว่าที่ Wave 4 นับไว้ 98 จุดอยู่ 15 จุด) และพบ **ข้อค้นพบใหม่ทั้งหมด 12 รายการ** (`P0`: 2 | `P1`: 6 | `P2`: 4 | `P3`: 0):

| รหัส | ระดับ | สรุปข้อค้นพบใหม่ (Pass-2) |
| :--- | :---: | :--- |
| `R2W4-10-01` | **P0** | `getStateSummaryMetrics` (2 ชั้น) แก้ไข Cached Object แบบ In-Place ทำให้ `militaryPowerScore` ของรัฐนิวเคลียร์เฟ้อ `+2,500` ทุกครั้งที่ถูกอ่าน (`8,801 -> 41,301` ใน 14 ครั้งบน tick เดียวกัน) |
| `R2W4-10-02` | **P0** | `holdParliamentSession` (3 ชั้น) Rollback ไม่ครบใน `V260`: สร้าง `HEAD_OF_STATE` ผีซ้อน 2 คน, ลบ Chronicle ปลอมไม่สำเร็จเมื่อแตะเพดาน 480 รายการ, และทำลายโบนัสตระกูล `V250` |
| `R2W4-10-03` | **P1** | `runRandomEvents` Wrapper ถูกทำลายถาวร: `v2.4.0` (`L22188`) เขียนทับโดยไม่เรียก `_origRunRandomEventsV230` ทำให้ `L20736–20760` เป็น Dead Code 100% และ `world._v240Handled = true` ค้างถาวร |
| `R2W4-10-04` | **P1** | `runMigrationPolicyReviewV230` (`V260`) พัง 2 ชั้น: บั๊กเพดาน 480 ปิดการทำงานลูปแก้ชื่อพรรค/เพิ่มที่นั่ง 100% และ Default Parameter `rngInstance = null` โยน `TypeError` ทันทีเมื่อเรียกโดยไม่ส่ง `rng` |
| `R2W4-10-05` | **P1** | `world._inTick160` Gate ไม่สมมาตรข้ามชั้น (`Layers 1–5` ถูกบล็อก แต่ `Layers 6–16` ทะลุผ่านได้หมด) และ Re-entrancy Lock ทั้ง 3 ตัวไม่มี `try/finally` เสี่ยง Deadlock ถาวร |
| `R2W4-10-06` | **P1** | `setDiplomaticStatus` (5 ชั้น) หัก Return Contract (คืน `undefined` เมื่อสงคราม >= 6), Post-Hook `V230` สร้างสงครามข้าม V140/V160/V210, และ `finally` ทับ `world.allowTruceBreak` ของผู้เรียก |
| `R2W4-10-07` | **P1** | `proposeLegislationBillV230` (`V260`) แก้ `world.chronicle[0].text` หลัง `addChronicle` `V270` บันทึก `actionLedgerV270` ไปแล้ว ทำให้เอกสารอ้างอิง `CHRON_0_16` ชี้ตัวบุคคลคนละคนกัน |
| `R2W4-10-08` | **P1** | `holdGubernatorialElectionV210` (3 ชั้น) ขัดแย้งกันเอง: `V250` บันทึก Chronicle ว่าฝ่ายแยกดินแดนชนะ แต่ `V260` เขียนทับ `rp.governorParty` เป็นพรรคระดับชาติทันทีในรอบเดียวกัน |
| `R2W4-10-09` | **P2** | `_seedSnapshotCacheV270` (`createInitialWorld` V270) แตกต่างระหว่าง Node.js vs Browser + การเรียกครั้งที่ 1 vs 2 และ `v2.7.1` ขาด Wrapper บน `createInitialWorld`/`migrateWorld` |
| `R2W4-10-10` | **P2** | Post-Hoc Wrapper & Signature Drift: `runNationalElectionV260` V270 ลงชื่อผู้สมัครหลังเลือกตั้งจบแล้ว, `handleNPCSuccession` V250 ทับ Default `causeType` ของ V210, และ `_lastDebutNpcsV260` เก็บ Object NPC เต็มก้อนจน Save ซ้ำซ้อน |
| `R2W4-10-11` | **P2** | Entity Navigation Layer Drift: `resolveEntity` (8 ชั้น) vs `searchAllEntities` (5 ชั้น — หยุดที่ v2.1 หา `party:`/`house:`/`disaster:` ไม่เจอ) vs `getEntityBreadcrumbs` (3 ชั้น — หยุดที่ v1.7 ขาด State แม่) |
| `R2W4-10-12` | **P2** | การวัดปริมาณหนี้สถาปัตยกรรม (Architectural Debt) และ Build/Test Friction: Monolith 41.5K บรรทัด, 65 Private `_*` Keys, UI Coupling 111 APIs, และไร้ `package.json`/Linter/CI |

---

## ส่วนที่ 1: แผนที่ห่วงโซ่ Wrapper ครบทั้ง 51 ฟังก์ชัน (113 `_orig*` Monkey-Patches)

จากการสแกน AST/Lexical ด้วย Node.js บน `src/engine.js` พบฟังก์ชันที่ถูก Monkey-Patch ทั้งหมด **51 ฟังก์ชัน** รวม **113 `_orig*` declarations** (รวมการเขียนทับโดยตรงโดยไม่ใช้ `_orig` อีก 1 จุดที่ `runRandomEvents` `L22188`):

### 1.1 กลุ่ม Core Lifecycle & Navigation Wrappers (ซ้อนทับ 3–16 ชั้น)

| ฟังก์ชัน | จำนวนชั้น (รวม Base) | ลำดับการห่อ (Base -> Outermost) | ลำดับการรันจริง (Execution Order) | ความผิดปกติที่พบใน Pass-2 |
| :--- | :---: | :--- | :--- | :--- |
| `stepDay` | 16 | `L2727` -> `L3950` -> `L4251` -> `L4626` -> `L6011` -> `L7785` -> `L10135` -> `L12668` -> `L14943` -> `L16598` -> `L20814` -> `L24525` -> `L29624` -> `L37084` -> `L40734` -> `L40992` | เข้า `v2.7.1 -> v1.0.0`, คลาย `v1.0.0 -> v2.7.1` | `_inTick160` ครอบเฉพาะ Layers 1–5 ไม่มี `try/finally` (`R2W4-10-05`) |
| `createInitialWorld` | 16 | `L472` -> `L3207` -> `L4086` -> `L4376` -> `L5092` -> `L6021` -> `L7833` -> `L10105` -> `L12653` -> `L14928` -> `L16583` -> `L20799` -> `L24510` -> `L29609` -> `L37069` -> `L40692` | เข้า `v2.7.0 -> v1.0.0`, คลาย `v1.0.0 -> v2.7.0` | `_seedSnapshotCacheV270` ลัดวงจรใน Node.js + ขาดชั้น `v2.7.1` (`R2W4-10-09`) |
| `migrateWorld` | 10 | `L7842` -> `L10176` -> `L12660` -> `L14935` -> `L16590` -> `L20806` -> `L24517` -> `L29616` -> `L37076` -> `L40726` | เข้า `v2.7.0 -> v1.6.0`, คลาย `v1.6.0 -> v2.7.0` | ขาด `v1.0.x`–`v1.5` และขาด `v2.7.1` (`autonomousSandbox` เป็น `undefined` หลัง migrate) (`R2W4-10-09`) |
| `resolveEntity` | 8 | `L4781` -> `L5894` -> `L10058` -> `L12591` -> `L14875` -> `L16609` -> `L20764` -> `L36928` | Pre-check URI จาก `v2.6.0 -> v1.0.0` | ล้ำหน้า `searchAllEntities` 3 ชั้น และ `getEntityBreadcrumbs` 5 ชั้น (`R2W4-10-11`) |
| `searchAllEntities` | 5 | `L5027` -> `L5972` -> `L10090` -> `L12623` -> `L14906` | เรียก `_orig(..., 250)` แล้วต่อท้ายและ `.slice(0, limit)` | หยุดที่ `v2.1.0` ค้นหา `party:`/`house:`/`disaster:`/`scandal:` ไม่ได้ (`R2W4-10-11`) |
| `setDiplomaticStatus` | 5 | `L2868` -> `L6000` -> `L7762` -> `L14866` -> `L20694` | `V230` -> `V210` -> `V160` -> `V140` -> `Base` | คืน `undefined` เมื่อสงคราม >= 6, Post-hook ข้าม V140/V160/V210, ทับ `allowTruceBreak` (`R2W4-10-06`) |
| `triggerMilitaryCoup` | 4 | `L3576` -> `L7303` -> `L29545` -> `L36111` | `V260` -> `V250` -> `V160` -> `Base` | `_inTick160` Gate ไม่สมมาตรข้ามชั้น (`R2W4-10-05`) |
| `getEntityBreadcrumbs` | 3 | `L4940` -> `L5938` -> `L10074` | `V170` -> `V140` -> `Base` | หยุดที่ `v1.7.0` ทำให้ `party:`/`powernet:`/`centralbank:` ขาด Parent State (`R2W4-10-11`) |
| `calculateStateCombatPotential` | 3 | `L3658` -> `L7434` -> `L10112` | `Base` -> `V160` (tech) -> `V170` (readiness/doctrine) | เรียก `ensureStateWorldSystems`/`ensureStateDeepProfileV170` ระหว่างคำนวณ (Read-side mutation) |
| `executeTacticalBattle` | 3 | `L5614` -> `L7879` -> `L12568` | Pre `V200` (`ensureWarMultiFrontsV200`) -> `Base` -> `V160` (`postBattleEffects` กลืน error) -> `V200` (General memory) | ปกติในเชิงลำดับ ยกเว้น `V160` กลืน exception เงียบ (รายงานแล้วใน `W4-10-05`) |
| `handleNPCSuccession` | 3 | `L10925` -> `L14855` -> `L29318` | `V250` (`_inHandleSuccessionV250=true`) -> `V210` -> `Base` | Default `causeType` ชนกัน (`'resigned'` ทับ `'dismissed'`) + ไม่มี `try/finally` (`R2W4-10-05`, `R2W4-10-10`) |
| `runAnnualGenerationalAndCareerCycle` | 3 | `L2491` -> `L29206` -> `L40579` | `Base` -> `V250` (`runAnnualKinCycleV250`) -> `V270` (`runAnnualLifePathAndYouthCycleV270`) | ผูกติดกับ `runAnnualKinCycleV250` ที่รั่ว `_lastDebutNpcsV260` (`R2W4-10-10`) |
| `holdGubernatorialElectionV210` | 3 | `L13653` -> `L29484` -> `L35745` | `Base` -> `V250` (Separatist win + Chronicle) -> `V260` (Party overwrite) | `V260` เขียนทับ `rp.governorParty` ขัดกับ Chronicle ของ `V250` (`R2W4-10-08`) |
| `launchGovernorNationalBidV210` | 3 | `L13717` -> `L29518` -> `L35835` | `Base` -> `V250` (House prestige) -> `V260` (Party leadership) | ทำงานต่อเนื่องกัน แต่ `V260` ย้ายพรรคโดยไม่เช็คเงื่อนไขสายตระกูลจาก `V250` |
| `holdParliamentSession` | 3 | `L4388` -> `L29569` -> `L35702` | `V260` (Early return `election`/`no_confidence`) -> `V250` -> `Base` | Ghost Duplicate `HEAD_OF_STATE` + 480-cap Chronicle leak + V250 bonus overwritten (`R2W4-10-02`) |
| `applyScandalVerdictAndFalloutV240` | 3 | `L22856` -> `L29598` -> `L36043` | `Base` -> `V250` (Blood feud) -> `V260` (Party scandal + leadership contest) | สอดคล้องกัน แต่ `V260` เรียก `syncLegacyPoliticsV260` ซ้ำ |
| `runRandomEvents` | 3 (พัง) | `L7715` -> `L20737` -> **`L22188` (Overwrite)** | **`L22188` เท่านั้น** (`L20737` และ `L7715` ถูกตัดขาด) | `L20736–20760` ตายสนิท + `_v240Handled` รั่วถาวร (`R2W4-10-03`) |
| `resolveBehindTheScenesSponsorV230` | 3 | `L19883` -> `L36331` -> `L40531` | `V270` -> `V260` -> `Base` | Param mismatch `(world, st, lawOrPolicy)` vs `(world, stateId, lawDef)` (รายงานแล้วใน `W4-10-03`) |
| `getChronicleDeepReportV220` | 3 | `L15682` -> `L36950` -> `L40590` | `V270` -> `V260` -> `Base` | Return contract เปลี่ยน (รายงานแล้วใน `W4-10-03`) |
| `generateSpecialChronicleReportV220` | 3 | `L16325` -> `L37023` -> `L40619` | `V270` -> `V260` -> `Base` | Signature เปลี่ยน `(world, formatId, targetUri, rng)` -> `(world, formatId, opts)` (รายงานแล้วใน `W4-10-03`) |

### 1.2 กลุ่ม Single-Wrapper Functions (31 ฟังก์ชัน — ซ้อนทับ 2 ชั้น)

ฟังก์ชันทั้ง 31 ตัวที่ถูกห่อ 1 ชั้น (`Base -> 1 Wrapper`) มีจุดบกพร่องสำคัญดังนี้:
- **กลุ่มที่พบความผิดปกติใหม่ใน Pass-2:**
  1. `getStateSummaryMetrics` (`L1470` -> `L4364`): **P0** Mutate cached object in-place (`R2W4-10-01`)
  2. `runMigrationPolicyReviewV230` (`L19340` -> `L36891`): **P1** 480-cap bypass + `rngInstance = null` crash (`R2W4-10-04`)
  3. `proposeLegislationBillV230` (`L19928` -> `L36412`): **P1** Post-hook chronicle rewrite desyncs `actionLedgerV270` (`R2W4-10-07`)
  4. `triggerNPCFoundNewState` (`L3456` -> `L7250`) & `triggerArmedRebellion` (`L3632` -> `L7293`): **P1** `_inTick160` asymmetric gate (`R2W4-10-05`)
  5. `runNationalElectionV260` (`L33446` -> `L40550`): **P2** Post-hoc candidate slating หลังเลือกตั้งเสร็จ (`R2W4-10-10`)
  6. `runAnnualKinCycleV250` (`L25975` -> `L36187`): **P2** `_lastDebutNpcsV260` เก็บ full NPC object ไม่เคยเคลียร์ (`R2W4-10-10`)
  7. `addChronicle` (`L1604` -> `L37579`): ยืนยันว่า `logEvent` (`L6196`) เรียก `addChronicle` ถูกต้อง และไม่มีจุดใดใน `engine.js` ที่เรียก `world.chronicle.unshift/push` ข้าม `addChronicle` (มีเพียง `L1623` ภายใน Base เอง) แต่ถูกทำลายความสอดคล้องโดย Wrapper อื่นที่แก้ `world.chronicle[0].text` ย้อนหลัง (`L36443`)
- **กลุ่ม Single-Wrapper อื่นๆ อีก 24 ฟังก์ชันที่ตรวจสอบแล้ว:** `recomputeCreditRatingV210` (`L13345->L18144`), `endWarPeace` (`L6947->L20677`), `setCentralBankPolicyV210` (`L13354->L24404`), `ensureFieldArmiesForWars` (`L7084->L24435`), `runMilitaryReadinessAndBaseLogisticsCycle` (`L9654->L24452`), `runSmartWarAI` (`L5806->L24472`), `runRnDCycle` (`L7448->L24492`), `handleNPCDeath` (`L2611->L29215`), `selectBestCandidateForRole` (`L9074->L29343`), `warDesire` (`L7539->L35877`), `willingnessV230` (`L16921->L35891`), `chooseGovernmentResponseV250` (`L27145->L35903`), `responseScoreV240` (`L21211->L35941`), `callReferendumV250` (`L28181->L35953`), `applyReferendumAftermathV250` (`L28273->L35984`), `rollVerdictV240` (`L22793->L36008`), `startDefectionV240` (`L23540->L36072`), `applyTreatyEffectsV230` (`L17300->L36160`), `pickContextualLawForStateV230` (`L19847->L36230`), `enactLegislationBillV230` (`L20148->L36457`), `executeLoserRetaliationV230` (`L19985->L36662`), `issueExecutivePolicyV230` (`L20308->L36776`), `triggerRegimeChangeStruggleV230` (`L20480->L36831`).

---

## ส่วนที่ 2: รายละเอียดข้อค้นพบใหม่ทั้งหมด (Pass-2 New Findings)

### `R2W4-10-01` — `getStateSummaryMetrics` (2-Layer Wrapper) แก้ไข Cached Object แบบ In-Place ทำให้ `militaryPowerScore` ของรัฐนิวเคลียร์เฟ้อ `+2,500` ทุกครั้งที่ถูกอ่าน
- **ระดับความรุนแรง:** P0
- **ตำแหน่งและ Call Chain:**
  - Base `getStateSummaryMetrics`: `src/engine.js:L1470–L1477`
  - Wrapper `V120`: `src/engine.js:L4363–L4372` (`_origGetStateSummaryMetricsV120`)
  - Call Chain: `UI / AI / Ranking -> Engine.getStateSummaryMetrics(world, stateId) [L4364] -> _origGetStateSummaryMetricsV120(world, stateId) [L1470] -> return world._summaryCache[stateId].data [L1476] -> res.militaryPowerScore += Math.min(2500, warheads * 8) [L4369]`
- **หลักฐานและสาเหตุ:**
  1. ใน Base `getStateSummaryMetrics` (`L1474–L1477`) มี Cache อายุ 6 tick (`if (cached && world.tick > 0 && world.tick - cached.tick < 6 && !st.frontlineDirty) return cached.data;`) ซึ่งคืน **Reference ของ Object เดิมใน `world._summaryCache[stateId].data`** โดยไม่ได้ clone
  2. Wrapper `V120` (`L4364–L4372`) ครอบอยู่ด้านนอก Cache และทำ **In-Place Mutation**:
     ```js
     if (res.state.nuclear && res.state.nuclear.warheads > 0) {
       res.militaryPowerScore += Math.min(2500, res.state.nuclear.warheads * 8);
     }
     ```
  3. ส่งผลให้ตั้งแต่ `world.tick >= 1` เป็นต้นไป ทุกครั้งที่ UI (เช่น การเรนเดอร์หน้าจอ, Tooltip, ตารางอันดับ) หรือ AI เรียก `getStateSummaryMetrics(world, stateId)` ซ้ำภายในหน้าต่าง 6 tick ค่า `militaryPowerScore` ของรัฐที่มีหัวรบนิวเคลียร์จะ **บวกเพิ่ม `+2,500` ซ้ำซ้อนไม่รู้จบ** บน Object เดียวกัน!
- **การยืนยันด้วย Node.js:**
  ```text
  const w1 = Engine.createInitialWorld(202611717);
  Engine.stepDay(w1); // tick = 1
  // Call 1..14 on 'US' (warheads = 1700)
  Same ref? true | Call 1: 8801 | Call 2: 11301 (+2500) | Call 3: 13801 (+2500) | Call 14: 41301
  ```
- **แนวทางแก้ไข:** ย้ายการคำนวณโบนัสหัวรบนิวเคลียร์เข้าไปใน Base `getStateSummaryMetrics` *ก่อน* บันทึกลง `world._summaryCache[stateId]`, หรือคืน `{ ...res, militaryPowerScore: res.militaryPowerScore + bonus }` โดยไม่ mutate `cached.data`

---

### `R2W4-10-02` — `holdParliamentSession` (3-Layer Wrapper) Rollback ไม่ครบใน `V260`: สร้าง `HEAD_OF_STATE` ผีซ้อน 2 คน, ลบ Chronicle ปลอมไม่สำเร็จที่เพดาน 480, และทำลายโบนัสตระกูล `V250`
- **ระดับความรุนแรง:** P0
- **ตำแหน่งและ Call Chain:**
  - Base `holdParliamentSession`: `src/engine.js:L4388–L4452` (Case 1 No-Confidence: `L4404–L4425`)
  - Wrapper `V250`: `src/engine.js:L29568–L29593` (`_origHoldParliamentSessionV250`)
  - Wrapper `V260`: `src/engine.js:L35701–L35740` (`_origHoldParliamentSessionV260`)
  - Call Chain: `holdParliamentSession(w, stId, 'auto') [L35702] -> _origHoldParliamentSessionV260 [L35730] -> V250 [L29569] -> Base [L4388] -> promoteNPC(w, newPM, 'HEAD_OF_STATE') [L4413] -> addChronicle [L4422] -> V260 incomplete rollback [L35731–L35738]`
- **หลักฐานและสาเหตุ:**
  1. **Ghost Duplicate `HEAD_OF_STATE` (การ Rollback ไม่ครบ):** เมื่อ `mode === 'auto'` และ Base `holdParliamentSession` (`L4404`) เข้าเงื่อนไข No-Confidence ระบบจะ `retireNPC(world, head)` (`L4412`) และ `promoteNPC(world, newPM, 'HEAD_OF_STATE')` (`L4413`) จากนั้น `V260` (`L35731–L35736`) พยายามย้อนกลับเฉพาะ `preHeadNpc.retired = false` และ `st.positions.HEAD_OF_STATE = preHeadId` **โดยไม่ได้ปลด `newPM.positionId` กลับ** ทำให้มี NPC ที่ยังมีชีวิตถือ `positionId === 'HEAD_OF_STATE'` พร้อมกัน **2 คน** ในรัฐเดียวกัน
  2. **Chronicle 480-Cap Rollback Failure:** `V260` เก็บ `preChronLen = world.chronicle.length` (`L35713`) แล้วเช็ค `if (world.chronicle.length > preChronLen) world.chronicle.shift()` (`L35735`) แต่เนื่องจาก `addChronicle` ตัดความยาว `world.chronicle` ที่ 480 (`L1624–L1625`) เมื่อ Chronicle เต็ม 480 รายการ เงื่อนไข `480 > 480` จะเป็น **`false` เสมอ** ทำให้ข่าวปลอม `[มติรัฐสภาเปลี่ยนขั้วรัฐบาล!]` ค้างอยู่ใน Chronicle คู่กับข่าวของ `runNoConfidenceV260`
  3. **Bypass & Overwrite ของชั้น `V250`:** เมื่อ `mode === 'election'` หรือ `'no_confidence'` (`L35715–L35727`) `V260` return ออกก่อนโดยไม่เรียก `_origHoldParliamentSessionV260` ทำให้ข้ามชั้น `V250` ไปทั้งหมด และใน `mode === 'auto'` `V250` บวก `st.parliament.coalitionSeats += 10` (`L29588`) แต่ถูก `V260` เรียก `syncLegacyPoliticsV260(world, stateId)` (`L35738`) เขียนทับกลับทันที
- **การยืนยันด้วย Node.js:**
  ```text
  // world.chronicle.length === 480, US approval=15, stability=15
  Engine.holdParliamentSession(w2, 'US', 'auto')
  res2: true | headBefore: NPC_1020 | current HEAD_OF_STATE: NPC_1785
  Alive NPCs with positionId===HEAD_OF_STATE in US: 2 [
    'NPC_1785:Nathaniel Edwards(retired=false)',
    'NPC_1825:Savannah King(retired=false)'
  ]
  Fake legacy no-confidence chronicle still present at 480-cap? true CHRON_0_481
  ```
- **แนวทางแก้ไข:** ยุบ `holdParliamentSession` ทั้ง 3 ชั้นเป็น Single Implementation โดยเอา Legacy No-Confidence ออกจาก `Base` (ส่งต่อให้ `runNoConfidenceV260` โดยตรงตั้งแต่ต้นแทนการรันแล้ว Rollback) และคำนวณโบนัสตระกูล `V250` ผ่านระบบ Party Support/Seats ของ `V260`

---

### `R2W4-10-03` — `runRandomEvents` Wrapper ถูกทำลายถาวร: `v2.4.0` เขียนทับโดยไม่เรียก `_orig` ทำให้ `V230` เป็น Dead Code 100% และ `world._v240Handled = true` รั่วค้างถาวร
- **ระดับความรุนแรง:** P1
- **ตำแหน่งและ Call Chain:**
  - Base `runRandomEvents`: `src/engine.js:L7715`
  - Wrapper `V230`: `src/engine.js:L20736–L20760` (`_origRunRandomEventsV230`)
  - Overwrite `V240`: `src/engine.js:L22188–L22215` (`runRandomEvents = function (world, rng) { ... }` — **ไม่มี `_orig`**)
  - Flag Setter: `src/engine.js:L21516` (`spawnDisasterV240` ตั้ง `world._v240Handled = true`)
- **หลักฐานและสาเหตุ:**
  1. `v2.3.0` (`L20736–L20760`) ห่อ `runRandomEvents` เพื่อดักจับภัยพิบัติแล้วส่งต่อให้ `onDisasterV230` พร้อมเช็คและรีเซ็ตแฟล็ก `if (world && world._v240Handled) { world._v240Handled = false; return res; }` (`L20740–L20742`)
  2. แต่ที่ `L22188` (`v2.4.0`) โค้ดได้ **Reassign `runRandomEvents` ใหม่ทั้งฟังก์ชันโดยไม่เก็บและไม่เรียก `_origRunRandomEventsV230`** ทำให้ Wrapper `V230` ทั้งก้อน (`L20736–L20760`) กลายเป็น **Dead Code ที่ไม่มีวันถูกรัน**
  3. ผลข้างเคียงคือ `world._v240Handled` ที่ถูกตั้งเป็น `true` ใน `spawnDisasterV240` (`L21516`) ไม่มีโค้ดใดอ่านหรือรีเซ็ตกลับเป็น `false` อีกเลย ค้างบน `world` และรั่วลงไฟล์เซฟตลอดไป
- **การยืนยันด้วย Node.js:**
  ```text
  Before disaster, w4._v240Handled: undefined
  After spawnDisasterV240, w4._v240Handled: true
  After 60 stepDays, w4._v240Handled (never cleared): true
  ```
- **แนวทางแก้ไข:** ลบ Base `L7715`, Dead Wrapper `L20736–L20760`, และแฟล็ก `world._v240Handled` (`L21516`) ทิ้งทั้งหมด ให้เหลือ `runRandomEvents` ของ `v2.4.0` เป็น Single Implementation

---

### `R2W4-10-04` — `runMigrationPolicyReviewV230` (`V260` Wrapper) พัง 2 ชั้น: บั๊กเพดาน 480 ปิดการทำงานลูปแก้ชื่อพรรค/เพิ่มที่นั่ง 100% และ Default `rngInstance = null` โยน `TypeError`
- **ระดับความรุนแรง:** P1
- **ตำแหน่งและ Call Chain:**
  - Base `runMigrationPolicyReviewV230`: `src/engine.js:L19340–L19430` (`L19407`: `rng.chance(0.45)`)
  - Wrapper `V260`: `src/engine.js:L36890–L36917` (`_origRunMigrationPolicyReviewV260`)
- **หลักฐานและสาเหตุ:**
  1. **480-Cap Silent Bypass:** `V260` คำนวณจำนวนข่าวใหม่ด้วย `const addedCount = (world.chronicle ? world.chronicle.length : 0) - preChronLen;` (`L36898`) เมื่อ `world.chronicle` เต็มเพดาน 480 รายการ `addedCount` จะเท่ากับ `480 - 480 = 0` เสมอ ทำให้ลูป `for (let i = 0; i < addedCount; i++)` (`L36899–L36915`) **ไม่ทำงานเลยแม้แต่รอบเดียว** ข่าว `MIGRATION` ทั้งหมดจึงไม่มี `ev.partyId`, คงชื่อพรรคจำลองจาก `ANTI_IMMIGRATION_PARTIES_V230`, และไม่เพิ่ม `realParty.seats += 2`
  2. **Null RNG Crash:** `V260` ประกาศพารามิเตอร์ `rngInstance = null` (`L36891`) แล้วส่งตรงเข้า `_origRunMigrationPolicyReviewV260(world, rngInstance)` (`L36895`) โดยไม่สร้าง Fallback `SeededRNG` ในขณะที่ Base `L19340` ไม่มีการป้องกัน `rng === null` ทำให้เมื่อใดก็ตามที่เรียก `Engine.runMigrationPolicyReviewV230(world)` (เช่น จาก Test หรือ Console) จะพังทันทีด้วย `TypeError: Cannot read properties of null (reading 'chance')` ที่ `L19407`
- **การยืนยันด้วย Node.js:**
  ```text
  // 1) เรียกโดยไม่ส่ง rng:
  TypeError: Cannot read properties of null (reading 'chance') at src/engine.js:19407:53
  // 2) เรียกพร้อม rng เมื่อ world.chronicle.length === 480:
  MIGRATION entries added at 480-cap: 15
    partyId=undefined | text=🚸🎓 [คลื่นสมองไหลข้ามพรมแดน! ...]
    partyId=undefined | text=🚸🌐 [วีซ่าทักษะพิเศษของ สหภาพอินเดีย ...]
  ```
- **แนวทางแก้ไข:** สร้าง Fallback `const r = rngInstance || new SeededRNG(...)` ก่อนเรียก Base และเปลี่ยนวิธีติดตามข่าวใหม่จากการเทียบ `chronicle.length` เป็นการเทียบ `world._chronSeq` หรือให้ Base คืนรายการ `addedEntries` โดยตรง

---

### `R2W4-10-05` — `world._inTick160` Gate ไม่สมมาตรข้ามชั้น (`Layers 1–5` vs `Layers 6–16`) และ Re-entrancy Locks ทั้ง 3 ตัวขาด `try/finally`
- **ระดับความรุนแรง:** P1
- **ตำแหน่งและ Call Chain:**
  - Lock Toggle ใน `stepDay` Layer 6 (`v1.6.0`): `src/engine.js:L7791` (`world._inTick160 = true;`) -> `L7793` (`_origStepDayV160`) -> `L7795` (`world._inTick160 = false;`)
  - Gate Consumers: `triggerNPCFoundNewState` (`L7252`), `triggerArmedRebellion` (`L7294`), `triggerMilitaryCoup` (`L7307`)
  - Call Sites ของ `triggerMilitaryCoup`: Layer 2 (`L3982` — `_inTick160=true`), Layer 6 (`L7339` — `_inTick160=false`), Layer 7 (`L9493` — `_inTick160=false`), Layer 12 (`L24083` — `_inTick160=false`)
  - Re-entrancy Locks อื่นๆ ที่ไม่มี `try/finally`: `world._inEnsureDeepV150` (`L5183`/`L5568`), `world._inHandleSuccessionV250` (`L29331`/`L29333`)
- **หลักฐานและสาเหตุ:**
  1. `v1.6.0` ออกแบบ `world._inTick160` เพื่อแยกแยะว่าฟังก์ชันถูกเรียกจาก Simulation Tick (ต้องผ่านเกณฑ์วิกฤต `stability < 25 || approval < 28` และ `tick >= GRACE_TICKS_REBELLION`) หรือถูกเรียกจาก Player/Edit Action
  2. แต่เนื่องจาก `world._inTick160` ถูกรีเซ็ตเป็น `false` ทันทีที่ `L7795` (หลังจบ Layers 1–5) ส่งผลให้ทุกคำสั่งที่รันใน **Layers 6–16** (เช่น `runCoupWatch` `L7339`, Faction Coup `L9493` ใน `v1.7.0`, Assassination Coup `L24083` ใน `v2.4.0`) เห็น `world._inTick160 === false` และ **ทะลุผ่านเกณฑ์วิกฤตของ `v1.6.0` เสมือนเป็นคำสั่งจากผู้เล่น**
  3. Re-entrancy Lock ทั้ง 3 ตัว (`_inTick160`, `_inEnsureDeepV150`, `_inHandleSuccessionV250`) ไม่มีบล็อก `try/finally` หากเกิด Exception กลางทาง Lock จะค้างเป็น `true` ถาวร (เช่น `_inEnsureDeepV150 = true` จะปิดการทำงาน `ensureDeepMilitaryGraphV150` ตลอดไป)
- **การยืนยันด้วย Node.js:**
  ```text
  Same stable state (US: stab=85, apr=85):
    With _inTick160=true  (Layers 1-5): { ok: false, reason: 'รัฐยังไม่เข้าสู่วิกฤตการเมือง' }
    With _inTick160=false (Layers 6-16): { ok: true, success: false } // ผ่าน Gate เข้าประมวลผลรัฐประหารได้ทันที!
  ```
- **แนวทางแก้ไข:** เปลี่ยนจากการใช้ Global Mutable Flag `world._inTick160` เป็นการส่ง `opts = { bypassCrisisGate: false }` เข้าฟังก์ชันโดยตรง และครอบ Re-entrancy Lock ทุกตัวด้วย `try { ... } finally { ... }`

---

### `R2W4-10-06` — `setDiplomaticStatus` (5-Layer Wrapper) หัก Return Contract, Post-Hook สร้างสงครามข้าม V140/V160/V210, และ `finally` ทับ `world.allowTruceBreak`
- **ระดับความรุนแรง:** P1
- **ตำแหน่งและ Call Chain:**
  - Base `L2868` -> `V140` (`L5999`) -> `V160` (`L7761`) -> `V210` (`L14865`) -> `V230` (`L20693–L20733`)
- **หลักฐานและสาเหตุ:**
  1. **Return Contract Breakage (`L20695`):** เมื่อโลกมีสงคราม active `>= 6` แห่ง `V230` สั่ง `return;` (คืน `undefined`) แทน `{ blocked: true }` ตามสัญญาของ `V160` (`L7769`, `L7781`) ทำให้ผู้เรียกที่ตรวจ `res.blocked` เสี่ยง `TypeError`
  2. **Post-Hook Wrapper Bypass (`L20709–L20725`):** หากการละเมิดสนธิสัญญา `V230` ไม่ได้สร้างอ็อบเจกต์สงครามใน Base, `V230` จะ `world.wars.push({...})` ขึ้นเองใน **Post-Hook** หลังจากที่ `V140` (`ensureWarCampaignsAndBattles`), `V160` (`ensureFieldArmiesForWars`), และ `V210` (`ensureCoalitionTheaterCommandsV210`) รันผ่านไปแล้ว ส่งผลให้สงครามที่สร้างใหม่ขาด Campaign, Field Armies และ Coalition Command ในรอบนั้น
  3. **Unconditional `allowTruceBreak` Clobber (`L20704`, `L20730`):** `V230` ตั้ง `world.allowTruceBreak = true` แล้วสั่ง `world.allowTruceBreak = false` ใน `finally` โดยไม่บันทึกค่าเดิม (`prevAllowTruceBreak`) ทำให้ทำลายสิทธิ์ `allowTruceBreak = true` ที่ผู้เรียก (เช่น God-Sandbox หรือ Test Harness) ตั้งไว้ก่อนหน้า
- **การยืนยันด้วย Node.js:**
  ```text
  setDiplomaticStatus when >=6 active wars returns: undefined (expected { blocked: true })
  allowTruceBreak before=true -> after V230 finally block: false
  ```
- **แนวทางแก้ไข:** ยุบ `setDiplomaticStatus` ทั้ง 5 ชั้นเป็นฟังก์ชันเดียว, คืน `{ blocked: true, reason }` เสมอเมื่อถูกบล็อก, และเก็บ `const prevAllow = world.allowTruceBreak` เพื่อคืนค่าเดิมใน `finally`

---

### `R2W4-10-07` — `proposeLegislationBillV230` (`V260`) แก้ `world.chronicle[0].text` หลัง `addChronicle` `V270` บันทึก `actionLedgerV270` ทำให้ข้อมูลผู้กระทำขัดแย้งกันบน ID เดียวกัน
- **ระดับความรุนแรง:** P1
- **ตำแหน่งและ Call Chain:**
  - Base `proposeLegislationBillV230` (`L19928`) -> `addChronicle` `V270` (`L37579`) -> `recordActionLedgerEntryV270` (`L37625`)
  - Post-Hook `V260`: `src/engine.js:L36439–L36445`
- **หลักฐานและสาเหตุ:**
  1. ระหว่างที่ `_origProposeBillV260` ทำงาน มันเรียก `addChronicle(...)` ซึ่งวิ่งผ่าน `addChronicle` `V270` (`L37579`) แล้ว `resolveActorForChronicleV270` จะเลือก `HEAD_OF_STATE` (เช่น `"Carter Parker"`) บันทึกลง `world.actionLedgerV270` ทันทีที่ `L37625`
  2. เมื่อ `_origProposeBillV260` คืนค่ากลับมาที่ `V260` (`L36440–L36445`), `V260` เขียนทับ `world.chronicle[0].text` และ `rawText` ให้ระบุชื่อหัวหน้าพรรครัฐบาล (`"Nathaniel Edwards"`) เป็นผู้เสนอร่างกฎหมาย **โดยไม่อัปเดต `world.actionLedgerV270`, `entry.personId`, `entry.actorIds`, หรือ `entry.bylineThV270`**
  3. ผลลัพธ์คือบันทึกประวัติศาสตร์ (`chronicle`) กับสมุดบัญชีการกระทำ (`actionLedgerV270`) ที่อ้างอิง `CHRON_0_16` เดียวกัน ระบุตัวผู้ลงมือเป็นคนละคนกัน!
- **การยืนยันด้วย Node.js:**
  ```text
  chronicle[0].id: CHRON_0_16
  chronicle[0].text: ⚖️🏛️ [พรรครัฐบาล "พรรคปฏิรูปสิทธิพลเมือง" ยื่นร่างกฎหมายเข้าสภา!] "Nathaniel Edwards" ผู้นำ...
  actionLedgerV270[0]: {"id":"ACT_V270_0_16","chronicleId":"CHRON_0_16","actorIds":["NPC_1020"],"personId":"NPC_1020","actorName":"Carter Parker","actorPositionId":"HEAD_OF_STATE"...}
  ```
- **แนวทางแก้ไข:** ส่ง `proposerParty` และ `personId: ruling.leaderId` เข้าไปก่อนเรียก `addChronicle` ครั้งเดียว แทนการเขียน Chronicle แล้วย้อนกลับมาแก้ข้อความภายหลัง

---

### `R2W4-10-08` — `holdGubernatorialElectionV210` (3-Layer Wrapper) ขัดแย้งกันเองระหว่าง `V250` กับ `V260`
- **ระดับความรุนแรง:** P1
- **ตำแหน่งและ Call Chain:**
  - Base `L13653` -> `V250` (`L29483–L29512`) -> `V260` (`L35744–L35830`)
- **หลักฐานและสาเหตุ:**
  1. เมื่อเมืองมีขบวนการใต้ดินที่มี `popularSupport > 55`, ชั้น `V250` (`L29494–L29508`) มีโอกาส 65% ที่จะประกาศให้แนวร่วมปกครองตนเองชนะ ตั้ง `rp.centralGovAlignment = 'OPPOSITION_STRONGHOLD'`, ตั้ง `rp.governorParty = 'แนวร่วมปกครองตนเอง (' + mov.name + ')'` และบันทึก Chronicle `SEPARATISM` (`subKind: 'GUBERNATORIAL_SEPARATIST_WIN'`)
  2. ทันทีที่ `V250` จบ ชั้นนอก `V260` (`L35757–L35778`) สุ่มคะแนนพรรคการเมืองใหม่ทั้งหมดแล้ว **เขียนทับ `rp.governorParty = winParty.name` และ `rp.governorPartyId = winParty.id`** โดยไม่สนผลลัพธ์ที่ `V250` เพิ่งประกาศไป ทำให้ผู้เล่นเห็นข่าวว่าฝ่ายแยกดินแดนชนะเลือกตั้ง แต่เมื่อเปิดดูเมืองกลับพบว่าผู้ว่าฯ สังกัดพรรคระดับชาติ
- **การยืนยันด้วย Node.js:**
  ```text
  V250 logged SEPARATIST WIN chronicle: 🗳️🚩 [ผู้สมัครสายปกครองตนเองชนะเลือกตั้งผู้ว่าฯ!] ที่เมือง San Diego / Norfolk Hub ...
  Actual city.regionalPolitics.governorParty (overwritten by V260!): พรรคปฏิรูปสิทธิพลเมือง
  V250 overwritten? true
  ```
- **แนวทางแก้ไข:** ยุบ Logic เลือกตั้งผู้ว่าฯ ของ `V210`, `V250`, และ `V260` รวมกัน โดยให้ `movBonus` ใน `V260` เป็นตัวตัดสินผู้ชนะตัวจริงก่อนเขียน Chronicle เพียงครั้งเดียว

---

### `R2W4-10-09` — `_seedSnapshotCacheV270` (`createInitialWorld` V270) สร้างความต่างระหว่าง Node.js vs Browser และ `v2.7.1` ขาด Wrapper บน `createInitialWorld`/`migrateWorld`
- **ระดับความรุนแรง:** P2
- **ตำแหน่งและ Call Chain:**
  - `createInitialWorld` `V270`: `src/engine.js:L40687–L40723` (`_seedSnapshotCacheV270 = new Map()`, `_v8ModV270 = require('v8')`)
  - `stepDay` `V271`: `src/engine.js:L40991–L40998` (`world.autonomousSandbox = true`)
- **หลักฐานและสาเหตุ:**
  1. `_seedSnapshotCacheV270` เป็น Global Mutable `Map` ที่ทำงานเฉพาะใน Node.js (`require('v8')`) ไม่ทำงานใน Browser ทำให้พฤติกรรมการสร้างโลกใน Test (Node.js) แตกต่างจาก Production (Browser)
  2. ในการเรียก `createInitialWorld(seed)` ครั้งที่ 2 ด้วย Seed เดิมใน Node.js โค้ดจะข้าม Wrapper ทั้ง 15 ชั้นและ Deserialize จาก Cache ซึ่งถูกลบ `_summaryCache`, `_stateBuckets`, `_powerCache`, `_reportsCache` ออกไปแล้วก่อน `v8.serialize` (`L40714`) ทำให้ Object โลกที่ได้จากการเรียกครั้งที่ 1 (`wA`) กับครั้งที่ 2 (`wB`) มีโครงสร้างไม่เหมือนกัน
  3. `v2.7.1` ห่อเฉพาะ `stepDay` (`L40992`) เพื่อตั้ง `world.autonomousSandbox = true` แต่ **ไม่ได้ห่อ `createInitialWorld` หรือ `migrateWorld`** ส่งผลให้โลกใหม่ (Day 0) และโลกที่เพิ่งโหลดเซฟมี `world.autonomousSandbox === undefined` จนกว่าจะผ่าน Tick แรก
- **การยืนยันด้วย Node.js:**
  ```text
  wA = createInitialWorld(999999); wB = createInitialWorld(999999);
  Missing in wB: _stateBuckets, _summaryCache
  wA.autonomousSandbox: undefined | wB.autonomousSandbox: undefined
  After 1 stepDay, wA.autonomousSandbox: true
  ```
- **แนวทางแก้ไข:** ตั้งค่า `world.autonomousSandbox = true` ใน `createInitialWorld` และ `migrateWorld` ตั้งแต่ต้น และเพิ่ม option หรือปิด `_seedSnapshotCacheV270` เมื่อรัน Parity/Determinism Test (หรือคืนค่า transient caches ให้สมมาตร)

---

### `R2W4-10-10` — Post-Hoc Wrapper, Default-Parameter Drift และ Full-NPC Object Leak (`runNationalElectionV260` V270, `handleNPCSuccession` V250, `runAnnualKinCycleV250` V260)
- **ระดับความรุนแรง:** P2
- **ตำแหน่งและ Call Chain:**
  - `runNationalElectionV260` `V270`: `src/engine.js:L40549–L40573`
  - `handleNPCSuccession` `V210` (`L14855`) vs `V250` (`L29318`)
  - `runAnnualKinCycleV250` (`L25993`, `L26159`) -> `V260` (`L36186–L36219`)
- **หลักฐานและสาเหตุ:**
  1. **Post-Hoc Election Slating (`L40551–L40570`):** `runNationalElectionV260` `V270` เรียก `_origRunNatElV270` ให้เลือกตั้งและตั้งรัฐบาลเสร็จเรียบร้อยก่อน แล้วค่อยวนลูปสมัครพรรค (`enrollNpcInPartyPoliticsV270`) และยัดชื่อผู้สมัครลง `res.election.candidatesV270` ทีหลัง ผู้สมัคร `V270` เหล่านี้จึงไม่มีผลใดๆ ต่อผลการเลือกตั้งจริง
  2. **Default Parameter Shadowing:** `handleNPCSuccession` `V210` (`L14855`) กำหนด Default `causeType = 'dismissed'` แต่ชั้นนอก `V250` (`L29318`) กำหนด Default `causeType = 'resigned'` เมื่อผู้เรียกไม่ส่ง `causeType`, `V250` จะส่ง `'resigned'` ลงไปทับค่า Default ของ `V210` เงียบๆ
  3. **Full-NPC Object Leak in `world._lastDebutNpcsV260`:** `L26159` push **อ็อบเจกต์ `newNpc` ทั้งก้อน** (ไม่ใช่แค่ `newNpc.id`) ลงใน `world._lastDebutNpcsV260` และ `V260` (`L36186–L36219`) **ไม่เคยเคลียร์ Array นี้หลังใช้งานเสร็จ** ทำให้ `JSON.stringify(world)` ต้องเซฟข้อมูล NPC ซ้ำซ้อน 2 ชุด และหลังโหลดเซฟจะกลายเป็น Detached Clone (`world._lastDebutNpcsV260[i] !== world.npcs[id]`)
- **การยืนยันด้วย Node.js:**
  ```text
  After 366 stepDays:
  w7._lastDebutNpcsV260 length: 2 | typeof [0]: object | Is full NPC object (has knowledge/name)? true
  ```
- **แนวทางแก้ไข:** ย้าย `enrollNpcInPartyPoliticsV270` ไปเป็น Pre-hook ก่อนเลือกตั้ง, ปรับ Default `causeType` ให้ตรงกันทุกชั้น, และเก็บเฉพาะ `newNpc.id` ใน `_lastDebutNpcsV260` พร้อมลบทิ้ง (`delete world._lastDebutNpcsV260`) ทันทีหลัง `runAnnualKinCycleV250` จบ

---

### `R2W4-10-11` — Entity Navigation Layer Drift: `resolveEntity` (8 ชั้น) vs `searchAllEntities` (5 ชั้น) vs `getEntityBreadcrumbs` (3 ชั้น)
- **ระดับความรุนแรง:** P2
- **ตำแหน่งและ Call Chain:**
  - `resolveEntity`: 8 ชั้น (`L4781` ถึง `V260` `L36928`)
  - `searchAllEntities`: 5 ชั้น (`L5027` ถึง `V210` `L14906` — **หยุดที่ v2.1.0**)
  - `getEntityBreadcrumbs`: 3 ชั้น (`L4940` ถึง `V170` `L10074` — **หยุดที่ v1.7.0**)
- **หลักฐานและสาเหตุ:**
  1. เมื่อระบบเพิ่ม Entity ใหม่ใน `v2.2.0`–`v2.6.0` (`party:*`, `house:*`, `disaster:*`, `scandal:*`, `summit:*`, `treaty:*`, `intelop:*`, `front:*`, `powernet:*`) ทีมพัฒนาห่อเพิ่มเฉพาะ `resolveEntity` แต่ **ลืมห่อ `searchAllEntities` ตั้งแต่ `v2.2.0` เป็นต้นมา** และ **ลืมห่อ `getEntityBreadcrumbs` ตั้งแต่ `v2.0.0` เป็นต้นมา**
  2. ส่งผลให้ Global Search ไม่สามารถค้นหาพรรคการเมือง (`party:*`) หรือ Entity ใหม่หลัง v2.1 ได้เลย และ Breadcrumb ของหน้า `party:*`, `powernet:*`, `centralbank:*` หล่นเหลือเพียง 2 ชั้น (`["world:WORLD", "<uri>"]`) ขาดลิงก์ย้อนกลับไปยังรัฐเจ้าของ (`state:*`)
- **การยืนยันด้วย Node.js:**
  ```text
  Search "พรรค" hits: 50 | Any party: URI? false
  party:PTY_1    -> resolveEntity.type=party       | breadcrumbs=["world:WORLD","party:PTY_1"]
  powernet:US    -> resolveEntity.type=powernet    | breadcrumbs=["world:WORLD","powernet:US"]
  centralbank:US -> resolveEntity.type=centralbank | breadcrumbs=["world:WORLD","centralbank:US"]
  ```
- **แนวทางแก้ไข:** รวมศูนย์ Entity Registry เป็นตาราง Metadata เดียว (`ENTITY_REGISTRY`) ที่กำหนด `resolve`, `searchIndex`, และ `parentBreadcrumb` ไว้ด้วยกัน เพื่อไม่ให้ทั้ง 3 ฟังก์ชันหลุดซิงก์กันอีก

---

### `R2W4-10-12` — การวัดปริมาณหนี้สถาปัตยกรรม (Quantified Monolith, Private-Key Pollution & Build/Test Friction)
- **ระดับความรุนแรง:** P2
- **ตำแหน่ง:** `src/engine.js`, `src/ui.js`, `src/geo_data.js`, `index.html`, `tools/build_index.js`, `tests/test_and_benchmark.js`
- **หลักฐานเชิงตัวเลข (Node.js Forensic Census):**
  1. **ขนาด Monolith และการเติบโตตามเวอร์ชันใน `src/engine.js` (`41,565` บรรทัด / `3.28 MB` / `607` Function Declarations / `641` Block Arrows / `559` Exported Symbols):**

     | บล็อกเวอร์ชัน | ช่วงบรรทัด | จำนวนบรรทัด | สัดส่วน |
     | :--- | :---: | :---: | :---: |
     | `v1.0.0` Base + `v1.0.x` | `L1–L4084` | 4,084 | 9.8% |
     | `v1.1.0` – `v1.4.0` | `L4085–L6019` | 1,935 | 4.7% |
     | `v1.5.0` – `v1.7.0` | `L6020–L10184` | 4,165 | 10.0% |
     | `v2.0.0` – `v2.2.0` | `L10185–L16629` | 6,445 | 15.5% |
     | `v2.3.0` – `v2.4.0` | `L16630–L24569` | 7,940 | 19.1% |
     | `v2.5.0` | `L24570–L29659` | 5,090 | 12.2% |
     | **`v2.6.0` (ใหญ่ที่สุด)** | `L29660–L37109` | **7,450** | **17.9%** |
     | `v2.7.0` – `v2.7.1` + Exports | `L37110–L41565` | 4,456 | 10.7% |

  2. **State Pollution & Cross-Layer Coupling:**
     - `src/engine.js` สร้างและอ้างอิง Private Keys ถึง **65 ตัว** แบ่งเป็น **`33` `world._*` keys** และ **`32` `st._*` keys** โดยหลายตัวเป็น Object Reference หรือแฟล็กตายที่รั่วเข้า JSON Save (`_v240Handled`, `_lastDebutNpcsV260`, `_inTick160`, ฯลฯ)
     - `src/ui.js` (`12,446` บรรทัด, `888 KB`) ผูกติดกับ `Engine.*` มากถึง **111 APIs** และอ่าน Private Key `world._v270` โดยตรง
     - ไฟล์ผลิตผล `index.html` มีขนาด **`54,605` บรรทัด (`4.76 MB`)** ที่รวม `engine.js` (`3.28 MB`) + `geo_data.js` (`0.58 MB`) + `ui.js` (`0.85 MB`) แบบ Inline
  3. **Build & Test Friction (Zero Toolchain):**
     - ไม่มี `package.json`, ไม่มี Linter (`.eslintrc*`), ไม่มี Type Checking (`tsconfig.json`), และไม่มี CI Workflow (`.github/`)
     - ชุดทดสอบทั้งหมดถูกอัดอยู่ในไฟล์เดียว **`tests/test_and_benchmark.js` (`4,266` บรรทัด, `292 KB`)** ทำให้ไม่สามารถรัน Unit Test แยกตาม Domain (เช่น รันเฉพาะ Politics หรือ Save/Load) ได้อย่างรวดเร็ว
     - `tools/build_index.js` (`14` บรรทัด) เขียนทับ `index.html` แบบ In-Place ด้วย Regex และไม่มี `--check` หรือ Source Map สำหรับ Debug ใน Browser
- **แนวทางแก้ไข:** เพิ่ม `package.json` พร้อม scripts (`build`, `build:check`, `test:unit`, `test:soak`, `lint`), แยก `tests/test_and_benchmark.js` ออกเป็น Domain Test Suites, และเริ่มแยก `src/engine.js` เป็น ES/CommonJS Modules ตาม Domain โดยเริ่มจากกลุ่มที่มีความเสี่ยง Wrapper สูงสุด (`politics/`, `diplomacy/`, `chronicle/`, `entities/`)

---

## ส่วนที่ 3: ลำดับการแก้ไขเพิ่มเติมสำหรับ Pass-2 (Delta Roadmap ต่อเนื่องจาก W4-10)

เพื่อให้ทีมพัฒนาสามารถผนวกข้อค้นพบ Pass-2 เข้ากับ 5-Phase Roadmap ของ Wave 4 ได้ทันทีโดยไม่ทับซ้อน:

1. **แทรกใน Phase 0 (P0 Crash & Integrity Hotfixes):**
   - แก้ `R2W4-10-01`: ย้าย Nuclear Bonus เข้าใน `getStateSummaryMetrics` ก่อน Cache หรือคืน Cloned Object (หยุด `+2,500`/read ทันที)
   - แก้ `R2W4-10-02`: ตัด Legacy No-Confidence ออกจาก `Base holdParliamentSession` เพื่อยุติ Ghost Duplicate `HEAD_OF_STATE` และ Chronicle 480-cap bug
   - แก้ `R2W4-10-04`: เพิ่ม Fallback `SeededRNG` ใน `runMigrationPolicyReviewV230` (หยุด `TypeError` crash) และเปลี่ยนการนับ Chronicle จาก `length` เป็น `_chronSeq`
2. **แทรกใน Phase 1 (Data & Contract Hygiene):**
   - แก้ `R2W4-10-03`: ลบ Dead Wrapper `runRandomEvents` `V230` (`L20736–20760`) และแฟล็ก `world._v240Handled`
   - แก้ `R2W4-10-06`: แก้ `setDiplomaticStatus` `V230` ให้คืน `{ blocked: true }` และคืนค่า `prevAllowTruceBreak` ใน `finally`
   - แก้ `R2W4-10-09` & `R2W4-10-10`: ตั้ง `world.autonomousSandbox = true` ใน `createInitialWorld`/`migrateWorld`, เก็บเฉพาะ `newNpc.id` ใน `_lastDebutNpcsV260` แล้วเคลียร์ทิ้ง, และปรับ Default `causeType` ใน `handleNPCSuccession`
3. **แทรกใน Phase 3 (Wrapper Flattening):**
   - แก้ `R2W4-10-05`: แทนที่ `world._inTick160` ด้วย Parameter `opts.bypassCrisisGate` และใส่ `try/finally` บน Re-entrancy Lock ทุกตัว
   - แก้ `R2W4-10-07` & `R2W4-10-08`: ยุบ `proposeLegislationBillV230` และ `holdGubernatorialElectionV210` ให้เขียน Chronicle เพียงครั้งเดียวหลังได้ข้อมูล Party จริงแล้ว
   - แก้ `R2W4-10-11`: รวม `resolveEntity`, `searchAllEntities`, และ `getEntityBreadcrumbs` ไว้ใต้ `ENTITY_REGISTRY` เดียว
4. **แทรกใน Phase 4 (Toolchain & Modularization):**
   - แก้ `R2W4-10-12`: เพิ่ม `package.json`, `build_index.js --check`, แตก `tests/test_and_benchmark.js` เป็น Domain Suites, และทยอยแยก `src/engine.js` เป็นโมดูลย่อย
