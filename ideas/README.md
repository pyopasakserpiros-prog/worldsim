# 💡 คลังไอเดีย WORLD 2026 (Idea Bank)

โฟลเดอร์นี้เก็บไอเดียสำหรับพัฒนา WORLD 2026 ในอนาคต

> [!IMPORTANT]
> ไอเดียในโฟลเดอร์นี้ **ยังไม่ได้รับอนุมัติให้พัฒนา** ตาม `Agents.docx` (ข้อ *ห้ามเริ่มงานที่ยังไม่ได้รับอนุญาต*) ไอเดียไหนจะลงมือทำได้ต้องให้เจ้าของโครงการสั่งก่อนเท่านั้น
> และทุกไอเดียต้องอยู่ใต้รัฐธรรมนูญ `Agents.docx` เสมอ: ผู้เล่นเป็นผู้สังเกตการณ์, ทุกเหตุการณ์มีผู้กระทำและแรงจูงใจ, ใช้กติกาเดียวกันทุกรัฐ, ห้ามลดรายละเอียดของระบบ, ห้ามใช้ `Math.random`, ต้องรักษา Hard Caps และงบเวลาประมวลผล

---

## ไฟล์ในโฟลเดอร์

| ไฟล์ | เนื้อหา |
| :--- | :--- |
| [001_observer_storytelling_pack.md](./001_observer_storytelling_pack.md) | ชุดที่ 1: เล่าเรื่องและติดตาม, ระบบจำลองใหม่, มุมมองย้อนหลัง (A1–C3) |
| [002_world_forces_and_new_actors_pack.md](./002_world_forces_and_new_actors_pack.md) | ชุดที่ 2: พลังระยะยาวของโลก, ผู้เล่นหน้าใหม่ในโลก, เศรษฐกิจ/ภูมิศาสตร์, ประสบการณ์ผู้สังเกตการณ์ (D1–G5) |
| [_TEMPLATE.md](./_TEMPLATE.md) | แม่แบบสำหรับเพิ่มไอเดียใหม่ |

---

## สถานะไอเดีย

| สัญลักษณ์ | ความหมาย |
| :---: | :--- |
| 💡 | ไอเดีย (ยังไม่ได้ตรวจโค้ด) |
| 🔍 | กำลังตรวจโค้ดว่ามีบางส่วนอยู่แล้วหรือไม่ |
| 📐 | ออกแบบแล้ว รออนุมัติ |
| 🚧 | กำลังพัฒนา |
| ✅ | เสร็จแล้ว (ระบุเวอร์ชัน) |
| ❌ | ยกเลิก/ไม่ทำ (ระบุเหตุผล) |

ระดับความเสี่ยง: **ต่ำ** = ชั้นสังเกตการณ์/UI ไม่แตะการตัดสินใจของ AI · **กลาง** = มีผลย้อนกลับเข้าระบบเดิม · **สูง** = เปลี่ยนการตัดสินใจของ AI หรือสมดุลโลก ต้องจำลองยาวหลาย seed

---

## ดัชนีไอเดียทั้งหมด

### ชุดที่ 1 — [001_observer_storytelling_pack.md](./001_observer_storytelling_pack.md)

| รหัส | ไอเดีย | กลุ่ม | ความเสี่ยง | สถานะ |
| :--- | :--- | :--- | :--- | :---: |
| A1 | เส้นเรื่อง (Story Arcs) | เล่าเรื่อง | ต่ำ | 💡 |
| A2 | ชีวประวัติ + ข่าวมรณกรรม | เล่าเรื่อง | ต่ำ | 💡 |
| A3 | แจ้งเตือนอัจฉริยะ + หยุดเวลาอัตโนมัติ | เล่าเรื่อง | ต่ำ | 💡 |
| A4 | เปิดเผยเอกสารลับ (Declassification) | เล่าเรื่อง | กลาง | 💡 |
| A5 | หอเกียรติยศ & สถิติโลก | เล่าเรื่อง | ต่ำ | 💡 |
| B1 | ความทะเยอทะยานส่วนตัวของ NPC | ระบบจำลอง | สูง | 💡 |
| B2 | คู่ปรับตลอดกาล (Personal Rivalries) | ระบบจำลอง | กลาง | 💡 |
| B3 | สื่อมวลชน & ข่าวเดียวสองมุม | ระบบจำลอง | กลาง | 💡 |
| B4 | มหกรรมกีฬาโลก & Soft Power | ระบบจำลอง | กลาง | 💡 |
| C1 | ไทม์แลปส์แผนที่ (History Replay) | ย้อนหลัง | ต่ำ | 💡 |
| C2 | ตำราประวัติศาสตร์รายทศวรรษ | ย้อนหลัง | ต่ำ | 💡 |
| C3 | ทายผลประวัติศาสตร์ (Observer Predictions) | ย้อนหลัง | ต่ำ | 💡 |

