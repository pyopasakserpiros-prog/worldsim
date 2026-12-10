# รายงานการตรวจสอบเชิงลึก รอบที่ 2 (Pass-2 Deep Forensic Re-Audit) — R2W2-09: เรื่องอื้อฉาว ศาล การจำคุก การแปรพักตร์ และแผนลอบสังหาร

- **รหัสผู้ตรวจ:** Auditor R2W2-09 (Pass-2 Wave 2 — Politics, Society & Lifepaths)
- **โปรเจกต์ / เวอร์ชัน:** World 2026 v2.7.1 (Read-Only Forensic Audit — ไม่มีการแก้ไขไฟล์ใน `world2026_dev/`)
- **ขอบเขตไฟล์ที่ตรวจสอบ:** `src/engine.js` (แกนหลัก V2.4.0 บรรทัด `22219–24565`, ตัวเชื่อมโยงและ Wrapper V2.6.0 บรรทัด `29752–36150`, และจุดเชื่อมต่อ V2.7.0)
- **การคัดกรองไม่ให้ซ้ำกับรอบที่ 1:** ตรวจสอบเทียบกับ `W2_09_scandals_defections_assassinations.md` (`W2-09-01` ถึง `W2-09-16`) ครบทุกรายการแล้ว — รายงานฉบับนี้บรรจุเฉพาะ **ข้อค้นพบใหม่ทั้งหมด 13 รายการ (`R2W2-09-01` ถึง `R2W2-09-13`)** ที่ยืนยันด้วยการรัน Node.js Probe จริงบนเอนจิน
- **วันที่ตรวจสอบ:** 2026-12-10
- **เลนส์หลัก:** Judicial Independence vs Authoritarian Capture, Prison Release/Escape/Pardon Lifecycle, Defection Destination Selection, Assassination Detection/Retaliation, Scandal Media/Approval Decay, Strict Neutrality และ 100% Organic Emergence

---

## สรุปภาพรวม (Executive Summary)

จากการตรวจสอบเชิงลึกระดับข้ามเวอร์ชัน (V2.4.0 ↔ V2.6.0 Wrappers ↔ V2.7.0) ร่วมกับการรัน Node.js Probe ทั้งแบบเจาะจงสถานะและแบบ Monte Carlo 200 คดีทั่ว 5 ระบอบการปกครอง พบข้อบกพร่องเชิงโครงสร้างใหม่ที่ยังไม่ถูกค้นพบในรอบที่ 1 รวมทั้งสิ้น **13 รายการ**:

| ระดับความรุนแรง | จำนวน | รหัสรายการ |
|---|---:|---|
| **P0 (Critical)** | 3 | `R2W2-09-01`, `R2W2-09-02`, `R2W2-09-03` |
| **P1 (High)** | 6 | `R2W2-09-04`, `R2W2-09-05`, `R2W2-09-06`, `R2W2-09-07`, `R2W2-09-08`, `R2W2-09-09` |
| **P2 (Medium)** | 3 | `R2W2-09-10`, `R2W2-09-11`, `R2W2-09-12` |
| **P3 (Low)** | 1 | `R2W2-09-13` |
| **รวมทั้งหมด** | **13** | |

---

## รายละเอียดข้อค้นพบใหม่ (Detailed New Findings)

### `R2W2-09-01` — ความเป็นอิสระของศาลกับอิทธิพลเผด็จการกลับขั้ว (Polarity Inversion) และคำนวณซ้ำสองชั้นจนผู้นำพรรครัฐบาลในระบอบเผด็จการไม่มีวันถูกตัดสินจำคุก

**ระดับความรุนแรง:** P0

- **ตำแหน่งโค้ด:** `src/engine.js:22813, 22833–22853` (`rollVerdictV240`) และ `src/engine.js:36006–36039` (V2.6.0 Wrapper ของ `rollVerdictV240`)
- **หลักฐานจาก Node.js Probe:**
  - **Polarity Inversion (กลับขั้ว 8 จาก 11 รัฐเผด็จการ/พรรคเดียว/ทหาร):**
    ```text
    Auth/Junta/OneParty HEAD_OF_STATE with non-ruling party (polarity inversion): 8
    [RU(OPPOSITION, judCap=65), ME(OPPOSITION, 65), MM(UNDERGROUND, 90),
     EG(OPPOSITION, 65), SA(OPPOSITION, 65), IR(OPPOSITION, 65),
     AE(OPPOSITION, 65), ET(OPPOSITION, 65)]
    Cabinet/Military officials party status: { cabTotal: 455, cabNoParty: 0, cabRulingParty: 158, cabOppParty: 297 }
    ```
    เมื่อทดสอบ `MM` (`Military_Junta`, `judiciaryCaptureIndex = 90`) ที่ `evidence = 100, publicOutrage = 100`: `HEAD_OF_STATE` ซึ่งถูกผูกไว้กับพรรค `UNDERGROUND` ได้ `headMaxGuilt = 79.5` (`59.0% CONVICTED`) เพราะ Wrapper บวก `+0.08 * 90 = +7.2` แทนที่จะลบ `-0.12 * 90 = -10.8` (เบี่ยงเบนกลับขั้วถึง **18.0 คะแนน**)
  - **Double-Counting Impossibility (คำนวณซ้ำสองชั้นจนจำคุกไม่ได้ 0.0%):**
    เมื่อ `HEAD_OF_STATE` อยู่ในพรรครัฐบาล (`RULING` / `COALITION_PARTNER`) จริง ที่ `evidence = 100, publicOutrage = 100` ตลอด 200 seeds:
    - `MM` (`Military_Junta`, `judCap = 90`): `{ maxGuilt: 61.5, convictedOf200: 0 }` (**0.0% CONVICTED**)
    - `CN` (`One_Party`, `judCap = 85`): `{ headMaxGuilt: 64.2, headConvictedPct: '0.0%' }` (**0.0% CONVICTED**)
