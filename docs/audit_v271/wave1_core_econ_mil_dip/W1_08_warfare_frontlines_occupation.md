# รายงานการตรวจสอบระบบ Warfare 2.0, แนวรบ, การรบ, การยึดครอง และกองบัญชาการกองกำลังผสม (Auditor W1-08)
**เป้าหมาย:** World 2026 v2.7.1 | **วันที่ตรวจสอบ:** 2026-12-10 (Read-Only Audit)
**สรุปข้อค้นพบ:** 14 รายการ (**P0:** 3 | **P1:** 5 | **P2:** 4 | **P3:** 2) | **Verified Clean:** ไม่พบ Self-Occupation (`occupierId === ownerId`)

## รายละเอียดประเด็นที่พบ (Verified Findings)

### `W1-08-01` — ยอดสูญเสียทหาร/ยุทโธปกรณ์ในสมรภูมิไม่หักออกจากกำลังพล-คลังอาวุธ-ประชากร-GDP จริง ทำให้สงครามยืดเยื้อ
- **Severity:** `P0` | **Category:** Casualties / Manpower / Equipment / GDP Desync
- **Location:** `src/engine.js:5650-5685` (`executeTacticalBattle`), `7157-7177`, `3658-3710`
- **Evidence & Root Cause:** `executeTacticalBattle` หักเฉพาะ `ammo`/`fuel` ไม่เคยหัก `kia/missing/captured` จาก `camp.troops`/`army.troops`/`unit.personnel`/`city.popM` และไม่หักรถถัง/เครื่องบินที่พังออกจาก `camp.equipment` (หักเฉพาะหมุด `fieldArmies` ซึ่งฟื้น `+40` ทุก 5 ticks)
- **Domino Impact:** กองทัพเสียรถถังหลายร้อยคันในข่าวแต่พลังรบจริงเท่าเดิม ทำให้ `powerLoss` ใน `evaluateWarCapitulations` แทบไม่ถึงเกณฑ์ สงครามยืดเยื้อเป็นปีๆ
- **Recommended Fix:** หักกำลังพลและยุทโธปกรณ์จริงจาก `camp`/`unit`/`army` และสร้างความเสียหายต่อ `city.infrastructure/economy/popM` + `st.gdpB` ตามความรุนแรงสมรภูมิ

### `W1-08-02` — ระบบ Coalition Theater Command เป็น Dead Code (`combatMultiplier`, `theaterDoctrine`) และอ่านคีย์ผิด (`pot.totalTroops` = `undefined`)
- **Severity:** `P0` | **Category:** Coalition Theater Command Logic / Dead Code
- **Location:** `src/engine.js:13884-13975`, `3708`, `14004-14018`, `5646`
- **Evidence & Root Cause:** (1) `cmdObj.combatMultiplier` ไม่ถูกใช้ใน `executeTacticalBattle`/`ensureWarMultiFronts`; (2) อ่าน `pot.totalTroops` (คีย์จริงคือ `pot.troops`) ทำให้ทุกรัฐใช้ fallback `35,000` เท่ากันหมด; (3) `allyBonusA/D` ถูกบวก **หลัง** คำนวณ `fr.controlPct += shift` แล้วโดนรีเซ็ตทิ้งรอบถัดไป
- **Domino Impact:** กองกำลังผสมและหลักนิยมยุทธบริเวณไม่มีผลต่อสมรภูมิจริง
- **Recommended Fix:** แก้ `pot.totalTroops` → `pot.troops` และส่ง `allyBonus` + `combatMultiplier` เข้าสูตร `forceRatio` ใน `executeTacticalBattle` และ `ensureWarMultiFronts`

### `W1-08-03` — ขาดการตรวจสอบภูมิศาสตร์ในสงครามและแนวรบ รัฐไร้ทะเลคนละซีกโลกรบรถถังและยึดเมืองข้ามมหาสมุทรได้
- **Severity:** `P0` | **Category:** Impossible Geography in Wars, Fronts & Battles
- **Location:** `src/engine.js:7505-7512`, `3719-3779`, `5614-5741`, `7136-7145`, `7180-7210`
- **Evidence & Root Cause:** ไม่ตรวจพรมแดนติดกัน, landlocked, หรือขีดความสามารถยกพลขึ้นบก/ทางผ่านพันธมิตร สร้าง `land_primary` เสมอ และ `fieldArmies` เดินเส้นตรงผ่ามหาสมุทร/รัฐเป็นกลาง
- **Domino Impact:** รัฐไร้ทะเลบุกยึดเมืองข้ามทวีปเกิด Enclave ประหลาดบนแผนที่
- **Recommended Fix:** เพิ่ม `canProjectGroundForce(world, A, B)` และจำกัดแนวรบเป็น `air_theater`/`missile_standoff` เมื่อไม่มีทางบกหรือขีดความสามารถยกพลขึ้นบก

