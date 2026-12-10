# IDEA-08 — เอนจินสารคดีโลกมีชีวิต ประวัติศาสตร์เปรียบเทียบ และโหมดผู้สังเกตการณ์ยุคใหม่
# (Living-World Observer Cinema: AI-Free Procedural Documentary Engine, Causal Graph Explorer & Multi-Perspective Press)

**รหัสแนวคิด:** `IDEA-08` (Wave 7 — Next-Generation v3.0+ Living-World Vision Blueprint)
**บทบาทผู้จัดทำ:** Lead Observer UX & Narrative Systems Designer (`IDEA-08`)
**ระบบเป้าหมาย:** World 2026 `v3.0+` (เอกสารออกแบบเชิงสถาปัตยกรรมแบบอ่านอย่างเดียว — ไม่มีการแก้ไขไฟล์ใน `world2026_dev/`)
**เอกสารอ้างอิงหลัก:** `OV_06_holistic_ui_ux_observer_edithub.md`, `OV_07_holistic_cross_system_domino_matrix.md`, `DEV_05_pure_observer_edithub_safety_spec.md`, `DEV_06_unified_domino_event_bus_spec.md`, และ `DEV_07_ui_ux_thai_localization_guidelines.md`
**วันที่จัดทำ:** 11 ธันวาคม 2026

## กฎเหล็ก 3 ข้อที่ห้ามละเมิด (Non-Negotiable Design Pillars)

1. **ผู้สังเกตการณ์บริสุทธิ์แบบอ่านอย่างเดียว 100% (100% Pure Observer Read-Only):** ระบบ `Observer Cinema` ทุกโมดูลต้องไม่แก้ไขสถานะโลก (`world`) แม้แต่ 1 บิต อ่านข้อมูลผ่านชั้น Pure Selectors (`src/selectors/cinema_selectors.js`) จาก Telemetry แบบ Immutable และบันทึกเหตุ-ผลของ `WorldEventBus` เท่านั้น ห้ามเรียก `world.rng` หรือ `Math.random()` ในชั้นเรนเดอร์ (ผ่านเกณฑ์ `withStrictReadOnlyAndNoRng` จาก `DEV_05` ด้วย 0-byte Canonical Hash Diff)
2. **ทำงานออฟไลน์และไร้ AI ภายนอก 100% (100% Offline & AI-Free Procedural Generation):** รันในเบราว์เซอร์ด้วย JavaScript ล้วน ไม่ต้องใช้ API Key หรือเชื่อมต่อคลาวด์ แต่สร้างงานข่าวภาษาไทย สารคดีประวัติศาสตร์ และชีวประวัติบุคคลที่สละสลวย มีจังหวะจะโคนแบบสื่อสารมวลชนจริง โดยใช้โครงสร้างไวยากรณ์เชิงกระบวนการ (Procedural NLG Grammar) + Deterministic Hash Selection และปลอดรหัสภายในดิบ (`NPC_*`, `CITY_*`, `WAR_*`, `UPPER_SNAKE_CASE`) 100%
3. **ความเป็นกลางเคร่งครัด 100% (100% Strict Neutrality):** ทุกรัฐทั้ง 60 ประเทศ (รวมรัฐเอกราชใหม่และสหภาพรวมชาติ `ST_*`), ทุกตระกูลราชวงศ์ (`kinV250`), และผู้ก่อตั้งธุรกิจทุกคน (`entrepreneurV270` / `youthV270`) ได้รับความลึกของงานเล่าเรื่องและมุมมองสื่ออย่างเท่าเทียม ไร้การฮาร์ดโค้ดอคติ `'TH'` / `'ASIA'` / `'US'` โดยน้ำเสียงของสื่อถูกคำนวณสดจากโครงสร้างระบอบการปกครอง เสรีภาพสื่อ อุดมการณ์ และความสัมพันธ์ทางการทูตของรัฐนั้นในขณะเกิดเหตุเท่านั้น

## ส่วนที่ 1: ยกระดับการสังเกตการณ์จาก "การเปิดอ่านตาราง" สู่ "การชมประวัติศาสตร์คลี่คลายต่อหน้า"

### 1.1 วิกฤตประสบการณ์ผู้สังเกตการณ์ใน World 2026 `v2.7.1` และช่องว่างที่ต้องก้าวข้าม

จากผลสังเคราะห์เชิงนิติวิทยาศาสตร์ใน `OV_06` และ `OV_07` พบว่า World 2026 `v2.7.1` มีความลึกของระบบจำลองมหาศาล (60 รัฐ, 474 เมือง, 2,884+ NPCs, 12 ทรัพยากร, ตลาดการเงินโลก, พรรคการเมือง `partyV260`, ตระกูล `kinV250`, และเยาวชน/ผู้ประกอบการ `youthV270`) แต่ประสบการณ์ผู้สังเกตการณ์กลับได้คะแนนองค์รวมเพียง **33.4 / 100** ด้วยเหตุผลเชิงโครงสร้าง 3 ประการที่ทำให้ผู้เล่นรู้สึกเหมือน "กำลังไล่ตรวจสเปรดชีต 24 แท็บ" มากกว่า "กำลังเฝ้าดูโลกมีชีวิต":

1. **เหตุการณ์แตกเป็นเศษเสี้ยว ไร้เส้นเรื่องเหตุและผล (Flat Unlinked Chronicle):** พงศาวดารเดิมเก็บข่าวเป็นรายการแบนๆ รายวันโดยไม่มีสายโยงเหตุและผล (`causeEventId`) ผู้เล่นเห็นข่าว "เกิดรัฐประหาร" หรือ "เงินเฟ้อพุ่ง 24%" แต่ไม่รู้ว่าต้นตอเกิดจากภัยแล้งเมื่อ 5 เดือนก่อน หรือเกิดจากการปิดล้อมช่องแคบที่ลากพันธบัตรรัฐบาลพังลงมาเป็นทอดๆ
2. **เสียงเล่าเรื่องมีเพียงมุมมองเดียว (Omniscient Flat Voice):** แม้ `v2.2.0`–`v2.7.0` จะพยายามเพิ่ม `rep.perspectives` และ `rep.quotes` แต่เกิด Schema Drift จนหน้าต่างมุมมองพังและว่างเปล่า (`W3-07-01`, `W3-07-05`) ทำให้ความขัดแย้งทางภูมิรัฐศาสตร์ขาดมิติ "สงครามข้อมูลข่าวสารและอคติเชิงอุดมการณ์" ซึ่งเป็นหัวใจของข่าวโลกจริง
3. **ภาระการไล่ล่าข้อมูลด้วยมือ (Manual Tab-Hunting Fatigue):** เมื่อโลกเดินหน้าด้วยความเร็ว 5x–15x เหตุการณ์สำคัญเกิดขึ้นพร้อมกันทั่ว 6 ทวีป ผู้สังเกตการณ์ต้องกดสลับ 24 แท็บ ไล่คลิกแผนที่ และไถพงศาวดารที่กระตุกจาก DOM Thrashing (7,000–10,000 โหนด/Tick) แทนที่จะสามารถเอนหลังดูโลกหมุนไปเหมือนรายการสารคดีข่าวภูมิรัฐศาสตร์ 24 ชั่วโมง

### 1.2 หลักการออกแบบ 4 การเปลี่ยนผ่านทางความคิด (The 4 Cognitive Shifts of Observer Cinema)

เกมแซนด์บ็อกซ์ผู้สังเกตการณ์ระดับตำนานทำให้ผู้เล่นหลงใหลได้ไม่ใช่เพราะมีตัวเลขเยอะที่สุด แต่เพราะมันเปลี่ยน **ตัวเลขที่เปลี่ยนแปลง (State Deltas)** ให้กลายเป็น **ความหมายทางประวัติศาสตร์ (Emergent Meaning)** ผ่าน 4 การเปลี่ยนผ่านหลัก:

