# Wave 1 Re-Audit: Intel, Covert Ops, Cyber, Space, Proxy Wars & Nuclear (`W1R-10`)

- **เป้าหมายการตรวจ:** `world2026_dev/src/engine.js` และ `world2026_dev/src/ui.js` (World 2026 v2.7.1, **READ-ONLY**)
- **ขอบเขต:** ข่าวกรอง (Intel), ปฏิบัติการลับ (Covert Ops), สงครามไซเบอร์ (Cyber), อวกาศ (Space), สงครามตัวแทน (Proxy Wars), การลอบสังหาร/การแปรพักตร์ (Assassination/Defection) และนิวเคลียร์ (Nuclear)
- **เกณฑ์การตรวจซ้ำ (Post-Wave-1 Vision):**
  1. **100% Strict Neutrality:** ไม่มีข้อยกเว้นสำหรับ `playerStateId` / `'TH'` หรือรายชื่อรัฐ/แพะรับบาปแบบฮาร์ดโค้ด
  2. **100% Organic & Natural Emergence:** ขับเคลื่อนด้วยความขัดแย้งจริง (`relations`), ขีดความสามารถ, และทรัพยากร ไม่ใช้สคริปต์ตายตัวหรือลำดับอาเรย์
  3. **Pure Observer Autonomy:** ทุกระบบทำงานอัตโนมัติ 100% โดยไม่ถูกปิดหรือยกเว้นด้วยสวิตช์ผู้เล่น (`aiSandbox === false`)
- **หมายเหตุ:** รายงานนี้คัดเฉพาะ **ข้อค้นพบใหม่** ที่ไม่ซ้ำกับ `W1-10-01` ถึง `W1-10-11` ในรายงาน Wave 1 เดิม

---

### `W1R-10-01` — `aiSandbox === false` และ `playerStateId` ('TH') ยังคงยกเว้นรัฐตัวเอกในระบบลอบสังหาร การแปรพักตร์ และปิดวงจรข่าวกรองลับ

**ระดับความรุนแรง:** P1

**ตำแหน่งที่พบ:**
- `ensureTrackers` (`src/engine.js:6111-6112`)
- `toggleAutonomousSandbox` (`src/engine.js:7872-7876`)
- `runDefectionCycleV240` (`src/engine.js:23801`)
- `runAssassinationCycleV240` (`src/engine.js:24321`, `24350`)
- วงจรข่าวกรองลับ 35 วันใน `stepDay` (`src/engine.js:12719`)
- `runAutonomousFullAgencyCycleV271` (`src/engine.js:40771`)
- `renderControlStrips` (`src/ui.js:1945`, `1955-1959`)

**สาเหตุ (Root Cause):**
แม้ v2.7.1 จะบังคับ `world.autonomousSandbox = true` ใน `runAutonomousFullAgencyCycleV271` (`L40771`) และแสดงป้าย `👁️ โหมดเฝ้ามองอิสระ (AI 100%)` ใน UI (`src/ui.js:1945`) แต่ระบบยังคงตั้งค่าเริ่มต้น `world.playerStateId = 'TH'` (`L6112`) และยังเปิดปุ่มสลับ `btnToggleAiTop` (`src/ui.js:1955-1959`) ที่เรียก `toggleAutonomousSandbox` เปลี่ยน `world.aiSandbox` เป็น `false` ได้ ส่งผลให้เมื่อ `world.aiSandbox === false`:
1. `runAssassinationCycleV240` ข้ามรัฐ `playerStateId` (`'TH'`) ทั้งในการตกเป็นเป้าหมาย/ผู้วางแผนลอบสังหารข้ามชาติ (`FOREIGN_OP`, `L24321`) และแผนลอบสังหารภายใน (`DOMESTIC_COUP_PLOT`, `L24350`)
2. `runDefectionCycleV240` (`L23801`) ยกเว้นเจ้าหน้าที่ของ `'TH'` จากการแปรพักตร์ (และทำให้ไม่เกิดแผนล่าผู้ทรยศ `TRAITOR_HUNT` ใน `'TH'`)
3. วงจรปฏิบัติการข่าวกรองลับทุก 35 วัน (`L12719`: `if (t % 35 === 19 && world.aiSandbox !== false)`) ถูกปิดทั้งโลกทันที

**แนวทางแก้ไข:**
ถอดเงื่อนไข `world.aiSandbox === false && st.id === world.playerStateId` ออกจาก `runDefectionCycleV240` และ `runAssassinationCycleV240` ทั้งหมด รวมถึงถอด `world.aiSandbox !== false` ออกจากวงจรข่าวกรองลับ 35 วัน (`L12719`) เพื่อให้ทุกประเทศรวมถึง `'TH'` อยู่ภายใต้กฎเกณฑ์เดียวกัน 100%

