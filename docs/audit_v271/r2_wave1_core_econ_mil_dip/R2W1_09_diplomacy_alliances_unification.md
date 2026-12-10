# รายงานการตรวจสอบเชิงลึกรอบที่ 2 (Pass-2 Deep Forensic Re-Audit) — R2W1-09: Diplomacy, Relations, Treaties, Alliances, Summits & Unification

**ผู้ตรวจสอบ:** Auditor R2W1-09  
**เป้าหมาย:** World 2026 v2.7.1 (`/working_dir/c_e0709140ac013b10/world2026_dev/`) — ตรวจสอบแบบ READ-ONLY  
**วันที่ตรวจสอบ:** 2026-12-10  
**ขอบเขตการตรวจสอบรอบที่ 2 (Pass-2 Deep Forensic):**
- การทดสอบด้วย Node.js เชิงประจักษ์ (720-day Soak Audit + Targeted Proof Harness) บนระบบสมมาตรความสัมพันธ์ทวิภาคี (`rel[A][B]` vs `rel[B][A]`), ความขัดแย้งระหว่างสนธิสัญญา/สงคราม/คว่ำบาตร, ลูปการขยายตัวของพันธมิตรแบบมาตรา 5 (Article-5 Cascade), ตรรกะการโหวตและต่อรองใน Summit, การรับรองทางการทูตของรัฐแยกตัว (Breakaway States), ความทรงจำทางการทูตและการเสื่อมค่าของการทรยศหักหลัง (AI Diplomatic Memory & Betrayal Decay), และช่องโหว่ความเป็นกลาง/สคริปต์แฝง

**หมายเหตุความซ้ำซ้อน:** ข้อค้นพบทั้ง 9 รายการด้านล่างเป็น **ข้อค้นพบใหม่ทั้งหมด (100% NEW)** ที่ผ่านการคัดกรองเทียบกับรายงาน `W1_09_diplomacy_alliances_unification.md` (`W1-09-01` ถึง `W1-09-08`) และ `W1R_09_diplomacy_alliances_unification.md` (`W1R-09-01` ถึง `W1R-09-10`) แล้ว ไม่ซ้ำซ้อนกับรายการเดิม

---

## สรุปภาพรวมข้อค้นพบใหม่ตามระดับความรุนแรง

| ระดับความรุนแรง | จำนวน | รหัสข้อค้นพบ |
| --- | :---: | --- |
| **P0 (Critical)** | 3 | `R2W1-09-01`, `R2W1-09-02`, `R2W1-09-03` |
| **P1 (High)** | 5 | `R2W1-09-04`, `R2W1-09-05`, `R2W1-09-06`, `R2W1-09-07`, `R2W1-09-08` |
| **P2 (Medium)** | 1 | `R2W1-09-09` |
| **P3 (Low)** | 0 | — |
| **รวมทั้งหมด** | **9** | `R2W1-09-01` – `R2W1-09-09` |

---

## รายละเอียดข้อค้นพบใหม่เชิงนิติวิทยาศาสตร์ (NEW Verified Findings)

### `R2W1-09-01` — ช่องโหว่ Article-5 / Alliance War Cascade: กลุ่มเศรษฐกิจลากสมาชิกเข้าสงคราม, พันธมิตรป้องกันร่วมถูกดึงไปรุกราน, พันธมิตรร่วมรบทั้งสองฝั่ง และ War-Cap 6 สงครามทิ้ง Chronicle ลวง

**ระดับความรุนแรง:** P0  
**ตำแหน่งที่พบ:**
- `src/engine.js:7494–7503` (`alliesOf`)
- `src/engine.js:7514–7537` (`aiDeclareWar`)
- `src/engine.js:20695` (`setDiplomaticStatus` — v2.3.0 wrapper)
- `src/engine.js:7067`, `24139`, `25784` (จุดประกาศสงครามที่ข้าม `aiDeclareWar`)

**หลักฐานการทดสอบด้วย Node.js:**
```text
Non-military blocs in world.alliances (11 blocs):
  ALLIANCE_INDO_GULF(ECONOMIC_TRADE, 5m)
  ALLIANCE_ASEAN(ECONOMIC_TRADE, 8m)
  ALLIANCE_SCO_EURASIA(STRATEGIC_TECH, 7m)
  ALLIANCE_INDO_PACIFIC_QUAD(STRATEGIC_TECH, 7m)
  ALLIANCE_EU_SINGLE_MARKET(SUPRANATIONAL_UNION, 15m)
  ALLIANCE_BRICS_PLUS(ECONOMIC_TRADE, 10m)
  ALLIANCE_AFRICAN_UNION(ECONOMIC_TRADE, 8m)
  ALLIANCE_AMERICAS_TRADE(ECONOMIC_TRADE, 7m)
  + 3 RESISTANCE_COALITION blocs

7th War Silent Cap Drop:
  Active wars=6; 7th war (EG vs ET): return=undefined, relBefore=Peace, relAfter=Peace, warsNow=6
```

