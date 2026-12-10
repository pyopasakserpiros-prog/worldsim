# รายงานการตรวจสอบซ้ำเชิงลึก Pass-2 (Forensic Re-Audit Report) — Auditor R2W1-01

**ขอบเขต:** Core Loop, RNG, Wrappers (16 ชั้น), Periodic Scheduling, State Lifecycle, Save/Load Determinism & Memory Retention (`src/engine.js` — 41,565 บรรทัด)  
**เป้าหมาย:** World 2026 `v2.7.1` (`/working_dir/c_e0709140ac013b10/world2026_dev/`) | **โหมด:** Read-Only Pass-2 Deep Forensic Re-Audit  
**วันที่ตรวจสอบ:** 2026-12-10  
**การคัดกรองไม่ให้ซ้ำ:** ตรวจสอบเทียบกับ `W1_01_core_loop_wrappers.md` (11 ประเด็น) และ `W1R_01_core_loop_wrappers.md` (10 ประเด็น) เรียบร้อยแล้ว — รายงานฉบับนี้บรรจุเฉพาะ **ประเด็นใหม่ที่ยืนยันได้จริงด้วยโค้ดและ Node.js Probes** เท่านั้น

---

## สรุปภาพรวม (Executive Summary)

จากการตรวจสอบเชิงลึกระดับ Forensic ด้วยการวิเคราะห์โครงสร้างโค้ดและการรัน Read-Only Node.js Probes (จำลองโลกจริง 1,095 Ticks / 3 ปี, ทดสอบ Save/Load Round-Trip Determinism, ทดสอบ State Unification Dangling References, สแกน `new SeededRNG(...)` ทั้งหมด 159 จุด และ Modulo Expressions ทั้งหมด 108 จุด) พบประเด็นใหม่ที่ยังไม่เคยถูกรายงานรวม **11 รายการ** (**P0:** 0 | **P1:** 5 | **P2:** 5 | **P3:** 1):

- **Dead Code ทางคณิตศาสตร์ในระบบยอมจำนนสงคราม (P1):** `evaluateWarCapitulations` ถูกเรียกเฉพาะเมื่อ `t % 3 === 1` แต่ภายในตรวจ `world.tick % 3 === 0` เพื่ออัปเดต `war.powerNow` ทำให้ `powerLoss === 0` ตลอดกาล และ Outcome B (Vassalization) เป็นไปไม่ได้ทางคณิตศาสตร์
- **Save/Load Round-Trip ทำลาย Determinism และกลายพันธุ์ NPC ทั้งโลก (P1):** การ Save แล้ว Load ผ่าน `migrateWorld` ทำให้ NPC ถึง **2,763 / 2,886 คน (95.7%)** ถูกสุ่มเปลี่ยนอุดมการณ์ และ **2,814 / 2,886 คน (97.5%)** ถูกเปลี่ยนค่าสายอาชีพ (`politicalTrack`) พร้อมสูญเสีย `grievance`/`humanThought` ถาวร ส่งผลให้ Timeline แยกสาขาทันทีภายใน 30 วันหลังโหลดเซฟ
- **Detached Clone & 1.82 MB Save Bloat ใน `states[*]._negCacheV230` (P1):** แคชภายใน `_negCacheV230` เก็บ Object NPC ตัวเต็ม 3 คนต่อรัฐ (180 คน) โดยไม่ถูก Strip ตอน Save ทำให้ไฟล์เซฟบวมถึง **1.82 MB** ที่ Tick 730 และหลัง Load จะแตกเป็น Detached Clone ที่ไม่ตรงกับ `world.npcs[id]` นานถึง 30 วัน
- **Dangling References ข้าม 9 ระบบย่อยใน `executeStateUnification` (P1):** เมื่อระบบอัตโนมัติ v2.7.1 รวมประเทศ เมืองของรัฐที่ถูกผนวกยังมี `originalOwnerId` เป็นรัฐที่ถูกลบไปแล้ว ทำให้กลายเป็น "เมืองถูกยึดครอง" ถาวร พร้อมทิ้งกองเรือ/กองทัพ/พันธมิตร/Coalition เป็น Zombie
- **บั๊ก RNG Seed คงที่, Collision จาก `.length` และ Side-Effect ใน Fallback (P1):** พบ 3 ฟังก์ชันที่ใช้ Seed คงที่/ไม่ผูก `world.seed`, 2 ฟังก์ชันที่แฮช `String(plot.id).length` แทน `hashStr(plot.id)` และ 2 ฟังก์ชันที่ทำ `++world.*.nextId` ในเงื่อนไข fallback ของ RNG
- **Reentrancy Locks ไม่มี `try/finally` + Memory Leaks 6 จุด + `_partyRelYearlyGainV260` ไม่เคยรีเซ็ต + ละเมิด Organic Emergence / Strict Neutrality (P2–P3):** พบขนาด Save JSON บวมจาก **13.2 MB → 20.2 MB** (+53%) ใน 3 ปี, โควต้าบังคับ Mid-Life Switch (`MIDLIFE_SWITCH_KINDS_V270`), และ Hardcode 7 มหาอำนาจ (รวม `'EU'` ที่ไม่มีอยู่จริง) ใน `advanceNuclearProgram`

---

## รายละเอียดประเด็นใหม่ที่ยืนยันได้จริง (Verified Pass-2 Findings)

### `R2W1-01-01` — Dead Code ทางคณิตศาสตร์ใน `evaluateWarCapitulations` (`t % 3 === 1` ขัดกับ `world.tick % 3 === 0`) ทำให้ `war.powerNow` ไม่เคยถูกคำนวณและระบบ Vassalization ไม่มีวันเกิดตลอดกาล
**ระดับความรุนแรง:** P1  
**หมวดหมู่:** Code Bug / Mathematical Dead Code / Domino Effect  
**ตำแหน่งในโค้ด:**
- `src/engine.js:L7805` (`stepDay` v1.6.0 wrapper)
- `src/engine.js:L6992-7029` (`evaluateWarCapitulations`)

