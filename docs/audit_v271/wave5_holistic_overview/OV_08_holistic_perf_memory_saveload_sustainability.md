# รายงานภาพรวมความยั่งยืนเชิงองค์รวม (Holistic Overview Report — OV-08)
## สมรรถนะ, หน่วยความจำ, การทดสอบระยะยาว 10–20 ปี และความยั่งยืนของระบบ Save/Load — World 2026 v2.7.1

**ผู้จัดทำ:** Holistic Auditor OV-08 (Read-Only Synthesis & Verification)  
**เป้าหมายการประเมิน:** World 2026 `v2.7.1` (`/working_dir/c_e0709140ac013b10/world2026_dev/`, ไม่มีการแก้ไขไฟล์ต้นฉบับใดๆ)  
**วันที่จัดทำ:** 2026-12-10  
**แหล่งหลักฐานหลักที่สังเคราะห์:** `W4_06`, `W4_07`, `R2W4_06`, `R2W4_07`, `W3_01`, `R2W3_01`, `R2W3_07`, `W1_01`, `R2W1_01` พร้อมตรวจสอบยืนยันโครงสร้างโค้ดจริงใน `src/engine.js` (`L2912–3000` และห่วงโซ่ wrapper ทั้ง 16 ชั้น)

## บทสรุปผู้บริหาร (Executive Summary)

World 2026 `v2.7.1` มีความลึกของระบบจำลองสูงและสามารถรักษา **"ความมีชีวิตเชิงกลไก" (Mechanical Liveness)** ได้ต่อเนื่องถึงปีที่ 10 (มีสงคราม การเลือกตั้ง การเกิด/เกษียณ/เลื่อนขั้น และวัฏจักรบริษัทเกิดขึ้นจริงตลอดทศวรรษ) แต่ในมิติ **ความยั่งยืนระยะยาวบนเบราว์เซอร์ (Long-Horizon Sustainability)** ระบบยังไม่พร้อมสำหรับการใช้งานจริงในระยะ 10–20 ปี โดยได้ **คะแนนความยั่งยืนรวม 28.7 / 100 (ระดับวิกฤต — Critical Unready)** จาก 4 สาเหตุเชิงโครงสร้างที่ซ้อนทับกัน:

1. **ระบบ Save/Load บนเบราว์เซอร์ล้มเหลว 100% ตั้งแต่วันที่ 0 (`W3-01-01`, `W4-07-01`, `R2W3-07-02`):** ขนาดไฟล์จาก `Engine.serializeWorldForSave(world)` อยู่ที่ **12.88 MB (UTF-16 chars) / 15.67–15.76 MB (UTF-8 bytes)** ตั้งแต่วันที่ 0 และพุ่งถึง **42.71–43.66 MB** ในปีที่ 10 ซึ่งทะลุโควตา `localStorage` (5–10 MB) เกือบ 3–8 เท่า ทำให้เกิด `QuotaExceededError` ทุกครั้งแต่ถูกกลืนเงียบด้วย `catch (err) {}` พร้อม Toast หลอกว่าบันทึกสำเร็จ ทั้งยังไม่มีปุ่ม Import ไฟล์ `.json` กลับเข้าแอป
2. **การโหลดเซฟทำลาย Determinism และกลายพันธุ์โลกทั้งใบทันที (`W4-07-02`, `W4-07-03`, `R2W4-07-01`, `R2W4-07-02`, `R2W1-01-02`):** แม้ไม่เรียก `migrateWorld` การทำ JSON round-trip ทำให้เกิด De-Aliasing ของ `st._negCacheV230` และ `st.resources !== st.resources12` จนไทม์ไลน์แยกสายทันทีที่ Tick ถัดไป (`Tick 181`) และเมื่อผ่าน `serializeWorldForSave` + `migrateWorld` จะทำลายข้อมูลหลัก (ราชวงศ์ กองทัพ พงศาวดาร) กลายพันธุ์อุดมการณ์ NPC ถึง **95.7%** (`2,763/2,886` คน), เปลี่ยน `politicalTrack` **97.5%** (`2,814/2,886` คน), เขียนทับ 5 ระบบย่อยจน `ALLIANCE_NATO` เสียสมาชิกจริง (`19 → 18`) และเปลี่ยนความสัมพันธ์ `political_partner` → `politicalPartner` ถึง **922–976 รายการ**
3. **คอขวด CPU ถูกซ่อนไว้ 70%–81% และหน่วยความจำบวมเกือบ 1 GB (`R2W4-06-01`, `R2W4-06-02`, `R2W4-06-08`, `R2W4-06-09`):** ตัววัด `world.metrics.tickTimesMs` จับเวลาเฉพาะ `stepDay` ชั้นฐาน (`4.327 ms/t` = 20.5%) ซ่อนต้นทุนจริงของอีก 15 wrapper ชั้นนอก (`True stepDay = 21.077 ms/t` เฉลี่ย และพุ่งถึง `36.55–42.89 ms/t` ในปีที่ 3–10 พร้อม Annual/Monthly Spike สูงสุด **642.89 ms**) ขณะที่แคชซ้ำซ้อน `_summaryCache` (`49.49 MB`) + `_stateBuckets` (`37.11 MB`) กิน **60.1%** ของ Raw World Footprint (`144.14 MB`) ดัน V8 Heap พุ่งถึง **592–975.7 MB** และ RSS สูงสุด **1,128.6 MB**
4. **ความเปราะบางเชิงระบบในระยะ 6–20 ปี (`W4-06-01..04`, `R2W4-06-04..07`, `R2W4-06-10`):** พบ **P0 Fatal Crash ที่ปีที่ 6 (Tick 2192)** ใน Seed `202611717` จากพรรคการเมืองกำพร้า (`Orphan Party`) ซึ่งสะสมแฝงอยู่ในทุก Seed ที่ยังไม่พัง (`8–35` พรรค/Seed) ร่วมกับภาวะเศรษฐกิจมหภาคเสื่อมถอย (GDP โลกลด **-15.2% ถึง -24.8%**, หนี้พุ่งสูงสุด **2,654.3% GDP**), ภาวะธุรกิจผูกขาดเหลือ 3 อุตสาหกรรม (**95.0%–96.8%** ของบริษัททั้งโลกจากบั๊ก `techBranches.cyber` เป็น `undefined`), สงครามการค้าตันเพดาน **120/120** ถาวรตั้งแต่ปีที่ 3 และโครงสร้างวัย NPC กลวงตรงกลาง (`30–44 ปี` หาย **-79.4% ถึง -82.4%**)

## 1. บัตรคะแนนความยั่งยืนระยะยาว (Long-Horizon Sustainability Scorecard: 0–100)

ตารางด้านล่างประเมิน 6 เสาหลักของความยั่งยืนระยะ 10–20 ปี จากผลทดสอบจริงข้าม 6 Seeds (`202611717`, `42424242`, `99991234`, `10101010`, `20260777`, `88887777` รวมกว่า **20,000+ ticks**) และการตรวจสอบ `src/engine.js` / `src/ui.js`