| มิติประสบการณ์ | โมเดลเก่า (`v2.7.1` Spreadsheet Observer) | โมเดลใหม่ (`v3.0+` Living-World Observer Cinema) | คุณค่าที่ผู้สังเกตการณ์ได้รับ |
| :--- | :--- | :--- | :--- |
| **1. ความเข้าใจเหตุการณ์** | อ่านรายการข่าวแยกบรรทัด + ตัวเลขตารางแยกแท็บ | **Causal Domino Explorer:** คลิกเหตุการณ์เดียว เห็นห่วงโซ่สาเหตุ 3–5 ทอดย้อนถึงต้นตอ | เข้าใจ "ทำไม" ไม่ใช่แค่ "อะไรเกิดขึ้น" และมองเห็นผลของระบบ `WorldEventBus` จริง |
| **2. มิติความจริงและวาทกรรม** | ข่าวข้อความเดียวจากมุมมองพระเจ้า | **Multi-Perspective Press:** เห็นข่าวเดียวกันผ่านเลนส์รัฐ A, รัฐคู่แข่ง B, และสำนักข่าวอิสระ | สัมผัสความขัดแย้งทางอุดมการณ์ โฆษณาชวนเชื่อ และจุดบอดของแต่ละฝ่ายแบบสมจริง |
| **3. ความทรงจำระยะยาว** | ข่าวเก่าถูกตัดทิ้งจากลิสต์ ไม่มีบทสรุปยุคสมัย | **Era Documentary & Life Biography:** ประมวลสารคดี 10 ปี และชีวประวัติบุคคลตั้งแต่เยาวชน | รู้สึกผูกพันกับชะตากรรมของจักรวรรดิ ตระกูล และตัวละครที่เติบโตมากับโลกจำลอง |
| **4. จังหวะการรับชม** | ต้องคอยลากแผนที่และสลับแท็บเองตลอดเวลา | **Auto-Director Camera:** โหมดผู้กำกับอัตโนมัติแพนกล้องตามจุดเดือดพร้อมแถบข่าวล่างจอ | เอนหลังรับชมโลกที่เดินหน้าเองได้เหมือนช่องข่าวภูมิรัฐศาสตร์สด 24 ชั่วโมง |

## ส่วนที่ 2: สถาปัตยกรรมหลักและโครงสร้างข้อมูล Telemetry (Core Architecture & Schema)

### 2.1 การวางชั้นสถาปัตยกรรมภายใต้สัญญา `DEV_05` และ `DEV_06`

`Observer Cinema` ไม่แทรกตัวเข้าไปในตรรกะจำลองของเฟส `P0`–`P7` เลยแม้แต่น้อย แต่ต่อพ่วงเป็น **Read-Only Telemetry Sink** ในปลายเฟส `P8` (`SIGNAL_PRIORITY.P5_CHRONICLE_TELEMETRY`) ของ `WorldEventBus` (`DEV_06`) และแสดงผลผ่าน **Pure Selectors** (`DEV_05`) เท่านั้น:

```text
[stepDay() Phases P0..P7]
   │  emit(world, topic, payload, { causalId, causeEventId, rootCauseId, actorType })
   ▼
[WorldEventBus — Phase P8: P5_CHRONICLE_TELEMETRY]
   │  1) appendCausalNode(world.observerTelemetry.causalLedger, envelope)   (O(1), <= 0.8ms)
   │  2) recordYearlyOrDecadalSnapshot(world.observerTelemetry.eraSnapshots) (Every 365 ticks)
   ▼
[world.observerTelemetry]  ◄── Immutable outside Phase P8; Serialized <= 260 KB (< 300 KB cap)
   │
   ▼  (Strict DeepReadonly<World> Boundary — Zero Mutation, Zero RNG)
[src/selectors/cinema_selectors.js]  ◄── WeakMap<World, Map<string, Memo>>
   ├── selectCausalTree(world, eventId, maxHops = 5)
   ├── selectMultiPerspectivePress(world, eventId)  ──► src/narrative/perspective_framing.js
   ├── compileEraDocumentary(world, startYear, endYear) ──► src/narrative/doc_templates_th.js
   ├── compileNpcBiography(world, npcId)            ──► src/narrative/doc_templates_th.js
   └── selectDirectorCandidates(world, sinceTick)   ──► uiState.autoDirector (UI-only camera)
```

### 2.2 การขยาย `WorldEventBus` ให้ส่งต่อ `causeEventId` อัตโนมัติ (Zero-Boilerplate Causal Propagation)

ใน `DEV_06` คลาส `WorldEventBus` มีฟิลด์ `causalId` และ `depth` อยู่แล้ว เราขยาย `WorldEventBus` เพียง **6 บรรทัด** เพื่อเก็บ `this._activeCauseStack` ระหว่างการ `drain()` ทำให้เมื่อ Subscriber A รับเหตุการณ์ `E1` แล้ว `emit()` เหตุการณ์ลูก `E2` ระบบจะผูก `causeEventId = E1.causalId` และ `rootCauseId = E1.rootCauseId || E1.causalId` ให้อัตโนมัติทั้งระบบโดยไม่ต้องแก้ทุกฟังก์ชันในเกมด้วยมือ:

```javascript
// ส่วนขยายใน src/event_bus.js (Synchronous, Deterministic, Zero Async)
emit(world, topic, payload, meta = {}) {
  const parentEnv = this._activeCauseStack.length > 0
    ? this._activeCauseStack[this._activeCauseStack.length - 1]
    : null;

  const causeEventId = meta.causeEventId ?? parentEnv?.causalId ?? null;
  const rootCauseId  = meta.rootCauseId  ?? parentEnv?.rootCauseId ?? causeEventId ?? null;
  // รองรับ Multi-Parent Convergence (เช่น สงคราม + หนี้เสีย -> รัฐประหาร)
  const secondaryCauseIds = Array.isArray(meta.secondaryCauseIds)
    ? meta.secondaryCauseIds.slice(0, 2)
    : [];

  const causalId = meta.causalId || `C${world.tick}_${this._seq + 1}`;
  // ... (push envelope พร้อม causeEventId, rootCauseId, secondaryCauseIds, isGodIntervention)
}
```

สำหรับห่วงโซ่ที่ทอดข้ามหลายวันหรือหลายเดือน (Delayed Causal Links เช่น ภัยแล้งวันทิก 40 → ราคาธัญพืชพุ่งวันทิก 70 → ขาดดุลงบวันทิก 100 → ผิดนัดชำระหนี้วันทิก 160 → รัฐประหารวันทิก 195) ระบบใช้ **State Causal Anchors** ขนาดจิ๋ว (เก็บเพียง ID สุดท้าย 1 ตัวต่อโดเมนบนรัฐ เช่น `st._lastCausalAnchor = { disaster, priceShock, fiscalCrisis, debtDefault, unrest, war }` รวมไม่เกิน 6 String สั้นต่อรัฐ) เพื่อให้เหตุการณ์เดือนถัดไปอ้างอิง `causeEventId` ของเหตุการณ์ต้นตอข้ามทิกได้อย่างแม่นยำ 100%

### 2.3 โครงสร้างข้อมูลหลัก 4 โมดูลและงบประมาณไฟล์เซฟ (`< 300 KB` Hard Budget)

เพื่อให้ไฟล์เซฟไม่บวมซ้ำรอยปัญหา 12.88–17.62 MB ใน `v2.7.1` (`OV_06`, `DEV_07`) เราแยกข้อมูลเป็น **2 ส่วนชัดเจน**: ข้อมูลที่ต้องเซฟลง `world.observerTelemetry` (เฉพาะข้อเท็จจริงตัวเลขและพอยน์เตอร์แบบบีบอัด) และข้อมูลโค้ด/เทมเพลตภาษาไทยที่อยู่ใน Bundle (กินพื้นที่เซฟ **0 KB**):

#### 1) `CausalLedger` (บันทึกกราฟเหตุและผลแบบ 2 ชั้น: Hot Ring + Cold Landmarks)

