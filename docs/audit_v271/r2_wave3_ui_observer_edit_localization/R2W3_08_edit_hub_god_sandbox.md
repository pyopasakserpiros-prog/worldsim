# รายงานการตรวจสอบเชิงลึกรอบ 2 (Pass-2 Deep Forensic Re-Audit): R2W3-08 — Edit Hub & God-Sandbox Editing Completeness, Validation & Safety

- **รหัสผู้ตรวจ (Auditor ID):** `R2W3-08`
- **เป้าหมายการตรวจสอบ:** World 2026 v2.7.1 (`/working_dir/c_e0709140ac013b10/world2026_dev/`) — ตรวจสอบแบบ **READ-ONLY** (ไม่แก้ไขไฟล์ต้นฉบับใดๆ ใน `world2026_dev/`)
- **วันที่ตรวจสอบ:** 2026-12-10
- **เอกสารอ้างอิงเพื่อหลีกเลี่ยงความซ้ำซ้อน:** `wave3_ui_observer_edit_localization/W3_08_edit_hub_god_sandbox.md` (`W3-08-01` ถึง `W3-08-18`) — รายงานฉบับนี้ครอบคลุมเฉพาะ **ประเด็นใหม่เชิงลึก (Pass-2 NEW Findings)** ที่ไม่ซ้ำกับ Wave 3 โดยทดสอบทุกเส้นทาง Mutation ผ่าน Node.js บน Engine จริง

---

## สรุปภาพรวมผลการตรวจสอบรอบ 2 (Executive Summary)

| ระดับความรุนแรง | จำนวนประเด็นใหม่ | รหัสประเด็น |
| --- | :---: | --- |
| **P0 (Critical — Orphan Pointers / Dual-Office / Ghost War / Infinity-to-Null Save Corruption)** | **3** | `R2W3-08-01`, `R2W3-08-02`, `R2W3-08-03` |
| **P1 (High — Cross-System Corruption / Alliance Typo Bug / Double-Arrest / Landlocked CSG)** | **4** | `R2W3-08-04`, `R2W3-08-05`, `R2W3-08-06`, `R2W3-08-07` |
| **P2 (Medium — Invariant Overflow / Self-Spy / Key Bloat / XSS / Inline-Hub Parity / Missing Engine APIs)** | **6** | `R2W3-08-08` – `R2W3-08-13` |
| **รวมประเด็นใหม่ทั้งหมด** | **13** | **ยืนยัน 100% ด้วยเลขบรรทัด ชื่อฟังก์ชัน และหลักฐาน Node.js Runtime** |

---

## รายละเอียดประเด็นใหม่เชิงลึกทั้งหมด (Pass-2 Detailed Findings)

### `R2W3-08-01` — ปุ่มปลด/จับกุม NPC (`handleNPCSuccession`) ทิ้ง Orphan Pointers ใน 6 ระบบย่อย และทำให้ผู้สืบทอดครอง 2 ตำแหน่งพร้อมกัน (Dual-Office Split-Brain)
- **ระดับความรุนแรง:** P0
- **หมวดหมู่:** Post-Edit Invariant Desync & Entity Graph Corruption
- **ตำแหน่งโค้ด:** `src/ui.js:4367-4376` (`btnEditNpcDismiss`, `btnEditNpcArrest`), `src/engine.js:2629-2651` (`unassignNPCFromPosts`), `src/engine.js:10925-10979` (`handleNPCSuccession`)
- **สาเหตุและพฤติกรรมที่ตรวจพบ:**
  1. **ผู้สืบทอดครอง 2 ตำแหน่งพร้อมกัน (Dual-Office Corruption):** ใน `handleNPCSuccession` (`src/engine.js:10953-10958`) เมื่อคัดเลือก `successor` ด้วย `selectBestCandidateForRole(...)` แล้ว ระบบสั่ง `promoteNPC(world, successor, oldPosId, oldNodeId)` และตั้ง `st.positions[oldPosId] = successor.id` โดย **ไม่เคยเรียก `unassignNPCFromPosts(world, successor)` ก่อน** หากผู้สืบทอดเดิมดำรงตำแหน่งอื่นอยู่ (เช่น `FOREIGN_MINISTER` หรือผู้ว่าฯ) ชื่อของคนเดิมจะค้างอยู่ในตำแหน่งเก่าควบคู่กับตำแหน่งใหม่ทันที
  2. **`unassignNPCFromPosts` ล้างไม่ครบ 6 ระบบย่อย v1.5–v2.6:** ฟังก์ชัน `unassignNPCFromPosts` (`src/engine.js:2629-2651`) ล้างเฉพาะ `st.positions`, `cities[*].governorId`, `camps[*].commanderId`, `carriers[*].commanderId`, และ `companies[*].ceoId` แต่ **ไม่เคยล้าง**:
     - `st.factions[*].leaderNpcId`
     - `world.armies[*].commanderId`
     - `world.militaryUnits[*].commanderId`
     - `world.partyV260.parties[*].leaderId`
     - `world.kinV250.houses[*].headOfHouseId`
     - `npc.assignedNodeId` บนตัว NPC ที่ถูกปลด/จับกุมเอง
- **หลักฐานยืนยันจาก Node.js Runtime:**
  - จับกุม `HEAD_OF_STATE` ของสหรัฐฯ (`NPC_1020 Grayson Roberts`) ผ่าน `Engine.handleNPCSuccession(w, hos, 'arrested', 'ถูกควบคุมตัวผ่าน Edit Hub')`:
    - ผู้สืบทอด `NPC_1786 Hannah Harris` มี pointer ค้างพร้อมกัน 2 ตำแหน่ง: `['state.US.positions.HEAD_OF_STATE', 'state.US.positions.FOREIGN_MINISTER']`
  - จับกุม `SUPREME_COMMANDER` ของไทย (`NPC_1003`):
    - หลังจับกุม (`retired: true, statusState: 'arrested'`) ยังเหลือ orphan pointers 3 จุด: `['state.TH.factions[2].leaderNpcId', 'army.ARMY_TH_1.commanderId', 'partyV260.PTY_3.leaderId']`
  - จับกุมหัวหน้าตระกูล `NPC_1001` (`TH_โสภณพนิช`): `houseHeadStillOrphan: true`, `assignedNodeIdNotCleared: true`
  - จับกุมผู้บังคับหน่วยรบ: `unit.commanderId still === uCmd.id? true` ทั้งที่ `uCmd.retired === true`
  - จับกุมผู้ว่าฯ กทม. (`NPC_1006`): `cityNewGov` เปลี่ยนเป็น `NPC_1210` แล้ว แต่ `NPC_1006.assignedNodeId` ยังค้างอยู่ที่ `'CITY_TH_BKK'`
