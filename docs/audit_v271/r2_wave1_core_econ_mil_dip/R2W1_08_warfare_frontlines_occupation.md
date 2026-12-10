# รายงานการตรวจสอบเชิงลึก Pass-2 (Forensic Re-Audit): ระบบ Warfare 2.0, แนวรบ, สมรภูมิ, การยึดครอง และกองกำลังผสม (Auditor R2W1-08)

- **เป้าหมายการตรวจสอบ:** World 2026 `v2.7.1` (`/working_dir/c_e0709140ac013b10/world2026_dev/src/engine.js`)
- **วันที่ตรวจสอบ:** 2026-12-10 (Read-Only Deep Forensic Re-Audit — ไม่มีการแก้ไขไฟล์ใน `world2026_dev/`)
- **การคัดกรองความซ้ำซ้อน:** ตรวจสอบเทียบกับ `W1_08_warfare_frontlines_occupation.md` (14 รายการ) และ `W1R_08_warfare_frontlines_occupation.md` (8 รายการ) แล้ว — **ข้อค้นพบทั้งหมดในรายงานฉบับนี้เป็นประเด็นใหม่ 100% พร้อมหลักฐานการรันทดสอบด้วย Node.js จริงทุกข้อ**
- **สรุปจำนวนข้อค้นพบใหม่:** **12 รายการ** (**P0:** 3 | **P1:** 6 | **P2:** 3 | **P3:** 0)

---

## ตารางสรุปข้อค้นพบใหม่ (New Verified Findings Summary)

| รหัส | ระดับความรุนแรง | หมวดหมู่ | สรุปประเด็น |
| :--- | :---: | :--- | :--- |
| `R2W1-08-01` | **P0** | Reparations / Treaties | ค่าปฏิกรรมสงคราม V230 เรียกเก็บซ้ำซ้อน 2 ระบบ (205%), เสกเงินฟรีเมื่อคลังชนเพดาน `$5B`, และยังหักเงินต่อแม้ฉีกสัญญา (`BROKEN`) กลับไปรบกัน |
| `R2W1-08-02` | **P0** | Multi-Front 3-Way War | สงคราม 3 ฝ่ายทำให้รัฐยอมจำนนจ่ายค่าปฏิกรรมให้คู่สงครามที่ยึดเมืองไม่ได้เลย (`0` เมือง) + กองทัพเดียวรบเต็ม 100% ทุกแนวรบพร้อมกันโดยไม่แบ่งกำลัง |
| `R2W1-08-03` | **P0** | Looting / Reparations / Tribute | บั๊กสลับเครื่องหมาย (Sign Inversion) เมื่อคลังติดลบ: ผู้ยึดเมือง/ผู้ชนะสงคราม/เจ้าอาณานิคมกลับต้อง "จ่ายเงินให้ผู้แพ้ที่ล้มละลาย" |
| `R2W1-08-04` | **P1** | Coalitions / Separate Peace | `evaluateAllyIntervention` เป็น Dead Logic (คำนวณ `willJoinWar=true` แต่ไม่เคยส่งเข้าสงคราม) + สมาชิก Coalition ที่ทำสันติภาพแยกยังค้างร่วมรบ |
| `R2W1-08-05` | **P1** | Urban vs Terrain Modifiers | `terrainBonus`, `front.terrain`, `urbanLevel` และ `weather` เป็น Dead Code ใน `executeTacticalBattle` — รบที่ราบ/เมือง/ภูเขา/ป่า ผลเหมือนกัน 100% |
| `R2W1-08-06` | **P1** | Occupation Garrison Drain | `garrisonStrength` เสกทหารจากความว่างเปล่า (`67x` กองทัพจริง), ไร้ค่าบำรุงรักษา (`$0B`), และอมตะไม่ลดลงเลยแม้มีกองโจร 10 เซลล์ |
| `R2W1-08-07` | **P1** | Guerrilla / Partisan Escalation | ความย้อนแย้ง `MARTIAL_LAW` Invincibility Paradox: กฎอัยการศึกทำให้เมืองยึดครองปลดปล่อยตัวเองไม่ได้เลย (`0/10`) ขณะที่ `BALANCED` โดนกู้ชาติ `9/10` |
| `R2W1-08-08` | **P1** | Stuck Frontline / Infinite War | สงครามแช่แข็งนาน ~800 วันเมื่อฝ่ายรุกเสบียงหมด (`<650`): `ensureWarMultiFronts` ดันแนวรบค้างที่ `98%` ไร้การรบ บล็อก Counter-Offensive |
| `R2W1-08-09` | **P1** | War History / Peace State | `endWarPeace` ตั้ง `status='Ended'` แต่เรียก `setDiplomaticStatus(...,'Peace')` ซึ่งลบเรคคอร์ดสงครามออกจาก `world.wars` ทิ้งทันที |
| `R2W1-08-10` | **P2** | Civilian vs Military Casualties | ยอดสูญเสียพลเรือนในสมรภูมิและการยึดเมืองเป็น `0` เสมอ (Military KIA `29,642` vs Civilian `0` แม้รบในมหานคร Tier-1 `24.8M`) |
| `R2W1-08-11` | **P2** | Duplicate Battles / V240 Supply | เกิดสมรภูมิซ้ำ 2 ครั้งใน Tick เดียว + หมายเลขสมรภูมิค้างที่ "สมรภูมิที่ 61" ตลอดกาล + `runSmartWarAI` V240 เสกกระสุน/เชื้อเพลิงฟรีทุก 6 วัน |
| `R2W1-08-12` | **P2** | Total Conquest / Stale War Refs | `handleTotalConquest` ทิ้งกองทัพ/หน่วยรบผี (`armies`/`militaryUnits`) ของรัฐลี้ภัยไว้ในโลก + 3 ฟังก์ชันค้นหา `world.wars` โดยไม่กรอง `status==='War'` |

---

## รายละเอียดข้อค้นพบเชิงลึก (Detailed Forensic Findings)

### `R2W1-08-01` — ค่าปฏิกรรมสงคราม V230 เรียกเก็บซ้ำซ้อน 2 ระบบ (205% ของสัญญา), เสกเงินจากความว่างเปล่าที่เพดาน `$5B`, และไม่ยกเลิกเมื่อฉีกสัญญา (`BROKEN`)
**ระดับความรุนแรง:** P0

