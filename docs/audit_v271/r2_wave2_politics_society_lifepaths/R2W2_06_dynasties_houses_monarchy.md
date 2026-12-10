# รายงานการตรวจสอบเชิงลึก รอบที่ 2 (Pass-2 Deep Forensic Re-Audit) — R2W2-06: ราชวงศ์ ตระกูล การสืบสันตติวงศ์ การเปลี่ยนผ่านระบอบ และความแค้นสายเลือด

**โปรเจกต์:** World 2026 v2.7.1 (`src/engine.js`)  
**ผู้ตรวจสอบ:** Auditor R2W2-06 (Pass-2 Deep Forensic Re-Audit — Read-Only)  
**วันที่ตรวจสอบ:** 2026-12-10  
**ฐานเปรียบเทียบเพื่อหลีกเลี่ยงความซ้ำซ้อน:** ตรวจสอบ `W2_06_dynasties_houses_monarchy.md` (13 รายการเดิม `W2-06-01` ถึง `W2-06-13`) แล้ว **รายงานฉบับนี้ประกอบด้วยข้อบกพร่องใหม่ทั้งหมด 11 รายการที่ไม่ซ้ำกับรอบที่ 1**  
**กรอบการประเมินหลัก:** ความสมบูรณ์ของกราฟเครือญาติ (`kinV250`), พลวัตความมั่งคั่งและเกียรติยศของตระกูล, การเปลี่ยนผ่านระบอบราชาธิปไตย ↔ สาธารณรัฐ, การรวมรัฐ, กลไกความแค้นสายเลือด, หลัก **100% Strict Neutrality** และ **100% Organic Emergence**

---

## สรุปภาพรวมผลการตรวจสอบ (Executive Summary)

จากการตรวจสอบซอร์สโค้ดแบบอ่านอย่างเดียว (`src/engine.js`) ร่วมกับการรันชุดทดสอบเชิงนิติวิทยาศาสตร์ใน Node.js (Bootstrap Tick 0, 5-Year Soak 1,825 ticks บน Seed `202611717`, การตรวจจับจังหวะ `tick % 60 === 0`, การทดสอบ Save/Load JSON Round-Trip, การเปลี่ยนผ่านระบอบ `Monarchy ↔ Republic`, การรวมชาติ `executeStateUnification`, การลอบสังหารโดยสายลับต่างชาติ และการปะทุความแค้นระดับ ≥ 70) พบข้อบกพร่องใหม่ที่ยืนยันผลได้ 100% ทั้งหมด **11 รายการ** แบ่งตามระดับความรุนแรงดังนี้:

| ระดับความรุนแรง | จำนวน | ประเด็นหลักที่ค้นพบใหม่ในรอบที่ 2 |
|---|---:|---|
| **P0 (Critical)** | 1 | การปนเปื้อน `st._royalHouseIdV250` ลงในสาธารณรัฐ/เผด็จการทุกแห่งหลังเปลี่ยนผู้นำ ทำให้รัฐประหารในสาธารณรัฐถูกตัดสินว่า "โค่นล้มราชบัลลังก์" (`R2W2-06-01`) |
| **P1 (High)** | 7 | เด็ก 1 คนโคลนตัวเองเกิดเป็น 2 NPC พร้อมเบิ้ลมรดกหลัง Save/Load (`R2W2-06-02`), เปลี่ยนระบอบราชาธิปไตย↔สาธารณรัฐไม่ซิงค์ราชวงศ์ + One-Way Ratchet ทำราชาธิปไตยสูญพันธุ์ทางเดียว (`R2W2-06-03`), การรวมชาติสร้าง 2 ราชวงศ์ซ้อนในรัฐเดียว/ทิ้งราชวงศ์ในสาธารณรัฐ (`R2W2-06-04`), `ensureDynastyTracking` (v1.1) เขียนทับเกียรติยศ 1,267 ตระกูลทุก 60 วัน + สร้าง 77 ตระกูลผี (`R2W2-06-05`), เกียรติยศตระกูลเฟ้อพุ่งตัน 100/100 กว่า 62.3% ใน 5 ปี (`R2W2-06-06`), NPC รุ่นใหม่ค้าง `married: true` แต่ `spouse: null` คลอดลูกจากคู่สมรสผี (`R2W2-06-07`), และลอบสังหารโดยสายลับต่างชาติโยนบาปให้ตระกูลอันดับ 1 ในประเทศ (มักเป็นราชวงศ์!) (`R2W2-06-08`) |
| **P2 (Medium)** | 2 | ลุง/ป้า/น้า/อา ถูกบันทึกเป็น "พี่น้อง" ของทั้งพ่อและลูกพร้อมกัน 15 กรณีตอน Bootstrap (`R2W2-06-09`) และความแค้น ≥ 70 สร้างพันธมิตรผี `bond: 0` ระหว่างคู่อริ + พันธมิตรค้างชี้ตระกูลที่ถูกลบ (`R2W2-06-10`) |
| **P3 (Low)** | 1 | `getLineOfSuccessionV250` คืนลำดับสืบราชสันตติวงศ์ให้สาธารณรัฐ + `hashStr(st.id) % 5` กระจายกฎสืบราชสมบัติไม่สมดุล (`R2W2-06-11`) |
| **รวมทั้งหมด** | **11** | **ข้อบกพร่องใหม่ทั้งหมด ยืนยันด้วยโค้ดและผลรัน Node.js ครบ 100%** |

### ผลการตรวจความสมบูรณ์ของผังครอบครัวและความเป็นกลาง (Kin Integrity & Neutrality Check)
- **Circular Ancestry & Age Paradox:** จากการตรวจ `fatherId` cycle และอายุพ่อแม่–บุตร (`child.age >= parent.age` หรือ `parent.age - child.age < 15`) ที่ Tick 0 ถึง Year 5 พบ **`circularFather = 0`**, **`ageParadoxNpcChild = 0`**, **`ageParadoxChildRec = 0`** — โครงสร้างอายุของโหนดหลักสะอาด แต่พบความขัดแย้งเชิงกราฟเครือญาติแบบ **ลุง/ป้าเป็นพี่น้องของทั้งพ่อและลูก (`uncleIsSibling = 15`)** (`R2W2-06-09`) และ **Clone Child หลัง Save/Load** (`R2W2-06-02`)
- **Strict Neutrality & Organic Emergence:** ไม่พบการฮาร์ดโค้ด `'TH'` หรือ `playerStateId` ในโมดูล V2.5.0 แต่พบการละเมิดหลัก **100% Organic Emergence** ระดับโครงสร้าง 2 จุดใหญ่ คือ (1) `triggerRegimeChangeStruggleV230` สร้าง One-Way Ratchet ที่ล้มล้างราชาธิปไตยได้แต่ฟื้นฟูหรือสถาปนาราชาธิปไตยแบบ Organic ไม่ได้เลย (`R2W2-06-03`) และ (2) `triggerBloodFeudV250` โยนความผิดการลอบสังหารที่ไม่มีผู้ก่อเหตุให้ตระกูลอันดับ 1 ของประเทศแบบตายตัว (`R2W2-06-08`)

---

## รายละเอียดข้อบกพร่องใหม่ทั้งหมด (Detailed Findings)

### `R2W2-06-01` — การปนเปื้อน `st._royalHouseIdV250` ลงในสาธารณรัฐและเผด็จการ ทำให้รัฐประหารในสาธารณรัฐทุกครั้งถูกตัดสินว่า "โค่นล้มราชบัลลังก์"

