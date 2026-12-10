# รายงานการตรวจสอบเชิงลึก Pass-2 (Forensic Re-Audit): Live Domino Chain 5 — God-Sandbox Player Edits → 365-Day AI & World Organic Reaction

- **ผู้ตรวจสอบ:** Auditor R2W4-05
- **เป้าหมาย:** World 2026 `v2.7.1` (`/working_dir/c_e0709140ac013b10/world2026_dev/`) — ตรวจสอบแบบ READ-ONLY ไม่มีการแก้ไขไฟล์ใน `world2026_dev/`
- **ความต่อเนื่องจาก Wave 4:** ตรวจสอบรายงานเดิม `W4_05_domino_god_sandbox_ai_reaction.md` (`W4-05-01` ถึง `W4-05-08`) เรียบร้อยแล้ว รายงาน Pass-2 ฉบับนี้มุ่งเน้น **ข้อค้นพบใหม่ที่ลึกกว่าเดิม** จากการทดลองแทรกแซง God-Sandbox เชิงระบบ 3 ชุดหลัก (พร้อมชุดย่อย) และจำลองต่อเนื่อง **365 วันเต็ม** (เปรียบเทียบ A/B กับ Baseline บน Seed `202611717` เดียวกัน) เพื่อพิสูจน์จุดบอดแบบ **AI-Blind-to-Edit** และ **Edit-Overwritten-by-Engine**

---

## สรุปผลการทดลองเชิงประจักษ์ 365 วัน (Pass-2 A/B Measured Telemetry Summary)

| ชุดการทดลอง (Pass-2 Experiment, Seed `202611717`) | การแทรกแซงฝั่ง God-Sandbox | ผลเทียบ Baseline หลังจำลอง **365 วัน** | ประเภทความล้มเหลว | ระดับ |
| :--- | :--- | :--- | :--- | :--- |
| **Exp 1:** รัฐเป็นกลางขนาดเล็ก (`IQ`) + 500 หัวรบนิวเคลียร์ + งบคลัง `$5,000B` (`$5T`) | `iq.nuclear.warheads = 500`, `iq.treasuryB = 5000`, `iq.nuclear.progress = 100` | `IQ` ซื้อรถถัง `+108`/เครื่องบิน `+42` (`power`: `1,200` → `3,027`), แต่ **เพื่อนบ้านทุกชาติ (`IR, SA, TR, IL, US`) ค่าความสัมพันธ์ต่างจาก Baseline `0.00`**, `sanctionedBy: []`, `nucSanctionedBy: []`, `Counter-Coalition: 0`, `iqGdp: 906.9` เท่า Baseline เป๊ะ | **AI-Blind-to-Edit** | **P0** |
| **Exp 3B:** สร้างพันธมิตรใหม่ผ่านปุ่ม `+ สร้างพันธมิตรใหม่` (`btnNewAlliance` `ui.js:4635`) | สร้าง `ALLIANCE_CUSTOM` (`['TH', 'US']`, `type: 'Collective Defence'`, `cohesion: 85`) + `MM` บุก `TH` วันที่ 10 | รอบถัดไป `ensureLivingAlliancesAndResistanceV210` **ลดชั้นเป็น `category: 'ECONOMIC_TRADE'`** เพราะสะกด `'Defence'` (ตัว `c`) ไม่ตรง regex `/Defense/` (ตัว `s`) → `US` **ไม่ช่วยรบ (`usJoinedThWar: false`)**, `cohesion` ค้าง `85` ตลอด 365 วัน | **Edit-Overwritten-by-Engine (Silent Downgrade)** | **P0** |
| **Exp 3A:** โอนย้ายเมืองหลวง (`CITY_TH_BKK`: `TH` → `VN`) | `bkk.stateId = 'VN'`, ตั้ง `logisticsDirty = true` ทั้ง 2 รัฐ | `TH` เหลือ **0 เมืองหลวง (`thCapitals: []`)** ตลอด 365 วัน, `VN` มี **2 เมืองหลวงซ้ำซ้อน**, ผู้ว่าฯ `NPC_1006` ยังสังกัด `TH` แต่คุมกรุงเทพฯ ของ `VN`, `TH` ไม่ประกาศสงคราม (`Peace: 67.1`), และ `TH` **กลายเป็นอมตะไม่ยอมแพ้สงครามตลอดกาล** ใน `evaluateWarCapitulations` | **AI-Blind-to-Edit & Broken World Integrity** | **P0** |
| **Exp 2:** พลิกมหาอำนาจประชาธิปไตย (`DE`) เป็นเผด็จการทหาร (`Military_Junta`) | `applyPlayerEditCascade(w, 'politics', 'DE', { regimeCategory: 'Military_Junta' })` | `DE` ยังอยู่ครบทั้ง `NATO` และ `EU`, `sanctionedBy: []`, ความสัมพันธ์ `FR/GB/PL` ต่างจาก Baseline **`0.00`**, เสถียรภาพพุ่ง `85 → 87.2` (สูงกว่าประชาธิปไตย `83.7`), `protests/riots: 0`, พรรคประชาธิปไตย 7 พรรคไม่ถูกแบน, และ **สภายังโหวตผ่าน พ.ร.บ. (`261:234 เสียง`) วันที่ 260** | **AI-Blind-to-Edit** | **P1** |
| **Exp 3C:** สั่งสงครามทันทีระหว่างพันธมิตร NATO (`US` vs `FR`) & ข้ามทวีป (`BR` vs `JP`) | `setDiplomaticStatus(w, 'US', 'FR', 'War')` และ `('BR', 'JP', 'War')` | `US` และ `FR` **อยู่ร่วม `NATO` ตลอด 365 วัน** แม้รบกัน 265 วัน (`battlesUsFr: 0`), `usFrRel.score` กลับ **ไต่ขึ้นระหว่างทำสงคราม (`5 → 13.4 → 19.4`)**, NATO ส่งอาวุธช่วยสมาชิกกันเอง, ส่วน `BR-JP` ถูกปิดสงครามที่วันที่ 181 (`Hostile: 22.7`) | **AI-Blind-to-Edit (Intra-Alliance Paradox)** | **P1** |
| **Exp 3D:** แก้ไขผ่าน Inline Entity Edit (`btnSaveInlineState` / `btnSaveInlineCity` `ui.js:7600–7624`) | ตั้ง `TH`: `policy = 'Expansionist'`, `stability = 20`, `approval = 15` ผ่านหน้า Dossier | ข้าม `applyPlayerEditCascade` (`playerEdited: false`) → `policy` ถูกเขียนทับกลับเป็น `'Defensive'` ใน **วันที่ 23**, `stability` เด้ง `70.4`, `approval` เด้ง `72.6`, และ `btnSaveInlineCity` ไม่ตั้ง `logisticsDirty` | **Edit-Overwritten-by-Engine** | **P1** |
| **UI Audit:** ช่องแก้ไข God-Sandbox ที่โฆษณาไว้ใน Edit Hub (`src/ui.js`) | ตรวจสอบ input/select ทั้งหมดใน `src/ui.js` (12,446 บรรทัด) | หัวข้อ `renderEditStatesAndPolicies` เขียน "แก้ไขระบอบ" แต่ **ไม่มี input สำหรับ `regimeCategory`, `nuclear.warheads`, หรือ `city.stateId`/`isCapital`** ใน Edit Hub UI เลย | **Missing Edit Hub Controls** | **P2** |

