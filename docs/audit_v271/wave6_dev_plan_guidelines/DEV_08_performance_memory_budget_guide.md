# DEV-08 — คู่มืองบประมาณวิศวกรรมสมรรถนะ หน่วยความจำ และการทดสอบระยะยาว 20 ปี (Performance, Memory & 20-Year Soak Engineering Budget Guide)

**เอกสารอ้างอิงชุด:** World 2026 Engineering Guidelines (`wave6_dev_plan_guidelines`)  
**ผู้จัดทำ:** Performance & Systems Engineer (DEV-08) — โหมด Read-Only Reference  
**ขอบเขตเป้าหมาย:** World 2026 `v2.7.1` → `v3.0+` (ห้ามแก้ไขไฟล์ใน `world2026_dev/` โดยเอกสารนี้เป็นข้อกำหนดมาตรฐานสำหรับการพัฒนาและตรวจรับโค้ด)  
**หลักฐานอ้างอิงหลัก:** `OV_08`, `W4_06`, `R2W4_06`, `W1_01`, `R2W1_01` และผลวิเคราะห์โครงสร้าง `src/engine.js` (41,565 บรรทัด)

## บทสรุปเจตนารมณ์และสถานะตั้งต้น (Baseline Reality Check)

จากผลการตรวจสอบเชิงลึกข้าม 6 Seeds รวมกว่า 20,000+ ticks ใน `OV_08`, `W4_06` และ `R2W4_06` ระบบจำลอง World 2026 `v2.7.1` มีความลึกของกลไกสูงแต่ยังสอบไม่ผ่านเกณฑ์ความยั่งยืนระยะยาวบนเบราว์เซอร์ (คะแนนรวม **28.7 / 100**) โดยมีตัวเลขตั้งต้นที่ต้องแก้ไขอย่างเป็นระบบดังนี้:

1. **ความหน่วงของ Tick และ Telemetry Blindness (`R2W4-06-01`, `W1-01-06`):** ตัววัด `world.metrics.tickTimesMs` จับเวลาเฉพาะ `stepDay` ชั้นในสุด (`L2728–2816` = `4.327 ms/t`) จึงซ่อนต้นทุนของอีก 15 wrapper ชั้นนอกไว้ถึง **70.2%–80.7%** ขณะที่ `True stepDay` เฉลี่ยอยู่ที่ **`21.077 ms/t`** (Y6–Y10 พุ่ง **`21.984–42.89 ms/t`**) และมี Annual/Monthly Spike สูงสุดถึง **`642.89 ms`** (`R2W4-06-09`)
2. **การขยายตัวของหน่วยความจำและ RAM Amplification (`W4-06-06`, `R2W4-06-08`):** Raw `world` JSON โตจาก `61.22–79.08 MB` (Y0) เป็น `93.54–144.14 MB` (Y10) โดยแคชซ้ำซ้อน `world._summaryCache` (`49.49 MB`) + `world._stateBuckets` (`37.11 MB`) กินพื้นที่ถึง **60.1% (`86.60 MB`)** ดัน V8 Heap พุ่ง **`592.1–975.7 MB`** และ RSS สูงสุด **`1,128.6 MB`**
3. **ขนาดไฟล์เซฟล้นโควตาและทำลาย Determinism (`W4-06-06`, `R2W4-06-03`, `R2W1-01-02`, `R2W1-01-03`):** `serializeWorldForSave` สร้างไฟล์ขนาด **`15.67–15.76 MB`** (UTF-8) ตั้งแต่วันที่ 0 และพุ่งเป็น **`42.71–43.66 MB`** ในปีที่ 10 (คาดทะลุ `65–75 MB` ในปีที่ 20) พร้อมบล็อก Main Thread นาน **`912–3,394.48 ms`** จาก Double-Serialization (`L2925`) อีกทั้งการลบฟิลด์ Authoritative State ของ NPC ยังทำให้ NPC **95.7%–97.5%** กลายพันธุ์หลังโหลดเซฟ

คู่มือฉบับนี้กำหนด **Hard Budgets**, **Algorithmic Optimization Playbook**, **Memory & Ring-Buffer Retention Policy**, และ **Profiling & Regression Benchmark Workflow** เพื่อให้ World 2026 รันต่อเนื่อง 20 ปี (`7,300 ticks`) บนทั้ง Node.js และ Chromium ได้อย่างเสถียร ลื่นไหล และคง Bit-Exact Determinism 100%

## 1. งบประมาณสมรรถนะและหน่วยความจำขั้นเด็ดขาด (Hard Performance & Memory Budgets)

ทุกแพตช์ที่แตะต้อง `src/engine.js` หรือ `src/ui.js` ต้องผ่านเกณฑ์ต่อไปนี้เป็น **Hard Release Gate** โดยไม่มีข้อยกเว้น

### 1.1 ตารางงบประมาณหลัก (Primary Engineering Budget Table: Y0 – Y20)

| ตัวชี้วัด (Budget KPI) | ค่าจริง `v2.7.1` (Measured Baseline) | งบประมาณเป้าหมาย (Hard Budget) | หมายเหตุและขอบเขตการวัด |
| :--- | :---: | :---: | :--- |
| **Mean Tick Latency (Y0 / Y10 / Y20)** | `14.59` / `21.98–42.89` / `N/A (Crash Y6)` | **`< 5.0 ms/tick`** ทุกช่วง (Y0, Y10, Y20) | วัดที่ชั้นนอกสุดของ `Engine.stepDay` ครอบทุก wrapper (`L40992`) ข้าม 5 Seeds |
| **P99 Tick Latency (Y0–Y20)** | `80–210+ ms` | **`< 15.0 ms`** | ค่าเปอร์เซ็นไทล์ที่ 99 ของทุก tick ตลอด `7,300 ticks` |
| **Max Single-Tick Spike (Hard Ceiling)** | `212.37–642.89 ms` (`R2W4-06-09`) | **`< 25.0 ms`** | รวมวันสิ้นปี (`dayOfYear === 365`) และวันขึ้นรอบเดือน/ไตรมาส |
| **V8 Heap Used (Post-GC Plateau)** | `592.1–975.7 MB` @ Y10 (`W4_06`) | **`< 250 MB`** (คงที่หลัง Year 2) | ความชันการโต Y2 → Y20 ต้อง **`<= 2.0 MB/ปี`** (Zero Linear Leak) |
| **Process RSS (Node.js / Tab Memory)** | `756.9–1,128.6 MB` @ Y10 (`W4_06`) | **`< 380 MB`** (คงที่หลัง Year 2) | ป้องกัน OOM บน Safari iOS / Chrome Android และแท็บเบราว์เซอร์ทั่วไป |
| **Raw Live `world` Footprint (ไม่รวม Cache)** | `93.54–144.14 MB` (`86.6 MB` คือ Cache) | **`< 35 MB`** ในหน่วยความจำ | ย้าย `_summaryCache` / `_stateBuckets` ออกเป็น `WeakMap` นอก `world` |
| **Serialized Save Size (Uncompressed UTF-8)** | `15.7 MB` (Y0) → `43.66 MB` (Y10) | **`< 3.0 MB`** ณ Year 20 (`7,300 ticks`) | ใช้ Schema Delta + ID-Only References + Ring-Buffer Caps + Dictionary Coding |
| **Serialized Save Size (Compressed Gzip)** | ไม่มีการบีบอัด (พัง `localStorage` 5 MB) | **`< 800 KB`** ณ Year 20 (`7,300 ticks`) | บีบด้วย `CompressionStream('gzip')` / `zlib.gzipSync` เก็บลง **IndexedDB** |
| **Save Serialize + Compress Freeze Time** | `912–3,394.48 ms` (`R2W4-06-03`) | **`< 150 ms`** (Serialize `< 80 ms`) | Single-Pass `JSON.stringify(world, replacer)` + Async Gzip Stream |
| **Browser UI Frame Budget (60 FPS)** | Chronicle Render `~332 ms/t` (`OV_08`) | **`<= 16.67 ms/frame`** (`Sim < 5 ms`, `UI < 6 ms`) | เหลือ Headroom `>= 5.67 ms` สำหรับ Browser Composite & Minor GC |
| **20-Year Soak Crash & Drift Gate** | `1/6` Crash @ Y6, `8–35` Orphan Parties | **0 Crashes, 0 Orphan Parties, 0 `NaN`** | รัน 5 Seeds × `7,300 ticks` + Save/Load Round-Trip 0 Diffs |