**ระดับความรุนแรง:** P0  
**หมวดหมู่:** Cross-System State Pollution / Monarchy vs Republic Integrity  
**ฟังก์ชันและตำแหน่งโค้ด:** `handleNPCDeath` (`src/engine.js:29228-29231`), `handleNPCSuccession` (`src/engine.js:29326-29329`), `triggerMilitaryCoup` (`src/engine.js:29548-29563`)

**หลักฐานการทดสอบด้วย Node.js:**
1. **5-Year Soak (Seed `202611717`, 1,825 ticks):**
   - Tick 0: `pollutedRepublicsCount: 0`
   - Year 3 (`tick 1095`): `pollutedRepublicsCount: 3` (`TR(Democracy):TR_Yildiz`, `IL(Military_Junta):IL_Al-Mansoor`, `NZ(Oligarchy):NZ_Fletcher`)
   - Year 5 (`tick 1825`): `pollutedRepublicsCount: 8` (`TR`, `IL`, `FR`, `NG`, `RO`, ฯลฯ)
2. **การทดสอบเจาะจงบนสหรัฐอเมริกา (`US`, ระบอบ `Democracy`):**
   - สั่งเปลี่ยนตัวประธานาธิบดีผ่าน `Engine.handleNPCSuccession(w, usHead, 'resigned', 'Test turnover')` -> ผลลัพธ์ `us._royalHouseIdV250` ถูกตั้งเป็น **`'US_Parker'`** ทั้งที่ `us.regimeCategory === 'Democracy'`
   - จากนั้นสั่ง `Engine.triggerMilitaryCoup(w, usGen)` (`stability = 10`, `coupReadiness = 99`) -> ผลลัพธ์:
     ```json
     {
       "coupSuccess": true,
       "presHouseBefore": 100,
       "presHouseAfter": 70,
       "feudCause": "การรัฐประหารโค่นล้มราชบัลลังก์โดย Benjamin Baker",
       "feudIntensity": 65
     }
     ```
     ระบบหักเกียรติยศตระกูลประธานาธิบดีสหรัฐฯ `-30` ทันที และเปิดความแค้นสายเลือดระดับ 65 ด้วยข้อหา **"การรัฐประหารโค่นล้มราชบัลลังก์"** ในประเทศที่เป็นสาธารณรัฐ!

**สาเหตุรากเหง้า (Root Cause):**
- ทั้งใน `handleNPCDeath` (`src/engine.js:29228-29231`) และ `handleNPCSuccession` (`src/engine.js:29326-29329`) บันทึก `st._royalHouseIdV250` ทุกครั้งที่ `HEAD_OF_STATE` เปลี่ยนตัว **โดยไม่ตรวจสอบ `st.regimeCategory === 'Constitutional_Monarchy'`**:
  ```js
  if (st.positions.HEAD_OF_STATE === npc.id) {
    st._lastOutgoingHeadIdV250 = npc.id;
    if (npc.kinV250 && npc.kinV250.houseId) st._royalHouseIdV250 = npc.kinV250.houseId;
  }
  ```
- และใน `triggerMilitaryCoup` wrapper (`src/engine.js:29548`) ตรวจเงื่อนไขความเป็นราชาธิปไตยด้วย:
  ```js
  const wasMonarchy = !!(st && (st.regimeCategory === 'Constitutional_Monarchy' || st._royalHouseIdV250));
  ```
  ทำให้รัฐใดก็ตามที่เคยมีการผลัดเปลี่ยนประมุขเพียง 1 ครั้งจะถูกติดแท็ก `wasMonarchy = true` ไปตลอดกาล

**ผลกระทบแบบโดมิโน (Domino Impact):**
- ทุกสาธารณรัฐและรัฐเผด็จการทั่วโลกหลังผ่านไป 1 วาระประธานาธิบดีจะถูกระบบปฏิบัติเสมือนมีราชวงศ์ (`_royalHouseIdV250`), เกิดข่าวและเหตุผลการแค้นสายเลือดที่ผิดตรรกะ ("โค่นล้มราชบัลลังก์" ในสหรัฐฯ/ฝรั่งเศส/ตุรกี) และถูกหักเกียรติยศตระกูล `-30` อย่างไม่เป็นธรรม

**แนวทางการแก้ไข (Fix Recommendation):**
- ใน `handleNPCDeath` (`29230`) และ `handleNPCSuccession` (`29328`): ใส่เงื่อนไข `if (st.regimeCategory === 'Constitutional_Monarchy' && npc.kinV250 && npc.kinV250.houseId) st._royalHouseIdV250 = npc.kinV250.houseId;`
- ใน `triggerMilitaryCoup` (`29548`): ตรวจเฉพาะ `st.regimeCategory === 'Constitutional_Monarchy'` (หรือฟังก์ชัน `isMonarchyStateV250(st)`) ไม่ใช้ `|| st._royalHouseIdV250`

---

### `R2W2-06-02` — การแชร์ Object Reference ของ `childRec` ระหว่างคู่สมรส NPC แตกออกหลัง Save/Load ทำให้เด็ก 1 คนโคลนตัวเองเกิดเป็น 2 NPC พร้อมเบิ้ลมรดก `inheritedM`

**ระดับความรุนแรง:** P1  
**หมวดหมู่:** Save/Load Determinism / Family Tree Duplication / Economic Duplication  
**ฟังก์ชันและตำแหน่งโค้ด:** `runAnnualKinCycleV250` (`src/engine.js:26000-26009`, `26056-26064`, `26102-26158`)

**หลักฐานการทดสอบด้วย Node.js:**
- จับคู่สมรส NPC ระหว่าง `DE` (`NPC_2905`) กับ `FR` (`NPC_1685`) ผ่าน `arrangeMarriageV250` แล้วสร้าง `childRec` เดียว (`id: 'CHD_TEST_CLONE'`, `name: 'UniqueHeir ...'`, `inheritedM: 12.5`) แชร์ไว้ใน `children` ของทั้งสองฝ่ายตามพฤติกรรมบรรทัด `26056` และ `26062`
- จำลองการ Save/Load ด้วย `const wLoaded = JSON.parse(JSON.stringify(w))` แล้วรัน `Engine.runAnnualKinCycleV250(wLoaded)` -> ผลลัพธ์:
  - ก่อน Save/Load: `cA === cB` คือ `true`
  - หลัง Save/Load: `cA === cB` คือ `false`
  - จำนวน NPC ที่เกิดจาก `CHD_TEST_CLONE` เพียง 1 รายการ: **2 คน (โคลนฝาแฝดคนละประเทศ!)**
    ```json
    [
      { "id": "NPC_3885", "name": "UniqueHeir Wojcik", "stateId": "FR", "houseId": "FR_Wojcik", "fatherId": "NPC_1685", "wealthM": 23.3 },
      { "id": "NPC_3886", "name": "UniqueHeir Weber", "stateId": "DE", "houseId": "DE_Weber", "fatherId": "NPC_2905", "wealthM": 18.5 }
    ]
    ```
  - มรดก `inheritedM: 12.5` ถูกจ่ายให้ทั้งสองตัวละคร (เสกเงินเพิ่ม +12.5M จากความว่างเปล่า)

**สาเหตุรากเหง้า (Root Cause):**
- ใน `runAnnualKinCycleV250` Step 2 (`src/engine.js:26056, 26062`) ระบบ push ออบเจกต์ `childRec` ตัวเดียวกันเข้าทั้ง `npc.kinV250.children` และ `spNpc.kinV250.children`:
  ```js
  npc.kinV250.children.push(childRec);
  ...
  spNpc.kinV250.children.push(childRec);
  ```
