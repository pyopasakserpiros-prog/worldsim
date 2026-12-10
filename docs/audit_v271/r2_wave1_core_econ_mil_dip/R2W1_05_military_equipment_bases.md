# รายงานการตรวจสอบเชิงลึกรอบ 2 (Pass-2 Deep Forensic Re-Audit) — R2W1-05
**ขอบเขต:** Military Hierarchy, Equipment, Air Forces, Bases & Readiness (`World 2026 v2.7.1`)  
**ตำแหน่งซอร์สโค้ด:** `/working_dir/c_e0709140ac013b10/world2026_dev/src/engine.js` (โหมด Read-Only — ไม่มีการแก้ไขไฟล์ใดใน `world2026_dev/`)  
**ผู้ตรวจสอบ:** Auditor `R2W1-05`  
**วันที่ตรวจสอบ:** 2026-12-10  

> **การตรวจสอบไม่ซ้ำซ้อน (Deduplication Verified):** ตรวจสอบเอกสาร `wave1_core_econ_mil_dip/W1_05_military_equipment_bases.md` (`W1-05-01` ถึง `W1-05-09`) และ `wave1r_reaudit_neutrality_organic/W1R_05_military_equipment_bases.md` (`W1R-05-01` ถึง `W1R-05-08`) เรียบร้อยแล้ว ข้อค้นพบทั้ง **10 รายการ** ในรายงานฉบับนี้เป็น **ข้อค้นพบใหม่ทั้งหมด 100%** ที่ยืนยันด้วยการรัน Node.js Forensic Probes (Tick 0, Combat/Sortie/Arms Probes และ 100–365 Tick Soak Tests)

## สรุปภาพรวมข้อค้นพบใหม่

- **P0 (Critical):** 3 รายการ (`R2W1-05-01` ถึง `R2W1-05-03`)
- **P1 (High):** 4 รายการ (`R2W1-05-04` ถึง `R2W1-05-07`)
- **P2 (Medium):** 3 รายการ (`R2W1-05-08` ถึง `R2W1-05-10`)
- **P3 (Low):** 0 รายการ

| รหัส | หัวข้อข้อค้นพบใหม่ | ระดับความรุนแรง | มิติที่ตรวจสอบ |
| :--- | :--- | :---: | :--- |
| `R2W1-05-01` | `calculateStateCombatPotential()` ตัดเรือรบที่ไม่ใช่ CSG ทิ้ง (`56/60` รัฐมี `navalPower = 0`), ถ่วงน้ำหนักอาวุธแบบ Flat (`KC46` เท่ากับ `B21`) และนับรวม "กองทหารผีในเมือง" (`city.troops` 1.787 ล้านนาย) | **P0** | Equipment Accounting & Unit Scaling |
| `R2W1-05-02` | คณิตศาสตร์การบินโจมตีและ SAM ใน `launchCarrierSortie()` พังทุกมิติ: ยิงทะลุระยะทำการ, สูญเสียสูงสุด 1 ลำ (`0` ลำเมื่อถล่ม CSG), ยิง `F-35C` ตกก่อน `F/A-18E`, SAM ไม่เปลืองกระสุน และเรือบรรทุกเครื่องบินอมตะ (`hullIntegrity >= 10`) | **P0** | Air Force Sortie & SAM Interception Math |
| `R2W1-05-03` | การส่งผ่านทักษะผู้บัญชาการ (Commander Skill Propagation) ขาดสะบั้นในสมรภูมิ: ทักษะ ผบ.กองทัพ/ผบ.หน่วย/ผบ.ทอ./`supremeCommanderId` และ `combatMultiplier` ไม่มีผลต่อการรบ (`0%` variance) ขณะที่ `SUPREME_COMMANDER` ที่ตาย/เกษียณแล้วยังแจกโบนัส `+48%` | **P0** | Commander Skill Propagation |
| `R2W1-05-04` | การบัญชีกำลังพลสำรอง (`reserveForces`) และการระดมพล (`mobilizationLevel`) ขาดจากประชากรวัยทหาร: ใช้สูตร `gdpB * 45`, ขัดแย้งกับ `army.reserveTroops` สูงสุด `39.9x` และแช่แข็งที่ `25%` แม้รบสงครามใหญ่ 100 วัน | **P1** | Manpower vs Population Age Pool |
| `R2W1-05-05` | ระบบค้าอาวุธข้ามชาติ (`executeInternationalArmsDeal`) ขาดคีย์ `DE`/`FR` ใน `ARMS_EXPORT_PACKAGES` (เด้งกลับไปขายอาวุธสหรัฐฯ), ราคาแพงเกินจริง `25.3x–46.1x`, ซื้ออาวุธจากศัตรูที่ทำสงครามอยู่ได้, ผู้ขายไม่เสียสต็อก และส่งเรือ `naval_oiler` ไปรัฐไร้ทะเล | **P1** | Defense Budget, Pricing & Non-Organic Supply |
| `R2W1-05-06` | ระบบบัญชี `world.airForces` เฟ้อเครื่องบินผี `+1,889` ลำ (`+52.2%`, เพี้ยนครบ `60/60` รัฐ), ตัดอากาศยานรุ่นใหม่ 12 รุ่นออกจากการนับ, คงค้างกองทัพอากาศผี `world.airForces.EU` (172 ลำ) และเรือรบซ้ำซ้อนใน 2 กองเรือ (`EU` + `FR`) | **P1** | Air Force Accounting & Ghost/Duplicate Entities |
| `R2W1-05-07` | สมรภูมิ `executeTacticalBattle()` และ `executeLogisticsInterdiction()` ไร้การตรวจกำลังรบจริง/SAM: รัฐที่มีรถถัง `0` คัน-เครื่องบิน `0` ลำยังส่ง 9 Sorties, เสียรถถัง 13 คัน และโจมตีทางอากาศถล่มคลังเสบียงสหรัฐฯ ข้ามทวีปสำเร็จ 100% | **P1** | Sortie/Attrition & SAM Interception Math |
| `R2W1-05-08` | ช่องว่างความสมจริงสงครามยุค 2026: ไร้ระบบโดรนฝูง/Loitering Munitions, ไร้สงครามอิเล็กทรอนิกส์ (EW/Jamming/SEAD), `missile_base` 7 แห่งยิงขีปนาวุธไม่ได้ และโมเดลยุทโธปกรณ์ใน Catalog ตายเปล่า `27/77` รุ่น (`35.1%`) | **P2** | Drone / EW / Modern 2026 Warfare Realism |
| `R2W1-05-09` | ไร้ระบบฐานทัพต่างประเทศ (Overseas Bases) และกลไกความยินยอม/ขับไล่จากประเทศเจ้าบ้าน (Host-Country Consent / SOFA / Eviction) โดยสมบูรณ์ (`0/121` ฐานทัพ) | **P2** | Foreign Overseas Bases & Host Consent |
| `R2W1-05-10` | ความซ้ำซ้อนของโครงสร้างเสนาธิการกองทัพและการควบตำแหน่ง: `33/120` กองทัพให้ ผบ. เป็นรอง ผบ. ของตัวเอง (`commanderId === deputyCommanderId`), `93/120` กองทัพมีเสนาธิการซ้ำคน และ `206` NPCs ควบหลายสายบังคับบัญชา | **P2** | Military Hierarchy & Commander Integrity |

