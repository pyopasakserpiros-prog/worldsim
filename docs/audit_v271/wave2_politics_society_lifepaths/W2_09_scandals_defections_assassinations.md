# รายงานการตรวจสอบเชิงลึก (Audit Report) — W2-09: เรื่องอื้อฉาว ศาล การจำคุก การแปรพักตร์ และแผนลอบสังหาร

- **รหัสผู้ตรวจ:** Auditor W2-09 (Wave 2 — Politics, Society & Lifepaths)
- **โปรเจกต์ / เวอร์ชัน:** World 2026 v2.7.1 (Read-Only Audit)
- **ไฟล์เป้าหมาย:** `src/engine.js` (บรรทัด `22219–24380` และจุดเชื่อมต่อข้ามระบบที่เกี่ยวข้อง)
- **วันที่ตรวจสอบ:** 2026-12-10
- **เลนส์การออกแบบหลัก:** 100% Organic & Natural Emergence และ 100% Strict Neutrality (ไร้ตัวเอก / ไร้ความเอนเอียง `'TH'` หรือ `playerStateId`)

---

## สรุปภาพรวม (Executive Summary)

จากการตรวจสอบโค้ดรายบรรทัดในระบบ V2.4.0 ทั้ง 3 แกนหลัก ได้แก่ (1) เรื่องอื้อฉาว ศาล คำพิพากษา การจำคุก และการปล่อยตัว (`22219–23273`), (2) การแปรพักตร์ การเลือกประเทศปลายทาง ผลกระทบตามตำแหน่ง และการยื่นส่งผู้ร้ายข้ามแดน (`23274–23834`), และ (3) แผนลอบสังหาร การเลื่อนขั้น การรั่วไหลย้อนหลัง 30 วัน และการเกิดแผนอัตโนมัติ (`23835–24380`) ร่วมกับการทดสอบจำลองแบบ Read-Only ด้วย Node.js พบข้อบกพร่องที่ยืนยันแล้วทั้งหมด **16 รายการ** แบ่งเป็น:

| ระดับความรุนแรง | จำนวน | รหัสรายการ |
|---|---:|---|
| **P0 (Critical)** | 3 | `W2-09-01`, `W2-09-02`, `W2-09-03` |
| **P1 (High)** | 7 | `W2-09-04`, `W2-09-05`, `W2-09-06`, `W2-09-07`, `W2-09-08`, `W2-09-09`, `W2-09-10` |
| **P2 (Medium)** | 4 | `W2-09-11`, `W2-09-12`, `W2-09-13`, `W2-09-14` |
| **P3 (Low)** | 2 | `W2-09-15`, `W2-09-16` |
| **รวมทั้งหมด** | **16** | |

---

## รายละเอียดข้อค้นพบ (Detailed Findings)

### W2-09-01
- **Severity:** `P0`
- **Category:** Assassination Plots / Global System Deadlock & Delayed Leak Failure
- **Location:** `src/engine.js:23989–24001`, `24255–24262`, `24273–24312` (`resolveAssassinationV240`, `runAssassinationCycleV240`)
- **Evidence & Root Cause:**
  ใน `resolveAssassinationV240` มีเงื่อนไข `early return` 2 จุดสำหรับแผนที่ถูกยกเลิก (`ABORTED`) คือเมื่อเป้าหมายตาย/หายไป (`23989–23993`) และเมื่อผู้วางแผนตาย/เกษียณ/แปรพักตร์ (`23996–24001`):
  ```js
  if (!target || !target.alive || !victimState) {
    plot.stage = 'RESOLVED';
    plot.outcome = 'ABORTED';
    return { ok: true, outcome: 'ABORTED', plot };
  }
  if (!opts.forceOutcome && planner && (!planner.alive || planner.retired || (planner.defection && planner.stateId !== plot.sponsorStateId))) {
    plot.stage = 'RESOLVED';
    plot.outcome = 'ABORTED';
    plot._leakAtTick = (world.tick || 0) + 30;
    return { ok: true, outcome: 'ABORTED', plot };
  }
  ```
  ทั้งสองจุด `return` ออกไป **ก่อน** บล็อกย้ายแผนออกจาก `world.assassinationV240.plots` เข้าสู่ `world.assassinationV240.archive` ที่บรรทัด `24255–24262`
  จากการทดสอบด้วย Node.js ยืนยันผลจริง: `{ outcome: 'ABORTED', stillInActivePlots: true, inArchive: false, leakAtTick: 30 }`
- **Domino Impact:**
  1. แผน `ABORTED` กลายเป็นซอมบี้ (`stage: 'RESOLVED'`) ค้างอยู่ใน `world.assassinationV240.plots` ตลอดกาล และใน `runAssassinationCycleV240` (`24296–24312`) จะถูกวนเพิ่ม `stageDay += 13` และ `quality` ทุก 13 tick โดยไม่มีวันถูกเคลียร์
  2. เมื่อมีแผนที่ถูกยกเลิกสะสมครบ 8 แผน เงื่อนไขเพดานโลก `world.assassinationV240.plots.length >= 8` (`23921`, `24315`) จะเป็นจริงถาวร ส่งผลให้ **ระบบลอบสังหารทั้งโลกหยุดทำงาน (Deadlock) ไม่สามารถสร้างแผนใหม่ได้อีกเลย**
  3. ข่าวรั่วไหลย้อนหลัง 30 วัน (`plot._leakAtTick`, บรรทัด `23999`) **ไม่มีวันทำงาน** เพราะ `runAssassinationCycleV240` (`24273`) สแกนเฉพาะ `world.assassinationV240.archive` เท่านั้น
- **Recommended Fix:**
  สร้าง helper `archiveAssassinationPlotV240(world, plot)` ที่ทำ `splice` ออกจาก `plots` และ `unshift` เข้า `archive` (จำกัด 60 รายการ) แล้วเรียกก่อน `return` ในทุกเส้นทางที่ปิดแผน (`ABORTED`, `SUCCESS`, `FAILED_CAUGHT`, `FAILED_ESCAPED`) รวมถึงเพิ่ม guard ใน `runAssassinationCycleV240` ให้ย้ายแผนที่ `p.stage === 'RESOLVED'` เข้า `archive` ทันทีหากหลงเหลืออยู่ในเซฟเก่า

