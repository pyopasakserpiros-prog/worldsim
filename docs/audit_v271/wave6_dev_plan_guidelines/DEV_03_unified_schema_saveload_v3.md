# DEV-03 — สถาปัตยกรรม Unified Data Schema และระบบ Save/Load แบบไม่สูญเสียข้อมูล v3.0 (World 2026)

**รหัสเอกสาร:** `DEV-03`  
**บทบาทผู้จัดทำ:** Data & Persistence Architect (`DEV-03`)  
**สถานะเอกสาร:** Read-Only Engineering Specification (อ้างอิงหลักฐานจาก `world2026_audit_pack/` — ไม่แก้ไขไฟล์ใน `world2026_dev/`)  
**เวอร์ชันเป้าหมาย:** World 2026 `v3.0` (`schemaVersion: 3`, อัปเกรดจากฐาน `v2.7.1`)  
**เอกสารอ้างอิงหลัก:** `W4_07`, `R2W4_07`, `W4_09`, `R2W4_09`, `R2W3_07`, `OV_08`

## 1. บทสรุปเชิงสถาปัตยกรรมและเป้าหมายวิศวกรรม (Executive Engineering Summary)

ระบบข้อมูลและการจัดเก็บสถานะของ World 2026 `v2.7.1` ประสบปัญหาโครงสร้าง 4 ประการพร้อมกันที่ทำให้ระบบ Save/Load บนเบราว์เซอร์ใช้งานไม่ได้จริงและทำลายความเที่ยงตรงของโลกจำลอง:

1. **Cross-Version Schema Drift กว่า 40+ จุด (`R2W4-09-02..05`, `R2W3-07-01`, `R2W3-07-03..04`):** ระบบ V2.7.0 (`computeStateNeedsV270`, Entrepreneur, Nationalization), V2.6.0 Influence Web, V2.2.0 Deep Chronicle และ `src/ui.js` (15+ ฟิลด์) อ่านชื่อคีย์ที่ไม่มีอยู่จริงหรือคลาดเคลื่อนจาก Runtime Schema ส่งผลให้เงื่อนไขโรคระบาด/ภัยพิบัติ/กฎหมายบอดสนิท พ่น `"undefined"` ลงหน้าจอและข่าวพงศาวดาร 288+ รายการ และทำลาย `army.troops` ตั้งแต่วันที่ 4 จน Battle Dossier และ Deep Chronicle สายการรบพังทั้ง 8 หมวด
2. **JSON Round-Trip De-Aliasing & Reference Detachment (`W4-07-05`, `R2W4-07-01`, `OV-08`):** โครงสร้างใน RAM มี Shared Object References (DAG Aliases) สูงถึง **7,628 จุด** เมื่อผ่าน `JSON.parse(JSON.stringify(world))` เกิด "Zombie NPC Clones" ใน `st._negCacheV230` (60/60 รัฐ) และแยก `st.resources !== st.resources12` จนไทม์ไลน์แยกสายทันทีที่ Tick +1 แม้ไม่เรียก `migrateWorld`
3. **Destructive `serializeWorldForSave` และ Non-Idempotent `migrateWorld` (`W4-07-02..06`, `R2W4-07-02..04`):** `serializeWorldForSave` ลบ `dynasties`, กองทัพ (`armies`/`ships`/`airForces`/`navies`), ตัด `chronicle` (`469 → 100`) และลบฟิลด์ NPC กว่า 60 ฟิลด์ ทำให้ NPC กลายพันธุ์อุดมการณ์ **95.7%** และ `politicalTrack` **97.5%** ขณะที่ `migrateWorld` เขียนทับ 7 ระบบย่อยที่วิวัฒนาการแล้วจน `ALLIANCE_NATO` เสียสมาชิก (`19 → 18`), เปลี่ยนชื่อความสัมพันธ์ `political_partner` → `politicalPartner` **922–976 รายการ/โหลด** และพัง `TypeError` **13/29 เคส** บน Partial/Legacy Save
4. **Save Payload Bloat & `localStorage` Quota Failure (`W4-07-01`, `R2W3-07-02`, `OV-08`):** ขนาดไฟล์เซฟอยู่ที่ **12.88–17.62 MB** (UTF-16) / **15.72–22.28 MB** (UTF-8) ในช่วง Y0–Y2 และพุ่งเป็น **42.71–43.66 MB** ที่ Y10 เกินโควตา `localStorage` 5 MB ตั้งแต่วันที่ 0 ทำให้โยน `QuotaExceededError` 100% แต่ถูกกลืนเงียบด้วย `catch (err) {}` ทั้งยังไม่มีปุ่ม Import JSON และค้าง Main Thread นาน **912–3,394 ms** จาก Double-Serialization

| ตัวชี้วัดวิศวกรรม (KPI) | สถานะปัจจุบัน (`v2.7.1`) | เป้าหมายสถาปัตยกรรม `v3.0` | เกณฑ์ตรวจรับ (Acceptance Gate) |
| :--- | :---: | :---: | :--- |
| **Schema Drift & UI `"undefined"`** | 40+ จุด (`288` ข่าว + `15+` จุด UI) | **0 จุด** (Single Canonical Schema) | Automated Schema Contract Linter ผ่าน 100% |
| **JSON Round-Trip Determinism** | Diverge ที่ Tick +1 (`95.7%` NPC เพี้ยน) | **0 Diffs (Bit-Exact)** | `180t → Save → Load → +180t` ตรง Uninterrupted 3/3 Seeds |
| **`migrateWorld` Idempotency** | `false` + พัง 13 เคส + ทับ 7 ระบบ | **100% Idempotent & Non-Destructive** | `migrate(migrate(w)) === migrate(w)` และผ่าน 29 Torture Cases |
| **Save Payload Size (Y0–Y10)** | `15.7–43.7 MB` UTF-8 (`localStorage` พัง) | **`< 3.0 MB`** (Gzipped Binary Blob) | Day 0 `< 1.8 MB`, Day 365 `< 2.2 MB`, Y10 `< 2.8 MB` |
| **Save / Serialize Latency** | `912–3,394 ms` (Double-Serialize) | **`< 150 ms`** (Single-Pass + Async gzip) | วัดบนโลก Y10 (`2,550` NPCs, `220` Companies) |
| **Browser Persistence & Recovery** | `localStorage` พัง 100% / ไร้ Import | **IndexedDB Primary + File Import/Export** | Multi-Slot + Watchlist/Preferences คงอยู่ 100% ข้าม Reload |

## 2. Canonical Schema Registry (ทะเบียนสคีมามาตรฐานเดียว v3.0)

กฎเหล็กของสถาปัตยกรรม `v3.0` คือ **One Concept = One Canonical Key** ห้ามสร้าง alias ของออบเจกต์หรือชื่อฟิลด์คู่ขนานข้ามเวอร์ชันอีกต่อไป ทุกจุดใน `src/engine.js` และ `src/ui.js` ต้องอ่านและเขียนผ่านชื่อฟิลด์มาตรฐานในตารางด้านล่างเท่านั้น

### 2.1 ตารางยุติข้อขัดแย้ง Schema Drift ข้ามเวอร์ชัน (v2.0–v2.7 → v3.0 Canonical Resolution)

#### กลุ่ม A: ทรัพยากรและระบบ `computeStateNeedsV270` / Entrepreneur / Nationalization (`R2W4-09-02`, `R2W4-07-01`, `OV-08`)