**สาเหตุรากเหง้า (Root Cause):**
1. **`alliesOf` (`src/engine.js:7494–7503`) ไม่กรองประเภทกลุ่มพันธมิตร (`category` / `type`):** ฟังก์ชันรวบรวมสมาชิกจาก **ทุกกลุ่ม** ใน `world.alliances` รวมถึงกลุ่มเศรษฐกิจและภูมิภาคอย่าง `BRICS+`, `ASEAN`, `EU_SINGLE_MARKET`, `AFRICAN_UNION`, `AMERICAS_TRADE` ส่งผลให้เมื่อสมาชิก 1 รายทำสงคราม สมาชิกกลุ่มเศรษฐกิจที่ไม่ใช่พันธมิตรทางทหารมีโอกาส 45% ที่จะประกาศสงครามตามทันที
2. **Article-5 ทำงานย้อนศรกับฝ่ายรุกรานและเกิด Dual-Sided Ally Self-War (`src/engine.js:7522–7535`):** `aiDeclareWar` วนลูป `alliesOf(world, A.id)` (ฝ่ายผู้รุกราน) ด้วยโอกาส 45% เท่ากับ `alliesOf(world, B.id)` (ฝ่ายผู้ถูกรุกราน) ทำให้สนธิสัญญาป้องกันร่วมถูกใช้เป็นเครื่องมือรุกรานอัตโนมัติ และหากรัฐ `al` อยู่ร่วมพันธมิตรกับทั้ง `A` และ `B` (เช่น สมาชิก NATO หรือ BRICS+ เดียวกัน) รัฐ `al` จะถูกสุ่มประกาศสงครามใส่ `B` ที่บรรทัด `7525` แล้วถูกสุ่มประกาศสงครามใส่ `A` ซ้ำที่บรรทัด `7532` ในติ๊กเดียวกัน
3. **War-Cap 6 สงครามล้มเหลวแบบเงียบและสร้างสถิติ/Chronicle ลวง (`src/engine.js:7517–7535` vs `20695`):** เมื่อสงครามโลกครบ 6 สงคราม `setDiplomaticStatus` (v2.3.0 บรรทัด `20695`) จะ `return undefined` โดยไม่สร้างสงครามและไม่เปลี่ยนสถานะความสัมพันธ์ แต่ `aiDeclareWar` ไม่ตรวจสอบผลลัพธ์ จึงยังคงบวก `world.yearStats.warsStarted++`, `world.totalAIWars++`, ตั้งค่า `A.warPlan` และลงบันทึก `logEvent` หลอกผู้เล่นว่าประกาศสงครามและพันธมิตรยกทัพเข้าร่วมแล้วทั้งที่สถานะจริงยังเป็น `Peace`
4. **ความไม่สมมาตรของช่องทางประกาศสงคราม:** การประกาศสงครามจากรัฐบริวาร (`7067`), การลอบสังหาร (`24139`) และความแค้นตระกูล (`25784`) เรียก `setDiplomaticStatus(..., 'War')` โดยตรงข้าม `aiDeclareWar` ทำให้กลไกป้องกันร่วมมาตรา 5 ไม่ทำงานเลยในสงครามเหล่านี้

**แนวทางแก้ไข (Fix Recommendation):**
- แยกฟังก์ชัน `militaryDefenseAlliesOf(world, id, enemyId)` ที่กรองเฉพาะ `category === 'MILITARY_DEFENSE'` หรือ `RESISTANCE_COALITION` (ที่ตรง `targetHegemonId === enemyId`) และความสัมพันธ์ทวิภาคี `'Alliance'`
- จำกัดการเรียกพันธมิตรมาตรา 5 ไว้เฉพาะฝ่ายผู้ถูกรุกราน (`defender`) หรือบังคับให้ฝ่ายรุกรานต้องผ่านการคำนวณผลประโยชน์ที่เข้มงวดกว่า และกันรัฐที่อยู่ร่วมกลุ่มกับทั้งสองฝ่ายไม่ให้ประกาศสงครามพร้อมกันสองด้าน
- ให้ `setDiplomaticStatus` คืน `{ ok, blocked, reason }` อย่างสม่ำเสมอ และตรวจผลลัพธ์ก่อนบวกสถิติ/ตั้ง `warPlan`/ลง Chronicle ใน `aiDeclareWar`

---

### `R2W1-09-02` — Coalition Theater Command สมัครพันธมิตรรบพร้อมกัน 2 ฝั่งในสงครามเดียว, ปั๊มพลังรบแนวรบแบบทวีคูณเมื่อเรียกซ้ำ และเสกกำลังพล/รถถัง/SAM จากความว่างเปล่า

**ระดับความรุนแรง:** P0  
**ตำแหน่งที่พบ:**
- `src/engine.js:13831–13858` (`getAlliedCoalitionPartnersForWarV210`)
- `src/engine.js:13860–13975` (`createOrUpdateCoalitionTheaterCommandV210`)
- `src/engine.js:14020–14084` (`dispatchCoalitionExpeditionaryForceV210`)

**หลักฐานการทดสอบด้วย Node.js:**
```text
DE vs FR (both NATO members) War:
  attackerCoalition(7), defenderCoalition(6)
  States fighting on BOTH sides simultaneously (5): [ 'US', 'GB', 'IT', 'PL', 'ES' ]

Repeated dispatchCoalitionExpeditionaryForceV210('US', 'FR', war.id, 'troops_brigade'):
  Front[0] defenderPower inflation: 4679 -> 5498 -> 5909 -> 6253 (cumulative stacking!)
  Thin-air troops: US camp before=28000 after=28000 (delta=0);
                   GR camp before=17500 after=24000 (delta=+6500)
```

**สาเหตุรากเหง้า (Root Cause):**
1. **รบพร้อมกัน 2 ฝั่งในสงครามเดียวกัน (`13831–13876`):** `createOrUpdateCoalitionTheaterCommandV210` เรียก `getAlliedCoalitionPartnersForWarV210` ทั้งฝั่ง `attacker` และ `defender` โดยไม่ตรวจสอบว่ารัฐสมาชิกมีพันธะกับคู่ศึกอีกฝั่งหรือไม่ เมื่อรัฐในกลุ่มป้องกันร่วมเดียวกันปะทะกัน (เช่น `DE` vs `FR` ใน NATO) 5 ชาติมหาอำนาจ (`US`, `GB`, `IT`, `PL`, `ES`) ถูกบรรจุเข้าทั้ง `attackerCoalitionCommand.participatingStates` และ `defenderCoalitionCommand.participatingStates` พร้อมกัน
2. **การปั๊มพลังรบแนวรบสะสมไม่รู้จบ (`13964–13971`):** ทุกครั้งที่เรียก `createOrUpdateCoalitionTheaterCommandV210` โค้ดจะคำนวณ `allyBonusA` / `allyBonusD` แล้ว **บวกทับลงบนค่า `fr.attackerPower` / `fr.defenderPower` เดิม** โดยไม่รีเซ็ตจากค่าฐาน (`basePower`) ขณะที่ฟังก์ชันนี้ถูกเรียกซ้ำทุกครั้งที่มีสงครามใหม่ (`14869`) และถูกเรียก **2 ครั้งต่อการส่งกำลัง 1 ครั้ง** ใน `dispatchCoalitionExpeditionaryForceV210` (`14060` และ `14082`) ส่งผลให้พลังรบแนวรบเฟ้อพุ่งไม่หยุด (`4679 -> 5498 -> 5909 -> 6253`)
3. **เสกทหาร อาวุธ และเสบียงจากอากาศ (`14033–14057`):** `dispatchCoalitionExpeditionaryForceV210` เพิ่มกำลังพล `+6,500` นาย, รถถัง `+28` คัน, กระสุน/เชื้อเพลิง `+900`, และระบบ `SAM +12` แท่นเข้าค่ายของผู้รับ โดย **ไม่หักทรัพยากรหรือกำลังพลใด ๆ ออกจากค่ายของรัฐผู้ส่ง (`ally`)** เลย

