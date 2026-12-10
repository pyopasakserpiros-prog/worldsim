# IDEA-09 — ห้องทดลองประวัติศาสตร์คู่ขนานของพระเจ้า: Counterfactual Branching & Butterfly-Effect Diff Lab (World 2026 v3.0+)

**รหัสเอกสาร:** `IDEA-09` (Wave 7 — New Ideas & v3.0+ Living-World Vision Blueprint)  
**บทบาทผู้จัดทำ:** Lead Sandbox Architecture Designer (`IDEA-09`)  
**สถานะเอกสาร:** Implementation-Ready Design & Architecture Specification (Read-Only — ไม่มีการแก้ไขไฟล์ใดใน `world2026_dev/`)  
**เอกสารสถาปัตยกรรมอ้างอิง:** `OV_06` (UI/UX, Observer & Edit Hub), `OV_08` (Performance, Memory & Save/Load Sustainability), `DEV_03` (Unified Schema & Save/Load v3.0), `DEV_05` (Pure Observer & Safe God-Sandbox Edit Hub), `DEV_06` (Unified `WorldEventBus` & 9-Phase Tick Pipeline), และ `DEV_10` (`AGENTS.md` 5 Hard Locks)  
**วันที่จัดทำ:** 11 ธันวาคม 2026

## 1. ความฝันสูงสุดของเกม God-Sandbox: เปลี่ยน World 2026 ให้เป็นห้องปฏิบัติการประวัติศาสตร์คู่ขนาน (The Ultimate God-Sandbox Dream)

แก่นแท้ที่ทำให้เกมจำลองโลกแบบ Pure Observer อย่าง World 2026 แตกต่างจากเกมวางแผนกลยุทธ์ทั่วไป (Grand Strategy) ไม่ใช่การนั่งคลิกสั่งกองทัพทีละหน่วยหรือบริหารภาษีรายวัน แต่คือ **ความสุขทางปัญญาและความตื่นตาตื่นใจเชิงวิทยาศาสตร์ของปรัชญา "Tweak & Watch" (ขยับเพียงหนึ่งจุด แล้วเฝ้าดูประวัติศาสตร์ทั้งโลกพลิกผัน)** ในรุ่น `v2.7.1` แม้ผู้เล่นจะมี Edit Hub สำหรับแก้ไขตัวแปรโลก แต่เมื่อแก้ไขแล้ว "เส้นเวลาเดิม" จะถูกเขียนทับหายไปทันที ทำให้ผู้เล่นไม่สามารถพิสูจน์ได้เลยว่า สงครามที่ปะทุขึ้นในอีก 3 ปีข้างหน้า เงินเฟ้อที่พุ่งทะยาน หรือการล่มสลายของมหาอำนาจ เกิดจากการขยับเพียงครั้งเดียวของตนเอง หรือจะเกิดขึ้นอยู่แล้วตามธรรมชาติของ Seed นั้น

**IDEA-09: ห้องทดลองประวัติศาสตร์คู่ขนานของพระเจ้า (Counterfactual Branching & Butterfly-Effect Diff Lab)** ยกระดับ World 2026 `v3.0+` จาก "ตู้ปลาโลกใบเดียว" ให้กลายเป็น **ห้องปฏิบัติการทดลองภูมิรัฐศาสตร์แบบควบคุมตัวแปรได้เต็มรูปแบบ (Controlled Geopolitical Multiverse Laboratory)** ที่ผสานความงดงามของการสังเกตการณ์บริสุทธิ์เข้ากับความแม่นยำระดับวิทยาศาสตร์ข้อมูล

### 1.1 จินตนาการของการทดลอง "ถ้าหากว่า...?" (Playable "What If?" Laboratory)

ผู้สังเกตการณ์สามารถหยุดเวลาที่จุดใดก็ได้ในประวัติศาสตร์โลก (เช่น วันที่ 14 มีนาคม 2028) กดปุ่ม **"แยกเส้นเวลาทดลอง (Fork Counterfactual Branch)"** แล้วตั้งคำถามที่ท้าทายจินตนาการได้กับทุกประเทศ ทุกผู้นำ ทุกช่องแคบ หรือทุกตัวแปรโลกอย่างไร้ขีดจำกัด:

1. **คำถามด้านช่องแคบและห่วงโซ่อุปทาน:** *"ถ้าช่องแคบยุทธศาสตร์แห่งนี้ไม่ถูกปิดล้อมในช่วงสงคราม ราคาพลังงานโลก เงินเฟ้อของรัฐผู้นำเข้า และผลการเลือกตั้งอีก 2 ปีถัดไปจะเปลี่ยนหน้าประวัติศาสตร์ไปอย่างไร?"*
2. **คำถามด้านบุคคลและผู้ก่อตั้ง (Micro-to-Macro Butterfly Effect):** *"ถ้าผู้ก่อตั้งบริษัทเทคโนโลยีวิสัยทัศน์ไกลคนนี้ไม่ถูกจับกุมในคดีอื้อฉาว หรือถ้านายพลหัวรุนแรงคนนี้ไม่เสียชีวิตจากการลอบสังหาร บริษัทระดับโลกจะถือกำเนิดขึ้นหรือไม่ และสมดุลอำนาจในรัฐสภาจะพลิกขั้วไปทางไหน?"*
3. **คำถามด้านนโยบายการเงินมหภาค:** *"ถ้าธนาคารกลางของประเทศนี้ตัดสินใจปรับขึ้นอัตราดอกเบี้ยนโยบายเร็วขึ้น 6 เดือนก่อนเกิดแรงกดดันค่าเงิน จะสามารถสกัดวิกฤตผิดนัดชำระหนี้และการรัฐประหารที่ตามมาได้จริงหรือไม่?"*
4. **คำถามด้านการทูตและพรมแดน:** *"ถ้ามาตรการคว่ำบาตรทางเศรษฐกิจชุดนี้ถูกยกเลิกก่อนฤดูหนาว หรือถ้าสองประเทศเพื่อนบ้านลงนามพันธมิตรป้องกันร่วมกันแทนที่จะเป็นคู่ขัดแย้ง แนวร่วมต้านทานจะเปลี่ยนรูปร่างอย่างไรในอีก 10 ปี?"*

### 1.2 หลักปรัชญาการออกแบบที่ห้ามละเมิด (Non-Negotiable Design Pillars)

1. **Pure God-Sandbox "Tweak & Watch" 100%:** ห้องทดลองนี้ไม่มีระบบคะแนน ไม่มีภารกิจชนะ/แพ้ ไม่มีไมโครแมเนจเมนต์ระหว่างการรันคู่ขนาน ผู้ใช้ทำหน้าที่เป็น **นักวิทยาศาสตร์ผู้ตั้งสมมติฐาน** ขยับตัวแปร ณ จุดแยก (`t = t0`) ผ่าน `applyGodEdit()` เพียงครั้งเดียว (หรือชุดการแก้ไขที่ตั้งใจ) จากนั้นปล่อยให้ **เส้นเวลา A (สายควบคุม — Control Timeline)** และ **เส้นเวลา B (สายทดลอง — Experiment Timeline)** เดินหน้าด้วย AI ออร์แกนิก 100% เคียงข้างกัน
2. **100% Bit-Exact Determinism & Genuine Butterfly Effect:** ด้วยรากฐาน Unified Schema v3 (`DEV_03`) และ `SeededRNG` ที่ปลอด wall-clock leak (`OV_08`) หากผู้ใช้แยกเส้นเวลา A และ B แล้ว **ไม่แก้ไขตัวแปรใดเลย** ทั้งสองเส้นเวลาจะเดินหน้าครบ 10 ปีโดยมีค่าต่างกัน **0 ไบต์ (Bit-Identical 100%)** ดังนั้นความแตกต่างแม้เพียง 0.01% ที่ปรากฏบนจอเมื่อมีการแก้ไข 1 จุด จึงเป็น **ปรากฏการณ์ผีเสื้อขยับปีก (Butterfly Effect) ของจริง 100%** ไม่ใช่สัญญาณรบกวนจาก RNG
3. **100% Strict Neutrality (ไร้รัฐตัวเอก ไร้อคติ ไร้สคริปต์บังคับ):** ห้องทดลองทำงานสมมาตรครบทั้ง 60 รัฐ, 474 เมือง, ทุกช่องแคบ, ทุกบริษัท และทุกตัวละคร ไม่มีกรณีพิเศษสำหรับ `'TH'` หรือมหาอำนาจกลุ่มใดกลุ่มหนึ่ง และการ์ดสูตรการทดลอง (Experiment Preset Cards) ทุกใบเป็นแม่แบบที่ผู้ใช้ต้องเลือกกดใช้และเลือกเป้าหมายเองเท่านั้น ห้ามระบบทริกเกอร์เองในโหมดสังเกตการณ์ปกติ
4. **Non-Destructive Multiverse Exploration & Optional Promotion:** การทดลองทั้งหมดไม่แตะต้องเส้นเวลาหลักที่ผู้ใช้กำลังดูอยู่จนกว่าผู้ใช้จะตัดสินใจกด **"ย้ายเข้าสู่เส้นเวลานี้ (Promote Branch to Active World)"** พร้อมกล่องยืนยันชัดเจน ทำให้ผู้ใช้กล้าทดลองสมมติฐานสุดขั้วได้โดยไม่ต้องกลัวเซฟหลักพัง