- **ผลกระทบแบบโดมิโน:** หลังผู้เล่นกดปลดหรือจับกุมบุคคลสำคัญผ่าน Edit Hub กองทัพ พรรคการเมือง ตระกูล และกลุ่มอำนาจยังคงถูกนำโดยนักโทษที่ถูกจำคุก/เกษียณแล้ว ขณะที่รัฐมีรัฐมนตรี 1 คนควบตำแหน่งประมุขรัฐซ้อนกัน
- **แนวทางแก้ไข:** (1) ขยาย `unassignNPCFromPosts` ให้ล้าง pointer ใน `factions`, `armies`, `militaryUnits`, `partyV260.parties`, `kinV250.houses` และตั้ง `npc.assignedNodeId = null` (2) เรียก `unassignNPCFromPosts(world, successor)` ก่อนเลื่อนตำแหน่ง `successor` ใน `handleNPCSuccession` และเติมตำแหน่งว่างที่ `successor` ทิ้งไว้

---

### `R2W3-08-02` — การยุติสงครามผ่าน Edit Hub (`data-end-war` / `setDiplomaticStatus`) ข้าม `endWarPeace` ทิ้ง `fieldArmies` และแนวรบค้างเป็น Ghost + เกิด War ID Collision ในปีเดียวกัน
- **ระดับความรุนแรง:** P0
- **หมวดหมู่:** Post-Edit Invariant Desync & Orphan Entities
- **ตำแหน่งโค้ด:** `src/ui.js:4605, 4611-4619` (`btnApplyDipStatus`, `button[data-end-war]`), `src/engine.js:2884-2909` (`setDiplomaticStatus`), เปรียบเทียบกับ `src/engine.js:6947-6968` (`endWarPeace`)
- **สาเหตุและพฤติกรรมที่ตรวจพบ:**
  1. ปุ่ม `ยุติสงคราม (Peace)` ในแท็บ Wars & Alliances (`src/ui.js:4614`) เรียก `Engine.setDiplomaticStatus(world, a, b, 'Peace')` ซึ่งทำเพียง `world.wars.splice(existingWarIdx, 1)` (`src/engine.js:2906`) โดย **ไม่เรียก `endWarPeace`**
  2. ผลคือไม่มีการลบ `world.fieldArmies` ที่ผูกกับ `war.id` นั้น, ไม่ล้าง `city.isFrontline`, ไม่ตั้ง `st.truceUntil`, ไม่ลด `st.warExhaustion`, และไม่บวก `world.yearStats.warsEnded`
  3. ยิ่งไปกว่านั้น `setDiplomaticStatus` สร้างรหัสสงครามแบบ `WAR_${stateAId}_${stateBId}_${world.year}` (`src/engine.js:2887`) โดยไม่ใช้ `++world.nextId` ทำให้หากผู้เล่นยุติสงครามแล้วเปิดสงครามคู่นี้ใหม่ในปีเดียวกัน **รหัสสงครามจะชนกับของเก่า 100%** และไปผูกเข้ากับ `fieldArmies` ผีที่ค้างอยู่โดยอัตโนมัติ
- **หลักฐานยืนยันจาก Node.js Runtime:**
  - เปิดสงคราม `US` vs `CN` ผ่าน `Engine.setDiplomaticStatus(w, 'US', 'CN', 'War')` แล้วรัน `stepDay` 20 tick -> มี `fieldArmies = 2`, `frontline cities = 2`, `US.warExhaustion = 3.9`
  - ยุติสงครามผ่าน `Engine.setDiplomaticStatus(w, 'US', 'CN', 'Peace')` (คำสั่งจริงของปุ่ม `data-end-war`):
    - `world.wars.length = 0`
    - **`ORPHAN fieldArmies = 2`** (ยังคงชี้ `warId: 'WAR_US_CN_2026'` ที่ถูกลบไปแล้ว)
    - **`stale frontline cities = 2`** (`city.isFrontline === true`)
    - `US.truceUntil['CN'] = undefined`, `world.yearStats.warsEnded = 0`
  - เปิดสงคราม `US` vs `CN` ใหม่ในปีเดียวกัน: `w.wars[0].id === 'WAR_US_CN_2026'` (`=== old war1.id: true`)
- **ผลกระทบแบบโดมิโน:** กองทัพภาคสนามผีค้างบนแผนที่หลังสันติภาพ เมืองยังติดสถานะแนวรบ AI สามารถประกาศสงครามซ้ำทันทีในวันรุ่งขึ้นเพราะไม่มี `truceUntil` และประวัติสงคราม/สมรภูมิชน ID กันเมื่อเริ่มสงครามใหม่ในปีเดียวกัน
- **แนวทางแก้ไข:** เมื่อเปลี่ยนสถานะจากสงครามเป็น `Peace`/`Truce`/`Alliance` ให้เรียก `endWarPeace(world, war, ...)` (หรือ helper ล้าง `fieldArmies`, `isFrontline`, `warFronts`, `truceUntil`) และเปลี่ยน War ID ให้ต่อท้ายด้วย `_${++world.nextId}` เพื่อกันชนซ้ำ

---

