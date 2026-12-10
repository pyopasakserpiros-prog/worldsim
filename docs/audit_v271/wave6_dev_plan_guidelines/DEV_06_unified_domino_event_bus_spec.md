# DEV-06 — เอกสารข้อกำหนดทางวิศวกรรม: สถาปัตยกรรมระบบ Event Bus และแผนซ่อมแซมห่วงโซ่โดมิโนข้ามระบบแบบบูรณาการ (Unified Cross-System Domino & Event Bus Specification)

**รหัสเอกสาร:** `DEV-06` (Wave 6 — Engineering Specification, Read-Only Blueprint)  
**ผู้จัดทำ:** Simulation Integration Architect `DEV-06`  
**ระบบเป้าหมาย:** World 2026 (`v2.7.1` ➔ `v3.0.0` Architecture Cutover — อ้างอิงแบบ Read-Only ไม่มีการแก้ไขไฟล์ใน `world2026_dev/`)  
**เอกสารอ้างอิงหลัก:** `OV_07_holistic_cross_system_domino_matrix.md`, `W4_01`–`W4_05`, และ `R2W4_01`–`R2W4_05`  
**วันที่จัดทำ:** 11 ธันวาคม 2026

## บทนำและขอบเขตทางวิศวกรรม (Scope & Architectural Mandate)

ผลการตรวจสอบเชิงนิติวิทยาศาสตร์ข้าม 90 รายงาน (สังเคราะห์ใน `OV_07`) ยืนยันว่าโครงสร้าง `v2.7.1` ของ World 2026 (`src/engine.js` ความยาว 41,565 บรรทัด) มีข้อต่อเหตุและผลข้ามระบบอยู่ในสถานะ **BROKEN, INVERTED หรือ DEAD-WIRED สูงถึง 83.3%** (สรุป 25 ข้อต่อหลักในตารางบริหารของ `OV_07` และครอบคลุมทุกแถวที่บกพร่องทั้ง 27 แถวในเมทริกซ์ 30 ข้อต่อ รวมถึงจุดอ่อนในข้อต่อที่ 23 และ 29) สาเหตุรากเหง้าไม่ได้มาจากบั๊กรายจุด แต่เกิดจาก 4 โรคเชิงสถาปัตยกรรม ได้แก่ (1) การซ้อนทับ Monkey-Patch 113 จุดครอบคลุม 51 ฟังก์ชัน (`stepDay` 16 ชั้น), (2) Schema Drift ข้ามเวอร์ชันกว่า 40 จุด, (3) Hook ที่ไม่ได้ต่อสาย (`WEB_LINKS_V270` 12 สาย, `world.chokepoints`, `annualDebtServiceB`), และ (4) การขาดกลไก Reactive AI ต่อ State Delta

เอกสาร `DEV-06` ฉบับนี้กำหนดพิมพ์เขียวทางวิศวกรรมที่นำไปลงมือเขียนโค้ดได้ทันที (Actionable Implementation Spec) ประกอบด้วย 3 ส่วนหลัก ได้แก่:
1. **สถาปัตยกรรม `WorldEventBus` / `DomainSignals` แบบ Synchronous Deterministic** ภายใน Single 9-Phase `stepDay` Pipeline ที่รับประกันการส่งต่อเหตุและผลโดยไม่เกิด Infinite Loop หรือ Wrapper Shadowing
2. **พิมพ์เขียวซ่อมแซมแบบเจาะจงระดับฟังก์ชันและสูตรคณิตศาสตร์** สำหรับข้อต่อที่แตกหัก กลับทิศทาง และตายสนิททั้งหมดจาก `OV_07` จัดกลุ่มตาม **6 ห่วงโซ่โดมิโนหลัก (6 Master Chains)**
3. **สัญญา Payload (Signal Contracts), ลำดับความสำคัญ (Priority Ordering), และกฎหน่วงการแกว่งตัวแบบออร์แกนิก (Organic Anti-Oscillation & Damping Rules)** พร้อมชุดทดสอบอัตโนมัติ (6 E2E Domino CI Probes)

## ส่วนที่ 1: สถาปัตยกรรม Deterministic Synchronous Event/Signal Bus (`WorldEventBus` & `DomainSignals`)

### 1.1 หลักการออกแบบหลัก (Core Architectural Invariants)

1. **Zero Monkey-Patching & Single Pipeline:** ยกเลิกการห่อหุ้ม `const _origStepDay = stepDay; stepDay = ...` ทั้ง 16 ชั้นใน `src/engine.js` และแทนที่ด้วย Orchestrator ตัวเดียวที่เรียกฟังก์ชันโดเมนตามลำดับ 9 เฟสแบบตายตัว (Single Deterministic Tick Pipeline)
2. **Synchronous Deterministic FIFO + Priority Queue:** ห้ามใช้ `Promise`, `setTimeout`, `queueMicrotask` หรือ Async Observer ใดๆ ภายในเอนจินจำลอง เพื่อรักษา **100% Seeded Determinism** (รัน Seed เดิมต้องได้ State Hash ตรงกันทุกบิต)
3. **Single-Writer Ownership per State Variable:** ตัวแปรสำคัญทุกตัวต้องมีเจ้าของเขียนค่าเพียงระบบเดียว (Canonical Writer) ห้ามระบบยุคเก่า (`v1.7.0`) เขียนทับตัวแปรเดียวกับระบบยุคใหม่ (`v2.6.0`/`v2.7.0`) เช่น ห้าม `runEconomicSupplyNetworkCycle` เขียน `company.capitalB` แข่งกับ `runMonthlyEntrepreneurAndLifecycleV270` และห้าม `runNoConfidenceV260` เขียนทับ `coalitionStability` ด้วยค่าค้างเก่า
4. **Universal Reactive Propagation (AI & God-Sandbox Symmetry):** ทั้งการกระทำของ AI และคำสั่งแก้ไขจาก God-Sandbox (`Edit Hub`, `Inline Dossier Edit`) ต้องยิงสัญญาณผ่าน `WorldEventBus` เส้นเดียวกัน เพื่อให้ระบบ AI ทั่วโลกประเมินภัยคุกคาม ปรับพันธมิตร และล้างแคชอย่างสมมาตร 100%
5. **Pure Read-Side Guarantee:** ฟังก์ชันอ่านค่า (`getStateSummaryMetrics`, `calculateStateCombatPotential`, `resolveEntityPage`, UI renders) ห้ามแก้ค่าบน `world` หรือ Cache Object แบบ In-Place โดยเด็ดขาด (`R2W4-10-01`)

### 1.2 โครงสร้าง Single 9-Phase Deterministic Tick Pipeline ใน `stepDay(world, rng)`

| เฟส | ชื่อเฟส (Phase Name) | โมดูลที่ทำงานในลำดับนี้ | การระบายสัญญาณ (`bus.drain`) | ปัญหาเดิมที่ถูกกำจัดถาวร |
| :---: | :--- | :--- | :--- | :--- |
| **P0** | **Queue & Guard Intake** | รับคำสั่งจาก God-Sandbox Queue (`world._pendingSandboxEdits`), ตรวจ Schema Contract, ปลดล็อกหมดอายุ (`playerEditedUntilTick`, `imprisonedUntilTick`) | `drain(['sandbox.*'])` | `W4-05-04`, `R2W4-05-06`, `W4-03-07` |
| **P1** | **Clock & Structural Decay** | เพิ่ม `world.tick`, อัปเดตปฏิทิน, ลดทอน `_disasterBondYieldAdd` และฟื้นตัวค่าชั่วคราว *ก่อน* ระบบการเงินอ่านค่า | `drain(['clock.*'])` | `W4-10-01` (Bond Yield Order Inversion) |
| **P2** | **Chokepoints, Global Market & Supply** | อัปเดต `world.chokepoints` จากสงคราม/กองเรือจริง ➔ คำนวณ `world.globalMarket` (น้ำมัน/ชิป/อาหาร) ➔ คำนวณ `supplyChainHealthPct` + Trade Contagion | `drain(['supply.*', 'chokepoint.*'])` | `R2W4-01-01`, `W2-08-01`, `W4-01-02`, `R2W4-02-04` |
| **P3** | **Macro Economy, Finance, CB & Companies** | `runEconomyCycle` (รับ Supply + War + Sanctions) ➔ หัก `annualDebtServiceB / 12` จริง ➔ Per-State Central Bank AI (ทั้ง 60 รัฐ) ➔ Trade War Cycle ➔ V2.7.0 Company Lifecycle (Single Writer) | `drain(['finance.*', 'economy.*'])` | `W4-02-01`, `R2W4-01-03`, `R2W4-02-01..07` |
| **P4** | **Society, Disasters, Epidemics & Migration** | รันภัยพิบัติ/โรคระบาด/วัคซีน ➔ สร้าง/ส่งกลับผู้ลี้ภัยและ IDP แบบอนุรักษ์ประชากร 100% ➔ อัปเดต `needsV270` ➔ ป้อนแรงเสียดทานเจ้าภาพ (`xenophobia`/`fatigue`) | `drain(['society.*'])` | `W4-01-04..05`, `R2W4-01-08`, `R2W2-08-01..08` |
| **P5** | **NPCs, Dynasties, Youth, Careers & Scandals** | อายุขัย/เกษียณ/ลอบสังหาร/คดีอื้อฉาว/แปรพักตร์ ➔ `convertYouthToNpcV270` (Canonical `kinV250`) ➔ สืบทอดตำแหน่ง/พรรค/ตระกูล/หุ้น (`WEB_LINKS_V270`) ➔ PowerNet 2.0 (กรองคนตาย) | `drain(['npc.*'])` | `W4-03-01..08`, `R2W4-03-01..07` |
| **P6** | **Politics, Parties, Legislation, Unrest & Coups** | คำนวณ `pp.economicPressure` (รวมเงินเฟ้อ/FX/หนี้/คว่ำบาตร) ➔ อัปเดตพรรคครบ 60 รัฐ ➔ เลือกตั้ง (รวม Economic Misery + War Loss) ➔ ไม่ไว้วางใจ ➔ ประชามติ/แยกตัว ➔ รัฐประหาร | `drain(['politics.*', 'territory.*'])` | `R2W4-01-04..05`, `W4-01-06..08`, `W4-02-02..05`, `W4-04-08` |
| **P7** | **Diplomacy, Threat AI, Alliances & Warfare** | คำนวณ `ThreatPerception` (รวม `nuclear.warheads`, `rapidBuildup`, `regimeFlip`) ➔ อัปเดตพันธมิตร/Counter-Coalition/Theater Command *ก่อน* War AI ➔ รันสมรภูมิ/หักกำลังพลค่ายจริง/ยึดครอง/ยอมจำนน | `drain(['diplomacy.*', 'war.*', 'territory.*'])` | `W4-01-01`, `R2W4-01-02`, `R2W4-01-07`, `W4-10-02`, `R2W4-05-01..05` |
| **P8** | **Final Drain, State Graph GC & Chronicle** | ระบาย Event ตกค้างรอบสุดท้าย ➔ `retireOrTransferStateGraph` / `syncCityIndex` ➔ ล้าง Cache ที่ติด Dirty ➔ เขียน `chronicle` + `actionLedger` แบบ Atomic ➔ `validateAndHealWorld` ➔ บันทึก Total Wall-Clock `tickTimesMs` | `drainAll()` (Final Barrier) | `W4-10-01`, `R2W4-10-04`, `W4-04-01..07`, `R2W4-04-01..09` |

### 1.3 โครงสร้างคลาส `WorldEventBus` และกลไกป้องกัน Circular Infinite Loop