| รหัสอ้างอิง | ตำแหน่งที่ผิดพลาด (`src/engine.js`) | ฟิลด์ที่อ่านผิด / ซ้ำซ้อน | ชื่อ Canonical มาตรฐาน `v3.0` | การจัดการ Migration & Fallback |
| :--- | :--- | :--- | :--- | :--- |
| `SD-01` | `L8417` (`ensureStateDeepProfileV170`) | `st.resources` (Alias ชี้ไป `st.resources12`) | **`st.resources12`** (ลบ `st.resources` ออก) | Migrate ย้ายค่าที่แก้บน `st.resources` เข้า `st.resources12` แล้ว `delete st.resources` |
| `SD-02` | `L37729`, `L38301`, `L39228` (5x) | `st.legislationV230.enacted` | **`st.legislation.enactedLawIds`** (`string[]`) | อ้างอิง ID ไปยัง `world.legislation.lawsById`; เช็ค `'NATIONALIZATION'` ผ่าน `enactedLawIds` |
| `SD-03` | `L37744–37746` (3x) | `d.type` (`disasterV240.active[i].type`) | **`d.typeId`** | แก้ตัวอ่านใน `computeStateNeedsV270` เป็น `d.typeId` ให้ตรงผู้สร้าง V2.4.0 |
| `SD-04` | `L37745` (2x) | `st.pandemicState.active` | **`disasterV240.active.some(d => d.stateId === st.id && d.typeId === 'EPIDEMIC')`** | ลบฟิลด์ผี `st.pandemicState`; ใช้ `disasterV240.active` เป็น Single Source of Truth |
| `SD-05` | `L37790` (1x) | `st.strategicResources.food` | **`st.strategicResources.foodGrain`** | แก้ตัวอ่านเป็น `foodGrain` (ช่วง `0..100`) |
| `SD-06` | `L37821` (1x) | `st.militaryReadiness.overall` | **`st.militaryReadiness.overallScore`** | แก้ตัวอ่านเป็น `overallScore` (ช่วง `0..100`) |
| `SD-07` | `L37852` (1x) | `mig.internallyDisplacedM` | **`mig.displacedInternalM`** | แก้ตัวอ่านเป็น `displacedInternalM` (หน่วยล้านคน) |
| `SD-08` | `L37862` (1x) | `st.livingStandard` (ไม่มีใน `state`) | **`st.hdi` / `computeLivingStandardIndex(st)`** | คำนวณจาก `(st.gdpPerCapitaK, st.infrastructure, st.healthcareAccess)` หรือเพิ่มฟิลด์ canonical `st.livingStandardIndex` (`0..100`) ที่อัปเดตจริงทุกเดือน |
| `SD-09` | `L37893` (1x) | `st.strategicResources.cleanEnergy` | **`st.resources12.cleanEnergy`** (หรือเพิ่มใน `strategicResources`) | เพิ่ม `cleanEnergy` (`0..100`) ลงใน `st.resources12` และ `st.strategicResources` อย่างเป็นทางการตั้งแต่ `createInitialWorld` + `migrateWorld` |
| `SD-10` | `L37903`, `L37906` | `st.techBranches.cyber` | **`st.nuclear.cyberPower`** (หรือเพิ่ม `st.techBranches.cyber`) | กำหนด Canonical เป็น **`st.techBranches.cyber`** (ซิงก์ค่าเริ่มต้นจาก `st.nuclear.cyberPower`) เพื่อแก้บั๊กบริษัท 96.8% ยุบเหลือ 3 อุตสาหกรรม (`OV-08`) |
| `SD-11` | `L38527` (`foundCompanyV270`) | `founder.cityId` | **`founder.homeCityId`** (fallback `founder.currentCityId`) | สตาร์ทอัพใหม่เกิดในเมืองถิ่นฐานจริงของผู้ก่อตั้ง ไม่ถูกบังคับไป `stCities[0]` |
| `SD-12` | `L38204`, `L38229`, `L37328`, `L36089`, `L34895` | `p.opportunism`, `npc._isDefectorV240`, `refs.defectorId`, `res.defector`, `m.isRoyal` | **`npc.ambition`**, **`npc.defectionState?.isDefector`**, **`refs.npcId`**, **`res.hostId`**, **`m.houseRole === 'ROYAL'`** | ยุบฟิลด์ผี V2.6/V2.7 ทั้ง 5 ตัวกลับสู่ Canonical Field ที่มีผู้เขียนจริง |

#### กลุ่ม B: UI-to-Engine 15+ ฟิลด์ที่พ่น `"undefined"` และค่าเพี้ยน (`R2W4-09-03`, `R2W3-07-09`)

| รหัสอ้างอิง | ตำแหน่งใน `src/ui.js` | โค้ดเดิมที่พัง | ชื่อ Canonical มาตรฐาน `v3.0` | ผลลัพธ์หลังแก้ไข |
| :--- | :--- | :--- | :--- | :--- |
| `UI-01` | `L750`, `L6187`, `L8421` (7x) | `cb.currencyStrengthIndex` | **`cb.exchangeRateIndex`** | แสดงดัชนีค่าเงินจริงแทน `undefined / 100` และ Map Overlay อัปเดตจริง |
| `UI-02` | `L6189`, `L7370`, `L8424`, `L8494` (4x) | `cb.goldReservesTons` | **`cb.goldTonnes`** | แสดงน้ำหนักทองคำจริงแทน `undefinedt` / `undefined ตัน` |
| `UI-03` | `L6191`, `L8432`, `L8496` (3x) | `sd.bondYield10YPct` | **`sd.bondYieldPct`** | แสดงผลตอบแทนพันธบัตรจริงแทน `undefined%` |
| `UI-04` | `L8433–8434` (2x) | `sd.domesticHeldB`, `sd.foreignHeldB` | **`sd.domesticDebtB`**, **`sd.foreignDebtB`** (เพิ่มใน `ensureStateFinanceV210`) | คำนวณจาก `sd.totalDebtB * domesticShare` แทน `$undefinedB` |
| `UI-05` | `L8411` (1x) | `cb.underSpeculativeAttack` | **`Boolean(cb.underSpeculativeAttackBy)`** | ป้ายเตือนโจมตีค่าเงินแสดงจริงเมื่อมีการโจมตี |
| `UI-06` | `L8372` (2x) | `gf.globalFinancialVolatility` | **`gf.volatilityIndex`** (เพิ่มใน `updateGlobalFinanceV210`) | คำนวณความผันผวนจริง (`0..100`) จากอัตราเงินเฟ้อ/FX แทนค้าง `18/100` |
| `UI-07` | `L8451` (1x) | `op.text` (ใน `recentCurrencyOps`) | **`op.summary`** (ใน `financialTransactionsLog`) | แสดงประวัติสงครามค่าเงินจริงแทน `undefined` |
| `UI-08` | `L6067` (1x) | `st.underground.foreignFundingB` | **`st.underground.secretFundingB`** | แสดงทุนลับต่างชาติจริงแทน `$undefinedB` |
| `UI-09` | `L7506` (2x) | `ri.prestige`, `ri.researchOutput` | **`ri.prestigeScore`** (เพิ่มใน Engine), **`ri.outputRate`** | แสดงชื่อเสียงและผลผลิตวิจัยจริงแทน `undefined/100` และ `+undefined/รอบ` |
| `UI-10` | `L708–709`, `L6097`, `L6099`, `L6103`, `L6300` (6x) | `r.rareEarth`, `r.food`, `res12.industrialChemicals` | **`r.rareEarths`**, **`r.foodGrain`**, **`r.chemicals`** | สีแผนที่ทรัพยากรและค่าในหน้ารัฐตรงกับ Engine 100% |
| `UI-11` | `L6268` (1x) | `c.tierLabel` | **`CITY_TIER_LABELS_TH[c.tier]`** (Helper UI) | ไม่ต้องเก็บสตริงซ้ำในเซฟ แปลจาก `c.tier` (`1..4`) โดยตรง |
| `UI-12` | `L3375`, `L3377` (4-Report Suite) | `undergroundOpposition \|\| 10`, `fearLevel \|\| 15`, `militaryInfluence \|\| 40` | ใช้ **`??`** (`undergroundOpposition ?? 0`, `fearLevel ?? 0`, `militaryInfluence ?? 40`) | ค่า `0%` ในรัฐประชาธิปไตยแสดง `0%` จริงไม่เพี้ยนเป็น `10%`/`15%` |

#### กลุ่ม C: V2.6.0 Influence Web, V2.2.0 Deep Chronicle, Military Graph และ Relationship Enum (`R2W4-07-03`, `R2W4-09-04..05`, `R2W3-07-01`, `R2W3-07-03..04`, `R2W3-07-09`)

