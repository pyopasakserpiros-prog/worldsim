# รายงานการตรวจสอบเชิงลึก (Forensic Audit): Live Domino Chain 5 — God-Sandbox Player Edits → Autonomous AI Reaction (180+ Days)

- **ผู้ตรวจสอบ:** Auditor W4-05
- **เป้าหมาย:** World 2026 `v2.7.1` (`/working_dir/c_e0709140ac013b10/world2026_dev/`)
- **ขอบเขต:** ตรวจสอบจุดแก้ไขฝั่ง God-Sandbox ทั้งหมด (`applyPlayerEditCascade`, `createCustomCity`, `setDiplomaticStatus`, `promoteNPC`, `handleNPCSuccession`, และ Edit Hub ใน `src/ui.js`) ด้วยการจำลอง Headless Node.js ต่อเนื่อง 180+ วัน เพื่อพิสูจน์ว่าโลก AI (รัฐ, ตลาด, พันธมิตร, แนวรบ, ธนาคารกลาง, NPC) ตอบสนองต่อความจริงที่ผู้เล่นแก้ไขอย่างเป็นธรรมชาติ หรือถูกระบบประจำรอบเขียนทับ/ทิ้งแคชค้าง/ขาด Cascade

---

## สรุปผลการทดสอบเชิงประจักษ์ (Measured Telemetry Summary)

| จุดแก้ไข (Entry Point) | ผลทันทีหลังแก้ไข | ผลหลังจำลอง 180 วัน | สถานะ |
| :--- | :--- | :--- | :--- |
| `promoteNPC` + `applyPlayerEditCascade('npc')` | `dualHeadOfState: true`, `st.positions.HEAD_OF_STATE` ยังชี้คนเดิม (`NPC_1001`) | `st.positions.HEAD_OF_STATE` ยังคงค้างเป็น `NPC_1001` | **P0 (Broken Sync)** |
| `handleNPCSuccession(..., 'dismissed')` | `successorId === oldCmdId` (`NPC_1084`), แต่งตั้งคนเดิมกลับทันที | คนที่ถูกปลดยังคงดำรงตำแหน่งเดิมต่อ | **P0 (Silent No-Op)** |
| `applyPlayerEditCascade('politics')` (`policy`, `stability`, `approval`, `factions`) | ค่าถูกตั้งตามผู้เล่น (`Expansionist`, `25%`, `20%`, `88`) | ถูกเขียนทับเป็น `Defensive`, `70.2%`, `86.4%`, `63` | **P1 (Silent Revert)** |
| `st.playerEdited = true` บน `militaryLoyalty` / `economicPressure` | ถูกล็อกค่าไว้ (`30`, `28`) | แม้ประกาศสงครามวันที่ 30 (`warExhaustion = 21`) ค่าก็ยังแข็งทื่อไม่ขยับ | **P1 (Frozen Domino)** |
| Edit Hub Toggle Alliance Members (`NATO` ลบ `US`) | `US` ถูกลบออกจาก `nato.members` | หลัง 180 วัน `US` ถูกดึงกลับเข้า `NATO` อัตโนมัติ (`natoHasUSNow: true`) | **P1 (Silent Revert)** |
| Edit City / Camp / Equipment + `st.logisticsDirty = true` | `getStateSummaryMetrics` & `calculateStateCombatPotential` คืนค่าเก่า | ค้างนานสูงสุด 6 วัน (`_summaryCache`) / 20 วัน (`_powerCache`) | **P1 (Stale Cache)** |
| `setDiplomaticStatus` (`Peace` กลางสงคราม / `War` เกินโควตา 6) | `warsCount: 0` แต่ `battles: 4`, `theaters: 2`, `fieldArmies: 2` ค้าง / War ที่ 7 ถูกบล็อกเงียบ | `battles: 4` และ `theaters: 2` ยังค้างเป็นซากหลัง 180 วัน | **P1 (Orphaned State & Silent Cap)** |
| `applyPlayerEditCascade('economy'/'military')` & Regime Edit | คืน `{ ok: true, logMsg: '' }` โดยไม่ทำอะไร / ทิ้ง `democracyState` ค้างใน `Military_Junta` | ค่า NaN = 0, แต่โครงสร้างระบอบขัดแย้งกัน | **P2 (Missing Cascade)** |
| `createCustomCity` + `injectMegaStockpileIntoNode` + `centralBank` (`gdpB` Edit) | `debtToGdp` ตอบสนองต่อ `gdpB` (62.5% → 8.9%), เชื้อเพลิงถูกกระจาย (8,067 → 2,500) | เมืองใหม่เติบโต (`economy` 90 → 93.4), กองเรือ custom ออกลาดตระเวนจริง | **Pass (มีข้อสังเกต P2)** |

