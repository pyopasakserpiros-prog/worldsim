# รายงานการตรวจสอบระบบกองทัพเรือ กองเรือบรรทุกเครื่องบิน และการปิดล้อมทางทะเล (Auditor W1-06)
**เป้าหมาย:** World 2026 v2.7.1 | **วันที่ตรวจสอบ:** 2026-12-10 (Read-Only Audit)
**สรุปข้อค้นพบที่ยืนยันแล้ว:** 9 รายการ (**P0:** 2 | **P1:** 3 | **P2:** 3 | **P3:** 1)

## รายละเอียดข้อค้นพบ (Verified Findings)

### `W1-06-01` — การปิดล้อมทางทะเลทำงานอัตโนมัติในยามสงบ (`Hostile`) และครอบคลุมประเทศไม่มีทางออกทะเล
- **Severity:** `P0` | **Category:** Naval Blockade / Geopolitics
- **Location:** `src/engine.js:4256-4292` (stepDay Naval Blockade wrapper)
- **Evidence & Root Cause:** ยอมรับ `rel === 'Hostile'` ในยามสงบ ทำให้ตั้งแต่วันที่ 20 โดยไม่มีสงคราม `CSG_US_REAGAN` ปิดล้อม `CN` (`-$114.4B` ใน 60 วัน) และ `CSG_CN_FUJIAN` ปิดล้อม `JP` (`-$125.1B`); รัศมี `combatRadius * 1.35` (`175–209 px`) ครอบคลุม 17–27 รัฐรวมประเทศไร้ทะเลอย่าง `AT`, `CZ`, `MN`, `KZ`
- **Domino Impact:** เศรษฐกิจจีนและญี่ปุ่นถูกตัดทอน `~13.6%/ปี` ในยามสงบ และเกิดข่าวปิดล้อมประเทศไร้ทางออกทะเล
- **Recommended Fix:** จำกัดเฉพาะภาวะสงครามจริง (`status === 'War'`), ตรวจ `hasCoastalPort(world, st.id)`, ลดรัศมีวัดจากเมืองท่าชายฝั่งจริง (`<= 65–80 px`) และบังคับ `hullIntegrity > 25 && getCarrierAircraftTotal(csg) >= 4`

### `W1-06-02` — `launchCarrierSortie` ไม่บล็อกเป้าหมายนอกระยะ ทำให้ส่งฝูงบินถล่มข้ามทวีปได้ในเทิร์นเดียว
- **Severity:** `P0` | **Category:** CSG Sortie / Combat Range
- **Location:** `src/engine.js:2003-2019` (`launchCarrierSortie`)
- **Evidence & Root Cause:** เมื่อ `dist > csg.combatRadius * 1.45` แค่เปลี่ยน `targetX/Y` แต่ไม่ `return` จึงไหลลงไปโจมตีทันที (`CSG_US_FORD` ในแอตแลนติกถล่ม `CSG_CN_FUJIAN` ในทะเลจีนใต้ระยะ `461.7 px` สำเร็จในเทิร์นเดียว ลด `hullIntegrity` ไป `35%`)
- **Domino Impact:** ตำแหน่งกองเรือและการเดินเรือหมดความหมายทางยุทธศาสตร์
- **Recommended Fix:** เพิ่ม `return { ok: false, movingToRange: true }` เมื่อนอกระยะ และกรอง/เรียงเป้าหมายตามระยะใน `evaluateNPCUnifiedMind` (`L2173-2177`)

### `W1-06-03` — การยุบ Legacy EU ทิ้ง Ghost `navies.EU`/`airForces.EU`, เรือ `stateId: 'EU'` 6 ลำ และผบ.เรือธงฝรั่งเศสเป็นชาวดัตช์ (`NL`)
- **Severity:** `P1` | **Category:** Legacy Migration / Entity Integrity
- **Location:** `src/engine.js:12942-12945`, `13037-13048`, `13058-13059`, `5336-5367`
- **Evidence & Root Cause:** ลบผิดคีย์ `NAVY_EU`/`AF_EU` (คีย์จริงคือ `'EU'`); เรือ 6 ลำยัง `stateId: 'EU'`; ลูปย้าย NPC (`L13040`) เช็กเฉพาะ `cities`/`camps` ลืม `carriers` ทำให้ `NPC_1072` (ผบ. `CSG_EU_QE` ของฝรั่งเศส) ถูกโอนไป `NL`
- **Domino Impact:** ข้อมูลเรือธงฝรั่งเศสขัดแย้ง และผบ.เรือธงประเมินสงครามของเนเธอร์แลนด์แทนฝรั่งเศส
- **Recommended Fix:** แก้ `delete world.navies.EU; delete world.airForces.EU;`, รวม `world.carriers[n.assignedNodeId]` ในลูปย้าย NPC, และโอน `SHIP_CSG_EU_QE_*` ไป `'FR'`