แทนที่จะเก็บข้อความข่าวภาษาไทยยาวๆ ลงในโหนดเหตุ-ผล เราเก็บเฉพาะ **Structured Fact Tuple** (รหัสหัวข้อ, รหัสเอนทิตีที่ Intern เป็นดัชนีหรือรหัสสั้น, ตัวเลข Delta สูงสุด 4 ค่า, และพอยน์เตอร์ `causeEventId`) แล้วค่อยประกอบเป็นประโยคภาษาไทยตอนผู้เล่นเปิดดูผ่าน `DocumentaryTemplates` แบบ On-Demand

```javascript
// world.observerTelemetry.causalLedger
{
  schemaVersion: 1,
  // 1. Hot Ring Buffer: เก็บเหตุการณ์ล่าสุดสูงสุด 1,200 รายการ (ครอบคลุม ~2–3 ปีละเอียดทุกทอด)
  hotRing: [
    {
      id: "C195_14",            // Unique Causal Node ID
      t: 195,                   // Tick ที่เกิดเหตุ
      tp: 24,                   // Topic Enum Int (เช่น 24 = 'politics.military_coup')
      p: "C182_09",             // Primary causeEventId (หรือ null หากเป็น Root)
      p2: ["C160_03"],          // Secondary causeEventIds (กรณี 2 สาเหตุมาบรรจบกัน, สูงสุด 2 ตัว)
      r: "C40_02",              // rootCauseId (ชี้ถึงต้นตอแรกสุดใน 1-hop)
      s: ["ST_A"],              // Primary State IDs ที่เกี่ยวข้อง (1–3 รัฐ)
      n: ["N1042", "N1188"],    // Key Actor NPC IDs (สูงสุด 3 คน)
      c: "CITY_A_CAP",          // Anchor City ID / Chokepoint ID (สำหรับแพนกล้องแผนที่)
      sal: 92,                  // Salience Score (0–100) สำหรับ Auto-Director & Landmark Promotion
      god: 0,                   // 1 หากต้นตอมาจาก God-Sandbox Edit Hub (DEV_05), 0 หากออร์แกนิก
      // Snapshot ตัวเลขสำคัญตอนเกิดเหตุ (สูงสุด 4 คีย์ เพื่อทำป้าย Before -> After โดยไม่เก็บข้อความยาว)
      m: { stab0: 21, stab1: 14, inf: 24.6, debtPct: 168.4 }
    }
  ],
  // 2. Cold Landmark Archive: เมื่อโหนดหลุดจาก hotRing หาก sal >= 68 หรือเป็น ancestor ของ Landmark
  // จะถูกเลื่อนชั้นเก็บถาวร (สูงสุด 600 โหนด, ใช้ Eviction แบบเก็บ Root + Peak Milestones)
  landmarks: [ /* โครงสร้างเดียวกับ hotRing แต่ตัดรายละเอียดรองเหลือเฉพาะโหนดประวัติศาสตร์ */ ],
  // 3. NPC Pivotal Index: ดัชนีแบบเบามาก เก็บเฉพาะ array ของ eventId ที่ NPC เป็นตัวละครหลัก (capped)
  // ช่วยให้สร้างชีวประวัติบุคคลได้ใน O(1) โดยไม่ต้องสแกนทั้ง Ledger
  npcBioIndex: {
    // เก็บเฉพาะ Event ระดับสำคัญ (sal >= 45) สูงสุด 12 เหตุการณ์ต่อ NPC ที่ยังมีบทบาทหรือเป็นตำนาน
    "N1042": ["C12_04", "C95_11", "C195_14"]
  }
}
```

#### 2) `EraSnapshots` (ภาพถ่ายประจำปี/ทศวรรษสำหรับประวัติศาสตร์เปรียบเทียบ)

บันทึกอัตโนมัติทุกวันที่ 365 (สิ้นปีจำลอง) เพื่อเปรียบเทียบความรุ่งเรืองและการล่มสลายข้ามทศวรรษโดยไม่ต้องเก็บประวัติทุกวัน:

```javascript
// world.observerTelemetry.eraSnapshots (เก็บสูงสุด 25 ปีล่าสุด + Keyframe ทุก 5 ปีถาวร)
{
  yearly: [
    {
      year: 2026,
      tick: 365,
      globalGdpT: 112.4,
      globalInflationAvg: 3.8,
      activeWarsCount: 2,
      closedChokepoints: ["CHK_HORMUZ"],
      oilIdx: 134,
      chipIdx: 108,
      grainIdx: 121,
      // เก็บเฉพาะตัวเลขย่อ 5 มิติของแต่ละรัฐ (Array เรียงตาม stateIndex เพื่อประหยัด key name)
      // [gdpB, debtPct, stab, popM, cityCount] -> ~22 bytes/รัฐ x 60 รัฐ = ~1.3 KB/ปี!
      stateOrder: ["US", "CN", "DE", "..."], // อ้างอิงจาก master table ด้านบนสุดครั้งเดียว
      stateMetrics: [[28789.9, 122.1, 74, 336.2, 18], /* ... */],
      topMovers: {
        gdpGainers: [["VN", 9.4], ["IN", 8.1]],
        gdpLosers:  [["UA", -18.2], ["AR", -11.5]],
        regimeChanges: [["ST_X", "Democracy", "Military_Junta"]],
        newStates: [],
        dissolvedStates: []
      },
      // ตัวแทนตระกูลและผู้ประกอบการแห่งปี (สูงสุด 5 รายการ/ปี เพื่อความสมมาตรทุกประเทศ)
      dynastyMilestones: [{ houseId: "H_14", stateId: "JP", evId: "C210_04" }],
      founderMilestones: [{ npcId: "N2201", compId: "COMP_88", stateId: "BR", capB: 42.5 }]
    }
  ]
}
```

#### 3) `DocumentaryTemplates` (เอนจินไวยากรณ์ภาษาไทยออฟไลน์ — 0 KB ในไฟล์เซฟ)

อยู่ในโมดูลคงที่ `src/narrative/doc_templates_th.js` ทำงานแบบ Pure Function 100% โดยไม่ใช้ LLM ภายนอก:
- **Deterministic Seeded Selector (`pickVariant(seedKey, arr)`):** ใช้แฮช `FNV-1a 32-bit` จาก `eventId + lensId + slotName` เพื่อเลือกรูปประโยคจากคลัง 6–10 รูปแบบต่อหัวข้อ ทำให้ผลลัพธ์ **นิ่ง 100%** (เปิดซ้ำได้ข่าวเดิม ไม่สุ่มเปลี่ยนไปมาและไม่แตะ `world.rng`)
- **Causal Discourse Connectors (คำเชื่อมเหตุและผลแบบภาษาไทยสละสลวย):** เลือกคำเชื่อมตามความลึกและประเภทความสัมพันธ์ เช่น
  - ระดับต้นน้ำ→กลางน้ำ: `"จุดชนวนให้เกิด..."`, `"ส่งแรงกระเพื่อมโดยตรงสู่..."`, `"สร้างแรงกดดันสะสมจนนำไปสู่..."`
  - ระดับกลางน้ำ→ปลายน้ำวิกฤต: `"ก่อนจะลุกลามบานปลายกลายเป็น..."`, `"ซ้ำเติมวิกฤตเดิมจน..."`, `"เป็นฟางเส้นสุดท้ายที่ผลักดันให้..."`
  - ระดับความสำเร็จ/ฟื้นตัว: `"เปิดช่องทางให้เกิด..."`, `"กลายเป็นแรงส่งสำคัญที่ผลักดัน..."`
- **Entity Name Resolver & Zero-ID Gate:** ทุกช่องเติมคำ (`{stateA}`, `{city}`, `{npc}`, `{causeMetric}`) ต้องวิ่งผ่าน `resolveDisplayNameTh(world, uri)` + `thEnum()` + `fmtMoneyB`/`fmtPopTh`/`fmtPct`/`fmtDateTh` (`DEV_07`) และปิดท้ายด้วย `sanitizeNoRawIds(text)` ที่ตรวจจับแพตเทิร์น `/\b(NPC|CITY|WAR|COAL|ST|COMP)_[A-Z0-9_]+\b/` ในโหมดทดสอบ