### 1.2 การจัดสรรงบประมาณเวลา CPU รายระบบย่อย (Per-Subsystem CPU Allocation Budget: รวม `< 5.0 ms/tick`)

จากผล Micro-Profiling 16 ชั้นของ `stepDay` ใน `R2W4-06-01` และ Top-10 Hotspots ใน `R2W4-06-02` การลดเวลาจาก `21.077 ms/t` ลงต่ำกว่า `5.0 ms/t` ต้องจัดสรรโควตาเวลาแบบแข็งให้แต่ละกลุ่มงานดังนี้:

| กลุ่มระบบย่อย (Consolidated Pipeline Stage) | ค่าจริง `v2.7.1` (`ms/t`) | งบประมาณเป้าหมาย (`ms/t`) | กลยุทธ์หลักในการบีบเวลา |
| :--- | :---: | :---: | :--- |
| **1. Core Economy, Finance & Trade (`L01` ส่วนฐาน + `L09` + `L11` + `L03`)** | `~6.80` | **`<= 1.10`** | O(1) State/City Index, Dirty-Flag `getStateSummaryMetrics`, Trade War Sunset Cap |
| **2. Warfare, Military Graph & Coalitions (`L05` + `L02` + `L06` ส่วนทหาร)** | `~5.55` | **`<= 1.00`** | Index `militaryUnitsByStateId` & `parentArmyByCampId`, ล้าง `theaterCommands` ที่จบแล้ว, ปิด `O(W×P×U)` |
| **3. NPC Unified Mind, Careers & Autonomy (`L01` NPC + `L15` + `L16`)** | `~3.80` | **`<= 1.10`** | ลบข้อยกเว้น `world.tick > 5`, Staggered Cohort Processing, Pre-indexed Entity Lookups |
| **4. Internal Politics, Parties, Houses & Crises (`L04` + `L08` + `L12` + `L13` + `L14`)** | `~3.42` | **`<= 0.90`** | ย้าย `elections` เก่าเข้า archive, ยุบ Orphan Parties ทันที, Dirty-Flag Power Network |
| **5. Chronicle, Reporting & History Compaction (`L10` + `L07` + `addChronicle`)** | `~1.83` | **`<= 0.45`** | Ring-Buffer Push O(1) แทน `unshift()` O(N), Lazy Report Generation (สร้างเฉพาะเมื่อเปิดอ่าน) |
| **6. Index Maintenance, Validation & Safety Margin** | `—` | **`<= 0.45`** | Incremental Index Update แทน Full Rebuild |
| **รวมงบประมาณสุทธิต่อ 1 Tick (`Total True stepDay`)** | **`21.08 ms/t`** | **`<= 5.00 ms/t`** | **ลดเวลาประมวลผลลง `>= 76.3%` และคุม Drift Y0→Y20 `< +15%`** |

### 1.3 กฎเหล็กการควบคุม V8 Heap Plateau (Zero Linear Leak Contract)

สาเหตุที่ V8 Heap พุ่งจาก `56.4 MB` เป็น `975.7 MB` ใน `W4_06` ไม่ใช่แค่จำนวนข้อมูลดิบ แต่เกิดจาก **3-Layer Object Reference Amplification** (`world.*` + `_stateBuckets` + `_summaryCache`) และ **Unbounded Maps/Arrays** ที่ไม่มีตัวตัดปลาย กฎบังคับเพื่อคุมให้ Heap แบนราบ (Flat Plateau) หลัง Year 2 คือ:

1. **Zero Object Duplication in Caches:** ห้ามเก็บ Full Entity Object (`state`, `city`, `npc`, `company`) ซ้อนในแคชใดๆ เด็ดขาด (`R2W4-06-08`, `R2W1-01-03`) ให้เก็บเฉพาะ **Primitive Scalars** และ **ID Arrays (`string[]`)**
2. **External WeakMap Storage for Runtime Caches:** ย้าย `_summaryCache`, `_stateBuckets`, `_powerCache`, `_reportsCache` และ `_idx` ออกจาก enumerable keys ของ `world` ไปเก็บใน `const WORLD_RUNTIME_CACHE = new WeakMap()` (หรือ `Object.defineProperty(world, '_idx', { enumerable: false, configurable: true, value: ... })`) เพื่อให้ GC เก็บกวาดได้ทันทีเมื่อเปลี่ยนโลกและไม่หลุดเข้า `JSON.stringify`
3. **Zero Unbounded Collections:** ทุก Array และ Dictionary ใน `world` ที่โตตาม `tick` ต้องมี **Hard Cap + Eviction/Summarization Policy** ระบุไว้ในหมวดที่ 3 ของเอกสารนี้ และต้องผ่านการตรวจสอบใน `compressWorldHistoryAndChronicle` ทุก 30 ticks

## 2. คู่มือการปรับปรุงอัลกอริทึม (Algorithmic Optimization Playbook)

จากการสแกนเชิงสถิติใน `src/engine.js` พบการสร้างอาร์เรย์ชั่วคราวและสแกนเชิงเส้นซ้ำซ้อนมหาศาล: `Object.values(world.states)` **156 จุด**, `Object.values(world.cities)` **121 จุด**, `Object.values(world.npcs)` **66 จุด**, `Object.values(world.camps)` **45 จุด**, `Object.values(world.armies)` **9 จุด**, `Object.values(world.militaryUnits)` **8 จุด**, `.filter(` **497 จุด** และ `.find(` **412 จุด** ซึ่งเมื่อซ้อนในลูปรายวัน/รายสัปดาห์จะกลายเป็น $O(N^2)$ และ $O(W \times P \times U)$ ทันที

### 2.1 โครงสร้าง O(1) Indexed Maps (`world._idx`)

สร้างตัวจัดการดัชนีกลาง **`WorldIndexManager`** ที่แนบกับ `world` แบบ `enumerable: false` (ไม่ถูก serialize ลงไฟล์เซฟ) และสร้างใหม่แบบ deterministic ภายใน `< 2 ms` ตอน `createInitialWorld` / `migrateWorld`

