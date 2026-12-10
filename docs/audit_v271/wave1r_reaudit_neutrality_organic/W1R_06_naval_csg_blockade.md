# รายงานการตรวจสอบซ้ำ Wave 1 Re-Audit (W1R-06): กองทัพเรือ กองเรือบรรทุกเครื่องบิน (CSG) และการปิดล้อมทางทะเล
**โปรเจกต์:** World 2026 v2.7.1 (`/working_dir/c_e0709140ac013b10/world2026_dev/`)  
**ผู้ตรวจสอบ:** Auditor W1R-06 (โหมดอ่านอย่างเดียว — ไม่มีการแก้ไขไฟล์ใน `world2026_dev/`)  
**ขอบเขตการตรวจซ้ำ:**
1. **100% Strict Neutrality:** การยกเว้นหรืออคติเฉพาะ `playerStateId` / `'TH'` / ประเทศพิเศษในระบบกองทัพเรือ, CSG, ช่องแคบ และการปิดล้อมทางทะเล
2. **100% Organic & Natural Emergence:** การลาดตระเวน/ปิดล้อมแบบสคริปต์, การเกิดเรือ/ความเสียหายแบบไม่สมจริง, และช่องแคบยุทธศาสตร์ที่หยุดนิ่งไม่เปลี่ยนตามพลวัตโลก
3. **Pure Observer Autonomy:** การตัดสินใจสั่งการกองเรือ, การส่ง CSG, การปิดล้อมทางทะเล และการตั้งผู้บัญชาการกองเรือให้ทำงานอัตโนมัติอย่างสมดุลสำหรับทุกรัฐ

> **หมายเหตุ:** รายงานนี้คัดกรองเฉพาะข้อค้นพบ **ใหม่** ที่ไม่ซ้ำกับ `W1-06-01` ถึง `W1-06-09` ในรายงาน Wave 1 เดิม

---

## สรุปภาพรวมผลการตรวจสอบ (Executive Summary)
- **P0 (Critical):** 0 รายการ (P0 ด้านกลไกหลักถูกรายงานใน `W1-06-01`, `W1-06-02` แล้ว)
- **P1 (High):** 5 รายการ (`W1R-06-01`, `W1R-06-02`, `W1R-06-03`, `W1R-06-04`, `W1R-06-06`)
- **P2 (Medium):** 3 รายการ (`W1R-06-05`, `W1R-06-07`, `W1R-06-08`)
- **P3 (Low):** 0 รายการ (ประเด็น UI Edit Center รวมอยู่ใน `W1R-06-01` แล้ว)

---

## รายละเอียดข้อค้นพบใหม่ (New Verified Findings)

### `W1R-06-01` — อคติเชิงโครงสร้างเฉพาะ `'TH'`, `'US'`, `'CN'` และรายชื่อ Hardcoded ในการสร้างกองเรือ เรือรบ CSG และอุตสาหกรรมต่อเรือ
**ระดับความรุนแรง:** P1  
**เสาหลักที่เกี่ยวข้อง:** 100% Strict Neutrality  
**ตำแหน่งโค้ด:**
- `ensureDeepEntityGraph` (`src/engine.js:5375-5376, 5406, 5435-5503`)
- `executeArbiterAction` (`src/engine.js:2400-2414`)
- `ensureStateDeepProfileV170` (`src/engine.js:8431`)
- `renderEditCenter` / `btnCreateNewCarrier` (`src/ui.js:4024-4046`)