#### 4) `PerspectiveFraming` (เอนจินเลนส์อคติและวาทกรรมสื่อหลายมุมมอง — 0 KB ในไฟล์เซฟ)

อยู่ในโมดูลคงที่ `src/narrative/perspective_framing.js` คำนวณ **Epistemic Profile** ของสำนักข่าวแต่ละฝ่ายแบบไดนามิกจากสถานะจริงของรัฐในขณะนั้น (ไร้การฮาร์ดโค้ดชื่อประเทศ):

| โปรไฟล์สื่อที่คำนวณแบบไดนามิก | เงื่อนไขการคำนวณจาก State จริง (`100% Neutral`) | ลักษณะการพาดหัวและการเลือกนำเสนอข้อมูล |
| :--- | :--- | :--- |
| **1. รัฐนิยม / ความมั่นคงแข็งกร้าว (`STATE_NATIONALIST`)** | `regimeCategory ∈ {Authoritarian, Military_Junta, One_Party, Absolute_Monarchy}` หรือ `pressFreedom < 40` | ใช้คำศัพท์เชิงอธิปไตย/ความมั่นคง, เน้นความชอบธรรมของฝ่ายตน, โทษปัจจัยภายนอก/ผู้แทรกแซง, ละเว้นตัวเลขความสูญเสียฝั่งตน |
| **2. รัฐบาลประชาธิปไตยสายหลัก (`STATE_INSTITUTIONAL`)** | `regimeCategory ∈ {Democracy, Constitutional_Monarchy}` และ `pressFreedom >= 40` | ใช้ภาษาทางการทูต/กฎหมายระหว่างประเทศ, อ้างมติรัฐสภาและพันธมิตร, พาดพิงผลกระทบต่อเสถียรภาพภูมิภาค |
| **3. คู่แข่ง / ฝ่ายถูกกระทำ (`RIVAL_COUNTER_FRAME`)** | รัฐเป้าหมาย `stateB` ที่มี `diplomaticStatus ∈ {War, Hostile, Tension}` หรือถูกคว่ำบาตร/ยึดเมือง | พลิกกรอบเหตุการณ์เป็น "การรุกราน/บีบบังคับฝ่ายเดียว", ชูความเสียหายต่อพลเรือนและสิทธิอธิปไตย, ปลุกระดมความร่วมมือพันธมิตร |
| **4. สำนักข่าวอิสระระหว่างประเทศ (`INTL_INDEPENDENT_WIRE`)** | องค์กรสื่อกลางไร้สังกัดรัฐ (Neutral Wire) | พาดหัวเชิงข้อเท็จจริงและตัวเลข (`fmtMoneyB`, `fmtPct`), แสดงทั้ง 2 ด้านสมดุล, ระบุห่วงโซ่สาเหตุจาก `CausalLedger` ตรงไปตรงมา |
| **5. สื่อฝ่ายค้าน / ใต้ดิน (`DOMESTIC_DISSIDENT`)** | เปิดอัตโนมัติเมื่อ `pressFreedom < 50` หรือ `publicUnrest >= 45` หรือมีคดีอื้อฉาว `scandalV240` | เจาะลึกความเดือดร้อนค่าครองชีพ, เปิดโปงข้อผิดพลาดผู้มีอำนาจและผลประโยชน์ทับซ้อนตระกูล/บริษัท |

#### ตารางสรุปงบประมาณพื้นที่ไฟล์เซฟ (`< 300 KB` Hard Ceiling ที่ปีที่ 10 / Day 3,650)

| โครงสร้างข้อมูลใน `world.observerTelemetry` | ขีดจำกัดจำนวนรายการ (Cap) | ขนาดเฉลี่ยต่อรายการ | ขนาดรวมสูงสุด (JSON Uncompressed) | หมายเหตุการคุมงบ |
| :--- | :---: | :---: | :---: | :--- |
| `causalLedger.hotRing` | 1,200 โหนด | ~110 Bytes | **132 KB** | Ring Buffer วนทับอัตโนมัติ (FIFO) |
| `causalLedger.landmarks` | 600 โหนด | ~95 Bytes | **57 KB** | เก็บเฉพาะ `sal >= 68` + Root Ancestors |
| `causalLedger.npcBioIndex` | 500 NPCs (สูงสุด 10 ID/คน) | ~75 Bytes | **37.5 KB** | เฉพาะบุคคลที่มีบทบาทสำคัญ + ล้างเมื่อเกิน Cap |
| `eraSnapshots.yearly` | 25 ปี (รวม Keyframe ทศวรรษ) | ~1.5 KB | **37.5 KB** | เก็บเป็น Numeric Tuple Array ไร้ชื่อคีย์ซ้ำ |
| `DocumentaryTemplates` & `PerspectiveFraming` | โค้ดคงที่ใน JS Bundle | 0 Bytes | **0 KB** | ไม่เซฟลงไฟล์ JSON เลย |
| **รวมทั้งหมดใน Save File** | **Hard Cap ทั้งระบบ** | — | **264 KB (`< 300 KB`)** | เหลือ Margin ความปลอดภัย **36 KB** และลดลงอีก ~65% เมื่อบีบอัดใน IndexedDB |

## ส่วนที่ 3: 4 ฟีเจอร์เรือธงยุคใหม่สำหรับผู้สังเกตการณ์ (4 Signature Next-Gen Observer Features)

### ฟีเจอร์ที่ 1: "ทำไมจักรวรรดินี้ถึงล่มสลาย?" — Interactive Causal Domino Explorer

ฟีเจอร์นี้เปลี่ยนปมปริศนาทางภูมิรัฐศาสตร์ให้กลายเป็น **"แผนผังสืบสวนเหตุและผลแบบอินเทอร์แอกทีฟ"** ผู้สังเกตการณ์สามารถคลิกปุ่ม **"🔍 สืบย้อนโดมิโน (Trace Why)"** บนข่าวใดก็ได้ในพงศาวดาร หน้ารัฐ หน้าสงคราม หรือหน้าตระกูล เพื่อเปิดกราฟ DAG ย้อนรอย 3–5 ทอดกลับไปยังจุดเริ่มต้นจริงของวิกฤต พร้อมดูทิศทางลูกโซ่ไปข้างหน้าว่าเหตุการณ์นั้นไปจุดชนวนอะไรต่อ

#### ตัวอย่างสายโดมิโนจริงในเกม (6-Hop Emergent Chain + Multi-Parent Convergence)

```text
[จุดตั้งต้น #1: ภัยแล้งรุนแรงลุ่มน้ำหลัก] (วันที่ 40 | ออร์แกนิก)
   │  ผลผลิตอาหาร -38% • เมืองเกษตร 4 แห่งกระทบหนัก
   ▼
[ทอดที่ 2: ราคาธัญพืชโลกและในประเทศพุ่ง] (วันที่ 68 | ดัชนีธัญพืช 100 ➔ 148)
   │  เงินเฟ้ออาหาร +9.4% • แรงกดดัน Needs V2.7.0 พุ่งแตะ 84/100
   ▼
[ทอดที่ 3: ขาดดุลงบอุดหนุนค่าครองชีพ] (วันที่ 105 | งบคงคลัง $34.2B ➔ $4.8B)
   │                                              ▲
   │                                              │ [จุดตั้งต้นร่วม #2: ปิดช่องแคบพลังงาน] (วันที่ 92)
   ▼                                              │   ต้นทุนนำเข้าน้ำมัน +41%
[ทอดที่ 4: ผิดนัดชำระดอกเบี้ยพันธบัตร (SD)] (วันที่ 160 | หนี้/GDP 154% • ยีลด์ 14.8%)
   │  เครดิตเรตติ้งร่วงสู่ SD • ค่าเงินอ่อนค่า -31% • บริษัทเอกชนย้ายฐาน 6 แห่ง
   ▼
[ทอดที่ 5: ประท้วงใหญ่และนัดหยุดงานทั่วเมืองหลวง] (วันที่ 182 | ความไม่สงบ 18 ➔ 79)
   │  คะแนนนิยมรัฐบาล 48% ➔ 17% • ความภักดีกองทัพลดเหลือ 34/100
   ▼
[ทอดที่ 6: รัฐประหารยึดอำนาจโดยคณะนายพล] (วันที่ 195 | เสถียรภาพ 21 ➔ 14)
   └──► [แรงกระเพื่อมไปข้างหน้า] พันธมิตรประชาธิปไตยระงับสมาชิกภาพ • ผู้ลี้ภัย 1.24 ล้านคน
```