---

## รายการข้อค้นพบ (Verified Findings)

### `W4-05-01` — `promoteNPC` และ Edit Hub NPC Promotion สร้างตำแหน่งซ้ำซ้อน (Dual Head of State) และไม่ซิงก์ `st.positions`

**ระดับความรุนแรง:** P0

- **ฟังก์ชันและตำแหน่งโค้ด:**
  - `promoteNPC` (`src/engine.js:2583–2597`)
  - `renderEditNPCs` (`src/ui.js:4350–4362`)
  - `applyPlayerEditCascade` (`src/engine.js:12340–12373`)
- **หลักฐานการวัดผล (Node.js Telemetry):**
  - ก่อนแก้ไข (`TH`): `oldHeadId = 'NPC_1001'` (`HEAD_OF_STATE`), `targetNpc = 'NPC_1002'` (`DEFENSE_MINISTER`), `st.positions.HEAD_OF_STATE = 'NPC_1001'`.
  - หลังเรียก `Engine.promoteNPC(w, targetNpc, 'HEAD_OF_STATE', targetNpc.assignedNodeId)` ตามด้วย `Engine.applyPlayerEditCascade(w, 'npc', targetNpc.id, ...)`:
    - `targetNpc.positionId === 'HEAD_OF_STATE'` และ `oldHead.positionId === 'HEAD_OF_STATE'` (`dualHeadOfState: true`)
    - `st.positions.HEAD_OF_STATE` ยังคงเป็น `'NPC_1001'` ทั้งทันทีหลังแก้ไขและหลังจำลองต่อเนื่อง **180 วัน** (`nanCount: 0`)
- **สาเหตุรากเหง้า (Root Cause):**
  - `promoteNPC` ปรับเฉพาะฟิลด์บนตัว `npc` (`positionId`, `positionTitle`, `stage`, `tier`, `authority`, `prestige`) แต่ไม่ได้เรียก `unassignNPCFromPosts(world, npc)` เพื่อถอดจากตำแหน่งเดิม, ไม่ได้ปลด/ลดตำแหน่งผู้ครองตำแหน่งคนก่อน, และไม่อัปเดต `st.positions[newPosId] = npc.id` (รวมถึง `city.governorId`, `camp.commanderId`, `csg.commanderId`)
- **ผลกระทบแบบโดมิโน (Domino Impact):**
  - ระบบ AI การเมือง การทูต สงคราม และเครือข่ายอำนาจทั้งหมดอ่านผู้นำจาก `st.positions.HEAD_OF_STATE` / `SUPREME_COMMANDER` ดังนั้น AI ทั้งโลกจะยังคงเชื่อฟังผู้นำคนเก่าต่อไป แม้ผู้เล่นจะเลื่อนตำแหน่ง NPC คนใหม่ขึ้นมาแล้วก็ตาม