**สาเหตุรากเหง้า (Root Cause):**
1. ใน `ensureDeepEntityGraph` (`src/engine.js:5435-5503`) มีเงื่อนไข `st.id === 'TH'` แยกต่างหาก มอบเรือรบชื่อเฉพาะ 4 ลำให้ไทย (`SHIP_TH_CHAKRI` พร้อม `F35C: 4` และ `MH60R_Seahawk: 8`, `SHIP_TH_BHUMIBOL`, `SHIP_TH_SIMILAN`, `SHIP_TH_CHANG`), ชื่อกองเรือ/ฐานทัพเรือ/กองทัพเรือเฉพาะ (`กองเรือยุทธการ ราชนาวีไทย`, `ฐานทัพเรือสัตหีบ / อ่าวไทย`, `กองทัพเรือไทย`), และกำหนดจำนวนเรือดำน้ำเป็น `st.id === 'TH' ? 1 : 2` (`L5499`) ขณะที่ประเทศมหาอำนาจทางเรืออื่นทั้งหมด (เช่น `JP`, `GB`, `FR`, `KR`, `RU`) กลับได้รับเพียงแม่แบบทั่วไป 3 ลำ (`FFG1`, `LHD1`, `AOE1`)
2. เรือคุ้มกัน `SHIP_${csg.id}_DDG1` (`L5375-5376`) และ `SHIP_${csg.id}_SSN1` (`L5406`) มีการตั้งชื่อเฉพาะให้แค่ `'CN'` และ `'US'` เท่านั้น
3. ใน `executeArbiterAction` (`L2400-2414`) กรณี `COMMISSION_NEW_CARRIER` มีการ Hardcode `carrierClass: state.id === 'US' ? 'CVN_Ford' : state.id === 'CN' ? 'CV_Fujian' : 'CV_QueenElizabeth'` และยัดชุดคุ้มกัน/เครื่องบินแบบสหรัฐฯ (`DDG_ArleighBurke: 2, SSN_Virginia: 1, AOE_SupplyOiler: 1`, `E2D_Hawkeye: 4`) ให้ทุกรัฐโดยไม่คำนึงถึงระดับเทคโนโลยีหรือสายอุปกรณ์ของรัฐนั้น
4. ใน `ensureStateDeepProfileV170` (`L8431`) ภาคอุตสาหกรรมต่อเรือ (`shipbuilding`) ให้โบนัส `+10` ตายตัวแก่รายชื่อ 12 ประเทศ (`['CN', 'KR', 'JP', 'US', 'IT', 'FR', 'GB', 'DE', 'ES', 'TH', 'ID', 'PH']`) ซึ่งรวม `'TH'` ไว้ด้วย ขณะที่ประเทศอื่นทั้งหมดถูกหัก `-6`
5. ใน `src/ui.js:4024-4046` ปุ่ม `btnCreateNewCarrier` ใน Edit Center มี Fallback ไปที่ `world.states.TH` และ Hardcode ชื่อเรือบรรทุกเครื่องบินที่สร้างใหม่ของ **ทุกรัฐ** เป็น `CSG ${st.shortName} Chakri-Vanguard #...` พร้อมชุดคุ้มกันแบบสหรัฐฯ

**แนวทางแก้ไข (Fix Recommendation):**
- ย้ายรายละเอียดชื่อเรือ/ชั้นเรือเริ่มต้นของทุกรัฐไปอยู่ใน `GEO_DATA` หรือตารางข้อมูลแบบ Data-Driven แทนการใช้ `if (st.id === 'TH')` หรือ `US/CN` ในเอนจิน
- คำนวณ `shipbuilding` และชุดคุ้มกัน/ชั้นเรือของ `COMMISSION_NEW_CARRIER` จากสถานะทางภูมิศาสตร์ (ติดทะเล/มีท่าเรือ), `techBranches.navalEngineering`, `gdpB`, และ `primaryCarrierFighter` ของรัฐนั้นโดยตรง
- ปรับ `btnCreateNewCarrier` ใน `src/ui.js` ให้ตั้งชื่อกลางจาก `st.shortName` และดึง `escorts`/`embarkedAircraft` ตามหลักนิยมของรัฐที่เลือก

---