---

## รายการข้อค้นพบใหม่ทั้งหมด (Pass-2 Verified Forensic Findings)

### `R2W4-05-01` — โลก AI ตาบอดสนิท 100% ต่อรัฐขนาดเล็กที่ได้หัวรบนิวเคลียร์ 500 หัวรบ + งบคลัง $5T (ไร้ Counter-Coalition, ไร้ Sanctions, ความสัมพันธ์เพื่อนบ้านเปลี่ยน 0.00)

- **ระดับความรุนแรง:** P0
- **ประเภทความล้มเหลว:** AI-Blind-to-Edit
- **ตำแหน่งโค้ดที่เกี่ยวข้อง:**
  - `calculateStateCombatPotential` (`src/engine.js:3658–3710`)
  - `executeNuclearProgramOp` (`src/engine.js:4565–4579`)
  - `runEconomyCycle` (`src/engine.js:7695`)
  - `runNaturalAntiSnowballCycle` (`src/engine.js:12093–12108`)
  - `calculateStateThreatPerceptionsV210` (`src/engine.js:14131–14162`)
  - `evaluateStateAllianceMembershipV210` (`src/engine.js:14576`), `formTargetedResistanceCoalitionV210` (`src/engine.js:14640`), `runLivingAlliancesAndResistanceCycleV210` (`src/engine.js:14817–14823`)
- **หลักฐานการวัดผล (Node.js 365-Day A/B Proof, Seed `202611717`):**
  - ทดลองให้รัฐเป็นกลางขนาดเล็ก `IQ` (อิรัก, GDP `$890B`, ไม่มีพันธมิตร, เดิมมี `0` หัวรบ, คลัง `$190B`) ได้รับ `warheads = 500` และ `treasuryB = 5000` (`$5T`) แล้วจำลอง 365 วันเทียบกับ Baseline:
    - **ฝั่งภายใน `IQ`:** `IQ` ใช้เงินคลังไป `$772.3B` (`treasuryB: 5000 → 4227.7`) จัดซื้ออาวุธยุทโธปกรณ์หนักเพิ่มขึ้นจริง (`tanks: 0 → 108`, `artillery: 0 → 36`, `airDefense: 20 → 44`, `aircraft: 51 → 93`) ทำให้ `totalPower` พุ่ง **2.52 เท่า** จาก `1,200` (Baseline) เป็น `3,027`
    - **ฝั่งเศรษฐกิจมหภาค & กำลังพลของ `IQ`:** แม้ได้เงินสด `$5T` (5.6 เท่าของ GDP) แต่ `iqGdp` วันที่ 365 อยู่ที่ **`906.9` เท่ากับ Baseline `906.9` เป๊ะ (ส่วนต่าง `0.00`)**, `inflationPct` คงที่ `4.8%`, `fxReservesB` คงที่ `124`, และ `totalTroops` คงที่ `42,000` เท่า Baseline เป๊ะ
    - **ฝั่งปฏิกิริยาของเพื่อนบ้านและมหาอำนาจทั่วโลกตลอด 365 วัน:**
      - `Neighbor Rel Diff vs Baseline @365`: `{"IR": 0, "SA": 0, "TR": 0, "US": 0, "IL": 0}` — **ค่าความสัมพันธ์ของอิหร่าน ซาอุฯ ตุรกี สหรัฐฯ และอิสราเอล แตกต่างจากโลกที่อิรักไม่มีนิวเคลียร์เท่ากับ `0.00` ทุกประเทศ**
      - `sanctionedBy: []`, `nucSanctionedBy: []`, `Trade Sanctions targeting IQ: 0`
      - `New Alliances Created: []`, `Alliance Action Logs mentioning IQ: 0`, `IQ Wars: []`, `defcon` ยังค้างอยู่ที่ `5`