- **สาเหตุเชิงโครงสร้าง (Root Cause):**
  1. ใน V2.6.0 Wrapper (`36019–36024`) การตรวจ `isRulingSubject` ยึด `subjParty.status` ก่อน `subj.positionId` แต่ในตอนสร้างโลกเริ่มต้น (`createInitialWorld`) `HEAD_OF_STATE` ของรัฐเผด็จการ 8 แห่งและรัฐมนตรี/นายพล 297 จาก 455 คนถูกแจก `partyId` ไปอยู่พรรค `OPPOSITION`/`UNDERGROUND` ทำให้ศาลเผด็จการ (`judiciaryCaptureIndex = 65–90`) กลับลงโทษผู้นำเผด็จการของตัวเองหนักขึ้นแบบฝ่ายค้าน
  2. ในทางกลับกัน เมื่อ `isRulingSubject === true` ฐาน `rollVerdictV240` (`22841`) หัก `powerDiscount = 12 * (1 - judicialIndependence)` (`-10.2` ใน `Military_Junta`) และลดน้ำหนัก `publicOutrage * 0.3 * 0.15` ไปแล้ว แต่ V2.6.0 Wrapper (`36031`) หักซ้ำอีก `-0.12 * capture` (`-10.8`) ทำให้ค่าสูงสุดที่เป็นไปได้แม้หลักฐานเต็ม 100 และความโกรธเต็ม 100 เหลือเพียง `70 + 4.5 - 10.2 + 8 - 10.8 = 61.5 < 70` จึงไม่มีทางถึงเกณฑ์ `CONVICTED (70)` ได้เลยแม้แต่ในกรณีวิกฤตสูงสุด
- **ข้อเสนอแนะการแก้ไข:**
  1. แก้การกำหนด `isRulingSubject` ใน `36019–36024` ให้ถือว่าผู้ดำรงตำแหน่ง `HEAD_OF_STATE`, `PRIME_MINISTER` หรือรัฐมนตรีในคณะรัฐบาล (`st.positions`) เป็นฝ่ายผู้มีอำนาจ (`isRulingSubject = true`) เป็นลำดับแรก และตรวจสอบให้ `createInitialWorld` ผูก `HEAD_OF_STATE` เข้ากับพรรครัฐบาล (`rulingPartyId`) อย่างสอดคล้อง
  2. รวมสูตรอิทธิพลศาลไว้ในจุดเดียว (แทนการหักซ้ำสองชั้นระหว่าง `powerDiscount` กับ `-0.12 * capture`) โดยใช้ `effectiveIndependence = clamp(1 - capture / 100, 0.10, 0.95)` เพื่อให้ทั้งระบอบเผด็จการและประชาธิปไตยตอบสนองต่อ `judiciaryCaptureIndex` แบบไดนามิก และยังเปิดช่องให้เกิดการโค่นล้ม/พิพากษาจำคุกได้เมื่อหลักฐานและความโกรธของสังคมทะลุเพดานวิกฤต (เช่น `evidence >= 95 && outrage >= 95`)

---

### `R2W2-09-02` — หลักฐานอิ่มตัวที่ 96–99 และพายุสื่อพุ่งซ้ำ 3 รอบ ทำให้คำพิพากษา `ACQUITTED` เหลือ 0.0% ทั่วโลก (ทุก 5 ระบอบ) และทำให้ระบบคุกคามผู้เปิดโปงตายสนิท

**ระดับความรุนแรง:** P0

- **ตำแหน่งโค้ด:** `src/engine.js:22693–22694` (`spawnScandalV240`), `23027–23039`, `23104` (`runScandalCycleV240`), `22922–22940` (`applyScandalVerdictAndFalloutV240`)
- **หลักฐานจาก Node.js Probe (Monte Carlo 200 คดีเต็มวงจร — 40 คดีต่อระบอบ):**
  ```text
  Democracy (DE):               CONVICTED 100.0%, RESIGNED  0.0%, ACQUITTED 0.0% | avgEv=97.7, avgOut=84.2, avgGuilt=87.4
  Constitutional_Monarchy (JP): CONVICTED  97.5%, RESIGNED  2.5%, ACQUITTED 0.0% | avgEv=96.4, avgOut=90.5, avgGuilt=81.9
  Authoritarian (RU):           CONVICTED  42.5%, RESIGNED 57.5%, ACQUITTED 0.0% | avgEv=95.4, avgOut=87.5, avgGuilt=67.4
  One_Party (CN):               CONVICTED  17.5%, RESIGNED 82.5%, ACQUITTED 0.0% | avgEv=98.4, avgOut=87.5, avgGuilt=63.2
  Military_Junta (MM):          CONVICTED  22.5%, RESIGNED 77.5%, ACQUITTED 0.0% | avgEv=98.8, avgOut=86.0, avgGuilt=64.5
  ```
  Trace วงจรชีวิตคดีของ `FR` (`EMBEZZLEMENT`, `severity = 3`):
  - `outrage`: `57 (LEAK) -> 69.1 (transition MEDIA_STORM) -> 81.2 (MEDIA_STORM #1) -> 93.3 (MEDIA_STORM #2) -> 85.8 (VERDICT) -> 78.3 (จบ AFTERMATH ที่ tick 91)`
  - `evidence`: `36 -> 55.19 -> 73.01 -> 88.46 -> 100` (เต็มเพดาน 100 ก่อนเข้า `HEARING`)
  - `st.approval`: คงที่ `68` ตลอด 49 วันแรก (7 รอบ) ตั้งแต่ `LEAK`, `MEDIA_STORM`, `INVESTIGATION`, `HEARING` ไม่ลดลงเลยแม้ `outrage` พุ่งถึง `93.3` และเพิ่งลดก้อนเดียวที่ `VERDICT` (`68 -> 60`)
- **สาเหตุเชิงโครงสร้าง (Root Cause):**
  1. **พายุสื่อบวกซ้ำ 3 ครั้งแต่เสื่อมช้ามาก:** `publicOutrage` ถูกบวก `severity * 3 + (100 - mediaCtrl) * 0.05` ทั้งตอนเปลี่ยนเฟส `LEAK -> MEDIA_STORM` (`23104`) และซ้ำอีก 2 รอบระหว่างอยู่ใน `MEDIA_STORM` (`23028`) แล้วหลังจบพายุสื่อลดเพียง `-1.5` ต่อรอบ (`23030`) ทำให้จนจบคดี 91 วันความโกรธยังค้างอยู่ที่ `78–90`
  2. **อัตราเก็บหลักฐานสูงเกินสมดุล:** ใน `INVESTIGATION` (4 รอบ × 7 วัน) สูตร `evGain` (`23037`) บวกเฉลี่ย `+17.4` ต่อรอบ (`+69.4` รวม) ทับค่าเริ่มต้น `34–62` ทำให้ `evidence` ชนเพดาน `100` แทบทุกคดี แม้มีการปกปิดคดีสำเร็จ (`-15`) ก็ถูกล้างทิ้งในรอบเดียว
  3. **Dead Code Domino:** ส่งผลให้สาขา `ACQUITTED` (`22922–22940`) ซึ่งเชื่อมโยงไปยังการคุกคามผู้เปิดโปง (`_persecutedWhistleblowerV240`) และการแปรพักตร์ด้วยเหตุ `PERSECUTION_FEAR` (`22935–22937`) กลายเป็น **Dead Code ที่มีโอกาสเกิดจริง 0.0%** และในประชาธิปไตยไม่มีการลาออก/ยกฟ้องเลย (`97.5–100%` ติดคุกทั้งหมด)