- **แนวทางแก้ไข (Fix Recommendation):**
  - ใน `promoteNPC` (หรือเมื่อเรียกจาก Edit Hub / `applyPlayerEditCascade`) หาก `st.positions[newPosId]` มีผู้ครองตำแหน่งอยู่แล้ว ให้ถอดผู้ครองตำแหน่งเดิมออกก่อน (`unassignNPCFromPosts` หรือย้ายเป็น `SENIOR_OFFICIAL`), เรียก `unassignNPCFromPosts(world, npc)` สำหรับตำแหน่งเก่าของ `npc`, แล้วกำหนด `st.positions[newPosId] = npc.id` พร้อมอัปเดต `governorId`/`commanderId` บนโหนดเป้าหมายและเรียก `analyzeStatePowerNetwork(world, st.id)`

---

### `W4-05-02` — `handleNPCSuccession` โหมด `'dismissed'` แต่งตั้งคนเดิมที่เพิ่งถูกปลดกลับเข้ารับตำแหน่งทันที

**ระดับความรุนแรง:** P0

- **ฟังก์ชันและตำแหน่งโค้ด:**
  - `handleNPCSuccession` (`src/engine.js:10924–10979`)
  - `renderEditNPCs` (`src/ui.js:4367–4370`)
- **หลักฐานการวัดผล (Node.js Telemetry):**
  - ทดสอบปลด `SUPREME_COMMANDER` ของรัสเซีย (`NPC_1084`) ด้วย `Engine.handleNPCSuccession(w, cmd, 'dismissed', 'Edit Hub dismiss')`:
    - ผลลัพธ์: `{ oldCmdId: 'NPC_1084', successorId: 'NPC_1084', samePerson: true, newPosInState: 'NPC_1084' }`
- **สาเหตุรากเหง้า (Root Cause):**
  - ใน `handleNPCSuccession` (`src/engine.js:10937–10948`) กรณี `causeType === 'arrested'` หรือ `'exiled'` มีการตั้ง `npc.retired = true` แต่กรณี `'dismissed'` ไม่ได้ตั้ง `npc.retired = true` และไม่ได้ส่ง `excludeIds` เข้าไปใน `selectBestCandidateForRole(world, st.id, oldPosId, oldNodeId)` (`src/engine.js:10953`) เนื่องจากผู้ดำรงตำแหน่งเดิมมักมี `competence`/`meritScore` สูงสุด ระบบจึงเลือกตัวเดิมกลับมาสืบทอดตำแหน่งของตัวเองทันที
- **ผลกระทบแบบโดมิโน (Domino Impact):**
  - ปุ่ม "ปลด" (Dismiss) ใน Edit Hub กลายเป็นการทำงานหลอก (Silent No-Op) สำหรับตำแหน่งระดับสูง ผู้นำ/ผู้บัญชาการคนเดิมยังคุมกองทัพและสงครามต่อเหมือนไม่มีอะไรเกิดขึ้น แต่ Chronicle บันทึกว่ามีการสืบทอดตำแหน่งแล้ว
- **แนวทางแก้ไข (Fix Recommendation):**
  - เพิ่มพารามิเตอร์ `excludeNpcId` ใน `selectBestCandidateForRole` หรือกรอง `c.id !== npc.id` ออกเมื่อเลือกผู้สืบทอดใน `handleNPCSuccession`

---

### `W4-05-03` — การซิงก์นโยบายพรรครัฐบาล V260 และ `runEconomyCycle` เขียนทับ `st.policy`, `st.stability`, `st.approval`, และ `factions` ที่ผู้เล่นแก้ไข

**ระดับความรุนแรง:** P1

- **ฟังก์ชันและตำแหน่งโค้ด:**
  - `applyRulingPartyPolicyEffectsForStateV260` (`src/engine.js:33929–33986`)
  - `runEconomyCycle` (`src/engine.js:7690–7703`)
  - `renderEditStatesAndPolicies` (`src/ui.js:4484–4501`)