**แนวทางแก้ไข (Fix Recommendation):**
- กำหนดกฎความสอดคล้องของฝ่ายใน `createOrUpdateCoalitionTheaterCommandV210`: รัฐที่สามเลือกเข้าได้เพียงฝั่งเดียว (ฝั่งที่ความสัมพันธ์/พันธะป้องกันสูงกว่า หรือวางตัวเป็นกลางเมื่อทั้งคู่เป็นพันธมิตร) และห้ามดึงกลุ่มป้องกันร่วมเข้าฝั่ง `attacker` โดยอัตโนมัติ
- เก็บ `fr.baseAttackerPower` / `fr.baseDefenderPower` แล้วคำนวณ `fr.attackerPower = base + allyBonus` แบบ idempotent แทนการบวกสะสม
- หักกำลังพล รถถัง เสบียง และ SAM จากค่าย/คลังของรัฐผู้ส่ง (`ally`) ตามจริงใน `dispatchCoalitionExpeditionaryForceV210` (และปฏิเสธหากผู้ส่งมีไม่พอ)

---

### `R2W1-09-03` — `setDiplomaticStatus` v2.3.0 เปิด `allowTruceBreak = true` อัตโนมัติเมื่อมีสนธิสัญญา V230 ทำลายระบบล็อกพักรบ `truceUntil` และทิ้งสนธิสัญญาเป็น `ACTIVE` ระหว่างทำสงคราม

**ระดับความรุนแรง:** P0  
**ตำแหน่งที่พบ:**
- `src/engine.js:20694–20733` (`setDiplomaticStatus` — v2.3.0 wrapper)
- `src/engine.js:7766–7771` (`setDiplomaticStatus` — v1.6.0 truce lock)
- `src/engine.js:17916–17961` (`runTreatyMonthlyCycleV230`)

**หลักฐานการทดสอบด้วย Node.js:**
```text
With truceUntil ONLY (180 days):
  US->CN setDiplomaticStatus('War') -> blocked! status=Hostile, wars=0

With truceUntil (180 days) + ACTIVE CEASEFIRE + ACTIVE SECURITY_PACT:
  US->CN setDiplomaticStatus('War') -> BYPASSED TRUCE LOCK! status=War, wars=1
  Treaty 1 (CEASEFIRE) immediately after war:     status=ACTIVE, _pendingBreachBy=US
  Treaty 2 (SECURITY_PACT) immediately after war: status=ACTIVE, _pendingBreachBy=undefined
```

**สาเหตุรากเหง้า (Root Cause):**
1. **สนธิสัญญาหยุดยิงทำลายล็อกพักรบของตัวเอง (`20697–20706`):** เมื่อ `setDiplomaticStatus(world, a, b, 'War')` ถูกเรียก หากตรวจพบสนธิสัญญา V230 ที่ยัง `ACTIVE` อยู่ระหว่าง `a` กับ `b` (เช่น `CEASEFIRE`, `PEACE_TREATY`, `TRADE_ACCORD` หรือ `SECURITY_PACT`) โค้ดบรรทัด `20704` จะตั้ง `world.allowTruceBreak = true` ทันที ส่งผลให้การมี `CEASEFIRE` หรือ `PEACE_TREATY` กลับกลายเป็น **กุญแจผีปลดล็อก `truceUntil`** ที่ตัวเองเพิ่งตั้งไว้ให้ประกาศสงครามทะลุผ่านได้ทันที
2. **ใช้ `.find()` จับเฉพาะสนธิสัญญาแรกและไม่เปลี่ยนเป็น `BROKEN` ทันที (`20698–20703`):** หากสองรัฐมีสนธิสัญญามากกว่า 1 ฉบับ (เช่น `CEASEFIRE` + `SECURITY_PACT` + `TRADE_ACCORD`) จะมีเพียงฉบับแรกเท่านั้นที่ได้ `_pendingBreachBy = a` และทุกฉบับยังคงค้างสถานะ `ACTIVE` ต่อไปอีกนานสูงสุด 29 วันจนกว่า `runTreatyMonthlyCycleV230` จะรัน
3. **ไม่ยุบพันธมิตรที่สร้างจาก `SECURITY_PACT` เมื่อฉีกสัญญา (`17937–17941`):** เมื่อ `runTreatyMonthlyCycleV230` เปลี่ยน `SECURITY_PACT` เป็น `BROKEN` โค้ดเพียงหัก `al.cohesion -= 6` แต่ไม่เคยลบพันธมิตร `ALLIANCE_AI_*` ที่ `SECURITY_PACT` สร้างขึ้นที่บรรทัด `17362`

**แนวทางแก้ไข (Fix Recommendation):**
- ห้ามตั้ง `world.allowTruceBreak = true` อัตโนมัติใน `setDiplomaticStatus` เว้นแต่ผู้เรียกส่งแฟล็ก `opts.explicitTruceBreak === true` อย่างเจาะจง
- เมื่อเกิดสงครามระหว่าง `a` และ `b` ให้เปลี่ยนสถานะสนธิสัญญาที่ `ACTIVE`/`EXTENDED` **ทุกฉบับ** ระหว่าง `a`–`b` เป็น `BROKEN` ทันที (ไม่ต้องรอครบรอบ 30 วัน) พร้อมบันทึก `breachBy = a` และยุบ/ถอดสมาชิกออกจากพันธมิตร `SECURITY_PACT` ที่เกี่ยวข้อง

---