- **ข้อเสนอแนะการแก้ไข:**
  1. ลด `evGain` ใน `INVESTIGATION` ลงประมาณ 55–60% (เช่น คูณ `0.42` และให้ `mediaCtrl` / `coverUpSuccess` กดเพดานการหาหลักฐานจริงจัง) รวมถึงเพิ่มโอกาสคดีมีหลักฐานอ่อน/ซบเซาเมื่อผู้เปิดโปงตายหรือถูกปิดปาก
  2. ตัดการบวก `publicOutrage` ซ้ำซ้อนตอนเปลี่ยนเฟส (`23104`) หรือปรับอัตราการเสื่อมความสนใจของสื่อ (`media decay`) ให้ขึ้นกับ `mediaCtrl` (เช่น `-4` ถึง `-7` ต่อรอบใน `INVESTIGATION/HEARING/AFTERMATH`)
  3. เพิ่มผลกระทบต่อ `st.approval` และ `governmentPopularity` แบบค่อยเป็นค่อยไประหว่าง `MEDIA_STORM` (`-1` ถึง `-2` ต่อรอบตาม `publicOutrage` และ `mediaCtrl`) แทนการนิ่งสนิท 49 วันแล้วหักทีเดียวในวันตัดสิน

---

### `R2W2-09-03` — การโยนความผิดแบบ `FALSE_FLAG` สามารถป้ายสีพันธมิตรร่วมสนธิสัญญาของเหยื่อเอง จนรัฐเหยื่อประกาศสงครามกับพันธมิตรของตัวเอง

**ระดับความรุนแรง:** P0

- **ตำแหน่งโค้ด:** `src/engine.js:23882–23895` (`rollAssassinationAttributionV240`) และ `src/engine.js:24123–24143` (`resolveAssassinationV240`)
- **หลักฐานจาก Node.js Probe:**
  ```text
  === PROBE I: FALSE_FLAG ALLY WAR ===
  {
    usAlliesCount: 27,
    framedAllySample: 'PT',
    warOnAlly: {
      victim: 'US',
      framedAlly: 'ES',
      newDipStatus: 'War',
      wasInSameAlliance: true
    }
  }
  ```
  สหรัฐอเมริกา (`US`) ถูกลอบสังหารโดย `RU` แล้ว `rollAssassinationAttributionV240` ออก `FALSE_FLAG` ป้ายสีสเปน (`ES` ซึ่งเป็นพันธมิตรร่วม NATO ของ `US`) จากนั้น `resolveAssassinationV240` (`24139`) สั่ง `setDiplomaticStatus(world, 'US', 'ES', 'War')` ทันที ทำให้ `US` ประกาศสงครามเต็มรูปแบบใส่พันธมิตรของตัวเอง
- **สาเหตุเชิงโครงสร้าง (Root Cause):**
  1. เมื่อ `victimState.rivalries` ว่าง บรรทัด `23887` สร้าง `otherIds = Object.keys(world.states).filter((sid) => sid !== victimState.id && sid !== plot.sponsorStateId)` โดย **ไม่กรองรัฐพันธมิตร (`alliesOf(world, victimState.id)`), รัฐบริวาร (`vassalOf`), หรือรัฐที่มีความสัมพันธ์สูง (`score >= 65`)** ออก
  2. บรรทัด `24138–24140` ใน `resolveAssassinationV240` สั่งประกาศสงคราม (`setDiplomaticStatus(..., 'War')`) ทันทีเมื่อ `headAggr > 60 && activeWarsCnt < 6 && rng.chance(0.18)` โดย **ไม่ตรวจว่า `accusedState` เป็นพันธมิตร (`Alliance`), รัฐบริวาร (`vassalOf`), หรือรัฐพลัดถิ่น (`isExiled`) หรือไม่**
- **ข้อเสนอแนะการแก้ไข:**
  1. ใน `rollAssassinationAttributionV240` (`23884–23890`): กรอง `!world.states[sid].isExiled`, `!alliesOf(world, victimState.id).includes(sid)`, `world.states[sid].vassalOf !== victimState.id`, และจัดลำดับความสำคัญให้เลือกจากรัฐที่มีความสัมพันธ์ต่ำ (`score < 50`) ก่อน หากไม่มีรัฐที่ไม่ใช่พันธมิตรให้คืน `{ kind: 'UNKNOWN', attributedStateId: null }`
  2. ใน `resolveAssassinationV240` (`24138`): ห้ามประกาศสงครามอัตโนมัติใส่รัฐที่เป็น `Alliance` หรือ `vassalOf` หรือ `isExiled` (ให้ลดคะแนนความสัมพันธ์และเปิดวิกฤตการทูต/การสอบสวนร่วมแทน)

---

### `R2W2-09-04` — ระบบนิรโทษกรรม/ปล่อยตัวนักโทษการเมืองพัง (`unbanPartyV260` ไม่ปลด `retired` และ `statusState: 'arrested'`) และไร้กลไกแหกคุก/นิรโทษกรรมหลังเปลี่ยนระบอบ

**ระดับความรุนแรง:** P1

- **ตำแหน่งโค้ด:** `src/engine.js:32625–32630` (`banPartyV260`), `32693–32730` (`unbanPartyV260`), `23210–23220` (`runScandalCycleV240`), `35484`
- **หลักฐานจาก Node.js Probe:**
  ```text
  === PROBE D: unbanPartyV260 BROKEN PARDON ===
  After banPartyV260: {
    imprisonedUntilTick: 360,
    retired: true,
    statusState: 'arrested',
    positionTitle: 'ถูกควบคุมตัวทางการเมือง (Detained)'
  }
  After unbanPartyV260: {
    imprisonedUntilTick: 0,
    retired: true,
    statusState: 'arrested',
    positionTitle: 'ถูกควบคุมตัวทางการเมือง (Detained)'
  }
  ```
  (หมายเหตุ: แตกต่างจาก `W2-09-05` ในรอบที่ 1 ที่ตรวจเฉพาะลูปปล่อยตัว `runScandalCycleV240` บรรทัด `23210` และ `imprisonedNpcIds` ที่ขาดหาย — ข้อค้นพบนี้พบความพังในฟังก์ชันนิรโทษกรรม `unbanPartyV260` และวงจรชีวิตการพ้นโทษ/อภัยโทษทั้งระบบ)
