# รายงานการตรวจสอบเชิงลึก รอบที่ 2 (Pass-2 Deep Forensic Re-Audit) — R2W4-03

**รหัสผู้ตรวจ:** Auditor `R2W4-03` (Read-Only)  
**ระบบเป้าหมาย:** World 2026 v2.7.1 (`/working_dir/c_e0709140ac013b10/world2026_dev/src/engine.js`, ความยาว 41,565 บรรทัด)  
**ขอบเขต (Live Domino Chain 3):** NPC Death / Assassination / Scandal / Imprisonment / Exile $\rightarrow$ Succession / Dynasty (`kinV250`) / Blood Feud / Power Network 2.0 / Party Leadership Contests (`partyV260`) / Company Inheritance (`companyV270`) / Youth Promotions (`youthV270`)  
**สถานะการเปรียบเทียบ Wave 4:** ตรวจสอบรายงานเดิม `W4_03_domino_npc_scandal_death_succession.md` (`W4-03-01` ถึง `W4-03-08`) เรียบร้อยแล้ว ข้อค้นพบทั้งหมด 7 รายการในรายงานฉบับนี้เป็น **ข้อค้นพบใหม่ทั้งหมด 100%** ไม่ซ้ำซ้อนกับ Wave 4  
**วิธีการตรวจสอบ:** วิเคราะห์โค้ดต้นฉบับ `src/engine.js` แบบ Read-Only ควบคู่กับการรันชุดทดสอบความเครียดแบบ Headless Node.js ชุดใหม่ 8 กรณี (Quad-Hat Death/Imprisonment/Exile 365 วัน, Dynasty Extinction + Converted Youth, Monarchy Succession Crisis, Parliamentary Party Contest, Share Inheritance และ Power Network 2.0 Ghost Relations)

---

## สรุปผลการทดสอบเชิงปริมาณ (Measured Node.js Telemetry — Pass-2)

| ชุดการทดสอบ (Seed `202611717` / `202611719`) | สภาพแวดล้อมที่ทดสอบ | ตัวชี้วัดสำคัญที่วัดได้จริงจาก Node.js |
| :--- | :--- | :--- |
| **Test 1: Quad-Hat Death (365 วัน)** | ประมุข `US` (`NPC_1020`) ควบ 5 หมวก (HOS + ประมุขตระกูล + หัวหน้าพรรครัฐบาล + ผู้ก่อตั้ง/CEO/ผู้ถือหุ้น 60% + ผู้นำกลุ่มอิทธิพล) + มีบุตรใน `youthV270` และพันธมิตรใน PowerNet | ตลอด 365 วัน `ownersV270` ไม่โอนหุ้นเลย (`[{"npcId":"NPC_1020","sharePct":60},{"npcId":"NPC_1786","sharePct":40}]`) จน `NPC_1020` ถูกลบ (`alive=undefined`), `ownerNpcId` ค้างคนตาย, `dissolvedWealthM = +500` (100% หายวับ), ค่า `networkPower`/`loyalty`/`secretsHeld` ของพันธมิตรไม่เปลี่ยนเลย (`62/80/35` $\rightarrow$ `62/80/35`), `entrepreneurV270.stats.poachings = 0` |
| **Test 2: Quad-Hat Imprisonment (365 วัน)** | ประมุข `FR` (`NPC_2828`) ถูกจำคุก 180 วัน + `handleNPCSuccession(..., 'arrested')` | Day 0: `house.headOfHouseId`, `fac.leaderNpcId`, `party.leaderId` ค้างอยู่ที่นักโทษทั้งหมด; Day 365 (หลังพ้นโทษแล้ว 185 วัน): `house.headOfHouseId` ยังคงค้างเป็น `NPC_2828` (`retired=true, statusState='arrested'`) |
| **Test 3: Quad-Hat Exile + Dead Exile Restore** | ประมุข `BR` ถูกเนรเทศ + `createPoliticalExile` $\rightarrow$ เสียชีวิตในต่างแดน $\rightarrow$ `stability = 10` | `restorePoliticalExile` ปลดประมุขคนปัจจุบัน `NPC_2458` (`retired=true`) แต่ข้ามการแต่งตั้งเพราะผู้นำพลัดถิ่นตายแล้ว ส่งผลให้ **`BR.positions.HEAD_OF_STATE = null`** ถาวร |
| **Test 4A: Converted Youth Royal Heir** | แปลง `YOUTH_TEST_PRINCE` (บุตรกษัตริย์ `TH` `NPC_1001`) เป็นผู้ใหญ่ผ่าน `convertYouthToNpcV270` | `NPC_3885.kinV250` ไม่มีคีย์ `fatherId` ระดับบน (มีแต่ `parents.fatherId`), `getKinOfV250.father = null`, `inKingChildren = false`, `computeOrderedSuccessionHeirsV250` ลดชั้นลงเป็นอันดับ 2 (`rank = 1`, แพ้ญาติสายรอง `NPC_1601`) |
| **Test 4B–4C: Dynasty Extinction (365 วัน)** | สังหารสมาชิกตระกูล `DE_Schmidt` หมดทุกคน (2 คน) ที่มี Blood Feud, เป็น Patron พรรค และถือหุ้น 100% $\rightarrow$ เดินเกม 365 วัน $\rightarrow$ แปลงทายาทเยาวชน `YOUTH_REVIVE_TEST` | `world.kinV250.houses['DE_Schmidt']` และ `world.dynasties['DE_Schmidt']` ถูกลบหายไป, `deParty.patronHouseIds` ยังค้าง ID ผี `'DE_Schmidt'`, `ownersV270` ค้าง `NPC_1068` (`alive=undefined`), เมื่อทายาทโตเป็น `NPC_4820` ไม่สามารถเข้าตระกูลได้ (`inHouseMembers = false`) |
| **Test 5A–5C: Monarchy Succession Crisis** | วิกฤตสืบราชสมบัติใน `TH` (มี `FOREIGN_CONSORT` คือจักรพรรดิ `JP` `NPC_1101`) และ `GB` (ผู้ท้าชิงอันดับ 1 ตายกลางวิกฤต) | 5A: `NPC_1101` ย้าย `stateId='TH'` ครองราชย์ไทยแต่ `JP.positions.HEAD_OF_STATE` ยังเป็น `NPC_1101` (`jpHeadNowInTH = true`) + ผู้สำเร็จราชการ `NPC_1743` ยังค้าง `positionId='HEAD_OF_STATE'`; 5B: ผู้ท้าชิงตายแล้ว `NPC_1266` ชนะโหวตจนระบบเสกคนแปลกหน้า `NPC_4064` แทน `NPC_1354` ที่ยังมีชีวิต; 5C: ผู้แพ้ `NPC_1755` เรียก `createPoliticalExile` ปั๊ม `coupsDelta = +2`, ยังถือ `ARMY_CHIEF` ในไทย, และยึดบัลลังก์คืนเมื่อ `stability < 15` |
| **Test 6A–6B: Party Leadership Contest** | ศึกชิงหัวหน้าพรรครัฐบาลใน `IN` (`PARLIAMENTARY`, มี `HEAD_OF_STATE !== PRIME_MINISTER`) และ `DE` (ผู้สมัครถูกจำคุก+แปรพักตร์ไป `JP`) | 6A: พบ `24` รัฐที่เป็น `PARLIAMENTARY` แยกประมุข/นายกฯ; ผู้ชนะ `NPC_2000` ปลดประธานาธิบดี `NPC_1119` เงียบๆ และควบทั้ง `HEAD_OF_STATE` และ `PRIME_MINISTER`; 6B: `NPC_2902` ที่ติดคุกและอยู่ `JP` ชนะเป็นหัวหน้าพรรค `PTY_134` และควบ `DE.PRIME_MINISTER` + `DE.HEAD_OF_STATE` |
| **Test 7 & 8: Share Dupes & PowerNet Ghosts** | ทดสอบ `applyLinkDynastyYouthShareInheritanceV270`, `recalculateNPCPowerModel` (ID คนตาย/ถูกลบ), `triggerBloodFeudV250` | 7A: สร้างแถวผู้ถือหุ้นซ้ำ `[{"npcId":"NPC_1786","sharePct":60},{"npcId":"NPC_1786","sharePct":40}]`; 7B: หุ้นล็อกตายกับคนตาย `NPC_1344`; 8A: ความสัมพันธ์ผี 3 รายการยังให้ `networkPower=69, secretsHeld=65`; 8B: ญาติ 3 คนของเหยื่อ Blood Feud มี `rels`/`loyalty` เปลี่ยน `0` |