### ชุดที่ 2 — [002_world_forces_and_new_actors_pack.md](./002_world_forces_and_new_actors_pack.md)

| รหัส | ไอเดีย | กลุ่ม | ความเสี่ยง | สถานะ |
| :--- | :--- | :--- | :--- | :---: |
| D1 | การเปลี่ยนแปลงภูมิอากาศระยะยาว | พลังระยะยาว | สูง | 💡 |
| D2 | โครงสร้างประชากร & สังคมสูงวัย | พลังระยะยาว | สูง | 💡 |
| D3 | ยุคเทคโนโลยี & การค้นพบครั้งใหญ่ | พลังระยะยาว | กลาง | 💡 |
| D4 | กระแสอุดมการณ์ข้ามพรมแดน (Zeitgeist) | พลังระยะยาว | กลาง | 💡 |
| E1 | องค์กรอาชญากรรมข้ามชาติ | ผู้เล่นใหม่ | กลาง | 💡 |
| E2 | ชุมชนพลัดถิ่น (Diaspora) | ผู้เล่นใหม่ | กลาง | 💡 |
| E3 | สหภาพแรงงาน & ขบวนการสังคม | ผู้เล่นใหม่ | กลาง | 💡 |
| E4 | ศาล & วิกฤตรัฐธรรมนูญ (ต่ออายุอำนาจ / ถอดถอน) | ผู้เล่นใหม่ | สูง | 💡 |
| E5 | สายลับสองหน้า & การล่าไส้ศึก | ผู้เล่นใหม่ | กลาง | 💡 |
| E6 | สถาบันศาสนาและความเชื่อ | ผู้เล่นใหม่ | สูง (อ่อนไหว) | 💡 |
| F1 | ตลาดหุ้นโลก ฟองสบู่ & วิกฤตการเงิน | เศรษฐกิจ/ภูมิศาสตร์ | สูง | 💡 |
| F2 | เมกะโปรเจกต์ & การทูตกับดักหนี้ | เศรษฐกิจ/ภูมิศาสตร์ | กลาง | 💡 |
| F3 | สงครามแย่งน้ำ & ลุ่มแม่น้ำข้ามชาติ | เศรษฐกิจ/ภูมิศาสตร์ | กลาง | 💡 |
| F4 | ตลาดค้าอาวุธ & ล็อบบี้อุตสาหกรรมกลาโหม | เศรษฐกิจ/ภูมิศาสตร์ | กลาง | 💡 |
| G1 | ผลกระทบผีเสื้อ: แตกโลกคู่ขนานแล้วเทียบกัน | ผู้สังเกตการณ์ | ต่ำ | 💡 |
| G2 | โหมดผู้กำกับ: กล้องตามจุดร้อนอัตโนมัติ | ผู้สังเกตการณ์ | ต่ำ | 💡 |
| G3 | สรุป "ระหว่างที่คุณไม่อยู่" | ผู้สังเกตการณ์ | ต่ำ | 💡 |
| G4 | แดชบอร์ดเทียบสองประเทศ / สองบุคคล | ผู้สังเกตการณ์ | ต่ำ | 💡 |
| G5 | บันทึกส่วนตัวของตัวละคร (NPC Diary) | ผู้สังเกตการณ์ | ต่ำ | 💡 |