```js
// src/event_bus.js (Canonical Deterministic Synchronous Event Bus สำหรับ World 2026 v3.0)
export const MAX_CASCADE_DEPTH = 6;
export const MAX_EVENTS_PER_TICK = 512;

export const SIGNAL_PRIORITY = Object.freeze({
  P0_INTEGRITY_GC: 0,       // ล้าง/โอน State Graph, ถอดตำแหน่ง NPC ตาย/แปรพักตร์, ล้างแคช
  P1_CONSERVATION: 10,      // หักกำลังพลค่าย, หักประชากรเมือง, หักคลัง/โอนหนี้, โอนหุ้น
  P2_DOMAIN_STATE: 20,      // เปลี่ยนสถานะช่องแคบ, ตั้ง inDebtCrisis, ยุบสภา/แบนพรรค, อัปเดต Needs
  P3_CONTAGION: 30,         // ลุกลามสู่คู่ค้า/เจ้าหนี้/ตลาดโลก, แรงเสียดทานรัฐเจ้าภาพ, ความแค้นญาติ
  P4_AI_REACTION: 40,       // Recalculate Threat Perception, Counter-Coalition, Sanctions, CB Policy
  P5_CHRONICLE_TELEMETRY: 50 // บันทึก Chronicle + ActionLedger แบบ Atomic (ไม่อ่าน length ย้อนหลัง)
});

export class WorldEventBus {
  constructor() {
    this._subscribers = new Map(); // topic -> Array<{ id, priority, handler }>
    this._queue = [];              // Pending EventEnvelopes in current tick
    this._seenKeys = new Set();    // Per-tick Deduplication Set
    this._tickEventCount = 0;
    this._currentDepth = 0;
    this._seq = 0;
  }

  subscribe(topic, { id, priority = SIGNAL_PRIORITY.P2_DOMAIN_STATE, handler }) {
    if (!this._subscribers.has(topic)) this._subscribers.set(topic, []);
    const list = this._subscribers.get(topic);
    if (list.some((s) => s.id === id)) return; // Idempotent registration (Zero double-subscribe)
    list.push({ id, priority, handler });
    list.sort((a, b) => a.priority - b.priority || a.id.localeCompare(b.id));
  }

  beginTick(tick) {
    this._queue.length = 0;
    this._seenKeys.clear();
    this._tickEventCount = 0;
    this._currentDepth = 0;
    this._seq = 0;
    this._activeTick = tick;
  }

  emit(world, topic, payload, meta = {}) {
    const depth = (meta.depth ?? this._currentDepth);
    if (depth > MAX_CASCADE_DEPTH) {
      world._busStats && world._busStats.depthDropped++;
      return false;
    }
    if (this._tickEventCount >= MAX_EVENTS_PER_TICK) {
      world._busStats && world._busStats.budgetDropped++;
      return false;
    }
    const dedupeKey = meta.dedupeKey || `${topic}|${payload?.entityId || payload?.stateId || payload?.npcId || payload?.warId || '*'}|${payload?.subKey || ''}|${world.tick}`;
    if (!meta.allowDuplicate && this._seenKeys.has(dedupeKey)) return false;

    this._seenKeys.add(dedupeKey);
    this._tickEventCount++;
    this._queue.push({
      seq: ++this._seq,
      tick: world.tick,
      topic,
      payload,
      depth,
      source: meta.source || 'engine',
      actorType: meta.actorType || 'SYSTEM', // 'SYSTEM' | 'AI' | 'GOD_SANDBOX'
      causalId: meta.causalId || `EV_${world.tick}_${this._seq}`
    });
    return true;
  }

  drain(world, rng, topicPrefixes = null) {
    while (true) {
      const idx = this._queue.findIndex((ev) =>
        !topicPrefixes || topicPrefixes.some((p) => p.endsWith('*') ? ev.topic.startsWith(p.slice(0, -1)) : ev.topic === p)
      );
      if (idx === -1) break;
      const ev = this._queue.splice(idx, 1)[0];
      const subs = this._subscribers.get(ev.topic) || [];
      const prevDepth = this._currentDepth;
      this._currentDepth = ev.depth + 1;
      for (let i = 0; i < subs.length; i++) {
        subs[i].handler(world, ev.payload, ev, rng, this);
      }
      this._currentDepth = prevDepth;
    }
  }
}
```

### 1.4 การจัดการ Save/Load, Schema Registry และ Universal Extinction Helpers

1. **Stateless Bus + Ephemeral Drain:** `WorldEventBus` ไม่เก็บสถานะค้างข้าม Tick เพราะ `Phase 8` จะเรียก `bus.drain(world, rng)` จนคิวว่าง 100% ก่อนจบ `stepDay` เสมอ ดังนั้นไฟล์เซฟ JSON จึงไม่ต้อง serialize ฟังก์ชัน subscriber เพียงเก็บ `world._signalTelemetry` (ring buffer 64 รายการล่าสุดสำหรับหน้าต่าง Debug/Chronicle)
2. **Canonical Schema Registry (`src/schema_contracts.js`):** บังคับใช้ชื่อฟิลด์มาตรฐานเดียวทั้ง `src/engine.js` และ `src/ui.js` เพื่อกำจัด Schema Drift ทั้ง 40+ จุด (`OV_07` ส่วนที่ 3.1) ได้แก่:
   - `disaster.typeId` (ห้ามอ่าน `d.type`)
   - `st.legislationV230.enactedLaws` (ห้ามอ่าน `leg.enacted`)
   - `st.migrationV230.displacedInternalM` (ห้ามอ่าน `mig.internallyDisplacedM`)
   - `house.headOfHouseId` (ห้ามอ่าน `h.headId`)
   - `npc.kinV250.fatherId` / `siblingIds` / `children` (ห้ามสร้าง `kinV250.parents.fatherId`)
   - `st.centralBank.exchangeRateIndex`, `st.centralBank.bankName`, `st.centralBank.goldTonnes`, `st.centralBank.currencyStability` (ห้ามอ่าน `currencyStrengthIndex`, `goldReservesTons`, `cb.name`)
   - `st.sovereignDebt.bondYieldPct` (ห้ามอ่าน `bondYield10YPct`)
   - `st.strategicResources.oil` และ `foodGrain` (ห้ามอ่าน/เขียน `oilGas`, `sr.food`)
   - `war.status === 'War' | 'Ended'` (Case-Sensitive — ห้ามเทียบ `'ended'` ตัวเล็กใน `v2.7.1`)
   - `pot.troops` (ห้ามอ่าน `pot.totalTroops`)
   - `city.geoGroupId` (Immutable แยกออกจาก `city.originalOwnerId` ที่เปลี่ยนแปลงได้)
3. **Universal Entity Extinction Helpers:** สร้างฟังก์ชันกลาง 2 ตัวที่ทุกเส้นทางการตาย/ยุบรัฐต้องเรียกผ่าน Event Bus เท่านั้น:
   - `retireOrTransferStateGraph(world, deadStateId, successorStateId, cause)` — จัดการครบทั้ง `cities`, `sovereignDebt`, `foreignCreditors`, `wars`, `theaterCommands`, `battles`, `fieldArmies`, `armies`/`navies`/`airForces`/`ships`/`carriers`, `researchInstitutes`, `tradeWarV230.measures`, `sanctionedBy`, `tradePartners`, `rivalries`, `armsContracts`, `alliances` (`members`, `memberStatesData`, `leaderId`, `coLeaderId`, `targetHegemonId`), `summitV230.treaties`, `partyV260` (พร้อม Normalize ที่นั่ง), `kinV250.houses`/`marriages`, `dynasties`, `youthV270`, `refugeeV230.flows`, `epidemics`, `spyNetworks`, `intelligenceOps`, `_summaryCache`, `powerNetworks`, `_oppV240`
   - `retireOrTransferNpcReferences(world, npcId, cause, newStateId)` — ถอดทุกตำแหน่งใน `st.positions`, `city.governorId`, `camp.commanderId`, `carrier.commanderId`, `comp.ceoId`/`cfoId`/`ctoId`, `party.leaderId`/`deputyId`, `house.headOfHouseId`, `faction.leaderNpcId`, ปิดคดี `scandalV240`, รีเฟรช `summitV230.negotiators`, และโอนหุ้นผ่าน `applyLinkDynastyYouthShareInheritanceV270`

## ส่วนที่ 2: พิมพ์เขียวซ่อมแซมข้อต่อโดมิโนที่แตกหักทั้งหมด 25+ ข้อต่อ (จัดกลุ่ม 6 ห่วงโซ่หลัก)

ตารางด้านล่างจับคู่ข้อต่อบกพร่องทั้งหมดจาก `OV_07` (ครบทุกแถวที่อยู่ในเกรด **BROKEN, INVERTED, DEAD-WIRED** และรวมจุดเสริมของ **WEAK** ที่เกี่ยวเนื่อง) เข้ากับ 6 ห่วงโซ่หลักเพื่อให้ตรวจสอบย้อนกลับได้ 100%:

| ห่วงโซ่หลัก (Master Chain) | รหัสข้อต่อใน `OV_07` ที่ครอบคลุม | รหัสรายงานอ้างอิง (`W4` & `R2W4`) |
| :--- | :--- | :--- |
| **Chain 1: War & Chokepoints ➔ Prices ➔ Inflation ➔ Elections** | `#2` (INV), `#3` (BRK), `#4` (DEAD), `#5` (BRK), `#6` (BRK), `#7` (INV), `#8` (DEAD), `#9` (INV), `#18` (BRK) | `W4-01-01..03`, `W4-01-06..09`, `R2W4-01-01..02`, `R2W4-01-04..07`, `R2W4-01-09` |
| **Chain 2: Sanctions & Debt ➔ Default ➔ FX Crash ➔ Unrest/Coup** | `#11` (INV), `#12` (BRK), `#13` (INV), `#14` (BRK), `#15` (BRK), `#16` (INV) | `W4-02-01..06`, `R2W4-01-03`, `R2W4-02-01..07` |
| **Chain 3: NPC Death/Scandal/Exile ➔ Succession & Shares** | `#17` (BRK), `#19` (DEAD), `#20` (BRK), `#21` (BRK), *(เสริม `#23` WEAK)* | `W4-03-01..08`, `R2W4-03-01..07` |
| **Chain 4: Separatism/Referendum/Unification ➔ Border/War Transfer** | `#1` (BRK), `#27` (INV), `#28` (BRK) | `W4-04-01..09`, `R2W4-04-01..09` |
| **Chain 5: Disasters & Wars ➔ Conserved Refugees ➔ Host Recovery** | `#10` (BRK), `#24` (BRK), `#25` (BRK), `#26` (INV) | `W4-01-04..05`, `R2W4-01-08`, `W2-08-02..08`, `R2W2-08-01..09` |
| **Chain 6: God-Sandbox Edits ➔ AI Threat & Counter-Coalitions** | `#30a` (BRK), *(เสริม `#29` WEAK)* | `W4-05-01..08`, `R2W4-05-01..07` |

### ห่วงโซ่ที่ 1 (Chain 1): War & Chokepoints ➔ Global Energy/Chip Prices ➔ Inflation ➔ Voter Approval ➔ Elections

**ครอบคลุม `OV_07` ข้อต่อ `#2`, `#3`, `#4`, `#5`, `#6`, `#7`, `#8`, `#9`, `#18`**