### `W1-08-04` — UI Read (`resolveEntity('war:...')` / `'theater:...'`) แก้ไข `fr.controlPct` จริงขณะเกม Pause
- **Severity:** `P1` | **Category:** Side-Effect / Determinism Break
- **Location:** `src/engine.js:3780-3807`, `4855-4871`, `14890-14896`, `14060`, `14082`
- **Evidence & Root Cause:** `ensureWarMultiFronts` บวก `fr.controlPct += shift` ทุกครั้งที่ถูกเรียกโดยไม่ตรวจ `lastUpdatedTick` ทำให้คลิกดูหน้าสงครามซ้ำๆ แนวรบขยับเองแม้เกมหยุดเวลา
- **Recommended Fix:** แยกการสร้างโครงสร้าง read-safe ออกจากการขยับแนวรบประจำ tick (`_lastControlTick`)

### `W1-08-05` — นายพลที่เสียชีวิต/เกษียณ/ฝ่ายศัตรูยังค้างในตำแหน่งผู้บัญชาการกองกำลังผสมและแนวรบ
- **Severity:** `P1` | **Category:** Ghost Commander
- **Location:** `src/engine.js:13913-13924`, `13986-14002`, `11541-11557`, `11604-11613`
- **Evidence & Root Cause:** ไม่เช็ก `npc.alive && !npc.retired` และไม่เช็ก `participatingStates` ใน `appointSupremeTheaterCommanderV210`
- **Recommended Fix:** เพิ่ม guard `npc && npc.alive !== false && !npc.retired` ทุกจุดและซิงก์ใน `handleNPCSuccession`

### `W1-08-06` — รัฐที่เป็นกลาง/ถอนตัวจากพันธมิตร/ลี้ภัยติดค้างใน Coalition ถาวร
- **Severity:** `P1` | **Category:** Coalition State Integrity
- **Location:** `src/engine.js:13873-13876`, `13884-13915`
- **Evidence & Root Cause:** รวม `existing.participatingStates` กลับเข้าไปเสมอโดยไม่คัดออกเมื่อถอนตัวหรือ `isExiled`
- **Recommended Fix:** กรอง `!isExiled` และสถานะความสัมพันธ์ไม่เป็นศัตรู (`score >= 50`) พร้อมลบออกจาก `memberContributions`

### `W1-08-07` — เมืองถูกยึดครองค้างสถานะ `isOccupied` หลังทำ White Peace / Vassal / V230 Peace (จำกัดคืนสูงสุด 2 เมือง)
- **Severity:** `P1` | **Category:** Occupation Limbo on Peace Treaties
- **Location:** `src/engine.js:6947-6968`, `6981-6990`, `7031-7034`, `11907-11920`, `17016-17038`, `6467-6475`
- **Evidence & Root Cause:** `endWarPeace` ไม่คืนเมืองตอน `WHITE_PEACE`/`VASSAL`; `buildInitialClausesForSummitV230` ตัด `.slice(0, 2)` ทิ้งเมืองส่วนเกินค้างยึดครองถาวร; `runOccupationTick` ตอน `assimilation >= 100` ลืมเรียก `syncCityIndex(world)`
- **Recommended Fix:** คืนเมืองหรือระบุผนวกชัดเจนใน `endWarPeace`, ตัด `.slice(0, 2)` ออกในซัมมิต และเรียก `syncCityIndex(world)` ทันทีเมื่อหลอมรวมครบ 100%

### `W1-08-08` — `CEASEFIRE` ของ V230 ลบ `fieldArmies` ของสงครามอื่นที่ไม่เกี่ยวข้องและไม่เคลียร์ `isFrontline`/`warExhaustion`
- **Severity:** `P1` | **Category:** Ceasefire Collateral Wipe
- **Location:** `src/engine.js:17327-17346`, `20676-20689`
- **Evidence & Root Cause:** เงื่อนไข `|| f.stateId === stA.id || f.stateId === stB.id` กวาดลบกองทัพสนามที่รบอยู่กับรัฐ C/D ทิ้งหมด
- **Recommended Fix:** ลบเฉพาะ `f.warId === activeWarCF.id` และเคลียร์ `isFrontline` เฉพาะเมืองแนวรบของสงครามนั้น

### `W1-08-09..14` — รายการระดับ P2–P3 เพิ่มเติม
- **W1-08-09 (`P2`):** `evaluateWarCapitulations` บล็อกรัฐบริวารไม่ให้ยอมจำนนและทำให้สงครามยืดเยื้อ
- **W1-08-10 (`P2`):** `setDiplomaticStatus` V230 บล็อกสงครามที่ 7 แบบเงียบหลัง `aiDeclareWar` ลงข่าวไปแล้ว + ลำดับ Wrapper ทำให้ Battle แรกเกิดก่อนตั้ง `startTick`
- **W1-08-11 (`P2`):** `recalculateUnitCombatPowerV200` หัก `readiness`/`mobility`/`morale` ซ้ำโดยไม่ฟื้นคืน
- **W1-08-12 (`P2`):** `aiChooseOccupationPolicy` มี Dead Ternary (`'BALANCED' : 'BALANCED'`) และรัฐงบน้อยติดล็อก `MARTIAL_LAW` ถาวร
- **W1-08-13 (`P3`):** `WAR_ESCALATION_LEVELS` ระดับ 5 (Total War) เข้าถึงไม่ได้จริง และ `WAR_OBJECTIVE_TYPES` ถูกเขียนทับโดย `WAR_OBJECTIVES_V200`
- **W1-08-14 (`P3`):** `world.theaterCommands` ไม่เคยถูกลบเมื่อสงครามจบ (Memory Leak & Ghost Entities)