## รายละเอียดข้อค้นพบเชิงลึก (Verified Forensic Findings)

### `R2W1-05-01` — `calculateStateCombatPotential()` ตัดเรือรบที่ไม่ใช่ CSG ทิ้ง (`56/60` รัฐมี `navalPower = 0`), ถ่วงน้ำหนักอาวุธแบบ Flat (`KC46` เท่ากับ `B21`) และนับรวม "กองทหารผีในเมือง" (`city.troops` 1.787 ล้านนาย)

**ระดับความรุนแรง:** P0

**ฟังก์ชันและบรรทัดที่เกี่ยวข้อง:**
- `getStateSummaryMetrics` (`src/engine.js:1470-1525`, โดยเฉพาะ `L1500-1520`)
- `calculateStateCombatPotential` (`src/engine.js:3658-3710`, โดยเฉพาะ `L3676-3692`)
- `calculateStateCombatPotential` v1.7 wrapper (`src/engine.js:10111-10132`)

**หลักฐานจากการทดสอบ Node.js:**
1. **เรือรบผิวน้ำและเรือดำน้ำถูกลบออกจาก `navalPower` ทั้งหมด:** จากการรัน `Engine.calculateStateCombatPotential(w, id)` ครบทั้ง 60 รัฐที่ Tick 0 พบว่า **`56 / 60` รัฐมี `navalPower === 0`** ทั้งที่ครอบครองเรือรบใน `world.ships` รวม 202 ลำ และ `camp.equipment.ships` รวม 210 ลำ ตัวอย่างเช่น:
   - `JP`: `ships: 3`, `carriers: 0`, `navalPower: 0`
   - `KR`: `ships: 3`, `carriers: 0`, `navalPower: 0`
   - `DE`: `ships: 3`, `carriers: 0`, `navalPower: 0`
   - `TR`: `ships: 3`, `carriers: 0`, `navalPower: 0`
   - `IT`: `ships: 3`, `carriers: 0`, `navalPower: 0`
   - `AU`: `ships: 3`, `carriers: 0`, `navalPower: 0`
   - `IR`: `ships: 3`, `carriers: 0`, `navalPower: 0`
   - `TH`: `ships: 4` (รวมเรือบรรทุกเครื่องบิน `SHIP_TH_CHAKRI`), `carriers: 0`, `navalPower: 0`
2. **การถ่วงน้ำหนักอาวุธแบบ Flat ขัดกับคอมเมนต์ "model-weighted":** ทดสอบแทนที่อากาศยานใน `AFB_US_NELLIS` ด้วย `20` ลำของรุ่นต่างกันแล้วคำนวณ `calculateStateCombatPotential(w, 'US')` ได้ผลลัพธ์เท่ากันทุกประการ:
   - `20 x B21_Raider` (เครื่องบินทิ้งระเบิดล่องหน `$320M`, `attack: 99`) ➔ `airPower = 3,895`
   - `20 x KC46_Pegasus` (เครื่องบินเติมน้ำมัน `$145M`, `attack: 10`) ➔ `airPower = 3,895`
   - `20 x RQ4_GlobalHawk` (โดรนลาดตระเวนไร้ติดอาวุธ `attack: 15`) ➔ `airPower = 3,895`
3. **กองทหารผีในเมือง (`city.troops` 1,787,200 นาย):** `getStateSummaryMetrics` (`L1506-1507`) รวม `city.troops` เข้ากับ `camp.troops` ส่งผลให้ `US` มี `troopsInPot = 130,000` (`campTroops = 49,500` + `cityTroops = 80,500`), `TH` มี `troopsInPot = 193,000` (`campTroops = 100,700` + `cityTroops = 92,300`) และหลังสงคราม `US` vs `CN` ผ่านไป 100 Tick ค่า `usCityTroops` ยังคงค้างอยู่ที่ `80,500` เท่าเดิมเป๊ะ ไม่สังกัดค่าย/กองทัพ/หน่วยรบใดและไม่มีวันลดลงจากความสูญเสีย

**สาเหตุรากเหง้า (Root Cause):**
- ใน `getStateSummaryMetrics` (`L1504-1520`) ตัวแปร `eqTotals` นับเฉพาะ `tanks`, `apcs`, `artillery`, `airDefense`, `aircraft`, `carrierAircraft` โดยไม่นับ `ships` จาก `world.ships` หรือ `camp.equipment.ships` และ `calculateStateCombatPotential` (`L3685-3687`) คำนวณ `navalRaw = m.carriers.length * 680 + m.eqTotals.carrierAircraft * 8.5` ทำให้รัฐที่ไม่มี CSG (56/60 รัฐ) มีพลังทางเรือเป็นศูนย์
- `L3677-3684` คูณจำนวนรวมของหมวดอาวุธด้วยค่าคงที่ (`tanks * 3.8`, `aircraft * 7.5`, `airDefense * 4.5`) โดยไม่อ้างอิงค่า `attack`, `defense`, `intercept`, `techLevel` จาก `EQUIPMENT_CATALOG`
- `L1506-1507` นับ `node.troops` จากทั้ง `cities` และ `camps` ทั้งที่โครงสร้างกองทัพ (`armies`, `militaryUnits`, `fieldArmies`) ยึดกำลังพลจาก `camps` เป็นหลัก ทำให้ `city.troops` กลายเป็นกำลังพลคู่ขนาน (Ghost Pool) ที่เฟ้อพลังรบทางบกโดยไม่มีต้นทุนหรือการสูญเสีย

**แนวทางแก้ไข (Fix Recommendation):**
- รวมพลังรบของเรือผิวน้ำและเรือดำน้ำใน `world.ships` (ถ่วงน้ำหนักตาม `EQUIPMENT_CATALOG.ships[modelId]` เช่น `DDG`, `CG`, `SSN`, `SSK`, `FFG`, `LHD`) เข้าใน `navalRaw` เพื่อให้ 56 รัฐที่มีกองเรือมี `navalPower` ที่สะท้อนความเป็นจริง
- เปลี่ยนสูตร `landRaw` / `airRaw` / `navalRaw` ให้ถ่วงน้ำหนักตามรุ่นจริงจาก `EQUIPMENT_CATALOG` (แยกบทบาท `fighter`/`bomber` ออกจาก `tanker`/`transport`/`recon` ที่ควรให้ตัวคูณสนับสนุนแทนพลังโจมตีตรง)
- แยก `city.garrisonStrength` (กองกำลังป้องกันเมือง/ตำรวจพื้นที่) ออกจาก `m.totalTroops` ของกองทัพหลัก หรือผูกกำลังพลในเมืองเข้ากับระบบการสูญเสียและการเกณฑ์กำลังพลจริง

---

### `R2W1-05-02` — คณิตศาสตร์การบินโจมตีและ SAM ใน `launchCarrierSortie()` พังทุกมิติ: ยิงทะลุระยะทำการ, สูญเสียสูงสุด 1 ลำ (`0` ลำเมื่อถล่ม CSG), ยิง `F-35C` ตกก่อน `F/A-18E`, SAM ไม่เปลืองกระสุน และเรือบรรทุกเครื่องบินอมตะ (`hullIntegrity >= 10`)

**ระดับความรุนแรง:** P0

**ฟังก์ชันและบรรทัดที่เกี่ยวข้อง:**
- `launchCarrierSortie` (`src/engine.js:2003-2117`, โดยเฉพาะ `L2013-2018`, `L2023-2033`, `L2043-2062`, `L2085-2093`)