---

### W2-09-02
- **Severity:** `P0`
- **Category:** Scandals & Courts / Dead or Defected Subject Trial & Cross-State Corruption
- **Location:** `src/engine.js:22504–22511`, `22856–22940`, `23011–23207` (`pickScandalSubjectV240`, `applyScandalVerdictAndFalloutV240`, `runScandalCycleV240`)
- **Evidence & Root Cause:**
  1. ตลอดวงจรชีวิตคดีอื้อฉาว 63–91 วัน (`LEAK -> MEDIA_STORM -> INVESTIGATION -> HEARING -> VERDICT -> AFTERMATH`) ฟังก์ชัน `runScandalCycleV240` ไม่เคยตรวจสอบว่า `subj` เสียชีวิตแล้ว (`!subj.alive`), แปรพักตร์ไปประเทศอื่นแล้ว (`subj.stateId !== sc.stateId`), หรือรัฐต้นเรื่องกลายเป็นรัฐพลัดถิ่น (`st.isExiled`) หรือไม่
  2. `pickScandalSubjectV240` (`22504–22511`) เมื่อรับ `opts.culpritId` หรือ `opts.subjectId` จะคืนค่า NPC ทันทีโดยไม่ตรวจ `c.alive`, `!c.retired`, `!(c.imprisonedUntilTick > world.tick)` หรือ `c.stateId === st.id`
  จากการทดสอบด้วย Node.js ยืนยันผลจริง:
  - ผู้ต้องหาที่ตายระหว่างคดี (`alive: false`) ยังถูกศาลพิพากษา `CONVICTED` ส่งเข้าคุก (`imprisonedUntilTick: 540`, `inImprisonedList: true`, `positionTitle: 'ถูกควบคุมตัวทางการเมือง (Detained)'`)
  - ผู้ต้องหาที่แปรพักตร์จาก `DE` ไป `RU` ระหว่างคดี ถูกศาล `DE` พิพากษา `CONVICTED` และถูกจับขัง (`imprisonedUntilTick: 540`) ขณะอาศัยอยู่ใน `RU`
- **Domino Impact:**
  - **กรณีผู้ต้องหาเสียชีวิต:** เกิดข่าวไต่สวนที่คนตายเถียงศาล, ถูกตัดสินจำคุกทั้งที่ตายแล้ว (และถูกส่งเข้า `imprisonedNpcIds`), หรือถูกศาลยกฟ้องพร้อมได้ `+6 reputation` และยังเรียก `handleNPCSuccession(..., 'arrested')` ซ้ำซ้อน
  - **กรณีผู้ต้องหาแปรพักตร์ข้ามชาติ:** เมื่อศาลรัฐเดิมสั่ง `CONVICTED` หรือ `RESIGNED_OR_DISMISSED` จะเรียก `handleNPCSuccession(world, subj, ...)` (`10927`) และ `unassignNPCFromPosts(world, subj)` (`2630`) ซึ่งทั้งคู่อ่าน `world.states[subj.stateId]` — **กลายเป็นไปถอดถอนตำแหน่ง รันระบบสืบทอด และจุดชนวนความแค้นตระกูล (Blood Feud) ในประเทศเจ้าบ้านที่ผู้ต้องหาลี้ภัยอยู่แทน**
- **Recommended Fix:**
  - ใน `pickScandalSubjectV240` (`22504–22511`): ตรวจ `c.alive && !c.retired && !((c.imprisonedUntilTick || 0) > (world.tick || 0)) && c.stateId === st.id` ก่อนยอมรับ
  - ใน `runScandalCycleV240`: ตรวจ `if (st.isExiled)` ให้ปิด/เก็บเข้า `archive`; หาก `!subj || !subj.alive` ก่อนถึง `VERDICT` ให้ปิดคดีด้วย `verdict = 'ABATED_BY_DEATH'` และบันทึกข่าวปิดคดีโดยไม่ลงโทษจำคุก/ไม่รัน succession ซ้ำ; หาก `subj.stateId !== sc.stateId` (แปรพักตร์หนีคดี) ให้ตัดสินลับหลัง (`CONVICTED_IN_ABSENTIA`) โดยบันทึกหมายจับสากล/กระทบการเมืองในรัฐเดิม `st` เท่านั้น ห้ามเรียก `handleNPCSuccession`/`unassignNPCFromPosts`/`imprisonedUntilTick` ใส่ตัว NPC ที่อยู่ต่างแดน

---

### W2-09-03
- **Severity:** `P0`
- **Category:** Scandals & Defections / Self-Succession & Ghost Vacant Seat
- **Location:** `src/engine.js:22917–22918` (`applyScandalVerdictAndFalloutV240`), `23579–23580` (`startDefectionV240`), `10938–10958` (`handleNPCSuccession`), `9081–9083` (`selectBestCandidateForRole`)
- **Evidence & Root Cause:**
  เมื่อมีการถอดถอนด้วยสาเหตุ `'resigned'` หรือ `'dismissed'` (`applyScandalVerdictAndFalloutV240` บรรทัด `22917` และ `startDefectionV240` บรรทัด `23579`):
  1. `handleNPCSuccession` (`10938–10945`) ตั้ง `npc.positionId = 'SENIOR_OFFICIAL'` แต่ **ไม่ตั้ง `npc.retired = true`** (ตั้งเฉพาะ `'arrested' || 'exiled'`)
  2. จากนั้นเรียก `selectBestCandidateForRole(world, st.id, oldPosId, oldNodeId)` (`10953`) ซึ่งตัวกรองผู้สมัครที่บรรทัด `9081–9083` คือ:
     ```js
     const cands = Object.values(world.npcs).filter(
       (n) => n.alive && !n.retired && n.stateId === stateId && n.positionId !== 'HEAD_OF_STATE' && n.stage >= 3
     );
     ```
     **ไม่ได้ตัด `npc.id` (ผู้ที่เพิ่งถูกปลด/กำลังแปรพักตร์) ออกจากรายการผู้สมัคร** และเนื่องจากผู้ที่เพิ่งพ้นตำแหน่งมักมี `meritScore`/`stage` สูงสุด จึงมีโอกาสสูงที่จะถูกเลือกกลับมารับตำแหน่งแทนตัวเอง!
  3. หลัง `handleNPCSuccession` แต่งตั้งตัวเดิมกลับเข้าตำแหน่งและเขียน Chronicle ว่า "X ขึ้นดำรงตำแหน่งแทนที่ X" บรรทัดถัดมา (`22918` และ `23580`) เรียก `unassignNPCFromPosts(world, npc)` ซ้ำทันที ทำให้ `st.positions[oldPos]` ถูกเคลียร์เป็น `null` อีกรอบ
  จากการทดสอบด้วย Node.js กับ 15 รัฐที่ tick 0 ยืนยันผลจริง: `{ tested: 15, selfSuccCount: 3 }` (**เกิดซ้ำถึง 20% ทันทีที่ tick 0**)