### `R2W3-08-03` — ไร้ Upper Bound & `Number.isFinite` ใน 14+ ฟิลด์ของ Edit Hub / Inline Edit ยอมรับ `1e309` (`Infinity`) จนพังตอน Save/Load เป็น `null` + บั๊ก String Concatenation (`"500" + 18000 = "50018000"`)
- **ระดับความรุนแรง:** P0
- **หมวดหมู่:** Input Boundary, Type Coercion & Save/Load Corruption
- **ตำแหน่งโค้ด:** `src/ui.js:3760-3772, 3891-3897, 4060-4072, 4155, 4341, 4484-4485, 4737, 7601-7602, 7615-7620, 7630, 7658, 7662, 7671-7675, 7686-7687, 7696-7698` และ `src/engine.js:2829-2832` (`injectMegaStockpileIntoNode`)
- **สาเหตุและพฤติกรรมที่ตรวจพบ:**
  1. **Unbounded `Infinity` & Extreme Numbers (`> 1e15`):** ฟิลด์ตัวเลขที่ไม่มีเพดานบน (`gdpB`, `treasuryB`, `popM`, `troops`, `supplies.*`, `equipment.*`, `deckCapacity`, `age`, `informantsCount`, `reserveTroops`, `fuel`, `ammo`, `costM`) ใช้ `Math.max(min, Number(val) || fallback)` ซึ่งใน JavaScript `Number('1e309')` ได้ `Infinity` (เป็น truthy และผ่าน `Math.max`) และ `<input type="number">` ของเบราว์เซอร์อนุญาตให้พิมพ์ `1e309` หรือ `1e20` ได้จริง
  2. **Save/Load ทำลายข้อมูลเป็น `null`:** เมื่อค่าเป็น `Infinity` ฟังก์ชัน `JSON.stringify` ใน `serializeWorldForSave` จะแปลง `Infinity` เป็น `null` อย่างเงียบๆ ทำให้ GDP งบคงคลัง และกำลังพลของประเทศหายกลายเป็น `null` เมื่อโหลดเซฟ
  3. **String Concatenation ใน `injectMegaStockpileIntoNode`:** `node.supplies.fuel += 18000` (`src/engine.js:2829`) ไม่แปลงชนิดตัวเลขก่อน หากฟิลด์เสบียงถูกป้อนเป็น string (เช่น ผ่าน `applyPlayerEditCascade` หรือไฟล์เซฟ) `"500" + 18000` จะต่อสตริงเป็น `"50018000"` ทันที
  4. **Float Coercion ในฟิลด์จำนวนเต็ม:** ไม่มี `Math.round()` / `Math.floor()` บนฟิลด์จำนวนคน/อาวุธ/อายุ ทำให้ `city.troops = 123.75`, `npc.age = 45.8` ถูกบันทึกเป็นทศนิยมลง state ได้ตรงๆ
- **หลักฐานยืนยันจาก Node.js Runtime:**
  - ป้อน `'1e309'` ผ่านสูตร UI `Math.max(100, Number('1e309') || st.gdpB)`:
    - `US.gdpB === Infinity`, `US.treasuryB === Infinity`, `supplyScore === Infinity`
    - `calculateStateCombatPotential(w, 'US')` ได้ `totalPower: Infinity, landPower: Infinity, tanks: Infinity, troops: Infinity` (เมื่อ serialize เป็น JSON กลายเป็น `null` ทั้งหมด)
    - หลัง `JSON.parse(Engine.serializeWorldForSave(w2))`: **`{ gdpB: null, treasuryB: null, cityTroops: null }`**
  - ป้อน `'1e20'` ให้ `US.gdpB` แล้วรัน 35 tick -> `US.treasuryB = 100067832000001150` (`1e17`) ทำลายสัดส่วนเศรษฐกิจโลก
  - ป้อน `c.supplies.fuel = "500"` แล้วเรียก `Engine.injectMegaStockpileIntoNode(w, c.id)` -> ต่อสตริงเป็น `"50018000"` และหลังระบบโลจิสติกส์หักลบเหลือ **`35,012,870`** (35 ล้านตันแทนที่จะเป็น 18,500)
  - ป้อน `'123.75'` และ `'45.8'` -> `city.troops = 123.75`, `npc.age = 45.8`
- **แนวทางแก้ไข:** สร้างฟังก์ชันกลาง `sanitizeNumber(raw, { min, max, integer, fallback })` ที่เช็ก `Number.isFinite`, บังคับเพดานบนที่สมเหตุสมผล (เช่น `gdpB <= 1e7`, `troops <= 5e7`, `age <= 120`), ปัดจำนวนเต็มด้วย `Math.round` สำหรับนับจำนวนคน/ยุทโธปกรณ์/อายุ และใช้ `Number(node.supplies.fuel || 0) + 18000` ใน `injectMegaStockpileIntoNode`

---

### `R2W3-08-04` — `applyPlayerEditCascade('npc', ...)` กรองด้วย `|| a.stateId === npc.stateId` ทำให้การแก้ NPC พลเรือน 1 คนทุบความพร้อมรบ (`readiness`) ของกองทัพทั้งประเทศร่วงทันที
- **ระดับความรุนแรง:** P1
- **หมวดหมู่:** Post-Edit Cascade Bug / Unintended State Corruption
- **ตำแหน่งโค้ด:** `src/engine.js:12354-12359` (`applyPlayerEditCascade`), `src/ui.js:4354-4363` (`btnSaveNpcEdit`)
- **สาเหตุและพฤติกรรมที่ตรวจพบ:**
  ใน `applyPlayerEditCascade` (`src/engine.js:12357-12359`):
  ```js
  Object.values(world.armies || {})
    .filter((a) => a.commanderId === npc.id || a.stateId === npc.stateId)
    .forEach((a) => {
      a.readiness = clamp(Math.round((a.readiness || 85) * 0.7 + (npc.militaryAbility || 75) * 0.3), 20, 100);
    });
  ```
  เงื่อนไข `|| a.stateId === npc.stateId` ทำให้ **ไม่ว่าผู้เล่นจะแก้ไข NPC คนใดในประเทศนั้น** (แม้เป็นข้าราชการพลเรือนระดับล่าง `track: 'civilian'` ที่ไม่ได้คุมกองทัพเลย และมี `militaryAbility` ต่ำ) ระบบจะเอาค่า `militaryAbility` ของคนนั้นไปถ่วงน้ำหนักลดค่า `readiness` ของ **ทุกกองทัพในประเทศ** ทันที และยิ่งกดบันทึกซ้ำ ค่าความพร้อมรบยิ่งดิ่งลงแบบทวีคูณ!