### 1.3 นวัตกรรมเสริมที่ต่อยอดจากจินตนาการพื้นฐาน (Beyond-the-Prompt Innovations)

เพื่อยกระดับประสบการณ์การทดลองให้เหนือกว่าการเทียบตารางตัวเลขธรรมดา IDEA-09 เพิ่มกลไกเฉพาะทาง 3 ประการ:
1. **ตัวตรวจจับจุดเปลี่ยนไร้หวนกลับ (Point-of-No-Return / Inflection Detector):** ระบบคำนวณ **Global Divergence Index (`GDI`, 0–100)** ในทุกๆ 30 วัน แล้วชี้ตำแหน่งวันที่เส้นเวลา B เริ่มพุ่งแยกออกจากเส้นเวลา A อย่างมีนัยสำคัญ (เช่น วันที่ดัชนีเบี่ยงเบนกระโดดจาก `1.2` เป็น `14.8` เพราะการผิดนัดชำระหนี้ลุกลามข้ามภูมิภาค)
2. **โหมด "เงาประวัติศาสตร์คู่ขนาน" บนหน้าแฟ้มเอนทิตี (Counterfactual Ghost Overlay):** เมื่อเปิดดูหน้าแฟ้มประเทศ ผู้นำ หรือบริษัทภายใน Lab จะเห็นแถบเทียบเคียงแบบอ่านอย่างเดียว เช่น *"ในเส้นเวลาหลัก: เสียชีวิตปี 2029 (ลอบสังหาร) ➔ ในเส้นเวลาทดลอง: ดำรงตำแหน่งนายกรัฐมนตรีจนถึงปี 2034"*
3. **การเปรียบเทียบเชิงอนุกรม 2 สมมติฐาน (Sensitivity Micro-Sweep):** ผู้ใช้สามารถแตกสายทดลอง B1 และ B2 จากจุดเช็กพอยต์เดียวกัน (เช่น ดอกเบี้ย `+2%` เทียบกับ `+5%`) เพื่อดูเส้นแบ่งความไวของระบบ (Tipping Point) โดยยังคงอยู่ใต้เพดานหน่วยความจำและงบขนาดเช็กพอยต์อย่างเคร่งครัด

## 2. สถาปัตยกรรมทางเทคนิคหลัก (Core Technical Architecture)

สถาปัตยกรรมของ IDEA-09 ออกแบบให้ต่อยอดตรงบนเสาหลักของ `DEV_03` (`SaveEnvelopeV3`), `DEV_05` (`applyGodEdit` & Pure Selectors), `DEV_06` (`WorldEventBus` 9-Phase Pipeline) และ `OV_08` (งบ `< 2.5 MB` / Heap `< 250 MB` / `< 5 ms/tick`) โดยไม่สร้าง Monkey-Patch Wrapper แม้แต่ชั้นเดียว

### 2.1 โครงสร้างโมดูลใหม่ (Zero Monkey-Patching Modular Layout)

| โมดูลใหม่ (`src/multiverse/`) | หน้าที่รับผิดชอบหลัก | สิทธิ์ต่อ Live `world` |
| :--- | :--- | :--- |
| `src/multiverse/snapshot_tree.js` | จัดการต้นไม้เส้นเวลา (`BranchTree`), สร้าง/โหลด Gzip Checkpoint ผ่าน `SaveEnvelopeV3` และ IndexedDB `multiverseCheckpoints` | Read-Only (ผ่าน `serializeWorldSinglePassV3`) |
| `src/multiverse/twin_worker_host.js` | ตัวจัดการ Web Worker ฝั่ง Main Thread (สร้าง Inline Blob Worker สำหรับออฟไลน์ `index.html`, ส่งคำสั่ง, รับความคืบหน้า, ยกเลิกงาน) | ไม่มีสิทธิ์เขียน Live `world` |
| `src/multiverse/twin_worker_runtime.js` | ลูปรัน Timeline A & B คู่ขนานภายใน Web Worker บน `WorldStateV3` อิสระ 2 ชุด พร้อมเก็บ Checkpoint & Trace | ทำงานบน Cloned World ใน Worker เท่านั้น |
| `src/multiverse/divergence_engine.js` | คำนวณ Butterfly-Effect Diff ระดับ Order 1 / 2 / 3, Causal Genealogy, `GDI` และสรุป Top-10 Ripple Events | Pure Function (รับ Snapshot A, B + Trace) |
| `src/multiverse/preset_catalog.js` | คลัง Experiment Preset Cards ที่แปลสมมติฐานเป็นชุดคำสั่งมาตรฐาน `applyGodEdit()` แบบเป็นกลาง 100% | สร้าง Command Spec เท่านั้น |
| `src/selectors/multiverse_selectors.js` | Pure Selectors สำหรับแปลง `DivergenceReportV3` เป็น View-Model ภาษาไทย (Map Diff, Ripple Timeline, Ghost Comparison) | Strict Read-Only + Zero RNG |

### 2.2 Timeline Branching & Lightweight Snapshot Tree (งบ `< 2.5 MB` ต่อ Checkpoint)

ใน `v2.7.1` การเก็บสำเนาโลก 2–3 จุดใน RAM จะกินหน่วยความจำพุ่งทะลุ `300–450 MB` (`OV_08`) และทำให้เบราว์เซอร์ล่ม แต่บน Unified Schema v3 (`DEV_03`) เราออกแบบ **Lightweight Checkpoint Tree + Copy-on-Write Persistence** ดังนี้:

1. **Zero In-Memory Full-World Hoarding:** ใน RAM ฝั่ง Main Thread จะเก็บเฉพาะ **Live World ปัจจุบัน (1 ชุด)** และ **โครงสร้าง Metadata + `DivergenceReportV3` (`< 180 KB`/การทดลอง)** เท่านั้น ตัวสถานะโลกเต็มของจุดแยก (`Root Checkpoint`) และปลายทาง (`Control End`, `Experiment End`) จะถูกบีบอัดด้วย `serializeWorldSinglePassV3` + `CompressionStream('gzip')` (`~1.85–2.45 MB` ต่อจุด ตามงบ `DEV_03 §5.1` ต่ำกว่าเพดาน `2.5 MB`) แล้วจัดเก็บลง **IndexedDB Object Store แยกชื่อ `multiverseCheckpoints`** ในฐานข้อมูล `World2026_DB_v3`
2. **Copy-on-Write Command Delta สำหรับสายทดลอง (`t = t0`):** เมื่อผู้ใช้แตกสาขาจาก `Root Checkpoint (t0)` ระบบ **ไม่จำเป็นต้องเก็บไฟล์เซฟเต็มซ้ำ 2 รอบสำหรับจุดเริ่มต้น** เพราะสถานะเริ่มต้นของ Timeline B คือ `Root Checkpoint (t0)` + `godEditCommands[]` (ขนาดเพียง `1–4 KB`) ที่จะถูกรันผ่าน `applyGodEdit()` ในตอนเปิด Worker เท่านั้น ทำให้ลดพื้นที่จัดเก็บจุดเริ่มต้นได้ทันที **50%**
3. **Bounded Branch Tree Policy (ป้องกันดิสก์และหน่วยความจำบวม):**
   - จำกัดต้นไม้ใน 1 โลกไว้สูงสุด **`MAX_MULTIVERSE_BRANCHES = 8` สาขา** และความลึกสูงสุด **`MAX_BRANCH_DEPTH = 3` ชั้น** (เช่น `Main ➔ Exp A ➔ Sub-Exp A1`)
   - เมื่อเกินเพดาน ใช้ **LRU Eviction** ลบ `endCheckpointBlob` ของการทดลองเก่าสุดที่ไม่ได้ปักหมุด (`pinned: false`) โดยยังคงเก็บ `DivergenceReportV3` (`< 180 KB`) ไว้ให้เปิดย้อนดูสรุปผลได้ (และสามารถกด "คำนวณซ้ำแบบ Deterministic" จาก `Root + Commands` ได้ใหม่ 100% ทุกเมื่อ!)
   - ปุ่ม **"ล้างแคชห้องทดลอง"** แสดงขนาดพื้นที่ IndexedDB จริงที่ใช้ไป และลบเฉพาะ `multiverseCheckpoints` โดยไม่กระทบเซฟหลัก (`saveSlots`)