- **หลักฐานการวัดผล (Node.js Telemetry):**
  - แก้ไขรัฐ `TH` ผ่าน Edit Hub + `applyPlayerEditCascade('politics', 'TH', ...)`: ตั้ง `st.policy = 'Expansionist'`, `st.stability = 25`, `st.approval = 20`, `st.factions[0].power = 88`.
  - หลังจำลอง 180 วัน (โดยมีสงคราม `TH–MM` เกิดขึ้นในวันที่ 30):
    - `st.policy` ถูกเขียนทับกลับเป็น `'Defensive'`
    - `st.stability` ไต่กลับเป็น `70.2`
    - `st.approval` พุ่งกลับเป็น `86.4`
    - `st.factions[0].power` ลดลงเหลือ `63`
- **สาเหตุรากเหง้า (Root Cause):**
  - `applyRulingPartyPolicyEffectsForStateV260` (`src/engine.js:33970–33985`) เขียนทับ `st.policy` จาก `rulingParty.archetype` โดยไม่มีการตรวจสอบ `st.playerEdited` หรือ `st.playerEditedPolicy`
  - `runEconomyCycle` (`src/engine.js:7698–7700`) ดึง `st.stability` และ `st.approval` ขึ้นเข้าหา `88`/`85` ในทุกช่วงปลอดสงครามโดยไม่คำนึงถึง `st.playerEdited`
- **ผลกระทบแบบโดมิโน (Domino Impact):**
  - ผู้เล่นตั้งใจเปลี่ยนประเทศสันติภาพให้เป็นสายรุกราน (`Expansionist`) หรือทำประเทศให้ไร้เสถียรภาพ (`25%`) เพื่อดูวิกฤตการเมือง/รัฐประหาร แต่ระบบประจำรอบแอบรีเซ็ตค่าเหล่านั้นกลับสู่สมดุลเดิมก่อนที่โดมิโนวิกฤตจะทำงานครบวงจร
- **แนวทางแก้ไข (Fix Recommendation):**
  - ใน `applyPlayerEditCascade` ให้ตั้งธง `st.playerEditedPolicy = true` (หรือเช็ก `st.playerEdited`) เมื่อผู้เล่นเปลี่ยน `policy` เอง และให้ `applyRulingPartyPolicyEffectsForStateV260` ข้ามการเขียนทับ `st.policy` เว้นแต่จะเกิดการเปลี่ยนพรรครัฐบาลใหม่จริง (`rulingChanged`)

---

### `W4-05-04` — ธง `st.playerEdited = true` แช่แข็ง `militaryLoyalty`, `economicPressure`, และ `oppositionPressure` ถาวร ปิดกั้นโดมิโนสงครามในอนาคต

**ระดับความรุนแรง:** P1

- **ฟังก์ชันและตำแหน่งโค้ด:**
  - `stepDay` Political Simulation 2.0 Sync (`src/engine.js:12697–12716`, เฉพาะบรรทัด `12704–12709`)
  - `applyPlayerEditCascade` (`src/engine.js:12377`)
- **หลักฐานการวัดผล (Node.js Telemetry):**
  - ตั้งค่า `TH` ผ่าน `applyPlayerEditCascade('politics', 'TH', { militaryLoyalty: 30 })` แล้วปล่อยให้เข้าสู่สงคราม `TH–MM` ในวันที่ 30
  - หลัง 180 วัน แม้ `warExhaustion` จะพุ่งจาก `0` เป็น `21` และคลัง/เงินเฟ้อเปลี่ยน (`cbInflation` 1.8% → 4.6%) แต่ `st.militaryLoyalty` ยังคงค้างอยู่ที่ `30` และ `st.economicPressure` ยังคงค้างอยู่ที่ `28` ไม่เปลี่ยนแปลงเลยแม้แต่ 0.1
- **สาเหตุรากเหง้า (Root Cause):**
  - บรรทัด `12704` ใช้เงื่อนไข `if (!st.playerEdited)` ครอบการอัปเดต `economicPressure`, `oppositionPressure`, `militaryLoyalty`, และ `coalitionStability` ทั้งหมดแบบถาวร ไม่มีวันหมดอายุและไม่มีการคำนวณแบบ delta