**หลักฐาน (Evidence):**
ที่ `L7805` ใน `stepDay` v1.6.0:
```js
if (t % 3 === 1) evaluateWarCapitulations(world, rng);
```
แต่ภายใน `evaluateWarCapitulations` (`L7002-7005`, `L7012`, `L7019`, `L7024`):
```js
if (world.tick % 3 === 0) {
  war.powerNow = { [A.id]: getWarPowerNow(world, A.id), [D.id]: getWarPowerNow(world, D.id) };
}
const pn = war.powerNow || war.startPower;
...
const powerLoss = 1 - (pn[L.id] || 0) / Math.max(1, war.startPower[L.id] || 1);
...
// Outcome B — vassalization
if (powerLoss > 0.5 && lostPct >= 0.4 && L.stability < 30 && L.warExhaustion > 80 && ...) {
  applyVassalization(world, war, W, L);
```
จากการสแกนทั้งไฟล์ `src/engine.js` ยืนยันว่า `evaluateWarCapitulations` ถูกเรียกจากจุดเดียวคือ `L7805` และไม่มีฟังก์ชันอื่นใดในระบบที่กำหนดค่า `war.powerNow`

**สาเหตุ (Root Cause):**
เมื่อฟังก์ชันถูกเรียกเฉพาะเมื่อ `t % 3 === 1` เงื่อนไข `world.tick % 3 === 0` จึงเป็นเท็จ 100% ตลอดกาล `war.powerNow` เป็น `undefined` เสมอ ทำให้ `pn` ตกกลับไปใช้ `war.startPower` และค่า `powerLoss` เท่ากับ `1 - startPower / startPower = 0` เสมอ

**ผลกระทบแบบโดมิโน (Domino Impact):**
1. **Outcome B (`applyVassalization`, `L7019`)** ที่ต้องใช้ `powerLoss > 0.5` กลายเป็น Dead Code 100% — ไม่มีประเทศใดในโลกสามารถยอมจำนนเป็นรัฐบริวารจากความพ่ายแพ้ทางทหารได้
2. **Outcome A (`applyReparationsPeace`, `L7024`)** เงื่อนไข `powerLoss >= 0.25` ตายสนิท ทำให้ประเทศที่กองทัพถูกทำลายย่อยยับ 99% แต่ยังไม่เสียเมืองครบ 25% ไม่สามารถเจรจาสงบศึกชดใช้ค่าปฏิกรรมได้ ส่งผลให้สงครามยืดเยื้อผิดธรรมชาติจนกว่าจะครบ 360 วันเพื่อ White Peace

**แนวทางแก้ไข (Recommended Fix):**
ลบเงื่อนไข `if (world.tick % 3 === 0)` ที่ `L7002` ออก (เพราะฟังก์ชันเองก็รันทุก 3 วันอยู่แล้วที่ `t % 3 === 1`) เพื่อให้ `war.powerNow` ถูกอัปเดตทุกครั้งที่ประเมินการยอมจำนน

---

### `R2W1-01-02` — Save/Load Round-Trip ทำลาย Determinism และสุ่มเปลี่ยนอุดมการณ์/สายอาชีพของ NPC ถึง 95.7%–97.5% ทั้งโลก (`2,763–2,814 / 2,886` คน)
**ระดับความรุนแรง:** P1  
**หมวดหมู่:** Save/Load Data Corruption / Determinism Failure  
**ตำแหน่งในโค้ด:**
- `src/engine.js:L2963-2998` (`serializeWorldForSave`)
- `src/engine.js:L8728-8730` (`ensureNPCDeepProfileV170`)
- `src/engine.js:L9241` (`ensureWorldSystemsV170`)
- `src/engine.js:L10176-10181` (`migrateWorld` v1.7.0)

**หลักฐาน (Evidence):**
จากการรัน Read-Only Node.js Probe จำลองโลก 10 วัน แล้ว Save → Load (`migrateWorld(JSON.parse(serializeWorldForSave(w)))`) เทียบกับการรันต่อเนื่องอีก 30 วัน (`tick 10 → 40`):
- **NPC ที่อุดมการณ์กลายพันธุ์ (`militaryIdeology` / `economicIdeology`):** `2,763 / 2,886` คน (**95.7%**)
- **NPC ที่ค่า `politicalTrack` กลายพันธุ์:** `2,814 / 2,886` คน (**97.5%**) — ตัวอย่าง `NPC_1000`: `politicalTrack: 69 → 94`, `adminTrack: 83 → 68`, `militaryIdeology: Maritime & Air Deterrence → Combined Arms Maneuver`, `economicIdeology: Welfare & Infrastructure → Resource Sovereign`
- **ฟิลด์ที่สูญหายถาวร (4 ฟิลด์):** `grievance`, `humanThought`, `lastDecisionAction`, `lastDecisionReason`
- **Timeline Divergence ที่ Tick 40:** `chronicle.length: 171 vs 170` และ `chronicle[0].text` แตกต่างกันโดยสิ้นเชิง

**สาเหตุ (Root Cause):**
1. `serializeWorldForSave` (`L2968-2993`) ลบฟิลด์โปรไฟล์เชิงลึกของ NPC กว่า 40 ฟิลด์ (`politicalTrack`, `militaryTrack`, `adminTrack`, `businessTrack`, `militaryIdeology`, `economicIdeology`, `politicalIdeology`, `charisma`, `discipline`, `administrativeAbility`, `diplomaticAbility`, `grievance`, `humanThought` ฯลฯ) เพื่อลดขนาด JSON โดยคาดหวังว่า `migrateWorld` จะสร้างคืนให้เหมือนเดิม
2. แต่ตอนสร้างโลกใหม่ (`createInitialWorld`), `ensureWorldSystemsV170` (`L9241`) ส่ง RNG ลำดับต่อเนื่องตัวเดียว (`new SeededRNG(seed + 170)`) วนสร้างโปรไฟล์ทีละ NPC ขณะที่ตอนโหลดเซฟ (`migrateWorld`) ลำดับการบริโภค RNG เปลี่ยนไปหรือตกกลับไปใช้ `new SeededRNG((world.seed || 2026) + hashStr(npc.id))` ที่ `L8730` ทำให้ตัวเลขสุ่มที่สร้างคืนมา **ไม่ตรงกับค่าเดิมเกือบทั้งโลก** และค่าบางตัว (`grievance`, `humanThought`) ไม่ได้ถูกสร้างคืนเลย

