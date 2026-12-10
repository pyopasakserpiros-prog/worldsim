# รายงานการตรวจสอบเชิงลึก Pass-2 (Auditor R2W3-10): ภาษาไทย คำศัพท์ รูปแบบตัวเลข/สกุลเงิน และ Responsive/Mobile UX (World 2026 v2.7.1)

- **ผู้ตรวจ (Auditor):** R2W3-10 (Pass-2 Deep Forensic Re-Audit — Thai Localization, Terminology Consistency, Number/Currency Formatting & Responsive/Mobile UX)
- **วันที่ตรวจสอบ:** 2026-12-10
- **เป้าหมายการตรวจสอบ (Read-Only):** `/working_dir/c_e0709140ac013b10/world2026_dev/` (`index.html` 54,605 บรรทัด, `src/ui.js` 12,445 บรรทัด, `src/engine.js` 41,564 บรรทัด)
- **ฐานเทียบเพื่อหลีกเลี่ยงการซ้ำซ้อน:** ตรวจสอบรายงาน Wave 3 (`W3_10_thai_localization_ux.md`, 14 รายการ `W3-10-01` ถึง `W3-10-14`) เรียบร้อยแล้ว — ข้อค้นพบทั้งหมด **12 รายการในรายงานนี้เป็นข้อค้นพบใหม่ 100%** ที่ไม่ซ้ำกับ Wave 3
- **วิธีการตรวจสอบ:**
  1. **Node.js Static AST/Regex Forensic Scan:** สแกนทุก Template Literal (`${...}`), สตริงภาษาไทย, รูปแบบสกุลเงิน/ทศนิยม/เปอร์เซ็นต์/วันที่, คลาส Tailwind CSS, `z-index`, Modal, ตาราง, Grid, ขนาด Touch Target และแอตทริบิวต์ Accessibility ทั้ง 3 ไฟล์
  2. **Node.js Runtime Simulation (180 วัน):** รัน `Engine.createInitialWorld({ seed: 20260101 })` และ `Engine.stepDay(world)` จำนวน 180 รอบ เพื่อเก็บหลักฐานจริงจาก `world.chronicle` (475 รายการ), 60 รัฐ, 474 เมือง, 2,884 NPC และบริษัททั้งหมด
  3. **การคำนวณ WCAG 2.1 Contrast Ratio:** คำนวณอัตราส่วนความต่างสีจริงของคลาสสี Tailwind Slate บนพื้นหลังโหมดมืดของเกม (`#060d1a`, `#020617`, `#0f172a`, `#1e293b`)

## สรุปภาพรวมข้อค้นพบใหม่ (Pass-2 Executive Summary)

| ระดับความรุนแรง | จำนวนรายการใหม่ | สรุปปัญหาหลักที่พบเพิ่มใน Pass-2 |
|---|---:|---|
| **P0 (Critical)** | 0 | — (ไม่พบอาการหน้าจอแครชหรือ UTF-8/Mojibake เสียหาย) |
| **P1 (High)** | 4 | การชนกันของ `z-index` & Stacking Context (`map-fs z-70` ทับ Modal `z-50`, Header `z-30` ขัง Dropdown, Toast ทับ Bottom Nav), Modal ผังตระกูล 3 รุ่นถูกตัดหัวบนมือถือจนกดปิดไม่ได้, Raw Enum/Stage Array รั่วเพิ่มอีก 22 ฟิลด์, และ Constant ภาษาอังกฤษฮาร์ดโค้ดในเทมเพลตพงศาวดาร 19 รหัส (โผล่จริง 50+ ครั้ง/180 วัน) |
| **P2 (Medium)** | 6 | หน่วยผู้ลี้ภัยพิมพ์ `0.000 ล้านคน` 44 ครั้ง/180 วัน + ผสม `M คน`/`ล้านคน`, ขาดเครื่องหมาย `$` หน้าสกุลเงิน 36 จุด + ทศนิยมดิบ 3 ตำแหน่ง (`$28789.893B`), วันที่/ศักราชไม่สม่ำเสมอ 5 รูปแบบ, ปุ่ม Touch Target < 40px 33 จุด, Grid 4–5 คอลัมน์ไม่ Responsive 10 จุด, และ A11y ขาด `aria-label`/`Escape` 100% + Contrast ไม่ผ่าน AA 74 จุด + ฟอนต์ `10px` 363 จุด |
| **P3 (Low)** | 2 | ตัวสะกดและคำศัพท์ไทยไม่สม่ำเสมอข้ามระบบ (`คอร์รัปชัน`/`คอรัปชัน`, `รัฐสภา`/`สภานิติบัญญัติ`, `คงคลัง`/`งบคลัง`), ความกว้างแถบ CSS `moderateShare` ไม่ปัดเศษ และป้าย Badge กึ่งอังกฤษกึ่งไทยใน Universal Search |
| **รวมทั้งหมด** | **12** | **ข้อค้นพบใหม่ทั้งหมด ไม่ซ้ำกับ `W3-10-01` ถึง `W3-10-14`** |

## รายละเอียดข้อค้นพบใหม่ทั้งหมด (Detailed Pass-2 Findings)

### `R2W3-10-01` — การชนกันของชั้น `z-index` และ CSS Stacking Context ระหว่างแผนที่เต็มจอ (`z-70`), โมดอล (`z-50`), Toast (`bottom-4 z-50`) และ Header (`sticky z-30`)
- **ระดับความรุนแรง:** P1
- **หมวดหมู่:** Responsive / Mobile UX — Layering & Z-Index Collisions
- **ตำแหน่งไฟล์และบรรทัด:**
  - `index.html:25` (`.map-shell.map-fs { ... z-index: 70; }`)
  - `index.html:49, 79, 86` (`<header class="... sticky top-0 z-30 backdrop-blur">` ครอบ `#universalSearchResultsBox` และ `#topSysDropdown` ที่มี `z-50`)
  - `index.html:139` (`#toastBanner`: `fixed bottom-4 right-4 z-50`)
  - `index.html:533, 551` (`#bottomNavMoreDrawer`: `fixed bottom-14 right-3 z-50`, `#compactBottomNav`: `fixed bottom-0 ... z-40`)
  - `src/ui.js:9854` (`deepReportModal`: `z-[95]`) vs `src/ui.js:10510` (`kinFamilyTreeModalV250`: `z-50`) และ `src/ui.js:11603` (`partyDetailModalV260`: `z-50`)