- **Domino Impact:**
  รัฐที่เกิดเรื่องอื้อฉาวระดับลาออก/ถูกปลด หรือมีเจ้าหน้าที่แปรพักตร์ จะสูญเสียตำแหน่งสำคัญ (เช่น รมว.คลัง, รมว.กลาโหม, ผบ.ทบ.) กลายเป็นเก้าอี้ว่าง (`null`) พร้อมบันทึกประวัติศาสตร์ที่ขัดแย้งว่าผู้แปรพักตร์/ผู้ลาออกได้รับแต่งตั้งสืบทอดตำแหน่งต่อจากตนเอง
- **Recommended Fix:**
  1. เพิ่มพารามิเตอร์ `excludeNpcId` (หรือใช้ `st._excludingNpcId`) ใน `selectBestCandidateForRole` และส่ง `npc.id` จาก `handleNPCSuccession` เพื่อรับประกันว่าผู้ที่พ้นตำแหน่งจะไม่มีวันถูกเลือกมาสืบทอดตำแหน่งต่อจากตนเอง
  2. ใน `startDefectionV240` ควรย้าย `npc.stateId = host.id` หรือตั้งธงชั่วคราวก่อนเรียก `selectBestCandidateForRole` (แต่ยังคงส่ง `origin.id` ให้การสืบทอดของรัฐเดิม)

---

### W2-09-04
- **Severity:** `P1`
- **Category:** Defections & Imprisonment / Ghost Field Army Commander & Exile Party Leader
- **Location:** `src/engine.js:2629–2651` (`unassignNPCFromPosts`), `22897`, `22918`, `23580`, `24212`, `36083–36085`
- **Evidence & Root Cause:**
  1. `unassignNPCFromPosts(world, npc)` (`2629–2651`) ล้างเฉพาะ `st.positions`, `world.cities[].governorId`, `world.camps[].commanderId`, `world.carriers[].commanderId`, และ `world.companies[].ceoId` **แต่ไม่ล้าง `world.fieldArmies[].commanderId`** (มีเพียง `resolveAssassinationV240` กรณี `SUCCESS` + `wasGeneral` ที่บรรทัด `24099` เท่านั้นที่อัปเดต `fieldArmies` แยกเอง)
  2. ใน wrapper ของ `startDefectionV240` (V2.6.0 บรรทัด `36077–36092`) เมื่อหัวหน้าพรรคแปรพักตร์ ระบบลบ `npc.id` ออกจาก `oldParty.memberIds` และตั้ง `npc.partyId = null`, `oldParty.status = 'EXILE'` แต่ **ไม่เคลียร์หรือเปลี่ยน `oldParty.leaderId`**
  จากการทดสอบด้วย Node.js ยืนยันผลจริง: หลัง `ARMY_CHIEF` ของ `US` แปรพักตร์ไป `CN`, `{ fieldArmyCommanderStillDefector: true }`
- **Domino Impact:**
  นายพลที่ **แปรพักตร์ไปอยู่ประเทศศัตรูแล้ว** หรือ **ถูกศาลสั่งจำคุก/ถูกกวาดล้างในข้อหากบฏ** ยังคงถือสิทธิ์เป็นผู้บัญชาการกองทัพสนาม (`fa.commanderId`) ของประเทศเดิมต่อไป
- **Recommended Fix:**
  เพิ่มลูปล้าง `world.fieldArmies` เข้าไปใน `unassignNPCFromPosts(world, npc)`:
  ```js
  Object.values(world.fieldArmies || {}).forEach((fa) => {
    if (fa && fa.commanderId === npc.id) fa.commanderId = null;
  });
  ```
  และใน `startDefectionV240` wrapper (`36083`) ให้เลือกหัวหน้าพรรคพลัดถิ่นคนใหม่จากสมาชิกที่เหลือหรือตั้ง `oldParty.leaderId = null` หากไม่ต้องการให้ผู้แปรพักตร์ที่ถูกตัด `partyId = null` ค้างเป็นผู้ถือตำแหน่ง

---

### W2-09-05
- **Severity:** `P1`
- **Category:** Imprisonment & Release / Untracked Prisoners Never Cleaned Up & Post-Mortem Release
- **Location:** `src/engine.js:23210–23220` (`runScandalCycleV240`), `24213` (`resolveAssassinationV240`), และจุดตั้งค่าข้ามระบบ `27946`, `28367`, `32626`
- **Evidence & Root Cause:**
  1. `runScandalCycleV240` (`23210–23220`) ตรวจปล่อยตัวนักโทษเฉพาะรายชื่อใน `world.scandalV240.imprisonedNpcIds` เท่านั้น แต่ใน `resolveAssassinationV240` (`FAILED_CAUGHT` domestic purge บรรทัด `24213`) ตั้งค่า `pNpc.imprisonedUntilTick = (world.tick || 0) + 540` **โดยไม่ push `pNpc.id` เข้า `world.scandalV240.imprisonedNpcIds`** (พบลักษณะเดียวกันที่จุดจำคุกในระบบอื่นบรรทัด `27946`, `28367`, `32626`)
     จากการทดสอบด้วย Node.js ยืนยันผลจริง: `{ plannerImprisonedUntil: 540, inImprisonedNpcIds: false }`
  2. ในลูปปล่อยตัว (`23211–23219`) ไม่ตรวจสอบ `!n.alive` ทำให้นักโทษที่เสียชีวิตในเรือนจำยังคงค้างใน `imprisonedNpcIds` จนครบกำหนดโทษแล้วจึงถูก `delete n.imprisonedUntilTick` หลังตายไปแล้ว นอกจากนี้เมื่อนักโทษที่ยังมีชีวิตพ้นโทษ ระบบลบแค่ `imprisonedUntilTick` โดยไม่บันทึกข่าว/ความทรงจำการพ้นโทษ และ `statusState: 'arrested'` กับ `positionTitle: 'ถูกควบคุมตัวทางการเมือง (Detained)'` ยังค้างอยู่ตลอดกาล