---

### `W1R-10-02` — วงจรข่าวกรองลับ 35 วันผูกติดกับ `actor.rivalries` แบบคงที่ตั้งแต่วันแรก ไม่สนความสัมพันธ์จริงและตัดปฏิบัติการสำคัญออก

**ระดับความรุนแรง:** P1

**ตำแหน่งที่พบ:**
- วงจรข่าวกรองลับ 35 วัน (`src/engine.js:12719-12728`)
- `COVERT_ACTION_SPECS_V200` (`src/engine.js:10285-10296`)

**สาเหตุ (Root Cause):**
ใน `L12719-12728` ระบบคัดเลือกผู้ปฏิบัติการจาก `s.rivalries && s.rivalries.length > 0` และสุ่มเป้าหมายจาก `rng.pick(actor.rivalries)` โดยตรง ซึ่งอาเรย์ `rivalries` เป็นค่าคงที่ตั้งแต่เริ่มเกม ไม่สะท้อนพลวัตโลกจริง:
1. รัฐที่มี `rivalries: []` (เช่น `TH`, `SG`, `AE`, `MY`, `IT`, `ES`, `MX`, `ZA`, `NG` รวมถึงรัฐเกิดใหม่จากการแบ่งแยกดินแดน) **ไม่สามารถเริ่มปฏิบัติการข่าวกรองลับในวงจรนี้ได้เลยตลอดเกม**
2. หากเกิดสงคราม (`War`) หรือความเป็นปรปักษ์ (`Hostile`) ใหม่ระหว่างรัฐที่ไม่ได้อยู่ใน `rivalries` ตั้งแต่วันแรก AI จะไม่ส่งสายลับใส่กัน และในทางกลับกัน รัฐที่เป็นพันธมิตรกันแล้ว (`Alliance`) แต่ยังติดชื่อใน `rivalries` จะยังจารกรรมกันเอง
3. ไม่มีการตรวจ `!target.isExiled` ก่อนเรียก `executeCovertIntelOp`
4. `opPool` (`['spy_network', 'informants', 'industrial_espionage', 'influence_operation', 'political_contacts']`) ตัด `'sabotage'`, `'military_contacts'`, `'covert_funding'` และ `'counterintelligence'` ออก ทำให้ AI ในวงจรนี้ไม่เคยทำลายคลังอาวุธหรือทำปฏิบัติการต่อต้านข่าวกรอง

**แนวทางแก้ไข:**
เปลี่ยนการเลือกเป้าหมายในวงจร 35 วันให้ค้นหาจาก `relations` จริงของทุกรัฐที่ `!s.isExiled` (เช่น `status === 'War' || status === 'Hostile' || score < 45` และ `!target.isExiled`) พร้อมเลือก `opType` ตามบริบท (เช่น ใช้ `sabotage`/`military_contacts` เมื่อมีสงคราม และ `counterintelligence` เมื่อถูกลอบวางสายลับ)

---

### `W1R-10-03` — `ensureDiplomacyAndIntelV200` ฮาร์ดโค้ดปฏิบัติการข่าวกรองเริ่มต้นรวมคู่ `TH -> MM` แบบตายตัว

**ระดับความรุนแรง:** P1

**ตำแหน่งที่พบ:**
- `ensureDiplomacyAndIntelV200` (`src/engine.js:11718-11750`)

**สาเหตุ (Root Cause):**
ทุกครั้งที่ `world.intelligenceOps.length === 0` ฟังก์ชันจะยัดเยียด `seedPairs` แบบตายตัว 5 คู่ (`US->CN`, `CN->US`, `IL->IR`, `RU->UA` และ `TH->MM` ประเภท `informants` ค่า `informantLoyalty: 76, agentRisk: 22`) โดยเฉพาะคู่ `TH -> MM` ที่ถูกสร้างเป็นพิเศษทั้งที่ `'TH'` มี `rivalries: []` ในวันเริ่มต้น (มีเพียง `'MM'` ที่ตั้ง `rivalries: ['TH']`) ถือเป็นการเขียนสคริปต์เอนเอียงให้รัฐตัวเอกมีเครือข่ายข่าวกรองล่วงหน้าโดยไม่ผ่านกลไกโลก

**แนวทางแก้ไข:**
ลบ `seedPairs` แบบฮาร์ดโค้ดออก และให้ระบบข่าวกรองเริ่มต้นถูกสร้างขึ้นแบบออร์แกนิกจากความสัมพันธ์ `Hostile`/`War` จริงและค่าขีดความสามารถข่าวกรองของแต่ละรัฐแทน

---

### `W1R-10-04` — การวนลูปแบบคงที่และ `break` ทันทีใน `runAssassinationCycleV240` ทำให้รัฐลำดับต้นผูกขาดแผนลอบสังหาร