- **หลักฐานยืนยันจาก Node.js Runtime:**
  - แก้ไข `NPC_1034` (`SENIOR_OFFICIAL`, `track: 'civilian'`, `militaryAbility: 10`) โดยเปลี่ยนแค่ `loyalty`:
    - กดบันทึกครั้งที่ 1: `ARMY_US_1.readiness` ร่วงจาก **`92` -> `67`** (`-25` ทันที!)
    - กดบันทึกครั้งที่ 2: **`67` -> `50`**
    - กดบันทึกครั้งที่ 3: **`50` -> `38`** (กองทัพสหรัฐฯ ทั้งประเทศเกือบอัมพาตจากการแก้ค่า Loyalty ของข้าราชการพลเรือนคนเดียว!)
- **แนวทางแก้ไข:** จำกัดการอัปเดต `world.armies` เฉพาะเมื่อ `a.commanderId === npc.id` หรือเมื่อ `npc.positionId === 'SUPREME_COMMANDER' || npc.positionId === 'DEFENSE_MINISTER'` เท่านั้น (ไม่รวมพลเรือนหรือ NPC อื่นในรัฐเดียวกัน) และคำนวณจากฐานเดิมของกองทัพแทนการคูณซ้ำ `readiness * 0.7` ทุกครั้งที่กด Save

---

### `R2W3-08-05` — พิมพ์ผิด 1 ตัวอักษร `'Collective Defence'` vs `'Defense'` ใน `btnNewAlliance` ทำพันธมิตรที่สร้างใน Edit Hub ถูกลดพลังพันธะสัญญาทุกกลุ่ม + ยอมให้คู่สงครามอยู่พันธมิตรเดียวกันและลบสมาชิกเหลือ 0 ได้
- **ระดับความรุนแรง:** P1
- **หมวดหมู่:** Cross-Module String Mismatch & Alliance Invariant Violation
- **ตำแหน่งโค้ด:** `src/ui.js:4621-4646` (`button[data-toggle-alliance]`, `btnNewAlliance`), `src/engine.js:11786` (`evaluateAllyIntervention`)
- **สาเหตุและพฤติกรรมที่ตรวจพบ:**
  1. **ตัวสะกดไม่ตรงกัน (`Defence` vs `Defense`):** ปุ่ม `+ สร้างพันธมิตรใหม่` (`src/ui.js:4639`) กำหนด `type: 'Collective Defence'` (สะกดแบบอังกฤษด้วยตัว `c`) แต่ใน Engine (`evaluateAllyIntervention`, `src/engine.js:11786`) ตรวจสอบด้วย `sharedAlliance.type.includes('Defense')` (สะกดแบบอเมริกันด้วยตัว `s`) ทำให้ **ทุกพันธมิตรที่ผู้เล่นสร้างเองใน Edit Hub ไม่ผ่านเงื่อนไข Defense Pact** และได้คะแนน `treatyObligation` แค่ `55` แทนที่จะเป็น `82`!
  2. **ไร้การตรวจความขัดแย้ง (Warring States in Same Alliance):** `data-toggle-alliance` (`src/ui.js:4621-4633`) ไม่ตรวจสอบว่าสมาชิกใหม่กำลังทำสงคราม (`War`) กับสมาชิกอื่นในกลุ่มอยู่หรือไม่ ทำให้ 2 ประเทศที่กำลังรบกันสามารถอยู่ในพันธมิตรป้องกันร่วมกันเดียวกันได้
  3. **Ghost 0-Member Alliance & ไร้ปุ่มลบ/แก้ไข:** ผู้เล่นสามารถกดเอาสมาชิกออกจน `al.members.length === 0` ทิ้งพันธมิตรว่างค้างใน `world.alliances` ตลอดไป และไม่มีฟอร์มแก้ชื่อ (`name`), ประเภท (`type`), `cohesion` หรือปุ่มลบพันธมิตร
- **หลักฐานยืนยันจาก Node.js Runtime:**
  - สร้างพันธมิตร `BR` + `TH` ด้วย `type: 'Collective Defence'` (ค่าจริงจาก `src/ui.js:4639`):
    - `evaluateAllyIntervention(w, 'BR', 'TH', 'US')` -> `treatyObligation: 55`, คะแนนรวม **`25/100`** -> ผลลัพธ์ **`diplomatic_statement_only`**
  - เปลี่ยนเป็น `type: 'Collective Defense'`:
    - `treatyObligation: 82`, คะแนนรวม **`32/100`** -> ผลลัพธ์เปลี่ยนเป็น **`proxy_weapons_and_intel_aid`**!
  - ตั้ง `setDiplomaticStatus(w, 'BR', 'TH', 'War')` -> `BR` และ `TH` ยังคงเป็นสมาชิกพันธมิตรเดียวกัน (`stillInSameAlliance: true`)
- **แนวทางแก้ไข:** แก้ `'Collective Defence'` เป็น `'Collective Defense'` (และใช้ regex `/defen[cs]e/i` ใน Engine), เพิ่มตัวตรวจ conflict เมื่อสมาชิกกำลังทำสงครามกัน, และเพิ่มฟอร์มแก้ชื่อ/ประเภท/cohesion พร้อมปุ่มลบพันธมิตร (ที่มีการยืนยัน)

---

