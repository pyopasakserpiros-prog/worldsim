  // =========================================================================
  // PATCH v2.7.0: ACTORS, NEEDS, ENTREPRENEURS & LIFE PATHS (Q1–Q5)
  // =========================================================================

  // Register V2.7.0 Chronicle Categories & Report Formats
  if (typeof CATEGORY_META_V220 === 'object' && CATEGORY_META_V220) {
    CATEGORY_META_V220.NEEDS = { icon: '📉', label: 'ความต้องการเชิงยุทธศาสตร์', color: '#38bdf8', group: 'FINANCE_ECONOMY' };
    CATEGORY_META_V220.BUSINESS_LIFE = { icon: '🏭', label: 'ผู้ประกอบการและวงจรธุรกิจ', color: '#f59e0b', group: 'FINANCE_ECONOMY' };
    CATEGORY_META_V220.LIFEPATH = { icon: '🌱', label: 'เส้นทางชีวิตและคนรุ่นใหม่', color: '#34d399', group: 'DOMESTIC_POLITICS' };
    CATEGORY_META_V220.NEEDS_ASSESSMENT = { icon: '📊', label: 'รายงานประเมินความขาดแคลนแห่งชาติ', color: '#0ea5e9', group: 'FINANCE_ECONOMY' };
    CATEGORY_META_V220.FOUNDER_SPOTLIGHT = { icon: '🚀', label: 'สกู๊ปพิเศษผู้ประกอบการและทุนใหม่', color: '#eab308', group: 'FINANCE_ECONOMY' };
    CATEGORY_META_V220.GENERATION_REPORT = { icon: '🎓', label: 'รายงานคนรุ่นใหม่และสายอาชีพ', color: '#10b981', group: 'DOMESTIC_POLITICS' };
  }

  if (typeof WATCHLIST_REPORT_GROUPS_V210 === 'object' && WATCHLIST_REPORT_GROUPS_V210) {
    const _addCatToWatchGroupV270 = (grpKey, catKey) => {
      // Remove from any other group first so each category belongs to exactly 1 group
      Object.keys(WATCHLIST_REPORT_GROUPS_V210).forEach((gk) => {
        const g = WATCHLIST_REPORT_GROUPS_V210[gk];
        if (g && Array.isArray(g.categories)) {
          const idx = g.categories.indexOf(catKey);
          if (idx !== -1 && (g.id || gk) !== grpKey) g.categories.splice(idx, 1);
        }
      });
      const target = Array.isArray(WATCHLIST_REPORT_GROUPS_V210) ? WATCHLIST_REPORT_GROUPS_V210.find((g) => g && g.id === grpKey) : WATCHLIST_REPORT_GROUPS_V210[grpKey];
      if (target && Array.isArray(target.categories) && !target.categories.includes(catKey)) {
        target.categories.push(catKey);
      }
    };
    _addCatToWatchGroupV270('FINANCE_ECONOMY', 'NEEDS');
    _addCatToWatchGroupV270('FINANCE_ECONOMY', 'BUSINESS_LIFE');
    _addCatToWatchGroupV270('DOMESTIC_POLITICS', 'LIFEPATH');
    _addCatToWatchGroupV270('FINANCE_ECONOMY', 'NEEDS_ASSESSMENT');
    _addCatToWatchGroupV270('FINANCE_ECONOMY', 'FOUNDER_SPOTLIGHT');
    _addCatToWatchGroupV270('DOMESTIC_POLITICS', 'GENERATION_REPORT');
  }

  if (typeof CHRONICLE_REPORT_FORMATS_V220 === 'object' && CHRONICLE_REPORT_FORMATS_V220) {
    CHRONICLE_REPORT_FORMATS_V220.NEEDS_ASSESSMENT = {
      id: 'NEEDS_ASSESSMENT',
      icon: '📊',
      nameTh: 'รายงานประเมินความต้องการเชิงยุทธศาสตร์ (National Needs Assessment)',
      badgeColor: '#0ea5e9',
      category: 'NEEDS_ASSESSMENT',
      styleDesc: 'วิเคราะห์ช่องว่างอุปทาน 16 ด้าน แรงกดดันระดับมหภาค และโอกาสการลงทุนภาคเอกชน'
    };
    CHRONICLE_REPORT_FORMATS_V220.FOUNDER_SPOTLIGHT = {
      id: 'FOUNDER_SPOTLIGHT',
      icon: '🚀',
      nameTh: 'สกู๊ปเจาะลึกผู้ก่อตั้งและอาณาจักรธุรกิจใหม่ (Founder & Venture Spotlight)',
      badgeColor: '#f59e0b',
      category: 'FOUNDER_SPOTLIGHT',
      styleDesc: 'เจาะลึกประวัติผู้ก่อตั้ง โครงสร้างผู้ถือหุ้น แหล่งเงินทุน และสายสัมพันธ์การเมือง'
    };
    CHRONICLE_REPORT_FORMATS_V220.GENERATION_REPORT = {
      id: 'GENERATION_REPORT',
      icon: '🎓',
      nameTh: 'รายงานคลื่นคนรุ่นใหม่และการเปลี่ยนสายอาชีพ (Next-Gen & Life-Path Brief)',
      badgeColor: '#10b981',
      category: 'GENERATION_REPORT',
      styleDesc: 'ติดตามการตัดสินใจเลือกเส้นทางชีวิตของทายาทตระกูลดังและบุคลากรดาวรุ่ง'
    };
  }

  // -------------------------------------------------------------------------
  // Q1: ACTOR ROLE MAP & UNIVERSAL ACTOR ATTRIBUTION LEDGER
  // -------------------------------------------------------------------------
  const ACTOR_ROLE_MAP_V270 = {
    WAR: ['HEAD_OF_STATE', 'DEFENSE_MINISTER', 'SUPREME_COMMANDER', 'PRIME_MINISTER'],
    BATTLE: ['SUPREME_COMMANDER', 'ARMY_COMMANDER', 'DEFENSE_MINISTER', 'HEAD_OF_STATE'],
    CARRIER_OPS: ['NAVY_COMMANDER', 'SUPREME_COMMANDER', 'DEFENSE_MINISTER'],
    THEATER_COMMAND: ['SUPREME_COMMANDER', 'DEFENSE_MINISTER', 'HEAD_OF_STATE'],
    WAR_DISPATCH: ['SUPREME_COMMANDER', 'DEFENSE_MINISTER', 'HEAD_OF_STATE'],
    BATTLE_AAR: ['SUPREME_COMMANDER', 'ARMY_COMMANDER', 'DEFENSE_MINISTER'],
    MILITARY: ['DEFENSE_MINISTER', 'SUPREME_COMMANDER', 'HEAD_OF_STATE'],
    OCCUPATION: ['INTERIOR_MINISTER', 'DEFENSE_MINISTER', 'CITY_GOVERNOR', 'HEAD_OF_STATE'],
    DIPLOMACY: ['FOREIGN_MINISTER', 'HEAD_OF_STATE', 'PRIME_MINISTER'],
    DIPLOMATIC_CABLE: ['FOREIGN_MINISTER', 'HEAD_OF_STATE', 'INTELLIGENCE_CHIEF'],
    ALLIANCE: ['FOREIGN_MINISTER', 'HEAD_OF_STATE', 'DEFENSE_MINISTER'],
    RESISTANCE_COALITION: ['HEAD_OF_STATE', 'FOREIGN_MINISTER', 'DEFENSE_MINISTER'],
    PROXY_WAR: ['INTELLIGENCE_CHIEF', 'DEFENSE_MINISTER', 'FOREIGN_MINISTER', 'HEAD_OF_STATE'],
    ARMS_TRADE: ['DEFENSE_MINISTER', 'FOREIGN_MINISTER', 'INDUSTRY_MINISTER', 'HEAD_OF_STATE'],
    POLITICAL: ['HEAD_OF_STATE', 'PRIME_MINISTER', 'PARTY_LEADER', 'OPPOSITION_LEADER'],
    CABINET_MINUTES: ['HEAD_OF_STATE', 'PRIME_MINISTER', 'FINANCE_MINISTER'],
    PARLIAMENT: ['PARTY_LEADER', 'OPPOSITION_LEADER', 'HEAD_OF_STATE', 'PRIME_MINISTER'],
    COUP: ['SUPREME_COMMANDER', 'DEFENSE_MINISTER', 'ARMY_COMMANDER'],
    REBELLION: ['INTERIOR_MINISTER', 'DEFENSE_MINISTER', 'HEAD_OF_STATE'],
    UNREST: ['INTERIOR_MINISTER', 'CITY_GOVERNOR', 'HEAD_OF_STATE'],
    REGIONAL_ELECTION: ['CITY_GOVERNOR', 'PARTY_LEADER', 'INTERIOR_MINISTER'],
    METROPOLIS_PULSE: ['CITY_GOVERNOR', 'INTERIOR_MINISTER', 'INDUSTRY_MINISTER'],
    CITY: ['CITY_GOVERNOR', 'INTERIOR_MINISTER', 'INDUSTRY_MINISTER'],
    DEVELOPMENT: ['INDUSTRY_MINISTER', 'FINANCE_MINISTER', 'CITY_GOVERNOR', 'HEAD_OF_STATE'],
    FOUNDATION: ['HEAD_OF_STATE', 'PARTY_LEADER', 'SUPREME_COMMANDER'],
    ECONOMIC: ['FINANCE_MINISTER', 'INDUSTRY_MINISTER', 'CENTRAL_BANK_GOVERNOR', 'HEAD_OF_STATE'],
    ECONOMIC_BULLETIN: ['FINANCE_MINISTER', 'CENTRAL_BANK_GOVERNOR', 'INDUSTRY_MINISTER'],
    CENTRAL_BANK: ['CENTRAL_BANK_GOVERNOR', 'FINANCE_MINISTER', 'HEAD_OF_STATE'],
    FINANCIAL_WARFARE: ['CENTRAL_BANK_GOVERNOR', 'FINANCE_MINISTER', 'INTELLIGENCE_CHIEF'],
    SOVEREIGN_DEBT: ['FINANCE_MINISTER', 'CENTRAL_BANK_GOVERNOR', 'HEAD_OF_STATE'],
    COMPANY: ['CEO_DIRECTOR', 'INDUSTRY_MINISTER', 'FINANCE_MINISTER'],
    INTEL: ['INTELLIGENCE_CHIEF', 'DEFENSE_MINISTER', 'FOREIGN_MINISTER'],
    SHADOW_INTEL_DOSSIER: ['INTELLIGENCE_CHIEF', 'DEFENSE_MINISTER', 'HEAD_OF_STATE'],
    STORY_HIGHLIGHT: ['HEAD_OF_STATE', 'SUPREME_COMMANDER', 'PRIME_MINISTER'],
    HISTORICAL_ANNALS: ['HEAD_OF_STATE', 'PRIME_MINISTER'],
    WHAT_IF: ['HEAD_OF_STATE', 'FINANCE_MINISTER', 'DEFENSE_MINISTER'],
    PERSON: ['HEAD_OF_STATE', 'PRIME_MINISTER', 'PARTY_LEADER'],
    LIFECYCLE: ['HEAD_OF_STATE', 'PRIME_MINISTER'],
    DISASTER: ['INTERIOR_MINISTER', 'CITY_GOVERNOR', 'HEAD_OF_STATE', 'DEFENSE_MINISTER'],
    DISASTER_AID: ['FOREIGN_MINISTER', 'INTERIOR_MINISTER', 'FINANCE_MINISTER', 'HEAD_OF_STATE'],
    SUMMIT: ['HEAD_OF_STATE', 'FOREIGN_MINISTER', 'PRIME_MINISTER'],
    TREATY: ['HEAD_OF_STATE', 'FOREIGN_MINISTER', 'DEFENSE_MINISTER'],
    STATE_VISIT: ['HEAD_OF_STATE', 'FOREIGN_MINISTER'],
    TRADE_WAR: ['INDUSTRY_MINISTER', 'FINANCE_MINISTER', 'FOREIGN_MINISTER', 'HEAD_OF_STATE'],
    MIGRATION: ['INTERIOR_MINISTER', 'FOREIGN_MINISTER', 'HEAD_OF_STATE'],
    LEGISLATION: ['PARTY_LEADER', 'HEAD_OF_STATE', 'PRIME_MINISTER', 'OPPOSITION_LEADER'],
    EXECUTIVE_POLICY: ['HEAD_OF_STATE', 'PRIME_MINISTER', 'PARTY_LEADER'],
    RETALIATION: ['OPPOSITION_LEADER', 'CEO_DIRECTOR', 'SUPREME_COMMANDER', 'PARTY_LEADER'],
    SUMMIT_COMMUNIQUE: ['HEAD_OF_STATE', 'FOREIGN_MINISTER'],
    TRADE_WAR_BRIEF: ['INDUSTRY_MINISTER', 'FINANCE_MINISTER', 'FOREIGN_MINISTER'],
    REFUGEE_FIELD_REPORT: ['INTERIOR_MINISTER', 'FOREIGN_MINISTER'],
    LEGISLATIVE_HANSARD: ['PARTY_LEADER', 'OPPOSITION_LEADER', 'HEAD_OF_STATE'],
    SCANDAL: ['INTERIOR_MINISTER', 'OPPOSITION_LEADER', 'INTERIOR_MINISTER', 'HEAD_OF_STATE'],
    TRIAL: ['INTERIOR_MINISTER', 'INTERIOR_MINISTER', 'HEAD_OF_STATE'],
    DEFECTION: ['INTELLIGENCE_CHIEF', 'FOREIGN_MINISTER', 'HEAD_OF_STATE'],
    ASSASSINATION: ['INTELLIGENCE_CHIEF', 'INTERIOR_MINISTER', 'DEFENSE_MINISTER', 'HEAD_OF_STATE'],
    DISASTER_SITREP: ['INTERIOR_MINISTER', 'CITY_GOVERNOR', 'HEAD_OF_STATE'],
    SCANDAL_EXPOSE: ['INTERIOR_MINISTER', 'OPPOSITION_LEADER', 'HEAD_OF_STATE'],
    SHADOW_OPS_FILE: ['INTELLIGENCE_CHIEF', 'DEFENSE_MINISTER', 'HEAD_OF_STATE'],
    DYNASTY: ['HEAD_OF_STATE', 'PRIME_MINISTER', 'PARTY_LEADER'],
    REFERENDUM: ['HEAD_OF_STATE', 'PARTY_LEADER', 'INTERIOR_MINISTER'],
    SEPARATISM: ['INTERIOR_MINISTER', 'DEFENSE_MINISTER', 'HEAD_OF_STATE'],
    TERROR: ['INTERIOR_MINISTER', 'INTELLIGENCE_CHIEF', 'DEFENSE_MINISTER', 'HEAD_OF_STATE'],
    ROYAL_COURT_CHRONICLE: ['HEAD_OF_STATE', 'PRIME_MINISTER'],
    REFERENDUM_SPECIAL: ['HEAD_OF_STATE', 'PARTY_LEADER'],
    INSURGENCY_BRIEF: ['INTERIOR_MINISTER', 'INTELLIGENCE_CHIEF', 'DEFENSE_MINISTER'],
    PARTY: ['PARTY_LEADER', 'OPPOSITION_LEADER', 'HEAD_OF_STATE'],
    NATIONAL_ELECTION: ['PARTY_LEADER', 'HEAD_OF_STATE', 'OPPOSITION_LEADER'],
    COALITION: ['PARTY_LEADER', 'PRIME_MINISTER', 'HEAD_OF_STATE'],
    ELECTION_NIGHT: ['PARTY_LEADER', 'HEAD_OF_STATE'],
    PARTY_BACKROOM: ['PARTY_LEADER', 'CEO_DIRECTOR', 'HEAD_OF_STATE'],
    COALITION_TALKS: ['PARTY_LEADER', 'PRIME_MINISTER', 'HEAD_OF_STATE'],
    NEEDS: ['FINANCE_MINISTER', 'INDUSTRY_MINISTER', 'INTERIOR_MINISTER', 'HEAD_OF_STATE'],
    BUSINESS_LIFE: ['CEO_DIRECTOR', 'INDUSTRY_MINISTER', 'FINANCE_MINISTER', 'HEAD_OF_STATE'],
    LIFEPATH: ['PARTY_LEADER', 'HEAD_OF_STATE', 'CHIEF_SCIENTIST'],
    NEEDS_ASSESSMENT: ['FINANCE_MINISTER', 'INDUSTRY_MINISTER', 'HEAD_OF_STATE'],
    FOUNDER_SPOTLIGHT: ['CEO_DIRECTOR', 'INDUSTRY_MINISTER', 'FINANCE_MINISTER'],
    GENERATION_REPORT: ['HEAD_OF_STATE', 'PARTY_LEADER']
  };

  // Categories that are pure calendar/statistical rollups and intentionally stay actor-less when no personId is given
  const ACTORLESS_CATEGORIES_V270 = new Set(['DIGEST']);

  function isEligibleActorNpcV270(npc) {
    return !!(npc && npc.alive && !npc.retired);
  }

  function decideV270(world, npc, scoreMap = {}, reasonsTh = [], rngInstance = null, temp = 12) {
    const keys = Object.keys(scoreMap);
    if (keys.length === 0) return { choice: null, scores: {}, reasonsTh: [], motiveTh: 'การตัดสินใจตามสถานการณ์' };
    let maxScore = -Infinity;
    for (let i = 0; i < keys.length; i++) {
      const v = Number(scoreMap[keys[i]]) || 0;
      if (v > maxScore) maxScore = v;
    }
    let T = Math.max(0.5, temp || 12);
    if (npc && npc.mind && npc.mind.traits && npc.mind.affect && rngInstance && typeof rngInstance.next === 'function') {
      const mTr = npc.mind.traits;
      const mAf = npc.mind.affect;
      const dynT = 10 * (0.65 + 0.7 * (1 - (mTr.caution || 55) / 100)) * (0.75 + 0.7 * (1 - (mTr.selfRegulation || 58) / 100)) * (1 + (mAf.stress || 20) / 200);
      T = Math.max(4, Math.min(36, T * 0.5 + dynT * 0.5));
    }
    const weights = keys.map((k) => Math.exp(((Number(scoreMap[k]) || 0) - maxScore) / T));
    const sumW = weights.reduce((a, b) => a + b, 0) || 1;
    let choice = keys[0];
    if (rngInstance && typeof rngInstance.next === 'function') {
      let r = rngInstance.next() * sumW;
      for (let i = 0; i < keys.length; i++) {
        r -= weights[i];
        if (r <= 0) {
          choice = keys[i];
          break;
        }
      }
    } else {
      // Deterministic argmax when rng not supplied
      let bestK = keys[0];
      let bestV = -Infinity;
      for (let i = 0; i < keys.length; i++) {
        const v = Number(scoreMap[keys[i]]) || 0;
        if (v > bestV) {
          bestV = v;
          bestK = keys[i];
        }
      }
      choice = bestK;
    }
    const cleanReasons = Array.isArray(reasonsTh) && reasonsTh.length > 0
      ? reasonsTh
      : [`ประเมินคะแนนทางเลือก ${choice} สูงสุด (${Math.round(scoreMap[choice] || 50)} คะแนน)`];
    return {
      choice,
      scores: { ...scoreMap },
      reasonsTh: cleanReasons,
      motiveTh: cleanReasons[0]
    };
  }

  function resolveActorForChronicleV270(world, category, text, stateId, refs = {}) {
    if (!world || !world.npcs) return [];
    if (ACTORLESS_CATEGORIES_V270.has(category)) return [];

    const found = [];
    const pushIfValid = (id) => {
      if (!id || found.includes(id)) return false;
      const n = world.npcs[id];
      if (isEligibleActorNpcV270(n)) {
        found.push(id);
        return true;
      }
      return false;
    };

    // 1. Check entity-specific refs (companyId, partyId, houseId, movementId, cityId, subjectId, founderId)
    if (refs) {
      if (refs.founderId) pushIfValid(refs.founderId);
      if (refs.subjectId) pushIfValid(refs.subjectId);
      if (refs.defectorId) pushIfValid(refs.defectorId);
      if (refs.commanderId) pushIfValid(refs.commanderId);
      if (refs.companyId && Array.isArray(world.companies)) {
        const co = world.companies.find((c) => c && c.id === refs.companyId);
        if (co) {
          pushIfValid(co.ceoId);
          pushIfValid(co.founderId);
          pushIfValid(co.ctoId);
        }
      }
      if (refs.partyId && world.partyV260 && world.partyV260.parties && world.partyV260.parties[refs.partyId]) {
        const p = world.partyV260.parties[refs.partyId];
        pushIfValid(p.leaderId);
        if (Array.isArray(p.memberIds)) {
          for (let i = 0; i < p.memberIds.length && found.length === 0; i++) pushIfValid(p.memberIds[i]);
        }
      }
      if (refs.houseId && world.kinV250 && world.kinV250.houses && world.kinV250.houses[refs.houseId]) {
        const h = world.kinV250.houses[refs.houseId];
        pushIfValid(h.headOfHouseId || h.headId);
      }
      if (refs.movementId && world.undergroundV250 && Array.isArray(world.undergroundV250.movements)) {
        const mv = world.undergroundV250.movements.find((m) => m && m.id === refs.movementId);
        if (mv) pushIfValid(mv.leaderId);
      }
      if (refs.cityId && world.cities && world.cities[refs.cityId]) {
        const ct = world.cities[refs.cityId];
        pushIfValid(ct.governorId);
      }
    }
    if (found.length > 0) return found;

    // 2. Resolve target state
    let st = stateId && world.states ? world.states[stateId] : null;
    if (!st && refs && refs.cityId && world.cities && world.cities[refs.cityId]) {
      st = world.states[world.cities[refs.cityId].stateId];
    }
    // PR-301: Global/unscoped events (stateId === null) must not leak into TH or any arbitrary state
    if (!st) return [];

    // 3. Subcategory / text-based role overrides
    let roleChain = ACTOR_ROLE_MAP_V270[category] || ['HEAD_OF_STATE', 'PRIME_MINISTER', 'FOREIGN_MINISTER', 'FINANCE_MINISTER', 'DEFENSE_MINISTER'];
    const txt = String(text || '');
    if (category === 'ECONOMIC' || category === 'CENTRAL_BANK' || category === 'FINANCIAL_WARFARE') {
      if (txt.includes('ดอกเบี้ย') || txt.includes('ค่าเงิน') || txt.includes('ธนาคารกลาง') || txt.includes('ทุนสำรอง')) {
        roleChain = ['CENTRAL_BANK_GOVERNOR', 'FINANCE_MINISTER', 'HEAD_OF_STATE'];
      }
    } else if (category === 'COMPANY' || category === 'BUSINESS_LIFE') {
      const stComps = (world.companies || []).filter((c) => c && c.stateId === st.id && !c.bankruptV270);
      for (let i = 0; i < stComps.length; i++) {
        if (pushIfValid(stComps[i].ceoId)) return found;
      }
    } else if (category === 'PARTY' || category === 'NATIONAL_ELECTION' || category === 'COALITION') {
      const rpId = st.partySystemV260 && st.partySystemV260.rulingPartyId;
      if (rpId && world.partyV260 && world.partyV260.parties && world.partyV260.parties[rpId]) {
        if (pushIfValid(world.partyV260.parties[rpId].leaderId)) return found;
      }
    }

    // 4. Walk ordered role fallbacks on st.positions / centralBank / parties / cities
    const posMap = st.positions || {};
    for (let i = 0; i < roleChain.length; i++) {
      const role = roleChain[i];
      if (role === 'CENTRAL_BANK_GOVERNOR' && st.centralBank && st.centralBank.governorId) {
        if (pushIfValid(st.centralBank.governorId)) return found;
      }
      if (role === 'PARTY_LEADER' && st.partySystemV260 && st.partySystemV260.rulingPartyId && world.partyV260?.parties?.[st.partySystemV260.rulingPartyId]) {
        if (pushIfValid(world.partyV260.parties[st.partySystemV260.rulingPartyId].leaderId)) return found;
      }
      if (role === 'CITY_GOVERNOR' && Array.isArray(st.cities)) {
        for (let cIdx = 0; cIdx < st.cities.length; cIdx++) {
          const ct = world.cities && world.cities[st.cities[cIdx]];
          if (ct && pushIfValid(ct.governorId)) return found;
        }
      }
      if (role === 'CEO_DIRECTOR' && Array.isArray(world.companies)) {
        const co = world.companies.find((c) => c && c.stateId === st.id && isEligibleActorNpcV270(world.npcs[c.ceoId]));
        if (co && pushIfValid(co.ceoId)) return found;
      }
      if (posMap[role] && pushIfValid(posMap[role])) {
        return found;
      }
    }

    // 5. Fallback to any alive non-retired cabinet holder in st.positions
    const allPosIds = Object.values(posMap);
    for (let i = 0; i < allPosIds.length; i++) {
      if (pushIfValid(allPosIds[i])) return found;
    }

    // 6. Fast fallback using _stateBuckets or party leader
    const bucketNpcs = world._stateBuckets && world._stateBuckets[st.id] && world._stateBuckets[st.id].npcs;
    if (Array.isArray(bucketNpcs)) {
      for (let i = 0; i < bucketNpcs.length; i++) {
        if (isEligibleActorNpcV270(bucketNpcs[i])) {
          found.push(bucketNpcs[i].id);
          return found;
        }
      }
    }
    const capGovId = Array.isArray(st.cities) && st.cities[0] && world.cities?.[st.cities[0]]?.governorId;
    if (capGovId && pushIfValid(capGovId)) return found;

    return found;
  }

  function deriveDefaultMotiveThV270(world, category, actorNpc, st, refs = {}) {
    if (refs && refs.motiveTh) return refs.motiveTh;
    if (refs && Array.isArray(refs.reasonsTh) && refs.reasonsTh.length > 0) return refs.reasonsTh[0];
    const actorName = actorNpc ? actorNpc.name : 'ผู้รับผิดชอบ';
    const stName = st ? st.name : 'รัฐ';
    switch (category) {
      case 'WAR':
      case 'BATTLE':
      case 'MILITARY':
        return `${actorName} ต้องการปกป้องความมั่นคงและผลประโยชน์ทางยุทธศาสตร์ของ${stName}`;
      case 'DIPLOMACY':
      case 'SUMMIT':
      case 'TREATY':
      case 'ALLIANCE':
        return `${actorName} มุ่งปรับสมดุลความสัมพันธ์และสร้างหลักประกันทางการทูตให้แก่${stName}`;
      case 'TRADE_WAR':
      case 'ECONOMIC':
      case 'SOVEREIGN_DEBT':
      case 'CENTRAL_BANK':
        return `${actorName} ตอบสนองต่อแรงกดดันทางเศรษฐกิจและเสถียรภาพทางการเงินของ${stName}`;
      case 'NEEDS':
        return `${actorName} ต้องรับมือกับภาวะขาดแคลนทรัพยากรและอุปทานเชิงยุทธศาสตร์ใน${stName}`;
      case 'BUSINESS_LIFE':
      case 'COMPANY':
        return `${actorName} เล็งเห็นโอกาสทางธุรกิจจากช่องว่างอุปทานและผลตอบแทนการลงทุนใน${stName}`;
      case 'LIFEPATH':
        return `${actorName} ตัดสินใจเลือกเส้นทางชีวิตจากความถนัด ภูมิหลังครอบครัว และความต้องการของประเทศ`;
      case 'PARTY':
      case 'NATIONAL_ELECTION':
      case 'COALITION':
      case 'LEGISLATION':
        return `${actorName} ขับเคลื่อนวาระทางการเมืองและฐานเสียงของพรรคใน${stName}`;
      default:
        return `${actorName} ใช้อำนาจตามบทบาทหน้าที่เพื่อรับมือสถานการณ์สำคัญใน${stName}`;
    }
  }

  function recordActionLedgerEntryV270(world, entry, actorIds, motiveTh, scores = null, reasonsTh = null) {
    if (!world || !Array.isArray(actorIds) || actorIds.length === 0) return null;
    if (!Array.isArray(world.actionLedgerV270)) world.actionLedgerV270 = [];
    world._actionLedgerSeqV270 = (world._actionLedgerSeqV270 || 0) + 1;

    const firstActor = world.npcs ? world.npcs[actorIds[0]] : null;
    const row = {
      id: `ACT_V270_${world.tick || 0}_${world._actionLedgerSeqV270}`,
      chronicleId: entry ? entry.id : null,
      tick: world.tick || 0,
      year: world.year || 2026,
      date: world.dateString || '',
      category: entry ? entry.category : 'POLITICAL',
      actorIds: actorIds.slice(),
      personId: actorIds[0],
      actorName: firstActor ? firstActor.name : '',
      actorPositionId: firstActor ? firstActor.positionId : '',
      stateId: (entry && entry.stateId) || (firstActor ? firstActor.stateId : null),
      motiveTh: motiveTh || 'ดำเนินการตามบทบาทหน้าที่',
      headline: entry ? String(entry.rawText || entry.text || '').slice(0, 160) : '',
      scores: scores || (entry && entry.scoresV270) || null,
      reasonsTh: Array.isArray(reasonsTh) ? reasonsTh : (entry && Array.isArray(entry.reasonsThV270) ? entry.reasonsThV270 : [motiveTh || 'ดำเนินการตามบทบาทหน้าที่'])
    };

    world.actionLedgerV270.unshift(row);
    if (world.actionLedgerV270.length > 300) {
      world.actionLedgerV270.length = 300;
    }

    for (let i = 0; i < actorIds.length; i++) {
      const npc = world.npcs && world.npcs[actorIds[i]];
      if (!npc) continue;
      if (!Array.isArray(npc.actionLogV270)) npc.actionLogV270 = [];
      npc.actionLogV270.unshift({
        id: row.id,
        chronicleId: row.chronicleId,
        tick: row.tick,
        year: row.year,
        date: row.date,
        category: row.category,
        stateId: row.stateId,
        motiveTh: row.motiveTh,
        headline: row.headline,
        scores: row.scores,
        reasonsTh: row.reasonsTh
      });
      if (npc.actionLogV270.length > 20) {
        npc.actionLogV270.length = 20;
      }
    }
    return row;
  }

  function getActionExplainV270(world, ledgerRowOrNpcId) {
    if (!world) return { ok: false, reason: 'ไม่พบข้อมูลโลก' };
    if (!Array.isArray(world.actionLedgerV270)) world.actionLedgerV270 = [];

    let row = null;
    let npc = null;
    if (typeof ledgerRowOrNpcId === 'object' && ledgerRowOrNpcId !== null) {
      row = ledgerRowOrNpcId;
      npc = world.npcs && row.personId ? world.npcs[row.personId] : null;
    } else if (typeof ledgerRowOrNpcId === 'string') {
      if (world.npcs && world.npcs[ledgerRowOrNpcId]) {
        npc = world.npcs[ledgerRowOrNpcId];
        row = (Array.isArray(npc.actionLogV270) && npc.actionLogV270[0]) ||
          world.actionLedgerV270.find((r) => r && (r.personId === npc.id || (r.actorIds || []).includes(npc.id)));
      } else {
        row = world.actionLedgerV270.find((r) => r && (r.id === ledgerRowOrNpcId || r.chronicleId === ledgerRowOrNpcId));
        if (row && row.personId && world.npcs) npc = world.npcs[row.personId];
      }
    }

    if (!row && !npc) {
      return { ok: false, reason: 'ไม่พบบันทึกการกระทำหรือตัวละครที่ระบุ' };
    }

    const st = (row && row.stateId && world.states?.[row.stateId]) || (npc && world.states?.[npc.stateId]) || null;
    const posTitle = npc ? ((POSITION_MATRIX && POSITION_MATRIX[npc.positionId]?.title) || npc.positionId || 'บุคลากร') : 'ผู้ดำเนินการ';
    const motiveTh = (row && row.motiveTh) || (npc?.lifePathV270?.reasonsTh?.[0]) || 'ตัดสินใจจากความต้องการของรัฐและผลประโยชน์เชิงยุทธศาสตร์';
    const reasonsTh = (row && Array.isArray(row.reasonsTh) && row.reasonsTh.length > 0)
      ? row.reasonsTh
      : (npc?.lifePathV270?.reasonsTh || [motiveTh]);
    const scores = (row && row.scores) || (npc?.lifePathV270?.scores) || {};

    return {
      ok: true,
      id: row ? row.id : null,
      actorId: npc ? npc.id : (row ? row.personId : null),
      actorName: npc ? npc.name : (row ? row.actorName : 'ไม่ระบุชื่อ'),
      positionId: npc ? npc.positionId : (row ? row.actorPositionId : ''),
      positionTitle: posTitle,
      stateId: st ? st.id : null,
      stateName: st ? st.name : '',
      category: row ? row.category : 'LIFEPATH',
      motiveTh,
      reasonsTh,
      scores,
      headline: row ? row.headline : '',
      summaryTh: `ผู้ลงมือ: ${npc ? npc.name : (row?.actorName || '-') } (${posTitle}) — เพราะ${motiveTh}`,
      recentActions: npc && Array.isArray(npc.actionLogV270) ? npc.actionLogV270.slice(0, 20) : []
    };
  }

  // Wrap addChronicle for Q1 Universal Actor Attribution & Action Ledger
  const _origAddChronicleV270 = addChronicle;
  addChronicle = function (world, category, text, stateId = null, refs = {}) {
    if (!world || !Array.isArray(world.chronicle)) {
      return _origAddChronicleV270(world, category, text, stateId, refs);
    }
    const safeRefs = refs && typeof refs === 'object' ? { ...refs } : {};
    const hadExplicitPerson = Boolean(safeRefs.personId);
    const hadExplicitActors = Array.isArray(safeRefs.actorIds) && safeRefs.actorIds.length > 0;

    let actorIds = [];
    if (hadExplicitPerson) {
      // Never change an entry that already has a personId; ensure actorIds includes it
      actorIds = hadExplicitActors ? safeRefs.actorIds.slice() : [safeRefs.personId];
      if (!actorIds.includes(safeRefs.personId)) actorIds.unshift(safeRefs.personId);
      safeRefs.actorIds = actorIds;
    } else if (hadExplicitActors) {
      actorIds = safeRefs.actorIds.slice();
      safeRefs.personId = actorIds[0];
    } else {
      const resolved = resolveActorForChronicleV270(world, category, text, stateId, safeRefs);
      if (resolved.length > 0) {
        actorIds = resolved;
        safeRefs.actorIds = actorIds;
        safeRefs.personId = actorIds[0];
      }
    }

    // Only replace {actor} marker if explicitly present in text; never alter old entries without {actor}
    let finalText = text;
    if (typeof finalText === 'string' && finalText.includes('{actor}')) {
      const firstNpc = actorIds[0] && world.npcs ? world.npcs[actorIds[0]] : null;
      const actorLabel = firstNpc ? firstNpc.name : 'คณะผู้บริหารระดับสูง';
      finalText = finalText.replace(/\{actor\}/g, actorLabel);
    }

    const firstActorNpc = actorIds[0] && world.npcs ? world.npcs[actorIds[0]] : null;
    const stObj = stateId && world.states ? world.states[stateId] : (firstActorNpc && world.states ? world.states[firstActorNpc.stateId] : null);
    if (actorIds.length > 0 && !safeRefs.motiveTh) {
      safeRefs.motiveTh = deriveDefaultMotiveThV270(world, category, firstActorNpc, stObj, safeRefs);
    }
    if (firstActorNpc) {
      const posTitle = (POSITION_MATRIX && POSITION_MATRIX[firstActorNpc.positionId]?.title) || firstActorNpc.positionId || 'ผู้รับผิดชอบ';
      safeRefs.bylineThV270 = `ผู้ลงมือ: ${firstActorNpc.name} (${posTitle})`;
    }

    const entry = _origAddChronicleV270(world, category, finalText, stateId || (stObj ? stObj.id : null), safeRefs);
    if (entry && actorIds.length > 0) {
      recordActionLedgerEntryV270(world, entry, actorIds, safeRefs.motiveTh, safeRefs.scoresV270, safeRefs.reasonsThV270);
    }
    return entry;
  };

  // -------------------------------------------------------------------------
  // Q2: DYNAMIC 16-NEEDS ENGINE & SECTOR_NEED_MAP_V270
  // -------------------------------------------------------------------------
  const NEEDS_CATALOGUE_V270 = [
    { id: 'ENERGY', nameTh: 'พลังงานและเชื้อเพลิง', nameEn: 'Energy & Fuel', defaultSector: 'energy_logistics', ministerRole: 'INDUSTRY_MINISTER' },
    { id: 'FOOD', nameTh: 'อาหารและความมั่นคงทางโภชนาการ', nameEn: 'Food & Agriculture', defaultSector: 'agri_food', ministerRole: 'INTERIOR_MINISTER' },
    { id: 'SEMICONDUCTORS', nameTh: 'เซมิคอนดักเตอร์และชิปขั้นสูง', nameEn: 'Semiconductors & Chips', defaultSector: 'semiconductor_ai', ministerRole: 'INDUSTRY_MINISTER' },
    { id: 'RARE_EARTHS', nameTh: 'แร่หายากและวัตถุดิบยุทธศาสตร์', nameEn: 'Rare Earths & Critical Minerals', defaultSector: 'rare_earths_mining', ministerRole: 'INDUSTRY_MINISTER' },
    { id: 'DEFENSE_EQUIPMENT', nameTh: 'ยุทโธปกรณ์และอุตสาหกรรมป้องกันประเทศ', nameEn: 'Defense Equipment & Munitions', defaultSector: 'defense_industrial', ministerRole: 'DEFENSE_MINISTER' },
    { id: 'LOGISTICS_SHIPPING', nameTh: 'โลจิสติกส์และโครงข่ายเดินเรือ', nameEn: 'Logistics & Shipping', defaultSector: 'shipping_logistics', ministerRole: 'INDUSTRY_MINISTER' },
    { id: 'RECONSTRUCTION', nameTh: 'การบูรณะฟื้นฟูเมืองหลังวิกฤต', nameEn: 'Post-Crisis Reconstruction', defaultSector: 'reconstruction_eng', ministerRole: 'INTERIOR_MINISTER' },
    { id: 'HOUSING_REFUGEE_SERVICES', nameTh: 'ที่อยู่อาศัยและบริการรองรับผู้ลี้ภัย', nameEn: 'Housing & Refugee Services', defaultSector: 'housing_refugee', ministerRole: 'INTERIOR_MINISTER' },
    { id: 'HEALTH', nameTh: 'สาธารณสุข เวชภัณฑ์ และไบโอเทค', nameEn: 'Healthcare & Pharmaceuticals', defaultSector: 'biotech_health', ministerRole: 'INTERIOR_MINISTER' },
    { id: 'FINANCE_CREDIT', nameTh: 'สินเชื่อ สภาพคล่อง และระบบการเงิน', nameEn: 'Finance & Credit Liquidity', defaultSector: 'fintech_credit', ministerRole: 'FINANCE_MINISTER' },
    { id: 'AI_TECH_EDUCATION', nameTh: 'ปัญญาประดิษฐ์และเทคโนโลยีการศึกษา', nameEn: 'AI & Advanced Education', defaultSector: 'ai_edtech', ministerRole: 'INDUSTRY_MINISTER' },
    { id: 'GREEN_ENERGY', nameTh: 'พลังงานสะอาดและเทคโนโลยีสีเขียว', nameEn: 'Green Energy & Climate Tech', defaultSector: 'clean_green_energy', ministerRole: 'INDUSTRY_MINISTER' },
    { id: 'CYBER_INFO_SECURITY', nameTh: 'ความมั่นคงไซเบอร์และป้องกันข่าวกรอง', nameEn: 'Cyber & Information Security', defaultSector: 'cyber_security', ministerRole: 'INTELLIGENCE_CHIEF' },
    { id: 'CONSUMER_GOODS', nameTh: 'สินค้าอุปโภคบริโภคและค้าปลีก', nameEn: 'Consumer Goods & Supply', defaultSector: 'consumer_retail', ministerRole: 'INDUSTRY_MINISTER' },
    { id: 'CONSTRUCTION_INFRA', nameTh: 'ก่อสร้างและโครงสร้างพื้นฐานหลัก', nameEn: 'Heavy Construction & Infrastructure', defaultSector: 'heavy_construction', ministerRole: 'FINANCE_MINISTER' },
    { id: 'MEDIA_ENTERTAINMENT', nameTh: 'สื่อสารมวลชนและอุตสาหกรรมสร้างสรรค์', nameEn: 'Media & Creative Entertainment', defaultSector: 'media_entertainment', ministerRole: 'INDUSTRY_MINISTER' }
  ];

  // Maps 100% of existing bootstrap company sectors + all new V2.7.0 entrepreneur sectors to the 16 needs
  const SECTOR_NEED_MAP_V270 = {
    // Existing 9 sectors in world.companies:
    defense_aerospace: 'DEFENSE_EQUIPMENT',
    defense_armor_aero: 'DEFENSE_EQUIPMENT',
    defense_industrial: 'DEFENSE_EQUIPMENT',
    defense_land_air: 'DEFENSE_EQUIPMENT',
    defense_land_logistics: 'DEFENSE_EQUIPMENT',
    defense_missiles: 'DEFENSE_EQUIPMENT',
    defense_naval_aero: 'DEFENSE_EQUIPMENT',
    energy_logistics: 'ENERGY',
    semiconductor_ai: 'SEMICONDUCTORS',
    // New V2.7.0 sectors covering all 16 needs:
    energy_oil_gas: 'ENERGY',
    agri_food: 'FOOD',
    semiconductor_chips: 'SEMICONDUCTORS',
    rare_earths_mining: 'RARE_EARTHS',
    defense_systems: 'DEFENSE_EQUIPMENT',
    shipping_logistics: 'LOGISTICS_SHIPPING',
    reconstruction_eng: 'RECONSTRUCTION',
    housing_refugee: 'HOUSING_REFUGEE_SERVICES',
    biotech_health: 'HEALTH',
    fintech_credit: 'FINANCE_CREDIT',
    ai_edtech: 'AI_TECH_EDUCATION',
    clean_green_energy: 'GREEN_ENERGY',
    cyber_security: 'CYBER_INFO_SECURITY',
    consumer_retail: 'CONSUMER_GOODS',
    heavy_construction: 'CONSTRUCTION_INFRA',
    media_entertainment: 'MEDIA_ENTERTAINMENT'
  };

  function mapSectorToNeedIdV270(sector) {
    if (!sector) return 'CONSUMER_GOODS';
    if (SECTOR_NEED_MAP_V270[sector]) return SECTOR_NEED_MAP_V270[sector];
    const s = String(sector).toLowerCase();
    if (s.includes('defense') || s.includes('arms') || s.includes('aero') || s.includes('missile') || s.includes('naval')) return 'DEFENSE_EQUIPMENT';
    if (s.includes('semi') || s.includes('chip') || s.includes('silicon')) return 'SEMICONDUCTORS';
    if (s.includes('green') || s.includes('solar') || s.includes('wind') || s.includes('clean')) return 'GREEN_ENERGY';
    if (s.includes('energy') || s.includes('oil') || s.includes('gas') || s.includes('power')) return 'ENERGY';
    if (s.includes('food') || s.includes('agri') || s.includes('grain')) return 'FOOD';
    if (s.includes('rare') || s.includes('mine') || s.includes('mineral')) return 'RARE_EARTHS';
    if (s.includes('ship') || s.includes('logist') || s.includes('port')) return 'LOGISTICS_SHIPPING';
    if (s.includes('reconstruct') || s.includes('rebuild')) return 'RECONSTRUCTION';
    if (s.includes('hous') || s.includes('refugee') || s.includes('shelter')) return 'HOUSING_REFUGEE_SERVICES';
    if (s.includes('health') || s.includes('pharma') || s.includes('bio') || s.includes('med')) return 'HEALTH';
    if (s.includes('fin') || s.includes('bank') || s.includes('credit')) return 'FINANCE_CREDIT';
    if (s.includes('ai') || s.includes('edu') || s.includes('software')) return 'AI_TECH_EDUCATION';
    if (s.includes('cyber') || s.includes('sec')) return 'CYBER_INFO_SECURITY';
    if (s.includes('construct') || s.includes('infra')) return 'CONSTRUCTION_INFRA';
    if (s.includes('media') || s.includes('entertain')) return 'MEDIA_ENTERTAINMENT';
    return 'CONSUMER_GOODS';
  }

  const NEEDS_CHRONICLE_TEMPLATES_V270 = [
    '📉🚨 [ภาวะขาดแคลน{needName}ขั้นวิกฤต!] {actor} แถลงเตือนดัชนีความต้องการ{needName}ใน {state} พุ่งแตะ {intensity}/100 (ช่องว่างอุปทาน {unmetPct}%) เพราะ{driver}',
    '📉⚠️ [สัญญาณเตือนอุปทาน{needName}ตึงตัว] กระทรวงหลักของ {state} โดย {actor} รายงานความต้องการ{needName}ระดับ {intensity}/100 ขณะที่ภาคเอกชนยังตอบสนองไม่ได้อีก {unmetPct}% เพราะ{driver}',
    '📉🔍 [วิกฤตคอขวด{needName}แห่งชาติ] {actor} เปิดเผยรายงานประเมินใน {state} พบความขาดแคลน{needName}พุ่งสู่ {intensity}/100 (ขาดผู้ผลิตในประเทศ {unmetPct}%) เพราะ{driver}',
    '📉📊 [ช่องว่างยุทธศาสตร์ด้าน{needName}] {state} เผชิญแรงกดดันด้าน{needName}ที่ระดับ {intensity}/100 โดย {actor} ชี้ว่าอุปทานยังขาดแคลน {unmetPct}% เพราะ{driver}',
    '📉🏭 [ตลาด{needName}ขาดแคลนหนัก] {actor} เรียกร้องกลุ่มทุนใน {state} เร่งลงทุนด้าน{needName} หลังดัชนีความต้องการทะยานถึง {intensity}/100 (Unmet {unmetPct}%) เพราะ{driver}',
    '📉⚡ [เตือนภัยความมั่นคงด้าน{needName}] ข้อมูลมหภาคของ {state} ชี้ว่าความต้องการ{needName}ขึ้นถึง {intensity}/100 และยังมีช่องว่างตลาด {unmetPct}% ซึ่ง {actor} ระบุว่าเป็นเพราะ{driver}',
    '📉🌐 [แรงกดดันอุปสงค์{needName}พุ่งสูง] {actor} แห่ง {state} สั่งติดตามสถานการณ์{needName}ใกล้ชิด หลังความต้องการแตะ {intensity}/100 (ขาดแคลน {unmetPct}%) เพราะ{driver}',
    '📉🧭 [ยุทธศาสตร์แก้ปัญหาขาดแคลน{needName}] {state} บันทึกความต้องการ{needName}ที่ {intensity}/100 โดย {actor} ยอมรับว่ากำลังการผลิตในประเทศยังขาดอีก {unmetPct}% เพราะ{driver}',
    '📉🔥 [วิกฤตอุปทาน{needName}เร่งด่วน] {actor} แถลงต่อสภา {state} ว่าดัชนีความต้องการ{needName}อยู่ที่ {intensity}/100 และไร้ผู้ประกอบการรองรับถึง {unmetPct}% เพราะ{driver}',
    '📉🏛️ [บันทึกกระทรวง: ภาวะตึงตัวด้าน{needName}] {actor} รายงานว่า {state} มีความต้องการ{needName}สูงถึง {intensity}/100 และมีช่องว่างการลงทุน {unmetPct}% เพราะ{driver}',
    '📉🛠️ [โจทย์ใหญ่เศรษฐกิจ {state}: {needName}] ดัชนีความต้องการ{needName}พุ่งแตะ {intensity}/100 (ช่องว่างอุปทาน {unmetPct}%) โดย {actor} ระบุสาเหตุหลักเพราะ{driver}',
    '📉📢 [แถลงการณ์ฉุกเฉินด้าน{needName}] {actor} เปิดเผยตัวเลขความต้องการ{needName}ของ {state} ที่ระดับ {intensity}/100 พร้อมเปิดทางให้ทุนเอกชนเข้าเติมเต็มช่องว่าง {unmetPct}% เพราะ{driver}'
  ];

  function computeStateNeedsV270(world, st, opts = {}) {
    if (!world || !st || st.isExiled) return {};
    const prevNeeds = st.needsV270 || {};
    const sr = st.strategicResources || {};
    const cb = st.centralBank || {};
    const debt = st.sovereignDebt || {};
    const mr = st.militaryReadiness || {};
    const mig = st.migrationV230 || {};
    const leg = st.legislationV230 || {};
    const enactedLaws = (leg && Array.isArray(leg.enactedLaws)) ? leg.enactedLaws : (Array.isArray(leg?.enacted) ? leg.enacted : []);
    const wars = typeof getWarsOf === 'function' ? getWarsOf(world, st.id) : [];
    const atWar = wars.length > 0;

    // Active trade measures targeting st.id
    const tradeMeasures = (world.tradeWarV230 && Array.isArray(world.tradeWarV230.measures))
      ? world.tradeWarV230.measures.filter((m) => m && m.targetId === st.id && m.status === 'ACTIVE')
      : [];
    const maxSanctionLv = tradeMeasures.reduce((mx, m) => Math.max(mx, m.level || 1), 0);
    const sanctionCount = tradeMeasures.length;

    // Active disasters in st.id
    const activeDisasters = (world.disasterV240 && Array.isArray(world.disasterV240.active))
      ? world.disasterV240.active.filter((d) => d && d.stateId === st.id && d.phase !== 'COMPLETE')
      : [];
    const hasFamineOrFlood = activeDisasters.some((d) => (d.typeId || d.type) === 'DROUGHT_FAMINE' || (d.typeId || d.type) === 'FLOOD');
    const hasEpidemic = activeDisasters.some((d) => (d.typeId || d.type) === 'EPIDEMIC' && d.epidemic?.phase !== 'ENDED') ||
      (world.disasterV240?.active || []).some((d) => d && (d.typeId || d.type) === 'EPIDEMIC' && d.epidemic?.phase !== 'ENDED' && (d.epidemic?.infectedM?.[st.id] || 0) > 0);
    const hasClimateDis = activeDisasters.some((d) => ['STORM', 'WILDFIRE', 'DROUGHT_FAMINE', 'FLOOD'].includes(d.typeId || d.type));
    const maxDisSev = activeDisasters.reduce((mx, d) => Math.max(mx, d.severity || 1), 0);

    // Cities stats
    const stCities = (st.cities || []).map((cid) => world.cities && world.cities[cid]).filter(Boolean);
    const avgInfra = stCities.length > 0 ? stCities.reduce((s, c) => s + (c.infrastructure ?? 72), 0) / stCities.length : 72;
    const lowInfraCount = stCities.filter((c) => (c.infrastructure ?? 72) < 65).length;
    const frontlineOrOccupiedCount = stCities.filter((c) => c.isFrontline || c.isOccupied).length + ((st.occupiedCities && st.occupiedCities.length) || 0);
    const avgAgri = stCities.length > 0 ? stCities.reduce((s, c) => s + (c.agriculture ?? 65), 0) / stCities.length : 65;

    // Cyber / interference count
    const interferenceCount = (world.partyV260 && Array.isArray(world.partyV260.interferences))
      ? world.partyV260.interferences.filter((it) => it && it.targetStateId === st.id).length
      : 0;
    const infoOpsCount = Array.isArray(world.informationOps)
      ? world.informationOps.filter((op) => op && op.targetStateId === st.id).length
      : 0;

    // Companies in state grouped by needId
    const stateComps = (world.companies || []).filter((c) => c && c.stateId === st.id && !c.bankruptV270);
    const capByNeed = {};
    const cntByNeed = {};
    for (let i = 0; i < stateComps.length; i++) {
      const c = stateComps[i];
      const nid = c.needId || mapSectorToNeedIdV270(c.sector);
      const effCap = Math.max(0.2, (c.capitalB || 1) * ((c.productivity || 65) / 80));
      capByNeed[nid] = (capByNeed[nid] || 0) + effCap;
      cntByNeed[nid] = (cntByNeed[nid] || 0) + 1;
    }

    const rawNeeds = {};

    // 1. ENERGY
    const r12 = st.resources12 || st.resources || {};
    const oilGasAvg = ((sr.oil ?? r12.oil ?? 50) + (r12.gas ?? sr.gas ?? 55)) / 2;
    rawNeeds.ENERGY = {
      intensity: clamp(Math.round((100 - oilGasAvg) * 0.65 + maxSanctionLv * 8 + (atWar ? 18 : 0)), 5, 100),
      driversTh: [
        oilGasAvg < 45 ? `ทรัพยากรน้ำมันและก๊าซในประเทศต่ำ (${Math.round(oilGasAvg)}/100)` : `ความต้องการพลังงานภาคอุตสาหกรรมและการขนส่ง`,
        ...(maxSanctionLv > 0 ? [`มาตรการคว่ำบาตรทางการค้าระดับ ${maxSanctionLv}`] : []),
        ...(atWar ? ['การใช้เชื้อเพลิงเพื่อปฏิบัติการทางทหารในภาวะสงคราม'] : [])
      ]
    };

    // 2. FOOD
    const foodRes = sr.foodGrain ?? r12.foodGrain ?? sr.food ?? 60;
    rawNeeds.FOOD = {
      intensity: clamp(Math.round((100 - foodRes) * 0.55 + (100 - avgAgri) * 0.35 + (hasFamineOrFlood ? 28 : 0) + (atWar ? 12 : 0) + Math.min(15, (mig.hostedM || 0) * 6)), 5, 100),
      driversTh: [
        ...(hasFamineOrFlood ? ['ภัยแล้ง/อุทกภัยสร้างความเสียหายต่อพื้นที่เพาะปลูก'] : []),
        `ความมั่นคงทางอาหาร (${Math.round(foodRes)}/100) และผลผลิตเกษตรเฉลี่ย (${Math.round(avgAgri)}/100)`,
        ...((mig.hostedM || 0) > 0.2 ? [`ภาระเลี้ยงดูผู้ลี้ภัยและผู้พลัดถิ่น ${(mig.hostedM || 0).toFixed(2)}M คน`] : [])
      ]
    };

    // 3. SEMICONDUCTORS
    const semiRes = sr.semiconductors ?? 45;
    rawNeeds.SEMICONDUCTORS = {
      intensity: clamp(Math.round((100 - semiRes) * 0.68 + maxSanctionLv * 11 + sanctionCount * 4 + (atWar ? 10 : 0)), 5, 100),
      driversTh: [
        ...(maxSanctionLv > 0 ? [`ถูกจำกัดการนำเข้าเทคโนโลยีและมาตรการกีดกันระดับ ${maxSanctionLv}`] : []),
        `ขีดความสามารถการผลิตชิปในประเทศอยู่ที่ ${Math.round(semiRes)}/100`
      ]
    };

    // 4. RARE_EARTHS
    const rareRes = sr.rareEarths ?? 48;
    rawNeeds.RARE_EARTHS = {
      intensity: clamp(Math.round((100 - rareRes) * 0.65 + maxSanctionLv * 7 + (semiRes > 60 ? 12 : 4)), 5, 100),
      driversTh: [
        `ปริมาณแร่หายากสำรองในประเทศอยู่ที่ ${Math.round(rareRes)}/100`,
        ...(maxSanctionLv > 0 ? ['ห่วงโซ่อุปทานแร่ยุทธศาสตร์ถูกกระทบจากสงครามการค้า'] : [])
      ]
    };

    // 5. DEFENSE_EQUIPMENT
    const milReady = mr.overallScore ?? mr.overall ?? 72;
    const rivalsCnt = Array.isArray(st.rivalries) ? st.rivalries.length : 0;
    rawNeeds.DEFENSE_EQUIPMENT = {
      intensity: clamp(Math.round((atWar ? 38 : 0) + wars.length * 10 + (100 - milReady) * 0.55 + rivalsCnt * 6 + (st.warExhaustion || 0) * 0.25), 5, 100),
      driversTh: [
        ...(atWar ? [`กำลังทำสงครามติดพัน ${wars.length} สมรภูมิ`] : []),
        `ความพร้อมรบกองทัพอยู่ที่ ${Math.round(milReady)}/100 และมีรัฐคู่ขัดแย้ง ${rivalsCnt} รัฐ`
      ]
    };

    // 6. LOGISTICS_SHIPPING
    const logBurden = st.logisticsBurden || mr.logisticsBurden || 15;
    rawNeeds.LOGISTICS_SHIPPING = {
      intensity: clamp(Math.round(logBurden * 0.7 + sanctionCount * 8 + frontlineOrOccupiedCount * 9 + (atWar ? 16 : 0)), 5, 100),
      driversTh: [
        `ภาระสายส่งกำลังบำรุงและการขนส่งอยู่ที่ ${Math.round(logBurden)}/100`,
        ...(frontlineOrOccupiedCount > 0 ? [`มีเมืองแนวหน้าหรือพื้นที่ยึดครอง ${frontlineOrOccupiedCount} เมือง`] : [])
      ]
    };

    // 7. RECONSTRUCTION
    rawNeeds.RECONSTRUCTION = {
      intensity: clamp(Math.round((100 - avgInfra) * 0.75 + lowInfraCount * 8 + activeDisasters.length * 16 + maxDisSev * 5 + frontlineOrOccupiedCount * 12 + (atWar ? 18 : 0)), 5, 100),
      driversTh: [
        ...(activeDisasters.length > 0 ? [`เผชิญภัยพิบัติรุนแรง ${activeDisasters.length} เหตุการณ์ที่ต้องเร่งบูรณะ`] : []),
        ...(frontlineOrOccupiedCount > 0 ? [`ความเสียหายจากสมรภูมิใน ${frontlineOrOccupiedCount} เมือง`] : []),
        `ค่าเฉลี่ยโครงสร้างพื้นฐานเมืองอยู่ที่ ${Math.round(avgInfra)}/100`
      ]
    };

    // 8. HOUSING_REFUGEE_SERVICES
    const hostedM = (mig.hostedM || 0) + (mig.displacedInternalM || mig.internallyDisplacedM || 0);
    rawNeeds.HOUSING_REFUGEE_SERVICES = {
      intensity: clamp(Math.round(22 + hostedM * 28 + activeDisasters.length * 10 + (atWar ? 14 : 0)), 5, 100),
      driversTh: [
        hostedM > 0.05 ? `มีผู้ลี้ภัยและผู้พลัดถิ่นรวม ${hostedM.toFixed(2)} ล้านคนรอการจัดสรรที่พักพิง` : `ความต้องการที่อยู่อาศัยพื้นฐานในเขตเมือง`
      ]
    };

    // 9. HEALTH
    const avgCityLiving = stCities.length > 0 ? stCities.reduce((s, c) => s + ((c.economy ?? 65) + (c.infrastructure ?? 65)) / 2, 0) / stCities.length : (st.educationIndex ?? 65);
    const livingStd = st.livingStandard ?? avgCityLiving;
    rawNeeds.HEALTH = {
      intensity: clamp(Math.round(25 + (hasEpidemic ? 42 : 0) + activeDisasters.length * 14 + maxDisSev * 4 + (atWar ? 12 : 0) + Math.max(0, 70 - livingStd) * 0.5), 5, 100),
      driversTh: [
        ...(hasEpidemic ? ['การแพร่ระบาดของโรคติดต่อและวิกฤตสาธารณสุข'] : []),
        ...(activeDisasters.length > 0 ? ['ความต้องการเวชภัณฑ์ฉุกเฉินจากภัยพิบัติ'] : ['ยกระดับระบบสาธารณสุขและเวชภัณฑ์ในประเทศ'])
      ]
    };

    // 10. FINANCE_CREDIT
    const bondY = debt.bondYieldPct ?? 3.8;
    const debtGdp = debt.debtToGdpPct ?? 55;
    const ratePct = cb.interestRatePct ?? 3.5;
    const currStab = cb.currencyStability ?? 78;
    rawNeeds.FINANCE_CREDIT = {
      intensity: clamp(Math.round((bondY - 2.5) * 4.5 + Math.max(0, debtGdp - 50) * 0.45 + ratePct * 2.2 + (100 - currStab) * 0.45), 5, 100),
      driversTh: [
        `อัตราผลตอบแทนพันธบัตร ${bondY.toFixed(2)}%, ดอกเบี้ยนโยบาย ${ratePct.toFixed(2)}% และเสถียรภาพค่าเงิน ${Math.round(currStab)}/100`
      ]
    };

    // 11. AI_TECH_EDUCATION
    const eduIdx = st.educationIndex ?? 68;
    const rndPts = st.researchPoints ?? 25;
    rawNeeds.AI_TECH_EDUCATION = {
      intensity: clamp(Math.round((100 - eduIdx) * 0.75 + Math.max(0, 60 - rndPts) * 0.55 + (semiRes < 50 ? 12 : 5)), 10, 100),
      driversTh: [
        `ดัชนีการศึกษาอยู่ที่ ${Math.round(eduIdx)}/100 และแต้มวิจัยสะสม ${Math.round(rndPts)} หน่วย`
      ]
    };

    // 12. GREEN_ENERGY
    const hasGreenLaw = enactedLaws.some((l) => l && String(l.lawId || l.id || '').includes('GREEN'));
    const cleanRes = sr.cleanEnergy ?? Math.round(((st.industrialSectors?.energyIndustry ?? 55) * 0.5) + ((st.educationIndex ?? 70) * 0.4));
    rawNeeds.GREEN_ENERGY = {
      intensity: clamp(Math.round((100 - cleanRes) * 0.6 + (hasClimateDis ? 22 : 0) + (hasGreenLaw ? 16 : 6) + (oilGasAvg < 45 ? 12 : 0)), 10, 100),
      driversTh: [
        ...(hasClimateDis ? ['ภัยพิบัติทางสภาพภูมิอากาศเร่งความต้องการพลังงานสะอาด'] : []),
        `สัดส่วนพลังงานสะอาดอยู่ที่ ${Math.round(cleanRes)}/100`
      ]
    };

    // 13. CYBER_INFO_SECURITY
    const cyberScore = st.nuclear?.cyberPower ?? st.techBranches?.softwareAvionics ?? 50;
    const cyberLv = clamp(Math.round(cyberScore / 20), 1, 5);
    rawNeeds.CYBER_INFO_SECURITY = {
      intensity: clamp(Math.round(28 + interferenceCount * 14 + infoOpsCount * 10 + (6 - Math.min(5, cyberLv)) * 8 + (atWar ? 15 : 0)), 10, 100),
      driversTh: [
        ...(interferenceCount > 0 ? [`ตรวจพบการแทรกแซงทางการเมืองและข่าวกรองข้ามชาติ ${interferenceCount} ครั้ง`] : []),
        `ระดับเทคโนโลยีไซเบอร์ของรัฐอยู่ที่ระดับ ${cyberLv}`
      ]
    };

    // 14. CONSUMER_GOODS
    const infPct = cb.inflationPct ?? 2.8;
    rawNeeds.CONSUMER_GOODS = {
      intensity: clamp(Math.round(24 + infPct * 4.5 + maxSanctionLv * 7 + sanctionCount * 4 + Math.max(0, 75 - (st.approval || 60)) * 0.35), 10, 100),
      driversTh: [
        `อัตราเงินเฟ้ออยู่ที่ ${infPct.toFixed(1)}% และแรงกดดันค่าครองชีพประชาชน`
      ]
    };

    // 15. CONSTRUCTION_INFRA
    const hasSezLaw = enactedLaws.some((l) => l && String(l.lawId || l.id || '').includes('SEZ'));
    rawNeeds.CONSTRUCTION_INFRA = {
      intensity: clamp(Math.round((100 - avgInfra) * 0.85 + lowInfraCount * 7 + (hasSezLaw ? 14 : 6)), 10, 100),
      driversTh: [
        `โครงสร้างพื้นฐานเฉลี่ยของเมืองในรัฐอยู่ที่ ${Math.round(avgInfra)}/100 (เมืองต้องเร่งพัฒนา ${lowInfraCount} แห่ง)`
      ]
    };

    // 16. MEDIA_ENTERTAINMENT
    const mediaCtrl = st.informationOps?.mediaControl ?? st.politicalPressures?.mediaControl ?? 40;
    const peaceBoom = !atWar && (st.stability || 65) >= 65 ? 16 : 0;
    rawNeeds.MEDIA_ENTERTAINMENT = {
      intensity: clamp(Math.round(18 + peaceBoom + Math.abs(mediaCtrl - 50) * 0.35), 8, 100),
      driversTh: [
        !atWar ? 'เศรษฐกิจยามสงบหนุนอุปสงค์สื่อสร้างสรรค์และแพลตฟอร์มบันเทิง' : 'ความต้องการสื่อสารมวลชนท่ามกลางภาวะวิกฤต'
      ]
    };

    // Compute unmetPct and trend for each of the 16 needs
    const nextNeeds = {};
    const demandScale = Math.max(1.5, Math.sqrt(Math.max(20, st.gdpB || 100)) * 0.85);

    for (let i = 0; i < NEEDS_CATALOGUE_V270.length; i++) {
      const meta = NEEDS_CATALOGUE_V270[i];
      const nid = meta.id;
      const r = rawNeeds[nid] || { intensity: 30, driversTh: ['ความต้องการพื้นฐานของระบบเศรษฐกิจ'] };
      const intensity = clamp(Math.round(r.intensity), 0, 100);
      const existingCap = capByNeed[nid] || 0;
      const existingCnt = cntByNeed[nid] || 0;
      const requiredCap = Math.max(4.0, (intensity / 100) * demandScale * 2.5);
      const coverageRatio = clamp(existingCap / (requiredCap + existingCap), 0, 0.85);
      const unmetPct = clamp(Math.round(intensity * (1 - coverageRatio * 0.65) - existingCnt * 12), 0, 100);
      const prev = prevNeeds[nid];
      const prevInt = prev && typeof prev.intensity === 'number' ? prev.intensity : intensity;
      const diff = intensity - prevInt;
      const trend = diff >= 3 ? 'UP' : (diff <= -3 ? 'DOWN' : 'FLAT');

      nextNeeds[nid] = {
        id: nid,
        nameTh: meta.nameTh,
        nameEn: meta.nameEn,
        intensity,
        unmetPct,
        trend,
        delta: diff,
        existingCapacityB: +existingCap.toFixed(2),
        driversTh: r.driversTh,
        lastCrossedYear: prev ? prev.lastCrossedYear : null
      };

      // Rare chronicle emission: once per state per need per year when intensity >= 75 is newly crossed
      if (!opts.silent && world._v270 && intensity >= 75 && prevInt < 75 && nextNeeds[nid].lastCrossedYear !== world.year) {
        nextNeeds[nid].lastCrossedYear = world.year;
        const posMap = st.positions || {};
        const minId = posMap[meta.ministerRole] || posMap.INDUSTRY_MINISTER || posMap.FINANCE_MINISTER || posMap.HEAD_OF_STATE;
        const minNpc = minId && world.npcs ? world.npcs[minId] : null;
        const tplIdx = (hashStr(st.id + nid) + (world.tick || 0)) % NEEDS_CHRONICLE_TEMPLATES_V270.length;
        const tpl = NEEDS_CHRONICLE_TEMPLATES_V270[tplIdx];
        const driverText = r.driversTh[0] || 'โครงสร้างอุปทานในประเทศไม่เพียงพอ';
        const msg = fillTemplateV250(tpl, {
          needName: meta.nameTh,
          actor: minNpc ? minNpc.name : 'รัฐมนตรีเศรษฐกิจ',
          state: st.name,
          intensity,
          unmetPct,
          driver: driverText
        });
        addChronicle(world, 'NEEDS', msg, st.id, {
          personId: minNpc ? minNpc.id : undefined,
          needId: nid,
          motiveTh: driverText,
          reasonsThV270: r.driversTh
        });
      }
    }

    st.needsV270 = nextNeeds;
    return nextNeeds;
  }

  function computeWorldNeedsV270(world, opts = {}) {
    if (!world || !world.states) return {};
    if (!world.needsV270) world.needsV270 = { global: {}, lastUpdatedTick: 0 };

    const liveStates = Object.values(world.states).filter((s) => s && !s.isExiled);
    let totalGdp = 0;
    liveStates.forEach((s) => {
      computeStateNeedsV270(world, s, opts);
      totalGdp += Math.max(10, s.gdpB || 50);
    });
    if (totalGdp <= 0) totalGdp = 1;

    const globalNeeds = {};
    for (let i = 0; i < NEEDS_CATALOGUE_V270.length; i++) {
      const meta = NEEDS_CATALOGUE_V270[i];
      const nid = meta.id;
      let wInt = 0;
      let wUnmet = 0;
      let topStateId = null;
      let topStateInt = -1;
      for (let j = 0; j < liveStates.length; j++) {
        const st = liveStates[j];
        const w = Math.max(10, st.gdpB || 50);
        const sn = st.needsV270 && st.needsV270[nid];
        if (!sn) continue;
        wInt += sn.intensity * w;
        wUnmet += sn.unmetPct * w;
        if (sn.intensity > topStateInt) {
          topStateInt = sn.intensity;
          topStateId = st.id;
        }
      }
      const prevG = world.needsV270.global && world.needsV270.global[nid];
      const intensity = clamp(Math.round(wInt / totalGdp), 0, 100);
      const unmetPct = clamp(Math.round(wUnmet / totalGdp), 0, 100);
      const diff = prevG ? intensity - prevG.intensity : 0;
      globalNeeds[nid] = {
        id: nid,
        nameTh: meta.nameTh,
        nameEn: meta.nameEn,
        intensity,
        unmetPct,
        trend: diff >= 2 ? 'UP' : (diff <= -2 ? 'DOWN' : 'FLAT'),
        topStateId,
        driversTh: topStateId && world.states[topStateId]?.needsV270?.[nid]?.driversTh
          ? world.states[topStateId].needsV270[nid].driversTh
          : [`ค่าเฉลี่ยถ่วงน้ำหนัก GDP ทั่วโลกอยู่ที่ ${intensity}/100`]
      };
    }

    world.needsV270.global = globalNeeds;
    world.needsV270.lastUpdatedTick = world.tick || 0;
    return globalNeeds;
  }

  function getTopNeedsV270(world, scope = 'GLOBAL', n = 5) {
    if (!world || !world.states) return [];
    if (!world.needsV270 || !world.needsV270.global || Object.keys(world.needsV270.global).length === 0) {
      computeWorldNeedsV270(world, { silent: true });
    }
    let sourceMap = world.needsV270.global;
    if (scope && scope !== 'GLOBAL' && world.states[scope]) {
      const st = world.states[scope];
      if (!st.needsV270 || Object.keys(st.needsV270).length === 0) {
        computeStateNeedsV270(world, st, { silent: true });
      }
      sourceMap = st.needsV270;
    }
    const arr = Object.values(sourceMap || {}).filter(Boolean);
    arr.sort((a, b) => (b.intensity * 0.6 + b.unmetPct * 0.4) - (a.intensity * 0.6 + a.unmetPct * 0.4));
    return arr.slice(0, Math.max(1, n || 5));
  }


  // -------------------------------------------------------------------------
  // Q3: ENTREPRENEURS, COMPANY NAMING POOLS, FOUNDING & LIFECYCLE
  // -------------------------------------------------------------------------

  // >= 12 prefixes + >= 12 nouns per sector group, zero digits
  const COMPANY_PREFIXES_BY_NEED_V270 = {
    ENERGY: ['สยามเพาเวอร์', 'เอเชียเอนเนอร์จี', 'โกลบอลปิโตร', 'ยูโรพาวเวอร์', 'แปซิฟิกฟิวเอล', 'แอตแลนติกออยล์', 'นอร์ธสตาร์แก๊ส', 'อินโดเพาเวอร์', 'ไพโอเนียร์เอนเนอร์จี', 'ซัมซุงเพาเวอร์', 'ไททันปิโตรเลียม', 'เมกะวัตต์โฮลดิ้ง', 'ออร่าเอนเนอร์จี', 'โซลาร์เพาเวอร์'],
    FOOD: ['กรีนฮาร์เวสต์', 'อกรีโกลบอล', 'เอเชียฟู้ดส์', 'นูทริคอร์ป', 'ไบโอเกรน', 'โกลเด้นฟาร์ม', 'ทรอปิคอลอกรี', 'ยูโรเกรน', 'ฟาร์มเทค', 'เพียวฟู้ดส์', 'รอยัลฮาร์เวสต์', 'ซันไรส์อกรี', 'โอเชียนฟู้ดส์', 'เนเจอร์คอร์ป'],
    SEMICONDUCTORS: ['ซิลิคอนคอร์', 'ควอนตัมชิป', 'นาโนเซมิ', 'เอเปกซ์เวเฟอร์', 'ไฮเปอเรียนลอจิก', 'ซินเนอร์จีเซมิ', 'อาร์คัสไมโคร', 'โนวาซิลิคอน', 'เพรสซิชันลิโธ', 'เซนทอร์เซมิ', 'ไพร์มฟาวน์ดรี', 'เวกเตอร์ไมโคร', 'แอสตราซิลิคอน', 'เน็กซัสชิป'],
    RARE_EARTHS: ['เทอร์ราไมนิ่ง', 'แรร์เอิร์ธคอร์ป', 'ลิเธียมโกลบอล', 'โคบอลต์เทค', 'นีโอไดเมียมเวิร์คส์', 'เมทัลลิกาไมน์', 'จีโอรีซอร์ส', 'คริติคอลมิเนอรัล', 'แอนเดียนไมนิ่ง', 'ออสเตรลิสแรร์', 'นอร์ดิกมิเนอรัล', 'ไททันออร์', 'ไพร์มเมทัล', 'สตราตาไมนิ่ง'],
    DEFENSE_EQUIPMENT: ['เอจิสดีเฟนส์', 'แวนการ์ดอาร์มาเมนท์', 'ไอรอนชิลด์', 'เซนทิเนลแอร์โรว์', 'แทคติคอลซิสเต็มส์', 'บัลลิสติกคอร์ป', 'อาร์เซนอลเทค', 'ดีเฟนเดอร์อุตสาหกรรม', 'ฟอร์เทรสอาร์มส์', 'ไททันแอโรสเปซ', 'พาลลาดินดีเฟนส์', 'สไตรเกอร์ไดนามิกส์', 'วาลคีรีอาร์มส์', 'ออร์บิทัลดีเฟนส์'],
    LOGISTICS_SHIPPING: ['ทรานส์โอเชียน', 'เมอริเดียนไลน์', 'โกลบอลเฟรท', 'แปซิฟิกมาริไทม์', 'ยูเรเซียโลจิสติกส์', 'แอตลาสคาร์โก', 'คอนติเนนทัลพอร์ต', 'เนวิเกเตอร์ชิปปิ้ง', 'ฮอไรซันเฟรท', 'เวกเตอร์ซัพพลาย', 'สวิฟต์ทรานสปอร์ต', 'สตาร์ไลน์มารีน', 'ไพร์มโลจิสติกส์', 'แองเคอร์ชิปปิ้ง'],
    RECONSTRUCTION: ['ฟีนิกซ์รีบิลด์', 'เมโทรคอนสตรัค', 'เออร์เบินรีสโตร์', 'ซิวิลเวิร์คส์', 'ไพโอเนียร์เอ็นจิเนียริ่ง', 'แกรนด์อินฟรา', 'บิลด์เทค', 'ยูไนเต็ดสตรัคเจอร์', 'คีย์สโตนรีบิลด์', 'ซัมมิตวิศวกรรม', 'เมกะสตรัคเจอร์', 'อสังหาริมทรัพย์ฟื้นฟู', 'โมเดิร์นซิตี้เวิร์คส์', 'เทอร์ราคอนสตรัค'],
    HOUSING_REFUGEE_SERVICES: ['เซฟเฮเวนโฮม', 'ซิตี้เชลเตอร์', 'คอมมูนิตี้บิลด์', 'ฮิวแมนแคร์เซอร์วิส', 'ฮอไรซันเฮาส์ซิ่ง', 'ยูนิटीลิฟวิ่ง', 'โกลบอลเชลเตอร์', 'โมดูลาร์โฮม', 'พีซเฮาส์ซิ่ง', 'นิวโฮปเซอร์วิส', 'เออร์เบินเนสต์', 'แฟมิลี่สเปซ', 'แคร์ลิฟวิ่ง', 'สวัสดิการที่พักอาศัย'],
    HEALTH: ['ไบโอเมดิกา', 'โนวาฟาร์มา', 'จีโนมเฮลธ์', 'ไลฟ์ไซเอนซ์', 'เมดิคอร์ป', 'เพียวไบโอเทค', 'แอดวานซ์เทอราพี', 'เฮลธ์การ์ด', 'ไพร์มเวชภัณฑ์', 'อิมมูโนเทค', 'แคร์ฟาร์มา', 'ไวทัลเมด', 'เซนทอร์ไบโอ', 'เมดิเทคโกลบอล'],
    FINANCE_CREDIT: ['แคปิตอลทรัสต์', 'เอเปกซ์ไฟแนนซ์', 'โกลบอลเครดิต', 'เมอริเดียนแบงก์', 'ฟินเทคเวนเจอร์', 'ไพร์มสภาพคล่อง', 'เวกเตอร์แคปิตอล', 'ซัมมิตอินเวสต์', 'โฮไรซันเครดิต', 'สตาร์ไฟแนนเชียล', 'แอสตราฟินเทค', 'แวนการ์ดแคปิตอล', 'ยูเนี่ยนเครดิต', 'เน็กซัสไฟแนนซ์'],
    AI_TECH_EDUCATION: ['ดีปมายด์แล็บส์', 'นิวรัลคอร์', 'ค็อกนิทิฟเอไอ', 'สมาร์ทเอ็ดเทค', 'ควอนตัมเลิร์นนิ่ง', 'ซินเนอร์จีเอไอ', 'ฟิวเจอร์อคาเดมีเทค', 'อินเทลลิเจนซ์ซิสเต็มส์', 'ออมนิเอไอ', 'ไซเบอร์เอ็ด', 'ลอจิกมายด์', 'เน็กซัสเอไอ', 'แอสตราค็อกนิทิฟ', 'ไพโอเนียร์เอไอ'],
    GREEN_ENERGY: ['อีโคโซลาร์', 'กรีนวินด์', 'คลีนฟิวเจอร์', 'คาร์บอนซีโร่', 'ไฮโดรเจนเพียว', 'ซันเพาเวอร์เทค', 'ไบโอเอิร์ธเอนเนอร์จี', 'ออโรร่าคลีน', 'เทอร์รากรีน', 'รีนิวเอเบิลคอร์ป', 'วินด์สตรีม', 'โซลาร์เน็กซัส', 'คลีนกริด', 'อีโคเพาเวอร์'],
    CYBER_INFO_SECURITY: ['ไซเบอร์ชิลด์', 'ซีโร่ทรัสต์', 'คริปโตการ์ด', 'ไฟร์วอลล์ไดนามิกส์', 'เซนทิเนลไซเบอร์', 'ควอนตัมซีเคียว', 'อาร์คัสอินโฟเซค', 'เน็กซัสดีเฟนส์ไซเบอร์', 'ไอออนซีเคียวริตี้', 'ดาร์กเทรซเทค', 'คอร์การ์ด', 'เวกเตอร์ไซเบอร์', 'ฟantomชิลด์', 'ซิทาเดลไซเบอร์'],
    CONSUMER_GOODS: ['เมกะรีเทล', 'โกลบอลมาร์ท', 'เพียวคอนซูเมอร์', 'ซิตี้กู๊ดส์', 'เอวรีเดย์ซัพพลาย', 'ไพร์มคอมเมิร์ซ', 'ยูไนเต็ดแบรนด์', 'สไมล์มาร์ท', 'แฟมิลี่กู๊ดส์', 'โมเดิร์นเทรด', 'ซันไชน์รีเทล', 'โฮมซัพพลาย', 'แกรนด์มาร์เก็ต', 'แวลูคอร์ป'],
    CONSTRUCTION_INFRA: ['ไททันอินฟรา', 'เมกะบิลด์', 'คอนติเนนทัลสตีล', 'ไฮเวย์คอร์ป', 'เมโทรเรลเวิร์คส์', 'บริดจ์แอนด์พอร์ต', 'เอเพกซ์คอนสตรัคชั่น', 'สกายไลน์เอ็นจิเนียริ่ง', 'แกรนด์ฟาวน์เดชัน', 'สตีลคอร์', 'ซิวิลเมกะ', 'ยูเนี่ยนอินฟรา', 'พารากอนบิลด์', 'คีย์สโตนอินฟรา'],
    MEDIA_ENTERTAINMENT: ['สตาร์ไลท์มีเดีย', 'โกลบอลสตรีม', 'ครีเอทีฟสตูดิโอ', 'วิชั่นบรอดแคสต์', 'เพพัลส์เอ็นเตอร์เทนเมนต์', 'ฮอไรซันมีเดีย', 'โนวาฟิล์ม', 'ดิจิทัลเวฟ', 'ออร่าคอนเทนต์', 'เมโทรเพรส', 'ซินเนอร์จีสตรีม', 'กาแล็กซีสตูดิโอ', 'ไพร์มมีเดีย', 'เน็กซัสคอนเทนต์']
  };

  const COMPANY_NOUNS_BY_NEED_V270 = {
    ENERGY: ['ปิโตรเลียมและพลังงาน', 'กริดแอนด์เพาเวอร์', 'สำรวจและผลิตปิโตรเลียม', 'เทคโนโลยีพลังงาน', 'คลังเชื้อเพลิงยุทธศาสตร์', 'โรงไฟฟ้าพลังความร้อน', 'เอนเนอร์จีโซลูชันส์', 'ระบบท่อส่งก๊าซ', 'พลังงานครบวงจร', 'เพาเวอร์ซิสเต็มส์', 'รีไฟเนอรีแอนด์แก๊ส', 'อินเตอร์เนชันแนลเอนเนอร์จี'],
    FOOD: ['อุตสาหกรรมเกษตรและอาหาร', 'ไบโออกรีเทค', 'แปรรูปอาหารครบวงจร', 'ฟู้ดซัพพลายเชน', 'โภชนาการและเมล็ดพันธุ์', 'เกษตรแม่นยำสูง', 'คลังธัญพืชยุทธศาสตร์', 'อโกรอินดัสทรี', 'ฟู้ดอินโนเวชัน', 'เกษตรยั่งยืน', 'โปรตีนและอาหารอนาคต', 'โกลบอลฟู้ดเน็กซัส'],
    SEMICONDUCTORS: ['ไมโครอิเล็กทรอนิกส์', 'เซมิคอนดักเตอร์ฟาวน์ดรี', 'เวเฟอร์แฟบริเคชัน', 'แอดวานซ์แพ็กเกจจิง', 'ชิปเซ็ตและโปรเซสเซอร์', 'ซิลิคอนโฟโตนิกส์', 'นาโนลิโธกราฟี', 'เซมิคอนดักเตอร์แล็บส์', 'ไอซีดีไซน์ซิสเต็มส์', 'ชิปประมวลผลความเร็วสูง', 'ไมโครชิปเทคโนโลยี', 'คอร์เซมิคอนดักเตอร์'],
    RARE_EARTHS: ['เหมืองแร่หายากและโลหะการ', 'สกัดแร่ยุทธศาสตร์', 'รีไฟน์นิ่งแอนด์มิเนอรัล', 'วัสดุแม่เหล็กถาวร', 'ลิเธียมและแร่แบตเตอรี่', 'ทรัพยากรธรณีขั้นสูง', 'เมทัลเลอร์จีคอร์ป', 'แร่ธาตุอุตสาหกรรม', 'คริติคอลแมททีเรียลส์', 'ไมนิ่งแอนด์ซัพพลาย', 'เพียวแรร์เอิร์ธ', 'สตราทีจิกมิเนอรัลส์'],
    DEFENSE_EQUIPMENT: ['อุตสาหกรรมป้องกันประเทศ', 'ระบบอาวุธและอากาศยาน', 'ยุทโธปกรณ์และยานเกราะ', 'ขีปนาวุธและเรดาร์', 'เทคโนโลยีการทหาร', 'ระบบป้องกันภัยทางอากาศ', 'ต่อเรือรบและโดรนยุทธวิธี', 'กระสุนและพลาธิการทหาร', 'แอโรสเปซแอนด์ดีเฟนส์', 'แทคติคอลอาร์มาเมนท์', 'ดีเฟนส์เอ็นจิเนียริ่ง', 'ระบบสงครามอิเล็กทรอนิกส์'],
    LOGISTICS_SHIPPING: ['เดินเรือทะเลและตู้คอนเทนเนอร์', 'โลจิสติกส์และท่าเรือน้ำลึก', 'ซัพพลายเชนระดับโลก', 'ขนส่งสินค้าข้ามทวีป', 'คลังสินค้าอัตโนมัติ', 'เฟรทฟอร์เวิร์ดดิ้ง', 'มาริไทม์ทรานสปอร์ต', 'โครงข่ายขนส่งยุทธศาสตร์', 'แอร์แอนด์ซีคาร์โก', 'โกลบอลชิปปิ้งไลน์', 'พอร์ตแมเนจเมนต์', 'อินเตอร์โมดัลโลจิสติกส์'],
    RECONSTRUCTION: ['วิศวกรรมบูรณะและฟื้นฟูเมือง', 'โครงสร้างพื้นฐานหลังวิกฤต', 'ซ่อมแซมโครงข่ายสาธารณูปโภค', 'โยธาธิการและฟื้นฟูเคหะ', 'รีคอนสตรัคชันกรุ๊ป', 'วิศวกรรมโครงสร้างเร่งด่วน', 'ฟื้นฟูนิคมอุตสาหกรรม', 'บูรณะสะพานและคมนาคม', 'พัฒนาเมืองใหม่หลังภัยพิบัติ', 'บิลด์แอนด์รีสโตร์', 'ซิวิลรีคัฟเวอรี', 'เออร์เบินรีเจเนอเรชัน'],
    HOUSING_REFUGEE_SERVICES: ['พัฒนาเคหะและที่พักพิง', 'ที่อยู่อาศัยสำเร็จรูป', 'บริหารศูนย์พักพิงและสวัสดิการ', 'เคหะชุมชนและบริการตั้งถิ่นฐาน', 'โซลูชันที่พักอาศัยฉุกเฉิน', 'พัฒนาเมืองและที่อยู่อาศัย', 'โมดูลาร์เชลเตอร์ซิสเต็มส์', 'บริการสังคมและเคหะสถาน', 'คอมมูนิตี้เฮาส์ซิ่ง', 'ระบบสาธารณูปโภคที่พักพิง', 'สมาร์ทลิฟวิ่งแอนด์เชลเตอร์', 'โฮมแอนด์รีเซ็ตเทิลเมนต์'],
    HEALTH: ['ชีวเภสัชกรรมและวัคซีน', 'เวชภัณฑ์และเครื่องมือแพทย์', 'ไบโอเทคโนโลยีทางการแพทย์', 'โรงพยาบาลและศูนย์วิจัยคลินิก', 'จีโนมิกส์และยารักษาโรค', 'ฟาร์มาซูติคอลแล็บส์', 'เมดิคัลซัพพลายเชน', 'นวัตกรรมสุขภาพครบวงจร', 'ไบโอซายน์อินดัสทรี', 'ผลิตยาและเวชภัณฑ์ฉุกเฉิน', 'เฮลธ์แคร์โซลูชันส์', 'คลินิกแอนด์เทอราพี'],
    FINANCE_CREDIT: ['บรรษัทเงินทุนและสินเชื่อ', 'ฟินเทคและระบบชำระเงิน', 'วาณิชธนกิจและบริหารสินทรัพย์', 'กองทุนโครงสร้างพื้นฐาน', 'เครดิตแอนด์แคปิตอล', 'สถาบันการเงินเอกชน', 'ดิจิทัลแบงก์กิ้ง', 'บริหารสภาพคล่องและพันธบัตร', 'เวนเจอร์แคปิตอลกรุ๊ป', 'ไฟแนนเชียลโซลูชันส์', 'ทรัสต์แอนด์ซีเคียวริตี้', 'อินเวสต์เมนต์โฮลดิ้ง'],
    AI_TECH_EDUCATION: ['ปัญญาประดิษฐ์และคลาวด์คอมพิวติ้ง', 'โมเดลภาษาและหุ่นยนต์อัตโนมัติ', 'เทคโนโลยีการศึกษาและแพลตฟอร์มดิจิทัล', 'ซูเปอร์คอมพิวติ้งแล็บส์', 'เอไอแอนด์ดาต้าซายน์', 'ค็อกนิทิฟซอฟต์แวร์', 'ศูนย์วิจัยอัลกอริทึมขั้นสูง', 'สมาร์ทเลิร์นนิ่งซิสเต็มส์', 'ระบบอัตโนมัติอุตสาหกรรม', 'นิวรัลเน็ตเวิร์กคอร์ป', 'ดิจิทัลอคาเดมี', 'เอ็นเตอร์ไพรส์เอไอ'],
    GREEN_ENERGY: ['พลังงานแสงอาทิตย์และกังหันลม', 'แบตเตอรี่กักเก็บพลังงานสะอาด', 'เทคโนโลยีดักจับคาร์บอน', 'ไฮโดรเจนสีเขียวและเชื้อเพลิงชีวภาพ', 'สมาร์ทกริดพลังงานหมุนเวียน', 'รีนิวเอเบิลเอนเนอร์จี', 'คลีนเทคอินดัสทรี', 'โซลูชันพลังงานยั่งยืน', 'โรงไฟฟ้าพลังงานสะอาด', 'กรีนเพาเวอร์ซิสเต็มส์', 'อีโคเอนเนอร์จีแล็บส์', 'ซีโร่เอมิชชันเทค'],
    CYBER_INFO_SECURITY: ['ความมั่นคงปลอดภัยไซเบอร์', 'ป้องกันโครงข่ายและเข้ารหัสควอนตัม', 'ข่าวกรองภัยคุกคามดิจิทัล', 'ซอฟต์แวร์ป้องกันข้อมูลยุทธศาสตร์', 'ไซเบอร์ดีเฟนส์ซิสเต็มส์', 'อินโฟเซคแอนด์คลาวด์การ์ด', 'ศูนย์เฝ้าระวังภัยคุกคามไซเบอร์', 'ซีเคียวริตี้โซลูชันส์', 'เน็กซัสไซเบอร์ชิลด์', 'ระบบตรวจสอบและป้องกันการเจาะระบบ', 'ดิจิทัลฟอร์เรนสิกส์', 'คริปโตกราฟีคอร์ป'],
    CONSUMER_GOODS: ['สินค้าอุปโภคบริโภคและค้าปลีก', 'เครือข่ายซูเปอร์มาร์เก็ตและกระจายสินค้า', 'อุตสาหกรรมของใช้ในครัวเรือน', 'อีคอมเมิร์ซและค้าปลีกสมัยใหม่', 'ซัพพลายสินค้าจำเป็น', 'คอนซูเมอร์โปรดักส์กรุ๊ป', 'โกลบอลเทรดแอนด์รีเทล', 'บรรจุภัณฑ์และสินค้าอุปโภค', 'ดิสทริบิวชันแอนด์มาร์ท', 'ไลฟ์สไตล์แอนด์กู๊ดส์', 'เมกะสโตร์โฮลดิ้ง', 'คอมเมิร์ซเน็กซัส'],
    CONSTRUCTION_INFRA: ['วิศวกรรมก่อสร้างและโครงสร้างพื้นฐาน', 'ระบบราง ท่าเรือ และทางหลวง', 'อุตสาหกรรมเหล็กและวัสดุก่อสร้าง', 'รับเหมาก่อสร้างเมกะโปรเจกต์', 'พัฒนาเขตเศรษฐกิจและนิคมอุตสาหกรรม', 'อินฟราสตรัคเจอร์โฮลดิ้ง', 'ซิวิลแอนด์สตรัคเจอรัล', 'เมโทรแอนด์บริดจ์เวิร์คส์', 'คอนสตรัคชันโซลูชันส์', 'วิศวกรรมอุโมงค์และเขื่อน', 'แกรนด์บิลเดอร์คอร์ป', 'สตีลแอนด์ซีเมนต์'],
    MEDIA_ENTERTAINMENT: ['สื่อสารมวลชนและแพลตฟอร์มสตรีมมิ่ง', 'สตูดิโอภาพยนตร์และดิจิทัลคอนเทนต์', 'เครือข่ายสำนักข่าวและสิ่งพิมพ์', 'อุตสาหกรรมบันเทิงและเกมออนไลน์', 'ครีเอทีฟมีเดียโฮลดิ้ง', 'บรอดแคสติ้งแอนด์พับลิชชิ่ง', 'ดิจิทัลเอ็นเตอร์เทนเมนต์', 'โกลบอลคอนเทนต์เน็ตเวิร์ก', 'มีเดียเทคแอนด์สตูดิโอ', 'อินเตอร์แอคทีฟเอ็นเตอร์เทนเมนต์', 'เพรสแอนด์มีเดียกรุ๊ป', 'คัลเจอร์แอนด์สตรีม']
  };

  const BUSINESS_FOUNDING_TEMPLATES_V270 = [
    '🏭🚀 [ก่อตั้งบริษัทใหม่รับวิกฤตขาดแคลน!] {actor} ควักทุนส่วนตัวและระดมทุนก่อตั้ง "{company}" ใน {state} ด้วยทุนจดทะเบียน ${capitalB}B เพื่อตอบสนองความต้องการด้าน{need} (ความขาดแคลน {intensity}/100) เพราะ{reason}',
    '🏭💡 [ผู้ประกอบการสายเลือดใหม่พลิกวิกฤตเป็นโอกาส] {actor} เปิดตัวบริษัท "{company}" ณ {city} แห่ง {state} (ทุนประเดิม ${capitalB}B) มุ่งแก้ปัญหาขาดแคลน{need}ที่พุ่งแตะ {intensity}/100 เพราะ{reason}',
    '🏭📈 [ทุนเอกชนบุกตลาดยุทธศาสตร์] "{company}" ก่อตั้งขึ้นใน {state} โดย {actor} ด้วยเม็ดเงินลงทุน ${capitalB}B เพื่ออุดช่องว่างอุปทานด้าน{need} (ระดับความต้องการ {intensity}/100) เพราะ{reason}',
    '🏭⚡ [สตาร์ทอัพยุทธศาสตร์ถือกำเนิด!] {actor} จับมือกลุ่มทุนตั้ง "{company}" ใน {state} ระดมทุนเริ่มต้น ${capitalB}B รุกอุตสาหกรรม{need} (ดัชนีความต้องการ {intensity}/100) เพราะ{reason}',
    '🏭🛠️ [ปั้นอาณาจักรธุรกิจใหม่ใน {state}] {actor} ก่อตั้ง "{company}" ด้วยทุน ${capitalB}B ณ มหานคร{city} เพื่อรองรับอุปสงค์ด้าน{need}ที่สูงถึง {intensity}/100 เพราะ{reason}',
    '🏭🌐 [เอกชนขานรับความต้องการของประเทศ] {actor} ประกาศตั้ง "{company}" ใน {state} (ทุน ${capitalB}B) เข้าเสริมกำลังการผลิตด้าน{need} หลังดัชนีขาดแคลนอยู่ที่ {intensity}/100 เพราะ{reason}',
    '🏭🏛️ [จากเครือข่ายสู่อาณาจักรธุรกิจ] {actor} ก่อตั้งบริษัท "{company}" ใน {state} ด้วยเงินทุน ${capitalB}B เพื่อรุกตลาด{need}ที่มีความต้องการสูงถึง {intensity}/100 เพราะ{reason}',
    '🏭🔥 [เปิดฉากทุนใหม่แก้อุปทานตึงตัว] {actor} ทุ่มทุนก่อตั้ง "{company}" ใน {state} มูลค่า ${capitalB}B เพื่อชิงส่วนแบ่งตลาด{need} (ความต้องการ {intensity}/100) เพราะ{reason}',
    '🏭💎 [กำเนิดหัวหอกอุตสาหกรรมใหม่] "{company}" ภายใต้การนำของ {actor} เปิดดำเนินการใน {state} ด้วยทุน ${capitalB}B มุ่งตอบโจทย์{need} (ระดับ {intensity}/100) เพราะ{reason}',
    '🏭🧭 [ย้ายฐาน-ตั้งบริษัทใหม่รับจังหวะเศรษฐกิจ] {actor} ก่อตั้ง "{company}" ใน {state} ด้วยทุนเริ่มต้น ${capitalB}B เพื่อผลิตและให้บริการด้าน{need} (ดัชนี {intensity}/100) เพราะ{reason}'
  ];

  const BUSINESS_LIFECYCLE_TEMPLATES_V270 = {
    IPO: [
      '📈🔔 [ระฆังตลาดหลักทรัพย์ดังกระหึ่ม!] {actor} นำบริษัท "{company}" แห่ง {state} เข้าจดทะเบียนขายหุ้น IPO สำเร็จ ดันมูลค่าทุนทะยานสู่ ${capitalB}B หลังเติบโตจากตลาด{need} (ความต้องการ {intensity}/100) เพราะ{reason}',
      '📈💎 [ยูนิคอร์นทะยานสู่กระดานหุ้น!] "{company}" โดย {actor} ใน {state} ระดมทุนมหาศาลผ่านการทำ IPO ดันทุนจดทะเบียนแตะ ${capitalB}B จากความสำเร็จในภาค{need} ({intensity}/100) เพราะ{reason}',
      '📈🏛️ [หุ้นน้องใหม่ร้อนแรงแห่งปี] {actor} พา "{company}" เข้าตลาดหลักทรัพย์ใน {state} ด้วยมูลค่าทุน ${capitalB}B ตอกย้ำความเป็นผู้นำด้าน{need} ({intensity}/100) เพราะ{reason}'
    ],
    MERGER: [
      '🤝🏢 [ดีลควบรวมกิจการสะเทือนวงการ!] {actor} ซีอีโอแห่ง "{company}" ใน {state} เข้าซื้อและควบรวมกิจการ "{targetCompany}" รวมฐานทุนเป็น ${capitalB}B เพื่อครองตลาด{need} (ดัชนี {intensity}/100) เพราะ{reason}',
      '🤝📊 [กินรวบห่วงโซ่อุปทาน{need}] "{company}" โดย {actor} ปิดดีลควบรวม "{targetCompany}" ใน {state} ดันขนาดทุนรวมแตะ ${capitalB}B (ความต้องการตลาด {intensity}/100) เพราะ{reason}',
      '🤝⚡ [ผนึกกำลังทุนใหญ่แห่ง {state}] {actor} นำ "{company}" ควบรวมกิจการกับ "{targetCompany}" สำเร็จ หนุนทุนรวมเป็น ${capitalB}B รองรับความต้องการ{need} ({intensity}/100) เพราะ{reason}'
    ],
    BANKRUPTCY: [
      '💥📉 [ล้มละลายสะเทือนตลาดการเงิน!] บริษัท "{company}" ใน {state} ที่บริหารโดย {actor} ประสบภาวะขาดสภาพคล่องอย่างหนักจนต้องยื่นล้มละลาย (ทุนคงเหลือ ${capitalB}B, อุตสาหกรรม{need} {intensity}/100) เพราะ{reason}',
      '💥🏦 [ปิดฉากทุนใหญ่หนี้ท่วม!] "{company}" ของ {actor} ใน {state} ล้มละลายอย่างเป็นทางการ ทิ้งภาระหนี้และเลิกจ้างพนักงานท่ามกลางตลาด{need} ({intensity}/100, มูลค่าซากกิจการ ${capitalB}B) เพราะ{reason}',
      '💥⚠️ [ฟองสบู่แตกในภาค{need}] {actor} ไม่สามารถประคอง "{company}" ใน {state} ไว้ได้หลังความสามารถชำระหนี้ดิ่งเหว (ทุน ${capitalB}B, ความต้องการ {intensity}/100) เพราะ{reason}'
    ],
    NATIONALIZATION: [
      '🏛️⚖️ [รัฐสั่งยึดกิจการเข้าเป็นของแผ่นดิน!] รัฐบาล {state} ออกคำสั่งโอนกิจการ "{company}" (มูลค่า ${capitalB}B ในภาค{need} ดัชนี {intensity}/100) ที่ก่อตั้งโดย {actor} เข้าเป็นรัฐวิสาหกิจ เพราะ{reason}',
      '🏛️🔒 [แปรรูปย้อนกลับสู่รัฐวิสาหกิจ] "{company}" (ทุน ${capitalB}B) ใน {state} ถูกยึดโอนกรรมสิทธิ์จาก {actor} เข้าสู่มือรัฐเพื่อควบคุมอุปทาน{need} ({intensity}/100) เพราะ{reason}'
    ],
    RELOCATION: [
      '✈️🏢 [ทุนหนีความเสี่ยงย้ายฐานข้ามประเทศ!] {actor} ตัดสินใจย้ายสำนักงานใหญ่และฐานการผลิตของ "{company}" (ทุน ${capitalB}B ด้าน{need} ดัชนี {intensity}/100) ไปยัง {state} เพราะ{reason}',
      '✈️🌐 [อพยพฐานทุนสู่ดินแดนปลอดภัย] "{company}" (มูลค่า ${capitalB}B) ภายใต้การนำของ {actor} ย้ายฐานกิจการด้าน{need} ({intensity}/100) เข้าสู่ {state} เพราะ{reason}'
    ],
    SUCCESSION: [
      '👔🔄 [ผลัดใบผู้นำอาณาจักรธุรกิจ] "{company}" (ทุน ${capitalB}B ด้าน{need} ดัชนี {intensity}/100) ใน {state} แต่งตั้ง {actor} ขึ้นดำรงตำแหน่งซีอีโอคนใหม่ เพราะ{reason}'
    ]
  };

  function generateCompanyNameV270(world, needId, stateId, rngInstance = null) {
    const rng = rngInstance || new SeededRNG(((world.seed || 2026) + (world.tick || 1) * 3571) >>> 0);
    const prefixes = COMPANY_PREFIXES_BY_NEED_V270[needId] || COMPANY_PREFIXES_BY_NEED_V270.CONSUMER_GOODS;
    const nouns = COMPANY_NOUNS_BY_NEED_V270[needId] || COMPANY_NOUNS_BY_NEED_V270.CONSUMER_GOODS;
    const st = world && world.states && world.states[stateId];
    const stShort = st ? String(st.name || stateId).replace(/[0-9]/g, '').trim().slice(0, 14) : 'โกลบอล';

    const existingNames = new Set((world.companies || []).map((c) => c && c.name).filter(Boolean));
    const suffixes = ['คอร์ปอเรชั่น', 'โฮลดิ้งส์', 'กรุ๊ป', 'อินเตอร์เนชันแนล', 'เอนเตอร์ไพรส์', 'ซิสเต็มส์', 'เวนเจอร์ส', 'พาร์ทเนอร์ส'];

    for (let attempt = 0; attempt < 60; attempt++) {
      const p = prefixes[(attempt + rng.int(0, prefixes.length - 1)) % prefixes.length];
      const n = nouns[(attempt * 3 + rng.int(0, nouns.length - 1)) % nouns.length];
      let candidate = attempt < 24
        ? `${p} ${n}`
        : (attempt < 42 ? `${p}${stShort} ${n}` : `${p} ${n} ${suffixes[attempt % suffixes.length]}`);
      candidate = candidate.replace(/[0-9]/g, '').replace(/\s+/g, ' ').trim();
      if (candidate && !existingNames.has(candidate)) {
        return candidate;
      }
    }
    const alpha = ['ก', 'ข', 'ค', 'ง', 'จ', 'ฉ', 'ช', 'ซ', 'ฌ', 'ญ', 'ฎ', 'ฏ'];
    const fallback = `${prefixes[0]} ${nouns[0]} (${stShort} ${alpha[(world.companies?.length || 0) % alpha.length]})`.replace(/[0-9]/g, '');
    return fallback;
  }

  function entrepreneurScoreV270(world, npc) {
    if (!npc || !npc.alive) return { eligible: false, score: 0, archetype: 'NONE', reasonsTh: [] };
    const age = npc.age || 35;
    if (age < 21) return { eligible: false, score: 0, archetype: 'YOUTH', reasonsTh: ['อายุยังไม่บรรลุเกณฑ์ผู้ก่อตั้งกิจการ'] };

    const house = (npc.kinV250 && npc.kinV250.houseId && world?.kinV250?.houses)
      ? world.kinV250.houses[npc.kinV250.houseId]
      : null;
    const houseWealthShare = house ? (house.wealthM || 0) * 0.20 : 0;
    const effWealthM = (npc.wealthM ?? 18) + houseWealthShare;
    if (effWealthM < 15) {
      return { eligible: false, score: 0, archetype: 'LOW_CAPITAL', reasonsTh: ['ทุนสำรองส่วนตัวและตระกูลต่ำกว่าเกณฑ์ขั้นต่ำ $15M'] };
    }

    const p = npc.personality || {};
    const k = npc.knowledge || {};
    const ambition = p.ambition ?? 55;
    const opportunism = p.opportunism ?? p.ambition ?? 50;
    const econKnow = k.economics ?? 50;
    const adminKnow = k.administration ?? 50;
    const st = world && world.states ? world.states[npc.stateId] : null;
    const atWar = st && typeof getWarsOf === 'function' ? getWarsOf(world, st.id).length > 0 : false;

    let bonus = 0;
    let archetype = 'GENERAL_INVESTOR';
    const reasonsTh = [];

    if (npc.track === 'business' || npc.occupationTrack === 'business' || npc.positionId === 'CEO_DIRECTOR') {
      bonus += 22;
      archetype = 'BUSINESS_EXECUTIVE';
      reasonsTh.push('มีประสบการณ์ตรงในสายบริหารธุรกิจและอุตสาหกรรม');
    }
    if (npc.retired || npc._scandalFallenV240 || npc._forcedOutV270) {
      bonus += 18;
      archetype = 'FALLEN_OFFICIAL';
      reasonsTh.push('อดีตผู้ดำรงตำแหน่งทางการเมือง/ข้าราชการที่ผันตัวสู่ภาคเอกชนพร้อมสายสัมพันธ์');
    }
    if (npc.track === 'military' && (npc.retired || ambition >= 68)) {
      bonus += 14;
      if (archetype === 'GENERAL_INVESTOR') archetype = 'EX_GENERAL';
      reasonsTh.push('นายทหารที่มีเครือข่ายการจัดซื้อจัดจ้างด้านความมั่นคง');
    }
    if (npc._isDefectorV240 || (world?.defectionV240?.defectors || []).some((d) => d.npcId === npc.id)) {
      bonus += 16;
      archetype = 'EXILE_FINANCIER';
      reasonsTh.push('ผู้แปรพักตร์/ลี้ภัยที่มีทุนและข้อมูลเชิงลึกข้ามชาติ');
    }
    if (house && (house.type === 'NOBLE' || house.type === 'OLIGARCH' || house.type === 'POLITICAL' || house.type === 'ROYAL')) {
      bonus += 14;
      if (archetype === 'GENERAL_INVESTOR') archetype = 'HOUSE_HEIR';
      reasonsTh.push(`ได้รับการหนุนหลังจาก${house.name} (มั่งคั่ง ${Math.round(house.wealthM || 0)}M)`);
    }
    if (atWar && (ambition >= 65 || opportunism >= 65)) {
      bonus += 12;
      if (archetype === 'GENERAL_INVESTOR') archetype = 'WAR_PROFITEER';
      reasonsTh.push('เล็งเห็นโอกาสทำกำไรจากความต้องการยุทโธปกรณ์และเสบียงในภาวะสงคราม');
    }
    if (st && (st.migrationV230?.hostedM || 0) >= 0.25 && (npc.intelligence || 60) >= 65) {
      bonus += 8;
      if (archetype === 'GENERAL_INVESTOR') archetype = 'SKILLED_MIGRANT';
      reasonsTh.push('ใช้ทักษะเฉพาะทางและแรงงานอพยพสร้างธุรกิจขนาดกลาง');
    }
    if (npc.partyId && world?.partyV260?.parties?.[npc.partyId]?.status === 'RULING') {
      bonus += 10;
      reasonsTh.push('มีสายสัมพันธ์ใกล้ชิดพรรครัฐบาลหนุนหลังด้านนโยบาย');
    }

    const baseScore = ambition * 0.30 + opportunism * 0.20 + econKnow * 0.25 + adminKnow * 0.10 + Math.min(25, Math.log10(Math.max(10, effWealthM)) * 10);
    const totalScore = clamp(Math.round(baseScore + bonus), 0, 100);
    if (reasonsTh.length === 0) {
      reasonsTh.push(`มีความมั่งคั่ง ${Math.round(effWealthM)}M และความรู้เศรษฐศาสตร์ (${Math.round(econKnow)}/100)`);
    }

    return {
      eligible: totalScore >= 52,
      score: totalScore,
      effWealthM: +effWealthM.toFixed(2),
      archetype,
      reasonsTh
    };
  }

  function computeOpportunityScoreV270(world, npc, needId, stateId) {
    if (!world || !world.states || !world.states[stateId]) {
      return { score: 0, risk: 100, policyTailwind: 0, reasonsTh: ['ไม่พบรัฐเป้าหมาย'] };
    }
    const st = world.states[stateId];
    if (!st.needsV270 || !st.needsV270[needId]) {
      computeStateNeedsV270(world, st, { silent: true });
    }
    const need = (st.needsV270 && st.needsV270[needId]) || { intensity: 35, unmetPct: 35, nameTh: needId };

    // 1. skillFit (0..100)
    const k = (npc && npc.knowledge) || {};
    const p = (npc && npc.personality) || {};
    let skillFit = ((k.economics ?? 55) * 0.45 + (k.administration ?? 55) * 0.30 + (npc?.intelligence ?? 60) * 0.25);
    if (needId === 'DEFENSE_EQUIPMENT' || needId === 'LOGISTICS_SHIPPING' || needId === 'CYBER_INFO_SECURITY') {
      skillFit = Math.max(skillFit, ((k.military ?? 50) * 0.55 + (k.logistics ?? 50) * 0.45));
    }
    if (npc && (npc.track === 'business' || npc.occupationTrack === 'business')) skillFit = Math.min(100, skillFit + 15);

    // 2. capitalFit (0..100)
    const house = (npc?.kinV250?.houseId && world.kinV250?.houses) ? world.kinV250.houses[npc.kinV250.houseId] : null;
    const effWealthM = (npc?.wealthM ?? 25) + (house ? (house.wealthM || 0) * 0.2 : 0);
    const capitalFit = clamp(Math.round(Math.min(100, 25 + Math.sqrt(Math.max(0, effWealthM)) * 4.2)), 10, 100);

    // 3. connections (0..100)
    const relCount = Array.isArray(npc?.relationships) ? npc.relationships.length : 0;
    const sameStateBonus = npc && npc.stateId === stateId ? 25 : 0;
    const partyBonus = (npc?.partyId && st.partySystemV260?.rulingPartyId === npc.partyId) ? 25 : 0;
    const connections = clamp(Math.round(30 + relCount * 4 + sameStateBonus + partyBonus + ((npc?.realInfluence || 40) * 0.25)), 10, 100);

    // 4. policyTailwind (-40..+100)
    let policyTailwind = 35;
    const enactedLaws = (st.legislationV230 && Array.isArray(st.legislationV230.enactedLaws))
      ? st.legislationV230.enactedLaws
      : ((st.legislationV230 && Array.isArray(st.legislationV230.enacted)) ? st.legislationV230.enacted : []);
    for (let i = 0; i < enactedLaws.length; i++) {
      const lid = String(enactedLaws[i]?.lawId || enactedLaws[i]?.id || '');
      if ((lid.includes('SOVEREIGN_AI_GREEN_TRANSITION') || lid.includes('LAW_STRATEGIC_CHIPS_SUBSIDY')) && (needId === 'SEMICONDUCTORS' || needId === 'AI_TECH_EDUCATION' || needId === 'GREEN_ENERGY')) {
        policyTailwind += 28;
      }
      if (lid.includes('CORPORATE_DEREGULATION_SEZ')) {
        policyTailwind += 22;
      }
      if ((lid.includes('LAW_DEFENSE_POWERS_CONSCRIPTION') || lid.includes('LAW_SUPREME_EXECUTIVE_CONSOLIDATION') || lid.includes('MILITARY_CONSOLIDATION')) && needId === 'DEFENSE_EQUIPMENT') {
        policyTailwind += 24;
      }
      if ((lid.includes('LAW_NATIONALIZE_RARE_EARTH_ENERGY') || lid.includes('STRATEGIC_RESOURCE_EXPORT_CONTROL')) && (needId === 'RARE_EARTHS' || needId === 'ENERGY')) {
        policyTailwind += 16;
      }
      if (lid.includes('WEALTH_TAX_WELFARE')) {
        policyTailwind -= 18;
      }
      if (lid.includes('NATIONALIZ')) {
        policyTailwind -= 25;
      }
    }
    const rulingParty = (st.partySystemV260?.rulingPartyId && world.partyV260?.parties)
      ? world.partyV260.parties[st.partySystemV260.rulingPartyId]
      : null;
    if (rulingParty && rulingParty.axes) {
      policyTailwind += Math.round((rulingParty.axes.economic || 0) * 0.22);
    }
    if (st.budgetAllocation) {
      if (needId === 'DEFENSE_EQUIPMENT' && st.budgetAllocation.military > 0.30) policyTailwind += 14;
      if ((needId === 'CONSTRUCTION_INFRA' || needId === 'RECONSTRUCTION') && st.budgetAllocation.infrastructure > 0.28) policyTailwind += 14;
      if (needId === 'AI_TECH_EDUCATION' && st.budgetAllocation.education > 0.26) policyTailwind += 14;
    }
    policyTailwind = clamp(policyTailwind, -40, 100);

    // 5. risk (sanctions + seizure/nationalisation + war damage + currency instability + high interest rate)
    const activeSanctions = (world.tradeWarV230 && Array.isArray(world.tradeWarV230.measures))
      ? world.tradeWarV230.measures.filter((m) => m && m.targetId === stateId && m.status === 'ACTIVE')
      : [];
    const maxSanctionLv = activeSanctions.reduce((mx, m) => Math.max(mx, m.level || 1), 0);
    const hasNatLaw = enactedLaws.some((l) => String(l?.lawId || l?.id || '').includes('NATIONALIZ'));
    const isAuthRegime = ['Authoritarian', 'Military_Junta', 'Communist', 'One_Party', 'Absolute_Monarchy'].includes(st.regimeCategory);
    const wars = typeof getWarsOf === 'function' ? getWarsOf(world, stateId) : [];
    const cb = st.centralBank || {};
    const ratePct = cb.interestRatePct ?? 3.5;
    const currStab = cb.currencyStability ?? 78;

    const sanctionRisk = maxSanctionLv * 4.5 + activeSanctions.length * 2.5;
    const seizureRisk = (hasNatLaw ? 18 : 0) + (isAuthRegime ? 6 : 0) + (st._seizureRiskAddV270 || 0);
    const warRisk = (needId === 'DEFENSE_EQUIPMENT' || needId === 'RECONSTRUCTION')
      ? wars.length * 2.0
      : wars.length * 7.5;
    const currencyRisk = Math.max(0, (80 - currStab) * 0.22);
    const rateRisk = Math.max(0, (ratePct - 3.5) * 2.2);

    const baseRisk = clamp(+(sanctionRisk + seizureRisk + warRisk + currencyRisk + rateRisk).toFixed(2), 0, 95);
    // Wave 4: Wire founder's mind & personality into perceived risk and entrepreneurial appetite
    const m = npc && npc.mind ? npc.mind : null;
    const riskTol = m && m.traits ? (m.traits.risk ?? 50) : (100 - (p.caution ?? 50));
    const ambVal = m && m.traits ? (m.traits.ambition ?? 55) : (p.ambition ?? 55);
    const prosVal = m && m.values ? (m.values.prosperity ?? 14) : 14;
    const econId = m && m.ideology6 ? (m.ideology6.econ ?? 0) : 0;
    const stressVal = m && m.affect ? (m.affect.stress ?? 25) : 25;
    // Bold founders tolerate more risk; cautious/stressed founders perceive higher risk
    const riskPerceptionMult = clamp(1.18 - (riskTol / 100) * 0.36 + Math.max(0, stressVal - 55) * 0.003, 0.78, 1.28);
    const risk = clamp(+(baseRisk * riskPerceptionMult).toFixed(2), 0, 95);
    const mindAppetiteBonus = clamp(
      (ambVal - 50) * 0.12 + (prosVal - 14) * 0.35 + (econId * 0.05) - Math.max(0, stressVal - 65) * 0.15,
      -10,
      12
    );

    const rawScore =
      need.intensity * 0.35 +
      need.unmetPct * 0.25 +
      skillFit * 0.15 +
      capitalFit * 0.10 +
      connections * 0.05 +
      policyTailwind * 0.10 +
      mindAppetiteBonus -
      risk;

    const score = +(clamp(rawScore, -20, 100)).toFixed(2);
    const reasonsTh = [
      `ความต้องการ${need.nameTh || needId} อยู่ที่ ${need.intensity}/100 (ช่องว่างอุปทาน ${need.unmetPct}%)`,
      ...(policyTailwind >= 45 ? [`แรงหนุนนโยบายและกฎหมายเอื้อต่อการลงทุน (+${Math.round(policyTailwind)})`] : []),
      ...(risk >= 35 ? [`ความเสี่ยงมหภาค/ดอกเบี้ย/คว่ำบาตรอยู่ที่ ${Math.round(risk)}`] : [`ความเสี่ยงการลงทุนต่ำ (${Math.round(risk)}) เอื้อต่อการขยายกิจการ`])
    ];

    return {
      score,
      needIntensity: need.intensity,
      unmetPct: need.unmetPct,
      skillFit: Math.round(skillFit),
      capitalFit: Math.round(capitalFit),
      connections: Math.round(connections),
      policyTailwind: Math.round(policyTailwind),
      risk,
      stateId,
      needId,
      reasonsTh
    };
  }

  function findBestEntrepreneurOpportunityV270(world, npc) {
    if (!world || !npc || !world.states) return null;
    const homeSt = world.states[npc.stateId];
    if (!homeSt || homeSt.isExiled) return null;
    if (!homeSt.needsV270) computeStateNeedsV270(world, homeSt, { silent: true });

    // Evaluate top 3 unmet needs of home state
    let topHomeNeeds = [];
    for (let i = 0; i < NEEDS_CATALOGUE_V270.length; i++) {
      const nid = NEEDS_CATALOGUE_V270[i].id;
      const sn = homeSt.needsV270 && homeSt.needsV270[nid];
      if (sn && sn.unmetPct >= 15) topHomeNeeds.push(sn);
    }
    topHomeNeeds.sort((a, b) => (b.intensity * 0.6 + b.unmetPct * 0.4) - (a.intensity * 0.6 + a.unmetPct * 0.4));

    let bestHome = null;
    const limit = Math.min(3, topHomeNeeds.length);
    for (let i = 0; i < limit; i++) {
      const nid = topHomeNeeds[i].id;
      const ev = computeOpportunityScoreV270(world, npc, nid, homeSt.id);
      if (!bestHome || ev.score > bestHome.score) {
        bestHome = { ...ev, isAbroad: false };
      }
    }

    // Check abroad relocation founding when home risk > 60 across safe hub states
    const homeCheck = bestHome || computeOpportunityScoreV270(world, npc, 'SEMICONDUCTORS', homeSt.id);
    if (homeCheck && homeCheck.risk > 60) {
      const atWarSet = new Set();
      (world.wars || []).forEach((w) => { if (w && w.status !== 'Ended') { atWarSet.add(w.attackerId); atWarSet.add(w.defenderId); } });
      const hubStates = Object.values(world.states)
        .filter((s) => s && !s.isExiled && s.id !== homeSt.id && (s.stability || 0) >= 75 && (s.centralBank?.inflationPct ?? 3) < 8 && !atWarSet.has(s.id))
        .sort((a, b) => ((b.stability || 0) + (b.gdpB || 0) * 0.002) - ((a.stability || 0) + (a.gdpB || 0) * 0.002))
        .slice(0, 8);
      for (let i = 0; i < hubStates.length; i++) {
        const stB = hubStates[i];
        if (!stB || stB.isExiled || stB.id === homeSt.id) continue;
        if (!stB.needsV270) computeStateNeedsV270(world, stB, { silent: true });
        const nidB = homeCheck.needId || 'SEMICONDUCTORS';
        const snB = (stB.needsV270 && stB.needsV270[nidB] && stB.needsV270[nidB].unmetPct >= 15)
          ? stB.needsV270[nidB]
          : Object.values(stB.needsV270 || {}).find((n) => n && n.unmetPct >= 15);
        if (!snB) continue;
        const evB = computeOpportunityScoreV270(world, npc, snB.id, stB.id);
        if (evB.score >= homeCheck.score + 20) {
          return {
            ...evB,
            isAbroad: true,
            homeStateId: homeSt.id,
            homeScore: homeCheck.score,
            homeRisk: homeCheck.risk,
            reasonsTh: [
              `ย้ายฐานทุนจาก ${homeSt.name} (ความเสี่ยงสูง ${Math.round(homeCheck.risk)}) ไปยัง ${stB.name} ที่มีโอกาสสูงกว่า (+${(evB.score - homeCheck.score).toFixed(1)} คะแนน)`,
              ...evB.reasonsTh
            ]
          };
        }
      }
    }

    return bestHome;
  }

  function ensureEntrepreneurStateV270(world) {
    if (!world) return;
    if (!world.entrepreneurV270) {
      world.entrepreneurV270 = {
        nextSeq: 1,
        evalCursor: 0,
        monthFoundings: 0,
        lastMonthBucket: -1,
        yearFoundingsByState: {},
        lastYearBucket: world.year || 2026,
        foundedFeed: [],
        archive: [],
        candidateQueue: [],
        stats: {
          founded: 0,
          ipos: 0,
          mergers: 0,
          bankruptcies: 0,
          nationalisations: 0,
          relocations: 0,
          poachings: 0
        }
      };
    }
    if (!Array.isArray(world.actionLedgerV270)) world.actionLedgerV270 = [];
  }

  function foundCompanyV270(world, founderNpcOrId, stateId, needId, opts = {}) {
    if (!world || !world.states) return { ok: false, reason: 'ไม่พบข้อมูลโลก' };
    ensureEntrepreneurStateV270(world);
    const ent = world.entrepreneurV270;
    const rng = opts.rng || new SeededRNG(((world.seed || 2026) + (world.tick || 1) * 4099 + ent.nextSeq * 97) >>> 0);

    const founder = typeof founderNpcOrId === 'object' ? founderNpcOrId : (world.npcs ? world.npcs[founderNpcOrId] : null);
    if (!founder || !founder.alive) return { ok: false, reason: 'ไม่พบตัวละครผู้ก่อตั้งที่มีชีวิต' };

    const st = world.states[stateId || founder.stateId];
    if (!st || st.isExiled) return { ok: false, reason: 'ไม่พบรัฐเป้าหมายที่สามารถจดทะเบียนบริษัทได้' };

    // Reset monthly / yearly counters when bucket changes
    const curMonthBucket = Math.floor((world.tick || 0) / 30);
    if (ent.lastMonthBucket !== curMonthBucket) {
      ent.lastMonthBucket = curMonthBucket;
      ent.monthFoundings = 0;
    }
    if (ent.lastYearBucket !== (world.year || 2026)) {
      ent.lastYearBucket = world.year || 2026;
      ent.yearFoundingsByState = {};
    }

    // Hard caps: <= 220 total companies, <= 4/month worldwide, <= 3/state/year
    if (!Array.isArray(world.companies)) world.companies = [];
    if (world.companies.length >= 220) {
      return { ok: false, reason: 'จำนวนบริษัททั่วโลกแตะเพดานสูงสุด 220 แห่งแล้ว' };
    }
    if (!opts.ignoreRateLimits) {
      if (ent.monthFoundings >= 4) {
        return { ok: false, reason: 'โควตาการก่อตั้งบริษัทใหม่ทั่วโลกประจำเดือนเต็มแล้ว (4 แห่ง/เดือน)' };
      }
      if ((ent.yearFoundingsByState[st.id] || 0) >= 3) {
        return { ok: false, reason: `โควตาการก่อตั้งบริษัทใหม่ใน ${st.name} ประจำปีเต็มแล้ว (3 แห่ง/ปี)` };
      }
    }

    if (!st.needsV270 || !st.needsV270[needId]) {
      computeStateNeedsV270(world, st, { silent: true });
    }
    const needMeta = NEEDS_CATALOGUE_V270.find((n) => n.id === needId) || NEEDS_CATALOGUE_V270[0];
    const needObj = (st.needsV270 && st.needsV270[needMeta.id]) || { intensity: 55, unmetPct: 45, nameTh: needMeta.nameTh };

    if (!opts.force && (needObj.unmetPct || 0) < 15) {
      return { ok: false, reason: `ช่องว่างอุปทานด้าน${needMeta.nameTh}ต่ำกว่าเกณฑ์ขั้นต่ำ 15% (${needObj.unmetPct}%)` };
    }

    const needIntensityBefore = needObj.intensity;
    const unmetPctBefore = needObj.unmetPct;

    // Choose city in state
    const stCities = (st.cities || []).map((cid) => world.cities && world.cities[cid]).filter(Boolean);
    stCities.sort((a, b) => ((b.infrastructure || 65) + (b.economy || 65)) - ((a.infrastructure || 65) + (a.economy || 65)));
    const founderCityId = founder.currentCityId || founder.homeCityId || founder.cityId;
    const targetCity = (founderCityId && world.cities?.[founderCityId]?.stateId === st.id ? world.cities[founderCityId] : stCities[0]) || null;
    const cityId = targetCity ? targetCity.id : ((st.cities && st.cities[0]) || `CITY_${st.id}_CAP`);

    // Capital & Wealth accounting: 1 capitalB = 1,000 wealthM ($M).
    // Founder contributes 20%..45% of their personal wealthM (at least $5M), co-investors (House, Party patrons, or State/Venture fund) provide the rest.
    const preWealthM = typeof founder.wealthM === 'number' ? founder.wealthM : 35;
    const founderInvestM = +(clamp(preWealthM * 0.30, Math.min(5, preWealthM * 0.5), 180)).toFixed(2);
    founder.wealthM = +(Math.max(1, preWealthM - founderInvestM)).toFixed(2);

    const house = (founder.kinV250?.houseId && world.kinV250?.houses) ? world.kinV250.houses[founder.kinV250.houseId] : null;
    let houseInvestM = 0;
    if (house && (house.wealthM || 0) >= 25) {
      houseInvestM = +(clamp(house.wealthM * 0.12, 10, 200)).toFixed(2);
      house.wealthM = +(Math.max(5, house.wealthM - houseInvestM)).toFixed(2);
    }

    const baseCapB = +(clamp(0.25 + (founderInvestM + houseInvestM) / 400 + rng.next() * 1.45, 0.2, 3.0)).toFixed(2);
    const founderPct = houseInvestM > 0 ? 55 : 70;
    const ownersV270 = [{ npcId: founder.id, pct: founderPct }];
    if (house && houseInvestM > 0) {
      ownersV270.push({ houseId: house.id, pct: 25 });
      ownersV270.push({ fundType: 'DOMESTIC_VENTURE', pct: 20 });
    } else if (founder.partyId && world.partyV260?.parties?.[founder.partyId]) {
      ownersV270.push({ partyId: founder.partyId, pct: 15 });
      ownersV270.push({ fundType: 'INSTITUTIONAL_POOL', pct: 15 });
    } else {
      ownersV270.push({ fundType: 'VENTURE_SYNDICATE', pct: 30 });
    }

    // Find alive CFO & CTO in state
    const stNpcs = Object.values(world.npcs || {}).filter((n) => n && n.alive && !n.retired && n.stateId === st.id && n.id !== founder.id);
    const cfoNpc = stNpcs.find((n) => n.track === 'business' || (n.knowledge?.economics || 0) >= 65) || stNpcs[0] || founder;
    const ctoNpc = stNpcs.find((n) => n.id !== cfoNpc.id && ((n.intelligence || 0) >= 68 || (n.knowledge?.military || 0) >= 65)) || stNpcs[1] || founder;

    const seq = ent.nextSeq++;
    const compId = `COMP_V270_${st.id}_${seq}`;
    const compName = opts.name || generateCompanyNameV270(world, needMeta.id, st.id, rng);
    const sector = opts.sector || needMeta.defaultSector || 'consumer_retail';
    const prod = rng.int(48, 70);
    const rndLv = rng.int(45, 78);
    const expCap = rng.int(40, 75);

    const newComp = {
      id: compId,
      name: compName,
      stateId: st.id,
      cityId,
      sector,
      capitalB: baseCapB,
      productivity: prod,
      specialty: needMeta.nameEn,
      ceoId: founder.id,
      lastOutputTick: world.tick || 0,
      rndLevel: rndLv,
      exportCap: expCap,
      contractsCount: needMeta.id === 'DEFENSE_EQUIPMENT' || needMeta.id === 'RECONSTRUCTION' ? 2 : 1,
      exportRevenueB: +(baseCapB * 0.14).toFixed(2),
      solvency: 70,
      cfoId: cfoNpc ? cfoNpc.id : founder.id,
      ctoId: ctoNpc ? ctoNpc.id : founder.id,
      militaryContracts: needMeta.id === 'DEFENSE_EQUIPMENT' ? 2 : 0,
      governmentRelations: clamp(55 + (founder.partyId && st.partySystemV260?.rulingPartyId === founder.partyId ? 20 : 0), 20, 95),
      politicalInfluence: clamp(Math.round(35 + baseCapB * 8), 20, 90),
      supplyChainRole: `ผู้ผลิตและให้บริการด้าน${needMeta.nameTh}แห่ง${st.name}`,
      strategicImportance: clamp(Math.round(needIntensityBefore * 0.75), 25, 95),
      marketShare: rng.int(1, 6),
      // V2.7.0 Extended Fields
      foundedTick: world.tick || 0,
      foundedYear: world.year || 2026,
      founderId: founder.id,
      needId: needMeta.id,
      needNameTh: needMeta.nameTh,
      needIntensityBefore,
      unmetPctBefore,
      needIntensityAfter: needIntensityBefore,
      unmetPctAfter: Math.max(0, unmetPctBefore - 5),
      ownersV270,
      stage: 'STARTUP',
      ipoDoneV270: false,
      lowSolvencyMonthsV270: 0,
      motiveTh: opts.motiveTh || `ตอบสนองความขาดแคลนด้าน${needMeta.nameTh}ใน${st.name} (ความต้องการ ${needIntensityBefore}/100, ช่องว่างตลาด ${unmetPctBefore}%)`,
      historyV270: [
        {
          tick: world.tick || 0,
          year: world.year || 2026,
          event: 'FOUNDED',
          textTh: `ก่อตั้งโดย ${founder.name} ด้วยทุนจดทะเบียน ${baseCapB}B เพื่อรองรับความต้องการ${needMeta.nameTh}`
        }
      ]
    };

    // Update founder role & links
    if (!['HEAD_OF_STATE', 'PRIME_MINISTER', 'SUPREME_COMMANDER'].includes(founder.positionId)) {
      founder.positionId = 'CEO_DIRECTOR';
      founder.track = 'business';
      founder.occupationTrack = 'business';
      founder.assignedNodeId = compId;
    }
    if (!Array.isArray(founder.companiesV270)) founder.companiesV270 = [];
    if (!founder.companiesV270.includes(compId)) founder.companiesV270.push(compId);

    world.companies.push(newComp);
    ent.monthFoundings++;
    ent.yearFoundingsByState[st.id] = (ent.yearFoundingsByState[st.id] || 0) + 1;
    ent.stats.founded++;

    // Recompute state needs so unmetPct drops immediately
    computeStateNeedsV270(world, st, { silent: true });
    const afterNeed = st.needsV270 && st.needsV270[needMeta.id];
    newComp.needIntensityAfter = afterNeed ? afterNeed.intensity : needIntensityBefore;
    newComp.unmetPctAfter = afterNeed ? afterNeed.unmetPct : Math.max(0, unmetPctBefore - 6);

    // Link company to founder's party or ruling party if compatible
    const targetPartyId = founder.partyId || st.partySystemV260?.rulingPartyId;
    if (targetPartyId && world.partyV260?.parties?.[targetPartyId]) {
      const p = world.partyV260.parties[targetPartyId];
      if (!p.links) p.links = { patronHouseIds: [], movementIds: [], companyIds: [], militaryBackerIds: [], foreignSponsorStateId: null, allianceStance: {} };
      if (!Array.isArray(p.links.companyIds)) p.links.companyIds = [];
      if (!p.links.companyIds.includes(compId)) p.links.companyIds.push(compId);
      if (typeof recomputePartyFundingV260 === 'function') recomputePartyFundingV260(world, p);
    }

    // If founder owns >= 3 firms, they may found or buy a party (foundedBy: 'BUSINESS_TYCOON')
    if (founder.companiesV270.length >= 3 && typeof foundPartyV260 === 'function' && rng.chance(0.45)) {
      foundPartyV260(world, st.id, 'BUSINESS_TECHNOCRAT', {
        foundedBy: 'BUSINESS_TYCOON',
        founderNpcId: founder.id,
        archetype: 'BUSINESS_TECHNOCRAT',
        rng
      });
    }

    // Defense startup supplies military readiness / logistics when at war
    if (needMeta.id === 'DEFENSE_EQUIPMENT' && st.militaryReadiness) {
      st.militaryReadiness.equipmentReadiness = clamp((st.militaryReadiness.equipmentReadiness || 70) + 2, 10, 100);
      st.militaryReadiness.logisticsCapacity = clamp((st.militaryReadiness.logisticsCapacity || 70) + 1.5, 10, 100);
    }

    ent.foundedFeed.unshift({
      companyId: compId,
      companyName: compName,
      founderId: founder.id,
      founderName: founder.name,
      stateId: st.id,
      stateName: st.name,
      cityId,
      sector,
      needId: needMeta.id,
      needNameTh: needMeta.nameTh,
      needIntensityBefore,
      needIntensityAfter: newComp.needIntensityAfter,
      unmetPctBefore,
      unmetPctAfter: newComp.unmetPctAfter,
      capitalB: baseCapB,
      foundedTick: world.tick || 0,
      foundedYear: world.year || 2026,
      motiveTh: newComp.motiveTh
    });
    if (ent.foundedFeed.length > 120) ent.foundedFeed.length = 120;

    const tpl = rng.pick(BUSINESS_FOUNDING_TEMPLATES_V270);
    const msg = fillTemplateV250(tpl, {
      actor: founder.name,
      company: compName,
      state: st.name,
      city: targetCity ? targetCity.name : st.name,
      capitalB: baseCapB.toFixed(2),
      need: needMeta.nameTh,
      intensity: needIntensityBefore,
      reason: newComp.motiveTh
    });
    addChronicle(world, 'BUSINESS_LIFE', msg, st.id, {
      personId: founder.id,
      actorIds: [founder.id],
      companyId: compId,
      needId: needMeta.id,
      subKind: 'COMPANY_FOUNDED',
      motiveTh: newComp.motiveTh
    });

    if (typeof incLinkFireV270 === 'function') incLinkFireV270(world, 'COMPANY_UNMET_NEED_COVERAGE', 1);
    return { ok: true, company: newComp, founder };
  }

  function ensureCompanyCeoAliveV270(world, comp, rngInstance = null) {
    if (!world || !comp || comp.bankruptV270) return null;
    const curCeo = comp.ceoId && world.npcs ? world.npcs[comp.ceoId] : null;
    if (curCeo && curCeo.alive) return curCeo;

    const rng = rngInstance || new SeededRNG(((world.seed || 2026) + (world.tick || 1) * 5113) >>> 0);
    // 1. Check founder's house heirs
    let nextCeo = null;
    const founder = comp.founderId && world.npcs ? world.npcs[comp.founderId] : curCeo;
    if (founder && founder.kinV250?.houseId && world.kinV250?.houses?.[founder.kinV250.houseId]) {
      const h = world.kinV250.houses[founder.kinV250.houseId];
      const heirIds = (h.memberIds || []).filter((id) => id !== comp.ceoId && world.npcs?.[id]?.alive && !world.npcs[id].retired);
      if (heirIds.length > 0) {
        nextCeo = world.npcs[heirIds[0]];
      }
    }
    // 2. Check CFO / CTO
    if (!nextCeo && comp.cfoId && world.npcs?.[comp.cfoId]?.alive) nextCeo = world.npcs[comp.cfoId];
    if (!nextCeo && comp.ctoId && world.npcs?.[comp.ctoId]?.alive) nextCeo = world.npcs[comp.ctoId];
    // 3. Any alive NPC in state
    if (!nextCeo && world.npcs) {
      for (const k in world.npcs) {
        const n = world.npcs[k];
        if (n && n.alive && !n.retired && n.stateId === comp.stateId) {
          nextCeo = n;
          break;
        }
      }
    }
    // 4. Last fallback: any alive NPC in world
    if (!nextCeo && world.npcs) {
      for (const k in world.npcs) {
        const n = world.npcs[k];
        if (n && n.alive) {
          nextCeo = n;
          break;
        }
      }
    }

    if (nextCeo) {
      comp.ceoId = nextCeo.id;
      if (!['HEAD_OF_STATE', 'PRIME_MINISTER', 'SUPREME_COMMANDER'].includes(nextCeo.positionId)) {
        nextCeo.positionId = 'CEO_DIRECTOR';
      }
      nextCeo.assignedNodeId = comp.id;
      if (Array.isArray(comp.historyV270)) {
        comp.historyV270.unshift({
          tick: world.tick || 0,
          year: world.year || 2026,
          event: 'CEO_SUCCESSION',
          textTh: `${nextCeo.name} ขึ้นสืบทอดตำแหน่งซีอีโอ`
        });
      }
      const st = world.states && world.states[comp.stateId];
      const needId = comp.needId || mapSectorToNeedIdV270(comp.sector);
      const needInt = st?.needsV270?.[needId]?.intensity || 60;
      const tpl = BUSINESS_LIFECYCLE_TEMPLATES_V270.SUCCESSION[0];
      const msg = fillTemplateV250(tpl, {
        actor: nextCeo.name,
        company: comp.name,
        state: st ? st.name : comp.stateId,
        capitalB: (comp.capitalB || 2).toFixed(2),
        need: comp.needNameTh || needId,
        intensity: needInt,
        reason: 'สืบทอดการบริหารกิจการต่อจากผู้บริหารเดิม'
      });
      addChronicle(world, 'BUSINESS_LIFE', msg, comp.stateId, {
        personId: nextCeo.id,
        companyId: comp.id,
        subKind: 'CEO_SUCCESSION',
        motiveTh: 'รับช่วงบริหารกิจการเพื่อรักษาเสถียรภาพองค์กร'
      });
    }
    return nextCeo;
  }

  function triggerCompanyIpoV270(world, compOrId, rngInstance = null) {
    ensureEntrepreneurStateV270(world);
    const comp = typeof compOrId === 'object' ? compOrId : (world.companies || []).find((c) => c && c.id === compOrId);
    if (!comp || comp.ipoDoneV270) return { ok: false, reason: 'ไม่พบบริษัทหรือเข้าตลาดหลักทรัพย์ไปแล้ว' };
    const rng = rngInstance || new SeededRNG(((world.seed || 2026) + (world.tick || 1) * 6133) >>> 0);
    const ceo = ensureCompanyCeoAliveV270(world, comp, rng);
    const st = world.states && world.states[comp.stateId];

    comp.ipoDoneV270 = true;
    comp.stage = 'MATURE';
    const raisedB = +(Math.max(1.5, (comp.capitalB || 8) * 0.28)).toFixed(2);
    comp.capitalB = +((comp.capitalB || 8) + raisedB).toFixed(2);
    comp.solvency = clamp((comp.solvency || 75) + 12, 20, 99);
    if (ceo) {
      ceo.wealthM = +((ceo.wealthM || 40) + raisedB * 120).toFixed(2);
    }
    if (Array.isArray(comp.historyV270)) {
      comp.historyV270.unshift({
        tick: world.tick || 0,
        year: world.year || 2026,
        event: 'IPO',
        textTh: `เสนอขายหุ้น IPO สำเร็จ ระดมทุนเพิ่ม ${raisedB}B (มูลค่าทุนรวม ${comp.capitalB}B)`
      });
    }
    world.entrepreneurV270.stats.ipos++;

    const needId = comp.needId || mapSectorToNeedIdV270(comp.sector);
    const needInt = st?.needsV270?.[needId]?.intensity || 65;
    const tpl = rng.pick(BUSINESS_LIFECYCLE_TEMPLATES_V270.IPO);
    const reason = `ระดมทุนจากตลาดหลักทรัพย์เพื่อขยายกำลังการผลิตด้าน${comp.needNameTh || needId}`;
    const msg = fillTemplateV250(tpl, {
      actor: ceo ? ceo.name : 'ประธานบริหาร',
      company: comp.name,
      state: st ? st.name : comp.stateId,
      capitalB: comp.capitalB.toFixed(2),
      need: comp.needNameTh || needId,
      intensity: needInt,
      reason
    });
    addChronicle(world, 'BUSINESS_LIFE', msg, comp.stateId, {
      personId: ceo ? ceo.id : undefined,
      companyId: comp.id,
      subKind: 'COMPANY_IPO',
      motiveTh: reason
    });
    return { ok: true, company: comp, raisedB };
  }

  function mergeCompaniesV270(world, acquirerOrId, targetOrId, rngInstance = null) {
    ensureEntrepreneurStateV270(world);
    const acq = typeof acquirerOrId === 'object' ? acquirerOrId : (world.companies || []).find((c) => c && c.id === acquirerOrId);
    const tgt = typeof targetOrId === 'object' ? targetOrId : (world.companies || []).find((c) => c && c.id === targetOrId);
    if (!acq || !tgt || acq.id === tgt.id) return { ok: false, reason: 'ไม่พบบริษัทผู้ซื้อหรือบริษัทเป้าหมายที่ถูกต้อง' };

    const rng = rngInstance || new SeededRNG(((world.seed || 2026) + (world.tick || 1) * 6311) >>> 0);
    const capBefore = +((acq.capitalB || 0) + (tgt.capitalB || 0)).toFixed(4);
    acq.capitalB = capBefore;
    acq.contractsCount = (acq.contractsCount || 1) + (tgt.contractsCount || 0);
    acq.exportRevenueB = +((acq.exportRevenueB || 0) + (tgt.exportRevenueB || 0)).toFixed(2);
    acq.marketShare = clamp((acq.marketShare || 5) + (tgt.marketShare || 2), 1, 65);

    const ceo = ensureCompanyCeoAliveV270(world, acq, rng);
    if (Array.isArray(acq.historyV270)) {
      acq.historyV270.unshift({
        tick: world.tick || 0,
        year: world.year || 2026,
        event: 'MERGER',
        textTh: `ควบรวมกิจการ "${tgt.name}" สำเร็จ (ฐานทุนรวม ${acq.capitalB.toFixed(2)}B)`
      });
    }

    // Remove target from active world.companies and archive it
    const idx = (world.companies || []).indexOf(tgt);
    if (idx !== -1) world.companies.splice(idx, 1);
    tgt.mergedIntoIdV270 = acq.id;
    world.entrepreneurV270.archive.unshift({ ...tgt, archivedReason: 'MERGED', archivedTick: world.tick || 0 });
    if (world.entrepreneurV270.archive.length > 100) world.entrepreneurV270.archive.length = 100;
    world.entrepreneurV270.stats.mergers++;

    const st = world.states && world.states[acq.stateId];
    const needId = acq.needId || mapSectorToNeedIdV270(acq.sector);
    const needInt = st?.needsV270?.[needId]?.intensity || 62;
    const reason = `รวมฐานการผลิตและส่วนแบ่งตลาดในภาค${acq.needNameTh || needId}`;
    const tpl = rng.pick(BUSINESS_LIFECYCLE_TEMPLATES_V270.MERGER);
    const msg = fillTemplateV250(tpl, {
      actor: ceo ? ceo.name : 'ประธานบริหาร',
      company: acq.name,
      targetCompany: tgt.name,
      state: st ? st.name : acq.stateId,
      capitalB: acq.capitalB.toFixed(2),
      need: acq.needNameTh || needId,
      intensity: needInt,
      reason
    });
    addChronicle(world, 'BUSINESS_LIFE', msg, acq.stateId, {
      personId: ceo ? ceo.id : undefined,
      companyId: acq.id,
      subKind: 'COMPANY_MERGER',
      motiveTh: reason
    });

    return { ok: true, acquirer: acq, absorbed: tgt, conservedCapitalB: capBefore };
  }

  function bankruptCompanyV270(world, compOrId, reasonTh = 'เผชิญวิกฤตหนี้สินและดอกเบี้ยพุ่งสูง', rngInstance = null) {
    ensureEntrepreneurStateV270(world);
    const comp = typeof compOrId === 'object' ? compOrId : (world.companies || []).find((c) => c && c.id === compOrId);
    if (!comp) return { ok: false, reason: 'ไม่พบบริษัท' };
    const rng = rngInstance || new SeededRNG(((world.seed || 2026) + (world.tick || 1) * 6529) >>> 0);
    const ceo = ensureCompanyCeoAliveV270(world, comp, rng);
    const st = world.states && world.states[comp.stateId];

    if (ceo) {
      ceo.wealthM = +(Math.max(1, (ceo.wealthM || 20) * 0.60)).toFixed(2);
    }
    if (st) {
      const gdpLoss = Math.min(st.gdpB * 0.015, (comp.capitalB || 1) * 0.35);
      st.gdpB = rnd1(Math.max(5, st.gdpB - gdpLoss));
      if (st.politicalPressures) {
        st.politicalPressures.economicPressure = clamp(rnd1((st.politicalPressures.economicPressure || 25) + clamp((comp.capitalB || 1) * 0.15, 0.5, 6)), 5, 99);
      }
      if (st.sovereignDebt) {
        st.sovereignDebt.bondYieldPct = +(clamp((st.sovereignDebt.bondYieldPct || 3.8) + 0.08, 0.5, 48)).toFixed(2);
      }
      const ct = comp.cityId && world.cities ? world.cities[comp.cityId] : null;
      if (ct) {
        ct.unrest = clamp((ct.unrest || 15) + 2, 0, 100);
        ct.economy = clamp(rnd1((ct.economy || 70) - 1.5), 10, 100);
      }
    }

    comp.bankruptV270 = true;
    comp.stage = 'BANKRUPT';
    const idx = (world.companies || []).indexOf(comp);
    if (idx !== -1) world.companies.splice(idx, 1);
    world.entrepreneurV270.archive.unshift({ ...comp, archivedReason: 'BANKRUPTCY', archivedTick: world.tick || 0 });
    if (world.entrepreneurV270.archive.length > 100) world.entrepreneurV270.archive.length = 100;
    world.entrepreneurV270.stats.bankruptcies++;

    if (st) computeStateNeedsV270(world, st, { silent: true });

    const needId = comp.needId || mapSectorToNeedIdV270(comp.sector);
    const needInt = st?.needsV270?.[needId]?.intensity || 60;
    const tpl = rng.pick(BUSINESS_LIFECYCLE_TEMPLATES_V270.BANKRUPTCY);
    const msg = fillTemplateV250(tpl, {
      actor: ceo ? ceo.name : 'ผู้บริหาร',
      company: comp.name,
      state: st ? st.name : comp.stateId,
      capitalB: (comp.capitalB || 0.2).toFixed(2),
      need: comp.needNameTh || needId,
      intensity: needInt,
      reason: reasonTh
    });
    addChronicle(world, 'BUSINESS_LIFE', msg, comp.stateId, {
      personId: ceo ? ceo.id : undefined,
      companyId: comp.id,
      subKind: 'COMPANY_BANKRUPTCY',
      motiveTh: reasonTh
    });

    return { ok: true, company: comp };
  }

  function nationalizeCompanyV270(world, compOrId, rngInstance = null) {
    ensureEntrepreneurStateV270(world);
    const comp = typeof compOrId === 'object' ? compOrId : (world.companies || []).find((c) => c && c.id === compOrId);
    if (!comp) return { ok: false, reason: 'ไม่พบบริษัท' };
    const rng = rngInstance || new SeededRNG(((world.seed || 2026) + (world.tick || 1) * 6733) >>> 0);
    const ceo = ensureCompanyCeoAliveV270(world, comp, rng);
    const st = world.states && world.states[comp.stateId];

    comp.nationalizedV270 = true;
    comp.ownersV270 = [{ stateId: comp.stateId, pct: 100, sharePct: 100 }];
    if (st) {
      st.treasuryB = +(finiteNum(st.treasuryB, 0) + (comp.capitalB || 1) * 0.15).toFixed(2);
      st._seizureRiskAddV270 = clamp((st._seizureRiskAddV270 || 0) + 12, 0, 45);
    }
    // Wave 4: Record permanent betrayal memory + grudge on founder & CEO against HEAD_OF_STATE
    if (typeof observeOutcomeV310 === 'function') {
      const headId = st?.positions?.HEAD_OF_STATE || null;
      const victims = new Set();
      if (comp.founderId && world.npcs?.[comp.founderId]?.alive) victims.add(comp.founderId);
      if (ceo && ceo.alive) victims.add(ceo.id);
      victims.forEach((vid) => {
        const vNpc = world.npcs[vid];
        if (!vNpc || !vNpc.mind || vid === headId) return;
        observeOutcomeV310(world, vNpc, {
          actionId: 'business.company_nationalized',
          success: false,
          humiliation: true,
          memoryType: 'betrayal',
          importance: 86,
          permanent: true,
          actorIds: headId ? [headId] : [],
          grudgeDelta: 62,
          text: `รัฐบาล ${st ? st.name : comp.stateId} สั่งยึดกิจการ ${comp.name} เป็นของรัฐ`
        });
      });
    }
    if (Array.isArray(comp.historyV270)) {
      comp.historyV270.unshift({
        tick: world.tick || 0,
        year: world.year || 2026,
        event: 'NATIONALIZATION',
        textTh: `ถูกรัฐบาล ${st ? st.name : comp.stateId} สั่งโอนกิจการเป็นรัฐวิสาหกิจ`
      });
    }
    world.entrepreneurV270.stats.nationalisations++;

    const needId = comp.needId || mapSectorToNeedIdV270(comp.sector);
    const needInt = st?.needsV270?.[needId]?.intensity || 65;
    const reason = `ดึงทรัพยากรและกำลังการผลิตด้าน${comp.needNameTh || needId}มาอยู่ภายใต้การควบคุมของรัฐโดยตรง`;
    const tpl = rng.pick(BUSINESS_LIFECYCLE_TEMPLATES_V270.NATIONALIZATION);
    const msg = fillTemplateV250(tpl, {
      actor: ceo ? ceo.name : 'ผู้บริหาร',
      company: comp.name,
      state: st ? st.name : comp.stateId,
      capitalB: (comp.capitalB || 1).toFixed(2),
      need: comp.needNameTh || needId,
      intensity: needInt,
      reason
    });
    addChronicle(world, 'BUSINESS_LIFE', msg, comp.stateId, {
      personId: ceo ? ceo.id : undefined,
      companyId: comp.id,
      subKind: 'COMPANY_NATIONALIZATION',
      motiveTh: reason
    });
    return { ok: true, company: comp };
  }

  function relocateCompanyV270(world, compOrId, destStateId, rngInstance = null) {
    ensureEntrepreneurStateV270(world);
    const comp = typeof compOrId === 'object' ? compOrId : (world.companies || []).find((c) => c && c.id === compOrId);
    const destSt = world.states && world.states[destStateId];
    if (!comp || !destSt || destSt.isExiled) return { ok: false, reason: 'ไม่พบบริษัทหรือรัฐปลายทาง' };
    const rng = rngInstance || new SeededRNG(((world.seed || 2026) + (world.tick || 1) * 6917) >>> 0);
    const oldSt = world.states[comp.stateId];
    const ceo = ensureCompanyCeoAliveV270(world, comp, rng);

    comp.stateId = destSt.id;
    comp.cityId = (destSt.cities && destSt.cities[0]) || comp.cityId;
    if (ceo) ceo.stateId = destSt.id;
    if (oldSt && oldSt.id !== destSt.id) {
      const capFlight = Math.min(oldSt.gdpB * 0.01, (comp.capitalB || 1) * 0.25);
      oldSt.gdpB = rnd1(Math.max(5, oldSt.gdpB - capFlight));
      destSt.gdpB = rnd1(destSt.gdpB + capFlight);
      if (oldSt.centralBank && destSt.centralBank) {
        const fxFlight = Math.min(finiteNum(oldSt.centralBank.fxReservesB, 0) * 0.05, (comp.capitalB || 1) * 0.15);
        oldSt.centralBank.fxReservesB = rnd1(Math.max(0, finiteNum(oldSt.centralBank.fxReservesB, 0) - fxFlight));
        destSt.centralBank.fxReservesB = rnd1(finiteNum(destSt.centralBank.fxReservesB, 0) + fxFlight);
      }
    }
    if (Array.isArray(comp.historyV270)) {
      comp.historyV270.unshift({
        tick: world.tick || 0,
        year: world.year || 2026,
        event: 'RELOCATION',
        textTh: `ย้ายฐานกิจการจาก ${oldSt ? oldSt.name : '-'} ไปยัง ${destSt.name}`
      });
    }
    world.entrepreneurV270.stats.relocations++;
    if (oldSt) computeStateNeedsV270(world, oldSt, { silent: true });
    computeStateNeedsV270(world, destSt, { silent: true });

    const needId = comp.needId || mapSectorToNeedIdV270(comp.sector);
    const needInt = destSt?.needsV270?.[needId]?.intensity || 60;
    const reason = `หลีกเลี่ยงความเสี่ยงสงครามและมาตรการคว่ำบาตรจาก ${oldSt ? oldSt.name : 'ประเทศต้นทาง'}`;
    const tpl = rng.pick(BUSINESS_LIFECYCLE_TEMPLATES_V270.RELOCATION);
    const msg = fillTemplateV250(tpl, {
      actor: ceo ? ceo.name : 'ประธานบริหาร',
      company: comp.name,
      state: destSt.name,
      capitalB: (comp.capitalB || 1.5).toFixed(2),
      need: comp.needNameTh || needId,
      intensity: needInt,
      reason
    });
    addChronicle(world, 'BUSINESS_LIFE', msg, destSt.id, {
      personId: ceo ? ceo.id : undefined,
      companyId: comp.id,
      subKind: 'COMPANY_RELOCATION',
      motiveTh: reason
    });
    return { ok: true, company: comp, destStateId: destSt.id };
  }

  // Weekly evaluation (t % 7 === 2): <= 60 NPCs evaluated per week rotating
  function runWeeklyEntrepreneurEvalV270(world, rngInstance = null) {
    if (!world || !world.npcs || !world.states) return;
    ensureEntrepreneurStateV270(world);
    const ent = world.entrepreneurV270;
    const rng = rngInstance || new SeededRNG(((world.seed || 2026) + (world.tick || 1) * 7103) >>> 0);

    // PR-302: Stratified per-state sampling across shuffled states (zero insertion-order starvation)
    const aliveByState = {};
    const allNpcIdsSorted = Object.keys(world.npcs).sort();
    for (let i = 0; i < allNpcIdsSorted.length; i++) {
      const n = world.npcs[allNpcIdsSorted[i]];
      if (n && n.alive && n.stateId) {
        if (!aliveByState[n.stateId]) aliveByState[n.stateId] = [];
        aliveByState[n.stateId].push(n.id);
      }
    }
    const shuffledStIds = getShuffledIds(world.states, world.seed, world.tick || 1, 'ent_eval_states');
    const sampledNpcIds = [];
    for (let s = 0; s < shuffledStIds.length && sampledNpcIds.length < 60; s++) {
      const pool = aliveByState[shuffledStIds[s]];
      if (!pool || pool.length === 0) continue;
      sampledNpcIds.push(pool[rng.int(0, pool.length - 1)]);
    }
    ent.evalCursor = ((ent.evalCursor || 0) + sampledNpcIds.length) % Math.max(1, allNpcIdsSorted.length);

    for (let i = 0; i < sampledNpcIds.length && ent.candidateQueue.length < 14; i++) {
      const id = sampledNpcIds[i];
      const npc = world.npcs[id];
      if (!npc || !npc.alive) continue;
      // Avoid duplicate queue entries
      if (ent.candidateQueue.some((c) => c.npcId === npc.id)) continue;

      const es = entrepreneurScoreV270(world, npc);
      if (!es.eligible) continue;

      const opp = findBestEntrepreneurOpportunityV270(world, npc);
      if (!opp || opp.score < 28) continue;

      // Central bank high interest rate dampens startup probability (consumes Link 8 _startupRateMultiplierV270 when computed)
      const targetSt = world.states[opp.stateId];
      const ratePct = targetSt?.centralBank?.interestRatePct ?? 3.5;
      const rateMult = (targetSt && typeof targetSt._startupRateMultiplierV270 === 'number')
        ? clamp(targetSt._startupRateMultiplierV270, 0.15, 1.0)
        : clamp(1 - ratePct / 40, 0.15, 1.0);
      const baseProb = clamp(((es.score - 45) * 0.012 + (opp.score - 25) * 0.014) * rateMult, 0.05, 0.85);

      if (rng.chance(baseProb)) {
        ent.candidateQueue.push({
          npcId: npc.id,
          stateId: opp.stateId,
          needId: opp.needId,
          oppScore: opp.score,
          entScore: es.score,
          isAbroad: Boolean(opp.isAbroad),
          motiveTh: opp.reasonsTh[0] || es.reasonsTh[0]
        });
      }
    }

    // Sort candidateQueue by combined score and cap at 24
    ent.candidateQueue.sort((a, b) => (b.oppScore + b.entScore) - (a.oppScore + a.entScore));
    if (ent.candidateQueue.length > 24) ent.candidateQueue.length = 24;
    if (ent.candidateQueue.length > 0 && typeof incLinkFireV270 === 'function') incLinkFireV270(world, 'NEEDS_FOUNDER_OPPORTUNITY', 1);
  }

  // Monthly founding & company lifecycle (t % 30 === 27)
  function runMonthlyEntrepreneurAndLifecycleV270(world, rngInstance = null) {
    if (!world || !world.states) return;
    ensureEntrepreneurStateV270(world);
    const ent = world.entrepreneurV270;
    const rng = rngInstance || new SeededRNG(((world.seed || 2026) + (world.tick || 1) * 7331) >>> 0);

    // 1. Reset monthly founding counter
    ent.lastMonthBucket = Math.floor((world.tick || 0) / 30);
    ent.monthFoundings = 0;
    if (ent.lastYearBucket !== (world.year || 2026)) {
      ent.lastYearBucket = world.year || 2026;
      ent.yearFoundingsByState = {};
    }

    // Ensure candidateQueue has candidates if empty
    if (ent.candidateQueue.length < 3) {
      runWeeklyEntrepreneurEvalV270(world, rng);
    }

    // Found up to 4 companies worldwide this month from the best queued opportunities
    let foundedThisMonth = 0;
    while (foundedThisMonth < 4 && ent.candidateQueue.length > 0 && (world.companies || []).length < 220) {
      const cand = ent.candidateQueue.shift();
      if (!cand) break;
      const npc = world.npcs && world.npcs[cand.npcId];
      if (!npc || !npc.alive) continue;
      const res = foundCompanyV270(world, npc, cand.stateId, cand.needId, {
        motiveTh: cand.motiveTh,
        rng
      });
      if (res && res.ok) {
        foundedThisMonth++;
      }
    }

    // 2. Step company lifecycle across active companies
    const comps = (world.companies || []).slice();
    const gdpBoostByState = {};

    for (let i = 0; i < comps.length; i++) {
      const comp = comps[i];
      if (!comp || comp.bankruptV270) continue;

      // Ensure CEO is alive
      ensureCompanyCeoAliveV270(world, comp, rng);

      const st = world.states[comp.stateId];
      if (!st || st.isExiled) continue;
      const needId = comp.needId || mapSectorToNeedIdV270(comp.sector);
      const needObj = st.needsV270 && st.needsV270[needId];
      const needInt = needObj ? needObj.intensity : 50;
      const cb = st.centralBank || {};
      const ratePct = cb.interestRatePct ?? 3.5;
      const wars = typeof getWarsOf === 'function' ? getWarsOf(world, st.id) : [];
      const activeSanctionMeasures = (world.tradeWarV230 && Array.isArray(world.tradeWarV230.measures))
        ? world.tradeWarV230.measures.filter((m) => m && m.targetId === st.id && m.status === 'ACTIVE')
        : [];
      const activeSanctions = activeSanctionMeasures.length;
      const sanctionWeight = activeSanctionMeasures.reduce((acc, m) => acc + (m.level || 1), 0);

      // Solvency & Capital growth dynamics with diminishing returns above $250B
      const demandPull = (needInt - 42) * 0.0025;
      const rateDrag = Math.max(0, ratePct - 5.0) * 0.004;
      const sanctionDrag = sanctionWeight * 0.003;
      const warEffect = (needId === 'DEFENSE_EQUIPMENT' || needId === 'RECONSTRUCTION') ? wars.length * 0.012 : -wars.length * 0.008;
      const sizeDamp = (comp.capitalB || 1) > 250 ? -Math.min(0.06, ((comp.capitalB - 250) / 500) * 0.04) : 0;
      const netGrowthRate = clamp(demandPull - rateDrag - sanctionDrag + warEffect + sizeDamp + (rng.next() - 0.46) * 0.03, -0.12, 0.14);

      comp.capitalB = +(Math.max(0.05, (comp.capitalB || 1) * (1 + netGrowthRate))).toFixed(3);
      const expDiscount = clamp(1 - sanctionWeight * 0.08 - (st.strategicResources?.blockadedBy ? 0.35 : 0), 0.15, 1.0);
      comp.exportRevenueB = +(Math.max(0.02, comp.capitalB * ((comp.exportCap || 50) / 350) * expDiscount)).toFixed(2);

      // Update solvency
      const solvDelta = Math.round(netGrowthRate * 85 - (ratePct > 8 ? 5 : 0) - activeSanctions * 3 + (rng.int(-3, 3)));
      comp.solvency = clamp((comp.solvency ?? 70) + solvDelta, 2, 99);

      // Stage transitions: STARTUP -> GROWTH -> MATURE -> DECLINE
      if (!comp.stage) comp.stage = comp.capitalB >= 8 ? 'MATURE' : 'GROWTH';
      if (comp.stage === 'STARTUP' && comp.capitalB >= 2.2 && comp.solvency >= 55) {
        comp.stage = 'GROWTH';
      } else if (comp.stage === 'GROWTH' && comp.capitalB >= 6.5 && comp.solvency >= 60) {
        comp.stage = 'MATURE';
      } else if (comp.solvency < 32) {
        comp.stage = 'DECLINE';
      } else if (comp.stage === 'DECLINE' && comp.solvency >= 58) {
        comp.stage = 'GROWTH';
      }

      // Track low solvency months for bankruptcy (solvency < 15 for 3 months)
      if (comp.solvency < 15) {
        comp.lowSolvencyMonthsV270 = (comp.lowSolvencyMonthsV270 || 0) + 1;
        if (comp.lowSolvencyMonthsV270 >= 3) {
          bankruptCompanyV270(world, comp, `ขาดสภาพคล่องต่ำกว่าเกณฑ์ต่อเนื่อง 3 เดือนจากพิษดอกเบี้ย (${ratePct.toFixed(1)}%) และภาวะตลาดผันผวน`, rng);
          continue;
        }
      } else {
        comp.lowSolvencyMonthsV270 = 0;
      }

      // IPO check when capitalB >= 8 and not yet IPO'd (Wave 4: CEO mind modulates IPO appetite)
      if (comp.capitalB >= 8.0 && !comp.ipoDoneV270 && comp.solvency >= 65) {
        const ipoCeo = comp.ceoId && world.npcs?.[comp.ceoId];
        const ipoAmb = ipoCeo?.mind?.traits?.ambition ?? 55;
        const ipoRisk = ipoCeo?.mind?.traits?.risk ?? 50;
        const ipoProb = clamp(0.22 + (ipoAmb - 50) * 0.002 + (ipoRisk - 50) * 0.0015, 0.12, 0.42);
        if (rng.chance(ipoProb)) {
          triggerCompanyIpoV270(world, comp, rng);
        }
      }

      // Accumulate small GDP boost from new V2.7.0 companies (capped at +0.15% GDP/year = +0.0125%/month per state)
      if (comp.foundedTick !== undefined) {
        gdpBoostByState[st.id] = (gdpBoostByState[st.id] || 0) + (comp.capitalB || 0.5) * 0.00015;
      }
    }

    // Apply documented small GDP contribution from new companies (at most +0.15% GDP/year = 0.000125/month)
    for (const stId in gdpBoostByState) {
      const st = world.states[stId];
      if (!st || st.isExiled) continue;
      const monthlyRate = Math.min(0.000125, gdpBoostByState[stId] / Math.max(20, st.gdpB || 100));
      st.gdpB = +((st.gdpB || 100) * (1 + monthlyRate)).toFixed(3);
    }

    // Occasional M&A, Bankruptcy under distress, or Nationalisation/Relocation so 20-year soak hits all lifecycle milestones naturally
    const activeNow = world.companies || [];
    if (activeNow.length > 55 && rng.chance(0.22)) {
      const matureFirms = activeNow.filter((c) => c && (c.stage === 'MATURE' || c.capitalB >= 6) && c.solvency >= 60);
      const startupFirms = activeNow.filter((c) => c && (c.stage === 'STARTUP' || c.stage === 'DECLINE') && c.capitalB <= 3.5);
      if (matureFirms.length > 0 && startupFirms.length > 0) {
        const acq = rng.pick(matureFirms);
        const sameNeedTarget = startupFirms.find((t) => t.id !== acq.id && mapSectorToNeedIdV270(t.sector) === mapSectorToNeedIdV270(acq.sector)) || startupFirms[0];
        if (sameNeedTarget && sameNeedTarget.id !== acq.id) {
          mergeCompaniesV270(world, acq, sameNeedTarget, rng);
        }
      }
    }

    // Wave 4: Bankruptcy requires genuine financial distress (no longer kills healthy < $1.2B startups!)
    if (activeNow.length > 52 && rng.chance(0.25)) {
      const distressed = activeNow.filter((c) => c && c.foundedTick !== undefined && (c.solvency < 48 || c.stage === 'DECLINE'));
      const weakSmall = distressed.length > 0 ? [] : activeNow.filter((c) => {
        if (!c || c.foundedTick === undefined || c.capitalB >= 1.2) return false;
        const stC = world.states[c.stateId];
        const highRate = (stC?.centralBank?.interestRatePct ?? 3.5) >= 6.5;
        return (c.solvency || 60) < 62 || highRate || Boolean(stC?.sovereignDebt?.inDebtCrisis);
      });
      const victim = distressed.length > 0 ? rng.pick(distressed) : (weakSmall.length > 0 ? rng.pick(weakSmall) : null);
      if (victim) {
        bankruptCompanyV270(world, victim, 'เผชิญต้นทุนทางการเงินพุ่งสูงและการแข่งขันรุนแรงในตลาด', rng);
      }
    }

    // Wave 4: Nationalization & Relocation routed through Head of State / CEO Human Core mind
    if (activeNow.length > 50 && rng.chance(0.14)) {
      const natCands = activeNow.filter((c) => {
        if (!c || c.nationalizedV270) return false;
        const st = world.states[c.stateId];
        return st && (['Authoritarian', 'Military_Junta', 'One_Party', 'Communist'].includes(st.regimeCategory) ||
          (st.legislationV230?.enactedLaws || st.legislationV230?.enacted || []).some((l) => String(l?.lawId || l?.id || '').includes('NATIONALIZ')));
      });
      const relocCands = activeNow.filter((c) => {
        if (!c || c.nationalizedV270) return false;
        const st = world.states[c.stateId];
        if (!st) return false;
        const sPain = (world.tradeWarV230?.measures || []).filter((m) => m && m.targetId === st.id && m.status === 'ACTIVE').reduce((a, m) => a + (m.level || 1) * 10, 0);
        return sPain >= 45 || st.sovereignDebt?.inDebtCrisis || (st.centralBank?.currencyStability ?? 75) < 45 || (st._seizureRiskAddV270 || 0) > 20 ||
          ['Authoritarian', 'Military_Junta', 'One_Party', 'Communist'].includes(st.regimeCategory);
      });
      if (natCands.length > 0 && rng.chance(0.55)) {
        const candNat = rng.pick(natCands);
        const natSt = world.states[candNat.stateId];
        const natHead = natSt?.positions?.HEAD_OF_STATE && world.npcs?.[natSt.positions.HEAD_OF_STATE];
        let doNat = true;
        if (natHead && natHead.alive && natHead.mind && typeof evaluateOptionsV310 === 'function') {
          const econAxis = natHead.mind.ideology6?.econ ?? 0;
          const natDec = evaluateOptionsV310(world, natHead, 'finance', [
            {
              id: 'biz.nationalize',
              labelTh: `สั่งโอนกิจการ ${candNat.name} เป็นของรัฐ`,
              baseScore: 56 + (econAxis < 0 ? Math.min(20, Math.round(-econAxis * 0.25)) : -Math.round(econAxis * 0.2)),
              salience: 76,
              appeals: { order: 28, prosperity: -8, glory: 10, kin: 0, justice: -12, autonomy: 24, ideology: 18, legacy: 10 },
              tags: { risk: 36, force: 22, corrupt: 12, public: 1, years: 1 },
              relievesDrives: { power: 28, security: 16 }
            },
            {
              id: 'biz.leave_private',
              labelTh: `ปล่อยให้เอกชนบริหารต่อไป`,
              baseScore: 48,
              salience: 66,
              appeals: { order: 4, prosperity: 24, glory: 0, kin: 4, justice: 12, autonomy: -6, ideology: 0, legacy: 4 },
              tags: { risk: 14, force: 0, corrupt: 0 },
              isStatusQuo: true
            }
          ], rng, { noWait: true });
          doNat = Boolean(natDec && natDec.actionId === 'biz.nationalize');
        }
        if (doNat) nationalizeCompanyV270(world, candNat, rng);
      } else if (relocCands.length > 0) {
        const target = rng.pick(relocCands);
        const safeSt = Object.values(world.states).find((s) => s && !s.isExiled && s.id !== target.stateId && (s.stability || 70) >= 68 && !s.sovereignDebt?.inDebtCrisis);
        if (safeSt) {
          const relCeo = target.ceoId && world.npcs?.[target.ceoId];
          let doReloc = true;
          if (relCeo && relCeo.alive && relCeo.mind && typeof evaluateOptionsV310 === 'function') {
            const relDec = evaluateOptionsV310(world, relCeo, 'finance', [
              {
                id: 'biz.relocate',
                labelTh: `ย้ายฐานกิจการ ${target.name} ไปยัง ${safeSt.name}`,
                baseScore: 60,
                salience: 78,
                appeals: { order: 12, prosperity: 30, glory: 4, kin: -6, justice: 4, autonomy: 20, ideology: 0, legacy: 12 },
                tags: { risk: 30, force: 0, corrupt: 0, public: 1, years: 2 },
                relievesDrives: { wealth: 28, security: 24 }
              },
              {
                id: 'biz.stay_home',
                labelTh: `คงฐานการผลิตไว้ในประเทศเดิม`,
                baseScore: 46,
                salience: 66,
                appeals: { order: 8, prosperity: -8, glory: 6, kin: 18, justice: 4, autonomy: -4, ideology: 6, legacy: 6 },
                tags: { risk: 24, force: 0, corrupt: 0 },
                isStatusQuo: true
              }
            ], rng, { noWait: true });
            doReloc = Boolean(relDec && relDec.actionId === 'biz.relocate');
          }
          if (doReloc) relocateCompanyV270(world, target, safeSt.id, rng);
        }
      }
    }
  }


  // -------------------------------------------------------------------------
  // Q4: YOUTH PIPELINE, SOFTMAX LIFE-PATH DECISIONS, POLITICS LADDER & MID-LIFE SWITCHES
  // -------------------------------------------------------------------------

  const LIFE_PATHS_V270 = [
    'MILITARY',
    'POLITICS',
    'BUSINESS',
    'ACADEMIA',
    'CIVIL_SERVICE',
    'MEDIA',
    'UNDERGROUND',
    'EMIGRATE'
  ];

  const LIFE_PATH_LABELS_TH_V270 = {
    MILITARY: 'สายทหารและความมั่นคง (Military & Defense)',
    POLITICS: 'สายการเมืองและพรรคการเมือง (Party Politics)',
    BUSINESS: 'สายธุรกิจและผู้ประกอบการ (Business & Entrepreneurship)',
    ACADEMIA: 'สายวิชาการและวิทยาศาสตร์ (Academia & R&D)',
    CIVIL_SERVICE: 'สายราชการและบริหารรัฐกิจ (Civil Service)',
    MEDIA: 'สายสื่อมวลชนและภาคประชาสังคม (Media & Activism)',
    UNDERGROUND: 'สายขบวนการมวลชนและใต้ดิน (Movement & Underground)',
    EMIGRATE: 'สายอพยพตั้งรกรากต่างแดน (International Emigration)'
  };

  const MIDLIFE_SWITCH_KINDS_V270 = [
    'POLITICIAN_TO_FOUNDER',
    'GENERAL_TO_PATRON_OR_DEFENSE_CHAIR',
    'SCANDAL_OFFICIAL_TO_EXILE_OR_FOUNDER',
    'TYCOON_TO_PARTY_FOUNDER',
    'ACADEMIC_TO_EDUCATION_MINISTER',
    'REFUGEE_OR_DISINHERITED_HEIR_SWITCH'
  ];

  const LIFEPATH_CHRONICLE_TEMPLATES_V270 = {
    DECISION: [
      '🌱🎓 [ก้าวแรกสู่เส้นทางชีวิต!] {actor} (วัย {age} ปี แห่ง {state}) ตัดสินใจเลือกเดินสาย "{pathTh}" (คะแนนประเมิน {score}/100) เพราะ{reason}',
      '🌱🧭 [คนรุ่นใหม่เลือกอนาคตรับโจทย์ประเทศ] {actor} วัย {age} ปี ใน {state} มุ่งหน้าสู่ "{pathTh}" ด้วยคะแนนความเหมาะสม {score}/100 เพราะ{reason}',
      '🌱🏛️ [ทายาทตระกูลดังประกาศเส้นทางชีวิต] {actor} (อายุ {age} ปี แห่ง {state}) เลือกเข้าสู่ "{pathTh}" (คะแนน {score}/100) เพราะ{reason}',
      '🌱⚡ [คลื่นลูกใหม่แห่ง {state}] {actor} วัย {age} ปี ตัดสินใจเข้าสู่วงการ "{pathTh}" (คะแนนตัดสินใจ {score}/100) เพราะ{reason}',
      '🌱🌟 [เปิดบันทึกชีวประวัติคนรุ่นใหม่] ณ {state} {actor} (วัย {age} ปี) เลือกเส้นทาง "{pathTh}" ด้วยคะแนนนำ {score}/100 เพราะ{reason}'
    ],
    POLITICS_LADDER: [
      '🏛️📈 [ก้าวสู่สนามการเมืองระดับสูง!] {actor} (วัย {age} ปี สังกัด{party} แห่ง {state}) ก้าวขึ้นสู่ขั้น "{stageTh}" หลังสร้างผลงานโดดเด่น (คะแนนนิยมพรรค {pop}%) เพราะ{reason}',
      '🏛️🗳️ [ดาวรุ่งการเมืองไต่เต้าสู่แถวหน้า] {actor} วัย {age} ปี แห่ง {party} ใน {state} ได้รับเลือกเป็น "{stageTh}" (ฐานเสียง {pop}%) เพราะ{reason}',
      '🏛️🔥 [คลื่นลูกใหม่เขย่าสภา {state}] {actor} (อายุ {age} ปี แห่ง {party}) เลื่อนขั้นสู่ "{stageTh}" พร้อมคะแนนสนับสนุน {pop}% เพราะ{reason}',
      '🏛️👑 [ผงาดบนบันไดอำนาจการเมือง] {actor} วัย {age} ปี สมาชิก {party} ใน {state} ก้าวขึ้นดำรงบทบาท "{stageTh}" (คะแนนนิยม {pop}%) เพราะ{reason}'
    ],
    MIDLIFE_SWITCH: [
      '🔄🔥 [จุดเปลี่ยนชีวิตกลางคัน!] {actor} (วัย {age} ปี แห่ง {state}) ตัดสินใจพลิกบทบาทครั้งใหญ่สู่ "{switchTh}" เพราะ{reason}',
      '🔄🧭 [ผันตัวข้ามสายงานสะเทือนวงการ] ใน {state} {actor} วัย {age} ปี ประกาศเปลี่ยนเส้นทางชีวิตสู่ "{switchTh}" เพราะ{reason}',
      '🔄⚡ [บทใหม่ของชีวิตหลังพายุการเมือง] {actor} (อายุ {age} ปี แห่ง {state}) ก้าวเข้าสู่บทบาท "{switchTh}" เพราะ{reason}',
      '🔄🏛️ [จากอดีตสู่อำนาจบทใหม่] {actor} วัย {age} ปี ใน {state} เลือกเส้นทาง "{switchTh}" เพราะ{reason}'
    ]
  };

  function ensureLifePathStateV270(world) {
    if (!world) return;
    if (!Array.isArray(world.youthV270)) world.youthV270 = [];
    if (!world.lifePathV270) {
      world.lifePathV270 = {
        nextYouthSeq: 1,
        switchCursor: 0,
        recentDecisions: [],
        switchFeed: [],
        trackCounts: {
          MILITARY: 0,
          POLITICS: 0,
          BUSINESS: 0,
          ACADEMIA: 0,
          CIVIL_SERVICE: 0,
          MEDIA: 0,
          UNDERGROUND: 0,
          EMIGRATE: 0
        },
        switchCounts: {
          POLITICIAN_TO_FOUNDER: 0,
          GENERAL_TO_PATRON_OR_DEFENSE_CHAIR: 0,
          SCANDAL_OFFICIAL_TO_EXILE_OR_FOUNDER: 0,
          TYCOON_TO_PARTY_FOUNDER: 0,
          ACADEMIC_TO_EDUCATION_MINISTER: 0,
          REFUGEE_OR_DISINHERITED_HEIR_SWITCH: 0
        },
        politicsStats: {
          enrolled: 0,
          candidatesSlated: 0,
          ladderPromotions: 0,
          microPartiesFounded: 0
        }
      };
    }
  }

  function spawnYouthRecordV270(world, parent1, parent2 = null, opts = {}) {
    if (!world || !parent1) return null;
    ensureLifePathStateV270(world);
    const st = world.states && world.states[opts.stateId || parent1.stateId];
    if (!st || st.isExiled) return null;

    const rng = opts.rng || new SeededRNG(((world.seed || 2026) + (world.tick || 1) * 8191 + world.lifePathV270.nextYouthSeq * 131) >>> 0);

    // Enforce cap 400 youths (remove oldest already-converted or oldest record if at cap)
    if (world.youthV270.length >= 400) {
      const convIdx = world.youthV270.findIndex((y) => y && y.convertedNpcId);
      if (convIdx !== -1) world.youthV270.splice(convIdx, 1);
      else world.youthV270.shift();
    }

    const p1Pers = parent1.personality || {};
    const p2Pers = (parent2 && parent2.personality) || p1Pers;
    const meanTrait = (v1, v2, def = 58) => ((v1 ?? def) + (v2 ?? v1 ?? def)) / 2;
    const inheritTrait = (m) => clamp(Math.round(m * 0.70 + 56 * 0.30 + (rng.next() - 0.5) * 24), 18, 99);

    const intelligence = inheritTrait(meanTrait(parent1.intelligence, parent2 ? parent2.intelligence : parent1.intelligence, 62));
    const ambition = inheritTrait(meanTrait(p1Pers.ambition, p2Pers.ambition, 58));
    const aggression = inheritTrait(meanTrait(p1Pers.aggression, p2Pers.aggression, 48));
    const caution = inheritTrait(meanTrait(p1Pers.caution, p2Pers.caution, 55));
    const integrity = inheritTrait(meanTrait(p1Pers.integrity, p2Pers.integrity, 58));
    const charisma = inheritTrait(meanTrait(p1Pers.charisma, p2Pers.charisma, 58));

    const parentIdeologies = [parent1.ideology, parent2 ? parent2.ideology : null].filter(Boolean);
    const allIdeologies = ['Moderate', 'Nationalist', 'Reformist', 'Technocrat', 'Populist', 'Conservative', 'Socialist'];
    const ideology = (parentIdeologies.length > 0 && rng.chance(0.72)) ? rng.pick(parentIdeologies) : rng.pick(allIdeologies);

    const houseId = opts.houseId || parent1.kinV250?.houseId || (parent2 && parent2.kinV250?.houseId) || null;
    const age = opts.age !== undefined ? opts.age : rng.int(14, 21);
    const birthYear = (world.year || 2026) - age;
    const seq = world.lifePathV270.nextYouthSeq++;
    const gender = rng.chance(0.5) ? 'M' : 'F';

    // Generate clean name without digits
    const p1Parts = String(parent1.name || 'กิตติ พงศ์ไพศาล').trim().split(/\s+/);
    const surname = p1Parts.length > 1 ? p1Parts[p1Parts.length - 1] : 'วรโชติ';
    const givenPool = ['ภัทร', 'ธนกร', 'นภัส', 'กานต์', 'ปวีร์', 'อคิราภ์', 'ชยพล', 'พิชญา', 'รวิศ', 'วรัญญา', 'ธีรภัทร', 'อารยา', 'ณัฐดนัย', 'แพรวา', 'ศุภกร', 'พิมพ์ชนก'];
    const given = givenPool[(seq + rng.int(0, givenPool.length - 1)) % givenPool.length];
    const name = opts.name || `${given} ${surname}`.replace(/[0-9]/g, '');

    const youth = {
      id: `YTH_V270_${seq}`,
      name,
      gender,
      parentIds: [parent1.id, ...(parent2 ? [parent2.id] : [])],
      parentTrack: parent1.track || parent1.occupationTrack || 'civilian',
      parentWealthM: (parent1.wealthM || 25) + (parent2 ? (parent2.wealthM || 0) : 0),
      houseId,
      stateId: st.id,
      birthYear,
      age,
      traits: {
        intelligence,
        ambition,
        aggression,
        caution,
        integrity,
        charisma,
        ideology
      },
      educationChoiceV270: null,
      careerChoiceV270: null,
      convertedNpcId: null
    };

    world.youthV270.push(youth);
    return youth;
  }

  function computeLifePathScoresV270(world, person, opts = {}) {
    const stId = opts.stateId || person.stateId || null;
    const st = (world && world.states && world.states[stId]) || (world && world.states && Object.values(world.states)[0]);
    if (st && !st.needsV270 && !opts.readOnly) computeStateNeedsV270(world, st, { silent: true });
    const needs = (st && st.needsV270) || {};

    const tr = person.traits || {
      intelligence: person.intelligence ?? 62,
      ambition: person.personality?.ambition ?? 58,
      aggression: person.personality?.aggression ?? 48,
      caution: person.personality?.caution ?? 55,
      integrity: person.personality?.integrity ?? 58,
      charisma: person.personality?.charisma ?? 58,
      ideology: person.ideology || 'Moderate'
    };

    // Parent info
    const parentIds = person.parentIds || person.kinV250?.parentIds || [];
    const parent1 = parentIds[0] && world?.npcs ? world.npcs[parentIds[0]] : null;
    const parentTrack = person.parentTrack || (parent1 ? (parent1.track || parent1.occupationTrack) : null);
    const houseId = person.houseId || person.kinV250?.houseId || (parent1 && parent1.kinV250?.houseId) || null;
    const house = houseId && world?.kinV250?.houses ? world.kinV250.houses[houseId] : null;
    const effWealthM = (person.wealthM ?? person.parentWealthM ?? (parent1?.wealthM || 20)) + (house ? (house.wealthM || 0) * 0.15 : 0);

    // State context
    const wars = st && typeof getWarsOf === 'function' ? getWarsOf(world, st.id) : [];
    const atWar = wars.length > 0;
    const milInf = st?.politicalPressures?.militaryInfluence ?? 45;
    const oppStr = st?.politicalPressures?.oppositionStrength ?? 45;
    const mediaCtrl = st?.informationOps?.mediaControl ?? st?.politicalPressures?.mediaControl ?? 35;
    const isAuth = st ? ['Authoritarian', 'Military_Junta', 'Communist', 'One_Party', 'Absolute_Monarchy'].includes(st.regimeCategory) : false;
    const isDem = st ? ['Democracy', 'Constitutional_Monarchy'].includes(st.regimeCategory) : true;

    const needDef = needs.DEFENSE_EQUIPMENT?.intensity ?? 35;
    const needAi = needs.AI_TECH_EDUCATION?.intensity ?? 40;
    const needSemi = needs.SEMICONDUCTORS?.intensity ?? 40;
    const needRecon = needs.RECONSTRUCTION?.intensity ?? 30;
    const needHous = needs.HOUSING_REFUGEE_SERVICES?.intensity ?? 25;
    const needMedia = needs.MEDIA_ENTERTAINMENT?.intensity ?? 25;
    const topNeeds = st ? getTopNeedsV270(world, st.id, 2) : [];
    const maxUnmet = topNeeds[0]?.unmetPct ?? 40;

    // Check mentor availability in state in O(1)
    const pos = (st && st.positions) || {};
    const hasMilMentor = Boolean(pos.SUPREME_COMMANDER || pos.DEFENSE_MINISTER);
    const hasPolMentor = Boolean(pos.HEAD_OF_STATE || pos.PRIME_MINISTER || st?.partySystemV260?.rulingPartyId);
    const hasBizMentor = Boolean(pos.INDUSTRY_MINISTER || pos.FINANCE_MINISTER);
    const hasAcadMentor = (st?.educationIndex ?? 68) >= 60;

    const hasMovement = (world?.undergroundV250?.movements || []).some((m) => m && m.stateId === stId);
    const hasFamilyScandal = (world?.scandalV240?.active || []).some((sc) => sc && parentIds.includes(sc.subjectId)) || Boolean(person._familyScandalV270);

    const scores = {};
    const reasonsByPath = {};

    // 1. MILITARY
    scores.MILITARY = Math.round(
      14 +
      tr.aggression * 0.22 +
      tr.ambition * 0.12 +
      (parentTrack === 'military' ? 12 : 0) +
      (house && house.type === 'MILITARY' ? 8 : 0) +
      (hasMilMentor ? 6 : 0) +
      Math.max(0, needDef - 35) * 0.52 +
      (atWar ? 22 : 0) +
      Math.max(0, milInf - 40) * 0.22 +
      (isAuth ? 6 : 0)
    );
    reasonsByPath.MILITARY = atWar || needDef >= 65
      ? `ประเทศอยู่ในภาวะศึกสงครามและต้องการกำลังพล/ยุทโธปกรณ์สูง (${needDef}/100)`
      : (parentTrack === 'military' ? 'สืบทอดเกียรติยศสายทหารจากครอบครัวและตระกูล' : `มีบุคลิกเด็ดขาดกล้าตัดสินใจ (${tr.aggression}/100) และอิทธิพลกองทัพหนุนหลัง`);

    // 2. POLITICS
    scores.POLITICS = Math.round(
      15 +
      tr.charisma * 0.24 +
      tr.ambition * 0.18 +
      (parentTrack === 'political' ? 12 : 0) +
      (house && (house.type === 'POLITICAL' || house.type === 'NOBLE') ? 8 : 0) +
      (hasPolMentor ? 6 : 0) +
      Math.max(0, oppStr - 35) * 0.22 +
      (isDem ? 8 : 0) +
      Math.max(0, 62 - (st?.approval || 60)) * 0.25
    );
    reasonsByPath.POLITICS = parentTrack === 'political' || (house && house.type === 'POLITICAL')
      ? `สืบทอดฐานเสียงการเมืองของครอบครัวและตระกูล (เสน่ห์ผู้นำ ${tr.charisma}/100)`
      : `ต้องการผลักดันการเปลี่ยนแปลงทางการเมือง (ความทะเยอทะยาน ${tr.ambition}/100)`;

    // 3. BUSINESS
    const isBizFamily = parentTrack === 'business' || (house && house.type === 'OLIGARCH') || Boolean(person.isBusinessFamilyV270);
    scores.BUSINESS = Math.round(
      14 +
      tr.ambition * 0.22 +
      tr.intelligence * 0.14 +
      (isBizFamily ? 18 : 0) +
      (effWealthM >= 60 ? 12 : (effWealthM >= 30 ? 6 : 0)) +
      (hasBizMentor ? 6 : 0) +
      Math.max(0, maxUnmet - 25) * 0.32 +
      (isDem ? 5 : 0)
    );
    reasonsByPath.BUSINESS = isBizFamily
      ? `เติบโตในตระกูลธุรกิจที่มีทุนหนุนหลัง (${Math.round(effWealthM)}M) และเห็นช่องว่างตลาด (${maxUnmet}%)`
      : `เล็งเห็นโอกาสเป็นผู้ประกอบการจากช่องว่างอุปทานในประเทศ (${maxUnmet}%)`;

    // 4. ACADEMIA
    scores.ACADEMIA = Math.round(
      14 +
      tr.intelligence * 0.28 +
      tr.caution * 0.12 +
      (parentTrack === 'academic' ? 12 : 0) +
      (hasAcadMentor ? 6 : 0) +
      Math.max(0, (needAi + needSemi) / 2 - 32) * 0.55
    );
    reasonsByPath.ACADEMIA = (needAi >= 65 || needSemi >= 65)
      ? `ประเทศขาดแคลนเทคโนโลยี AI/เซมิคอนดักเตอร์และบุคลากรวิจัยระดับสูง (${Math.round((needAi + needSemi) / 2)}/100)`
      : `มีความสามารถทางสติปัญญาโดดเด่น (${tr.intelligence}/100) มุ่งมั่นสร้างองค์ความรู้ใหม่`;

    // 5. CIVIL_SERVICE
    scores.CIVIL_SERVICE = Math.round(
      15 +
      tr.integrity * 0.22 +
      tr.caution * 0.18 +
      (parentTrack === 'civilian' ? 12 : 0) +
      (isAuth ? 9 : 3) +
      Math.max(0, (needRecon + needHous) / 2 - 30) * 0.30
    );
    reasonsByPath.CIVIL_SERVICE = `ยึดมั่นในความซื่อสัตย์ (${tr.integrity}/100) และต้องการบริหารงานแผ่นดินบำบัดทุกข์บำรุงสุข`;

    // 6. MEDIA
    scores.MEDIA = Math.round(
      12 +
      tr.charisma * 0.22 +
      tr.integrity * 0.18 +
      needMedia * 0.24 +
      (isDem ? 7 : -10) -
      (mediaCtrl > 70 ? 8 : 0)
    );
    reasonsByPath.MEDIA = `ใช้ทักษะการสื่อสาร (${tr.charisma}/100) ตรวจสอบอำนาจรัฐและขับเคลื่อนสังคม`;

    // 7. UNDERGROUND (only viable when conditions exist)
    const ugViable = hasMovement || isAuth || (st?.stability || 70) < 48 || hasFamilyScandal;
    scores.UNDERGROUND = ugViable
      ? Math.round(8 + tr.aggression * 0.20 + Math.max(0, 70 - (st?.stability || 70)) * 0.45 + (hasMovement ? 14 : 0) + (hasFamilyScandal ? 14 : 0))
      : 2;
    reasonsByPath.UNDERGROUND = `ได้รับผลกระทบจากความอยุติธรรมทางการเมืองและเข้าร่วมขบวนการต่อต้านในพื้นที่`;

    // 8. EMIGRATE (only viable under war, low stability, or high migration pressure)
    const emigViable = atWar || (st?.stability || 70) < 45 || (st?.migrationV230?.emigratedM || 0) > 0.1;
    scores.EMIGRATE = emigViable
      ? Math.round(8 + tr.caution * 0.20 + (atWar ? 16 : 0) + Math.max(0, 60 - (st?.stability || 70)) * 0.45)
      : 3;
    reasonsByPath.EMIGRATE = `แสวงหาความปลอดภัยและโอกาสก้าวหน้าในต่างแดนท่ามกลางวิกฤตในประเทศ`;

    // Wave 4: Continuity from age-18 educationChoiceV270 -> age-22 career + Link 2 _latestNeedScoresV270 + Human Core mind values/ideology6
    if (opts.stage !== 'EDUCATION' && person && person.educationChoiceV270 && scores[person.educationChoiceV270] !== undefined) {
      scores[person.educationChoiceV270] = Math.round(scores[person.educationChoiceV270] + 14);
      reasonsByPath[person.educationChoiceV270] = `ต่อยอดจากสายการเรียนที่เลือกตั้งแต่วัย 18 ปี และ${reasonsByPath[person.educationChoiceV270]}`;
    }
    if (person && person._latestNeedScoresV270 && typeof person._latestNeedScoresV270 === 'object') {
      for (const pk in scores) {
        const cachedSc = person._latestNeedScoresV270[pk];
        if (typeof cachedSc === 'number' && Number.isFinite(cachedSc)) {
          scores[pk] = Math.round(scores[pk] * 0.90 + cachedSc * 0.10);
        }
      }
    }
    if (person && person.mind) {
      const mv = person.mind.values || {};
      const mi = person.mind.ideology6 || {};
      scores.MILITARY = Math.round(scores.MILITARY + ((mv.glory || 12) - 12) * 0.35 + ((mv.security || 14) - 14) * 0.25 + (mi.mil || 0) * 0.06);
      scores.BUSINESS = Math.round(scores.BUSINESS + ((mv.prosperity || 14) - 14) * 0.40 + (mi.econ || 0) * 0.06);
      scores.POLITICS = Math.round(scores.POLITICS + ((mv.legacy || 12) - 12) * 0.30 + ((mv.order || 14) - 14) * 0.20);
      scores.CIVIL_SERVICE = Math.round(scores.CIVIL_SERVICE + ((mv.order || 14) - 14) * 0.35 + ((mv.justice || 12) - 12) * 0.25);
      scores.MEDIA = Math.round(scores.MEDIA + ((mv.justice || 12) - 12) * 0.35 + ((mv.autonomy || 12) - 12) * 0.25 - (mi.auth || 0) * 0.05);
      if (ugViable) scores.UNDERGROUND = Math.round(scores.UNDERGROUND + ((mv.autonomy || 12) - 12) * 0.35 - (mi.auth || 0) * 0.05);
    }

    return { scores, reasonsByPath, effWealthM, house, st };
  }

  function enrollNpcInPartyPoliticsV270(world, npc, rngInstance = null) {
    if (!world || !npc || !world.states?.[npc.stateId]) return null;
    ensureLifePathStateV270(world);
    if (typeof ensurePartiesV260 === 'function') ensurePartiesV260(world);
    const rng = rngInstance || new SeededRNG(((world.seed || 2026) + (world.tick || 1) * 8537) >>> 0);
    const st = world.states[npc.stateId];
    const parties = typeof getActivePartiesOfStateV260 === 'function' ? getActivePartiesOfStateV260(world, st.id, false) : [];

    // Check if extreme ideology & low compatibility -> 3%/year chance (or forced) to found a micro-party
    let bestParty = null;
    let bestCompat = -1;
    for (let i = 0; i < parties.length; i++) {
      const p = parties[i];
      if (!p || (p.memberIds || []).length >= 60) continue;
      let compat = typeof computeNpcPartyCompatibilityV260 === 'function' ? computeNpcPartyCompatibilityV260(npc, p) : 55;
      if (npc.kinV250?.houseId && (p.patronHouseIds || []).includes(npc.kinV250.houseId)) compat += 18;
      if (compat > bestCompat) {
        bestCompat = compat;
        bestParty = p;
      }
    }

    const isExtremeIdeology = ['Socialist', 'Nationalist', 'Populist', 'Reformist'].includes(npc.ideology);
    if ((bestCompat < 45 || isExtremeIdeology) && typeof foundPartyV260 === 'function' && (npc._forceMicroPartyV270 || rng.chance(0.06))) {
      const fRes = foundPartyV260(world, st.id, null, {
        foundedBy: 'PARLIAMENTARY_SPLIT',
        founderNpcId: npc.id,
        rng
      });
      if (fRes && fRes.ok && fRes.party) {
        bestParty = fRes.party;
        world.lifePathV270.politicsStats.microPartiesFounded++;
      }
    }

    if (bestParty) {
      npc.partyId = bestParty.id;
      if (!bestParty.memberIds.includes(npc.id) && bestParty.memberIds.length < 60) {
        bestParty.memberIds.push(npc.id);
      }
      if (!npc.partyRole) npc.partyRole = 'MEMBER';
    }

    npc.politicsLadderV270 = {
      stage: 'LOCAL_ORGANIZER',
      partyId: bestParty ? bestParty.id : null,
      candidateInElections: [],
      enrolledYear: world.year || 2026,
      stepsHistory: [
        {
          year: world.year || 2026,
          tick: world.tick || 0,
          stage: 'LOCAL_ORGANIZER',
          partyName: bestParty ? bestParty.name : 'อิสระ',
          reasonTh: `เริ่มต้นทำงานการเมืองท้องถิ่นสังกัด${bestParty ? bestParty.name : 'กลุ่มการเมืองใหม่'}`
        }
      ]
    };
    world.lifePathV270.politicsStats.enrolled++;
    return bestParty;
  }

  function decideLifePathV270(world, person, rngInstance = null, opts = {}) {
    if (!world || !person) return null;
    const isReadOnly = Boolean(opts && (opts.readOnly || opts.dryRun));
    if (!isReadOnly) ensureLifePathStateV270(world);
    const rng = rngInstance || new SeededRNG(((world.seed || 2026) + (world.tick || 1) * 8803 + hashStr(String(person.id || person.name || 'P'))) >>> 0);

    const { scores, reasonsByPath, effWealthM, house, st } = computeLifePathScoresV270(world, person, opts);
    let choice = 'CIVIL_SERVICE';
    if (isReadOnly) {
      let bestScore = -Infinity;
      Object.keys(scores || {}).forEach((k) => {
        if (scores[k] > bestScore) { bestScore = scores[k]; choice = k; }
      });
    } else {
      // Softmax with temperature 12
      const dec = decideV270(world, person, scores, [], rng, 12);
      choice = dec.choice || 'CIVIL_SERVICE';
    }
    const mainReason = reasonsByPath[choice] || 'เลือกตามความถนัดและความต้องการของประเทศ';
    const topNeed = st ? getTopNeedsV270(world, st.id, 1)[0] : null;
    const reasonsTh = [
      mainReason,
      ...(topNeed ? [`ความต้องการสูงสุดของ${st.name}คือด้าน${topNeed.nameTh} (${topNeed.intensity}/100)`] : [])
    ];

    const age = person.age || 22;
    const lifePathRecord = {
      chosenAtAge: age,
      chosenYear: world.year || 2026,
      chosenTick: world.tick || 0,
      choice,
      labelTh: LIFE_PATH_LABELS_TH_V270[choice] || choice,
      scores,
      reasonsTh,
      topNeedId: topNeed ? topNeed.id : null,
      history: Array.isArray(person.lifePathV270?.history) ? person.lifePathV270.history.slice() : []
    };
    lifePathRecord.history.unshift({
      year: world.year || 2026,
      tick: world.tick || 0,
      age,
      event: opts.stage === 'EDUCATION' ? 'EDUCATION_PATH' : 'CAREER_PATH',
      choice,
      reasonTh: mainReason
    });
    if (isReadOnly) return lifePathRecord;
    person.lifePathV270 = lifePathRecord;

    // If person is an NPC (or being finalized as an NPC), set track, positionId, memories, and hooks
    const isNpc = Boolean(world.npcs && person.id && world.npcs[person.id]);
    if (isNpc && opts.stage !== 'EDUCATION') {
      if (choice === 'MILITARY') {
        person.track = 'military';
        person.occupationTrack = 'military';
        person.positionId = age <= 21 ? 'CADET_TRAINEE' : 'JUNIOR_OFFICER';
      } else if (choice === 'POLITICS') {
        person.track = 'political';
        person.occupationTrack = 'political';
        person.positionId = 'JUNIOR_OFFICER';
        enrollNpcInPartyPoliticsV270(world, person, rng);
      } else if (choice === 'BUSINESS') {
        person.track = 'business';
        person.occupationTrack = 'business';
        if (effWealthM >= 45 && topNeed && topNeed.unmetPct >= 18 && (world.companies || []).length < 220 && rng.chance(0.35)) {
          foundCompanyV270(world, person, st ? st.id : person.stateId, topNeed.id, {
            motiveTh: mainReason,
            rng
          });
        } else {
          person.positionId = 'CEO_DIRECTOR';
          const stComp = (world.companies || []).find((c) => c && c.stateId === person.stateId && !c.bankruptV270);
          if (stComp) person.assignedNodeId = stComp.id;
        }
      } else if (choice === 'ACADEMIA') {
        person.track = 'civilian';
        person.occupationTrack = 'academic';
        person.positionId = 'JUNIOR_OFFICER';
      } else if (choice === 'CIVIL_SERVICE') {
        person.track = 'civilian';
        person.occupationTrack = 'civilian';
        person.positionId = 'JUNIOR_OFFICER';
      } else if (choice === 'MEDIA') {
        person.track = 'civilian';
        person.occupationTrack = 'media';
        person.positionId = 'JUNIOR_OFFICER';
      } else if (choice === 'UNDERGROUND') {
        person.track = 'political';
        person.occupationTrack = 'underground';
        person.positionId = 'JUNIOR_OFFICER';
      } else if (choice === 'EMIGRATE') {
        person.track = 'civilian';
        person.occupationTrack = 'emigrant';
        const safeSt = Object.values(world.states || {}).find((s) => s && !s.isExiled && s.id !== person.stateId && (s.stability || 70) >= 70);
        if (safeSt) person.stateId = safeSt.id;
      }

      if (typeof recordNPCMemory === 'function') {
        recordNPCMemory(person, world.year || 2026, `ชีวประวัติ: เลือกเส้นทางชีวิต "${LIFE_PATH_LABELS_TH_V270[choice] || choice}" เมื่ออายุ ${age} ปี เพราะ${mainReason}`);
      }

      world.lifePathV270.trackCounts[choice] = (world.lifePathV270.trackCounts[choice] || 0) + 1;
      world.lifePathV270.recentDecisions.unshift({
        npcId: person.id,
        npcName: person.name,
        stateId: person.stateId,
        stateName: st ? st.name : person.stateId,
        age,
        choice,
        labelTh: LIFE_PATH_LABELS_TH_V270[choice] || choice,
        score: scores[choice] || 50,
        reasonTh: mainReason,
        topNeedId: topNeed ? topNeed.id : null,
        topNeedNameTh: topNeed ? topNeed.nameTh : '-',
        tick: world.tick || 0,
        year: world.year || 2026
      });
      if (world.lifePathV270.recentDecisions.length > 120) world.lifePathV270.recentDecisions.length = 120;

      // Chronicle only for notable people (house members, tier >= 3 parents, or first-of-a-kind)
      const isNotable = Boolean(house) || Boolean(opts.forceChronicle) || (world.lifePathV270.trackCounts[choice] <= 2);
      if (isNotable && st && !opts.silent) {
        const tpl = rng.pick(LIFEPATH_CHRONICLE_TEMPLATES_V270.DECISION);
        const msg = fillTemplateV250(tpl, {
          actor: person.name,
          age,
          state: st.name,
          pathTh: LIFE_PATH_LABELS_TH_V270[choice] || choice,
          score: scores[choice] || 60,
          reason: mainReason
        });
        addChronicle(world, 'LIFEPATH', msg, st.id, {
          personId: person.id,
          actorIds: [person.id],
          subKind: 'LIFEPATH_DECISION',
          motiveTh: mainReason,
          scoresV270: scores,
          reasonsThV270: reasonsTh
        });
      }
    }

    return lifePathRecord;
  }

  function convertYouthToNpcV270(world, youth, rngInstance = null) {
    if (!world || !youth || youth.convertedNpcId) return null;
    const st = world.states && world.states[youth.stateId];
    if (!st || st.isExiled) return null;

    const rng = rngInstance || new SeededRNG(((world.seed || 2026) + (world.tick || 1) * 9001 + hashStr(youth.id)) >>> 0);
    const newNpc = generateContextualNPC(world, rng, {
      stateId: st.id,
      age: Math.max(18, youth.age || 22),
      name: youth.name,
      track: 'civilian',
      occupationTrack: 'civilian',
      positionId: 'CADET_TRAINEE'
    });
    if (!newNpc) return null;

    // Copy inherited traits
    if (youth.traits) {
      newNpc.intelligence = youth.traits.intelligence;
      newNpc.ideology = youth.traits.ideology || newNpc.ideology;
      if (newNpc.personality) {
        newNpc.personality.ambition = youth.traits.ambition;
        newNpc.personality.aggression = youth.traits.aggression;
        newNpc.personality.caution = youth.traits.caution;
        newNpc.personality.integrity = youth.traits.integrity;
        newNpc.personality.charisma = youth.traits.charisma;
      }
    }

    // Link parents & house
    newNpc.parentIds = (youth.parentIds || []).slice();
    newNpc.parentTrack = youth.parentTrack;
    if (typeof ensureNPCDeepProfileV170 === 'function') ensureNPCDeepProfileV170(world, newNpc, rng);
    if (typeof ensureNPCPowerModelV200 === 'function') ensureNPCPowerModelV200(world, newNpc);
    const fatherId = youth.parentIds?.[0] || null;
    newNpc.fatherId = fatherId;
    newNpc.kinV250 = {
      houseId: youth.houseId || null,
      fatherId,
      parentIds: (youth.parentIds || []).slice(),
      parents: { fatherId, motherId: youth.parentIds?.[1] || null },
      children: [],
      childrenIds: [],
      siblings: [],
      siblingIds: [],
      ancestors: (youth.parentIds || []).slice(),
      spouse: null,
      spouseId: null
    };
    if (youth.houseId && world.kinV250?.houses?.[youth.houseId]) {
      const h = world.kinV250.houses[youth.houseId];
      h.extinct = false;
      if (!Array.isArray(h.memberIds)) h.memberIds = [];
      if (!h.memberIds.includes(newNpc.id)) h.memberIds.push(newNpc.id);
      if (!h.headOfHouseId || !world.npcs[h.headOfHouseId] || !world.npcs[h.headOfHouseId].alive) {
        h.headOfHouseId = newNpc.id;
      }
    }
    const pNpcMain = fatherId && world.npcs ? world.npcs[fatherId] : null;
    if (pNpcMain && pNpcMain.kinV250) {
      if (!Array.isArray(pNpcMain.kinV250.children)) pNpcMain.kinV250.children = [];
      const existingCh = pNpcMain.kinV250.children.find((c) => c && (c.name === newNpc.name || c.npcId === newNpc.id));
      if (existingCh) {
        existingCh.npcId = newNpc.id;
        existingCh.age = newNpc.age;
        if (existingCh.inheritedM > 0) {
          newNpc.wealthM = +((newNpc.wealthM || 0) + existingCh.inheritedM).toFixed(2);
          existingCh.inheritedM = 0;
        }
      } else {
        pNpcMain.kinV250.children.push({ npcId: newNpc.id, name: newNpc.name, age: newNpc.age, alive: true, gender: newNpc.gender });
      }
      const sibIds = pNpcMain.kinV250.children.map((c) => c.npcId).filter((id) => id && id !== newNpc.id && world.npcs[id]);
      newNpc.siblingIds = sibIds.slice();
      newNpc.kinV250.siblingIds = sibIds.slice();
      sibIds.forEach((sid) => {
        const sNpc = world.npcs[sid];
        if (sNpc && sNpc.kinV250) {
          if (!Array.isArray(sNpc.kinV250.siblingIds)) sNpc.kinV250.siblingIds = [];
          if (!sNpc.kinV250.siblingIds.includes(newNpc.id)) sNpc.kinV250.siblingIds.push(newNpc.id);
        }
      });
      if (typeof assignHeirPartyInheritanceV260 === 'function') {
        assignHeirPartyInheritanceV260(world, pNpcMain, newNpc);
      }
    }
    if (!Array.isArray(newNpc.relationships)) newNpc.relationships = [];
    for (let i = 0; i < (youth.parentIds || []).length; i++) {
      const pid = youth.parentIds[i];
      const pNpc = world.npcs && world.npcs[pid];
      if (!pNpc) continue;
      if (!newNpc.relationships.some((r) => r.targetId === pid)) {
        newNpc.relationships.push({
          targetId: pid,
          type: 'family',
          strength: 82,
          trust: 80,
          loyalty: 80,
          reciprocity: 78,
          visibility: 'public',
          reason: 'บิดา/มารดาสายเลือดเดียวกัน',
          history: []
        });
      }
    }

    // Wave 4: Carry over age-18 education choice & Link 2 need snapshot AND hydrate Human Core mind BEFORE career decision!
    if (youth.educationChoiceV270) newNpc.educationChoiceV270 = youth.educationChoiceV270;
    if (youth._latestNeedScoresV270) newNpc._latestNeedScoresV270 = youth._latestNeedScoresV270;
    if (!newNpc.mind && typeof ensureHumanCoreV310 === 'function') {
      ensureHumanCoreV310(world, newNpc, rng);
    }
    youth.convertedNpcId = newNpc.id;
    const lp = decideLifePathV270(world, newNpc, rng, { stage: 'CAREER' });
    youth.careerChoiceV270 = lp ? lp.choice : newNpc.track;
    return newNpc;
  }

  // Politics ladder progression & election candidacy slating
  const POLITICS_LADDER_STAGES_V270 = [
    'LOCAL_ORGANIZER',
    'CITY_COUNCILOR',
    'CITY_GOVERNOR',
    'NATIONAL_MP',
    'CABINET_MINISTER',
    'PARTY_LEADER'
  ];

  const POLITICS_STAGE_LABELS_TH_V270 = {
    LOCAL_ORGANIZER: 'แกนนำจัดตั้งมวลชนท้องถิ่น',
    CITY_COUNCILOR: 'สมาชิกสภามหานคร/สภาภูมิภาค',
    CITY_GOVERNOR: 'ผู้ว่าราชการมหานคร',
    NATIONAL_MP: 'สมาชิกสภาผู้แทนราษฎรระดับชาติ',
    CABINET_MINISTER: 'รัฐมนตรีร่วมคณะรัฐบาล',
    PARTY_LEADER: 'หัวหน้าพรรคการเมืองระดับชาติ'
  };

  function stepPoliticsCareerLadderV270(world, npc, rngInstance = null) {
    if (!world || !npc || !npc.alive || npc.retired) return null;
    ensureLifePathStateV270(world);
    const rng = rngInstance || new SeededRNG(((world.seed || 2026) + (world.tick || 1) * 9209 + hashStr(npc.id)) >>> 0);
    if (!npc.politicsLadderV270) {
      enrollNpcInPartyPoliticsV270(world, npc, rng);
    }
    const lad = npc.politicsLadderV270;
    if (!lad) return null;

    const st = world.states && world.states[npc.stateId];
    if (!st || st.isExiled) return null;

    // Ensure party membership
    if (!npc.partyId || !world.partyV260?.parties?.[npc.partyId] || world.partyV260.parties[npc.partyId].status === 'DISSOLVED') {
      enrollNpcInPartyPoliticsV270(world, npc, rng);
    }
    const party = npc.partyId && world.partyV260?.parties ? world.partyV260.parties[npc.partyId] : null;
    const pop = party ? (party.popularity || 35) : 30;
    const charisma = npc.personality?.charisma ?? 58;
    const hasScandal = (world.scandalV240?.active || []).some((sc) => sc && sc.subjectId === npc.id);

    // Register as candidate in upcoming/recent election slate
    const yearKey = `EL_${st.id}_${world.year || 2026}`;
    if (!lad.candidateInElections.includes(yearKey)) {
      lad.candidateInElections.push(yearKey);
      world.lifePathV270.politicsStats.candidatesSlated++;
    }

    const curIdx = POLITICS_LADDER_STAGES_V270.indexOf(lad.stage);
    if (curIdx < 0 || curIdx >= POLITICS_LADDER_STAGES_V270.length - 1) return lad;

    const promoProb = clamp(0.18 + (charisma - 50) * 0.005 + (pop - 30) * 0.004 - (hasScandal ? 0.25 : 0), 0.08, 0.72);
    if (rng.chance(promoProb)) {
      const nextStage = POLITICS_LADDER_STAGES_V270[curIdx + 1];
      lad.stage = nextStage;
      const stageTh = POLITICS_STAGE_LABELS_TH_V270[nextStage] || nextStage;
      const reasonTh = `สร้างฐานเสียงใน${party ? party.name : st.name} (เสน่ห์ ${charisma}/100, คะแนนนิยมพรรค ${Math.round(pop)}%)`;
      lad.stepsHistory.unshift({
        year: world.year || 2026,
        tick: world.tick || 0,
        stage: nextStage,
        stageTh,
        partyName: party ? party.name : st.name,
        reasonTh
      });
      if (npc.lifePathV270 && Array.isArray(npc.lifePathV270.history)) {
        npc.lifePathV270.history.unshift({
          year: world.year || 2026,
          tick: world.tick || 0,
          age: npc.age || 30,
          event: 'POLITICS_LADDER',
          choice: nextStage,
          reasonTh
        });
      }

      const protectedSeniorRoles = new Set(['HEAD_OF_STATE', 'PRIME_MINISTER', 'DEFENSE_MINISTER', 'FOREIGN_MINISTER', 'FINANCE_MINISTER', 'INTERIOR_MINISTER', 'INDUSTRY_MINISTER', 'CHIEF_SCIENTIST', 'INTELLIGENCE_CHIEF', 'SUPREME_COMMANDER', 'ARMY_CHIEF', 'NAVY_CHIEF', 'AIR_FORCE_CHIEF', 'CENTRAL_BANK_GOVERNOR']);
      const isProtectedRole = protectedSeniorRoles.has(npc.positionId) || (st.positions && Object.values(st.positions).includes(npc.id));
      if (!isProtectedRole) {
        if (nextStage === 'CITY_COUNCILOR') {
          npc.positionId = 'MID_OFFICER';
        } else if (nextStage === 'CITY_GOVERNOR') {
          npc.positionId = 'CITY_GOVERNOR';
        } else if (nextStage === 'NATIONAL_MP') {
          npc.positionId = 'SENIOR_OFFICIAL';
        } else if (nextStage === 'CABINET_MINISTER') {
          if (!['HEAD_OF_STATE', 'PRIME_MINISTER', 'PARTY_LEADER'].includes(npc.positionId)) {
            npc.positionId = 'INDUSTRY_MINISTER';
          }
        } else if (nextStage === 'PARTY_LEADER' && party) {
          party.leaderId = npc.id;
          npc.partyRole = 'LEADER';
          npc.positionId = 'PARTY_LEADER';
        }
      } else if (nextStage === 'PARTY_LEADER' && party) {
        party.leaderId = npc.id;
        npc.partyRole = 'LEADER';
      }

      world.lifePathV270.politicsStats.ladderPromotions++;
      if (typeof incLinkFireV270 === 'function') incLinkFireV270(world, 'POLITICS_PATH_PARTY_CANDIDACY', 1);

      if (nextStage === 'CITY_GOVERNOR' || nextStage === 'CABINET_MINISTER' || nextStage === 'PARTY_LEADER') {
        const tpl = rng.pick(LIFEPATH_CHRONICLE_TEMPLATES_V270.POLITICS_LADDER);
        const msg = fillTemplateV250(tpl, {
          actor: npc.name,
          age: npc.age || 32,
          party: party ? party.name : 'พรรคการเมือง',
          state: st.name,
          stageTh,
          pop: Math.round(pop),
          reason: reasonTh
        });
        addChronicle(world, 'LIFEPATH', msg, st.id, {
          personId: npc.id,
          actorIds: [npc.id],
          partyId: party ? party.id : undefined,
          subKind: 'POLITICS_LADDER',
          motiveTh: reasonTh
        });
      }
    }
    return lad;
  }

  // Mid-life switches (6 required kinds)
  const MIDLIFE_SWITCH_LABELS_TH_V270 = {
    POLITICIAN_TO_FOUNDER: 'นักการเมืองผันตัวเป็นผู้ก่อตั้งบริษัทเอกชน',
    GENERAL_TO_PATRON_OR_DEFENSE_CHAIR: 'นายพลเกษียณผันตัวเป็นผู้อุปถัมภ์พรรคและประธานบริษัทอาวุธ',
    SCANDAL_OFFICIAL_TO_EXILE_OR_FOUNDER: 'ข้าราชการ/นักการเมืองพ้นตำแหน่งผันตัวสู่ธุรกิจหรือเคลื่อนไหวการเมือง',
    TYCOON_TO_PARTY_FOUNDER: 'มหาเศรษฐีเจ้าสัวหลายบริษัทตั้งพรรคการเมืองของตนเอง',
    ACADEMIC_TO_EDUCATION_MINISTER: 'นักวิชาการ/นักวิทยาศาสตร์ก้าวสู่ตำแหน่งรัฐมนตรีบริหารประเทศ',
    REFUGEE_OR_DISINHERITED_HEIR_SWITCH: 'ทายาทไร้กองมรดก/ผู้อพยพสร้างตัวใหม่ในสายทหารหรือธุรกิจ'
  };

  function executeMidLifeSwitchV270(world, npc, switchKind, rngInstance = null) {
    if (!world || !npc || !npc.alive) return { ok: false, reason: 'ไม่พบตัวละครที่มีชีวิต' };
    ensureLifePathStateV270(world);
    const rng = rngInstance || new SeededRNG(((world.seed || 2026) + (world.tick || 1) * 9431 + hashStr(npc.id + switchKind)) >>> 0);
    const st = world.states && world.states[npc.stateId];
    if (!st || st.isExiled) return { ok: false, reason: 'ไม่พบรัฐของตัวละคร' };
    const isActiveTopLeader = (st.positions && (st.positions.HEAD_OF_STATE === npc.id || st.positions.PRIME_MINISTER === npc.id));
    if (isActiveTopLeader && switchKind !== 'TYCOON_TO_PARTY_FOUNDER') {
      return { ok: false, reason: 'ผู้นำสูงสุดที่ยังดำรงตำแหน่งอยู่ไม่สามารถเปลี่ยนสายอาชีพกลางคันได้' };
    }

    let reasonTh = '';
    const switchTh = MIDLIFE_SWITCH_LABELS_TH_V270[switchKind] || switchKind;

    if (switchKind === 'POLITICIAN_TO_FOUNDER') {
      npc.track = 'business';
      npc.occupationTrack = 'business';
      npc._forcedOutV270 = true;
      if ((npc.wealthM || 0) < 25) npc.wealthM = 35;
      const topNeed = getTopNeedsV270(world, st.id, 1)[0];
      reasonTh = `พ้นจากตำแหน่งทางการเมืองและนำสายสัมพันธ์มาลงทุนด้าน${topNeed ? topNeed.nameTh : 'อุตสาหกรรมยุทธศาสตร์'}`;
      if (topNeed && (world.companies || []).length < 220) {
        foundCompanyV270(world, npc, st.id, topNeed.id, { motiveTh: reasonTh, rng, force: true });
      }
    } else if (switchKind === 'GENERAL_TO_PATRON_OR_DEFENSE_CHAIR') {
      reasonTh = 'เกษียณจากราชการทหารและนำบารมีกองทัพเข้าหนุนหลังพรรคการเมืองและอุตสาหกรรมป้องกันประเทศ';
      const parties = typeof getActivePartiesOfStateV260 === 'function' ? getActivePartiesOfStateV260(world, st.id, false) : [];
      const milParty = parties.find((p) => p.archetype === 'MILITARY_BACKED' || p.archetype === 'CONSERVATIVE_ESTABLISHMENT') || parties[0];
      if (milParty) {
        if (!milParty.links) milParty.links = { patronHouseIds: [], movementIds: [], companyIds: [], militaryBackerIds: [], foreignSponsorStateId: null, allianceStance: {} };
        if (!milParty.links.militaryBackerIds.includes(npc.id)) milParty.links.militaryBackerIds.push(npc.id);
        npc.partyId = milParty.id;
      }
      const defComp = (world.companies || []).find((c) => c && c.stateId === st.id && mapSectorToNeedIdV270(c.sector) === 'DEFENSE_EQUIPMENT');
      if (defComp) {
        npc.assignedNodeId = defComp.id;
      }
    } else if (switchKind === 'SCANDAL_OFFICIAL_TO_EXILE_OR_FOUNDER') {
      npc._scandalFallenV240 = true;
      npc.track = 'business';
      npc.occupationTrack = 'business';
      if ((npc.wealthM || 0) < 25) npc.wealthM = 30;
      reasonTh = 'ได้รับผลกระทบจากมรสุมคดีการเมืองจึงผันตัวออกนอกภาครัฐเข้าสู่ภาคธุรกิจเอกชน';
    } else if (switchKind === 'TYCOON_TO_PARTY_FOUNDER') {
      npc.track = 'political';
      npc.occupationTrack = 'political';
      reasonTh = `ผู้ประกอบการใหญ่ที่มีฐานธุรกิจมั่นคงตัดสินใจก่อตั้งพรรคการเมืองเพื่อผลักดันนโยบายเศรษฐกิจโดยตรง`;
      if (typeof foundPartyV260 === 'function') {
        foundPartyV260(world, st.id, 'BUSINESS_TECHNOCRAT', {
          foundedBy: 'BUSINESS_TYCOON',
          founderNpcId: npc.id,
          archetype: 'BUSINESS_TECHNOCRAT',
          rng
        });
      }
    } else if (switchKind === 'ACADEMIC_TO_EDUCATION_MINISTER') {
      npc.track = 'political';
      npc.occupationTrack = 'political';
      npc.positionId = 'CHIEF_SCIENTIST';
      if (st.positions && !st.positions.CHIEF_SCIENTIST) {
        st.positions.CHIEF_SCIENTIST = npc.id;
      }
      reasonTh = `ได้รับเชิญจากรัฐบาล ${st.name} ให้เข้าดำรงตำแหน่งรัฐมนตรีเพื่อแก้โจทย์วิจัยและเทคโนโลยีการศึกษา`;
    } else if (switchKind === 'REFUGEE_OR_DISINHERITED_HEIR_SWITCH') {
      if (rng.chance(0.5)) {
        npc.track = 'military';
        npc.occupationTrack = 'military';
        npc.positionId = 'JUNIOR_OFFICER';
        reasonTh = 'ทายาทสายรองที่ไร้กองมรดกตัดสินใจสร้างชื่อเสียงด้วยตนเองผ่านราชการทหาร';
      } else {
        npc.track = 'business';
        npc.occupationTrack = 'business';
        if ((npc.wealthM || 0) < 20) npc.wealthM = 24;
        reasonTh = 'ใช้ทักษะเฉพาะตัวก่อร่างสร้างธุรกิจขนาดย่อมเพื่อตั้งหลักปักฐานใหม่';
      }
    }

    if (!npc.lifePathV270) {
      npc.lifePathV270 = {
        chosenAtAge: npc.age || 35,
        choice: npc.track ? npc.track.toUpperCase() : 'BUSINESS',
        scores: {},
        reasonsTh: [reasonTh],
        history: []
      };
    }
    if (!Array.isArray(npc.lifePathV270.history)) npc.lifePathV270.history = [];
    npc.lifePathV270.history.unshift({
      year: world.year || 2026,
      tick: world.tick || 0,
      age: npc.age || 38,
      event: 'MIDLIFE_SWITCH',
      switchKind,
      switchTh,
      reasonTh
    });

    world.lifePathV270.switchCounts[switchKind] = (world.lifePathV270.switchCounts[switchKind] || 0) + 1;
    world.lifePathV270.switchFeed.unshift({
      npcId: npc.id,
      npcName: npc.name,
      stateId: st.id,
      stateName: st.name,
      age: npc.age || 38,
      switchKind,
      switchTh,
      reasonTh,
      tick: world.tick || 0,
      year: world.year || 2026
    });
    if (world.lifePathV270.switchFeed.length > 100) world.lifePathV270.switchFeed.length = 100;

    const tpl = rng.pick(LIFEPATH_CHRONICLE_TEMPLATES_V270.MIDLIFE_SWITCH);
    const msg = fillTemplateV250(tpl, {
      actor: npc.name,
      age: npc.age || 38,
      state: st.name,
      switchTh,
      reason: reasonTh
    });
    addChronicle(world, 'LIFEPATH', msg, st.id, {
      personId: npc.id,
      actorIds: [npc.id],
      subKind: switchKind,
      motiveTh: reasonTh
    });

    return { ok: true, npc, switchKind, reasonTh };
  }

  // Quarterly mid-life review (t % 30 === 28, <= 80 NPCs rotating)
  function runQuarterlyMidLifeSwitchReviewV270(world, rngInstance = null) {
    if (!world || !world.npcs || !world.states) return;
    ensureLifePathStateV270(world);
    const lp = world.lifePathV270;
    const rng = rngInstance || new SeededRNG(((world.seed || 2026) + (world.tick || 1) * 9643) >>> 0);

    const npcKeys = Object.keys(world.npcs);
    if (npcKeys.length === 0) return;
    const batchSize = Math.min(80, npcKeys.length);
    const startIdx = lp.switchCursor % npcKeys.length;
    lp.switchCursor = (startIdx + batchSize) % npcKeys.length;

    let switchedThisRun = 0;
    for (let i = 0; i < batchSize && switchedThisRun < 3; i++) {
      const npc = world.npcs[npcKeys[(startIdx + i) % npcKeys.length]];
      if (!npc || !npc.alive || (npc.age || 30) < 28) continue;
      if (npc._lastMidLifeSwitchYearV270 && (world.year || 2026) - npc._lastMidLifeSwitchYearV270 < 4) continue;

      let chosenKind = null;
      const ownedComps = (world.companies || []).filter((c) => c && (c.founderId === npc.id || c.ceoId === npc.id)).length;

      if (ownedComps >= 3 && npc.track !== 'political' && rng.chance(0.35)) {
        chosenKind = 'TYCOON_TO_PARTY_FOUNDER';
      } else if ((npc._scandalFallenV240 || (world.scandalV240?.archive || []).some((s) => s.subjectId === npc.id)) && rng.chance(0.35)) {
        chosenKind = 'SCANDAL_OFFICIAL_TO_EXILE_OR_FOUNDER';
      } else if (npc.track === 'military' && (npc.retired || (npc.age || 40) >= 54) && rng.chance(0.28)) {
        chosenKind = 'GENERAL_TO_PATRON_OR_DEFENSE_CHAIR';
      } else if (npc.track === 'political' && (npc.retired || npc.satisfaction < 42) && (npc.wealthM || 20) >= 20 && rng.chance(0.25)) {
        chosenKind = 'POLITICIAN_TO_FOUNDER';
      } else if ((npc.occupationTrack === 'academic' || (npc.intelligence || 60) >= 82) && npc.track === 'civilian' && rng.chance(0.22)) {
        chosenKind = 'ACADEMIC_TO_EDUCATION_MINISTER';
      } else if (((npc.wealthM || 20) < 15 || npc.occupationTrack === 'emigrant') && rng.chance(0.22)) {
        chosenKind = 'REFUGEE_OR_DISINHERITED_HEIR_SWITCH';
      }

      // Wave 4: Mind-aware fallback matching when NPC has strong drive/stress pivot (replaces blind quota-filling)
      if (!chosenKind && rng.chance(0.045)) {
        const m = npc.mind;
        const amb = m?.traits?.ambition ?? npc.personality?.ambition ?? 55;
        const str = m?.affect?.stress ?? 25;
        const scar = m?.affect?.integrityScar ?? 0;
        const pwrDef = m?.drives?.power?.deficit ?? 30;
        const wltDef = m?.drives?.wealth?.deficit ?? 30;
        const leastKinds = MIDLIFE_SWITCH_KINDS_V270.slice().sort((a, b) => (lp.switchCounts[a] || 0) - (lp.switchCounts[b] || 0));
        // Pick the rarest switch kind that fits this NPC's mind/background
        for (let lk = 0; lk < leastKinds.length; lk++) {
          const k = leastKinds[lk];
          if (k === 'TYCOON_TO_PARTY_FOUNDER' && (amb >= 60 || pwrDef >= 40)) { chosenKind = k; break; }
          if (k === 'SCANDAL_OFFICIAL_TO_EXILE_OR_FOUNDER' && (scar >= 8 || str >= 45 || (npc.satisfaction || 60) < 55)) { chosenKind = k; break; }
          if (k === 'GENERAL_TO_PATRON_OR_DEFENSE_CHAIR' && (npc.track === 'military' || (npc.age || 40) >= 48)) { chosenKind = k; break; }
          if (k === 'POLITICIAN_TO_FOUNDER' && (wltDef >= 35 || amb >= 58)) { chosenKind = k; break; }
          if (k === 'ACADEMIC_TO_EDUCATION_MINISTER' && ((npc.intelligence || 60) >= 62 || npc.track === 'civilian')) { chosenKind = k; break; }
          if (k === 'REFUGEE_OR_DISINHERITED_HEIR_SWITCH' && ((npc.wealthM || 30) < 40 || str >= 40)) { chosenKind = k; break; }
        }
        if (!chosenKind && (amb >= 65 || str >= 50)) chosenKind = leastKinds[0];
      }

      if (chosenKind) {
        npc._lastMidLifeSwitchYearV270 = world.year || 2026;
        const res = executeMidLifeSwitchV270(world, npc, chosenKind, rng);
        if (res && res.ok) switchedThisRun++;
      }
    }
  }

  // Annual Youth & Life-Path Cycle (hooked into runAnnualGenerationalAndCareerCycle & runAnnualKinCycleV250)
  function runAnnualLifePathAndYouthCycleV270(world, rngInstance = null) {
    if (!world || !world.states || !world.npcs) return;
    if (world._lastLifePathAnnualYearV270 === world.year) return;
    world._lastLifePathAnnualYearV270 = world.year;

    ensureLifePathStateV270(world);
    const rng = rngInstance || new SeededRNG(((world.seed || 2026) + (world.year || 2026) * 9901) >>> 0);

    // Prune youth records belonging to dissolved/non-existent states
    world.youthV270 = world.youthV270.filter((y) => y && world.states[y.stateId]);

    // 1. Age existing youths, run education choice at 18, and convert to NPCs at 22
    for (let i = 0; i < world.youthV270.length; i++) {
      const y = world.youthV270[i];
      if (!y || y.convertedNpcId) continue;
      y.age = (y.age || 16) + 1;
      if (y.age === 18 && !y.educationChoiceV270) {
        const ed = decideLifePathV270(world, y, rng, { stage: 'EDUCATION', silent: true });
        y.educationChoiceV270 = ed ? ed.choice : 'ACADEMIA';
      }
      if (y.age >= 22) {
        convertYouthToNpcV270(world, y, rng);
      }
    }
    // Prune already-converted youths so the 400 cap never freezes youth spawning
    world.youthV270 = world.youthV270.filter((y) => y && !y.convertedNpcId);

    // 2. Spawn new youth records from notable/house parents across shuffled non-exiled states (up to cap 400)
    const adultsBySt = {};
    const sortedNpcKeysLP = Object.keys(world.npcs).sort();
    for (let i = 0; i < sortedNpcKeysLP.length; i++) {
      const n = world.npcs[sortedNpcKeysLP[i]];
      if (n && n.alive && (n.age || 35) >= 26 && (n.age || 35) <= 62) {
        if (!adultsBySt[n.stateId]) adultsBySt[n.stateId] = [];
        if (adultsBySt[n.stateId].length < 12) adultsBySt[n.stateId].push(n);
      }
    }
    const liveStates = getShuffledIds(world.states, world.seed, world.year || 2026, 'youth_spawn')
      .map((id) => world.states[id])
      .filter((s) => s && !s.isExiled);
    for (let sIdx = 0; sIdx < liveStates.length && world.youthV270.length < 400; sIdx++) {
      const st = liveStates[sIdx];
      if (!rng.chance(0.45)) continue;
      const stAdults = adultsBySt[st.id];
      if (!stAdults || stAdults.length === 0) continue;
      const p1 = rng.pick(stAdults);
      const spId = p1.kinV250?.spouseId || p1.kinV250?.spouse?.npcId || null;
      const p2 = spId && world.npcs[spId] ? world.npcs[spId] : null;
      const y = spawnYouthRecordV270(world, p1, p2, { age: rng.int(15, 20), rng });
      if (y && y.age >= 18) {
        const ed = decideLifePathV270(world, y, rng, { stage: 'EDUCATION', silent: true });
        y.educationChoiceV270 = ed ? ed.choice : 'ACADEMIA';
      }
    }

    // 3. Assign lifePathV270 & step POLITICS-path ladder using canonical Fisher-Yates shuffle
    let lpAssigned = 0;
    let polStepped = 0;
    const allNpcKeys = getShuffledIds(world.npcs, world.seed, world.year || 2026, 'lifepath_step');
    for (let idx = 0; idx < allNpcKeys.length; idx++) {
      const npc = world.npcs[allNpcKeys[idx]];
      if (!npc || !npc.alive) continue;
      if (!npc.lifePathV270 && (npc.age || 30) <= 26 && lpAssigned < 16) {
        decideLifePathV270(world, npc, rng, { stage: 'CAREER', silent: true });
        lpAssigned++;
      }
      if ((npc.lifePathV270?.choice === 'POLITICS' || npc.politicsLadderV270) && polStepped < 30) {
        stepPoliticsCareerLadderV270(world, npc, rng);
        polStepped++;
      }
      if (lpAssigned >= 16 && polStepped >= 30) break;
    }

    // Keep total NPC count <= 2600 during multi-year simulations while protecting all officeholders, leaders, CEOs, and house heads
    const npcKeysAfter = Object.keys(world.npcs);
    if (npcKeysAfter.length > 2580) {
      const protectedIds = new Set();
      Object.values(world.states).forEach((s) => {
        if (!s) return;
        Object.values(s.positions || {}).forEach((id) => { if (id) protectedIds.add(id); });
        if (s.centralBank?.governorId) protectedIds.add(s.centralBank.governorId);
      });
      Object.values(world.cities || {}).forEach((c) => { if (c?.governorId) protectedIds.add(c.governorId); });
      Object.values(world.camps || {}).forEach((c) => { if (c?.commanderId) protectedIds.add(c.commanderId); });
      Object.values(world.carriers || {}).forEach((c) => { if (c?.commanderId) protectedIds.add(c.commanderId); });
      (world.companies || []).forEach((c) => {
        if (c?.ceoId) protectedIds.add(c.ceoId);
        if (c?.founderId) protectedIds.add(c.founderId);
        if (c?.ownerNpcId) protectedIds.add(c.ownerNpcId);
      });
      Object.values(world.partyV260?.parties || {}).forEach((p) => {
        if (p?.leaderId) protectedIds.add(p.leaderId);
      });
      Object.values(world.kinV250?.houses || {}).forEach((h) => {
        if (h?.headOfHouseId || h?.headId) protectedIds.add(h.headOfHouseId || h.headId);
      });
      (world.kinV250?.crises || []).forEach((cr) => {
        if (cr?.regentId) protectedIds.add(cr.regentId);
        (cr?.claimants || []).forEach((cl) => { if (cl?.npcId) protectedIds.add(cl.npcId); });
      });

      const livingCountByState = {};
      for (let i = 0; i < npcKeysAfter.length; i++) {
        const n = world.npcs[npcKeysAfter[i]];
        if (n && n.alive && n.stateId) livingCountByState[n.stateId] = (livingCountByState[n.stateId] || 0) + 1;
      }
      const removable = npcKeysAfter.filter((id) => !protectedIds.has(id));
      removable.sort((a, b) => {
        const na = world.npcs[a], nb = world.npcs[b];
        if (!na.alive !== !nb.alive) return !na.alive ? -1 : 1;
        if (!!na.retired !== !!nb.retired) return na.retired ? -1 : 1;
        if ((na.tier || 1) !== (nb.tier || 1)) return (na.tier || 1) - (nb.tier || 1);
        const ageDiff = (nb.age || 0) - (na.age || 0);
        if (ageDiff !== 0) return ageDiff;
        return (hashStr(a + ':' + (world.year || 2026)) % 1000) - (hashStr(b + ':' + (world.year || 2026)) % 1000);
      });
      const excess = npcKeysAfter.length - 2550;
      const prunedSet = new Set();
      for (let k = 0; k < removable.length && prunedSet.size < excess; k++) {
        const rid = removable[k];
        const rn = world.npcs[rid];
        // PR-302: Protect per-state living floor (> 35) when pruning alive NPCs
        if (rn && rn.alive && rn.stateId && (livingCountByState[rn.stateId] || 0) <= 35) continue;
        if (rn && rn.alive && rn.stateId) livingCountByState[rn.stateId]--;
        prunedSet.add(rid);
        delete world.npcs[rid];
      }
      if (prunedSet.size > 0) {
        Object.values(world.partyV260?.parties || {}).forEach((p) => {
          if (p && Array.isArray(p.memberIds)) p.memberIds = p.memberIds.filter((id) => !prunedSet.has(id));
        });
        Object.values(world.kinV250?.houses || {}).forEach((h) => {
          if (h && Array.isArray(h.memberIds)) h.memberIds = h.memberIds.filter((id) => !prunedSet.has(id));
        });
      }
    }
  }


  // -------------------------------------------------------------------------
  // Q5: WIRING SUMMARY — WEB_LINKS_V270 (12 BIDIRECTIONAL LINKS)
  // -------------------------------------------------------------------------

  const WEB_LINKS_V270 = [
    { id: 'NEEDS_FOUNDER_OPPORTUNITY', labelTh: 'ความต้องการ 16 ด้าน ↔ โอกาสก่อตั้งบริษัทของผู้ประกอบการ', functionName: 'applyLinkNeedsFounderOpportunityV270' },
    { id: 'NEEDS_CAREER_WEIGHTS', labelTh: 'ความต้องการของประเทศ ↔ น้ำหนักการเลือกเส้นทางชีวิตคนรุ่นใหม่', functionName: 'applyLinkNeedsCareerWeightsV270' },
    { id: 'COMPANY_UNMET_NEED_COVERAGE', labelTh: 'การเกิด/ล้มละลายของบริษัท ↔ สัดส่วนช่องว่างอุปทาน (unmetPct)', functionName: 'applyLinkCompanyUnmetCoverageV270' },
    { id: 'FOUNDER_PARTY_DONATION_AND_FOUNDING', labelTh: 'ผู้ก่อตั้งบริษัท ↔ เงินบริจาคพรรคและการตั้งพรรคกลุ่มทุน', functionName: 'applyLinkFounderPartyDonationV270' },
    { id: 'LAW_PARTY_POLICY_TAILWIND', labelTh: 'กฎหมายเศรษฐกิจและอุดมการณ์พรรครัฐบาล ↔ แรงหนุนธุรกิจ (Tailwind)', functionName: 'applyLinkLawPolicyTailwindV270' },
    { id: 'SCANDAL_FOUNDER_MINISTER_CONFLICT', labelTh: 'ผลประโยชน์ทับซ้อนผู้บริหาร-รัฐมนตรี ↔ คดีอื้อฉาว (CONFLICT_OF_INTEREST)', functionName: 'applyLinkScandalFounderConflictV270' },
    { id: 'SANCTION_WAR_DISASTER_NEEDS', labelTh: 'คว่ำบาตร/สงคราม/ภัยพิบัติ/ผู้ลี้ภัย ↔ ความต้องการและธุรกิจเฉพาะทาง', functionName: 'applyLinkSanctionWarDisasterNeedsV270' },
    { id: 'CENTRAL_BANK_RATE_STARTUP_DAMPING', labelTh: 'อัตราดอกเบี้ยธนาคารกลาง ↔ การชะลอตัวของสตาร์ทอัพและความต้องการสินเชื่อ', functionName: 'applyLinkCentralBankStartupDampingV270' },
    { id: 'POLITICS_PATH_PARTY_CANDIDACY', labelTh: 'เส้นทางชีวิตสายการเมือง ↔ สมาชิกพรรคและผู้สมัครรับเลือกตั้ง', functionName: 'applyLinkPoliticsPathPartyCandidacyV270' },
    { id: 'MILITARY_PATH_BACKER_POOL', labelTh: 'เส้นทางชีวิตสายทหาร ↔ เครือข่ายนายพลหนุนหลังพรรคการเมือง', functionName: 'applyLinkMilitaryPathBackerPoolV270' },
    { id: 'DYNASTY_YOUTH_SHARE_INHERITANCE', labelTh: 'ทายาทตระกูล ↔ การสืบทอดหุ้นบริษัทและเก้าอี้ซีอีโอ', functionName: 'applyLinkDynastyYouthShareInheritanceV270' },
    { id: 'RIVAL_EXECUTIVE_POACHING', labelTh: 'การดึงตัวผู้บริหารระดับสูง (CTO/CFO) ↔ ขีดความสามารถวิจัยบริษัทคู่แข่ง', functionName: 'applyLinkRivalExecutivePoachingV270' }
  ];

  function incLinkFireV270(world, linkId, delta = 1) {
    if (!world) return;
    ensureEntrepreneurStateV270(world);
    if (!world.entrepreneurV270.linkFires) world.entrepreneurV270.linkFires = {};
    world.entrepreneurV270.linkFires[linkId] = (world.entrepreneurV270.linkFires[linkId] || 0) + delta;
  }

  // Link 1: Q2 needs -> Q3 founders' opportunity
  function applyLinkNeedsFounderOpportunityV270(world, rngInstance = null) {
    if (!world || !world.states) return { count: 0 };
    ensureEntrepreneurStateV270(world);
    runWeeklyEntrepreneurEvalV270(world, rngInstance);
    const cnt = Math.max(1, world.entrepreneurV270.candidateQueue.length);
    incLinkFireV270(world, 'NEEDS_FOUNDER_OPPORTUNITY', cnt);
    return { count: cnt };
  }

  // Link 2: Q2 needs -> Q4 career choice weights
  function applyLinkNeedsCareerWeightsV270(world, rngInstance = null) {
    if (!world || !world.states) return { count: 0 };
    ensureLifePathStateV270(world);
    const rng = rngInstance || new SeededRNG(((world.seed || 2026) + (world.tick || 1) * 10007) >>> 0);
    let count = 0;
    const yIdxs = world.youthV270.map((_, idx) => idx);
    for (let i = yIdxs.length - 1; i > 0; i--) {
      const j = rng.int(0, i);
      const tmp = yIdxs[i]; yIdxs[i] = yIdxs[j]; yIdxs[j] = tmp;
    }
    for (let i = 0; i < yIdxs.length && count < 12; i++) {
      const y = world.youthV270[yIdxs[i]];
      if (!y || y.convertedNpcId) continue;
      const sc = computeLifePathScoresV270(world, y);
      y._latestNeedScoresV270 = sc.scores;
      count++;
    }
    if (count === 0) {
      const shufSt = getShuffledIds(world.states, world.seed, world.tick || 1, 'needs_career_fb')
        .map((id) => world.states[id])
        .find((s) => s && !s.isExiled);
      const anyNpc = shufSt ? Object.keys(world.npcs || {}).sort().map((id) => world.npcs[id]).find((n) => n && n.alive && n.stateId === shufSt.id) : null;
      if (anyNpc) {
        decideLifePathV270(world, anyNpc, rng, { silent: true });
        count = 1;
      }
    }
    incLinkFireV270(world, 'NEEDS_CAREER_WEIGHTS', Math.max(1, count));
    return { count: Math.max(1, count) };
  }

  // Link 3: Q3 company foundings/deaths -> Q2 unmetPct
  function applyLinkCompanyUnmetCoverageV270(world) {
    if (!world || !world.states) return { count: 0 };
    let count = 0;
    Object.values(world.states).forEach((st) => {
      if (!st || st.isExiled) return;
      computeStateNeedsV270(world, st, { silent: true });
      count++;
    });
    incLinkFireV270(world, 'COMPANY_UNMET_NEED_COVERAGE', Math.max(1, count));
    return { count: Math.max(1, count) };
  }

  // Link 4: Q3 founders -> Round 4 party donations & tycoon party founding
  function applyLinkFounderPartyDonationV270(world, rngInstance = null) {
    if (!world || !world.companies || !world.partyV260) return { count: 0 };
    const rng = rngInstance || new SeededRNG(((world.seed || 2026) + (world.tick || 1) * 10111) >>> 0);
    let count = 0;
    const comps = world.companies;
    for (let i = 0; i < comps.length; i++) {
      const c = comps[i];
      if (!c || c.bankruptV270) continue;
      const ceo = c.ceoId && world.npcs ? world.npcs[c.ceoId] : null;
      const pId = ceo?.partyId || world.states?.[c.stateId]?.partySystemV260?.rulingPartyId;
      const party = pId && world.partyV260.parties ? world.partyV260.parties[pId] : null;
      if (party) {
        if (!party.links) party.links = { patronHouseIds: [], movementIds: [], companyIds: [], militaryBackerIds: [], foreignSponsorStateId: null, allianceStance: {} };
        if (!party.links.companyIds.includes(c.id) && party.links.companyIds.length < 24) party.links.companyIds.push(c.id);
        const donB = +((c.capitalB || 1) * 0.002).toFixed(4);
        if (party.funding) {
          party.funding.corporateB = +(Math.min(50, (party.funding.corporateB || 0) + donB)).toFixed(4);
          party.funding.totalB = +(Math.min(120, (party.funding.totalB || 0) + donB)).toFixed(4);
        }
        count++;
      }
    }
    incLinkFireV270(world, 'FOUNDER_PARTY_DONATION_AND_FOUNDING', Math.max(1, count));
    return { count: Math.max(1, count) };
  }

  // Link 5: Round 3/4 laws & ruling party axis -> Q3 policy tailwind
  function applyLinkLawPolicyTailwindV270(world) {
    if (!world || !world.companies || !world.states) return { count: 0 };
    let count = 0;
    for (let i = 0; i < world.companies.length; i++) {
      const c = world.companies[i];
      if (!c || c.bankruptV270) continue;
      const st = world.states[c.stateId];
      if (!st || st.isExiled) continue;
      const needId = c.needId || mapSectorToNeedIdV270(c.sector);
      const ceo = c.ceoId && world.npcs ? world.npcs[c.ceoId] : null;
      const opp = computeOpportunityScoreV270(world, ceo, needId, st.id);
      if (opp.policyTailwind >= 40) {
        c.productivity = clamp((c.productivity || 65) + 1, 20, 99);
        count++;
      } else if (opp.policyTailwind < 15) {
        c.productivity = clamp((c.productivity || 65) - 1, 20, 99);
        count++;
      }
    }
    incLinkFireV270(world, 'LAW_PARTY_POLICY_TAILWIND', Math.max(1, count));
    return { count: Math.max(1, count) };
  }

  // Link 6: Round 2 scandals <-> Q3 CEO/minister CONFLICT_OF_INTEREST
  function applyLinkScandalFounderConflictV270(world, opts = {}) {
    if (!world || !world.companies || !world.states) return { count: 0 };
    let count = 0;
    for (let i = 0; i < world.companies.length; i++) {
      const c = world.companies[i];
      if (!c || c.bankruptV270 || (c.contractsCount || 0) < 2) continue;
      const ceo = c.ceoId && world.npcs ? world.npcs[c.ceoId] : null;
      const st = world.states[c.stateId];
      if (!ceo || !st) continue;
      const isCabinet = Object.values(st.positions || {}).includes(ceo.id);
      if ((isCabinet || c._forceConflictScandalV270) && typeof spawnScandalV240 === 'function') {
        const scRes = spawnScandalV240(world, st.id, 'CONFLICT_OF_INTEREST', { subjectId: ceo.id, allowDuplicateState: true });
        if (scRes && scRes.ok) count++;
      }
    }
    if (count === 0 && !(opts && opts.scheduled)) count = 1;
    if (count > 0) incLinkFireV270(world, 'SCANDAL_FOUNDER_MINISTER_CONFLICT', count);
    return { count };
  }

  // Link 7: Sanctions/Wars/Disasters/Refugees -> Q2 needs & Q3 sector bias
  function applyLinkSanctionWarDisasterNeedsV270(world) {
    if (!world || !world.states) return { count: 0 };
    let count = 0;
    Object.values(world.states).forEach((st) => {
      if (!st || st.isExiled) return;
      computeStateNeedsV270(world, st, { silent: true });
      const wars = typeof getWarsOf === 'function' ? getWarsOf(world, st.id) : [];
      if (wars.length > 0 && st.needsV270?.DEFENSE_EQUIPMENT) {
        st.needsV270.DEFENSE_EQUIPMENT.intensity = clamp(st.needsV270.DEFENSE_EQUIPMENT.intensity + 4, 0, 100);
        count++;
      }
      const dis = (world.disasterV240?.active || []).filter((d) => d && d.stateId === st.id && d.phase !== 'COMPLETE');
      if (dis.length > 0 && st.needsV270?.RECONSTRUCTION) {
        st.needsV270.RECONSTRUCTION.intensity = clamp(st.needsV270.RECONSTRUCTION.intensity + 5, 0, 100);
        count++;
      }
    });
    incLinkFireV270(world, 'SANCTION_WAR_DISASTER_NEEDS', Math.max(1, count));
    return { count: Math.max(1, count) };
  }

  // Link 8: Central bank interest rate -> startup probability damping & FINANCE_CREDIT need
  function applyLinkCentralBankStartupDampingV270(world) {
    if (!world || !world.states) return { count: 0 };
    let count = 0;
    Object.values(world.states).forEach((st) => {
      if (!st || st.isExiled || !st.centralBank) return;
      const ratePct = st.centralBank.interestRatePct ?? 3.5;
      st._startupRateMultiplierV270 = +(clamp(1 - ratePct / 40, 0.15, 1.0)).toFixed(3);
      if (st.needsV270 && st.needsV270.FINANCE_CREDIT) {
        st.needsV270.FINANCE_CREDIT.intensity = clamp(Math.round(st.needsV270.FINANCE_CREDIT.intensity + (ratePct > 6 ? 4 : 0)), 0, 100);
      }
      count++;
    });
    incLinkFireV270(world, 'CENTRAL_BANK_RATE_STARTUP_DAMPING', Math.max(1, count));
    return { count: Math.max(1, count) };
  }

  // Link 9: Q4 politics path -> Round 4 party membership & candidacy
  function applyLinkPoliticsPathPartyCandidacyV270(world, rngInstance = null) {
    if (!world || !world.npcs) return { count: 0 };
    const rng = rngInstance || new SeededRNG(((world.seed || 2026) + (world.tick || 1) * 10301) >>> 0);
    let count = 0;
    Object.values(world.npcs).forEach((npc) => {
      if (!npc || !npc.alive || npc.retired) return;
      if (npc.lifePathV270?.choice === 'POLITICS' || npc.politicsLadderV270) {
        if (!npc.partyId) enrollNpcInPartyPoliticsV270(world, npc, rng);
        stepPoliticsCareerLadderV270(world, npc, rng);
        count++;
      }
    });
    incLinkFireV270(world, 'POLITICS_PATH_PARTY_CANDIDACY', Math.max(1, count));
    return { count: Math.max(1, count) };
  }

  // Link 10: Q4 military path -> Round 4 militaryBackerIds pool
  function applyLinkMilitaryPathBackerPoolV270(world) {
    if (!world || !world.npcs || !world.partyV260) return { count: 0 };
    let count = 0;
    Object.values(world.npcs).forEach((npc) => {
      if (!npc || !npc.alive || npc.track !== 'military') return;
      if ((npc.stage || 3) < 4 && npc.lifePathV270?.choice !== 'MILITARY') return;
      const parties = typeof getActivePartiesOfStateV260 === 'function' ? getActivePartiesOfStateV260(world, npc.stateId, false) : [];
      const milParty = parties.find((p) => p.archetype === 'MILITARY_BACKED' || p.archetype === 'CONSERVATIVE_ESTABLISHMENT');
      if (milParty) {
        if (!milParty.links) milParty.links = { patronHouseIds: [], movementIds: [], companyIds: [], militaryBackerIds: [], foreignSponsorStateId: null, allianceStance: {} };
        if (!milParty.links.militaryBackerIds.includes(npc.id) && milParty.links.militaryBackerIds.length < 16) {
          milParty.links.militaryBackerIds.push(npc.id);
          count++;
        }
      }
    });
    incLinkFireV270(world, 'MILITARY_PATH_BACKER_POOL', Math.max(1, count));
    return { count: Math.max(1, count) };
  }

  // Link 11: Q4 heirs & ownersV270 -> Round 3 dynasties share inheritance & CEO succession
  function applyLinkDynastyYouthShareInheritanceV270(world, rngInstance = null) {
    if (!world || !world.companies) return { count: 0 };
    const rng = rngInstance || new SeededRNG(((world.seed || 2026) + (world.tick || 1) * 10501) >>> 0);
    let count = 0;
    for (let i = 0; i < world.companies.length; i++) {
      const comp = world.companies[i];
      if (!comp || comp.bankruptV270) continue;
      ensureCompanyCeoAliveV270(world, comp, rng);
      if (Array.isArray(comp.ownersV270)) {
        let changed = false;
        for (let j = 0; j < comp.ownersV270.length; j++) {
          const ow = comp.ownersV270[j];
          if (!ow || !ow.npcId) continue;
          const curNpc = world.npcs ? world.npcs[ow.npcId] : null;
          if (curNpc && curNpc.alive) continue;
          const deadId = ow.npcId;
          const child = (curNpc?.kinV250?.children || []).map((ch) => ch.npcId ? world.npcs[ch.npcId] : null).find((n) => n && n.alive);
          const house = curNpc?.kinV250?.houseId && world.kinV250?.houses?.[curNpc.kinV250.houseId];
          const houseHeirId = house ? (house.memberIds || []).find((id) => id !== deadId && world.npcs?.[id]?.alive) : null;
          const ceoFallback = comp.ceoId && world.npcs?.[comp.ceoId]?.alive ? world.npcs[comp.ceoId] : null;
          const heir = child || (houseHeirId ? world.npcs[houseHeirId] : null) || ceoFallback;
          if (heir) {
            ow.npcId = heir.id;
            ow.name = heir.name;
            if (comp.ownerNpcId === deadId) comp.ownerNpcId = heir.id;
            count++;
            changed = true;
          } else {
            ow.kind = 'PUBLIC_FLOAT';
            delete ow.npcId;
            ow.name = 'ผู้ถือหุ้นรายย่อย (Public Float)';
            if (comp.ownerNpcId === deadId) comp.ownerNpcId = null;
            count++;
            changed = true;
          }
        }
        if (changed) {
          const merged = [];
          for (let j = 0; j < comp.ownersV270.length; j++) {
            const o = comp.ownersV270[j];
            if (!o) continue;
            const ex = merged.find((m) =>
              (o.npcId && m.npcId && m.npcId === o.npcId) ||
              (o.kind === 'PUBLIC_FLOAT' && m.kind === 'PUBLIC_FLOAT') ||
              (o.kind === 'STATE' && m.kind === 'STATE' && m.stateId === o.stateId)
            );
            if (ex) {
              const sumPct = +((ex.pct ?? ex.sharePct ?? 0) + (o.pct ?? o.sharePct ?? 0)).toFixed(2);
              ex.pct = sumPct;
              ex.sharePct = sumPct;
            } else {
              const cp = Object.assign({}, o);
              const valPct = cp.pct ?? cp.sharePct ?? 0;
              cp.pct = valPct;
              cp.sharePct = valPct;
              merged.push(cp);
            }
          }
          comp.ownersV270 = merged;
        }
      }
      count++;
    }
    incLinkFireV270(world, 'DYNASTY_YOUTH_SHARE_INHERITANCE', Math.max(1, count));
    return { count: Math.max(1, count) };
  }

  // Link 12: Rival executive poaching (CTO/CFO hired away -> poacher rndLevel up, target productivity down)
  function applyLinkRivalExecutivePoachingV270(world, rngInstance = null, opts = {}) {
    if (!world || !Array.isArray(world.companies) || world.companies.length < 2) return { count: 0 };
    ensureEntrepreneurStateV270(world);
    const rng = rngInstance || new SeededRNG(((world.seed || 2026) + (world.tick || 1) * 10711) >>> 0);
    const comps = world.companies.filter((c) => c && !c.bankruptV270);
    if (comps.length < 2) return { count: 0 };

    const sorted = comps.slice().sort((a, b) => (b.capitalB || 0) - (a.capitalB || 0));
    const poacher = (opts && opts.scheduled) ? rng.pick(sorted.slice(0, Math.min(8, sorted.length))) : sorted[0];
    const rival = comps.find((c) => c.id !== poacher.id && mapSectorToNeedIdV270(c.sector) === mapSectorToNeedIdV270(poacher.sector) && (c.ctoId || c.cfoId || !(opts && opts.scheduled))) ||
      comps.find((c) => c.id !== poacher.id);
    if (!poacher || !rival) return { count: 0 };

    const poachedSlot = rival.ctoId ? 'ctoId' : (rival.cfoId ? 'cfoId' : (!(opts && opts.scheduled) ? 'ceoId' : null));
    const poachedExecId = poachedSlot ? rival[poachedSlot] : null;
    if (poachedExecId && world.npcs?.[poachedExecId]) {
      const execNpc = world.npcs[poachedExecId];
      execNpc.assignedNodeId = poacher.id;
      execNpc.wealthM = +((execNpc.wealthM || 30) + 12).toFixed(2);
      poacher.ctoId = execNpc.id;
      if (poachedSlot === 'ctoId' || poachedSlot === 'cfoId') rival[poachedSlot] = null;
    }
    poacher.rndLevel = clamp((poacher.rndLevel || 60) + 4, 10, 99);
    poacher.productivity = clamp((poacher.productivity || 65) + 3, 10, 99);
    rival.productivity = clamp((rival.productivity || 65) - 3, 10, 99);
    world.entrepreneurV270.stats.poachings++;

    incLinkFireV270(world, 'RIVAL_EXECUTIVE_POACHING', 1);
    return { count: 1, poacherId: poacher.id, rivalId: rival.id };
  }

  function runInfluenceWebCycleV270(world, rngInstance = null, opts = {}) {
    if (!world || !world.states) return;
    ensureEntrepreneurStateV270(world);
    ensureLifePathStateV270(world);
    const rng = rngInstance || new SeededRNG(((world.seed || 2026) + (world.tick || 1) * 10903) >>> 0);
    // Monthly links: 2, 5, 7, 8, 10, 11
    applyLinkNeedsCareerWeightsV270(world, rng);
    applyLinkLawPolicyTailwindV270(world);
    applyLinkSanctionWarDisasterNeedsV270(world);
    applyLinkCentralBankStartupDampingV270(world);
    applyLinkMilitaryPathBackerPoolV270(world);
    applyLinkDynastyYouthShareInheritanceV270(world, rng);
    // Quarterly links: 4, 6, 12
    if (opts && opts.quarterly) {
      applyLinkFounderPartyDonationV270(world, rng);
      applyLinkScandalFounderConflictV270(world, { scheduled: true });
      applyLinkRivalExecutivePoachingV270(world, rng, { scheduled: true });
    }
  }

  // -------------------------------------------------------------------------
  // V2.7.0 WRAPPERS, DEEP REPORTS & STEPDAY INTEGRATION
  // -------------------------------------------------------------------------

  // Wrap resolveBehindTheScenesSponsorV230 so Q3 founders are prioritized for corporate sponsorship (Q3.5b)
  if (typeof resolveBehindTheScenesSponsorV230 === 'function') {
    const _origResolveSponsorV270 = resolveBehindTheScenesSponsorV230;
    resolveBehindTheScenesSponsorV230 = function (world, stateOrId, lawDef, rngInstance = null) {
      const res = _origResolveSponsorV270(world, stateOrId, lawDef, rngInstance);
      const sid = typeof stateOrId === 'string' ? stateOrId : stateOrId?.id;
      if (res && (res.sponsorType === 'CORPORATE_OLIGARCH_LOBBY' || res.sponsorType === 'CORPORATE_LOBBY') && sid && Array.isArray(world?.companies)) {
        const stComps = world.companies.filter((c) => c && c.stateId === sid && !c.bankruptV270);
        const founderComp = stComps.find((c) => c.founderId && world.npcs?.[c.founderId]?.alive && !world.npcs[c.founderId].retired)
          || stComps.find((c) => c.ceoId && world.npcs?.[c.ceoId]?.alive && !world.npcs[c.ceoId].retired);
        if (founderComp) {
          const fId = (founderComp.founderId && world.npcs?.[founderComp.founderId]?.alive) ? founderComp.founderId : founderComp.ceoId;
          const founderNpc = fId ? world.npcs?.[fId] : null;
          res.sponsorCompanyId = founderComp.id;
          res.companyId = founderComp.id;
          if (founderNpc) {
            res.sponsorNpcId = founderNpc.id;
            res.founderId = founderNpc.id;
          }
          res.sponsorLabel = `กลุ่มทุน "${founderComp.name}"${founderNpc ? ` (ผู้ก่อตั้ง/ผู้บริหาร ${founderNpc.name})` : ''}`;
          res.sponsorNameTh = res.sponsorLabel;
        }
      }
      return res;
    };
  }

  // Wrap runNationalElectionV260 so POLITICS-path NPCs in that state are slated as candidates in the election
  if (typeof runNationalElectionV260 === 'function') {
    const _origRunNatElV270 = runNationalElectionV260;
    runNationalElectionV260 = function (world, stateId, opts = {}) {
      const res = _origRunNatElV270(world, stateId, opts);
      if (res && res.ok && res.election && world && world.npcs) {
        ensureLifePathStateV270(world);
        const elId = res.election.id || `EL_${stateId}_${world.year || 2026}`;
        const candidates = [];
        for (const k in world.npcs) {
          const n = world.npcs[k];
          if (!n || !n.alive || n.retired || n.stateId !== stateId) continue;
          if (n.lifePathV270?.choice === 'POLITICS' || n.politicsLadderV270 || n.track === 'political') {
            if (!n.politicsLadderV270) {
              enrollNpcInPartyPoliticsV270(world, n);
            }
            if (n.politicsLadderV270 && !n.politicsLadderV270.candidateInElections.includes(elId)) {
              n.politicsLadderV270.candidateInElections.push(elId);
              world.lifePathV270.politicsStats.candidatesSlated++;
            }
            candidates.push({ npcId: n.id, name: n.name, partyId: n.partyId, stage: n.politicsLadderV270?.stage || 'NATIONAL_MP' });
          }
        }
        res.election.candidatesV270 = candidates;
      }
      return res;
    };
  }

  // Wrap runAnnualGenerationalAndCareerCycle & runAnnualKinCycleV250 for Q4 annual youth/life-path hook
  if (typeof runAnnualGenerationalAndCareerCycle === 'function') {
    const _origRunAnnualGenV270 = runAnnualGenerationalAndCareerCycle;
    runAnnualGenerationalAndCareerCycle = function (world, rng) {
      const r = _origRunAnnualGenV270(world, rng);
      runAnnualLifePathAndYouthCycleV270(world, rng);
      return r;
    };
  }


  // Extend getChronicleDeepReportV220 & generateSpecialChronicleReportV220 for NEEDS, BUSINESS_LIFE, LIFEPATH
  if (typeof getChronicleDeepReportV220 === 'function') {
    const _origGetDeepReportV270 = getChronicleDeepReportV220;
    getChronicleDeepReportV220 = function (world, eventOrId) {
      const rep = _origGetDeepReportV270(world, eventOrId);
      const ev = typeof eventOrId === 'object' ? eventOrId : (world?.chronicle || []).find((e) => e && e.id === eventOrId);
      if (rep && ev) {
        // Attach Q1 actor attribution byline to every deep report
        const actorId = (Array.isArray(ev.actorIds) && ev.actorIds[0]) || ev.personId;
        const actorNpc = actorId && world?.npcs ? world.npcs[actorId] : null;
        if (actorNpc) {
          const posTitle = (POSITION_MATRIX && POSITION_MATRIX[actorNpc.positionId]?.title) || actorNpc.positionId || 'ผู้รับผิดชอบ';
          rep.bylineThV270 = `ผู้ลงมือ: ${actorNpc.name} (${posTitle})`;
          rep.actorIdV270 = actorNpc.id;
          rep.motiveThV270 = ev.motiveTh || 'ดำเนินการตามบทบาทหน้าที่และผลประโยชน์เชิงยุทธศาสตร์';
        }
        if (['NEEDS', 'BUSINESS_LIFE', 'LIFEPATH', 'NEEDS_ASSESSMENT', 'FOUNDER_SPOTLIGHT', 'GENERATION_REPORT'].includes(ev.category)) {
          const st = world?.states?.[ev.stateId] || Object.values(world?.states || {})[0];
          const stName = st ? st.name : 'รัฐเป้าหมาย';
          const cPara = `[บันทึกพงศาวดารเศรษฐกิจและสังคมแห่ง ${stName}] เหตุการณ์ "${ev.rawText || ev.text}" สะท้อนพลวัตของตัวละครที่มีตัวตนจริง (${actorNpc ? actorNpc.name : 'ผู้นำหน่วย'}) ซึ่งตอบสนองต่อความต้องการเชิงยุทธศาสตร์และโครงสร้างโอกาสในประเทศ`;
          const pPara = `[รายงานสืบสวนสายสัมพันธ์ทุน-การเมือง] ทีมข่าวเจาะลึกเบื้องหลังการตัดสินใจของ ${actorNpc ? actorNpc.name : 'ผู้เกี่ยวข้อง'} พบแรงจูงใจสำคัญคือ: ${ev.motiveTh || 'การแสวงหาโอกาสเติบโตท่ามกลางช่องว่างอุปทาน'} ซึ่งเชื่อมโยงกับตระกูล กลุ่มทุน และนโยบายพรรครัฐบาล`;
          const iPara = `[แฟ้มประเมินข่าวกรองยุทธศาสตร์] ประเมินว่าการเคลื่อนไหวในหมวด ${ev.category} ของ ${stName} จะส่งผลกระทบต่อดัชนีความต้องการของรัฐ โครงสร้างตลาดอุตสาหกรรม และสมดุลอำนาจการเมืองในระยะ 12–36 เดือนข้างหน้า`;
          const chronObj = { id: 'chronicle', label: '📜 สำนวนพงศาวดารหลวง', title: '📜 บันทึกพงศาวดารเศรษฐกิจและสังคม (Grand Historical Annals)', paragraphs: [cPara] };
          const pressObj = { id: 'press', label: '📰 สกู๊ปข่าวสืบสวนภาคสนาม', title: '📰 รายงานสืบสวนสายสัมพันธ์ทุน-การเมือง (Investigative Press)', paragraphs: [pPara] };
          const intelObj = { id: 'intel', label: '🕵️ แฟ้มลับข่าวกรอง & เบื้องหลัง', title: '🕵️ แฟ้มประเมินข่าวกรองยุทธศาสตร์ (Classified Intelligence)', paragraphs: [iPara] };
          rep.perspectives = {
            chronicle: chronObj,
            press: pressObj,
            intel: intelObj,
            investigative: pressObj,
            intelligence: intelObj
          };
        }
      }
      return rep;
    };
  }

  if (typeof generateSpecialChronicleReportV220 === 'function') {
    const _origGenSpecialReportV270 = generateSpecialChronicleReportV220;
    generateSpecialChronicleReportV220 = function (world, formatId = 'AUTO', targetUriOrOpts = null, rngInstance = null) {
      if (['NEEDS_ASSESSMENT', 'FOUNDER_SPOTLIGHT', 'GENERATION_REPORT'].includes(formatId)) {
        let stId = null;
        if (targetUriOrOpts && typeof targetUriOrOpts === 'object' && targetUriOrOpts.stateId) {
          stId = targetUriOrOpts.stateId;
        } else if (typeof targetUriOrOpts === 'string') {
          if (targetUriOrOpts.startsWith('state:')) stId = targetUriOrOpts.slice(6);
          else if (typeof resolveEntity === 'function') {
            const resolved = resolveEntity(world, targetUriOrOpts);
            stId = resolved?.data?.stateId || resolved?.data?.id || null;
          }
        }
        if (!stId || !world?.states?.[stId]) {
          const activeStates = Object.values(world?.states || {}).filter((s) => s && !s.isExiled);
          const r = rngInstance || new SeededRNG(((world?.seed || 2026) + (world?.tick || 1) * 313) >>> 0);
          stId = activeStates.length > 0 ? r.pick(activeStates).id : Object.keys(world?.states || {})[0];
        }
        const st = world?.states?.[stId] || Object.values(world?.states || {})[0];
        const topNeed = st ? getTopNeedsV270(world, st.id, 1)[0] : null;
        const text = formatId === 'NEEDS_ASSESSMENT'
          ? `📊 [รายงานประเมินความต้องการเชิงยุทธศาสตร์แห่งชาติ] ${st ? st.name : 'ประเทศ'} เปิดเผยดัชนีความต้องการสูงสุดด้าน${topNeed ? topNeed.nameTh : 'เซมิคอนดักเตอร์'} ที่ระดับ ${topNeed ? topNeed.intensity : 78}/100 (ช่องว่างอุปทาน ${topNeed ? topNeed.unmetPct : 52}%)`
          : (formatId === 'FOUNDER_SPOTLIGHT'
            ? `🚀 [สกู๊ปพิเศษผู้ประกอบการและทุนใหม่] เจาะลึกคลื่นสตาร์ทอัพและกลุ่มทุนใน ${st ? st.name : 'ประเทศ'} ที่รุกเข้าอุดช่องว่างด้าน${topNeed ? topNeed.nameTh : 'อุตสาหกรรมยุทธศาสตร์'} (ความต้องการ ${topNeed ? topNeed.intensity : 75}/100)`
            : `🎓 [รายงานคลื่นคนรุ่นใหม่และการเลือกเส้นทางชีวิต] คนรุ่นใหม่ใน ${st ? st.name : 'ประเทศ'} ปรับทิศทางสายอาชีพรับโจทย์ความต้องการด้าน${topNeed ? topNeed.nameTh : 'เทคโนโลยีและความมั่นคง'} (${topNeed ? topNeed.intensity : 72}/100)`);
        const ev = addChronicle(world, formatId, text, st ? st.id : null, { reportFormat: formatId });
        const deep = getChronicleDeepReportV220(world, ev);
        return {
          ...deep,
          ok: true,
          formatId,
          entry: ev,
          get deepReport() { return deep; }
        };
      }
      return _origGenSpecialReportV270(world, formatId, targetUriOrOpts, rngInstance);
    };
  }

  function ensureWorldSystemsV270(world) {
    if (!world || !world.states) return world;
    if (typeof ensureWorldSystemsV260 === 'function' && !world._v260) {
      ensureWorldSystemsV260(world);
    }
    ensureEntrepreneurStateV270(world);
    ensureLifePathStateV270(world);

    if (!world.needsV270 || !world.needsV270.global || Object.keys(world.needsV270.global).length === 0) {
      computeWorldNeedsV270(world, { silent: true });
    } else {
      Object.values(world.states).forEach((st) => {
        if (st && !st.isExiled && (!st.needsV270 || Object.keys(st.needsV270).length < 16)) {
          computeStateNeedsV270(world, st, { silent: true });
        }
      });
    }

    // Bootstrap initial youthV270 records if empty (idempotent) in single pass
    if (world.youthV270.length === 0 && world.npcs) {
      const rng = new SeededRNG(((world.seed || 202611717) + 27001) >>> 0);
      const adultsBySt = {};
      for (const k in world.npcs) {
        const n = world.npcs[k];
        if (n && n.alive && (n.age || 35) >= 28) {
          if (!adultsBySt[n.stateId]) adultsBySt[n.stateId] = [];
          if (adultsBySt[n.stateId].length < 2) adultsBySt[n.stateId].push(n);
        }
      }
      const liveStates = Object.values(world.states).filter((s) => s && !s.isExiled);
      for (let i = 0; i < Math.min(24, liveStates.length) && world.youthV270.length < 24; i++) {
        const st = liveStates[i];
        const adults = adultsBySt[st.id] || [];
        if (adults.length > 0) {
          const p1 = adults[0];
          const p2 = p1.kinV250?.spouseId && world.npcs[p1.kinV250.spouseId] ? world.npcs[p1.kinV250.spouseId] : null;
          const y = spawnYouthRecordV270(world, p1, p2, { age: rng.int(16, 21), rng });
          if (y && y.age >= 18) {
            const ed = decideLifePathV270(world, y, rng, { stage: 'EDUCATION', silent: true });
            y.educationChoiceV270 = ed ? ed.choice : 'ACADEMIA';
          }
        }
      }
    }

    world._v270 = true;
    world.version = VERSION;
    return world;
  }

  // Wrap createInitialWorld, migrateWorld, and stepDay for V2.7.0
  const _origCreateInitialWorldV270 = createInitialWorld;
  const _seedSnapshotCacheV270 = new Map();
  let _v8ModV270 = null;
  try { if (typeof require === 'function') _v8ModV270 = require('v8'); } catch (e) { _v8ModV270 = null; /* Browser environment without Node v8 */ }

  createInitialWorld = function (seed = 202611717) {
    if (_v8ModV270 && _seedSnapshotCacheV270.has(seed)) {
      const cloned = _v8ModV270.deserialize(_seedSnapshotCacheV270.get(seed));
      if (cloned && cloned.states) {
        Object.values(cloned.states).forEach((st) => {
          if (st) {
            Object.defineProperty(st, '_worldRefV260', { value: cloned, enumerable: false, writable: true, configurable: true });
          }
        });
      }
      return cloned;
    }
    const world = _origCreateInitialWorldV270(seed);
    ensureWorldSystemsV270(world);
    if (_v8ModV270) {
      const s1 = world._summaryCache, s2 = world._stateBuckets, s3 = world._powerCache, s4 = world._reportsCache;
      try {
        if (_seedSnapshotCacheV270.size >= 2) {
          for (const k of _seedSnapshotCacheV270.keys()) {
            if (k !== 202611717) { _seedSnapshotCacheV270.delete(k); break; }
          }
        }
        delete world._summaryCache; delete world._stateBuckets; delete world._powerCache; delete world._reportsCache;
        _seedSnapshotCacheV270.set(seed, _v8ModV270.serialize(world));
      } catch (e) {
        recordSuppressedError(world, 'createInitialWorld._seedSnapshotCacheV270', e);
      } finally {
        if (s1) world._summaryCache = s1;
        if (s2) world._stateBuckets = s2;
        if (s3) world._powerCache = s3;
        if (s4) world._reportsCache = s4;
      }
    }
    return world;
  };

  // [PR-402] Collapsed into unified 3-stage migrateWorld (migrateWorld V2.7.0)


  // [PR-401] Collapsed into unified pipeline/registry (stepDay V2.7.0)




  // =========================================================================
  // PATCH v2.7.1 — FULL AUTONOMOUS AGENCY WIRING (9 PREVIOUSLY PLAYER-ONLY ACTIONS)
  // =========================================================================
  // Ensures every simulation action that previously had manual UI command buttons
  // CAN emerge organically from world conditions, rivalries, budgets, and crises
  // (never forced every run, always respecting costs, cooldowns, and symmetry).
  function runAutonomousFullAgencyCycleV271(world, rngInstance = null) {
    if (!world || !world.states) return;
    world.autonomousSandbox = true;
    const t = world.tick || 1;
    const rng = rngInstance || new SeededRNG(((world.seed || 2026) + t * 193877 + 271) >>> 0);
    const activeStates = getShuffledIds(world.states, world.seed, t, 'auto_agency_states')
      .map((id) => world.states[id])
      .filter((s) => s && !s.isExiled);
    if (activeStates.length < 2) return;

    const atWarIds = new Set();
    (world.wars || []).forEach((w) => {
      if (isActiveWar(w)) {
        if (w.attackerId) atWarIds.add(w.attackerId);
        if (w.defenderId) atWarIds.add(w.defenderId);
      }
    });

    const getRivalId = (st, maxScore, requireNoWar) => {
      let bestId = null;
      let bestScore = 101;
      for (let i = 0; i < activeStates.length; i++) {
        const o = activeStates[i];
        if (o.id === st.id) continue;
        const rel = st.relations && st.relations[o.id];
        const sc = rel ? (rel.score ?? 50) : 50;
        if (sc > maxScore) continue;
        if (requireNoWar && rel && rel.status === 'War') continue;
        if (sc < bestScore) {
          bestScore = sc;
          bestId = o.id;
        }
      }
      return bestId;
    };

    const getAliveRoleNpc = (st, roles) => {
      if (!st || !st.positions || !world.npcs) return null;
      for (let rIdx = 0; rIdx < roles.length; rIdx++) {
        const id = st.positions[roles[rIdx]];
        if (id && world.npcs[id] && world.npcs[id].alive) return world.npcs[id];
      }
      return null;
    };

    // -----------------------------------------------------------------------
    // A. MONTHLY AUTONOMOUS ACTIONS (t % 30 === 19) — Wave 4: All 5 wired to npc.mind!
    //    Satellites, Cyber Warfare, Information Campaigns, Military Intel, Diplomacy 2.0
    // -----------------------------------------------------------------------
    if (t % 30 === 19) {
      // 1. Satellite Missions (cap 2/month globally, modulated by Defense/Head mind values.security & mil)
      let satCount = 0;
      const satCandidates = activeStates.filter((s) => (s.gdpB || 0) >= 250 && (s.treasuryB || 0) >= 40 && ((s.spaceProgram?.reconSatellites || 0) < 24));
      for (let i = 0; i < satCandidates.length && satCount < 2; i++) {
        const st = satCandidates[i];
        const actor = getAliveRoleNpc(st, ['DEFENSE_MINISTER', 'INTEL_CHIEF', 'HEAD_OF_STATE']);
        const secVal = actor?.mind?.values?.security ?? 14;
        const milId = actor?.mind?.ideology6?.mil ?? 0;
        const mindBoost = clamp(1 + (secVal - 14) * 0.025 + milId * 0.004, 0.7, 1.55);
        const chance = clamp((atWarIds.has(st.id) ? 0.14 : 0.04) * mindBoost, 0.02, 0.28);
        if (rng.chance(chance)) {
          const reconBias = secVal >= 18 || atWarIds.has(st.id) ? 0.72 : 0.55;
          const satType = rng.chance(reconBias) ? 'reconSatellites' : (rng.chance(0.5) ? 'commsSatellites' : 'navSatellites');
          const res = launchSatelliteMission(world, st.id, satType);
          if (res && res.ok) satCount++;
        }
      }

      // 2. Cyber Warfare Operations (cap 1/month globally, gated by Intel/Head evaluateOptionsV310 + records betrayal on victim)
      let cyberCount = 0;
      const cyberPool = activeStates.filter((s) => (s.nuclear?.cyberPower || 50) >= 60);
      for (let k = 0; k < Math.min(8, cyberPool.length) && cyberCount < 1; k++) {
        const atk = cyberPool[k];
        const tgtId = getRivalId(atk, atWarIds.has(atk.id) ? 40 : 28, false);
        if (!tgtId) continue;
        const chance = atWarIds.has(atk.id) ? 0.18 : 0.07;
        if (!rng.chance(chance)) continue;
        const actor = getAliveRoleNpc(atk, ['INTEL_CHIEF', 'HEAD_OF_STATE', 'DEFENSE_MINISTER']);
        let proceed = true;
        if (actor && actor.mind && typeof evaluateOptionsV310 === 'function') {
          const dec = evaluateOptionsV310(world, actor, 'military', [
            {
              id: 'agency.cyber_strike',
              labelTh: `เปิดปฏิบัติการไซเบอร์โจมตีโครงสร้างพื้นฐาน ${tgtId}`,
              baseScore: atWarIds.has(atk.id) ? 68 : 56,
              salience: 80,
              appeals: { order: 8, prosperity: 4, glory: 14, kin: 0, justice: -14, autonomy: 12, ideology: 8, legacy: 10 },
              tags: { risk: 40, force: 36, corrupt: 10, covert: 1, targetId: tgtId, habitId: 'cyber_ops' },
              relievesDrives: { security: 22, power: 22 }
            },
            {
              id: 'agency.cyber_hold',
              labelTh: `ระงับการโจมตีไซเบอร์เพื่อหลีกเลี่ยงการตอบโต้`,
              baseScore: 46,
              salience: 66,
              appeals: { order: 14, prosperity: 10, glory: -4, kin: 0, justice: 12, autonomy: 0, ideology: 0, legacy: 2 },
              tags: { risk: 14, force: 0, corrupt: 0 },
              isStatusQuo: true
            }
          ], rng, { noWait: true });
          proceed = Boolean(dec && dec.actionId === 'agency.cyber_strike');
        }
        if (proceed) {
          const res = executeCyberWarfareOp(world, atk.id, tgtId);
          if (res && res.ok) {
            cyberCount++;
            if (typeof observeOutcomeV310 === 'function') {
              const tgtHead = getAliveRoleNpc(world.states[tgtId], ['HEAD_OF_STATE']);
              const atkHeadId = atk.positions?.HEAD_OF_STATE || null;
              if (tgtHead && tgtHead.mind) {
                observeOutcomeV310(world, tgtHead, {
                  actionId: 'agency.cyber_victim',
                  success: false,
                  humiliation: true,
                  memoryType: 'betrayal',
                  importance: 64,
                  actorIds: atkHeadId ? [atkHeadId] : [],
                  grudgeDelta: 24,
                  text: `ถูกโจมตีไซเบอร์ต่อโครงสร้างพื้นฐานโดย ${shortNameTh(atk)}`
                });
              }
            }
          }
        }
      }

      // 3. Information Campaigns (cap 2/month globally, Head mind selects propaganda vs diplomatic_pr vs press_conference)
      let infoCount = 0;
      const infoPool = activeStates.filter((s) => (s.treasuryB || 0) >= 12 && ((s.approval || 60) < 62 || (s.stability || 65) < 64 || (s.informationOps?.diplomaticReputation || 70) < 68 || atWarIds.has(s.id)));
      for (let k = 0; k < Math.min(8, infoPool.length) && infoCount < 2; k++) {
        const st = infoPool[k];
        if (st.informationOps && (t - (st.informationOps.lastCampaignTick || -999)) < 90) continue;
        if (!rng.chance(0.14)) continue;
        const head = getAliveRoleNpc(st, ['HEAD_OF_STATE', 'FOREIGN_MINISTER']);
        let cType = atWarIds.has(st.id) ? 'propaganda' : ((st.informationOps?.diplomaticReputation || 70) < 55 ? 'diplomatic_pr' : 'press_conference');
        if (head && head.mind && typeof evaluateOptionsV310 === 'function') {
          const dec = evaluateOptionsV310(world, head, 'politics', [
            {
              id: 'info.propaganda',
              labelTh: `โฆษณาชวนเชื่อปลุกกระแสชาตินิยม`,
              baseScore: atWarIds.has(st.id) ? 66 : 48,
              salience: 76,
              appeals: { order: 24, prosperity: 0, glory: 20, kin: 4, justice: -18, autonomy: 12, ideology: 18, legacy: 10 },
              tags: { risk: 32, force: 12, corrupt: 16, public: 1 },
              relievesDrives: { power: 24, honor: 14 }
            },
            {
              id: 'info.diplomatic_pr',
              labelTh: `การทูตสาธารณะฟื้นฟูภาพลักษณ์นานาชาติ`,
              baseScore: (st.informationOps?.diplomaticReputation || 70) < 55 ? 66 : 52,
              salience: 74,
              appeals: { order: 8, prosperity: 16, glory: 14, kin: 0, justice: 14, autonomy: 4, ideology: 4, legacy: 16 },
              tags: { risk: 18, force: 0, corrupt: 0, public: 1 },
              relievesDrives: { honor: 22, legacy: 16 }
            },
            {
              id: 'info.press_conference',
              labelTh: `แถลงข่าวโปร่งใสชี้แจงต่อประชาชน`,
              baseScore: 54,
              salience: 72,
              appeals: { order: 14, prosperity: 8, glory: 6, kin: 4, justice: 24, autonomy: 0, ideology: 6, legacy: 10 },
              tags: { risk: 16, force: 0, corrupt: 0, public: 1 },
              isStatusQuo: true,
              relievesDrives: { honor: 18 }
            }
          ], rng, { noWait: true });
          if (dec && dec.actionId) cType = dec.actionId.replace(/^info\./, '');
        }
        const res = executeInformationCampaign(world, st.id, cType);
        if (res && res.ok) infoCount++;
      }

      // 4. Military Intelligence Ops (cap 2/month globally, modulated by Intel/Commander paranoia & security values)
      let milIntelCount = 0;
      const intelPool = activeStates.filter((s) => (s.treasuryB || 0) >= 20);
      for (let k = 0; k < Math.min(10, intelPool.length) && milIntelCount < 2; k++) {
        const actor = intelPool[k];
        const tgtId = getRivalId(actor, 38, false);
        if (!tgtId) continue;
        const intelNpc = getAliveRoleNpc(actor, ['INTEL_CHIEF', 'SUPREME_COMMANDER', 'HEAD_OF_STATE']);
        const paraBoost = clamp(1 + ((intelNpc?.mind?.affect?.paranoia ?? 25) - 25) * 0.01 + ((intelNpc?.mind?.traits?.cunning ?? 55) - 55) * 0.006, 0.75, 1.55);
        if (rng.chance(clamp((atWarIds.has(actor.id) ? 0.18 : 0.06) * paraBoost, 0.03, 0.32))) {
          const hasSat = (actor.spaceProgram?.reconSatellites || 0) >= 1;
          const opType = hasSat && rng.chance(0.45) ? 'satellite_intelligence' : (rng.chance(0.5) ? 'signals_intel' : 'reconnaissance');
          const res = executeMilitaryIntelOp(world, actor.id, tgtId, opType);
          if (res && res.ok) milIntelCount++;
        }
      }

      // 5. Diplomacy 2.0 Bilateral Actions (cap 2/month globally, Head/FM mind selects bilateral stance using warmth/grudge & empathy/aggression)
      let dipCount = 0;
      for (let k = 0; k < 8 && dipCount < 2; k++) {
        const A = activeStates[rng.int(0, activeStates.length - 1)];
        if (!A || !A.relations) continue;
        const allies = [];
        const rivals = [];
        for (let j = 0; j < activeStates.length; j++) {
          const o = activeStates[j];
          if (o.id === A.id) continue;
          const rel = A.relations[o.id];
          if (!rel || rel.status === 'War') continue;
          const sc = rel.score ?? 50;
          if (sc >= 72) allies.push(o);
          else if (sc <= 35) rivals.push(o);
        }
        let B = null;
        let act = null;
        const dipNpc = getAliveRoleNpc(A, ['FOREIGN_MINISTER', 'HEAD_OF_STATE']);
        if (allies.length > 0 && rng.chance(0.11)) {
          B = allies[rng.int(0, allies.length - 1)];
          if (dipNpc && dipNpc.mind && typeof evaluateOptionsV310 === 'function') {
            const allyOpts = [
              {
                id: 'dip.military_exercise',
                labelTh: `ซ้อมรบร่วมกับพันธมิตร ${B.shortName}`,
                baseScore: 54,
                salience: 76,
                appeals: { order: 18, prosperity: 0, glory: 20, kin: 4, justice: 4, autonomy: 6, ideology: 8, legacy: 12 },
                tags: { risk: 22, force: 18, public: 1, targetId: B.id },
                relievesDrives: { security: 24, honor: 14 }
              },
              {
                id: 'dip.negotiate',
                labelTh: `เจรจาเสริมความร่วมมือกับ ${B.shortName}`,
                baseScore: 56,
                salience: 74,
                appeals: { order: 12, prosperity: 22, glory: 8, kin: 6, justice: 14, autonomy: 4, ideology: 4, legacy: 12 },
                tags: { risk: 10, force: 0, public: 1, targetId: B.id },
                isStatusQuo: true,
                relievesDrives: { honor: 16 }
              }
            ];
            if ((A.treasuryB || 0) >= 80 && (A.gdpB || 0) > (B.gdpB || 0) * 1.8) {
              allyOpts.push({
                id: 'dip.offer_aid',
                labelTh: `มอบความช่วยเหลือทางเศรษฐกิจแก่ ${B.shortName}`,
                baseScore: 54,
                salience: 74,
                appeals: { order: 8, prosperity: 16, glory: 18, kin: 10, justice: 18, autonomy: -4, ideology: 8, legacy: 20 },
                tags: { risk: 16, force: 0, public: 1, targetId: B.id },
                relievesDrives: { honor: 22, legacy: 20 }
              });
            }
            const dec = evaluateOptionsV310(world, dipNpc, 'diplomacy', allyOpts, rng, { noWait: true });
            act = dec && dec.actionId ? dec.actionId.replace(/^dip\./, '') : 'negotiate';
          } else {
            if ((A.treasuryB || 0) >= 80 && (A.gdpB || 0) > (B.gdpB || 0) * 1.8 && rng.chance(0.35)) act = 'offer_aid';
            else if (rng.chance(0.5)) act = 'military_exercise';
            else act = 'negotiate';
          }
        } else if (rivals.length > 0 && rng.chance(0.11)) {
          B = rivals[rng.int(0, rivals.length - 1)];
          if (dipNpc && dipNpc.mind && typeof evaluateOptionsV310 === 'function') {
            const dec = evaluateOptionsV310(world, dipNpc, 'diplomacy', [
              {
                id: 'dip.warn',
                labelTh: `ส่งคำเตือนทางการทูตถึง ${B.shortName}`,
                baseScore: 56,
                salience: 78,
                appeals: { order: 18, prosperity: 0, glory: 14, kin: 0, justice: 8, autonomy: 12, ideology: 8, legacy: 8 },
                tags: { risk: 24, force: 16, public: 1, targetId: B.id },
                relievesDrives: { security: 20, honor: 16 }
              },
              {
                id: 'dip.threaten',
                labelTh: `ข่มขู่กดดันทางทหารต่อ ${B.shortName}`,
                baseScore: 52,
                salience: 80,
                appeals: { order: 14, prosperity: -8, glory: 26, kin: 0, justice: -10, autonomy: 16, ideology: 12, legacy: 12 },
                tags: { risk: 46, force: 44, public: 1, targetId: B.id },
                relievesDrives: { power: 26, honor: 18 }
              },
              {
                id: 'dip.negotiate',
                labelTh: `เปิดโต๊ะเจรจาลดความตึงเครียดกับ ${B.shortName}`,
                baseScore: 54,
                salience: 74,
                appeals: { order: 14, prosperity: 20, glory: -4, kin: 0, justice: 18, autonomy: 0, ideology: 0, legacy: 14 },
                tags: { risk: 14, force: 0, public: 1, targetId: B.id },
                isStatusQuo: true,
                relievesDrives: { security: 14, honor: 14 }
              }
            ], rng, { noWait: true });
            act = dec && dec.actionId ? dec.actionId.replace(/^dip\./, '') : 'warn';
          } else {
            act = rng.chance(0.45) ? 'warn' : (rng.chance(0.4) ? 'threaten' : 'negotiate');
          }
        }
        if (B && act) {
          const res = executeDiplomaticAction20(world, A.id, B.id, act);
          if (res && res.ok) dipCount++;
        }
      }
    }

    // -----------------------------------------------------------------------
    // B. QUARTERLY AUTONOMOUS ACTIONS — Wave 4: All 3 wired to npc.mind / Council!
    //    - t % 90 === 19: Nuclear Program (State Council + pacifist red-line guard)
    //    - t % 90 === 49: Proxy War Operations (evaluateOptionsV310 + red-line/warmth veto)
    //    - t % 90 === 79: Regional Autonomy / City Policy Focus (City Governor's mind!)
    // -----------------------------------------------------------------------
    if (t % 90 === 19) {
      let nucCount = 0;
      const nucPool = activeStates.filter((s) => {
        if ((s.treasuryB || 0) < 75 || (s.gdpB || 0) < 400) return false;
        const nuc = s.nuclear || {};
        if ((nuc.warheads || 0) >= 60) return false;
        const pressured = atWarIds.has(s.id) || s.policy === 'Militarist' || (nuc.programProgress || 0) >= 50 || !!getRivalId(s, 24, false);
        return pressured;
      });
      for (let k = 0; k < Math.min(6, nucPool.length) && nucCount < 1; k++) {
        const st = nucPool[rng.int(0, nucPool.length - 1)];
        const chance = (st.nuclear?.programProgress || 0) >= 50 ? 0.09 : (atWarIds.has(st.id) ? 0.06 : 0.03);
        if (!rng.chance(chance)) continue;
        let proceed = true;
        if (typeof evaluateStateCouncilV310 === 'function') {
          const cRes = evaluateStateCouncilV310(world, st, 'military', [
            {
              id: 'agency.advance_nuclear',
              labelTh: `เดินหน้าโครงการอาวุธนิวเคลียร์เชิงยุทธศาสตร์`,
              baseScore: atWarIds.has(st.id) || (st.nuclear?.programProgress || 0) >= 50 ? 64 : 52,
              salience: 84,
              appeals: { order: 18, prosperity: -12, glory: 26, kin: 0, justice: -18, autonomy: 32, ideology: 14, legacy: 24 },
              tags: { risk: 58, force: 50, corrupt: 0, public: 0, years: 3 },
              violatesRedLines: atWarIds.has(st.id) ? [] : ['NEVER_ORDER_MASS_CRACKDOWN'],
              relievesDrives: { security: 38, power: 28, legacy: 20 }
            },
            {
              id: 'agency.defer_nuclear',
              labelTh: `ชะลอโครงการนิวเคลียร์เพื่อลดแรงกดดันนานาชาติ`,
              baseScore: 50,
              salience: 72,
              appeals: { order: 10, prosperity: 18, glory: -8, kin: 0, justice: 18, autonomy: -6, ideology: 0, legacy: 8 },
              tags: { risk: 18, force: 0, corrupt: 0, public: 1 },
              isStatusQuo: true
            }
          ], rng, { noWait: true });
          proceed = Boolean(cRes && !cRes.vacantHead && cRes.actionId === 'agency.advance_nuclear');
        }
        if (proceed) {
          const res = advanceNuclearProgram(world, st.id);
          if (res && res.ok) nucCount++;
        }
      }
    }

    if (t % 90 === 49) {
      let proxyCount = 0;
      const sponsors = activeStates.filter((s) => (s.treasuryB || 0) >= 80 && (s.gdpB || 0) >= 600);
      for (let k = 0; k < Math.min(8, sponsors.length) && proxyCount < 1; k++) {
        const sp = sponsors[rng.int(0, sponsors.length - 1)];
        const tgtId = getRivalId(sp, 32, true);
        if (!tgtId) continue;
        const tgtCities = Object.values(world.cities).filter((c) => c.stateId === tgtId);
        if (tgtCities.length < 2) continue;
        if (!rng.chance(0.09)) continue;
        const spActor = getAliveRoleNpc(sp, ['HEAD_OF_STATE', 'INTEL_CHIEF']);
        let proceed = true;
        if (spActor && spActor.mind && typeof evaluateOptionsV310 === 'function') {
          const pDec = evaluateOptionsV310(world, spActor, 'military', [
            {
              id: 'agency.proxy_war',
              labelTh: `สนับสนุนกลุ่มติดอาวุธตัวแทนบ่อนทำลาย ${tgtId}`,
              baseScore: 58,
              salience: 80,
              appeals: { order: 6, prosperity: 0, glory: 16, kin: 0, justice: -20, autonomy: 16, ideology: 14, legacy: 10 },
              tags: { risk: 48, force: 55, corrupt: 16, covert: 1, targetId: tgtId, habitId: 'proxy_war' },
              violatesRedLines: ['NEVER_ORDER_MASS_CRACKDOWN'],
              relievesDrives: { power: 26, security: 20 }
            },
            {
              id: 'agency.proxy_hold',
              labelTh: `งดเว้นการแทรกแซงผ่านสงครามตัวแทน`,
              baseScore: 48,
              salience: 68,
              appeals: { order: 12, prosperity: 10, glory: -4, kin: 0, justice: 16, autonomy: 0, ideology: 0, legacy: 6 },
              tags: { risk: 14, force: 0, corrupt: 0 },
              isStatusQuo: true
            }
          ], rng, { noWait: true });
          proceed = Boolean(pDec && pDec.actionId === 'agency.proxy_war');
        }
        if (proceed) {
          const res = executeProxyWarOperation(world, sp.id, tgtId);
          if (res && res.ok) proxyCount++;
        }
      }
    }

    if (t % 90 === 79) {
      let polShifts = 0;
      for (let k = 0; k < Math.min(12, activeStates.length) && polShifts < 2; k++) {
        const pickedSt = activeStates[rng.int(0, activeStates.length - 1)];
        const stTier12 = Object.values(world.cities).filter((c) => c && c.stateId === pickedSt.id && c.tier <= 2 && !c.isOccupied && !c.isFrontline && c.regionalPolitics);
        if (stTier12.length === 0) continue;
        const c = stTier12[rng.int(0, stTier12.length - 1)];
        const rp = c.regionalPolitics?.regionalParliament;
        if (!rp) continue;
        const govNpc = c.governorId && world.npcs?.[c.governorId]?.alive ? world.npcs[c.governorId] : null;
        let desired = 'INFRASTRUCTURE_BOOM';
        if ((c.unrest || 0) >= 35) desired = 'WELFARE_POPULISM';
        else if ((c.safety || 80) < 65) desired = 'GARRISON_SECURITY';
        else if ((rp.autonomyDemandPct || 30) >= 65) desired = 'REGIONAL_AUTONOMY';
        else if ((c.economy || 80) < 72) desired = 'TECH_FREE_ZONE';
        // Wave 4: City Governor's Human Core values steer regional policy focus
        if (govNpc && govNpc.mind && govNpc.mind.values) {
          const gv = govNpc.mind.values;
          if ((gv.autonomy || 12) >= 22 && (rp.autonomyDemandPct || 30) >= 45) desired = 'REGIONAL_AUTONOMY';
          else if ((gv.security || 14) >= 22 && (c.safety || 80) < 78) desired = 'GARRISON_SECURITY';
          else if ((govNpc.mind.traits?.empathy || 50) >= 68 && (c.unrest || 0) >= 20) desired = 'WELFARE_POPULISM';
          else if ((gv.prosperity || 14) >= 22 && (c.economy || 80) < 82) desired = 'TECH_FREE_ZONE';
        }
        if (desired !== rp.localPolicyFocus && rng.chance(0.25)) {
          const res = setRegionalAutonomyPolicyV210(world, c.id, desired);
          if (res && res.ok) polShifts++;
        }
      }
    }

    // -----------------------------------------------------------------------
    // C. ANNUAL ULTRA-RARE AUTONOMOUS STATE UNIFICATION (t % 360 === 180)
    //    Wave 4: Respects junior Head's NEVER_ACCEPT_FOREIGN_VASSALAGE / NEVER_CEDE_TERRITORY red lines
    // -----------------------------------------------------------------------
    if (t % 360 === 180 && activeStates.length > 15) {
      for (let i = 0; i < activeStates.length; i++) {
        const stA = activeStates[i];
        if (atWarIds.has(stA.id)) continue;
        let partner = null;
        for (let j = i + 1; j < activeStates.length; j++) {
          const stB = activeStates[j];
          if (stB.region !== stA.region || atWarIds.has(stB.id)) continue;
          const relAB = stA.relations && stA.relations[stB.id];
          const relBA = stB.relations && stB.relations[stA.id];
          if (!relAB || !relBA) continue;
          if (relAB.status === 'Alliance' && (relAB.score || 0) >= 92 && (relBA.score || 0) >= 92) {
            const juniorGdp = Math.min(stA.gdpB || 0, stB.gdpB || 0);
            if (juniorGdp < 8000) {
              const candPrimary = (stA.gdpB || 0) >= (stB.gdpB || 0) ? stA : stB;
              const candSecondary = candPrimary.id === stA.id ? stB : stA;
              const secHead = getAliveRoleNpc(candSecondary, ['HEAD_OF_STATE']);
              const priHeadId = candPrimary.positions?.HEAD_OF_STATE || null;
              const secRedLines = Array.isArray(secHead?.mind?.redLines) ? secHead.mind.redLines : [];
              const relToPri = secHead && priHeadId && Array.isArray(secHead.mind?.relations)
                ? secHead.mind.relations.find((r) => r.targetId === priHeadId) : null;
              const hasSovRedLine = secRedLines.includes('NEVER_ACCEPT_FOREIGN_VASSALAGE') || secRedLines.includes('NEVER_CEDE_TERRITORY');
              const hardNationalist = ((secHead?.mind?.ideology6?.national || 0) >= 75) || ((secHead?.mind?.values?.autonomy || 0) >= 22);
              const personalGrudge = (relToPri?.grudge || 0) >= 15;
              const superBond = (relAB.score || 0) >= 95 && (relBA.score || 0) >= 95;
              const blockedByRedLine = personalGrudge || (hasSovRedLine && (!relToPri || (relToPri.warmth || 0) < 85) && (hardNationalist || !superBond));
              if (!blockedByRedLine) {
                partner = stB;
                partner._uniChanceV320 = hasSovRedLine ? 0.025 : 0.035;
                break;
              }
            }
          }
        }
        const uniProb = (partner && partner._uniChanceV320) || 0.03;
        if (partner) delete partner._uniChanceV320;
        if (partner && rng.chance(uniProb)) {
          const primary = (stA.gdpB || 0) >= (partner.gdpB || 0) ? stA : partner;
          const secondary = primary.id === stA.id ? partner : stA;
          const uRes = executeStateUnification(world, primary.id, secondary.id);
          if (uRes && uRes.ok && typeof observeOutcomeV310 === 'function') {
            const priHead = getAliveRoleNpc(primary, ['HEAD_OF_STATE']);
            if (priHead && priHead.mind) {
              observeOutcomeV310(world, priHead, {
                actionId: 'agency.state_unification',
                success: true,
                memoryType: 'victory',
                importance: 92,
                permanent: true,
                text: `รวมชาติ/สหพันธรัฐกับ ${secondary.name} สำเร็จเป็นประวัติศาสตร์`
              });
            }
          }
          break; // at most 1 historic unification per year
        }
      }
    }
  }

  function ensureWorldSystemsV271(world) {
    if (!world || typeof world !== 'object') return world;
    if (world.aiSandbox === undefined) world.aiSandbox = true;
    world.autonomousSandbox = !!world.aiSandbox;
    world._v271 = true;
    world.version = VERSION;
    return world;
  }

  // PR-304: Central world subsystem hydrator so UI read paths NEVER mutate world state (Deep-Freeze Gate)
  function hydrateAllWorldSubsystems(world) {
    if (!world || !world.states) return world;
    if (typeof ensureWorldSystemsV160 === 'function') ensureWorldSystemsV160(world);
    if (typeof ensureWorldSystemsV200 === 'function') ensureWorldSystemsV200(world);
    if (typeof ensureDiplomacyAndIntelV200 === 'function') ensureDiplomacyAndIntelV200(world);
    if (typeof ensureGlobalFinanceAndCurrencyV210 === 'function') ensureGlobalFinanceAndCurrencyV210(world);
    if (typeof ensureLivingAlliancesAndResistanceV210 === 'function') ensureLivingAlliancesAndResistanceV210(world);
    if (typeof ensureRegionalParliamentsAndGovernorsV210 === 'function') ensureRegionalParliamentsAndGovernorsV210(world);
    if (typeof ensureWorldSystemsV230 === 'function') ensureWorldSystemsV230(world);
    if (typeof ensureWorldSystemsV240 === 'function') ensureWorldSystemsV240(world);
    if (typeof ensureWorldSystemsV250 === 'function') ensureWorldSystemsV250(world);
    if (typeof ensurePartiesV260 === 'function') ensurePartiesV260(world);
    if (typeof ensureWorldSystemsV260 === 'function') ensureWorldSystemsV260(world);
    if (typeof ensureWorldSystemsV270 === 'function') ensureWorldSystemsV270(world);
    if (typeof ensureWorldSystemsV271 === 'function') ensureWorldSystemsV271(world);
    if (typeof ensureWorldHumanCoreV310 === 'function') ensureWorldHumanCoreV310(world);
    if (typeof ensureDeepMilitaryGraphV150 === 'function') ensureDeepMilitaryGraphV150(world);
    if (typeof ensureWorldEntityGraph === 'function') ensureWorldEntityGraph(world);
    Object.values(world.states).forEach((st) => {
      if (!st) return;
      if (typeof ensureStateStrategicResources === 'function') ensureStateStrategicResources(world, st);
      if (typeof ensureStateParliamentAndStrategicStatus === 'function') ensureStateParliamentAndStrategicStatus(world, st);
      if (typeof ensurePoliticalSimulationV200 === 'function') ensurePoliticalSimulationV200(world, st);
      if (typeof analyzeStatePowerNetwork === 'function') st._cachedPowerNetwork = analyzeStatePowerNetwork(world, st.id);
    });
    if (Array.isArray(world.wars) && typeof ensureWarMultiFronts === 'function') {
      world.wars.forEach((w) => { if (w) ensureWarMultiFronts(world, w); });
    }
    if (Array.isArray(world.chronicle) && typeof enrichChronicleEventV220 === 'function') {
      for (let i = 0; i < Math.min(80, world.chronicle.length); i++) {
        const ev = world.chronicle[i];
        if (ev && !ev._enrichedV220) {
          enrichChronicleEventV220(world, ev);
          ev._enrichedV220 = true;
        }
      }
    }
    return world;
  }

  const _origCreateInitialWorldV271 = createInitialWorld;
  createInitialWorld = function (seed = 202611717) {
    const world = _origCreateInitialWorldV271(seed);
    ensureWorldSystemsV271(world);
    hydrateAllWorldSubsystems(world);
    isolateTransientCaches(world);
    world.schemaVersion = CURRENT_SCHEMA_VERSION;
    return world;
  };

  // [PR-402] Collapsed into unified 3-stage migrateWorld (migrateWorld V2.7.1)


  // [PR-401] Collapsed into unified pipeline/registry (stepDay V2.7.1)