| รหัสอ้างอิง | ตำแหน่ง (`engine.js` / `ui.js`) | ชื่อเดิมที่ขัดแย้ง / เสียหาย | ชื่อ Canonical มาตรฐาน `v3.0` | การแก้ไขเชิงโครงสร้าง |
| :--- | :--- | :--- | :--- | :--- |
| `CS-01` | `engine.js:34558`, `10386`, `9119`, `10514` | `'political_partner'` (V2.6) vs `'politicalPartner'` (V2.0) | **`'politicalPartner'`** (camelCase เดียวทั้งระบบ) | แก้ผู้สร้าง `L34558` และตัวเช็ค `L9119` เป็น `'politicalPartner'`; Migration แปลงของเก่าครั้งเดียว |
| `CS-02` | `engine.js:34170–34171` vs `24826` | `f.otherHouseId` | **`f.houseId`** | แก้ V2.6.0 Influence Web ให้อ่าน `f.houseId` ให้สายใยความแค้นตระกูล→พรรคทำงานจริง |
| `CS-03` | `engine.js:34308` vs `28899–28900` | `atk.perpetratorMovementId` (ไม่มีผู้เขียน) | **`atk.perpetratorMovementId`** (เพิ่มตอนสร้าง `attacks` ที่ `L28899`) | บันทึก `perpetratorMovementId: mov?.id || null` ลงในเหตุก่อการร้ายทุกครั้ง |
| `CS-04` | `engine.js:15476`, `15991` | `cb.goldReservesTons`, `debt.bondYield10YPct` | **`cb.goldTonnes`**, **`debt.bondYieldPct`** | กำจัด `"undefined ตัน"` และ `"undefined%"` ใน Deep Chronicle ทั้ง 17+ หมวด |
| `CS-05` | `engine.js:15491`, `15495`, `16092`, `16431` | `par.rulingCoalitionSeats`, `rp.autonomyDemandPct` | **`par.rulingSeats`**, **`par.autonomyDemandPct`** | แก้สภาเมืองใน Chronicle ไม่ให้พ่น `undefined:22` และ `undefined%` |
| `CS-06` | `engine.js:16071` | `stA.regimeType` | **`stA.regimeCategory`** (fallback `stA.governmentType`) | ข่าวพงศาวดารระบุระบอบการปกครองจริงแทน `'Mixed'` ทุกประเทศ |
| `CS-07` | `engine.js:21141` | `state.nuclear.programStage >= 2` | **`state.nuclear.programProgress >= 35`** | คืนการตรวจจับรัฐกำลังพัฒนาอาวุธนิวเคลียร์ให้ทำงานจริง |
| `CS-08` | `engine.js:13957–13958, 13974`; `ui.js:8032–8033` | `war.attackerCoalitionCommand` / `defenderCoalitionCommand` | **`world.theaterCommands['THEATER_' + war.id + '_ATTACKER']`** (ใช้ Helper `getTheaterCommand(world, war.id, side)`) | ลบฟิลด์ผีบน `war`; อ่านจากตาราง `theaterCommands` เดียว |
| `CS-09` | `engine.js:4683–4703`, `5733`, `15559–15560, 15601` | `ensureWorldEntityGraph` เขียนทับ `world.armies[id]` ตัด `.troops` ทิ้ง | **Merge-Only `ArmyEntityV3`** (บังคับคง `.troops` + คำนวณจาก `campIds`) | ปลดล็อก Battle Dossier และ Deep Chronicle สายการรบทั้ง 8 หมวด |
| `CS-10` | `engine.js:15170–15204`, `16289`; `ui.js:5478–5494`, `4913–4925` | ขาด 3 หมวดใน `CHRONICLE_CATEGORY_META_V220` และ 15 หมวดใน `catGroups` | **Unified `CHRONICLE_CATEGORY_REGISTRY`** (ครบทั้ง 54+ หมวด, UI ดึงจาก Engine) | 0% ข่าวหายจากตัวกรองและ 0 `subheadline: "undefined • ..."` |
| `CS-11` | `engine.js:15561` vs `89` | `'M1A2_SepV3'` (Case mismatch) | **`'M1A2_SEPv3'`** + Case-insensitive `findEquipmentSpec(id)` | แก้ลิงก์ยุทโธปกรณ์เด้งกลับ `world:WORLD` |

### 2.2 TypeScript / JSDoc Schema Contracts (`schema_v3.d.ts` / `engine.js` JSDoc)

กำหนดสัญญาโครงสร้างข้อมูลระดับ Compile/Test-Time เพื่อให้ทั้ง Engine, UI และชุดทดสอบอ้างอิงร่วมกันเป็น Single Source of Truth:

```ts
/** @typedef {3} CurrentSchemaVersion */

export interface SaveEnvelopeV3 {
  format: 'WORLD2026_SAVE';
  schemaVersion: 3;
  engineVersion: string;          // ดึงจาก Engine.VERSION เท่านั้น (ห้าม hardcode v1_18_0)
  savedAtIso: string;             // เมตาดาต้าการเซฟ (อยู่นอก simulation state ไม่กระทบ determinism)
  compression: 'gzip' | 'none';
  encoding: 'binary' | 'utf8-json';
  checksumSha256: string;         // ตรวจความสมบูรณ์ของ payload ก่อน parse/migrate
  meta: {
    slotId: string;
    worldName: string;
    dateString: string;
    tick: number;
    seed: number;
    stateCount: number;
    npcCount: number;
    warCount: number;
    uncompressedBytes: number;
    compressedBytes: number;
  };
  stringTable: string[];          // Dictionary Interning สำหรับสตริงซ้ำ (actionLogV270 / chronicle templates)
  world: WorldStateV3;            // Authoritative State เท่านั้น — ปลอด _cache / _in* / aliases
}

export interface WorldStateV3 {
  schemaVersion: 3;
  version: string;
  seed: number;                   // Number.isFinite(seed) เสมอ (รองรับ seed = 0)
  rngState: number;               // uint32 state ของ SeededRNG (เก็บแยกกรณีใช้ external rngInstance)
  tick: number;
  year: number;
  dayOfYear: number;
  dateString: string;
  nextId: number;
  observerMode: boolean;
  autonomousSandbox: boolean;
  playerStateId: string | null;

  // Authoritative Entity Tables (Normalized by ID — Zero Embedded Cross-Entity Objects)
  states: Record<string, StateEntityV3>;
  cities: Record<string, CityEntityV3>;
  npcs: Record<string, NPCEntityV3>;
  armies: Record<string, ArmyEntityV3>;
  navies: Record<string, NavyEntityV3>;
  airForces: Record<string, AirForceEntityV3>;
  militaryUnits: Record<string, MilitaryUnitEntityV3>;
  ships: Record<string, ShipEntityV3>;
  camps: Record<string, CampEntityV3>;
  carriers: Record<string, CarrierEntityV3>;
  wars: WarEntityV3[];
  battles: Record<string, BattleEntityV3>;
  alliances: AllianceEntityV3[];
  companies: CompanyEntityV3[];
  dynasties: Record<string, DynastyEntityV3>;
  theaterCommands: Record<string, TheaterCommandV3>;

  // Subsystem Stores (Single Source of Truth — No Per-State Mirroring)
  globalFinancialSystem: GlobalFinancialSystemV3;
  legislation: {
    lawsById: Record<string, LawRecordV3>;
    nextLawId: number;
  };
  partyV260: PartySystemV3;
  kinV250: KinSystemV3;
  undergroundV250: UndergroundSystemV3;
  disasterV240: DisasterSystemV3;
  scandalV240: ScandalSystemV3;
  summitV230: SummitSystemV3;
  entrepreneurV270: EntrepreneurSystemV3;
  youthV270: YouthEntityV3[];

  // Bounded Logs & Observer State (Persistable)
  chronicle: ChronicleEntryV3[];              // Active Ring Buffer (max 250 detailed)
  chronicleArchives: ChronicleDigestV3[];     // Monthly/Quarterly Digests (max 120)
  actionLedgerV270: ActionLedgerEntryV3[];    // Active Ring Buffer (max 200 detailed)
  actionLedgerRollup: ActionMonthlyRollupV3[];// Aggregated stats for older ticks
  logisticsLog: LogisticsLogEntryV3[];        // Bounded max 100
  intelligenceOps: IntelOpV3[];               // Bounded max 80
  storyHighlights: StoryHighlightV3[];        // Bounded max 80
  watchlistItems: WatchlistItemV3[];
  trackedEntities: string[];                  // Canonical URIs
  watchlistReportTypes: Record<string, boolean>;

  // Deterministic Simulation Counters (ห้ามใส่ wall-clock tickTimesMs ในนี้)
  metrics: {
    coreEvaluations: number;
    totalEventsEmitted: number;
  };
}

export interface StateEntityV3 {
  id: string;
  name: string;
  regimeCategory: string;
  governmentType: string;
  gdpB: number;
  treasuryB: number;
  livingStandardIndex: number;    // 0..100 (Canonical แทน st.livingStandard)
  resources12: {
    oil: number; naturalGas: number; coal: number; ironSteel: number;
    rareEarths: number; copperLithium: number; semiconductors: number;
    foodGrain: number; water: number; timber: number;
    chemicals: number; cleanEnergy: number;
  };
  strategicResources: {
    oil: number; semiconductors: number; rareEarths: number;
    foodGrain: number; cleanEnergy: number;
  };
  techBranches: {
    ai: number; semiconductors: number; aerospace: number; biotech: number;
    energy: number; materials: number; cyber: number; // Canonical แทน undefined
  };
  centralBank: {
    exchangeRateIndex: number;    // Canonical แทน currencyStrengthIndex
    goldTonnes: number;           // Canonical แทน goldReservesTons
    policyRatePct: number;
    underSpeculativeAttackBy: string | null;
  };
  sovereignDebt: {
    totalDebtB: number;
    debtToGdpPct: number;
    bondYieldPct: number;         // Canonical แทน bondYield10YPct
    domesticDebtB: number;        // Canonical แทน domesticHeldB
    foreignDebtB: number;         // Canonical แทน foreignHeldB
  };
  militaryReadiness: {
    overallScore: number;         // Canonical แทน overall
  };
  nuclear: {
    warheads: number;
    defcon: number;
    programProgress: number;      // Canonical แทน programStage
    cyberPower: number;
  };
  underground: {
    secretFundingB: number;       // Canonical แทน foreignFundingB
  };
  legislation: {
    enactedLawIds: string[];      // Normalized IDs ชี้ไป world.legislation.lawsById
    pendingBillIds: string[];
  };
  positions: Record<string, string | null>; // role -> npcId (ห้ามเก็บ NPC object)
  // หมายเหตุ: ห้ามมี st.resources, st._negCacheV230, st._worldRefV260 ใน Authoritative State
}

export interface NPCEntityV3 {
  id: string;
  name: string;
  firstName: string;
  lastName: string;
  birthYear: number;
  alive: boolean;
  stateId: string;
  homeCityId: string;             // Canonical แทน founder.cityId
  currentCityId: string;
  partyId: string | null;
  simTier: 0 | 1 | 2 | 3;
  formalPosition: string;
  formalAuthority: number;
  realInfluence: number;
  competence: number;
  ambition: number;
  loyalty: number;
  integrity: number;
  riskTolerance: number;
  militaryIdeology: string;
  economicIdeology: string;
  politicalIdeology: string;
  politicalTrack: string;
  militaryTrack: string;
  adminTrack: string;
  businessTrack: string;
  relationships: Array<{
    targetId: string;             // Normalized ID
    type: 'ally' | 'friend' | 'rival' | 'enemy' | 'mentor' | 'protege' | 'family' | 'politicalPartner';
    strength: number;
  }>;
  memories: Array<{ tick: number; tagId: number; weight: number }>; // Compact tuple/interned
  actionLogV270: Array<[tick: number, actionCodeId: number, targetId: string | null, summaryStrIdx: number]>;
  careerHistory: Array<{ year: number; role: string; stateId: string }>;
  playerEdited?: boolean;
}

export interface ArmyEntityV3 {
  id: string;
  name: string;
  stateId: string;
  branch: 'ARMY' | 'MARINE' | 'GUARD';
  commanderId: string | null;
  troops: number;                 // บังคับคงอยู่ตลอดชีวิต ห้าม ensureWorldEntityGraph ลบทิ้ง
  campIds: string[];
  carrierIds: string[];
  unitIds: string[];
}
```