---

## รายละเอียดข้อค้นพบใหม่ (Pass-2 Verified New Findings)

### `R2W4-03-01` — ระบบสืบทอดหุ้นบริษัท (`applyLinkDynastyYouthShareInheritanceV270`) และลิงก์ข่าวฉาวผู้ก่อตั้ง-รัฐมนตรี (`applyLinkScandalFounderConflictV270`) ไม่ถูกผูกเข้ากับ `stepDay` (Dead-Wired) พร้อมบั๊กผู้ถือหุ้นซ้ำซ้อนและหุ้นล็อกตายเมื่อตระกูลสูญสิ้น
- **ระดับความรุนแรง:** P0

- **ฟังก์ชันและบรรทัดที่เกี่ยวข้อง:**
  - `applyLinkDynastyYouthShareInheritanceV270` (`src/engine.js` บรรทัด `40467–40493`)
  - `applyLinkScandalFounderConflictV270` (`src/engine.js` บรรทัด `40369–40387`)
  - `stepDay` v2.7.0 wrapper (`src/engine.js` บรรทัด `40734–40759`)
  - `WEB_LINKS_V270` registry (`src/engine.js` บรรทัด `40246–40262`)
- **ค่าที่วัดได้จาก Node.js:**
  - **Test 1 (Quad-Hat Death, 365 วัน):** หลัง `NPC_1020` (เจ้าของหุ้น 60% และ `ownerNpcId` ของบริษัทสหรัฐฯ) เสียชีวิตในวันที่ 0 และเดินเกมครบ 365 วัน:
    - Day 30 / 90 / 180 / 365: `comp.ownersV270` ยังคงเป็น `[{"npcId":"NPC_1020","sharePct":60},{"npcId":"NPC_1786","sharePct":40}]` ไม่มีการโอนมรดกหุ้นเกิดขึ้นแม้แต่ครั้งเดียว จนกระทั่ง `NPC_1020` ถูกลบออกจาก `world.npcs` ในวันที่ 365 (`alive = undefined`) และ `comp.ownerNpcId` ยังชี้ไปที่ `'NPC_1020'`
    - ตรวจสอบสถิติหลังรัน 365 วัน: `entrepreneurV270.stats.poachings = 0` ยืนยันว่าทั้ง 12 ฟังก์ชัน `applyLink*V270` ไม่ถูกเรียกใช้ในลูปการจำลองจริง
  - **Test 7A (เรียก `applyLinkDynastyYouthShareInheritanceV270` โดยตรงเมื่อทายาทถือหุ้นอยู่แล้ว):** เมื่อ `deadFounder` (60%) เสียชีวิตและทายาทในตระกูล `NPC_1786` ถือหุ้นเดิมอยู่แล้ว 40% ผลลัพธ์ได้อาร์เรย์ผู้ถือหุ้นซ้ำซ้อน `[{"npcId":"NPC_1786","sharePct":60},{"npcId":"NPC_1786","sharePct":40}]` แทนที่จะควบรวมเป็น 100%
  - **Test 7B (ตระกูลสูญสิ้น):** เมื่อสมาชิกตระกูลตายหมด `ownersV270` ยังค้างเป็น `[{"npcId":"NPC_1344","sharePct":100}]` (`ownerAlive: false`) ถาวร