#### สัญญาข้อมูล `MultiverseBranchNodeV3` และ `BranchTreeManifestV3`

```ts
export interface MultiverseBranchNodeV3 {
  branchId: string;                  // เช่น 'BR_0001' (ภายในเท่านั้น ห้ามแสดงบน UI)
  parentBranchId: string | null;     // null = Root จากเส้นเวลาหลัก
  displayNameTh: string;             // ชื่อภาษาไทยที่ผู้ใช้ตั้งหรือสร้างจาก Preset
  forkTick: number;                  // จุดเวลาเริ่มต้นการทดลอง (t0)
  forkDateString: string;
  horizonDays: 365 | 1825 | 3650;    // 1 ปี / 5 ปี / 10 ปี
  seed: number;                      // Seed เดิมของโลก ณ จุดแยก
  forkRngState: number;              // uint32 rngState ณ t0 (รับประกัน Bit-Exact)
  rootCheckpointKey: string;         // คีย์อ้างอิง Blob Gzip ใน IndexedDB (< 2.5 MB)
  godEditCommands: Array<{           // ชุดคำสั่ง applyGodEdit ที่ใช้สร้างสายทดลอง B
    type: string;
    targetId?: string;
    payload: Record<string, unknown>;
    summaryTh: string;
  }>;
  presetId: string | null;           // อ้างอิง Preset Card ถ้ามี
  status: 'READY' | 'RUNNING' | 'COMPLETED' | 'CANCELLED' | 'ERROR';
  pinned: boolean;
  createdAtIso: string;
  controlEndCheckpointKey: string | null;     // ปลายทางสาย A (gzipped < 2.5 MB)
  experimentEndCheckpointKey: string | null;  // ปลายทางสาย B (gzipped < 2.5 MB)
  reportId: string | null;                    // อ้างอิง DivergenceReportV3 (< 180 KB)
  zeroEditVerified: boolean;                  // ยืนยัน Hash A == Hash B ณ t0 ก่อน applyGodEdit
}
```

### 2.3 Web Worker Background Twin-Runner (รันคู่ขนาน 1 / 5 / 10 ปี โดย UI ลื่นไหล 60 FPS)

เพื่อแก้ปัญหา Main-Thread Freeze ระดับ 39.3 วินาทีที่เคยเกิดขึ้นกับ Benchmark ใน `v2.7.1` (`OV_06`, `OV_08`) การจำลองเส้นเวลา A และ B ต้องทำงานนอก Main Thread 100% บน **Dedicated Web Worker** ที่รองรับทั้งโหมดพัฒนา (`src/`) และ **ไฟล์ออฟไลน์เดี่ยว `index.html`** (ตามโครงสร้าง `tools/build_index.js`):

1. **Single-File Offline `index.html` Inline Worker Bootstrap:** เนื่องจาก World 2026 ต้องเปิดเล่นแบบออฟไลน์ผ่าน `file://` หรือไฟล์ `index.html` เดี่ยวได้ โดยไม่สามารถโหลดไฟล์ Worker แยกข้าม Origin บน `file://` ได้ ตัว `tools/build_index.js` จะห่อโค้ด Engine + `twin_worker_runtime.js` ไว้ใน `<script id="w26-worker-bundle" type="text/plain">` (หรือสร้างจาก `Engine.toWorkerSource()`) แล้วฝั่ง Main Thread สร้าง Worker ผ่าน `URL.createObjectURL(new Blob([workerSrc], { type: 'application/javascript' }))` พร้อมเรียก `URL.revokeObjectURL` หลัง Worker ส่งสัญญาณ `WORKER_READY`
2. **Lockstep Interleaved Twin-Stepping (เดินคู่ขนานแบบก้าวต่อก้าว):**
   - ขั้นที่ 1 (Hydrate & Zero-Edit Integrity Check): Worker แตกไฟล์ `rootCheckpointBytes` (Gzip ➔ UTF-8 JSON) ออกเป็นอ็อบเจกต์อิสระ 2 ชุด คือ `worldA` (Control) และ `worldB` (Experiment) พร้อมสร้าง `WorldEventBus` อิสระ 2 อินสแตนซ์ (`busA`, `busB`) และ `SeededRNG` 2 ตัวที่ตั้งต้นจาก `forkRngState` ตัวเดียวกันทุกบิต
   - ขั้นที่ 2 (Apply Experiment Tweak): Worker เรียก `applyGodEdit(worldB, cmd, { annotateChronicle: true, recordUndo: false, bypassCap: true })` ตามลำดับ `godEditCommands` พร้อมติดแท็ก `causalRootId = 'GOD_EXP_ROOT'` ลงใน `busB` เพื่อติดตามห่วงโซ่เหตุผลระดับ Order 1/2/3 (หาก `godEditCommands.length === 0` จะเข้าสู่โหมด **Bit-Exact Calibration Check** ที่ตรวจว่า `hash(worldA) === hash(worldB)` หลังรันจบ)
   - ขั้นที่ 3 (Chunked Interleaved Loop): Worker เดินเวลาทีละก้อน **`CHUNK_TICKS = 30` วัน** (`stepDay(worldA, rngA, busA)` และ `stepDay(worldB, rngB, busB)`) สลับกัน เพื่อให้สามารถ:
     - เก็บตัวอย่าง **Monthly Micro-Telemetry** (`GDI`, GDP โลก, จำนวนสงคราม, เงินเฟ้อเฉลี่ย, ช่องแคบที่ปิด) แบบสดระหว่างทาง
     - ดักจับ **Landmark Divergence Events** ทันทีในวันเกิดเหตุ (ไม่ต้องรอจบ 10 ปีแล้วค่อยเดาว่าเหตุการณ์เกิดเมื่อไร!)
     - ส่ง `PROGRESS` message กลับ Main Thread ทุก 30 วัน เพื่อให้แถบความคืบหน้าและกราฟ `GDI` สดขยับอย่างลื่นไหล และรับคำสั่ง `CANCEL` หยุดงานได้ภายใน `< 50 ms`
   - ขั้นที่ 4 (Finalize & Immediate GC): เมื่อครบ `horizonDays` (365 / 1,825 / 3,650 วัน) Worker คำนวณ `DivergenceReportV3` ขั้นสุดท้าย บีบอัด `worldA` และ `worldB` เป็น Gzip `Uint8Array` (Transferable Buffer — Zero-Copy กลับ Main Thread!) แล้วทำลายตัวแปร `worldA`/`worldB` และ `worker.terminate()` ทันทีเพื่อคืน RAM ให้ OS 100%

#### ประมาณการเวลารันบนงบ `True ms/tick < 5.0 ms` (`OV_08` Target Budget)

| ระยะเวลาการทดลอง (Horizon) | จำนวน Tick รวม (A + B) | เวลารันใน Web Worker (ที่ `4.0 ms/tick`) | ความลื่นไหลของ UI หลัก | ขนาดรายงาน `DivergenceReportV3` |
| :--- | :---: | :---: | :---: | :---: |
| **1 ปี (ระยะสั้น — Immediate Shock)** | `730 ticks` | **~2.9 วินาที** | 60 FPS (Zero Freeze) | `~45–70 KB` |
| **5 ปี (ระยะกลาง — Election & Domino)** | `3,650 ticks` | **~14.6 วินาที** | 60 FPS + Live Progress | `~90–130 KB` |
| **10 ปี (ระยะยาว — Generational Shift)** | `7,300 ticks` | **~29.2 วินาที** | 60 FPS + Cancelable | `~130–180 KB` |