- **ผลกระทบแบบโดมิโน (Domino Impact):**
  - รัฐใดก็ตามที่ผู้เล่นเคยแก้ไขการเมืองใน Edit Hub แม้เพียงครั้งเดียว จะสูญเสียการตอบสนองของความภักดีกองทัพและแรงกดดันเศรษฐกิจต่อสงคราม/วิกฤตในอนาคตตลอดไป
- **แนวทางแก้ไข (Fix Recommendation):**
  - แทนที่ `if (!st.playerEdited)` แบบถาวร ด้วยการเก็บ `st.playerEditedUntilTick = world.tick + 60` หรือปรับค่าแบบ incremental delta จากผลของ `warExhaustion` และ `economicPressure`

---

### `W4-05-05` — การเพิ่ม/ลบสมาชิกพันธมิตรใน Edit Hub ถูก `ensureLivingAlliancesAndResistanceV210` เขียนทับกลับ

**ระดับความรุนแรง:** P1

- **ฟังก์ชันและตำแหน่งโค้ด:**
  - `renderEditWarsAndAlliances` (`src/ui.js:4621–4633`)
  - `ensureLivingAlliancesAndResistanceV210` (`src/engine.js:14164–14412`, เฉพาะบรรทัด `14399–14410`)
- **หลักฐานการวัดผล (Node.js Telemetry):**
  - จำลองการกดปุ่มถอด `US` ออกจาก `NATO` (`nato.members = nato.members.filter(m => m !== 'US')`):
    - ทันทีหลังแก้: `nato.members.includes('US') === false`
    - หลังจำลอง 180 วัน: `natoHasUSNow === true` (`US` ถูกใส่กลับเข้า `NATO` โดยอัตโนมัติ)
- **สาเหตุรากเหง้า (Root Cause):**
  - `src/ui.js:4621–4633` แก้ไข `al.members` โดยตรงแต่ไม่ได้ตั้ง `al.playerEdited = true` ทำให้เมื่อ `ensureLivingAlliancesAndResistanceV210` ทำงานในรอบถัดไป เงื่อนไข `if (!cur.playerEdited)` (`src/engine.js:14399`) จึงดึงรายชื่อ `ca.members` กลับมาใส่ซ้ำทั้งหมด
- **ผลกระทบแบบโดมิโน (Domino Impact):**
  - ผู้เล่นไม่สามารถแยกมหาอำนาจออกจากพันธมิตรหลัก (เช่น ถอด `US` จาก `NATO` หรือ `CN` จาก `SCO`) เพื่อดูโดมิโนการถ่วงดุลอำนาจระยะยาวได้ เพราะระบบจะดึงสมาชิกกลับเข้ากลุ่มเอง
- **แนวทางแก้ไข (Fix Recommendation):**
  - ให้ `src/ui.js:4625` ตั้ง `al.playerEdited = true` ทุกครั้งที่ผู้เล่นแก้ไขสมาชิกพันธมิตร (และควรเพิ่ม `category === 'alliance'` ใน `applyPlayerEditCascade` เพื่อบันทึก Chronicle และอัปเดตความสัมพันธ์)

---

### `W4-05-06` — แคช `_summaryCache` (6 วัน) และ `_powerCache` (20 วัน) ค้างหลังแก้ไขเมือง/ค่าย/ยุทโธปกรณ์

**ระดับความรุนแรง:** P1

- **ฟังก์ชันและตำแหน่งโค้ด:**
  - `getStateSummaryMetrics` (`src/engine.js:1470–1478`)
  - `getPowerCached` (`src/engine.js:7487–7492`)
  - `calculateStateCombatPotential` (`src/engine.js:3658`)
  - `renderEditCities`, `renderEditCamps`, `renderEditEquipmentByModel` (`src/ui.js:3765, 3899, 4157`)