**หลักฐานจากการทดสอบ Node.js:**
1. **โจมตีข้ามโลกทะลุระยะทำการ (`combatRadius`):** สั่ง `CSG_US_FORD` (`x:355, y:225`, `combatRadius: 155`, `maxRange = 224.8`) โจมตี `CAMP_CN_EAST` ที่ระยะ `dist = 425` (เกือบ `2x` ของระยะสูงสุด) ➔ ฟังก์ชันคืนค่า `{ ok: true, outOfRange: true, sortieCount: 52 }` ทำลายเป้าหมายทันทีใน Tick เดียวโดยไม่ต้องแล่นเข้าไปในระยะทำการ
2. **SAM Attrition พังและยิงเครื่องล่องหนตกก่อน:** วางระบบ `S400_Triumf` จำนวน **100 แบตเตอรี่** ใน `CAMP_CN_EAST` แล้วสั่ง `CSG_US_FORD` ส่ง 52 ลำเข้าโจมตี ➔ ผลลัพธ์ `{ sortieCount: 52, lostPlanes: 1, f35Delta: -1, f18Delta: 0 }` สูญเสียแค่ **1 ลำ** และเครื่องที่ถูกยิงตกคือ `F35C` (Stealth Gen 5) แทนที่จะเป็น `FA18E_SuperHornet` (Gen 4.5 ไม่ล่องหน)
3. **โจมตีเรือบรรทุกเครื่องบินสูญเสีย `0` ลำตลอดกาล และ CSG ไม่มีวันจม:** สั่ง `CSG_US_FORD` ส่งฝูงบินโจมตี `CSG_CN_FUJIAN` (`airDefenseRating = 93`) ต่อเนื่อง **10 รอบ (520 Sorties)** ➔ ผลลัพธ์ `{ totalLostVsCarrier: 0, fujianHullAfter10Strikes: 10 }` ฝ่ายรุกไม่เสียเครื่องบินแม้แต่ลำเดียว และ `CSG_CN_FUJIAN` ถูกล็อกไว้ที่ `hullIntegrity = 10` ไม่มีวันจม
4. **เครื่องบินไม่ติดอาวุธถูกนับเป็นเครื่องโจมตี:** `L2028-2030` นับ `E2D_Hawkeye` (AWACS) และ `MH60R_Seahawk` (ฮ. ปราบเรือดำน้ำ) เข้าใน `sortieCount` และ `strikePower` โดยตรง (`52` ลำรวม AWACS 4 ลำ + ฮ. 5 ลำ)

**สาเหตุรากเหง้า (Root Cause):**
- `L2014-2018`: เมื่อ `dist > csg.combatRadius * 1.45` โค้ดเพียงอัปเดต `csg.targetX/targetY` แต่ **ไม่ `return`** ทำให้โค้ดด้านล่างรันการโจมตีทันที
- `L2086-2093`: เงื่อนไข `if (targetSAMRating > 95 && stealthFactor < sortieCount * 0.8)` ตั้งเพดานความสูญเสียแบบ Hardcode ไว้ที่ `lostPlanes = 1` เสมอ, เลือก `strikeModels[0]` (ซึ่งเป็นคีย์แรกคือ `F35C`) มาหักก่อน, และเนื่องจากเรือบรรทุกเครื่องบินทุกลำมี `airDefenseRating <= 95` (`CSG_US_FORD = 95`, `CSG_CN_FUJIAN = 93`) เงื่อนไข `> 95` จึงเป็นเท็จเสมอ (0% attrition)
- `L2043-2055`: ระบบ SAM ของเป้าหมายไม่หัก `targetNode.supplies.ammo` เมื่อทำการยิงสกัดกั้น (กระสุนที่ลดใน `L2067` มาจากระเบิดของฝ่ายรุกทำลายคลัง ไม่ใช่ค่ากระสุนยิงสกัด) และไม่มีการสกัดกั้นจากเครื่องบินขับไล่ป้องกันภัยทางอากาศ (CAP) ของฐานเป้าหมาย
- `L2061`: `targetNode.hullIntegrity = Math.max(10, targetNode.hullIntegrity - hullDmg)` ล็อกค่าต่ำสุดไว้ที่ 10 ทำให้ CSG ไม่สามารถถูกจมได้

**แนวทางแก้ไข (Fix Recommendation):**
- บังคับ `return { ok: false, enRoute: true }` เมื่อ `dist > csg.combatRadius` เพื่อให้ CSG ต้องเคลื่อนที่เข้าสู่ระยะทำการก่อนเปิดฉากโจมตี
- เปลี่ยนสูตร SAM + CAP Interception ให้คิดแบบสัดส่วนต่อจำนวนแบตเตอรี่ SAM (`samCount * samSpec.intercept`), หักกระสุน SAM จาก `targetNode.supplies.ammo`, คำนวณอัตราสูญเสียแบบต่อเนื่อง (ไม่ล็อกแค่ 1 ลำ), และถ่วงน้ำหนักโอกาสถูกยิงตกให้เครื่อง Non-Stealth (`FA18E`, `J15T`) ถูกยิงก่อน Stealth (`F35C`, `J35`)
- แยกบทบาท `E2D_Hawkeye` (ให้โบนัสตรวจจับ/SEAD) และ `MH60R_Seahawk` (ASW/SAR) ออกจาก `strikePower` และปลดล็อกให้ CSG จมได้เมื่อ `hullIntegrity <= 0` (พร้อมลบบันทึกเรือและเครื่องบินบนดาดฟ้าอย่างเป็นธรรมชาติ)

---

### `R2W1-05-03` — การส่งผ่านทักษะผู้บัญชาการ (Commander Skill Propagation) ขาดสะบั้นในสมรภูมิ: ทักษะ ผบ.กองทัพ/ผบ.หน่วย/ผบ.ทอ./`supremeCommanderId` และ `combatMultiplier` ไม่มีผลต่อการรบ (`0%` variance) ขณะที่ `SUPREME_COMMANDER` ที่ตาย/เกษียณแล้วยังแจกโบนัส `+48%`

**ระดับความรุนแรง:** P0

**ฟังก์ชันและบรรทัดที่เกี่ยวข้อง:**
- `calculateStateCombatPotential` (`src/engine.js:3663-3674`)
- `executeTacticalBattle` (`src/engine.js:5626-5648`, `5725-5730`)
- `createOrUpdateCoalitionTheaterCommandV210` (`src/engine.js:13918-13963`)
- `appointSupremeTheaterCommanderV210` (`src/engine.js:13986-14002`)
- `setCoalitionTheaterDoctrineV210` (`src/engine.js:14004-14018`)