- **ตำแหน่งในโค้ดและชื่อฟังก์ชัน:**
  - `applyTreatyEffectsV230` — `src/engine.js:17425-17446`
  - `runTreatyMonthlyCycleV230` — `src/engine.js:17923-17961`, `17996-18014`
  - `runReparationsAndTribute` — `src/engine.js:7038-7048`
- **หลักฐานจากการทดสอบด้วย Node.js:**
  - ทดสอบลงนาม `PEACE_TREATY` ระหว่าง `DE` กับ `FR` โดยมีข้อตกลง `REPARATIONS` มูลค่า `$48B` ผ่อน `24` เดือน (`$2.00B/เดือน`):
    1. **เรียกเก็บซ้ำซ้อน (Double-Charging):** `world.summitV230.treaties.length = 1` และ `world.reparations` ถูกเพิ่มอีก `1` รายการ (`pctGdp = 0.01`, `endTick = 720`) เมื่อรันรอบรายเดือนในเดือนเดียวกัน:
       - `runTreatyMonthlyCycleV230`: `FR $200B -> $198B` (`-$2.00B`)
       - `runReparationsAndTribute`: `FR $198B -> $195.9B` (`-$2.10B` เพิ่มเติม!)
       - รวมหักจริง **`-$4.10B/เดือน`** (คิดเป็น **`205%`** ของอัตรา `$2.00B/เดือน` ที่ตกลงในสนธิสัญญา)
    2. **เสกเงินจากความว่างเปล่า (Money Printing):** ตั้ง `FR.treasuryB = 5` แล้วรัน `runTreatyMonthlyCycleV230`:
       - `FR` (ผู้จ่าย): `$5B -> $5B` (เสีย `$0.00B`)
       - `DE` (ผู้รับ): `$668B -> $669.3B` (ได้เงินฟรี **`+$1.30B`** จากความว่างเปล่า!)
    3. **ค่าปฏิกรรมผีค้างจ่ายระหว่างสงครามรอบใหม่:** ให้ `DE` ประกาศสงครามกับ `FR` ซ้ำจน `treaty.status = 'BROKEN'` แล้วรัน `runReparationsAndTribute`:
       - `world.reparations` ยังคง active (`count = 1`) และหักเงิน `FR $200B -> $197.9B` โอนให้ `DE $200B -> $202.1B` **ทั้งที่ทั้งสองประเทศกำลังทำสงครามกันอยู่**
- **สาเหตุเชิงลึก (Root Cause):**
  1. `applyTreatyEffectsV230` (17428-17446) เพิ่มภาระ `REPARATIONS` ลงทั้ง `obligations` ของสนธิสัญญา V230 **และ** ดันรายการซ้ำลง `world.reparations` (Link 5) พร้อมกัน ทำให้ทั้ง `runTreatyMonthlyCycleV230` และ `runReparationsAndTribute` หักเงินคู่กรณีซ้ำซ้อนทุกเดือน
  2. บรรทัด `18008-18009` คำนวณ `payer.treasuryB = rnd1(Math.max(5, payer.treasuryB - transferB))` แต่โอน `transferB` เต็มจำนวนให้ `receiver.treasuryB` โดยไม่คำนวณยอดหักจริง (`actualPaid = before - after`)
  3. รายการที่ดันเข้า `world.reparations` ไม่มี `treatyId` อ้างอิง และ `runReparationsAndTribute` (7042) ไม่ตรวจว่าคู่กรณีกลับมาทำสงครามกัน (`status === 'War'`) หรือสนธิสัญญาถูก `BROKEN` ไปแล้วหรือไม่
- **แนวทางแก้ไข (Fix Recommendation):**
  1. ใช้ระบบเดียวเป็นแหล่งความจริง (Single Source of Truth) สำหรับค่าปฏิกรรมสงคราม (ตัดการดันซ้ำลง `world.reparations` ใน 17438 หรือตัดการหัก `REPARATIONS` ใน `runTreatyMonthlyCycleV230` อย่างใดอย่างหนึ่ง)
  2. บังคับโอนแบบ Zero-Sum: `const actual = Math.max(0, rnd1(payer.treasuryB - Math.max(5, payer.treasuryB - transferB))); payer.treasuryB = rnd1(payer.treasuryB - actual); receiver.treasuryB = rnd1(receiver.treasuryB + actual);`
  3. ใน `runReparationsAndTribute` เพิ่มเงื่อนไขยกเลิกทันทีหาก `relOf(world, payer.id, recv.id)?.status === 'War'` หรือผูก `treatyId` เพื่อล้างออกเมื่อสนธิสัญญาเป็น `BROKEN`

---

### `R2W1-08-02` — สงคราม 3 ฝ่าย / หลายแนวรบ: ยอมจำนนผิดคู่สงคราม (Cross-War Capitulation) + กองทัพเดียวรบเต็ม 100% ทุกแนวรบพร้อมกันโดยไม่แบ่งกำลัง
**ระดับความรุนแรง:** P0

- **ตำแหน่งในโค้ดและชื่อฟังก์ชัน:**
  - `evaluateWarCapitulations` — `src/engine.js:7006-7028`
  - `countOriginalCities` — `src/engine.js:6935-6945`
  - `runSmartWarAI` — `src/engine.js:5806-5834`
  - `executeTacticalBattle` — `src/engine.js:5626-5646`
  - `ensureWarMultiFronts` — `src/engine.js:3714-3717`
- **หลักฐานจากการทดสอบด้วย Node.js:**
  - จำลองสงคราม 3 ฝ่าย: `CN` บุก `TH` และ `VN` บุก `TH` พร้อมกัน (`getWarsOf(w, 'TH').length === 2`):
    1. **ไม่แบ่งกำลังรบหลายแนวรบ:** บน Tick 12 `runSmartWarAI` เปิดสมรภูมิให้ `TH` พร้อมกัน 2 แนวรบ (`BAT_WAR_CN_TH_2026_2_12` และ `BAT_WAR_VN_TH_2026_2_12`):
       - ทั้ง 2 สมรภูมิใช้ `defenderArmyId = ARMY_TH_1`, `defenderTroopsCommitted = 85,000` และ `defenderPotential.totalPower = 10,365` (เท่ากับ `100%` ของพลังรบทั้งประเทศของ `TH` ในทุกแนวรบพร้อมกัน)
    2. **ยอมจำนนผิดคู่สงคราม:** ให้ `VN` ยึดเมืองของ `TH` ไป `10` เมือง ขณะที่ `CN` ยึดเมืองของ `TH` ได้ **`0` เมือง** จากนั้นตั้งอายุสงคราม `200` วัน, `TH.warExhaustion = 90`, `TH.stability = 20` แล้วเรียก `evaluateWarCapitulations`:
       - ผลลัพธ์: `warCN.status = 'Ended'`, `warCN.outcome = 'REPARATIONS'` และเพิ่มรายการค่าปฏิกรรม **`TH -> CN (totalPaidB = $51.6B)`** ทั้งที่ `CN` ไม่เคยยึดเมืองของ `TH` ได้เลยแม้แต่เมืองเดียว!
