# DEV-01 — แผนแม่บทการแก้ไขและยกระดับสถาปัตยกรรมแบบแบ่งระยะ (Master Phased Remediation Roadmap: `v2.7.2` → `v2.8.0` → `v2.9.0` → `v3.0.0`)

**รหัสเอกสาร:** `DEV-01` (Wave 6 — Strategic Development Plan & Engineering Guidelines)  
**บทบาทผู้จัดทำ:** Lead Architect DEV-01 (Read-Only Planning — ไม่มีการแก้ไขไฟล์ใดๆ ใน `world2026_dev/`)  
**เป้าหมายการปฏิบัติการ:** การดำเนินงานบน GitHub & Antigravity (AGY) สำหรับ World 2026 (อ้างอิงฐานตรวจสอบ `v2.7.1`)  
**ฐานข้อมูลอ้างอิงที่ยืนยันแล้ว:** `00_MASTER_AUDIT_INDEX.md` (100 รายงาน / **992 ข้อค้นพบที่ยืนยันแล้ว**: `178 P0` | `440 P1` | `300 P2` | `74 P3`), `OV_01` (`36/100`), `OV_07` (`ALIVE 2 / WEAK 3 / BROKEN 15 / INVERTED 7 / DEAD-WIRED 3`), `OV_08` (`28.7/100`), `OV_09` (`32.3/100`), `W4_10` และ `R2W4_10`  
**วันที่จัดทำ:** 11 ธันวาคม 2026

## บทสรุปผู้บริหารและกฎเหล็กก่อนลงมือปฏิบัติ (Executive Mandate & Feature Freeze)

ผลการตรวจสอบเชิงลึกทั้ง 2 รอบและภาพรวมองค์รวม 10 มิติ (`OV-01` ถึง `OV-10`) ยืนยันตรงกันว่า **World 2026 `v2.7.1` มีคะแนนสุขภาพเฉลี่ยทั้งเกมอยู่ที่ ~32.2 / 100** โดยมีต้นตอเชิงโครงสร้างร่วมกันจาก **9 สาเหตุรากเหง้า (RC-1 ถึง RC-9)** ได้แก่ การซ้อนทับ Monkey-Patch 16 ชั้น (`113` `_orig*` บน `51` ฟังก์ชัน), Cross-Version Schema Drift กว่า `40+` จุด, ห่วงโซ่โดมิโนที่ขาดตอน/กลับขั้ว/ตายสนิทถึง `83.3%` (`25/30` ข้อต่อ), Save JSON ที่บวมเกินโควตา `localStorage` ตั้งแต่วันแรก (`12.88 MB` UTF-16 / `15.76 MB` UTF-8 → `43.66 MB` ปีที่ 10) พร้อมทำ NPC กลายพันธุ์ `95.7%–97.5%` หลังโหลดเซฟ, การละเมิดหลัก 3 เสาหลัก (Neutrality `24`, Organic `41`, Observer `32`), และชุดทดสอบ QA `466/466` ที่ให้ผล **"เขียวลวงตา (False Green)"**

### กฎเหล็กสำหรับทีม GitHub & Antigravity (AGY Hard Locks)

1. **Feature Freeze 100% จนกว่า Phase 3 (`v2.9.0`) จะผ่าน Hard Exit Gate:** ห้ามเพิ่มฟีเจอร์โลกใหม่ หรือเพิ่ม Wrapper ชั้นที่ 17 (`_origStepDayV280`) ลงใน `src/engine.js` โดยเด็ดขาด
2. **ห้ามข้ามเฟส (Strict Dependency Order):** ลำดับการพัฒนาต้องเดินตาม `v2.7.2` → `v2.8.0` → `v2.9.0` → `v3.0.0` เพื่อให้ทุก PR วางอยู่บน Schema, Save/Load, และ Pipeline ที่ปลอดภัยแล้ว
3. **1 PR = 1 ขอบเขตอะตอมมิก + Regression Test จริง:** ทุก PR ที่รันผ่าน AGY ต้องแนบเทสต์ที่ยืนยันว่าบั๊กเดิมเกิดจริงก่อนแก้และหายขาดหลังแก้ ห้ามใช้ `ok(true)` หรือข้าม `stepDay` ใน Soak Test (`W4-09-02`, `W4-09-06`)
4. **Zero Silent Failure Policy:** ห้ามมี `catch (e) {}` เปล่าใน `src/engine.js` หรือ `src/ui.js` (`R2W4-09-06`, `W4-10-05`) และต้องรัน `node tools/build_index.js` + Parity Check ทุกครั้งก่อน Merge

## 1. พิมพ์เขียวการแก้ไข 4 ระยะ (4-Wave Phased Remediation Blueprint)

แผนแม่บทแบ่งการซ่อมบำรุงและปฏิรูปโครงสร้างออกเป็น **4 เวอร์ชันหลัก (22 Atomic PRs)** ที่เชื่อมโยงกับ 9 สาเหตุรากเหง้า (`RC-1`–`RC-9`) และ 992 ข้อค้นพบอย่างเป็นระบบ

### Phase 1: `v2.7.2` — Stop-the-Bleeding Hotfix (หยุด Crash, หยุด Read-Path Mutation, กู้ Edit Hub & Save/Load ฉุกเฉิน)

**เป้าหมายหลัก:** ทำลายตัวการที่ทำให้แอปพังทันทีที่เปิดใช้งาน, หยุดการที่ "แค่เปิดดูข้อมูลแล้วโลกพัง" (Observer Effect), ปิดช่องโหว่ความปลอดภัย (XSS / `Infinity` Input), และหยุดการทำลายข้อมูลตอนเซฟ/โหลด  
**ระยะเวลาเป้าหมาย (AGY Sprint):** สัปดาห์ที่ 1–2 (`PR-101` ถึง `PR-106`)  
**สาเหตุรากเหง้าที่ปิด:** `RC-1` (จุด Crash), `RC-2` (จุดพัง UI/Report), `RC-6` (จุดพัง Save/Load ฉุกเฉิน), `RC-8`, `RC-9` (Silent Catch)

#### 1.1 หยุด Runtime UI & Engine Crashes ทั้งหมด (`PR-101`)
- **ประกาศ `clamp` ใน Scope ของ `src/ui.js`:** ปิด `ReferenceError: clamp is not defined` ทั้ง 16 จุด โดยเฉพาะ `renderNpcProfileTabsV270` (`W3-03-01`, `R2W3-06-01`)
- **ซ่อมหน้ากองทัพและสมรภูมิ 4-Phase:** ป้องกัน `ensureWorldEntityGraph()` เขียนทับ `world.armies` ตัด `.troops` ทิ้งที่ทำให้หน้า Army/Chronicle พัง `79.7%` ของปี (`W1-05-01`, `R2W3-04-01`, `R2W3-07-01`) และแก้ปุ่ม 4-Phase Battle Crash 100% (`R2W3-05-01`)
- **ซ่อม Signature Crash ในรายงานและ Migration:** แก้ `generateSpecialChronicleReportV220` (`src/engine.js:L40619`) ไม่ให้พังเมื่อรับ `null`/รูปแบบเดิม (`W3-07-01`, `W3-07-02`, `R2W4-09-01`) และเพิ่ม Fallback `SeededRNG` ใน `runMigrationPolicyReviewV230` (`L36891`) แก้ `TypeError: Cannot read properties of null (reading 'chance')` (`R2W4-10-04`)
- **หยุด Fatal Crash ปีที่ 6 (Tick 2192) & Benchmark Freeze 39.3 วินาที:** เพิ่ม Null/Owner Guard สำหรับ Orphan Party ใน `partyV260` (`W4-06-01`, `R2W4-06-10`) และทำ Chunked/Async Runner สำหรับแท็บ Benchmark (`R2W3-01-01`) พร้อมเชื่อมต่อทางเข้าแท็บ v2.7.0 (`Needs`, `Founders`, `NextGen`) บน Desktop/Mobile (`W3-06-01`)