#### กลไกการทำงานและรายละเอียด UX เชิงวิศวกรรม
1. **Pure DAG Traversal (`selectCausalTree(world, eventId, opts)`):** ค้นหาโหนดจาก `hotRing` + `landmarks` ด้วย `Map` ชั่วคราวที่แคชใน `WeakMap<World, Map<string, Node>>` เดินย้อนขึ้นผ่าน `p` (Primary Parent) และ `p2` (Secondary Parents) สูงสุด `maxDepth = 5` (และป้องกัน Cycle ด้วย `visited Set`) พร้อมเดินลง 1–2 ทอดเพื่อแสดง **Forward Ripples ("ผลกระทบที่ตามมา")**
2. **ป้ายระบุแหล่งที่มา (Organic vs. God-Sandbox Badge):** หากโหนดต้นตอมี `god === 1` (เกิดจากการปรับค่าในศูนย์แก้ไข `DEV_05`) ระบบจะติดป้ายสีอำพัน `⚡ จุดเปลี่ยนจากศูนย์แก้ไข` ไว้ที่โหนดต้นตออย่างชัดเจน ช่วยให้ผู้เล่นแยกแยะได้ทันทีว่าห่วงโซ่ใดเกิดจากธรรมชาติของโลก และห่วงโซ่ใดคือผลลัพธ์จากการทดลอง God-Sandbox ของตนเอง
3. **แถบเปรียบเทียบตัวชี้วัดรายทอด (Metric Delta Strip):** ทุกโหนดแสดงตัวเลขเปลี่ยนผ่านสั้นกระชับ (เช่น `เงินเฟ้อ 3.8% ➔ 24.6%`) และคลิกที่ชื่อรัฐ/เมือง/บุคคลบนโหนดเพื่อกระโดดไปยังหน้า Entity Page ได้ทันที
4. **การแสดงผลแบบ Adaptive (Desktop vs. Mobile 360px):**
   - **Desktop (`>= 768px`):** วาดเป็นแผนผัง SVG/HTML Node-Link แนวนอนหรือแนวตั้งแบบเบา (จำกัดสูงสุด 15 โหนดต่อมุมมอง ไม่มี Library ภายนอกหนักๆ) พร้อมเส้นโค้ง Bezier เชื่อมต่อและ Hover Highlight เส้นทาง
   - **Mobile (`360px`–`767px`):** สลับอัตโนมัติเป็น **Vertical Causal Timeline Stepper** การ์ดเรียงลงด้านล่างทีละทอด มีเส้นเชื่อมด้านซ้าย กดแตะเพื่อขยายรายละเอียด ไม่ต้อง Pinch-Zoom และไม่มี Horizontal Overflow 100%

### ฟีเจอร์ที่ 2: หน้าหนึ่งหนังสือพิมพ์โลกหลายมุมมอง (Multi-Perspective Global Press Front-Page)

เมื่อเกิดเหตุการณ์สำคัญ (`sal >= 60`) เช่น การเปิดศึก การคว่ำบาตร การปิดช่องแคบ การรวมชาติ หรือรัฐประหาร ผู้สังเกตการณ์สามารถกดปุ่ม **"📰 อ่านหน้าหนึ่งสื่อโลก (Global Press)"** เพื่อดูว่าเหตุการณ์เดียวกันถูก "เล่าใหม่" แตกต่างกันอย่างไรใน 3 ห้องข่าวพร้อมกัน (และช่องทางที่ 4 สื่อฝ่ายค้าน/ใต้ดินหากเงื่อนไขเข้าเกณฑ์)

#### ตัวอย่างหน้าหนึ่ง 3 มุมมองที่สร้างแบบ Offline Procedural จากเหตุการณ์เดียวกัน
*สมมติฐานเหตุการณ์ใน `CausalLedger`: รัฐ A (`Authoritarian`, `pressFreedom: 22`) สั่งปิดล้อมทางทะเลต่อรัฐ B (`Democracy`, `pressFreedom: 84`) หลังความขัดแย้งเรื่องช่องแคบ ทำให้น้ำมันโลกพุ่ง `+28%` และ GDP รัฐ B หดตัว `-4.2%`*

| ช่องทางสื่อ (สร้างชื่อสำนักข่าวแบบ Procedural ตามเมืองหลวงของรัฐ) | พาดหัวข่าวและเนื้อความย่อ (100% AI-Free Thai Grammar) | มิเตอร์อคติและข้อมูลที่ถูก "เน้น / ละไว้" |
| :--- | :--- | :--- |
| **🏛️ สื่อทางการรัฐ A**<br>*("สำนักข่าวแห่งชาติ [เมืองหลวง A]")*<br>`STATE_NATIONALIST` | **พาดหัว:** "กองทัพเรือเปิดปฏิบัติการรักษาความมั่นคงทางทะเล ตอบโต้การยั่วยุของ [รัฐ B]"<br>**ความนำ:** โฆษกรัฐบาลแถลงว่ามาตรการควบคุมเส้นทางเดินเรือเป็นความจำเป็นเพื่อปกป้องอธิปไตยและผลประโยชน์ทางเศรษฐกิจของชาติ หลัง [รัฐ B] ปฏิเสธข้อเสนอเจรจารอบล่าสุด | **เน้น:** อธิปไตย, ความมั่นคง<br>**ละไว้:** ผลกระทบราคาพลังงานโลก (`+28%`), แรงต้านจากคู่ค้าในภูมิภาค |
| **🔥 สื่อคู่แข่งรัฐ B**<br>*("หนังสือพิมพ์เสรี [เมืองหลวง B]")*<br>`RIVAL_COUNTER_FRAME` | **พาดหัว:** "[รัฐ A] เดินเกมปิดล้อมน่านน้ำละเมิดกฎหมายสากล ภาคอุตสาหกรรมเตรียมรับมือแรงกระแทก"<br>**ความนำ:** ผู้นำ [รัฐ B] ประณามการปิดล้อมว่าเป็นการบีบบังคับฝ่ายเดียวที่คุกคามห่วงโซ่อุปทานและชีวิตพลเรือน พร้อมเรียกร้องพันธมิตรออกมาตรการคว่ำบาตรทางการเงินตอบโต้ทันที | **เน้น:** กฎหมายสากล, ความเสียหายพลเรือน (`-4.2% GDP`)<br>**ละไว้:** ข้อพิพาทภาษีนำเข้าก่อนหน้าที่เป็นชนวนตึงเครียด |
| **🌐 สำนักข่าวอิสระสากล**<br>*("สำนักข่าวโลกอิสระ — Global Wire")*<br>`INTL_INDEPENDENT_WIRE` | **พาดหัว:** "วิกฤตปิดล้อมน่านน้ำ [ชื่อช่องแคบ]: ดัชนีน้ำมันโลกพุ่ง 28% กดดันเงินเฟ้อ 14 ชาติผู้นำเข้า"<br>**ความนำ:** ข้อมูลเศรษฐกิจล่าสุดชี้ว่าการปิดล้อมระหว่าง [รัฐ A] และ [รัฐ B] ซึ่งมีรากจากข้อพิพาทช่องแคบเมื่อวันที่ 112 ทำให้ปริมาณเดินเรือลดลง 85% ส่งผลต่ออัตราเงินเฟ้อภูมิภาคและเร่งความเสี่ยงคว่ำบาตรระดับ 5 | **เน้น:** ตัวเลขจริง, ผลกระทบลูกโซ่ข้ามประเทศ, เส้นทางสาเหตุจาก `CausalLedger`<br>**อคติวาทกรรม:** ต่ำ (`8/100`) |