- **สาเหตุเชิงลึก (Root Cause):**
  1. `evaluateWarCapitulations` (7010-7011) เรียก `countOriginalCities(world, L.id)` ซึ่งนับเมืองที่ `c.stateId !== L.id` รวมทุกผู้ยึดครองเข้าด้วยกันโดยไม่กรอง `c.stateId === W.id` ดังนั้นหาก `L` เสียเมืองให้รัฐที่สาม (`VN`) สงครามที่อยู่ในคิวก่อนหน้าใน `world.wars` (`CN vs TH`) จะเคลม `lostPct >= 0.25` (หรือ `>= 0.40` เพื่อบังคับเป็นรัฐบริวาร!) ไปเป็นผลงานของตัวเองทันที
  2. `executeTacticalBattle` (5639-5640) และ `ensureWarMultiFronts` (3714-3715) อ่าน `calculateStateCombatPotential` เต็ม 100% โดยไม่หารหรือจัดสรรสัดส่วนตามจำนวนสงครามที่รัฐกำลังทำอยู่ (`activeWarsCount = getWarsOf(world, stId).length`)
- **แนวทางแก้ไข (Fix Recommendation):**
  1. ใน `evaluateWarCapitulations` เปลี่ยนการคำนวณ `lostPct` เป็นสัดส่วนเมืองของ `L` ที่ถูก `W` ยึดครองโดยตรง (`c.originalOwnerId === L.id && c.stateId === W.id`) แยกจากการนับความเสียหายรวม
  2. เพิ่มตัวคูณการแบ่งกำลังรบหลายแนวรบใน `executeTacticalBattle` และ `ensureWarMultiFronts` เช่น `frontShare = 1 / Math.pow(Math.max(1, getWarsOf(world, stId).length), 0.75)` เพื่อสะท้อนแรงกดดันของสงครามหลายด้านอย่างสมจริง

---

### `R2W1-08-03` — บั๊กสลับเครื่องหมาย (Sign Inversion) เมื่อคลังติดลบ: ผู้ยึดเมือง, ผู้ชนะสงคราม และเจ้าอาณานิคมกลับต้อง "จ่ายเงินให้ผู้แพ้ที่ล้มละลาย"
**ระดับความรุนแรง:** P0

- **ตำแหน่งในโค้ดและชื่อฟังก์ชัน:**
  - `captureCity` — `src/engine.js:6247-6249`
  - `applyReparationsPeace` — `src/engine.js:6971-6973`
  - `runReparationsAndTribute` — `src/engine.js:7043-7045` (Reparations), `7056-7058` (Vassal Tribute)
- **หลักฐานจากการทดสอบด้วย Node.js:**
  - ตั้ง `VN.treasuryB = -50`, `LA.treasuryB = -40` (`LA.vassalOf = 'TH'`), และ `TH.treasuryB = 100`:
    1. `captureCity` (`TH` ยึดเมืองของ `VN` ที่ล้มละลาย): `TH` คลังลด `$100B -> $98B` (**เสียเงิน `-$2.0B`**) ส่วน `VN` คลังเพิ่ม `-$50B -> -$48B` (**ได้เงิน `+$2.0B`**)
    2. `runReparationsAndTribute` (`VN` จ่ายค่าปฏิกรรมให้ `TH`): `TH` คลังลด `$98B -> $81.2B` (**เสียเงิน `-$16.8B`**) ส่วน `VN` คลังเพิ่ม `-$48B -> -$31.2B` (**ได้เงิน `+$16.8B`**)
    3. `runReparationsAndTribute` (`LA` รัฐบริวารจ่ายบรรณาการให้ `TH`): `TH` คลังลด `$81.2B -> $54.3B` (**เสียเงิน `-$26.9B`**) ส่วน `LA` คลังเพิ่ม `-$40B -> -$24B` (**ได้เงิน `+$16.0B`**)
- **สาเหตุเชิงลึก (Root Cause):**
  - สูตรทั้ง 4 จุด (`prev.treasuryB * 0.04`, `loser.treasuryB * 0.25`, `Math.min(gdpFlow, payer.treasuryB * 0.35)`, `Math.min(gdpFlow, st.treasuryB * 0.4)`) ไม่มี `Math.max(0, ...)` ป้องกัน เมื่อ `treasuryB` ติดลบ ผลลัพธ์จะเป็นค่าลบ ทำให้ `payer.treasuryB -= pay` กลายเป็นการ **บวกเงินให้ผู้แพ้** และ `receiver.treasuryB += pay` กลายเป็นการ **ดูดเงินจากผู้ชนะ/เจ้าอาณานิคม** ทุกเดือน
- **แนวทางแก้ไข (Fix Recommendation):**
  - ครอบ `Math.max(0, ...)` ทุกสูตรโอนเงินจากคลังทั้ง 4 จุด:
    - `const loot = rnd1(Math.max(0, prev.treasuryB) * 0.04);`
    - `const lump = rnd1(Math.max(0, loser.treasuryB) * 0.25);`
    - `const pay = rnd1(Math.max(0, Math.min(payer.gdpB * r.pctGdp * ECON_FLOW_SCALE, Math.max(0, payer.treasuryB) * 0.35)));`
    - `const tribute = rnd1(Math.max(0, Math.min(st.gdpB * 0.15 * ECON_FLOW_SCALE, Math.max(0, st.treasuryB) * 0.4)));`

---

### `R2W1-08-04` — `evaluateAllyIntervention` เป็น Dead Logic 100% + สมาชิก Coalition ที่ทำสันติภาพแยก (`Separate Peace`) ยังค้างร่วมรบในกองบัญชาการผสม
**ระดับความรุนแรง:** P1