1. **ปลุกชีวิต `world.chokepoints` และ `world.globalMarket` (แก้ `#4` DEAD-WIRED — `R2W4-01-01`, `W2-08-01`):**
   - **แก้เจ้าของช่องแคบแบบไดนามิก:** ใน `Phase 2` อัปเดต `cp.controllerStateId = world.cities[cp.cityId]?.stateId || cp.controllerStateId` เพื่อแก้ `CHK_HORMUZ` จาก `'ME'` เป็น `'AE'` โดยอัตโนมัติ
   - **กลไกเปลี่ยนสถานะช่องแคบ (`updateChokepointsV300`):** ตรวจสอบว่า `cp.controllerStateId` หรือรัฐชายฝั่งใน `cp.littoralStateIds` กำลังอยู่ใน `world.wars` (สถานะ `'War'`) หรือมีกองเรือศัตรู (`world.carriers` / `world.navies`) อยู่ในรัศมี `<= 160 px` จาก `world.cities[cp.cityId]` หรือไม่:
     - หากมีการปะทะหรือคู่สงครามประชิด ➔ ตั้ง `cp.status = 'Contested'` (`throughputFactor = 0.55`) และยิง `chokepoint.status_changed`
     - หากเมืองช่องแคบถูกยึดครองหรือถูกปิดล้อมทางทะเลโดยตรง ➔ ตั้ง `cp.status = 'Closed'` (`throughputFactor = 0.15`)
   - **ปลดล็อก `world.globalMarket`:** ลบเงื่อนไขคณิตศาสตร์ที่เป็นไปไม่ได้ `(45k+25)%180===0` ใน `runDynamicEventsCycleV170` (`L9856`) และย้ายการคำนวณดัชนีราคาโลก (`oilPriceIndex`, `chipPriceIndex`, `grainPriceIndex`, ฐาน `100`) มาทำงานทุก 15 วันใน `Phase 2` โดยคำนวณจากผลรวม `dailyTradeB * (1 - throughputFactor)` ของช่องแคบที่กระทบ (`CHK_HORMUZ` ➔ น้ำมัน, `CHK_MALACCA`/`CHK_LUZON` ➔ ชิปและน้ำมัน, `CHK_BOSPHORUS`/`CHK_SUEZ` ➔ ธัญพืชและพลังงาน)
   - **ส่งแรงกระแทกสู่รัฐผู้นำเข้าทั่วโลก:** รัฐใดที่มี `resourceProfile.oil < 50` (เช่น `DE`, `JP`, `KR`, `TH`) เมื่อ `oilPriceIndex > 110` ให้รับแรงกดดัน `importInflationShock = ((oilPriceIndex - 100) / 100) * ((50 - profile.oil) / 50) * 4.5` (และสูตรเดียวกันสำหรับ `semiconductors < 70` เมื่อ `chipPriceIndex > 110`) บวกเข้า `cb.inflationPct` และกด `st.supplyChainHealthPct`
2. **แก้ Sign Inversion ในการยึดเมืองและการปิดล้อมทางทะเล (แก้ `#2`, `#7` INVERTED — `W4-01-01`, `R2W4-01-02`, `W4-02-06`):**
   - **ใน `captureCity` (`L6241–6246`):** ยกเลิกการบวก `moved * 0.5` เข้า `conq.gdpB` ทันที เปลี่ยนเป็นเก็บไว้ใน `city.occupiedPotentialGdpB = moved * 0.65` และโอนให้ผู้ยึดครองทันทีเฉพาะ `moved * 0.12 * (city.economy / 100)` โดยส่วนที่เหลือจะค่อยๆ ปลดล็อกเข้า `conq.gdpB` เมื่อ `city.assimilation` เพิ่มขึ้นและ `city.unrest < 30` เพื่อไม่ให้ `debtToGdpPct` ของผู้ยึดดีขึ้นเทียม
   - **ใน `runCarrierPatrols` / Naval Blockade (`L4267`, `L4277`, `L4289`):** เปลี่ยนเงื่อนไขบรรทัด `4267` เป็น `if (rel !== 'War') return false;` (ห้ามปิดล้อมในสถานะ `'Hostile'` ยามสงบ), ลดพื้น GDP บรรทัด `4277` จาก `120` เป็น `5`, เปลี่ยนฐานฟื้นตัวบรรทัด `4289` จาก `STRATEGIC_RESOURCE_PROFILES` ยุคเก่าเป็น `st.resourceProfile`, และเมื่อถูกปิดล้อมให้ยิง `supply.blockade_shock` เพื่อเพิ่มเงินเฟ้อนำเข้า (`+0.45%/เดือน`) และส่งต่อแรงกระแทกบางส่วนให้ `st.tradePartners`
3. **อนุรักษ์กำลังพลจริงและแก้ Magic Reset หลังสันติภาพ (แก้ `#3`, `#5`, `#8` BROKEN/DEAD-WIRED — `W4-01-02`, `R2W4-01-07`, `W1-08-01`, `W1-08-02`, `W4-01-09`):**
   - **Manpower Conservation:** ใน `ensureFieldArmiesForWars` (`L7104`) เมื่อสร้าง `fieldArmy` ต้องหัก `troops` จริงออกจาก `homeCamp.troops` (ห้ามเสกจากอากาศ), ใน `executeTacticalBattle` (`L5650`) ยอด `kia` ต้องหักจาก `fieldArmy.troops` และ `city.popM` (ตามสัดส่วนล้านคน), ใน `updateFieldArmiesDaily` (`L7153`) การเติมกำลัง `+40` ต้องดึงจาก `homeCamp.troops`, และเมื่อยิง `war.ended` (`endWarPeace` `L6965`) ให้โอนกำลังพลที่รอดชีวิตกลับเข้า `homeCamp.troops` พร้อมลด `warExhaustion` สูงสุดไม่เกิน `-5` ต่อทิก (ไม่ใช่ `-25 × จำนวนสงคราม`) และลดอัตราฟื้นตัวใน `runWarExhaustionTick` จาก `-0.5/วัน` เป็น `-0.12/วัน`
   - **เชื่อม Logistics & Coalition Command:** เชื่อม `st.supplyChainHealthPct < 90` เข้าสู่ `runEconomyCycle` (ลด GDP growth ตาม `(90 - health) * 0.00035/เดือน`) และหัก `st.logisticsBurden` จาก `treasuryB`; แก้ `executeLogisticsInterdiction` ให้ *ลด* `u.supply` จริง (แก้ Sign Inversion); ใน `ensureCoalitionTheaterCommandsV210` (`L13884`) แก้ `pot.totalTroops` เป็น `pot.troops`, กรองเฉพาะรัฐที่ `willJoinWar === true`, รันใน `Phase 7` *ก่อน* `runSmartWarAI`, และให้ `executeTacticalBattle` อ่าน `cmdObj.combatMultiplier` จริง
4. **ตัดการค้าอัตโนมัติและโจมตีค่าเงินสองทางเมื่อเกิดสงคราม (แก้ `#6` BROKEN — `W4-01-03`):**
   - เมื่อ `war.declared` ถูกยิงใน `setDiplomaticStatus`: Subscriber ใน `TradeWar` สร้างมาตรการ Level 5 (`FULL_EMBARGO`, `reason: 'WAR_AGGRESSION'`) แบบทวิภาคี (`attacker <-> defender`) ทันที และเมื่อ `war.ended` ให้ลดระดับ/ทบทวนมาตรการ `WAR_AGGRESSION` และ `fxFrozenBy` (`R2W4-01-08`)
   - ใน `runGlobalFinanceAndCurrencyCycleV210` (`L13582`) ให้ทั้งฝ่ายรุกและฝ่ายรับ (รวมถึงพันธมิตรที่เข้าร่วมสงคราม) สามารถเปิด `executeCurrencyWarfareOpV210` ตอบโต้กันได้สองทาง
5. **แก้ Sign Inversion คะแนนนิยม การเลือกตั้ง ขบวนการต้านสงคราม และกฎหมายพลังงาน (แก้ `#9` INVERTED, `#18` BROKEN — `R2W4-01-04`, `R2W4-01-05`, `R2W4-01-09`, `W4-01-06..08`, `R2W4-09-02`):**
   - **War Pain ➔ Approval & Anti-War:** Subscriber ของ `war.city_captured` หัก `loser.approval -= (city.isCapital ? 10 : 5)` และ `loser.legitimacy -= 4`; Subscriber ของ `war.battle_resolved` อ่าน `war.casualtiesTotal[st.id].kia` เพิ่ม `publicUnrest` และ `warExhaustion` (ลดเกณฑ์เริ่มกระทบจาก `> 50` เป็น `> 20`), จำกัด `STABILIZE_GOVERNANCE` ใน `evaluateNPCUnifiedMind` (`L2456`) ไม่ให้กดเพิ่ม `approval` เกินเพดาน `max(35, 85 - warEx * 0.7 - lostCityRatio * 40)` เมื่ออยู่ในสงคราม, และเมื่อ `kia > 15,000` หรือ `warEx >= 35` ให้สร้างขบวนการ/การประท้วงต่อต้านสงคราม (`ANTI_WAR`) และให้โบนัสพรรคสายสันติภาพ (`GREEN_PROGRESSIVE`, `SOCIAL_DEMOCRAT`, `CENTRIST_LIBERAL`) ใน `computePartyEventBonusesV260`
   - **แก้สูตรเลือกตั้ง (`computePartyRawSupportForElectionV260` `L33102–33126`):** เพิ่มน้ำหนัก `incumbencyEffect` จาก `0.05` เป็น **`0.28`** และเพิ่มเทอม `warAndMiseryPenalty` สำหรับพรรครัฐบาล (`RULING`/`COALITION_PARTNER`):
     `warAndMiseryPenalty = Math.max(0, (inflationPct - 6) * 0.45) + (inDebtCrisis ? 10 : 0) + Math.max(0, (warEx - 25) * 0.25) + (lostCities / totalCities) * 28`
     โดยโอนแรงเหวี่ยง 65% ของ Penalty นี้ไปบวกให้พรรคฝ่ายค้าน (`OPPOSITION`) และอัปเดต `runPartyMonthlyCycleV260` ให้ครบทั้ง **60 รัฐทุกเดือน** (ยกเลิก `batchSize = 18`)
   - **แก้ Schema กฎหมาย & ปฏิกรรมสงคราม (`#18`):** แก้ `computeStateNeedsV270` (`L37729`) จาก `leg.enacted` เป็น `leg.enactedLaws`, แก้ `enactLegislationV230` (`L20242`) จาก `oilGas` เป็น `oil`, แก้ parameter signature ของ `resolveBehindTheScenesSponsorV230` (`L36330, 40530`) ให้ส่ง `(world, st, bill)` ตรงกันทุกจุดและบันทึก `actionLedgerV270` ด้วย `bill.proposerNpcId` จริง, และอัปเดต `r.lastPaidTick = world.tick` พร้อมเชื่อมค่าปฏิกรรมเข้าสู่หนี้/ความกดดันเศรษฐกิจ/พรรคชาตินิยมใน `runReparationsAndTribute` (`L7043`)

### ห่วงโซ่ที่ 2 (Chain 2): Sanctions & Embargoes ➔ Real Export/Tax Block + Bond Stress ➔ `annualDebtServiceB` Deduction ➔ Sovereign Default ➔ FX Crash ➔ Unrest/Coup

**ครอบคลุม `OV_07` ข้อต่อ `#11`, `#12`, `#13`, `#14`, `#15`, `#16`**

1. **ปิดเครื่องพิมพ์ทุนสำรอง FX ใน `dump_bonds` (แก้ `#11` INVERTED — `R2W4-02-01`):**
   - ใน `executeCurrencyWarfareOpV210` (`L13478–13480`): ลบ fallback เสกพันธบัตรลม `|| Math.min(35, ...)` ออกทันที หาก `!(debtB.foreignCreditors?.[actorStateId] > 0)` ให้คืน `{ ok: false, reason: 'NO_BONDS_HELD' }`
   - เปลี่ยนตรรกะการขายพันธบัตรให้เป็น **Fire-Sale Liquidity Conversion**: หัก `debtB.foreignCreditors[actorStateId] = 0` และ *หัก* `cbA.fxReservesB = rnd1(Math.max(0, cbA.fxReservesB - heldB * 0.12))` (ขาดทุนจากส่วนลดราคาขาย 12% ไม่ใช่บวกซ้ำเข้า `fxReservesB`) พร้อมจำกัดเพดาน `foreignCreditors` ตั้งต้นใน `ensureGlobalFinanceAndCurrencyV210` (`L13326`) ไม่ให้เกิน `35%` ของ `fxReservesB` ของประเทศเจ้าหนี้