- **สาเหตุรากเหง้า (Root Cause):**
  1. ฟังก์ชัน `applyLink*V270` ทั้ง 12 ตัว (บรรทัด `40270–40522`) ถูกประกาศและส่งออกผ่าน `module.exports` เท่านั้น แต่ **ไม่มีจุดเรียกใช้งาน (call-site) ใดๆ** ใน `stepDay` (บรรทัด `40734–40759`) หรือใน `runMonthlyEntrepreneurAndLifecycleV270` / `runAnnualLifePathAndYouthCycleV270` ทำให้การสืบทอดหุ้น (`DYNASTY_YOUTH_SHARE_INHERITANCE`) และคดีผลประโยชน์ทับซ้อน (`SCANDAL_FOUNDER_MINISTER_CONFLICT`) เป็น Dead Code ในโหมดจำลองจริง
  2. ใน `applyLinkDynastyYouthShareInheritanceV270` (บรรทัด `40478–40486`) ทำเพียง `ow.npcId = heirId;` โดยไม่ตรวจสอบว่า `heirId` มีรายการอยู่ใน `comp.ownersV270` อยู่แล้วหรือไม่ (ทำให้เกิด Duplicate Owner Rows), ไม่จัดการกรณี `heirId === null` (ตระกูลสูญสิ้นหรือมีแต่เยาวชนใน `youthV270`), และไม่ปรับปรุง `comp.ownerNpcId`
- **ผลกระทบแบบโดมิโน (Domino Impact):**
  - ตลอดอายุการจำลองหลายปี หุ้นบริษัทเอกชนไม่เคยตกทอดสู่ทายาทตระกูลจริง ผู้ก่อตั้งที่เสียชีวิตถือหุ้นค้างตลอดไปจนกลายเป็น ID ผี และรัฐมนตรีที่ควบเก้าอี้ CEO รับสัมปทานรัฐไม่เคยถูกตรวจพบคดีผลประโยชน์ทับซ้อน
- **แนวทางแก้ไข:**
  - ผูกตัวเรียก `applyLinkDynastyYouthShareInheritanceV270` และ `applyLinkScandalFounderConflictV270` (รวมถึงลิงก์ `WEB_LINKS_V270` ที่เกี่ยวข้อง) เข้ากับรอบรายเดือน/รายปีใน `stepDay` และเรียกสืบทอดหุ้นทันทีใน `handleNPCDeath`
  - ใน `applyLinkDynastyYouthShareInheritanceV270` ให้ควบรวม `sharePct` หาก `heirId` มีอยู่ใน `ownersV270` แล้ว, อัปเดต `comp.ownerNpcId` ตามผู้ถือหุ้นใหญ่สุด, และหากตระกูลสูญสิ้นให้โอนหุ้นไปยัง `comp.ceoId` หรือเข้ากองทุน/รัฐ (State/Public Float) แทนการปล่อย ID คนตายค้างไว้

---

### `R2W4-03-02` — ศึกชิงหัวหน้าพรรครัฐบาลในสาธารณรัฐระบบรัฐสภา (`PARLIAMENTARY`) ปลดประธานาธิบดีที่ยังมีชีวิตและควบ `HEAD_OF_STATE` + `PRIME_MINISTER` พร้อมเปิดช่องให้นักโทษและผู้แปรพักตร์ชนะการแข่งขัน
- **ระดับความรุนแรง:** P0

- **ฟังก์ชันและบรรทัดที่เกี่ยวข้อง:**
  - `resolveLeadershipContestV260` (`src/engine.js` บรรทัด `32815–32906`, โดยเฉพาะ `32832–32838` และ `32870–32878`)
  - `startLeadershipContestV260` (`src/engine.js` บรรทัด `32733–32813`, โดยเฉพาะ `32748–32750`)
- **ค่าที่วัดได้จาก Node.js:**
  - **Test 6A (`IN` — `Democracy / PARLIAMENTARY`):** พบ `24` รัฐในโลกเริ่มต้นที่เป็น `PARLIAMENTARY` และแยก `HEAD_OF_STATE !== PRIME_MINISTER` (`IN, SG, KR, TR, PK, IL, ...`)
    - ก่อนแข่งขันใน `IN`: `HEAD_OF_STATE = NPC_1119` (ยังมีชีวิต, ไม่เกษียณ), `PRIME_MINISTER = NPC_1995`
    - หลัง `resolveLeadershipContestV260`: ผู้ชนะ `NPC_2000` ถูกตั้งเป็นทั้ง `IN.positions.PRIME_MINISTER = 'NPC_2000'` และ **`IN.positions.HEAD_OF_STATE = 'NPC_2000'`** (`samePersonHoldsBothHosAndPm: true`) ขณะที่อดีตประธานาธิบดี `NPC_1119` ถูกเขียนทับตำแหน่งทิ้งโดยยังถือ `positionId = 'HEAD_OF_STATE'` (`alive: true, retired: false`)
  - **Test 6B (`DE`, `PTY_134`):** ผู้สมัคร `NPC_2902` ถูกตั้งค่า `imprisonedUntilTick = tick + 500` (ติดคุก) และ `stateId = 'JP'` (แปรพักตร์ไปญี่ปุ่น) ระหว่างการแข่งขัน -> ผล `resolveLeadershipContestV260` ให้ **`NPC_2902` ชนะ** ได้เป็น `PTY_134.leaderId`, `DE.positions.PRIME_MINISTER = 'NPC_2902'`, และ `DE.positions.HEAD_OF_STATE = 'NPC_2902'` ทั้งที่ติดคุกและอาศัยอยู่ประเทศญี่ปุ่น
- **สาเหตุรากเหง้า (Root Cause):**
  1. ใน `resolveLeadershipContestV260` บรรทัด `32874` เขียนเงื่อนไขว่า:
     `if (execType === 'PARLIAMENTARY' || (st.regimeCategory !== 'Constitutional_Monarchy' && st.positions.HEAD_OF_STATE === oldLeaderId))`
     ในสาธารณรัฐระบบรัฐสภา (`PARLIAMENTARY`) ที่แยกประธานาธิบดี (`HEAD_OF_STATE`) ออกจากนายกรัฐมนตรี (`PRIME_MINISTER`) เงื่อนไขด้านซ้าย `execType === 'PARLIAMENTARY'` เป็นจริงเสมอ ระบบจึงสั่ง `promoteNPC(world, winner, 'HEAD_OF_STATE')` ทับประธานาธิบดีคนเดิมและทำให้ผู้ชนะควบ 2 ตำแหน่งพร้อมกันทันที
  2. ในบรรทัด `32832–32838` กรองผู้สมัครเฉพาะ `n && n.alive && !n.retired` **ไม่ได้กรอง** `(n.imprisonedUntilTick || 0) > (world.tick || 0)`, `n.stateId === party.stateId`, หรือ `!n.defection` (และใน `startLeadershipContestV260` บรรทัด `32750` ก็ไม่กรอง `n.stateId === party.stateId` เช่นกัน)