| มิติการประเมิน (Dimension) | น้ำหนัก | คะแนน (0–100) | สถานะ | หลักฐานชี้ขาดจาก Audit Pack |
| :--- | :---: | :---: | :---: | :--- |
| **1. Tick Latency (`ms/tick`) & UI Frame Budget** | 20% | **38** | วิกฤต | `True stepDay` เฉลี่ย **21.077 ms/t** (Y6–Y10 พุ่ง **21.984–42.89 ms/t**, `R2W4-06-01`), ซ่อนเวลาจริง **70.2%–80.7%**, Spike สูงสุด **642.89 ms** (`R2W4-06-09`), Chronicle UI render **~332 ms/t** เกินงบ 40 ms ที่ 15x ถึง **8.3x** (`R2W3-07-07`), แท็บ Benchmark ค้าง **39.3 วินาที** (`R2W3-01-01`) |
| **2. V8 Heap & Memory Growth** | 15% | **35** | วิกฤต | Raw `world` โตจาก **61.22–79.08 MB** (Y0) → **93.54–144.14 MB** (Y10); V8 Heap พุ่ง **592.1–975.7 MB**, RSS **756.9–1,128.6 MB** (`W4_06`); `_summaryCache` (`49.49 MB`) + `_stateBuckets` (`37.11 MB`) กิน **60.1%** (`R2W4-06-08`); พบ 6+ โครงสร้างรั่วไหลไม่จำกัดขนาด (`R2W1-01-07`, `R2W4-06-03`) |
| **3. Save Payload Size (`localStorage` vs Actual)** | 20% | **12** | ล้มเหลว | Day 0 ทะลุ **12.88 MB** (UTF-16) / **15.72 MB** (UTF-8) เกินโควตา `localStorage` 5 MB ทันที **2.58x–3.15x** (`W3-01-01`, `W4-07-01`); โตเป็น **17.62 MB** (Y2, `R2W3-07-02`), **20.2 MB** (Y3, `R2W1-01-07`), **42.71–43.66 MB** (Y10, `R2W4-06-03`); Double-Serialization ค้าง **912–3,394 ms** และไม่มีปุ่ม Import JSON |
| **4. Save/Load Lossless Determinism** | 15% | **15** | ล้มเหลว | `serializeWorldForSave` ลบ `dynasties`/กองทัพ/~60+ ฟิลด์ NPC → กลายพันธุ์อุดมการณ์ **95.7%** และ `politicalTrack` **97.5%** (`R2W1-01-02`), เพี้ยน `competence` **601 คน** (`W4-07-02`); Raw JSON De-Aliasing (`_negCacheV230`, `resources !== resources12`) ทำให้ Diverge ทันทีที่ **Tick 181** (`R2W4-07-01`); พบ wall-clock leak และ RNG bugs (`R2W4-07-05..06`, `R2W1-01-05`) |
| **5. `migrateWorld` Safety & Schema Integrity** | 15% | **28** | วิกฤต | เรียกบนโลก v2.7.1 ทำลาย/เขียนทับ **13+ คีย์** ทันที: เปลี่ยน `realInfluence` **1,747–1,751 คน**, บวม `armies` **5.16x** (`W4-07-03`), เขียนทับ 5 ระบบย่อยจน `ALLIANCE_NATO` เหลือ **18** จาก 19 สมาชิก (`R2W4-07-02`), เปลี่ยนชื่อความสัมพันธ์ **922–976 รายการ** (`R2W4-07-03`), พัง `TypeError` **13/29** เคส (`R2W4-07-04`) + เซฟก่อน v1.7 (`W4-07-04`), ไม่ Idempotent (`W4-07-06`) |
| **6. 10–20 Year World Vitality (Liveness vs Collapse)** | 15% | **44** | เสี่ยงสูง | **จุดแข็ง:** ระบบหลักไม่หยุดนิ่งถึง Y10 (`5–6` สงคราม, `117–120` เลือกตั้ง, `821–888` เกิด, `415–477` ตั้งบริษัท) **จุดวิกฤต:** P0 Crash ที่ **Y6 (Tick 2192)** (`W4-06-01`), เศรษฐกิจ/หนี้/เงินเฟ้อพัง (`W4-06-02..04`), บริษัท **95%–96.8%** ยุบเหลือ 3 สาย (`R2W4-06-04`), สงครามการค้าตัน **120/120** (`R2W4-06-05`), วัย `30–44` หาย **-80%** (`R2W4-06-07`), ฟีเจอร์ตาย 3 ระบบ (`W4-06-08`, `R2W1-01-01`, `R2W1-01-08`) |
| **คะแนนความยั่งยืนรวมถ่วงน้ำหนัก (Overall Weighted Score)** | **100%** | **28.7** | **เกรด F** | **ยังไม่สามารถรองรับการเล่นระยะยาว 10–20 ปี หรือการเซฟ/โหลดบนเบราว์เซอร์ได้อย่างปลอดภัย** |

### หมายเหตุเชิงเทคนิคเรื่องความต่างของตัวเลขขนาดไฟล์เซฟในชุดรายงาน
ในชุด Audit Pack มีการวัดขนาดไฟล์เซฟด้วย 2 หน่วยที่แตกต่างกันแต่ยืนยันข้อเท็จจริงเดียวกัน:
- **หน่วย JS UTF-16 String Length (`json.length / 1024`, ฐานวัดของโควตาตัวอักษร `localStorage`):** Day 0 = **`13,510,127` chars (`12.88 MB`)** → Day 365 = **`15,779,680` chars (`15.05 MB`)** → Day 730 = **`18,045.5 KB` (`17.62 MB`)** → Day 1,095 = **`20,235 KB` (`20.2 MB`)** (`W3-01-01`, `R2W3-07-02`, `R2W1-01-07`)
- **หน่วย UTF-8 Byte Length (`Buffer.byteLength(json, 'utf8')`, ขนาดไฟล์ `.json` จริงบนดิสก์เพราะภาษาไทยใช้ 3 ไบต์/ตัวอักษร):** Day 0 = **`16,483,534 bytes` (`15.67–15.76 MB`)** → Day 90 = **`18.78 MB` (`17.91 MiB`)** → Day 365 = **`20.11–22.28 MB`** → Year 5 = **`34.91–35.56 MB`** → Year 10 = **`39.04–43.66 MB`** (`W4-06-06`, `W4-07-01`, `R2W4-06-03`)
- ทั้งสองหน่วยยืนยันตรงกันว่า **ไฟล์เซฟทะลุโควตา `localStorage` 5 MB ตั้งแต่วันที่ 0 (Tick 0)** และจะทะลุแม้แต่โควตา 10 MB ของเบราว์เซอร์บางรุ่นตั้งแต่วันแรกเช่นกัน

## 2. ตารางรวมตัวชี้วัดการเสื่อมถอยระยะยาว 10–20 ปี (Consolidated Measured Drift Metrics: Y0 – Y10 / Y20 Projection)

ตารางต่อไปนี้สังเคราะห์ค่าที่วัดได้จริงจาก **Wave 4 (`W4_06`: Seeds `202611717`, `42424242`, `99991234`)** และ **Round-2 Wave 4 (`R2W4_06`: Seeds `10101010`, `20260777`, `88887777`)** พร้อมข้อมูลประกอบจาก `W4_07`, `R2W3_07`, และ `R2W1_01`

### 2.1 ตารางวิวัฒนาการตัวชี้วัดมหภาค, ประชากร, บริษัท, พงศาวดาร, ขนาดเซฟ และเวลา Tick