## 3. การแก้ปัญหา JSON Round-Trip De-Aliasing และสถาปัตยกรรม Transient Cache

### 3.1 ตารางกำจัด Shared Object References ทั้ง 7,628 จุด

จากการสแกนนิติวิทยาศาสตร์ใน `W4_07`, `R2W4_07` และ `OV_08` พบว่า DAG Aliases ในหน่วยความจำทำให้ Raw JSON บวมถึง **82.78–144.14 MB** และเกิดการแยกขาดของออบเจกต์หลังโหลดเซฟ ตารางต่อไปนี้กำหนดการแปลงทุก Shared Reference ให้เป็น Normalized ID หรือ External `WeakMap` Cache:

| โครงสร้างเดิมที่เป็น Alias / Shared Ref | ผลกระทบเมื่อผ่าน JSON Round-Trip (`v2.7.1`) | แนวทางออกแบบใหม่ใน `v3.0` |
| :--- | :--- | :--- |
| **`st._negCacheV230`** (`L16797–16834`) ฝังออบเจกต์ `head`, `chief`, `hardliner` ครบ 60 รัฐ | สร้าง **Zombie NPC Clones** 60/60 รัฐ, Diverge ทันทีที่ **Tick 181**, กินเซฟ **5.16 MB** @ Y10 | ย้ายไปเก็บใน `RuntimeCache.get(world).negCacheByState` เก็บเฉพาะ `{ tick, headId, chiefId, hardlinerId }`, ตรวจ `getValidNpc` ครบทั้ง 3 ตัว (รวม `hardlinerId`), และ resolve `world.npcs[id]` สดทุกครั้งตอนคืนค่า |
| **`st.resources = st.resources12`** (`L8417`) | แยกเป็น 2 ออบเจกต์อิสระใน 60/60 รัฐ ทำให้การเขียน/อ่านทรัพยากรหลุดซิงก์ | ลบ `st.resources` ออกจาก `StateEntityV3` ทั้งหมด ให้ใช้ `st.resources12` เพียงคีย์เดียว |
| **`world.globalFinance = world.globalFinancialSystem`** และ `recentCurrencyOps = financialTransactionsLog` (`L13267–13268`) | Serialize ซ้ำซ้อน 4 ชุดในไฟล์เซฟและแยกขาดหลังโหลด | ใช้ `world.globalFinancialSystem` และ `financialTransactionsLog` เป็น Canonical เดียว ลบตัวแปร alias ทิ้ง |
| **`state.legislationV230`** (`1.65 MB`) ซ้ำซ้อนกับ **`world.legislationV230`** (`0.82 MB`) | บวมซ้ำซ้อน **2.47 MB** และเสี่ยงสถานะกฎหมายไม่ตรงกัน | `world.legislation.lawsById` เป็นตารางหลักเพียงแหล่งเดียว; `state.legislation.enactedLawIds` เก็บเฉพาะ `string[]` ของ `lawId` |
| **`world._lastDebutNpcsV260`** (`L25993`, `L36191`) ฝัง NPC object ตัวเต็ม | กินขนาดเซฟและสร้าง Zombie NPC Clones | เปลี่ยนเป็น `world.lastDebutNpcIds: string[]` (เก็บเฉพาะ `personId`) |
| **`st._worldRefV260`** (`L31658`) back-pointer ชี้กลับ `world` | เสี่ยง Circular Reference และเป็น `undefined` หลังโหลด | ลบออกจาก `state`; ส่ง `world` เป็นพารามิเตอร์ฟังก์ชันโดยตรง หรือใช้ `WeakMap<State, World>` ที่ผูกใหม่ใน `rebuildTransientCaches` |
| **`_summaryCache` (`49.49 MB`) & `_stateBuckets` (`37.11 MB`)** | กิน **60.1%** ของ Raw RAM Footprint (`86.6 MB`) และทำให้ V8 Heap พุ่งเกือบ 1 GB | ย้ายออกจาก `world` ไปเก็บใน Module-level `const WORLD_RUNTIME_CACHES = new WeakMap()` โดยเก็บเฉพาะ scalar metrics และ ID arrays (`cityIds`, `npcIds`) ห้ามเก็บ object references ซ้ำ |
| **Reentrancy Guard Flags** (`_inEnsureDeepV150`, `_inTick160`, `_inHandleSuccessionV250`, `_inSyncLegacyParliamentV260`) | เสี่ยงค้าง `true` ข้ามเซฟหากเกิด exception และล็อกระบบตายถาวร | ย้ายออกจาก `world` ไปเก็บใน `WORLD_RUNTIME_CACHES.get(world).reentrancyGuards` และบังคับครอบด้วย `try { ... } finally { guards.flag = false; }` ทุกจุด |

### 3.2 กฎ `_cache` Convention และการแยก Runtime Profiler / Determinism