- **สาเหตุเชิงโครงสร้าง (Root Cause):**
  1. เมื่อ `banPartyV260` (`32626–32629`) สั่งจำคุกหัวหน้าพรรคฝ่ายค้านและเรียก `handleNPCSuccession(world, ldr, 'arrested', ...)` ฟังก์ชันสืบทอดจะตั้ง `ldr.retired = true`, `ldr.statusState = 'arrested'`, `ldr.positionTitle = 'ถูกควบคุมตัวทางการเมือง (Detained)'`
  2. เมื่อพรรคได้รับการปลดแบน/นิรโทษกรรมผ่าน `unbanPartyV260` (`32706–32709`) โค้ดตั้งเพียง `ldr.imprisonedUntilTick = 0; ldr.bannedFromPoliticsUntilTick = 0;` **โดยไม่คืนค่า `ldr.retired = false`, ไม่ลบ `statusState = 'arrested'`, และไม่คืน `positionTitle`** ส่งผลให้เมื่อรอบบำรุงรักษาพรรค (`35484`) ทำงาน เงื่อนไข `const isUnavailable = !ldr || !ldr.alive || ldr.retired || ...` จะยังมองว่าหัวหน้าพรรคที่เพิ่งได้รับนิรโทษกรรมไม่พร้อมปฏิบัติหน้าที่และปลดออกจากหัวหน้าพรรคทันที
  3. ในทำนองเดียวกัน `runScandalCycleV240` (`23214–23216`) เมื่อนักโทษพ้นโทษตามกำหนดก็ไม่เคยตั้ง `n.retired = false` (หากอายุยังไม่เกินเกณฑ์เกษียณ) และจากการค้นหาทั่วทั้ง `src/engine.js` (41,565 บรรทัด) **ไม่มีกลไกอภัยโทษ/ปล่อยนักโทษการเมืองเมื่อเกิดการเปลี่ยนระบอบ ปฏิวัติ หรือรัฐประหาร (`triggerMilitaryCoup`) รวมถึงไม่มีกลไกแหกคุก/ลี้ภัยจากเรือนจำ** ทำให้นักโทษการเมืองของระบอบเก่าติดคุกค้างต่อไปแม้ระบอบที่ขังตนจะล่มสลายไปแล้ว
- **ข้อเสนอแนะการแก้ไข:**
  1. สร้าง helper กลาง `releasePrisonerV240(world, npc, reason)` ที่ลบ `imprisonedUntilTick`, ลบออกจาก `imprisonedNpcIds`, คืนค่า `retired = false` (เมื่ออายุน้อยกว่าเกณฑ์เกษียณ), เปลี่ยน `statusState = 'active'`, คืน `positionTitle` ตามบทบาท (เช่น หัวหน้าพรรค/อดีตเจ้าหน้าที่อาวุโส), และบันทึก `recordNPCMemory`
  2. เรียก `releasePrisonerV240` จากทั้ง `unbanPartyV260`, `runScandalCycleV240` (เมื่อครบกำหนดโทษ), และเพิ่มเงื่อนไขนิรโทษกรรมนักโทษการเมืองฝ่ายตรงข้ามเมื่อเกิดการเปลี่ยนระบอบหรือโค่นล้มรัฐบาล

---

### `R2W2-09-05` — ภาระข่าวฉาวของพรรค (`party.scandalLoad`) ทั่วโลกหยุดเสื่อมถาวร (Decay Starvation) และหลักฐานคดีพองตัวนอกเฟสสอบสวนใน `applyLinkPartyScandalsCourtsV260`

**ระดับความรุนแรง:** P1

- **ตำแหน่งโค้ด:** `src/engine.js:34579–34626` (`applyLinkPartyScandalsCourtsV260`)
- **หลักฐานจาก Node.js Probe:**
  ```text
  === PROBE C: party.scandalLoad DECAY STARVATION ===
  {
    dePartyScandalLoadBefore: 50,
    dePartyScandalLoadAfter12Cycles: 50,
    usScandalStage: 'LEAK',
    usEvidenceBefore: 38,
    usEvidenceAfter12CallsInLeakStage: 54.1
  }
  ```
  เพียงแค่มีคดีอื้อฉาว 1 คดีในสหรัฐฯ (`US`) ที่จำเลยกับผู้ไต่สวนอยู่ต่างพรรค พรรคการเมืองในเยอรมนี (`DE`) ที่มี `scandalLoad = 50` กลับ **ไม่ลดลงเลยแม้แต่ 0.1 ตลอด 12 รอบติดต่อกัน** ขณะเดียวกัน `evidence` ของคดีใน `US` ที่ยังอยู่แค่ระยะ `LEAK` (ยังไม่เข้า `INVESTIGATION`) กลับพองตัวจาก `38` เป็น `54.1`
- **สาเหตุเชิงโครงสร้าง (Root Cause):**
  1. ลูปลด `scandalLoad` (`p.scandalLoad -= 1.5`) ที่บรรทัด `34614–34622` ถูกครอบไว้ภายในเงื่อนไข `if (count === 0)` ทั้งที่ในลูปก่อนหน้า (`34608–34611`) ทุกคดีที่ยังอยู่ใน `world.scandalV240.active` และมี `subj.partyId !== inv.partyId` จะเพิ่ม `count++` **ทุกรอบ** ดังนั้นตราบใดที่มีคดีอื้อฉาวต่างพรรคค้างอยู่แม้แต่ 1 คดีจาก 60 ประเทศทั่วโลก `count` จะไม่มีวันเป็น 0 และ **พรรคการเมืองทุกพรรคทั้งโลกจะไม่มีวันฟื้นตัวจาก `scandalLoad`** (สะสมขึ้นไปชน 100 ถาวร)
  2. บรรทัด `34608–34609` คูณ `sc.evidence *= 1.03` โดย **ไม่ตรวจ `sc.stage === 'INVESTIGATION'`** ทำให้หลักฐานพองตัวตั้งแต่ระยะ `LEAK`, `MEDIA_STORM` ไปจนถึงหลังพิพากษาไปแล้วใน `VERDICT` และ `AFTERMATH`
- **ข้อเสนอแนะการแก้ไข:**
  1. นำลูปลด `p.scandalLoad` (`34616–34621`) ออกจากเงื่อนไข `if (count === 0)` ให้ทำงานทุกรอบสำหรับทุกพรรคที่ไม่มีคดีอื้อฉาวกำลังดำเนินอยู่ในขณะนั้น
  2. เพิ่มเงื่อนไข `sc.stage === 'INVESTIGATION'` ที่บรรทัด `34608` เพื่อให้แรงกดดันต่างพรรคเร่งการหาหลักฐานเฉพาะช่วงสอบสวนเท่านั้น