#### 1.2 ลบล้าง Read-Path Observer Effect Mutations (`PR-102`)
- **หยุดพลังรบนิวเคลียร์เฟ้อ `+2,500`/ครั้ง (`R2W4-10-01`):** ย้ายโบนัสหัวรบนิวเคลียร์ใน `getStateSummaryMetrics` (`L4364–L4372`) เข้าไปคำนวณใน Base (`L1470`) ก่อนเก็บลง `world._summaryCache` หรือคืน Cloned Object
- **หยุด UI แก้ไขสถานะโลกขณะเปิดอ่าน (`W3-06-02`, `R2W3-03-01`, `R2W3-04-02`, `R2W3-09-01`):** ถอดโค้ดในหน้าโปรไฟล์ NPC ที่ปลดประมุขรัฐ `52/60` ประเทศ, ถอด Side-Effect ในหน้าบริษัทที่หั่น/ปั๊มทุนทั่วโลก `-$83.1B` ขณะเกมหยุดเวลา, และห้าม `openV230SyntheticDeepModal` ฉีดข่าวปลอม `SYN_*` ลง `world.chronicle`
- **หยุด `calculateStateCombatPotential` Mutate ระหว่างอ่าน (`R2W4-10`):** แยก Ensure/Init ออกจากฟังก์ชันคำนวณแบบ Read-Only

#### 1.3 กู้ความสมบูรณ์ของรัฐสภา, XSS และ Error Transparency (`PR-103`)
- **หยุด Ghost Duplicate `HEAD_OF_STATE` (`R2W4-10-02`):** ตัด Legacy No-Confidence ออกจาก Base `holdParliamentSession` (`L4404–L4425`) ส่งต่อให้ `runNoConfidenceV260` โดยตรง และเปลี่ยนการตรวจข่าวใหม่จาก `chronicle.length` (พังที่เพดาน 480) เป็น `world._chronSeq` (`R2W4-10-02`, `R2W4-10-04`)
- **ปิด Stored XSS 100% (`W3-07-03`):** สร้าง `escapeHtml()` / `escapeAttr()` ครอบทุกข้อความจาก Entity, Chronicle, และ Edit Hub ก่อนยัดลง `innerHTML`
- **ยุติ Silent Exception Swallowing (`W4-10-05`, `R2W4-09-06`):** ย้ายการคืนค่า `_summaryCache`/`_stateBuckets`/`_powerCache`/`_reportsCache` ใน `_seedSnapshotCacheV270` (`L40713–L40720`) เข้า `finally`, แทนที่ `EMPTY_CATCH` 5/5 จุดใน `engine.js` ด้วย `world.metrics.suppressedErrors` + dev warning, และแสดง Error จริงใน `ui.js:L12411` เมื่อ `localStorage` โยน `QuotaExceededError`

#### 1.4 ซ่อม Edit Hub Typos, Split-Brain และ Validation (`PR-104`)
- **แก้คำสะกดผิดและ Input Guard (`R2W3-08-03`, `R2W4-05-02`):** แก้ `'Collective Defence'` เป็น `'COLLECTIVE_DEFENSE'` (หยุดการลดชั้นพันธมิตรเป็น `ECONOMIC_TRADE`), บังคับ `Number.isFinite()` + Min/Max Clamp ในทุกช่องกรอก (บล็อก `1e309` / `Infinity` / `NaN` / ค่าติดลบ)
- **แก้ Split-Brain Succession & Ghost Wars (`W3-08-01`, `W3-08-02`, `W3-08-03`, `R2W3-08-01/02`):** ให้ `promoteNPC` ปลดตำแหน่งเดิมและตำแหน่งเก่าของผู้รับตำแหน่งเสมอ, แก้ `setDiplomaticStatus` (`L2868–L20733`) ให้ Merge ฟิลด์ Diplomacy 2.0 ทั้ง 19 ฟิลด์แทนการเขียนทับทั้งก้อน, คืน `{ blocked: true, reason }` แทน `undefined` เมื่อสงคราม `>= 6`, และคืนค่า `prevAllowTruceBreak` ใน `finally` (`R2W4-10-06`)

#### 1.5 หยุด Save/Load Data Corruption ฉุกเฉิน & Map Cache (`PR-105`, `PR-106`)
- **หยุด NPC กลายพันธุ์ `95.7%–97.5%` & De-Aliasing (`R2W1-01-02`, `R2W1-01-03`, `R2W4-07-01`):** เก็บเฉพาะ `npcId` แทน Full Object ใน `st._negCacheV230` และ `world._lastDebutNpcsV260` (พร้อมลบทิ้งหลังใช้ — `R2W4-10-10`), รักษาฟิลด์อุดมการณ์/สายอาชีพใน `serializeWorldForSave`, ใช้ Per-NPC Deterministic Seed ใน `ensureNPCDeepProfileV170`, และซิงก์ alias `st.resources`/`st.resources12` + `_worldRefV260` หลังโหลด
- **หยุด `migrateWorld` ทำลายเซฟ v2.7.1 (`W4-07-03`, `R2W4-07-02`, `R2W4-10-09`):** เพิ่ม Idempotency Guard ให้ `migrateWorld` ไม่เขียนทับ 5 ระบบย่อย (ไม่ลบสมาชิก NATO, ไม่คูณ `armies` `5.16x`, ไม่เปลี่ยน `political_partner` 976 รายการ), ตั้ง `world.autonomousSandbox = true` ใน `createInitialWorld`/`migrateWorld`, ย้าย `validateAndHealWorld` ไปบรรทัดสุดท้าย, และเพิ่มปุ่ม **Export/Import `.json` File** พร้อมล้าง **Map Voronoi Cache** ทันทีหลังโหลดเซฟ (`W3-01-01`, `R2W3-02-01`)

**Hard Exit Gate ของ Phase 1 (`v2.7.2`):**
- `0` Console Errors / `0` `ReferenceError` / `0` `TypeError` เมื่อเปิดทุกแท็บใน Headless Chromium
- เรียก `getStateSummaryMetrics(w, 'US')` ซ้ำ 20 ครั้งใน Tick เดียวต้องได้ค่าเดิม 100% และเปิดหน้า Entity/Observer ทุกหน้าต้องมี **0 State Diff**
- Save/Load Round-Trip ที่ Day 365 ผ่าน Export/Import JSON ต้องมี **0% NPC Ideology/Track Mutation**, **0 NATO Member Loss**, และ **0 Divergence** ที่ Tick 366

### Phase 2: `v2.8.0` — Conservation & Domino Re-Wiring (กฎการอนุรักษ์ทรัพยากร, กู้วงจรการรบ-การเมือง และต่อสายโดมิโน 30 ข้อต่อ)

**เป้าหมายหลัก:** เปลี่ยนระบบที่ทำงานแยกส่วนและกลับขั้ว (`83.3%` BROKEN/INVERTED/DEAD-WIRED ใน `OV-07`) ให้กลับมาเคารพกฎการอนุรักษ์ (Conservation Laws) และส่งแรงกระเพื่อมข้ามโดเมนได้จริง  
**ระยะเวลาเป้าหมาย (AGY Sprint):** สัปดาห์ที่ 3–5 (`PR-201` ถึง `PR-206`)  
**สาเหตุรากเหง้าที่ปิด:** `RC-2` (40+ Schema Drift), `RC-3`, `RC-4`, `RC-5`

#### 2.1 Economic & Fiscal Conservation (`PR-201`)
- **หักดอกเบี้ยหนี้จริงและเปิด Sovereign Default (`W1-04-03`, `W4-02-01`, `R2W4-01-03`, `R2W4-02-05`):** หัก `annualDebtServiceB / 12` จาก `st.treasuryB` ทุกเดือนจริง, เปิดกลไก `inDebtCrisis = true` และล็อกวงเงินกู้เมื่อเครดิตตกสู่ `SD`, ยกเลิกการปั๊ม GDP เทียมที่พื้นค่าเงิน `25`
- **ปิด Infinite FX Printer & Falsy-Zero (`W1-04-02`, `R2W4-02-01`, `R2W1-03-01`, `R2W1-04-01`):** แก้ `executeCurrencyWarfareOpV210` (`dump_bonds`) ให้ขายได้ไม่เกินยอดพันธบัตรที่ถือจริงและหักออกทันที, เปลี่ยน `treasuryB || 50` เป็น `treasuryB ?? 50` (Nullish Coalescing) ทุกจุด
- **เปิดระบบ 8 ช่องแคบยุทธศาสตร์ & ตลาดโลก (`R2W4-01-01`, `W1R-01-06`, `W2-08-01`):** แก้เจ้าของ `CHK_HORMUZ` จาก `'ME'` เป็น `'AE'`, เขียน Logic อัปเดตสถานะช่องแคบ (`Open`/`Disrupted`/`Closed`) จากสงคราม/การปิดล้อมทางทะเลและเชื่อม `dailyTradeB` เข้าสู่ราคาน้ำมัน/ชิป/เงินเฟ้อคู่ค้า, แก้ Modulo Deadlock `t%45===25` vs `tick%180===0` (`L9856`) ให้ Global Oil Crisis ทำงานได้จริง
- **แก้ Economy Drift 10 ปี & บริษัท (`W1-03-01/02`, `W4-06-02..04`, `R2W4-02-02..04`, `R2W4-06-04..05`):** ยกเลิก Startup `$5B` Floor Teleport และหยุดโอนภาษีส่งออกใต้ Full Embargo, เปลี่ยนค่าซ่อมภัยพิบัติ `-$8B/เมือง` เป็นสัดส่วนของขนาดเศรษฐกิจเมือง + โอนเงินกู้ภัยพิบัติเข้าคลังจริง (`W2-08-07`), แก้ `techBranches.cyber` เพื่อหยุดบริษัทผูกขาด 3 สาย (`96.8%`), ใส่ Cap/Decay ให้สงครามการค้า (ไม่ตัน `120/120` ถาวร) และปลดคอขวดธนาคารกลาง AI ให้ปรับดอกเบี้ยได้มากกว่า 1 รัฐ/เดือน