| ตัวชี้วัด (Metric) | Y0 (Tick 0) | Y1 (Tick 365) | Y3 (Tick 1,095) | Y5 (Tick 1,825) | Y10 (Tick 3,650) | แนวโน้ม Y0→Y10 / ผลกระทบสู่ Y20 | แหล่งอ้างอิง |
| :--- | :---: | :---: | :---: | :---: | :---: | :--- | :--- |
| **สถานะความเสถียร (Stability)** | OK (6/6 Seeds) | OK (6/6 Seeds) | OK (6/6 Seeds) | OK (6/6 Seeds) | **5/6 รอด, 1/6 CRASH ที่ Y6 (Tick 2192)** | Seed `202611717` พังจาก Orphan Party; อีก 3 Seeds ที่รอดสะสม **8–35 พรรคกำพร้า** รอพังช่วง Y10–Y20 | `W4-06-01`, `R2W4-06-10` |
| **ประชากรโลก (`Pop`, ล้านคน)** | `1,805.2M` | `1,805.2M` | `1,791.8–1,797.3M` | `1,779.7–1,792.8M` | **`1,731.6–1,750.7M`** | **หดตัวทางเดียว -3.02% ถึง -4.08%** (`-54.5M` ถึง `-73.6M`) เพราะไม่มี Natural Birth Rate คาดลด `-6%..-8%` ที่ Y20 | `W4-06-05` |
| **GDP โลก (`$B`)** | `$160,394.6–160,400.0B` | `$160,001.5–161,752.8B` | `$154,222.3–160,058.1B` | `$147,073.5–160,650.8B` | **`$120,670.1–135,983.7B`** | **หดตัวรุนแรง -15.2% ถึง -24.8%** (`RU` เหลือ `$50.6B`, `IN` `$587.8B`, `BR` `$562.7B`) จากสงครามการค้าฝั่งผู้คว่ำบาตรไร้เพดาน | `W4-06-02`, `R2W4_06` |
| **เงินคงคลังโลก (`Treasury`, `$B`)** | `$20,170–20,180B` | **`$5,898.6–6,289.6B`** | `$6,320.9–7,452.0B` | `$7,796.7–9,097.3B` | `$12,766.6–13,249.7B` | **ดิ่ง -69% ในปีแรก** (Tick 1 วันเดียวหาย `-$3,620B`) จาก Flat Cost `$8B/$12B` + ไม่ stagger 5 tick แรก | `W4-06-03` |
| **หนี้สาธารณะรวม (`$B`) & `Debt/GDP Max`** | `$137,537.1B` (1 รัฐ `>200%`) | `$137,541.7–137,550.0B` | `$138,946.7–140,059.5B` | `$139,147.5–141,031.9B` | **`$146,279.5–147,949.3B`** (**16–18 รัฐ `>200%`**) | `maxDebtPct` พุ่ง **1,487.1%–2,654.3%** (`RU` `2,654.3%`, `IN` `1,014.9%`, `BR` `671.7%`); ~30% ของโลกเข้าขั้นวิกฤตหนี้ | `W4-06-02` |
| **เงินเฟ้อโลก (`Med / Max %`) & `FX Max`** | `3.10% / 42.00%` (`FX 1.00x`) | `2.40–2.60% / 39.6–41.2%` (`1.0–1.30x`) | `4.80–6.06% / 41.6–45.0%` (`1.73–2.66x`) | `6.20–7.50% / 42.8–44.6%` (**`5.000x`**) | **`8.86–10.00% / 44.84–76.70%`** (**`4.90–5.00x`**) | เงินเฟ้อ Med พุ่ง **3 เท่า** (`CA` แตะ `76.70%`), `FX` ชนเพดานอ่อนค่า **`5.000x`** (floor `20`) ตั้งแต่ Y5 ในทุก Seed | `W4-06-04` |
| **จำนวน NPC (`Alive / Total`) & วัย `30–44`** | `2,884 / 2,884` (`30–44`: `802–826`) | `2,550–2,553` (Cap 2,550) | `2,550–2,553` | `2,550` | **`2,550 / 2,550`** (`30–44`: **`145–165`**) | ค้าง Cap `2,550`, วัยทำงานหลัก `30–44` หาย **-79.4% ถึง -82.4%**, วัย `60–74` พุ่ง **+211%..+228%**, `Tier 1` ทรุด **-55%..-65%** | `W4-06-07`, `R2W4-06-07` |
| **เยาวชน (`youthV270.length`)** | `24` | `52–55` | `106–107` | `157–165` | **`287–315`** (`423.4 KB`) | โตเชิงเส้นเพราะไม่ลบซากที่ convert แล้ว: **171/315 คน (54.3%) ค้างที่อายุ 22** (คาดชน cap 400 ช่วง Y13) | `W4-06-07`, `R2W4-06-03` |
| **บริษัท (`Companies`) & ความหลากหลาย** | `50` (12+ sectors) | `72–88` | `97–104` | `147–169` | **`217–220`** (Hard Cap 220) | **95.0%–96.8%** ยุบเหลือ 3 สาย (`fintech_credit`, `cyber_security`, `consumer_retail`); `semiconductor_ai`/`defense` เหลือ `0–1` | `W4_06`, `R2W4-06-04` |
| **สงคราม & สงครามการค้า (`Wars` / `TW`)** | `0` Wars / `0/120` TW | `0` Wars / `27–57/120` TW | `0–6` Wars / **`120/120` TW** | `2–6` Wars / **`120/120` TW** | **`5–6` Wars** / **`119–120/120` TW** | Trade War ตันเพดานถาวรตั้งแต่ Y3; คู่ประเทศ `Hostile` พุ่ง **88.5x–140.5x** (`2 → 177–281` คู่), คู่เป็นมิตรร่วง **-87%..-93%** | `W4_06`, `R2W4-06-05` |
| **Chronicle & `actionLedgerV270`** | `actionLedger`: `17.5–18 KB` | `chronicle`: `1.65 MB` raw (Y1), `4,283` events @ Y2 (`R2W3-07-04`); `actionLedger`: `1.68–1.73 MB` | `actionLedger` เต็ม cap `1,500` รายการ | `actionLedger`: `1.73 MB` | `actionLedger`: **`1.75 MB` (+9,911%)**; `addChronicle` ถูกเรียก `42,188` ครั้ง/10y | `chronicle` ใน RAM ถูก archive cap ที่ 50 ชุด แต่ใน Save ตัดเหลือ 100 รายการ; `actionLedgerV270` ไม่ถูก trim ใน Save; ข่าวสแปมซ้ำและ `undefined` 288 จุด (`R2W3-07-03`, `08`) | `W4_07`, `R2W4-06-03`, `R2W3_07` |
| **Raw `world` JSON Footprint (MB)** | `61.22–79.08 MB` | `65.40–87.82 MB` | `71.82–105.69 MB` | `80.02–122.02 MB` | **`93.54–144.14 MB`** | โต **+54% ถึง +83%**; `_summaryCache` (`49.49 MB`) + `_stateBuckets` (`37.11 MB`) กิน **60.1%** (`86.60 MB`) | `W4-06-06`, `R2W4-06-08` |
| **Save Payload (`serializeWorldForSave`)** | `12.88 MB` (UTF-16) / **`15.67–15.76 MB`** (UTF-8) | `15.05 MB` (UTF-16) / **`20.11–22.28 MB`** (UTF-8) | `20.2 MB` (UTF-16) / **`29.28 MB`** (UTF-8) | **`34.91–35.56 MB`** (UTF-8) | **`39.04–43.66 MB`** (UTF-8) | โต **+175% (2.75x)** ใน 10 ปี คาดทะลุ **~65–75 MB** ที่ Y20; เวลา Serialize พุ่ง **`912–3,394.48 ms`** (Freeze Main Thread >3.3s) | `W3-01-01`, `W4-07-01`, `R2W4-06-03` |
| **V8 Heap / RSS (MB)** | Heap `56.4–89.5` / RSS `148–796` | Heap `291.8–664.0` / RSS `389–811` | Heap `351.0–975.7` / RSS `472–1,129` | Heap `194.8–404.3` / RSS `513–1,069` | **Heap `592.1–780+` / RSS `756.9–878.7`** | แรงกดดัน GC สูงมากจากการอ้างอิงซ้อน 3 ชั้นและ Double-Clone ตอน Save; เสี่ยง OOM บน Mobile Safari/Chrome | `W4_06`, `R2W4-06-08` |
| **Tick Latency (`True ms/tick`)** | `41.23 ms` (Day 1 spike, `R2W3-01-04`) | `6.54–29.10 ms/t` (`W4_06`: `11.39–22.36`) | `10.94–42.89 ms/t` | `13.54–42.89 ms/t` | **`14.45–36.55 ms/t`** (`R2W4`: `16.16–28.79`, เฉลี่ย **21.08**) | ช้าลง **+27% ถึง +63%** (สูงสุด **3.4x** เทียบ baseline `10.82 ms/t`); Spike สูงสุด **212–642.89 ms**; `metrics.tickTimesMs` รายงานต่ำกว่าจริง **3.4x–5.2x** (`3.12–8.52 ms/t`) | `W4-06-08`, `R2W4-06-01..02`, `R2W4-06-09` |