---

### `R2W2-09-06` — คำพิพากษา `ACQUITTED` (ยกฟ้อง) ยังถูกลงโทษทางการเมืองและเสี่ยงเลือกตั้งฉับพลันเท่ากับ `CONVICTED` ขณะที่การเสียที่นั่งสภาของคดี `CONVICTED` ถูกลบทิ้งทันทีโดย V2.6.0 Wrapper

**ระดับความรุนแรง:** P1

- **ตำแหน่งโค้ด:** `src/engine.js:22955–23001` (`applyScandalVerdictAndFalloutV240`) และ `src/engine.js:36041–36067` (V2.6.0 Wrapper ของ `applyScandalVerdictAndFalloutV240`)
- **หลักฐานจาก Node.js Probe:**
  - **กรณี `ACQUITTED` (`guiltScore = -4.5`):**
    ```text
    Before:          { approval: 74, govPop: 74, corrP: 17, coalStab: 88, coalSeats: 428 }
    After ACQUITTED: { verdict: 'ACQUITTED', guiltScore: -4.5, approval: 66 (-8), govPop: 62 (-12), corrP: 27 (+10), coalStab: 78 (-10), coalSeats: 428 }
    ```
  - **กรณี `CONVICTED` (การเสียที่นั่งสภา `8–40` ที่นั่งถูกลบทิ้ง 100%):**
    ```text
    === PROBE J: PARLIAMENT SEAT LOSS ERASED BY V2.6.0 WRAPPER ===
    { verdict: 'CONVICTED', coalitionSeatsBefore: 428, coalitionSeatsAfter: 428, erased: true }
    ```
- **สาเหตุเชิงโครงสร้าง (Root Cause):**
  1. บล็อก Political Fallout (`22951–23001`) ไม่แยกแยะตาม `sc.verdict` เลย ทำให้ผู้นำที่ศาลพิพากษายกฟ้อง (`ACQUITTED`) ยังถูกหัก `governmentPopularity -12`, `approval -8`, `coalitionStability -10`, เพิ่ม `corruptionPressure +10`, และมีโอกาส 35% ประกาศเลือกตั้งฉับพลัน (หรือเพิ่ม `militaryPlotLevel += severity * 2` ในรัฐเผด็จการ) เท่ากับผู้ที่ถูกพิพากษาจำคุก
  2. ในทางตรงข้าม เมื่อผู้นำถูกตัดสิน `CONVICTED` บรรทัด `22964–22966` หัก `st.parliament.coalitionSeats -= rng.int(8, 40)` แต่พอจบ `_origApplyScandalVerdictV260` บรรทัด `36064` ใน V2.6.0 Wrapper เรียก `syncLegacyPoliticsV260(world, sc.stateId)` ทันที ซึ่งคำนวณ `st.parliament.coalitionSeats` ใหม่จากผลรวม `party.seats` ของพรรคร่วมรัฐบาล (ที่ไม่ได้ถูกหักที่นั่ง) จึง **เขียนทับลบผล `seatLoss` ทิ้ง 100% ทุกครั้ง**
- **ข้อเสนอแนะการแก้ไข:**
  1. แยกน้ำหนักผลกระทบทางการเมืองตาม `sc.verdict`: ให้ `CONVICTED` รับผลกระทบเต็ม 100%, `RESIGNED_OR_DISMISSED` รับประมาณ 60–70%, และ `ACQUITTED` รับผลกระทบเบามาก (หรือตีกลับเป็นความโกรธเฉพาะเมื่อ `judiciaryCaptureIndex >= 60` ที่สังคมมองว่าศาลถูกแทรกแซง) โดยไม่ยุบสภาอัตโนมัติในกรณีศาลอิสระยกฟ้อง
  2. หากต้องการให้เกิดการเสียที่นั่งสภาจริงในระบบพรรค V2.6.0 ให้หัก/ย้ายที่นั่ง (`seats`) ออกจากพรรคของจำเลยไปยังพรรคฝ่ายค้านหรือลด `coalitionStability` ก่อนเรียก `syncLegacyPoliticsV260`

---

### `R2W2-09-07` — การเลือกประเทศปลายทางแปรพักตร์ผูกขาดแบบ Deterministic (`RU` กินรวบ 48.3% ของทั้งโลก, `TH` ได้อานิสงส์ลำดับคีย์, 34/49 ประชาธิปไตยแปรพักตร์ไปเผด็จการ)

**ระดับความรุนแรง:** P1

- **ตำแหน่งโค้ด:** `src/engine.js:23482–23519` (`pickDefectionHostV240`)
- **หลักฐานจาก Node.js Probe:**
  ```text
  === PROBE E: DEFECTION HOST SELECTION ===
  Host distribution across all 60 states:
    { RU: 29 (48.3%), CN: 6, TH: 6, PK: 5, JP: 3, PH: 3, IN: 3, IR: 2, US: 1, GB: 1, ME: 1 }
  Unique hosts chosen for US across 50 RNG seeds: [ 'CN' ]
  Democracy/ConstMonarchy -> Auth/OneParty/Junta mismatches: 34 / 49 states
    (e.g. US->CN, JP->CN, KR->CN, AU->CN, GB->RU, PH->CN)
  ```
  มีเพียง **11 จาก 60 ประเทศ** เท่านั้นที่สามารถรับผู้แปรพักตร์ได้ ณ จุดเริ่มต้น (อีก 49 ประเทศได้ 0%) โดย `RU` กินรวบถึง 29 ประเทศ (`48.3%`) และทุกครั้งที่ทดสอบ 50 seeds สำหรับ `US` จะได้ `CN` 100% เสมอ
- **สาเหตุเชิงโครงสร้าง (Root Cause):**
  1. `pickDefectionHostV240(world, npcOrOriginId, rngInstance = null)` รับพารามิเตอร์ `rngInstance` แต่ **ไม่เคยใช้งาน `rngInstance` เลย** ใช้การ `sort` แบบ Deterministic ล้วนแล้วหยิบ `[0]` เสมอ
  2. ในขั้นตอนที่ 3 (`23514–23518`) คอมเมนต์ระบุว่า `"sorted by lowest relation score then highest diplomaticReputation"` แต่โค้ดจริงเปรียบเทียบเฉพาะ `score` (`(a.score) - (b.score)`) **ไม่ได้เปรียบเทียบ `diplomaticReputation` เป็นตัวตัดสินรอบสอง** เมื่อคะแนนความสัมพันธ์เท่ากัน การเรียงลำดับจึงตกไปที่ลำดับการประกาศใน `world.states` (`'TH'` อยู่ลำดับที่ 0) ทำให้ `'TH'` ถูกเลือกเป็นประเทศปลายทางของ 6 ประเทศอย่างไม่เป็นธรรมชาติ (ขัดหลัก **Strict Neutrality**)
  3. ฟังก์ชันไม่พิจารณาระบอบการปกครอง (`regimeCategory`), ภูมิภาคใกล้เคียง, หรือแรงจูงใจ (`motive`) เลย ส่งผลให้ผู้เปิดโปงที่หนีการคุกคาม (`PERSECUTION_FEAR`) หรือข้าราชการจากประเทศประชาธิปไตย 34 แห่งถูกส่งไปลี้ภัยในรัฐเผด็จการ/พรรคเดียว (`RU`, `CN`, `IR`)