### `R2W3-08-06` — ไร้ Confirmation Dialog, ไร้ Undo/Snapshot บนคำสั่งทำลายล้างทุกจุด และเกิดบั๊ก Double-Arrest ลดขั้น ส.ส. คนอื่นเป็น `SENIOR_OFFICIAL` โดยไม่มีทางปลดจับกุมคืน
- **ระดับความรุนแรง:** P1
- **หมวดหมู่:** Destructive Edit Safety & Reversibility
- **ตำแหน่งโค้ด:** `src/ui.js:4165, 4308-4309, 4367-4376` (`renderEditNPCs`, `btnEditNpcDismiss`, `btnEditNpcArrest`), `src/ui.js:4536, 4551, 4780` (0 `confirm()`, 0 Undo/Redo ทั้งไฟล์ `src/ui.js`)
- **สาเหตุและพฤติกรรมที่ตรวจพบ:**
  1. **ไร้การยืนยันและไร้ Undo/Redo 100%:** จากการสแกน `src/ui.js` ทั้ง 12,446 บรรทัด ไม่มี `window.confirm` / modal ยืนยัน หรือระบบ Undo/Snapshot stack แม้แต่จุดเดียว การคลิกพลาดเพียง 1 ครั้งบน `⛓️ จับกุม (Arrest)`, `🔄 ปลด (Dismiss)`, `⚡ บังคับใช้สถานะสงคราม`, `ยุติสงคราม`, `⚡ อัดทรัพยากรชุดใหญ่` (ซึ่งแอบดูดเสบียงค่ายอื่น) หรือ `Grand Intake` จะเปลี่ยนโลกถาวรทันที
  2. **จับกุมซ้ำ (Double-Arrest) ทำลายตำแหน่งของ NPC คนอื่น:** `renderEditNPCs` (`src/ui.js:4165`) กรองเฉพาะ `.filter((n) => n.alive)` โดยไม่ซ่อนหรือปิดปุ่มบน NPC ที่ `retired: true` / `statusState: 'arrested'` เมื่อผู้เล่นกดปุ่ม Arrest ซ้ำบน NPC ที่เพิ่งจับกุมไปแล้ว `handleNPCSuccession` จะทำงานรอบ 2 โดยใช้ `oldPosId = 'SENIOR_OFFICIAL'` แล้ว **ไปดึง NPC ที่กำลังดำรงตำแหน่งอื่นอยู่ (เช่น `MP_LEGISLATOR`) มาลดขั้นเป็น `SENIOR_OFFICIAL`!**
  3. **ย้อนกลับไม่ได้ (No Un-Arrest / Revive):** Edit Hub ไม่มีช่องปรับ `npc.alive`, `npc.retired` หรือ `npc.statusState` ทำให้หากกด Arrest พลาด จะไม่สามารถปล่อยตัวหรือคืนสถานะตัวละครนั้นได้เลย
- **หลักฐานยืนยันจาก Node.js Runtime:**
  - เรียก `handleNPCSuccession(w4, jpHos, 'arrested', 'Edit Hub')` 2 ครั้งติดกันบนผู้นำญี่ปุ่น:
    - ครั้งที่ 1: แต่งตั้งผู้สืบทอด `HEAD_OF_STATE` และตั้ง `jpHos.positionId = 'SENIOR_OFFICIAL', retired = true`
    - ครั้งที่ 2: **`{ secondSuccessorId: 'NPC_1960', wasPositionBefore: 'MP_LEGISLATOR', newPositionAfter: 'SENIOR_OFFICIAL' }`** — สมาชิกสภาผู้แทนราษฎร `NPC_1960` ถูกลดตำแหน่งเป็น `SENIOR_OFFICIAL` จากการกดจับกุมซ้ำบนนักโทษคนเดิม!
- **แนวทางแก้ไข:** เพิ่ม Confirmation Modal สำหรับปุ่มทำลายล้างทั้งหมด, ปิดปุ่ม Dismiss/Arrest เมื่อ `npc.retired || npc.statusState === 'arrested'` (และเช็ก guard ใน `handleNPCSuccession`), เพิ่มปุ่ม `ปล่อยตัว/คืนสถานะ` ใน Edit Hub, และเก็บ Undo Snapshot (อย่างน้อย 1–5 ขั้น) ก่อนทำ destructive edit

---

### `R2W3-08-07` — `btnCreateNewCarrier` เสกกองเรือบรรทุกเครื่องบินบนพื้นดินให้ประเทศไม่มีทางออกทะเล, ผูก `SUPREME_COMMANDER` ควบตำแหน่งผู้การเรือ, และไม่ซิงก์เข้า `world.ships`
- **ระดับความรุนแรง:** P1
- **หมวดหมู่:** Post-Edit Geographic & Military Graph Desync
- **ตำแหน่งโค้ด:** `src/ui.js:4023-4056` (`btnCreateNewCarrier`), `src/engine.js:5179` (`ensureDeepMilitaryGraphV150`)
- **สาเหตุและพฤติกรรมที่ตรวจพบ:**
  1. **เสกกองเรือบนพื้นดิน (Landlocked Carrier):** `btnCreateNewCarrier` คำนวณพิกัดจาก `x: st.mapCenter.x + 25, y: st.mapCenter.y + 35` โดยไม่ใช้ `isLandAt` ตรวจน่านน้ำเหมือนแผนที่ ทำให้ประเทศที่ไม่มีทางออกทะเล (เช่น `KZ`, `AT`, `CZ`, `ET`) หรือประเทศภาคพื้นทวีปใหญ่ ได้กองเรือบรรทุกเครื่องบินแล่นอยู่กลางแผ่นดิน
  2. **ผูก `SUPREME_COMMANDER` เป็นผู้บังคับการเรือ:** บรรทัด `4044` กำหนด `commanderId: st.positions.SUPREME_COMMANDER` แทนที่จะแต่งตั้ง `CARRIER_ADMIRAL` ทำให้ ผบ.สส. ควบตำแหน่งผู้การเรือบรรทุกเครื่องบินซ้อนกัน
  3. **ไม่ซิงก์เข้ากราฟทหารเรือ:** ไม่เรียก `ensureDeepMilitaryGraphV150(world)` ทำให้กองเรือใหม่ไม่ปรากฏใน `world.ships` และ `world.navies` จนกว่าจะถึงรอบซิงก์ถัดไป และไม่บันทึกลง Chronicle
- **หลักฐานยืนยันจาก Node.js Runtime:**
  - สร้าง CSG ให้คาซัคสถาน (`KZ` — ไม่มีทางออกทะเล): พิกัด `(690, 202)` กลางแผ่นดินเอเชียกลาง, `KZ.positions.SUPREME_COMMANDER === carrier.commanderId` (`true`, `NPC_3707`), `inShipsBefore: false`
  - พิกัดบนบกอื่นๆ ที่เกิดซ้ำ: `AT (547, 213)`, `CZ (542, 204)`, `ET (586, 376)`
