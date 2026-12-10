# รายงานการตรวจสอบเชิงลึก รอบที่ 2 (Pass-2 Deep Forensic Re-Audit) — R2W2-08: Disasters, Refugees, Migration & Global Crises

- **รหัสผู้ตรวจสอบ:** Auditor R2W2-08 (Read-Only Pass-2 Forensic Re-Audit)
- **โปรเจกต์ / เวอร์ชัน:** World 2026 v2.7.1 (`/working_dir/c_e0709140ac013b10/world2026_dev/`)
- **วันที่ตรวจสอบ:** 2026-12-10
- **เอกสารอ้างอิงเพื่อป้องกันการซ้ำซ้อน:** ตรวจสอบรายงาน Pass-1 (`world2026_audit_pack/wave2_politics_society_lifepaths/W2_08_disasters_refugees_crises.md` ทั้ง 17 ประเด็น `W2-08-01` – `W2-08-17`) เรียบร้อยแล้ว **ทุกข้อค้นพบในรายงานฉบับนี้เป็นข้อค้นพบใหม่ 100% ที่ไม่ซ้ำกับ Pass-1**
- **ขอบเขตและวิธีทดสอบ:** รัน Node.js Forensic Probes แบบ Read-Only 8 ชุด (ไม่แก้ไขไฟล์ใดๆ ใน `world2026_dev/`) ครอบคลุม:
  1. กฎการอนุรักษ์ประชากร (Population Conservation) ระหว่างคลื่นผู้ลี้ภัยสงคราม/ยึดครอง/การเดินทางกลับ และการรวมชาติ (`executeStateUnification`)
  2. เส้นโค้งการแพร่ระบาดและวัคซีนของโรคระบาด (`stepEpidemicsV240`) และเส้นโค้งการฟื้นฟูภัยพิบัติสภาพภูมิอากาศ (`stepDisastersLifecycleV240`)
  3. โดมิโนวิกฤตข้ามระบบ (V2.4.0 Military Readiness Wrapper, V2.6.0 Party/Chronicle Wrapper, V2.7.0 Needs & Sector Demand Cascade)
  4. งบประมาณและความสัมพันธ์ทางการทูตจากความช่วยเหลือด้านมนุษยธรรม (`evaluateDisasterInternationalAidV240`, `INTERNATIONAL_AID_CONFERENCE`)
  5. การตรวจหลัก **100% Strict Neutrality** และ **100% Organic Emergence**

## สรุปภาพรวม (Executive Summary)

| ระดับความรุนแรง | จำนวนข้อค้นพบใหม่ | รหัสประเด็น |
|---|---:|---|
| **P0 (Critical)** | **2** | `R2W2-08-01`, `R2W2-08-02` |
| **P1 (High)** | **6** | `R2W2-08-03`, `R2W2-08-04`, `R2W2-08-05`, `R2W2-08-06`, `R2W2-08-07`, `R2W2-08-08` |
| **P2 (Medium)** | **3** | `R2W2-08-09`, `R2W2-08-10`, `R2W2-08-11` |
| **P3 (Low)** | **1** | `R2W2-08-12` |
| **รวมข้อค้นพบใหม่ทั้งหมด** | **12** | `R2W2-08-01` – `R2W2-08-12` |

## รายละเอียดข้อค้นพบใหม่ทั้งหมด (New Verified Forensic Findings)

### `R2W2-08-01` — ประชากรผู้พลัดถิ่นในประเทศ 55% จากสงครามและการยึดครอง "สูญสลายถาวรจากโลก" และ `emigratedM` ไม่เคยลดลงเมื่อกลับบ้าน

**ระดับความรุนแรง:** P0

- **ตำแหน่งและฟังก์ชัน:** `src/engine.js:19193-19217`, `src/engine.js:19233-19268` (`runMigrationCycleV230`), `src/engine.js:19047` (`createOrUpdateRefugeeFlowsV230`)
- **ความแตกต่างจาก Pass-1:** รายงาน `W2-08-03` ตรวจพบเฉพาะกรณี `COLLAPSE`/`DISASTER` ไม่หัก `popM` แล้วชุบชีวิตคนตาย แต่ยังไม่พบการละเมิด Population Conservation แบบ **ประชากรหายถาวร (Permanent Population Vanishing)** ในกรณี `WAR` และ `OCCUPATION`
- **หลักฐานจาก Node.js Probe (Probe 1 — สงคราม `FR` vs `DE` 150 วัน โดยตั้งยอดผู้เสียชีวิตจากการรบ = 0 แล้วสันติภาพ 5 ปีเต็ม):**
  ```text
  frStartPop: 21.0000M -> midFrPop: 20.2192M (frPopLost: 0.7808M)
  frDisplacedInternalM: 0.429M (55%) | frEmigratedM: 0.352M (45%)
  หลังสันติภาพ 5 ปี (activeFlowsLeft: 0 — ผู้ลี้ภัยกลับบ้านครบ 100%):
    endFrPop: 20.5728M
    PERMANENTLY_VANISHED_FR_POP_M: 0.4272M (54.7% ของผู้พลัดถิ่นทั้งหมดหายสาบสูญถาวร!)
    PERMANENTLY_VANISHED_DE_POP_M: 0.3365M
    PERMANENTLY_VANISHED_GLOBAL_POP_M: 0.7637M (763,700 คนหายไปจากโลกโดยไม่มีใครตาย!)
    frEmigratedM_afterAllReturned: 0.352M (ไม่ลดเหลือ 0)
  ```