- **ผลกระทบแบบโดมิโน (Domino Impact):**
  - ทุกครั้งที่พรรครัฐบาลใน 24 ประเทศระบบรัฐสภาเปลี่ยนหัวหน้าพรรค ประธานาธิบดีจะถูกปลดเงียบๆ กลายเป็นประมุขผี โครงสร้างแยกประมุขแห่งรัฐกับหัวหน้ารัฐบาลพังทลาย และนักโทษหรือผู้แปรพักตร์ต่างชาติสามารถชนะเลือกตั้งหัวหน้าพรรคขึ้นเป็นนายกฯ และประธานาธิบดีได้
- **แนวทางแก้ไข:**
  - เปลี่ยนเงื่อนไขบรรทัด `32874` ให้เปลี่ยน `HEAD_OF_STATE` **เฉพาะเมื่อ** `st.regimeCategory !== 'Constitutional_Monarchy' && st.positions.HEAD_OF_STATE === oldLeaderId` เท่านั้น (ไม่รวม `execType === 'PARLIAMENTARY'` ที่ประมุขเป็นคนละคนกับนายกฯ) และก่อน `promoteNPC` ให้ปลดตำแหน่งเดิมของ `winner` ก่อน
  - เพิ่มเงื่อนไขกรอง `!(n.imprisonedUntilTick && n.imprisonedUntilTick > (world.tick || 0)) && n.stateId === party.stateId && !n.defection` ทั้งใน `startLeadershipContestV260` (บรรทัด `32750`) และ `resolveLeadershipContestV260` (บรรทัด `32834–32836`)

---

### `R2W4-03-03` — วิกฤตสืบราชสมบัติ (`stepSuccessionCrisesV250`) ชิงตัวประมุขต่างชาติข้ามประเทศโดยไม่ปลดตำแหน่งเดิม + นับคะแนนผู้ท้าชิงที่เสียชีวิตแล้วจนเสกคนแปลกหน้า + ทิ้งผู้สำเร็จราชการ (`regentId`) เป็นประมุขผี
- **ระดับความรุนแรง:** P0

- **ฟังก์ชันและบรรทัดที่เกี่ยวข้อง:**
  - `stepSuccessionCrisesV250` (`src/engine.js` บรรทัด `25629–25810`, โดยเฉพาะ `25689–25721`)
  - `openSuccessionCrisisV250` (`src/engine.js` บรรทัด `25492–25627`)
- **ค่าที่วัดได้จาก Node.js:**
  - **Test 5A (`TH` Succession Crisis + `FOREIGN_CONSORT`):** เมื่อ `NPC_1101` (จักรพรรดิของ `JP`) เข้าชิงบัลลังก์ในฐานะ `FOREIGN_CONSORT` และชนะในวันที่ 60:
    - `winnerId = 'NPC_1101'`, `winnerStateId = 'TH'`, `TH.positions.HEAD_OF_STATE = 'NPC_1101'`
    - แต่ `JP.positions.HEAD_OF_STATE` **ยังคงเป็น `'NPC_1101'`** (`jpHeadNowInTH: true`) ทำให้ NPC คนเดียวครองตำแหน่งประมุขของทั้งไทยและญี่ปุ่นพร้อมกันโดยไม่มีการสืบทอดบัลลังก์ในญี่ปุ่น
    - ผู้สำเร็จราชการชั่วคราว `NPC_1743` (`crisis.regentId`) ซึ่งรับตำแหน่ง `HEAD_OF_STATE` ระหว่างวิกฤตยังคงมี `positionId = 'HEAD_OF_STATE'` ค้างอยู่หลังวิกฤตจบ
  - **Test 5B (`GB` Succession Crisis + Dead Claimant):** สังหารผู้ท้าชิงคะแนนนำ `NPC_1266` ระหว่างขั้น `DISPUTE` ขณะที่ผู้ท้าชิงรอง `NPC_1354` ยังมีชีวิต (`alive: true`):
    - หลังวิกฤตจบ `crisis.winner = 'NPC_4064'` (`Chiara Asquith` — NPC ที่ถูกสร้างขึ้นใหม่แบบสุ่ม) โดย `winnerWasAnyOriginalClaimant = false` ข้ามหัวผู้ท้าชิง `NPC_1354` ที่ยังมีชีวิตอยู่
- **สาเหตุรากเหง้า (Root Cause):**
  1. ในขั้น `COUNCIL` บรรทัด `25691–25700` ลูปคำนวณคะแนน `cr.claimants.forEach(...)` **ไม่ตรวจสอบ** `npcObj && npcObj.alive && !npcObj.retired && !(npcObj.imprisonedUntilTick > world.tick)` ดังนั้นหากผู้ท้าชิงที่ตายไปแล้วได้คะแนนสูงสุด `bestClaimant` จะเป็นคนตาย แล้วบรรทัด `25703–25708` จึงเข้าเงื่อนไข `if (!winnerNpc || !winnerNpc.alive)` ไปสุ่มสร้าง NPC แปลกหน้าขึ้นมาครองบัลลังก์แทนที่จะเลือกผู้ท้าชิงที่ยังมีชีวิตอันดับถัดไป
  2. ในบรรทัด `25709–25712` เมื่อ `winnerNpc` ชนะ ระบบสั่ง `winnerNpc.stateId = st.id; promoteNPC(world, winnerNpc, 'HEAD_OF_STATE')` ทันที **โดยไม่เรียก `handleNPCSuccession` หรือ `unassignNPCFromPosts` ในรัฐเดิมของ `winnerNpc`** (กรณี `FOREIGN_CONSORT` หรือ `MILITARY_STRONGMAN` ที่ยังถือตำแหน่ง `SUPREME_COMMANDER`) และไม่ลดขั้น/คืนตำแหน่งเดิมให้ `cr.regentId`