#### 2.2 Military, Warfare & Logistics Conservation (`PR-202`)
- **ปิด Phantom Attrition & เชื่อมคลังเสบียงจริง (`W1-07-01`, `W1-08-01`, `R2W1-07-01`, `R2W4-01-07`):** ดึงกำลังพล `fieldArmies` จาก `camp.troops` จริงและส่งคืนยอดที่รอดชีวิตกลับค่ายเมื่อ `endWarPeace` (ไม่หายวับ 85,301 นาย), หักยอดสูญเสียในสมรภูมิออกจากกำลังพล/อาวุธ/ประชากร/GDP จริง, เชื่อม `recalculateUnitCombatPowerV200` กับเสบียงจริง (เลิกค้าง `u.supply = 88`) และแก้ `executeLogisticsInterdiction` ไม่ให้เติมเสบียงให้ศัตรู
- **แก้ `captureCity` & Coalition & Maritime Guards (`W4-01-01`, `W1-06-01/02`, `W1-08-02/03`, `R2W4-01-02`, `R2W1-06-01`):** เลิกโอน GDP ดิบ 50% ให้ผู้ยึดเมืองแบบไร้ความเสียหาย (หัก War Devastation + Occupation Overhead), เชื่อม Coalition `combatMultiplier` และแก้คีย์ `pot.totalTroops → pot.troops` เข้าสมรภูมิ, จำกัด Naval Blockade เฉพาะคู่สงคราม (`w.status === 'War'` — ห้ามปิดล้อมยามสงบ `Hostile`), บังคับ Geo/Amphibious/Range Guard ห้ามรัฐไร้ทะเลบุกยึดเกาะข้ามมหาสมุทร, ห้ามขายอาวุธให้ศัตรู (`W1-07-02/03`), และมาตรฐาน `w.status === 'War'` ทุกจุด (`W1-01-05`)

#### 2.3 Political Legitimacy, Elections, Coups & Courts (`PR-203`)
- **แก้ Election Blindness & Coup Sign Inversion (`W2-02-02..04`, `W4-01-06..08`, `R2W4-01-04..05`, `W4-02-02..03`):** ปรับน้ำหนัก `incumbencyEffect` ใน `computePartyRawSupportForElectionV260` ให้สงคราม, ยอดสูญเสีย (`war.casualtiesTotal`), การเสียเมือง, เงินเฟ้อ และหนี้ `SD` กดคะแนนรัฐบาลได้จริง, หัก `approval`/`stability` เมื่อเสียเมือง/แพ้ศึก, ลบโค้ดเขียนทับ `coalitionStability = 89`, แก้ Sign Inversion ใน `triggerMilitaryCoup` (รัฐประหารต้องลดเสถียรภาพ/ความนิยม ไม่ใช่ดีดขึ้น `45/42` + ปลด `PRIME_MINISTER` เดิม), และแทนที่ `world._inTick160` ด้วย `opts.bypassCrisisGate` + `try/finally` บน Re-entrancy Locks ทั้ง 3 ตัว (`R2W4-10-05`)
- **ซ่อม Parliament, Gubernatorial, Legislation & Courts (`W2-04-01/03`, `R2W2-09-01/02`, `R2W4-10-07`, `R2W4-10-08`):** ยุบ `holdGubernatorialElectionV210` (`V210`/`V250`/`V260`) ไม่ให้พรรคชาติเขียนทับฝ่ายแยกดินแดน, ส่ง `proposerParty`/`personId` เข้า `addChronicle` ตั้งแต่ต้นใน `proposeLegislationBillV230` เพื่อซิงก์ `actionLedgerV270`, แก้ Parameter Contract ใน `resolveBehindTheScenesSponsorV230`, ป้องกัน Infinite Law Stacking, และแก้ Polarity Inversion + 0% Acquittal ในศาลคดีอื้อฉาว (`R2W2-09-01/02`)

#### 2.4 Territorial Lifecycle: Unification, Separatism & Entity Integrity (`PR-204`)
- **ซ่อม `executeStateUnification` ครบ 9–15 ระบบ (`W1-09-01`, `R2W1-01-04`, `W4-04-01..04`, `R2W4-04-02..06`):** โอนหนี้สาธารณะ (ไม่ลบ `$4,627B` ทิ้ง), โอน/ปิดสงครามอย่างถูกต้องพร้อมทำความสะอาด `theaterCommands`/`battles`/`spyNetworks`, ปรับเพดานที่นั่งสภาไม่ให้พุ่ง `200%`, โอน `youthV270`/`sanctionedBy`/บริษัท/NPC ไม่ให้เหลือ Dangling `stateId`
- **ซ่อม `executeClusterIndependenceV250` & Map (`R2W2-07-01/02`, `R2W4-04-01/04`, `W3-02-01..04`):** ล้างธง `isOccupied` ในเมืองร่วมก่อตั้งทันที (หยุดสูบงบยึดครองเมืองตัวเอง 359 วัน), โอนบริษัทในเมืองที่แยกตัว, แก้ ID Collision `ST_` `%1000`, แก้ `resentment=0` Deadlock, และแก้ Voronoi Map ให้เรนเดอร์รัฐ `ST_*` + เมือง `assimilation >= 100` ได้ครบ

#### 2.5 Cross-Version Schema Alignment & Dead-Wired Domino Wiring (`PR-205`, `PR-206`)
- **แก้ Schema Drift ทั้ง `40+` จุด (`R2W4-09-02..05`, `W2-01-03`, `R2W3-05-02/03`):**
  - V2.7.0 (10 ฟิลด์): `enacted → enactedLaws`, `d.type → d.typeId`, `sr.food`, `mr.overall`, `internallyDisplacedM → displacedInternalM`, `founder.cityId` ฯลฯ
  - `src/ui.js` (15+ ฟิลด์): `currencyStrengthIndex`, `goldReservesTons`, `bondYield10YPct`, `op.text`, `act.text` ฯลฯ (กำจัด `"undefined"` 100%)
  - V2.6.0 & V2.2.0: `otherHouseId → houseId`, `perpetratorMovementId`, `programStage`, `FORMAL_POSITION_MAP_V200`
- **ปลดล็อก 3 Modulo Deadlocks & ต่อสาย `WEB_LINKS_V270` 12 สาย (`W4-09-01`, `R2W1-01-01`, `W1R-01-05`, `R2W4-03-01`):** แก้ Modulo `t%3===1` vs `%3===0` (คืนชีพ Vassalization), แก้ `t%30===5` vs `%90/%6` (คืนชีพ Exile Liberation & Vassal Independence), และต่อสาย `applyLink*V270` ทั้ง 12 ฟังก์ชันเข้า `stepDay` (พร้อมกันแถวผู้ถือหุ้นซ้ำ)
- **ซ่อม Demographics, Succession, Refugees & Dynasties (`W4-06-05/07`, `R2W2-08-01..08`, `R2W4-03-03..07`):** เพิ่ม Natural Birth Rate (หยุดประชากรโลกหดทางเดียว `-4%`), ซ่อมโครงสร้างวัย NPC `30–44` และลบซากเยาวชนอายุ 22 ที่ convert แล้ว, แก้ `convertYouthToNpcV270` เขียน `fatherId`/`motherId` ตรง Schema `kinV250`, แก้ GC ให้ตรวจ `headOfHouseId` (หยุดลบประมุขตระกูล 425 คน), ป้องกันชิงประมุขต่างชาติข้ามรัฐ, หยุด 55% IDP หายสาบสูญและห้ามผู้ลี้ภัยหนีเข้าประเทศศัตรู, หยุด Migration ทบต้น GDP ฟรีทุกเดือน, และล้างคนตายออกจาก `Power Network 2.0`

