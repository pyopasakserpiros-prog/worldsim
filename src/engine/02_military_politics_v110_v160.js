  // =========================================================================
  // PATCH 1.1.0 FEATURE: NPC FOUNDING A NEW STATE / SECESSION / COUP / REBELLION
  // =========================================================================
  const NEW_STATE_COLORS = ['#f43f5e', '#8b5cf6', '#14b8a6', '#eab308', '#f97316', '#06b6d4', '#ec4899', '#84cc16'];
  const NEW_STATE_FLAGS = ['🚩', '🦅', '🦁', '⭐', '🔥', '🛡️', '⚔️', '👑'];

  function triggerNPCFoundNewState(world, founderNpc, originCity = null) {
    if (!founderNpc || !founderNpc.alive) return { ok: false, reason: 'ไม่พบตัวละครผู้ก่อตั้งรัฐ' };
    const parentState = world.states[founderNpc.stateId];
    const parentCities = Object.values(world.cities).filter((c) => c.stateId === founderNpc.stateId);
    const targetCity =
      originCity ||
      (founderNpc.assignedNodeId && world.cities[founderNpc.assignedNodeId]) ||
      parentCities.find((c) => !c.isCapital) ||
      parentCities[0];

    if (!targetCity) return { ok: false, reason: 'ไม่พบเมืองฐานที่มั่นสำหรับตั้งรัฐใหม่' };

    const idx = Object.keys(world.states).length;
    let newStateId;
    do { newStateId = 'ST_' + (++world.nextId); } while (world.states[newStateId]);
    const cityCleanName = targetCity.name.split(' ')[0];
    const isMilitary = founderNpc.track === 'military';
    const stateTitle = isMilitary
      ? `รัฏฐาธิปัตย์แห่ง${cityCleanName} (${cityCleanName} Sovereign State)`
      : `สาธารณรัฐอิสระ${cityCleanName} (Free Republic of ${cityCleanName})`;

    const newState = {
      id: newStateId,
      parentStateId: parentState ? parentState.id : null,
      foundedTick: world.tick || 0,
      regimeCategory: isMilitary ? 'Military_Junta' : 'Democracy',
      name: stateTitle,
      shortName: cityCleanName.slice(0, 3).toUpperCase() || newStateId,
      flag: NEW_STATE_FLAGS[idx % NEW_STATE_FLAGS.length],
      region: parentState ? parentState.region : 'Global',
      color: NEW_STATE_COLORS[idx % NEW_STATE_COLORS.length],
      policy: isMilitary ? 'Militarist' : 'Expansionist',
      governmentType: isMilitary ? 'คณะผู้ยึดอำนาจปกครองตนเอง (Military Junta)' : 'สาธารณรัฐตั้งใหม่ (Emergent Republic)',
      gdpB: Math.max(280, Math.round((parentState ? parentState.gdpB : 1200) * 0.18)),
      treasuryB: Math.max(95, Math.round((parentState ? parentState.treasuryB : 250) * 0.22)),
      taxRate: 0.20,
      stability: 74,
      approval: 79,
      educationIndex: parentState ? parentState.educationIndex : 80,
      mapCenter: { x: targetCity.x, y: targetCity.y },
      primaryTank: parentState ? parentState.primaryTank : 'Type99A',
      primaryAPC: parentState ? parentState.primaryAPC : 'BTR82A',
      primaryArtillery: parentState ? parentState.primaryArtillery : 'CAESAR_155',
      primarySAM: parentState ? parentState.primarySAM : 'IRIS_T_SLM',
      primaryFighter: parentState ? parentState.primaryFighter : 'F35A',
      primaryCarrierFighter: parentState ? parentState.primaryCarrierFighter : 'F35C',
      secondaryCarrierFighter: 'Rafale_M',
      lore: `ก่อตั้งขึ้นในปี ${world.year} โดย ${founderNpc.name} (${founderNpc.personality.archetypeLabel}) จากแรงขับดันด้านความทะเยอทะยานและอุดมการณ์ทางการเมือง โดยใช้ ${targetCity.name} เป็นเมืองหลวง`,
      relations: {},
      budgetAllocation: { military: 0.38, infrastructure: 0.28, education: 0.16, logistics: 0.18 },
      logisticsDirty: true,
      frontlineDirty: true,
      vacancyDirty: true,
      warPlan: null,
      positions: {
        HEAD_OF_STATE: founderNpc.id,
        DEFENSE_MINISTER: null,
        SUPREME_COMMANDER: null,
        LOGISTICS_CHIEF: null,
        FINANCE_MINISTER: null
      }
    };

    world.states[newStateId] = newState;

    // Transfer origin city (and any nearby sympathetic non-capital city) to the new state
    if (!targetCity.geoGroupId) targetCity.geoGroupId = targetCity.originalOwnerId || targetCity.stateId;
    targetCity.stateId = newStateId;
    targetCity.currentOwnerId = newStateId;
    targetCity.originalOwnerId = newStateId;
    targetCity.isOccupied = false;
    targetCity.assimilation = 100;
    targetCity.unrest = 12;
    targetCity.resentment = 0;
    targetCity.isCapital = true;
    targetCity.governorId = founderNpc.id;

    // Unassign founder from old state posts and promote to HEAD_OF_STATE of the new state
    unassignNPCFromPosts(world, founderNpc);
    founderNpc.stateId = newStateId;
    promoteNPC(world, founderNpc, 'HEAD_OF_STATE', targetCity.id);
    founderNpc.satisfaction = 95;
    founderNpc.grievance = 5;
    founderNpc.humanThought = `ประสบความสำเร็จในการก่อตั้ง "${stateTitle}" และขึ้นดำรงตำแหน่งผู้นำสูงสุด!`;
    recordNPCMemory(founderNpc, world.year, `ประกาศแยกตัวและสถาปนารัฐใหม่ "${stateTitle}" ณ เมือง ${targetCity.name}`);

    // Create a dedicated Military Camp for the new state
    const campId = `CAMP_${newStateId}_GUARD`;
    const eq = createEmptyEquipmentBag();
    eq.tanks[newState.primaryTank] = 65;
    eq.apcs[newState.primaryAPC] = 95;
    eq.artillery[newState.primaryArtillery] = 40;
    eq.airDefense[newState.primarySAM] = 16;
    eq.aircraft[newState.primaryFighter] = 18;
    eq.logistics.HEMTT_Truck = 35;

    world.camps[campId] = {
      id: campId,
      name: `กองบัญชาการพิทักษ์เอกราช ${cityCleanName}`,
      stateId: newStateId,
      type: 'permanent_camp',
      x: targetCity.x + 8,
      y: targetCity.y - 6,
      terrain: targetCity.terrain || 'plains',
      troops: 14000,
      commanderId: founderNpc.id,
      readiness: 90,
      fortification: 78,
      supplies: { fuel: 1800, ammo: 1700, rations: 2000, spareParts: 700 },
      daysOfSupply: 25,
      equipment: eq
    };

    // Set diplomatic relations (Hostile/Truce with parent state, Peace with others)
    Object.keys(world.states).forEach((otherId) => {
      if (otherId === newStateId) return;
      const isParent = parentState && otherId === parentState.id;
      const status = isParent ? 'Hostile' : 'Peace';
      const score = isParent ? 22 : 58;
      newState.relations[otherId] = { status, score };
      world.states[otherId].relations[newStateId] = { status, score };
    });

    const rng = new SeededRNG(world.seed + world.tick + world.nextId);
    if (typeof ensureStateParliamentAndStrategicStatus === 'function') ensureStateParliamentAndStrategicStatus(world, newState);
    if (typeof ensureStateStrategicResources === 'function') ensureStateStrategicResources(world, newState);
    if (typeof ensureStateWorldSystems === 'function') ensureStateWorldSystems(world, newState);
    if (typeof ensureGlobalFinanceAndCurrencyV210 === 'function') ensureGlobalFinanceAndCurrencyV210(world);
    if (typeof ensureWorldSystemsV230 === 'function') ensureWorldSystemsV230(world);
    if (typeof ensureLifePathStateV270 === 'function') ensureLifePathStateV270(world);
    if (typeof computeStateNeedsV270 === 'function') newState.needsV270 = computeStateNeedsV270(world, newState);
    if (typeof ensurePartiesV260 === 'function') ensurePartiesV260(world);
    if (typeof ensureKinV250 === 'function') ensureKinV250(world);
    fillInstitutionalVacancies(world, rng);
    if (typeof syncCityIndex === 'function') syncCityIndex(world);
    if (typeof ensureDeepMilitaryGraphV150 === 'function') ensureDeepMilitaryGraphV150(world, { force: true });

    const narrative = `🚩 [สถาปนารัฐใหม่!] ${founderNpc.name} (${founderNpc.personality.archetypeLabel}, ความทะเยอทะยาน ${founderNpc.personality.ambition}) รวบรวมฐานอำนาจและกำลังพลประกาศแยกตัวจาก ${parentState ? parentState.name : 'รัฐเดิม'} ก่อตั้ง "${stateTitle}" โดยมี ${targetCity.name} เป็นเมืองหลวงแห่งใหม่!`;
    addChronicle(world, 'FOUNDATION', narrative, newStateId, { personId: founderNpc.id, cityId: targetCity.id });
    return { ok: true, newState, narrative };
  }

  function triggerMilitaryCoup(world, generalNpc) {
    if (!generalNpc || !generalNpc.alive || generalNpc.retired || (generalNpc.imprisonedUntilTick || 0) > (world.tick || 0)) {
      return { ok: false, reason: 'ผู้ก่อการไม่อยู่ในสถานะปฏิบัติการได้' };
    }
    const st = world.states[generalNpc.stateId];
    if (!st || st.isExiled || stateCities(world, st.id).length === 0) {
      return { ok: false, reason: 'ไม่พบรัฐเป้าหมายหรือรัฐอยู่ในสถานะลี้ภัย' };
    }
    if (world._inTick160) {
      const isMil = generalNpc.track === 'military' || ['SUPREME_COMMANDER', 'ARMY_CHIEF', 'DEFENSE_MINISTER', 'AIR_CHIEF', 'NAVY_CHIEF', 'AIR_FORCE_CHIEF'].includes(generalNpc.positionId);
      if (!isMil) return { ok: false, reason: 'ไม่ใช่ผู้นำทางทหาร' };
    }

    const oldLeaderId = st.positions.HEAD_OF_STATE;
    const oldLeader = oldLeaderId ? world.npcs[oldLeaderId] : null;
    if (oldLeader && oldLeader.id === generalNpc.id) {
      return { ok: false, reason: `${generalNpc.name} เป็นผู้นำสูงสุดของรัฐนี้อยู่แล้ว` };
    }

    // Calculate Coup Power vs Government Loyalist Power
    const coupPower =
      generalNpc.authority * 1.2 +
      generalNpc.knowledge.military * 0.9 +
      generalNpc.experience.commandExp * 0.8 +
      generalNpc.personality.ambition * 0.6 +
      (100 - st.stability) * 1.1;

    const loyalistPower =
      (oldLeader ? oldLeader.authority + oldLeader.knowledge.politics : 80) +
      st.stability * 1.1 +
      st.approval * 0.9;

    const coupSuccess = coupPower >= loyalistPower * 0.82;
    st._lastCoupTick = world.tick || 0;

    if (coupSuccess) {
      st.preCoupRegimeCategory = st.preCoupRegimeCategory || st.regimeCategory;
      if (oldLeader) {
        retireNPC(world, oldLeader);
        recordNPCMemory(oldLeader, world.year, `ถูกยึดอำนาจในการรัฐประหารนำโดย ${generalNpc.name}`);
      }
      if (typeof unassignNPCFromPosts === 'function') {
        unassignNPCFromPosts(world, generalNpc);
      } else {
        Object.keys(st.positions || {}).forEach((pk) => {
          if (st.positions[pk] === generalNpc.id) st.positions[pk] = null;
        });
      }
      if (st.positions.PRIME_MINISTER && st.positions.PRIME_MINISTER !== generalNpc.id) {
        const oldPm = world.npcs[st.positions.PRIME_MINISTER];
        if (oldPm && oldPm.id !== oldLeaderId) {
          oldPm.positionId = 'SENIOR_OFFICIAL';
          if (POSITION_MATRIX.SENIOR_OFFICIAL) oldPm.positionTitle = POSITION_MATRIX.SENIOR_OFFICIAL.title;
        }
        st.positions.PRIME_MINISTER = generalNpc.id;
      }
      promoteNPC(world, generalNpc, 'HEAD_OF_STATE');
      st.positions.HEAD_OF_STATE = generalNpc.id;
      st.governmentType = 'คณะปฏิรูปการปกครองแผ่นดิน (Military Junta)';
      st.regimeCategory = 'Military_Junta';
      if (st.legislationV230) st.legislationV230.regimePowerStructure = 'Military_Junta';
      if (st.underground) st.underground.active = true;
      st.policy = 'Militarist';
      st.stability = Math.max(20, rnd1(st.stability - 12));
      st.approval = Math.max(15, rnd1(st.approval - 8));
      generalNpc.satisfaction = 92;
      generalNpc.grievance = 8;
      generalNpc.humanThought = `ยึดอำนาจสำเร็จและขึ้นเป็นผู้นำสูงสุดของ ${st.shortName} เพื่อจัดระเบียบความมั่นคงใหม่`;
      recordNPCMemory(generalNpc, world.year, `นำกำลังทหารก่อการรัฐประหารยึดอำนาจการปกครองใน ${st.name} สำเร็จ`);

      const msg = `⚡🪖 [รัฐประหารสำเร็จ!] ${generalNpc.name} อาศัยจังหวะที่รัฐบาล ${st.name} มีความนิยมและเสถียรภาพลดลง เคลื่อนกำลังรถถังและหน่วยรบเข้ายึดศูนย์บัญชาการ ปลด ${oldLeader ? oldLeader.name : 'ผู้นำเดิม'} และสถาปนาตนเป็นผู้นำรัฐคนใหม่ เปลี่ยนนโยบายสู่ Militarist!`;
      addChronicle(world, 'COUP', msg, st.id, { personId: generalNpc.id });
      return { ok: true, success: true, summary: msg };
    } else {
      generalNpc.satisfaction = 15;
      generalNpc.mistakes += 2;
      retireNPC(world, generalNpc);
      st.stability = Math.max(12, rnd1(st.stability - 6));
      const msg = `🛡️ [สกัดกั้นการรัฐประหาร!] ความพยายามก่อรัฐประหารของ ${generalNpc.name} ใน ${st.name} ล้มเหลว เนื่องจากหน่วยกำลังรักษาพระนครและฐานเสียงรัฐบาลของ ${oldLeader ? oldLeader.name : 'ผู้นำรัฐ'} ยังคงเหนียวแน่น ผู้ก่อการถูกปลดจากตำแหน่งทันที!`;
      addChronicle(world, 'COUP', msg, st.id, { personId: generalNpc.id });
      return { ok: true, success: false, summary: msg };
    }
  }

  function triggerArmedRebellion(world, rebelNpc) {
    if (!rebelNpc || !rebelNpc.alive) return { ok: false, reason: 'ไม่พบตัวละคร' };
    const st = world.states[rebelNpc.stateId];
    const stateCities = Object.values(world.cities).filter((c) => c.stateId === st.id);
    const targetCity =
      (rebelNpc.homeCityId && world.cities[rebelNpc.homeCityId]) ||
      stateCities.find((c) => !c.isCapital) ||
      stateCities[0];
    if (!targetCity) return { ok: false, reason: 'ไม่พบเมือง' };

    targetCity.isFrontline = true;
    targetCity.threatLevel = 85;
    targetCity.safety = Math.max(25, (targetCity.safety || 80) - 35);
    st.stability = Math.max(35, st.stability - 10);
    st.logisticsDirty = true;
    rebelNpc.humanThought = `นำมวลชนและกองกำลังติดอาวุธลุกฮือต่อต้านรัฐบาลที่เมือง ${targetCity.name}!`;
    recordNPCMemory(rebelNpc, world.year, `ปลุกระดมการกบฏและก่อความไม่สงบขึ้นที่ ${targetCity.name}`);

    const msg = `🔥🚩 [กบฏและการลุกฮือ!] ${rebelNpc.name} (${rebelNpc.positionTitle}) เกิดความคับข้องใจสูงสุด (ความไม่พอใจ ${rebelNpc.grievance}%) นำกองกำลังติดอาวุธและมวลชนลุกฮือก่อกบฏที่เมือง ${targetCity.name} (${st.shortName}) รัฐบาลกลางต้องเร่งส่งกำลังทหารเข้าควบคุมพื้นที่!`;
    addChronicle(world, 'REBELLION', msg, st.id, { personId: rebelNpc.id, cityId: targetCity.id });
    return { ok: true, summary: msg, city: targetCity };
  }

  // =========================================================================
  // PATCH 1.1.0 FEATURE: MULTI-FRONT WARFARE & REALISTIC COMBAT POTENTIAL
  // =========================================================================
  function calculateStateCombatPotential(world, stateId) {
    const m = getStateSummaryMetrics(world, stateId);
    if (!m) return { totalPower: 0, landPower: 0, airPower: 0, navalPower: 0, supplyReadiness: 0, commanderBonus: 1.0 };

    const st = m.state;
    const supCmd = st.positions.SUPREME_COMMANDER ? world.npcs[st.positions.SUPREME_COMMANDER] : null;
    const defMin = st.positions.DEFENSE_MINISTER ? world.npcs[st.positions.DEFENSE_MINISTER] : null;

    // Supply Readiness factor (0.35 to 1.25): armies without fuel/ammo suffer severe combat penalty!
    const totalNodes = Math.max(1, m.cities.length + m.camps.length);
    const avgSupplyPerNode = (m.totalFuel + m.totalAmmo) / totalNodes;
    const supplyReadiness = Math.min(1.25, Math.max(0.35, +(avgSupplyPerNode / 2800).toFixed(2)));

    // Commander human skill multiplier
    const cmdSkill = supCmd
      ? 1 + (supCmd.knowledge.military * 0.003 + supCmd.experience.combatExp * 0.0025 + (supCmd.intelligence - 50) * 0.002)
      : 1.0;

    // Equipment model-weighted Land, Air, and Naval Power
    const landRaw =
      m.eqTotals.tanks * 3.8 +
      m.eqTotals.apcs * 1.9 +
      m.eqTotals.artillery * 3.4 +
      m.totalTroops * 0.012;
    const airRaw =
      m.eqTotals.aircraft * 7.5 +
      m.eqTotals.airDefense * 4.5;
    const navalRaw =
      m.carriers.length * 680 +
      m.eqTotals.carrierAircraft * 8.5;

    const landPower = Math.round(landRaw * supplyReadiness * cmdSkill);
    const airPower = Math.round(airRaw * supplyReadiness * cmdSkill);
    const navalPower = Math.round(navalRaw * supplyReadiness * cmdSkill);
    const totalPower = landPower + airPower + navalPower;

    return {
      stateId,
      stateName: st.name,
      totalPower,
      landPower,
      airPower,
      navalPower,
      supplyReadinessPct: Math.round(supplyReadiness * 100),
      commanderBonusPct: Math.round((cmdSkill - 1) * 100),
      commanderName: supCmd ? supCmd.name : defMin ? defMin.name : 'เสนาธิการร่วม',
      tanks: m.eqTotals.tanks,
      artillery: m.eqTotals.artillery,
      aircraft: m.eqTotals.aircraft,
      carriers: m.carriers.length,
      troops: m.totalTroops
    };
  }

  function ensureWarMultiFronts(world, war) {
    if (!war) return;
    const atkPot = calculateStateCombatPotential(world, war.attackerId);
    const defPot = calculateStateCombatPotential(world, war.defenderId);
    war.attackerPotential = atkPot;
    war.defenderPotential = defPot;

    if (!war.fronts || war.fronts.length === 0) {
      const stA = world.states[war.attackerId];
      const stB = world.states[war.defenderId];
      const citiesA = Object.values(world.cities).filter((c) => c.stateId === war.attackerId);
      const citiesB = Object.values(world.cities).filter((c) => c.stateId === war.defenderId);
      const cityB1 = citiesB[0] || { name: 'แนวหน้าหลัก', x: 500, y: 250, terrain: 'plains' };
      const cityB2 = citiesB[1] || citiesB[0] || { name: 'แนวปีกยุทธศาสตร์', x: 520, y: 270, terrain: 'mountain' };
      const seaCross = requiresSeaCrossing(world, stA, stB);
      const lacksNavalSup = seaCross && atkPot.navalPower < defPot.navalPower * 0.45 && (atkPot.carriers || 0) === 0;
      const atkMult = (war.attackerCoalitionCommand?.combatMultiplier || 1) * (lacksNavalSup ? 0.55 : 1);
      const defMult = war.defenderCoalitionCommand?.combatMultiplier || 1;

      war.fronts = [
        {
          id: `${war.id}_FRONT_1`,
          name: `แนวรบที่ 1: ${seaCross ? 'สมรภูมิยกพลขึ้นบก' : 'สมรภูมิภาคพื้นดินหลัก'} (${cityB1.name})`,
          type: seaCross ? 'amphibious_assault' : 'land_primary',
          terrain: seaCross ? 'coastal' : (cityB1.terrain || 'plains'),
          x: Math.round(((stA ? stA.mapCenter.x : 400) + cityB1.x) / 2),
          y: Math.round(((stA ? stA.mapCenter.y : 250) + cityB1.y) / 2),
          controlPct: 50, // >50 favors attacker, <50 favors defender
          attackerPower: Math.round(atkPot.landPower * atkMult),
          defenderPower: Math.round(defPot.landPower * defMult),
          statusText: seaCross ? 'ปฏิบัติการยกพลขึ้นบกข้ามทะเล' : 'กำลังปะทะด้วยยานเกราะและปืนใหญ่'
        },
        {
          id: `${war.id}_FRONT_2`,
          name: `แนวรบที่ 2: แนวรบปีกยุทธศาสตร์และเส้นทางส่งกำลัง (${cityB2.name})`,
          type: 'land_flank',
          terrain: cityB2.terrain || 'mountain',
          x: Math.round(((stA ? stA.mapCenter.x : 400) + cityB2.x) / 2) + 18,
          y: Math.round(((stA ? stA.mapCenter.y : 250) + cityB2.y) / 2) - 14,
          controlPct: 50,
          attackerPower: Math.round(atkPot.landPower * 0.65 * atkMult),
          defenderPower: Math.round(defPot.landPower * 0.70 * defMult),
          statusText: 'รบหน่วงเวลาและตัดเส้นทางลำเลียงเสบียง'
        },
        {
          id: `${war.id}_FRONT_3`,
          name: `แนวรบที่ 3: สมรภูมิครองอากาศและระบบป้องกันภัยทางอากาศ (Air & SAM Theater)`,
          type: 'air_theater',
          terrain: 'airspace',
          x: cityB1.x - 12,
          y: cityB1.y - 12,
          controlPct: 50,
          attackerPower: atkPot.airPower,
          defenderPower: defPot.airPower,
          statusText: 'ดวลฝูงบินรบยุคที่ 5 และระบบ SAM'
        }
      ];

      if (atkPot.navalPower > 0 || defPot.navalPower > 0) {
        war.fronts.push({
          id: `${war.id}_FRONT_4`,
          name: `แนวรบที่ 4: สมรภูมิทางทะเลและกองเรือบรรทุกเครื่องบิน (Maritime CSG Theater)`,
          type: 'naval_theater',
          terrain: 'ocean',
          x: Math.min(940, cityB1.x + 30),
          y: Math.min(490, cityB1.y + 28),
          controlPct: 50,
          attackerPower: atkPot.navalPower,
          defenderPower: defPot.navalPower,
          statusText: 'ปฏิบัติการครองทะเลและโจมตีจากเรือบรรทุกเครื่องบิน'
        });
      }
    } else {
      // Refresh front power numbers dynamically and advance frontline control based on realistic potential ratio!
      const stA = world.states[war.attackerId];
      const stB = world.states[war.defenderId];
      const seaCross = requiresSeaCrossing(world, stA, stB);
      const lacksNavalSup = seaCross && atkPot.navalPower < defPot.navalPower * 0.45 && (atkPot.carriers || 0) === 0;
      const atkMult = (war.attackerCoalitionCommand?.combatMultiplier || 1) * (lacksNavalSup ? 0.55 : 1);
      const defMult = war.defenderCoalitionCommand?.combatMultiplier || 1;
      war.fronts.forEach((fr) => {
        if (fr.type === 'land_primary' || fr.type === 'amphibious_assault') {
          fr.attackerPower = Math.round(atkPot.landPower * atkMult);
          fr.defenderPower = Math.round(defPot.landPower * defMult);
        } else if (fr.type === 'land_flank') {
          fr.attackerPower = Math.round(atkPot.landPower * 0.65 * atkMult);
          fr.defenderPower = Math.round(defPot.landPower * 0.72 * defMult * (fr.terrain === 'mountain' ? 1.2 : 1.0));
        } else if (fr.type === 'air_theater') {
          fr.attackerPower = atkPot.airPower;
          fr.defenderPower = defPot.airPower;
        } else if (fr.type === 'naval_theater') {
          fr.attackerPower = atkPot.navalPower;
          fr.defenderPower = defPot.navalPower;
        }
        const ratio = (fr.attackerPower + 100) / Math.max(100, fr.defenderPower + 100);
        const shift = Math.max(-4, Math.min(4, Math.round((ratio - 1) * 5)));
        fr.controlPct = Math.min(98, Math.max(2, fr.controlPct + shift));
        if (fr.controlPct >= 65) {
          fr.statusText = `ฝ่ายรุก (${war.attackerId}) ได้เปรียบและรุกคืบ (${fr.controlPct}%)`;
        } else if (fr.controlPct <= 35) {
          fr.statusText = `ฝ่ายรับ (${war.defenderId}) ต้านทานแข็งแกร่งและตีโต้ (${100 - fr.controlPct}%)`;
        } else {
          fr.statusText = `สมรภูมิคู่คี่ก้ำกึ่ง (ฝ่ายรุกครองพื้นที่ ${fr.controlPct}%)`;
        }
      });
    }
  }

  // =========================================================================
  // PATCH 1.1.0 FEATURE: WHAT-IF CAUSALITY SANDBOX ("เครื่องมือสร้างประวัติศาสตร์ What-If")
  // =========================================================================
  function injectWhatIfBudgetWindfall(world, stateId, amountB = 500) {
    const st = world.states[stateId];
    if (!st) return { ok: false, reason: 'ไม่พบรัฐเป้าหมาย' };

    const oldTreasury = st.treasuryB;
    st.treasuryB = +(st.treasuryB + amountB).toFixed(1);
    st.gdpB = +(st.gdpB + Math.round(amountB * 0.35)).toFixed(1);

    const head = st.positions.HEAD_OF_STATE ? world.npcs[st.positions.HEAD_OF_STATE] : null;
    const finMin = st.positions.FINANCE_MINISTER ? world.npcs[st.positions.FINANCE_MINISTER] : null;
    const defMin = st.positions.DEFENSE_MINISTER ? world.npcs[st.positions.DEFENSE_MINISTER] : null;

    // Immediate & Cascading Historical Consequences based on Leader/Cabinet Personalities!
    const stateCities = Object.values(world.cities).filter((c) => c.stateId === stateId);
    const stateCamps = Object.values(world.camps).filter((c) => c.stateId === stateId);

    // 1. Economic & Urban Mega-Project Boom
    stateCities.forEach((c) => {
      c.infrastructure = Math.min(100, +(c.infrastructure + 4).toFixed(1));
      c.economy = Math.min(100, +(c.economy + 4.5).toFixed(1));
      c.activeProject = `เมกะโปรเจกต์ความเร็วสูงและนิคมเทคโนโลยีจากงบอัดฉีดพิเศษ ($${amountB}B)`;
      c.projectProgress = Math.min(100, (c.projectProgress || 30) + 35);
    });

    // 2. Military Modernization Surge
    if (stateCamps.length > 0) {
      const mainCamp = stateCamps[0];
      mainCamp.equipment.tanks[st.primaryTank] = (mainCamp.equipment.tanks[st.primaryTank] || 0) + Math.round(amountB * 0.12);
      mainCamp.equipment.aircraft[st.primaryFighter] = (mainCamp.equipment.aircraft[st.primaryFighter] || 0) + Math.round(amountB * 0.05);
      mainCamp.equipment.airDefense[st.primarySAM] = (mainCamp.equipment.airDefense[st.primarySAM] || 0) + Math.round(amountB * 0.04);
      mainCamp.supplies.fuel += amountB * 8;
      mainCamp.supplies.ammo += amountB * 7;
      st.logisticsDirty = true;
    }

    // 3. Political & Geopolitical Doctrine Shift
    let doctrineEffect = '';
    if (head && (head.personality.ambition >= 78 || head.personality.archetype === 'power_seeker')) {
      st.policy = st.gdpB > 3500 ? 'Naval Expansion' : 'Expansionist';
      doctrineEffect = `ผู้นำ ${head.name} ซึ่งมีความทะเยอทะยานสูง (${head.personality.ambition}) ตัดสินใจเปลี่ยนยุทธศาสตร์ชาติเป็น [${st.policy}] เพื่อขยายอิทธิพลเหนือประเทศเพื่อนบ้าน`;
    } else {
      st.policy = 'Industrialization';
      doctrineEffect = `รัฐบาลนำโดย ${head ? head.name : st.shortName} และ รมว.คลัง ${finMin ? finMin.name : ''} มุ่งเน้นยุทธศาสตร์ [${st.policy}] สร้างฐานอุตสาหกรรมและเทคโนโลยีระยะยาว`;
    }

    const narrative = `💡💰 [What-If ประวัติศาสตร์เปลี่ยน: อัดฉีดงบ $${amountB}B ให้ ${st.name}] งบคงคลังพุ่งจาก $${oldTreasury}B เป็น $${st.treasuryB}B! ผลลัพธ์ที่ตามมา: (1) เมืองทั้ง ${stateCities.length} แห่งเปิดเมกะโปรเจกต์ยกระดับโครงสร้างพื้นฐานทันที, (2) กองทัพจัดซื้อรถถัง ${st.primaryTank} และฝูงบิน ${st.primaryFighter} เพิ่มเติมเข้าคลังแสง, (3) ${doctrineEffect}`;
    addChronicle(world, 'WHAT_IF', narrative, st.id);
    if (world.whatIfHistory) {
      world.whatIfHistory.unshift({ tick: world.tick, date: world.dateString, stateId: st.id, title: `อัดฉีดงบประมาณ +$${amountB}B แก่ ${st.name}`, narrative });
    }
    return { ok: true, narrative };
  }

  function injectWhatIfCarrierForSmallState(world, stateId) {
    const st = world.states[stateId];
    if (!st) return { ok: false, reason: 'ไม่พบรัฐเป้าหมาย' };

    const csgId = `CSG_WHATIF_${st.id}_${++world.nextId}`;
    const csgName = `CSG ${st.shortName} Sovereign-Carrier #${world.nextId % 100}`;
    const rng = new SeededRNG(world.seed + world.tick + world.nextId);

    const adm = generateContextualNPC(world, rng, {
      stateId: st.id,
      age: rng.int(42, 56),
      track: 'military',
      archetype: 'military_purist',
      positionId: 'CARRIER_ADMIRAL',
      assignedNodeId: csgId
    });
    ensureNPCHumanPsychology(world, adm, rng);

    world.carriers[csgId] = {
      id: csgId,
      name: csgName,
      stateId: st.id,
      carrierClass: 'CVN_Ford',
      x: Math.min(940, Math.max(60, st.mapCenter.x + 18)),
      y: Math.min(495, Math.max(60, st.mapCenter.y + 28)),
      targetX: st.mapCenter.x + 18,
      targetY: st.mapCenter.y + 28,
      homePortX: st.mapCenter.x,
      homePortY: st.mapCenter.y,
      deckCapacity: 75,
      combatRadius: 150,
      hullIntegrity: 100,
      fortressArmor: 95,
      airDefenseRating: 93,
      isMobileFortress: true,
      posture: 'Emergent Supercarrier Task Force',
      commanderId: adm.id,
      embarkedAircraft: {
        [st.primaryCarrierFighter || 'F35C']: 30,
        FA18E_SuperHornet: 24,
        E2D_Hawkeye: 5
      },
      escorts: {
        DDG_ArleighBurke: 3,
        SSN_Virginia: 1,
        AOE_SupplyOiler: 1
      },
      supplies: {
        aviationFuel: 2800,
        fleetFuel: 3800,
        airOrdnance: 2500,
        rations: 2500,
        spareParts: 950
      },
      daysOfSupply: 28,
      sortiesLaunched: 0,
      lastSortieTick: -10
    };

    st.logisticsDirty = true;

    // Analyze What-If consequences depending on whether the state is a small/medium economy vs superpower!
    const isSmallOrMidEconomy = st.gdpB < 3500;
    let consequenceText = '';
    if (isSmallOrMidEconomy) {
      st.treasuryB = Math.max(15, +(st.treasuryB - 45).toFixed(1));
      st.taxRate = Math.min(0.35, +(st.taxRate + 0.03).toFixed(2));
      st.policy = 'Naval Expansion';
      consequenceText = `เนื่องจาก ${st.name} มีขนาดเศรษฐกิจระดับกลาง/เล็ก (GDP $${st.gdpB}B) การดูแลป้อมปราการลอยน้ำและฝูงบิน 59 ลำพร้อมเรือพิฆาตคุ้มกันทำให้ต้องดึงงบคงคลังและขึ้นภาษีเป็น ${Math.round(st.taxRate * 100)}% รวมถึงเจ้ากรมส่งกำลังบำรุงต้องเร่งดึงน้ำมันอากาศยานจากเมืองหลักไปเลี้ยงกองเรือ แต่ในทางยุทธศาสตร์ ดัชนีแสนยานุภาพทางทะเลของ ${st.shortName} พุ่งขึ้นเทียบชั้นมหาอำนาจภูมิภาคทันที!`;
    } else {
      st.policy = 'Naval Expansion';
      consequenceText = `ด้วยฐานเศรษฐกิจขนาดใหญ่ของ ${st.name} กองเรือบรรทุกเครื่องบินใหม่นี้ช่วยขยายรัศมีครองทะเลและส่งกำลังทางอากาศครอบคลุมน่านน้ำสากลได้อย่างสมบูรณ์`;
    }

    const narrative = `⚓🔬 [What-If ประวัติศาสตร์เปลี่ยน: มอบกองเรือบรรทุกเครื่องบิน "${csgName}" ให้ ${st.name}] ผู้บัญชาการกองเรือ ${adm.name} นำเรือบรรทุกเครื่องบินและฝูงบินรบ 59 ลำออกปฏิบัติการ! ผลกระทบเชิงระบบ: ${consequenceText}`;
    addChronicle(world, 'WHAT_IF', narrative, st.id, { personId: adm.id });
    if (world.whatIfHistory) {
      world.whatIfHistory.unshift({ tick: world.tick, date: world.dateString, stateId: st.id, title: `มอบกองเรือบรรทุกเครื่องบินแก่ ${st.name}`, narrative });
    }
    return { ok: true, carrier: world.carriers[csgId], narrative };
  }

  // Hook into stepDay to update multi-front wars and human psychology / emergent events periodically!
  // [PR-401] Collapsed into unified pipeline/registry (stepDay V1.0)



  // =========================================================================
  // PATCH 1.2.0 EXPANSION: STRATEGIC RESOURCES (OIL / CHIPS / RARE EARTHS / FOOD),
  // NAVAL BLOCKADE, INTERNATIONAL ARMS DEALS, PROXY WARS & POLITICAL DYNASTIES
  // =========================================================================
  const STRATEGIC_RESOURCE_PROFILES = {
    TH: { oil: 45, semiconductors: 62, rareEarths: 48, foodGrain: 96, exportSpecialty: 'อาหารและเกษตรแปรรูป (Global Kitchen)' },
    US: { oil: 92, semiconductors: 94, rareEarths: 72, foodGrain: 95, exportSpecialty: 'อากาศยานยุคที่ 5 อาวุธนำวิถี และชิป AI' },
    CN: { oil: 68, semiconductors: 88, rareEarths: 98, foodGrain: 86, exportSpecialty: 'แร่หายาก ยานเกราะ เรือรบ และอุตสาหกรรมหนัก' },
    EU: { oil: 42, semiconductors: 89, rareEarths: 52, foodGrain: 84, exportSpecialty: 'เครื่องจักรเซมิคอนดักเตอร์ รถถัง Leopard และเครื่องบิน Rafale' },
    RU: { oil: 97, semiconductors: 54, rareEarths: 92, foodGrain: 88, exportSpecialty: 'น้ำมัน ก๊าซธรรมชาติ ระบบ S-400 และขีปนาวุธ' },
    JP: { oil: 25, semiconductors: 95, rareEarths: 45, foodGrain: 58, exportSpecialty: 'เซมิคอนดักเตอร์ขั้นสูง เรดาร์ Aegis และหุ่นยนต์' },
    IN: { oil: 48, semiconductors: 72, rareEarths: 78, foodGrain: 90, exportSpecialty: 'ซอฟต์แวร์ เวชภัณฑ์ และขีปนาวุธยุทธศาสตร์' },
    ME: { oil: 99, semiconductors: 45, rareEarths: 55, foodGrain: 35, exportSpecialty: 'น้ำมันดิบและก๊าซธรรมชาติสำรองอันดับ 1 ของโลก' },
    VN: { oil: 58, semiconductors: 68, rareEarths: 82, foodGrain: 89, exportSpecialty: 'อิเล็กทรอนิกส์ แร่หายาก และข้าวส่งออก' },
    ID: { oil: 76, semiconductors: 50, rareEarths: 88, foodGrain: 78, exportSpecialty: 'นิกเกิล แร่แบตเตอรี่ ถ่านหิน และน้ำมันปาล์ม' },
    MM: { oil: 52, semiconductors: 25, rareEarths: 85, foodGrain: 68, exportSpecialty: 'แร่หายาก หยก และก๊าซธรรมชาติ' },
    SG: { oil: 82, semiconductors: 92, rareEarths: 35, foodGrain: 30, exportSpecialty: 'ชิปเซมิคอนดักเตอร์ การกลั่นน้ำมัน และการเงินโลก' },
    KR: { oil: 30, semiconductors: 97, rareEarths: 48, foodGrain: 55, exportSpecialty: 'ชิปหน่วยความจำ HBM ปืนใหญ่ K9 และเรือรบ' },
    AU: { oil: 72, semiconductors: 55, rareEarths: 95, foodGrain: 88, exportSpecialty: 'แร่เหล็ก ลิเธียม ยูเรเนียม และก๊าซ LNG' },
    GB: { oil: 68, semiconductors: 82, rareEarths: 45, foodGrain: 65, exportSpecialty: 'เทคโนโลยีเรดาร์ เครื่องยนต์ไอพ่น และการเงิน' },
    TR: { oil: 48, semiconductors: 65, rareEarths: 70, foodGrain: 80, exportSpecialty: 'โดรนรบทางยุทธวิธี ยานเกราะ และเหล็กกล้า' },
    EG: { oil: 66, semiconductors: 42, rareEarths: 58, foodGrain: 62, exportSpecialty: 'ค่าผ่านทางคลองสุเอซ ก๊าซเมดิเตอร์เรเนียน และสิ่งทอ' },
    BR: { oil: 86, semiconductors: 58, rareEarths: 90, foodGrain: 97, exportSpecialty: 'อาหารโลก แร่เหล็ก น้ำมันนอกชายฝั่ง และเครื่องบินลำเลียง' }
  };

  const ARMS_EXPORT_PACKAGES = {
    US: { sellerId: 'US', name: 'แพ็กเกจฝูงบิน F-35A & รถถัง M1A2 SEPv3 + Patriot PAC-3', costB: 48, equipment: { aircraft: { F35A: 14 }, tanks: { M1A2_SEPv3: 36 }, airDefense: { Patriot_PAC3: 8 }, artillery: { M142_HIMARS: 12 } } },
    CN: { sellerId: 'CN', name: 'แพ็กเกจฝูงบิน J-20S/J-35 & รถถัง ZTZ-99A/VT-4 + HQ-9B', costB: 42, equipment: { aircraft: { J20_MightyDragon: 14 }, tanks: { Type99A: 42 }, airDefense: { HQ9B: 10 }, artillery: { PLZ05_155: 16 } } },
    EU: { sellerId: 'EU', name: 'แพ็กเกจรถถัง Leopard 2A7V & เครื่องบิน Rafale M + ปืนใหญ่ CAESAR', costB: 44, equipment: { aircraft: { Rafale_M: 14 }, tanks: { Leopard2A7: 38 }, airDefense: { IRIS_T_SLM: 10 }, artillery: { CAESAR_155: 18 } } },
    RU: { sellerId: 'RU', name: 'แพ็กเกจระบบ S-400 Triumf & ขีปนาวุธ Iskander-M + รถถัง T-90M', costB: 38, equipment: { aircraft: { Su57_Felon: 12 }, tanks: { T90M_Proryv: 44 }, airDefense: { S400_Triumf: 12 }, artillery: { Iskander_M: 14 } } },
    KR: { sellerId: 'KR', name: 'แพ็กเกจยานเกราะและปืนใหญ่อัตตาจรอัจฉริยะ K-Defense', costB: 32, equipment: { tanks: { M1A2_SEPv3: 32 }, apcs: { M2A4_Bradley: 45 }, artillery: { CAESAR_155: 24 }, airDefense: { Patriot_PAC3: 6 } } }
  };

  function ensureStateStrategicResources(world, st) {
    if (!st) return;
    if (!st.strategicResources) {
      const prof = STRATEGIC_RESOURCE_PROFILES[st.id] || { oil: 60, semiconductors: 60, rareEarths: 60, foodGrain: 75, exportSpecialty: 'สินค้าอุตสาหกรรมและเกษตรกรรม' };
      st.strategicResources = {
        oil: prof.oil,
        semiconductors: prof.semiconductors,
        rareEarths: prof.rareEarths,
        foodGrain: prof.foodGrain,
        exportSpecialty: prof.exportSpecialty,
        blockadedBy: null,
        lastArmsDealTick: -30
      };
    }
  }

  function ensureDynastyTracking(world) {
    if (!world.dynasties) world.dynasties = {};
    if (world.kinV250 && world.kinV250._graphBuilt && world.kinV250.houses && typeof syncDynastiesWithKinV250 === 'function') {
      syncDynastiesWithKinV250(world);
      return;
    }
    Object.values(world.npcs).forEach((npc) => {
      if (!npc.alive) return;
      const key = `${npc.stateId}_${npc.lastName}`;
      if (!world.dynasties[key]) {
        world.dynasties[key] = {
          id: key,
          stateId: npc.stateId,
          familyName: `ตระกูล${npc.lastName}`,
          lastName: npc.lastName,
          prestige: 50,
          wealthM: 0,
          membersCount: 0,
          topPositionTitle: npc.positionTitle
        };
      }
    });

    // Recompute active dynasty metrics
    Object.values(world.dynasties).forEach((d) => {
      d.membersCount = 0;
      d.wealthM = 0;
      d.prestige = 40;
    });
    Object.values(world.npcs).forEach((npc) => {
      if (!npc.alive) return;
      const key = `${npc.stateId}_${npc.lastName}`;
      const d = world.dynasties[key];
      if (d) {
        d.membersCount += 1;
        d.wealthM = +(d.wealthM + (npc.wealthM || 5)).toFixed(1);
        d.prestige = Math.min(100, d.prestige + Math.round(npc.authority * 0.25 + npc.meritScore * 0.1));
        if (npc.authority >= 70) d.topPositionTitle = npc.positionTitle;
        npc.dynastyPrestige = d.prestige;
      }
    });
  }

  // Upgrade createInitialWorld to initialize Strategic Resources, Arms Contracts, Proxy Ops & Dynasties
  const _origCreateInitialWorldV110 = createInitialWorld;
  createInitialWorld = function (seed = 202611717) {
    const world = _origCreateInitialWorldV110(seed);
    world.version = VERSION;
    world.armsContracts = [];
    world.proxyOps = [];
    Object.values(world.states).forEach((st) => ensureStateStrategicResources(world, st));
    ensureDynastyTracking(world);
    return world;
  };

  // =========================================================================
  // 1. INTERNATIONAL ARMS DEAL & WEAPON SHIPMENT CONVOY SYSTEM
  // =========================================================================
  function executeInternationalArmsDeal(world, buyerStateId, sellerStateId = null) {
    const buyer = world.states[buyerStateId];
    if (!buyer || buyer.isExiled) return { ok: false, reason: 'ไม่พบรัฐผู้ซื้อหรือรัฐอยู่ในสถานะลี้ภัย' };
    ensureStateStrategicResources(world, buyer);

    if (buyer.strategicResources.blockadedBy) {
      return { ok: false, reason: `${buyer.name} กำลังถูกปิดล้อมทางทะเลโดยกองเรือของ ${buyer.strategicResources.blockadedBy} ไม่สามารถนำเข้าอาวุธทางทะเลได้!` };
    }

    // PR-302: Pick best friendly/non-hostile arms exporter by dynamic capability predicate
    const exporters = Object.keys(world.states).sort().filter((id) => {
      if (id === buyerStateId) return false;
      const cand = world.states[id];
      if (!isMajorArmsExporter(cand)) return false;
      const rel = buyer.relations?.[id];
      if (rel && (rel.status === 'War' || rel.status === 'Hostile')) return false;
      if ((buyer.sanctionedBy || []).includes(id) || (cand.sanctionedBy || []).includes(buyerStateId)) return false;
      return true;
    });
    let chosenSellerId = sellerStateId;
    if (!chosenSellerId || !world.states[chosenSellerId] || !isMajorArmsExporter(world.states[chosenSellerId]) || chosenSellerId === buyerStateId) {
      exporters.sort((a, b) => {
        const relA = buyer.relations?.[a]?.score ?? 50;
        const relB = buyer.relations?.[b]?.score ?? 50;
        if (relB !== relA) return relB - relA;
        return (world.states[b]?.defenseIndustry || 0) - (world.states[a]?.defenseIndustry || 0);
      });
      chosenSellerId = exporters[0] || null;
    }

    const seller = chosenSellerId ? world.states[chosenSellerId] : null;
    if (!seller || seller.isExiled) return { ok: false, reason: 'ไม่มีรัฐผู้ส่งออกอาวุธที่สามารถทำการค้าได้ในขณะนี้' };
    const pkg = buildDynamicArmsPackage(seller);
    ensureStateStrategicResources(world, seller);
    if (seller.strategicResources.blockadedBy) {
      return { ok: false, reason: `${seller.name} กำลังถูกปิดล้อมทางทะเล ไม่สามารถส่งออกอาวุธได้` };
    }
    const relAB = buyer.relations?.[seller.id];
    const relScore = relAB?.score ?? 50;
    if (relAB && (relAB.status === 'War' || relAB.status === 'Hostile')) {
      return { ok: false, reason: `${buyer.shortName} และ ${seller.shortName} อยู่ในสถานะ ${relAB.status} ไม่สามารถค้าอาวุธได้` };
    }
    if (relScore < 35) {
      return { ok: false, reason: `ความสัมพันธ์ระหว่าง ${buyer.shortName} และ ${seller.shortName} ต่ำเกินไป (${relScore}/100)` };
    }
    if ((seller.sanctionedBy || []).includes(buyer.id) || (buyer.sanctionedBy || []).includes(seller.id)) {
      return { ok: false, reason: 'มีมาตรการคว่ำบาตรระหว่างผู้ซื้อและผู้ขายอาวุธ' };
    }
    const twMeasures = world.tradeWarV230?.measures || world.tradeWarV230?.activeMeasures || [];
    const twLvl = twMeasures.some((m) => m && m.status !== 'EXPIRED' && !m.expired && (m.level || 0) >= 3 && (((m.imposerId || m.actorId) === buyer.id && m.targetId === seller.id) || ((m.imposerId || m.actorId) === seller.id && m.targetId === buyer.id)));
    if (twLvl) {
      return { ok: false, reason: 'ติดมาตรการสงครามการค้าระดับสูง ไม่สามารถซื้อขายอาวุธได้' };
    }

    const sellerNodes = Object.values(world.cities).filter((c) => c.stateId === seller.id);
    const buyerCamps = Object.values(world.camps).filter((c) => c.stateId === buyer.id);
    const buyerCities = Object.values(world.cities).filter((c) => c.stateId === buyer.id);

    const fromNode = sellerNodes[0] || { id: seller.id, name: seller.name, x: seller.mapCenter.x, y: seller.mapCenter.y };
    const toNode = buyerCamps[0] || buyerCities[0];
    if (!toNode) return { ok: false, reason: 'ไม่พบฐานทัพปลายทางของผู้ซื้อ' };

    if (buyer.treasuryB < pkg.costB) {
      return { ok: false, reason: `งบคงคลังของ ${buyer.shortName} ($${buyer.treasuryB}B) ไม่พอสำหรับสัญญาซื้ออาวุธ ($${pkg.costB}B)` };
    }

    buyer.treasuryB = +(buyer.treasuryB - pkg.costB).toFixed(1);
    seller.treasuryB = +(seller.treasuryB + pkg.costB * 0.65).toFixed(1);
    buyer.strategicResources.lastArmsDealTick = world.tick;

    const defMin = buyer.positions.DEFENSE_MINISTER ? world.npcs[buyer.positions.DEFENSE_MINISTER] : null;
    const cmdName = defMin ? defMin.name : `กห. ${buyer.shortName}`;

    // Dispatch visible international arms shipment convoy across the map!
    dispatchConvoy(world, {
      stateId: buyer.id,
      type: 'naval_oiler',
      fromNode,
      toNode,
      commanderName: cmdName,
      reason: `📦 สัญญาจัดซื้ออาวุธข้ามชาติ ($${pkg.costB}B): ส่งมอบ ${pkg.name} จาก ${seller.shortName} มายังฐานทัพ ${toNode.name} (${buyer.shortName})`,
      cargo: {
        fuel: 650,
        ammo: 850,
        rations: 300,
        spareParts: 500,
        equipment: JSON.parse(JSON.stringify(pkg.equipment))
      }
    });

    buyer.logisticsDirty = true;

    const contractRecord = {
      id: 'ARMS_' + (++world.nextId),
      tick: world.tick,
      date: world.dateString,
      buyerId: buyer.id,
      buyerName: buyer.name,
      sellerId: seller.id,
      sellerName: seller.name,
      packageName: pkg.name,
      costB: pkg.costB
    };
    if (!world.armsContracts) world.armsContracts = [];
    world.armsContracts.unshift(contractRecord);
    if (world.armsContracts.length > 50) world.armsContracts.length = 50;

    const narrative = `📦🚢 [การค้าอาวุธข้ามชาติ: ${buyer.shortName} ซื้ออาวุธจาก ${seller.shortName} มูลค่า $${pkg.costB}B] ${cmdName} ลงนามจัดซื้อ "${pkg.name}" จาก ${seller.name} ขบวนเรือขนส่งยุทโธปกรณ์กำลังแล่นมุ่งหน้าสู่ ${toNode.name}!`;
    addChronicle(world, 'ARMS_TRADE', narrative, buyer.id);
    return { ok: true, contract: contractRecord, narrative };
  }

  // =========================================================================
  // 2. PROXY WARFARE & COVERT REBEL SPONSORSHIP SYSTEM
  // =========================================================================
  function executeProxyWarOperation(world, sponsorStateId, targetStateId) {
    const sponsor = world.states[sponsorStateId];
    const target = world.states[targetStateId];
    if (!sponsor || !target || sponsorStateId === targetStateId) {
      return { ok: false, reason: 'กรุณาเลือกรัฐผู้สนับสนุนและรัฐเป้าหมายที่ต่างกัน' };
    }
    if (sponsor.treasuryB < 25) {
      return { ok: false, reason: `${sponsor.shortName} มีงบประมาณไม่พอสำหรับปฏิบัติการลับสงครามตัวแทน ($25B)` };
    }

    sponsor.treasuryB = +(sponsor.treasuryB - 25).toFixed(1);
    target.stability = Math.max(25, +(target.stability - 12).toFixed(1));
    target.approval = Math.max(25, +(target.approval - 9).toFixed(1));

    // Agitate dissatisfied NPCs in target state
    const targetNpcs = Object.values(world.npcs).filter((n) => n.alive && !n.retired && n.stateId === target.id);
    let rebelLeader = null;
    targetNpcs.forEach((n) => {
      if (n.positionId !== 'HEAD_OF_STATE') {
        n.satisfaction = Math.max(10, (n.satisfaction || 70) - 22);
        n.grievance = 100 - n.satisfaction;
        n.humanThought = `ได้รับเงินทุนและอาวุธลับจากต่างชาติ (${sponsor.shortName}) กำลังเตรียมก่อการต่อต้านรัฐบาล ${target.shortName}!`;
        if (!rebelLeader || n.personality.ambition > rebelLeader.personality.ambition) {
          rebelLeader = n;
        }
      }
    });

    // Arm a non-capital city in target state
    const targetCities = Object.values(world.cities).filter((c) => c.stateId === target.id);
    const borderCity = targetCities.find((c) => !c.isCapital) || targetCities[0];
    if (borderCity) {
      borderCity.isFrontline = true;
      borderCity.threatLevel = Math.min(100, (borderCity.threatLevel || 20) + 55);
      borderCity.safety = Math.max(20, (borderCity.safety || 80) - 28);
    }

    if (!world.proxyOps) world.proxyOps = [];
    const opRecord = {
      id: 'PROXY_' + (++world.nextId),
      date: world.dateString,
      sponsorId: sponsor.id,
      targetId: target.id,
      cityName: borderCity ? borderCity.name : target.name,
      rebelLeaderName: rebelLeader ? rebelLeader.name : 'แกนนำกลุ่มต่อต้าน'
    };
    world.proxyOps.unshift(opRecord);

    const narrative = `🕵️🔥 [ปฏิบัติการสงครามตัวแทน Proxy War!] หน่วยข่าวกรองของ ${sponsor.name} ลักลอบส่งงบประมาณลับ $25B และอาวุธสงครามให้เครือข่ายของ ${opRecord.rebelLeaderName} ในเมือง ${opRecord.cityName} (${target.shortName}) ส่งผลให้เสถียรภาพของ ${target.name} ดิ่งลงเหลือ ${target.stability}% และเกิดพื้นที่แนวรบต่อต้านภายใน!`;
    addChronicle(world, 'PROXY_WAR', narrative, target.id, { personId: rebelLeader ? rebelLeader.id : null });

    // If stability is critically low (<42%), rebel leader immediately sparks rebellion or secession!
    if (target.stability <= 42 && rebelLeader) {
      if (rebelLeader.personality.ambition >= 80 && targetCities.length >= 2) {
        triggerNPCFoundNewState(world, rebelLeader, borderCity);
      } else {
        triggerArmedRebellion(world, rebelLeader);
      }
    }

    return { ok: true, op: opRecord, narrative };
  }

  // =========================================================================
  // 3. NAVAL BLOCKADE, STRATEGIC RESOURCE SUPPLY CHAIN & CIVIL UNREST HOOK
  // =========================================================================
  // [PR-401] Collapsed into unified pipeline/registry (stepDay V1.1)



  // =========================================================================
  // PATCH 1.3.0 EXPANSION: PARLIAMENTARY POLITICS & ELECTIONS, STATE UNIFICATION,
  // STRATEGIC NUCLEAR DETERRENCE (DEFCON & SANCTIONS), AND CYBER WARFARE
  // =========================================================================
  const INITIAL_NUCLEAR_WARHEADS = {
    US: 1700,
    RU: 1750,
    CN: 500,
    EU: 290,
    GB: 225,
    IN: 172
  };

  function ensureStateParliamentAndStrategicStatus(world, st) {
    if (!st) return;
    if (!st.parliament) {
      const govSupportRatio = Math.min(0.82, Math.max(0.38, (st.approval * 0.55 + st.stability * 0.45) / 100));
      const coalitionSeats = Math.round(500 * govSupportRatio);
      st.parliament = {
        totalSeats: 500,
        coalitionSeats,
        oppositionSeats: 500 - coalitionSeats,
        dominantFaction: FACTIONS[0],
        lastBillPassed: 'พ.ร.บ. งบประมาณประจำปี 2026 (ผ่านความเห็นชอบ)',
        sessionsHeld: 1
      };
    }
    if (!st.nuclear) {
      const initWarheads = INITIAL_NUCLEAR_WARHEADS[st.id] || 0;
      st.nuclear = {
        warheads: initWarheads,
        programProgress: initWarheads > 0 ? 100 : 0,
        defcon: 5,
        sanctionedBy: [],
        cyberPower: Math.round(((st.strategicResources?.semiconductors || 60) * 0.6) + (st.educationIndex * 0.4))
      };
    }
  }

  // Upgrade getStateSummaryMetrics to include Nuclear Deterrence in militaryPowerScore
  const _origGetStateSummaryMetricsV120 = getStateSummaryMetrics;
  getStateSummaryMetrics = function (world, stateId) {
    const res = _origGetStateSummaryMetricsV120(world, stateId);
    if (!res) return null;
    const warheads = res.state?.nuclear?.warheads || 0;
    if (warheads > 0) {
      return { ...res, militaryPowerScore: res.militaryPowerScore + Math.min(2500, warheads * 8) };
    }
    return res;
  };

  // Upgrade createInitialWorld to initialize Parliament, Nuclear/DEFCON, Sanctions & Cyber Ops
  const _origCreateInitialWorldV120 = createInitialWorld;
  createInitialWorld = function (seed = 202611717) {
    const world = _origCreateInitialWorldV120(seed);
    world.version = VERSION;
    world.cyberOps = [];
    world.unifications = [];
    Object.values(world.states).forEach((st) => ensureStateParliamentAndStrategicStatus(world, st));
    return world;
  };

  // =========================================================================
  // 1. PARLIAMENTARY SESSION, BILL VOTING & VOTE OF NO CONFIDENCE
  // =========================================================================
  function holdParliamentSession(world, stateId, mode = 'auto') {
    const st = world.states[stateId];
    if (!st) return { ok: false, reason: 'ไม่พบรัฐเป้าหมาย' };
    ensureStateParliamentAndStrategicStatus(world, st);

    const parl = st.parliament;
    parl.sessionsHeld += 1;
    const head = st.positions.HEAD_OF_STATE ? world.npcs[st.positions.HEAD_OF_STATE] : null;
    const rng = new SeededRNG(world.seed + world.tick + parl.sessionsHeld * 31);

    // Recompute coalition vs opposition seats based on current approval & stability
    const supportRatio = Math.min(0.85, Math.max(0.30, (st.approval * 0.55 + st.stability * 0.45) / 100));
    parl.coalitionSeats = Math.round(500 * supportRatio);
    parl.oppositionSeats = 500 - parl.coalitionSeats;

    // Case 1: Low approval/stability or explicit No-Confidence check -> Vote of No Confidence!
    if (!world._skipLegacyNoConfV260 && (st.approval < 56 || st.stability < 56 || mode === 'no_confidence') && parl.oppositionSeats >= 235) {
      const stateNpcs = Object.values(world.npcs)
        .filter((n) => n.alive && !n.retired && n.stateId === st.id && (!head || n.id !== head.id))
        .sort((a, b) => (b.knowledge.politics + b.personality.ambition) - (a.knowledge.politics + a.personality.ambition));

      const newPM = stateNpcs[0];
      if (newPM) {
        const oldName = head ? head.name : 'ผู้นำเดิม';
        if (head) retireNPC(world, head);
        promoteNPC(world, newPM, 'HEAD_OF_STATE');
        st.positions.HEAD_OF_STATE = newPM.id;
        st.approval = Math.min(88, st.approval + 14);
        st.stability = Math.min(86, st.stability + 10);
        parl.coalitionSeats = 285;
        parl.oppositionSeats = 215;
        parl.lastBillPassed = `มติอภิปรายไม่ไว้วางใจ ผ่านมติ (${parl.oppositionSeats + 45}/500 เสียง) — แต่งตั้ง ${newPM.name} เป็นผู้นำคนใหม่`;

        const narrative = `🏛️⚖️ [มติรัฐสภาเปลี่ยนขั้วรัฐบาล!] รัฐสภาแห่ง ${st.name} ลงมติไม่ไว้วางใจ ${oldName} ด้วยคะแนนท่วมท้น และเลือก "${newPM.name}" (${newPM.faction || newPM.personality.archetypeLabel}) ขึ้นดำรงตำแหน่งผู้นำรัฐคนใหม่ตามวิถีรัฐธรรมนูญ ฟื้นฟูความเชื่อมั่นประชาชนเป็น ${st.approval}%!`;
        addChronicle(world, 'PARLIAMENT', narrative, st.id, { personId: newPM.id });
        return { ok: true, narrative };
      }
    }

    // Case 2: High tax rate -> Pass Tax Relief & Welfare Reform Bill
    if (st.taxRate >= 0.25) {
      st.taxRate = Math.max(0.18, +(st.taxRate - 0.03).toFixed(2));
      st.approval = Math.min(95, +(st.approval + 7).toFixed(1));
      st.stability = Math.min(95, +(st.stability + 5).toFixed(1));
      parl.lastBillPassed = `พ.ร.บ. ลดภาษีประชาชนเหลือ ${Math.round(st.taxRate * 100)}% และกระตุ้นเศรษฐกิจ (${parl.coalitionSeats}/500 เสียง)`;
      const narrative = `🏛️📜 [มติรัฐสภา ${st.shortName}] ที่ประชุมสภาผู้แทนราษฎรแห่ง ${st.name} มีมติ ${parl.coalitionSeats} ต่อ ${parl.oppositionSeats} เสียง ผ่าน "${parl.lastBillPassed}" ช่วยลดความตึงเครียดทางการเมืองและดันคะแนนนิยมขึ้นเป็น ${st.approval}%`;
      addChronicle(world, 'PARLIAMENT', narrative, st.id);
      return { ok: true, narrative };
    }

    // Case 3: Pass National Strategic Modernization & Infrastructure Bill
    const costB = Math.min(40, Math.round(st.treasuryB * 0.15));
    st.treasuryB = Math.max(10, +(st.treasuryB - costB).toFixed(1));
    st.gdpB = +(st.gdpB + Math.round(costB * 0.85)).toFixed(1);
    Object.values(world.cities)
      .filter((c) => c.stateId === st.id)
      .forEach((c) => {
        c.infrastructure = Math.min(100, +(c.infrastructure + 1.8).toFixed(1));
        c.economy = Math.min(100, +(c.economy + 1.8).toFixed(1));
      });
    parl.lastBillPassed = `พ.ร.บ. งบลงทุนยุทธศาสตร์ชาติและวิจัยเทคโนโลยี ($${costB}B) ผ่านสภา (${parl.coalitionSeats}/500 เสียง)`;
    const narrative = `🏛️📜 [รัฐสภา ${st.shortName} อนุมัติกฎหมายยุทธศาสตร์] สภาแห่ง ${st.name} ลงมติ ${parl.coalitionSeats}/500 เสียง อนุมัติงบ $${costB}B ยกระดับโครงสร้างพื้นฐานและเศรษฐกิจทุกเมือง ส่งผลให้ GDP เพิ่มเป็น $${st.gdpB}B!`;
    addChronicle(world, 'PARLIAMENT', narrative, st.id);
    return { ok: true, narrative };
  }

  // =========================================================================
  // 2. SUPRANATIONAL UNION / STATE UNIFICATION ("การรวมสหพันธรัฐกับชาติพันธมิตร")
  // =========================================================================
  function cleanupOrMergeRemovedState(world, removedId, targetId = null, opts = {}) {
    if (!world || !removedId) return;
    const mode = opts.mode || 'UNIFY';
    const target = targetId && world.states[targetId] && targetId !== removedId ? world.states[targetId] : null;
    const tId = target ? target.id : null;

    // 1. Third-state cities & chokepoints
    Object.values(world.cities || {}).forEach((c) => {
      if (!c) return;
      if (!c.geoGroupId) c.geoGroupId = c.originalOwnerId || c.stateId;
      if (c.originalOwnerId === removedId) {
        c.originalOwnerId = tId || c.stateId;
        c.isOccupied = c.stateId !== c.originalOwnerId;
      }
    });
    Object.values(world.chokepoints || {}).forEach((cp) => {
      if (cp && cp.controllerStateId === removedId) {
        if (tId) cp.controllerStateId = tId;
        else cp.controllerStateId = null;
      }
    });

    // 2. Camps, carriers, companies, research institutes
    Object.values(world.camps || {}).forEach((cp) => {
      if (cp && cp.stateId === removedId) {
        if (tId) cp.stateId = tId;
        else delete world.camps[cp.id];
      }
    });
    Object.values(world.carriers || {}).forEach((cs) => {
      if (cs && cs.stateId === removedId) {
        if (tId) cs.stateId = tId;
        else delete world.carriers[cs.id];
      }
    });
    (world.companies || []).forEach((co) => {
      if (co && co.stateId === removedId && tId) co.stateId = tId;
    });
    if (!tId && Array.isArray(world.companies)) {
      world.companies = world.companies.filter((co) => co && co.stateId !== removedId);
    }
    Object.values(world.researchInstitutes || {}).forEach((ri) => {
      if (ri && ri.stateId === removedId) {
        if (tId) ri.stateId = tId;
        else delete world.researchInstitutes[ri.id];
      }
    });

    // 3. Military units, armies, navies, ships, airForces, fieldArmies, convoys, sorties
    Object.values(world.armies || {}).forEach((a) => {
      if (a && a.stateId === removedId) {
        if (tId) a.stateId = tId;
        else delete world.armies[a.id];
      }
    });
    Object.values(world.militaryUnits || {}).forEach((u) => {
      if (u && u.stateId === removedId) {
        if (tId) u.stateId = tId;
        else delete world.militaryUnits[u.id];
      }
    });
    Object.values(world.navies || {}).forEach((nv) => {
      if (nv && nv.stateId === removedId) {
        if (tId) nv.stateId = tId;
        else delete world.navies[nv.id];
      }
    });
    Object.values(world.ships || {}).forEach((sh) => {
      if (sh && sh.stateId === removedId) {
        if (tId) sh.stateId = tId;
        else delete world.ships[sh.id];
      }
    });
    Object.values(world.airForces || {}).forEach((af) => {
      if (af && af.stateId === removedId) {
        if (tId) af.stateId = tId;
        else delete world.airForces[af.id];
      }
    });
    Object.values(world.fieldArmies || {}).forEach((f) => {
      if (f && f.stateId === removedId) delete world.fieldArmies[f.id];
    });
    if (Array.isArray(world.convoys)) {
      world.convoys = world.convoys.filter((cv) => cv && cv.stateId !== removedId && cv.targetStateId !== removedId);
    }
    if (Array.isArray(world.sorties)) {
      world.sorties = world.sorties.filter((so) => so && so.stateId !== removedId);
    }

    // 4. Youth, Kinship & Dynasties
    if (Array.isArray(world.youthV270)) {
      if (tId) {
        world.youthV270.forEach((y) => { if (y && y.stateId === removedId) y.stateId = tId; });
      } else {
        world.youthV270 = world.youthV270.filter((y) => y && y.stateId !== removedId);
      }
    }
    if (world.kinV250 && world.kinV250.houses) {
      Object.values(world.kinV250.houses).forEach((h) => {
        if (h && h.stateId === removedId && tId) h.stateId = tId;
      });
    }
    if (world.dynasties) {
      if (Array.isArray(world.dynasties)) {
        world.dynasties.forEach((d) => { if (d && d.stateId === removedId && tId) d.stateId = tId; });
      } else {
        Object.values(world.dynasties).forEach((d) => { if (d && d.stateId === removedId && tId) d.stateId = tId; });
      }
    }

    // 5. Chronicle (CRITICAL for Test [11]: zero dangling stateId)
    (world.chronicle || []).forEach((ev) => {
      if (!ev) return;
      if (ev.stateId === removedId) ev.stateId = tId;
      if (ev.secondStateId === removedId) ev.secondStateId = tId;
    });

    // 6. Underground, Disasters, Scandals, Defections, Assassinations
    if (world.undergroundV250) {
      if (Array.isArray(world.undergroundV250.movements)) {
        if (tId) world.undergroundV250.movements.forEach((m) => { if (m && m.stateId === removedId) m.stateId = tId; });
        else world.undergroundV250.movements = world.undergroundV250.movements.filter((m) => m && m.stateId !== removedId);
      }
      if (Array.isArray(world.undergroundV250.referendums)) {
        world.undergroundV250.referendums = world.undergroundV250.referendums.filter((r) => r && r.stateId !== removedId);
      }
      if (Array.isArray(world.undergroundV250.attacks)) {
        world.undergroundV250.attacks.forEach((a) => {
          if (a && a.stateId === removedId) a.stateId = tId;
          if (a && a.sponsorStateId === removedId) a.sponsorStateId = null;
        });
      }
    }
    if (world.disasterV240 && Array.isArray(world.disasterV240.active)) {
      if (tId) world.disasterV240.active.forEach((d) => { if (d && d.stateId === removedId) d.stateId = tId; });
      else world.disasterV240.active = world.disasterV240.active.filter((d) => d && d.stateId !== removedId);
    }
    if (world.scandalV240 && Array.isArray(world.scandalV240.active)) {
      if (tId) world.scandalV240.active.forEach((sc) => { if (sc && sc.stateId === removedId) sc.stateId = tId; });
      else world.scandalV240.active = world.scandalV240.active.filter((sc) => sc && sc.stateId !== removedId);
    }
    if (world.defectionV240 && Array.isArray(world.defectionV240.defectors)) {
      world.defectionV240.defectors = world.defectionV240.defectors.filter((df) => df && df.fromStateId !== removedId && df.toStateId !== removedId);
    }
    if (world.assassinationV240 && Array.isArray(world.assassinationV240.plots)) {
      world.assassinationV240.plots = world.assassinationV240.plots.filter((pl) => pl && pl.stateId !== removedId && pl.targetStateId !== removedId);
    }

    // 7. Trade Wars, Summits, Refugees, Legislation, Alliances, Arms, Reparations, Proxy, Intel, Exiles
    if (world.tradeWarV230 && Array.isArray(world.tradeWarV230.measures)) {
      world.tradeWarV230.measures.forEach((m) => {
        if (m && m.status === 'ACTIVE' && (m.imposerId === removedId || m.targetId === removedId)) {
          m.status = 'ARCHIVED';
        }
      });
    }
    if (world.summitV230) {
      if (Array.isArray(world.summitV230.talks)) {
        world.summitV230.talks = world.summitV230.talks.filter((tk) => tk && tk.hostId !== removedId && tk.initiatorId !== removedId && tk.targetId !== removedId);
      }
      if (Array.isArray(world.summitV230.treaties)) {
        world.summitV230.treaties = world.summitV230.treaties.filter((tr) => tr && !(Array.isArray(tr.signatories) && tr.signatories.includes(removedId)));
      }
    }
    if (world.refugeeV230 && Array.isArray(world.refugeeV230.flows)) {
      world.refugeeV230.flows = world.refugeeV230.flows.filter((fl) => fl && fl.fromStateId !== removedId && fl.toStateId !== removedId);
    }
    if (world.legislationV230 && Array.isArray(world.legislationV230.activeBills)) {
      world.legislationV230.activeBills = world.legislationV230.activeBills.filter((b) => b && b.stateId !== removedId);
    }
    if (Array.isArray(world.alliances)) {
      world.alliances.forEach((al) => {
        if (!al) return;
        al.members = (al.members || []).filter((m) => m !== removedId);
        if (al.leaderId === removedId) al.leaderId = al.members[0] || null;
        if (al.targetHegemonId === removedId) al.targetHegemonId = null;
      });
      world.alliances = world.alliances.filter((al) => al && (al.members || []).length >= 2);
    }
    if (Array.isArray(world.armsContracts)) {
      world.armsContracts = world.armsContracts.filter((ac) => ac && ac.buyerId !== removedId && ac.sellerId !== removedId);
    }
    if (Array.isArray(world.reparations)) {
      world.reparations = world.reparations.filter((rp) => rp && rp.payerId !== removedId && rp.payeeId !== removedId);
    }
    if (Array.isArray(world.proxyOps)) {
      world.proxyOps = world.proxyOps.filter((po) => po && po.sponsorId !== removedId && po.targetId !== removedId);
    }
    if (Array.isArray(world.intelligenceOps)) {
      world.intelligenceOps = world.intelligenceOps.filter((io) => io && io.actorId !== removedId && io.targetId !== removedId);
    }
    Object.keys(world.exileGovernments || {}).forEach((k) => {
      const e = world.exileGovernments[k];
      if (e && (e.stateId === removedId || e.hostId === removedId || e.conquerorId === removedId)) {
        delete world.exileGovernments[k];
      }
    });

    // 8. Parties V2.6.0
    if (world.partyV260 && world.partyV260.parties) {
      const dissolvedIds = new Set();
      Object.values(world.partyV260.parties).forEach((p) => {
        if (!p || p.stateId !== removedId) return;
        if (mode === 'UNIFY' && tId) {
          p.stateId = tId;
          if (p.status === 'RULING' || p.status === 'COALITION_PARTNER') p.status = 'OPPOSITION';
        } else if (p.status !== 'DISSOLVED') {
          p.status = 'DISSOLVED';
          p.seats = 0;
          p.dissolvedTick = world.tick || 0;
          dissolvedIds.add(p.id);
        }
      });
      if (Array.isArray(world.partyV260.coalitions)) {
        world.partyV260.coalitions = world.partyV260.coalitions.filter((c) => c && c.stateId !== removedId);
      }
      if (Array.isArray(world.partyV260.contests)) {
        world.partyV260.contests = world.partyV260.contests.filter((c) => c && c.stateId !== removedId && !dissolvedIds.has(c.partyId));
      }
      world.partyV260._cacheVer = (world.partyV260._cacheVer || 0) + 1;
      if (mode === 'UNIFY' && tId) {
        if (typeof normalizeStatePartyVoteSharesV260 === 'function') normalizeStatePartyVoteSharesV260(world, tId);
        if (typeof syncLegacyPoliticsV260 === 'function') syncLegacyPoliticsV260(world, tId);
      }
    }

    // 9. Third-state relations, sanctions, rivalries, tradePartners, fxFrozenBy, vassals, foreignCreditors
    Object.values(world.states || {}).forEach((s) => {
      if (!s || s.id === removedId) return;
      if (s.relations) delete s.relations[removedId];
      if (s.truceUntil) delete s.truceUntil[removedId];
      if (Array.isArray(s.sanctionedBy)) s.sanctionedBy = s.sanctionedBy.filter((x) => x !== removedId);
      if (Array.isArray(s.rivalries)) s.rivalries = s.rivalries.filter((x) => x !== removedId);
      if (s.tradePartners) delete s.tradePartners[removedId];
      if (s.centralBank && Array.isArray(s.centralBank.fxFrozenBy)) {
        s.centralBank.fxFrozenBy = s.centralBank.fxFrozenBy.filter((x) => x !== removedId);
      }
      if (s.vassalOf === removedId) s.vassalOf = null;
      if (s.sovereignDebt && s.sovereignDebt.foreignCreditors && s.sovereignDebt.foreignCreditors[removedId] !== undefined) {
        if (tId) {
          s.sovereignDebt.foreignCreditors[tId] = rnd1((s.sovereignDebt.foreignCreditors[tId] || 0) + s.sovereignDebt.foreignCreditors[removedId]);
        }
        delete s.sovereignDebt.foreignCreditors[removedId];
      }
    });

    // 10. Wars, watchlist, state removal & caches
    world.wars = (world.wars || []).filter((w) => w && w.attackerId !== removedId && w.defenderId !== removedId);
    if (Array.isArray(world.watchlist)) world.watchlist = world.watchlist.filter((x) => x !== removedId);
    delete world.states[removedId];

    world._summaryCache = null;
    world._stateBuckets = null;
    world._powerCache = null;
    world._reportsCache = null;
    if (target) target.logisticsDirty = true;
    if (typeof syncCityIndex === 'function') syncCityIndex(world);
    if (typeof ensureDeepMilitaryGraphV150 === 'function') ensureDeepMilitaryGraphV150(world, { force: true });
  }

  function executeStateUnification(world, primaryStateId, partnerStateId = null) {
    const stA = world.states[primaryStateId];
    if (!stA || stA.isExiled) return { ok: false, reason: 'ไม่พบรัฐหลักหรือรัฐหลักอยู่ในสถานะลี้ภัย' };

    // Find best ally or regional neighbor to unify with (exclude exiled and states at war with stA)
    const candidates = Object.keys(world.states).filter((id) => {
      if (id === primaryStateId) return false;
      const cand = world.states[id];
      if (!cand || cand.isExiled) return false;
      const rel = stA.relations && stA.relations[id];
      if (rel && rel.status === 'War') return false;
      return true;
    });
    if (candidates.length <= 2) return { ok: false, reason: 'จำนวนรัฐในโลกเหลือน้อยเกินไปสำหรับการรวมชาติ' };

    let chosenBId = partnerStateId;
    if (!chosenBId || !world.states[chosenBId] || chosenBId === primaryStateId) {
      chosenBId = candidates.sort((a, b) => {
        const relA = stA.relations[a]?.score || 50;
        const relB = stA.relations[b]?.score || 50;
        const sameRegA = world.states[a].region === stA.region ? 25 : 0;
        const sameRegB = world.states[b].region === stA.region ? 25 : 0;
        return (relB + sameRegB) - (relA + sameRegA);
      })[0];
    }

    const stB = world.states[chosenBId];
    if (!stB || stB.isExiled || stB.id === stA.id) return { ok: false, reason: 'ไม่พบรัฐพันธมิตรที่จะรวมชาติ' };
    if ((stA.relations && stA.relations[stB.id] && stA.relations[stB.id].status === 'War') || (stB.relations && stB.relations[stA.id] && stB.relations[stA.id].status === 'War')) {
      return { ok: false, reason: 'ไม่สามารถรวมชาติกับรัฐที่กำลังทำสงครามกันได้' };
    }

    // Merge GDP, Treasury, Debt, FX/Gold Reserves, Research, Nuclear, Space, Cities, and NPCs of stB into stA!
    stA.gdpB = +(stA.gdpB + stB.gdpB).toFixed(1);
    stA.treasuryB = +(stA.treasuryB + stB.treasuryB).toFixed(1);
    if (stA.sovereignDebt && stB.sovereignDebt) {
      stA.sovereignDebt.totalDebtB = rnd1((stA.sovereignDebt.totalDebtB || 0) + (stB.sovereignDebt.totalDebtB || 0));
      stA.sovereignDebt.debtToGdpPct = +((stA.sovereignDebt.totalDebtB / Math.max(40, stA.gdpB)) * 100).toFixed(1);
      if (typeof recomputeCreditRatingV210 === 'function') recomputeCreditRatingV210(stA);
    }
    if (stA.centralBank && stB.centralBank) {
      stA.centralBank.fxReservesB = rnd1((stA.centralBank.fxReservesB || 0) + (stB.centralBank.fxReservesB || 0));
      stA.centralBank.goldReservesB = rnd1((stA.centralBank.goldReservesB || 0) + (stB.centralBank.goldReservesB || 0));
    }
    stA.researchPoints = rnd1((stA.researchPoints || 0) + (stB.researchPoints || 0));
    if (stA.nuclear && stB.nuclear) {
      stA.nuclear.warheads = (stA.nuclear.warheads || 0) + (stB.nuclear.warheads || 0);
    }
    if (stA.spaceProgram && stB.spaceProgram && Array.isArray(stB.spaceProgram.satellites)) {
      if (!Array.isArray(stA.spaceProgram.satellites)) stA.spaceProgram.satellites = [];
      stB.spaceProgram.satellites.forEach((sat) => stA.spaceProgram.satellites.push(sat));
    }
    const baseParts = `${stA.shortName}-${stB.shortName}`.split(/[-–]/).filter(Boolean).slice(0, 2);
    const shortFed = baseParts.join('–');
    stA.name = `สหพันธรัฐร่วม ${shortFed} (${baseParts.join('-')} Union)`;
    stA.governmentType = 'มหาสหพันธรัฐเหนือรัฐ (Supranational Federation)';

    let absorbedCities = 0;
    Object.values(world.cities).forEach((c) => {
      if (c.stateId === stB.id) {
        if (!c.geoGroupId) c.geoGroupId = c.originalOwnerId || c.stateId;
        c.stateId = stA.id;
        c.currentOwnerId = stA.id;
        c.originalOwnerId = stA.id;
        c.isOccupied = false;
        c.assimilation = 100;
        c.isCapital = false;
        absorbedCities++;
      }
    });

    // Demote all stB cabinet holders cleanly before transferring NPCs
    const stBCabinetIds = new Set(Object.values(stB.positions || {}).filter(Boolean));
    Object.values(world.npcs).forEach((n) => {
      if (n.stateId === stB.id) {
        n.stateId = stA.id;
        if (stBCabinetIds.has(n.id) || n.positionId === 'HEAD_OF_STATE') {
          promoteNPC(world, n, 'SENIOR_OFFICIAL');
        }
      }
    });

    cleanupOrMergeRemovedState(world, stB.id, stA.id, { mode: 'UNIFY' });

    const narrative = `🌐🤝 [ประวัติศาสตร์หน้าใหม่: การรวมมหาสหพันธรัฐ!] ${stA.flag || ''} รัฐบาลแห่ง ${stA.shortName} และ ${stB.flag || ''} ${stB.name} ลงนามสนธิสัญญารวมชาติ ก่อตั้ง "${stA.name}" ผนวกเมือง ${absorbedCities} แห่ง กองทัพ และงบประมาณเข้าด้วยกัน ส่งผลให้ GDP พุ่งเป็น $${stA.gdpB.toLocaleString()}B!`;
    addChronicle(world, 'FOUNDATION', narrative, stA.id);
    return { ok: true, unifiedState: stA, narrative };
  }

  // =========================================================================
  // 3. STRATEGIC NUCLEAR PROGRAM, DEFCON & GLOBAL SANCTIONS
  // =========================================================================
  function advanceNuclearProgram(world, stateId) {
    const st = world.states[stateId];
    if (!st) return { ok: false, reason: 'ไม่พบรัฐเป้าหมาย' };
    ensureStateParliamentAndStrategicStatus(world, st);
    ensureStateStrategicResources(world, st);

    const nuc = st.nuclear;
    const costB = 55;
    if (st.treasuryB < costB) {
      return { ok: false, reason: `งบประมาณคงคลังของ ${shortNameTh(st)} ไม่เพียงพอสำหรับโครงการนิวเคลียร์ (ต้องการ $${costB}B, มี $${rnd1(st.treasuryB)}B)` };
    }
    st.treasuryB = +(st.treasuryB - costB).toFixed(1);

    if (nuc.programProgress < 100) {
      nuc.programProgress = Math.min(100, nuc.programProgress + 50);
      if (nuc.programProgress >= 100) {
        nuc.warheads = 12;
        nuc.defcon = 3;
        st.policy = 'Militarist';
        // PR-302: Major economic or nuclear powers impose sanctions on newly nuclear state if not allied & relation < 60
        Object.keys(world.states).sort().forEach((spId) => {
          const sp = world.states[spId];
          if (!sp || sp.isExiled || spId === st.id) return;
          const isMajorPower = (sp.gdpB || 0) >= 1500 || (sp.nuclear?.warheads || 0) >= 50;
          if (!isMajorPower) return;
          const rel = st.relations?.[spId];
          if (rel?.status === 'Alliance' || (rel?.score ?? 50) >= 60) return;
          if (!nuc.sanctionedBy.includes(spId)) nuc.sanctionedBy.push(spId);
          if (typeof imposeTradeMeasureV230 === 'function') {
            imposeTradeMeasureV230(world, spId, st.id, 4, 'NUCLEAR');
          }
        });
        const narrative = `☢️🚀 [สำเร็จโครงการอาวุธนิวเคลียร์!] ${st.name} ทดสอบหัวรบนิวเคลียร์และขีปนาวุธพิสัยไกลสำเร็จเป็นครั้งแรก (ประจำการ ${nuc.warheads} หัวรบ, ยกระดับสู่ DEFCON 3)! มหาอำนาจ (${nuc.sanctionedBy.join(', ') || 'UN'}) ประกาศมาตรการคว่ำบาตรทางเศรษฐกิจทันที แต่ดัชนีการป้องปรามทางทหารของ ${st.shortName} พุ่งทะยานสู่ระดับมหาอำนาจนิวเคลียร์!`;
        addChronicle(world, 'WHAT_IF', narrative, st.id);
        return { ok: true, narrative };
      } else {
        const narrative = `☢️🔬 [เร่งรัดโครงการวิจัยนิวเคลียร์ลับ] ${st.name} ทุ่มงบ $55B เสริมสมรรถนะแร่ยูเรเนียมและพัฒนาขีปนาวุธ ความคืบหน้าโครงการอยู่ที่ ${nuc.programProgress}% ท่ามกลางการจับตาของดาวเทียมสอดแนมทั่วโลก!`;
        addChronicle(world, 'WHAT_IF', narrative, st.id);
        return { ok: true, narrative };
      }
    } else {
      nuc.warheads += 15;
      nuc.defcon = Math.max(2, nuc.defcon - 1);
      const narrative = `☢️🚀 [ขยายคลังแสงหัวรบนิวเคลียร์] ${st.name} เพิ่มจำนวนหัวรบนิวเคลียร์ทางยุทธศาสตร์เป็น ${nuc.warheads} หัวรบ และปรับความพร้อมรบสู่ระดับ DEFCON ${nuc.defcon}!`;
      addChronicle(world, 'WHAT_IF', narrative, st.id);
      return { ok: true, narrative };
    }
  }

  // =========================================================================
  // 4. CYBER WARFARE & SPACE RECONNAISSANCE OPERATIONS
  // =========================================================================
  function executeCyberWarfareOp(world, attackerStateId, targetStateId = null) {
    const atk = world.states[attackerStateId];
    if (!atk) return { ok: false, reason: 'ไม่พบรัฐผู้โจมตีไซเบอร์' };
    ensureStateParliamentAndStrategicStatus(world, atk);

    const others = Object.keys(world.states).filter((id) => id !== attackerStateId);
    let defId = targetStateId;
    if (!defId || !world.states[defId] || defId === attackerStateId) {
      defId = others.sort((a, b) => (atk.relations[a]?.score || 50) - (atk.relations[b]?.score || 50))[0];
    }
    const def = world.states[defId];
    if (!def) return { ok: false, reason: 'ไม่พบรัฐเป้าหมายไซเบอร์' };

    const targetCamps = Object.values(world.camps).filter((c) => c.stateId === def.id);
    targetCamps.forEach((cp) => {
      cp.readiness = Math.max(30, cp.readiness - 22);
    });
    def.stability = Math.max(30, +(def.stability - 6).toFixed(1));

    const narrative = `💻🛰️ [ปฏิบัติการสงครามไซเบอร์และดาวเทียม!] หน่วยบัญชาการไซเบอร์แห่ง ${atk.name} (Cyber Power ${atk.nuclear.cyberPower}) เจาะระบบเรดาร์ป้องกันภัยทางอากาศและเครือข่ายส่งกำลังบำรุงของ ${def.name} ส่งผลให้ความพร้อมรบของฐานทัพ ${def.shortName} ลดลง -22% ทันที!`;
    addChronicle(world, 'PROXY_WAR', narrative, atk.id);
    return { ok: true, narrative };
  }

  // Periodic hook in stepDay for Parliamentary sessions & DEFCON updates
  // [PR-401] Collapsed into unified pipeline/registry (stepDay V1.2)



  // =========================================================================
  // PATCH 1.4.0 EXPANSION: UNIVERSAL ENTITY GRAPH (ARMIES, DIVISIONS/UNITS,
  //GOVERNMENTS, FACTIONS, PROJECTS, CHOKEPOINTS) & CENTRAL ENTITY RESOLVER
  // =========================================================================
  const STRATEGIC_CHOKEPOINTS = {
    CHK_MALACCA: { id: 'CHK_MALACCA', name: 'ช่องแคบมะละกา (Strait of Malacca)', controllerStateId: 'SG', cityId: 'CITY_SG_SIN', dailyTradeB: 18.5, status: 'Open', desc: 'เส้นทางเดินเรือหลักเชื่อมมหาสมุทรอินเดียและแปซิฟิก ผ่านสิงคโปร์-มาเลเซีย-อินโดนีเซีย-ไทย' },
    CHK_SUEZ: { id: 'CHK_SUEZ', name: 'คลองสุเอซ (Suez Canal)', controllerStateId: 'EG', cityId: 'CITY_EG_SUZ', dailyTradeB: 14.2, status: 'Open', desc: 'จุดยุทธศาสตร์เชื่อมทะเลเมดิเตอร์เรเนียนและทะเลแดง ควบคุมโดยอียิปต์' },
    CHK_HORMUZ: { id: 'CHK_HORMUZ', name: 'ช่องแคบฮอร์มุซ (Strait of Hormuz)', controllerStateId: 'AE', cityId: 'CITY_ME_DB', dailyTradeB: 21.0, status: 'Open', desc: 'เส้นทางขนส่งน้ำมันดิบที่สำคัญที่สุดของโลกออกจากอ่าวเปอร์เซีย' },
    CHK_BOSPHORUS: { id: 'CHK_BOSPHORUS', name: 'ช่องแคบบอสฟอรัส (Turkish Straits)', controllerStateId: 'TR', cityId: 'CITY_TR_IST', dailyTradeB: 8.4, status: 'Open', desc: 'จุดผ่านทางเดียวระหว่างทะเลดำและทะเลเมดิเตอร์เรเนียน ควบคุมโดยตุรกี' },
    CHK_PANAMA: { id: 'CHK_PANAMA', name: 'คลองปานามา (Panama Canal)', controllerStateId: 'CO', cityId: 'CITY_CO_PTY', dailyTradeB: 11.5, status: 'Open', desc: 'เส้นทางเดินเรือเชื่อมมหาสมุทรแอตแลนติกและแปซิฟิก' },
    CHK_BAB_EL_MANDEB: { id: 'CHK_BAB_EL_MANDEB', name: 'ช่องแคบบับเอลมันเดบ (Bab el-Mandeb)', controllerStateId: 'SA', cityId: 'CITY_ME_JED', dailyTradeB: 10.8, status: 'Open', desc: 'ปากทางทะเลแดงสู่มหาสมุทรอินเดีย' },
    CHK_GIBRALTAR: { id: 'CHK_GIBRALTAR', name: 'ช่องแคบยิบรอลตาร์ (Strait of Gibraltar)', controllerStateId: 'ES', cityId: 'CITY_ES_MAD', dailyTradeB: 9.6, status: 'Open', desc: 'ปากทางทะเลเมดิเตอร์เรเนียนสู่มหาสมุทรแอตแลนติก' },
    CHK_LUZON: { id: 'CHK_LUZON', name: 'ช่องแคบลูซอนและทะเลจีนใต้ (Luzon Strait)', controllerStateId: 'TW', cityId: 'CITY_TW_TPE', dailyTradeB: 15.4, status: 'Open', desc: 'เส้นทางขนส่งชิปและพลังงานหลักในเอเชียตะวันออก' }
  };

  function ensureWorldEntityGraph(world) {
    if (!world) return;
    if (world._entityGraphTick === world.tick && !world._forceGraphSync && world.armies && Object.keys(world.armies).length > 0) return;
    world._entityGraphTick = world.tick;
    world._forceGraphSync = false;
    if (!world.chokepoints) {
      world.chokepoints = JSON.parse(JSON.stringify(STRATEGIC_CHOKEPOINTS));
    } else {
      Object.keys(STRATEGIC_CHOKEPOINTS).forEach((k) => {
        if (!world.chokepoints[k]) world.chokepoints[k] = JSON.parse(JSON.stringify(STRATEGIC_CHOKEPOINTS[k]));
      });
    }
    Object.values(world.chokepoints).forEach((cp) => {
      if (cp && cp.cityId && world.cities && world.cities[cp.cityId]) {
        cp.controllerStateId = world.cities[cp.cityId].stateId;
      }
    });
    if (!world.armies) world.armies = {};
    if (!world.militaryUnits) world.militaryUnits = {};

    // Ensure every state has structured Armies (State -> Army -> Military Unit / Division -> Camp -> Commander -> Equipment)
    Object.values(world.states).forEach((st) => {
      ensureStateParliamentAndStrategicStatus(world, st);
      ensureStateStrategicResources(world, st);

      const stateCamps = Object.values(world.camps).filter((c) => c.stateId === st.id);
      const stateCarriers = Object.values(world.carriers).filter((c) => c.stateId === st.id);

      const army1Id = `ARMY_${st.id}_1`;
      const army2Id = `ARMY_${st.id}_2`;

      const landCamps = stateCamps.filter((c) => c.type !== 'airbase');
      const airCamps = stateCamps.filter((c) => c.type === 'airbase');

      const sumEqCat = (campsList, cat) => campsList.reduce((acc, cp) => acc + Object.values(cp.equipment?.[cat] || {}).reduce((s, v) => s + (Number(v) || 0), 0), 0);
      const sumSup = (campsList, key) => campsList.reduce((acc, cp) => acc + (Number(cp.supplies?.[key]) || 0), 0);

      const prevA1 = world.armies[army1Id] || {};
      const a1Camps = landCamps.length > 0 ? landCamps : stateCamps;
      const a1Troops = Number.isFinite(prevA1.troops) ? prevA1.troops : (a1Camps.reduce((s, cp) => s + (cp.troops || 0), 0) || 18500);
      const a1CmdValid = prevA1.commanderId && world.npcs[prevA1.commanderId]?.alive;
      world.armies[army1Id] = {
        readiness: 92, morale: 88, experience: 81, training: 87, fatigue: 12,
        maintenance: 90, medicalSupport: 88, reconLevel: 85, intelUncertaintyPct: 14, commsIntegrity: 94,
        ...prevA1,
        id: army1Id,
        name: prevA1.name || `กองทัพที่ 1 แห่ง ${st.shortName} (1st ${st.shortName} Field Army)`,
        stateId: st.id,
        branch: prevA1.branch || 'กองทัพบกและกำลังรบหลัก (Ground & Combined Arms)',
        commanderId: a1CmdValid ? prevA1.commanderId : (st.positions.SUPREME_COMMANDER || st.positions.DEFENSE_MINISTER),
        campIds: a1Camps.map((c) => c.id),
        carrierIds: Array.isArray(prevA1.carrierIds) ? prevA1.carrierIds : [],
        unitIds: [],
        troops: a1Troops,
        reserveTroops: Number.isFinite(prevA1.reserveTroops) ? prevA1.reserveTroops : Math.round(a1Troops * 0.65),
        equipmentSummary: prevA1.equipmentSummary || {
          tanks: sumEqCat(a1Camps, 'tanks'),
          apcs: sumEqCat(a1Camps, 'apcs'),
          artillery: sumEqCat(a1Camps, 'artillery'),
          airDefense: sumEqCat(a1Camps, 'airDefense'),
          aircraft: sumEqCat(a1Camps, 'aircraft')
        },
        logisticsSummary: prevA1.logisticsSummary || {
          fuel: sumSup(a1Camps, 'fuel'),
          ammo: sumSup(a1Camps, 'ammo'),
          supplies: sumSup(a1Camps, 'rations'),
          spareParts: sumSup(a1Camps, 'spareParts'),
          medicalSupplies: Math.round(sumSup(a1Camps, 'rations') * 0.35)
        }
      };

      const prevA2 = world.armies[army2Id] || {};
      const a2Camps = airCamps.length > 0 ? airCamps : stateCamps;
      const a2Troops = Number.isFinite(prevA2.troops) ? prevA2.troops : (a2Camps.reduce((s, cp) => s + (cp.troops || 0), 0) || 18500);
      const a2CmdValid = prevA2.commanderId && world.npcs[prevA2.commanderId]?.alive;
      world.armies[army2Id] = {
        readiness: 92, morale: 88, experience: 81, training: 87, fatigue: 12,
        maintenance: 90, medicalSupport: 88, reconLevel: 85, intelUncertaintyPct: 14, commsIntegrity: 94,
        ...prevA2,
        id: army2Id,
        name: prevA2.name || `กองทัพยุทธศาสตร์ที่ 2 แห่ง ${st.shortName} (2nd ${st.shortName} Air-Naval Task Force)`,
        stateId: st.id,
        branch: prevA2.branch || 'กองทัพอากาศ กองทัพเรือ และป้องกันภัยยุทธศาสตร์ (Air, Naval & Strategic)',
        commanderId: a2CmdValid ? prevA2.commanderId : (st.positions.DEFENSE_MINISTER || st.positions.LOGISTICS_CHIEF),
        campIds: a2Camps.map((c) => c.id),
        carrierIds: stateCarriers.map((c) => c.id),
        unitIds: [],
        troops: a2Troops,
        reserveTroops: Number.isFinite(prevA2.reserveTroops) ? prevA2.reserveTroops : Math.round(a2Troops * 0.65),
        equipmentSummary: prevA2.equipmentSummary || {
          tanks: sumEqCat(a2Camps, 'tanks'),
          apcs: sumEqCat(a2Camps, 'apcs'),
          artillery: sumEqCat(a2Camps, 'artillery'),
          airDefense: sumEqCat(a2Camps, 'airDefense'),
          aircraft: sumEqCat(a2Camps, 'aircraft')
        },
        logisticsSummary: prevA2.logisticsSummary || {
          fuel: sumSup(a2Camps, 'fuel'),
          ammo: sumSup(a2Camps, 'ammo'),
          supplies: sumSup(a2Camps, 'rations'),
          spareParts: sumSup(a2Camps, 'spareParts'),
          medicalSupplies: Math.round(sumSup(a2Camps, 'rations') * 0.35)
        }
      };

      // Build Military Units (Divisions / Brigades / Air Wings) inside each Camp (idempotent merge)
      const mergeUnit = (unitId, defaults) => {
        const prevU = world.militaryUnits[unitId] || {};
        const cmdValid = prevU.commanderId && world.npcs[prevU.commanderId]?.alive;
        const unitTroops = Number.isFinite(prevU.troops) ? prevU.troops : defaults.troops;
        world.militaryUnits[unitId] = {
          readiness: 91, morale: 87, training: 86, fatigue: 10,
          regimentsCount: 3, battalionsCount: 9, companiesCount: 27, platoonsCount: 81, squadsCount: 243,
          brigades: prevU.brigades || [
            `กรมผสม/กองพลน้อย (${defaults.primaryModelId})`,
            `กรมสนับสนุนการรบ (${defaults.secondaryModelId})`
          ],
          ...prevU,
          id: unitId,
          name: prevU.name || defaults.name,
          unitType: prevU.unitType || defaults.unitType,
          stateId: st.id,
          armyId: defaults.armyId,
          campId: defaults.campId,
          commanderId: cmdValid ? prevU.commanderId : defaults.commanderId,
          troops: unitTroops,
          personnel: Number.isFinite(prevU.personnel) ? prevU.personnel : unitTroops,
          primaryModelId: prevU.primaryModelId || defaults.primaryModelId,
          secondaryModelId: prevU.secondaryModelId || defaults.secondaryModelId
        };
      };

      stateCamps.forEach((camp, idx) => {
        const parentArmyId = camp.type === 'airbase' ? army2Id : army1Id;
        const div1Id = `UNIT_${camp.id}_1`;
        const div2Id = `UNIT_${camp.id}_2`;

        if (camp.type === 'airbase') {
          mergeUnit(div1Id, {
            name: `กองบินขับไล่ยุทธวิธีที่ ${idx + 1} (${camp.name.split(' ')[0]})`,
            unitType: 'Air Wing (กองบินรบ)',
            armyId: parentArmyId,
            campId: camp.id,
            commanderId: camp.commanderId || st.positions.SUPREME_COMMANDER,
            troops: Math.round((camp.troops || 6000) * 0.6),
            primaryModelId: st.primaryFighter || 'F35A',
            secondaryModelId: st.primarySAM || 'Patriot_PAC3'
          });
          mergeUnit(div2Id, {
            name: `กองพันป้องกันภัยทางอากาศและเรดาร์ที่ ${idx + 1} (${camp.name.split(' ')[0]})`,
            unitType: 'Air Defense Regiment (กรม ปตอ./SAM)',
            armyId: parentArmyId,
            campId: camp.id,
            commanderId: camp.commanderId || st.positions.LOGISTICS_CHIEF,
            troops: Math.round((camp.troops || 6000) * 0.4),
            primaryModelId: st.primarySAM || 'Patriot_PAC3',
            secondaryModelId: 'C17_Globemaster'
          });
        } else {
          mergeUnit(div1Id, {
            name: `กองพลยานเกราะและรถถังที่ ${idx + 1} (${camp.name.split(' ')[0]})`,
            unitType: 'Armored Division (กองพลยานเกราะ)',
            armyId: parentArmyId,
            campId: camp.id,
            commanderId: camp.commanderId || st.positions.SUPREME_COMMANDER,
            troops: Math.round((camp.troops || 15000) * 0.55),
            primaryModelId: st.primaryTank || 'M1A2_SEPv3',
            secondaryModelId: st.primaryAPC || 'M2A4_Bradley'
          });
          mergeUnit(div2Id, {
            name: `กองพลทหารปืนใหญ่และขีปนาวุธที่ ${idx + 1} (${camp.name.split(' ')[0]})`,
            unitType: 'Artillery & Missile Division (กองพลปืนใหญ่)',
            armyId: parentArmyId,
            campId: camp.id,
            commanderId: camp.commanderId || st.positions.DEFENSE_MINISTER,
            troops: Math.round((camp.troops || 15000) * 0.45),
            primaryModelId: st.primaryArtillery || 'M142_HIMARS',
            secondaryModelId: st.primarySAM || 'Patriot_PAC3'
          });
        }

        if (!world.armies[parentArmyId].unitIds.includes(div1Id)) {
          world.armies[parentArmyId].unitIds.push(div1Id, div2Id);
        }
      });
    });
  }

  function findEquipmentSpec(modelId) {
    if (!modelId) return null;
    for (const catKey of Object.keys(EQUIPMENT_CATALOG)) {
      if (EQUIPMENT_CATALOG[catKey][modelId]) {
        return { ...EQUIPMENT_CATALOG[catKey][modelId], categoryKey: catKey };
      }
    }
    return null;
  }

  // Central Universal Entity Resolver: accepts "type:id" (or raw ID and auto-detects type!)
  function resolveEntity(world, rawUri) {
    if (!world || !rawUri) return { type: 'world', id: 'WORLD', title: 'World 2026', badge: '🌍 WORLD', data: world };
    if (!world.armies || !world.militaryUnits) ensureWorldEntityGraph(world);

    let type = '';
    let id = String(rawUri).trim();
    if (id.includes(':')) {
      const parts = id.split(':');
      type = parts[0].toLowerCase();
      id = parts.slice(1).join(':');
    } else {
      // Auto-detect entity type if raw ID passed
      if (id === 'WORLD') type = 'world';
      else if (world.states[id]) type = 'state';
      else if (world.cities[id]) type = 'city';
      else if (world.npcs[id]) type = 'person';
      else if (world.armies && world.armies[id]) type = 'army';
      else if (world.militaryUnits && world.militaryUnits[id]) type = 'unit';
      else if (world.camps[id]) type = 'camp';
      else if (world.carriers[id]) type = 'carrier';
      else if (world.wars.some((w) => w.id === id)) type = 'war';
      else if (world.alliances.some((a) => a.id === id)) type = 'alliance';
      else if (world.companies.some((c) => c.id === id)) type = 'company';
      else if (world.dynasties && world.dynasties[id]) type = 'dynasty';
      else if (findEquipmentSpec(id)) {
        const sp = findEquipmentSpec(id);
        type = sp.categoryKey === 'ships' ? 'ship' : sp.categoryKey === 'aircraft' ? 'aircraft' : 'equipment';
      } else if (POLICIES.includes(id)) type = 'policy';
      else type = 'world';
    }

    // Normalize aliases
    if (type === 'npc' || type === 'commander') type = 'person';
    if (type === 'airbase' || type === 'forward_base' || type === 'naval_base' || type === 'base') type = 'camp';

    switch (type) {
      case 'world':
        return { uri: 'world:WORLD', type: 'world', id: 'WORLD', title: 'โลกจำลอง World 2026 (Global Simulation)', badge: '🌍 WORLD PAGE', data: world };
      case 'state': {
        const st = world.states[id];
        if (!st) break;
        return { uri: `state:${st.id}`, type: 'state', id: st.id, title: `${st.flag || '👑'} ${st.name}`, badge: '👑 STATE PAGE (หน้ารัฐ)', data: st };
      }
      case 'city': {
        const c = world.cities[id];
        if (!c) break;
        return { uri: `city:${c.id}`, type: 'city', id: c.id, title: `${c.isCapital ? '★ ' : '🏙️ '}${c.name}`, badge: '🏙️ CITY PAGE (หน้าเมือง)', data: c };
      }
      case 'person': {
        const n = world.npcs[id];
        if (!n) break;
        const isCmd = n.track === 'military';
        return { uri: `person:${n.id}`, type: 'person', id: n.id, title: `${isCmd ? '🎖️' : '🧑'} ${n.name}`, badge: isCmd ? '🎖️ COMMANDER / PERSON PAGE (หน้าผู้บัญชาการ/บุคคล)' : '🧑 PERSON PAGE (หน้าบุคคล)', data: n };
      }
      case 'government': {
        const st = world.states[id];
        if (!st) break;
        return { uri: `government:${st.id}`, type: 'government', id: st.id, title: `🏛️ รัฐบาลและรัฐสภาแห่ง ${st.name}`, badge: '🏛️ GOVERNMENT PAGE (หน้ารัฐบาลและรัฐสภา)', data: st };
      }
      case 'faction': {
        const facName = FACTIONS[Number(id)] || id;
        return { uri: `faction:${facName}`, type: 'faction', id: facName, title: `⚖️ ฝ่ายการเมือง: ${facName}`, badge: '⚖️ POLITICAL FACTION PAGE (หน้ากลุ่มการเมือง)', data: { name: facName } };
      }
      case 'dynasty': {
        ensureDynastyTracking(world);
        const d = world.dynasties[id];
        if (!d) break;
        return { uri: `dynasty:${d.id}`, type: 'dynasty', id: d.id, title: `👑 ${d.familyName} (${d.stateId})`, badge: '👑 POLITICAL DYNASTY PAGE (หน้าตระกูลการเมือง)', data: d };
      }
      case 'company': {
        const co = world.companies.find((c) => c.id === id);
        if (!co) break;
        return { uri: `company:${co.id}`, type: 'company', id: co.id, title: `🏭 ${co.name}`, badge: '🏭 COMPANY PAGE (หน้าบริษัท/อุตสาหกรรม)', data: co };
      }
      case 'war': {
        const w = world.wars.find((x) => x.id === id);
        if (!w) break;
        ensureWarMultiFronts(world, w);
        return { uri: `war:${w.id}`, type: 'war', id: w.id, title: `⚔️ ${w.name}`, badge: '⚔️ WAR & MULTI-FRONT REPORT PAGE (หน้าสงครามและแนวรบ)', data: w };
      }
      case 'alliance': {
        const al = world.alliances.find((x) => x.id === id);
        if (!al) break;
        return { uri: `alliance:${al.id}`, type: 'alliance', id: al.id, title: `🤝 ${al.name}`, badge: '🤝 ALLIANCE & COALITION PAGE (หน้าพันธมิตรและแนวร่วมต่อต้าน)', data: al };
      }
      case 'theater': {
        ensureCoalitionTheaterCommandsV210(world);
        const tc = (world.theaterCommands || {})[id];
        if (!tc) break;
        return { uri: `theater:${tc.id}`, type: 'theater', id: tc.id, title: `🎖️ ${tc.name}`, badge: '🎖️ MULTINATIONAL COALITION THEATER COMMAND (กองบัญชาการกองกำลังผสมพหุชาติ)', data: tc };
      }
      case 'centralbank': {
        ensureGlobalFinanceAndCurrencyV210(world);
        const st = world.states[id];
        if (!st || !st.centralBank) break;
        return { uri: `centralbank:${st.id}`, type: 'centralbank', id: st.id, title: `🏦 ${st.centralBank.bankName || st.centralBank.name || 'ธนาคารกลาง'} (${st.centralBank.currencyCode})`, badge: '🏦 CENTRAL BANK & CURRENCY WARFARE PAGE (หน้าธนาคารกลางและค่าเงิน)', data: st };
      }
      case 'army': {
        const ar = world.armies[id];
        if (!ar) break;
        return { uri: `army:${ar.id}`, type: 'army', id: ar.id, title: `🪖 ${ar.name}`, badge: '🪖 ARMY PAGE (หน้ากองทัพ)', data: ar };
      }
      case 'unit': {
        const un = world.militaryUnits[id];
        if (!un) break;
        return { uri: `unit:${un.id}`, type: 'unit', id: un.id, title: `🚩 ${un.name}`, badge: '🚩 MILITARY UNIT / DIVISION PAGE (หน้ากองพล/หน่วยทหาร)', data: un };
      }
      case 'camp': {
        const cp = world.camps[id];
        if (!cp) break;
        const subtypeBadge =
          cp.type === 'airbase'
            ? '🛫 AIR BASE PAGE (หน้าฐานทัพอากาศ)'
            : cp.type === 'temp_camp'
            ? '⛺ FORWARD BASE PAGE (หน้าค่ายทหารส่วนหน้า)'
            : '🛡️ MILITARY CAMP PAGE (หน้าค่ายทหาร/ฐานทัพหลัก)';
        return { uri: `camp:${cp.id}`, type: 'camp', id: cp.id, title: `${cp.type === 'airbase' ? '🛫' : cp.type === 'temp_camp' ? '⛺' : '🛡️'} ${cp.name}`, badge: subtypeBadge, data: cp };
      }
      case 'carrier': {
        const csg = world.carriers[id];
        if (!csg) break;
        return { uri: `carrier:${csg.id}`, type: 'carrier', id: csg.id, title: `⚓ ${csg.name}`, badge: '⚓ AIRCRAFT CARRIER / CSG PAGE (หน้ากองเรือบรรทุกเครื่องบิน)', data: csg };
      }
      case 'ship':
      case 'aircraft':
      case 'equipment': {
        const spec = findEquipmentSpec(id);
        if (!spec) break;
        const realType = spec.categoryKey === 'ships' ? 'ship' : spec.categoryKey === 'aircraft' ? 'aircraft' : 'equipment';
        const badgeMap = {
          ship: '🚢 SHIP CLASS PAGE (หน้าเรือรบ/เรือยุทธการ)',
          aircraft: '✈️ AIRCRAFT MODEL PAGE (หน้าเครื่องบินรบ)',
          equipment: '🚜 EQUIPMENT MODEL PAGE (หน้ายุทโธปกรณ์แยกรุ่น)'
        };
        return { uri: `${realType}:${spec.id}`, type: realType, id: spec.id, title: `${realType === 'ship' ? '🚢' : realType === 'aircraft' ? '✈️' : '🚜'} ${spec.name}`, badge: badgeMap[realType], data: spec };
      }
      case 'policy': {
        const pol = POLICIES.find((p) => p.toLowerCase() === id.toLowerCase()) || id;
        return { uri: `policy:${pol}`, type: 'policy', id: pol, title: `📜 นโยบายแห่งชาติ: ${pol}`, badge: '📜 POLICY DOCTRINE PAGE (หน้านโยบายแห่งชาติ)', data: { id: pol, name: pol } };
      }
      case 'project': {
        const city = world.cities[id] || Object.values(world.cities)[0];
        return { uri: `project:${city.id}`, type: 'project', id: city.id, title: `🏗️ โครงการ: ${city.activeProject} (${city.name})`, badge: '🏗️ PROJECT PAGE (หน้าโครงการยุทธศาสตร์)', data: city };
      }
      case 'chokepoint': {
        const chk = world.chokepoints[id];
        if (!chk) break;
        return { uri: `chokepoint:${chk.id}`, type: 'chokepoint', id: chk.id, title: `🌊 ${chk.name}`, badge: '🌊 STRATEGIC CHOKEPOINT PAGE (หน้าช่องแคบยุทธศาสตร์)', data: chk };
      }
      case 'convoy': {
        const cv = world.convoys.find((x) => x.id === id);
        if (!cv) break;
        return { uri: `convoy:${cv.id}`, type: 'convoy', id: cv.id, title: `🚚 ขบวนขนส่ง ${cv.fromName} ➔ ${cv.toName}`, badge: '🚚 LOGISTICS CONVOY PAGE (หน้าขบวนส่งกำลังบำรุง)', data: cv };
      }
    }
    return { uri: 'world:WORLD', type: 'world', id: 'WORLD', title: 'โลกจำลอง World 2026', badge: '🌍 WORLD PAGE', data: world };
  }

  // Hierarchical Breadcrumb Generator (Rule 7: World > State A > Army 1 > Division 3 > Camp X > Commander Y)
  function getEntityBreadcrumbs(world, rawUri) {
    const resolved = resolveEntity(world, rawUri);
    const crumbs = [{ uri: 'world:WORLD', label: '🌍 World 2026' }];
    if (resolved.type === 'world') return crumbs;

    const addStateCrumb = (stId) => {
      const st = world.states[stId];
      if (st) crumbs.push({ uri: `state:${st.id}`, label: `${st.flag || '👑'} ${st.name}` });
    };

    switch (resolved.type) {
      case 'state':
        crumbs.push({ uri: resolved.uri, label: resolved.title });
        break;
      case 'government':
        addStateCrumb(resolved.id);
        crumbs.push({ uri: resolved.uri, label: resolved.title });
        break;
      case 'city':
        addStateCrumb(resolved.data.stateId);
        crumbs.push({ uri: resolved.uri, label: resolved.title });
        break;
      case 'project':
        addStateCrumb(resolved.data.stateId);
        crumbs.push({ uri: `city:${resolved.data.id}`, label: `🏙️ ${resolved.data.name}` });
        crumbs.push({ uri: resolved.uri, label: resolved.title });
        break;
      case 'army':
        addStateCrumb(resolved.data.stateId);
        crumbs.push({ uri: resolved.uri, label: resolved.title });
        break;
      case 'unit':
        addStateCrumb(resolved.data.stateId);
        if (resolved.data.armyId && world.armies[resolved.data.armyId]) {
          crumbs.push({ uri: `army:${resolved.data.armyId}`, label: `🪖 ${world.armies[resolved.data.armyId].name}` });
        }
        crumbs.push({ uri: resolved.uri, label: resolved.title });
        break;
      case 'camp': {
        addStateCrumb(resolved.data.stateId);
        const army = Object.values(world.armies || {}).find((a) => a.campIds.includes(resolved.id));
        if (army) crumbs.push({ uri: `army:${army.id}`, label: `🪖 ${army.name}` });
        crumbs.push({ uri: resolved.uri, label: resolved.title });
        break;
      }
      case 'carrier': {
        addStateCrumb(resolved.data.stateId);
        const army2 = world.armies[`ARMY_${resolved.data.stateId}_2`];
        if (army2) crumbs.push({ uri: `army:${army2.id}`, label: `🪖 ${army2.name}` });
        crumbs.push({ uri: resolved.uri, label: resolved.title });
        break;
      }
      case 'person': {
        const n = resolved.data;
        addStateCrumb(n.stateId);
        if (n.assignedNodeId && world.cities[n.assignedNodeId]) {
          crumbs.push({ uri: `city:${n.assignedNodeId}`, label: `🏙️ ${world.cities[n.assignedNodeId].name}` });
        } else if (n.assignedNodeId && world.camps[n.assignedNodeId]) {
          const cp = world.camps[n.assignedNodeId];
          const army = Object.values(world.armies || {}).find((a) => a.campIds.includes(cp.id));
          if (army) crumbs.push({ uri: `army:${army.id}`, label: `🪖 ${army.name}` });
          crumbs.push({ uri: `camp:${cp.id}`, label: `🛡️ ${cp.name}` });
        } else if (n.assignedNodeId && world.carriers[n.assignedNodeId]) {
          crumbs.push({ uri: `carrier:${n.assignedNodeId}`, label: `⚓ ${world.carriers[n.assignedNodeId].name}` });
        }
        crumbs.push({ uri: resolved.uri, label: resolved.title });
        break;
      }
      case 'company':
        addStateCrumb(resolved.data.stateId);
        if (resolved.data.cityId && world.cities[resolved.data.cityId]) {
          crumbs.push({ uri: `city:${resolved.data.cityId}`, label: `🏙️ ${world.cities[resolved.data.cityId].name}` });
        }
        crumbs.push({ uri: resolved.uri, label: resolved.title });
        break;
      case 'dynasty':
        addStateCrumb(resolved.data.stateId);
        crumbs.push({ uri: resolved.uri, label: resolved.title });
        break;
      default:
        crumbs.push({ uri: resolved.uri, label: resolved.title });
        break;
    }
    return crumbs;
  }

  // Universal Search across ALL Entity types (Rule 11)
  function searchAllEntities(world, query, limit = 30) {
    if (!world.armies || !world.militaryUnits) ensureWorldEntityGraph(world);
    const q = (query || '').trim().toLowerCase();
    const items = [];

    // 1. States & Governments
    Object.values(world.states).forEach((s) => {
      items.push({ uri: `state:${s.id}`, type: 'State (รัฐ)', title: `${s.flag || '👑'} ${s.name} (${s.shortName})`, sub: `GDP $${s.gdpB}B • นโยบาย ${s.policy}` });
      items.push({ uri: `government:${s.id}`, type: 'Government (รัฐบาล/สภา)', title: `🏛️ รัฐบาลและรัฐสภาแห่ง ${s.name}`, sub: `${s.governmentType}` });
    });

    // 2. Cities & Projects
    Object.values(world.cities).forEach((c) => {
      items.push({ uri: `city:${c.id}`, type: 'City (เมือง)', title: `${c.isCapital ? '★ ' : '🏙️ '}${c.name}`, sub: `รัฐ ${c.stateId} • ประชากร ${c.popM}M` });
    });

    // 3. Armies & Military Units
    Object.values(world.armies || {}).forEach((a) => {
      items.push({ uri: `army:${a.id}`, type: 'Army (กองทัพ)', title: `🪖 ${a.name}`, sub: `${a.branch}` });
    });
    Object.values(world.militaryUnits || {}).forEach((u) => {
      items.push({ uri: `unit:${u.id}`, type: 'Military Unit (กองพล)', title: `🚩 ${u.name}`, sub: `${u.unitType} • กำลังพล ${u.troops.toLocaleString()} นาย` });
    });

    // 4. Camps / Airbases / Forward Bases & Carriers
    Object.values(world.camps).forEach((cp) => {
      items.push({ uri: `camp:${cp.id}`, type: cp.type === 'airbase' ? 'Air Base (ฐานบิน)' : 'Military Camp (ค่ายทหาร)', title: `🛡️ ${cp.name}`, sub: `รัฐ ${cp.stateId} • กำลังพล ${cp.troops.toLocaleString()} นาย` });
    });
    Object.values(world.carriers).forEach((csg) => {
      items.push({ uri: `carrier:${csg.id}`, type: 'Aircraft Carrier (เรือบรรทุกเครื่องบิน)', title: `⚓ ${csg.name}`, sub: `รัฐ ${csg.stateId} • เครื่องบิน ${getCarrierAircraftTotal(csg)}/${csg.deckCapacity} ลำ` });
    });

    // 5. Persons / Commanders
    Object.values(world.npcs).forEach((n) => {
      if (!n.alive) return;
      items.push({ uri: `person:${n.id}`, type: n.track === 'military' ? 'Commander (ผู้บัญชาการ)' : 'Person (บุคคล)', title: `🧑 ${n.name} (${n.stateId})`, sub: `${n.positionTitle} • อายุ ${n.age} ปี` });
    });

    // 6. Wars, Alliances, Companies, Equipment Models, Policies
    (world.wars || []).forEach((w) => {
      items.push({ uri: `war:${w.id}`, type: 'War (สงคราม)', title: `⚔️ ${w.name}`, sub: `${w.attackerId} vs ${w.defenderId}` });
    });
    (world.alliances || []).forEach((al) => {
      items.push({ uri: `alliance:${al.id}`, type: 'Alliance (พันธมิตร)', title: `🤝 ${al.name}`, sub: `สมาชิก: ${al.members.join(', ')}` });
    });
    (world.companies || []).forEach((co) => {
      items.push({ uri: `company:${co.id}`, type: 'Company (บริษัท)', title: `🏭 ${co.name}`, sub: `รัฐ ${co.stateId} • ทุน $${co.capitalB}B` });
    });
    Object.keys(EQUIPMENT_CATALOG).forEach((cat) => {
      Object.values(EQUIPMENT_CATALOG[cat]).forEach((m) => {
        const rType = cat === 'ships' ? 'ship' : cat === 'aircraft' ? 'aircraft' : 'equipment';
        items.push({ uri: `${rType}:${m.id}`, type: `Equipment (${cat})`, title: `🚜 ${m.name} (${m.id})`, sub: `Cost $${m.costM}M` });
      });
    });
    POLICIES.forEach((p) => {
      items.push({ uri: `policy:${p}`, type: 'Policy (นโยบาย)', title: `📜 นโยบาย: ${p}`, sub: 'หลักนิยมแห่งชาติ' });
    });

    if (!q) return items.slice(0, limit);
    return items
      .filter((it) => it.title.toLowerCase().includes(q) || it.sub.toLowerCase().includes(q) || it.type.toLowerCase().includes(q) || it.uri.toLowerCase().includes(q))
      .slice(0, limit);
  }

  const _origCreateInitialWorldV130 = createInitialWorld;
  createInitialWorld = function (seed = 202611717) {
    const world = _origCreateInitialWorldV130(seed);
    world.version = VERSION;
    ensureWorldEntityGraph(world);
    return world;
  };


  // =========================================================================
  // PATCH 1.5.0 EXPANSION: DEEP MILITARY ORGANIZATION, NAVY & AIR FORCE PAGES,
  // INDIVIDUAL COMMISSIONED SHIPS, BATTLE/ENGAGEMENT ENGINE & WAR AI
  // =========================================================================
  const MILITARY_DOCTRINES_BY_STATE = {
    TH: {
      doctrine: 'Combined Territorial Defense & Maritime Deterrence (ยุทธศาสตร์ป้องกันราชอาณาจักรและครองทะเลอาเซียน)',
      hierarchyLevels: [
        'กองทัพไทย (Royal Thai Armed Forces)',
        'เหล่าทัพ: กองทัพบก / กองทัพเรือ / กองทัพอากาศ',
        'กองทัพภาคที่ 1–4 / กองเรือยุทธการ (Theater / Fleet Command)',
        'กองทัพสนาม (Field Army)',
        'กองทัพน้อย (Corps)',
        'กองพลทหารราบ / กองพลทหารม้า / กองบิน (Division / Air Wing)',
        'กรมผสม / กรมรบพิเศษ (Brigade / Regiment)',
        'กองพันทหารม้า / กองพันทหารปืนใหญ่ (Battalion)',
        'กองร้อย / หมวด / หมู่ (Company / Platoon / Squad)'
      ]
    },
    US: {
      doctrine: 'Global Power Projection & Multi-Domain Strike (ยุทธศาสตร์ส่งกำลังข้ามทวีปและกองเรือบรรทุกเครื่องบิน)',
      hierarchyLevels: [
        'United States Armed Forces (DoD)',
        'Service Branches: US Army / US Navy / US Air Force / USMC',
        'Unified Combatant Command (INDOPACOM / EUCOM / CENTCOM)',
        'Numbered Field Army / Numbered Fleet',
        'Airborne & Armored Corps (I / III / XVIII Corps)',
        'Combined Arms Division / Carrier Strike Group',
        'Brigade Combat Team (Stryker / Armored BCT)',
        'Combined Arms Battalion / Fighter Squadron',
        'Company / Platoon / Squad'
      ]
    },
    CN: {
      doctrine: 'System-of-Systems Informatized Warfare & A2/AD (ยุทธศาสตร์สงครามสารสนเทศร่วมและต่อต้านการเข้าถึง)',
      hierarchyLevels: [
        'People’s Liberation Army (PLA Central Military Commission)',
        'Branches: PLA Ground Force / PLAN Navy / PLAAF Air Force / Rocket Force',
        'Theater Command (Eastern / Southern / Northern 战区)',
        'Group Army (集团军) / Theater Navy Fleet',
        'Combined Arms Division / Carrier Task Force',
        'Heavy Combined Arms Brigade (重型合成旅)',
        'Combined Arms Battalion (合成营)',
        'Company / Platoon / Squad'
      ]
    },
    RU: {
      doctrine: 'Deep Operations, Strategic Artillery & Bastion Defense (ยุทธศาสตร์ปืนใหญ่เชิงลึกและขีปนาวุธยุทธศาสตร์)',
      hierarchyLevels: [
        'Armed Forces of the Eurasian Federation',
        'Branches: Ground Forces / Navy / Aerospace Forces (VKS) / Strategic Missile Troops',
        'Military District (Western / Southern / Eastern MD)',
        'Guards Combined Arms / Tank Army',
        'Army Corps',
        'Guards Motor Rifle / Tank Division',
        'Regiment / Battalion Tactical Group (BTG)',
        'Company / Platoon / Squad'
      ]
    },
    DEFAULT: {
      doctrine: 'Joint Combined Arms & Regional Readiness (หลักนิยมกำลังรบผสมเหล่าทัพ)',
      hierarchyLevels: [
        'National Armed Forces (กองบัญชาการทหารสูงสุด)',
        'Service Branches: Army / Navy / Air Force',
        'Regional Theater Command (กองบัญชาการภาค)',
        'Field Army / Naval Fleet (กองทัพสนาม / กองเรือ)',
        'Army Corps (กองทัพน้อย)',
        'Division / Air Wing (กองพล / กองบิน)',
        'Brigade / Regiment (กองพลน้อย / กรม)',
        'Battalion / Squadron (กองพัน / ฝูงบิน)',
        'Company / Platoon / Squad (กองร้อย / หมวด / หมู่)'
      ]
    }
  };

  function getMilitaryDoctrineForState(stateId) {
    return MILITARY_DOCTRINES_BY_STATE[stateId] || MILITARY_DOCTRINES_BY_STATE.DEFAULT;
  }

  function ensureDeepMilitaryGraphV150(world, opts = {}) {
    if (!world || world._inEnsureDeepV150) return;
    const anyArmyCorrupt = Object.values(world.armies || {}).some((a) => !a || a.troops === undefined || !a.equipmentSummary || !a.logisticsSummary);
    const anyUnitCorrupt = Object.values(world.militaryUnits || {}).some((u) => !u || !Array.isArray(u.brigades));
    const hasCompleteGraph = world.armies && Object.keys(world.armies).length > 0 && world.ships && Object.keys(world.ships).length > 0 && world.airForces && Object.keys(world.airForces).length > 0 && world.navies && Object.keys(world.navies).length > 0;
    if (!(opts && opts.force) && !anyArmyCorrupt && !anyUnitCorrupt && !world._forceGraphSync && hasCompleteGraph && (world._v170 || (world._deepGraphTick !== undefined && world.tick - world._deepGraphTick < 60))) return;
    world._deepGraphTick = world.tick;
    world._inEnsureDeepV150 = true;
    try {
    ensureWorldEntityGraph(world);

    if (!world.ships) world.ships = {};
    if (!world.navies) world.navies = {};
    if (!world.airForces) world.airForces = {};
    if (!world.battles) world.battles = {};
    if (!world.trackedEntities) {
      world.trackedEntities = [];
    }

    // 1. Ensure Carrier Strike Groups have realistic Embarked Helicopters (MH-60R) & Escorts
    Object.values(world.carriers).forEach((csg) => {
      if (csg.embarkedAircraft && csg.embarkedAircraft.MH60R_Seahawk === undefined) {
        csg.embarkedAircraft.MH60R_Seahawk = 8;
      }
      if (!csg.deploymentHistory) {
        csg.deploymentHistory = [
          `${world.year}-01-01: ออกลาดตระเวนยุทธศาสตร์ในพื้นที่ (${csg.x}, ${csg.y}) ภารกิจ ${csg.posture}`
        ];
      }
      if (csg.damage === undefined) csg.damage = Math.max(0, 100 - (csg.hullIntegrity || 100));
      if (csg.casualties === undefined) csg.casualties = 0;
      if (csg.maintenance === undefined) csg.maintenance = 94;
      if (csg.readiness === undefined) csg.readiness = 95;
      if (!csg.currentMission) csg.currentMission = csg.posture || 'Sea Control & Forward Deterrence';
      if (!csg.currentOperation) csg.currentOperation = `Operation Maritime Shield ${world.year}`;
    });

    // 2. Enrich Camps with Full Part 10 & Part 25 Attributes
    Object.values(world.camps).forEach((cp) => {
      const parentArmy = Object.values(world.armies).find((a) => a.campIds.includes(cp.id));
      cp.assignedArmyId = parentArmy ? parentArmy.id : `ARMY_${cp.stateId}_1`;
      if (cp.capacity === undefined) cp.capacity = cp.type === 'airbase' ? 18000 : 45000;
      if (cp.infrastructure === undefined) cp.infrastructure = cp.type === 'temp_camp' ? 68 : 88;
      if (cp.maintenance === undefined) cp.maintenance = 91;
      if (cp.airfieldLevel === undefined) cp.airfieldLevel = cp.type === 'airbase' ? 5 : 2;
      if (cp.navalFacilityLevel === undefined) cp.navalFacilityLevel = cp.id.includes('TAKHLI') || cp.id.includes('EAST') ? 3 : 1;
      if (!cp.deploymentStatus) cp.deploymentStatus = 'Ready & Garrisoned (พร้อมรบประจำที่ตั้ง)';
      if (!cp.reinforcementStatus) cp.reinforcementStatus = 'กำลังพลสำรองและสายส่งกำลังบำรุงเปิดปกติ (100%)';
      if (cp.medicalSupport === undefined) cp.medicalSupport = 89;
      if (cp.reconLevel === undefined) cp.reconLevel = 86;
      if (cp.equipment && cp.equipment.aircraft && cp.type === 'permanent_camp' && !cp.equipment.aircraft.AH64E_Apache) {
        cp.equipment.aircraft.AH64E_Apache = 12;
      }
      if (cp.equipment && cp.equipment.aircraft && cp.type === 'airbase' && !cp.equipment.aircraft.KC46_Pegasus) {
        cp.equipment.aircraft.KC46_Pegasus = 4;
        cp.equipment.aircraft.RQ4_GlobalHawk = 3;
      }
    });

    // 3. Enrich Armies & Military Units with Full Part 8, 9, 25 Hierarchy & Subsystems
    Object.values(world.states).forEach((st) => {
      const stateNpcs = Object.values(world.npcs).filter((n) => n.alive && n.stateId === st.id);
      const milNpcs = stateNpcs.filter((n) => n.track === 'military');
      const doc = getMilitaryDoctrineForState(st.id);
      st.militaryDoctrine = doc.doctrine;
      st.militaryHierarchy = doc.hierarchyLevels;

      const stateArmies = Object.values(world.armies).filter((a) => a.stateId === st.id);
      stateArmies.forEach((ar, idx) => {
        const camps = ar.campIds.map((id) => world.camps[id]).filter(Boolean);
        const units = ar.unitIds.map((id) => world.militaryUnits[id]).filter(Boolean);

        // Compute aggregate equipment & supplies from assigned camps
        let troops = 0, fuel = 0, ammo = 0, rations = 0, spareParts = 0;
        let tanks = 0, apcs = 0, artillery = 0, airDefense = 0, aircraft = 0;
        camps.forEach((c) => {
          troops += c.troops || 0;
          fuel += c.supplies?.fuel || 0;
          ammo += c.supplies?.ammo || 0;
          rations += c.supplies?.rations || 0;
          spareParts += c.supplies?.spareParts || 0;
          tanks += sumCategory(c.equipment, 'tanks');
          apcs += sumCategory(c.equipment, 'apcs');
          artillery += sumCategory(c.equipment, 'artillery');
          airDefense += sumCategory(c.equipment, 'airDefense');
          aircraft += sumCategory(c.equipment, 'aircraft');
        });

        if (!ar.playerEdited) {
          ar.troops = troops || 18500;
          ar.reserveTroops = Math.round(ar.troops * 0.65);
          ar.replacementPool = Math.round(ar.troops * 0.22);
        } else {
          if (!Number.isFinite(ar.troops)) ar.troops = troops || 18500;
          if (!Number.isFinite(ar.reserveTroops)) ar.reserveTroops = Math.round(ar.troops * 0.65);
          if (!Number.isFinite(ar.replacementPool)) ar.replacementPool = Math.round(ar.troops * 0.22);
        }
        ar.deputyCommanderId = milNpcs[1]?.id || st.positions.DEFENSE_MINISTER || ar.commanderId;
        ar.chiefOfStaffId = milNpcs[2]?.id || st.positions.LOGISTICS_CHIEF || ar.commanderId;
        ar.logisticsOfficerId = st.positions.LOGISTICS_CHIEF || ar.chiefOfStaffId;
        ar.intelOfficerId = milNpcs[3]?.id || ar.chiefOfStaffId;
        ar.doctrine = doc.doctrine;
        ar.theaterCommand = idx === 0 ? `กองบัญชาการยุทธบริเวณภาคพื้นดิน (${st.shortName} Land Theater)` : `กองบัญชาการยุทธบริเวณร่วมทางทะเล-อากาศ (${st.shortName} Joint Air-Naval Theater)`;
        ar.corpsName = idx === 0 ? `กองทัพน้อยยานเกราะที่ 1 (1st ${st.shortName} Corps)` : `กองทัพน้อยปฏิบัติการพิเศษและป้องกันภัยทางอากาศ (2nd ${st.shortName} Corps)`;

        if (ar.readiness === undefined) ar.readiness = 92;
        if (ar.morale === undefined) ar.morale = 88;
        if (ar.experience === undefined) ar.experience = 81;
        if (ar.training === undefined) ar.training = 87;
        if (ar.fatigue === undefined) ar.fatigue = 12;
        if (ar.maintenance === undefined) ar.maintenance = 90;
        if (ar.medicalSupport === undefined) ar.medicalSupport = 88;
        if (ar.reconLevel === undefined) ar.reconLevel = 85;
        if (ar.intelUncertaintyPct === undefined) ar.intelUncertaintyPct = 14;
        if (ar.commsIntegrity === undefined) ar.commsIntegrity = 94;
        if (ar.engineersCount === undefined) ar.engineersCount = Math.round(ar.troops * 0.08);
        if (ar.militaryPoliceCount === undefined) ar.militaryPoliceCount = Math.round(ar.troops * 0.04);

        ar.equipmentSummary = { tanks, apcs, artillery, airDefense, aircraft };
        ar.logisticsSummary = { fuel, ammo, supplies: rations, spareParts, medicalSupplies: Math.round(rations * 0.35) };

        const activeWar = (world.wars || []).find((w) => w.attackerId === st.id || w.defenderId === st.id);
        ar.currentWarId = activeWar ? activeWar.id : null;
        ar.currentLocationName = camps[0] ? camps[0].name : st.name;
        ar.deploymentStatus = activeWar ? 'Engaged in Active Campaign (ปฏิบัติการรบแนวหน้า)' : 'Ready & Positioned (พร้อมรบประจำที่ตั้ง)';
        ar.currentMission = activeWar ? `ยุทธการรุกและป้องกันแนวรบใน ${activeWar.name}` : `รักษาอธิปไตยและฝึกความพร้อมรบร่วมประจำปี`;
        ar.currentOperation = activeWar ? `Operation Iron Shield (${activeWar.id})` : `Operation Readiness ${world.year}`;

        if (!ar.historyLog) {
          ar.historyLog = [
            `${world.year}-01-01: จัดตั้งและปรับปรุงอัตราการจัดหน่วยของ ${ar.name} ภายใต้หลักนิยม ${doc.doctrine}`,
            `${world.year}-01-01: ประจำการกำลังพล ${ar.troops.toLocaleString()} นาย และกำลังสำรอง ${ar.reserveTroops.toLocaleString()} นาย`
          ];
        }

        // Enrich Subordinate Units with full Corps -> Division -> Brigade -> Regiment -> Battalion breakdown
        units.forEach((u, uIdx) => {
          u.corpsName = ar.corpsName;
          u.brigades = [
            `กรมผสม/กองพลน้อยที่ ${uIdx * 2 + 1} (${u.primaryModelId})`,
            `กรมสนับสนุนการรบและส่งกำลังบำรุงที่ ${uIdx * 2 + 2} (${u.secondaryModelId})`
          ];
          u.regimentsCount = 3;
          u.battalionsCount = 9;
          u.companiesCount = 27;
          u.platoonsCount = 81;
          u.squadsCount = 243;
          if (u.readiness === undefined) u.readiness = 91;
          if (u.morale === undefined) u.morale = 87;
          if (u.training === undefined) u.training = 86;
          if (u.fatigue === undefined) u.fatigue = 10;
          if (u.deploymentStatus === undefined) u.deploymentStatus = ar.deploymentStatus;
        });
      });

      // 4. Create Dedicated Individual Ships (`world.ships`) & Navy Page (`world.navies[st.id]`)
      const stateCarriers = Object.values(world.carriers).filter((c) => c.stateId === st.id);
      const stateShipIds = [];

      // Create Flagship & Escort Ships for each CSG
      stateCarriers.forEach((csg) => {
        const flagshipId = `SHIP_${csg.id}_FLAG`;
        if (!world.ships[flagshipId]) {
          world.ships[flagshipId] = {
            id: flagshipId,
            name: csg.name.replace(/^CSG-[^ ]+ /, ''),
            hullNumber: csg.carrierClass === 'CVN_Ford' ? 'CVN-78/79' : csg.carrierClass === 'CV_Fujian' ? 'CV-18' : 'R08/IAC-1',
            type: 'Aircraft Carrier (เรือบรรทุกเครื่องบิน)',
            classId: csg.carrierClass,
            className: EQUIPMENT_CATALOG.ships[csg.carrierClass]?.name || csg.carrierClass,
            stateId: st.id,
            fleetName: `${st.shortName} High Seas Battle Fleet`,
            taskForceId: csg.id,
            commanderId: csg.commanderId || st.positions.SUPREME_COMMANDER,
            crew: 4650,
            aircraftCapacity: csg.deckCapacity,
            embarkedAircraft: csg.embarkedAircraft,
            weapons: ['RIM-116 RAM CIWS × 3', 'ESSM Block 2 SAM × 2', 'Phalanx 20mm CIWS × 3'],
            sensors: ['AN/SPY-6(V)3 Dual-Band AESA Radar', 'Tactical Electronic Warfare Suite'],
            fuel: csg.supplies.fleetFuel,
            ammo: csg.supplies.airOrdnance,
            supplies: csg.supplies.rations,
            damage: 100 - (csg.hullIntegrity || 100),
            maintenance: 95,
            readiness: csg.hullIntegrity || 100,
            locationText: `พิกัดทะเล (${csg.x}, ${csg.y})`,
            currentMission: csg.posture || 'Sea Control & Strike Operations',
            combatHistory: [`${world.year}-01-01: ปฏิบัติภารกิจเรือธงของ ${csg.name}`]
          };
        }
        csg.flagshipId = flagshipId;
        stateShipIds.push(flagshipId);

        // Individual Escort Destroyer, Submarine & Supply Ship for this CSG
        const ddgId = `SHIP_${csg.id}_DDG1`;
        if (!world.ships[ddgId]) {
          const ddgModel = (csg.escorts?.DDG_Type055 || 0) > 0 ? 'DDG_Type055' : 'DDG_ArleighBurke';
          world.ships[ddgId] = {
            id: ddgId,
            name: st.id === 'CN' ? `CNS Nanchang / Yan'an (${csg.id.slice(-4)})` : st.id === 'US' ? `USS Arleigh Burke / Jack H. Lucas (${csg.id.slice(-4)})` : `${st.shortName} Aegis Destroyer #1`,
            hullNumber: st.id === 'CN' ? 'DDG-101' : 'DDG-51/125',
            type: 'Guided Missile Destroyer (เรือพิฆาตป้องกันภัยทางอากาศ)',
            classId: ddgModel,
            className: EQUIPMENT_CATALOG.ships[ddgModel]?.name || ddgModel,
            stateId: st.id,
            fleetName: `${st.shortName} Carrier Escort Squadron`,
            taskForceId: csg.id,
            commanderId: csg.commanderId || st.positions.DEFENSE_MINISTER,
            crew: 320,
            aircraftCapacity: 2,
            embarkedAircraft: { MH60R_Seahawk: 2 },
            weapons: ['VLS 96-112 Cells (SM-6 / HQ-9B / Tomahawk / YJ-21)', '127mm Naval Gun', 'ASW Torpedo Tubes × 6'],
            sensors: ['AESA 4-Face Phased Array Radar', 'Bow & Towed Array Sonar'],
            fuel: 1850,
            ammo: 1400,
            supplies: 1200,
            damage: 0,
            maintenance: 94,
            readiness: 96,
            locationText: `ร่วมขบวนคุ้มกัน ${csg.name} (${csg.x}, ${csg.y})`,
            currentMission: `คุ้มกันภัยทางอากาศและปราบเรือดำน้ำให้ ${csg.name}`,
            combatHistory: [`${world.year}-01-01: ประจำการในหมู่เรือคุ้มกัน ${csg.name}`]
          };
        }
        stateShipIds.push(ddgId);

        const ssnId = `SHIP_${csg.id}_SSN1`;
        if (!world.ships[ssnId]) {
          world.ships[ssnId] = {
            id: ssnId,
            name: st.id === 'US' ? `USS Virginia / Hawaii (${csg.id.slice(-4)})` : st.id === 'CN' ? `CNS Changzheng Type-093B (${csg.id.slice(-4)})` : `${st.shortName} Hunter-Killer Submarine #1`,
            hullNumber: 'SSN-774/093B',
            type: 'Attack Submarine (เรือดำน้ำโจมตี)',
            classId: 'SSN_Virginia',
            className: EQUIPMENT_CATALOG.ships.SSN_Virginia.name,
            stateId: st.id,
            fleetName: `${st.shortName} Submarine Silent Flotilla`,
            taskForceId: csg.id,
            commanderId: st.positions.SUPREME_COMMANDER,
            crew: 135,
            aircraftCapacity: 0,
            embarkedAircraft: {},
            weapons: ['533mm Heavyweight Torpedoes × 4', 'VLS Cruise Missile Tubes × 12'],
            sensors: ['Spherical Bow Sonar Array', 'Optronic Photonics Mast'],
            fuel: 3000,
            ammo: 1200,
            supplies: 950,
            damage: 0,
            maintenance: 95,
            readiness: 97,
            locationText: `ลาดตระเวนใต้น้ำล่วงหน้าขบวน ${csg.name}`,
            currentMission: 'ลาดตระเวนทำลายเรือผิวน้ำและเรือดำน้ำข้าศึก',
            combatHistory: [`${world.year}-01-01: ปฏิบัติการคุ้มกันใต้น้ำแก่ ${csg.name}`]
          };
        }
        stateShipIds.push(ssnId);
      });

      // PR-301: Uniform data-driven commissioned ship baseline across all 60 states
      const nationalShipsSpec = [
        { id: `SHIP_${st.id}_FFG1`, name: `${st.shortName} Flagship Frigate #1`, hull: 'FFG-01', type: 'Guided Missile Frigate (เรือฟริเกตหลัก)', classId: 'FFG_Constellation', crew: 185, acCap: 2, ac: { MH60R_Seahawk: 1 } },
        { id: `SHIP_${st.id}_LHD1`, name: `${st.shortName} Amphibious Assault Ship #1`, hull: 'LHD-01', type: 'Amphibious Assault Ship (เรือยกพลขึ้นบกและบรรทุก ฮ.)', classId: 'LHD_Amphibious', crew: 650, acCap: 12, ac: { MH60R_Seahawk: 6 } },
        { id: `SHIP_${st.id}_AOE1`, name: `${st.shortName} Fast Supply Oiler #1`, hull: 'AOE-01', type: 'Fast Combat Support Ship (เรือส่งกำลังบำรุงกองเรือ)', classId: 'AOE_SupplyOiler', crew: 160, acCap: 1, ac: { MH60R_Seahawk: 1 } }
      ];

      nationalShipsSpec.forEach((sp) => {
        if (!world.ships[sp.id]) {
          world.ships[sp.id] = {
            id: sp.id,
            name: sp.name,
            hullNumber: sp.hull,
            type: sp.type,
            classId: sp.classId,
            className: EQUIPMENT_CATALOG.ships[sp.classId]?.name || sp.classId,
            stateId: st.id,
            fleetName: `${st.shortName} National Naval Fleet`,
            taskForceId: stateCarriers[0] ? stateCarriers[0].id : null,
            commanderId: st.positions.SUPREME_COMMANDER || st.positions.DEFENSE_MINISTER,
            crew: sp.crew,
            aircraftCapacity: sp.acCap,
            embarkedAircraft: sp.ac,
            weapons: ['8-Cell MK41 VLS (ESSM)', 'Harpoon / RGM-84 Anti-Ship Missiles × 8', '76mm OTO Melara Super Rapid Gun'],
            sensors: ['Sea Giraffe 4A AESA 3D Radar', 'Atlas Hull-Mounted & Towed Sonar'],
            fuel: 2100,
            ammo: 1350,
            supplies: 1500,
            damage: 0,
            maintenance: 94,
            readiness: 95,
            locationText: `ฐานทัพเรือหลัก ${st.shortName}`,
            currentMission: 'คุ้มครองเส้นทางเดินเรือและอธิปไตยทางทะเล',
            combatHistory: [`${world.year}-01-01: ประจำการในกองเรือหลักของ ${st.name}`]
          };
        }
        if (!stateShipIds.includes(sp.id)) stateShipIds.push(sp.id);
      });

      // Populate Navy Entity (`navy:<stateId>`)
      const stateCamps = Object.values(world.camps).filter((c) => c.stateId === st.id);
      const stateCities = Object.values(world.cities).filter((c) => c.stateId === st.id);
      const navalPortCity = stateCities.find((c) => (c.specialty || '').includes('เรือ') || (c.name || '').includes('สัตหีบ') || (c.name || '').includes('Port') || (c.name || '').includes('Naval')) || stateCities[0];

      world.navies[st.id] = {
        id: st.id,
        name: `กองทัพเรือแห่ง ${st.name} (${st.shortName} Navy)`,
        stateId: st.id,
        commanderId: stateCarriers[0]?.commanderId || st.positions.SUPREME_COMMANDER,
        fleetName: `${st.shortName} Blue-Water & Coastal Fleet`,
        carrierGroupIds: stateCarriers.map((c) => c.id),
        shipIds: stateShipIds,
        navalBaseCityId: navalPortCity ? navalPortCity.id : null,
        summaryCounts: {
          carriers: stateCarriers.length,
          destroyers: stateCarriers.reduce((a, c) => a + (c.escorts?.DDG_ArleighBurke || 0) + (c.escorts?.DDG_Type055 || 0), 0) + 2,
          frigates: 4,
          submarines: stateCarriers.reduce((a, c) => a + (c.escorts?.SSN_Virginia || 0), 0) + ((st.gdpB || 0) >= 800 ? 2 : 1),
          amphibiousShips: 2,
          transportShips: 3,
          supplyShips: stateCarriers.length + 2
        },
        readiness: 93,
        maintenance: 91,
        fuel: 4800 + stateCarriers.length * 3000,
        ammo: 3900 + stateCarriers.length * 2500,
        currentMission: st.strategicResources?.blockadedBy ? `ปฏิบัติการทะลวงการปิดล้อมทางทะเลของ ${st.strategicResources.blockadedBy}` : 'ควบคุมเส้นทางเดินเรือยุทธศาสตร์และสนับสนุนกำลังทางทะเล'
      };

      // Populate Air Force Entity (`airforce:<stateId>`)
      const airbases = stateCamps.filter((c) => c.type === 'airbase');
      const allStateNodes = [...stateCamps, ...stateCities];
      let fighters = 0, attackAc = 0, bombers = 0, transportAc = 0, helicopters = 0, reconAc = 0, awacsAc = 0, tankers = 0;

      allStateNodes.forEach((n) => {
        const ac = n.equipment?.aircraft || {};
        fighters += (ac.F35A || 0) + (ac.J20_MightyDragon || 0) + (ac.Su57_Felon || 0);
        attackAc += (ac.FA18E_SuperHornet || 0) + (ac.Rafale_M || 0) + (ac.J15T_Flanker || 0) + (ac.F35C || 0) + (ac.J35_Gyrfalcon || 0);
        bombers += ac.B21_Raider || 0;
        helicopters += (ac.AH64E_Apache || 0) + (ac.MH60R_Seahawk || 0);
        reconAc += ac.RQ4_GlobalHawk || 0;
        awacsAc += ac.E2D_Hawkeye || 0;
        tankers += ac.KC46_Pegasus || 0;
        transportAc += n.equipment?.logistics?.C17_Globemaster || 0;
      });
      stateCarriers.forEach((csg) => {
        const ac = csg.embarkedAircraft || {};
        fighters += (ac.F35C || 0) + (ac.J35_Gyrfalcon || 0);
        attackAc += (ac.FA18E_SuperHornet || 0) + (ac.J15T_Flanker || 0) + (ac.Rafale_M || 0);
        awacsAc += ac.E2D_Hawkeye || 0;
        helicopters += ac.MH60R_Seahawk || 0;
      });

      world.airForces[st.id] = {
        id: st.id,
        name: `กองทัพอากาศแห่ง ${st.name} (${st.shortName} Air Force)`,
        stateId: st.id,
        commanderId: airbases[0]?.commanderId || st.positions.DEFENSE_MINISTER,
        airbaseIds: airbases.length > 0 ? airbases.map((a) => a.id) : stateCamps.map((c) => c.id),
        squadrons: [
          `ฝูงบินขับไล่ครองอากาศที่ 1 (${st.primaryFighter})`,
          `ฝูงบินโจมตีทางลึกและพหุภารกิจที่ 2 (${st.primaryCarrierFighter})`,
          `ฝูงบินลาดตระเวนแจ้งเตือนทางอากาศและเติมเชื้อเพลิง (AWACS & Tanker)`,
          `ฝูงบินเฮลิคอปเตอร์โจมตีและลำเลียงทางยุทธศาสตร์ (C-17 / AH-64E)`
        ],
        countsByRole: {
          fighters: Math.max(18, fighters),
          attackAircraft: Math.max(12, attackAc),
          bombers: bombers || (st.gdpB > 10000 ? 8 : 0),
          transport: Math.max(6, transportAc),
          helicopters: Math.max(16, helicopters),
          reconnaissance: Math.max(4, reconAc),
          aewc: Math.max(3, awacsAc),
          tankers: Math.max(3, tankers)
        },
        readiness: 92,
        maintenance: 90,
        currentMission: 'ครองอากาศ สกัดกั้นภัยคุกคาม และสนับสนุนทางอากาศโดยใกล้ชิด (CAS)'
      };
    });

    // 5. Ensure Active Wars have Campaigns, Battles & War Chronicles
    (world.wars || []).forEach((w) => {
      ensureWarCampaignsAndBattles(world, w);
    });
    } finally {
      world._inEnsureDeepV150 = false;
      world._forceGraphSync = false;
    }
  }

  // =========================================================================
  // COMBAT / WAR / CAMPAIGN / BATTLE ENGINE & WAR AI (Parts 15, 16, 17, 26, 27)
  // =========================================================================
  function ensureWarCampaignsAndBattles(world, war) {
    if (!war) return;
    ensureWarMultiFronts(world, war);
    if (world._v210 && typeof ensureCoalitionTheaterCommandsV210 === 'function' && (!war.attackerCoalitionCommand || !war.defenderCoalitionCommand)) {
      ensureCoalitionTheaterCommandsV210(world);
    }
    if (!war.battleIds) war.battleIds = [];
    if (!war.campaigns) {
      war.campaigns = [
        {
          id: `CMP_${war.id}_1`,
          name: `ยุทธการแนวรบหลัก ${war.attackerId}–${war.defenderId} (${world.year})`,
          objective: `เข้าตีฐานที่มั่นชายแดนและครองความได้เปรียบทางอากาศเหนือ ${war.defenderId}`,
          status: 'Active'
        }
      ];
    }
    if (!war.warChronicle) {
      const atkSt = world.states[war.attackerId];
      const defSt = world.states[war.defenderId];
      const atkArmy = world.armies[`ARMY_${war.attackerId}_1`];
      const defArmy = world.armies[`ARMY_${war.defenderId}_1`];
      war.warChronicle = [
        {
          day: 1,
          date: war.startDate || world.dateString,
          text: `${atkSt ? atkSt.name : war.attackerId} ระดมพล ${atkArmy ? atkArmy.name : 'กองทัพที่ 1'} เคลื่อนกำลังเข้าสู่แนวรบประจันหน้ากับ ${defSt ? defSt.name : war.defenderId} (${defArmy ? defArmy.name : 'กองทัพป้องกัน'})`
        }
      ];
    }
    if (!war.casualtiesTotal) {
      war.casualtiesTotal = {
        [war.attackerId]: { kia: 0, wounded: 0, missing: 0, captured: 0, tanksLost: 0, vehiclesLost: 0, aircraftLost: 0, shipsLost: 0 },
        [war.defenderId]: { kia: 0, wounded: 0, missing: 0, captured: 0, tanksLost: 0, vehiclesLost: 0, aircraftLost: 0, shipsLost: 0 }
      };
    }
    // If war has no battles yet, generate the opening battle immediately so War -> Battle link is always testable!
    if (war.battleIds.length === 0) {
      executeTacticalBattle(world, war, 0);
    }
  }

  function executeTacticalBattle(world, war, frontIndex = 0, rngInstance = null) {
    if (!war) return null;
    ensureDeepMilitaryGraphV150(world);
    const rng = rngInstance || new SeededRNG(world.seed + world.tick * 3571 + (war.battleIds?.length || 0) * 97);

    const stA = world.states[war.attackerId];
    const stB = world.states[war.defenderId];
    if (!stA || !stB) return null;

    const fronts = war.fronts || [];
    const front = fronts[frontIndex] || fronts[0] || { name: `สมรภูมิชายแดน ${stA.shortName}-${stB.shortName}`, terrain: 'plains', controlPct: 50 };

    const armyA = world.armies[`ARMY_${stA.id}_1`] || Object.values(world.armies).find((a) => a.stateId === stA.id);
    const armyB = world.armies[`ARMY_${stB.id}_1`] || Object.values(world.armies).find((a) => a.stateId === stB.id);
    const unitA = armyA && armyA.unitIds[0] ? world.militaryUnits[armyA.unitIds[0]] : null;
    const unitB = armyB && armyB.unitIds[0] ? world.militaryUnits[armyB.unitIds[0]] : null;
    const campA = Object.values(world.camps).find((c) => c.stateId === stA.id);
    const campB = Object.values(world.camps).find((c) => c.stateId === stB.id);
    const cityB = (typeof pickWarTargetCity === 'function' && pickWarTargetCity(world, war)) || Object.values(world.cities).find((c) => c.stateId === stB.id && !c.isCapital) || Object.values(world.cities).find((c) => c.stateId === stB.id);
    const csgA = Object.values(world.carriers).find((c) => c.stateId === stA.id);
    const csgB = Object.values(world.carriers).find((c) => c.stateId === stB.id);

    const cmdA = (armyA?.commanderId && world.npcs[armyA.commanderId]) || (stA.positions.SUPREME_COMMANDER && world.npcs[stA.positions.SUPREME_COMMANDER]);
    const cmdB = (armyB?.commanderId && world.npcs[armyB.commanderId]) || (stB.positions.SUPREME_COMMANDER && world.npcs[stB.positions.SUPREME_COMMANDER]);

    const potA = calculateStateCombatPotential(world, stA.id);
    const potB = calculateStateCombatPotential(world, stB.id);
    const atkCoalMult = war.attackerCoalitionCommand?.combatMultiplier || 1;
    const defCoalMult = war.defenderCoalitionCommand?.combatMultiplier || 1;
    const atkCoalBonus = war.attackerCoalitionCommand && (war.attackerCoalitionCommand.participatingStates?.length || 0) > 1
      ? Math.max(0, (war.attackerCoalitionCommand.totalCoalitionPower || potA.totalPower) - potA.totalPower) * 0.25
      : 0;
    const defCoalBonus = war.defenderCoalitionCommand && (war.defenderCoalitionCommand.participatingStates?.length || 0) > 1
      ? Math.max(0, (war.defenderCoalitionCommand.totalCoalitionPower || potB.totalPower) - potB.totalPower) * 0.25
      : 0;

    const durationHours = rng.int(8, 42);
    const airSortiesA = Math.max(6, Math.min(85, Math.round((potA.aircraft || 20) * 0.45)));
    const airSortiesB = Math.max(4, Math.min(75, Math.round((potB.aircraft || 18) * 0.40)));

    const effPowerA = (potA.totalPower + atkCoalBonus) * atkCoalMult;
    const effPowerB = (potB.totalPower + defCoalBonus) * defCoalMult;
    const forceRatio = (effPowerA + rng.int(-150, 200)) / Math.max(200, effPowerB);
    const attackerWon = forceRatio >= 1.03;
    const isBreakthrough = forceRatio >= 1.25;

    // Calculate realistic casualties & equipment losses (Part 16)
    const kiaA = rng.int(180, attackerWon ? 680 : 1450);
    const woundedA = Math.round(kiaA * 2.4);
    const missingA = rng.int(15, 95);
    const capturedA = attackerWon ? rng.int(5, 30) : rng.int(45, 190);

    const kiaB = rng.int(220, attackerWon ? 1680 : 740);
    const woundedB = Math.round(kiaB * 2.5);
    const missingB = rng.int(25, 140);
    const capturedB = attackerWon ? rng.int(65, 320) : rng.int(10, 45);

    const tanksDestroyedA = deductStateEquipment(world, stA.id, 'tanks', rng.int(4, attackerWon ? 18 : 34), campA);
    const vehiclesDestroyedA = deductStateEquipment(world, stA.id, 'apcs', rng.int(8, attackerWon ? 28 : 52), campA);
    const aircraftLostA = deductStateEquipment(world, stA.id, 'aircraft', rng.int(0, attackerWon ? 3 : 7), campA);
    const shipsDamagedA = csgB ? rng.int(0, 1) : 0;

    const tanksDestroyedB = deductStateEquipment(world, stB.id, 'tanks', rng.int(6, attackerWon ? 38 : 19), campB);
    const vehiclesDestroyedB = deductStateEquipment(world, stB.id, 'apcs', rng.int(12, attackerWon ? 64 : 30), campB);
    const aircraftLostB = deductStateEquipment(world, stB.id, 'aircraft', rng.int(1, attackerWon ? 8 : 4), campB);
    const shipsDamagedB = csgA ? rng.int(0, 2) : 0;

    const manpowerLossA = kiaA + capturedA + Math.round(missingA * 0.5);
    const manpowerLossB = kiaB + capturedB + Math.round(missingB * 0.5);
    if (campA) campA.troops = Math.max(0, finiteNum(campA.troops, 0) - manpowerLossA);
    if (campB) campB.troops = Math.max(0, finiteNum(campB.troops, 0) - manpowerLossB);
    if (unitA) {
      unitA.personnel = Math.max(0, finiteNum(unitA.personnel ?? unitA.troops, 0) - Math.round(manpowerLossA * 0.6));
      unitA.troops = unitA.personnel;
    }
    if (unitB) {
      unitB.personnel = Math.max(0, finiteNum(unitB.personnel ?? unitB.troops, 0) - Math.round(manpowerLossB * 0.6));
      unitB.troops = unitB.personnel;
    }

    const ammoConsumedA = rng.int(240, 620);
    const fuelConsumedA = rng.int(280, 690);
    const ammoConsumedB = rng.int(210, 540);
    const fuelConsumedB = rng.int(190, 480);

    // Deduct real ammo/fuel & apply fatigue/experience to armies and camps
    if (campA) {
      campA.supplies.ammo = Math.max(0, finiteNum(campA.supplies.ammo, 0) - ammoConsumedA);
      campA.supplies.fuel = Math.max(0, finiteNum(campA.supplies.fuel, 0) - fuelConsumedA);
    }
    if (campB) {
      campB.supplies.ammo = Math.max(0, finiteNum(campB.supplies.ammo, 0) - ammoConsumedB);
      campB.supplies.fuel = Math.max(0, finiteNum(campB.supplies.fuel, 0) - fuelConsumedB);
    }

    let territoryChange = 'แนวรบคงที่ (No Territorial Change)';
    let resultLabel = attackerWon
      ? isBreakthrough
        ? `ฝ่ายรุก (${stA.shortName}) เจาะทะลวงแนวป้องกันสำเร็จ (Breakthrough)`
        : `ฝ่ายรุก (${stA.shortName}) ได้เปรียบเชิงยุทธวิธี (Tactical Advance)`
      : `ฝ่ายป้องกัน (${stB.shortName}) ต้านทานสำเร็จและบีบให้ฝ่ายรุกถอยร่น (Defender Repulsed Attack)`;

    if (attackerWon && front) {
      front.controlPct = Math.min(96, (front.controlPct || 50) + (isBreakthrough ? 16 : 8));
      if (front.controlPct >= 78 && (world.tick - (war.lastCaptureTick || -99) >= 18) && (world.tick - (war.startTick === undefined ? world.tick : war.startTick) >= 24) && cityB && cityB.stateId === stB.id && (!cityB.isCapital || Object.values(world.cities).filter((c) => c.stateId === stB.id).length === 1 || front.controlPct >= 90)) {
        captureCity(world, cityB.id, stA.id, war, { via: 'battle' });
        front.controlPct = 58;
        territoryChange = `${stA.name} เข้ายึดครองเมือง ${cityB.name} จาก ${stB.name}!`;
      } else {
        territoryChange = `${stA.shortName} รุกคืบยึดพื้นที่แนวหน้าเพิ่มเป็น ${front.controlPct}%`;
      }
    } else if (front) {
      front.controlPct = Math.max(8, (front.controlPct || 50) - 7);
      territoryChange = `${stB.shortName} ตีโต้ยึดพื้นที่คืน (ฝ่ายรุกเหลือพื้นที่ ${front.controlPct}%)`;
    }

    const battleNum = (war.battleIds?.length || 0) + 1;
    const battleId = `BAT_${war.id}_${battleNum}_${world.tick}`;
    const locationName = cityB ? cityB.name : campB ? campB.name : front.name;

    const battle = {
      id: battleId,
      warId: war.id,
      warName: war.name,
      campaignName: war.campaigns?.[0]?.name || `Campaign ${war.name}`,
      name: `สมรภูมิที่ ${battleNum}: การรบที่ ${locationName.split(' ')[0]} (Battle of ${locationName.split(' ')[0]})`,
      date: world.dateString,
      tick: world.tick,
      durationHours,
      locationCityId: cityB ? cityB.id : null,
      locationCampId: campB ? campB.id : null,
      locationName,
      attackerStateId: stA.id,
      defenderStateId: stB.id,
      attackerCommanderId: cmdA ? cmdA.id : null,
      defenderCommanderId: cmdB ? cmdB.id : null,
      attackerArmyId: armyA ? armyA.id : null,
      defenderArmyId: armyB ? armyB.id : null,
      attackerUnitId: unitA ? unitA.id : null,
      defenderUnitId: unitB ? unitB.id : null,
      attackerCarrierId: csgA ? csgA.id : null,
      defenderCarrierId: csgB ? csgB.id : null,
      troopsCommitted: { attacker: Number(armyA?.troops) || 18000, defender: Number(armyB?.troops) || 16500 },
      equipmentCommitted: {
        attackerModel: stA.primaryTank,
        defenderModel: stB.primaryTank,
        attackerAirModel: stA.primaryFighter,
        defenderAirModel: stB.primaryFighter
      },
      airSupportSorties: { attacker: airSortiesA, defender: airSortiesB },
      navalSupportText: csgA ? `${csgA.name} สนับสนุนการยิงและส่งฝูงบินโจมตี` : 'หมู่เรือตรวจการณ์ชายฝั่งสนับสนุน',
      reinforcementText: campA ? `${campA.name} ส่งกำลังหนุนและขบวนเสบียงเพิ่มเติม` : 'ส่งกำลังบำรุงตามสายหลัก',
      casualties: {
        attacker: { kia: kiaA, wounded: woundedA, missing: missingA, captured: capturedA },
        defender: { kia: kiaB, wounded: woundedB, missing: missingB, captured: capturedB }
      },
      equipmentLosses: {
        attacker: { tanksDestroyed: tanksDestroyedA, vehiclesDestroyed: vehiclesDestroyedA, aircraftLost: aircraftLostA, shipsDamaged: shipsDamagedA },
        defender: { tanksDestroyed: tanksDestroyedB, vehiclesDestroyed: vehiclesDestroyedB, aircraftLost: aircraftLostB, shipsDamaged: shipsDamagedB }
      },
      consumption: {
        attacker: { ammo: ammoConsumedA, fuel: fuelConsumedA },
        defender: { ammo: ammoConsumedB, fuel: fuelConsumedB }
      },
      result: resultLabel,
      retreatOrAdvance: attackerWon ? `${armyA ? armyA.name : stA.shortName} รุกคืบไปข้างหน้า • ${armyB ? armyB.name : stB.shortName} ถอนกำลังตั้งรับแนวที่ 2` : `${armyB ? armyB.name : stB.shortName} รักษาที่มั่นได้ • ${armyA ? armyA.name : stA.shortName} ชะลอการรุกเพื่อจัดระเบียบหน่วยใหม่`,
      territoryChange
    };

    world.battles[battleId] = battle;
    war.battleIds.unshift(battleId);
    if (war.battleIds.length > 60) {
      const oldBatId = war.battleIds.pop();
      war.archivedBattlesCount = (war.archivedBattlesCount || 0) + 1;
      if (oldBatId && world.battles[oldBatId]) delete world.battles[oldBatId];
    }
    if (war.warChronicle && war.warChronicle.length > 60) {
      war.warChronicle.length = 60;
    }
    const allBatKeys = Object.keys(world.battles);
    if (allBatKeys.length > 220) {
      delete world.battles[allBatKeys[0]];
    }

    // Accumulate war totals
    if (war.casualtiesTotal) {
      const totA = war.casualtiesTotal[stA.id] || (war.casualtiesTotal[stA.id] = { kia: 0, wounded: 0, missing: 0, captured: 0, tanksLost: 0, vehiclesLost: 0, aircraftLost: 0, shipsLost: 0 });
      const totB = war.casualtiesTotal[stB.id] || (war.casualtiesTotal[stB.id] = { kia: 0, wounded: 0, missing: 0, captured: 0, tanksLost: 0, vehiclesLost: 0, aircraftLost: 0, shipsLost: 0 });
      totA.kia += kiaA; totA.wounded += woundedA; totA.missing += missingA; totA.captured += capturedA;
      totA.tanksLost += tanksDestroyedA; totA.vehiclesLost += vehiclesDestroyedA; totA.aircraftLost += aircraftLostA;
      totB.kia += kiaB; totB.wounded += woundedB; totB.missing += missingB; totB.captured += capturedB;
      totB.tanksLost += tanksDestroyedB; totB.vehiclesLost += vehiclesDestroyedB; totB.aircraftLost += aircraftLostB;
    }

    // Build Rich Auto-Linked Narrative (Part 27)
    const narrative = `⚔️ [${battle.name}] ${armyA ? armyA.name : stA.name} นำโดย ${cmdA ? cmdA.name : 'ผบ.ฝ่ายรุก'} เปิดการโจมตี ${locationName} ของ ${stB.name} ซึ่งมี ${armyB ? armyB.name : 'กองทัพป้องกัน'} (${unitB ? unitB.name : 'กองพลหลัก'}) ภายใต้ ${cmdB ? cmdB.name : 'ผบ.ฝ่ายรับ'} ต้านทาน การรบดำเนินไป ${durationHours} ชั่วโมง (${csgA ? csgA.name + ' สนับสนุนทางอากาศ ' : ''}รวม ${airSortiesA} sorties, ${campA ? campA.name + ' ส่งกำลังเสริม' : ''}) — ฝ่าย ${stA.shortName} สูญเสีย KIA ${kiaA.toLocaleString()} นาย (บาดเจ็บ ${woundedA.toLocaleString()}, รถถังพัง ${tanksDestroyedA} คัน), ฝ่าย ${stB.shortName} สูญเสีย KIA ${kiaB.toLocaleString()} นาย (บาดเจ็บ ${woundedB.toLocaleString()}, รถถังพัง ${tanksDestroyedB} คัน) ผลลัพธ์: ${territoryChange}`;

    war.warChronicle.unshift({
      day: Math.max(1, world.tick),
      date: world.dateString,
      battleId: battle.id,
      text: narrative
    });

    addChronicle(world, 'BATTLE', narrative, stA.id, {
      warId: war.id,
      battleId: battle.id,
      cityId: cityB?.id,
      personId: cmdA?.id
    });

    return battle;
  }

  // Smart War AI evaluation (Part 26): Evaluates logistics, readiness, reserves, and launches battles
  function runSmartWarAI(world, rng) {
    if (!world.wars || world.wars.length === 0) return;
    world.wars.forEach((war) => {
      if (war.status !== 'War') return;
      ensureWarCampaignsAndBattles(world, war);

      const stA = world.states[war.attackerId];
      const stB = world.states[war.defenderId];
      if (!stA || !stB) return;

      const armyA = world.armies[`ARMY_${stA.id}_1`];
      const campA = Object.values(world.camps).find((c) => c.stateId === stA.id);

      // War AI Logistics & Fatigue Check before ordering offensive
      if (campA && (campA.supplies.ammo < 650 || campA.supplies.fuel < 650)) {
        stA.logisticsDirty = true;
        if (armyA) {
          armyA.deploymentStatus = 'Reorganizing & Awaiting Resupply (พักจัดระเบียบและรอเติมกระสุน/เชื้อเพลิง)';
          armyA.currentMission = `ชะลอการรุกชั่วคราวเพื่อรอขบวนเสบียงจากส่วนหลัง`;
        }
        return;
      }

      if (armyA) {
        armyA.deploymentStatus = 'Engaged in Offensive Operation (กำลังรุกในสมรภูมิ)';
      }
      executeTacticalBattle(world, war, rng.int(0, Math.max(0, (war.fronts?.length || 1) - 1)), rng);
    });
  }

  // =========================================================================
  // TRACKING CENTER FILTERED CHRONICLE HELPER (Part 19)
  // =========================================================================
  function isEntityTracked(world, uri) {
    if (!world || !uri) return false;
    ensureDeepMilitaryGraphV150(world);
    return world.trackedEntities.includes(uri);
  }

  function toggleTrackEntityUri(world, uri) {
    ensureDeepMilitaryGraphV150(world);
    const idx = world.trackedEntities.indexOf(uri);
    if (idx >= 0) {
      world.trackedEntities.splice(idx, 1);
      return { tracked: false, uri };
    } else {
      world.trackedEntities.unshift(uri);
      return { tracked: true, uri };
    }
  }

  function getTrackedChronicleEvents(world) {
    ensureDeepMilitaryGraphV150(world);
    const tracked = world.trackedEntities || [];
    if (tracked.length === 0) return [];

    // Build match keywords/IDs from tracked entities
    const matchKeywords = [];
    const trackedStateIds = new Set();

    tracked.forEach((uri) => {
      const res = resolveEntity(world, uri);
      if (!res || !res.data) return;
      if (res.type === 'state') {
        trackedStateIds.add(res.id);
        matchKeywords.push(res.data.name, res.data.name.split(' (')[0], res.data.shortName);
      } else if (res.type === 'city' || res.type === 'camp' || res.type === 'carrier' || res.type === 'army' || res.type === 'unit' || res.type === 'ship' || res.type === 'company' || res.type === 'war' || res.type === 'battle') {
        if (res.data.name) {
          matchKeywords.push(res.data.name, res.data.name.split(' (')[0]);
        }
      } else if (res.type === 'person') {
        if (res.data.name) matchKeywords.push(res.data.name);
      }
    });

    const cleanKeywords = matchKeywords.filter((k) => k && k.length >= 3);
    return (world.chronicle || []).filter((ev) => {
      if (ev.stateId && trackedStateIds.has(ev.stateId)) return true;
      if (ev.warId && tracked.includes(`war:${ev.warId}`)) return true;
      if (ev.battleId && tracked.includes(`battle:${ev.battleId}`)) return true;
      if (ev.personId && tracked.includes(`person:${ev.personId}`)) return true;
      if (ev.cityId && tracked.includes(`city:${ev.cityId}`)) return true;
      return cleanKeywords.some((kw) => ev.text && ev.text.includes(kw));
    });
  }

  // Upgrade resolveEntity, getEntityBreadcrumbs & searchAllEntities for v1.5.0
  // [PR-401] Collapsed into unified pipeline/registry (resolveEntity V1.4)


  // [PR-401] Collapsed into unified pipeline/registry (getEntityBreadcrumbs V1.4)


  // [PR-401] Collapsed into unified pipeline/registry (searchAllEntities V1.4)


  // Hook into setDiplomaticStatus and stepDay so Wars automatically generate Campaigns & Battles
  const _origSetDiplomaticStatusV140 = setDiplomaticStatus;
  setDiplomaticStatus = function (world, stateAId, stateBId, newStatus) {
    const res = _origSetDiplomaticStatusV140(world, stateAId, stateBId, newStatus);
    if (newStatus === 'War' && !(res && res.blocked)) {
      const war = (world.wars || []).find(
        (w) => (w.attackerId === stateAId && w.defenderId === stateBId) || (w.attackerId === stateBId && w.defenderId === stateAId)
      );
      if (war) ensureWarCampaignsAndBattles(world, war);
    }
    return res;
  };

  // [PR-401] Collapsed into unified pipeline/registry (stepDay V1.4)


  const _origCreateInitialWorldV140 = createInitialWorld;
  createInitialWorld = function (seed = 202611717) {
    const world = _origCreateInitialWorldV140(seed);
    world.version = VERSION;
    ensureDeepMilitaryGraphV150(world);
    return world;
  };


  // =========================================================================
  // PATCH 1.6.0 — WORLD SYSTEMS: CITY OCCUPATION & ASSIMILATION, WAR RESOLUTION,
  // GOVERNMENTS-IN-EXILE, REBELLION REBALANCE, AUTONOMOUS AI SANDBOX, R&D,
  // FIELD ARMIES, NARRATIVE CHRONICLE (ยุค / สรุปประจำปี / ภัยพิบัติ / สนธิสัญญา)
  // =========================================================================
  const GRACE_TICKS_REBELLION = 1500;
  const ECON_FLOW_SCALE = 0.05; // ปรับสัดส่วนค่าปฏิกรรม/บรรณาการให้สมดุลกับเศรษฐกิจในเกม (spec 8% / 15% ของ GDP)
  const TRUCE_LOCK_TICKS = 360;
  const REPARATION_TICKS = 720;
  const TECH_BRANCH_KEYS = ['general', 'aerospace', 'landSystems', 'navalEngineering', 'electronics', 'radarSensors', 'missiles', 'engines', 'materials', 'softwareAvionics', 'roboticsUav', 'communications', 'manufacturing'];
  const TECH_BRANCH_TH = {
    general: 'วิทยาการทั่วไป', aerospace: 'การบินและอวกาศ', landSystems: 'ระบบภาคพื้นดิน', navalEngineering: 'วิศวกรรมกองทัพเรือ',
    electronics: 'อิเล็กทรอนิกส์', radarSensors: 'เรดาร์และเซนเซอร์', missiles: 'ขีปนาวุธ', engines: 'เครื่องยนต์',
    materials: 'วัสดุศาสตร์', softwareAvionics: 'ซอฟต์แวร์และอวิโอนิกส์', roboticsUav: 'หุ่นยนต์และโดรน', communications: 'การสื่อสาร', manufacturing: 'การผลิตอุตสาหกรรม'
  };
  const OCCUPATION_POLICIES = ['CONCILIATION', 'BALANCED', 'MARTIAL_LAW'];
  const OCCUPATION_POLICY_TH = { CONCILIATION: 'ทุ่มงบหลอมรวมและเยียวยา', BALANCED: 'ปกครองปกติ', MARTIAL_LAW: 'กฎอัยการศึก/ปราบปรามเด็ดขาด' };

  function shortNameTh(st) {
    if (!st) return 'ไม่ทราบรัฐ';
    return String(st.name || st.id).split(' (')[0];
  }
  const CITY_STOPWORDS = new Set(['Hub', 'Naval', 'Industrial', 'Core', 'Port', 'Base', 'Metropolis', 'Maritime', 'Bastion', 'Command', 'Heartland', 'Logistics', 'Aerospace', 'Semiconductor', 'Fleet', 'Shipyard', 'Gate', 'Watch', 'Arsenal', 'Pacific', 'Urals', 'Mountain', 'Eastern', 'Northern', 'Southern', 'Forward', 'Amazon', 'Aegean', 'Med', 'Canal', 'Defense', 'Trade', 'Tech', 'Central', 'Guard', 'Aero', 'Auto', '&', 'Gulf', 'Red', 'Sea', 'Arabian', 'Corridor', 'Missile', 'Submarine', 'Strategic', 'Southern']);
  function cityNameTh(c) {
    if (!c) return 'เมืองไม่ทราบชื่อ';
    const raw = String(c.name || c.id);
    const paren = raw.match(/\(([^)]+)\)\s*$/);
    const head = raw.split(' / ')[0].replace(/\s*\([^)]*\)\s*$/, '').trim();
    if (/[ก-๙]/.test(head)) return head.split(' ')[0].length > 1 ? head.split(' ')[0] : head;
    if (paren && /[ก-๙]/.test(paren[1])) return paren[1];
    const words = head.split(' ');
    const keep = [];
    for (let i = 0; i < words.length; i++) {
      if (i > 0 && CITY_STOPWORDS.has(words[i])) break;
      keep.push(words[i]);
    }
    return keep.join(' ') || head;
  }
  function isSovereign(st) {
    return !!st && !st.isExiled;
  }
  function stateCities(world, stateId) {
    const st = world.states && world.states[stateId];
    if (st && Array.isArray(st.cities) && st.cities.length > 0) {
      const res = [];
      for (let i = 0; i < st.cities.length; i++) {
        const c = world.cities[st.cities[i]];
        if (c && c.stateId === stateId) res.push(c);
      }
      if (res.length > 0) return res;
    }
    return Object.values(world.cities).filter((c) => c.stateId === stateId);
  }
  function relOf(world, a, b) {
    const sa = world.states[a];
    return (sa && sa.relations && sa.relations[b]) || { status: 'Peace', score: 55 };
  }
  function clamp(v, lo, hi) {
    return Math.max(lo, Math.min(hi, v));
  }
  function rnd1(v) {
    return Math.round((+v) * 10) / 10;
  }
  function hashStr(s) {
    let h = 7;
    for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
    return h;
  }

  // PR-302: Deterministic domain RNG & canonical-sorted Fisher-Yates shuffle (zero insertion-order bias)
  function deriveDomainRng(worldSeed, tick, domainTag) {
    const s = ((Number(worldSeed) || 2026) ^ Math.imul((Number(tick) || 0) + 1, 2654435761) ^ hashStr(String(domainTag || 'default'))) >>> 0;
    return new SeededRNG(s || 1);
  }

  function getShuffledIds(mapOrKeys, worldSeed, tick, domainTag) {
    if (!mapOrKeys) return [];
    const keys = Array.isArray(mapOrKeys)
      ? mapOrKeys.slice()
      : Object.keys(mapOrKeys);
    keys.sort(); // Canonical lexicographic order so insertion order never affects shuffle outcome
    const rng = deriveDomainRng(worldSeed, tick, domainTag);
    for (let i = keys.length - 1; i > 0; i--) {
      const j = rng.int(0, i);
      const tmp = keys[i];
      keys[i] = keys[j];
      keys[j] = tmp;
    }
    return keys;
  }

  function isMajorArmsExporter(st) {
    if (!st || st.isExiled) return false;
    if ((st.defenseIndustry || 0) >= 75) return true;
    if ((st.techLevel || 0) >= 80 && (st.gdpB || 0) >= 400) return true;
    if (typeof ARMS_EXPORT_PACKAGES !== 'undefined' && ARMS_EXPORT_PACKAGES[st.id]) return true;
    return false;
  }

  function buildDynamicArmsPackage(seller) {
    if (!seller) return null;
    if (ARMS_EXPORT_PACKAGES[seller.id]) return ARMS_EXPORT_PACKAGES[seller.id];
    const tech = clamp(finiteNum(seller.techLevel, 75), 40, 100);
    const costB = clamp(Math.round(24 + (tech - 50) * 0.45), 26, 46);
    const fighterKey = (seller.militaryDoctrine && seller.militaryDoctrine.primaryFighter) || 'F35A';
    const tankKey = (seller.militaryDoctrine && seller.militaryDoctrine.primaryTank) || 'Leopard2A7';
    const samKey = (seller.militaryDoctrine && seller.militaryDoctrine.primarySAM) || 'Patriot_PAC3';
    return {
      sellerId: seller.id,
      name: `แพ็กเกจอาวุธยุทโธปกรณ์ส่งออกแห่ง ${shortNameTh(seller)}`,
      costB,
      equipment: {
        aircraft: { [fighterKey]: 12 },
        tanks: { [tankKey]: 32 },
        airDefense: { [samKey]: 8 },
        artillery: { CAESAR_155: 14 }
      }
    };
  }
  function isHawkishState(st) {
    if (!st) return false;
    if (['Militarist', 'Aggressive', 'Expansionist'].includes(st.policy)) return true;
    if (/Junta|Military Council/i.test(st.governmentType || '')) return true;
    const f = st.parliament && st.parliament.dominantFaction;
    return !!f && /Security Hawk/i.test(f) && st.policy !== 'Peace-oriented' && st.policy !== 'Diplomatic' && st.policy !== 'Defensive';
  }
  function ensureTrackers(world) {
    if (!world.exileGovernments) world.exileGovernments = {};
    if (!world.reparations) world.reparations = [];
    if (!world.fieldArmies) world.fieldArmies = {};
    if (!world.pendingRiots) world.pendingRiots = {};
    if (!world.yearStats) world.yearStats = { citiesChanged: 0, warsStarted: 0, warsEnded: 0, coups: 0, exiles: 0, disasters: 0, riots: 0 };
    if (!world.eventLog160) world.eventLog160 = [];
    if (world.aiSandbox === undefined) world.aiSandbox = true;
    if (world.playerStateId === undefined) world.playerStateId = null;
    if (!world.eraName) world.eraName = 'ยุคสันติภาพเปราะบาง';
    if (!world.digests) world.digests = [];
    if (!world.startedTick160 && world.startedTick160 !== 0) world.startedTick160 = world.tick || 0;
  }

  function ensureCityOccupationFields(world, city) {
    if (!city) return;
    if (!city.originalOwnerId) city.originalOwnerId = city.stateId;
    if (!city.geoGroupId) city.geoGroupId = city.originalOwnerId || city.stateId;
    city.cityId = city.id;
    city.currentOwnerId = city.stateId;
    if (city.isOccupied === undefined) city.isOccupied = city.stateId !== city.originalOwnerId;
    if (city.assimilation === undefined) city.assimilation = city.isOccupied ? 10 : 100;
    if (city.unrest === undefined) {
      const st = world.states[city.stateId];
      city.unrest = st ? rnd1(clamp((100 - st.stability) * 0.5 + (100 - st.approval) * 0.2, 2, 40)) : 10;
    }
    if (city.resentment === undefined) city.resentment = city.isOccupied ? 20 : 0;
    if (!city.occupationPolicy) city.occupationPolicy = 'BALANCED';
    if (city.garrisonStrength === undefined) city.garrisonStrength = Math.round((city.troops || 4000) * 0.6);
    if (city.insurgentCells === undefined) city.insurgentCells = 0;
    if (city.sustainedUnrestTicks === undefined) city.sustainedUnrestTicks = 0;
    if (city.riotCooldownUntil === undefined) city.riotCooldownUntil = 0;
  }

  function syncCityIndex(world) {
    const byState = {};
    Object.values(world.states).forEach((st) => {
      byState[st.id] = { cities: [], occupied: [], lost: [] };
    });
    Object.values(world.cities).forEach((c) => {
      ensureCityOccupationFields(world, c);
      c.currentOwnerId = c.stateId;
      c.isOccupied = c.stateId !== c.originalOwnerId;
      if (byState[c.stateId]) {
        byState[c.stateId].cities.push(c.id);
        if (c.isOccupied) byState[c.stateId].occupied.push(c.id);
      }
      if (c.isOccupied && byState[c.originalOwnerId]) byState[c.originalOwnerId].lost.push(c.id);
    });
    Object.values(world.states).forEach((st) => {
      st.cities = byState[st.id].cities;
      if (st.initialCityCount === undefined && st.cities.length > 0) st.initialCityCount = st.cities.length;
      st.occupiedCities = byState[st.id].occupied;
      st.lostCities = byState[st.id].lost;
    });
  }

  function ensureStateWorldSystems(world, st) {
    if (!st) return;
    if (st.researchPoints === undefined) st.researchPoints = 0;
    if (st.warExhaustion === undefined) st.warExhaustion = 0;
    if (st.vassalOf === undefined) st.vassalOf = null;
    if (!st.sanctionedBy) st.sanctionedBy = [];
    if (!st.truceUntil) st.truceUntil = {};
    if (st.isExiled === undefined) st.isExiled = false;
    if (!st.industrialProfile) {
      st.industrialProfile = { rndBudgetB: rnd1(Math.max(1.5, st.gdpB * 0.012)), domesticModelsCreated: [], lastSurgeTick: -999, surgeCount: 0 };
    }
    if (!st.techBranches) {
      const res = st.strategicResources || {};
      const base = clamp(26 + (st.educationIndex || 70) * 0.22 + (res.semiconductors || 55) * 0.22 + Math.log10(Math.max(10, st.gdpB)) * 5.5, 28, 86);
      const bonus = {
        US: { aerospace: 8, electronics: 6, softwareAvionics: 8, navalEngineering: 6 }, CN: { manufacturing: 9, roboticsUav: 6, missiles: 5, navalEngineering: 4 },
        RU: { missiles: 9, engines: 7, aerospace: 4 }, EU: { engines: 6, radarSensors: 5, landSystems: 6 }, JP: { electronics: 9, roboticsUav: 8, materials: 7 },
        KR: { electronics: 8, manufacturing: 6, landSystems: 6 }, IN: { softwareAvionics: 7, missiles: 4 }, TR: { roboticsUav: 9, landSystems: 4 },
        GB: { radarSensors: 7, engines: 7 }, SG: { electronics: 8, communications: 7 }, TH: { manufacturing: 3, communications: 3 }
      }[st.id] || {};
      st.techBranches = {};
      TECH_BRANCH_KEYS.forEach((k) => {
        const jitter = (hashStr(st.id + k) % 9) - 4;
        st.techBranches[k] = clamp(Math.round(base + jitter + (bonus[k] || 0)), 20, 96);
      });
    }
    if (st.lastArmsDealTick === undefined) st.lastArmsDealTick = (st.strategicResources && st.strategicResources.lastArmsDealTick) || -30;
  }

  function ensureWorldSystemsV160(world) {
    ensureTrackers(world);
    Object.values(world.states).forEach((st) => ensureStateWorldSystems(world, st));
    Object.values(world.cities).forEach((c) => ensureCityOccupationFields(world, c));
    syncCityIndex(world);
    return world;
  }

  function logEvent(world, category, text, stateId, refs) {
    addChronicle(world, category, text, stateId || null, refs || {});
  }

  // -------------------------------------------------------------------------
  // CITY CAPTURE / LIBERATION
  // -------------------------------------------------------------------------
  function pickWarTargetCity(world, war) {
    if (!war) return null;
    const def = stateCities(world, war.defenderId);
    if (def.length === 0) return null;
    const fa = Object.values(world.fieldArmies || {}).find((f) => f.warId === war.id && f.stateId === war.attackerId);
    const stA = world.states[war.attackerId];
    const ox = fa ? fa.x : stA && stA.mapCenter ? stA.mapCenter.x : 500;
    const oy = fa ? fa.y : stA && stA.mapCenter ? stA.mapCenter.y : 260;
    const nonCap = def.filter((c) => !c.isCapital);
    const pool = nonCap.length > 0 ? nonCap : def;
    return pool.slice().sort((a, b) => Math.hypot(a.x - ox, a.y - oy) - Math.hypot(b.x - ox, b.y - oy))[0];
  }

  function relocateCapital(world, st) {
    if (!st) return;
    const mine = stateCities(world, st.id);
    if (mine.length === 0) return;
    if (mine.some((c) => c.isCapital)) return;
    const best = mine.slice().sort((a, b) => (b.popM || 0) + (b.economy || 0) * 0.1 - ((a.popM || 0) + (a.economy || 0) * 0.1))[0];
    best.isCapital = true;
    st.mapCenter = { x: best.x, y: best.y };
    logEvent(world, 'STATE', `🏛️ ${shortNameTh(st)} ย้ายเมืองหลวงฉุกเฉินไปยัง ${cityNameTh(best)} หลังเสียราชธานีเดิม`, st.id, { cityId: best.id });
  }

  function captureCity(world, cityId, conquerorId, war, opts) {
    opts = opts || {};
    ensureTrackers(world);
    const city = world.cities[cityId];
    const conq = world.states[conquerorId];
    if (!city || !conq) return { ok: false, reason: 'ไม่พบเมืองหรือรัฐผู้ยึด' };
    ensureCityOccupationFields(world, city);
    const prevId = city.stateId;
    if (prevId === conquerorId) return { ok: false, reason: 'เมืองนี้เป็นของรัฐนั้นอยู่แล้ว' };
    const prev = world.states[prevId];
    const wasCapital = !!city.isCapital;
    const rng = new SeededRNG(world.seed + world.tick * 31 + hashStr(cityId));

    // gdp / loot transfer
    const liberating = city.originalOwnerId === conquerorId;
    if (prev) {
      const total = Math.max(1, stateCities(world, prevId).length);
      const share = 1 / total;
      const moved = rnd1(prev.gdpB * share * 0.7);
      prev.gdpB = rnd1(Math.max(5, prev.gdpB - moved));
      if (liberating && city.occupiedPotentialGdpB > 0) {
        const recovered = Math.min(city.occupiedPotentialGdpB, rnd1(moved * 0.85));
        conq.gdpB = rnd1(conq.gdpB + recovered);
        city.occupiedPotentialGdpB = 0;
      } else {
        const gain = rnd1(moved * 0.5);
        conq.gdpB = rnd1(conq.gdpB + gain);
        city.occupiedPotentialGdpB = gain;
      }
      const loot = rnd1(prev.treasuryB * 0.04);
      prev.treasuryB = rnd1(prev.treasuryB - loot);
      conq.treasuryB = rnd1(conq.treasuryB + loot);
      prev.stability = rnd1(Math.max(5, prev.stability - (wasCapital ? 12 : 4)));
      prev.approval = rnd1(Math.max(5, prev.approval - (wasCapital ? 9 : 3)));
      prev.warExhaustion = rnd1(clamp((prev.warExhaustion || 0) + (wasCapital ? 12 : 6), 0, 100));
      prev.logisticsDirty = true;
      prev.frontlineDirty = true;
    }
    if (city.governorId && world.npcs[city.governorId]) {
      const g = world.npcs[city.governorId];
      g.humanThought = `เมือง ${cityNameTh(city)} ตกเป็นของ ${shortNameTh(conq)}`;
      city.governorId = null;
    }

    city.stateId = conquerorId;
    city.currentOwnerId = conquerorId;
    city.isFrontline = false;
    city.threatLevel = 30;
    city.isCapital = false;
    if (liberating) {
      city.isOccupied = false;
      city.assimilation = 100;
      city.unrest = 18;
      city.resentment = 0;
      city.insurgentCells = 0;
      city.occupationPolicy = 'BALANCED';
    } else {
      city.isOccupied = true;
      city.assimilation = 10;
      city.unrest = opts.totalConquest ? 70 : 45;
      city.resentment = opts.totalConquest ? 40 : 20;
      const conqHead0 = conq && conq.positions && conq.positions.HEAD_OF_STATE ? world.npcs[conq.positions.HEAD_OF_STATE] : null;
      const conqHasNoCrackdown = Boolean(conqHead0 && conqHead0.mind && Array.isArray(conqHead0.mind.redLines) && conqHead0.mind.redLines.includes('NEVER_ORDER_MASS_CRACKDOWN'));
      city.occupationPolicy = (!conqHasNoCrackdown && isHawkishState(conq) && conq.policy !== 'Defensive' && opts.totalConquest) ? 'MARTIAL_LAW' : 'BALANCED';
      city.garrisonStrength = Math.round((4000 + rng.int(0, 7000)) * (1 + (city.popM || 5) / 60));
      city.insurgentCells = 0;
      city.sustainedUnrestTicks = 0;
      city.riotCooldownUntil = world.tick + 30;
      city.occupiedSinceTick = world.tick;
      city.economy = Math.max(30, Math.round((city.economy || 80) * 0.88));
      city.infrastructure = Math.max(30, Math.round((city.infrastructure || 80) * 0.9));
    }
    world.yearStats.citiesChanged++;
    if (war) {
      war.lastCaptureTick = world.tick;
      if (!war.citiesCaptured) war.citiesCaptured = {};
      war.citiesCaptured[conquerorId] = (war.citiesCaptured[conquerorId] || 0) + 1;
    }

    const origSt = world.states[city.originalOwnerId];
    const verb = liberating ? `🎌 [ปลดปล่อยเมือง] ${shortNameTh(conq)} ปลดปล่อย ${cityNameTh(city)} กลับสู่อ้อมอก`
      : wasCapital ? `🏴 [ราชธานีแตก] ${shortNameTh(conq)} ยึดเมืองหลวง ${cityNameTh(city)} ของ ${shortNameTh(prev)}`
      : `🏴 [ยึดครองเมือง] ${shortNameTh(conq)} ยึด ${cityNameTh(city)} จาก ${shortNameTh(prev)}`;
    const tail = liberating ? '' : ` ประชาชนชาว${shortNameTh(origSt)}ยังไม่ยอมรับการปกครอง ความกลมกลืน ${city.assimilation}% ความไม่สงบ ${city.unrest}%`;
    logEvent(world, 'OCCUPATION', `${verb}!${tail}`, conquerorId, { cityId: city.id, warId: war ? war.id : null });

    // Wave 2: Record city conquest/loss memories on leaders & commanders (fixes war amnesia!)
    if (!liberating && prev && conq && typeof observeOutcomeV310 === 'function') {
      const prevNids = [prev.positions?.HEAD_OF_STATE, prev.positions?.SUPREME_COMMANDER].filter(Boolean);
      for (let pi = 0; pi < prevNids.length; pi++) {
        const pn = world.npcs[prevNids[pi]];
        if (pn && pn.alive) {
          observeOutcomeV310(world, pn, {
            actionId: 'defend_city',
            success: false,
            humiliation: wasCapital,
            memoryType: 'defeat',
            importance: wasCapital ? 92 : 76,
            actors: [conquerorId],
            valueTags: ['order', 'glory', 'autonomy'],
            relationDelta: { warmth: -24, trust: -25, grudge: wasCapital ? 42 : 26 },
            text: `สูญเสียเมือง${cityNameTh(city)}ให้แก่ ${shortNameTh(conq)}`
          });
        }
      }
      const conqNids = [conq.positions?.HEAD_OF_STATE, conq.positions?.SUPREME_COMMANDER].filter(Boolean);
      for (let ci = 0; ci < conqNids.length; ci++) {
        const cn = world.npcs[conqNids[ci]];
        if (cn && cn.alive) {
          observeOutcomeV310(world, cn, {
            actionId: 'capture_city',
            success: true,
            memoryType: 'victory',
            importance: wasCapital ? 88 : 66,
            actors: [prev.id],
            valueTags: ['glory', 'legacy'],
            text: `ยึดครองเมือง${cityNameTh(city)}จาก ${shortNameTh(prev)} ได้สำเร็จ`
          });
        }
      }
    }

    if (prev) relocateCapital(world, prev);
    syncCityIndex(world);

    // emergent (ST_) state falling to its parent / anyone: garbage collect
    if (prev && String(prev.id).startsWith('ST_')) {
      const remaining = stateCities(world, prev.id).length;
      if (remaining === 0 || (wasCapital && (conquerorId === prev.parentStateId || opts.absorbRebel))) {
        absorbRebelState(world, prev.id, conquerorId, 'พ่ายแพ้ต่อกองทัพ');
        return { ok: true, city, absorbed: true };
      }
    }
    if (prev && !String(prev.id).startsWith('ST_') && stateCities(world, prev.id).length === 0) {
      handleTotalConquest(world, prev, conq, war);
    }
    return { ok: true, city };
  }

  function liberateCity(world, cityId, reason) {
    const city = world.cities[cityId];
    if (!city) return { ok: false };
    ensureCityOccupationFields(world, city);
    const origId = city.originalOwnerId;
    const orig = world.states[origId];
    if (!orig || city.stateId === origId) return { ok: false, reason: 'ไม่มีเจ้าของเดิมให้คืนเมือง' };
    const wasExiled = !!orig.isExiled;
    const holder = world.states[city.stateId];
    const war = (world.wars || []).find((w) => (w.attackerId === origId && w.defenderId === city.stateId) || (w.defenderId === origId && w.attackerId === city.stateId));
    const res = captureCity(world, cityId, origId, war || null, { liberation: true });
    if (wasExiled) restoreExiledState(world, origId, cityId, reason || 'ลุกฮือปลดปล่อย');
    if (res.ok && holder) {
      logEvent(world, 'OCCUPATION', `🔔 ${reason || 'การปลดปล่อย'}: ${cityNameTh(city)} หลุดจากการยึดครองของ ${shortNameTh(holder)}`, origId, { cityId });
    }
    return res;
  }

  // -------------------------------------------------------------------------
  // OCCUPATION: assimilation / unrest / resentment / insurgency / riots
  // -------------------------------------------------------------------------
  function setOccupationPolicy(world, cityId, policy) {
    const c = world.cities[cityId];
    if (!c || !OCCUPATION_POLICIES.includes(policy)) return { ok: false, reason: 'นโยบายไม่ถูกต้อง' };
    ensureCityOccupationFields(world, c);
    c.occupationPolicy = policy;
    return { ok: true, policy };
  }

  function aiChooseOccupationPolicy(world, city, occ) {
    if (!occ) return 'BALANCED';
    const hawk = isHawkishState(occ);
    const rich = occ.treasuryB > 60 && occ.stability >= 55;
    const occHead = occ.positions?.HEAD_OF_STATE ? world.npcs[occ.positions.HEAD_OF_STATE] : null;
    if (occHead && occHead.alive && typeof evaluateOptionsV310 === 'function') {
      const occRng = new SeededRNG(((world.seed || 2026) + (world.tick || 1) * 73 + hashStr(city.id || 'C')) >>> 0);
      const opts = [
        {
          id: 'CONCILIATION',
          labelTh: `ใช้นโยบายเยียวยาและปรองดองในเมือง${cityNameTh(city)}`,
          baseScore: (rich && (city.resentment > 45 || city.assimilation < 70)) ? 68 : (rich ? 48 : 22),
          salience: rich ? 74 : 44,
          appeals: { order: 14, prosperity: rich ? 14 : -14, glory: -4, kin: 10, justice: 32, autonomy: 10, ideology: 8, legacy: 20 },
          tags: { risk: 18, force: 0, public: 1, years: 2, habitId: 'occ_conciliation' },
          identity: 'reformer',
          relievesDrives: { belonging: 24, purpose: 24 }
        },
        {
          id: 'BALANCED',
          labelTh: `ปกครองเมือง${cityNameTh(city)} แบบสมดุล`,
          baseScore: 54,
          salience: 70,
          appeals: { order: 22, prosperity: 16, glory: 4, kin: 6, justice: 12, autonomy: 4, ideology: 4, legacy: 8 },
          tags: { risk: 16, force: 18, public: 0, years: 1, habitId: 'occ_balanced' },
          isStatusQuo: true,
          relievesDrives: { security: 22 }
        },
        {
          id: 'MARTIAL_LAW',
          labelTh: `ประกาศกฎอัยการศึกคุมเข้มเมือง${cityNameTh(city)}`,
          baseScore: (city.unrest > 65 && (hawk || occ.treasuryB < 40)) ? 72 : (city.unrest > 55 ? 48 : 24),
          salience: city.unrest > 60 ? 78 : 42,
          appeals: { order: 34, prosperity: -16, glory: 14, kin: 4, justice: -34, autonomy: -16, ideology: 8, legacy: -14 },
          tags: { risk: 48, force: 82, impulse: 25, public: 1, years: 0, habitId: 'occ_martial' },
          violatesRedLines: ['NEVER_ORDER_MASS_CRACKDOWN'],
          betrayIdentity: 'reformer',
          identity: 'soldier',
          relievesDrives: { security: 38, power: 28 }
        }
      ];
      const res = evaluateOptionsV310(world, occHead, 'occupation', opts, occRng, { noWait: true, inLossFrame: city.unrest >= 70 });
      if (res && OCCUPATION_POLICIES.includes(res.actionId)) {
        if (res.actionId === 'CONCILIATION' && occ.treasuryB < 8) return 'BALANCED';
        return res.actionId;
      }
    }
    if (city.resentment > 55 && rich) return 'CONCILIATION';
    if (city.unrest > 68 && (hawk || occ.treasuryB < 40) && city.resentment < 70) return 'MARTIAL_LAW';
    if (rich && city.assimilation < 70 && occ.policy !== 'Militarist') return 'CONCILIATION';
    if (city.unrest < 38 && city.occupationPolicy === 'MARTIAL_LAW') return 'BALANCED';
    return city.unrest < 45 ? 'BALANCED' : city.occupationPolicy || 'BALANCED';
  }

  function resolveCityRiot(world, cityId, choice) {
    const city = world.cities[cityId];
    if (!city) return { ok: false, reason: 'ไม่พบเมือง' };
    ensureCityOccupationFields(world, city);
    const occ = world.states[city.stateId];
    const orig = world.states[city.originalOwnerId];
    if (!occ) return { ok: false, reason: 'ไม่พบรัฐผู้ปกครอง' };
    const cname = cityNameTh(city);
    delete world.pendingRiots[cityId];
    if (choice === 'CRACKDOWN') {
      const killed = Math.min(city.insurgentCells, 2 + Math.floor(city.insurgentCells * 0.7));
      city.insurgentCells = Math.max(0, city.insurgentCells - killed);
      city.unrest = rnd1(Math.max(0, city.unrest - 35));
      city.resentment = rnd1(Math.min(100, city.resentment + 30));
      city.assimilation = rnd1(Math.max(0, city.assimilation - 15));
      occ.approval = rnd1(Math.max(5, occ.approval - 1.5));
      Object.values(world.states).forEach((o) => {
        if (!o || o.id === occ.id || o.isExiled) return;
        const r = o.relations && o.relations[occ.id];
        if (r && r.status !== 'War' && r.status !== 'Alliance') r.score = clamp(r.score - 2, 0, 100);
        const back = occ.relations && occ.relations[o.id];
        if (back && back.status !== 'War' && back.status !== 'Alliance') back.score = clamp(back.score - 1, 0, 100);
      });
      if (orig && occ.relations[orig.id] && occ.relations[orig.id].status !== 'War') {
        occ.relations[orig.id].score = clamp(occ.relations[orig.id].score - 6, 0, 100);
        orig.relations[occ.id].score = occ.relations[orig.id].score;
      }
      logEvent(world, 'OCCUPATION', `🪖 [ปราบจลาจลด้วยกำลัง] ${shortNameTh(occ)} ส่งทหารสลายการลุกฮือที่ ${cname} ปราบแกนนำได้ ${killed} เซลล์ แต่ความโกรธแค้นพุ่งเป็น ${city.resentment}% และนานาชาติประณามการใช้ความรุนแรง`, occ.id, { cityId });
      return { ok: true, choice };
    }
    const cost = rnd1(1 + Math.min(2, (city.popM || 5) * 0.04));
    if (occ.treasuryB < cost) return resolveCityRiot(world, cityId, 'CRACKDOWN');
    occ.treasuryB = rnd1(occ.treasuryB - cost);
    city.unrest = rnd1(Math.max(0, city.unrest - 25));
    city.assimilation = rnd1(Math.min(100, city.assimilation + 8));
    logEvent(world, 'OCCUPATION', `🤝 [เจรจาและอัดฉีดงบ] ${shortNameTh(occ)} ส่งตัวแทนเจรจากับผู้นำท้องถิ่นที่ ${cname} พร้อมงบช่วยเหลือ $${cost}B ความไม่สงบลดลงเหลือ ${city.unrest}%`, occ.id, { cityId });
    return { ok: true, choice: 'NEGOTIATE', cost };
  }

  function triggerCityRiot(world, city, rng) {
    const occ = world.states[city.stateId];
    const orig = world.states[city.originalOwnerId];
    if (!occ) return;
    city.riotCooldownUntil = world.tick + 130;
    world.yearStats.riots++;
    city.economy = Math.max(20, (city.economy || 80) - 3);
    city.infrastructure = Math.max(20, (city.infrastructure || 80) - 3);
    occ.gdpB = rnd1(Math.max(5, occ.gdpB * 0.997));
    logEvent(world, 'OCCUPATION', `⚠️ เกิดเหตุจลาจลต่อต้านการยึดครองในเมือง ${cityNameTh(city)} ประชาชนชาว${shortNameTh(orig)}ลุกฮือต่อต้านการปกครองของ ${shortNameTh(occ)}!`, occ.id, { cityId: city.id });
    const isPlayerManual = !world.aiSandbox && occ.id === world.playerStateId;
    if (isPlayerManual) {
      world.pendingRiots[city.id] = { tick: world.tick, deadline: world.tick + 20 };
      return;
    }
    const hawk = isHawkishState(occ);
    let choice = city.occupationPolicy === 'MARTIAL_LAW' || (hawk && rng.chance(0.65)) || occ.treasuryB < 8 ? 'CRACKDOWN' : 'NEGOTIATE';
    const occHead = occ.positions?.HEAD_OF_STATE ? world.npcs[occ.positions.HEAD_OF_STATE] : null;
    if (occHead && occHead.alive && occ.treasuryB >= 4 && typeof evaluateOptionsV310 === 'function') {
      const riotRes = evaluateOptionsV310(world, occHead, 'occupation', [
        {
          id: 'CRACKDOWN',
          labelTh: `ส่งกำลังปราบจลาจลที่เมือง${cityNameTh(city)}`,
          baseScore: city.occupationPolicy === 'MARTIAL_LAW' ? 70 : (hawk ? 60 : 38),
          salience: 76,
          appeals: { order: 34, prosperity: -12, glory: 14, kin: 4, justice: -34, autonomy: -10, ideology: 8, legacy: -14 },
          tags: { risk: 50, force: 84, impulse: 30, public: 1, years: 0, habitId: 'riot_crackdown' },
          violatesRedLines: ['NEVER_ORDER_MASS_CRACKDOWN'],
          betrayIdentity: 'reformer',
          identity: 'soldier',
          relievesDrives: { security: 42, power: 28 }
        },
        {
          id: 'NEGOTIATE',
          labelTh: `เจรจาและอัดฉีดงบสงบศึกที่เมือง${cityNameTh(city)}`,
          baseScore: occ.treasuryB > 30 ? 60 : 40,
          salience: 72,
          appeals: { order: 16, prosperity: -6, glory: -8, kin: 10, justice: 30, autonomy: 8, ideology: 6, legacy: 16 },
          tags: { risk: 20, force: 0, public: 1, years: 1, habitId: 'riot_negotiate' },
          identity: 'diplomat',
          relievesDrives: { security: 24, purpose: 24 }
        }
      ], rng, { noWait: true, inLossFrame: true });
      if (riotRes && (riotRes.actionId === 'CRACKDOWN' || riotRes.actionId === 'NEGOTIATE')) {
        choice = riotRes.actionId;
      }
    }
    resolveCityRiot(world, city.id, choice);
  }

  function runOccupationTick(world, rng) {
    const hasAnyOccupied = Object.values(world.states).some((s) => s.occupiedCities && s.occupiedCities.length > 0);
    if (!hasAnyOccupied && Object.keys(world.pendingRiots || {}).length === 0) return;
    const cities = Object.values(world.cities);
    for (let i = 0; i < cities.length; i++) {
      const c = cities[i];
      if (c.originalOwnerId === undefined) ensureCityOccupationFields(world, c);
      const occ = world.states[c.stateId];
      if (!occ) continue;
      if (!c.isOccupied) continue;
      const orig = world.states[c.originalOwnerId];
      // auto policy for AI-controlled occupiers
      if (world.tick % 15 === (hashStr(c.id) % 15)) {
        const manual = !world.aiSandbox && occ.id === world.playerStateId;
        if (!manual) c.occupationPolicy = aiChooseOccupationPolicy(world, c, occ);
      }
      let policy = c.occupationPolicy || 'BALANCED';
      if (policy === 'CONCILIATION' && world.tick % 30 === 0) {
        const cost = rnd1(0.5 + Math.min(1.5, (c.popM || 5) * 0.03));
        if (occ.treasuryB >= cost + 5) occ.treasuryB = rnd1(occ.treasuryB - cost);
        else {
          c.occupationPolicy = 'BALANCED';
          policy = 'BALANCED';
        }
      }
      const infra = (occ.budgetAllocation && occ.budgetAllocation.infrastructure) || 0.28;
      const rateMod = (0.6 + infra) * (0.5 + occ.stability / 100);
      let dAssim = 0.08 * rateMod;
      let dUnrest = 0.06 + c.resentment * 0.004 - c.assimilation * 0.0012 - Math.min(0.1, c.garrisonStrength / 150000);
      let dRes = -0.02;
      if (policy === 'CONCILIATION') {
        dAssim += 0.25;
        dUnrest -= 0.3;
        dRes -= 0.15;
      } else if (policy === 'MARTIAL_LAW') {
        dAssim = -0.1;
        dUnrest -= 0.4;
        dRes += 0.35;
      }
      if (c.resentment > 50 && dAssim > 0) dAssim *= 0.25;
      dUnrest += c.insurgentCells * 0.05;
      // exile / homeland pull
      const ex = orig && orig.isExiled ? world.exileGovernments['W_' + orig.id] : null;
      if (ex && ex.active) dUnrest += 0.04;
      c.assimilation = rnd1(clamp(c.assimilation + dAssim, 0, 100));
      c.unrest = rnd1(clamp(c.unrest + dUnrest, 0, 100));
      c.resentment = rnd1(clamp(c.resentment + dRes, 0, 100));

      if (c.assimilation >= 100) {
        if (!c.geoGroupId) c.geoGroupId = c.originalOwnerId || c.stateId;
        c.isOccupied = false;
        c.originalOwnerId = c.stateId;
        c.unrest = Math.min(c.unrest, 25);
        c.resentment = 0;
        c.insurgentCells = 0;
        logEvent(world, 'OCCUPATION', `🧩 ${cityNameTh(c)} หลอมรวมเป็นส่วนหนึ่งของ ${shortNameTh(occ)} อย่างสมบูรณ์ หลังการยึดครองยาวนาน — ประชาชนยอมรับเป็นพลเมืองเต็มตัว`, occ.id, { cityId: c.id });
        continue;
      }
      if (c.assimilation < 60 && c.unrest > 60 && c.insurgentCells < 12) {
        const pCell = 0.02 + (ex && ex.active ? 0.03 : 0) + (orig && orig.relations && orig.relations[occ.id] && orig.relations[occ.id].status === 'War' ? 0.02 : 0);
        if (rng.chance(pCell)) {
          c.insurgentCells += 1;
          if (c.insurgentCells === 1) logEvent(world, 'OCCUPATION', `🕯️ ผู้ปลุกปั่นและขบวนการกู้ชาติเริ่มก่อตัวใต้ดินที่ ${cityNameTh(c)} เพื่อต่อต้าน ${shortNameTh(occ)}`, occ.id, { cityId: c.id });
        }
      }
      if (c.unrest > 78) c.sustainedUnrestTicks++;
      else c.sustainedUnrestTicks = Math.max(0, c.sustainedUnrestTicks - 1);
      if (c.insurgentCells > 0 && world.tick % 30 === 0) {
        c.economy = Math.max(20, (c.economy || 80) - 0.4 * c.insurgentCells);
        c.infrastructure = Math.max(20, (c.infrastructure || 80) - 0.3 * c.insurgentCells);
      }
      if (c.unrest >= 80 && world.tick >= (c.riotCooldownUntil || 0) && !world.pendingRiots[c.id]) {
        // uprising succeeds → liberation
        if (c.unrest >= 97 && c.insurgentCells >= 6 && orig && (c.sustainedUnrestTicks > 90) && world.tick - (c.occupiedSinceTick || 0) > 240) {
          logEvent(world, 'OCCUPATION', `🔥 [กองกำลังกู้ชาติลุกฮือสำเร็จ] ชาว${shortNameTh(orig)}ในเมือง ${cityNameTh(c)} ยึดเมืองคืนจากกองทหารรักษาการณ์ของ ${shortNameTh(occ)}!`, orig.id, { cityId: c.id });
          liberateCity(world, c.id, 'การลุกฮือของประชาชน');
          continue;
        }
        triggerCityRiot(world, c, rng);
      }
    }
    // auto-resolve overdue player riots
    Object.keys(world.pendingRiots).forEach((cid) => {
      const p = world.pendingRiots[cid];
      if (p && world.tick >= p.deadline) resolveCityRiot(world, cid, 'CRACKDOWN');
    });
  }

  // -------------------------------------------------------------------------
  // NATIVE-CITY UNREST (supports strict rebellion thresholds)
  // -------------------------------------------------------------------------
  function runNativeUnrestTick(world) {
    Object.values(world.cities).forEach((c) => {
      if (c.isOccupied) return;
      const st = world.states[c.stateId];
      if (!st) return;
      if (c.originalOwnerId === undefined) ensureCityOccupationFields(world, c);
      const target = clamp((100 - st.stability) * 0.9 + (100 - st.approval) * 0.5 - 10, 0, 100);
      c.unrest = rnd1(clamp(c.unrest + (target - c.unrest) * 0.04, 0, 100));
      if (c.unrest >= 55) {
        c.resentment = rnd1(clamp((c.resentment || 0) + (c.unrest - 50) * 0.015, 0, 100));
        if (c.regionalPolitics && c.regionalPolitics.regionalParliament) {
          c.regionalPolitics.regionalParliament.autonomyDemandPct = rnd1(clamp((c.regionalPolitics.regionalParliament.autonomyDemandPct || 35) + (c.unrest - 55) * 0.01, 0, 95));
        }
      }
      if (c.unrest > 85 && st.stability < 20 && st.approval < 25) c.sustainedUnrestTicks++;
      else c.sustainedUnrestTicks = Math.max(0, c.sustainedUnrestTicks - 2);
    });
  }

  // -------------------------------------------------------------------------
  // REBEL STATES: dedupe, strict thresholds, absorb / GC
  // -------------------------------------------------------------------------
  function absorbRebelState(world, stId, intoId, why) {
    const st = world.states[stId];
    const into = world.states[intoId] && intoId !== stId ? world.states[intoId] : null;
    if (!st) return { ok: false };
    const target = into || (st.parentStateId && world.states[st.parentStateId]) || null;
    Object.values(world.cities).forEach((c) => {
      if (!c.geoGroupId) c.geoGroupId = c.originalOwnerId || c.stateId;
      if (c.stateId === stId) {
        if (target) {
          c.stateId = target.id;
          c.currentOwnerId = target.id;
          if (c.originalOwnerId === stId) c.originalOwnerId = st.parentStateId && world.states[st.parentStateId] ? st.parentStateId : target.id;
          c.isCapital = false;
        }
      }
    });
    Object.values(world.npcs).forEach((n) => {
      if (n.stateId === stId) {
        if (target) n.stateId = target.id;
        else n.alive = false;
      }
    });
    if (target && st) {
      target.gdpB = rnd1(target.gdpB + (st.gdpB || 0) * 0.6);
      target.treasuryB = rnd1(target.treasuryB + Math.max(0, st.treasuryB || 0) * 0.5);
    }
    cleanupOrMergeRemovedState(world, stId, target ? target.id : null, { mode: 'ABSORB' });
    logEvent(world, 'FOUNDATION', `🧹 รัฐ "${shortNameTh(st)}" ล่มสลายและถูกรวมกลับเข้ากับ ${target ? shortNameTh(target) : 'ดินแดนเดิม'}${why ? ` (${why})` : ''} ดินแดนและทรัพยากรถูกโอนคืนทั้งหมด`, target ? target.id : null);
    return { ok: true, into: target ? target.id : null };
  }

  function cleanupDuplicateRebelStates(world) {
    let removed = 0;
    const groups = {};
    Object.values(world.states).forEach((st) => {
      if (!String(st.id).startsWith('ST_')) return;
      const cap = stateCities(world, st.id).find((c) => c.isCapital) || stateCities(world, st.id)[0];
      const x = cap ? cap.x : st.mapCenter ? st.mapCenter.x : 0;
      const y = cap ? cap.y : st.mapCenter ? st.mapCenter.y : 0;
      const key = `${Math.round(x / 15)}_${Math.round(y / 15)}`;
      (groups[key] = groups[key] || []).push(st);
    });
    Object.values(groups).forEach((list) => {
      if (list.length < 2) return;
      list.sort((a, b) => (b.treasuryB || 0) - (a.treasuryB || 0) || (a.foundedTick || 0) - (b.foundedTick || 0));
      const keeper = list[0];
      list.slice(1).forEach((dup) => {
        if ((dup.treasuryB || 0) < 1.0 || true) {
          absorbRebelState(world, dup.id, keeper.id, 'ยุบรวมรัฐกบฏซ้ำซ้อนในพิกัดเดียวกัน');
          removed++;
        }
      });
    });
    // zombie: ST_ with no cities
    Object.values(world.states).forEach((st) => {
      if (String(st.id).startsWith('ST_') && stateCities(world, st.id).length === 0) {
        absorbRebelState(world, st.id, st.parentStateId || null, 'รัฐกบฏไร้ดินแดน');
        removed++;
      }
    });
    return removed;
  }

  function findExistingRebelAt(world, city) {
    if (!city) return null;
    const capName = cityNameTh(city);
    return (
      Object.values(world.states).find((s) => {
        if (!String(s.id).startsWith('ST_')) return false;
        const sc = stateCities(world, s.id);
        if (s.mapCenter && Math.hypot(s.mapCenter.x - city.x, s.mapCenter.y - city.y) < 15) return true;
        return sc.some((c) => Math.hypot(c.x - city.x, c.y - city.y) < 15 || cityNameTh(c) === capName);
      }) || null
    );
  }

  // -------------------------------------------------------------------------
  // GOVERNMENT-IN-EXILE (WAR DEFEAT)
  // -------------------------------------------------------------------------
  function pickExileHost(world, lost, conqueror) {
    const cands = Object.values(world.states).filter((s) => s.id !== lost.id && s.id !== conqueror.id && !s.isExiled && s.vassalOf !== conqueror.id && stateCities(world, s.id).length > 0);
    if (cands.length === 0) return null;
    const atWar = cands.filter((s) => ['War', 'Hostile'].includes(relOf(world, s.id, conqueror.id).status));
    const pool = atWar.length > 0 ? atWar : cands;
    return pool.slice().sort((a, b) => relOf(world, a.id, conqueror.id).score - relOf(world, b.id, conqueror.id).score || b.gdpB - a.gdpB)[0];
  }

  function handleTotalConquest(world, lost, conqueror, war) {
    ensureTrackers(world);
    if (!lost || lost.isExiled) return;
    // every former city now sits under harsh occupation
    Object.values(world.cities).forEach((c) => {
      if (c.originalOwnerId === lost.id && c.stateId !== lost.id) {
        c.unrest = Math.max(c.unrest, 70);
        c.resentment = Math.max(c.resentment, 40);
      }
    });
    const host = pickExileHost(world, lost, conqueror);
    lost.isExiled = true;
    lost.exileType = 'WAR_DEFEAT';
    lost.exileHostId = host ? host.id : null;
    lost.conquerorId = conqueror.id;
    lost.exiledSinceTick = world.tick;
    lost.gdpB = 0;
    lost.treasuryB = 0;
    lost.warExhaustion = 0;
    lost.vassalOf = null;
    lost.stability = 40;
    lost.approval = 40;
    // captured barracks pass to the conqueror
    Object.values(world.camps).forEach((cp) => {
      if (cp.stateId === lost.id) {
        cp.stateId = conqueror.id;
        cp.troops = Math.round((cp.troops || 0) * 0.5);
      }
    });
    Object.values(world.fieldArmies || {}).forEach((f) => {
      if (f.stateId === lost.id) delete world.fieldArmies[f.id];
    });
    if (Array.isArray(world.convoys)) {
      world.convoys = world.convoys.filter((cv) => cv && cv.stateId !== lost.id && cv.targetStateId !== lost.id);
    }
    if (world.legislationV230 && Array.isArray(world.legislationV230.activeBills)) {
      world.legislationV230.activeBills = world.legislationV230.activeBills.filter((b) => b && b.stateId !== lost.id);
    }
    if (world.summitV230 && Array.isArray(world.summitV230.talks)) {
      world.summitV230.talks = world.summitV230.talks.filter((tk) => tk && tk.hostId !== lost.id && tk.initiatorId !== lost.id && tk.targetId !== lost.id);
    }
    if (world.undergroundV250 && Array.isArray(world.undergroundV250.referendums)) {
      world.undergroundV250.referendums = world.undergroundV250.referendums.filter((rf) => rf && rf.stateId !== lost.id);
    }
    (world.alliances || []).forEach((al) => {
      if (al && al.leaderId === lost.id) {
        const nextLeader = (al.members || []).find((m) => m !== lost.id && world.states[m] && !world.states[m].isExiled);
        al.leaderId = nextLeader || null;
      }
    });
    if (world.partyV260 && world.partyV260.parties) {
      Object.values(world.partyV260.parties).forEach((p) => {
        if (p && p.stateId === lost.id && p.status !== 'DISSOLVED' && p.status !== 'EXILE') {
          p.preExileStatus = p.status;
          p.status = 'EXILE';
          p.seats = 0;
        }
      });
      world.partyV260._cacheVer = (world.partyV260._cacheVer || 0) + 1;
    }
    // end every war involving the fallen state
    (world.wars || []).slice().forEach((w) => {
      if (w.attackerId === lost.id || w.defenderId === lost.id) {
        const other = w.attackerId === lost.id ? w.defenderId : w.attackerId;
        world.wars = world.wars.filter((x) => x !== w);
        if (world.states[other] && world.states[lost.id].relations[other]) {
          world.states[lost.id].relations[other] = { status: 'Hostile', score: 5 };
          world.states[other].relations[lost.id] = { status: 'Hostile', score: 5 };
        }
      }
    });
    world.exileGovernments['W_' + lost.id] = {
      key: 'W_' + lost.id, stateId: lost.id, type: 'WAR_DEFEAT', active: true, hostId: host ? host.id : null, conquerorId: conqueror.id,
      sinceTick: world.tick, covertSupportB: 0, smuggledWeapons: 0, legitimacy: 70, undergroundNetwork: 35, fundingB: 8, liberated: []
    };
    world.yearStats.exiles++;
    const leaderId = lost.positions && lost.positions.HEAD_OF_STATE;
    const leader = leaderId ? world.npcs[leaderId] : null;
    if (leader) leader.humanThought = `ลี้ภัยไปยัง ${host ? shortNameTh(host) : 'ต่างแดน'} และตั้งปณิธานกู้แผ่นดิน`;
    logEvent(world, 'COUP', `✈️ รัฐบาลของ ${shortNameTh(lost)} ลี้ภัยไปตั้ง "รัฐบาลพลัดถิ่น" ที่ ${host ? shortNameTh(host) : 'ต่างแดน'} เพื่อระดมทุนและหนุนหลังขบวนการกู้ชาติใต้ดินต่อต้าน ${shortNameTh(conqueror)}!`, lost.id, { personId: leaderId || undefined });
    logEvent(world, 'WAR', `☠️ ${shortNameTh(lost)} ถูกยึดครองทั้งประเทศโดย ${shortNameTh(conqueror)} — ธงชาติถูกชักลง แผ่นดินทั้งหมดตกอยู่ใต้การปกครองของผู้ชนะ`, conqueror.id);
    syncCityIndex(world);
  }

  function restoreExiledState(world, stateId, cityId, how) {
    const st = world.states[stateId];
    if (!st || !st.isExiled) return { ok: false };
    const city = world.cities[cityId];
    st.isExiled = false;
    st.exileType = null;
    const conq = st.conquerorId;
    st.exileHostId = st.exileHostId || null;
    st.conquerorId = null;
    st.stability = 55;
    st.approval = 72;
    st.gdpB = Math.max(40, rnd1(stateCities(world, stateId).length * 55));
    st.treasuryB = 30;
    st.warExhaustion = 20;
    if (city) {
      city.isCapital = true;
      st.mapCenter = { x: city.x, y: city.y };
    }
    const key = 'W_' + stateId;
    if (world.exileGovernments[key]) world.exileGovernments[key].active = false;
    if (world.partyV260 && world.partyV260.parties) {
      Object.values(world.partyV260.parties).forEach((p) => {
        if (p && p.stateId === stateId && p.status === 'EXILE') {
          p.status = p.preExileStatus || 'OPPOSITION';
          delete p.preExileStatus;
        }
      });
      world.partyV260._cacheVer = (world.partyV260._cacheVer || 0) + 1;
      if (typeof syncLegacyPoliticsV260 === 'function') syncLegacyPoliticsV260(world, stateId);
    }
    const campId = `CAMP_${stateId}_LIBERATION`;
    const eq = createEmptyEquipmentBag();
    if (st.primaryTank) eq.tanks[st.primaryTank] = 30;
    if (st.primaryAPC) eq.apcs[st.primaryAPC] = 50;
    if (st.primaryArtillery) eq.artillery[st.primaryArtillery] = 20;
    world.camps[campId] = {
      id: campId, name: `กองกำลังกู้ชาติ ${cityNameTh(city)}`, stateId, type: 'temp_camp', x: city ? city.x + 6 : 500, y: city ? city.y - 5 : 250,
      terrain: city ? city.terrain || 'plains' : 'plains', troops: 8000, commanderId: st.positions.SUPREME_COMMANDER || null, readiness: 80,
      fortification: 55, supplies: { fuel: 1400, ammo: 1300, rations: 1600, spareParts: 500 }, daysOfSupply: 20, equipment: eq
    };
    st.positions.HEAD_OF_STATE = st.positions.HEAD_OF_STATE && world.npcs[st.positions.HEAD_OF_STATE] && world.npcs[st.positions.HEAD_OF_STATE].alive ? st.positions.HEAD_OF_STATE : st.positions.HEAD_OF_STATE;
    if (conq && world.states[conq]) {
      st.relations[conq] = { status: 'Hostile', score: 10 };
      world.states[conq].relations[stateId] = { status: 'Hostile', score: 10 };
    }
    Object.values(world.states).forEach((o) => {
      if (o.id !== stateId && !st.relations[o.id]) {
        st.relations[o.id] = { status: 'Peace', score: 55 };
        o.relations[stateId] = { status: 'Peace', score: 55 };
      }
    });
    logEvent(world, 'FOUNDATION', `🎉 [ฟื้นฟูแผ่นดิน] ${shortNameTh(st)} กลับมามีอธิปไตยอีกครั้งหลังรัฐบาลพลัดถิ่นกู้เอกราชสำเร็จ (${how || 'การปลดปล่อย'}) ธงชาติโบกสะบัดที่ ${cityNameTh(city)}!`, stateId, { cityId: cityId || undefined });
    syncCityIndex(world);
    return { ok: true };
  }

  function runExileCycle(world, rng) {
    Object.values(world.exileGovernments).forEach((ex) => {
      if (!ex.active) return;
      const st = world.states[ex.stateId];
      if (!st) {
        ex.active = false;
        return;
      }
      if (ex.type === 'WAR_DEFEAT') {
        let host = world.states[ex.hostId];
        const conq = world.states[ex.conquerorId];
        if (!conq) {
          ex.active = false;
          return;
        }
        if (!host || host.isExiled) {
          host = pickExileHost(world, st, conq);
          ex.hostId = host ? host.id : null;
          st.exileHostId = ex.hostId;
        }
        const homeCities = Object.values(world.cities).filter((c) => c.originalOwnerId === st.id && c.stateId !== st.id);
        if (homeCities.length === 0) {
          ex.active = false;
          return;
        }
        // covert backing from host
        if (host && host.treasuryB > 20) {
          const sup = rnd1(Math.min(3, host.treasuryB * 0.006 + 0.3));
          host.treasuryB = rnd1(host.treasuryB - sup);
          ex.covertSupportB = rnd1(ex.covertSupportB + sup);
          ex.fundingB = rnd1(ex.fundingB + sup);
          const cap = relOf(world, host.id, conq.id);
          if (cap.status !== 'War' && host.relations[conq.id]) {
            host.relations[conq.id].score = clamp(host.relations[conq.id].score - 0.5, 0, 100);
            conq.relations[host.id].score = host.relations[conq.id].score;
          }
        }
        const power = clamp(ex.fundingB * 0.35 + ex.undergroundNetwork * 0.1, 1, 12);
        homeCities.forEach((c) => {
          const bump = rnd1(5 + rng.next() * 7 * (power / 12));
          c.unrest = rnd1(clamp(c.unrest + bump, 0, 100));
          if (c.insurgentCells < 12 && rng.chance(0.45)) c.insurgentCells++;
        });
        if (homeCities.length > 0 && !homeCities.some((c) => c.insurgentCells > 0)) {
          homeCities[0].insurgentCells = 1;
        }
        ex.smuggledWeapons += Math.round(power * 3);
        ex.undergroundNetwork = clamp(ex.undergroundNetwork + 0.8, 0, 100);
        ex.legitimacy = clamp(ex.legitimacy - 0.15, 10, 100);
        if ((world.tick - 5) % 90 === 0) {
          logEvent(world, 'OCCUPATION', `🕵️ รัฐบาลพลัดถิ่น${shortNameTh(st)} ที่ ${host ? shortNameTh(host) : 'ต่างแดน'} ลักลอบส่งอาวุธ ${ex.smuggledWeapons} ชุดและเงินทุนเข้าเมืองที่ถูกยึด ขบวนการกู้ชาติขยายตัว`, st.id);
        }
        // host defeats conqueror in war → liberation
        const hostWar = host && (world.wars || []).find((w) => (w.attackerId === host.id && w.defenderId === conq.id) || (w.attackerId === conq.id && w.defenderId === host.id));
        if (hostWar) {
          const hostSide = hostWar.attackerId === host.id ? 'A' : 'D';
          const avg = (hostWar.fronts || []).reduce((s, f) => s + (f.controlPct || 50), 0) / Math.max(1, (hostWar.fronts || []).length);
          const hostWinning = hostSide === 'A' ? avg >= 75 : avg <= 25;
          if (hostWinning && rng.chance(0.15)) {
            const target = homeCities.slice().sort((a, b) => b.unrest - a.unrest)[0];
            logEvent(world, 'WAR', `🌅 ${shortNameTh(host)} บดขยี้แนวหลังของ ${shortNameTh(conq)} และเปิดทางให้รัฐบาลพลัดถิ่น${shortNameTh(st)}ยึดแผ่นดินคืน`, st.id);
            liberateCity(world, target.id, `ชัยชนะของ ${shortNameTh(host)} เหนือ ${shortNameTh(conq)}`);
          }
        }
      }
    });
    // political exiles
    Object.values(world.states).forEach((st) => {
      const pe = st.politicalExile;
      if (!pe || !pe.active) return;
      const host = world.states[pe.hostStateId];
      if (!host || host.isExiled) {
        pe.active = false;
        return;
      }
      if (host.treasuryB > 15) {
        const add = rnd1(Math.min(1.5, host.treasuryB * 0.003 + 0.2));
        host.treasuryB = rnd1(host.treasuryB - add);
        pe.fundingB = rnd1(pe.fundingB + add);
      }
      pe.undergroundNetwork = clamp(pe.undergroundNetwork + 0.9, 0, 100);
      pe.legitimacy = clamp(pe.legitimacy + (st.stability < 40 ? 0.3 : -0.1), 5, 100);
      // lobbying for sanctions
      const lobbyists = [host.id].concat((world.alliances || []).filter((a) => a.members.includes(host.id)).flatMap((a) => a.members)).filter((x) => x !== st.id);
      lobbyists.forEach((id) => {
        if (!st.sanctionedBy.includes(id) && rng.chance(0.25)) {
          st.sanctionedBy.push(id);
          const r = st.relations[id];
          if (r && r.status !== 'War') {
            r.score = clamp(r.score - 8, 0, 100);
            if (world.states[id] && world.states[id].relations[st.id]) world.states[id].relations[st.id].score = r.score;
          }
          logEvent(world, 'DIPLOMACY', `⛔ ${shortNameTh(world.states[id])} คว่ำบาตรรัฐบาลทหารของ ${shortNameTh(st)} ตามคำเรียกร้องของรัฐบาลพลัดถิ่น ${pe.leaderName}`, st.id);
        }
      });
      const sanctionDrag = st.sanctionedBy.length * 0.0012;
      st.gdpB = rnd1(Math.max(5, st.gdpB * (1 - sanctionDrag)));
      const protest = Math.min(2.0, pe.fundingB * 0.03 + pe.undergroundNetwork * 0.015);
      st.stability = rnd1(Math.max(5, st.stability - protest * 0.6));
      st.approval = rnd1(Math.max(5, st.approval - protest * 0.5));
      const peLeader = pe.leaderNpcId ? world.npcs[pe.leaderNpcId] : null;
      if (peLeader && !peLeader.alive) {
        const heirNpc = (peLeader.kinV250?.children || []).map((c) => c.npcId ? world.npcs[c.npcId] : null).find((n) => n && n.alive) ||
          Object.values(world.npcs || {}).find((n) => n && n.alive && n.stateId === st.id && n.exileHostId === host.id);
        if (heirNpc) {
          pe.leaderNpcId = heirNpc.id;
          pe.leaderName = heirNpc.name;
          if (world.exileGovernments['P_' + st.id]) world.exileGovernments['P_' + st.id].leaderNpcId = heirNpc.id;
        } else {
          pe.active = false;
          if (world.exileGovernments['P_' + st.id]) world.exileGovernments['P_' + st.id].active = false;
          return;
        }
      }
      if ((world.tick - 5) % 90 === 0) {
        logEvent(world, 'UNREST', `📢 กลุ่มผู้ภักดีและฝ่ายประชาธิปไตยที่รัฐบาลพลัดถิ่นหนุนหลังจัดชุมนุมต่อต้านรัฐบาลทหารใน ${shortNameTh(st)} เสถียรภาพลดเหลือ ${st.stability}%`, st.id);
      }
      if (st.stability < 15) restorePoliticalExile(world, st);
    });
  }

  function createPoliticalExile(world, st, oldLeader, opts = {}) {
    if (!st || !oldLeader || !oldLeader.alive) return null;
    const host = Object.values(world.states).filter((o) => o.id !== st.id && !o.isExiled && stateCities(world, o.id).length > 0).sort((a, b) => {
      const sa = relOf(world, a.id, st.id).score + (/Junta|Military/i.test(a.governmentType) ? -25 : 10);
      const sb = relOf(world, b.id, st.id).score + (/Junta|Military/i.test(b.governmentType) ? -25 : 10);
      return sb - sa;
    })[0];
    if (!host) return null;
    if (st.positions) {
      Object.keys(st.positions).forEach((rk) => {
        if (st.positions[rk] === oldLeader.id) st.positions[rk] = null;
      });
    }
    oldLeader.exileHostId = host.id;
    const isDynastic = opts && opts.kind === 'DYNASTIC_CLAIMANT';
    if (isDynastic) {
      oldLeader.humanThought = `ลี้ภัยที่ ${shortNameTh(host)} หลังพ่ายศึกชิงบัลลังก์`;
      logEvent(world, 'DYNASTY', `👑 ผู้อ้างสิทธิ์ราชบัลลังก์ ${oldLeader.name} แห่ง ${shortNameTh(st)} ลี้ภัยไปพำนักที่ ${shortNameTh(host)} เพื่อสะสมเครือข่ายทางการเมือง`, st.id, { personId: oldLeader.id });
      return { active: true, kind: 'DYNASTIC_CLAIMANT', leaderNpcId: oldLeader.id, hostStateId: host.id };
    }
    st.politicalExile = {
      active: true, leaderNpcId: oldLeader.id, leaderName: oldLeader.name, hostStateId: host.id, legitimacy: 65, undergroundNetwork: 30, fundingB: 10.0,
      previousGovernmentType: st.preCoupGovernmentType || st.governmentType, previousRegimeCategory: st.preCoupRegimeCategory || st.regimeCategory, previousPolicy: st.preCoupPolicy || st.policy, sinceTick: world.tick
    };
    oldLeader.humanThought = `ลี้ภัยที่ ${shortNameTh(host)} และตั้งใจกลับมากอบกู้ประชาธิปไตย`;
    world.exileGovernments['P_' + st.id] = { key: 'P_' + st.id, stateId: st.id, type: 'POLITICAL', active: true, hostId: host.id, leaderNpcId: oldLeader.id, sinceTick: world.tick };
    logEvent(world, 'COUP', `🚨 รัฐประหารใน ${shortNameTh(st)}! กองทัพยึดอำนาจตั้งคณะปฏิรูปฯ ขณะที่อดีตผู้นำหลบหนีไปตั้ง "รัฐบาลพลัดถิ่น" ที่ ${shortNameTh(host)} เพื่อเคลื่อนไหวโค่นล้มรัฐบาลทหาร!`, st.id, { personId: oldLeader.id });
    world.yearStats.coups++;
    return st.politicalExile;
  }

  function restorePoliticalExile(world, st) {
    const pe = st.politicalExile;
    if (!pe || !pe.active) return { ok: false };
    const leader = world.npcs[pe.leaderNpcId];
    const juntaHeadId = st.positions.HEAD_OF_STATE;
    if (juntaHeadId && world.npcs[juntaHeadId] && juntaHeadId !== pe.leaderNpcId) {
      retireNPC(world, world.npcs[juntaHeadId]);
    }
    if (leader && leader.alive) {
      leader.retired = false;
      leader.stateId = st.id;
      delete leader.exileHostId;
      promoteNPC(world, leader, 'HEAD_OF_STATE');
      st.positions.HEAD_OF_STATE = leader.id;
      leader.humanThought = 'กลับสู่อำนาจอย่างผู้ชนะหลังลี้ภัยยาวนาน';
    } else if (typeof selectBestCandidateForRole === 'function') {
      const replacement = selectBestCandidateForRole(world, st.id, 'HEAD_OF_STATE', null);
      if (replacement) {
        promoteNPC(world, replacement, 'HEAD_OF_STATE');
        st.positions.HEAD_OF_STATE = replacement.id;
      }
    }
    st.governmentType = pe.previousGovernmentType || st.governmentType.replace(/Junta/i, 'Republic');
    st.regimeCategory = pe.previousRegimeCategory || st.preCoupRegimeCategory || 'Democracy';
    if (st.legislationV230) st.legislationV230.regimePowerStructure = st.regimeCategory;
    st.policy = pe.previousPolicy && pe.previousPolicy !== 'Militarist' ? pe.previousPolicy : 'Balanced Development';
    st.stability = 55;
    st.approval = 62;
    st.sanctionedBy = [];
    pe.active = false;
    if (world.exileGovernments['P_' + st.id]) world.exileGovernments['P_' + st.id].active = false;
    if (world.partyV260?.parties) {
      Object.values(world.partyV260.parties).forEach((p) => {
        if (p && p.stateId === st.id && (p.status === 'BANNED' || p.status === 'UNDERGROUND') && (p.bannedTick || 0) >= (pe.sinceTick || 0)) {
          p.status = (leader && leader.partyId === p.id) ? 'RULING' : 'OPPOSITION';
        }
      });
      if (typeof computeDefaultPartySystemForStateV260 === 'function') {
        const curNext = st.partySystemV260?.nextElectionYear;
        st.partySystemV260 = computeDefaultPartySystemForStateV260(world, st);
        if (curNext && curNext >= world.year) st.partySystemV260.nextElectionYear = curNext;
        else st.partySystemV260.nextElectionYear = world.year + 4;
      }
      if (typeof syncLegacyPoliticsV260 === 'function') syncLegacyPoliticsV260(world, st.id);
    }
    logEvent(world, 'COUP', `🕊️ [ปฏิวัติซ้อน — คืนอำนาจ] รัฐบาลทหารของ ${shortNameTh(st)} ล่มสลายจากเสียงประท้วงทั่วประเทศ ${pe.leaderName} เดินทางกลับจาก ${shortNameTh(world.states[pe.hostStateId])} เข้ารับตำแหน่งผู้นำอีกครั้ง`, st.id, { personId: leader ? leader.id : undefined });
    return { ok: true };
  }

  // -------------------------------------------------------------------------
  // WAR EXHAUSTION, MULTI-TIER SURRENDER, REPARATIONS, VASSALS
  // -------------------------------------------------------------------------
  function getWarsOf(world, stateId) {
    return (world.wars || []).filter((w) => isActiveWar(w) && (w.attackerId === stateId || w.defenderId === stateId));
  }

  function runWarExhaustionTick(world) {
    Object.values(world.states).forEach((st) => {
      if (st.isExiled) return;
      const wars = getWarsOf(world, st.id);
      if (wars.length === 0) {
        st.warExhaustion = rnd1(Math.max(0, (st.warExhaustion || 0) - 0.5));
        return;
      }
      const lost = countOriginalCities(world, st.id).lost;
      const blockaded = st.strategicResources?.blockadedBy ? 0.15 : 0;
      st.warExhaustion = rnd1(clamp((st.warExhaustion || 0) + 0.18 * wars.length + lost * 0.12 + blockaded, 0, 100));
      if (st.warExhaustion > 30) {
        st.stability = rnd1(Math.max(3, st.stability - (st.warExhaustion - 30) * 0.006));
        st.approval = rnd1(Math.max(3, st.approval - (st.warExhaustion - 30) * 0.005));
      }
    });
  }

  function getWarPowerNow(world, stateId) {
    return calculateStateCombatPotential(world, stateId).totalPower;
  }

  function countOriginalCities(world, stateId) {
    let total = 0;
    let lost = 0;
    Object.values(world.cities).forEach((c) => {
      if (c.originalOwnerId === stateId) {
        total++;
        if (c.stateId !== stateId) lost++;
      }
    });
    return { total, lost };
  }

  function endWarPeace(world, war, winnerId, loserId, outcomeLabel) {
    const a = war.attackerId;
    const b = war.defenderId;
    world.yearStats.warsEnded++;
    war.status = 'Ended';
    war.endTick = world.tick;
    war.outcome = outcomeLabel;
    setDiplomaticStatus(world, a, b, 'Peace');
    const sa = world.states[a];
    const sb = world.states[b];
    if (sa && sb) {
      sa.relations[b].score = 38;
      sb.relations[a].score = 38;
      sa.truceUntil[b] = world.tick + TRUCE_LOCK_TICKS;
      sb.truceUntil[a] = world.tick + TRUCE_LOCK_TICKS;
      sa.warExhaustion = rnd1(Math.max(0, sa.warExhaustion - 25));
      sb.warExhaustion = rnd1(Math.max(0, sb.warExhaustion - 25));
    }
    Object.values(world.fieldArmies).forEach((f) => {
      if (f.warId === war.id) {
        returnFieldArmyTroopsToCamp(world, f);
        delete world.fieldArmies[f.id];
      }
    });
    // Wave 2: Close WAR commitments (fixes permanent 4-slot leak!) & record victory/defeat memories
    if (typeof observeOutcomeV310 === 'function') {
      const closeIds = [`WAR_${a}_${b}`, `WAR_${b}_${a}`];
      const notifySide = (stObj, otherId) => {
        if (!stObj || !stObj.positions) return;
        const isWin = winnerId && stObj.id === winnerId;
        const isLose = loserId && stObj.id === loserId;
        const nids = [stObj.positions.HEAD_OF_STATE, stObj.positions.SUPREME_COMMANDER].filter(Boolean);
        for (let ni = 0; ni < nids.length; ni++) {
          const npc = world.npcs[nids[ni]];
          if (!npc || !npc.alive) continue;
          if (npc.mind && Array.isArray(npc.mind.commitments)) {
            npc.mind.commitments = npc.mind.commitments.filter((c) => !closeIds.includes(c.id));
          }
          observeOutcomeV310(world, npc, {
            actionId: 'diplomacy.declare_war',
            success: isWin ? true : (isLose ? false : undefined),
            humiliation: isLose && (outcomeLabel === 'VASSAL' || outcomeLabel === 'REPARATIONS'),
            memoryType: isWin ? 'victory' : (isLose ? 'defeat' : 'general'),
            importance: isWin || isLose ? 86 : 62,
            actors: otherId ? [otherId] : [],
            valueTags: isWin ? ['glory', 'legacy'] : (isLose ? ['glory', 'order', 'autonomy'] : ['order', 'prosperity']),
            relationDelta: isLose ? { warmth: -20, trust: -22, grudge: 32 } : undefined,
            text: isWin
              ? `นำพา ${shortNameTh(stObj)} คว้าชัยชนะเหนือ ${shortNameTh(world.states[otherId])} (${outcomeLabel})`
              : (isLose
                ? `พ่ายแพ้สงครามต่อ ${shortNameTh(world.states[otherId])} (${outcomeLabel}) จนต้องจำใจลงนามยุติศึก`
                : `ลงนามสงบศึกไร้ผู้ชนะกับ ${shortNameTh(world.states[otherId])} หลังสงครามยืดเยื้อ`)
          });
        }
      };
      notifySide(sa, b);
      notifySide(sb, a);
    }
  }

  function applyReparationsPeace(world, war, winner, loser) {
    const lump = rnd1(loser.treasuryB * 0.25);
    loser.treasuryB = rnd1(loser.treasuryB - lump);
    winner.treasuryB = rnd1(winner.treasuryB + lump);
    world.reparations.push({ payerId: loser.id, receiverId: winner.id, startTick: world.tick, endTick: world.tick + REPARATION_TICKS, pctGdp: 0.08, lastPaidTick: world.tick, totalPaidB: lump });
    const capCity = stateCities(world, winner.id).find((c) => c.isCapital);
    const holds = Object.values(world.cities).filter((c) => c.originalOwnerId === loser.id && c.stateId === winner.id).length;
    endWarPeace(world, war, winner.id, loser.id, 'REPARATIONS');
    logEvent(world, 'DIPLOMACY', `🏳️ ${shortNameTh(loser)} ยอมลงนามสงบศึกและจ่ายค่าปฏิกรรมสงครามให้แก่ ${shortNameTh(winner)} — เงินก้อนแรก $${lump}B และผ่อนชำระต่อเนื่อง 2 ปี ${shortNameTh(winner)}ยังครองเมืองที่ยึดไว้ ${holds} แห่ง (สนธิสัญญา${cityNameTh(capCity)} ปี ${world.year})`, winner.id);
  }

  function applyVassalization(world, war, winner, loser) {
    loser.vassalOf = winner.id;
    loser.preVassalGovernmentType = loser.governmentType;
    loser.governmentType = 'รัฐบริวารในอารักขา (Vassal State)';
    loser.warPlan = winner.warPlan || null;
    endWarPeace(world, war, winner.id, loser.id, 'VASSAL');
    loser.relations[winner.id] = { status: 'Peace', score: 50 };
    winner.relations[loser.id] = { status: 'Peace', score: 50 };
    logEvent(world, 'DIPLOMACY', `👑 ${shortNameTh(loser)} ยอมจำนนและตกเป็นประเทศราช (รัฐบริวาร) ของ ${shortNameTh(winner)} อย่างเป็นทางการ!`, winner.id);
  }

  function evaluateWarCapitulations(world, rng) {
    (world.wars || []).slice().forEach((war) => {
      if (!isActiveWar(war)) return;
      const A = world.states[war.attackerId];
      const D = world.states[war.defenderId];
      if (!A || !D) return;
      if (war.startTick === undefined) war.startTick = world.tick;
      const age = world.tick - war.startTick;
      if (!war.startPower) war.startPower = { [A.id]: Math.max(1, getWarPowerNow(world, A.id)), [D.id]: Math.max(1, getWarPowerNow(world, D.id)) };
      // PR-303: Organic capitulation — allow rapid collapse (>=45% cities lost) or sustained war (>=45 days) without arbitrary 180-day lock
      if (age < 45) {
        const ocA = countOriginalCities(world, A.id);
        const ocD = countOriginalCities(world, D.id);
        const severeCollapse = (ocA.total > 0 && ocA.lost / ocA.total >= 0.45) || (ocD.total > 0 && ocD.lost / ocD.total >= 0.45);
        if (!severeCollapse) return;
      }
      war.powerNow = { [A.id]: getWarPowerNow(world, A.id), [D.id]: getWarPowerNow(world, D.id) };
      const pn = war.powerNow || war.startPower;
      const sides = [[D, A], [A, D]];
      for (let i = 0; i < sides.length; i++) {
        const L = sides[i][0];
        const W = sides[i][1];
        const oc = countOriginalCities(world, L.id);
        const lostPct = oc.total > 0 ? oc.lost / oc.total : 0;
        const powerLoss = 1 - (pn[L.id] || 0) / Math.max(1, war.startPower[L.id] || 1);
        const capCity = Object.values(world.cities).find((c) => c.originalOwnerId === L.id && c.isCapital) || stateCities(world, L.id).find((c) => c.isCapital);
        const holdsCapital = !!capCity && capCity.stateId === L.id;
        const hawk = isHawkishState(L);
        const lowTreasury = L.treasuryB < Math.max(15, L.gdpB * 0.004);
        if (L.vassalOf || !holdsCapital) continue;
        // Outcome B — vassalization (Wave 2: consult State Council & NEVER_ACCEPT_FOREIGN_VASSALAGE unless total collapse)
        if (powerLoss > 0.5 && lostPct >= 0.4 && L.stability < 30 && L.warExhaustion > 80 && ['Expansionist', 'Militarist', 'Aggressive'].includes(W.policy)) {
          let acceptVassal = true;
          const totalCollapse = (lostPct >= 0.55 && L.stability <= 20) || L.warExhaustion >= 92 || lowTreasury || (powerLoss >= 0.90 && L.stability <= 22);
          if (!totalCollapse && typeof evaluateStateCouncilV310 === 'function') {
            const vCouncil = evaluateStateCouncilV310(world, L, 'war', [
              {
                id: 'accept_vassalage',
                labelTh: `ยอมจำนนเป็นรัฐบริวารของ ${shortNameTh(W)} เพื่อรักษาชีวิตประชาชน`,
                baseScore: 58,
                salience: 76,
                appeals: { order: 16, prosperity: 10, glory: -45, kin: 14, justice: -10, autonomy: -50, ideology: -20, legacy: -40 },
                tags: { risk: 20, force: 0, public: 1, years: 2 },
                violatesRedLines: ['NEVER_ACCEPT_FOREIGN_VASSALAGE', 'NEVER_SURRENDER_TO_RIVAL'],
                relievesDrives: { security: 35 }
              },
              {
                id: 'fight_on',
                labelTh: `ปฏิเสธการเป็นเมืองขึ้นและยืนหยัดสู้ต่อกับ ${shortNameTh(W)}`,
                baseScore: 48,
                salience: 74,
                appeals: { order: -10, prosperity: -24, glory: 36, kin: 8, justice: 14, autonomy: 42, ideology: 20, legacy: 30 },
                tags: { risk: 78, force: 85, public: 1, years: 0 },
                targets: [W.id],
                identity: 'nationalist',
                relievesDrives: { autonomy: 45, honor: 40 }
              }
            ], rng, { noWait: true, inLossFrame: true, survivalCrisis: false });
            if (vCouncil && !vCouncil.vacantHead && vCouncil.actionId === 'fight_on') acceptVassal = false;
          }
          if (acceptVassal) {
            applyVassalization(world, war, W, L);
            return;
          }
        }
        // Outcome A — reparations peace (hawks & NEVER_SURRENDER_TO_RIVAL/NEVER_CEDE_TERRITORY hold out before survival crisis)
        const lossEnough = lostPct >= 0.25 || powerLoss >= 0.25;
        if (lossEnough && (L.warExhaustion > 65 || lowTreasury) && (!hawk || L.warExhaustion > 88 || lowTreasury)) {
          let acceptRep = true;
          const utterlySpent = L.warExhaustion >= 90 || lowTreasury || lostPct >= 0.65;
          const repSurvivalCrisis = lostPct >= 0.45 || L.warExhaustion >= 72 || lowTreasury;
          if (!utterlySpent && typeof evaluateStateCouncilV310 === 'function') {
            const rCouncil = evaluateStateCouncilV310(world, L, 'war', [
              {
                id: 'accept_reparations',
                labelTh: `ยอมลงนามสงบศึกและจ่ายค่าปฏิกรรมให้ ${shortNameTh(W)}`,
                baseScore: 92 + Math.round(Math.max(0, L.warExhaustion - 65) * 2.0),
                salience: 84,
                appeals: { order: 28, prosperity: 22, glory: -14, kin: 18, justice: 6, autonomy: -8, ideology: -4, legacy: -8 },
                tags: { risk: 10, force: 0, public: 1, years: 0 },
                violatesRedLines: lostPct > 0 ? ['NEVER_SURRENDER_TO_RIVAL', 'NEVER_CEDE_TERRITORY'] : ['NEVER_SURRENDER_TO_RIVAL'],
                relievesDrives: { security: 48, wealth: 28 }
              },
              {
                id: 'continue_war',
                labelTh: `กัดฟันรบต่อไม่ยอมแพ้ ${shortNameTh(W)}`,
                baseScore: hawk ? 62 : 18,
                salience: 70,
                appeals: { order: -12, prosperity: -28, glory: 32, kin: 4, justice: 8, autonomy: 26, ideology: 14, legacy: 22 },
                tags: { risk: 74, force: 82, public: 1, years: 0 },
                targets: [W.id],
                identity: 'soldier',
                relievesDrives: { honor: 38, autonomy: 30 }
              }
            ], rng, { noWait: true, inLossFrame: true, survivalCrisis: repSurvivalCrisis });
            if (rCouncil && !rCouncil.vacantHead && rCouncil.actionId === 'continue_war') acceptRep = false;
          }
          if (acceptRep) {
            applyReparationsPeace(world, war, W, L);
            return;
          }
        }
      }
      // PR-303: Organic exhaustion stalemate → white peace driven by mutual exhaustion (no arbitrary 360-day lock)
      if ((A.warExhaustion > 82 && D.warExhaustion > 82) || (age >= 180 && A.warExhaustion > 75 && D.warExhaustion > 75)) {
        endWarPeace(world, war, null, null, 'WHITE_PEACE');
        logEvent(world, 'DIPLOMACY', `🕊️ ${shortNameTh(A)} และ ${shortNameTh(D)} ลงนามสงบศึกไร้ผู้ชนะ หลังทำสงครามยืดเยื้อจนทั้งสองฝ่ายอ่อนล้า`, A.id);
      }
    });
  }

  function runReparationsAndTribute(world) {
    world.reparations = world.reparations.filter((r) => {
      const payer = world.states[r.payerId];
      const recv = world.states[r.receiverId];
      if (!payer || !recv || world.tick >= r.endTick || payer.isExiled) return false;
      const pay = rnd1(Math.min(payer.gdpB * r.pctGdp * ECON_FLOW_SCALE, payer.treasuryB * 0.35));
      payer.treasuryB = rnd1(payer.treasuryB - pay);
      recv.treasuryB = rnd1(recv.treasuryB + pay);
      r.totalPaidB = rnd1((r.totalPaidB || 0) + pay);
      return true;
    });
    Object.values(world.states).forEach((st) => {
      if (!st.vassalOf) return;
      const lord = world.states[st.vassalOf];
      if (!lord || lord.isExiled) {
        st.vassalOf = null;
        return;
      }
      const tribute = rnd1(Math.min(st.gdpB * 0.15 * ECON_FLOW_SCALE, st.treasuryB * 0.4));
      st.treasuryB = rnd1(st.treasuryB - tribute);
      lord.treasuryB = rnd1(lord.treasuryB + tribute);
      st.warPlan = lord.warPlan || null;
      Object.keys(lord.relations).forEach((oid) => {
        if (oid === st.id || !world.states[oid]) return;
        const lr = lord.relations[oid];
        if (!st.relations[oid]) return;
        if (st.relations[oid].status !== 'War') st.relations[oid].score = lr.score;
        if (lr.status === 'War' && st.relations[oid].status !== 'War' && !(st.truceUntil[oid] > world.tick) && world.states[oid].vassalOf !== st.vassalOf) {
          if (!(world.wars || []).some((w) => (w.attackerId === st.id || w.defenderId === st.id) && (w.attackerId === oid || w.defenderId === oid))) {
            setDiplomaticStatus(world, st.id, oid, 'War');
            logEvent(world, 'WAR', `⚔️ ${shortNameTh(st)} ในฐานะรัฐบริวารถูกเกณฑ์ร่วมสงครามกับ ${shortNameTh(world.states[oid])} ตามเจ้าอาณานิคม ${shortNameTh(lord)}`, st.id);
          }
        }
      });
      // independence bid
      if (st.stability > 72 && lord.stability < 38 && (world.tick - 5) % 90 === 0) {
        st.vassalOf = null;
        st.governmentType = st.preVassalGovernmentType || st.governmentType;
        logEvent(world, 'DIPLOMACY', `🗽 ${shortNameTh(st)} ประกาศเอกราชหลุดจากการเป็นประเทศราชของ ${shortNameTh(lord)} ที่กำลังง่อนแง่น`, st.id);
      }
    });
  }

  // -------------------------------------------------------------------------
  // FIELD ARMIES (tappable on the map) & WAR OPERATIONS
  // -------------------------------------------------------------------------
  function ensureFieldArmiesForWars(world) {
    ensureTrackers(world);
    const warIds = new Set((world.wars || []).filter((w) => isActiveWar(w)).map((w) => w.id));
    Object.values(world.fieldArmies).forEach((f) => {
      if (!warIds.has(f.warId) || !world.states[f.stateId]) {
        returnFieldArmyTroopsToCamp(world, f);
        delete world.fieldArmies[f.id];
      }
    });
    (world.wars || []).forEach((war) => {
      if (!isActiveWar(war)) return;
      [war.attackerId, war.defenderId].forEach((sid) => {
        const st = world.states[sid];
        if (!st || st.isExiled) return;
        const id = `FA_${war.id}_${sid}`;
        if (world.fieldArmies[id]) return;
        const camps = Object.values(world.camps).filter((c) => c.stateId === sid);
        const enemyId = sid === war.attackerId ? war.defenderId : war.attackerId;
        const enemy = world.states[enemyId];
        const ex = enemy && enemy.mapCenter ? enemy.mapCenter.x : 500;
        const ey = enemy && enemy.mapCenter ? enemy.mapCenter.y : 260;
        const home = camps.slice().sort((a, b) => Math.hypot(a.x - ex, a.y - ey) - Math.hypot(b.x - ex, b.y - ey))[0];
        const totalTroops = camps.reduce((s, c) => s + Math.max(0, finiteNum(c.troops, 0)), 0);
        const available = camps.reduce((s, c) => s + Math.max(0, finiteNum(c.troops, 0) - 500), 0);
        const targetDraw = Math.min(available, Math.round(clamp(totalTroops * 0.3, Math.min(available, 8000), 45000)));
        let drawn = 0;
        if (targetDraw > 0 && available > 0) {
          for (let i = 0; i < camps.length && drawn < targetDraw; i++) {
            const c = camps[i];
            const spare = Math.max(0, finiteNum(c.troops, 0) - 500);
            if (spare <= 0) continue;
            const take = i === camps.length - 1
              ? Math.min(spare, targetDraw - drawn)
              : Math.min(spare, Math.round(targetDraw * (spare / available)));
            if (take > 0) {
              c.troops -= take;
              drawn += take;
            }
          }
        }
        const troops = drawn;
        const sx = home ? home.x : st.mapCenter ? st.mapCenter.x : 500;
        const sy = home ? home.y : st.mapCenter ? st.mapCenter.y : 260;
        world.fieldArmies[id] = {
          id, name: `กองทัพสนามภาคสงคราม ${shortNameTh(st)} (${sid === war.attackerId ? 'ฝ่ายรุก' : 'ฝ่ายรับ'})`, stateId: sid, warId: war.id, role: sid === war.attackerId ? 'ATTACK' : 'DEFEND',
          x: sx, y: sy, homeX: sx, homeY: sy, troops, initialTroops: troops, homeCampId: home ? home.id : null, targetCityId: null,
          supplyPct: 100, mission: 'รวมพลที่ค่ายฐานทัพ'
        };
      });
    });
  }

  function updateFieldArmiesDaily(world) {
    Object.values(world.fieldArmies).forEach((f) => {
      const war = (world.wars || []).find((w) => w.id === f.warId);
      const st = world.states[f.stateId];
      if (!war || !isActiveWar(war) || !st) {
        returnFieldArmyTroopsToCamp(world, f);
        delete world.fieldArmies[f.id];
        return;
      }
      let target = null;
      if (f.role === 'ATTACK') {
        target = pickWarTargetCity(world, war);
        f.mission = target ? `รุกเข้าตี ${cityNameTh(target)} ของ ${shortNameTh(world.states[war.defenderId])}` : 'รอคำสั่งโจมตี';
      } else {
        const lost = Array.isArray(st.lostCities)
          ? st.lostCities.map((cid) => world.cities[cid]).filter((c) => c && c.stateId === war.attackerId)
          : Object.values(world.cities).filter((c) => c.originalOwnerId === f.stateId && c.stateId === war.attackerId);
        const mine = stateCities(world, f.stateId).filter((c) => c.isFrontline || c.isCapital);
        target = lost[0] || mine[0] || stateCities(world, f.stateId)[0] || null;
        f.mission = lost[0] ? `ตีโต้ชิง ${cityNameTh(lost[0])} คืน` : target ? `ตรึงกำลังป้องกัน ${cityNameTh(target)}` : 'ตั้งรับ';
      }
      if (target) {
        f.targetCityId = target.id;
        const dx = target.x - f.x;
        const dy = target.y - f.y;
        const d = Math.hypot(dx, dy);
        if (d > 10) {
          const step = Math.min(d - 8, 3);
          f.x = rnd1(f.x + (dx / d) * step);
          f.y = rnd1(f.y + (dy / d) * step);
          f.supplyPct = clamp(f.supplyPct - 0.12, 0, 100);
        } else {
          f.supplyPct = clamp(f.supplyPct - 0.05, 0, 100);
          f.mission += ' (ประชิดเมืองแล้ว)';
        }
      }
      const camp = f.homeCampId ? world.camps[f.homeCampId] : null;
      if (camp && world.tick % 10 === 0) f.supplyPct = clamp(f.supplyPct + Math.min(8, (camp.daysOfSupply || 20) / 5), 0, 100);
      if (camp && camp.stateId === f.stateId && world.tick % 5 === 0 && f.troops < f.initialTroops) {
        const draw = Math.min(40, f.initialTroops - f.troops, Math.max(0, finiteNum(camp.troops, 0) - 500));
        if (draw > 0) {
          camp.troops -= draw;
          f.troops += draw;
        }
      }
    });
  }

  function postBattleEffects(world, war, battle) {
    if (!battle || !war) return;
    const A = world.states[war.attackerId];
    const D = world.states[war.defenderId];
    if (!A || !D) return;
    const cas = battle.casualties || {};
    const kiaA = (cas.attacker && cas.attacker.kia) || 0;
    const kiaD = (cas.defender && cas.defender.kia) || 0;
    const attackerWon = /ฝ่ายรุก/.test(battle.result || '') && !/ต้านทาน/.test(battle.result || '');
    A.warExhaustion = rnd1(clamp(A.warExhaustion + 0.35 + kiaA / 2800 + (attackerWon ? 0 : 0.6), 0, 100));
    D.warExhaustion = rnd1(clamp(D.warExhaustion + 0.35 + kiaD / 2800 + (attackerWon ? 0.6 : 0), 0, 100));
    A.approval = clamp(rnd1((A.approval || 60) - Math.min(3.5, kiaA / 3500)), 5, 99);
    D.approval = clamp(rnd1((D.approval || 60) - Math.min(3.5, kiaD / 3500)), 5, 99);
    if (!war.casualtiesByState) war.casualtiesByState = {};
    war.casualtiesByState[A.id] = (war.casualtiesByState[A.id] || 0) + kiaA;
    war.casualtiesByState[D.id] = (war.casualtiesByState[D.id] || 0) + kiaD;
    const faA = world.fieldArmies[`FA_${war.id}_${A.id}`];
    const faD = world.fieldArmies[`FA_${war.id}_${D.id}`];
    if (faA) faA.troops = Math.max(0, faA.troops - Math.round(kiaA * 1.6));
    if (faD) faD.troops = Math.max(0, faD.troops - Math.round(kiaD * 1.6));
    const bc = battle.locationCityId && world.cities[battle.locationCityId];
    if (bc && attackerWon && bc.stateId === D.id) {
      bc.isFrontline = true;
      bc.threatLevel = 80;
    }
  }

  // defender counter-offensive: liberate lost cities first, then raid attacker's border cities
  function runCounterOffensives(world, rng) {
    (world.wars || []).slice().forEach((war) => {
      if (!isActiveWar(war)) return;
      const A = world.states[war.attackerId];
      const D = world.states[war.defenderId];
      if (!A || !D || !war.fronts || war.fronts.length === 0) return;
      const land = war.fronts.filter((f) => f.type && f.type.indexOf('land') === 0);
      const avg = (land.length ? land : war.fronts).reduce((s, f) => s + (f.controlPct || 50), 0) / (land.length || war.fronts.length);
      const potA = war.attackerPotential ? war.attackerPotential.totalPower : 1;
      const potD = war.defenderPotential ? war.defenderPotential.totalPower : 1;
      if (avg > 40 && potD <= potA * 1.12) return;
      if (world.tick - (war.lastCaptureTick || -99) < 18) return;
      if (!rng.chance(0.45)) return;
      // liberation of D's cities held by A
      const lost = Object.values(world.cities).filter((c) => c.originalOwnerId === D.id && c.stateId === A.id);
      if (lost.length > 0) {
        const c = lost.slice().sort((a, b) => a.assimilation - b.assimilation)[0];
        captureCity(world, c.id, D.id, war, { counter: true });
        land.forEach((f) => (f.controlPct = clamp(f.controlPct - 10, 5, 95)));
        return;
      }
      // counter-invasion of attacker's non-capital border city
      if (avg <= 25) {
        const mine = stateCities(world, A.id).filter((c) => !c.isCapital && !c.isOccupied);
        if (mine.length === 0) return;
        const from = world.fieldArmies[`FA_${war.id}_${D.id}`];
        const ox = from ? from.x : D.mapCenter.x;
        const oy = from ? from.y : D.mapCenter.y;
        const c = mine.slice().sort((a, b) => Math.hypot(a.x - ox, a.y - oy) - Math.hypot(b.x - ox, b.y - oy))[0];
        captureCity(world, c.id, D.id, war, { counter: true });
        land.forEach((f) => (f.controlPct = clamp(f.controlPct - 12, 5, 95)));
      }
    });
  }

  function runCarrierPatrols(world, rng) {
    Object.values(world.carriers).forEach((csg) => {
      if (csg.stationX === undefined) {
        csg.stationX = csg.x;
        csg.stationY = csg.y;
      }
      const st = world.states[csg.stateId];
      const wars = st ? getWarsOf(world, st.id) : [];
      if (wars.length > 0) {
        // PR-303: Evaluate coastal/strategic targets across ALL active wars
        let target = null;
        let enemyId = null;
        let bestScore = -1e9;
        for (let wi = 0; wi < wars.length; wi++) {
          const w = wars[wi];
          const eId = w.attackerId === st.id ? w.defenderId : w.attackerId;
          const eCities = stateCities(world, eId);
          for (let ci = 0; ci < eCities.length; ci++) {
            const c = eCities[ci];
            const dist = Math.hypot(c.x - csg.x, c.y - csg.y);
            const coastalBonus = (c.port || 0) >= 2 ? 40 : 0;
            const stratBonus = (c.strategicImportance || 50) * 0.5;
            const sc = coastalBonus + stratBonus - dist * 0.35;
            if (sc > bestScore) {
              bestScore = sc;
              target = c;
              enemyId = eId;
            }
          }
        }
        if (target) {
          const dx = target.x - csg.stationX;
          const dy = target.y - csg.stationY;
          const d = Math.max(1, Math.hypot(dx, dy));
          const stand = Math.min(d, 70);
          csg.targetX = Math.round(target.x - (dx / d) * stand);
          csg.targetY = Math.round(target.y - (dy / d) * stand);
          csg.currentMission = `ปิดล้อมทางทะเลและโจมตีชายฝั่ง ${shortNameTh(world.states[enemyId])}`;
          csg.posture = 'Blockade & Coastal Strike';
        }
      } else if (world.tick % 12 === 0) {
        csg.targetX = Math.round(csg.stationX + rng.int(-26, 26));
        csg.targetY = Math.round(csg.stationY + rng.int(-18, 18));
        csg.currentMission = 'ลาดตระเวนครองทะเลตามเส้นทางเดินเรือ (Sea Lane Patrol)';
        csg.posture = 'Sea Control & Strike Ready';
      }
    });
  }

  // -------------------------------------------------------------------------
  // REBELLION GATING (wrap the legacy spontaneous triggers)
  // -------------------------------------------------------------------------
  const _origFoundStateV160 = triggerNPCFoundNewState;
  triggerNPCFoundNewState = function (world, founderNpc, originCity) {
    ensureTrackers(world);
    const inTick = !!world._inTick160;
    const parent = founderNpc ? world.states[founderNpc.stateId] : null;
    const cities = parent ? stateCities(world, parent.id) : [];
    const target =
      originCity ||
      (founderNpc && founderNpc.assignedNodeId && world.cities[founderNpc.assignedNodeId]) ||
      cities.find((c) => !c.isCapital) ||
      cities[0];
    if (!target) return { ok: false, reason: 'ไม่พบเมืองฐานที่มั่น' };
    const existing = findExistingRebelAt(world, target);
    if (existing) {
      target.unrest = clamp((target.unrest || 0) + 5, 0, 100);
      existing.stability = Math.min(95, existing.stability + 1);
      return { ok: false, reason: `มีรัฐกบฏ "${shortNameTh(existing)}" ปักหลักอยู่ที่เมืองนี้แล้ว จึงเสริมกำลังฝ่ายเดิมแทนการตั้งรัฐซ้ำ`, existingStateId: existing.id };
    }
    if (target.stateId && String(target.stateId).startsWith('ST_')) return { ok: false, reason: 'เมืองนี้เป็นของรัฐกบฏอยู่แล้ว' };
    if (inTick) {
      if (world.tick < GRACE_TICKS_REBELLION) return { ok: false, reason: 'ยังอยู่ในช่วงปลอดกบฏช่วงต้นเกม' };
      ensureCityOccupationFields(world, target);
      if (!(parent && parent.stability < 20 && parent.approval < 25 && target.unrest > 85 && target.sustainedUnrestTicks >= 60)) {
        return { ok: false, reason: 'เงื่อนไขการแยกตัวยังไม่ครบ (เสถียรภาพ<20, ความนิยม<25, ความไม่สงบเมือง>85 ต่อเนื่อง)' };
      }
    }
    const res = _origFoundStateV160(world, founderNpc, originCity || target);
    if (res && res.ok && res.newState) {
      res.newState.parentStateId = parent ? parent.id : null;
      res.newState.foundedTick = world.tick;
      ensureStateWorldSystems(world, res.newState);
      const rc = world.cities[target.id];
      if (rc) {
        rc.originalOwnerId = res.newState.id;
        rc.isOccupied = false;
        rc.unrest = 20;
        rc.sustainedUnrestTicks = 0;
      }
      syncCityIndex(world);
    }
    return res;
  };

  const _origArmedRebellionV160 = triggerArmedRebellion;
  triggerArmedRebellion = function (world, rebelNpc) {
    if (world._inTick160) {
      if (world.tick < GRACE_TICKS_REBELLION) return { ok: false, reason: 'ยังอยู่ในช่วงปลอดกบฏช่วงต้นเกม' };
      const st = rebelNpc ? world.states[rebelNpc.stateId] : null;
      if (!st || !(st.stability < 35 || st.approval < 38)) return { ok: false, reason: 'รัฐยังมั่นคงพอ ไม่เกิดการลุกฮือ' };
    }
    return _origArmedRebellionV160(world, rebelNpc);
  };

  const _origCoupV160 = triggerMilitaryCoup;
  triggerMilitaryCoup = function (world, generalNpc) {
    ensureTrackers(world);
    const st = generalNpc ? world.states[generalNpc.stateId] : null;
    if (!st) return { ok: false, reason: 'ไม่พบรัฐ' };
    if (world._inTick160) {
      const crisis = st.stability < 25 || st.approval < 28 || ((st.budgetAllocation && st.budgetAllocation.military >= 0.40) && st.approval < 40) || (st.sovereignDebt?.inDebtCrisis && st.stability < 36) || ((st.militaryLoyalty ?? 80) < 48 && st.stability < 45);
      if (!crisis) return { ok: false, reason: 'รัฐยังไม่เข้าสู่วิกฤตการเมือง' };
      if (st._lastCoupTick !== undefined && ((world.tick || 0) - st._lastCoupTick) < 360) {
        return { ok: false, reason: 'เพิ่งเกิดความพยายามรัฐประหารเมื่อไม่นานมานี้' };
      }
    }
    const oldLeaderId = st.positions.HEAD_OF_STATE;
    const oldLeader = oldLeaderId ? world.npcs[oldLeaderId] : null;
    const wasJunta = /Junta|Military Council/i.test(st.governmentType || '') || st.regimeCategory === 'Military_Junta';
    if (wasJunta && world._inTick160) {
      return { ok: false, reason: 'เป็นรัฐบาลทหารอยู่แล้ว' };
    }
    const preGov = st.governmentType;
    const preRegCat = st.regimeCategory;
    const prePol = st.policy;
    const res = _origCoupV160(world, generalNpc);
    if (res && res.ok && res.success && oldLeader && oldLeader.id !== generalNpc.id) {
      if (!wasJunta) {
        st.preCoupGovernmentType = preGov;
        st.preCoupRegimeCategory = preRegCat;
        st.preCoupPolicy = prePol;
        oldLeader.alive = true;
        createPoliticalExile(world, st, oldLeader);
        if (st.politicalExile) st.politicalExile.previousRegimeCategory = preRegCat;
      } else if (st.politicalExile && st.politicalExile.active) {
        st.politicalExile.leaderName = st.politicalExile.leaderName;
      }
    }
    return res;
  };

  // AI-driven coup check with exile (spec 3.2)
  function runCoupWatch(world, rng) {
    Object.values(world.states).forEach((st) => {
      if (!st || st.isExiled || stateCities(world, st.id).length === 0) return;
      const macroStress = (st.sovereignDebt?.inDebtCrisis ? 1 : 0) + ((st.centralBank?.inflationPct || 2.5) > 12 ? 1 : 0) + ((st.sanctionedBy?.length || 0) >= 2 ? 1 : 0);
      const crisis = st.stability < 28 || st.approval < 28 || ((st.budgetAllocation && st.budgetAllocation.military >= 0.40) && st.approval < 40) || ((st.militaryLoyalty ?? 80) < 50 && st.stability < 42) || (macroStress >= 2 && st.stability < 40);
      if (!crisis) return;
      if (!rng.chance(0.12)) return;
      const cand = [st.positions.SUPREME_COMMANDER, st.positions.ARMY_CHIEF, st.positions.DEFENSE_MINISTER].map((id) => (id ? world.npcs[id] : null)).find((n) => n && n.alive && !n.retired && !((n.imprisonedUntilTick || 0) > (world.tick || 0)));
      if (!cand) return;
      triggerMilitaryCoup(world, cand);
    });
  }

  function runRebelGarbageCollection(world) {
    Object.values(world.states).forEach((st) => {
      if (!String(st.id).startsWith('ST_')) return;
      if (stateCities(world, st.id).length === 0) {
        absorbRebelState(world, st.id, st.parentStateId || null, 'ไม่เหลือดินแดน');
        return;
      }
      // parent recaptured capital
      const caps = stateCities(world, st.id);
      if (st.parentStateId && world.states[st.parentStateId] && (world.tick - (st.foundedTick || 0) > 360) && st.stability < 25 && st.treasuryB < 5 && caps.length <= 1) {
        absorbRebelState(world, st.id, st.parentStateId, 'ล้มเหลวทางเศรษฐกิจและกลับเข้ารวมกับรัฐแม่');
      }
    });
  }

  // -------------------------------------------------------------------------
  // R&D
  // -------------------------------------------------------------------------
  function orderRnDSurge(world, stateId, amountB, focusBranch) {
    ensureTrackers(world);
    const st = world.states[stateId];
    if (!st || st.isExiled) return { ok: false, reason: 'ไม่พบรัฐหรือรัฐไร้ดินแดน' };
    ensureStateWorldSystems(world, st);
    amountB = rnd1(Number(amountB) || 0);
    if (amountB <= 0) return { ok: false, reason: 'ระบุงบวิจัยให้มากกว่า 0' };
    if (st.treasuryB < amountB) return { ok: false, reason: `งบคงคลัง $${st.treasuryB}B ไม่พอ` };
    st.treasuryB = rnd1(st.treasuryB - amountB);
    st.industrialProfile.rndBudgetB = rnd1(st.industrialProfile.rndBudgetB + amountB * 0.05);
    const eff = 2.2 + (st.educationIndex || 70) / 100 + ((st.techBranches && st.techBranches.manufacturing) || 50) / 100;
    const gained = Math.round(amountB * eff);
    st.researchPoints = Math.round(st.researchPoints + gained);
    st.industrialProfile.lastSurgeTick = world.tick;
    st.industrialProfile.surgeCount++;
    let branch = focusBranch;
    if (!branch || !st.techBranches[branch]) {
      branch = Object.entries(st.techBranches).sort((a, b) => a[1] - b[1])[0][0];
    }
    const boost = Math.min(2, Math.max(1, Math.round(amountB / 40)));
    st.techBranches[branch] = clamp(st.techBranches[branch] + boost, 0, 99);
    logEvent(world, 'ECONOMIC', `🔬 ${shortNameTh(st)} สั่งทุ่มงบวิจัยพัฒนายุทโธปกรณ์พิเศษ $${amountB}B ได้แต้มวิจัย +${gained} และดันสาย${TECH_BRANCH_TH[branch]}ขึ้นเป็น ${st.techBranches[branch]}`, st.id);
    return { ok: true, gained, branch, amountB };
  }

  function spendResearchPoints(world, stateId, branch, points) {
    const st = world.states[stateId];
    if (!st) return { ok: false, reason: 'ไม่พบรัฐ' };
    ensureStateWorldSystems(world, st);
    if (!st.techBranches[branch]) return { ok: false, reason: 'ไม่พบสายเทคโนโลยี' };
    points = clamp(Math.round(points || 1), 1, 5);
    const lvl = st.techBranches[branch];
    const cost = Math.round(points * (8 + lvl * 0.25));
    if (lvl >= 99) return { ok: false, reason: 'สายนี้ถึงขีดสุดแล้ว' };
    if (st.researchPoints < cost) return { ok: false, reason: `แต้มวิจัยไม่พอ (ต้องใช้ ${cost})` };
    st.researchPoints -= cost;
    st.techBranches[branch] = clamp(lvl + points, 0, 99);
    return { ok: true, branch, newLevel: st.techBranches[branch], cost };
  }

  const DOMESTIC_MODEL_POOL = [
    { cat: 'tank', branch: 'landSystems', suffix: 'รถถังหลักรุ่นพัฒนาในประเทศ', prefix: 'MBT' },
    { cat: 'fighter', branch: 'aerospace', suffix: 'เครื่องบินขับไล่ยุคใหม่', prefix: 'FX' },
    { cat: 'missile', branch: 'missiles', suffix: 'ขีปนาวุธพิสัยไกลนำวิถี', prefix: 'MSL' },
    { cat: 'drone', branch: 'roboticsUav', suffix: 'โดรนรบฝูงอัจฉริยะ', prefix: 'UAV' },
    { cat: 'ship', branch: 'navalEngineering', suffix: 'เรือฟริเกตสเตลท์', prefix: 'FFG' },
    { cat: 'radar', branch: 'radarSensors', suffix: 'เรดาร์ AESA ป้องกันภัยทางอากาศ', prefix: 'RDR' }
  ];
  function designDomesticModel(world, stateId, cat) {
    const st = world.states[stateId];
    if (!st) return { ok: false, reason: 'ไม่พบรัฐ' };
    ensureStateWorldSystems(world, st);
    const tpl = DOMESTIC_MODEL_POOL.find((t) => t.cat === cat) || DOMESTIC_MODEL_POOL[0];
    const cost = 120;
    if (st.researchPoints < cost) return { ok: false, reason: `ต้องใช้แต้มวิจัย ${cost}` };
    if (st.techBranches[tpl.branch] < 45) return { ok: false, reason: `สาย${TECH_BRANCH_TH[tpl.branch]}ต่ำกว่า 45 ยังออกแบบไม่ได้` };
    st.researchPoints -= cost;
    const n = st.industrialProfile.domesticModelsCreated.length + 1;
    const model = { id: `DM_${st.id}_${n}`, name: `${st.shortName}-${tpl.prefix}${n}0 (${tpl.suffix})`, category: tpl.cat, branch: tpl.branch, tick: world.tick, bonus: 0.02 };
    st.industrialProfile.domesticModelsCreated.push(model);
    logEvent(world, 'ECONOMIC', `🛠️ ${shortNameTh(st)} เปิดตัว ${model.name} ผลงานออกแบบในประเทศ ทำให้กองทัพมีศักยภาพเพิ่มขึ้น`, st.id);
    return { ok: true, model };
  }

  function techMultiplier(st) {
    if (!st || !st.techBranches) return 1;
    const vals = Object.values(st.techBranches).filter((v) => Number.isFinite(v));
    if (vals.length === 0) return 1;
    const avg = vals.reduce((a, b) => a + b, 0) / vals.length;
    const models = st.industrialProfile ? st.industrialProfile.domesticModelsCreated.length : 0;
    return clamp(0.88 + (avg - 50) / 50 * 0.18 + models * 0.02, 0.85, 1.35);
  }

  const _origCalcPotentialV160 = calculateStateCombatPotential;
  calculateStateCombatPotential = function (world, stateId) {
    const p = _origCalcPotentialV160(world, stateId);
    const st = world.states[stateId];
    if (!st) return p;
    const mult = techMultiplier(st) * (st.isExiled ? 0 : 1);
    p.techMultiplierPct = Math.round(mult * 100);
    p.landPower = Math.round(p.landPower * mult);
    p.airPower = Math.round(p.airPower * mult);
    p.navalPower = Math.round(p.navalPower * mult);
    p.totalPower = p.landPower + p.airPower + p.navalPower;
    return p;
  };

  function runRnDCycle(world) {
    Object.values(world.states).forEach((st) => {
      if (st.isExiled) return;
      ensureStateWorldSystems(world, st);
      const edu = (st.educationIndex || 70) / 80;
      const gdp = Math.max(5, finiteNum(st.gdpB, 50));
      st.industrialProfile.rndBudgetB = rnd1(Math.max(1.0, Math.sqrt(gdp) * 0.45 * (0.6 + (st.budgetAllocation?.education || 0.2) * 2)));
      st.researchPoints = Math.min(999, Math.round(finiteNum(st.researchPoints, 0) + st.industrialProfile.rndBudgetB * 0.45 * edu + 1));
    });
  }

  function runAutonomousRnD(world, st, rng) {
    ensureStateWorldSystems(world, st);
    const techVals = Object.values(st.techBranches || {}).filter((v) => Number.isFinite(v));
    const avgTech = techVals.length > 0 ? techVals.reduce((a, b) => a + b, 0) / techVals.length : 60;
    const inWar = getWarsOf(world, st.id).length > 0;
    const hostile = Object.values(st.relations).some((r) => r.status === 'Hostile');
    const healthy = st.treasuryB > Math.max(60, st.gdpB * 0.05);
    if ((inWar || hostile || healthy) && (st.researchPoints || 0) < 250 && avgTech < 95 && st.treasuryB >= 40 && world.tick - st.industrialProfile.lastSurgeTick > 90) {
      const amount = rnd1(Math.min(st.treasuryB * (inWar ? 0.06 : 0.03), st.gdpB * 0.01 + 5));
      if (amount >= 2) {
        let focus = null;
        if (inWar) focus = rng.pick(['landSystems', 'missiles', 'aerospace', 'radarSensors', 'roboticsUav']);
        orderRnDSurge(world, st.id, amount, focus);
      }
    }
    // spend points
    let guard = 0;
    while (st.researchPoints >= 30 && guard++ < 4) {
      const branch = Object.entries(st.techBranches).sort((a, b) => a[1] - b[1])[rng.int(0, 3)][0];
      const r = spendResearchPoints(world, st.id, branch, rng.int(1, 3));
      if (!r.ok) break;
    }
    if (st.researchPoints >= 160 && rng.chance(0.25)) {
      const t = rng.pick(DOMESTIC_MODEL_POOL);
      designDomesticModel(world, st.id, t.cat);
    }
  }

  // -------------------------------------------------------------------------
  // AUTONOMOUS AI SANDBOX
  // -------------------------------------------------------------------------
  function getPowerCached(world, id) {
    if (!world._powerCache || world.tick - world._powerCache.tick >= 20) world._powerCache = { tick: world.tick, map: {} };
    const m = world._powerCache.map;
    if (m[id] === undefined) m[id] = Math.max(1, calculateStateCombatPotential(world, id).totalPower);
    return m[id];
  }

  function alliesOf(world, id) {
    const set = new Set();
    (world.alliances || []).forEach((a) => {
      if (a.members.includes(id)) a.members.forEach((m) => m !== id && set.add(m));
    });
    Object.keys((world.states[id] && world.states[id].relations) || {}).forEach((o) => {
      if (world.states[id].relations[o].status === 'Alliance') set.add(o);
    });
    return Array.from(set).filter((x) => world.states[x] && !world.states[x].isExiled);
  }

  function canDeclareWar(world, A, B) {
    if (!A || !B || A.id === B.id || A.isExiled || B.isExiled) return false;
    if (A.vassalOf || A.vassalOf === B.id || B.vassalOf === A.id) return false;
    if ((A.truceUntil && A.truceUntil[B.id] > world.tick) || (B.truceUntil && B.truceUntil[A.id] > world.tick)) return false;
    const r = relOf(world, A.id, B.id);
    if (r.status === 'War' || r.status === 'Alliance') return false;
    return true;
  }

  function aiDeclareWar(world, A, B, reason, rng) {
    if (!canDeclareWar(world, A, B)) return false;
    A.warPlan = { targetId: B.id, since: world.tick, reason };
    world.yearStats.warsStarted++;
    world.totalAIWars = (world.totalAIWars || 0) + 1;
    setDiplomaticStatus(world, A.id, B.id, 'War');
    logEvent(world, 'WAR', `⚔️ ${shortNameTh(A)} ประกาศสงครามกับ ${shortNameTh(B)} — ${reason}`, A.id);
    // alliances: allies of both sides decide via Human Core Head of State (Wave 2: strict Vacant Head guard + betrayal memory on abandonment!)
    const decideAllyJoin = (alId, enemyState, callerState) => {
      const allyHead = Object.values(world.npcs || {}).find((n) => n && n.stateId === alId && n.positionId === 'HEAD_OF_STATE' && n.alive !== false && n.positionId !== 'RETIRED');
      if (!allyHead) return false; // Vacant Head of State cannot enter wars autonomously!
      if (typeof evaluateOptionsV310 === 'function') {
        const jRes = evaluateOptionsV310(world, allyHead, 'diplomacy', [
          { id: 'ally.join_war', labelTh: 'เข้าร่วมสงครามเคียงข้างพันธมิตร', baseScore: 52, salience: 74, appeals: { order: 18, prosperity: -22, glory: 26, kin: 24, justice: 14, autonomy: 6, ideology: 10, legacy: 18 }, tags: { risk: 65, force: 80, public: 1, years: 1 }, targets: [enemyState.id], relievesDrives: { honor: 35, security: 25, belonging: 25 } },
          { id: 'ally.stay_neutral', labelTh: 'รักษาความเป็นกลางไม่ส่งกำลังร่วมศึก', baseScore: 50, salience: 70, appeals: { order: 12, prosperity: 28, glory: -18, kin: -14, justice: -6, autonomy: 18, ideology: 0, legacy: -6 }, tags: { risk: 15, force: 0, public: 1, years: 1 }, violatesRedLines: ['NEVER_ABANDON_ALLIES'], isStatusQuo: true, relievesDrives: { wealth: 30, security: 22 } }
        ], rng, { noWait: true });
        const joined = Boolean(jRes && jRes.actionId === 'ally.join_war');
        if (!joined && callerState && callerState.positions?.HEAD_OF_STATE && typeof addMindMemoryV310 === 'function') {
          const callerHead = world.npcs[callerState.positions.HEAD_OF_STATE];
          if (callerHead && callerHead.alive) {
            addMindMemoryV310(world, callerHead, {
              type: 'betrayal',
              importance: 76,
              actorIds: [alId],
              valueTags: ['kin', 'glory', 'order'],
              text: `${shortNameTh(world.states[alId])} ทอดทิ้งไม่ส่งกำลังเข้าร่วมศึกเคียงข้าง ${shortNameTh(callerState)}`
            });
          }
        }
        return joined;
      }
      return false;
    };
    alliesOf(world, A.id).forEach((al) => {
      const AS = world.states[al];
      if (al !== B.id && canDeclareWar(world, AS, B) && getWarsOf(world, al).length < 2 && decideAllyJoin(al, B, A)) {
        setDiplomaticStatus(world, al, B.id, 'War');
        logEvent(world, 'WAR', `🛡️ ${shortNameTh(AS)} เข้าร่วมสงครามฝ่าย ${shortNameTh(A)} ตามพันธสัญญากลุ่มพันธมิตร`, al);
      }
    });
    alliesOf(world, B.id).forEach((al) => {
      const AS = world.states[al];
      if (al !== A.id && canDeclareWar(world, AS, A) && getWarsOf(world, al).length < 2 && decideAllyJoin(al, A, B)) {
        setDiplomaticStatus(world, al, A.id, 'War');
        logEvent(world, 'WAR', `🛡️ ${shortNameTh(AS)} ส่งกำลังช่วย ${shortNameTh(B)} ต่อต้านการรุกรานของ ${shortNameTh(A)}`, al);
      }
    });
    return true;
  }

  function warDesire(world, A, B) {
    const r = relOf(world, A.id, B.id);
    let d = 0;
    const reasons = [];
    if (r.score < 28 || r.status === 'Hostile') {
      d += r.score <= 15 ? 0.65 : 0.5;
      reasons.push('ความสัมพันธ์ทางการทูตล่มสลาย');
    }
    const ratio = getPowerCached(world, A.id) / getPowerCached(world, B.id);
    if (['Expansionist', 'Militarist', 'Aggressive'].includes(A.policy) && ratio > 1.25) {
      d += 0.35 + (A.policy === 'Aggressive' ? 0.15 : 0);
      reasons.push('นโยบายขยายอำนาจและได้เปรียบทางทหาร');
    }
    const sa = A.strategicResources || {};
    const sb = B.strategicResources || {};
    if (sa.oil < 25 && sb.oil >= 70) {
      d += 0.25;
      reasons.push('ขาดแคลนน้ำมันและหมายตาแหล่งพลังงานของอีกฝ่าย');
    }
    if (sa.semiconductors < 25 && sb.semiconductors >= 70) {
      d += 0.25;
      reasons.push('ขาดแคลนเซมิคอนดักเตอร์');
    }
    const lostToB = Array.isArray(A.lostCities)
      ? A.lostCities.reduce((acc, cid) => acc + (world.cities[cid] && world.cities[cid].stateId === B.id ? 1 : 0), 0)
      : Object.values(world.cities).filter((c) => c.originalOwnerId === A.id && c.stateId === B.id).length;
    if (lostToB > 0) {
      d += 0.7;
      reasons.push(`ทวงคืนดินแดนเดิม ${lostToB} เมืองที่ตกอยู่ใต้การยึดครอง`);
    }
    if (['Defensive', 'Peace-oriented', 'Isolationist', 'Diplomatic'].includes(A.policy)) d *= 0.4;
    const bAllies = alliesOf(world, B.id).reduce((s, x) => s + getPowerCached(world, x), 0);
    if (bAllies > getPowerCached(world, A.id) * 1.1) d *= 0.5;
    if (B.nuclear && B.nuclear.warheads > 0 && !(A.nuclear && A.nuclear.warheads > 0)) d *= 0.3;
    if (ratio < 0.6 && lostToB === 0) d *= 0.3;
    return { d, reason: reasons.join(' / ') };
  }

  function runAutonomousStateAI(state, world) {
    if (!state || state.isExiled) return { acted: false };
    ensureTrackers(world);
    ensureStateWorldSystems(world, state);
    if (state.strategicResources === undefined) ensureStateStrategicResources(world, state);
    const rng = new SeededRNG(world.seed + world.tick * 131 + hashStr(state.id));
    const acted = [];
    // 1) war declaration
    const activeGlobal = (world.wars || []).filter((w) => w.status === 'War').length;
    if (!state.vassalOf && world.tick >= 270 && world.tick - (world.lastWarDeclTick || -99) >= 30 && getWarsOf(world, state.id).length < 2 && activeGlobal < 6 && state.warExhaustion < 40) {
      let best = null;
      Object.values(world.states).forEach((B) => {
        if (!canDeclareWar(world, state, B)) return;
        const w = warDesire(world, state, B);
        if (w.d >= 0.45 && (!best || w.d > best.d)) best = { B, d: w.d, reason: w.reason };
      });
      if (best && rng.chance(Math.min(0.75, 0.25 + best.d * 0.45))) {
        const warOpts = [
          {
            id: 'diplomacy.declare_war',
            module: 'diplomacy',
            labelTh: `เปิดศึกต่อ ${shortNameTh(best.B)} (${best.reason})`,
            baseScore: Math.round(best.d * 70),
            salience: Math.min(92, Math.round(45 + best.d * 40)),
            appeals: { order: 14, prosperity: -28, glory: 36, kin: 10, justice: -12, autonomy: 20, ideology: 14, legacy: 26 },
            tags: { risk: 74, force: 92, corrupt: 0, impulse: 35, public: 1, years: 1, habitId: 'diplomacy.declare_war' },
            targets: [best.B.id],
            identity: 'soldier',
            relievesDrives: { honor: 40, power: 30, vengeance: 36 }
          },
          {
            id: 'diplomacy.deter_wait',
            module: 'diplomacy',
            labelTh: `ยับยั้งชั่งใจและกดดันทางการทูตต่อ ${shortNameTh(best.B)}`,
            baseScore: 42,
            salience: 64,
            appeals: { order: 20, prosperity: 26, glory: -12, kin: 10, justice: 14, autonomy: 8, ideology: 4, legacy: 4 },
            tags: { risk: 18, force: 10, corrupt: 0, impulse: 0, public: 1, years: 2, habitId: 'diplomacy.deter_wait' },
            targets: [best.B.id],
            isStatusQuo: true,
            relievesDrives: { wealth: 30, security: 25 }
          }
        ];
        // Wave 2: Fixed inverted Prospect Framing (lostCities, NOT occupiedCities!) & zero Ghost War Decisions
        const council = typeof evaluateStateCouncilV310 === 'function'
          ? evaluateStateCouncilV310(world, state, 'war', warOpts, rng, { noWait: true, inLossFrame: (state.lostCities || []).length > 0 || state.stability < 45 })
          : { actionId: rng.chance(Math.min(0.5, best.d * 0.4)) ? 'diplomacy.declare_war' : 'diplomacy.deter_wait', vacantHead: false };
        if (council && !council.vacantHead && council.actionId === 'diplomacy.declare_war') {
          if (aiDeclareWar(world, state, best.B, best.reason, rng)) {
            acted.push('war');
            world.lastWarDeclTick = world.tick;
            if (typeof observeOutcomeV310 === 'function') {
              const warLeaders = [council.headId, state.positions?.SUPREME_COMMANDER].filter(Boolean);
              for (let wl = 0; wl < warLeaders.length; wl++) {
                const wNpc = world.npcs[warLeaders[wl]];
                if (wNpc && wNpc.alive) {
                  observeOutcomeV310(world, wNpc, {
                    actionId: 'diplomacy.declare_war',
                    openCommitment: { id: `WAR_${state.id}_${best.B.id}`, public: true },
                    actors: [best.B.id]
                  }, rng);
                }
              }
            }
          }
        }
      }
    }
    // 2) diplomacy: alliance against common threat
    if (rng.chance(0.2) && !state.vassalOf) {
      const others = Object.values(world.states).filter((o) => o.id !== state.id && !o.isExiled && relOf(world, state.id, o.id).score >= 70 && relOf(world, state.id, o.id).status !== 'War');
      const partner = rng.pick(others);
      if (partner && relOf(world, state.id, partner.id).status !== 'Alliance') {
        const threat = Object.values(world.states).find((t) => t.id !== state.id && t.id !== partner.id && !t.isExiled && relOf(world, state.id, t.id).score < 38 && relOf(world, partner.id, t.id).score < 42);
        if (threat) {
          setDiplomaticStatus(world, state.id, partner.id, 'Alliance');
          const existing = (world.alliances || []).find((a) => a.members.includes(state.id) || a.members.includes(partner.id));
          if (existing) {
            [state.id, partner.id].forEach((m) => !existing.members.includes(m) && existing.members.push(m));
          } else {
            world.alliances.push({ id: 'ALLIANCE_AI_' + (++world.nextId), name: `พันธมิตรต้านภัย${shortNameTh(threat)} (${state.shortName}-${partner.shortName})`, type: 'Collective Defense', category: 'MILITARY_DEFENSE', members: [state.id, partner.id], foundedYear: world.year, cohesion: 78 });
          }
          logEvent(world, 'DIPLOMACY', `🤝 ${shortNameTh(state)} และ ${shortNameTh(partner)} ผนึกกำลังเป็นพันธมิตรทางทหารเพื่อคานอำนาจ ${shortNameTh(threat)}`, state.id);
          acted.push('alliance');
        }
      }
    }
    // 3) sanctions against states occupying others / aggressors
    if (rng.chance(0.15)) {
      const aggressor = Object.values(world.states).find((o) => o.id !== state.id && !o.isExiled && (o.occupiedCities || []).length >= 2 && relOf(world, state.id, o.id).score < 50 && !(o.sanctionedBy || []).includes(state.id));
      if (aggressor) {
        if (typeof imposeTradeMeasureV230 === 'function') {
          imposeTradeMeasureV230(world, state.id, aggressor.id, 3, 'WAR_AGGRESSION');
        } else {
          aggressor.sanctionedBy.push(state.id);
        }
        aggressor.gdpB = rnd1(Math.max(5, aggressor.gdpB * 0.998));
        logEvent(world, 'DIPLOMACY', `⛔ ${shortNameTh(state)} ประกาศคว่ำบาตรเศรษฐกิจ ${shortNameTh(aggressor)} จากการยึดครองดินแดนผู้อื่น`, state.id);
        acted.push('sanction');
      }
    }
    // 4) arms deals when threatened
    const threatened = getWarsOf(world, state.id).length > 0 || Object.values(state.relations).some((r) => r.status === 'Hostile');
    if (threatened && world.tick - state.lastArmsDealTick > 120 && state.treasuryB > 80) {
      const res = executeInternationalArmsDeal(world, state.id);
      state.lastArmsDealTick = world.tick;
      if (state.strategicResources) state.strategicResources.lastArmsDealTick = world.tick;
      if (res && res.ok) acted.push('arms');
    }
    // 5) R&D
    runAutonomousRnD(world, state, rng);
    return { acted: acted.length > 0, actions: acted };
  }

  function runDiplomacyDrift(world, rng) {
    const ids = Object.keys(world.states).filter((id) => !world.states[id].isExiled);
    const occPairMap = {};
    const allCities = Object.values(world.cities);
    for (let k = 0; k < allCities.length; k++) {
      const c = allCities[k];
      if (c && c.originalOwnerId && c.originalOwnerId !== c.stateId) {
        const key = c.originalOwnerId < c.stateId ? c.originalOwnerId + "_" + c.stateId : c.stateId + "_" + c.originalOwnerId;
        occPairMap[key] = (occPairMap[key] || 0) + 1;
      }
    }
    for (let i = 0; i < ids.length; i++) {
      for (let j = i + 1; j < ids.length; j++) {
        const A = world.states[ids[i]];
        const B = world.states[ids[j]];
        const ra = A.relations[B.id];
        const rb = B.relations[A.id];
        if (!ra || !rb || ra.status === 'War') continue;
        let s = ra.score;
        // PR-303: Compute dynamic diplomatic equilibrium from real treaties, trade, sanctions & regime alignment
        const isTradePartner = (A.tradePartners || []).includes(B.id) || (B.tradePartners || []).includes(A.id);
        const isSanctionedPair = (A.sanctionedBy || []).includes(B.id) || (B.sanctionedBy || []).includes(A.id);
        const sameRegime = A.regimeCategory && A.regimeCategory === B.regimeCategory;
        const hasTreaty = (world.summitV230?.treaties || []).some((tr) => tr && tr.status === 'ACTIVE' && ((tr.stateAId === A.id && tr.stateBId === B.id) || (tr.stateAId === B.id && tr.stateBId === A.id)));
        let eq = 50 + (ra.status === 'Alliance' ? 24 : 0) + (isTradePartner ? 8 : 0) + (hasTreaty ? 9 : 0) + (sameRegime ? 5 : -4) - (isSanctionedPair ? 22 : 0);
        eq = clamp(eq, 15, 92);
        s += (eq - s) * 0.035;
        const aggro = (['Expansionist', 'Militarist', 'Aggressive'].includes(A.policy) ? 1 : 0) + (['Expansionist', 'Militarist', 'Aggressive'].includes(B.policy) ? 1 : 0);
        const near = A.mapCenter && B.mapCenter && Math.hypot(A.mapCenter.x - B.mapCenter.x, A.mapCenter.y - B.mapCenter.y) < 160;
        if (rng.chance(0.022 + aggro * 0.016 + (near ? 0.012 : 0))) {
          const hit = rng.int(6, 14) + aggro * 3;
          s -= hit;
          if (rng.chance(0.35)) {
            const kinds = ['เหตุปะทะกันที่ชายแดน', 'ข้อพิพาทน่านน้ำและเกาะแก่ง', 'เหตุจารกรรมและสายลับ', 'วิกฤตการค้าและภาษีศุลกากร', 'การซ้อมรบประชิดชายแดน'];
            logEvent(world, 'DIPLOMACY', `📉 ${rng.pick(kinds)} ระหว่าง ${shortNameTh(A)} กับ ${shortNameTh(B)} ทำให้ความสัมพันธ์เสื่อมลง`, A.id);
          }
        }
        const occGrudge = occPairMap[A.id < B.id ? A.id + "_" + B.id : B.id + "_" + A.id] || 0;
        if (occGrudge > 0) s -= 0.6 * occGrudge;
        s = clamp(s, 0, 100);
        ra.score = rb.score = rnd1(s);
        if (ra.status === 'Peace' && s < 28) ra.status = rb.status = 'Hostile';
        else if (ra.status === 'Hostile' && s >= 42) ra.status = rb.status = 'Peace';
        else if (ra.status === 'Truce' && s >= 50) ra.status = rb.status = 'Peace';
      }
    }
  }

  // -------------------------------------------------------------------------
  // ECONOMY, DISASTERS, ERAS & ANNUAL DIGEST (narrative layer)
  // -------------------------------------------------------------------------
  function runEconomyCycle(world) {
    Object.values(world.states).forEach((st) => {
      if (st.isExiled) return;
      const infra = (st.budgetAllocation && st.budgetAllocation.infrastructure) || 0.28;
      const wars = getWarsOf(world, st.id);
      const warCount = wars.length;
      const infDrag = Math.max(0, (finiteNum(st.centralBank?.inflationPct, 2.5) - 4.5) * 0.00045);
      const taxDrag = (finiteNum(st.taxRate, 0.22) - 0.22) * 0.012;
      const scMod = (finiteNum(st.supplyChainHealthPct, 92) - 85) * 0.00018;
      const adminDrag = Math.max(0, (finiteNum(st.adminBurden, 15) - 30) * 0.00008);
      const techBoost = (techMultiplier(st) - 1) * 0.003;
      const debtCrisisDrag = st.sovereignDebt?.inDebtCrisis ? 0.004 : 0;
      const cityMod = finiteNum(st._cityEconomyDeltaMod, 0);
      const g = clamp(
        0.0020 * (st.stability / 80) * (0.7 + infra) + scMod + techBoost + cityMod
        - (warCount * 0.0018) - infDrag - taxDrag - adminDrag - debtCrisisDrag
        - (st.sanctionedBy ? st.sanctionedBy.length * 0.00025 : 0),
        -0.025,
        0.012
      );
      st.gdpB = rnd1(Math.max(5, st.gdpB * (1 + g)));
      // gentle stability healing so peaceful healthy nations do not drift into collapse
      const econPress = finiteNum(st.politicalPressures?.economicPressure, 25);
      const infPct = finiteNum(st.centralBank?.inflationPct, 2.5);
      if (warCount === 0 && st.warExhaustion < 20 && !st.sovereignDebt?.inDebtCrisis && econPress < 55 && infPct < 10) {
        st.stability = rnd1(Math.min(88, st.stability + (st.stability < 70 ? 0.6 : 0.1)));
        st.approval = rnd1(Math.min(85, st.approval + (st.approval < 65 ? 0.4 : 0.05)));
      } else if (st.sovereignDebt?.inDebtCrisis || infPct >= 14 || econPress >= 68) {
        st.stability = rnd1(Math.max(8, st.stability - 0.5));
        st.approval = rnd1(Math.max(8, st.approval - 0.6));
      }
    });
  }

  const DISASTERS = [
    { t: 'แผ่นดินไหวรุนแรง', gdp: -0.012, stab: -2.5, apr: -1, icon: '🌋' },
    { t: 'อุทกภัยครั้งใหญ่', gdp: -0.008, stab: -1.5, apr: -1.5, icon: '🌊' },
    { t: 'ภัยแล้งยาวนานและวิกฤตอาหาร', gdp: -0.006, stab: -2, apr: -2, icon: '🏜️' },
    { t: 'โรคระบาดครั้งใหม่', gdp: -0.015, stab: -3, apr: -2, icon: '🦠' },
    { t: 'วิกฤตตลาดการเงินและหุ้นตกหนัก', gdp: -0.02, stab: -2, apr: -3, icon: '📉' },
    { t: 'ยุคทองแห่งนวัตกรรมและเศรษฐกิจเฟื่องฟู', gdp: 0.02, stab: 2, apr: 3, icon: '✨' },
    { t: 'ค้นพบแหล่งทรัพยากรขนาดใหญ่', gdp: 0.015, stab: 1, apr: 1.5, icon: '⛏️' },
    { t: 'เทศกาลวัฒนธรรมและการฟื้นฟูศิลปะระดับโลก', gdp: 0.005, stab: 1.5, apr: 3, icon: '🎭' }
  ];
  function runRandomEvents(world, rng) {
    if (!rng.chance(0.2)) return;
    const live = Object.values(world.states).filter((s) => !s.isExiled);
    const st = rng.pick(live);
    const ev = rng.pick(DISASTERS);
    if (!st || !ev) return;
    st.gdpB = rnd1(Math.max(5, st.gdpB * (1 + ev.gdp)));
    st.stability = rnd1(clamp(st.stability + ev.stab, 3, 98));
    st.approval = rnd1(clamp(st.approval + ev.apr, 3, 98));
    const city = rng.pick(stateCities(world, st.id));
    if (ev.gdp < 0) world.yearStats.disasters++;
    logEvent(world, ev.gdp < 0 ? 'DISASTER' : 'ECONOMIC', `${ev.icon} ${ev.t}เกิดขึ้นที่${city ? ' ' + cityNameTh(city) : ''} ของ ${shortNameTh(st)} ${ev.gdp < 0 ? `สร้างความเสียหายต่อเศรษฐกิจ (${(ev.gdp * 100).toFixed(1)}%) และกระทบขวัญกำลังใจประชาชน` : `ช่วยเสริมเศรษฐกิจ (+${(ev.gdp * 100).toFixed(1)}%) และความนิยมรัฐบาล`}`, st.id, city ? { cityId: city.id } : {});
  }

  function updateEra(world) {
    const wars = (world.wars || []).filter((w) => w.status === 'War').length;
    const exiles = Object.values(world.exileGovernments).filter((e) => e.active).length;
    let era = 'ยุคสันติภาพเปราะบาง';
    if (wars >= 4 || exiles >= 2) era = 'ยุคมหาสงครามและการล่มสลายของรัฐ';
    else if (wars >= 2) era = 'ยุคศึกชิงอำนาจ';
    else if (wars === 1) era = 'ยุคสงครามเฉพาะภูมิภาค';
    else if (Object.values(world.states).some((s) => s.vassalOf)) era = 'ยุคจักรวรรดิและรัฐบริวาร';
    if (era !== world.eraName) {
      logEvent(world, 'WORLD', `📜 [เปลี่ยนยุคสมัย] โลกก้าวเข้าสู่ "${era}" (จากเดิม ${world.eraName})`, null);
      world.eraName = era;
    }
  }

  function generateAnnualDigest(world) {
    const ys = world.yearStats;
    const live = Object.values(world.states).filter((s) => !s.isExiled);
    const top = live.slice().sort((a, b) => b.gdpB - a.gdpB).slice(0, 3).map((s) => `${s.flag || ''}${shortNameTh(s)} ($${Math.round(s.gdpB).toLocaleString()}B)`).join(' • ');
    const bigWar = (world.wars || []).filter((w) => w.status === 'War').slice(0, 2).map((w) => w.name).join(', ');
    const power = live.slice().sort((a, b) => getPowerCached(world, b.id) - getPowerCached(world, a.id))[0];
    const exiles = Object.values(world.exileGovernments).filter((e) => e.active).length;
    const occupied = Object.values(world.cities).filter((c) => c.isOccupied).length;
    const text = `📖 [สรุปพงศาวดารประจำปี ค.ศ. ${world.year - 1}] ${world.eraName} — มหาอำนาจเศรษฐกิจ: ${top}; กองทัพแข็งแกร่งสุด: ${power ? shortNameTh(power) : '-'}. ปีที่ผ่านมามีสงครามเกิดใหม่ ${ys.warsStarted} ครั้ง สิ้นสุด ${ys.warsEnded} ครั้ง เมืองเปลี่ยนมือ ${ys.citiesChanged} แห่ง จลาจลในดินแดนยึดครอง ${ys.riots} ครั้ง รัฐประหาร ${ys.coups} ครั้ง ภัยพิบัติ ${ys.disasters} ครั้ง${bigWar ? `; สงครามที่ยังลุกไหม้: ${bigWar}` : '; ไม่มีสงครามใหญ่คาราคาซัง'}. ขณะนี้มีเมืองถูกยึดครอง ${occupied} แห่ง และรัฐบาลพลัดถิ่น ${exiles} คณะ`;
    world.digests.unshift({ year: world.year - 1, text, era: world.eraName });
    if (world.digests.length > 40) world.digests.length = 40;
    logEvent(world, 'DIGEST', text, null);
    world.yearStats = { citiesChanged: 0, warsStarted: 0, warsEnded: 0, coups: 0, exiles: 0, disasters: 0, riots: 0 };
  }

  // -------------------------------------------------------------------------
  // HOOKS: diplomacy lock, tick pipeline, new game, migration
  // -------------------------------------------------------------------------
  const _origSetDipV160 = setDiplomaticStatus;
  setDiplomaticStatus = function (world, a, b, status) {
    ensureTrackers(world);
    const A = world.states[a];
    const B = world.states[b];
    if (status === 'War' && A && B) {
      if (!world.allowTruceBreak && ((A.truceUntil && A.truceUntil[b] > world.tick) || (B.truceUntil && B.truceUntil[a] > world.tick))) {
        logEvent(world, 'DIPLOMACY', `📜 สนธิสัญญาสงบศึกระหว่าง ${shortNameTh(A)} และ ${shortNameTh(B)} ยังมีผล — ห้ามประกาศสงครามซ้ำจนกว่าจะพ้นช่วงล็อก`, a);
        return { ok: false, blocked: true, reason: 'truce_locked' };
      }
    }
    const res = _origSetDipV160(world, a, b, status);
    if (status === 'War' && !(res && res.blocked)) {
      const war = (world.wars || []).find((w) => (w.attackerId === a && w.defenderId === b) || (w.attackerId === b && w.defenderId === a));
      if (war) {
        if (war.startTick === undefined) war.startTick = world.tick;
        war.status = 'War';
        ensureFieldArmiesForWars(world);
      }
    }
    return { ok: !(res && res.blocked), blocked: !!(res && res.blocked), status, ...(res || {}) };
  };

  // [PR-401] Collapsed into unified pipeline/registry (stepDay V1.6)


  const _origCreateInitialWorldV160 = createInitialWorld;
  createInitialWorld = function (seed) {
    const world = _origCreateInitialWorldV160(seed);
    world.version = VERSION;
    ensureWorldSystemsV160(world);
    world._v160 = true;
    world.startedTick160 = 0;
    return world;
  };

  let migrateWorld = null;
  function migrateWorldBaseV160(world) {
    if (!world || !world.states) return world;
    ensureWorldSystemsV160(world);
    if (world.states) Object.values(world.states).forEach((st) => ensureStateParliamentAndStrategicStatus(world, st));
    cleanupDuplicateRebelStates(world);
    ensureFieldArmiesForWars(world);
    (world.wars || []).forEach((w) => {
      if (!w.status) w.status = 'War';
      if (w.startTick === undefined) w.startTick = world.tick;
    });
    world._v160 = true;
    world._inTick160 = false;
    world.version = VERSION;
    return world;
  }

  function getWorldSystemsSummary(world) {
    ensureTrackers(world);
    const occ = Object.values(world.cities).filter((c) => c.isOccupied);
    return {
      occupiedCities: occ.length,
      activeWars: (world.wars || []).filter((w) => w.status === 'War').length,
      activeExiles: Object.values(world.exileGovernments).filter((e) => e.active).length,
      vassals: Object.values(world.states).filter((s) => s.vassalOf).length,
      reparations: world.reparations.length,
      era: world.eraName,
      emergentStates: Object.values(world.states).filter((s) => String(s.id).startsWith('ST_')).length
    };
  }

  function toggleAutonomousSandbox(world, on) {
    ensureTrackers(world);
    world.aiSandbox = true;
    world.autonomousSandbox = true;
    return true;
  }

  const _origExecBattleV160 = executeTacticalBattle;
  executeTacticalBattle = function (world, war, frontIndex, rngInstance) {
    const b = _origExecBattleV160(world, war, frontIndex, rngInstance);
    try { postBattleEffects(world, war, b); } catch (e) { recordSuppressedError(world, 'executeTacticalBattle.postBattleEffects', e); }
    return b;
  };