- **สาเหตุรากเหง้า (Root Cause):**
  1. ใน `runMigrationCycleV230` บรรทัด `19194-19203` (`WAR`) และ `19206-19216` (`OCCUPATION`) ระบบหัก `city.popM` ออก **เต็ม 100% ของ `actualDisp`**
  2. จากนั้นแบ่ง `internalM = actualDisp * 0.55` ไปบวกเข้าตัวนับสเกลาร์ `st.migrationV230.displacedInternalM` เท่านั้น **โดยไม่เคยย้ายประชากร 55% นี้ไปบวกเข้า `popM` ของเมืองปลอดภัยอื่นในประเทศ** และส่งเพียง `crossM = actualDisp * 0.45` เข้า `createOrUpdateRefugeeFlowsV230`
  3. เมื่อสงครามจบและผู้ลี้ภัยเข้าสู่สถานะ `RETURNING` (บรรทัด `19249-19252`) ระบบคืนเฉพาะ `fromSettled + fromStranded` (ส่วน 45%) กลับเข้า `origCity.popM` ทำให้ส่วน `internalM` (55%) **หายสาบสูญไปจากประชากรโลกตลอดกาล**
  4. นอกจากนี้ `originSt.migrationV230.emigratedM` ที่บวกไว้ในบรรทัด `19047` **ไม่เคยถูกหักออกเลย** เมื่อผู้ลี้ภัยเดินทางกลับ (`RETURNING`)
- **ผลกระทบแบบโดมิโน (Domino Impact):**
  ทุกสงครามในโลกจำลองจะทำให้ประชากรโลกหดหายอย่างผิดธรรมชาติเกินจริงมากกว่าสองเท่าของยอดผู้เสียชีวิตจริง ส่งผลกระทบลูกโซ่ต่อฐานภาษี แรงงาน กำลังพล และ GDP ของรัฐในระยะยาว รวมถึงทำให้ค่า `emigratedM` พองตัวไม่สิ้นสุด
- **แนวทางแก้ไข (Fix Recommendation):**
  1. สำหรับ `internalM` (55%): หากรัฐมีเมืองปลอดภัยอื่น (`!c.isFrontline && !c.isOccupied`) ให้โอน `internalM` ไปเพิ่มใน `popM` ของเมืองปลอดภัยเหล่านั้น (พร้อมบันทึก `st.migrationV230.idpByCity[cityId]`) หรือหักออกจาก `origCity.popM` เฉพาะส่วน `crossM` (45%) ที่ข้ามพรมแดนจริง แล้วเก็บ `internalM` เป็นสถานะผู้พลัดถิ่นภายในโดยไม่ลบออกจาก `city.popM` รวมของประเทศ
  2. ในลูป `RETURNING` (บรรทัด `19247-19252`) ให้หัก `originSt.migrationV230.emigratedM = Math.max(0, +(emigratedM - (fromSettled + fromStranded)).toFixed(3))` ทุกครั้งที่มีผู้ลี้ภัยเดินทางกลับ

### `R2W2-08-02` — โดมิโนภัยพิบัติและผู้พลัดถิ่นสู่ระบบความต้องการเศรษฐกิจ V2.7.0 พัง 100% จากชื่อฟิลด์ผิด (`d.type` แทน `d.typeId` และ `internallyDisplacedM` แทน `displacedInternalM`)

**ระดับความรุนแรง:** P0

- **ตำแหน่งและฟังก์ชัน:** `src/engine.js:37741-37746`, `src/engine.js:37792`, `src/engine.js:37852`, `src/engine.js:37862` (`computeStateNeedsV270`), `src/engine.js:40390-40409` (`applyLinkSanctionWarDisasterNeedsV270`)
- **หลักฐานจาก Node.js Probe (Probe 5 — สร้าง `FLOOD` ระดับ 5 + `displacedInternalM = 2.5M` ใน `TH` และ `EPIDEMIC` ระดับ 4 ใน `DE` แล้วเรียก `applyLinkSanctionWarDisasterNeedsV270`):**
  ```text
  floodDetectedInFoodDrivers: false
  foodDriversFlood: [ 'ความมั่นคงทางอาหาร (60/100) และผลผลิตเกษตรเฉลี่ย (63/100)' ]
  idp2_5M_DetectedInHousingDrivers: false
  housingDriversIdp: [ 'ความต้องการที่อยู่อาศัยพื้นฐานในเขตเมือง' ]
  epidemicDetectedInHealthDrivers: false
  healthDriversEpi: [ 'ความต้องการเวชภัณฑ์ฉุกเฉินจากภัยพิบัติ' ]
  ```
- **สาเหตุรากเหง้า (Root Cause):**
  1. `spawnDisasterV240` (บรรทัด `21461`) เก็บประเภทภัยพิบัติไว้ที่คีย์ **`d.typeId`** (ไม่มีคีย์ `d.type`) แต่ใน `computeStateNeedsV270` บรรทัด `37744-37746` เขียนเช็ก **`d.type`**:
     - `hasFamineOrFlood = activeDisasters.some((d) => d.type === 'DROUGHT_FAMINE' || d.type === 'FLOOD')` ➔ เป็น `false` เสมอ (ตัดโบนัส `FOOD` need `+28` ทิ้ง 100%)
     - `hasEpidemic = activeDisasters.some((d) => d.type === 'EPIDEMIC') || Boolean(st.pandemicState && st.pandemicState.active)` ➔ เป็น `false` เสมอ เพราะ `d.type` เป็น `undefined` และ `st.pandemicState` ไม่มีอยู่จริงใน `engine.js` (ตัดโบนัส `HEALTH` need `+42` ทิ้ง 100%)
     - `hasClimateDis = activeDisasters.some((d) => ['STORM', 'WILDFIRE', 'DROUGHT_FAMINE', 'FLOOD'].includes(d.type))` ➔ เป็น `false` เสมอ
  2. บรรทัด `37852` อ่าน `mig.internallyDisplacedM` ซึ่งไม่มีอยู่จริง ชื่อฟิลด์จริงใน `ensureRefugeeV230` (บรรทัด `18850`) คือ **`mig.displacedInternalM`** ส่งผลให้ผู้พลัดถิ่นในประเทศไม่มีผลต่อ `HOUSING_REFUGEE_SERVICES` เลย
  3. บรรทัด `37741-37742` และ `40401` ไม่ได้กรอง `d.phase !== 'COMPLETE'` ทำให้ภัยพิบัติที่ฟื้นฟูเสร็จแล้วแต่รอครบรอบ 1 ปียังคงดันค่า `RECONSTRUCTION` และ `HEALTH` ค้างอยู่นานกว่า 200 วัน