- ในหน่วยความจำก่อนเซฟ การตั้ง `ch.npcId = newNpc.id` (`26157`) บนพ่อแม่คนแรกจะสะท้อนไปยังคู่สมรสทันทีเพราะเป็น reference เดียวกัน แต่เมื่อผ่าน `JSON.stringify` / `JSON.parse` (Save/Load) JSON ไม่รักษา shared reference ทำให้ออบเจกต์แตกเป็น 2 ก๊อปปี้แยกขาดจากกัน
- นอกจากนี้ แม้ก่อน Save/Load การมี `childRec` อยู่ในอาร์เรย์ของพ่อและแม่ทั้งคู่ยังทำให้ Step 1 (`26005`) ทอยอัตราการเสียชีวิตทารก (`rng.chance(0.006)`) **ซ้ำ 2 รอบต่อปี** ต่อเด็กคนเดียวกัน (effective mortality rate เพิ่มเป็น 2 เท่า)

**ผลกระทบแบบโดมิโน (Domino Impact):**
- ทุกคู่สมรส NPC ที่เกิดบุตรแล้วผู้เล่นกด Save/Load ก่อนบุตรอายุ 22 ปี จะทำให้บุตร 1 คนถูกเปิดตัวซ้ำเป็น 2 ตัวละครคนละนามสกุล/คนละประเทศ และเบิ้ลยอดมรดก `inheritedM` เป็นสองเท่า ทำลายความสอดคล้องของผังตระกูลและเศรษฐกิจ

**แนวทางการแก้ไข (Fix Recommendation):**
- เก็บ `childRec` ไว้ในศูนย์กลาง `world.kinV250.childrenById[childId]` แล้วเก็บเฉพาะ `childId` (หรือใน Step 3 ใช้ `const debutChildIds = new Set()` + ตรวจ `spNpc.kinV250.children` ที่ `c.id === ch.id` เพื่ออัปเดต `c.npcId = newNpc.id` และ `c.inheritedM = 0` พร้อมกันทั้งสองฝั่ง)
- ใน Step 1 (`26000`): ใช้ `Set` เก็บ `ch.id` ที่ทอย infant mortality ไปแล้วในปีนั้น เพื่อป้องกันการทอยซ้ำ 2 รอบ

---

### `R2W2-06-03` — การเปลี่ยนผ่านระบอบ ราชาธิปไตย ↔ สาธารณรัฐ ไม่ซิงค์โครงสร้างราชวงศ์ และสร้าง One-Way Ratchet ทำราชาธิปไตยสูญพันธุ์ทางเดียว

**ระดับความรุนแรง:** P1  
**หมวดหมู่:** Regime Transitions / Organic Emergence Violation  
**ฟังก์ชันและตำแหน่งโค้ด:** `triggerRegimeChangeStruggleV230` (`src/engine.js:20480-20540`), `ensureKinV250` (`src/engine.js:25293-25295`, `25345-25349`), `executeMarriageBetweenNpcsV250` (`src/engine.js:25920-25931`)

**หลักฐานการทดสอบด้วย Node.js:**
1. **5-Year Soak (Organic Transition):** `NZ` เปลี่ยนระบอบเป็น `Oligarchy` เองตามธรรมชาติ แต่ตระกูล `NZ_Fletcher` ยังคงค้าง `type: 'ROYAL'` และ `NZ._royalHouseIdV250` ยังชี้ `NZ_Fletcher`
2. **Monarchy → Republic (`GB`):** เรียก `Engine.triggerRegimeChangeStruggleV230(w, 'GB', 'Democracy')`:
   ```json
   {
     "ok": true,
     "newRegime": "Democracy",
     "_royalHouseIdV250_stillSet": "GB_Esposito",
     "successionRuleV250_stillSet": "ROTATING_BRANCHES",
     "oldRoyalHouseType_stillRoyal": "ROYAL"
   }
   ```
3. **Republic → Monarchy (`FR`) + Monarch Death:** เรียก `Engine.triggerRegimeChangeStruggleV230(w, 'FR', 'Constitutional_Monarchy')` แล้วให้ประมุขเสียชีวิต:
   ```json
   {
     "regime": "Constitutional_Monarchy",
     "successionRuleV250": null,
     "_royalHouseIdV250": "FR_Kowalski",
     "oldHouseType": "MILITARY",
     "newHeadHouseId": "FR_Kowalski",
     "newHeadHouseType": "MILITARY"
   }
   ```
   รัฐที่เปลี่ยนเป็นราชาธิปไตยใหม่ไม่มี `successionRuleV250` (`null`) และไม่มีตระกูล `ROYAL` (ค้างเป็น `MILITARY` แม้หลังสืบราชสมบัติแล้ว)

**สาเหตุรากเหง้า (Root Cause):**
1. `triggerRegimeChangeStruggleV230` (`20502-20515`) เปลี่ยนเพียง `st.regimeCategory`, `st.governmentType` และค่าแรงกดดันทางการเมือง **โดยไม่เชื่อมต่อกับ `world.kinV250` เลย**:
   - เมื่อออกจาก `Constitutional_Monarchy`: ไม่ลดระดับ `house.type` จาก `'ROYAL'` เป็น `'POLITICAL'`, ไม่ล้าง `st._royalHouseIdV250` และไม่ล้าง `st.successionRuleV250` ส่งผลให้ตระกูลอดีตราชวงศ์ยังได้รับโบนัสเกียรติยศ `+8/ปี` (`26310`) และการสมรสข้ามรัฐยังแจกสิทธิ์อ้างบัลลังก์ (`houseB.claims`) บนประเทศที่เป็นสาธารณรัฐแล้ว (`25920-25931`)
   - เมื่อเข้าสู่ `Constitutional_Monarchy`: ไม่กำหนด `st.successionRuleV250`, ไม่ตั้ง `st._royalHouseIdV250` และไม่เลื่อนตระกูลประมุขเป็น `type = 'ROYAL'` (และ `ensureKinV250` บรรทัด `25293` ก็รีเทิร์นออกก่อนเพราะแคช `_lastNpcCountV250` ไม่เปลี่ยน)
2. **One-Way Organic Ratchet (`20489-20495`):**
   ```js
   if (oldRegime === 'Democracy' || oldRegime === 'Constitutional_Monarchy') {
     newRegime = ((st.politicalPressures?.militaryInfluence || 50) > (st.politicalPressures?.businessInfluence || 50)) ? 'Military_Junta' : 'Oligarchy';
   } else {
     newRegime = 'Democracy';
   }
   ```
   ในวงจร AI แบบ Organic (`targetRegime === null`) ราชาธิปไตยสามารถถูกโค่นล้มเป็น `Military_Junta`/`Oligarchy` แล้วกลายเป็น `Democracy` ได้ทางเดียว แต่ **ไม่มีเส้นทาง Organic ใดๆ ที่จะฟื้นฟูหรือสถาปนา `Constitutional_Monarchy` ได้เลย**

**ผลกระทบแบบโดมิโน (Domino Impact):**
- เกิด "ราชวงศ์ซอมบี้" ในสาธารณรัฐที่ยังแจก Throne Claims และรับโบนัสเกียรติยศราชวงศ์ไม่สิ้นสุด ขณะที่รัฐที่สถาปนาราชาธิปไตยใหม่กลับไม่มีราชวงศ์และกฎสืบสันตติวงศ์ และในเกมระยะยาวราชาธิปไตยทั้งโลกจะค่อยๆ สูญพันธุ์ไปฝ่ายเดียว ขัดหลัก Organic Emergence

