  // =========================================================================
  // [PR-401] CANONICAL CALENDAR, UNIFIED ENTITY_REGISTRY & 8-PHASE TICK PIPELINE
  // Zero nested _origStepDay / _origResolveEntity / _origSearchAllEntities wrappers
  // =========================================================================

  function advanceCalendar(world) {
    world.tick = (world.tick || 0) + 1;
    let isYearStart = false;
    if (world.tick === 1) {
      // PR-401: Do not skip 2026-01-01 on the very first tick
      world.dayOfYear = 1;
    } else {
      world.dayOfYear = (world.dayOfYear || 1) + 1;
      if (world.dayOfYear > 365) {
        world.dayOfYear = 1;
        world.year = (world.year || 2026) + 1;
        isYearStart = true;
      }
    }
    const monthLengths = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    let rem = world.dayOfYear;
    let m = 1;
    for (let i = 0; i < 12; i++) {
      if (rem <= monthLengths[i]) {
        m = i + 1;
        break;
      }
      rem -= monthLengths[i];
    }
    world.month = m;
    world.dayOfMonth = rem;
    world.isYearStart = isYearStart;
    world.dateString = `${world.year}-${String(m).padStart(2, '0')}-${String(rem).padStart(2, '0')}`;
    return isYearStart;
  }

  // Unified ENTITY_REGISTRY (Read-Only, Zero ensure*/mutation calls)
  const _baseResolveEntityPR401 = resolveEntity;
  const _baseSearchAllEntitiesPR401 = searchAllEntities;
  const _baseGetEntityBreadcrumbsPR401 = getEntityBreadcrumbs;

  const ENTITY_REGISTRY = {
    navy: {
      resolve(world, id) {
        const nv = world.navies && world.navies[id];
        return nv ? { uri: `navy:${nv.id}`, type: 'navy', id: nv.id, title: `⚓ ${nv.name}`, badge: '⚓ NAVY PAGE (หน้ากองทัพเรือ)', data: nv } : null;
      },
      search(world) {
        return Object.values(world.navies || {}).map((nv) => ({ uri: `navy:${nv.id}`, type: 'Navy (กองทัพเรือ)', title: `⚓ ${nv.name}`, sub: `${nv.fleetName || ''}` }));
      },
      breadcrumbs(world, res) {
        const crumbs = [{ uri: 'world:WORLD', label: '🌍 World' }];
        const st = world.states && world.states[res.data.stateId];
        if (st) crumbs.push({ uri: `state:${st.id}`, label: `${st.flag || '👑'} ${st.shortName}` });
        crumbs.push({ uri: res.uri, label: res.title });
        return crumbs;
      }
    },
    airforce: {
      resolve(world, id) {
        const af = world.airForces && world.airForces[id];
        return af ? { uri: `airforce:${af.id}`, type: 'airforce', id: af.id, title: `✈️ ${af.name}`, badge: '✈️ AIR FORCE PAGE (หน้ากองทัพอากาศ)', data: af } : null;
      },
      search(world) {
        return Object.values(world.airForces || {}).map((af) => ({ uri: `airforce:${af.id}`, type: 'Air Force (กองทัพอากาศ)', title: `✈️ ${af.name}`, sub: `พร้อมรบ ${af.readiness}%` }));
      },
      breadcrumbs(world, res) {
        const crumbs = [{ uri: 'world:WORLD', label: '🌍 World' }];
        const st = world.states && world.states[res.data.stateId];
        if (st) crumbs.push({ uri: `state:${st.id}`, label: `${st.flag || '👑'} ${st.shortName}` });
        crumbs.push({ uri: res.uri, label: res.title });
        return crumbs;
      }
    },
    ship: {
      resolve(world, id) {
        const sh = world.ships && world.ships[id];
        return sh ? { uri: `ship:${sh.id}`, type: 'ship_vessel', id: sh.id, title: `🚢 ${sh.name}`, badge: '🚢 COMMISSIONED SHIP PAGE (หน้าเรือรบรายลำ)', data: sh } : null;
      },
      search(world) {
        return Object.values(world.ships || {}).map((sh) => ({ uri: `ship:${sh.id}`, type: 'Ship (เรือรบรายลำ)', title: `🚢 ${sh.name}`, sub: `${sh.type} • รัฐ ${sh.stateId}` }));
      },
      breadcrumbs(world, res) {
        const crumbs = [{ uri: 'world:WORLD', label: '🌍 World' }];
        const st = world.states && world.states[res.data.stateId];
        if (st) crumbs.push({ uri: `state:${st.id}`, label: `${st.flag || '👑'} ${st.shortName}` });
        if (res.data.navyId && world.navies && world.navies[res.data.navyId]) {
          crumbs.push({ uri: `navy:${res.data.navyId}`, label: `⚓ ${world.navies[res.data.navyId].name}` });
        }
        crumbs.push({ uri: res.uri, label: res.title });
        return crumbs;
      }
    },
    ship_vessel: {
      resolve(world, id) { return ENTITY_REGISTRY.ship.resolve(world, id); },
      breadcrumbs(world, res) { return ENTITY_REGISTRY.ship.breadcrumbs(world, res); }
    },
    battle: {
      resolve(world, id) {
        const bat = world.battles && world.battles[id];
        return bat ? { uri: `battle:${bat.id}`, type: 'battle', id: bat.id, title: `💥 ${bat.name}`, badge: '💥 BATTLE PAGE (หน้าสมรภูมิรบ)', data: bat } : null;
      },
      search(world) {
        return Object.values(world.battles || {}).map((bat) => ({ uri: `battle:${bat.id}`, type: 'Battle (สมรภูมิรบ)', title: `💥 ${bat.name}`, sub: `${bat.attackerStateId} vs ${bat.defenderStateId} (${bat.date})` }));
      },
      breadcrumbs(world, res) {
        const crumbs = [{ uri: 'world:WORLD', label: '🌍 World' }];
        if (res.data.warId) crumbs.push({ uri: `war:${res.data.warId}`, label: `⚔️ สงคราม ${res.data.warId}` });
        crumbs.push({ uri: res.uri, label: res.title });
        return crumbs;
      }
    },
    institute: {
      resolve(world, id) {
        const inst = world.researchInstitutes && world.researchInstitutes[id];
        return inst ? { uri: `institute:${inst.id}`, type: 'institute', id: inst.id, title: `🔬 ${inst.name}`, badge: 'RESEARCH INSTITUTE (สถาบันวิจัยแห่งชาติ)', data: inst } : null;
      },
      search(world) {
        return Object.values(world.researchInstitutes || {}).map((inst) => ({ uri: `institute:${inst.id}`, type: 'Research Institute (สถาบันวิจัย)', title: `🔬 ${inst.name}`, sub: `รัฐ ${inst.stateId} • ${inst.specialty}` }));
      },
      breadcrumbs(world, res) {
        const crumbs = [{ uri: 'world:WORLD', label: '🌍 โลก (World 2026)' }];
        const st = world.states && world.states[res.data.stateId];
        if (st) crumbs.push({ uri: `state:${st.id}`, label: `${st.flag || ''} ${st.shortName}` });
        crumbs.push({ uri: res.uri, label: `🔬 ${res.data.name}` });
        return crumbs;
      }
    },
    technology: {
      resolve(world, id) {
        return TECH_BRANCH_TH[id] ? { uri: `technology:${id}`, type: 'technology', id, title: `💻 สาขาเทคโนโลยี: ${TECH_BRANCH_TH[id]} (${id})`, badge: 'TECHNOLOGY BRANCH (สายการวิจัยเทคโนโลยี)', data: { id, key: id, name: TECH_BRANCH_TH[id] } } : null;
      },
      search() {
        return TECH_BRANCH_KEYS.map((tk) => ({ uri: `technology:${tk}`, type: 'Technology (เทคโนโลยี)', title: `💻 ${TECH_BRANCH_TH[tk]} (${tk})`, sub: 'สายการวิจัยและพัฒนาเทคโนโลยี' }));
      },
      breadcrumbs(world, res) {
        return [{ uri: 'world:WORLD', label: '🌍 โลก (World 2026)' }, { uri: res.uri, label: res.title }];
      }
    },
    intelop: {
      resolve(world, id) {
        const op = (world.intelligenceOps || []).find((x) => x.id === id) || (world.intelligenceOps || [])[0];
        return op ? { uri: `intelop:${op.id}`, type: 'intelop', id: op.id, title: `🕵️ ${op.label} (${op.sponsorStateId} ➔ ${op.targetStateId})`, badge: '🕵️ INTELLIGENCE OPERATION PAGE (หน้าปฏิบัติการข่าวกรอง)', data: op } : null;
      },
      search(world) {
        return (world.intelligenceOps || []).map((op) => ({ uri: `intelop:${op.id}`, type: 'Intelligence Op (ข่าวกรอง)', title: `🕵️ ${op.label} (${op.sponsorStateId} ➔ ${op.targetStateId})`, sub: `${op.consequence || ''}` }));
      }
    },
    front: {
      resolve(world, id) {
        let foundFront = null;
        let parentWar = null;
        (world.wars || []).forEach((w) => {
          (w.fronts || []).forEach((fr) => {
            if (fr.id === id) { foundFront = fr; parentWar = w; }
          });
        });
        return (foundFront && parentWar) ? { uri: `front:${foundFront.id}`, type: 'front', id: foundFront.id, title: `🔥 ${foundFront.name}`, badge: '🔥 WAR FRONT PAGE (หน้าแนวรบยุทธศาสตร์)', data: { front: foundFront, war: parentWar } } : null;
      },
      search(world) {
        const out = [];
        (world.wars || []).forEach((w) => {
          (w.fronts || []).forEach((fr) => {
            out.push({ uri: `front:${fr.id}`, type: 'War Front (แนวรบ)', title: `🔥 ${fr.name}`, sub: `${w.name} • พื้นที่ควบคุม ${fr.controlPct}%` });
          });
        });
        return out;
      }
    },
    powernet: {
      resolve(world, id) {
        const st = world.states && world.states[id];
        if (!st) return null;
        const net = st._cachedPowerNetwork || (world.powerNetworks && world.powerNetworks[id]) || analyzeStatePowerNetwork(world, id);
        return { uri: `powernet:${id}`, type: 'powernet', id, title: `🕸️ เครือข่ายอำนาจแห่งชาติ: ${st.name}`, badge: '🕸️ POWER NETWORK GRAPH PAGE (หน้าโครงข่ายอำนาจ)', data: net };
      },
      search(world) {
        const out = [];
        Object.values(world.states || {}).forEach((s) => {
          out.push({ uri: `powernet:${s.id}`, type: 'Power Network (โครงข่ายอำนาจ)', title: `🕸️ เครือข่ายอำนาจรัฐ ${s.name}`, sub: 'Kingmaker, Rivals & Institutional Control' });
          (s.factions || []).forEach((f) => {
            out.push({ uri: `faction:${f.name}`, type: 'Political Faction (กลุ่มการเมือง)', title: `⚖️ ${f.name} (${s.shortName})`, sub: `Power ${f.power || f.influence}% • แนวคิด ${f.ideology || f.type}` });
          });
        });
        return out;
      }
    },
    alliance: {
      resolve(world, id) {
        const al = (world.alliances || []).find((a) => a.id === id || a.shortCode === id) || (world.alliances || [])[0];
        return al ? { uri: `alliance:${al.id}`, type: 'alliance', id: al.id, title: `🤝 ${al.name}`, badge: '🤝 ALLIANCE & COALITION PAGE (หน้ากลุ่มพันธมิตรและแนวร่วมต่อต้าน)', data: al } : null;
      },
      search(world) {
        return (world.alliances || []).map((al) => ({ uri: `alliance:${al.id}`, type: 'Alliance (กลุ่มพันธมิตร)', title: `🤝 ${al.name}`, sub: `${al.type} • สมาชิก ${(al.members || []).length} รัฐ` }));
      }
    },
    theater: {
      resolve(world, id) {
        const tc = (world.theaterCommands || {})[id] || Object.values(world.theaterCommands || {})[0];
        return tc ? { uri: `theater:${tc.id}`, type: 'theater', id: tc.id, title: `🎖️ ${tc.name}`, badge: '🎖️ MULTINATIONAL COALITION THEATER COMMAND (กองบัญชาการกองกำลังผสมพหุชาติ)', data: tc } : null;
      },
      search(world) {
        return Object.values(world.theaterCommands || {}).map((tc) => ({ uri: `theater:${tc.id}`, type: 'Theater Command (กองกำลังผสม)', title: `🎖️ ${tc.name}`, sub: `ผบ.สูงสุด: ${tc.supremeCommanderName}` }));
      }
    },
    centralbank: {
      resolve(world, id) {
        const st = world.states && world.states[id];
        if (!st || !st.centralBank) return null;
        return { uri: `centralbank:${id}`, type: 'centralbank', id, title: `🏦 ${st.centralBank.bankName}`, badge: '🏦 CENTRAL BANK & CURRENCY WARFARE PAGE (หน้าธนาคารกลางและค่าเงิน)', data: { state: st, centralBank: st.centralBank, sovereignDebt: st.sovereignDebt } };
      },
      search(world) {
        const out = [];
        Object.values(world.states || {}).forEach((st) => {
          if (st.centralBank) {
            out.push({ uri: `centralbank:${st.id}`, type: 'Central Bank (ธนาคารกลาง)', title: `🏦 ${st.centralBank.bankName}`, sub: `${st.centralBank.currencyCode} • ดอกเบี้ย ${st.centralBank.interestRatePct}% • ทุนสำรอง $${st.centralBank.fxReservesB}B` });
          }
        });
        return out;
      }
    },
    chronreport: {
      resolve(world, id) {
        const rep = getChronicleDeepReportV220(world, id);
        return rep ? { uri: `chronreport:${rep.id}`, type: 'chronreport', id: rep.id, title: `📖 ${rep.headline}`, badge: `📖 DEEP CHRONICLE & BATTLE REPORT DOSSIER (${rep.classification})`, data: rep } : null;
      }
    },
    chronicle_report: {
      resolve(world, id) { return ENTITY_REGISTRY.chronreport.resolve(world, id); }
    },
    summit: {
      resolve(world, id) {
        if (!world.summitV230) return null;
        const talk = (world.summitV230.talks || []).find((t) => t.id === id) || (world.summitV230.archive || []).find((t) => t.id === id);
        return talk ? { uri: `summit:${talk.id}`, type: 'summit', id: talk.id, title: `🕊️ โต๊ะซัมมิต ${talk.id} (${talk.partyA}–${talk.partyB})`, badge: `SUMMIT (${talk.stage})`, data: talk } : null;
      },
      search(world) {
        return ((world.summitV230 && world.summitV230.talks) || []).map((t) => ({ uri: `summit:${t.id}`, type: 'Summit (การประชุมสุดยอด)', title: `🕊️ ${t.id} (${t.partyA}–${t.partyB})`, sub: `${t.stage || ''}` }));
      }
    },
    treaty: {
      resolve(world, id) {
        if (!world.summitV230) return null;
        const tr = (world.summitV230.treaties || []).find((t) => t.id === id);
        return tr ? { uri: `treaty:${tr.id}`, type: 'treaty', id: tr.id, title: `📜 สนธิสัญญา ${tr.titleTh || tr.id}`, badge: `TREATY (${tr.status})`, data: tr } : null;
      },
      search(world) {
        return ((world.summitV230 && world.summitV230.treaties) || []).map((tr) => ({ uri: `treaty:${tr.id}`, type: 'Treaty (สนธิสัญญา)', title: `📜 ${tr.titleTh || tr.id}`, sub: `${tr.status || ''}` }));
      }
    },
    party: {
      resolve(world, id) {
        const p = world.partyV260 && (world.partyV260.parties[id] || (world.partyV260.archive || []).find((a) => a.id === id));
        return p ? { uri: `party:${p.id}`, type: 'party', id: p.id, title: `🏛️ ${p.name} (${p.nameEn})`, badge: `PARTY (${p.status})`, data: p } : null;
      },
      search(world) {
        return Object.values((world.partyV260 && world.partyV260.parties) || {}).map((p) => ({ uri: `party:${p.id}`, type: 'Political Party (พรรคการเมือง)', title: `🏛️ ${p.name}`, sub: `รัฐ ${p.stateId} • ${p.ideology || p.status}` }));
      }
    },
    house: {
      resolve(world, id) {
        const h = world.kinV250 && world.kinV250.houses && world.kinV250.houses[id];
        return h ? { uri: `house:${h.id}`, type: 'house', id: h.id, title: `👑 ตระกูล ${h.name}`, badge: `HOUSE (${h.tier || 'NOBLE'})`, data: h } : null;
      },
      search(world) {
        return Object.values((world.kinV250 && world.kinV250.houses) || {}).slice(0, 120).map((h) => ({ uri: `house:${h.id}`, type: 'House (ตระกูลการเมือง)', title: `👑 ${h.name}`, sub: `รัฐ ${h.stateId}` }));
      }
    },
    disaster: {
      resolve(world, id) {
        const d = world.disasterV240 && ((world.disasterV240.active || []).find((x) => x.id === id) || (world.disasterV240.archive || []).find((x) => x.id === id));
        return d ? { uri: `disaster:${d.id}`, type: 'disaster', id: d.id, title: `🌪️ ${d.name || d.typeId}`, badge: `DISASTER (${d.typeId})`, data: d } : null;
      },
      search(world) {
        return ((world.disasterV240 && world.disasterV240.active) || []).map((d) => ({ uri: `disaster:${d.id}`, type: 'Disaster (ภัยพิบัติ)', title: `🌪️ ${d.name || d.typeId}`, sub: `รัฐ ${d.stateId || ''}` }));
      }
    }
  };

  resolveEntity = function resolveEntityUnified(world, rawUri) {
    if (!world || !rawUri) return _baseResolveEntityPR401(world, rawUri);
    let type = '';
    let id = String(rawUri).trim();
    if (id.includes(':')) {
      const idx = id.indexOf(':');
      type = id.slice(0, idx).toLowerCase();
      id = id.slice(idx + 1);
    } else {
      if (world.ships && world.ships[id]) type = 'ship';
      else if (world.battles && world.battles[id]) type = 'battle';
    }
    if (type === 'state' && id === 'EU' && !world.states.EU) {
      return _baseResolveEntityPR401(world, 'state:DE');
    }
    const entry = ENTITY_REGISTRY[type];
    if (entry && typeof entry.resolve === 'function') {
      const resolved = entry.resolve(world, id);
      if (resolved) return resolved;
    }
    return _baseResolveEntityPR401(world, rawUri);
  };

  getEntityBreadcrumbs = function getEntityBreadcrumbsUnified(world, rawUri) {
    const res = resolveEntity(world, rawUri);
    if (res && ENTITY_REGISTRY[res.type] && typeof ENTITY_REGISTRY[res.type].breadcrumbs === 'function') {
      return ENTITY_REGISTRY[res.type].breadcrumbs(world, res);
    }
    return _baseGetEntityBreadcrumbsPR401(world, rawUri);
  };

  searchAllEntities = function searchAllEntitiesUnified(world, query, limit = 30) {
    const base = _baseSearchAllEntitiesPR401(world, query, 250);
    const q = (query || '').trim().toLowerCase();
    const extra = [];
    const seen = new Set(base.map((b) => b.uri));
    Object.values(ENTITY_REGISTRY).forEach((entry) => {
      if (typeof entry.search !== 'function') return;
      const items = entry.search(world) || [];
      for (let i = 0; i < items.length; i++) {
        const it = items[i];
        if (!it || seen.has(it.uri)) continue;
        if (!q || (it.title || '').toLowerCase().includes(q) || (it.sub || '').toLowerCase().includes(q) || (it.type || '').toLowerCase().includes(q) || (it.uri || '').toLowerCase().includes(q)) {
          seen.add(it.uri);
          extra.push(it);
        }
      }
    });
    return [...base, ...extra].slice(0, limit);
  };

  // [PR-402] Unified 3-Stage Idempotent migrateWorld (Replaces 11 _origMigrateWorld wrappers)
  migrateWorld = function migrateWorldUnified(world) {
    if (!world || typeof world !== 'object') return world;
    // Stage 1: Always sanitize & rebind non-serialized aliases
    sanitizeWorldSchema(world);
    rebindWorldAliases(world);
    const needsMigration = (
      (world.schemaVersion || 0) < CURRENT_SCHEMA_VERSION ||
      !world._v160 || !world._v170 || !world._v200 || !world._v210 ||
      !world._v220 || !world._v230 || !world._v240 || !world._v250 ||
      !world._v260 || !world._v270 || !world._v271 || !world._v310
    );
    if (needsMigration) {
      // Stage 2: Forward-only subsystem migration for legacy/pre-v3 saves
      if (!world._v160) migrateWorldBaseV160(world);
      if (!world._v170) ensureWorldSystemsV170(world);
      if (!world._v200) ensureWorldSystemsV200(world);
      if (!world._v210) ensureWorldSystemsV210(world);
      if (!world._v220) ensureChronicleV220(world);
      if (!world._v230) ensureWorldSystemsV230(world);
      if (!world._v240) ensureWorldSystemsV240(world);
      if (!world._v250) ensureWorldSystemsV250(world);
      if (!world._v260) ensureWorldSystemsV260(world);
      if (!world._v270) ensureWorldSystemsV270(world);
      if (!world._v271) ensureWorldSystemsV271(world);
      if (!world._v310) ensureWorldHumanCoreV310(world);
      hydrateAllWorldSubsystems(world);
      rebindWorldAliases(world);
      validateAndHealWorld(world);
      world.schemaVersion = CURRENT_SCHEMA_VERSION;
    }
    isolateTransientCaches(world);
    world.version = VERSION;
    return world;
  };

  // Single Explicit 8-Phase Deterministic Tick Pipeline (Replaces all 16 _origStepDay wrappers)
  stepDay = function stepDayUnified(world, rngInstance = null) {
    if (!world || !world.states) return world;
    const t0 = typeof performance !== 'undefined' ? performance.now() : Date.now();

    // PHASE 0: Forward Migration & Reentrancy Guard
    ensureTrackers(world);
    if (!world._v310 || !world._v271 || !world._v270 || !world._v260 || !world._v250 || !world._v240 || !world._v230 || !world._v220 || !world._v210 || !world._v200 || !world._v170 || !world._v160) {
      migrateWorld(world);
    }
    if (world.aiSandbox === undefined) world.aiSandbox = true;
    world.autonomousSandbox = !!world.aiSandbox;
    world._stepDayDepth = (world._stepDayDepth || 0) + 1;
    world._inTick160 = true;

    try {
      // PHASE 1: Canonical Calendar & Annual Rollover
      const isYearStart = advanceCalendar(world);
      const t = world.tick;
      const seedBase = Number.isFinite(world.seed) ? world.seed : 2026;
      const mkRng = (prime) => rngInstance || new SeededRNG(((seedBase + t * prime) >>> 0));

      const rngBase = mkRng(7919);
      const rngV100 = mkRng(9973);
      const rngV110 = mkRng(6151);
      const rngV120 = mkRng(4099);
      const rngV140 = mkRng(8191);
      const rngV160 = mkRng(6271);
      const rngV170 = mkRng(4999);
      const rngV200 = mkRng(13001);
      const rngV210 = mkRng(8837);
      const rngV220 = mkRng(9421);
      const rngV230 = mkRng(21107);
      const rngV240 = mkRng(104729);
      const rngV250 = mkRng(1299709);
      const rngV260 = mkRng(15485863);
      const rngV270 = mkRng(179424673);
      const rngV271 = mkRng(193877);

      // PHASE 2: Economy, Supply Chains, Sovereign Debt & Finance
      // (PR-401 Causal Fix: V2.4 disaster bondYieldPct decay runs BEFORE V2.1 Global Finance cycle)
      if (t % 30 === 14) {
        Object.values(world.states).forEach((st) => {
          if (st && st._disasterBondYieldAddV240 > 0 && st.sovereignDebt) {
            const dec = Math.min(0.05, st._disasterBondYieldAddV240);
            st._disasterBondYieldAddV240 = +(st._disasterBondYieldAddV240 - dec).toFixed(2);
            st.sovereignDebt.bondYieldPct = +(Math.max(1.0, (st.sovereignDebt.bondYieldPct || 3.5) - dec)).toFixed(2);
          }
        });
        runGlobalFinanceAndCurrencyCycleV210(world, rngV210);
      }
      if (t % 30 === 0) {
        Object.values(world.states).forEach((st) => {
          if (!st || st.isExiled) return;
          const gdp = Math.max(5, finiteNum(st.gdpB, 50));
          const taxRate = clamp(finiteNum(st.taxRate, 0.22), 0.10, 0.45);
          const monthlyTaxB = gdp * taxRate * 0.025;
          const ba = st.budgetAllocation || { military: 0.25, infrastructure: 0.25, education: 0.25, logistics: 0.25 };
          const activeWars = getWarsOf(world, st.id).length;
          const warSpendMult = 1 + activeWars * 0.22;
          const opExpB = gdp * (0.0042 + finiteNum(ba.military, 0.25) * 0.003 * warSpendMult + (finiteNum(ba.infrastructure, 0.25) + finiteNum(ba.education, 0.25) + finiteNum(ba.logistics, 0.25)) * 0.0014);
          const debtSvcMoB = finiteNum(st.sovereignDebt?.annualDebtServiceB, 0) / 12;
          const netFiscalB = monthlyTaxB - opExpB - debtSvcMoB;
          const curTreas = finiteNum(st.treasuryB, 0);
          if (curTreas + netFiscalB >= 0) {
            st.treasuryB = rnd1(curTreas + netFiscalB);
            if (st.treasuryB > gdp * 0.18 && st.sovereignDebt && finiteNum(st.sovereignDebt.totalDebtB, 0) > gdp * 0.25) {
              const paydown = Math.min((st.treasuryB - gdp * 0.15) * 0.15, st.sovereignDebt.totalDebtB * 0.01);
              if (paydown > 0.05) {
                st.treasuryB = rnd1(st.treasuryB - paydown);
                st.sovereignDebt.totalDebtB = rnd1(Math.max(0, st.sovereignDebt.totalDebtB - paydown));
              }
            }
          } else {
            const shortfall = -(curTreas + netFiscalB);
            st.treasuryB = 0;
            if (st.sovereignDebt) {
              st.sovereignDebt.totalDebtB = rnd1(finiteNum(st.sovereignDebt.totalDebtB, 0) + shortfall);
              st.sovereignDebt.bondYieldPct = +(clamp(finiteNum(st.sovereignDebt.bondYieldPct, 3.5) + clamp(shortfall / Math.max(10, gdp) * 1.8, 0.02, 0.35), 1.0, 48.0)).toFixed(2);
            }
          }
        });
        Object.values(world.camps).forEach((camp) => {
          camp.supplies.rations = Math.max(0, finiteNum(camp.supplies.rations, 0) - Math.round(camp.troops / 250));
          const dailyNeed = Math.max(30, sumCategory(camp.equipment, 'tanks') * 0.8 + camp.troops / 400);
          camp.daysOfSupply = Math.max(1, Math.round((finiteNum(camp.supplies.fuel, 0) + finiteNum(camp.supplies.ammo, 0)) / (dailyNeed * 2)));
          if (camp.daysOfSupply < 16 && world.states[camp.stateId]) {
            world.states[camp.stateId].logisticsDirty = true;
          }
        });
      }
      if (t % 30 === 5) {
        runReparationsAndTribute(world);
        runEconomyCycle(world);
        runRnDCycle(world);
      }
      if (t % 30 === 12) runEconomicSupplyNetworkCycle(world, rngV170);
      if (t % 5 === 1) runTradeWarLightCycleV230(world, rngV230);
      if (t % 30 === 11) runTradeWarMonthlyCycleV230(world, rngV230);
      if (t % 7 === 2) runWeeklyEntrepreneurEvalV270(world, rngV270);
      if (t % 30 === 25) computeWorldNeedsV270(world);
      if (t % 30 === 27) runMonthlyEntrepreneurAndLifecycleV270(world, rngV270);
      if (t % 30 === 26 && typeof runInfluenceWebCycleV270 === 'function') {
        runInfluenceWebCycleV270(world, rngV270, { quarterly: (t % 90 === 56) });
      }

      // PHASE 3: Politics, Parties, Legislation, NPCs & Society
      const wIdx = ensureWorldIndex(world);
      const b30 = wIdx.npcMod30[t % 30];
      const b5 = wIdx.npcMod5[t % 5];
      const b3 = wIdx.npcMod3[t % 3];
      for (let i = 0; i < b30.length; i++) {
        const npc = world.npcs[b30[i]];
        if (npc && npc.alive && !npc.retired && t >= npc.cooldownUntilTick) evaluateNPCUnifiedMind(world, npc, rngBase);
      }
      for (let i = 0; i < b5.length; i++) {
        const npc = world.npcs[b5[i]];
        if (npc && npc.alive && !npc.retired && t >= npc.cooldownUntilTick) evaluateNPCUnifiedMind(world, npc, rngBase);
      }
      for (let i = 0; i < b3.length; i++) {
        const npc = world.npcs[b3[i]];
        if (npc && npc.alive && !npc.retired && t >= npc.cooldownUntilTick) evaluateNPCUnifiedMind(world, npc, rngBase);
      }
      // PR-403 + Wave 1: Staggered Full-Population Psychology (Tier 3-4 every 15d, Tier 2 every 15d, Tier 0-1 every 30d)
      const t3List = wIdx.aliveTier3Npcs;
      const tMod15 = t % 15;
      for (let i = tMod15; i < t3List.length; i += 15) {
        const npc = world.npcs[t3List[i]];
        if (!npc || !npc.alive || npc.retired || npc.tier < 3) continue;
        if (!npc.mind || npc.mind.v !== HUMAN_CORE_VERSION_V310) ensureHumanCoreV310(world, npc, rngV100);
        const st = world.states[npc.stateId];
        if (!st) continue;
        updateNpcAffectAndDrivesV310(world, npc);
        if (npc.satisfaction <= 24 && rngV100.chance(0.06)) {
          if (npc.track === 'military' && npc.authority >= 68 && npc.personality.ambition >= 75) {
            triggerMilitaryCoup(world, npc);
          } else if (npc.positionId === 'CITY_GOVERNOR' && npc.personality.ambition >= 78) {
            triggerNPCFoundNewState(world, npc);
          } else if (npc.personality.aggression >= 72) {
            triggerArmedRebellion(world, npc);
          }
        }
      }
      // Tier 2 staggered psychology (1/15th per tick via b5 when tMod15 < 5)
      if (tMod15 < 5) {
        for (let i = 0; i < b5.length; i++) {
          const npc = world.npcs[b5[i]];
          if (!npc || !npc.alive || npc.retired) continue;
          if (!npc.mind || npc.mind.v !== HUMAN_CORE_VERSION_V310) ensureHumanCoreV310(world, npc, rngV100);
          if (world.states[npc.stateId]) updateNpcAffectAndDrivesV310(world, npc);
        }
      }
      // Tier 0-1 staggered psychology (1/30th per tick via b30)
      for (let i = 0; i < b30.length; i++) {
        const npc = world.npcs[b30[i]];
        if (!npc || !npc.alive || npc.retired) continue;
        if (!npc.mind || npc.mind.v !== HUMAN_CORE_VERSION_V310) ensureHumanCoreV310(world, npc, rngV100);
        if (world.states[npc.stateId]) updateNpcAffectAndDrivesV310(world, npc);
      }
      if (t % 60 === 0) ensureDynastyTracking(world);
      if (t % 20 === 0) {
        Object.values(world.states).forEach((st) => {
          ensureStateStrategicResources(world, st);
          const sr = st.strategicResources;
          if ((st.taxRate >= 0.29 || sr.foodGrain < 40) && st.approval > 45 && rngV110.chance(0.25)) {
            st.approval = Math.max(30, +(st.approval - 5).toFixed(1));
            st.stability = Math.max(35, +(st.stability - 4).toFixed(1));
            addChronicle(
              world,
              'UNREST',
              `📢🏛️ [การชุมนุมประท้วงและวิกฤตศรัทธา] ประชาชนและกลุ่มการเมืองใน ${st.name} ชุมนุมคัดค้านภาระภาษีที่สูงถึง ${Math.round(st.taxRate * 100)}% และค่าครองชีพ ส่งผลให้ความนิยมรัฐบาลลดลงเหลือ ${st.approval}%`,
              st.id
            );
          }
        });
      }
      if (t % 45 === 0) {
        Object.values(world.states).forEach((st) => {
          ensureStateParliamentAndStrategicStatus(world, st);
          const inWar = world.wars.some((w) => w.attackerId === st.id || w.defenderId === st.id);
          st.nuclear.defcon = inWar ? (st.nuclear.warheads > 0 ? 2 : 3) : 5;
          if ((st.approval < 58 || st.taxRate >= 0.28) && rngV120.chance(0.3)) {
            holdParliamentSession(world, st.id);
          }
        });
      }
      if (t % 30 === 5) {
        runRandomEvents(world, rngV160);
        runRebelGarbageCollection(world);
      }
      if (t % 30 === 20) runCoupWatch(world, rngV160);
      if (t % 20 === 9) runCityGovernanceCycle(world, rngV170);
      if (t % 30 === 18) runInternalPoliticsAndFactionsCycle(world, rngV170);
      if (t % 45 === 25) runDynamicEventsCycleV170(world, rngV170);
      if (t % 10 === 4) {
        const stateIds = Object.keys(world.states);
        const startIdx = (Math.floor(t / 10) * 4) % Math.max(1, stateIds.length);
        for (let k = 0; k < 4; k++) {
          const st = world.states[stateIds[(startIdx + k) % stateIds.length]];
          if (!st || st.isExiled) continue;
          const roleNids = [
            st.positions?.HEAD_OF_STATE,
            st.positions?.SUPREME_COMMANDER,
            st.positions?.INTELLIGENCE_CHIEF,
            st.positions?.FOREIGN_MINISTER,
            st.positions?.OPPOSITION_LEADER
          ];
          const seenRole = new Set();
          for (let ri = 0; ri < roleNids.length; ri++) {
            const nid = roleNids[ri];
            if (!nid || seenRole.has(nid)) continue;
            seenRole.add(nid);
            const npc = world.npcs[nid];
            if (npc && npc.alive && !npc.retired) {
              npc._powerDirty = true;
              evaluateNPCDecision20(world, npc, rngV200);
            }
          }
        }
      }
      if (t % 25 === 11) {
        const liveStates = Object.values(world.states).filter((s) => !s.isExiled);
        liveStates.forEach((st) => {
          if (!st.politicalSubsystems) ensurePoliticalSimulationV200(world, st);
          const pp = st.politicalPressures || {};
          st.governmentStability = st.stability;
          st.publicApproval = st.approval;
          st.economicPressure = rnd1((st.economicPressure || 22) * 0.6 + (pp.economicPressure || 22) * 0.4 + (st.warExhaustion || 0) * 0.25);
          st.oppositionPressure = rnd1((st.oppositionPressure || 30) * 0.6 + (pp.oppositionStrength || 30) * 0.4);
          st.militaryLoyalty = clamp(Math.round(100 - (pp.militaryInfluence || 35) * 0.45 - (st.warExhaustion || 0) * 0.25), 18, 98);
          st.coalitionStability = st.democracyState ? st.democracyState.coalitionStability : clamp(st.stability + 2, 8, 98);
          st.legitimacy = clamp(rnd1((st.approval * 0.45) + (st.stability * 0.45) - (st.warExhaustion || 0) * 0.2 + 12), 10, 99);
          st.bureaucraticCompliance = clamp(rnd1((st.stability * 0.65) + 32 - Math.max(0, (pp.economicPressure || 30) - 55) * 0.35), 15, 99);
          st.eliteSupport = pp.eliteSupport ?? st.eliteSupport ?? 65;
        });
        const stressed = liveStates.filter((s) => s.stability < 62 || s.economicPressure > 48 || s.oppositionPressure > 52 || (s.warExhaustion || 0) > 35 || (s.sovereignDebt?.debtToGdpPct || 0) > 100);
        const crisisPool = stressed.length > 0 ? stressed : liveStates;
        const batchCount = Math.min(6, crisisPool.length);
        const offset = ((Math.floor(t / 25) * 6) % Math.max(1, crisisPool.length));
        for (let ci = 0; ci < batchCount; ci++) {
          const targetSt = crisisPool[(offset + ci) % crisisPool.length];
          if (targetSt) evaluatePoliticalCrisesV200(world, targetSt, rngV200);
        }
      }
      if (t % 40 === 21) runRegionalPoliticsAndGubernatorialCycleV210(world, rngV210);
      if (t % 15 === 6) runMigrationCycleV230(world, rngV230);
      if (t % 30 === 24) runMigrationPolicyReviewV230(world, rngV230);
      if (t % 12 === 7) runLegislationAndPolicyCycleV230(world, rngV230);
      if (t % 2 === 0 && world.disasterV240 && world.disasterV240.active.length > 0) stepDisastersLifecycleV240(world, rngV240);
      if (t % 5 === 0 && world.disasterV240 && world.disasterV240.active.some((d) => d.typeId === 'EPIDEMIC')) stepEpidemicsV240(world, rngV240);
      if (t % 7 === 3) runScandalCycleV240(world, rngV240);
      if (t % 11 === 5) runDefectionCycleV240(world, rngV240);
      if (t % 13 === 8) runAssassinationCycleV240(world, rngV240);
      if (t % 5 === 2 && world.kinV250 && world.kinV250.crises && world.kinV250.crises.length > 0) stepSuccessionCrisesV250(world, rngV250);
      if (t % 3 === 0 && world.undergroundV250 && world.undergroundV250.hostageCrises && world.undergroundV250.hostageCrises.length > 0) stepHostageCrisesV250(world, rngV250);
      if (t % 7 === 6) runReferendumCycleV250(world, rngV250);
      if (t % 9 === 7) runTerrorCycleV250(world, rngV250);
      if (t % 15 === 10) runMovementCycleV250(world, rngV250);
      if (t % 30 === 17) {
        runMonthlyFeudCycleV250(world, rngV250);
        runMonthlySecurityPostureCycleV250(world, rngV250);
      }
      if (t % 7 === 1) runPartyWeeklyCycleV260(world, rngV260);
      if (t % 30 === 8) runInfluenceWebRefreshCycleV260(world, rngV260, { scheduled: true });
      if (t % 30 === 23) runPartyMonthlyCycleV260(world, rngV260);
      if (t % 90 === 28) runQuarterlyMidLifeSwitchReviewV270(world, rngV270);
      if (isYearStart) { runAnnualGenerationalAndCareerCycle(world, rngBase); world._idxDirtyTick = t; }

      // PHASE 4: Diplomacy, Covert Intel, Alliances & Coalition Theater Commands
      // (PR-401 Causal Fix: Coalition Theater Commands run BEFORE Phase 5 Warfare!)
      if (world.summitV230 && world.summitV230.talks && world.summitV230.talks.length > 0) {
        stepActiveSummitsV230(world, rngV230);
      }
      if (t % 10 === 2) runSummitCycleV230(world, rngV230);
      if (t % 20 === 7) runStateVisitCycleV230(world, rngV230);
      if (t % 30 === 11) runTreatyMonthlyCycleV230(world, rngV230);
      if (t % 30 === 5) {
        runExileCycle(world, rngV160);
        runDiplomacyDrift(world, rngV160);
      }
      const aiIds = getShuffledIds(world.states, seedBase, Math.floor(t / 60), 'ai_stagger');
      for (let i = 0; i < aiIds.length; i++) {
        const st = world.states[aiIds[i]];
        if (!st) continue;
        if ((t + i * 3) % 60 !== 0) continue;
        runAutonomousStateAI(st, world);
      }
      if (t % 35 === 19) {
        const liveStates = Object.values(world.states).filter((s) => !s.isExiled);
        const actor = rngV200.pick(liveStates);
        if (actor && (actor.rivalries || []).length > 0 && actor.treasuryB > 40) {
          const targetId = rngV200.pick(actor.rivalries);
          if (world.states[targetId] && !world.states[targetId].isExiled) {
            const opPool = ['spy_network', 'informants', 'political_contacts', 'industrial_espionage', 'influence_operation'];
            executeCovertIntelOp(world, actor.id, targetId, rngV200.pick(opPool));
          }
        }
        (world.wars || []).forEach((w) => {
          ensureWarMultiFrontsV200(world, w);
          const defAllies = alliesOf(world, w.defenderId);
          defAllies.forEach((alId) => {
            const evalRes = evaluateAllyIntervention(world, alId, w.defenderId, w.attackerId, w);
            w.allyEvaluations = w.allyEvaluations || {};
            w.allyEvaluations[alId] = evalRes;
          });
        });
      }
      if (t % 28 === 9) runLivingAlliancesAndResistanceCycleV210(world, rngV210);
      if (t % 6 === 0 && world.wars && world.wars.length > 0) ensureCoalitionTheaterCommandsV210(world);
      runAutonomousFullAgencyCycleV271(world, rngV271);

      // PHASE 5: Warfare, Naval Blockades, Sorties, Campaigns & Logistics
      Object.values(world.carriers).forEach((csg) => {
        if (csg.targetX !== undefined && csg.targetY !== undefined) {
          const dx = csg.targetX - csg.x;
          const dy = csg.targetY - csg.y;
          const dist = Math.hypot(dx, dy);
          if (dist > 2) {
            const step = Math.min(dist, 14);
            csg.x = Math.round(csg.x + (dx / dist) * step);
            csg.y = Math.round(csg.y + (dy / dist) * step);
            csg.supplies.fleetFuel = Math.max(0, finiteNum(csg.supplies.fleetFuel, 0) - 6);
          }
        }
        const dailyBurn = Math.max(25, getCarrierAircraftTotal(csg) * 1.4);
        csg.daysOfSupply = Math.max(1, Math.round((csg.supplies.aviationFuel + csg.supplies.airOrdnance) / (dailyBurn * 2)));
      });
      updateActiveConvoys(world);
      for (let i = world.sorties.length - 1; i >= 0; i--) {
        world.sorties[i].ttl -= 1;
        if (world.sorties[i].ttl <= 0) world.sorties.splice(i, 1);
      }
      Object.values(world.states).forEach((st) => {
        if (st.logisticsDirty && (t <= 3 || t - (st._lastLogisticsEvalTick || -99) >= 40)) {
          const logChief = st.positions.LOGISTICS_CHIEF ? world.npcs[st.positions.LOGISTICS_CHIEF] : null;
          const defMin = st.positions.DEFENSE_MINISTER ? world.npcs[st.positions.DEFENSE_MINISTER] : null;
          const actor = logChief || defMin;
          if (actor && actor.alive) {
            runLogisticsCognitionForState(world, st, actor, rngBase);
          }
        }
      });
      if (t % 3 === 0 && world.wars.length > 0) {
        world.wars.forEach((w) => ensureWarMultiFronts(world, w));
      }
      if (t % 20 === 0) {
        const hasAnyWar = world.wars && world.wars.length > 0;
        const carrierList = hasAnyWar ? Object.values(world.carriers || {}) : [];
        const coastalSet = wIdx.coastalStatesSet;
        Object.values(world.states).forEach((st) => {
          ensureStateStrategicResources(world, st);
          const sr = st.strategicResources;
          const hasCoastalPort = hasAnyWar && coastalSet.has(st.id);
          const enemyCarriers = hasCoastalPort ? carrierList.filter((csg) => {
            if (csg.stateId === st.id) return false;
            const rel = st.relations[csg.stateId]?.status;
            if (rel !== 'War') return false;
            const dist = Math.hypot(csg.x - st.mapCenter.x, csg.y - st.mapCenter.y);
            return dist <= csg.combatRadius * 1.35;
          }) : [];
          if (enemyCarriers.length > 0) {
            const blockader = enemyCarriers[0];
            sr.blockadedBy = blockader.stateId;
            sr.oil = Math.max(15, sr.oil - 4);
            sr.semiconductors = Math.max(15, sr.semiconductors - 5);
            st.gdpB = Math.max(5, +(st.gdpB * 0.992).toFixed(1));
            if (t % 60 === 0) {
              addChronicle(
                world,
                'CARRIER_OPS',
                `⚓🚫 [การปิดล้อมทางทะเล Naval Blockade] กองเรือบรรทุกเครื่องบิน ${blockader.name} (${blockader.stateId}) ปิดล้อมเส้นทางเดินเรือของ ${st.name} ทำให้การนำเข้าชิปเซมิคอนดักเตอร์และน้ำมันลดลง!`,
                st.id
              );
            }
          } else {
            sr.blockadedBy = null;
            const tradePartnersCount = (st.tradePartners || []).length;
            const oilCap = clamp(Math.round(35 + tradePartnersCount * 6 + ((st.resources?.oil || 30) * 0.45)), 30, 98);
            const semiCap = clamp(Math.round(25 + (st.techLevel || 60) * 0.55 + tradePartnersCount * 4), 25, 98);
            if (sr.oil < oilCap) sr.oil = Math.min(oilCap, rnd1(sr.oil + 1.5));
            if (sr.semiconductors < semiCap) sr.semiconductors = Math.min(semiCap, rnd1(sr.semiconductors + 1.2));
          }
          if (
            st.treasuryB >= 380 &&
            !sr.blockadedBy &&
            t - (sr.lastArmsDealTick || -50) >= 60 &&
            !isMajorArmsExporter(st) &&
            rngV110.chance(0.32)
          ) {
            executeInternationalArmsDeal(world, st.id);
          }
        });
      }
      if (t % 6 === 0 && world.wars && world.wars.length > 0) runSmartWarAI(world, rngV140);
      runOccupationTick(world, rngV160);
      runWarExhaustionTick(world);
      updateFieldArmiesDaily(world);
      if (t % 3 === 0) ensureFieldArmiesForWars(world);
      if (t % 5 === 0) runNativeUnrestTick(world);
      if (t % 6 === 3) runCounterOffensives(world, rngV160);
      if (t % 3 === 1) evaluateWarCapitulations(world, rngV160);
      if (t % 6 === 0) runCarrierPatrols(world, rngV160);
      if (t % 6 === 2 && world.wars && world.wars.length > 0) {
        world.wars.forEach((w) => ensureWarEscalationAndObjectives(world, w));
      }
      if (t % 15 === 3) runMilitaryReadinessAndBaseLogisticsCycle(world, rngV170);

      // PHASE 6: Reporting, Emergent Stories, Era & Annual Digest
      if (t % 9 === 4) runRichMultiFormatReportingCycleV220(world, rngV220);
      if (t % 45 === 29) {
        runNaturalAntiSnowballCycle(world, rngV200);
        enrichCompaniesConnectionV200(world);
        detectEmergentStories(world);
        world._reportsCache = null;
      }
      if (t % 30 === 5) updateEra(world);
      if (isYearStart) generateAnnualDigest(world);

      // PHASE 7: End-of-Tick Maintenance & Self-Healing
      WorldEventBus.emit(world, 'tick.completed', { tick: t, year: world.year, isYearStart }, { priority: SIGNAL_PRIORITY.P5_CHRONICLE_TELEMETRY });
      WorldEventBus.drain(world);
      if (t % 15 === 7) syncCityIndex(world);
      if (t % 45 === 25) compressWorldHistoryAndChronicle(world);
      if (t % 60 === 40) validateAndHealWorld(world, rngV170);
    } finally {
      world._stepDayDepth = Math.max(0, (world._stepDayDepth || 1) - 1);
      world._inTick160 = world._stepDayDepth > 0;
      const t1 = typeof performance !== 'undefined' ? performance.now() : Date.now();
      if (world.metrics && Array.isArray(world.metrics.tickTimesMs)) {
        world.metrics.tickTimesMs.push(+(t1 - t0).toFixed(3));
        if (world.metrics.tickTimesMs.length > 200) world.metrics.tickTimesMs.shift();
      }
    }
    return world;
  };

  _exportedEngineObjV250 = {
    addChronicle,
    runInfluenceWebCycleV270,
    runAutonomousFullAgencyCycleV271,
    ACTOR_ROLE_MAP_V270,
    NEEDS_CATALOGUE_V270,
    SECTOR_NEED_MAP_V270,
    NEEDS_CHRONICLE_TEMPLATES_V270,
    COMPANY_PREFIXES_BY_NEED_V270,
    COMPANY_NOUNS_BY_NEED_V270,
    BUSINESS_FOUNDING_TEMPLATES_V270,
    BUSINESS_LIFECYCLE_TEMPLATES_V270,
    LIFE_PATHS_V270,
    LIFE_PATH_LABELS_TH_V270,
    MIDLIFE_SWITCH_KINDS_V270,
    MIDLIFE_SWITCH_LABELS_TH_V270,
    LIFEPATH_CHRONICLE_TEMPLATES_V270,
    POLITICS_LADDER_STAGES_V270,
    POLITICS_STAGE_LABELS_TH_V270,
    WEB_LINKS_V270,
    decideV270,
    resolveActorForChronicleV270,
    recordActionLedgerEntryV270,
    getActionExplainV270,
    mapSectorToNeedIdV270,
    computeStateNeedsV270,
    computeWorldNeedsV270,
    getTopNeedsV270,
    generateCompanyNameV270,
    entrepreneurScoreV270,
    computeOpportunityScoreV270,
    findBestEntrepreneurOpportunityV270,
    ensureEntrepreneurStateV270,
    foundCompanyV270,
    ensureCompanyCeoAliveV270,
    triggerCompanyIpoV270,
    mergeCompaniesV270,
    bankruptCompanyV270,
    nationalizeCompanyV270,
    relocateCompanyV270,
    runWeeklyEntrepreneurEvalV270,
    runMonthlyEntrepreneurAndLifecycleV270,
    ensureLifePathStateV270,
    spawnYouthRecordV270,
    computeLifePathScoresV270,
    enrollNpcInPartyPoliticsV270,
    decideLifePathV270,
    convertYouthToNpcV270,
    stepPoliticsCareerLadderV270,
    executeMidLifeSwitchV270,
    runQuarterlyMidLifeSwitchReviewV270,
    runAnnualLifePathAndYouthCycleV270,
    applyLinkNeedsFounderOpportunityV270,
    applyLinkNeedsCareerWeightsV270,
    applyLinkCompanyUnmetCoverageV270,
    applyLinkFounderPartyDonationV270,
    applyLinkLawPolicyTailwindV270,
    applyLinkScandalFounderConflictV270,
    applyLinkSanctionWarDisasterNeedsV270,
    applyLinkCentralBankStartupDampingV270,
    applyLinkPoliticsPathPartyCandidacyV270,
    applyLinkMilitaryPathBackerPoolV270,
    applyLinkDynastyYouthShareInheritanceV270,
    applyLinkRivalExecutivePoachingV270,
    ensureWorldSystemsV270,
    pickContextualLawForStateV230,
    PARTY_ARCHETYPES_V260,
    SINGLE_ISSUE_SUBTYPES_V260,
    CURATED_PARTY_NAMES_BY_REGION_V260,
    PARTY_PREFIXES_BY_ARCHETYPE_V260,
    PARTY_REGIONAL_NOUNS_V260,
    PARTY_GLOSS_MAP_V260,
    PARTY_COLLISION_SUFFIXES_V260,
    PARTY_SLOGANS_BY_ARCHETYPE_V260,
    PARTY_FOUNDING_TEMPLATES_V260,
    PARTY_EVENT_TEMPLATES_V260,
    NATIONAL_ELECTION_TEMPLATES_V260,
    COALITION_TEMPLATES_V260,
    NPC_IDEOLOGY_AXES_MAP_V260,
    WEB_LINKS_V260,
    LAW_AXIS_PROFILE_V260,
    LAW_WINNERS_LOSERS_V260,
    getActivePartiesOfStateV260,
    generatePartyNameV260,
    getNpcIdeologyAxesV260,
    computeNpcPartyCompatibilityV260,
    computePartyArchetypeDistanceV260,
    computeDefaultPartySystemForStateV260,
    computePartyAllianceStancesV260,
    buildPartyObjectV260,
    addPartyHistoryV260,
    allocateSeatsFromVotesV260,
    syncLegacyParliamentV260,
    syncLegacyPoliticsV260,
    mapLegacyFactionToArchetypeV260,
    recomputePartyFundingV260,
    ensurePartiesV260,
    foundPartyV260,
    splitPartyV260,
    mergePartiesV260,
    banPartyV260,
    unbanPartyV260,
    startLeadershipContestV260,
    resolveLeadershipContestV260,
    rebrandPartyV260,
    computePartyEconomicFitV260,
    computePartyEventBonusesV260,
    computePartyTargetPopularityV260,
    computePartyRawSupportForElectionV260,
    computeSoftmaxVotesV260,
    formGovernmentV260,
    runNationalElectionV260,
    runNoConfidenceV260,
    runFloorCrossingForStateV260,
    computeGoverningAxesAndPlatformV260,
    applyRulingPartyPolicyEffectsForStateV260,
    applyLinkPartyHouseV260,
    applyLinkPartyMovementReferendumV260,
    applyLinkPartyUndergroundTerrorV260,
    applyLinkPartyBusinessFinanceV260,
    applyLinkPartyMilitaryV260,
    applyLinkPartyAllianceV260,
    applyLinkPartyForeignRelationsV260,
    applyLinkPartyNpcCareersV260,
    applyLinkPartyScandalsCourtsV260,
    applyLinkPartyCrisesMacroV260,
    applyLinkPartyCitiesGovernorsV260,
    interfereInElectionV260,
    exposeElectionInterferenceV260,
    applyLinkPartyForeignInterferenceV260,
    applyLinkPartySummitsTreatiesV260,
    applyLinkPartyDynasticSuccessionV260,
    getInfluenceEdgesV260,
    getInfluenceSummaryV260,
    explainInfluenceV260,
    computeBillSupportV260,
    runPartyWeeklyCycleV260,
    runPartyMonthlyCycleV260,
    runInfluenceWebRefreshCycleV260,
    assignHeirPartyInheritanceV260,
    getAntiImmigrationPartyForStateV260,
    ensureWorldSystemsV260,
    SUCCESSION_RULES_V250,
    SUCCESSION_RULE_LABELS_TH_V250,
    DYNASTY_BIRTH_TEMPLATES_V250,
    DYNASTY_COMING_OF_AGE_TEMPLATES_V250,
    DYNASTY_DOMESTIC_MARRIAGE_TEMPLATES_V250,
    DYNASTY_ROYAL_WEDDING_TEMPLATES_V250,
    DYNASTY_FUNERAL_TEMPLATES_V250,
    DYNASTY_HOUSE_FALL_TEMPLATES_V250,
    DYNASTY_HOUSE_RISE_TEMPLATES_V250,
    DYNASTY_SUCCESSION_SMOOTH_TEMPLATES_V250,
    DYNASTY_NEPOTISM_TEMPLATES_V250,
    DYNASTY_CRISIS_DISPUTE_TEMPLATES_V250,
    DYNASTY_CRISIS_COUNCIL_TEMPLATES_V250,
    DYNASTY_CRISIS_RESOLVED_TEMPLATES_V250,
    DYNASTY_WAR_OF_SUCCESSION_TEMPLATES_V250,
    DYNASTY_FEUD_START_TEMPLATES_V250,
    DYNASTY_FEUD_ESCALATION_TEMPLATES_V250,
    DYNASTY_REVENGE_TEMPLATES_V250,
    DYNASTY_RECONCILIATION_TEMPLATES_V250,
    ensureKinV250,
    buildKinGraphV250,
    syncDynastiesWithKinV250,
    computeOrderedSuccessionHeirsV250,
    openSuccessionCrisisV250,
    stepSuccessionCrisesV250,
    executeMarriageBetweenNpcsV250,
    runAnnualKinCycleV250,
    runAnnualGenerationalAndCareerCycle,
    triggerBloodFeudV250,
    runMonthlyFeudCycleV250,
    getKinOfV250,
    arrangeMarriageV250,
    getLineOfSuccessionV250,
    getHouseSummaryV250,
    MOVEMENT_IDEOLOGIES_V250,
    MOVEMENT_NAME_TEMPLATES_V250,
    SEPARATISM_FOUNDED_TEMPLATES_V250,
    SEPARATISM_PHASE_UP_TEMPLATES_V250,
    SEPARATISM_GOV_RESPONSE_TEMPLATES_V250,
    SEPARATISM_MARTYR_TEMPLATES_V250,
    SEPARATISM_LEADER_CAPTURED_TEMPLATES_V250,
    SEPARATISM_LEADER_KILLED_TEMPLATES_V250,
    SEPARATISM_SPLIT_TEMPLATES_V250,
    SEPARATISM_AUTONOMY_DEAL_TEMPLATES_V250,
    SEPARATISM_INDEPENDENCE_TEMPLATES_V250,
    SEPARATISM_SPONSOR_EXPOSED_TEMPLATES_V250,
    REFERENDUM_TYPES_V250,
    REFERENDUM_TYPE_LABELS_TH_V250,
    REFERENDUM_CALLED_TEMPLATES_V250,
    REFERENDUM_CAMPAIGN_POLL_TEMPLATES_V250,
    REFERENDUM_VOTE_DAY_TEMPLATES_V250,
    REFERENDUM_RESULT_TEMPLATES_V250,
    REFERENDUM_AFTERMATH_TEMPLATES_V250,
    ensureUndergroundV250,
    computeDefaultTerrorThreatV250,
    getClusterGdpSharePctV250,
    buildConnectedClusterV250,
    computeMovementPhaseV250,
    computeMovementDeltaStrengthV250,
    chooseGovernmentResponseV250,
    spawnMovementV250,
    setMovementResponseV250,
    recordThirdStateRecognitionsV250,
    executeClusterIndependenceV250,
    stepMovementNegotiationOrSplitV250,
    runMovementMonthV250,
    runMovementCycleV250,
    initialYesPctV250,
    computeReferendumTurnoutV250,
    callReferendumV250,
    applyReferendumAftermathV250,
    stepActiveReferendumsV250,
    runReferendumCycleV250,
    TERROR_KINDS_V250,
    TERROR_ATTACK_TEMPLATES_V250,
    TERROR_RESPONSE_TEMPLATES_V250,
    TERROR_CLAIM_TEMPLATES_V250,
    TERROR_SOLIDARITY_TEMPLATES_V250,
    TERROR_HOSTAGE_NEGOTIATION_TEMPLATES_V250,
    TERROR_HOSTAGE_STORM_SUCCESS_TEMPLATES_V250,
    TERROR_HOSTAGE_STORM_FAIL_TEMPLATES_V250,
    TERROR_SECURITY_STATE_WARNING_TEMPLATES_V250,
    rollTerrorPerpetratorV250,
    spawnTerrorAttackV250,
    stepHostageCrisesV250,
    runMonthlySecurityPostureCycleV250,
    runTerrorCycleV250,
    ensureWorldSystemsV250,
    DISASTER_SEVERITY_LABELS_TH_V240,
    DISASTER_PHASE_DURATIONS_V240,
    DISASTER_TYPES_V240,
    DISASTER_IMPACT_TEMPLATES_V240,
    DISASTER_RESCUE_TEMPLATES_V240,
    DISASTER_GOV_RESPONSE_TEMPLATES_V240,
    DISASTER_INTL_AID_TEMPLATES_V240,
    DISASTER_AID_REFUSED_TEMPLATES_V240,
    DISASTER_DIPLOMACY_TEMPLATES_V240,
    DISASTER_RELIEF_RECOVERY_TEMPLATES_V240,
    DISASTER_RECONSTRUCTION_COMPLETE_TEMPLATES_V240,
    DISASTER_ANNIVERSARY_TEMPLATES_V240,
    EPIDEMIC_PHASE_TEMPLATES_V240,
    ensureDisastersV240,
    getRegionalDisasterLabelV240,
    pickSeverityV240,
    pickCitiesForDisasterV240,
    responseScoreV240,
    getResponseLabelV240,
    spawnDisasterV240,
    evaluateDisasterGovResponseV240,
    evaluateDisasterInternationalAidV240,
    stepDisastersLifecycleV240,
    stepEpidemicsV240,
    getDisasterSummaryV240,
    SCANDAL_STAGE_DURATIONS_V240,
    SCANDAL_TYPES_V240,
    SCANDAL_LEAK_TEMPLATES_V240,
    SCANDAL_MEDIA_STORM_TEMPLATES_V240,
    SCANDAL_INVESTIGATION_PROGRESS_TEMPLATES_V240,
    SCANDAL_COVER_UP_ATTEMPT_TEMPLATES_V240,
    SCANDAL_COVER_UP_EXPOSED_TEMPLATES_V240,
    SCANDAL_HEARING_TEMPLATES_V240,
    SCANDAL_VERDICT_TEMPLATES_V240,
    SCANDAL_AFTERMATH_TEMPLATES_V240,
    ensureScandalsV240,
    spawnScandalV240,
    rollCoverUpV240,
    rollVerdictV240,
    applyScandalVerdictAndFalloutV240,
    runScandalCycleV240,
    DEFECTION_MOTIVES_V240,
    DEFECTION_TEMPLATES_V240,
    DEFECTION_EXTRADITION_TEMPLATES_V240,
    DEFECTION_DEBRIEF_TEMPLATES_V240,
    ASSASSINATION_PLOT_LEAKED_TEMPLATES_V240,
    ASSASSINATION_SUCCESS_TEMPLATES_V240,
    ASSASSINATION_SURVIVED_TEMPLATES_V240,
    ASSASSINATION_ATTRIBUTION_TEMPLATES_V240,
    ASSASSINATION_RETALIATION_TEMPLATES_V240,
    ASSASSINATION_PURGE_TEMPLATES_V240,
    ensureDefectionsAndPlotsV240,
    defectionRiskV240,
    pickDefectionHostV240,
    startDefectionV240,
    runDefectionCycleV240,
    computeAssassinationSuccessPV240,
    rollAssassinationAttributionV240,
    startAssassinationPlotV240,
    resolveAssassinationV240,
    runAssassinationCycleV240,
    ensureWorldSystemsV240,
    runRandomEvents,
    SUMMIT_TYPES_V230,
    SUMMIT_STAGE_DURATIONS_V230,
    CLAUSE_TYPES_V230,
    TRADE_LADDER_V230,
    TRADE_SECTORS_V230,
    LEVEL_DAMAGE_V230,
    CREDIT_RATINGS_ORDER_V230,
    ANTI_IMMIGRATION_PARTIES_V230,
    REGIME_POWER_RULES_V230,
    LAW_CATALOGUE_V230,
    EXECUTIVE_POLICY_CATALOGUE_V230,
    ensureSummitV230,
    pickNegotiatorsV230,
    pickHostV230,
    sanctionPainV230,
    pressureV230,
    temperamentV230,
    willingnessV230,
    clauseCostV230,
    formatClauseValueTextV230,
    startSummitV230,
    stepActiveSummitsV230,
    runSummitCycleV230,
    transferCityV230,
    applyTreatyEffectsV230,
    runTreatyMonthlyCycleV230,
    runStateVisitCycleV230,
    ensureTradeWarV230,
    getTradeExposureV230,
    imposeTradeMeasureV230,
    liftMeasuresBetweenV230,
    runTradeWarLightCycleV230,
    runTradeWarMonthlyCycleV230,
    ensureRefugeeV230,
    setMigrationPolicyV230,
    getRefugeeSummaryV230,
    accelerateReturnsV230,
    onDisasterV230,
    runMigrationCycleV230,
    runMigrationPolicyReviewV230,
    ensureLegislationAndPolicyV230,
    proposeLegislationBillV230,
    enactLegislationBillV230,
    executeLoserRetaliationV230,
    issueExecutivePolicyV230,
    triggerRegimeChangeStruggleV230,
    runLegislationAndPolicyCycleV230,
    getLegislationGlobalSummaryV230,
    ensureWorldSystemsV230,
    recomputeCreditRatingV210,
    endWarPeace,
    CHRONICLE_REPORT_FORMATS_V220,
    CATEGORY_META_V220,
    enrichChronicleEventV220,
    buildCombatDeepBreakdownV220,
    getChronicleDeepReportV220,
    generateSpecialChronicleReportV220,
    runRichMultiFormatReportingCycleV220,
    ensureChronicleV220,
    ISO_TO_STATE_V210,
    NEW_STATES_V210,
    CITY_REASSIGNMENTS_V210,
    NEW_CITIES_V210,
    NEW_CAMPS_V210,
    MAP_TH_CITY_V210,
    MAP_TH_CAMP_V210,
    WATCHLIST_REPORT_GROUPS_V210,
    classifyChronicleEventGroupV210,
    filterChronicleByReportTypesV210,
    ALLIANCE_CATEGORIES_V210,
    CURRENCY_PROFILES_V210,
    REGIONAL_POLICY_FOCUSES_V210,
    THEATER_DOCTRINES_V210,
    dissolveUnifiedEUIntoMultiEuropeV210,
    ensureGlobalFinanceAndCurrencyV210,
    setCentralBankPolicyV210,
    executeCurrencyWarfareOpV210,
    runGlobalFinanceAndCurrencyCycleV210,
    ensureRegionalParliamentsAndGovernorsV210,
    holdGubernatorialElectionV210,
    launchGovernorNationalBidV210,
    setRegionalAutonomyPolicyV210,
    runRegionalPoliticsAndGubernatorialCycleV210,
    ensureCoalitionTheaterCommandsV210,
    createOrUpdateCoalitionTheaterCommandV210,
    appointSupremeTheaterCommanderV210,
    setCoalitionTheaterDoctrineV210,
    dispatchCoalitionExpeditionaryForceV210,
    ensureLivingAlliancesAndResistanceV210,
    calculateStateThreatPerceptionsV210,
    evaluateStateAllianceCalculusV210,
    evaluateStateAllianceMembershipV210,
    triggerAllianceMemberExitOrJoinV210,
    formTargetedResistanceCoalitionV210,
    executeAllianceConcreteAidV210,
    runLivingAlliancesAndResistanceCycleV210,
    ensureWorldSystemsV210,
    FORMAL_POSITION_MAP_V200,
    RELATIONSHIP_TYPES_V200,
    POLITICAL_CRISIS_TYPES_V200,
    WAR_OBJECTIVES_V200,
    DIPLOMATIC_LEVELS_V200,
    DIPLOMATIC_ACTIONS_V200,
    COVERT_ACTION_SPECS_V200,
    MILITARY_INTEL_SPECS_V200,
    ensureWorldSystemsV200,
    ensureNPCPowerModelV200,
    recalculateNPCPowerModel,
    analyzeStatePowerNetwork,
    recordGeneralVictoryEmergence,
    addOrUpdateNPCRelationship,
    recordNPCMemory20,
    getNonOmniscientAssessment,
    handleNPCSuccession,
    evaluateNPCDecision20,
    ensurePoliticalSimulationV200,
    executeAuthoritarianAction,
    evaluatePoliticalCrisesV200,
    executeForeignPoliticalInfluence,
    ensureMilitaryWarfareV200,
    recalculateUnitCombatPowerV200,
    ensureWarMultiFrontsV200,
    executeMilitaryIntelOp,
    ensureDiplomacyAndIntelV200,
    getOrInitSpyNetwork,
    evaluateAllyIntervention,
    executeDiplomaticAction20,
    executeCovertIntelOp,
    enrichCompaniesConnectionV200,
    runNaturalAntiSnowballCycle,
    recordStoryHighlight,
    detectEmergentStories,
    generateWorldReportsV200,
    inspectEntityWhyV200,
    applyPlayerEditCascade,
    runScenarioTestV200,
    NEW_STATES_V170,
    NEW_CITIES_V170,
    NEW_CAMPS_V170,
    NEW_COMPANIES_V170,
    MAP_TH_CITY_V170,
    MAP_TH_CAMP_V170,
    WAR_ESCALATION_LEVELS,
    WAR_OBJECTIVE_TYPES,
    ensureWorldSystemsV170,
    ensureStateDeepProfileV170,
    ensureCityDeepProfileV170,
    ensureCampDeepProfileV170,
    ensureNPCDeepProfileV170,
    selectBestCandidateForRole,
    handleNPCDeath,
    retireNPC,
    promoteNPC,
    fillInstitutionalVacancies,
    executeLogisticsInterdiction,
    launchSatelliteMission,
    launchSatelliteConstellation: launchSatelliteMission,
    ensureWarEscalationAndObjectives,
    compressWorldHistoryAndChronicle,
    executeInformationCampaign,
    validateAndHealWorld,
    getDevDiagnostics,
    GRACE_TICKS_REBELLION,
    TECH_BRANCH_KEYS,
    TECH_BRANCH_TH,
    OCCUPATION_POLICY_TH,
    DOMESTIC_MODEL_POOL,
    ensureWorldSystemsV160,
    ensureCityOccupationFields,
    syncCityIndex,
    captureCity,
    liberateCity,
    setOccupationPolicy,
    resolveCityRiot,
    runOccupationTick,
    handleTotalConquest,
    restoreExiledState,
    createPoliticalExile,
    restorePoliticalExile,
    evaluateWarCapitulations,
    runReparationsAndTribute,
    runExileCycle,
    applyReparationsPeace,
    applyVassalization,
    getWarsOf,
    absorbRebelState,
    cleanupDuplicateRebelStates,
    findExistingRebelAt,
    runAutonomousStateAI,
    orderRnDSurge,
    spendResearchPoints,
    designDomesticModel,
    techMultiplier,
    migrateWorld,
    getWorldSystemsSummary,
    toggleAutonomousSandbox,
    generateAnnualDigest,
    ensureFieldArmiesForWars,
    pickWarTargetCity,
    aiDeclareWar,
    warDesire,
    shortNameTh,
    cityNameTh,
    VERSION,
    MILITARY_DOCTRINES_BY_STATE,
    getMilitaryDoctrineForState,
    ensureDeepMilitaryGraphV150,
    ensureWarCampaignsAndBattles,
    executeTacticalBattle,
    runSmartWarAI,
    isEntityTracked,
    toggleTrackEntityUri,
    getTrackedChronicleEvents,
    STRATEGIC_CHOKEPOINTS,
    ensureWorldEntityGraph,
    findEquipmentSpec,
    resolveEntity,
    getEntityBreadcrumbs,
    searchAllEntities,
    INITIAL_NUCLEAR_WARHEADS,
    ensureStateParliamentAndStrategicStatus,
    holdParliamentSession,
    executeStateUnification,
    advanceNuclearProgram,
    executeCyberWarfareOp,
    STRATEGIC_RESOURCE_PROFILES,
    ARMS_EXPORT_PACKAGES,
    hydrateAllWorldSubsystems,
    Mind,
    HUMAN_CORE_VERSION_V310,
    MIND_TRAIT_KEYS_V310,
    MIND_VALUE_KEYS_V310,
    MIND_DRIVE_KEYS_V310,
    MIND_IDEOLOGY6_KEYS_V310,
    MIND_RED_LINES_V310,
    MIND_IDENTITIES_V310,
    MIND_QUIRKS_V310,
    MIND_FORMATIVE_EVENTS_V310,
    MIND_MEMORY_TYPES_V310,
    MIND_PRESETS_V310,
    MIND_CAPS_V310,
    ensureHumanCoreV310,
    ensureWorldHumanCoreV310,
    deriveMindFacetsV310,
    syncLegacyNpcFieldsV310,
    computeEchoChamberPctV310,
    normalizeMindValuesV310,
    addMindMemoryV310,
    updateMindRelationV310,
    updateNpcAffectAndDrivesV310,
    evaluateOptionsV310,
    evaluateStateCouncilV310,
    observeOutcomeV310,
    considerMindV310,
    applyMindPresetV310,
    injectMindAffectV310,
    clearMindIntegrityScarV310,
    deriveDomainRng,
    getShuffledIds,
    isMajorArmsExporter,
    buildDynamicArmsPackage,
    ensureStateStrategicResources,
    ensureDynastyTracking,
    executeInternationalArmsDeal,
    executeProxyWarOperation,
    EXTRA_STATES_V110,
    EXTRA_CITIES_V110,
    ensureNPCHumanPsychology,
    generateHumanThoughtText,
    createCustomCity,
    triggerNPCFoundNewState,
    triggerMilitaryCoup,
    triggerArmedRebellion,
    calculateStateCombatPotential,
    ensureWarMultiFronts,
    injectWhatIfBudgetWindfall,
    injectWhatIfCarrierForSmallState,
    BASELINE_VERSION,
    NAME_POOLS,
    ACADEMIES_BY_REGION,
    FACTIONS,
    EQUIPMENT_CATALOG,
    POSITION_MATRIX,
    POLICIES,
    ALLIANCE_TYPES,
    ARCHETYPES,
    SeededRNG,
    createInitialWorld,
    createEmptyEquipmentBag,
    sumCategory,
    getCarrierAircraftTotal,
    getTotalSupplyScore,
    getStateSummaryMetrics,
    evaluateNPCOfficeAmbitions,
    generateContextualNPC,
    stepDay,
    advanceCalendar,
    ENTITY_REGISTRY,
    CURRENT_SCHEMA_VERSION,
    getRuntime,
    isolateTransientCaches,
    serializeWorldV3,
    deserializeWorldV3,
    ensureWorldIndex,
    WorldEventBus,
    createWorldEventBus,
    SIGNAL_PRIORITY,
    launchCarrierSortie,
    runLogisticsCognitionForState,
    injectMegaStockpileIntoNode,
    setDiplomaticStatus,
    sanitizeEditNumber,
    assignNPCPositionSafe,
    serializeWorldForSave,
    runBenchmarkSuite
  };