- **หลักฐานและสาเหตุเชิงลึก:**
  1. **แผนที่เต็มจอทับโมดอลและ Toast:** เมื่อเปิดแผนที่เต็มจอ `.map-shell.map-fs` ใช้ **`z-index: 70`** ซึ่งสูงกว่าโมดอล 2 ตัวคือ `kinFamilyTreeModalV250` (`z-50`) และ `partyDetailModalV260` (`z-50`) รวมถึง `#toastBanner` (`z-50`) ส่งผลให้การแจ้งเตือน Toast หรือโมดอลที่ถูกเปิดขณะอยู่ในโหมดแผนที่เต็มจอถูกซ่อนอยู่ใต้แผนที่ (มีเพียง `deepReportModal` ที่ `z-[95]` เท่านั้นที่ลอยเหนือแผนที่ได้)
  2. **Toast ทับแถบนำทางมือถือและชนกับ More Drawer:** `#toastBanner` วางที่ `fixed bottom-4 right-4 z-50` (สูงจากขอบล่างเพียง 16px) ขณะที่ `#compactBottomNav` ตรึงอยู่ที่ `bottom-0` สูงประมาณ 48–54px ทำให้ทุกครั้งที่มี Toast เด้งบนมือถือ กล่อง Toast จะทับปุ่ม `Edit Hub` และ `อื่น ๆ` ด้านล่างขวาโดยตรง และหากเปิด `#bottomNavMoreDrawer` (`bottom-14 right-3 z-50`) พร้อมกัน จะซ้อนทับกันที่ชั้น `z-50` เดียวกัน
  3. **Header Stacking Context ขัง Dropdown ไว้ที่ `z-30`:** `<header>` (`index.html:49`) ใช้ `sticky top-0 z-30 backdrop-blur` ซึ่งสร้าง CSS Stacking Context ที่ระดับ `30` ดังนั้น `#universalSearchResultsBox` (`L79`, `z-50`) และ `#topSysDropdown` (`L86`, `z-50`) ที่อยู่ข้างในจึงไม่สามารถทะลุชั้น `z-30` ออกไปเหนือ `#compactBottomNav` (`z-40`) หรือเลเยอร์ `z-50` อื่นได้ เมื่อผลลัพธ์การค้นหายาวลงมาถึงด้านล่างของจอมือถือจะถูกแถบนำทางล่างบังทับ
- **แนวทางแก้ไขที่แนะนำ:**
  - กำหนด Z-Index Scale กลางที่เป็นระบบเดียวทั้งแอป: `Header = z-40` (หรือ `z-50` สำหรับ dropdown wrapper), `BottomNav = z-40`, `MoreDrawer = z-60`, `Map Fullscreen = z-70`, `Modals ทั้งหมด = z-[90]` (ปรับ `ui.js:10510` และ `11603` จาก `z-50` เป็น `z-[90]`), `Toast = z-[100]`
  - ปรับตำแหน่ง `#toastBanner` เป็น `fixed bottom-16 sm:bottom-4 right-3 sm:right-4 z-[100]` เพื่อไม่ให้ทับ `#compactBottomNav` บนมือถือ

### `R2W3-10-02` — โมดอลผังตระกูล 3 รุ่น (`kinFamilyTreeModalV250`) ใช้ `items-center` + `overflow-y-auto` โดยไม่มี `max-h-[90vh]` ทำให้ส่วนหัวและปุ่มปิดถูกตัดหลุดขอบจอบนมือถือ
- **ระดับความรุนแรง:** P1
- **หมวดหมู่:** Responsive / Mobile UX — Modal Viewport Clipping
- **ตำแหน่งไฟล์และบรรทัด:**
  - `src/ui.js:10510` (`modal.className = 'fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-3 overflow-y-auto';`)
  - `src/ui.js:10516` (`<div class="w-full max-w-4xl bg-slate-900 border-2 border-amber-500/60 rounded-2xl p-4 sm:p-5 space-y-4 shadow-2xl">`)
- **หลักฐานและสาเหตุเชิงลึก:**
  - ต่างจาก `deepReportModal` (`src/ui.js:9854`, ใช้ `items-start`) และ `partyDetailModalV260` (`src/ui.js:11612`, ใส่ `max-h-[90vh] overflow-y-auto` ที่กล่องใน), โมดอล `kinFamilyTreeModalV250` ใช้ Flexbox `items-center` ที่ Backdrop นอกร่วมกับ `overflow-y-auto` และ **ไม่จำกัด `max-h-[90vh]` ที่กล่องเนื้อหาภายใน**
  - ตามข้อกำหนด CSS Flexbox เมื่อกล่องลูก (ผังตระกูล 3 รุ่นที่มีการ์ดซ้อนหลายแถว) สูงเกินความสูงหน้าจอมือถือ (640px–844px) การจัดกึ่งกลางด้วย `items-center` จะดันส่วนบนของโมดอล (ชื่อตระกูลและปุ่มปิด `✕`) ขึ้นไปอยู่ในโซนติดลบเหนือ `scrollTop = 0` ทำให้ผู้ใช้มือถือไม่สามารถเลื่อนขึ้นไปกดปุ่มปิดได้ (และเกมไม่มีปุ่ม `Escape` รองรับด้วย — ดู `R2W3-10-10`)
- **แนวทางแก้ไขที่แนะนำ:**
  - เปลี่ยน `src/ui.js:10510` เป็น `items-start sm:items-center` และเพิ่ม `max-h-[90dvh] overflow-y-auto` ให้กล่องในที่ `src/ui.js:10516` (พร้อมทำ Header ของโมดอลเป็น `sticky top-0` เช่นเดียวกับ `deepReportModal`)