### `R2W1-09-04` — บั๊ก Evasion-Hub ใช้ `||` แทน `&&` และไม่กรองพันธมิตร ทำ NATO/EU/ASEAN/QUAD คว่ำบาตรกันเอง 29 คู่ + ยกเลิกมาตรการฝ่ายเดียวลบล้างมาตรการตอบโต้ของอีกฝ่าย

**ระดับความรุนแรง:** P1  
**ตำแหน่งที่พบ:**
- `src/engine.js:18674–18701`, `18723` (`runTradeWarMonthlyCycleV230`)
- `src/engine.js:18295–18313` (`triggerAlliesAndCondemnationOnMeasureV230`)
- `src/engine.js:18453–18488` (`liftMeasuresBetweenV230`)
- `src/engine.js:18326–18440` (`imposeTradeMeasureV230`)

**หลักฐานการทดสอบด้วย Node.js:**
```text
720-Day Soak Audit (seed=202611717, aiSandbox=true):
  activeMeasures=82, allianceMembersSanctioned=29 pairs!
  Samples: ALLIANCE_NATO: GB->US (L1), DE->US (L1), US->TR (L1), ES->DE (L1), NL->DE (L1)
           ALLIANCE_INDO_PACIFIC_QUAD: US->IN (L2)
           ALLIANCE_ASEAN: TH->MM (L1)
           ALLIANCE_BRICS_PLUS: CN->IN (L1), ET->EG (L1)

Two-way Unilateral Lift Proof:
  Before US unilaterally lifts: ["CN->US:L3", "US->CN:L2"]
  After liftMeasuresBetweenV230(w, 'US', 'CN', 'LIFT'): []  (CN's L3 measure wiped without CN consent!)
```

**สาเหตุรากเหง้า (Root Cause):**
1. **ตรรกะคัดเลือก Evasion Hub ผิดพลาด (`18675–18680`):** คอมเมนต์บรรทัด `18672` ระบุว่าต้องเป็นรัฐเป็นกลางที่มีการค้ากับทั้งสองฝ่าย (`>= 0.2 to both`) แต่โค้ดจริงเขียน `(getTradeExposureV230(world, s, imp) >= 0.12 || getTradeExposureV230(world, s, tgt) >= 0.12)` โดยใช้ตัวดำเนินการ `||` (OR) และ **ไม่กรองพันธมิตรของ `imp` ออก** ส่งผลให้พันธมิตรใกล้ชิดอย่าง `GB`, `DE`, `TR` ถูกสุ่มเป็นเมืองท่าหลบเลี่ยงคว่ำบาตรของศัตรู `US` แล้วโดน `US` ลงโทษ `SECONDARY` (`18701`) จากนั้นพันธมิตรเหล่านั้นตอบโต้กลับด้วย `RETALIATION` (`18659`) จนเกิดการคว่ำบาตรกันเองภายใน NATO/EU/QUAD/ASEAN/BRICS+ ถึง 29 คู่ใน 2 ปี
2. **หัก Cohesion พันธมิตรซ้ำซ้อนและพันธมิตรตัวเองตอบโต้ (`18295–18313`):** ใน `triggerAlliesAndCondemnationOnMeasureV230` สมาชิกพันธมิตรของ `imp` ทุกคนที่ไม่ร่วมคว่ำบาตรจะหัก `al.cohesion -= 4` ทันที (ทำให้กลุ่มขนาดใหญ่อย่าง NATO สูญเสีย cohesion มหาศาลในติ๊กเดียว) และบรรทัด `18303–18313` เลือก `tgtFriends` ที่ `score >= 65` มาตอบโต้ `imp` โดยไม่กรองว่า `friendSt` เป็นพันธมิตรร่วมกลุ่มกับ `imp` หรือไม่
3. **การถอนมาตรการฝ่ายเดียวไปลบมาตรการของอีกฝ่ายด้วย (`18460–18462` vs `18723`):** เมื่อ `imp` ตัดสินใจผ่อนปรน/ยกเลิกมาตรการของตัวเองเพราะต้นทุนเกิน 3% (`18723`) ฟังก์ชัน `liftMeasuresBetweenV230` กลับกรองแบบสองทิศทาง (`(imposer===A && target===B) || (imposer===B && target===A)`) ทำให้มาตรการตอบโต้ของ `tgt` ถูกลบทิ้งไปด้วยโดยฝ่าย `tgt` ไม่ได้ยินยอม
4. **ความขัดแย้งระหว่างคว่ำบาตรกับสนธิสัญญาการค้า/ความมั่นคง (`18326–18440`):** `imposeTradeMeasureV230` ไม่ตรวจสอบและไม่ยกเลิกสนธิสัญญา `TRADE_ACCORD`, `SANCTION_RELIEF` หรือ `SECURITY_PACT` ที่ยัง `ACTIVE` อยู่ระหว่าง `imp` และ `tgt`

**แนวทางแก้ไข (Fix Recommendation):**
- แก้เงื่อนไข Evasion Hub ที่ `18678` เป็น `&&` (ต้องมีการค้ากับทั้งสองฝ่าย), กรองพันธมิตรของ `imp` ออก, และจำกัดการหัก cohesion ใน `triggerAlliesAndCondemnationOnMeasureV230` ให้อยู่ในเพดานต่อเหตุการณ์ (เช่น สูงสุด `-6` ต่อกลุ่ม)
- เพิ่มพารามิเตอร์ `oneWay = false` ให้ `liftMeasuresBetweenV230` เพื่อให้การถอนมาตรการฝ่ายเดียวที่ `18723` ลบเฉพาะ `m.imposerId === imp.id && m.targetId === tgt.id`
- เมื่อประกาศมาตรการระดับ `>= 3` ให้ตรวจสอบและเปลี่ยนสถานะสนธิสัญญา `TRADE_ACCORD` / `SANCTION_RELIEF` / `SECURITY_PACT` ที่ขัดแย้งเป็น `BROKEN`

---

### `R2W1-09-05` — ระบบความทรงจำทางการทูตและการทรยศหักหลังเป็น Dead Stat: `trustV230`, `historicalGrievance` และ `breachBy` ไม่มีผลต่อ AI เลย + ปัญหา Split-Brain ระหว่าง `trust` กับ `diplomaticTrust`