- **Domino Impact:**
  - นักโทษจากคดีกวาดล้างกบฏ (`FAILED_CAUGHT`) จะมีฟิลด์ `imprisonedUntilTick` ค้างอยู่บนอ็อบเจกต์ NPC ตลอดไป (โค้ดหรือ UI ใดที่เช็ก truthiness `if (npc.imprisonedUntilTick)` จะเห็นว่าติดคุกตลอดชีวิต)
  - นักโทษที่พ้นโทษจริงยังมีชื่อตำแหน่งค้างเป็น `'ถูกควบคุมตัวทางการเมือง (Detained)'` แม้พ้นโทษไปแล้วหลายปี
- **Recommended Fix:**
  สร้างฟังก์ชันกลาง `imprisonNPC(world, npc, durationTicks)` ที่ตั้ง `imprisonedUntilTick` และ push เข้า `world.scandalV240.imprisonedNpcIds` แบบไม่ซ้ำ แล้วใช้ร่วมกันทุกจุด (`22898`, `24213`, `27946`, `28367`, `32626`) และใน `runScandalCycleV240` (`23211–23219`) ให้ตรวจ `if (!n.alive) { delete n.imprisonedUntilTick; return false; }` เพื่อล้างผู้เสียชีวิตในคุกทันที พร้อมอัปเดต `statusState`/`positionTitle` เมื่อพ้นโทษจริง

---

### W2-09-06
- **Severity:** `P1`
- **Category:** Defections / Missing State Guards (Imprisoned, Retired, Double-Defection, Exiled Host)
- **Location:** `src/engine.js:23540–23565`, `23594`, `23812`, `22935` (`startDefectionV240`, `runDefectionCycleV240`, `applyScandalVerdictAndFalloutV240`)
- **Evidence & Root Cause:**
  1. `startDefectionV240` (`23544`) ตรวจเพียง `if (!npc || !npc.alive)` ไม่ตรวจ:
     - `((npc.imprisonedUntilTick || 0) > (world.tick || 0))` — นักโทษในเรือนจำสามารถแปรพักตร์หนีออกนอกประเทศได้ และฟิลด์ `imprisonedUntilTick` ยังค้างอยู่
     - `npc.retired` — ผู้เกษียณสามารถแปรพักตร์และถูกบรรทัด `23594` (`npc.retired = false`) **ปลุกกลับมาทำงานใหม่** ในประเทศปลายทาง
     - `npc.defection` — ผู้ที่แปรพักตร์ไปแล้วสามารถถูกสั่งแปรพักตร์ซ้ำได้ (เช่น ผ่าน `applyScandalVerdictAndFalloutV240` บรรทัด `22935` ที่ตรวจเพียง `whis.alive`)
  2. เมื่อระบุ `hostId` (`23552–23561`) ฟังก์ชัน **ไม่ตรวจ `host.isExiled` และ `origin.isExiled`** (ต่างจาก `pickDefectionHostV240` บรรทัด `23490` ที่ตรวจ `!s.isExiled`)
  3. `runDefectionCycleV240` (`23812`) ไม่ตรวจ `imprisonedUntilTick` ก่อนเพิ่มเข้า `candidates`
  จากการทดสอบด้วย Node.js ยืนยันผลจริง:
  - นักโทษ (`imprisonedUntilTick: 9999`) แปรพักตร์สำเร็จ: `{ ok: true, newState: 'CN', stillImprisonedUntil: 9999 }`
  - แปรพักตร์ไปยังรัฐพลัดถิ่น (`RU.isExiled = true`) สำเร็จ: `{ ok: true, toStateId: 'RU' }`
- **Domino Impact:**
  นักโทษในเรือนจำหายตัวไปอยู่ประเทศอื่นทั้งที่ยังมีโทษจำคุกค้างอยู่, ผู้แปรพักตร์สามารถย้ายไปอยู่รัฐพลัดถิ่นที่ไม่มีเมือง (ทำให้ `currentCityId` ค้างอยู่ในประเทศเดิมหรือเป็นเมืองที่ถูกยึดครอง) และเกิดข้อมูลแปรพักตร์ซ้ำซ้อน
- **Recommended Fix:**
  เพิ่ม guard ใน `startDefectionV240`:
  - ปฏิเสธหาก `!npc || !npc.alive || npc.retired || npc.defection || (npc.imprisonedUntilTick || 0) > (world.tick || 0)`
  - ปฏิเสธหาก `origin.isExiled` หรือ `host.isExiled`
  - เพิ่มเช็ก `!((n.imprisonedUntilTick || 0) > (world.tick || 0))` ใน `runDefectionCycleV240` (`23812`) และ `applyScandalVerdictAndFalloutV240` (`22935`)

---

