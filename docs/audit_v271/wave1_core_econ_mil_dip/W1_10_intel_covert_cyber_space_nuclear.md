# รายงานการตรวจสอบเชิงลึก (Read-Only Audit) — W1-10: Intelligence, Covert Ops, Cyber, Space, Info-Ops, Proxy Wars & Nuclear
**เป้าหมาย:** World 2026 v2.7.1 | **วันที่ตรวจสอบ:** 2026-12-10
**สรุปข้อค้นพบที่ยืนยันแล้ว:** 11 รายการ (**P0:** 0 | **P1:** 5 | **P2:** 5 | **P3:** 1)

## รายละเอียดข้อค้นพบ (Verified Findings)

### `W1-10-01` — Case-Sensitivity Bug `w.status !== 'ended'` (ตัวเล็ก) ไม่ตรงกับ `'Ended'` ทำให้อดีตคู่สงครามติด `atWarIds` ตลอดกาลใน v2.7.1
- **Severity:** `P1` | **Category:** v2.7.1 Autonomy / Logic Bug
- **Location:** `src/engine.js:40777-40783` (`runAutonomousFullAgencyCycleV271`), `6951` (`endWarPeace`)
- **Evidence & Root Cause:** `endWarPeace` ตั้ง `war.status = 'Ended'` แต่ v2.7.1 เช็ก `w.status !== 'ended'`
- **Domino Impact:** อดีตคู่สงครามเร่งไซเบอร์/ดาวเทียม/นิวเคลียร์แบบภาวะสงครามตลอดกาลและถูกตัดสิทธิ์รวมประเทศถาวร
- **Recommended Fix:** แก้ `L40779` เป็น `if (w && w.status === 'War')`

### `W1-10-02` — DEFCON ค้างที่ 2/3 ตลอดกาลหลังจบสงคราม, DEFCON 1/4 ไม่มีทางเกิด และค่า `defcon` เป็น Cosmetic 100%
- **Severity:** `P1` | **Category:** Nuclear / DEFCON Realism
- **Location:** `src/engine.js:4569`, `4590`, `4630-4636`
- **Evidence & Root Cause:** `L4634` ไม่เช็ก `w.status === 'War'` จึงค้างที่ 2/3 หลังจบสงคราม; ในยามสงบ `defcon` จากนิวเคลียร์ถูกเขียนทับกลับเป็น 5 ทุก 45 วัน; และไม่มีระบบใดอ่าน `st.nuclear.defcon` ไปใช้
- **Recommended Fix:** กรอง `w.status === 'War'`, เชื่อม DEFCON 1–5 กับ `escalationLevel`/`borderTension` และผูกผลกระทบต่อการระดมพล/การทูต

### `W1-10-03` — v2.7.1 ส่งพารามิเตอร์ผิด `'signals_intel'` แทน `'signals_intelligence'` ทำให้ SIGINT ตกกลับเป็น `reconnaissance` ทุกครั้ง
- **Severity:** `P1` | **Category:** v2.7.1 Parameter Mismatch
- **Location:** `src/engine.js:40857`, `10301`, `11635`
- **Recommended Fix:** แก้ `'signals_intel'` ที่ `L40857` เป็น `'signals_intelligence'`

### `W1-10-04` — ปฏิบัติการลับสายการเมืองโดน Discovery Fallout & Chronicle ซ้ำ 2 รอบเมื่อถูกจับ + Covert Sabotage รั่วชื่อผู้ทำแม้ไม่ถูกจับ
- **Severity:** `P1` | **Category:** Covert Ops / Fallout
- **Location:** `src/engine.js:11979-11982`, `11996-11998`, `12011-12023`, `11428-11441`, `9754-9755`
- **Evidence & Root Cause:** `executeCovertIntelOp` เรียก `executeForeignPoliticalInfluence` ซึ่งลงโทษทูต+Chronicle รอบที่ 1 แล้วกลับมาลงโทษซ้ำรอบที่ 2 (`score -36`, `borderTension +31`); ส่วน `sabotage` เรียก `executeLogisticsInterdiction` ซึ่งลงชื่อผู้ก่อการใน Chronicle สาธารณะเสมอ
- **Recommended Fix:** ส่ง `{ skipFallout: true }` ใน call ชั้นใน และเพิ่ม `{ silent: !detected, covert: true }` ให้ `executeLogisticsInterdiction`