- **สาเหตุรากเหง้า (Root Cause):**
  1. `calculateStateCombatPotential` (`src/engine.js:3677–3692`) คำนวณ `totalPower` จากเฉพาะรถถัง ยานเกราะ ปืนใหญ่ เครื่องบิน และเรือบรรทุกเครื่องบิน โดย **ไม่ได้นำ `st.nuclear.warheads` มาคิดแม้แต่หัวรบเดียว** (ตัวเลขนิวเคลียร์ถูกบวกเฉพาะในหน้า Dossier `militaryPowerScore` บรรทัด `4368–4369` ซึ่ง AI ไม่ได้อ่าน)
  2. มาตรการคว่ำบาตรนิวเคลียร์ (`nuc.sanctionedBy` + `imposeTradeMeasureV230(..., 'NUCLEAR')`) ถูกผูกตายตัวไว้เฉพาะตอน `nuc.programProgress` ข้ามจาก `< 100` เป็น `>= 100` (`src/engine.js:4565–4579`) เท่านั้น ไม่มีตัวตรวจจับรายรอบสำหรับรัฐที่จู่ๆ มีหัวรบนิวเคลียร์เพิ่มขึ้นจาก Edit Hub (นอกจากนี้ `nuc.sanctionedBy` ยังแยก array จาก `st.sanctionedBy` ที่ `runEconomyCycle` บรรทัด `7695` ใช้อ่าน)
  3. `calculateStateThreatPerceptionsV210` (`src/engine.js:14131–14162`) ไม่นำ `other.nuclear.warheads` หรือ `other.treasuryB` มาคำนวณเป็นภัยคุกคาม
  4. `runNaturalAntiSnowballCycle` (`src/engine.js:12100`) ทำงานเฉพาะเมื่อ `myCitiesCount >= 18 || potTotal >= 24000` และ `runLivingAlliancesAndResistanceCycleV210` (`src/engine.js:14817–14823`) ก่อตั้ง Counter-Coalition เฉพาะรัฐที่ยึดเมือง `>= 2` แห่ง หรือกำลังทำสงครามโดยมี `gdpB >= 2500` แถม `formTargetedResistanceCoalitionV210` (`src/engine.js:14640`) กรองสมาชิกด้วย `(s.gdpB || 500) < (target.gdpB || 5000) * 0.85` ทำให้เพื่อนบ้านที่มี GDP สูงกว่า `IQ` (`SA, TR, IR, IL, AE`) **ถูกกันออกจากแนวร่วมต้านภัยโดยอัตโนมัติ**
- **แนวทางแก้ไข (Fix Recommendation):**
  - เพิ่ม `nuclearThreatBonus` (เช่น `Math.min(35, Math.round(Math.log2(warheads + 1) * 4))`) และ `rapidBuildupBonus` ใน `calculateStateThreatPerceptionsV210` และ `runNaturalAntiSnowballCycle`
  - เพิ่มตัวตรวจจับการแพร่ขยายอาวุธนิวเคลียร์แบบ stateful ในรอบรายเดือน: หากรัฐที่ไม่ได้รับการรับรอง NPT มี `warheads > 0` และยังไม่ถูกคว่ำบาตร ให้เพื่อนบ้าน/มหาอำนาจที่ไม่ใช่พันธมิตรประเมินการคว่ำบาตร (ลงทั้ง `st.sanctionedBy` และ `tradeWarV230`) และเปิดทางให้ `formTargetedResistanceCoalitionV210` ประเมินจาก `threatPerception >= 65` หรือ `warheads >= 50` โดยไม่ล็อกเงื่อนไข `s.gdpB < target.gdpB * 0.85`

---

### `R2W4-05-02` — บั๊กสะกดคำ `'Collective Defence'` (ตัว `c`) ในปุ่มสร้างพันธมิตรของ Edit Hub ถูก Engine ลดชั้นเป็น `ECONOMIC_TRADE` และไม่ส่งทหารช่วยรบ

- **ระดับความรุนแรง:** P0
- **ประเภทความล้มเหลว:** Edit-Overwritten-by-Engine (Silent Downgrade)
- **ตำแหน่งโค้ดที่เกี่ยวข้อง:**
  - `renderEditWarsAndAlliances` — `btnNewAlliance` (`src/ui.js:4635–4646`, เฉพาะบรรทัด `4639`)
  - AI Counter-Alliance Creation (`src/engine.js:7612`)
  - `ensureLivingAlliancesAndResistanceV210` (`src/engine.js:14416–14422`, เฉพาะบรรทัด `14419`)
  - `evaluateAllyIntervention` (`src/engine.js:11786`)
  - `runLivingAlliancesAndResistanceCycleV210` (`src/engine.js:14805`)