**แนวทางการแก้ไข (Fix Recommendation):**
- สร้างฮุค `onStateRegimeChangedV250(world, st, oldRegime, newRegime)` เรียกใน `triggerRegimeChangeStruggleV230` (และทุกจุดที่เปลี่ยน `st.regimeCategory`):
  - หาก `oldRegime === 'Constitutional_Monarchy' && newRegime !== 'Constitutional_Monarchy'`: ปรับอดีตราชวงศ์เป็น `type = 'POLITICAL'` (เก็บประวัติ `formerRoyal: true`), ล้าง `st._royalHouseIdV250 = null`, `delete st.successionRuleV250`, และยุติ `crises` ที่ค้างอยู่
  - หาก `newRegime === 'Constitutional_Monarchy'`: กำหนด `st.successionRuleV250`, ตั้ง `st._royalHouseIdV250` และเลื่อนตระกูลของ `HEAD_OF_STATE` (หรือตระกูล `formerRoyal` หากเป็นการฟื้นฟู) เป็น `type = 'ROYAL'`
- เปิดเส้นทาง Organic Restoration ใน `20492-20494`: หากรัฐเคยมี `formerRoyal` house ที่ยังมีเกียรติยศสูง (≥ 75) และเสถียรภาพการเมืองต้องการศูนย์รวมใจ ให้มีโอกาสฟื้นฟู `Constitutional_Monarchy` ได้ตามเงื่อนไขโลกจริง

---

### `R2W2-06-04` — การรวมชาติ (`executeStateUnification`) สร้างหลายราชวงศ์ (`ROYAL`) ซ้อนในรัฐเดียว, ทิ้งราชวงศ์ในสาธารณรัฐ, และตัดวิกฤตสืบราชสมบัติทิ้ง

**ระดับความรุนแรง:** P1  
**หมวดหมู่:** State Unification / Dynasty & Monarchy Invariants  
**ฟังก์ชันและตำแหน่งโค้ด:** `executeStateUnification` (`src/engine.js:4506-4541`), `stepSuccessionCrisesV250` (`src/engine.js:25637-25639`)

**หลักฐานการทดสอบด้วย Node.js:**
1. รวม `DK` (`Constitutional_Monarchy`) เข้ากับ `DE` (`Democracy`) ผ่าน `Engine.executeStateUnification(w, 'DE', 'DK')`:
   ```json
   {
     "ok": true,
     "deRegime": "Democracy",
     "royalHousesNowInDE": ["DK_Lopez"],
     "dkRoyalHouseStateId": "DE",
     "dkRoyalHouseId": "DK_Lopez"
   }
   ```
   สาธารณรัฐเยอรมนี (`DE`) กลายเป็นมีตระกูล `type: 'ROYAL'` (`DK_Lopez`) แฝงอยู่ในประเทศ
2. รวม `NO` (`Constitutional_Monarchy`) เข้ากับ `SE` (`Constitutional_Monarchy`) ผ่าน `Engine.executeStateUnification(w, 'SE', 'NO')`:
   ```json
   {
     "ok": true,
     "seRegime": "Constitutional_Monarchy",
     "royalHousesNowInSE": ["NO_Fontaine", "SE_Von Berg"]
   }
   ```
   ราชอาณาจักรสวีเดน (`SE`) มีตระกูล `type: 'ROYAL'` ซ้อนกัน **2 ราชวงศ์พร้อมกัน** ทำลายกฎ Unique Royal House ต่อรัฐ (`buildKinGraphV250:24999`)

**สาเหตุรากเหง้า (Root Cause):**
- ใน `executeStateUnification` (`src/engine.js:4523-4525`) โค้ดทำเพียงย้าย `h.stateId = stA.id` แบบหยาบๆ:
  ```js
  if (world.kinV250 && world.kinV250.houses) {
    Object.values(world.kinV250.houses).forEach((h) => { if (h && h.stateId === stB.id) h.stateId = stA.id; });
  }
  ```
  โดยไม่ลดระดับตระกูล `ROYAL` ของ `stB` เป็น `'POLITICAL'`, ไม่จัดการวิกฤตใน `world.kinV250.crises` ที่อ้างอิง `stB.id` (ซึ่งจะถูกลบทิ้งเงียบๆ ใน `stepSuccessionCrisesV250:25638` โดยไม่ย้ายเข้า Archive), ไม่ล้าง `claims` ที่อ้างอิง `stB.id`, และไม่อัปเดตคีย์ `world.dynasties` (ทำให้ `ensureDynastyTracking` แยก NPC ของ `stB` ออกเป็นตระกูลซ้ำ `stA_LastName` ในรอบ 60 วันถัดไป)

**ผลกระทบแบบโดมิโน (Domino Impact):**
- เกิดรัฐที่มี 2 ราชวงศ์พร้อมกันหรือสาธารณรัฐที่มีราชวงศ์, `world.kinV250.houses` กับ `world.dynasties` แตกคีย์ไม่ตรงกันสำหรับประชากรของรัฐที่ถูกผนวก และวิกฤตสืบราชสมบัติของรัฐที่ถูกผนวกหายสาบสูญโดยไม่มีบันทึกประวัติศาสตร์

**แนวทางการแก้ไข (Fix Recommendation):**
- ใน `executeStateUnification` (`4523-4525`):
  - หาก `h.stateId === stB.id`: ปรับ `h.stateId = stA.id` และหาก `h.type === 'ROYAL'` ให้เปลี่ยนเป็น `h.type = 'POLITICAL'` พร้อมบันทึกประวัติว่า "ยุบราชบัลลังก์จากการรวมสหพันธรัฐ"
  - ปิดและย้าย `world.kinV250.crises` ของ `stB.id` เข้า `archiveCrises` ด้วยสถานะ `'ABORTED_UNIFICATION'`
  - เรียก `syncDynastiesWithKinV250(world)` หลังรวมรัฐเสร็จ

---

### `R2W2-06-05` — การชนกันระหว่าง `ensureDynastyTracking` (v1.1 ทุก 60 วัน) กับ `kinV250` (v2.5) เขียนทับเกียรติยศ 1,267 ตระกูล และสร้างตระกูลผี 77 ตระกูล

**ระดับความรุนแรง:** P1  
**หมวดหมู่:** Legacy/Modern System Conflict / Data Desynchronization  
**ฟังก์ชันและตำแหน่งโค้ด:** `ensureDynastyTracking` (`src/engine.js:4045-4082`), `stepDay` (`src/engine.js:4257`), `syncDynastiesWithKinV250` (`src/engine.js:24845-24913`)

**หลักฐานการทดสอบด้วย Node.js:**
- รันจำลอง 5 ปี แล้วเดินต่อจนถึง `tick = 1860` (`tick % 60 === 0` ซึ่งเรียก `ensureDynastyTracking`):
  - **`dynPrestigeDesync = 1,267` ตระกูล** (จาก 1,779 ตระกูลที่ยังมีชีวิต หรือ **71.2% ของทั้งโลก!**) มีค่า `world.dynasties[id].prestige` เพี้ยนจาก `world.kinV250.houses[id].prestige` ตั้งแต่ 5 ถึง **60 คะแนน** (`maxDiff = 60`):
    - `TH_พงศ์พิพัฒน์`: `houseP = 100` vs `dynP = 40` (`diff = 60`)
    - `TH_ไกรฤกษ์`: `houseP = 100` vs `dynP = 65` (`diff = 35`)
    - `TH_จันทรางกูร`: `houseP = 100` vs `dynP = 84` (`diff = 16`)
  - **`phantomDynasties = 77` ตระกูล** ที่มีอยู่ใน `world.dynasties` แต่ **ไม่มีตัวตนใน `world.kinV250.houses`**