**Hard Exit Gate ของ Phase 2 (`v2.8.0`):**
- เมทริกซ์โดมิโน 30 ข้อต่อ (`OV-07`) ต้องมี **0 INVERTED**, **0 DEAD-WIRED**, และอย่างน้อย **24/30 ALIVE**
- ทั้ง 12 สายของ `WEB_LINKS_V270`, 8 ช่องแคบ, Vassalization, Exile Liberation และ Global Oil Crisis เกิดขึ้นเองจริงตามธรรมชาติภายใน 365 วัน
- `0` สตริง `"undefined"` ใน UI และ Chronicle; `0` Dangling `stateId`/`npcId` หลัง Unification & Independence Test

### Phase 3: `v2.9.0` — 3-Pillar 100/100 Compliance (ความเป็นกลาง 100%, ออร์แกนิก 100%, ผู้สังเกตการณ์บริสุทธิ์ 100%)

**เป้าหมายหลัก:** ยกระดับคะแนน 3 เสาหลัก (`OV-09`) จาก `24 / 41 / 32` (เฉลี่ย `32.3/100`) ขึ้นสู่ **`100 / 100 / 100`** พร้อมขัดเกลาความสมจริงปี 2026 (`OV-10`) และ UX ภาษาไทย (`W3-10`, `R2W3-10`)  
**ระยะเวลาเป้าหมาย (AGY Sprint):** สัปดาห์ที่ 6–7 (`PR-301` ถึง `PR-305`)  
**สาเหตุรากเหง้าที่ปิด:** `RC-7`, `RC-8` (Localization/UX & Dead UI)

#### 3.1 100/100 Strict Neutrality — ล้าง `'TH'` Bias, `playerStateId` & Superpower Cartels (`PR-301`, `PR-302`)
- **ล้าง `'TH'` Protagonist Bias ทั้งหมดใน Engine & Data (`W4-08-01..08`, `R2W4-08-06`, `W1R-02-01/02`, `R2W1-02-05`):**
  - ปรับสมดุลข้อมูลตั้งต้นปี 2026 ของไทยให้สมส่วนตามภูมิรัฐศาสตร์จริง (ลดความเหลื่อมล้ำเมือง/ฐานทัพ/NPC/โรงงานชิป 5 แห่ง และถอดบัฟพิเศษ 5 จุดของ `CITY_TH_NKI`)
  - ลบ `else if (a === 'TH' || b === 'TH') score = 75;` (`L766`), ลบ `leaderId: 'TH'` แบบไม่สมมาตร, ลบเรือเฉพาะชาติ/ชื่อ `Chakri-Vanguard` ใน Edit Hub (`ui.js:L4024`)
  - ลบ `'TH'` Fallback ใน `resolveActorForChronicleV270` (`L37366`), `applyLinkNeedsCareerWeightsV270`, `computeLifePathScoresV270`, รายงาน v2.6/v2.7, `createCustomCity`, `validateAndHealWorld`, และ Terror Foreign Sponsor
  - ล้าง `trackedEntities`, `watchlistItems`, และ Chronicle Day 0 ให้เป็นกลางระดับโลก (ไม่ผูกติด `TH`)
- **ถอด `playerStateId` & 14 `!world.aiSandbox` Bypasses (`W1R-01-03/04`, `W1-01-02`):** ลบ `world.playerStateId` ถาวร, รวม `aiSandbox` กับ `autonomousSandbox` เป็นโหมดเดียว, ลบเงื่อนไขยกเว้น 14 จุด และยกเลิกการที่ `st.playerEdited` แช่แข็งตัวแปรการเมือง 4 ตัวถาวร
- **ล้าง Hardcoded Superpower Cartels (`W4-08-09`, `R2W4-08-05`, `W1R-01-07`, `W1R-04-03`):** เปลี่ยนกลุ่มส่งออกอาวุธ 6 ชาติให้คำนวณจาก `defenseIndustryScore`/Tech แบบไดนามิก, ลบข้อยกเว้น `US`/`CN`, เปลี่ยนชมรมคว่ำบาตรนิวเคลียร์ (ตัด `'EU'` ตายแล้ว) เป็นเกณฑ์มหาอำนาจเชิงพลวัต, ลบ `|| st.id === 'CN' || st.id === 'VN'` ใน Runtime, และลบการโยนความผิด `FALSE_FLAG` ให้ `'US'`
- **ขจัด Q1–Q4 Array-Order Starvation 100% (`R2W4-08-01..04`, `W1R-01-09`, `W2-05-01`):** แทนที่การวนลูปตาม Insertion Order + Global Cap ในทุก Subsystem (Kin/Marriage, Births, Startups, Referendums, Wars, Disasters, V2.7.1 Agency) ด้วย **Deterministic Fisher-Yates Shuffle** (ใช้ PRNG ประจำรอบ) หรือ Score-Ranked Selection และลบ `if (count === 0)` Fallback ที่ปั๊มค่าให้ `parties[0]` (`PTY_1`) ใน 6 Party Hooks

#### 3.2 100/100 Organic & Natural Emergence — ล้าง Magic Spawns & Rubber-Bands (`PR-303`)
- **กำจัด Magic Spawns ทั้ง 12+ จุด (`W1R-03-01`, `W1R-05-02`, `W1R-07-01/02`, `OV-09`):** ถอดการเสก `+$60B` โครงการนิวเคลียร์, ถอด `+40` ทหาร/5 วัน, ถอดการเสกอาวุธฟรีโดยบริษัทกลาโหมโดยไม่ใช้วัตถุดิบ/งบประมาณ, และถอดการเติมเสบียงจากอากาศใน `runSmartWarAI`
- **กำจัด Rubber-Band & Forced Scripts (`W2-02-01`, `R2W1-01-09`, `OV-09`):** หยุดการสุ่มเปลี่ยนระบอบประเทศเล็ก (`gdpB < 800`) ทุก 12 วันเมื่อเสถียรภาพสูง, ถอดการดึงทรัพยากรกลับค่าคงที่ปี 2026 (`STRATEGIC_RESOURCE_PROFILES`) และ `runDiplomacyDrift` rubber-band, ยกเลิกโควต้าบังคับ `MIDLIFE_SWITCH` และ `{ forced: true }`
- **เปิด Reactive AI Threat Perception ต่อ God-Sandbox Edits (`W4-05-01..08`, `R2W4-05-01..07`):** เชื่อมจำนวนหัวรบนิวเคลียร์, การเปลี่ยนระบอบกะทันหัน, และการขยายแสนยานุภาพเข้าสู่ `calculateStateThreatPerceptionsV210` ให้เพื่อนบ้าน/พันธมิตรตอบสนองจริง (เช่น ตัดพันธมิตร NATO/EU เมื่อพลิกระบอบเป็นเผด็จการ หรือเร่งสะสมกำลังเมื่อรัฐเล็กมี 500 หัวรบ) และอัปเดตเมืองหลวงสำรองเมื่อโอนเมืองหลวง

#### 3.3 100/100 Pure Observer UI, Safe Edit Hub & Thai UX Polish (`PR-304`, `PR-305`)
- **ล้าง UI `'TH'` Defaults & Dead Controls (`W3-01-03`, `W3-05-03`, `W3-09`, `R2W3-01-05`):** เปลี่ยนค่าเริ่มต้น `uiState` ~25 จุดเป็น `world:WORLD` (World Overview), ถอด Boot Camera Hijack ซูม `'ASIA'` หลัง 30ms (`ui.js:L1774`), ลบปุ่มควบคุมตาย (`#rdState`, `#rdBranch`) และ Dead `uiState` 32 ฟิลด์ (`R2W4-09-09`)
- **เสริมความแข็งแกร่ง Edit Hub & UI Polish (`W3-05-02`, `W3-08`, `W3-10`, `R2W3-10`):** เพิ่ม Snapshot Undo 1 ขั้นใน Edit Hub, ป้องกันช่องค้นหาใน `renderCitiesWindow`/`renderFinanceWindow` ทำลาย DOM ตัวเอง, เก็บกวาด Raw Enum Leaks / หน่วยเงิน-วันที่ภาษาไทย / Mobile Responsive Layout (`360px+`) และแก้กราฟเมืองทิศทางเดียว `39.3%` ให้สมมาตร (`R2W1-02-01`)