- **ตำแหน่งในโค้ดและชื่อฟังก์ชัน:**
  - `evaluateAllyIntervention` — `src/engine.js:11776-11817`
  - `stepDay` V200 — `src/engine.js:12730-12738`
  - `getAlliedCoalitionPartnersForWarV210` — `src/engine.js:13831-13858`
  - `createOrUpdateCoalitionTheaterCommandV210` — `src/engine.js:13873-13876`, `13959-13972`
- **หลักฐานจากการทดสอบด้วย Node.js:**
  - ตั้ง `US`–`JP` เป็น `Alliance` (`score = 92`), `US`–`CN` score `20`, `US.stability = 85`, `US.warExhaustion = 0`, แล้วให้ `CN` ประกาศสงครามกับ `JP`:
    1. **Dead Ally Intervention:** `evaluateAllyIntervention(w, 'US', 'JP', 'CN', war)` คืนค่า `willJoinWar = true, supportType = 'direct_military_intervention', score = 54` หลังรัน `stepDay` ต่อเนื่อง `35` วัน พบ `war.allyEvaluations.US.willJoinWar === true` **แต่ `US` ไม่เคยเข้าสงครามกับ `CN` (`usWarWithCN = false`) และไม่ส่งอาวุธ/ข่าวกรองใดๆ**
    2. **Coalition Separate Peace ไม่ถอดสมาชิก:** ให้ `US` ลงนาม `Truce` แยกกับ `CN` (`truceUntil = tick + 360`, ปรับ `relations.score = 75`) แล้วเรียก `createOrUpdateCoalitionTheaterCommandV210(w, war)`:
       - `participatingStates` ก่อนและหลัง Separate Peace เหมือนเดิมทุกตัว: `['JP', 'TW', 'PH', 'VN', 'KR', 'US']`
       - `war.fronts[0].coalitionDefenderStates.includes('US') === true`
       - `memberContributions.US.troopsCommitted` ยังคงค้างที่ **`9,800` นาย** ราวกับ `US` ยังรบกับ `CN` อยู่
- **สาเหตุเชิงลึก (Root Cause):**
  1. ใน `stepDay` (12730-12738) ระบบเพียงคำนวณ `evaluateAllyIntervention` แล้วเก็บผลไว้ใน `w.allyEvaluations[alId]` เฉยๆ ไม่มีโค้ดสั่ง `setDiplomaticStatus(..., 'War')` เมื่อ `willJoinWar === true` หรือส่งความช่วยเหลือเมื่อเป็น `proxy_weapons_and_intel_aid` (และไม่กรอง `w.status === 'War'` อีกด้วย)
  2. `getAlliedCoalitionPartnersForWarV210` (13831-13858) ไม่ตรวจสอบ `truceUntil[enemyStateId] > world.tick`, ไม่ตรวจสอบสนธิสัญญา `PEACE_TREATY`/`CEASEFIRE` V230 ที่สมาชิกทำแยกกับศัตรู และ `createOrUpdateCoalitionTheaterCommandV210` (13874-13876) นำ `existing.participatingStates` กลับมารวมใหม่เสมอ
- **แนวทางแก้ไข (Fix Recommendation):**
  1. เชื่อมผลจาก `evaluateAllyIntervention` ใน `stepDay` (เฉพาะ `w.status === 'War'`) ให้ดำเนินการจริง: `direct_military_intervention` เรียก `canDeclareWar` + `setDiplomaticStatus(world, alId, w.attackerId, 'War')` และ `proxy_weapons_and_intel_aid` โอนเสบียง/ข่าวกรองแบบหักจริงจากคลังผู้ส่ง
  2. ใน `getAlliedCoalitionPartnersForWarV210` และ `createOrUpdateCoalitionTheaterCommandV210` คัดสมาชิกที่มี `truceUntil[enemyId] > world.tick` หรือมีสนธิสัญญา `PEACE_TREATY`/`CEASEFIRE` ระดับ `ACTIVE` กับ `enemyId` ออกจาก `participatingStates` และ `memberContributions` ทันที

---

### `R2W1-08-05` — ตัวคูณภูมิประเทศและสงครามในเมือง (`terrainBonus`, `front.terrain`, `urbanLevel`, `weather`) เป็น Dead Code ใน `executeTacticalBattle`
**ระดับความรุนแรง:** P1

- **ตำแหน่งในโค้ดและชื่อฟังก์ชัน:**
  - `EQUIPMENT_DB` — `src/engine.js:89-92` (นิยาม `terrainBonus` ของรถถัง 4 รุ่น)
  - `ensureWarMultiFronts` — `src/engine.js:3783-3795` (ใช้ `terrain === 'mountain'` เฉพาะ `land_flank`)
  - `ensureWarMultiFrontsV200` — `src/engine.js:11606-11626` (กำหนด `fr.weather` และ `fr.supplyStatus`)
  - `executeTacticalBattle` — `src/engine.js:5624`, `5646-5670`
- **หลักฐานจากการทดสอบด้วย Node.js:**
  - รันสมรภูมิ `DE` vs `FR` จำนวนภูมิประเทศละ `100` ครั้งด้วย Seed ชุดเดียวกัน โดยเปลี่ยน `city.terrain`, `city.urbanLevel`, `front.terrain`, และ `front.weather`:
    - `Plains   (urban=1, Clear)`:   `{"atkWins":0, "avgKiaA":766.4, "avgKiaB":489.4, "avgTanksA":20.1, "avgTanksB":12.3}`
    - `Urban    (urban=5, Monsoon)`: `{"atkWins":0, "avgKiaA":766.4, "avgKiaB":489.4, "avgTanksA":20.1, "avgTanksB":12.3}`
    - `Mountain (urban=1, Clear)`:   `{"atkWins":0, "avgKiaA":766.4, "avgKiaB":489.4, "avgTanksA":20.1, "avgTanksB":12.3}`
    - `Forest   (urban=1, Clear)`:   `{"atkWins":0, "avgKiaA":766.4, "avgKiaB":489.4, "avgTanksA":20.1, "avgTanksB":12.3}`
  - ผลลัพธ์ **เหมือนกัน 100% แบบ Bit-for-Bit** ทุกภูมิประเทศและสภาพอากาศ และจากการค้นทั้งไฟล์ 41,565 บรรทัด `terrainBonus` ถูกอ้างอิง **`0` ครั้ง**
