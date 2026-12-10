# รายงานการตรวจสอบเชิงลึก รอบที่ 2 (Pass-2 Deep Forensic Re-Audit) — R2W2-07: เครือข่ายใต้ดิน การแบ่งแยกดินแดน ขบวนการ ประชามติ และการก่อการร้าย

- **รหัสผู้ตรวจ (Auditor ID):** `R2W2-07`
- **ขอบเขตการตรวจ:** `src/engine.js` ใน World 2026 `v2.7.1` (`/working_dir/c_e0709140ac013b10/world2026_dev/`, Read-Only — ไม่มีการแก้ไขไฟล์ใดๆ)
  - ระบบ V1/V2.x Occupation & Native Unrest (`runOccupationTick`, `runNativeUnrestTick`, `absorbRebelState`, `cleanupDuplicateRebelStates`, `findExistingRebelAt`, `mergeStates`, `triggerNPCFoundNewState`)
  - ระบบ V2.5.0 Underground, Separatism, Referendums, Terrorism & Security Posture (`27011–29190`, `29623–29658`)
  - ระบบเชื่อมโยง V2.6.0 Party ↔ Movement/Referendum/Underground/Terror/Alliance (`banPartyV260`, `applyLinkPartyMovementReferendumV260`, `applyLinkPartyUndergroundTerrorV260`, `applyLinkPartyAllianceV260`, และ wrappers `35901–35995`)
- **ฐานเทียบเพื่อหลีกเลี่ยงรายการซ้ำ:** ตรวจสอบ `W2_07_underground_separatism_referendums.md` (`W2-07-01` ถึง `W2-07-16`) ครบถ้วนแล้ว — รายงานฉบับนี้ประกอบด้วย **ข้อค้นพบใหม่ 100% ที่ไม่ซ้ำกับรอบที่ 1 จำนวน 12 รายการ**
- **วันที่ตรวจ:** 2026-12-10 (Read-Only Static Analysis + Empirical Node.js Probes 6 ชุด)
- **เลนส์หลักในการตรวจ:** **100% Organic & Natural Emergence**, **100% Strict Neutrality**, วงจรชีวิตเซลล์ใต้ดิน, ประสิทธิภาพการต่อต้านการก่อการร้าย/ปราบปราม, ความชอบธรรมและคูลดาวน์ประชามติ, และความอยู่รอดของรัฐเอกราชเกิดใหม่

---

## สรุปภาพรวม (Executive Summary)

| ระดับความรุนแรง | จำนวนข้อค้นพบใหม่ | ประเด็นหลัก (Key Themes) |
| :--- | :---: | :--- |
| **P0 (Critical)** | **2** | Organic Emergence Deadlock: เมืองปกติ (`!isOccupied`) มีค่า `c.resentment = 0` ตลอดกาล ทำให้ขบวนการแบ่งแยกดินแดนเกิดเองบนแผ่นดินดั้งเดิมไม่ได้เลย (0 รายใน 3 ปี แม้บังคับรัฐล่มสลาย); รหัส `ST_` วนซ้ำ `% 1000` โดยไม่ตรวจการชน ทำให้รัฐเอกราชใหม่เขียนทับรัฐเอกราชเดิมทิ้งทั้งรัฐ |
| **P1 (High)** | **6** | `atk.perpetratorMovementId` ไม่เคยถูกบันทึก ทำให้โยนบาปเหตุก่อการร้าย `UNKNOWN_EXTREMIST`/`FOREIGN_SPONSORED` ให้พรรค `SEPARATIST_FRONT` (แม้เป็นพรรครัฐบาล) และสั่งยุบพรรคผิดตัว; `findExistingRebelAt` บล็อกเอกราชข้ามชายแดนประเทศ + `cleanupDuplicateRebelStates` (`\|\| true`) ทำลายรัฐเอกราชที่ 2; `securityPostureV250`/`intelSuppression` ไม่มีผลลดโอกาสเกิดก่อการร้ายเลย (0% deterrence) และ `terrorThreatV250` ไม่ลดเมื่อ `posture < 70`; ประชามติชนกันเองในรัฐที่มีหลายขบวนการ + `CRACKDOWN` ที่ไม่เกี่ยวข้องปั่นโพลประชามติชาติ; รัฐเผด็จการประกาศประชามติเองถูกตีตรา `ILLEGAL` + ประชามติ `AUTONOMY` เถื่อนคนโหวต <50% ยังบังคับมอบอำนาจปกครองตนเอง; Fallback `count === 0` ใน V2.6.0 ละเมิด Strict Neutrality ปั๊ม `dissidentNetwork` ของ `'TH'` (`parties[0]`) ทุกเดือน |
| **P2 (Medium)** | **3** | เซลล์กบฏบนเมืองปกติ (`!isOccupied`) เป็น Zombie Counter ค้างถาวรหลัง `SUPPRESSED` (ไม่มีระบบอ่านหรือลดค่า); `CRACKDOWN` เกิด Boomerang + บั๊ก Falsy-Zero (`c.resentment \|\| 40`) ดีด `0 -> 43` ในคลิกเดียว; Dead-code wiring ใน V2.6.0 (`_allianceRefMultV260` และ `_wingBannedRiskAddV260` ถูกเขียนแต่ไม่เคยถูกอ่าน) |
| **P3 (Low)** | **1** | `mergeStates` ลืมโอนย้าย `hostageCrises` และ `sponsorId` ของรัฐที่ถูกยุบรวม |
| **รวมข้อค้นพบใหม่ทั้งหมด** | **12** | **ยืนยันครบทั้ง 12 รายการด้วยโค้ดจริงและผลการรัน Node.js Probes แบบ Read-Only** |

### ผลการตรวจสอบภาพรวมเรื่อง Scripted Spawns, Neutrality & Organic Emergence
- **Forced / Scripted Spawns:** ไม่พบการฮาร์ดโค้ดสร้างขบวนการแบ่งแยกดินแดน ประชามติ หรือเหตุก่อการร้ายล่วงหน้า ณ Tick 0 (`movements = 0`, `referendums = 0`, `attacks = 0`) — อย่างไรก็ตาม การเกิดขึ้นแบบออร์แกนิกบนเมืองปกติ **ถูกปิดตายโดยสิ้นเชิง** จากบั๊ก `R2W2-07-01` (`c.resentment === 0` ตลอดกาลบน `!isOccupied`)
- **Strict Neutrality:** พบการละเมิดใหม่ใน V2.6.0 (`R2W2-07-08`) ที่ fallback `count === 0` ปั๊ม `dissidentNetwork` ของรัฐลำดับแรก (`'TH'`) และความนิยมของพรรคแรกทุกเดือนแม้โลกสงบสุข
- **Post-Independence State Viability:** แม้รัฐเอกราชใหม่ `ST_885` สามารถอยู่รอดได้ในทางเทคนิคตลอด 720 ticks หากไม่มีเพื่อนบ้านมาทับพิกัด แต่มีจุดตายเชิงโครงสร้าง 2 จุดที่รอบแรกยังไม่พบ คือการถูกเขียนทับทั้งรัฐเมื่อ `world.nextId` วนครบ `% 1000` (`R2W2-07-02`) และการถูกบล็อก/ยุบทำลายข้ามชายแดนโดย `findExistingRebelAt` และ `cleanupDuplicateRebelStates` (`R2W2-07-04`)