1. **Strict `_` Prefix Exclusion Rule:** ฟิลด์ใดก็ตามบน `world` หรือ entity ที่ขึ้นต้นด้วย `_` (เช่น `_cache`, `_powerCache`, `_reportsCache`, `_negCacheV230`, `_summaryCache`, `_stateBuckets`, `_in*`, `_deepGraphTick`, `_worldRef*`) ถือเป็น **Transient Runtime Data** 100% ห้ามใช้เก็บ Authoritative State ที่ส่งผลต่อผลลัพธ์จำลอง และจะถูกตัดทิ้งอัตโนมัติใน Single-Pass Replacer ตอน Save
2. **External Performance Profiler (ปิด Wall-Clock Leak `R2W4-07-05`):** ย้าย `world.metrics.tickTimesMs` ออกจาก `world` ไปเก็บใน `EngineProfiler.get(world).tickTimesMs` (นอก `world`) และวัดเวลาที่ชั้นนอกสุดของ `stepDay` เพื่อให้เห็น True Tick Latency 100% และทำให้ Fresh Run 2 รอบบน Seed เดียวกันได้ JSON ที่ **Bit-Exact 100%**
3. **Deterministic PRNG Hardening (`R2W4-07-05`, `R2W4-07-06`, `OV-08`):**
   - ใน `SeededRNG` (`src/engine.js:430–439`): รองรับ String seed ด้วย FNV-1a hash (ไม่ให้ `'abc'` ยุบเป็น `0`), บังคับ `this.seed = (this.seed + 0x6d2b79f5) >>> 0;` ทุกครั้งเพื่อไม่ให้หลุด Int32, และเก็บ `world.rngState = rng.seed >>> 0` หลังจบ `stepDay`
   - แทนที่ `(world.seed || 2026)` ด้วย `(Number.isFinite(world.seed) ? world.seed : 2026)` ในทุกชั้นของเอนจินเพื่อไม่ให้ `seed = 0` ชนกับ `seed = 2026`
   - ส่งต่อ `rngInstance` ครบทุก Phase ของ `stepDay` (แก้ชั้น v1.6, v2.6, v2.7.0, v2.7.1 ที่เคยเมิน `rngInstance`)
   - แก้ Edit Center (`src/ui.js:4329` และ `L4811`) จาก `new Engine.SeededRNG(Date.now())` เป็น `new Engine.SeededRNG(((world.seed >>> 0) ^ Math.imul(world.tick + 1, 2654435761) ^ Math.imul(world.nextId + 1, 2246822519)) >>> 0)`

### 3.3 Single-Pass Safe Serializer (กำจัด Double-Serialize Freeze และรองรับ Cycle/Non-JSON)

แทนที่ `JSON.parse(JSON.stringify(world))` (Double-Serialization ที่บล็อก Main Thread **912–3,394 ms**) ด้วย Single-Pass `JSON.stringify` พร้อม `WeakSet` Ancestor Stack (ตรวจจับเฉพาะ True Cycle ไม่ใช่ DAG) และตัวแปลง `Set`/`Map`/`BigInt`:

```js
/**
 * Single-Pass Lossless Serializer (Zero Double-Clone, Zero Mutation of Live World)
 * @param {WorldStateV3} world
 * @returns {{ json: string, stringTable: string[], warnings: string[] }}
 */
function serializeWorldSinglePassV3(world) {
  const stringTable = [];
  const stringToIdx = new Map();
  const warnings = [];
  const ancestors = []; // Track active path สำหรับตรวจจับ True Circular Reference เท่านั้น

  function internString(str) {
    if (typeof str !== 'string' || str.length < 12) return str;
    let idx = stringToIdx.get(str);
    if (idx === undefined) {
      idx = stringTable.length;
      stringTable.push(str);
      stringToIdx.set(str, idx);
    }
    return idx;
  }

  const replacer = function (key, value) {
    // 1. ตัด Transient Runtime Caches และ Reentrancy Flags ทั้งหมดทิ้งทันที
    if (key && key.charCodeAt(0) === 95 /* '_' */) return undefined;
    // 2. ตัด Derived UI/Power Breakdown ที่คำนวณคืนได้ 100% บน Load
    if (key === 'powerModel' || key === 'powerSources' || key === 'whyPowerBreakdown' || key === 'powerNetworks') {
      return undefined;
    }
    // 3. ป้องกัน Non-JSON Types ไม่ให้พังหรือหายเงียบ (R2W4-07-07)
    if (typeof value === 'bigint') return Number.isSafeInteger(Number(value)) ? Number(value) : value.toString();
    if (typeof value === 'number' && !Number.isFinite(value)) return 0; // กัน NaN/Infinity รั่วลงไฟล์เซฟ
    if (value instanceof Set) return { __w26Type: 'Set', values: Array.from(value) };
    if (value instanceof Map) return { __w26Type: 'Map', entries: Array.from(value.entries()) };
    if (typeof value === 'function') return undefined;

    // 4. Intern สตริงซ้ำใน actionLogV270 tuples เพื่อลดขนาด Payload
    if (key === 'actionLogV270' && Array.isArray(value)) {
      return value.map(item => {
        if (Array.isArray(item)) {
          return [item[0], item[1], item[2], typeof item[3] === 'string' ? internString(item[3]) : item[3]];
        }
        return [item.tick || 0, item.actionCode || 0, item.targetId || null, internString(item.summary || '')];
      });
    }

    // 5. True Circular Reference Guard (Stack-based ไม่ติด false-positive จาก DAG)
    if (value !== null && typeof value === 'object') {
      while (ancestors.length > 0 && ancestors[ancestors.length - 1] !== this) {
        ancestors.pop();
      }
      if (ancestors.includes(value)) {
        warnings.push(`Circular reference stripped at key "${key}"`);
        return undefined;
      }
      ancestors.push(value);
    }
    return value;
  };

  const json = JSON.stringify(world, replacer);
  return { json, stringTable, warnings };
}
```

## 4. สถาปัตยกรรม `migrateWorld(world)` แบบ Versioned, Idempotent และ Non-Destructive

ยกเลิกการห่อ `migrateWorld` แบบ Monkey-Patch ซ้อนกัน 9 ชั้น (`L10176` ถึง `L40726`) ที่ทำให้ `validateAndHealWorld` รันกลางสายและฟังก์ชัน initializer ทำงานซ้ำโดยไม่มี Version Guard แล้วเปลี่ยนเป็น **3-Stage Deterministic Migration Pipeline** ดังนี้:

```text
Raw JSON / Legacy World
   │
   ▼
[Stage 1: sanitizeWorldSchema(world)]
   ├─ บังคับ Container หลักให้ครบ (states, cities, npcs, camps, carriers, wars, companies, alliances, metrics, convoys, sorties)
   ├─ ลบ null / non-object entries ออกจาก npcs, cities, camps, wars (แก้ 13 Torture Crashes)
   ├─ ตรวจ sub-fields ของ partyV260, summitV230, kinV250, disasterV240 (กัน PTY_NaN)
   ├─ ซ่อม NaN / Infinity บน tick, seed, year, dayOfYear, gdpB, treasuryB ด้วย Number.isFinite
   └─ ปิดพรรคกำพร้า (Orphan Parties ที่ stateId ไม่มีใน world.states)
   │
   ▼
[Stage 2: Monotonic Versioned Migrations (รันเฉพาะเมื่อ world.schemaVersion < 3)]
   ├─ detectLegacySchemaVersion(world) -> แปลง version เก่าเป็น schemaVersion: 0 | 1 | 2 | 3
   ├─ v0 -> v1 (Pre-v1.7 -> v1.7+): เติม companies, resources12, deep profile เฉพาะฟิลด์ที่ขาด (Merge-Only)
   ├─ v1 -> v2 (v2.0 -> v2.7.1): ยุบ EU legacy หากมี, เติม v2.1–v2.7.1 stores เฉพาะที่ขาด, แปลง political_partner -> politicalPartner
   ├─ v2 -> v3 (v2.7.1 -> v3.0):
   │     • ยุบ st.resources -> st.resources12 & ลบ st.resources
   │     • Normalize state.legislationV230 -> world.legislation.lawsById + state.legislation.enactedLawIds
   │     • ลบ world.globalFinance alias, _negCacheV230, _worldRefV260, _in* flags
   │     • เติม st.techBranches.cyber, st.resources12.cleanEnergy, sd.domesticDebtB/foreignDebtB, ri.prestigeScore เฉพาะเมื่อ undefined
   │     • บันทึก world.schemaVersion = 3 และ world.version = ENGINE_VERSION
   └─ **ถ้า world.schemaVersion === 3 แล้ว ข้าม Stage 2 ทั้งหมด 100% (Zero State Mutation!)**
   │
   ▼
[Stage 3: rebuildTransientCaches(world)]
   ├─ สร้าง/รีเซ็ต WeakMap Runtime Caches (_summaryCache, _stateBuckets, militaryUnitsByState, parentArmyMap, negCacheByState)
   ├─ คำนวณ Derived UI/Power Breakdowns แบบ Read-Only โดยไม่แตะ realInfluence หรือคิว stagger ของ stepDay
   └─ validateAndHealWorld(world, { readOnlyCheck: false, nonDestructive: true }) รันท้ายสุดเพียงครั้งเดียว
```