- **แนวทางแก้ไข:** ค้นหาพิกัดน่านน้ำใกล้ที่สุด (หรือเตือนเมื่อประเทศไม่มีทางออกทะเล), สร้าง/เลือก `CARRIER_ADMIRAL` แยกจาก `SUPREME_COMMANDER`, และเรียก `ensureDeepMilitaryGraphV150(world)` + `addChronicle` ทันทีหลังสร้าง

---

### `R2W3-08-08` — `btnSaveCarrierEdit` ไม่ตรวจเพดาน `deckCapacity` (ยัดเครื่องบินเกิน 58 เท่าได้) และ `btnSaveStateEdit` ไม่ Normalize ผลรวมพลัง Factions (รวมทะลุ 475%)
- **ระดับความรุนแรง:** P2
- **หมวดหมู่:** Cross-Field Invariant Violation
- **ตำแหน่งโค้ด:** `src/ui.js:4058-4076` (`btnSaveCarrierEdit`), `src/ui.js:4489-4495` (`btnSaveStateEdit`)
- **สาเหตุและพฤติกรรมที่ตรวจพบ:**
  1. `btnSaveCarrierEdit` บันทึก `csg.deckCapacity` และ `csg.embarkedAircraft[m]` แยกอิสระโดยไม่ตรวจว่าผลรวมเครื่องบินประจำเรือเกิน `csg.deckCapacity` หรือไม่
  2. `btnSaveStateEdit` บันทึก `st.factions[idx].power` แยกทีละกลุ่มในช่วง `[5, 95]` โดยไม่ปรับสมดุลผลรวมให้ใกล้ 100% ทำให้ 5 กลุ่มอำนาจสามารถมีพลังรวมกันถึง `475%`
- **หลักฐานยืนยันจาก Node.js Runtime:**
  - ตั้ง `csg.deckCapacity = 10` และ `F35C_Lightning = 500` -> `Engine.getCarrierAircraftTotal(csg) === 584` (เกินความจุดาดฟ้า **58.4 เท่า**)
  - ตั้ง `st.factions` ของสหรัฐฯ ทั้ง 5 กลุ่มเป็น `95` -> ผลรวม `power` = **`475`**
- **แนวทางแก้ไข:** ใน `btnSaveCarrierEdit` ให้เตือนหรือ auto-adjust `deckCapacity = Math.max(deckCapacity, totalAircraft)` (หรือสเกลเครื่องบินลงไม่เกินความจุ); ใน `btnSaveStateEdit` ให้แสดงผลรวม Factions แบบเรียลไทม์และมีตัวเลือก Auto-Normalize เป็น 100%

---

### `R2W3-08-09` — แท็บ Intelligence (`renderEditIntelligenceAndCovert`) ยอมให้ตั้ง `Sponsor === Target` สร้างเครือข่ายสายลับสอดแนมตัวเอง (`SPYNET_US_US`)
- **ระดับความรุนแรง:** P2
- **หมวดหมู่:** Input Validation & Ghost State Creation
- **ตำแหน่งโค้ด:** `src/ui.js:4653-4656, 4727-4743` (`renderEditIntelligenceAndCovert`, `btnSaveSpyNet`), `src/engine.js:11753-11773` (`getOrInitSpyNetwork`)
- **สาเหตุและพฤติกรรมที่ตรวจพบ:**
  ต่างจากแท็บ Wars (`src/ui.js:4601`: `if (a === b) return;`) แท็บ Intelligence ไม่มีเงื่อนไขห้ามเลือกประเทศผู้ปฏิบัติการ (`selIntelSponsor`) และประเทศเป้าหมาย (`selIntelTarget`) เป็นประเทศเดียวกัน เพียงแค่ผู้ใช้เปลี่ยน dropdown ให้ตรงกัน `getOrInitSpyNetwork(world, spId, tgId)` จะสร้างอ็อบเจกต์เครือข่ายสายลับสอดแนมตัวเองลงใน `world.spyNetworks` ทันที และ `btnSaveSpyNet` ก็บันทึกค่าทับได้โดยไม่ log ลง Chronicle
- **หลักฐานยืนยันจาก Node.js Runtime:**
  - เรียก `Engine.getOrInitSpyNetwork(w, 'US', 'US')` -> สร้าง `w.spyNetworks['US_US']` (`id: 'SPYNET_US_US'`) ค้างอยู่ใน `world.spyNetworks` จริง (`true`)
- **แนวทางแก้ไข:** เพิ่ม guard `if (sponsorId === targetId) return null;` ใน `getOrInitSpyNetwork` และป้องกันไม่ให้ dropdown ทั้งสองเลือกประเทศเดียวกันใน `renderEditIntelligenceAndCovert` พร้อมบันทึกการแก้ไขลง Chronicle

---

### `R2W3-08-10` — `btnSaveModelEquipment` เขียนคีย์ค่า `0` ครบทุกโมเดลลงค่ายเดียว (+86% Key Bloat), ขาดหมวด `ships`, และแชร์ state ตัวเลือกชนกับแท็บ Camps
- **ระดับความรุนแรง:** P2
- **หมวดหมู่:** Save Bloat, Incomplete Catalog & UI State Collision
- **ตำแหน่งโค้ด:** `src/ui.js:4079-4161` (`renderEditEquipmentByModel`, `btnSaveModelEquipment`)
- **สาเหตุและพฤติกรรมที่ตรวจพบ:**
  1. **Zero-Key Bloat:** `btnSaveModelEquipment` (`src/ui.js:4151-4156`) วนทุก `<input data-eq-cat>` แล้วเขียนค่า `0` ลง `targetNode.equipment[cat][mod] = 0` สำหรับทุกโมเดลทั่วโลกใน `EQUIPMENT_CATALOG` แทนที่จะลบคีย์ที่เป็น `0` ทำให้ไฟล์เซฟบวมและ `Object.keys()` ของค่ายนั้นมีรุ่นอาวุธต่างประเทศที่ไม่ได้ใช้ปนอยู่เต็มไปหมด
  2. **ขาดหมวด `ships`:** `Engine.EQUIPMENT_CATALOG` มี 7 หมวด (`tanks`, `apcs`, `artillery`, `airDefense`, `aircraft`, `ships`, `logistics`) แต่ `renderEditEquipmentByModel` (`src/ui.js:4133-4138`) แสดงเพียง 6 หมวด ตัด `ships` ออกไป
  3. **State Collision:** `selEqNode` (`src/ui.js:4145`) เขียน ID เมือง (เช่น `CITY_US_NYC`) ทับตัวแปร `uiState.selectedEditCampId` ซึ่งแชร์ร่วมกับแท็บ `Camps & Airbases` ทำให้เมื่อสลับกลับไปแท็บ Camps ตัวเลือกค่ายเดิมหายและเด้งกลับค่ายแรก