**ระดับความรุนแรง:** P1

**ตำแหน่งที่พบ:**
- `runAssassinationCycleV240` (`src/engine.js:24319-24376`)

**สาเหตุ (Root Cause):**
ทั้งบล็อก `FOREIGN_OP` (`L24319-24344`) และ `DOMESTIC_COUP_PLOT` (`L24348-24375`) วนลูป `allLive = Object.values(world.states).filter(...)` ตั้งแต่ดัชนีที่ `0` (`TH`, `US`, `CN`, `RU`...) และสั่ง `break;` ทันทีเมื่อสร้างแผนได้ 1 แผนภายใต้โควตาโลก `plots.length < 8` โดยไม่มีการสุ่มตำแหน่งเริ่มต้น (`stStart`) หรือเรียงลำดับตามระดับวิกฤตจริง ส่งผลให้รัฐที่อยู่ท้ายตาราง (`ET`, `NG`, `ZA`, `UA` และรัฐเกิดใหม่) แทบไม่มีโอกาสเกิดเหตุการณ์ลอบสังหารเลย

**แนวทางแก้ไข:**
สุ่มจัดลำดับหรือหมุนจุดเริ่มต้นของ `allLive` ด้วย `SeededRNG` ในแต่ละรอบ หรือเรียงลำดับตามแรงจูงใจจริง (เช่น ระดับ `War`/`Hostile` หรือวิกฤตเสถียรภาพภายใน) แทนการใช้ลำดับการประกาศในอ็อบเจกต์

---

### `W1R-10-05` — การโยนความผิด (`FALSE_FLAG`) ใน `rollAssassinationAttributionV240` ฮาร์ดโค้ด `'US'` เป็นแพะรับบาปสำรอง

**ระดับความรุนแรง:** P1

**ตำแหน่งที่พบ:**
- `rollAssassinationAttributionV240` (`src/engine.js:23886-23899`)

**สาเหตุ (Root Cause):**
ที่บรรทัด `23893` เมื่อผลการสืบสวนออกเป็น `FALSE_FLAG` ระบบกำหนด `attributedStateId: rivalId || 'US'` ซึ่งหากรัฐผู้เสียหายไม่มีคู่แค้นใน `otherIds` (หรือ `victimState` เป็น `null`) ระบบจะโยนความผิดให้ `'US'` โดยอัตโนมัติ แม้ `'US'` จะเป็นพันธมิตรหรือถูกลบสถานะไปแล้วก็ตาม (`isExiled`)

**แนวทางแก้ไข:**
เมื่อไม่พบ `rivalId` ให้เลือกจากรัฐที่ `!isExiled`, ไม่ใช่ `sponsorId` หรือ `victimId`, และมีคะแนนความสัมพันธ์กับเหยื่อต่ำที่สุด (หรือไม่ใช่พันธมิตร) แทนการฮาร์ดโค้ด `'US'`

---

### `W1R-10-06` — ชมรมคว่ำบาตรนิวเคลียร์ 7 ชาติฮาร์ดโค้ด และการจำกัดหัวรบ/การพัฒนาที่ไม่สมจริง

**ระดับความรุนแรง:** P2

**ตำแหน่งที่พบ:**
- `INITIAL_NUCLEAR_WARHEADS` (`src/engine.js:4327-4334`)
- `advanceNuclearProgram` (`src/engine.js:4554-4585`, โดยเฉพาะ `L4572`)
- `runAutonomousFullAgencyCycleV271` (`src/engine.js:40905-40920`)

**สาเหตุ (Root Cause):**
1. **รายชื่อผู้คว่ำบาตรตายตัว:** `L4572` ใช้ลิสต์ฮาร์ดโค้ด `['US', 'EU', 'CN', 'RU', 'DE', 'FR', 'GB'].forEach(...)` ซึ่งรวมเยอรมนี (`DE`) ที่ไม่มีอาวุธนิวเคลียร์ไว้ในกลุ่มผู้ลงโทษ แต่กลับละเลยมหาอำนาจนิวเคลียร์อื่น (`IN`, `PK`, `IL`) และไม่ตรวจสอบ `!world.states[spId].isExiled`
2. **รายชื่อและเพดานหัวรบไม่สมดุล:** `INITIAL_NUCLEAR_WARHEADS` ระบุเฉพาะ `US, RU, CN, EU, GB, IN` (ขาด `PK`, `IL`, `KP`) ขณะที่ `runAutonomousFullAgencyCycleV271` (`L40908`) คัดรัฐที่ `warheads < 60` ทำให้มหาอำนาจเดิมไม่ปรับเพิ่มหัวรบ ส่วนรัฐใหม่ที่พัฒนาสำเร็จผ่าน `advanceNuclearProgram` สามารถกระโดด `0 -> 50 -> 100` ได้ใน 2 ครั้ง (จ่ายครั้งละ `$55B`) โดยไม่ต้องมีแร่ยูเรเนียมหรือระดับเทคโนโลยีวิจัยรองรับ