### 2.2 การแยกแยะตัวการหลักของ CPU Latency และ Save Bloat (Y10 Telemetry)

จาก Micro-Profiling ทั้ง 16 ชั้น `stepDay` และ 84 ฟังก์ชันใน `R2W4-06-01`, `R2W4-06-02` และ Byte Breakdown ใน `R2W4-06-03`:
- **Top-5 CPU Layers (`True stepDay = 21.077 ms/t`):**
  1. `L01_Base_stepDay` (`L2727`): **4.327 ms/t** (`20.5%`, drift `+9.2%`) — จุดเดียวที่ถูกวัดโดย `world.metrics.tickTimesMs`
  2. `L06_V160_WorldSystems` (`L7785`): **2.543 ms/t** (`12.1%`, drift **`+74.3%`**)
  3. `L09_V210_FinanceAlliance` (`L14943`): **2.166 ms/t** (`10.3%`, drift **`+137.9%`**)
  4. `L02_V105_PsychMultiFront` (`L3950`): **1.858 ms/t** (`8.8%`, drift **`+120.3%`**)
  5. `L05_V140_SmartWarAI` (`L6011`): **1.846 ms/t** (`8.8%`, drift **`+956.0%`** จาก `0.219 → 2.313 ms/t`)
- **Top-5 CPU Function Hotspots:** `runSmartWarAI` (**1.840 ms/t**, drift **`+1,042%`**, max spike `303.13 ms`), `evaluateNPCUnifiedMind` (**1.744 ms/t**, `303,336` calls/10y), `ensureDeepMilitaryGraphV150` (**1.592 ms/t**, max spike `332.77 ms`), `executeArbiterAction` (**1.221 ms/t**), `ensureCoalitionTheaterCommandsV210` (**1.162 ms/t**, drift **`+1,585%`** จากลูป $O(W \times P \times U)$ + รั่ว `theaterCommands`)
- **Top-6 Save Payload Consumers ที่ Y10 (`43.30–43.66 MB` UTF-8):**
  1. `npcs`: **21.67 MB (`48.9%`)** — โดย `actionLogV270` กินคนเดียว **13.59 MB** (`+197%` จาก Y0) และ `relationships` กิน **2.59 MB**
  2. `states`: **10.81 MB (`24.4%`)** — โดย `_negCacheV230` กิน **5.16 MB** (ฝัง NPC เต็ม 180 คน!), `relations` กิน **2.14 MB**, และ `state.legislationV230` กิน **1.65 MB** (ซ้ำซ้อนกับ `world.legislationV230` อีก **0.82 MB** รวม **2.47 MB**)
  3. `cities`: **1.79 MB (`4.0%`)**
  4. `actionLedgerV270`: **1.75 MB (`3.9%`, โต `+9,911.2%`)** — เต็มเพดาน `1,500` รายการโดยไม่ถูก trim ตอน Save
  5. `partyV260`: **1.63 MB (`3.7%`, โต `+131.0%`)** — พองจากพรรคกำพร้า 8–35 พรรคและการเลือกตั้งสะสม 120 ครั้ง
  6. Unbounded Logs (`battles` **515.6 KB**, `theaterCommands` **455.8 KB**, `youthV270` **423.4 KB**, `scandalV240.archive` **367.7 KB**, `spyNetworks`, `summitV230.cooldowns`)

## 3. การวิเคราะห์เชิงนิติวิทยาศาสตร์ของตัวทำลาย Save/Load และ Determinism (Forensic Breakdown)

### 3.1 JSON De-Aliasing & Reference Detachment (`R2W4-07-01`, `R2W1-01-03`, `R2W1-01-07`, `W4-07-05`)
แม้การสแกนที่ Day 90 จะไม่พบ `Set`/`Map`/`NaN`/`Circular Cycles` ในสถานะปกติ (`W4_07`) แต่พบ **Shared Object References (DAG Aliases) สูงถึง 7,628 จุด** ซึ่งแตกออกเป็นออบเจกต์อิสระทันทีที่ผ่าน `JSON.parse(JSON.stringify(world))` ก่อความเสียหาย 3 ระดับ:
1. **Zombie NPC Clones ใน `st._negCacheV230` (`src/engine.js:16797–16834`, `R2W4-07-01`, `R2W1-01-03`):** `pickNegotiatorsV230` เก็บอ้างอิงวัตถุ NPC ตัวเต็ม (`head`, `chief`, `hardliner`) ลง `st._negCacheV230.res` (อายุแคช 30 ticks) และ `serializeWorldForSave` (`L2912–2932`) ไม่ได้ลบทิ้ง หลัง JSON round-trip ความเท่ากัน `_negCacheV230.head === world.npcs[headId]` พังจาก **60/60 รัฐ เหลือ 0/60 รัฐ** ทันที ใน Tick `181–209` จุดเรียกใช้ทั้ง 32 แห่งในระบบเจรจา/คว่ำบาตร/สนธิสัญญาเขียน `memories.push` และอัปเดตสถานะลงบน Zombie Clone ทำให้ **Timeline Diverge ทันทีที่ Tick 181 แม้ไม่ได้เรียก `migrateWorld`** (`6–8` live NPCs เพี้ยน เช่น `NPC_1020.memories: 3 vs 1`) ทั้งยังทำไฟล์เซฟบวม **1.82 MB** (Y2) ถึง **5.16 MB** (Y10) และบรรทัด `L16804` ไม่ตรวจ `getValidNpc(c.hardlinerId)`
2. **การแยกขาด `st.resources !== st.resources12` (`src/engine.js:8417`, `R2W4-07-01`):** ใน RAM `st.resources` เป็น alias ของ `st.resources12` แต่หลัง JSON round-trip แยกเป็น 2 ออบเจกต์อิสระใน **60/60 รัฐ** ทำให้ระบบที่เขียน `st.resources` กับระบบที่อ่าน `st.resources12` หลุดซิงก์ถาวร
3. **การ Serialize ซ้ำซ้อน 4 เท่าในระบบการเงิน (`src/engine.js:13267–13268`, `R2W1-01-07`):** `world.globalFinance = world.globalFinancialSystem` และ `recentCurrencyOps = financialTransactionsLog` แตกออกเป็นข้อมูลซ้ำ 4 ชุดเมื่อ serialize รวมถึง `world._lastDebutNpcsV260` (`L25993`, `L36191`) ที่ฝัง NPC ตัวเต็มค้างในไฟล์เซฟโดยไม่เคยล้าง