- **หลักฐานการวัดผล (Node.js 365-Day Proof, Seed `202611717`):**
  - จำลองการกดปุ่ม `+ สร้างพันธมิตรใหม่` ตามโค้ดจริงใน `ui.js:4636–4643` (`{ id: 'ALLIANCE_CUSTOM_...', type: 'Collective Defence', members: ['TH', 'US'], cohesion: 85 }`) แล้วสั่งให้ `MM` ประกาศสงครามกับ `TH` ในวันที่ 10:
    - วันที่ 7: `customAl = { members: ['TH', 'US'], cohesion: 85, type: 'Collective Defence' }` (ยังไม่มี `category`)
    - วันที่ 30 (หลัง `ensureLivingAlliancesAndResistanceV210` ทำงาน): ระบบเขียนทับเพิ่ม **`category: 'ECONOMIC_TRADE'`** และ `allianceFundB: 80`
    - ผลลัพธ์ตลอด 365 วัน: แม้ `MM` ทำสงครามกับ `TH` ยาวนานถึงวันที่ 180+ (`thMmWarActive: true`), **`usJoinedThWar === false`**, ความสัมพันธ์ `US-MM` ยังเป็น `Peace (64.7)` และ `cohesion` ของพันธมิตรค้างนิ่งที่ `85` ไม่มีการส่งกำลังบำรุงหรือกองทัพช่วยพันธมิตรแม้แต่ครั้งเดียว
- **สาเหตุรากเหง้า (Root Cause):**
  - `src/ui.js:4639` (และ `src/engine.js:7612` สำหรับพันธมิตรที่ AI สร้างเอง!) สะกด `type` แบบอังกฤษว่า `'Collective Defence'` (ตัว **`c`**) โดยไม่ได้กำหนดฟิลด์ `category`
  - เมื่อ `ensureLivingAlliancesAndResistanceV210` ทำงาน บรรทัด `14419` ตรวจสอบด้วย regex ภาษาอเมริกัน `/Defense|Military|NATO|GCC/i` (ตัว **`s`**) ซึ่ง **ไม่ match `'Collective Defence'`** จึงหลุดลง `else` บรรทัด `14421` ถูกตีตราเป็น `al.category = 'ECONOMIC_TRADE'`
  - ซ้ำร้าย `evaluateAllyIntervention` (`src/engine.js:11786`) ก็เช็ก `sharedAlliance.type.includes('Defense')` (ตัว **`s`**) เช่นเดียวกัน ทำให้คะแนนพันธะสัญญา (`treatyObligation`) ร่วงจาก `82` เหลือ `55` และ `runLivingAlliancesAndResistanceCycleV210` (`src/engine.js:14805`) จับคู่ส่งความช่วยเหลือทางทหารเฉพาะ `al.category === 'MILITARY_DEFENSE' || al.category === 'SUPRANATIONAL_UNION'` เท่านั้น
- **แนวทางแก้ไข (Fix Recommendation):**
  - แก้ regex บรรทัด `14419` เป็น `/Defen[cs]e|Military|NATO|GCC/i` และแก้บรรทัด `11786` เป็น `/Defen[cs]e/i.test(sharedAlliance.type || '') || sharedAlliance.category === 'MILITARY_DEFENSE'`
  - ใน `src/ui.js:4636–4643` ให้กำหนด `category: 'MILITARY_DEFENSE'`, `type: 'Collective Defense'`, `playerEdited: true`, และ `leaderId: 'TH'` ตั้งแต่ตอนสร้างพันธมิตรใหม่

---

### `R2W4-05-03` — การโอนย้ายเมืองหลวง (`city.stateId`) ทิ้งรัฐเดิมไร้เมืองหลวง 0 แห่ง, รัฐใหม่มี 2 เมืองหลวงซ้ำซ้อน, ผู้ว่าฯ ข้ามชาติค้าง 365 วัน และทำให้รัฐเดิมอมตะไม่ยอมแพ้สงคราม

- **ระดับความรุนแรง:** P0
- **ประเภทความล้มเหลว:** AI-Blind-to-Edit & Broken World Integrity
- **ตำแหน่งโค้ดที่เกี่ยวข้อง:**
  - `evaluateWarCapitulations` (`src/engine.js:7013–7017`)
  - City / Capital lookup patterns (`src/engine.js:1313, 1675`, `src/ui.js:2342, 5898`)
- **หลักฐานการวัดผล (Node.js 365-Day Proof, Seed `202611717`):**
  - ทดลองโอนย้ายเมืองหลวง `CITY_TH_BKK` (`isCapital: true`, `governorId: 'NPC_1006'`) จาก `TH` ไปเป็นของ `VN` (`bkk.stateId = 'VN'`, ตั้ง `logisticsDirty = true`) แล้วจำลองต่อเนื่อง 365 วัน:
    - `bkkRevertedDay: null` — Engine ไม่ได้เขียนทับ `stateId` กลับ แต่ **ไม่ซิงก์ความสอดคล้องใดๆ เลยตลอด 365 วัน**
    - วันที่ 1 ถึงวันที่ 365:
      - `thCapitals: []` — ประเทศไทยมี **0 เมืองหลวง** ตลอดทั้งปี โดย `thIsExiled: false` และระบบไม่เคยแต่งตั้งเมืองหลวงสำรอง (เช่น เชียงใหม่/โคราช) ขึ้นมาแทน
      - `vnCapitals: ['CITY_TH_BKK', 'CITY_VN_HAN']` — เวียดนามมี **2 เมืองหลวงพร้อมกัน** ตลอดทั้งปี
      - `bkkGovId: 'NPC_1006'` ยังคงมี `bkkGovStateId: 'TH'` ตลอด 365 วัน — ข้าราชการไทยยังคงเป็นผู้ว่าราชการของเมืองที่โอนไปเป็นของเวียดนามแล้ว
      - `thVnWar: false` และ `thVnRel` วันที่ 365 อยู่ที่ `{ status: 'Peace', score: 67.1 }` — ไทยไม่โกรธแค้น ไม่ประกาศสงคราม และไม่พยายามทวงคืนเมืองหลวงของตนเอง