### `R2W3-10-03` — Raw English Enum และ Stage Array รั่วไหลเข้า UI ภาษาไทยเพิ่มอีก 22 ฟิลด์ (นอกเหนือจากรายการใน Wave 3 `W3-10-04`)
- **ระดับความรุนแรง:** P1
- **หมวดหมู่:** Thai Localization — Raw Enum & Internal Constant Leakage
- **ตำแหน่งไฟล์และบรรทัด (แยกชุดใหม่ทั้งหมดไม่ซ้ำ `W3-10-04`):**
  - **Stage Progress Arrays ใน UI:** `src/ui.js:10778,10803` (`refStages = ['CALLED', 'CAMPAIGN', 'VOTE', 'RESULT', 'AFTERMATH']`), `src/ui.js:10857,10888` (`phases = ['LATENT', 'AGITATION', 'MOBILIZED', 'ARMED']`), `src/ui.js:9958` (`phasesOrder = ['IMPACT', 'RESCUE', 'RELIEF', 'RECONSTRUCTION', 'COMPLETE']`)
  - **จุดยืนพรรคและบทบาทสมาชิก:** `src/ui.js:11641,11798` และ `src/engine.js:34105,35162,36974,37009` (`p.platform.tradeStance`, `migrationStance`, `foreignStance`, `taxStance` → `MIXED`, `QUOTA`, `BALANCED`, `MODERATE`); `src/ui.js:3079,11654` และ `src/engine.js:35200-35201` (`partyRole` → `MEMBER`, `LEADER`, `DEPUTY`, `MP`)
  - **ตระกูล กฎสืบราชสมบัติ และท่าทีรัฐต่อขบวนการใต้ดิน:** `src/ui.js:10481` (`kinV250.role` → `HEAD_OF_HOUSE`, `HEIR`, `MEMBER`, `ELDER`); `src/engine.js:16193,16196` (`stA.successionRuleV250` → `PRIMOGENITURE`, `AGNATIC`, `ELECTIVE_COUNCIL`, `ROTATING_BRANCHES`, `ABSOLUTE_PRIMOGENITURE` ทั้งที่มีตารางแปลอยู่แล้วที่ `engine.js:24589` แต่ไม่ได้เรียกใช้); `src/ui.js:10882` และ `src/engine.js:16219` (`m.response.kind` → `IGNORE`, `CRACKDOWN`)
  - **ภูมิประเทศ อากาศ รูปแบบเมือง และสถานะบริษัท:** `src/ui.js:2224,5334,6239,6913,7157` (`terrain` → `urban`, `mountain`, `plains`, `forest`, `desert` และ `fr.weather || 'Clear'`); `src/ui.js:6269` และ `src/engine.js:8649,9302,9636,9639` (`city.archetype` → 15 ค่าอังกฤษล้วน เช่น `Capital`, `Industrial City`, `Port City`, `Naval Base City`, `Logistics Hub`); `src/ui.js:11121,11384` (`company.stage` → `MATURE`, `GROWTH`, `STARTUP`)
  - **ภารกิจกองเรือ ปฏิบัติการลับ จุดยืนคำพูด ระดับและอุดมการณ์:** `src/ui.js:1833,6963` และ `src/engine.js:5208` (`csg.currentMission || csg.posture`); `src/ui.js:7444` (`op.opType`); `src/ui.js:9783` (`q.stance`); `src/ui.js:3427` (`r.tier.toUpperCase()`); `src/ui.js:4281,6421` และ `src/engine.js:12175` (`politicalIdeology` → `Technocrat`, `Welfare-Oriented`, `Naval-Strategist`, `Nationalist`, `Reformist`, `Realist`)
- **หลักฐานและจำนวนการตรวจพบ (Node.js Static + Runtime):**
  - สแกน Static ใน `src/ui.js` พบการแทรกฟิลด์ดิบที่ไม่ได้ผ่านฟังก์ชันแปลรวม **146 ตำแหน่ง (38 ชื่อฟิลด์)** และในสตริงภาษาไทยของ `src/engine.js` อีก **99 ตำแหน่ง**
  - ยืนยันค่าจริงจาก Runtime (`Engine.createInitialWorld()` + 60 วัน): เช่น `city.terrain` คืนค่า `['urban','mountain','plains','forest','desert']`, `npc.partyRole` คืนค่า `['MEMBER','LEADER','DEPUTY','MP']`, `npc.kinV250.role` คืนค่า `['HEAD_OF_HOUSE','HEIR','MEMBER','ELDER']`, `company.stage` คืนค่า `['MATURE','GROWTH','STARTUP']`, `state.successionRuleV250` คืนค่า 5 รหัสตัวพิมพ์ใหญ่เต็ม
- **แนวทางแก้ไขที่แนะนำ:**
  - ขยาย Centralized Dictionary `thEnum(domain, value)` ให้ครอบคลุมทั้ง 22 ฟิลด์ข้างต้น รวมถึงสร้าง Map แปลสำหรับ `refStages`, `phases`, `phasesOrder`, `terrain`, `weather`, `city.archetype`, `company.stage`, `partyRole`, `kinV250.role`, `platform.*Stance` และเชื่อม `engine.js:16193,16196` เข้ากับตารางแปล `successionRuleV250` ที่มีอยู่แล้วที่ `engine.js:24589`