2. **หักดอกเบี้ยหนี้จริง + วงจร Sovereign Default + ปิด 3 ช่องโหว่เสกเงิน (แก้ `#12` BROKEN — `W4-02-01`, `R2W4-01-03`, `R2W4-02-05`):**
   - **หัก `annualDebtServiceB` จริง:** ใน `runGlobalFinanceAndCurrencyCycleV210` (`L13563`, `Phase 3` ทุก 30 วัน) คำนวณ `monthlySvcB = rnd2((debt.annualDebtServiceB / 12) * ECON_FLOW_SCALE)` แล้วหักออกจาก `st.treasuryB`:
     - หาก `st.treasuryB >= monthlySvcB`: หักจากคลังปกติ
     - หาก `st.treasuryB < monthlySvcB`: หักส่วนที่เหลือจนคลังเป็น `0`, ทบส่วนขาด (`shortfallB`) เข้า `debt.totalDebtB`, เพิ่ม `debt.bondYieldPct += clamp(shortfallB / Math.max(20, st.gdpB) * 18, 0.3, 2.5)`, และเพิ่มตัวนับ `debt.missedPaymentsCount++`
   - **ปลุกธง `inDebtCrisis` และยิง `finance.debt_default`:** ใน `recomputeCreditRatingV210` ตั้ง `debt.inDebtCrisis = true` อัตโนมัติเมื่อ `creditRating === 'CCC' || creditRating === 'SD' || (debtToGdpPct >= 140 && bondYieldPct >= 8.0)` (และปลดออกด้วย Hysteresis เฉพาะเมื่อ `debtToGdpPct < 120 && bondYieldPct < 6.5 && missedPaymentsCount === 0`) เมื่อ `missedPaymentsCount >= 2` หรือ `creditRating === 'SD' && fxReservesB < 10` ให้ยิง `finance.debt_default` ซึ่งจะกด `gdpB *= 0.96`, `approval -= 8`, `stability -= 7`, เพิ่ม `city.unrest += 10`, และส่งต่อ Haircut สู่เจ้าหนี้
   - **ปิด 3 ช่องโหว่ใน `setCentralBankPolicyV210` และ `executeCurrencyWarfareOpV210`:**
     - `issue_sovereign_bonds` (`L13417`): ปฏิเสธเมื่อ `debt.creditRating === 'SD' || debt.bondYieldPct >= 25` (Market Lockout)
     - `devalue_currency` (`L13393`): ปฏิเสธเมื่อ `cb.exchangeRateIndex <= 30` และสเกลโบนัสส่งออกตามสัดส่วนการอ่อนค่าจริง (ลดเหลือ 0 เมื่อ `inflationPct > 15`)
     - `debt_bailout_package` (`L13512`): บังคับ `A.treasuryB >= bailoutB * 0.5` ก่อนอนุมัติ, หัก `A.treasuryB` จริงตามจำนวน, และห้ามล้าง `inDebtCrisis = false` หาก `debtToGdpPct >= 130`
3. **ยุบ Dual-Engine บริษัท + ตัดภาษีส่งออกใต้ Embargo + เปิด Capital Flight ทุก 60 รัฐ (แก้ `#13` INVERTED — `R2W4-02-02`, `R2W4-02-03`):**
   - **Single Writer สำหรับบริษัท:** ลบบรรทัด `9609–9612` (`Math.max(5, ...)` และโอนภาษีส่งออก) ออกจาก `runEconomicSupplyNetworkCycle` ให้ `runMonthlyEntrepreneurAndLifecycleV270` เป็นผู้เขียน `capitalB` และ `exportRevenueB` เพียงผู้เดียว โดยคูณ `exportRevenueB` ด้วย `(1 - Math.min(0.85, sanctionPain / 110))` และถ่วงน้ำหนัก `sanctionDrag` ตาม `m.level` (ตัด `demandPull` ของบริษัทส่งออกเมื่อถูก Embargo Level 4–5)
   - **Bankruptcy Macro Hit:** ใน `bankruptCompanyV270` (`L38891`) หัก `st.gdpB -= rnd1(comp.capitalB * 0.35)`, เพิ่ม `pp.economicPressure += clamp(comp.capitalB * 0.4, 2, 12)` และ `city.unrest += 4`
   - **Universal Corporate Relocation & Capital Flight:** ลบตัวกรองระบอบเผด็จการที่ `L39224–39229` เปิดให้บริษัทในทุก 60 รัฐ (Democracy, Oligarchy, Monarchy, Authoritarian) ย้ายฐานออกได้เมื่อ `sanctionPain >= 40 || inDebtCrisis || currencyStability < 35` โดยหัก `st.gdpB` และ `cb.fxReservesB` ตามสัดส่วน `comp.capitalB` (เว้นแต่รัฐเปิด `CAPITAL_CONTROLS`)
4. **เชื่อม Contagion สู่คู่ค้า เจ้าหนี้พันธบัตร และซิงก์ `exchangeRateVsUSD` (แก้ `#14` BROKEN — `W4-02-04`, `R2W4-02-04`, `R2W4-02-07`):**
   - ใน `runTradeWarMonthlyCycleV230` (`L18594`): อัปเดต `cb.exchangeRateVsUSD = +(cb.baselineRateVsUSD * (100 / Math.max(15, cb.exchangeRateIndex))).toFixed(2)` ทุกครั้ง, สเกลเพดานเงินเฟ้อ/Bond Yield ตามจำนวนคู่กรณีคว่ำบาตร (`maxInfAdd = Math.min(24, imposers * 4.5)`), และหัก `fxReservesB` รายเดือนสำหรับ Level 4–5
   - **Trade & Creditor Contagion Subscriber (`finance.sanction_imposed` / `finance.debt_default`):** ส่งแรงกระแทกสู่ `partner` ใน `tgt.tradePartners` ตามน้ำหนัก `exp = getTradeExposureV230(world, partner, tgt)` ลด `partner.supplyChainHealthPct`, ลด `partner.gdpB` เล็กน้อย, และเพิ่ม `partner.cb.inflationPct` เมื่อ `tgt` โดนมาตรการ Level `>= 3` หรือติด `SD`; เมื่อเกิด `finance.debt_default` หัก `creditor.cb.fxReservesB -= heldB * 0.35` และเพิ่ม `creditor.sovereignDebt.bondYieldPct += 0.4`
   - **Per-State Central Bank Autonomy (`R2W4-02-07`):** แทนที่ลอตเตอรี่ 1 รัฐ/เดือนใน `L13575` ด้วยการประเมินรายรัฐครบทั้ง 60 รัฐ (Cooldown 30–60 วัน/รัฐ) พร้อมเปิดใช้ทั้ง 7 นโยบายการเงินของ AI (`hike_rate`, `cut_rate`, `defend_currency`, `impose_capital_controls`, `shift_reserves_to_gold_brics`, `devalue_currency`, `issue_sovereign_bonds`) และเพิ่ม Post-War Disinflation เมื่ออุปทานฟื้นตัว (`R2W4-01-06`)
5. **เชื่อม Macro Crisis ➔ `economicPressure` ➔ Unrest ➔ แก้ Coup Sign Inversion (แก้ `#15` BROKEN, `#16` INVERTED — `W4-02-02`, `W4-02-03`, `W4-02-05`, `R2W4-02-06`):**
   - **สูตรใหม่ของ `pp.economicPressure` (`L9450`):** รวม `Math.max(0, (cb.inflationPct - 4) * 1.4) + (100 - cb.currencyStability) * 0.35 + (debt.inDebtCrisis ? 18 : 0) + (st.sanctionedBy.length * 4)` และส่งผลลด `st.militaryLoyalty`, เพิ่ม `strikeLevel`, และเพิ่ม `defectionRiskV240`
   - **หยุด Auto-Heal กลางวิกฤต:** ใน `runEconomyCycle` (`L7698–7701`) ห้ามบวก `stability`/`approval` อัตโนมัติเมื่อ `debt.inDebtCrisis || pp.economicPressure > 50 || cb.inflationPct > 12`
   - **แก้ Coup Dead-Zone & Sign Inversion:** ใน `evaluatePoliticalCrisesV200` (`L11296`) ให้ `mass_protest` เพิ่ม `capCity.unrest += 12` และ `strikeLevel += 1`, ให้ `evaluatePoliticalCrisesV200` ประมวลผลรัฐวิกฤตแบบ Batch (สูงสุด 8 รัฐ/รอบ แทน 1 รัฐ/25 วัน), ขยาย `runCoupWatch` ให้ตรวจ `militaryLoyalty < 45 && (pp.economicPressure > 65 || inDebtCrisis)`, และใน **`triggerMilitaryCoup` (`L3611–3612`, `L3625`) เปลี่ยนพื้นจาก `Math.max(45/42/40, ...)` เป็น `Math.max(5, ...)`** พร้อมเพิ่ม `capCity.unrest += 15` และลด `cb.currencyStability -= 10`
   - **แก้ Random Regime Change (`R2W4-02-06`):** ใน `runLegislationAndPolicyCycleV230` (`L20601`) ผูก `triggerRegimeChangeStruggleV230` กับวิกฤตจริง (`inDebtCrisis || pp.economicPressure > 65 || stability < 40`) และกรองสปอนเซอร์จาก `militaryPower > 4000 && rel.score < 45` แทนการเช็กแค่ `gdpB > 1500`

### ห่วงโซ่ที่ 3 (Chain 3): NPC Death / Scandal / Exile ➔ Clean Constitutional Succession + Wired Dynasty Share Inheritance

**ครอบคลุม `OV_07` ข้อต่อ `#17`, `#19`, `#20`, `#21` และเสริม `#23` (WEAK)**

1. **อุดช่องโหว่ GC และ Unassign ครบทุกหมวก (แก้ `#20` BROKEN — `W4-03-01`, `W4-03-02`, `W4-03-03`, `W4-03-05`, `W4-03-06`):**
   - **แก้ `protectedIds` ใน GC (`L40223` & `capStateAliveNpcsV250` `L24954`):** แก้ `h?.headId` เป็น **`h?.headOfHouseId`**, เพิ่ม `p?.deputyId`, `c?.cfoId`, `c?.ctoId`, ผู้ถือหุ้นใน `ownersV270`, จำเลยใน `scandalV240.active`, และเป้าหมายใน `assassinationV240.plots` เข้า `protectedIds`
   - **Unified `npc.*` Exit Pipeline:** ทุกเหตุการณ์ `npc.died`, `npc.retired`, `npc.imprisoned`, `npc.defected`, `npc.exiled`, `npc.dismissed` ต้องเรียก `retireOrTransferNpcReferences` ที่ล้างทุกตำแหน่ง (`st.positions`, `city.governorId`, `camp.commanderId`, `carrier.commanderId`, `comp.ceoId`/`cfoId`/`ctoId`, `party.leaderId`/`deputyId`, `house.headOfHouseId`, `faction.leaderNpcId`) และยิงสัญญาณต่อให้ระบบสืบทอด
   - **ป้องกัน Duplicate Officeholders & Self-Reelection:** ใน `selectBestCandidateForRole` (`L9082`) และ `fillInstitutionalVacancies` (`L2655`) เพิ่มพารามิเตอร์ `excludeIds` (กัน `npc.id` ในโหมด `'dismissed'` ตาม `W4-05-02`) และกรองผู้ที่ถือตำแหน่งระดับสูง/ผู้ว่า/CEO อยู่แล้วออกก่อน; หากจำเป็นต้องดึงคนมีตำแหน่งมาเลื่อนขั้นต้องเรียก `unassignNPCFromPosts` ของตำแหน่งเก่าแล้วเติมตำแหน่งเก่านั้นทันที; ใน `runAnnualGenerationalAndCareerCycle` (`L2529`) ให้เรียก `handleNPCSuccession` สำหรับผู้ดำรงตำแหน่งทั้งหมดใน `st.positions` ไม่ใช่แค่ 5 ตำแหน่งแรก
   - **กันผู้แปรพักตร์/นักโทษข้ามประเทศ:** เพิ่มเงื่อนไข `n.alive && !n.retired && n.stateId === st.id && !n.defection && !((n.imprisonedUntilTick || 0) > world.tick)` ใน `runPartyWeeklyCycleV260` (`L35484`), `syncPartySystemForStateV260` (`L31400`), `ensureCompanyCeoAliveV270` (`L38713`), `ensureStateFactions` (`L11124`), และ `computeOrderedSuccessionHeirsV250` (`L25370`)