- **สาเหตุรากเหง้า (Root Cause):**
  - ไม่มีฟังก์ชัน `transferCityOwnership(world, cityId, newStateId)` ที่ทำ Cascade ครบวงจร (ย้าย `isCapital` ไปเมืองใหญ่สุดของรัฐเดิม, ปลด `isCapital` บนเมืองที่โอนไปรัฐใหม่, ปลด/เปลี่ยน `governorId`, ลดความสัมพันธ์และสร้าง `historicalGrievance`/`borderTension`)
  - **ผลกระทบข้างเคียงร้ายแรงใน `evaluateWarCapitulations` (`src/engine.js:7013–7017`):**
    ```js
    const capCity = Object.values(world.cities).find((c) => c.originalOwnerId === L.id && c.isCapital) || stateCities(world, L.id).find((c) => c.isCapital);
    const holdsCapital = !!capCity && capCity.stateId === L.id;
    if (L.vassalOf || !holdsCapital) continue;
    ```
    เมื่อ `CITY_TH_BKK` (`originalOwnerId === 'TH'`, `isCapital === true`) ถูกโอนให้ `VN` แล้ว `holdsCapital` ของ `TH` จะเป็น `false` ตลอดกาล ทำให้ `evaluateWarCapitulations` สั่ง `continue` ข้าม `TH` ไปทุกครั้ง — ส่งผลให้ `TH` **ไม่สามารถถูกบังคับยอมแพ้ จ่ายค่าปฏิกรรมสงคราม หรือกลายเป็นรัฐบริวารในสงครามใดๆ ในอนาคตได้อีกเลย**
- **แนวทางแก้ไข (Fix Recommendation):**
  - สร้าง helper `transferCityOwnership(world, cityId, newStateId, { isPlayerEdit })` ที่ (1) ปลด `isCapital` ออกจากเมืองที่ถูกโอนหากรัฐใหม่มีเมืองหลวงอยู่แล้ว (2) เลือกเมืองที่มี `popM`/`economy` สูงสุดของรัฐเดิมขึ้นเป็นเมืองหลวงใหม่หากรัฐเดิมเหลือ 0 เมืองหลวง (3) ปลด `governorId` เดิมและแต่งตั้งผู้ว่าฯ จากรัฐใหม่ (4) อัปเดต `borderTension` และ `historicalGrievance` ระหว่างรัฐเดิมกับรัฐใหม่ และปรับ `evaluateWarCapitulations` ให้ตรวจเมืองหลวงปัจจุบันแทนการล็อก `continue` เมื่อ `!holdsCapital`

---

### `R2W4-05-04` — พลิกมหาอำนาจประชาธิปไตย (`DE`) เป็นเผด็จการทหาร (`Military_Junta`) — NATO/EU ไม่ขับออก ไม่คว่ำบาตร ความสัมพันธ์พันธมิตรต่าง 0.00 และสภายังโหวตผ่าน พ.ร.บ.

- **ระดับความรุนแรง:** P1
- **ประเภทความล้มเหลว:** AI-Blind-to-Edit
- **ตำแหน่งโค้ดที่เกี่ยวข้อง:**
  - `evaluateStateAllianceCalculusV210` (`src/engine.js:14441–14553`)
  - `evaluateStateAllianceMembershipV210` (`src/engine.js:14555–14572`)
  - `ALLIANCE_NATO.exitConditions` (`src/engine.js:9172` — ข้อความระบุ `"เปลี่ยนระบอบการปกครอง"` แต่ไม่มีโค้ดทำงานจริง)
  - `runLegislationAndPolicyCycleV230` (`src/engine.js:20558–20562`)
