# รายงานการตรวจสอบ Auditor W1-02: World Data, Geography, States, Cities & Geopolitical Realism
**เป้าหมาย:** World 2026 v2.7.1 | **วันที่ตรวจสอบ:** 2026-12-10 (Read-Only Audit)

## ภาพรวมผลตรวจ (Verified Baseline Snapshot)
- **States:** 60 รัฐ (ทุก state มี `isCapital: true` ครบ 1 เมือง, `state.cities` ตรงกับ `world.cities` 100%)
- **Cities:** 474 เมือง (382 เมืองมี `lat/lon` ครบและอยู่ใน bounding box ของ `geo_data.js` 100%; 92 เมืองยุค v1.0–v1.1 ไม่มี `lat/lon` มีเฉพาะ `x/y`)
- **Geo Data (`src/geo_data.js`):** 243 พื้นที่ จับคู่กับ 60 รัฐครบ 100% ไม่มี `'EU'` ค้างใน `geo_data.js`
- **สรุปจำนวนปัญหา:** 14 รายการ (**P0:** 2 | **P1:** 5 | **P2:** 5 | **P3:** 2)

## รายละเอียดปัญหาทั้งหมด (Verified Findings)

### `W1-02-01` — ค้างอ้างอิง `'EU'` ในกองทัพเรือ กองทัพอากาศ และเรือรบ 6 ลำ หลังการแยกสหภาพยุโรปใน v2.1
- **Severity:** `P0` | **Category:** `Code Bug`
- **Location:** `src/engine.js:12942-12945`, `13058-13059`; runtime: `world.navies.EU`, `world.airForces.EU`, `world.ships.SHIP_CSG_EU_QE_*`, `SHIP_EU_*`
- **Evidence & Root Cause:** บรรทัด `13058-13059` สั่ง `delete world.navies.NAVY_EU; delete world.airForces.AF_EU;` ผิดชื่อคีย์ (คีย์จริงคือ `'EU'`) และบรรทัด `12942-12945` โอนเฉพาะ `CSG_EU_QE` ไป `'FR'` แต่ไม่โอน `world.ships` ทั้ง 6 ลำ
- **Domino Impact:** เรือรบ 6 ลำเป็น orphan (`stateId: 'EU'`), เกิด ownership ซ้อนทับระหว่าง `world.navies.EU` กับ `FR`, `world.airForces.EU` ถือ `AFB_EU_RAMSTEIN` ซ้อนกับ `NL`
- **Recommended Fix:** เปลี่ยนเป็น `delete world.navies.EU; delete world.airForces.EU;` และโอน `world.ships` ที่มี `stateId === 'EU'` ไป `'FR'` (หรือลบส่วนเกิน)

### `W1-02-02` — การจัดกลุ่ม `state.region` ผิดพลาดและแตกกระจาย ทำให้รัฐสำคัญไม่มีเพื่อนบ้านในภูมิภาค และบราซิล/ออสเตรเลียอยู่ผิดทวีป
- **Severity:** `P0` | **Category:** `Logic Bug` / `Domino Effect`
- **Location:** `src/engine.js:522` (`TH`), `647` (`JP`), `3067-3076` (`VN`, `ID`, `MM`, `SG`, `AU`, `BR`), `12761` (`NZ`), `40969` (Unification)
- **Evidence & Root Cause:** (1) `BR` อยู่ `'Europe'`, `AU` อยู่ `'NorthAmerica'`; (2) `TH` (`Thailand`), `JP` (`Japan`), `NZ` (`Oceania`) เป็นภูมิภาคที่มีเพียง 1 รัฐ; (3) เอเชียตะวันออกเฉียงใต้แตกเป็น 4 ภูมิภาค (`Thailand`, `SoutheastAsia`, `EastAsia`, `IndoPacific`)
- **Domino Impact:** `TH`, `JP`, `NZ` ไม่มีทางรวมประเทศหรือจับคู่ภูมิภาคกับใครได้เลย (`L40969`); `BR` รวมประเทศกับรัฐยุโรปและใช้ชื่อ NPC/โรงเรียนนายร้อยแบบยุโรป; ไทยไม่ถูกนับเป็นเพื่อนบ้านอาเซียนในระบบ migration/contagion/trade affinity
- **Recommended Fix:** แยก `cultureRegion`/`namePool` ออกจาก `geoRegion` และแก้ภูมิภาคภูมิศาสตร์ให้ถูกต้อง (`BR→LatinAmerica`, `AU→Oceania`, `TH/VN/SG/ID/MM→SoutheastAsia`, `JP→EastAsia`)