**หลักฐานจากการทดสอบ Node.js:**
1. **ทักษะ ผบ.กองทัพ, ผบ.หน่วยรบ และ ผบ.ทอ. มีผลต่อการรบ = `0%`:** จำลองสงคราม `MN` vs `KZ` สองโลก (`w1` vs `w2`) โดยคง `SUPREME_COMMANDER` ไว้เท่ากัน แต่ปรับ `knowledge.military`, `experience.combatExp` และ `intelligence` ของ ผบ.กองทัพ (`armies`), ผบ.หน่วย (`militaryUnits`) และ ผบ.ทอ. (`airForces`) ทุกคนของ `MN` เป็น `1` ใน `w1` และ `100` ใน `w2` ➔ ผลลัพธ์เหมือนกันทุกตัวเลข (`pot1: 1243` vs `pot2: 1243`, `resultIdentical: true`, `kiaA: 511` vs `511`, `kiaB: 544` vs `544`)
2. **`SUPREME_COMMANDER` ที่เสียชีวิต/เกษียณแล้วยังมอบโบนัส `+48%`:** ตั้ง `w.npcs['NPC_1022'].alive = false; w.npcs['NPC_1022'].retired = true;` (ผบ.สูงสุดของสหรัฐฯ) แล้วเรียก `calculateStateCombatPotential(w, 'US')` ➔ ผลลัพธ์ `{ aliveBonusPct: 48, deadBonusPct: 48, aliveTotal: 15383, deadTotal: 15383 }`
3. **ฟิลด์ `supremeCommanderId` และ `combatMultiplier` เป็น Dead Write-Only Data:** ตรวจสอบการอ้างอิงทั้งไฟล์ `src/engine.js` พบว่า `cmd.combatMultiplier` (`L13950, 14014`) และ `cmd.supremeCommanderId` (`L13937, 13962, 13995`) ไม่เคยถูกอ่านไปใช้ใน `executeTacticalBattle` หรือ `calculateStateCombatPotential` แม้แต่บรรทัดเดียว (เช่นเดียวกับ `csg.commanderId` ใน `launchCarrierSortie` ที่ถูกบวก `combatExp + 3` หลังโจมตี แต่ทักษะของ ผบ.กองเรือไม่เคยถูกนำไปคำนวณ `strikePower` เลย)

**สาเหตุรากเหง้า (Root Cause):**
- `calculateStateCombatPotential` (`L3672-3674`) อ่านทักษะจาก `st.positions.SUPREME_COMMANDER` เพียงคนเดียวและไม่ตรวจ `supCmd.alive && !supCmd.retired`
- `executeTacticalBattle` (`L5626-5648`) ดึง `armyA/B`, `unitA/B`, `cmdA/B` มาเก็บไว้ แต่คำนวณ `forceRatio` จาก `potA.totalPower / potB.totalPower` ล้วนๆ ทำให้ทั้งระดับ Army, Unit (`recalculateUnitCombatPowerV200`), AirForce, Carrier และ Coalition Theater Command (`appointSupremeTheaterCommanderV210` / `setCoalitionTheaterDoctrineV210`) ไม่มีการส่งผ่านทักษะลงสู่ผลลัพธ์การรบจริง

**แนวทางแก้ไข (Fix Recommendation):**
- ตรวจสอบ `npc.alive && !npc.retired` ก่อนให้โบนัสผู้บัญชาการทุกจุด และสร้างฟังก์ชันส่งผ่านทักษะแบบลำดับชั้น (Hierarchical Command Bonus) ที่ถ่วงน้ำหนักจาก `Supreme Commander` + `Theater Commander` + `Army/AirForce/CSG Commander` + `Unit Commander`
- นำ `war.attackerCoalitionCommand.combatMultiplier` / `defenderCoalitionCommand.combatMultiplier` และ `unit.combatPower` เข้าไปคำนวณใน `forceRatio` ของ `executeTacticalBattle` จริง และนำทักษะ `csg.commanderId` ไปคูณประสิทธิภาพใน `launchCarrierSortie`

---

### `R2W1-05-04` — การบัญชีกำลังพลสำรอง (`reserveForces`) และการระดมพล (`mobilizationLevel`) ขาดจากประชากรวัยทหาร: ใช้สูตร `gdpB * 45`, ขัดแย้งกับ `army.reserveTroops` สูงสุด `39.9x` และแช่แข็งที่ `25%` แม้รบสงครามใหญ่ 100 วัน

**ระดับความรุนแรง:** P1

**ฟังก์ชันและบรรทัดที่เกี่ยวข้อง:**
- `ensureDeepMilitaryGraphV150` (`src/engine.js:5270-5272`)
- `ensureMilitaryWarfareV200` (`src/engine.js:11472-11473`)

**หลักฐานจากการทดสอบ Node.js:**
1. **กำลังพลสำรองผูกกับ GDP (`gdpB * 45`) แทนประชากรวัยทหาร (`popM`):**
   - `US`: `gdpB = 28,500`, `popM = 118.3` ➔ `reserveForces = 1,282,500` (`1.084%` ของประชากรทั้งหมด)
   - `IN`: `gdpB = 6,800`, `popM = 161.4` (ประชากรมากกว่าสหรัฐฯ!) ➔ `reserveForces = 306,000` (น้อยกว่าสหรัฐฯ ถึง `4.2x`, คิดเป็นเพียง `0.19%` ของประชากร)
   - `PK`: `gdpB = 1,520`, `popM = 44.7` ➔ `reserveForces = 68,400` (`0.153%`)
   - `ME`: `gdpB = 4,600`, `popM = 11.0` ➔ `reserveForces = 207,000` (`1.882%` ของประชากรทั้งหมด หรือ ~`8.5%` ของประชากรวัยทหารรวมกำลังประจำการ)
   - `IE`: `gdpB = 840`, `popM = 3.4` ➔ `reserveForces = 37,800` (`1.112%` ของประชากร)
2. **ความขัดแย้งระหว่างสองคลังกำลังสำรอง (`state.reserveForces` vs `sum(army.reserveTroops)`):**
   - `US`: `state.reserveForces = 1,282,500` vs `armyReserve = 32,175` (ต่างกัน **`39.9x`**)
   - `ME`: `207,000` vs `16,575` (**`12.5x`**), `DE`: `254,250` vs `29,575` (**`8.6x`**)
3. **ไม่เคยอัปเดตระหว่างสงคราม:** ในการทดสอบสงคราม `US` vs `CN` นาน **100 Tick**, `us.reserveForces` คงอยู่ที่ `1,282,500` และ `us.mobilizationLevel` แช่แข็งที่ `25` (ระดับสันติภาพ) ตลอด 100 วัน

**สาเหตุรากเหง้า (Root Cause):**
- `ensureMilitaryWarfareV200` (`L11472-11473`) กำหนดค่าเริ่มต้นด้วย `st.reserveForces = Math.round((st.gdpB || 500) * 45)` และ `st.mobilizationLevel = getWarsOf(world, st.id).length > 0 ? 65 : 25` แต่ฟังก์ชันนี้ถูกเรียกเพียงครั้งเดียวตอนเริ่มต้นเกม ไม่มีลูปอัปเดตใน `stepDay()` เมื่อเกิดสงครามหรือเกิดการสูญเสียกำลังพล และไม่เชื่อมโยงกับฐานประชากร (`sum(city.popM)`) หรือ `army.reserveTroops` / `army.replacementPool`

**แนวทางแก้ไข (Fix Recommendation):**
- คำนวณเพดานกำลังพลและ `reserveForces` จาก **ประชากรวัยทหารจริง** (`totalPopM * 1e6 * militaryAgeShare * conscriptionPolicyPct`) แทน `gdpB * 45`
- รวมศูนย์การบัญชีกำลังสำรองให้ `army.reserveTroops` และ `army.replacementPool` เป็นส่วนย่อยที่ดึงมาจาก `st.reserveForces` และเพิ่มลูปปรับ `mobilizationLevel` ใน `stepDay()` เมื่อรัฐเข้าสู่สงคราม (พร้อมผลกระทบเชิงเศรษฐกิจต่อผลผลิตภาคพลเรือนเมื่อระดมพลสูง)