- **ผลกระทบแบบโดมิโน (Domino Impact):**
  ลิงก์ `SANCTION_WAR_DISASTER_NEEDS` ของ V2.7.0 ขาดตอนโดยสิ้นเชิง ภัยแล้ง/น้ำท่วมไม่กระตุ้นความต้องการอาหารและธุรกิจเกษตร โรคระบาดไม่กระตุ้นความต้องการสาธารณสุข/เภสัชกรรม และวิกฤตผู้พลัดถิ่นในประเทศไม่สร้างความต้องการที่อยู่อาศัย
- **แนวทางแก้ไข (Fix Recommendation):**
  1. เปลี่ยน `d.type` เป็น `(d.typeId || d.type)` ทั้ง 3 บรรทัด (`37744-37746`) และกรอง `d.phase !== 'COMPLETE'` ในบรรทัด `37742` และ `40401`
  2. เปลี่ยน `mig.internallyDisplacedM` เป็น `mig.displacedInternalM` ในบรรทัด `37852`

### `R2W2-08-03` — ระบบพัฒนาวัคซีนสำเร็จและการทูตวัคซีน (Vaccine Diplomacy) เป็น Dead Code ในทางปฏิบัติ (0/20 รอบ) + โรคระบาดมีผู้เสียชีวิต 0 รายตลอดเฟส `PEAK` และ `DECLINE`

**ระดับความรุนแรง:** P1

- **ตำแหน่งและฟังก์ชัน:** `src/engine.js:22021-22084`, `src/engine.js:22126-22143` (`stepEpidemicsV240`)
- **หลักฐานจาก Node.js Probe (Probe 2 — รัน `EPIDEMIC` ระดับ 4 จำนวน 20 seeds แยกกันเป็นเวลา 370 วัน):**
  ```text
  Sample Epidemic (seed 0):
    finalEpPhase: 'ENDED' | vaccineProgress: 60.2 | vaccineBy: null
    deadTotal: 35508 | peakDeathsDuring: 0 | declineDeaths: 0
  20-run Summary:
    vaccineWinners: {} (0 จาก 20 รอบ = 0% ที่พัฒนาวัคซีนครบ 100%!)
  ```
- **สาเหตุรากเหง้า (Root Cause):**
  1. **คณิตศาสตร์ของเฟสโรคระบาดตัดจบก่อนวัคซีนถึง 100% เสมอ:** `stepEpidemicsV240` เปลี่ยน `SPREAD -> PEAK` เมื่อ `vaccineProgress >= 55` (บรรทัด `22130`) และเปลี่ยน `PEAK -> DECLINE` เมื่อ `vaccineProgress >= 60` (บรรทัด `22134`) จากนั้นในเฟส `DECLINE` บรรทัด `22081` ลดผู้ติดเชื้อแบบฮาร์ดโค้ด `curM * 0.52 - 0.0004` ทุก 5 วัน ทำให้ผู้ติดเชื้อลดต่ำกว่า `0.001M` จนเข้า `ep.phase = 'ENDED'` ภายใน ~10–14 สเต็ป (ซึ่ง `vaccineProgress` ขยับไปได้แค่ ~`60%–85%`) และเมื่อ `ep.phase === 'ENDED'` บรรทัด `22022` จะหยุดฟังก์ชันทันที ทำให้บล็อก `if (ep.vaccineProgress >= 100 && !ep.vaccineBy)` (บรรทัด `22041-22059`) **ไม่มีวันทำงานจริง**
  2. **เฟส `PEAK` และ `DECLINE` มีผู้เสียชีวิต = 0:** โค้ดคำนวณ `addDead` อยู่เฉพาะในกิ่ง `if (ep.phase === 'OUTBREAK' || ep.phase === 'SPREAD')` (บรรทัด `22070-22077`) เท่านั้น ไม่มีผู้เสียชีวิตจากผู้ติดเชื้อจำนวนมากที่ค้างอยู่ในเฟส `PEAK` หรือ `DECLINE` เลย
  3. **ค่า `vaccineProgress` ไม่มีผลต่อความเร็วการลดลงใน `DECLINE`:** บรรทัด `22081` ใช้ตัวคูณคงที่ `0.52` ไม่ว่าวัคซีนจะพัฒนาไปกี่เปอร์เซ็นต์
- **ผลกระทบแบบโดมิโน (Domino Impact):**
  ฟีเจอร์ "การทูตวัคซีน" (บริจาควัคซีนให้ 4 พันธมิตร, ความสัมพันธ์ `+4`, `trustV230 +2`, ข่าว Chronicle วัคซีนสำเร็จ) ไม่เคยเกิดขึ้นจริงตลอดเกม และเส้นโค้งการเสียชีวิตของโรคระบาดหยุดนิ่งกะทันหันทันทีที่เข้าจุดพีก (`PEAK`)
- **แนวทางแก้ไข (Fix Recommendation):**
  1. ปรับเงื่อนไข `PEAK -> DECLINE` ให้เริ่มช้าลงหรือเชื่อมกับ `vaccineProgress >= 85` และปรับอัตราการลดใน `DECLINE` ให้ขึ้นกับ `vaccineProgress` จริง (เช่น `decayFactor = 0.85 - 0.35 * (ep.vaccineProgress / 100)`) เพื่อให้การพัฒนาวัคซีนครบ 100% เกิดขึ้นจริงและเป็นตัวเร่งการยุติโรคระบาดอย่างเป็นธรรมชาติ
  2. เพิ่มการคำนวณผู้เสียชีวิตตามสัดส่วนผู้ป่วยสะสมในเฟส `PEAK` และ `DECLINE` (เช่น `curM * 1e6 * (ep.lethalityPct / 100) * 0.015` ใน `PEAK` และ `* 0.005` ใน `DECLINE`)