### `W1-10-05` — Free Money Glitch `+$5B` ใน `advanceNuclearProgram` + ชื่อฟิลด์นิวเคลียร์ไม่ตรงกัน 3 แห่ง (`programProgress`/`progress`/`programStage`)
- **Severity:** `P1` | **Category:** Nuclear / Economy & Schema Mismatch
- **Location:** `src/engine.js:4559-4563`, `10913`, `21141`
- **Evidence & Root Cause:** ถ้างบ `< $55B` แจกเงินฉุกเฉิน `+$60B` แล้วหัก `$55B` ได้กำไร `+$5B` ฟรี; และ `L10913` อ่าน `nuclear.progress`, `L21141` อ่าน `nuclear.programStage` (เป็น `undefined` เสมอ เพราะคีย์จริงคือ `programProgress`)
- **Recommended Fix:** ลบ `treasuryB += 60` คืน `{ ok: false }` แทน, แก้ `L10913`/`L21141` เป็น `programProgress` และซิงก์ `st.sanctionedBy` กับ `nuc.sanctionedBy`

### `W1-10-06` — สงครามไซเบอร์โจมตีฟรีไร้ต้นทุน/Cooldown/ผลทูต, ไม่ใช้ `cyberPower` ในสูตรความเสียหาย และไม่กรอง `isExiled`
- **Severity:** `P2` | **Category:** Cyber Warfare Balance
- **Location:** `src/engine.js:4600-4622`, `40821-40833`
- **Recommended Fix:** เพิ่มต้นทุน, Cooldown 60–90 วัน, สูตรเทียบ `cyberPower` vs `counterIntelLevel`, โอกาสถูกจับ+ผลทูต และกรอง `!isExiled`

### `W1-10-07` — สงครามตัวแทนไร้ Cooldown/ผลทูต (ทั้งที่เปิดชื่อผู้หนุนชัด), ไม่ตรวจ `isExiled` และ `world.proxyOps` โตไร้ขีดจำกัด
- **Severity:** `P2` | **Category:** Proxy Warfare Balance & Memory Bound
- **Location:** `src/engine.js:4184-4245`
- **Recommended Fix:** เพิ่ม guard `isExiled`, Cooldown 180 วัน, โอกาสตรวจพบ+ผลทูต และจำกัด `world.proxyOps.length <= 50`

### `W1-10-08` — ข่าวกรองทางทหารไม่มี guard กันสอดแนมตัวเอง, ถูกจับแต่ไร้ผลทูต และ `intelligence`/`communications` ไม่ถูกรวมใน `overallScore`
- **Severity:** `P2` | **Category:** Military Intel / Readiness
- **Location:** `src/engine.js:11631-11659`, `9716-9721`
- **Recommended Fix:** เพิ่ม `actorStateId === targetStateId` guard, หักคะแนนทูตเมื่อ `detected`, และรวม `intelligence`/`communications` ใน `overallScore`

### `W1-10-09` — ดาวเทียม `missileAccuracyBonusPct`/`navSatellites`/`commsSatellites` เป็น Cosmetic และไม่แยกผลตามชนิดดาวเทียม
- **Severity:** `P2` | **Category:** Space & Info-Ops Mechanics
- **Location:** `src/engine.js:9808-9847`, `40809-40819`
- **Recommended Fix:** ผูก `missileAccuracyBonusPct` กับการรบจริง, แยกผลตาม `satType`, จำกัดเพดานทุกชนิด และเชื่อม `diplomaticReputation` เข้ากับการทูต

### `W1-10-10` — `remainingDays` ของ `world.intelligenceOps` ไม่เคยลดลง ทำให้ปฏิบัติการลับค้าง `active: true` ตลอดกาล
- **Severity:** `P2` | **Category:** Covert Ops Lifecycle
- **Location:** `src/engine.js:11940-12040`
- **Recommended Fix:** เพิ่ม tick countdown ลด `remainingDays` และปิด `active = false` เมื่อหมดอายุ

### `W1-10-11` — `world.cyberOps` และ `rel.secretPact` เป็น Dead State ไม่มีระบบใดอ่านไปใช้
- **Severity:** `P3` | **Category:** Dead State / Cosmetic
- **Recommended Fix:** เชื่อม `secretPact` เข้ากับการแทรกแซงพันธมิตร/ข่าวกรอง และใช้ `cyberOps` ในรายงาน/Cooldown
