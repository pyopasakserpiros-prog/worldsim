# รายงานตรวจสอบโค้ดเชิงลึก (Audit Report) — W1-09: Diplomacy, Alliances, Summits, Treaties & State Unification
**เป้าหมาย:** World 2026 v2.7.1 | **วันที่ตรวจสอบ:** 2026-12-10 (Read-Only Audit)
**สรุปข้อค้นพบ:** 12 รายการ (**P0:** 2 | **P1:** 6 | **P2:** 3 | **P3:** 1)

## รายละเอียดข้อค้นพบ (Verified Findings)

### `W1-09-01` — `executeStateUnification` ทิ้ง Dangling `stateId` กว่า 15 ระบบ, ไม่เรียก `syncCityIndex`, และทำหัวรบนิวเคลียร์/อวกาศของ `stB` หายวับ
- **Severity:** `P0` | **Category:** State Unification / Dangling References & Data Loss
- **Location:** `src/engine.js:4457–4547` (`executeStateUnification`)
- **Evidence & Root Cause:** ทดสอบรันรวม `FR` เข้า `DE` พบว่า: (1) `DE.cities.length` ค้างที่ 9 ไม่ใช่ 18 เพราะไม่เรียก `syncCityIndex(world)` และไม่อัปเดต `originalOwnerId/currentOwnerId`; (2) หัวรบนิวเคลียร์ 290 ลูกของ `FR` หายวับ (`DE.nuclear.warheads === 0`) เช่นเดียวกับ `spaceProgram`/`researchPoints`/`strategicResources`; (3) ทิ้ง Dangling `stateId` ใน `armies`, `militaryUnits`, `ships`, `navies.FR`, `airForces.FR`, `fieldArmies`, `theaterCommands`, `battles`, `alliances`, `spyNetworks`, `intelligenceOps`, `summitV230`, `tradeWarV230`, `refugeeV230`, `reparations`, `proxyOps`, `cyberOps`, `dynasties` (34 จุด), `researchInstitutes`, `powerNetworks`, `partyV260` (coalitions/elections/funding/bans), `kinV250` (marriages/crises), `lifePathV270`, `entrepreneurV270`, `defectionV240`, `legislationV230`, `rivalries`/`tradePartners`/`sanctionedBy`/`vassalOf` ของรัฐอื่น และ `_summaryCache`/`_stateBuckets`
- **Domino Impact:** กองทัพ/เรือ/สถาบันวิจัยกลายเป็นของรัฐผี เมืองที่ผนวกล่องหนจากระบบเศรษฐกิจ/แนวรบ และสนธิสัญญา/คว่ำบาตรค้างเติ่ง
- **Recommended Fix:** สร้าง `migrateStateReferencesOnUnification(world, stA, stB)` ย้าย/รวมทุกคอลเลกชัน รวมหัวรบนิวเคลียร์/อวกาศ ล้าง `alliances`/อ้างอิงรัฐอื่น เรียก `syncCityIndex(world)` และล้างแคช

### `W1-09-02` — `setDiplomaticStatus` เขียนทับอ็อบเจกต์ `relations` ทำลายฟิลด์ Diplomacy 2.0 ทั้ง 9 มิติ + `executeDiplomaticAction20` เขียนลง Detached Object
- **Severity:** `P0` | **Category:** Diplomacy 2.0 / State Corruption
- **Location:** `src/engine.js:2868–2877` (`setDiplomaticStatus`), `11825–11940` (`executeDiplomaticAction20`)
- **Evidence & Root Cause:** `setDiplomaticStatus` สร้าง `{ status, score }` ทับอ็อบเจกต์เดิมทิ้งทุกฟิลด์ (`trust`, `tradeVolumeB`, `militaryCoop`, `borderTension`, `tier20` ฯลฯ) และไม่สร้างกลับคืนเพราะ `_dipIntelV200Ready === true`; และ `executeDiplomaticAction20` เก็บ ref `rel`/`rev` ไว้ก่อนเรียก `setDiplomaticStatus` ทำให้การแก้ค่าหลังจากนั้นเขียนลงอ็อบเจกต์ที่หลุดจาก world ไปแล้ว
- **Recommended Fix:** ใช้ `Object.assign` ทับเฉพาะ `status`/`score` บนอ็อบเจกต์เดิมพร้อม `syncDiplomaticTierV200` และ re-fetch `rel`/`rev` หลัง `setDiplomaticStatus`