---

## รายละเอียดข้อค้นพบใหม่ทั้งหมด (New Verified Findings)

### `R2W2-07-01` — Organic Emergence Deadlock: เมืองปกติ (`!isOccupied`) มีค่า `c.resentment = 0` ตลอดกาล ทำให้ขบวนการแบ่งแยกดินแดนไม่สามารถถือกำเนิดแบบออร์แกนิกบนดินแดนดั้งเดิมได้เลย

**ระดับความรุนแรง:** P0

- **ตำแหน่งโค้ด & ฟังก์ชันที่เกี่ยวข้อง:**
  - `src/engine.js:6129` (`ensureCityOccupationFields`)
  - `src/engine.js:6428`, `src/engine.js:6465` (`runOccupationTick`)
  - `src/engine.js:6509-6520` (`runNativeUnrestTick`)
  - `src/engine.js:28066-28085` (`runMovementCycleV250`)
- **หลักฐานจากการทดสอบ Node.js (Read-Only Probe 1):**
  ```text
  Tick 0 non-capital native cities: 414, max resentment=0, autonomy>=60 count=132
  After 1080 ticks (3 yrs): total movements spawned=1 (native=0, occupied=1)
  Collapsed FR (stab=5, app=5, unrest=100, aut=95) after 360 ticks: max native resentment=0, FR movements=0
  ```
- **สาเหตุรากเหง้า (Root Cause):**
  1. `ensureCityOccupationFields` (`line 6129`) กำหนดค่าเริ่มต้น `city.resentment = city.isOccupied ? 20 : 0;` ทำให้เมืองดั้งเดิม (`!isOccupied`) ทั้ง 414 เมืองทั่วโลกเริ่มต้นด้วย `c.resentment = 0`
  2. ใน `runMovementCycleV250` (`lines 28067, 28084`) เงื่อนไขบังคับในการถือกำเนิดขบวนการแบ่งแยกดินแดนคือ:
     ```js
     const aut = city.regionalPolitics?.regionalParliament?.autonomyDemandPct ?? 0;
     const res = city.resentment ?? 0;
     if (aut < 60 || res < 45) continue;
     ```
  3. แต่เมื่อสแกนทุกจุดที่แก้ค่า `.resentment` ใน `src/engine.js` ทั้ง 41,565 บรรทัด พบว่ามีเพียงระบบเมืองถูกยึดครอง (`captureCity`, `resolveCityRiot`, `runOccupationTick` ซึ่งมี `if (!c.isOccupied) continue;`, `handleTotalConquest`, `transferCityV230`, `spawnTerrorAttackV250` เฉพาะ `targetCity.isOccupied`) และ `CRACKDOWN` บนขบวนการที่ *มีอยู่แล้ว* เท่านั้นที่เพิ่ม `c.resentment` ได้ — ส่วน `runNativeUnrestTick` (`lines 6509-6520`) อัปเดตเฉพาะ `c.unrest` และ `c.sustainedUnrestTicks` **ไม่เคยเพิ่ม `c.resentment` เลย**
  4. ส่งผลให้แม้รัฐหนึ่งจะล่มสลายสมบูรณ์ (`stability = 5`, `approval = 5`, `unrest = 100`, `autonomyDemandPct = 95`) ตลอด 1 ปีเต็ม ค่า `c.resentment` ของเมืองปกติยังคงเป็น `0` และไม่มีขบวนการแบ่งแยกดินแดนเกิดขึ้นแม้แต่ขบวนการเดียว
- **ผลกระทบแบบโดมิโน:** ขัดหลัก **100% Organic Emergence** โดยตรง — ระบบขบวนการแบ่งแยกดินแดน V2.5.0 ทั้งระบบไม่สามารถเกิดเองตามธรรมชาติบนดินแดนดั้งเดิมของ 60 ประเทศได้เลย (เกิดได้เฉพาะเมืองที่เคยผ่านสงครามและถูกยึดครองเท่านั้น)
- **แนวทางแก้ไข (Fix Recommendation):**
  1. เพิ่มพลวัต `c.resentment` แบบออร์แกนิกใน `runNativeUnrestTick` สำหรับเมืองปกติที่ไม่ใช่เมืองหลวง โดยคำนวณจาก `c.unrest`, `st.politicalPressures.regionalDissatisfaction`, `c.regionalPolitics.regionalParliament.autonomyDemandPct`, และ `st.underground.intelSuppression` (เช่น เมื่อ `c.unrest > 45` หรือ `regionalDissatisfaction > 50` ให้ `c.resentment` ค่อยๆ เคลื่อนเข้าหาค่าเป้าหมาย และลดลงเมื่อเสถียรภาพ/ความนิยมสูง)
  2. หรือใน `runMovementCycleV250` ให้ใช้คะแนนความคับข้องใจรวม `effectiveRes = Math.max(c.resentment ?? 0, (c.unrest ?? 0) * 0.75 + (st.politicalPressures?.regionalDissatisfaction ?? 0) * 0.35)` สำหรับเมือง `!c.isOccupied`

---

### `R2W2-07-02` — รหัส `ST_` วนซ้ำ `% 1000` โดยไม่ตรวจการชน ทำให้รัฐเอกราชใหม่เขียนทับรัฐเอกราชเดิมทิ้งทั้งรัฐ

**ระดับความรุนแรง:** P0

- **ตำแหน่งโค้ด & ฟังก์ชันที่เกี่ยวข้อง:**
  - `src/engine.js:3469`, `src/engine.js:3515` (`triggerNPCFoundNewState`)
  - `src/engine.js:27498` (`executeClusterIndependenceV250`)
- **หลักฐานจากการทดสอบ Node.js (Read-Only Probe 6C):**
  ```text
  First independent state: ST_885 (สาธารณรัฐอิสระMarseille (Free Republic of Marseille))
  Second independent state: ST_885 (สาธารณรัฐอิสระBarcelona (Free Republic of Barcelona))
  world.states[ST_885].name is now: สาธารณรัฐอิสระBarcelona (Free Republic of Barcelona) (OVERWRITTEN=true)
  ```
- **สาเหตุรากเหง้า (Root Cause):**
  ใน `triggerNPCFoundNewState` (`line 3469`):
  ```js
  const newStateId = 'ST_' + (++world.nextId % 1000);
  ...
  world.states[newStateId] = newState;
  ```
  ตัวแปร `world.nextId` ถูกใช้ร่วมกันทั่วทั้งเอนจิน (สร้าง NPC, ขบวนลำเลียง, ProxyOp ฯลฯ) และเพิ่มขึ้นมากกว่า 1,000 หน่วยภายในเวลาไม่กี่ปีของเกม เมื่อเศษจากการหารด้วย `1000` วนกลับมาตรงกับรหัส `ST_xxx` ของรัฐเอกราชที่ยังมีชีวิตอยู่ โค้ดไม่ได้ตรวจ `while (world.states[newStateId])` จึงเขียนทับอ็อบเจกต์ใน `world.states[newStateId]` ทันที