**ผลกระทบแบบโดมิโน (Domino Impact):**
ทุกครั้งที่ผู้ใช้ Save และ Reload เกม ผู้นำประเทศ แม่ทัพ และนักการเมืองเกือบทั้งโลกจะ "เปลี่ยนนิสัยและอุดมการณ์" ทันที ทำให้การตัดสินใจทางการเมือง สงคราม และเส้นทางประวัติศาสตร์แยกออกจากไทม์ไลน์เดิมโดยสมบูรณ์

**แนวทางแก้ไข (Recommended Fix):**
ให้ `ensureNPCDeepProfileV170` ใช้ Per-NPC Deterministic Seed (`new SeededRNG(((world.seed ?? 2026) + hashStr(npc.id)) >>> 0)`) เหมือนกันทั้งใน `createInitialWorld` และ `migrateWorld` (ไม่ใช้ shared sequential `rng` ข้าม NPC) และเก็บฟิลด์ที่มีการเปลี่ยนแปลงตามเวลาจริง (`grievance`, `lastDecisionAction`, `lastDecisionReason` และค่า track/ideology ที่ถูกแก้ไขจากเหตุการณ์) ไว้ใน Save JSON แทนการลบทิ้ง

---

### `R2W1-01-03` — `states[*]._negCacheV230` ฝัง Object NPC ตัวเต็ม 180 คนลง Save JSON (+1.82 MB) และแตกเป็น Detached Clone หลัง Load ทำให้ Mutation สูญหายเงียบ 30 วัน
**ระดับความรุนแรง:** P1  
**หมวดหมู่:** Memory Leak / Reference Detachment / Save Bloat  
**ตำแหน่งในโค้ด:**
- `src/engine.js:L16797-16834` (`pickNegotiatorsV230`)
- `src/engine.js:L2912-2932` (`serializeWorldForSave`)

**หลักฐาน (Evidence):**
1. ที่ `L16824-16832`:
   ```js
   const resObj = {
     headId: head ? head.id : null,
     chiefId: chief ? chief.id : null,
     hardlinerId: hardliner ? hardliner.id : null,
     head, chief, hardliner // <-- ฝัง Object NPC ตัวเต็ม 3 ตัวต่อรัฐ!
   };
   st._negCacheV230 = { tick: world.tick || 0, res: resObj };
   ```
2. ผลวัดจริงจาก Node.js Probe:
   - `states[*]._negCacheV230` มีขนาด **984.1 KB** ที่ Tick 0 และบวมเป็น **1,816.3 KB (1.82 MB)** ที่ Tick 730 เพราะเก็บ NPC ตัวเต็มพร้อม `actionLogV270`, `relationships`, `memories` โดยไม่ผ่านการ Strip ใน `serializeWorldForSave` (`L2963` วน Strip เฉพาะ `clone.npcs`)
   - หลัง `migrateWorld(JSON.parse(serializeWorldForSave(w)))`:
     - `c.head === loaded.npcs[c.headId]` → **`false`**
     - `c.chief === loaded.npcs[c.chiefId]` → **`false`**
     - `c.hardliner === loaded.npcs[c.hardlinerId]` → **`false`**
3. นอกจากนี้ที่ `L16804` ตรวจเฉพาะ `getValidNpc(c.headId)` และ `getValidNpc(c.chiefId)` แต่ **ไม่ตรวจ `c.hardlinerId`** ทำให้ฮาร์ดไลน์เนอร์ที่ตายหรือเกษียณแล้วยังถูกคืนค่าจากแคชได้นานถึง 30 วัน

**สาเหตุ (Root Cause):**
แคชชั่วคราวเก็บ Direct Object References แทนที่จะเก็บเฉพาะ IDs และ `serializeWorldForSave` ลบเฉพาะแคชระดับบนสุด (`world._summaryCache`, `world._stateBuckets`, `world._powerCache`, `world._reportsCache`) โดยไม่ลบ `st._negCacheV230`

**ผลกระทบแบบโดมิโน (Domino Impact):**
1. ไฟล์เซฟมีขนาดใหญ่เกินจำเป็นเกือบ **2 MB** จากข้อมูล NPC ซ้ำซ้อนที่ไม่ถูกบีบอัด
2. ภายใน 30 วันหลังโหลดเซฟ ทุกฟังก์ชันที่เรียก `pickNegotiatorsV230` แล้วแก้ไข `neg.head` / `neg.chief` / `neg.hardliner` (เช่น บันทึกความทรงจำ, ปรับความสัมพันธ์, ปรับความเครียด) จะเขียนลงบน Detached Clone แล้วหายสาบสูญเมื่อแคชหมดอายุ

**แนวทางแก้ไข (Recommended Fix):**
เก็บเฉพาะ `{ tick, headId, chiefId, hardlinerId }` ใน `st._negCacheV230` แล้ว Resolve เป็น `world.npcs[id]` ทุกครั้งที่อ่าน (พร้อมตรวจ `getValidNpc(c.hardlinerId)` ด้วย) และเพิ่มการลบ `delete st._negCacheV230` ใน `serializeWorldForSave`

---