### `R2W3-10-04` — รหัส Constant ภาษาอังกฤษตัวพิมพ์ใหญ่ถูกฮาร์ดโค้ดฝังตรงในเทมเพลตพงศาวดารภาษาไทยของ `src/engine.js` (19 รหัส, ปรากฏจริง 50+ ครั้งใน 180 วัน)
- **ระดับความรุนแรง:** P1
- **หมวดหมู่:** Thai Localization — Hardcoded Internal Constants in Chronicle Prose
- **ตำแหน่งไฟล์และบรรทัด:**
  - `src/engine.js:26868` (`ALLIANCE_MEMBERSHIP`, 12 เทมเพลต), `src/engine.js:26876` (`CONSTITUTIONAL_REFORM`, 12 เทมเพลต), `src/engine.js:26806` (`AUTONOMY_DEAL`, 7 เทมเพลต)
  - `src/engine.js:26717-26763` (`MOBILIZED`, `CRACKDOWN`, `IGNORE` ฝังทั้งในหัวข้อและเนื้อความ)
  - `src/engine.js:26905-26925` (`PASSED`, `FAILED` ฝังท้ายหัวข้อประชามติ)
  - `src/engine.js:18221, 18225, 18234, 18243, 18252` (`TARIFF_SELECTIVE`, `TARIFF_BROAD`, `TECH_EXPORT_CONTROL`, `FINANCIAL_SANCTIONS`, `FULL_EMBARGO`)
  - `src/engine.js:15784, 15803, 15854, 15967, 16173, 16183, 16238, 17374, 18022, 40253` (`TRADE_ACCORD`, `SANCTION_RELIEF`, `REFUGEE_RETURN_GUARANTEE`, `DISASTER_NEGLIGENCE`, `TRAITOR_HUNT`, `MEDIA_STORM`, `RESIGNED_OR_DISMISSED`, `FAILED_CAUGHT`, `MILITARY_DEFENSE`, `PEACE_TREATY`, `CONFLICT_OF_INTEREST`)
  - หมวด `BUSINESS_LIFE` (รันไทม์แทรกรหัส `DEFENSE_EQUIPMENT` ตรงเข้าข้อความย้ายฐานบริษัท)
- **หลักฐานและจำนวนการตรวจพบ (Node.js Static + Runtime 180 วัน):**
  - Static Scan พบ **19 รหัส `UPPER_SNAKE_CASE`** ถูกพิมพ์ตายตัวอยู่ในประโยคภาษาไทยของ `src/engine.js` เช่น:
    - `L26876`: `'ที่มหานคร {city} รัฐบาล {state} นำโดย "{leader}" ประกาศจัดประชามติแก้ไขรัฐธรรมนูญ CONSTITUTIONAL_REFORM (สถานะ {legal})...'`
    - `L26762`: `'ทำเนียบรัฐบาล {state} เลือกท่าที IGNORE เพิกเฉยต่อการเคลื่อนไหวของ "{name}"...'`
    - `L18243`: `'...ประกาศมาตรการ FINANCIAL_SANCTIONS ขั้นรุนแรงต่อ...'`
  - Runtime 180 วันยืนยันการโผล่จริงใน `world.chronicle`: **`CONSTITUTIONAL_REFORM` 27 ครั้ง** (หมวด `REFERENDUM`) และ **`DEFENSE_EQUIPMENT` 23 ครั้ง** (หมวด `BUSINESS_LIFE`) รวมอย่างน้อย **50 ครั้งใน 6 เดือน**
- **แนวทางแก้ไขที่แนะนำ:**
  - ลบรหัส Constant ดิบ (`CONSTITUTIONAL_REFORM`, `ALLIANCE_MEMBERSHIP`, `FINANCIAL_SANCTIONS`, `CRACKDOWN`, `IGNORE`, `PASSED`/`FAILED` ฯลฯ) ออกจากเนื้อความและหัวข้อพงศาวดารภาษาไทย เพราะในประโยคมีคำแปลภาษาไทยอยู่ข้าง ๆ แล้ว (เช่น `"ประกาศจัดประชามติแก้ไขรัฐธรรมนูญ"` เพียงพอโดยไม่ต้องต่อท้ายด้วย `CONSTITUTIONAL_REFORM`)
  - แปลง `needId` (`DEFENSE_EQUIPMENT`) ผ่าน `NEEDS_CATALOGUE_V270[id].nameTh` ก่อนประกอบข้อความหมวด `BUSINESS_LIFE`

### `R2W3-10-05` — หน่วยและทศนิยมผู้ลี้ภัยแสดงผลเป็น `0.000 ล้านคน` / `0.000M` จริง 44 ครั้งใน 180 วัน และผสมหน่วย `ล้านคน` กับ `M คน` ในหน้าต่างเดียวกัน
- **ระดับความรุนแรง:** P2
- **หมวดหมู่:** Number / Unit / Scale Formatting
- **ตำแหน่งไฟล์และบรรทัด:**
  - `src/engine.js:15427, 15792, 16135, 16136, 18942, 18945, 19416`
  - `src/ui.js:8962, 8966, 8970, 9024, 9027` (หน้าต่างผู้ลี้ภัย)
  - `src/ui.js:2401, 2795, 2831, 5252` (หน้ารัฐและเมือง)
- **หลักฐานและจำนวนการตรวจพบ:**
  1. **Scale ไม่ปรับตามขนาด (`0.000 ล้านคน`):** เมื่อประเทศยังไม่มีผู้ลี้ภัยหรือมีน้อยกว่า 500 คน ค่า `hostedM` / `displacedInternalM` / `stranded` ถูกฟอร์แมตด้วย `.toFixed(3)` ต่อท้ายด้วย `ล้านคน` หรือ `M` ส่งผลให้จากการจำลองรันไทม์ 180 วัน พงศาวดารหมวด `MIGRATION` พิมพ์คำว่า **`0.000 ล้านคน`** หรือ **`0.000M`** จริงถึง **44 รายการ** (เช่น `ปัจจุบันรับผู้ลี้ภัย 0.000 ล้านคน`)
  2. **หน่วยประชากรไม่สม่ำเสมอ 3 รูปแบบในหน้าเดียวกัน:**
     - `src/ui.js:8962-8970`: ใช้ `${...toFixed(3)} ล้านคน`
     - `src/ui.js:9024`: ใช้ `${(fl.settledM || 0).toFixed(3)}M`
     - `src/ui.js:9027`: ใช้ลูกผสมภาษาอังกฤษ+ไทย **`${(fl.sizeM || 0).toFixed(3)}M คน`**
     - หน้ารัฐ/เมืองสลับใช้ `${c.popM} ล้านคน` (`L2401, 2831`) กับ `${c.popM}M` (`L2795, 5252`)