**สาเหตุรากเหง้า (Root Cause):**
1. ลูปหลักเก่าใน `src/engine.js:4257` ยังคงเรียก `if (world.tick % 60 === 0) ensureDynastyTracking(world);` ทุกๆ 60 วัน
2. `ensureDynastyTracking` (`4065-4081`) รีเซ็ต `d.prestige = 40` แล้วคำนวณใหม่ด้วยสูตรเก่า v1.1 (`40 + sum(auth * 0.25 + merit * 0.1)`) พร้อมเขียนทับ `npc.dynastyPrestige = d.prestige` โดยไม่สนใจ `world.kinV250.houses[key].prestige` ที่คำนวณจาก `runAnnualKinCycleV250` (ซึ่งรันปีละครั้ง)
3. `ensureDynastyTracking` (`4049, 4072`) สร้างคีย์จาก `` `${npc.stateId}_${npc.lastName}` `` ตายตัว แต่ `syncDynastiesWithKinV250` (`24851`) ใช้ `npc.kinV250.houseId` ทำให้ NPC ทุกคนที่ย้าย `stateId` (เช่น จากการลี้ภัย, ย้ายรัฐ, หรือรวมชาติ) ถูกแตกคีย์สร้างเป็นตระกูลผีใน `world.dynasties` ขณะที่ตระกูลเดิมใน `world.dynasties` ถูกรีเซ็ตเหลือ `membersCount = 0, wealthM = 0, prestige = 40`

**ผลกระทบแบบโดมิโน (Domino Impact):**
- ทุกๆ 60 วัน ค่าเกียรติยศของตระกูลใน `world.dynasties` และ `npc.dynastyPrestige` (ซึ่ง UI และระบบเลือกตั้ง/การทูตส่วนหนึ่งใช้อ้างอิง) จะเด้งกลับไปเป็นค่าสูตรเก่าที่ขัดแย้งกับทำเนียบตระกูล `kinV250` และเกิดตระกูลซ้ำซ้อน/ตระกูลผีสะสมเรื่อยๆ

**แนวทางการแก้ไข (Fix Recommendation):**
- เมื่อ `world.kinV250 && world.kinV250._graphBuilt` เป็นจริง ให้ `ensureDynastyTracking(world)` มอบหมายการทำงานให้ `syncDynastiesWithKinV250(world)` (พร้อมซิงค์ `npc.dynastyPrestige = h.prestige`) แทนการคำนวณทับด้วยสูตรเก่า v1.1

---

### `R2W2-06-06` — ภาวะเงินเฟ้อเกียรติยศตระกูลพุ่งตัน 100/100 กว่า 62.3% ทั่วโลกใน 5 ปี และตระกูลสมาชิกเดี่ยวถูกข้ามการอัปเดต 7 ใน 8 ปี

**ระดับความรุนแรง:** P1  
**หมวดหมู่:** Economic & Prestige Drift / Mathematical Equilibrium Bug  
**ฟังก์ชันและตำแหน่งโค้ด:** `runAnnualKinCycleV250` Step 6 (`src/engine.js:26268-26271`, `26310-26311`)

**หลักฐานการทดสอบด้วย Node.js (5-Year Soak, Seed `202611717`):**

| ปีในเกม | Active Houses | Avg Prestige | Prestige ≥ 90 | Prestige = 100 (ตัน) | สัดส่วนที่ตัน 100 |
|---|---:|---:|---:|---:|---:|
| 2026 (Tick 0) | 1,757 | 78.09 | 543 (30.9%) | 397 | 22.6% |
| 2027 (Year 1) | 1,811 | 80.70 | 791 (43.7%) | 708 | 39.1% |
| 2029 (Year 3) | 1,752 | 85.13 | 1,035 (59.1%) | 942 | 53.8% |
| 2031 (Year 5) | 1,779 | **87.35** | **1,218 (68.5%)** | **1,109** | **62.3%** |

**สาเหตุรากเหง้า (Root Cause):**
1. สูตรคำนวณเกียรติยศรายปีในบรรทัด `26310-26311`:
   ```js
   const roleBonus = (house.type === 'ROYAL' ? 8 : 2) + (hasHeadRole ? 6 : 0);
   const newPrestige = clamp(Math.round((house.prestige || 50) * 0.9 + 0.6 * (highStageAuthSum / aliveCount) + roleBonus), 5, 100);
   ```
   เมื่อแก้สมการจุดสมดุล (Fixed Point) $P^* = 0.9 P^* + 0.6 \cdot \overline{\text{auth}}_{\ge 5} + \text{roleBonus}$ จะได้:
   $$0.1 P^* = 0.6 \cdot \overline{\text{auth}}_{\ge 5} + \text{roleBonus} \implies P^* = 6 \cdot \overline{\text{auth}}_{\ge 5} + 10 \cdot \text{roleBonus}$$
   แม้ตระกูลธรรมดา (`roleBonus = 2`) ที่มีสมาชิก `stage >= 5` และ `authority = 55` เพียงคนเดียว จะมีจุดสมดุลที่ **$P^* = 6(55) + 20 = 350$** (ถูก clamp ตันที่ **100** ภายใน 3–5 ปี!) เพราะตัวคูณ `0.6` ใหญ่เกินสมดุลของ decay `0.1` ถึง **6 เท่า** (ควรเป็น `0.1` เพื่อให้ $0.9 P + 0.1 \cdot \text{target}$ ลู่เข้าสู่ $\text{target}$)
2. ขณะเดียวกัน บรรทัด `26268-26271` ข้ามการอัปเดตตระกูลที่มีสมาชิก 1 คน (ที่ไม่ใช่ `ROYAL`) ถึง **7 ใน 8 ปี** (`((hIdx & 7) !== yrMod)`), ทำให้ตระกูลเดี่ยว (เช่น CEO ที่รวยขึ้นหรือนักการเมืองที่เลื่อนขั้นเป็นรัฐมนตรี) มีค่า `house.wealthM` และ `house.prestige` แช่แข็งค้างค่าเดิมนานสูงสุด 7 ปีเต็ม

**ผลกระทบแบบโดมิโน (Domino Impact):**
- ระบบจัดลำดับชนชั้นตระกูลพังทลายเพราะกว่า 62% ของตระกูลทั้งโลก (และจะเพิ่มเป็น >80% ใน 10 ปี) มีเกียรติยศเต็ม 100/100 เท่ากับราชวงศ์ ทำให้เงื่อนไข `prestige >= 55` / `>= 70` ไร้ความหมาย และเหตุการณ์ `HOUSE_RISE` (`gain >= 25`) เกิดแทบไม่ได้อีกเมื่อทุกตระกูลตันเพดานแล้ว

**แนวทางการแก้ไข (Fix Recommendation):**
- ปรับสูตรเป็น Exponential Moving Average ที่มีจุดสมดุลอยู่ในช่วง `[5, 100]` จริง:
  ```js
  const avgAuth = highStageAuthSum / aliveCount;
  const targetPrestige = clamp(Math.round(avgAuth * 0.85 + roleBonus * 2.5 + Math.min(10, aliveCount * 1.5)), 15, 100);
  const newPrestige = clamp(Math.round((house.prestige || 50) * 0.85 + targetPrestige * 0.15), 5, 100);
  ```
- ยกเลิกการข้าม 7 ใน 8 ปี (`(hIdx & 7) !== yrMod`) สำหรับการรวมยอด `wealthM` (หรืออัปเดตทุกปีเนื่องจากรันเพียงปีละครั้ง ใช้เวลาน้อยกว่า 0.3 ms)

---

### `R2W2-06-07` — NPC ที่เกิดหลัง Tick 0 ค้างสถานะ `family.married = true` แต่ `kinV250.spouse = null` ทำให้คลอดบุตรจากคู่สมรสผีและแต่งงานใหม่ไม่ได้ตลอดชีวิต

**ระดับความรุนแรง:** P1  
**หมวดหมู่:** Family Graph Integrity / Post-Bootstrap Schema Gap  
**ฟังก์ชันและตำแหน่งโค้ด:** `ensureKinV250` (`src/engine.js:25304-25316`), `runAnnualKinCycleV250` (`src/engine.js:26011-26035`)