### W2-09-07
- **Severity:** `P1`
- **Category:** Assassination Plots / Self-Assassination & Invalid Planner/Target Guards
- **Location:** `src/engine.js:23915–23940` (`startAssassinationPlotV240`)
- **Evidence & Root Cause:**
  1. **วางแผนลอบสังหารตัวเอง (Self-Assassination):** `startAssassinationPlotV240` ไม่มี guard `if (planner && planner.id === target.id)` ยิ่งไปกว่านั้นเมื่อ `sponsorId` ตรงกับ `targetState.id` (เช่น `DOMESTIC_COUP_PLOT` ที่ไม่ส่ง `plannerId` หรือเรียกผ่าน API) บรรทัด `23931–23933`:
     ```js
     planner = (sp.positions?.INTELLIGENCE_CHIEF && world.npcs[sp.positions.INTELLIGENCE_CHIEF]) ||
       (sp.positions?.SUPREME_COMMANDER && world.npcs[sp.positions.SUPREME_COMMANDER]) ||
       (sp.positions?.HEAD_OF_STATE && world.npcs[sp.positions.HEAD_OF_STATE]) ||
       Object.values(world.npcs).find((n) => n && n.alive && n.stateId === sponsorId && n.id !== target.id);
     ```
     จะดึง `INTELLIGENCE_CHIEF`/`SUPREME_COMMANDER`/`HEAD_OF_STATE` มาเป็น `planner` **โดยไม่ตรวจ `n.id !== target.id`, `n.alive`, `!n.retired`, หรือ `!imprisoned`**
     จากการทดสอบด้วย Node.js ยืนยันผลจริง: `{ ok: true, plannerId: 'NPC_1758', targetId: 'NPC_1758', isSelf: true }`
  2. **ผู้วางแผนหรือเป้าหมายที่ติดคุก/เกษียณ:** บรรทัด `23916` ตรวจเฉพาะ `target.alive` (ไม่ตรวจ `target.retired` หรือ `imprisonedUntilTick`) และหากส่ง `opts.plannerId` เข้ามาตรงๆ (`23927`) ก็ไม่ตรวจว่า `planner` ยังมีชีวิต/ไม่ติดคุก/ไม่เกษียณ/ไม่ใช่คนเดียวกับ `target` รวมถึงไม่มีการกันแผนซ้ำต่อเป้าหมายคนเดียวกัน
- **Domino Impact:**
  เกิดเหตุการณ์ไร้ตรรกะที่หัวหน้าหน่วยข่าวกรองหรือผู้นำรัฐวางแผนลอบสังหารตัวเอง, นักโทษในคุกถูกวางแผนลอบสังหารหรือเป็นผู้บงการแผน, หรือแผนถูกสร้างด้วยผู้วางแผนที่ตายไปแล้วแล้วไปติดบั๊ก `ABORTED` ซอมบี้ใน `W2-09-01` ทันที
- **Recommended Fix:**
  - กรอง `planner` ทุกตำแหน่งที่บรรทัด `23931–23934` ด้วยเงื่อนไข `isValidPlanner(n) = n && n.alive && !n.retired && !((n.imprisonedUntilTick || 0) > (world.tick || 0)) && n.id !== target.id`
  - ตรวจสอบ `opts.plannerId` ด้วย `isValidPlanner` และปฏิเสธหาก `planner && planner.id === target.id`
  - ใน `startAssassinationPlotV240` ปฏิเสธหาก `target.retired || (target.imprisonedUntilTick || 0) > (world.tick || 0)` (ยกเว้นมี flag เฉพาะทาง) และกันแผนซ้ำต่อ `target.id` จาก `sponsorId` เดียวกันที่ยัง active อยู่

---

### W2-09-08
- **Severity:** `P1`
- **Category:** Assassination Plots / Broken Domestic Purge Relationship Lookup (`targetNpcId` vs `targetId`)
- **Location:** `src/engine.js:24197–24201` (`resolveAssassinationV240`)
- **Evidence & Root Cause:**
  ในสาขา `FAILED_CAUGHT` ของ `DOMESTIC_COUP_PLOT` ระบบพยายามกวาดล้างผู้สมรู้ร่วมคิดที่เชื่อมโยงกับ `planner` ผ่าน `planner.relationships`:
  ```js
  if (planner && Array.isArray(planner.relationships)) {
    planner.relationships.forEach((rel) => {
      if (rel && rel.targetNpcId) linkedIds.add(rel.targetNpcId);
    });
  }
  ```
  แต่โครงสร้างความสัมพันธ์จริงทั้งเอนจิน (บรรทัด `8830`, `8847`, `9117` และตรวจสอบจากข้อมูลจริงใน Node.js: `{ targetId: 'NPC_1601', type: 'family', ... }`) ใช้คีย์ชื่อ **`targetId`** ไม่ใช่ `targetNpcId`
- **Domino Impact:**
  `linkedIds` จะเป็นเซตว่าง (`size === 0`) เสมอ ทำให้การกวาดล้างหลังแผนลอบสังหารล้มเหลวไม่เคยจับกุมเครือข่ายพันธมิตร/ผู้สมรู้ร่วมคิดที่ผูกความสัมพันธ์ส่วนตัวกับผู้วางแผนได้เลย (สุ่มโดนเฉพาะคนใน `faction` เดียวกันเท่านั้น)
- **Recommended Fix:**
  แก้บรรทัด `24199` เป็น `const tid = rel && (rel.targetId || rel.targetNpcId); if (tid) linkedIds.add(tid);` และพิจารณาคัดเฉพาะความสัมพันธ์เชิงพันธมิตร (`['ally', 'friend', 'political_partner', 'mentor', 'family']`) เพื่อไม่ให้กวาดล้างศัตรูของ `planner` โดยบังเอิญ

---

### W2-09-09
- **Severity:** `P1`
- **Category:** Strict Neutrality & Organic Emergence / Deterministic `'TH'` Blame in `CLASSIFIED_LEAK` & Hardcoded `'US'` in `FALSE_FLAG`
- **Location:** `src/engine.js:22683` (`spawnScandalV240`), `23884–23894` (`rollAssassinationAttributionV240`)
- **Evidence & Root Cause:**
  1. ใน `spawnScandalV240` (`22683`) เมื่อเกิดคดี `CLASSIFIED_LEAK` และไม่มี `intelligenceOps`, `spyNetworks`, หรือ `st.rivalries[0]`:
     ```js
     const rivalId = (st.rivalries && st.rivalries[0]) || Object.keys(st.relations || {}).find((k) => k !== st.id);
     ```
     เนื่องจาก `'TH'` อยู่ลำดับที่ 0 ของ `world.states` (`['TH', 'US', 'CN', 'RU', ...]`) และ `st.relations` ผลทดสอบด้วย Node.js กับ 5 ประเทศยืนยันชัด:
     `{ BR: 'TH', NG: 'TH', EG: 'TH', AR: 'TH', TH: 'US' }` — **ทุกประเทศในโลกที่ไม่มีคู่อริ/เครือข่ายสายลับจะโยนความผิดคดีเอกสารลับรั่วไหลให้ `'TH'` เสมอ** (ส่วน `'TH'` โยนให้ `'US'`) โดยไม่สนว่า `'TH'` เป็นพันธมิตรหรือถูกเนรเทศอยู่หรือไม่
  2. ใน `rollAssassinationAttributionV240` (`23893`) สำหรับ `FALSE_FLAG` มีค่า fallback ตายตัวเป็น `'US'`:
     ```js
     return { kind: 'FALSE_FLAG', attributedStateId: rivalId || 'US' };
     ```
     และทั้ง `rivals` (`23884`) กับ `otherIds` (`23887`) ไม่ได้กรองรัฐที่ `!world.states[id].isExiled`