- **แนวทางแก้ไขที่แนะนำ:**
  - สร้างตัวช่วย `fmtPopTh(millions)`: หากค่าเป็น `0` คืน `'0 คน'`, `< 0.001` คืน `${Math.round(m * 1e6).toLocaleString('th-TH')} คน`, `< 1` คืน `${(m * 1000).toFixed(1)} พันคน`, และ `>= 1` คืน `${m.toFixed(2)} ล้านคน` แล้วนำไปใช้แทน `.toFixed(3) + ' ล้านคน/M คน'` ทุกจุด

### `R2W3-10-06` — สัญลักษณ์สกุลเงิน `$` หายไปในระบบบริษัท/ผู้ประกอบการ/กองทุนพรรค และแสดงทศนิยมดิบ 3 ตำแหน่งไม่มีคอมมา (`$28789.893B`)
- **ระดับความรุนแรง:** P2
- **หมวดหมู่:** Currency & Number Formatting Consistency
- **ตำแหน่งไฟล์และบรรทัด:**
  - **ขาดเครื่องหมาย `$` หน้าสกุลเงิน:**
    - `src/ui.js:11121` (`${c.stage || 'MATURE'} • ${c.capitalB}B`)
    - `src/ui.js:11350` (`${f.capitalB}B • ${f.stateName}`)
    - `src/ui.js:11384` (`(${selComp.stage || 'MATURE'} • ${selComp.capitalB}B)`)
    - `src/ui.js:11635` (`กองทุนพรรค: ${(p.funding?.totalB || 0).toFixed(3)}B`)
    - `src/ui.js:11791` (`💰 ทุน ${(p.funding?.totalB || 0).toFixed(3)}B`)
    - `src/engine.js:32576, 36978, 37004, 37044` (`งบ ${sumBeforeFunding.toFixed(3)}B`, `กองทุนพรรค ${(focusParty?.funding?.totalB || 0.05).toFixed(3)}B`)
  - **ไม่ปัดเศษและไม่ใส่เครื่องหมายจุลภาค (`toLocaleString`):** `src/ui.js:4396, 4758, 5229, 5835, 5942` (รวม **36 จุด** ใน `src/ui.js` ที่แทรก `s.gdpB`, `s.treasuryB`, `co.capitalB`, `c.popM` ตรง ๆ)
- **หลักฐานและจำนวนการตรวจพบ (Runtime 180 วัน):**
  - หลังรัน 180 วัน พบค่าใน State จำนวน **63 ฟิลด์** และ Company จำนวน **59 แห่ง** มีทศนิยม 3 ตำแหน่ง เช่น `US.gdpB = 28789.893`, `TH.gdpB = 1684.182`, `IN.gdpB = 6875.332`, `COMP_LOCKHEED.capitalB = 104.125`, `COMP_CN_SMIC_HW.capitalB = 111.035` เมื่อแสดงผ่าน `${s.gdpB}B` จะได้ `$28789.893B` (อ่านหลักหมื่นยากเพราะไม่มีคอมมา)
  - กองทุนพรรคขนาด `$50M` (`0.05B`) ถูกพิมพ์ว่า `0.050B` โดยไม่มี `$` และไม่แปลงเป็น `$50.0M`
- **แนวทางแก้ไขที่แนะนำ:**
  - สร้างฟังก์ชันกลาง `fmtMoneyB(valB)`: หาก `Math.abs(valB) < 1` แสดงเป็น `$${(valB * 1000).toFixed(1)}M`, หาก `>= 1000` แสดงเป็น `$${valB.toLocaleString('en-US', { maximumFractionDigits: 1 })}B` (หรือ `$${(valB / 1000).toFixed(2)}T`), และหาก `1–999` แสดงเป็น `$${valB.toFixed(1)}B` พร้อมใส่ `$` ครบทุกจุด

### `R2W3-10-07` — ระบบวันที่และศักราชไม่สม่ำเสมอทั่วทั้งเกม (ปนกัน 5 รูปแบบ: `2026-01-01`, `Day 0`, `ค.ศ. 2026`, `ศักราช 2026`, `วันที่ X` โดยไม่มีมาตรฐานเดียว)
- **ระดับความรุนแรง:** P2
- **หมวดหมู่:** Date & Calendar Localization Consistency
- **ตำแหน่งไฟล์และบรรทัด:**
  - `index.html:58-59` & `src/ui.js:348`: `2026-01-01` + `(Day 0)` / `Day ${world.tick}`
  - `src/ui.js:7211`: `[Day ${wc.day} • ${wc.date}]` (หน้าสงครามผสม `Day` ภาษาอังกฤษกับ ISO Date)
  - `src/ui.js:8714, 10644`: `วันที่ ${t.stageDay}` (หน้าซัมมิตและวิกฤตราชสมบัติใช้ภาษาไทย)
  - `src/ui.js:2887, 3075, 6391, 11678, 11854, 11896, 12115` และ `src/engine.js:7751, 16289, 24609, 24636, 24653`: ใช้ `ค.ศ. ${year}` (9 จุดใน UI, 6 จุดใน Engine)
  - `src/engine.js:15817`: ใช้ `วันที่ ${ev.date} (ศักราช ${ev.year})`
- **หลักฐานและสาเหตุเชิงลึก:**
  - จากการสแกนทั้งโปรเจกต์ **ไม่พบการใช้ พ.ศ. (+543) เลยแม้แต่จุดเดียว (0 แห่ง)** ซึ่งสำหรับเกมจำลองภูมิรัฐศาสตร์โลกปี 2026 การใช้ **ค.ศ.** ตลอดทั้งเกมถือว่าเหมาะสมและสอดคล้องกับชื่อเกม `World 2026` แต่ปัญหาคือรูปแบบการแสดงวันที่และตัวนับวัน **ไม่เป็นมาตรฐานเดียวกัน 5 แบบ** (เช่น `Day 0` บน Header และ `[Day 45 • 2026-02-14]` ในหน้าสงคราม สลับกับ `วันที่ 3` ในหน้าซัมมิต และ `ศักราช 2026` ในรายงานเชิงลึก)