- **ข้อเสนอแนะการแก้ไข:**
  1. นำ `rngInstance` มาใช้สุ่มแบบถ่วงน้ำหนัก (Weighted Selection) จาก Top 4–6 รัฐปลายทางที่ผ่านเกณฑ์ แทนการหยิบ `[0]` แบบตายตัว และแก้ตัวตัดสินรอบสองในขั้นตอนที่ 3 ให้ใช้ `diplomaticReputation` + `rng` เพื่อตัดอคติลำดับคีย์ `'TH'`
  2. รับพารามิเตอร์ `motive` เข้ามาถ่วงน้ำหนัก: กรณี `PERSECUTION_FEAR`, `IDEOLOGICAL_DISILLUSION`, `WAR_CONSCIENCE` ให้ถ่วงน้ำหนักเพิ่มสำหรับรัฐประชาธิปไตยที่มีเสรีภาพสื่อสูง ส่วนกรณี `FINANCIAL_GREED` หรือถูกสายลับชักจูงให้ถ่วงน้ำหนักตาม `spyNetworks` และคู่แข่งทางภูมิรัฐศาสตร์

---

### `R2W2-09-08` — แผนลอบสังหารต่างประเทศที่ล้มเหลวและถูกจับได้ (`FAILED_CAUGHT`) เพิกเฉยต่อผล `attribution` (`UNKNOWN`/`FALSE_FLAG`) และลงโทษผู้บงการตัวจริงแบบรู้เห็นทุกอย่าง (Omniscient)

**ระดับความรุนแรง:** P1

- **ตำแหน่งโค้ด:** `src/engine.js:24019–24021` และ `24233–24246` (`resolveAssassinationV240`)
- **หลักฐานจาก Node.js Probe:**
  ```text
  === PROBE G.2: FAILED_CAUGHT OMNISCIENT ATTRIBUTION ===
  {
    attributionKind: 'FALSE_FLAG',
    attributedTo: 'TH',
    trueSponsor: 'RU',
    relDeRuBefore: 36,
    relDeRuAfter: 25
  }
  ```
  แม้ผลสอบสวนจะบันทึกไว้บนอ็อบเจกต์แผนว่า `attributionKind: 'FALSE_FLAG', attributedTo: 'TH'` (หรือ `'UNKNOWN', attributedTo: null`) แต่เยอรมนี (`DE`) กลับตัดความสัมพันธ์กับรัสเซีย (`RU` ซึ่งเป็นผู้บงการตัวจริง), ลด `RU.trustV230 -10`, และคว่ำบาตรการค้าระดับ 2 ใส่ `RU` โดยตรงทันที
- **สาเหตุเชิงโครงสร้าง (Root Cause):**
  - บรรทัด `24019–24021` สุ่ม `attr = rollAssassinationAttributionV240(world, plot, rng)` ไว้ก่อนแยกสาขา `outcome` (ทำให้แม้แต่ `FAILED_ESCAPED` ที่ควรเป็นความลับก็ถูกเขียน `attributionKind`/`attributedTo` ลงไปด้วย)
  - จากนั้นในสาขา `else if (outcome === 'FAILED_CAUGHT')` (`24233–24246`) โค้ดไม่ได้อ่าน `plot.attributedTo` หรือ `plot.attributionKind` เลย แต่ใช้ `sponsorState` โดยตรง ทำให้ข้อมูลบน `plot` ขัดแย้งกับการตอบโต้ทางการทูตจริง และทำให้การปฏิบัติการ `FALSE_FLAG` หรือการปกปิดร่องรอยไร้ความหมายในกรณี `FAILED_CAUGHT`
- **ข้อเสนอแนะการแก้ไข:**
  1. ใน `FAILED_CAUGHT` สำหรับปฏิบัติการต่างชาติ ให้กำหนดรัฐที่ถูกกล่าวหาจากผลสอบสวนจริง (`accusedState = plot.attributedTo ? world.states[plot.attributedTo] : null`) — หรือหากต้องการให้การจับกุมมือสังหารเป็นๆ มีโอกาสสืบสาวถึงผู้บงการตัวจริงสูงกว่า `SUCCESS` (เช่น 75% `TRUE_SPONSOR`, 15% `FALSE_FLAG`, 10% `UNKNOWN`) ให้ส่ง `{ caughtAlive: true }` เข้า `rollAssassinationAttributionV240` แล้วใช้ `accusedState` เดียวกันในการลงโทษและบันทึก Chronicle
  2. สำหรับ `FAILED_ESCAPED` ไม่ควรเรียก `rollAssassinationAttributionV240` (ให้คง `attributionKind = 'UNKNOWN'`, `attributedTo = null`) จนกว่าจะมีการรั่วไหลหรือจับหลักฐานได้

---

### `R2W2-09-09` — ตัวแปร `plot.quality` เป็น Dead Variable ที่ไม่ถูกนำไปคำนวณโอกาสสำเร็จ และไม่มีระบบข่าวกรองต่อต้าน (Counterintelligence Detection) ระหว่างเฟส `PLANNING`

**ระดับความรุนแรง:** P1

- **ตำแหน่งโค้ด:** `src/engine.js:24296–24312` (`runAssassinationCycleV240`) และ `src/engine.js:23837–23867` (`computeAssassinationSuccessPV240`)
- **หลักฐานจาก Node.js Probe:**
  ```text
  === PROBE G.1: plot.quality EFFECT ===
  { pAtQuality20: 0.089, pAtQuality99: 0.089, identical: true }
  ```
  แม้ `runAssassinationCycleV240` (`24304`) จะคำนวณและอัปเดต `p.quality` ทุก 13 tick (`quality` เพิ่มจาก `50` ถึง `99`) แต่เมื่อส่งเข้า `computeAssassinationSuccessPV240` โอกาสสำเร็จที่ `quality = 20` กับ `quality = 99` เท่ากันเป๊ะ (`0.089 === 0.089`)