### 4.1 กฎ Non-Destructive Preservation (ห้ามเขียนทับสถานะโลกที่วิวัฒนาการแล้วเด็ดขาด)

ทุกฟังก์ชันใน Stage 2 และ Runtime Initializers ต้องปฏิบัติตามกฎ **Never-Overwrite Contract** เพื่อหยุดความเสียหายทั้ง 7 ระบบที่พบใน `W4-07-03` และ `R2W4-07-02`:

| ระบบที่เคยถูกเขียนทับหลัง Reload | บั๊กเดิมใน `v2.7.1` | กฎ Non-Destructive ใน `v3.0` |
| :--- | :--- | :--- |
| **NATO / Alliance Members & `publicApprovalPct`** | `evaluateStateAllianceCalculusV210` (`L14499`) รันทับใน `migrateWorld` ทำให้ `ALLIANCE_NATO` เสียสมาชิก (`19 → 18`) | ห้ามเรียก `evaluateStateAllianceCalculusV210` ใน `migrateWorld` เด็ดขาด; เติม `publicApprovalPct` ด้วย `??=` เฉพาะตอนสร้างสมาชิกใหม่ครั้งแรกเท่านั้น |
| **Strategic Resources (`oil`, `semiconductors`, `rareEarths`, `foodGrain`)** | `ensureStateDeepProfileV170` (`L8419–8422`) คัดลอก `resources12` ทับ `strategicResources` ล้างผลสงคราม/คว่ำบาตรใน 30–31/60 รัฐ | ใช้ `st.strategicResources.oil ??= st.resources12.oil` (Nullish Assignment) เท่านั้น ห้ามเขียนทับค่าที่มีอยู่แล้ว |
| **AirForce `countsByRole` & Army `troops` / `militaryUnits`** | `ensureDeepMilitaryGraphV150` (`L5181`, `L5547`) รีเซ็ต `countsByRole` ใน 12 รัฐ และบวม `armies` 5.16x; `ensureWorldEntityGraph` (`L4683`) ลบ `army.troops` | ใส่ guard `if (world.schemaVersion >= 3 && hasValidMilitaryGraph(world)) return;`, ใน `ensureWorldEntityGraph` ใช้ Merge-Only (`{ ...prev, ...patch, troops: prev.troops ?? calcCampTroops(campIds) }`) |
| **City `nationalSteppingStoneScore`** | `ensureRegionalParliamentsAndGovernorsV210` (`L13644`) เขียนทับคะแนนใน 144–153 เมือง | ใช้ `rp.nationalSteppingStoneScore ??= computeInitialSteppingStone(c)` เท่านั้น |
| **Company `strategicImportance` / `politicalInfluence` / `governmentRelations`** | `enrichCompaniesConnectionV200` (`L12077–12088`) เขียนทับ 35–40 บริษัทและตั้ง `ceo._powerDirty = true` | ข้ามบริษัทที่มีฟิลด์ครบแล้ว (`if (Number.isFinite(co.strategicImportance)) continue;`) และห้ามตั้ง `_powerDirty = true` ระหว่าง migration |
| **NPC `realInfluence` & Stagger Queue** | `ensureWorldSystemsV200` (`L12557`) + `analyzeStatePowerNetwork` (`L10618`) บังคับคำนวณครบ 60 รัฐแซงคิว stagger เปลี่ยนค่า NPC **1,747–1,751 คน** | ห้ามเรียก `analyzeStatePowerNetwork` ใน `migrateWorld` สำหรับโลกที่ `schemaVersion >= 2` และมี `realInfluence` อยู่แล้ว ให้ปล่อยเป็นหน้าที่ของรอบ stagger ปกติใน `stepDay` |
| **Relationship Enum (`politicalPartner`)** | `ensureNPCPowerModelV200` (`L10386`) แปลง `political_partner` → `politicalPartner` 922–976 รายการ ทำให้สูตรอำนาจสลับข้าง | สร้างเป็น `'politicalPartner'` ตั้งแต่ต้นที่ `L34558`, แก้ `L9119` ให้รับ `'politicalPartner'`, และรันแปลงของเก่าครั้งเดียวใน Migration `v1 → v2` |

### 4.2 สัญญาการซ่อมแซมใน `sanitizeWorldSchema(world)` (ปิด 13 `TypeError` + Silent `NaN`)

```js
function sanitizeWorldSchema(w) {
  if (!w || typeof w !== 'object') throw new Error('Invalid world payload: expected Object');

  // 1. Numeric Primitives Healing (กัน NaN / Infinity แพร่กระจายเงียบ)
  w.tick = Number.isFinite(w.tick) && w.tick >= 0 ? Math.floor(w.tick) : 0;
  w.seed = Number.isFinite(w.seed) ? (w.seed >>> 0) : 202611717;
  w.rngState = Number.isFinite(w.rngState) ? (w.rngState >>> 0) : w.seed;
  w.year = Number.isFinite(w.year) ? Math.floor(w.year) : 2026 + Math.floor(w.tick / 365);
  w.dayOfYear = Number.isFinite(w.dayOfYear) && w.dayOfYear >= 1 && w.dayOfYear <= 366
    ? Math.floor(w.dayOfYear) : (w.tick % 365) + 1;
  if (typeof w.dateString !== 'string' || w.dateString.includes('NaN') || w.dateString.includes('null')) {
    w.dateString = formatDateFromYearDay(w.year, w.dayOfYear);
  }
  w.nextId = Number.isFinite(w.nextId) && w.nextId > 0 ? Math.floor(w.nextId) : 10000;

  // 2. Top-Level Containers Guarantee
  const dictKeys = ['states', 'cities', 'npcs', 'camps', 'carriers', 'armies', 'navies', 'airForces', 'militaryUnits', 'ships', 'battles', 'dynasties', 'theaterCommands'];
  for (const k of dictKeys) {
    if (!w[k] || typeof w[k] !== 'object' || Array.isArray(w[k])) w[k] = {};
    // Strip null / non-object entries (แก้ Torture Cases #11, #12)
    for (const id of Object.keys(w[k])) {
      if (!w[k][id] || typeof w[k][id] !== 'object') delete w[k][id];
    }
  }
  const arrKeys = ['wars', 'alliances', 'companies', 'convoys', 'sorties', 'chronicle', 'chronicleArchives', 'actionLedgerV270', 'watchlistItems', 'trackedEntities', 'youthV270'];
  for (const k of arrKeys) {
    if (!Array.isArray(w[k])) w[k] = [];
    else if (k !== 'trackedEntities') w[k] = w[k].filter(item => item !== null && typeof item === 'object');
  }

  // 3. Subsystem Internal Structure Guarantee (แก้ partyV260: {} -> PTY_NaN และ summitV230: {})
  if (!w.metrics || typeof w.metrics !== 'object') w.metrics = { coreEvaluations: 0, totalEventsEmitted: 0 };
  if (!Number.isFinite(w.metrics.coreEvaluations)) w.metrics.coreEvaluations = 0;

  if (!w.partyV260 || typeof w.partyV260 !== 'object') w.partyV260 = {};
  if (!w.partyV260.parties || typeof w.partyV260.parties !== 'object') w.partyV260.parties = {};
  if (!Number.isFinite(w.partyV260.nextPartyId)) w.partyV260.nextPartyId = Object.keys(w.partyV260.parties).length + 1;

  if (!w.summitV230 || typeof w.summitV230 !== 'object') w.summitV230 = {};
  if (!Array.isArray(w.summitV230.talks)) w.summitV230.talks = [];
  if (!w.summitV230.cooldowns || typeof w.summitV230.cooldowns !== 'object') w.summitV230.cooldowns = {};

  // 4. Per-State Critical Sub-Objects & NaN Healing
  for (const st of Object.values(w.states)) {
    if (!st.positions || typeof st.positions !== 'object') st.positions = {};
    if (!Number.isFinite(st.gdpB) || st.gdpB < 0) st.gdpB = 100;
    if (!Number.isFinite(st.treasuryB)) st.treasuryB = 20;
  }

  // 5. Orphan Party Cleanup (ป้องกัน P0 Crash ที่ Year 6 Tick 2192)
  for (const p of Object.values(w.partyV260.parties)) {
    if (p && p.status !== 'DISSOLVED' && !w.states[p.stateId]) {
      p.status = 'DISSOLVED';
    }
  }
  return w;
}
```

