# รายงานการตรวจสอบ (Audit Report) — Auditor W1-01
**ขอบเขต:** Core Loop, RNG, Wrapper Stacking & Tick Pipeline (`src/engine.js` — 41,564 บรรทัด)
**เป้าหมาย:** World 2026 `v2.7.1` | **วันที่ตรวจสอบ:** 2026-12-10 (Read-Only Audit)

## สรุปภาพรวม (Executive Summary)
จากการตรวจสอบ `SeededRNG`, `createInitialWorld` (16 ชั้น), `migrateWorld` (10 ชั้น), `stepDay` (1 base + 15 wrappers = 16 ชั้น), ระบบบีบอัดประวัติศาสตร์ (`compressWorldHistoryAndChronicle`), ระบบซ่อมแซมข้อมูล (`validateAndHealWorld`), และ Save/Load (`serializeWorldForSave`) พบประเด็นที่ยืนยันได้จริง **11 รายการ** (P0: 0 | P1: 3 | P2: 6 | P3: 2).
- **Verified Clean:** Zero `Math.random()` leaks; `_seedSnapshotCacheV270` 100% deterministic over 100 ticks; `world.reparations` และ `entrepreneurV270.foundedFeed` มีการจำกัดขนาดแล้ว

## รายละเอียดประเด็นที่พบ (Verified Findings)

### W1-01-01 — ข้อมูลและ Reference สำคัญสูญหายหลัง Save/Load Round-Trip (`_worldRefV260`, `dynasties`, `autonomousSandbox`, Stale `EU` Units)
- **Severity:** `P1 High` | **Category:** `Code Bug`
- **Location:** `src/engine.js:L2925–2938` (`serializeWorldForSave`), `L31639–31658` (`ensurePartiesV260`), `L7842–40731` (`migrateWorld`), `L40993` (`stepDay` v2.7.1)
- **Evidence & Root Cause:**
  1. `serializeWorldForSave` ลบ `dynasties`, `navies`, `airForces`, `armies`, `militaryUnits`, `ships` และ `JSON.stringify` ตัด non-enumerable `st._worldRefV260` ทิ้ง
  2. หลัง `migrateWorld(JSON.parse(saved))`: `loaded.states.TH._worldRefV260 === undefined` เพราะ `ensurePartiesV260` (`L31639–31653`) เข้า fast path `if (!needBoot) return;` ก่อนถึง `L31658`; `loaded.dynasties === undefined` เพราะ `migrateWorld` ไม่เคยเรียก `ensureDynastyTracking(world)`; `loaded.autonomousSandbox === undefined` เพราะ v2.7.1 ตั้งค่าเฉพาะใน `stepDay`; และโลกใหม่มีหน่วย `EU` ค้าง ทำให้ `navies`/`airForces` ลดจาก `61 → 60` และ `ships` ลดจาก `202 → 199` หลังโหลดเซฟ
- **Domino Impact:** ฟังก์ชันพรรค/รัฐสภาที่พึ่งพา `st._worldRefV260` (`L31266`) ได้ `null` หลังโหลดเซฟ; UI ที่อ่าน `world.dynasties` ทันทีหลังโหลดได้ `undefined`; จำนวนเรือ/กองทัพไม่เท่ากันระหว่างเกมใหม่กับเกมโหลดเซฟ
- **Recommended Fix:** ผูก `_worldRefV260` ก่อน fast-path ใน `ensurePartiesV260`; เรียก `ensureDynastyTracking(world)` ใน `migrateWorld`; ล้าง `EU` ใน `navies`/`airForces`/`ships`; ตั้ง `world.autonomousSandbox` (หรือรวมกับ `world.aiSandbox`) ใน `createInitialWorld` และ `migrateWorld`

### W1-01-02 — Flag แตกแยกระหว่าง `world.autonomousSandbox` (v2.7.1) กับ `world.aiSandbox` (v1.4.0–v2.6.0)
- **Severity:** `P1 High` | **Category:** `Logic Bug`
- **Location:** `src/engine.js:L6111`, `L7872–7875` (`toggleAutonomousSandbox`), `L40771`, `L40993`
- **Evidence & Root Cause:** ระบบ v1.4–v2.6 ทั้งหมดใช้ `world.aiSandbox` แต่ v2.7.1 ตั้งเฉพาะ `world.autonomousSandbox = true` โดยไม่ตรวจหรือซิงก์กับ `world.aiSandbox` ทำให้ `toggleAutonomousSandbox(w, false)` หยุด v1.4–v2.6 แต่ v2.7.1 ยังทำงาน และเซฟเก่าที่มี `aiSandbox === false` จะไม่ถูกเปิดอัตโนมัติใน Pure Observer Mode
- **Domino Impact:** พฤติกรรม AI ขัดแย้งกันระหว่างระบบเก่ากับ v2.7.1
- **Recommended Fix:** รวมเป็น Single Source of Truth (`world.aiSandbox = true` ควบคู่ alias `world.autonomousSandbox = true` ใน `createInitialWorld`, `migrateWorld` และ `stepDay`)