- **สาเหตุเชิงโครงสร้าง (Root Cause):**
  1. `computeAssassinationSuccessPV240` (`23837–23867`) คำนวณ `rawP` จาก `plannerIntel`, `networkStrength`, และ `targetSecurity` เท่านั้น **ไม่เคยอ่านค่า `plotOrOpts.quality` เลย** ทำให้การวางแผนยาวนาน (`planningDuration` 10–40 วัน) และการสะสม `p.quality` จาก `cyberPower` ใน `runAssassinationCycleV240` ไม่มีผลต่อเกมเพลย์แม้แต่น้อย
  2. ตลอดเฟส `PLANNING` (`24296–24309`) **ไม่มีการทอยตรวจจับแผนล่วงหน้า (Pre-Execution Counterintelligence Detection)** แม้รัฐเป้าหมายจะมี `intelSuppression = 95` หรือเครือข่ายข่าวกรองเข้มแข็งเพียงใด แผนจะเดินหน้าไปถึง `EXECUTION` 100% เสมอ ซึ่งขัดกับธรรมชาติของระบบข่าวกรองที่แผนยิ่งใช้เวลานานยิ่งมี trade-off ระหว่าง `quality` ที่สูงขึ้นกับความเสี่ยงถูกสกัดจับก่อนลงมือ
- **ข้อเสนอแนะการแก้ไข:**
  1. นำ `plot.quality` เข้าสู่สูตร `computeAssassinationSuccessPV240` เช่น `const qualityBonus = ((plotOrOpts.quality ?? 50) - 50) * 0.0025;` เพื่อสร้างความหมายให้การเตรียมแผนและ `cyberPower`
  2. เพิ่มการตรวจจับล่วงหน้าระหว่างเฟส `PLANNING` ใน `runAssassinationCycleV240` ที่คำนวณจาก `targetState.underground.intelSuppression`, `targetState.militaryReadiness.intelligence`, และ `plot.stageDay` — หากตรวจพบก่อนลงมือให้ยุติแผนด้วยผลลัพธ์ `FOILED_IN_PLANNING` / `FAILED_CAUGHT` พร้อมบันทึก Chronicle การสกัดแผนลอบสังหาร

---

### `R2W2-09-10` — V2.6.0 Wrapper ของ `startDefectionV240` ข้ามการปลดพรรค/ตั้งพรรคพลัดถิ่นเงียบๆ เมื่อผู้เรียกส่งอ็อบเจกต์ `npc` แทน `npcId`

**ระดับความรุนแรง:** P2

- **ตำแหน่งโค้ด:** `src/engine.js:23543` (`startDefectionV240`) และ `src/engine.js:36070–36107` (V2.6.0 Wrapper)
- **หลักฐานจาก Node.js Probe:**
  ```text
  === PROBE F: startDefectionV240 OBJECT-ARG WRAPPER BYPASS ===
  {
    ok: true,
    newState: 'RU',
    stillInOldPartyMemberIds: true,
    npcPartyIdStillOld: true,
    oldPartyStatusStillNotExile: 'RULING'
  }
  ```
- **สาเหตุเชิงโครงสร้าง (Root Cause):**
  - ฟังก์ชันฐาน `startDefectionV240` (`23543`) รองรับทั้ง string ID และ object: `const npc = typeof npcId === 'object' ? npcId : world.npcs[npcId];`
  - แต่ V2.6.0 Wrapper (`36073`) เขียนว่า `const npc = world && world.npcs ? world.npcs[npcId] : null;` เมื่อส่งอ็อบเจกต์ `npc` เข้ามา `world.npcs[npcObj]` จะได้ `undefined` ทำให้ Wrapper มองว่า `npc === null` และข้ามบล็อกตัดสมาชิกพรรค (`oldParty.memberIds`), ล้าง `npc.partyId`, เปลี่ยน `oldParty.status = 'EXILE'`, และอัปเดต `syncLegacyPoliticsV260` ไปทั้งหมด ปล่อยให้ผู้แปรพักตร์ที่ย้ายไปอยู่ `RU` แล้ว ยังคงเป็นหัวหน้าพรรครัฐบาล (`RULING`) ของ `DE` ต่อไป
- **ข้อเสนอแนะการแก้ไข:**
  แก้บรรทัด `36073` เป็น:
  ```js
  const npc = (npcId && typeof npcId === 'object') ? npcId : (world && world.npcs ? world.npcs[npcId] : null);
  ```

---

### `R2W2-09-11` — สร้างข่าว Chronicle ปลอมว่าเปิดแผนลอบสังหารล้างแค้น (`REVENGE`) ทั้งที่ระบบปฏิเสธไม่สร้างแผนเมื่อถึงเพดานโลก 8 แผน

**ระดับความรุนแรง:** P2

- **ตำแหน่งโค้ด:** `src/engine.js:24146–24168` และ `24255–24258` (`resolveAssassinationV240`)
- **หลักฐานจาก Node.js Probe:**
  ```text
  === PROBE G.4: PHANTOM REVENGE CHRONICLE WHEN CAP=8 ===
  {
    chronicleClaimedRevenge: true,
    actualRevengePlotsCreated: 0,
    snippet: '⚔️🔥 [ปฏิบัติการล้างแค้นเลือดต้องล้างด้วยเลือด!] ผู้นำคนใหม่ของ สหรัฐอเมริกา สั่งเปิดปฏิบัติการตอบโต้ (แผนลอบสังหารเอาคืน...'
  }
  ```
- **สาเหตุเชิงโครงสร้าง (Root Cause):**
  1. `resolveAssassinationV240` เรียก `startAssassinationPlotV240` (`24149`) **ก่อน** ที่จะ `splice` แผนที่เพิ่งจบออกจาก `world.assassinationV240.plots` ที่บรรทัด `24257` ดังนั้นหากมีแผนค้างครบ 8 แผน การสร้างแผน `REVENGE` จะถูกปฏิเสธด้วย `{ ok: false, reason: '...ครบเพดาน 8 แผน...' }` ทันที
  2. โค้ดไม่ได้ตรวจค่าคืน `const revRes = startAssassinationPlotV240(...)` แต่เขียนทับ `retKindLabel = 'แผนลอบสังหารเอาคืน (REVENGE ...)'` (`24156`) และโพสต์ Chronicle ทันที ทำให้ประวัติศาสตร์โลกประกาศว่ามีการเปิดแผนล้างแค้นทั้งที่ไม่มีแผนเกิดขึ้นจริง