## 5. วิศวกรรมลดขนาดไฟล์ Save (`12–17 MB` / Y10 `43.7 MB` → `< 3 MB`) และสถาปัตยกรรม Storage

### 5.1 งบประมาณขนาดไฟล์ Save แยกตามมาตรการ (Measured Baseline vs. Projected v3.0 Budget)

เป้าหมายคือทำให้ไฟล์เซฟ **ไม่ต้องลบข้อมูลหลัก (100% Lossless)** แต่ลดขนาดได้ต่ำกว่า **3.0 MB** ตลอดช่วง Y0 ถึง Y10 ด้วยการกำจัดข้อมูลซ้ำซ้อน + Ring Buffer + String Interning + Gzip Compression:

| องค์ประกอบข้อมูล (Payload Component) | Y0 (`v2.7.1`) | Y10 (`v2.7.1`) | มาตรการวิศวกรรมใน `v3.0` | Y0 (`v3.0` Raw JSON) | Y10 (`v3.0` Raw JSON) |
| :--- | :---: | :---: | :--- | :---: | :---: |
| **`npcs` (รวม `actionLogV270` & `relationships`)** | `9.05 MB` | `21.67 MB` | คง Core State 100% (0% mutation); ลด `actionLogV270` Tier 2–3 จาก 20 → 4 tuples + Intern สตริงซ้ำลง `stringTable`; คง Tier 0–1 ที่ 12 tuples | `5.80 MB` | `7.40 MB` |
| **`states` (`_negCacheV230` + `legislation` + `relations`)** | `5.08 MB` | `10.81 MB` | ตัด `_negCacheV230` (`-5.16 MB`), ตัด `st.resources` alias (`-0.35 MB`), ยุบ `state.legislationV230` เหลือ `enactedLawIds` (`-1.65 MB`) | `2.60 MB` | `3.10 MB` |
| **`cities`** | `1.83 MB` | `1.79 MB` | คงข้อมูลครบ; ตัด derived labels ที่สร้างคืนได้จาก enum | `1.45 MB` | `1.50 MB` |
| **`actionLedgerV270`** | `0.02 MB` | `1.75 MB` | Active Ring Buffer 200 รายการล่าสุด (`~0.24 MB`) + `actionLedgerRollup` สรุปรายเดือน (`~0.04 MB`) | `0.02 MB` | `0.28 MB` |
| **`chronicle` + `chronicleArchives`** | `0.33 MB` | `1.65 MB` | Active Ring Buffer 250 ข่าวล่าสุด (ไม่หั่นเหลือ 100 แบบเดิม) + Digest Archives 120 ชุด + ตัด `BATTLE_AAR` / `Expeditionary` spam (`R2W3-07-08`) | `0.25 MB` | `0.65 MB` |
| **`partyV260` + `kinV250` + `dynasties` + กองทัพ** | `1.80 MB` | `3.20 MB` | เก็บ `dynasties`/`armies`/`ships`/`airForces`/`navies` ครบ 100% (ไม่ลบ); ยุบพรรคกำพร้าและ archive ประวัติเลือกตั้งเก่ากว่า 20 ปี | `1.95 MB` | `2.45 MB` |
| **Unbounded Logs (`battles`, `theaterCommands`, `youthV270`, `scandalV240.archive`, `summitV230.cooldowns`)** | `0.15 MB` | `2.79 MB` | ลบซาก `youthV270` อายุ 22 ที่ convert แล้วทันที; prune `theaterCommands` ของสงครามที่จบเกิน 180 วัน; cap `battles` 60 สมรภูมิล่าสุด + `scandalV240.archive` 80 รายการ; ล้าง cooldowns ที่หมดอายุแล้ว | `0.15 MB` | `0.55 MB` |
| **รวม Uncompressed JSON (`UTF-8`)** | **`15.72 MB`** | **`43.66 MB`** | **ลด Raw JSON ลง 63% โดยไม่เสีย Authoritative State** | **`12.22 MB`** | **`15.93 MB`** |
| **หลังบีบอัด `CompressionStream('gzip')` (Ratio `5.5x–6.5x`)** | *(ไม่ได้บีบ)* | *(ไม่ได้บีบ)* | **Binary Gzip Blob ใน IndexedDB / ไฟล์ `.w26.json.gz`** | **`~1.85 MB`** | **`~2.55 MB`** |

### 5.2 การออกแบบ Chronicle Archival & Ring-Buffer (รักษาประวัติศาสตร์โดยไม่ให้ไฟล์บวม)

1. **Active Chronicle Ring Buffer (`max 250 entries`):** เก็บเหตุการณ์ล่าสุดครบทุกรายละเอียด (`id`, `tick`, `date`, `category`, `headline`, `text`, `entityUris`, `quickBadges`, `deepMetrics`) เมื่อเกิน 250 รายการ ระบบจะย้ายก้อนเก่าสุด 50 รายการเข้า `archiveChronicleBatch()` แทนการลบทิ้ง
2. **Chronicle Archives (`max 120 digests` = ประวัติศาสตร์ 10–20 ปี):** บีบอัดเหตุการณ์เก่าเป็นสรุปเชิงโครงสร้างรายไตรมาส (จำนวนสงคราม, รัฐที่เปลี่ยนระบอบ, ผู้นำที่ขึ้น/ลง, ตัวเลข GDP/ผู้เสียชีวิต และ Top 5 Landmark Events) ซึ่งกินพื้นที่เพียง ~3–4 KB ต่อไตรมาส
3. **Action Ledger Ring Buffer (`max 200 entries` + Monthly Rollup):** เก็บ 200 แอ็กชันล่าสุดแบบละเอียดเพื่อให้ Inspector และ Watchlist ("ใครทำอะไร") ทำงานครบถ้วน และสรุปแอ็กชันเก่ากว่านั้นเป็นตัวนับรายเดือนตาม `(stateId, actorRole, actionCategory)` ใน `actionLedgerRollup` เพื่อหยุดการโต +9,911% (`1.75 MB`)
4. **Watchlist Persistence Guarantee (`R2W3-07-02`, `R2W3-07-05`):** บันทึก `world.watchlistItems`, `world.trackedEntities`, และ `world.watchlistReportTypes` ไว้ใน Authoritative State เสมอ และบังคับให้ `ensureWatchlistReportChecksV210()` โหลดค่าจาก `world.watchlistReportTypes` กลับเข้า `uiState.watchCheckedGroups` ทุกครั้งหลังโหลดเซฟ

### 5.3 สถาปัตยกรรม Compression + IndexedDB Primary + `localStorage` Fallback + File Export/Import

#### 1. Compression Layer (`GzipCodec`)
ใช้ Web Streams API มาตรฐานของเบราว์เซอร์ยุคใหม่ (`CompressionStream('gzip')` / `DecompressionStream('gzip')` ซึ่งรองรับใน Chrome 80+, Edge 80+, Firefox 113+, Safari 16.4+) และมี fallback เป็น pure-JS LZ-string / uncompressed JSON เฉพาะเบราว์เซอร์เก่าที่ไม่มี `CompressionStream`:

```js
const SaveCodecV3 = {
  async compressString(utf8Str) {
    const rawBytes = new TextEncoder().encode(utf8Str);
    if (typeof CompressionStream === 'function') {
      const cs = new CompressionStream('gzip');
      const writer = cs.writable.getWriter();
      writer.write(rawBytes);
      writer.close();
      const compressedBuf = await new Response(cs.readable).arrayBuffer();
      return { bytes: new Uint8Array(compressedBuf), compression: 'gzip', rawLength: rawBytes.byteLength };
    }
    return { bytes: rawBytes, compression: 'none', rawLength: rawBytes.byteLength };
  },

  async decompressBytes(uint8Bytes, compression) {
    if (compression === 'gzip' && typeof DecompressionStream === 'function') {
      const ds = new DecompressionStream('gzip');
      const writer = ds.writable.getWriter();
      writer.write(uint8Bytes);
      writer.close();
      return await new Response(ds.readable).text();
    }
    return new TextDecoder().decode(uint8Bytes);
  },

  async sha256Hex(uint8Bytes) {
    if (typeof crypto !== 'undefined' && crypto.subtle) {
      const hashBuf = await crypto.subtle.digest('SHA-256', uint8Bytes);
      return Array.from(new Uint8Array(hashBuf)).map(b => b.toString(16).padStart(2, '0')).join('');
    }
    // Lightweight fallback FNV-1a 64-bit hex สำหรับ non-HTTPS / Node environments
    let h1 = 0x811c9dc5;
    for (let i = 0; i < uint8Bytes.length; i++) h1 = Math.imul(h1 ^ uint8Bytes[i], 0x01000193);
    return ('fnv_' + (h1 >>> 0).toString(16).padStart(8, '0'));
  }
};
```

#### 2. Primary Storage: IndexedDB (`World2026_DB_v3`)
- **Database Name:** `World2026_DB_v3` (version `1`)
- **Object Store:** `saveSlots` (`keyPath: 'slotId'`)
- **Record Schema:** `{ slotId, savedAtIso, meta, compression, checksumSha256, payloadBlob: Uint8Array }`
- **Slots มาตรฐาน:** `'autosave_latest'`, `'slot_1'`, `'slot_2'`, `'slot_3'` (แสดงขนาดจริง, วันที่ในเกม, เวอร์ชัน และเวลาเซฟบน UI)
- **Zero Silent Catch:** หาก IndexedDB ถูกปิด (เช่น Private Browsing บางรุ่น) ให้ fallback ไป `localStorage` เฉพาะเมื่อ payload บีบอัดแล้ว `< 3.8 MB` (UTF-16 safe limit) หากยังเกินโควตาหรือเกิด `QuotaExceededError` **ห้ามกลืน error เด็ดขาด** ต้องแสดง Modal/Toast แจ้งสาเหตุจริงพร้อมปุ่ม **"ดาวน์โหลดไฟล์ Save (.w26.json.gz) ลงเครื่องทันที"**

#### 3. Safe File Export & Atomic File Import (`src/ui.js`)
- **Export (`btnSaveWorldJson`):**
  - ใช้ชื่อไฟล์แบบไดนามิก: ``World2026_v${Engine.VERSION}_${world.dateString}_seed${world.seed}.w26.json.gz`` (หรือ `.json` เมื่อผู้ใช้เลือก Plain JSON Export)
  - แก้ Blob URL Race Condition (`R2W3-01-03`): แนบ `<a style="display:none">` เข้า `document.body`, เรียก `a.click()`, ลบ element ออก, และหน่วง **`setTimeout(() => URL.revokeObjectURL(url), 5000)`** เพื่อให้ Safari/Firefox/Android WebView ดาวน์โหลดไฟล์ครบ 100%
- **Import (`btnImportWorldFile` + `<input type="file" accept=".json,.gz,.w26">`):**
  1. อ่านไฟล์เป็น `ArrayBuffer` ตรวจ Magic Bytes (`0x1f 0x8b` = Gzip → แตกไฟล์ด้วย `DecompressionStream`, อื่นๆ → decode UTF-8 JSON)
  2. ตรวจ `checksumSha256` (หากเป็น `SaveEnvelopeV3`) และ `JSON.parse` ลงตัวแปรชั่วคราว **`candidateWorld`** (ห้ามเขียนทับ `world` ปัจจุบันก่อนผ่าน validation!)
  3. Rehydrate `stringTable` + `__w26Type` (`Set`/`Map`) แล้วรัน `Engine.migrateWorld(candidateWorld)` ภายใน `try/catch` ที่รายงาน error ละเอียดให้ผู้ใช้หากไฟล์เสียหาย
  4. **Atomic Swap & Full UI Cache Invalidation (`W3-01-06`, `R2W3-01-03`, `R2W3-07-05`):**
     - แทนที่ `world = candidateWorld`
     - เรียก `invalidateWorldUiCaches()`: ล้าง `MS.baseKey = ''`, `_cachedLinkTokens = null`, `_cachedLinkTick = -1`, `dlMapSearch`, รีเซ็ต `uiState.watchCheckedGroups = { ...world.watchlistReportTypes }`
     - เรียก `renderAll()` และกู้คืน `startSimulationLoop()` หากก่อนโหลดกำลังเดินเวลา

## 6. แผนการทดสอบและเกณฑ์ตรวจรับอัตโนมัติ (Automated Verification & Regression Gates)

ต้องเพิ่มชุดทดสอบ 4 ไฟล์ใน `tests/` และบังคับผ่าน 100% ก่อนปล่อยแพตช์ `v3.0` (ห้ามใช้ `ok(true)`, `typeof`-only หรือ Vacuous OR แบบเดิมใน `W4-09-06`):

1. **`tests/test_schema_contract.js` (ปิดจุดบอด `R2W4-09-02..05` & `R2W4-09-08`):**
   - สแกน AST/Runtime ข้าม `src/engine.js` และ `src/ui.js` ยืนยันว่าไม่มีการอ้างถึงฟิลด์ที่ถูกยกเลิก (`currencyStrengthIndex`, `goldReservesTons`, `bondYield10YPct`, `rulingCoalitionSeats`, `legislationV230.enacted`, `sr.food`, `mr.overall`, `founder.cityId`, `f.otherHouseId`, `political_partner`, `st.resources`)
   - เดินเกม 365 วันแล้วตรวจข้อความ `chronicle` และผลเรนเดอร์ Deep Chronicle ทุกหมวด (รวม 8 หมวดการรบ) ต้องมีคำว่า `"undefined"` หรือ `"NaN"` เท่ากับ **0 รายการ** และ `army.troops > 0` ครบ 100% หลัง Day 4
2. **`tests/test_saveload_lossless_determinism.js` (ปิดจุดบอด `W4-09-03`, `W4-07-02..03`, `R2W4-07-01..02`):**
   - ทดสอบข้าม 3 Seeds (`202611717`, `42`, `999999`): รัน `180 ticks → serializeWorldSinglePassV3 → gzip → gunzip → parse → migrateWorld → +180 ticks` เทียบกับ Uninterrupted `360 ticks`
   - **Hard Gate:** `canonicalDiff(reloaded360, base360) === 0` (0 NPCs diverged, 0 Alliance member changes, 0 relationship renames), `migrateWorld(migrateWorld(w))` มี SHA-256 ตรงกัน 100%, และ `seed = 0` ให้ผลลัพธ์ต่างจาก `seed = 2026`
3. **`tests/test_migrate_torture.js` (ปิดจุดบอด `W4-07-04`, `R2W4-07-04`, `R2W4-07-07`):**
   - ทดสอบ Real Legacy Save Fixtures (v1.6 missing `companies`, v2.0 รวม EU, v2.3, v2.5, v2.6, v2.7.0) + 29 Corrupted/Partial Payloads (`partyV260: {}`, `summitV230: {}`, `null` entries, `NaN` primitives, circular refs, `Set`/`Map`/`BigInt`)
   - **Hard Gate:** `0` uncaught `TypeError`, `0` `NaN`/`Infinity` หลัง `migrateWorld` + 30 ticks `stepDay`
4. **`tests/test_payload_size_budget.js` (ปิดจุดบอด `W4-07-01`, `R2W3-07-02`, `OV-08`):**
   - วัดขนาดและเวลาที่ Day 0, Day 365, และ Year 10 (3,650 ticks)
   - **Hard Gate:** Gzipped Save `< 3.0 MB` ทุกช่วงเวลา (Y0 `< 1.8 MB`, Y10 `< 2.8 MB`), Single-Pass Serialize `< 150 ms`, และ Watchlist (`watchlistItems`, `trackedEntities`, `watchlistReportTypes`) คงอยู่ 100% หลัง Reload