```js
// โครงสร้าง O(1) Index แบบ Non-Enumerable (ไม่หลุดเข้า JSON.stringify)
function createWorldIndex(world) {
  const idx = {
    version: 1,
    builtAtTick: world.tick || 0,

    // 1. Primary O(1) Entity Maps (Map<id, Entity>)
    stateById: new Map(),
    cityById: new Map(),
    personById: new Map(),
    companyById: new Map(),
    warById: new Map(),
    battleById: new Map(),
    armyById: new Map(),
    unitById: new Map(),
    campById: new Map(),
    partyById: new Map(),

    // 2. Secondary Grouped Buckets (Map<parentId, Entity[]>) — ทดแทน .filter() ซ้อนลูป
    citiesByStateId: new Map(),
    personsByStateId: new Map(),
    alivePersonsByTier: [ [], [], [], [] ], // Tier 0..3 สำหรับ staggered mind eval
    companiesByStateId: new Map(),
    militaryUnitsByStateId: new Map(),
    armiesByStateId: new Map(),
    campsByStateId: new Map(),
    parentArmyByCampId: new Map(),          // แก้ O(Camps × Armies) ใน ensureDeepMilitaryGraphV150
    partiesByStateId: new Map(),
    activeWarsByStateId: new Map(),
    battlesByWarId: new Map(),

    // 3. Sorted Canonical Key Lists (ป้องกัน Insertion-Order Bias และหลีกเลี่ยง Object.values() ซ้ำ)
    activeStateIds: [],
    activeWarIds: [],

    // 4. Dirty Flags สำหรับ Lazy Aggregation
    dirtyStates: new Map(), // Map<stateId, number (bitmask)>
    dirtyGlobal: 0
  };

  Object.defineProperty(world, '_idx', {
    value: idx,
    writable: true,
    enumerable: false,
    configurable: true
  });
  return rebuildWorldIndex(world);
}
```

#### กฎการบำรุงรักษาดัชนีแบบ Incremental (Zero Stale Pointer Rule)
เพื่อไม่ให้เกิด Dangling References ข้ามระบบเหมือนกรณี `executeStateUnification` (`R2W1-01-04`) หรือ Orphan Parties (`W4-06-01`, `R2W4-06-10`) การเพิ่ม/ลบ/โอนย้าย Entity ทุกจุดต้องผ่านตัวช่วยกลางของ Index เสมอ:
- `idxAddPerson(world, npc)` / `idxRetireOrKillPerson(world, npcId)` → อัปเดต `personById`, `personsByStateId`, `alivePersonsByTier` และตั้ง `markStateDirty(world, npc.stateId, DIRTY_POL)`
- `idxTransferCity(world, cityId, oldStateId, newStateId)` → ย้าย bucket ใน `citiesByStateId` และตั้ง `markStateDirty` ทั้งสองรัฐด้วย `DIRTY_POP | DIRTY_ECON | DIRTY_MIL`
- `idxRegisterCompany(world, comp)` / `idxRetireCompany(world, compId)` → แทนที่การทำ `world.companies.find(c => c.id === id)` (84 จุดใน `src/engine.js`) ด้วย `world._idx.companyById.get(id)` แบบ $O(1)$
- `idxDissolveState(world, removedStateId, absorberStateId)` → ลบออกจาก `stateById`, `activeStateIds`, ยุบ `partiesByStateId.get(removedStateId)` เป็น `'DISSOLVED'` ทันที, โอนกองทัพ/เมือง/หน่วยรบ และ invalidate cache ของรัฐที่เกี่ยวข้องทั้งหมดในจุดเดียว

### 2.2 การแก้คอขวด Top-5 CPU Hotspots ด้วย `world._idx`

1. **`ensureCoalitionTheaterCommandsV210` (`L13860–13984`, Drift `+1,585%`, `R2W4-06-02`):**
   - **ปัญหาเดิม:** รันทุก 6 ticks แล้ววน `partners.forEach` เรียก `Object.values(world.militaryUnits).filter(u => u.stateId === pid)` ซ้ำเป็น $O(W \times P \times U)$ และไม่เคยลบ `world.theaterCommands[cmdId]` เมื่อสงครามจบ
   - **วิธีแก้:** เปลี่ยนไปอ่าน `world._idx.militaryUnitsByStateId.get(pid) || EMPTY_ARR` ($O(1)$ lookup) และลบ `world.theaterCommands[cmdId]` ทันทีใน `endWarPeace` / `applyVassalization` / `applyReparationsPeace`
2. **`ensureDeepMilitaryGraphV150` (`L5179–5225`, Max Spike `332.77 ms`, 1,224 calls/10y):**
   - **ปัญหาเดิม:** วน `Object.values(world.camps)` ซ้อน `Object.values(world.armies).find(...)` ($O(C \times A)$) ทุกครั้งที่ cache อายุ 60 ticks หมดอายุ และถูกเรียกซ้ำหลายครั้งใน tick เดียว (`L5841`, `L5846`, `L5858`, `L5896`, `L5939`, `L5973`)
   - **วิธีแก้:** ใช้ `world._idx.parentArmyByCampId.get(camp.id)` ($O(1)$), เปลี่ยนจาก TTL 60 ticks เป็น **Dirty-Flag Trigger (`DIRTY_MIL`)** เฉพาะรัฐที่กองทัพเปลี่ยนแปลงจริง และลบการเรียกซ้ำใน `runSmartWarAI` ให้เรียกครั้งเดียวก่อนเริ่มรอบสงคราม
3. **`runSmartWarAI` (`L5806–5834`, `1.840 ms/t`, Drift `+1,042%`, Max Spike `303.13 ms`):**
   - **ปัญหาเดิม:** กรอง `world.wars` ไม่เข้มงวด (`W1-01-05`), สแกนเมือง/ค่าย/หน่วยรบด้วย `Object.values().filter()` ซ้ำทุก 6 ticks และสร้าง `world.battles` สะสมไม่จำกัด
   - **วิธีแก้:** วนเฉพาะ `world._idx.activeWarIds` ที่ `war.status === 'War'` เท่านั้น, ดึงเมือง/ค่าย/หน่วยรบจาก `world._idx.*ByStateId`, และจำกัด `world.battles` ด้วย Ring-Buffer Policy (หมวดที่ 3)
4. **`getStateSummaryMetrics` (`L1470–1555`, 104,860 calls/10y, `1.119 ms/t`, `86.6 MB` RAM):**
   - **ปัญหาเดิม:** คืน object ที่ฝัง array ของ object ตัวเต็ม (`cities`, `camps`, `carriers`, `npcs`, `companies`) ลง `world._summaryCache[stateId]` และคำนวณใหม่ทุก tick แม้รัฐนั้นไม่มีการเปลี่ยนแปลง
   - **วิธีแก้:** แยกเป็น **Scalar Summary Cache** ที่เก็บเฉพาะตัวเลข (`totalPopM`, `avgInfra`, `totalTroops`, `eqTotals`, `militaryPowerScore`, `nuclearScore`) ใน `WeakMap` และคำนวณใหม่เฉพาะเมื่อ `(idx.dirtyStates.get(stateId) & DIRTY_SUMMARY) !== 0` (ส่วนใครที่ต้องการรายการ entity ให้ดึงตรงจาก `world._idx.*ByStateId.get(stateId)`)
5. **`evaluateNPCUnifiedMind` (`L2122`, 303,336 calls/10y, `1.744 ms/t`) & `addChronicle` (`L1605`, 42,188 calls/10y, `1.067 ms/t`):**
   - **ปัญหาเดิม:** `addChronicle` ใช้ `unshift()` บน array ใหญ่ทำให้เลื่อน element ทั้งหมด $O(N)$ ทุกครั้งที่เกิดข่าว และ `evaluateNPCUnifiedMind` วนหาเมือง/พรรค/บริษัทด้วย `.find()`
   - **วิธีแก้:** เปลี่ยน `world.chronicle` เป็น Ring Buffer หรือ append-only (`push`) แล้วอ่านย้อนกลับใน UI (ลดเวลาจาก $O(N)$ เหลือ $O(1)$) และให้ `evaluateNPCUnifiedMind` อ่านรัฐ/เมือง/พรรคผ่าน `world._idx` ทั้งหมด