**ระดับความรุนแรง:** P1  
**ตำแหน่งที่พบ:**
- `src/engine.js:16791`, `16863`, `16875`, `17935` (`trustV230`)
- `src/engine.js:9162`, `11708` (`historicalGrievance`)
- `src/engine.js:17521`, `17927` (`tr.breachBy`)
- `src/engine.js:16921–16980` (`willingnessV230`, `clauseCostV230`)
- `src/engine.js:11404–11432`, `11930–11936` (`diplomaticTrust` vs `trust`)

**หลักฐานการทดสอบด้วย Node.js:**
```text
Codebase-wide grep across 41,565 lines of src/engine.js:
  - trustV230: NEVER read by willingnessV230, clauseCostV230, startSummitV230,
    executeDiplomaticAction20, evaluateStateAllianceCalculusV210, warDesire, or runAutonomousStateAI.
    (Only read in Chronicle narrative strings + 0.1x weight in pickHostV230!)
  - historicalGrievance: ONLY 2 write lines (9162, 11708); 0 reads, 0 updates, 0 decay!
  - tr.breachBy: ONLY 1 write line (17927); 0 reads anywhere in engine.js!

720-Day Soak + Action Proof (trust vs diplomaticTrust split-brain):
  After military_exercise + secret_agreement:
    US->GB: trust=84, diplomaticTrust=74
    GB->US: trust=84, diplomaticTrust=84
  Soak @ Day 720: diplomaticTrust asymmetric in 12 state pairs (e.g. TH->ME:75 vs ME->TH:81)
```

**สาเหตุรากเหง้า (Root Cause):**
1. **`trustV230` แทบจะเป็นตัวเลขประดับ UI:** แม้การฉีกสนธิสัญญาจะหัก `breakerSt.trustV230 -= 25` (`17935`) และการลอบสังหารจะหัก `-15` (`24131`) แต่ไม่มีสูตรการตัดสินใจของ AI ใด ๆ ในระบบการทูต พันธมิตร หรือ Summit ที่อ่านค่า `trustV230` (ยกเว้นน้ำหนัก `0.1x` ตอนเลือกเมืองเจ้าภาพจัดประชุมใน `pickHostV230`) ส่งผลให้รัฐที่ฉีกสนธิสัญญาสันติภาพซ้ำซากจน `trustV230 === 0` ยังคงเปิดโต๊ะเจรจาและได้รับการยอมรับเงื่อนไขด้วยโอกาสเท่ากับรัฐที่ `trustV230 === 100` และไม่มีกลไกเสื่อม/ฟื้นฟูความน่าเชื่อถือตามกาลเวลา (Betrayal Decay)
2. **`historicalGrievance` และ `tr.breachBy` เป็นข้อมูลตาย (Write-Only):** `historicalGrievance` ถูกกำหนดค่าเริ่มต้นครั้งเดียวในวันแรกแล้วไม่เคยถูกอ่านหรืออัปเดตเมื่อเกิดสงคราม การยึดเมือง หรือการหักหลัง ส่วน `tr.breachBy` ถูกบันทึกเมื่อฉีกสัญญาแต่ไม่เคยถูกนำไปตรวจสอบความจำทวิภาคีเลย
3. **ความสับสนของสองตัวแปร `trust` กับ `diplomaticTrust` (`11932`):** ใน `executeDiplomaticAction20` บรรทัด `11932` เขียน `rev.diplomaticTrust = rel.trust;` โดยลืมอัปเดต `rel.diplomaticTrust` ทำให้สองฝั่งมีค่าไม่เท่ากัน ขณะที่ระบบข่าวกรอง (`11404`, `11431`) แก้เฉพาะ `diplomaticTrust` โดยไม่ซิงก์ `trust`

**แนวทางแก้ไข (Fix Recommendation):**
- นำ `other.trustV230`, ประวัติ `breachBy` ระหว่างคู่รัฐ และ `historicalGrievance` เข้าไปเป็นตัวแปรใน `willingnessV230`, `clauseCostV230`, `evaluateStateAllianceCalculusV210` และเงื่อนไขการรับเข้าพันธมิตร/การทำ `SECURITY_PACT`
- เพิ่มรอบอัปเดตรายเดือน/รายปีให้ `historicalGrievance` เพิ่มขึ้นเมื่อเกิดสงคราม/ยึดเมือง/ฉีกสัญญา และค่อย ๆ เสื่อมลดลง (decay) ตามระยะเวลาสันติภาพ พร้อมฟื้นฟู `trustV230` อย่างช้า ๆ เมื่อรักษาสัญญาครบกำหนด
- รวม `diplomaticTrust` และ `trust` ให้เป็นแหล่งความจริงเดียว (Single Source of Truth) และซิงก์ทั้งสองทิศทางเสมอ

---

### `R2W1-09-06` — ช่องโหว่การทูตและการรับรองรัฐแยกตัว (Breakaway States): ขาดฟิลด์ Diplomacy 2.0 ทั้งหมด, ได้สถานะ `Peace (58)` ทันที, ไม่มีบทลงโทษกับรัฐแม่, จำกัด 12 รัฐตามลำดับคีย์ และ Chronicle นับจำนวนผิด

**ระดับความรุนแรง:** P1  
**ตำแหน่งที่พบ:**
- `src/engine.js:3558–3566` (`triggerNPCFoundNewState`)
- `src/engine.js:27388–27421` (`recordThirdStateRecognitionsV250`)
- `src/engine.js:27565–27604` (`executeClusterIndependenceV250`)

**หลักฐานการทดสอบด้วย Node.js:**
```text
Founding breakaway state ST_885 from FR:
  relWithUS = {"status":"Peace","score":58}
  (trust=undefined, tier20=undefined, borderTension=undefined, historicalGrievance=undefined)

Third-state recognitions (recordThirdStateRecognitionsV250 with sponsorId='US'):
  added = 2 (US, RU)
  US->FR relation score: before=74 -> after=74 (delta=0! Zero diplomatic fallout with parent FR!)
  ns.recognisedBy = undefined (stored only on mov.recognisedBy, invisible to diplomacy/summits)
```