- **ผลกระทบแบบโดมิโน:** รัฐเอกราชเดิมหายสาบสูญในทันทีโดยเมืองเก่าและกองทัพเก่ายังถือ `stateId = 'ST_885'` กลายเป็นทรัพย์สินของรัฐเอกราชใหม่ที่อยู่คนละประเทศ/ทวีป (เช่น เมือง Marseille ของฝรั่งเศสกลายเป็นดินแดนของสาธารณรัฐ Barcelona!) และทำลายดัชนีการทูต/หนี้สาธารณะ/พรรคการเมืองทั้งหมด
- **แนวทางแก้ไข (Fix Recommendation):**
  เลิกใช้ `% 1000` แล้วใช้รหัสเพิ่มค่าไม่ซ้ำพร้อมลูปกันชน:
  ```js
  let newStateId = 'ST_' + (++world.nextId);
  while (world.states[newStateId]) newStateId = 'ST_' + (++world.nextId);
  ```

---

### `R2W2-07-03` — `atk.perpetratorMovementId` ไม่เคยถูกบันทึกใน `spawnTerrorAttackV250` ทำให้ `applyLinkPartyUndergroundTerrorV260` โยนบาปเหตุก่อการร้ายให้พรรค `SEPARATIST_FRONT` (แม้เป็นพรรครัฐบาล) และสั่งยุบพรรคผิดตัว

**ระดับความรุนแรง:** P1

- **ตำแหน่งโค้ด & ฟังก์ชันที่เกี่ยวข้อง:**
  - `src/engine.js:28765-28770` (`rollTerrorPerpetratorV250`)
  - `src/engine.js:28890-28905` (`spawnTerrorAttackV250`)
  - `src/engine.js:34300-34335` (`applyLinkPartyUndergroundTerrorV260`)
- **หลักฐานจากการทดสอบ Node.js (Read-Only Probe 2):**
  ```text
  Spawned UNKNOWN_EXTREMIST attack in DE: atk.perpetratorMovementId=undefined
  DE SEPARATIST_FRONT party (พรรคสังคมประชาธิปไตยไอบีเรีย, status=RULING) scandalLoad: 0 -> 12
  ```
- **สาเหตุรากเหง้า (Root Cause):**
  1. `rollTerrorPerpetratorV250` (`line 28768`) คืนค่า `movementId: mov ? mov.id : null` แต่เมื่อ `spawnTerrorAttackV250` สร้างอ็อบเจกต์ `atk` (`lines 28890-28905`) กลับ **ทิ้งฟิลด์ `perp.movementId`** และไม่เคยกำหนด `atk.perpetratorMovementId`
  2. ต่อมา `applyLinkPartyUndergroundTerrorV260` (`lines 34308-34311`) อ่าน:
     ```js
     const mov = atk.perpetratorMovementId && (world.undergroundV250.movements || []).find((m) => m.id === atk.perpetratorMovementId);
     const wing = (mov && mov.partyWingIdV260 && world.partyV260.parties[mov.partyWingIdV260]) ||
       parties.find((p) => p.stateId === atk.stateId && (p.archetype === 'SEPARATIST_FRONT' || (mov && (p.links?.movementIds || []).includes(mov.id))));
     ```
     - เนื่องจาก `atk.perpetratorMovementId` เป็น `undefined` เสมอ ตัวแปร `mov` จึงเป็น `undefined` 100% ของเหตุก่อการร้ายทั้งหมด
     - ซ้ำร้ายโค้ด **ไม่ตรวจ `atk.perpetratorType === 'ARMED_MOVEMENT'`** ทำให้แม้ผู้ก่อเหตุจะเป็น `'UNKNOWN_EXTREMIST'` หรือ `'FOREIGN_SPONSORED'` หากในประเทศนั้นมีพรรค `archetype === 'SEPARATIST_FRONT'` (แม้เป็นพรรครัฐบาล `status === 'RULING'` และไม่ได้เชื่อมโยงกับขบวนการติดอาวุธใดๆ) พรรคนั้นจะถูกกล่าวหาว่ามีปีกติดอาวุธ โดน `scandalLoad +12` ลงข่าว `ARMED_WING_LINK` และถูกทอยลูกเต๋ายุบพรรค `banPartyV260` (`p >= 0.35`) ทันที!
- **ผลกระทบแบบโดมิโน:** ทำลายความสมเหตุสมผลของระบบเชื่อมโยงพรรค-ก่อการร้าย V2.6.0 โดยสิ้นเชิง ขบวนการติดอาวุธที่ก่อเหตุจริงไม่เคยส่งผลถึงพรรคปีกการเมืองของตน (ถ้าพรรคนั้นไม่ใช่ `SEPARATIST_FRONT`) ในขณะที่พรรค `SEPARATIST_FRONT` ถูกยุบพรรคจากเหตุระเบิดของต่างชาติหรือกลุ่มไม่ทราบฝ่าย
- **แนวทางแก้ไข (Fix Recommendation):**
  1. ใน `spawnTerrorAttackV250` (`line 28901`) เพิ่มฟิลด์ `perpetratorMovementId: perp.movementId || null,` ลงในอ็อบเจกต์ `atk`
  2. ใน `applyLinkPartyUndergroundTerrorV260` (`line 34308`) เพิ่ม guard `if (atk.perpetratorType !== 'ARMED_MOVEMENT' || !atk.perpetratorMovementId) return;` ก่อนเชื่อมโยงไปยัง `wing` และบังคับให้เชื่อมเฉพาะพรรคที่ `mov.partyWingIdV260 === p.id` หรือ `p.links.movementIds.includes(mov.id)` เท่านั้น

---

### `R2W2-07-04` — รัฐเอกราชใหม่ถูกบล็อกข้ามชายแดนประเทศโดย `findExistingRebelAt` และถูกยุบทำลายโดย `cleanupDuplicateRebelStates` (`|| true`) + `absorbRebelState` ทิ้งข้อมูลค้างใน `undergroundV250`

**ระดับความรุนแรง:** P1

- **ตำแหน่งโค้ด & ฟังก์ชันที่เกี่ยวข้อง:**
  - `src/engine.js:6525-6595` (`absorbRebelState`)
  - `src/engine.js:6597-6618` (`cleanupDuplicateRebelStates`, บรรทัด `6613`)
  - `src/engine.js:6629-6640` (`findExistingRebelAt`)
  - `src/engine.js:7261-7266` (`triggerNPCFoundNewState` wrapper)
- **หลักฐานจากการทดสอบ Node.js (Read-Only Probe 6D):**
  ```text
  Pair: CITY_TH_CNX (ST_885) & CITY_MM_MLM (MM), dist=13.0
  rD1.ok=true (ST_885, treas=31), rD2.ok=false (undefined, reason=มีรัฐกบฏ "สาธารณรัฐอิสระเชียงใหม่" ปักหลักอยู่ที่เมืองนี้แล้ว จึงเสริมกำลังฝ่ายเดิมแทนการตั้งรัฐซ้ำ)
  ```