### 3.2 `serializeWorldForSave` ทำลายข้อมูลหลักและสร้าง Main-Thread Freeze (`W4-07-02`, `R2W1-01-02`, `R2W4-06-03`, `R2W4-07-07`, `W1-01-01`, `R2W1-01-06`)
จากการตรวจสอบ `src/engine.js:2912–3000` โดยตรง พบความบกพร่องร้ายแรง 5 ประการ:
1. **ลบ Authoritative State ของ NPC ~60+ ฟิลด์ (`L2963–2998`):** สำหรับ NPC ทุกตัวที่ `!npc.playerEdited` โค้ดลบ `competence`, `ambition`, `loyalty`, `integrity`, `riskTolerance`, `militaryIdeology`, `economicIdeology`, `politicalIdeology`, `politicalTrack`, `militaryTrack`, `adminTrack`, `businessTrack`, `grievance`, `humanThought`, `lastDecisionAction`, `lastDecisionReason`, `memories` (ตัดเหลือ 0–2), และ `careerHistory` เมื่อ `migrateWorld` สร้างคืนด้วย RNG คนละลำดับกับ `createInitialWorld` ส่งผลให้ **NPC 2,763 / 2,886 คน (95.7%) กลายพันธุ์อุดมการณ์**, **2,814 / 2,886 คน (97.5%) เพี้ยน `politicalTrack`** (`R2W1-01-02`) และ **601 คนเพี้ยน `competence`** (`W4-07-02`)
2. **ลบโครงสร้างโลกและตัดประวัติศาสตร์ถาวร (`L2933–2962`):** ลบ `dynasties` (`1,758 → 0` เพราะ `migrateWorld` ไม่เคยเรียก `ensureDynastyTracking`, `W1-01-01`), ลบ `navies`/`airForces`/`armies`/`militaryUnits`/`ships` (ทำให้หน่วย `EU` หาย `61 → 60`, เรือ `202 → 199` และประวัติการรบสูญหาย), ตัด `chronicle` (`469 → 100`), `logisticsLog` (`140 → 60`), `intelligenceOps` (`40`), `storyHighlights` (`40`) ส่งผลให้ `actionLedgerV270` หาย 14 แอ็กชันและ `chronicleArchives` ไม่ทำงานหลังโหลด 60 วัน (`W4-07-02`)
3. **Double-Serialization Anti-Pattern (`L2925`):** เรียก `clone = JSON.parse(JSON.stringify(world))` ทั้งก้อนก่อนแล้วค่อย `delete` ฟิลด์ทิ้ง จากนั้น `JSON.stringify(clone)` ซ้ำอีกรอบ ทำให้บล็อก Main Thread นาน **912–1,126 ms** ที่ Y10 และพุ่งสูงสุด **3,394.48 ms** (`R2W4-06-03`)
4. **ไร้ตัวป้องกัน Circular / Non-JSON Types (`R2W4-07-07`):** ไม่มี `WeakSet` cycle guard หรือตัวแปลง `Set`/`Map`/`BigInt` ทำให้ Circular ref และ `BigInt` โยน `TypeError` ทันที ส่วน `Set`/`Map` กลายเป็น `{}` เงียบๆ
5. **รั่วไหล Reentrancy Guard Flags (`R2W1-01-06`):** Flag 4 ตัว (`_inEnsureDeepV150`, `_inTick160`, `_inHandleSuccessionV250`, `_inSyncLegacyParliamentV260`) ไม่มี `try/finally` และไม่ถูก strip ใน `serializeWorldForSave` เสี่ยงค้าง `true` ถาวรและล็อกระบบตายข้ามเซฟ

### 3.3 `migrateWorld` เขียนทับ State จริง, ขัดแย้ง Schema และพัง 13 เคสบน Partial/Legacy Save (`W4-07-03..06`, `R2W4-07-02..04`, `W1-01-01`, `W1-01-03`)
1. **เขียนทับ State ที่วิวัฒนาการแล้วถึง 7 ระบบย่อยบนโลก v2.7.1 เดิม (`W4-07-03`, `R2W4-07-02`):** เพราะขาด version guard (`if (world._vXXX) return;`) การเรียก `migrateWorld` บนเซฟ v2.7.1 ที่ Day 90/180 เปลี่ยนค่าทันที:
   - `ensureWorldSystemsV200` (`L12557`) + `analyzeStatePowerNetwork` (`L10618`) บังคับคำนวณครบ 60 รัฐแซงคิว stagger ของ `stepDay` → เปลี่ยน `realInfluence` ของ NPC **1,747–1,751 คน** (`W4-07-03`)
   - `ensureDeepMilitaryGraphV150` (`L5181`, `L5547`) ทำงานซ้ำเมื่อ `tick - _deepGraphTick >= 60` → บวม `armies` **5.16x** (`38.5 → 198.7 KB`), บวม `militaryUnits` **3.27x** (`79.1 → 258.5 KB`), และรีเซ็ต `airForces.countsByRole` ใน **11–12/60 รัฐ**
   - `ensureStateDeepProfileV170` (`L8419`) คัดลอก `resources12` ทับ `strategicResources` ล้างผลสงคราม/คว่ำบาตรใน **30–31/60 รัฐ**
   - `ensureRegionalParliamentsAndGovernorsV210` (`L13644`) เขียนทับ `nationalSteppingStoneScore` ใน **144–153 เมือง**
   - `enrichCompaniesConnectionV200` (`L12077`) เขียนทับ `strategicImportance`/`politicalInfluence` ใน **35–40 บริษัท**
   - `evaluateStateAllianceCalculusV210` (`L14499`) เขียนทับ `publicApprovalPct` จนเกิดโดมิโนทำให้ **สมาชิก 1 รัฐถอนตัวออกจาก `ALLIANCE_NATO` (`19 → 18`)** และ NPC แยกสายถึง **2,191–2,221 คน** ที่ Tick 360 (`R2W4-07-02`)
2. **Schema Split `political_partner` vs `politicalPartner` (`R2W4-07-03`):** ระบบพรรค v2.6.0 (`L34558`) สร้างความสัมพันธ์เป็น `'political_partner'` (ซึ่งได้โบนัส `+16` ที่ `L9119` แต่ตกหล่นจาก Power Network `L10514`) แต่ `migrateWorld` (`L10386`) แปลงเป็น `'politicalPartner'` ทันทีถึง **922–976 รายการ/โหลด** ทำให้สูตรคำนวณอำนาจสลับข้างก่อน/หลังโหลดเซฟ
3. **สูญหาย Reference ภายใน & Non-Idempotent (`W1-01-01`, `W1-01-03`, `W4-07-06`):** `st._worldRefV260` เป็น `undefined` หลังโหลด (fast-path `L31639` ข้าม `L31658`), `world.autonomousSandbox` เป็น `undefined` จนกว่าจะเข้า `stepDay` (`W1-01-02`), `migrateWorld(migrateWorld(w))` ไม่ Idempotent, ไม่มี wrapper สำหรับ v2.7.1, และ `stepDay` wrapper ซ้อนแบบ LIFO ทำให้หากโหลดเซฟเก่าเข้า `stepDay` โดยตรงจะรัน `ensureWorldSystems` ย้อนลำดับ (`V270 → V160`) ขณะที่ `validateAndHealWorld` (`L10180`) รันกลางสายก่อน v2.0–v2.7
4. **เปราะบางต่อ Legacy / Partial / Corrupted Payloads (`W4-07-04`, `R2W4-07-04`, `R2W3-01-03`):**
   - เซฟก่อน v1.7.0 ที่ไม่มี `world.companies` พังทันทีด้วย `TypeError` ที่ `ensureWorldSystemsV170` (`L9369`) หยุดห่วงโซ่ v2.0–v2.7 ทั้งหมด (`W4-07-04`)
   - Torture Test 29 เคสใน `R2W4-07-04` พบ **Hard `TypeError` Crash 13 เคส** (เช่น `partyV260: {}` → `PTY_NaN` ที่ `L31733`, `summitV230: {}` ที่ `L17884`, missing `cities`/`camps`/`carriers`/`npcs`/`wars`/`metrics`/`convoys`/`state.positions`, และ `null` entries) รวมถึง **ปล่อย `NaN` แพร่กระจายเงียบ** (`tick=NaN`, `seed=NaN`, `gdpB=NaN`, `dateString="null-01-NaN"`) โดย `validateAndHealWorld` ไม่ซ่อม

