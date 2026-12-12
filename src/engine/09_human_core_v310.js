  // =========================================================================
  // PATCH v3.1.0: HUMAN CORE v3.1 — FULL-DEPTH LIVING MIND & UNIFIED KERNEL
  // Single Frozen Decision Kernel, 11 Action-Bound Traits, 8 Values (sum 100),
  // 8 Organic Drives, 6-Axis Ideology, Echo Chamber, Executive Council,
  // Lifelong Episodic Memory, Deep Symmetric Relations & Player Locks.
  // =========================================================================

  const HUMAN_CORE_VERSION_V310 = 31;

  const MIND_TRAIT_KEYS_V310 = [
    'intelligence', 'cunning', 'empathy', 'selfRegulation', 'socialAttunement',
    'ambition', 'caution', 'integrity', 'aggression', 'loyaltyToOffice', 'reformDrive'
  ];

  const MIND_VALUE_KEYS_V310 = [
    'order', 'prosperity', 'glory', 'kin', 'justice', 'autonomy', 'ideology', 'legacy'
  ];

  const MIND_DRIVE_KEYS_V310 = [
    'security', 'wealth', 'honor', 'power', 'belonging', 'autonomy', 'purpose', 'vengeance'
  ];

  const MIND_IDEOLOGY6_KEYS_V310 = [
    'econ', 'social', 'national', 'authority', 'security', 'faith'
  ];

  const MIND_CAPS_V310 = {
    beliefs: 24,
    memories: 28,
    relations: 18,
    habits: 8,
    commitments: 4,
    formativeEvents: 3,
    quirks: 2,
    redLines: 3,
    identity: 3,
    log: 16
  };

  const MIND_RED_LINES_V310 = {
    NEVER_CEDE_TERRITORY: { id: 'NEVER_CEDE_TERRITORY', labelTh: 'ไม่ยอมเสียดินแดนเด็ดขาด' },
    NEVER_BETRAY_KIN: { id: 'NEVER_BETRAY_KIN', labelTh: 'ไม่ทรยศสายเลือดหรือผู้มีพระคุณ' },
    NEVER_SURRENDER_TO_RIVAL: { id: 'NEVER_SURRENDER_TO_RIVAL', labelTh: 'ไม่ก้มหัวเจรจาในฐานะผู้แพ้ต่อศัตรู' },
    NEVER_ORDER_MASS_CRACKDOWN: { id: 'NEVER_ORDER_MASS_CRACKDOWN', labelTh: 'ไม่สั่งปราบปรามประชาชนด้วยกำลังรุนแรง' },
    NEVER_ACCEPT_FOREIGN_VASSALAGE: { id: 'NEVER_ACCEPT_FOREIGN_VASSALAGE', labelTh: 'ไม่ยอมเป็นรัฐบริวารหรือรับการแทรกแซงต่างชาติ' },
    NEVER_CUT_MILITARY_CORE: { id: 'NEVER_CUT_MILITARY_CORE', labelTh: 'ไม่ลดทอนกำลังหลักของกองทัพ' },
    NEVER_TAKE_DIRTY_BRIBE: { id: 'NEVER_TAKE_DIRTY_BRIBE', labelTh: 'ไม่รับสินบนหรือทำเรื่องทุจริต' },
    NEVER_ABANDON_ALLIES: { id: 'NEVER_ABANDON_ALLIES', labelTh: 'ไม่ทอดทิ้งพันธมิตรในยามศึก' }
  };

  const MIND_IDENTITIES_V310 = {
    soldier: { id: 'soldier', labelTh: 'นักรบและทหารอาชีพ' },
    patron: { id: 'patron', labelTh: 'ผู้อุปถัมภ์วงศ์ตระกูล' },
    reformer: { id: 'reformer', labelTh: 'นักปฏิรูประบบ' },
    merchant: { id: 'merchant', labelTh: 'นักธุรกิจและผู้ประกอบการ' },
    technocrat: { id: 'technocrat', labelTh: 'เทคโนแครตผู้เชี่ยวชาญ' },
    ideologue: { id: 'ideologue', labelTh: 'นักอุดมการณ์แน่วแน่' },
    diplomat: { id: 'diplomat', labelTh: 'นักการทูตสายประสาน' },
    nationalist: { id: 'nationalist', labelTh: 'ผู้พิทักษ์อธิปไตยชาติ' }
  };

  const MIND_QUIRKS_V310 = {
    PARANOID: { id: 'PARANOID', labelTh: 'ขี้ระแวงคนรอบข้าง', descTh: 'ประเมินความไว้ใจต่ำกว่าจริงและเพิ่มฟองสบู่ข้อมูล' },
    GAMBLER: { id: 'GAMBLER', labelTh: 'นักพนันกล้าได้กล้าเสีย', descTh: 'ประเมินโอกาสสำเร็จของทางเลือกเสี่ยงสูงเกินจริง' },
    NEPOTISTIC: { id: 'NEPOTISTIC', labelTh: 'เห็นแก่เครือญาติและพวกพ้อง', descTh: 'ให้น้ำหนักสายเลือดและพวกพ้องสูงเป็นพิเศษ' },
    HOT_TEMPERED: { id: 'HOT_TEMPERED', labelTh: 'เจ้าอารมณ์หุนหันพลันแล่น', descTh: 'อารมณ์โกรธและเสียหน้าพุ่งแรงและจางช้า' },
    VAIN: { id: 'VAIN', labelTh: 'รักหน้าตาและเกียรติยศ', descTh: 'ไวต่อการเสียหน้าในที่สาธารณะและชอบผลงานเด่น' },
    DOGMA_BOUND: { id: 'DOGMA_BOUND', labelTh: 'ยึดติดตำราและกรอบเดิม', descTh: 'ต่อต้านการเปลี่ยนแปลงและเชื่อข้อมูลที่ตรงกับใจตน' },
    SUNK_COST_PRONE: { id: 'SUNK_COST_PRONE', labelTh: 'เสียดายทุนเดิมไม่ยอมถอย', descTh: 'ยึดมั่นกับสงครามหรือโครงการที่ลงทุนไปแล้วอย่างเหนียวแน่น' },
    DOVISH_PACIFIST: { id: 'DOVISH_PACIFIST', labelTh: 'สายพิราบเลี่ยงการนองเลือด', descTh: 'รังเกียจการใช้กำลังและให้ความสำคัญกับการเจรจา' }
  };

  const MIND_FORMATIVE_EVENTS_V310 = {
    WARTIME_CHILDHOOD: { id: 'WARTIME_CHILDHOOD', labelTh: 'เติบโตท่ามกลางไฟสงคราม' },
    ECONOMIC_CRASH_YOUTH: { id: 'ECONOMIC_CRASH_YOUTH', labelTh: 'ผ่านวิกฤตเศรษฐกิจวัยเยาว์' },
    ELITE_ACADEMY: { id: 'ELITE_ACADEMY', labelTh: 'จบสถาบันยุทธศาสตร์ชั้นนำ' },
    EXILE_UPBRINGING: { id: 'EXILE_UPBRINGING', labelTh: 'ครอบครัวเคยลี้ภัยการเมือง' },
    DYNASTIC_TUTELAGE: { id: 'DYNASTIC_TUTELAGE', labelTh: 'ถูกฝึกฝนเพื่อสืบสานตระกูล' },
    GRASSROOTS_ORGANIZER: { id: 'GRASSROOTS_ORGANIZER', labelTh: 'ไต่เต้าจากขบวนการภาคประชาชน' },
    MILITARY_DECORATION: { id: 'MILITARY_DECORATION', labelTh: 'เคยสร้างวีรกรรมในสมรภูมิ' },
    POLITICAL_DETENTION: { id: 'POLITICAL_DETENTION', labelTh: 'เคยถูกจองจำทางการเมือง' }
  };

  const MIND_MEMORY_TYPES_V310 = [
    'betrayal', 'humiliation', 'debt', 'gift', 'victory',
    'defeat', 'loss', 'scandal', 'promotion', 'promise', 'general'
  ];

  const MIND_PRESETS_V310 = {
    GLORY_SOLDIER: {
      id: 'GLORY_SOLDIER',
      labelTh: 'แม่ทัพสายเกียรติยศ',
      legacyArchetype: 'hawk_general',
      values: { order: 20, prosperity: 6, glory: 26, kin: 10, justice: 6, autonomy: 10, ideology: 8, legacy: 14 },
      traits: { intelligence: 66, cunning: 60, empathy: 42, selfRegulation: 58, socialAttunement: 52, ambition: 76, caution: 36, integrity: 64, aggression: 80, loyaltyToOffice: 76, reformDrive: 38 },
      redLines: ['NEVER_CEDE_TERRITORY', 'NEVER_CUT_MILITARY_CORE'],
      identity: ['soldier', 'nationalist']
    },
    TREASURY_TECHNOCRAT: {
      id: 'TREASURY_TECHNOCRAT',
      labelTh: 'เทคโนแครตสายเศรษฐกิจ',
      legacyArchetype: 'technocrat',
      values: { order: 16, prosperity: 30, glory: 5, kin: 7, justice: 18, autonomy: 8, ideology: 6, legacy: 10 },
      traits: { intelligence: 84, cunning: 56, empathy: 58, selfRegulation: 78, socialAttunement: 62, ambition: 56, caution: 74, integrity: 78, aggression: 26, loyaltyToOffice: 70, reformDrive: 72 },
      redLines: ['NEVER_TAKE_DIRTY_BRIBE'],
      identity: ['technocrat', 'reformer']
    },
    DYNASTY_LOYALIST: {
      id: 'DYNASTY_LOYALIST',
      labelTh: 'ผู้พิทักษ์วงศ์ตระกูล',
      legacyArchetype: 'loyalist',
      values: { order: 18, prosperity: 10, glory: 10, kin: 28, justice: 6, autonomy: 8, ideology: 8, legacy: 12 },
      traits: { intelligence: 64, cunning: 72, empathy: 50, selfRegulation: 62, socialAttunement: 70, ambition: 68, caution: 60, integrity: 52, aggression: 46, loyaltyToOffice: 68, reformDrive: 30 },
      redLines: ['NEVER_BETRAY_KIN'],
      identity: ['patron']
    },
    REFORMER: {
      id: 'REFORMER',
      labelTh: 'นักปฏิรูปสายอุดมการณ์',
      legacyArchetype: 'reformer',
      values: { order: 8, prosperity: 18, glory: 6, kin: 6, justice: 24, autonomy: 14, ideology: 14, legacy: 10 },
      traits: { intelligence: 76, cunning: 54, empathy: 76, selfRegulation: 68, socialAttunement: 72, ambition: 64, caution: 52, integrity: 82, aggression: 28, loyaltyToOffice: 54, reformDrive: 86 },
      redLines: ['NEVER_ORDER_MASS_CRACKDOWN', 'NEVER_TAKE_DIRTY_BRIBE'],
      identity: ['reformer', 'ideologue']
    },
    NATIONALIST: {
      id: 'NATIONALIST',
      labelTh: 'เจ้าพ่อเกมอำนาจชาตินิยม',
      legacyArchetype: 'power_seeker',
      values: { order: 22, prosperity: 8, glory: 18, kin: 12, justice: 5, autonomy: 12, ideology: 11, legacy: 12 },
      traits: { intelligence: 70, cunning: 82, empathy: 34, selfRegulation: 52, socialAttunement: 66, ambition: 86, caution: 44, integrity: 36, aggression: 72, loyaltyToOffice: 58, reformDrive: 48 },
      redLines: ['NEVER_ACCEPT_FOREIGN_VASSALAGE', 'NEVER_SURRENDER_TO_RIVAL'],
      identity: ['nationalist', 'patron']
    },
    LOCAL_AUTONOMIST: {
      id: 'LOCAL_AUTONOMIST',
      labelTh: 'นักพัฒนาท้องถิ่นอิสระ',
      legacyArchetype: 'city_builder',
      values: { order: 8, prosperity: 18, glory: 10, kin: 18, justice: 10, autonomy: 24, ideology: 6, legacy: 6 },
      traits: { intelligence: 68, cunning: 62, empathy: 64, selfRegulation: 60, socialAttunement: 68, ambition: 66, caution: 54, integrity: 62, aggression: 44, loyaltyToOffice: 42, reformDrive: 64 },
      redLines: ['NEVER_ACCEPT_FOREIGN_VASSALAGE'],
      identity: ['merchant', 'patron']
    },
    SATISFICER: {
      id: 'SATISFICER',
      labelTh: 'นักประนีประนอมสายสมดุล',
      legacyArchetype: 'diplomat',
      values: { order: 18, prosperity: 18, glory: 7, kin: 14, justice: 15, autonomy: 10, ideology: 8, legacy: 10 },
      traits: { intelligence: 66, cunning: 58, empathy: 66, selfRegulation: 72, socialAttunement: 76, ambition: 42, caution: 72, integrity: 70, aggression: 24, loyaltyToOffice: 74, reformDrive: 46 },
      redLines: ['NEVER_ABANDON_ALLIES'],
      identity: ['diplomat']
    }
  };

  const MIND_TERM_LABELS_TH_V310 = {
    order: 'ความมั่นคงและระเบียบ',
    prosperity: 'เศรษฐกิจและคลังหลวง',
    glory: 'ศักดิ์ศรีและเกียรติยศ',
    kin: 'สายเลือดและพวกพ้อง',
    justice: 'ความยุติธรรมและหลักการ',
    autonomy: 'เอกราชและอิสรภาพ',
    ideology: 'อุดมการณ์ประจำตัว',
    legacy: 'ชื่อเสียงในประวัติศาสตร์',
    drive: 'แรงขับภายในที่ขาดแคลน',
    relation: 'สายสัมพันธ์และหนี้บุญคุณ',
    grudge: 'ความแค้นสะสม',
    memory: 'บทเรียนจากความทรงจำ',
    mood: 'อารมณ์และความเครียดขณะนั้น',
    risk: 'การชั่งน้ำหนักความเสี่ยง',
    future: 'วิสัยทัศน์ระยะยาว',
    habit: 'ความเคยชินเดิม',
    commitment: 'พันธะที่ลงทุนไปแล้ว',
    face: 'หน้าตาต่อสาธารณะ',
    cunning: 'ไหวพริบชิงเหลี่ยม',
    reform: 'แรงผลักดันปฏิรูป',
    quirk: 'นิสัยเฉพาะตัว',
    ideology6: 'จุดยืนอุดมการณ์ 6 มิติ',
    belief: 'ความเชื่อจากประสบการณ์',
    formative: 'ปมประสบการณ์วัยเยาว์',
    identity: 'อัตลักษณ์ประจำตัว',
    office: 'ความจงรักภักดีต่อสถาบัน',
    ambition: 'ความทะเยอทะยานส่วนตัว'
  };

  function _clampMind(v, lo, hi) {
    const n = Number(v);
    if (!Number.isFinite(n)) return lo;
    return Math.max(lo, Math.min(hi, n));
  }

  function sampleGaussianV310(rng) {
    if (!rng || typeof rng.next !== 'function') return 0;
    // Irwin-Hall (sum of 4 uniforms - 2) * sqrt(3): mean 0, std ~1, strictly bounded, 0 unseeded RNG
    return ((rng.next() + rng.next() + rng.next() + rng.next()) - 2) * 1.73205;
  }

  function normalizeMindValuesV310(rawValues) {
    const out = {};
    let sum = 0;
    for (let i = 0; i < MIND_VALUE_KEYS_V310.length; i++) {
      const k = MIND_VALUE_KEYS_V310[i];
      const v = Math.max(1, Number(rawValues && rawValues[k]) || 10);
      out[k] = v;
      sum += v;
    }
    const scaled = {};
    const remainders = [];
    let intSum = 0;
    for (let i = 0; i < MIND_VALUE_KEYS_V310.length; i++) {
      const k = MIND_VALUE_KEYS_V310[i];
      const exact = (out[k] / sum) * 100;
      const fl = Math.max(1, Math.floor(exact));
      scaled[k] = fl;
      intSum += fl;
      remainders.push({ k, frac: exact - Math.floor(exact) });
    }
    remainders.sort((a, b) => b.frac - a.frac);
    let diff = 100 - intSum;
    let idx = 0;
    while (diff > 0 && idx < remainders.length) {
      scaled[remainders[idx].k] += 1;
      diff--;
      idx = (idx + 1) % remainders.length;
    }
    idx = remainders.length - 1;
    while (diff < 0 && idx >= 0) {
      if (scaled[remainders[idx].k] > 1) {
        scaled[remainders[idx].k] -= 1;
        diff++;
      }
      idx = idx > 0 ? idx - 1 : remainders.length - 1;
    }
    return scaled;
  }

  function _pickPresetForLegacyNpcV310(npc) {
    const arch = (npc && npc.personality && npc.personality.archetype) || '';
    const track = (npc && npc.track) || '';
    if (arch === 'hawk_general' || track === 'military') return MIND_PRESETS_V310.GLORY_SOLDIER;
    if (arch === 'technocrat' || arch === 'economist') return MIND_PRESETS_V310.TREASURY_TECHNOCRAT;
    if (arch === 'loyalist' || arch === 'aristocrat') return MIND_PRESETS_V310.DYNASTY_LOYALIST;
    if (arch === 'reformer' || arch === 'ideologue') return MIND_PRESETS_V310.REFORMER;
    if (arch === 'power_seeker' || arch === 'schemer') return MIND_PRESETS_V310.NATIONALIST;
    if (arch === 'city_builder' || arch === 'entrepreneur' || track === 'business') return MIND_PRESETS_V310.LOCAL_AUTONOMIST;
    return MIND_PRESETS_V310.SATISFICER;
  }

  function _buildInitialDrivesV310(traits, values, npc) {
    const drives = {};
    const baseSat = Number.isFinite(npc && npc.satisfaction) ? npc.satisfaction : 68;
    const baseDeficit = _clampMind(Math.round(100 - baseSat), 8, 65);
    const weights = {
      security: _clampMind(Math.round(values.order * 2.2 + traits.caution * 0.4), 20, 95),
      wealth: _clampMind(Math.round(values.prosperity * 2.4 + (100 - traits.integrity) * 0.25), 15, 95),
      honor: _clampMind(Math.round(values.glory * 2.5 + values.legacy * 1.4), 15, 95),
      power: _clampMind(Math.round(traits.ambition * 0.75 + values.order * 1.1), 15, 95),
      belonging: _clampMind(Math.round(values.kin * 2.4 + traits.empathy * 0.35), 15, 95),
      autonomy: _clampMind(Math.round(values.autonomy * 2.5 + traits.reformDrive * 0.25), 15, 95),
      purpose: _clampMind(Math.round(values.ideology * 2.3 + values.justice * 1.6), 15, 95),
      vengeance: _clampMind(Math.round(traits.aggression * 0.55 + (100 - traits.empathy) * 0.35), 10, 90)
    };
    for (let i = 0; i < MIND_DRIVE_KEYS_V310.length; i++) {
      const k = MIND_DRIVE_KEYS_V310[i];
      const def = k === 'vengeance' ? Math.round(baseDeficit * 0.35) : Math.round(baseDeficit * 0.75);
      drives[k] = { weight: weights[k], deficit: _clampMind(def, 5, 75) };
    }
    return drives;
  }

  function computeSatisfactionFromDrivesV310(mind) {
    if (!mind || !mind.drives) return 65;
    let wSum = 0;
    let wdSum = 0;
    for (let i = 0; i < MIND_DRIVE_KEYS_V310.length; i++) {
      const k = MIND_DRIVE_KEYS_V310[i];
      const d = mind.drives[k];
      if (!d) continue;
      const w = Math.max(5, Number(d.weight) || 40);
      wSum += w;
      wdSum += w * _clampMind(d.deficit, 0, 100);
    }
    const meanDeficit = wSum > 0 ? (wdSum / wSum) : 35;
    const moodAdj = mind.affect ? (mind.affect.mood || 0) * 0.12 : 0;
    const stressAdj = mind.affect ? -((mind.affect.stress || 0) * 0.10) : 0;
    return _clampMind(Math.round(100 - meanDeficit + moodAdj + stressAdj), 5, 99);
  }

  function computeEchoChamberPctV310(world, npc) {
    if (!npc || !npc.mind) return 0;
    const st = world && world.states ? world.states[npc.stateId] : null;
    const tr = npc.mind.traits || {};
    const af = npc.mind.affect || {};
    let base = 8;
    if (st) {
      const reg = String(st.regimeCategory || st.governmentType || '');
      if (/Autocracy|Military|Junta|One-Party|Monarchy|Dictator/i.test(reg)) base += 18;
      else if (/Hybrid|Managed/i.test(reg)) base += 8;
    }
    base += (af.paranoia || 0) * 0.32;
    base += (100 - (tr.integrity || 50)) * 0.16;
    base += (100 - (tr.socialAttunement || 50)) * 0.14;
    base -= (tr.empathy || 50) * 0.12;
    if (Array.isArray(npc.mind.quirks) && npc.mind.quirks.includes('PARANOID')) base += 12;
    if (Array.isArray(npc.mind.quirks) && npc.mind.quirks.includes('DOGMA_BOUND')) base += 8;
    return _clampMind(Math.round(base), 0, 80);
  }

  function deriveMindFacetsV310(npc) {
    if (!npc) return null;
    const m = npc.mind;
    const tr = (m && m.traits) || {};
    const af = (m && m.affect) || {};
    const intelligence = Number.isFinite(tr.intelligence) ? tr.intelligence : (npc.intelligence || 65);
    const empathy = Number.isFinite(tr.empathy) ? tr.empathy : 55;
    const selfReg = Number.isFinite(tr.selfRegulation) ? tr.selfRegulation : 58;
    const socialAtt = Number.isFinite(tr.socialAttunement) ? tr.socialAttunement : 58;
    const displayedEQ = Math.round((empathy + selfReg + socialAtt) / 3);
    const baseIntegrity = Number.isFinite(tr.integrity) ? tr.integrity : ((npc.personality && npc.personality.integrity) || 60);
    const integrityScar = _clampMind(af.integrityScar || 0, 0, 30);
    const effectiveIntegrity = _clampMind(baseIntegrity - integrityScar, 0, 100);
    const caution = Number.isFinite(tr.caution) ? tr.caution : ((npc.personality && npc.personality.caution) || 55);
    const stress = _clampMind(af.stress || 0, 0, 100);
    const riskTolerance = _clampMind(Math.round((100 - caution) * 0.7 + (100 - selfReg) * 0.2 + stress * 0.1), 5, 98);
    const kn = npc.knowledge || {};
    const meanKnow = ((kn.military || 50) + (kn.logistics || 50) + (kn.administration || 50) + (kn.politics || 50) + (kn.economics || 50)) / 5;
    const competence = _clampMind(Math.round(intelligence * 0.45 + meanKnow * 0.40 + selfReg * 0.15), 10, 99);
    const diplomaticAbility = _clampMind(Math.round(socialAtt * 0.45 + empathy * 0.30 + intelligence * 0.25), 10, 99);
    const corruptionRisk = _clampMind(Math.round((100 - effectiveIntegrity) * 0.65 + (tr.ambition || 55) * 0.20 + (tr.cunning || 55) * 0.15), 0, 100);

    // Nearest preset label
    let archetypeLabel = (npc.personality && npc.personality.archetypeLabel) || 'นักประนีประนอมสายสมดุล';
    let nearestPresetId = 'SATISFICER';
    if (m && m.values) {
      let bestDist = Infinity;
      const presets = Object.values(MIND_PRESETS_V310);
      for (let i = 0; i < presets.length; i++) {
        const pr = presets[i];
        let dist = 0;
        for (let j = 0; j < MIND_VALUE_KEYS_V310.length; j++) {
          const vk = MIND_VALUE_KEYS_V310[j];
          const d = (m.values[vk] || 0) - (pr.values[vk] || 0);
          dist += d * d;
        }
        if (dist < bestDist) {
          bestDist = dist;
          archetypeLabel = pr.labelTh;
          nearestPresetId = pr.id;
        }
      }
    }

    // Canonical formalPosition derived from positionId (never sticky!)
    const posId = npc.positionId || '';
    let formalPosition = npc.positionTitle || 'Official';
    if (posId === 'HEAD_OF_STATE') formalPosition = 'President';
    else if (posId === 'PRIME_MINISTER' || posId === 'DEPUTY_PM') formalPosition = 'Prime Minister';
    else if (posId === 'SUPREME_COMMANDER') formalPosition = 'Chief of Staff';
    else if (posId === 'ARMY_GENERAL' || posId === 'FLEET_ADMIRAL' || posId === 'AIR_MARSHAL' || posId === 'CAMP_COMMANDER') formalPosition = 'General';
    else if (posId === 'INTELLIGENCE_CHIEF') formalPosition = 'Intelligence Chief';
    else if (posId === 'FOREIGN_MINISTER' || posId === 'AMBASSADOR') formalPosition = 'Diplomat';
    else if (posId === 'PARTY_LEADER') formalPosition = 'Party Leader';
    else if (posId === 'OPPOSITION_LEADER') formalPosition = 'Opposition Leader';
    else if (posId.includes('MINISTER') || posId === 'CENTRAL_BANK_GOVERNOR') formalPosition = 'Minister';

    const topValues = m && m.values
      ? MIND_VALUE_KEYS_V310.slice().sort((a, b) => (m.values[b] || 0) - (m.values[a] || 0)).slice(0, 3)
      : ['order', 'prosperity', 'glory'];

    return {
      displayedEQ,
      effectiveIntegrity,
      integrityScar,
      archetypeLabel,
      nearestPresetId,
      riskTolerance,
      competence,
      diplomaticAbility,
      corruptionRisk,
      formalPosition,
      topValues,
      echoChamberPct: (m && Number.isFinite(m.echoChamberPct)) ? m.echoChamberPct : 0
    };
  }

  function syncLegacyNpcFieldsV310(world, npc) {
    if (!npc || !npc.mind) return;
    const m = npc.mind;
    const tr = m.traits;
    const locks = m.locks || {};
    const prevSync = m._legacySync;
    if (prevSync && npc.personality) {
      const pairKeys = ['aggression', 'ambition', 'caution', 'integrity'];
      for (let i = 0; i < pairKeys.length; i++) {
        const pk = pairKeys[i];
        const legVal = npc.personality[pk];
        if (!locks['trait.' + pk] && Number.isFinite(legVal) && legVal !== prevSync[pk] && tr[pk] === prevSync[pk]) {
          tr[pk] = _clampMind(Math.round(legVal), 0, 100);
        }
      }
      if (!locks['trait.intelligence'] && Number.isFinite(npc.intelligence) && npc.intelligence !== prevSync.intelligence && tr.intelligence === prevSync.intelligence) {
        tr.intelligence = _clampMind(Math.round(npc.intelligence), 0, 100);
      }
    }
    const facets = deriveMindFacetsV310(npc);

    npc.intelligence = _clampMind(Math.round(tr.intelligence), 20, 100);
    if (!npc.personality) npc.personality = {};
    npc.personality.ambition = _clampMind(Math.round(tr.ambition), 0, 100);
    npc.personality.caution = _clampMind(Math.round(tr.caution), 0, 100);
    npc.personality.integrity = _clampMind(Math.round(tr.integrity), 0, 100);
    npc.personality.aggression = _clampMind(Math.round(tr.aggression), 0, 100);
    npc.personality.loyalty = _clampMind(Math.round(tr.loyaltyToOffice), 0, 100);
    npc.personality.powerSeeking = _clampMind(Math.round(tr.ambition * 0.65 + tr.cunning * 0.35), 0, 100);
    npc.personality.archetypeLabel = facets.archetypeLabel;

    // Flat mirrors for legacy readers
    npc.ambition = npc.personality.ambition;
    npc.loyalty = npc.personality.loyalty;
    npc.integrity = npc.personality.integrity;
    npc.riskTolerance = facets.riskTolerance;
    npc.competence = facets.competence;
    npc.formalPosition = facets.formalPosition;

    // Absorb external satisfaction/grievance mutations into drives & affect before syncing (Wave 1: zero wipe!)
    if (prevSync && Number.isFinite(prevSync.satisfaction) && Number.isFinite(prevSync.grievance) && m.drives && m.affect) {
      const satDrop = Number.isFinite(npc.satisfaction) ? (prevSync.satisfaction - npc.satisfaction) : 0;
      const grievRise = Number.isFinite(npc.grievance) ? (npc.grievance - prevSync.grievance) : 0;
      const extPain = Math.max(0, satDrop, grievRise);
      if (extPain >= 2) {
        const pain = Math.min(40, extPain);
        if (m.drives.security) m.drives.security.deficit = _clampMind(m.drives.security.deficit + Math.round(pain * 0.45), 4, 95);
        if (m.drives.honor) m.drives.honor.deficit = _clampMind(m.drives.honor.deficit + Math.round(pain * 0.35), 4, 95);
        if (m.drives.power) m.drives.power.deficit = _clampMind(m.drives.power.deficit + Math.round(pain * 0.35), 4, 95);
        m.affect.stress = _clampMind((m.affect.stress || 0) + Math.round(pain * 0.38), 0, 100);
        m.affect.mood = _clampMind((m.affect.mood || 0) - Math.round(pain * 0.32), -100, 100);
      } else {
        const satGain = Number.isFinite(npc.satisfaction) ? (npc.satisfaction - prevSync.satisfaction) : 0;
        const grievDrop = Number.isFinite(npc.grievance) ? (prevSync.grievance - npc.grievance) : 0;
        const extRelief = Math.max(0, satGain, grievDrop);
        if (extRelief >= 3) {
          const relv = Math.min(25, extRelief);
          if (m.drives.security) m.drives.security.deficit = _clampMind(m.drives.security.deficit - Math.round(relv * 0.3), 4, 95);
          if (m.drives.honor) m.drives.honor.deficit = _clampMind(m.drives.honor.deficit - Math.round(relv * 0.25), 4, 95);
          m.affect.mood = _clampMind((m.affect.mood || 0) + Math.round(relv * 0.22), -100, 100);
        }
      }
    }

    // Satisfaction & Grievance from 8 Drives (fixes F4 one-way collapse!)
    const sat = computeSatisfactionFromDrivesV310(m);
    npc.satisfaction = sat;
    npc.grievance = _clampMind(100 - sat, 0, 100);

    // Human thought from real decision trace when available
    if (Array.isArray(m.log) && m.log.length > 0 && m.log[0] && m.log[0].reasonTh) {
      npc.humanThought = m.log[0].reasonTh;
    }

    if (world) {
      m.echoChamberPct = computeEchoChamberPctV310(world, npc);
    }
    m._legacySync = {
      aggression: tr.aggression,
      ambition: tr.ambition,
      caution: tr.caution,
      integrity: tr.integrity,
      intelligence: tr.intelligence,
      satisfaction: npc.satisfaction,
      grievance: npc.grievance
    };
  }

  function ensureHumanCoreV310(world, npc, rngInstance = null) {
    if (!npc) return null;
    if (npc.mind && npc.mind.v === HUMAN_CORE_VERSION_V310) {
      return npc.mind;
    }

    const baseSeed = ((world && Number.isFinite(world.seed) ? world.seed : 2026) + hashStr(String(npc.id || 'NPC')) * 131 + 31001) >>> 0;
    const rng = rngInstance || new SeededRNG(baseSeed);
    const preset = _pickPresetForLegacyNpcV310(npc);
    const p = npc.personality || {};

    // Correlated 4-latent-factor generation (prosocial, dominance, orderliness, openness)
    const fProsocial = sampleGaussianV310(rng);
    const fDominance = sampleGaussianV310(rng);
    const fOrder = sampleGaussianV310(rng);
    const fOpen = sampleGaussianV310(rng);

    // 40% parental inheritance from kinV250 if parents already have mind
    let parentTraits = null;
    if (world && world.npcs && npc.kinV250) {
      const p1 = npc.kinV250.fatherId ? world.npcs[npc.kinV250.fatherId] : null;
      const p2 = npc.kinV250.motherId ? world.npcs[npc.kinV250.motherId] : null;
      const parents = [p1, p2].filter((x) => x && x.mind && x.mind.traits);
      if (parents.length > 0) {
        parentTraits = {};
        for (let i = 0; i < MIND_TRAIT_KEYS_V310.length; i++) {
          const tk = MIND_TRAIT_KEYS_V310[i];
          parentTraits[tk] = parents.reduce((s, par) => s + (par.mind.traits[tk] || 55), 0) / parents.length;
        }
      }
    }

    const blendTrait = (tk, legacyVal, correlatedBase) => {
      let v = correlatedBase;
      if (Number.isFinite(legacyVal)) v = legacyVal * 0.65 + correlatedBase * 0.35;
      if (parentTraits && Number.isFinite(parentTraits[tk])) v = v * 0.60 + parentTraits[tk] * 0.40;
      return _clampMind(Math.round(v), 12, 98);
    };

    const pt = preset.traits;
    const traits = {
      intelligence: blendTrait('intelligence', npc.intelligence, pt.intelligence + fOpen * 7 + fOrder * 5 + sampleGaussianV310(rng) * 6),
      cunning: blendTrait('cunning', p.powerSeeking, pt.cunning + fDominance * 8 - fProsocial * 6 + sampleGaussianV310(rng) * 7),
      empathy: blendTrait('empathy', null, pt.empathy + fProsocial * 11 - fDominance * 5 + sampleGaussianV310(rng) * 6),
      selfRegulation: blendTrait('selfRegulation', npc.discipline, pt.selfRegulation + fOrder * 10 + fProsocial * 4 + sampleGaussianV310(rng) * 6),
      socialAttunement: blendTrait('socialAttunement', npc.charisma, pt.socialAttunement + fProsocial * 6 + fOpen * 5 + sampleGaussianV310(rng) * 7),
      ambition: blendTrait('ambition', p.ambition, pt.ambition + fDominance * 11 + sampleGaussianV310(rng) * 7),
      caution: blendTrait('caution', p.caution, pt.caution + fOrder * 9 - fDominance * 6 + sampleGaussianV310(rng) * 7),
      integrity: blendTrait('integrity', p.integrity, pt.integrity + fProsocial * 12 + fOrder * 4 - fDominance * 5 + sampleGaussianV310(rng) * 6),
      aggression: blendTrait('aggression', p.aggression, pt.aggression + fDominance * 10 - fProsocial * 9 + sampleGaussianV310(rng) * 7),
      loyaltyToOffice: blendTrait('loyaltyToOffice', p.loyalty, pt.loyaltyToOffice + fOrder * 8 + fProsocial * 5 + sampleGaussianV310(rng) * 7),
      reformDrive: blendTrait('reformDrive', null, pt.reformDrive + fOpen * 12 - fOrder * 4 + sampleGaussianV310(rng) * 7)
    };

    // 8 Values summing to 100
    const rawVals = {};
    for (let i = 0; i < MIND_VALUE_KEYS_V310.length; i++) {
      const vk = MIND_VALUE_KEYS_V310[i];
      rawVals[vk] = Math.max(2, (preset.values[vk] || 10) + sampleGaussianV310(rng) * 4);
    }
    const values = normalizeMindValuesV310(rawVals);

    // 6-Axis Ideology synced with v2.60 ideology axes
    let baseAx = { econ: 0, social: 0 };
    if (typeof getNpcIdeologyAxesV260 === 'function') {
      try { baseAx = getNpcIdeologyAxesV260(npc) || baseAx; } catch (_e) { /* safe fallback */ }
    }
    const ideology6 = {
      econ: _clampMind(Math.round((baseAx.econ || 0) + sampleGaussianV310(rng) * 12), -100, 100),
      social: _clampMind(Math.round((baseAx.social || 0) + sampleGaussianV310(rng) * 12), -100, 100),
      national: _clampMind(Math.round((values.order + values.glory - 24) * 2.4 + sampleGaussianV310(rng) * 16), -100, 100),
      authority: _clampMind(Math.round((values.order - values.autonomy) * 2.5 + (traits.aggression - 50) * 0.4), -100, 100),
      security: _clampMind(Math.round((traits.aggression - traits.caution) * 1.1 + sampleGaussianV310(rng) * 14), -100, 100),
      faith: _clampMind(Math.round(sampleGaussianV310(rng) * 28), -100, 100)
    };

    // Sacred Red Lines (1-2) & Identity (1-2)
    const redLines = preset.redLines.slice(0, 2);
    const identity = preset.identity.slice(0, 2);

    // Formative Events (1-2) & Quirks (0-2)
    const feKeys = Object.keys(MIND_FORMATIVE_EVENTS_V310);
    const formativeEvents = [feKeys[rng.int(0, feKeys.length - 1)]];
    if (rng.chance(0.45)) {
      const fe2 = feKeys[rng.int(0, feKeys.length - 1)];
      if (!formativeEvents.includes(fe2)) formativeEvents.push(fe2);
    }
    const quirkKeys = Object.keys(MIND_QUIRKS_V310);
    const quirks = [];
    if (rng.chance(0.60)) quirks.push(quirkKeys[rng.int(0, quirkKeys.length - 1)]);
    if (rng.chance(0.25)) {
      const q2 = quirkKeys[rng.int(0, quirkKeys.length - 1)];
      if (!quirks.includes(q2)) quirks.push(q2);
    }

    // Migrate legacy memories
    const memories = [];
    if (Array.isArray(npc.memories)) {
      for (let i = 0; i < Math.min(npc.memories.length, MIND_CAPS_V310.memories); i++) {
        const lm = npc.memories[i];
        if (!lm) continue;
        memories.push({
          id: `MEM_MIG_${i}`,
          year: Number(lm.year) || (world ? world.year : 2026),
          type: 'general',
          valence: 0,
          importance: 40,
          actorIds: [],
          valueTags: [],
          decay: 0.08,
          permanent: false,
          text: String(lm.text || '')
        });
      }
    }

    // Migrate legacy relationships (convert enemy -> negative warmth + high grudge)
    const relations = [];
    if (Array.isArray(npc.relationships)) {
      for (let i = 0; i < Math.min(npc.relationships.length, MIND_CAPS_V310.relations); i++) {
        const lr = npc.relationships[i];
        if (!lr || !lr.targetId) continue;
        const isEnemy = lr.type === 'enemy' || lr.type === 'rival' || (Number(lr.strength) || 0) < 0;
        const str = Number(lr.strength) || 30;
        relations.push({
          targetId: lr.targetId,
          warmth: isEnemy ? _clampMind(-Math.abs(str), -100, -15) : _clampMind(Math.round(str), -100, 100),
          trust: isEnemy ? 12 : _clampMind(Number(lr.trust) || 55, 0, 100),
          respect: _clampMind(Math.round(45 + Math.abs(str) * 0.25), 0, 100),
          fear: isEnemy ? 25 : 10,
          debt: lr.type === 'patron' ? 35 : 0,
          grudge: isEnemy ? _clampMind(Math.round(35 + Math.abs(str) * 0.45), 15, 95) : 0
        });
      }
    }

    const drives = _buildInitialDrivesV310(traits, values, npc);
    const affect = {
      mood: rng.int(-10, 15),
      stress: rng.int(12, 32),
      hubris: npc.tier >= 3 ? rng.int(18, 42) : rng.int(8, 25),
      paranoia: traits.integrity < 45 ? rng.int(22, 46) : rng.int(8, 26),
      fatigue: rng.int(5, 22),
      confidence: _clampMind(Math.round(45 + (npc.authority || 40) * 0.25 + rng.int(-8, 10)), 15, 92),
      integrityScar: 0
    };

    npc.mind = {
      v: HUMAN_CORE_VERSION_V310,
      traits,
      values,
      redLines,
      identity,
      drives,
      ideology6,
      affect,
      echoChamberPct: 0,
      locks: {},
      beliefs: [],
      memories,
      relations,
      habits: [],
      commitments: [],
      formativeEvents,
      quirks,
      log: []
    };

    syncLegacyNpcFieldsV310(world, npc);
    return npc.mind;
  }

  function ensureWorldHumanCoreV310(world, rngInstance = null) {
    if (!world || !world.npcs) return;
    const baseSeed = ((Number.isFinite(world.seed) ? world.seed : 2026) + 31000) >>> 0;
    const rng = rngInstance || new SeededRNG(baseSeed);
    const npcIds = Object.keys(world.npcs);
    for (let i = 0; i < npcIds.length; i++) {
      const n = world.npcs[npcIds[i]];
      if (n && (!n.mind || n.mind.v !== HUMAN_CORE_VERSION_V310)) {
        ensureHumanCoreV310(world, n, rng);
      }
    }
    world._v310 = true;
  }

  // =========================================================================
  // MEMORY, RELATION & AFFECT MUTATORS (RESPECTING CAPS & PLAYER LOCKS)
  // =========================================================================

  function _memoryEffectiveWeightV310(mem, yearNow) {
    if (!mem) return 0;
    const age = Math.max(0, (yearNow || 2026) - (mem.year || 2026));
    const decay = Number.isFinite(mem.decay) ? mem.decay : 0.08;
    const base = (Number(mem.importance) || 40) * Math.exp(-decay * age);
    return mem.permanent ? Math.max(base, 55) : base;
  }

  function resolveMindTargetIdsV310(world, rawTargets) {
    if (!Array.isArray(rawTargets) || rawTargets.length === 0) return [];
    const out = [];
    const seen = new Set();
    const pushId = (id) => {
      if (id && !seen.has(id)) {
        seen.add(id);
        out.push(id);
      }
    };
    for (let i = 0; i < rawTargets.length; i++) {
      const tid = rawTargets[i];
      if (!tid) continue;
      pushId(tid);
      if (world && world.states && world.states[tid]) {
        const st = world.states[tid];
        if (st.positions) {
          if (st.positions.HEAD_OF_STATE) pushId(st.positions.HEAD_OF_STATE);
          if (st.positions.SUPREME_COMMANDER) pushId(st.positions.SUPREME_COMMANDER);
          if (st.positions.FOREIGN_MINISTER) pushId(st.positions.FOREIGN_MINISTER);
        }
      }
    }
    return out;
  }

  function updateMindBeliefV310(world, npc, topic, stanceDelta, confDelta = 12) {
    if (!npc || !topic) return null;
    if (!npc.mind) ensureHumanCoreV310(world, npc);
    const m = npc.mind;
    if (!Array.isArray(m.beliefs)) m.beliefs = [];
    let b = m.beliefs.find((x) => x && x.topic === topic);
    if (!b) {
      b = {
        topic: String(topic),
        stance: _clampMind(Math.round(stanceDelta), -100, 100),
        confidence: _clampMind(Math.round(35 + confDelta), 10, 100),
        updatedTick: (world && world.tick) || 0
      };
      m.beliefs.unshift(b);
      if (m.beliefs.length > MIND_CAPS_V310.beliefs) {
        m.beliefs.sort((a, c) => (c.confidence || 0) - (a.confidence || 0));
        m.beliefs.length = MIND_CAPS_V310.beliefs;
      }
    } else {
      b.stance = _clampMind(Math.round(b.stance + stanceDelta), -100, 100);
      b.confidence = _clampMind(Math.round((b.confidence || 40) + confDelta), 10, 100);
      b.updatedTick = (world && world.tick) || 0;
    }
    return b;
  }

  function addMindMemoryV310(world, npc, mem) {
    if (!npc || !mem) return null;
    if (!npc.mind) ensureHumanCoreV310(world, npc);
    const m = npc.mind;
    const yearNow = (world && world.year) || 2026;
    const type = MIND_MEMORY_TYPES_V310.includes(mem.type) ? mem.type : 'general';
    const isTrauma = type === 'betrayal' || type === 'humiliation' || type === 'defeat' || type === 'loss';
    const rawActors = Array.isArray(mem.actorIds) ? mem.actorIds : [];
    const resolvedActors = resolveMindTargetIdsV310(world, rawActors).filter((id) => id !== npc.id).slice(0, 4);
    const defaultTags = (type === 'victory' || type === 'defeat') ? ['glory', 'order']
      : (type === 'betrayal' || type === 'humiliation') ? ['glory', 'kin']
      : (type === 'scandal') ? ['justice', 'legacy']
      : (type === 'promotion') ? ['legacy', 'order']
      : [];
    const entry = {
      id: mem.id || `MEM_${yearNow}_${(world && world.tick) || 0}_${m.memories.length + 1}`,
      year: Number(mem.year) || yearNow,
      type,
      valence: _clampMind(mem.valence !== undefined ? mem.valence : (isTrauma ? -65 : 45), -100, 100),
      importance: _clampMind(mem.importance !== undefined ? mem.importance : (isTrauma ? 75 : 50), 10, 100),
      actorIds: resolvedActors,
      valueTags: Array.isArray(mem.valueTags) && mem.valueTags.length > 0 ? mem.valueTags.slice(0, 4) : defaultTags,
      decay: Number.isFinite(mem.decay) ? mem.decay : (isTrauma ? 0.02 : 0.08),
      permanent: Boolean(mem.permanent || (Number(mem.importance) >= 85)),
      text: String(mem.text || '')
    };
    m.memories.unshift(entry);
    // Evict lowest effective-weight non-permanent memory when over cap
    if (m.memories.length > MIND_CAPS_V310.memories) {
      let dropIdx = -1;
      let minW = Infinity;
      for (let i = 0; i < m.memories.length; i++) {
        if (m.memories[i].permanent) continue;
        const w = _memoryEffectiveWeightV310(m.memories[i], yearNow);
        if (w < minW) { minW = w; dropIdx = i; }
      }
      if (dropIdx >= 0) m.memories.splice(dropIdx, 1);
      else m.memories.length = MIND_CAPS_V310.memories;
    }
    // Mirror text into legacy npc.memories unless caller already wrote legacy
    if (entry.text && !mem._skipLegacyMirror) {
      if (!Array.isArray(npc.memories)) npc.memories = [];
      npc.memories.unshift({ year: entry.year, text: entry.text });
      if (npc.memories.length > 10) npc.memories.length = 10;
    }
    // Betrayal / Humiliation / Defeat automatically update mind.relations for NPC actors
    if ((type === 'betrayal' || type === 'humiliation' || type === 'defeat') && entry.actorIds.length > 0) {
      const relDelta = type === 'betrayal'
        ? { warmth: -35, trust: -40, grudge: +45 }
        : (type === 'humiliation' ? { warmth: -22, trust: -18, grudge: +30 } : { warmth: -14, respect: +8, grudge: +18, fear: +10 });
      for (let i = 0; i < entry.actorIds.length; i++) {
        const aid = entry.actorIds[i];
        if (!world || !world.states || !world.states[aid]) {
          updateMindRelationV310(world, npc, aid, relDelta, false);
        }
      }
    }
    return entry;
  }

  function _findOrCreateMindRelationV310(npc, targetId) {
    if (!npc || !npc.mind || !targetId || targetId === npc.id) return null;
    const rels = npc.mind.relations;
    for (let i = 0; i < rels.length; i++) {
      if (rels[i].targetId === targetId) return rels[i];
    }
    const created = { targetId, warmth: 0, trust: 45, respect: 45, fear: 5, debt: 0, grudge: 0 };
    rels.push(created);
    if (rels.length > MIND_CAPS_V310.relations) {
      // Protect high grudge or high debt relations from eviction
      let dropIdx = -1;
      let minSal = Infinity;
      for (let i = 0; i < rels.length; i++) {
        const r = rels[i];
        if (r.targetId === targetId) continue;
        if (r.grudge >= 40 || r.debt >= 30) continue;
        const sal = Math.abs(r.warmth) + r.grudge * 1.5 + r.debt * 1.3;
        if (sal < minSal) { minSal = sal; dropIdx = i; }
      }
      if (dropIdx >= 0) rels.splice(dropIdx, 1);
      else rels.length = MIND_CAPS_V310.relations;
    }
    return created;
  }

  function updateMindRelationV310(world, npc, targetId, delta = {}, symmetric = true) {
    if (!npc || !targetId || targetId === npc.id) return null;
    if (!npc.mind) ensureHumanCoreV310(world, npc);
    const rel = _findOrCreateMindRelationV310(npc, targetId);
    if (!rel) return null;
    if (delta.warmth) rel.warmth = _clampMind(rel.warmth + delta.warmth, -100, 100);
    if (delta.trust) rel.trust = _clampMind(rel.trust + delta.trust, 0, 100);
    if (delta.respect) rel.respect = _clampMind(rel.respect + delta.respect, 0, 100);
    if (delta.fear) rel.fear = _clampMind(rel.fear + delta.fear, 0, 100);
    if (delta.debt) rel.debt = _clampMind(rel.debt + delta.debt, 0, 100);
    if (delta.grudge) rel.grudge = _clampMind(rel.grudge + delta.grudge, 0, 100);

    if (symmetric && world && world.npcs && world.npcs[targetId]) {
      const other = world.npcs[targetId];
      if (!other.mind) ensureHumanCoreV310(world, other);
      const oRel = _findOrCreateMindRelationV310(other, npc.id);
      if (oRel) {
        if (delta.warmth) oRel.warmth = _clampMind(oRel.warmth + Math.round(delta.warmth * 0.75), -100, 100);
        if (delta.trust) oRel.trust = _clampMind(oRel.trust + Math.round(delta.trust * 0.65), 0, 100);
        if (delta.grudge) oRel.grudge = _clampMind(oRel.grudge + Math.round(delta.grudge * 0.65), 0, 100);
      }
    }
    return rel;
  }

  function updateNpcAffectAndDrivesV310(world, npc, situation = {}) {
    if (!npc) return;
    if (!npc.mind) ensureHumanCoreV310(world, npc);
    const m = npc.mind;
    const tr = m.traits;
    const af = m.affect;
    const dr = m.drives;
    const st = world && world.states ? world.states[npc.stateId] : null;

    const quirks = Array.isArray(m.quirks) ? m.quirks : [];
    const vals = m.values || MIND_PRESETS_V310.SATISFICER.values;
    const isHotTempered = quirks.includes('HOT_TEMPERED');

    // 1. Mood mean-reversion scaled by selfRegulation (HOT_TEMPERED cools slower)
    const revRate = (0.08 + (tr.selfRegulation / 100) * 0.14) * (isHotTempered ? 0.55 : 1.0);
    af.mood = _clampMind(Math.round(af.mood * (1 - revRate)), -100, 100);

    // 2. State & situational drivers (Wave 1: fixed isActiveWar schema check!)
    const warsList = Array.isArray(world && world.wars) ? world.wars : Object.values((world && world.wars) || {});
    const isAtWar = Boolean(st && warsList.some((w) => (typeof isActiveWar === 'function' ? isActiveWar(w) : Boolean(w && (w.status === 'War' || w.active))) && (w.attackerId === st.id || w.defenderId === st.id)));
    const gdpRef = st ? Math.max(20, st.gdpB || 100) : 100;
    const treasuryRatio = st ? ((st.treasuryB || 0) / gdpRef) : 0.25;
    const stab = st ? (st.stability ?? 70) : 70;
    const app = st ? (st.approval ?? 65) : 65;
    const lowStab = st && stab < 55;
    const highStab = st && stab >= 74;
    const lowApp = st && app < 52;
    const econPress = st ? (st.economicPressure || 24) : 24;
    const oppPress = st ? (st.oppositionPressure || 28) : 28;
    const warExh = st ? (st.warExhaustion || 0) : 0;
    const lostCitiesCount = st && Array.isArray(st.lostCities) ? st.lostCities.length : 0;
    const hasScandal = Boolean(st && ((st.democracyState && st.democracyState.activeScandal) || (world && world.scandalV240 && Array.isArray(world.scandalV240.active) && world.scandalV240.active.some((sc) => sc && sc.stateId === st.id && sc.status !== 'RESOLVED'))));
    const regStr = st ? String(st.regimeCategory || st.governmentType || '') : '';
    const isCentralized = /Autocracy|Military|Junta|One-Party|Monarchy|Dictator/i.test(regStr);
    // Reconcile any direct legacy npc.relationships writes into mind.relations (100% sync)
    if (Array.isArray(npc.relationships) && npc.relationships.length > 0) {
      for (let ri = 0; ri < npc.relationships.length; ri++) {
        const lr = npc.relationships[ri];
        if (!lr || !lr.targetId || lr.targetId === npc.id) continue;
        if (!m.relations.some((mr) => mr && mr.targetId === lr.targetId)) {
          const isEnemy = lr.type === 'enemy' || lr.type === 'rival' || lr.type === 'suspectedEnemy' || (Number(lr.strength) || 0) < 0;
          const str = Math.abs(Number(lr.strength) || 30);
          updateMindRelationV310(world, npc, lr.targetId, isEnemy
            ? { warmth: -Math.round(str * 0.6), trust: -25, grudge: Math.round(20 + str * 0.45), fear: 12 }
            : { warmth: Math.round(str * 0.55), trust: 10, respect: 8, debt: lr.type === 'patron' ? 20 : 0 }, false);
        }
      }
    }
    const maxGrudge = m.relations.reduce((mx, r) => Math.max(mx, r.grudge || 0), 0);
    const warmRelCount = m.relations.filter((r) => (r.warmth || 0) >= 25).length;

    // Stress dynamics: realistic baseline tension + contextual stressors (capped single-step decay so prolonged high stress heals gradually)
    const stressScale = (1.24 - tr.selfRegulation / 200) * (isHotTempered ? 1.15 : 1.0);
    let targetStress = (npc.tier >= 3 ? 22 : 14)
      + (isAtWar ? 34 : 0)
      + (lowStab ? 22 : 0)
      + (hasScandal ? 26 : 0)
      + (lowApp ? 14 : 0)
      + (lostCitiesCount > 0 ? Math.min(24, lostCitiesCount * 10) : 0)
      + (warExh * 0.35)
      + Math.max(0, econPress - 36) * 0.48
      + Math.max(0, oppPress - 42) * 0.38
      + (situation.threat ? 18 : 0)
      + (situation.humiliation ? 20 : 0)
      - (highStab && !isAtWar && !hasScandal ? 6 : 0);
    targetStress = _clampMind(Math.round(targetStress * stressScale), 6, 98);
    let stressStep = Math.round((targetStress - af.stress) * 0.30);
    if (stressStep < -7) stressStep = -7;
    if (situation.humiliation) af.mood = _clampMind(af.mood - Math.round(12 * (isHotTempered ? 1.35 : 1)), -100, 100);
    if (situation.win) {
      af.confidence = _clampMind(af.confidence + 6, 5, 99);
      af.mood = _clampMind(af.mood + 10, -100, 100);
      af.hubris = _clampMind(af.hubris + 6, 0, 100);
    }
    af.stress = _clampMind(af.stress + stressStep, 4, 100);

    // Fatigue, Hubris, Paranoia & Confidence contextual equilibrium (zero collapse to 0)
    const targetFatigue = _clampMind(Math.round(
      (npc.tier >= 3 ? 16 : 10)
      + (isAtWar ? 18 : 0)
      + (hasScandal ? 12 : 0)
      + ((npc.age || 45) > 62 ? Math.min(22, ((npc.age || 45) - 62) * 1.4) : 0)
      + (situation.overload ? 18 : 0)
      + (af.stress * 0.18)
    ), 5, 95);
    af.fatigue = _clampMind(af.fatigue + Math.round((targetFatigue - af.fatigue) * 0.25), 4, 100);

    const targetHubris = _clampMind(Math.round(
      (npc.tier >= 3 ? 22 : 12)
      + (npc.positionId === 'HEAD_OF_STATE' ? 12 : 0)
      + Math.max(-14, (app - 55) * 0.45)
      + Math.min(24, (npc.achievements || 0) * 3)
      + (quirks.includes('VAIN') ? 14 : 0)
      + (isCentralized && npc.positionId === 'HEAD_OF_STATE' ? 10 : 0)
      - (lostCitiesCount > 0 ? 14 : 0)
      - (hasScandal ? 10 : 0)
    ), 5, 95);
    if (!situation.win) af.hubris = _clampMind(af.hubris + Math.round((targetHubris - af.hubris) * 0.22), 4, 100);

    const targetParanoia = _clampMind(Math.round(
      10
      + (isCentralized ? 16 : 0)
      + (hasScandal ? 18 : 0)
      + (isAtWar ? 10 : 0)
      + (lowStab ? 12 : 0)
      + ((100 - tr.integrity) * 0.25)
      + (quirks.includes('PARANOID') ? 20 : 0)
      + (maxGrudge * 0.22)
    ), 4, 96);
    af.paranoia = _clampMind(af.paranoia + Math.round((targetParanoia - af.paranoia) * 0.24), 4, 100);

    const targetConf = _clampMind(Math.round(
      45 + (npc.authority || 40) * 0.22 + (app - 55) * 0.25 + Math.min(14, (npc.achievements || 0) * 2) - (lostCitiesCount > 0 ? 12 : 0) - (af.stress > 65 ? 10 : 0)
    ), 12, 96);
    if (!situation.win) af.confidence = _clampMind(af.confidence + Math.round((targetConf - af.confidence) * 0.18), 8, 98);

    // Integrity Scar: accumulates under prolonged severe stress (>= 72), heals slowly in peace (<= 35)
    if (af.stress >= 72) {
      af.integrityScar = _clampMind((af.integrityScar || 0) + 1.5, 0, 30);
    } else if (af.stress <= 35 && !isAtWar && (af.integrityScar || 0) > 0) {
      af.integrityScar = _clampMind((af.integrityScar || 0) - 0.5, 0, 30);
    }

    // 3. 8 Drives — contextual equilibrium (zero collapse to floor 4 or false 95 ceiling!)
    const moveDrive = (dObj, target) => {
      if (!dObj) return;
      const tVal = _clampMind(Math.round(target), 6, 94);
      const step = Math.round((tVal - dObj.deficit) * 0.28);
      dObj.deficit = _clampMind(dObj.deficit + (step !== 0 ? step : (tVal > dObj.deficit ? 1 : (tVal < dObj.deficit ? -1 : 0))), 6, 95);
    };
    const notTopOffice = npc.positionId !== 'HEAD_OF_STATE';
    const debtPct = (st && st.sovereignDebt && st.sovereignDebt.debtToGdpPct) || 40;
    const coalStab = st ? (st.coalitionStability ?? 70) : 70;
    const rivalCount = st && Array.isArray(st.rivalries) ? st.rivalries.length : 0;
    const traumaCount = m.memories.filter((mem) => mem && (mem.type === 'betrayal' || mem.type === 'humiliation' || mem.type === 'defeat')).length;

    moveDrive(dr.security, 16 + (isAtWar ? 36 : 0) + (lowStab ? 22 : 0) + Math.min(18, rivalCount * 5) + (lostCitiesCount > 0 ? 16 : 0) + (tr.caution * 0.14) - (highStab && !isAtWar ? 8 : 0));
    moveDrive(dr.wealth, 14 + (treasuryRatio < 0.015 ? 24 : (treasuryRatio < 0.04 ? 10 : 0)) + Math.max(0, econPress - 25) * 0.55 + (debtPct > 100 ? 14 : 0) + ((npc.wealthM || 10) < 5 ? 10 : 0) + (vals.prosperity * 0.45));
    moveDrive(dr.honor, 14 + (situation.humiliation ? 36 : 0) + (lostCitiesCount > 0 ? 24 : 0) + (hasScandal ? 16 : 0) + (vals.glory * 0.52) - (situation.win ? 18 : 0) - Math.min(14, (npc.achievements || 0) * 2));
    moveDrive(dr.power, 14 + ((tr.ambition > 58 && notTopOffice) ? Math.round((tr.ambition - 45) * 0.65) : 0) + (lowApp ? 16 : 0) + (coalStab < 55 ? 14 : 0) + Math.max(0, oppPress - 45) * 0.35 + (npc.positionId === 'OPPOSITION_LEADER' ? 22 : 0));
    moveDrive(dr.belonging, 14 + (m.relations.length < 2 ? 22 : 0) + (lowApp ? 12 : 0) + (vals.kin * 0.42) - Math.min(16, warmRelCount * 4));
    moveDrive(dr.autonomy, 14 + (st && st.vassalOf ? 44 : 0) + (isCentralized && notTopOffice ? 16 : 0) + (npc.positionId === 'CITY_GOVERNOR' ? 10 : 0) + (vals.autonomy * 0.45));
    moveDrive(dr.purpose, 16 + (lowStab ? 16 : 0) + (econPress > 45 ? 12 : 0) + (vals.ideology * 0.48) + (vals.justice * 0.35) - (highStab ? 8 : 0));
    dr.vengeance.deficit = _clampMind(Math.max(Math.round(maxGrudge * 0.80), Math.min(60, traumaCount * 14)), 0, 95);

    // 4. Organic worldview beliefs updated from lived state reality
    if (st) {
      if (isAtWar && lostCitiesCount > 0) updateMindBeliefV310(world, npc, 'war_risky', 14, 8);
      else if (isAtWar && (st.occupiedCities || []).length > 0) updateMindBeliefV310(world, npc, 'force_works', 12, 8);
      if (econPress > 52) updateMindBeliefV310(world, npc, 'economy_crisis', 14, 8);
      else if (econPress < 28 && highStab) updateMindBeliefV310(world, npc, 'economy_crisis', -10, 4);
      if (lowStab || oppPress > 55) updateMindBeliefV310(world, npc, 'regime_fragile', 14, 8);
      else if (highStab) updateMindBeliefV310(world, npc, 'regime_fragile', -10, 4);
    }

    syncLegacyNpcFieldsV310(world, npc);
  }

  // =========================================================================
  // UNIFIED 9-STEP DECISION KERNEL (`Mind`) & PLUGIN REGISTRY
  // =========================================================================

  const _mindSensorsV310 = [];
  const _mindActionGeneratorsV310 = [];
  const _mindEffectorsV310 = {};

  function _composeReasonThV310(chosen, vetoed, aspirationStopped, T, dominantTerms) {
    const label = (chosen && (chosen.labelTh || chosen.summaryTh || chosen.id)) || 'รอดูสถานการณ์';
    const topPos = dominantTerms.filter((d) => d.val > 0).slice(0, 2);
    const topNeg = dominantTerms.filter((d) => d.val < 0).slice(0, 1);
    const parts = [];
    if (topPos.length > 0) {
      parts.push('แรงหนุนหลัก: ' + topPos.map((d) => `${MIND_TERM_LABELS_TH_V310[d.key] || d.key} (+${Math.round(d.val)})`).join(', '));
    }
    if (topNeg.length > 0) {
      parts.push('แรงต้าน: ' + topNeg.map((d) => `${MIND_TERM_LABELS_TH_V310[d.key] || d.key} (${Math.round(d.val)})`).join(', '));
    }
    if (vetoed.length > 0) {
      parts.push(`ปฏิเสธ ${vetoed.length} ทางเลือกที่ขัดหลักการ/เส้นแดง`);
    }
    if (aspirationStopped) {
      parts.push('พอใจในทางเลือกที่เพียงพอแล้ว');
    }
    const detail = parts.length > 0 ? ` (${parts.join(' | ')}; T=${T.toFixed(1)})` : '';
    return `เลือก [${label}]${detail}`;
  }

  function evaluateOptionsV310(world, npc, domain, rawOptions, rngInstance = null, ctx = {}) {
    if (!npc || !Array.isArray(rawOptions) || rawOptions.length === 0) return null;
    const readOnly = Boolean(ctx.readOnly);
    const m = npc.mind || (readOnly ? null : ensureHumanCoreV310(world, npc, rngInstance));
    const tr = (m && m.traits) || {
      intelligence: npc.intelligence || 65, cunning: 55, empathy: 55, selfRegulation: 58, socialAttunement: 58,
      ambition: (npc.personality && npc.personality.ambition) || 55,
      caution: (npc.personality && npc.personality.caution) || 55,
      integrity: (npc.personality && npc.personality.integrity) || 60,
      aggression: (npc.personality && npc.personality.aggression) || 45,
      loyaltyToOffice: (npc.personality && npc.personality.loyalty) || 65,
      reformDrive: 50
    };
    const vals = (m && m.values) || MIND_PRESETS_V310.SATISFICER.values;
    const af = (m && m.affect) || { mood: 0, stress: 25, hubris: 20, paranoia: 15, fatigue: 15, confidence: 55, integrityScar: 0 };
    const dr = (m && m.drives) || {};
    const redLines = (m && Array.isArray(m.redLines)) ? m.redLines : [];
    const identities = (m && Array.isArray(m.identity)) ? m.identity : [];
    const quirks = (m && Array.isArray(m.quirks)) ? m.quirks : [];
    const habits = (m && Array.isArray(m.habits)) ? m.habits : [];
    const commitments = (m && Array.isArray(m.commitments)) ? m.commitments : [];
    const memories = (m && Array.isArray(m.memories)) ? m.memories : [];
    const relations = (m && Array.isArray(m.relations)) ? m.relations : [];
    const effectiveIntegrity = _clampMind(tr.integrity - (af.integrityScar || 0), 0, 100);
    const echoPct = (m && Number.isFinite(m.echoChamberPct)) ? m.echoChamberPct : 0;
    const yearNow = (world && world.year) || 2026;

    // Step 3: Inject mind.wait (unless caller disables wait) + salience bonus for habit/identity + Top-N Consideration Cut BEFORE scoring!
    const candidates = rawOptions.slice();
    if (!ctx.noWait && !candidates.some((o) => o && o.id === 'mind.wait')) {
      candidates.push({
        id: 'mind.wait',
        module: 'mind',
        labelTh: 'รอดูสถานการณ์และประเมินเพิ่มเติม',
        summaryTh: 'รอดูสถานการณ์',
        appeals: { order: 8, prosperity: 4, glory: -4, kin: 2, justice: 4, autonomy: 4, ideology: 0, legacy: -2 },
        tags: { risk: 5, force: 0, corrupt: 0, impulse: 0, public: 0, years: 0, habitId: 'mind.wait' },
        targets: [],
        salience: _clampMind(28 + Math.round(tr.caution * 0.45) + Math.round(af.fatigue * 0.25), 18, 82),
        reversible: true
      });
    }

    const withSalience = candidates.map((opt) => {
      let sal = Number.isFinite(opt.salience) ? opt.salience : 50;
      const hId = (opt.tags && opt.tags.habitId) || opt.id;
      const hab = habits.find((h) => h && h.habitId === hId);
      if (hab) sal += Math.min(18, (hab.strength || 0) * 0.25);
      if (opt.identity && identities.includes(opt.identity)) sal += 10;
      // Personality & affect salience lift (e.g., aggressive/stressed actor sees forceful options first)
      const tForce = (opt.tags && opt.tags.force) || 0;
      if (tForce > 40) sal += (tr.aggression - 50) * 0.22 + (af.stress > 60 ? 8 : 0);
      const tCorrupt = (opt.tags && opt.tags.corrupt) || 0;
      if (tCorrupt >= 50) sal += (50 - effectiveIntegrity) * 0.45 + (tr.cunning - 50) * 0.25;
      if (opt.isStatusQuo && quirks.includes('DOGMA_BOUND')) sal += 10;
      return { opt, sal };
    });
    withSalience.sort((a, b) => b.sal - a.sal);

    const N = ctx.maxOptions || (2 + Math.round(tr.intelligence / 40)); // 2..5
    const considered = withSalience.slice(0, Math.min(withSalience.length, Math.max(2, N)));
    const ignoredBecauseUnseen = Math.max(0, withSalience.length - considered.length);

    // Step 4: Veto Before Utility
    const vetoed = [];
    const survived = [];
    const survivalCrisis = (dr.security && dr.security.deficit >= 85) || Boolean(ctx.survivalCrisis);

    for (let i = 0; i < considered.length; i++) {
      const { opt, sal } = considered[i];
      const tags = opt.tags || {};
      let isVetoed = false;

      // Veto 1: Corruption vs effectiveIntegrity
      if ((tags.corrupt || 0) >= 60) {
        let thresh = 75;
        if (af.stress >= 80 && tr.selfRegulation < 40) thresh = 100; // stress breaks threshold down by 25 (effectiveIntegrity - 25 < 75)
        const effCheck = (af.stress >= 80 && tr.selfRegulation < 40) ? (effectiveIntegrity - 25) : effectiveIntegrity;
        if (effCheck >= 75) isVetoed = true;
      }

      // Veto 2: Force >= 70 against warm non-grudge person (resolves State IDs -> Head/Council NPC IDs!)
      const vetoTargets = resolveMindTargetIdsV310(world, opt.targets);
      if (!isVetoed && (tags.force || 0) >= 70 && vetoTargets.length > 0) {
        for (let ti = 0; ti < vetoTargets.length; ti++) {
          const tid = vetoTargets[ti];
          const rel = relations.find((r) => r.targetId === tid);
          if (rel && rel.warmth > 70 && rel.grudge < 30) {
            const hasBetrayal = memories.some((mem) => mem.type === 'betrayal' && mem.actorIds.includes(tid));
            if (!hasBetrayal && !(tr.loyaltyToOffice < 25 && opt.officeDirected)) {
              isVetoed = true;
              break;
            }
          }
        }
      }

      // Veto 3: Betrays held identity
      if (!isVetoed && opt.betrayIdentity && identities.includes(opt.betrayIdentity) && af.stress < 85) {
        isVetoed = true;
      }

      // Veto 4: Sacred Red Lines (unless survival crisis)
      if (!isVetoed && !survivalCrisis && Array.isArray(opt.violatesRedLines)) {
        for (let ri = 0; ri < opt.violatesRedLines.length; ri++) {
          if (redLines.includes(opt.violatesRedLines[ri])) {
            isVetoed = true;
            break;
          }
        }
      }

      if (isVetoed) vetoed.push(opt.id);
      else survived.push({ opt, sal });
    }

    // Fallback if everything was vetoed: allow mind.wait or least-violating option
    if (survived.length === 0) {
      const waitItem = considered.find((c) => c.opt.id === 'mind.wait') || considered[0];
      survived.push(waitItem);
    }

    // Step 5: Score in the person's currency (U)
    const formativeEvents = (m && Array.isArray(m.formativeEvents)) ? m.formativeEvents : [];
    const beliefs = (m && Array.isArray(m.beliefs)) ? m.beliefs : [];
    const ideo6 = (m && m.ideology6) || { econ: 0, social: 0, national: 0, authority: 0, security: 0, faith: 0 };
    const gamma = 0.35 + 0.65 * (tr.intelligence / 100) * (0.45 + 0.55 * (tr.selfRegulation / 100));
    const inLossFrame = Boolean(ctx.inLossFrame) || (af.stress >= 60) || ((dr.security && dr.security.deficit >= 65) || (dr.power && dr.power.deficit >= 65));
    const sigmaBase = 8 * (1 - tr.intelligence / 130) * (1 + af.stress / 100) * (1 + af.fatigue / 120);
    const sigma = formativeEvents.includes('ELITE_ACADEMY') ? (sigmaBase * 0.88) : sigmaBase;

    const scored = [];
    for (let i = 0; i < survived.length; i++) {
      const { opt, sal } = survived[i];
      const appeals = opt.appeals || {};
      const tags = opt.tags || {};
      const terms = [];
      const optTargets = resolveMindTargetIdsV310(world, opt.targets);

      // 5a. ValueFit with Future Discount (gamma ^ years)
      const years = Math.max(0, Number(tags.years) || 0);
      const timeFactor = years > 0 ? Math.pow(gamma, years) : 1;
      let valueFit = 0;
      for (let vi = 0; vi < MIND_VALUE_KEYS_V310.length; vi++) {
        const vk = MIND_VALUE_KEYS_V310[vi];
        const ap = Number(appeals[vk]) || 0;
        if (ap !== 0) {
          const contrib = ap * ((vals[vk] || 10) / 100) * timeFactor;
          valueFit += contrib;
          terms.push({ key: vk, val: contrib });
        }
      }

      // 5b. DrivePull (relief of high-deficit drives, weighted by individual drive.weight!)
      let drivePull = 0;
      if (opt.relievesDrives && typeof opt.relievesDrives === 'object') {
        const dkList = Object.keys(opt.relievesDrives);
        for (let di = 0; di < dkList.length; di++) {
          const dk = dkList[di];
          const dObj = dr[dk];
          if (dObj) {
            const wMult = 0.55 + ((Number(dObj.weight) || 40) / 90);
            drivePull += (Number(opt.relievesDrives[dk]) || 0) * (dObj.deficit / 100) * 0.30 * wMult;
          }
        }
        if (Math.abs(drivePull) >= 2) terms.push({ key: 'drive', val: drivePull });
      }

      // 5c. RelationPull (warmth, grudge, debt, empathy — averaged across resolved State/NPC IDs & clamped)
      let relationPull = 0;
      if (optTargets.length > 0) {
        const isForce = (tags.force || 0) >= 40;
        let relMatches = 0;
        for (let ti = 0; ti < optTargets.length; ti++) {
          const tid = optTargets[ti];
          const rel = relations.find((r) => r.targetId === tid);
          if (!rel) continue;
          relMatches++;
          if (isForce) {
            relationPull += (rel.grudge - rel.warmth) * 0.28;
            if (rel.warmth >= 0) relationPull -= (tr.empathy / 100) * 14;
          } else {
            relationPull += (rel.warmth - rel.grudge) * 0.28 + rel.debt * 0.18;
          }
        }
        if (relMatches > 1) relationPull /= relMatches;
        relationPull = _clampMind(relationPull, -38, 38);
        if (Math.abs(relationPull) >= 2) terms.push({ key: relationPull < 0 ? 'grudge' : 'relation', val: relationPull });
      }

      // 5d. MemoryPull (importance-weighted exponential decay, clamped to prevent runaway stacking)
      let memoryPull = 0;
      const optValTags = Object.keys(appeals).filter((k) => (appeals[k] || 0) > 15);
      for (let mi = 0; mi < memories.length; mi++) {
        const mem = memories[mi];
        const matchActor = optTargets.length > 0 && mem.actorIds.some((a) => optTargets.includes(a));
        const matchTag = mem.valueTags.length > 0 && mem.valueTags.some((vt) => optValTags.includes(vt));
        if (!matchActor && !matchTag) continue;
        const effW = _memoryEffectiveWeightV310(mem, yearNow) / 100;
        if (mem.type === 'defeat') {
          if ((tags.force || 0) >= 40) memoryPull -= 28 * effW;
        } else if (mem.type === 'victory') {
          if ((tags.force || 0) >= 40) memoryPull += 16 * effW;
        } else if (mem.type === 'betrayal') {
          if (matchActor) memoryPull += ((tags.force || 0) >= 40 ? +32 : -34) * effW;
        } else if (mem.type === 'humiliation') {
          if ((tags.force || 0) >= 40) memoryPull += (12 + tr.aggression * 0.25) * effW;
        } else {
          memoryPull += (mem.valence / 100) * 14 * effW;
        }
      }
      memoryPull = _clampMind(memoryPull, -42, 42);
      if (Math.abs(memoryPull) >= 2) terms.push({ key: 'memory', val: memoryPull });

      // 5e. MoodPush (smooth continuous mood curve — fixes 0 -> -1 step jump!) & Aggression & Empathy
      const force = Number(tags.force) || 0;
      const moodPush = ((-af.mood / 100) * force * (1 - tr.selfRegulation / 100) * 0.42)
        + (force > 0 ? (tr.aggression - 50) * (force / 100) * 0.35 : 0)
        - (force >= 50 ? (tr.empathy / 100) * 12 : 0);
      if (Math.abs(moodPush) >= 2) terms.push({ key: 'mood', val: moodPush });

      // 5f. RiskCost (Prospect Framing + Confidence + Hubris + Echo Chamber distortion + Gambler quirk)
      let perceivedRisk = Number(tags.risk) || 0;
      const confFactor = _clampMind(1 - ((af.confidence - 55) / 220), 0.74, 1.24);
      perceivedRisk *= confFactor;
      if (af.hubris > 55) perceivedRisk *= (1 - (af.hubris - 55) / 140);
      if (echoPct > 35 && force >= 40) perceivedRisk *= (1 - (echoPct - 35) / 160);
      if (quirks.includes('GAMBLER')) perceivedRisk *= 0.78;
      let riskCost = inLossFrame
        ? perceivedRisk * (tr.caution / 100) * 0.22 // Loss frame -> risk-seeking!
        : perceivedRisk * (tr.caution / 100) * 0.55;
      if (opt.requiresTrust && af.paranoia > 50) riskCost += (af.paranoia - 50) * 0.38;
      if (Math.abs(riskCost) >= 2) terms.push({ key: 'risk', val: -riskCost });

      // 5g. Habit, Commitment (Sunk Cost), Face, Cunning, Reform, Ideology6, Beliefs, Formative, Quirks, Office, Ambition, Identity
      const hId = tags.habitId || opt.id;
      const hab = habits.find((h) => h && h.habitId === hId);
      const habitBonus = hab ? Math.min(8, (hab.strength || 0) * 0.12) : 0;
      if (habitBonus >= 2) terms.push({ key: 'habit', val: habitBonus });

      const comm = commitments.find((c) => c && (c.actionId === opt.id || (opt.sunkCostKey && c.id === opt.sunkCostKey)));
      const commitmentBonus = comm ? (quirks.includes('SUNK_COST_PRONE') ? 16 : 9) : 0;
      if (commitmentBonus > 0) terms.push({ key: 'commitment', val: commitmentBonus });

      let faceBonus = 0;
      if (tags.public) {
        faceBonus = ((tr.socialAttunement / 100) * ((appeals.glory || 0) * 0.18 + (appeals.order || 0) * 0.10));
        if (quirks.includes('VAIN') && (appeals.glory || 0) > 15) faceBonus += 8;
        if (Math.abs(faceBonus) >= 2) terms.push({ key: 'face', val: faceBonus });
      }

      const cunningBonus = (tags.covert || (tags.corrupt || 0) > 20) ? ((tr.cunning - 50) * 0.22) : 0;
      const reformBonus = (opt.reformLevel || 0) > 0 ? ((tr.reformDrive - 50) * ((opt.reformLevel || 0) / 100) * 0.25) : 0;

      // Ideology6 alignment
      let ideology6Bonus = 0;
      if (opt.ideologyTarget && typeof opt.ideologyTarget === 'object') {
        const axKeys = Object.keys(opt.ideologyTarget);
        for (let ai = 0; ai < axKeys.length; ai++) {
          const ak = axKeys[ai];
          if (Number.isFinite(ideo6[ak])) {
            ideology6Bonus += ((100 - Math.abs(ideo6[ak] - opt.ideologyTarget[ak])) - 50) * 0.08;
          }
        }
      } else {
        if (force >= 55) ideology6Bonus += (ideo6.security * 0.05) + (ideo6.national * 0.04);
        if ((opt.reformLevel || 0) > 0) ideology6Bonus += (-ideo6.authority * 0.05) + (-ideo6.social * 0.04);
        if ((appeals.prosperity || 0) >= 24 && force === 0) ideology6Bonus += (ideo6.econ * 0.03);
      }
      if (Math.abs(ideology6Bonus) >= 2) terms.push({ key: 'ideology6', val: ideology6Bonus });

      // Organic Beliefs pull
      let beliefBonus = 0;
      for (let bi = 0; bi < beliefs.length; bi++) {
        const b = beliefs[bi];
        if (!b || !b.topic) continue;
        const bw = (b.confidence || 40) / 100;
        if (b.topic === 'war_risky' && force >= 50) beliefBonus -= (b.stance / 100) * 10 * bw;
        else if (b.topic === 'force_works' && force >= 50) beliefBonus += (b.stance / 100) * 9 * bw;
        else if (b.topic === 'economy_crisis' && (appeals.prosperity || 0) >= 20) beliefBonus += (b.stance / 100) * 8 * bw;
        else if (b.topic === 'regime_fragile' && (appeals.order || 0) >= 20) beliefBonus += (b.stance / 100) * 7 * bw;
      }
      if (Math.abs(beliefBonus) >= 2) terms.push({ key: 'belief', val: beliefBonus });

      // Formative Events influence
      let formativeBonus = 0;
      if (formativeEvents.length > 0) {
        if (formativeEvents.includes('WARTIME_CHILDHOOD')) {
          if ((appeals.order || 0) >= 20) formativeBonus += 4;
          if (force >= 60 && !inLossFrame) formativeBonus -= 5;
        }
        if (formativeEvents.includes('ECONOMIC_CRASH_YOUTH') && (appeals.prosperity || 0) >= 20) formativeBonus += 5;
        if (formativeEvents.includes('ELITE_ACADEMY') && years >= 1) formativeBonus += 4;
        if (formativeEvents.includes('EXILE_UPBRINGING') && ((appeals.autonomy || 0) >= 15 || (opt.reformLevel || 0) > 0)) formativeBonus += 5;
        if (formativeEvents.includes('DYNASTIC_TUTELAGE') && ((appeals.kin || 0) >= 15 || (appeals.legacy || 0) >= 15)) formativeBonus += 5;
        if (formativeEvents.includes('GRASSROOTS_ORGANIZER') && force === 0 && (appeals.justice || 0) >= 15) formativeBonus += 5;
        if (formativeEvents.includes('MILITARY_DECORATION') && (opt.identity === 'soldier' || (appeals.glory || 0) >= 25)) formativeBonus += 5;
        if (formativeEvents.includes('POLITICAL_DETENTION')) {
          if (force >= 65) formativeBonus -= 7;
          if ((appeals.justice || 0) >= 15 || (appeals.autonomy || 0) >= 15) formativeBonus += 5;
        }
        if (Math.abs(formativeBonus) >= 3) terms.push({ key: 'formative', val: formativeBonus });
      }

      // Quirks (including NEPOTISTIC & HOT_TEMPERED!)
      let quirkBias = 0;
      if (quirks.includes('DOVISH_PACIFIST') && force >= 40) quirkBias -= 14;
      if (quirks.includes('DOGMA_BOUND') && opt.isStatusQuo) quirkBias += 10;
      if (quirks.includes('NEPOTISTIC') && ((appeals.kin || 0) >= 15 || opt.kinTarget)) quirkBias += 8;
      if (quirks.includes('HOT_TEMPERED') && ((tags.impulse || 0) >= 20 || force >= 50) && (af.mood < -10 || af.stress >= 45)) quirkBias += 7;
      if (Math.abs(quirkBias) >= 3) terms.push({ key: 'quirk', val: quirkBias });

      // Identity utility resonance (all 8 identities including merchant, technocrat, ideologue, nationalist)
      let identityBonus = 0;
      if (opt.identity && identities.includes(opt.identity)) identityBonus += 5;
      else if (identities.includes('merchant') && (appeals.prosperity || 0) >= 26 && force === 0) identityBonus += 4;
      else if (identities.includes('technocrat') && years >= 1 && ((appeals.prosperity || 0) >= 18 || (appeals.order || 0) >= 20)) identityBonus += 4;
      else if (identities.includes('ideologue') && (appeals.ideology || 0) >= 16) identityBonus += 4;
      else if (identities.includes('nationalist') && ((appeals.autonomy || 0) >= 16 || (appeals.glory || 0) >= 22)) identityBonus += 4;

      // LoyaltyToOffice & Ambition direct weighting
      let officeBonus = 0;
      if (opt.officeDirected || opt.isStatusQuo || (appeals.order || 0) >= 22) officeBonus += (tr.loyaltyToOffice - 50) * 0.12;
      if ((tags.corrupt || 0) >= 50 || opt.antiOffice) officeBonus -= (tr.loyaltyToOffice - 50) * 0.16;

      let ambitionBonus = 0;
      if ((opt.relievesDrives && (opt.relievesDrives.power || 0) > 0) || (appeals.legacy || 0) >= 18 || (appeals.glory || 0) >= 24) {
        ambitionBonus += (tr.ambition - 50) * 0.12;
      }

      // 5h. Base caller hint (for domain-specific urgency, scaled moderately so personality dominates!)
      const baseHint = Number.isFinite(opt.baseScore) ? (opt.baseScore * 0.35) : 0;

      // 5i. Deterministic SeededRNG Noise (0 unseeded RNG!)
      const noise = (rngInstance && !readOnly) ? sampleGaussianV310(rngInstance) * sigma : 0;

      const U = baseHint + valueFit + drivePull + relationPull + memoryPull + moodPush
        - riskCost + habitBonus + commitmentBonus + faceBonus + cunningBonus + reformBonus
        + ideology6Bonus + beliefBonus + formativeBonus + quirkBias + identityBonus + officeBonus + ambitionBonus + noise;

      scored.push({ opt, sal, U, terms });
    }

    // Step 6: Satisficing (calibrated to empirical U scale so satisficers stop early ~20-35% while ambitious leaders keep searching)
    const aspiration = 29 + tr.ambition * 0.30 - (af.stress >= 65 ? 5 : 0);
    let chosenEntry = null;
    let aspirationStopped = false;
    if (tr.caution <= 75) {
      for (let i = 0; i < scored.length; i++) {
        if (scored[i].U >= aspiration) {
          chosenEntry = scored[i];
          aspirationStopped = true;
          break;
        }
      }
    }

    // Step 7: Dynamic-Temperature Softmax over remaining options
    const T = _clampMind(
      10 * (0.65 + 0.7 * (1 - tr.caution / 100)) * (0.75 + 0.7 * (1 - tr.selfRegulation / 100)) * (1 + af.stress / 200) * (1 + af.fatigue / 260),
      4, 38
    );

    if (!chosenEntry) {
      let uMax = -Infinity;
      for (let i = 0; i < scored.length; i++) if (scored[i].U > uMax) uMax = scored[i].U;
      if (rngInstance && typeof rngInstance.next === 'function') {
        const weights = scored.map((s) => Math.exp(Math.max(-30, Math.min(30, (s.U - uMax) / T))));
        const totalW = weights.reduce((a, b) => a + b, 0);
        let roll = rngInstance.next() * totalW;
        chosenEntry = scored[scored.length - 1];
        for (let i = 0; i < scored.length; i++) {
          roll -= weights[i];
          if (roll <= 0) { chosenEntry = scored[i]; break; }
        }
      } else {
        chosenEntry = scored.slice().sort((a, b) => b.U - a.U)[0];
      }
    }

    // Step 8: Explainable Decision Record & Thai Reason
    const sortedTerms = (chosenEntry.terms || []).slice().sort((a, b) => Math.abs(b.val) - Math.abs(a.val)).slice(0, 3);
    const reasonTh = _composeReasonThV310(chosenEntry.opt, vetoed, aspirationStopped, T, sortedTerms);
    const record = {
      tick: (world && world.tick) || 0,
      year: yearNow,
      domain: domain || 'general',
      actionId: chosenEntry.opt.id,
      labelTh: chosenEntry.opt.labelTh || chosenEntry.opt.summaryTh || chosenEntry.opt.id,
      seen: scored.map((s) => ({ id: s.opt.id, U: Math.round(s.U * 10) / 10, salience: Math.round(s.sal) })),
      vetoed,
      ignoredBecauseUnseen,
      temperature: Math.round(T * 10) / 10,
      aspirationStopped,
      dominantTerms: sortedTerms.map((d) => d.key),
      reasonTh
    };

    if (!readOnly && m) {
      m.log.unshift(record);
      if (m.log.length > MIND_CAPS_V310.log) m.log.length = MIND_CAPS_V310.log;
      npc.humanThought = reasonTh;
      // Integrity scar if corrupt option survived veto under extreme stress
      if (((chosenEntry.opt.tags && chosenEntry.opt.tags.corrupt) || 0) >= 60 && tr.integrity >= 70) {
        m.affect.integrityScar = _clampMind((m.affect.integrityScar || 0) + 4, 0, 30);
      }
      // Fatigue slight bump on full deliberation
      m.affect.fatigue = _clampMind((m.affect.fatigue || 0) + 2, 0, 100);
    }

    return {
      choice: chosenEntry.opt,
      actionId: chosenEntry.opt.id,
      score: chosenEntry.U,
      record,
      scored
    };
  }

  function observeOutcomeV310(world, npc, outcome = {}, rngInstance = null) {
    if (!npc || !outcome) return;
    if (!npc.mind) ensureHumanCoreV310(world, npc, rngInstance);
    const m = npc.mind;
    const af = m.affect;

    if (outcome.success === true) {
      af.mood = _clampMind(af.mood + 10, -100, 100);
      af.confidence = _clampMind(af.confidence + 6, 5, 99);
      af.hubris = _clampMind(af.hubris + 4, 0, 100);
      af.stress = _clampMind(af.stress - 4, 0, 100);
    } else if (outcome.success === false) {
      af.mood = _clampMind(af.mood - 12, -100, 100);
      af.confidence = _clampMind(af.confidence - 7, 5, 99);
      af.stress = _clampMind(af.stress + 8, 0, 100);
      af.hubris = _clampMind(af.hubris - 6, 0, 100);
    }
    if (outcome.humiliation) {
      af.mood = _clampMind(af.mood - 14, -100, 100);
      af.stress = _clampMind(af.stress + 10, 0, 100);
    }
    if (outcome.corruptAct && m.traits.integrity >= 65) {
      af.integrityScar = _clampMind((af.integrityScar || 0) + 3, 0, 30);
    }

    // Update habit strength
    if (outcome.actionId && outcome.actionId !== 'mind.wait') {
      let hab = m.habits.find((h) => h.habitId === outcome.actionId);
      if (!hab) {
        hab = { habitId: outcome.actionId, strength: 15 };
        m.habits.push(hab);
        if (m.habits.length > MIND_CAPS_V310.habits) {
          m.habits.sort((a, b) => b.strength - a.strength);
          m.habits.length = MIND_CAPS_V310.habits;
        }
      } else {
        hab.strength = _clampMind(hab.strength + (outcome.success === false ? -4 : 8), 0, 100);
      }
    }

    // Open or close commitment
    if (outcome.openCommitment) {
      if (!m.commitments.some((c) => c.id === outcome.openCommitment.id)) {
        m.commitments.unshift({
          id: outcome.openCommitment.id,
          actionId: outcome.actionId || outcome.openCommitment.id,
          sinceTick: (world && world.tick) || 0,
          public: Boolean(outcome.openCommitment.public)
        });
        if (m.commitments.length > MIND_CAPS_V310.commitments) m.commitments.length = MIND_CAPS_V310.commitments;
      }
    }
    if (outcome.closeCommitmentId) {
      m.commitments = m.commitments.filter((c) => c.id !== outcome.closeCommitmentId);
    }

    const rawActors = Array.isArray(outcome.actors) ? outcome.actors : (Array.isArray(outcome.actorIds) ? outcome.actorIds : []);

    // Structured memory if significant
    if (outcome.memoryType) {
      addMindMemoryV310(world, npc, {
        type: outcome.memoryType,
        valence: outcome.valence,
        importance: outcome.importance || 60,
        permanent: Boolean(outcome.permanent),
        actorIds: rawActors,
        valueTags: outcome.valueTags || [],
        text: outcome.text || ''
      });
    }

    // Organic belief learning from action outcome
    if (outcome.memoryType === 'victory') updateMindBeliefV310(world, npc, 'force_works', 16, 12);
    else if (outcome.memoryType === 'defeat') updateMindBeliefV310(world, npc, 'war_risky', 18, 14);
    else if (outcome.actionId === 'negotiate' || outcome.actionId === 'compromise') {
      updateMindBeliefV310(world, npc, 'diplomacy_works', outcome.success === false ? -12 : 14, 10);
    }

    // Symmetric relation updates (resolve State IDs -> NPC IDs!)
    const effectiveRelDelta = outcome.relationDelta || (typeof outcome.grudgeDelta === 'number' && outcome.grudgeDelta !== 0
      ? { grudge: outcome.grudgeDelta, trust: -Math.round(Math.abs(outcome.grudgeDelta) * 0.7), warmth: -Math.round(Math.abs(outcome.grudgeDelta) * 0.65) }
      : null);
    if (rawActors.length > 0 && effectiveRelDelta) {
      const resolvedTargets = resolveMindTargetIdsV310(world, rawActors);
      for (let i = 0; i < resolvedTargets.length; i++) {
        const tid = resolvedTargets[i];
        if (!world || !world.states || !world.states[tid]) {
          updateMindRelationV310(world, npc, tid, effectiveRelDelta, true);
        }
      }
    }

    // NEVER overwrite player-locked traits/values! Only sync facade.
    syncLegacyNpcFieldsV310(world, npc);
  }

  function evaluateStateCouncilV310(world, stateOrId, domain, options, rngInstance = null, ctx = {}) {
    const state = typeof stateOrId === 'string' ? (world && world.states ? world.states[stateOrId] : null) : stateOrId;
    if (!world || !state || !Array.isArray(options) || options.length === 0) return null;
    const npcs = Object.values(world.npcs || {}).filter((n) => n && n.stateId === state.id && n.alive !== false && n.positionId !== 'RETIRED');
    const head = npcs.find((n) => n.positionId === 'HEAD_OF_STATE') || null;

    // Constitutional guard: Vacant or zombie head of state CANNOT open wars or sovereign actions!
    if (!head) {
      return { choice: null, actionId: null, vacantHead: true, members: [] };
    }

    // Gather domain-relevant councilors
    const roleMap = {
      war: ['SUPREME_COMMANDER', 'DEFENSE_MINISTER', 'FOREIGN_MINISTER'],
      military: ['SUPREME_COMMANDER', 'DEFENSE_MINISTER', 'ARMY_GENERAL'],
      diplomacy: ['FOREIGN_MINISTER', 'PRIME_MINISTER', 'PARTY_LEADER'],
      finance: ['FINANCE_MINISTER', 'CENTRAL_BANK_GOVERNOR', 'PRIME_MINISTER'],
      intel: ['INTELLIGENCE_CHIEF', 'DEFENSE_MINISTER', 'FOREIGN_MINISTER'],
      politics: ['PRIME_MINISTER', 'PARTY_LEADER', 'INTERIOR_MINISTER']
    };
    const wantedRoles = roleMap[domain] || ['PRIME_MINISTER', 'FOREIGN_MINISTER', 'DEFENSE_MINISTER'];
    const council = [head];
    for (let i = 0; i < wantedRoles.length; i++) {
      const member = npcs.find((n) => n.id !== head.id && n.positionId === wantedRoles[i]);
      if (member && !council.some((c) => c.id === member.id)) council.push(member);
    }

    // Regime-based weight split
    const reg = String(state.regimeCategory || state.governmentType || '');
    const isCentralized = /Autocracy|Military|Junta|One-Party|Monarchy|Dictator/i.test(reg);
    const headWeight = council.length === 1 ? 1.0 : (isCentralized ? 0.78 : 0.48);
    const othersWeight = council.length > 1 ? (1 - headWeight) : 0;
    const otherInfSum = council.slice(1).reduce((s, c) => s + Math.max(10, c.realInfluence || c.authority || 40), 0) || 1;

    const tally = {};
    const memberVotes = [];
    for (let i = 0; i < council.length; i++) {
      const mem = council[i];
      const w = i === 0 ? headWeight : othersWeight * (Math.max(10, mem.realInfluence || mem.authority || 40) / otherInfSum);
      const res = evaluateOptionsV310(world, mem, domain, options, rngInstance, ctx);
      if (res && res.choice) {
        const aid = res.actionId;
        tally[aid] = (tally[aid] || 0) + w;
        memberVotes.push({ npcId: mem.id, name: mem.name, positionId: mem.positionId, weight: Math.round(w * 100) / 100, actionId: aid, reasonTh: res.record.reasonTh });
      }
    }

    let winnerId = null;
    let bestWeight = -1;
    const tallyKeys = Object.keys(tally);
    for (let i = 0; i < tallyKeys.length; i++) {
      if (tally[tallyKeys[i]] > bestWeight) {
        bestWeight = tally[tallyKeys[i]];
        winnerId = tallyKeys[i];
      }
    }
    const chosenOpt = options.find((o) => o.id === winnerId) || (winnerId === 'mind.wait' ? { id: 'mind.wait', labelTh: 'รอดูสถานการณ์' } : null);
    return {
      choice: chosenOpt,
      actionId: winnerId,
      vacantHead: false,
      headId: head.id,
      headWeight,
      isCentralized,
      members: memberVotes
    };
  }

  // Full 9-Step Mind.consider(world, npc, rng) using registered plugins
  function considerMindV310(world, npc, rngInstance = null) {
    if (!world || !npc || npc.alive === false || npc.positionId === 'RETIRED') return null;
    if (!npc.mind) ensureHumanCoreV310(world, npc, rngInstance);

    const rng = rngInstance || new SeededRNG(((world.seed || 2026) + (world.tick || 1) * 199 + hashStr(npc.id)) >>> 0);
    // Step 1: Collect top-K sensor facts
    const allFacts = [];
    for (let i = 0; i < _mindSensorsV310.length; i++) {
      const s = _mindSensorsV310[i];
      if (s.positionIds && s.positionIds.length > 0 && !s.positionIds.includes(npc.positionId)) continue;
      const facts = s.fn(world, npc, rng) || [];
      for (let j = 0; j < facts.length; j++) allFacts.push(facts[j]);
    }
    allFacts.sort((a, b) => (b.salience || 0) - (a.salience || 0));
    const K = 2 + Math.round((npc.mind.traits.intelligence || 65) / 34); // 2..5
    const situation = { facts: allFacts.slice(0, K) };
    for (let i = 0; i < situation.facts.length; i++) {
      const f = situation.facts[i];
      if (f && f.key) situation[f.key] = f.value;
    }

    // Step 2: Update affect & 8 drives
    updateNpcAffectAndDrivesV310(world, npc, situation);

    // Step 3: Collect actions from registered generators
    const actions = [];
    for (let i = 0; i < _mindActionGeneratorsV310.length; i++) {
      const gen = _mindActionGeneratorsV310[i];
      const list = gen.fn(world, npc, situation, rng) || [];
      for (let j = 0; j < list.length; j++) actions.push(list[j]);
    }
    if (actions.length === 0) return null;

    // Steps 3-8
    const result = evaluateOptionsV310(world, npc, 'consider', actions, rng, { situation });
    if (!result || !result.choice) return null;

    // Step 9: Execute registered effector if any
    const eff = _mindEffectorsV310[result.actionId];
    if (typeof eff === 'function') {
      const outcome = eff(world, npc, result.choice, rng);
      if (outcome) observeOutcomeV310(world, npc, outcome, rng);
    }
    return result;
  }

  // Observer / Edit Hub Sandbox APIs
  function applyMindPresetV310(world, npc, presetId, lockFields = true) {
    const preset = MIND_PRESETS_V310[presetId];
    if (!npc || !preset) return false;
    if (!npc.mind) ensureHumanCoreV310(world, npc);
    const m = npc.mind;
    for (let i = 0; i < MIND_TRAIT_KEYS_V310.length; i++) {
      const k = MIND_TRAIT_KEYS_V310[i];
      m.traits[k] = preset.traits[k];
      if (lockFields) m.locks[`trait.${k}`] = true;
    }
    m.values = normalizeMindValuesV310(preset.values);
    if (lockFields) m.locks.values = true;
    m.redLines = preset.redLines.slice(0, MIND_CAPS_V310.redLines);
    m.identity = preset.identity.slice(0, MIND_CAPS_V310.identity);
    npc.cooldownUntilTick = 0;
    npc.playerEdited = true;
    syncLegacyNpcFieldsV310(world, npc);
    return true;
  }

  function injectMindAffectV310(world, npc, delta = {}) {
    if (!npc) return false;
    if (!npc.mind) ensureHumanCoreV310(world, npc);
    const af = npc.mind.affect;
    if (Number.isFinite(delta.mood)) af.mood = _clampMind(af.mood + delta.mood, -100, 100);
    if (Number.isFinite(delta.stress)) af.stress = _clampMind(af.stress + delta.stress, 0, 100);
    if (Number.isFinite(delta.hubris)) af.hubris = _clampMind(af.hubris + delta.hubris, 0, 100);
    if (Number.isFinite(delta.paranoia)) af.paranoia = _clampMind(af.paranoia + delta.paranoia, 0, 100);
    if (Number.isFinite(delta.fatigue)) af.fatigue = _clampMind(af.fatigue + delta.fatigue, 0, 100);
    if (Number.isFinite(delta.confidence)) af.confidence = _clampMind(af.confidence + delta.confidence, 0, 100);
    npc.cooldownUntilTick = 0;
    syncLegacyNpcFieldsV310(world, npc);
    return true;
  }

  function clearMindIntegrityScarV310(world, npc) {
    if (!npc) return false;
    if (!npc.mind) ensureHumanCoreV310(world, npc);
    npc.mind.affect.integrityScar = 0;
    syncLegacyNpcFieldsV310(world, npc);
    return true;
  }

  const Mind = {
    VERSION: HUMAN_CORE_VERSION_V310,
    registerSensor(id, positionIds, fn) {
      if (!id || typeof fn !== 'function') return;
      const idx = _mindSensorsV310.findIndex((s) => s.id === id);
      const rec = { id, positionIds: Array.isArray(positionIds) ? positionIds : [], fn };
      if (idx >= 0) _mindSensorsV310[idx] = rec;
      else _mindSensorsV310.push(rec);
    },
    registerActions(moduleId, fn) {
      if (!moduleId || typeof fn !== 'function') return;
      const idx = _mindActionGeneratorsV310.findIndex((g) => g.moduleId === moduleId);
      const rec = { moduleId, fn };
      if (idx >= 0) _mindActionGeneratorsV310[idx] = rec;
      else _mindActionGeneratorsV310.push(rec);
    },
    registerEffector(actionId, fn) {
      if (!actionId || typeof fn !== 'function') return;
      _mindEffectorsV310[actionId] = fn;
    },
    consider: considerMindV310,
    evaluateOptions: evaluateOptionsV310,
    evaluateStateCouncil: evaluateStateCouncilV310,
    observeOutcome: observeOutcomeV310,
    deriveFacets: deriveMindFacetsV310,
    ensure: ensureHumanCoreV310,
    ensureWorld: ensureWorldHumanCoreV310,
    syncLegacy: syncLegacyNpcFieldsV310,
    plantMemory: addMindMemoryV310,
    updateRelation: updateMindRelationV310,
    injectAffect: injectMindAffectV310,
    applyPreset: applyMindPresetV310,
    clearIntegrityScar: clearMindIntegrityScarV310,
    updateAffectAndDrives: updateNpcAffectAndDrivesV310,
    updateBelief: updateMindBeliefV310,
    resolveTargets: resolveMindTargetIdsV310
  };
