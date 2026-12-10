# DEV-04: คู่มือข้อกำหนดเชิงวิศวกรรมสำหรับความเป็นกลางสมบูรณ์ 100% และการเกิดเองตามธรรมชาติ 100% (Engineering Invariants for 100% Strict Neutrality & 100% Organic Emergence)

**รหัสเอกสาร:** `DEV-04` (Simulation Design Engineer — Read-Only Engineering Guidelines)  
**ระบบเป้าหมาย:** World 2026 (`world2026_dev/` — เอกสารแนวทางแบบอ่านอย่างเดียว **ห้ามแก้ไขไฟล์ใดๆ ใน `world2026_dev/` โดยตรงจากเอกสารนี้**)  
**เอกสารอ้างอิงหลัก:** `OV_09_holistic_neutrality_organic_observer_scorecard.md`, `W4_08_world_symmetry_strict_neutrality.md`, `R2W4_08_world_symmetry_strict_neutrality.md`, และชุด Re-Audit `wave1r_reaudit_neutrality_organic/` (`W1R_01`–`W1R_10`)  
**เป้าหมายเชิงวิศวกรรม:** ยกระดับเสาหลักที่ 1 (**Strict Neutrality**) จาก **24/100 → 100/100** และเสาหลักที่ 2 (**Organic Emergence**) จาก **41/100 → 100/100** ด้วยกฎเหล็กเชิงโครงสร้าง (Hard Engineering Invariants), สูตรคณิตศาสตร์ทดแทนที่อนุรักษ์ทรัพยากร, และระบบตรวจสอบอัตโนมัติ (Automated CI Gatekeepers)

## ภาพรวมสถานะฐานเทียบและปรัชญาข้อกำหนด (Baseline & Invariant Philosophy)

จากการสังเคราะห์รายงานตรวจสอบ 90 ฉบับใน `world2026_audit_pack/` (`OV_09`) พบว่าแม้ World 2026 `v2.7.1` จะถอดปุ่มสั่งการผู้เล่นออกกว่า 93 ปุ่มและเพิ่มวงจร `runAutonomousFullAgencyCycleV271` แล้ว แต่แกนจำลองยังคงละเมิดหลักการออกแบบพื้นฐานอย่างรุนแรงใน 2 มิติหลัก คือ **ความลำเอียงเชิงโครงสร้างต่อรัฐตัวเอกและลำดับอาเรย์ (24/100)** และ **ทางลัดแบบเสกทรัพยากร/ตั้งเวลาบังคับ/ดึงค่ากลับปี 2026 (41/100)**

| เสาหลัก (Design Pillar) | คะแนนปัจจุบัน (`v2.7.1`) | เป้าหมาย | สาเหตุรากเหง้าหลักที่ต้องกำจัดถาวร |
| :--- | :---: | :---: | :--- |
| **เสาหลักที่ 1: 100% Strict Neutrality** | **24 / 100** | **100 / 100** | `playerStateId = 'TH'`, Fallback `'TH'` ใน Engine/UI, ข้อยกเว้นมหาอำนาจแบบ Hardcode (`US`/`CN`/`EU`/`RU`), และ **Array-Order Starvation** (Q1 ผูกขาดโควตาเหนือ Q4 สูงสุด 204 เท่า) |
| **เสาหลักที่ 2: 100% Organic Emergence** | **41 / 100** | **100 / 100** | Day-0 Scripted Seeding, ตัวจับเวลาเปลี่ยนระบอบทุก 12 วัน, Magic Spawns (`+$60B`, `+40` ทหาร, Startup วาร์ป `$5B`), Artificial Rubber-Banding กลับตารางปี 2026, และ Pure-RNG GDP Lotteries |

หลักการสำคัญของเอกสารนี้คือ **ห้ามอาศัยวินัยของโปรแกรมเมอร์เพียงอย่างเดียว** ทุกข้อกำหนดในรัฐธรรมนูญทั้งสองฉบับต้องถูกบังคับใช้ร่วมกัน 3 ชั้น ได้แก่ (1) **สถาปัตยกรรมโค้ดที่ปลอดภัยโดยกำเนิด**, (2) **Static Neutrality Linter**, และ (3) **Automated Symmetry & Conservation CI Tests**

## ส่วนที่ 1: รัฐธรรมนูญความเป็นกลางสมบูรณ์ 100% (Strict Neutrality Constitution: 24/100 → 100/100)

**กฎแม่บท (Axiom N-0 — Permutation & Label Invariance):**  
ตรรกะการจำลองทุกบรรทัดที่รันตั้งแต่ `tick >= 1` เป็นต้นไป **ต้องไม่รับรู้ชื่อหรือรหัสประเทศ (Country ID Agnostic)** และผลลัพธ์เชิงสถิติของระบบต้องไม่ขึ้นกับลำดับการจัดเก็บคีย์ใน `world.states`, `world.npcs`, `world.cities` หรือ `world.youthV270` ความแตกต่างระหว่างรัฐต้องเกิดจาก **คุณสมบัติเชิงตัวเลข (State Attributes)** เช่น `gdpB`, `populationM`, `techLevel`, `regimeCategory`, `geography`, และ `relations` เท่านั้น

### 1.1 การถอนรากถอนโคน `playerStateId`, Dual-Flag Ghosts, `'TH'` Defaults/Bonuses และข้อยกเว้นมหาอำนาจ

#### 1.1.1 กวาดล้าง `playerStateId` และรวม Flag โหมด AI เป็นความจริงเดียว (`W4-08-01`, `W1R-01-03`, `W1R-03-03`)

ใน `v2.7.1` เกิดภาวะ Flag แตกแยกระหว่าง `world.aiSandbox` (`engine.js:6111`, ใช้โดยระบบ v1.4–v2.6) กับ `world.autonomousSandbox` (`engine.js:40771, 40993`, ใช้โดย v2.7.1 ซึ่งหายเป็น `undefined` หลัง `migrateWorld`) พร้อมเงื่อนไขยกเว้น `if (!world.aiSandbox && st.id === world.playerStateId) continue;` ค้างอยู่ถึง **14+ จุด** (`engine.js:6409, 6432, 6500, 7825, 12719, 13573, 17845, 18747, 19425, 23236, 23801, 24321, 24350, 28061, 28610, 29164, 35507` และ `ui.js:1983`)

**ข้อกำหนดบังคับ (Invariant N-1):**
1. **ลบ `world.playerStateId` ออกจาก Engine Runtime อย่างถาวร** (หากต้องรองรับไฟล์เซฟเก่าใน `migrateWorld` ให้ลบฟิลด์นี้ทิ้งหรือบังคับ `world.playerStateId = null` และห้ามฟังก์ชันจำลองใดๆ อ่านค่านี้เด็ดขาด)
2. **ยุบ `world.aiSandbox` และ `world.autonomousSandbox` ทิ้ง** ในสถาปัตยกรรม Pure Observer 100% ทุกรัฐทั้ง 60 รัฐขับเคลื่อนด้วย AI อิสระเสมอ ห้ามมี branch `if (!world.aiSandbox)` หรือ `if (world.aiSandbox === false) return;` ในระบบการคลัง ธนาคารกลาง สงคราม การทูต ข่าวกรอง การเมือง หรือพรรคการเมือง
3. **ยกเลิกการแช่แข็งถาวรด้วย `st.playerEdited` (`engine.js:12704`, `W1R-01-04`):** การแก้ไขค่าใน Edit Hub ต้องปรับเฉพาะตัวเลขหรือสแนปช็อต ณ tick นั้น แล้วปล่อยให้สมการจำลองทำงานต่อตามธรรมชาติ ห้ามใช้ `st.playerEdited` ไปปิดวงจรการเมือง/เศรษฐกิจของรัฐนั้นตลอดกาล

#### 1.1.2 กวาดล้าง `'TH'` Defaults, Fallbacks และ Asymmetric Bonuses ครบทั้ง 3 ชั้น (`W4-08-02`–`08`, `R2W4-08-06`, `W1R-02-01`–`02`, `W1R-05-01`)