**หลักฐานการทดสอบด้วย Node.js (5-Year Soak, Seed `202611717`):**
- Tick 0: `marriedNoSpouse: 0`
- Year 1 (`tick 365`): `marriedNoSpouse: 22`, **`marriedNoSpouseWithKids: 3`**
- Year 5 (`tick 1825`): **`marriedNoSpouse: 61`**, **`marriedNoSpouseWithKids: 8`** (ตัวอย่าง NPC: `NPC_4006`, `NPC_4816`, `NPC_4818`, `NPC_4829`, `NPC_4831` ต่างมี `family.married === true` แต่ `kinV250.spouse === null`)

**สาเหตุรากเหง้า (Root Cause):**
- การแปลง `npc.family.married` / `npc.family.spouseName` ให้เป็นออบเจกต์ `npc.kinV250.spouse` ทำเฉพาะในบล็อก `if (isInitialBootstrap)` ของ `buildKinGraphV250` (`src/engine.js:25166-25191`) เท่านั้น
- เมื่อมี NPC ใหม่ถูกสร้างหลัง Tick 0 ผ่าน `generateContextualNPC` (ซึ่งสุ่มให้ `npc.family = { married: true, spouseName: '...' }` ตามอายุ) ฟังก์ชัน `ensureKinV250` (`25306-25316`) กลับฮาร์ดโค้ด `spouse: null, children: []` โดยไม่สร้างออบเจกต์คู่สมรสให้สอดคล้องกับ `npc.family`
- ส่งผลให้ใน `runAnnualKinCycleV250`:
  - Step 1 (`26012`): `if (sp && sp.alive)` เป็นเท็จ คู่สมรสผีจึง **ไม่มีวันแก่และไม่มีวันตาย**
  - Step 2 (`26034`): เช็คเพียง `if (!npc.family || !npc.family.married) return;` จึงผ่านและ **ให้กำเนิดบุตรได้ทั้งที่ `kinV250.spouse === null`**
  - Step 4 (`26206`) และ `arrangeMarriageV250` (`26573`): บล็อกไม่ให้แต่งงานเพราะ `npc.family.married === true`

**ผลกระทบแบบโดมิโน (Domino Impact):**
- NPC รุ่นใหม่ที่แต่งงานแล้วตั้งแต่เกิดจะมีผังครอบครัวไม่สมบูรณ์ (ไม่มีคู่สมรสใน UI แต่มีลูก), ไม่สามารถเป็นม่ายหรือแต่งงานการเมืองใหม่ได้ตลอดชีวิต และเมื่อเสียชีวิตใน `handleNPCDeath` มรดก 50% จะละลายหายไปทันทีเพราะ `npc.kinV250.spouse` เป็น `null`

**แนวทางการแก้ไข (Fix Recommendation):**
- ใน `ensureKinV250` (`25306-25316`): หาก `npc.family && npc.family.married` ให้สร้าง `npc.kinV250.spouse` (เช่น `{ name: npc.family.spouseName || ..., originHouseName, originStateId: npc.stateId, alive: true, age: Math.max(20, npc.age), npcId: null }`) ให้สอดคล้องกับ `buildKinGraphV250`
- ใน `runAnnualKinCycleV250` Step 2 (`26034`): เพิ่มเงื่อนไขตรวจ `&& npc.kinV250.spouse && npc.kinV250.spouse.alive !== false`

---

### `R2W2-06-08` — การลอบสังหารโดยสายลับต่างชาติโยนความผิดให้ตระกูลอันดับ 1 ของประเทศตัวเอง (มักเป็นราชวงศ์!) แบบตายตัว

**ระดับความรุนแรง:** P1  
**หมวดหมู่:** Blood Feuds / Organic Emergence Violation / False Attribution  
**ฟังก์ชันและตำแหน่งโค้ด:** `handleNPCDeath` (`src/engine.js:29301-29303`), `triggerBloodFeudV250` (`src/engine.js:26351-26396`)

**หลักฐานการทดสอบด้วย Node.js:**
- ทดสอบให้ NPC ของไทย (`TH_วรโชติเมธี`) ถูกสังหารด้วยสาเหตุจากต่างประเทศ: `Engine.handleNPCDeath(w, thVictim, 'ถูกลอบสังหารโดยสายลับต่างชาติ')`
- ผลลัพธ์:
  ```json
  {
    "victimHouseId": "TH_วรโชติเมธี",
    "thRoyalId": "TH_อภิรักษ์โยธิน",
    "feudsCreated": [
      {
        "houseId": "TH_อภิรักษ์โยธิน",
        "intensity": 55,
        "cause": "การลอบสังหาร นรินทร์ วรโชติเมธี",
        "sinceTick": 0
      }
    ]
  }
  ```
  ตระกูลของเหยื่อเปิดความแค้นสายเลือดระดับ 55 กับ **`TH_อภิรักษ์โยธิน` (ราชวงศ์ของประเทศไทย)** และทอยโอกาส 25% เพื่อเปิดแผนลอบสังหารแก้แค้น (`REVENGE`) ใส่ประมุขของประเทศตัวเอง ทั้งที่ผู้ก่อเหตุคือสายลับต่างชาติ!

**สาเหตุรากเหง้า (Root Cause):**
- ใน `handleNPCDeath` (`src/engine.js:29301-29303`):
  ```js
  if (String(cause || '').includes('ลอบสังหาร')) {
    triggerBloodFeudV250(world, npc, null, null, `การลอบสังหาร ${npc.name}`, rng);
  }
  ```
  ส่ง `culpritStateId = null` และ `culpritNpcId = null` เสมอ (แม้จะมีข้อมูล `plannerId`/`sponsorId` ในระบบลอบสังหาร v2.4.0)
- ใน `triggerBloodFeudV250` (`src/engine.js:26370-26375`) เมื่อหาผู้ก่อเหตุไม่พบ โค้ดใช้ Fallback แบบตายตัว:
  ```js
  houseB = Object.values(world.kinV250.houses)
    .filter((h) => h.stateId === victimNpc.stateId && h.id !== houseA.id && ...)
    .sort((a, b) => (b.prestige || 0) - (a.prestige || 0))[0]
  ```
  ซึ่งเรียงจากเกียรติยศสูงสุดลงมา ทำให้ **ตระกูลอันดับ 1 ของประเทศ (ราชวงศ์ในรัฐราชาธิปไตย หรือตระกูลใหญ่สุดในสาธารณรัฐ) กลายเป็นแพะรับบาป 100%** สำหรับทุกคดีลอบสังหารที่ไม่ระบุตัวผู้ก่อเหตุ

**ผลกระทบแบบโดมิโน (Domino Impact):**
- ราชวงศ์และตระกูลอันดับ 1 ของทุกประเทศจะสะสมความแค้นสายเลือดและถูกตั้งเป้าลอบสังหารแก้แค้น (`REVENGE`) จากคดีที่ตัวเองไม่ได้ก่อ ทำลายเหตุและผลแบบ Organic Emergence อย่างรุนแรง

**แนวทางการแก้ไข (Fix Recommendation):**
- ส่งผ่าน `culpritStateId` / `culpritNpcId` จริงจากระบบลอบสังหาร (เช่น ผ่าน `npc._lastAssassinMeta` หรืออาร์กิวเมนต์ของ `handleNPCDeath`)
- ใน `triggerBloodFeudV250`: หากไม่ทราบตัวผู้ก่อเหตุ (`!culpritNpcId && !culpritStateId`) ให้เลือกจากตระกูลของศัตรูที่มีความสัมพันธ์ `rival` หรืออยู่ขั้วอำนาจตรงข้าม (`faction !== victimNpc.faction`) เท่านั้น หากไม่มีผู้ต้องสงสัยที่สมเหตุสมผลให้คืน `null` แทนการสุ่มโยนความผิดให้ตระกูลอันดับ 1 ของประเทศ