### `W1-06-04` — Sync Drift ถาวรระหว่าง `world.carriers`, `world.ships`, `world.navies` และ `world.states`
- **Severity:** `P1` | **Category:** Data Consistency / State Synchronization
- **Location:** `src/engine.js:5211`, `5336-5509`, `2709-2718`, `4498-4500`, `6547-6549`, `9957-9971`, `10962`
- **Evidence & Root Cause:** `world.ships` และ `csg.damage` เป็น write-once snapshot (เรือถูกยิงจน `hullIntegrity = 65` แต่ `damage` ยัง `0` และพิกัด/น้ำมันใน `world.ships` ค้างค่าเริ่มต้น); เปลี่ยน ผบ. ไม่ซิงก์ `world.ships.commanderId`; ผนวกรัฐไม่โอน `world.ships`/ไม่ลบ `world.navies`; `world.navies` hardcode ค่าคงที่
- **Domino Impact:** หน้าข้อมูลเรือและกองทัพเรือแสดงข้อมูลเท็จ
- **Recommended Fix:** สร้าง `syncCarrierToShips(world, csg)`, โอน/ลบ `ships`/`navies` ตอนผนวกรัฐ และคำนวณสถิติกองเรือจากเรือจริง

### `W1-06-05` — เรือบรรทุกเครื่องบินแล่นผ่าทวีปได้ และประเทศไร้ทะเล (`AT`, `MN`) มีกองทัพเรือ+ต่อ CSG กลางแผ่นดินได้
- **Severity:** `P1` | **Category:** Maritime Geography / Pathfinding
- **Location:** `src/engine.js:2392-2442`, `2751-2762`, `3884-3923`, `5435-5509`, `7215-7244`
- **Evidence & Root Cause:** ไม่มี Land/Ocean Mask (`CSG_US_REAGAN` กลับฐานผ่ากลางยูเรเชีย), รัฐไร้ทะเลได้เรือรบ 3 ลำและ `COMMISSION_NEW_CARRIER` วาง CSG กลางแผ่นดิน
- **Domino Impact:** กองเรือแล่นข้ามภูเขา/ทะเลทราย
- **Recommended Fix:** ตรวจ `hasCoastalPort` ก่อนสร้างกองเรือ/CSG และใช้ Maritime Waypoints/Sea Zones เลือกเฉพาะเมืองชายฝั่ง (`port >= 4`)

### `W1-06-06` — `fleetFuel` ไม่เคยหมด (floor 100), คลังเสบียง CSG พองตัวไร้เพดาน และ Sortie ไม่ตั้ง `logisticsDirty`
- **Severity:** `P2` | **Category:** Logistics / Replenishment
- **Location:** `src/engine.js:1847-1888`, `1968-1974`, `2003-2117`, `2760-2765`
- **Evidence & Root Cause:** `fleetFuel` clamp ที่ `100` และไม่ถูกตรวจใน `needsResupply`; `donorScore > 12000` ส่ง Oiler เติม CSG ไม่หยุดโดยไม่มี max cap; `rations`/`spareParts` ไม่เคยถูกใช้; `launchCarrierSortie` ไม่ตั้ง `state.logisticsDirty = true`
- **Recommended Fix:** กำหนด max cap คลัง CSG, ตัด `donorScore > 12000`, หัก `fleetFuel` ได้ถึง `0` และตั้ง `logisticsDirty = true` หลัง Sortie

### `W1-06-07` — เรือบรรทุกเครื่องบินเป็นอมตะที่ `hullIntegrity = 10`, ไม่เคยซ่อมแซม และความเสียหายไร้ผลต่อสมรรถนะ
- **Severity:** `P2` | **Category:** Combat Damage / Attrition
- **Location:** `src/engine.js:2059-2062`, `4264-4270`
- **Evidence & Root Cause:** `hullIntegrity` ถูก floor ที่ `10` ไม่มีระบบจมเรือหรือซ่อมแซมที่ฐานทัพ และไม่คูณลดประสิทธิภาพการส่งฝูงบินหรือการปิดล้อม
- **Recommended Fix:** ลดประสิทธิภาพการรบ/ปิดล้อมตาม `hullIntegrity`, เพิ่มระบบกลับฐานซ่อมแซมเมื่อ `< 40` และอนุญาตให้เรืออับปางเมื่อโดนโจมตีหนักขณะเสียหายจัด

### `W1-06-08` — การปิดล้อมไม่เชื่อมอาหาร/ความไม่สงบ และค้างหลังสันติภาพได้สูงสุด 19 วัน
- **Severity:** `P2` | **Category:** Blockade Economy & Unrest
- **Location:** `src/engine.js:4256-4310`
- **Evidence & Root Cause:** รอบอัปเดตทุก 20 วันทำให้สถานะ `blockadedBy` ค้างหลังสงบศึกได้ 19 วัน และผลกระทบต่อความไม่สงบ/อาหารเชื่อมไม่ครบ
- **Recommended Fix:** ล้าง `blockadedBy` ทันทีใน `endWarPeace` และเชื่อมการปิดล้อมกับ `foodSupply`/ความไม่สงบจริง

### `W1-06-09` — ฮ. ปราบเรือดำน้ำ (`MH60R_Seahawk`) ถูกส่งบินโจมตีข้ามทวีปร่วมฝูงบินรบ และบัฟ AWACS คูณตามลำดับ key
- **Severity:** `P3` | **Category:** Embarked Air Wing / Sortie Math
- **Location:** `src/engine.js:2020-2055`
- **Recommended Fix:** กรองเฉพาะฝูงบินโจมตี (`fighter`/`strike`) ใน Sortie และคำนวณบัฟ AWACS ก่อนลูปคิดพลังโจมตี