ข้อกำหนดแบ่งเขตแดนชัดเจนระหว่าง **Localization (อนุญาต)** กับ **Simulation/UI State Bias (ห้ามเด็ดขาด)** ดังนี้:
- **อนุญาตเฉพาะ:** พจนานุกรมคำแปลภาษาไทย (`I18N_TH_*`, `LABELS_TH_*`) และแถวข้อมูลตั้งต้นของประเทศไทยในตารางข้อมูลโลกปี 2026 (`DATA_2026_STATES['TH']`) ที่มีสัดส่วนสมจริงเทียบเท่าอีก 59 รัฐ
- **ห้ามเด็ดขาดและต้องรื้อถอนทั้งหมด:**

| ชั้นระบบ | จุดบกพร่องที่ตรวจพบใน `v2.7.1` | กฎการแทนที่ที่ถูกต้อง (Approved Replacement) |
| :--- | :--- | :--- |
| **Initial World Data** | ความสัมพันธ์พิเศษ `a === 'TH' \|\| b === 'TH' → score = 75` (`L766–769`); ลดอาวุธต่อฐานเฉพาะไทย (`L890–896, 5499`); ไทยมี 26 เมือง / 8 ฐานทัพ / 102 NPC / 5 โรงงานชิป (`L805–807, 861–862, 8599–8677`); บัฟพิเศษ `CITY_TH_NKI` 5 จุด; กองเรือเฉพาะไทย 4 ลำ (`L5436–5537`); `leaderId: 'TH'` ใน 2 พันธมิตร (`L796, 9173, 14220, 14380`) | คำนวณความสัมพันธ์เริ่มต้นทุกรัฐจากเมทริกซ์ภูมิรัฐศาสตร์-อุดมการณ์-ระยะทางชุดเดียวกัน; ปรับสัดส่วนข้อมูลตั้งต้นปี 2026 ของ `TH` ให้สมจริง (6–8 เมือง, 2–3 ฐานทัพ, NPC และโรงงานชิปตามฐานเศรษฐกิจจริง); ย้ายคุณสมบัติ `port`/`rail`/`logisticsHub` ของทุกเมืองเข้าตารางข้อมูลกลาง; คำนวณ `leaderId` พันธมิตรจาก `gdpB + militaryPower` สูงสุดหรือหมุนเวียน; ใช้เทมเพลตตั้งชื่อกองเรือมาตรฐานเดียวทั้ง 60 รัฐ (ลบ `Chakri-Vanguard` ออกจากปุ่มสร้าง CSG ใน `ui.js:4024–4028`) |
| **Engine Runtime Fallbacks** | `resolveActorForChronicleV270` (`L37366` โยนข่าวโลก `stateId=null` ให้ รมว.คลังไทย); `applyLinkNeedsCareerWeightsV270` (`L40293`); `computeLifePathScoresV270` (`L39411`); รายงาน v2.6/v2.7 (`L36957, 37027, 40621`); `createCustomCity` (`L3398`); `validateAndHealWorld` (`L9920`); `tradePartners` (`L8410`); `hubIds` ย้ายฐานบริษัท (`L38417`); ผู้บงการก่อการร้าย (`L28772`); `NAME_POOLS.Thailand` (`L25168`) | เหตุการณ์ระดับโลกที่ไม่มีรัฐเจ้าของ (`stateId === null`) **ต้องคืนค่า `[]` หรือ `null`** ห้าม fallback ไปรัฐใดรัฐหนึ่ง; การเลือก safe-haven/trade hub ให้คัดกรองแบบไดนามิกจาก `stability >= 75 && gdpB >= 500 && !isAtWar`; การเลือกชื่อภูมิภาคให้ใช้ `NAME_POOLS[region]` ที่มี fallback เป็น `NAME_POOLS.GLOBAL_NEUTRAL`; การกู้คืนข้อมูลเสียให้ throw error ในโหมด dev หรือใช้ `null` อย่างปลอดภัย |
| **Day-0 Observer Seeding & UI Defaults** | `watchlist`, `watchlistItems`, `trackedEntities` (`L497, 3340, 5192`); รายงาน Chronicle วันแรก 3/6 ฉบับเป็นไทย (`L16571`); `ui.js:14–63` (`currentEntityUri: 'state:TH'`, `dossierStateId: 'TH'`, `navHistory` ไทย); Boot Camera Hijack ซูม `'ASIA'` หลัง 30ms (`ui.js:1774`); ปุ่มสร้างพันธมิตร `['TH','US']` (`ui.js:4640`); `ASEAN_TH` (`index.html:165`); UI Tab Fallbacks ~25 จุด (`ui.js:1530, 8344–11939`) | ตั้ง `watchlist = []`, `watchlistItems = []`, `trackedEntities = []`, `navHistory = []`; ตั้งหน้าเปิดแรกเป็น `'world:WORLD'` ที่มุมกล้องแผนที่โลกเต็ม (`GLOBAL`); ไม่สร้างรายงาน Chronicle ล่วงหน้าแบบฮาร์ดโค้ด; เปลี่ยน `ASEAN_TH` เป็น `SE_ASIA`; แท็บ UI ที่ต้องเลือกรัฐให้เริ่มต้นเป็น `null` (แสดงภาพรวมโลกหรือให้ผู้ใช้เลือกเองจากรายการที่เรียงตามชื่อ/GDP โดยไม่มี default เป็น `'TH'`) |

#### 1.1.3 กวาดล้างข้อยกเว้นมหาอำนาจและรายชื่อประเทศตายตัวใน Runtime (`W4-08-09`, `R2W4-08-05`, `W1R-04-03`, `W1R-10-05`, `R2W2-09-07`)

**ข้อกำหนดบังคับ (Invariant N-2):** ห้ามมีเงื่อนไขเปรียบเทียบ `st.id === '<ISO2>'` หรืออาร์เรย์รหัสประเทศตายตัว (`['US', 'CN', ...]`) ในฟังก์ชันจำลองใดๆ หลัง `createInitialWorld()` จบลง ทุกบทบาทระดับโลกต้องเกิดจาก **Capability Predicates** ที่คำนวณสดจากสถานะปัจจุบัน:

1. **ผู้ส่งออกอาวุธ (`executeInternationalArmsDeal`, `L4109–4119`):** เลิกใช้ `['US','CN','DE','FR','RU','KR']` (ซึ่งผูกขาด 43/43 = 100%) เปลี่ยนเป็น Predicate:
   ```javascript
   function isMajorArmsExporter(st) {
     if (!st || st.isExiled) return false;
     const defInd = st.industrialSectors?.defenseIndustry ?? 0;
     return defInd >= 75 || (st.techLevel >= 80 && st.gdpB >= 400);
   }
   ```
   และในลูปจัดซื้ออาวุธ (`L4299`) ให้เปลี่ยน `(st.id !== 'US' && st.id !== 'CN')` เป็น `!isMajorArmsExporter(st)` เพื่อให้สมมาตรกับทุกรัฐที่พัฒนาอุตสาหกรรมป้องกันประเทศขึ้นมาได้ในอนาคต
2. **กลุ่มคว่ำบาตรนิวเคลียร์ (`advanceNuclearProgram`, `L4572`):** ลบ `['US','EU','CN','RU','DE','FR','GB']` (ซึ่งมี `'EU'` ที่ตายไปแล้ว) เปลี่ยนเป็นรัฐที่มีอิทธิพลเศรษฐกิจหรือนิวเคลียร์จริง (`(st.gdpB >= 1500 || (st.nuclear?.warheads ?? 0) >= 50) && st.id !== actor.id`) และมีความสัมพันธ์ต่ำกว่าเกณฑ์ (`rel.score < 60`)
3. **การตรวจสอบระบอบการปกครอง (`L31480`):** ลบ `|| st.id === 'CN' || st.id === 'VN'` ให้อ่านจาก `st.regimeCategory` และ `st.governmentType` เท่านั้น เพื่อให้รัฐใดๆ ที่เปลี่ยนระบอบในเกมได้รับกติกาตามระบอบใหม่ทันที
4. **การโยนความผิด `FALSE_FLAG` (`L23893`) และคู่กรณี/คู่ค้าสำรอง (`L15539–15540, 20205`):** ลบ fallback `'US'`/`'CN'` ทั้งหมด ให้เลือกจากคู่ขัดแย้งที่มี `rel.score` ต่ำที่สุดจริงในโลกขณะนั้น หากไม่มีให้คืนค่า `null`
5. **ปลายทางผู้แปรพักตร์ (`pickDefectionHostV240`, `L23482–23519`):** ลบการเลือกแบบ Deterministic ที่ทำให้ `RU` กินรวบ 48.3% เปลี่ยนเป็น Softmax / Weighted Selection ด้วย Seeded PRNG โดยถ่วงน้ำหนักจากความเข้ากันได้ของอุดมการณ์ของ NPC กับรัฐปลายทาง + ความเป็นอริกับรัฐต้นทาง + ความมั่นคงของรัฐปลายทาง
6. **ข้อมูลตั้งต้นพิเศษ (`MM` unrest `L8463, 8475, 11120, 11199` และ `US` `B21_Raider = 8` ที่ `L898`):** ย้ายค่าตั้งต้นปี 2026 เหล่านี้ไปเก็บแบบ Declarative ในตาราง `DATA_2026_STATES` / `DATA_2026_STARTING_OOB` ห้ามเขียน `if (camp.stateId === 'US')` ในฟังก์ชันสร้างค่าย