- **Domino Impact:**
  - ทำลายหลัก **100% Strict Neutrality** และ **Organic Emergence** อย่างรุนแรง: เมื่อ `CLASSIFIED_LEAK` เข้าสู่ระยะ `MEDIA_STORM` (`23120–23143`) รัฐทั่วโลกจะขับไล่ทูต `'TH'`, ลดความสัมพันธ์กับ `'TH'` ทีละ `-10`, และออกมาตรการคว่ำบาตรทางการค้าระดับ 2 (`ESPIONAGE_RETALIATION`) ใส่ `'TH'` ทั้งที่ `'TH'` ไม่เคยส่งสายลับไปเลย
  - `FALSE_FLAG` อาจโยนความผิดให้ `'US'` แม้ `'US'` เป็นเหยื่อเอง หรือโยนความผิดให้รัฐพลัดถิ่น (`isExiled`) แล้วนำไปสู่การประกาศสงคราม/คว่ำบาตรรัฐพลัดถิ่น
- **Recommended Fix:**
  - บรรทัด `22683`: กรองเฉพาะรัฐที่ `!world.states[k]?.isExiled && k !== st.id && relOf(world, st.id, k).status !== 'Alliance'` และสุ่มเลือกด้วย `rng.pick(...)` จากกลุ่มที่มีคะแนนความสัมพันธ์ต่ำสุด (หรือปล่อย `foreignStateId = null` หากไม่มีคู่ขัดแย้งจริง)
  - บรรทัด `23884–23894`: กรอง `!world.states[id].isExiled` ทั้งใน `rivals` และ `otherIds`; หาก `rivalId` เป็น `null` ให้ fallback เป็น `kind: 'UNKNOWN', attributedStateId: null` แทนการฮาร์ดโค้ด `'US'`

---

### W2-09-10
- **Severity:** `P1`
- **Category:** Strict Neutrality / `playerStateId` Immunity & Index-0 Starvation Bias
- **Location:** `src/engine.js:23236` (`runScandalCycleV240`), `23801` (`runDefectionCycleV240`), `24319–24376` (`runAssassinationCycleV240`)
- **Evidence & Root Cause:**
  1. ทั้ง 4 ลูปเหตุการณ์อัตโนมัติในขอบเขตที่ตรวจยังคงยกเว้นรัฐของผู้เล่นเมื่อ `aiSandbox === false` (`23236`, `23801`, `24321`, `24350`) โดยที่ `world.playerStateId` ยังมีค่าเริ่มต้นเป็น `'TH'` (`6112`) ซึ่งขัดกับทิศทาง Pure Observer & Strict Neutrality ที่ทุกประเทศต้องอยู่ภายใต้กฎเดียวกัน 100%
  2. ใน `runAssassinationCycleV240` ทั้งลูป `(a) FOREIGN_OP` (`24319–24344`) และ `(b) DOMESTIC_COUP_PLOT` (`24348–24375`) วน `for (let i = 0; i < allLive.length; i++)` จากดัชนี `0` (`'TH'`, `'US'`, `'CN'`, ...) เสมอ แล้วสั่ง `break` ทันทีที่สร้างได้ 1 แผน (ต่างจาก `runScandalCycleV240` และ `runDefectionCycleV240` ที่สุ่ม `startIdx`)
- **Domino Impact:**
  - รัฐลำดับต้นๆ ใน `world.states` (`TH`, `US`, `CN`, `RU`) มีโอกาสเกิดแผนลอบสังหาร (ทั้งแบบ `FOREIGN_OP` และ `DOMESTIC_COUP_PLOT`) และครองโควตาเพดาน 8 แผนโลกสูงกว่ารัฐลำดับท้ายๆ อย่างเป็นระบบ
  - หากปิด `aiSandbox` รัฐที่เป็น `playerStateId` (`'TH'`) จะได้รับอภิสิทธิ์ปลอดเรื่องอื้อฉาว ปลอดการแปรพักตร์ และปลอดแผนลอบสังหารอัตโนมัติ
- **Recommended Fix:**
  1. ใน `runAssassinationCycleV240` (`24319`, `24348`): ใช้การสุ่มจุดเริ่มต้น `const startIdx = rng.int(0, allLive.length - 1)` และวนแบบ `(startIdx + i) % allLive.length` เพื่อให้ทุกประเทศมีโอกาสเท่าเทียมกัน 100%
  2. ลบเงื่อนไขยกเว้น `world.aiSandbox === false && st.id === world.playerStateId` (หรือใช้เฉพาะเมื่อมีโหมดผู้เล่นคุมรัฐอย่างเป็นทางการโดยไม่ผูกค่าเริ่มต้น `'TH'`)

---