### 2.3 สถาปัตยกรรม Dirty-Flag Aggregation

แทนที่จะคำนวณค่ารวมระดับรัฐหรือระดับโลกใหม่ทั้งหมดในทุก tick หรือทุกครั้งที่ UI ขอข้อมูล ให้กำหนด Bitmask 5 บิตใน `world._idx.dirtyStates`:

```js
const DIRTY_POP     = 1 << 0; // ประชากร/ผู้อพยพ/เมืองเปลี่ยน
const DIRTY_ECON    = 1 << 1; // GDP/คลัง/หนี้/บริษัท/สงครามการค้าเปลี่ยน
const DIRTY_MIL     = 1 << 2; // กองทัพ/ค่าย/เรือ/หน่วยรบ/นิวเคลียร์เปลี่ยน
const DIRTY_POL     = 1 << 3; // พรรค/ผู้นำ/NPC Tier 0-1/ความมั่นคงเปลี่ยน
const DIRTY_DIPLO   = 1 << 4; // ความสัมพันธ์/พันธมิตร/สงครามเปลี่ยน
const DIRTY_SUMMARY = DIRTY_POP | DIRTY_ECON | DIRTY_MIL | DIRTY_POL;
```

- **กฎการใช้งาน:** ทุก mutation หลักเรียก `markStateDirty(world, stateId, flag)` (ต้นทุน 1 Map lookup `~0.0001 ms`)
- **กฎการอ่าน:** `getStateSummaryMetrics(world, stateId)` ตรวจ `(dirtyMask & DIRTY_SUMMARY) === 0` → คืน cached scalar summary ทันทีใน $O(1)$ โดยไม่สร้าง array ใหม่และไม่ก่อ GC allocation; หาก dirty จะคำนวณเฉพาะส่วนที่บิตเปิดแล้วล้างบิตนั้นออก
- **ผลลัพธ์:** ลดจำนวนการคำนวณซ้ำของ `getStateSummaryMetrics` จาก `104,860` ครั้ง/10 ปี ลงมากกว่า **80%** และลด GC Pause จากการจัดสรรชั่วคราว

### 2.4 การกระจายรอบงานโดยไม่ทำลาย Determinism (Deterministic Staggering & Cadence De-Collision)

ใน `v2.7.1` มี 2 ปัญหาใหญ่ที่ทำให้เกิด Latency Spike สูงสุด **`642.89 ms`** (`R2W4-06-09`) และ Dead Code (`R2W1-01-01`): (1) งานรายปี/รายเดือน/รายสัปดาห์ตกพร้อมกันที่ Tick `1095` และ `2920`, และ (2) `world.tick > 5` ที่ `L2790–2791` ทำให้ Day 1 ประมวลผล NPC ทั้งโลกพร้อมกันจนค้าง `41.23 ms` และดูดคลังหาย `-$3,620B` (`W4-06-03`)

#### กฎ 4 ข้อของ Deterministic Staggering
1. **ตารางจัดคิวกลางเดียว (Single Central Scheduler Table):** ห้ามกระจาย `if (t % N === K)` แบบซ้ำซ้อนข้าม 16 wrapper และห้ามเช็ค modulo ซ้อนในฟังก์ชันลูก (แก้บั๊ก `t % 3 === 1` vs `world.tick % 3 === 0` ใน `evaluateWarCapitulations` `R2W1-01-01` ให้หมดสิ้น)
2. **กระจาย Modulo Offsets ให้เป็น Prime-Staggered ไม่ชนกัน:**

| รอบงาน (Cadence) | ระบบงาน | Offset เดิมที่ชนกัน (`W1-01-08`) | Offset ใหม่ (De-Collided) |
| :--- | :--- | :---: | :---: |
| **ทุก 3 วัน (`t % 3`)** | War Capitulation / Tactical Frontline | `t % 3 === 1` (ในลูกเช็ค `=== 0`) | `t % 3 === 1` (ลบ modulo ในลูก) |
| **ทุก 6 วัน (`t % 6`)** | SmartWarAI / Coalition Theater / Naval Blockade | ชนกัน 3 ระบบที่ `t % 6 === 0` | แยกเป็น `0`, `2`, `4` |
| **ทุก 15 วัน (`t % 15`)** | Internal Politics / Factions / Underground | ชนกับ `t % 30` และ `dayOfYear === 365` | `t % 15 === 3` |
| **ทุก 30 วัน (`t % 30`)** | Finance / TradeWar / Migration / Entrepreneur / Party | ชนกันที่ `0`, `14`, `19` และชน `t % 90 === 19` | แยกเป็น `2`, `7`, `13`, `19`, `26` (ห้ามลงท้ายที่ `0` เพื่อไม่ชนวันสิ้นปี) |
| **ทุก 90 วัน (`t % 90`)** | Mid-Life Switch / Alliance Calculus / Deep Reports | ชน `t % 30 === 19` ที่ `19` | แยกเป็น `11`, `41`, `71` |
| **รายปี (`dayOfYear`)** | `runAnnualGenerationalAndCareerCycle` (เดิม `124–396 ms`) | รันครบ 60 รัฐในวันเดียว (`dayOfYear === 365`) | **Staggered 12 วัน (`dayOfYear` 1..12):** วันละ 5 รัฐตาม `activeStateIds` ที่เรียงตัวอักษรแล้ว |

3. **Per-Entity Deterministic PRNG (คง Bit-Exact 100% แม้เปลี่ยนลำดับ Batch):**
   - ห้ามใช้ shared sequential `rng` ข้ามหลายรัฐหรือหลาย NPC ในงานที่ stagger เพราะหากจำนวน NPC ในรัฐ A เปลี่ยน จะดึงลำดับสุ่มของรัฐ B เพี้ยนทั้งหมด (`R2W1-01-02`)
   - ใช้สูตร Seed ประจำ Entity ที่คงที่และรองรับ `world.seed === 0` (`R2W4-07-06`, `R2W1-01-05`):
     ```js
     function createScopedRng(world, saltPrime, entityId) {
       const baseSeed = Number.isFinite(world.seed) ? world.seed : 2026;
       const tick = world.tick || 0;
       const h = entityId ? hashStr(String(entityId)) : 0;
       const mixed = (baseSeed ^ Math.imul(tick + 1, saltPrime) ^ Math.imul(h, 0x9e3779b1)) >>> 0;
       return new SeededRNG(mixed);
     }
     ```
   - ปรับ `SeededRNG` (`L430–439`) ให้รองรับ String Seed ผ่าน `hashStr` และครอบ `this.seed = (this.seed + 0x6d2b79f5) >>> 0;` ทุกครั้งที่เรียก เพื่อป้องกัน Float64 overflow หลังเรียกเกิน 4.9 ล้านครั้ง (`R2W1-01-05`)