**Hard Exit Gate ของ Phase 3 (`v2.9.0`):**
- **A/B Array-Permutation Test (`R2W4-08`):** กลับลำดับอาเรย์รัฐทั้ง 60 รัฐ (Q1↔Q4) แล้วรัน 3 ปี → ค่าเบี่ยงเบนสัดส่วนตระกูล/สมรส/สตาร์ทอัพ/สงครามระหว่าง Q1 กับ Q4 ต้อง `< 10%` (จากเดิม 204x / 5.6x)
- **Zero `'TH'` Logic Scan:** `grep` หา `'TH'` ใน Logic/UI Defaults ต้องเป็น `0` (เหลือเฉพาะข้อมูลภูมิศาสตร์จริงของประเทศไทยใน World Data)
- **Read-Path Deep-Freeze Gate:** ครอบ `world` ด้วย Deep-Freeze Proxy แล้วเปิด UI ทุกหน้า → `0` Mutation Attempts

### Phase 4: `v3.0.0` — Modular Engine, Save/Load v3, `< 5 ms/tick` Performance & Living-World Expansion Readiness

**เป้าหมายหลัก:** รื้อถอนสถาปัตยกรรม Monkey-Patch 16 ชั้นอย่างถาวร, แตก Monolith `41.5K` บรรทัดเป็น Domain Modules, ลด Save Payload เหลือ `< 3 MB` และ Tick Latency เหลือ `< 5 ms/tick`, ปฏิรูป QA Suite ให้จับบั๊กได้จริง 100%, และเปิดทางให้ระบบโลกใหม่ยุค v3.0 (Wave 7)  
**ระยะเวลาเป้าหมาย (AGY Sprint):** สัปดาห์ที่ 8–11 (`PR-401` ถึง `PR-406`)  
**สาเหตุรากเหง้าที่ปิด:** `RC-1` (ถาวร), `RC-6` (ถาวร), `RC-9` (ถาวร)

#### 4.1 ยุบ Wrapper 16 ชั้นเป็น Single Explicit 8-Phase Tick Pipeline (`PR-401`)
- **ยุบ `stepDay` 16 ชั้น → 1 Deterministic Pipeline (`W4-10-01`, `W4-10-02`, `W4-10-08`, `W4-10-09`):**
  1. `Phase 0: Forward Migration Guard` (รัน `v1.0 → v3.0` ตามลำดับเดินหน้าเท่านั้น)
  2. `Phase 1: Calendar & Annual Cycle` (แก้ข้ามวัน `2026-01-01` & Calendar Drift 5 วัน/ปี ผูกงานรายปีกับ `dayOfYear`)
  3. `Phase 2: Economy, Supply & Finance` (รัน `disasterBondYield` Decay *ก่อน* `runGlobalFinanceAndCurrencyCycle`)
  4. `Phase 3: Politics, Parties, Legislation & Society` (ซิงก์ `governmentStability`/`publicApproval` ผ่าน Helper เดียวทันทีที่แก้)
  5. `Phase 4: Diplomacy, Intel, Alliances & Coalition Theater Commands` (รัน *ก่อน* Warfare เสมอ)
  6. `Phase 5: Warfare, Naval, Sorties & Tactical Battles`
  7. `Phase 6: Reporting, Emergent Stories & Chronicle`
  8. `Phase 7: Maintenance & Telemetry` (`syncCityIndex` → `compressWorldHistoryAndChronicle` → `validateAndHealWorld` → บันทึก True Wall-Clock `tickTimesMs` นอกสุด)
- **มาตรฐาน RNG & ยุบ Secondary `_orig*` Chains (`W4-10-03`, `W4-10-08`, `R2W4-10-03/10/11`):** บังคับ `rngInstance || new SeededRNG((world.seed ?? 2026) + uniquePrime)` ครบทุก Phase (ลบ Collision `6151`/`9973` และแก้ `plot.id.length`), ยุบ `_orig*` ทั้งหมด 113 จุด (ลบ `runRandomEvents` Dead Wrapper `L20736` + `_v240Handled`, ย้าย `enrollNpcInPartyPoliticsV270` เป็น Pre-Hook, ปรับ Default `causeType` ใน `handleNPCSuccession`), และรวม `resolveEntity` / `searchAllEntities` / `getEntityBreadcrumbs` ไว้ใต้ **`ENTITY_REGISTRY`** เดียว

#### 4.2 Save/Load v3 (`< 3 MB`, 100% Lossless) & `world._runtime` Isolation (`PR-402`)
- **แยก `world._runtime` (Non-Enumerable / WeakMap) ออกจาก Serializable State (`W4-10-06`, `R2W4-10-12`):** ย้าย Private Keys ทั้ง 65 ตัว (`33` `world._*` + `32` `st._*` รวมถึง `_summaryCache` `49.49 MB` และ `_stateBuckets` `37.11 MB`) ออกจาก Save Object โดยเด็ดขาด
- **Save Schema v3 (`< 3 MB` ตลอด 10 ปี — `OV-08`, `R2W4-06-03`):**
  - เก็บ `actionLogV270` แบบ Compact Ring Buffer (ลดจาก `13.59 MB` → `< 0.5 MB`), ลบความซ้ำซ้อน `state.legislationV230` vs `world.legislationV230` (`2.47 MB`), ใส่ Cap ให้ Unbounded Logs (`battles`, `theaterCommands`, `scandalV240.archive`, `spyNetworks`, `summitV230.cooldowns`)
  - Single-Pass Serializer (`< 150 ms` แทน `3,394 ms` Double-Clone) พร้อมรองรับ **IndexedDB** สำหรับ Auto-Save ในเบราว์เซอร์ (แก้ข้อจำกัด `localStorage` 5 MB ถาวร) + Export/Import `.json`

#### 4.3 Performance Engineering (`< 5 ms/tick` & `< 300 MB` Heap) (`PR-403`)
- **กำจัด Top-5 CPU Hotspots (`R2W4-06-01`, `R2W4-06-02`, `R2W4-06-08`, `R2W4-06-09`):**
  - แคชและลดความซับซ้อน `ensureCoalitionTheaterCommandsV210` จาก $O(W \times P \times U)$ (drift `+1,585%`) เป็น Indexed Map $O(W + U)$
  - ปรับ `runSmartWarAI` (drift `+1,042%`, max spike `303 ms`) และ `ensureDeepMilitaryGraphV150` (max spike `332 ms`) ให้ใช้ Incremental Dirty Flags แทน Rebuild ทั้งโลก
  - กระจาย Cadence Offsets (แก้ Cadence Collision ที่ `t%6===0`, `t%30===14`, `t%30===19`) เพื่อลด Max Annual/Monthly Spike จาก `642.89 ms` เหลือ `< 35 ms`
  - ปรับ `Chronicle` UI Render จาก `~332 ms/t` เหลือ `< 16 ms/t` ด้วย Virtualized/Incremental DOM Rendering (`R2W3-07-07`)

#### 4.4 Domain Modularization, Safe Build Pipeline & Zero-Debt Toolchain (`PR-404`, `PR-405`)
- **แตก Monolith `src/engine.js` (41.5K บรรทัด) เป็น Domain Modules (`W4-10-06`, `R2W4-10-12`):** แยกเป็น `src/engine/core/`, `data/`, `economy/`, `military/`, `politics/`, `society/`, `chronicle/`, `entities/`, `saveload/` พร้อมลบ `262` Dead Exports (`R2W4-09-07`)
- **Build Pipeline ปลอดภัย & Engineering Toolchain (`W4-10-07`, `R2W4-10-12`):** แยก `src/template.html` ออกจาก `index.html`, เปลี่ยน `tools/build_index.js` เป็น Token Replacement ที่ไม่พังเมื่อมี literal `</script>` พร้อม `--check` mode, เพิ่ม `package.json` (`build`, `build:check`, `lint`, `test:unit`, `test:soak`, `test:ui`), ESLint Config และ GitHub Actions CI Workflow