2. **ซ่อมการสืบทอดอำนาจตามรัฐธรรมนูญ พรรค ราชวงศ์ และผู้นำพลัดถิ่น (แก้ `#17`, `#20` BROKEN — `R2W4-03-02`, `R2W4-03-03`, `R2W4-03-04`, `W4-03-04`, `W4-03-07`, `W4-03-08`, `R2W4-10-02`):**
   - **ไม่ปลดประธานาธิบดีใน 24 รัฐระบบรัฐสภา (`R2W4-03-02`):** ใน `resolveLeadershipContestV260` (`L32874`) ลบ `execType === 'PARLIAMENTARY' ||` ออก เหลือเฉพาะ `st.regimeCategory !== 'Constitutional_Monarchy' && st.positions.HEAD_OF_STATE === oldLeaderId` และกรองผู้สมัครไม่ให้นักโทษ/ผู้แปรพักตร์ลงแข่งหรือชนะ; ยุบ Wrapper `holdParliamentSession` V260 ที่ทำ Rollback ไม่ครบจนสร้าง Dual HOS และแก้ `runNoConfidenceV260` (`L33770`) ให้คำนวณ `coal.stability` จาก `st.stability`/`approval`/`economicPressure`/`warEx` แทนการเขียนทับกลับเป็น `89`
   - **ไม่ชิงตัวจักรพรรดิต่างชาติ & ไม่ให้คนตายชนะโหวต (`R2W4-03-03`):** ใน `stepSuccessionCrisesV250` (`L25691`) กรอง `cr.claimants` เฉพาะคนที่มีชีวิต/ไม่ติดคุก/ไม่เกษียณ ก่อนจัดอันดับคะแนน, ก่อนแต่งตั้ง `winnerNpc` (เช่น `FOREIGN_CONSORT` หรือ `MILITARY_STRONGMAN`) ต้องเรียก `handleNPCSuccession` ปลดตำแหน่งเดิมในรัฐต้นทาง/กองทัพก่อน, และปลด `cr.regentId` ออกจาก `HEAD_OF_STATE` เมื่อวิกฤตจบ
   - **แก้ `createPoliticalExile` & `restorePoliticalExile` (`R2W4-03-04`):** แยก `kind: 'DYNASTIC_CLAIMANT'` ออกจากรัฐประหารเพื่อไม่ปั๊ม `world.yearStats.coups++`, เรียก `unassignNPCFromPosts` + ย้าย `stateId = host.id` ใน `createPoliticalExile` (`L6862`), และใน `restorePoliticalExile` (`L6888`) ต้องเช็ก `if (!leader || !leader.alive)` **ก่อน** สั่ง `retireNPC` ปลดประมุขปัจจุบัน (หากผู้นำพลัดถิ่นตายแล้วให้เลือกทายาทหรือยุติ `politicalExile` ห้ามทิ้ง `HEAD_OF_STATE = null`)
   - **แก้ Career Ladder / Mid-Life / Scandal / Summit:** แก้ `foundPartyV260` argument order ใน `executeMidLifeSwitchV270` (`L40007`), เรียก `handleNPCSuccession` ใน `POLITICIAN_TO_FOUNDER`, ปิดคดีใน `runScandalCycleV240` เมื่อจำเลยตาย/แปรพักตร์, เพิ่ม `pNpc.id` เข้า `imprisonedNpcIds` ใน `resolveAssassinationV240` (`L24213`) พร้อมปลด `retired = false` เมื่อพ้นโทษ, และรีเฟรช `summitV230.negotiators` เมื่อทูตตาย/แปรพักตร์
3. **ซ่อมสายเลือด `youthV270`, มรดกตระกูล และต่อสาย `WEB_LINKS_V270` ทั้ง 12 สาย (แก้ `#19` DEAD-WIRED, `#21` BROKEN, `#23` WEAK — `R2W4-03-01`, `R2W4-03-05`, `R2W4-03-06`, `R2W4-03-07`, `W4-09-01`):**
   - **Canonical `kinV250` ใน `convertYouthToNpcV270` (`L39794`):** เขียนฟิลด์ระดับบน `fatherId: youth.parentIds?.[0] || null`, `siblingIds: []`, เพิ่มรายการบุตรเข้า `parentNpc.kinV250.children`, เรียก `assignHeirPartyInheritanceV260`, และหากตระกูลเคยตั้ง `extinct = true` ให้ฟื้น `h.extinct = false; h.headOfHouseId = newNpc.id`
   - **ปกป้องตระกูลที่มีเยาวชน & กองทุนมรดกรอโต:** ใน `syncHousesWithDynastiesV250` (`L24920`) ห้ามลบตระกูลหากยังมีเยาวชนใน `world.youthV270` สังกัด `houseId` นั้น (เก็บมรดกบิดาใน `youth.escrowWealthM` แทนการทำลายเข้า `dissolvedWealthM`) และเมื่อตระกูลสูญสิ้นจริงให้ล้าง `houseId` จาก `party.patronHouseIds`, `hB.feuds`, และอัปเดต `world.dynasties`
   - **ต่อสาย `applyLinkDynastyYouthShareInheritanceV270` และ `WEB_LINKS_V270` ทั้ง 12 สายเข้า `WorldEventBus`:**
     - `npc.died` ➔ เรียก `applyLinkDynastyYouthShareInheritanceV270` ทันที (และควบรวม `sharePct` หาก `heirId` ถือหุ้นอยู่แล้ว เพื่อไม่สร้าง Duplicate Owner Rows; อัปเดต `comp.ownerNpcId`; หากตระกูลสูญสิ้นโอนเข้า `comp.ceoId` หรือ `PUBLIC_FLOAT`)
     - `npc.promoted` / รอบรายเดือน `Phase 5` ➔ เรียก `applyLinkScandalFounderConflictV270` และลิงก์ `WEB_LINKS_V270` ที่เหลือทั้งหมด พร้อมแก้ `applyLinkRivalExecutivePoachingV270` (`L40508`) ให้ล้างตำแหน่งเก่าจากบริษัทคู่แข่ง
   - **แก้ Power Network 2.0 & Blood Feud (`#23`):** ใน `recalculateNPCPowerModel` (`L10498`) ข้ามความสัมพันธ์ที่ `!other || !other.alive || other.retired`; ใน `applyLinkFeudPartyV260` (`L34170`) แก้ `f.otherHouseId` เป็น `f.houseId`; และเมื่อ `npc.died` (จากการลอบสังหาร) หรือ `triggerBloodFeudV250` ทำงาน ให้กระจายความสัมพันธ์ `enemy` (`strength: -70`) และลด `loyalty` ให้ญาติและพันธมิตรใกล้ชิดของเหยื่อทันที

### ห่วงโซ่ที่ 4 (Chain 4): Separatism / Referendum / Unification ➔ Clean Border/Capital/Army/War Transfer

**ครอบคลุม `OV_07` ข้อต่อ `#1`, `#27`, `#28`**

1. **แยก `city.geoGroupId` ออกจาก `city.originalOwnerId` และซ่อม Voronoi Map Cache (แก้ `#1` BROKEN — `W4-04-03`, `W1-08-07`):**
   - กำหนดฟิลด์ถาวร `c.geoGroupId` (immutable) ตอนสร้างโลกสำหรับ `mapGeo.groupLand` ใน `src/ui.js:521` (`cityGroupOf(c)` อ่าน `c.geoGroupId || c.originalOwnerId || c.stateId`) และเพิ่ม `c.originalOwnerId` + `c.stateId` ลงใน cache key ของ `buildTerritory` (`src/ui.js:640`) เพื่อไม่ให้เมืองที่ `assimilation >= 100` หรือเมืองของ `ST_*` หายไปจากแผนที่
   - ใน `endWarPeace` ล้างธง `isOccupied` ให้ถูกต้องตามเงื่อนไขการคืน/ยกดินแดนในสนธิสัญญา
2. **ซ่อมการเกิดรัฐเอกราชใหม่ (`ST_*`) และประชามติ (แก้ `#27` INVERTED — `R2W4-04-01`, `R2W4-04-04`, `R2W4-04-07..09`, `W4-04-05`, `W4-04-06`, `W4-04-08`):**
   - **แก้เมืองร่วมก่อตั้งติด `isOccupied` 359 วัน (`R2W4-04-01`):** ใน `executeClusterIndependenceV250` (`L27504–27524`) สำหรับ *ทุกเมือง* ใน `clusterCities` ให้ตั้ง `c.stateId = newState.id; c.currentOwnerId = newState.id; c.originalOwnerId = newState.id; c.assimilation = 100; c.isOccupied = false;` ก่อนเรียก `syncCityIndex(world)`
   - **โอนบริษัท, ผู้ว่าฯ, เมืองหลวงรัฐแม่ และโครงสร้างครบที่ T+0:**
     - โอน `world.companies` ที่มี `clusterCityIdSet.has(co.cityId)` ให้ `newState.id` (หรือย้าย HQ กลับรัฐแม่หากเป็นรัฐวิสาหกิจภักดี) เพื่อไม่ให้ `co.stateId !== city.stateId` จนล้มละลาย (`R2W4-04-04`)
     - เรียก `relocateCapital(world, parentState)` หากเมืองหลวงรัฐแม่ถูกแยกตัว และหากรัฐแม่เหลือ `0` เมืองให้เข้า `handleTotalConquest` ทันที (`W4-04-06`)
     - ใน `triggerNPCFoundNewState` (`L3456`): เปลี่ยน ID เป็น `'ST_' + (++world.nextId)` (ตัด `% 1000`), สร้าง NPC ตั้งต้นอย่างน้อย `12–15` คนแยกสายบริหาร/ธนาคารกลาง/ฝ่ายค้าน/ผู้ว่าเมืองทุกเมือง (`R2W4-04-08`), ห้ามแต่งตั้ง `FINANCE_MINISTER` เป็น `CENTRAL_BANK_GOVERNOR` (`L13274`) หรือรัฐมนตรีเป็น `OPPOSITION_LEADER` (`L31362`), เรียก `ensureStateParliamentAndStrategicStatus`, `ensurePartiesV260`, `ensureDeepMaritimeAirAndResearchGraphV150` (สร้าง `navies`/`airForces`/`ships` หากมีเมืองท่า), และแก้ fallback `tradePartners` (`L8410`) จาก `'EU'` เป็นคู่ค้าภูมิภาคที่มีชีวิตจริงแบบสองทาง (`R2W4-04-07`)
     - ผ่อนปรน Hard-Block แยกตัวรุ่นที่ 2 (`L7266`) ให้บล็อกเฉพาะ `ST_*` ที่อายุ `< 180 วัน` หรือมีเพียง 1 เมือง (`R2W4-04-09`)
     - ใน `stepActiveReferendumsV250` (`L28549`) บังคับ Quorum `turnoutPct >= 40` สำหรับ `CONTESTED`/`ILLEGAL` (`>= 50` สำหรับ `INDEPENDENCE`) และแก้กิ่ง `else` ใน `applyReferendumAftermathV250` (`L28301`) ให้ลด `rulingSeats` เมื่อฝ่ายค้านชนะ (`W4-04-08`)