- **สาเหตุเชิงลึก (Root Cause):**
  - `executeTacticalBattle` (5646) คำนวณ `forceRatio = (potA.totalPower + rng.int(-150, 200)) / Math.max(200, potB.totalPower)` โดยไม่อ่าน `front.terrain`, `cityB.terrain`, `cityB.urbanLevel`, `front.weather`, `front.supplyStatus`, หรือ `EQUIPMENT_DB.tanks[model].terrainBonus` เลย แม้ `ensureWarMultiFrontsV200` จะสร้างฟิลด์เหล่านั้นไว้แสดงผลใน UI ก็ตาม ส่วน `ensureWarMultiFronts` (3788) ใช้ `mountain` เฉพาะแนวรบปีก (`land_flank`) โดยละเลย `land_primary`, `urban`, `forest`, และ `desert` ทั้งหมด
- **แนวทางแก้ไข (Fix Recommendation):**
  - นำตัวคูณภูมิประเทศ (`urban` ให้โบนัสฝ่ายรับ `+25%` ถึง `+40%` ตาม `urbanLevel` และลดประสิทธิภาพรถถังตาม `terrainBonus.urban`; `mountain` ให้โบนัสฝ่ายรับ `+25%`; `forest` `+15%`; `Monsoon Rain` ลด Air Sorties `-30%`) และ `supplyStatus` เข้าสู่สูตร `forceRatio` และอัตราสูญเสียใน `executeTacticalBattle` และ `ensureWarMultiFronts`

---

### `R2W1-08-06` — กองทหารรักษาการณ์ในเมืองยึดครอง (`garrisonStrength`) เสกทหารจากความว่างเปล่า ไร้ค่าบำรุงรักษา และอมตะไม่สูญเสียเลย
**ระดับความรุนแรง:** P1

- **ตำแหน่งในโค้ดและชื่อฟังก์ชัน:**
  - `captureCity` — `src/engine.js:6281`
  - `runOccupationTick` — `src/engine.js:6419-6498`
- **หลักฐานจากการทดสอบด้วย Node.js:**
  - ลดกำลังพลค่ายทหารและกองทัพของ `VN` เหลือเพียง **`500` นาย** แล้วให้ `VN` ยึดเมืองของ `TH` จำนวน `4` เมือง:
    - กำลังพลในค่ายของ `VN` ก่อนยึด `500` -> หลังยึด **`500`** (ไม่หักกำลังพลแม้แต่นายเดียว)
    - ระบบเสก `garrisonStrength` รวมใน 4 เมืองถึง **`33,525` นาย** (`67.0` เท่าของกองทัพจริงทั้งประเทศของ `VN`!)
  - รัน `runOccupationTick` ต่อเนื่อง `120` วัน ภายใต้นโยบาย `MARTIAL_LAW` โดยตั้ง `insurgentCells = 10` ในทั้ง 4 เมือง:
    - `garrisonStrength` ก่อนและหลัง 120 วัน: `[4552, 9369, 11456, 8148]` -> **`[4552, 9369, 11456, 8148]`** (สูญเสีย `0` นาย)
    - `VN.treasuryB` ก่อนและหลัง 120 วัน: **`$286.7B -> $286.7B`** (ค่าบำรุงรักษากองกำลังยึดครอง `$0.0B`)
- **สาเหตุเชิงลึก (Root Cause):**
  - บรรทัด `6281` ตั้งค่า `city.garrisonStrength = Math.round((4000 + rng.int(0, 7000)) * (1 + (city.popM || 5) / 60))` เป็นตัวเลขลอยๆ โดยไม่ตัดกำลังพลจาก `camps`/`armies` ของผู้ยึดครอง และใน `runOccupationTick` มีเพียงนโยบาย `CONCILIATION` (6436-6442) ที่หักงบคลัง ขณะที่ `BALANCED` และ `MARTIAL_LAW` ฟรี 100% รวมถึงการโจมตีของ `insurgentCells` (6485-6488) ลดเฉพาะ `city.economy`/`infrastructure` แต่ไม่เคยทำให้ `garrisonStrength` สึกหรอเลย
- **แนวทางแก้ไข (Fix Recommendation):**
  - ดึงกำลังพล `garrisonStrength` จริงจาก `camps` ของผู้ยึดครอง (จำกัดตามกำลังพลที่มีอยู่จริง), คิดค่าบำรุงรักษาประจำเดือนจาก `treasuryB` ตามขนาด `garrisonStrength` (โดยเฉพาะ `MARTIAL_LAW` ต้องมีต้นทุนสูงกว่า `BALANCED`), และให้ `insurgentCells` และ `triggerCityRiot` สร้างความสูญเสียต่อ `garrisonStrength` จริงพร้อมระบบเสริมกำลังจากค่าย

---

### `R2W1-08-07` — ความย้อนแย้ง `MARTIAL_LAW` Invincibility Paradox: กฎอัยการศึกทำให้เมืองยึดครองปลดปล่อยตัวเองไม่ได้เลย (`0%`) ขณะที่ปกครองปกติ (`BALANCED`) โดนกู้ชาติ `90%`
**ระดับความรุนแรง:** P1

- **ตำแหน่งในโค้ดและชื่อฟังก์ชัน:**
  - `runOccupationTick` — `src/engine.js:6447-6497`
  - `triggerCityRiot` — `src/engine.js:6399-6417`
  - `resolveCityRiot` — `src/engine.js:6369-6388`
- **หลักฐานจากการทดสอบด้วย Node.js:**
  - รันทดลองเมืองเชียงใหม่ถูก `CN` ยึดครองโดยมีรัฐบาลพลัดถิ่น `W_TH` หนุนหลัง (`10` รอบ × `1,000` วัน ต่อนโยบาย):
    - **`BALANCED`:** ปลดปล่อยตัวเองสำเร็จ **`9/10` รอบ (90%)**, จลาจลรวม `35` ครั้ง, `maxUnrest = 100`, `maxCells = 12`, `maxSustainedUnrestTicks = 231`
    - **`MARTIAL_LAW`:** ปลดปล่อยตัวเองสำเร็จ **`0/10` รอบ (0%)**, จลาจลรวม `7` ครั้ง, `maxUnrest = 79.9`, `maxCells = 6`, `maxSustainedUnrestTicks = 10` (เงื่อนไขปลดปล่อยบรรทัด 6491 ต้องการ `unrest >= 97 && insurgentCells >= 6 && sustainedUnrestTicks > 90`)