#### 4.5 ปฏิรูป QA Suite (แทนที่ False-Green 466/466) & v3.0 Expansion Hooks (`PR-406`)
- **Real Automated Verification Gates (`W4-09-01..08`, `R2W4-09-08`):**
  - แยก `tests/test_and_benchmark.js` เป็น Domain Test Suites
  - **Full `stepDay` 10-Year & 20-Year Soak Gate:** ห้ามข้าม `stepDay` (ยกเลิกการลัดวงจร `67%–84%`), รัน `3 Seeds × 3,650 ticks` + `1 Seed × 7,300 ticks` ตรวจครบ 9 Missing Invariants (`R2W4-09-08`)
  - **Automated Schema Contract Test + Save/Load Day-365 Round-Trip Test + Headless Chromium/Playwright UI Gate**
- **v3.0 Living-World Expansion Bus:** เปิด **Unified Domain Event Bus** บน 8-Phase Pipeline เพื่อรองรับฟีเจอร์ยุคใหม่จาก Wave 7 (`wave7_new_ideas_vision/`) โดยไม่ต้องเขียน Monkey-Patch ซ้อนทับอีกต่อไป

**Hard Exit Gate ของ Phase 4 (`v3.0.0`):**
- `0` nested `_origStepDay` / `0` `_orig*` Monkey-Patches
- True Wall-Clock `stepDay` เฉลี่ย **`< 5 ms/tick`** (Y0–Y10) และ Max Spike `< 40 ms`
- Save Payload **`< 3 MB`** (UTF-8) ทั้ง Day 0 และ Year 10, Serialize `< 150 ms`, Lossless Determinism **100%**
- Full `stepDay` 20-Year Soak (7,300 ticks) ผ่าน 100%, CI + Chromium UI Gate สีเขียวจริง, คะแนน `OV-01`..`OV-10` ทุกมิติ **`>= 90 / 100`**

## 2. ตารางแตกงาน PR / Patch สำหรับ GitHub & Antigravity (Exact PR Breakdown Table)

ตารางด้านล่างออกแบบเป็น **22 Atomic PRs** ที่สามารถสร้างเป็น GitHub Issues/PRs และสั่งรันผ่าน Antigravity (AGY) ได้ทันทีตามลำดับ Dependency