- **สาเหตุรากเหง้า (Root Cause):**
  1. `findExistingRebelAt` (`lines 6633-6638`) ค้นหารัฐ `ST_*` ที่อยู่ห่างจากเมืองเป้าหมาย `< 15` หน่วยแผนที่ โดย **ไม่ตรวจว่า `s.parentStateId === city.stateId`** ส่งผลให้เมื่อเชียงใหม่ (`TH`) แยกตัวเป็น `ST_885` แล้ว เมืองเมาะลำไย (`CITY_MM_MLM` ของเมียนมา `MM` ซึ่งอยู่ห่างเพียง 13 หน่วยข้ามชายแดน) ถูกบล็อกไม่ให้แยกตัวได้ตลอดกาล แถมโค้ดที่ `line 7264` ยังไปเพิ่ม `stability +1` ให้ "สาธารณรัฐอิสระเชียงใหม่" แทน!
  2. ใน `cleanupDuplicateRebelStates` (`lines 6600-6617`) โค้ดจับกลุ่มรัฐ `ST_*` ทุกแห่งในกริด `15×15` เดียวกันแล้วสั่งยุบทำลายรัฐที่สองทิ้งอย่างไม่มีเงื่อนไขด้วยโค้ด:
     ```js
     if ((dup.treasuryB || 0) < 1.0 || true) {
       absorbRebelState(world, dup.id, keeper.id, 'ยุบรวมรัฐกบฏซ้ำซ้อนในพิกัดเดียวกัน');
     ```
     เงื่อนไข `|| true` ทำให้แม้รัฐเอกราชเกิดใหม่ 2 รัฐจะมีคลังหลายร้อยพันล้านและมาจากคนละประเทศ/คนละขบวนการ ก็จะถูกยุบรวมกันทิ้งทันทีในรอบ GC!
  3. เมื่อ `absorbRebelState` (`lines 6525-6595`) ลบ `world.states[stId]` ทิ้ง โค้ดไม่ได้ล้างข้อมูลอ้างอิงใน `world.undergroundV250` (`movements`, `referendums`, `hostageCrises`), `world.partyV260.parties`, และ `world.kinV250.houses`
- **ผลกระทบแบบโดมิโน:** ในภูมิภาคที่มีเมืองหนาแน่น (ยุโรป เอเชียตะวันออกเฉียงใต้ ตะวันออกกลาง) การเกิดรัฐเอกราชใหม่ 1 รัฐจะปิดตายการแยกตัวของภูมิภาคข้างเคียงในประเทศเพื่อนบ้านทั้งหมด และรัฐเอกราชที่เกิดขึ้นใกล้กันจะถูก GC ทำลายทิ้งอย่างไม่เป็นธรรม
- **แนวทางแก้ไข (Fix Recommendation):**
  1. ใน `findExistingRebelAt` ให้ตรวจเฉพาะรัฐที่มี `s.parentStateId === city.stateId` และใช้ระยะตรวจจับที่แคบลง (เช่น `< 4` หน่วยหรือเฉพาะเมืองเดียวกัน) เมื่อเรียกจาก V2.5.0
  2. ใน `cleanupDuplicateRebelStates` ลบ `|| true` ออก และยุบรวมเฉพาะรัฐกบฏที่ `parentStateId` เดียวกัน + ไร้เมืองหรือล้มละลาย (`treasuryB < 1.0 && cities.length === 0`) เท่านั้น
  3. เพิ่มการทำความสะอาด `world.undergroundV250` (`movements`, `referendums`, `hostageCrises`) และ `world.partyV260` ใน `absorbRebelState`

---

### `R2W2-07-05` — ระบบต่อต้านการก่อการร้ายล้มเหลวเชิงโครงสร้าง: `securityPostureV250` และ `intelSuppression` ลดโอกาสเกิดเหตุก่อการร้ายได้ 0% และ `terrorThreatV250` ไม่เคยลดลงเมื่อ `posture < 70`

**ระดับความรุนแรง:** P1

- **ตำแหน่งโค้ด & ฟังก์ชันที่เกี่ยวข้อง:**
  - `src/engine.js:28865-28868` (`spawnTerrorAttackV250`)
  - `src/engine.js:29119-29155` (`runMonthlySecurityPostureCycleV250`)
  - `src/engine.js:29177-29188` (`runTerrorCycleV250`)
- **หลักฐานจากการทดสอบ Node.js (Read-Only Probes 3B & 6A):**
  ```text
  [Probe 6A] 200 seeds @ terrorThreat=80:
    attacks with posture=0/intelSupp=0: 97 | posture=100/intelSupp=100: 97
  [Probe 3B] After 12 months security posture cycle:
    FR (posture 65): terrorThreat 60 -> 60, posture 65 -> 53
    DE (posture 85): terrorThreat 60 -> 41.63, posture 85 -> 73, regionalDissatisfaction 18 -> 39.6
  ```
- **สาเหตุรากเหง้า (Root Cause):**
  1. **Zero Deterrence ใน `runTerrorCycleV250` (`lines 29178-29187`):** สูตรโอกาสเกิดเหตุก่อการร้ายคือ `p = (threat / 100) * 0.06` (คูณ `2.0` ถ้ามีขบวนการติดอาวุธ และ `1.5` ถ้าอยู่ในสงคราม/ยึดครอง) โดย **ไม่ได้นำ `st.securityPostureV250` หรือ `st.underground.intelSuppression` มาหักลบหรือลดทอนเลย** รัฐที่มีระบบความมั่นคงเต็ม 100 จึงโดนโจมตีถี่เท่ากับรัฐที่ความมั่นคงเป็น 0 เป๊ะ (97 vs 97 ครั้งใน 200 seeds)
  2. **Ratchet ที่ไม่มีวันคลายเมื่อ `posture < 70` (`lines 29120-29154`):** ใน `runMonthlySecurityPostureCycleV250` ค่า `st.terrorThreatV250` จะลดลงเฉพาะเมื่อ `posture >= 70` เท่านั้น หาก `posture` อยู่ที่ `0–69` (เช่น `65`) ค่า `terrorThreatV250` จะ **ค้างนิ่งไม่ลดลงเลยตลอดกาล** แม้ประเทศจะสงบสุข 10 ปี (และทุกครั้งที่เกิดเหตุโจมตี `terrorThreatV250` จะบวกขึ้นอีก `+6` ที่ `line 28865`)
  3. **การลงโทษ `regionalDissatisfaction` ที่โตตามจำนวนเมือง (`lines 29124-29134`):** เมื่อ `posture >= 70` โค้ดบวก `regionalDissatisfaction += 0.3 * movCitiesCount` ทุกเดือน ประเทศขนาดใหญ่ที่มี 6–10 เมืองจะโดนบวก `+1.8` ถึง `+3.0`/เดือน (ใน Probe 3B `DE` พุ่งจาก `18 -> 39.6` ในปีเดียว) โดยไม่ลดทอนหรือปรับตามสัดส่วนจำนวนเมือง