#### กฎความเป็นกลางและการสร้างชื่อสำนักข่าวแบบ Procedural (Zero Country Hardcoding)
- ชื่อสำนักข่าวของทุกรัฐทั้ง 60 ประเทศและรัฐเกิดใหม่ `ST_*` ถูกสร้างแบบ Deterministic จาก `(state.id, capitalCity.nameTh, state.regimeCategory)` เช่น `สำนักข่าวกลาง{เมืองหลวง}`, `{ชื่อรัฐ}เดลีนิวส์`, `เสียงประชาชน{เมืองหลวง}` (สำหรับสื่อใต้ดิน)
- **Epistemic Framing Matrix (`src/narrative/perspective_framing.js`):** มีตารางคำศัพท์คู่ขนาน (Lexical Substitution Pairs) ครอบคลุม 14 กลุ่มเหตุการณ์หลัก เช่น การยึดเมือง (`"ปลดปล่อยพื้นที่"` vs `"รุกรานยึดครอง"` vs `"เปลี่ยนมือการควบคุม"`), การขึ้นภาษี/คว่ำบาตร (`"มาตรการปกป้องอุตสาหกรรม"` vs `"สงครามเศรษฐกิจฝ่ายเดียว"` vs `"มาตรการกีดกันการค้า"`), รัฐประหาร (`"คณะกอบกู้เสถียรภาพชาติ"` vs `"การยึดอำนาจล้มล้างรัฐธรรมนูญ"` vs `"การเปลี่ยนผ่านอำนาจโดยกองทัพ"`) ทำให้ทุกเหตุการณ์ในทุกประเทศสร้างบทความที่แตกต่างทางอุดมการณ์ได้นับพันรูปแบบโดยไม่ต้องใช้ API ภายนอก

### ฟีเจอร์ที่ 3: เอนจินสารคดีประจำยุคและชีวประวัติบุคคล (Procedural Era Documentary & Life Biography Generator)

ฟีเจอร์นี้ปลดล็อก "ความทรงจำทางประวัติศาสตร์ระยะยาว" โดยเปลี่ยนข้อมูลแห้งๆ จาก `EraSnapshots`, `CausalLedger`, `youthV270`, `lifePathV270`, `entrepreneurV270`, `scandalV240`, และ `kinV250` ให้กลายเป็นเอกสารประวัติศาสตร์ที่อ่านสนุกและดาวน์โหลดเก็บไว้อ่านหรือแชร์ได้ทันที

#### โหมด ก: "ทศวรรษแห่งความเปลี่ยนแปลง" (10-Year Decade-in-Review Documentary)
เมื่อโลกจำลองผ่านไปอย่างน้อย 1 ปี (หรือครบทุก 5 ปี / 10 ปี) ผู้สังเกตการณ์สามารถกด **"🎞️ สร้างสารคดีสรุปยุคสมัย"** เพื่อรวบรวมสารคดี 5 บทอัตโนมัติ (รัน Pure Read-Only ใน `< 12 ms`):
1. **บทที่ 1 — ภาพรวมแห่งทศวรรษ (The Macro Arc):** เปรียบเทียบ GDP โลก, เงินเฟ้อเฉลี่ย, ราคาพลังงาน/ชิป/ธัญพืช, และจำนวนสงครามระหว่างปีเริ่มต้นกับปีสิ้นสุด พร้อมตั้ง **"ฉายายุคสมัย" (Procedural Era Title)** อัตโนมัติจากสถิติจริง (เช่น *"ทศวรรษแห่งความปั่นป่วนทางพลังงาน"*, *"ยุคทองแห่งนวัตกรรมและเสถียรภาพ"*, *"ทศวรรษแห่งสงครามตัวแทนและการแตกขั้ว"*)
2. **บทที่ 2 — มหาอำนาจผู้ทะยานขึ้นและจักรวรรดิผู้ร่วงโรย (Rise & Fall Leaderboard):** จัดอันดับ Top 5 รัฐที่เติบโตสูงสุดและ Top 5 รัฐที่ถดถอยหนักสุด พร้อมลิงก์โยงไปยังโหนดสาเหตุหลักจาก `CausalLedger` ของแต่ละรัฐ
3. **บทที่ 3 — จุดเปลี่ยนภูมิรัฐศาสตร์และพรมแดน (Turning Points & Border Shifts):** สรุปสงครามใหญ่, การล่มสลายหรือกำเนิดรัฐใหม่ `ST_*`, การรวมชาติ, และการเปลี่ยนระบอบการปกครองที่สำคัญที่สุดของทศวรรษ
4. **บทที่ 4 — คลื่นเศรษฐกิจ บริษัทเกิดใหม่ และราชวงศ์ (Corporate & Dynastic Legacy):** ยกย่องผู้ประกอบการที่สร้างบริษัทยักษ์ใหญ่จากศูนย์ (`entrepreneurV270`) และความรุ่งเรือง/ความแค้นของตระกูลสำคัญ (`kinV250`) อย่างเท่าเทียมทุกภูมิภาค
5. **บทที่ 5 — บทสรุปมรดกสู่ทศวรรษถัดไป (Unresolved Tensions):** ระบุ 3 จุดเปราะบางที่ยังคุกรุ่นอยู่ ณ วันสิ้นทศวรรษ (เช่น รัฐหนี้สูงใกล้ผิดนัดชำระ, ช่องแคบที่ยังตึงเครียด, หรือขบวนการแยกตัวที่กำลังก่อตัว)

#### โหมด ข: "อัตชีวประวัติฉบับสมบูรณ์" (Full NPC Life-Arc Biography)
เปิดได้จากหน้าโปรไฟล์ของ NPC ทุกคน (ไม่ว่าจะมีชีวิตอยู่ เกษียณ ลี้ภัย หรือเสียชีวิตแล้วใน Archive) โดยเรียงลำดับชีวิตเป็น **5 องก์ละคร (5-Act Biographical Arc)** แบบ Deterministic:
1. **องก์ที่ 1 — จุดกำเนิดและวัยเยาว์ (`youthV270` & `kinV250`):** บ้านเกิด, ตระกูล, การศึกษา/สายฝึกหัด, และพรสวรรค์ตั้งต้น
2. **องก์ที่ 2 — เส้นทางสร้างตัวและจุดเปลี่ยนอาชีพ (`lifePathV270` / `entrepreneurV270`):** เหตุผลที่เลือกเส้นทาง (การเมือง / ธุรกิจ / กองทัพ / วิชาการ), บริษัทที่ก่อตั้ง หรือตำแหน่งแรกที่ได้รับ
3. **องก์ที่ 3 — จุดสูงสุดแห่งอำนาจและบทบาทในประวัติศาสตร์ (`npcBioIndex` + `CausalLedger`):** ชัยชนะในการเลือกตั้ง, กฎหมายสำคัญที่ผลักดัน, การนำทัพ, หรือการขยายอาณาจักรธุรกิจ
4. **องก์ที่ 4 — พายุชีวิต คดีอื้อฉาว และการพลัดถิ่น (`scandalV240` / `politicalExile` / `imprisoned`):** วิกฤตที่เผชิญ การถูกปลด การลี้ภัยไปต่างแดน หรือการสูญเสียทางธุรกิจ
5. **องก์ที่ 5 — การหวนคืนและมรดกตกทอด (Comeback & Legacy):** การกลับมาทวงอำนาจ (ถ้ามี), การส่งต่อหุ้น/มรดกสู่ทายาท, และบทสรุปคำไว้อาลัยหรือสถานะปัจจุบัน