### 2.4 Butterfly-Effect Divergence Engine (เครื่องยนต์วิเคราะห์ความต่าง 3 ระดับ)

หัวใจที่ทำให้ห้องทดลองนี้ "ฉลาดและเล่าเรื่องประวัติศาสตร์ได้" ไม่ใช่การเอา JSON สองก้อนมา `diff` แบบดิบๆ (ซึ่งจะเต็มไปด้วยตัวเลขยิบย่อยอ่านไม่รู้เรื่อง) แต่คือ **3-Order Causal Divergence Classifier** ที่ผสาน **(ก) Causal Trace จาก `WorldEventBus`** เข้ากับ **(ข) Semantic Structural Diff** ครบ 6 มิติหลักของโลก

#### 1) การจำแนกระดับระลอกคลื่นผีเสื้อ (1st-, 2nd-, and 3rd-Order Classification)

| ระดับระลอกคลื่น (Order) | นิยามเชิงสาเหตุ (Causal Definition) | วิธีตรวจจับใน Engine | ตัวอย่างจริงใน World 2026 |
| :---: | :--- | :--- | :--- |
| **Order 1 (ระลอกชั้นที่ 1 — ผลกระทบโดยตรง)** | เหตุการณ์ที่เกิดบนเอนทิตีเป้าหมายโดยตรง หรือจากสัญญาณ `WorldEventBus` ที่มี `causalDepth <= 2` ภายใน `<= 90` วันหลัง `t0` | ตรวจ `affectedEntityIds` ตรงกับ `godEditCommands` หรือมี `causalOrigin === 'GOD_EXP_ROOT'` ระดับความลึก 1–2 | ช่องแคบเปิดปกติทำให้ `oilPriceIndex` ต่ำกว่าสายควบคุม `-28%`, ผู้ก่อตั้งที่รอดจากการจับกุมตั้งบริษัทชิปใหม่สำเร็จ |
| **Order 2 (ระลอกชั้นที่ 2 — การลุกลามเชิงระบบและปฏิกิริยา AI)** | ผลกระทบข้ามระบบที่เกิดจากกลไกโดมิโน (`Chain 1–6` ใน `DEV_06`) เช่น ตลาดการเงิน, เงินเฟ้อ, การประเมินภัยคุกคาม, การคว่ำบาตร หรือการสืบทอดอำนาจ (`90–730` วัน) | ตรวจการเปลี่ยนทิศทางของตัวแปร Macro/AI (`threatPerception`, `inDebtCrisis`, `sanctionedBy`, `coalitionStability`) ที่แตกต่างกันระหว่าง A กับ B | เงินเฟ้อต่ำกว่าสายควบคุม `-4.8%` ทำให้รัฐบาลเดิมชนะเลือกตั้งแทนที่จะแพ้; ธนาคารกลางขึ้นดอกเบี้ยเร็วช่วยหลีกเลี่ยงการผิดนัดชำระหนี้ |
| **Order 3 (ระลอกชั้นที่ 3 — จุดพลิกผันประวัติศาสตร์เกิดใหม่)** | เหตุการณ์ระดับมหภาคที่ **มีอยู่เพียงเส้นเวลาเดียว (Exclusive Historical Event)** เช่น สงครามที่ถูกยับยั้งหรือปะทุใหม่, พรมแดน/เมืองเปลี่ยนมือ, พันธมิตรแตกหรือตั้งใหม่, ผู้นำรอดชีวิต/ขึ้นสู่อำนาจ, รัฐประหาร/เปลี่ยนระบอบ | เปรียบเทียบ **Set Symmetric Difference (`A Δ B`)** ของเหตุการณ์เชิงโครงสร้าง (`wars`, `city.stateId`, `alliances`, `npc.alive`/`HEAD_OF_STATE`, `regimeCategory`, `companies`) | สงครามภูมิภาคไม่เคยเกิดขึ้นเลย (ช่วยชีวิตทหารและพลเรือน `142,000` คน), ประเทศเพื่อนบ้านไม่เกิดรัฐประหาร, เกิดพันธมิตรเศรษฐกิจใหม่ที่ไม่มีในเส้นเวลาเดิม |

#### 2) สูตรคำนวณดัชนีเบี่ยงเบนโลก (Global Divergence Index — `GDI`, 0–100)

เพื่อให้ผู้ใช้เห็นกราฟการแยกตัวของประวัติศาสตร์ตั้งแต่วันที่ 1 ถึงปีที่ 10 เครื่องยนต์จะคำนวณ `GDI(t)` ทุก 30 วัน (และระดับรายประเทศ `StateDivergenceScore(stateId)` สำหรับระบายสีบนแผนที่) ด้วยสูตรที่ Normalize เป็นกลางครบทุกประเทศ:

$$\text{GDI}(t) = \min\!\left(100,\; 25 \cdot D_{\text{war}} + 25 \cdot D_{\text{border}} + 20 \cdot D_{\text{econ}} + 15 \cdot D_{\text{regime}} + 15 \cdot D_{\text{leader}}\right)$$

โดยองค์ประกอบทั้ง 5 มิติมีค่าในช่วง $[0, 1]$ ดังนี้:
- $D_{\text{war}}$: สัดส่วนสงครามที่แตกต่างกัน (สงครามที่มีเฉพาะใน A หรือเฉพาะใน B บวกส่วนต่างความสูญเสีย)
- $D_{\text{border}}$: สัดส่วนเมืองที่เปลี่ยนประเทศเจ้าของ (`cityA.stateId !== cityB.stateId`) หรือสถานะรัฐที่รวมชาติ/แยกตัวต่างกัน
- $D_{\text{econ}}$: ค่าเฉลี่ยถ่วงน้ำหนักของ $|\Delta \text{GDP\%}|$, ส่วนต่างจำนวนรัฐในวิกฤตหนี้ (`inDebtCrisis`), และส่วนต่างดัชนีราคาโลก (`oilPriceIndex`, `chipPriceIndex`, `grainPriceIndex`)
- $D_{\text{regime}}$: สัดส่วนรัฐที่ระบอบการปกครอง (`regimeCategory`) หรือโครงสร้างพันธมิตร (`alliances` membership) เปลี่ยนไปจากคู่เทียบ
- $D_{\text{leader}}$: สัดส่วนประมุขรัฐ (`HEAD_OF_STATE`) และบุคคลสำคัญระดับ `Tier 0–1` ที่มีสถานะชีวิตหรือตำแหน่งสูงสุดต่างกันระหว่าง A กับ B

#### 3) โครงสร้างสรุปผล `DivergenceReportV3` (Compact & Serializable `< 180 KB`)