- **ผลกระทบแบบโดมิโน (Domino Impact):**
  - ประเทศต้นทางของ `FOREIGN_CONSORT` มีประมุขเป็นคนต่างด้าวที่ย้ายสัญชาติไปแล้ว, ผู้นำทหารที่ชนะวิกฤตควบตำแหน่ง `SUPREME_COMMANDER` + `HEAD_OF_STATE`, ผู้สำเร็จราชการค้างเป็นประมุขซ้อน, และตระกูลคู่แข่งที่ยังมีชีวิตถูกตัดสิทธิ์อย่างไม่เป็นธรรมเมื่อคู่แข่งตาย
- **แนวทางแก้ไข:**
  - กรอง `cr.claimants` เฉพาะผู้ท้าชิงที่ยังมีชีวิต ไม่ถูกจำคุก และไม่เกษียณ ก่อนคำนวณคะแนนในบรรทัด `25691` (สร้าง fallback NPC เฉพาะเมื่อไม่มีผู้ท้าชิงที่มีชีวิตเหลืออยู่เลย)
  - ก่อนเปลี่ยน `winnerNpc.stateId` และเรียก `promoteNPC` ให้เรียก `handleNPCSuccession(world, winnerNpc, 'resigned', 'ขึ้นครองราชย์/สืบทอดอำนาจ')` เพื่อปลดตำแหน่งเดิมในรัฐต้นทาง/กองทัพให้เรียบร้อย และคืนตำแหน่งหรือลดขั้น `cr.regentId` ออกจาก `HEAD_OF_STATE`

---

### `R2W4-03-04` — การเนรเทศผู้แพ้ศึกชิงบัลลังก์ (`createPoliticalExile`) และกลไก `restorePoliticalExile` สร้างรัฐประหารปลอม คงตำแหน่งกองทัพในประเทศเดิม และทำให้ `HEAD_OF_STATE` เป็น `null` เมื่อผู้นำพลัดถิ่นเสียชีวิต
- **ระดับความรุนแรง:** P0

- **ฟังก์ชันและบรรทัดที่เกี่ยวข้อง:**
  - `stepSuccessionCrisesV250` (`src/engine.js` บรรทัด `25742–25754`)
  - `createPoliticalExile` (`src/engine.js` บรรทัด `6862–6880`)
  - `restorePoliticalExile` (`src/engine.js` บรรทัด `6882–6906`)
- **ค่าที่วัดได้จาก Node.js:**
  - **Test 5C (`TH`, Seed `202611719`):** เมื่อผู้แพ้วิกฤตสืบราชสมบัติ `NPC_1755` (ซึ่งดำรงตำแหน่ง `ARMY_CHIEF`) ตกเงื่อนไขเนรเทศ (`roll < 0.40`):
    - `world.yearStats.coups` เพิ่มขึ้น `+2` จากผู้แพ้ 2 คนที่ถูกเรียก `createPoliticalExile` ทั้งที่ไม่มีการรัฐประหารใดๆ เกิดขึ้น
    - `NPC_1755` ยังคงมี `stateId = 'TH'` และยังถือตำแหน่ง **`ARMY_CHIEF`** ใน `TH.positions` ทั้งที่มี `exileHostId = 'IQ'`
    - เมื่อลด `TH.stability = 10` แล้วเดินเกม 5 วัน `restorePoliticalExile` ทำงาน สั่งเกษียณกษัตริย์ผู้ชนะตัวจริง (`NPC_1002`, `retired = true`) และยึดบัลลังก์ให้ `NPC_1755` (`exiledLoserHijackedThrone: true`)
  - **Test 3 (`BR` — Dead Exile Restore):** หลังประมุขที่ถูกเนรเทศเสียชีวิตในต่างแดน (`alive = false`) แล้ว `BR.stability` ลดเหลือ `10` และเดินเกม 30 วัน:
    - `restorePoliticalExile` สั่ง `retireNPC` ปลดประมุขคนปัจจุบัน `NPC_2458` (`retired = true`) ที่บรรทัด `6888` แต่ข้ามบล็อก `if (leader && leader.alive)` ที่บรรทัด `6890`
    - ผลลัพธ์: **`BR.positions.HEAD_OF_STATE = null`**, `pe.active = false`, พร้อมบันทึกเหตุการณ์ `COUP` ว่าผู้นำที่ตายไปแล้วเดินทางกลับมารับตำแหน่งอย่างผู้ชนะ
- **สาเหตุรากเหง้า (Root Cause):**
  1. `stepSuccessionCrisesV250` (บรรทัด `25749–25750`) เรียก `createPoliticalExile(world, st, loserNpc)` โดยตรงในระบอบ `Constitutional_Monarchy` ซึ่งฟังก์ชันนี้ถูกออกแบบมาเฉพาะหลังการรัฐประหาร (`world.yearStats.coups++` และลงข่าว "กองทัพยึดอำนาจตั้งคณะปฏิรูปฯ") แถม `createPoliticalExile` ไม่ได้เรียก `unassignNPCFromPosts` และไม่เปลี่ยน `oldLeader.stateId` เป็น `host.id`
  2. `restorePoliticalExile` (บรรทัด `6882–6906`) ไม่ตรวจสอบว่า `leader && leader.alive` ก่อนสั่ง `retireNPC(world, world.npcs[juntaHeadId])` ที่บรรทัด `6888` และไม่เลือกทายาทหรือผู้สืบทอดหาก `leader` เสียชีวิตไประหว่างลี้ภัย
- **ผลกระทบแบบโดมิโน (Domino Impact):**
  - รัฐที่ไม่มีรัฐประหารกลับมีสถิติ `coups` พุ่งสูง ผู้ลี้ภัยยังบัญชาการกองทัพในประเทศเดิมได้ และหากผู้นำรัฐบาลพลัดถิ่นเสียชีวิตก่อนรัฐต้นทางเสถียรภาพตกต่ำ รัฐจะสูญเสียประมุขแห่งรัฐจน `HEAD_OF_STATE` กลายเป็น `null`