### `R2W1-01-04` — `executeStateUnification` (ถูกเรียกอัตโนมัติใน v2.7.1) ลบ `world.states[stB.id]` แต่ทิ้ง Dangling References ใน 9 ระบบย่อย ทำให้เมืองที่รวมชาติกลายเป็น "ดินแดนถูกยึดครอง" และกองทัพเป็น Zombie
**ระดับความรุนแรง:** P1  
**หมวดหมู่:** State Lifecycle Integrity / Orphaned Entities  
**ตำแหน่งในโค้ด:**
- `src/engine.js:L4457-4547` (`executeStateUnification`)
- `src/engine.js:L40984` (`runAutonomousFullAgencyCycleV271`)

**หลักฐาน (Evidence):**
จากการทดสอบ `executeStateUnification(w, 'DE', 'NL')` ด้วย Read-Only Node.js Probe พบ Dangling References ถึง `'NL'` (ซึ่งถูกลบออกจาก `world.states` ที่ `L4537`) หลงเหลือใน **9 ระบบย่อย**:
1. `world.cities` (5 เมือง: `CITY_EU_BR`, `CITY_EU_AMS`, `CITY_NL_RTM`, `CITY_NL_EIN`, `CITY_NL_ANT`): `c.originalOwnerId` และ `c.currentOwnerId` ยังเป็น `'NL'` (อัปเดตเฉพาะ `c.stateId = stA.id` ที่ `L4488`)
2. `world.navies['NL']` (1), `world.airForces['NL']` (1), `world.armies.ARMY_NL_1/2` (2), `world.ships.SHIP_NL_*` (3), `world.militaryUnits` (4): กองทัพและเรือรบของรัฐที่รวมชาติยังคง `stateId: 'NL'` ไม่ถูกโอนให้ `'DE'`
3. `world.alliances` (2 พันธมิตร): `members` ยังมี `'NL'` ค้างอยู่
4. `world.partyV260.coalitions`: ยังมี Coalition ของ `'NL'` ค้างอยู่
5. `world.states[*].threatPerception['NL']`: รัฐที่เหลือทั้ง 59 รัฐยังมี key `'NL'` ค้างใน `threatPerception`
6. `world.dynasties`: ตระกูล `NL_*` (24 ตระกูล) ยังมี `stateId: 'NL'`
7. `world.npcs`: `nationality` และ `kinV250.spouse.originStateId` ยังชี้ `'NL'`
8. `world._summaryCache['NL']` และ `world._stateBuckets.map['NL']`: แคชยังไม่ถูก Invalidate

**สาเหตุ (Root Cause):**
`executeStateUnification` ถูกเขียนตั้งแต่ v1.2.0 และได้รับการอัปเดตเพียงบางส่วน (`L4516-4535`) แต่ไม่ได้โอน `cities.originalOwnerId/currentOwnerId`, กองกำลัง v1.5 (`navies`/`airForces`/`armies`/`ships`/`militaryUnits`), `alliances`, `threatPerception`, `partyV260.coalitions`, `dynasties` และไม่ล้าง Cache

**ผลกระทบแบบโดมิโน (Domino Impact):**
เมื่อ `syncCityIndex` (`L6137`) และ `runOccupationTick` (`L6419`) ทำงานใน Tick ถัดไป เมืองทั้ง 5 ของประเทศที่สมัครใจรวมชาติกันจะถูกตรวจพบว่า `c.stateId !== c.originalOwnerId` แล้วกลายเป็น **เมืองถูกยึดครอง (`isOccupied = true`)** ก่อความไม่สงบและกลุ่มกบฏต่อต้านรัฐสหพันธรัฐของตนเองตลอดกาล ขณะที่กองทัพและเรือรบของรัฐรองหายไปจากกำลังรบจริงกลายเป็น Zombie

**แนวทางแก้ไข (Recommended Fix):**
ใน `executeStateUnification` ให้: (1) อัปเดต `c.originalOwnerId = stA.id; c.currentOwnerId = stA.id; c.isOccupied = false; c.assimilation = 100;` สำหรับเมืองที่ผนวก; (2) โอน/รวม `armies`, `navies`, `airForces`, `ships`, `militaryUnits`, `dynasties`, `partyV260.coalitions` จาก `stB.id → stA.id`; (3) ลบ `stB.id` ออกจาก `alliances[*].members` และ `states[*].threatPerception`; (4) ล้าง `_summaryCache`, `_stateBuckets`, `_powerCache`, `_reportsCache`

---

### `R2W1-01-05` — บั๊ก RNG Seed คงที่/ละเลย `world.seed`, Collision จาก `String(plot.id).length`, Side-Effect เพิ่ม `nextId` ใน RNG Fallback และจุดอ่อนใน `SeededRNG`
**ระดับความรุนแรง:** P1  
**หมวดหมู่:** RNG Determinism / Seed Collision / Side-Effect Bug  
**ตำแหน่งในโค้ด:**
- `src/engine.js:L22784` (`rollCoverUpV240`)
- `src/engine.js:L22830` (`rollVerdictV240`)
- `src/engine.js:L36885` (`getAntiImmigrationPartyForStateV260`)
- `src/engine.js:L23870` (`rollAssassinationAttributionV240`) & `L23983` (`resolveAssassinationV240`)
- `src/engine.js:L28799` (`spawnTerrorAttackV250`) & `L29350` (`selectBestCandidateForRole`)
- `src/engine.js:L430-439` (`SeededRNG`)

**หลักฐาน (Evidence):**
จากการสแกน `new SeededRNG(...)` ทั้งหมด **159 จุด** ใน `src/engine.js` พบความบกพร่องเชิงระบบ 4 ประเภท:
1. **ละเลย `world.seed` และ `world.tick` (Constant/Input-Only Seed):**
   - `L22784` (`rollCoverUpV240`): `rng = new SeededRNG(2026 + Math.round(mediaControl * 17 + publicOutrage * 31));`
   - `L22830` (`rollVerdictV240`): `rng = new SeededRNG(202606 + Math.round(evidence * 37 + publicOutrage * 13));`
   - `L36885` (`getAntiImmigrationPartyForStateV260`): `const r = rngInstance || new SeededRNG(2026);` (Seed คงที่ `2026` ตลอดกาล)