- **หลักฐานการวัดผล (Node.js 365-Day A/B Proof, Seed `202611717`):**
  - *(หมายเหตุ: `W4-05-08` เคยพบเฉพาะว่า `democracyState` กับ `authoritarianOpposition` ค้างอยู่พร้อมกัน — Pass-2 นี้ขยายผลตรวจโดมิโนพันธมิตร การคว่ำบาตร รัฐสภา พรรคการเมือง และความไม่สงบในประเทศตลอด 365–450 วันเทียบ Baseline)*
  - พลิกเยอรมนี (`DE`) จาก `Democracy` เป็น `Military_Junta` ผ่าน `Engine.applyPlayerEditCascade(w, 'politics', 'DE', { regimeCategory: 'Military_Junta' })`:
    - **พันธมิตรประชาธิปไตย (`NATO` & `EU`):** ตลอด 365 วัน `DE` ยังคงเป็นสมาชิกทั้ง `ALLIANCE_NATO` และ `ALLIANCE_EU_SINGLE_MARKET` ครบถ้วน ไม่มีการขับออก ไม่มีการลงโทษ (`sanctionedBy: []`)
    - **ความสัมพันธ์กับพันธมิตรประชาธิปไตย @Day 365 เทียบ Baseline:** `{"FR": 0, "GB": 0, "PL": 0}` (ฝรั่งเศส อังกฤษ โปแลนด์ **ตอบสนองเท่ากับศูนย์เป๊ะ** ส่วน `US` กลับสูงกว่า Baseline `+20.3` จาก `50.8` เป็น `71.1`)
    - **ความไม่สงบภายในประเทศ:** `stability` ของเผด็จการทหารเยอรมนีกลับ **เพิ่มขึ้นจาก `85` → `87.2`** (สูงกว่าเยอรมนีประชาธิปไตยใน Baseline ที่ `83.7`!), `protests: 0`, `pendingRiots: 0`, `regimeShifts: 0`, `oppositionPressure` นิ่งอยู่ที่ `40`
    - **รัฐสภาและพรรคการเมือง:** พรรคการเมืองประชาธิปไตยทั้ง **7 พรรค** ใน `partyV260` ยังเปิดดำเนินการปกติ (`partiesActiveCount: 7`, `partiesBannedCount: 0`) และใน **วันที่ 260** รัฐสภาของเผด็จการทหารเยอรมนียังลงมติผ่านกฎหมาย `พ.ร.บ. พิทักษ์พรมแดนและจำกัดโควตาผู้ลี้ภัยเข้มงวด (261:234 เสียง)` ด้วยสัดส่วนที่นั่ง `281/219`!
- **สาเหตุรากเหง้า (Root Cause):**
  - `evaluateStateAllianceCalculusV210` (`src/engine.js:14441–14553`) ไม่มีการตรวจสอบความสอดคล้องของระบอบ (`st.regimeCategory`) กับกลุ่มพันธมิตรประชาธิปไตย (`ALLIANCE_NATO`, `ALLIANCE_EU_SINGLE_MARKET`) เลย แม้ `exitConditions` ใน `src/engine.js:9172` จะเขียนระบุไว้ชัดเจนว่า `"เปลี่ยนระบอบการปกครอง"`
  - `runLegislationAndPolicyCycleV230` (`src/engine.js:20559–20562`) เมื่อเห็น `Military_Junta` เพียงแค่เพิ่ม `passProb` เป็น `0.88` แต่ยังคงใช้กลไกเสนอกฎหมายและลงคะแนนเสียงในรัฐสภา (`261:234 เสียง`) เหมือนประเทศประชาธิปไตย และไม่มีการยุบสภา/แบนพรรคฝ่ายค้านหรือกระตุ้นการประท้วงต้านรัฐประหารเมื่อรัฐประชาธิปไตยถูกพลิกเป็นเผด็จการทหาร
- **แนวทางแก้ไข (Fix Recommendation):**
  - เมื่อ `regimeCategory` เปลี่ยนจาก `Democracy`/`Constitutional_Monarchy` เป็น `Military_Junta`/`Authoritarian` ให้เกิด Cascade ทันที: (1) ลด `stability -18`, `legitimacy -25`, กระตุ้น `protests`/แรงต้านฝ่ายค้าน (2) สั่งระงับ/ยุบ `parliament` และแบนหรือแช่แข็งพรรคฝ่ายค้านใน `partyV260` (3) ให้สมาชิก `EU`/`NATO` ลดความสัมพันธ์ `-15` ถึง `-25` และประเมินการคว่ำบาตร/ระงับสมาชิกภาพจริงใน `evaluateStateAllianceMembershipV210`

---

### `R2W4-05-05` — สั่งสงครามทันทีระหว่างพันธมิตร NATO ด้วยกันเอง (`US` vs `FR`) — ทั้งคู่ยังอยู่ร่วม NATO ตลอด 365 วัน, ความสัมพันธ์กลับไต่ขึ้นระหว่างทำสงคราม (`5 → 19.4`), และรบกัน 0 สมรภูมิ

- **ระดับความรุนแรง:** P1
- **ประเภทความล้มเหลว:** AI-Blind-to-Edit (Intra-Alliance Civil War Paradox)
- **ตำแหน่งโค้ดที่เกี่ยวข้อง:**
  - `setDiplomaticStatus` (`src/engine.js:2868–2910`)
  - `runLivingAlliancesAndResistanceCycleV210` (`src/engine.js:14795–14811`)
  - `evaluateStateAllianceMembershipV210` (`src/engine.js:14555–14572`)
  - `evaluateWarCapitulations` (`src/engine.js:6992–7035`, เฉพาะบรรทัด `7001`)