| PR ID | เวอร์ชัน / เฟส | ไฟล์เป้าหมาย (Target Files) | รหัส Audit IDs ที่ปิด | Dependencies | เกณฑ์ผ่านการยอมรับ (Acceptance Criteria) | ความเสี่ยง |
| :--- | :---: | :--- | :--- | :---: | :--- | :---: |
| **`PR-101`** | `v2.7.2` (P1) | `src/ui.js`, `src/engine.js` | `W3-03-01`, `R2W3-06-01`, `R2W3-05-01`, `R2W3-04-01`, `R2W3-07-01`, `W1-05-01`, `R2W4-09-01`, `R2W4-10-04`, `W4-06-01`, `R2W4-06-10`, `R2W3-01-01`, `W3-06-01` | ไม่มี | 0 `ReferenceError`/`TypeError` ในทุกแท็บ (รวม v2.7.0 `Needs`/`Founders`/`NextGen` และ 4-Phase Battle); `.troops` คงอยู่ 100%; Benchmark ไม่ค้าง UI; Seed `202611717` ผ่าน Tick 2192 | ต่ำ |
| **`PR-102`** | `v2.7.2` (P1) | `src/engine.js`, `src/ui.js` | `R2W4-10-01`, `W3-06-02`, `R2W3-03-01`, `R2W3-04-02`, `R2W3-09-01` | `PR-101` | เรียก `getStateSummaryMetrics` ซ้ำ 20 ครั้งได้ค่าเดิมเป๊ะ; เปิดทุก Entity Page & Modal ขณะ Pause มี 0 State Diff และ 0 `SYN_*` Chronicle Injection | ต่ำ |
| **`PR-103`** | `v2.7.2` (P1) | `src/engine.js`, `src/ui.js` | `R2W4-10-02`, `W3-07-03`, `W4-10-05`, `R2W4-09-06` | `PR-101` | 0 Ghost Dual `HEAD_OF_STATE` หลัง `holdParliamentSession`; ผ่าน XSS Payload Injection Test 100%; 0 `EMPTY_CATCH`; `QuotaExceededError` แสดง Alert จริง; Cache คืนค่าใน `finally` | กลาง |
| **`PR-104`** | `v2.7.2` (P1) | `src/ui.js`, `src/engine.js` | `W3-08-01`, `W3-08-02`, `W3-08-03`, `R2W3-08-01..03`, `R2W4-05-02`, `W1-09-02`, `R2W4-10-06` | `PR-101` | ปฏิเสธ `Infinity`/`NaN`/ค่าติดลบใน Edit Hub 100%; `'COLLECTIVE_DEFENSE'` สร้างพันธมิตรถูกต้อง; `promoteNPC` ไร้ตำแหน่งซ้อน; `setDiplomaticStatus` คง 19 ฟิลด์และคืน `{ blocked: true }` | กลาง |
| **`PR-105`** | `v2.7.2` (P1) | `src/engine.js` | `R2W1-01-02`, `R2W1-01-03`, `R2W4-07-01`, `R2W4-10-10`, `W1-01-01` | `PR-103` | `_negCacheV230` & `_lastDebutNpcsV260` เก็บเฉพาะ ID; Save/Load Round-Trip Day 365 มี 0% NPC Ideology/Track Mutation และ 0 Divergence ที่ Tick 366 | สูง |
| **`PR-106`** | `v2.7.2` (P1) | `src/engine.js`, `src/ui.js` | `W4-07-02..06`, `R2W4-07-02..04`, `R2W4-10-09`, `W4-10-04`, `W3-01-01`, `R2W3-02-01` | `PR-105` | `migrateWorld` Idempotent 100% (NATO คง 19, `armies` 1.0x, `autonomousSandbox: true`); Export/Import JSON ทำงานสมบูรณ์; โหลดเซฟล้าง Map Voronoi Cache ทันที | สูง |
| **`PR-201`** | `v2.8.0` (P2) | `src/engine.js` | `W1-04-02`, `W1-04-03`, `W4-02-01`, `R2W4-01-01`, `R2W4-01-03`, `R2W4-02-01..05`, `R2W1-03-01`, `R2W1-04-01`, `W1-03-01/02`, `W1R-01-06`, `W2-08-01/07`, `W4-06-02..04`, `R2W4-06-04..05` | `PR-106` | หัก `annualDebtServiceB` จริง + Default ล็อกกู้; `dump_bonds` ไร้ FX Printer; 8 ช่องแคบ (`CHK_HORMUZ`→`AE`) & Global Oil Crisis ทำงานจริง; 0 Falsy-Zero; 16 Sectors กระจายครบไม่ผูกขาด 3 สาย | สูง |
| **`PR-202`** | `v2.8.0` (P2) | `src/engine.js` | `W1-05-02`, `W1-06-01/02`, `W1-07-01..03`, `W1-08-01..03`, `W4-01-01..03`, `R2W1-06-01`, `R2W1-07-01`, `R2W4-01-02`, `R2W4-01-07`, `W1-01-05` | `PR-201` | Attrition หักจาก `camp.troops`/อาวุธ/ประชากรจริง และคืนกำลังพลหลัง `endWarPeace`; Blockade เฉพาะ `War`; บังคับ Geo/Amphibious Guard; Coalition `combatMultiplier` ทำงานจริง | สูง |
| **`PR-203`** | `v2.8.0` (P2) | `src/engine.js` | `W2-02-02..04`, `W2-04-01/03`, `W4-01-06..08`, `W4-02-02..03`, `R2W2-09-01/02`, `R2W4-01-04..05`, `R2W4-10-05`, `R2W4-10-07`, `R2W4-10-08` | `PR-202` | แพ้สงคราม/เงินเฟ้อสูงทำให้คะแนนนิยมร่วงและแพ้เลือกตั้งจริง; รัฐประหารลด `stability`/`approval`; `opts.bypassCrisisGate` + `try/finally` แทน `_inTick160`; ศาลมีอัตราพ้นผิดสมจริง; `actionLedgerV270` ตรงกับ `chronicle` 100% | สูง |
| **`PR-204`** | `v2.8.0` (P2) | `src/engine.js`, `src/ui.js` | `W1-09-01`, `R2W1-01-04`, `W4-04-01..06`, `R2W2-07-01/02`, `R2W4-04-01..06`, `W3-02-01..04` | `PR-203` | `executeStateUnification` โอนหนี้/ปิดสงคราม/ล้าง Dangling IDs ครบ 15 ระบบ (สภาไม่เกิน 100%); รัฐ `ST_*` ไม่มีเมืองก่อตั้งติด `isOccupied` และเรนเดอร์บนแผนที่ Voronoi ถูกต้อง 100% | สูง |
| **`PR-205`** | `v2.8.0` (P2) | `src/engine.js`, `src/ui.js` | `R2W4-09-02..05`, `W1-04-01`, `W2-01-03`, `W3-05-01`, `R2W3-05-02/03`, `R2W2-08-02` | `PR-201` | แก้ Schema Drift ครบ 40+ จุด (V2.7.0 10 ฟิลด์, `ui.js` 15+ ฟิลด์, V2.6.0 & V2.2.0); Automated Schema Check ผ่าน 100% และ 0 `"undefined"` ในหน้าจอ/พงศาวดาร | กลาง |
| **`PR-206`** | `v2.8.0` (P2) | `src/engine.js` | `W4-09-01`, `R2W1-01-01`, `W1R-01-05`, `R2W4-03-01..07`, `W2-06-01/02`, `W2-10-02/03`, `W4-06-05/07`, `R2W2-08-01..08`, `R2W4-01-08` | `PR-204`, `PR-205` | `WEB_LINKS_V270` ทั้ง 12 สายทำงานจริงใน 180 วัน; Vassalization & Exile Liberation ทำงานจริง; 0 ประมุขตระกูลมีชีวิตโดน GC ลบ; 0% IDP หายสาบสูญ; ประชากรโลกและวัย 30–44 เสถียรตลอด 10 ปี | สูง |
| **`PR-301`** | `v2.9.0` (P3) | `src/engine.js` | `W4-08-01..08`, `W1R-01-01..04`, `W1R-02-01/02`, `W1R-05-01`, `R2W1-02-05`, `R2W4-08-06`, `W2-04-04`, `W2-10-04`, `W2-07-05` | `PR-206` | 0 `'TH'` Hardcode ใน Runtime Logic/Fallback/Relations/Chronicle Day 0; ลบ `playerStateId` + 14 `!world.aiSandbox` Bypasses; ข้อมูลตั้งต้น TH สมส่วนตามโลกจริงปี 2026 | กลาง |
| **`PR-302`** | `v2.9.0` (P3) | `src/engine.js` | `W4-08-09`, `R2W4-08-01..05`, `W1R-01-07`, `W1R-01-09`, `W1R-04-03`, `W1R-10-05`, `W2-05-01` | `PR-301` | ลบ Hardcoded Superpower Cartels 100%; A/B Array-Permutation Test (Q1↔Q4) มีค่าเบี่ยงเบน `< 10%`; ลบ `if (count === 0)` ปั๊ม `parties[0]` ทั้ง 6 Hooks | สูง |
| **`PR-303`** | `v2.9.0` (P3) | `src/engine.js` | `W1R-03-01`, `W1R-05-02`, `W1R-07-01/02`, `W2-02-01`, `R2W1-01-09`, `W4-05-01..08`, `R2W4-05-01..07`, `W1-10-01..09` | `PR-302` | 0 Magic Spawns & 0 Rubber-Bands; God-Sandbox Test (`IQ` +500 Nukes / `DE` Regime Flip) กระตุ้น AI Threat Perception & ปฏิกิริยาพันธมิตรภายใน 60–180 วัน | สูง |
| **`PR-304`** | `v2.9.0` (P3) | `src/ui.js`, `index.html` | `W3-01-03`, `W3-05-03`, `W3-06-03`, `W3-09`, `R2W3-01-05`, `R2W4-09-09` | `PR-301` | UI เปิดเริ่มต้นที่ `world:WORLD` ไร้ Boot Camera Hijack `'ASIA'`; ลบปุ่มควบคุมตาย & 32 Dead `uiState` fields; ผ่าน Deep-Freeze Zero-Mutation UI Audit 100% | ต่ำ |
| **`PR-305`** | `v2.9.0` (P3) | `src/ui.js`, `src/engine.js` | `W3-04-01`, `W3-05-02`, `W3-08-15`, `W3-10`, `R2W3-10`, `R2W1-02-01` | `PR-304` | Edit Hub มี Undo 1 ขั้นและชื่อที่เป็นกลาง; ช่องค้นหาไม่ทำลาย DOM; 0 Raw Enum Leaks; Mobile `360px` ใช้งานได้ครบ; กราฟเมืองสมมาตร 100% | ต่ำ |
| **`PR-401`** | `v3.0.0` (P4) | `src/engine.js` | `W4-10-01`, `W4-10-02`, `W4-10-03`, `W4-10-08`, `W4-10-09`, `R2W4-10-03`, `R2W4-10-10`, `R2W4-10-11`, `W1-01-03..08`, `R2W1-01-05` | `PR-305` | ยุบ `stepDay` 16 ชั้นเป็น Single 8-Phase Pipeline (0 `_orig*` patches); 0 Calendar Drift/ข้ามวัน `2026-01-01`; `ENTITY_REGISTRY` เดียวสำหรับ Resolve/Search/Breadcrumbs; Mock RNG คุมได้ 100% | สูงมาก |
| **`PR-402`** | `v3.0.0` (P4) | `src/engine.js`, `src/ui.js` | `W4-10-06`, `W4-07-01`, `R2W4-06-03`, `R2W4-06-08`, `R2W1-01-07`, `R2W3-07-02` | `PR-401` | แยก `world._runtime` (non-enumerable) ออกจาก State; Save Payload `< 3 MB` UTF-8 ทั้ง Y0 & Y10; Serialize `< 150 ms`; รองรับ IndexedDB Auto-Save + JSON Import/Export | สูง |
| **`PR-403`** | `v3.0.0` (P4) | `src/engine.js`, `src/ui.js` | `W4-06-06`, `W4-06-08`, `R2W4-06-01`, `R2W4-06-02`, `R2W4-06-09`, `R2W3-07-07` | `PR-402` | True Wall-Clock `stepDay` เฉลี่ย `< 5 ms/tick` (Y0–Y10), Max Spike `< 40 ms`, V8 Heap `< 300 MB`, Chronicle UI Render `< 16 ms/t` | สูง |
| **`PR-404`** | `v3.0.0` (P4) | `src/engine/*`, `src/template.html`, `tools/build_index.js` | `W4-10-06`, `W4-10-07`, `R2W4-09-07`, `R2W4-10-12` | `PR-403` | แตก `src/engine.js` เป็น 9 Domain Modules; ลบ 262 Dead Exports; `build_index.js --check` ไม่ใช้ Regex `</script>` และ Build เป็น Single-File `index.html` ตรง 100% | กลาง |
| **`PR-405`** | `v3.0.0` (P4) | `package.json`, `.eslintrc*`, `.github/workflows/ci.yml` | `R2W4-10-12`, `W4-10-07` | `PR-404` | CI รัน `lint`, `build:check`, `test:unit`, `test:soak`, `test:ui` อัตโนมัติทุก PR โดยห้าม Merge เมื่อแดง | ต่ำ |
| **`PR-406`** | `v3.0.0` (P4) | `tests/*`, `src/engine/core/event_bus.js` | `W4-09-02..08`, `R2W4-09-08` | `PR-405` | Full `stepDay` 10-Yr (3 Seeds) & 20-Yr (7,300 ticks) Soak ผ่าน 100% โดยไม่ข้าม Tick; 9 Missing Invariants ผ่าน 100%; Chromium UI Gate ผ่าน 100%; พร้อม Event Bus สำหรับ Wave 7 | กลาง |

### โปรโตคอลการรันผ่าน Antigravity (AGY Execution Protocol)

1. **Pre-PR Branching:** แตก Branch จาก `main` ตามรูปแบบ `fix/v272-pr101-ui-crashes`, `feat/v280-pr201-econ-conservation`, `chore/v300-pr401-pipeline-flatten`
2. **Evidence-First Patching:** อ่าน Audit IDs ในคอลัมน์ "รหัส Audit IDs ที่ปิด" ก่อนแก้โค้ดทุกครั้ง เพื่อไม่ให้ตกหล่น Edge Case จากทั้ง Wave 1–4 และ Pass-2 (R2)
3. **Mandatory Verification Command per PR:** รัน `node tools/build_index.js` → `node tests/test_and_benchmark.js` (และตั้งแต่ `PR-405` เป็นต้นไปรัน `npm run ci`) ก่อนสร้าง PR Review เสมอ