### `W1R-06-02` — การยกเว้น `'US'` และ `'CN'` ในการจัดซื้ออาวุธอัตโนมัติ (ซึ่งผูกกับสถานะปิดล้อม) และการข้าม `playerStateId` เมื่อปิด `aiSandbox`
**ระดับความรุนแรง:** P1  
**เสาหลักที่เกี่ยวข้อง:** 100% Strict Neutrality & Pure Observer Autonomy  
**ตำแหน่งโค้ด:**
- `_origStepDayV110` (`src/engine.js:4295-4303`)
- `_origStepDay` (`src/engine.js:7806, 7825`)

**สาเหตุรากเหง้า (Root Cause):**
1. ใน `_origStepDayV110` (`L4295-4303`) เงื่อนไขการจัดซื้ออาวุธระหว่างประเทศอัตโนมัติเมื่อไม่ถูกปิดล้อมทางทะเล (`!sr.blockadedBy`) ระบุ `(st.id !== 'US' && st.id !== 'CN')` แบบตายตัว แทนที่จะพิจารณาจากความสามารถในการผลิตอาวุธในประเทศหรือระดับคลังอาวุธจริง (ซึ่งถ้าหากสหรัฐฯ หรือจีนเสียฐานอุตสาหกรรมในสงครามใหญ่ ระบบจะยังคงห้ามซื้ออาวุธอยู่ดี)
2. ใน `_origStepDay` (`L7825`) ลูป `runAutonomousStateAI(st, world)` ข้ามรัฐ `st.id === world.playerStateId` (ค่าเริ่มต้น `'TH'`) เมื่อ `!world.aiSandbox` แต่ `runCarrierPatrols(world, rng)` (`L7806`) กลับทำงานกับ CSG ของทุกรัฐโดยไม่ตรวจ `aiSandbox` ทำให้รัฐผู้เล่นถูกปิด AI การทูต/ยุทธศาสตร์ แต่กองเรือกลับยังขยับอัตโนมัติแบบไม่สอดคล้องกัน

**แนวทางแก้ไข (Fix Recommendation):**
- เปลี่ยนเงื่อนไข `st.id !== 'US' && st.id !== 'CN'` ในการจัดซื้ออาวุธเป็นเงื่อนไขเชิงระบบ (เช่น ตรวจสอบความเพียงพอของ `industrialSectors.militaryIndustry` และสถานะผู้ส่งออกอาวุธสุทธิ)
- ในโหมด Pure Observer ให้แน่ใจว่าไม่มีลูป AI ใดข้าม `playerStateId` โดยไม่จำเป็น หรือหากมีโหมด Manual ให้แยก Gate ให้สม่ำเสมอทั้ง AI รัฐและ AI กองเรือ

---

### `W1R-06-03` — ช่องแคบยุทธศาสตร์ (`world.chokepoints`) เป็นข้อมูลสถิต 100%: ไม่มีการเปลี่ยนสถานะปิด/เปิด ไม่โอนย้ายเมื่อเสียเมือง และไม่มีผลต่อการค้าหรือการปิดล้อม
**ระดับความรุนแรง:** P1  
**เสาหลักที่เกี่ยวข้อง:** 100% Organic & Natural Emergence  
**ตำแหน่งโค้ด:**
- `STRATEGIC_CHOKEPOINTS` (`src/engine.js:4651-4655, 8347-8350`)
- `ensureWorldEntityGraph` (`src/engine.js:4663-4665`)
- `absorbRebelState` (`src/engine.js:6587`)
- `renderDossier` (`src/ui.js:5805, 5846-5855`)