- **หลักฐานการวัดผล (Node.js 365-Day Proof, Seed `202611717`):**
  - **กรณี `Exp 3C-1` (`US` vs `FR` — ทั้งคู่เป็นสมาชิก `ALLIANCE_NATO`):** สั่ง `Engine.setDiplomaticStatus(w, 'US', 'FR', 'War')` แล้วจำลอง 365 วัน:
    - สงคราม `WAR_US_FR_2026` ดำเนินอยู่นาน **265 วัน** (`warEndedDay: 265`) แต่เกิดสมรภูมิรบจริง **`battlesUsFr: 0`** ตลอดสงคราม
    - ตลอด 365 วัน **ทั้ง `US` และ `FR` ยังคงเป็นสมาชิก `ALLIANCE_NATO` ร่วมกัน (`natoHasUS: true, natoHasFR: true`)** แม้ `natoCohesion` จะร่วงจาก `86` เหลือ `10` ก็ตาม ไม่มีฝ่ายใดลาออกหรือถูกขับออก และไม่มีสมาชิก NATO ชาติอื่นเข้าแทรกแซง (`otherNatoWars` ตลอด 265 วัน = `[]`)
    - **ความย้อนแย้งของค่าความสัมพันธ์ระหว่างทำสงคราม:** `usFrRel.score` พุ่งขึ้นสวนทางขณะกำลังทำสงครามอยู่จริง จาก `5` (Day 1) → `13.4` (Day 30) → `19.4` (Day 180) ก่อนยุติสงครามเป็น `Peace (30.8)`!
  - **กรณี `Exp 3C-2` (`BR` vs `JP` — สงครามข้ามทวีป):** สั่ง `setDiplomaticStatus(w, 'BR', 'JP', 'War')` → สงครามถูกปิดอัตโนมัติใน **วันที่ 181** (`warEndedDay: 181`, `brJpRel: { status: 'Hostile', score: 22.7 }`) ทันทีที่อายุสงครามผ่านเกณฑ์ `age >= 180` ของ `evaluateWarCapitulations` (`src/engine.js:7001`)
- **สาเหตุรากเหง้า (Root Cause):**
  - `setDiplomaticStatus(..., 'War')` ไม่ได้ตรวจสอบว่า `stateA` และ `stateB` อยู่ในกลุ่มพันธมิตรเดียวกันหรือไม่ จึงปล่อยให้สองรัฐทำสงครามกันเองทั้งที่ยังถือบัตรสมาชิก NATO เดียวกัน
  - ใน `runLivingAlliancesAndResistanceCycleV210` (`src/engine.js:14797–14810`) เมื่อ `hasDef === true && hasAtk === true` ระบบไม่ได้ดักจับว่าเป็นสงครามกลางเมืองในพันธมิตร แต่กลับเลือก `recId = war.defenderId` (`FR`) แล้วสั่ง `executeAllianceConcreteAidV210(world, 'ALLIANCE_NATO', 'military_troops_and_weapons', 'FR')` เท่ากับดึงทรัพยากรจาก NATO (ซึ่ง `US` ยังเป็นแกนนำ!) ไปช่วย `FR` รบกับ `US` เอง และกลไกความร่วมมือในพันธมิตรยังคงดึง `usFrRel.score` ขึ้นทีละน้อยระหว่างสงคราม
- **แนวทางแก้ไข (Fix Recommendation):**
  - ใน `setDiplomaticStatus(world, stateA, stateB, 'War')` ให้ตรวจสอบ `world.alliances` ทุกกลุ่มที่ `members` มีทั้ง `stateA` และ `stateB`: ขับผู้รุกราน (`stateA`) ออกจากพันธมิตรนั้นทันที (หรือแตกพันธมิตรหากผู้รุกรานคือ `leaderId`), บันทึก Chronicle วิกฤตพันธมิตรแตก, และห้ามกลไกบวกความสัมพันธ์ของพันธมิตรทำงานกับคู่ที่ `rel.status === 'War'`

---

### `R2W4-05-06` — หน้าแก้ไขด่วน (Inline Entity Edit) ใน Dossier ข้าม `applyPlayerEditCascade` และไม่ตั้ง `logisticsDirty` ทำให้ `policy` ถูกเขียนทับกลับใน 23 วัน

- **ระดับความรุนแรง:** P1
- **ประเภทความล้มเหลว:** Edit-Overwritten-by-Engine
- **ตำแหน่งโค้ดที่เกี่ยวข้อง:**
  - `btnSaveInlineState` (`src/ui.js:7600–7609`)
  - `btnSaveInlineCity` (`src/ui.js:7614–7624`)
  - `btnSaveInlinePerson` (`src/ui.js:7629–7638`)
- **หลักฐานการวัดผล (Node.js 180-Day Proof, Seed `202611717`):**
  - จำลองการแก้ไขรัฐ `TH` ผ่านทางเดินของปุ่ม `btnSaveInlineState` (`src/ui.js:7600–7609`: ตั้ง `gdpB = 9500`, `treasuryB = 4000`, `stability = 20`, `approval = 15`, `policy = 'Expansionist'`):
    - `st.playerEdited` ยังคงเป็น **`false`** (ต่างจาก Edit Hub หลักที่เรียก `applyPlayerEditCascade`)
    - **`policy` ถูกเขียนทับกลับเป็น `'Defensive'` ตั้งแต่ วันที่ 23** (`policyRevertedDay: { day: 23, newPolicy: 'Defensive' }`)
    - หลัง 180 วัน: `stabilityNow` เด้งกลับเป็น `70.4`, `approvalNow` เด้งกลับเป็น `72.6`
  - ในทำนองเดียวกัน `btnSaveInlineCity` (`src/ui.js:7614–7624`) แก้ `troops`, `supplies.fuel`, `supplies.ammo` โดย **ไม่ตั้ง `st.logisticsDirty = true`** (ทั้งที่ `renderEditCities` ที่ `src/ui.js:3774` ตั้งให้) ทำให้ AI โลจิสติกส์และแคชกำลังรบไม่รับรู้การแก้ไขเลย