**สาเหตุรากเหง้า (Root Cause):**
1. **รัฐเกิดใหม่ไม่มีฟิลด์ Diplomacy 2.0 (`3558–3566`):** `triggerNPCFoundNewState` สร้างความสัมพันธ์แบบ bare object `{ status: 'Peace', score: 58 }` กับทุกรัฐในโลก และเนื่องจาก `world._dipIntelV200Ready === true` อยู่แล้ว `ensureDiplomacyAndIntelV200` จึงไม่เคยเติมฟิลด์ทั้ง 9 มิติ (`trust`, `tier20`, `borderTension` ฯลฯ) ให้รัฐเกิดใหม่
2. **ได้รับการปฏิบัติเสมือนรัฐปกติทันทีโดยไม่ต้องรับรอง (`3562–3563`):** รัฐแยกตัวได้สถานะ `'Peace'` และคะแนน `58` กับทุกประเทศตั้งแต่ติ๊กแรกที่ประกาศเอกราช แม้ยังไม่มีชาติใดรับรอง และข้อมูล `recognisedBy` ถูกเก็บไว้บน `mov.recognisedBy` เท่านั้น ไม่ได้บันทึกลงบน `newState` ทำให้ระบบพันธมิตร/Summit/การค้าไม่รับรู้สถานะการรับรองเลย
3. **การรับรองรัฐแยกตัวไม่มีผลกระทบต่อความสัมพันธ์กับรัฐแม่ (`27394–27411`):** เมื่อรัฐที่สาม (รวมถึงพันธมิตร NATO ของรัฐแม่อย่าง `US` ต่อ `FR`) รับรองรัฐแยกตัว ระบบไม่หักคะแนนความสัมพันธ์หรือเพิ่ม `borderTension` ระหว่างรัฐผู้รับรองกับ `parentState` เลย
4. **ความลำเอียงตามลำดับคีย์และการนับจำนวนผิดพลาด (`27390`, `27396`, `27417`):** `recordThirdStateRecognitionsV250` สร้างตัวแปร `rng` ที่บรรทัด `27390` แต่ไม่เคยใช้งาน และตัดจบที่ `mov.recognisedBy.length >= 12` ตามลำดับ `Object.values(world.states)` (ซึ่งทำให้รัฐต้นตารางอย่าง `TH`, `US`, `CN`, `RU` ได้สิทธิ์รับรองก่อนเสมอ) อีกทั้งข้อความ Chronicle บรรทัด `27417` เขียนว่า `รัฐบาล ${firstRec.name} และอีก ${added.length} ประเทศ` (Off-by-one: ควรเป็น `added.length - 1` หรือแยกข้อความเมื่อ `added.length === 1`)

**แนวทางแก้ไข (Fix Recommendation):**
- เรียกตัวช่วยสร้างฟิลด์ Diplomacy 2.0 เฉพาะรัฐเกิดใหม่หลัง `triggerNPCFoundNewState` และเก็บ `newState.recognisedBy = []` ไว้บนอ็อบเจกต์รัฐ (เริ่มต้นด้วยสถานะความสัมพันธ์ที่เป็นกลาง/ตึงเครียดกับรัฐที่ยังไม่รับรอง)
- เมื่อรัฐที่สามประกาศรับรองรัฐแยกตัว (กรณีไม่ใช่เอกราชจากการเจรจาสันติภาพ `isNegotiatedPeace`) ให้หักความสัมพันธ์กับ `parentState` (เช่น `-15` ถึง `-25` และเพิ่ม `historicalGrievance`) และห้ามพันธมิตรใกล้ชิดของ `parentState` รับรองโดยไม่มีเหตุขัดแย้ง
- เรียงลำดับผู้สมัครรับรองตามคะแนนแรงจูงใจทางภูมิรัฐศาสตร์ (แทนลำดับคีย์ใน `world.states`) และแก้ข้อความ Off-by-one ที่บรรทัด `27417`

---

### `R2W1-09-07` — ตรรกะการโหวตและต่อรองใน Summit บกพร่อง: `highMandate` อนุมัติเงื่อนไขสุดโต่ง 100%, โหวต Counter-Offer กับตัวเอง, เพิ่มข้อเสนอในรอบสุดท้ายทำให้ Deadlock เทียม และไม่มีตัวกันสนธิสัญญาซ้ำซ้อน

**ระดับความรุนแรง:** P1  
**ตำแหน่งที่พบ:**
- `src/engine.js:17672`, `17715–17771`, `17790–17835` (`stepActiveSummitsV230`)
- `src/engine.js:17151–17187` (`startSummitV230`)
- `src/engine.js:17448–17457` (`applyTreatyEffectsV230`)

**หลักฐานการทดสอบด้วย Node.js:**
```text
High-Mandate Rubber-Stamp Proof (US vs CN with aggression=15, warExhaustion=95):
  Injected absurd clause: REPARATIONS $50,000B over 12 months (cost >> 100)
  Result: status=ACCEPTED, talkStage=SIGNED, outcome=SIGNED!

Duplicate Active Treaty Proof:
  Existing ACTIVE SECURITY_PACT (US-GB) in world.summitV230.treaties
  startSummitV230(w, 'US', 'GB', 'SECURITY_PACT') -> ok=true, talkId=SUMMIT_1
```