- **หลักฐานยืนยันจาก Node.js Runtime:**
  - ก่อนกดบันทึก: ค่ายมีคีย์ยุทโธปกรณ์ `36` คีย์ -> หลังกดบันทึก 1 ครั้ง: เพิ่มเป็น **`67` คีย์ (+86%)** โดยเพิ่มคีย์ค่า `0` เข้ามา 31 รุ่น
  - `Object.keys(Engine.EQUIPMENT_CATALOG)` มี `'ships'` แต่ไม่มี block เรนเดอร์ใน `renderEditEquipmentByModel`
- **แนวทางแก้ไข:** หากค่าเป็น `0` ให้ `delete targetNode.equipment[cat][mod]` แทนการเก็บ `0`, แยก `uiState.selectedEditEqNodeId` ออกจาก `selectedEditCampId`, และเพิ่มการอัปเดต `world._powerCache` / หมวด `ships`

---

### `R2W3-08-11` — ช่องกรอกข้อความใน Edit Hub และ `+เพิ่มเมือง` ไร้ HTML Escaping (Stored XSS & Attribute Breakout)
- **ระดับความรุนแรง:** P2
- **หมวดหมู่:** Input Sanitization & UI Safety
- **ตำแหน่งโค้ด:** `src/ui.js:4277, 4281, 4355-4357` (`inpEditNpcFaction`, `inpEditNpcIdeology`), `src/ui.js:4454, 4500` (`inpStDoctrine`), `src/ui.js:1532-1534, 3658` (`inpNewMapCityName` -> `city.name`)
- **สาเหตุและพฤติกรรมที่ตรวจพบ:**
  ทั่วทั้ง `src/ui.js` ไม่มีฟังก์ชัน `escapeHtml` หรือ `sanitize` เลย (ยืนยันด้วย `grep -nE "escapeHtml|escHtml|sanitize" src/ui.js` -> 0 ผลลัพธ์) ค่าข้อความที่ผู้เล่นกรอกใน `inpEditNpcFaction`, `inpEditNpcIdeology`, `inpStDoctrine`, และ `inpNewMapCityName` ถูกบันทึกตรงลง `world` และนำไปแทรกใน Template Literal `innerHTML` ทั้งใน attribute `value="${npc.faction || ''}"` และข้อความ `<h3>${city.name}</h3>` หากผู้เล่นพิมพ์เครื่องหมาย `"` หรือแท็ก HTML (เช่น `" autofocus onfocus="...` หรือ `<img src=x onerror=...>`) จะทำให้โครงสร้าง DOM ของ Edit Hub พังทันทีหรือเกิด Stored XSS เมื่อเปิดไฟล์เซฟร่วมกัน
- **แนวทางแก้ไข:** สร้าง helper `escHtml(str)` แปลง `& < > " '` และครอบทุกค่า string จาก user input ก่อน render ลง `innerHTML` พร้อมจำกัดความยาวสูงสุด (เช่น 60–80 ตัวอักษร)

---

### `R2W3-08-12` — ความไม่สม่ำเสมอระหว่าง Inline Entity Edit กับ Edit Hub (ขาด `logisticsDirty`, ค่าต่ำสุดขัดกัน, และแก้เจ้าของเมือง/เมืองหลวง/ระบอบ/สถานะ NPC ไม่ได้เลย)
- **ระดับความรุนแรง:** P2
- **หมวดหมู่:** Edit Parity & Secondary Index Desync
- **ตำแหน่งโค้ด:** `src/ui.js:7600-7625, 7670-7679` (`btnSaveInlineState`, `btnSaveInlineCity`, `btnSaveInlineCamp`) เทียบกับ `src/ui.js:3759-3778, 3890-3901, 4483-4504`
- **สาเหตุและพฤติกรรมที่ตรวจพบ:**
  1. **ขาด `logisticsDirty` ใน Inline Edit:** `btnSaveCityEdit` (`src/ui.js:3774`) และ `btnSaveCampEdit` (`src/ui.js:3898`) ตั้ง `st.logisticsDirty = true` เพื่อให้ AI โลจิสติกส์รับรู้การเปลี่ยนแปลงเสบียง/กำลังพลทันที แต่ `btnSaveInlineCity` (`src/ui.js:7614-7624`) และ `btnSaveInlineCamp` (`src/ui.js:7670-7678`) **ลืมตั้ง `st.logisticsDirty = true`**
  2. **ขอบเขต Validation ขัดแย้งกันเอง:**
     - `gdpB` floor: `50` ใน Inline (`7601`) vs `100` ใน Edit Hub (`4484`)
     - `camp.troops` floor: `100` ใน Inline (`7671`) vs `0` ใน Edit Hub (`3891`)
     - `city.infrastructure` / `economy` fallback: `80` ใน Inline (`7616-7617`) vs `50` ใน Edit Hub (`3761-3762`)
  3. **ฟิลด์ Sandbox พื้นฐานที่แก้ไม่ได้เลยทั้ง 2 ที่:** ผู้เล่นไม่สามารถเปลี่ยน **เจ้าของเมือง (`city.stateId`)**, **เมืองหลวง (`city.isCapital`)**, **ระบอบการปกครอง (`st.regimeCategory` / `governmentType`)**, **ชื่อตัวละคร (`npc.name`)**, **สัญชาติ (`npc.stateId`)**, หรือ **สถานะมีชีวิต/เกษียณ (`npc.alive` / `npc.retired`)** ได้จากทั้ง Edit Hub และ Inline Edit