- **ผลกระทบแบบโดมิโน:** มาตรการต่อต้านการก่อการร้ายในระดับปกติ (`posture 40–69`) ไม่มีประสิทธิภาพเลยแม้แต่น้อย ขณะที่ระดับสูง (`posture >= 70`) ทำลายความพึงพอใจภูมิภาคของประเทศใหญ่เร็วผิดสัดส่วนจนวนกลับไปสร้างวงจรก่อการร้ายใหม่
- **แนวทางแก้ไข (Fix Recommendation):**
  1. ใน `runTerrorCycleV250` นำ `securityPostureV250` และ `intelSuppression` มาลดโอกาสเกิดเหตุ เช่น `const deterrence = 1 - clamp((st.securityPostureV250 || 40) * 0.004 + (st.underground?.intelSuppression || 20) * 0.002, 0, 0.55); p *= deterrence;`
  2. ใน `runMonthlySecurityPostureCycleV250` เพิ่ม natural decay ของ `terrorThreatV250` เมื่อประเทศสงบสุขและไม่มีขบวนการติดอาวุธแม้ `posture < 70` (เช่น `-0.5/เดือน` เข้าหาค่าฐาน `computeDefaultTerrorThreatV250`)
  3. ปรับสูตร `regionalDissatisfaction` ตอน `posture >= 70` ให้ใช้สัดส่วนเมือง (`movCitiesCount / totalCities`) หรือ cap ที่ `+0.8/เดือน` แทนการคูณจำนวนเมืองตรงๆ

---

### `R2W2-07-06` — ประชามติชนกันเองเมื่อรัฐมีหลายขบวนการ (`find(m => m.stateId === st.id)`) และ `CRACKDOWN` ของขบวนการที่ไม่เกี่ยวข้องปั่นโพลประชามติระดับชาติ

**ระดับความรุนแรง:** P1

- **ตำแหน่งโค้ด & ฟังก์ชันที่เกี่ยวข้อง:**
  - `src/engine.js:28142` (`initialYesPctV250`)
  - `src/engine.js:28196` (`callReferendumV250`)
  - `src/engine.js:28286` (`applyReferendumAftermathV250`)
  - `src/engine.js:28495`, `src/engine.js:28505-28509` (`stepActiveReferendumsV250`)
- **หลักฐานจากการทดสอบ Node.js (Read-Only Probes 4C & 4D):**
  ```text
  [Probe 4C] FR CONSTITUTIONAL_REFORM with unrelated CRACKDOWN mov:
    yesPct 45 -> 54.5 (polls: 45, 46.9, 48.8, 50.7, 52.6, 54.5)
  [Probe 4D] Multi-movement collision:
    refB was for cityB=CITY_FR_TLS (movB=MOV_3), but movA.phase=INDEPENDENT (newStateId=ST_885),
    movB.phase=MOBILIZED, cityA.stateId=ST_885, cityB.stateId=FR
  ```
- **สาเหตุรากเหง้า (Root Cause):**
  1. **Multi-Movement Collision:** อ็อบเจกต์ `ref` ไม่เก็บ `movementId` แต่ทั้ง 4 ฟังก์ชัน (`initialYesPctV250`, `callReferendumV250`, `applyReferendumAftermathV250`, `stepActiveReferendumsV250`) ใช้วิธี `(world.undergroundV250.movements || []).find((m) => m.stateId === st.id)` ซึ่งหยิบ **ขบวนการแรกสุดของรัฐเสมอ** ไม่ว่าประชามติจะจัดขึ้นในเมืองของขบวนการที่สองก็ตาม ทำให้เมื่อขบวนการ B (`CITY_FR_TLS`) ชนะประชามติเอกราช `applyReferendumAftermathV250` กลับส่ง `movA` เข้า `executeClusterIndependenceV250` แล้วแยกเมือง `CITY_FR_MRS` ออกเป็นรัฐเอกราชแทน!
  2. **Cross-Talk ของ `CRACKDOWN` สู่ประชามติชาติ + Positive-Mean Noise Bias:** ใน `stepActiveReferendumsV250` (`line 28508`):
     ```js
     const swing = (rng.next() * 4.5 - 2.0) + (movStr - 50) * 0.02 - (govCounter ? 1.5 : 0) + (isCrackdown ? 3.0 : 0);
     ```
     - โค้ดไม่ตรวจว่า `ref.typeId` เป็น `AUTONOMY`/`INDEPENDENCE` หรือไม่ ทำให้เมื่อรัฐมีการปราบปรามขบวนการภูมิภาค (`CRACKDOWN`) อยู่ ประชามติระดับชาติของรัฐบาลกลาง (`CONSTITUTIONAL_REFORM` / `ALLIANCE_MEMBERSHIP`) กลับได้โบนัส `+3.0%` YES ทุก 7 วัน!
     - พจน์สุ่ม `rng.next() * 4.5 - 2.0` มีค่าเฉลี่ยเป็นบวก (`+0.25`/สัปดาห์) ทำให้โพลเอียงไปฝั่ง YES เสมอโดยธรรมชาติ
- **ผลกระทบแบบโดมิโน:** ภูมิภาคหนึ่งลงประชามติชนะแต่อีกภูมิภาคหนึ่งได้เอกราชแทน และรัฐบาลที่กำลังปราบปรามกบฏในต่างจังหวัดกลับได้รับเสียงโหวตสนับสนุนให้แก้รัฐธรรมนูญรวบอำนาจง่ายขึ้นอย่างผิดตรรกะ
- **แนวทางแก้ไข (Fix Recommendation):**
  1. เก็บ `movementId: opts.movementId || null` ไว้ในอ็อบเจกต์ `ref` ตอนสร้างใน `callReferendumV250` และเวลาค้นหาขบวนการที่เกี่ยวข้องให้จับคู่จาก `ref.movementId` หรือทับซ้อนกับ `ref.cityIds` (`m.cityIds.some(cid => ref.cityIds.includes(cid))`) เฉพาะเมื่อ `ref.typeId === 'AUTONOMY' || ref.typeId === 'INDEPENDENCE'` เท่านั้น
  2. ใน `stepActiveReferendumsV250` (`line 28508`) แก้ noise ให้สมมาตร `(rng.next() * 4.0 - 2.0)` (ค่าเฉลี่ย `0.0`) และใช้ `movStr`/`isCrackdown` เฉพาะประชามติระดับภูมิภาค (`AUTONOMY` / `INDEPENDENCE`)

---

### `R2W2-07-07` — ตรรกะความชอบธรรมของประชามติพัง: รัฐบาลเผด็จการประกาศประชามติเองถูกตีตรา `ILLEGAL` และประชามติ `AUTONOMY` เถื่อนที่คนโหวต < 50% ยังผ่านและบังคับมอบอำนาจปกครองตนเอง

**ระดับความรุนแรง:** P1

- **ตำแหน่งโค้ด & ฟังก์ชันที่เกี่ยวข้อง:**
  - `src/engine.js:28211-28217` (`callReferendumV250`)
  - `src/engine.js:28549` (`stepActiveReferendumsV250`)
  - `src/engine.js:28403-28419` (`applyReferendumAftermathV250`)