### `R2W2-08-04` — ละเมิด Strict Neutrality & Organic Emergence: ระบบคัดเลือกผู้บริจาคความช่วยเหลือภัยพิบัติล็อกเป้า 6 รัฐแรกใน `world.states` (`TH, US, CN, JP, RU, IN`) 100% ทุกครั้ง

**ระดับความรุนแรง:** P1

- **ตำแหน่งและฟังก์ชัน:** `src/engine.js:21614-21633` (`evaluateDisasterInternationalAidV240`)
- **หลักฐานจาก Node.js Probe (Probe 8E — ทดสอบแผ่นดินไหวระดับ 4 ในเปรู `PE` อเมริกาใต้ จำนวน 20 รอบ):**
  ```text
  Top Disaster Aid Donors across 20 runs for PE:
  [ ['TH', 20], ['US', 20], ['CN', 20], ['JP', 20], ['RU', 20], ['IN', 20] ]
  (0 ครั้งสำหรับเพื่อนบ้านอเมริกาใต้อย่าง BR, AR, CO, CL, MX!)
  ```
- **สาเหตุรากเหง้า (Root Cause):**
  `allStates = Object.values(world.states)` เรียงตามลำดับการประกาศคีย์ในอ็อบเจกต์เริ่มต้น ซึ่ง 6 ลำดับแรกคือ `TH, US, CN, JP, RU, IN` เสมอ เมื่อคัดกรอง `willingStates` แล้วเรียงด้วย `willingStates.sort((a, b) => b.relScore - a.relScore)` (บรรทัด `21632`) โดย **ไม่มีตัวแยกเสมอ (tie-breaker), ไม่มีน้ำหนักโบนัสให้ `sameReg` หรือ `isAlly`, และไม่มีการสุ่ม `rng`** ทำให้รัฐที่มี `relScore` เท่ากัน (เช่น ค่าตั้งต้น `55` หรือ `60`) ถูกรักษาลำดับเดิม (stable sort) แล้ว `.slice(0, 6)` จึงหยิบ **`TH, US, CN, JP, RU, IN` ซ้ำเดิม 100% แทบทุกภัยพิบัติทั่วโลก**
- **ผลกระทบแบบโดมิโน (Domino Impact):**
  ขัดต่อหลัก **Strict Neutrality** และ **Organic Emergence** โดยตรง ประเทศไทย (`TH` ดัชนี 0) และอีก 5 รัฐแรกได้รับสิทธิ์ฟาร์ม `trustV230 +1` และความสัมพันธ์ทวิภาคี `+3` จากภัยพิบัติทั่วทุกมุมโลกแบบอัตโนมัติ ขณะที่ประเทศเพื่อนบ้านในภูมิภาคเดียวกันกับผู้ประสบภัยแทบไม่เคยได้รับเลือกให้ส่งความช่วยเหลือ
- **แนวทางแก้ไข (Fix Recommendation):**
  คำนวณคะแนนจัดลำดับแบบมีน้ำหนักภูมิภาค พันธมิตร และสัญญาณรบกวนสุ่มที่สมจริง เช่น `priority = relScore + (isAlly ? 25 : 0) + (sameReg ? 18 : 0) + rng.next() * 12` ก่อน `.sort()` และ `.slice(0, 6)`

### `R2W2-08-05` — ศัตรูที่กำลังทำสงครามกันอยู่ส่งเงินช่วยเหลือภัยพิบัติให้กัน (พร้อมโบนัสความสัมพันธ์ `+3`) และผู้ลี้ภัยสงครามหนีเข้าไปในประเทศศัตรูที่กำลังรุกรานตน

**ระดับความรุนแรง:** P1

- **ตำแหน่งและฟังก์ชัน:** `src/engine.js:21618-21630`, `src/engine.js:21690-21695` (`evaluateDisasterInternationalAidV240`); `src/engine.js:19015-19037` (`pickDestinationHostsForRefugeesV230`)
- **หลักฐานจาก Node.js Probe (Probe 3 & Probe 8A):**
  ```text
  [Probe 8A — BR vs AR สถานะ War จริง, ภูมิภาค SouthAmerica เดียวกัน]:
    activeWarEnemyBR_SentAid: true (BR ส่ง $0.86B ให้ AR, accepted: true)
    brRelScoreBefore: 20 -> brRelScoreAfter: 23 | brRelStatusAfter: 'War'
  [Probe 3 — CN vs TW สถานะ War จริง]:
    bFleesIntoEnemyA: true
    TW bHosts: [ 'SG(0.001M)', 'CN(0.009M)', 'JP(0.009M)' ]
  ```
- **สาเหตุรากเหง้า (Root Cause):**
  1. ใน `evaluateDisasterInternationalAidV240` บรรทัด `21618` **ไม่มีการกรองรัฐที่กำลังทำสงครามกับ `victim`** (`rel.status === 'War'` หรือ `getWarsOf`) และในบรรทัด `21624` เงื่อนไข `if (rel.score >= 55 || isAlly || sameReg)` ทำงานก่อน `else if (isHostile && rng.chance(0.08))` ทำให้ศัตรูที่กำลังรบกันอยู่ในภูมิภาคเดียวกัน (`sameReg === true`) ผ่านเข้าลิสต์ด้วย `isHostile: false` ส่งเงินช่วยเหลือให้คู่สงครามโดยตรงและได้รับความสัมพันธ์ `+3` ทั้งที่ยังทำสงครามอยู่
  2. ใน `pickDestinationHostsForRefugeesV230` บรรทัด `19016` ไม่ได้กรองรัฐคู่สงครามออก ซ้ำร้ายบรรทัด `19020` ยังเขียน `(originSt.rivalries || []).includes(host.id)` ให้ได้รับโบนัส `sameReg = 3` (น้ำหนัก **3 เท่า**!) ส่งผลให้ผู้ลี้ภัยจากประเทศที่ถูกโจมตีหนีตรงเข้าสู่ประเทศศัตรูที่กำลังทำสงครามกับตน