**สาเหตุรากเหง้า (Root Cause):**
1. **`highMandate` ข้ามการคำนวณต้นทุนเงื่อนไขทั้งหมด (`17672`, `17721`, `17834`):** เมื่อ `wA >= 68 && wB >= 68` หรือผู้นำสองฝั่งมี `aggression <= 20` เงื่อนไข `if (acceptScore >= 50 || highMandate)` จะอนุมัติ **ทุกเงื่อนไขโดยไม่สน `clauseCostV230`** (แม้เป็นค่าปฏิกรรมสงคราม `$50,000B` หรือการยกเมืองหลายแห่ง) และบังคับ `signProb = 1.0`
2. **การต่อรองสวนกลับ (Counter-Offer) ให้ฝ่ายเดิมโหวตข้อเสนอของตัวเอง (`17717–17737`):** เมื่อ `acceptorSt` ปฏิเสธเงื่อนไขเดิมและลดตัวเลขลง 25% (`cl.status = 'COUNTER'`) ในรอบถัดไปโค้ดยังคำนวณ `const acceptorSt = cl.proposer === stA.id ? stB : stA;` ทำให้ **`acceptorSt` เป็นคนโหวตยอมรับส่วนลดที่ตัวเองเพิ่งหั่นเอง** โดยที่ `proposer` ไม่เคยได้โหวตเห็นชอบต่อข้อเสนอสวนกลับเลย
3. **การเพิ่มข้อเสนอในรอบสุดท้ายทำให้เกิด `Clause Deadlock` เทียม (`17744–17799`):** ในรอบสุดท้าย (`talk.round === talk.maxRounds`) บรรทัด `17744–17771` ยังมีโอกาส 45% ที่จะ `push` เงื่อนไขใหม่สถานะ `'PROPOSED'` เข้าไป **หลังจากผ่านลูปประเมินเงื่อนไขไปแล้ว** แล้วบรรทัด `17790–17798` ตรวจเงื่อนไขจบการประชุมทันที (`halfOk = acceptedCount >= Math.ceil(talk.clauses.length * 0.5)`) ทำให้เงื่อนไขที่ยังไม่ถูกโหวตไปถ่วงตัวหารจนการประชุมล่มแบบไม่เป็นธรรม
4. **ไม่ตรวจสอบสนธิสัญญาที่ `ACTIVE` อยู่แล้ว (`17151–17187`):** `startSummitV230` ตรวจซ้ำเฉพาะ `world.summitV230.talks` แต่ไม่ตรวจ `world.summitV230.treaties` ทำให้คู่รัฐสามารถเซ็น `SECURITY_PACT` หรือ `TRADE_ACCORD` ซ้อนทับกันได้เรื่อย ๆ (พร้อมรับโบนัส `gdpB * 1.003` ซ้ำซ้อน)
5. **`TROOP_WITHDRAWAL` ลบกำลังพลถาวรทุกค่ายทั่วโลก (`17448–17457`):** เงื่อนไขถอนกำลังชายแดนไปหั่น `cp.troops` ของ **ทุกค่ายทหาร** ของทั้งสองรัฐทิ้งถาวร 20%–50% แม้เป็นค่ายที่ประจำการอยู่แนวรบอื่นคนละทวีป

**แนวทางแก้ไข (Fix Recommendation):**
- เปลี่ยน `highMandate` ให้เป็นเพียงโบนัสคะแนน (เช่น `+12` ใน `acceptScore`) แทนการลัดวงจร `|| highMandate` เพื่อยังต้องเคารพ `clauseCostV230`
- เมื่อ `cl.status === 'COUNTER'` ให้สลับผู้ประเมินในรอบถัดไปเป็น `cl.proposer` (หรือบันทึก `cl.lastCounterBy` เพื่อให้อีกฝ่ายเป็นผู้โหวต)
- อนุญาตให้เพิ่มเงื่อนไขใหม่ (`17744`) เฉพาะเมื่อ `talk.round < talk.maxRounds` เท่านั้น
- เพิ่มการตรวจ `world.summitV230.treaties` ใน `startSummitV230` เพื่อป้องกันการเซ็นสนธิสัญญาประเภทเดียวกันซ้ำซ้อน และจำกัด `TROOP_WITHDRAWAL` ให้กระทบเฉพาะค่ายแนวหน้าของสงครามนั้น (หรือเปลี่ยนเป็นลดความพร้อมรบชั่วคราวแทนการลบกำลังพลถาวร)

---

### `R2W1-09-08` — ความไม่สมมาตรของความสัมพันธ์ทวิภาคีและการล้างฟิลด์ Diplomacy 2.0 เพิ่มเติม (นอกเหนือจาก W1-09-02 / W1-09-04): `militaryCoop`/`intelSharing`/`tradeVolumeB`/`secretPact`, จุดล้างฟิลด์ Exile/Vassal และจุดแก้ `score` กว่า 20 จุดที่ไม่ซิงก์ `tier20`

**ระดับความรุนแรง:** P1  
**ตำแหน่งที่พบ:**
- `src/engine.js:11866`, `11878`, `11892`, `11922–11923`, `11930–11936` (`executeDiplomaticAction20`)
- `src/engine.js:6691–6692` (Exile/Annexation), `6741–6747` (`restoreExiledState`), `6987–6988` (`applyVassalization`)
- `src/engine.js:17351–17352`, `17482–17483`, `17553–17556`, `17946–17947`, `17967–17970`, `17981–17982`, `18085–18097`, `19321–19322`, `20107–20108`, `20370–20375`, `25776–25779`, `27407–27408`, `28022–28025`, `28991–28994`, `29009–29010`, `34756–34759` (จุดแก้ `score` ที่ไม่เรียก `syncDiplomaticTierV200`)

**หลักฐานการทดสอบด้วย Node.js:**
```text
After executeDiplomaticAction20(w, 'US', 'GB', 'military_exercise') + 'secret_agreement':
  US->GB: militaryCoop=68, intelSharing=38, secretPact=true,      trust=84, diplomaticTrust=74
  GB->US: militaryCoop=58, intelSharing=20, secretPact=undefined, trust=84, diplomaticTrust=84

720-Day Soak Audit @ Day 720:
  asymByField: { diplomaticTrust: 12, trust: 32, borderTension: 32, militaryCoop: 5, tier20: 19 }
  Samples: TH->MY militaryCoop=58 vs MY->TH=68; TH->IQ tier20=partner vs IQ->TH=friendly
```