### `W1-02-03` — รัฐใหม่ 25 รัฐจาก v2.1 ถูกยัด `'EU'` กลับเข้า `tradePartners` (และ `TR` อ้างถึง `'AZ'` ที่ไม่มีอยู่จริง)
- **Severity:** `P1` | **Category:** `Code Bug`
- **Location:** `src/engine.js:8410`, `8274`, `13070-13072`, `13161`
- **Evidence & Root Cause:** ล้าง `'EU'` ที่ `13070` **ก่อน** เรียก `ensureStateDeepProfileV170` ที่ `13161` ซึ่ง fallback เป็น `['US', 'CN', 'TH', 'EU', 'JP']` ทำให้รัฐใหม่ทั้ง 25 รัฐ (รวมถึง `KP` เกาหลีเหนือ) มี `'EU'` ใน `tradePartners`; และ `TR` อ้างถึง `'AZ'` ที่ไม่มีใน `world.states`
- **Domino Impact:** ระบบการค้า/สงครามการค้าชน dead state ID (`EU`, `AZ`) และเกาหลีเหนือมีคู่ค้าหลักเป็น US/JP/TH
- **Recommended Fix:** เปลี่ยน fallback `L8410` จาก `'EU'` เป็น `'DE'`, กำหนดคู่ค้าเฉพาะให้ `KP` (`['CN', 'RU']`), ย้าย cleanup ไปหลัง `L13161` และลบ `'AZ'` จาก `TR`

### `W1-02-04` — เกาหลีเหนือ (`KP`) ถูกจัดเป็น `Democracy` พร้อมหัวรบนิวเคลียร์ `0` และลาว-กัมพูชา (`LA`) ถูกจัดเป็น `Military_Junta`
- **Severity:** `P1` | **Category:** `Logic Bug` / `Realism & Context`
- **Location:** `src/engine.js:4330-4334`, `8401`, `12761`
- **Evidence & Root Cause:** regex fallback ที่ `L8401` ไม่จับ `"Single-Party Military State"` จึงจัด `KP` เป็น `'Democracy'` และจับ `"Council"` ใน `LA` เป็น `'Military_Junta'`; `INITIAL_NUCLEAR_WARHEADS` ยังมีคีย์ตาย `EU: 290` แต่ไม่มี `KP`
- **Domino Impact:** เกาหลีเหนือใช้ระบบเลือกตั้งประชาธิปไตยและไร้หัวรบนิวเคลียร์ป้องปรามในปี 2026
- **Recommended Fix:** ระบุ `regimeCategory` ให้รัฐ v2.1 ชัดเจน (`KP: 'One_Party'`, `LA: 'One_Party'`, `DZ`/`KZ: 'Authoritarian'`), เพิ่ม `KP: 50` และลบ `EU: 290` ใน `INITIAL_NUCLEAR_WARHEADS`

### `W1-02-05` — NPC ยุโรป 80 คนยังคงมี `nationality: "EU"` และประวัติการทำงานสังกัด `"EU"` หลัง v2.1 Split
- **Severity:** `P1` | **Category:** `Code Bug`
- **Location:** `src/engine.js:13034-13048`
- **Evidence & Root Cause:** ลูปย้าย NPC แก้เฉพาะ `n.stateId` ไม่แก้ `n.nationality` และ `n.careerHistory[].note`
- **Domino Impact:** โปรไฟล์ตัวละครและระบบตรวจสัญชาติแสดง `'EU'` ที่ไม่มีอยู่ใน `world.states`
- **Recommended Fix:** เพิ่ม `if (n.nationality === 'EU') n.nationality = targetSt;` พร้อมอัปเดต `careerHistory` note

### `W1-02-06` — `ARMS_EXPORT_PACKAGES.EU` และอ้างอิง `'EU'` แบบ Hardcode ในระบบนิวเคลียร์/อวกาศยังคงค้างอยู่
- **Severity:** `P1` | **Category:** `Code Bug`
- **Location:** `src/engine.js:4024`, `4572`, `8494`
- **Evidence & Root Cause:** `ARMS_EXPORT_PACKAGES.EU` ชี้ `sellerId: 'EU'`, array คว่ำบาตรนิวเคลียร์ (`4572`) และ `spaceTier` (`8494`) ยังมี `'EU'`
- **Domino Impact:** แพ็กเกจอาวุธยุโรปจ่ายเงินให้รัฐจริงไม่ได้
- **Recommended Fix:** แยกเป็นแพ็กเกจ `DE` และ `FR` และลบ `'EU'` ออกจาก array ที่ `4572` และ `8494`