- **แนวทางแก้ไขที่แนะนำ:**
  - กำหนดฟังก์ชันกลาง `fmtDateTh(dateStr)` และ `fmtDayCountTh(n)` ให้ใช้มาตรฐานเดียวทั้งแอปคือ **ค.ศ.** (เช่น `1 ม.ค. 2026` หรือ `2026-01-01` สำหรับตาราง) และเปลี่ยน `Day ${n}` / `ศักราช ${year}` ทั้งหมดเป็น `วันที่ ${n}` และ `ค.ศ. ${year}`

### `R2W3-10-08` — ขนาด Touch Target บนมือถือต่ำกว่าเกณฑ์ขั้นต่ำ 40–44px อย่างกว้างขวาง (แถบเวลาบน Header, ปุ่มซูมแผนที่ และปุ่มย่อยรวม 33 จุด)
- **ระดับความรุนแรง:** P2
- **หมวดหมู่:** Responsive / Mobile UX — Touch Target Size
- **ตำแหน่งไฟล์และบรรทัด:**
  - `index.html:64-70` (`btnTogglePause`, `btnSpeed1`, `btnSpeed2`, `btnSpeed5`, `btnSpeed15`, `btnStep30`, `btnStep365`: `px-1.5 py-0.5 text-[11px]`)
  - `index.html:192, 194, 195, 196` (`btnMapZoomOut`, `btnMapZoomIn`, `btnMapFocusSelected`, `btnMapZoomReset`: `py-0.5`)
  - `index.html:553-579` (ปุ่ม `#compactBottomNav` ใช้ `py-1 px-1 text-[10px]` สูงเพียง ~34px)
  - `src/ui.js` (ปุ่มขนาดจิ๋วอีก **13 จุด** เช่น ปุ่มปิด `✕` ที่ `L5376` ใช้ `px-2 py-1 text-[11px]` สูง ~24px)
- **หลักฐานและจำนวนการตรวจพบ:**
  - Node.js CSS Audit นับพบปุ่ม `<button>` ที่ใช้ `py-0.5` / `p-1` / `text-[10px]` จำนวน **20 ปุ่มใน `index.html`** และ **13 ปุ่มใน `src/ui.js`**
  - ปุ่มควบคุมเวลาที่ใช้บ่อยที่สุด (`1x`, `2x`, `5x`, `15x`, `+30D`, `+1Y`) มีขนาดจริงประมาณ **24×21px** และปุ่มซูม `－` / `＋` มีความสูงเพียง **~22px** ซึ่งต่ำกว่าเกณฑ์ขั้นต่ำ `40×40px` (WCAG 2.5.8 / Android Material 48dp / iOS HIG 44pt) ทำให้บนมือถือ 360px–430px กดพลาดไปโดนปุ่มข้างเคียงได้ง่ายมาก (เช่น ตั้งใจกด `1x` แต่ไปโดน `+30D` หรือ `+1Y` ทำให้เวลาข้ามไป 1 ปีทันที)
- **แนวทางแก้ไขที่แนะนำ:**
  - เพิ่ม `min-h-[40px] min-w-[36px]` (หรือ `py-2 px-2.5` บนมือถือ และ `sm:py-1 sm:px-2` บนเดสก์ท็อป) ให้กลุ่มปุ่ม Time Bar (`index.html:64-70`), ปุ่มซูมแผนที่ (`index.html:192-196`) และปุ่ม `#compactBottomNav`

### `R2W3-10-09` — Grid แบบ 4–5 คอลัมน์ตายตัวที่ขาด Responsive Breakpoint (`grid-cols-4` / `grid-cols-5`) 10 จุดใน `src/ui.js` บีบเนื้อหาแตกบนมือถือ 360px
- **ระดับความรุนแรง:** P2
- **หมวดหมู่:** Responsive / Mobile UX — Non-Responsive Multi-Column Grids
- **ตำแหน่งไฟล์และบรรทัด:**
  - **`grid-cols-5` ตายตัว (3 จุด):** `src/ui.js:2258` (สรุปคลังเสบียงเมือง/ฐาน), `src/ui.js:8702` (KPI ซัมมิต 5 ช่อง), `src/ui.js:8917` (บันไดคว่ำบาตร 5 ขั้น)
  - **`grid-cols-4` ตายตัว (7 จุด):** `src/ui.js:6091` (สถิติหน้ารัฐ), `src/ui.js:6411` (ค่าสถานะ NPC 4 ช่อง), `src/ui.js:6832` (การ์ดกำลังรบ 4 ช่อง), `src/ui.js:6973` (สถิติกองเรือ CSG), `src/ui.js:7747, 7771, 7795` (แผงเปรียบเทียบกองทัพ 4 ช่อง)
- **หลักฐานและผลกระทบเชิงคำนวณ:**
  - บนหน้าจอมือถือขนาด 360px (หัก padding ของ `<main>` และกรอบการ์ดออก ~44px เหลือพื้นที่ภายใน ~316px):
    - `grid-cols-5` + `gap-1.5` (6px × 4 = 24px) เหลือความกว้างต่อคอลัมน์เพียง **`~58px`**
    - `grid-cols-4` + `gap-2` (8px × 3 = 24px) เหลือความกว้างต่อคอลัมน์เพียง **`~73px`**
  - คำภาษาไทยเช่น `"เสบียงอาหาร"`, `"โครงสร้างพื้นฐาน"`, `"ความพร้อมรบ"` ถูกบีบห่อเป็น 3–4 บรรทัดหรือดันกล่องให้ทะลุขอบขวา (ถึงแม้ `body` จะใส่ `overflow-x: hidden` ไว้ที่ `index.html:16` แต่กลับกลายเป็น **ตัดเนื้อหาด้านขวาหายไปเงียบ ๆ** แทนที่จะเลื่อนได้)