---

### `R2W1-05-05` — ระบบค้าอาวุธข้ามชาติ (`executeInternationalArmsDeal`) ขาดคีย์ `DE`/`FR` ใน `ARMS_EXPORT_PACKAGES` (เด้งกลับไปขายอาวุธสหรัฐฯ), ราคาแพงเกินจริง `25.3x–46.1x`, ซื้ออาวุธจากศัตรูที่ทำสงครามอยู่ได้, ผู้ขายไม่เสียสต็อก และส่งเรือ `naval_oiler` ไปรัฐไร้ทะเล

**ระดับความรุนแรง:** P1

**ฟังก์ชันและบรรทัดที่เกี่ยวข้อง:**
- `ARMS_EXPORT_PACKAGES` (`src/engine.js:4021-4027`)
- `executeInternationalArmsDeal` (`src/engine.js:4099-4179`)

**หลักฐานจากการทดสอบ Node.js:**
1. **คีย์ `DE` และ `FR` หายไปหลังการแยก `EU` ใน v2.1.0:** เรียก `Engine.executeInternationalArmsDeal(w, 'MN', 'DE')` ➔ ระบบคืนค่า `ok: true` แต่ **`sellerId` ถูกเปลี่ยนเป็น `'US'`** และส่งมอบแพ็กเกจ `F-35A & M1A2 SEPv3 + Patriot PAC-3` มูลค่า `$48B` แทนเยอรมนี (เนื่องจาก `L4109` ระบุ `exporters = ['US', 'CN', 'DE', 'FR', 'RU', 'KR']` แต่ `ARMS_EXPORT_PACKAGES` ยังใช้คีย์ `'EU'` แทน `'DE'`/`'FR'`)
2. **Unit-Scaling Price Bug ราคาแพงเกิน Catalog จริง `25.3x–46.1x`:**
   - `US`: `pkg.costB = $48B` vs มูลค่ารวมตาม `EQUIPMENT_CATALOG` = `$1.694B` (**แพงเกินจริง `28.3x`**)
   - `CN`: `$42B` vs `$1.660B` (**`25.3x`**)
   - `EU`: `$44B` vs `$1.654B` (**`26.6x`**)
   - `RU`: `$38B` vs `$1.397B` (**`27.2x`**)
   - `KR`: `$32B` vs `$0.695B` (**`46.1x`** — และแพ็กเกจ K-Defense ของเกาหลีใต้ยังใส่อาวุธสหรัฐฯ/ฝรั่งเศส `M1A2_SEPv3`, `M2A4_Bradley`, `CAESAR_155`, `Patriot_PAC3` แทน `K2_BlackPanther`/`K9_Thunder`/`KM_SAM`!)
3. **ซื้ออาวุธจากศัตรูที่ทำสงครามอยู่ได้ และผู้ขายเสกของฟรี:** ประกาศสงคราม `MN` vs `US` แล้วเรียก `executeInternationalArmsDeal(w, 'MN', 'US')` ➔ คืนค่า `ok: true` ขาย F-35A/M1A2/Patriot ให้ศัตรูทันที โดยสต็อกอาวุธในค่ายของ `US` ไม่ลดลงแม้แต่ชิ้นเดียว (`usCampsBefore === usCampsAfter: true`)
4. **ส่งเรือ `naval_oiler` ไปประเทศไร้ทางออกทะเล:** ขบวนส่งอาวุธไป `MN` (มองโกเลีย) ใช้ `type: 'naval_oiler'` ไปยัง `Tavan Tolgoi Steppe Mechanized Defense Base`

**สาเหตุรากเหง้า (Root Cause):**
- `ARMS_EXPORT_PACKAGES` ไม่ได้รับการอัปเดตคีย์ `DE`/`FR` หลังถอดรัฐ `EU` และกำหนด `costB` แบบประมาณการหยาบระดับหลายหมื่นล้านดอลลาร์ (หน่วยพันล้านเทียบกับราคาจริงต่อแพ็กเกจ ~$0.7B–$1.7B)
- `executeInternationalArmsDeal` (`L4109-4157`) ไม่ตรวจสอบสถานะ `WAR`/`SANCTION`/คะแนนความสัมพันธ์ขั้นต่ำกับ `seller`, ไม่หักสต็อก/กำลังการผลิตจากบริษัทกลาโหมของฝั่งผู้ขาย และฮาร์ดโค้ด `type: 'naval_oiler'` (`L4145`) โดยไม่ตรวจภูมิศาสตร์ทางทะเล

**แนวทางแก้ไข (Fix Recommendation):**
- แทนที่คีย์ `EU` ด้วย `DE` (`Leopard2A7`, `Puma_IFV`, `PzH2000`, `IRIS_T_SLM`) และ `FR` (`Rafale_M`, `CAESAR_155`, `IRIS_T_SLM`) พร้อมแก้ไขแพ็กเกจ `KR` ให้ใช้ `K2_BlackPanther`, `K9_Thunder`, `Chunmoo_K239`, `KM_SAM`
- คำนวณ `pkg.costB` แบบไดนามิกจากผลรวม `EQUIPMENT_CATALOG[cat][m].costM * qty / 1000 * exportMarkup` (เช่น `1.25x–1.4x`)
- บล็อกการซื้อขายอาวุธเมื่อ `buyer` และ `seller` ทำสงครามกัน คว่ำบาตรกัน หรือมีคะแนนความสัมพันธ์ต่ำกว่าเกณฑ์, ผูกการส่งออกเข้ากับกำลังการผลิต/สต็อกจริงของฝั่งผู้ขาย และเลือกประเภทขบวนลำเลียง (`land_convoy`/`airlift`) สำหรับรัฐไร้ทางออกทะเล

---

### `R2W1-05-06` — ระบบบัญชี `world.airForces` เฟ้อเครื่องบินผี `+1,889` ลำ (`+52.2%`, เพี้ยนครบ `60/60` รัฐ), ตัดอากาศยานรุ่นใหม่ 12 รุ่นออกจากการนับ, คงค้างกองทัพอากาศผี `world.airForces.EU` (172 ลำ) และเรือรบซ้ำซ้อนใน 2 กองเรือ (`EU` + `FR`)

**ระดับความรุนแรง:** P1

**ฟังก์ชันและบรรทัดที่เกี่ยวข้อง:**
- `ensureDeepMilitaryGraphV150` (`src/engine.js:5511-5560`)
- `ensureWorldSystemsV210` (`src/engine.js:13058-13059`)

**หลักฐานจากการทดสอบ Node.js:**
1. **เฟ้อเครื่องบินผี `+1,889` ลำ และเพี้ยนครบทุกประเทศ (`60/60` รัฐ):**
   - ยอดรวมใน `world.airForces` ของ 60 รัฐ = **`5,509` ลำ** เทียบกับอากาศยานที่มีอยู่จริงในค่าย + เรือบรรทุกเครื่องบิน = **`3,620` ลำ** (`sumCampAir = 3,226` + `sumCsgAir = 394`) เฟ้อเกินจริง **`+1,889` ลำ (`+52.2%`)**
   - รัฐที่มีอากาศยานจริง **`0` ลำ** อย่าง `KZ` และ `KP` กลับแสดงยอดใน `world.airForces` ถึง **`62` ลำ** (`fighters: 18, attackAircraft: 12, transport: 6, helicopters: 16, reconnaissance: 4, aewc: 3, tankers: 3`)