### 3.4 เส้นทาง Non-Deterministic RNG & Wall-Clock Leaks (`R2W4-07-05`, `R2W4-07-06`, `W1-01-04`, `R2W1-01-05`)
แม้ `src/engine.js` จะปลอด `Math.random()` 100% (0 จุด) แต่ยังทำลาย Bit-Exact Determinism จาก 6 ช่องโหว่:
1. **Wall-Clock Leak ใน `world.metrics.tickTimesMs` (`src/engine.js:2728, 2812`, `R2W4-07-05`):** บันทึกค่า `performance.now()` ลงในออบเจกต์ `world` ทำให้ Fresh Run 2 รอบบน Seed เดียวกันให้ `JSON.stringify(wA) !== JSON.stringify(wB)` ทุกครั้ง (แม้ส่วนอื่นจะต่าง 0 จุด)
2. **Edit-Center PRNG ใช้ `Date.now()` (`src/ui.js:4329, 4811`, `R2W4-07-05`):** ปุ่ม `btnSpawnCustomNPC` และ `btnTriggerAnnualRecruitmentNow` สร้าง `new Engine.SeededRNG(Date.now())` เขียน NPC ลง `world.npcs` โดยตรง
3. **`world.seed = 0` ชนกับ `seed = 2026` (`R2W4-07-06`, `W1-01-04`):** Wrapper 8 ชั้น (v1.7–v2.7.1) ใช้ `(world.seed || 2026)` แปลง falsy `0` เป็น `2026` ทำให้ `w0.summitV230 === w2026.summitV230` (เหมือนกัน 100%)
4. **ละเลย `rngInstance` และซ้ำตัวคูณ Prime (`W1-01-04`, `R2W4-07-06`):** Wrapper 4 ชั้น (`v1.6 L7797`, `v2.6 L37087`, `v2.7.0 L40737`, `v2.7.1 L40995`) ทิ้ง `rngInstance` ที่ส่งเข้ามา, ตัวคูณ `6151` ซ้ำใน v1.1/v2.0 และ `9973` ซ้ำใน v1.0.x/v2.3.0, และ `SeededRNG` เองไม่เก็บ `rng.seed` ลง `world` (`W4-07-05`)
5. **Constant Seeds, `.length` Hash Collisions & `++nextId` Side-Effects (`R2W1-01-05`):** `rollCoverUpV240` (`L22784`), `rollVerdictV240` (`L22830`), `getAntiImmigrationPartyForStateV260` (`L36885`) ไม่ผูก `world.seed`/`world.tick`; `rollAssassinationAttributionV240` (`L23870`) และ `resolveAssassinationV240` (`L23983`) แฮช `String(plot.id).length` แทน `hashStr(plot.id)` ทำให้แผนลอบสังหารที่ ID ยาวเท่ากันได้ RNG เหมือนกัน 100%; `L28799` และ `L29350` ทำ `++world.*.nextId` ในเงื่อนไข fallback ของ RNG
6. **จุดอ่อน `SeededRNG` (`src/engine.js:430–439`, `R2W1-01-05`, `R2W4-07-06`):** String seed ถูกแปลงเป็น `0` ทั้งหมด (`'abc' >>> 0 === 0`) และ `this.seed += 0x6d2b79f5` ขาด `>>> 0` ทำให้หลุดขอบ Int32 เป็น Float64 เมื่อเรียกต่อเนื่องหลายล้านครั้ง

### 3.5 `localStorage` Quota Failure & UI Save/Load Pipeline Breakdown (`W3-01-01`, `W3-01-06`, `R2W3-01-03`, `R2W3-07-02`, `R2W3-07-05`)
- **QuotaExceededError 100% + Silent Swallow (`src/ui.js:12407–12420`):** บันทึก `12.88–43.66 MB` ลง `localStorage.setItem('WORLD2026_V1_17_17_SAVE', json)` เกินโควตา 5 MB ตั้งแต่วันแรก กลืน error ด้วย `catch (err) {}` แล้วแสดง Toast หลอกผู้ใช้ว่าบันทึกเรียบร้อย
- **Zero Import Path (`W3-01-01`, `R2W3-07-02`):** ปุ่ม `btnLoadWorldSlot` อ่านจาก `localStorage` ทางเดียว ไม่มี `<input type="file" accept=".json">` หรือ `FileReader` ทำให้ไฟล์ `.json` ที่ดาวน์โหลดออกมาโหลดกลับไม่ได้เลย (Watchlist Pin/Unpin หาย 100% ข้ามเซสชัน)
- **Blob URL Race Condition (`src/ui.js:12412–12418`, `R2W3-01-03`):** เรียก `URL.revokeObjectURL(url)` แบบ Synchronous ทันทีหลัง `a.click()` โดยไม่แนบ `a` กับ DOM เสี่ยงได้ไฟล์ 0 ไบต์บน Safari/Firefox/Android WebView สำหรับไฟล์ขนาด 13–43 MB
- **Post-Load State Corruption & Stale Caches (`W3-01-06`, `R2W3-01-03`, `R2W3-07-05`):** เขียนทับ `world = JSON.parse(raw)` ก่อน Validate (ไฟล์ `{}` ทำลายโลกปัจจุบันถาวร), ไม่เรียก `startSimulationLoop()`, ไม่ล้าง `MS.baseKey`, `_cachedLinkTokens`/`_cachedLinkTick`, `dlMapSearch`, และ `ensureWatchlistReportChecksV210` (`src/ui.js:4987`) ละเลย `world.watchlistReportTypes` ที่บันทึกไว้

## 4. งบประมาณวิศวกรรมเป้าหมายและแผนงานความยั่งยืน (Target Engineering Budgets & Sustainability Roadmap)

### 4.1 งบประมาณวิศวกรรมเป้าหมาย (Target Engineering Budgets)