- **แนวทางแก้ไข:**
  - ใน `createPoliticalExile` ให้เรียก `unassignNPCFromPosts(world, oldLeader)` และเปลี่ยน `oldLeader.stateId = host.id` (หรือแยก `kind: 'DYNASTIC_CLAIMANT'` เพื่อไม่ให้ปั๊ม `world.yearStats.coups++` และไม่ให้เขียนข่าวรัฐประหารปลอม)
  - ใน `restorePoliticalExile` ให้ตรวจสอบ `if (!leader || !leader.alive)` ก่อนปลด `juntaHeadId` โดยหากผู้นำพลัดถิ่นตายแล้วให้เลือกผู้สืบทอดจากเครือข่ายพลัดถิ่น/ทายาท หรือยุติ `politicalExile` แทนการทิ้ง `HEAD_OF_STATE = null`

---

### `R2W4-03-05` — สคีมา `kinV250` ของเยาวชนที่โตเป็นผู้ใหญ่ (`convertYouthToNpcV270`) ไม่ตรงกับระบบสืบราชสันตติวงศ์และมรดก ทำให้ลูกแท้ๆ ถูกลดชั้นเป็นญาติห่างๆ และทรัพย์สินบิดาถูกทำลายทิ้ง 100%
- **ระดับความรุนแรง:** P1

- **ฟังก์ชันและบรรทัดที่เกี่ยวข้อง:**
  - `convertYouthToNpcV270` (`src/engine.js` บรรทัด `39762–39834`, โดยเฉพาะ `39794–39804`)
  - `computeOrderedSuccessionHeirsV250` (`src/engine.js` บรรทัด `25372–25394`)
  - `getKinOfV250` (`src/engine.js` บรรทัด `26547–26556`)
  - `handleNPCDeath` wrapper (`src/engine.js` บรรทัด `29237–29267`)
- **ค่าที่วัดได้จาก Node.js:**
  - **Test 4A (`TH` Royal House):** แปลง `YOUTH_TEST_PRINCE` (อายุ 22, `parentIds: ['NPC_1001']`) ผ่าน `convertYouthToNpcV270` ได้ `NPC_3885`:
    - `kinV250` มีคีย์ `parents: { fatherId: 'NPC_1001', motherId: null }` และ `siblings: []` แต่ **`fatherId` ระดับบนเป็น `undefined`** (`hasTopLevelFatherId: false`)
    - `getKinOfV250(w, 'NPC_3885').father` คืนค่า **`null`**
    - `inKingChildren = false` (ไม่ถูกเพิ่มลงใน `king.kinV250.children`)
    - `computeOrderedSuccessionHeirsV250` จัด `NPC_3885` ไว้ที่ **`rank = 1`** (อันดับ 2 แพ้ `NPC_1601` ญาติสายรองอายุ 40) เพราะ `getDegree(NPC_3885)` คืนค่า `3` (ญาติห่างๆ) แทน `0` (บุตรโดยตรง)
  - **Test 1 (`US` Quad-Hat Death):** เมื่อประมุข `NPC_1020` (`wealthM = 500`) เสียชีวิตโดยมีบุตรใน `youthV270` แต่ `hos.kinV250.children.length === 0` ส่งผลให้ **`lastDissolvedWealthM` พุ่งขึ้น `+500`** (ทรัพย์สินทั้ง 100% ถูกทำลายหายไปจากระบบ ไม่ตกถึงบุตรเลย)
- **สาเหตุรากเหง้า (Root Cause):**
  1. `convertYouthToNpcV270` (บรรทัด `39794–39804`) สร้างโครงสร้าง `kinV250` แบบใหม่ (`parents: { fatherId, motherId }`, `siblings: []`) ซึ่งขัดกับสคีมาของระบบ `kinV250` ทั้งหมดที่ใช้ `n.kinV250.fatherId` และ `n.kinV250.siblingIds` (บรรทัด `25372, 25381, 25383, 25390, 26547`)
  2. `convertYouthToNpcV270` ไม่เคยเพิ่ม `{ npcId: newNpc.id, name: newNpc.name, age: newNpc.age, gender: newNpc.gender, alive: true }` เข้าไปใน `parentNpc.kinV250.children` และไม่เรียก `assignHeirPartyInheritanceV260(world, newNpc, parentNpc)`
  3. `handleNPCDeath` (บรรทัด `29249–29267`) แบ่งมรดก 50% เฉพาะให้ `npc.kinV250.children` ไม่รวมบุตรที่ยังอยู่ใน `world.youthV270` และไม่โอนให้ทายาทสายรองในตระกูลหากไม่มีบุตร/คู่สมรส
- **ผลกระทบแบบโดมิโน (Domino Impact):**
  - ทายาทรุ่นใหม่ทุกคนที่เติบโตจากระบบ `youthV270` ขาดสายสัมพันธ์ทางกฎหมายกับบิดาในระบบราชวงศ์และพรรคการเมือง ถูกลดชั้นในลำดับสืบราชสันตติวงศ์ และสูญเสียมรดกทรัพย์สินของบิดามารดาทั้งหมด
- **แนวทางแก้ไข:**
  - ใน `convertYouthToNpcV270` ให้ตั้งค่า `fatherId: youth.parentIds?.[0] || null`, `siblingIds: []`, เพิ่มรายการบุตรเข้า `pNpc.kinV250.children` ของบิดามารดา, และเรียก `assignHeirPartyInheritanceV260` เมื่อบิดามารดาสังกัดพรรค
  - ใน `handleNPCDeath` ให้ตรวจสอบบุตรใน `world.youthV270` ที่ตรงกับ `parentIds.includes(npc.id)` เพื่อเก็บกองทุนมรดก (`inheritedM`) รอไว้จนโตเป็นผู้ใหญ่

---

### `R2W4-03-06` — การสูญสิ้นตระกูล (Dynasty Extinction) ลบอ็อบเจกต์ตระกูลทิ้งทันทีจนทายาทเยาวชนไม่สามารถฟื้นตระกูลได้ พร้อมทิ้ง `patronHouseIds` / `headOfHouseId` ค้างผี และเปิดช่องให้ผู้แปรพักตร์ติดลำดับสืบราชสันตติวงศ์
- **ระดับความรุนแรง:** P1