2. **Hash Collision จากการใช้ `.length` แทน `hashStr(...)`:**
   - `L23870` (`rollAssassinationAttributionV240`): `new SeededRNG((world && world.seed ? world.seed : 2026) + ((plot && plot.id ? String(plot.id).length : 1) * 919))` — ไม่มีทั้ง `world.tick` และ `hashStr`! แผนลอบสังหารทุกแผนที่ ID ยาวเท่ากัน (เช่น `PLOT_2026_1` ถึง `PLOT_2026_9` ยาว 11 อักขระเท่ากันทั้งหมด) ได้ **RNG Stream เดียวกัน 100%**
   - `L23983` (`resolveAssassinationV240`): ใช้ `String(plot.id).length * 41` ในลักษณะเดียวกัน
3. **Side-Effect เปลี่ยนแปลง State โลกใน Fallback Expression:**
   - `L28799`: `const rng = opts.rng || new SeededRNG(... + (++world.undergroundV250.nextId) * 17);`
   - `L29350`: `const rng = rngInstance || new SeededRNG(... + (++world.kinV250.nextId) * 29 + ...);`
   หากผู้เรียกส่ง `rngInstance` เข้ามา `nextId` จะไม่ถูกบวก แต่หากไม่ส่ง `nextId` จะถูกบวกเพิ่ม เปลี่ยนลำดับ ID ทั้งระบบ
4. **จุดอ่อนใน `SeededRNG` (`L432`, `L435`):**
   - `this.seed = seed >>> 0;` หากส่ง String Seed ที่ไม่ใช่ตัวเลข (เช่น `'world-alpha'`) จะถูกแปลงเป็น `0` ทั้งหมดเกิด 100% Collision
   - `let t = (this.seed += 0x6d2b79f5);` ไม่ใส่ `>>> 0` ครอบ `this.seed` ทำให้ค่าสะสมโตเป็น Float64 และสูญเสียความแม่นยำหลังเรียกเกิน ~4.9 ล้านครั้งบน Instance เดียว

**ผลกระทบแบบโดมิโน (Domino Impact):**
ผลการตัดสินคดีอื้อฉาว การปิดข่าว การสืบสวนหาผู้บงการลอบสังหาร (True Sponsor vs False Flag) และการเลือกพรรคต้านผู้อพยพซ้ำรูปแบบเดิมอย่างผิดธรรมชาติข้ามโลก/ข้ามเหตุการณ์ และ Unit Tests ที่ส่ง `rngInstance` เข้า `selectBestCandidateForRole` จะได้ ID sequence ไม่ตรงกับโหมดรันจริง

**แนวทางแก้ไข (Recommended Fix):**
- แทนที่ `String(plot.id).length` ด้วย `hashStr(String(plot.id))` และบวก `(world.tick || 0)` ใน `L23870`, `L23983`
- ผูก `world.seed` และ `world.tick` ใน `L22784`, `L22830`, `L36885`
- เลิกใช้ `++world.*.nextId` ใน RNG fallback (`L28799`, `L29350`) โดยใช้ค่าอ่านอย่างเดียวหรือ `hashStr`
- ปรับ `SeededRNG` ให้รองรับ String Seed ผ่าน `hashStr` และใช้ `this.seed = (this.seed + 0x6d2b79f5) >>> 0`

---

### `R2W1-01-06` — Reentrancy Guard Flags 4 จุดไม่มี `try/finally` และถูก Serialize ลงไฟล์เซฟ เสี่ยง Deadlock ระบบถาวรเมื่อเกิด Exception
**ระดับความรุนแรง:** P2  
**หมวดหมู่:** Exception Safety / State Lifecycle  
**ตำแหน่งในโค้ด:**
- `src/engine.js:L5180-5568` (`world._inEnsureDeepV150`)
- `src/engine.js:L7791-7795` (`world._inTick160`)
- `src/engine.js:L29331-29333` (`world._inHandleSuccessionV250`)
- `src/engine.js:L31311-31316` (`w._inSyncLegacyParliamentV260`)
- `src/engine.js:L2912-2932` (`serializeWorldForSave`)

**หลักฐาน (Evidence):**
ทั้ง 4 จุดตั้งค่า Flag เป็น `true` แล้วคืนเป็น `false` นอก `finally`:
```js
// L7791-7795
world._inTick160 = true;
_origStepDayV160(world, rngInstance);
world._inTick160 = false;
```
และจากการตรวจสอบ Save JSON จริงที่ Tick 365 พบว่า Flag ทั้ง 4 ตัว (`world._inEnsureDeepV150`, `world._inTick160`, `world._inHandleSuccessionV250`, `world._inSyncLegacyParliamentV260`) ถูกบันทึกลงไฟล์เซฟทั้งหมด

**สาเหตุ (Root Cause):**
ขาดบล็อก `try { ... } finally { flag = false; }` และ `serializeWorldForSave` ไม่ได้ลบ transient `_in*` flags ออก

**ผลกระทบแบบโดมิโน (Domino Impact):**
หากเกิด Runtime Exception ระหว่างรันระบบใดระบบหนึ่ง (เช่น เซฟเสียหายบางส่วนหรือ Edge Case ในสงคราม/การสืบราชสันตติวงศ์) Flag จะค้างที่ `true` ถาวรและอาจถูกบันทึกลง Auto-Save ทำให้การซิงก์กองทัพ การสืบราชสันตติวงศ์ หรือการซิงก์รัฐสภา **หยุดทำงานถาวรตลอดไป**