- **หลักฐานการวัดผล (Node.js Telemetry):**
  - ที่ `tick = 10` หลังอุ่นแคชแล้ว ผู้เล่นเพิ่มทหาร `+50,000` นาย และรถถัง `+500` คัน ให้ `TH` พร้อมตั้ง `st.logisticsDirty = true` (เหมือนที่ `ui.js` ทำ):
    - `getStateSummaryMetrics(w, 'TH')` ยังคืนค่าเก่า `totalTroops: 193000` และ `tanks: 300` (`summaryCacheHitStale: true`)
    - `calculateStateCombatPotential(w, 'TH').totalPower` ยังคืนค่าเก่า `10265` เพราะไปอ่านจาก `getStateSummaryMetrics` ที่ติดแคชอยู่
- **สาเหตุรากเหง้า (Root Cause):**
  - `getStateSummaryMetrics` ตรวจสอบเฉพาะ `!st.frontlineDirty` (`src/engine.js:1475`) โดยไม่สนใจ `st.logisticsDirty` และฟังก์ชันแก้ไขใน `ui.js` / `applyPlayerEditCascade` / `createCustomCity` ไม่ได้ลบ `world._summaryCache[stateId]` หรือ `world._powerCache`
- **ผลกระทบแบบโดมิโน (Domino Impact):**
  - AI ประเมินศักยภาพสงคราม (`getPowerCached`) และหน้าสรุปกำลังรบแสดงข้อมูลล้าสมัยหลังการแก้ไขกำลังพล/ยุทโธปกรณ์นานถึง 6–20 วัน
- **แนวทางแก้ไข (Fix Recommendation):**
  - เพิ่มเงื่อนไข `&& !st.logisticsDirty` ใน `getStateSummaryMetrics` หรือสร้าง helper `invalidateStateCaches(world, stateId)` ที่ลบ `world._summaryCache[stateId]`, `world._powerCache.map[stateId]`, และ `world._reportsCache` แล้วเรียกใช้จากทุกจุดแก้ไข

---

### `W4-05-07` — การสั่ง `Peace` กลางสงครามทิ้งซาก `battles`/`theaterCommands` ค้าง และเพดาน 6 สงครามบล็อกคำสั่ง `War` ของผู้เล่นแบบเงียบ

**ระดับความรุนแรง:** P1

- **ฟังก์ชันและตำแหน่งโค้ด:**
  - `setDiplomaticStatus` (`src/engine.js:2868–2910`, V160 `7762–7782`, V230 `20694–20733`)
  - `renderEditWarsAndAlliances` (`src/ui.js:4605–4618`)
- **หลักฐานการวัดผล (Node.js Telemetry):**
  - **กรณีสั่ง `Peace` กลางสงคราม (`US–CN` วันที่ 30):** ทันทีหลังเรียก `setDiplomaticStatus(w, 'US', 'CN', 'Peace')` ค่า `warsCount` ลดเป็น `0` แต่ยังเหลือ `battlesAfter: 4`, `fieldArmiesAfter: 2`, `frontlineCitiesAfter: 2`, `theatersAfter: 2` และหลังผ่านไป **180 วัน** ยังคงเหลือ `battlesAfter180: 4` และ `theatersAfter180: 2` ค้างในระบบ
  - **กรณีเพดาน 6 สงคราม:** เมื่อมีสงครามอยู่แล้ว 6 คู่ การเรียก `setDiplomaticStatus(w2, 'JP', 'RU', 'War')` คืนค่า `undefined`, `warsNow` คงที่ `6`, `relStatus` ยังเป็น `'Peace'`, แต่ `ui.js:4605–4608` ไม่ตรวจค่าคืนกลับและแสดง Toast แจ้งผู้เล่นว่าประกาศสงครามสำเร็จแล้ว
- **สาเหตุรากเหง้า (Root Cause):**
  - `setDiplomaticStatus` (`src/engine.js:2905–2907`) ทำเพียง `world.wars.splice(existingWarIdx, 1)` โดยไม่ปิด `battles`, `theaterCommands`, `fieldArmies`, หรือรีเซ็ต `city.isFrontline`
  - V230 wrapper (`src/engine.js:20695`) บังคับเพดาน `>= 6` กับทุกการเรียก `setDiplomaticStatus` รวมถึงคำสั่งโดยตรงจากผู้เล่นใน God-Sandbox