4. **ลบ Wall-Clock Leaks และ Insertion-Order Bias:**
   - ย้าย `tickTimesMs` ออกจาก `world.metrics` ไปเก็บใน External Profiler นอก `world` (`R2W4-07-05`)
   - เปลี่ยน `new Engine.SeededRNG(Date.now())` ใน Edit-Center (`src/ui.js:4329, 4811`) เป็น `createScopedRng(world, 99173, 'UI_' + world.nextId)`
   - ลบข้อยกเว้น `world.tick > 5` (`L2790–2791`) และใช้ `activeStateIds` ที่เรียงลำดับแล้ว + `rng.pick(tiedIds)` ใน `getRivalId` (`R2W1-01-10`)
   - ครอบ Reentrancy Guards ทั้ง 4 ตัว (`_inEnsureDeepV150`, `_inTick160`, `_inHandleSuccessionV250`, `_inSyncLegacyParliamentV260`) ด้วย `try { ... } finally { ... }` และไม่ serialize ลงไฟล์เซฟ (`R2W1-01-06`)

## 3. นโยบายการเก็บข้อมูลหน่วยความจำและ Ring-Buffer Retention (Memory & Ring-Buffer Retention Policy)

เป้าหมายของหมวดนี้คือ **รักษาความสมบูรณ์ของประวัติศาสตร์และชีวประวัติโลกตลอด 20 ปีให้ผู้สังเกตการณ์ (Observer) อ่านได้อย่างสนุกและต่อเนื่อง** โดยไม่ปล่อยให้ RAM โตเป็นเส้นตรงและคุมขนาดไฟล์เซฟให้ต่ำกว่า **`< 3.0 MB` uncompressed / `< 800 KB` compressed** ที่ Year 20

### 3.1 ตารางนโยบาย Ring-Buffer & Archival Summarization สำหรับ 6 โครงสร้างหลัก (+ โครงสร้างย่อยที่รั่วไหล)

| โครงสร้างข้อมูล (Collection) | สถานะปัญหาใน `v2.7.1` | Hot Cap (รายละเอียดเต็มใน RAM/Save) | Archival / Summarization Policy (เก็บประวัติ 20 ปี) | งบประมาณขนาดใน Save @ Y20 |
| :--- | :--- | :---: | :--- | :---: |
| **1. `chronicle` (+ `actionLedgerV270`, `npc.actionLogV270`)** | `addChronicle` 42,188 ครั้ง/10y; `actionLedgerV270` โต `+9,911%` (`1.75 MB`); `npc.actionLogV270` กิน **`13.59 MB`** (`R2W4-06-03`) | `chronicle`: **250** เหตุการณ์ล่าสุด (Ring Buffer)<br>`actionLedgerV270`: **150** รายการล่าสุด<br>`npc.actionLogV270`: Tier 0–1 = **6**, Tier 2 = **3**, Tier 3 = **0** (เก็บเป็น compact tuple `[tick, actionCode, targetId]`) | เมื่อ `chronicle` เกิน 250 ให้ม้วนเข้า `chronicleArchives` (สูงสุด **80** รอบ = 20 ปี × 4 ไตรมาส) โดยสรุปเป็น **Quarterly Era Digest** (จำนวนสงคราม/เลือกตั้ง/ปฏิวัติ/วิกฤต + Top-5 Major Events ที่เป็น ID + headline สั้น `< 120` ตัวอักษร); ลบข้อความซ้ำซ้อนและตรวจ `undefined` ก่อนบันทึก | `chronicle` + `archives`: **`<= 240 KB`**<br>`actionLedger`: **`<= 90 KB`**<br>`npc.actionLog`: **`<= 260 KB`** |
| **2. `battles` (+ `theaterCommands`)** | `battles` ไร้เพดาน (`515.6 KB` @ Y10); `theaterCommands` ไม่เคยลบเมื่อสงครามจบ (`455.8 KB` @ Y10, `R2W4-06-02`) | `battles` (Full Tactical Detail): **40** สมรภูมิล่าสุดหรือที่อยู่ในสงคราม active<br>`theaterCommands`: เก็บเฉพาะสงครามที่ `status === 'War'` เท่านั้น (**0** ซากสงครามจบแล้ว) | สมรภูมิที่จบแล้วและหลุดจาก 40 อันดับแรก ให้บีบลง `world.battleHistorySummary` (Cap **200** รายการ) เก็บเฉพาะ `{ id, warId, tick, cityId, atkId, defId, winnerId, casualtiesK, decisive }` (~140 bytes/รายการ) เพื่อให้หน้า War/City History ยังแสดงประวัติการรบสำคัญครบ 20 ปี | `battles` + summary: **`<= 110 KB`**<br>`theaterCommands`: **`<= 30 KB`** |
| **3. `diplomaticHistory` (`summitV230`, `tradeWarV230`, `state.relations`, `legislationV230`)** | `summitV230.cooldowns` ไม่เคยลบ; `tradeWar` ตัน 120/120; `state.relations` กิน `2.14 MB`; `legislationV230` ซ้ำ 2 ที่กิน `2.47 MB` | Active Treaties / Trade Wars / Summits: เก็บเต็มเฉพาะที่ active (`tradeWar` Sunset 18–24 เดือน)<br>`diplomaticHistory` (Full Log): **120** เหตุการณ์ล่าสุด<br>`summitV230.cooldowns`: ลบ key ที่ `expireTick <= world.tick` ทุก 30 ticks | เหตุการณ์การทูตเก่ากว่า 120 รายการบีบลง `world.diplomaticDigest` (Cap **250** รายการ เก็บ `{ tick, type, a, b, outcome }`, ~90 bytes/รายการ); ยุบ `state.legislationV230` เหลือเฉพาะ `lawIds[]` อ้างอิง `world.legislationV230` (ตัดซ้ำ `-1.65 MB`); เก็บ `state.relations` เฉพาะคู่ที่ `score !== base || status !== 'Neutral'` (Sparse Symmetric Storage) | `diplomaticHistory` + digest: **`<= 80 KB`**<br>`state.relations` (sparse): **`<= 380 KB`**<br>`legislationV230` (dedup): **`<= 220 KB`** |
| **4. `scandals` (`scandalV240`, `spyNetworks`)** | `scandalV240.archive` ไร้เพดาน (`367.7 KB` @ Y10); `spyNetworks` 0 จุด prune (`R2W1-01-07`) | `scandalV240.active`: เก็บเต็มทั้งหมด (ปกติ `< 30` คดี)<br>`scandalV240.archive` (Full): **40** คดีล่าสุด<br>`spyNetworks`: Cap **60** เครือข่ายที่ active (prune เครือข่ายที่ถูกเปิดโปง/หมดอายุ > 180 วัน) | คดีอื้อฉาวที่หลุดจาก 40 คดีล่าสุด บีบลง `scandalV240.digest` (Cap **150** รายการ) เก็บ `{ id, tick, stateId, culpritId, kind, verdict, resigned }` (~110 bytes/รายการ) เพื่อให้ชีวประวัติ NPC และรัฐยังอ้างอิงคดีประวัติศาสตร์ได้ | `scandalV240`: **`<= 65 KB`**<br>`spyNetworks`: **`<= 35 KB`** |
| **5. `deadNPCs` (+ `youthV270`, `kinV250.houses`)** | NPC ตายถูกลบหาย (`dead = 0`, สายเลือดขาด, `R2W4-06-07`); `youthV270` ค้างซากอายุ 22 ถึง **54.3%** (`423.4 KB`); `kinV250` โต `+102 KB/3y` | `world.npcs` (Alive): คงเพดาน **2,550** คน (แต่กระจายช่วงอายุ 26–38 เพื่อแก้ Hollow Middle)<br>`world.youthV270`: ลบ record ที่ `convertedNpcId` ทันทีหลัง convert (คงที่ `~120–160` คน) | สร้าง `world.deadNPCs` (Cap **500** คนสำคัญ: อดีตประมุข/นายกฯ/แม่ทัพ/ผู้ก่อตั้งบริษัท/ผู้นำตระกูล/ผู้ถูกพินใน Watchlist) โดยบีบเหลือ **Biography Epitaph** ~220 bytes/คน: `{ id, name, stateId, houseId, bornYear, diedYear, cause, highestRole, peakInfluence, notableIds[], epitaph }` และลบ `actionLogV270`, `humanThought`, `memories`, `relationships` ออกทั้งหมด ส่วน NPC ทั่วไปที่ตายให้บันทึกเพียง ID ลง `house.deceasedIds` เพื่อรักษาผังสายเลือด | `deadNPCs` (500 epitaphs): **`<= 120 KB`**<br>`youthV270` (clean): **`<= 85 KB`**<br>`kinV250` (compacted): **`<= 240 KB`** |
| **6. `retiredCompanies` (`companies`, `entrepreneurV270`)** | บริษัทโตถึง 220 + ล้มละลาย `233–278` แห่ง/10y; `entrepreneurV270.archive` ไร้เพดาน (`R2W4-06-03`) | `world.companies` (Active): Cap **220** บริษัท (จำกัดไม่เกิน 20% ต่อ 1 sector แก้ Monoculture `R2W4-06-04`) | เมื่อบริษัทล้มละลายหรือถูกควบรวม ย้ายออกจาก `world.companies` ไปยัง `world.retiredCompanies` (Cap **250** แห่ง) เก็บเฉพาะ **Corporate Epitaph** ~180 bytes/แห่ง: `{ id, name, stateId, sector, founderId, foundedYear, retiredYear, peakValB, reason, acquirerId }` เพื่อให้ประวัติศาสตร์เศรษฐกิจยังสมบูรณ์ | `companies` (active): **`<= 180 KB`**<br>`retiredCompanies`: **`<= 50 KB`** |