| ตัวชี้วัด (KPI) | ค่าปัจจุบัน (v2.7.1 Measured) | งบประมาณเป้าหมาย (Target Budget) | เกณฑ์ผ่านการทดสอบ (Verification Gate) |
| :--- | :---: | :---: | :--- |
| **True Tick Latency (`ms/tick`)** | `21.08 ms/t` avg (`14.5–42.9 ms/t` @ Y10) | **`< 5.0 ms/tick`** (Y0–Y20 avg) | วัดที่ชั้นนอกสุด `L40992` ครอบทั้ง 16 ชั้น ข้าม 3 Seeds × 10 ปี |
| **Max Single-Tick Spike (ms)** | `212.4–642.89 ms` (Annual/Monthly sync) | **`< 25.0 ms`** (p99 `< 12 ms`) | กระจาย Annual/Monthly cycle แบบ Staggered Batch + แยก Modulo Offset |
| **Save Payload Size (Y0–Y10)** | `15.7–43.7 MB` raw UTF-8 (`localStorage` พัง) | **`< 3.0 MB`** (deduped + gzipped) | บันทึกลง **IndexedDB** + Export/Import `.json` / `.json.gz` ผ่าน File API |
| **Serialize / Save Freeze Time** | `912–3,394.48 ms` (Double-Serialize) | **`< 150 ms`** (Single-Pass + Async gzip) | Single-pass `JSON.stringify(world, replacer)` + `CompressionStream('gzip')` |
| **Raw RAM / V8 Heap @ Y10** | Raw `144.1 MB` / Heap `592–975 MB` | **Raw `< 45 MB` / Heap `< 250 MB`** | ย้าย `_summaryCache`/`_stateBuckets` ออกเป็น `WeakMap` เก็บเฉพาะ scalar/ID |
| **Save/Load Round-Trip Determinism** | พังที่ Tick +1 (`95.7%` NPC กลายพันธุ์) | **100% Lossless & Bit-Exact (0 Diffs)** | `Tick 180 → Save → Load → +180 Ticks` ตรงกับ Uninterrupted Run 100% ข้าม 3 Seeds |
| **20-Year Soak Crash & Drift Rate** | Crash ที่ Y6 (`1/6` Seeds), GDP `-25%` | **0 Crashes @ 20y (7,300 ticks × 5 Seeds)** | ไม่มี Orphan Parties, GDP/Inflation/Debt/Companies/Demographics อยู่ในกรอบสมดุล |

### 4.2 แผนงานวิศวกรรมความยั่งยืน 3 ระยะ (Phased Sustainability Roadmap)

#### ระยะที่ 1: หยุดเลือดไหลและกู้คืน Save/Load + Crash Safety (P0 — Must Ship First)
1. **กู้คืน Browser Persistence + Import/Export (`W3-01-01`, `W4-07-01`, `R2W3-01-03`, `R2W3-07-02`):**
   - ย้าย Browser Save Slot จาก `localStorage` ไปยัง **IndexedDB** (รองรับ 100+ MB พร้อมเก็บสำเนาบีบอัดด้วย `CompressionStream('gzip')` และลบ `catch (err) {}` เพื่อแจ้ง error จริง)
   - เพิ่มปุ่ม `📥 Import JSON` (`<input type="file" accept=".json,.gz">`) ที่ Validate Schema บนตัวแปรชั่วคราวก่อนแทนที่ `world`, หน่วง `setTimeout(() => URL.revokeObjectURL(url), 5000)`, และสร้าง `invalidateWorldUiCaches()` ล้าง `MS.baseKey`, `_cachedLinkTokens`, `dlMapSearch`, `uiState.watchCheckedGroups` + เรียก `startSimulationLoop()`
   - อัปเดตชื่อไฟล์ export ให้ใช้ `Engine.VERSION` แทน `v1_18_0`
2. **ปิด P0 Runtime Crashes (`W4-06-01`, `R2W4-06-10`, `R2W3-07-01`, `R2W3-01-01`):**
   - ยุบพรรคกำพร้า (`party.status = 'DISSOLVED'`) ทันทีเมื่อผนวกรัฐ/ยุบรัฐ เพิ่ม guard ใน `startLeadershipContestV260` (`L32746`), `generateContextualNPC` (`L1184`) และเพิ่มตัว sweep ใน `validateAndHealWorld`
   - แก้ `ensureWorldEntityGraph()` (`L4683–4703`) ให้ merge `army.troops` แทนการเขียนทับ (ปลดล็อก Battle Dossier และ Deep Chronicle ทั้ง 8 หมวด)
   - ยกเลิก Auto-Run Benchmark ใน `renderBenchmarkView()` (`src/ui.js:5628`) และเปลี่ยนเป็น Async Chunked / Web Worker
3. **ทำ Save/Load ให้ Lossless 100% และหยุด De-Aliasing (`W4-07-02`, `R2W4-07-01`, `R2W1-01-02`, `R2W1-01-03`):**
   - **หยุดลบ Authoritative State** ใน `serializeWorldForSave` (`L2933–2998`): เก็บ `dynasties`, กองทัพ, และฟิลด์ NPC ที่เปลี่ยนตามเวลาจริงไว้ครบถ้วน ลดขนาดด้วยการ **Deduplicate + Compress** แทนการทำลายข้อมูล
   - แก้ `pickNegotiatorsV230` (`L16824`) ให้เก็บเฉพาะ `{ tick, headId, chiefId, hardlinerId }` (ไม่เก็บ NPC object ตัวเต็ม + ตรวจ `hardlinerId`), ลบ `_negCacheV230` ออกจาก Save และ re-bind `st.resources = st.resources12` ใน `migrateWorld` (ลดขนาดเซฟทันที **~5.16 MB** ที่ Y10 และแก้ Divergence ที่ Tick 181)
   - เปลี่ยน `serializeWorldForSave` จาก Double-Serialize (`L2925`) เป็น **Single-Pass `JSON.stringify(world, safeReplacer)`** พร้อม `WeakSet` cycle guard, แปลง `Set`/`Map`/`BigInt`, และข้าม derived caches + `_in*` reentrancy flags + `globalFinance` alias (ลดเวลา Serialize ลง 60%–75% จาก `1–3.4s` เหลือ `< 300 ms` ก่อน gzip)

#### ระยะที่ 2: ปลดล็อก Determinism, `migrateWorld` Idempotency และลดขนาด Save สู่ `< 3 MB` (P1)
1. **ทำให้ `migrateWorld` ปลอดภัยและ Idempotent 100% (`W4-07-03..06`, `R2W4-07-02..04`, `W1-01-01..03`):**
   - แยก **Schema Migration** (รันครั้งเดียวเมื่อ `world._schemaVersion < TARGET`) ออกจาก **Runtime Cache Rebuild** ใส่ version guard ทุก `ensureWorldSystemsV*` เพื่อหยุดการเขียนทับ 7 ระบบย่อย (`realInfluence`, `armies`, `strategicResources`, `citySteppingStone`, `companyStratImp`, `airForces.countsByRole`, `allianceApproval`)
   - สร้าง `sanitizeWorldSchema(world)` ต้นสาย `migrateWorld` เพื่อกัน `TypeError` ทั้ง 13 เคส + `v1.6` missing `companies` และซ่อม `NaN`/`Infinity` ด้วย `Number.isFinite`
   - รวมมาตรฐาน `political_partner` → `'politicalPartner'` (`L34558`, `L9119`, `L10514`), ผูก `st._worldRefV260` ก่อน fast-path (`L31639`), เพิ่ม `ensureWorldSystemsV271`, ย้าย `validateAndHealWorld` ไปท้ายสาย `migrateWorld`, และให้ `stepDay` ชั้นนอกสุดเรียก `migrateWorld` แบบ forward-order
2. **ปิดช่องโหว่ Determinism & RNG (`R2W4-07-05..06`, `W1-01-04`, `R2W1-01-05`, `R2W1-01-06`):**
   - ย้าย `tickTimesMs` ออกจาก `world` (ไปเก็บใน runtime profiler นอก `world` และจับเวลาที่ชั้นนอกสุด `L40992` เพื่อให้เห็น True Latency 100%)
   - เปลี่ยน `Date.now()` ใน `src/ui.js:4329, 4811` เป็น deterministic seed จาก `(world.seed, world.tick, world.nextId)`
   - แก้ `(world.seed || 2026)` → `(Number.isFinite(world.seed) ? world.seed : 2026)` ทุก wrapper, รับ `rngInstance || ...` ครบ 16 ชั้น, แยกตัวคูณ Prime ที่ซ้ำ, แก้ `L22784`/`L22830`/`L36885`/`L23870`/`L23983`/`L28799`/`L29350`, ใส่ `>>> 0` + string hash ใน `SeededRNG`, และครอบ `_in*` flags ด้วย `try/finally`