**แนวทางแก้ไข:**
ให้การคว่ำบาตรนิวเคลียร์เกิดจากรัฐมหาอำนาจ/ภาคีที่ `!isExiled` และมี `relations[proliferator].score < 60` แบบไดนามิก และเชื่อมโยงการพัฒนาใน `advanceNuclearProgram` เข้ากับทรัพยากรยูเรเนียม (`uranium`) และเทคโนโลยี (`nuclearTech`)

---

### `W1R-10-07` — สงครามไซเบอร์และโครงการอวกาศขาดการตรวจขีดความสามารถ/สถานะ `isExiled` และตรวจเพดานดาวเทียมผิดประเภท

**ระดับความรุนแรง:** P2

**ตำแหน่งที่พบ:**
- `executeCyberWarfareOp` (`src/engine.js:4600-4622`)
- `ensureStateWorldSystems` (`src/engine.js:8493-8505`)
- `launchSatelliteMission` (`src/engine.js:9808-9822`)
- `runAutonomousFullAgencyCycleV271` (`src/engine.js:40808-40833`)

**สาเหตุ (Root Cause):**
1. **ไซเบอร์:** `executeCyberWarfareOp` (`L4608`) เมื่อไม่ได้ระบุ `targetStateId` จะเลือกเป้าหมายจาก `Object.values(world.states)` โดยไม่กรอง `!s.isExiled` และใน `runAutonomousFullAgencyCycleV271` (`L40823-40833`) ตรวจเพียง `cyberPower >= 60` โดยไม่ตรวจงบประมาณ (`treasuryB`) หรือระดับการป้องกันไซเบอร์ของเป้าหมาย
2. **อวกาศ:** `L40810` และ `launchSatelliteMission` ตรวจเงื่อนไข `reconSatellites < 24` สำหรับการปล่อยดาวเทียม **ทุกประเภท** (รวมถึง `commsSatellites` และ `navSatellites`) ทำให้ `commsSatellites`/`navSatellites` เพิ่มได้ไม่จำกัดตราบใดที่ `reconSatellites < 24` และหาก `reconSatellites >= 24` จะปล่อยดาวเทียมสื่อสาร/นำร่องไม่ได้เลย นอกจากนี้ `L8494` ยังกำหนด `spaceTier` จากอาเรย์ชื่อประเทศแบบตายตัว

**แนวทางแก้ไข:**
กรอง `!s.isExiled` ใน `executeCyberWarfareOp`, แยกเพดานดาวเทียมตามประเภทจริง (`reconSatellites`, `commsSatellites`, `navSatellites`), และคำนวณ `spaceTier` จากระดับ `spaceTech` และ `gdpB` แทนรายชื่อประเทศคงที่

---

### `W1R-10-08` — `executeForeignPoliticalInfluence` และ `executeMilitaryIntelOp` ขาดการตรวจ `isExiled` และเขียนทับ `foreignSponsorId`

**ระดับความรุนแรง:** P2

**ตำแหน่งที่พบ:**
- `executeForeignPoliticalInfluence` (`src/engine.js:11337-11395`)
- `executeMilitaryIntelOp` (`src/engine.js:11634-11695`)

**สาเหตุ (Root Cause):**
1. `executeForeignPoliticalInfluence` (`L11337`) ไม่ตรวจสอบ `!sponsor.isExiled` และ `!target.isExiled` (รัฐพลัดถิ่นสามารถแทรกแซงหรือถูกแทรกแซงการเมืองภายในได้ตามปกติ) อีกทั้ง `target.underground.foreignSponsorId = sponsorStateId` (`L11383`) เก็บผู้สนับสนุนได้เพียงรายเดียว ทำให้ผู้แทรกแซงรายล่าสุดเขียนทับรายก่อนหน้าทั้งหมด และ `L11385` ปรับ `authoritarianOpposition` โดยไม่ตรวจระบอบการปกครอง
2. `executeMilitaryIntelOp` (`L11634`) ขาดการตรวจสอบ `!actor.isExiled` และ `!target.isExiled` (เพิ่มเติมจากเรื่อง self-target ที่บันทึกไว้แล้วใน `W1-10-08`)

**แนวทางแก้ไข:**
เพิ่มการตรวจสอบ `!actor.isExiled && !target.isExiled` ในทั้งสองฟังก์ชัน และเปลี่ยน `target.underground.foreignSponsorId` ให้รองรับโครงสร้างหลายผู้สนับสนุน (เช่นอ็อบเจกต์หรืออาเรย์แยกตาม `sponsorStateId`)
