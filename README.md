# WORLD 2026 (`worldsim`)

เกมจำลองโลกภูมิรัฐศาสตร์ เศรษฐกิจ การเมือง สงคราม วงศ์ตระกูล และชีวิตตัวละครข้ามรุ่นแบบ **Observer-First Living World Sandbox** ภาษาไทย ทำงานแบบไฟล์เดี่ยวบนเบราว์เซอร์ (`index.html`) โดยคอมไพล์จากโค้ดต้นทาง 3 ไฟล์ใน `src/`

- **เวอร์ชันฐานปัจจุบัน**: `v2.7.1` (*Pure Observer & Full Autonomy*)
- **ขนาดโลก**: 60 รัฐเอกราช (แยกยุโรป 18 ประเทศ + พันธมิตร EU แบบพลวัต), 474 เมืองจริง, 121 ฐานทัพ, 6 กองเรือบรรทุกเครื่องบิน, 14 อุดมการณ์พรรคการเมือง, 16 ความต้องการเชิงยุทธศาสตร์โลก, 14+12 เส้นใยอำนาจ และระบบผู้ประกอบการ/คนรุ่นใหม่

---

## รัฐธรรมนูญและเอกสารสำคัญ (อ่านตามลำดับก่อนเริ่มงาน)

> [!IMPORTANT]
> **`Agents.docx`** ที่รากโปรเจกต์คือ **รัฐธรรมนูญและกฎเหล็กสูงสุดของเกม WORLD 2026** ห้ามแก้ไข ลบ เปลี่ยนชื่อ หรือลดทอนข้อกำหนดโดยไม่ได้รับอนุญาตจากเจ้าของโครงการโดยตรง

ลำดับการอ่านเมื่อเปิดเซสชั่นใหม่:
1. `Agents.docx` — วิสัยทัศน์ Observer-First, Strict World Symmetry, Zero-Detail-Loss และ Technical Hard Locks
2. `CHECKPOINT.md` — สถานะเวอร์ชันล่าสุดและเกณฑ์ห้ามถอยหลัง
3. `ROADMAP.md` — แผนพัฒนาและฟีเจอร์ที่เสร็จแล้ว/แผนอนาคต
4. `QA_REPORT.md` — ผลทดสอบอัตโนมัติและงบประมาณประสิทธิภาพล่าสุด
5. `CHANGELOG.md` — ประวัติการเปลี่ยนแปลงระบบและ UI
6. `docs/ACTOR_AUDIT_V270.md` และ `docs/REAL_NAMES_V250.md` (เมื่อแตะพงศาวดาร/ชื่อตัวละคร)

---

## โครงสร้างโปรเจกต์

```text
worldsim/
├── Agents.docx                  # รัฐธรรมนูญและกฎเหล็กของเกม (ห้ามแก้ไขโดยไม่ได้รับอนุญาต)
├── index.html                   # ไฟล์เดี่ยวพร้อมเล่นในเบราว์เซอร์ (สร้างจาก npm run build)
├── package.json                 # สคริปต์ build / check / test / serve / pack
├── src/
│   ├── engine.js                # Simulation Engine (60 รัฐ, AI, เศรษฐกิจ, การเมือง, สงคราม, ตระกูล, NPC)
│   ├── geo_data.js              # พิกัดแผนที่โลก เมือง และฐานทัพ (window.W26_GEO)
│   └── ui.js                    # UI, Map, Modals, Watchlist, Edit Hub (window.W26_DEBUG)
├── tools/
│   ├── build_index.js           # รวม src/* 3 ไฟล์เข้า index.html ตามลำดับเป๊ะ
│   ├── check_invariants.js      # ตรวจ Hard Locks อัตโนมัติ (Math.random=0, sync, syntax, version)
│   └── pack_release.js          # แพ็ก ZIP ส่งมอบเข้า dist/ พร้อม testzip, clean-extract และ SHA-256
├── tests/
│   ├── test_and_benchmark.js    # ชุดทดสอบอัตโนมัติ 466+ checks + 360-Day Benchmark + 5Y Determinism + 10Y Soak
│   └── benchmark_results.json   # ผล Benchmark ล่าสุด
├── docs/                        # เอกสารอ้างอิงเฉพาะทาง (ACTOR_AUDIT, REAL_NAMES) และรายงาน Deep Audit (`docs/audit_v271/`)
├── ideas/                       # คลังไอเดียสำหรับพัฒนาในอนาคต (ยังไม่อนุมัติจนกว่าเจ้าของโครงการสั่ง)
├── World2026_*Report.md         # รายงานตรวจบัคและความเป็นกลางสำหรับรอบพัฒนาปัจจุบัน
└── .agents/skills/              # Project skills สำหรับ AI ที่ทำงานใน repo นี้
```

---

## คำสั่งมาตรฐานในการพัฒนา

```bash
# 1. ตรวจ Hard Locks อย่างเร็ว (~1 วินาที: syntax, Math.random=0, index.html sync, version)
npm run check:invariants

# 2. คอมไพล์ index.html ใหม่ทุกครั้งหลังแก้ไฟล์ใน src/
npm run build

# 3. รันชุดทดสอบอัตโนมัติครบชุด (เพิ่ม heap 4GB สำหรับ Termux/Android)
npm test

# 4. เปิดเว็บเซิร์ฟเวอร์เล่น/ตรวจ UI ในเบราว์เซอร์ (http://localhost:8080)
npm run serve

# 5. แพ็กไฟล์ ZIP ส่งมอบลง dist/ พร้อมตรวจความสมบูรณ์และ SHA-256
npm run pack -- <ThemeName>
# หรือรัน full test บนไฟล์ที่แตกออกมาด้วย:
npm run pack -- <ThemeName> --run-tests
```

---

## นโยบาย Branch

- **`main`**: ซอร์สโค้ดฐานพัฒนาที่สะอาด (ไม่มีไฟล์ `.zip` ซ้อนในพื้นที่ทำงาน)
- **`archive/release-zips`**: สาขาเก็บไฟล์ `.zip` สำรองของแต่ละเวอร์ชัน (เช่น `World2026_v2_7_1_PureObserverAndFullAutonomy.zip`)
- **Feature / Bugfix Branches**: แตกสาขาย่อยจาก `main` (เช่น `fix/v2.7.2-bugs`) เมื่อเริ่มลงมือแก้โค้ดใหญ่หรือทำงานควบคู่หลาย AI