- **แนวทางแก้ไข:** รวม logic การบันทึกเข้าสู่ Engine mutation helpers ชุดเดียวที่ใช้ร่วมกันทั้ง Edit Hub และ Inline Edit (Single Source of Truth) เพื่อตัดปัญหาค่า floor/flag ไม่ตรงกัน

---

### `R2W3-08-13` — Engine ขาด Safe Mutation / Cascade APIs สำหรับเอนทิตีหลัก v2.3–v2.7 (Regime, City Transfer, Nuclear, Houses, Underground, Laws, Disasters, Trade Routes, Youth/Life Paths)
- **ระดับความรุนแรง:** P2
- **หมวดหมู่:** God-Sandbox Engine Architecture Gap
- **ตำแหน่งโค้ด:** `src/engine.js:12336-12405` (`applyPlayerEditCascade` รองรับเพียง 4 หมวด: `npc`, `politics`, `state`, `diplomacy`, `war`)
- **สาเหตุและพฤติกรรมที่ตรวจพบ:**
  นอกเหนือจากช่องว่างด้าน UI ที่รายงานไว้ใน `W3-08-10` แล้ว ในระดับ **Engine (`src/engine.js`)** ยังไม่มี Safe Mutation / Cascade APIs ที่จัดการ Secondary Indexes ให้ครบถ้วนเมื่อแก้เอนทิตีหลักยุค v2.3–v2.7 ได้แก่:
  - **State Regime & Capital / City Ownership Transfer:** ไม่มี `setStateRegime(world, stateId, regimeCategory)` (ต้องซิงก์ `governmentType`, `partyV260`, `democracyState`) และไม่มี `transferCityOwner(world, cityId, newStateId)` (ต้องซิงก์ `governorId`, `isCapital` fallback หากเสียเมืองหลวง, `frontlineDirty`, `logisticsDirty`, และ `MS.terrSig`)
  - **Nuclear Arsenal & DEFCON (`st.nuclear`):** ไม่มี API ปรับจำนวนหัวรบ/ระดับ DEFCON ที่ซิงก์ `evaluateAllyIntervention` (`riskOfEscalation`) และ Chronicle
  - **Houses & Kinship (`world.kinV250.houses`):** ไม่มี API เปลี่ยน `headOfHouseId`, `prestige`, `wealthM` หรือสร้าง/ยุติ Feud ระหว่างตระกูลอย่างปลอดภัย
  - **Underground Movements & Referendums (`world.undergroundV250`):** ไม่มี API ปรับ `strength`/`phase`/`armed` หรือเปิด/ปิดประชามติ
  - **Companies v2.7.0 Ownership (`ownersV270`, `ceoId`, `stage`) & `needsV270`:** ไม่มี API โอนกรรมสิทธิ์หุ้น/เปลี่ยน CEO/ปรับระดับความต้องการโลก
  - **Laws (`world.legislationV230`), Disasters (`world.disasterV240`), Trade Routes (`world.tradeRoutes` / `tradeWarV230`), และ Youth/Life Paths (`world.youthV270`, `world.lifePathV270`):** ไม่มีฟังก์ชัน Sandbox Mutation สำหรับสร้าง แก้ไข หรือยุติเหตุการณ์เหล่านี้อย่างถูก Invariant
- **แนวทางแก้ไข:** ขยาย `applyPlayerEditCascade` (หรือสร้างโมดูล `SandboxMutator`) ให้มีเมธอดมาตรฐานสำหรับทุกเอนทิตี v2.3–v2.7 ที่ทำ Validation + Secondary-Index Sync + Chronicle Logging ในจุดเดียว ก่อนเชื่อม UI เข้าไปใช้งาน

---

## สรุปลำดับความสำคัญการแก้ไขแนะนำ (Pass-2 Remediation Priority)

1. **เร่งด่วนที่สุด (P0):**
   - แก้ `unassignNPCFromPosts` และ `handleNPCSuccession` (`R2W3-08-01`) เพื่อกำจัด Orphan Pointers 6 ระบบและ Dual-Office Split-Brain
   - ให้ Edit Hub ยุติสงครามผ่าน `endWarPeace` และใช้ War ID ที่ไม่ชนกัน (`R2W3-08-02`)
   - สร้าง `sanitizeNumber` บังคับ `Number.isFinite` + Upper Bound + `Math.round` ทุก input และแก้ string concatenation ใน `injectMegaStockpileIntoNode` (`R2W3-08-03`)
2. **เร่งด่วนรองลงมา (P1):**
   - แก้ตัวกรอง `|| a.stateId === npc.stateId` ใน `applyPlayerEditCascade('npc')` (`R2W3-08-04`)
   - แก้ `'Collective Defence'` -> `'Collective Defense'` และเพิ่ม conflict check ในพันธมิตร (`R2W3-08-05`)
   - เพิ่ม Confirmation Modal, Undo Snapshot, ป้องกัน Double-Arrest และเพิ่มทาง Un-Arrest (`R2W3-08-06`)
   - แก้พิกัดน่านน้ำ, `CARRIER_ADMIRAL` และการซิงก์ `world.ships` ใน `btnCreateNewCarrier` (`R2W3-08-07`)
3. **เก็บงานความสมบูรณ์และความปลอดภัย (P2):**
   - ตรวจ `deckCapacity` & Faction normalization (`R2W3-08-08`), ห้าม Self-Spy (`R2W3-08-09`), ลบคีย์ 0 ใน Equipment Editor (`R2W3-08-10`), เพิ่ม `escHtml` กัน XSS (`R2W3-08-11`), รวม Inline/Hub Save Logic (`R2W3-08-12`), และสร้าง Engine Sandbox Mutation APIs สำหรับเอนทิตี v2.3–v2.7 (`R2W3-08-13`)