## 3. เส้นทางยกระดับบัตรคะแนนสุขภาพทั้งเกม (Target Health Scorecard Trajectory: `v2.7.1` → `v3.0.0`)

ตารางต่อไปนี้แสดงคะแนนฐานที่วัดได้จริงใน `v2.7.1` (จาก `00_MASTER_AUDIT_INDEX.md` และ `OV-01`–`OV-10`) เทียบกับเป้าหมายที่ต้องบรรลุในแต่ละเวอร์ชันจนถึง **`>= 90 / 100`** ใน `v3.0.0`

### 3.1 ตารางเส้นทางคะแนนองค์รวมทั้ง 10 มิติ (`OV-01` – `OV-10`)

| รหัสมิติ | มิติภาพรวมทั้งเกม (Holistic Dimension) | ฐาน `v2.7.1` (จริง) | เป้า `v2.7.2` (Phase 1) | เป้า `v2.8.0` (Phase 2) | เป้า `v2.9.0` (Phase 3) | เป้า `v3.0.0` (Phase 4) | ปัจจัยขับเคลื่อนหลักสู่ `>= 90` |
| :---: | :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| **`OV-01`** | สุขภาพเอนจินหลัก, Tick Pipeline & Wrappers | **36.0** | 50.0 | 68.0 | 76.0 | **94.0** | ยุบ 16-Layer Wrappers เป็น 8-Phase Pipeline + แตก Domain Modules + ปิด `EMPTY_CATCH` |
| **`OV-02`** | เศรษฐกิจมหภาค, งบประมาณ, หนี้, FX & คว่ำบาตร | **29.0** | 40.0 | 82.0 | 88.0 | **93.0** | หัก `annualDebtServiceB` จริง, ปิด `dump_bonds` FX Printer, เปิด 8 ช่องแคบ & 16 Sectors |
| **`OV-03`** | กองทัพ, กองเรือ, โลจิสติกส์, สงคราม 2.0 & นิวเคลียร์ | **34.0** | 45.0 | 82.0 | 88.0 | **92.0** | Real Attrition/Stockpiles, Coalition `combatMultiplier`, Geo/Blockade Guards, `War` Filter |
| **`OV-04`** | การเมือง, รัฐสภา, พรรค, กฎหมาย, เสถียรภาพ & ดินแดน | **36.0** | 48.0 | 84.0 | 90.0 | **94.0** | Election/Coup Sign Fix, Dual HOS Fix, Unification 15-System Cleanup, `ST_` Independence |
| **`OV-05`** | สังคม, NPC Minds, วงศ์ตระกูล, ข่าวฉาว & เส้นทางชีวิต | **34.0** | 44.0 | 80.0 | 88.0 | **92.0** | ต่อสาย 12 `WEB_LINKS_V270`, แก้ GC ลบประมุข 425 คน, ศาล & IDP Conservation, Natural Births |
| **`OV-06`** | UI/UX, แผนที่, หน้าต่าง Observer, Chronicle & Edit Hub | **33.4** | 68.0 | 78.0 | 90.0 | **94.0** | 0 UI Crash/XSS/Read-Mutation, 0 `"undefined"`, Voronoi Map `ST_*`, Edit Hub Undo, `<16ms` UI |
| **`OV-07`** | เมทริกซ์โดมิโนข้ามระบบ (30 ข้อต่อหลัก — แปลงเป็นคะแนน 0–100) | **11.7** *(2/30 ALIVE)* | 23.3 *(5/30 ALIVE)* | 83.3 *(24/30 ALIVE)* | 90.0 *(27/30 ALIVE)* | **96.7** *(29/30 ALIVE)* | 0 BROKEN / 0 INVERTED / 0 DEAD-WIRED + Event Bus กลาง |
| **`OV-08`** | ประสิทธิภาพ, หน่วยความจำ, Soak 10–20 ปี & Save/Load | **28.7** | 48.0 | 64.0 | 72.0 | **93.0** | Save `< 3 MB` Lossless + IndexedDB, `< 5 ms/tick`, Heap `< 300 MB`, 20-Yr Full Soak |
| **`OV-09`** | บัตรคะแนน 3 เสาหลัก (Neutrality / Organic / Observer) | **32.3** *(24 / 41 / 32)* | 48.0 *(24 / 45 / 75)* | 62.0 *(30 / 76 / 80)* | **100.0** *(100 / 100 / 100)* | **100.0** *(100 / 100 / 100)* | ล้าง `'TH'`/`playerStateId`/Q1–Q4 Bias + 0 Magic Spawns + Deep-Freeze Observer Gate |
| **`OV-10`** | ความสมจริงทางภูมิรัฐศาสตร์และข้อมูลโลกปี 2026 | **47.0** | 50.0 | 76.0 | 90.0 | **92.0** | ปรับสมดุลข้อมูลตั้งต้น 60 รัฐ, ช่องแคบยุทธศาสตร์, กราฟเมืองสมมาตร & Dynamic Cartels |
| **เฉลี่ยรวม** | **คะแนนสุขภาพองค์รวมทั้งเกม (Composite World Health)** | **~32.2 / 100** | **46.4 / 100** | **75.9 / 100** | **86.2 / 100** | **94.1 / 100** | **ผ่านเกณฑ์ Production-Grade (`>= 90 / 100`) ครบทุก 10 มิติ** |

### 3.2 ตารางเส้นทางการลดยอดข้อค้นพบ (Audit Findings Burn-Down Trajectory: 992 → 0)

| ระดับความรุนแรง | ฐาน `v2.7.1` | คงเหลือหลัง `v2.7.2` (Phase 1) | คงเหลือหลัง `v2.8.0` (Phase 2) | คงเหลือหลัง `v2.9.0` (Phase 3) | คงเหลือหลัง `v3.0.0` (Phase 4) |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **P0 Critical** | **178** | ~112 *(ปิด 66 Crash/Observer/Save)* | ~24 *(ปิด 88 Domino/Econ/Mil/Pol)* | **0** *(ปิด 24 Neutrality/Organic)* | **0** |
| **P1 High** | **440** | ~375 *(ปิด 65)* | ~160 *(ปิด 215)* | ~45 *(ปิด 115)* | **0** *(ปิด 45 Arch/Perf/QA)* |
| **P2 Medium** | **300** | ~275 | ~170 | ~70 | **<= 15** *(เฉพาะ Cosmetic/Non-Blocking)* |
| **P3 Low** | **74** | ~70 | ~55 | ~20 | **<= 10** *(Backlog)* |
| **รวมทั้งหมด** | **992** | **~832** | **~409** | **~135** | **<= 25 (0 P0 / 0 P1)** |

## 4. บทสรุปการส่งมอบสู่ทีมปฏิบัติการ (Execution Readiness Sign-Off)

แผนแม่บท `DEV-01` ฉบับนี้วางเส้นทางที่ตรวจสอบย้อนกลับได้ 100% จากข้อค้นพบทั้ง **992 รายการ (`178 P0`)** สู่ **22 Atomic PRs** ใน **4 เวอร์ชันหลัก** โดยยึดหลักการไม่เพิ่มฟีเจอร์ใหม่บนฐานที่แตกหัก เมื่อทีม GitHub & Antigravity ดำเนินการครบ **Phase 1 (`v2.7.2`)** ตัวเกมจะหยุดพังและปลอดภัยต่อการสังเกตการณ์ทันที เมื่อจบ **Phase 2 (`v2.8.0`)** โลกจำลองจะกลับมามีเหตุและผลตามกฎการอนุรักษ์ครบทั้ง 30 ข้อต่อโดมิโน เมื่อจบ **Phase 3 (`v2.9.0`)** เกมจะบรรลุอุดมการณ์ 3 เสาหลัก **100/100** อย่างแท้จริง และเมื่อจบ **Phase 4 (`v3.0.0`)** เอนจินแบบ Modular ที่มีสมรรถนะ `< 5 ms/tick` และ Save/Load `< 3 MB` จะพร้อมเต็มที่สำหรับการขยายระบบโลกมีชีวิตยุคใหม่ใน Wave 7 อย่างยั่งยืน