### 3.2 งบประมาณขนาดไฟล์เซฟสู่ `< 3.0 MB` Uncompressed / `< 800 KB` Gzipped ณ Year 20

การลดขนาดไฟล์เซฟจาก **`43.66 MB` (Y10)** และ **`~70 MB` (Y20 คาดการณ์)** ลงต่ำกว่า **`< 3.0 MB` Uncompressed** และ **`< 800 KB` Gzipped** โดย **คง 100% Lossless Determinism (0 Diffs)** ต้องทำ 6 มาตรการร่วมกัน (ห้ามใช้วิธีลบ Authoritative State ของ NPC เหมือน `L2963–2998` เดิม):

1. **ลบ Cache & Alias ซ้ำซ้อนออก 100% ใน Single-Pass Replacer (`-9.3+ MB`):**
   - ข้าม `st._negCacheV230` (`-5.16 MB` — แก้ `pickNegotiatorsV230` ให้เก็บเฉพาะ IDs), `world.globalFinance` และ `recentCurrencyOps` (alias ซ้ำ 4 เท่า, `R2W1-01-07`), `world._lastDebutNpcsV260`, `_in*` flags, และย้าย `_summaryCache` / `_stateBuckets` / `_idx` เป็น non-enumerable
2. **แยก Static World Catalog ออกจาก Dynamic Save Delta (`-3.2+ MB`):**
   - ข้อมูลคงที่ตั้งต้นของ `cities` (พิกัด, ภูมิศาสตร์, เส้นทางยุทธศาสตร์เริ่มต้น, ชื่อฐาน), `states` (ชื่อคงที่, ภูมิภาค, พื้นฐานภูมิศาสตร์), และ Base Profile ของ NPC ที่คำนวณซ้ำได้ 100% ด้วย Per-NPC Deterministic Seed (`createScopedRng(world, 170, npc.id)`) **ไม่ต้องเก็บซ้ำลงไฟล์เซฟ** — เก็บเฉพาะ **Mutable State / Delta** ที่เปลี่ยนไปตามเวลาจริง (เช่น `competence`, `ideology` เฉพาะเมื่อเปลี่ยนจากค่าฐาน, `grievance`, `age`, `role`, `stateId`, `partyId`, `houseId`)
3. **Compact Tuple & Dictionary Encoding สำหรับโครงสร้างที่มีจำนวนซ้ำสูง (`-28.0+ MB`):**
   - `npc.actionLogV270` (เดิม `13.59 MB`): ลด cap ตาม Tier + เก็บเป็น `[tick, actionCode, targetId]` (ลดเหลือ `~260 KB`)
   - `npc.relationships` (เดิม `2.59 MB`): เก็บเฉพาะความสัมพันธ์ที่สำคัญ (`abs(score) >= 25` หรือเป็นญาติ/คู่แข่ง/พันธมิตรการเมือง) ในรูป `[otherNpcId, typeInt, score]` และรวมมาตรฐาน `'political_partner'` → `'politicalPartner'` (`R2W4-07-03`) (ลดเหลือ `~320 KB`)
   - `npcs` core fields (2,550 คน): ใช้ Key-Minified/Columnar Save Codec ตอน serialize แล้ว inflate กลับตอน load ทำให้ขนาด `npcs` ทั้งก้อนเหลือ **`<= 850 KB`** (จาก `21.67 MB`)
4. **Deduplicate `legislationV230` และ Prune `partyV260` (`-2.8+ MB`):**
   - ยุบ `state.legislationV230` เหลือ ID references (`-1.65 MB`), ยุบพรรคกำพร้าทันทีและย้าย `partyV260.elections` เก่าเข้า compact archive (เหลือ `<= 260 KB`)
5. **Ring-Buffer Caps ตามตาราง 3.1 (`-3.0+ MB`):**
   - รวมขนาดทุกหมวด ณ Year 20 (Uncompressed UTF-8):
     - `npcs` (compact mutable + relationships + actionLog): `~1,150 KB`
     - `states` (mutable + sparse relations + factions + needs): `~680 KB`
     - `cities` (dynamic deltas + regionalPolitics compact): `~260 KB`
     - `chronicle` + `archives` + `actionLedger`: `~330 KB`
     - `partyV260` + `kinV250` + `deadNPCs` + `youthV270`: `~580 KB`
     - `companies` + `retiredCompanies` + `battles` + `scandals` + `diplomatic` + `legislation` + `military`: `~550 KB`
     - *(เมื่อใช้ Columnar/Short-Key Save Envelope v3 สำหรับ `npcs`/`states`/`cities` จะบีบ Uncompressed JSON ลงเหลือ **`~2.2–2.7 MB`** ผ่านเกณฑ์ **`< 3.0 MB`** ที่ Year 20)*
6. **Async Gzip + IndexedDB Persistence (`< 800 KB`):**
   - เมื่อบีบอัด JSON ขนาด `2.2–2.7 MB` ด้วย `gzip` (อัตราส่วนบีบอัด JSON โครงสร้างซ้ำ `~4.0x–5.0x`) จะได้ขนาดไฟล์จริง **`~480–680 KB`** (ผ่านเกณฑ์ **`< 800 KB`** อย่างมี margin)
   - ย้ายการบันทึกในเบราว์เซอร์จาก `localStorage` (โควตา 5 MB ที่พัง 100%) ไปยัง **IndexedDB** พร้อมรองรับ Export/Import ไฟล์ `.w2026.json.gz` / `.json` ผ่าน File API และหน่วง `URL.revokeObjectURL(url)` 5 วินาที (`OV_08`)
   - เปลี่ยน `serializeWorldForSave` จาก Double-Serialize (`L2925`) เป็น **Single-Pass `JSON.stringify(world, safeReplacer)`** พร้อม `WeakSet` cycle guard และแปลง `Set`/`Map` อย่างปลอดภัย เพื่อลดเวลา Freeze จาก `3,394 ms` เหลือ **`< 80 ms`** (และรวม async gzip `< 150 ms`)