- **ข้อเสนอแนะการแก้ไข:**
  ย้ายการ `splice` แผนที่จบแล้วออกจาก `plots` เข้า `archive` ไปทำก่อนสร้างแผน `REVENGE` และตรวจ `if (revRes && revRes.ok)` ก่อนเปลี่ยน `retKindLabel`

---

### `R2W2-09-12` — `exposeElectionInterferenceV260` ลบคดีอื้อฉาวเดิมทิ้งกลางอากาศโดยไม่เก็บเข้า `archive` และ `FOREIGN_ELECTION_FUNDING` สุ่มเกิดเองได้โดยไม่มีรัฐต่างชาติผู้สนับสนุน

**ระดับความรุนแรง:** P2

- **ตำแหน่งโค้ด:** `src/engine.js:34766–34771` (`exposeElectionInterferenceV260`), `29754–29755`, และ `23246–23265` (`runScandalCycleV240`)
- **หลักฐานจาก Node.js Probe:**
  ```text
  FOREIGN_ELECTION_FUNDING in SCANDAL_TYPES_V240: true | spontaneous foreignStateId: null
  exposeElectionInterferenceV260 old scandal: {
    oldId: 'SCN_2026_1',
    stillInActive: false,
    inArchive: false,
    activeCountInDE: 1
  }
  ```
- **สาเหตุเชิงโครงสร้าง (Root Cause):**
  1. เมื่อแฉการแทรกแซงเลือกตั้ง `exposeElectionInterferenceV260` (`34766`) สั่ง `world.scandalV240.active = world.scandalV240.active.filter((s) => s.stateId !== target.id)` โดยตรง ทำให้คดีเดิมที่กำลังไต่สวนอยู่หายวับไปจากทั้ง `active` และ `archive` (ขาดความต่อเนื่องของประวัติศาสตร์คดี) และหาก `spawnScandalV240` บรรทัด `34767` คืน `{ ok: false }` (เช่น เกินเพดาน 12 คดีโลก) `target.democracyState.activeScandal` จะค้างชี้ไปยัง ID คดีที่ถูกลบไปแล้ว
  2. บรรทัด `29755` ดัน `FOREIGN_ELECTION_FUNDING` เข้าไปในอาร์เรย์ `SCANDAL_TYPES_V240` แต่ลูปสุ่มคดีอัตโนมัติ `runScandalCycleV240` (`23246–23263`) กรองเฉพาะ `DISASTER_NEGLIGENCE`, `ELECTION_FRAUD`, `INSIDER_TRADING`, `ARMS_KICKBACK`, `WAR_CRIME_ALLEGATION` **ไม่ได้กรอง `FOREIGN_ELECTION_FUNDING`** จึงสามารถสุ่มเกิดคดีรับเงินต่างชาติแทรกแซงเลือกตั้งขึ้นมาเองโดย `foreignStateId === null` ทั้งที่ไม่มีการแทรกแซงจากต่างชาติจริง (ขัดหลัก **100% Organic Emergence**)
- **ข้อเสนอแนะการแก้ไข:**
  1. ใน `exposeElectionInterferenceV260` (`34766`): แทนการลบคดีเดิมทิ้ง ให้ย้ายคดีเดิมเข้า `archive` พร้อมตั้ง `verdict = 'SUPERSEDED'` และล้าง `target.democracyState.activeScandal = null` (หรือใช้ `allowDuplicateState: true` หลังแก้ `W2-09-12`)
  2. ใน `runScandalCycleV240` (`23247`): กรอง `if (t.id === 'FOREIGN_ELECTION_FUNDING') return false;` เพื่อให้คดีนี้เกิดเฉพาะจากเหตุการณ์แทรกแซงการเลือกตั้งหรือเงินทุนพรรคต่างชาติจริงเท่านั้น

---

### `R2W2-09-13` — การลอบสังหารนักวิทยาศาสตร์เอก (`CHIEF_SCIENTIST`) ไร้ผลกระทบต่อการวิจัย (`researchPoints`/`techBranches`) และการแปรพักตร์นักวิทยาศาสตร์ดูดสาขาเทคโนโลยีลำดับแรกแบบตายตัว

**ระดับความรุนแรง:** P3

- **ตำแหน่งโค้ด:** `src/engine.js:24027, 24050` (`resolveAssassinationV240`) และ `src/engine.js:23674–23681` (`startDefectionV240`)
- **หลักฐานจาก Node.js Probe:**
  ```text
  === PROBE L: SCIENTIST ASSASSINATION & DEFECTION ===
  Scientist assassination: { rpBefore: 0, rpAfter: 0, techBranchesUnchanged: true }
  Scientist defection transferred tech branch (always index 0): [ 'aerospace' ]
  ```
- **สาเหตุเชิงโครงสร้าง (Root Cause):**
  1. ใน `resolveAssassinationV240` (`24027`) มีการคำนวณตัวแปร `wasSci` แต่ถูกนำไปใช้เลือกเทมเพลตพาดหัวข่าว (`24050`) เพียงอย่างเดียว ไม่มีการหัก `victimState.researchPoints` หรือชะลอ `techBranches` เหมือนกรณี `wasHead` และ `wasGeneral` ทำให้การลอบสังหาร `CHIEF_SCIENTIST` ซึ่งถูกตั้งเป็น 1 ใน 3 เป้าหมายหลักของ `FOREIGN_OP` (`24332`) ไม่มีผลเชิงกลยุทธ์ด้านเทคโนโลยีเลย
  2. ใน `startDefectionV240` (`23678`) เมื่อถ่ายโอนเทคโนโลยีจากประเทศเดิมไปประเทศเจ้าบ้าน โค้ดใช้ `const bKey = behindBranches[0]` เสมอแทนที่จะสุ่มด้วย `rng.pick(behindBranches)` ส่งผลให้การแปรพักตร์ของนักวิทยาศาสตร์จะดูดสาขาต้นรายการ (`general` หรือ `aerospace`) ซ้ำๆ เป็นหลัก
- **ข้อเสนอแนะการแก้ไข:**
  1. เพิ่มบล็อก `if (wasSci)` ใน `resolveAssassinationV240` ให้หัก `victimState.researchPoints = Math.max(0, (victimState.researchPoints || 0) - 10)` และลดความก้าวหน้าในสาขาเทคโนโลยีที่สูงที่สุดของรัฐเป้าหมายลง `-1`
  2. เปลี่ยนบรรทัด `23678` เป็น `const bKey = rng.pick(behindBranches);` เพื่อการกระจายสาขาเทคโนโลยีอย่างเป็นธรรมชาติ