- **ฟังก์ชันและบรรทัดที่เกี่ยวข้อง:**
  - `syncHousesWithDynastiesV250` (`src/engine.js` บรรทัด `24856–24928`, โดยเฉพาะ `24916–24927`)
  - `runAnnualKinCycleV250` (`src/engine.js` บรรทัด `26287–26307`, `26339–26344`)
  - `handleNPCDeath` wrapper (`src/engine.js` บรรทัด `29269–29277`)
  - `convertYouthToNpcV270` (`src/engine.js` บรรทัด `39805–39809`)
  - `computeOrderedSuccessionHeirsV250` (`src/engine.js` บรรทัด `25366–25374`)
- **ค่าที่วัดได้จาก Node.js:**
  - **Test 4B (`DE_Schmidt`):** หลังสังหารสมาชิกผู้ใหญ่ทั้ง 2 คน:
    - ทันทีหลังตาย: `house.extinct = false`, `house.headOfHouseId = 'NPC_2910'` (`alive = false`), `world.dynasties['DE_Schmidt']` ยังแสดง `membersCount: 2, prestige: 95, wealthM: 79.2`
    - หลังเดินเกม 365 วัน: `world.kinV250.houses['DE_Schmidt']` และ `world.dynasties['DE_Schmidt']` ถูกลบหายออกจากแผนที่ตระกูลทั้งหมด แต่ `deParty.patronHouseIds` **ยังคงเก็บ `'DE_Schmidt'`** (`stillInPartyPatronHouseIds: true`)
  - **Test 4C (`YOUTH_REVIVE_TEST`):** เมื่อทายาทเยาวชนของ `DE_Schmidt` โตเป็นผู้ใหญ่เป็น `NPC_4820` ผ่าน `convertYouthToNpcV270` ผลลัพธ์คือ `inHouseMembers = false` และ `NPC_4820.kinV250.houseId` ชี้ไปที่ ID ตระกูลที่ถูกลบไปแล้ว
- **สาเหตุรากเหง้า (Root Cause):**
  1. `syncHousesWithDynastiesV250` (บรรทัด `24920–24925`) ลบตระกูลที่ไม่มีผู้ใหญ่ที่มีชีวิตทิ้งทันทีเมื่อ `!world.kinV250._keepExtinctHouses` โดยไม่ตรวจสอบว่ายังมีบุตรเยาวชนของตระกูลนั้นอยู่ใน `world.youthV270` หรือไม่ และไม่ล้าง `houseId` ออกจาก `party.patronHouseIds` หรือ `hB.feuds`
  2. ใน `runAnnualKinCycleV250` (บรรทัด `26287–26306`) หากตระกูลถูกตั้ง `house.extinct = true` โค้ดสั่ง `continue;` ที่บรรทัด `26306` ข้ามการอัปเดต `world.dynasties[house.id]` (บรรทัด `26339–26344`) และไม่ล้าง `house.headOfHouseId` หรือยุติ `feuds` กับตระกูลคู่แค้น
  3. `convertYouthToNpcV270` (บรรทัด `39805–39809`) ไม่สร้าง/ฟื้นตระกูลกลับคืน (`h.extinct = false`, `h.headOfHouseId = newNpc.id`) เมื่อทายาทเยาวชนเติบโตขึ้นมา
  4. `computeOrderedSuccessionHeirsV250` (บรรทัด `25366–25374`) ไม่กรอง `n.stateId === st.id && !n.defection` ทำให้ญาติที่แปรพักตร์ไปอยู่รัฐศัตรูยังติดโผผู้สืบราชสันตติวงศ์
- **ผลกระทบแบบโดมิโน (Domino Impact):**
  - ตระกูลที่มีทายาทเยาวชนรอโตถูกทำลายประวัติ ศักดิ์ศรี และสิทธิ์ในบัลลังก์อย่างถาวร พรรคการเมืองอ้างอิงตระกูลอุปถัมภ์ที่ไม่มีอยู่จริง และผู้แปรพักตร์ข้ามประเทศยังถูกคำนวณเป็นรัชทายาท
- **แนวทางแก้ไข:**
  - ปกป้องตระกูลที่มีทายาทใน `world.youthV270` ไม่ให้ถูกลบใน `syncHousesWithDynastiesV250`, ตั้ง `house.extinct = true` พร้อมอัปเดต `world.dynasties` และล้าง `party.patronHouseIds` + `feuds` เฉพาะเมื่อไม่มีทั้งผู้ใหญ่และเยาวชน
  - ใน `convertYouthToNpcV270` หากตระกูลเคย `extinct` หรือไม่มีประมุขที่มีชีวิตให้ฟื้น `h.extinct = false` และตั้ง `h.headOfHouseId = newNpc.id`
  - เพิ่มเงื่อนไข `if (n.stateId !== st.id || n.defection) return false;` ใน `computeOrderedSuccessionHeirsV250` (บรรทัด `25370`)

---

### `R2W4-03-07` — Power Network 2.0 คำนวณพลังเครือข่ายและข่าวกรองจากความสัมพันธ์กับคนตาย/ID ที่ถูกลบ + ไม่มีการแพร่กระจายความเศร้าโศก ความแค้น หรือการเปลี่ยนแปลงความภักดีเมื่อผู้นำ/ญาติถูกสังหารหรือจับกุม
- **ระดับความรุนแรง:** P1

- **ฟังก์ชันและบรรทัดที่เกี่ยวข้อง:**
  - `recalculateNPCPowerModel` (`src/engine.js` บรรทัด `10498–10521`)
  - `handleNPCSuccession` (`src/engine.js` บรรทัด `10925–10979`)
  - `handleNPCDeath` (`src/engine.js` บรรทัด `2611–2627`, `29215–29314`)
  - `triggerBloodFeudV250` (`src/engine.js` บรรทัด `26351–26412`)
  - `ensureStateFactions` (`src/engine.js` บรรทัด `11124–11138`)