#### การส่งออกไฟล์สะอาดปลอดภัย (1-Click Clean Thai Markdown & Printable HTML Export)
- ปุ่ม **"⬇️ ส่งออก Markdown (.md)"** และ **"🖨️ ส่งออกสารคดี HTML (.html)"** สร้างไฟล์ผ่าน `Blob` ฝั่ง Client ทันที
- ปฏิบัติตามมาตรฐาน `DEV_07` อย่างเคร่งครัด:
  - ทุกสตริงใน HTML Export ผ่าน `escapeHtml()` 100% และฝัง CSS แบบ Self-Contained (รองรับการพิมพ์ A4/PDF จากเบราว์เซอร์ทันที ไร้ JavaScript ภายนอก)
  - หน่วงเวลา `setTimeout(() => URL.revokeObjectURL(url), 5000)` หลัง `a.click()` เพื่อไม่ให้เบราว์เซอร์ตัดการดาวน์โหลดไฟล์
  - ชื่อไฟล์สะอาดปลอดภัย เช่น `World2026_Documentary_2026-2036.md` หรือ `World2026_Biography_StateName_NpcName.html`

### ฟีเจอร์ที่ 4: โหมดผู้กำกับอัตโนมัติ (Observer Auto-Director Camera — "24/7 Geopolitical Newsroom")

ฟีเจอร์นี้คือหัวใจของโหมด **"เอนหลังชมโลกหมุน" (Lean-Back Cinema Mode)** โดยเป็นปุ่ม Toggle เสริมบนแถบแผนที่ (`🎬 ผู้กำกับอัตโนมัติ: ปิด / เปิด`) ที่ปิดเป็นค่าเริ่มต้นเสมอ (ไม่บังคับและไม่ Hijack กล้องตอน Boot ตามกฎ `DEV_07`)

#### อัลกอริทึมจัดลำดับความน่าสนใจ (Deterministic Salience & Anti-Whiplash State Machine)

```javascript
// โครงสร้าง State Machine ฝั่ง UI เท่านั้น (uiState.autoDirector — ไม่แตะ world)
const AUTO_DIRECTOR_CONFIG = Object.freeze({
  MIN_SALIENCE_TO_FOCUS: 62,     // ไม่แพนกล้องไปหาข่าวจุกจิก
  DWELL_MS: 8000,                // แช่กล้องที่เหตุการณ์หนึ่ง 8 วินาทีจริงเพื่อให้ผู้เล่นอ่านทัน
  PAN_DURATION_MS: 1100,         // เลื่อนกล้องนุ่มนวลด้วย easeInOutCubic 1.1 วินาที
  REGION_COOLDOWN_MS: 30000,     // ห้ามวนกลับมาซ้ำเมือง/รัฐเดิมภายใน 30 วินาที (เว้นแต่ sal >= 95)
  IDLE_PAN_INTERVAL_MS: 18000,   // หากโลกสงบ ค่อยๆ แพนชมจุดยุทธศาสตร์หรือ Watchlist แบบช้าๆ
  MAX_QUEUE_SIZE: 8              // คิวข่าวรอออกอากาศสูงสุด 8 รายการ (ตัดรายการเก่าที่ salience ต่ำออก)
});
```

#### สูตรคำนวณ `salienceScore` (0–100) แบบเป็นกลาง 100%
คำนวณจากลักษณะเหตุการณ์จริงใน Phase 8 โดยไม่มีโบนัสประเทศใดประเทศหนึ่ง:
- **Base Severity (`0–60`):** สงครามประกาศใหม่ (`+58`), รัฐประหาร (`+55`), ผิดนัดชำระหนี้ `SD` (`+52`), ช่องแคบปิด (`+50`), เปลี่ยนมือเมืองหลวง (`+60`), เลือกตั้งเปลี่ยนขั้วรัฐบาล (`+45`), รวมชาติ/แยกเอกราช (`+54`), ภัยพิบัติ/โรคระบาดระดับสูง (`+48`)
- **Multi-State Contagion Multiplier (`+0 ถึง +20`):** จำนวนรัฐที่ได้รับผลกระทบลูกโซ่ (`affectedStates.length * 4`, cap `20`)
- **Causal Depth Bonus (`+0 ถึง +12`):** เหตุการณ์ที่เป็นผลลัพธ์ปลายน้ำของสายโดมิโนยาว (`depth >= 3` ได้ `+8` ถึง `+12`) เพราะมีเรื่องราวเข้มข้นน่าติดตาม
- **User Watchlist Boost (`+18` เฉพาะเอนทิตีที่ผู้ใช้เลือกติดตามเอง):** เคารพความสนใจส่วนตัวของผู้เล่นโดยไม่ยัดเยียดประเทศเริ่มต้น

#### วงจรชีวิตการควบคุมและกฎ Human-First Override
1. **แถบข่าวล่างจอ (Broadcast Lower-Third Chyron):** ขณะกล้องแพนไปยังจุดเดือด จะแสดงแถบข่าวแบบโปร่งแสงสวยงามด้านล่างแผนที่ (`L1: z-40` สูงไม่เกิน 72px บนมือถือ) แสดงพาดหัวข่าวภาษาไทย, ป้ายหมวดหมู่, ตัวเลขสำคัญ 1 บรรทัด, และปุ่มลัด 2 ปุ่ม: **`🔍 สืบย้อนโดมิโน`** และ **`📰 อ่าน 3 สื่อ`**
2. **Instant Human Override (ผู้เล่นคือเจ้านายเสมอ):** ทันทีที่ผู้เล่นแตะหน้าจอ ลากแผนที่ หมุนล้อซูม หรือคลิกเปิดหน้าเอนทิตี ระบบจะเปลี่ยนสถานะเป็น `PAUSED_BY_USER` ในทันที (0ms latency) หยุดแอนิเมชันแพนกล้องและไม่ดึงกล้องกลับ พร้อมแสดงเม็ดปุ่มเล็กๆ มุมบน **`▶ กลับสู่โหมดผู้กำกับ`** เผื่อผู้เล่นต้องการเปิดต่อ
3. **ตัวกรองรายการออกอากาศ (Director Focus Presets):** ผู้เล่นสามารถเลือกช่องที่อยากให้ผู้กำกับจับตาได้ 4 โหมด: **`ทุกเหตุการณ์โลก`**, **`สงครามและความมั่นคง`**, **`เศรษฐกิจและการเงิน`**, หรือ **`เฉพาะรายการติดตาม (Watchlist Only)`**

## ส่วนที่ 4: ประสิทธิภาพ งบหน่วยความจำ ความสอดคล้อง Mobile 360px และเกณฑ์ทดสอบอัตโนมัติ

### 4.1 งบประมาณ CPU และหน่วยความจำ (Performance & Memory Compliance ตาม `DEV_07` & `DEV_08`)

World 2026 `v3.0+` มีงบเวลาเรนเดอร์และจำลองรวมไม่เกิน **40 ms/tick ที่ความเร็ว 15x** (`DEV_07`) ดังนั้น `Observer Cinema` ถูกออกแบบให้กินทรัพยากรต่ำมาก:

| กิจกรรม / โมดูล | งบเวลาเป้าหมาย (CPU Budget) | กลยุทธ์การออกแบบเพื่อคุมงบ |
| :--- | :---: | :--- |
| **Phase 8: `appendCausalNode` + Salience** | **`<= 0.8 ms / tick`** | O(1) Ring Buffer push, ไม่มี String Formatting/Regex ใน Tick Loop |
| **Phase 8: `recordYearlySnapshot` (ปีละ 1 ครั้ง)** | **`<= 1.5 ms / 365 ticks`** | วนลูป 60 รัฐเก็บ Numeric Tuple Array ตรงๆ ไม่ทำ Deep Clone |
| **Auto-Director Chyron & Map Pan (`rAF`)** | **`<= 0.5 ms / frame`** | ใช้ Idle Guard หยุด `rAF` เมื่อไม่แพนกล้อง และหยุดอัตโนมัติเมื่อ `document.hidden === true` |
| **เปิด Causal Domino Explorer (`selectCausalTree`)** | **`<= 4.0 ms` (On-Demand)** | Lazy Evaluation + `WeakMap<World, Map>` lookup, วาดสูงสุด 15 โหนด |
| **เปิด Multi-Perspective Press (3 มุมมอง)** | **`<= 3.0 ms` (On-Demand)** | ประกอบข้อความจากเทมเพลตเฉพาะเหตุการณ์ที่คลิก 1 รายการ ไม่ทำล่วงหน้า |
| **สร้าง Era Documentary (10 ปี) / NPC Biography** | **`<= 12.0 ms` (On-Demand)** | อ่านจาก `eraSnapshots` และ `npcBioIndex` (O(1) index) ไม่สแกน `world.chronicle` ทั้งหมด |
| **Idle Overhead เมื่อปิดหน้าต่าง Cinema** | **`0.0 ms / tick`** | ไม่มี DOM Mutation, ไม่มี Timer, ไม่มี Event Listener ซ้ำซ้อน (ใช้ Delegated Listener 1 ตัว) |