- **แนวทางแก้ไขที่แนะนำ:**
  - เปลี่ยน `grid-cols-4` ทั้ง 7 จุดเป็น `grid-cols-2 sm:grid-cols-4` และเปลี่ยน `grid-cols-5` ที่ `L2258, 8702` เป็น `grid-cols-2 sm:grid-cols-5` (คง `L8917` ไว้ได้เฉพาะแท่ง Progress Bar 5 ขั้นที่ไม่มีข้อความ)

### `R2W3-10-10` — ปัญหา Accessibility และ WCAG 2.1 Contrast: ขาด `aria-label`/`role`/`focus-visible` 100% (0/325 ปุ่ม), ไม่มี `Escape` ปิดโมดอล, สี `text-slate-500`/`600` ไม่ผ่าน AA 74 จุด และฟอนต์ `10px` 363 จุด
- **ระดับความรุนแรง:** P2
- **หมวดหมู่:** Accessibility & Visual Readability (WCAG 2.1 AA)
- **ตำแหน่งไฟล์และบรรทัด:**
  - **ขาด ARIA & Keyboard Support ทั้งระบบ:** `index.html` (125 ปุ่ม) และ `src/ui.js` (200 ปุ่ม) — โดยเฉพาะปุ่มสัญลักษณ์ล้วนไม่มีทั้ง `aria-label` และ `title` ที่ `index.html:192` (`－`), `index.html:194` (`＋`), `src/ui.js:5376` (`✕`), และโมดอลทั้ง 3 ตัว (`src/ui.js:9854, 10510, 11603`) ไม่มี `role="dialog"`, `aria-modal="true"`, และไม่มีตัวจับปุ่ม `Escape` (`0` แห่งทั้งไฟล์)
  - **WCAG 2.1 Contrast ไม่ผ่านเกณฑ์ AA (≥ 4.50:1 สำหรับข้อความปกติ):**
    - `text-slate-500` (`#64748b`) พบ **69 จุด** (เช่น `index.html:234`, `src/ui.js:1986,2008,2020,2034,2164,2175,2245,2357,2873,2931,3180,4545,10803,10888`)
    - `text-slate-600` (`#475569`) พบ **5 จุด** (เช่น `index.html:222`)
    - **ผลการคำนวณ Contrast Ratio จริง:**
      - `text-slate-500 (#64748b)` บน `slate-950 (#020617)` = **4.24:1** (ไม่ผ่าน AA), บน `body (#060d1a)` = **4.09:1** (ไม่ผ่าน), บน `slate-900 (#0f172a)` = **3.75:1** (ไม่ผ่าน), บน `slate-800 (#1e293b)` = **3.07:1** (ไม่ผ่าน)
      - `text-slate-600 (#475569)` บน `slate-900 (#0f172a)` = **2.36:1**, บน `slate-800 (#1e293b)` = **1.93:1** (ต่ำกว่าเกณฑ์มาก)
      - เทียบกับ `text-slate-400 (#94a3b8)` ที่ผ่าน AA ทุกพื้นหลัง (**5.71:1** ถึง **7.87:1**)
  - **ฟอนต์ขนาดจิ๋ว (`text-[10px]` / `text-[9px]`):** พบ `text-[10px]` สูงถึง **363 จุด** (`index.html`: 12 จุด, `src/ui.js`: 351 จุด) และ `text-[9px]` **4 จุด** ซึ่งอักษรไทยที่มีสระและวรรณยุกต์บน-ล่าง (เช่น `็`, `้`, `๋`, `ุ`, `ู`) ที่ขนาด 10px บนจอมือถือจะเบลอและอ่านยากมาก
- **แนวทางแก้ไขที่แนะนำ:**
  - เปลี่ยน `text-slate-500` และ `text-slate-600` ที่ใช้กับข้อความสื่อความหมายทั้งหมด 74 จุดเป็น `text-slate-400` (ผ่าน WCAG AA ≥ 5.71:1 ทันที)
  - เพิ่ม `aria-label` ให้ปุ่มไอคอนล้วนทุกปุ่ม, เพิ่ม `role="dialog" aria-modal="true"` และ Global `keydown` (`Escape`) เพื่อปิดโมดอลที่เปิดอยู่ และปรับขนาดตัวอักษรเนื้อหาหลักจาก `text-[10px]` เป็นอย่างน้อย `text-[11px]` หรือ `text-xs` (12px)

### `R2W3-10-11` — ความไม่สม่ำเสมอของตัวสะกดและคำศัพท์ภาษาไทยข้ามระบบใน `src/ui.js` และ `src/engine.js` (ขยายผลจาก `W3-10-13`)
- **ระดับความรุนแรง:** P3
- **หมวดหมู่:** Thai Terminology & Spelling Consistency
- **ตำแหน่งไฟล์และบรรทัด:**
  - **ตัวสะกดไม่สม่ำเสมอ:** `คอร์รัปชัน` (`src/engine.js:24683, 30480` — 2 จุด) vs `คอรัปชัน` (`src/engine.js:19716, 19718, 19728` — 3 จุด); `สตาร์ทอัพ` (`src/engine.js:38123, 40255, 40627` — 3 จุด ไม่ตรงหลักราชบัณฑิตฯ `สตาร์ตอัป` ทั้งที่คำว่า `อัปเดต` ที่ `src/ui.js:4075,4159,4365` ใช้ `ป` ถูกต้องแล้ว)
  - **คำเรียกแนวคิดเดียวกันไม่สม่ำเสมอ (นอกเหนือจากรายการใน W3-10-13):**
    - **งบคลังรัฐ:** `คงคลัง` (UI: 5, Engine: 49) vs `งบคลัง` (UI: 1, Engine: 1) vs `Treasury` (UI: 5, Engine: 11)
    - **ฝ่ายนิติบัญญัติ:** `รัฐสภา` (UI: 6, Engine: 67) vs `สภานิติบัญญัติ` (UI: 7, Engine: 19) vs `สภาผู้แทน` (UI: 1, Engine: 14) vs `Parliament` (UI: 7, Engine: 184)
    - **ตัวชี้วัดรัฐ/กองทัพที่ยังสลับใช้คำอังกฤษใน UI:** `Stability` (UI: 10 จุด vs `เสถียรภาพ` 13 จุด), `Approval` (UI: 8 จุด), `Morale` (UI: 4 จุด vs `ขวัญกำลังใจ` 2 จุด), `Legitimacy` (UI: 3 จุด vs `ความชอบธรรม` 4 จุด)
    - **หน่วยระยะทาง:** `กม.` (109 จุด) vs `กิโลเมตร` (1 จุด)