**สาเหตุรากเหง้า (Root Cause):**
1. **การ Mirror ไม่ครบใน `executeDiplomaticAction20` (`11929–11936`):** แม้จะมีบล็อก Mirror ทวิภาคี แต่ลืมคัดลอกฟิลด์ `militaryCoop`, `intelSharing`, `tradeVolumeB` และ `secretPact` ไปยัง `rev` ทำให้การซ้อมรบร่วม ข้อตกลงลับ และการแบ่งปันข่าวกรองมีผลเพียงฝั่งเดียว
2. **จุดล้างฟิลด์ Diplomacy 2.0 อีก 3 แห่งนอกจาก `setDiplomaticStatus`:** การลี้ภัย/ผนวกดินแดน (`6691–6692`), การฟื้นฟูรัฐลี้ภัย (`6741–6747`) และ `applyVassalization` (`6987–6988`) ล้วนเขียนทับอ็อบเจกต์ความสัมพันธ์ด้วย `{ status, score }` เปล่า ๆ ทำลายฟิลด์ Diplomacy 2.0 ทั้ง 9 มิติทั้งหมด
3. **จุดแก้ `score` กว่า 20 แห่งข้าม `syncDiplomaticTierV200`:** ระบบ Summit, State Visit, Trade War, Refugee, Legislation, Feud, Terrorism และ Election Interference แก้ `relations[x].score` โดยตรงโดยไม่เรียก `syncDiplomaticTierV200` ทำให้ `tier20` และ `status` หลุดจาก `score` จริงในระยะยาว (พบ `tier20` ไม่สมมาตรถึง 19 คู่ใน 720 วัน)

**แนวทางแก้ไข (Fix Recommendation):**
- เพิ่ม `rev.militaryCoop = rel.militaryCoop`, `rev.intelSharing = rel.intelSharing`, `rev.tradeVolumeB = rel.tradeVolumeB`, `rev.secretPact = rel.secretPact` และซิงก์ `rel.diplomaticTrust = rev.diplomaticTrust = rel.trust` ใน `executeDiplomaticAction20`
- แทนที่การสร้าง `{ status, score }` ทับที่บรรทัด `6691`, `6741`, `6746`, `6987` ด้วย `Object.assign` พร้อม `syncDiplomaticTierV200`
- รวมจุดแก้ไข `relations[x].score` ทั้ง 20+ จุดให้ผ่านฟังก์ชันกลาง `adjustBilateralRelation(world, aId, bId, deltaObj)` ที่อัปเดตทั้งสองฝั่งและเรียก `syncDiplomaticTierV200` ทุกครั้ง

---

### `R2W1-09-09` — รอยรั่วความเป็นกลางและสคริปต์ภูมิรัฐศาสตร์แฝง: แนวร่วมต้าน `RU`/`CN`/`IR` ถูก Hardcode ตั้งแต่ Day 0, ค่า Fallback `'Thailand'`/`'TH'` และ Redirect `'EU' -> 'DE'`

**ระดับความรุนแรง:** P2  
**ตำแหน่งที่พบ:**
- `src/engine.js:14237–14270` (`ensureLivingAlliancesAndResistanceV210`)
- `src/engine.js:3481` (`triggerNPCFoundNewState`)
- `src/engine.js:9920` (`runDynamicEventsCycleV170`)
- `src/engine.js:14881–14883` (`resolveEntity`)
- `src/engine.js:9172` (`ensureDeepDiplomacyAndBlocsV170`)

**หลักฐานการทดสอบด้วย Node.js:**
```text
Day-0 pre-seeded RESISTANCE_COALITION blocs (before any war or aggression):
  ALLIANCE_RESIST_EAST_EUROPE(target=RU, members=UA,PL,FI,SE,RO,CZ)
  ALLIANCE_RESIST_FIRST_ISLAND(target=CN, members=TW,PH,VN,JP,KR)
  ALLIANCE_RESIST_MESOPOTAMIA_SHIELD(target=IR, members=IL,SA,AE,ME,EG)

resolveEntity(w, 'state:EU') -> { id: 'DE', ... }  (world.states.EU exists: false)
```

**สาเหตุรากเหง้า (Root Cause):**
1. **สคริปต์แนวร่วมต้านมหาอำนาจ 3 กลุ่มตั้งแต่ Day 0 (`14237–14270`):** แทนที่จะปล่อยให้ `RESISTANCE_COALITION` ก่อตัวแบบ Organic เมื่อมีรัฐใดก่อสงครามหรือขยายอำนาจจริง เอนจินกลับ Hardcode กลุ่มต่อต้าน `RU`, `CN` และ `IR` ไว้ล่วงหน้าตั้งแต่วันที่ 0 (รวมถึงจับ `IL` และ `SA`/`EG` มารวมกันเป็นแนวร่วมต้าน `IR` แบบสคริปต์) ซึ่งเมื่อรวมกับ `R2W1-09-01` และ `R2W1-09-02` จะทำให้ 3 ประเทศนี้ถูกรุมจากแนวร่วมอัตโนมัติทันทีที่เกิดความขัดแย้งใด ๆ
2. **ค่า Fallback ลำเอียงภูมิภาค/ประเทศ (`3481`, `9920`, `14881`):** `triggerNPCFoundNewState` ตั้งค่าเริ่มต้น `region: parentState ? parentState.region : 'Thailand'`, `runDynamicEventsCycleV170` ใช้ `const fallbackStateId = validStateIds[0] || 'TH'`, `resolveEntity` แปลง `state:EU` ไปเป็น `state:DE` แบบเงียบ ๆ, และ `ensureDeepDiplomacyAndBlocsV170` (`9172`) ยังคงมีชื่อสมาชิกผี `'EU'` ค้างอยู่ในเทมเพลต `ALLIANCE_NATO`

**แนวทางแก้ไข (Fix Recommendation):**
- ถอดการ Hardcode `ALLIANCE_RESIST_*` ทั้ง 3 กลุ่มออกจาก Day-0 seed (หรือแปลงเป็นกรอบความร่วมมือภูมิภาคทั่วไปที่ไม่ติด `targetHegemonId`) และให้ `RESISTANCE_COALITION` ก่อตัวแบบ Organic เฉพาะเมื่อเกิดการรุกรานหรือระดับภัยคุกคามสูงจริงเท่านั้น
- เปลี่ยน fallback `'Thailand'`/`'TH'` เป็นค่ากลาง (`'Global'` / `null`) ลบ `'EU'` ออกจาก `ALLIANCE_NATO` ที่บรรทัด `9172` และจัดการ `state:EU` ใน `resolveEntity` ให้ชี้ไปที่อ็อบเจกต์องค์กร `ALLIANCE_EU_SINGLE_MARKET` หรือคืน `null` แทนการแอบชี้ไปที่ `DE`