- **หลักฐานจากการทดสอบ Node.js (Read-Only Probes 4A & 4B):**
  ```text
  [Probe 4A] CN (One_Party) govt-called CONSTITUTIONAL_REFORM -> legal=ILLEGAL, turnoutPct=42
  [Probe 4B] ILLEGAL AUTONOMY ref: legal=ILLEGAL, turnout=40%, result=PASSED, path=AUTONOMY_GRANTED
  ```
- **สาเหตุรากเหง้า (Root Cause):**
  1. ใน `callReferendumV250` (`lines 28211-28217`):
     ```js
     const isDem = st.regimeCategory === 'Democracy';
     if (!legal) {
       if (isDem && calledBy === 'GOVERNMENT') legal = 'LEGAL';
       else if (isDem && calledBy === 'REGIONAL_PARLIAMENT') legal = 'CONTESTED';
       else legal = 'ILLEGAL';
     }
     ```
     สำหรับรัฐที่ไม่ใช่ `Democracy` (`Authoritarian`, `One_Party`, `Military_Junta`) แม้ **`calledBy === 'GOVERNMENT'`** (รัฐบาลกลางประกาศจัดประชามติรัฐธรรมนูญหรือพันธมิตรด้วยตัวเอง) โค้ดก็ตีตราว่าเป็น **`ILLEGAL`** ส่งผลให้ `turnoutPct` โดนหัก `-15%` และลงข่าวว่าเป็นประชามติผิดกฎหมายของรัฐบาลเอง
  2. ใน `stepActiveReferendumsV250` (`line 28549`):
     `const passed = ref.yesPct > 50 && (ref.turnoutPct >= 50 || ref.legal !== 'LEGAL');`
     ประชามติเถื่อน (`ILLEGAL`) ได้รับการยกเว้นเกณฑ์องค์ประชุม 50% (Turnout 40% ยัง `PASSED`)
  3. ใน `applyReferendumAftermathV250` สาขา `AUTONOMY` (`lines 28404-28419`) **ไม่ตรวจ `ref.legal` ก่อนมอบสถานะ `AUTONOMY_GRANTED`** ต่างจากสาขา `INDEPENDENCE` ที่แยก `LEGAL` / `CONTESTED` / `ILLEGAL` ชัดเจน ส่งผลให้ประชามติ `AUTONOMY` เถื่อนในรัฐเผด็จการที่มีผู้มาใช้สิทธิ์เพียง 40% บังคับให้รัฐบาลกลางยอมมอบอำนาจปกครองตนเอง (`AUTONOMY_GRANTED`) และออกข่าวว่าได้รับสิทธิปกครองตนเองแล้ว ทั้งที่ไม่ได้ยุติขบวนการ (`mov.phase` ไม่เปลี่ยนเพราะ `ref.legal !== 'LEGAL'`)!
- **ผลกระทบแบบโดมิโน:** ทำลายความสมจริงของกฎหมายและระบอบการปกครอง รัฐเผด็จการถูกมองว่าทำประชามติของตัวเองผิดกฎหมาย และกลับยอมจำนนต่อประชามติเถื่อนของสภาท้องถิ่นที่มีคนออกมาโหวตไม่ถึงครึ่ง
- **แนวทางแก้ไข (Fix Recommendation):**
  1. ใน `callReferendumV250`: หาก `calledBy === 'GOVERNMENT'` ให้ตั้ง `legal = 'LEGAL'` (สำหรับทุกระบอบ เพราะรัฐบาลกลางเป็นผู้จัดเอง) และสงวน `CONTESTED`/`ILLEGAL` ไว้สำหรับ `calledBy === 'REGIONAL_PARLIAMENT'` หรือฝ่ายขบวนการ
  2. ใน `applyReferendumAftermathV250` สาขา `AUTONOMY`: แยกผลลัพธ์ตาม `ref.legal` เช่นเดียวกับ `INDEPENDENCE` (กรณี `ILLEGAL` ให้รัฐบาลกลางปฏิเสธ/ปราบปรามหรือยกระดับขบวนการ ไม่ใช่ `AUTONOMY_GRANTED` อัตโนมัติ)

---

### `R2W2-07-08` — ละเมิด Strict Neutrality: Fallback `count === 0` ใน `applyLinkPartyUndergroundTerrorV260` และ `applyLinkPartyMovementReferendumV260` ปั๊มค่าให้รัฐ/พรรคลำดับแรก (`'TH'`) ทุกเดือนแม้โลกสงบสุข

**ระดับความรุนแรง:** P1

- **ตำแหน่งโค้ด & ฟังก์ชันที่เกี่ยวข้อง:**
  - `src/engine.js:34270-34274` (`applyLinkPartyMovementReferendumV260`)
  - `src/engine.js:34337-34343` (`applyLinkPartyUndergroundTerrorV260`)
- **หลักฐานจากการทดสอบ Node.js (Read-Only Probe 2):**
  ```text
  parties[0] state=TH (พรรคธงไชยเอกภาพ): dissidentNetwork after 12 peaceful months (count===0 fallback): 8 -> 10.4
  ```
- **สาเหตุรากเหง้า (Root Cause):**
  ทั้งสองฟังก์ชันมีบล็อก fallback เพื่อบังคับให้ตัวนับ `incLinkFireV260` ไม่เป็น 0:
  - `lines 34337-34343`:
    ```js
    if (count === 0 && parties.length > 0) {
      const st0 = world.states[parties[0].stateId];
      if (st0 && st0.underground) {
        st0.underground.dissidentNetwork = +(clamp((st0.underground.dissidentNetwork || 15) + 0.2, 0, 100)).toFixed(2);
      }
      count = 1;
    }
    ```
  - `lines 34270-34274`:
    ```js
    if (count === 0 && parties.length > 0) {
      const regP = parties.find((p) => p.type === 'REGIONAL' || p.archetype === 'REGIONAL_AUTONOMIST') || parties[0];
      regP.popularity = clamp((regP.popularity || 20) + 1, 2, 98);
      count = 1;
    }
    ```
  เนื่องจาก `world.states` เริ่มต้นด้วย `'TH'` เป็นคีย์แรก `parties[0]` จึงเป็นพรรคของประเทศไทยเสมอ ทำให้ทุกเดือนที่โลกไม่มีเหตุก่อการร้ายหรือพรรคถูกแบน ค่า `TH.underground.dissidentNetwork` จะถูกปั๊มเพิ่ม `+0.2` แบบไร้สาเหตุ และพรรคภูมิภาคตัวแรกของโลกจะได้คะแนนนิยมฟรี `+1/เดือน` ตลอดกาลจนติดเพดาน `98`!
- **ผลกระทบแบบโดมิโน:** ละเมิดทั้ง **100% Strict Neutrality** (ลำเอียงตามลำดับคีย์ของ `world.states`/`parties`) และ **100% Organic Emergence** (สร้างความเคลื่อนไหวใต้ดินและคะแนนนิยมเทียมในภาวะสงบสุขเพียงเพื่อดันตัวเลข telemetry)
- **แนวทางแก้ไข (Fix Recommendation):**
  ลบบล็อก `if (count === 0)` ที่แก้ค่าสถานะโลกทิ้งทั้งสองจุด (หากไม่มีขบวนการ/เหตุก่อการร้ายในเดือนนั้น ให้คืน `{ count: 0 }` ตามความจริงโดยไม่แก้ไข state ของรัฐหรือพรรคใดๆ)