### 1.2 การแก้ปัญหา Structural Array-Order Bias (Q1 vs Q4 Starvation)

หลักฐานเชิงสถิติจาก `R2W4-08` (15 Sim-Years + การทดลองกลับลำดับอาเรย์ A/B `NZ=0 .. TH=59`) พิสูจน์แล้วว่า **Global Cap + Unshuffled Loop** เป็นแหล่งอคติที่ร้ายแรงที่สุดในระบบ:
- `marriagesDom`: Q1 `204` vs Q4 `1` (**204.00x**, $\rho = -0.810$) และ Tick 0 ทั้ง 15 รัฐใน Q4 มีการสมรส = `0`
- `marriagesCross`, `debuts`, `birthChronicles`: Q4 = `0` ตลอด 15 ปีจำลอง (`TH` ครองข่าวกำเนิดทายาท 53.3%) และ **พลิกกลับ 100% ไปฝั่ง `NZ..IE` ทันทีเมื่อกลับลำดับอาเรย์** (`TH` ลดเหลือ `0%`)
- `companiesY1`: Q1 `56` vs Q4 `10` (**5.60x**) เพราะ `evalCursor = 0` สแกนได้แค่ 60 NPC/สัปดาห์ (เมื่อกลับลำดับ `NZ..IE` พุ่ง **+233%**)
- `warsDeclared`: Q1 `52` vs Q4 `27` (**1.93x**) เพราะสูตร `(t + i * 3) % 60 === 0` ทำให้รัฐ `i`, `i+20`, `i+40` ชนกันใน tick เดียวแล้วติด `lastWarDeclTick` Global Cooldown 30 วัน
- `Disaster Aid`: 6 รัฐแรกในอาเรย์ (`TH, US, CN, JP, RU, IN`) ครองสิทธิ์บริจาค **100% (20/20 รอบ)** แม้ภัยพิบัติเกิดที่เปรู (`PE`)
- `PTY_1` (`TH`): 6 Cross-System Party Hooks ใช้ `if (count === 0)` ปั๊มคะแนนนิยมให้ `parties[0]` อัตโนมัติ

#### 1.2.1 กฎเหล็กที่ 1: Deterministic Per-Tick Fisher-Yates Shuffle ด้วย Seeded PRNG (Invariant N-3)

ทุกลูปที่วนข้าม `world.states`, `world.npcs`, `world.cities`, `world.youthV270`, `world.wars`, หรือ `world.alliances` และมีผลต่อการตัดสินใจ การจัดสรรโควตา หรือการ `break` ก่อนจบอาเรย์ **ต้อง** สร้างลำดับที่สลับใหม่แบบ Deterministic ต่อ tick และต่อโดเมนเสมอ โดยห้ามใช้ `Math.random()` และห้ามใช้ `Object.keys()` ดิบๆ:

```javascript
// รูปแบบมาตรฐานที่บังคับใช้ทั่วทั้ง src/engine.js
function hashString32(str) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function createMulberry32(seed) {
  let a = seed >>> 0;
  return function nextFloat() {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * สร้าง PRNG เฉพาะโดเมนและ tick เพื่อรับประกัน 100% Determinism
 * และเป็นอิสระจากลำดับการเรียกฟังก์ชันอื่นใน tick เดียวกัน
 */
function deriveDomainRng(worldSeed, tick, domainTag) {
  const combined = (worldSeed >>> 0) ^ Math.imul((tick + 1) >>> 0, 2654435761) ^ hashString32(domainTag);
  return createMulberry32(combined >>> 0);
}

/**
 * Deterministic Fisher-Yates Shuffle (Canonical-Sorted Input -> Seeded Permutation)
 * ต้อง sort คีย์ตามพจนานุกรมก่อน shuffle เสมอ เพื่อให้ผลลัพธ์เหมือนกัน 100%
 * ไม่ว่า world.states จะถูกสร้างหรือโหลดเซฟมาด้วยลำดับคีย์แบบใดก็ตาม!
 */
function getShuffledIds(mapOrKeys, worldSeed, tick, domainTag) {
  const keys = Array.isArray(mapOrKeys) ? mapOrKeys.slice() : Object.keys(mapOrKeys);
  keys.sort(); // Canonical lexicographical order: ตัด Insertion-Order Bias เป็น 0%
  const rand = deriveDomainRng(worldSeed, tick, domainTag);
  for (let i = keys.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    const tmp = keys[i];
    keys[i] = keys[j];
    keys[j] = tmp;
  }
  return keys;
}
```

**หมายเหตุสำคัญด้านวิศวกรรม:** การทำ `keys.sort()` **ก่อน** Fisher-Yates Shuffle เป็นหัวใจของความสมมาตร เพราะทำให้ต่อให้ย้ายคีย์ `NZ` มาอยู่ตำแหน่ง `0` และ `TH` ไปตำแหน่ง `59` ผลลัพธ์ของ `getShuffledIds()` สำหรับ `(seed, tick, domainTag)` เดียวกันจะออกมา **เหมือนกันทุกบิต (Bit-Exact Permutation Invariance)**

#### 1.2.2 กฎเหล็กที่ 2: Per-State Proportional Quotas & Round-Robin Allocation แทน First-Come Global Caps (Invariant N-4)

การ Shuffle เพียงอย่างเดียวยังไม่พอหากโควตาระดับโลกต่ำเกินไป (เช่น 1–2 ครั้งต่อปีทั่วโลก) หรือรัฐต้นอาเรย์มี NPC ตั้งต้นมากกว่า 3.55 เท่า จึงต้องเปลี่ยนจาก **First-Come Global Cap** เป็น **Per-State Proportional Quota / Round-Robin** ในทุกจุดวิกฤตต่อไปนี้:

| ระบบเป้าหมาย | รูปแบบเดิมที่ต้องยกเลิก | รูปแบบบังคับใหม่ (Per-State Quota + Shuffled Round-Robin) |
| :--- | :--- | :--- |
| **`buildKinGraphV250`** (`L25150–25239`) | Stable sort ตาม `stage` + Global Cap `150` สมรส / `600` ทายาท (Q4 ได้ `0`) | จัดกลุ่ม NPC ตาม `stateId` → Shuffle ภายในแต่ละ `stage` ด้วย `deriveDomainRng` → แจกจ่ายแบบ **Round-Robin ข้ามทั้ง 60 รัฐ** จนครบโควตาต่อรัฐ (`minPerState` ที่สมดุลตามจำนวน NPC) |
| **`runAnnualKinCycleV250`** (`L26032–26256`) | ลูป `aliveNpcs` ดิบ + Global Cap 1–2 ครั้ง/ปี + `marriageCands.find(...)` | เปลี่ยนเป็นอัตราเกิด/สมรส/เปิดตัวตามเงื่อนไขอายุและสถานะต่อรัฐ (Per-State Rate); ใช้ `getShuffledIds` + สุ่มคู่ครองด้วย `pickWeighted(eligiblePartners, rand)` แทน `.find()`; ส่วน **ข่าว Chronicle** ค่อยคัดเลือกจากเหตุการณ์ที่เกิดขึ้นจริงทั้งหมดด้วยคะแนนความสำคัญ (Tier/ตำแหน่ง) + สุ่ม tie-break เพื่อไม่ให้ตัดสิทธิ์การเกิดจริงของรัฐอื่น |
| **`runAnnualLifePathAndYouthCycleV270`** (`L40171–40239`) | Global Cap `youthV270.length < 400`, `lpAssigned < 16`, `polStepped < 30`, และ Global Prune `2,550` ไร้พื้นขั้นต่ำ | กำหนดโควตาต่อรัฐ `maxYouthPerState = clamp(Math.round(popWeight * 8), 4, 12)` แทนเพดานรวม `< 400`; ประเมิน LifePath ครบทุกเยาวชนที่ถึงเกณฑ์อายุ 18–26 ปีโดยไม่ตัด `break`; ระบบ Pruning ต้องมี **Per-State Floor Protection** (`livingNpcsInState > 35`) ห้ามตัด NPC จากรัฐที่ต่ำกว่าค่าเฉลี่ยโลก |
| **`runWeeklyEntrepreneurEvalV270`** (`L39043–39083`) | `evalCursor = 0` สแกน 60 NPC/สัปดาห์ตามลำดับคีย์ + Global `candidateQueue` cap 14 | ใช้ **Stratified Per-State Sampling**: สุ่มเลือก 1–2 NPC ที่เข้าเกณฑ์จาก **ทุกรัฐ** ในแต่ละสัปดาห์ผ่าน `getShuffledIds`, และเชื่อมต่อ `applyLinkNeedsCareerWeightsV270` (`L40280`) เข้าใน `stepDay` แบบหมุน cursor ครบทุกเยาวชน |
| **`runAutonomousStateAI` & Staggering** (`L7586–7629, 7820–7827`) | `(t + i * 3) % 60 === 0` (ชนกัน 3 รัฐ) + Global War Cap 6 + `.find(...)` | เปลี่ยน Stagger เป็น `(t + idx) % 60 === 0` บนอาเรย์ที่ผ่าน `getShuffledIds(world.states, seed, Math.floor(t / 60), 'ai_stagger')` (1 รัฐ/tick ไม่ชนกัน); ลบ `.find()` ในการหาเป้าคว่ำบาตร/พันธมิตร เปลี่ยนเป็น `pickBestOrWeighted`; ยกเลิก Global War Cap 6 ที่แข็งทื่อ (ดูส่วนที่ 2) |
| **`Referendum` / `Assassination` / `Summit` / `Unification`** (`L17849, 24316, 28610, 40962`) | วนอาเรย์ดิบแล้ว `break` ที่ Global Cap (`6`, `1`, `8`, `1`) | ใช้ `getShuffledIds` ก่อนวนลูปเสมอ และเปลี่ยนจากการ `break` ที่รัฐแรกเป็นการให้คะแนนความเร่งด่วน (Pressure Score) แล้วประมวลผลทุกรัฐที่เกินเกณฑ์ (หรือจำกัดเฉพาะ Per-State Cooldown) |
| **`Disaster International Aid`** (`L21614–21633`) | วน `world.states` ดิบ หยิบ 6 รัฐแรก | คัดเลือกผู้บริจาคจากคะแนน `donorScore = proximityWeight + relationWeight + surplusTreasuryWeight` แล้วสุ่ม tie-break ด้วย Seeded PRNG |
| **6 Cross-System Party Hooks** (`L34000+`, `W2-05-01`, `W1R-09-06`) | `if (count === 0) { parties[0].popularity += ... }` | **ลบสาขา `if (count === 0)` ทิ้ง 100%** หากไม่มีเหตุการณ์ในรอบนั้น ต้องไม่แก้ข้อมูลพรรคใดๆ เลย |

### 1.3 ข้อกำหนด Automated Neutrality Linter และ Permutation Symmetry Test

#### 1.3.1 Automated Neutrality Linter (`scripts/lint_neutrality.mjs`)

ทุก Pull Request ต้องผ่าน `node scripts/lint_neutrality.mjs` โดยมี Exit Code `0` เท่านั้น Linter จะสแกน `src/engine.js`, `src/ui.js`, และ `index.html` โดยอนุญาตให้ข้ามเฉพาะบล็อกที่ติดแท็กชัดเจน `/* @ALLOW_DATA_2026_SNAPSHOT */` และ `/* @ALLOW_I18N_TH */`:

| รหัสกฎ (Rule ID) | รูปแบบที่ถูกบล็อก (Banned Pattern) | ระดับ | ข้อยกเว้นที่อนุญาต |
| :--- | :--- | :---: | :--- |
| `NEUT-001` | พบตัวระบุ `playerStateId`, `isPlayer`, `humanPlayer`, `protagonist`, `aiSandbox === false`, `!world.aiSandbox` | **ERROR** | เฉพาะโค้ด `delete world.playerStateId` ใน `migrateWorld` |
| `NEUT-002` | พบ `'TH'` หรือ `"TH"` หรือ `CITY_TH_` หรือ `CAMP_TH_` หรือ `SHIP_TH_` หรือ `Chakri` ใน `src/engine.js` / `src/ui.js` / `index.html` | **ERROR** | เฉพาะใน `DATA_2026_SNAPSHOT` และ `I18N_TH` |
| `NEUT-003` | พบการเช็ค `=== '<ISO2>'` หรือ `!== '<ISO2>'` หรืออาร์เรย์รหัสประเทศตายตัว (`['US', 'CN', ...]`) ในฟังก์ชัน Runtime (`stepDay`, `run*`, `execute*`, `advance*`, `pick*`, `resolve*`, `apply*`) | **ERROR** | ไม่มีข้อยกเว้นใน Runtime Logic |
| `NEUT-004` | พบ `Object.values(world.states).find(` หรือ `Object.keys(world.states)[0]` หรือ `parties[0]` ที่ไม่ได้ผ่าน `getShuffledIds` | **ERROR** | ไม่มีข้อยกเว้น |
| `NEUT-005` | พบ `Math.random()` หรือ `Date.now()` ใน `src/engine.js` | **ERROR** | ไม่มีข้อยกเว้น (ต้องใช้ Seeded PRNG และ `world.tick`) |
| `NEUT-006` | พบ `if (count === 0)` ที่เขียนทับ `parties[0]` หรือ `states[...]` | **ERROR** | ไม่มีข้อยกเว้น |

#### 1.3.2 Permutation Symmetry Test Specification (`tests/test_permutation_symmetry.mjs`)

การทดสอบอัตโนมัติใน CI เพื่อพิสูจน์ว่าไม่มี Array-Order Bias หลงเหลืออยู่:

1. **Setup:** รัน 3 Seeds (`202601`, `202602`, `202603`) เป็นเวลาอย่างน้อย **3 ปีจำลอง (1,095 ticks)** ใน 2 เงื่อนไขคู่ขนาน:
   - **Run A (Canonical Order):** ลำดับคีย์ปกติใน `createInitialWorld(seed)`
   - **Run B (Reversed Order):** กลับลำดับคีย์ของ `world.states`, `world.npcs`, `world.cities`, `world.youthV270`, `world.companies` (`idx 59 → 0`) ก่อนเริ่ม `tick = 1`
2. **Assertions ที่ต้องผ่าน 100%:**
   - **Bit-Exact / Statistical Invariance (A vs B):** หากทุกฟังก์ชันใช้ `getShuffledIds` (canonical sort → seeded Fisher-Yates) ผลรวมระดับโลกและรายรัฐระหว่าง Run A กับ Run B ต้องเท่ากัน **100% (Diff = 0)** หรือในกรณีที่มีการเทียบสถิติข้ามควอร์ไทล์ ความต่าง `|Metric_A(state) - Metric_B(state)| / max(1, Metric_A(state))` ต้อง `< 0.05`
   - **Zero Quartile Starvation:** สำหรับตัวชี้วัด `marriagesDom`, `marriagesCross`, `debuts`, `birthChronicles`, `companiesY1`, `lifePath`, `referendums`, `warsDeclared`, `disasterAid`:
     - ไม่มีควอร์ไทล์ใดที่มีค่าเป็น `0` เมื่อผลรวมโลก $\ge 20$
     - ค่าสหสัมพันธ์อันดับ Spearman ระหว่างดัชนีอาเรย์กับตัวชี้วัด (หลังปรับฐานตามประชากร/ขนาดรัฐ) ต้องมี $|\rho| < 0.20$
     - อัตราส่วน $Q1 / Q4$ (normalized) ต้องอยู่ในช่วง $[0.75, 1.35]$
   - **Zero-Actor Leak Assertion:** เรียก `Engine.resolveActorForChronicleV270(world, 'ECONOMIC', 'Global Energy Shock', null, {})` ต้องคืน `[]` เสมอ ห้ามคืน NPC จาก `'TH'` หรือรัฐอื่น