### `W1-09-03` — รัฐคู่สงครามยังอยู่ในกลุ่มพันธมิตรเดียวกัน และผู้รุกรานส่งเงิน/ทหาร/อาวุธไปช่วยศัตรูตัวเองในกลุ่มเดียวกันได้
- **Severity:** `P1` | **Category:** Alliances & War Consistency
- **Location:** `src/engine.js:2884–2904`, `7505–7512`, `9171–9181`, `14693–14815`
- **Evidence & Root Cause:** `CN`/`IN` ใน BRICS+ หรือ `TH`/`MM` ใน ASEAN ทำสงครามกันแต่ไม่ถูกขับออก และ `executeAllianceConcreteAidV210` เลือก `topDonor` โดยไม่กรองคู่สงครามของ `rec` ออก
- **Recommended Fix:** ระงับ/ขับผู้รุกรานออกจากกลุ่มพันธมิตรเมื่อประกาศสงครามกับสมาชิก และกรองศัตรู (`War`/`Hostile`) ออกจาก `donors` ใน `executeAllianceConcreteAidV210`

### `W1-09-04` — Asymmetric Relations: 7 จุดแก้ความสัมพันธ์ฝั่งเดียว (`A->B` ไม่ซิงก์ `B->A`)
- **Severity:** `P1` | **Category:** Diplomacy 2.0 / Asymmetric Relations
- **Location:** `src/engine.js:12102–12107`, `11871–11874`, `11929–11936`, `20380`, `20398–20400`, `28983–28985`, `35550–35552`, `7064`
- **Evidence & Root Cause:** ทดสอบรัน 200 วันพบ `borderTension` ไม่สมมาตร 23 คู่, `trust` 23 คู่, `tier20` 14 คู่
- **Recommended Fix:** สร้าง helper กลาง `mutateBilateralRelation(world, aId, bId, deltaObj)` ซิงก์สองฝั่งพร้อม `syncDiplomaticTierV200` เสมอ

### `W1-09-05` — การยกระดับ `CEASEFIRE` เป็น `PEACE_TREATY` ล้มเหลว 100% ทุกครั้งแต่ลง Chronicle หลอกผู้เล่นว่าเปิดโต๊ะเจรจาแล้ว
- **Severity:** `P1` | **Category:** Summits & Treaties / Silent Failure
- **Location:** `src/engine.js:18018–18023`, `17158–17165`
- **Evidence & Root Cause:** ตอนเซ็น `CEASEFIRE` ลบสงครามออกจาก `world.wars` ไปแล้ว ทำให้ `startSummitV230(..., 'PEACE_TREATY', { forced: true })` ติด guard `!atWar` คืน `{ ok: false }` 100% แต่บรรทัด `18022` ไม่ตรวจ `res.ok` และลง Chronicle หลอก
- **Recommended Fix:** อนุญาต `PEACE_TREATY` เมื่อ `atWar || opts.forced || relStatus === 'Truce'` และตรวจ `if (res && res.ok)` ก่อนลง Chronicle

### `W1-09-06` — เก็บค่าปฏิกรรมสงครามซ้ำ 2 เท่า และไม่ยกเลิก `world.reparations` เมื่อสนธิสัญญาถูกฉีก (`BROKEN`)
- **Severity:** `P1` | **Category:** Treaties Enforcement
- **Location:** `src/engine.js:17425–17447`, `17923–17961`, `17996–18014`, `7038–7048`
- **Recommended Fix:** หักในระบบเดียวและผูก `treatyId` เพื่อลบออกจาก `world.reparations` ทันทีเมื่อสนธิสัญญา `BROKEN`

### `W1-09-07` — `CEASEFIRE` ลบ `fieldArmies` ของสงครามอื่นที่ไม่เกี่ยวข้องทั้งแผนที่
- **Severity:** `P1` | **Category:** Treaties / Collateral Military Wipe
- **Location:** `src/engine.js:17327–17345`
- **Recommended Fix:** ลบเฉพาะ `f.warId === activeWarCF.id`

### `W1-09-08` — ขาด Guardrails เชิงภูมิรัฐศาสตร์: คู่แค้น `CN`/`IN` (score 36) เปิด `SECURITY_PACT` ได้, ศัตรูที่รบกันเซ็น `alliance` ได้ทันที
- **Severity:** `P1` | **Category:** Geopolitical Realism
- **Location:** `src/engine.js:4457–4477`, `11899–11906`, `17181–17186`, `40962–40988`
- **Recommended Fix:** บังคับ `score >= 65`, ไม่เป็น `rivalries` และไม่คว่ำบาตรกันสำหรับ `SECURITY_PACT`; บล็อก `alliance`/`unification` กับศัตรู/รัฐลี้ภัย/ประเทศราช/ระบอบตรงข้ามสุดขั้ว