2. **อากาศยานรุ่นใหม่ 12 รุ่นถูกตัดออกจากการนับ (`L5518-5525`):** โค้ดฮาร์ดโค้ดนับเฉพาะ 14 รุ่นดั้งเดิม ทำให้ `JAS39_GripenE`, `F16V_Viper`, `Eurofighter_Typhoon`, `J10C_VigorousDragon`, `KF21_Boramae`, `MiG31BM_Foxhound`, `F15EX_EagleII`, `H20_StealthBomber`, `Y20_Kunpeng`, `KJ500_AEW`, `TB2_Bayraktar` และ `UH60M_BlackHawk` ถูกนับเป็น `0` ลำใน `world.airForces` (เช่น `SE`, `GR`, `PT`, `LA`, `DZ`, `NZ` มีเครื่องบินจริงในค่ายแต่ถูกนับพลาดแล้วทับด้วยค่าขั้นต่ำ)
3. **กองทัพอากาศผี `world.airForces.EU` (172 ลำ) และเรือรบซ้ำซ้อน 3 ลำ:**
   - `L13059` เขียน `delete world.airForces.AF_EU;` ผิดคีย์ (คีย์จริงคือ `'EU'`) ทำให้ `world.airForces` มี 61 รายการ โดย `world.airForces.EU` ยังถือครอง `172` ลำ, อ้าง `airbaseIds: ['AFB_EU_RAMSTEIN']` (ซึ่งเป็นของ `NL`) และใช้ `commanderId: 'NPC_1071'` ซ้ำกับ `world.airForces.NL`
   - ใน `world.navies` พบ `navyShipSum = 205` vs `navyShipUnique = 202` เนื่องจากเรือรบ 3 ลำ (`SHIP_CSG_EU_QE_FLAG`, `SHIP_CSG_EU_QE_DDG1`, `SHIP_CSG_EU_QE_SSN1`) ถูกใส่ซ้ำทั้งใน `world.navies.EU` และ `world.navies.FR`

**สาเหตุรากเหง้า (Root Cause):**
- `L5548-5555` ใช้ `Math.max(...)` เสกยอดขั้นต่ำ 62 ลำให้ทุกรัฐแม้ไม่มีเครื่องบิน และ `L5557-5558` ฮาร์ดโค้ด `readiness: 92, maintenance: 90` คงที่ทุกกองทัพอากาศโดยไม่ผูกกับ `st.militaryReadiness`
- `L5518-5525` ใช้รายการชื่อโมเดลแบบ Hardcode แทนการวนลูปอ่าน `EQUIPMENT_CATALOG.aircraft[model].role`
- `L13059` ลบผิดคีย์ (`AF_EU` แทน `EU`) ทำให้กองทัพอากาศผีของ `EU` ยังคงอยู่

**แนวทางแก้ไข (Fix Recommendation):**
- ลบ `Math.max(...)` ขั้นต่ำใน `L5548-5555` และวนลูปจัดหมวดหมู่ `countsByRole` จาก `EQUIPMENT_CATALOG.aircraft[model].role` ครบทั้ง 26 รุ่น พร้อมผูก `readiness`/`maintenance` กับ `st.militaryReadiness`
- แก้ `L13059` เป็น `delete world.airForces.EU;` และตรวจสอบความเป็นเจ้าของเรือ 1 ลำต่อ 1 กองเรือใน `world.navies`

---

### `R2W1-05-07` — สมรภูมิ `executeTacticalBattle()` และ `executeLogisticsInterdiction()` ไร้การตรวจกำลังรบจริง/SAM: รัฐที่มีรถถัง `0` คัน-เครื่องบิน `0` ลำยังส่ง 9 Sorties, เสียรถถัง 13 คัน และโจมตีทางอากาศถล่มคลังเสบียงสหรัฐฯ ข้ามทวีปสำเร็จ 100%

**ระดับความรุนแรง:** P1

**ฟังก์ชันและบรรทัดที่เกี่ยวข้อง:**
- `executeTacticalBattle` (`src/engine.js:5643-5669`)
- `executeLogisticsInterdiction` (`src/engine.js:9731-9757`)

**หลักฐานจากการทดสอบ Node.js:**
1. **Phantom Sorties และ Phantom Losses เมื่อมียุทโธปกรณ์เป็น `0`:** ลบรถถังและอากาศยานทั้งหมดของ `MN` เป็น `{}` แล้วเปิดสงคราม `MN` vs `KZ` และรัน `ensureWarCampaignsAndBattles` ➔ สมรภูมิแรกยังคงรายงาน:
   - `airSorties: { attacker: 9, defender: 7 }` (ส่ง 9 เที่ยวบินรบจากเครื่องบิน 0 ลำ!)
   - `eqLossA: { tanksDestroyed: 13, vehiclesDestroyed: 9, aircraftLost: 0 }` (เสียรถถัง 13 คันจากรถถัง 0 คัน!)
2. **โจมตีทางอากาศข้ามทวีปโดยไม่มีเครื่องบินและทะลุ SAM 100%:** ขณะที่ `MN` มีเครื่องบิน `0` ลำ เรียก `Engine.executeLogisticsInterdiction(w, 'MN', 'US', 'air_interdiction')` ➔ ผลลัพธ์ `{ ok: true, interdictionPct: 18, usFuelDelta: -912, usAmmoDelta: -960 }` ทำลายเชื้อเพลิงสหรัฐฯ `-912` และกระสุน `-960` ทั่วทุกฐานทัพสหรัฐฯ โดยไม่ถูก Patriot PAC-3 สกัดกั้นและไม่มีต้นทุนเชื้อเพลิง/เครื่องบินฝั่งผู้โจมตี

**สาเหตุรากเหง้า (Root Cause):**
- `executeTacticalBattle` (`L5643-5644`) ใช้ `(potA.aircraft || 20) * 0.45` ซึ่งใน JavaScript ค่า `0 || 20` จะกลายเป็น `20` และยังครอบด้วย `Math.max(6, ...)` ทำให้ทุกรัฐที่มีเครื่องบิน `0` ลำยังส่งอย่างน้อย `9` Sorties เสมอ ขณะที่ `tanksDestroyed` (`L5661, 5666`), `vehiclesDestroyed` (`L5662, 5667`) และ `aircraftLost` (`L5663, 5668`) สุ่มจากช่วงตัวเลขคงที่โดยไม่จำกัดเพดานตามจำนวนอาวุธจริงและไม่หักกับ SAM ของฝ่ายรับ
- `executeLogisticsInterdiction` (`L9731-9757`) ไม่ตรวจสอบว่าผู้โจมตีมีอากาศยาน/ระยะทำการ/เชื้อเพลิงหรือไม่ และไม่เทียบพลังโจมตีทางอากาศกับระบบป้องกันภัยทางอากาศ (`airDefense`) ของเป้าหมาย