- **แนวทางแก้ไขที่แนะนำ:**
  - ปรับสะกดให้เป็นมาตรฐานเดียว: `คอร์รัปชัน`, `สตาร์ตอัป`, `งบคงคลัง`, `รัฐสภา`, `เสถียรภาพ`, `ขวัญกำลังใจ`, `ความชอบธรรม`, และ `กม.`

### `R2W3-10-12` — นิพจน์ความกว้างแถบ CSS `moderateShare` ไม่ปัดเศษ และป้าย Badge กึ่งอังกฤษกึ่งไทยยาวเยิ่นเย้อในหน้า Entity / Universal Search
- **ระดับความรุนแรง:** P3
- **หมวดหมู่:** Formatting & Localization Polish
- **ตำแหน่งไฟล์และบรรทัด:**
  - `src/ui.js:10901`: `style="width:${clamp((m.moderateShare || 0.5) * 100, 0, 100)}%"`
  - `src/engine.js:4822-4870, 5034-5053, 5985, 10095, 12632, 14912`
- **หลักฐานและสาเหตุเชิงลึก:**
  1. ที่ `src/ui.js:10901` (แถบสัดส่วนสายพิราบของขบวนการใต้ดิน) คำนวณ `clamp((m.moderateShare || 0.5) * 100, 0, 100)` โดยไม่ครอบ `Math.round(...)` ต่างจากบรรทัดข้างบน (`L10900`) ที่ครอบ `Math.round(...)` แล้ว ทำให้เกิดค่าทศนิยมยาวใน `style="width:..."` (รูปแบบเดียวกับ `W3-10-14` แต่อยู่คนละหน้าต่าง)
  2. ป้าย Badge ใน `getEntityPageData` (`src/engine.js:4822-4870`) และผลลัพธ์ Universal Search (`L5034-5053`) ใส่ชื่อภาษาอังกฤษตัวพิมพ์ใหญ่เต็มยศนำหน้าคำแปลไทยในวงเล็บ เช่น `'👑 STATE PAGE (หน้ารัฐ)'`, `'🎖️ MULTINATIONAL COALITION THEATER COMMAND (...)'`, `'State (รัฐ)'`, `'Ship (เรือรบรายลำ)'` ทำให้ป้ายยาวเกินความจำเป็นบนหน้าจอมือถือและขัดกับแนวทาง UI ภาษาไทยล้วน
- **แนวทางแก้ไขที่แนะนำ:**
  - ครอบ `Math.round(...)` ใน `src/ui.js:10901`
  - ปรับป้าย Badge ใน `src/engine.js:4822-4870` และ `5034-5053` เป็นภาษาไทยกระชับ เช่น `'👑 หน้ารัฐ'`, `'🏙️ หน้าเมือง'`, `'🚢 เรือรบ'`, `'🤝 กลุ่มพันธมิตร'`

## ลำดับความสำคัญที่แนะนำในการแก้ไข (Pass-2 Remediation Priority)

1. **เร่งด่วน (P1 — แก้ไข UX พังบนมือถือและ Raw Enum ที่โผล่จริง):**
   - จัดระเบียบ Z-Index Scale ทั้งแอป และย้าย `#toastBanner` ขึ้นเป็น `bottom-16 sm:bottom-4 z-[100]` (`R2W3-10-01`)
   - แก้ `kinFamilyTreeModalV250` (`src/ui.js:10510,10516`) ให้ใช้ `items-start sm:items-center` + `max-h-[90dvh] overflow-y-auto` (`R2W3-10-02`)
   - แปล Raw Enum & Stage Array อีก 22 ฟิลด์ใน `src/ui.js`/`src/engine.js` (`R2W3-10-03`) และลบรหัส `UPPER_SNAKE_CASE` 19 รหัสที่ฮาร์ดโค้ดในเทมเพลตพงศาวดาร (`R2W3-10-04`)
2. **สำคัญ (P2 — มาตรฐานตัวเลข/สกุลเงิน/วันที่ และ Mobile/A11y):**
   - สร้าง Helper กลาง `fmtPopTh()`, `fmtMoneyB()`, `fmtDateTh()` เพื่อแก้ `0.000 ล้านคน`, ขาด `$`, ทศนิยมดิบ 3 ตำแหน่ง และวันที่ 5 รูปแบบ (`R2W3-10-05`, `R2W3-10-06`, `R2W3-10-07`)
   - ขยาย Touch Target ปุ่ม Time Bar & Zoom บนมือถือให้ ≥ 40px, แก้ `grid-cols-4/5` 10 จุดเป็น `grid-cols-2 sm:grid-cols-4/5`, เปลี่ยน `text-slate-500/600` เป็น `text-slate-400`, และเพิ่ม `aria-label` + ปุ่ม `Escape` ปิดโมดอล (`R2W3-10-08`, `R2W3-10-09`, `R2W3-10-10`)
3. **เก็บความเรียบร้อย (P3):**
   - ปรับตัวสะกด/คำศัพท์ให้ตรงกันทั้งระบบ, ปัดเศษ `moderateShare` และย่อป้าย Badge ใน Universal Search เป็นภาษาไทยกระชับ (`R2W3-10-11`, `R2W3-10-12`)