**สาเหตุรากเหง้า (Root Cause):**
- ระบบกำหนดช่องแคบยุทธศาสตร์ 8 แห่ง (`CHK_MALACCA`, `CHK_SUEZ`, `CHK_HORMUZ`, `CHK_BOSPHORUS`, `CHK_BAB_EL_MANDEB`, `CHK_GIBRALTAR`, `CHK_LUZON`, `CHK_CAPE_GOOD_HOPE`) พร้อม `status: 'Open'` และ `dailyTradeB`
- จากการตรวจสอบทั้ง `src/engine.js` และ `src/ui.js` พบว่า `world.chokepoints[id].status` **ไม่เคยถูกเปลี่ยนแปลงจาก `'Open'` เลย** ไม่มีกลไกปิดช่องแคบ (Chokepoint Closure / Contested) จากสงคราม, ขีปนาวุธชายฝั่ง หรือกองเรือ CSG
- ยิ่งไปกว่านั้น `dailyTradeB` เป็นเพียงตัวเลขประดับ UI (`src/ui.js:5854`) ไม่ได้เชื่อมโยงกับการคำนวณ GDP, การนำเข้าทรัพยากร (`oil`, `semiconductors`), หรือ `supplyChainHealth` และเมื่อเมืองท่าหลัก (`cityId`) ถูกยึดในสงครามปกติ `controllerStateId` ของช่องแคบก็ **ไม่เปลี่ยนตามเจ้าของเมือง** (ถูกอัปเดตเฉพาะใน `absorbRebelState` ที่ `L6587` เท่านั้น)

**แนวทางแก้ไข (Fix Recommendation):**
- ซิงก์ `chk.controllerStateId` กับ `world.cities[chk.cityId].stateId` ในทุกรอบการอัปเดตสงคราม/ยึดเมือง
- เพิ่มสถานะพลวัต (`Open`, `Contested`, `Blockaded/Closed`) ตามการปะทะทางเรือหรือการวางกำลัง CSG/กองกำลังในรัศมีช่องแคบ และเชื่อมผลกระทบจริงต่อ `dailyTradeB`, การค้าโลก และ `strategicResources` ของรัฐที่พึ่งพาเส้นทางนั้น

---

### `W1R-06-04` — `runCarrierPatrols` ใช้พฤติกรรมกึ่งสคริปต์: ยามสงบสุ่มเดินวนรอบจุดเดิม ยามสงครามมุ่งเป้า `wars[0]` เพียงเมืองเดียวโดยไม่ตรวจชายฝั่งหรือความพร้อมเรือ
**ระดับความรุนแรง:** P1  
**เสาหลักที่เกี่ยวข้อง:** 100% Organic & Natural Emergence  
**ตำแหน่งโค้ด:**
- `runCarrierPatrols` (`src/engine.js:7215-7244`)
- `_origStepDayV160` (`src/engine.js:7806`)

**สาเหตุรากเหง้า (Root Cause):**
- `runCarrierPatrols` ถูกเรียกทุก 6 วัน (`L7806`) โดย:
  1. **ยามสงบ (`wars.length === 0`):** ทุก 12 วันจะสุ่มพิกัด `targetX = stationX + rng.int(-26, 26)` และ `targetY = stationY + rng.int(-18, 18)` (`L7237-7242`) เป็นการขยับวนรอบจุดเกิดอย่างไร้จุดหมาย ไม่ได้ลาดตระเวนช่องแคบยุทธศาสตร์, เส้นทางขนส่ง หรือพื้นที่ตึงเครียด (`Hostile`)
  2. **ยามสงคราม (`wars.length > 0`):** เลือกเฉพาะสงครามแรก `wars[0]` (`L7224`) แล้วหาเมืองศัตรูที่ใกล้ที่สุดเพื่อไปจอดห่าง 70px พร้อมตั้งภารกิจ `'Blockade & Coastal Strike'` (`L7226-7235`) โดยไม่ตรวจว่าเมืองนั้นเป็นเมืองท่าติดทะเลหรือเมืองลึกเข้าไปในแผ่นดิน, ไม่ตรวจเชื้อเพลิง (`fleetFuel`), ไม่ตรวจความเสียหาย (`hullIntegrity`), และไม่พิจารณาภัยคุกคามจากกองเรือศัตรู