### 3.3 กฎเหล็ก `migrateWorld` Idempotency & Schema Safety
- แยก **Schema Migration** (รันครั้งเดียวเมื่อ `world._schemaVersion < CURRENT_SCHEMA`) ออกจาก **Runtime Index & Cache Rebuild** (`rebuildWorldIndex(world)` + `rebindAliases(world)` เช่น `st.resources = st.resources12` และ `st._worldRefV260 = world`)
- ห้าม `migrateWorld` เขียนทับค่าที่วิวัฒนาการแล้ว (`realInfluence`, `armies`, `strategicResources`, `citySteppingStone`, `companyStratImp`, `airForces.countsByRole`, `allianceApproval`) บนเซฟเวอร์ชันปัจจุบัน (`OV_08`, `R2W4-07-02`)
- ย้าย `validateAndHealWorld` ไปท้ายสาย `migrateWorld` และให้ `stepDay` ชั้นนอกสุดเรียก `migrateWorld` แบบ forward-order เท่านั้น (`W1-01-03`)

## 4. ขั้นตอนการทำ Profiling และ Regression Benchmark ใน Node.js และ Chromium

เพื่อให้ทีมพัฒนาตรวจจับ Performance Regression, Memory Leak และ Save Bloat ได้ทันทีในทุก PR/Patch ให้ใช้ชุดเครื่องมือมาตรฐาน 2 ระดับต่อไปนี้

### 4.1 Node.js Headless Profiling & 20-Year Soak Regression Workflow

#### ก. ตัววัดภายนอกแบบ Zero-Mutation (External Profiler)
ห้ามเก็บเวลาลง `world.metrics.tickTimesMs` โดยตรงในโหมด Deterministic (`R2W4-07-05`) ให้ห่อ `Engine.stepDay` ด้วย External Profiler ที่ชั้นนอกสุดแทน:

```js
// รูปแบบ External Profiler มาตรฐาน (ไม่แตะต้อง world object)
const { performance } = require('perf_hooks');
const zlib = require('zlib');

function runSoakBenchmark(Engine, seed, totalTicks = 7300) {
  const world = Engine.createInitialWorld(seed);
  const tickMs = new Float64Array(totalTicks);
  const checkpoints = [];
  const sampleTicks = new Set([0, 365, 730, 1825, 3650, 5475, 7300]);

  function recordCheckpoint(t) {
    if (global.gc) global.gc(); // รันด้วย node --expose-gc
    const mem = process.memoryUsage();
    const tSer0 = performance.now();
    const saveStr = Engine.serializeWorldForSave(world);
    const serMs = performance.now() - tSer0;
    const rawBytes = Buffer.byteLength(saveStr, 'utf8');
    const gzBytes = zlib.gzipSync(saveStr, { level: 6 }).length;

    checkpoints.push({
      year: +(t / 365).toFixed(2),
      tick: t,
      heapMB: +(mem.heapUsed / 1048576).toFixed(2),
      rssMB: +(mem.rss / 1048576).toFixed(2),
      saveRawKB: +(rawBytes / 1024).toFixed(1),
      saveGzKB: +(gzBytes / 1024).toFixed(1),
      serializeMs: +serMs.toFixed(2),
      orphanParties: countOrphanParties(world)
    });
  }

  recordCheckpoint(0);
  for (let i = 0; i < totalTicks; i++) {
    const t0 = performance.now();
    Engine.stepDay(world);
    tickMs[i] = performance.now() - t0;
    if (sampleTicks.has(i + 1)) recordCheckpoint(i + 1);
  }

  const sorted = Float64Array.from(tickMs).sort();
  const mean = tickMs.reduce((a, b) => a + b, 0) / totalTicks;
  const p99 = sorted[Math.floor(totalTicks * 0.99)];
  const max = sorted[totalTicks - 1];
  return { seed, mean, p99, max, checkpoints };
}
```

#### ข. คำสั่งมาตรฐานสำหรับ CPU Flamegraph และ Heap Profiling ใน Node.js
1. **รัน 20-Year Soak Budget Gate (5 Seeds × 7,300 Ticks):**
   ```bash
   node --expose-gc tests/test_soak_20yr_budget.js
   ```
2. **เก็บ V8 CPU Profile (`.cpuprofile`) สำหรับเปิดดู Flamegraph ใน Chrome DevTools / Speedscope:**
   ```bash
   node --cpu-prof --cpu-prof-dir=/tmp/w2026_prof --expose-gc tests/test_soak_20yr_budget.js --seeds=202611717 --years=10
   ```
3. **เก็บ Sampling Heap Profile (`.heapprofile`) เพื่อหาจุดที่สร้าง Temporary Objects และ GC Pressure สูงสุด:**
   ```bash
   node --heap-prof --heap-prof-dir=/tmp/w2026_prof --expose-gc tests/test_soak_20yr_budget.js --seeds=10101010 --years=10
   ```
4. **ตรวจหา Linear Memory Leak อัตโนมัติ (Y2 → Y20 Plateau Assertion):**
   - คำนวณความชัน `heapSlopeMBPerYear = (heap_Y20 - heap_Y2) / 18`
   - เงื่อนไขผ่าน: `heapSlopeMBPerYear <= 2.0 MB/yr` และ `heap_Y20 < 250 MB` และ `rss_Y20 < 380 MB`
   - หากไม่ผ่าน ให้ถ่าย `v8.writeHeapSnapshot()` ที่ Y2 และ Y10 แล้วเปิดเทียบ **Comparison View (`#Delta` > 0)** ใน Chrome DevTools Memory Panel เพื่อชี้ตัว constructor/array ที่โตไม่หยุด

#### ค. ชุด Automated Regression Gates 3 ไฟล์ที่ต้องรันก่อนปิดทุกแพตช์
1. **`tests/test_soak_20yr_budget.js`:**
   - รัน 5 Seeds (`202611717`, `42424242`, `99991234`, `10101010`, `88887777`) × `7,300 ticks` (20 ปี)
   - Hard Assertions: `0 Crashes`, `0 Orphan Parties`, `mean < 5.0 ms/t` ที่ Y0/Y10/Y20, `p99 < 15.0 ms`, `max < 25.0 ms`, `heap_Y20 < 250 MB`, `heapSlope <= 2.0 MB/yr`, `saveRaw_Y20 < 3,072 KB`, `saveGz_Y20 < 800 KB`, `serializeMs < 150 ms`
2. **`tests/test_saveload_lossless_determinism.js`:**
   - รัน 3 Seeds: `180 ticks → serializeWorldForSave → gzip → gunzip → JSON.parse → migrateWorld → +180 ticks` เทียบกับ Uninterrupted 360-tick Run
   - Hard Assertions: **0 Diffs** บน canonical JSON (ไม่รวม non-enumerable `_idx` และ external profiler), `migrateWorld(migrateWorld(w))` เป็น **100% Idempotent**, และทดสอบ `world.seed === 0` ต้องไม่ชนกับ `2026`