- **ผลกระทบแบบโดมิโน (Domino Impact):**
  เกิดเหตุการณ์ขัดสามัญสำนึกอย่างรุนแรงทั้งใน Chronicle และการเมืองโลก เช่น ชาติผู้รุกรานโอนเงินบรรเทาทุกข์ให้เหยื่อระหว่างทิ้งระเบิดใส่กัน และพลเมืองหนีสงครามอพยพเข้าไปขอพักพิงในเมืองหลวงของศัตรู
- **แนวทางแก้ไข (Fix Recommendation):**
  1. ใน `evaluateDisasterInternationalAidV240` บรรทัด `21619` ให้ข้ามรัฐที่ `rel.status === 'War'` (หรือกำลังมีสงคราม active กับ `victim`) ออกไปทันที และให้ `if (isHostile)` ถูกตรวจ **ก่อน** `sameReg` เพื่อไม่ให้ศัตรูในภูมิภาคเดียวกันหลุดเป็น `isHostile: false`
  2. ใน `pickDestinationHostsForRefugeesV230` บรรทัด `19016` ให้กรอง `!isAtWarWith(world, originSt.id, s.id)` ออก และลบ `(originSt.rivalries || []).includes(host.id)` ออกจากโบนัส `sameReg = 3`

### `R2W2-08-06` — บั๊กเสกเงินจากอากาศใน `INTERNATIONAL_AID_CONFERENCE` เมื่อคลังผู้บริจาค `<= $5B`

**ระดับความรุนแรง:** P1

- **ตำแหน่งและฟังก์ชัน:** `src/engine.js:19310-19323` (`runMigrationCycleV230`)
- **หลักฐานจาก Node.js Probe (Probe 4 — ตั้งคลังรัฐผู้บริจาค = `$1.0B`, รัฐเจ้าบ้าน `TH` = `$100.0B`):**
  ```text
  thBefore: 100 -> thAfter: 100.6 (+$0.60B)
  worldTreasuryBefore: 159.0 -> worldTreasuryAfter: 171.6
  MONEY_CREATED_OUT_OF_THIN_AIR_B: +$12.60B ในอีเวนต์เดียว!
  ```
- **สาเหตุรากเหง้า (Root Cause):**
  1. บรรทัด `19311-19314` เลือก `donors` โดย **ไม่ตรวจสอบว่าผู้บริจาคมีเงินพอ** (`treasuryB >= 10`) และ **ไม่กรองรัฐคู่สงคราม** ออก
  2. บรรทัด `19317-19319`:
     ```js
     const aid = +(Math.max(0.2, Math.min((d.treasuryB || 50) * 0.001, 2.5))).toFixed(2);
     d.treasuryB = rnd1(Math.max(5, d.treasuryB - aid));
     host.treasuryB = rnd1(host.treasuryB + aid);
     ```
     เมื่อผู้บริจาคมี `d.treasuryB < 5` (เช่น `$1.0B`) การใช้ `Math.max(5, d.treasuryB - aid)` กลับ **เพิ่มเงินในคลังผู้บริจาคจาก `$1.0B` เป็น `$5.0B` (`+$4.0B` ต่อรัฐ)** พร้อมโอน `+$0.20B` ให้ `host` กลายเป็นเครื่องเสกเงินเข้าสู่ระบบการคลังโลก
- **ผลกระทบแบบโดมิโน (Domino Impact):**
  รัฐที่กำลังถังแตก (`treasuryB < 5`) กลับได้เงินฟรีเข้าคลังทุกครั้งที่ถูกเลือกเป็นผู้บริจาคในงานประชุมผู้ลี้ภัย ทำลายกฎการอนุรักษ์งบประมาณโลก
- **แนวทางแก้ไข (Fix Recommendation):**
  กรอง `donors` ด้วยเงื่อนไข `(s.treasuryB || 0) >= 15 && relOf(world, s.id, host.id).status !== 'War'` และคำนวณ `const actualAid = Math.min(aid, Math.max(0, d.treasuryB - 5))` โดยหักและบวกด้วย `actualAid` เท่ากันทั้งสองฝั่ง

### `R2W2-08-07` — บทลงโทษความพร้อมรบกองทัพ (`militaryReadiness`) ระหว่างเฟส `RELIEF` ถูกหักซ้ำสะสมทุกไซเคิล แต่คืนค่าให้แค่ครั้งเดียว (เสียถาวร)

**ระดับความรุนแรง:** P1

- **ตำแหน่งและฟังก์ชัน:** `src/engine.js:21832-21867` (`stepDisastersLifecycleV240`), `src/engine.js:24450-24467` (wrapper ของ `runMilitaryReadinessAndBaseLogisticsCycle`)
- **หลักฐานจาก Node.js Probe (Probe 5 — `TH` ทำสงครามกับ `MM` + `FLOOD` ระดับ 5 รัน `stepDay` 70 วัน, ค่าหักตามดีไซน์ควรเป็น `-7.5` และคืนเต็มที่วันที่ 61):**
  ```text
  logisticsCapacity:  ก่อนภัย 85 -> ต่ำสุดใน RELIEF 68.5 (-16.5!) -> วันที่ 70 (RECONSTRUCTION) เหลือ 76 (-9.0 หายถาวร!)
  personnelReadiness: ก่อนภัย 88 -> ต่ำสุดใน RELIEF 75.5 (-12.5!) -> วันที่ 70 (RECONSTRUCTION) เหลือ 83 (-5.0 หายถาวร!)
  ```