---

### `R2W2-06-09` — ความขัดแย้งในผังเครือญาติตอน Bootstrap: ลุง/ป้า/น้า/อา ถูกบันทึกเป็น "พี่น้อง" ของทั้งพ่อและลูกพร้อมกัน 15 กรณี

**ระดับความรุนแรง:** P2  
**หมวดหมู่:** Family Tree Graph Integrity / Kinship Paradox  
**ฟังก์ชันและตำแหน่งโค้ด:** `buildKinGraphV250` (`src/engine.js:25108-25144`), `computeOrderedSuccessionHeirsV250` (`src/engine.js:25390`)

**หลักฐานการทดสอบด้วย Node.js (Tick 0, Seed `202611717`):**
- พบ **`uncleIsSibling = 15` กรณี** ตั้งแต่เริ่มเกม เช่น:
  - `AR_Álvarez`: บิดา `NPC_3544 (Mauricio Álvarez, อายุ 64)` → บุตร `NPC_1582 (Martín Álvarez, อายุ 42)` โดยมี `NPC_3158 (Laura Álvarez, อายุ 53)` ถูกบันทึกอยู่ใน `siblingIds` ของ **ทั้ง Mauricio (พ่อ, ห่าง 11 ปี) และ Martín (ลูก, ห่าง 11 ปี)**
  - `RU_Lebedev`: บิดา `NPC_1911 (อายุ 62)` → บุตร `NPC_1922 (อายุ 42)` โดยมี `NPC_3419 (อายุ 53)` เป็น `siblingIds` ของทั้งคู่
  - `IN_Bhatti`: บิดา `NPC_2007 (อายุ 60)` → บุตร `NPC_2001 (อายุ 40)` โดยมี `NPC_2011 (อายุ 50)` เป็น `siblingIds` ของทั้งคู่
  - `SA_Al-Otaibi`: บิดา `NPC_2647 (อายุ 55)` → บุตร `NPC_2672 (อายุ 35)` โดยมี `NPC_1436 (อายุ 45)` เป็น `siblingIds` ของทั้งคู่
  - `IR_Qureshi`: บิดา `NPC_2721 (อายุ 60)` → บุตร `NPC_2700 (อายุ 40)` โดยมี `NPC_1709 (อายุ 49)` เป็น `siblingIds` ของทั้งคู่

**สาเหตุรากเหง้า (Root Cause):**
- ใน `buildKinGraphV250` (`src/engine.js:25108-25138`) ลูปคู่ `(older, younger)` จับคู่ `gap <= 12` เป็นพี่น้องโดย **ไม่ได้ตรวจสอบว่ารุ่น (`generation`) ต่างกัน หรืออีกฝ่ายเป็นบุตรของพี่น้องตัวเองแล้วหรือไม่**:
  ```js
  } else if (gap <= 12 && younger.kinV250.fatherId !== older.id) {
    if (!older.kinV250.siblingIds.includes(younger.id)) older.kinV250.siblingIds.push(younger.id);
    if (!younger.kinV250.siblingIds.includes(older.id)) younger.kinV250.siblingIds.push(older.id);
  }
  ```
  เมื่อมีสมาชิก 3 คนที่อายุห่างกันช่วง `20–24` ปี โดยมีคนกลางอายุห่างจากคนโต `<= 12` ปี และห่างจากคนเล็ก `<= 12` ปี (เช่น 64, 53, 42) คนกลางจะถูกจับเป็นพี่น้องของทั้งพ่อ (รุ่น 0) และลูก (รุ่น 1) พร้อมกัน!

**ผลกระทบแบบโดมิโน (Domino Impact):**
- กราฟเครือญาติละเมิดหลักลำดับรุ่น (ลุง/ป้ากลายเป็นพี่น้องของหลานตัวเอง) ทำให้ UI ผังครอบครัวแสดงผลสับสน และทำให้ `getDegree()` ใน `computeOrderedSuccessionHeirsV250` (`25390`) จัดลำดับลุง/ป้าหรือหลานผิดเป็น degree `2` (พี่น้องแท้ๆ) แทน degree `3` (ญาติสายรอง)

**แนวทางการแก้ไข (Fix Recommendation):**
- เพิ่มเงื่อนไขใน `25135`: อนุญาตให้เป็นพี่น้องกันเฉพาะเมื่อ `(older.kinV250.generation || 0) === (younger.kinV250.generation || 0)` และ `(!younger.kinV250.fatherId || younger.kinV250.fatherId === older.kinV250.fatherId)` (หรือให้รันรอบจับคู่พ่อ–ลูกให้ครบทั้งตระกูลก่อน แล้วค่อยจับคู่พี่น้องเฉพาะผู้ที่อยู่รุ่นเดียวกัน/มีพ่อคนเดียวกัน)

---

### `R2W2-06-10` — ความแค้นสายเลือดระดับ ≥ 70 สร้าง "พันธมิตรผี (`bond: 0`)" ระหว่างตระกูลคู่อริ และพันธมิตรชี้ตระกูลที่ถูกลบก่อนปีแรกค้างถาวร

**ระดับความรุนแรง:** P2  
**หมวดหมู่:** Blood Feuds & House Alliances Integrity  
**ฟังก์ชันและตำแหน่งโค้ด:** `runMonthlyFeudCycleV250` (`src/engine.js:26465-26468`), `addOrBoostHouseAllianceV250` (`src/engine.js:24796-24816`), `syncDynastiesWithKinV250` (`src/engine.js:24921-24922`)

**หลักฐานการทดสอบด้วย Node.js:**
1. **Phantom `bond: 0` Enemy Alliance:** ตั้งความแค้นเริ่มต้น `intensity = 65` ระหว่าง `DE_Schmidt` และ `DE_Delacroix` (ซึ่งไม่เคยเป็นพันธมิตรกันมาก่อน) แล้วรัน `Engine.runMonthlyFeudCycleV250(w)` จนความแค้นปะทุเกิน 70 -> ผลลัพธ์:
   ```json
   {
     "houseA": "DE_Schmidt",
     "houseB": "DE_Delacroix",
     "feudIntensity": 81,
     "allianceOnA": { "houseId": "DE_Delacroix", "bond": 0 },
     "allianceOnB": { "houseId": "DE_Schmidt", "bond": 0 }
   }
   ```
   ตระกูลคู่อริระดับ 81/100 กลับถูกเพิ่มรายชื่อเข้าอาร์เรย์ `alliances` ของกันและกันด้วย `bond: 0`!
2. **Dangling Alliances หลังลบตระกูลก่อน Year 1 (5-Year Soak):**
   - Year 1, Year 3 และ Year 5 พบ `asymmetricAlliances: 3` ค้างถาวรไม่เคยถูกลบ: `US_Sinclair -> US_Lewis`, `DE_Moreau -> DE_Sorensen`, `DE_Rodriguez -> DE_Sorensen` (`otherExists: false`)