- **สาเหตุเชิงลึก (Root Cause):**
  - ใน `runOccupationTick` (6447, 6455) ค่า `dUnrest` ของ `MARTIAL_LAW` มีตัวลบ `-0.40/tick` ซึ่งหักล้างแรงดันจากความโกรธแค้นสูงสุด `resentment = 100` (`+0.40/tick`) ได้ทั้งหมด! ประกอบกับเมื่อ `unrest` แตะ `80` ระบบจะยิง `triggerCityRiot` -> `resolveCityRiot('CRACKDOWN')` ซึ่งลด `unrest` ลงทันที `-35` (เหลือ `45` ทำให้ `sustainedUnrestTicks` ถูกนับถอยหลัง) และทำลายเซลล์กองโจร `70%` ในขณะที่ `MARTIAL_LAW` ไม่มีต้นทุนงบประมาณและไม่เสียกำลังทหารรักษาการณ์ ส่งผลให้การกดขี่ด้วยกฎอัยการศึกกลายเป็นกลยุทธ์ "ไร้เทียมทาน" ที่ไม่เคยเสียเมืองให้กองโจรเลย
- **แนวทางแก้ไข (Fix Recommendation):**
  - ให้ `resentment >= 70` ภายใต้ `MARTIAL_LAW` เร่งการเกิด `insurgentCells` แม้ `unrest < 60` (กองโจรลงใต้ดิน), ลดประสิทธิภาพการกด `unrest` ของ `MARTIAL_LAW` เมื่อ `garrisonStrength` สึกหรอหรือ `resentment > 80`, และเพิ่มโอกาสที่การปราบจลาจล (`CRACKDOWN`) ในเมืองที่มี `resentment >= 85` และ `insurgentCells >= 5` จะบานปลายเป็นการลุกฮือปลดปล่อยทันทีแทนที่จะกดความไม่สงบลงเสมอ

---

### `R2W1-08-08` — สงครามแช่แข็งและแนวรบติดค้าง `98%` นานกว่า 800 วัน เมื่อฝ่ายรุกเสบียงหมด (`ammo/fuel < 650`)
**ระดับความรุนแรง:** P1

- **ตำแหน่งในโค้ดและชื่อฟังก์ชัน:**
  - `ensureWarMultiFronts` — `src/engine.js:3782-3798`
  - `runSmartWarAI` — `src/engine.js:5820-5827`
  - `runCounterOffensives` — `src/engine.js:7186-7191`
  - `runWarExhaustionTick` — `src/engine.js:6923`
  - `evaluateWarCapitulations` — `src/engine.js:7031`
- **หลักฐานจากการทดสอบด้วย Node.js:**
  - จำลองสงคราม `MM` vs `LA` (ปิด V230 summit เพื่อทดสอบแกน Warfare/Capitulation) โดยให้ค่ายของ `MM` ขาดกระสุน/เชื้อเพลิง (`< 650`) ต่อเนื่อง `500` วัน:
    - วันที่ `400`: `MM.warExhaustion = 40.6`, `LA.warExhaustion = 41.2`, `battles = 1`, **`front0.controlPct = 98`**
    - วันที่ `500`: `MM.warExhaustion = 50.6`, `LA.warExhaustion = 51.2`, **`warStillActive = true`** (ไม่มีการยึดเมืองหรือตีโต้ใดๆ เลย ต้องรอถึง ~วันที่ `800` เพื่อให้ `warExhaustion > 80` ทั้งคู่จึงจะจบด้วย White Peace)
- **สาเหตุเชิงลึก (Root Cause):**
  1. เมื่อฝ่ายรุกเสบียง `< 650`, `runSmartWarAI` (5820-5826) หยุดสั่งรบ (`return`) ทำให้ไม่มี `executeTacticalBattle` และไม่มีการยึดเมือง
  2. แต่ `ensureWarMultiFronts` (3796-3798) ยังคงคำนวณ `ratio` จาก `atkPot.landPower / defPot.landPower` แบบไม่สนใจเสบียง แล้วดัน `fr.controlPct` ขึ้นไปติดเพดาน **`98%`** ทั้งที่ไม่มีการรบจริง
  3. ค่า `front0.controlPct = 98` ไปบล็อก `runCounterOffensives` ของฝ่ายรับ (7190: `if (avg > 40 && potD <= potA * 1.12) return;`) ทำให้ฝ่ายรับตีโต้ไม่ได้แม้ฝ่ายรุกจะหมดกระสุนไปแล้ว และเมื่อไม่มีสมรภูมิ `warExhaustion` จึงขึ้นเพียง `+0.1/วัน` (ต้องใช้ ~800 วัน)
- **แนวทางแก้ไข (Fix Recommendation):**
  - ใน `ensureWarMultiFronts` คูณ `fr.attackerPower` / `fr.defenderPower` ด้วยปัจจัยความพร้อมเสบียง (`supplyFactor`, ลดลงหนักเมื่อกระสุน/เชื้อเพลิงต่ำกว่าเกณฑ์) เพื่อไม่ให้กองทัพที่หมดเสบียงดันแนวรบขึ้นไปค้างที่ `98%` และให้ฝ่ายรับสามารถเปิด Counter-Offensive ได้ทันทีเมื่อฝ่ายรุกขาดเสบียง

---

### `R2W1-08-09` — `endWarPeace` ตั้งสถานะจบสงครามแต่ `setDiplomaticStatus` ลบเรคคอร์ดสงครามออกจาก `world.wars` ทิ้งทันที
**ระดับความรุนแรง:** P1

- **ตำแหน่งในโค้ดและชื่อฟังก์ชัน:**
  - `endWarPeace` — `src/engine.js:6947-6968`
  - `setDiplomaticStatus` — `src/engine.js:2905-2907`
- **หลักฐานจากการทดสอบด้วย Node.js:**
  - เมื่อ `evaluateWarCapitulations` เรียก `applyReparationsPeace` -> `endWarPeace(w, warCN, 'CN', 'TH', 'REPARATIONS')`:
    - `warCN.status` ถูกตั้งเป็น `'Ended'`, `warCN.outcome = 'REPARATIONS'`
    - แต่ทันทีที่ `endWarPeace` เรียก `setDiplomaticStatus(world, a, b, 'Peace')` ในบรรทัด `6954`, บรรทัด `2906` สั่ง `world.wars.splice(existingWarIdx, 1)`
    - ผลลัพธ์: `world.wars.length` ลดจาก `2 -> 1` และ `world.wars.includes(warCN) === false` — **ประวัติสงคราม ยอดสูญเสียรวม (`casualtiesTotal`) และบันทึกสมรภูมิ (`warChronicle`) ถูกลบทิ้งจาก `world.wars` ทันทีที่สงครามจบ!**