- **สาเหตุรากเหง้า (Root Cause):**
  1. เมื่อเข้าเฟส `RELIEF` บรรทัด `21835-21836` หัก `logisticsCapacity` และ `personnelReadiness` ลง `pen = severity * 1.5` (เช่น `7.5`) แล้วเก็บค่าไว้ใน `d._milPenaltyApplied = pen` เพื่อคืนค่าครั้งเดียวตอนเปลี่ยนเข้า `RECONSTRUCTION` (บรรทัด `21864-21865`)
  2. แต่ wrapper ของ `runMilitaryReadinessAndBaseLogisticsCycle` ที่บรรทัด `24454-24463` กลับ **หัก `d._milPenaltyApplied` ซ้ำอีกรอบทุกครั้งที่ `runMilitaryReadinessAndBaseLogisticsCycle` ทำงานตลอดช่วง `RELIEF` 53 วัน** โดยไม่เคยเพิ่มยอด `d._milPenaltyApplied` ที่ต้องคืน ส่งผลให้กองทัพของรัฐที่เกิดภัยพิบัติถูกกดความพร้อมรบซ้ำซากและสูญเสียค่าความพร้อมรบส่วนเกินไปอย่างถาวรหลังจบ `RELIEF`
- **ผลกระทบแบบโดมิโน (Domino Impact):**
  รัฐที่เผชิญภัยพิบัติระหว่างสงครามจะเสีย `logisticsCapacity` และ `personnelReadiness` ลึกกว่าที่ออกแบบไว้ 2–3 เท่าและไม่ฟื้นคืนเต็มเมื่อจบเฟส `RELIEF` ทำให้แพ้สงครามอย่างไม่เป็นธรรม
- **แนวทางแก้ไข (Fix Recommendation):**
  ลบการหักซ้ำออกจาก wrapper `runMilitaryReadinessAndBaseLogisticsCycle` (บรรทัด `24450-24467`) เพราะ `stepDisastersLifecycleV240` หักค่าไว้แล้วตอนเข้า `RELIEF` และคืนค่าตอนออก หรือหากต้องการบังคับเป็น cap/modifier ชั่วคราว ให้ใช้เป็นตัวแปรชั่วคราว (เช่น `effectiveReadiness`) แทนการลดค่าสะสมใน `st.militaryReadiness` ซ้ำทุกไซเคิล

### `R2W2-08-08` — Wrapper V2.6.0 ของ `runMigrationPolicyReviewV230` หยุดทำงานถาวรทันทีที่ `world.chronicle.length` แตะเพดาน `480`

**ระดับความรุนแรง:** P1

- **ตำแหน่งและฟังก์ชัน:** `src/engine.js:1623-1626` (`addChronicle`), `src/engine.js:36889-36918` (V2.6.0 wrapper ของ `runMigrationPolicyReviewV230`)
- **หลักฐานจาก Node.js Probe (Probe 6 — เติม `world.chronicle` จนเต็มเพดาน `480` แล้วรัน `runMigrationPolicyReviewV230` กับเยอรมนี `DE` ที่มี `xenophobia = 90`):**
  ```text
  chronicleLen: 480
  leakedGenericPartyIntoGermany: {
    text: '🚸⚡ [ฝ่ายค้านสายเหยี่ยวรุกหนัก! "แนวร่วมพิทักษ์สวัสดิการและเศรษฐกิจประชาชนในชาติ" เพิ่มเสียงในสภา สหพันธ์สาธารณรัฐเยอรมนี +2 ที่นั่ง]...',
    partyId: null
  }
  ```
- **สาเหตุรากเหง้า (Root Cause):**
  `addChronicle` (บรรทัด `1624-1626`) ตัดความยาว `world.chronicle.length = 480` เสมอ แต่ wrapper ของ V2.6.0 ที่บรรทัด `36894-36900` ตรวจหาข่าวที่เพิ่มใหม่ด้วยการลบความยาวอาร์เรย์:
  ```js
  const preChronLen = Array.isArray(world.chronicle) ? world.chronicle.length : 0;
  const res = _origRunMigrationPolicyReviewV260(world, rngInstance);
  const addedCount = (world.chronicle ? world.chronicle.length : 0) - preChronLen;
  ```
  เมื่อเกมเดินไปจน `world.chronicle` เต็ม `480` รายการแล้ว `addedCount` จะเท่ากับ **`480 - 480 = 0` ตลอดไป** ทำให้ลูป `for (let i = 0; i < addedCount; i++)` ไม่ทำงานอีกเลย ส่งผลให้:
  1. ชื่อพรรค generic ใน `ANTI_IMMIGRATION_PARTIES_V230` (รวมถึง `'ขบวนการฟื้นฟูอัตลักษณ์และคุ้มครองแรงงานไทย-ท้องถิ่น'`) รั่วไหลตรงเข้า Chronicle ของทุกประเทศทั่วโลกโดยไม่ถูกแทนที่ด้วยพรรค V2.6.0 จริง (`partyId: null`)
  2. `realParty.seats` ไม่ถูกอัปเดตและ `syncLegacyPoliticsV260` ไม่ถูกเรียก ขณะที่ V2.3.0 ยังแก้ `st.parliament.oppositionSeats` โดยตรง ทำให้ที่นั่งสภาเก่าและระบบพรรค V2.6.0 หลุดซิงก์กัน
- **ผลกระทบแบบโดมิโน (Domino Impact):**
  ในเซสชันจำลองระยะยาว (หลัง Chronicle เต็ม 480 ข่าว) ระบบการเมืองต่อต้านผู้ลี้ภัยของ V2.6.0 จะขาดการเชื่อมต่อกับพรรคการเมืองจริงของทุกประเทศทั่วโลกโดยสมบูรณ์
- **แนวทางแก้ไข (Fix Recommendation):**
  เปลี่ยนจากการเทียบ `world.chronicle.length` เป็นการจำ `const prevSeq = world._chronSeq || 0;` (หรือ `const prevTopId = world.chronicle[0]?.id;`) ก่อนเรียก `_origRunMigrationPolicyReviewV260` แล้ววนอ่านข่าวใหม่จากดัชนี `0` จนกว่าจะเจอ `prevTopId` (หรือใช้ `addedCount = Math.min(world.chronicle.length, (world._chronSeq || 0) - prevSeq)`)

### `R2W2-08-09` — `executeStateUnification` ลืมอัปเดต `world.refugeeV230.flows` และข้อมูลภายใน `d.epidemic` ทำให้ผู้ลี้ภัยหายและโรคระบาดค้าง