**แนวทางแก้ไข (Fix Recommendation):**
- แทนที่การสุ่มพิกัดยามสงบด้วยระบบประเมินภัยคุกคามและผลประโยชน์ทางทะเล (เช่น ส่งไปลาดตระเวนใกล้ช่องแคบที่รัฐพึ่งพา, แนวรบทางทะเล, หรือกลับฐานเมื่อ `hullIntegrity < 65` หรือ `daysOfSupply < 10`)
- ในยามสงคราม ให้ประเมินทุกสงครามที่รัฐเข้าร่วม คัดเลือกเฉพาะเมืองชายฝั่ง/ท่าเรือ หรือจุดสกัดกั้นทางทะเลที่เข้าถึงได้ทางน้ำจริง

---

### `W1R-06-05` — สมการพลังรบทางเรือ (`navalPower`) และความเสียหายเรือในสมรภูมิมองข้าม `world.ships` / `world.navies`
**ระดับความรุนแรง:** P2  
**เสาหลักที่เกี่ยวข้อง:** 100% Organic & Natural Emergence  
**ตำแหน่งโค้ด:**
- `calculateStateCombatPotential` (`src/engine.js:3685-3691`, ขยายผลที่ `L7443`, `L10127`)
- `generateBattleEvent` / การตัดสินสมรภูมิ (`src/engine.js:5633-5634, 5664, 5669, 5741`)
- `buildBattleDeepNarrative` (`src/engine.js:15553-15554, 15595, 15628`)

**สาเหตุรากเหง้า (Root Cause):**
1. ใน `calculateStateCombatPotential` (`L3685-3687`) ค่า `navalRaw` คำนวณจาก `m.carriers.length * 680 + m.eqTotals.carrierAircraft * 8.5` เท่านั้น ทำให้เรือฟริเกต เรือพิฆาต เรือดำน้ำ และเรือยกพลขึ้นบกทั้งหมดใน `world.ships` และ `world.navies[st.id].summaryCounts` มีน้ำหนักเป็น **0** (รัฐที่ไม่มี CSG จะมี `navalPower === 0` ตลอดกาล แม้จะมีเรือฟริเกตและเรือดำน้ำจำนวนมาก)
2. ในการจำลองสมรภูมิ (`L5664, L5669`) ระบบสุ่มตัวเลข `shipsDamagedA = csgB ? rng.int(0, 1) : 0` และ `shipsDamagedB = csgA ? rng.int(0, 2) : 0` เพื่อนำไปเขียนรายงานและสถิติ แต่ **ไม่ได้หักค่าความเสียหายจริง** กับ `hullIntegrity` ของ CSG หรือ `damage`/`readiness` ของเรือใน `world.ships` แต่อย่างใด อีกทั้งยังมีข้อความ `หมู่เรือตรวจการณ์ชายฝั่งสนับสนุน` (`L5741`) แม้จะเป็นการรบในสมรภูมิทางบกที่ห่างไกลทะเล

**แนวทางแก้ไข (Fix Recommendation):**
- รวมจำนวนและสมรรถนะของเรือผิวน้ำและเรือดำน้ำจาก `world.ships` / `world.navies` เข้าในสูตร `navalRaw`
- เชื่อม `shipsDamaged` ในสมรภูมิให้ไปลด `hullIntegrity` / `damage` ของเรือจริงใน `world.carriers` และ `world.ships` พร้อมตรวจเงื่อนไขสมรภูมิชายฝั่งก่อนใส่ข้อความสนับสนุนทางทะเล

---

### `W1R-06-06` — `CARRIER_ADMIRAL` ขาดอิสระทางยุทธการ: ไม่มีคำสั่งเดินเรือ ลาดตระเวน หรือปิดล้อมทางทะเลแบบตั้งใจ ทำให้การปิดล้อมเกิดจากระยะใกล้โดยบังเอิญ
**ระดับความรุนแรง:** P1  
**เสาหลักที่เกี่ยวข้อง:** Pure Observer Autonomy  
**ตำแหน่งโค้ด:**
- `evaluateNPCUnifiedMind` (`src/engine.js:2169-2189`)
- `_origStepDayV110` (`src/engine.js:4264-4274`)