3. **`tests/test_migrate_torture.js`:**
   - ทดสอบเซฟเก่า (v1.6–v2.7.1) + 29 Corrupted/Partial Payloads (`OV_08`, `R2W4-07-04`) ต้องผ่านด้วย **0 `TypeError`** และ **0 `NaN` propagation**

### 4.2 Chromium / Browser Profiling & UI Frame-Budget Workflow

การที่ Node.js วิ่ง `< 5 ms/tick` ยังไม่เพียงพอหากฝั่ง UI บน Chromium ค้าง Main Thread (เช่น `renderChronicleView` เดิมกิน `332 ms/t`, แท็บ Benchmark ค้าง `39.3s`, และ `setInterval` อัดคิว tick ซ้อนกันเมื่อสลับแท็บตามที่พบใน `OV_08`)

#### ก. ข้อกำหนด Browser Main-Thread & UI Rendering
1. **Simulation Loop Scheduling:** เปลี่ยนจาก `setInterval` เป็น **Recursive `setTimeout` + `requestAnimationFrame` coalescing** และหยุดชั่วคราวอัตโนมัติเมื่อ `document.hidden === true` เพื่อไม่ให้คิว tick ถล่มเมื่อผู้ใช้สลับแท็บ (`W3-01-05`)
2. **UI Render Throttling & Pagination:**
   - Throttle การวาด Chronicle / Observer Window สูงสุดทุก `250 ms` (4 Hz) ในโหมดความเร็วสูง (`10x–15x`) แทนการ re-render DOM ทุก tick
   - ใช้ Pagination/Virtual List แสดงไม่เกิน `80–100` รายการต่อหน้า และใช้ Event Delegation แทนการผูก listener ซ้ำในลูป
   - ยกเลิก Auto-Run Benchmark ใน `renderBenchmarkView()` (`src/ui.js:5628`) ให้รันแบบ Async Chunked (ทีละ 10 ticks ต่อเฟรม) หรือย้ายเข้า Web Worker

#### ข. ขั้นตอน Manual Profiling ใน Chrome DevTools (Checklist ก่อน Release)
1. **Performance Panel (ตรวจ Frame Budget & Long Tasks):**
   - เปิด `index.html` ใน Chromium (Incognito เพื่อปิดส่วนขยาย) → ตั้งความเร็ว `5x` และ `15x`
   - กด Record 15 วินาทีในช่วงเปลี่ยนปี (`dayOfYear` 360 → 15)
   - ตรวจสอบ **Long Tasks (`> 50 ms`)**: ต้องเป็น **0 ครั้ง** ระหว่างรันปกติ และ **0 ครั้ง** ระหว่างกด Save (IndexedDB + Async Gzip)
   - ตรวจสอบสัดส่วน Main Thread: `Engine.stepDay` `< 5 ms`, `UI Render + Layout + Paint` `< 6 ms`
2. **Memory Panel (3-Snapshot Allocation Technique ตรวจหา Detached DOM & Leak):**
   - ถ่าย Heap Snapshot #1 ที่ Year 0 (กดปุ่ม Collect Garbage ก่อนถ่ายทุกครั้ง)
   - รันถึง Year 2 → เปิด-ปิดหน้าต่าง State, City, Person, Chronicle, War, Edit Hub ครบทุกแท็บ → กด Collect Garbage → ถ่าย Snapshot #2
   - รันถึง Year 5 → เปิด-ปิดหน้าต่างชุดเดิม → กด Collect Garbage → ถ่าย Snapshot #3
   - เลือกมุมมอง **"Objects allocated between Snapshot 1 and Snapshot 2"** และเทียบกับ Snapshot 3: ต้องไม่มี `Detached HTMLDivElement` / `Detached HTMLElement` สะสม และ Retained Size ของ `world` ต้องแบนราบ
3. **Application Panel (ตรวจ IndexedDB Save/Load):**
   - กด Save ที่ Year 0 และ Year 5 → ตรวจใน `Application → Storage → IndexedDB` ว่าขนาด Blob ที่บีบอัดแล้ว `< 800 KB`
   - กด Export `.json.gz` → รีเฟรชหน้า → กด Import ไฟล์กลับ → ยืนยันว่า Watchlist, UI Caches และ Simulation Loop กลับมาทำงานต่อได้ทันทีโดยไม่มี `QuotaExceededError`

#### ค. Automated Chromium QA & Performance Gate (Playwright / Puppeteer)
ในการทดสอบ CI บน Headless Chromium ให้รันสคริปต์ตรวจวัด 4 ค่าหลักอัตโนมัติ:
- **Long Task Counter:** ติดตั้ง `PerformanceObserver({ entryTypes: ['longtask'] })` ระหว่างรัน 365 ticks บนหน้าเว็บ → เกณฑ์ผ่าน: `longTasksOver50ms === 0` (ยกเว้นช่วง Initial Boot)
- **JS Heap Ceiling:** อ่าน `performance.memory.usedJSHeapSize` (เปิด flag `--enable-precise-memory-info`) ที่ Y0, Y1, Y2 → เกณฑ์ผ่าน: `< 250 MB` และไม่เกิด Console Error / Uncaught Rejection
- **Save/Load Round-Trip in Browser:** สั่งคลิกปุ่ม Save → Reload Page → คลิก Load → ตรวจว่า `window.world.tick` และ `Object.keys(window.world.states).length` ตรงกับก่อนรีโหลด 100%
- **FPS Stability:** วัดค่าเฉลี่ย `requestAnimationFrame` delta ตลอด 10 วินาทีที่ความเร็ว `5x` → เกณฑ์ผ่าน: Mean Frame Time `<= 16.67 ms` (`>= 58 FPS`)

## 5. เช็กลิสต์ตรวจรับก่อนปิดรอบวิศวกรรม (DEV-08 Pre-Merge Checklist)

1. `True stepDay` (วัดที่ชั้นนอกสุด) เฉลี่ย `< 5.0 ms/tick` ที่ Y0, Y10, Y20 และ `P99 < 15.0 ms`, `Max Spike < 25.0 ms`
2. ไม่มี `Object.values(world.*).filter/find` ใน hot loops รายวัน/รายสัปดาห์ โดยแทนที่ด้วย `world._idx.*` ที่เป็น `enumerable: false`
3. `_summaryCache` และ `_stateBuckets` ถูกย้ายออกนอก `world` (เก็บเฉพาะ scalar + ID list) และอัปเดตผ่าน Dirty-Flag Bitmask
4. `chronicle`, `battles`, `diplomaticHistory`, `scandals`, `deadNPCs`, `retiredCompanies`, `theaterCommands`, `actionLedgerV270`, `youthV270` มี Hard Cap + Archival Summarization ครบทุกตัว
5. ไฟล์เซฟ ณ Year 20 มีขนาด `< 3.0 MB` Uncompressed และ `< 800 KB` Gzipped, ใช้ Single-Pass Replacer (`< 150 ms`), บันทึกลง IndexedDB พร้อมปุ่ม Import/Export, และผ่าน Save/Load Determinism Test ด้วย **0 Diffs**
6. V8 Heap คงที่แบบ Flat Plateau หลัง Year 2 (`< 250 MB`, slope `<= 2.0 MB/yr`) และ Chromium UI ไม่มี Long Task `> 50 ms` ระหว่างรันปกติ