**ระดับความรุนแรง:** P2

- **ตำแหน่งและฟังก์ชัน:** `src/engine.js:4515-4542` (`executeStateUnification`), `src/engine.js:22062-22064` (`stepEpidemicsV240`)
- **หลักฐานจาก Node.js Probe (Probe 8B — รวมชาติ `DE` + `AT` ขณะ `AT` รับผู้ลี้ภัย `0.400M` และมี `EPIDEMIC` ใน `AT`):**
  ```text
  mergeOk: true | atStateStillExists: false
  danglingRefugeeFlowHostAT: true
  totalHostedAfterMerge: 0.018M (ผู้ลี้ภัย 400,000 คนใน AT หายไปจากสถิติทันที!)
  disasterStateIdRePointed: 'DE'
  epidemicOriginStateIdStillAT: 'AT'
  epidemicInfectedKeysStillHasAT: [ 'AT' ] (world.states['AT'] === undefined -> โรคระบาดค้าง!)
  ```
- **สาเหตุรากเหง้า (Root Cause):**
  ใน `executeStateUnification` บรรทัด `4515-4535` โค้ดย้าย `stateId` จาก `stB.id -> stA.id` ให้ `chronicle`, `partyV260`, `kinV250`, `undergroundV250`, `disasterV240.active[].stateId` และ `scandalV240` แต่ **ลืมจัดการ 2 จุด**:
  1. ไม่ย้าย `fl.originId` และ `fl.hostId` ใน `world.refugeeV230.flows` (และไม่เคลียร์ flow ที่กลายเป็น `originId === hostId` หลังรวมชาติ) ทำให้ `recomputeHostMigrationTotalsV230` ข้าม flow เหล่านั้นไปทันทีที่ `delete world.states[stB.id]`
  2. ใน `world.disasterV240.active` ย้ายเฉพาะ `d.stateId` แต่ไม่ย้าย `d.epidemic.originStateId`, คีย์ใน `d.epidemic.infectedM[stB.id]`, และ `d.epidemic.borderClosedBy` ส่งผลให้ `stepEpidemicsV240` ติด `if (!st) return;` กับคีย์ `'AT'` ทำให้ตัวเลขผู้ติดเชื้อของ `AT` ค้างอยู่อย่างนั้นจนโรคระบาดไม่เข้าเงื่อนไข `maxStateInf < 0.001` (`ENDED`)
- **แนวทางแก้ไข (Fix Recommendation):**
  ใน `executeStateUnification` ให้ย้าย `fl.originId`/`fl.hostId` ของ `world.refugeeV230.flows` (และรวมหรือปิด flow ที่กลายเป็นภายในรัฐเดียวกัน) พร้อมเรียก `recomputeHostMigrationTotalsV230(world)` และในบล็อก `world.disasterV240.active` ให้โอน `d.epidemic.originStateId`, รวมยอด `d.epidemic.infectedM[stB.id]` เข้า `d.epidemic.infectedM[stA.id]`, ลบคีย์ `stB.id`, และแทนที่ใน `borderClosedBy`

### `R2W2-08-10` — สงครามข้ามทวีปบังคับติดแฟล็ก `isFrontline = true` ให้เมืองหลวง (`myCities[0]`) จนเกิดการอพยพจากเมืองหลวง + สูตรเลือกประเทศเจ้าบ้านแบบ Deterministic กวาดผู้ลี้ภัยทั่วโลกเข้า `FI`/`NO`

**ระดับความรุนแรง:** P2

- **ตำแหน่งและฟังก์ชัน:** `src/engine.js:19172-19176` (`runMigrationCycleV230`), `src/engine.js:19015-19037` (`pickDestinationHostsForRefugeesV230`)
- **หลักฐานจาก Node.js Probe (Probe 1 & Probe 3):**
  ```text
  [Probe 3 — US vs IR (สงครามข้ามทวีป)]:
    aCapitalForcedFrontline: true | aCapName: 'Washington D.C.'
    aCapPopLost1Cycle: 0.0371M (37,100 คนอพยพออกจากวอชิงตัน ดี.ซี. ใน 15 วัน!)
  [Probe 1 & 3 — ประเทศเจ้าบ้านปลายทาง]:
    FR -> [NL, FI, NO] | DE -> [NL, FI, NO] | UA -> [FI, NO] | IR -> [AE, FI, NO]
  ```
- **สาเหตุรากเหง้า (Root Cause):**
  1. `runMigrationCycleV230` บรรทัด `19173-19176` ระบุว่าหากรัฐใดมี `wars.length > 0` และยังไม่มีเมืองใดเป็น `isFrontline` ให้ **บังคับ `myCities[0].isFrontline = true; myCities[0].threatLevel = Math.max(45, ...)`** ซึ่ง `myCities[0]` คือ **เมืองหลวง** ทำให้แม้แต่มหาอำนาจที่ทำสงครามห่างไกลข้ามมหาสมุทร (เช่น สหรัฐฯ รบกับอิหร่าน) เมืองหลวงอย่าง Washington D.C. ก็ถูกบังคับเป็นแนวรบและสูญเสียประชากรทุก 15 วัน
  2. `pickDestinationHostsForRefugeesV230` บรรทัด `19018-19031` คำนวณน้ำหนัก `w` แบบ **Deterministic 100%** (ไม่ใช้ `rng` แม้จะรับพารามิเตอร์ `rng` เข้ามา!) และไม่แบ่งระดับความใกล้ไกล beyond `160px` ทำให้ประเทศที่มี `stability` สูงและนโยบาย `OPEN` อย่างฟินแลนด์ (`FI`) และนอร์เวย์ (`NO`) ชนะการจัดอันดับซ้ำๆ และกลายเป็นจุดหมายปลายทางหลักของผู้ลี้ภัยจากทั้งยุโรปและตะวันออกกลาง