**สาเหตุรากเหง้า (Root Cause):**
1. เมื่อความแค้นปะทุถึง `>= 70` บรรทัด `26468` เรียก `addOrBoostHouseAllianceV250(hA, hB, -20)` เพื่อลดค่าพันธมิตรเดิม แต่ฟังก์ชัน `addOrBoostHouseAllianceV250` (`24800-24811`) ไม่ได้เช็คว่า `deltaBond < 0` เมื่อ `!a` จึงสร้างออบเจกต์พันธมิตรใหม่ `{ houseId, bond: clamp(-20, 0, 100) }` (`bond = 0`) แล้ว `push` เข้าอาร์เรย์ `alliances` ทั้งสองฝั่ง (และไม่ลบพันธมิตรเมื่อ `bond` ลดลงเหลือ `0`)
2. ก่อน Tick 365 (`_keepExtinctHouses` ยังเป็น `undefined`) `syncDynastiesWithKinV250` (`24922`) สั่ง `delete world.kinV250.houses[key]` โดยไม่ล้าง `key` ออกจาก `alliances` ของตระกูลอื่น และไม่มีลูปใดในเอนจินที่ทำความสะอาด `alliances` ที่ชี้ไปยังตระกูลที่ถูกลบ

**ผลกระทบแบบโดมิโน (Domino Impact):**
- อาร์เรย์ `alliances` (ซึ่งมี cap แค่ 15 ช่อง) ถูกกินพื้นที่โดยตระกูลคู่อริที่มี `bond: 0` และตระกูลผีที่ถูกลบไปแล้ว ทำให้ตระกูลใหญ่เสียโควตาการสร้างพันธมิตรจริง และอาจแสดงคู่อริในรายชื่อพันธมิตรบน UI

**แนวทางการแก้ไข (Fix Recommendation):**
- ใน `addOrBoostHouseAllianceV250` (`24800-24813`): หาก `deltaBond <= 0` และไม่พบพันธมิตรเดิม (`!a`) ให้ไม่สร้างรายการใหม่ และหากลดแล้ว `a.bond <= 0` ให้ลบรายการนั้นออกจากทั้ง `houseA.alliances` และ `houseB.alliances`
- ก่อน `delete world.kinV250.houses[key]` ใน `syncDynastiesWithKinV250` (`24922`): ล้าง `key` ออกจาก `alliances` และ `feuds` ของตระกูลคู่กรณีทั้งหมด

---

### `R2W2-06-11` — `getLineOfSuccessionV250` คืนลำดับสืบสันตติวงศ์ให้สาธารณรัฐ และ `hashStr(st.id) % 5` กระจายกฎสืบราชสมบัติไม่สมดุล

**ระดับความรุนแรง:** P3  
**หมวดหมู่:** Public API Consistency / Succession Rule Distribution  
**ฟังก์ชันและตำแหน่งโค้ด:** `getLineOfSuccessionV250` (`src/engine.js:26590-26600`), `buildKinGraphV250` (`src/engine.js:24974`), `ensureKinV250` (`src/engine.js:25347`)

**หลักฐานการทดสอบด้วย Node.js:**
1. เรียก `Engine.getLineOfSuccessionV250(w, 'US', 5)` บนสหรัฐอเมริกา (`regimeCategory: 'Democracy'`) -> คืนทายาทสืบสันตติวงศ์ถึง **4 คน** (`['Alexander Parker', 'Nathaniel Parker', 'Ethan Parker', 'Henry Parker']`)
2. การกระจายกฎสืบสันตติวงศ์ของ 12 รัฐราชาธิปไตยจากสูตร `SUCCESSION_RULES_V250[hashStr(st.id) % 5]`:
   - `ROTATING_BRANCHES`: **5 รัฐ** (`GB`, `ES`, `CA`, `SE`, `NO`) — เกือบครึ่งโลก (41.7%)
   - `ELECTIVE_COUNCIL`: 2 รัฐ (`TH`, `MY`)
   - `AGNATIC`: 2 รัฐ (`JP`, `NL`)
   - `PRIMOGENITURE`: 2 รัฐ (`DK`, `NZ`)
   - `ABSOLUTE_PRIMOGENITURE`: **1 รัฐ** (`AU`) — เพียง 8.3%

**สาเหตุรากเหง้า (Root Cause):**
- `getLineOfSuccessionV250` (`26593-26599`) ไม่ตรวจสอบว่า `st.regimeCategory === 'Constitutional_Monarchy'` จึงคำนวณลำดับทายาทจากตระกูลของประธานาธิบดีในสาธารณรัฐด้วยกฎ `PRIMOGENITURE` (default)
- การใช้ `hashStr(st.id) % 5` บนรหัสประเทศ 2 ตัวอักษร (`st.id`) 12 ค่าเกิดการกระจุกตัวเชิงแฮช ทำให้ 5 ใน 12 ประเทศตกไปอยู่ที่ `ROTATING_BRANCHES` (ซึ่งมีบั๊กใน Pass-1 `W2-06-09`)

**แนวทางการแก้ไข (Fix Recommendation):**
- ใน `getLineOfSuccessionV250`: ตรวจสอบ `if (st.regimeCategory !== 'Constitutional_Monarchy') return [];` (หรือเพิ่มพารามิเตอร์ `includeHouseHeirs = false` หากต้องการดูทายาทตระกูลทั่วไป)
- กระจาย `successionRuleV250` ด้วย `rng` ที่ผูกกับ `world.seed` หรือแจกแบบสมดุลตามโครงสร้างรัฐธรรมนูญของแต่ละราชาธิปไตย แทนการแฮชจากรหัส 2 ตัวอักษรแบบตายตัว

---

## ตารางสรุปลำดับความสำคัญในการแก้ไข (Remediation Priority)

| ลำดับ | รหัส | ระดับ | จุดแก้ไขหลักใน `src/engine.js` |
|---:|---|---|---|
| 1 | `R2W2-06-01` | **P0** | กั้น `st._royalHouseIdV250` เฉพาะ `Constitutional_Monarchy` ใน `29230`, `29328`, `29548` |
| 2 | `R2W2-06-02` | **P1** | แก้การแชร์ `childRec` reference (`26062`) ให้ sync/dedup ด้วย `childId` ข้าม Save/Load |
| 3 | `R2W2-06-03` | **P1** | เพิ่มฮุค `onStateRegimeChangedV250` ใน `20502` และเปิดเส้นทาง Organic Monarchy Restoration (`20492`) |
| 4 | `R2W2-06-04` | **P1** | ยุบราชวงศ์รอง/ปิดวิกฤต/ซิงค์ `dynasties` ใน `executeStateUnification` (`4523-4525`) |
| 5 | `R2W2-06-05` | **P1** | ให้ `ensureDynastyTracking` (`4045`) มอบหมายงานให้ `syncDynastiesWithKinV250` เมื่อ `kinV250` ทำงานแล้ว |
| 6 | `R2W2-06-06` | **P1** | แก้สมการ EMA เกียรติยศตระกูล (`26311`) และยกเลิกการข้ามอัปเดตตระกูลเดี่ยว 7/8 ปี (`26268`) |
| 7 | `R2W2-06-07` | **P1** | ซิงค์ `npc.family.married` → `npc.kinV250.spouse` ใน `ensureKinV250` (`25306-25316`) |
| 8 | `R2W2-06-08` | **P1** | ส่งตัวผู้ก่อเหตุลอบสังหารเข้า `triggerBloodFeudV250` และยกเลิก Fallback โยนบาปตระกูลอันดับ 1 (`26370-26375`) |
| 9 | `R2W2-06-09` | **P2** | กั้น `generation` และ `fatherId` ก่อนจับคู่ `siblingIds` ใน `buildKinGraphV250` (`25135`) |
| 10 | `R2W2-06-10` | **P2** | ห้าม `addOrBoostHouseAllianceV250` สร้างพันธมิตร `bond: 0` เมื่อ `deltaBond <= 0` (`24801`) และล้าง dangling alliances (`24922`) |
| 11 | `R2W2-06-11` | **P3** | กั้น `getLineOfSuccessionV250` เฉพาะราชาธิปไตย (`26593`) และกระจายกฎสืบราชสมบัติให้สมดุล (`24974`) |