- **ค่าที่วัดได้จาก Node.js:**
  - **Test 1 (`US` Ally):** พันธมิตรของประมุข `NPC_1020` (มีความสัมพันธ์ `subordinate: strength=55, trust=74, loyalty=72`) มีค่าก่อนและหลังประมุขถูกลอบสังหารเท่ากันทุกประการ: `networkPower: 62 -> 62`, `loyalty: 80 -> 80`, `secretsHeld: 35 -> 35` (`0` การเปลี่ยนแปลง)
  - **Test 8A (`JP`, `NPC_1101`):** เมื่อตั้งค่า `relationships` 3 รายการให้ชี้ไปที่คนตาย 1 คน และ ID ผีที่ไม่มีอยู่ใน `world.npcs` อีก 2 คน (`NPC_DELETED_999999`, `NPC_DELETED_999998`, `hidden: true`) ระบบคำนวณได้ **`networkPower: 69`**, **`secretsHeld: 65`**, **`intelNetwork: 74`** (ได้โบนัสเต็มจากคนตายและ ID ผี)
  - **Test 8B (`JP` Blood Feud):** หลังเรียก `triggerBloodFeudV250` (`feudIntensity: 55`) สมาชิกตระกูลที่มีชีวิตทั้ง 3 คน (`NPC_1103`, `NPC_1959`, `NPC_1971`) มีจำนวน `relationships` (`4, 3, 4`) และ `loyalty` (`91, 84, 69`) **ไม่เปลี่ยนแปลงเลยแม้แต่จุดเดียว**
  - **Test 2 (`FR` Imprisonment):** เมื่อประมุขตระกูล `NPC_2828` ถูกจำคุก (`arrested`) ตลอด 365 วัน `house.headOfHouseId` ยังคงเป็น `'NPC_2828'` (`hosHouseHeadStillSame: true`) และใน Test 1/2/3 ทันทีหลังตาย/จับกุม/เนรเทศ `st.factions[0].leaderNpcId` ค้างเป็นคนตาย/นักโทษจนกว่าจะถูกพรรคเขียนทับ เพราะ `ensureStateFactions` (บรรทัด `11124, 11129`) เช็กเพียง `!world.npcs[f.leaderNpcId]` โดยไม่เช็ก `.alive` หรือ `.retired`
- **สาเหตุรากเหง้า (Root Cause):**
  1. `recalculateNPCPowerModel` (บรรทัด `10498–10520`) ไม่กรองความสัมพันธ์ที่เป้าหมายเสียชีวิต (`!other.alive`) เกษียณ หรือถูกลบ (`!other`) แถมบรรทัด `10513` กำหนด fallback `otherAuth = other ? (other.authority || 50) : 50` ทำให้ ID ที่ถูกลบไปแล้วได้รับพลังอำนาจปลอม 50 และยังถูกนับรวมใน `rels.length * 4` และ `secretContactsCount`
  2. ทั้ง `handleNPCDeath`, `handleNPCSuccession`, และ `triggerBloodFeudV250` ไม่มีการวนลูปปรับค่าความสัมพันธ์ (`relationships`), ความภักดี (`loyalty`), ความไม่พอใจ (`grievance`), หรือสร้างความสัมพันธ์ `enemy`/`rival` ระดับตัวบุคคลให้แก่ญาติ คู่สมรส หรือพันธมิตรใกล้ชิดของเหยื่อ (การสร้าง `rival` ในระดับตัวบุคคลเกิดเฉพาะเมื่อ `runMonthlyFeudCycleV250` สุ่มเจอตระกูลคู่แค้นด้วยโอกาส 5% และ `intensity >= 70` เท่านั้น)
  3. `handleNPCSuccession` กรณี `arrested`/`exiled` ไม่ส่งต่อตำแหน่ง `house.headOfHouseId` และ `ensureStateFactions` บรรทัด `11124, 11129` ไม่ตรวจ `!world.npcs[f.leaderNpcId].alive || world.npcs[f.leaderNpcId].retired`
- **ผลกระทบแบบโดมิโน (Domino Impact):**
  - คะแนน `networkPower` และ `realInfluence` ใน Power Network 2.0 บิดเบือนด้วยเครือข่ายคนตาย การลอบสังหารหรือจำคุกผู้นำคนสำคัญไม่สร้างคลื่นความโกรธแค้นหรือการเปลี่ยนขั้วความภักดีในหมู่ลูกน้อง/ญาติจริง และกลุ่มอิทธิพลที่ไม่ได้ผูกกับพรรคจะค้างหัวหน้ากลุ่มที่เป็นคนตายหรือนักโทษ
- **แนวทางแก้ไข:**
  - ใน `recalculateNPCPowerModel` (บรรทัด `10498–10520`) ให้ข้ามรายการที่ `!other || !other.alive || other.retired` ก่อนคำนวณ `relBonus`, `activeRelsCount`, และ `secretContactsCount`
  - เพิ่มกลไก Grief/Vendetta Propagation ใน `handleNPCDeath` (กรณีลอบสังหาร) และ `triggerBloodFeudV250` เพื่อเพิ่ม `grievance` / ลด `loyalty` ต่อรัฐหรือผู้ก่อเหตุ และสร้างความสัมพันธ์ `enemy` (`strength: -70`) ระหว่างญาติ/พันธมิตรใกล้ชิดกับผู้ลงมือหรือผู้นำตระกูลคู่แค้นทันที
  - อัปเดต `ensureStateFactions` (บรรทัด `11124, 11129`) ให้เช็ก `!world.npcs[f.leaderNpcId].alive || world.npcs[f.leaderNpcId].retired || (world.npcs[f.leaderNpcId].imprisonedUntilTick > world.tick)` และโอน `house.headOfHouseId` เมื่อประมุขตระกูลถูกจำคุกหรือเนรเทศ

---

## สรุปภาพรวมตามระดับความรุนแรง (Pass-2 New Findings Summary)

| ระดับ | จำนวน | รหัสข้อค้นพบใหม่ |
| :--- | :---: | :--- |
| **P0 (Critical)** | 4 | `R2W4-03-01`, `R2W4-03-02`, `R2W4-03-03`, `R2W4-03-04` |
| **P1 (High)** | 3 | `R2W4-03-05`, `R2W4-03-06`, `R2W4-03-07` |
| **รวมทั้งหมด** | **7** | **ไม่ซ้ำกับ `W4-03-01` ถึง `W4-03-08` แม้แต่รายการเดียว** |