## ส่วนที่ 2: รัฐธรรมนูญการเกิดเองตามธรรมชาติ 100% (100% Organic Emergence Constitution: 41/100 → 100/100)

**กฎแม่บท (Axiom O-0 — Causal & Conservation Closure):**  
ทุกเหตุการณ์หลัง `tick = 0` ต้องมี **สาเหตุเชิงโครงสร้างที่ตรวจสอบย้อนกลับได้ (Traceable Causal Chain)** และทุกการเปลี่ยนแปลงของเงิน หนี้ ทุนสำรอง กำลังพล ยุทโธปกรณ์ เสบียง และประชากร ต้องปฏิบัติตาม **กฎอนุรักษ์ (Conservation Laws)** อย่างเคร่งครัด ห้ามเสกจากอากาศ ห้ามตั้งเวลาบังคับเหตุการณ์ และห้ามดึงตัวแปรกลับค่าคงที่ในอดีต

### 2.1 บัญชีต้องห้ามเด็ดขาด (Complete Ban List)

1. **ห้าม Forced Calendar Timers & Day-0 Scripted Crises:**
   - ห้าม Seed เหตุการณ์เทียมที่ `tick = 0`: ลบการยัดกฎหมาย 4 ฉบับและคำสั่งฝ่ายบริหารที่ก่อ `RETALIATION` ตั้งแต่วันแรก (`_v230SeededInitialActivity`, `L20659–20667`), ลบการยัดปฏิบัติการสายลับ 5 คู่ตายตัว (`ensureDiplomacyAndIntelV200`, `L11718–11750`), และลบการยัดรายงาน Chronicle วันแรก 6 ฉบับ (`L16571–16576`)
   - ห้ามตั้งเวลาสุ่มบังคับเปลี่ยนระบอบประเทศเล็กทุก 12 วัน (`runLegislationAndPolicyCycleV230`, `L20600–20608`) ซึ่งยิงใส่รัฐที่ `stability = 80–92%`
   - ห้ามส่งพารามิเตอร์ `{ forced: true }` (`L18021` บังคับเปิดโต๊ะสันติภาพ 55%) และ `{ force: true }` (`L39981` บังคับตั้งบริษัทข้ามเกณฑ์ตลาดจริง)
   - ห้ามใช้ Modulo ซ้อนที่ขัดแย้งกันเองจนเกิด Dead Code (`t % 45 === 25` vs `tick % 180 === 0` ที่ `W1R-01-06`, และ `t % 30 === 5` vs `% 90 === 0` ที่ `W1R-01-05`)
2. **ห้าม Scripted Historical Railroad Events หลัง Day 1 & Pure-RNG Lotteries:**
   - ห้ามมีเหตุการณ์ตามปฏิทินประวัติศาสตร์ที่ยิงตามปี/เดือนหลัง `tick >= 1`
   - ลบลอตเตอรี่บัฟเศรษฐกิจสุ่มรายเดือนใน `runRandomEvents` (`L22188–22215`, พร้อมลบ Dead Wrapper `L20736` — `R2W4-10-03`) ที่ทอยสุ่มแจก `+0.5%` ถึง `+2% GDP` โดยไม่สน R&D หรือการลงทุนจริง
   - ยกเลิกพฤติกรรมกึ่งสคริปต์ใน `runCarrierPatrols` (`W1R-06-04`) ที่เดินวนจุดเดิมหรือล็อกเป้า `wars[0]` เพียงเมืองเดียว เปลี่ยนเป็นการตัดสินใจตามภัยคุกคาม ช่องแคบ และเส้นทางเดินเรือจริง
3. **ห้าม Magic Spawns ทุกชนิด (เงิน, FX, ทหาร, อาวุธ, เสบียง, บริษัท, NPC):**
   - ห้าม `st.treasuryB += 60` ฟรีใน `advanceNuclearProgram` (`L4560–4563`)
   - ห้ามช่องโหว่พิมพ์เงิน FX ผ่าน `dump_bonds` (`R2W4-02-01`), ห้าม Falsy-Zero `treasuryB || 50` / `|| 100` (`R2W1-03-01`), ห้าม Floor `$5B` ในค่าปฏิกรรมสงครามหรือ `INTERNATIONAL_AID_CONFERENCE` ที่จ่ายเกินเงินที่มีจริง
   - ห้ามเสกทหาร `+40` นาย/5 วันใน `updateFieldArmiesDaily` (`L7153`), ห้าม `_oppV240` เสกกระสุน/เชื้อเพลิงข้ามโลจิสติกส์ (`L5820–5827`), ห้าม `dispatchCoalitionExpeditionaryForceV210` (`L14020`) และ `COMPANY_PRODUCTION_RUN` / `BUILD_TEMP_FORWARD_CAMP` เสกทหาร รถถัง SAM หรือเสบียงโดยไม่หักจากค่าย/คลัง/วัตถุดิบต้นทาง
   - ห้าม Floor Teleport `$5B` ของ Startup (`L9581–9617, 39126–39191`) ที่ทำให้บริษัททุน `$0.39B` วาร์ปเป็น `$5.00B` ใน 15 วัน และห้ามลูปเติบโตซ้อน 2 ระบบ
   - ห้ามเสก NPC วัยผู้ใหญ่ปีละ 1–4 คนกลางอากาศ (`L2547–2571`)
4. **ห้าม Artificial Rubber-Banding, Hard-Resets & Anti-Snowball Clamps:**
   - ห้ามดึง `sr.oil`/`sr.semiconductors` กลับตารางคงที่ปี 2026 (`STRATEGIC_RESOURCE_PROFILES`, `L4288–4292`)
   - ห้ามดึง `gm.oilPriceIndex` กลับ `100` ด้วยสูตร `oilPriceIndex * 0.85 + 15` (`L9864`)
   - ห้ามดึงความสัมพันธ์กลับ `58`/`85` ใน `runDiplomacyDrift` (`L7663–7683`)
   - ห้ามฮีลเสถียรภาพฟรี `+0.6` / `+0.4` ยามสงบ (`L7698–7700`)
   - ห้ามลงโทษ Anti-Snowball จากจำนวนเมืองตั้งต้น (`myCitiesCount >= 18`, `L9527, 12093`)
   - ห้าม Hard-Reset `militaryReadiness` ทุก 15 วัน (`W1R-05-08`), ห้ามดึงรัฐที่ถอนตัวกลับเข้าพันธมิตร (`L14392–14412`), ห้ามลบ `warExhaustion` ใน 1 ทิก (`L6947`), ห้ามเพดานความเสียหายสงครามการค้า 12% (`L18569`), ห้ามพื้น GDP `$120B`/`$50B`, และห้ามล็อก `resentment = 0` ในเมืองที่ไม่ถูกยึดครอง (`R2W2-07-01`)

### 2.2 สูตรทดแทนแบบ Condition-Driven Pressure Curves (แทนที่ทางลัดเทียมทั้งหมด)

ทุกเหตุการณ์วิกฤตหรือการเปลี่ยนแปลงโครงสร้างต้องคำนวณจาก **เส้นโค้งความดันต่อเนื่อง (Continuous Pressure Curves)** โดยใช้ฟังก์ชัน Logistic เพื่อสร้างจุดเปลี่ยนผ่านที่สมจริง (Threshold & Tipping Point) แทนการทอยลูกเต๋าแบบคงที่:

$$\sigma(x) = \frac{1}{1 + e^{-k(x - x_0)}}$$

#### 2.2.1 ห่วงโซ่ A: แรงกดดันการคลังและหนี้สาธารณะ (Debt Service → Fiscal Stress → Inflation / Unrest → Organic Protest / Coup / Reform)

แทนที่ตัวจับเวลาเปลี่ยนระบอบทุก 12 วัน (`L20600`), การฮีลเสถียรภาพฟรี (`L7698`), และการเสกเงิน `+$60B` (`L4560`):

1. **อัตราส่วนภาระหนี้ต่อรายได้ (Debt Service Ratio — $DSR$):**
   $$DSR_t = \frac{\text{totalDebtB}_t \cdot (\text{bondYieldPct}_t / 100) + \text{principalDueB}_t}{\max(0.1,\; \text{annualTaxRevenueB}_t)}$$