- **สาเหตุรากเหง้า (Root Cause):**
  - ฟังก์ชัน Inline Edit บนหน้า Entity Dossier (`ui.js:7598–7639`) ถูกเขียนแยกจาก Edit Hub หลักและไม่ได้เชื่อมเข้ากับ `Engine.applyPlayerEditCascade`, `st.logisticsDirty = true`, หรือการล้างแคช (`_summaryCache` / `_powerCache`)
- **แนวทางแก้ไข (Fix Recommendation):**
  - ให้ `btnSaveInlineState` เรียก `Engine.applyPlayerEditCascade(world, 'politics', st.id, { ... })`, ให้ `btnSaveInlineCity` ตั้ง `world.states[c.stateId].logisticsDirty = true` พร้อมล้างแคช, และให้ `btnSaveInlinePerson` เรียก `Engine.applyPlayerEditCascade(world, 'npc', n.id, { ... })` ให้เป็นมาตรฐานเดียวกับ Edit Hub หลัก

---

### `R2W4-05-07` — Edit Hub UI ขาดช่องแก้ไขหลัก 3 ด้านของ God-Sandbox (`regimeCategory`, `nuclear.warheads`, `city.stateId`/`isCapital`) ทั้งที่หัวข้อระบุว่า "แก้ไขระบอบ"

- **ระดับความรุนแรง:** P2
- **ประเภทความล้มเหลว:** Missing God-Sandbox UI Controls
- **ตำแหน่งโค้ดที่เกี่ยวข้อง:**
  - `renderEditStatesAndPolicies` (`src/ui.js:4438–4505`)
  - `renderEditCities` (`src/ui.js:3671–3778`)
- **หลักฐานการตรวจสอบโค้ด (`grep` ครอบคลุม 12,446 บรรทัดของ `src/ui.js`):**
  - บรรทัด `4438` แสดงหัวข้อ `⚖️ Political Simulation 2.0 — แก้ไขระบอบ เสถียรภาพรัฐบาลผสม ความภักดีกองทัพ และพลัง Factions` แต่ฟอร์มที่บรรทัด `4439–4463` มีเพียง 4 ช่อง (`inpStCoalition`, `inpStMilLoy`, `inpStLegit`, `inpStDoctrine`) — **ไม่มี `<select id="selStRegime">` สำหรับแก้ไข `st.regimeCategory`** และจากการค้นหา `regimeCategory` และ `warheads` ทั้งไฟล์ `src/ui.js` พบว่าถูกใช้เฉพาะการแสดงผลแบบ Read-Only (บรรทัด `2624, 3300, 3308, 5947, 9125–9429`) ไม่มี `<input>` หรือ `<select>` สำหรับแก้ไขเลย
  - ใน `renderEditCities` (`src/ui.js:3671–3778`) ไม่มีช่องเปลี่ยนเจ้าของเมือง (`city.stateId`) หรือปุ่มสลับสถานะเมืองหลวง (`city.isCapital`) ทำให้ผู้เล่นไม่สามารถทดลองโอนย้ายเมือง/เมืองหลวงจากหน้า UI ได้โดยตรง
- **แนวทางแก้ไข (Fix Recommendation):**
  - เพิ่ม `<select id="selStRegime">` (5 ระบอบ: `Democracy`, `Constitutional_Monarchy`, `One_Party`, `Authoritarian`, `Military_Junta`) และ `<input id="inpStWarheads">` ใน `renderEditStatesAndPolicies` พร้อมผูกเข้ากับ `applyPlayerEditCascade`
  - เพิ่ม `<select id="selCityOwner">` และ checkbox `isCapital` ใน `renderEditCities` ที่เรียกผ่าน `transferCityOwnership` (จาก `R2W4-05-03`)

---

## ลำดับความสำคัญในการแก้ไข (Pass-2 Remediation Priority)

1. **P0 ทันที:** แก้ `R2W4-05-02` (regex `/Defen[cs]e/i` + `category: 'MILITARY_DEFENSE'` ใน `btnNewAlliance` และ AI alliance), แก้ `R2W4-05-01` (เชื่อม `nuclear.warheads` เข้ากับ `calculateStateThreatPerceptionsV210`, ระบบคว่ำบาตรรายรอบ, และ `formTargetedResistanceCoalitionV210` โดยไม่ล็อก GDP ต่ำกว่าเป้าหมาย), และสร้าง `transferCityOwnership` + แก้ `holdsCapital` ใน `evaluateWarCapitulations` (`R2W4-05-03`)
2. **P1 ระยะถัดไป:** เพิ่ม Regime-Flip Cascade (`R2W4-05-04`) ที่ยุบสภา/แบนพรรค/กระตุ้นประท้วงและให้พันธมิตรประชาธิปไตยตอบโต้, เพิ่มตัวดัก Intra-Alliance War ใน `setDiplomaticStatus` & `runLivingAlliancesAndResistanceCycleV210` (`R2W4-05-05`), และเชื่อม Inline Entity Edit เข้ากับ `applyPlayerEditCascade` + `logisticsDirty` (`R2W4-05-06`)
3. **P2 เก็บงาน UI:** เพิ่มช่องแก้ไข `regimeCategory`, `nuclear.warheads`, และ `city.stateId`/`isCapital` ใน Edit Hub (`R2W4-05-07`)