---

### `R2W2-07-09` — เซลล์กบฏบนเมืองปกติ (`!isOccupied`) เป็น Zombie Counter ที่ค้างถาวรหลังปราบปราม (`SUPPRESSED`) และไม่มีระบบอ่านหรือลดค่า

**ระดับความรุนแรง:** P2

- **ตำแหน่งโค้ด & ฟังก์ชันที่เกี่ยวข้อง:**
  - `src/engine.js:6428`, `src/engine.js:6459`, `src/engine.js:6485` (`runOccupationTick`)
  - `src/engine.js:6509-6520` (`runNativeUnrestTick`)
  - `src/engine.js:27853-27860`, `src/engine.js:27897-27902` (`runMovementMonthV250`)
- **หลักฐานจากการทดสอบ Node.js (Read-Only Probe 2):**
  ```text
  After ARMED phase: MRS insurgentCells=6, isFrontline=true, isOccupied=false
  After SUPPRESSED: mov.phase=SUPPRESSED, inActive=false
  After SUPPRESSED: MRS insurgentCells=6, isFrontline=true
  After 360 ticks post-SUPPRESSED: MRS insurgentCells=6, isFrontline=false
  ```
- **สาเหตุรากเหง้า (Root Cause):**
  1. ใน `runMovementMonthV250` (`lines 27901-27902`) ขบวนการระยะ `ARMED` เพิ่ม `c.insurgentCells = Math.min(20, (c.insurgentCells || 0) + 1)` และตั้ง `c.isFrontline = true` บนทุกเมืองในคลัสเตอร์ (รวมถึงเมืองปกติที่ `c.isOccupied === false`)
  2. เมื่อขบวนการถูกปราบจน `mov.strength < 5` (`lines 27854-27860` -> `SUPPRESSED`) โค้ด archive ขบวนการทันทีโดย **ไม่ล้าง `c.insurgentCells = 0` และไม่ล้าง `c.isFrontline = false`**
  3. ที่สำคัญ `runOccupationTick` (`line 6428`) มีเงื่อนไข `if (!c.isOccupied) continue;` และ `runNativeUnrestTick` (`line 6509`) ไม่เคยแตะ `c.insurgentCells` เลย ส่งผลให้เซลล์กบฏบนเมืองปกติ **ไม่มีระบบใดอ่านไปคำนวณผลกระทบ (เป็น write-only) และไม่มีระบบใดลดค่าลงเลยตลอดเกม** แม้ผ่านความสงบสุขไปแล้ว 1 ปีเต็ม (`insurgentCells` ยังค้างที่ `6`) และยังปรากฏในรายงานความมั่นคง/UI ว่าเป็นเมืองที่มีเซลล์กบฏอยู่
- **ผลกระทบแบบโดมิโน:** ข้อมูลสถานะเมืองหลอกผู้เล่น (แสดงเซลล์กบฏในเมืองสงบสุขถาวร) และ `c.isFrontline = true` ที่ค้างช่วงหลัง `SUPPRESSED` ทำให้ `runEconomicSupplyNetworkCycle` (`line 9549`) หักกำลังการผลิตอุตสาหกรรม/ทรัพยากรเมืองนั้น `-35%` จนกว่าระบบแนวรบสงครามจะมารีเซ็ตให้
- **แนวทางแก้ไข (Fix Recommendation):**
  1. เมื่อขบวนการเข้าสู่ `SUPPRESSED` หรือ `AUTONOMY_DEAL` (หรือลดระดับลงต่ำกว่า `ARMED`) ให้เคลียร์ `c.isFrontline = false` (หากไม่มีสงครามจริง) และลด/ล้าง `c.insurgentCells = 0`
  2. ใน `runNativeUnrestTick` ให้ `c.insurgentCells > 0` บนเมืองปกติส่งผลต่อ `c.unrest` จริงเมื่อยังมีขบวนการ `ARMED` และค่อยๆ สลายตัว (`-1` ต่อเดือน) เมื่อไม่มีขบวนการ `ARMED` เคลื่อนไหวในเมืองนั้น

---

### `R2W2-07-10` — ผลลัพธ์ `CRACKDOWN` แบบ Boomerang ในระยะยาว + บั๊ก Falsy-Zero (`c.resentment || 40`) ดีดความโกรธแค้นจาก `0 -> 43` ในครั้งเดียว

**ระดับความรุนแรง:** P2

- **ตำแหน่งโค้ด & ฟังก์ชันที่เกี่ยวข้อง:**
  - `src/engine.js:27132-27141` (`computeMovementDeltaStrengthV250`)
  - `src/engine.js:27350` (`setMovementResponseV250`)
  - `src/engine.js:27762`, `src/engine.js:27791-27814` (`runMovementMonthV250`)
- **หลักฐานจากการทดสอบ Node.js (Read-Only Probes 3A & 6B):**
  ```text
  [Probe 6B] CITY_FR_MRS resentment on single CRACKDOWN: 0 -> 43 (expected 3, jumped by +43!)
  [Probe 3A] CRACKDOWN 24-month trajectory (ES):
    strength:   45 -> 43 -> ... -> 38 (mo 12) -> 39 -> 40 -> ... -> 48 (mo 24)
    resentment: 55 -> 58 -> 61 -> ... -> 100 (mo 15..24)
  ```
- **สาเหตุรากเหง้า (Root Cause):**
  1. **Falsy-Zero Bug (`|| 40` แทน `?? 40`):** ใน `setMovementResponseV250` (`line 27350`), `runMovementMonthV250` (`lines 27762, 27794`), และ `stepMovementNegotiationOrSplitV250` (`line 27634`) ใช้ `(c.resentment || 40)` แทน `(c.resentment ?? 40)` เมื่อเมืองปกติเริ่มต้นที่ `c.resentment = 0` การสั่ง `CRACKDOWN` เพียงครั้งเดียวจึงดีด `c.resentment` จาก `0` กระโดดข้ามไปเป็น **`43`** ทันที (เกินจริงถึง `+40` จุด!)
  2. **Crackdown Boomerang Divergence:** ใน `computeMovementDeltaStrengthV250` (`line 27137`) `CRACKDOWN` บวก `+0.8` แล้ว `runMovementMonthV250` หัก `-4.0` แต่มีโอกาส 20% เกิด Martyrdom `+8` (ค่าคาดหวัง `+1.6`) และเพิ่ม `c.resentment +3/เดือน` ถาวร พอ `c.resentment` แตะ `100` พจน์ `0.04 * (100 - 40) = +2.4` รวมกับ `autonomyDemand` และ `100 - stability` ทำให้ค่าสุทธิของ `CRACKDOWN` พลิกเป็นบวก (`+1` ถึง `+3`/เดือน) ขบวนการจึงกลับมาเติบโตสูงกว่าก่อนปราบปราม (`45 -> 38 -> 48`) แม้รัฐบาลจะทุ่มกำลังปราบต่อเนื่อง 2 ปี