- **สาเหตุเชิงลึก (Root Cause):**
  - `setDiplomaticStatus` (2905-2907) เป็นโค้ดยุค V1.0 ที่ใช้วิธี `splice` ลบสงครามออกเมื่อสถานะไม่ใช่ `'War'` ขณะที่ `endWarPeace` (V1.6.0) ออกแบบให้เก็บประวัติสงครามไว้ด้วย `war.status = 'Ended'`, `war.endTick`, `war.outcome` แต่กลับเรียก `setDiplomaticStatus(..., 'Peace')` โดยไม่ส่ง flag ป้องกันการลบ
- **แนวทางแก้ไข (Fix Recommendation):**
  - เปลี่ยนพฤติกรรมใน `setDiplomaticStatus` (2905-2907) จาก `world.wars.splice(existingWarIdx, 1)` เป็นการตั้ง `world.wars[existingWarIdx].status = 'Ended'` และ `endTick = world.tick` (พร้อมย้ายสงครามที่จบเกินโควตาไปเก็บใน `world.archivedWars` เพื่อไม่ให้ memory โตเกินจำเป็น) และในบรรทัด 2879 ค้นหาเฉพาะสงครามที่ `w.status === 'War'` เท่านั้น

---

### `R2W1-08-10` — ยอดสูญเสียพลเรือนในสมรภูมิและการยึดเมืองเป็น `0` เสมอ (Military KIA `29,642` vs Civilian `0` แม้รบกลางมหานคร Tier-1)
**ระดับความรุนแรง:** P2

- **ตำแหน่งในโค้ดและชื่อฟังก์ชัน:**
  - `executeTacticalBattle` — `src/engine.js:5650-5660`, `5743-5746`, `5776-5783`
  - `captureCity` — `src/engine.js:6227-6318`
- **หลักฐานจากการทดสอบด้วย Node.js:**
  - รันสมรภูมิ `20` ครั้งระหว่าง `US` vs `CN` บนแนวรบของ `Shanghai` (`urbanLevel = 5`, `popM = 24.8M`) ตามด้วย `captureCity`:
    - ยอดสูญเสียทหารรวม: **KIA `29,642` นาย, บาดเจ็บ `73,189` นาย**
    - ฟิลด์ `civilianCasualties` ในอ็อบเจกต์ `battle`: **`false` (ไม่มีอยู่จริง)** | คีย์ใน `war.casualtiesTotal`: มีเฉพาะ `kia, wounded, missing, captured, tanksLost, vehiclesLost, aircraftLost, shipsLost`
    - `CITY_CN_SH.popM` ก่อนรบ `24.8M` -> หลังรบ 20 ครั้งและยึดเมือง **`24.8M` (delta = `0.0000M`)**
- **สาเหตุเชิงลึก (Root Cause):**
  - ระบบสงครามคำนวณเฉพาะยอดสูญเสียทางทหาร (`kia`, `wounded`, `missing`, `captured`) ไม่มีโมเดลความสูญเสียพลเรือนจากการรบในเขตเมือง/การทิ้งระเบิด/การปิดล้อมเลย ส่วนระบบ V230 (19193-19216) จำลองเฉพาะการอพยพลี้ภัย (`refugeeV230`) ซึ่งจะคืนประชากรกลับเมืองเดิมเมื่อสงครามสงบ ไม่ใช่ความสูญเสียพลเรือนจากสมรภูมิ
- **แนวทางแก้ไข (Fix Recommendation):**
  - เพิ่มฟิลด์ `civilianCasualties: { killed, injured }` ใน `executeTacticalBattle` และ `war.casualtiesTotal` โดยแปรผันตาม `city.urbanLevel`, `city.popM`, `airSorties`, และ `durationHours` พร้อมหักออกจาก `city.popM` จริง (และส่งผลกระทบต่อ `warExhaustion`, `resentment`, และความสัมพันธ์นานาชาติ)

---

### `R2W1-08-11` — เกิดสมรภูมิซ้ำ 2 ครั้งใน Tick เดียว + หมายเลขสมรภูมิค้างที่ "สมรภูมิที่ 61" ตลอดกาล + `runSmartWarAI` V240 เสกกระสุน/เชื้อเพลิงฟรีทุก 6 วัน
**ระดับความรุนแรง:** P2

- **ตำแหน่งในโค้ดและชื่อฟังก์ชัน:**
  - `runSmartWarAI` — `src/engine.js:5810`, `5832`
  - `ensureWarCampaignsAndBattles` — `src/engine.js:5609-5611`
  - `executeTacticalBattle` — `src/engine.js:5707-5708`, `5762-5766`
  - `runSmartWarAI` V240 wrapper — `src/engine.js:24472-24486`
- **หลักฐานจากการทดสอบด้วย Node.js:**
  1. **สมรภูมิซ้ำใน Tick เดียว:** สงครามที่ถูกสร้างแบบยังไม่มี `battleIds` (เช่น สงครามที่สร้างจาก V230 treaty breach บรรทัด 20715) เมื่อ `runSmartWarAI` ทำงานบน Tick 12 (`tick % 6 === 0`) จะสร้าง **2 สมรภูมิพร้อมกันใน Tick เดียว**: `BAT_WAR_DE_FR_12_1_12` และ `BAT_WAR_DE_FR_12_2_12`
  2. **หมายเลขสมรภูมิค้างที่ 61:** หลังรันสมรภูมิ `67` ครั้ง (`archivedBattlesCount = 7`) สมรภูมิล่าสุด 3 ครั้งติดต่อกันถูกตั้งชื่อซ้ำว่า `"สมรภูมิที่ 61: การรบที่ Strasbourg (Battle of Strasbourg)"` ทั้งหมด
  3. **V240 เสกเสบียงฟรี:** ตั้งค่ายทหาร `DE` ให้มี `ammo = 50, fuel = 50` (ต่ำกว่าเกณฑ์ `650` ที่ห้ามบุก) และตั้ง `world._oppV240 = { DE: tick + 100 }` -> เมื่อเรียก `runSmartWarAI` ระบบเสกเสบียงขึ้นเป็น `720/720` ฟรีทันทีและสั่งเปิดสมรภูมิได้สำเร็จ (หลังหักค่าใช้จ่ายสมรภูมิยังเหลือ `ammo = 332, fuel = 100`)