### ชุดไอเดียวิสัยทัศน์จาก Deep Audit v2.7.1 (`docs/audit_v271/wave7_new_ideas_vision/`)

| รหัส | ไฟล์ | หัวข้อ | สถานะ |
| :--- | :--- | :--- | :---: |
| W7-01 | [IDEA_01_shadow_fleets_chokepoint_insurance_ecology.md](../docs/audit_v271/wave7_new_ideas_vision/IDEA_01_shadow_fleets_chokepoint_insurance_ecology.md) | Shadow Fleets, Chokepoint & Insurance Ecology | 💡 |
| W7-02 | [IDEA_02_epistemic_ecosystems_cognitive_fragmentation.md](../docs/audit_v271/wave7_new_ideas_vision/IDEA_02_epistemic_ecosystems_cognitive_fragmentation.md) | Epistemic Ecosystems & Cognitive Fragmentation | 💡 |
| W7-03 | [IDEA_03_diaspora_empires_brain_drain_remittance_corridors.md](../docs/audit_v271/wave7_new_ideas_vision/IDEA_03_diaspora_empires_brain_drain_remittance_corridors.md) | Diaspora Empires, Brain Drain & Remittance Corridors | 💡 |
| W7-04 | [IDEA_04_transboundary_water_basins_climate_insurance_collapse.md](../docs/audit_v271/wave7_new_ideas_vision/IDEA_04_transboundary_water_basins_climate_insurance_collapse.md) | Transboundary Water Basins & Climate Insurance Collapse | 💡 |
| W7-05 | [IDEA_05_sovereign_compute_cartels_grid_diplomacy.md](../docs/audit_v271/wave7_new_ideas_vision/IDEA_05_sovereign_compute_cartels_grid_diplomacy.md) | Sovereign Compute Cartels & Grid Diplomacy | 💡 |
| W7-06 | [IDEA_06_parallel_clearinghouses_sanctions_evasion_cartels.md](../docs/audit_v271/wave7_new_ideas_vision/IDEA_06_parallel_clearinghouses_sanctions_evasion_cartels.md) | Parallel Clearinghouses & Sanctions Evasion Cartels | 💡 |
| W7-07 | [IDEA_07_constitutional_drift_judicial_capture_civic_memory.md](../docs/audit_v271/wave7_new_ideas_vision/IDEA_07_constitutional_drift_judicial_capture_civic_memory.md) | Constitutional Drift, Judicial Capture & Civic Memory | 💡 |
| W7-08 | [IDEA_08_observer_documentary_engine_living_chronicle.md](../docs/audit_v271/wave7_new_ideas_vision/IDEA_08_observer_documentary_engine_living_chronicle.md) | Observer Documentary Engine & Living Chronicle | 💡 |
| W7-09 | [IDEA_09_god_sandbox_counterfactual_lab_butterfly_diff.md](../docs/audit_v271/wave7_new_ideas_vision/IDEA_09_god_sandbox_counterfactual_lab_butterfly_diff.md) | God Sandbox Counterfactual Lab & Butterfly Diff | 💡 |

### ไอเดียเดิมจาก `ROADMAP.md` (Future Candidates)
- ประกันภัยเดินเรือ & การปิดล้อมช่องแคบ (Maritime Chokepoints)
- การแข่งขันอวกาศ อาวุธต่อต้านดาวเทียม & การตัดสายเคเบิลใต้น้ำ

---

## วิธีเพิ่มไอเดียใหม่
1. คัดลอก [_TEMPLATE.md](./_TEMPLATE.md) แล้วตั้งชื่อไฟล์ใหม่ตามลำดับ เช่น `003_<ชื่อชุด>.md`
2. ตั้งรหัสไอเดียต่อจากรหัสล่าสุด (กลุ่มใหม่ใช้ตัวอักษรถัดไป เช่น `H1`)
3. เพิ่มแถวในตาราง **ดัชนีไอเดียทั้งหมด** ในไฟล์นี้
4. พอไอเดียไหนเริ่มพัฒนาหรือเสร็จ ให้อัปเดตสถานะและใส่เวอร์ชันที่ปล่อย