2. **ดัชนีความเครียดทางการคลัง ($\text{fiscalStress} \in [0, 100]$):**
   $$\text{fiscalStress}_t = \text{clamp}_{0..100}\!\left( 55 \cdot \sigma_1(DSR_t - 0.35) + 30 \cdot \max\!\left(0, \frac{-\text{treasuryB}_t}{\max(1, 0.1 \cdot \text{gdpB}_t)}\right) + 15 \cdot \max\!\left(0, \frac{\text{inflationPct}_t - 6}{14}\right) \right)$$
3. **การถ่ายทอดแรงกดดันสู่เงินเฟ้อและเสถียรภาพ (รายเดือน):**
   - หากรัฐขาดดุลและคลังไม่พอ รัฐต้อง **ออกพันธบัตรจริง** (`totalDebtB += deficitB`, `bondYieldPct += 0.15 * (deficitB / gdpB) * 100`) หรือ **พิมพ์เงินจริง** (Monetization ซึ่งเพิ่ม `inflationPct` และลดค่าเงินในสัดส่วนตรง) หากเข้าข่ายผิดนัดชำระ (`bondYieldPct > 18%` และ `treasuryB <= 0`) ให้เข้าสู่ `inDebtCrisis = true` ซึ่งหักเครดิตเรตติ้งและบังคับรัดเข็มขัด (Austerity)
   - การเปลี่ยนแปลงเสถียรภาพรายเดือน $\Delta \text{stability}$ ต้องคำนวณจากปัจจัยจริง (ไม่มีโบนัสฟรี `+0.6` ยามสงบ):
     $$\Delta \text{stability}_m = 0.08 \cdot (\text{realGdpGrowthPct} - 1.5) - 0.12 \cdot \max(0, \text{inflationPct} - 4) - 0.15 \cdot \max(0, \text{unemploymentPct} - 7) - 0.06 \cdot \text{fiscalStress}_t - 0.10 \cdot \text{warExhaustion}$$
4. **ความน่าจะเป็นการประท้วง ปฏิรูป หรือรัฐประหารแบบ Organic (รายเดือน):**
   - ห้ามยิงหาก `stability >= 65` (ปิดโอกาสเปลี่ยนระบอบที่เสถียรภาพ 80–92% อย่างสมบูรณ์)
   - ความเสี่ยงวิกฤตการเมือง:
     $$P_{\text{crisis}} = 0.25 \cdot \sigma\!\left(\frac{45 - \text{stability}}{8}\right) \cdot \left(0.5 + 0.5 \cdot \frac{\text{fiscalStress}_t}{100}\right)$$
   - แยกทิศทางผลลัพธ์ตามโครงสร้างอำนาจจริง: หาก `militaryLoyalty < 40` และ `regimeCategory` มีอิทธิพลทหารสูง → เกิด **Coup Attempt**; หาก `parliamentIndependence > 55` → เกิด **Reform / Snap Election**; หาก `oppositionPressure > 65` → เกิด **Mass Protest**
   - **แก้ Sign Inversion ของรัฐประหาร (`W2-02-02`):** รัฐประหารสำเร็จต้อง **ลดเสถียรภาพทันที** (`-15` ถึง `-25`), ลดความเชื่อมั่นนักลงทุน (`bondYieldPct += 2.5`), และเพิ่ม `oppositionPressure` แทนการบวก `+20–25%` เหมือนใน `v2.7.1`
   - **แก้ Sign Inversion ของศาล (`R2W2-09-01`–`02`):** คำนวณโอกาสยกฟ้องจาก `evidenceScore` ที่ปรับสเกลไม่ให้อิ่มตัวที่ 96–99 ร่วมกับ `judicialIndependence` เพื่อให้มีคำพิพากษา `ACQUITTED` เกิดขึ้นได้จริงตามความอิสระของศาล

#### 2.2.2 ห่วงโซ่ B: ภาวะขาดแคลนอุปทานและกลไกตลาด (Supply Shortage → Price Spike → Substitution / Import / Conflict)

แทนที่ `STRATEGIC_RESOURCE_PROFILES` rubber-band (`L4288`), `oilPriceIndex` mean-reversion (`L9864`), และ `world.chokepoints` แบบสถิต (`W1R-06-03`):

1. **อุปทานจริงต่อทรัพยากร $r \in \{\text{oil}, \text{semiconductors}, \text{rareEarths}, \text{foodGrain}\}$ ของรัฐ $s$:**
   $$S_{s,r}(t) = \sum_{c \in \text{OwnedCities}(s)} \text{prod}_{c,r}(t) \cdot (1 - \text{damage}_c) + \sum_{k \in \text{ActiveTradePartners}(s)} \text{importFlow}_{k \to s, r}(t) \cdot \tau_{\text{route}}(k, s)$$
   โดย $\tau_{\text{route}}(k, s) \in [0, 1]$ คือค่าส่งผ่านจริงของเส้นทางขนส่งซึ่งคูณด้วยสถานะของ `chokepoints` (เปิด = `1.0`, ตึงเครียด/ซ้อมรบ = `0.65`, ถูกปิดล้อม/สงคราม = `0.05`) และสถานะ `navalBlockade` ของท่าเรือปลายทาง
2. **อัตราส่วนขาดแคลนและดัชนีราคาตลาด (Market-Clearing Price Index):**
   $$\text{shortage}_{s,r}(t) = \max\!\left(0,\; \frac{D_{s,r}(t) - S_{s,r}(t)}{\max(1,\; D_{s,r}(t))}\right)$$
   $$\text{priceIndex}_r(t) = \text{clamp}_{40..400}\!\left( 100 \cdot \left(\frac{\sum_s D_{s,r}(t)}{\max(1, \sum_s S_{s,r}(t))}\right)^{\eta_r} \right)$$
   โดย $\eta_r \in [1.2, 2.2]$ คือความยืดหยุ่นราคาตามประเภทสินค้า (เช่น น้ำมันและชิปมีความยืดหยุ่นต่ำ ราคาจะพุ่งแรงเมื่อขาดแคลน) — **ไม่มีตัวดึงกลับค่า `100` แบบเทียม** ราคาจะลดลงเองเมื่ออุปทานกลับมาสมดุลหรืออุปสงค์หดตัวจากภาวะเศรษฐกิจถดถอย
3. **การตอบสนองแบบ Organic ของ AI และภาคเอกชนเมื่อ $\text{shortage}_{s,r} > 0.15$:**
   - **ระดับ 1 (Import Rerouting):** รัฐเจรจาเปิดคู่ค้าใหม่ที่มีส่วนเกิน $S_{k,r} > D_{k,r}$ และมีความสัมพันธ์ `rel.score >= 45`
   - **ระดับ 2 (Substitution & Domestic CapEx):** `world.needsV270` สะท้อน `unmetPct = shortage * 100` โดยตรง ทำให้ผู้ประกอบการเอกชนและรัฐลงทุนสร้างโรงงาน/เหมืองใหม่ (จ่ายเงินจาก `treasuryB` หรือทุนบริษัทจริง ใช้เวลาก่อสร้างเป็น tick จริง)
   - **ระดับ 3 (Strategic Friction & Conflict):** หากรัฐถูกปิดล้อมหรือถูกคว่ำบาตรจน $\text{shortage}_{s,r} > 0.35$ ต่อเนื่อง $> 90$ วัน จะเพิ่ม `casusBelliPressure` ต่อรัฐผู้ปิดล้อม/ผู้ครองแหล่งทรัพยากรหรือช่องแคบ ซึ่งขับเคลื่อนไปสู่การเจรจา การรวมแนวร่วม หรือสงครามอย่างเป็นธรรมชาติ (ไม่ติด Global 6-War Cap แบบแข็งทื่อ)

#### 2.2.3 ห่วงโซ่ C: การอนุรักษ์กำลังพล อาวุธ เสบียง และค่าบำรุงรักษากองทัพ (Zero Phantom Attrition & Zero Free Spawns)

แทนที่ `+40` ทหาร/5 วัน (`L7153`), `_oppV240` (`L5820`), กองกำลังพันธมิตรเสกฟรี (`L14020`), `Zero Military Upkeep` (`W1R-05-06`), และ `militaryReadiness` Hard-Reset (`W1R-05-08`):