**แนวทางแก้ไข (Fix Recommendation):**
- ใน `executeTacticalBattle`: คำนวณ `airSorties` จาก `pot.aircraft > 0` จริง (ถ้า `0` ให้เป็น `0`), จำกัด `tanksDestroyed` / `aircraftLost` ไม่ให้เกินจำนวนที่มีอยู่จริงในค่าย และคำนวณ `aircraftLost` จากอัตราส่วน `enemySAM` vs `airSorties`
- ใน `executeLogisticsInterdiction`: ตรวจสอบความสามารถตามประเภทปฏิบัติการ (`air_interdiction` ต้องมีเครื่องบิน > 0 และระยะทำการถึงเป้าหมาย, `naval_blockade` ต้องมีกองเรือและเป้าหมายไม่เป็นรัฐไร้ทะเล) พร้อมคำนวณการสกัดกั้นโดย SAM ของเป้าหมายก่อนลดคลังเสบียง

---

### `R2W1-05-08` — ช่องว่างความสมจริงสงครามยุค 2026: ไร้ระบบโดรนฝูง/Loitering Munitions, ไร้สงครามอิเล็กทรอนิกส์ (EW/Jamming/SEAD), `missile_base` 7 แห่งยิงขีปนาวุธไม่ได้ และโมเดลยุทโธปกรณ์ใน Catalog ตายเปล่า `27/77` รุ่น (`35.1%`)

**ระดับความรุนแรง:** P2

**ฟังก์ชันและบรรทัดที่เกี่ยวข้อง:**
- `EQUIPMENT_CATALOG` (`src/engine.js:107-130`, `7945`)
- `NEW_CAMPS_V170` / `NEW_CAMPS_V210` (`src/engine.js:8047`, `12764` — `type: 'missile_base'`)
- `ensureDeepMilitaryGraphV150` / `ensureWorldSystemsV170` / `ensureWorldSystemsV210` (`src/engine.js:5232-5238`, `9320-9345`, `12995-13018`)

**หลักฐานจากการทดสอบ Node.js:**
1. **โมเดลใน `EQUIPMENT_CATALOG` ตายเปล่าถึง `27 / 77` รุ่น (`35.1%`)** ที่มียอดครอบครองทั่วโลกเท่ากับ **`0`** ที่ Tick 0:
   - **โดรนรบเพียงรุ่นเดียวในเกม:** `aircraft.TB2_Bayraktar = 0` (แม้แต่ `TR`, `IR`, `UA`, `IL`, `CN` ก็ไม่มีใครครอบครอง!)
   - **ระบบป้องกันขีปนาวุธ/SAM เฉพาะทาง:** `airDefense.IronDome_DavidSling = 0` (อิสราเอลใช้ `Patriot_PAC3` แทน), `airDefense.KM_SAM = 0` (เกาหลีใต้ใช้ `Patriot_PAC3` แทน)
   - **รถถัง/ปืนใหญ่/เครื่องบิน/เรือหลักปี 2026:** `K2_BlackPanther = 0`, `Merkava_Mk4 = 0`, `Challenger3 = 0`, `PzH2000 = 0`, `Chunmoo_K239 = 0`, `H20_StealthBomber = 0`, `F15EX_EagleII = 0`, `KF21_Boramae = 0`, `J10C_VigorousDragon = 0`, `MiG31BM_Foxhound = 0`, `Y20_Kunpeng = 0`, `KJ500_AEW = 0`, `LHD_Amphibious = 0`, `CVL_Izumo = 0`, `CG_Kirov = 0`, `DDG_Sejong = 0`, `FFG_FREMM = 0`, `FSG_Visby = 0`, `LPD_Chang = 0`, `OPV_Krabi = 0`
2. **ไร้กลไก Drone Swarm, Loitering Munitions, Electronic Warfare (EW) และ Missile Strike:**
   - ไม่มีอาวุธกลุ่ม Loitering Munitions / FPV Drone Swarm / Counter-UAS / EW Jammer (`EA-18G Growler`, `Krasukha-4`) ใน `EQUIPMENT_CATALOG` และไม่มีตัวแปร EW/Jamming ใดๆ ใน `executeTacticalBattle` หรือ `launchCarrierSortie`
   - ฐานขีปนาวุธยุทธศาสตร์ `type === 'missile_base'` ทั้ง 7 แห่ง (`MSLB_US_VANDENBERG`, `MSLB_CN_QINGHAI`, `MSLB_RU_PLESETSK`, `MSLB_PK_KHUSHAB`, `MSLB_IR_KHORRAMABAD`, `CAMP_KZ_OTAR`, `CAMP_KP_SUNCHON`) ไม่มีฟังก์ชันยิงขีปนาวุธพิสัยไกล (Ballistic/Cruise/Hypersonic Strike) หรือกลไกยิงสกัดด้วย SAM ใน `src/engine.js` เลย

**สาเหตุรากเหง้า (Root Cause):**
- โมเดลยุทโธปกรณ์รุ่นใหม่ 27 รุ่นถูกเพิ่มเข้ามาใน `EQUIPMENT_CATALOG` ตั้งแต่ v1.7 แต่ตัวแจกจ่ายอุปกรณ์เริ่มต้น (`createInitialWorld`, `NEW_STATES_V170`, `NEW_CAMPS_V170`, `NEW_CAMPS_V210`) ยังคงอ้างอิงเฉพาะชุดโมเดลเดิม
- ระบบการรบหลักถูกออกแบบในกรอบสงครามตามแบบ (Conventional Tanks/Artillery/Fighters) ยังไม่เชื่อมโยงโดรนโจมตี (Attrition/Recon), EW (ลดความแม่นยำ SAM/โดรนและตัดสื่อสาร) และขีปนาวุธพิสัยไกลจาก `missile_base` เข้าสู่สมการรบ

**แนวทางแก้ไข (Fix Recommendation):**
- กระจายโมเดลทั้ง 27 รุ่นให้รัฐเจ้าของเทคโนโลยีจริง (`IL` ➔ `Merkava_Mk4`/`IronDome_DavidSling`, `KR` ➔ `K2_BlackPanther`/`K9_Thunder`/`KM_SAM`/`KF21_Boramae`, `TR`/`UA`/`IR` ➔ `TB2_Bayraktar` และโดรนโจมตี)
- เพิ่มหมวด `drones` / `ew` และปฏิบัติการ `launchMissileStrike` จาก `missile_base` ที่ต้องปะทะกับ `airDefense` (SAM Interception) และถูกลดทอนด้วยค่า EW/Counter-UAS ของฝ่ายป้องกัน

---

### `R2W1-05-09` — ไร้ระบบฐานทัพต่างประเทศ (Overseas Bases) และกลไกความยินยอม/ขับไล่จากประเทศเจ้าบ้าน (Host-Country Consent / SOFA / Eviction) โดยสมบูรณ์ (`0/121` ฐานทัพ)

**ระดับความรุนแรง:** P2

**ฟังก์ชันและบรรทัดที่เกี่ยวข้อง:**
- `NEW_CAMPS_V170` (`src/engine.js:8047`)
- `NEW_CAMPS_V210` (`src/engine.js:12764`)
- `ensureCampDeepProfileV170` (`src/engine.js:8691-8760`)