**แนวทางแก้ไข (Recommended Fix):**
ครอบทั้ง 4 จุดด้วย `try { ... } finally { world._in... = false; }` และลบ/รีเซ็ต Flag `_in*` ทั้งหมดใน `serializeWorldForSave` และ `migrateWorld`

---

### `R2W1-01-07` — Memory & Save-File Bloat ไม่จำกัดขนาดใน 6 โครงสร้างหลัก + การ Serialize ซ้ำซ้อน 4 เท่าของ `globalFinancialSystem`/`globalFinance` และ `world._lastDebutNpcsV260`
**ระดับความรุนแรง:** P2  
**หมวดหมู่:** Memory Retention Leak / Save File Bloat  
**ตำแหน่งในโค้ด:**
- `src/engine.js:L13267-13268` (`world.globalFinance = world.globalFinancialSystem`, `recentCurrencyOps = financialTransactionsLog`)
- `src/engine.js:L13862-13954` (`world.theaterCommands` — 0 จุด prune)
- `src/engine.js:L11754-11772` (`world.spyNetworks` — 0 จุด prune)
- `src/engine.js:L17119+` (`world.summitV230.cooldowns` — 0 จุด prune)
- `src/engine.js:L25993`, `L26159`, `L36191` (`world._lastDebutNpcsV260` — ไม่เคยล้าง/ไม่ Strip)
- `src/engine.js:L2912-2999` (`serializeWorldForSave` — ไม่จำกัด `actionLedgerV270` และ `npcs[*].actionLogV270`)

**หลักฐาน (Evidence):**
จากการรันจำลองจริง 1,095 Ticks (3 ปี) ขนาด Save JSON พุ่งจาก **13,193 KB (13.2 MB) → 20,235 KB (20.2 MB)** (+7.0 MB หรือ +53% ใน 3 ปี):
1. **`world.globalFinancialSystem` / `world.globalFinance`:** ใน RAM เป็น Reference เดียวกัน แต่ `JSON.stringify` แตกออกเป็น 2 ชุด และภายในมี `recentCurrencyOps === financialTransactionsLog` ทำให้บันทึก Log ซ้ำ **4 เท่า** (`33.7 KB × 2` ที่ Tick 730)
2. **`world.theaterCommands`:** `0 → 12 → 24` รายการ (+26 KB ใน 2 ปี) — ไม่เคยลบเมื่อสงครามจบ (0 prune lines)
3. **`world.spyNetworks`:** `0 → 18 → 38` รายการ — ไม่เคยลบเครือข่ายเก่าที่หมดบทบาท (0 prune lines)
4. **`world.summitV230.cooldowns`:** `0 → 28 → 62` keys — ไม่เคยลบ key ที่ cooldown หมดอายุแล้ว (โตได้ถึง 1,770 keys)
5. **`world._lastDebutNpcsV260`:** เก็บ Object NPC ตัวเต็มที่เพิ่งเดบิวต์ (+11.1 KB ใน Save JSON) และไม่เคยถูกล้างหลังใช้งานที่ `L36191`
6. **`world.actionLedgerV270` (+966 KB) & `npcs[*].actionLogV270` (+1,750 KB):** รวมกันกินพื้นที่ถึง **+2.72 MB** ใน 2 ปี เพราะ `serializeWorldForSave` ตัดเฉพาะ `chronicle` (100) และ `logisticsLog` (60) แต่ปล่อย `actionLedgerV270` (1,500 รายการ) และ `npcs[*].actionLogV270` (สูงสุด 20 × 2,800 = 56,000 รายการ) ไว้เต็มจำนวน
7. **`world.kinV250.houses`:** โตจาก `1,757 → 1,935` (+178 ตระกูลใน 3 ปี, +102.4 KB) โดยตระกูลที่สิ้นสายไม่เคยถูกบีบอัด

**ผลกระทบแบบโดมิโน (Domino Impact):**
เมื่อเล่นระยะยาว 10–30 ปี ไฟล์เซฟจะทะลุขีดจำกัด `localStorage` ของเบราว์เซอร์ (5–10 MB) และทำให้ `JSON.stringify`/`JSON.parse` เกิดอาการค้าง (GC Pause) รุนแรง

**แนวทางแก้ไข (Recommended Fix):**
- ใน `serializeWorldForSave`: ลบ alias `clone.globalFinance`, ลบ `clone.globalFinancialSystem.recentCurrencyOps`, ลบ `clone._lastDebutNpcsV260`, ตัด `clone.actionLedgerV270` เหลือ 150–200 รายการล่าสุด และตัด `npc.actionLogV270` เหลือ 3–5 รายการสำหรับ Tier 3+ (และ `[]` สำหรับ Tier 1–2)
- เพิ่มการทำความสะอาด `theaterCommands` ของสงครามที่จบแล้ว, ลบ `summitV230.cooldowns` ที่หมดอายุ, และจำกัดเพดาน `spyNetworks` ใน `compressWorldHistoryAndChronicle`

---

### `R2W1-01-08` — `st._partyRelYearlyGainV260` ไม่เคยถูกรีเซ็ตประจำปี ทำให้ระบบเชื่อมโยงพรรคพี่น้องกับการทูตหยุดทำงานถาวรหลังครบเพดาน ±8.0
**ระดับความรุนแรง:** P2  
**หมวดหมู่:** Logic Bug / Missing Annual Reset  
**ตำแหน่งในโค้ด:**
- `src/engine.js:L34509-34524` (`applyLinkPartyForeignRelationsV260`)