**สาเหตุรากเหง้า (Root Cause):**
- ใน `evaluateNPCUnifiedMind` (`L2169-2189`) NPC ตำแหน่ง `CARRIER_ADMIRAL` ถูกจำกัดให้เสนอได้แค่ action เดียวคือ `LAUNCH_CARRIER_STRIKE` เมื่อมี `activeWar` และหยิบเป้าหมายแรก `enemyTargets[0]` แบบตายตัว — **ไม่มี** action สำหรับการสั่งเคลื่อนกองเรือ (`DEPLOY_CSG`), การลาดตระเวนช่องแคบ (`PATROL_CHOKEPOINT`), การปิดล้อมท่าเรือ/ชายฝั่ง (`ESTABLISH_BLOCKADE`), การคุ้มกันขบวนส่งกำลัง (`ESCORT_CONVOY`), หรือการถอนตัวกลับฐานเพื่อซ่อม/เติมเสบียง (`RETURN_TO_PORT`)
- ด้วยเหตุนี้ ระบบปิดล้อมทางทะเลใน `_origStepDayV110` (`L4264-4274`) จึงเป็นเพียงการเช็กระยะทางแบบ Passive (`dist <= csg.combatRadius * 1.35` แล้วหยิบ `enemyCarriers[0]`) ที่เกิดขึ้นโดยบังเอิญจากการที่ CSG อยู่ใกล้เมืองหลวง/ศูนย์กลางรัฐ ไม่ใช่คำสั่งปิดล้อมที่เกิดจากการตัดสินใจอัตโนมัติของแม่ทัพเรือหรือฝ่ายเสนาธิการ

**แนวทางแก้ไข (Fix Recommendation):**
- เพิ่มชุดการตัดสินใจทางทะเลให้ `CARRIER_ADMIRAL` ใน `evaluateNPCUnifiedMind` (เช่น `ESTABLISH_NAVAL_BLOCKADE`, `PATROL_CHOKEPOINT`, `REPOSITION_CSG`, `RETURN_FOR_REPLENISHMENT`) ตามบุคลิก, ความตึงเครียด, ภัยคุกคาม และความพร้อมของกองเรือ
- แยกสถานะการปิดล้อมออกจาก Passive Proximity Check ให้เกิดขึ้นเมื่อกองเรือได้รับภารกิจปิดล้อมและเดินทางถึงพื้นที่เป้าหมายทางทะเลจริง

---

### `W1R-06-07` — ปฏิบัติการ `naval_blockade` ใน `executeLogisticsInterdiction` และเป้าหมายสงคราม `'blockade'` ไม่ถูกใช้งานโดย AI และไม่เชื่อมกับกองเรือจริง
**ระดับความรุนแรง:** P2  
**เสาหลักที่เกี่ยวข้อง:** Pure Observer Autonomy & 100% Organic Emergence  
**ตำแหน่งโค้ด:**
- `executeLogisticsInterdiction` (`src/engine.js:9731-9757`, ผู้เรียกที่ `L11997`)
- `ensureWarMultiFrontsV200` (`src/engine.js:11588`)

**สาเหตุรากเหง้า (Root Cause):**
1. ฟังก์ชัน `executeLogisticsInterdiction` (`L9731-9757`) มีโหมด `'naval_blockade'` ที่ออกแบบมาเพื่อลดประสิทธิภาพสายส่งกำลังบำรุง (`logisticsInterdictionPct +16%`) และลดเชื้อเพลิง/กระสุนในค่ายศัตรู แต่จากการตรวจสอบผู้เรียกใช้งานทั้งไฟล์ พบว่าถูกเรียกอัตโนมัติเพียงจุดเดียวที่ `L11997` ด้วยโหมด `'sabotage'` — **ไม่มี AI รัฐหรือ `CARRIER_ADMIRAL` ใดเรียกใช้ `'naval_blockade'` เลย**
2. ใน `ensureWarMultiFrontsV200` (`L11588`) สงครามจะได้รับ `war.objectiveId = 'blockade'` เฉพาะเมื่อฝ่ายรุกมี `policy === 'Naval Expansion'` เท่านั้น โดยไม่ประเมินว่าคู่สงครามเป็นเกาะ/รัฐชายฝั่งหรือไม่ และเมื่อได้เป้าหมาย `'blockade'` แล้ว ก็ไม่มีกลไกสั่งการให้ CSG หรือกองเรือไปดำเนินยุทธการปิดล้อมตามเป้าหมายนั้น