**หลักฐานจากการทดสอบ Node.js:**
- ตรวจสอบฐานทัพทั้งหมด `121/121` แห่งใน `world.camps` พบว่า **`0` แห่ง** มี `hostStateId !== stateId` หรือแฟล็ก `isForeignBase`
- ฐานทัพที่เป็นศูนย์กลางกองกำลังต่างชาติในโลกจริงปี 2026 ถูกยุบเป็นฐานในประเทศของเจ้าบ้านทั้งหมด เช่น `AFB_EU_RAMSTEIN` (`stateId: 'NL'`), `AFB_JP_KADENA` (`stateId: 'JP'`), `NAVB_JP_YOKOSUKA` (`stateId: 'JP'`), `AFB_AE_DHAFRA` (`stateId: 'AE'`), `CAMP_RO_KOGAL` (`stateId: 'RO'`) โดยไม่มีฐานทัพต่างประเทศของสหรัฐฯ (ในเยอรมนี/ญี่ปุ่น/เกาหลีใต้/กาตาร์/อิตาลี/จิบูตี), จีน (จิบูตี/เรียม), รัสเซีย (ทาร์ทัส/เอเชียกลาง) หรือฝรั่งเศส/อังกฤษ
- ค้นหาทั้งไฟล์ `src/engine.js` ไม่พบกลไกใดๆ สำหรับ Status of Forces Agreement (SOFA), ค่าเช่าฐานทัพ, ความยินยอมของประเทศเจ้าบ้าน (Host-Country Consent), การจำกัดการใช้ฐานทัพโจมตีประเทศที่สาม หรือการขับไล่ฐานทัพต่างชาติ (Base Eviction) เมื่อความสัมพันธ์ตกต่ำหรือเปลี่ยนรัฐบาล

**สาเหตุรากเหง้า (Root Cause):**
- โครงสร้างข้อมูลของ `camp` ถูกออกแบบให้มีเฉพาะ `stateId` (เจ้าของฐาน) เพียงฟิลด์เดียว ไม่มี `hostStateId` (รัฐเจ้าบ้านที่ฐานตั้งอยู่) จึงไม่สามารถจำลองพลวัตภูมิรัฐศาสตร์ของฐานทัพโพ้นทะเล (Forward Presence, Hosting Friction, Overflight/Basing Rights, Eviction) ได้

**แนวทางแก้ไข (Fix Recommendation):**
- เพิ่มฟิลด์ `hostStateId`, `isForeignBase`, `basingAgreement` (ค่าเช่า, เงื่อนไข SOFA, ระดับความยินยอม) ให้โครงสร้าง `camp` และเพิ่มฐานทัพโพ้นทะเลหลักตามความจริงปี 2026
- เพิ่มกลไกการทูตและการเมืองภายในประเทศเจ้าบ้าน: หากความสัมพันธ์ `hostState` กับ `ownerState` ตกต่ำกว่าเกณฑ์ หรือพรรคการเมืองฝ่ายต่อต้านฐานทัพต่างชาติชนะเลือกตั้ง ให้สามารถเจรจาขึ้นค่าเช่า ระงับสิทธิ์บินโจมตี หรือสั่งปิด/ขับไล่ฐานทัพ (Eviction) ซึ่งบังคับให้กำลังพลและอากาศยานต้องถอนกลับหรือย้ายฐาน

---

### `R2W1-05-10` — ความซ้ำซ้อนของโครงสร้างเสนาธิการกองทัพและการควบตำแหน่ง: `33/120` กองทัพให้ ผบ. เป็นรอง ผบ. ของตัวเอง (`commanderId === deputyCommanderId`), `93/120` กองทัพมีเสนาธิการซ้ำคน และ `206` NPCs ควบหลายสายบังคับบัญชา

**ระดับความรุนแรง:** P2

**ฟังก์ชันและบรรทัดที่เกี่ยวข้อง:**
- `ensureDeepMilitaryGraphV150` (`src/engine.js:5273-5276`, `5539`)

**หลักฐานจากการทดสอบ Node.js:**
- ตรวจสอบกองทัพทั้ง `120` กองทัพที่ Tick 0:
  - **`33 / 120` กองทัพ (`27.5%`)** มี `commanderId === deputyCommanderId` (นายพลคนเดียวกันเป็นทั้ง ผบ.กองทัพ และ รอง ผบ.กองทัพ ของตัวเอง เช่น `ARMY_TH_1` ที่ `NPC_1003` เป็นทั้ง `commanderId` และ `deputyCommanderId`)
  - **`93 / 120` กองทัพ (`77.5%`)** มีเสนาธิการซ้ำคนใน 5 ตำแหน่ง (`commanderId`, `deputyCommanderId`, `chiefOfStaffId`, `logisticsOfficerId`, `intelOfficerId`)
  - **`206` NPCs** ควบตำแหน่งบังคับบัญชาหลายหน่วยพร้อมกัน เช่น ผบ.ฐานบิน (`BASE_COMMANDER`) ของทุกประเทศใหญ่ (`NPC_1010` ไทย, `NPC_1029` สหรัฐฯ, `NPC_1050` จีน, `NPC_1091` รัสเซีย) ถูกแต่งตั้งให้คุมพร้อมกันทั้ง `UNIT_AFB_*_1`, `UNIT_AFB_*_2` และ `AIRFORCE` ระดับชาติ
  - **`4` ตำแหน่ง** มีผู้บัญชาการผิดรัฐ (`wrongStateCmds = 4` เช่น `NPC_1071` สังกัด `NL` แต่คุม `AIRFORCE:EU`)
- ในการทดสอบรัน 100 Tick (`US` vs `CN`) พบ **`deadAfCmd: 1`** (ผบ.กองทัพอากาศที่ตาย/เกษียณแล้วยังคงค้างชื่ออยู่ใน `airForces[id].commanderId` โดยไม่ถูกปลดและแต่งตั้งคนใหม่ทันที)

**สาเหตุรากเหง้า (Root Cause):**
- `L5273-5276` ใช้ดัชนีคงที่ `milNpcs[1]`, `milNpcs[2]`, `milNpcs[3]` โดยไม่กรอง `ar.commanderId` และผู้ที่ถูกเลือกไปแล้วออก ทำให้เมื่อ `ar.commanderId === milNpcs[1].id` หรือ `st.positions.LOGISTICS_CHIEF === milNpcs[2].id` เกิดการซ้ำตำแหน่งทันที
- `L5539` นำ `airbases[0].commanderId` มาใช้เป็น `airForce.commanderId` ซ้ำกับที่ถูกใช้ในหน่วยรบประจำฐานบิน (`UNIT_AFB_*_1/2`)
- ระบบปลดเกษียณ/เสียชีวิตของ NPC ไม่ได้ไล่กวาดและแต่งตั้งผู้บัญชาการทดแทนใน `world.airForces`, `world.navies`, `world.armies` และ `world.militaryUnits` อย่างสม่ำเสมอทุก Tick

**แนวทางแก้ไข (Fix Recommendation):**
- จัดสรรเสนาธิการกองทัพด้วยชุด `usedIds = new Set([ar.commanderId])` เพื่อให้ทั้ง 5 ตำแหน่งในแต่ละกองทัพเป็นคนละคนกัน และแยกผู้บัญชาการระดับเหล่าทัพ (`airForces`, `navies`) ออกจาก ผบ.หน่วยระดับกองพล (`militaryUnits`)
- เพิ่ม Vacancy Sweep ในรอบ `stepDay()` เพื่อตรวจและแต่งตั้งนายทหารคนใหม่ทันทีที่ผู้บัญชาการใน `positions`, `armies`, `militaryUnits`, `airForces`, `navies` หรือ `carriers` เสียชีวิตหรือเกษียณ