**หลักฐาน (Evidence):**
ที่ `L34509-34515`:
```js
if (!stA._partyRelYearlyGainV260) stA._partyRelYearlyGainV260 = {};
if (!stB._partyRelYearlyGainV260) stB._partyRelYearlyGainV260 = {};
const curYrGain = stA._partyRelYearlyGainV260[stB.id] || stB._partyRelYearlyGainV260[stA.id] || 0;
if (Math.abs(curYrGain + delta) <= 8.0) {
  const nextGain = Math.round((curYrGain + delta) * 100) / 100;
  stA._partyRelYearlyGainV260[stB.id] = nextGain;
  stB._partyRelYearlyGainV260[stA.id] = nextGain;
```
จากการค้นหาทั่วทั้งไฟล์ 41,565 บรรทัด พบว่า `_partyRelYearlyGainV260` ปรากฏ **เฉพาะบรรทัด `34509–34515` เท่านั้น** ไม่มีการรีเซ็ตเป็น `{}` ใน `runAnnualGenerationalAndCareerCycle` หรือเมื่อขึ้นปีใหม่ (`world.dayOfYear === 1`) แต่อย่างใด

**สาเหตุ (Root Cause):**
ออกแบบให้เป็นเพดานรายปี (`YearlyGain`) และเก็บสะสมลง State Object (แถมถูก Save ลง JSON ด้วยขนาด ~18.6 KB) แต่ลืมเขียนโค้ดล้างค่าตอนขึ้นปีใหม่

**ผลกระทบแบบโดมิโน (Domino Impact):**
ภายใน ~1.5–2 ปี คู่ประเทศที่มีพรรครัฐบาลอุดมการณ์ใกล้เคียงหรือตรงข้ามกันจะชนเพดาน `±8.0` แล้วกลไก `PARTY_FOREIGN_RELATIONS` จะ **ตายสนิทถาวรตลอดอายุที่เหลือของโลก** ไม่สามารถสะท้อนการเปลี่ยนขั้วรัฐบาลในอนาคตได้

**แนวทางแก้ไข (Recommended Fix):**
เก็บ `st._partyRelYearlyGainYearV260 = world.year` แล้วรีเซ็ต `st._partyRelYearlyGainV260 = {}` อัตโนมัติเมื่อ `st._partyRelYearlyGainYearV260 !== world.year` (และลบออกจาก Save JSON หรือรีเซ็ตเมื่อขึ้นปีใหม่)

---

### `R2W1-01-09` — ละเมิด 100% Organic Emergence: โควต้าบังคับสุ่มเปลี่ยนเส้นทางชีวิตกลางคัน (`MIDLIFE_SWITCH_KINDS_V270` Least-Count Fallback) ใน `runQuarterlyMidLifeSwitchReviewV270`
**ระดับความรุนแรง:** P2  
**หมวดหมู่:** Organic Emergence Violation / Artificial Quota Forcing  
**ตำแหน่งในโค้ด:**
- `src/engine.js:L40108-40129` (`runQuarterlyMidLifeSwitchReviewV270`)

**หลักฐาน (Evidence):**
ที่ `L40125-40129`:
```js
// Ensure all 6 switch kinds occur naturally across multi-year runs
if (!chosenKind && rng.chance(0.035)) {
  const leastKind = MIDLIFE_SWITCH_KINDS_V270.slice().sort((a, b) => (lp.switchCounts[a] || 0) - (lp.switchCounts[b] || 0))[0];
  chosenKind = leastKind;
}
```

**สาเหตุ (Root Cause):**
แม้จะมีเงื่อนไขเชิงอินทรีย์ครบ 6 รูปแบบที่ `L40111-40123` (เจ้าสัวตั้งพรรค, เจ้าหน้าที่พัวพันอื้อฉาว, นายพลเกษียณ, นักการเมืองเบื่อการเมือง, นักวิชาการเป็นรัฐมนตรี, ผู้ลี้ภัย/ทายาทถูกตัดมรดก) แต่โค้ดกลับใส่ Fallback บังคับสุ่ม `3.5%` ให้เลือกประเภทที่มี `switchCounts` น้อยที่สุดมายัดเยียดให้ NPC ที่ **ไม่ผ่านเงื่อนไขธรรมชาติแม้แต่ข้อเดียว** เพียงเพื่อให้ครบโควต้า 6 ประเภทในการทดสอบระยะยาว

**ผลกระทบแบบโดมิโน (Domino Impact):**
เกิดเหตุการณ์ขัดความสมจริง เช่น NPC พลเรือนธรรมดาที่ไม่ได้มีข่าวอื้อฉาวถูกบังคับเข้าเส้นทาง `SCANDAL_OFFICIAL_TO_EXILE_OR_FOUNDER` หรือ NPC ที่ไม่ใช่นายพลถูกบังคับเข้า `GENERAL_TO_PATRON_OR_DEFENSE_CHAIR` ทำลายความน่าเชื่อถือของ Chronicle และหลัก 100% Organic Emergence

**แนวทางแก้ไข (Recommended Fix):**
ลบบล็อก Fallback `L40126-40129` ออกทั้งหมด และหากต้องการให้แต่ละรูปแบบเกิดได้จริงตามธรรมชาติ ให้ปรับจูนน้ำหนักเงื่อนไขจริงที่ `L40111-40123` แทนการบังคับโควต้า

---

### `R2W1-01-10` — ละเมิด Strict Neutrality: Hardcode รายชื่อ 7 มหาอำนาจ (รวม `'EU'` ที่ถูกยุบแล้ว) ใน `advanceNuclearProgram`, Fallback `'US'` ใน `rollAssassinationAttributionV240` และ Insertion-Order Tie-Break ใน `getRivalId` (v2.7.1)
**ระดับความรุนแรง:** P2  
**หมวดหมู่:** Strict Neutrality Violation / Hardcoded Country IDs & Order Bias  
**ตำแหน่งในโค้ด:**
- `src/engine.js:L4572-4575` (`advanceNuclearProgram`, ถูกเรียกอัตโนมัติจาก `L40916`)
- `src/engine.js:L23893` (`rollAssassinationAttributionV240`)
- `src/engine.js:L40785-40801` (`getRivalId` ใน `runAutonomousFullAgencyCycleV271`)