```ts
export interface DivergenceReportV3 {
  reportId: string;
  branchId: string;
  forkTick: number;
  endTick: number;
  horizonDays: number;
  isBitExactZeroDiff: boolean;        // true เมื่อ 0 edits และ SHA-256(A) === SHA-256(B)
  inflectionPoint: {                  // จุดเปลี่ยนไร้หวนกลับ (Point of No Return)
    tick: number;
    dateString: string;
    gdiJump: number;
    triggerSummaryTh: string;
  } | null;
  globalSummary: {
    finalGdi: number;                 // 0..100
    worldGdpDeltaB: number;           // GDP โลกสาย B - สาย A
    worldGdpDeltaPct: number;
    warsPrevented: number;            // เกิดใน A แต่ไม่เกิดใน B
    warsSparked: number;              // ไม่เกิดใน A แต่เกิดใน B
    casualtiesDelta: number;          // ยอดผู้เสียชีวิตสาย B - สาย A (ติดลบ = ช่วยชีวิตได้)
    citiesChangedOwner: number;
    regimesDiverged: number;
    alliancesReshaped: number;
    leadersDiverged: number;          // ผู้นำระดับประเทศที่รอด/ตาย/ขึ้นอำนาจต่างกัน
    companiesDiverged: number;
    avgInflationDeltaPct: number;
  };
  gdiSeries: Array<{ tick: number; date: string; gdi: number; gdpDeltaPct: number; activeWarsA: number; activeWarsB: number }>;
  stateDiffs: Record<string, {        // สำหรับ Split-Screen Map Diff Overlay (60 รัฐ)
    stateId: string;
    divergenceScore: number;          // 0..100
    gdpDeltaPct: number;
    inflationDeltaPct: number;
    stabilityDelta: number;
    regimeA: string;                  // แปลเป็นไทยผ่าน TH_ENUM_LABELS ใน Selector
    regimeB: string;
    headANameTh: string;
    headBNameTh: string;
    warStatusChanged: boolean;
    citiesLostOrGained: number;
    allianceDiffCount: number;
  }>;
  borderDiffCities: Array<{           // เฉพาะเมืองที่เปลี่ยนมือต่างกันระหว่าง A กับ B
    cityId: string;
    cityNameTh: string;
    ownerAStateId: string;
    ownerBStateId: string;
    x: number;
    y: number;
  }>;
  chokepointDiffs: Array<{
    chokepointId: string;
    nameTh: string;
    statusA: string;
    statusB: string;
    closedDaysDelta: number;
  }>;
  butterflyRipples: Array<{           // Top 10–25 จุดแยกประวัติศาสตร์สำคัญเรียงตามเวลา
    rank: number;
    tick: number;
    dateString: string;
    order: 1 | 2 | 3;                 // ระลอกคลื่นชั้นที่ 1 / 2 / 3
    domain: 'WAR' | 'ECONOMY' | 'POLITICS' | 'LEADER' | 'ALLIANCE' | 'BORDER' | 'CHOKEPOINT' | 'COMPANY';
    impactScore: number;              // 0..100 สำหรับจัดอันดับ
    headlineTh: string;               // ภาษาไทย 100% ปลอด Raw ID
    timelineATh: string;              // สิ่งที่เกิดขึ้นในเส้นเวลาควบคุม (A)
    timelineBTh: string;              // สิ่งที่เกิดขึ้นในเส้นเวลาทดลอง (B)
    causalChainTh: string;            // คำอธิบายสายโซ่เหตุ-ผลจากจุดแก้ไข
    entityRefs: Array<{ uri: string; labelTh: string }>;
  }>;
}
```

## 3. หน้าจอเอกลักษณ์ของห้องทดลอง (Signature Lab UI Views — ภาษาไทย 100%, ปลอด Raw IDs)

หน้าจอ **ห้องทดลองประวัติศาสตร์คู่ขนาน (แท็บใหม่ `🧪 ห้องทดลองคู่ขนาน` ในแถบนำทางหลักและ Mobile Drawer)** ออกแบบตามมาตรฐาน `OV_06` และ `DEV_05` อย่างเคร่งครัด: ทุกค่าที่แสดงต้องผ่าน `src/selectors/multiverse_selectors.js` แบบ Read-Only, ทุกข้อความผ่าน `escapeHtml()`/`escapeAttr()`, ทุก Enum ผ่าน `TH_ENUM_LABELS`, รองรับหน้าจอมือถือ `360px`, มี `ARIA` และปิดโมดอลด้วยปุ่ม `Escape` ได้ครบ 100% และ **ห้ามแสดง Raw IDs (`CITY_*`, `NPC_*`, `WAR_*`, `BR_*`, `CHK_*`) ให้ผู้เล่นเห็นแม้แต่จุดเดียว**

### 3.1 Split-Screen Map Diff Overlay (แผนที่เปรียบเทียบความต่างสองเส้นเวลา)

พัฒนาต่อยอดจาก Canvas Map Engine เดิม (`src/ui.js` / `src/geo_data.js`) โดยใช้แคชแยก (`MS_LAB`) เพื่อไม่ชนกับ `MS.terrSig` / `MS.ownSig` ของแผนที่หลัก และรองรับ 3 มุมมองสลับได้ใน 1 คลิก:

1. **โหมดแผนที่ความต่างรวม (Unified Divergence Heatmap — ค่าเริ่มต้นที่เหมาะทั้ง Desktop & Mobile 360px):**
   - ระบายสีประเทศทั้ง 60 รัฐตาม `stateDiffs[id].divergenceScore` ด้วยเฉดสีที่ผ่านมาตรฐาน WCAG AA และปลอดภัยต่อผู้ตาบอดสี (Colorblind-Safe Viridis/Amber-Teal Scale): สีเทาอ่อน = แทบไม่เปลี่ยน (`0–10`), สีเหลืองอำพัน = กระทบเชิงเศรษฐกิจ/การทูต (`11–40`), สีส้มปะการัง = เปลี่ยนผู้นำ/พันธมิตร/วิกฤต (`41–70`), สีม่วงเข้มอมแดง = สงคราม/เปลี่ยนระบอบ/เสียดินแดน (`71–100`)
   - **เส้นพรมแดนคู่ขนาน (Ghost Border Overlay):** เมืองหรือพื้นที่ที่เปลี่ยนเจ้าของต่างกันระหว่าง A และ B (`borderDiffCities`) จะแสดงเส้นประคู่สีฟ้า-ส้มพร้อมหมุดไอคอน 2 สี เช่น *"เมืองท่านี้: สายควบคุมเป็นของ [ชื่อประเทศ A] ➔ สายทดลองเป็นของ [ชื่อประเทศ B]"*
   - **หมุดช่องแคบและสมรภูมิคู่ขนาน:** แสดงไอคอนพิเศษสำหรับ **สงครามที่ถูกยับยั้ง (โล่สีเขียวมรกต)**, **สงครามที่ปะทุเพิ่มใหม่ (เปลวไฟสีส้มแดง)**, และ **ช่องแคบที่สถานะต่างกัน**
2. **โหมดแบ่งครึ่งจอซิงก์กล้อง (Synchronized Split-Screen A | B):**
   - แสดงแผนที่เส้นเวลา A (ซ้าย — ป้าย *"เส้นเวลาควบคุม"*) และเส้นเวลา B (ขวา — ป้าย *"เส้นเวลาทดลอง"*) พร้อมกัน โดยการซูม/แพนกล้องและเลือกโหมดสี (`พรมแดน`, `สงคราม`, `อัตราเงินเฟ้อ`, `ระบอบการปกครอง`, `ทรัพยากร`) จะซิงก์กันแบบเรียลไทม์ทั้งสองฝั่ง (บนจอมือถือ `360px` จะเปลี่ยนเป็นแถบเลื่อนม่านเปรียบเทียบ **Before/After Curtain Slider** แทนการบีบสองแผนที่จนอ่านไม่ออก)
3. **บัตรตรวจเทียบรายประเทศ (Country Diff Inspector Drawer):**
   - เมื่อคลิกประเทศใดบนแผนที่ความต่าง จะเปิดแผงสรุป 2 คอลัมน์ (สายควบคุม vs สายทดลอง) แสดง GDP (`+4.8%` / `-\$142B`), เงินเฟ้อ, ระบอบการปกครอง (แปลไทยครบ เช่น `"ประชาธิปไตยระบบรัฐสภา"` vs `"รัฐบาลทหาร"`), ชื่อประมุขรัฐทั้งสองเส้นเวลา, สถานะสงคราม และพันธมิตรที่เข้า/ออก พร้อมลิงก์เปิดดูรายละเอียดแบบอ่านอย่างเดียว

### 3.2 "ไทม์ไลน์ระลอกคลื่นผีเสื้อ" (Butterfly Ripple Timeline)

แสดงรายการจุดแยกประวัติศาสตร์ที่สำคัญที่สุด **10 อันดับแรก (ขยายดูได้ถึง 25 อันดับ)** เรียงตามลำดับเวลาจากจุดแก้ไข `t0` ไปจนถึงปลายทาง พร้อมปุ่มกรองตามระดับระลอกคลื่น (`ทั้งหมด` / `ชั้นที่ 1: ผลตรง` / `ชั้นที่ 2: ลุกลาม` / `ชั้นที่ 3: พลิกประวัติศาสตร์`) และกรองตามมิติ (`สงคราม`, `เศรษฐกิจ`, `การเมือง`, `ผู้นำ`, `พันธมิตร`, `พรมแดน`)

#### ตัวอย่างโครงสร้างการ์ดเหตุการณ์บน UI (ภาษาไทยล้วน ปลอด Raw IDs)