3. **ซ่อมการรวมชาติและยุบรัฐผ่าน `retireOrTransferStateGraph` (แก้ `#28` BROKEN — `W4-04-01`, `W4-04-02`, `W4-04-04`, `W4-04-07`, `R2W4-04-02`, `R2W4-04-03`, `R2W4-04-05`, `R2W4-04-06`, `R2W4-04-09`):**
   - **สงครามไม่หายวับ (`R2W4-04-02`):** ใน `executeStateUnification` (`L4531`) ห้าม `.filter()` ลบสงครามดื้อๆ — หาก `stB` ทำสงครามกับ `stC` และ `stA` ไม่ได้เป็นพันธมิตรกับ `stC` ให้โอนสงคราม (`stB ➔ stA`) พร้อมโอน `theaterCommands`, `battles`, `fieldArmies`, `spyNetworks`, `intelligenceOps`; หาก `stA` เป็นพันธมิตรกับ `stC` ให้ปิดสงครามผ่าน `endWarPeace` อย่างเป็นทางการ
   - **รวมหนี้และเจ้าหนี้ 100% (`W4-04-01`, `R2W4-04-03`):** บวก `stB.sovereignDebt.totalDebtB` เข้า `stA.sovereignDebt.totalDebtB`, โอนยอด `foreignCreditors[stB.id]` ในทุกรัฐไปรวมใน `foreignCreditors[stA.id]`, แล้วคำนวณ `debtToGdpPct` + `recomputeCreditRatingV210(stA)` ใหม่
   - **Normalize ที่นั่งและคะแนนเสียงพรรค (`W4-04-02`):** ถ่วงน้ำหนัก `voteShare` และ `seats` ของพรรครวมตามสัดส่วน GDP/ประชากรของ `stA` vs `stB` แล้วปรับให้ `sum(voteShare) === 100` และ `sum(seats) === stA.parliament.totalSeats`
   - **กวาดล้าง State Graph ทั้งหมด (Zero Dangling Refs):**
     - ลบ/โอน `tradeWarV230.measures` (และใน `runTradeWarLightCycleV230` `L18539` เช็ก `!world.states[m.imposerId] || !world.states[m.targetId]` เพื่อไม่ให้รัฐตายยัดชื่อกลับเข้า `sanctionedBy`), ลบ/โอน `sanctionedBy`, `tradePartners`, `rivalries`, `armsContracts`, `truceUntil`, `vassalOf`
     - ใน `world.alliances`: ลบ `deadId` จาก `members` และ `delete memberStatesData[deadId]`, โอน `leaderId`/`coLeaderId`, ยุบพันธมิตรที่ `targetHegemonId === deadId`; โอน/ยุติ `world.summitV230.treaties`
     - โอน `world.youthV270` (`y.stateId = successorId` และเพิ่ม Guard ใน `runAnnualLifePathAndYouthCycleV270` `L40149` ลบเยาวชนที่รัฐไม่มีอยู่จริงเพื่อกันเยาวชนซอมบี้ `R2W4-04-06`)
     - โอน/ล้าง `armies`, `militaryUnits`, `ships`, `navies`, `airForces`, `carriers` (รวมถึงใน `handleTotalConquest` `W4-04-04`), `researchInstitutes`, `dynasties`, `kinV250.houses`/`marriages`, `partyV260.coalitions`, `legislationV230`, `refugeeV230.flows`, `epidemics`, `cities.currentOwnerId`/`originalOwnerId`, และ `delete world._summaryCache[deadId]`, `delete world.powerNetworks[deadId]`, `delete world._oppV240[deadId]`

### ห่วงโซ่ที่ 5 (Chain 5): Disasters & Wars ➔ Conserved IDP/Refugee Flows ➔ Host City Economy/Politics ➔ Post-Crisis Recovery

**ครอบคลุม `OV_07` ข้อต่อ `#10`, `#24`, `#25`, `#26`**

1. **กฎอนุรักษ์ประชากร 100% และการเลือกปลายทางสมจริง (แก้ `#10` BROKEN — `W4-01-04`, `R2W4-01-08`, `R2W2-08-01`, `R2W2-08-05`):**
   - **ยกเลิก Force Frontline เมืองหลวง (`W4-01-04`):** ลบบรรทัด `19172–19176` ใน `runMigrationCycleV230` ที่บังคับ `myCities[0].isFrontline = true` เพียงเพราะ `wars.length > 0`; ให้ `city.isFrontline = true` เกิดขึ้นเฉพาะเมื่อมีสมรภูมิรบในเมือง/รัศมีแนวรบ, กองทัพศัตรูเข้าใกล้, หรือถูกโจมตีทางอากาศจริง
   - **Population Conservation Law:**
     - ทุกคลื่นผู้ลี้ภัย (ทั้ง `WAR`, `DISASTER`, `COLLAPSE`) ต้องหัก `popM` จากเมืองที่ประสบภัยจริง (`affectedCity.popM -= actualDisp`, ไม่ใช่ฮาร์ดโค้ด `cities[0]` หรือเสกจากอากาศ) และบันทึก `flow.originCityId` + `returnablePopM`
     - **IDP Return Loop (`R2W4-01-08`):** เพิ่มขั้นตอนคืนถิ่นสำหรับ `st.migrationV230.displacedInternalM` (55% ที่หนีภายในประเทศ) ใน `runMigrationCycleV230`: เมื่อ `origAtPeace && citySafe` ให้ทยอยคืนประชากร `6%/เดือน` กลับเข้า `city.popM` พร้อมหัก `displacedInternalM` ลงในจำนวนเท่ากัน
   - **กรองประเทศศัตรูออกจากปลายทางผู้ลี้ภัย:** ใน `pickDestinationHostsForRefugeesV230` (`L19015`) ห้ามเลือกประเทศที่ `rel.status === 'War'` กับประเทศต้นทางเป็นประเทศเจ้าภาพ
2. **ซ่อมสัญญาณภัยพิบัติ ➔ Needs V2.7.0, เงินช่วยเหลือ, วัคซีน และความพร้อมรบ (แก้ `#24`, `#25` BROKEN — `R2W2-08-02..07`, `W2-08-07`):**
   - **แก้ Schema Drift ใน `computeStateNeedsV270` (`L37744–37862`):** เปลี่ยน `d.type` เป็น `d.typeId`, เปลี่ยน `mig.internallyDisplacedM` เป็น `mig.displacedInternalM`, เปลี่ยน `sr.food` เป็น `sr.foodGrain`, และผูก `society.disaster_started` ➔ `applyLinkSanctionWarDisasterNeedsV270` (พร้อมเชื่อมงบ `RECONSTRUCTION` หลังสงคราม/ภัยพิบัติเข้ากับพันธบัตรฟื้นฟู `sovereignDebt` ตาม `R2W4-01-06`)
   - **แก้ Disaster Aid, Vaccine & Readiness:**
     - ใน `evaluateDisasterInternationalAidV240` (`L21614`): เมื่อ `isLoan === true` ต้องบวกยอดเงินกู้เข้า `victim.treasuryB` จริง (แก้ `$0` transfer), ห้ามรัฐที่ทำสงครามกันส่งเงินช่วยกัน, และสุ่ม/คัดเลือกผู้บริจาคจากรัฐที่สัมพันธ์ดีและมีงบเกินดุลทั่วโลกแทนการล็อก 6 รัฐแรก (`TH, US, CN, JP, RU, IN`)
     - ใน `stepEpidemicsV240` (`L22021`): ปรับอัตราความคืบหน้าวัคซีนให้สะสมถึง `100%` ได้จริงภายใน 180–360 วันตามงบวิจัย เพื่อให้ Vaccine Diplomacy ทำงานได้ และคืนค่า `city.commerce` เมื่อโรคระบาดยุติ
     - ใน `runMilitaryReadinessAndBaseLogisticsCycle` (`L24454`): เปลี่ยนการหักความพร้อมรบช่วง `RELIEF` จากการหักสะสมถาวรเป็นตัวปรับชั่วคราว (`reliefReadinessPenalty`) ที่ปลดออกเมื่อภัยพิบัติจบ
3. **แก้ Infinite GDP Printer ของผู้ลี้ภัย และเชื่อมแรงเสียดทานการเมืองเจ้าภาพ (แก้ `#26` INVERTED — `W4-01-05`, `W2-08-02`, `R2W2-08-08`, `R2W4-10-04`):**
   - **ยกเลิก Compounding GDP Printer (`L19367, 19384`):** แทนการบวก `gdpGainB` ทบต้นเข้า `st.gdpB` ถาวรทุกเดือน ให้คำนวณเป็น **Flow Modifier รายเดือนบน `st.gdpB`** โดยคิดสุทธิระหว่างต้นทุนรองรับระยะสั้น (`-hostingCostB`) กับผลผลิตแรงงานหลังปรับตัว (`+integratedLaborFlowB` เฉพาะเมื่อผู้ลี้ภัยอยู่นานเกิน 180 วันและ `integrationPct > 50`) และหักออกเมื่อผู้ลี้ภัยกลับบ้าน
   - **เชื่อมการเมืองเจ้าภาพผ่าน Event Bus (`society.refugee_influx`):**
     - ปรับสูตร `xenophobia` และ `fatigue` ให้ตอบสนองต่อ `influxRate` และ `strandedM` ต่อประชากรเจ้าภาพ
     - ลดเกณฑ์เริ่มมีผลทางการเมืองใน `computePartyEventBonusesV260` จาก `xeno > 45` เป็น **`xeno > 25 || fatigue > 15`**, เชื่อม `fatigue`/`xenophobia` หัก `st.approval`/`st.stability` และเพิ่ม `publicUnrest`
     - **ยกเลิก Wrapper ตรวจ `chronicle.length - preChronLen` (`L36898`):** ให้ `partyV260` สมัครรับ Event `society.refugee_influx` โดยตรง (ไม่พึ่งขนาดอาร์เรย์ `chronicle` ที่ตัน 480) และลบโค้ด Legacy ที่ไปเขียน `st.parliament.oppositionSeats` ด้วยชื่อพรรคปลอม `ANTI_IMMIGRATION_PARTIES_V230`

### ห่วงโซ่ที่ 6 (Chain 6): God-Sandbox Edits ➔ AI Threat Perception ➔ Counter-Coalitions, Arms Races & Sanctions

**ครอบคลุม `OV_07` ข้อต่อ `#30a` (BROKEN) และเสริม `#29` (WEAK)**

1. **Reactive AI Threat Perception ต่อหัวรบนิวเคลียร์และการสะสมกำลัง (แก้ `#30a` & `#29` — `R2W4-05-01`, `W1-10-01..09`):**
   - **คำนวณนิวเคลียร์และ Arms Buildup ใน Threat AI:** ใน `calculateStateCombatPotential` (`L3677`) แยก `conventionalPower` กับ `nuclearDeterrenceScore = Math.round(Math.log2(warheads + 1) * 450)` และใน `calculateStateThreatPerceptionsV210` (`L14131`) เพิ่ม:
     - `nuclearThreatBonus = Math.min(35, Math.round(Math.log2((other.nuclear?.warheads || 0) + 1) * 4.5))` (คูณ `1.4` หาก `other` ไม่ใช่พันธมิตรและไม่ได้เป็นรัฐ NPT ดั้งเดิม)
     - `rapidBuildupBonus = Math.min(20, Math.max(0, (other.powerDelta180dPct - 25) * 0.4))`
   - **Stateful Nuclear Proliferation Detector:** เพิ่มตัวตรวจใน `Phase 7` (และเมื่อรับ Event `sandbox.nuclear_edited`): หากรัฐนอกกลุ่ม NPT มี `warheads > 0` ให้เพื่อนบ้านและมหาอำนาจที่ไม่ใช่พันธมิตรประเมินลดความสัมพันธ์, ยิง `finance.sanction_imposed` (ลงทั้ง `st.sanctionedBy` และ `tradeWarV230`), และยกระดับ `defcon` จริง (ผูก `defcon <= 2` เข้ากับความพร้อมรบและโอกาสระดมพล)
   - **ปลดล็อกเงื่อนไข Counter-Coalition (`L14640`, `L14817`):** ใน `formTargetedResistanceCoalitionV210` ยกเลิกตัวกรอง `s.gdpB < target.gdpB * 0.85` ที่กันเพื่อนบ้านที่รวยกว่า `IQ` ออก และอนุญาตให้ก่อตั้ง Counter-Coalition เมื่อ `threatPerception >= 65 || warheads >= 50 || rapidBuildupBonus >= 15`