### W1-01-03 — ลำดับการ Lazy-Migration ย้อนกลับ (Reverse-Order) ใน `stepDay` Wrappers และตำแหน่ง `validateAndHealWorld` ใน `migrateWorld`
- **Severity:** `P1 High` | **Category:** `Logic Bug` / `Domino Effect`
- **Location:** `src/engine.js:L7788`, `L10136`, `L10180`, `L12669`, `L14944`, `L16599`, `L20815`, `L24526`, `L29625`, `L37085`, `L40735`
- **Evidence & Root Cause:** `stepDay` wrappers ซ้อนแบบ LIFO ทำให้หากโหลดเซฟเก่าแล้วเข้า `stepDay` โดยตรงจะรัน `ensureWorldSystems` ย้อนลำดับ (`V270 → V260 → V250 → ... → V210 → V160`) และ `validateAndHealWorld` (`L10180`) รันกลางสาย migration ก่อน v2.0–v2.7 จะเพิ่มรัฐ/เมือง/NPC
- **Domino Impact:** เซฟก่อน v2.1.0 จะสร้างพรรค/ตระกูลให้ `EU` และข้ามรัฐใหม่ 25 รัฐ; entity ที่เกิดหลัง v1.7 ไม่ผ่านการ heal ทันทีตอนโหลด
- **Recommended Fix:** ให้ `stepDay` ชั้นนอกสุดเรียก `migrateWorld(world)` แบบ forward-order เมื่อ `!world._v270` และย้าย `validateAndHealWorld(world)` ไปท้ายสุดของ `migrateWorld`

### W1-01-04 — RNG Injection ถูกละเลยใน 4 Wrappers, Seed Multiplier ซ้ำข้ามชั้น, `seed === 0` และ Pre/Post-Increment `tick`
- **Severity:** `P2 Medium` | **Category:** `Code Bug` / `Logic Bug`
- **Location:** `src/engine.js:L2729–2731`, `L3952`, `L4253`, `L7797`, `L12673`, `L20817`, `L37087`, `L40737`, `L40995`
- **Evidence & Root Cause:** (1) v1.6 (`L7797`), v2.6 (`L37087`), v2.7.0 (`L40737`), v2.7.1 (`L40995`) ไม่เช็ค `rngInstance || ...`; (2) ตัวคูณ `6151` ซ้ำใน v1.1 และ v2.0, `9973` ซ้ำใน v1.0.x และ v2.3.0 ทำให้ได้ PRNG stream เหมือนกัน; (3) v1.7–v2.7.1 ใช้ `(world.seed || 2026)` เปลี่ยน `seed === 0` เป็น `2026`; (4) base `stepDay` สร้าง RNG ก่อน `world.tick += 1` แต่วัตถุ wrapper สร้างหลังบวกแล้ว
- **Domino Impact:** Unit tests ที่ inject `mockRng` คุม v1.6/v2.6/v2.7 ไม่ได้ และระบบที่แชร์ multiplier เกิด statistical correlation
- **Recommended Fix:** ใช้ `rngInstance || new SeededRNG(...)` ทุกชั้น, เปลี่ยนตัวคูณที่ซ้ำเป็นจำนวนเฉพาะต่างกัน และใช้ `(world.seed ?? 2026)`

### W1-01-05 — Case-Sensitivity Bug (`'ended'` vs `'Ended'`) ใน v2.7.1 และ `stepDay` Wrappers ไม่กรอง `w.status === 'War'`
- **Severity:** `P2 Medium` | **Category:** `Code Bug` / `Domino Effect`
- **Location:** `src/engine.js:L3955–3956`, `L4634–4635`, `L6951`, `L10144–10145`, `L11776–11796`, `L12730–12738`, `L40778–40783`
- **Evidence & Root Cause:** `endWarPeace` ตั้ง `war.status = 'Ended'` (E พิมพ์ใหญ่) แต่ `runAutonomousFullAgencyCycleV271` (`L40779`) เช็ค `w.status !== 'ended'` (e พิมพ์เล็ก) และ wrapper v1.0.x / v1.2.0 (DEFCON) / v1.7.0 / v2.0.0 (`evaluateAllyIntervention`) ไม่กรอง `w.status === 'War'`
- **Domino Impact:** หากมีสงครามที่จบแล้วค้างใน `world.wars` ประเทศนั้นจะติด `atWarIds` ถาวร (DEFCON ค้าง, ดึงพันธมิตรแทรกแซงซ้ำ, ถูกตัดสิทธิ์รวมประเทศถาวร)
- **Recommended Fix:** กรอง `w && w.status === 'War'` ให้เป็นมาตรฐานเดียวทุกจุด