### W2-09-11
- **Severity:** `P2`
- **Category:** Assassination Plots / Misattributed Blood Feud, Redundant `handleNPCDeath` & Missed Successor Memory
- **Location:** `src/engine.js:24036–24048` (`resolveAssassinationV240`), `29301–29303` (`handleNPCDeath` wrapper), `26370–26375` (`triggerBloodFeudV250`)
- **Evidence & Root Cause:**
  1. บรรทัด `24036–24038` เรียก `handleNPCSuccession(world, target, 'death', 'ถูกลอบสังหาร')` ซึ่งภายใน (`10933`) เรียก `handleNPCDeath` และ `unassignNPCFromPosts` ไปเรียบร้อยแล้ว ทำให้การเรียก `handleNPCDeath` (`24037`) และ `unassignNPCFromPosts` (`24038`) ซ้ำซ้อนและกลายเป็น no-op
  2. ที่สำคัญกว่านั้นคือ `handleNPCDeath` wrapper (`29301–29303`) เรียก `triggerBloodFeudV250(world, npc, null, null, ...)` โดย **ไม่ส่ง `culpritStateId` (`plot.attributedTo`) หรือ `culpritNpcId` (`plot.plannerId`)** ส่งผลให้ `triggerBloodFeudV250` (`26370–26375`) ไปสุ่มเลือก **ตระกูลผู้มีบารมีสูงสุดในประเทศเดียวกับเหยื่อ** มาเป็นคู่แค้นสายเลือด (และมีโอกาส 25% เปิดแผนลอบสังหาร `REVENGE` ใส่ตระกูลผู้บริสุทธิ์ในประเทศตัวเอง) แทนที่จะแค้นผู้บงการ/ประเทศที่ถูกกล่าวหาจริง
  3. บรรทัด `24036` ทิ้งค่า return `{ successor }` ของ `handleNPCSuccession` แล้วไปอ่าน `victimState.positions?.[oldRole]` แทน (`24043`) ทำให้หากเหยื่อเป็นผู้ว่าเมือง/ผบ.ฐาน/CEO/นักวิทยาศาสตร์ ค่า `successor` จะเป็น `null` และไม่ได้รับ memory การสืบทอด
- **Domino Impact:**
  เกิดความแค้นข้ามรุ่น (Blood Feud) และการลอบสังหารล้างแค้นผิดตัวใส่ตระกูลในประเทศเดียวกัน ทั้งที่ผลการสอบสวนชี้เป้าไปที่รัฐต่างชาติหรือผู้บงการที่ชัดเจนแล้ว
- **Recommended Fix:**
  รับค่า `const succRes = handleNPCSuccession(world, target, 'death', 'ถูกลอบสังหาร');` แล้วใช้ `succRes.successor` โดยตรง ตัดการเรียก `handleNPCDeath`/`unassignNPCFromPosts` ซ้ำซ้อน และส่ง `plot.attributedTo` กับ `plot.plannerId` (ผ่านบริบทชั่วคราวหรือพารามิเตอร์) ให้ `triggerBloodFeudV250` เพื่อให้ความแค้นชี้เป้าตรงกับผู้บงการ/ประเทศที่ถูกกล่าวหาจริง

---

### W2-09-12
- **Severity:** `P2`
- **Category:** Scandals / Ignored `allowDuplicateState` Option & Foreign/Hardcoded Company Fallback
- **Location:** `src/engine.js:22632`, `22689` (`spawnScandalV240`), และจุดเรียกใช้ `40380`
- **Evidence & Root Cause:**
  1. ใน V2.7.0 (`40380`) มีการเรียก `spawnScandalV240(world, st.id, 'CONFLICT_OF_INTEREST', { subjectId: ceo.id, allowDuplicateState: true })` แต่ใน `spawnScandalV240` (`22632`) ตรวจเพียง `if (world.scandalV240.active.some((s) => s.stateId === st.id)) return { ok: false, ... }` โดยไม่เช็ก `!(opts && opts.allowDuplicateState)`
  2. บรรทัด `22689`:
     ```js
     const companyObj = (world.companies || []).find((c) => c.stateId === st.id) || (world.companies || [])[0] || { name: 'เครือเจริญอุตสาหกรรมโกลบอล' };
     ```
     หากรัฐไม่มีบริษัทเป็นของตัวเอง จะไปหยิบ `world.companies[0]` (บริษัทของประเทศอื่น) หรือชื่อบริษัทสำเนียงไทยฮาร์ดโค้ดมาใส่ในข่าวคดี `CONFLICT_OF_INTEREST`
- **Domino Impact:**
  คดีผลประโยชน์ทับซ้อนจากระบบ V2.7.0 ถูกปฏิเสธเงียบๆ เมื่อรัฐนั้นมีคดีอื่นค้างอยู่ และข่าวคดีผลประโยชน์ทับซ้อนในรัฐขนาดเล็กอาจอ้างชื่อบริษัทต่างชาติหรือชื่อบริษัทสไตล์ไทยแบบไม่เป็นธรรมชาติ
- **Recommended Fix:**
  - บรรทัด `22632`: เปลี่ยนเป็น `if (!(opts && opts.allowDuplicateState) && world.scandalV240.active.some((s) => s.stateId === st.id))`
  - บรรทัด `22689`: หากรัฐไม่มีบริษัท ให้ใช้ชื่อกลางที่ผูกกับชื่อรัฐ เช่น `กลุ่มทุนอุตสาหกรรมแห่ง ${shortNameTh(st)}` แทนการหยิบ `world.companies[0]` ของรัฐอื่นหรือชื่อฮาร์ดโค้ด

---

### W2-09-13
- **Severity:** `P2`
- **Category:** Scandals / Self-Whistleblowing & Imprisoned/Retired Participant Selection
- **Location:** `src/engine.js:22533–22544` (`pickScandalSubjectV240`), `22597`, `22606`, `22616` (`pickWhistleblowerAndInvestigatorV240`)
- **Evidence & Root Cause:**
  1. `pickScandalSubjectV240` (`22541`) มี fallback `Object.values(world.npcs || {}).find((n) => n && n.alive && n.stateId === st.id)` ซึ่งไม่ตรวจ `!n.retired` และไม่ตรวจ `imprisonedUntilTick` ทำให้คนเกษียณหรือนักโทษในคุกอาจถูกสุ่มมาเป็นจำเลยคดีใหม่ได้
  2. `pickWhistleblowerAndInvestigatorV240` (`22597`, `22616`) หาก `stateNpcs` ว่าง จะ fallback ให้ `whistleblower = subjectNpc` (จำเลยแฉตัวเอง) และ `investigator = whistleblower` (ผู้แฉเป็นหัวหน้าผู้ไต่สวนเอง หรือแม้แต่จำเลยไต่สวนตัวเอง); นอกจากนี้บรรทัด `22606` ไม่ตรวจ `!n.retired` และ `!imprisoned` เมื่อดึง `INTELLIGENCE_CHIEF`/`INTERIOR_MINISTER` มาเป็นผู้ไต่สวน