2. **แก้ Regime-Flip Cascade, Intra-Alliance War และ Capital Transfer Integrity (แก้ `#30a` — `R2W4-05-02..05`, `W4-05-07`, `W4-05-08`):**
   - **แก้บั๊กสะกดคำพันธมิตร (`R2W4-05-02`):** แก้ regex ใน `ensureLivingAlliancesAndResistanceV210` (`L14419`) เป็น `/Defen[cs]e|Military|NATO|GCC/i` และใน `evaluateAllyIntervention` (`L11786`) ให้เช็กทั้ง `/Defen[cs]e/i` และ `al.category === 'MILITARY_DEFENSE'`; ใน `src/ui.js:4639` และ `src/engine.js:7612` กำหนด `type: 'Collective Defense'`, `category: 'MILITARY_DEFENSE'`, `playerEdited: true`
   - **Regime-Flip Cascade (`R2W4-05-04`, `W4-05-08`):** เมื่อ `sandbox.regime_flipped` หรือ `politics.regime_changed` เปลี่ยนจาก `Democracy`/`Constitutional_Monarchy` เป็น `Military_Junta`/`Authoritarian`: (1) สลับโครงสร้าง `democracyState` ➔ `authoritarianOpposition` (ไม่ปล่อยค้างคู่กัน), ระงับ `parliament` (ห้ามโหวต พ.ร.บ. แบบสภาผู้แทนฯ), แช่แข็ง/แบนพรรคฝ่ายค้าน, หัก `stability -= 18`, `legitimacy -= 25`, จุดชนวน `protests`, และ (2) ให้สมาชิก `NATO`/`EU` ลดความสัมพันธ์ `-15` ถึง `-25` พร้อมทริกเกอร์ `evaluateStateAllianceMembershipV210` ระงับ/ขับออกตาม `exitConditions` จริง
   - **Intra-Alliance Civil War & War Cleanup (`R2W4-05-05`, `W4-05-07`):** ใน `setDiplomaticStatus(..., 'War')` หากทั้งสองรัฐอยู่พันธมิตรเดียวกันให้ขับผู้รุกรานออกจากพันธมิตร (หรือแตกพันธมิตรหากผู้รุกรานคือ `leaderId`), ห้ามกลไกพันธมิตรบวกความสัมพันธ์ให้คู่ที่ `rel.status === 'War'`, เพิ่ม `{ isPlayerEdit: true }` เพื่อข้ามเพดาน 6 สงครามโลก (พร้อมคืน `{ ok, blocked, reason }` ให้ UI), และเมื่อสั่ง `Peace` กลางสงครามให้เรียก `endWarPeace` เพื่อล้าง `battles`/`fieldArmies`/`theaterCommands`/`isFrontline` ให้หมดจด (แก้ `w.status !== 'ended'` เป็น `'Ended'` ใน `v2.7.1`)
   - **Helper กลาง `transferCityOwnership` (`R2W4-05-03`):** เมื่อโอนเมือง (โดยเฉพาะเมืองหลวง) ให้ (1) ปลด `isCapital` บนเมืองที่โอนหากรัฐใหม่มีเมืองหลวงแล้ว, (2) แต่งตั้งเมืองใหญ่สุดของรัฐเดิมเป็นเมืองหลวงใหม่หากเหลือ `0` เมืองหลวง, (3) ปลด `governorId` เดิมและแต่งตั้งผู้ว่าฯ รัฐใหม่, (4) บวก `borderTension` + `historicalGrievance` ระหว่างสองรัฐ, และแก้ `evaluateWarCapitulations` (`L7015`) ให้เช็กเมืองหลวงปัจจุบันแทนการ `continue` จนรัฐอมตะ
3. **รวมศูนย์ God-Sandbox Entry Points, Cache Invalidation และ Edit Protection TTL (แก้ `#30a` — `W4-05-01..06`, `R2W4-05-06`, `R2W4-05-07`):**
   - **Unified `applyPlayerEditCascade`:** รองรับครบทุกหมวด (`npc`, `politics`, `regime`, `economy`, `military`, `nuclear`, `city`, `alliance`, `diplomacy`, `war`, `sanction`) โดยยิง `sandbox.*` Event เข้า `WorldEventBus`, คืน `{ ok: false, reason }` สำหรับหมวดที่ไม่รู้จัก, และเชื่อม `btnSaveInlineState`/`btnSaveInlineCity`/`btnSaveInlinePerson` (`ui.js:7600–7638`) กับปุ่มแก้สมาชิกพันธมิตร (`ui.js:4625`, ตั้ง `al.playerEdited = true`) เข้าฟังก์ชันนี้ทั้งหมด
   - **Field-Level TTL Protection แทน Permanent Freeze (`W4-05-03`, `W4-05-04`):** แทนที่ `if (!st.playerEdited)` ถาวรที่ `L12704` ด้วย `st.playerEditedFields[field] = { untilTick: world.tick + 90 }` โดยอนุญาตให้ **Delta จากวิกฤตจริง** (เช่น สงคราม/เงินเฟ้อ) ยังคงส่งผลต่อ `militaryLoyalty` และ `economicPressure` ได้ และให้ `applyRulingPartyPolicyEffectsForStateV260` ข้ามการทับ `st.policy` จนกว่าจะหมด TTL หรือเปลี่ยนพรรครัฐบาล
   - **Instant Cache Invalidation & `promoteNPC` Sync (`W4-05-01`, `W4-05-06`):** Subscriber `P0_INTEGRITY_GC` ของทุก `sandbox.*` Event เรียก `invalidateStateCaches(world, stateId)` ลบ `_summaryCache[stateId]`, `_powerCache.map[stateId]`, `_reportsCache` ทันที (และเพิ่ม `&& !st.logisticsDirty` ใน `getStateSummaryMetrics`); ใน `promoteNPC` (`L2583`) ถอดผู้ครองตำแหน่งเดิมและตำแหน่งเก่าของ `npc` พร้อมอัปเดต `st.positions[newPosId] = npc.id`
   - **เติมช่องแก้ไขที่ขาดใน Edit Hub UI (`R2W4-05-07`):** เพิ่ม `<select id="selStRegime">` (5 ระบอบ), `<input id="inpStWarheads">` ใน `renderEditStatesAndPolicies` (`ui.js:4438`) และ `<select id="selCityOwner">` + `isCapital` checkbox (ผูก `transferCityOwnership`) ใน `renderEditCities` (`ui.js:3671`)

## ส่วนที่ 3: สัญญาข้อมูล (Signal Payload Contracts), ลำดับความสำคัญ และกฎหน่วงการแกว่งตัวแบบออร์แกนิก

### 3.1 สัญญา Payload มาตรฐานสำหรับ 6 โดเมนหลัก (`DomainSignals`)

ทุก Event ที่ส่งผ่าน `bus.emit(world, topic, payload, meta)` ต้องผ่านการตรวจสอบโครงสร้างขั้นต่ำตามสัญญาต่อไปนี้ (ห้ามส่ง `undefined` ใน Primary IDs):

| Topic | Required Payload Contract (Canonical Fields) | Primary Subscribers & Priority Tier |
| :--- | :--- | :--- |
| **`war.declared`** | `{ warId: string, attackerId: string, defenderId: string, casusBelli: string, isPlayerEdit: boolean }` | `P0`: Intra-Alliance Expulsion ➔ `P2`: Bilateral L5 Embargo + Chokepoint Status Check ➔ `P4`: Ally Intervention + Threat Recalc ➔ `P5`: Chronicle |
| **`war.battle_resolved`** | `{ warId: string, battleId: string, cityId: string, attackerId: string, defenderId: string, winnerId: string, kiaA: number, kiaB: number }` | `P1`: Deduct `fieldArmy`/`camp` Troops & `city.popM` ➔ `P2`: Update `warExhaustion` + `isFrontline` ➔ `P3`: Anti-War Unrest/Approval ➔ `P5`: Chronicle |
| **`war.city_captured`** | `{ warId: string, cityId: string, prevStateId: string, newStateId: string, isCapital: boolean, cityEconomy: number }` | `P0`: `syncCityIndex` + Invalidate Voronoi/Caches ➔ `P1`: Partial GDP Transfer + `occupiedPotentialGdpB` ➔ `P2`: `approval`/`legitimacy` Hit + Capital Relocate if needed |
| **`war.ended`** | `{ warId: string, attackerId: string, defenderId: string, outcome: 'PEACE'\|'CAPITULATION'\|'ABSORBED', reparationsB: number }` | `P0`: Clean `battles`/`theaters`/`isFrontline` ➔ `P1`: Return Surviving `fieldArmies` to `camps` ➔ `P2`: Cap `warEx` drop (`-5`) + Review `WAR_AGGRESSION` Sanctions/`fxFrozenBy` |
| **`chokepoint.status_changed`** | `{ chokepointId: string, cityId: string, controllerStateId: string, prevStatus: string, status: 'Open'\|'Contested'\|'Closed', throughputFactor: number }` | `P2`: Recompute `world.globalMarket` (`oil`/`chip`/`grain`) ➔ `P3`: Import Inflation & `supplyChainHealthPct` Shock to dependent states ➔ `P5`: Chronicle |
| **`finance.sanction_imposed`** | `{ measureId: string, imposerId: string, targetId: string, level: 1\|2\|3\|4\|5, reason: string }` | `P2`: Sync `sanctionedBy` + Export Attenuation ➔ `P3`: Trade-Partner Contagion + Corporate Relocation Risk + `pp.economicPressure` ➔ `P4`: Retaliation AI |
| **`finance.debt_default`** | `{ stateId: string, debtToGdpPct: number, bondYieldPct: number, creditRating: 'SD', creditors: Record<string, number> }` | `P1`: Apply Sovereign Haircut to `foreignCreditors` ➔ `P2`: Lock `inDebtCrisis = true` + Market Lockout ➔ `P3`: Macro GDP/Approval/Unrest Hit + Capital Flight ➔ `P4`: Coup/IMF Watch |
| **`npc.exited_office`** | `{ npcId: string, stateId: string, cause: 'death'\|'retired'\|'arrested'\|'defected'\|'exiled'\|'dismissed', newStateId?: string, oldPositions: string[] }` | `P0`: `retireOrTransferNpcReferences` (All Hats + Abort Scandal + Refresh Summit) ➔ `P1`: `shareInheritance` (Merge Rows) + Escrow Youth Wealth ➔ `P2`: Constitutional Succession (`excludeIds`) + Grief/Vendetta Propagation |
| **`npc.youth_matured`** | `{ youthId: string, npcId: string, stateId: string, houseId: string\|null, fatherId: string\|null, escrowWealthM: number }` | `P0`: Write Canonical `kinV250.fatherId` + Append `parent.children` ➔ `P1`: Transfer `escrowWealthM` ➔ `P2`: Revive `house.extinct` if applicable + `assignHeirPartyInheritanceV260` |
| **`territory.state_seceded`** | `{ parentStateId: string, newStateId: string, cityIds: string[], leadCityId: string, isReferendum: boolean }` | `P0`: Set `originalOwnerId = newStateId` & `isOccupied = false` on ALL `cityIds` + Relocate Parent Capital ➔ `P1`: Transfer HQ Companies + Seed 12–15 NPCs + Navy/AF + Regional Trade Partners ➔ `P2`: Init Parliament/Parties at T+0 |
| **`territory.state_extinct`** | `{ deadStateId: string, successorStateId: string\|null, cause: 'UNIFICATION'\|'ABSORBED'\|'TOTAL_CONQUEST' }` | `P0`: `retireOrTransferStateGraph` (Wars, Debt, ForeignCreditors, Alliances, Treaties, Sanctions, Youth, Refugees, Epidemics, Caches) ➔ `P1`: Normalize Party `seats`/`voteShare` |
| **`society.refugee_influx`** | `{ originStateId: string, hostStateId: string, originCityId: string, popM: number, cause: 'WAR'\|'DISASTER'\|'COLLAPSE' }` | `P1`: Verify `originCity.popM` Conservation ➔ `P2`: Update Host `needsV270` (`HOUSING`/`FOOD`/`HEALTH`) + Non-Compounding Flow Cost ➔ `P3`: Host `xenophobia`/`fatigue` ➔ `partyV260` |
| **`sandbox.entity_edited`** | `{ category: string, entityId: string, stateId: string, changedFields: string[], diff: Record<string, { before: any, after: any }> }` | `P0`: `invalidateStateCaches` + Set Field-Level TTL (`+90 ticks`) ➔ `P2`: Trigger Domain Cascade (`transferCityOwnership`, `regimeFlip`, `nuclearCheck`) ➔ `P4`: Immediate `recalculateThreatPerceptions` |