- **ผลกระทบแบบโดมิโน:** เมืองที่ความโกรธแค้นเป็น `0` กลายเป็นเมืองเดือดพล่านในวันเดียวหลังใช้ `CRACKDOWN` และรัฐเผด็จการที่ใช้ `CRACKDOWN` ต่อเนื่องไม่สามารถปราบขบวนการระดับกลางให้จบลงได้จริง
- **แนวทางแก้ไข (Fix Recommendation):**
  1. เปลี่ยน `(c.resentment || 40)` เป็น `(c.resentment ?? 0)` (หรือ `?? 40` เฉพาะกรณี `undefined`) ทุกจุดใน V2.5.0
  2. ปรับสมดุล `CRACKDOWN` ให้ประสิทธิผลขึ้นกับ `st.underground.intelSuppression` และ `st.securityPostureV250` (เช่น ลดกำลังขบวนการเพิ่มตามความแข็งแกร่งของหน่วยความมั่นคง และให้ `c.resentment` มีเพดานผลบวกหรือสลายตัวได้เมื่อ `strength` ลดต่ำ)

---

### `R2W2-07-11` — Dead-Code Wiring ใน V2.6.0 Party Links: `st._allianceRefMultV260` และ `mov._wingBannedRiskAddV260` ถูกเขียนค่าแต่ไม่เคยถูกอ่านใช้งานจริง

**ระดับความรุนแรง:** P2

- **ตำแหน่งโค้ด & ฟังก์ชันที่เกี่ยวข้อง:**
  - `src/engine.js:32645` (`banPartyV260`)
  - `src/engine.js:34260` (`applyLinkPartyMovementReferendumV260`)
  - `src/engine.js:34440`, `src/engine.js:34444`, `src/engine.js:34447-34451` (`applyLinkPartyAllianceV260`)
  - `src/engine.js:27847` (`runMovementMonthV250`)
  - `src/engine.js:28617` (`runReferendumCycleV250`)
- **หลักฐานจากการตรวจสอบโค้ด (Static Grep Verification):**
  - `_allianceRefMultV260` ปรากฏใน `src/engine.js` เพียง 2 บรรทัด (`34440` ตั้ง `0.5`, `34444` ตั้ง `3.0`) — **ไม่ถูกอ่านใน `runReferendumCycleV250` (`line 28617: rng.chance(0.004)`) หรือที่ใดเลย**
  - `_wingBannedRiskAddV260` ปรากฏเพียง 2 บรรทัด (`32645` และ `34260` สะสม `+= 0.25` ทุกเดือนโดยไม่มี cap) — **ไม่ถูกอ่านใน `runMovementMonthV250` (`line 27847: rng.chance(0.25)`) หรือที่ใดเลย**
  - นอกจากนี้ใน `applyLinkPartyAllianceV260` (`line 34447`) ใช้ `if (world.aiSandbox !== false && rng.chance(0.04))` ซึ่งหยุดประชามติพันธมิตรของ *ทุกประเทศทั่วโลก* เมื่อ `aiSandbox === false` และเรียก `callReferendumV250` โดยไม่ผ่าน cooldown
- **ผลกระทบแบบโดมิโน:** กลไกเชื่อมโยงพรรคการเมืองต่อจุดยืนพันธมิตร (PRO `0.5x` vs ANTI `3.0x`) และการแบนพรรคปีกการเมืองที่ควรเพิ่มความเสี่ยงติดอาวุธสะสมใน `runMovementMonthV250` ไม่ทำงานตามสเปก V2.6.0 และ `_wingBannedRiskAddV260` สะสมตัวเลขขึ้นเรื่อยๆ โดยไม่ถูกบริโภค
- **แนวทางแก้ไข (Fix Recommendation):**
  1. ใน `runReferendumCycleV250` (`line 28617`) คูณโอกาสด้วย `(st._allianceRefMultV260 ?? 1.0)`
  2. ใน `runMovementMonthV250` (`line 27847`) บวก `clamp(mov._wingBannedRiskAddV260 || 0, 0, 0.50)` เข้ากับโอกาสติดอาวุธ `0.25` (และจำกัดเพดาน `_wingBannedRiskAddV260` ไว้ที่ `0.50`)
  3. ใน `applyLinkPartyAllianceV260` (`line 34447`) ลบเงื่อนไข `world.aiSandbox !== false` ออกและเคารพ per-state referendum cooldown

---

### `R2W2-07-12` — `mergeStates` ลืมโอนย้าย `hostageCrises` และ `sponsorId` ของรัฐที่ถูกยุบรวม

**ระดับความรุนแรง:** P3

- **ตำแหน่งโค้ด & ฟังก์ชันที่เกี่ยวข้อง:**
  - `src/engine.js:4526-4529` (`mergeStates`)
  - `src/engine.js:29031-29037` (`stepHostageCrisesV250`)
- **หลักฐานจากการตรวจสอบโค้ด:**
  ```js
  if (world.undergroundV250) {
    (world.undergroundV250.movements || []).forEach((m) => { if (m && m.stateId === stB.id) m.stateId = stA.id; });
    (world.undergroundV250.referendums || []).forEach((r) => { if (r && r.stateId === stB.id) r.stateId = stA.id; });
  }
  ```
- **สาเหตุรากเหง้า (Root Cause):**
  เมื่อรัฐ `stB` รวมชาติเข้ากับ `stA` โค้ดโอนย้ายเฉพาะ `movements.stateId` และ `referendums.stateId` แต่ลืม:
  1. `world.undergroundV250.hostageCrises` (ทำให้วิกฤตตัวประกันที่ค้างอยู่ในเมืองของ `stB` ถูก `stepHostageCrisesV250` ลบทิ้งเงียบๆ ในรอบถัดไปโดยไม่มีข่าวปิดวิกฤต)
  2. `mov.sponsorId === stB.id` และ `otherState.underground.foreignSponsorId === stB.id` (ปล่อย dangling `sponsorId` ชี้ไปที่รัฐที่ถูกลบไปแล้ว — และหาก `stB` เคยหนุนหลังกบฏใน `stA` อยู่ ขบวนการนั้นจะยังถือรหัสรัฐผีค้างอยู่)
- **ผลกระทบแบบโดมิโน:** วิกฤตตัวประกันหายไปอย่างไร้ร่องรอยระหว่างการรวมชาติ และฟิลด์ผู้หนุนหลัง (`sponsorId` / `foreignSponsorId`) ชี้ไปยัง `stateId` ที่ไม่มีตัวตน
- **แนวทางแก้ไข (Fix Recommendation):**
  ใน `mergeStates` (`lines 4526-4529`) เพิ่มการอัปเดต `hostageCrises` (`h.stateId = stA.id`), รีพอยต์หรือเคลียร์ `m.sponsorId === stB.id` (เป็น `null` หาก `m.stateId === stA.id` เพื่อไม่ให้รัฐหนุนกบฏในตัวเอง มิฉะนั้นเป็น `stA.id`), และอัปเดต `s.underground.foreignSponsorId` บนทุกรัฐที่ชี้มาที่ `stB.id`