- **แถบหัวการ์ด:** `[อันดับ #3 • ระลอกชั้นที่ 2: ลุกลามข้ามระบบ] • 18 พฤศจิกายน 2027 (+249 วันหลังการปรับแต่ง)`
- **พาดหัว:** **หลีกเลี่ยงวิกฤตผิดนัดชำระหนี้และรักษาเสถียรภาพรัฐบาลผสมได้สำเร็จ**
- **เปรียบเทียบ 2 เส้นเวลา:**
  - *เส้นเวลาควบคุม (A):* อัตราเงินเฟ้อพุ่งแตะ `14.2%` จากราคาพลังงานนำเข้า ผลตอบแทนพันธบัตรทะลุ `11.8%` นำไปสู่การผิดนัดชำระหนี้บางส่วนและการลงมติไม่ไว้วางใจในสภา
  - *เส้นเวลาทดลอง (B):* การปรับขึ้นดอกเบี้ยนโยบายล่วงหน้า 6 เดือนคุมเงินเฟ้อให้อยู่ที่ `6.4%` กองทุนสำรองระหว่างประเทศยังแข็งแกร่ง รัฐบาลผสมบริหารต่อจนครบวาระ
- **สายโซ่เหตุและผล (Causal Chain):** `ปรับดอกเบี้ยนโยบาย (+2.5%) ➔ ค่าเงินแข็งตัว (+11 จุด) ➔ ลดแรงกระแทกเงินเฟ้อนำเข้า ➔ ลดแรงกดดันเศรษฐกิจในสภา ➔ ยับยั้งการล่มสลายของรัฐบาล`
- **ป้ายนำทาง:** คลิกชื่อประเทศ, ธนาคารกลาง หรือชื่อนายกรัฐมนตรีเพื่อเปิด **Counterfactual Ghost Inspector** ได้ทันที

### 3.3 การ์ดสูตรการทดลองแบบเลือกใช้เอง (Experiment Preset Cards)

การ์ดสูตรการทดลองออกแบบมาเพื่อช่วยให้ผู้เล่นเริ่มการทดลองได้ภายใน 10 วินาทีโดยไม่ต้องไล่แก้ตัวเลขทีละช่อง แต่ยังคง **100% User-Triggered (ห้ามรันอัตโนมัติในโหมดปกติ)**, **100% Neutral (ไม่มีประเทศหรือตัวละครล็อกตายตัว — ผู้ใช้เลือกเป้าหมายเองจาก Dropdown ที่มีตัวกรองหรือปุ่ม "สุ่มจุดตึงเครียดสูงสุดของโลก ณ ขณะนี้")**, และ **100% Routed Through `applyGodEdit()`**

| ชื่อการ์ดสูตรการทดลอง (ภาษาไทย) | คำถามเชิงประวัติศาสตร์ ("ถ้าหากว่า...?") | เป้าหมายที่ผู้ใช้เลือกได้เอง | ชุดคำสั่ง `applyGodEdit()` ที่สร้างอัตโนมัติ |
| :--- | :--- | :--- | :--- |
| **1. โลกไร้มาตรการคว่ำบาตร (No-Sanctions Counterfactual)** | ถ้ามาตรการคว่ำบาตรและสงครามการค้าต่อรัฐนี้ถูกยกเลิกทั้งหมด เศรษฐกิจและขั้วอำนาจจะเปลี่ยนอย่างไร? | รัฐใดก็ได้ใน 60 รัฐ (แนะนำรัฐที่ถูกคว่ำบาตรมากสุด ณ ปัจจุบัน) | `EDIT_TRADE_WAR` (ลดระดับมาตรการเป็น `0` ทั้งสองฝั่ง + ยกเลิกการอายัด FX ของคู่กรณีที่เลือก) |
| **2. ทดสอบแรงกระแทกพลังงานและช่องแคบ (Energy & Chokepoint Shock)** | ถ้าช่องแคบยุทธศาสตร์นี้ถูกปิดตายทันที หรือกลับกัน—ถ้าเปิดเสรีตลอดสงคราม ตลาดโลกจะสั่นสะเทือนแค่ไหน? | ช่องแคบใดก็ได้ใน 9 ช่องแคบโลก (`เปิดเสรี` หรือ `ปิดล้อม`) | `EDIT_CHOKEPOINT_OVERRIDE` (กำหนดสถานะ `Open` หรือ `Closed` พร้อมระยะเวลาทดสอบ) |
| **3. เส้นทางรอดชีวิตของผู้นำและผู้ก่อตั้ง (Leader & Founder Survival)** | ถ้าบุคคลสำคัญคนนี้ไม่ถูกจับกุม ไม่ถูกปลด หรือได้รับอิสระกลับมาบริหารองค์กรต่อ ประวัติศาสตร์จะเปลี่ยนหน้าอย่างไร? | NPC หรือผู้ก่อตั้งบริษัทคนใดก็ได้ (รองรับทั้งคนถูกจับ/ปลด/หรือตัวเต็ง) | `RESTORE_NPC` + `SET_NPC_POSITION` (หรือ `EDIT_COMPANY_V270` คืนตำแหน่ง CEO อย่างปลอดภัย) |
| **4. ธนาคารกลางชิงขึ้นดอกเบี้ยล่วงหน้า (Pre-emptive Central Bank Hike)** | ถ้านโยบายการเงินคุมเข้มเร็วขึ้นก่อนวิกฤต จะสกัดเงินเฟ้อและภาวะล้มละลายของรัฐได้หรือไม่? | ธนาคารกลางของรัฐใดก็ได้ใน 60 รัฐ + ระดับการปรับ (`+2%`, `+4%`, `-2%`) | `EDIT_CENTRAL_BANK` (ปรับ `policyRatePct` และ `fxReservesB` ตามขอบเขตปลอดภัย) |
| **5. สันติภาพก่อนสงครามหรือพันธมิตรพลิกขั้ว (Pre-War Ceasefire / Pact Shift)** | ถ้าสงครามที่กำลังเดือดยุติลงวันนี้ หรือถ้าคู่ขัดแย้งหันมาจับมือตั้งพันธมิตรป้องกันร่วมกัน โลกอีก 5 ปีจะสงบลงจริงไหม? | สงครามที่กำลังรบอยู่ หรือคู่ประเทศใดก็ได้ | `END_WAR` (ผ่าน `endWarPeace` สะอาด 100%) หรือ `CREATE_ALLIANCE` (`Collective Defense`) |
| **6. คลื่นนวัตกรรมเปลี่ยนดุลอำนาจ (Tech & Capital Breakthrough)** | ถ้ารัฐกำลังพัฒนาได้รับเงินทุนวิจัยและอุตสาหกรรมชิป/พลังงานสะอาดก้าวกระโดด จะแซงมหาอำนาจเดิมได้ในกี่ปี? | รัฐใดก็ได้ใน 60 รัฐ + สาขาเทคโนโลยีที่เลือก | `EDIT_STATE_ECONOMY` + `EDIT_STATE_TECH` (ตั้งงบและระดับเทคโนโลยีแบบมีเพดานปลอดภัย) |
| **7. ห้องทดลองอิสระ (Custom Sandbox Experiment)** | ปรับแต่งตัวแปรใดก็ได้ด้วยตนเองผ่าน Edit Hub แบบครบทั้ง 14 กลุ่มคำสั่ง แล้วเทียบกับเส้นเวลาเดิม | อิสระทุกเอนทิตีในโลก | เปิด Edit Hub ในโหมด **"บันทึกคำสั่งลงสายทดลอง B"** โดยไม่แตะเส้นเวลาหลัก A |

### 3.4 แถบนำทางต้นไม้เส้นเวลาและการเลื่อนขั้นเส้นเวลา (Branch Tree Navigator & Promote-to-Live)