- **ผลกระทบแบบโดมิโน (Domino Impact):**
  - ซากกองบัญชาการแนวรบและสมรภูมิค้างในหน่วยความจำและ UI หลังสงครามจบ และผู้เล่นถูกบล็อกไม่ให้สร้างสงครามที่ 7 ใน Sandbox พร้อมได้รับแจ้งเตือนหลอกว่าสำเร็จ
- **แนวทางแก้ไข (Fix Recommendation):**
  - เพิ่มพารามิเตอร์ `{ isPlayerEdit: true }` ให้ `setDiplomaticStatus` เพื่อข้ามเพดาน 6 สงคราม (หรือคืน `{ blocked: true, reason }` ให้ UI แสดงเตือนจริง) และเมื่อเปลี่ยนจาก `War` เป็นสถานะอื่น ให้ปิด/ล้าง `battles`, `fieldArmies`, `theaterCommands`, และ `isFrontline` ของสงครามนั้นให้สะอาด

---

### `W4-05-08` — `applyPlayerEditCascade` ไม่รองรับหมวด `economy`/`military`/`city`/`regime`/`resource`/`sanction` และ Regime Edit ทิ้ง Subsystem เก่าค้าง

**ระดับความรุนแรง:** P2

- **ฟังก์ชันและตำแหน่งโค้ด:**
  - `applyPlayerEditCascade` (`src/engine.js:12336–12405`)
  - `createCustomCity` (`src/engine.js:3397–3448`)
- **หลักฐานการวัดผล (Node.js Telemetry):**
  - `Engine.applyPlayerEditCascade(w, 'economy', 'TH', { gdpB: 9999 })` และ `('military', 'TH', { readiness: 100 })` คืน `{ ok: true, logMsg: '' }` โดยไม่แก้ไขข้อมูลใดๆ
  - แก้ไข `JP` จาก `Constitutional_Monarchy` เป็น `Military_Junta` via `applyPlayerEditCascade(w, 'state', 'JP', { regimeCategory: 'Military_Junta' })`: หลัง 180 วัน `JP` มีทั้ง `hasDemocracyState: true` (`nextElectionYear: 2028`) และ `hasAuthoritarianOpp: true` อยู่พร้อมกัน
  - `createCustomCity`: ไม่เพิ่ม `st.gdpB` ตามเศรษฐกิจเมืองใหม่ และไม่ผูก `governorId` เข้ากับ `st.positions`, แต่ AI โลจิสติกส์กระจายเชื้อเพลิงจาก `injectMegaStockpileIntoNode` (8,067 → 2,500) และปรับค่า `economy` เมืองใหม่ (90 → 93.4) ได้จริงใน 180 วัน
- **สาเหตุรากเหง้า (Root Cause):**
  - `applyPlayerEditCascade` รองรับเฉพาะ `'commander'/'npc'`, `'politics'/'state'`, `'diplomacy'`, `'war'` หมวดอื่นตก `else` แล้วคืน `ok: true` ทันที และ `ensurePoliticalSimulationV200` ไม่ได้ล้าง/สลับ `democracyState` เมื่อ `regimeCategory` ถูกเปลี่ยนเป็นระบอบเผด็จการทหาร
- **แนวทางแก้ไข (Fix Recommendation):**
  - เพิ่ม handler สำหรับ `'economy'`, `'military'`, `'city'`, `'regime'`, `'sanction'` ใน `applyPlayerEditCascade` (และคืน `{ ok: false, reason: 'Unsupported category' }` สำหรับหมวดที่ไม่รู้จัก) พร้อมซิงก์ `democracyState`/`parliament`/`authoritarianOpposition` ให้สอดคล้องกับ `regimeCategory` ใหม่