- **แนวทางแก้ไข (Fix Recommendation):**
  1. ลบการบังคับ `myCities[0].isFrontline = true` ใน `runMigrationCycleV230` ออก หรือจำกัดเฉพาะกรณีที่มีกองทัพศัตรู/การสู้รบเกิดขึ้นใกล้เมืองนั้นจริง (หรือเลือกเมืองชายแดนที่ใกล้ศัตรูที่สุดแทนเมืองหลวง)
  2. ใน `pickDestinationHostsForRefugeesV230` ใช้การสุ่มถ่วงน้ำหนักตามระยะทางจริง (`1 / (1 + dist / 120)`) และ `rng` เพื่อให้กระแสผู้ลี้ภัยกระจายสู่เพื่อนบ้านที่ใกล้และสมจริงแบบ Organic แทนการกองรวมกันที่ `FI`/`NO`

### `R2W2-08-11` — เส้นโค้งการฟื้นฟูภาคเศรษฐกิจเมืองหลังภัยพิบัติไม่ต่อเนื่อง (นิ่ง 0% นาน ~200 วัน แล้ววาร์ปกลับ 100% ข้ามคืนในเฟส `COMPLETE`)

**ระดับความรุนแรง:** P2

- **ตำแหน่งและฟังก์ชัน:** `src/engine.js:21882-21918` (`stepDisastersLifecycleV240`), `src/engine.js:21742-21760` (`restoreCityPreDisasterMetricsV240`)
- **หลักฐานจาก Node.js Probe (Probe 7E — `IN` เผชิญ `DROUGHT_FAMINE` ระดับ 5):**
  ```text
  ก่อนภัยพิบัติ:  infra: 86.00 | agriculture: 74.00 | foodStorage: 5600
  หลังเกิดภัยวันแรก: infra: 47.30 | agriculture: 37.52 | foodStorage: 2240
  วันที่ 100 (RECONSTRUCTION, recPct: 82%): infra: 70.45 | agriculture: 37.52 (นิ่ง 0%!) | foodStorage: 2240
  วันที่ 198 (COMPLETE): infra: 82.56 | agriculture: 74.00 (วาร์ป +97% ข้ามคืน!) | foodStorage: 2240
  ```
- **สาเหตุรากเหง้า (Root Cause):**
  ในลูปฟื้นฟูของ `stepDisastersLifecycleV240` บรรทัด `21896-21901` ระบบทยอยฟื้นฟูเฉพาะ `c.infrastructure` และ `c.economy` ตามอัตรา `stepFrac` เท่านั้น แต่ **ไม่ได้ฟื้นฟู `c.industry`, `c.commerce`, `c.agriculture`, `c.energy` เลยตลอดช่วง `RELIEF` และ `RECONSTRUCTION`** (100–340 วัน) แล้วค่อยไปสั่งเขียนทับกลับเป็น 100% ทันทีใน `restoreCityPreDisasterMetricsV240` (บรรทัด `21750-21753`) เมื่อเข้าเฟส `COMPLETE`
- **แนวทางแก้ไข (Fix Recommendation):**
  ทยอยฟื้นฟู `industry`, `commerce`, `agriculture`, `energy` (และ `foodStorage`) ตามสัดส่วน `stepFrac` ควบคู่ไปกับ `infrastructure` และ `economy` ในทุกสเต็ปของ `RELIEF`/`RECONSTRUCTION` (และควรใช้ระบบเก็บ delta ตามคำแนะนำใน `W2-08-10` เพื่อไม่ให้ทับผลจากสงครามหรือการพัฒนาเมือง)

### `R2W2-08-12` — ค่า `politicalPressures.oppositionStrength` ไหลขึ้นฝ่ายเดียวทุกเดือนในทุกรัฐทั่วโลก แม้ไม่มีผู้ลี้ภัยเลย (`hostedM === 0`)

**ระดับความรุนแรง:** P3

- **ตำแหน่งและฟังก์ชัน:** `src/engine.js:19402-19404` (`runMigrationPolicyReviewV230`)
- **หลักฐานจาก Node.js Probe (Probe 6 — รัน `runMigrationPolicyReviewV230` 24 เดือนกับ `JP` ที่ `hostedM === 0`):**
  ```text
  hostedM: 0 | jpOppBefore: 36 -> jpOppAfter24m: 37.1 (+1.1 จุดทั้งที่ไม่มีผู้ลี้ภัยเลย)
  ```
- **สาเหตุรากเหง้า (Root Cause):**
  บรรทัด `19402-19404`:
  ```js
  if (st.politicalPressures) {
    st.politicalPressures.oppositionStrength = clamp(rnd1((st.politicalPressures.oppositionStrength || 35) + 0.04 * (m.xenophobia / 10)), 5, 98);
  }
  ```
  โค้ดนี้ทำงานนอกเงื่อนไข `if (hostedM > 0.0005)` และเนื่องจาก `m.xenophobia` มี floor ขั้นต่ำที่ `5` (บรรทัด `19395`) พจน์ `0.04 * (m.xenophobia / 10)` จึงเป็นบวกเสมอสำหรับ **ทุกรัฐทั้ง 60 รัฐทุกเดือน** แม้รัฐนั้นจะไม่มีผู้ลี้ภัยเลยแม้แต่คนเดียว
- **แนวทางแก้ไข (Fix Recommendation):**
  จำกัดการเพิ่ม `oppositionStrength` จากกระแสต้านผู้ลี้ภัยเฉพาะเมื่อ `hostedM > 0.01 && m.xenophobia > 35` (หรือคิดเฉพาะส่วนเกิน `(m.xenophobia - 35) / 10`) เพื่อให้เกิดแรงกดดันทางการเมืองเฉพาะรัฐที่มีวิกฤตผู้ลี้ภัยจริง

## การยืนยันสถานะ Read-Only

การตรวจสอบทั้งหมดดำเนินการผ่านการอ่านไฟล์และรัน Node.js Probes ในหน่วยความจำเท่านั้น ไม่มีการแก้ไขหรือสร้างไฟล์ใดๆ ภายใน `/working_dir/c_e0709140ac013b10/world2026_dev/`