### 3.2 ลำดับความสำคัญภายใน Tick และการป้องกัน Race Condition (Priority Ordering Rules)

1. **Intra-Event Priority (`P0 ➔ P5`):** ทุก Subscriber บน Topic เดียวกันถูกเรียงลำดับตายตัวตาม `SIGNAL_PRIORITY` (`P0_INTEGRITY_GC` ➔ `P1_CONSERVATION` ➔ `P2_DOMAIN_STATE` ➔ `P3_CONTAGION` ➔ `P4_AI_REACTION` ➔ `P5_CHRONICLE_TELEMETRY`) และ Tie-Break ด้วย `subscriber.id.localeCompare` เพื่อรับประกันความเสถียรข้ามสภาพแวดล้อม JS Engine
2. **Barrier Drains Between Phases:** `stepDay` จะเรียก `bus.drain` ท้ายแต่ละ Phase เพื่อไม่ให้ข้อมูลใน Phase ถัดไปอ่านสถานะที่ยังไม่ถูกซิงก์ (เช่น `npc.exited_office` ใน Phase 5 ต้องสืบทอดตำแหน่งให้เสร็จสมบูรณ์ก่อน Phase 6 คำนวณคะแนนพรรคและก่อน Phase 7 คำนวณกำลังรบ)
3. **Zero-Mutation Read Snapshots:** เมื่อ Phase 7 คำนวณ `ThreatPerception` หรือ `evaluateWarCapitulations` จะอ่านจาก State ที่ผ่าน `P0`–`P1` ของ Tick นั้นแล้วเท่านั้น และห้ามเขียนทับกลับเข้าไปใน Cache ของรัฐอื่น

### 3.3 กฎหน่วงการแกว่งตัวแบบออร์แกนิก (Organic Anti-Oscillation & Damping Rules)

เพื่อป้องกันทั้งภาวะ **Death Spiral ระเบิดใน 30 วัน** และภาวะ **Artificial Rubber-Banding / Magic Reset** (เช่น `Math.max(45)` หลังรัฐประหาร หรือการดึง `stability` กลับสู่ `88` อัตโนมัติ) ทุกตัวแปรต่อเนื่องใน `v3.0` ต้องใช้กลไกทางฟิสิกส์/เศรษฐศาสตร์ 4 ข้อต่อไปนี้:

1. **Schmitt-Trigger Hysteresis Bands (กันการสลับสถานะไป-มาทุกเดือน):**
   - **วิกฤตหนี้ (`inDebtCrisis`):** เข้าสู่ `true` เมื่อ `debtToGdpPct >= 140 && bondYieldPct >= 8.0` (หรือ `creditRating` เป็น `CCC`/`SD`) แต่ออกเป็น `false` ได้เมื่อ `debtToGdpPct < 120 && bondYieldPct < 6.5 && missedPaymentsCount === 0` เท่านั้น
   - **สถานะช่องแคบ (`cp.status`):** เปลี่ยนเป็น `Closed` เมื่อ `threatIndex >= 75` แต่จะกลับมา `Contested` เมื่อ `threatIndex <= 55` และ `Open` เมื่อ `threatIndex <= 20` (ต้องปลอดสงคราม/ปิดล้อมต่อเนื่องอย่างน้อย 15 วัน)
   - **แนวหน้าเมือง (`city.isFrontline`):** เปิดเมื่อมีกองทัพศัตรู/สมรภูมิในรัศมีแนวรบ และปิดเมื่อปลอดการสู้รบและศัตรูถอยพ้นรัศมีต่อเนื่อง `>= 10` วัน
2. **Asymmetric Structural Decay (กระแทกเร็ว แต่ฟื้นตัวตามโครงสร้างจริง ไม่รีเซ็ตเวทมนตร์):**
   - **ความเหนื่อยล้าสงคราม (`warExhaustion`):** เพิ่มตามความสูญเสียจริง (`+0.12/วัน` ฐาน + สเกลตาม KIA/การเสียเมือง) แต่เมื่อสันติภาพลดลงอย่างช้าๆ ที่ `-0.12/วัน` (ใช้เวลา ~1–2 ปีในการเยียวยาสังคมหลังสงครามใหญ่)
   - **เงินเฟ้อหลังสงคราม (Post-War Disinflation):** ลดลงเฉพาะเมื่อ **(ก) ดอกเบี้ยแท้จริงเป็นบวก** (`interestRatePct > inflationPct`) หรือ **(ข) ห่วงโซ่อุปทานฟื้นตัว** (`supplyChainHealthPct > 85 && atPeace`) ด้วยอัตราจำกัดไม่เกิน `-0.6%/เดือน` (EWMA damping) เพื่อไม่ให้เงินเฟ้อค้างแข็งที่ `18.2%` ตลอดกาลและไม่ให้ร่วงกลับ `2%` ในวันเดียว
   - **การคืนถิ่นผู้พลัดถิ่น (`displacedInternalM`):** ทยอยกลับเมืองเดิมที่อัตรา `6%/เดือน` เมื่อ `origAtPeace && city.unrest < 35 && !city.isFrontline`
3. **Diminishing Marginal Impact & Sub-Linear Stacking (กันการซ้อนทับจน NaN หรือทะลุขอบ):**
   - **Trade/Sanction Contagion:** การส่งต่อแรงกระแทกสู่คู่ค้าต้องใช้ตัวคูณลดทอนต่อ Hop (`hopDecay = 0.35`, สูงสุด 1 Hop จากรัฐต้นเหตุผ่าน `depth <= 1`) เพื่อไม่ให้เกิด Echo Chamber ระหว่างสองประเทศส่งแรงกระแทกวนกลับไปกลับมา
   - **Simultaneous Shocks:** แรงกระแทกเงินเฟ้อจากหลายแหล่ง (ช่องแคบ + คว่ำบาตร + ขาดดุลการคลัง) ใช้สูตร Sub-Linear `effectiveShock = maxShock + 0.45 * sumOtherShocks` พร้อมเพดานทางกายภาพที่สมจริง (`inflationPct` สูงสุด `120%`, `bondYieldPct` สูงสุด `65%`, `gdpB` พื้น `$5B`)
4. **Conservation Invariants & Circuit Breaker:**
   - **Strict Conservation Assertions (ตรวจใน `Phase 8` ทุก 30 วัน):**
     - `Math.abs(totalWorldPopM_now - (totalWorldPopM_prev + births - naturalDeaths - warKiaM - disasterDeathsM)) < 0.05`
     - `sum(stateParties.seats) === st.parliament.totalSeats` และ `Math.abs(sum(stateParties.voteShare) - 100) < 0.1`
     - `danglingStateRefs === 0` และ `danglingAliveNpcRefs === 0`
   - **Circuit Breaker:** `MAX_CASCADE_DEPTH = 6` และ `MAX_EVENTS_PER_TICK = 512` หากมี Event ถูกตัดทิ้งให้บันทึก warning ใน `world._busStats` เพื่อให้ CI ตรวจจับ Loop ผิดปกติได้ทันที

### 3.4 ชุดทดสอบอัตโนมัติระดับ CI Gate (6 Mandatory E2E Domino Probes)

ก่อนอนุมัติ Release ของ `v3.0` สคริปต์ CI (`test_domino_e2e_v300.js`) ต้องรันผ่าน `stepDay` จริง (ห้ามเรียกฟังก์ชันย่อยข้าม `stepDay`) ครบทั้ง 6 Probes ดังนี้:

1. **Probe 1 (Chain 1 — Hormuz/Malacca War 365 วัน):** `CHK_HORMUZ` และ `CHK_MALACCA` ต้องเปลี่ยนจาก `'Open'` ➔ `'Contested'`/`'Closed'`, เงินเฟ้อของ `DE`/`TH` ต้องสูงกว่า Baseline อย่างมีนัยสำคัญ (`> +1.5%`), ผู้แพ้ที่เสียเมืองมี `approval` ลดลง (ห้ามเกิน `75%`), และพรรครัฐบาลที่แพ้สงครามเสียคะแนนเลือกตั้ง `> 12%`
2. **Probe 2 (Chain 2 — Sanctions/Debt/Coup 365 วัน):** `JP`/`TR` ใต้ Full Embargo ห้ามมี `fxReservesB` เพิ่มขึ้นจาก `dump_bonds`, `annualDebtServiceB` ต้องหัก `treasuryB` จริง (`> $0`), รัฐหนี้ `> 150%` ติด `inDebtCrisis === true`, `pp.economicPressure > 60`, และ `triggerMilitaryCoup` ต้องทำให้ `stability` *ลดลง* (ห้ามเพิ่มขึ้น)
3. **Probe 3 (Chain 3 — Quad-Hat Death/Exile/Contest 365 วัน):** หลัง `NPC` ตาย หุ้นใน `ownersV270` ต้องโอนให้ทายาทภายใน 1 Tick โดยไม่มีแถวซ้ำซ้อน (`unique npcIds`), `deadHouseHead === 0` หลัง 5 ปี, ศึกชิงหัวหน้าพรรคใน `IN` ห้ามปลดประธานาธิบดี, `convertYouthToNpcV270` มี `kinV250.fatherId` ระดับบน, และ `restorePoliticalExile` ของคนตายห้ามทำให้ `HEAD_OF_STATE === null`
4. **Probe 4 (Chain 4 — Multi-City Secession & Active-War Unification 365 วัน):** เมืองร่วมก่อตั้งรัฐ `ST_*` มี `isOccupied === false` ครบทุกเมือง (`0` วันจ่าย `occupationCostB`), บริษัทในเมืองที่แยกตัวถูกโอนครบ, `executeStateUnification(DE, FR)` คงหนี้รวม `DE+FR`, โอนหรือปิด `WAR_FR_RU` อย่างเป็นทางการ, สภามี `500/500` ที่นั่ง, และ Recursive Scan พบ `0` Dangling Refs ของ `'FR'` ที่ T+365
5. **Probe 5 (Chain 5 — Disaster/War Refugee Conservation 365 วัน):** ประชากรโลกอนุรักษ์ตามสมการ (`drift < 0.05M`), หลังสงบศึก `displacedInternalM` ลดลงจริง, รัฐเจ้าภาพมีผลกระทบทางการเมืองใน `partyV260` แม้อาร์เรย์ `chronicle` แตะเพดาน `480`, และ `gdpB` เจ้าภาพไม่โตทบต้นจากผู้ลี้ภัย
6. **Probe 6 (Chain 6 — God-Sandbox Threat Reaction 365 วัน):** เสก `IQ` +500 หัวรบ + `$5T` ➔ เพื่อนบ้านลดความสัมพันธ์และเริ่มคว่ำบาตร/ตั้ง Counter-Coalition ภายใน 180 วัน; สร้างพันธมิตร `'Collective Defense'` ➔ ส่งทหารช่วยรบจริง; โอน `CITY_TH_BKK` ➔ `TH` แต่งตั้งเมืองหลวงใหม่ทันที (`thCapitals.length === 1`, `vnCapitals.length === 1`); พลิก `DE` เป็น `Military_Junta` ➔ ยุบสภาและพันธมิตรประชาธิปไตยตอบโต้จริง