1. **ค่าบำรุงรักษากองทัพประจำวัน (Daily Military Upkeep):**
   $$\text{dailyMilUpkeepB}_s = \frac{1}{365} \left( \text{activeTroops}_s \cdot c_{\text{troop}} + \sum_{e} \text{equipCount}_{s,e} \cdot c_e + \text{activeShips}_s \cdot c_{\text{ship}} \right) \cdot (1 + 0.6 \cdot \mathbb{I}_{\text{atWar}})$$
   หากคลังไม่พอจ่าย Upkeep → `militaryReadiness` และ `supplyEfficiency` ลดลงตามสัดส่วนการขาดงบ แทนที่จะสะสมกองทัพได้ไม่จำกัดฟรีๆ
2. **การเติมกำลังพลและเสบียงแบบอนุรักษ์ (Conserved Reinforcement):**
   - ทุกกำลังพล `deltaTroops` ที่เติมเข้า `fieldArmy` **ต้องหักออกจาก `sourceCamp.troops`** (และ `sourceCamp.troops` ต้องเกณฑ์จาก `st.manpowerPool` + จ่ายงบฝึกจริง)
   - ทุกกระสุน/เชื้อเพลิงที่เติมเข้าแนวรบ **ต้องเดินทางผ่านขบวนขนส่ง (Convoy)** ที่หักจากคลังต้นทางจริงและถูกสกัดกั้นได้จริงหากเส้นทางถูกตัดหรือปิดล้อม
   - กองกำลังพันธมิตร (`dispatchCoalitionExpeditionaryForceV210`) **ต้องหักทหาร รถถัง และ SAM ออกจากค่ายของรัฐผู้ส่งจริง** และคำนวณพลังแนวรบจากผลรวมหน่วยที่มีอยู่จริง (ไม่บวกทบซ้ำทุก 6 tick จนเฟ้อ `+48.2%`)
3. **Continuous Readiness & Gradual War Exhaustion Decay:**
   - เลิก Hard-Reset `militaryReadiness` ทุก 15 วัน เปลี่ยนเป็นสมการเข้าสู่ดุลยภาพแบบต่อเนื่องพร้อมคงผลกระทบจากไซเบอร์/ข่าวกรอง/ภัยพิบัติ:
     $$\text{readiness}_{t+1} = \text{clamp}_{5..100}\!\left( \text{readiness}_t + 0.15 \cdot (\text{targetReadiness}_{\text{logistics}} - \text{readiness}_t) + \Delta_{\text{events}} \right)$$
   - หลัง `endWarPeace`: ห้ามตั้ง `warExhaustion = 0` ทันที ให้ลดลงแบบ Exponential Decay $\text{warExhaustion}_{t+1} = \text{warExhaustion}_t \cdot 0.985$ และเคลื่อนย้าย `fieldArmies` กลับคืนสู่ค่ายต้นทางจริง

#### 2.2.4 ห่วงโซ่ D: การเติบโตของบริษัท ประชากร ความสัมพันธ์ และการต้านการผูกขาดแบบธรรมชาติ

1. **บริษัทเอกชน (ลบ `$5B` Floor Teleport — `R2W2-10-01`):** ยุบเหลือวงจรเติบโตเดียว (`stepCompanyLifecycleV270`) มูลค่าบริษัท (`valuationB`) คำนวณจากกระแสเงินสดและรายได้จริง `revenueB = marketDemand * marketShare * priceIndex` ลบต้นทุนจริง ไม่มี floor `$5B`
2. **ประชากรและ NPC (ลบ Adult Spawner):** เปิดท่อไหลต่อเนื่อง `kinV250 (เกิด) → youthV270 (วัยเรียน/ฝึกหัด 15–22 ปี) → world.npcs (วัยทำงาน)` โดยปลดเพดานรวม `< 400` เป็นโควตาตามสัดส่วนรัฐ
3. **ความสัมพันธ์การทูต (แทนที่ `runDiplomacyDrift` ค่าคงที่ `58/85` — `W1R-09-07`):** ให้ความสัมพันธ์ลู่เข้าหา **ดุลยภาพผลประโยชน์จริง** `targetRel(a, b) = baseIdeologyAlign + tradeDependenceBonus + allianceBonus - borderThreatPenalty - recentAtrocityMemory` โดย `recentAtrocityMemory` ค่อยๆ จางตามเวลาจริง (half-life 5–10 ปี)
4. **การต้านการขยายอำนาจแบบธรรมชาติ (แทนที่ `myCitiesCount >= 18` — `W1-03-03`):** วัดจาก **การขยายดินแดนเกินขีดความสามารถจริง (Overextension)** $\text{overext}_s = \max(0, \text{annexedUnassimilatedCities}_s) / \max(1, \text{coreCities}_s)$ ไม่ใช่จำนวนเมืองตั้งต้นปี 2026
5. **ความไม่พอใจระดับเมือง (แก้ Deadlock `resentment = 0` — `R2W2-07-01`):** เมืองปกติที่ไม่ถูกยึดครองสามารถสะสม `resentment` ได้จากภาษีสูงเกินไป บริการสาธารณะต่ำ ความเหลื่อมล้ำระหว่างเมืองหลวงกับภูมิภาค และวิกฤตการคลัง เพื่อเปิดทางให้ขบวนการปฏิรูปหรือแบ่งแยกดินแดนเกิดเองตามธรรมชาติได้จริง

### 2.3 ระบบตรวจสอบกฎอนุรักษ์แบบอัตโนมัติ (Conservation-of-Mass / Conservation-of-Money Checks)

เพื่อรับประกันว่าไม่มี PR ใดแอบเสกทรัพยากรจากอากาศ ให้สร้างโมดูล `ConservationAuditor` ที่รันใน CI Soak Test (ทุก tick หรือทุก 30 ticks) ด้วยสมการตรวจสอบ 4 แกนต่อไปนี้:

| แกนอนุรักษ์ | สมการ Invariant ที่ต้องเป็นจริงทุก Tick | เกณฑ์ความคลาดเคลื่อน (Tolerance) | ตัวอย่างบั๊กที่จะถูกจับได้ทันที |
| :--- | :--- | :---: | :--- |
| **1. การคลังและเงินตรา (Money & Debt)** | $\Delta \text{treasuryB}_s = \text{rev}_s - \text{exp}_s + \Delta \text{debtB}_s + \sum \text{transfers}_{\text{in}} - \sum \text{transfers}_{\text{out}}$ และ $\left|\sum_c \text{reserveShare}_c - 100\right| \le 0.05$ | $\pm 0.01\text{B}$ (Rounding) | `advanceNuclearProgram` `+$60B`, `dump_bonds` FX printer, Falsy-Zero `\|\| 50`, ค่าปฏิกรรมซ้ำ 205% |
| **2. การโอนข้ามรัฐ (Interstate Zero-Sum)** | สำหรับทุกการโอนเงิน/ค่าปฏิกรรม/ความช่วยเหลือ $A \to B$: $\Delta \text{cash}_A + \Delta \text{cash}_B = 0$ (เว้นแต่มีต้นทุนขนส่ง/ธรรมเนียมที่หักทิ้งชัดเจน $\le 0$) | $= 0$ | ผู้จ่ายหมดตัวแต่ผู้รับยังได้ `$5B` เต็ม |
| **3. กำลังพลและอาวุธ (Manpower & Gear)** | $\Delta(\text{campTroops} + \text{fieldTroops})_s = \text{recruited}_s - \text{casualties}_s - \text{demobilized}_s$ และ $\Delta \text{equip}_{s,e} = \text{produced}_{s,e} + \text{imported}_{s,e} - \text{exported}_{s,e} - \text{destroyed}_{s,e}$ | $= 0$ (Exact Integer) | `+40` ทหาร/5 วัน, `dispatchCoalition` เสกฟรี, `COMPANY_PRODUCTION_RUN` เสกฟรี, Phantom Attrition |
| **4. เสบียงและประชากร (Supplies & Lineage)** | $\Delta \text{stockpile}_{\text{node}} = \text{delivered} + \text{localProd} - \text{consumed} - \text{dispatched}$; NPC ใหม่ทุกตัวที่ `tick >= 1` ต้องมี `origin` เป็น `'YOUTH_GRADUATION'` หรือ `'EDIT_HUB'` | $= 0$ | `_oppV240` เทเลพอร์ตกระสุน, Adult NPC Magic Spawner |