ด้านบนของหน้าห้องทดลองแสดง **แผนผังต้นไม้เส้นเวลาแบบกะทัดรัด (Interactive Branch Tree Strip)** ให้ผู้ใช้เห็นความสัมพันธ์ของทุกสาขาที่ทดลองจากเซฟปัจจุบัน เช่น `เส้นเวลาหลัก (2028) ➔ [สาขา 1: เปิดช่องแคบ (5 ปี)]` และ `[สาขา 2: ยกเลิกคว่ำบาตร (5 ปี)]` พร้อมปุ่มควบคุมหลัก 4 ปุ่ม:
1. **`🔬 รันการทดลองคู่ขนาน`** (เลือก 1 ปี / 5 ปี / 10 ปี และแสดงแถบความคืบหน้าสด + ปุ่ม `⏹️ ยกเลิก`)
2. **`✅ ตรวจสอบความเที่ยงตรง 0-Edit`** (ปุ่มวิทยาศาสตร์ให้ผู้ใช้กดทดสอบยืนยันได้ด้วยตาตนเองว่า 0 การแก้ไข = ความต่าง 0.00%)
3. **`🚀 ย้ายเข้าสู่เส้นเวลาทดลองนี้ (Promote Branch)`** (เปิด Confirmation Modal ยืนยันการโหลดปลายทางสาย B หรือจุดเริ่มต้นสาย B+Edit ขึ้นมาเป็นเส้นเวลาหลัก พร้อมเก็บ Auto-Backup ของเส้นเวลาเดิมลง IndexedDB อัตโนมัติ)
4. **`📤 ส่งออกรายงานการทดลอง (.json / สรุปภาษาไทย)`** (ส่งออกเฉพาะ `DivergenceReportV3` ขนาด `< 180 KB` เพื่อนำไปแบ่งปันหรือเปรียบเทียบภายนอกได้ทันที)

## 4. การบูรณาการกับ `WorldEventBus`, Save/Load v3, Memory Cap และ `AGENTS.md` Hard Locks

### 4.1 การบูรณาการกับ `WorldEventBus` และ 9-Phase Tick Pipeline (`DEV_06`)

1. **Per-Instance Stateless Bus ใน Web Worker:** เพราะ `WorldEventBus` ใน `DEV_06` เป็นคลาสอิสระที่ไม่มี Global Singleton State ค้างข้าม Tick การรัน `worldA` และ `worldB` ใน Web Worker จึงสร้าง `new WorldEventBus()` แยก 2 ตัว (`busA`, `busB`) ทำให้สัญญาณของสาย A และสาย B แยกขาดจากกัน 100% ไม่มีการปนเปื้อนข้ามเส้นเวลา
2. **Causal Lineage Tagging แบบ Zero Overhead ในโหมดปกติ:** เพิ่มฟิลด์ทางเลือก `world._labTraceHook` (ใน `WeakMap` นอก Authoritative State เพื่อไม่กระทบไฟล์เซฟและ Determinism!) เมื่อรันในโหมดปกติ `world._labTraceHook` จะเป็น `null` (ต้นทุน CPU = `0.00 ms`) แต่เมื่อรันใน Twin-Runner Worker ระบบจะผูก Listener ระดับ `P5_CHRONICLE_TELEMETRY` ที่ดักจับสัญญาณสำคัญ (`war.declared`, `war.ended`, `war.city_captured`, `chokepoint.status_changed`, `finance.sovereign_default`, `politics.regime_changed`, `politics.election_resolved`, `npc.died`, `npc.position_changed`, `alliance.member_changed`, `company.founded`) พร้อมบันทึก `causalId` และ `depth` สำหรับจัดชั้น Order 1 / 2 / 3 โดยไม่แตะต้อง `world.rng` หรือลำดับการระบายคิวของ `bus.drain()` แม้แต่นิดเดียว
3. **Symmetry ของปฏิกิริยา AI ต่อ God-Sandbox:** ทุกการปรับแต่งในสายทดลอง B ผ่าน `applyGodEdit()` จะยิงสัญญาณ `sandbox.*` เข้าสู่ `Phase 0 (Queue & Guard Intake)` ของ `WorldEventBus` เหมือนการแก้ไขใน Edit Hub ปกติ ทำให้ AI ประเมินภัยคุกคาม คว่ำบาตร พันธมิตร และตลาดการเงินตอบสนองต่อสมมติฐานทดลองอย่างสมจริงตั้งแต่วันแรก (แก้ปัญหา AI ตาบอด 365 วันจาก `DEV_05` / `OV_06`)

### 4.2 การบูรณาการกับ Unified Schema v3 & Save/Load v3 (`DEV_03` & `OV_08`)

1. **รักษางบขนาดไฟล์เซฟหลัก `< 2.5 MB` อย่างเคร่งครัด:**
   - ไฟล์เซฟหลักของเกม (`SaveEnvelopeV3` ใน `saveSlots` และไฟล์ Export `.w26.json.gz`) **ห้ามฝัง `multiverseCheckpoints` Blob ลงไปในตัวไฟล์เซฟหลัก** เพื่อไม่ให้ไฟล์เซฟหลักพองเกินงบ `< 2.5 MB`
   - เก็บเฉพาะ `multiverseManifest` (เมตาดาต้าเบาๆ `< 10 KB` เช่น รายการชื่อการทดลองและคำสั่งที่เคยลอง) หากจำเป็น ส่วน Blob ของจุดแยกและปลายทางเก็บแยกใน IndexedDB Object Store `multiverseCheckpoints` (เชื่อมโยงด้วย `worldInstanceId + seed`)
2. **Bit-Exact Forking Guarantee:**
   - ใช้ `serializeWorldSinglePassV3(world)` (`DEV_03 §3.3`) ในการสร้าง `Root Checkpoint` เพื่อตัดฟิลด์ขึ้นต้นด้วย `_` (`_summaryCache`, `_stateBuckets`, `_negCacheV230`, `_in*`) และเก็บ `world.rngState` (`uint32`) ไว้ครบถ้วน
   - ก่อนแตกสาย Worker บังคับเรียก `rebuildTransientCaches(worldA)` และ `rebuildTransientCaches(worldB)` แบบ Read-Only Deterministic (`DEV_03 §4`) ทำให้ทั้งสองเส้นเวลาเริ่มต้นจากสภาพหน่วยความจำที่สะอาดและเหมือนกันทุกบิต 100%
3. **Zero Silent Catch บน Storage Quota:** หาก IndexedDB เต็มหรือถูกปิดในโหมด Private Browsing ระบบจะสลับเป็น **Ephemeral Session Mode** (เก็บได้สูงสุด 1 สาขาล่าสุดในหน่วยความจำแบบบีบอัด Gzip `~4–5 MB` รวม A+B) พร้อมแจ้งเตือนผู้ใช้เป็นภาษาไทยชัดเจนและเสนอปุ่มดาวน์โหลดรายงาน `.json` ห้ามกลืน error เงียบด้วย `catch (err) {}`

### 4.3 การควบคุมเพดานหน่วยความจำและสมรรถนะ (Memory Cap & Performance Budget Compliance)

เพื่อเคารพเพดานของ `OV_08` (Raw World `< 45 MB`, V8 Heap `< 250 MB`, Main Thread `< 16.6 ms/frame`):

| ทรัพยากรระบบ | งบประมาณของ IDEA-09 | กลไกบังคับใช้ (Hard Enforcement) |
| :--- | :---: | :--- |
| **Worker Peak RAM (ขณะรันคู่ขนาน)** | `<= 95 MB` (รวม `worldA` + `worldB`) | รันได้ครั้งละ **1 Twin-Run Job** เท่านั้น (Queue Guard ห้ามเปิด 2 Worker พร้อมกัน); คืนหน่วยความจำทันทีด้วย `worker.terminate()` หลังจบงาน |
| **Main Thread Added Heap (หลังรันเสร็จ)** | `<= 6 MB` (แม้เปิดดูครบ 8 สาขา) | Main Thread เก็บเฉพาะ `DivergenceReportV3` (`<= 180 KB`/สาขา) ไม่ถือ Object `worldA`/`worldB` ใน RAM ฝั่ง UI; โหลดปลายทางจาก IndexedDB เฉพาะเมื่อผู้ใช้กด `Promote Branch` |
| **IndexedDB Checkpoint Quota** | `<= 40 MB` รวมทุกสาขา | จำกัดสูงสุด `8` สาขา (`<= 2.5 MB` × จุดเก็บที่มีการ Reuse `Root Checkpoint` แบบ Copy-on-Write) + LRU Eviction อัตโนมัติ |
| **Main-Thread UI Render Latency** | `< 8 ms/frame` | ใช้ `selectMultiverseMapDiff` + แคช `MS_LAB` แยกต่างหาก, จำกัด Ripple Timeline แสดงเริ่มต้น 10 การ์ด (Lazy Expand), และอัปเดตกราฟ `GDI` เฉพาะตอนได้รับ `PROGRESS` (ทุก 30 ticks) |