**แนวทางแก้ไข (Fix Recommendation):**
- เปิดให้ AI ทางทหารและ `CARRIER_ADMIRAL` สามารถเลือกใช้ `executeLogisticsInterdiction(..., 'naval_blockade')` ได้เมื่อรัฐมีกำลังทางเรือ (`navalPower > 0` หรือมี CSG ใกล้ชายฝั่งศัตรู) และศัตรูไม่เป็นรัฐไม่มีทางออกทะเล
- เชื่อม `war.objectiveId === 'blockade'` เข้ากับการจัดสรรภารกิจให้ `world.carriers` และ `world.navies` เพื่อมุ่งปิดล้อมท่าเรือและช่องแคบของคู่สงครามจริง

---

### `W1R-06-08` — การแต่งตั้งผู้บังคับการ CSG ใหม่ผิดตำแหน่ง และการผูกสมรภูมิกับเฉพาะ CSG แรกของรัฐ
**ระดับความรุนแรง:** P2  
**เสาหลักที่เกี่ยวข้อง:** Pure Observer Autonomy  
**ตำแหน่งโค้ด:**
- `executeArbiterAction` (`src/engine.js:2412`)
- `generateBattleEvent` (`src/engine.js:5633-5634`)
- `buildBattleDeepNarrative` (`src/engine.js:15553-15554`)

**สาเหตุรากเหง้า (Root Cause):**
1. เมื่อ `COMMISSION_NEW_CARRIER` อนุมัติต่อเรือบรรทุกเครื่องบินลำใหม่ (`src/engine.js:2412`) ระบบตั้ง `commanderId: npc.id` ซึ่งเป็น NPC ผู้อนุมัติ (เช่น `HEAD_OF_STATE` หรือ `SUPREME_COMMANDER`) ทำให้ประมุขของรัฐกลายเป็นผู้บัญชาการกองเรือ CSG แทนที่จะแต่งตั้งหรือเลื่อนยศนายทหารเรือ (`CARRIER_ADMIRAL`) มารับผิดชอบ
2. ในการสร้างสมรภูมิ (`L5633-5634`) และการสร้างคำบรรยาย (`L15553-15554`) ระบบใช้ `.find((c) => c.stateId === stA.id)` เพื่อดึง CSG มาประกอบสมรภูมิ ทำให้รัฐที่มีหลายกองเรือ (เช่น `US`, `CN`) ถูกอ้างอิงเฉพาะ CSG ลำแรกในอ็อบเจกต์เสมอ โดยไม่คำนึงว่า CSG ลำใดอยู่ใกล้สมรภูมิหรือปฏิบัติการอยู่ในเขตนั้นจริง

**แนวทางแก้ไข (Fix Recommendation):**
- เมื่อต่อ CSG ลำใหม่สำเร็จ ให้สร้างหรือสรรหา NPC ตำแหน่ง `CARRIER_ADMIRAL` ที่ว่าง/เหมาะสมมาเป็น `commanderId` (และเชื่อมกลับไปยัง `world.ships` ของกองเรือนั้น)
- ในสมรภูมิ ให้เลือก CSG ที่อยู่ใกล้พิกัดสมรภูมิที่สุดและอยู่ในระยะปฏิบัติการจริงแทนการหยิบ `.find(...)` ตัวแรก