**หลักฐาน (Evidence):**
1. **`advanceNuclearProgram` (`L4572`):**
   ```js
   ['US', 'EU', 'CN', 'RU', 'DE', 'FR', 'GB'].forEach((spId) => {
     if (spId !== st.id && world.states[spId] && st.relations[spId]?.status !== 'Alliance') {
       if (!nuc.sanctionedBy.includes(spId)) nuc.sanctionedBy.push(spId);
       if (typeof imposeTradeMeasureV230 === 'function') { ... }
   ```
   ล็อกชื่อประเทศ 7 ประเทศแบบตายตัว (รวม `'EU'` ซึ่งไม่เหลือใน `world.states` ตั้งแต่ v2.1.0) ในขณะที่มหาอำนาจทางเศรษฐกิจ/นิวเคลียร์อื่น (เช่น `'IN'`, `'JP'`, `'PK'`, `'BR'`) หรือรัฐที่เติบโตขึ้นมาเป็นมหาอำนาจในอนาคตจะไม่มีวันคว่ำบาตรอัตโนมัติ
2. **`rollAssassinationAttributionV240` (`L23893`):**
   ```js
   return { kind: 'FALSE_FLAG', attributedStateId: rivalId || 'US' };
   ```
   หากไม่พบคู่แข่งในลิสต์ จะโยนความผิดป้ายสีให้ `'US'` แบบ Hardcode
3. **`getRivalId` (`L40785-40801`) ใน `runAutonomousFullAgencyCycleV271`:**
   ```js
   for (let i = 0; i < activeStates.length; i++) {
     ...
     if (sc < bestScore) { bestScore = sc; bestId = o.id; }
   }
   ```
   ใช้การเปรียบเทียบ `<` ตามลำดับ Key Insertion Order ของ `world.states` ทำให้เมื่อคู่แข่งหลายประเทศมีคะแนนความสัมพันธ์ต่ำเท่ากัน รัฐที่อยู่ดัชนีต้นๆ (`TH`, `US`, `CN`, `RU`...) จะถูกเลือกเป็นเป้าหมายปฏิบัติการไซเบอร์ ข่าวกรอง และสงครามตัวแทนซ้ำๆ ก่อนรัฐดัชนีท้ายเสมอ

**ผลกระทบแบบโดมิโน (Domino Impact):**
สร้างความไม่สมมาตรทางภูมิรัฐศาสตร์ที่ผูกกับรหัสประเทศตายตัวและลำดับคีย์ใน Object แทนที่จะคำนวณจากสถานะอำนาจจริงของโลกในขณะนั้น

**แนวทางแก้ไข (Recommended Fix):**
- เปลี่ยน `L4572` เป็นการคัดเลือกมหาอำนาจแบบไดนามิก (เช่น รัฐที่ `gdpB` ติด Top 6 ของโลกหรือมีอาวุธนิวเคลียร์อยู่แล้ว และไม่ใช่พันธมิตรของ `st`)
- เปลี่ยน `L23893` เป็น `rivalId || null` (และเปลี่ยน `kind` เป็น `'UNKNOWN'` หากไม่มีเป้าหมายป้ายสี)
- ใน `getRivalId` (`L40785`) ให้รวบรวมผู้ที่มี `sc === bestScore` ทั้งหมดแล้วสุ่มเลือกด้วย `rng.pick(tiedIds)`

---

### `R2W1-01-11` — ความไม่สอดคล้องของ Null-Guard / Seed ระหว่าง `stepDay` v2.7.1 กับ `runAutonomousFullAgencyCycleV271` และความต่างของ Cache ใน `_seedSnapshotCacheV270`
**ระดับความรุนแรง:** P3  
**หมวดหมู่:** Edge Case / API Consistency  
**ตำแหน่งในโค้ด:**
- `src/engine.js:L40992-40998` (`stepDay` v2.7.1)
- `src/engine.js:L40773` (`runAutonomousFullAgencyCycleV271`)
- `src/engine.js:L40692-40723` (`createInitialWorld` v2.7.0 snapshot cache)

**หลักฐาน (Evidence):**
1. ที่ `L40993` เขียน Guard ว่า `if (world) world.autonomousSandbox = true;` แต่บรรทัด `L40995` เข้าถึง `world.seed` และ `world.tick` ทันทีโดยไม่มี Guard (`if (!world) return world;`) ทำให้หากส่ง `null`/`undefined` จะเกิด `TypeError`
2. ที่ `L40995` ส่ง `new SeededRNG(((world.seed || 2026) + (world.tick || 1) * 193877) >>> 0)` เข้า `runAutonomousFullAgencyCycleV271` แต่หากเรียก `runAutonomousFullAgencyCycleV271(world)` โดยตรง (`L40773`) จะใช้ `((world.seed || 2026) + t * 193877 + 271) >>> 0` (มี `+ 271` ต่างกัน) ทำให้ผลลัพธ์ต่างกันระหว่างการรันผ่าน `stepDay` กับการเรียกทดสอบตรง
3. การเรียก `createInitialWorld(202611717)` ครั้งที่ 1 คืน Object ที่มี `world._summaryCache` และ `world._stateBuckets` แต่ครั้งที่ 2 (จาก `_seedSnapshotCacheV270`) คืน Object ที่ไม่มีฟิลด์ทั้งสอง (ยืนยันแล้วว่า Determinism 60 Ticks ยังตรงกัน แต่ Structural Shape ไม่เหมือนกัน 100%)

**แนวทางแก้ไข (Recommended Fix):**
- เพิ่ม `if (!world) return world;` ที่ต้น `stepDay` v2.7.1 และใช้สูตร Seed เดียวกัน (หรือส่ง `rngInstance` ที่รองรับ override) ระหว่าง `L40995` และ `L40773`
- ทำให้การจัดการ Cache ใน `createInitialWorld` สม่ำเสมอระหว่าง Cache Miss และ Cache Hit