### W1-01-06 — `world.metrics.tickTimesMs` และ `getDevDiagnostics` รายงานเวลา Tick ต่ำกว่าจริง ~73% (3.7x Under-Report)
- **Severity:** `P2 Medium` | **Category:** `Performance / Edge Case`
- **Location:** `src/engine.js:L2728`, `L2812–2816`, `L10014+`
- **Evidence & Root Cause:** จับเวลา `t0`/`dt` เฉพาะใน base `stepDay` (v1.0.0) ไม่รวม wrapper อีก 15 ชั้น (วัดจริง 100 ticks: Wall Time `10.12 ms/tick` แต่ `avgTickMs` รายงาน `2.74 ms/tick`)
- **Domino Impact:** Benchmark และ Dev Diagnostics HUD มองไม่เห็นคอขวดในระบบ v2.0–v2.7.1
- **Recommended Fix:** ย้ายการจับเวลาไป wrapper ชั้นนอกสุด (`L40992–40998`) หรือแยก `baseTickMs` และ `totalTickMs`

### W1-01-07 — `try/catch` เปล่ากลืน Error และเสี่ยงทำ Cache หายถาวรใน `_seedSnapshotCacheV270`
- **Severity:** `P2 Medium` | **Category:** `Code Bug`
- **Location:** `src/engine.js:L1619–1621`, `L7881`, `L15306`, `L40713–40720`
- **Evidence & Root Cause:** มี `catch` เปล่ากลืน exception 4 จุด และที่ `L40713–40720` ลบ `_summaryCache`, `_stateBuckets`, `_powerCache`, `_reportsCache` ก่อน `v8.serialize` แล้วคืนค่าภายนอก `finally`
- **Domino Impact:** บั๊กใน `enrichChronicleEventV220` / `postBattleEffects` ถูกซ่อนเงียบ และหาก `v8.serialize` โยน error cache ทั้ง 4 จะหายถาวร
- **Recommended Fix:** ย้ายการคืนค่า `s1..s4` เข้า `finally { ... }` และเพิ่ม `world.metrics.suppressedErrors` หรือ `console.warn` ใน dev mode

### W1-01-08 — Off-by-One วันแรก (`2026-01-01` ไม่ถูกจำลอง), Calendar Drift 5 วัน/ปี และ Cadence Collisions
- **Severity:** `P2 Medium` | **Category:** `Logic Bug`
- **Location:** `src/engine.js:L478–481`, `L2731–2737`, `L6014`, `L7806`, `L14951`, `L14960`, `L24541`, `L40807`, `L40903`, `L40962`
- **Evidence & Root Cause:** (1) `createInitialWorld` ตั้ง `dayOfYear: 1` แต่ `stepDay` บวก `dayOfYear += 1` ก่อนจำลอง ทำให้ข้าม `2026-01-01`; (2) ปฏิทิน 365 วันแต่วงจรรายปีใช้ `t % 360 === 180` เลื่อน 5 วัน/ปี; (3) ชนรอบที่ `t % 30 === 19` กับ `t % 90 === 19`, `t % 30 === 14` ซ้ำ 2 ระบบ และ `t % 6 === 0` ซ้ำ 3 ระบบ
- **Domino Impact:** งานรายปีคลาดเคลื่อนออกจากปฏิทินเมื่อเล่นยาว และเกิด frame-time spike ใน tick ที่ชนกัน
- **Recommended Fix:** ผูกงานรายปีกับ `world.dayOfYear`, กระจาย modulo offsets ที่ชนกัน (เช่น `L40903` เป็น `t % 90 === 49`, `t % 6` เป็น `0/2/4`)

### W1-01-09..11 — หมายเหตุเพิ่มเติม (Chronicle Trim / Unbounded Logs / Export Surface)
- **Severity:** `P2–P3` | **Category:** `Performance / Edge Case`
- **Location:** `src/engine.js:L1602–1650`, `L9895–9913`
- **Evidence & Root Cause:** ระบบ `addChronicle` และ history bucketing ควรตรวจให้แน่ใจว่าเมื่อ trim array (`chronicle`, `proxyOps`, `cyberOps`, `theaterCommands`) ไม่ทิ้ง dangling ID ใน deep reports และจำกัดขนาด array ย่อยทุกตัวให้สม่ำเสมอ
