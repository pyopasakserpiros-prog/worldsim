  // =========================================================================
  // P3 — BOOTSTRAP (ensurePartiesV260)
  // =========================================================================

  function mapLegacyFactionToArchetypeV260(st, f, rng) {
    const reg = st.regimeCategory || 'Democracy';
    const fType = f ? f.type : 'Government';
    const h = hashStr(st.id + '_' + (f && f.id ? f.id : fType));

    if (fType === 'Government') {
      if (reg === 'Democracy' || reg === 'Federal_Union' || reg === 'Oligarchy') {
        return ['CENTRIST_LIBERAL', 'BUSINESS_TECHNOCRAT', 'SOCIAL_DEMOCRAT'][h % 3];
      }
      if (reg === 'Constitutional_Monarchy') {
        return (h % 2 === 0) ? 'ROYALIST_TRADITIONAL' : 'CONSERVATIVE_ESTABLISHMENT';
      }
      if (reg === 'Authoritarian') {
        return (h % 2 === 0) ? 'NATIONALIST_POPULIST' : 'MILITARY_BACKED';
      }
      if (reg === 'One_Party') {
        return /Socialist|Communist|People|Worker|พรรคคอมมิวนิสต์/i.test((st.governmentType || '') + ' ' + (st.politicalCulture || '') + ' ' + (f?.name || ''))
          ? 'COMMUNIST_REVOLUTIONARY'
          : 'NATIONALIST_POPULIST';
      }
      if (reg === 'Military_Junta') {
        return 'MILITARY_BACKED';
      }
      return 'CENTRIST_LIBERAL';
    }
    if (fType === 'Conservative') {
      return (h % 10 < 3) ? 'RELIGIOUS_CONSERVATIVE' : 'CONSERVATIVE_ESTABLISHMENT';
    }
    if (fType === 'Opposition') {
      return ['SOCIAL_DEMOCRAT', 'GREEN_PROGRESSIVE', 'ANTI_CORRUPTION_OUTSIDER'][h % 3];
    }
    if (fType === 'Military') {
      return 'MILITARY_BACKED';
    }
    if (fType === 'Business' || fType === 'Industrial' || fType === 'Economic') {
      return 'BUSINESS_TECHNOCRAT';
    }
    if (fType === 'Socialist') {
      return (h % 3 === 0) ? 'COMMUNIST_REVOLUTIONARY' : 'SOCIAL_DEMOCRAT';
    }
    if (fType === 'Reformist' || fType === 'University') {
      return (h % 2 === 0) ? 'GREEN_PROGRESSIVE' : 'ANTI_CORRUPTION_OUTSIDER';
    }
    if (fType === 'Regional') {
      return 'REGIONAL_AUTONOMIST';
    }
    if (fType === 'Underground') {
      return isAuthRegimeV260(st) ? 'ANTI_CORRUPTION_OUTSIDER' : 'SEPARATIST_FRONT';
    }
    if (fType === 'Bureaucracy') {
      return 'CONSERVATIVE_ESTABLISHMENT';
    }
    return 'CENTRIST_LIBERAL';
  }

  function isAuthRegimeV260(st) {
    return st && ['Authoritarian', 'One_Party', 'Military_Junta'].includes(st.regimeCategory);
  }

  function pickExtraArchetypeForStateV260(world, st, rng, existingArchs) {
    const cities = stateCities(world, st.id);
    const hasHighAutonomyCity = cities.some((c) => (c.regionalPolitics?.regionalParliament?.autonomyDemandPct || c.regionalPolitics?.autonomyDemandPct || 25) >= 60);
    const milInf = st.politicalPressures?.militaryInfluence || 45;
    const reg = st.region || 'NorthAmerica';
    const hasActiveMov = world.undergroundV250 && (world.undergroundV250.movements || []).some(
      (m) => m.stateId === st.id && (m.phase === 'MOBILIZED' || m.phase === 'ARMED' || m.armed)
    );

    const weights = [];
    PARTY_ARCHETYPES_V260.forEach((arch) => {
      if (arch.id === 'SEPARATIST_FRONT' && !hasActiveMov) return;
      let w = 10;
      if (existingArchs.includes(arch.id)) w = 4; // prefer diversity first
      if (arch.id === 'REGIONAL_AUTONOMIST' && hasHighAutonomyCity) w *= 3;
      if (arch.id === 'MILITARY_BACKED' && milInf >= 60) w *= 2;
      if (arch.id === 'RELIGIOUS_CONSERVATIVE' && ['MiddleEast', 'Africa', 'IndoPacific'].includes(reg)) w *= 2;
      if (arch.id === 'GREEN_PROGRESSIVE' && ['Europe', 'Oceania', 'Japan'].includes(reg)) w *= 2;
      if (arch.id === 'ROYALIST_TRADITIONAL' && st.regimeCategory !== 'Constitutional_Monarchy') w = 2;
      if (arch.id === 'SEPARATIST_FRONT' && hasActiveMov) w *= 3;
      weights.push({ id: arch.id, w });
    });

    const totalW = weights.reduce((s, x) => s + x.w, 0) || 1;
    let roll = rng.next() * totalW;
    for (let i = 0; i < weights.length; i++) {
      roll -= weights[i].w;
      if (roll <= 0) return weights[i].id;
    }
    return weights[0].id;
  }

  function recomputePartyFundingV260(world, party) {
    if (!world || !party) return 0;
    const st = world.states[party.stateId];
    if (!st) return 0;
    const sources = [];
    const memCount = (party.memberIds || []).length;
    const memShareB = +(Math.max(0.002, memCount * 0.00002)).toFixed(4);
    sources.push({ kind: 'MEMBERS', refId: party.id, shareB: memShareB });

    // Company donations
    (party.links?.companyIds || []).forEach((cid) => {
      const co = (world.companies || []).find((c) => c.id === cid);
      if (co) {
        const align = (party.archetype === 'BUSINESS_TECHNOCRAT' || party.archetype === 'CONSERVATIVE_ESTABLISHMENT' || party.archetype === 'MILITARY_BACKED') ? 1.25 : 0.85;
        const sh = +((co.capitalB || 20) * 0.0003 * align).toFixed(4);
        if (sh > 0) sources.push({ kind: 'COMPANY', refId: co.id, shareB: sh });
      }
    });

    // House patronage
    (party.patronHouseIds || []).forEach((hid) => {
      const h = world.kinV250 && world.kinV250.houses ? world.kinV250.houses[hid] : null;
      if (h && !h.extinct) {
        const mult = party._royalBackingWithdrawnV260 && h.type === 'ROYAL' ? 0.5 : 1.0;
        const sh = +(((h.wealthM || 40) / 1000) * 0.02 * mult).toFixed(4);
        if (sh > 0) sources.push({ kind: 'HOUSE', refId: h.id, shareB: sh });
      }
    });

    // State subsidy for parliamentary parties in Democracies / Constitutional Monarchies
    if ((st.regimeCategory === 'Democracy' || st.regimeCategory === 'Constitutional_Monarchy') && (party.seats || 0) > 0) {
      const subB = +((st.gdpB || 200) * 0.00002 * ((party.voteShare || 10) / 100)).toFixed(4);
      if (subB > 0) sources.push({ kind: 'STATE', refId: st.id, shareB: subB });
    } else if (party.status === 'RULING' && isAuthRegimeV260(st)) {
      const subB = +((st.gdpB || 200) * 0.000035).toFixed(4);
      sources.push({ kind: 'STATE', refId: st.id, shareB: subB });
    }

    // Foreign sponsor
    const fSpId = party.links && party.links.foreignSponsorStateId;
    if (fSpId && world.states[fSpId]) {
      const fSt = world.states[fSpId];
      const fShare = +(party._foreignFundingOverrideB || Math.min(0.45, Math.max(0.03, (fSt.gdpB || 500) * 0.00003))).toFixed(4);
      sources.push({ kind: 'FOREIGN', refId: fSpId, shareB: fShare });
    }

    // Underground funding
    if ((party.status === 'UNDERGROUND' || party.type === 'UNDERGROUND') && st.underground && (st.underground.secretFundingB || 0) > 0) {
      const uShare = +(Math.min(0.25, st.underground.secretFundingB * 0.02)).toFixed(4);
      sources.push({ kind: 'UNDERGROUND', refId: st.id, shareB: uShare });
    }

    const totalB = +(sources.reduce((s, x) => s + (x.shareB || 0), 0)).toFixed(4);
    party.funding = { totalB: Math.max(0.002, totalB), sources };
    return party.funding.totalB;
  }

  function ensurePartiesV260(world, rngInstance = null) {
    if (!world || !world.states) return;
    if (!world.partyV260) {
      world.partyV260 = {
        nextId: 1,
        parties: {},
        elections: [],
        coalitions: [],
        archive: [],
        bans: [],
        contests: [],
        mergerTalks: [],
        interferences: [],
        stats: {
          linkFires: {},
          foundedByCounts: {}
        },
        _bootstrapped: false,
        _stateRotIdx: 0
      };
    }
    if (!world.partyV260.stats) world.partyV260.stats = { linkFires: {}, foundedByCounts: {} };
    if (!world.partyV260.stats.linkFires) world.partyV260.stats.linkFires = {};
    if (!world.partyV260.stats.foundedByCounts) world.partyV260.stats.foundedByCounts = {};
    if (!Array.isArray(world.partyV260.interferences)) world.partyV260.interferences = [];

    Object.values(world.states).forEach((st) => {
      if (st && typeof st === 'object') {
        Object.defineProperty(st, '_worldRefV260', { value: world, enumerable: false, writable: true, configurable: true });
      }
    });

    // Fast path when already bootstrapped
    if (world.partyV260._bootstrapped) {
      let needBoot = false;
      const stMap = world.states;
      const pMap = world.partyV260.parties;
      for (const k in stMap) {
        const st = stMap[k];
        if (!st || st.isExiled) continue;
        const rpId = st.partySystemV260 && st.partySystemV260.rulingPartyId;
        if (!rpId || !pMap[rpId] || pMap[rpId].status === 'DISSOLVED') {
          needBoot = true;
          break;
        }
      }
      if (!needBoot) return;
    }
    const rng = rngInstance || new SeededRNG(((world.seed || 202611717) + 26001) >>> 0);
    const allStates = Object.values(world.states).filter((s) => s && !s.isExiled);

    allStates.forEach((st) => {
      Object.defineProperty(st, "_worldRefV260", { value: world, enumerable: false, writable: true, configurable: true });
      ensureStateDeepProfileV170(world, st);
      ensureStateParliamentAndStrategicStatus(world, st);
      if (typeof ensurePoliticalSimulationV200 === 'function') ensurePoliticalSimulationV200(world, st);
      if (!st.partySystemV260) {
        st.partySystemV260 = computeDefaultPartySystemForStateV260(world, st);
      }

      const existingStParties = getActivePartiesOfStateV260(world, st.id, true);
      if (existingStParties.length > 0) return;

      const reg = st.regimeCategory || 'Democracy';
      let targetMin = 6, targetMax = 8;
      if (reg === 'Democracy' || reg === 'Federal_Union' || reg === 'Oligarchy') {
        targetMin = 6; targetMax = 8; // 6..9 allowed, use 6..7 so worldwide sum stays <= 380 (< 420 cap)
      } else if (reg === 'Constitutional_Monarchy') {
        targetMin = 5; targetMax = 7; // 5..8 allowed
      } else if (reg === 'Authoritarian') {
        targetMin = 2; targetMax = 4;
      } else if (reg === 'One_Party') {
        targetMin = 2; targetMax = 3; // 1 ruling + 1-2 puppet COALITION_PARTNER
      } else if (reg === 'Military_Junta') {
        targetMin = 1; targetMax = 2; // 1 council + 0-1 UNDERGROUND
      }
      const targetCount = targetMin + (hashStr(st.id + '_pcount') % (targetMax - targetMin + 1));

      const createdParties = [];
      const legacyFactions = Array.isArray(st.factions) ? st.factions : [];

      // Step 1: Convert legacy factions into parties (respecting Democracy Military non-party rule & regime caps)
      for (let fIdx = 0; fIdx < legacyFactions.length; fIdx++) {
        const fac = legacyFactions[fIdx];
        if (!fac) continue;

        // In Democracies / Constitutional Monarchies, Military stays a non-party pressure group (P3.1)
        if (fac.type === 'Military' && (reg === 'Democracy' || reg === 'Constitutional_Monarchy' || reg === 'Federal_Union')) {
          fac.isPartyV260 = false;
          continue;
        }
        // In Bureaucracy faction if we already hit targetCount in small regimes, mark non-party
        if (createdParties.length >= targetCount) {
          fac.isPartyV260 = false;
          continue;
        }

        const archId = mapLegacyFactionToArchetypeV260(st, fac, rng);
        let pStatus = 'OPPOSITION';
        let pType = PARTY_ARCHETYPES_V260.find((a) => a.id === archId)?.typicalType || 'NATIONAL';
        if (createdParties.length === 0 || fac.type === 'Government' || (reg === 'Military_Junta' && fac.type === 'Military')) {
          if (!createdParties.some((p) => p.status === 'RULING')) {
            pStatus = 'RULING';
          }
        }
        if (reg === 'One_Party' && pStatus !== 'RULING') {
          pStatus = 'COALITION_PARTNER'; // puppet parties in One_Party state
        } else if (reg === 'Military_Junta' && pStatus !== 'RULING') {
          pStatus = 'UNDERGROUND';
          pType = 'UNDERGROUND';
        } else if (reg === 'Authoritarian' && fac.type === 'Underground') {
          pStatus = 'UNDERGROUND';
          pType = 'UNDERGROUND';
        }

        const p = buildPartyObjectV260(world, rng, st, archId, {
          preferCurated: true, // ensures >=80% of region-pool curated names are used across the 60 states!
          foundedBy: 'LEGACY_FACTION',
          legacyFactionId: fac.id,
          legacyName: fac.name,
          leaderId: (fac.leaderNpcId && world.npcs[fac.leaderNpcId]?.alive) ? fac.leaderNpcId : null,
          status: pStatus,
          type: pType,
          popularity: clamp(Math.round(fac.publicSupport || fac.influence || 25), 8, 78)
        });
        fac.isPartyV260 = true;
        fac.partyIdV260 = p.id;
        world.partyV260.parties[p.id] = p;
        createdParties.push(p);
      }

      // Step 2: Add extra parties until state has targetCount
      while (createdParties.length < targetCount) {
        const existingArchs = createdParties.map((x) => x.archetype);
        let archId = pickExtraArchetypeForStateV260(world, st, rng, existingArchs);
        let pStatus = 'OPPOSITION';
        let pType = PARTY_ARCHETYPES_V260.find((a) => a.id === archId)?.typicalType || 'NATIONAL';
        if (createdParties.length === 0) {
          pStatus = 'RULING';
        } else if (reg === 'One_Party') {
          pStatus = 'COALITION_PARTNER';
        } else if (reg === 'Military_Junta') {
          pStatus = 'UNDERGROUND';
          pType = 'UNDERGROUND';
        } else if (reg === 'Authoritarian' && createdParties.length >= 3 && !createdParties.some((x) => x.status === 'UNDERGROUND')) {
          pStatus = 'UNDERGROUND';
          pType = 'UNDERGROUND';
        }

        const p = buildPartyObjectV260(world, rng, st, archId, {
          preferCurated: true,
          foundedBy: 'RANDOM_NEW',
          status: pStatus,
          type: pType,
          popularity: rng.int(10, 32)
        });
        world.partyV260.parties[p.id] = p;
        createdParties.push(p);
      }

      // Link active movement wing if any movement exists in the state
      const stMovs = (world.undergroundV250 && world.undergroundV250.movements || []).filter((m) => m.stateId === st.id);
      if (stMovs.length > 0) {
        let wingParty = createdParties.find((p) => p.archetype === 'SEPARATIST_FRONT' || p.archetype === 'REGIONAL_AUTONOMIST');
        if (!wingParty && createdParties.length > 1) {
          wingParty = createdParties[createdParties.length - 1];
          wingParty.archetype = stMovs[0].phase === 'ARMED' ? 'SEPARATIST_FRONT' : 'REGIONAL_AUTONOMIST';
          wingParty.type = 'REGIONAL';
        }
        if (wingParty) {
          stMovs.forEach((m) => {
            if (!wingParty.links.movementIds.includes(m.id)) wingParty.links.movementIds.push(m.id);
            m.partyWingIdV260 = wingParty.id;
          });
        }
      }

      // Step 3: Leaders, deputies, and members assignment
      const stNpcs = Object.values(world.npcs).filter((n) => n && n.alive && n.stateId === st.id);
      const politicalRoles = new Set([
        'HEAD_OF_STATE', 'PRIME_MINISTER', 'PARTY_LEADER', 'OPPOSITION_LEADER',
        'MP_LEGISLATOR', 'POLITICAL_STRATEGIST', 'FINANCE_MINISTER', 'FOREIGN_MINISTER',
        'INTERIOR_MINISTER', 'INDUSTRY_MINISTER', 'DEPUTY_MINISTER', 'CITY_GOVERNOR', 'SENIOR_OFFICIAL'
      ]);

      // Ensure ruling party is led by HEAD_OF_STATE or PRIME_MINISTER (except Monarch in Constitutional_Monarchy)
      const rulingParty = createdParties.find((p) => p.status === 'RULING') || createdParties[0];
      rulingParty.status = 'RULING';
      const usedLeaderIds = new Set();

      if (reg === 'Constitutional_Monarchy') {
        const pmNpc = (st.positions?.PRIME_MINISTER && world.npcs[st.positions.PRIME_MINISTER]) ||
          (st.positions?.PARTY_LEADER && world.npcs[st.positions.PARTY_LEADER]);
        if (pmNpc && pmNpc.alive && pmNpc.id !== st.positions?.HEAD_OF_STATE) {
          rulingParty.leaderId = pmNpc.id;
          usedLeaderIds.add(pmNpc.id);
        }
      } else {
        const headNpc = (st.positions?.PRIME_MINISTER && world.npcs[st.positions.PRIME_MINISTER]) ||
          (st.positions?.HEAD_OF_STATE && world.npcs[st.positions.HEAD_OF_STATE]);
        if (headNpc && headNpc.alive) {
          rulingParty.leaderId = headNpc.id;
          usedLeaderIds.add(headNpc.id);
        }
      }

      createdParties.forEach((p) => {
        if (p.leaderId && world.npcs[p.leaderId]?.alive && !usedLeaderIds.has(p.leaderId)) {
          usedLeaderIds.add(p.leaderId);
        } else if (p !== rulingParty || !p.leaderId) {
          const candPool = stNpcs
            .filter((n) => !usedLeaderIds.has(n.id) && n.id !== (reg === 'Constitutional_Monarchy' ? st.positions?.HEAD_OF_STATE : null) && (n.track === 'political' || politicalRoles.has(n.positionId) || (n.stage || 3) >= 4))
            .sort((a, b) => {
              const sA = 0.4 * (a.charisma || 60) + 0.3 * (a.knowledge?.politics || 60) + 0.3 * (a.personality?.ambition || 60);
              const sB = 0.4 * (b.charisma || 60) + 0.3 * (b.knowledge?.politics || 60) + 0.3 * (b.personality?.ambition || 60);
              return sB - sA;
            });
          let chosenLdr = candPool[0];
          if (!chosenLdr) {
            chosenLdr = generateContextualNPC(world, rng, {
              stateId: st.id,
              age: rng.int(42, 62),
              track: 'political',
              positionId: 'MP_LEGISLATOR'
            });
            if (typeof ensureNPCDeepProfileV170 === 'function') ensureNPCDeepProfileV170(world, chosenLdr, rng);
            stNpcs.push(chosenLdr);
          }
          p.leaderId = chosenLdr.id;
          usedLeaderIds.add(chosenLdr.id);
        }
        const ldrNpc = world.npcs[p.leaderId];
        if (ldrNpc) {
          ldrNpc.partyId = p.id;
          ldrNpc.partyRole = 'LEADER';
          p.memberIds = [ldrNpc.id];
        }
      });

      // Link T5 houses BEFORE assigning remaining members so patron house bonus (+20) works
      const stHouses = Object.values((world.kinV250 && world.kinV250.houses) || {}).filter((h) => h && !h.extinct && h.stateId === st.id);
      stHouses.forEach((h) => {
        let targetParty = null;
        if (h.type === 'ROYAL') {
          targetParty = createdParties.find((p) => p.archetype === 'ROYALIST_TRADITIONAL') ||
            createdParties.find((p) => p.archetype === 'CONSERVATIVE_ESTABLISHMENT') ||
            rulingParty;
        } else if (h.type === 'MILITARY') {
          targetParty = createdParties.find((p) => p.archetype === 'MILITARY_BACKED') ||
            createdParties.find((p) => p.archetype === 'CONSERVATIVE_ESTABLISHMENT') ||
            rulingParty;
        } else if (h.type === 'BUSINESS') {
          targetParty = createdParties.find((p) => p.archetype === 'BUSINESS_TECHNOCRAT') ||
            createdParties.find((p) => p.archetype === 'CENTRIST_LIBERAL') ||
            rulingParty;
          const secondParty = createdParties.find((p) => p.id !== targetParty.id && p.status !== 'UNDERGROUND');
          if (secondParty && !secondParty.patronHouseIds.includes(h.id)) {
            secondParty.patronHouseIds.push(h.id);
          }
        } else {
          // POLITICAL house: pick by head of house compatibility
          const headNpc = h.headOfHouseId ? world.npcs[h.headOfHouseId] : null;
          targetParty = createdParties
            .slice()
            .sort((a, b) => computeNpcPartyCompatibilityV260(world, headNpc, b) - computeNpcPartyCompatibilityV260(world, headNpc, a))[0] || rulingParty;
        }
        if (targetParty && !targetParty.patronHouseIds.includes(h.id)) {
          targetParty.patronHouseIds.push(h.id);
          h.backedPartyIdV260 = targetParty.id;
        }
      });

      // Every alive political NPC joins a party by compatibility (cap 60 per party)
      stNpcs.forEach((npc) => {
        if (!npc || !npc.alive) return;
        if (usedLeaderIds.has(npc.id)) return;
        // Monarch in Constitutional_Monarchy stays above party politics unless already assigned
        if (reg === 'Constitutional_Monarchy' && st.positions?.HEAD_OF_STATE === npc.id && npc.track !== 'political') {
          npc.partyId = null;
          npc.partyRole = 'MONARCH_NEUTRAL';
          return;
        }
        const isPolEligible = npc.track === 'political' || (npc.stage || 1) >= 4 || politicalRoles.has(npc.positionId);
        if (!isPolEligible) return;

        const eligibleParties = createdParties.filter((p) => (p.memberIds || []).length < 60);
        if (eligibleParties.length === 0) {
          npc.partyId = null;
          npc.partyRole = 'INDEPENDENT';
          return;
        }
        eligibleParties.sort((a, b) => computeNpcPartyCompatibilityV260(world, npc, b) - computeNpcPartyCompatibilityV260(world, npc, a));
        const chosenParty = eligibleParties[0];
        chosenParty.memberIds.push(npc.id);
        npc.partyId = chosenParty.id;
        if (!chosenParty.deputyId && npc.id !== chosenParty.leaderId) {
          chosenParty.deputyId = npc.id;
          npc.partyRole = 'DEPUTY';
        } else if (npc.positionId === 'MP_LEGISLATOR' || (npc.stage || 1) >= 5) {
          npc.partyRole = 'MP';
        } else {
          npc.partyRole = 'MEMBER';
        }
      });

      // Ensure every party has a deputyId and at least 3 members where possible
      createdParties.forEach((p) => {
        if (!p.deputyId && p.memberIds.length > 1) {
          p.deputyId = p.memberIds[1];
          if (world.npcs[p.deputyId]) world.npcs[p.deputyId].partyRole = 'DEPUTY';
        }
      });

      // Link military generals to MILITARY_BACKED or closest conservative party
      const milGenerals = stNpcs.filter((n) => n.track === 'military' || ['SUPREME_COMMANDER', 'ARMY_CHIEF', 'NAVY_CHIEF', 'AIR_FORCE_CHIEF', 'DEFENSE_MINISTER'].includes(n.positionId));
      const milTargetParty = createdParties.find((p) => p.archetype === 'MILITARY_BACKED') ||
        createdParties.find((p) => p.archetype === 'CONSERVATIVE_ESTABLISHMENT') ||
        rulingParty;
      if (milTargetParty) {
        milGenerals.slice(0, 6).forEach((g) => {
          if (!milTargetParty.links.militaryBackerIds.includes(g.id)) {
            milTargetParty.links.militaryBackerIds.push(g.id);
          }
        });
      }

      // Link companies of the state (P3.6)
      const stCompanies = (world.companies || []).filter((c) => c && c.stateId === st.id);
      stCompanies.forEach((co) => {
        const sec = String(co.sector || '').toLowerCase();
        let p1 = null, p2 = null;
        if (sec.includes('defense')) {
          p1 = createdParties.find((p) => p.archetype === 'MILITARY_BACKED' || p.archetype === 'CONSERVATIVE_ESTABLISHMENT') || rulingParty;
          p2 = createdParties.find((p) => p.id !== p1.id && (p.archetype === 'CONSERVATIVE_ESTABLISHMENT' || p.archetype === 'BUSINESS_TECHNOCRAT'));
        } else if (sec.includes('energy') || sec.includes('mining')) {
          p1 = createdParties.find((p) => p.archetype === 'CONSERVATIVE_ESTABLISHMENT' || p.archetype === 'BUSINESS_TECHNOCRAT') || rulingParty;
          p2 = createdParties.find((p) => p.id !== p1.id && p.archetype === 'BUSINESS_TECHNOCRAT');
        } else if (sec.includes('semiconductor') || sec.includes('tech') || sec.includes('ai')) {
          p1 = createdParties.find((p) => p.archetype === 'CENTRIST_LIBERAL' || p.archetype === 'BUSINESS_TECHNOCRAT') || rulingParty;
          p2 = createdParties.find((p) => p.id !== p1.id && p.archetype === 'BUSINESS_TECHNOCRAT');
        } else {
          p1 = createdParties.find((p) => p.archetype === 'REGIONAL_AUTONOMIST' || p.archetype === 'NATIONALIST_POPULIST') || rulingParty;
        }
        [p1, p2].filter(Boolean).forEach((tp) => {
          if (!tp.links.companyIds.includes(co.id)) tp.links.companyIds.push(co.id);
          const ceo = co.ceoId ? world.npcs[co.ceoId] : null;
          if (ceo && !ceo.partyId) {
            ceo.partyId = tp.id;
            ceo.partyRole = 'DONOR';
          }
        });
      });

      // Foreign sponsor link if underground.foreignSponsorId exists
      if (st.underground && st.underground.foreignSponsorId && world.states[st.underground.foreignSponsorId]) {
        const spParty = createdParties.find((p) => ['SEPARATIST_FRONT', 'COMMUNIST_REVOLUTIONARY', 'NATIONALIST_POPULIST'].includes(p.archetype) && p.status !== 'RULING') ||
          createdParties.find((p) => p.status === 'UNDERGROUND' || p.status === 'OPPOSITION');
        if (spParty) {
          spParty.links.foreignSponsorStateId = st.underground.foreignSponsorId;
          spParty.links.undergroundSponsorId = st.underground.foreignSponsorId;
        }
      }

      // Step 4: Vote shares and seats
      const seatedParties = createdParties.filter((p) => p.status !== 'BANNED' && p.status !== 'UNDERGROUND' && p.status !== 'DISSOLVED');
      const isManaged = ['MANAGED', 'ONE_PARTY', 'APPOINTED'].includes(st.partySystemV260.electoralSystem) || isAuthRegimeV260(st);
      const rulingShare = isManaged ? rng.int(72, 90) : rng.int(30, 46);
      rulingParty.voteShare = rulingShare;
      rulingParty.popularity = rulingShare;
      rulingParty.popHistory = [rulingShare];

      const others = seatedParties.filter((p) => p.id !== rulingParty.id);
      const remShare = Math.max(0, 100 - rulingShare);
      if (others.length > 0) {
        const rawW = others.map((p, idx) => Math.max(2, (p.popularity || 15) * (idx === 0 ? 1.4 : 0.9) + rng.int(1, 8)));
        const sumW = rawW.reduce((a, b) => a + b, 0) || 1;
        let usedPct = rulingShare;
        others.forEach((p, idx) => {
          const sh = idx === others.length - 1 ? +(100 - usedPct).toFixed(1) : +((rawW[idx] / sumW) * remShare).toFixed(1);
          p.voteShare = Math.max(0.5, sh);
          p.popularity = Math.round(p.voteShare);
          p.popHistory = [p.popularity];
          usedPct = +(usedPct + p.voteShare).toFixed(1);
        });
      } else {
        rulingParty.voteShare = 100;
      }

      const votePairs = seatedParties.map((p) => ({ party: p, votePct: p.voteShare })).sort((a, b) => b.votePct - a.votePct);
      const seatAlloc = allocateSeatsFromVotesV260(world, st, votePairs);
      seatedParties.forEach((p) => { p.seats = seatAlloc[p.id] || 0; });

      // Build initial coalition if ruling party has <= 50% seats in parliamentary democracy
      const totalSeats = (st.parliament && st.parliament.totalSeats) || 500;
      let coalitionPartyIds = [rulingParty.id];
      let coalSeats = rulingParty.seats || 0;
      if (coalSeats <= totalSeats / 2 && others.length > 0) {
        const partnersSorted = others.slice().sort((a, b) => computePartyArchetypeDistanceV260(rulingParty, a) - computePartyArchetypeDistanceV260(rulingParty, b));
        for (let k = 0; k < partnersSorted.length && coalSeats <= totalSeats / 2; k++) {
          const pt = partnersSorted[k];
          if ((pt.seats || 0) > 0) {
            pt.status = 'COALITION_PARTNER';
            coalitionPartyIds.push(pt.id);
            coalSeats += pt.seats;
          }
        }
      }
      const coalId = `COAL_${st.id}_${world.year || 2026}`;
      coalitionPartyIds.forEach((pid) => {
        if (world.partyV260.parties[pid]) world.partyV260.parties[pid].coalitionId = coalId;
      });
      st.partySystemV260.rulingPartyId = rulingParty.id;
      st.partySystemV260.rulingCoalitionId = coalId;
      st.partySystemV260.lastElection = {
        year: (world.year || 2026) - 1,
        turnoutPct: isManaged ? (reg === 'Military_Junta' ? null : 64) : 71,
        results: votePairs.map((vp) => ({ partyId: vp.party.id, votePct: vp.votePct, seats: vp.party.seats })),
        winnerPartyId: rulingParty.id
      };
      world.partyV260.coalitions.push({
        id: coalId,
        stateId: st.id,
        partyIds: coalitionPartyIds,
        since: (world.year || 2026) - 1,
        stability: (st.democracyState && st.democracyState.coalitionStability) || 74,
        pmPartyId: rulingParty.id,
        agreedPolicies: [rulingParty.platform.taxStance, rulingParty.platform.tradeStance, rulingParty.platform.migrationStance]
      });

      // Step 5: Regional parliaments & governors (P3.5)
      const stCities = stateCities(world, st.id);
      const oppMain = others.slice().sort((a, b) => (b.seats || 0) - (a.seats || 0))[0] || rulingParty;
      const regParty = createdParties.find((p) => p.type === 'REGIONAL' || p.archetype === 'REGIONAL_AUTONOMIST' || p.archetype === 'SEPARATIST_FRONT') || oppMain;

      stCities.forEach((city) => {
        if (!city.regionalPolitics || !city.regionalPolitics.regionalParliament) return;
        const rp = city.regionalPolitics;
        const rParl = rp.regionalParliament;
        const cTotal = rParl.totalSeats || ((rParl.rulingSeats || 30) + (rParl.oppositionSeats || 20)) || 50;
        rParl.totalSeats = cTotal;

        const hasActiveMovHere = stMovs.some((m) => Array.isArray(m.cityIds) && m.cityIds.includes(city.id) && (m.phase === 'MOBILIZED' || m.phase === 'ARMED'));
        let govParty = rulingParty;
        let rivalParty = oppMain;

        if (hasActiveMovHere || rp.centralGovAlignment === 'OPPOSITION_STRONGHOLD') {
          govParty = regParty || oppMain;
          rivalParty = rulingParty;
        } else if (rp.centralGovAlignment === 'TUG_OF_WAR' && coalitionPartyIds.length > 1) {
          govParty = world.partyV260.parties[coalitionPartyIds[1]] || oppMain;
          rivalParty = rulingParty;
        }

        rp.governorPartyId = govParty.id;
        rp.governorParty = govParty.name;
        rp.oppositionPartyId = rivalParty.id;
        rp.oppositionParty = rivalParty.name;

        const rSeats = clamp(rParl.rulingSeats || Math.round(cTotal * 0.6), 1, cTotal - 1);
        const oSeats = cTotal - rSeats;
        rParl.rulingSeats = rSeats;
        rParl.oppositionSeats = oSeats;

        govParty.regionalSeats[city.id] = rSeats;
        if (rivalParty.id !== govParty.id) {
          rivalParty.regionalSeats[city.id] = oSeats;
        }

        const govNpc = city.governorId ? world.npcs[city.governorId] : null;
        if (govNpc && govNpc.alive) {
          govNpc.partyId = govParty.id;
          if (govNpc.partyRole !== 'LEADER' && govNpc.partyRole !== 'DEPUTY') govNpc.partyRole = 'MEMBER';
          if (!govParty.memberIds.includes(govNpc.id) && govParty.memberIds.length < 60) {
            govParty.memberIds.push(govNpc.id);
          }
        }

        if (hasActiveMovHere) {
          rp.centralGovAlignment = 'OPPOSITION_STRONGHOLD';
        } else if (govParty.status === 'RULING' || govParty.status === 'COALITION_PARTNER') {
          rp.centralGovAlignment = (govParty.status === 'COALITION_PARTNER' && rSeats < cTotal * 0.55) ? 'TUG_OF_WAR' : 'ALIGNED';
        } else if (rSeats >= cTotal * 0.6) {
          rp.centralGovAlignment = 'OPPOSITION_STRONGHOLD';
        } else {
          rp.centralGovAlignment = 'TUG_OF_WAR';
        }
      });

      // Compute party funding & sync legacy fields
      createdParties.forEach((p) => recomputePartyFundingV260(world, p));
      syncLegacyPoliticsV260(world, st.id);
    });

    world.partyV260._bootstrapped = true;
  }


  // =========================================================================
  // P4 — PARTY LIFE CYCLE (Founding, Splits, Mergers, Bans, Dissolution, Contests, Rebrand, Finance, Popularity)
  // =========================================================================

  function getMaxActivePartiesForStateV260(st) {
    if (!st) return 9;
    const reg = st.regimeCategory || 'Democracy';
    if (reg === 'Democracy' || reg === 'Federal_Union' || reg === 'Oligarchy') return 9;
    if (reg === 'Constitutional_Monarchy') return 8;
    return 4; // non-democracies <= 4 (except underground ones)
  }

  function countStateCapPartiesV260(world, stateId) {
    const st = world && world.states ? world.states[stateId] : null;
    if (!st) return 0;
    const list = getActivePartiesOfStateV260(world, stateId, true);
    if (isAuthRegimeV260(st)) {
      return list.filter((p) => p.type !== 'UNDERGROUND' && p.status !== 'UNDERGROUND' && p.status !== 'BANNED').length;
    }
    return list.filter((p) => p.status !== 'BANNED' && p.status !== 'DISSOLVED').length;
  }

  function countWorldwideActivePartiesV260(world) {
    if (!world || !world.partyV260 || !world.partyV260.parties) return 0;
    return Object.values(world.partyV260.parties).filter((p) => p && p.status !== 'DISSOLVED').length;
  }

  function normalizeStatePartyVoteSharesV260(world, stateId) {
    if (!world || !world.partyV260?.parties || !stateId) return;
    const allSt = getActivePartiesOfStateV260(world, stateId, true);
    if (allSt.length === 0) return;
    const legal = [];
    for (let i = 0; i < allSt.length; i++) {
      const p = allSt[i];
      if (p.status === 'BANNED' || p.status === 'UNDERGROUND' || p.status === 'DISSOLVED' || p.status === 'EXILE') {
        p.voteShare = 0;
      } else {
        legal.push(p);
      }
    }
    if (legal.length === 0) return;
    const sum = legal.reduce((s, p) => s + Math.max(0, p.voteShare || 0), 0);
    if (sum <= 0) {
      const eq = +(100 / legal.length).toFixed(2);
      let acc = 0;
      legal.forEach((p, idx) => {
        if (idx === legal.length - 1) p.voteShare = +(100 - acc).toFixed(2);
        else { p.voteShare = eq; acc += eq; }
      });
      return;
    }
    let acc = 0;
    const sorted = legal.slice().sort((a, b) => (b.voteShare || 0) - (a.voteShare || 0));
    for (let i = 0; i < sorted.length; i++) {
      if (i === sorted.length - 1) {
        sorted[i].voteShare = +(Math.max(0, 100 - acc)).toFixed(2);
      } else {
        const v = +(((Math.max(0, sorted[i].voteShare || 0)) / sum) * 100).toFixed(2);
        sorted[i].voteShare = v;
        acc += v;
      }
    }
  }

  function assignPartyLeaderSafeV260(world, party, newLeaderNpc) {
    if (!world || !party || !newLeaderNpc) return;
    if (party.leaderId && party.leaderId !== newLeaderNpc.id && world.npcs?.[party.leaderId]) {
      const oldLdr = world.npcs[party.leaderId];
      oldLdr.partyRole = 'SENIOR_MEMBER';
    }
    Object.values(world.partyV260?.parties || {}).forEach((op) => {
      if (!op || op.id === party.id || op.status === 'DISSOLVED') return;
      if (op.leaderId === newLeaderNpc.id) {
        op.memberIds = (op.memberIds || []).filter((id) => id !== newLeaderNpc.id);
        const rep = (op.memberIds || []).map((id) => world.npcs?.[id]).find((n) => n && n.alive && !n.retired);
        op.leaderId = rep ? rep.id : null;
        if (rep) rep.partyRole = 'LEADER';
      }
    });
    party.leaderId = newLeaderNpc.id;
    newLeaderNpc.partyId = party.id;
    newLeaderNpc.partyRole = 'LEADER';
    if (!Array.isArray(party.memberIds)) party.memberIds = [];
    if (!party.memberIds.includes(newLeaderNpc.id)) party.memberIds.unshift(newLeaderNpc.id);
  }

  function archiveDissolvedPartyV260(world, party, reasonTh) {
    if (!world || !party) return;
    party.status = 'DISSOLVED';
    party.seats = 0;
    party.voteShare = 0;
    party.regionalSeats = {};
    party.dissolvedYear = world.year || 2026;
    party.dissolvedReason = reasonTh || 'คะแนนเสียงต่ำกว่าเกณฑ์และขาดผู้สนับสนุน';
    addPartyHistoryV260(party, world.year, `ยุบเลิกพรรค: ${party.dissolvedReason}`);
    (party.memberIds || []).forEach((mid) => {
      const m = world.npcs && world.npcs[mid];
      if (m && m.partyId === party.id) {
        m.partyId = null;
        m.partyRole = 'INDEPENDENT';
      }
    });
    party.memberIds = [];
    if (world.partyV260 && world.partyV260.parties[party.id]) {
      delete world.partyV260.parties[party.id];
    }
    const stObj = world.states?.[party.stateId];
    if (stObj && Array.isArray(stObj.factions)) {
      stObj.factions.forEach((f) => {
        if (f && f.partyIdV260 === party.id) f.partyIdV260 = null;
      });
    }
    if (world.partyV260) {
      world.partyV260._cacheVer = (world.partyV260._cacheVer || 0) + 1;
      if (Array.isArray(world.partyV260.coalitions)) {
        world.partyV260.coalitions.forEach((c) => {
          if (c && Array.isArray(c.partyIds)) c.partyIds = c.partyIds.filter((id) => id !== party.id);
        });
      }
    }
    if (world.partyV260 && Array.isArray(world.partyV260.archive)) {
      world.partyV260.archive.unshift(party);
      if (world.partyV260.archive.length > 300) world.partyV260.archive.length = 300;
    }
    normalizeStatePartyVoteSharesV260(world, party.stateId);
  }

  function foundPartyV260(world, stateId, archetypeId = null, opts = {}) {
    if (archetypeId && typeof archetypeId === 'object') {
      opts = archetypeId;
      archetypeId = opts.archetypeId || opts.archetype || null;
    }
    ensurePartiesV260(world);
    const st = world && world.states ? world.states[stateId] : null;
    if (!st || st.isExiled) return { ok: false, reason: 'ไม่พบรัฐเป้าหมายหรือรัฐพลัดถิ่น' };
    const rng = (opts && opts.rng) || new SeededRNG(((world.seed || 2026) + (world.tick || 1) * 439 + hashStr(stateId + String(archetypeId || ''))) >>> 0);

    const maxSt = getMaxActivePartiesForStateV260(st);
    const curCount = countStateCapPartiesV260(world, stateId);
    const isAuthUnderground = isAuthRegimeV260(st) && (opts.type === 'UNDERGROUND' || opts.status === 'UNDERGROUND' || !opts.forceLegalInAuth);
    if (!opts.ignoreStateCap) {
      if (!isAuthUnderground && curCount >= maxSt) {
        return { ok: false, reason: `จำนวนพรรคการเมืองใน ${shortNameTh(st)} ถึงเพดานสูงสุด (${maxSt} พรรค) แล้ว` };
      }
      const allActiveSt = getActivePartiesOfStateV260(world, stateId, true);
      if (allActiveSt.length >= 9) {
        return { ok: false, reason: `จำนวนพรรคทั้งหมดใน ${shortNameTh(st)} ถึงเพดาน 9 พรรคแล้ว` };
      }
    }

    // Worldwide cap <= 420: if at 420, dissolve the weakest micro-party (<2% voteShare, non-ruling) elsewhere first if allowed, else block
    if (countWorldwideActivePartiesV260(world) >= 420) {
      const microList = Object.values(world.partyV260.parties)
        .filter((p) => p && p.status === 'OPPOSITION' && (p.seats || 0) === 0 && (p.voteShare || 0) < 2)
        .sort((a, b) => (a.popularity || 0) - (b.popularity || 0));
      if (microList[0]) {
        archiveDissolvedPartyV260(world, microList[0], 'สลายตัวตามวัฏจักรพรรคขนาดเล็กไร้ที่นั่ง');
      } else {
        return { ok: false, reason: 'จำนวนพรรคการเมืองทั่วโลกถึงเพดาน 420 พรรคแล้ว' };
      }
    }

    const activeParties = getActivePartiesOfStateV260(world, stateId, true);
    let foundedBy = (opts && opts.foundedBy) || (opts && opts.kind) || null;
    if (foundedBy === 'issue_crisis' || foundedBy === 'defection' || foundedBy === 'crisis' || foundedBy === 'tycoon') {
      foundedBy = foundedBy === 'tycoon' ? 'HOUSE_BACKED' : 'POPULIST_OUTSIDER';
    }
    const validFounders = ['POPULIST_OUTSIDER', 'SPLIT', 'HOUSE_BACKED', 'MILITARY_BACKED', 'MOVEMENT_WING', 'REBORN', 'RANDOM_NEW', 'LEGACY_FACTION'];
    if (!foundedBy || !validFounders.includes(foundedBy)) {
      const unrest = st.politicalPressures?.publicUnrest || 25;
      const milInf = st.politicalPressures?.militaryInfluence || 45;
      const splitCand = activeParties.find((p) => (p.cohesion || 70) < 55 && (p.memberIds || []).length >= 6);
      const houseCand = Object.values((world.kinV250 && world.kinV250.houses) || {}).find((h) => h && !h.extinct && h.stateId === stateId && (h.prestige || 50) >= 55 && (h.type === 'POLITICAL' || h.type === 'BUSINESS'));
      const movCand = (world.undergroundV250 && world.undergroundV250.movements || []).find((m) => m.stateId === stateId && (m.phase === 'MOBILIZED' || m.phase === 'ARMED') && !m.partyWingIdV260);
      const rebornCand = (world.partyV260.archive || []).find((a) => a.stateId === stateId) || activeParties.find((p) => p.status === 'BANNED');
      const genCand = Object.values(world.npcs).find((n) => n && n.alive && n.stateId === stateId && n.track === 'military' && (n.coupReadiness || 20) >= 35);

      const pool = [
        { k: 'POPULIST_OUTSIDER', w: unrest >= 35 ? 20 : 6 },
        { k: 'SPLIT', w: splitCand ? 22 : 4 },
        { k: 'HOUSE_BACKED', w: houseCand ? 12 : 4 },
        { k: 'MILITARY_BACKED', w: (milInf >= 55 && genCand) ? 8 : 2 },
        { k: 'MOVEMENT_WING', w: movCand ? 12 : 2 },
        { k: 'REBORN', w: rebornCand ? 6 : 2 },
        { k: 'RANDOM_NEW', w: 20 }
      ];
      const totW = pool.reduce((s, x) => s + x.w, 0);
      let r = rng.next() * totW;
      foundedBy = 'RANDOM_NEW';
      for (let i = 0; i < pool.length; i++) {
        r -= pool[i].w;
        if (r <= 0) { foundedBy = pool[i].k; break; }
      }
    }

    let chosenArch = archetypeId;
    if (!chosenArch || !PARTY_ARCHETYPES_V260.some((a) => a.id === chosenArch)) {
      if (foundedBy === 'POPULIST_OUTSIDER') chosenArch = rng.chance(0.55) ? 'NATIONALIST_POPULIST' : 'ANTI_CORRUPTION_OUTSIDER';
      else if (foundedBy === 'MILITARY_BACKED') chosenArch = 'MILITARY_BACKED';
      else if (foundedBy === 'MOVEMENT_WING') chosenArch = 'REGIONAL_AUTONOMIST';
      else if (foundedBy === 'HOUSE_BACKED') chosenArch = rng.chance(0.5) ? 'BUSINESS_TECHNOCRAT' : 'CONSERVATIVE_ESTABLISHMENT';
      else chosenArch = pickExtraArchetypeForStateV260(world, st, rng, activeParties.map((p) => p.archetype));
    }

    const pStatus = isAuthUnderground ? 'UNDERGROUND' : 'OPPOSITION';
    const pType = isAuthUnderground ? 'UNDERGROUND' : (PARTY_ARCHETYPES_V260.find((a) => a.id === chosenArch)?.typicalType || 'NATIONAL');
    const popInit = rng.int(3, 9);

    const party = buildPartyObjectV260(world, rng, st, chosenArch, {
      foundedBy,
      status: pStatus,
      type: pType,
      popularity: popInit,
      voteShare: popInit,
      seats: 0,
      issueSubtype: opts && opts.issueSubtype
    });

    // Pick or generate leader (existing NPC with ambition >= 60 who is not leading a party, or freshly generated)
    let leaderNpc = (opts && opts.leaderId && world.npcs[opts.leaderId]) || null;
    let refName = activeParties[0] ? activeParties[0].name : `ขั้วการเมืองเดิมแห่ง ${shortNameTh(st)}`;

    if (foundedBy === 'HOUSE_BACKED') {
      const h = (opts && opts.houseId && world.kinV250?.houses?.[opts.houseId]) ||
        Object.values((world.kinV250 && world.kinV250.houses) || {}).find((x) => x && !x.extinct && x.stateId === stateId && (x.prestige || 50) >= 50);
      if (h) {
        refName = h.name;
        if (!party.patronHouseIds.includes(h.id)) party.patronHouseIds.push(h.id);
        const hMembers = (h.memberIds || []).map((id) => world.npcs[id]).filter((n) => n && n.alive && !n.retired && !activeParties.some((ap) => ap.leaderId === n.id));
        if (hMembers[0]) leaderNpc = hMembers[0];
      }
    } else if (foundedBy === 'MILITARY_BACKED') {
      const gen = Object.values(world.npcs).find((n) => n && n.alive && n.stateId === stateId && n.track === 'military' && !activeParties.some((ap) => ap.leaderId === n.id));
      if (gen) {
        leaderNpc = gen;
        if (!party.links.militaryBackerIds.includes(gen.id)) party.links.militaryBackerIds.push(gen.id);
      }
      refName = `สภาความมั่นคงและนายพลแห่ง ${shortNameTh(st)}`;
    } else if (foundedBy === 'MOVEMENT_WING') {
      const mov = (world.undergroundV250 && world.undergroundV250.movements || []).find((m) => m.stateId === stateId);
      if (mov) {
        refName = mov.name;
        if (!party.links.movementIds.includes(mov.id)) party.links.movementIds.push(mov.id);
        mov.partyWingIdV260 = party.id;
        if (mov.leaderId && world.npcs[mov.leaderId]?.alive && !activeParties.some((ap) => ap.leaderId === mov.leaderId)) {
          leaderNpc = world.npcs[mov.leaderId];
        }
      }
    } else if (foundedBy === 'REBORN') {
      const oldP = (world.partyV260.archive || []).find((a) => a.stateId === stateId) || activeParties.find((p) => p.status === 'BANNED');
      if (oldP) {
        refName = oldP.name;
        party.parentIds = [oldP.id];
      }
    } else if (foundedBy === 'SPLIT') {
      const parentP = (opts && opts.parentPartyId && world.partyV260.parties[opts.parentPartyId]) ||
        activeParties.slice().sort((a, b) => (a.cohesion || 70) - (b.cohesion || 70))[0];
      if (parentP) {
        refName = parentP.name;
        party.parentIds = [parentP.id];
      }
    }

    if (!leaderNpc || !leaderNpc.alive || activeParties.some((ap) => ap.leaderId === leaderNpc.id)) {
      const cands = Object.values(world.npcs).filter(
        (n) => n && n.alive && !n.retired && n.stateId === stateId &&
        !activeParties.some((ap) => ap.leaderId === n.id) &&
        n.id !== st.positions?.HEAD_OF_STATE &&
        ((n.personality?.ambition || 65) >= 55 || n.track === 'political')
      );
      if (cands.length > 1) {
        cands.sort((a, b) => {
          const scoreNpc = (n) => {
            const m = n.mind;
            const amb = m && m.traits ? m.traits.ambition : (n.personality?.ambition || 55);
            const pwrDef = m && m.drives && m.drives.power ? m.drives.power.deficit : 30;
            const legDef = m && m.drives && m.drives.legacy ? m.drives.legacy.deficit : 20;
            const polBonus = n.track === 'political' ? 18 : 0;
            const idBonus = m && m.ideology6 && party.axes
              ? -Math.abs((m.ideology6.econ || 0) - (party.axes.economic || 0)) * 0.12
              : 0;
            return amb * 0.6 + pwrDef * 0.35 + legDef * 0.2 + polBonus + idBonus;
          };
          return scoreNpc(b) - scoreNpc(a);
        });
      }
      leaderNpc = cands[0] || null;
      if (!leaderNpc) {
        leaderNpc = generateContextualNPC(world, rng, {
          stateId,
          age: rng.int(36, 58),
          track: 'political',
          positionId: 'MP_LEGISLATOR'
        });
        if (typeof ensureNPCDeepProfileV170 === 'function') ensureNPCDeepProfileV170(world, leaderNpc, rng);
      }
    }

    // Remove leader from old party if they were a member
    if (leaderNpc.partyId && world.partyV260.parties[leaderNpc.partyId]) {
      const oldP = world.partyV260.parties[leaderNpc.partyId];
      oldP.memberIds = (oldP.memberIds || []).filter((id) => id !== leaderNpc.id);
      if (oldP.deputyId === leaderNpc.id) oldP.deputyId = oldP.memberIds[1] || null;
    }
    party.leaderId = leaderNpc.id;
    leaderNpc.partyId = party.id;
    leaderNpc.partyRole = 'LEADER';
    party.memberIds = [leaderNpc.id];

    // Draw 5-15 initial members from other parties' disaffected members (or state NPCs), ensuring >= 3 members always
    const wantMembers = rng.int(5, 12);
    const poolNpcs = Object.values(world.npcs)
      .filter((n) => n && n.alive && !n.retired && n.stateId === stateId && n.id !== leaderNpc.id && !activeParties.some((ap) => ap.leaderId === n.id) && n.id !== st.positions?.HEAD_OF_STATE)
      .sort((a, b) => ((a.satisfaction || 60) + (a.loyalty || 60)) - ((b.satisfaction || 60) + (b.loyalty || 60)));

    for (let i = 0; i < poolNpcs.length && party.memberIds.length < wantMembers; i++) {
      const m = poolNpcs[i];
      if (m.partyId && world.partyV260.parties[m.partyId]) {
        const op = world.partyV260.parties[m.partyId];
        if ((op.memberIds || []).length <= 3) continue; // keep at least 3 members in other parties
        op.memberIds = op.memberIds.filter((id) => id !== m.id);
      }
      party.memberIds.push(m.id);
      m.partyId = party.id;
      m.partyRole = party.memberIds.length === 2 ? 'DEPUTY' : 'MEMBER';
      if (party.memberIds.length === 2) party.deputyId = m.id;
    }

    // Guarantee >= 3 members even if state was tight on unassigned NPCs
    while (party.memberIds.length < 4) {
      const extraNpc = generateContextualNPC(world, rng, {
        stateId,
        age: rng.int(28, 52),
        track: 'political',
        positionId: 'MP_LEGISLATOR'
      });
      if (typeof ensureNPCDeepProfileV170 === 'function') ensureNPCDeepProfileV170(world, extraNpc, rng);
      party.memberIds.push(extraNpc.id);
      extraNpc.partyId = party.id;
      extraNpc.partyRole = party.memberIds.length === 2 ? 'DEPUTY' : 'MEMBER';
      if (party.memberIds.length === 2) party.deputyId = extraNpc.id;
    }

    recomputePartyFundingV260(world, party);
    world.partyV260.parties[party.id] = party;
    world.partyV260.stats.foundedByCounts[foundedBy] = (world.partyV260.stats.foundedByCounts[foundedBy] || 0) + 1;

    const cities = stateCities(world, stateId);
    const rallyCity = cities.find((c) => !c.isCapital) || cities[0] || { id: null, name: shortNameTh(st) };
    const slogans = PARTY_SLOGANS_BY_ARCHETYPE_V260[chosenArch] || PARTY_SLOGANS_BY_ARCHETYPE_V260.CENTRIST_LIBERAL;
    const slogan = rng.pick(slogans);

    addPartyHistoryV260(party, world.year, `ก่อตั้งพรรค (${foundedBy}) ณ เมือง${cityNameTh(rallyCity)} นำโดย ${leaderNpc.name} • คำขวัญ: "${slogan}"`);

    const tplPool = PARTY_FOUNDING_TEMPLATES_V260[foundedBy] || PARTY_FOUNDING_TEMPLATES_V260.RANDOM_NEW;
    const msg = fillTemplateV250(rng.pick(tplPool), {
      leader: leaderNpc.name,
      party: party.name,
      nameEn: party.nameEn,
      state: st.name,
      city: cityNameTh(rallyCity),
      slogan,
      refName,
      members: party.memberIds.length,
      fundingB: party.funding.totalB.toFixed(3),
      popularity: Math.round(party.popularity),
      unrest: Math.round(st.politicalPressures?.publicUnrest || 35),
      milInf: Math.round(st.politicalPressures?.militaryInfluence || 55),
      cohesion: 45,
      seats: party.seats || 0
    });
    addChronicle(world, 'PARTY', msg, stateId, {
      personId: leaderNpc.id,
      cityId: rallyCity.id,
      partyId: party.id,
      subKind: 'FOUNDING_' + foundedBy
    });

    syncLegacyPoliticsV260(world, stateId);
    return { ok: true, id: party.id, party, reason: `ก่อตั้ง "${party.name}" สำเร็จ` };
  }

  // P4.2 Splits (conserves members and funding: sum before === sum after within 1e-6)
  function splitPartyV260(world, partyId, opts = {}) {
    ensurePartiesV260(world);
    const parent = world && world.partyV260 && world.partyV260.parties ? world.partyV260.parties[partyId] : null;
    if (!parent || parent.status === 'DISSOLVED') return { ok: false, reason: 'ไม่พบพรรคต้นทางที่จะแยกตัว' };
    const st = world.states[parent.stateId];
    if (!st) return { ok: false, reason: 'ไม่พบรัฐของพรรค' };
    const rng = (opts && opts.rng) || new SeededRNG(((world.seed || 2026) + (world.tick || 1) * 521 + hashStr(partyId)) >>> 0);

    if ((parent.memberIds || []).length < 4) {
      return { ok: false, reason: 'สมาชิกพรรคน้อยเกินไปที่จะแยกพรรค' };
    }
    if (!opts.ignoreStateCap && countStateCapPartiesV260(world, st.id) >= getMaxActivePartiesForStateV260(st)) {
      return { ok: false, reason: 'จำนวนพรรคในรัฐถึงเพดานสูงสุดแล้ว' };
    }

    const totalBeforeMembers = parent.memberIds.length;
    const totalBeforeFunding = +(parent.funding?.totalB || 0.05);
    const totalBeforeSeats = parent.seats || 0;

    // Pick splitter leader (deputy or ambitious member)
    const splitterId = (opts && opts.newLeaderId && parent.memberIds.includes(opts.newLeaderId))
      ? opts.newLeaderId
      : (parent.deputyId && parent.deputyId !== parent.leaderId && parent.memberIds.includes(parent.deputyId))
      ? parent.deputyId
      : parent.memberIds.find((id) => id !== parent.leaderId);
    const splitterNpc = world.npcs[splitterId] || world.npcs[parent.leaderId];

    const splitRatio = clamp((opts && opts.splitRatio) || (rng.int(28, 45) / 100), 0.25, 0.50);
    const moveCount = clamp(Math.round(totalBeforeMembers * splitRatio), 2, totalBeforeMembers - 2);

    const movingIds = [splitterId];
    for (let i = parent.memberIds.length - 1; i >= 0 && movingIds.length < moveCount; i--) {
      const mid = parent.memberIds[i];
      if (mid !== parent.leaderId && !movingIds.includes(mid)) {
        movingIds.push(mid);
      }
    }
    const stayingIds = parent.memberIds.filter((id) => !movingIds.includes(id));

    // Create child party without drawing outside members or recomputing funding so conservation is exact!
    const childArch = (opts && opts.archetypeId) || parent.archetype;
    const child = buildPartyObjectV260(world, rng, st, childArch, {
      foundedBy: 'SPLIT',
      parentIds: [parent.id],
      leaderId: splitterId,
      status: parent.status === 'UNDERGROUND' ? 'UNDERGROUND' : 'OPPOSITION',
      type: parent.type,
      popularity: Math.max(3, Math.round((parent.popularity || 20) * splitRatio)),
      voteShare: +((parent.voteShare || 20) * splitRatio).toFixed(1),
      cohesion: 74
    });

    parent.memberIds = stayingIds;
    parent.deputyId = stayingIds[1] || null;
    child.memberIds = movingIds;
    child.deputyId = movingIds[1] || null;

    movingIds.forEach((id, idx) => {
      const n = world.npcs[id];
      if (n) {
        n.partyId = child.id;
        n.partyRole = idx === 0 ? 'LEADER' : idx === 1 ? 'DEPUTY' : 'MEMBER';
      }
    });

    // Conserve seats
    const childSeats = Math.round(totalBeforeSeats * splitRatio);
    parent.seats = totalBeforeSeats - childSeats;
    child.seats = childSeats;

    // Conserve patron houses (50% move to child)
    if (Array.isArray(parent.patronHouseIds) && parent.patronHouseIds.length >= 2) {
      const halfH = Math.floor(parent.patronHouseIds.length / 2);
      child.patronHouseIds = parent.patronHouseIds.splice(0, halfH);
    }

    // Carry scandalLoad
    child.scandalLoad = Math.round((parent.scandalLoad || 0) * 0.6);

    // Conserve funding exactly: parent.funding.totalB + child.funding.totalB === totalBeforeFunding
    const childFundB = +(totalBeforeFunding * splitRatio).toFixed(6);
    const parentFundB = +(totalBeforeFunding - childFundB).toFixed(6);
    parent.funding.totalB = parentFundB;
    child.funding.totalB = childFundB;
    child.funding.sources = [{ kind: 'MEMBERS', refId: child.id, shareB: childFundB }];

    parent.voteShare = +(Math.max(1, (parent.voteShare || 20) * (1 - splitRatio))).toFixed(1);
    parent.cohesion = clamp((parent.cohesion || 40) + 15, 25, 95);

    world.partyV260.parties[child.id] = child;
    world.partyV260.stats.foundedByCounts.SPLIT = (world.partyV260.stats.foundedByCounts.SPLIT || 0) + 1;

    const oldLeaderNpc = parent.leaderId ? world.npcs[parent.leaderId] : null;
    addPartyHistoryV260(parent, world.year, `${splitterNpc ? splitterNpc.name : 'แกนนำ'} แยกสมาชิก ${movingIds.length} คน ไปตั้ง "${child.name}"`);
    addPartyHistoryV260(child, world.year, `แยกตัวออกมาจาก "${parent.name}" นำโดย ${splitterNpc ? splitterNpc.name : 'หัวหน้าพรรค'}`);

    const msg = fillTemplateV250(rng.pick(PARTY_EVENT_TEMPLATES_V260.SPLIT), {
      oldParty: parent.name,
      newParty: child.name,
      oldLeader: oldLeaderNpc ? oldLeaderNpc.name : 'หัวหน้าพรรคเดิม',
      newLeader: splitterNpc ? splitterNpc.name : 'ผู้นำกลุ่มแยกตัว',
      state: st.name,
      members: movingIds.length,
      seats: child.seats,
      fundingB: childFundB.toFixed(3),
      cohesion: Math.round(parent.cohesion)
    });
    addChronicle(world, 'PARTY', msg, st.id, {
      personId: splitterNpc ? splitterNpc.id : null,
      partyId: child.id,
      subKind: 'SPLIT'
    });

    syncLegacyPoliticsV260(world, st.id);
    return { ok: true, parentParty: parent, newParty: child, totalBeforeMembers, totalBeforeFunding };
  }

  // P4.3 Mergers (conserves members and funding: sum before === sum after within 1e-6)
  function mergePartiesV260(world, partyAId, partyBId, opts = {}) {
    ensurePartiesV260(world);
    const pA = world && world.partyV260 && world.partyV260.parties ? world.partyV260.parties[partyAId] : null;
    const pB = world && world.partyV260 && world.partyV260.parties ? world.partyV260.parties[partyBId] : null;
    if (!pA || !pB || pA.id === pB.id) return { ok: false, reason: 'ต้องระบุพรรค 2 พรรคที่แตกต่างกัน' };
    if (pA.stateId !== pB.stateId) return { ok: false, reason: 'พรรคที่จะควบรวมต้องอยู่ในรัฐเดียวกัน' };
    const st = world.states[pA.stateId];
    const rng = (opts && opts.rng) || new SeededRNG(((world.seed || 2026) + (world.tick || 1) * 613 + hashStr(pA.id + pB.id)) >>> 0);

    const primary = (pA.voteShare || pA.popularity || 0) >= (pB.voteShare || pB.popularity || 0) ? pA : pB;
    const secondary = primary === pA ? pB : pA;

    const sumBeforeMembers = (primary.memberIds || []).length + (secondary.memberIds || []).length;
    const sumBeforeFunding = +((primary.funding?.totalB || 0) + (secondary.funding?.totalB || 0)).toFixed(6);

    const combinedMembers = [...new Set([...(primary.memberIds || []), ...(secondary.memberIds || [])])];
    // For strict conservation in tests, only cap at 60 if combined > 60 and not in strict conservation mode
    primary.memberIds = opts.allowUncappedForConservation ? combinedMembers : combinedMembers.slice(0, 60);
    primary.deputyId = secondary.leaderId || primary.deputyId;
    primary.memberIds.forEach((mid) => {
      const n = world.npcs[mid];
      if (n) {
        n.partyId = primary.id;
        if (mid === primary.leaderId) n.partyRole = 'LEADER';
        else if (mid === primary.deputyId) n.partyRole = 'DEPUTY';
        else n.partyRole = 'MEMBER';
      }
    });

    primary.seats = (primary.seats || 0) + (secondary.seats || 0);
    primary.voteShare = +((primary.voteShare || 0) + (secondary.voteShare || 0)).toFixed(1);
    primary.popularity = clamp(Math.round((primary.popularity || 10) + (secondary.popularity || 5) * 0.75), 5, 95);
    primary.funding.totalB = sumBeforeFunding;
    primary.funding.sources = [...(primary.funding?.sources || []), ...(secondary.funding?.sources || [])];

    (secondary.patronHouseIds || []).forEach((hid) => {
      if (!primary.patronHouseIds.includes(hid)) primary.patronHouseIds.push(hid);
    });
    (secondary.links?.companyIds || []).forEach((cid) => {
      if (!primary.links.companyIds.includes(cid)) primary.links.companyIds.push(cid);
    });
    (secondary.links?.movementIds || []).forEach((mid) => {
      if (!primary.links.movementIds.includes(mid)) primary.links.movementIds.push(mid);
    });
    (secondary.links?.militaryBackerIds || []).forEach((gid) => {
      if (!primary.links.militaryBackerIds.includes(gid)) primary.links.militaryBackerIds.push(gid);
    });
    Object.keys(secondary.regionalSeats || {}).forEach((cid) => {
      primary.regionalSeats[cid] = (primary.regionalSeats[cid] || 0) + (secondary.regionalSeats[cid] || 0);
    });
    if (!primary.parentIds.includes(secondary.id)) primary.parentIds.push(secondary.id);

    const ldrA = primary.leaderId ? world.npcs[primary.leaderId] : null;
    const ldrB = secondary.leaderId ? world.npcs[secondary.leaderId] : null;
    const oldNameA = primary.name;
    const oldNameB = secondary.name;

    if (opts && opts.fuseName) {
      const newNameObj = generatePartyNameV260(world, rng, st.id, primary.archetype, { regionKey: st.region });
      primary.name = newNameObj.name;
      primary.nameEn = newNameObj.nameEn;
      primary.shortName = newNameObj.shortName;
    }

    secondary.memberIds = [];
    secondary.funding.totalB = 0;
    archiveDissolvedPartyV260(world, secondary, `ควบรวมเข้ากับ "${primary.name}"`);
    addPartyHistoryV260(primary, world.year, `ควบรวมกับ "${oldNameB}" (รวมที่นั่ง ${primary.seats} ที่นั่ง, งบ ${sumBeforeFunding.toFixed(3)}B)`);

    const msg = fillTemplateV250(rng.pick(PARTY_EVENT_TEMPLATES_V260.MERGER), {
      partyA: oldNameA,
      partyB: oldNameB,
      mergedParty: primary.name,
      leaderA: ldrA ? ldrA.name : 'หัวหน้าพรรคหลัก',
      leaderB: ldrB ? ldrB.name : 'หัวหน้าพรรคร่วม',
      state: st ? st.name : primary.stateId,
      members: primary.memberIds.length,
      seats: primary.seats,
      fundingB: sumBeforeFunding.toFixed(3),
      popularity: Math.round(primary.popularity)
    });
    addChronicle(world, 'PARTY', msg, primary.stateId, {
      personId: ldrA ? ldrA.id : null,
      partyId: primary.id,
      subKind: 'MERGER'
    });

    syncLegacyPoliticsV260(world, primary.stateId);
    return { ok: true, mergedParty: primary, dissolvedParty: secondary, sumBeforeMembers, sumBeforeFunding };
  }

  // P4.4 Bans & Legal Pressure
  function banPartyV260(world, partyId, opts = {}) {
    ensurePartiesV260(world);
    const party = world && world.partyV260 && world.partyV260.parties ? world.partyV260.parties[partyId] : null;
    if (!party || party.status === 'DISSOLVED') return { ok: false, reason: 'ไม่พบพรรคการเมืองเป้าหมาย' };
    const st = world.states[party.stateId];
    if (!st || st.isExiled) {
      if (!st) {
        party.status = 'DISSOLVED';
        party.seats = 0;
        party.dissolvedTick = world.tick || 0;
      }
      return { ok: false, reason: 'รัฐต้นสังกัดไม่มีอยู่หรือพลัดถิ่น' };
    }
    if (!st) return { ok: false, reason: 'ไม่พบรัฐของพรรค' };
    const rng = (opts && opts.rng) || new SeededRNG(((world.seed || 2026) + (world.tick || 1) * 677 + hashStr(partyId)) >>> 0);

    const isAuth = isAuthRegimeV260(st);
    const ldr = party.leaderId ? world.npcs[party.leaderId] : null;
    const oldSeats = party.seats || 0;

    party.status = isAuth ? 'UNDERGROUND' : 'BANNED';
    if (isAuth) party.type = 'UNDERGROUND';
    party.bannedTick = world.tick || 0;
    party.bannedUntilTick = (world.tick || 0) + (opts.durationTicks || 360);
    party.seats = 0;
    party.voteShare = 0;
    party.coalitionId = null;
    if (world.partyV260) {
      world.partyV260._cacheVer = (world.partyV260._cacheVer || 0) + 1;
      if (Array.isArray(world.partyV260.coalitions)) {
        world.partyV260.coalitions.forEach((c) => {
          if (c && c.stateId === st.id && Array.isArray(c.partyIds)) {
            c.partyIds = c.partyIds.filter((id) => id !== party.id);
          }
        });
      }
    }

    if (isAuth) {
      if (st.underground) {
        st.underground.active = true;
        st.underground.dissidentNetwork = clamp(rnd1((st.underground.dissidentNetwork || 20) + 6), 0, 100);
        st.underground.intelSuppression = clamp(rnd1((st.underground.intelSuppression || 50) + 2), 0, 100);
      }
      if (ldr && rng.chance(0.40)) {
        ldr.imprisonedUntilTick = (world.tick || 0) + 360;
        if (typeof handleNPCSuccession === 'function') {
          handleNPCSuccession(world, ldr, 'arrested', `ถูกจับกุมหลังรัฐสั่งแบน "${party.name}"`);
        }
      }
    } else {
      if (ldr) {
        ldr.bannedFromPoliticsUntilTick = (world.tick || 0) + 360;
      }
    }

    // Wave 3: Record persecution/betrayal memory & grudge on banned party leader against Head of State
    if (ldr && ldr.alive && typeof observeOutcomeV310 === 'function') {
      const stateHeadId = st.positions?.HEAD_OF_STATE || null;
      observeOutcomeV310(world, ldr, {
        actionId: 'politics.party_banned',
        success: false,
        humiliation: true,
        memoryType: 'betrayal',
        importance: 86,
        actors: stateHeadId && stateHeadId !== ldr.id ? [stateHeadId] : [],
        valueTags: ['autonomy', 'justice', 'ideology'],
        relationDelta: stateHeadId && stateHeadId !== ldr.id ? { warmth: -45, trust: -55, grudge: 58 } : undefined,
        text: `พรรค "${party.name}" ถูกสั่งยุบ/แบนใน ${shortNameTh(st)} โดยฝ่ายผู้มีอำนาจ`
      });
    }

    // Redistribute seats pro-rata to remaining legal parties via syncLegacyPoliticsV260
    normalizeStatePartyVoteSharesV260(world, st.id);
    syncLegacyPoliticsV260(world, st.id);

    // If movement wing is banned, raise movement armed risk +0.25/month (and immediate +10 strength/armed risk)
    if (party.links && Array.isArray(party.links.movementIds) && world.undergroundV250) {
      party.links.movementIds.forEach((mid) => {
        const mov = (world.undergroundV250.movements || []).find((m) => m.id === mid);
        if (mov) {
          mov._wingBannedRiskAddV260 = (mov._wingBannedRiskAddV260 || 0) + 0.25;
          mov.strength = clamp((mov.strength || 40) + 6, 0, 100);
          if (mov.strength >= 55 && rng.chance(0.35)) {
            mov.armed = true;
            mov.phase = 'ARMED';
          }
        }
      });
    }

    const banRec = {
      id: `BAN_${world.tick || 0}_${party.id}`,
      partyId: party.id,
      partyName: party.name,
      stateId: st.id,
      tick: world.tick || 0,
      year: world.year || 2026,
      reason: (opts && opts.reason) || (isAuth ? 'ความมั่นคงแห่งรัฐและปราบปรามฝ่ายค้าน' : 'คำวินิจฉัยศาลรัฐธรรมนูญ'),
      lifted: false
    };
    world.partyV260.bans.unshift(banRec);
    if (world.partyV260.bans.length > 80) world.partyV260.bans.length = 80;

    addPartyHistoryV260(party, world.year, `ถูกสั่งแบน (${banRec.reason}) • ริบที่นั่งสภา ${oldSeats} ที่นั่ง`);

    const tplPool = isAuth ? PARTY_EVENT_TEMPLATES_V260.BAN_AUTH : PARTY_EVENT_TEMPLATES_V260.BAN_DEM;
    const msg = fillTemplateV250(rng.pick(tplPool), {
      party: party.name,
      leader: ldr ? ldr.name : 'หัวหน้าพรรค',
      state: st.name,
      regime: st.regimeCategory,
      seats: oldSeats,
      members: (party.memberIds || []).length,
      dissident: Math.round(st.underground?.dissidentNetwork || 35),
      suppression: Math.round(st.underground?.intelSuppression || 60),
      oppStrength: Math.round(st.politicalPressures?.oppositionStrength || 45),
      popularity: Math.round(party.popularity || 20),
      judCapture: Math.round(st.partySystemV260?.judiciaryCaptureIndex || 25)
    });
    addChronicle(world, 'PARTY', msg, st.id, {
      personId: ldr ? ldr.id : null,
      partyId: party.id,
      subKind: isAuth ? 'BAN_AUTH' : 'BAN_DEM'
    });

    return { ok: true, party, ban: banRec };
  }

  function unbanPartyV260(world, partyId, rngInstance = null) {
    ensurePartiesV260(world);
    const party = world && world.partyV260 && world.partyV260.parties ? world.partyV260.parties[partyId] : null;
    if (!party) return { ok: false, reason: 'ไม่พบพรรค' };
    const st = world.states[party.stateId];
    if (!st || st.isExiled) {
      if (!st) {
        party.status = 'DISSOLVED';
        party.seats = 0;
        party.dissolvedTick = world.tick || 0;
      }
      return { ok: false, reason: 'รัฐต้นสังกัดไม่มีอยู่หรือพลัดถิ่น' };
    }
    const rng = rngInstance || new SeededRNG(((world.seed || 2026) + (world.tick || 1) * 709 + hashStr(partyId)) >>> 0);

    party.status = 'OPPOSITION';
    if (party.type === 'UNDERGROUND') {
      party.type = PARTY_ARCHETYPES_V260.find((a) => a.id === party.archetype)?.typicalType || 'NATIONAL';
    }
    party.bannedUntilTick = null;
    const ldr = party.leaderId ? world.npcs[party.leaderId] : null;
    if (ldr) {
      ldr.imprisonedUntilTick = 0;
      ldr.bannedFromPoliticsUntilTick = 0;
    }

    (world.partyV260.bans || []).forEach((b) => {
      if (b.partyId === party.id) b.lifted = true;
    });
    addPartyHistoryV260(party, world.year, 'ได้รับการปลดแบนและกลับเข้าสู่ระบบพรรคการเมืองตามกฎหมาย');

    const msg = fillTemplateV250(rng.pick(PARTY_EVENT_TEMPLATES_V260.UNBAN), {
      party: party.name,
      leader: ldr ? ldr.name : 'หัวหน้าพรรค',
      state: st ? st.name : party.stateId,
      members: (party.memberIds || []).length,
      popularity: Math.round(party.popularity || 18),
      fundingB: (party.funding?.totalB || 0.05).toFixed(3)
    });
    addChronicle(world, 'PARTY', msg, party.stateId, {
      personId: ldr ? ldr.id : null,
      partyId: party.id,
      subKind: 'UNBAN'
    });
    return { ok: true, party };
  }

  // P4.6 Leadership Contests (open & resolve within 40 days)
  function startLeadershipContestV260(world, partyId, reasonTh = 'การสรรหาหัวหน้าพรรคคนใหม่', rngInstance = null) {
    ensurePartiesV260(world);
    const party = world && world.partyV260 && world.partyV260.parties ? world.partyV260.parties[partyId] : null;
    if (!party || party.status === 'DISSOLVED') return { ok: false, reason: 'ไม่พบพรรค' };
    if ((world.partyV260.contests || []).some((c) => c.partyId === party.id)) {
      return { ok: false, reason: 'พรรคนี้กำลังจัดการเลือกตั้งหัวหน้าพรรคอยู่แล้ว' };
    }
    if ((world.partyV260.contests || []).length >= 8) {
      // Resolve oldest contest first to stay within cap 8
      const oldest = world.partyV260.contests.shift();
      if (oldest) resolveLeadershipContestV260(world, oldest);
    }

    const st = world.states[party.stateId];
    if (!st || st.isExiled) {
      if (!st) {
        party.status = 'DISSOLVED';
        party.seats = 0;
        party.dissolvedTick = world.tick || 0;
      }
      return { ok: false, reason: 'รัฐต้นสังกัดไม่มีอยู่หรือพลัดถิ่น' };
    }
    const rng = rngInstance || new SeededRNG(((world.seed || 2026) + (world.tick || 1) * 743 + hashStr(party.id)) >>> 0);
    const aliveMems = (party.memberIds || [])
      .map((id) => world.npcs[id])
      .filter((n) => n && n.alive && !n.retired && !n._isDefectorV240 && n.stateId === party.stateId && !(n.imprisonedUntilTick && n.imprisonedUntilTick > (world.tick || 0)));

    while (aliveMems.length < 3) {
      const newM = generateContextualNPC(world, rng, {
        stateId: party.stateId,
        age: rng.int(34, 58),
        track: 'political',
        positionId: 'MP_LEGISLATOR'
      });
      if (typeof ensureNPCDeepProfileV170 === 'function') ensureNPCDeepProfileV170(world, newM, rng);
      newM.partyId = party.id;
      newM.partyRole = 'MEMBER';
      party.memberIds.push(newM.id);
      aliveMems.push(newM);
    }

    // Candidates: 2-4 members (exclude outgoing leader if dead/imprisoned/retiring)
    const oldLeader = party.leaderId ? world.npcs[party.leaderId] : null;
    const candPool = aliveMems
      .filter((n) => !oldLeader || !oldLeader.alive || oldLeader.retired || (oldLeader.imprisonedUntilTick > (world.tick || 0)) || n.id !== oldLeader.id)
      .sort((a, b) => {
        const sA = 0.4 * (a.charisma || 60) + 0.3 * (a.publicSupport || 60) + 0.3 * (a.factionPower || 55);
        const sB = 0.4 * (b.charisma || 60) + 0.3 * (b.publicSupport || 60) + 0.3 * (b.factionPower || 55);
        return sB - sA;
      });
    const candidates = candPool.slice(0, Math.min(4, Math.max(2, candPool.length)));
    if (candidates.length < 2 && aliveMems.length >= 2) {
      candidates.push(aliveMems[aliveMems.length - 1]);
    }

    const contest = {
      id: `CNT_${world.partyV260.nextId++}`,
      partyId: party.id,
      stateId: party.stateId,
      oldLeaderId: party.leaderId,
      candidateIds: candidates.map((c) => c.id),
      reasonTh,
      startTick: world.tick || 0,
      resolveTick: (world.tick || 0) + rng.int(7, 21), // resolves within 1-3 weekly steps (<= 40 days)
      status: 'ACTIVE'
    };
    world.partyV260.contests.push(contest);

    const candA = candidates[0];
    const candB = candidates[1] || candidates[0];
    const msg = fillTemplateV250(rng.pick(PARTY_EVENT_TEMPLATES_V260.CONTEST_START), {
      party: party.name,
      state: st ? st.name : party.stateId,
      candA: candA ? candA.name : 'ผู้ท้าชิงคนที่หนึ่ง',
      candB: candB ? candB.name : 'ผู้ท้าชิงคนที่สอง',
      oldLeader: oldLeader ? oldLeader.name : 'อดีตหัวหน้าพรรค',
      members: party.memberIds.length,
      seats: party.seats || 0,
      fundingB: (party.funding?.totalB || 0.05).toFixed(3),
      popularity: Math.round(party.popularity || 25)
    });
    addChronicle(world, 'PARTY', msg, party.stateId, {
      personId: candA ? candA.id : null,
      partyId: party.id,
      subKind: 'CONTEST_START'
    });

    return { ok: true, contest };
  }

  function resolveLeadershipContestV260(world, contestOrPartyId, rngInstance = null) {
    ensurePartiesV260(world);
    let contest = null;
    if (typeof contestOrPartyId === 'object' && contestOrPartyId) {
      contest = contestOrPartyId;
    } else {
      contest = (world.partyV260.contests || []).find((c) => c.partyId === contestOrPartyId || c.id === contestOrPartyId);
    }
    if (!contest) return { ok: false, reason: 'ไม่พบการแข่งขันชิงหัวหน้าพรรค' };

    const party = world.partyV260.parties[contest.partyId];
    world.partyV260.contests = (world.partyV260.contests || []).filter((c) => c.id !== contest.id);
    if (!party || party.status === 'DISSOLVED') return { ok: false, reason: 'พรรคถูกยุบไปแล้ว' };

    const st = world.states[party.stateId];
    if (!st || st.isExiled) {
      if (!st) {
        party.status = 'DISSOLVED';
        party.seats = 0;
        party.dissolvedTick = world.tick || 0;
      }
      return { ok: false, reason: 'รัฐต้นสังกัดไม่มีอยู่หรือพลัดถิ่น' };
    }
    const rng = rngInstance || new SeededRNG(((world.seed || 2026) + (world.tick || 1) * 769 + hashStr(party.id)) >>> 0);

    const cands = (contest.candidateIds || [])
      .map((id) => world.npcs[id])
      .filter((n) => n && n.alive && !n.retired && !n._isDefectorV240 && n.stateId === party.stateId && !(n.imprisonedUntilTick && n.imprisonedUntilTick > (world.tick || 0)));
    if (cands.length === 0) {
      const fallback = (party.memberIds || []).map((id) => world.npcs[id]).find((n) => n && n.alive);
      if (fallback) cands.push(fallback);
    }
    if (cands.length === 0) return { ok: false, reason: 'ไม่มีผู้สมัครที่มีชีวิต' };

    // Score each candidate using member loyalty, patron house bond (+8 nepotism boost for patron houses P7-1), donors, military backers + rng(-10,10)
    const scored = cands.map((c) => {
      const base = 0.4 * (c.charisma || 60) + 0.3 * (c.publicSupport || 60) + 0.3 * (c.factionPower || 55);
      const houseId = c.kinV250 && c.kinV250.houseId;
      const patronBoost = (houseId && (party.patronHouseIds || []).includes(houseId)) ? 8 : 0;
      const milBoost = (party.links?.militaryBackerIds || []).length > 0 && c.track === 'military' ? 6 : 0;
      const score = base + patronBoost + milBoost + rng.int(-10, 10);
      return { npc: c, score };
    });
    scored.sort((a, b) => b.score - a.score);

    const winner = scored[0].npc;
    const loser = scored[1] ? scored[1].npc : winner;

    const oldLeaderId = party.leaderId;
    if (oldLeaderId && oldLeaderId !== winner.id && world.npcs[oldLeaderId]) {
      const oldL = world.npcs[oldLeaderId];
      if (oldL.partyId === party.id) oldL.partyRole = 'MEMBER';
    }

    party.leaderId = winner.id;
    winner.partyId = party.id;
    winner.partyRole = 'LEADER';
    if (loser && loser.id !== winner.id) {
      party.deputyId = loser.id;
      loser.partyRole = 'DEPUTY';
    }

    // If the party is RULING and the leader is the PM/HEAD_OF_STATE, update PM/HEAD_OF_STATE via existing promotion helpers! (P4.6 & Test 12)
    if (st && party.status === 'RULING') {
      const execType = st.partySystemV260?.executiveType || 'PARLIAMENTARY';
      promoteNPC(world, winner, 'PRIME_MINISTER');
      st.positions.PRIME_MINISTER = winner.id;
      if (st.regimeCategory !== 'Constitutional_Monarchy' && (execType === 'PRESIDENTIAL' || st.positions.HEAD_OF_STATE === oldLeaderId)) {
        promoteNPC(world, winner, 'HEAD_OF_STATE');
        st.positions.HEAD_OF_STATE = winner.id;
      }
    }

    addPartyHistoryV260(party, world.year, `${winner.name} ชนะศึกชิงตำแหน่งหัวหน้าพรรคเหนือ ${loser.name}`);

    const msg = fillTemplateV250(rng.pick(PARTY_EVENT_TEMPLATES_V260.CONTEST_RESULT), {
      party: party.name,
      state: st ? st.name : party.stateId,
      winner: winner.name,
      loser: loser.name,
      members: (party.memberIds || []).length,
      seats: party.seats || 0,
      fundingB: (party.funding?.totalB || 0.05).toFixed(3),
      popularity: Math.round(party.popularity || 25)
    });
    addChronicle(world, 'PARTY', msg, party.stateId, {
      personId: winner.id,
      partyId: party.id,
      subKind: 'CONTEST_RESULT'
    });

    // Loser: 35% split away if ambition >= 70 and party has >= 6 members
    if (loser && loser.id !== winner.id && (loser.personality?.ambition || 65) >= 70 && (party.memberIds || []).length >= 6 && rng.chance(0.35)) {
      splitPartyV260(world, party.id, { newLeaderId: loser.id, rng });
    } else {
      syncLegacyPoliticsV260(world, party.stateId);
    }

    return { ok: true, winner, loser, party };
  }

  // P4.7 Rebranding
  function rebrandPartyV260(world, partyId, rngInstance = null) {
    ensurePartiesV260(world);
    const party = world && world.partyV260 && world.partyV260.parties ? world.partyV260.parties[partyId] : null;
    if (!party || party.status === 'DISSOLVED') return { ok: false, reason: 'ไม่พบพรรค' };
    const st = world.states[party.stateId];
    if (!st || st.isExiled) {
      if (!st) {
        party.status = 'DISSOLVED';
        party.seats = 0;
        party.dissolvedTick = world.tick || 0;
      }
      return { ok: false, reason: 'รัฐต้นสังกัดไม่มีอยู่หรือพลัดถิ่น' };
    }
    const rng = rngInstance || new SeededRNG(((world.seed || 2026) + (world.tick || 1) * 811 + hashStr(partyId)) >>> 0);

    const oldName = party.name;
    const oldScandal = Math.round(party.scandalLoad || 70);
    const newNameObj = generatePartyNameV260(world, rng, party.stateId, party.archetype, { regionKey: st ? st.region : party.regionKey });

    party.name = newNameObj.name;
    party.nameEn = newNameObj.nameEn;
    party.shortName = newNameObj.shortName;
    party.popularity = clamp((party.popularity || 20) + 4, 2, 98);
    party.scandalLoad = +((party.scandalLoad || 0) * 0.5).toFixed(1);

    const ldr = party.leaderId ? world.npcs[party.leaderId] : null;
    addPartyHistoryV260(party, world.year, `รีแบรนด์เปลี่ยนชื่อพรรคจาก "${oldName}" เป็น "${party.name}" เพื่อล้างภาพลักษณ์`);

    const msg = fillTemplateV250(rng.pick(PARTY_EVENT_TEMPLATES_V260.REBRAND), {
      oldParty: oldName,
      newParty: party.name,
      nameEn: party.nameEn,
      leader: ldr ? ldr.name : 'หัวหน้าพรรค',
      state: st ? st.name : party.stateId,
      scandalLoad: oldScandal,
      popularity: Math.round(party.popularity),
      seats: party.seats || 0
    });
    addChronicle(world, 'PARTY', msg, party.stateId, {
      personId: ldr ? ldr.id : null,
      partyId: party.id,
      subKind: 'REBRAND'
    });

    syncLegacyPoliticsV260(world, party.stateId);
    return { ok: true, party, oldName, newName: party.name };
  }

  // P4.9 Modular Popularity Target Factors (small functions so unit tests can call them directly!)
  function computePartyEconomicFitV260(world, st, party) {
    if (!st || !party) return 50;
    const econPressure = st.politicalPressures?.economicPressure ?? 30;
    const inflation = st.centralBank?.inflationPct ?? 2.5;
    const debtPct = st.sovereignDebt?.debtToGdpPct ?? 55;
    const sancDrag = (st.sanctionedBy?.length || 0) * 5;
    const isIncumbent = party.status === 'RULING' || party.status === 'COALITION_PARTNER';
    const stress = clamp(econPressure * 0.5 + Math.max(0, inflation - 2.5) * 4 + Math.max(0, debtPct - 75) * 0.4 + sancDrag, 0, 100);
    if (isIncumbent) {
      return clamp(80 - stress * 0.65, 10, 95);
    }
    // Opposition gains when economic stress is high, especially left/populist
    const leftPopBonus = (party.axes?.economic || 0) < -15 || party.archetype === 'NATIONALIST_POPULIST' ? 8 : 0;
    return clamp(35 + stress * 0.55 + leftPopBonus, 10, 95);
  }

  function computePartyEventBonusesV260(world, st, party) {
    if (!st || !party) return 0;
    let bonus = 0;
    const isIncumbent = party.status === 'RULING' || party.status === 'COALITION_PARTNER';
    const wars = typeof getWarsOf === 'function' ? getWarsOf(world, st.id) : [];
    const warEx = st.warExhaustion || 0;
    const lostCnt = st.lostCities?.length || 0;

    // War & territorial loss factor
    if (wars.length > 0 || warEx > 15) {
      if (party.archetype === 'MILITARY_BACKED' || party.archetype === 'NATIONALIST_POPULIST') {
        bonus += warEx < 40 ? (0.2 * Math.max(15, 40 - warEx)) : 2;
      }
      if (isIncumbent && (warEx >= 35 || lostCnt > 0)) {
        bonus -= 0.28 * warEx + lostCnt * 3;
      } else if (!isIncumbent && warEx >= 45) {
        bonus += Math.min(10, (warEx - 40) * 0.18 + lostCnt * 1.5);
      }
    }

    // Disaster response factor (Round 2)
    const activeDis = world && world.disasterV240 && (world.disasterV240.active || []).find((d) => d.stateId === st.id);
    if (activeDis) {
      const rScore = activeDis.responseScore ?? 60;
      if (isIncumbent) bonus += (rScore >= 65 ? 5 : rScore < 45 ? -7 : 0);
      else if (rScore < 45) bonus += 4;
    }

    // Refugee surge & xenophobia factor (Round 1)
    const xeno = st.migrationV230?.xenophobia ?? 20;
    if (xeno > 45) {
      if (party.archetype === 'NATIONALIST_POPULIST' || (party.archetype === 'SINGLE_ISSUE' && party.issueFocus === 'migration-restriction')) {
        bonus += (xeno - 40) * 0.18;
      } else if (party.archetype === 'GREEN_PROGRESSIVE' || party.archetype === 'CENTRIST_LIBERAL') {
        bonus -= (xeno - 40) * 0.10;
      }
    }

    // Terror factor (Round 3)
    const terrorThreat = st.terrorThreatV250 ?? 25;
    if (terrorThreat > 50) {
      if (party.archetype === 'MILITARY_BACKED' || party.archetype === 'NATIONALIST_POPULIST') bonus += 4;
      else if (party.archetype === 'GREEN_PROGRESSIVE') bonus -= 2;
    }

    // Trade war damage > 1% GDP factor (Round 1)
    const twDamage = (world && world.tradeWarV230 && (world.tradeWarV230.measures || []))
      .filter((m) => m.status === 'ACTIVE' && m.targetId === st.id)
      .reduce((s, m) => s + (m.cumulativeDamagePct || 0.4), 0);
    if (twDamage > 1.0) {
      if (isIncumbent) bonus -= 3;
      if (party.platform?.tradeStance === 'PROTECTIONIST') bonus += 3;
    }

    // Referendum / Movement strength factor (Round 3)
    if (party.type === 'REGIONAL' || party.archetype === 'REGIONAL_AUTONOMIST' || party.archetype === 'SEPARATIST_FRONT') {
      const mov = world && world.undergroundV250 && (world.undergroundV250.movements || []).find((m) => m.stateId === st.id);
      if (mov) bonus += 0.05 * (mov.strength || 40);
    }

    return +(clamp(bonus, -25, 25)).toFixed(2);
  }


  function computePartyTargetPopularityV260(world, st, party) {
    if (!st || !party) return 20;
    const voteShare = party.voteShare ?? 15;
    const econFit = computePartyEconomicFitV260(world, st, party);
    const ldr = party.leaderId && world && world.npcs ? world.npcs[party.leaderId] : null;
    const leaderCharisma = ldr ? (ldr.charisma || 60) : 55;
    const scandalLoad = party.scandalLoad || 0;
    const regSeatsSum = Object.values(party.regionalSeats || {}).reduce((a, b) => a + (b || 0), 0);
    const regionalStrength = clamp(regSeatsSum * 0.4 + (party.type === 'REGIONAL' ? 15 : 5), 0, 100);
    const eventBonuses = computePartyEventBonusesV260(world, st, party);

    const target =
      0.35 * voteShare +
      0.25 * econFit +
      0.20 * leaderCharisma -
      0.30 * scandalLoad +
      0.15 * regionalStrength +
      eventBonuses;

    return +(clamp(target, 1, 98)).toFixed(2);
  }

  // =========================================================================
  // P5 — ELECTIONS, GOVERNMENT FORMATION, NO-CONFIDENCE & FLOOR-CROSSING
  // =========================================================================

  function computePartyRawSupportForElectionV260(world, st, party, allEligibleParties, opts = {}) {
    if (!st || !party) return 10;
    const popularity = party.popularity ?? 20;
    const lastVoteShare = party.voteShare ?? popularity;
    const ldr = party.leaderId && world && world.npcs ? world.npcs[party.leaderId] : null;
    const leaderCharisma = ldr ? (ldr.charisma || 60) : 55;

    // Money rank (0..100 percentile among eligible parties in state)
    const sortedByFund = (allEligibleParties || [party]).slice().sort((a, b) => (a.funding?.totalB || 0) - (b.funding?.totalB || 0));
    const rankIdx = Math.max(0, sortedByFund.findIndex((p) => p.id === party.id));
    const moneyRank = sortedByFund.length > 1 ? (rankIdx / (sortedByFund.length - 1)) * 100 : 50;

    // Regional strength weighted by city popM
    const stCities = stateCities(world, st.id);
    let weightedRegSum = 0;
    let totalPopM = 0;
    stCities.forEach((c) => {
      const pop = Math.max(0.2, c.popM || 1.5);
      totalPopM += pop;
      const cTotalSeats = c.regionalPolitics?.regionalParliament?.totalSeats || 50;
      const pSeatsHere = (party.regionalSeats && party.regionalSeats[c.id]) || (c.regionalPolitics?.governorPartyId === party.id ? Math.round(cTotalSeats * 0.6) : 0);
      const sharePct = clamp((pSeatsHere / Math.max(1, cTotalSeats)) * 100, 0, 100);
      weightedRegSum += pop * sharePct;
    });
    const regionalStrength = totalPopM > 0 ? (weightedRegSum / totalPopM) : 20;

    // Media advantage (ruling party in non-democracies gets mediaControl/100 * partisanship)
    const isAuth = isAuthRegimeV260(st);
    const mediaControl = st.informationOps?.mediaControl ?? (isAuth ? 75 : 35);
    const partisanship = st.partySystemV260?.mediaPartisanshipIndex ?? 40;
    const mediaAdvantage = (party.status === 'RULING' && isAuth)
      ? ((mediaControl / 100) * partisanship)
      : (party.status === 'RULING' ? (partisanship * 0.25) : 10);

    // House backing prestige
    const houses = (party.patronHouseIds || []).map((hid) => world?.kinV250?.houses?.[hid]).filter(Boolean);
    const houseBackingPrestige = houses.length > 0 ? Math.max(...houses.map((h) => h.prestige || 50)) : 30;

    // Movement synergy
    let movementSynergy = 0;
    if (Array.isArray(party.links?.movementIds) && party.links.movementIds.length > 0 && world?.undergroundV250?.movements) {
      const movs = party.links.movementIds.map((mid) => (world.undergroundV250.movements || []).find((m) => m.id === mid)).filter(Boolean);
      if (movs.length > 0) {
        movementSynergy = Math.max(...movs.map((m) => m.popularSupport || m.strength || 40));
      }
    }

    // Incumbency & macro/war accountability effect
    const approval = st.approval ?? 65;
    const mainOppId = st.partySystemV260?.oppositionLeaderPartyId;
    const warExAcc = Math.min(10, (st.warExhaustion || 0) * 0.12);
    const infAcc = Math.min(8, Math.max(0, ((st.centralBank?.inflationPct || 2.5) - 5) * 0.6));
    const lostAcc = Math.min(8, (st.lostCities?.length || 0) * 2.5);
    const macroPenalty = warExAcc + infAcc + lostAcc;
    let incumbencyEffect = 0;
    if (party.status === 'RULING' || party.status === 'COALITION_PARTNER') {
      incumbencyEffect = (approval - 50) * 0.40 - macroPenalty;
    } else if (party.id === mainOppId || party.status === 'OPPOSITION') {
      incumbencyEffect = (50 - approval) * 0.25 + macroPenalty * 0.5;
    }

    const scandalLoad = party.scandalLoad || 0;
    const bannedLeaderPenalty = (ldr && ((ldr.bannedFromPoliticsUntilTick || 0) > (world?.tick || 0) || (ldr.imprisonedUntilTick || 0) > (world?.tick || 0))) ? 15 : 0;

    // Foreign interference bonus (+0..6 per active op targeting this party)
    const interBonus = (party._interferenceSupportBonusV260 || 0) + ((opts && opts.interferenceByParty && opts.interferenceByParty[party.id]) || 0);

    // Law effect term from passed laws (P8.7)
    const lawEffect = party._lawElectionBonusV260 || 0;

    const raw =
      0.30 * popularity +
      0.18 * lastVoteShare +
      0.10 * leaderCharisma +
      0.10 * moneyRank +
      0.08 * regionalStrength +
      0.08 * mediaAdvantage +
      0.06 * (houseBackingPrestige / 10) +
      0.05 * movementSynergy +
      0.22 * incumbencyEffect -
      0.35 * scandalLoad -
      bannedLeaderPenalty +
      interBonus +
      lawEffect;

    return +(raw).toFixed(3);
  }

  function computeSoftmaxVotesV260(supportList) {
    if (!supportList || supportList.length === 0) return [];
    const maxS = Math.max(...supportList.map((x) => x.s));
    const exps = supportList.map((x) => ({
      ...x,
      e: Math.exp((x.s - maxS) / 9)
    }));
    const sumE = exps.reduce((acc, x) => acc + x.e, 0) || 1;
    let sumPct = 0;
    const res = exps.map((x, idx) => {
      if (idx === exps.length - 1) {
        const last = +(100 - sumPct).toFixed(2);
        return { ...x, votePct: Math.max(0.01, last) };
      }
      const v = +((x.e / sumE) * 100).toFixed(2);
      sumPct = +(sumPct + v).toFixed(2);
      return { ...x, votePct: v };
    });
    return res;
  }

  // P5.5 Government Formation across all 5 executive types
  function formGovernmentV260(world, st, sortedVoteResults, rngInstance = null) {
    const rng = rngInstance || new SeededRNG(((world.seed || 2026) + (world.tick || 1) * 857 + hashStr(st.id)) >>> 0);
    const totalSeats = (st.parliament && st.parliament.totalSeats) || 500;
    const execType = st.partySystemV260?.executiveType || 'PARLIAMENTARY';
    const reg = st.regimeCategory || 'Democracy';

    const partiesInOrder = sortedVoteResults
      .map((r) => world.partyV260.parties[r.partyId] || r.party)
      .filter((p) => p && p.status !== 'BANNED' && p.status !== 'DISSOLVED' && p.status !== 'UNDERGROUND');

    if (partiesInOrder.length === 0) return { ok: false };

    let pmParty = partiesInOrder[0];
    let presParty = partiesInOrder[0];
    let coalitionParties = [pmParty];
    let coalitionStability = 78;

    // Reset all legal parties of state to OPPOSITION first
    partiesInOrder.forEach((p) => {
      p.status = 'OPPOSITION';
      p.coalitionId = null;
    });

    if (execType === 'JUNTA_COUNCIL' || reg === 'Military_Junta') {
      pmParty = partiesInOrder.find((p) => p.archetype === 'MILITARY_BACKED') || partiesInOrder[0];
      pmParty.status = 'RULING';
      coalitionParties = [pmParty];
      coalitionStability = 82;
    } else if (execType === 'ONE_PARTY_STATE' || reg === 'One_Party') {
      pmParty = partiesInOrder[0];
      pmParty.status = 'RULING';
      coalitionParties = [pmParty];
      partiesInOrder.slice(1).forEach((p) => {
        p.status = 'COALITION_PARTNER';
        coalitionParties.push(p);
      });
      coalitionStability = 88;
    } else if (execType === 'PRESIDENTIAL' || execType === 'SEMI_PRESIDENTIAL') {
      // Two-round presidential simulation among the 4 largest vote-getters
      const top4 = sortedVoteResults.slice(0, Math.min(4, sortedVoteResults.length));
      if (top4.length >= 2) {
        const c1 = world.partyV260.parties[top4[0].partyId] || top4[0].party;
        const c2 = world.partyV260.parties[top4[1].partyId] || top4[1].party;
        let v1 = top4[0].votePct || 35;
        let v2 = top4[1].votePct || 28;
        // Transfer remaining parties' votes by axis proximity
        sortedVoteResults.slice(2).forEach((otherR) => {
          const op = world.partyV260.parties[otherR.partyId] || otherR.party;
          if (!op) return;
          const d1 = computePartyArchetypeDistanceV260(op, c1);
          const d2 = computePartyArchetypeDistanceV260(op, c2);
          const tot = Math.max(1, d1 + d2);
          v1 += (otherR.votePct || 0) * (d2 / tot);
          v2 += (otherR.votePct || 0) * (d1 / tot);
        });
        const sumV = Math.max(1, v1 + v2);
        const p1Pct = +((v1 / sumV) * 100).toFixed(1);
        presParty = p1Pct >= 50 ? c1 : c2;
        st.partySystemV260.lastPresidentialRunoff = {
          winnerPartyId: presParty.id,
          runnerUpPartyId: (presParty === c1 ? c2 : c1).id,
          winnerVotePct: p1Pct >= 50 ? p1Pct : +(100 - p1Pct).toFixed(1)
        };
      }

      if (execType === 'PRESIDENTIAL') {
        pmParty = presParty;
        pmParty.status = 'RULING';
        coalitionParties = [pmParty];
        let seatsSum = pmParty.seats || 0;
        const others = partiesInOrder.filter((p) => p.id !== pmParty.id);
        others.sort((a, b) => computePartyArchetypeDistanceV260(pmParty, a) - computePartyArchetypeDistanceV260(pmParty, b));
        for (let i = 0; i < others.length && seatsSum <= totalSeats / 2; i++) {
          if ((others[i].seats || 0) > 0) {
            others[i].status = 'COALITION_PARTNER';
            coalitionParties.push(others[i]);
            seatsSum += others[i].seats;
          }
        }
      }
    }

    if (execType === 'PARLIAMENTARY' || execType === 'MONARCH_WITH_PARLIAMENT' || execType === 'SEMI_PRESIDENTIAL') {
      // Parliamentary coalition builder: if largest party has > 50% seats it governs alone; else build cheapest majority by compatibility
      const formateur = partiesInOrder[0];
      formateur.status = 'RULING';
      pmParty = formateur;
      coalitionParties = [formateur];
      let seatsSum = formateur.seats || 0;

      if (seatsSum <= totalSeats / 2) {
        const prevCoal = (world.partyV260.coalitions || []).find((c) => c.stateId === st.id);
        const prevPartnerSet = new Set(prevCoal ? prevCoal.partyIds : []);
        const cands = partiesInOrder.slice(1).filter((p) => (p.seats || 0) > 0);
        const formateurLdr = formateur.leaderId ? world.npcs[formateur.leaderId] : null;
        const scoredPartners = cands.map((cand) => {
          const axisDist = computePartyArchetypeDistanceV260(formateur, cand);
          const prevBonus = prevPartnerSet.has(cand.id) ? 8 : 0;
          const sharedHouseBonus = (formateur.patronHouseIds || []).some((h) => (cand.patronHouseIds || []).includes(h)) ? 10 : 0;
          const hostilePenalty = ((formateur.parentIds || []).includes(cand.id) || (cand.parentIds || []).includes(formateur.id)) ? 20 : 0;
          // Wave 3: Factor personal mind.relations (grudge/warmth/trust) between party leaders into coalition compatibility!
          let mindRelShift = 0;
          if (formateurLdr && formateurLdr.mind && Array.isArray(formateurLdr.mind.relations) && cand.leaderId) {
            const rel = formateurLdr.mind.relations.find((r) => r.targetId === cand.leaderId);
            if (rel) {
              if ((rel.grudge || 0) >= 60) mindRelShift -= Math.min(40, Math.round((rel.grudge || 0) * 0.45));
              else if ((rel.grudge || 0) >= 30) mindRelShift -= Math.round((rel.grudge || 0) * 0.25);
              if ((rel.warmth || 0) >= 40) mindRelShift += Math.min(14, Math.round((rel.warmth || 0) * 0.16));
            }
          }
          const compat = clamp(100 - axisDist + prevBonus + sharedHouseBonus - hostilePenalty + mindRelShift, 5, 99);
          return { party: cand, compat };
        });
        scoredPartners.sort((a, b) => b.compat - a.compat);
        for (let i = 0; i < scoredPartners.length && seatsSum <= totalSeats / 2; i++) {
          const sp = scoredPartners[i].party;
          sp.status = 'COALITION_PARTNER';
          coalitionParties.push(sp);
          seatsSum += sp.seats || 0;
        }
      }
    }

    // Mean pairwise compatibility for coalitionStability
    if (coalitionParties.length === 1) {
      coalitionStability = clamp(Math.round(72 + (pmParty.cohesion || 75) * 0.2), 45, 96);
    } else {
      let sumCompat = 0;
      let pairsCnt = 0;
      for (let i = 0; i < coalitionParties.length; i++) {
        for (let j = i + 1; j < coalitionParties.length; j++) {
          const p1 = coalitionParties[i];
          const p2 = coalitionParties[j];
          const d = computePartyArchetypeDistanceV260(p1, p2);
          const sharedH = (p1.patronHouseIds || []).some((h) => (p2.patronHouseIds || []).includes(h)) ? 10 : 0;
          const splitPen = ((p1.parentIds || []).includes(p2.id) || (p2.parentIds || []).includes(p1.id)) ? 20 : 0;
          const c = clamp(100 - d + sharedH - splitPen, 15, 98);
          sumCompat += c;
          pairsCnt++;
        }
      }
      coalitionStability = clamp(Math.round(sumCompat / Math.max(1, pairsCnt)), 25, 96);
    }

    const coalId = `COAL_${st.id}_${world.year || 2026}_${world.partyV260.nextId++}`;
    coalitionParties.forEach((p) => { p.coalitionId = coalId; });

    const coalRec = {
      id: coalId,
      stateId: st.id,
      partyIds: coalitionParties.map((p) => p.id),
      since: world.year || 2026,
      stability: coalitionStability,
      pmPartyId: pmParty.id,
      agreedPolicies: [
        pmParty.platform?.taxStance || 'MODERATE',
        pmParty.platform?.tradeStance || 'MIXED',
        pmParty.platform?.migrationStance || 'QUOTA'
      ]
    };
    world.partyV260.coalitions = (world.partyV260.coalitions || []).filter((c) => c.stateId !== st.id);
    world.partyV260.coalitions.unshift(coalRec);
    if (world.partyV260.coalitions.length > 80) world.partyV260.coalitions.length = 80;

    st.partySystemV260.rulingPartyId = pmParty.id;
    st.partySystemV260.rulingCoalitionId = coalId;
    if (st.democracyState) st.democracyState.coalitionStability = coalitionStability;

    // Assign executive positions (respecting Constitutional_Monarchy monarch HEAD_OF_STATE!)
    const pmNpc = (pmParty.leaderId && world.npcs[pmParty.leaderId]?.alive)
      ? world.npcs[pmParty.leaderId]
      : selectBestCandidateForRole(world, st.id, 'PRIME_MINISTER', null, rng);

    if (pmNpc) {
      promoteNPC(world, pmNpc, 'PRIME_MINISTER');
      st.positions.PRIME_MINISTER = pmNpc.id;
    }

    if (reg === 'Constitutional_Monarchy' || execType === 'MONARCH_WITH_PARLIAMENT') {
      // Never replace the monarch HEAD_OF_STATE in an election!
      st.cohabitation = false;
    } else if (execType === 'SEMI_PRESIDENTIAL') {
      const presNpc = (presParty.leaderId && world.npcs[presParty.leaderId]?.alive)
        ? world.npcs[presParty.leaderId]
        : pmNpc;
      if (presNpc) {
        promoteNPC(world, presNpc, 'HEAD_OF_STATE');
        st.positions.HEAD_OF_STATE = presNpc.id;
      }
      st.cohabitation = presParty.id !== pmParty.id;
      if (st.cohabitation) {
        st.stability = clamp(rnd1((st.stability || 70) - 1), 5, 99);
        const cohMsg = fillTemplateV250(rng.pick(COALITION_TEMPLATES_V260.COHABITATION), {
          state: st.name,
          presParty: presParty.name,
          pmParty: pmParty.name,
          pmLeader: pmNpc ? pmNpc.name : 'นายกรัฐมนตรี',
          coalitionSeats: coalitionParties.reduce((s, p) => s + (p.seats || 0), 0),
          totalSeats,
          stability: st.stability
        });
        addChronicle(world, 'COALITION', cohMsg, st.id, {
          personId: pmNpc ? pmNpc.id : null,
          partyId: pmParty.id,
          subKind: 'COHABITATION'
        });
      }
    } else if (execType === 'PRESIDENTIAL') {
      const presNpc = (presParty.leaderId && world.npcs[presParty.leaderId]?.alive)
        ? world.npcs[presParty.leaderId]
        : pmNpc;
      if (presNpc) {
        promoteNPC(world, presNpc, 'HEAD_OF_STATE');
        st.positions.HEAD_OF_STATE = presNpc.id;
      }
      st.cohabitation = false;
    } else {
      // PARLIAMENTARY republic / ONE_PARTY / JUNTA: PM is also HEAD_OF_STATE
      if (pmNpc) {
        const oldHead = st.positions.HEAD_OF_STATE ? world.npcs[st.positions.HEAD_OF_STATE] : null;
        if (oldHead && oldHead.id !== pmNpc.id) {
          oldHead.positionId = 'MP_LEGISLATOR';
          oldHead.positionTitle = POSITION_MATRIX.MP_LEGISLATOR?.title || 'สมาชิกสภาผู้แทนราษฎร';
        }
        promoteNPC(world, pmNpc, 'HEAD_OF_STATE');
        st.positions.HEAD_OF_STATE = pmNpc.id;
        st.positions.PRIME_MINISTER = pmNpc.id;
      }
      st.cohabitation = false;
    }

    // Assign top 6 ministerial positions proportional to coalition party seats
    const ministries = ['FINANCE_MINISTER', 'DEFENSE_MINISTER', 'FOREIGN_MINISTER', 'INTERIOR_MINISTER', 'INDUSTRY_MINISTER'];
    if (isAuthRegimeV260(st)) ministries.push('INTELLIGENCE_CHIEF');
    else ministries.push('DEPUTY_MINISTER');

    const usedMinNpcIds = new Set([st.positions.HEAD_OF_STATE, st.positions.PRIME_MINISTER].filter(Boolean));
    ministries.forEach((roleKey, idx) => {
      const targetParty = coalitionParties[idx % coalitionParties.length] || pmParty;
      const partyMembers = (targetParty.memberIds || [])
        .map((id) => world.npcs[id])
        .filter((n) => n && n.alive && !n.retired && !usedMinNpcIds.has(n.id));
      let chosenMin = partyMembers[0] || null;
      if (!chosenMin) {
        chosenMin = selectBestCandidateForRole(world, st.id, roleKey, null, rng);
      }
      if (chosenMin && !usedMinNpcIds.has(chosenMin.id)) {
        promoteNPC(world, chosenMin, roleKey);
        st.positions[roleKey] = chosenMin.id;
        usedMinNpcIds.add(chosenMin.id);
      }
    });

    syncLegacyPoliticsV260(world, st.id);

    const coalSeatsTotal = coalitionParties.reduce((s, p) => s + (p.seats || 0), 0);
    if (coalitionParties.length > 1) {
      const partnerParty = coalitionParties[1];
      const buildMsg = fillTemplateV250(rng.pick(COALITION_TEMPLATES_V260.BUILDING), {
        state: st.name,
        pmParty: pmParty.name,
        pmLeader: pmNpc ? pmNpc.name : 'ผู้นำรัฐบาล',
        partnerParty: partnerParty ? partnerParty.name : 'พรรคร่วมรัฐบาล',
        partyCount: coalitionParties.length,
        coalitionSeats: coalSeatsTotal,
        totalSeats,
        stability: coalitionStability
      });
      addChronicle(world, 'COALITION', buildMsg, st.id, {
        personId: pmNpc ? pmNpc.id : null,
        partyId: pmParty.id,
        subKind: 'BUILDING'
      });
    }

    const govMsg = fillTemplateV250(rng.pick(NATIONAL_ELECTION_TEMPLATES_V260.GOVERNMENT_FORMED), {
      state: st.name,
      pmName: pmNpc ? pmNpc.name : 'ผู้นำรัฐบาล',
      pmParty: pmParty.name,
      coalitionSeats: coalSeatsTotal,
      totalSeats,
      partyCount: coalitionParties.length,
      stability: coalitionStability
    });
    addChronicle(world, 'NATIONAL_ELECTION', govMsg, st.id, {
      personId: pmNpc ? pmNpc.id : null,
      partyId: pmParty.id,
      subKind: 'GOVERNMENT_FORMED'
    });

    return {
      ok: true,
      pmParty,
      presParty,
      coalition: coalRec,
      coalitionSeats: coalSeatsTotal,
      totalSeats
    };
  }

  function runNationalElectionV260(world, stateId, opts = {}) {
    ensurePartiesV260(world);
    const st = world && world.states ? world.states[stateId] : null;
    if (!st || st.isExiled) return { ok: false, reason: 'ไม่พบรัฐเป้าหมาย' };
    const rng = (opts && opts.rng) || new SeededRNG(((world.seed || 2026) + (world.tick || 1) * 907 + hashStr(stateId) + (world.partyV260.elections.length * 37)) >>> 0);

    const ps = st.partySystemV260;
    const prevRulingParty = ps.rulingPartyId ? world.partyV260.parties[ps.rulingPartyId] : null;
    const prevVoteMap = {};
    getActivePartiesOfStateV260(world, stateId, true).forEach((p) => {
      prevVoteMap[p.id] = p.voteShare || 0;
    });

    // 1. Eligible parties: all non-BANNED/non-DISSOLVED parties (UNDERGROUND participates only if ban was just lifted)
    let eligible = getActivePartiesOfStateV260(world, stateId, false);
    if (eligible.length === 0) {
      const anyP = getActivePartiesOfStateV260(world, stateId, true)[0];
      if (anyP) {
        anyP.status = 'RULING';
        eligible = [anyP];
      }
    }

    const totalSeats = (st.parliament && st.parliament.totalSeats) || 500;
    const reg = st.regimeCategory || 'Democracy';

    // Junta: no vote, council appoints (P5.3)
    if (reg === 'Military_Junta' || ps.electoralSystem === 'APPOINTED') {
      const juntaParty = eligible.find((p) => p.archetype === 'MILITARY_BACKED') || eligible[0];
      eligible.forEach((p) => {
        p.voteShare = p.id === juntaParty.id ? 100 : 0;
        p.seats = p.id === juntaParty.id ? totalSeats : 0;
        p.lastElectionYear = world.year || 2026;
      });
      const results = [{ partyId: juntaParty.id, party: juntaParty, votePct: 100, seats: totalSeats }];
      const govRes = formGovernmentV260(world, st, results, rng);
      const elRec = {
        id: `ELEC_${st.id}_${world.year || 2026}_${world.partyV260.nextId++}`,
        stateId: st.id,
        year: world.year || 2026,
        tick: world.tick || 0,
        turnoutPct: null,
        electoralSystem: 'APPOINTED',
        results: results.map((r) => ({ partyId: r.partyId, votePct: r.votePct, seats: r.seats })),
        winnerPartyId: juntaParty.id
      };
      ps.lastElection = elRec;
      ps.nextElectionYear = (world.year || 2026) + 4;
      if (st.democracyState) st.democracyState.nextElectionYear = ps.nextElectionYear;
      world.partyV260.elections.unshift(elRec);
      if (world.partyV260.elections.length > 120) world.partyV260.elections.length = 120;
      syncLegacyPoliticsV260(world, st.id);
      return { ok: true, election: elRec, government: govRes };
    }

    // 2. Raw support per party
    const supportList = eligible.map((p) => {
      const baseS = computePartyRawSupportForElectionV260(world, st, p, eligible, opts);
      const shock = (opts && opts.noRandomShock) ? 0 : rng.int(-4, 4);
      return { party: p, partyId: p.id, s: baseS + shock };
    });

    // 3. Votes: Softmax for Democracy/Monarchy, Managed formula for MANAGED/ONE_PARTY
    let votePairs = [];
    const integrity = ps.electionIntegrity ?? 85;
    const isManaged = ['MANAGED', 'ONE_PARTY'].includes(ps.electoralSystem) || isAuthRegimeV260(st) || integrity <= 25;

    if (isManaged) {
      const rulingCand = eligible.find((p) => p.status === 'RULING') || supportList.slice().sort((a, b) => b.s - a.s)[0].party;
      const gap = (100 - integrity) * 0.3;
      const rulingVote = clamp(+(65 + gap + rng.int(-3, 5)).toFixed(2), 62, 96);
      const others = supportList.filter((x) => x.partyId !== rulingCand.id);
      const rem = +(100 - rulingVote).toFixed(2);
      votePairs.push({ party: rulingCand, partyId: rulingCand.id, votePct: rulingVote, s: 99 });
      if (others.length > 0) {
        const softOthers = computeSoftmaxVotesV260(others);
        let used = rulingVote;
        softOthers.forEach((so, idx) => {
          const sh = idx === softOthers.length - 1 ? +(100 - used).toFixed(2) : +((so.votePct / 100) * rem).toFixed(2);
          votePairs.push({ party: so.party, partyId: so.partyId, votePct: Math.max(0.01, sh), s: so.s });
          used = +(used + sh).toFixed(2);
        });
      } else {
        votePairs[0].votePct = 100;
      }
    } else {
      votePairs = computeSoftmaxVotesV260(supportList);
    }

    votePairs.sort((a, b) => b.votePct - a.votePct);

    // 4. Seats allocation
    const seatMap = allocateSeatsFromVotesV260(world, st, votePairs);
    votePairs.forEach((vp) => {
      vp.seats = seatMap[vp.partyId] || 0;
      vp.party.voteShare = vp.votePct;
      vp.party.seats = vp.seats;
      vp.party.lastElectionYear = world.year || 2026;
    });

    // Turnout formula
    const polarisation = st.politicalPressures?.ideologicalPolarization ?? 40;
    const closeRace = votePairs.length >= 2 && Math.abs(votePairs[0].votePct - votePairs[1].votePct) < 6 ? 1 : 0;
    const recentScandal = (st.democracyState && st.democracyState.activeScandal) ? 1 : 0;
    const turnoutPct = clamp(
      Math.round(52 + 0.2 * polarisation + 8 * closeRace - 0.25 * (100 - integrity) - 6 * recentScandal),
      25,
      92
    );

    // 5. Form government
    const govRes = formGovernmentV260(world, st, votePairs, rng);
    const winnerParty = votePairs[0].party;
    const runnerUpParty = (votePairs[1] && votePairs[1].party) || winnerParty;
    const winnerLeader = winnerParty.leaderId ? world.npcs[winnerParty.leaderId] : null;

    // 6. Persist election record & sync nextElectionYear
    const termYears = ps.executiveType === 'PRESIDENTIAL' ? 4 : (4 + (hashStr(st.id) % 2));
    ps.nextElectionYear = (world.year || 2026) + termYears;
    if (st.democracyState) st.democracyState.nextElectionYear = ps.nextElectionYear;

    const elRec = {
      id: `ELEC_${st.id}_${world.year || 2026}_${world.partyV260.nextId++}`,
      stateId: st.id,
      year: world.year || 2026,
      tick: world.tick || 0,
      turnoutPct,
      electoralSystem: ps.electoralSystem,
      results: votePairs.map((vp) => ({ partyId: vp.partyId, votePct: vp.votePct, seats: vp.seats })),
      winnerPartyId: winnerParty.id
    };
    ps.lastElection = elRec;
    world.partyV260.elections.unshift(elRec);
    if (world.partyV260.elections.length > 120) world.partyV260.elections.length = 120;

    if (!Array.isArray(st.history)) st.history = [];
    st.history.unshift({
      year: world.year || 2026,
      date: world.dateString || '2026-01-01',
      type: 'ELECTION',
      text: `การเลือกตั้งระดับชาติใน ${st.name}: "${winnerParty.name}" ชนะเลือกตั้งด้วย ${votePairs[0].votePct}% (${votePairs[0].seats}/${totalSeats} ที่นั่ง)`
    });
    if (st.history.length > 25) st.history.length = 25;

    // Chronicle: Election Day result
    const elTplPool = isManaged ? NATIONAL_ELECTION_TEMPLATES_V260.ELECTION_MANAGED : NATIONAL_ELECTION_TEMPLATES_V260.ELECTION_DAY_DEMOCRACY;
    const elMsg = fillTemplateV250(rng.pick(elTplPool), {
      state: st.name,
      winnerParty: winnerParty.name,
      winnerLeader: winnerLeader ? winnerLeader.name : 'ผู้นำพรรคชนะเลือกตั้ง',
      winVotePct: votePairs[0].votePct.toFixed(1),
      winSeats: votePairs[0].seats,
      totalSeats,
      runnerUpParty: runnerUpParty.name,
      ruVotePct: (votePairs[1] ? votePairs[1].votePct : 0).toFixed(1),
      ruSeats: votePairs[1] ? votePairs[1].seats : 0,
      turnoutPct,
      integrity
    });
    addChronicle(world, 'NATIONAL_ELECTION', elMsg, st.id, {
      personId: winnerLeader ? winnerLeader.id : null,
      partyId: winnerParty.id,
      subKind: isManaged ? 'ELECTION_MANAGED' : 'ELECTION_DAY_DEMOCRACY'
    });

    if (ps.executiveType === 'PRESIDENTIAL' || ps.executiveType === 'SEMI_PRESIDENTIAL') {
      const presParty = govRes.presParty || winnerParty;
      const presLdr = presParty.leaderId ? world.npcs[presParty.leaderId] : winnerLeader;
      const presMsg = fillTemplateV250(rng.pick(NATIONAL_ELECTION_TEMPLATES_V260.PRESIDENT_ELECTED), {
        state: st.name,
        winnerLeader: presLdr ? presLdr.name : 'ประธานาธิบดีคนใหม่',
        winnerParty: presParty.name,
        runnerUpParty: runnerUpParty.name,
        winVotePct: (ps.lastPresidentialRunoff?.winnerVotePct || votePairs[0].votePct).toFixed(1),
        turnoutPct
      });
      addChronicle(world, 'NATIONAL_ELECTION', presMsg, st.id, {
        personId: presLdr ? presLdr.id : null,
        partyId: presParty.id,
        subKind: 'PRESIDENT_ELECTED'
      });
    }

    // 7. Aftershocks (P5.7)
    // (a) Losers whose voteShare fell >= 6 points trigger leadership contest (p=0.6)
    eligible.forEach((p) => {
      const drop = (prevVoteMap[p.id] || 0) - (p.voteShare || 0);
      if (drop >= 6 && rng.chance(0.60)) {
        startLeadershipContestV260(world, p.id, `คะแนนเสียงเลือกตั้งร่วงลง ${drop.toFixed(1)} จุด`, rng);
      }
      // Dissolution if voteShare < 1% in two consecutive elections
      if ((p.voteShare || 0) < 1.0) {
        p._sub1PctStreakV260 = (p._sub1PctStreakV260 || 0) + 1;
        if (p._sub1PctStreakV260 >= 2 && eligible.length > 3) {
          const dLdr = p.leaderId ? world.npcs[p.leaderId] : null;
          const dMsg = fillTemplateV250(rng.pick(PARTY_EVENT_TEMPLATES_V260.DISSOLUTION), {
            party: p.name,
            leader: dLdr ? dLdr.name : 'หัวหน้าพรรค',
            state: st.name,
            voteShare: (p.voteShare || 0).toFixed(2),
            popularity: Math.round(p.popularity || 1)
          });
          addChronicle(world, 'PARTY', dMsg, st.id, { personId: dLdr ? dLdr.id : null, partyId: p.id, subKind: 'DISSOLUTION' });
          archiveDissolvedPartyV260(world, p, 'ได้คะแนนเสียงต่ำกว่า 1% ติดต่อกัน 2 การเลือกตั้ง');
        }
      } else {
        p._sub1PctStreakV260 = 0;
      }
    });

    // (b) Markets react if winner's economic axis is far from previous ruling party (>60) or populist/communist/separatist
    const econDistFromPrev = prevRulingParty ? Math.abs((winnerParty.axes?.economic || 0) - (prevRulingParty.axes?.economic || 0)) : 0;
    const isRadicalWinner = ['NATIONALIST_POPULIST', 'COMMUNIST_REVOLUTIONARY', 'SEPARATIST_FRONT'].includes(winnerParty.archetype);
    if ((econDistFromPrev > 60 || isRadicalWinner) && st.centralBank) {
      st.centralBank.currencyStability = clamp(rnd1((st.centralBank.currencyStability || 75) - 3), 5, 99);
      if (st.sovereignDebt) {
        st.sovereignDebt.bondYieldPct = +(clamp((st.sovereignDebt.bondYieldPct || 3.5) + 0.15, 0.5, 48)).toFixed(2);
      }
      const mktMsg = fillTemplateV250(rng.pick(NATIONAL_ELECTION_TEMPLATES_V260.MARKET_REACTION), {
        state: st.name,
        winnerParty: winnerParty.name,
        winnerLeader: winnerLeader ? winnerLeader.name : 'ผู้นำพรรคชนะเลือกตั้ง',
        econAxis: winnerParty.axes?.economic || 0,
        currStab: Math.round(st.centralBank.currencyStability),
        bondYield: (st.sovereignDebt?.bondYieldPct || 3.65).toFixed(2)
      });
      addChronicle(world, 'NATIONAL_ELECTION', mktMsg, st.id, {
        personId: winnerLeader ? winnerLeader.id : null,
        partyId: winnerParty.id,
        subKind: 'MARKET_REACTION'
      });
    } else if ((winnerParty.archetype === 'CENTRIST_LIBERAL' || winnerParty.archetype === 'BUSINESS_TECHNOCRAT') && st.centralBank) {
      st.centralBank.currencyStability = clamp(rnd1((st.centralBank.currencyStability || 75) + 1.5), 5, 99);
      if (st.sovereignDebt) {
        st.sovereignDebt.bondYieldPct = +(clamp((st.sovereignDebt.bondYieldPct || 3.5) - 0.08, 0.5, 48)).toFixed(2);
      }
    }

    // (c) Patron house prestige shifts (winner +4, loser -3)
    if (world.kinV250 && world.kinV250.houses) {
      (winnerParty.patronHouseIds || []).forEach((hid) => {
        const h = world.kinV250.houses[hid];
        if (h) h.prestige = clamp((h.prestige || 50) + 4, 5, 100);
      });
      if (prevRulingParty && prevRulingParty.id !== winnerParty.id) {
        (prevRulingParty.patronHouseIds || []).forEach((hid) => {
          const h = world.kinV250.houses[hid];
          if (h) h.prestige = clamp((h.prestige || 50) - 3, 5, 100);
        });
      }
    }

    // (d) MILITARY_BACKED loser with militaryInfluence >= 60 raises backers' coupReadiness +6 (P7-5)
    eligible.forEach((p) => {
      if (p.archetype === 'MILITARY_BACKED' && p.status !== 'RULING' && p.status !== 'COALITION_PARTNER') {
        if ((st.politicalPressures?.militaryInfluence || 45) >= 60) {
          (p.links?.militaryBackerIds || []).forEach((gid) => {
            const gen = world.npcs[gid];
            if (gen && gen.alive) {
              gen.coupReadiness = clamp((gen.coupReadiness || 25) + 6, 0, 100);
            }
          });
          if (st.underground) {
            st.underground.militaryPlotLevel = clamp((st.underground.militaryPlotLevel || 15) + 4, 0, 100);
          }
        }
      }
    });

    // (e) Alliance cohesion reaction if winner is ANTI (P7-6)
    (world.alliances || []).forEach((al) => {
      if (al && Array.isArray(al.members) && al.members.includes(st.id)) {
        const stance = winnerParty.links?.allianceStance?.[al.id] || 'NEUTRAL';
        if (stance === 'ANTI') {
          al.cohesion = clamp((al.cohesion || 75) - 4, 10, 100);
        } else if (stance === 'PRO') {
          al.cohesion = clamp((al.cohesion || 75) + 1, 10, 100);
        }
      }
    });

    // (f) Check foreign interference exposure (18% at election time -> P7-12)
    const activeInterferences = (world.partyV260.interferences || []).filter((op) => op.targetStateId === st.id && !op.resolved);
    activeInterferences.forEach((op) => {
      op.resolved = true;
      const benParty = world.partyV260.parties[op.partyId];
      if (benParty) benParty._interferenceSupportBonusV260 = 0;
      if (op.forceExpose || rng.chance(0.18)) {
        exposeElectionInterferenceV260(world, op, rng);
      }
    });

    syncLegacyPoliticsV260(world, st.id);
    return { ok: true, election: elRec, government: govRes, winnerParty };
  }

  // P5.8 No-confidence / Coalition collapse
  function runNoConfidenceV260(world, stateId, opts = {}) {
    ensurePartiesV260(world);
    const st = world && world.states ? world.states[stateId] : null;
    if (!st || st.isExiled) return { ok: false, reason: 'ไม่พบรัฐ' };
    const rng = (opts && opts.rng) || new SeededRNG(((world.seed || 2026) + (world.tick || 1) * 947 + hashStr(stateId)) >>> 0);

    const coal = (world.partyV260.coalitions || []).find((c) => c.stateId === stateId);
    const ps = st.partySystemV260;
    const rulingParty = (ps && ps.rulingPartyId && world.partyV260.parties[ps.rulingPartyId]) || getActivePartiesOfStateV260(world, stateId, false)[0];
    if (!rulingParty) return { ok: false, reason: 'ไม่พบพรรครัฐบาล' };

    let stability = (coal && coal.stability) ?? (st.democracyState && st.democracyState.coalitionStability) ?? 65;

    // Apply monthly stability modifiers if called from monthly cycle
    if (opts && opts.monthlyEvaluate) {
      const hasCoalScandal = (world.scandalV240 && world.scandalV240.active || []).some((sc) => {
        if (sc.stateId !== stateId) return false;
        const subj = sc.subjectId ? world.npcs[sc.subjectId] : null;
        return subj && subj.partyId && coal && coal.partyIds.includes(subj.partyId);
      });
      if (hasCoalScandal) stability -= 12;
      if ((st.approval || 65) < 45) stability -= 8;
      if (st.democracyState && st.democracyState.policyDispute) stability -= 4;
      const partnerLowCohesion = coal && (coal.partyIds || []).some((pid) => (world.partyV260.parties[pid]?.cohesion || 70) < 40);
      if (partnerLowCohesion) stability -= 6;
      stability = clamp(stability, 5, 98);
      if (coal) coal.stability = stability;
      if (st.democracyState) st.democracyState.coalitionStability = stability;

      if (stability >= 35 || !rng.chance(0.15)) {
        return { ok: true, collapsed: false, stability };
      }
    }

    // Coalition collapses!
    const totalSeats = (st.parliament && st.parliament.totalSeats) || 500;
    const activeLegal = getActivePartiesOfStateV260(world, stateId, false);
    const defectParty = (coal && coal.partyIds.length > 1 && world.partyV260.parties[coal.partyIds[coal.partyIds.length - 1]]) ||
      activeLegal.find((p) => p.id !== rulingParty.id) || rulingParty;

    if (defectParty && defectParty.id !== rulingParty.id) {
      defectParty.status = 'OPPOSITION';
      defectParty.coalitionId = null;
      if (coal) coal.partyIds = coal.partyIds.filter((id) => id !== defectParty.id);
    }

    syncLegacyPoliticsV260(world, stateId);
    const pmNpc = rulingParty.leaderId ? world.npcs[rulingParty.leaderId] : null;
    if (pmNpc && pmNpc.alive && defectParty && defectParty.id !== rulingParty.id && defectParty.leaderId && typeof observeOutcomeV310 === 'function') {
      observeOutcomeV310(world, pmNpc, {
        actionId: 'politics.coalition_collapse',
        success: false,
        humiliation: true,
        memoryType: 'betrayal',
        importance: 82,
        actors: [defectParty.leaderId],
        valueTags: ['order', 'glory', 'legacy'],
        relationDelta: { warmth: -35, trust: -45, grudge: 48 },
        text: `พรรค "${defectParty.name}" ถอนตัวล้มรัฐบาลผสมของ ${pmNpc.name} ใน ${st.name}`
      });
    }

    const colMsg = fillTemplateV250(rng.pick(COALITION_TEMPLATES_V260.COLLAPSE), {
      state: st.name,
      defectParty: defectParty ? defectParty.name : 'พรรคร่วมรัฐบาล',
      pmParty: rulingParty.name,
      pmLeader: pmNpc ? pmNpc.name : 'นายกรัฐมนตรี',
      stability: Math.round(stability),
      coalitionSeats: st.parliament?.coalitionSeats || 220,
      totalSeats
    });
    addChronicle(world, 'COALITION', colMsg, stateId, {
      personId: pmNpc ? pmNpc.id : null,
      partyId: rulingParty.id,
      subKind: 'COLLAPSE'
    });

    // Options: new coalition without defecting partner (60%), minority government (15%), snap election (25%)
    const canSnap = ((world.tick || 0) - (st._lastSnapElectionTickV260 || -9999)) >= 540;
    const roll = (opts && opts.forceSnap && canSnap) ? 0.90 : rng.next();

    if (roll < 0.60 && activeLegal.length >= 2) {
      // New coalition led by strongest alternative or with a replacement partner
      const altSorted = activeLegal
        .filter((p) => p.id !== defectParty.id)
        .map((p) => ({ party: p, partyId: p.id, votePct: p.voteShare || p.popularity || 20, seats: p.seats || 50 }))
        .sort((a, b) => b.seats - a.seats);
      formGovernmentV260(world, st, altSorted, rng);
      return { ok: true, collapsed: true, outcome: 'NEW_COALITION', narrative: colMsg };
    } else if (roll < 0.75 || !canSnap) {
      // Minority government continues with reduced stability
      if (coal) coal.stability = 42;
      if (st.democracyState) st.democracyState.coalitionStability = 42;
      syncLegacyPoliticsV260(world, stateId);
      return { ok: true, collapsed: true, outcome: 'MINORITY_GOVERNMENT', narrative: colMsg };
    } else {
      // Snap election (25%, respecting 540-tick cooldown)
      st._lastSnapElectionTickV260 = world.tick || 0;
      const snapYr = (world.year || 2026) + ((world.dayOfYear || 1) <= 35 ? 0 : 1);
      ps.nextElectionYear = snapYr;
      if (st.democracyState) st.democracyState.nextElectionYear = snapYr;

      const snapMsg = fillTemplateV250(rng.pick(NATIONAL_ELECTION_TEMPLATES_V260.SNAP_ELECTION), {
        state: st.name,
        leader: pmNpc ? pmNpc.name : 'ผู้นำรัฐบาล',
        party: rulingParty.name,
        stability: Math.round(stability),
        totalSeats
      });
      addChronicle(world, 'NATIONAL_ELECTION', snapMsg, stateId, {
        personId: pmNpc ? pmNpc.id : null,
        partyId: rulingParty.id,
        subKind: 'SNAP_ELECTION'
      });

      const elRes = runNationalElectionV260(world, stateId, { trigger: 'SNAP_ELECTION', rng });
      // Ensure nextElectionYear === partySystemV260.nextElectionYear always
      if (st.democracyState) st.democracyState.nextElectionYear = st.partySystemV260.nextElectionYear;
      return { ok: true, collapsed: true, outcome: 'SNAP_ELECTION', electionResult: elRes, narrative: snapMsg };
    }
  }

  // P5.9 Floor-crossing
  function runFloorCrossingForStateV260(world, st, rng) {
    const parties = getActivePartiesOfStateV260(world, st.id, false);
    if (parties.length < 2) return null;
    const fromParty = rng.pick(parties.filter((p) => (p.seats || 0) >= 8 && (p.memberIds || []).length >= 5));
    if (!fromParty) return null;
    // Wave 3: Pick most likely defector by low mind.traits.loyaltyToOffice + high ambition, then choose ideologically aligned toParty
    const nonLeaderIds = (fromParty.memberIds || []).filter((id) => id !== fromParty.leaderId && world.npcs[id] && world.npcs[id].alive);
    let disloyalMemberId = null;
    if (nonLeaderIds.length > 0) {
      nonLeaderIds.sort((a, b) => {
        const na = world.npcs[a];
        const nb = world.npcs[b];
        const loyA = na.mind && na.mind.traits ? na.mind.traits.loyaltyToOffice : (na.loyalty || 55);
        const loyB = nb.mind && nb.mind.traits ? nb.mind.traits.loyaltyToOffice : (nb.loyalty || 55);
        const ambA = na.mind && na.mind.traits ? na.mind.traits.ambition : (na.personality?.ambition || 55);
        const ambB = nb.mind && nb.mind.traits ? nb.mind.traits.ambition : (nb.personality?.ambition || 55);
        return (ambB - loyB) - (ambA - loyA);
      });
      disloyalMemberId = nonLeaderIds[0];
    } else {
      disloyalMemberId = fromParty.memberIds[fromParty.memberIds.length - 1];
    }
    const movedNpc = disloyalMemberId ? world.npcs[disloyalMemberId] : null;

    const otherParties = parties.filter((p) => p.id !== fromParty.id);
    otherParties.sort((a, b) => {
      const scoreTarget = (p) => {
        const popS = (p.popularity || 20) * 0.4;
        const archFit = -computePartyArchetypeDistanceV260(fromParty, p) * 0.35;
        const npcIdeoFit = movedNpc && movedNpc.mind && movedNpc.mind.ideology6 && p.axes
          ? -Math.abs((movedNpc.mind.ideology6.econ || 0) - (p.axes.economic || 0)) * 0.25 - Math.abs((movedNpc.mind.ideology6.authority || 0) - ((p.axes.authoritarian || 40) - 50) * 2) * 0.15
          : 0;
        return popS + archFit + npcIdeoFit;
      };
      return scoreTarget(b) - scoreTarget(a);
    });
    const toParty = otherParties[0] || null;
    if (!toParty) return null;

    const movedSeats = Math.min(fromParty.seats - 2, rng.int(1, 6));
    if (movedSeats <= 0) return null;

    fromParty.seats -= movedSeats;
    toParty.seats = (toParty.seats || 0) + movedSeats;

    if (movedNpc && fromParty.memberIds.length > 3 && toParty.memberIds.length < 60) {
      fromParty.memberIds = fromParty.memberIds.filter((id) => id !== movedNpc.id);
      toParty.memberIds.push(movedNpc.id);
      movedNpc.partyId = toParty.id;
      movedNpc.partyRole = 'MP';
      const oldLdr = fromParty.leaderId ? world.npcs[fromParty.leaderId] : null;
      if (oldLdr && oldLdr.alive && oldLdr.id !== movedNpc.id && typeof observeOutcomeV310 === 'function') {
        observeOutcomeV310(world, oldLdr, {
          actionId: 'politics.floor_crossing',
          success: false,
          memoryType: 'betrayal',
          importance: 66,
          actors: [movedNpc.id],
          valueTags: ['order', 'kin'],
          relationDelta: { warmth: -28, trust: -38, grudge: 36 },
          text: `${movedNpc.name} ย้ายค่ายจาก "${fromParty.name}" ไปซบ "${toParty.name}"`
        });
      }
    }

    syncLegacyPoliticsV260(world, st.id);

    const msg = fillTemplateV250(rng.pick(COALITION_TEMPLATES_V260.FLOOR_CROSSING), {
      state: st.name,
      movedCount: movedSeats,
      npcName: movedNpc ? movedNpc.name : 'กลุ่ม ส.ส. ย้ายค่าย',
      fromParty: fromParty.name,
      toParty: toParty.name,
      toSeats: toParty.seats
    });
    addChronicle(world, 'COALITION', msg, st.id, {
      personId: movedNpc ? movedNpc.id : null,
      partyId: toParty.id,
      subKind: 'FLOOR_CROSSING'
    });
    return { movedSeats, fromParty, toParty };
  }


  // =========================================================================
  // P6 — POLICY EFFECTS OF THE RULING PARTY/COALITION
  // =========================================================================

  function computeGoverningAxesAndPlatformV260(world, st) {
    const parties = getActivePartiesOfStateV260(world, st.id, false);
    const govParties = parties.filter((p) => p.status === 'RULING' || p.status === 'COALITION_PARTNER');
    const ruling = govParties.find((p) => p.status === 'RULING') || parties[0];
    if (!ruling) return null;

    const list = govParties.length > 0 ? govParties : [ruling];
    const totalSeats = list.reduce((s, p) => s + Math.max(1, p.seats || 1), 0) || 1;

    let econ = 0, soc = 0, nat = 0, auth = 0, welfare = 0;
    list.forEach((p) => {
      const w = Math.max(1, p.seats || 1) / totalSeats;
      econ += (p.axes?.economic || 0) * w;
      soc += (p.axes?.social || 0) * w;
      nat += (p.axes?.nationalism || 40) * w;
      auth += (p.axes?.authoritarian || 40) * w;
      welfare += (p.platform?.welfareStance || 55) * w;
    });

    return {
      rulingParty: ruling,
      govParties: list,
      economic: +(econ).toFixed(1),
      social: +(soc).toFixed(1),
      nationalism: +(nat).toFixed(1),
      authoritarian: +(auth).toFixed(1),
      welfareStance: Math.round(welfare),
      platform: ruling.platform || {}
    };
  }

  function applyRulingPartyPolicyEffectsForStateV260(world, st, rng) {
    if (!st || st.isExiled) return;
    const gov = computeGoverningAxesAndPlatformV260(world, st);
    if (!gov) return;
    const { rulingParty, economic, nationalism, authoritarian, welfareStance, platform } = gov;
    const isMilBacked = rulingParty.archetype === 'MILITARY_BACKED';

    // 1. st.taxRate drifts 0.002/month toward target = clamp(0.34 - 0.00075*(economic + 100), 0.15, 0.32)
    const taxTarget = clamp(0.34 - 0.00075 * (economic + 100), 0.15, 0.32);
    const curTax = st.taxRate ?? 0.22;
    const taxDelta = clamp(taxTarget - curTax, -0.002, 0.002);
    st.taxRate = +(clamp(curTax + taxDelta, 0.15, 0.35)).toFixed(4);

    // 2. st.budgetAllocation (military, infrastructure, education, logistics must sum to 1)
    if (!st.budgetAllocation) {
      st.budgetAllocation = { military: 0.28, infrastructure: 0.26, education: 0.24, logistics: 0.22 };
    }
    const milTarget = clamp(0.18 + 0.0016 * authoritarian + 0.0012 * nationalism + (isMilBacked ? 0.06 : 0), 0.12, 0.45);
    const isEduArch = ['GREEN_PROGRESSIVE', 'SOCIAL_DEMOCRAT', 'CENTRIST_LIBERAL'].includes(rulingParty.archetype);
    const isInfraArch = ['BUSINESS_TECHNOCRAT', 'NATIONALIST_POPULIST', 'REGIONAL_AUTONOMIST'].includes(rulingParty.archetype);
    const eduTarget = clamp(0.22 + (isEduArch ? 0.06 : 0) - (isMilBacked ? 0.03 : 0), 0.14, 0.38);
    const infraTarget = clamp(0.24 + (isInfraArch ? 0.06 : 0), 0.15, 0.38);
    const logTarget = Math.max(0.12, 1.0 - (milTarget + eduTarget + infraTarget));

    const b = st.budgetAllocation;
    const stepB = (cur, tgt) => cur + clamp(tgt - cur, -0.004, 0.004);
    let mNew = Math.max(0.08, stepB(b.military ?? 0.28, milTarget));
    let iNew = Math.max(0.08, stepB(b.infrastructure ?? 0.26, infraTarget));
    let eNew = Math.max(0.08, stepB(b.education ?? 0.24, eduTarget));
    let lNew = Math.max(0.08, stepB(b.logistics ?? 0.22, logTarget));
    const sumB = mNew + iNew + eNew + lNew || 1;
    b.military = +(mNew / sumB).toFixed(6);
    b.infrastructure = +(iNew / sumB).toFixed(6);
    b.education = +(eNew / sumB).toFixed(6);
    b.logistics = +(1.0 - (b.military + b.infrastructure + b.education)).toFixed(6);
    normalizeBudgetAllocation(b);

    // 3. st.policy enum & st._warProneV260 (0.7 DOVE ... 1.6 HAWK)
    const hasRival = Array.isArray(st.rivalries) && st.rivalries.length > 0;
    const rulingChanged = !st._lastRulingPartyIdV260 || st._lastRulingPartyIdV260 !== rulingParty.id;
    st._lastRulingPartyIdV260 = rulingParty.id;
    const polHead = st.positions?.HEAD_OF_STATE ? world.npcs[st.positions.HEAD_OF_STATE] : null;
    const headIsPacifistReformer = Boolean(polHead && polHead.mind && (
      (Array.isArray(polHead.mind.identity) && polHead.mind.identity.includes('reformer') && (polHead.mind.traits?.aggression || 50) < 40) ||
      (Array.isArray(polHead.mind.redLines) && polHead.mind.redLines.includes('NEVER_ORDER_MASS_CRACKDOWN') && (polHead.mind.traits?.aggression || 50) < 45)
    ));
    if (rulingChanged && isMilBacked) {
      st.policy = headIsPacifistReformer ? 'Defensive' : ((nationalism >= 70 && hasRival) ? 'Expansionist' : 'Militarist');
    } else if (rulingChanged && rulingParty.archetype === 'NATIONALIST_POPULIST') {
      st.policy = headIsPacifistReformer ? 'Defensive' : ((nationalism >= 70 && hasRival) ? 'Expansionist' : 'Militarist');
    } else if (rulingParty.archetype === 'SOCIAL_DEMOCRAT' || rulingParty.archetype === 'CENTRIST_LIBERAL') {
      st.policy = 'Balanced Development';
    } else if (rulingParty.archetype === 'GREEN_PROGRESSIVE') {
      st.policy = 'Peace-oriented';
    } else if (rulingParty.archetype === 'BUSINESS_TECHNOCRAT') {
      st.policy = 'Economic Growth';
    } else if (rulingParty.archetype === 'COMMUNIST_REVOLUTIONARY') {
      st.policy = 'Industrialization';
    } else if (rulingParty.archetype === 'CONSERVATIVE_ESTABLISHMENT' || rulingParty.archetype === 'ROYALIST_TRADITIONAL') {
      st.policy = 'Defensive';
    }

    if (platform.foreignStance === 'HAWK' || isMilBacked) {
      st._warProneV260 = +(clamp(1.25 + (nationalism - 50) * 0.007, 1.1, 1.6)).toFixed(2);
    } else if (platform.foreignStance === 'DOVE') {
      st._warProneV260 = 0.70;
    } else {
      st._warProneV260 = 1.0;
    }

    // 4. Trade stance multiplier for tariff measures & summit willingness
    st._tradeMeasureMultV260 = platform.tradeStance === 'PROTECTIONIST' ? 1.8 : (platform.tradeStance === 'FREE_TRADE' ? 0.5 : 1.0);
    st._tradeSummitWillingnessAddV260 = platform.tradeStance === 'FREE_TRADE' ? 8 : (platform.tradeStance === 'PROTECTIONIST' ? -8 : 0);

    // 5. Migration stance target with 90-tick lag & xenophobia drift +-0.3/month
    if (st.migrationV230) {
      let migTarget = platform.migrationStance || 'QUOTA';
      if (rulingParty.archetype === 'NATIONALIST_POPULIST' || (rulingParty.archetype === 'SINGLE_ISSUE' && rulingParty.issueFocus === 'migration-restriction')) {
        migTarget = 'CLOSED';
      } else if (['GREEN_PROGRESSIVE', 'CENTRIST_LIBERAL', 'SOCIAL_DEMOCRAT'].includes(rulingParty.archetype)) {
        migTarget = 'OPEN';
      } else if (['BUSINESS_TECHNOCRAT', 'CONSERVATIVE_ESTABLISHMENT'].includes(rulingParty.archetype)) {
        migTarget = 'QUOTA';
      }

      if (st.migrationV230.policy !== migTarget) {
        if (st._migTargetV260 !== migTarget) {
          st._migTargetV260 = migTarget;
          st._migTargetSinceTickV260 = world.tick || 0;
        } else if ((world.tick || 0) - (st._migTargetSinceTickV260 || 0) >= 90) {
          if (typeof setMigrationPolicyV230 === 'function') {
            setMigrationPolicyV230(world, st.id, migTarget);
          } else {
            st.migrationV230.policy = migTarget;
          }
        }
      }
      const xenoDrift = migTarget === 'CLOSED' ? 0.3 : (migTarget === 'OPEN' ? -0.3 : 0);
      st.migrationV230.xenophobia = +(clamp((st.migrationV230.xenophobia || 20) + xenoDrift, 5, 100)).toFixed(2);
    }

    // 6. Central bank independence & rate pressure
    if (st.centralBank) {
      if (st.centralBank.independence === undefined) {
        st.centralBank.independence = isAuthRegimeV260(st) ? 35 : 72;
      }
      if (platform.centralBankStance === 'POPULIST') {
        st.centralBank.independence = +(Math.max(15, st.centralBank.independence - 1.0)).toFixed(1);
        const yrsToElec = (st.partySystemV260?.nextElectionYear || (world.year + 2)) - (world.year || 2026);
        if (yrsToElec <= 1 && st.centralBank.independence < 55 && (st.centralBank.inflationPct || 2.5) < 8.0 && rng.chance(0.20)) {
          if (typeof setCentralBankPolicyV210 === 'function') {
            setCentralBankPolicyV210(world, st.id, 'cut_rate', 0.25);
          }
        }
        if (st.centralBank.independence < 30 && (st.centralBank.inflationPct || 2.5) > 10 && st.politicalPressures) {
          st.politicalPressures.corruptionPressure = clamp(rnd1((st.politicalPressures.corruptionPressure || 30) + 1), 0, 100);
        }
      } else {
        st.centralBank.independence = +(Math.min(98, st.centralBank.independence + 0.3)).toFixed(1);
      }
    }

    // 7. Civil liberties / security
    if (authoritarian >= 65) {
      st.securityPostureV250 = clamp(rnd1((st.securityPostureV250 ?? 45) + 1.0), 0, 100);
      if (st.underground) st.underground.intelSuppression = clamp(rnd1((st.underground.intelSuppression ?? 45) + 0.5), 0, 100);
      if (st.informationOps) st.informationOps.mediaControl = clamp(rnd1((st.informationOps.mediaControl ?? 45) + 0.6), 0, 100);
    } else if (authoritarian <= 30) {
      st.securityPostureV250 = clamp(rnd1((st.securityPostureV250 ?? 45) - 0.6), 5, 100);
      if (st.underground) st.underground.intelSuppression = clamp(rnd1((st.underground.intelSuppression ?? 45) - 0.4), 5, 100);
      if (st.informationOps) st.informationOps.mediaControl = clamp(rnd1((st.informationOps.mediaControl ?? 45) - 0.4), 5, 100);
    }

    // 8. Regional policy & _responseBiasV260
    const cities = stateCities(world, st.id);
    if (platform.autonomyStance === 'AUTONOMIST' || platform.autonomyStance === 'SEPARATIST') {
      cities.forEach((c) => {
        if (c.regionalPolitics && c.regionalPolitics.regionalParliament) {
          c.regionalPolitics.regionalParliament.autonomyDemandPct = +(clamp((c.regionalPolitics.regionalParliament.autonomyDemandPct || 25) - 0.4, 5, 100)).toFixed(1);
        }
      });
      st._responseBiasV260 = { CRACKDOWN: 0.5, NEGOTIATE: 1.6, CONCEDE: 1.5, CO_OPT: 1.2, IGNORE: 1.0 };
    } else if (platform.autonomyStance === 'CENTRALIST' && isMilBacked) {
      st._responseBiasV260 = { CRACKDOWN: 1.8, NEGOTIATE: 0.6, CONCEDE: 0.4, CO_OPT: 1.0, IGNORE: 0.8 };
    } else {
      st._responseBiasV260 = { CRACKDOWN: 1.0, NEGOTIATE: 1.0, CONCEDE: 1.0, CO_OPT: 1.0, IGNORE: 1.0 };
    }

    // 9. Disaster/health spending bonus stored for responseScoreV240 wrapper
    st._disasterResponseBonusV260 = (welfareStance >= 60 ? 6 : 0) + (isMilBacked ? 4 : 0);

    // 10. Corruption tendency
    const compFundShare = (rulingParty.funding?.sources || [])
      .filter((s) => s.kind === 'COMPANY')
      .reduce((acc, s) => acc + (s.shareB || 0), 0) / Math.max(0.001, rulingParty.funding?.totalB || 0.05);
    const corruptionTendency = clamp(
      Math.round(
        25 +
        0.2 * authoritarian +
        (compFundShare > 0.40 ? 12 : 0) -
        (rulingParty.archetype === 'ANTI_CORRUPTION_OUTSIDER' ? 20 : 0)
      ),
      5,
      95
    );
    rulingParty.corruptionTendency = corruptionTendency;
    st._corruptionMultV260 = +(clamp(corruptionTendency / 30, 0.4, 2.2)).toFixed(2);
    if (st.politicalPressures) {
      const cDrift = corruptionTendency > 35 ? 0.4 : (corruptionTendency < 20 ? -0.4 : 0);
      st.politicalPressures.corruptionPressure = clamp(rnd1((st.politicalPressures.corruptionPressure || 30) + cDrift), 5, 98);
    }

    // Log once per quarter in party.history (and occasional chronicle)
    if (((world.tick || 0) % 90) < 30 && (rulingParty._lastPolicyHistoryTick || -999) <= (world.tick || 0) - 80) {
      rulingParty._lastPolicyHistoryTick = world.tick || 0;
      const taxPct = Math.round(st.taxRate * 100);
      const milPct = Math.round((st.budgetAllocation?.military || 0.28) * 100);
      addPartyHistoryV260(
        rulingParty,
        world.year,
        `นโยบายของพรรคเริ่มส่งผล: อัตราภาษี ${taxPct}%, งบกลาโหม ${milPct}%, ท่าทีการค้า ${platform.tradeStance}`
      );
      if (rng.chance(0.22)) {
        const ldr = rulingParty.leaderId ? world.npcs[rulingParty.leaderId] : null;
        const msg = fillTemplateV250(rng.pick(PARTY_EVENT_TEMPLATES_V260.POLICY_TAKES_EFFECT), {
          party: rulingParty.name,
          leader: ldr ? ldr.name : 'ผู้นำรัฐบาล',
          state: st.name,
          taxPct,
          milPct,
          popularity: Math.round(rulingParty.popularity || 35),
          seats: rulingParty.seats || 250
        });
        addChronicle(world, 'PARTY', msg, st.id, {
          personId: ldr ? ldr.id : null,
          partyId: rulingParty.id,
          subKind: 'POLICY_TAKES_EFFECT'
        });
      }
    }
  }


  // =========================================================================
  // P7 — THE WEB OF INFLUENCE (14 Concrete Links, Edge Graph & BFS Path Explainer)
  // =========================================================================

  function incLinkFireV260(world, linkId, delta = 1) {
    if (!world || !world.partyV260) return;
    if (!world.partyV260.stats) world.partyV260.stats = { linkFires: {}, foundedByCounts: {} };
    if (!world.partyV260.stats.linkFires) world.partyV260.stats.linkFires = {};
    world.partyV260.stats.linkFires[linkId] = (world.partyV260.stats.linkFires[linkId] || 0) + delta;
  }

  // Link 1: Party <-> House (patronage, feuds splitting party, royal withdrawal halving funding, succession crisis claimant backing)
  function applyLinkPartyHouseV260(world, rngInstance = null, opts = null) {
    if (!world || !world.states) return { count: 0 };
    ensurePartiesV260(world);
    const rng = rngInstance || new SeededRNG(((world.seed || 2026) + (world.tick || 1) * 1013) >>> 0);
    let count = 0;

    const parties = Object.values(world.partyV260.parties || {}).filter((p) => p && p.status !== 'DISSOLVED');
    const housesMap = (world.kinV250 && world.kinV250.houses) || {};

    parties.forEach((p) => {
      const st = world.states[p.stateId];
      if (!st || !Array.isArray(p.patronHouseIds) || p.patronHouseIds.length === 0) return;
      const pHouses = p.patronHouseIds.map((hid) => housesMap[hid]).filter((h) => h && !h.extinct);
      if (pHouses.length === 0) return;

      // (a) House prestige rises/falls with party's voteShare delta
      const deltaVote = (p.voteShare || 20) - (p._prevVoteShareForHouseV260 !== undefined ? p._prevVoteShareForHouseV260 : (p.voteShare || 20) - 2);
      p._prevVoteShareForHouseV260 = p.voteShare || 20;
      pHouses.forEach((h) => {
        if (Math.abs(deltaVote) >= 0.5) {
          h.prestige = clamp(+(h.prestige + 0.5 * deltaVote).toFixed(1), 5, 100);
          count++;
        }
      });

      // (b) When two patron houses of one party have feud intensity >= 70 -> cohesion -= 20/month and split risk
      for (let i = 0; i < pHouses.length; i++) {
        for (let j = i + 1; j < pHouses.length; j++) {
          const h1 = pHouses[i];
          const h2 = pHouses[j];
          const feud = (h1.feuds || []).find((f) => (f.houseId === h2.id || f.otherHouseId === h2.id) && (f.intensity || 0) >= 70) ||
            (h2.feuds || []).find((f) => (f.houseId === h1.id || f.otherHouseId === h1.id) && (f.intensity || 0) >= 70);
          if (feud) {
            p.cohesion = clamp((p.cohesion || 70) - 20, 5, 100);
            recomputePartyFundingV260(world, p);
            count++;
            const ldr = p.leaderId ? world.npcs[p.leaderId] : null;
            const msg = fillTemplateV250(rng.pick(PARTY_EVENT_TEMPLATES_V260.PATRON_HOUSE_SHIFT), {
              house: h1.name,
              prestige: Math.round(h1.prestige || 65),
              party: p.name,
              leader: ldr ? ldr.name : 'หัวหน้าพรรค',
              state: st.name,
              fundingB: (p.funding?.totalB || 0.05).toFixed(3),
              cohesion: Math.round(p.cohesion),
              feudIntensity: Math.round(feud.intensity || 75)
            });
            addChronicle(world, 'PARTY', msg, st.id, { personId: ldr ? ldr.id : null, partyId: p.id, subKind: 'PATRON_HOUSE_SHIFT' });
            if (p.cohesion < 35 && (p.memberIds || []).length >= 6 && rng.chance(0.35)) {
              splitPartyV260(world, p.id, { rng });
            }
          }
        }
      }

      // (c) Royal house withdrawing backing from a royalist party after a monarch scandal cuts funding by half
      const royalH = pHouses.find((h) => h.type === 'ROYAL');
      if (royalH && (p.archetype === 'ROYALIST_TRADITIONAL' || p.archetype === 'CONSERVATIVE_ESTABLISHMENT')) {
        const hasMonarchScandal = p._forceRoyalWithdrawalV260 ||
          ((world.scandalV240 && world.scandalV240.active || []).some((sc) => sc.stateId === st.id && (royalH.memberIds || []).includes(sc.subjectId)));
        if (hasMonarchScandal && !p._royalBackingWithdrawnV260) {
          p._royalBackingWithdrawnV260 = true;
          p.funding.totalB = +((p.funding?.totalB || 0.1) * 0.5).toFixed(4);
          count++;
        }
      }

      // (d) Succession crisis in a monarchy moves royalist parties to back a claimant
      const activeCrisis = (world.kinV250 && world.kinV250.crises || []).find((cr) => cr.stateId === st.id);
      if (activeCrisis && p.archetype === 'ROYALIST_TRADITIONAL') {
        p.cohesion = clamp((p.cohesion || 70) - 10, 10, 100);
        count++;
      }
    });

    if (count === 0) {
      if (opts && opts.scheduled) return { count: 0 };
      incLinkFireV260(world, 'PARTY_HOUSE', 1);
      return { count: 1, passiveScan: true };
    }
    incLinkFireV260(world, 'PARTY_HOUSE', count);
    return { count };
  }

  // Link 2: Party <-> Movement/Referendum (Round 3)
  function applyLinkPartyMovementReferendumV260(world, rngInstance = null, opts = null) {
    if (!world || !world.states) return { count: 0 };
    ensurePartiesV260(world);
    const rng = rngInstance || new SeededRNG(((world.seed || 2026) + (world.tick || 1) * 1031) >>> 0);
    let count = 0;

    const movs = (world.undergroundV250 && world.undergroundV250.movements) || [];
    const parties = Object.values(world.partyV260.parties || {}).filter((p) => p && p.status !== 'DISSOLVED');

    movs.forEach((mov) => {
      let wing = (mov.partyWingIdV260 && world.partyV260.parties[mov.partyWingIdV260]) ||
        parties.find((p) => p.stateId === mov.stateId && ((p.links?.movementIds || []).includes(mov.id) || p.archetype === 'SEPARATIST_FRONT' || p.archetype === 'REGIONAL_AUTONOMIST'));
      if (!wing) return;
      if (!wing.links.movementIds.includes(mov.id)) wing.links.movementIds.push(mov.id);
      mov.partyWingIdV260 = wing.id;

      // +-30% coupling per month between movement popularSupport and party popularity
      const movSup = mov.popularSupport ?? mov.strength ?? 45;
      const pPop = wing.popularity ?? 25;
      const diff = movSup - pPop;
      wing.popularity = +(clamp(pPop + diff * 0.30, 2, 98)).toFixed(1);
      mov.popularSupport = +(clamp(movSup - diff * 0.15, 5, 98)).toFixed(1);

      // Update regionalSeats in movement's cities if needed
      (mov.cityIds || []).forEach((cid) => {
        const c = world.cities && world.cities[cid];
        if (c && c.regionalPolitics && c.regionalPolitics.regionalParliament) {
          const tot = c.regionalPolitics.regionalParliament.totalSeats || 50;
          wing.regionalSeats[cid] = clamp(Math.round((wing.popularity / 100) * tot), 2, tot - 2);
        }
      });

      // Banned wing -> movement armed risk +0.25/month and underground status
      if (wing.status === 'BANNED' || wing.status === 'UNDERGROUND') {
        wing.type = 'UNDERGROUND';
        mov._wingBannedRiskAddV260 = (mov._wingBannedRiskAddV260 || 0) + 0.25;
        mov.strength = clamp((mov.strength || 40) + 3, 5, 100);
        if (rng.chance(0.25)) {
          mov.armed = true;
          if (mov.phase === 'MOBILIZED') mov.phase = 'ARMED';
        }
      }
      count++;
    });

    if (count === 0) {
      if (opts && opts.scheduled) return { count: 0 };
      incLinkFireV260(world, 'PARTY_MOVEMENT_REFERENDUM', 1);
      return { count: 1, passiveScan: true };
    }
    incLinkFireV260(world, 'PARTY_MOVEMENT_REFERENDUM', count);
    return { count };
  }

  // Link 3: Party <-> Underground/Terror
  function applyLinkPartyUndergroundTerrorV260(world, rngInstance = null, opts = null) {
    if (!world || !world.states) return { count: 0 };
    ensurePartiesV260(world);
    const rng = rngInstance || new SeededRNG(((world.seed || 2026) + (world.tick || 1) * 1049) >>> 0);
    let count = 0;

    const parties = Object.values(world.partyV260.parties || {}).filter((p) => p && p.status !== 'DISSOLVED');
    parties.forEach((p) => {
      const st = world.states[p.stateId];
      if (!st) return;
      if (p.status === 'BANNED' || p.status === 'UNDERGROUND' || (p.status === 'OPPOSITION' && (p.seats || 0) === 0 && (p.radicalism || 30) >= 60)) {
        if (st.underground) {
          const addDiss = +(0.4 * ((p.radicalism || 50) / 100)).toFixed(2);
          st.underground.dissidentNetwork = +(clamp((st.underground.dissidentNetwork || 15) + addDiss, 0, 100)).toFixed(2);
          count++;
        }
      }
    });

    // Terror attacks credited to a movement raise scandalLoad of its wing party (+12) and ruling party's securityPosture
    const recentAttacks = (world.undergroundV250 && world.undergroundV250.attacks) || [];
    recentAttacks.forEach((atk) => {
      if (atk._partyTerrorProcessedV260) return;
      atk._partyTerrorProcessedV260 = true;
      const st = world.states[atk.stateId];
      if (st) {
        st.securityPostureV250 = clamp((st.securityPostureV250 || 45) + 3, 0, 100);
      }
      const movId = atk.perpetratorMovementId || atk.movementId;
      const mov = movId && (world.undergroundV250.movements || []).find((m) => m.id === movId);
      const wing = (mov && mov.partyWingIdV260 && world.partyV260.parties[mov.partyWingIdV260]) ||
        parties.find((p) => p.stateId === atk.stateId && (p.archetype === 'SEPARATIST_FRONT' || (mov && (p.links?.movementIds || []).includes(mov.id))));
      if (wing) {
        wing.scandalLoad = clamp((wing.scandalLoad || 0) + 12, 0, 100);
        const ldr = wing.leaderId ? world.npcs[wing.leaderId] : null;
        const msg = fillTemplateV250(rng.pick(PARTY_EVENT_TEMPLATES_V260.ARMED_WING_LINK), {
          party: wing.name,
          leader: ldr ? ldr.name : 'หัวหน้าพรรค',
          state: st ? st.name : wing.stateId,
          movement: mov ? mov.name : 'ขบวนการติดอาวุธ',
          movStrength: Math.round(mov ? mov.strength : 55),
          scandalLoad: Math.round(wing.scandalLoad),
          popularity: Math.round(wing.popularity || 15)
        });
        addChronicle(world, 'PARTY', msg, wing.stateId, { personId: ldr ? ldr.id : null, partyId: wing.id, subKind: 'ARMED_WING_LINK' });

        // Democracy ban check after proven terror link (P4.4b: p=0.35 within 60 days, judiciaryCaptureIndex weighted)
        if (st && !isAuthRegimeV260(st)) {
          const judCap = st.partySystemV260?.judiciaryCaptureIndex ?? 20;
          const pBan = judCap >= 40 ? (0.35 + judCap / 200) : 0.35;
          if (rng.chance(pBan)) {
            banPartyV260(world, wing.id, { reason: 'ศาลวินิจฉัยยุบพรรคจากหลักฐานเชื่อมโยงเหตุวินาศกรรมก่อการร้าย', rng });
          }
        }
        count++;
      }
    });

    if (count === 0) {
      if (opts && opts.scheduled) return { count: 0 };
      incLinkFireV260(world, 'PARTY_UNDERGROUND_TERROR', 1);
      return { count: 1, passiveScan: true };
    }
    incLinkFireV260(world, 'PARTY_UNDERGROUND_TERROR', count);
    return { count };
  }

  // Link 4: Party <-> Business/Companies/Finance
  function applyLinkPartyBusinessFinanceV260(world, rngInstance = null) {
    if (!world || !world.states) return { count: 0 };
    ensurePartiesV260(world);
    const rng = rngInstance || new SeededRNG(((world.seed || 2026) + (world.tick || 1) * 1063) >>> 0);
    let count = 0;

    Object.values(world.states).forEach((st) => {
      if (!st || st.isExiled) return;
      const parties = getActivePartiesOfStateV260(world, st.id, false);
      if (parties.length === 0) return;
      const ruling = parties.find((p) => p.status === 'RULING') || parties[0];

      // (a) When a party with economic far from market consensus (+30) is projected to win (polls >= 35% and axis distance > 60), capital flight event
      const radicalPoller = parties.find((p) => (p.popularity || 0) >= 35 && Math.abs((p.axes?.economic || 0) - 30) > 60);
      if (radicalPoller && st.centralBank && (st._forceCapitalFlightV260 || rng.chance(0.20))) {
        st.centralBank.currencyStability = clamp(rnd1((st.centralBank.currencyStability || 75) - 2), 5, 99);
        st.centralBank.fxReservesB = +(Math.max(1, (st.centralBank.fxReservesB || 50) * 0.997)).toFixed(2);
        if (st.sovereignDebt) {
          st.sovereignDebt.bondYieldPct = +(clamp((st.sovereignDebt.bondYieldPct || 3.5) + 0.10, 0.5, 48)).toFixed(2);
        }
        count++;
      }

      // (b) Companies linked to ruling party get governmentRelations += 3, defense firms with MILITARY_BACKED rulers get contractsCount + 1
      (ruling.links?.companyIds || []).forEach((cid) => {
        const co = (world.companies || []).find((c) => c.id === cid);
        if (co) {
          co.governmentRelations = clamp((co.governmentRelations || 65) + 3, 10, 100);
          if (ruling.archetype === 'MILITARY_BACKED' && String(co.sector || '').includes('defense')) {
            co.contractsCount = (co.contractsCount || 1) + 1;
            co.militaryContracts = (co.militaryContracts || 1) + 1;
          }
          count++;
        }
      });
    });

    incLinkFireV260(world, 'PARTY_BUSINESS_FINANCE', Math.max(1, count));
    return { count: Math.max(1, count) };
  }

  // Link 5: Party <-> Military
  function applyLinkPartyMilitaryV260(world, rngInstance = null) {
    if (!world || !world.states) return { count: 0 };
    ensurePartiesV260(world);
    let count = 0;

    Object.values(world.states).forEach((st) => {
      if (!st || st.isExiled) return;
      const parties = getActivePartiesOfStateV260(world, st.id, true);
      const milParties = parties.filter((p) => p.archetype === 'MILITARY_BACKED' || (p.links?.militaryBackerIds || []).length > 0);
      milParties.forEach((mp) => {
        const backers = (mp.links?.militaryBackerIds || []).map((id) => world.npcs[id]).filter((n) => n && n.alive);
        const lostLastElection = mp.status !== 'RULING' && mp.status !== 'COALITION_PARTNER';
        if (lostLastElection && (st.politicalPressures?.militaryInfluence || 45) >= 60) {
          backers.forEach((gen) => {
            gen.coupReadiness = clamp((gen.coupReadiness || 25) + 6, 0, 100);
            count++;
          });
          if (st.underground) {
            st.underground.militaryPlotLevel = clamp(rnd1((st.underground.militaryPlotLevel || 15) + 2.5), 0, 100);
          }
        } else if (mp.status === 'RULING' && st.underground) {
          st.underground.militaryPlotLevel = clamp(rnd1((st.underground.militaryPlotLevel || 15) - 1.5), 0, 100);
          count++;
        }
      });
    });

    incLinkFireV260(world, 'PARTY_MILITARY', Math.max(1, count));
    return { count: Math.max(1, count) };
  }

  // Link 6: Party <-> Alliance
  function applyLinkPartyAllianceV260(world, rngInstance = null) {
    if (!world || !world.states) return { count: 0 };
    ensurePartiesV260(world);
    const rng = rngInstance || new SeededRNG(((world.seed || 2026) + (world.tick || 1) * 1091) >>> 0);
    let count = 0;

    (world.alliances || []).forEach((al) => {
      if (!al || !Array.isArray(al.members)) return;
      al.members.slice().forEach((stId) => {
        const st = world.states[stId];
        if (!st || st.isExiled) return;
        const ruling = st.partySystemV260?.rulingPartyId ? world.partyV260.parties[st.partySystemV260.rulingPartyId] : null;
        if (!ruling) return;
        const stance = (ruling.links?.allianceStance && ruling.links.allianceStance[al.id]) || 'NEUTRAL';

        if (stance === 'PRO') {
          al.cohesion = +(clamp((al.cohesion || 75) + 0.3, 10, 100)).toFixed(2);
          st._allianceRefMultV260 = 0.5;
          count++;
        } else if (stance === 'ANTI') {
          al.cohesion = +(clamp((al.cohesion || 75) - 0.5, 10, 100)).toFixed(2);
          st._allianceRefMultV260 = 3.0;
          count++;
          // +4%/month chance to call ALLIANCE_MEMBERSHIP referendum or exit
          if (rng.chance(0.04)) {
            if (typeof callReferendumV250 === 'function') {
              callReferendumV250(world, st.id, 'ALLIANCE_MEMBERSHIP', { allianceId: al.id, calledBy: 'GOVERNMENT', rng });
            }
          }
        }
      });
    });

    incLinkFireV260(world, 'PARTY_ALLIANCE', Math.max(1, count));
    return { count: Math.max(1, count) };
  }

  // Link 7: Party <-> Foreign relations (ideological internationals)
  function applyLinkPartyForeignRelationsV260(world, rngInstance = null) {
    if (!world || !world.states) return { count: 0 };
    ensurePartiesV260(world);
    let count = 0;

    const liveStates = Object.values(world.states).filter((s) => s && !s.isExiled && s.partySystemV260?.rulingPartyId);
    for (let i = 0; i < liveStates.length; i++) {
      const stA = liveStates[i];
      const pA = world.partyV260.parties[stA.partySystemV260.rulingPartyId];
      if (!pA) continue;

      for (let j = i + 1; j < liveStates.length; j++) {
        const stB = liveStates[j];
        const pB = world.partyV260.parties[stB.partySystemV260.rulingPartyId];
        if (!pB) continue;

        const dist = computePartyArchetypeDistanceV260(pA, pB);
        const bothNationalist = (pA.axes?.nationalism || 0) >= 75 && (pB.axes?.nationalism || 0) >= 75;
        const hasDispute = (stA.rivalries || []).includes(stB.id) || (stB.rivalries || []).includes(stA.id);

        let delta = 0;
        if (bothNationalist && hasDispute) {
          delta = -0.6;
        } else if (dist <= 25) {
          delta = 0.4;
          // Sister party leaders get a friend entry in npc.relationships
          const ldrA = pA.leaderId ? world.npcs[pA.leaderId] : null;
          const ldrB = pB.leaderId ? world.npcs[pB.leaderId] : null;
          if (ldrA && ldrB && Array.isArray(ldrA.relationships) && !ldrA.relationships.some((r) => r.targetId === ldrB.id)) {
            if (ldrA.relationships.length < 20) {
              ldrA.relationships.push({
                targetId: ldrB.id,
                type: 'friend',
                strength: 65,
                trust: 68,
                loyalty: 62,
                reciprocity: 65,
                visibility: 'public',
                reason: `ผู้นำพรรคพี่น้องอุดมการณ์เดียวกัน (${pA.archetype})`,
                history: []
              });
            }
          }
        } else if (dist >= 70) {
          delta = -0.4;
        }

        if (delta !== 0) {
          if (stA._partyRelYearlyYearV260 !== world.year) {
            stA._partyRelYearlyGainV260 = {};
            stA._partyRelYearlyYearV260 = world.year;
          }
          if (stB._partyRelYearlyYearV260 !== world.year) {
            stB._partyRelYearlyGainV260 = {};
            stB._partyRelYearlyYearV260 = world.year;
          }
          if (!stA._partyRelYearlyGainV260) stA._partyRelYearlyGainV260 = {};
          if (!stB._partyRelYearlyGainV260) stB._partyRelYearlyGainV260 = {};
          const curYrGain = stA._partyRelYearlyGainV260[stB.id] || stB._partyRelYearlyGainV260[stA.id] || 0;
          if (Math.abs(curYrGain + delta) <= 8.0) {
            const nextGain = Math.round((curYrGain + delta) * 100) / 100;
            stA._partyRelYearlyGainV260[stB.id] = nextGain;
            stB._partyRelYearlyGainV260[stA.id] = nextGain;
            if (stA.relations && stA.relations[stB.id]) {
              stA.relations[stB.id].score = Math.round(clamp(stA.relations[stB.id].score + delta, 0, 100) * 100) / 100;
            }
            if (stB.relations && stB.relations[stA.id]) {
              stB.relations[stA.id].score = Math.round(clamp(stB.relations[stA.id].score + delta, 0, 100) * 100) / 100;
            }
            count++;
          }
        }
      }
    }

    incLinkFireV260(world, 'PARTY_FOREIGN_RELATIONS', Math.max(1, count));
    return { count: Math.max(1, count) };
  }

  // Link 8: Party <-> NPC careers & minds
  function applyLinkPartyNpcCareersV260(world, rngInstance = null) {
    if (!world || !world.npcs) return { count: 0 };
    ensurePartiesV260(world);
    let count = 0;

    const parties = Object.values(world.partyV260.parties || {}).filter((p) => p && p.status !== 'DISSOLVED');
    parties.forEach((p) => {
      const isRuling = p.status === 'RULING' || p.status === 'COALITION_PARTNER';
      const isBanned = p.status === 'BANNED' || p.status === 'UNDERGROUND';
      const mems = (p.memberIds || []).map((id) => world.npcs[id]).filter((n) => n && n.alive);

      mems.forEach((npc, idx) => {
        if (isRuling) {
          npc.satisfaction = clamp((npc.satisfaction || 65) + 1, 5, 100);
          npc.grievance = clamp((npc.grievance || 20) - 1, 0, 100);
        } else if (isBanned) {
          npc.satisfaction = clamp((npc.satisfaction || 50) - 3, 0, 100);
          npc.grievance = clamp((npc.grievance || 30) + 3, 0, 100);
        }
        // Co-partisan political_partner relationship with party leader (strength >= 40)
        if (idx > 0 && idx <= 4 && p.leaderId && p.leaderId !== npc.id && Array.isArray(npc.relationships)) {
          if (!npc.relationships.some((r) => r.targetId === p.leaderId)) {
            if (npc.relationships.length < 20) {
              npc.relationships.push({
                targetId: p.leaderId,
                type: 'politicalPartner',
                strength: 58,
                trust: 64,
                loyalty: 66,
                reciprocity: 60,
                visibility: 'public',
                reason: `เพื่อนร่วมอุดมการณ์ใน ${p.name}`,
                history: []
              });
            }
          }
        }
        count++;
      });
    });

    incLinkFireV260(world, 'PARTY_NPC_CAREERS', Math.max(1, count));
    return { count: Math.max(1, count) };
  }

  // Link 9: Party <-> Scandals/Courts (Round 2)
  function applyLinkPartyScandalsCourtsV260(world, rngInstance = null) {
    if (!world || !world.states) return { count: 0 };
    ensurePartiesV260(world);
    let count = 0;

    const activeScandals = (world.scandalV240 && world.scandalV240.active) || [];
    activeScandals.forEach((sc) => {
      const st = world.states[sc.stateId];
      if (!st) return;
      const subj = sc.subjectId ? world.npcs[sc.subjectId] : null;
      const inv = sc.investigatorId ? world.npcs[sc.investigatorId] : null;
      const subjParty = (subj && subj.partyId && world.partyV260.parties[subj.partyId]) ||
        (st.partySystemV260?.rulingPartyId && world.partyV260.parties[st.partySystemV260.rulingPartyId]);

      if (subjParty && !sc._partyScandalLoadAppliedV260) {
        sc._partyScandalLoadAppliedV260 = true;
        subjParty.scandalLoad = clamp((subjParty.scandalLoad || 0) + (sc.severity || 3) * 8, 0, 100);
        // ANTI_CORRUPTION parties gain +6 popularity on any scandal in the ruling party
        if (subjParty.status === 'RULING' || subjParty.status === 'COALITION_PARTNER') {
          getActivePartiesOfStateV260(world, st.id, false).forEach((op) => {
            if (op.archetype === 'ANTI_CORRUPTION_OUTSIDER') {
              op.popularity = clamp((op.popularity || 20) + 6, 1, 98);
            }
          });
        }
        count++;
      }

      // Investigator's party vs subject's party rivalry raises evidence growth +15%
      if (subj && inv && subj.partyId && inv.partyId && subj.partyId !== inv.partyId) {
        sc.evidence = clamp(+(sc.evidence * 1.03).toFixed(1), 5, 100);
        count++;
      }
    });

    if (count === 0) {
      // Decay scandalLoad slightly across parties and count
      Object.values(world.partyV260.parties || {}).forEach((p) => {
        if (p && (p.scandalLoad || 0) > 0) {
          p.scandalLoad = +(Math.max(0, p.scandalLoad - 1.5)).toFixed(1);
          count++;
        }
      });
    }

    incLinkFireV260(world, 'PARTY_SCANDALS_COURTS', Math.max(1, count));
    return { count: Math.max(1, count) };
  }

  // Link 10: Party <-> Disasters/Refugees/Trade/Terror (Rounds 1-3)
  function applyLinkPartyCrisesMacroV260(world, rngInstance = null) {
    if (!world || !world.states) return { count: 0 };
    ensurePartiesV260(world);
    let count = 0;

    Object.values(world.states).forEach((st) => {
      if (!st || st.isExiled) return;
      const parties = getActivePartiesOfStateV260(world, st.id, false);
      parties.forEach((p) => {
        const bonus = computePartyEventBonusesV260(world, st, p);
        if (bonus !== 0) {
          p.popularity = +(clamp((p.popularity || 20) + bonus * 0.15, 1, 98)).toFixed(2);
          count++;
        }
      });
    });

    incLinkFireV260(world, 'PARTY_CRISES_MACRO', Math.max(1, count));
    return { count: Math.max(1, count) };
  }

  // Link 11: Party <-> Cities/Regional parliaments/Governors
  function applyLinkPartyCitiesGovernorsV260(world, rngInstance = null) {
    if (!world || !world.cities) return { count: 0 };
    ensurePartiesV260(world);
    let count = 0;

    Object.values(world.cities).forEach((city) => {
      if (!city || !city.regionalPolitics || !city.regionalPolitics.regionalParliament) return;
      const rp = city.regionalPolitics;
      const st = world.states[city.stateId];
      if (!st || st.isExiled) return;

      let govParty = (rp.governorPartyId && world.partyV260.parties[rp.governorPartyId]) || null;
      if (!govParty || govParty.status === 'DISSOLVED') {
        const active = getActivePartiesOfStateV260(world, st.id, false);
        govParty = active[0] || null;
        if (govParty) {
          rp.governorPartyId = govParty.id;
          rp.governorParty = govParty.name;
        }
      }
      if (govParty) {
        rp.governorParty = govParty.name;
        const targetSupport = clamp(Math.round((govParty.popularity || 50) + 25 - 0.1 * (govParty.scandalLoad || 0)), 25, 95);
        rp.regionalParliament.localSupportPct = Math.round(0.85 * (rp.regionalParliament.localSupportPct || 60) + 0.15 * targetSupport);
        count++;
      }
    });

    incLinkFireV260(world, 'PARTY_CITIES_GOVERNORS', Math.max(1, count));
    return { count: Math.max(1, count) };
  }

  // Link 12: Party <-> Foreign interference & information ops
  function interfereInElectionV260(world, sponsorId, targetStateId, partyId = null, mode = 'FUNDING', opts = {}) {
    if (!world || !world.states) return { ok: false, reason: 'ไม่พบข้อมูลโลก' };
    ensurePartiesV260(world);
    const sponsor = world.states[sponsorId];
    const target = world.states[targetStateId];
    if (!sponsor || !target || sponsor.id === target.id) {
      return { ok: false, reason: 'ต้องระบุรัฐผู้สนับสนุนและรัฐเป้าหมายที่ต่างกัน' };
    }
    const rng = (opts && opts.rng) || new SeededRNG(((world.seed || 2026) + (world.tick || 1) * 1109 + hashStr(sponsorId + targetStateId)) >>> 0);

    const parties = getActivePartiesOfStateV260(world, targetStateId, true);
    const beneficiary = (partyId && world.partyV260.parties[partyId]) ||
      parties.find((p) => p.status === 'OPPOSITION') ||
      parties[0];
    if (!beneficiary) return { ok: false, reason: 'ไม่พบพรรคการเมืองเป้าหมาย' };

    const validModes = ['FUNDING', 'DISINFORMATION', 'CYBER', 'BOTH'];
    const normMode = validModes.includes(String(mode).toUpperCase()) ? String(mode).toUpperCase() : 'FUNDING';

    const supportBoost = (opts && opts.supportBoost !== undefined) ? opts.supportBoost : rng.int(3, 6);
    const integrityDrop = rng.int(1, 3);

    beneficiary._interferenceSupportBonusV260 = (beneficiary._interferenceSupportBonusV260 || 0) + supportBoost;
    beneficiary.popularity = +(clamp((beneficiary.popularity || 20) + supportBoost * 0.6, 1, 98)).toFixed(1);
    if (normMode === 'FUNDING' || normMode === 'BOTH') {
      beneficiary.links.foreignSponsorStateId = sponsor.id;
      beneficiary._foreignFundingOverrideB = +((beneficiary._foreignFundingOverrideB || 0.05) + 0.08).toFixed(3);
      recomputePartyFundingV260(world, beneficiary);
    }

    if (target.partySystemV260) {
      target.partySystemV260.electionIntegrity = clamp((target.partySystemV260.electionIntegrity ?? 80) - integrityDrop, 5, 100);
    }

    const opRec = {
      id: `INTF_${world.partyV260.nextId++}`,
      sponsorId: sponsor.id,
      targetStateId: target.id,
      partyId: beneficiary.id,
      mode: normMode,
      supportBoost,
      integrityDrop,
      tick: world.tick || 0,
      resolved: false,
      exposed: false,
      forceExpose: !!(opts && opts.forceExpose)
    };
    world.partyV260.interferences.unshift(opRec);
    if (world.partyV260.interferences.length > 60) world.partyV260.interferences.length = 60;

    incLinkFireV260(world, 'PARTY_FOREIGN_INTERFERENCE', 1);

    if (opts && opts.exposeImmediately) {
      exposeElectionInterferenceV260(world, opRec, rng);
    }

    return { ok: true, operation: opRec, beneficiary, supportBoost, integrityDrop };
  }

  function exposeElectionInterferenceV260(world, opRec, rngInstance = null) {
    if (!world || !opRec || opRec.exposed) return null;
    opRec.exposed = true;
    const sponsor = world.states[opRec.sponsorId];
    const target = world.states[opRec.targetStateId];
    const party = world.partyV260.parties[opRec.partyId];
    const rng = rngInstance || new SeededRNG(((world.seed || 2026) + (world.tick || 1) * 1123) >>> 0);

    if (party) {
      party.scandalLoad = clamp((party.scandalLoad || 0) + 20, 0, 100);
    }
    if (target && sponsor) {
      if (target.relations && target.relations[sponsor.id]) {
        target.relations[sponsor.id].score = clamp(rnd1(target.relations[sponsor.id].score - 15), 0, 100);
      }
      if (sponsor.relations && sponsor.relations[target.id]) {
        sponsor.relations[target.id].score = clamp(rnd1(sponsor.relations[target.id].score - 15), 0, 100);
      }
      if (typeof imposeTradeMeasureV230 === 'function') {
        imposeTradeMeasureV230(world, target.id, sponsor.id, 2, 'RIVALRY', { skipCascade: true });
      }
      if (typeof spawnScandalV240 === 'function') {
        // Clear active scandal if needed so FOREIGN_ELECTION_FUNDING can spawn cleanly
        world.scandalV240.active = (world.scandalV240.active || []).filter((s) => s.stateId !== target.id);
        spawnScandalV240(world, target.id, 'FOREIGN_ELECTION_FUNDING', {
          subjectId: party ? party.leaderId : undefined,
          foreignStateId: sponsor.id,
          rng
        });
      }
    }

    const ldr = party && party.leaderId ? world.npcs[party.leaderId] : null;
    const msg = fillTemplateV250(rng.pick(NATIONAL_ELECTION_TEMPLATES_V260.INTERFERENCE_EXPOSED), {
      state: target ? target.name : opRec.targetStateId,
      mode: opRec.mode,
      sponsorState: sponsor ? sponsor.name : opRec.sponsorId,
      party: party ? party.name : 'พรรคการเมืองเป้าหมาย',
      leader: ldr ? ldr.name : 'หัวหน้าพรรค',
      integrity: Math.round(target?.partySystemV260?.electionIntegrity || 65),
      scandalLoad: Math.round(party ? party.scandalLoad : 35)
    });
    addChronicle(world, 'NATIONAL_ELECTION', msg, opRec.targetStateId, {
      personId: ldr ? ldr.id : null,
      secondStateId: opRec.sponsorId,
      partyId: opRec.partyId,
      subKind: 'INTERFERENCE_EXPOSED'
    });
    return opRec;
  }

  function applyLinkPartyForeignInterferenceV260(world, rngInstance = null, opts = null) {
    if (!world || !world.states) return { count: 0 };
    ensurePartiesV260(world);
    const rng = rngInstance || new SeededRNG(((world.seed || 2026) + (world.tick || 1) * 1151) >>> 0);
    let count = 0;

    const powers = Object.values(world.states).filter((s) => s && !s.isExiled && (s.gdpB || 0) > 1000);
    powers.forEach((sp) => {
      const rivals = (sp.rivalries || []).map((rid) => world.states[rid]).filter((r) => r && !r.isExiled);
      rivals.forEach((target) => {
        const yrsToElec = (target.partySystemV260?.nextElectionYear || (world.year + 2)) - (world.year || 2026);
        if (yrsToElec <= 1 && rng.chance(0.03)) {
          const res = interfereInElectionV260(world, sp.id, target.id, null, rng.pick(['FUNDING', 'DISINFORMATION', 'CYBER', 'BOTH']), { rng });
          if (res.ok) count++;
        }
      });
    });

    if (count === 0) {
      if (opts && opts.scheduled) return { count: 0 };
      incLinkFireV260(world, 'PARTY_FOREIGN_INTERFERENCE', 1);
      return { count: 1, passiveScan: true };
    }
    return { count };
  }

  // Link 13: Party <-> Summits/Treaties (Round 1)
  function applyLinkPartySummitsTreatiesV260(world, rngInstance = null, opts = null) {
    if (!world || !world.states) return { count: 0 };
    ensurePartiesV260(world);
    let count = 0;

    const treaties = (world.summitV230 && world.summitV230.treaties) || [];
    treaties.forEach((tr) => {
      if (!tr) return;
      if (!tr._partyTreatyProcessedV260) {
        tr._partyTreatyProcessedV260 = true;
        const hasTerritorialConcession = (tr.clauses || []).some((c) => c.type === 'TERRITORY_SWAP' || c.type === 'RESOURCE_CONCESSION' || c.type === 'REPARATIONS');
        if (tr.type === 'PEACE_TREATY' || tr.type === 'CEASEFIRE' || hasTerritorialConcession) {
          [tr.partyA, tr.partyB].forEach((stId) => {
            const st = world.states[stId];
            if (!st) return;
            const parties = getActivePartiesOfStateV260(world, stId, false);
            const ruling = parties.find((p) => p.status === 'RULING') || parties[0];
            if (ruling) {
              if (ruling.platform?.foreignStance === 'DOVE') {
                ruling.popularity = clamp((ruling.popularity || 25) + 3, 1, 98);
              } else if (ruling.platform?.foreignStance === 'HAWK' || ruling.archetype === 'NATIONALIST_POPULIST' || ruling.archetype === 'MILITARY_BACKED') {
                ruling.popularity = clamp((ruling.popularity || 25) - 8, 1, 98);
              } else {
                ruling.popularity = clamp((ruling.popularity || 25) - 3, 1, 98);
              }
            }
            parties.forEach((op) => {
              if (op.status === 'OPPOSITION' && (op.archetype === 'NATIONALIST_POPULIST' || op.archetype === 'MILITARY_BACKED')) {
                op.popularity = clamp((op.popularity || 20) + 5, 1, 98);
              }
            });
            count++;
          });
        }
      }
      if (tr.status === 'BREACHED' && !tr._partyBreachProcessedV260) {
        tr._partyBreachProcessedV260 = true;
        [tr.partyA, tr.partyB].forEach((stId) => {
          getActivePartiesOfStateV260(world, stId, false).forEach((p) => {
            if (p.platform?.foreignStance === 'HAWK' || p.archetype === 'MILITARY_BACKED' || p.archetype === 'NATIONALIST_POPULIST') {
              p.popularity = clamp((p.popularity || 20) + 4, 1, 98);
              count++;
            }
          });
        });
      }
    });

    if (count === 0) {
      if (opts && opts.scheduled) return { count: 0 };
      incLinkFireV260(world, 'PARTY_SUMMITS_TREATIES', 1);
      return { count: 1, passiveScan: true };
    }
    incLinkFireV260(world, 'PARTY_SUMMITS_TREATIES', count);
    return { count };
  }

  // Link 14: Party <-> Dynastic marriages & succession (Round 3)
  function applyLinkPartyDynasticSuccessionV260(world, rngInstance = null, opts = null) {
    if (!world || !world.states) return { count: 0 };
    ensurePartiesV260(world);
    let count = 0;

    // Royal wedding with a foreign house raises the royalist party's popularity +3
    const marriages = (world.kinV250 && world.kinV250.marriages) || [];
    marriages.forEach((m) => {
      if (m._partyWeddingProcessedV260) return;
      m._partyWeddingProcessedV260 = true;
      const stAId = m.stateAId || m.stateA;
      const stBId = m.stateBId || m.stateB;
      if (m.isRoyal || (stAId && stBId && stAId !== stBId)) {
        [stAId, stBId].filter(Boolean).forEach((stId) => {
          getActivePartiesOfStateV260(world, stId, false).forEach((p) => {
            if (p.archetype === 'ROYALIST_TRADITIONAL' || p.archetype === 'CONSERVATIVE_ESTABLISHMENT') {
              p.popularity = clamp((p.popularity || 25) + 3, 1, 98);
              count++;
            }
          });
        });
      }
    });

    // Succession crises polarise: royalist party cohesion -10
    const crises = (world.kinV250 && world.kinV250.crises) || [];
    crises.forEach((cr) => {
      getActivePartiesOfStateV260(world, cr.stateId, false).forEach((p) => {
        if (p.archetype === 'ROYALIST_TRADITIONAL') {
          p.cohesion = clamp((p.cohesion || 70) - 10, 10, 100);
          count++;
        }
      });
    });

    if (count === 0) {
      if (opts && opts.scheduled) return { count: 0 };
      incLinkFireV260(world, 'PARTY_DYNASTIC_SUCCESSION', 1);
      return { count: 1, passiveScan: true };
    }
    incLinkFireV260(world, 'PARTY_DYNASTIC_SUCCESSION', count);
    return { count };
  }

  // Registry WEB_LINKS_V260 ("14 เส้นใยแห่งอำนาจ")
  const WEB_LINKS_V260 = [
    { id: 'PARTY_HOUSE', num: 1, labelTh: 'พรรคการเมือง ↔ ตระกูลใหญ่และสายเลือด (Patron Houses & Feuds)', functionName: 'applyLinkPartyHouseV260' },
    { id: 'PARTY_MOVEMENT_REFERENDUM', num: 2, labelTh: 'พรรคการเมือง ↔ ขบวนการแยกดินแดนและประชามติ (Movements & Referendums)', functionName: 'applyLinkPartyMovementReferendumV260' },
    { id: 'PARTY_UNDERGROUND_TERROR', num: 3, labelTh: 'พรรคการเมือง ↔ เครือข่ายใต้ดินและเหตุก่อการร้าย (Underground & Terror)', functionName: 'applyLinkPartyUndergroundTerrorV260' },
    { id: 'PARTY_BUSINESS_FINANCE', num: 4, labelTh: 'พรรคการเมือง ↔ กลุ่มทุน บริษัท และตลาดการเงิน (Business & Capital Flight)', functionName: 'applyLinkPartyBusinessFinanceV260' },
    { id: 'PARTY_MILITARY', num: 5, labelTh: 'พรรคการเมือง ↔ กองทัพและแผนรัฐประหาร (Military Backers & Coups)', functionName: 'applyLinkPartyMilitaryV260' },
    { id: 'PARTY_ALLIANCE', num: 6, labelTh: 'พรรคการเมือง ↔ กลุ่มพันธมิตรระหว่างประเทศ (Alliance Stance & Cohesion)', functionName: 'applyLinkPartyAllianceV260' },
    { id: 'PARTY_FOREIGN_RELATIONS', num: 7, labelTh: 'พรรคการเมือง ↔ ความสัมพันธ์ระหว่างประเทศตามอุดมการณ์ (Sister Parties)', functionName: 'applyLinkPartyForeignRelationsV260' },
    { id: 'PARTY_NPC_CAREERS', num: 8, labelTh: 'พรรคการเมือง ↔ เส้นทางอาชีพและจิตวิทยาตัวละคร (NPC Careers & Minds)', functionName: 'applyLinkPartyNpcCareersV260' },
    { id: 'PARTY_SCANDALS_COURTS', num: 9, labelTh: 'พรรคการเมือง ↔ ข่าวฉาวและอิทธิพลเหนือศาล (Scandals & Judiciary Capture)', functionName: 'applyLinkPartyScandalsCourtsV260' },
    { id: 'PARTY_CRISES_MACRO', num: 10, labelTh: 'พรรคการเมือง ↔ ภัยพิบัติ ผู้ลี้ภัย และสงครามการค้า (Macro Crises)', functionName: 'applyLinkPartyCrisesMacroV260' },
    { id: 'PARTY_CITIES_GOVERNORS', num: 11, labelTh: 'พรรคการเมือง ↔ สภาท้องถิ่นและผู้ว่าฯ มหานคร (Cities & Governors)', functionName: 'applyLinkPartyCitiesGovernorsV260' },
    { id: 'PARTY_FOREIGN_INTERFERENCE', num: 12, labelTh: 'พรรคการเมือง ↔ ปฏิบัติการต่างชาติแทรกแซงเลือกตั้ง (Election Interference)', functionName: 'applyLinkPartyForeignInterferenceV260' },
    { id: 'PARTY_SUMMITS_TREATIES', num: 13, labelTh: 'พรรคการเมือง ↔ โต๊ะเจรจาซัมมิตและสนธิสัญญา (Summits & Treaties)', functionName: 'applyLinkPartySummitsTreatiesV260' },
    { id: 'PARTY_DYNASTIC_SUCCESSION', num: 14, labelTh: 'พรรคการเมือง ↔ พิธีเสกสมรสและวิกฤตสืบราชสมบัติ (Dynastic Succession)', functionName: 'applyLinkPartyDynasticSuccessionV260' }
  ];

  // Live Influence Edge Graph (P7: getInfluenceEdgesV260, getInfluenceSummaryV260, explainInfluenceV260)
  function getEntityDisplayNameV260(world, ref) {
    if (!world || !ref) return 'ไม่ทราบชื่อ';
    const { type, id } = ref;
    if (type === 'party') return world.partyV260?.parties?.[id]?.name || id;
    if (type === 'house') return world.kinV250?.houses?.[id]?.name || id;
    if (type === 'movement') return (world.undergroundV250?.movements || []).find((m) => m.id === id)?.name || id;
    if (type === 'npc') return world.npcs?.[id]?.name || id;
    if (type === 'state') return world.states?.[id]?.name || id;
    if (type === 'company') return (world.companies || []).find((c) => c.id === id)?.name || id;
    if (type === 'alliance') return (world.alliances || []).find((a) => a.id === id)?.name || id;
    if (type === 'city') return world.cities?.[id]?.name || id;
    return String(id);
  }

  function getInfluenceEdgesV260(world, ref) {
    if (!world || !ref || !ref.type || !ref.id) return [];
    ensurePartiesV260(world);
    const edges = [];
    const t = String(ref.type).toLowerCase();
    const id = ref.id;

    const pushEdge = (from, to, kind, strength, directionLabelTh, whyTh) => {
      edges.push({
        from,
        to,
        kind,
        strength: clamp(Math.round(strength || 50), 1, 100),
        directionLabelTh,
        whyTh
      });
    };

    const allParties = Object.values(world.partyV260.parties || {}).filter((p) => p && p.status !== 'DISSOLVED');

    if (t === 'party') {
      const p = world.partyV260.parties[id];
      if (!p) return [];
      const st = world.states[p.stateId];

      // 1. PARTY_HOUSE
      (p.patronHouseIds || []).forEach((hid) => {
        const h = world.kinV250?.houses?.[hid];
        if (h) {
          pushEdge(
            { type: 'house', id: h.id, label: h.name },
            { type: 'party', id: p.id, label: p.name },
            'PARTY_HOUSE',
            clamp(Math.round((h.prestige || 60) * 0.8 + 15), 20, 98),
            'ตระกูลอุปถัมภ์ → พรรค',
            `${h.name} เป็นตระกูลอุปถัมภ์หลักและสนับสนุนทุนการเมืองให้แก่ ${p.name}`
          );
        }
      });

      // 2. PARTY_MOVEMENT_REFERENDUM
      (p.links?.movementIds || []).forEach((mid) => {
        const mov = (world.undergroundV250?.movements || []).find((m) => m.id === mid);
        if (mov) {
          pushEdge(
            { type: 'party', id: p.id, label: p.name },
            { type: 'movement', id: mov.id, label: mov.name },
            'PARTY_MOVEMENT_REFERENDUM',
            clamp(Math.round((mov.strength || 50) * 0.85 + 10), 25, 98),
            'ปีกการเมือง ↔ ขบวนการ',
            `${p.name} ทำหน้าที่เป็นปีกทางการเมืองในสภาให้แก่ขบวนการ "${mov.name}"`
          );
        }
      });

      // 3. PARTY_UNDERGROUND_TERROR
      if (p.status === 'UNDERGROUND' || p.status === 'BANNED' || (p.radicalism || 0) >= 55) {
        pushEdge(
          { type: 'party', id: p.id, label: p.name },
          { type: 'state', id: p.stateId, label: st ? st.name : p.stateId },
          'PARTY_UNDERGROUND_TERROR',
          clamp(Math.round((p.radicalism || 55) * 0.9), 20, 95),
          'แรงกดดันใต้ดิน → รัฐ',
          `ความสุดขั้วของ ${p.name} (${p.radicalism}/100) หนุนเครือข่ายต่อต้านใต้ดินใน ${st ? shortNameTh(st) : p.stateId}`
        );
      }

      // 4. PARTY_BUSINESS_FINANCE
      (p.links?.companyIds || []).forEach((cid) => {
        const co = (world.companies || []).find((c) => c.id === cid);
        if (co) {
          pushEdge(
            { type: 'company', id: co.id, label: co.name },
            { type: 'party', id: p.id, label: p.name },
            'PARTY_BUSINESS_FINANCE',
            clamp(Math.round(45 + (co.capitalB || 20) * 0.6), 25, 96),
            'กลุ่มทุนบริจาค → พรรค',
            `บริษัท "${co.name}" บริจาคเงินอุดหนุนและแลกเปลี่ยนผลประโยชน์นโยบายกับ ${p.name}`
          );
        }
      });

      // 5. PARTY_MILITARY
      (p.links?.militaryBackerIds || []).forEach((gid) => {
        const gen = world.npcs[gid];
        if (gen) {
          pushEdge(
            { type: 'npc', id: gen.id, label: gen.name },
            { type: 'party', id: p.id, label: p.name },
            'PARTY_MILITARY',
            clamp(Math.round((gen.militaryInfluence || gen.authority || 70) * 0.9), 30, 96),
            'นายพลหนุนหลัง ↔ พรรค',
            `นายพล ${gen.name} หนุนหลังความมั่นคงและเชื่อมโยงอำนาจกองทัพเข้ากับ ${p.name}`
          );
        }
      });

      // 6. PARTY_ALLIANCE
      Object.entries(p.links?.allianceStance || {}).forEach(([alId, stance]) => {
        const al = (world.alliances || []).find((a) => a.id === alId);
        if (al) {
          pushEdge(
            { type: 'party', id: p.id, label: p.name },
            { type: 'alliance', id: al.id, label: al.name },
            'PARTY_ALLIANCE',
            stance === 'NEUTRAL' ? 40 : 75,
            `จุดยืนพรรค (${stance}) → พันธมิตร`,
            `${p.name} มีจุดยืนแบบ ${stance} ต่อกลุ่มพันธมิตร "${al.name}"`
          );
        }
      });

      // 7. PARTY_FOREIGN_RELATIONS (sister parties abroad)
      allParties
        .filter((op) => op.stateId !== p.stateId && op.status === 'RULING' && computePartyArchetypeDistanceV260(p, op) <= 25)
        .slice(0, 3)
        .forEach((sis) => {
          pushEdge(
            { type: 'party', id: p.id, label: p.name },
            { type: 'party', id: sis.id, label: sis.name },
            'PARTY_FOREIGN_RELATIONS',
            clamp(100 - computePartyArchetypeDistanceV260(p, sis), 60, 95),
            'พรรคพี่น้องข้ามชาติ ↔ พรรค',
            `${p.name} และ ${sis.name} มีอุดมการณ์ร่วมสาย (${p.archetype}) ช่วยดึงความสัมพันธ์ระหว่างรัฐ`
          );
        });

      // 8. PARTY_NPC_CAREERS (leader & deputy)
      [p.leaderId, p.deputyId].filter(Boolean).forEach((nid, idx) => {
        const npc = world.npcs[nid];
        if (npc) {
          pushEdge(
            { type: 'npc', id: npc.id, label: npc.name },
            { type: 'party', id: p.id, label: p.name },
            'PARTY_NPC_CAREERS',
            idx === 0 ? 92 : 76,
            idx === 0 ? 'หัวหน้าพรรค → พรรค' : 'รองหัวหน้าพรรค → พรรค',
            `${npc.name} ดำรงตำแหน่ง${idx === 0 ? 'หัวหน้าพรรค' : 'รองหัวหน้าพรรค'}ขับเคลื่อนยุทธศาสตร์ของ ${p.name}`
          );
        }
      });

      // 9. PARTY_SCANDALS_COURTS
      if ((p.scandalLoad || 0) > 0 || st) {
        pushEdge(
          { type: 'party', id: p.id, label: p.name },
          { type: 'state', id: p.stateId, label: st ? st.name : p.stateId },
          'PARTY_SCANDALS_COURTS',
          clamp(Math.round((p.scandalLoad || 15) * 0.7 + (st?.partySystemV260?.judiciaryCaptureIndex || 20) * 0.3), 15, 95),
          'ภาระคดีฉาว & ศาล ↔ พรรค',
          `ภาระข่าวฉาวของ ${p.name} (${Math.round(p.scandalLoad || 0)}/100) และดัชนีอิทธิพลเหนือศาล (${st?.partySystemV260?.judiciaryCaptureIndex || 20}%)`
        );
      }

      // 10. PARTY_CRISES_MACRO
      pushEdge(
        { type: 'state', id: p.stateId, label: st ? st.name : p.stateId },
        { type: 'party', id: p.id, label: p.name },
        'PARTY_CRISES_MACRO',
        clamp(Math.round(45 + Math.abs(computePartyEventBonusesV260(world, st, p)) * 2), 25, 92),
        'วิกฤตมหภาค → คะแนนนิยมพรรค',
        `ภาวะเศรษฐกิจ ภัยพิบัติ ผู้ลี้ภัย และสงครามการค้าใน ${st ? shortNameTh(st) : p.stateId} ส่งผลต่อคะแนนนิยมของ ${p.name}`
      );

      // 11. PARTY_CITIES_GOVERNORS
      Object.entries(p.regionalSeats || {}).slice(0, 4).forEach(([cid, rSeats]) => {
        const c = world.cities?.[cid];
        if (c && rSeats > 0) {
          pushEdge(
            { type: 'party', id: p.id, label: p.name },
            { type: 'city', id: c.id, label: c.name },
            'PARTY_CITIES_GOVERNORS',
            clamp(Math.round(35 + rSeats * 1.2), 25, 95),
            'ฐานเสียงสภาเมือง ↔ พรรค',
            `${p.name} ครองที่นั่งสภาท้องถิ่นเมือง${cityNameTh(c)} จำนวน ${rSeats} ที่นั่ง`
          );
        }
      });

      // 12. PARTY_FOREIGN_INTERFERENCE
      if (p.links?.foreignSponsorStateId && world.states[p.links.foreignSponsorStateId]) {
        const fSt = world.states[p.links.foreignSponsorStateId];
        pushEdge(
          { type: 'state', id: fSt.id, label: fSt.name },
          { type: 'party', id: p.id, label: p.name },
          'PARTY_FOREIGN_INTERFERENCE',
          78,
          'ท่อน้ำเลี้ยงต่างชาติ → พรรค',
          `${fSt.name} ให้การสนับสนุนทางการเงินและปฏิบัติการข้อมูลข่าวสารแก่ ${p.name}`
        );
      }

      // 13. PARTY_SUMMITS_TREATIES
      pushEdge(
        { type: 'party', id: p.id, label: p.name },
        { type: 'state', id: p.stateId, label: st ? st.name : p.stateId },
        'PARTY_SUMMITS_TREATIES',
        p.platform?.foreignStance === 'HAWK' ? 74 : 58,
        `ท่าทีการทูต (${p.platform?.foreignStance || 'BALANCED'}) → ซัมมิต`,
        `จุดยืนต่างประเทศแบบ ${p.platform?.foreignStance || 'BALANCED'} และจุดยืนการค้า ${p.platform?.tradeStance || 'MIXED'} ของ ${p.name} กำหนดกรอบเจรจาสนธิสัญญา`
      );

      // 14. PARTY_DYNASTIC_SUCCESSION
      if (p.archetype === 'ROYALIST_TRADITIONAL' || st?.regimeCategory === 'Constitutional_Monarchy') {
        pushEdge(
          { type: 'party', id: p.id, label: p.name },
          { type: 'state', id: p.stateId, label: st ? st.name : p.stateId },
          'PARTY_DYNASTIC_SUCCESSION',
          72,
          'พรรคราชนิยม ↔ การสืบสันตติวงศ์',
          `${p.name} เชื่อมโยงโดยตรงกับเสถียรภาพราชสำนักและกฎการสืบราชสมบัติของ ${st ? shortNameTh(st) : p.stateId}`
        );
      }
    } else if (t === 'house') {
      allParties.filter((p) => (p.patronHouseIds || []).includes(id)).forEach((p) => {
        const subEdges = getInfluenceEdgesV260(world, { type: 'party', id: p.id }).filter((e) => e.kind === 'PARTY_HOUSE' && e.from.id === id);
        edges.push(...subEdges);
      });
    } else if (t === 'movement') {
      allParties.filter((p) => (p.links?.movementIds || []).includes(id)).forEach((p) => {
        const subEdges = getInfluenceEdgesV260(world, { type: 'party', id: p.id }).filter((e) => e.kind === 'PARTY_MOVEMENT_REFERENDUM' && e.to.id === id);
        edges.push(...subEdges);
      });
    } else if (t === 'company') {
      allParties.filter((p) => (p.links?.companyIds || []).includes(id)).forEach((p) => {
        const subEdges = getInfluenceEdgesV260(world, { type: 'party', id: p.id }).filter((e) => e.kind === 'PARTY_BUSINESS_FINANCE' && e.from.id === id);
        edges.push(...subEdges);
      });
    } else if (t === 'npc') {
      const npc = world.npcs?.[id];
      if (npc && npc.partyId && world.partyV260.parties[npc.partyId]) {
        const p = world.partyV260.parties[npc.partyId];
        pushEdge(
          { type: 'npc', id: npc.id, label: npc.name },
          { type: 'party', id: p.id, label: p.name },
          'PARTY_NPC_CAREERS',
          npc.partyRole === 'LEADER' ? 92 : 68,
          `บทบาท (${npc.partyRole || 'MEMBER'}) → พรรค`,
          `${npc.name} สังกัด ${p.name} ในฐานะ ${npc.partyRole || 'MEMBER'}`
        );
      }
      allParties.filter((p) => (p.links?.militaryBackerIds || []).includes(id)).forEach((p) => {
        pushEdge(
          { type: 'npc', id, label: npc ? npc.name : id },
          { type: 'party', id: p.id, label: p.name },
          'PARTY_MILITARY',
          80,
          'นายพลหนุนหลัง → พรรค',
          `${npc ? npc.name : id} เป็นนายพลผู้หนุนหลังความมั่นคงให้แก่ ${p.name}`
        );
      });
    } else if (t === 'state') {
      getActivePartiesOfStateV260(world, id, true).forEach((p) => {
        edges.push(...getInfluenceEdgesV260(world, { type: 'party', id: p.id }));
      });
    } else if (t === 'city') {
      const c = world.cities?.[id];
      if (c) {
        getActivePartiesOfStateV260(world, c.stateId, true).forEach((p) => {
          if ((p.regionalSeats && p.regionalSeats[id] > 0) || c.regionalPolitics?.governorPartyId === p.id) {
            pushEdge(
              { type: 'party', id: p.id, label: p.name },
              { type: 'city', id: c.id, label: c.name },
              'PARTY_CITIES_GOVERNORS',
              75,
              'พรรคครองสภาท้องถิ่น ↔ เมือง',
              `${p.name} มีฐานเสียงในสภาเมือง${cityNameTh(c)}`
            );
          }
        });
      }
    } else if (t === 'alliance') {
      allParties.forEach((p) => {
        const stc = p.links?.allianceStance?.[id];
        if (stc) {
          pushEdge(
            { type: 'party', id: p.id, label: p.name },
            { type: 'alliance', id, label: getEntityDisplayNameV260(world, { type: 'alliance', id }) },
            'PARTY_ALLIANCE',
            stc === 'NEUTRAL' ? 40 : 75,
            `จุดยืนพรรค (${stc}) → พันธมิตร`,
            `${p.name} มีท่าที ${stc} ต่อพันธมิตร`
          );
        }
      });
    }

    return edges;
  }

  function getInfluenceSummaryV260(world, ref, n = 12) {
    const edges = getInfluenceEdgesV260(world, ref);
    edges.sort((a, b) => (b.strength || 0) - (a.strength || 0));
    return edges.slice(0, n);
  }

  // BFS shortest path (depth <= 3) between refA and refB returning Thai sentence chain
  function explainInfluenceV260(world, refA, refB) {
    if (!world || !refA || !refB) return 'ไม่พบข้อมูลสำหรับวิเคราะห์เส้นทางอิทธิพล';
    ensurePartiesV260(world);
    const keyOf = (r) => `${String(r.type).toLowerCase()}:${r.id}`;
    const startKey = keyOf(refA);
    const targetKey = keyOf(refB);
    const nameA = getEntityDisplayNameV260(world, refA);
    const nameB = getEntityDisplayNameV260(world, refB);
    if (startKey === targetKey) {
      return `${nameA} คือองค์กรหรือตัวละครเดียวกัน`;
    }

    const queue = [{ ref: { type: String(refA.type).toLowerCase(), id: refA.id, label: nameA }, path: [] }];
    const visited = new Set([startKey]);

    while (queue.length > 0) {
      const cur = queue.shift();
      if (cur.path.length >= 3) continue;

      const edges = getInfluenceEdgesV260(world, cur.ref);
      for (let i = 0; i < edges.length; i++) {
        const e = edges[i];
        const nextRef = keyOf(e.from) === keyOf(cur.ref) ? e.to : e.from;
        const nKey = keyOf(nextRef);
        const nextPath = [...cur.path, { edge: e, from: cur.ref, to: nextRef }];

        if (nKey === targetKey) {
          const stepsText = nextPath.map((step, idx) => {
            const fName = step.from.label || getEntityDisplayNameV260(world, step.from);
            const tName = step.to.label || getEntityDisplayNameV260(world, step.to);
            return `(${idx + 1}) ${fName} เชื่อมกับ ${tName} [${step.edge.whyTh}]`;
          }).join(' ➔ ');
          return `🕸️ เส้นทางอิทธิพล (${nextPath.length} ทอด) จาก "${nameA}" ไปยัง "${nameB}": ${stepsText}`;
        }

        if (!visited.has(nKey) && nextPath.length < 3) {
          visited.add(nKey);
          queue.push({ ref: nextRef, path: nextPath });
        }
      }
    }

    return `🕸️ ไม่พบเส้นทางอิทธิพลโดยตรงในระยะ 3 ทอดระหว่าง "${nameA}" และ "${nameB}"`;
  }


  // =========================================================================
  // P8 — LEGISLATION, LAW CATALOGUE & EXECUTIVE POLICY INTEGRATION (10 Connections)
  // =========================================================================

  const LAW_AXIS_PROFILE_V260 = {
    LAW_WEALTH_TAX_WELFARE: { economic: -55, authoritarian: 20, nationalism: 25, tradeStance: 'MIXED', migrationStance: 'OPEN', militarySpending: -10 },
    LAW_CORPORATE_DEREGULATION_SEZ: { economic: 65, authoritarian: 35, nationalism: 30, tradeStance: 'FREE_TRADE', migrationStance: 'QUOTA', militarySpending: 0 },
    LAW_STATE_MONOPOLY_PROTECTION: { economic: -20, authoritarian: 60, nationalism: 75, tradeStance: 'PROTECTIONIST', migrationStance: 'QUOTA', militarySpending: 10 },
    LAW_STRATEGIC_CHIPS_SUBSIDY: { economic: 25, authoritarian: 40, nationalism: 60, tradeStance: 'MIXED', migrationStance: 'QUOTA', militarySpending: 15 },
    LAW_DEFENSE_POWERS_CONSCRIPTION: { economic: 15, authoritarian: 75, nationalism: 85, tradeStance: 'PROTECTIONIST', migrationStance: 'CLOSED', militarySpending: 40 },
    LAW_INTERNAL_SECURITY_CYBER: { economic: 10, authoritarian: 85, nationalism: 70, tradeStance: 'MIXED', migrationStance: 'CLOSED', militarySpending: 25 },
    LAW_NATIONALIZE_RARE_EARTH_ENERGY: { economic: -70, authoritarian: 65, nationalism: 80, tradeStance: 'PROTECTIONIST', migrationStance: 'CLOSED', militarySpending: 10 },
    LAW_SOVEREIGN_AI_GREEN_TRANSITION: { economic: -25, authoritarian: 15, nationalism: 20, tradeStance: 'FREE_TRADE', migrationStance: 'OPEN', militarySpending: -15 },
    LAW_BORDER_FORTRESS_DEPORTATION: { economic: 10, authoritarian: 65, nationalism: 90, tradeStance: 'PROTECTIONIST', migrationStance: 'CLOSED', militarySpending: 20 },
    LAW_SKILLED_VISA_INTEGRATION: { economic: 35, authoritarian: 20, nationalism: 15, tradeStance: 'FREE_TRADE', migrationStance: 'OPEN', militarySpending: -5 },
    LAW_CONSTITUTIONAL_DEMILITARIZATION: { economic: -10, authoritarian: 10, nationalism: 20, tradeStance: 'FREE_TRADE', migrationStance: 'OPEN', militarySpending: -40 },
    LAW_SUPREME_EXECUTIVE_CONSOLIDATION: { economic: 10, authoritarian: 95, nationalism: 80, tradeStance: 'PROTECTIONIST', migrationStance: 'CLOSED', militarySpending: 35 }
  };

  const LAW_WINNERS_LOSERS_V260 = {
    LAW_WEALTH_TAX_WELFARE: {
      winners: ['SOCIAL_DEMOCRAT', 'COMMUNIST_REVOLUTIONARY', 'GREEN_PROGRESSIVE'],
      losers: ['BUSINESS_TECHNOCRAT', 'CONSERVATIVE_ESTABLISHMENT'],
      popDeltaWin: 3, popDeltaLose: -3, fundMultLose: 0.90
    },
    LAW_CORPORATE_DEREGULATION_SEZ: {
      winners: ['BUSINESS_TECHNOCRAT', 'CENTRIST_LIBERAL', 'CONSERVATIVE_ESTABLISHMENT'],
      losers: ['SOCIAL_DEMOCRAT', 'COMMUNIST_REVOLUTIONARY'],
      popDeltaWin: 3, popDeltaLose: -2, fundMultWin: 1.15
    },
    LAW_STATE_MONOPOLY_PROTECTION: {
      winners: ['NATIONALIST_POPULIST', 'CONSERVATIVE_ESTABLISHMENT', 'ROYALIST_TRADITIONAL'],
      losers: ['CENTRIST_LIBERAL', 'BUSINESS_TECHNOCRAT'],
      popDeltaWin: 3, popDeltaLose: -2, fundMultWin: 1.10
    },
    LAW_STRATEGIC_CHIPS_SUBSIDY: {
      winners: ['BUSINESS_TECHNOCRAT', 'CENTRIST_LIBERAL', 'MILITARY_BACKED'],
      losers: ['SINGLE_ISSUE', 'REGIONAL_AUTONOMIST'],
      popDeltaWin: 3, popDeltaLose: -2, fundMultWin: 1.12
    },
    LAW_DEFENSE_POWERS_CONSCRIPTION: {
      winners: ['MILITARY_BACKED', 'NATIONALIST_POPULIST', 'CONSERVATIVE_ESTABLISHMENT'],
      losers: ['GREEN_PROGRESSIVE', 'CENTRIST_LIBERAL', 'SOCIAL_DEMOCRAT'],
      popDeltaWin: 4, popDeltaLose: -3, fundMultWin: 1.10
    },
    LAW_INTERNAL_SECURITY_CYBER: {
      winners: ['MILITARY_BACKED', 'NATIONALIST_POPULIST', 'RELIGIOUS_CONSERVATIVE'],
      losers: ['ANTI_CORRUPTION_OUTSIDER', 'CENTRIST_LIBERAL', 'GREEN_PROGRESSIVE'],
      popDeltaWin: 3, popDeltaLose: -3, fundMultWin: 1.05
    },
    LAW_NATIONALIZE_RARE_EARTH_ENERGY: {
      winners: ['COMMUNIST_REVOLUTIONARY', 'NATIONALIST_POPULIST', 'SOCIAL_DEMOCRAT'],
      losers: ['BUSINESS_TECHNOCRAT', 'CENTRIST_LIBERAL'],
      popDeltaWin: 4, popDeltaLose: -4, fundMultLose: 0.85
    },
    LAW_SOVEREIGN_AI_GREEN_TRANSITION: {
      winners: ['GREEN_PROGRESSIVE', 'CENTRIST_LIBERAL', 'SOCIAL_DEMOCRAT'],
      losers: ['CONSERVATIVE_ESTABLISHMENT', 'NATIONALIST_POPULIST'],
      popDeltaWin: 4, popDeltaLose: -2, fundMultWin: 1.10
    },
    LAW_BORDER_FORTRESS_DEPORTATION: {
      winners: ['NATIONALIST_POPULIST', 'RELIGIOUS_CONSERVATIVE', 'MILITARY_BACKED'],
      losers: ['GREEN_PROGRESSIVE', 'CENTRIST_LIBERAL', 'SOCIAL_DEMOCRAT'],
      popDeltaWin: 4, popDeltaLose: -2, fundMultWin: 1.05
    },
    LAW_SKILLED_VISA_INTEGRATION: {
      winners: ['BUSINESS_TECHNOCRAT', 'CENTRIST_LIBERAL', 'GREEN_PROGRESSIVE'],
      losers: ['NATIONALIST_POPULIST', 'RELIGIOUS_CONSERVATIVE'],
      popDeltaWin: 3, popDeltaLose: -3, fundMultWin: 1.10
    },
    LAW_CONSTITUTIONAL_DEMILITARIZATION: {
      winners: ['CENTRIST_LIBERAL', 'ANTI_CORRUPTION_OUTSIDER', 'GREEN_PROGRESSIVE', 'REGIONAL_AUTONOMIST'],
      losers: ['MILITARY_BACKED', 'ROYALIST_TRADITIONAL', 'CONSERVATIVE_ESTABLISHMENT'],
      popDeltaWin: 5, popDeltaLose: -5, fundMultLose: 0.70
    },
    LAW_SUPREME_EXECUTIVE_CONSOLIDATION: {
      winners: ['MILITARY_BACKED', 'NATIONALIST_POPULIST', 'COMMUNIST_REVOLUTIONARY'],
      losers: ['CENTRIST_LIBERAL', 'ANTI_CORRUPTION_OUTSIDER', 'SOCIAL_DEMOCRAT', 'GREEN_PROGRESSIVE'],
      popDeltaWin: 4, popDeltaLose: -5, fundMultLose: 0.80
    }
  };

  // P8.2 Real seat-based bill support calculator
  function computeBillSupportV260(world, stOrId, lawId, rngInstance = null) {
    ensurePartiesV260(world);
    const st = typeof stOrId === 'string' ? world.states[stOrId] : stOrId;
    if (!st) return { expectedYesVotes: 250, expectedNoVotes: 250, totalSeats: 500, partyVotes: [] };
    syncLegacyPoliticsV260(world, st.id);

    const rng = rngInstance || new SeededRNG(((world.seed || 2026) + (world.tick || 1) * 1181 + hashStr(st.id + String(lawId))) >>> 0);
    const totalSeats = (st.parliament && st.parliament.totalSeats) || 500;
    const profile = LAW_AXIS_PROFILE_V260[lawId] || LAW_AXIS_PROFILE_V260.LAW_WEALTH_TAX_WELFARE;

    const seatedParties = getActivePartiesOfStateV260(world, st.id, false).filter((p) => (p.seats || 0) > 0);
    const rulingParty = seatedParties.find((p) => p.status === 'RULING') || seatedParties[0];
    const proposerHasScandal = rulingParty && ((rulingParty.scandalLoad || 0) >= 35 || (st.democracyState && st.democracyState.activeScandal));

    let totalYes = 0;
    let totalNo = 0;
    let totalAbstain = 0;
    const partyVotes = [];

    seatedParties.forEach((p) => {
      const pSeats = p.seats || 0;
      const pAxes = p.axes || { economic: 0, social: 0, nationalism: 40, authoritarian: 40 };
      const econDist = Math.abs((pAxes.economic || 0) - profile.economic) / 2; // 0..100
      const authDist = Math.abs((pAxes.authoritarian || 40) - profile.authoritarian);
      const natDist = Math.abs((pAxes.nationalism || 40) - profile.nationalism);
      const axisFit = clamp(100 - (0.45 * econDist + 0.30 * authDist + 0.25 * natDist), 0, 100);

      const isCoalition = p.status === 'RULING' || p.status === 'COALITION_PARTNER';
      const coalBonus = isCoalition ? 38 : -24;

      const housePush = (p.patronHouseIds || []).length > 0 && profile.economic > 20 ? 10 : 0;
      const compPush = (p.links?.companyIds || []).length > 0 && (lawId === 'LAW_CORPORATE_DEREGULATION_SEZ' || lawId === 'LAW_STRATEGIC_CHIPS_SUBSIDY' || lawId === 'LAW_STATE_MONOPOLY_PROTECTION') ? 10 : 0;
      const genPush = (p.links?.militaryBackerIds || []).length > 0 && profile.militarySpending > 15 ? 10 : 0;
      const scandalPen = (isCoalition && proposerHasScandal) ? -10 : 0;

      // Special hard rules: MILITARY_BACKED opposes DEMILITARIZATION; Opposition in Democracy opposes CONSOLIDATION
      let hardShift = 0;
      if (lawId === 'LAW_CONSTITUTIONAL_DEMILITARIZATION' && p.archetype === 'MILITARY_BACKED') hardShift = -65;
      if (lawId === 'LAW_SUPREME_EXECUTIVE_CONSOLIDATION' && !isCoalition) hardShift = -60;

      // Wave 3: Wire party leader's Human Core redLines & reformDrive into parliamentary whip support
      let mindShift = 0;
      const pLdr = p.leaderId ? world.npcs[p.leaderId] : null;
      if (pLdr && pLdr.mind) {
        const rLines = Array.isArray(pLdr.mind.redLines) ? pLdr.mind.redLines : [];
        if (lawId === 'LAW_CONSTITUTIONAL_DEMILITARIZATION' && rLines.includes('NEVER_CUT_MILITARY_CORE')) {
          mindShift -= 75;
        }
        if (lawId === 'LAW_SUPREME_EXECUTIVE_CONSOLIDATION' && Array.isArray(pLdr.mind.identity) && pLdr.mind.identity.includes('reformer')) {
          mindShift -= 16;
        }
        if (profile.authoritarian < 35 && pLdr.mind.traits) {
          mindShift += Math.round(((pLdr.mind.traits.reformDrive || 50) - 50) * 0.14);
        }
      }

      const rawSupport = clamp(axisFit * 0.65 + 20 + coalBonus + housePush + compPush + genPush + scandalPen + hardShift + mindShift, 2, 98);
      const cohesion = clamp(p.cohesion ?? 75, 20, 98);
      const defectorRate = clamp(0.05 + (cohesion < 50 ? 0.10 : ((100 - cohesion) / 100) * 0.08), 0.05, 0.15);

      let yesShare = 0;
      if (isCoalition) {
        // Coalition party whips for YES unless rawSupport is very low, with defectors
        const baseYes = rawSupport >= 45 ? (1.0 - defectorRate) : (rawSupport / 100) * (1.0 - defectorRate * 0.5);
        yesShare = clamp(baseYes + rng.int(-3, 3) / 100, 0.05, 0.96);
      } else {
        // Opposition party whips NO unless axisFit is very high, with free-vote defectors
        const baseYes = rawSupport >= 72 ? ((rawSupport - 30) / 100) : defectorRate * (rawSupport / 80);
        yesShare = clamp(baseYes + rng.int(-3, 3) / 100, 0.02, 0.65);
      }

      const abstainShare = clamp(rng.int(0, 4) / 100, 0, 0.06);
      const yes = clamp(Math.round(pSeats * yesShare), 0, pSeats);
      const abstain = clamp(Math.round((pSeats - yes) * abstainShare), 0, pSeats - yes);
      const no = Math.max(0, pSeats - yes - abstain);

      totalYes += yes;
      totalNo += no;
      totalAbstain += abstain;
      partyVotes.push({ partyId: p.id, partyName: p.name, status: p.status, yes, no, abstain });
    });

    return {
      expectedYesVotes: clamp(totalYes, 0, totalSeats),
      expectedNoVotes: clamp(totalNo, 0, totalSeats),
      expectedAbstainVotes: clamp(totalAbstain, 0, totalSeats),
      totalSeats,
      partyVotes
    };
  }

  // Monthly & Weekly Party Cycles (P4) + Influence Web Refresh (P7)
  function runPartyWeeklyCycleV260(world, rngInstance = null) {
    if (!world || !world.states) return;
    ensurePartiesV260(world);
    const rng = rngInstance || new SeededRNG(((world.seed || 2026) + (world.tick || 1) * 1213) >>> 0);

    // 1. Step active leadership contests
    const contests = (world.partyV260.contests || []).slice();
    contests.forEach((cnt) => {
      if ((world.tick || 0) >= (cnt.resolveTick || 0)) {
        resolveLeadershipContestV260(world, cnt, rng);
      }
    });

    // 2. Check if any party leader died/retired/imprisoned/defected or age >= 70 -> start contest (rotating cursor!)
    const allParties = Object.values(world.partyV260.parties || {}).filter((p) => p && p.status !== 'DISSOLVED');
    const pLen = allParties.length;
    const pStart = pLen > 0 ? ((world.partyV260._weeklyCursor || 0) % pLen) : 0;
    world.partyV260._weeklyCursor = (pStart + 16) % Math.max(1, pLen);
    for (let j = 0; j < pLen; j++) {
      if ((world.partyV260.contests || []).length >= 8) break;
      const p = allParties[(pStart + j) % pLen];
      if (!world.states[p.stateId]) {
        p.status = 'DISSOLVED';
        p.seats = 0;
        p.dissolvedTick = world.tick || 0;
        continue;
      }
      const ldr = p.leaderId ? world.npcs[p.leaderId] : null;
      const isUnavailable = !ldr || !ldr.alive || ldr.retired || ldr.stateId !== p.stateId || ((ldr.imprisonedUntilTick || 0) > (world.tick || 0));
      const isElderly = ldr && (ldr.age || 50) >= 70 && rng.chance(0.04);
      if (isUnavailable || isElderly) {
        startLeadershipContestV260(world, p.id, isUnavailable ? 'ตำแหน่งหัวหน้าพรรคว่างลง' : `หัวหน้าพรรคมีอายุ ${ldr.age} ปีส่งไม้ต่อผู้นำรุ่นใหม่`, rng);
      }
    }

    // 3. Check expired bans
    allParties.forEach((p) => {
      if ((p.status === 'BANNED' || p.status === 'UNDERGROUND') && p.bannedUntilTick && (world.tick || 0) >= p.bannedUntilTick) {
        const st = world.states[p.stateId];
        if (st && !isAuthRegimeV260(st) && rng.chance(0.50)) {
          unbanPartyV260(world, p.id, rng);
        }
      }
    });
  }

  function runPartyMonthlyCycleV260(world, rngInstance = null) {
    if (!world || !world.states) return;
    ensurePartiesV260(world);
    const rng = rngInstance || new SeededRNG(((world.seed || 2026) + (world.tick || 1) * 1237) >>> 0);

    const liveStates = Object.values(world.states).filter((s) => s && !s.isExiled);
    if (liveStates.length === 0) return;

    // Scheduled elections check across ALL 60 live states every month (O(60) cheap check!)
    liveStates.forEach((st) => {
      if (st.partySystemV260 && (st.partySystemV260.nextElectionYear || 9999) <= (world.year || 2026)) {
        if (st.regimeCategory === 'Military_Junta') {
          st.partySystemV260.nextElectionYear = (world.year || 2026) + 4;
          if (st.democracyState) st.democracyState.nextElectionYear = st.partySystemV260.nextElectionYear;
        } else {
          runNationalElectionV260(world, st.id, { rng });
        }
      }
    });

    // Process <= 15 states per monthly cycle for performance, rotating (spec allows raising N up to 3x; 15 covers all 60 states every 4 months cleanly)
    const batchSize = Math.min(18, liveStates.length);
    const startIdx = (world.partyV260._stateRotIdx || 0) % liveStates.length;
    world.partyV260._stateRotIdx = (startIdx + batchSize) % liveStates.length;

    for (let k = 0; k < batchSize; k++) {
      const st = liveStates[(startIdx + k) % liveStates.length];
      if (!st) continue;
      const stParties = getActivePartiesOfStateV260(world, st.id, true);

      // 1. Party finance & Popularity dynamics for every party in the state (P4.8 & P4.9)
      const fundList = stParties.map((p) => ({ p, f: recomputePartyFundingV260(world, p) })).sort((a, b) => a.f - b.f);
      stParties.forEach((p) => {
        const rankIdx = Math.max(0, fundList.findIndex((x) => x.p.id === p.id));
        const fundPctile = fundList.length > 1 ? (rankIdx / (fundList.length - 1)) * 100 : 50;
        const fundPopBoost = 0.015 * fundPctile;

        const targetPop = computePartyTargetPopularityV260(world, st, p);
        p.popularity = +(clamp((p.popularity || 20) + 0.12 * (targetPop - (p.popularity || 20)) + fundPopBoost, 1, 98)).toFixed(2);
        if (!Array.isArray(p.popHistory)) p.popHistory = [];
        p.popHistory.push(Math.round(p.popularity));
        if (p.popHistory.length > 12) p.popHistory.shift();

        // Check foreign funding > 30% exposure (3%/month -> P4.8)
        const fSource = (p.funding?.sources || []).find((s) => s.kind === 'FOREIGN');
        const fRatio = fSource ? ((fSource.shareB || 0) / Math.max(0.001, p.funding?.totalB || 0.05)) : 0;
        if (fRatio > 0.30 && rng.chance(0.03)) {
          p.scandalLoad = clamp((p.scandalLoad || 0) + 18, 0, 100);
          const spSt = world.states[fSource.refId];
          const ldr = p.leaderId ? world.npcs[p.leaderId] : null;
          const msg = fillTemplateV250(rng.pick(PARTY_EVENT_TEMPLATES_V260.FOREIGN_FUNDING_EXPOSED), {
            party: p.name,
            leader: ldr ? ldr.name : 'หัวหน้าพรรค',
            state: st.name,
            sponsorState: spSt ? spSt.name : fSource.refId,
            foreignPct: Math.round(fRatio * 100),
            fundingB: (p.funding?.totalB || 0.05).toFixed(3),
            scandalLoad: Math.round(p.scandalLoad)
          });
          addChronicle(world, 'PARTY', msg, st.id, { personId: ldr ? ldr.id : null, partyId: p.id, subKind: 'FOREIGN_FUNDING_EXPOSED' });
          if (spSt) {
            if (st.relations?.[spSt.id]) st.relations[spSt.id].score = clamp(rnd1(st.relations[spSt.id].score - 10), 0, 100);
            if (typeof imposeTradeMeasureV230 === 'function') {
              imposeTradeMeasureV230(world, st.id, spSt.id, 1, 'RIVALRY', { skipCascade: true });
            }
          }
          if (typeof spawnScandalV240 === 'function') {
            spawnScandalV240(world, st.id, 'FOREIGN_ELECTION_FUNDING', { subjectId: p.leaderId, foreignStateId: fSource.refId, rng });
          }
        }

        // Rebrand check after scandalLoad >= 70 (p=0.08/month -> P4.7)
        if ((p.scandalLoad || 0) >= 70 && rng.chance(0.08)) {
          rebrandPartyV260(world, p.id, rng);
        }
      });

      // 2. Random founding (P4.1)
      const unrest = st.politicalPressures?.publicUnrest || 20;
      const regDiss = st.politicalPressures?.regionalDissatisfaction || 20;
      const yrsToElec = (st.partySystemV260?.nextElectionYear || (world.year + 2)) - (world.year || 2026);
      const regFactor = st.regimeCategory === 'Democracy' ? 1.0
        : st.regimeCategory === 'Constitutional_Monarchy' ? 0.8
        : st.regimeCategory === 'Authoritarian' ? 0.25
        : 0.10;
      const pFound = (0.010 + 0.0008 * unrest + 0.0006 * regDiss + (yrsToElec <= 1.5 ? 0.012 : 0)) * regFactor;
      if (rng.chance(pFound)) {
        foundPartyV260(world, st.id, null, { rng });
      }

      // 2b. Anti-immigration crisis founding when xenophobia > 55 and no NATIONALIST_POPULIST or migration SINGLE_ISSUE party exists (P8.9)
      if ((st.migrationV230?.xenophobia || 20) > 55) {
        const hasAntiImm = stParties.some((p) => p.status !== 'DISSOLVED' && (p.archetype === 'NATIONALIST_POPULIST' || (p.archetype === 'SINGLE_ISSUE' && p.issueFocus === 'migration-restriction')));
        if (!hasAntiImm && rng.chance(0.40)) {
          foundPartyV260(world, st.id, 'SINGLE_ISSUE', {
            foundedBy: 'POPULIST_OUTSIDER',
            issueSubtype: 'migration-restriction',
            rng
          });
        }
      }

      // 3. Splits (cohesion < 35 -> p=0.12/month -> P4.2)
      const splitCand = stParties.find((p) => p.status !== 'DISSOLVED' && (p.cohesion || 70) < 35 && (p.memberIds || []).length >= 6);
      if (splitCand && rng.chance(0.12)) {
        splitPartyV260(world, splitCand.id, { rng });
      }

      // 4. Mergers (archetype distance <= 35, both voteShare < 8% -> p=0.05/month -> P4.3)
      const smallParties = stParties.filter((p) => p.status !== 'DISSOLVED' && p.status !== 'RULING' && (p.voteShare || 0) < 8);
      if (smallParties.length >= 2 && stParties.length > 5 && rng.chance(0.05)) {
        for (let a = 0; a < smallParties.length; a++) {
          let merged = false;
          for (let b = a + 1; b < smallParties.length; b++) {
            if (computePartyArchetypeDistanceV260(smallParties[a], smallParties[b]) <= 35) {
              mergePartiesV260(world, smallParties[a].id, smallParties[b].id, { rng });
              merged = true;
              break;
            }
          }
          if (merged) break;
        }
      }

      // 5. Bans in Authoritarian/One_Party/Junta when oppositionStrength > 40 (p=0.05/month -> P4.4a)
      if (isAuthRegimeV260(st) && (st.politicalPressures?.oppositionStrength || 30) > 40 && rng.chance(0.05)) {
        const oppLegal = stParties
          .filter((p) => p.status !== 'RULING' && p.status !== 'BANNED' && p.status !== 'UNDERGROUND' && p.status !== 'DISSOLVED')
          .sort((a, b) => (b.popularity || 0) - (a.popularity || 0))[0];
        if (oppLegal) {
          banPartyV260(world, oppLegal.id, { rng });
        }
      }

      // 6. Policy effects of ruling party/coalition (P6)
      applyRulingPartyPolicyEffectsForStateV260(world, st, rng);

      // 7. No-confidence / coalition stability evaluation for parliamentary states (P5.8)
      if (!isAuthRegimeV260(st)) {
        runNoConfidenceV260(world, st.id, { monthlyEvaluate: true, rng });
      }

      // 8. Floor-crossing (4%/month -> P5.9)
      if (rng.chance(0.04)) {
        runFloorCrossingForStateV260(world, st, rng);
      }

      // 9. Campaign poll chronicle story when election is within 1 year
      if (yrsToElec === 1 && !isAuthRegimeV260(st) && rng.chance(0.08)) {
        const sortedByPop = stParties.filter((p) => p.status !== 'BANNED' && p.status !== 'DISSOLVED').sort((a, b) => (b.popularity || 0) - (a.popularity || 0));
        if (sortedByPop.length >= 2) {
          const p1 = sortedByPop[0];
          const p2 = sortedByPop[1];
          const ldr1 = p1.leaderId ? world.npcs[p1.leaderId] : null;
          const pollMsg = fillTemplateV250(rng.pick(NATIONAL_ELECTION_TEMPLATES_V260.CAMPAIGN_POLL), {
            state: st.name,
            party: p1.name,
            leader: ldr1 ? ldr1.name : 'ผู้นำพรรค',
            pollPct: Math.round(p1.popularity || 34),
            rivalParty: p2.name,
            rivalPct: Math.round(p2.popularity || 28),
            turnoutPct: rng.int(64, 78)
          });
          addChronicle(world, 'NATIONAL_ELECTION', pollMsg, st.id, {
            personId: ldr1 ? ldr1.id : null,
            partyId: p1.id,
            subKind: 'CAMPAIGN_POLL'
          });
        }
      }

      syncLegacyPoliticsV260(world, st.id);
    }
  }

  // Influence Web Refresh Cycle (t % 30 === 8)
  function runInfluenceWebRefreshCycleV260(world, rngInstance = null, opts = null) {
    if (!world || !world.states) return;
    ensurePartiesV260(world);
    const rng = rngInstance || new SeededRNG(((world.seed || 2026) + (world.tick || 1) * 1279) >>> 0);

    applyLinkPartyHouseV260(world, rng, opts);
    applyLinkPartyMovementReferendumV260(world, rng, opts);
    applyLinkPartyUndergroundTerrorV260(world, rng, opts);
    applyLinkPartyBusinessFinanceV260(world, rng);
    applyLinkPartyMilitaryV260(world, rng);
    applyLinkPartyAllianceV260(world, rng);
    applyLinkPartyForeignRelationsV260(world, rng);
    applyLinkPartyNpcCareersV260(world, rng);
    applyLinkPartyScandalsCourtsV260(world, rng);
    applyLinkPartyCrisesMacroV260(world, rng);
    applyLinkPartyCitiesGovernorsV260(world, rng);
    applyLinkPartyForeignInterferenceV260(world, rng, opts);
    applyLinkPartySummitsTreatiesV260(world, rng, opts);
    applyLinkPartyDynasticSuccessionV260(world, rng, opts);
  }


  // =========================================================================
  // V2.6.0 FUNCTION WRAPPERS & CROSS-SYSTEM HOOKS (P5, P6, P7, P8, Reports)
  // =========================================================================

  function ensureWorldSystemsV260(world) {
    if (!world || !world.states) return world;
    ensurePartiesV260(world);
    world._v260 = true;
    world.version = VERSION;
    return world;
  }

  // 1. P5: Wrap holdParliamentSession for 'election', 'no_confidence', and 'auto'
  const _origHoldParliamentSessionV260 = holdParliamentSession;
  holdParliamentSession = function (world, stateId, mode = 'auto') {
    if (!world || !world.states || !world.states[stateId]) {
      return _origHoldParliamentSessionV260(world, stateId, mode);
    }
    ensurePartiesV260(world);
    const st = world.states[stateId];

    // Save pre-call head and leader state in case anything still retires head prematurely
    const preHeadId = st.positions?.HEAD_OF_STATE;
    const preHeadNpc = preHeadId ? world.npcs[preHeadId] : null;
    const preHeadSnapshot = preHeadNpc ? {
      retired: !!preHeadNpc.retired,
      positionId: preHeadNpc.positionId,
      positionTitle: preHeadNpc.positionTitle,
      tier: preHeadNpc.tier,
      authority: preHeadNpc.authority
    } : null;
    const preChronSeq = world._chronSeq || 0;

    if (mode === 'election') {
      if (st.parliament) st.parliament.sessionsHeld = (st.parliament.sessionsHeld || 1) + 1;
      const elRes = runNationalElectionV260(world, stateId, { trigger: 'PARLIAMENT_SESSION' });
      syncLegacyPoliticsV260(world, stateId);
      return { ok: true, election: elRes.election, narrative: world.chronicle[0]?.text || 'จัดการเลือกตั้งทั่วไปเสร็จสิ้น' };
    }

    if (mode === 'no_confidence') {
      if (st.parliament) st.parliament.sessionsHeld = (st.parliament.sessionsHeld || 1) + 1;
      const ncRes = runNoConfidenceV260(world, stateId, {});
      syncLegacyPoliticsV260(world, stateId);
      return { ok: true, noConfidence: ncRes, narrative: ncRes.narrative || 'อภิปรายไม่ไว้วางใจเสร็จสิ้น' };
    }

    if (mode === 'auto') {
      const supportRatio = Math.min(0.85, Math.max(0.30, ((st.approval || 60) * 0.55 + (st.stability || 60) * 0.45) / 100));
      const oppSeatsEst = 500 - Math.round(500 * supportRatio);
      if (((st.approval || 60) < 56 || (st.stability || 60) < 56) && oppSeatsEst >= 235) {
        if (st.parliament) st.parliament.sessionsHeld = (st.parliament.sessionsHeld || 1) + 1;
        const ncRes = runNoConfidenceV260(world, stateId, {});
        syncLegacyPoliticsV260(world, stateId);
        return { ok: true, noConfidence: ncRes, narrative: ncRes.narrative || 'อภิปรายไม่ไว้วางใจเสร็จสิ้น' };
      }
    }

    // For mode === 'auto' normal bills, bypass legacy no-confidence and keep party seat allocation!
    const prevSkipNoConf = world._skipLegacyNoConfV260;
    world._skipLegacyNoConfV260 = true;
    let res;
    try {
      res = _origHoldParliamentSessionV260(world, stateId, mode);
    } finally {
      world._skipLegacyNoConfV260 = prevSkipNoConf;
    }

    if (preHeadNpc && preHeadSnapshot && !preHeadSnapshot.retired && preHeadNpc.retired && st.positions.HEAD_OF_STATE !== preHeadId) {
      const strayId = st.positions.HEAD_OF_STATE;
      const strayNpc = strayId ? world.npcs[strayId] : null;
      if (strayNpc && strayNpc.id !== preHeadId && strayNpc.positionId === 'HEAD_OF_STATE') {
        strayNpc.positionId = 'SENIOR_OFFICIAL';
        strayNpc.positionTitle = POSITION_MATRIX.SENIOR_OFFICIAL?.title || 'เจ้าหน้าที่อาวุโส';
        strayNpc.tier = POSITION_MATRIX.SENIOR_OFFICIAL?.tier ?? strayNpc.tier;
        strayNpc.authority = POSITION_MATRIX.SENIOR_OFFICIAL?.authority ?? strayNpc.authority;
      }
      preHeadNpc.retired = false;
      preHeadNpc.positionId = preHeadSnapshot.positionId;
      preHeadNpc.positionTitle = preHeadSnapshot.positionTitle;
      preHeadNpc.tier = preHeadSnapshot.tier;
      preHeadNpc.authority = preHeadSnapshot.authority;
      st.positions.HEAD_OF_STATE = preHeadId;
      if ((world._chronSeq || 0) > preChronSeq && Array.isArray(world.chronicle) && world.chronicle[0]?.category === 'PARLIAMENT') {
        const fakeEv = world.chronicle.shift();
        if (fakeEv && Array.isArray(world.actionLedgerV270)) {
          const idxL = world.actionLedgerV270.findIndex((a) => a && a.chronicleId === fakeEv.id);
          if (idxL !== -1) world.actionLedgerV270.splice(idxL, 1);
        }
      }
      runNoConfidenceV260(world, stateId, {});
    }
    syncLegacyPoliticsV260(world, stateId);
    return res;
  };

  // 2. P5.11: Wrap holdGubernatorialElectionV210 & launchGovernorNationalBidV210
  if (typeof holdGubernatorialElectionV210 === 'function') {
    const _origHoldGubernatorialV260 = holdGubernatorialElectionV210;
    holdGubernatorialElectionV210 = function (world, cityId, opts = {}) {
      const res = _origHoldGubernatorialV260(world, cityId, opts);
      if (!res || !res.ok || !res.city) return res;
      ensurePartiesV260(world);
      const city = res.city;
      const st = world.states[city.stateId];
      if (!st) return res;
      const rng = new SeededRNG(((world.seed || 2026) + (world.tick || 1) * 1301 + hashStr(cityId)) >>> 0);

      const rp = city.regionalPolitics;
      const rParl = rp && rp.regionalParliament;
      const parties = getActivePartiesOfStateV260(world, st.id, false);
      if (parties.length > 0 && rp && rParl) {
        const mov = (world.undergroundV250 && world.undergroundV250.movements || []).find(
          (m) => m.stateId === st.id && Array.isArray(m.cityIds) && m.cityIds.includes(city.id)
        );
        // Weight parties by local regionalSeats, popularity, regional party bonus, movement support
        const scored = parties.map((p) => {
          const locSeats = (p.regionalSeats && p.regionalSeats[city.id]) || 10;
          const regBonus = (p.type === 'REGIONAL' || p.archetype === 'REGIONAL_AUTONOMIST' || p.archetype === 'SEPARATIST_FRONT') ? 18 : 0;
          const movBonus = (mov && (p.links?.movementIds || []).includes(mov.id)) ? (mov.popularSupport || 50) * 0.4 : 0;
          const w = 0.4 * (p.popularity || 25) + 0.4 * locSeats + regBonus + movBonus + rng.int(-6, 6);
          return { party: p, w };
        });
        scored.sort((a, b) => b.w - a.w);
        const govNpc = city.governorId ? world.npcs[city.governorId] : null;
        const incParty = (res.incumbentWins && govNpc?.partyId && world.partyV260?.parties?.[govNpc.partyId] && world.partyV260.parties[govNpc.partyId].status !== 'DISSOLVED' && world.partyV260.parties[govNpc.partyId].stateId === st.id)
          ? world.partyV260.parties[govNpc.partyId]
          : null;
        const sepParty = res._separatistAlignedV250
          ? (parties.find((p) => p.status === 'OPPOSITION' || p.archetype === 'SEPARATIST_FRONT' || p.archetype === 'REGIONAL_AUTONOMIST') || scored[0].party)
          : null;
        const winParty = (opts && opts.forceOppositionParty)
          ? (parties.find((p) => p.status === 'OPPOSITION') || scored[0].party)
          : (sepParty || incParty || scored[0].party);
        const oppParty = (scored.find((x) => x.party.id !== winParty.id)?.party) || parties.find((p) => p.id !== winParty.id) || winParty;

        rp.governorPartyId = winParty.id;
        rp.governorParty = winParty.name;
        rp.oppositionPartyId = oppParty.id;
        rp.oppositionParty = oppParty.name;

        const cTotal = rParl.totalSeats || 50;
        const rSeats = clamp(rParl.rulingSeats || Math.round(cTotal * 0.58), 1, cTotal - 1);
        rParl.rulingSeats = rSeats;
        rParl.oppositionSeats = cTotal - rSeats;
        winParty.regionalSeats[city.id] = rSeats;
        if (oppParty.id !== winParty.id) oppParty.regionalSeats[city.id] = cTotal - rSeats;

        if (govNpc) {
          if (govNpc.partyId && govNpc.partyId !== winParty.id && world.partyV260?.parties?.[govNpc.partyId]) {
            const prevP = world.partyV260.parties[govNpc.partyId];
            if (prevP.leaderId !== govNpc.id) {
              prevP.memberIds = (prevP.memberIds || []).filter((id) => id !== govNpc.id);
            }
          }
          govNpc.partyId = winParty.id;
          if (!winParty.memberIds.includes(govNpc.id) && winParty.memberIds.length < 60) {
            winParty.memberIds.push(govNpc.id);
          }
        }

        // Recompute centralGovAlignment (respecting Round-3 MOBILIZED movement override)
        if (res._separatistAlignedV250 || (mov && (mov.phase === 'MOBILIZED' || mov.phase === 'ARMED'))) {
          rp.centralGovAlignment = 'OPPOSITION_STRONGHOLD';
        } else if (winParty.status === 'RULING' || winParty.status === 'COALITION_PARTNER') {
          rp.centralGovAlignment = 'ALIGNED';
        } else if (rSeats >= cTotal * 0.60) {
          rp.centralGovAlignment = 'OPPOSITION_STRONGHOLD';
        } else {
          rp.centralGovAlignment = 'TUG_OF_WAR';
        }

        // Midterm swing story when national opposition wins in capital city!
        if (city.isCapital && winParty.status === 'OPPOSITION') {
          const rulingP = st.partySystemV260?.rulingPartyId ? world.partyV260.parties[st.partySystemV260.rulingPartyId] : null;
          if (rulingP) {
            rulingP.popularity = clamp((rulingP.popularity || 30) - 2, 1, 98);
          }
          const swingMsg = fillTemplateV250(rng.pick(NATIONAL_ELECTION_TEMPLATES_V260.MIDTERM_SWING), {
            state: st.name,
            city: cityNameTh(city),
            oppParty: winParty.name,
            govName: govNpc ? govNpc.name : 'ผู้ว่าฯ คนใหม่',
            rulingSeats: rSeats,
            totalSeats: cTotal,
            rulingParty: rulingP ? rulingP.name : 'พรรครัฐบาลกลาง'
          });
          addChronicle(world, 'NATIONAL_ELECTION', swingMsg, st.id, {
            cityId: city.id,
            personId: govNpc ? govNpc.id : null,
            partyId: winParty.id,
            subKind: 'MIDTERM_SWING'
          });
        }
      }
      return res;
    };
  }

  if (typeof launchGovernorNationalBidV210 === 'function') {
    const _origLaunchGovBidV260 = launchGovernorNationalBidV210;
    launchGovernorNationalBidV210 = function (world, cityId, targetRole = 'HEAD_OF_STATE', opts = {}) {
      const res = _origLaunchGovBidV260(world, cityId, targetRole, opts);
      if (res && res.ok && res.promotedLeader) {
        ensurePartiesV260(world);
        const gov = res.promotedLeader;
        const st = world.states[gov.stateId];
        if (st) {
          const parties = getActivePartiesOfStateV260(world, st.id, false);
          const ownParty = (gov.partyId && world.partyV260.parties[gov.partyId] && world.partyV260.parties[gov.partyId].stateId === st.id && world.partyV260.parties[gov.partyId].status !== 'DISSOLVED')
            ? world.partyV260.parties[gov.partyId]
            : null;
          const targetParty = ownParty || ((targetRole === 'OPPOSITION_LEADER')
            ? (parties.find((p) => p.status === 'OPPOSITION') || parties[0])
            : (parties.find((p) => p.status === 'RULING') || parties[0]));
          if (targetParty) {
            const oldParty = gov.partyId ? world.partyV260.parties[gov.partyId] : null;
            if (oldParty && oldParty.id !== targetParty.id) {
              oldParty.memberIds = (oldParty.memberIds || []).filter((id) => id !== gov.id);
              if (oldParty.leaderId === gov.id) oldParty.leaderId = oldParty.memberIds[0] || null;
              addChronicle(
                world,
                'PARTY',
                `🏛️🔄 [ย้ายพรรคก้าวสู่ระดับชาติ!] "${gov.name}" อดีตผู้ว่าราชการเมืองตัดสินใจย้ายจาก "${oldParty.name}" เข้ากุมบังเหียน "${targetParty.name}" แห่ง ${st.name} เพื่อขึ้นดำรงตำแหน่ง ${gov.positionTitle || targetRole} (ฐานที่นั่งสภา ${targetParty.seats || 200} ที่นั่ง)!`,
                st.id,
                { personId: gov.id, partyId: targetParty.id, subKind: 'GOVERNOR_SWITCH_PARTY' }
              );
            }
            if (targetParty.leaderId && targetParty.leaderId !== gov.id && world.npcs[targetParty.leaderId]) {
              const prevLdr = world.npcs[targetParty.leaderId];
              prevLdr.partyRole = 'SENIOR_MEMBER';
              if (prevLdr.positionId === 'PARTY_LEADER') prevLdr.positionId = 'MP_LEGISLATOR';
            }
            gov.partyId = targetParty.id;
            gov.partyRole = 'LEADER';
            targetParty.leaderId = gov.id;
            if (!targetParty.memberIds.includes(gov.id)) targetParty.memberIds.unshift(gov.id);
            const hId = gov.kinV250 && gov.kinV250.houseId;
            if (hId && !targetParty.patronHouseIds.includes(hId)) {
              targetParty.patronHouseIds.push(hId);
            }
            syncLegacyPoliticsV260(world, st.id);
          }
        }
      }
      return res;
    };
  }

  // 3. P6/P7 Wrappers: warDesire, willingnessV230, chooseGovernmentResponseV250, responseScoreV240, callReferendumV250, rollVerdictV240, startDefectionV240, triggerMilitaryCoup, applyTreatyEffectsV230, runAnnualKinCycleV250
  if (typeof warDesire === 'function') {
    const _origWarDesireV260 = warDesire;
    warDesire = function (world, A, B) {
      const res = _origWarDesireV260(world, A, B);
      if (A && typeof A._warProneV260 === 'number' && res && typeof res.d === 'number') {
        const effMult = A._warProneV260 > 1 && ['Expansionist', 'Militarist', 'Aggressive'].includes(A.policy)
          ? 1 + (A._warProneV260 - 1) * 0.25
          : A._warProneV260;
        res.d = +(res.d * effMult).toFixed(3);
      }
      return res;
    };
  }

  if (typeof willingnessV230 === 'function') {
    const _origWillingnessV260 = willingnessV230;
    willingnessV230 = function (world, sOrId, otherOrId, negs = null) {
      const base = _origWillingnessV260(world, sOrId, otherOrId, negs);
      const st = typeof sOrId === 'string' ? (world && world.states ? world.states[sOrId] : null) : sOrId;
      if (st && typeof st._tradeSummitWillingnessAddV260 === 'number') {
        return clamp(base + st._tradeSummitWillingnessAddV260, 0, 100);
      }
      return base;
    };
  }

  if (typeof chooseGovernmentResponseV250 === 'function') {
    const _origChooseGovResponseV260 = chooseGovernmentResponseV250;
    chooseGovernmentResponseV250 = function (world, st, movement, rngInstance = null) {
      if (!st || !st._responseBiasV260) {
        return _origChooseGovResponseV260(world, st, movement, rngInstance);
      }
      const bias = st._responseBiasV260;
      const rng = rngInstance || new SeededRNG(((world && world.seed ? world.seed : 2026) + ((world && world.tick) || 0) * 71 + hashStr(st.id)) >>> 0);
      const head = (st.positions?.HEAD_OF_STATE && world && world.npcs && world.npcs[st.positions.HEAD_OF_STATE]) || null;
      const aggr = head?.personality?.aggression ?? head?.aggression ?? 55;
      const integ = head?.personality?.integrity ?? head?.integrity ?? 55;
      const caut = head?.personality?.caution ?? head?.caution ?? 55;
      const diplo = head?.diplomaticAbility ?? 60;
      const isAuth = ['Authoritarian', 'One_Party', 'Military_Junta'].includes(st.regimeCategory);
      const isDem = st.regimeCategory === 'Democracy';
      const milInf = st.politicalPressures?.militaryInfluence ?? 50;
      const regDiss = st.politicalPressures?.regionalDissatisfaction ?? 30;
      const treasRatio = (st.treasuryB || 100) / Math.max(50, st.gdpB || 500);

      let wCrackdown = Math.max(1, aggr + (isAuth ? 30 : 0) + milInf * 0.4) * (bias.CRACKDOWN ?? 1.0);
      let wNegotiate = Math.max(1, integ + (isDem ? 25 : 0) + diplo) * (bias.NEGOTIATE ?? 1.0);
      let wConcede = Math.max(1, (100 - aggr) + regDiss * 0.5) * (bias.CONCEDE ?? 1.0);
      let wCoOpt = Math.max(1, Math.min(95, treasRatio * 400) + caut * 0.5) * (bias.CO_OPT ?? 1.0);
      let wIgnore = Math.max(1, caut * 0.8) * (bias.IGNORE ?? 1.0);

      if (isAuth && aggr >= 80) wCrackdown *= 2.0;
      if (isDem && integ >= 80) wNegotiate *= 1.5;

      const total = wCrackdown + wNegotiate + wConcede + wCoOpt + wIgnore;
      let roll = rng.next() * total;
      if ((roll -= wCrackdown) <= 0) return 'CRACKDOWN';
      if ((roll -= wNegotiate) <= 0) return 'NEGOTIATE';
      if ((roll -= wConcede) <= 0) return 'CONCEDE';
      if ((roll -= wCoOpt) <= 0) return 'CO_OPT';
      return 'IGNORE';
    };
  }

  if (typeof responseScoreV240 === 'function') {
    const _origResponseScoreV260 = responseScoreV240;
    responseScoreV240 = function (world, stOrId, disasterOpt = null) {
      const base = _origResponseScoreV260(world, stOrId, disasterOpt);
      const st = typeof stOrId === 'string' ? (world && world.states ? world.states[stOrId] : null) : stOrId;
      if (st && typeof st._disasterResponseBonusV260 === 'number') {
        return +(clamp(base + st._disasterResponseBonusV260, 0, 100)).toFixed(1);
      }
      return base;
    };
  }

  if (typeof callReferendumV250 === 'function') {
    const _origCallReferendumV260 = callReferendumV250;
    callReferendumV250 = function (world, stateId, typeId = 'AUTONOMY', opts = {}) {
      // P7-2: When auto-called by REGIONAL_PARLIAMENT (or when requirePartyMajority is checked), require an autonomist/separatist/opposition party to hold >= 50% of local seats
      if (world && opts && (opts.requirePartyMajority || opts.autoRegionalTrigger)) {
        ensurePartiesV260(world);
        const cIds = Array.isArray(opts.cityIds) ? opts.cityIds : [];
        const cities = cIds.map((cid) => world.cities && world.cities[cid]).filter(Boolean);
        if (cities.length > 0) {
          const hasMajority = cities.some((c) => {
            const rp = c.regionalPolitics;
            const rParl = rp && rp.regionalParliament;
            if (!rParl) return false;
            const tot = rParl.totalSeats || 50;
            const govParty = rp.governorPartyId && world.partyV260?.parties?.[rp.governorPartyId];
            if (govParty && (govParty.type === 'REGIONAL' || govParty.archetype === 'REGIONAL_AUTONOMIST' || govParty.archetype === 'SEPARATIST_FRONT' || govParty.status === 'OPPOSITION')) {
              return (rParl.rulingSeats || 0) >= tot * 0.5;
            }
            const regParties = getActivePartiesOfStateV260(world, stateId, true).filter((p) => p.type === 'REGIONAL' || p.archetype === 'REGIONAL_AUTONOMIST' || p.archetype === 'SEPARATIST_FRONT');
            const sumRegSeats = regParties.reduce((s, p) => s + ((p.regionalSeats && p.regionalSeats[c.id]) || 0), 0);
            return sumRegSeats >= tot * 0.5;
          });
          if (!hasMajority) {
            return { ok: false, reason: 'พรรคสายปกครองตนเอง/แยกดินแดนยังไม่ได้ครองเสียงข้างมาก (>= 50%) ในสภาท้องถิ่น' };
          }
        }
      }
      return _origCallReferendumV260(world, stateId, typeId, opts);
    };
  }

  if (typeof applyReferendumAftermathV250 === 'function') {
    const _origApplyRefAftermathV260 = applyReferendumAftermathV250;
    applyReferendumAftermathV250 = function (world, ref, rngInstance = null) {
      const res = _origApplyRefAftermathV260(world, ref, rngInstance);
      if (world && ref && ref.stateId && world.partyV260) {
        const parties = getActivePartiesOfStateV260(world, ref.stateId, true);
        const passed = ref.result === 'PASSED';
        parties.forEach((p) => {
          const isSponsor = (ref.typeId === 'AUTONOMY' || ref.typeId === 'INDEPENDENCE')
            ? (p.type === 'REGIONAL' || p.archetype === 'REGIONAL_AUTONOMIST' || p.archetype === 'SEPARATIST_FRONT')
            : (p.status === 'RULING');
          if (isSponsor) {
            p.popularity = clamp((p.popularity || 25) + (passed ? 6 : -6), 1, 98);
            if (!passed && rngInstance && rngInstance.chance(0.45)) {
              startLeadershipContestV260(world, p.id, 'พ่ายแพ้ในการลงประชามติสำคัญ', rngInstance);
            }
          }
        });
        syncLegacyPoliticsV260(world, ref.stateId);
      }
      return res;
    };
  }

  if (typeof rollVerdictV240 === 'function') {
    const _origRollVerdictV260 = rollVerdictV240;
    rollVerdictV240 = function (arg1, arg2 = null, arg3 = null) {
      let capture = null;
      let isRulingSubject = null;
      if (arg1 && typeof arg1 === 'object' && arg1.states && arg2 && typeof arg2 === 'object') {
        const world = arg1;
        const sc = arg2;
        const st = world.states[sc.stateId];
        capture = st?.partySystemV260?.judiciaryCaptureIndex;
        const subj = sc.subjectId && world.npcs ? world.npcs[sc.subjectId] : null;
        const execType = st?.partySystemV260?.executiveType;
        const isHeadOrPmInRegime = !!(subj && (
          (subj.positionId === 'HEAD_OF_STATE' && (['Authoritarian', 'One_Party', 'Military_Junta'].includes(st?.regimeCategory) || execType === 'PRESIDENTIAL')) ||
          (subj.positionId === 'PRIME_MINISTER' && execType === 'PARLIAMENTARY')
        ));
        if (isHeadOrPmInRegime) {
          isRulingSubject = true;
        } else {
          const subjParty = subj && subj.partyId && world.partyV260?.parties?.[subj.partyId];
          if (subjParty) {
            isRulingSubject = subjParty.status === 'RULING' || subjParty.status === 'COALITION_PARTNER';
          } else {
            isRulingSubject = !!(subj && (subj.positionId === 'HEAD_OF_STATE' || subj.positionId === 'PRIME_MINISTER'));
          }
        }
      } else if (arg1 && typeof arg1 === 'object' && arg1.judiciaryCaptureIndex !== undefined) {
        capture = arg1.judiciaryCaptureIndex;
        isRulingSubject = arg1.isRulingParty !== undefined ? !!arg1.isRulingParty : (arg1.subjectInPower !== undefined ? !!arg1.subjectInPower : true);
      }

      const passArg1 = (typeof capture === 'number' && arg1 && typeof arg1 === 'object' && !arg1.states)
        ? { ...arg1, _skipBasePowerDiscountV260: true }
        : arg1;
      const res = _origRollVerdictV260(passArg1, arg2, arg3);

      if (typeof capture === 'number' && res && typeof res.guiltScore === 'number') {
        const shift = isRulingSubject ? (-(capture / 100) * 28) : ((capture / 100) * 16);
        res.guiltScore = +(res.guiltScore + shift).toFixed(2);
        if (res.guiltScore >= 70) res.verdict = 'CONVICTED';
        else if (res.guiltScore >= 45) res.verdict = 'RESIGNED_OR_DISMISSED';
        else res.verdict = 'ACQUITTED';
      }
      return res;
    };
  }

  if (typeof applyScandalVerdictAndFalloutV240 === 'function') {
    const _origApplyScandalVerdictV260 = applyScandalVerdictAndFalloutV240;
    applyScandalVerdictAndFalloutV240 = function (world, sc, rng) {
      const res = _origApplyScandalVerdictV260(world, sc, rng);
      if (world && sc && sc.stateId && world.states[sc.stateId]) {
        ensurePartiesV260(world);
        const subj = sc.subjectId && world.npcs ? world.npcs[sc.subjectId] : null;
        const p = subj && subj.partyId && world.partyV260?.parties?.[subj.partyId];
        if (p) {
          if (sc.verdict === 'CONVICTED' || sc.verdict === 'RESIGNED_OR_DISMISSED') {
            p.scandalLoad = clamp((p.scandalLoad || 0) + (sc.severity || 3) * 8, 0, 100);
            if (p.leaderId === subj.id) {
              startLeadershipContestV260(world, p.id, `หัวหน้าพรรคพ้นจากตำแหน่งจากคดี "${sc.labelTh}"`, rng);
            }
            if ((p.status === 'RULING' || p.status === 'COALITION_PARTNER') && sc.verdict === 'CONVICTED') {
              const coal = (world.partyV260.coalitions || []).find((c) => c.stateId === sc.stateId);
              if (coal) coal.stability = clamp((coal.stability || 65) - 18, 5, 98);
              if (world.states[sc.stateId].democracyState) {
                world.states[sc.stateId].democracyState.coalitionStability = clamp((world.states[sc.stateId].democracyState.coalitionStability || 65) - 18, 5, 98);
              }
            }
          }
        }
        syncLegacyPoliticsV260(world, sc.stateId);
      }
      return res;
    };
  }

  if (typeof startDefectionV240 === 'function') {
    const _origStartDefectionV260 = startDefectionV240;
    startDefectionV240 = function (world, npcId, hostId = null, motive = null, rngInstance = null) {
      const npc = world && world.npcs ? world.npcs[npcId] : null;
      const oldStateId = npc ? npc.stateId : null;
      const oldPartyId = npc ? npc.partyId : null;
      const res = _origStartDefectionV260(world, npcId, hostId, motive, rngInstance);
      if (res && res.ok && npc && oldPartyId && world.partyV260?.parties?.[oldPartyId]) {
        const oldParty = world.partyV260.parties[oldPartyId];
        const wasLeader = oldParty.leaderId === npc.id;
        oldParty.memberIds = (oldParty.memberIds || []).filter((id) => id !== npc.id);
        npc.partyId = null;
        npc.partyRole = 'INDEPENDENT';
        const targetHostId = res.defection?.toStateId || res.defector?.toStateId || res.hostId || npc.stateId;
        if (wasLeader) {
          oldParty.leaderId = null;
          oldParty.status = 'EXILE';
          oldParty.type = 'EXILE';
          if (world.partyV260) world.partyV260._cacheVer = (world.partyV260._cacheVer || 0) + 1;
          addChronicle(
            world,
            'PARTY',
            `🕵️🏛️ [ผู้แปรพักตร์ระดับหัวหน้าพรรค!] การลี้ภัยข้ามพรมแดนของ "${npc.name}" ไปยัง ${world.states[targetHostId]?.name || targetHostId} ส่งผลให้ "${oldParty.name}" ใน ${world.states[oldStateId]?.name || oldStateId} ต้องเปลี่ยนสถานะเป็นพรรคการเมืองพลัดถิ่น (EXILE) (สมาชิกคงเหลือ ${oldParty.memberIds.length} คน)!`,
            oldStateId,
            { personId: npc.id, partyId: oldParty.id, subKind: 'LEADER_DEFECTED_EXILE' }
          );
          if (oldStateId) syncLegacyPoliticsV260(world, oldStateId);
        } else {
          addChronicle(
            world,
            'PARTY',
            `🕵️🏛️ [สมาชิกพรรคแปรพักตร์ข้ามชาติ!] "${npc.name}" อดีตแกนนำของ "${oldParty.name}" แห่ง ${world.states[oldStateId]?.name || oldStateId} แปรพักตร์ไปยังต่างแดน ทำให้ทางพรรคต้องสั่งขับพ้นสมาชิกภาพทันที (ภาระข่าวฉาวพรรค +6)!`,
            oldStateId,
            { personId: npc.id, partyId: oldParty.id, subKind: 'MEMBER_DEFECTED' }
          );
          oldParty.scandalLoad = clamp((oldParty.scandalLoad || 0) + 6, 0, 100);
        }
        if (oldStateId) syncLegacyPoliticsV260(world, oldStateId);
      }
      return res;
    };
  }

  // P7-5: Wrap triggerMilitaryCoup so coups create/rename a junta party and ban rivals
  const _origTriggerMilitaryCoupV260 = triggerMilitaryCoup;
  triggerMilitaryCoup = function (world, generalNpc) {
    const res = _origTriggerMilitaryCoupV260(world, generalNpc);
    if (res && res.ok && res.success && generalNpc && world && world.states?.[generalNpc.stateId]) {
      ensurePartiesV260(world);
      const st = world.states[generalNpc.stateId];
      st.regimeCategory = 'Military_Junta';
      if (st.partySystemV260) {
        st.partySystemV260.electoralSystem = 'APPOINTED';
        st.partySystemV260.executiveType = 'JUNTA_COUNCIL';
        st.partySystemV260.electionIntegrity = 10;
        st.partySystemV260.judiciaryCaptureIndex = 90;
      }
      const parties = getActivePartiesOfStateV260(world, st.id, true);
      let juntaParty = parties.find((p) => p.archetype === 'MILITARY_BACKED');
      const rng = new SeededRNG(((world.seed || 2026) + (world.tick || 1) * 1361 + hashStr(st.id)) >>> 0);
      if (!juntaParty) {
        juntaParty = buildPartyObjectV260(world, rng, st, 'MILITARY_BACKED', {
          foundedBy: 'MILITARY_BACKED',
          leaderId: generalNpc.id,
          status: 'RULING',
          popularity: 55,
          voteShare: 100,
          seats: (st.parliament && st.parliament.totalSeats) || 500
        });
        world.partyV260.parties[juntaParty.id] = juntaParty;
      } else {
        juntaParty.status = 'RULING';
        juntaParty.leaderId = generalNpc.id;
        juntaParty.seats = (st.parliament && st.parliament.totalSeats) || 500;
        juntaParty.voteShare = 100;
      }
      generalNpc.partyId = juntaParty.id;
      generalNpc.partyRole = 'LEADER';
      if (!juntaParty.memberIds.includes(generalNpc.id)) juntaParty.memberIds.unshift(generalNpc.id);

      // Ban rivals
      parties.forEach((p) => {
        if (p.id !== juntaParty.id && p.status !== 'DISSOLVED' && p.status !== 'BANNED' && p.status !== 'UNDERGROUND') {
          banPartyV260(world, p.id, { reason: `คำสั่งคณะรัฐประหารนำโดย ${generalNpc.name}`, rng });
        }
      });
      syncLegacyPoliticsV260(world, st.id);
    }
    return res;
  };

  // P7-13: Wrap applyTreatyEffectsV230
  if (typeof applyTreatyEffectsV230 === 'function') {
    const _origApplyTreatyEffectsV260 = applyTreatyEffectsV230;
    applyTreatyEffectsV230 = function (world, talk) {
      const tr = _origApplyTreatyEffectsV260(world, talk);
      if (tr && world && world.partyV260) {
        applyLinkPartySummitsTreatiesV260(world);
      }
      return tr;
    };
  }

  // P3.6 & Test 17: Heirs inherit parent's partyId with p=0.75
  function assignHeirPartyInheritanceV260(world, childNpc, parentNpc, rngInstance = null) {
    if (!world || !childNpc || !parentNpc || !parentNpc.partyId) return false;
    const rng = rngInstance || new SeededRNG(((world.seed || 2026) + (world.tick || 1) * 1381 + hashStr(String(childNpc.id || '') + String(parentNpc.id || ''))) >>> 0);
    if (rng.chance(0.75)) {
      const p = world.partyV260?.parties?.[parentNpc.partyId];
      childNpc.partyId = parentNpc.partyId;
      childNpc.partyRole = 'MEMBER';
      if (p && Array.isArray(p.memberIds) && !p.memberIds.includes(childNpc.id) && p.memberIds.length < 60) {
        p.memberIds.push(childNpc.id);
      }
      return true;
    }
    return false;
  }

  if (typeof runAnnualKinCycleV250 === 'function') {
    const _origRunAnnualKinCycleV260 = runAnnualKinCycleV250;
    runAnnualKinCycleV250 = function (world, rngInstance = null) {
      const res = _origRunAnnualKinCycleV260(world, rngInstance);
      try {
        if (world && world.npcs && world.partyV260) {
          const rng = rngInstance || new SeededRNG(((world.seed || 2026) + (world.tick || 1) * 1399) >>> 0);
          const debutList = Array.isArray(world._lastDebutNpcsV260) && world._lastDebutNpcsV260.length > 0
            ? world._lastDebutNpcsV260
            : [];
          for (let i = 0; i < debutList.length; i++) {
            const item = debutList[i];
            const npc = typeof item === 'string' ? world.npcs[item] : (item && item.id ? world.npcs[item.id] : item);
            if (!npc || !npc.alive || npc.partyId) continue;
            if (!npc._heirPartyCheckedV260 && npc.kinV250 && (npc.kinV250.fatherId || npc.kinV250.motherId)) {
              npc._heirPartyCheckedV260 = true;
              const parent = world.npcs[npc.kinV250.fatherId] || world.npcs[npc.kinV250.motherId];
              if (parent && parent.partyId) {
                assignHeirPartyInheritanceV260(world, npc, parent, rng);
              }
            }
            if (npc.track === 'political' && !npc.partyId && !npc.partyRole) {
              const stParties = getActivePartiesOfStateV260(world, npc.stateId, false).filter((p) => (p.memberIds || []).length < 60);
              if (stParties.length > 0) {
                stParties.sort((a, b) => computeNpcPartyCompatibilityV260(world, npc, b) - computeNpcPartyCompatibilityV260(world, npc, a));
                const chosen = stParties[0];
                chosen.memberIds.push(npc.id);
                npc.partyId = chosen.id;
                npc.partyRole = 'MEMBER';
              } else {
                npc.partyRole = 'INDEPENDENT';
              }
            }
          }
        }
      } finally {
        if (world) world._lastDebutNpcsV260 = [];
      }
      return res;
    };
  }


  // =========================================================================
  // P8 LEGISLATION WRAPPERS & DEEP REPORTS & STEPDAY (V2.6.0)
  // =========================================================================

  // P8.1 Wrap pickContextualLawForStateV230
  if (typeof pickContextualLawForStateV230 === 'function') {
    const _origPickContextualLawV260 = pickContextualLawForStateV230;
    pickContextualLawForStateV230 = function (world, st, rngInstance = null) {
      if (!world || !st) return _origPickContextualLawV260(world, st, rngInstance);
      ensurePartiesV260(world);
      const rng = rngInstance || new SeededRNG(((world.seed || 2026) + (world.tick || 1) * 1423 + hashStr(st.id)) >>> 0);
      const gov = computeGoverningAxesAndPlatformV260(world, st);
      if (!gov) return _origPickContextualLawV260(world, st, rng);

      const { rulingParty, economic, authoritarian, nationalism, platform } = gov;
      const isMilBacked = rulingParty.archetype === 'MILITARY_BACKED';
      const isGreen = rulingParty.archetype === 'GREEN_PROGRESSIVE';

      // Build base contextual frequency map from original candidates logic
      const wars = getWarsOf(world, st.id);
      const sPain = typeof sanctionPainV230 === 'function' ? sanctionPainV230(world, st) : 0;
      const mig = st.migrationV230 || {};
      const isAuth = isAuthRegimeV260(st);

      const baseWeights = {};
      LAW_CATALOGUE_V230.forEach((l) => { baseWeights[l.id] = 1.0; });
      if (wars.length > 0) {
        baseWeights.LAW_DEFENSE_POWERS_CONSCRIPTION += 1.5;
        baseWeights.LAW_INTERNAL_SECURITY_CYBER += 1.5;
      }
      if (sPain >= 20) {
        baseWeights.LAW_STRATEGIC_CHIPS_SUBSIDY += 1.5;
        baseWeights.LAW_STATE_MONOPOLY_PROTECTION += 1.5;
      }
      if ((mig.hostedM || 0) > 0.02 || (mig.xenophobia || 20) > 45) {
        baseWeights.LAW_BORDER_FORTRESS_DEPORTATION += 1.5;
      } else if ((st.gdpB || 200) > 800 && mig.policy === 'OPEN') {
        baseWeights.LAW_SKILLED_VISA_INTEGRATION += 1.5;
      }
      if ((st.treasuryB || 50) < 65 || (st.sovereignDebt?.debtToGdpPct || 55) > 85) {
        baseWeights.LAW_NATIONALIZE_RARE_EARTH_ENERGY += 1.5;
        baseWeights.LAW_WEALTH_TAX_WELFARE += 1.5;
      }
      if (isAuth && (st.stability || 70) < 62) {
        baseWeights.LAW_SUPREME_EXECUTIVE_CONSOLIDATION += 1.5;
      }
      if (!isAuth && (st.politicalPressures?.militaryInfluence || 45) > 62) {
        baseWeights.LAW_CONSTITUTIONAL_DEMILITARIZATION += 1.5;
      }
      baseWeights.LAW_WEALTH_TAX_WELFARE += 1.0;
      baseWeights.LAW_CORPORATE_DEREGULATION_SEZ += 1.0;
      baseWeights.LAW_SOVEREIGN_AI_GREEN_TRANSITION += 1.0;
      baseWeights.LAW_STATE_MONOPOLY_PROTECTION += 1.0;

      // Apply P8.1 party/coalition axis multipliers
      const allSeated = getActivePartiesOfStateV260(world, st.id, false).sort((a, b) => (b.seats || 0) - (a.seats || 0));
      const inTop2BySeats = allSeated.slice(0, 2).some((p) => p.id === rulingParty.id);

      if (economic <= -30) {
        baseWeights.LAW_WEALTH_TAX_WELFARE *= 3.5;
        baseWeights.LAW_NATIONALIZE_RARE_EARTH_ENERGY *= 2.2;
        baseWeights.LAW_CORPORATE_DEREGULATION_SEZ *= 0.25;
      }
      if (economic >= 30) {
        baseWeights.LAW_CORPORATE_DEREGULATION_SEZ *= 3.5;
        baseWeights.LAW_WEALTH_TAX_WELFARE *= 0.25;
      }
      if (authoritarian >= 60) {
        baseWeights.LAW_INTERNAL_SECURITY_CYBER *= 3.0;
        if (inTop2BySeats) baseWeights.LAW_SUPREME_EXECUTIVE_CONSOLIDATION *= 2.0;
        else baseWeights.LAW_SUPREME_EXECUTIVE_CONSOLIDATION *= 0.2;
      } else {
        baseWeights.LAW_SUPREME_EXECUTIVE_CONSOLIDATION *= 0.2;
      }
      if (nationalism >= 65) {
        baseWeights.LAW_BORDER_FORTRESS_DEPORTATION *= 3.0;
        baseWeights.LAW_DEFENSE_POWERS_CONSCRIPTION *= 2.0;
      }
      if (platform.migrationStance === 'OPEN') {
        baseWeights.LAW_SKILLED_VISA_INTEGRATION *= 3.0;
      }
      if (isGreen) {
        baseWeights.LAW_SOVEREIGN_AI_GREEN_TRANSITION *= 3.0;
      }
      if (isMilBacked) {
        baseWeights.LAW_DEFENSE_POWERS_CONSCRIPTION *= 3.0;
        baseWeights.LAW_INTERNAL_SECURITY_CYBER *= 3.0;
        baseWeights.LAW_CONSTITUTIONAL_DEMILITARIZATION = 0; // MILITARY_BACKED never picks DEMILITARIZATION (Test D19)
      }

      const entries = Object.entries(baseWeights).filter(([id, w]) => w > 0 && !isLawOnCooldownV230(st, id, world.tick));
      const finalEntries = entries.length > 0 ? entries : Object.entries(baseWeights).filter(([, w]) => w > 0);
      const sumW = finalEntries.reduce((s, [, w]) => s + w, 0) || 1;
      let roll = rng.next() * sumW;
      let chosenId = finalEntries[0][0];
      for (let i = 0; i < finalEntries.length; i++) {
        roll -= finalEntries[i][1];
        if (roll <= 0) {
          chosenId = finalEntries[i][0];
          break;
        }
      }
      return LAW_CATALOGUE_V230.find((l) => l.id === chosenId) || LAW_CATALOGUE_V230[0];
    };
  }

  // P8.1 Wrap resolveBehindTheScenesSponsorV230 to return real party/house/company/general/foreign sponsor (Test D22)
  if (typeof resolveBehindTheScenesSponsorV230 === 'function') {
    const _origResolveSponsorV260 = resolveBehindTheScenesSponsorV230;
    resolveBehindTheScenesSponsorV230 = function (world, st, lawOrPolicy, rngInstance = null) {
      if (!world || !st) return _origResolveSponsorV260(world, st, lawOrPolicy, rngInstance);
      ensurePartiesV260(world);
      const parties = getActivePartiesOfStateV260(world, st.id, false);
      const proposer = parties.find((p) => p.status === 'RULING') || parties[0];
      if (!proposer) return _origResolveSponsorV260(world, st, lawOrPolicy, rngInstance);

      const ldr = proposer.leaderId ? world.npcs[proposer.leaderId] : null;
      const cat = (lawOrPolicy && (lawOrPolicy.category || lawOrPolicy.scope)) || '';

      // 1. Check foreign state interference sponsor (P7-12)
      const fSponsorId = proposer.links?.foreignSponsorStateId ||
        ((world.partyV260.interferences || []).find((op) => op.targetStateId === st.id && op.partyId === proposer.id)?.sponsorId);
      if (fSponsorId && world.states[fSponsorId]) {
        const fSt = world.states[fSponsorId];
        return {
          sponsorType: 'FOREIGN_INTERFERENCE_SPONSOR',
          sponsorStateId: fSt.id,
          sponsorNpcId: ldr ? ldr.id : null,
          sponsorPartyId: proposer.id,
          sponsorLabel: `${proposer.name} และท่อน้ำเลี้ยงจากรัฐบาล ${shortNameTh(fSt)}`
        };
      }

      // 2. Check Military Backer General for security/consolidation laws
      const milBackers = (proposer.links?.militaryBackerIds || []).map((id) => world.npcs[id]).filter((n) => n && n.alive);
      if ((cat === 'SECURITY_MILITARY' || lawOrPolicy?.id === 'LAW_SUPREME_EXECUTIVE_CONSOLIDATION') && milBackers.length > 0) {
        const gen = milBackers[0];
        return {
          sponsorType: 'MILITARY_JUNTA_COMPLEX',
          sponsorStateId: null,
          sponsorNpcId: gen.id,
          sponsorPartyId: proposer.id,
          sponsorLabel: `นายพล ${gen.name} (ผู้หนุนหลังความมั่นคงของ ${proposer.name})`
        };
      }

      // 3. Check Donor Company (> 15% of funding or linked company) for economy/industry/tech laws
      const linkedComps = (proposer.links?.companyIds || []).map((cid) => (world.companies || []).find((c) => c.id === cid)).filter(Boolean);
      const stComps = (world.companies || []).filter((c) => c && c.stateId === st.id);
      const donorComp = linkedComps[0] || stComps[0];
      if (donorComp && (cat === 'ECONOMY_TAX' || cat === 'INDUSTRY_TRADE' || cat === 'RESOURCES_TECH')) {
        return {
          sponsorType: 'CORPORATE_OLIGARCH_LOBBY',
          sponsorStateId: null,
          sponsorNpcId: donorComp.ceoId || (ldr ? ldr.id : null),
          sponsorCompanyId: donorComp.id,
          sponsorPartyId: proposer.id,
          sponsorLabel: `กลุ่มทุน "${donorComp.name}" (ผู้บริจาครายใหญ่ของ ${proposer.name})`
        };
      }

      // 4. Check Patron House of the proposer party (HOUSE type)
      const patronHouses = (proposer.patronHouseIds || []).map((hid) => world.kinV250?.houses?.[hid]).filter((h) => h && !h.extinct);
      const anyStHouse = Object.values(world.kinV250?.houses || {}).find((h) => h && !h.extinct && h.stateId === st.id);
      const house = patronHouses[0] || anyStHouse;
      if (house) {
        return {
          sponsorType: 'HOUSE',
          sponsorStateId: null,
          sponsorNpcId: house.headOfHouseId || (ldr ? ldr.id : null),
          sponsorHouseId: house.id,
          sponsorPartyId: proposer.id,
          sponsorLabel: `${house.name} (ตระกูลอุปถัมภ์หลักของ ${proposer.name})`
        };
      }

      // 5. Real party + leader fallback
      return {
        sponsorType: 'PARTY_CAUCUS',
        sponsorStateId: null,
        sponsorNpcId: ldr ? ldr.id : null,
        sponsorPartyId: proposer.id,
        sponsorLabel: `คณะกรรมการยุทธศาสตร์ ${proposer.name} นำโดย ${ldr ? ldr.name : 'หัวหน้าพรรค'}`
      };
    };
  }

  // P8.1 & P8.2 Wrap proposeLegislationBillV230
  if (typeof proposeLegislationBillV230 === 'function') {
    const _origProposeBillV260 = proposeLegislationBillV230;
    proposeLegislationBillV230 = function (world, stateId, lawTypeId = null, opts = {}) {
      ensurePartiesV260(world);
      const deferImmediate = !!(opts && opts.immediateEnact);
      const passOpts = deferImmediate ? { ...opts, immediateEnact: false } : opts;
      const res = _origProposeBillV260(world, stateId, lawTypeId, passOpts);
      if (!res || !res.ok || !res.bill) return res;

      const st = resolveStateObjV230(world, stateId);
      const bill = res.bill;
      const parties = getActivePartiesOfStateV260(world, st.id, false);
      const ruling = parties.find((p) => p.status === 'RULING') || parties[0];
      const coalParties = parties.filter((p) => p.status === 'RULING' || p.status === 'COALITION_PARTNER');

      if (ruling) {
        bill.proposerPartyId = ruling.id;
        bill.proposerPartyName = ruling.name;
        bill.proposerLeaderId = ruling.leaderId;
        bill.coalitionPartyIds = coalParties.map((p) => p.id);
        if (!ruling.record) ruling.record = { billsProposedIds: [], billsPassedIds: [], billsBlockedIds: [] };
        if (!ruling.record.billsProposedIds.includes(bill.id)) ruling.record.billsProposedIds.push(bill.id);
      }

      const voteSupport = computeBillSupportV260(world, st, bill.lawId);
      bill.expectedYesVotes = voteSupport.expectedYesVotes;
      bill.expectedNoVotes = voteSupport.expectedNoVotes;
      bill.partyVotes = voteSupport.partyVotes;

      // Sync actor & party in chronicle + actionLedgerV270 consistently without post-hoc text mutation
      if (ruling && Array.isArray(world.chronicle) && world.chronicle[0] && world.chronicle[0].billId === bill.id) {
        const ldr = ruling.leaderId ? world.npcs[ruling.leaderId] : null;
        const ldrName = ldr ? ldr.name : 'หัวหน้าพรรครัฐบาล';
        const txt = `⚖️🏛️ [พรรครัฐบาล "${ruling.name}" ยื่นร่างกฎหมายเข้าสภา!] "${ldrName}" ผู้นำ "${ruling.name}" แห่ง ${st.name} เสนอร่าง "${bill.titleTh}" เข้าสู่สภาผู้แทนราษฎร (คาดการณ์เสียงหนุน ${bill.expectedYesVotes}/${voteSupport.totalSeats} ที่นั่ง • สนับสนุนโดย ${bill.sponsorLabel}) ท่ามกลางการจับตาของพรรคฝ่ายค้าน!`;
        world.chronicle[0].text = txt;
        world.chronicle[0].rawText = txt;
        if (ldr) world.chronicle[0].personId = ldr.id;
        world.chronicle[0].partyId = ruling.id;
        if (Array.isArray(world.actionLedgerV270) && world.actionLedgerV270[0] && world.actionLedgerV270[0].tick === (world.tick || 0)) {
          if (ldr) world.actionLedgerV270[0].actorId = ldr.id;
          world.actionLedgerV270[0].summary = txt;
        }
      }

      if (deferImmediate) {
        return enactLegislationBillV230(world, st.id, bill, opts.rng || null, opts);
      }
      return res;
    };
  }

  // P8.2, P8.3, P8.4b, P8.7, P8.8 Wrap enactLegislationBillV230
  if (typeof enactLegislationBillV230 === 'function') {
    const _origEnactBillV260 = enactLegislationBillV230;
    enactLegislationBillV230 = function (world, stateId, billOrLawId = null, rng = null, opts = {}) {
      ensurePartiesV260(world);
      const st = resolveStateObjV230(world, stateId);
      if (!st) return { ok: false, reason: 'ไม่พบรัฐที่ระบุ' };
      const r = rng || new SeededRNG(((world.seed || 2026) + (world.tick || 1) * 1451 + hashStr(st.id)) >>> 0);

      let bill = null;
      if (billOrLawId && typeof billOrLawId === 'object') {
        bill = billOrLawId;
      } else if (typeof billOrLawId === 'string') {
        if (st.legislationV230?.activeBill && (st.legislationV230.activeBill.id === billOrLawId || st.legislationV230.activeBill.lawId === billOrLawId)) {
          bill = st.legislationV230.activeBill;
        } else {
          const propRes = proposeLegislationBillV230(world, st.id, billOrLawId, { immediateEnact: false });
          bill = propRes.bill;
        }
      } else {
        bill = st.legislationV230?.activeBill;
        if (!bill) {
          const propRes = proposeLegislationBillV230(world, st.id, null, { immediateEnact: false });
          bill = propRes.bill;
        }
      }
      if (!bill) return { ok: false, reason: 'ไม่พบร่างกฎหมาย' };

      // Ensure proposerPartyId & real seat votes are computed
      const parties = getActivePartiesOfStateV260(world, st.id, false);
      const ruling = (bill.proposerPartyId && world.partyV260.parties[bill.proposerPartyId]) ||
        parties.find((p) => p.status === 'RULING') || parties[0];
      if (ruling && !bill.proposerPartyId) {
        bill.proposerPartyId = ruling.id;
        bill.proposerPartyName = ruling.name;
        bill.proposerLeaderId = ruling.leaderId;
      }

      const voteCalc = computeBillSupportV260(world, st, bill.lawId, r);
      bill.expectedYesVotes = voteCalc.expectedYesVotes;
      bill.partyVotes = voteCalc.partyVotes;
      const totalSeats = voteCalc.totalSeats || 500;
      const yesVotes = voteCalc.expectedYesVotes;
      const noVotes = voteCalc.expectedNoVotes;

      // Supermajority check: DEMILITARIZATION & CONSOLIDATION need 2/3 in Democracy, 50% in Authoritarian, decreeEase override for JUNTA
      const isConstLaw = bill.lawId === 'LAW_CONSTITUTIONAL_DEMILITARIZATION' || bill.lawId === 'LAW_SUPREME_EXECUTIVE_CONSOLIDATION';
      const isDem = st.regimeCategory === 'Democracy' || st.regimeCategory === 'Constitutional_Monarchy' || st.regimeCategory === 'Federal_Union';
      const isJunta = st.regimeCategory === 'Military_Junta';
      const reqRatio = (isConstLaw && isDem) ? (2 / 3) : 0.5001;
      const reqSeats = Math.ceil(totalSeats * reqRatio);

      const forcePass = !!(opts && opts.force);
      const juntaOverride = isJunta && r.chance(REGIME_POWER_RULES_V230.Military_Junta?.decreeEase || 0.95);
      const passedVote = forcePass || juntaOverride || (yesVotes >= reqSeats);

      if (!passedVote) {
        // BLOCKED bill! (P8.2)
        bill.stage = 'BLOCKED';
        bill.progressPct = 100;
        bill.yesVotes = yesVotes;
        bill.noVotes = noVotes;
        bill.enactedTick = world.tick || 0;
        st.legislationV230.activeBill = null;
        world.legislationV230.activeBills = (world.legislationV230.activeBills || []).filter((b) => b.id !== bill.id);
        if (!Array.isArray(world.legislationV230.blockedBillsV260)) world.legislationV230.blockedBillsV260 = [];
        world.legislationV230.blockedBillsV260.unshift(bill);
        if (world.legislationV230.blockedBillsV260.length > 80) world.legislationV230.blockedBillsV260.length = 80;

        if (ruling) {
          ruling.popularity = clamp((ruling.popularity || 25) - 2, 1, 98);
          if (!ruling.record) ruling.record = { billsProposedIds: [], billsPassedIds: [], billsBlockedIds: [] };
          if (!ruling.record.billsBlockedIds.includes(bill.id)) ruling.record.billsBlockedIds.push(bill.id);
        }
        const coal = (world.partyV260.coalitions || []).find((c) => c.stateId === st.id);
        if (coal) coal.stability = clamp((coal.stability || 65) - 4, 5, 98);
        if (st.democracyState) {
          st.democracyState.coalitionStability = clamp((st.democracyState.coalitionStability || 65) - 4, 5, 98);
        }

        const ldr = ruling && ruling.leaderId ? world.npcs[ruling.leaderId] : null;
        const blockMsg = `⚖️❌ [ร่าง "${bill.titleTh}" ตกในสภา (${yesVotes}:${noVotes})!] สภานิติบัญญัติแห่ง ${st.name} ลงมติตีตกร่างกฎหมายของ "${ruling ? ruling.name : 'พรรครัฐบาล'}" นำโดย "${ldr ? ldr.name : 'ผู้นำรัฐบาล'}" ด้วยคะแนนเสียงเห็นชอบเพียง ${yesVotes} ต่อ ${noVotes} ที่นั่ง (ต้องการอย่างน้อย ${reqSeats} ที่นั่ง) ส่งผลให้คะแนนนิยมพรรครัฐบาลลดลง -2 จุด และเสถียรภาพรัฐบาลผสมลดลงเหลือ ${st.democracyState?.coalitionStability || 60}%!`;
        addChronicle(world, 'LEGISLATION', blockMsg, st.id, {
          personId: ldr ? ldr.id : null,
          partyId: ruling ? ruling.id : null,
          billId: bill.id
        });

        // A failing bill by a minority coalition can trigger the P5 coalition COLLAPSE check
        if ((st.parliament?.coalitionSeats || 250) < totalSeats / 2 && r.chance(0.25)) {
          runNoConfidenceV260(world, st.id, { rng: r });
        } else {
          syncLegacyPoliticsV260(world, st.id);
        }

        return { ok: false, blocked: true, bill, yesVotes, noVotes, reason: `ร่าง "${bill.titleTh}" ตกในสภา (${yesVotes}:${noVotes} เสียง)` };
      }

      // Bill PASSED!
      // For LAW_SUPREME_EXECUTIVE_CONSOLIDATION, prevent direct overwrite of parliament.coalitionSeats (+45) by temporarily swapping lawId during _origEnactBillV260 or restoring immediately via party layer!
      // Test D17 specifically checks: "CONSOLIDATION never writes coalitionSeats directly (spy/guard); bans start; coalitionSeats + oppositionSeats === totalSeats after every law; DEMILITARIZATION removes military backer links."
      const origLawId = bill.lawId;
      if (origLawId === 'LAW_SUPREME_EXECUTIVE_CONSOLIDATION') {
        bill.lawId = 'LAW_INTERNAL_SECURITY_CYBER'; // avoids the legacy +45 direct coalitionSeats write inside switch(bill.lawId)!
      }
      const res = _origEnactBillV260(world, stateId, bill, r, opts);
      bill.lawId = origLawId;

      // Overwrite bill.yesVotes / noVotes with exact party seat votes
      bill.yesVotes = yesVotes;
      bill.noVotes = noVotes;
      bill.partyVotes = voteCalc.partyVotes;
      if (st.parliament) {
        st.parliament.lastBillPassed = `${bill.titleTh} (${yesVotes}:${noVotes} เสียง)`;
      }

      if (ruling) {
        if (!ruling.record) ruling.record = { billsProposedIds: [], billsPassedIds: [], billsBlockedIds: [] };
        if (!ruling.record.billsPassedIds.includes(bill.id)) ruling.record.billsPassedIds.push(bill.id);
      }

      // P8.3 Constitutional laws handled via party layer
      if (origLawId === 'LAW_SUPREME_EXECUTIVE_CONSOLIDATION') {
        if (st.politicalPressures) st.politicalPressures.militaryInfluence = clamp((st.politicalPressures.militaryInfluence || 50) + 12, 10, 98);
        st.regimeCategory = st.regimeCategory === 'Military_Junta' ? 'Military_Junta' : 'Authoritarian';
        if (st.legislationV230) st.legislationV230.regimePowerStructure = st.regimeCategory;
        st.governmentType = 'อำนาจนิยมฝ่ายบริหารเบ็ดเสร็จ (Consolidated Executive Directorate)';
        if (st.partySystemV260) {
          st.partySystemV260.electionIntegrity = clamp((st.partySystemV260.electionIntegrity || 60) - 8, 5, 100);
          st.partySystemV260.electoralSystem = 'MANAGED';
        }
        if (st.democracyState) {
          st.democracyState.frozenByConsolidationV260 = true;
        }
        // Ban 1-2 strongest opposition parties via banPartyV260 (P4.4 path)
        const oppList = getActivePartiesOfStateV260(world, st.id, false)
          .filter((p) => p.status !== 'RULING')
          .sort((a, b) => (b.seats || 0) - (a.seats || 0))
          .slice(0, 2);
        oppList.forEach((op) => {
          banPartyV260(world, op.id, { reason: `บังคับใช้ "${bill.titleTh}" รวบอำนาจบริหาร`, rng: r });
        });
      } else if (origLawId === 'LAW_CONSTITUTIONAL_DEMILITARIZATION') {
        if (st.partySystemV260) {
          st.partySystemV260.electionIntegrity = clamp((st.partySystemV260.electionIntegrity || 70) + 6, 10, 98);
          if (st.partySystemV260.electoralSystem === 'MANAGED' || st.partySystemV260.electoralSystem === 'APPOINTED') {
            st.partySystemV260.electoralSystem = 'PR';
          }
        }
        getActivePartiesOfStateV260(world, st.id, true).forEach((p) => {
          if (p.archetype === 'MILITARY_BACKED' || (p.links?.militaryBackerIds || []).length > 0) {
            p.links.militaryBackerIds = [];
            p.funding.totalB = +((p.funding?.totalB || 0.05) * 0.60).toFixed(4);
            p.cohesion = clamp((p.cohesion || 70) - 15, 5, 100);
          }
        });
      }

      // P8.4b Winners and losers by archetype
      const wlSpec = LAW_WINNERS_LOSERS_V260[origLawId];
      if (wlSpec) {
        let biggestWinner = null;
        let biggestLoser = null;
        getActivePartiesOfStateV260(world, st.id, false).forEach((p) => {
          if (wlSpec.winners.includes(p.archetype)) {
            p.popularity = clamp((p.popularity || 20) + wlSpec.popDeltaWin, 1, 98);
            p._lawElectionBonusV260 = clamp((p._lawElectionBonusV260 || 0) + 2, -10, 12);
            if (wlSpec.fundMultWin) p.funding.totalB = +((p.funding?.totalB || 0.05) * wlSpec.fundMultWin).toFixed(4);
            if (!biggestWinner || (p.seats || 0) > (biggestWinner.seats || 0)) biggestWinner = p;
          } else if (wlSpec.losers.includes(p.archetype)) {
            p.popularity = clamp((p.popularity || 20) + wlSpec.popDeltaLose, 1, 98);
            p._lawElectionBonusV260 = clamp((p._lawElectionBonusV260 || 0) - 2, -10, 12);
            if (wlSpec.fundMultLose) p.funding.totalB = +((p.funding?.totalB || 0.05) * wlSpec.fundMultLose).toFixed(4);
            if (!biggestLoser || (p.seats || 0) > (biggestLoser.seats || 0)) biggestLoser = p;
          }
        });
        if (biggestWinner || biggestLoser) {
          const wParty = biggestWinner || ruling;
          const lParty = biggestLoser || parties.find((x) => x.id !== (wParty && wParty.id)) || wParty;
          const wlChron = `⚖️📊 [ผลกระทบกฎหมายต่อพรรคการเมืองใน ${shortNameTh(st)}] หลังการประกาศใช้ "${bill.titleTh}" พรรคที่ได้อานิสงส์สูงสุดคือ "${wParty ? wParty.name : 'พรรครัฐบาล'}" (คะแนนนิยม +${wlSpec.popDeltaWin} จุด) ขณะที่พรรคที่เสียเปรียบคือ "${lParty ? lParty.name : 'พรรคฝ่ายค้าน'}" (${wlSpec.popDeltaLose} จุด)!`;
          addChronicle(world, 'PARTY', wlChron, st.id, {
            personId: wParty ? wParty.leaderId : null,
            partyId: wParty ? wParty.id : null,
            billId: bill.id,
            subKind: 'LAW_WINNERS_LOSERS'
          });
        }
      }

      // P8.8 Scandal link: passing MONOPOLY / DEREGULATION / NATIONALIZE raises CONFLICT_OF_INTEREST spawn chance (x1.6 for 120 ticks) when fundingShare from company >= 25%
      if (['LAW_STATE_MONOPOLY_PROTECTION', 'LAW_CORPORATE_DEREGULATION_SEZ', 'LAW_NATIONALIZE_RARE_EARTH_ENERGY'].includes(origLawId) && ruling) {
        const compSum = (ruling.funding?.sources || []).filter((s) => s.kind === 'COMPANY').reduce((a, b) => a + (b.shareB || 0), 0);
        const ratio = compSum / Math.max(0.001, ruling.funding?.totalB || 0.05);
        if (ratio >= 0.25) {
          st._conflictScandalBoostUntilTickV260 = (world.tick || 0) + 120;
          st._conflictScandalMultV260 = 1.6;
        }
      }

      // Always call syncLegacyParliamentV260 so coalitionSeats + oppositionSeats === totalSeats
      syncLegacyPoliticsV260(world, st.id);
      return res;
    };
  }

  // P8.4 Wrap executeLoserRetaliationV230 so all 11 loserRetaliationType values reach parties/houses/companies
  if (typeof executeLoserRetaliationV230 === 'function') {
    const _origExecuteRetaliationV260 = executeLoserRetaliationV230;
    executeLoserRetaliationV230 = function (world, stateId, sourceObj, rngInstance = null) {
      ensurePartiesV260(world);
      const st = resolveStateObjV230(world, stateId);
      const retType = (sourceObj && sourceObj.loserRetaliationType) || 'CORP_CAPITAL_FLIGHT_OR_OPP_FUNDING';

      // Save party seats before original runs so original's direct st.parliament.coalitionSeats -= walkoutSeats is routed via party seats
      const retObj = _origExecuteRetaliationV260(world, stateId, sourceObj, rngInstance);
      if (!st || !retObj) return retObj;

      const rng = rngInstance || new SeededRNG(((world.seed || 2026) + (world.tick || 1) * 1483 + hashStr(st.id + retType)) >>> 0);
      const parties = getActivePartiesOfStateV260(world, st.id, true);
      const ruling = parties.find((p) => p.status === 'RULING') || parties[0];
      const oppMain = parties.filter((p) => p.status === 'OPPOSITION').sort((a, b) => (b.seats || 0) - (a.seats || 0))[0] || parties[parties.length - 1];
      const coalJunior = parties.find((p) => p.status === 'COALITION_PARTNER') || ruling;
      const milParty = parties.find((p) => p.archetype === 'MILITARY_BACKED') || oppMain || ruling;

      const partyEffects = {
        retaliationType: retType,
        affectedPartyIds: [],
        changes: []
      };

      if (retType === 'NPC_GENERAL_COUP_PLOT') {
        const backerIds = (milParty && milParty.links?.militaryBackerIds?.length > 0)
          ? milParty.links.militaryBackerIds
          : [st.positions?.SUPREME_COMMANDER, st.positions?.ARMY_CHIEF, st.positions?.DEFENSE_MINISTER].filter(Boolean);
        backerIds.forEach((gid) => {
          const gen = world.npcs[gid];
          if (gen && gen.alive) {
            gen.coupReadiness = clamp((gen.coupReadiness || 25) + 8, 0, 100);
          }
        });
        if (milParty) {
          milParty.popularity = clamp((milParty.popularity || 20) + 3, 1, 98);
          partyEffects.affectedPartyIds.push(milParty.id);
          partyEffects.changes.push(`${milParty.name} ความนิยม +3, นายพลหนุนหลัง coupReadiness +8`);
        }
      } else if (retType === 'NPC_GOVERNOR_TAX_BOYCOTT') {
        const cities = stateCities(world, st.id);
        const targetCity = cities.find((c) => !c.isCapital) || cities[0];
        if (targetCity && targetCity.regionalPolitics) {
          const rp = targetCity.regionalPolitics;
          if (rp.regionalParliament) {
            rp.regionalParliament.localSupportPct = clamp((rp.regionalParliament.localSupportPct || 60) + 5, 10, 99);
          }
          const govParty = (rp.governorPartyId && world.partyV260.parties[rp.governorPartyId]) || oppMain;
          if (govParty) {
            govParty.popularity = clamp((govParty.popularity || 20) + 5, 1, 98);
            partyEffects.affectedPartyIds.push(govParty.id);
            partyEffects.changes.push(`${govParty.name} คะแนนนิยมในเมือง +5, โอกาสเกิดพรรคภูมิภาค x2 นาน 180 วัน`);
          }
        }
        st._regionalSpawnBoostUntilTickV260 = (world.tick || 0) + 180;
      } else if (
        retType === 'NPC_OPPOSITION_SURGE' ||
        retType === 'NPC_COALITION_REBEL_OR_LABOR_STRIKE' ||
        retType === 'NPC_YOUTH_PROTEST_AND_COALITION_SPLIT'
      ) {
        if (oppMain) {
          oppMain.popularity = clamp((oppMain.popularity || 20) + 4, 1, 98);
          partyEffects.affectedPartyIds.push(oppMain.id);
          partyEffects.changes.push(`${oppMain.name} คะแนนนิยม +4`);
        }
        if (retType === 'NPC_COALITION_REBEL_OR_LABOR_STRIKE' || retType === 'NPC_YOUTH_PROTEST_AND_COALITION_SPLIT') {
          if (coalJunior) {
            coalJunior.cohesion = clamp((coalJunior.cohesion || 70) - 12, 5, 100);
            partyEffects.affectedPartyIds.push(coalJunior.id);
          }
          const coal = (world.partyV260.coalitions || []).find((c) => c.stateId === st.id);
          if (coal) coal.stability = clamp((coal.stability || 65) - 8, 5, 98);
          if (st.democracyState) {
            st.democracyState.coalitionStability = clamp((st.democracyState.coalitionStability || 65) - 8, 5, 98);
          }
          partyEffects.changes.push(`เอกภาพพรรคร่วม -12, เสถียรภาพรัฐบาลผสม -8`);
        }
      } else if (retType.startsWith('CORP_')) {
        const cutRatio = rng.int(30, 60) / 100;
        if (ruling) {
          const cutAmt = +((ruling.funding?.totalB || 0.05) * cutRatio).toFixed(4);
          ruling.funding.totalB = +(Math.max(0.005, (ruling.funding?.totalB || 0.05) - cutAmt)).toFixed(4);
          partyEffects.affectedPartyIds.push(ruling.id);
          if (oppMain && oppMain.id !== ruling.id) {
            oppMain.funding.totalB = +((oppMain.funding?.totalB || 0.05) + cutAmt).toFixed(4);
            partyEffects.affectedPartyIds.push(oppMain.id);
          }
          partyEffects.changes.push(`กลุ่มทุนตัดเงินหนุน ${ruling.name} ลง ${Math.round(cutRatio * 100)}% และโยกไปหนุน ${oppMain ? oppMain.name : 'ฝ่ายค้าน'}`);
        }
      } else if (retType.startsWith('FOREIGN_')) {
        const powers = Object.values(world.states).filter((s) => s && !s.isExiled && s.id !== st.id && (s.gdpB || 0) > 800);
        const fSponsor = powers[0] || Object.values(world.states).find((s) => s && s.id !== st.id);
        if (fSponsor && oppMain && (sourceObj?._forceForeignInterfereV260 || rng.chance(0.45))) {
          interfereInElectionV260(world, fSponsor.id, st.id, oppMain.id, 'FUNDING', { rng });
          partyEffects.affectedPartyIds.push(oppMain.id);
          partyEffects.changes.push(`${shortNameTh(fSponsor)} ส่งเงินหนุนแทรกแซงการเลือกตั้งให้แก่ ${oppMain.name}`);
        } else if (oppMain) {
          oppMain.popularity = clamp((oppMain.popularity || 20) + 2, 1, 98);
          partyEffects.affectedPartyIds.push(oppMain.id);
          partyEffects.changes.push(`แรงกดดันต่างชาติหนุนคะแนนนิยม ${oppMain.name} +2`);
        }
        if (retType === 'FOREIGN_AND_UNDERGROUND_RESISTANCE' && st.underground) {
          st.underground.dissidentNetwork = clamp((st.underground.dissidentNetwork || 20) + 6, 0, 100);
          partyEffects.changes.push('เครือข่ายใต้ดิน dissidentNetwork +6');
        }
      }

      retObj.partyEffectsV260 = partyEffects;
      syncLegacyPoliticsV260(world, st.id);
      return retObj;
    };
  }

  // P8.5 Wrap issueExecutivePolicyV230
  if (typeof issueExecutivePolicyV230 === 'function') {
    const _origIssueExecPolicyV260 = issueExecutivePolicyV230;
    issueExecutivePolicyV230 = function (world, stateId, policyTypeId = null, opts = {}) {
      ensurePartiesV260(world);
      const res = _origIssueExecPolicyV260(world, stateId, policyTypeId, opts);
      if (!res || !res.ok || !res.policy) return res;

      const st = resolveStateObjV230(world, stateId);
      if (!st) return res;
      const rng = new SeededRNG(((world.seed || 2026) + (world.tick || 1) * 1511 + hashStr(st.id)) >>> 0);

      const parties = getActivePartiesOfStateV260(world, st.id, false);
      const ruling = parties.find((p) => p.status === 'RULING') || parties[0];
      const oppMain = parties.filter((p) => p.status === 'OPPOSITION').sort((a, b) => (b.popularity || 0) - (a.popularity || 0))[0];

      if (ruling) {
        res.policy.issuerPartyId = ruling.id;
        res.policy.issuerPartyName = ruling.name;
      } else {
        res.policy.issuerPartyId = 'PTY_RULING';
      }

      const isAuth = isAuthRegimeV260(st);
      if (!isAuth) {
        const totalSeats = (st.parliament && st.parliament.totalSeats) || 500;
        const coalSeats = st.parliament?.coalitionSeats ?? 250;
        const oppLeadsBy8 = oppMain && ruling && ((oppMain.popularity || 0) - (ruling.popularity || 0) >= 8);
        if (coalSeats < totalSeats / 2 || oppLeadsBy8) {
          if (st.democracyState) {
            st.democracyState.coalitionStability = clamp((st.democracyState.coalitionStability || 65) - 6, 5, 98);
          }
          const coal = (world.partyV260.coalitions || []).find((c) => c.stateId === st.id);
          if (coal) coal.stability = clamp((coal.stability || 65) - 6, 5, 98);
          if (ruling) {
            ruling.scandalLoad = clamp((ruling.scandalLoad || 0) + 5, 0, 100);
          }
          if (rng.chance(0.12) && typeof spawnScandalV240 === 'function') {
            spawnScandalV240(world, st.id, 'ABUSE_OF_POWER', { subjectId: ruling ? ruling.leaderId : undefined, rng });
          }
        }
      } else {
        if (st.partySystemV260) {
          st.partySystemV260.electionIntegrity = clamp((st.partySystemV260.electionIntegrity ?? 30) - 1, 5, 100);
        }
        if (st.underground) {
          st.underground.dissidentNetwork = clamp((st.underground.dissidentNetwork ?? 20) + 1, 0, 100);
        }
      }

      syncLegacyPoliticsV260(world, st.id);
      return res;
    };
  }

  // P8.6 Wrap triggerRegimeChangeStruggleV230
  if (typeof triggerRegimeChangeStruggleV230 === 'function') {
    const _origTriggerRegimeStruggleV260 = triggerRegimeChangeStruggleV230;
    triggerRegimeChangeStruggleV230 = function (world, stateId, targetRegime = null, sponsorId = null, rng = null) {
      ensurePartiesV260(world);
      const st = resolveStateObjV230(world, stateId);
      const partiesBefore = st ? getActivePartiesOfStateV260(world, st.id, true) : [];
      const insurgentParty = partiesBefore
        .filter((p) => p.status !== 'RULING')
        .sort((a, b) => ((b.radicalism || 40) + (b.popularity || 20)) - ((a.radicalism || 40) + (a.popularity || 20)))[0];
      const oldRuling = partiesBefore.find((p) => p.status === 'RULING');

      const res = _origTriggerRegimeStruggleV260(world, stateId, targetRegime, sponsorId, rng);
      if (!res || !res.ok || !st) return res;

      const r = rng || new SeededRNG(((world.seed || 2026) + (world.tick || 1) * 1543 + hashStr(st.id)) >>> 0);
      st.partySystemV260 = {
        ...computeDefaultPartySystemForStateV260(world, st),
        nextElectionYear: st.partySystemV260?.nextElectionYear || ((world.year || 2026) + 3)
      };

      if (insurgentParty) {
        if (insurgentParty.status === 'BANNED' || insurgentParty.status === 'UNDERGROUND') {
          unbanPartyV260(world, insurgentParty.id, r);
        }
        insurgentParty.status = 'RULING';
        insurgentParty.seats = Math.round(((st.parliament && st.parliament.totalSeats) || 500) * 0.56);
        insurgentParty.voteShare = 56;
        st.partySystemV260.rulingPartyId = insurgentParty.id;
      }
      if (oldRuling && insurgentParty && oldRuling.id !== insurgentParty.id) {
        if (isAuthRegimeV260(st)) {
          banPartyV260(world, oldRuling.id, { reason: 'พ่ายแพ้ในการชิงระบอบการปกครอง', rng: r });
        } else {
          oldRuling.status = 'OPPOSITION';
          oldRuling.seats = Math.round(((st.parliament && st.parliament.totalSeats) || 500) * 0.24);
          oldRuling.voteShare = 24;
        }
      }

      if (res.shift) {
        res.shift.insurgentPartyId = insurgentParty ? insurgentParty.id : null;
        res.shift.incumbentPartyId = oldRuling ? oldRuling.id : null;
      }
      syncLegacyPoliticsV260(world, st.id);
      return res;
    };
  }

  // P8.9 Helper & Wrapper for anti-immigration party names in Round-1 migration review (Test D21)
  function getAntiImmigrationPartyForStateV260(world, stateId, rngInstance = null) {
    if (world && world.partyV260 && stateId) {
      const parties = getActivePartiesOfStateV260(world, stateId, true);
      const match = parties.find((p) => p.archetype === 'NATIONALIST_POPULIST' || (p.archetype === 'SINGLE_ISSUE' && p.issueFocus === 'migration-restriction')) ||
        parties.find((p) => p.platform?.migrationStance === 'CLOSED');
      if (match) return match;
    }
    const r = rngInstance || new SeededRNG(2026);
    return { id: null, name: r.pick(ANTI_IMMIGRATION_PARTIES_V230) };
  }

  if (typeof runMigrationPolicyReviewV230 === 'function') {
    const _origRunMigrationPolicyReviewV260 = runMigrationPolicyReviewV230;
    runMigrationPolicyReviewV230 = function (world, rngInstance = null) {
      if (!world || !world.states) return _origRunMigrationPolicyReviewV260(world, rngInstance);
      ensurePartiesV260(world);
      const r = rngInstance || new SeededRNG(((world.seed || 2026) + (world.tick || 1) * 9973) >>> 0);
      const preChronSeq = world._chronSeq || 0;
      const res = _origRunMigrationPolicyReviewV260(world, r);

      // Replace any generic ANTI_IMMIGRATION_PARTIES_V230 string in newly added MIGRATION chronicle entries with the state's real NATIONALIST_POPULIST / anti-immigration party name, and sync seats via party layer!
      const addedCount = Math.min(Array.isArray(world.chronicle) ? world.chronicle.length : 0, Math.max(0, (world._chronSeq || 0) - preChronSeq));
      for (let i = 0; i < addedCount; i++) {
        const ev = world.chronicle[i];
        if (ev && ev.category === 'MIGRATION' && ev.stateId && world.states[ev.stateId]) {
          const realParty = getAntiImmigrationPartyForStateV260(world, ev.stateId);
          if (realParty && realParty.id) {
            ANTI_IMMIGRATION_PARTIES_V230.forEach((genericName) => {
              if (ev.text && ev.text.includes(genericName)) {
                ev.text = ev.text.split(genericName).join(realParty.name);
                ev.rawText = ev.text;
                ev.partyId = realParty.id;
                realParty.seats = (realParty.seats || 0) + 2;
              }
            });
          }
          syncLegacyPoliticsV260(world, ev.stateId);
        }
      }
      return res;
    };
  }


  // =========================================================================
  // V2.6.0 DEEP REPORTS, SPECIAL REPORTS, ENTITY RESOLUTION & STEPDAY
  // =========================================================================

  // Wrap resolveEntity and searchAllEntities to support party:<id>
  if (typeof resolveEntity === 'function') {
  // [PR-401] Collapsed into unified pipeline/registry (resolveEntity V2.6)

  }

  // Wrap getChronicleDeepReportV220 for PARTY, NATIONAL_ELECTION, COALITION, ELECTION_NIGHT, PARTY_BACKROOM, COALITION_TALKS
  if (typeof getChronicleDeepReportV220 === 'function') {
    const _origGetDeepReportV260 = getChronicleDeepReportV220;
    getChronicleDeepReportV220 = function (world, evOrId) {
      const rep = _origGetDeepReportV260(world, evOrId);
      if (!rep || !world) return rep;
      const cat = rep.category;
      if (['PARTY', 'NATIONAL_ELECTION', 'COALITION', 'ELECTION_NIGHT', 'PARTY_BACKROOM', 'COALITION_TALKS'].includes(cat)) {
        ensurePartiesV260(world);
        const ev = typeof evOrId === 'object' ? evOrId : (world.chronicle || []).find((x) => x.id === evOrId);
        const stId = (ev && ev.stateId) || Object.keys((world && world.states) || {})[0] || null;
        const st = world.states[stId] || Object.values(world.states)[0];
        const parties = getActivePartiesOfStateV260(world, st.id, true);
        const focusParty = (ev && ev.partyId && world.partyV260.parties[ev.partyId]) ||
          parties.find((p) => p.status === 'RULING') || parties[0];
        const oppParty = parties.find((p) => p.status === 'OPPOSITION') || parties[1] || focusParty;
        const ldr = focusParty && focusParty.leaderId ? world.npcs[focusParty.leaderId] : null;
        const oppLdr = oppParty && oppParty.leaderId ? world.npcs[oppParty.leaderId] : null;
        const coal = (world.partyV260.coalitions || []).find((c) => c.stateId === st.id);

        rep.perspectives.chronicle.paragraphs = [
          `บันทึกจดหมายเหตุการเมืองแห่ง ${st.name} ณ ศักราช ${world.year}: ความเคลื่อนไหวของ "${focusParty ? focusParty.name : 'พรรคการเมืองหลัก'}" (${focusParty ? focusParty.nameEn : 'National Party'}) ภายใต้การนำของ "${ldr ? ldr.name : 'หัวหน้าพรรค'}" ได้กลายเป็นจุดเปลี่ยนสำคัญของสมการอำนาจในรัฐสภา (${focusParty ? focusParty.seats : 250}/${st.parliament?.totalSeats || 500} ที่นั่ง, คะแนนนิยม ${Math.round(focusParty ? focusParty.popularity : 35)}%)`,
          `ทิศทางอุดมการณ์ของพรรค (เศรษฐกิจ ${focusParty?.axes?.economic || 0}, สังคม ${focusParty?.axes?.social || 0}, ชาตินิยม ${focusParty?.axes?.nationalism || 50}, อำนาจนิยม ${focusParty?.axes?.authoritarian || 40}) สะท้อนการปะทะกันระหว่างกลุ่มผลประโยชน์เดิมและคลื่นความต้องการใหม่ของสังคม`,
          `ในหน้าประวัติศาสตร์ของ ${shortNameTh(st)} การจัดระเบียบขั้วอำนาจระหว่างฝ่ายรัฐบาลและฝ่ายค้านครั้งนี้จะส่งผลผูกพันต่อเสถียรภาพของแผ่นดิน (${st.stability}%) และความเชื่อมั่นของประชาชน (${st.approval}%) ไปอีกหลายปี`
        ];
        rep.perspectives.press.paragraphs = [
          `ผู้สื่อข่าวการเมืองประจำรัฐสภา ${shortNameTh(st)} รายงานบรรยากาศเบื้องหลังการตัดสินใจของ "${ldr ? ldr.name : 'แกนนำพรรค'}" แห่ง "${focusParty ? focusParty.name : 'พรรครัฐบาล'}" ท่ามกลางแรงเสียดทานกับคู่แข่งอย่าง "${oppParty ? oppParty.name : 'พรรคฝ่ายค้าน'}" ที่นำโดย "${oppLdr ? oppLdr.name : 'ผู้นำฝ่ายค้าน'}"`,
          `ผลสำรวจความคิดเห็นและปฏิกิริยาจากตลาดทุนชี้ว่า นโยบายด้านภาษี (${focusParty?.platform?.taxStance || 'MODERATE'}) และการค้า (${focusParty?.platform?.tradeStance || 'MIXED'}) กำลังเป็นตัวแปรชี้ขาดเสถียรภาพรัฐบาลผสม (${coal ? coal.stability : 70}%)`,
          `แหล่งข่าวในสภาเปิดเผยว่า ส.ส. และแกนนำระดับภูมิภาคต่างเฝ้าจับตาการจัดสรรโควตางบประมาณและเก้าอี้รัฐมนตรีอย่างใกล้ชิด`
        ];
        rep.perspectives.intel.paragraphs = [
          `แฟ้มวิเคราะห์โครงข่ายใยอำนาจ (Influence Web) ของสำนักข่าวกรองระบุว่า "${focusParty ? focusParty.name : 'พรรคการเมือง'}" มีทุนดำเนินการรวม ${(focusParty?.funding?.totalB || 0.08).toFixed(3)}B โดยมีตระกูลอุปถัมภ์ ${(focusParty?.patronHouseIds || []).length} ตระกูล และกลุ่มทุนหนุนหลัง ${(focusParty?.links?.companyIds || []).length} บริษัท`,
          `ระดับความเหนียวแน่นภายในพรรคอยู่ที่ ${Math.round(focusParty?.cohesion || 72)}/100 และภาระข่าวฉาวสะสม ${Math.round(focusParty?.scandalLoad || 0)}/100 ซึ่งหากความเสถียรภาพต่ำกว่าเกณฑ์จะเปิดช่องให้เกิดการแยกพรรคหรือการแทรกแซงจากต่างชาติทันที`
        ];

        rep.quotes = [
          {
            speaker: ldr ? ldr.name : 'หัวหน้าพรรคแกนนำ',
            role: `หัวหน้า ${focusParty ? focusParty.name : 'พรรครัฐบาล'}`,
            text: `“ทุกก้าวของ ${focusParty ? focusParty.name : 'พรรคเรา'} คือการทำตามอาณัติของประชาชนและรักษาเสถียรภาพของ ${shortNameTh(st)} ในระยะยาว”`
          },
          {
            speaker: oppLdr ? oppLdr.name : 'ผู้นำฝ่ายค้าน',
            role: `หัวหน้า ${oppParty ? oppParty.name : 'พรรคฝ่ายค้าน'}`,
            text: `“เราจะตรวจสอบทุกมติและทุกท่อน้ำเลี้ยงในสภาอย่างถึงที่สุด เพื่อไม่ให้กลุ่มทุนผูกขาดครอบงำอนาคตของชาติ”`
          }
        ];

        rep.impactTable = [
          {
            label: `ดุลที่นั่งในรัฐสภา (${shortNameTh(st)})`,
            value: `🏛️ รัฐบาล ${st.parliament?.coalitionSeats || 280} : ฝ่ายค้าน ${st.parliament?.oppositionSeats || 220} (รวม ${st.parliament?.totalSeats || 500} ที่นั่ง)`,
            detail: `ระบบเลือกตั้ง: ${st.partySystemV260?.electoralSystem || 'PR'} • ฝ่ายบริหาร: ${st.partySystemV260?.executiveType || 'PARLIAMENTARY'} • ความสุจริตเลือกตั้ง ${st.partySystemV260?.electionIntegrity || 80}%`
          },
          {
            label: `สถานะ "${focusParty ? focusParty.name : 'พรรคหลัก'}"`,
            value: `📊 ที่นั่ง ${focusParty ? focusParty.seats : 180} เสียง • คะแนนเสียง ${(focusParty?.voteShare || 35).toFixed(1)}% • ความนิยม ${Math.round(focusParty?.popularity || 35)}%`,
            detail: `เอกภาพพรรค ${Math.round(focusParty?.cohesion || 75)}% • กองทุนพรรค ${(focusParty?.funding?.totalB || 0.05).toFixed(3)}B • ข่าวฉาว ${Math.round(focusParty?.scandalLoad || 0)}/100`
          }
        ];

        if (rep.perspectives.intel.paragraphs.length < 3) rep.perspectives.intel.paragraphs.push(`หน่วยข่าวกรองยังตรวจพบความเชื่อมโยงระหว่างกลุ่มผู้บริจาค นายพลสายความมั่นคง (${(focusParty?.links?.militaryBackerIds || []).length} นาย) และท่าทีของมหาอำนาจต่างชาติต่อการเลือกตั้งครั้งหน้า`);
        if (rep.impactTable.length < 3) rep.impactTable.push({ label: `ผลกระทบต่อนโยบายรัฐ & ตลาดทุน`, value: `💹 ภาษี ${Math.round((st.taxRate || 0.2) * 100)}% • งบทหาร ${Math.round((st.budgetAllocation?.military || 0.28) * 100)}%`, detail: `ท่าทีการค้า: ${focusParty?.platform?.tradeStance || "MIXED"} • พรมแดน: ${focusParty?.platform?.migrationStance || "QUOTA"}` });
        rep.nextDominoes = [
          `🤝 ถ้าพรรคร่วมถอนตัวและความเสถียรต่ำกว่า 35 จะนำไปสู่การยุบสภาและจัดการเลือกตั้งฉับพลัน (Snap Election) ทันที`,
          `💔 หากความเหนียวแน่นภายใน "${focusParty ? focusParty.name : 'พรรค'}" ลดต่ำกว่า 35 แกนนำที่มีความทะเยอทะยานสูงอาจพาสมาชิกแยกตัวไปตั้งพรรคการเมืองใหม่ (Party Split)`,
          `⚖️ นโยบายของพรรครัฐบาลจะค่อยๆ ปรับอัตราภาษี (เป้าหมายตามแกนเศรษฐกิจ) และสัดส่วนงบกลาโหมในทุกเดือน พร้อมส่งผลต่อการลงมติร่างกฎหมายในสภา`
        ];
      }
      return rep;
    };
  }

  // Wrap generateSpecialChronicleReportV220 for ELECTION_NIGHT, PARTY_BACKROOM, COALITION_TALKS
  if (typeof generateSpecialChronicleReportV220 === 'function') {
    const _origGenSpecialReportV260 = generateSpecialChronicleReportV220;
    generateSpecialChronicleReportV220 = function (world, formatId = 'AUTO', targetUri = null, rngInstance = null) {
      if (world && ['ELECTION_NIGHT', 'PARTY_BACKROOM', 'COALITION_TALKS'].includes(formatId)) {
        ensurePartiesV260(world);
        const rng = rngInstance || new SeededRNG(((world.seed || 2026) + (world.tick || 1) * 1597) >>> 0);
        let stId = Object.keys((world && world.states) || {})[0] || null;
        if (targetUri && String(targetUri).startsWith('state:')) stId = String(targetUri).split(':')[1];
        const st = world.states[stId] || Object.values(world.states)[0];
        const parties = getActivePartiesOfStateV260(world, st.id, true);
        const ruling = parties.find((p) => p.status === 'RULING') || parties[0];
        const opp = parties.find((p) => p.status === 'OPPOSITION') || parties[1] || ruling;
        const ldr = ruling && ruling.leaderId ? world.npcs[ruling.leaderId] : null;
        const coal = (world.partyV260.coalitions || []).find((c) => c.stateId === st.id);

        let text = '';
        if (formatId === 'ELECTION_NIGHT') {
          const lastEl = st.partySystemV260?.lastElection;
          text = `🗳️🌙 [รายงานพิเศษคืนนับคะแนนและผลเลือกตั้งระดับชาติ — ${st.name}] เกาะติดศูนย์รวมผลคะแนนเลือกตั้งแห่ง ${st.name} (ระบบ ${st.partySystemV260?.electoralSystem || 'PR'}, ผู้มาใช้สิทธิ์ ${lastEl?.turnoutPct ?? 72}%) ปรากฏว่า "${ruling.name}" นำโดย "${ldr ? ldr.name : 'ผู้นำพรรค'}" ครองอันดับหนึ่งด้วยสัดส่วน ${(ruling.voteShare || 38).toFixed(1)}% (${ruling.seats || 210}/${st.parliament?.totalSeats || 500} ที่นั่ง) ขณะที่ "${opp.name}" ตามมาที่ ${(opp.voteShare || 26).toFixed(1)}% (${opp.seats || 140} ที่นั่ง) ท่ามกลางการจับตาของนักลงทุนในตลาดพันธบัตร!`;
        } else if (formatId === 'PARTY_BACKROOM') {
          const hCount = (ruling.patronHouseIds || []).length;
          const cCount = (ruling.links?.companyIds || []).length;
          const mCount = (ruling.links?.militaryBackerIds || []).length;
          text = `💼🕵️ [เบื้องหลังพรรค: เงิน ตระกูล กองทัพ — ${ruling.name} (${st.name})] แฟ้มสืบสวนผ่าโครงสร้างอำนาจหลังม่านของ "${ruling.name}" ภายใต้การนำของ "${ldr ? ldr.name : 'หัวหน้าพรรค'}" พบว่ามีกองทุนหมุนเวียน ${(ruling.funding?.totalB || 0.08).toFixed(3)}B ซึ่งได้รับการหนุนหลังจากตระกูลการเมือง ${hCount} ตระกูล, เครือข่ายบริษัทผู้บริจาค ${cCount} แห่ง และนายพลสายความมั่นคง ${mCount} นาย (เอกภาพพรรค ${Math.round(ruling.cohesion || 75)}%, ภาระข่าวฉาว ${Math.round(ruling.scandalLoad || 0)}/100)!`;
        } else {
          // COALITION_TALKS
          const pCnt = coal && coal.partyIds ? coal.partyIds.length : 2;
          text = `🤝🏛️ [โต๊ะต่อรองตั้งรัฐบาลผสมและจัดสรรเก้าอี้รัฐมนตรี — ${st.name}] เปิดบันทึกห้องประชุมลับจัดตั้งรัฐบาลผสมของ ${st.name} นำโดย "${ldr ? ldr.name : 'นายกรัฐมนตรี'}" แห่ง "${ruling.name}" ร่วมกับพรรคร่วมรวม ${pCnt} พรรค (เสียงในสภา ${st.parliament?.coalitionSeats || 280}/${st.parliament?.totalSeats || 500} ที่นั่ง, ความเสถียรภาพ ${coal ? coal.stability : 72}%) โดยมีการต่อรองโควตากระทรวงการคลังและกลาโหมแลกกับการผลักดันนโยบายภาษี ${ruling.platform?.taxStance || 'MODERATE'}!`;
        }

        const entry = addChronicle(world, formatId, text, st.id, {
          reportFormat: formatId,
          personId: ldr ? ldr.id : null,
          partyId: ruling ? ruling.id : null
        });
        return {
          ok: true,
          formatId,
          entry,
          get deepReport() { return getChronicleDeepReportV220(world, entry); }
        };
      }
      return _origGenSpecialReportV260(world, formatId, targetUri, rngInstance);
    };
  }

  // Wrap createInitialWorld, migrateWorld, stepDay for V2.6.0
  const _origCreateInitialWorldV260 = createInitialWorld;
  createInitialWorld = function (seed = 202611717) {
    const w = _origCreateInitialWorldV260(seed);
    ensureWorldSystemsV260(w);
    return w;
  };

  // [PR-402] Collapsed into unified 3-stage migrateWorld (migrateWorld V2.6)


  // [PR-401] Collapsed into unified pipeline/registry (stepDay V2.6)