3. **Deduplication & Compaction เพื่อคุม Save Size `< 3 MB` (`R2W4-06-03`, `R2W1-01-07`, `W4-06-06..07`):**
   - ยุบ `state.legislationV230` (`1.65 MB`) ให้เก็บเฉพาะ ID อ้างอิง `world.legislationV230` (ประหยัด **~1.65 MB**)
   - ลด cap `NPC.actionLogV270` (`13.59 MB` @ Y10) จาก 20 เหลือ 3–5 รายการสำหรับ Tier 2–3 และเก็บแบบ compact tuple/ring buffer (ประหยัด **~10–11 MB**)
   - ตัด/สรุป `actionLedgerV270` (`1.75 MB`) เหลือ 200 รายการล่าสุด + summary stats, ลบซาก `youthV270` อายุ 22 ที่ convert แล้วทันที (`423 KB`), และเพิ่ม pruning ใน `compressWorldHistoryAndChronicle` สำหรับ `theaterCommands` (`456 KB`), `battles` (`516 KB`), `scandalV240.archive` (`368 KB`), `spyNetworks`, `summitV230.cooldowns`
   - รวมหลัง Dedup (Raw JSON `~12–14 MB` ที่ Y10 แทน `43.7 MB`) เมื่อบีบด้วย **gzip (`~5x–6x` ratio สำหรับ JSON ซ้ำรูปแบบ)** จะได้ไฟล์เซฟขนาด **`~2.0–2.6 MB` ตลอดช่วง Y0–Y10** (ผ่านเกณฑ์ `< 3 MB`)

#### ระยะที่ 3: บีบ CPU ต่ำกว่า `< 5 ms/tick`, คุม Heap `< 250 MB` และฟื้นฟูสมดุล 10–20 ปี (P1–P2)
1. **Engine Performance & Memory Architecture (`R2W4-06-01..02`, `R2W4-06-08..09`, `W3-01-04..05`, `R2W3-01-04`, `R2W3-07-07`):**
   - ย้าย `_summaryCache` (`49.49 MB`) และ `_stateBuckets` (`37.11 MB`) ออกจาก `world` ไปเป็น `WeakMap` นอก `world` ที่เก็บเฉพาะตัวเลขสรุปและ ID arrays (ลด Raw RAM footprint ทันที **-60% / -86.6 MB**)
   - ทำ Index `militaryUnitsByState` และ `parentArmyMap` เพื่อกำจัด $O(W \times P \times U)$ ใน `createOrUpdateCoalitionTheaterCommandV210` (`+1,585%` drift) และ `ensureDeepMilitaryGraphV150` (`332 ms` spike)
   - กระจาย `runAnnualGenerationalAndCareerCycle` (`avg 124 ms`, `max 396 ms`) เป็น Staggered Batch (5 รัฐ/tick ในช่วง 12 วันแรกของปี) และกระจาย Modulo Offsets ที่ชนกัน (`W1-01-08`) เพื่อตัด Spike `643 ms` ลงต่ำกว่า `25 ms`
   - ฝั่ง UI: ย้าย `[data-chron-cat]` ออกจากลูป 21 รอบ (`W3-01-04`), ใช้ Event Delegation + throttle `250 ms` + pagination 80–100 รายการใน `renderChronicleView` & `renderObserverWindow` (`R2W3-07-07`), เปลี่ยน `setInterval` เป็น Recursive `setTimeout` + `document.hidden` pause (`W3-01-05`, `R2W3-01-04`), และตรวจ `sysOpen` ใน `renderTopBar` (`R2W3-01-09`)
2. **ฟื้นฟูสมดุลมหภาคและความมีชีวิต 10–20 ปี (`W4-06-02..05`, `W4-06-08`, `R2W4-06-04..07`, `R2W1-01-01`, `R2W1-01-04`, `R2W1-01-08`):**
   - **เศรษฐกิจ & สงครามการค้า:** ใส่เพดาน `cumulativeCostPct < 6%` และเงินเฟ้อสะสมฝั่งผู้คว่ำบาตร (`L18578`, `L18636`), เพิ่ม Sunset Timer 18–24 เดือนให้มาตรการสงครามการค้า (แก้ cap `120/120` ตันถาวร), สเกลต้นทุน `DEVELOP_CITY_INFRA`/`STABILIZE_GOVERNANCE` ตาม GDP + ลบข้อยกเว้น `world.tick > 5` (แก้คลังร่วง `-69%` ใน Y1), เพิ่มกลไก Debt Restructuring เมื่อ `debtToGdpPct > 300%`
   - **บริษัท, เทคโนโลยี & ประชากร:** แก้ `L37906` (`st.techBranches.cyber` → `softwareAvionics`/`electronics`) + ใส่ Market Saturation Cap `<= 20%/sector` (แก้บริษัท 96.8% ยุบเหลือ 3 สาย), เปลี่ยนสูตร R&D เป็น `Math.sqrt(rndBudgetB)` + Exponential Cost เหนือ `lvl 85`, เพิ่ม Natural City Population Growth `+0.2%..+0.8%/ปี`, กระจายอายุรับเข้า NPC ใหม่ช่วง `26–38 ปี` + เร่งเลื่อนขั้น `Tier 0 → Tier 1` (แก้ Hollow Middle `-82%`)
   - **ปลุกคืนระบบที่ตายสนิท:** ลบ `if (world.tick % 3 === 0)` ใน `evaluateWarCapitulations` (`L7002`), เรียก `applyLinkRivalExecutivePoachingV270` ในรอบรายเดือน/ไตรมาส, รีเซ็ต `st._partyRelYearlyGainV260` ทุกปีใหม่ (`L34509`), และซ่อม Dangling References ทั้ง 9 ระบบใน `executeStateUnification` (`L4457–4547`)

### 4.3 ชุดทดสอบ Regression อัตโนมัติที่ต้องเพิ่มใน `tests/` ก่อนปิดรอบแพตช์
1. **`test_saveload_lossless_determinism.js`:** รัน 3 Seeds × (`180 ticks → serialize → gzip → gunzip → parse → migrateWorld → +180 ticks`) ตรวจว่า Diff กับ Uninterrupted 360-tick Run เท่ากับ **0** (ยกเว้น external profiler) และ `migrateWorld(migrateWorld(w)) === migrateWorld(w)` 100%
2. **`test_migrate_torture.js`:** ทดสอบ Legacy Saves (v1.6–v2.7.0) + 29 Corrupted/Partial Payloads ต้องรอด **0 `TypeError`** และ **0 `NaN` propagation**
3. **`test_soak_20yr_budget.js`:** รัน 5 Seeds × `7,300 ticks` (20 ปี) ตรวจ Hard Gates: `0 Crashes`, `0 Orphan Parties`, `True ms/tick < 5.0 ms`, `Max Spike < 25 ms`, `Gzipped Save < 3.0 MB`, `V8 Heap < 250 MB`, GDP โลกอยู่ในช่วง `±25%`, `Max Sector Share <= 25%`, และ `Trade War Cap < 85%`