### 4.4 ตารางตรวจสอบความสอดคล้องกับรัฐธรรมนูญ `AGENTS.md` ทั้ง 5 Hard Locks (`DEV_10`)

| รัฐธรรมนูญ `AGENTS.md` | ข้อกำหนดหลัก | การออกแบบของ IDEA-09 เพื่อผ่าน 100% |
| :--- | :--- | :--- |
| **Hard Lock #1: Strict Neutrality 100%** | ไร้ `'TH'` bias, ไร้ `playerStateId`, ไร้กลุ่มผูกขาดมหาอำนาจ, ไร้ Array-Order Starvation | Preset Cards ทุกใบใช้ Neutral Target Picker รองรับครบ 60 รัฐ/474 เมือง/9 ช่องแคบ; สูตร `GDI` และตัวจัดอันดับ Ripple คำนวณสมมาตรทุกประเทศไม่มีเงื่อนไข `if (st.id === ...)` |
| **Hard Lock #2: 100% Organic Emergence** | ไร้เวทมนตร์ ไร้สคริปต์บังคับ ไร้ Forced Timers ไร้ Rubber-Banding | หลังจุดแก้ไข `t0` ทั้งเส้นเวลา A และ B เดินด้วย `stepDay` ออร์แกนิก 100% ไม่มีสคริปต์แอบบังคับผลลัพธ์; Preset Cards ห้ามทริกเกอร์เองในโหมดเล่นปกติ |
| **Hard Lock #3: Pure Observer & Safe God-Sandbox** | Zero Read-Path Mutation, แยก Read/Write เด็ดขาด, ผ่าน `applyGodEdit` + Sanitizer + XSS Safety + Confirmation | หน้า Lab ใช้ `src/selectors/multiverse_selectors.js` (0-byte mutation บน Live `world`); ทุกการทดลองผ่าน `applyGodEdit()`; `Promote Branch` มี Confirmation Modal + Auto-Backup; ทุกข้อความผ่าน `escapeHtml()` |
| **Hard Lock #4: Zero Monkey-Patch & Determinism** | ห้ามเพิ่ม `_orig*` wrapper, ปลอด `Math.random()`/`Date.now()`, Zero Silent `catch {}` | แยกเป็นโมดูลใหม่ใน `src/multiverse/` และ `src/selectors/` ล้วน (0 monkey-patches); ใช้ `WorldEventBus` เดิม + `SeededRNG` 100%; แจ้ง error ชัดเจนทุกจุด |
| **Hard Lock #5: Zero Raw IDs / Untranslated Enums** | ภาษาไทย 100%, 0 Raw IDs (`CITY_*`, `NPC_*`, `WAR_*`), 0 `"undefined"` / `"NaN"` | ทุกชื่อประเทศ เมือง ผู้นำ ช่องแคบ และระบอบผ่าน `TH_ENUM_LABELS` และ Name Resolver กลางใน `multiverse_selectors.js`; มี Static & Runtime Lint ตรวจ `"undefined"`/`"NaN"`/Raw ID เป็น `0` |

### 4.5 แผนชุดทดสอบอัตโนมัติ (Automated CI Verification Suite: `tests/test_counterfactual_lab.js`)

ก่อนปล่อยฟีเจอร์ IDEA-09 ในรุ่น `v3.0+` ต้องเพิ่มชุดทดสอบเข้าสู่ `tests/run_all.js` (สอดคล้องกับ `DEV_10 §1.3`) และผ่านครบทั้ง 6 ประตูตรวจรับ:

| รหัสเคส | สิ่งที่ทดสอบ (Verification Scenario) | เกณฑ์ผ่านบังคับ (Hard Gate) |
| :--- | :--- | :--- |
| **CF-T01 (Bit-Exact Zero-Edit Identity)** | แยก Timeline A และ B ณ Day 180 ด้วย `0` คำสั่งแก้ไข แล้วรันคู่ขนาน **365 วัน** ข้าม 3 Seeds (`202611717`, `42`, `999999`) | `SHA-256(worldA_end) === SHA-256(worldB_end)` ครบ **3/3 Seeds**, `finalGdi === 0.0`, `butterflyRipples.length === 0`, `isBitExactZeroDiff === true` |
| **CF-T02 (Genuine Butterfly Effect)** | ใช้ Preset *"ปิดช่องแคบ"* หรือ *"ปรับดอกเบี้ยธนาคารกลาง"* 1 คำสั่ง ณ Day 90 แล้วรันคู่ขนาน **730 วัน** | `finalGdi > 0`, ตรวจพบ Ripple ทั้ง Order 1 และ Order 2+, `liveWorldHash` ฝั่ง Main Thread เปลี่ยนแปลง **0 ไบต์** (Pure Observer Isolation) |
| **CF-T03 (Preset Neutrality & Safety)** | ทดสอบ Preset Cards ทั้ง 6 แบบบนรัฐสุ่มจากทั้ง 4 Quartiles (Q1–Q4) และส่งค่าขยะ (`NaN`, `Infinity`, `<script>`) เข้า Target Payload | ทำงานได้ครบทุกประเทศโดยไม่พัง, ปฏิเสธค่าขยะด้วย `VALIDATION_ERROR` 100%, 0 Hardcode `'TH'` ใน `src/multiverse/` |
| **CF-T04 (Checkpoint Size & Memory Budget)** | สร้าง 8 สาขา + รัน Twin-Run 5 ปี + วัดขนาด Gzip Checkpoint และ `DivergenceReportV3` | ทุก Checkpoint `< 2.5 MB`, ทุก Report `< 180 KB`, ไฟล์เซฟหลักไม่โตขึ้นเกิน `10 KB`, Peak Worker Heap อยู่ในกรอบงบประมาณ |
| **CF-T05 (Thai UI & Zero Raw ID Lint)** | ตรวจสอบทุกฟิลด์ข้อความใน `DivergenceReportV3` และผลเรนเดอร์ HTML ของ Map Diff + Butterfly Ripple Timeline | `0` คำว่า `"undefined"`/`"NaN"`, `0` Raw IDs (`/\b(CITY|NPC|WAR|PTY|CAMP|CHK|BR)_[A-Z0-9_]+\b/`), `0` Raw English Enums, `0` unescaped XSS payloads |
| **CF-T06 (Promote Branch Round-Trip)** | กด `Promote Branch` จากปลายทางสาย B ➔ บันทึกเซฟหลัก (`SaveEnvelopeV3`) ➔ โหลดกลับ ➔ เดินหน้าต่ออีก 180 วัน | `0` Crash, `0` Orphan Pointers, `0` Dual-Office, และ `migrateWorld` คงสภาพ Idempotent 100% |

## 5. แผนการส่งมอบเป็นระยะ (Phased Implementation Roadmap สำหรับทีม v3.0+)

1. **Phase 1 — Deterministic Forking & Headless Twin-Runner (Backend Core):** สร้าง `snapshot_tree.js`, `twin_worker_runtime.js`, `twin_worker_host.js` (รวม Inline Blob Worker ใน `tools/build_index.js`) และผ่านประตู **CF-T01** (Bit-Exact 0-Edit Identity ข้าม 3 Seeds)
2. **Phase 2 — Butterfly-Effect Divergence Engine & Presets:** สร้าง `divergence_engine.js` (3-Order Classifier, `GDI`, Inflection Detector, `WorldEventBus` Trace Hook) และ `preset_catalog.js` ทั้ง 6 การ์ดมาตรฐาน ผ่านประตู **CF-T02**, **CF-T03**, **CF-T04**
3. **Phase 3 — Signature Lab UI, Split-Screen Map Diff & Promote Flow:** สร้าง `multiverse_selectors.js` และแท็บ `🧪 ห้องทดลองคู่ขนาน` (Map Diff Overlay 3 โหมด + Mobile Curtain Slider, Butterfly Ripple Timeline, Preset Cards, Branch Tree Navigator, Promote-to-Live พร้อม Auto-Backup) แล้วปิดจบด้วย **CF-T05**, **CF-T06** และ `node tests/run_all.js` ผ่าน 100%