### `W1-02-07` — บริษัท `COMP_ARAMCO_LOG` อยู่ผิดรัฐ (`ME`) ขณะที่เมืองที่ตั้ง (`CITY_ME_DB`) เป็นของ `AE`
- **Severity:** `P1` | **Category:** `Code Bug` / `Realism & Context`
- **Location:** `src/engine.js:1151`, `8045`
- **Evidence & Root Cause:** `CITY_ME_DB` ถูกโอนให้ `AE` ใน v1.7 แต่ `COMP_ARAMCO_LOG` ยัง `stateId: 'ME'`
- **Domino Impact:** ภาษี/ผลผลิต/ความเสียหายเมืองไม่ตรงกับเจ้าของบริษัท
- **Recommended Fix:** ย้าย `COMP_ARAMCO_LOG.stateId = 'AE'` (หรือย้ายไป `SA`/`CITY_SA_DMM`)

### `W1-02-08` — เมืองจริงซ้ำซ้อนกัน 13 คู่ และป้ายชื่อไทยบนแผนที่ทับซ้อน (`CITY_EU_BR` แสดงเป็น "ปารีส", มี "โอซากา" 2 แห่ง)
- **Severity:** `P2` | **Category:** `Logic Bug` / `Realism & Context`
- **Location:** `src/engine.js:800-865`, `3082-3220`, `8045-8046`, `12762`; `src/ui.js:428-439`
- **Evidence & Root Cause:** เมืองชื่อควบ 13 แห่ง (Norfolk, Munich, Osaka, Rotterdam, Samara, Visakhapatnam, Cam Ranh, Balikpapan, Batam, Ulsan, Canberra, Incirlik, São Paulo) ชนกับเมืองใหม่ที่แยกออกใน v1.7/v2.1 และ `MAP_TH_CITY.CITY_EU_BR` ใน `src/ui.js:429` ยังเป็น `'ปารีส'`, `CITY_JP_YOK` เป็น `'โอซากา'`
- **Domino Impact:** แผนที่และ Chronicle แสดงชื่อเมืองซ้ำและพิกัดทับกันกดเลือกยาก
- **Recommended Fix:** ตัดชื่อส่วนที่แยกออกแล้วออกจากเมืองเดิมทั้ง 13 แห่ง, โอน `isCapital: true` ของ `AU` ไป `CITY_AU_CBR`, และแก้ `src/ui.js:429-430` (`CITY_EU_BR: 'บรัสเซลส์'`, `CITY_JP_YOK: 'โยโกซูกะ'`)

### `W1-02-09` — สัดส่วนเศรษฐกิจและกำลังพลเริ่มต้นไม่สมจริงอย่างรุนแรงในบริบทปี 2026 (`ME`, `TH`, `SG`)
- **Severity:** `P2` | **Category:** `Realism & Context`
- **Location:** `src/engine.js:522-550` (`TH`), `697-720` (`ME`), `3070` (`SG`), `8046`, `12986`
- **Evidence & Root Cause:** (1) `ME` หลังแยก `SA`/`AE`/`IQ`/`IL`/`IR` ยังถือ `gdpB: 4,600` (ประชากร 11M = `$418k`/หัว); (2) `TH` มีกำลังทหารเริ่มต้น `193,000` สูงกว่าจีน (`173,500`) และสหรัฐฯ (`130,000`) เพราะมี 26 เมืองบวก troops แบบ flat per node; (3) `SG` ยังชื่อ `"สหพันธรัฐสิงคโปร์-มาเลเซีย"` และ `gdpB: 1,950` ทั้งที่ `MY` แยกออกแล้ว
- **Domino Impact:** สมดุลมหาอำนาจตั้งแต่วันแรกบิดเบี้ยว
- **Recommended Fix:** ปรับ `ME.gdpB` ลงเหลือ `~620–750`, เปลี่ยนชื่อ/GDP ของ `SG` ให้สะท้อนสิงคโปร์เดี่ยว (`~550B`), และสเกล `troops` ของเมืองตามขนาดกองทัพจริงของรัฐแทน flat per node
