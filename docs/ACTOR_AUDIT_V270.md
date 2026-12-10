# WORLD 2026 v2.7.0 — UNIVERSAL ACTOR ATTRIBUTION AUDIT (`docs/ACTOR_AUDIT_V270.md`)

Generated automatically by script from `src/engine.js` (v2.6.0 baseline before Q1 wrapper).

## Summary Statistics
- **Total `addChronicle(...)` Call Sites Audited**: **221**
- **Call Sites Passing Explicit `personId` / Actor Reference**: **138** (62.4%)
- **Call Sites Missing Explicit `personId` (Covered by `ACTOR_ROLE_MAP_V270` Wrapper)**: **83** (37.6%)
- **Intentionally Actor-less Categories**:
  - `DIGEST`: Annual world statistical digest summary (calendar roll-up across all states).
  - `HISTORICAL_ANNALS` (when global): Era-level historical chronicle summary when no single state/leader is the sole actor.

## Complete Call-Site Audit Table

| # | Line | Category | Has `personId`? | Natural Actor / `ACTOR_ROLE_MAP_V270` Fallback Chain | Call-Site Snippet |
|---:|---:|---|---:|---|---|
| 1 | 1159 | `SYSTEM` | **N** | HEAD_OF_STATE -> PRIME_MINISTER -> Relevant Minister/Leader | `addChronicle(` |
| 2 | 2115 | `CARRIER_OPS` | **N** | NAVY_COMMANDER -> SUPREME_COMMANDER -> DEFENSE_MINISTER | `addChronicle(world, 'CARRIER_OPS', summaryText + (lostPlanes > 0 ? ` (สูญเสียเครื่องบิน ${` |
| 3 | 2341 | `MILITARY` | **N** | DEFENSE_MINISTER -> SUPREME_COMMANDER -> HEAD_OF_STATE | `addChronicle(` |
| 4 | 2376 | `WAR` | **N** | HEAD_OF_STATE -> DEFENSE_MINISTER -> SUPREME_COMMANDER | `addChronicle(` |
| 5 | 2435 | `CARRIER_OPS` | **N** | NAVY_COMMANDER -> SUPREME_COMMANDER -> DEFENSE_MINISTER | `addChronicle(` |
| 6 | 2620 | `LIFECYCLE` | **N** | Target NPC (personId) -> HEAD_OF_STATE | `addChronicle(` |
| 7 | 2851 | `EDIT` | **N** | HEAD_OF_STATE -> PRIME_MINISTER -> Relevant Minister/Leader | `addChronicle(` |
| 8 | 2903 | `WAR` | **N** | HEAD_OF_STATE -> DEFENSE_MINISTER -> SUPREME_COMMANDER | `addChronicle(world, 'WAR', `🔥 ประกาศสถานะสงครามระหว่าง ${stA.name} และ ${stB.name}!`, sta` |
| 9 | 2908 | `DIPLOMACY` | **N** | FOREIGN_MINISTER -> HEAD_OF_STATE | `addChronicle(world, 'DIPLOMACY', `🕊️ ความสัมพันธ์ระหว่าง ${stA.shortName} และ ${stB.short` |
| 10 | 3351 | `SYSTEM` | **N** | HEAD_OF_STATE -> PRIME_MINISTER -> Relevant Minister/Leader | `addChronicle(` |
| 11 | 3446 | `DEVELOPMENT` | **N** | COMMERCE_MINISTER -> FINANCE_MINISTER -> CITY_GOVERNOR | `addChronicle(world, 'DEVELOPMENT', `🏙️ ก่อตั้งเมืองใหม่ "${name}" ในเขตปกครองของ ${st.nam` |
| 12 | 3572 | `FOUNDATION` | **Y** | HEAD_OF_STATE -> PARTY_LEADER | `addChronicle(world, 'FOUNDATION', narrative, newStateId, { personId: founderNpc.id, cityId` |
| 13 | 3619 | `COUP` | **Y** | SUPREME_COMMANDER -> DEFENSE_MINISTER | `addChronicle(world, 'COUP', msg, st.id, { personId: generalNpc.id });` |
| 14 | 3627 | `COUP` | **Y** | SUPREME_COMMANDER -> DEFENSE_MINISTER | `addChronicle(world, 'COUP', msg, st.id, { personId: generalNpc.id });` |
| 15 | 3651 | `REBELLION` | **Y** | INTERIOR_MINISTER -> DEFENSE_MINISTER | `addChronicle(world, 'REBELLION', msg, st.id, { personId: rebelNpc.id, cityId: targetCity.i` |
| 16 | 3859 | `WHAT_IF` | **N** | HEAD_OF_STATE -> FINANCE_MINISTER | `addChronicle(world, 'WHAT_IF', narrative, st.id);` |
| 17 | 3941 | `WHAT_IF` | **Y** | HEAD_OF_STATE -> FINANCE_MINISTER | `addChronicle(world, 'WHAT_IF', narrative, st.id, { personId: adm.id });` |
| 18 | 4177 | `ARMS_TRADE` | **N** | DEFENSE_MINISTER -> FOREIGN_MINISTER -> CEO_DIRECTOR | `addChronicle(world, 'ARMS_TRADE', narrative, buyer.id);` |
| 19 | 4233 | `PROXY_WAR` | **Y** | INTELLIGENCE_CHIEF -> DEFENSE_MINISTER -> FOREIGN_MINISTER | `addChronicle(world, 'PROXY_WAR', narrative, target.id, { personId: rebelLeader ? rebelLead` |
| 20 | 4279 | `CARRIER_OPS` | **N** | NAVY_COMMANDER -> SUPREME_COMMANDER -> DEFENSE_MINISTER | `addChronicle(` |
| 21 | 4309 | `UNREST` | **N** | INTERIOR_MINISTER -> CITY_GOVERNOR | `addChronicle(` |
| 22 | 4422 | `PARLIAMENT` | **Y** | PARTY_LEADER -> OPPOSITION_LEADER -> HEAD_OF_STATE | `addChronicle(world, 'PARLIAMENT', narrative, st.id, { personId: newPM.id });` |
| 23 | 4434 | `PARLIAMENT` | **N** | PARTY_LEADER -> OPPOSITION_LEADER -> HEAD_OF_STATE | `addChronicle(world, 'PARLIAMENT', narrative, st.id);` |
| 24 | 4450 | `PARLIAMENT` | **N** | PARTY_LEADER -> OPPOSITION_LEADER -> HEAD_OF_STATE | `addChronicle(world, 'PARLIAMENT', narrative, st.id);` |
| 25 | 4524 | `FOUNDATION` | **N** | HEAD_OF_STATE -> PARTY_LEADER | `addChronicle(world, 'FOUNDATION', narrative, stA.id);` |
| 26 | 4560 | `WHAT_IF` | **N** | HEAD_OF_STATE -> FINANCE_MINISTER | `addChronicle(world, 'WHAT_IF', narrative, st.id);` |
| 27 | 4564 | `WHAT_IF` | **N** | HEAD_OF_STATE -> FINANCE_MINISTER | `addChronicle(world, 'WHAT_IF', narrative, st.id);` |
| 28 | 4571 | `WHAT_IF` | **N** | HEAD_OF_STATE -> FINANCE_MINISTER | `addChronicle(world, 'WHAT_IF', narrative, st.id);` |
| 29 | 4599 | `PROXY_WAR` | **N** | INTELLIGENCE_CHIEF -> DEFENSE_MINISTER -> FOREIGN_MINISTER | `addChronicle(world, 'PROXY_WAR', narrative, atk.id);` |
| 30 | 5774 | `BATTLE` | **Y** | SUPREME_COMMANDER -> ARMY_COMMANDER -> DEFENSE_MINISTER | `addChronicle(world, 'BATTLE', narrative, stA.id, {` |
| 31 | 6176 | `category` | **N** | HEAD_OF_STATE -> PRIME_MINISTER -> Relevant Minister/Leader | `addChronicle(world, category, text, stateId // null, refs // {});` |
| 32 | 9734 | `MILITARY` | **N** | DEFENSE_MINISTER -> SUPREME_COMMANDER -> HEAD_OF_STATE | `addChronicle(world, 'MILITARY', narrative, atk.id);` |
| 33 | 9799 | `MILITARY` | **N** | DEFENSE_MINISTER -> SUPREME_COMMANDER -> HEAD_OF_STATE | `addChronicle(world, 'MILITARY', narrative, st.id);` |
| 34 | 9824 | `POLITICAL` | **N** | HEAD_OF_STATE -> PRIME_MINISTER -> PARTY_LEADER | `addChronicle(world, 'POLITICAL', narrative, st.id);` |
| 35 | 9841 | `ECONOMIC` | **N** | FINANCE_MINISTER -> COMMERCE_MINISTER -> HEAD_OF_STATE | `addChronicle(world, 'ECONOMIC', `🌍🛢️ [วิกฤตพลังงานโลก] สงครามที่ขยายตัวทำให้ดัชนีราคาน้ำ` |
| 36 | 9857 | `POLITICAL` | **N** | HEAD_OF_STATE -> PRIME_MINISTER -> PARTY_LEADER | `addChronicle(world, 'POLITICAL', `⚖️📰 [ข่าวอื้อฉาวทางการเมือง] สื่อมวลชนเปิดโปงคดีทุจริตก` |
| 37 | 9861 | `ECONOMIC` | **N** | FINANCE_MINISTER -> COMMERCE_MINISTER -> HEAD_OF_STATE | `addChronicle(world, 'ECONOMIC', `📟✨ [การขยายตัวอุตสาหกรรมเซมิคอนดักเตอร์และ AI] นิคมเทคโน` |
| 38 | 9869 | `MILITARY` | **N** | DEFENSE_MINISTER -> SUPREME_COMMANDER -> HEAD_OF_STATE | `addChronicle(world, 'MILITARY', `🎖️🤝 [การซ้อมรบร่วมและข้อตกลงยุทธศาสตร์] กองทัพ ${st.nam` |
| 39 | 10947 | `PERSON` | **Y** | Target NPC (personId) -> HEAD_OF_STATE | `addChronicle(` |
| 40 | 11243 | `POLITICAL` | **N** | HEAD_OF_STATE -> PRIME_MINISTER -> PARTY_LEADER | `addChronicle(world, 'POLITICAL', narrative, st.id);` |
| 41 | 11306 | `POLITICAL` | **N** | HEAD_OF_STATE -> PRIME_MINISTER -> PARTY_LEADER | `addChronicle(world, 'POLITICAL', `⚠️🏛️ [${crisisTitle} — ${st.name}] ${crisisDesc}`, st.i` |
| 42 | 11419 | `DIPLOMACY` | **N** | FOREIGN_MINISTER -> HEAD_OF_STATE | `addChronicle(world, 'DIPLOMACY', falloutNarrative, target.id, { sponsorStateId, targetStat` |
| 43 | 11423 | `DIPLOMACY` | **N** | FOREIGN_MINISTER -> HEAD_OF_STATE | `if (!opts.silent) addChronicle(world, 'DIPLOMACY', falloutNarrative, sponsor.id);` |
| 44 | 11636 | `MILITARY` | **N** | DEFENSE_MINISTER -> SUPREME_COMMANDER -> HEAD_OF_STATE | `addChronicle(world, 'MILITARY', narrative, actor.id);` |
| 45 | 11921 | `DIPLOMACY` | **N** | FOREIGN_MINISTER -> HEAD_OF_STATE | `addChronicle(world, 'DIPLOMACY', msg, A.id);` |
| 46 | 12032 | `detected` | **N** | HEAD_OF_STATE -> PRIME_MINISTER -> Relevant Minister/Leader | `addChronicle(world, detected ? 'DIPLOMACY' : 'MILITARY', chronText, sponsor.id, { intelOpI` |
| 47 | 12130 | `STORY_HIGHLIGHT` | **N** | HEAD_OF_STATE -> SUPREME_COMMANDER | `addChronicle(world, 'STORY_HIGHLIGHT', `🌟 [Chronicle Highlight] ${text}`, stateId, refs);` |
| 48 | 12382 | `EDIT` | **N** | HEAD_OF_STATE -> PRIME_MINISTER -> Relevant Minister/Leader | `if (logMsg) addChronicle(world, 'EDIT', logMsg, changes.stateId // null);` |
| 49 | 13421 | `CENTRAL_BANK` | **N** | CENTRAL_BANK_GOVERNOR -> FINANCE_MINISTER | `addChronicle(world, 'CENTRAL_BANK', msg, stateId);` |
| 50 | 13519 | `FINANCIAL_WARFARE` | **N** | CENTRAL_BANK_GOVERNOR -> FINANCE_MINISTER | `addChronicle(world, 'FINANCIAL_WARFARE', msg, actorStateId);` |
| 51 | 13692 | `REGIONAL_ELECTION` | **Y** | CITY_GOVERNOR -> PARTY_LEADER | `addChronicle(world, 'REGIONAL_ELECTION', msg, st.id, { cityId: city.id, personId: winnerGo` |
| 52 | 13748 | `REGIONAL_ELECTION` | **Y** | CITY_GOVERNOR -> PARTY_LEADER | `addChronicle(world, 'REGIONAL_ELECTION', msg, st.id, { cityId: city.id, personId: gov.id }` |
| 53 | 13775 | `REGIONAL_ELECTION` | **N** | CITY_GOVERNOR -> PARTY_LEADER | `addChronicle(world, 'REGIONAL_ELECTION', msg, city.stateId, { cityId: city.id });` |
| 54 | 13979 | `THEATER_COMMAND` | **Y** | SUPREME_COMMANDER -> DEFENSE_MINISTER | `addChronicle(world, 'THEATER_COMMAND', msg, npc.stateId, { warId: war.id, personId: npc.id` |
| 55 | 13995 | `THEATER_COMMAND` | **N** | SUPREME_COMMANDER -> DEFENSE_MINISTER | `addChronicle(world, 'THEATER_COMMAND', msg, cmd.leadStateId, { warId: war.id });` |
| 56 | 14069 | `THEATER_COMMAND` | **N** | SUPREME_COMMANDER -> DEFENSE_MINISTER | `addChronicle(world, 'THEATER_COMMAND', msg, allyStateId, { warId: war ? war.id : null });` |
| 57 | 14607 | `al.category` | **N** | HEAD_OF_STATE -> PRIME_MINISTER -> Relevant Minister/Leader | `addChronicle(world, al.category === 'RESISTANCE_COALITION' ? 'RESISTANCE_COALITION' : 'ALL` |
| 58 | 14632 | `RESISTANCE_COALITION` | **Y** | HEAD_OF_STATE -> FOREIGN_MINISTER -> DEFENSE_MINISTER | `addChronicle(world, 'RESISTANCE_COALITION', msg, existing.leaderId);` |
| 59 | 14667 | `RESISTANCE_COALITION` | **Y** | HEAD_OF_STATE -> FOREIGN_MINISTER -> DEFENSE_MINISTER | `addChronicle(world, 'RESISTANCE_COALITION', msg, leaderId);` |
| 60 | 14766 | `al.category` | **N** | HEAD_OF_STATE -> PRIME_MINISTER -> Relevant Minister/Leader | `addChronicle(world, al.category === 'RESISTANCE_COALITION' ? 'RESISTANCE_COALITION' : 'ALL` |
| 61 | 16513 | `chosenFormat` | **N** | HEAD_OF_STATE -> PRIME_MINISTER -> Relevant Minister/Leader | `const entry = addChronicle(world, chosenFormat, text, focusState.id, refs);` |
| 62 | 17219 | `SUMMIT` | **Y** | HEAD_OF_STATE -> FOREIGN_MINISTER | `addChronicle(world, 'SUMMIT', rng.pick(prepTemplates), stA.id, {` |
| 63 | 17538 | `SUMMIT` | **Y** | HEAD_OF_STATE -> FOREIGN_MINISTER | `addChronicle(world, 'SUMMIT', msg, stA.id, { secondStateId: stB.id, cityId: venueCity ? ve` |
| 64 | 17539 | `TREATY` | **N** | HEAD_OF_STATE -> FOREIGN_MINISTER | `addChronicle(world, 'TREATY', `📜✅ [ขึ้นทะเบียนสนธิสัญญา ${treaty ? treaty.id : ''}] "${sp` |
| 65 | 17556 | `SUMMIT` | **Y** | HEAD_OF_STATE -> FOREIGN_MINISTER | `addChronicle(world, 'SUMMIT', rng.pick(collapseTemplates), stA.id, { secondStateId: stB.id` |
| 66 | 17617 | `SUMMIT` | **Y** | HEAD_OF_STATE -> FOREIGN_MINISTER | `addChronicle(world, 'SUMMIT', rng.pick(openTemplates), stA.id, { secondStateId: stB.id, ci` |
| 67 | 17634 | `SUMMIT` | **Y** | HEAD_OF_STATE -> FOREIGN_MINISTER | `addChronicle(world, 'SUMMIT', rng.pick(enterBargTemplates), stA.id, { secondStateId: stB.i` |
| 68 | 17754 | `SUMMIT` | **Y** | HEAD_OF_STATE -> FOREIGN_MINISTER | `addChronicle(world, 'SUMMIT', rng.pick(bargTemplates), stA.id, { secondStateId: stB.id, ci` |
| 69 | 17781 | `SUMMIT` | **Y** | HEAD_OF_STATE -> FOREIGN_MINISTER | `addChronicle(world, 'SUMMIT', rng.pick(draftTemplates), stA.id, { secondStateId: stB.id, c` |
| 70 | 17926 | `TREATY` | **Y** | HEAD_OF_STATE -> FOREIGN_MINISTER | `addChronicle(world, 'TREATY', rng.pick(breachTemplates), breakerSt.id, { secondStateId: vi` |
| 71 | 17959 | `TREATY` | **N** | HEAD_OF_STATE -> FOREIGN_MINISTER | `addChronicle(world, 'TREATY', rng.pick(incidentTemplates), culprit.id, { secondStateId: ot` |
| 72 | 17989 | `TREATY` | **N** | HEAD_OF_STATE -> FOREIGN_MINISTER | `addChronicle(world, 'TREATY', `📜🕊️ [ข้อตกลงหยุดยิงครบกำหนด — ยกระดับสู่โต๊ะเจรจาสันติภาพ` |
| 73 | 17992 | `TREATY` | **N** | HEAD_OF_STATE -> FOREIGN_MINISTER | `addChronicle(world, 'TREATY', `📜⏳ [ข้อตกลงหยุดยิงหมดอายุ — ความตึงเครียดปะทุกลับสู่สถานะป` |
| 74 | 17998 | `TREATY` | **N** | HEAD_OF_STATE -> FOREIGN_MINISTER | `addChronicle(world, 'TREATY', `📜🔄 [ต่ออายุสนธิสัญญา ${tr.id} ออกไปอีก 4 ปี!] รัฐบาลของ $` |
| 75 | 18001 | `TREATY` | **N** | HEAD_OF_STATE -> FOREIGN_MINISTER | `addChronicle(world, 'TREATY', `📜⌛ [สนธิสัญญา ${tr.id} สิ้นสุดอายุขัยตามกำหนด] "${SUMMIT_T` |
| 76 | 18060 | `STATE_VISIT` | **Y** | HEAD_OF_STATE -> FOREIGN_MINISTER | `addChronicle(world, 'STATE_VISIT', rng.pick(gaffeTemplates), stA.id, { secondStateId: stB.` |
| 77 | 18079 | `STATE_VISIT` | **Y** | HEAD_OF_STATE -> FOREIGN_MINISTER | `addChronicle(world, 'STATE_VISIT', rng.pick(visitTemplates), stA.id, { secondStateId: stB.` |
| 78 | 18261 | `TRADE_WAR` | **N** | COMMERCE_MINISTER -> FINANCE_MINISTER -> FOREIGN_MINISTER | `addChronicle(world, 'TRADE_WAR', rng.pick(joinTemplates), allySt.id, { secondStateId: tgt.` |
| 79 | 18289 | `TRADE_WAR` | **N** | COMMERCE_MINISTER -> FINANCE_MINISTER -> FOREIGN_MINISTER | `addChronicle(world, 'TRADE_WAR', rng.pick(condemnTemplates), friendSt.id, { secondStateId:` |
| 80 | 18353 | `TRADE_WAR` | **N** | COMMERCE_MINISTER -> FINANCE_MINISTER -> FOREIGN_MINISTER | `addChronicle(world, 'TRADE_WAR', rng.pick(escTemplates), imp.id, { secondStateId: tgt.id, ` |
| 81 | 18411 | `TRADE_WAR` | **N** | COMMERCE_MINISTER -> FINANCE_MINISTER -> FOREIGN_MINISTER | `addChronicle(world, 'TRADE_WAR', rng.pick(templates), imp.id, { secondStateId: tgt.id, mea` |
| 82 | 18450 | `TRADE_WAR` | **N** | COMMERCE_MINISTER -> FINANCE_MINISTER -> FOREIGN_MINISTER | `addChronicle(world, 'TRADE_WAR', rng.pick(relaxTemplates), imp.id, { secondStateId: tgt.id` |
| 83 | 18463 | `TRADE_WAR` | **N** | COMMERCE_MINISTER -> FINANCE_MINISTER -> FOREIGN_MINISTER | `addChronicle(` |
| 84 | 18480 | `TRADE_WAR` | **N** | COMMERCE_MINISTER -> FINANCE_MINISTER -> FOREIGN_MINISTER | `addChronicle(world, 'TRADE_WAR', rng.pick(liftTemplates), imp.id, { secondStateId: tgt.id,` |
| 85 | 18577 | `TRADE_WAR` | **N** | COMMERCE_MINISTER -> FINANCE_MINISTER -> FOREIGN_MINISTER | `addChronicle(` |
| 86 | 18635 | `TRADE_WAR` | **N** | COMMERCE_MINISTER -> FINANCE_MINISTER -> FOREIGN_MINISTER | `addChronicle(world, 'TRADE_WAR', rng.pick(retTemplates), tgt.id, { secondStateId: imp.id, ` |
| 87 | 18680 | `TRADE_WAR` | **N** | COMMERCE_MINISTER -> FINANCE_MINISTER -> FOREIGN_MINISTER | `addChronicle(world, 'TRADE_WAR', rng.pick(hubTemplates), imp.id, { secondStateId: hubSt.id` |
| 88 | 18754 | `TRADE_WAR` | **N** | COMMERCE_MINISTER -> FINANCE_MINISTER -> FOREIGN_MINISTER | `addChronicle(world, 'TRADE_WAR', rng.pick(pulseTemplates), top1.id);` |
| 89 | 18916 | `MIGRATION` | **Y** | INTERIOR_MINISTER -> FOREIGN_MINISTER | `addChronicle(world, 'MIGRATION', rng.pick(polTemplates), st.id, { personId: head ? head.id` |
| 90 | 19087 | `MIGRATION` | **N** | INTERIOR_MINISTER -> FOREIGN_MINISTER | `addChronicle(world, 'MIGRATION', rng.pick(borderTemplates), host.id, { secondStateId: orig` |
| 91 | 19097 | `MIGRATION` | **N** | INTERIOR_MINISTER -> FOREIGN_MINISTER | `addChronicle(world, 'MIGRATION', rng.pick(massTemplates), originSt.id, { secondStateId: ho` |
| 92 | 19231 | `MIGRATION` | **N** | INTERIOR_MINISTER -> FOREIGN_MINISTER | `addChronicle(world, 'MIGRATION', rng.pick(returnTemplates), origSt.id, { secondStateId: ho` |
| 93 | 19257 | `MIGRATION` | **N** | INTERIOR_MINISTER -> FOREIGN_MINISTER | `addChronicle(world, 'MIGRATION', rng.pick(campTemplates), host.id, { cityId: hostCity ? ho` |
| 94 | 19275 | `MIGRATION` | **N** | INTERIOR_MINISTER -> FOREIGN_MINISTER | `addChronicle(world, 'MIGRATION', rng.pick(riotTemplates), host.id, { cityId: hostCity ? ho` |
| 95 | 19301 | `MIGRATION` | **N** | INTERIOR_MINISTER -> FOREIGN_MINISTER | `addChronicle(world, 'MIGRATION', rng.pick(aidTemplates), host.id, { cityId: hostCity ? hos` |
| 96 | 19389 | `MIGRATION` | **N** | INTERIOR_MINISTER -> FOREIGN_MINISTER | `addChronicle(world, 'MIGRATION', rng.pick(surgeTemplates), st.id);` |
| 97 | 19437 | `MIGRATION` | **N** | INTERIOR_MINISTER -> FOREIGN_MINISTER | `addChronicle(world, 'MIGRATION', rng.pick(skilledTemplates), host.id, { secondStateId: ori` |
| 98 | 19944 | `LEGISLATION` | **Y** | PARTY_LEADER -> HEAD_OF_STATE -> OPPOSITION_LEADER | `addChronicle(world, 'LEGISLATION', rng.pick(propTemplates), st.id, { personId: neg.headId,` |
| 99 | 20110 | `RETALIATION` | **N** | OPPOSITION_LEADER -> CEO_DIRECTOR -> SUPREME_COMMANDER | `addChronicle(world, 'RETALIATION', narrative, st.id, { retaliationId: retObj.id });` |
| 100 | 20268 | `LEGISLATION` | **Y** | PARTY_LEADER -> HEAD_OF_STATE -> OPPOSITION_LEADER | `addChronicle(world, 'LEGISLATION', rng.pick(passTemplates), st.id, { personId: neg.headId,` |
| 101 | 20431 | `EXECUTIVE_POLICY` | **Y** | HEAD_OF_STATE -> PRIME_MINISTER | `addChronicle(world, 'EXECUTIVE_POLICY', rng.pick(polTemplates), st.id, {` |
| 102 | 20505 | `RETALIATION` | **Y** | OPPOSITION_LEADER -> CEO_DIRECTOR -> SUPREME_COMMANDER | `addChronicle(world, 'RETALIATION', rng.pick(shiftTemplates), st.id, { secondStateId: spons` |
| 103 | 20544 | `LEGISLATION` | **N** | PARTY_LEADER -> HEAD_OF_STATE -> OPPOSITION_LEADER | `addChronicle(world, 'LEGISLATION', rng.pick(blockTemplates), st.id, { billId: b.id });` |
| 104 | 21485 | `DISASTER` | **Y** | INTERIOR_MINISTER -> CITY_GOVERNOR -> HEAD_OF_STATE | `addChronicle(world, 'DISASTER', impactText, st.id, {` |
| 105 | 21544 | `DISASTER` | **Y** | INTERIOR_MINISTER -> CITY_GOVERNOR -> HEAD_OF_STATE | `addChronicle(world, 'DISASTER', txt, st.id, {` |
| 106 | 21631 | `DISASTER_AID` | **Y** | FOREIGN_MINISTER -> INTERIOR_MINISTER -> HEAD_OF_STATE | `addChronicle(world, 'DISASTER_AID', refTxt, victim.id, {` |
| 107 | 21678 | `DISASTER_AID` | **Y** | FOREIGN_MINISTER -> INTERIOR_MINISTER -> HEAD_OF_STATE | `addChronicle(world, 'DISASTER_AID', aidTxt, victim.id, {` |
| 108 | 21698 | `DISASTER_AID` | **Y** | FOREIGN_MINISTER -> INTERIOR_MINISTER -> HEAD_OF_STATE | `addChronicle(world, 'DISASTER_AID', dipTxt, victim.id, {` |
| 109 | 21787 | `DISASTER` | **Y** | INTERIOR_MINISTER -> CITY_GOVERNOR -> HEAD_OF_STATE | `addChronicle(world, 'DISASTER', rescueTxt, st.id, {` |
| 110 | 21901 | `DISASTER` | **N** | INTERIOR_MINISTER -> CITY_GOVERNOR -> HEAD_OF_STATE | `addChronicle(world, 'DISASTER', recTxt, st.id, {` |
| 111 | 21927 | `DISASTER` | **N** | INTERIOR_MINISTER -> CITY_GOVERNOR -> HEAD_OF_STATE | `addChronicle(world, 'DISASTER', compTxt, st.id, {` |
| 112 | 21966 | `DISASTER` | **Y** | INTERIOR_MINISTER -> CITY_GOVERNOR -> HEAD_OF_STATE | `addChronicle(world, 'DISASTER', annTxt, st.id, {` |
| 113 | 22023 | `DISASTER_AID` | **N** | FOREIGN_MINISTER -> INTERIOR_MINISTER -> HEAD_OF_STATE | `addChronicle(world, 'DISASTER_AID', `💉🌍 [พัฒนาวัคซีนสำเร็จและการทูตวัคซีน] นักวิทยาศาสตร` |
| 114 | 22126 | `DISASTER` | **N** | INTERIOR_MINISTER -> CITY_GOVERNOR -> HEAD_OF_STATE | `addChronicle(world, 'DISASTER', txt, origSt ? origSt.id : d.stateId, {` |
| 115 | 22715 | `SCANDAL` | **Y** | Subject NPC -> JUSTICE_MINISTER -> OPPOSITION_LEADER | `addChronicle(world, 'SCANDAL', leakTxt, st.id, {` |
| 116 | 22854 | `TRIAL` | **Y** | JUSTICE_MINISTER -> Subject NPC -> HEAD_OF_STATE | `addChronicle(world, 'TRIAL', vTxt, st.id, {` |
| 117 | 22943 | `SCANDAL` | **Y** | Subject NPC -> JUSTICE_MINISTER -> OPPOSITION_LEADER | `addChronicle(world, 'SCANDAL', snapTxt, st.id, { personId: subj ? subj.id : null, scandalI` |
| 118 | 23029 | `SCANDAL` | **Y** | Subject NPC -> JUSTICE_MINISTER -> OPPOSITION_LEADER | `addChronicle(world, 'SCANDAL', covTxt, st.id, { personId: subj ? subj.id : null, scandalId` |
| 119 | 23043 | `SCANDAL` | **Y** | Subject NPC -> JUSTICE_MINISTER -> OPPOSITION_LEADER | `addChronicle(world, 'SCANDAL', expTxt, st.id, { personId: subj ? subj.id : null, scandalId` |
| 120 | 23061 | `SCANDAL` | **Y** | Subject NPC -> JUSTICE_MINISTER -> OPPOSITION_LEADER | `addChronicle(world, 'SCANDAL', progTxt, st.id, { personId: subj ? subj.id : null, scandalI` |
| 121 | 23084 | `SCANDAL` | **Y** | Subject NPC -> JUSTICE_MINISTER -> OPPOSITION_LEADER | `addChronicle(world, 'SCANDAL', msTxt, st.id, { personId: subj ? subj.id : null, scandalId:` |
| 122 | 23114 | `SCANDAL` | **Y** | Subject NPC -> JUSTICE_MINISTER -> OPPOSITION_LEADER | `addChronicle(world, 'SCANDAL', expDipTxt, st.id, {` |
| 123 | 23139 | `TRIAL` | **Y** | JUSTICE_MINISTER -> Subject NPC -> HEAD_OF_STATE | `addChronicle(world, 'TRIAL', hTxt, st.id, {` |
| 124 | 23160 | `TRIAL` | **Y** | JUSTICE_MINISTER -> Subject NPC -> HEAD_OF_STATE | `addChronicle(world, 'TRIAL', aftTxt, st.id, {` |
| 125 | 23703 | `DEFECTION` | **Y** | Defector NPC -> INTELLIGENCE_CHIEF | `addChronicle(world, 'DEFECTION', defTxt, origin.id, {` |
| 126 | 23719 | `DEFECTION` | **Y** | Defector NPC -> INTELLIGENCE_CHIEF | `addChronicle(world, 'DEFECTION', extTxt, origin.id, {` |
| 127 | 23735 | `DEFECTION` | **Y** | Defector NPC -> INTELLIGENCE_CHIEF | `addChronicle(world, 'DEFECTION', debTxt, host.id, {` |
| 128 | 24025 | `ASSASSINATION` | **Y** | Target/Plotter NPC -> INTELLIGENCE_CHIEF -> INTERIOR_MINISTER | `addChronicle(world, 'ASSASSINATION', sucTxt, victimState.id, {` |
| 129 | 24036 | `ASSASSINATION` | **Y** | Target/Plotter NPC -> INTELLIGENCE_CHIEF -> INTERIOR_MINISTER | `addChronicle(world, 'ASSASSINATION', funTxt, victimState.id, { personId: target.id, plotId` |
| 130 | 24083 | `ASSASSINATION` | **Y** | Target/Plotter NPC -> INTELLIGENCE_CHIEF -> INTERIOR_MINISTER | `addChronicle(world, 'ASSASSINATION', attrTxt, victimState.id, {` |
| 131 | 24135 | `ASSASSINATION` | **Y** | Target/Plotter NPC -> INTELLIGENCE_CHIEF -> INTERIOR_MINISTER | `addChronicle(world, 'ASSASSINATION', retTxt, victimState.id, {` |
| 132 | 24153 | `ASSASSINATION` | **Y** | Target/Plotter NPC -> INTELLIGENCE_CHIEF -> INTERIOR_MINISTER | `addChronicle(world, 'ASSASSINATION', survTxt, victimState.id, {` |
| 133 | 24196 | `ASSASSINATION` | **Y** | Target/Plotter NPC -> INTELLIGENCE_CHIEF -> INTERIOR_MINISTER | `addChronicle(world, 'ASSASSINATION', purgeTxt, victimState.id, {` |
| 134 | 24253 | `ASSASSINATION` | **Y** | Target/Plotter NPC -> INTELLIGENCE_CHIEF -> INTERIOR_MINISTER | `addChronicle(world, 'ASSASSINATION', leakTxt, vSt.id, {` |
| 135 | 24394 | `CENTRAL_BANK` | **N** | CENTRAL_BANK_GOVERNOR -> FINANCE_MINISTER | `addChronicle(world, 'CENTRAL_BANK', msg, stateId);` |
| 136 | 25581 | `DYNASTY` | **Y** | House Head NPC -> HEAD_OF_STATE | `addChronicle(world, 'DYNASTY', msg, st.id, { personId: claimants[0].npcId, cityId: capCity` |
| 137 | 25625 | `DYNASTY` | **Y** | House Head NPC -> HEAD_OF_STATE | `addChronicle(world, 'DYNASTY', msg, st.id, { personId: cA.npcId, cityId: capCity ? capCity` |
| 138 | 25639 | `DYNASTY` | **Y** | House Head NPC -> HEAD_OF_STATE | `addChronicle(world, 'DYNASTY', msg, st.id, { personId: cA.npcId, cityId: capCity ? capCity` |
| 139 | 25752 | `DYNASTY` | **Y** | House Head NPC -> HEAD_OF_STATE | `addChronicle(world, 'DYNASTY', wMsg, st.id, { personId: winnerNpc.id, secondStateId: fSt.i` |
| 140 | 25768 | `DYNASTY` | **Y** | House Head NPC -> HEAD_OF_STATE | `addChronicle(world, 'DYNASTY', rMsg, st.id, { personId: winnerNpc.id, cityId: capCity ? ca` |
| 141 | 25837 | `DYNASTY` | **Y** | House Head NPC -> HEAD_OF_STATE | `addChronicle(world, 'DYNASTY', msg, npcA.stateId, { personId: npcA.id, cityId: capCity ? c` |
| 142 | 25908 | `DYNASTY` | **Y** | House Head NPC -> HEAD_OF_STATE | `addChronicle(world, 'DYNASTY', msg, stA.id, { personId: npcA.id, secondStateId: stB.id, ci` |
| 143 | 26033 | `DYNASTY` | **Y** | House Head NPC -> HEAD_OF_STATE | `addChronicle(world, 'DYNASTY', msg, npc.stateId, { personId: npc.id, cityId: capCity ? cap` |
| 144 | 26143 | `DYNASTY` | **Y** | House Head NPC -> HEAD_OF_STATE | `addChronicle(world, 'DYNASTY', msg, stId, { personId: newNpc.id, cityId: capCity ? capCity` |
| 145 | 26242 | `DYNASTY` | **N** | House Head NPC -> HEAD_OF_STATE | `addChronicle(world, 'DYNASTY', msg, house.stateId, { cityId: capCity ? capCity.id : null, ` |
| 146 | 26273 | `DYNASTY` | **Y** | House Head NPC -> HEAD_OF_STATE | `addChronicle(world, 'DYNASTY', msg, house.stateId, { personId: house.headOfHouseId, cityId` |
| 147 | 26348 | `DYNASTY` | **Y** | House Head NPC -> HEAD_OF_STATE | `addChronicle(world, 'DYNASTY', msg, victimNpc.stateId, { personId: adultKin.id, cityId: ca` |
| 148 | 26403 | `DYNASTY` | **Y** | House Head NPC -> HEAD_OF_STATE | `addChronicle(world, 'DYNASTY', msg, stateId, { personId: memA.id, cityId: capCity ? capCit` |
| 149 | 26419 | `DYNASTY` | **Y** | House Head NPC -> HEAD_OF_STATE | `addChronicle(world, 'DYNASTY', msg, stateId, { personId: memA.id, cityId: capCity ? capCit` |
| 150 | 26460 | `DYNASTY` | **Y** | House Head NPC -> HEAD_OF_STATE | `addChronicle(world, 'DYNASTY', msg, hA.stateId, { personId: headA.id // null, cityId: capC` |
| 151 | 27266 | `SEPARATISM` | **Y** | Movement Leader -> INTERIOR_MINISTER -> DEFENSE_MINISTER | `addChronicle(world, 'SEPARATISM', msg, stateId, { personId: leader.id, cityId: leadCity.id` |
| 152 | 27323 | `SEPARATISM` | **Y** | Movement Leader -> INTERIOR_MINISTER -> DEFENSE_MINISTER | `addChronicle(world, 'SEPARATISM', msg, mov.stateId, { personId: leader ? leader.id : null,` |
| 153 | 27357 | `SEPARATISM` | **Y** | Movement Leader -> INTERIOR_MINISTER -> DEFENSE_MINISTER | `addChronicle(world, 'SEPARATISM', recMsg, newState ? newState.id : parentState.id, { perso` |
| 154 | 27419 | `SEPARATISM` | **Y** | Movement Leader -> INTERIOR_MINISTER -> DEFENSE_MINISTER | `addChronicle(world, 'SEPARATISM', msg, origOwnerSt.id, { personId: leader.id, cityId: lead` |
| 155 | 27526 | `ALLIANCE` | **N** | FOREIGN_MINISTER -> HEAD_OF_STATE | `addChronicle(` |
| 156 | 27556 | `SEPARATISM` | **Y** | Movement Leader -> INTERIOR_MINISTER -> DEFENSE_MINISTER | `addChronicle(world, 'SEPARATISM', msg, newState.id, { personId: leader.id, cityId: leadCit` |
| 157 | 27592 | `SEPARATISM` | **Y** | Movement Leader -> INTERIOR_MINISTER -> DEFENSE_MINISTER | `addChronicle(world, 'SEPARATISM', msg, mov.stateId, { personId: leader ? leader.id : null,` |
| 158 | 27663 | `SEPARATISM` | **Y** | Movement Leader -> INTERIOR_MINISTER -> DEFENSE_MINISTER | `addChronicle(world, 'SEPARATISM', msg, st.id, { personId: radLeader.id, cityId: splitCity ` |
| 159 | 27721 | `SEPARATISM` | **Y** | Movement Leader -> INTERIOR_MINISTER -> DEFENSE_MINISTER | `addChronicle(world, 'SEPARATISM', msg, st.id, { personId: leader.id, cityId: leadCity.id, ` |
| 160 | 27752 | `SEPARATISM` | **Y** | Movement Leader -> INTERIOR_MINISTER -> DEFENSE_MINISTER | `addChronicle(world, 'SEPARATISM', mMsg, st.id, { personId: leader.id, cityId: leadCity.id,` |
| 161 | 27821 | `SEPARATISM` | **Y** | Movement Leader -> INTERIOR_MINISTER -> DEFENSE_MINISTER | `addChronicle(world, 'SEPARATISM', pMsg, st.id, { personId: leader.id, cityId: leadCity.id,` |
| 162 | 27908 | `SEPARATISM` | **Y** | Movement Leader -> INTERIOR_MINISTER -> DEFENSE_MINISTER | `addChronicle(world, 'SEPARATISM', cMsg, st.id, { personId: oldLeader.id, cityId: leadCity.` |
| 163 | 27941 | `SEPARATISM` | **Y** | Movement Leader -> INTERIOR_MINISTER -> DEFENSE_MINISTER | `addChronicle(world, 'SEPARATISM', kMsg, st.id, { personId: oldLeader.id, cityId: leadCity.` |
| 164 | 27982 | `SEPARATISM` | **Y** | Movement Leader -> INTERIOR_MINISTER -> DEFENSE_MINISTER | `addChronicle(world, 'SEPARATISM', sMsg, st.id, { personId: leader.id, secondStateId: spSt.` |
| 165 | 28208 | `REFERENDUM` | **Y** | HEAD_OF_STATE -> PARTY_LEADER -> Movement Leader | `addChronicle(world, 'REFERENDUM', msg, stateId, { personId: head ? head.id : null, cityId:` |
| 166 | 28261 | `REFERENDUM` | **Y** | HEAD_OF_STATE -> PARTY_LEADER -> Movement Leader | `addChronicle(world, 'REFERENDUM', msg, st.id, { personId: head ? head.id : null, cityId: l` |
| 167 | 28275 | `REFERENDUM` | **Y** | HEAD_OF_STATE -> PARTY_LEADER -> Movement Leader | `addChronicle(world, 'REFERENDUM', msg, st.id, { personId: head ? head.id : null, cityId: l` |
| 168 | 28295 | `REFERENDUM` | **Y** | HEAD_OF_STATE -> PARTY_LEADER -> Movement Leader | `addChronicle(world, 'REFERENDUM', msg, st.id, { personId: head ? head.id : null, cityId: l` |
| 169 | 28313 | `REFERENDUM` | **Y** | HEAD_OF_STATE -> PARTY_LEADER -> Movement Leader | `addChronicle(world, 'REFERENDUM', msg, st.id, { personId: head ? head.id : null, cityId: l` |
| 170 | 28327 | `REFERENDUM` | **Y** | HEAD_OF_STATE -> PARTY_LEADER -> Movement Leader | `addChronicle(world, 'REFERENDUM', msg, st.id, { personId: head ? head.id : null, cityId: l` |
| 171 | 28358 | `REFERENDUM` | **Y** | HEAD_OF_STATE -> PARTY_LEADER -> Movement Leader | `addChronicle(world, 'REFERENDUM', msg, st.id, { personId: head ? head.id : null, cityId: l` |
| 172 | 28381 | `REFERENDUM` | **Y** | HEAD_OF_STATE -> PARTY_LEADER -> Movement Leader | `addChronicle(world, 'REFERENDUM', msg, st.id, { personId: head ? head.id : null, cityId: l` |
| 173 | 28405 | `REFERENDUM` | **Y** | HEAD_OF_STATE -> PARTY_LEADER -> Movement Leader | `addChronicle(world, 'REFERENDUM', msg, st.id, { personId: head ? head.id : null, cityId: l` |
| 174 | 28466 | `REFERENDUM` | **Y** | HEAD_OF_STATE -> PARTY_LEADER -> Movement Leader | `addChronicle(world, 'REFERENDUM', pMsg, st.id, { personId: head ? head.id : null, cityId: ` |
| 175 | 28482 | `REFERENDUM` | **Y** | HEAD_OF_STATE -> PARTY_LEADER -> Movement Leader | `addChronicle(world, 'REFERENDUM', vMsg, st.id, { personId: head ? head.id : null, cityId: ` |
| 176 | 28501 | `REFERENDUM` | **Y** | HEAD_OF_STATE -> PARTY_LEADER -> Movement Leader | `addChronicle(world, 'REFERENDUM', rMsg, st.id, { personId: head ? head.id : null, cityId: ` |
| 177 | 28866 | `TERROR` | **Y** | INTERIOR_MINISTER -> INTELLIGENCE_CHIEF -> Movement Leader | `addChronicle(world, 'TERROR', atkMsg, stateId, { personId: victimNpc ? victimNpc.id : (hea` |
| 178 | 28876 | `TERROR` | **Y** | INTERIOR_MINISTER -> INTELLIGENCE_CHIEF -> Movement Leader | `addChronicle(world, 'TERROR', respMsg, stateId, { personId: head ? head.id : null, cityId:` |
| 179 | 28886 | `TERROR` | **N** | INTERIOR_MINISTER -> INTELLIGENCE_CHIEF -> Movement Leader | `addChronicle(world, 'TERROR', claimMsg, stateId, { cityId: targetCity.id, subKind: 'CLAIM'` |
| 180 | 28897 | `TERROR` | **Y** | INTERIOR_MINISTER -> INTELLIGENCE_CHIEF -> Movement Leader | `addChronicle(world, 'TERROR', warnMsg, stateId, { personId: head ? head.id : null, cityId:` |
| 181 | 28959 | `TERROR` | **N** | INTERIOR_MINISTER -> INTELLIGENCE_CHIEF -> Movement Leader | `addChronicle(world, 'TERROR', solMsg, stateId, { secondStateId: friends[0].id, cityId: tar` |
| 182 | 29006 | `TERROR` | **Y** | INTERIOR_MINISTER -> INTELLIGENCE_CHIEF -> Movement Leader | `addChronicle(world, 'TERROR', msg, st.id, { personId: fmOrPm ? fmOrPm.id : null, cityId: c` |
| 183 | 29023 | `TERROR` | **Y** | INTERIOR_MINISTER -> INTELLIGENCE_CHIEF -> Movement Leader | `addChronicle(world, 'TERROR', msg, st.id, { personId: cmd ? cmd.id : null, cityId: city ? ` |
| 184 | 29037 | `TERROR` | **Y** | INTERIOR_MINISTER -> INTELLIGENCE_CHIEF -> Movement Leader | `addChronicle(world, 'TERROR', msg, st.id, { personId: cmd ? cmd.id : null, cityId: city ? ` |
| 185 | 29087 | `TERROR` | **Y** | INTERIOR_MINISTER -> INTELLIGENCE_CHIEF -> Movement Leader | `addChronicle(world, 'TERROR', warnMsg, st.id, { personId: head ? head.id : null, cityId: c` |
| 186 | 29237 | `DYNASTY` | **Y** | House Head NPC -> HEAD_OF_STATE | `addChronicle(world, 'DYNASTY', msg, npc.stateId, { personId: npc.id, cityId: capCity ? cap` |
| 187 | 29332 | `DYNASTY` | **Y** | House Head NPC -> HEAD_OF_STATE | `addChronicle(world, 'DYNASTY', msg, stateId, { personId: heir.id, cityId: capCity ? capCit` |
| 188 | 29409 | `DYNASTY` | **Y** | House Head NPC -> HEAD_OF_STATE | `addChronicle(world, 'DYNASTY', msg, stateId, { personId: kinChosen.id, cityId: capCity ? c` |
| 189 | 29447 | `SEPARATISM` | **Y** | Movement Leader -> INTERIOR_MINISTER -> DEFENSE_MINISTER | `addChronicle(world, 'SEPARATISM', msg, city.stateId, { cityId: city.id, personId: gov ? go` |
| 190 | 29468 | `DYNASTY` | **Y** | House Head NPC -> HEAD_OF_STATE | `addChronicle(` |
| 191 | 32318 | `PARTY` | **Y** | Party Leader (leaderId) -> PARTY_LEADER -> HEAD_OF_STATE | `addChronicle(world, 'PARTY', msg, stateId, {` |
| 192 | 32437 | `PARTY` | **Y** | Party Leader (leaderId) -> PARTY_LEADER -> HEAD_OF_STATE | `addChronicle(world, 'PARTY', msg, st.id, {` |
| 193 | 32529 | `PARTY` | **Y** | Party Leader (leaderId) -> PARTY_LEADER -> HEAD_OF_STATE | `addChronicle(world, 'PARTY', msg, primary.stateId, {` |
| 194 | 32623 | `PARTY` | **Y** | Party Leader (leaderId) -> PARTY_LEADER -> HEAD_OF_STATE | `addChronicle(world, 'PARTY', msg, st.id, {` |
| 195 | 32663 | `PARTY` | **Y** | Party Leader (leaderId) -> PARTY_LEADER -> HEAD_OF_STATE | `addChronicle(world, 'PARTY', msg, party.stateId, {` |
| 196 | 32745 | `PARTY` | **Y** | Party Leader (leaderId) -> PARTY_LEADER -> HEAD_OF_STATE | `addChronicle(world, 'PARTY', msg, party.stateId, {` |
| 197 | 32831 | `PARTY` | **Y** | Party Leader (leaderId) -> PARTY_LEADER -> HEAD_OF_STATE | `addChronicle(world, 'PARTY', msg, party.stateId, {` |
| 198 | 32878 | `PARTY` | **Y** | Party Leader (leaderId) -> PARTY_LEADER -> HEAD_OF_STATE | `addChronicle(world, 'PARTY', msg, party.stateId, {` |
| 199 | 33286 | `COALITION` | **Y** | Coalition Lead Party Leader -> HEAD_OF_STATE | `addChronicle(world, 'COALITION', cohMsg, st.id, {` |
| 200 | 33353 | `COALITION` | **Y** | Coalition Lead Party Leader -> HEAD_OF_STATE | `addChronicle(world, 'COALITION', buildMsg, st.id, {` |
| 201 | 33369 | `NATIONAL_ELECTION` | **Y** | Ruling/Winning Party Leader -> HEAD_OF_STATE | `addChronicle(world, 'NATIONAL_ELECTION', govMsg, st.id, {` |
| 202 | 33544 | `NATIONAL_ELECTION` | **Y** | Ruling/Winning Party Leader -> HEAD_OF_STATE | `addChronicle(world, 'NATIONAL_ELECTION', elMsg, st.id, {` |
| 203 | 33561 | `NATIONAL_ELECTION` | **Y** | Ruling/Winning Party Leader -> HEAD_OF_STATE | `addChronicle(world, 'NATIONAL_ELECTION', presMsg, st.id, {` |
| 204 | 33587 | `PARTY` | **Y** | Party Leader (leaderId) -> PARTY_LEADER -> HEAD_OF_STATE | `addChronicle(world, 'PARTY', dMsg, st.id, { personId: dLdr ? dLdr.id : null, partyId: p.id` |
| 205 | 33611 | `NATIONAL_ELECTION` | **Y** | Ruling/Winning Party Leader -> HEAD_OF_STATE | `addChronicle(world, 'NATIONAL_ELECTION', mktMsg, st.id, {` |
| 206 | 33740 | `COALITION` | **Y** | Coalition Lead Party Leader -> HEAD_OF_STATE | `addChronicle(world, 'COALITION', colMsg, stateId, {` |
| 207 | 33778 | `NATIONAL_ELECTION` | **Y** | Ruling/Winning Party Leader -> HEAD_OF_STATE | `addChronicle(world, 'NATIONAL_ELECTION', snapMsg, stateId, {` |
| 208 | 33827 | `COALITION` | **Y** | Coalition Lead Party Leader -> HEAD_OF_STATE | `addChronicle(world, 'COALITION', msg, st.id, {` |
| 209 | 34057 | `PARTY` | **Y** | Party Leader (leaderId) -> PARTY_LEADER -> HEAD_OF_STATE | `addChronicle(world, 'PARTY', msg, st.id, {` |
| 210 | 34126 | `PARTY` | **Y** | Party Leader (leaderId) -> PARTY_LEADER -> HEAD_OF_STATE | `addChronicle(world, 'PARTY', msg, st.id, { personId: ldr ? ldr.id : null, partyId: p.id, s` |
| 211 | 34262 | `PARTY` | **Y** | Party Leader (leaderId) -> PARTY_LEADER -> HEAD_OF_STATE | `addChronicle(world, 'PARTY', msg, wing.stateId, { personId: ldr ? ldr.id : null, partyId: ` |
| 212 | 34724 | `NATIONAL_ELECTION` | **Y** | Ruling/Winning Party Leader -> HEAD_OF_STATE | `addChronicle(world, 'NATIONAL_ELECTION', msg, opRec.targetStateId, {` |
| 213 | 35488 | `PARTY` | **Y** | Party Leader (leaderId) -> PARTY_LEADER -> HEAD_OF_STATE | `addChronicle(world, 'PARTY', msg, st.id, { personId: ldr ? ldr.id : null, partyId: p.id, s` |
| 214 | 35592 | `NATIONAL_ELECTION` | **Y** | Ruling/Winning Party Leader -> HEAD_OF_STATE | `addChronicle(world, 'NATIONAL_ELECTION', pollMsg, st.id, {` |
| 215 | 35760 | `NATIONAL_ELECTION` | **Y** | Ruling/Winning Party Leader -> HEAD_OF_STATE | `addChronicle(world, 'NATIONAL_ELECTION', swingMsg, st.id, {` |
| 216 | 35789 | `PARTY` | **Y** | Party Leader (leaderId) -> PARTY_LEADER -> HEAD_OF_STATE | `addChronicle(` |
| 217 | 36025 | `PARTY` | **Y** | Party Leader (leaderId) -> PARTY_LEADER -> HEAD_OF_STATE | `addChronicle(` |
| 218 | 36033 | `PARTY` | **Y** | Party Leader (leaderId) -> PARTY_LEADER -> HEAD_OF_STATE | `addChronicle(` |
| 219 | 36471 | `LEGISLATION` | **Y** | PARTY_LEADER -> HEAD_OF_STATE -> OPPOSITION_LEADER | `addChronicle(world, 'LEGISLATION', blockMsg, st.id, {` |
| 220 | 36569 | `PARTY` | **Y** | Party Leader (leaderId) -> PARTY_LEADER -> HEAD_OF_STATE | `addChronicle(world, 'PARTY', wlChron, st.id, {` |
| 221 | 36986 | `formatId` | **Y** | HEAD_OF_STATE -> PRIME_MINISTER -> Relevant Minister/Leader | `const entry = addChronicle(world, formatId, text, st.id, {` |