```javascript
// รูปแบบการตรวจสอบ Conservation Ledger ใน CI (tests/test_organic_conservation.mjs)
function assertConservationStep(beforeSnap, afterSnap, stepLedger) {
  for (const stId of Object.keys(afterSnap.states)) {
    const b = beforeSnap.states[stId];
    const a = afterSnap.states[stId];
    const l = stepLedger.states[stId] || { rev: 0, exp: 0, debtDelta: 0, netTransfers: 0, recruited: 0, casualties: 0, demob: 0 };

    // 1. Money Conservation
    const expectedTreasury = b.treasuryB + l.rev - l.exp + l.debtDelta + l.netTransfers;
    if (Math.abs(a.treasuryB - expectedTreasury) > 0.05) {
      throw new Error(`CONSERVATION_MONEY_VIOLATION [${stId}]: actual=${a.treasuryB}, expected=${expectedTreasury}`);
    }

    // 2. Manpower Conservation
    const beforeTroops = b.totalCampTroops + b.totalFieldTroops;
    const afterTroops = a.totalCampTroops + a.totalFieldTroops;
    const expectedTroops = beforeTroops + l.recruited - l.casualties - l.demob;
    if (afterTroops !== expectedTroops) {
      throw new Error(`CONSERVATION_MANPOWER_VIOLATION [${stId}]: actual=${afterTroops}, expected=${expectedTroops}`);
    }
  }

  // 3. Reserve Currency Sum = 100%
  const sumRes = Object.values(afterSnap.reserveCurrencyShares || {}).reduce((acc, v) => acc + v, 0);
  if (Math.abs(sumRes - 100) > 0.05) {
    throw new Error(`CONSERVATION_FX_SHARE_VIOLATION: sum=${sumRes}`);
  }
}
```

## ส่วนที่ 3: รายการตรวจสอบ Code Review สำหรับทุก PR ในอนาคต (PR Code Review Checklist: Red Flags vs Approved Patterns)

วิศวกรทุกคนต้องตรวจสอบ PR ตามตารางนี้ก่อนขออนุมัติ และผู้ตรวจ (Reviewer) ต้อง **ปฏิเสธ (Request Changes)** ทันทีหากพบ Red Flag แม้เพียงข้อเดียว

### 3.1 ตารางเปรียบเทียบ Red Flags vs Approved Patterns

| หมวดหมู่ | Red Flag (ห้ามผ่าน PR เด็ดขาด) | Approved Pattern (รูปแบบที่อนุมัติ) |
| :--- | :--- | :--- |
| **1. Country ID & Protagonist** | `if (st.id === 'TH')`, `if (st.id !== 'US' && st.id !== 'CN')`, `const stId = ev.stateId \|\| 'TH'`, `world.playerStateId`, `if (!world.aiSandbox)` | อ่านจากคุณสมบัติรัฐ (`isMajorArmsExporter(st)`, `st.regimeCategory`, `st.gdpB >= threshold`); เหตุการณ์ระดับโลกที่ไม่มีรัฐเจ้าของให้คืน `null` หรือ `[]`; ลบเงื่อนไข player/aiSandbox ทั้งหมด |
| **2. Iteration & Quotas** | `for (const k in world.states) { ... if (count >= 6) break; }`, `Object.values(world.states).find(...)`, `(t + i * 3) % 60 === 0`, `evalCursor = 0`, `if (count === 0) parties[0].popularity += ...` | ใช้ `getShuffledIds(world.states, seed, tick, 'domain')` (canonical sort → seeded Fisher-Yates); ใช้ Per-State Quota / Round-Robin / Stratified Sampling; ลบ `if (count === 0)` fallback ทั้งหมด |
| **3. Determinism & PRNG** | `Math.random()`, `Date.now()`, ใช้ `rng` กลางตัวเดียวโดยลำดับการเรียกเปลี่ยนตาม `Object.keys()` | ใช้ `deriveDomainRng(world.seed, world.tick, 'domain_tag')` และ `world.tick` เท่านั้น |
| **4. Money & Fiscal Conservation** | `st.treasuryB += 60` (ไม่บวกหนี้), `const cash = st.treasuryB \|\| 50`, `Math.max(5, payment)` (จ่ายเกินเงินที่มี), `gdpB = Math.max(120, ...)` | ตรวจ `Number.isFinite(v)` แทน `\|\|`; ปฏิเสธเมื่อคลังไม่พอหรือบันทึก `sovereignDebt.totalDebtB += bondB` พร้อมอัปเดต `bondYieldPct`; การโอนข้ามรัฐต้องหักจากผู้จ่ายเท่ากับที่บวกให้ผู้รับ (`transfer = Math.min(avail, req)`) |
| **5. Military & Logistics Conservation** | `f.troops += 40`, `camp.tanks += 28` (จากกองกำลังพันธมิตร/บริษัทโดยไม่หักต้นทาง), `node.ammo = 1000`, `st.militaryReadiness = calcBase()` (Hard-Reset) | เบิกจ่ายกำลังพล/อาวุธ/เสบียงจากค่าย/คลัง/ขบวนขนส่งต้นทางจริง พร้อมบันทึกใน `stepLedger`; ปรับ `militaryReadiness` แบบต่อเนื่องและคงผลกระทบของเหตุการณ์อื่น |
| **6. Organic Emergence vs Timers** | `if (t % 12 === 8 && st.gdpB < 800) triggerRegimeStruggle()`, `startSummit(..., { forced: true })`, `foundCompany(..., { force: true })`, `if (rng.chance(0.2)) st.gdpB *= 1.02` | ใช้ Continuous Pressure Curve $\sigma(x)$ ที่มี Threshold จากสถานะจริง (`stability < 65`, `fiscalStress`, `unmetPct >= 15`); ยกเลิก flag `forced`/`force` และลอตเตอรี่สุ่มแจกบัฟทั้งหมด |
| **7. Rubber-Banding & Clamps** | `sr.oil = sr.oil * 0.8 + STATIC_2026[st.id].oil * 0.2`, `rel.score += (58 - rel.score) * 0.04`, `oilPriceIndex * 0.85 + 15`, `if (myCitiesCount >= 18) penalize()`, `if (!cur.playerEdited) reAddMember()` | คำนวณดุลยภาพจากโรงงาน/เมือง/คู่ค้า/ผลประโยชน์ปัจจุบันจริง; วัด Overextension จาก `annexedUnassimilatedCities`; เคารพการถอนตัวจากพันธมิตรแบบ Organic |
| **8. UI & Read-Path Purity** | `uiState.selectedStateId = 'TH'`, เรียก `Engine.ensure*()` / `decideLifePathV270()` / `enrichCompaniesConnectionV200()` / `world.chronicle.unshift()` ในฟังก์ชัน `render*` หรือ `get*`, ใช้ `Number(val) \|\| fb` | เริ่ม UI ที่ `'world:WORLD'` / `null`; ฟังก์ชัน Read/Render ต้องเป็น Pure Function (Diff = 0 bytes); ใช้ `sanitizeNumber(raw, { min, max, fallback })` เพื่อรับค่า `0` ได้และกัน `NaN`/`Infinity` |

### 3.2 ขั้นตอน PR Sign-Off Gate (4 คำสั่งบังคับก่อน Merge)

ห้าม Merge PR ใดๆ เข้าสู่สาขาหลักจนกว่าจะผ่านทั้ง 4 Gate ด้านล่างด้วย Exit Code `0`:
1. **Gate 1 — Neutrality Static Linter:** `node scripts/lint_neutrality.mjs` (0 Errors สำหรับ `NEUT-001` ถึง `NEUT-006`)
2. **Gate 2 — Permutation Symmetry Test:** `node tests/test_permutation_symmetry.mjs` (3 Seeds × 3 ปี, A/B Reversed Order $|\rho| < 0.20$, $Q1/Q4 \in [0.75, 1.35]$, `resolveActorForChronicleV270(..., null)` คืน `[]`)
3. **Gate 3 — Organic Conservation & Causality Soak Test:** `node tests/test_organic_conservation.mjs` (รัน 5 ปีจำลองโดยเปิด `ConservationAuditor` ทุก tick: 0 Money/Manpower/FX violations, 0 Regime Change ที่ `stability >= 65`, 0 Startup `$5B` Teleport)
4. **Gate 4 — Pure Observer Read-Only Zero-Diff Test:** `node tests/test_observer_zero_diff.mjs` (Deep Snapshot Diff = `0 bytes` หลังเรียก Read/Render APIs ทุกตัวที่ `tick` คงที่)