- **Domino Impact:**
  ในรัฐที่มี NPC น้อยหรือเพิ่งผ่านสงคราม/การกวาดล้าง อาจเกิดข่าวคดีที่ตัวละครเดียวกันทั้งถูกกล่าวหา แฉตัวเอง และไต่สวนตัวเอง หรือให้นักโทษที่ถูกขังอยู่มาทำหน้าที่ผู้ไต่สวน
- **Recommended Fix:**
  เพิ่มตัวกรอง `!n.retired && !((n.imprisonedUntilTick || 0) > (world.tick || 0))` ในทุกจุดคัดเลือก และหากหา `whistleblower`/`investigator` ที่ไม่ซ้ำ `subjectNpc` ไม่ได้ ให้ส่ง `null` เพื่อให้ข้อความข่าวใช้คำกลาง (`'แหล่งข่าวผู้เปิดโปง'` / `'คณะผู้ไต่สวนอิสระ'`) แทนการจับ `subjectNpc` มาแสดงบทบาทซ้ำซ้อน

---

### W2-09-14
- **Severity:** `P2`
- **Category:** Defections / Stale Origin Faction & City Context After Defection
- **Location:** `src/engine.js:23585–23603` (`startDefectionV240`)
- **Evidence & Root Cause:**
  เมื่อย้าย NPC ไปยัง `host` ที่บรรทัด `23588–23595` โค้ดอัปเดต `stateId`, `region`, `currentCityId`, `assignedNodeId`, `positionId`, `positionTitle` แต่:
  1. **ไม่เคลียร์หรือเปลี่ยน `npc.faction`** ทำให้ผู้แปรพักตร์ยังคงสังกัดชื่อกลุ่มการเมือง (`faction`) ของประเทศเดิมขณะอยู่ในประเทศใหม่
  2. หาก `hostCap` เป็น `null` (เช่น ประเทศปลายทางไม่เหลือเมือง) `npc.currentCityId` และ `npc.assignedNodeId` จะยังชี้ไปที่เมืองในประเทศเดิม
- **Domino Impact:**
  ผู้แปรพักตร์ที่ย้ายไปอยู่ประเทศใหม่ยังถูกจัดกลุ่มความสัมพันธ์/ผลกระทบทางการเมืองผูกติดกับชื่อ `faction` ของประเทศเดิม (เช่น เวลาคำนวณความสอดคล้องของ faction ในประเทศใหม่หรือการลดความนิยมของ faction)
- **Recommended Fix:**
  อัปเดต `npc.faction = (host.factions && host.factions[0]?.name) || 'ผู้ลี้ภัยและที่ปรึกษาอิสระ'` เมื่อแปรพักตร์สำเร็จ และตรวจสอบให้แน่ใจว่า `hostCap` มีอยู่จริง (ควบคู่กับการห้ามแปรพักตร์ไปรัฐ `isExiled` ใน `W2-09-06`)

---

### W2-09-15
- **Severity:** `P3`
- **Category:** Imprisonment / Duplicate `imprisonedNpcIds` & Missing Defensive Guard in Role/Decision Engines
- **Location:** `src/engine.js:22899` (`applyScandalVerdictAndFalloutV240`), `9082` (`selectBestCandidateForRole`), `10983` (`evaluateNPCDecision20`)
- **Evidence & Root Cause:**
  1. บรรทัด `22899` ทำ `world.scandalV240.imprisonedNpcIds.push(subj.id)` โดยไม่ตรวจซ้ำ (`!includes`)
  2. `selectBestCandidateForRole` (`9082`) และ `evaluateNPCDecision20` (`10983`) ตรวจเพียง `alive && !retired` โดยไม่ตรวจ `!(n.imprisonedUntilTick && n.imprisonedUntilTick > (world.tick || 0))` แม้คดีอื้อฉาวจะตั้ง `retired = true` ควบคู่ไปด้วย แต่ระบบอื่น (เช่น บรรทัด `27946`, `28367`) ตั้ง `imprisonedUntilTick` โดยไม่ได้ตั้ง `retired = true`
- **Domino Impact:**
  นักโทษที่ถูกจำคุกจากระบบที่ไม่ได้ตั้ง `retired = true` ยังสามารถถูกเลือกกลับเข้าดำรงตำแหน่งระดับสูงหรือสั่งการปฏิบัติหน้าที่ใน `evaluateNPCDecision20` ได้จากในเรือนจำ
- **Recommended Fix:**
  เพิ่ม guard `!(n.imprisonedUntilTick && n.imprisonedUntilTick > (world.tick || 0))` ใน `selectBestCandidateForRole` (`9082`), `evaluateNPCDecision20` (`10983`), และ `fillInstitutionalVacancies` (`2656`) พร้อมกันค่าซ้ำก่อน push เข้า `imprisonedNpcIds`

---

### W2-09-16
- **Severity:** `P3`
- **Category:** Assassination Plots / Non-General Field Army Commander Left Dead
- **Location:** `src/engine.js:24032–24034`, `24089–24105` (`resolveAssassinationV240`)
- **Evidence & Root Cause:**
  `affectedArmies` ถูกค้นหาไว้ที่บรรทัด `24032` สำหรับทุกกองทัพที่ `fa.commanderId === target.id` แต่ลูปเปลี่ยนตัวผู้บัญชาการ (`24099–24104`) ถูกวางไว้ภายในเงื่อนไข `if (wasGeneral)` (`24089`) เท่านั้น
- **Domino Impact:**
  หากเป้าหมายที่ถูกลอบสังหารไม่ใช่สายทหาร (`wasGeneral === false`) แต่มีชื่อค้างเป็น `fa.commanderId` ของกองทัพสนาม ชื่อผู้ตายจะไม่ถูกล้างออกจาก `fa.commanderId`
- **Recommended Fix:**
  เมื่อแก้ไข `unassignNPCFromPosts` ตาม `W2-09-04` ให้ล้าง `world.fieldArmies[].commanderId` โดยอัตโนมัติแล้ว ปัญหานี้จะหมดไปโดยสมบูรณ์ และควรย้ายการแทนที่ผู้บัญชาการกองทัพที่สูญเสีย `commanderId` ให้ครอบคลุมทุกกรณีที่ `fa.commanderId === target.id`