### 4.2 การปฏิบัติตามมาตรฐาน Mobile `360px`–`1920px`, Z-Index และ WCAG 2.1 AA (`DEV_07`)

1. **ไม่เพิ่มความแออัดให้แถบนำทางมือถือ (`grid-cols-5`):** ไม่สร้างแท็บใหม่เพิ่มจนทำลาย `grid-cols-5` บนจอ `360px` แต่ฝังทางเข้าหลัก 3 จุดอย่างเป็นธรรมชาติ:
   - ปุ่ม Toggle **`🎬 ผู้กำกับ`** บนแถบควบคุมแผนที่ (ขนาดขั้นต่ำ `40×40px`)
   - ปุ่ม **`🔍 สืบย้อน`** และ **`📰 3 สื่อ`** บนการ์ดข่าวพงศาวดารและ Lower-Third Chyron (ใช้ Event Delegation ชุดเดียว ไม่มี inline `onclick`)
   - ปุ่ม **`🎞️ สารคดีทศวรรษ`** ในหน้าพงศาวดาร/ภาพรวมโลก และปุ่ม **`📖 ชีวประวัติ`** ในหน้าโปรไฟล์ NPC ทุกคน
2. **เลย์เอาต์จอแคบ `360px` ไร้ Horizontal Overflow:**
   - **Causal Domino Explorer:** บนจอ `< 640px` แสดงเป็น **Vertical Accordion Stepper** (กว้าง 100%, เส้นเวลาซ้าย, ป้ายตัวเลขพับบรรทัดอัตโนมัติ)
   - **Multi-Perspective Press:** บนจอ `< 768px` เปลี่ยนจากหน้าหนังสือพิมพ์ 3 คอลัมน์เคียงข้างกัน เป็น **Segmented Tab Switcher** (`สื่อรัฐ A | สื่อรัฐ B | สำนักข่าวสากล | ฝ่ายค้าน`) พร้อมปุ่มลูกศร/ปัดซ้าย-ขวา และตารางเปรียบเทียบอคติแบบ Stacked Card
   - **Documentary & Biography Reader:** ใช้คอนเทนเนอร์ `max-h-[90dvh] flex flex-col` ที่มี Sticky Header (ชื่อสารคดี + ปุ่มส่งออก `.md`/`.html` + ปุ่มปิด) และเนื้อหา `overflow-y-auto` เพื่อป้องกัน Modal Clipping (`R2W3-10-02`)
3. **Z-Index 6 ระดับและ Accessibility ตาม `DEV_07`:**
   - **Broadcast Lower-Third Chyron:** ใช้ `z-40` (`L1: Sticky Bars`) วางเหนือ `#compactBottomNav` (`bottom-16 sm:bottom-4`) เพื่อไม่ทับแถบนำทางมือถือและไม่บัง Modal
   - **Causal Explorer, Global Press, Documentary Modals:** ใช้ `z-[90]` (`L4: Modals`) พร้อม `role="dialog" aria-modal="true"`, ปุ่มไอคอนทุกปุ่มมี `aria-label` ภาษาไทย, รองรับการปิดด้วยปุ่ม `Escape` ผ่าน Global Keydown Listener, และใช้สีข้อความขั้นต่ำ `text-slate-300` / `text-slate-400` (`>= 4.5:1` WCAG 2.1 AA) ห้ามใช้ `text-slate-500`/`text-slate-600` บนพื้นเข้ม

### 4.3 โครงสร้างโมดูลที่แนะนำและชุดทดสอบอัตโนมัติ (Implementation Roadmap & CI Gates)

#### โครงสร้างไฟล์ใหม่ (Modular v3.0 Layout — Zero Spaghetti in `src/ui.js`)
1. `src/telemetry/causal_ledger.js` — จัดการ `hotRing`, `landmarks`, `npcBioIndex`, `eraSnapshots`, และ Eviction คุมงบ `< 300 KB` (ถูกเรียกเฉพาะใน Phase 8 ของ `stepDay`)
2. `src/selectors/cinema_selectors.js` — Pure Read-Only Selectors (`selectCausalTree`, `selectMultiPerspectivePress`, `compileEraDocumentary`, `compileNpcBiography`, `selectDirectorCandidates`) พร้อม `WeakMap` Memoization
3. `src/narrative/doc_templates_th.js` — คลังไวยากรณ์ภาษาไทยออฟไลน์, Deterministic FNV-1a Hash Picker, Causal Connectors, และตัวสร้าง Markdown/HTML Export
4. `src/narrative/perspective_framing.js` — เอนจินคำนวณ Epistemic Profile และคลังคำศัพท์คู่ขนาน 14 หมวดแบบ Strict Neutrality 100%
5. `src/ui/observer_cinema_ui.js` — Renderer แบบ Error-Boundary (`renderPanelSafe`), Causal SVG/Stepper View, Global Press Broadsheet, Documentary Modal, และ Auto-Director Camera Controller

#### 5 ประตูทดสอบอัตโนมัติก่อนปล่อย (`tests/test_observer_cinema_v3.js`)
1. **Pure Observer Zero-Mutation Gate (`DEV_05`):** รัน `withStrictReadOnlyAndNoRng` ครอบ `selectCausalTree`, `selectMultiPerspectivePress`, `compileEraDocumentary`, `compileNpcBiography`, และ `selectDirectorCandidates` บนโลกที่ผ่านการจำลอง 365 วัน — ต้องได้ **0 Errors และ 0-byte Canonical Hash Diff**
2. **10-Year Save Budget Soak Gate:** จำลองโลก 3,650 วัน (10 ปี) แล้ววัดขนาด `JSON.stringify(world.observerTelemetry).length` — ต้อง **น้อยกว่า 307,200 Bytes (`< 300 KB`)** เสมอ
3. **Zero Raw ID & Thai Integrity Gate (`DEV_07`):** ตรวจสอบเอาต์พุตข่าว 3 มุมมอง, สารคดี 10 ปี, และชีวประวัติ 60 NPCs ด้วย Regex — ต้องพบ `0` รายการของ `undefined`, `NaN`, `NPC_`, `CITY_`, `WAR_`, `ST_`, และ `UPPER_SNAKE_CASE`
4. **100% Strict Neutrality Symmetry Gate:** สร้างเหตุการณ์จำลองเหมือนกันทุกประการบน 6 รัฐต่างทวีปและต่างระบอบ (เช่น `US`, `TH`, `BR`, `NG`, `DE`, `JP`) แล้วสร้างสารคดีและหน้าหนึ่ง 3 สื่อ — ต้องได้ความยาวเนื้อหา โครงสร้างย่อหน้า และจำนวนตัวชี้วัดสมมาตรกัน 100% โดยไม่มีเงื่อนไขพิเศษสำหรับรัฐใด
5. **XSS & Mobile 360px Safety Gate:** ฉีดชื่อเมือง/ชื่อพรรคที่มี Payload `"><img src=x onerror=alert(1)>` เข้าสู่ `CausalLedger` แล้วส่งออกทั้ง DOM HTML และไฟล์ Documentary `.html` — ต้องผ่านการ Escape 100% ไม่เกิด DOM Breakout และหน้าจอ `360×800` ต้องมี `scrollWidth <= clientWidth` ทุก Modal