- **สาเหตุเชิงลึก (Root Cause):**
  1. `runSmartWarAI` เรียก `ensureWarCampaignsAndBattles` (5810) ซึ่งเปิดสมรภูมิแรกทันทีเมื่อ `battleIds.length === 0` แล้วบรรทัด `5832` ยังสั่ง `executeTacticalBattle` ซ้ำอีกรอบในลูปเดียวกัน
  2. บรรทัด `5707` คำนวณ `battleNum = (war.battleIds?.length || 0) + 1` โดยไม่บวก `war.archivedBattlesCount` ที่ตัดทิ้งเมื่อเกิน 60 รายการ
  3. Wrapper V240 (24479-24480) ใช้วิธีเขียนทับ `camp.supplies.ammo/fuel = Math.max(..., 720)` เพื่อเร่งการบุกแทนที่จะลดเกณฑ์หรือส่งขบวนเสบียงจริงจากคลังของรัฐ
- **แนวทางแก้ไข (Fix Recommendation):**
  1. ใน `runSmartWarAI` หาก `ensureWarCampaignsAndBattles` เพิ่งสร้างสมรภูมิใน Tick ปัจจุบัน (`war.lastBattleTick === world.tick`) ให้ข้ามการเรียก `executeTacticalBattle` ซ้ำในบรรทัด 5832
  2. เปลี่ยนสูตรนับเลขสมรภูมิเป็น `const battleNum = (war.battleIds?.length || 0) + (war.archivedBattlesCount || 0) + 1;`
  3. เปลี่ยน Wrapper V240 จากการเสกกระสุน/เชื้อเพลิงฟรี เป็นการเพิ่มความเร็วขบวนเสบียงหรือโบนัสความพร้อมรบชั่วคราวโดยยังใช้เสบียงจริง

---

### `R2W1-08-12` — รัฐที่ถูกยึดทั้งประเทศ (`handleTotalConquest`) ยังค้างกองทัพ/หน่วยรบผีหลังลี้ภัย + 3 ฟังก์ชันค้นหา `world.wars` โดยไม่กรอง `status === 'War'`
**ระดับความรุนแรง:** P2

- **ตำแหน่งในโค้ดและชื่อฟังก์ชัน:**
  - `handleTotalConquest` — `src/engine.js:6676-6695`
  - `runReparationsAndTribute` — `src/engine.js:7066`
  - `liberateCity` — `src/engine.js:6329`
  - `executeDiplomaticAction20` — `src/engine.js:11910`
- **หลักฐานจากการทดสอบด้วย Node.js:**
  - ยึดเมืองทั้งหมดของ `TW` ด้วย `CN` เพื่อกระตุ้น `handleTotalConquest`:
    - ผลลัพธ์หลังลี้ภัย: `TW.isExiled = true`, `TW.gdpB = 0`, `TW cities = 0`, `TW camps = 0`
    - แต่ใน `world.armies` และ `world.militaryUnits` ยังคงมี **`TW armies = 2 (รวม 48,000 นาย)`** และ **`TW militaryUnits = 2`** ค้างอยู่ในโลกถาวร
  - ตรวจสอบการค้นหา `world.wars` ใน `runReparationsAndTribute` (7066), `liberateCity` (6329), และ `executeDiplomaticAction20` (11910): ทั้ง 3 จุดไม่ตรวจ `w.status === 'War'` ซึ่งหากระบบเก็บรักษาสงครามที่ `status === 'Ended'` ไว้ใน `world.wars` (ตามการแก้ `R2W1-08-09`) จะทำให้รัฐบริวารไม่ถูกเกณฑ์เข้าสงครามรอบที่ 2 และ `executeDiplomaticAction20('ceasefire')` จะไปปิดสงครามเก่าแทนสงครามที่กำลังรบอยู่
- **สาเหตุเชิงลึก (Root Cause):**
  - `handleTotalConquest` โอนย้ายเฉพาะ `world.camps` และลบเฉพาะ `world.fieldArmies` ของรัฐที่ล่มสลาย แต่ไม่ได้ยุบ/ปรับสถานะ `world.armies`, `world.militaryUnits`, `world.navies`, `world.airForces`, หรือ `world.carriers` ของรัฐที่ถูกยึดทั้งประเทศ รวมถึงไม่เคลียร์ `isFrontline` ของฝ่ายผู้ชนะ
- **แนวทางแก้ไข (Fix Recommendation):**
  - ใน `handleTotalConquest` ให้ยุบหรือตั้งสถานะ `disbanded = true` / `troops = 0` ให้ `armies`, `militaryUnits`, `navies`, `airForces` ของรัฐที่ถูกยึดทั้งประเทศ และเคลียร์ `isFrontline` ของผู้ชนะเมื่อไม่มีสงครามอื่นค้างอยู่
  - เพิ่มเงื่อนไข `w.status === 'War'` ในทุกจุดที่ค้นหาสงครามที่กำลังดำเนินอยู่ (`src/engine.js:6329`, `7066`, `11910`)

---

## บันทึกการตรวจสอบเพิ่มเติม (Verified Partial / Working as Expected)

- **Post-War City Reconstruction (`Test 8E`):** ทดสอบลด `CITY_TH_CNX` เหลือ `economy = 25, infrastructure = 25` แล้วรันยามสงบ `365` วัน พบว่าฟื้นตัวได้จริงเป็น `economy = 34.1`, `infrastructure = 34.2` (`+9.1` ถึง `+9.2` จุด/ปี) — ระบบฟื้นฟูเมืองหลังสงครามทำงานได้จริงในระดับพื้นฐาน แต่ยังไม่มีกลไกโครงการบูรณะเร่งด่วน (Post-War Reconstruction Boost) สำหรับเมืองที่พังหนักหลังสงครามจบ
- **Capital Relocation (`Test 3A`):** เมื่อ `CITY_UA_IEV` ถูก `RU` ยึด ระบบย้ายเมืองหลวงไปที่ `CITY_UA_MSQ` (`isCapital = true`) ได้อย่างถูกต้อง
