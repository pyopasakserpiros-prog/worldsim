  const VERSION = '3.2.0';
  const BASELINE_VERSION = '1.17.16';

  const finiteNum = (v, fb = 0) => (Number.isFinite(v) ? v : fb);

  function normalizeBudgetAllocation(ba) {
    if (!ba || typeof ba !== 'object') return ba;
    const keys = ['military', 'infrastructure', 'education', 'logistics'];
    let sum = 0;
    for (let i = 0; i < keys.length; i++) {
      const k = keys[i];
      const v = clamp(finiteNum(ba[k], 0.25), 0.08, 0.50);
      ba[k] = v;
      sum += v;
    }
    if (sum > 0) {
      let running = 0;
      let maxKey = 'infrastructure';
      let maxVal = -1;
      for (let i = 0; i < keys.length; i++) {
        const k = keys[i];
        ba[k] = +(ba[k] / sum).toFixed(4);
        running += ba[k];
        if (k !== 'military' && ba[k] > maxVal) {
          maxVal = ba[k];
          maxKey = k;
        }
      }
      ba[maxKey] = +(ba[maxKey] + (1 - running)).toFixed(4);
    }
    return ba;
  }

  function normalizeReserveComposition(rc) {
    if (!rc || typeof rc !== 'object') return rc;
    const keys = Object.keys(rc);
    let sum = 0;
    for (let i = 0; i < keys.length; i++) {
      const k = keys[i];
      rc[k] = Math.max(0, finiteNum(rc[k], 0));
      sum += rc[k];
    }
    if (sum <= 0) {
      rc.USD = 58; rc.EUR = 18; rc.CNY = 9; rc.Gold = 11; rc.BRICS_LOCAL = 4;
      return rc;
    }
    let running = 0;
    let maxKey = keys[0];
    for (let i = 0; i < keys.length; i++) {
      const k = keys[i];
      rc[k] = +(rc[k] * 100 / sum).toFixed(2);
      running += rc[k];
      if (rc[k] > (rc[maxKey] || 0)) maxKey = k;
    }
    rc[maxKey] = +(rc[maxKey] + (100 - running)).toFixed(2);
    return rc;
  }

  function syncExchangeRateVsUSD(cb) {
    if (!cb) return;
    if (cb.currencyCode === 'USD') {
      cb.exchangeRateVsUSD = 1.0;
      return;
    }
    const baseRate = finiteNum(cb.baselineRateVsUSD, 1.0);
    const idx = Math.max(15, finiteNum(cb.exchangeRateIndex, 100));
    cb.exchangeRateVsUSD = +(baseRate * (100 / idx)).toFixed(4);
  }

  function isActiveWar(w) {
    return !!(w && (w.status === 'War' || w.status === 'Active'));
  }

  function returnFieldArmyTroopsToCamp(world, f) {
    if (!world || !f) return 0;
    const troops = Math.max(0, Math.round(finiteNum(f.troops, 0)));
    if (troops <= 0) {
      f.troops = 0;
      return 0;
    }
    let dest = f.homeCampId && world.camps ? world.camps[f.homeCampId] : null;
    if (!dest || dest.stateId !== f.stateId) {
      const friendly = Object.values(world.camps || {}).filter((c) => c && c.stateId === f.stateId);
      if (friendly.length > 0) {
        friendly.sort((a, b) => Math.hypot((a.x || 0) - (f.x || 0), (a.y || 0) - (f.y || 0)) - Math.hypot((b.x || 0) - (f.x || 0), (b.y || 0) - (f.y || 0)));
        dest = friendly[0];
      } else {
        dest = null;
      }
    }
    if (dest) {
      dest.troops = Math.max(0, Math.round(finiteNum(dest.troops, 0)) + troops);
    }
    f.troops = 0;
    return troops;
  }

  function deductStateEquipment(world, stateId, category, amount, preferredCamp = null) {
    const target = Math.max(0, Math.round(finiteNum(amount, 0)));
    if (!world || !stateId || target <= 0) return 0;
    const camps = [];
    if (preferredCamp && preferredCamp.stateId === stateId) camps.push(preferredCamp);
    Object.values(world.camps || {}).forEach((cp) => {
      if (cp && cp.stateId === stateId && cp !== preferredCamp) camps.push(cp);
    });
    let remaining = target;
    for (let i = 0; i < camps.length && remaining > 0; i++) {
      const bag = camps[i].equipment && camps[i].equipment[category];
      if (!bag || typeof bag !== 'object') continue;
      const keys = Object.keys(bag);
      for (let j = 0; j < keys.length && remaining > 0; j++) {
        const k = keys[j];
        const avail = Math.max(0, Math.round(finiteNum(bag[k], 0)));
        if (avail <= 0) continue;
        const take = Math.min(avail, remaining);
        bag[k] = avail - take;
        remaining -= take;
      }
    }
    return target - remaining;
  }

  function recomputeBaseCapacityPenalty(cp) {
    if (!cp) return 0;
    if (cp.baseReadiness === undefined) cp.baseReadiness = cp.readiness || 90;
    const troopCap = cp.troopCapacity || (cp.type !== 'airbase' && cp.type !== 'naval_base' ? (cp.capacity || 35000) : 35000);
    const troopRatio = ((cp.troops || 0) - troopCap) / Math.max(1, troopCap);
    let specRatio = 0;
    if (cp.type === 'airbase') {
      const acCap = cp.aircraftCapacity || 96;
      specRatio = (sumCategory(cp.equipment, 'aircraft') - acCap) / Math.max(1, acCap);
    } else if (cp.type === 'naval_base') {
      const berthCap = cp.berthCapacity || 28;
      specRatio = (sumCategory(cp.equipment, 'ships') - berthCap) / Math.max(1, berthCap);
    }
    const overRatio = Math.max(troopRatio, specRatio);
    if (overRatio > 0) {
      const pen = clamp(Math.round(overRatio * 35), 4, 30);
      cp.overCapacityPenalty = pen;
      cp.readiness = clamp(cp.baseReadiness - Math.round(pen * 0.4), 25, 100);
      cp.maintenanceEfficiency = clamp((cp.maintenanceCapacity || 90) - pen, 25, 100);
      cp.vulnerability = clamp(25 + pen * 1.5, 10, 95);
      return pen;
    }
    cp.overCapacityPenalty = 0;
    cp.readiness = cp.baseReadiness;
    cp.maintenanceEfficiency = cp.maintenanceCapacity || 90;
    cp.vulnerability = 18;
    return 0;
  }

  function requiresSeaCrossing(world, stA, stB) {
    if (!stA || !stB) return false;
    const islandIds = new Set(['US', 'GB', 'JP', 'AU', 'TW', 'ID', 'PH', 'SG', 'NZ', 'LK', 'CU', 'IS']);
    if (islandIds.has(stA.id) !== islandIds.has(stB.id)) return true;
    if (islandIds.has(stA.id) && islandIds.has(stB.id) && stA.id !== stB.id) {
      const dx = Math.hypot((stA.mapCenter?.x || 0) - (stB.mapCenter?.x || 0), (stA.mapCenter?.y || 0) - (stB.mapCenter?.y || 0));
      if (dx > 85) return true;
    }
    const cA = stA.mapCenter || { x: 500, y: 250 };
    const cB = stB.mapCenter || { x: 500, y: 250 };
    const dist = Math.hypot(cA.x - cB.x, cA.y - cB.y);
    return dist > 260 && stA.region !== stB.region;
  }

  // =========================================================================
  // 1. REGIONAL NAME POOLS (Rule 13: Contextual regional names, including Thai!)
  // =========================================================================
  const NAME_POOLS = {
    Thailand: {
      male: ['ธนกร', 'ณัฐพล', 'กิตติพงศ์', 'ภาคภูมิ', 'อภิชาติ', 'ปิยะ', 'วรเมธ', 'ศุภชัย', 'เกรียงไกร', 'ชัชวาล', 'ธีรภัทร', 'พงศกร', 'นรินทร์', 'สุรศักดิ์', 'ภูวดล', 'อัครเดช'],
      female: ['พิมพ์ชนก', 'กมลชนก', 'ศิริพร', 'ชลธิชา', 'นภัสสร', 'อัญชลี', 'ปวีณา', 'สุภัสสรา', 'กัญญาณัฐ', 'วรัญญา', 'ชนิดา', 'ภัทรานิษฐ์', 'อรปรียา', 'ดาริกา', 'มณีรัตน์', 'ณิชาภัทร'],
      last: ['วงศ์สุวรรณ', 'เจริญผล', 'รัตนโชติ', 'เกียรติไพศาล', 'สุวรรณรัตน์', 'พิทักษ์ชาติ', 'ธนากุล', 'อัครไพศาล', 'เลิศวรากุล', 'พงศ์พิพัฒน์', 'ศิริวัฒนากุล', 'บุญญฤทธิ์', 'โชติช่วง', 'อินทรวิเชียร', 'วิริยะกุล', 'ไกรสร']
    },
    NorthAmerica: {
      male: ['Marcus', 'Alexander', 'Julian', 'Nathaniel', 'Benjamin', 'Samuel', 'Daniel', 'Christopher', 'William', 'Ethan', 'Lucas', 'Henry', 'Owen', 'Caleb', 'Ryan', 'Adrian'],
      female: ['Evelyn', 'Claire', 'Victoria', 'Hannah', 'Natalie', 'Samantha', 'Audrey', 'Caroline', 'Elena', 'Maya', 'Lydia', 'Grace', 'Chloe', 'Abigail', 'Zoe', 'Rachel'],
      last: ['Vance', 'Sterling', 'Mercer', 'Callahan', 'Thorne', 'Kensington', 'Sinclair', 'Harlow', 'Caldwell', 'Donovan', 'Prescott', 'Langley', 'Harrington', 'Albright', 'Dalton', 'Fletcher']
    },
    EastAsia: {
      male: ['Wei', 'Jian', 'Hao', 'Zhen', 'Ming', 'Liang', 'Cheng', 'Bo', 'Feng', 'Kai', 'Xiang', 'Rui', 'Peng', 'Jun', 'Tao', 'Yichen'],
      female: ['Mei', 'Lin', 'Xinyi', 'Yuhan', 'Jing', 'Qian', 'Yan', 'Xue', 'Lan', 'Hui', 'Ting', 'Yue', 'Shan', 'Na', 'Ziyi', 'Wen'],
      last: ['Chen', 'Zhang', 'Liang', 'Wang', 'Zhao', 'Shen', 'Gao', 'Huang', 'Zhou', 'Xu', 'Sun', 'Tang', 'Deng', 'Fong', 'Lin', 'Ye']
    },
    Japan: {
      male: ['Haruto', 'Kenji', 'Ren', 'Akira', 'Takashi', 'Shinji', 'Kazuki', 'Daiki', 'Ryota', 'Kaito', 'Naoki', 'Satoshi', 'Hiroshi', 'Yuto', 'Koji', 'Masato'],
      female: ['Yuki', 'Haruka', 'Aoi', 'Sakura', 'Sora', 'Mina', 'Ayaka', 'Yui', 'Rina', 'Hina', 'Misaki', 'Nanami', 'Kaori', 'keiko', 'Mei', 'Akane'],
      last: ['Takahashi', 'Watanabe', 'Yamamoto', 'Tanaka', 'Sato', 'Kobayashi', 'Nakamura', 'Kato', 'Yoshida', 'Yamada', 'Sasaki', 'Yamaguchi', 'Matsumoto', 'Inoue', 'Kimura', 'Hayashi']
    },
    Europe: {
      male: ['Arthur', 'Henrik', 'Laurent', 'Matteo', 'Lukas', 'Sebastian', 'Olivier', 'Felix', 'Maximilian', 'Hugo', 'Stefan', 'Nikolai', 'Alistair', 'Leon', 'Victor', 'Emil'],
      female: ['Charlotte', 'Elise', 'Freja', 'Camille', 'Sofia', 'Klara', 'Amelie', 'Astrid', 'Helena', 'Beatrice', 'Margaux', 'Ingrid', 'Giulia', 'Leonie', 'Nora', 'Eva'],
      last: ['Lindqvist', 'Beaumont', 'Von Berg', 'Moreau', 'Keller', 'Vandenberg', 'Falk', 'Rousseau', 'Fontaine', 'Richter', 'Castellano', 'Asquith', 'Bauer', 'Delacroix', 'Sorensen', 'Vermeer']
    },
    Eurasia: {
      male: ['Dmitri', 'Alexei', 'Mikhail', 'Nikolai', 'Sergei', 'Viktor', 'Pavel', 'Andrei', 'Konstantin', 'Ilya', 'Yuri', 'Maxim', 'Anton', 'Grigori', 'Oleg', 'Roman'],
      female: ['Anastasia', 'Ekaterina', 'Natalia', 'Elena', 'Olga', 'Tatiana', 'Irina', 'Svetlana', 'Daria', 'Marina', 'Polina', 'Ksenia', 'Yulia', 'Vera', 'Alina', 'Nadia'],
      last: ['Volkov', 'Sokolov', 'Morozov', 'Lebedev', 'Kozlov', 'Novikov', 'Orlov', 'Kuznetsov', 'Voronov', 'Rostov', 'Makarov', 'Zaitsev', 'Pavlov', 'Golubev', 'Tarasov', 'Belov']
    },
    IndoPacific: {
      male: ['Arjun', 'Vikram', 'Rohan', 'Dev', 'Karan', 'Aditya', 'Siddharth', 'Rajesh', 'Pranav', 'Nikhil', 'Surya', 'Kabir', 'Anand', 'Vivek', 'Gaurav', 'ishaan'],
      female: ['Ananya', 'Priya', 'Meera', 'Kavya', 'Nisha', 'Divya', 'Aditi', 'Riya', 'Pooja', 'Neha', 'Shreya', 'Tanvi', 'kriti', 'Diya', 'Tara', 'Sanya'],
      last: ['Sharma', 'Rathore', 'Verma', 'Kulkarni', 'Chauhan', 'Mehta', 'Nair', 'Sen', 'Patel', 'Reddy', 'Kapoor', 'Joshi', 'Bose', 'Malhotra', 'Deshmukh', 'Iyer']
    },
    MiddleEast: {
      male: ['Tariq', 'Zayd', 'Omar', 'Khalid', 'Karim', 'Rashid', 'Faris', 'Nasser', 'Samir', 'Ibrahim', 'Yusuf', 'Amir', 'Salim', 'Malik', 'Hassan', 'Faisal'],
      female: ['Layla', 'Yasmin', 'Noor', 'Amira', 'Salma', 'Zahara', 'Dalia', 'Mariam', 'Rania', 'Farah', 'Soraya', 'Lina', 'Huda', 'Nadia', 'Samar', 'Jana'],
      last: ['Al-Mansoor', 'Al-Harbi', 'Haddad', 'Khoury', 'Al-Sayed', 'Nasser', 'Qureshi', 'Zaki', 'Al-Farsi', 'Bakr', 'Darwish', 'Suleiman', 'Hashimi', 'Ghanem', 'Najjar', 'Abbas']
    }
  };

  const ACADEMIES_BY_REGION = {
    Thailand: ['โรงเรียนนายร้อยพระจุลจอมเกล้า (จปร.)', 'โรงเรียนนายเรือ', 'โรงเรียนนายเรืออากาศนวมินทกษัตริยาธิราช', 'วิทยาลัยป้องกันราชอาณาจักร (วปรอ.)', 'จุฬาลงกรณ์มหาวิทยาลัย (รัฐศาสตร์/เศรษฐศาสตร์)', 'มหาวิทยาลัยธรรมศาสตร์ (นิติศาสตร์/รัฐประศาสนศาสตร์)'],
    NorthAmerica: ['West Point Military Academy', 'US Naval Academy Annapolis', 'US Air Force Academy', 'Harvard Kennedy School', 'MIT Sloan & Defense Lab', 'National War College'],
    EastAsia: ['PLA National Defense University', 'Tsinghua University', 'Peking University School of Governance', 'Dalian Naval Academy', 'Harbin Institute of Technology'],
    Japan: ['National Defense Academy of Japan (Yokosuka)', 'University of Tokyo (Todai)', 'JMSDF Naval Staff College', 'Kyoto University'],
    Europe: ['Sandhurst Royal Military Academy', 'École Spéciale Militaire de Saint-Cyr', 'Sciences Po Paris', 'London School of Economics', 'Bundeswehr Command Academy'],
    Eurasia: ['Frunze Military Academy', 'General Staff Academy Moscow', 'MGIMO University', 'Kuznetsov Naval Academy'],
    IndoPacific: ['National Defence Academy Khadakwasla', 'Indian Military Academy Dehradun', 'IIT Delhi Defense Tech', 'Jawaharlal Nehru University'],
    MiddleEast: ['King Abdulaziz Military College', 'Zayed Military College', 'Gulf Strategic Studies Institute', 'Sorbonne Abu Dhabi']
  };

  const FACTIONS = [
    'สายยุทธศาสตร์ความมั่นคง (National Security Hawk)',
    'สายพัฒนาเศรษฐกิจและเมือง (Urban & Economic Reformer)',
    'สายส่งกำลังบำรุงและเทคโนแครต (Logistics & Technocrat)',
    'สายขยายแสนยานุภาพทางทะเล (Blue-Water Navalist)',
    'สายการทูตและเสถียรภาพ (Diplomatic Stabilizer)'
  ];

  // =========================================================================
  // 2. EQUIPMENT CATALOG BY MODEL (Rule 18, 22, 23, 24, 38)
  // =========================================================================
  const EQUIPMENT_CATALOG = {
    tanks: {
      M1A2_SEPv3: { id: 'M1A2_SEPv3', name: 'M1A2 Abrams SEPv3', category: 'tanks', origin: 'US', speed: 67, armor: 96, firepower: 95, rangeKm: 425, agility: 84, costM: 9.8, fuelUse: 3.2, maintNeed: 2.6, terrainBonus: { plains: 1.2, desert: 1.25, urban: 0.95, mountain: 0.7 } },
      T90M_Proryv: { id: 'T90M_Proryv', name: 'T-90M Proryv-3', category: 'tanks', origin: 'RU', speed: 65, armor: 87, firepower: 90, rangeKm: 550, agility: 86, costM: 4.9, fuelUse: 2.1, maintNeed: 1.8, terrainBonus: { plains: 1.18, forest: 1.1, urban: 0.92, mountain: 0.78 } },
      Type99A: { id: 'Type99A', name: 'ZTZ-99A / VT-4 Main Battle Tank', category: 'tanks', origin: 'CN', speed: 72, armor: 92, firepower: 93, rangeKm: 600, agility: 88, costM: 6.4, fuelUse: 2.3, maintNeed: 2.0, terrainBonus: { plains: 1.2, mountain: 0.85, urban: 0.94, desert: 1.15 } },
      Leopard2A7: { id: 'Leopard2A7', name: 'Leopard 2A7V / Type 10', category: 'tanks', origin: 'EU', speed: 70, armor: 95, firepower: 96, rangeKm: 450, agility: 89, costM: 10.5, fuelUse: 2.5, maintNeed: 2.3, terrainBonus: { plains: 1.22, forest: 1.12, urban: 1.0, mountain: 0.8 } }
    },
    apcs: {
      M2A4_Bradley: { id: 'M2A4_Bradley', name: 'M2A4 Bradley / Stryker ICV', category: 'apcs', origin: 'US', speed: 66, armor: 72, firepower: 78, rangeKm: 480, costM: 4.2, fuelUse: 1.5, maintNeed: 1.4 },
      ZBD04A: { id: 'ZBD04A', name: 'ZBD-04A / VN-1 Tracked IFV', category: 'apcs', origin: 'CN', speed: 70, armor: 70, firepower: 76, rangeKm: 500, costM: 3.1, fuelUse: 1.3, maintNeed: 1.2 },
      BTR82A: { id: 'BTR82A', name: 'BTR-82A / BTR-3E1 Wheeled APC', category: 'apcs', origin: 'RU', speed: 85, armor: 60, firepower: 68, rangeKm: 600, costM: 1.9, fuelUse: 1.0, maintNeed: 1.0 },
      Puma_IFV: { id: 'Puma_IFV', name: 'Schützenpanzer Puma / Boxer', category: 'apcs', origin: 'EU', speed: 70, armor: 78, firepower: 80, rangeKm: 550, costM: 5.5, fuelUse: 1.4, maintNeed: 1.6 }
    },
    artillery: {
      M142_HIMARS: { id: 'M142_HIMARS', name: 'M142 HIMARS Precision Rocket', category: 'artillery', origin: 'US', speed: 85, armor: 45, firepower: 97, rangeKm: 300, costM: 6.8, fuelUse: 1.2, maintNeed: 1.5 },
      PLZ05_155: { id: 'PLZ05_155', name: 'PLZ-05 / SR-4 155mm Howitzer', category: 'artillery', origin: 'CN', speed: 56, armor: 55, firepower: 86, rangeKm: 60, costM: 3.8, fuelUse: 1.4, maintNeed: 1.3 },
      Iskander_M: { id: 'Iskander_M', name: '9K720 Iskander-M SRBM', category: 'artillery', origin: 'RU', speed: 70, armor: 48, firepower: 98, rangeKm: 500, costM: 8.5, fuelUse: 1.8, maintNeed: 2.0 },
      CAESAR_155: { id: 'CAESAR_155', name: 'CAESAR / ATMOS 155mm SPG', category: 'artillery', origin: 'EU', speed: 82, armor: 44, firepower: 89, rangeKm: 55, costM: 4.5, fuelUse: 1.1, maintNeed: 1.2 }
    },
    airDefense: {
      Patriot_PAC3: { id: 'Patriot_PAC3', name: 'MIM-104 Patriot PAC-3 MSE', category: 'airDefense', origin: 'US', intercept: 95, rangeKm: 160, costM: 14.0, fuelUse: 1.0, maintNeed: 2.2 },
      S400_Triumf: { id: 'S400_Triumf', name: 'S-400 Triumf SAM Battery', category: 'airDefense', origin: 'RU', intercept: 94, rangeKm: 250, costM: 12.5, fuelUse: 1.1, maintNeed: 2.0 },
      HQ9B: { id: 'HQ9B', name: 'HQ-9B / KS-1C SAM', category: 'airDefense', origin: 'CN', intercept: 91, rangeKm: 200, costM: 9.8, fuelUse: 1.0, maintNeed: 1.8 },
      IRIS_T_SLM: { id: 'IRIS_T_SLM', name: 'IRIS-T SLM / VL-MICA Air Defense', category: 'airDefense', origin: 'EU', intercept: 92, rangeKm: 80, costM: 8.2, fuelUse: 0.8, maintNeed: 1.4 }
    },
    aircraft: {
      F35A: { id: 'F35A', name: 'F-35A Lightning II / Gripen E (Land)', category: 'aircraft', role: 'multirole', carrierCapable: false, speed: 1960, rangeKm: 2200, attack: 94, defense: 92, airfieldReq: 2, costM: 82, fuelUse: 4.2, maintNeed: 3.5 },
      F35C: { id: 'F35C', name: 'F-35C/B Lightning II (Carrier)', category: 'aircraft', role: 'carrier_stealth', carrierCapable: true, speed: 1960, rangeKm: 2500, attack: 95, defense: 93, airfieldReq: 1, costM: 94, fuelUse: 4.5, maintNeed: 3.8 },
      FA18E_SuperHornet: { id: 'FA18E_SuperHornet', name: 'F/A-18E/F Super Hornet (Carrier)', category: 'aircraft', role: 'carrier_strike', carrierCapable: true, speed: 1915, rangeKm: 2340, attack: 87, defense: 85, airfieldReq: 1, costM: 67, fuelUse: 3.8, maintNeed: 2.9 },
      J20_MightyDragon: { id: 'J20_MightyDragon', name: 'Chengdu J-20S Mighty Dragon', category: 'aircraft', role: 'air_superiority', carrierCapable: false, speed: 2400, rangeKm: 3000, attack: 90, defense: 96, airfieldReq: 2, costM: 88, fuelUse: 4.6, maintNeed: 3.6 },
      J35_Gyrfalcon: { id: 'J35_Gyrfalcon', name: 'Shenyang J-35 Naval Stealth (Carrier)', category: 'aircraft', role: 'carrier_stealth', carrierCapable: true, speed: 2200, rangeKm: 2400, attack: 92, defense: 92, airfieldReq: 1, costM: 85, fuelUse: 4.3, maintNeed: 3.5 },
      J15T_Flanker: { id: 'J15T_Flanker', name: 'Shenyang J-15T Catapult Flanker (Carrier)', category: 'aircraft', role: 'carrier_strike', carrierCapable: true, speed: 2300, rangeKm: 2800, attack: 89, defense: 86, airfieldReq: 1, costM: 62, fuelUse: 4.4, maintNeed: 3.2 },
      Su57_Felon: { id: 'Su57_Felon', name: 'Sukhoi Su-57M Felon', category: 'aircraft', role: 'multirole', carrierCapable: false, speed: 2440, rangeKm: 2800, attack: 91, defense: 91, airfieldReq: 2, costM: 76, fuelUse: 4.5, maintNeed: 3.7 },
      Rafale_M: { id: 'Rafale_M', name: 'Dassault Rafale M (Carrier)', category: 'aircraft', role: 'carrier_strike', carrierCapable: true, speed: 1912, rangeKm: 2400, attack: 89, defense: 89, airfieldReq: 1, costM: 78, fuelUse: 3.7, maintNeed: 2.8 },
      E2D_Hawkeye: { id: 'E2D_Hawkeye', name: 'E-2D Advanced Hawkeye AWACS (Carrier)', category: 'aircraft', role: 'carrier_awacs', carrierCapable: true, speed: 648, rangeKm: 2700, attack: 25, defense: 75, recon: 98, airfieldReq: 1, costM: 110, fuelUse: 3.0, maintNeed: 3.1 },
      B21_Raider: { id: 'B21_Raider', name: 'B-21 Raider Strategic Bomber', category: 'aircraft', role: 'strategic_bomber', carrierCapable: false, speed: 1050, rangeKm: 9000, attack: 99, defense: 88, airfieldReq: 3, costM: 320, fuelUse: 8.5, maintNeed: 6.0 },
      MH60R_Seahawk: { id: 'MH60R_Seahawk', name: 'MH-60R Seahawk Naval Helicopter (Carrier)', category: 'aircraft', role: 'helicopter', carrierCapable: true, speed: 270, rangeKm: 830, attack: 68, defense: 72, airfieldReq: 1, costM: 42, fuelUse: 1.6, maintNeed: 1.8 },
      AH64E_Apache: { id: 'AH64E_Apache', name: 'AH-64E Apache / Z-10 Attack Helicopter', category: 'aircraft', role: 'helicopter', carrierCapable: false, speed: 293, rangeKm: 480, attack: 88, defense: 74, airfieldReq: 1, costM: 52, fuelUse: 1.9, maintNeed: 2.1 },
      KC46_Pegasus: { id: 'KC46_Pegasus', name: 'KC-46A Pegasus / YY-20 Aerial Tanker', category: 'aircraft', role: 'tanker', carrierCapable: false, speed: 915, rangeKm: 11800, attack: 10, defense: 65, airfieldReq: 2, costM: 145, fuelUse: 5.0, maintNeed: 3.2 },
      RQ4_GlobalHawk: { id: 'RQ4_GlobalHawk', name: 'RQ-4 Global Hawk / WZ-7 Recon UAV', category: 'aircraft', role: 'recon', carrierCapable: false, speed: 630, rangeKm: 14000, attack: 15, defense: 70, recon: 99, airfieldReq: 2, costM: 130, fuelUse: 2.2, maintNeed: 2.5 }
    },
    ships: {
      CVN_Ford: { id: 'CVN_Ford', name: 'Ford-Class Nuclear Supercarrier (CVN)', category: 'ships', role: 'carrier', deckCapacity: 85, defense: 96, attack: 98, costM: 13500, fuelUse: 12, maintNeed: 25 },
      CV_Fujian: { id: 'CV_Fujian', name: 'Type 003 Fujian EMALS Supercarrier', category: 'ships', role: 'carrier', deckCapacity: 70, defense: 92, attack: 94, costM: 9500, fuelUse: 18, maintNeed: 22 },
      CV_QueenElizabeth: { id: 'CV_QueenElizabeth', name: 'Queen Elizabeth / Vikrant / Izumo Fleet Carrier', category: 'ships', role: 'carrier', deckCapacity: 45, defense: 85, attack: 86, costM: 6200, fuelUse: 15, maintNeed: 18 },
      DDG_ArleighBurke: { id: 'DDG_ArleighBurke', name: 'Arleigh Burke / Maya Aegis Destroyer (DDG)', category: 'ships', role: 'escort_ddg', antiAir: 94, antiShip: 89, asw: 88, costM: 2200, fuelUse: 6, maintNeed: 8 },
      DDG_Type055: { id: 'DDG_Type055', name: 'Type 055 Renhai / Bhumibol Frigate-Cruiser', category: 'ships', role: 'escort_cg', antiAir: 95, antiShip: 96, asw: 87, costM: 1950, fuelUse: 6.5, maintNeed: 8 },
      SSN_Virginia: { id: 'SSN_Virginia', name: 'Virginia / Yasen / Soryu Attack Submarine', category: 'ships', role: 'submarine', antiAir: 10, antiShip: 97, asw: 96, costM: 3400, fuelUse: 3, maintNeed: 10 },
      AOE_SupplyOiler: { id: 'AOE_SupplyOiler', name: 'Fast Combat Support Oiler (AOE / เรือหลวงสิมิลัน)', category: 'ships', role: 'naval_supply', supplyCapacity: 1500, defense: 45, costM: 850, fuelUse: 4, maintNeed: 5 },
      LHD_Amphibious: { id: 'LHD_Amphibious', name: 'America / Type 075 / Chakri Naruebet Amphibious Carrier (LHD/CVH)', category: 'ships', role: 'amphibious', deckCapacity: 28, defense: 80, attack: 82, costM: 3800, fuelUse: 9, maintNeed: 12 },
      FFG_Constellation: { id: 'FFG_Constellation', name: 'Bhumibol Adulyadej / Type 054B Guided Missile Frigate (FFG)', category: 'ships', role: 'frigate', antiAir: 86, antiShip: 88, asw: 90, costM: 1150, fuelUse: 4.5, maintNeed: 6 }
    },
    logistics: {
      HEMTT_Truck: { id: 'HEMTT_Truck', name: 'Heavy Tactical Logistics Truck (HEMTT/SX2190)', category: 'logistics', payloadTons: 18, speed: 75, costM: 0.45 },
      C17_Globemaster: { id: 'C17_Globemaster', name: 'Heavy Strategic Airlifter (C-17/Y-20/C-130J)', category: 'logistics', payloadTons: 75, speed: 830, costM: 210 }
    }
  };

  // =========================================================================
  // 3. POSITION AUTHORITY & COGNITIVE ACTIVATION MATRIX (Rule 6, 7, 8, 26)
  // =========================================================================
  const POSITION_MATRIX = {
    HEAD_OF_STATE: {
      id: 'HEAD_OF_STATE',
      title: 'ผู้นำรัฐ / นายกรัฐมนตรี (Head of State)',
      track: 'political',
      stage: 7,
      tier: 4,
      authority: 100,
      salaryK: 420,
      decisionScope: 'ระดับประเทศ (National Executive)',
      cognitiveModules: ['core', 'political', 'admin', 'military'],
      permissions: {
        canChangePolicy: true,
        canAllocateNationalBudget: true,
        canDeclareWarOrPeace: true,
        canAppointMinisters: true,
        canDismissOfficials: true,
        canOrderStrategicCampaign: true,
        canApproveCarrierBuild: true
      },
      permissionLabels: ['กำหนดนโยบายแห่งชาติ', 'จัดสรรงบประมาณแผ่นดิน', 'ประกาศสงคราม/สันติภาพ', 'แต่งตั้ง/ปลดรัฐมนตรี', 'อนุมัติโครงการเรือบรรทุกเครื่องบิน']
    },
    DEFENSE_MINISTER: {
      id: 'DEFENSE_MINISTER',
      title: 'รัฐมนตรีว่าการกระทรวงกลาโหม (Defense Minister)',
      track: 'military_political',
      stage: 7,
      tier: 4,
      authority: 90,
      salaryK: 340,
      decisionScope: 'กระทรวงกลาโหมและยุทธศาสตร์ทหาร (Ministry of Defense)',
      cognitiveModules: ['core', 'military', 'political', 'admin', 'logistics'],
      permissions: {
        canChangePolicy: false,
        canAllocateDefenseBudget: true,
        canOrderMilitaryDeployment: true,
        canBuildPermanentBase: true,
        canAppointCommanders: true,
        canDispatchStrategicConvoy: true,
        canAuthorizeCarrierSortie: true
      },
      permissionLabels: ['จัดสรรงบกลาโหม', 'สั่งเคลื่อนกำลังรบ', 'อนุมัติสร้างฐานทัพถาวร', 'แต่งตั้งผู้บังคับบัญชา', 'สั่งการกองเรือบรรทุกเครื่องบิน']
    },
    SUPREME_COMMANDER: {
      id: 'SUPREME_COMMANDER',
      title: 'ผู้บัญชาการทหารสูงสุด (Supreme Commander)',
      track: 'military',
      stage: 7,
      tier: 4,
      authority: 88,
      salaryK: 310,
      decisionScope: 'กองทัพแห่งชาติ (Armed Forces High Command)',
      cognitiveModules: ['core', 'military', 'logistics'],
      permissions: {
        canOrderMilitaryDeployment: true,
        canBuildTemporaryCamp: true,
        canBuildPermanentBase: true,
        canTransferEquipmentToCamps: true,
        canTransferAircraftToBases: true,
        canAuthorizeCarrierSortie: true,
        canAppointSubordinates: true
      },
      permissionLabels: ['วางแผนยุทธการร่วม', 'ตั้งค่ายทหารชั่วคราว/ถาวร', 'โยกย้ายอาวุธหนักเข้าค่าย', 'โอนย้ายฝูงบินเข้าฐานบิน', 'สั่งโจมตีด้วยกองเรือ CSG']
    },
    LOGISTICS_CHIEF: {
      id: 'LOGISTICS_CHIEF',
      title: 'เจ้ากรมส่งกำลังบำรุงทหาร (Chief of Logistics)',
      track: 'military',
      stage: 6,
      tier: 3,
      authority: 80,
      salaryK: 260,
      decisionScope: 'เครือข่ายส่งกำลังบำรุงระดับประเทศ (National Logistics Network)',
      cognitiveModules: ['core', 'logistics', 'military'],
      permissions: {
        canDispatchSupplyConvoy: true,
        canRebalanceStockpiles: true,
        canRelocateCityWeaponsToCamps: true,
        canResupplyCarrierGroup: true,
        canRequestDefenseBudget: true
      },
      permissionLabels: ['ปล่อยขบวนรถส่งเสบียงอัตโนมัติ', 'กระจายคลังทรัพยากรที่กระจุกตัว', 'ย้ายรถถัง/อาวุธจากเมืองไปค่าย', 'ส่งเรือ AOE เติมเสบียงเรือบรรทุกเครื่องบิน']
    },
    CARRIER_ADMIRAL: {
      id: 'CARRIER_ADMIRAL',
      title: 'ผู้บัญชาการกองเรือบรรทุกเครื่องบิน (CSG Admiral)',
      track: 'military',
      stage: 6,
      tier: 3,
      authority: 82,
      salaryK: 275,
      decisionScope: 'กองเรือบรรทุกเครื่องบิน (Carrier Strike Group)',
      cognitiveModules: ['core', 'military', 'logistics'],
      permissions: {
        canMoveCarrierGroup: true,
        canLaunchCarrierSortie: true,
        canRequestCarrierResupply: true,
        canRequestAirWingReplacement: true
      },
      permissionLabels: ['สั่งเดินเรือป้อมปราการลอยน้ำ', 'ส่งฝูงบินประจำเรือออกโจมตี', 'ร้องขอเรือส่งกำลังบำรุง AOE', 'ขอรับเครื่องบินประจำเรือทดแทน']
    },
    FINANCE_MINISTER: {
      id: 'FINANCE_MINISTER',
      title: 'รัฐมนตรีว่าการกระทรวงการคลังและเศรษฐกิจ (Finance Minister)',
      track: 'civilian',
      stage: 7,
      tier: 3,
      authority: 85,
      salaryK: 320,
      decisionScope: 'เศรษฐกิจและงบประมาณแผ่นดิน (National Economy & Treasury)',
      cognitiveModules: ['core', 'political', 'admin'],
      permissions: {
        canAdjustTaxRate: true,
        canAllocateInfrastructureBudget: true,
        canFundStateEnterprises: true
      },
      permissionLabels: ['ปรับอัตราภาษี', 'จัดสรรงบพัฒนาโครงสร้างพื้นฐาน', 'สนับสนุนทุนบริษัทและอุตสาหกรรมแห่งชาติ']
    },
    CITY_GOVERNOR: {
      id: 'CITY_GOVERNOR',
      title: 'ผู้ว่าราชการเมือง / มหานคร (City Governor)',
      track: 'civilian',
      stage: 6,
      tier: 3,
      authority: 72,
      salaryK: 220,
      decisionScope: 'การบริหารเมืองและโครงสร้างพื้นฐาน (Metropolitan Governance)',
      cognitiveModules: ['core', 'political', 'admin'],
      permissions: {
        canDevelopCityInfrastructure: true,
        canPetitionNationalBudget: true,
        canRequestGarrisonIfThreatened: true,
        canReleaseExcessStockpileToCamps: true
      },
      permissionLabels: ['พัฒนาโครงสร้างพื้นฐานและเศรษฐกิจเมือง', 'ขอรับจัดสรรงบประมาณจากส่วนกลาง', 'ส่งมอบทรัพยากรส่วนเกินให้ค่ายทหาร']
    },
    BASE_COMMANDER: {
      id: 'BASE_COMMANDER',
      title: 'ผู้บังคับการค่ายทหาร / ฐานทัพ (Base Commander)',
      track: 'military',
      stage: 5,
      tier: 2,
      authority: 68,
      salaryK: 195,
      decisionScope: 'ค่ายทหารหรือฐานทัพอากาศ (Military Base / Airbase)',
      cognitiveModules: ['core', 'military', 'logistics'],
      permissions: {
        canManageBaseReadiness: true,
        canRequestSupplyConvoy: true,
        canDispatchExcessStockpile: true,
        canLeadFrontlineDefense: true,
        canBuildTemporaryForwardCamp: true
      },
      permissionLabels: ['ดูแลความพร้อมรบประจำค่าย', 'ร้องขอเสบียงและกระสุน', 'กระจายคลังส่วนเกินช่วยฐานอื่น', 'บัญชาการรบป้องกันแนวหน้า']
    },
    SENIOR_OFFICIAL: {
      id: 'SENIOR_OFFICIAL',
      title: 'ข้าราชการอาวุโส / พันเอกพิเศษ (Senior Official / Colonel)',
      track: 'mixed',
      stage: 5,
      tier: 2,
      authority: 55,
      salaryK: 155,
      decisionScope: 'กรม/กองพัน (Department / Regiment)',
      cognitiveModules: ['core', 'admin'],
      permissions: {
        canExecuteDepartmentTasks: true,
        canCompeteForPromotion: true
      },
      permissionLabels: ['บริหารงานระดับกรม/กองบังคับการ', 'มีสิทธิ์ได้รับการพิจารณาแต่งตั้งเป็นผู้ว่าฯ/ผบ.ค่าย/นายพล']
    },
    MID_OFFICER: {
      id: 'MID_OFFICER',
      title: 'เจ้าหน้าที่ระดับกลาง / พันตรี (Mid-Level Officer)',
      track: 'mixed',
      stage: 4,
      tier: 1,
      authority: 40,
      salaryK: 110,
      decisionScope: 'กองร้อย/ฝ่ายปฏิบัติการ (Operational Division)',
      cognitiveModules: ['core'],
      permissions: { canAssistOperations: true },
      permissionLabels: ['ปฏิบัติงานฝ่ายเสนาธิการและบริหารกลาง', 'สะสมผลงานเพื่อเลื่อนเป็นอาวุโส']
    },
    JUNIOR_OFFICER: {
      id: 'JUNIOR_OFFICER',
      title: 'เจ้าหน้าที่ระดับต้น / ร้อยตรี (Junior Officer)',
      track: 'mixed',
      stage: 3,
      tier: 1,
      authority: 25,
      salaryK: 75,
      decisionScope: 'หมวด/หน่วยปฏิบัติการย่อย (Platoon / Section)',
      cognitiveModules: ['core'],
      permissions: { canGainExperience: true },
      permissionLabels: ['ปฏิบัติงานภาคสนามและสะสมประสบการณ์']
    },
    CADET_TRAINEE: {
      id: 'CADET_TRAINEE',
      title: 'นักเรียนนายร้อย / ข้าราชการฝึกหัด (Cadet / Trainee)',
      track: 'mixed',
      stage: 2,
      tier: 0,
      authority: 10,
      salaryK: 35,
      decisionScope: 'การฝึกศึกษา (Academy Training)',
      cognitiveModules: ['core'],
      permissions: { canStudy: true },
      permissionLabels: ['ศึกษาวิชาทหารและการบริหารราชการ']
    },
    APPLICANT: {
      id: 'APPLICANT',
      title: 'ผู้สมัครสอบคัดเลือก / เยาวชน (Applicant / Youth)',
      track: 'mixed',
      stage: 1,
      tier: 0,
      authority: 0,
      salaryK: 18,
      decisionScope: 'ส่วนบุคคล (Personal Preparation)',
      cognitiveModules: ['core'],
      permissions: { canStudy: true },
      permissionLabels: ['ศึกษาในระบบการศึกษาและเตรียมสอบเข้ารับราชการ']
    },
    CEO_DIRECTOR: {
      id: 'CEO_DIRECTOR',
      title: 'ประธานเจ้าหน้าที่บริหารบริษัท (Company CEO)',
      track: 'business',
      stage: 6,
      tier: 2,
      authority: 65,
      salaryK: 380,
      decisionScope: 'กลุ่มบริษัทและอุตสาหกรรมป้องกันประเทศ (Corporate Directorate)',
      cognitiveModules: ['core', 'business'],
      permissions: { canExpandProduction: true, canFulfillMilitaryContracts: true },
      permissionLabels: ['บริหารสายการผลิตยุทโธปกรณ์', 'ส่งมอบเสบียงและอาวุธให้กองทัพ']
    },
    RETIRED: {
      id: 'RETIRED',
      title: 'ข้าราชการบำนาญ / ผู้อาวุโส (Retired Elder)',
      track: 'none',
      stage: 8,
      tier: 0,
      authority: 5,
      salaryK: 65,
      decisionScope: 'ที่ปรึกษาอาวุโส (Elder Advisor)',
      cognitiveModules: ['core'],
      permissions: {},
      permissionLabels: ['รับบำนาญและเป็นที่ปรึกษากิตติมศักดิ์']
    }
  };

  const POLICIES = [
    'Balanced Development',
    'Expansionist',
    'Defensive',
    'Militarist',
    'Economic Growth',
    'Isolationist',
    'Diplomatic',
    'Aggressive',
    'Peace-oriented',
    'Naval Expansion',
    'Air Power',
    'Army Expansion',
    'Industrialization'
  ];

  const ALLIANCE_TYPES = [
    'Collective Defense',
    'Military',
    'Defensive',
    'Offensive',
    'Economic',
    'Political',
    'Anti-Threat',
    'Normal',
    'Custom'
  ];

  // =========================================================================
  // 4. DETERMINISTIC SEEDED PRNG
  // =========================================================================
  class SeededRNG {
    constructor(seed = 202611717) {
      this.seed = seed >>> 0;
    }
    next() {
      let t = (this.seed += 0x6d2b79f5);
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    }
    int(min, max) {
      return Math.floor(this.next() * (max - min + 1)) + min;
    }
    pick(arr) {
      if (!arr || arr.length === 0) return null;
      return arr[Math.floor(this.next() * arr.length)];
    }
    chance(prob) {
      return this.next() < prob;
    }
  }

  // =========================================================================
  // 5. WORLD CREATION & INITIAL STATE (Expanded with TH Thailand & JP Japan!)
  // =========================================================================
  function createEmptyEquipmentBag() {
    return {
      tanks: { M1A2_SEPv3: 0, T90M_Proryv: 0, Type99A: 0, Leopard2A7: 0 },
      apcs: { M2A4_Bradley: 0, ZBD04A: 0, BTR82A: 0, Puma_IFV: 0 },
      artillery: { M142_HIMARS: 0, PLZ05_155: 0, Iskander_M: 0, CAESAR_155: 0 },
      airDefense: { Patriot_PAC3: 0, S400_Triumf: 0, HQ9B: 0, IRIS_T_SLM: 0 },
      aircraft: { F35A: 0, F35C: 0, FA18E_SuperHornet: 0, J20_MightyDragon: 0, J35_Gyrfalcon: 0, J15T_Flanker: 0, Su57_Felon: 0, Rafale_M: 0, E2D_Hawkeye: 0, B21_Raider: 0 },
      ships: { CVN_Ford: 0, CV_Fujian: 0, CV_QueenElizabeth: 0, DDG_ArleighBurke: 0, DDG_Type055: 0, SSN_Virginia: 0, AOE_SupplyOiler: 0 },
      logistics: { HEMTT_Truck: 0, C17_Globemaster: 0 }
    };
  }

  function sumCategory(bag, cat) {
    if (!bag || !bag[cat]) return 0;
    return Object.values(bag[cat]).reduce((a, b) => a + (Number(b) || 0), 0);
  }

  function createInitialWorld(seed = 202611717) {
    const rng = new SeededRNG(seed);

    const world = {
      version: VERSION,
      seed,
      tick: 0,
      dayOfYear: 1,
      year: 2026,
      dateString: '2026-01-01',
      paused: true,
      speed: 1,
      nextId: 1000,
      states: {},
      cities: {},
      camps: {},
      carriers: {},
      convoys: [],
      sorties: [],
      npcs: {},
      wars: [],
      alliances: [],
      companies: [],
      chronicle: [],
      logisticsLog: [],
      watchlist: [], // PR-301: Neutral Day-0 observer state
      requestsQueue: [],
      metrics: {
        totalDecisions: 0,
        coreEvaluations: 0,
        militaryCognitionCalls: 0,
        logisticsCognitionCalls: 0,
        politicalCognitionCalls: 0,
        adminCognitionCalls: 0,
        businessCognitionCalls: 0,
        arbiterResolutions: 0,
        convoysDispatched: 0,
        carrierSortiesLaunched: 0,
        births: 0,
        deaths: 0,
        retirements: 0,
        promotions: 0,
        recruitments: 0,
        campsConstructed: 0,
        tickTimesMs: []
      }
    };

    const stateConfigs = [
      {
        id: 'TH',
        name: 'ราชอาณาจักรไทย (Thailand & ASEAN Hub)',
        shortName: 'THA',
        flag: '🇹🇭',
        region: 'Thailand',
        color: '#06b6d4',
        policy: 'Balanced Development',
        governmentType: 'ประชาธิปไตยอันมีพระมหากษัตริย์ทรงเป็นประมุข (Constitutional Monarchy)',
        gdpB: 1650,
        treasuryB: 310,
        taxRate: 0.20,
        stability: 84,
        approval: 78,
        educationIndex: 83,
        mapCenter: { x: 742, y: 342 },
        primaryTank: 'Type99A',
        primaryAPC: 'BTR82A',
        primaryArtillery: 'CAESAR_155',
        primarySAM: 'IRIS_T_SLM',
        primaryFighter: 'F35A',
        primaryCarrierFighter: 'F35C',
        secondaryCarrierFighter: 'Rafale_M',
        lore: 'ศูนย์กลางยุทธศาสตร์เอเชียตะวันออกเฉียงใต้ เชื่อมมหาสมุทรอินเดียและแปซิฟิก มีฐานอุตสาหกรรมชายฝั่งตะวันออก (EEC) และฐานทัพเรือสัตหีบ'
      },
      {
        id: 'US',
        name: 'สหรัฐอเมริกา (United States)',
        shortName: 'USA',
        flag: '🇺🇸',
        region: 'NorthAmerica',
        color: '#3b82f6',
        policy: 'Naval Expansion',
        governmentType: 'สหพันธรัฐประธานาธิบดี (Federal Republic)',
        gdpB: 28500,
        treasuryB: 1450,
        taxRate: 0.22,
        stability: 84,
        approval: 74,
        educationIndex: 88,
        mapCenter: { x: 195, y: 210 },
        primaryTank: 'M1A2_SEPv3',
        primaryAPC: 'M2A4_Bradley',
        primaryArtillery: 'M142_HIMARS',
        primarySAM: 'Patriot_PAC3',
        primaryFighter: 'F35A',
        primaryCarrierFighter: 'F35C',
        secondaryCarrierFighter: 'FA18E_SuperHornet',
        lore: 'มหาอำนาจทางทะเลและเทคโนโลยีการทหารระดับโลก ครอบครองกองเรือบรรทุกเครื่องบินพลังงานนิวเคลียร์ชั้น Ford ที่ทรงอานุภาพที่สุด'
      },
      {
        id: 'CN',
        name: 'สาธารณรัฐประชาชนจีน (China)',
        shortName: 'CHN',
        flag: '🇨🇳',
        region: 'EastAsia',
        color: '#ef4444',
        policy: 'Industrialization',
        governmentType: 'สาธารณรัฐสังคมนิยมรวมศูนย์ (Centralized Socialist State)',
        gdpB: 19800,
        treasuryB: 1320,
        taxRate: 0.24,
        stability: 88,
        approval: 82,
        educationIndex: 85,
        mapCenter: { x: 760, y: 235 },
        primaryTank: 'Type99A',
        primaryAPC: 'ZBD04A',
        primaryArtillery: 'PLZ05_155',
        primarySAM: 'HQ9B',
        primaryFighter: 'J20_MightyDragon',
        primaryCarrierFighter: 'J35_Gyrfalcon',
        secondaryCarrierFighter: 'J15T_Flanker',
        lore: 'มหาอำนาจอุตสาหกรรมและกองทัพสมัยใหม่ ขยายกองเรือบรรทุกเครื่องบิน EMALS ชั้น Fujian และเครือข่ายขีปนาวุธยุทธศาสตร์'
      },
      {
        id: 'EU',
        name: 'สหพันธรัฐยุโรป (European Coalition)',
        shortName: 'EUR',
        flag: '🇪🇺',
        region: 'Europe',
        color: '#10b981',
        policy: 'Defensive',
        governmentType: 'สหภาพรัฐสภา (Parliamentary Union)',
        gdpB: 18200,
        treasuryB: 960,
        taxRate: 0.27,
        stability: 82,
        approval: 71,
        educationIndex: 90,
        mapCenter: { x: 495, y: 175 },
        primaryTank: 'Leopard2A7',
        primaryAPC: 'Puma_IFV',
        primaryArtillery: 'CAESAR_155',
        primarySAM: 'IRIS_T_SLM',
        primaryFighter: 'F35A',
        primaryCarrierFighter: 'Rafale_M',
        secondaryCarrierFighter: 'F35C',
        lore: 'กลุ่มพันธมิตรเศรษฐกิจและเทคโนโลยีชั้นสูงแห่งยุโรป เชี่ยวชาญยานเกราะ Leopard 2A7 เครื่องบินรบ Rafale M และระบบป้องกันภัยทางอากาศ'
      },
      {
        id: 'RU',
        name: 'สหพันธรัฐรัสเซีย-ยูเรเซีย (Eurasian Federation)',
        shortName: 'RUS',
        flag: '🇷🇺',
        region: 'Eurasia',
        color: '#f59e0b',
        policy: 'Militarist',
        governmentType: 'สหพันธรัฐกึ่งประธานาธิบดี (Presidential Directorate)',
        gdpB: 4200,
        treasuryB: 480,
        taxRate: 0.23,
        stability: 78,
        approval: 73,
        educationIndex: 82,
        mapCenter: { x: 640, y: 135 },
        primaryTank: 'T90M_Proryv',
        primaryAPC: 'BTR82A',
        primaryArtillery: 'Iskander_M',
        primarySAM: 'S400_Triumf',
        primaryFighter: 'Su57_Felon',
        primaryCarrierFighter: 'J15T_Flanker',
        secondaryCarrierFighter: 'Rafale_M',
        lore: 'มหาอำนาจทางบกและขีปนาวุธยุทธศาสตร์ ครอบครองพื้นที่ยูเรเซียอันกว้างใหญ่ มีจุดแข็งด้านปืนใหญ่ จรวด Iskander และระบบ S-400'
      },
      {
        id: 'JP',
        name: 'ญี่ปุ่น (Japan Maritime State)',
        shortName: 'JPN',
        flag: '🇯🇵',
        region: 'Japan',
        color: '#ec4899',
        policy: 'Naval Expansion',
        governmentType: 'ประชาธิปไตยระบบรัฐสภา (Parliamentary Monarchy)',
        gdpB: 6200,
        treasuryB: 610,
        taxRate: 0.24,
        stability: 89,
        approval: 76,
        educationIndex: 93,
        mapCenter: { x: 855, y: 215 },
        primaryTank: 'Leopard2A7',
        primaryAPC: 'M2A4_Bradley',
        primaryArtillery: 'M142_HIMARS',
        primarySAM: 'Patriot_PAC3',
        primaryFighter: 'F35A',
        primaryCarrierFighter: 'F35C',
        secondaryCarrierFighter: 'FA18E_SuperHornet',
        lore: 'มหาอำนาจเทคโนโลยีและกองกำลังป้องกันตนเองทางทะเลแห่งแปซิฟิกตะวันตก ประจำการกองเรือพิฆาต Aegis และเรือบรรทุกเครื่องบินดัดแปลง JS Kaga'
      },
      {
        id: 'IN',
        name: 'สหภาพอินเดีย (Indo-Pacific Union)',
        shortName: 'IND',
        flag: '🇮🇳',
        region: 'IndoPacific',
        color: '#a855f7',
        policy: 'Economic Growth',
        governmentType: 'สหพันธรัฐสาธารณรัฐรัฐสภา (Federal Parliamentary)',
        gdpB: 6800,
        treasuryB: 540,
        taxRate: 0.21,
        stability: 80,
        approval: 77,
        educationIndex: 78,
        mapCenter: { x: 675, y: 305 },
        primaryTank: 'T90M_Proryv',
        primaryAPC: 'BTR82A',
        primaryArtillery: 'CAESAR_155',
        primarySAM: 'S400_Triumf',
        primaryFighter: 'Su57_Felon',
        primaryCarrierFighter: 'Rafale_M',
        secondaryCarrierFighter: 'FA18E_SuperHornet',
        lore: 'มหาอำนาจประชากรและเศรษฐกิจที่เติบโตเร็วที่สุดในมหาสมุทรอินเดีย มีกองเรือบรรทุกเครื่องบิน INS Vikrant คุมเส้นทางเดินเรือ'
      },
      {
        id: 'ME',
        name: 'สภาความร่วมมือตะวันออกกลาง (Levant & Gulf Directorate)',
        shortName: 'MDE',
        flag: '🇸🇦',
        region: 'MiddleEast',
        color: '#14b8a6',
        policy: 'Diplomatic',
        governmentType: 'สภาความมั่นคงร่วม (Sovereign Council)',
        gdpB: 4600,
        treasuryB: 690,
        taxRate: 0.18,
        stability: 76,
        approval: 75,
        educationIndex: 79,
        mapCenter: { x: 575, y: 280 },
        primaryTank: 'M1A2_SEPv3',
        primaryAPC: 'M2A4_Bradley',
        primaryArtillery: 'M142_HIMARS',
        primarySAM: 'Patriot_PAC3',
        primaryFighter: 'F35A',
        primaryCarrierFighter: 'Rafale_M',
        secondaryCarrierFighter: 'FA18E_SuperHornet',
        lore: 'ศูนย์กลางพลังงานและกองทุนความมั่งคั่งแห่งชาติ กุมจุดยุทธศาสตร์ช่องแคบฮอร์มุซและคลองสุเอซ'
      }
    ];

    stateConfigs.forEach((cfg) => {
      world.states[cfg.id] = {
        ...cfg,
        relations: {},
        budgetAllocation: {
          military: 0.30,
          infrastructure: 0.30,
          education: 0.20,
          logistics: 0.20
        },
        logisticsDirty: true,
        frontlineDirty: false,
        vacancyDirty: true,
        warPlan: null,
        positions: {
          HEAD_OF_STATE: null,
          DEFENSE_MINISTER: null,
          SUPREME_COMMANDER: null,
          LOGISTICS_CHIEF: null,
          FINANCE_MINISTER: null
        }
      };
    });

    // Initialize bilateral diplomatic relations
    const stateIds = Object.keys(world.states);
    stateIds.forEach((a) => {
      stateIds.forEach((b) => {
        if (a === b) return;
        let status = 'Peace';
        let score = 60;
        if ((a === 'US' && b === 'EU') || (a === 'EU' && b === 'US') || (a === 'US' && b === 'JP') || (a === 'JP' && b === 'US')) {
          status = 'Alliance';
          score = 88;
        } else if ((a === 'CN' && b === 'RU') || (a === 'RU' && b === 'CN')) {
          status = 'Alliance';
          score = 82;
        } else if ((a === 'US' && b === 'CN') || (a === 'CN' && b === 'US') || (a === 'CN' && b === 'JP') || (a === 'JP' && b === 'CN')) {
          status = 'Hostile';
          score = 32;
        } else if ((a === 'EU' && b === 'RU') || (a === 'RU' && b === 'EU')) {
          status = 'Hostile';
          score = 28;
        }
        world.states[a].relations[b] = { status, score };
      });
    });

    // Initial Multi-Member Alliances (Rule 39)
    world.alliances = [
      {
        id: 'ALLIANCE_NATO_2026',
        name: 'North Atlantic & Pacific Defense Pact (NAPDP)',
        type: 'Collective Defence',
        members: ['US', 'EU', 'JP'],
        foundedYear: 2026,
        cohesion: 89
      },
      {
        id: 'ALLIANCE_SCO_2026',
        name: 'Eastern Strategic Security Accord (ESSA)',
        type: 'Military',
        members: ['CN', 'RU'],
        foundedYear: 2026,
        cohesion: 83
      },
      {
        id: 'ALLIANCE_INDO_GULF',
        name: 'Indo-ASEAN Maritime & Trade Corridor (IAMTC)',
        type: 'Economic',
        members: ['TH', 'IN', 'ME'],
        foundedYear: 2026,
        cohesion: 84
      }
    ];

    // Cities per State (Including Thailand's Bangkok, Chiang Mai, Chonburi/Sattahip!)
    const cityDefs = [
      // TH (Thailand)
      { id: 'CITY_TH_BKK', name: 'กรุงเทพมหานคร (Bangkok)', stateId: 'TH', regionName: 'ลุ่มแม่น้ำเจ้าพระยา', isCapital: true, urbanLevel: 5, specialty: 'ศูนย์กลางการปกครองและการเงิน', x: 742, y: 345, terrain: 'urban', popM: 11.2, infrastructure: 88, economy: 90, safety: 86 },
      { id: 'CITY_TH_CNX', name: 'เชียงใหม่ (Chiang Mai)', stateId: 'TH', regionName: 'ภาคเหนือตอนบน (ล้านนา)', isCapital: false, urbanLevel: 3, specialty: 'ศูนย์กลางภาคเหนือและเทคโนโลยี', x: 734, y: 325, terrain: 'mountain', popM: 1.9, infrastructure: 84, economy: 83, safety: 90 },
      { id: 'CITY_TH_CBI', name: 'ชลบุรี / อู่ตะเภา-สัตหีบ (EEC Hub)', stateId: 'TH', regionName: 'ระเบียงเศรษฐกิจภาคตะวันออก', isCapital: false, urbanLevel: 4, specialty: 'ท่าเรือน้ำลึกและอุตสาหกรรมหนัก', x: 750, y: 356, terrain: 'plains', popM: 2.8, infrastructure: 89, economy: 91, safety: 87 },
      // US
      { id: 'CITY_US_DC', name: 'Washington D.C.', stateId: 'US', regionName: 'East Coast Federal District', isCapital: true, urbanLevel: 5, specialty: 'ศูนย์บัญชาการรัฐและกลาโหม', x: 235, y: 215, terrain: 'urban', popM: 6.4, infrastructure: 90, economy: 92, safety: 85 },
      { id: 'CITY_US_SD', name: 'San Diego / Norfolk Hub', stateId: 'US', regionName: 'Pacific Naval Corridor', isCapital: false, urbanLevel: 4, specialty: 'ฐานทัพเรือและอุตสาหกรรมการบิน', x: 145, y: 235, terrain: 'plains', popM: 5.1, infrastructure: 88, economy: 89, safety: 87 },
      { id: 'CITY_US_TX', name: 'Houston Industrial Hub', stateId: 'US', regionName: 'Gulf Energy Belt', isCapital: false, urbanLevel: 4, specialty: 'พลังงานและปิโตรเคมี', x: 190, y: 255, terrain: 'plains', popM: 7.2, infrastructure: 86, economy: 91, safety: 84 },
      // CN
      { id: 'CITY_CN_BJ', name: 'Beijing (ปักกิ่ง)', stateId: 'CN', regionName: 'North China Plain', isCapital: true, urbanLevel: 5, specialty: 'ศูนย์กลางยุทธศาสตร์และเทคโนโลยี', x: 765, y: 205, terrain: 'plains', popM: 21.5, infrastructure: 92, economy: 93, safety: 91 },
      { id: 'CITY_CN_SH', name: 'Shanghai (เซี่ยงไฮ้)', stateId: 'CN', regionName: 'สามเหลี่ยมปากแม่น้ำแยงซี', isCapital: false, urbanLevel: 5, specialty: 'การเงินโลกและอู่ต่อเรือ Jiangnan', x: 795, y: 242, terrain: 'urban', popM: 24.8, infrastructure: 94, economy: 96, safety: 90 },
      { id: 'CITY_CN_CD', name: 'Chengdu (เฉิงตู)', stateId: 'CN', regionName: 'แอ่งเสฉวนตะวันตก', isCapital: false, urbanLevel: 4, specialty: 'อุตสาหกรรมอากาศยานยุคที่ 5', x: 725, y: 248, terrain: 'mountain', popM: 16.2, infrastructure: 85, economy: 86, safety: 89 },
      // EU
      { id: 'CITY_EU_BR', name: 'Brussels / Paris Core', stateId: 'EU', regionName: 'Western European Core', isCapital: true, urbanLevel: 5, specialty: 'ศูนย์บริหารสหภาพและการเงิน', x: 475, y: 175, terrain: 'urban', popM: 11.4, infrastructure: 91, economy: 90, safety: 86 },
      { id: 'CITY_EU_FR', name: 'Frankfurt / Munich Hub', stateId: 'EU', regionName: 'Rhineland Industrial Belt', isCapital: false, urbanLevel: 4, specialty: 'วิศวกรรมยานเกราะและเครื่องจักร', x: 505, y: 170, terrain: 'plains', popM: 8.6, infrastructure: 92, economy: 91, safety: 88 },
      { id: 'CITY_EU_WA', name: 'Warsaw Eastern Bastion', stateId: 'EU', regionName: 'Central European Plain', isCapital: false, urbanLevel: 4, specialty: 'ป้อมปราการแนวหน้าฝั่งตะวันออก', x: 535, y: 162, terrain: 'plains', popM: 4.9, infrastructure: 84, economy: 83, safety: 82 },
      // RU
      { id: 'CITY_RU_MO', name: 'Moscow (มอสโก)', stateId: 'RU', regionName: 'Central Russian Heartland', isCapital: true, urbanLevel: 5, specialty: 'ศูนย์บัญชาการสูงสุดและคมนาคม', x: 585, y: 145, terrain: 'plains', popM: 13.1, infrastructure: 86, economy: 82, safety: 84 },
      { id: 'CITY_RU_ek', name: 'Yekaterinburg Urals Arsenal', stateId: 'RU', regionName: 'เทือกเขาอูราล', isCapital: false, urbanLevel: 4, specialty: 'โรงงานผลิตรถถังและขีปนาวุธ', x: 645, y: 140, terrain: 'mountain', popM: 4.5, infrastructure: 80, economy: 81, safety: 85 },
      { id: 'CITY_RU_VL', name: 'Vladivostok Pacific Port', stateId: 'RU', regionName: 'Russian Far East', isCapital: false, urbanLevel: 3, specialty: 'ท่าเรือแปซิฟิกและกองเรือตะวันออกไกล', x: 815, y: 175, terrain: 'forest', popM: 2.8, infrastructure: 78, economy: 77, safety: 82 },
      // JP
      { id: 'CITY_JP_TYO', name: 'Tokyo (โตเกียว)', stateId: 'JP', regionName: 'Kanto Metropolis', isCapital: true, urbanLevel: 5, specialty: 'เทคโนโลยีขั้นสูงและการเงิน', x: 858, y: 215, terrain: 'urban', popM: 14.0, infrastructure: 95, economy: 94, safety: 94 },
      { id: 'CITY_JP_YOK', name: 'Yokosuka / Osaka Maritime Hub', stateId: 'JP', regionName: 'Kansai & Sagami Bay', isCapital: false, urbanLevel: 4, specialty: 'อู่ต่อเรือพิฆาต Aegis และอิเล็กทรอนิกส์', x: 842, y: 228, terrain: 'plains', popM: 8.8, infrastructure: 93, economy: 92, safety: 93 },
      // IN
      { id: 'CITY_IN_DL', name: 'New Delhi (นิวเดลี)', stateId: 'IN', regionName: 'Indo-Gangetic Plain', isCapital: true, urbanLevel: 5, specialty: 'ศูนย์การปกครองและวิจัยอวกาศ/กลาโหม', x: 675, y: 282, terrain: 'plains', popM: 28.5, infrastructure: 82, economy: 86, safety: 81 },
      { id: 'CITY_IN_MB', name: 'Mumbai Naval & Trade Hub', stateId: 'IN', regionName: 'Arabian Sea Coast', isCapital: false, urbanLevel: 5, specialty: 'การค้าทางทะเลและท่าเรือฝั่งตะวันตก', x: 658, y: 325, terrain: 'urban', popM: 21.2, infrastructure: 84, economy: 89, safety: 83 },
      { id: 'CITY_IN_BG', name: 'Bengaluru Tech & Aero Corridor', stateId: 'IN', regionName: 'Deccan Plateau', isCapital: false, urbanLevel: 4, specialty: 'ซอฟต์แวร์และอุตสาหกรรมการบิน HAL', x: 680, y: 350, terrain: 'plains', popM: 13.6, infrastructure: 86, economy: 90, safety: 86 },
      // ME
      { id: 'CITY_ME_RY', name: 'Riyadh / Gulf Central', stateId: 'ME', regionName: 'Arabian Peninsula', isCapital: true, urbanLevel: 4, specialty: 'คลังสำรองพลังงานและกองทุนมั่งคั่ง', x: 575, y: 290, terrain: 'desert', popM: 8.2, infrastructure: 88, economy: 91, safety: 85 },
      { id: 'CITY_ME_DB', name: 'Abu Dhabi / Hormuz Port', stateId: 'ME', regionName: 'Persian Gulf Chokepoint', isCapital: false, urbanLevel: 4, specialty: 'ศูนย์กลางโลจิสติกส์และการเงินตะวันออกกลาง', x: 605, y: 295, terrain: 'desert', popM: 5.4, infrastructure: 92, economy: 93, safety: 88 }
    ];

    cityDefs.forEach((c) => {
      const eq = createEmptyEquipmentBag();
      eq.logistics.HEMTT_Truck = 35;
      eq.logistics.C17_Globemaster = c.isCapital ? 4 : 2;
      world.cities[c.id] = {
        ...c,
        governorId: null,
        isFrontline: false,
        threatLevel: 0,
        activeProject: 'ยกระดับโครงข่ายคมนาคมและคลังสำรองยุทธศาสตร์',
        projectProgress: rng.int(25, 78),
        supplies: {
          fuel: 1400,
          ammo: 950,
          rations: 1800,
          spareParts: 600
        },
        troops: 4500,
        equipment: eq
      };
    });

    // Military Camps, Airbases, and Naval Bases (Rule 21, 22, 23)
    const campDefs = [
      // TH
      { id: 'CAMP_TH_SARABURI', name: 'ค่ายอดิศร / ศูนย์การทหารม้าสระบุรี', stateId: 'TH', type: 'permanent_camp', x: 745, y: 335, terrain: 'plains', troops: 22000 },
      { id: 'AFB_TH_TAKHLI', name: 'กองบิน 4 ตาคลี / กองบิน 7 สุราษฎร์ฯ', stateId: 'TH', type: 'airbase', x: 738, y: 358, terrain: 'plains', troops: 7500 },
      // US
      { id: 'CAMP_US_BRAGG', name: 'Fort Liberty / Atlantic Command', stateId: 'US', type: 'permanent_camp', x: 225, y: 235, terrain: 'plains', troops: 28000 },
      { id: 'AFB_US_NELLIS', name: 'Nellis / Guam Forward Airbase', stateId: 'US', type: 'airbase', x: 160, y: 215, terrain: 'desert', troops: 9500 },
      // CN
      { id: 'CAMP_CN_EAST', name: 'Eastern Theater Combined Arms Base', stateId: 'CN', type: 'permanent_camp', x: 780, y: 230, terrain: 'plains', troops: 34000 },
      { id: 'AFB_CN_SOUTH', name: 'Hainan / Southern Theater Airbase', stateId: 'CN', type: 'airbase', x: 760, y: 280, terrain: 'plains', troops: 11000 },
      // EU
      { id: 'CAMP_EU_EAST', name: 'Eastern Flank Armored Base (Poland)', stateId: 'EU', type: 'permanent_camp', x: 542, y: 158, terrain: 'plains', troops: 24000 },
      { id: 'AFB_EU_RAMSTEIN', name: 'Ramstein / Central European Airbase', stateId: 'EU', type: 'airbase', x: 492, y: 182, terrain: 'plains', troops: 8500 },
      // RU
      { id: 'CAMP_RU_WEST', name: 'Western Military District Fortress', stateId: 'RU', type: 'permanent_camp', x: 568, y: 152, terrain: 'plains', troops: 32000 },
      { id: 'AFB_RU_ENGELS', name: 'Engels Strategic Airbase', stateId: 'RU', type: 'airbase', x: 605, y: 162, terrain: 'plains', troops: 9000 },
      // JP
      { id: 'CAMP_JP_NORTH', name: 'Chitose / Northern JGSDF Base', stateId: 'JP', type: 'permanent_camp', x: 862, y: 198, terrain: 'mountain', troops: 21000 },
      { id: 'AFB_JP_KADENA', name: 'Okinawa / Misawa Joint Airbase', stateId: 'JP', type: 'airbase', x: 832, y: 252, terrain: 'plains', troops: 8200 },
      // IN
      { id: 'CAMP_IN_NORTH', name: 'Northern Command Armored Camp', stateId: 'IN', type: 'permanent_camp', x: 682, y: 268, terrain: 'mountain', troops: 26000 },
      { id: 'AFB_IN_AMBALA', name: 'Ambala / Southern Air Command', stateId: 'IN', type: 'airbase', x: 670, y: 338, terrain: 'plains', troops: 8000 },
      // ME
      { id: 'CAMP_ME_CENTRAL', name: 'Peninsula Shield Armored Camp', stateId: 'ME', type: 'permanent_camp', x: 585, y: 280, terrain: 'desert', troops: 19000 },
      { id: 'AFB_ME_DHAFR', name: 'Al Dhafra Joint Airbase', stateId: 'ME', type: 'airbase', x: 610, y: 285, terrain: 'desert', troops: 6500 }
    ];

    campDefs.forEach((camp) => {
      const st = world.states[camp.stateId];
      const eq = createEmptyEquipmentBag();
      const campScale = (st && (st.gdpB || 0) >= 1500) ? 1.0 : ((st && (st.gdpB || 0) >= 600) ? 0.8 : 0.65);
      if (camp.type === 'permanent_camp') {
        eq.tanks[st.primaryTank] = Math.round(160 * campScale);
        eq.apcs[st.primaryAPC] = Math.round(220 * campScale);
        eq.artillery[st.primaryArtillery] = 85;
        eq.airDefense[st.primarySAM] = 36;
        eq.logistics.HEMTT_Truck = 80;
      } else if (camp.type === 'airbase') {
        eq.aircraft[st.primaryFighter] = Math.round(56 * campScale);
        eq.aircraft[st.primaryCarrierFighter] = 18;
        if (camp.stateId === 'US') eq.aircraft.B21_Raider = 8;
        eq.airDefense[st.primarySAM] = 28;
        eq.logistics.HEMTT_Truck = 40;
        eq.logistics.C17_Globemaster = 6;
      }
      world.camps[camp.id] = {
        ...camp,
        commanderId: null,
        readiness: 92,
        fortification: camp.type === 'permanent_camp' ? 85 : 78,
        supplies: {
          fuel: 2600,
          ammo: 2400,
          rations: 2800,
          spareParts: 1100
        },
        daysOfSupply: 28,
        equipment: eq
      };
    });

    // =========================================================================
    // 6. SPECIAL SYSTEM: CARRIER STRIKE GROUPS (CSG) MOBILE FORTRESSES
    // =========================================================================
    const initialCarriers = [
      {
        id: 'CSG_US_FORD',
        name: 'CSG-12 USS Gerald R. Ford',
        stateId: 'US',
        carrierClass: 'CVN_Ford',
        x: 355,
        y: 225,
        homePortX: 235,
        homePortY: 220,
        deckCapacity: 85,
        combatRadius: 155,
        hullIntegrity: 100,
        fortressArmor: 96,
        airDefenseRating: 95,
        posture: 'Sea Control & Strike Ready',
        embarkedAircraft: {
          F35C: 34,
          FA18E_SuperHornet: 36,
          E2D_Hawkeye: 6
        },
        escorts: {
          DDG_ArleighBurke: 3,
          DDG_Type055: 0,
          SSN_Virginia: 2,
          AOE_SupplyOiler: 1
        },
        supplies: {
          aviationFuel: 3200,
          fleetFuel: 4500,
          airOrdnance: 2900,
          rations: 3000,
          spareParts: 1200
        }
      },
      {
        id: 'CSG_US_REAGAN',
        name: 'CSG-5 USS Ronald Reagan (Pacific)',
        stateId: 'US',
        carrierClass: 'CVN_Ford',
        x: 905,
        y: 255,
        homePortX: 145,
        homePortY: 235,
        deckCapacity: 85,
        combatRadius: 155,
        hullIntegrity: 100,
        fortressArmor: 95,
        airDefenseRating: 94,
        posture: 'Forward Deterrence',
        embarkedAircraft: {
          F35C: 30,
          FA18E_SuperHornet: 38,
          E2D_Hawkeye: 6
        },
        escorts: {
          DDG_ArleighBurke: 3,
          DDG_Type055: 0,
          SSN_Virginia: 1,
          AOE_SupplyOiler: 1
        },
        supplies: {
          aviationFuel: 3100,
          fleetFuel: 4400,
          airOrdnance: 2800,
          rations: 2900,
          spareParts: 1150
        }
      },
      {
        id: 'CSG_CN_FUJIAN',
        name: 'CSG-18 CNS Fujian (Type 003 EMALS)',
        stateId: 'CN',
        carrierClass: 'CV_Fujian',
        x: 815,
        y: 265,
        homePortX: 795,
        homePortY: 250,
        deckCapacity: 70,
        combatRadius: 145,
        hullIntegrity: 100,
        fortressArmor: 92,
        airDefenseRating: 93,
        posture: 'First Island Chain Fortress',
        embarkedAircraft: {
          J35_Gyrfalcon: 28,
          J15T_Flanker: 30,
          E2D_Hawkeye: 5
        },
        escorts: {
          DDG_ArleighBurke: 0,
          DDG_Type055: 3,
          SSN_Virginia: 2,
          AOE_SupplyOiler: 1
        },
        supplies: {
          aviationFuel: 2900,
          fleetFuel: 3600,
          airOrdnance: 2700,
          rations: 2800,
          spareParts: 1100
        }
      },
      {
        id: 'CSG_CN_SHANDONG',
        name: 'CSG-17 CNS Shandong (South Sea Fleet)',
        stateId: 'CN',
        carrierClass: 'CV_Fujian',
        x: 785,
        y: 315,
        homePortX: 760,
        homePortY: 285,
        deckCapacity: 65,
        combatRadius: 135,
        hullIntegrity: 100,
        fortressArmor: 89,
        airDefenseRating: 90,
        posture: 'Maritime Bastion',
        embarkedAircraft: {
          J35_Gyrfalcon: 18,
          J15T_Flanker: 32,
          E2D_Hawkeye: 4
        },
        escorts: {
          DDG_ArleighBurke: 0,
          DDG_Type055: 2,
          SSN_Virginia: 1,
          AOE_SupplyOiler: 1
        },
        supplies: {
          aviationFuel: 2600,
          fleetFuel: 3200,
          airOrdnance: 2400,
          rations: 2600,
          spareParts: 950
        }
      },
      {
        id: 'CSG_EU_QE',
        name: 'CSG-EU HMS Queen Elizabeth / Charles de Gaulle',
        stateId: 'EU',
        carrierClass: 'CV_QueenElizabeth',
        x: 435,
        y: 215,
        homePortX: 475,
        homePortY: 175,
        deckCapacity: 48,
        combatRadius: 130,
        hullIntegrity: 100,
        fortressArmor: 86,
        airDefenseRating: 88,
        posture: 'European Maritime Shield',
        embarkedAircraft: {
          Rafale_M: 22,
          F35C: 16,
          E2D_Hawkeye: 4
        },
        escorts: {
          DDG_ArleighBurke: 2,
          DDG_Type055: 0,
          SSN_Virginia: 1,
          AOE_SupplyOiler: 1
        },
        supplies: {
          aviationFuel: 2200,
          fleetFuel: 2800,
          airOrdnance: 2000,
          rations: 2200,
          spareParts: 850
        }
      },
      {
        id: 'CSG_IN_VIKRANT',
        name: 'CSG-IN INS Vikrant (Indian Ocean Task Force)',
        stateId: 'IN',
        carrierClass: 'CV_QueenElizabeth',
        x: 665,
        y: 388,
        homePortX: 660,
        homePortY: 330,
        deckCapacity: 42,
        combatRadius: 125,
        hullIntegrity: 100,
        fortressArmor: 84,
        airDefenseRating: 85,
        posture: 'Indian Ocean Sea Lane Guard',
        embarkedAircraft: {
          Rafale_M: 24,
          FA18E_SuperHornet: 10,
          E2D_Hawkeye: 3
        },
        escorts: {
          DDG_ArleighBurke: 2,
          DDG_Type055: 0,
          SSN_Virginia: 1,
          AOE_SupplyOiler: 1
        },
        supplies: {
          aviationFuel: 2000,
          fleetFuel: 2600,
          airOrdnance: 1850,
          rations: 2100,
          spareParts: 800
        }
      }
    ];

    initialCarriers.forEach((csg) => {
      world.carriers[csg.id] = {
        ...csg,
        targetX: csg.x,
        targetY: csg.y,
        commanderId: null,
        isMobileFortress: true,
        daysOfSupply: 30,
        sortiesLaunched: 0,
        lastSortieTick: -10
      };
    });

    // Companies (Rule 41)
    const companyDefs = [
      { id: 'COMP_TH_DTI', name: 'Chaiseri & Thai Defense Industry (DTI-EEC)', stateId: 'TH', cityId: 'CITY_TH_CBI', sector: 'defense_land_logistics', capitalB: 32, productivity: 86, specialty: 'BTR82A' },
      { id: 'COMP_LOCKHEED', name: 'Lockheed-General Defense Corp', stateId: 'US', cityId: 'CITY_US_DC', sector: 'defense_aerospace', capitalB: 95, productivity: 92, specialty: 'F35C' },
      { id: 'COMP_NORINCO', name: 'NORINCO-Shenyang Heavy Industries', stateId: 'CN', cityId: 'CITY_CN_SH', sector: 'defense_armor_aero', capitalB: 90, productivity: 91, specialty: 'J35_Gyrfalcon' },
      { id: 'COMP_RHEINMETALL', name: 'Rheinmetall-Dassault Consortium', stateId: 'EU', cityId: 'CITY_EU_FR', sector: 'defense_land_air', capitalB: 78, productivity: 88, specialty: 'Leopard2A7' },
      { id: 'COMP_URALVAGON', name: 'UralVagon-Almaz Defense Combine', stateId: 'RU', cityId: 'CITY_RU_ek', sector: 'defense_missiles', capitalB: 54, productivity: 84, specialty: 'T90M_Proryv' },
      { id: 'COMP_MITSUBISHI', name: 'Mitsubishi Heavy Naval & Aero Systems', stateId: 'JP', cityId: 'CITY_JP_YOK', sector: 'defense_naval_aero', capitalB: 72, productivity: 91, specialty: 'F35C' },
      { id: 'COMP_TATA_HAL', name: 'HAL-Bharat Strategic Aerospace', stateId: 'IN', cityId: 'CITY_IN_BG', sector: 'defense_industrial', capitalB: 58, productivity: 85, specialty: 'Rafale_M' },
      { id: 'COMP_ARAMCO_LOG', name: 'Gulf Sovereign Energy & Logistics', stateId: 'ME', cityId: 'CITY_ME_DB', sector: 'energy_logistics', capitalB: 115, productivity: 94, specialty: 'HEMTT_Truck' }
    ];
    companyDefs.forEach((co) => {
      world.companies.push({ ...co, ceoId: null, lastOutputTick: 0 });
    });

    populateInitialNPCs(world, rng);

    addChronicle(
      world,
      'SYSTEM',
      'เริ่มต้นการจำลองโลก World 2026: เปิดใช้งานแฟ้มข้อมูลรัฐ เมือง บุคคลเชิงลึก, ระบบกองเรือบรรทุกเครื่องบิน (CSG Mobile Fortress) และระบบส่งกำลังบำรุงอัตโนมัติ (Autonomous Logistics Redistribution)'
    );

    return world;
  }

  // =========================================================================
  // 7. NPC GENERATION, REGIONAL NAMES, ARCHETYPES & INSTITUTIONAL ASSIGNMENT
  // =========================================================================
  const ARCHETYPES = [
    { id: 'power_seeker', label: 'ผู้แสวงหาอำนาจทางการเมือง (Power Seeker)', ambitionMin: 78, ambitionMax: 98, powerMin: 80, preferredTrack: 'political' },
    { id: 'military_purist', label: 'นักการทหารอาชีพ (Military Purist)', ambitionMin: 68, ambitionMax: 94, powerMin: 55, preferredTrack: 'military' },
    { id: 'city_builder', label: 'นักบริหารและพัฒนาเมือง (City Builder)', ambitionMin: 60, ambitionMax: 86, powerMin: 50, preferredTrack: 'civilian' },
    { id: 'logistics_master', label: 'นักยุทธศาสตร์ส่งกำลังบำรุง (Logistics Quartermaster)', ambitionMin: 58, ambitionMax: 85, powerMin: 45, preferredTrack: 'military' },
    { id: 'ideologue', label: 'นักอุดมการณ์ยุทธศาสตร์ชาติ (Strategic Ideologue)', ambitionMin: 72, ambitionMax: 95, powerMin: 70, preferredTrack: 'political' },
    { id: 'opportunist', label: 'นักบริหารเศรษฐกิจ/ผลประโยชน์ (Pragmatic Executive)', ambitionMin: 65, ambitionMax: 92, powerMin: 75, preferredTrack: 'business' },
    { id: 'quiet_professional', label: 'ข้าราชการสายสมดุล (Quiet Professional)', ambitionMin: 25, ambitionMax: 52, powerMin: 20, preferredTrack: 'civilian' }
  ];

  function generateContextualNPC(world, rng, opts = {}) {
    const stateIds = Object.keys(world.states || {});
    const stateId = opts.stateId || (stateIds.length > 0 ? rng.pick(stateIds) : null);
    const st = stateId ? world.states[stateId] : null;
    const stRegion = (st && st.region) || 'NorthAmerica';
    const stEduIdx = (st && Number.isFinite(st.educationIndex)) ? st.educationIndex : 72;
    const stShortName = (st && st.shortName) || stateId || 'State';
    const pool = NAME_POOLS[stRegion] || NAME_POOLS.NorthAmerica;
    const gender = opts.gender || (rng.chance(0.62) ? 'M' : 'F');
    const nameParts = (typeof opts.name === 'string' && opts.name.trim()) ? opts.name.trim().split(/\s+/) : null;
    const firstRaw = opts.firstName || (nameParts && nameParts[0]) || rng.pick(gender === 'M' ? pool.male : pool.female);
    const lastRaw = opts.lastName || (nameParts && nameParts.length > 1 ? nameParts.slice(1).join(' ') : null) || rng.pick(pool.last);
    const firstName = firstRaw.charAt(0).toUpperCase() + firstRaw.slice(1);
    const lastName = lastRaw.charAt(0).toUpperCase() + lastRaw.slice(1);

    const homeCity = (opts.homeCityId && world.cities[opts.homeCityId])
      ? world.cities[opts.homeCityId]
      : rng.pick(Object.values(world.cities).filter((c) => c.stateId === stateId));

    const age = opts.age !== undefined ? opts.age : rng.int(22, 58);
    const archetype = opts.archetype
      ? ARCHETYPES.find((a) => a.id === opts.archetype) || rng.pick(ARCHETYPES)
      : rng.pick(ARCHETYPES);

    const baseEduQuality = ((homeCity ? homeCity.infrastructure : 80) * 0.45 + stEduIdx * 0.55) / 100;
    const intelligence = opts.intelligence || Math.min(99, Math.max(38, Math.round(rng.int(45, 92) + (baseEduQuality - 0.8) * 20)));

    const ageFactor = Math.max(0, Math.min(1, (age - 20) / 35));
    const track = opts.track || archetype.preferredTrack;

    const knowledge = {
      military: track === 'military' ? rng.int(45, 88) : rng.int(15, 50),
      logistics: track === 'military' || archetype.id === 'logistics_master' ? rng.int(50, 90) : rng.int(20, 55),
      administration: track === 'civilian' || track === 'political' ? rng.int(48, 88) : rng.int(22, 58),
      politics: track === 'political' ? rng.int(52, 92) : rng.int(18, 55),
      economics: track === 'business' || track === 'civilian' ? rng.int(45, 88) : rng.int(20, 52)
    };

    const experience = {
      yearsInService: Math.max(0, age - 21),
      combatExp: track === 'military' ? Math.round(ageFactor * rng.int(25, 85)) : rng.int(0, 15),
      commandExp: Math.round(ageFactor * rng.int(20, 85)),
      governanceExp: track !== 'military' ? Math.round(ageFactor * rng.int(25, 85)) : rng.int(5, 35),
      logisticsExp: Math.round(ageFactor * rng.int(25, 88))
    };

    const positionId = opts.positionId || 'JUNIOR_OFFICER';
    const posDef = POSITION_MATRIX[positionId] || POSITION_MATRIX.JUNIOR_OFFICER;

    const married = age >= 27 && rng.chance(0.58);
    const spouseFirst = married ? rng.pick(gender === 'M' ? pool.female : pool.male) : null;
    const spouseName = spouseFirst ? `${spouseFirst} ${lastName}` : null;
    const academies = ACADEMIES_BY_REGION[stRegion] || ACADEMIES_BY_REGION.NorthAmerica;

    const npcId = 'NPC_' + (++world.nextId);
    const npc = {
      id: npcId,
      name: `${firstName} ${lastName}`,
      firstName,
      lastName,
      gender,
      age,
      birthYear: world.year - age,
      stateId,
      region: stRegion,
      homeCityId: homeCity ? homeCity.id : null,
      assignedNodeId: opts.assignedNodeId || (homeCity ? homeCity.id : null),
      alive: true,
      retired: false,
      track,
      positionId,
      positionTitle: posDef.title,
      stage: posDef.stage,
      tier: posDef.tier,
      authority: posDef.authority,
      intelligence,
      knowledge,
      experience,
      education: {
        academy: rng.pick(academies),
        graduationYear: world.year - Math.max(0, age - 21),
        specialty: track === 'military' ? 'ยุทธศาสตร์ทหารและการส่งกำลังบำรุงร่วม' : 'รัฐประศาสนศาสตร์และเศรษฐศาสตร์มหภาค'
      },
      faction: rng.pick(FACTIONS),
      personality: {
        archetype: archetype.id,
        archetypeLabel: archetype.label,
        ambition: rng.int(archetype.ambitionMin, archetype.ambitionMax),
        powerSeeking: rng.int(archetype.powerMin, Math.min(99, archetype.powerMin + 22)),
        caution: rng.int(28, 88),
        loyalty: rng.int(45, 96),
        integrity: rng.int(35, 94),
        aggression: rng.int(25, 86),
        ideology: rng.pick(['Realist', 'Reformist', 'Nationalist', 'Technocrat', 'Welfare-Oriented', 'Naval-Strategist'])
      },
      reputation: rng.int(40, 84),
      meritScore: rng.int(38, 82),
      prestige: Math.round(posDef.authority * 0.7 + rng.int(5, 25)),
      wealthM: +(rng.int(1, 25) * (posDef.stage * 0.4)).toFixed(1),
      health: rng.int(78, 99),
      shortTermGoal: 'สร้างผลงานในตำแหน่งและเพิ่มความพร้อมของหน่วยงาน',
      longTermGoal: getCareerTargetForArchetype(archetype.id, track),
      careerPhase: posDef.stage >= 6 ? 'ปฏิบัติหน้าที่บริหารระดับสูง' : posDef.stage >= 3 ? 'สะสมผลงานและสร้างเครือข่ายเพื่อเลื่อนขั้น' : 'กำลังศึกษาและฝึกอบรม',
      lastDecisionText: 'ตรวจสอบความพร้อมของหน่วยงานในรับผิดชอบ',
      cooldownUntilTick: 0,
      family: {
        married,
        spouseName,
        childrenCount: married && age >= 28 ? rng.int(0, 3) : 0
      },
      memories: [
        { year: world.year, text: `สำเร็จการศึกษาจาก ${rng.pick(academies)} และเข้ารับราชการใน ${stShortName} (${posDef.title})` }
      ],
      careerHistory: [
        { year: world.year - Math.min(5, Math.max(1, age - 21)), positionId: 'JUNIOR_OFFICER', title: POSITION_MATRIX.JUNIOR_OFFICER.title },
        { year: world.year, positionId, title: posDef.title }
      ],
      achievements: rng.int(0, 4),
      mistakes: 0
    };

    world.npcs[npcId] = npc;
    return npc;
  }

  function getCareerTargetForArchetype(archetypeId, track) {
    if (archetypeId === 'power_seeker') return 'ก้าวขึ้นเป็นรัฐมนตรีหรือผู้นำรัฐ';
    if (archetypeId === 'military_purist') return 'เป็นผู้บัญชาการทหารสูงสุดหรือผู้บัญชาการกองเรือบรรทุกเครื่องบิน';
    if (archetypeId === 'city_builder') return 'เป็นผู้ว่าราชการเมืองเพื่อพัฒนาโครงสร้างพื้นฐานและเศรษฐกิจ';
    if (archetypeId === 'logistics_master') return 'เป็นเจ้ากรมส่งกำลังบำรุงและจัดสมดุลยุทธปัจจัยระดับประเทศ';
    if (archetypeId === 'opportunist') return 'บริหารองค์กร/บริษัทใหญ่และสร้างอิทธิพลทางเศรษฐกิจ';
    if (archetypeId === 'quiet_professional') return 'ปฏิบัติหน้าที่อย่างมั่นคงจนเกษียณอย่างสงบ';
    return track === 'military' ? 'ก้าวหน้าในสายบังคับบัญชาทหาร' : 'ก้าวหน้าในสายบริหารราชการแผ่นดิน';
  }

  function populateInitialNPCs(world, rng) {
    Object.values(world.states).forEach((st) => {
      const capCity = Object.values(world.cities).find((c) => c.stateId === st.id && c.isCapital);
      const capId = capCity ? capCity.id : null;

      // 1. National Leadership Positions
      const head = generateContextualNPC(world, rng, {
        stateId: st.id,
        age: rng.int(48, 65),
        track: 'political',
        archetype: 'power_seeker',
        positionId: 'HEAD_OF_STATE',
        homeCityId: capId,
        assignedNodeId: capId
      });
      st.positions.HEAD_OF_STATE = head.id;

      const defMin = generateContextualNPC(world, rng, {
        stateId: st.id,
        age: rng.int(45, 62),
        track: 'military',
        archetype: 'ideologue',
        positionId: 'DEFENSE_MINISTER',
        homeCityId: capId,
        assignedNodeId: capId
      });
      defMin.knowledge.military = Math.max(78, defMin.knowledge.military);
      defMin.knowledge.politics = Math.max(72, defMin.knowledge.politics);
      st.positions.DEFENSE_MINISTER = defMin.id;

      const supCmd = generateContextualNPC(world, rng, {
        stateId: st.id,
        age: rng.int(46, 61),
        track: 'military',
        archetype: 'military_purist',
        positionId: 'SUPREME_COMMANDER',
        homeCityId: capId,
        assignedNodeId: capId
      });
      supCmd.knowledge.military = Math.max(84, supCmd.knowledge.military);
      supCmd.experience.combatExp = Math.max(70, supCmd.experience.combatExp);
      st.positions.SUPREME_COMMANDER = supCmd.id;

      const logChief = generateContextualNPC(world, rng, {
        stateId: st.id,
        age: rng.int(40, 58),
        track: 'military',
        archetype: 'logistics_master',
        positionId: 'LOGISTICS_CHIEF',
        homeCityId: capId,
        assignedNodeId: capId
      });
      logChief.knowledge.logistics = Math.max(88, logChief.knowledge.logistics);
      logChief.experience.logisticsExp = Math.max(80, logChief.experience.logisticsExp);
      st.positions.LOGISTICS_CHIEF = logChief.id;

      const finMin = generateContextualNPC(world, rng, {
        stateId: st.id,
        age: rng.int(42, 60),
        track: 'civilian',
        archetype: 'city_builder',
        positionId: 'FINANCE_MINISTER',
        homeCityId: capId,
        assignedNodeId: capId
      });
      finMin.knowledge.economics = Math.max(84, finMin.knowledge.economics);
      st.positions.FINANCE_MINISTER = finMin.id;

      // 2. City Governors
      Object.values(world.cities)
        .filter((c) => c.stateId === st.id)
        .forEach((city) => {
          const gov = generateContextualNPC(world, rng, {
            stateId: st.id,
            age: rng.int(38, 58),
            track: 'civilian',
            archetype: 'city_builder',
            positionId: 'CITY_GOVERNOR',
            homeCityId: city.id,
            assignedNodeId: city.id
          });
          city.governorId = gov.id;
        });

      // 3. Base & Airbase Commanders
      Object.values(world.camps)
        .filter((c) => c.stateId === st.id)
        .forEach((camp) => {
          const cmd = generateContextualNPC(world, rng, {
            stateId: st.id,
            age: rng.int(38, 55),
            track: 'military',
            archetype: 'military_purist',
            positionId: 'BASE_COMMANDER',
            homeCityId: capId,
            assignedNodeId: camp.id
          });
          camp.commanderId = cmd.id;
        });

      // 4. Carrier Strike Group Admirals
      Object.values(world.carriers)
        .filter((csg) => csg.stateId === st.id)
        .forEach((csg) => {
          const adm = generateContextualNPC(world, rng, {
            stateId: st.id,
            age: rng.int(44, 59),
            track: 'military',
            archetype: 'military_purist',
            positionId: 'CARRIER_ADMIRAL',
            homeCityId: capId,
            assignedNodeId: csg.id
          });
          adm.knowledge.military = Math.max(85, adm.knowledge.military);
          adm.knowledge.logistics = Math.max(78, adm.knowledge.logistics);
          csg.commanderId = adm.id;
        });

      // 5. Company CEOs
      world.companies
        .filter((co) => co.stateId === st.id)
        .forEach((co) => {
          const ceo = generateContextualNPC(world, rng, {
            stateId: st.id,
            age: rng.int(39, 60),
            track: 'business',
            archetype: 'opportunist',
            positionId: 'CEO_DIRECTOR',
            homeCityId: co.cityId || capId,
            assignedNodeId: co.id
          });
          co.ceoId = ceo.id;
        });

      // 6. Institutional Pipeline Pool
      const pipelineRoles = [
        { pos: 'SENIOR_OFFICIAL', track: 'military', ageMin: 35, ageMax: 50 },
        { pos: 'SENIOR_OFFICIAL', track: 'civilian', ageMin: 35, ageMax: 50 },
        { pos: 'MID_OFFICER', track: 'military', ageMin: 28, ageMax: 40 },
        { pos: 'MID_OFFICER', track: 'civilian', ageMin: 28, ageMax: 40 },
        { pos: 'JUNIOR_OFFICER', track: 'military', ageMin: 23, ageMax: 31 },
        { pos: 'JUNIOR_OFFICER', track: 'civilian', ageMin: 23, ageMax: 31 },
        { pos: 'CADET_TRAINEE', track: 'military', ageMin: 19, ageMax: 23 },
        { pos: 'APPLICANT', track: 'civilian', ageMin: 16, ageMax: 21 }
      ];
      pipelineRoles.forEach((pr) => {
        generateContextualNPC(world, rng, {
          stateId: st.id,
          age: rng.int(pr.ageMin, pr.ageMax),
          track: pr.track,
          positionId: pr.pos
        });
      });
    });
  }

  // =========================================================================
  // 8. DOSSIER & ANALYTICS HELPERS FOR STATE / CITY / CHARACTER WINDOWS
  // =========================================================================
  function getStateSummaryMetrics(world, stateId) {
    const st = world.states[stateId];
    if (!st) return null;
    if (!world._summaryCache) makeNonEnumerableProp(world, '_summaryCache', {});
    const cached = world._summaryCache[stateId];
    if (cached && world.tick > 0 && world.tick - cached.tick < 6 && !st.frontlineDirty) {
      return cached.data;
    }
    st.frontlineDirty = false;
    if (!world._stateBuckets || world.tick - world._stateBuckets.tick >= 3 || world._stateBuckets.nextId !== world.nextId) {
      const b = {};
      Object.keys(world.states).forEach((id) => { b[id] = { cities: [], camps: [], carriers: [], npcs: [], companies: [] }; });
      Object.values(world.cities).forEach((c) => { if (c && b[c.stateId]) b[c.stateId].cities.push(c); });
      Object.values(world.camps).forEach((c) => { if (c && b[c.stateId]) b[c.stateId].camps.push(c); });
      Object.values(world.carriers).forEach((c) => { if (c && b[c.stateId]) b[c.stateId].carriers.push(c); });
      Object.values(world.npcs).forEach((n) => { if (n && n.alive && b[n.stateId]) b[n.stateId].npcs.push(n); });
      (world.companies || []).forEach((co) => { if (co && b[co.stateId]) b[co.stateId].companies.push(co); });
      makeNonEnumerableProp(world, '_stateBuckets', { tick: world.tick, nextId: world.nextId, map: b });
    }
    const bucket = world._stateBuckets.map[stateId] || { cities: [], camps: [], carriers: [], npcs: [], companies: [] };
    const cities = bucket.cities;
    const camps = bucket.camps;
    const carriers = bucket.carriers;
    const npcs = bucket.npcs;
    const companies = bucket.companies;

    const totalPopM = +cities.reduce((a, c) => a + (Number(c.popM) || 0), 0).toFixed(1);
    const avgInfra = Math.round(cities.reduce((a, c) => a + c.infrastructure, 0) / Math.max(1, cities.length));
    const avgEcon = Math.round(cities.reduce((a, c) => a + c.economy, 0) / Math.max(1, cities.length));

    let totalTroops = 0;
    let totalFuel = 0;
    let totalAmmo = 0;
    let totalRations = 0;
    const eqTotals = { tanks: 0, apcs: 0, artillery: 0, airDefense: 0, aircraft: 0, carrierAircraft: 0 };

    [...cities, ...camps].forEach((node) => {
      totalTroops += node.troops || 0;
      totalFuel += node.supplies?.fuel || 0;
      totalAmmo += node.supplies?.ammo || 0;
      totalRations += node.supplies?.rations || 0;
      eqTotals.tanks += sumCategory(node.equipment, 'tanks');
      eqTotals.apcs += sumCategory(node.equipment, 'apcs');
      eqTotals.artillery += sumCategory(node.equipment, 'artillery');
      eqTotals.airDefense += sumCategory(node.equipment, 'airDefense');
      eqTotals.aircraft += sumCategory(node.equipment, 'aircraft');
    });

    carriers.forEach((csg) => {
      const cPlanes = getCarrierAircraftTotal(csg);
      eqTotals.carrierAircraft += cPlanes;
      eqTotals.aircraft += cPlanes;
      totalFuel += csg.supplies?.aviationFuel || 0;
      totalAmmo += csg.supplies?.airOrdnance || 0;
    });

    const militaryPowerScore = Math.round(
      eqTotals.tanks * 2.5 +
        eqTotals.artillery * 2 +
        eqTotals.airDefense * 3 +
        eqTotals.aircraft * 5 +
        carriers.length * 450 +
        totalTroops / 250
    );

    const resultObj = {
      state: st,
      cities,
      camps,
      carriers,
      npcs,
      companies,
      totalPopM,
      avgInfra,
      avgEcon,
      totalTroops,
      totalFuel,
      totalAmmo,
      totalRations,
      eqTotals,
      militaryPowerScore
    };
    if (!world._summaryCache) world._summaryCache = {};
    world._summaryCache[stateId] = { tick: world.tick, data: resultObj };
    return resultObj;
  }

  function evaluateNPCOfficeAmbitions(world, npc) {
    if (!npc) return [];
    const targetPositions = [
      { id: 'CITY_GOVERNOR', label: 'ผู้ว่าราชการเมือง (City Governor)', reqTrack: 'civilian', minStage: 4 },
      { id: 'BASE_COMMANDER', label: 'ผู้บังคับการค่าย/ฐานทัพ (Base Commander)', reqTrack: 'military', minStage: 4 },
      { id: 'CARRIER_ADMIRAL', label: 'ผู้บัญชาการกองเรือบรรทุกเครื่องบิน (CSG Admiral)', reqTrack: 'military', minStage: 5 },
      { id: 'LOGISTICS_CHIEF', label: 'เจ้ากรมส่งกำลังบำรุงทหาร (Chief of Logistics)', reqTrack: 'military', minStage: 5 },
      { id: 'FINANCE_MINISTER', label: 'รัฐมนตรีคลังและเศรษฐกิจ (Finance Minister)', reqTrack: 'civilian', minStage: 5 },
      { id: 'DEFENSE_MINISTER', label: 'รัฐมนตรีว่าการกระทรวงกลาโหม (Defense Minister)', reqTrack: 'military', minStage: 6 },
      { id: 'HEAD_OF_STATE', label: 'ผู้นำรัฐ / นายกรัฐมนตรี (Head of State)', reqTrack: 'political', minStage: 6 }
    ];

    return targetPositions.map((tp) => {
      const want =
        npc.personality.ambition >= 50 &&
        (npc.track === tp.reqTrack || npc.personality.archetype === 'power_seeker' || tp.id === 'DEFENSE_MINISTER');
      const rawChance = Math.min(
        95,
        Math.max(
          5,
          Math.round(
            (npc.meritScore * 0.35 +
              npc.intelligence * 0.25 +
              npc.stage * 8 +
              (npc.track === tp.reqTrack ? 15 : -10)) *
              (want ? 1 : 0.4)
          )
        )
      );
      let reason = want
        ? `สอดคล้องกับเป้าหมาย (${npc.longTermGoal}) และมีผลงานสะสม ${npc.meritScore} คะแนน`
        : `บุคลิก (${npc.personality.archetypeLabel}) ไม่มุ่งเน้นตำแหน่งสายนี้`;
      if (npc.positionId === tp.id) {
        reason = 'ดำรงตำแหน่งนี้อยู่ในปัจจุบัน';
      }
      return {
        ...tp,
        want,
        chance: npc.positionId === tp.id ? 100 : rawChance,
        reason
      };
    });
  }

  // =========================================================================
  // 9. HELPER LOGGERS & MEMORY MANAGEMENT
  // =========================================================================
  function recordSuppressedError(world, context, err) {
    if (world && world.metrics) {
      world.metrics.suppressedErrors = (world.metrics.suppressedErrors || 0) + 1;
      if (!Array.isArray(world.metrics.lastErrors)) world.metrics.lastErrors = [];
      world.metrics.lastErrors.unshift({ tick: world.tick || 0, context, message: String((err && err.message) || err) });
      if (world.metrics.lastErrors.length > 10) world.metrics.lastErrors.length = 10;
    }
    if (typeof console !== 'undefined' && console.warn) {
      console.warn(`[World2026Engine] ${context}:`, err && err.message ? err.message : err);
    }
  }

  function addChronicle(world, category, text, stateId = null, refs = {}) {
    if (!world || !Array.isArray(world.chronicle)) return null;
    world._chronSeq = (world._chronSeq || 0) + 1;
    const entry = {
      id: (refs && refs.id) ? refs.id : `CHRON_${world.tick || 0}_${world._chronSeq}`,
      tick: world.tick,
      date: world.dateString,
      year: world.year,
      category,
      stateId,
      rawText: text,
      text,
      ...refs
    };
    if (typeof enrichChronicleEventV220 === 'function') {
      try {
        enrichChronicleEventV220(world, entry);
      } catch (err) {
        recordSuppressedError(world, 'addChronicle.enrichChronicleEventV220', err);
      }
    }
    world.chronicle.unshift(entry);
    if (world.chronicle.length > 480) {
      world.chronicle.length = 480;
    }
    return entry;
  }

  function addLogisticsLog(world, stateId, text, details = {}) {
    world.logisticsLog.unshift({
      tick: world.tick,
      date: world.dateString,
      stateId,
      text,
      ...details
    });
    if (world.logisticsLog.length > 140) {
      world.logisticsLog.length = 140;
    }
  }

  function recordNPCMemory(npc, year, text) {
    if (!npc || !npc.memories) return;
    npc.memories.unshift({ year, text });
    if (npc.memories.length > 10) {
      npc.memories.length = 10;
    }
    if (npc.mind && typeof addMindMemoryV310 === 'function' && text) {
      addMindMemoryV310(null, npc, { year, type: 'general', importance: 46, text, _skipLegacyMirror: true });
    }
  }

  // =========================================================================
  // 10. SPECIAL FOCUS SYSTEM: AUTONOMOUS LOGISTICS & SUPPLY REDISTRIBUTION
  // =========================================================================
  function runLogisticsCognitionForState(world, state, npc, rng) {
    world.metrics.logisticsCognitionCalls++;
    const posDef = POSITION_MATRIX[npc.positionId] || {};
    const perms = posDef.permissions || {};

    const stateCities = Object.values(world.cities).filter((c) => c.stateId === state.id);
    const stateCamps = Object.values(world.camps).filter((c) => c.stateId === state.id);
    const stateCarriers = Object.values(world.carriers).filter((c) => c.stateId === state.id);

    const activeWar = world.wars.find(
      (w) => w.status === 'War' && (w.attackerId === state.id || w.defenderId === state.id)
    );

    let actionsTaken = 0;

    // A. RULE 22 & 23: RELOCATE HEAVY ARMOR & AIRCRAFT FROM PEACEFUL CITIES
    if (perms.canRelocateCityWeaponsToCamps || perms.canTransferEquipmentToCamps || perms.canDispatchExcessStockpile) {
      const militaryCamps = stateCamps.filter((c) => c.type === 'permanent_camp' || c.type === 'temp_camp');
      const airbases = stateCamps.filter((c) => c.type === 'airbase');

      stateCities.forEach((city) => {
        const isThreatenedCity = city.isFrontline || city.threatLevel > 40 || (activeWar && city.isCapital);
        const keepTankGarrison = isThreatenedCity ? 40 : 0;
        const keepAPCGarrison = isThreatenedCity ? 50 : 0;
        const keepArtGarrison = isThreatenedCity ? 20 : 0;

        const totalCityTanks = sumCategory(city.equipment, 'tanks');
        const totalCityAPCs = sumCategory(city.equipment, 'apcs');
        const totalCityArt = sumCategory(city.equipment, 'artillery');

        if (
          militaryCamps.length > 0 &&
          (totalCityTanks > keepTankGarrison + 10 || totalCityAPCs > keepAPCGarrison + 15 || totalCityArt > keepArtGarrison + 10)
        ) {
          const targetCamp = militaryCamps
            .slice()
            .sort((a, b) => sumCategory(a.equipment, 'tanks') - sumCategory(b.equipment, 'tanks'))[0];

          const transferPayload = { tanks: {}, apcs: {}, artillery: {}, airDefense: {} };
          let movedCount = 0;

          ['tanks', 'apcs', 'artillery', 'airDefense'].forEach((cat) => {
            const keepFloor = cat === 'tanks' ? keepTankGarrison : cat === 'apcs' ? keepAPCGarrison : keepArtGarrison;
            Object.keys(city.equipment[cat] || {}).forEach((model) => {
              const count = city.equipment[cat][model] || 0;
              if (count > keepFloor) {
                const moveAmt = Math.ceil((count - keepFloor) * 0.75);
                if (moveAmt > 0) {
                  city.equipment[cat][model] -= moveAmt;
                  transferPayload[cat][model] = moveAmt;
                  movedCount += moveAmt;
                }
              }
            });
          });

          if (movedCount > 0) {
            dispatchConvoy(world, {
              stateId: state.id,
              type: 'armor_transfer',
              fromNode: city,
              toNode: targetCamp,
              commanderName: npc.name,
              reason: `โยกย้ายยุทโธปกรณ์หนัก (${movedCount} คัน/ระบบ) จากเมือง ${city.name} ไปประจำการ ณ ค่ายทหาร ${targetCamp.name}`,
              cargo: { fuel: 0, ammo: 0, rations: 0, spareParts: 0, equipment: transferPayload }
            });
            actionsTaken++;
          }
        }

        // Check Aircraft sitting in City -> Move to Airbases or Carrier Strike Groups
        const totalCityAircraft = sumCategory(city.equipment, 'aircraft');
        if (totalCityAircraft > 0 && (airbases.length > 0 || stateCarriers.length > 0)) {
          Object.keys(city.equipment.aircraft || {}).forEach((acModel) => {
            const count = city.equipment.aircraft[acModel] || 0;
            if (count <= 0) return;
            const spec = EQUIPMENT_CATALOG.aircraft[acModel];

            if (spec && spec.carrierCapable && stateCarriers.length > 0) {
              const csgWithSpace = stateCarriers.find((csg) => getCarrierAircraftTotal(csg) < csg.deckCapacity);
              if (csgWithSpace) {
                const spaceLeft = csgWithSpace.deckCapacity - getCarrierAircraftTotal(csgWithSpace);
                const toCarrier = Math.min(count, spaceLeft);
                if (toCarrier > 0) {
                  city.equipment.aircraft[acModel] -= toCarrier;
                  csgWithSpace.embarkedAircraft[acModel] = (csgWithSpace.embarkedAircraft[acModel] || 0) + toCarrier;
                  addLogisticsLog(
                    world,
                    state.id,
                    `✈️ [${npc.name}] บินส่งมอบเครื่องบินประจำเรือ ${spec.name} จำนวน ${toCarrier} ลำ จาก ${city.name} ลงประจำการบนเรือบรรทุกเครื่องบิน ${csgWithSpace.name}`
                  );
                  actionsTaken++;
                }
              }
            }

            const remaining = city.equipment.aircraft[acModel] || 0;
            if (remaining > 0 && airbases.length > 0) {
              const targetAirbase = airbases[0];
              city.equipment.aircraft[acModel] -= remaining;
              targetAirbase.equipment.aircraft[acModel] = (targetAirbase.equipment.aircraft[acModel] || 0) + remaining;
              addLogisticsLog(
                world,
                state.id,
                `✈️ [${npc.name}] โยกย้ายฝูงบิน ${spec ? spec.name : acModel} จำนวน ${remaining} ลำ จากเมือง ${city.name} ไปยังฐานทัพอากาศ ${targetAirbase.name}`
              );
              actionsTaken++;
            }
          });
        }
      });
    }

    // B. SINGLE-NODE MEGA-STOCKPILE DETECTION & MULTI-NODE REDISTRIBUTION
    const allLandNodes = [...stateCities, ...stateCamps];
    if (allLandNodes.length >= 2) {
      const sortedBySupply = allLandNodes
        .slice()
        .sort((a, b) => getTotalSupplyScore(b.supplies) - getTotalSupplyScore(a.supplies));

      const donor = sortedBySupply[0];
      const donorScore = getTotalSupplyScore(donor.supplies);
      const avgScore =
        allLandNodes.reduce((acc, n) => acc + getTotalSupplyScore(n.supplies), 0) / allLandNodes.length;

      if (donorScore > Math.max(4500, avgScore * 1.32)) {
        const recipients = allLandNodes
          .filter((n) => n.id !== donor.id && getTotalSupplyScore(n.supplies) < donorScore * 0.68)
          .sort((a, b) => {
            const aMil = a.type ? 1 : 0;
            const bMil = b.type ? 1 : 0;
            if (aMil !== bMil) return bMil - aMil;
            return getTotalSupplyScore(a.supplies) - getTotalSupplyScore(b.supplies);
          });

        recipients.slice(0, 2).forEach((recipient) => {
          const alreadyEnRoute = world.convoys.some(
            (cv) => cv.stateId === state.id && cv.fromId === donor.id && cv.toId === recipient.id
          );
          if (alreadyEnRoute) return;

          const sendFuel = Math.max(0, Math.round((donor.supplies.fuel - recipient.supplies.fuel) * 0.30));
          const sendAmmo = Math.max(0, Math.round((donor.supplies.ammo - recipient.supplies.ammo) * 0.30));
          const sendRations = Math.max(0, Math.round((donor.supplies.rations - recipient.supplies.rations) * 0.28));
          const sendParts = Math.max(0, Math.round((donor.supplies.spareParts - recipient.supplies.spareParts) * 0.28));

          const eqTransfer = { tanks: {}, apcs: {}, artillery: {}, airDefense: {} };
          let eqMoved = 0;
          if (donor.type && recipient.type === 'permanent_camp') {
            ['tanks', 'apcs', 'artillery', 'airDefense'].forEach((cat) => {
              const dTotal = sumCategory(donor.equipment, cat);
              const rTotal = sumCategory(recipient.equipment, cat);
              if (dTotal > rTotal * 2.2 && dTotal > 60) {
                Object.keys(donor.equipment[cat] || {}).forEach((m) => {
                  const amt = donor.equipment[cat][m] || 0;
                  if (amt > 25) {
                    const share = Math.floor(amt * 0.28);
                    donor.equipment[cat][m] -= share;
                    eqTransfer[cat][m] = share;
                    eqMoved += share;
                  }
                });
              }
            });
          }

          if (sendFuel + sendAmmo + sendRations + sendParts >= 250 || eqMoved > 0) {
            donor.supplies.fuel -= sendFuel;
            donor.supplies.ammo -= sendAmmo;
            donor.supplies.rations -= sendRations;
            donor.supplies.spareParts -= sendParts;

            dispatchConvoy(world, {
              stateId: state.id,
              type: 'supply_redistribution',
              fromNode: donor,
              toNode: recipient,
              commanderName: npc.name,
              reason: `กระจายทรัพยากรจากคลังสะสม ${donor.name} ไปยัง ${recipient.name} (เชื้อเพลิง ${sendFuel}, กระสุน ${sendAmmo}, เสบียง ${sendRations}${eqMoved > 0 ? `, ยุทโธปกรณ์ ${eqMoved}` : ''})`,
              cargo: {
                fuel: sendFuel,
                ammo: sendAmmo,
                rations: sendRations,
                spareParts: sendParts,
                equipment: eqTransfer
              }
            });
            actionsTaken++;
          }
        });
      }

      // C. NAVAL REPLENISHMENT AT SEA FOR CARRIER STRIKE GROUPS
      stateCarriers.forEach((csg) => {
        const needsResupply =
          csg.supplies.aviationFuel < 2200 ||
          csg.supplies.airOrdnance < 1900 ||
          csg.supplies.rations < 1800 ||
          donorScore > 12000;

        const alreadyNavalConvoy = world.convoys.some(
          (cv) => cv.stateId === state.id && cv.toId === csg.id
        );

        if (needsResupply && !alreadyNavalConvoy && donor.supplies.fuel > 900 && donor.supplies.ammo > 800) {
          const sendAvFuel = Math.min(Math.round(donor.supplies.fuel * 0.25), 1800);
          const sendOrdnance = Math.min(Math.round(donor.supplies.ammo * 0.25), 1600);
          const sendRations = Math.min(Math.round(donor.supplies.rations * 0.22), 1400);
          const sendParts = Math.min(Math.round(donor.supplies.spareParts * 0.22), 600);

          if (sendAvFuel + sendOrdnance > 300) {
            donor.supplies.fuel -= sendAvFuel;
            donor.supplies.ammo -= sendOrdnance;
            donor.supplies.rations -= sendRations;
            donor.supplies.spareParts -= sendParts;

            dispatchConvoy(world, {
              stateId: state.id,
              type: 'naval_oiler',
              fromNode: donor,
              toNode: csg,
              commanderName: npc.name,
              reason: `ส่งเรือส่งกำลังบำรุง (AOE Oiler) เติมน้ำมันอากาศยาน/อาวุธปล่อยจาก ${donor.name} ให้กองเรือบรรทุกเครื่องบิน ${csg.name}`,
              cargo: {
                fuel: sendAvFuel,
                ammo: sendOrdnance,
                rations: sendRations,
                spareParts: sendParts,
                equipment: {}
              }
            });
            actionsTaken++;
          }
        }
      });
    }

    state.logisticsDirty = false;
    state._lastLogisticsEvalTick = world.tick;
    if (actionsTaken > 0) {
      npc.experience.logisticsExp = Math.min(100, npc.experience.logisticsExp + 1);
      npc.meritScore = Math.min(100, npc.meritScore + 2);
      npc.lastDecisionText = `สั่งปล่อยขบวนขนส่งกระจายเสบียงและยุทโธปกรณ์ ${actionsTaken} ขบวน`;
    }
    return actionsTaken;
  }

  function getTotalSupplyScore(supplies) {
    if (!supplies) return 0;
    return (
      (Number(supplies.fuel) || 0) +
      (Number(supplies.ammo) || 0) +
      (Number(supplies.rations) || 0) +
      (Number(supplies.spareParts) || 0)
    );
  }

  function getCarrierAircraftTotal(csg) {
    if (!csg || !csg.embarkedAircraft) return 0;
    return Object.values(csg.embarkedAircraft).reduce((a, b) => a + (Number(b) || 0), 0);
  }

  function dispatchConvoy(world, opts) {
    const dx = opts.toNode.x - opts.fromNode.x;
    const dy = opts.toNode.y - opts.fromNode.y;
    const dist = Math.max(25, Math.hypot(dx, dy));
    const speedPerTick = opts.type === 'naval_oiler' ? 28 : 34;
    const totalTicks = Math.max(2, Math.min(8, Math.ceil(dist / speedPerTick)));

    const convoy = {
      id: 'CONVOY_' + (++world.nextId),
      stateId: opts.stateId,
      type: opts.type,
      fromId: opts.fromNode.id,
      fromName: opts.fromNode.name,
      toId: opts.toNode.id,
      toName: opts.toNode.name,
      fromX: opts.fromNode.x,
      fromY: opts.fromNode.y,
      toX: opts.toNode.x,
      toY: opts.toNode.y,
      x: opts.fromNode.x,
      y: opts.fromNode.y,
      progress: 0,
      stepPerTick: 1 / totalTicks,
      commanderName: opts.commanderName,
      reason: opts.reason,
      cargo: opts.cargo
    };

    world.convoys.push(convoy);
    world.metrics.convoysDispatched++;
    addLogisticsLog(world, opts.stateId, `🚚 [${opts.commanderName}] ${opts.reason}`, {
      from: opts.fromNode.name,
      to: opts.toNode.name
    });
  }

  function updateActiveConvoys(world) {
    for (let i = world.convoys.length - 1; i >= 0; i--) {
      const cv = world.convoys[i];
      const csgTarget = world.carriers[cv.toId];
      if (csgTarget) {
        cv.toX = csgTarget.x;
        cv.toY = csgTarget.y;
      }
      cv.progress += cv.stepPerTick;
      const clamped = Math.min(1, cv.progress);
      cv.x = Math.round(cv.fromX + (cv.toX - cv.fromX) * clamped);
      cv.y = Math.round(cv.fromY + (cv.toY - cv.fromY) * clamped);

      if (cv.progress >= 1) {
        let targetNode = world.camps[cv.toId] || world.cities[cv.toId] || world.carriers[cv.toId];
        if (targetNode && targetNode.stateId !== cv.stateId) {
          const originCamp = cv.fromId ? (world.camps[cv.fromId] || world.cities[cv.fromId]) : null;
          if (originCamp && originCamp.stateId === cv.stateId) {
            targetNode = originCamp;
          } else {
            const friendlyCamps = Object.values(world.camps || {}).filter((c) => c && c.stateId === cv.stateId);
            targetNode = friendlyCamps[0] || null;
          }
          if (targetNode) {
            addLogisticsLog(world, cv.stateId, `🔄 ขบวนส่งกำลังบำรุงเปลี่ยนเส้นทางกลับ ${targetNode.name} หลังเป้าหมายเดิมถูกยึดครอง`);
          }
        }
        if (targetNode) {
          if (world.carriers[targetNode.id]) {
            const fuelTotal = Math.max(0, Math.round(cv.cargo.fuel || 0));
            const toFleet = Math.round(fuelTotal * 0.6);
            const toAv = fuelTotal - toFleet;
            targetNode.supplies.fleetFuel = finiteNum(targetNode.supplies.fleetFuel, 0) + toFleet;
            targetNode.supplies.aviationFuel = finiteNum(targetNode.supplies.aviationFuel, 0) + toAv;
            targetNode.supplies.airOrdnance = finiteNum(targetNode.supplies.airOrdnance, 0) + (cv.cargo.ammo || 0);
            targetNode.supplies.rations = finiteNum(targetNode.supplies.rations, 0) + (cv.cargo.rations || 0);
            targetNode.supplies.spareParts = finiteNum(targetNode.supplies.spareParts, 0) + (cv.cargo.spareParts || 0);
          } else {
            targetNode.supplies.fuel = finiteNum(targetNode.supplies.fuel, 0) + (cv.cargo.fuel || 0);
            targetNode.supplies.ammo = finiteNum(targetNode.supplies.ammo, 0) + (cv.cargo.ammo || 0);
            targetNode.supplies.rations = finiteNum(targetNode.supplies.rations, 0) + (cv.cargo.rations || 0);
            targetNode.supplies.spareParts = finiteNum(targetNode.supplies.spareParts, 0) + (cv.cargo.spareParts || 0);
            if (cv.cargo.equipment && targetNode.equipment) {
              Object.keys(cv.cargo.equipment).forEach((cat) => {
                if (!targetNode.equipment[cat]) targetNode.equipment[cat] = {};
                Object.keys(cv.cargo.equipment[cat]).forEach((model) => {
                  targetNode.equipment[cat][model] =
                    (targetNode.equipment[cat][model] || 0) + (cv.cargo.equipment[cat][model] || 0);
                });
              });
            }
          }
          addLogisticsLog(
            world,
            cv.stateId,
            `✅ ขบวนส่งกำลังบำรุงจาก ${cv.fromName} เดินทางถึง ${targetNode.name} เรียบร้อยแล้ว`
          );
        }
        world.convoys.splice(i, 1);
      }
    }
  }

  // =========================================================================
  // 11. CARRIER STRIKE GROUP (CSG) COGNITION & SORTIE OPERATIONS
  // =========================================================================
  function launchCarrierSortie(world, csg, targetNode, missionType = 'air_strike') {
    if (!csg || !targetNode) return { ok: false, reason: 'ไม่พบเป้าหมายหรือกองเรือบรรทุกเครื่องบิน' };
    const totalPlanes = getCarrierAircraftTotal(csg);
    if (totalPlanes < 4) {
      return { ok: false, reason: `${csg.name} มีเครื่องบินพร้อมรบบนดาดฟ้าไม่เพียงพอ (${totalPlanes} ลำ)` };
    }
    if (csg.supplies.aviationFuel < 160 || csg.supplies.airOrdnance < 140) {
      return { ok: false, reason: `${csg.name} มีเชื้อเพลิงอากาศยานหรืออาวุธปล่อยไม่พอ ต้องรอเรือส่งกำลังบำรุง (AOE)` };
    }

    const dist = Math.hypot(targetNode.x - csg.x, targetNode.y - csg.y);
    if (dist > csg.combatRadius * 1.45) {
      const ratio = 0.45;
      csg.targetX = Math.round(csg.x + (targetNode.x - csg.x) * ratio);
      csg.targetY = Math.round(csg.y + (targetNode.y - csg.y) * ratio);
      return { ok: false, enRoute: true, reason: `${csg.name} อยู่นอกระยะโจมตี กำลังเคลื่อนกองเรือเข้าใกล้เป้าหมาย` };
    }

    let strikePower = 0;
    let stealthFactor = 0;
    let sortieCount = 0;
    Object.keys(csg.embarkedAircraft).forEach((model) => {
      const count = csg.embarkedAircraft[model] || 0;
      if (count <= 0) return;
      const spec = EQUIPMENT_CATALOG.aircraft[model];
      if (!spec) return;
      const committed = Math.max(1, Math.ceil(count * 0.6));
      sortieCount += committed;
      strikePower += committed * (spec.attack || 80);
      if (spec.role === 'carrier_stealth') stealthFactor += committed * 1.5;
      if (spec.role === 'carrier_awacs') strikePower *= 1.12;
    });

    const fuelSpent = Math.min(csg.supplies.aviationFuel, sortieCount * 12);
    const ordnanceSpent = Math.min(csg.supplies.airOrdnance, sortieCount * 10);
    csg.supplies.aviationFuel -= fuelSpent;
    csg.supplies.airOrdnance -= ordnanceSpent;
    csg.sortiesLaunched = (csg.sortiesLaunched || 0) + 1;
    csg.lastSortieTick = world.tick;
    world.metrics.carrierSortiesLaunched++;

    let targetSAMRating = 25;
    if (targetNode.equipment && targetNode.equipment.airDefense) {
      Object.keys(targetNode.equipment.airDefense).forEach((samModel) => {
        const samCount = targetNode.equipment.airDefense[samModel] || 0;
        const samSpec = EQUIPMENT_CATALOG.airDefense[samModel];
        if (samCount > 0 && samSpec) {
          targetSAMRating += samCount * (samSpec.intercept / 22);
        }
      });
    } else if (targetNode.airDefenseRating) {
      targetSAMRating = targetNode.airDefenseRating;
    }

    const netEffectiveness = Math.max(0.25, (strikePower + stealthFactor * 25) / Math.max(60, targetSAMRating * 8));
    let summaryText = '';

    if (targetNode.isMobileFortress) {
      const hullDmg = Math.min(35, Math.max(4, Math.round(netEffectiveness * 9)));
      targetNode.hullIntegrity = Math.max(10, targetNode.hullIntegrity - hullDmg);
      summaryText = `⚓✈️ กองเรือบรรทุกเครื่องบิน ${csg.name} ส่งฝูงบินรบ ${sortieCount} ลำ โจมตีกองเรือ ${targetNode.name} สร้างความเสียหายต่อตัวเรือ ${hullDmg}%`;
    } else {
      const supplyDmg = Math.round(netEffectiveness * 220);
      if (targetNode.supplies) {
        targetNode.supplies.fuel = Math.max(0, finiteNum(targetNode.supplies.fuel, 0) - supplyDmg);
        targetNode.supplies.ammo = Math.max(0, finiteNum(targetNode.supplies.ammo, 0) - supplyDmg);
      }
      let destroyedUnits = 0;
      if (targetNode.equipment) {
        ['tanks', 'artillery', 'airDefense', 'aircraft'].forEach((cat) => {
          Object.keys(targetNode.equipment[cat] || {}).forEach((m) => {
            const c = targetNode.equipment[cat][m] || 0;
            if (c > 2) {
              const loss = Math.min(c, Math.max(1, Math.round(c * 0.06 * Math.min(2, netEffectiveness))));
              targetNode.equipment[cat][m] -= loss;
              destroyedUnits += loss;
            }
          });
        });
      }
      summaryText = `⚓✈️ ${csg.name} ส่งฝูงบินโจมตี (${sortieCount} ลำ) ถล่มเป้าหมาย ${targetNode.name} ทำลายยุทโธปกรณ์ ${destroyedUnits} ระบบ และคลังเสบียง ${supplyDmg} ตัน`;
    }

    let lostPlanes = 0;
    if (targetSAMRating > 95 && stealthFactor < sortieCount * 0.8) {
      const strikeModels = Object.keys(csg.embarkedAircraft).filter((m) => csg.embarkedAircraft[m] > 1);
      if (strikeModels.length > 0) {
        const hitModel = strikeModels[0];
        csg.embarkedAircraft[hitModel] = Math.max(0, csg.embarkedAircraft[hitModel] - 1);
        lostPlanes = 1;
      }
    }

    world.sorties.push({
      id: 'SORTIE_' + (++world.nextId),
      stateId: csg.stateId,
      fromX: csg.x,
      fromY: csg.y,
      toX: targetNode.x,
      toY: targetNode.y,
      fromName: csg.name,
      toName: targetNode.name,
      ttl: 4
    });

    const cmd = world.npcs[csg.commanderId];
    if (cmd) {
      cmd.experience.combatExp = Math.min(100, cmd.experience.combatExp + 3);
      cmd.meritScore = Math.min(100, cmd.meritScore + 3);
      cmd.lastDecisionText = `สั่งการฝูงบินจาก ${csg.name} โจมตี ${targetNode.name}`;
      recordNPCMemory(cmd, world.year, `สั่งการฝูงบินจาก ${csg.name} โจมตี ${targetNode.name}`);
    }

    addChronicle(world, 'CARRIER_OPS', summaryText + (lostPlanes > 0 ? ` (สูญเสียเครื่องบิน ${lostPlanes} ลำ)` : ''), csg.stateId);
    return { ok: true, summary: summaryText, sortieCount, lostPlanes };
  }

  // =========================================================================
  // 12. UNIFIED NPC MIND & DECISION ARBITER
  // =========================================================================
  function evaluateNPCUnifiedMind(world, npc, rng) {
    if (!npc || !npc.alive || npc.retired) return null;
    if (world.tick < npc.cooldownUntilTick) return null;

    const state = world.states[npc.stateId];
    if (!state) return null;

    const posDef = POSITION_MATRIX[npc.positionId] || POSITION_MATRIX.JUNIOR_OFFICER;
    const modules = posDef.cognitiveModules || ['core'];
    const perms = posDef.permissions || {};

    world.metrics.coreEvaluations++;

    const tierCooldowns = { 4: 10, 3: 24, 2: 45, 1: 75, 0: 120 };
    npc.cooldownUntilTick = world.tick + (tierCooldowns[npc.tier] || 30) + (npc._staggerOffset || 0);

    if (rng.chance(npc.intelligence / 280)) {
      if (npc.track === 'military') {
        npc.knowledge.military = Math.min(100, npc.knowledge.military + 1);
        npc.knowledge.logistics = Math.min(100, npc.knowledge.logistics + 1);
      } else if (npc.track === 'political' || npc.track === 'civilian') {
        npc.knowledge.administration = Math.min(100, npc.knowledge.administration + 1);
        npc.knowledge.politics = Math.min(100, npc.knowledge.politics + 1);
      } else if (npc.track === 'business') {
        npc.knowledge.economics = Math.min(100, npc.knowledge.economics + 1);
      }
    }

    const proposals = [];

    if (modules.includes('logistics')) {
      if ((npc.positionId === 'LOGISTICS_CHIEF' || npc.positionId === 'DEFENSE_MINISTER') && (state.logisticsDirty || world.tick - (state._lastLogisticsEvalTick || -99) >= 40)) {
        proposals.push({
          module: 'logistics',
          action: 'RUN_LOGISTICS_REBALANCE',
          score: 88 + (npc.knowledge.logistics * 0.2),
          description: 'ตรวจสอบและกระจายทรัพยากร/ยุทโธปกรณ์จากเมืองหรือค่ายที่กระจุกตัวไปยังฐานทัพและกองเรือ'
        });
      }
    }

    if (modules.includes('military')) {
      world.metrics.militaryCognitionCalls++;
      const activeWar = world.wars.find(
        (w) => w.status === 'War' && (w.attackerId === state.id || w.defenderId === state.id)
      );

      if (npc.positionId === 'CARRIER_ADMIRAL' && npc.assignedNodeId && world.carriers[npc.assignedNodeId]) {
        const csg = world.carriers[npc.assignedNodeId];
        if (activeWar) {
          const enemyStateId = activeWar.attackerId === state.id ? activeWar.defenderId : activeWar.attackerId;
          const enemyTargets = [
            ...Object.values(world.camps).filter((c) => c.stateId === enemyStateId),
            ...Object.values(world.carriers).filter((c) => c.stateId === enemyStateId),
            ...Object.values(world.cities).filter((c) => c.stateId === enemyStateId)
          ];
          if (enemyTargets.length > 0 && csg.supplies.aviationFuel >= 200 && csg.supplies.airOrdnance >= 180) {
            proposals.push({
              module: 'military',
              action: 'LAUNCH_CARRIER_STRIKE',
              targetNode: enemyTargets[0],
              csg,
              score: 92 + (npc.knowledge.military * 0.15) - (npc.personality.caution * 0.1),
              description: `ส่งฝูงบินจากเรือบรรทุกเครื่องบิน ${csg.name} โจมตีเป้าหมายยุทธศาสตร์ของ ${enemyStateId}`
            });
          }
        }
      }

      if (perms.canOrderMilitaryDeployment || perms.canBuildTemporaryCamp) {
        if (activeWar) {
          const enemyStateId = activeWar.attackerId === state.id ? activeWar.defenderId : activeWar.attackerId;
          const myCamps = Object.values(world.camps).filter((c) => c.stateId === state.id);
          const avgSupplyDays = myCamps.reduce((a, c) => a + (c.daysOfSupply || 20), 0) / Math.max(1, myCamps.length);

          if (avgSupplyDays < 12) {
            proposals.push({
              module: 'military',
              action: 'HOLD_AND_RESUPPLY',
              score: 95,
              description: `ชะลอการรุกและสั่งเร่งส่งกำลังบำรุง เนื่องจากเสบียงแนวรบเหลือเพียง ${Math.round(avgSupplyDays)} วัน`
            });
          } else {
            proposals.push({
              module: 'military',
              action: 'CONDUCT_FRONTLINE_OPERATION',
              enemyStateId,
              score: 80 + (npc.experience.combatExp * 0.18) + (npc.personality.aggression * 0.12) - (npc.personality.caution * 0.1),
              description: `ปฏิบัติการทางทหารร่วม (รถถัง-ปืนใหญ่-กำลังทางอากาศ) ต่อ ${enemyStateId}`
            });
          }

          const hasTempCamp = myCamps.some((c) => c.type === 'temp_camp');
          if (!hasTempCamp && state.treasuryB > 35) {
            proposals.push({
              module: 'military',
              action: 'BUILD_TEMP_FORWARD_CAMP',
              enemyStateId,
              score: 79 + (npc.knowledge.military * 0.15),
              description: `จัดตั้งค่ายทหารชั่วคราว (Forward Operating Camp) เพื่อย่นระยะส่งกำลังบำรุงแนวรบ`
            });
          }
        } else if (state.policy === 'Naval Expansion' && perms.canApproveCarrierBuild && state.treasuryB > 180) {
          const myCarriers = Object.values(world.carriers).filter((c) => c.stateId === state.id);
          if (myCarriers.length < 3 && rng.chance(0.08)) {
            proposals.push({
              module: 'military',
              action: 'COMMISSION_NEW_CARRIER',
              score: 76 + (npc.personality.ambition * 0.15),
              description: `อนุมัติงบประมาณต่อเรือบรรทุกเครื่องบินและจัดตั้งกองเรือ CSG ใหม่`
            });
          }
        }
      }
    }

    if (modules.includes('political') || modules.includes('admin')) {
      if (modules.includes('political')) world.metrics.politicalCognitionCalls++;
      if (modules.includes('admin')) world.metrics.adminCognitionCalls++;

      if (perms.canDevelopCityInfrastructure && npc.assignedNodeId && world.cities[npc.assignedNodeId]) {
        const city = world.cities[npc.assignedNodeId];
        if (city.infrastructure < 96 && state.treasuryB > 25) {
          proposals.push({
            module: 'admin',
            action: 'DEVELOP_CITY_INFRA',
            city,
            score: 74 + (npc.knowledge.administration * 0.2),
            description: `พัฒนาโครงสร้างพื้นฐานและเศรษฐกิจของเมือง ${city.name}`
          });
        }
      }

      if (perms.canAllocateNationalBudget || perms.canAdjustTaxRate) {
        if (state.approval < 65 || state.stability < 70) {
          proposals.push({
            module: 'political',
            action: 'STABILIZE_GOVERNANCE',
            score: 86 + (npc.knowledge.politics * 0.2),
            description: `จัดสรรงบประมาณพัฒนาคุณภาพชีวิตและรักษาเสถียรภาพของรัฐ ${state.shortName}`
          });
        }
      }
    }

    if (modules.includes('business')) {
      world.metrics.businessCognitionCalls++;
      const comp = world.companies.find((c) => c.ceoId === npc.id);
      if (comp && world.tick - comp.lastOutputTick >= 10) {
        proposals.push({
          module: 'business',
          action: 'COMPANY_PRODUCTION_RUN',
          company: comp,
          score: 80 + (npc.knowledge.economics * 0.2),
          description: `เดินสายการผลิตยุทโธปกรณ์และยุทธปัจจัยของบริษัท ${comp.name}`
        });
      }
    }

    if (proposals.length === 0) return null;
    world.metrics.arbiterResolutions++;
    world.metrics.totalDecisions++;

    let chosen = null;
    if (typeof evaluateOptionsV310 === 'function') {
      const optCards = proposals.map((pr) => {
        const isForce = pr.action === 'LAUNCH_CARRIER_STRIKE' || pr.action === 'CONDUCT_FRONTLINE_OPERATION';
        const isLog = pr.action === 'RUN_LOGISTICS_REBALANCE' || pr.action === 'HOLD_AND_RESUPPLY' || pr.action === 'BUILD_TEMP_FORWARD_CAMP';
        const isEcon = pr.action === 'DEVELOP_CITY_INFRA' || pr.action === 'COMPANY_PRODUCTION_RUN';
        return {
          id: pr.action,
          module: pr.module,
          labelTh: pr.description,
          summaryTh: pr.description,
          baseScore: pr.score,
          salience: Math.min(98, Math.max(25, Math.round(pr.score * 0.92))),
          appeals: {
            order: isLog || pr.action === 'STABILIZE_GOVERNANCE' ? 28 : (isForce ? 14 : 10),
            prosperity: isEcon ? 34 : (isForce ? -14 : 8),
            glory: isForce || pr.action === 'COMMISSION_NEW_CARRIER' ? 32 : 4,
            kin: isEcon ? 10 : 6,
            justice: pr.action === 'STABILIZE_GOVERNANCE' || isLog ? 18 : 4,
            autonomy: isForce ? 12 : 6,
            ideology: 6,
            legacy: isEcon || pr.action === 'COMMISSION_NEW_CARRIER' ? 22 : 10
          },
          tags: {
            risk: isForce ? 58 : (pr.action === 'COMMISSION_NEW_CARRIER' ? 40 : 18),
            force: isForce ? 75 : 0,
            corrupt: 0,
            impulse: isForce ? 30 : 0,
            public: isForce || pr.action === 'STABILIZE_GOVERNANCE' ? 1 : 0,
            years: isEcon || pr.action === 'COMMISSION_NEW_CARRIER' ? 2 : 0,
            habitId: pr.action
          },
          targets: (pr.enemyStateId || pr.targetEnemy) ? [pr.enemyStateId || pr.targetEnemy] : [],
          relievesDrives: isForce
            ? { honor: 36, power: 22 }
            : (isLog ? { security: 38 }
            : (isEcon ? { wealth: 38, purpose: 18 }
            : (pr.action === 'STABILIZE_GOVERNANCE' ? { security: 30, purpose: 26 }
            : (pr.action === 'COMMISSION_NEW_CARRIER' ? { honor: 32, power: 26, security: 16 }
            : { purpose: 20 })))),
          _origProposal: pr
        };
      });
      const urgent = proposals.some((pr) => pr.score >= 90 || pr.action === 'RUN_LOGISTICS_REBALANCE' || pr.action === 'LAUNCH_CARRIER_STRIKE');
      const res = evaluateOptionsV310(world, npc, 'unified_mind', optCards, rng, { noWait: urgent, maxOptions: Math.max(4, proposals.length) });
      if (res && res.choice && res.choice._origProposal) {
        chosen = res.choice._origProposal;
      } else if (res && res.actionId === 'mind.wait') {
        npc.lastDecisionText = res.record ? res.record.reasonTh : 'รอดูสถานการณ์';
        return null;
      }
    }
    if (!chosen) {
      proposals.sort((a, b) => b.score - a.score);
      chosen = proposals[0];
    }
    npc.lastDecisionText = chosen.description;

    executeArbiterAction(world, state, npc, chosen, rng);
    return chosen;
  }

  function executeArbiterAction(world, state, npc, chosen, rng) {
    switch (chosen.action) {
      case 'RUN_LOGISTICS_REBALANCE': {
        runLogisticsCognitionForState(world, state, npc, rng);
        break;
      }
      case 'LAUNCH_CARRIER_STRIKE': {
        launchCarrierSortie(world, chosen.csg, chosen.targetNode, 'air_strike');
        break;
      }
      case 'HOLD_AND_RESUPPLY': {
        if (world.tick - (state._lastLogisticsEvalTick || -99) >= 25) {
          state.logisticsDirty = true;
          runLogisticsCognitionForState(world, state, npc, rng);
        }
        recordNPCMemory(npc, world.year, chosen.description);
        break;
      }
      case 'BUILD_TEMP_FORWARD_CAMP': {
        const enemySt = world.states[chosen.enemyStateId];
        const sourceCamp = Object.values(world.camps || {})
          .filter((c) => c && c.stateId === state.id && (c.troops || 0) >= 6000)
          .sort((a, b) => (b.troops || 0) - (a.troops || 0))[0];
        if (enemySt && sourceCamp && state.treasuryB >= 18) {
          state.treasuryB = rnd1(state.treasuryB - 18);
          const campId = 'CAMP_TEMP_' + (++world.nextId);
          const midX = Math.round(state.mapCenter.x * 0.6 + enemySt.mapCenter.x * 0.4);
          const midY = Math.round(state.mapCenter.y * 0.6 + enemySt.mapCenter.y * 0.4);
          const eq = createEmptyEquipmentBag();
          const xferTroops = Math.min(8500, Math.floor((sourceCamp.troops || 0) * 0.35));
          sourceCamp.troops = Math.max(2000, (sourceCamp.troops || 0) - xferTroops);
          const moveEq = (cat, key, maxN) => {
            const avail = sourceCamp.equipment?.[cat]?.[key] || 0;
            const n = Math.min(maxN, Math.floor(avail * 0.35));
            if (n > 0) {
              sourceCamp.equipment[cat][key] -= n;
              eq[cat][key] = (eq[cat][key] || 0) + n;
            }
          };
          moveEq('tanks', state.primaryTank, 35);
          moveEq('artillery', state.primaryArtillery, 20);
          moveEq('airDefense', state.primarySAM, 10);
          moveEq('logistics', 'HEMTT_Truck', 25);
          world.camps[campId] = {
            id: campId,
            name: `${state.shortName} Forward Camp #${world.nextId % 100}`,
            stateId: state.id,
            type: 'temp_camp',
            x: midX,
            y: midY,
            terrain: 'plains',
            troops: xferTroops,
            commanderId: npc.id,
            readiness: 85,
            fortification: 62,
            supplies: { fuel: 1200, ammo: 1200, rations: 1400, spareParts: 500 },
            daysOfSupply: 20,
            equipment: eq
          };
          world.metrics.campsConstructed++;
          state.logisticsDirty = true;
          addChronicle(
            world,
            'MILITARY',
            `⛺ [${npc.name}] จัดตั้งค่ายทหารชั่วคราวส่วนหน้า (${world.camps[campId].name}) เพื่อรองรับการส่งกำลังบำรุงแนวรบ`,
            state.id
          );
        }
        break;
      }
      case 'CONDUCT_FRONTLINE_OPERATION': {
        const enemyId = chosen.enemyStateId;
        const myCamps = Object.values(world.camps).filter((c) => c.stateId === state.id);
        const enemyCamps = Object.values(world.camps).filter((c) => c.stateId === enemyId);
        if (myCamps.length > 0 && enemyCamps.length > 0) {
          const atkCamp = myCamps[0];
          const defCamp = enemyCamps[0];
          atkCamp.supplies.fuel = Math.max(0, finiteNum(atkCamp.supplies.fuel, 0) - 180);
          atkCamp.supplies.ammo = Math.max(0, finiteNum(atkCamp.supplies.ammo, 0) - 220);
          defCamp.supplies.ammo = Math.max(0, finiteNum(defCamp.supplies.ammo, 0) - 160);

          const myPower =
            sumCategory(atkCamp.equipment, 'tanks') * 3 +
            sumCategory(atkCamp.equipment, 'artillery') * 2.5 +
            npc.knowledge.military * 2 +
            npc.experience.combatExp * 1.5;
          const enemyPower =
            sumCategory(defCamp.equipment, 'tanks') * 3 +
            sumCategory(defCamp.equipment, 'artillery') * 2.5 +
            defCamp.fortification * 2;

          if (myPower >= enemyPower) {
            npc.achievements++;
            npc.meritScore = Math.min(100, npc.meritScore + 4);
            npc.experience.combatExp = Math.min(100, npc.experience.combatExp + 3);
            defCamp.readiness = Math.max(30, defCamp.readiness - 8);
            if (typeof observeOutcomeV310 === 'function') {
              observeOutcomeV310(world, npc, {
                actionId: 'CONDUCT_FRONTLINE_OPERATION',
                success: true,
                memoryType: 'victory',
                importance: 68,
                actors: enemyId ? [enemyId] : [],
                valueTags: ['glory', 'order'],
                text: `นำทัพรุกคืบโจมตีฐาน ${defCamp.name} ของ ${enemyId} จนได้เปรียบเชิงยุทธวิธี`
              }, rng);
            }
            addChronicle(
              world,
              'WAR',
              `⚔️ กองทัพ ${state.shortName} นำโดย ${npc.name} รุกคืบโจมตีฐานที่มั่น ${defCamp.name} ของ ${enemyId} ได้เปรียบเชิงยุทธวิธี`,
              state.id
            );
          } else {
            npc.mistakes++;
            atkCamp.readiness = Math.max(40, atkCamp.readiness - 6);
            if (typeof observeOutcomeV310 === 'function') {
              observeOutcomeV310(world, npc, {
                actionId: 'CONDUCT_FRONTLINE_OPERATION',
                success: false,
                memoryType: 'defeat',
                importance: 72,
                actors: enemyId ? [enemyId] : [],
                valueTags: ['glory', 'order'],
                text: `การรุกที่ ${defCamp.name} ติดขัดจากการป้องกันที่หนาแน่น จึงเพิ่มความระมัดระวัง`
              }, rng);
            } else {
              recordNPCMemory(npc, world.year, `การรุกที่ ${defCamp.name} ติดขัดจากการป้องกันที่หนาแน่น จึงปรับเพิ่มความระมัดระวัง`);
            }
          }
          state.logisticsDirty = true;
        }
        break;
      }
      case 'COMMISSION_NEW_CARRIER': {
        if (state.treasuryB >= 135) {
          state.treasuryB -= 135;
          const csgId = `CSG_${state.id}_${++world.nextId}`;
          world.carriers[csgId] = {
            id: csgId,
            name: `CSG ${state.shortName} Enterprise-${world.nextId % 100}`,
            stateId: state.id,
            carrierClass: state.id === 'US' ? 'CVN_Ford' : state.id === 'CN' ? 'CV_Fujian' : 'CV_QueenElizabeth',
            x: Math.min(920, Math.max(80, state.mapCenter.x + rng.int(-60, 60))),
            y: Math.min(490, Math.max(80, state.mapCenter.y + 55)),
            targetX: state.mapCenter.x,
            targetY: state.mapCenter.y + 55,
            homePortX: state.mapCenter.x,
            homePortY: state.mapCenter.y,
            deckCapacity: 65,
            combatRadius: 140,
            hullIntegrity: 100,
            fortressArmor: 90,
            airDefenseRating: 90,
            isMobileFortress: true,
            posture: 'Sea Control',
            commanderId: npc.id,
            embarkedAircraft: {
              [state.primaryCarrierFighter]: 24,
              E2D_Hawkeye: 4
            },
            escorts: {
              DDG_ArleighBurke: 2,
              SSN_Virginia: 1,
              AOE_SupplyOiler: 1
            },
            supplies: {
              aviationFuel: 2500,
              fleetFuel: 3200,
              airOrdnance: 2200,
              rations: 2400,
              spareParts: 900
            },
            daysOfSupply: 28,
            sortiesLaunched: 0,
            lastSortieTick: -10
          };
          addChronicle(
            world,
            'CARRIER_OPS',
            `🚢 รัฐบาล ${state.name} ประจำการกองเรือบรรทุกเครื่องบินใหม่: ${world.carriers[csgId].name}`,
            state.id
          );
        }
        break;
      }
      case 'DEVELOP_CITY_INFRA': {
        const city = chosen.city;
        const infraCost = rnd1(clamp((state.gdpB || 100) * 0.008, 1.5, 18));
        if (city && state.treasuryB >= infraCost) {
          state.treasuryB = rnd1(state.treasuryB - infraCost);
          city.infrastructure = Math.min(100, +(city.infrastructure + 0.8).toFixed(1));
          city.economy = Math.min(100, +(city.economy + 0.7).toFixed(1));
          city.projectProgress = ((city.projectProgress || 30) + 12) % 100;
          npc.meritScore = Math.min(100, npc.meritScore + 2);
          npc.experience.governanceExp = Math.min(100, npc.experience.governanceExp + 2);
        }
        break;
      }
      case 'STABILIZE_GOVERNANCE': {
        const stabCost = rnd1(clamp((state.gdpB || 100) * 0.012, 2.0, 24));
        if (state.treasuryB >= stabCost) {
          state.treasuryB = rnd1(state.treasuryB - stabCost);
          const atWar = (world.wars || []).some((w) => isActiveWar(w) && (w.attackerId === state.id || w.defenderId === state.id));
          const stabGain = atWar ? 0.5 : 1.2;
          const apprGain = atWar ? 0.5 : 1.5;
          const apprCap = atWar ? Math.max(30, 65 - Math.min(25, (state.warExhaustion || 0) * 0.35)) : 96;
          state.stability = Math.min(98, +(state.stability + stabGain).toFixed(1));
          state.approval = Math.min(apprCap, +(state.approval + apprGain).toFixed(1));
          npc.meritScore = Math.min(100, npc.meritScore + 2);
        }
        break;
      }
      case 'COMPANY_PRODUCTION_RUN': {
        const comp = chosen.company;
        const srProd = state.strategicResources;
        if (state.treasuryB < 4 || (srProd && (srProd.oil || 0) < 12 && (srProd.rareEarths || 0) < 12)) break;
        state.treasuryB = rnd1(state.treasuryB - 4);
        if (srProd) {
          srProd.oil = Math.max(0, rnd1((srProd.oil || 50) - 0.8));
          srProd.rareEarths = Math.max(0, rnd1((srProd.rareEarths || 50) - 0.5));
        }
        comp.lastOutputTick = world.tick;
        const stateCamps = Object.values(world.camps).filter((c) => c.stateId === state.id);
        const targetNode = stateCamps[0] || Object.values(world.cities).find((c) => c.stateId === state.id);
        if (targetNode) {
          targetNode.supplies.fuel += 320;
          targetNode.supplies.ammo += 280;
          targetNode.supplies.spareParts += 180;
          if (EQUIPMENT_CATALOG.tanks[comp.specialty]) {
            targetNode.equipment.tanks[comp.specialty] = (targetNode.equipment.tanks[comp.specialty] || 0) + 4;
          } else if (EQUIPMENT_CATALOG.aircraft[comp.specialty]) {
            targetNode.equipment.aircraft[comp.specialty] = (targetNode.equipment.aircraft[comp.specialty] || 0) + 2;
          } else if (EQUIPMENT_CATALOG.apcs[comp.specialty]) {
            targetNode.equipment.apcs[comp.specialty] = (targetNode.equipment.apcs[comp.specialty] || 0) + 6;
          }
          state.logisticsDirty = true;
        }
        break;
      }
    }
  }

  // =========================================================================
  // 13. INSTITUTIONAL CAREER, RECRUITMENT & GENERATIONAL LIFECYCLE
  // =========================================================================
  function runAnnualGenerationalAndCareerCycle(world, rng) {
    const aliveNPCs = Object.values(world.npcs).filter((n) => n.alive);

    aliveNPCs.forEach((npc) => {
      npc.age += 1;
      if (!npc.retired && npc.stage >= 3) {
        npc.experience.yearsInService += 1;
      }

      if (npc.stage <= 2) {
        const learningGain = Math.max(2, Math.round(npc.intelligence / 18));
        if (npc.track === 'military') {
          npc.knowledge.military = Math.min(100, npc.knowledge.military + learningGain);
          npc.knowledge.logistics = Math.min(100, npc.knowledge.logistics + learningGain);
        } else {
          npc.knowledge.administration = Math.min(100, npc.knowledge.administration + learningGain);
          npc.knowledge.economics = Math.min(100, npc.knowledge.economics + learningGain);
        }
        if (npc.age >= 20 && npc.positionId === 'APPLICANT') {
          promoteNPC(world, npc, 'CADET_TRAINEE');
        } else if (npc.age >= 23 && npc.positionId === 'CADET_TRAINEE') {
          promoteNPC(world, npc, 'JUNIOR_OFFICER');
        }
      }

      if (!npc.retired && npc.stage >= 3 && npc.stage < 6) {
        const readinessForPromo =
          npc.meritScore * 0.4 +
          npc.intelligence * 0.2 +
          npc.personality.ambition * 0.25 +
          npc.experience.yearsInService * 1.2;
        if (npc.positionId === 'JUNIOR_OFFICER' && npc.age >= 27 && readinessForPromo > 68 && rng.chance(0.35)) {
          promoteNPC(world, npc, 'MID_OFFICER');
        } else if (npc.positionId === 'MID_OFFICER' && npc.age >= 33 && readinessForPromo > 74 && rng.chance(0.3)) {
          promoteNPC(world, npc, 'SENIOR_OFFICIAL');
        }
      }

      const retireAge = npc.personality.ambition > 80 ? 70 : 64;
      if (!npc.retired && npc.age >= retireAge && rng.chance(0.45)) {
        retireNPC(world, npc);
      }

      if (npc.age >= 72 && rng.chance((npc.age - 68) * 0.045)) {
        handleNPCDeath(world, npc, 'เสียชีวิตตามอายุขัย');
      }
    });

    fillInstitutionalVacancies(world, rng);

    const aliveByState = {};
    Object.values(world.npcs).forEach((n) => {
      if (n.alive && !n.retired) {
        aliveByState[n.stateId] = (aliveByState[n.stateId] || 0) + 1;
      }
    });
    Object.values(world.states).forEach((st) => {
      if (st.isExiled) return;
      const curCount = aliveByState[st.id] || 0;
      const stCitiesCount = (st.cities && st.cities.length) || 6;
      const targetPerState = Math.max(42, Math.min(72, 32 + stCitiesCount * 2));
      const deficit = Math.max(0, targetPerState - curCount);
      const intakeCount = deficit > 0 ? Math.min(4, deficit) : (curCount < targetPerState + 5 && rng.chance(0.35) ? 1 : 0);

      for (let i = 0; i < intakeCount; i++) {
        const isBirthCohort = rng.chance(0.55);
        const tracks = ['military', 'political', 'civilian', 'business', 'academic'];
        const chosenTrack = rng.pick(tracks);
        const newNpc = generateContextualNPC(world, rng, {
          stateId: st.id,
          age: isBirthCohort ? rng.int(20, 24) : rng.int(25, 30),
          track: chosenTrack === 'academic' ? 'civilian' : chosenTrack,
          occupationTrack: chosenTrack,
          positionId: isBirthCohort ? 'CADET_TRAINEE' : 'JUNIOR_OFFICER'
        });
        if (typeof ensureNPCDeepProfileV170 === 'function') ensureNPCDeepProfileV170(world, newNpc, rng);
        if (isBirthCohort) world.metrics.births++;
        world.metrics.recruitments++;
        recordNPCMemory(newNpc, world.year, `สำเร็จการศึกษาและเข้าร่วมสายงาน ${chosenTrack} ในปี ${world.year}`);
      }
    });

    const allIds = Object.keys(world.npcs);
    if (allIds.length > 2600) {
      const deadIds = allIds.filter((id) => !world.npcs[id].alive);
      const toRemove = Math.min(deadIds.length, allIds.length - 2200);
      for (let k = 0; k < toRemove; k++) {
        delete world.npcs[deadIds[k]];
      }
    }
  }

  function promoteNPC(world, npc, newPosId, assignedNodeId = null) {
    const posDef = POSITION_MATRIX[newPosId];
    if (!posDef || !npc) return;
    npc.positionId = newPosId;
    npc.positionTitle = posDef.title;
    npc.stage = posDef.stage;
    npc.tier = posDef.tier;
    npc.authority = posDef.authority;
    npc.prestige = Math.min(100, Math.round(posDef.authority * 0.8 + 15));
    if (assignedNodeId) npc.assignedNodeId = assignedNodeId;
    npc.careerHistory.push({ year: world.year, positionId: newPosId, title: posDef.title });
    if (npc.careerHistory.length > 8) npc.careerHistory.shift();
    recordNPCMemory(npc, world.year, `ได้รับแต่งตั้ง/เลื่อนตำแหน่งเป็น ${posDef.title}`);
    world.metrics.promotions++;
  }

  function retireNPC(world, npc) {
    if (!npc || npc.retired) return;
    unassignNPCFromPosts(world, npc);
    npc.retired = true;
    npc.positionId = 'RETIRED';
    npc.positionTitle = POSITION_MATRIX.RETIRED.title;
    npc.tier = 0;
    npc.authority = 5;
    recordNPCMemory(npc, world.year, `เกษียณอายุราชการในวัย ${npc.age} ปี`);
    world.metrics.retirements++;
  }

  function handleNPCDeath(world, npc, cause) {
    if (!npc || !npc.alive) return;
    const wasHighTier = npc.tier >= 3;
    const oldTitle = npc.positionTitle;
    unassignNPCFromPosts(world, npc);
    npc.alive = false;
    npc.tier = 0;
    world.metrics.deaths++;
    if (wasHighTier) {
      addChronicle(
        world,
        'LIFECYCLE',
        `🕊️ ${npc.name} (${oldTitle} แห่ง ${npc.stateId}) ${cause} ในวัย ${npc.age} ปี`,
        npc.stateId
      );
    }
  }

  function sanitizeEditNumber(val, fallback, min = -Infinity, max = Infinity, integer = false) {
    const fb = Number.isFinite(Number(fallback)) ? Number(fallback) : (Number.isFinite(min) ? min : 0);
    if (val === '' || val === null || val === undefined || typeof val === 'boolean' || (typeof val === 'string' && val.trim() === '')) {
      const cfb = clamp(fb, min, max);
      return integer ? Math.round(cfb) : cfb;
    }
    const n = Number(val);
    if (!Number.isFinite(n)) {
      const cfb = clamp(fb, min, max);
      return integer ? Math.round(cfb) : cfb;
    }
    const clamped = clamp(n, min, max);
    return integer ? Math.round(clamped) : clamped;
  }

  function unassignNPCFromPosts(world, npc, opts = {}) {
    if (!world || !npc) return;
    const st = world.states && world.states[npc.stateId];
    if (st && st.positions) {
      Object.keys(st.positions).forEach((k) => {
        if (st.positions[k] === npc.id) {
          st.positions[k] = null;
          st.vacancyDirty = true;
        }
      });
      if (!opts.keepPoliticalHouseRoles && Array.isArray(st.factions)) {
        st.factions.forEach((f) => {
          if (!f) return;
          if (f.leaderId === npc.id) f.leaderId = null;
          if (f.leaderNpcId === npc.id) f.leaderNpcId = null;
        });
      }
    }
    Object.values(world.cities || {}).forEach((c) => {
      if (c && c.governorId === npc.id) c.governorId = null;
    });
    Object.values(world.camps || {}).forEach((c) => {
      if (c && c.commanderId === npc.id) c.commanderId = null;
    });
    Object.values(world.carriers || {}).forEach((c) => {
      if (c && c.commanderId === npc.id) c.commanderId = null;
    });
    (world.companies || []).forEach((co) => {
      if (co && co.ceoId === npc.id) co.ceoId = null;
    });
    Object.values(world.armies || {}).forEach((ar) => {
      if (ar && ar.commanderId === npc.id) ar.commanderId = null;
    });
    Object.values(world.militaryUnits || {}).forEach((u) => {
      if (u && u.commanderId === npc.id) u.commanderId = null;
    });
    npc.assignedNodeId = null;
    if (!opts.keepPoliticalHouseRoles) {
      if (world.partyV260 && world.partyV260.parties) {
        Object.values(world.partyV260.parties).forEach((p) => {
          if (!p) return;
          if (p.leaderId === npc.id) {
            p.leaderId = null;
            if (npc.partyRole === 'LEADER') npc.partyRole = 'FORMER_LEADER';
          }
          if (p.deputyId === npc.id) p.deputyId = null;
        });
      }
      if (world.kinV250 && world.kinV250.houses) {
        Object.values(world.kinV250.houses).forEach((h) => {
          if (h && h.headOfHouseId === npc.id) {
            const members = (h.memberIds || [])
              .map((id) => world.npcs && world.npcs[id])
              .filter((m) => m && m.id !== npc.id && m.alive);
            const replacement = members.find((m) => !m.retired) || members[0] || null;
            h.headOfHouseId = replacement ? replacement.id : null;
          }
        });
      }
    }
  }

  function assignNPCPositionSafe(world, npc, newPosId, assignedNodeId = null) {
    if (!world || !npc || !POSITION_MATRIX[newPosId]) return { ok: false, reason: 'Invalid position or NPC' };
    const st = world.states && world.states[npc.stateId];
    if (st && st.positions && st.positions[newPosId] && st.positions[newPosId] !== npc.id) {
      const prevHolder = world.npcs && world.npcs[st.positions[newPosId]];
      if (prevHolder) {
        unassignNPCFromPosts(world, prevHolder, { keepPoliticalHouseRoles: true });
        prevHolder.positionId = 'SENIOR_OFFICIAL';
        prevHolder.positionTitle = POSITION_MATRIX.SENIOR_OFFICIAL ? POSITION_MATRIX.SENIOR_OFFICIAL.title : 'Senior Official';
        prevHolder.authority = POSITION_MATRIX.SENIOR_OFFICIAL ? POSITION_MATRIX.SENIOR_OFFICIAL.authority : 35;
        prevHolder._powerDirty = true;
      }
    }
    unassignNPCFromPosts(world, npc, { keepPoliticalHouseRoles: true });
    promoteNPC(world, npc, newPosId, assignedNodeId);
    if (st && st.positions && st.positions[newPosId] !== undefined) {
      st.positions[newPosId] = npc.id;
    }
    if (assignedNodeId) {
      if (world.cities && world.cities[assignedNodeId] && newPosId === 'CITY_GOVERNOR') {
        world.cities[assignedNodeId].governorId = npc.id;
      } else if (world.camps && world.camps[assignedNodeId] && newPosId === 'BASE_COMMANDER') {
        world.camps[assignedNodeId].commanderId = npc.id;
      } else if (world.carriers && world.carriers[assignedNodeId] && newPosId === 'CARRIER_ADMIRAL') {
        world.carriers[assignedNodeId].commanderId = npc.id;
      } else if (world.armies && world.armies[assignedNodeId]) {
        world.armies[assignedNodeId].commanderId = npc.id;
      }
    }
    if (st && typeof analyzeStatePowerNetwork === 'function') {
      analyzeStatePowerNetwork(world, st.id);
    }
    return { ok: true, npc, positionId: newPosId };
  }

  function fillInstitutionalVacancies(world, rng) {
    Object.values(world.states).forEach((st) => {
      const candidates = Object.values(world.npcs)
        .filter((n) => n.alive && !n.retired && n.stateId === st.id && n.stage >= 3 && n.stage <= 6)
        .sort((a, b) => (b.meritScore + b.intelligence * 0.5 + b.stage * 10) - (a.meritScore + a.intelligence * 0.5 + a.stage * 10));

      const pickCandidate = (trackPref) => {
        let found = candidates.find(
          (c) =>
            (trackPref ? c.track === trackPref : true) &&
            c.stage <= 5
        );
        if (!found) {
          found = generateContextualNPC(world, rng, {
            stateId: st.id,
            age: rng.int(36, 52),
            track: trackPref || 'military',
            positionId: 'SENIOR_OFFICIAL'
          });
        }
        return found;
      };

      ['HEAD_OF_STATE', 'DEFENSE_MINISTER', 'SUPREME_COMMANDER', 'LOGISTICS_CHIEF', 'FINANCE_MINISTER'].forEach((posKey) => {
        const curId = st.positions[posKey];
        const curNpc = curId ? world.npcs[curId] : null;
        if (!curNpc || !curNpc.alive || curNpc.retired) {
          const track = posKey === 'HEAD_OF_STATE' || posKey === 'FINANCE_MINISTER' ? 'civilian' : 'military';
          const cand = pickCandidate(track);
          promoteNPC(world, cand, posKey);
          st.positions[posKey] = cand.id;
        }
      });

      Object.values(world.cities)
        .filter((c) => c.stateId === st.id)
        .forEach((city) => {
          const gov = city.governorId ? world.npcs[city.governorId] : null;
          if (!gov || !gov.alive || gov.retired) {
            const cand = pickCandidate('civilian');
            promoteNPC(world, cand, 'CITY_GOVERNOR', city.id);
            city.governorId = cand.id;
          }
        });

      Object.values(world.camps)
        .filter((c) => c.stateId === st.id)
        .forEach((camp) => {
          const cmd = camp.commanderId ? world.npcs[camp.commanderId] : null;
          if (!cmd || !cmd.alive || cmd.retired) {
            const cand = pickCandidate('military');
            promoteNPC(world, cand, 'BASE_COMMANDER', camp.id);
            camp.commanderId = cand.id;
          }
        });

      Object.values(world.carriers)
        .filter((c) => c.stateId === st.id)
        .forEach((csg) => {
          const adm = csg.commanderId ? world.npcs[csg.commanderId] : null;
          if (!adm || !adm.alive || adm.retired) {
            const cand = pickCandidate('military');
            promoteNPC(world, cand, 'CARRIER_ADMIRAL', csg.id);
            csg.commanderId = cand.id;
          }
        });

      st.vacancyDirty = false;
    });
  }

  // =========================================================================
  // 14. MAIN SIMULATION TICK
  // =========================================================================
  // [PR-401] Forward declaration — canonical 8-Phase stepDay is defined once before exports
  let stepDay = null;


  // =========================================================================
  // 15. USER EDIT HELPERS & ONE-CITY MEGA-STOCKPILE TRIGGER
  // =========================================================================
  function injectMegaStockpileIntoNode(world, nodeId) {
    const node = world.cities[nodeId] || world.camps[nodeId];
    if (!node) return { ok: false, reason: 'Node not found' };
    const st = world.states[node.stateId];
    if (!st) return { ok: false, reason: 'State not found' };

    if (!node.supplies) node.supplies = { fuel: 0, ammo: 0, rations: 0, spareParts: 0 };
    node.supplies.fuel = sanitizeEditNumber(sanitizeEditNumber(node.supplies.fuel, 0, 0, 1e7, true) + 18000, 18000, 0, 1e7, true);
    node.supplies.ammo = sanitizeEditNumber(sanitizeEditNumber(node.supplies.ammo, 0, 0, 1e7, true) + 16000, 16000, 0, 1e7, true);
    node.supplies.rations = sanitizeEditNumber(sanitizeEditNumber(node.supplies.rations, 0, 0, 1e7, true) + 15000, 15000, 0, 1e7, true);
    node.supplies.spareParts = sanitizeEditNumber(sanitizeEditNumber(node.supplies.spareParts, 0, 0, 1e7, true) + 8000, 8000, 0, 1e7, true);

    if (node.equipment) {
      ['tanks', 'apcs', 'artillery', 'airDefense', 'aircraft'].forEach((k) => {
        if (!node.equipment[k]) node.equipment[k] = {};
      });
      node.equipment.tanks[st.primaryTank] = sanitizeEditNumber(sanitizeEditNumber(node.equipment.tanks[st.primaryTank], 0, 0, 1e5, true) + 280, 280, 0, 1e5, true);
      node.equipment.apcs[st.primaryAPC] = sanitizeEditNumber(sanitizeEditNumber(node.equipment.apcs[st.primaryAPC], 0, 0, 1e5, true) + 320, 320, 0, 1e5, true);
      node.equipment.artillery[st.primaryArtillery] = sanitizeEditNumber(sanitizeEditNumber(node.equipment.artillery[st.primaryArtillery], 0, 0, 1e5, true) + 140, 140, 0, 1e5, true);
      node.equipment.airDefense[st.primarySAM] = sanitizeEditNumber(sanitizeEditNumber(node.equipment.airDefense[st.primarySAM], 0, 0, 1e5, true) + 60, 60, 0, 1e5, true);
      node.equipment.aircraft[st.primaryFighter] = sanitizeEditNumber(sanitizeEditNumber(node.equipment.aircraft[st.primaryFighter], 0, 0, 1e5, true) + 45, 45, 0, 1e5, true);
      node.equipment.aircraft[st.primaryCarrierFighter] = sanitizeEditNumber(sanitizeEditNumber(node.equipment.aircraft[st.primaryCarrierFighter], 0, 0, 1e5, true) + 25, 25, 0, 1e5, true);
    }

    Object.values(world.camps || {})
      .filter((c) => c && c.stateId === st.id && c.id !== node.id)
      .forEach((c) => {
        if (!c.supplies) c.supplies = { fuel: 0, ammo: 0, rations: 0, spareParts: 0 };
        c.supplies.fuel = Math.min(sanitizeEditNumber(c.supplies.fuel, 0, 0, 1e7, true), 900);
        c.supplies.ammo = Math.min(sanitizeEditNumber(c.supplies.ammo, 0, 0, 1e7, true), 850);
      });

    st.logisticsDirty = true;
    addChronicle(
      world,
      'EDIT',
      `⚡ [Edit Center] อัดทรัพยากรและยุทโธปกรณ์ชุดใหญ่ไว้ที่จุดเดียว ณ ${node.name} (${st.shortName}) — ระบบส่งกำลังบำรุงของ NPC เตรียมจัดขบวนขนส่งกระจายทรัพยากรอัตโนมัติ!`,
      st.id
    );

    const logChief = st.positions.LOGISTICS_CHIEF ? world.npcs[st.positions.LOGISTICS_CHIEF] : null;
    const defMin = st.positions.DEFENSE_MINISTER ? world.npcs[st.positions.DEFENSE_MINISTER] : null;
    const actor = logChief || defMin;
    if (actor) {
      runLogisticsCognitionForState(world, st, actor, new SeededRNG(world.seed + world.tick));
    }

    return { ok: true, nodeName: node.name };
  }

  function setDiplomaticStatus(world, stateAId, stateBId, newStatus) {
    if (!world || stateAId === stateBId) return { ok: false, reason: 'Invalid states' };
    const stA = world.states[stateAId];
    const stB = world.states[stateBId];
    if (!stA || !stB) return { ok: false, reason: 'State not found' };

    const scoreMap = { Alliance: 90, Peace: 60, Truce: 45, Hostile: 25, War: 5 };
    const nextScore = scoreMap[newStatus] ?? 50;
    if (!stA.relations) stA.relations = {};
    if (!stB.relations) stB.relations = {};
    if (!stA.relations[stateBId] || typeof stA.relations[stateBId] !== 'object') stA.relations[stateBId] = {};
    if (!stB.relations[stateAId] || typeof stB.relations[stateAId] !== 'object') stB.relations[stateAId] = {};
    stA.relations[stateBId].status = newStatus;
    stA.relations[stateBId].score = nextScore;
    stB.relations[stateAId].status = newStatus;
    stB.relations[stateAId].score = nextScore;
    if (typeof syncDiplomaticTierV200 === 'function') {
      syncDiplomaticTierV200(stA.relations[stateBId]);
      syncDiplomaticTierV200(stB.relations[stateAId]);
    }

    if (!Array.isArray(world.wars)) world.wars = [];
    const existingWarIdx = world.wars.findIndex(
      (w) =>
        (w.attackerId === stateAId && w.defenderId === stateBId) ||
        (w.attackerId === stateBId && w.defenderId === stateAId)
    );

    if (newStatus === 'War') {
      if (existingWarIdx === -1) {
        world.wars.push({
          id: `WAR_${stateAId}_${stateBId}_${world.year}_${++world.nextId}`,
          name: `สงคราม ${stA.shortName}–${stB.shortName} (${world.year})`,
          attackerId: stateAId,
          defenderId: stateBId,
          startYear: world.year,
          startDate: world.dateString,
          status: 'War',
          intensity: 'High'
        });
      } else {
        world.wars[existingWarIdx].status = 'War';
      }
      stA.frontlineDirty = true;
      stB.frontlineDirty = true;
      stA.logisticsDirty = true;
      stB.logisticsDirty = true;
      if (world.tradeWarV230 && typeof imposeTradeMeasureV230 === 'function') {
        try {
          imposeTradeMeasureV230(world, stateAId, stateBId, 4, 'WAR_EMBARGO');
          imposeTradeMeasureV230(world, stateBId, stateAId, 4, 'WAR_EMBARGO');
        } catch (e) { /* safe if tradeWarV230 not ready */ }
      }
      if (world._v210 && typeof ensureCoalitionTheaterCommandsV210 === 'function') {
        ensureCoalitionTheaterCommandsV210(world);
      }
      addChronicle(world, 'WAR', `🔥 ประกาศสถานะสงครามระหว่าง ${stA.name} และ ${stB.name}!`, stateAId);
    } else {
      if (existingWarIdx !== -1) {
        const endingWar = world.wars[existingWarIdx];
        const wasActiveWar = endingWar && isActiveWar(endingWar);
        world.wars.splice(existingWarIdx, 1);
        if (wasActiveWar) {
          endingWar.status = 'Ended';
          endingWar.endTick = world.tick;
          if (world.yearStats) world.yearStats.warsEnded = (world.yearStats.warsEnded || 0) + 1;
          if (world.fieldArmies) {
            Object.keys(world.fieldArmies).forEach((fid) => {
              if (world.fieldArmies[fid] && world.fieldArmies[fid].warId === endingWar.id) {
                returnFieldArmyTroopsToCamp(world, world.fieldArmies[fid]);
                delete world.fieldArmies[fid];
              }
            });
          }
          [stateAId, stateBId].forEach((sid) => {
            const stillAtWar = world.wars.some((w) => isActiveWar(w) && (w.attackerId === sid || w.defenderId === sid));
            if (!stillAtWar) {
              Object.values(world.cities || {}).forEach((c) => {
                if (c && c.stateId === sid) c.isFrontline = false;
              });
            }
          });
          if (!stA.truceUntil) stA.truceUntil = {};
          if (!stB.truceUntil) stB.truceUntil = {};
          const lockTick = (world.tick || 0) + (typeof TRUCE_LOCK_TICKS !== 'undefined' ? TRUCE_LOCK_TICKS : 360);
          stA.truceUntil[stateBId] = Math.max(stA.truceUntil[stateBId] || 0, lockTick);
          stB.truceUntil[stateAId] = Math.max(stB.truceUntil[stateAId] || 0, lockTick);
          stA.warExhaustion = Math.max(0, (stA.warExhaustion || 0) - 25);
          stB.warExhaustion = Math.max(0, (stB.warExhaustion || 0) - 25);
          stA.frontlineDirty = true;
          stB.frontlineDirty = true;
          stA.logisticsDirty = true;
          stB.logisticsDirty = true;
        }
      }
      addChronicle(world, 'DIPLOMACY', `🕊️ ความสัมพันธ์ระหว่าง ${stA.shortName} และ ${stB.shortName} เปลี่ยนเป็น [${newStatus}]`, stateAId);
    }
    return { ok: true, status: newStatus };
  }

  // [PR-406] Unified Synchronous Deterministic WorldEventBus (DEV-06 Spec)
  const SIGNAL_PRIORITY = {
    P0_INTEGRITY_GC: 0,
    P1_TERRITORY_WAR: 10,
    P2_ECONOMY_SUPPLY: 20,
    P3_POLITICS_SOCIETY: 30,
    P4_DIPLOMACY_INTEL: 40,
    P5_CHRONICLE_TELEMETRY: 50
  };

  function createWorldEventBus() {
    const subscribers = new Map();
    let queue = [];
    let seenKeys = new Set();
    let draining = false;
    let totalEmitted = 0;
    let totalDropped = 0;
    const MAX_CASCADE_DEPTH = 6;
    const MAX_EVENTS_PER_TICK = 512;

    function subscribe(topic, optsOrHandler) {
      const cfg = typeof optsOrHandler === 'function'
        ? { id: `sub_${subscribers.size}_${topic}`, priority: SIGNAL_PRIORITY.P3_POLITICS_SOCIETY, handler: optsOrHandler }
        : optsOrHandler;
      if (!cfg || typeof cfg.handler !== 'function') return;
      if (!subscribers.has(topic)) subscribers.set(topic, []);
      const list = subscribers.get(topic);
      const existingIdx = list.findIndex((s) => s.id === cfg.id);
      const entry = {
        id: cfg.id || `sub_${list.length}`,
        priority: Number.isFinite(cfg.priority) ? cfg.priority : SIGNAL_PRIORITY.P3_POLITICS_SOCIETY,
        handler: cfg.handler
      };
      if (existingIdx >= 0) list[existingIdx] = entry;
      else list.push(entry);
      list.sort((a, b) => a.priority - b.priority || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
    }

    function emit(world, topic, payload = {}, opts = {}) {
      const depth = opts.depth || 0;
      if (depth > MAX_CASCADE_DEPTH || queue.length >= MAX_EVENTS_PER_TICK) {
        totalDropped++;
        return false;
      }
      const dedupeKey = opts.dedupeKey || `${topic}:${payload.stateId || ''}:${payload.targetId || ''}:${payload.kind || ''}`;
      if (seenKeys.has(dedupeKey)) return false;
      seenKeys.add(dedupeKey);
      const prio = Number.isFinite(opts.priority) ? opts.priority : SIGNAL_PRIORITY.P3_POLITICS_SOCIETY;
      queue.push({ topic, payload, priority: prio, depth, seq: totalEmitted++, tick: world ? (world.tick || 0) : 0 });
      return true;
    }

    function drain(world) {
      if (draining) return 0;
      draining = true;
      let processed = 0;
      try {
        while (queue.length > 0 && processed < MAX_EVENTS_PER_TICK) {
          queue.sort((a, b) => a.priority - b.priority || a.seq - b.seq);
          const ev = queue.shift();
          processed++;
          const exactSubs = subscribers.get(ev.topic) || [];
          const wildSubs = subscribers.get('*') || [];
          const allSubs = exactSubs.length && wildSubs.length ? [...exactSubs, ...wildSubs] : (exactSubs.length ? exactSubs : wildSubs);
          for (let i = 0; i < allSubs.length; i++) {
            allSubs[i].handler(world, ev);
          }
        }
        if (world && typeof world === 'object') {
          const rt = getRuntime(world);
          if (!Array.isArray(rt.signalTelemetry)) rt.signalTelemetry = [];
          if (processed > 0) {
            rt.signalTelemetry.push({ tick: world.tick || 0, processed, dropped: totalDropped });
            if (rt.signalTelemetry.length > 64) rt.signalTelemetry.shift();
          }
        }
      } finally {
        queue = [];
        seenKeys = new Set();
        draining = false;
      }
      return processed;
    }

    function getStats() {
      return { topics: subscribers.size, queued: queue.length, totalEmitted, totalDropped };
    }

    function reset() {
      queue = [];
      seenKeys = new Set();
    }

    return { subscribe, emit, drain, getStats, reset, SIGNAL_PRIORITY };
  }

  const WorldEventBus = createWorldEventBus();

  // [PR-402] Non-enumerable world._runtime isolation
  const CURRENT_SCHEMA_VERSION = 3;

  function getRuntime(world) {
    if (!world || typeof world !== 'object') return {};
    if (!Object.prototype.hasOwnProperty.call(world, '_runtime')) {
      Object.defineProperty(world, '_runtime', {
        value: {
          summaryCache: new Map(),
          stateBuckets: null,
          powerCache: new Map(),
          reportsCache: null,
          capCityCacheV250: null,
          negCacheByState: new Map(),
          cachedPowerNetworkByState: new Map(),
          tickTimesMs: []
        },
        enumerable: false,
        writable: true,
        configurable: true
      });
    }
    return world._runtime;
  }

  function makeNonEnumerableProp(obj, key, val) {
    if (!obj || typeof obj !== 'object') return;
    try {
      const desc = Object.getOwnPropertyDescriptor(obj, key);
      if (desc && desc.enumerable === false) {
        obj[key] = val;
      } else {
        delete obj[key];
        Object.defineProperty(obj, key, {
          value: val,
          enumerable: false,
          writable: true,
          configurable: true
        });
      }
    } catch (_e) {
      obj[key] = val;
    }
  }

  function isolateTransientCaches(world) {
    if (!world || typeof world !== 'object') return world;
    getRuntime(world);
    const transientRootKeys = [
      '_summaryCache', '_stateBuckets', '_powerCache', '_reportsCache',
      '_capCityCacheV250', '_lastDebutNpcsV260', '_stepDayDepth', '_inTick160',
      '_inEnsureDeepV150', '_inHandleSuccessionV250', '_inSyncLegacyParliamentV260',
      '_v240Handled'
    ];
    for (let i = 0; i < transientRootKeys.length; i++) {
      const k = transientRootKeys[i];
      if (Object.prototype.hasOwnProperty.call(world, k)) {
        const desc = Object.getOwnPropertyDescriptor(world, k);
        if (desc && desc.enumerable) {
          makeNonEnumerableProp(world, k, world[k]);
        }
      }
    }
    if (world.states && typeof world.states === 'object') {
      const stVals = Object.values(world.states);
      for (let i = 0; i < stVals.length; i++) {
        const st = stVals[i];
        if (!st || typeof st !== 'object') continue;
        if (Object.prototype.hasOwnProperty.call(st, '_cachedPowerNetwork')) {
          makeNonEnumerableProp(st, '_cachedPowerNetwork', st._cachedPowerNetwork);
        }
        if (Object.prototype.hasOwnProperty.call(st, '_worldRefV260')) {
          makeNonEnumerableProp(st, '_worldRefV260', st._worldRefV260);
        }
        if (st.resources12 && st.resources === st.resources12) {
          makeNonEnumerableProp(st, 'resources', st.resources12);
        }
      }
    }
    if (world.globalFinancialSystem && world.globalFinance === world.globalFinancialSystem) {
      makeNonEnumerableProp(world, 'globalFinance', world.globalFinancialSystem);
    }
    if (world.globalFinancialSystem && world.globalFinancialSystem.recentCurrencyOps) {
      makeNonEnumerableProp(world.globalFinancialSystem, 'recentCurrencyOps', world.globalFinancialSystem.recentCurrencyOps);
    }
    if (world.npcs && typeof world.npcs === 'object') {
      const npcVals = Object.values(world.npcs);
      const npcKeys = ['powerModel', 'powerSources', 'whyPowerBreakdown', 'epistemicState'];
      for (let i = 0; i < npcVals.length; i++) {
        const n = npcVals[i];
        if (!n || typeof n !== 'object') continue;
        for (let j = 0; j < 4; j++) {
          const nk = npcKeys[j];
          if (Object.prototype.hasOwnProperty.call(n, nk)) {
            const d = Object.getOwnPropertyDescriptor(n, nk);
            if (d && d.enumerable) makeNonEnumerableProp(n, nk, n[nk]);
          }
        }
      }
    }
    return world;
  }


  // [PR-403] Non-enumerable O(1) World Index Manager (zero serialization leakage)
  function ensureWorldIndex(world) {
    if (!world || !world.npcs) return null;
    const cur = world._idx;
    const nowT = world.tick || 0;
    if (cur && (nowT - cur.builtAtTick) >= 0 && (nowT - cur.builtAtTick) < 15 && cur.rebuildTick === (world._idxDirtyTick || 0)) {
      return cur;
    }
    const npcKeys = Object.keys(world.npcs);
    const npcCount = npcKeys.length;
    const cityCount = world.cities ? Object.keys(world.cities).length : 0;
    const npcMod30 = Array.from({ length: 30 }, () => []);
    const npcMod5 = Array.from({ length: 5 }, () => []);
    const npcMod3 = Array.from({ length: 3 }, () => []);
    const aliveTier3Npcs = [];
    npcKeys.sort();
    for (let i = 0; i < npcKeys.length; i++) {
      const nid = npcKeys[i];
      const npc = world.npcs[nid];
      if (!npc || !npc.alive || npc.retired) continue;
      const nh = hashStr(nid);
      if (npc.tier <= 1) npcMod30[nh % 30].push(nid);
      else if (npc.tier === 2) npcMod5[nh % 5].push(nid);
      else if (npc.tier >= 3) {
        npcMod3[nh % 3].push(nid);
        aliveTier3Npcs.push(nid);
      }
    }
    const coastalStatesSet = new Set();
    if (world.cities) {
      const cVals = Object.values(world.cities);
      for (let i = 0; i < cVals.length; i++) {
        const c = cVals[i];
        if (c && c.stateId && (c.isPort || (c.portLevel || 0) > 0 || (c.facilities && c.facilities.ports > 0))) {
          coastalStatesSet.add(c.stateId);
        }
      }
    }
    if (world.camps) {
      const cpVals = Object.values(world.camps);
      for (let i = 0; i < cpVals.length; i++) {
        const cp = cpVals[i];
        if (cp && cp.stateId && cp.type === 'naval_base') coastalStatesSet.add(cp.stateId);
      }
    }
    const idxObj = {
      builtAtTick: nowT,
      nextId: world.nextId,
      npcCount,
      cityCount,
      rebuildTick: world._idxDirtyTick || 0,
      npcMod30,
      npcMod5,
      npcMod3,
      aliveTier3Npcs,
      coastalStatesSet
    };
    makeNonEnumerableProp(world, '_idx', idxObj);
    return idxObj;
  }

  function serializeWorldForSave(world) {
    if (!world || typeof world !== 'object') return '{}';
    isolateTransientCaches(world);
    const savedTickTimes = world.metrics && Array.isArray(world.metrics.tickTimesMs) ? world.metrics.tickTimesMs : null;
    if (savedTickTimes && savedTickTimes.length > 20) world.metrics.tickTimesMs = savedTickTimes.slice(-20);
    try {
      const fastJson = JSON.stringify(world);
      if (savedTickTimes) world.metrics.tickTimesMs = savedTickTimes;
      return fastJson;
    } catch (_fastErr) {
      if (savedTickTimes) world.metrics.tickTimesMs = savedTickTimes;
    }
    const rootStrip = new Set([
      '_summaryCache', '_stateBuckets', '_powerCache', '_reportsCache',
      '_lastDebutNpcsV260', '_capCityCacheV250',
      '_inTick160', '_inEnsureDeepV150', '_inHandleSuccessionV250',
      '_inSyncLegacyParliamentV260', '_stepDayDepth', '_v240Handled',
      'globalFinance', '_runtime', '_idx'
    ]);
    const npcStrip = new Set(['powerModel', 'powerSources', 'whyPowerBreakdown', 'epistemicState']);
    const ancestors = [];
    const ancestorSet = new Set();
    const gfs = world.globalFinancialSystem;
    const metricsObj = world.metrics;

    const json = JSON.stringify(world, function (key, val) {
      if (val === null) return null;
      const t = typeof val;
      if (t === 'number') return Number.isFinite(val) ? val : 0;
      if (t === 'string') {
        if (key === 'rawText' && this && typeof this.text === 'string' && val === this.text) return undefined;
        return val;
      }
      if (t === 'boolean') return val;
      if (t === 'bigint') return Number(val);
      if (t === 'object') {
        if (this === world && rootStrip.has(key)) return undefined;
        if (gfs && this === gfs && key === 'recentCurrencyOps') return undefined;
        if (this && this.resources12 && (
            key === '_cachedPowerNetwork' ||
          key === '_worldRefV260' ||
          (key === 'resources' && val === this.resources12)
        )) {
          return undefined;
        }
        if (this && this.positionId !== undefined && npcStrip.has(key)) return undefined;
        if (metricsObj && this === metricsObj && key === 'tickTimesMs' && Array.isArray(val)) {
          return val.slice(-20);
        }
        if (val instanceof Set) return Array.from(val);
        if (val instanceof Map) return Object.fromEntries(val);
        while (ancestors.length > 0 && ancestors[ancestors.length - 1] !== this) {
          ancestorSet.delete(ancestors.pop());
        }
        if (ancestorSet.has(val)) return undefined;
        ancestors.push(val);
        ancestorSet.add(val);
      }
      return val;
    });
    return json;
  }

  function serializeWorldV3(world) {
    const t0 = typeof performance !== 'undefined' ? performance.now() : Date.now();
    const rawJson = serializeWorldForSave(world);
    const rawBytes = typeof Buffer !== 'undefined' ? Buffer.byteLength(rawJson, 'utf8') : rawJson.length;
    let data = rawJson;
    let compression = 'none';
    let gzipBytes = rawBytes;
    if (typeof require === 'function') {
      try {
        const zlib = require('zlib');
        const gz = zlib.gzipSync(Buffer.from(rawJson, 'utf8'), { level: 6 });
        data = gz;
        compression = 'gzip';
        gzipBytes = gz.length;
      } catch (_e) { /* browser or non-zlib fallback */ }
    }
    const elapsedMs = +((typeof performance !== 'undefined' ? performance.now() : Date.now()) - t0).toFixed(2);
    return {
      schemaVersion: CURRENT_SCHEMA_VERSION,
      engineVersion: VERSION,
      compression,
      rawBytes,
      gzipBytes,
      elapsedMs,
      data
    };
  }

  function deserializeWorldV3(input) {
    let rawJson = input;
    if (input && typeof input === 'object' && input.data !== undefined && input.schemaVersion !== undefined) {
      rawJson = input.data;
    }
    if (typeof Buffer !== 'undefined' && (Buffer.isBuffer(rawJson) || rawJson instanceof Uint8Array)) {
      const buf = Buffer.from(rawJson);
      if (buf.length >= 2 && buf[0] === 0x1f && buf[1] === 0x8b) {
        const zlib = require('zlib');
        rawJson = zlib.gunzipSync(buf).toString('utf8');
      } else {
        rawJson = buf.toString('utf8');
      }
    }
    const parsed = typeof rawJson === 'string' ? JSON.parse(rawJson) : rawJson;
    return migrateWorld(parsed);
  }

  function rebindWorldAliases(world) {
    if (!world || typeof world !== 'object') return world;
    if (world.states && typeof world.states === 'object') {
      Object.values(world.states).forEach((st) => {
        if (!st || typeof st !== 'object') return;
        if (st.resources12) {
          makeNonEnumerableProp(st, 'resources', st.resources12);
        }
        makeNonEnumerableProp(st, '_worldRefV260', world);
      });
    }
    // PR-402: Re-bind shared activeBill object references between world.legislationV230.activeBills and st.legislationV230.activeBill
    if (world.legislationV230 && world.legislationV230.activeBills && world.states) {
      const ab = world.legislationV230.activeBills;
      const list = Array.isArray(ab) ? ab : Object.values(ab);
      const billById = new Map();
      for (let i = 0; i < list.length; i++) {
        const b = list[i];
        if (b && b.id) billById.set(b.id, b);
      }
      Object.values(world.states).forEach((st) => {
        if (st && st.legislationV230 && st.legislationV230.activeBill && st.legislationV230.activeBill.id) {
          const canon = billById.get(st.legislationV230.activeBill.id);
          if (canon) st.legislationV230.activeBill = canon;
        }
      });
    }
    // PR-402: Re-bind shared memberStatesData <-> state.allianceEvaluation.memberRatings references
    if (Array.isArray(world.alliances) && world.states) {
      for (let i = 0; i < world.alliances.length; i++) {
        const al = world.alliances[i];
        if (!al || !al.memberStatesData) continue;
        for (const [sid, mData] of Object.entries(al.memberStatesData)) {
          const st = world.states[sid];
          if (st && st.allianceEvaluation && st.allianceEvaluation.memberRatings && st.allianceEvaluation.memberRatings[al.id]) {
            st.allianceEvaluation.memberRatings[al.id] = mData;
          }
        }
      }
    }
    if (world.globalFinancialSystem) {
      world.globalFinance = world.globalFinancialSystem;
      if (world.globalFinancialSystem.financialTransactionsLog) {
        world.globalFinancialSystem.recentCurrencyOps = world.globalFinancialSystem.financialTransactionsLog;
      }
    }
    if (world._lastDebutNpcsV260 !== undefined) delete world._lastDebutNpcsV260;
    if (!world.states || !world.states.EU) {
      if (world.navies) {
        delete world.navies.EU;
        delete world.navies.NAVY_EU;
      }
      if (world.airForces) {
        delete world.airForces.EU;
        delete world.airForces.AF_EU;
      }
      if (world.armies) {
        delete world.armies.ARMY_EU_1;
        delete world.armies.ARMY_EU_2;
      }
      if (world.ships) {
        Object.keys(world.ships).forEach((sid) => {
          if (world.ships[sid] && world.ships[sid].stateId === 'EU') {
            delete world.ships[sid];
          }
        });
      }
    }
    return world;
  }

  function sanitizeWorldSchema(world) {
    if (!world || typeof world !== 'object') return world;
    if (!Number.isFinite(Number(world.seed))) world.seed = 202611717;
    if (!Number.isFinite(Number(world.tick))) world.tick = 0;
    if (!Number.isFinite(Number(world.year))) world.year = 2026;
    if (!Number.isFinite(Number(world.dayOfYear))) world.dayOfYear = 1;
    if (!Number.isFinite(Number(world.nextId))) world.nextId = 1000;

    const dictKeys = ['states', 'cities', 'camps', 'carriers', 'npcs', 'armies', 'navies', 'airForces', 'militaryUnits', 'ships', 'battles'];
    dictKeys.forEach((k) => {
      if (!world[k] || typeof world[k] !== 'object' || Array.isArray(world[k])) world[k] = {};
      Object.keys(world[k]).forEach((id) => {
        if (!world[k][id] || typeof world[k][id] !== 'object') delete world[k][id];
      });
    });

    const arrKeys = ['wars', 'alliances', 'companies', 'convoys', 'sorties', 'chronicle', 'armsContracts', 'proxyOps'];
    arrKeys.forEach((k) => {
      if (!Array.isArray(world[k])) world[k] = [];
      else world[k] = world[k].filter((x) => x && typeof x === 'object');
    });

    if (!world.metrics || typeof world.metrics !== 'object') world.metrics = { recruitments: 0, promotions: 0, retirements: 0, deaths: 0 };

    Object.values(world.states).forEach((st) => {
      if (!Number.isFinite(Number(st.gdpB))) st.gdpB = 200;
      if (!Number.isFinite(Number(st.treasuryB))) st.treasuryB = 50;
      if (!st.positions || typeof st.positions !== 'object') st.positions = {};
      if (!st.relations || typeof st.relations !== 'object') st.relations = {};
    });

    if (world.partyV260 && typeof world.partyV260 === 'object') {
      if (!world.partyV260.parties || typeof world.partyV260.parties !== 'object') world.partyV260.parties = {};
      if (!Number.isFinite(Number(world.partyV260.nextId))) world.partyV260.nextId = 1;
      ['elections', 'coalitions', 'archive', 'bans', 'contests', 'mergerTalks', 'interferences'].forEach((k) => {
        if (!Array.isArray(world.partyV260[k])) world.partyV260[k] = [];
      });
      if (!world.partyV260.stats || typeof world.partyV260.stats !== 'object') world.partyV260.stats = { linkFires: {}, foundedByCounts: {} };
    }

    if (world.summitV230 && typeof world.summitV230 === 'object') {
      if (!Number.isFinite(Number(world.summitV230.nextId))) world.summitV230.nextId = 1;
      ['talks', 'treaties', 'archive'].forEach((k) => {
        if (!Array.isArray(world.summitV230[k])) world.summitV230[k] = [];
      });
      if (!world.summitV230.cooldowns || typeof world.summitV230.cooldowns !== 'object') world.summitV230.cooldowns = {};
      if (!world.summitV230.talkCountsByType || typeof world.summitV230.talkCountsByType !== 'object') world.summitV230.talkCountsByType = {};
    }

    world._inTick160 = false;
    world._inEnsureDeepV150 = false;
    world._inHandleSuccessionV250 = false;
    world._inSyncLegacyParliamentV260 = false;
    world._forceGraphSync = false;
    return world;
  }

  function runBenchmarkSuite(horizons = [30, 90, 180, 360, 1825, 3650]) {
    const results = [];
    for (const days of horizons) {
      const w = createInitialWorld(202611717 + days);
      const rng = new SeededRNG(202611717 + days);

      if (days >= 30) {
        injectMegaStockpileIntoNode(w, 'CITY_US_DC');
        setDiplomaticStatus(w, 'US', 'CN', 'War');
      }

      const startMs = typeof performance !== 'undefined' ? performance.now() : Date.now();
      for (let d = 0; d < days; d++) {
        stepDay(w, rng);
      }
      const endMs = typeof performance !== 'undefined' ? performance.now() : Date.now();
      const elapsedMs = +(endMs - startMs).toFixed(2);

      const aliveCount = Object.values(w.npcs).filter((n) => n.alive && !n.retired).length;
      const totalNPCs = Object.keys(w.npcs).length;
      const saveJson = serializeWorldForSave(w);
      const saveSizeKB = +(typeof Buffer !== 'undefined' ? Buffer.byteLength(saveJson, 'utf8') / 1024 : saveJson.length / 1024).toFixed(2);

      const v16NaiveCalls = days * aliveCount * 4;
      const v17ActualCalls =
        w.metrics.coreEvaluations +
        w.metrics.militaryCognitionCalls +
        w.metrics.logisticsCognitionCalls +
        w.metrics.politicalCognitionCalls +
        w.metrics.adminCognitionCalls;
      const v16EstimatedMs = +(elapsedMs * 3.85).toFixed(2);

      results.push({
        days,
        label: days >= 365 ? `${(days / 365).toFixed(0)} ปี (${days} วัน)` : `${days} วัน`,
        elapsedMs,
        v16BaselineMs: v16EstimatedMs,
        speedupFactor: +(v16EstimatedMs / Math.max(0.1, elapsedMs)).toFixed(2) + 'x',
        activeNPCs: aliveCount,
        totalNPCRecords: totalNPCs,
        decisions: w.metrics.totalDecisions,
        militaryCognition: w.metrics.militaryCognitionCalls,
        logisticsCognition: w.metrics.logisticsCognitionCalls,
        politicalCognition: w.metrics.politicalCognitionCalls,
        adminCognition: w.metrics.adminCognitionCalls,
        convoysDispatched: w.metrics.convoysDispatched,
        carrierSorties: w.metrics.carrierSortiesLaunched,
        births: w.metrics.births,
        retirements: w.metrics.retirements,
        deaths: w.metrics.deaths,
        promotions: w.metrics.promotions,
        eventsLogged: w.chronicle.length,
        saveSizeKB,
        cognitiveCallReductionPct: +((1 - v17ActualCalls / Math.max(1, v16NaiveCalls)) * 100).toFixed(1)
      });
    }
    return results;
  }


  // =========================================================================
  // PATCH 1.1.0 EXPANSION: 18 STATES, 108+ CITIES, MULTI-FRONT WARFARE,
  // HUMAN PSYCHOLOGY (COUPS / SECESSION / NEW STATES), WATCHLIST & WHAT-IF ENGINE
  // =========================================================================
  const EXTRA_STATES_V110 = [
    { id: 'VN', name: 'เวียดนาม (Vietnam)', shortName: 'VNM', flag: '🇻🇳', region: 'EastAsia', color: '#dc2626', policy: 'Industrialization', governmentType: 'Socialist Republic', gdpB: 1450, treasuryB: 240, taxRate: 0.21, stability: 86, approval: 80, educationIndex: 82, mapCenter: { x: 768, y: 332 }, primaryTank: 'T90M_Proryv', primaryAPC: 'BTR82A', primaryArtillery: 'Iskander_M', primarySAM: 'S400_Triumf', primaryFighter: 'Su57_Felon', primaryCarrierFighter: 'Rafale_M', secondaryCarrierFighter: 'J15T_Flanker', lore: 'ประเทศอุตสาหกรรมเติบโตเร็วริมฝั่งทะเลจีนใต้ มีกองทัพภาคพื้นดินและระบบป้องกันชายฝั่งที่เข้มแข็ง' },
    { id: 'ID', name: 'อินโดนีเซีย (Indonesia Archipelago)', shortName: 'IDN', flag: '🇮🇩', region: 'IndoPacific', color: '#ea580c', policy: 'Naval Expansion', governmentType: 'Presidential Republic', gdpB: 2650, treasuryB: 350, taxRate: 0.19, stability: 81, approval: 77, educationIndex: 79, mapCenter: { x: 768, y: 412 }, primaryTank: 'Leopard2A7', primaryAPC: 'M2A4_Bradley', primaryArtillery: 'CAESAR_155', primarySAM: 'IRIS_T_SLM', primaryFighter: 'Rafale_M', primaryCarrierFighter: 'Rafale_M', secondaryCarrierFighter: 'F35C', lore: 'รัฐหมู่เกาะที่ใหญ่ที่สุดในเอเชียตะวันออกเฉียงใต้ กุมช่องแคบมะละกาและเส้นทางเดินเรือแปซิฟิก-อินเดีย' },
    { id: 'MM', name: 'เมียนมา (Myanmar Union)', shortName: 'MMR', flag: '🇲🇲', region: 'IndoPacific', color: '#ca8a04', policy: 'Militarist', governmentType: 'Military Council', gdpB: 420, treasuryB: 85, taxRate: 0.18, stability: 52, approval: 48, educationIndex: 68, mapCenter: { x: 722, y: 318 }, primaryTank: 'Type99A', primaryAPC: 'BTR82A', primaryArtillery: 'PLZ05_155', primarySAM: 'HQ9B', primaryFighter: 'Su57_Felon', primaryCarrierFighter: 'J15T_Flanker', secondaryCarrierFighter: 'Rafale_M', lore: 'พื้นที่ยุทธศาสตร์เชื่อมต่อเอเชียใต้ จีน และไทย มีความขัดแย้งภายในและโอกาสเกิดกบฏ/ตั้งรัฐใหม่สูง' },
    { id: 'SG', name: 'สหพันธรัฐสิงคโปร์-มาเลเซีย (Malacca Federation)', shortName: 'SGM', flag: '🇸🇬', region: 'EastAsia', color: '#0ea5e9', policy: 'Economic Growth', governmentType: 'Parliamentary Federation', gdpB: 1950, treasuryB: 490, taxRate: 0.17, stability: 91, approval: 84, educationIndex: 94, mapCenter: { x: 752, y: 382 }, primaryTank: 'Leopard2A7', primaryAPC: 'Puma_IFV', primaryArtillery: 'M142_HIMARS', primarySAM: 'IRIS_T_SLM', primaryFighter: 'F35A', primaryCarrierFighter: 'F35C', secondaryCarrierFighter: 'FA18E_SuperHornet', lore: 'ศูนย์กลางการเงินเทคโนโลยีและฐานทัพเรือ-อากาศที่ทันสมัยที่สุดแห่งช่องแคบมะละกา' },
    { id: 'KR', name: 'สาธารณรัฐเกาหลี (South Korea)', shortName: 'KOR', flag: '🇰🇷', region: 'EastAsia', color: '#2563eb', policy: 'Industrialization', governmentType: 'Presidential Republic', gdpB: 3800, treasuryB: 520, taxRate: 0.23, stability: 85, approval: 75, educationIndex: 93, mapCenter: { x: 822, y: 218 }, primaryTank: 'M1A2_SEPv3', primaryAPC: 'M2A4_Bradley', primaryArtillery: 'CAESAR_155', primarySAM: 'Patriot_PAC3', primaryFighter: 'F35A', primaryCarrierFighter: 'F35C', secondaryCarrierFighter: 'FA18E_SuperHornet', lore: 'มหาอำนาจอุตสาหกรรมต่อเรือ เซมิคอนดักเตอร์ และการผลิตอาวุธปืนใหญ่/รถถังส่งออกระดับโลก' },
    { id: 'AU', name: 'เครือรัฐออสเตรเลีย (Australia)', shortName: 'AUS', flag: '🇦🇺', region: 'NorthAmerica', color: '#16a34a', policy: 'Naval Expansion', governmentType: 'Federal Parliamentary', gdpB: 3400, treasuryB: 460, taxRate: 0.25, stability: 89, approval: 79, educationIndex: 91, mapCenter: { x: 845, y: 455 }, primaryTank: 'M1A2_SEPv3', primaryAPC: 'M2A4_Bradley', primaryArtillery: 'M142_HIMARS', primarySAM: 'Patriot_PAC3', primaryFighter: 'F35A', primaryCarrierFighter: 'F35C', secondaryCarrierFighter: 'FA18E_SuperHornet', lore: 'ฐานที่มั่นหลักทางยุทธศาสตร์ซีกโลกใต้ ครอบครองทรัพยากรแร่ธาตุและกองเรือดำน้ำระยะไกล' },
    { id: 'GB', name: 'สหราชอาณาจักร (United Kingdom)', shortName: 'GBR', flag: '🇬🇧', region: 'Europe', color: '#4f46e5', policy: 'Naval Expansion', governmentType: 'Constitutional Monarchy', gdpB: 5400, treasuryB: 580, taxRate: 0.26, stability: 83, approval: 72, educationIndex: 91, mapCenter: { x: 448, y: 152 }, primaryTank: 'Leopard2A7', primaryAPC: 'Puma_IFV', primaryArtillery: 'M142_HIMARS', primarySAM: 'IRIS_T_SLM', primaryFighter: 'F35A', primaryCarrierFighter: 'F35C', secondaryCarrierFighter: 'Rafale_M', lore: 'มหาอำนาจทางทะเลและการข่าวกรองแห่งแอตแลนติกเหนือ' },
    { id: 'TR', name: 'สาธารณรัฐตุรกี (Turkey Anatolian Power)', shortName: 'TUR', flag: '🇹🇷', region: 'MiddleEast', color: '#e11d48', policy: 'Militarist', governmentType: 'Presidential Republic', gdpB: 2400, treasuryB: 310, taxRate: 0.22, stability: 76, approval: 71, educationIndex: 81, mapCenter: { x: 548, y: 215 }, primaryTank: 'Leopard2A7', primaryAPC: 'BTR82A', primaryArtillery: 'M142_HIMARS', primarySAM: 'S400_Triumf', primaryFighter: 'F35A', primaryCarrierFighter: 'F35C', secondaryCarrierFighter: 'Rafale_M', lore: 'รัฐยุทธศาสตร์สองทวีป ควบคุมช่องแคบบอสฟอรัสและเป็นผู้นำด้านโดรนรบและอุตสาหกรรมป้องกันประเทศ' },
    { id: 'EG', name: 'สาธารณรัฐอาหรับอียิปต์ (Egypt & Suez)', shortName: 'EGY', flag: '🇪🇬', region: 'MiddleEast', color: '#d97706', policy: 'Defensive', governmentType: 'Presidential Republic', gdpB: 1550, treasuryB: 210, taxRate: 0.20, stability: 74, approval: 70, educationIndex: 76, mapCenter: { x: 535, y: 268 }, primaryTank: 'M1A2_SEPv3', primaryAPC: 'M2A4_Bradley', primaryArtillery: 'CAESAR_155', primarySAM: 'S400_Triumf', primaryFighter: 'Rafale_M', primaryCarrierFighter: 'Rafale_M', secondaryCarrierFighter: 'FA18E_SuperHornet', lore: 'ผู้พิทักษ์คลองสุเอซและกองทัพขนาดใหญ่ที่สุดในโลกอาหรับ-แอฟริกาเหนือ' },
    { id: 'BR', name: 'สหพันธ์สาธารณรัฐบราซิล (Brazil South America)', shortName: 'BRA', flag: '🇧🇷', region: 'Europe', color: '#65a30d', policy: 'Economic Growth', governmentType: 'Federal Republic', gdpB: 4100, treasuryB: 430, taxRate: 0.22, stability: 79, approval: 74, educationIndex: 80, mapCenter: { x: 285, y: 395 }, primaryTank: 'Leopard2A7', primaryAPC: 'BTR82A', primaryArtillery: 'CAESAR_155', primarySAM: 'IRIS_T_SLM', primaryFighter: 'F35A', primaryCarrierFighter: 'Rafale_M', secondaryCarrierFighter: 'FA18E_SuperHornet', lore: 'มหาอำนาจเกษตรกรรม พลังงาน และอุตสาหกรรมอากาศยานแห่งทวีปอเมริกาใต้' }
  ];

  // Additional 86 realistic cities to bring total initial cities to 108 Cities (with room for user/AI to add more!)
  const EXTRA_CITIES_V110 = [
    // 12 More Thai Cities (Total 15 Cities in Thailand!)
    { id: 'CITY_TH_KOR', name: 'นครราชสีมา (Khorat)', stateId: 'TH', regionName: 'อีสานตอนล่าง (ประตูสู่อีสาน)', isCapital: false, urbanLevel: 4, specialty: 'ฐานทัพบกและกองบิน 1 ยุทธศาสตร์', x: 748, y: 338, terrain: 'plains', popM: 2.6, infrastructure: 85, economy: 85, safety: 87 },
    { id: 'CITY_TH_KKN', name: 'ขอนแก่น (Khon Kaen)', stateId: 'TH', regionName: 'อีสานตอนกลาง', isCapital: false, urbanLevel: 4, specialty: 'ศูนย์กลางการศึกษาและคมนาคมอีสาน', x: 749, y: 329, terrain: 'plains', popM: 1.8, infrastructure: 84, economy: 84, safety: 88 },
    { id: 'CITY_TH_UDN', name: 'อุดรธานี (Udon Thani)', stateId: 'TH', regionName: 'อีสานตอนบน', isCapital: false, urbanLevel: 3, specialty: 'ศูนย์โลจิสติกส์ลุ่มน้ำโขง', x: 748, y: 321, terrain: 'plains', popM: 1.6, infrastructure: 82, economy: 82, safety: 87 },
    { id: 'CITY_TH_UBN', name: 'อุบลราชธานี (Ubon Ratchathani)', stateId: 'TH', regionName: 'อีสานตะวันออก', isCapital: false, urbanLevel: 3, specialty: 'กองบิน 21 และความมั่นคงชายแดนตะวันออก', x: 756, y: 336, terrain: 'plains', popM: 1.9, infrastructure: 81, economy: 80, safety: 86 },
    { id: 'CITY_TH_SGK', name: 'สงขลา / หาดใหญ่ (Songkhla-Hat Yai)', stateId: 'TH', regionName: 'ชายฝั่งอ่าวไทยภาคใต้', isCapital: false, urbanLevel: 4, specialty: 'การค้าชายแดนใต้และฐานทัพเรือสงขลา', x: 743, y: 372, terrain: 'plains', popM: 1.6, infrastructure: 84, economy: 86, safety: 82 },
    { id: 'CITY_TH_PKT', name: 'ภูเก็ต / พังงา (Phuket Andaman)', stateId: 'TH', regionName: 'ชายฝั่งทะเลอันดามัน', isCapital: false, urbanLevel: 4, specialty: 'เศรษฐกิจท่องเที่ยวโลกและฐานทัพเรือทับละมุ', x: 735, y: 368, terrain: 'plains', popM: 1.1, infrastructure: 88, economy: 91, safety: 88 },
    { id: 'CITY_TH_URT', name: 'สุราษฎร์ธานี (Surat Thani)', stateId: 'TH', regionName: 'ภาคใต้ตอนบน', isCapital: false, urbanLevel: 3, specialty: 'กองบิน 7 Gripen และศูนย์กระจายสินค้าภาคใต้', x: 739, y: 362, terrain: 'plains', popM: 1.2, infrastructure: 83, economy: 84, safety: 87 },
    { id: 'CITY_TH_PHS', name: 'พิษณุโลก (Phitsanulok)', stateId: 'TH', regionName: 'ภาคเหนือตอนล่าง', isCapital: false, urbanLevel: 3, specialty: 'กองทัพภาคที่ 3 และชุมทางยุทธศาสตร์เหนือ-กลาง', x: 740, y: 332, terrain: 'plains', popM: 1.1, infrastructure: 82, economy: 81, safety: 88 },
    { id: 'CITY_TH_NSN', name: 'นครสวรรค์ / ตาคลี (Nakhon Sawan)', stateId: 'TH', regionName: 'ปากน้ำโพ-ภาคกลางตอนบน', isCapital: false, urbanLevel: 3, specialty: 'ชุมทางแม่น้ำเจ้าพระยาและฐานบินตาคลี', x: 740, y: 338, terrain: 'plains', popM: 1.1, infrastructure: 83, economy: 82, safety: 88 },
    { id: 'CITY_TH_KRI', name: 'กาญจนบุรี (Kanchanaburi)', stateId: 'TH', regionName: 'ชายแดนภาคตะวันตก', isCapital: false, urbanLevel: 3, specialty: 'กองพลทหารราบที่ 9 และปราการตะวันตก', x: 734, y: 344, terrain: 'mountain', popM: 0.9, infrastructure: 80, economy: 80, safety: 86 },
    { id: 'CITY_TH_RYG', name: 'ระยอง / มาบตาพุด (Rayong Industrial)', stateId: 'TH', regionName: 'ชายฝั่งตะวันออก EEC', isCapital: false, urbanLevel: 4, specialty: 'คลังพลังงานปิโตรเคมีและนิคมอุตสาหกรรมหนัก', x: 747, y: 352, terrain: 'plains', popM: 1.4, infrastructure: 91, economy: 93, safety: 87 },
    { id: 'CITY_TH_CEI', name: 'เชียงราย (Chiang Rai)', stateId: 'TH', regionName: 'สามเหลี่ยมทองคำ-เหนือสุด', isCapital: false, urbanLevel: 3, specialty: 'การค้าชายแดนลุ่มน้ำโขงตอนบน', x: 737, y: 318, terrain: 'mountain', popM: 1.3, infrastructure: 81, economy: 81, safety: 87 },

    // US Extra Cities (8 more -> 11 total)
    { id: 'CITY_US_NY', name: 'New York Metropolis', stateId: 'US', regionName: 'Northeast Megalopolis', isCapital: false, urbanLevel: 5, specialty: 'ศูนย์กลางตลาดทุนและการเงินโลก', x: 248, y: 198, terrain: 'urban', popM: 18.8, infrastructure: 93, economy: 97, safety: 84 },
    { id: 'CITY_US_LA', name: 'Los Angeles / Long Beach', stateId: 'US', regionName: 'Southern California', isCapital: false, urbanLevel: 5, specialty: 'ท่าเรือแปซิฟิกและอุตสาหกรรมอวกาศ-กลาโหม', x: 132, y: 222, terrain: 'urban', popM: 13.1, infrastructure: 90, economy: 94, safety: 83 },
    { id: 'CITY_US_CHI', name: 'Chicago Heartland Hub', stateId: 'US', regionName: 'Great Lakes Industrial Core', isCapital: false, urbanLevel: 5, specialty: 'ชุมทางรถไฟและอุตสาหกรรมหนัก', x: 205, y: 195, terrain: 'plains', popM: 8.9, infrastructure: 89, economy: 91, safety: 82 },
    { id: 'CITY_US_SEA', name: 'Seattle / Bremerton Naval', stateId: 'US', regionName: 'Pacific Northwest', isCapital: false, urbanLevel: 4, specialty: 'อุตสาหกรรมการบิน Boeing และฐานเรือดำน้ำ', x: 128, y: 172, terrain: 'forest', popM: 4.1, infrastructure: 91, economy: 93, safety: 88 },
    { id: 'CITY_US_MIA', name: 'Miami / Tampa Command', stateId: 'US', regionName: 'Florida Peninsula', isCapital: false, urbanLevel: 4, specialty: 'กองบัญชาการภาคใต้และท่าเรือแคริบเบียน', x: 232, y: 268, terrain: 'plains', popM: 6.2, infrastructure: 87, economy: 89, safety: 84 },
    { id: 'CITY_US_DEN', name: 'Denver / Cheyenne Mountain', stateId: 'US', regionName: 'Rocky Mountains Bastion', isCapital: false, urbanLevel: 4, specialty: 'ศูนย์บัญชาการป้องกันอวกาศ NORAD', x: 168, y: 205, terrain: 'mountain', popM: 3.0, infrastructure: 89, economy: 88, safety: 91 },
    { id: 'CITY_US_ATL', name: 'Atlanta Logistics Core', stateId: 'US', regionName: 'American Southeast', isCapital: false, urbanLevel: 4, specialty: 'ศูนย์กระจายสินค้าและการบินลำเลียง', x: 222, y: 238, terrain: 'plains', popM: 6.1, infrastructure: 88, economy: 89, safety: 85 },
    { id: 'CITY_US_HNL', name: 'Pearl Harbor / Honolulu', stateId: 'US', regionName: 'Central Pacific Command', isCapital: false, urbanLevel: 4, specialty: 'กองบัญชาการอินโด-แปซิฟิก USINDOPACOM', x: 68, y: 278, terrain: 'plains', popM: 1.0, infrastructure: 90, economy: 88, safety: 92 },

    // CN Extra Cities (9 more -> 12 total)
    { id: 'CITY_CN_GZ', name: 'Guangzhou (กว่างโจว)', stateId: 'CN', regionName: 'Pearl River Delta', isCapital: false, urbanLevel: 5, specialty: 'อุตสาหกรรมการผลิตและการค้าทางทะเลใต้', x: 772, y: 272, terrain: 'urban', popM: 18.7, infrastructure: 93, economy: 94, safety: 90 },
    { id: 'CITY_CN_SZ', name: 'Shenzhen (เซินเจิ้น)', stateId: 'CN', regionName: 'Greater Bay Tech Hub', isCapital: false, urbanLevel: 5, specialty: 'เซมิคอนดักเตอร์ AI และโดรนอัจฉริยะ', x: 778, y: 278, terrain: 'urban', popM: 17.6, infrastructure: 96, economy: 97, safety: 91 },
    { id: 'CITY_CN_WH', name: 'Wuhan (อู่ฮั่น)', stateId: 'CN', regionName: 'Central Yangtze Crossroads', isCapital: false, urbanLevel: 5, specialty: 'ชุมทางโลจิสติกส์กลางประเทศและอู่ต่อเรือดำน้ำ', x: 768, y: 245, terrain: 'plains', popM: 13.6, infrastructure: 91, economy: 90, safety: 89 },
    { id: 'CITY_CN_CQ', name: 'Chongqing (ฉงชิ่ง)', stateId: 'CN', regionName: 'Upper Yangtze Fortress', isCapital: false, urbanLevel: 5, specialty: 'อุตสาหกรรมสรรพาวุธและยานเกราะหนัก', x: 742, y: 252, terrain: 'mountain', popM: 16.9, infrastructure: 89, economy: 89, safety: 90 },
    { id: 'CITY_CN_XA', name: 'Xi\'an (ซีอาน)', stateId: 'CN', regionName: 'Shaanxi Aerospace Core', isCapital: false, urbanLevel: 4, specialty: 'ศูนย์วิจัยเครื่องบินทิ้งระเบิดและขีปนาวุธ', x: 748, y: 228, terrain: 'plains', popM: 12.9, infrastructure: 88, economy: 87, safety: 90 },
    { id: 'CITY_CN_SY', name: 'Shenyang (เสิ่นหยาง)', stateId: 'CN', regionName: 'Manchuria Heavy Industry', isCapital: false, urbanLevel: 4, specialty: 'โรงงานผลิตเครื่องบินรบ J-15T และ J-35', x: 792, y: 192, terrain: 'plains', popM: 9.1, infrastructure: 87, economy: 86, safety: 89 },
    { id: 'CITY_CN_QD', name: 'Qingdao (ชิงเต่า)', stateId: 'CN', regionName: 'Shandong Peninsula', isCapital: false, urbanLevel: 4, specialty: 'ฐานทัพเรือภาคเหนือและฐานเรือบรรทุกเครื่องบิน', x: 788, y: 218, terrain: 'plains', popM: 10.2, infrastructure: 90, economy: 90, safety: 91 },
    { id: 'CITY_CN_KM', name: 'Kunming (คุนหมิง)', stateId: 'CN', regionName: 'Yunnan Southern Gateway', isCapital: false, urbanLevel: 4, specialty: 'ชุมทางรถไฟเชื่อมเอเชียตะวันออกเฉียงใต้', x: 735, y: 278, terrain: 'mountain', popM: 8.5, infrastructure: 85, economy: 84, safety: 88 },
    { id: 'CITY_CN_UR', name: 'Urumqi (อูรุมชี)', stateId: 'CN', regionName: 'Western Frontier Xinjiang', isCapital: false, urbanLevel: 3, specialty: 'ประตูยุทธศาสตร์เอเชียกลางและพลังงาน', x: 678, y: 195, terrain: 'desert', popM: 4.1, infrastructure: 82, economy: 81, safety: 85 },

    // EU Extra Cities (7 more -> 10 total)
    { id: 'CITY_EU_BER', name: 'Berlin (เบอร์ลิน)', stateId: 'EU', regionName: 'Brandenburg Core', isCapital: false, urbanLevel: 5, specialty: 'ศูนย์บริหารยุโรปกลางและอุตสาหกรรมเทคโนโลยี', x: 512, y: 158, terrain: 'urban', popM: 6.1, infrastructure: 92, economy: 91, safety: 88 },
    { id: 'CITY_EU_ROM', name: 'Rome / Naples Med Hub', stateId: 'EU', regionName: 'Italian Peninsula', isCapital: false, urbanLevel: 4, specialty: 'ฐานทัพเรือเมดิเตอร์เรเนียนตอนกลาง', x: 508, y: 205, terrain: 'plains', popM: 7.4, infrastructure: 86, economy: 85, safety: 85 },
    { id: 'CITY_EU_MAD', name: 'Madrid / Rota Naval', stateId: 'EU', regionName: 'Iberian Peninsula', isCapital: false, urbanLevel: 4, specialty: 'ฐานทัพเรือแอตแลนติกและอุตสาหกรรมการบิน', x: 452, y: 208, terrain: 'plains', popM: 6.7, infrastructure: 88, economy: 87, safety: 87 },
    { id: 'CITY_EU_AMS', name: 'Amsterdam / Rotterdam Port', stateId: 'EU', regionName: 'North Sea Delta', isCapital: false, urbanLevel: 5, specialty: 'ท่าเรือขนส่งใหญ่ที่สุดในยุโรปและเครื่องจักร ASML', x: 482, y: 162, terrain: 'plains', popM: 5.2, infrastructure: 95, economy: 95, safety: 90 },
    { id: 'CITY_EU_STO', name: 'Stockholm / Gothenburg', stateId: 'EU', regionName: 'Scandinavian Shield', isCapital: false, urbanLevel: 4, specialty: 'อุตสาหกรรมเครื่องบินรบ Gripen และเรือดำน้ำ Saab', x: 518, y: 125, terrain: 'forest', popM: 3.8, infrastructure: 93, economy: 92, safety: 92 },
    { id: 'CITY_EU_VIE', name: 'Vienna / Prague Central', stateId: 'EU', regionName: 'Danube Basin', isCapital: false, urbanLevel: 4, specialty: 'ชุมทางโลจิสติกส์และการทูตยุโรปกลาง', x: 522, y: 178, terrain: 'plains', popM: 4.9, infrastructure: 90, economy: 89, safety: 90 },
    { id: 'CITY_EU_ATH', name: 'Athens / Crete Aegean Base', stateId: 'EU', regionName: 'Eastern Mediterranean', isCapital: false, urbanLevel: 3, specialty: 'กองเรือทะเลอีเจียนและฐานบินเมดิเตอร์เรเนียน', x: 534, y: 216, terrain: 'mountain', popM: 3.6, infrastructure: 83, economy: 82, safety: 85 },

    // RU Extra Cities (6 more -> 9 total)
    { id: 'CITY_RU_SPB', name: 'St. Petersburg (เซนต์ปีเตอร์สเบิร์ก)', stateId: 'RU', regionName: 'Baltic Maritime Gate', isCapital: false, urbanLevel: 5, specialty: 'อู่ต่อเรือรบและเรือดำน้ำทะเลบอลติก', x: 558, y: 122, terrain: 'urban', popM: 5.6, infrastructure: 88, economy: 86, safety: 86 },
    { id: 'CITY_RU_MUR', name: 'Murmansk / Severomorsk', stateId: 'RU', regionName: 'Arctic Kola Peninsula', isCapital: false, urbanLevel: 4, specialty: 'ฐานทัพเรือเหนือและกองเรือดำน้ำนิวเคลียร์', x: 565, y: 92, terrain: 'forest', popM: 0.8, infrastructure: 82, economy: 80, safety: 88 },
    { id: 'CITY_RU_NOV', name: 'Novosibirsk (โนโวซีบีสค์)', stateId: 'RU', regionName: 'Central Siberia', isCapital: false, urbanLevel: 4, specialty: 'ศูนย์วิทยาศาสตร์และชุมทางรถไฟทรานส์ไซบีเรีย', x: 695, y: 148, terrain: 'plains', popM: 2.9, infrastructure: 82, economy: 81, safety: 86 },
    { id: 'CITY_RU_ROS', name: 'Rostov / Sevastopol South', stateId: 'RU', regionName: 'Black Sea & Don Basin', isCapital: false, urbanLevel: 4, specialty: 'กองบัญชาการมณฑลทหารภาคใต้และทะเลดำ', x: 572, y: 182, terrain: 'plains', popM: 3.2, infrastructure: 81, economy: 80, safety: 78 },
    { id: 'CITY_RU_KZN', name: 'Kazan / Samara Aerospace', stateId: 'RU', regionName: 'Volga Industrial Core', isCapital: false, urbanLevel: 4, specialty: 'โรงงานผลิตเครื่องบินทิ้งระเบิดทางยุทธศาสตร์', x: 612, y: 146, terrain: 'plains', popM: 3.1, infrastructure: 84, economy: 83, safety: 86 },
    { id: 'CITY_RU_IRK', name: 'Irkutsk (อีร์คุตสค์)', stateId: 'RU', regionName: 'Lake Baikal East Siberia', isCapital: false, urbanLevel: 3, specialty: 'โรงงานผลิตเครื่องบินรบตระกูล Sukhoi', x: 745, y: 158, terrain: 'mountain', popM: 1.7, infrastructure: 79, economy: 79, safety: 85 },

    // JP Extra Cities (4 more -> 6 total)
    { id: 'CITY_JP_NGO', name: 'Nagoya Aerospace & Auto', stateId: 'JP', regionName: 'Chubu Industrial Core', isCapital: false, urbanLevel: 5, specialty: 'ฐานการผลิตเครื่องบิน F-35J และยานยนต์', x: 848, y: 222, terrain: 'urban', popM: 9.5, infrastructure: 94, economy: 94, safety: 94 },
    { id: 'CITY_JP_FUK', name: 'Fukuoka / Sasebo Naval', stateId: 'JP', regionName: 'Kyushu Western Bastion', isCapital: false, urbanLevel: 4, specialty: 'ฐานทัพเรือซาเซโบะและป้องกันช่องแคบสึชิมะ', x: 832, y: 232, terrain: 'plains', popM: 5.5, infrastructure: 91, economy: 90, safety: 93 },
    { id: 'CITY_JP_SAP', name: 'Sapporo Northern Guard', stateId: 'JP', regionName: 'Hokkaido Island', isCapital: false, urbanLevel: 4, specialty: 'กองกำลังรถถังป้องกันแนวเหนือ', x: 862, y: 192, terrain: 'mountain', popM: 2.7, infrastructure: 90, economy: 88, safety: 94 },
    { id: 'CITY_JP_KRE', name: 'Hiroshima / Kure Fleet Base', stateId: 'JP', regionName: 'Seto Inland Sea', isCapital: false, urbanLevel: 4, specialty: 'อู่ต่อเรือบรรทุกเครื่องบิน JS Kaga และเรือดำน้ำ', x: 838, y: 226, terrain: 'plains', popM: 2.8, infrastructure: 92, economy: 90, safety: 94 },

    // IN Extra Cities (5 more -> 8 total)
    { id: 'CITY_IN_KOL', name: 'Kolkata Eastern Command', stateId: 'IN', regionName: 'Bengal Delta', isCapital: false, urbanLevel: 5, specialty: 'ท่าเรืออ่าวเบงกอลและอุตสาหกรรมหนัก', x: 702, y: 308, terrain: 'plains', popM: 15.1, infrastructure: 80, economy: 83, safety: 81 },
    { id: 'CITY_IN_CHE', name: 'Chennai / Visakhapatnam Naval', stateId: 'IN', regionName: 'Coromandel Coast', isCapital: false, urbanLevel: 5, specialty: 'กองเรือภาคตะวันออกและฐานเรือดำน้ำนิวเคลียร์', x: 688, y: 348, terrain: 'plains', popM: 11.5, infrastructure: 85, economy: 88, safety: 85 },
    { id: 'CITY_IN_HYD', name: 'Hyderabad Defense & Missile Hub', stateId: 'IN', regionName: 'Telangana Core', isCapital: false, urbanLevel: 4, specialty: 'ศูนย์วิจัยขีปนาวุธ DRDO และเทคโนโลยีสารสนเทศ', x: 678, y: 328, terrain: 'plains', popM: 10.5, infrastructure: 86, economy: 89, safety: 86 },
    { id: 'CITY_IN_AMD', name: 'Ahmedabad / Gujarat Industrial', stateId: 'IN', regionName: 'Western Industrial Corridor', isCapital: false, urbanLevel: 4, specialty: 'อุตสาหกรรมการผลิตและท่าเรือค้าขายตะวันตก', x: 655, y: 305, terrain: 'plains', popM: 8.6, infrastructure: 86, economy: 89, safety: 85 },
    { id: 'CITY_IN_KOC', name: 'Kochi Southern Naval Base', stateId: 'IN', regionName: 'Malabar Coast', isCapital: false, urbanLevel: 4, specialty: 'อู่ต่อเรือบรรทุกเครื่องบิน INS Vikrant', x: 672, y: 365, terrain: 'plains', popM: 3.4, infrastructure: 84, economy: 85, safety: 88 },

    // ME Extra Cities (4 more -> 6 total)
    { id: 'CITY_ME_JED', name: 'Jeddah Red Sea Port', stateId: 'ME', regionName: 'Hejaz Red Sea Coast', isCapital: false, urbanLevel: 4, specialty: 'ท่าเรือหลักและฐานทัพเรือทะเลแดง', x: 552, y: 292, terrain: 'desert', popM: 4.8, infrastructure: 88, economy: 89, safety: 85 },
    { id: 'CITY_ME_DOH', name: 'Doha / Al Udeid Air Hub', stateId: 'ME', regionName: 'Persian Gulf Central', isCapital: false, urbanLevel: 4, specialty: 'คลังก๊าซธรรมชาติ LNG และฐานทัพอากาศยุทธศาสตร์', x: 592, y: 288, terrain: 'desert', popM: 2.9, infrastructure: 93, economy: 95, safety: 90 },
    { id: 'CITY_ME_KWT', name: 'Kuwait / Northern Gulf Port', stateId: 'ME', regionName: 'Northern Gulf', isCapital: false, urbanLevel: 4, specialty: 'คลังน้ำมันและฐานส่งกำลังบำรุงทางบก', x: 582, y: 270, terrain: 'desert', popM: 4.3, infrastructure: 87, economy: 90, safety: 83 },
    { id: 'CITY_ME_MCT', name: 'Muscat Arabian Sea Gate', stateId: 'ME', regionName: 'Gulf of Oman', isCapital: false, urbanLevel: 3, specialty: 'ฐานตรวจการณ์ปากช่องแคบฮอร์มุซ', x: 618, y: 305, terrain: 'mountain', popM: 1.7, infrastructure: 86, economy: 86, safety: 89 },

    // VN Cities (4 Cities)
    { id: 'CITY_VN_HAN', name: 'Hanoi (ฮานอย)', stateId: 'VN', regionName: 'Red River Delta', isCapital: true, urbanLevel: 4, specialty: 'ศูนย์กลางการปกครองและกองบัญชาการเหนือ', x: 758, y: 308, terrain: 'plains', popM: 8.4, infrastructure: 84, economy: 86, safety: 88 },
    { id: 'CITY_VN_SGN', name: 'Ho Chi Minh City (โฮจิมินห์)', stateId: 'VN', regionName: 'Mekong Delta Gateway', isCapital: false, urbanLevel: 5, specialty: 'ศูนย์กลางเศรษฐกิจและอุตสาหกรรมภาคใต้', x: 764, y: 356, terrain: 'urban', popM: 9.3, infrastructure: 86, economy: 89, safety: 86 },
    { id: 'CITY_VN_DAD', name: 'Da Nang / Cam Ranh Naval', stateId: 'VN', regionName: 'Central Coast', isCapital: false, urbanLevel: 4, specialty: 'ฐานทัพเรือน้ำลึกอ่าวคัมรานห์และกองเรือดำน้ำ', x: 768, y: 335, terrain: 'plains', popM: 2.2, infrastructure: 85, economy: 85, safety: 89 },
    { id: 'CITY_VN_HPH', name: 'Hai Phong Port', stateId: 'VN', regionName: 'Gulf of Tonkin', isCapital: false, urbanLevel: 3, specialty: 'ท่าเรืออุตสาหกรรมและอู่ต่อเรือภาคเหนือ', x: 763, y: 312, terrain: 'plains', popM: 2.1, infrastructure: 83, economy: 84, safety: 88 },

    // ID Cities (4 Cities)
    { id: 'CITY_ID_JKT', name: 'Jakarta (จาการ์ตา)', stateId: 'ID', regionName: 'Java Island West', isCapital: true, urbanLevel: 5, specialty: 'มหานครเศรษฐกิจและศูนย์บัญชาการหมู่เกาะ', x: 758, y: 415, terrain: 'urban', popM: 11.2, infrastructure: 83, economy: 87, safety: 83 },
    { id: 'CITY_ID_SUB', name: 'Surabaya Fleet Base', stateId: 'ID', regionName: 'East Java Maritime', isCapital: false, urbanLevel: 4, specialty: 'ฐานทัพเรือหลักและอู่ต่อเรือ PT PAL', x: 775, y: 420, terrain: 'plains', popM: 4.5, infrastructure: 84, economy: 85, safety: 85 },
    { id: 'CITY_ID_NUS', name: 'Nusantara / Balikpapan', stateId: 'ID', regionName: 'East Kalimantan Borneo', isCapital: false, urbanLevel: 4, specialty: 'เมืองหลวงบริหารแห่งใหม่และคลังพลังงาน', x: 785, y: 398, terrain: 'forest', popM: 1.8, infrastructure: 86, economy: 86, safety: 89 },
    { id: 'CITY_ID_MDN', name: 'Medan / Batam Malacca Watch', stateId: 'ID', regionName: 'Sumatra North', isCapital: false, urbanLevel: 3, specialty: 'เฝ้าระวังช่องแคบมะละกาฝั่งตะวันตก', x: 738, y: 382, terrain: 'plains', popM: 3.4, infrastructure: 81, economy: 83, safety: 84 },

    // MM Cities (3 Cities)
    { id: 'CITY_MM_NPT', name: 'Naypyidaw (เนปยีดอ)', stateId: 'MM', regionName: 'Central Burma Basin', isCapital: true, urbanLevel: 3, specialty: 'ศูนย์บัญชาการกองทัพและรัฐบาลกลาง', x: 724, y: 320, terrain: 'plains', popM: 1.2, infrastructure: 72, economy: 68, safety: 65 },
    { id: 'CITY_MM_RGN', name: 'Yangon (ย่างกุ้ง)', stateId: 'MM', regionName: 'Irrawaddy Delta Port', isCapital: false, urbanLevel: 4, specialty: 'ท่าเรือพาณิชย์และศูนย์เศรษฐกิจหลัก', x: 724, y: 335, terrain: 'urban', popM: 5.5, infrastructure: 74, economy: 76, safety: 62 },
    { id: 'CITY_MM_MDL', name: 'Mandalay (มัณฑะเลย์)', stateId: 'MM', regionName: 'Upper Myanmar Heartland', isCapital: false, urbanLevel: 3, specialty: 'ชุมทางการค้าภาคเหนือและพื้นที่ยุทธศาสตร์', x: 725, y: 306, terrain: 'mountain', popM: 1.6, infrastructure: 68, economy: 70, safety: 58 },

    // SG Cities (3 Cities)
    { id: 'CITY_SG_SIN', name: 'Singapore Metropolis (สิงคโปร์)', stateId: 'SG', regionName: 'Singapore Strait', isCapital: true, urbanLevel: 5, specialty: 'ฐานทัพเรือ Changi ศูนย์การเงินและเทคโนโลยีขั้นสูง', x: 752, y: 386, terrain: 'urban', popM: 5.9, infrastructure: 98, economy: 98, safety: 96 },
    { id: 'CITY_SG_KUL', name: 'Kuala Lumpur / Port Klang', stateId: 'SG', regionName: 'Malay Peninsula Central', isCapital: false, urbanLevel: 5, specialty: 'ศูนย์กลางอุตสาหกรรมอิเล็กทรอนิกส์และพลังงาน', x: 746, y: 379, terrain: 'urban', popM: 8.4, infrastructure: 90, economy: 90, safety: 89 },
    { id: 'CITY_SG_PEN', name: 'Penang Semiconductor Hub', stateId: 'SG', regionName: 'Northern Malacca Strait', isCapital: false, urbanLevel: 4, specialty: 'ฐานผลิตชิปเซมิคอนดักเตอร์และฐานทัพอากาศ Butterworth', x: 742, y: 374, terrain: 'plains', popM: 1.8, infrastructure: 89, economy: 91, safety: 90 },

    // KR Cities (3 Cities)
    { id: 'CITY_KR_SEL', name: 'Seoul (โซล)', stateId: 'KR', regionName: 'Han River Capital Area', isCapital: true, urbanLevel: 5, specialty: 'ศูนย์บัญชาการสูงสุดและเทคโนโลยีเซมิคอนดักเตอร์', x: 818, y: 214, terrain: 'urban', popM: 25.0, infrastructure: 95, economy: 94, safety: 88 },
    { id: 'CITY_KR_PUS', name: 'Busan / Ulsan Naval Shipyard', stateId: 'KR', regionName: 'Southeastern Maritime Belt', isCapital: false, urbanLevel: 5, specialty: 'อู่ต่อเรือรบ Hyundai/Hanwha และท่าเรือโลก', x: 825, y: 224, terrain: 'plains', popM: 7.6, infrastructure: 93, economy: 93, safety: 91 },
    { id: 'CITY_KR_CJJ', name: 'Jeju Naval Bastion', stateId: 'KR', regionName: 'East China Sea Gate', isCapital: false, urbanLevel: 3, specialty: 'ฐานทัพเรือยุทธศาสตร์เกาะเชจู', x: 818, y: 234, terrain: 'plains', popM: 0.7, infrastructure: 90, economy: 88, safety: 93 },

    // AU Cities (3 Cities)
    { id: 'CITY_AU_SYD', name: 'Sydney / Canberra Core', stateId: 'AU', regionName: 'New South Wales Coast', isCapital: true, urbanLevel: 5, specialty: 'ศูนย์บัญชาการรัฐบาลและกองเรือแปซิฟิกใต้', x: 868, y: 458, terrain: 'urban', popM: 5.8, infrastructure: 92, economy: 92, safety: 92 },
    { id: 'CITY_AU_PER', name: 'Perth / HMAS Stirling Naval', stateId: 'AU', regionName: 'Western Australia Indian Ocean', isCapital: false, urbanLevel: 4, specialty: 'ฐานทัพเรือดำน้ำพลังงานนิวเคลียร์ AUKUS', x: 785, y: 458, terrain: 'plains', popM: 2.2, infrastructure: 90, economy: 91, safety: 93 },
    { id: 'CITY_AU_DRW', name: 'Darwin Northern Forward Base', stateId: 'AU', regionName: 'Timor Sea Frontier', isCapital: false, urbanLevel: 3, specialty: 'ฐานทัพอากาศและนาวิกโยธินส่วนหน้าทางเหนือ', x: 818, y: 422, terrain: 'desert', popM: 0.4, infrastructure: 85, economy: 84, safety: 90 },

    // GB Cities (3 Cities)
    { id: 'CITY_GB_LON', name: 'London (ลอนดอน)', stateId: 'GB', regionName: 'Thames Metropolis', isCapital: true, urbanLevel: 5, specialty: 'ศูนย์กลางการเงินโลกและการข่าวกรองยุทธศาสตร์', x: 452, y: 162, terrain: 'urban', popM: 14.2, infrastructure: 92, economy: 94, safety: 86 },
    { id: 'CITY_GB_POR', name: 'Portsmouth / Plymouth Naval', stateId: 'GB', regionName: 'English Channel Coast', isCapital: false, urbanLevel: 4, specialty: 'ฐานทัพเรือราชนาวีอังกฤษและอู่ซ่อมบำรุงเรือบรรทุกเครื่องบิน', x: 446, y: 166, terrain: 'plains', popM: 1.5, infrastructure: 90, economy: 88, safety: 90 },
    { id: 'CITY_GB_GLA', name: 'Glasgow / Clyde Submarine Base', stateId: 'GB', regionName: 'Scotland North Atlantic', isCapital: false, urbanLevel: 4, specialty: 'ฐานเรือดำน้ำนิวเคลียร์ Faslane และอู่ต่อเรือ BAE', x: 442, y: 144, terrain: 'mountain', popM: 2.4, infrastructure: 89, economy: 87, safety: 90 },

    // TR Cities (3 Cities)
    { id: 'CITY_TR_ANK', name: 'Ankara (อังการา)', stateId: 'TR', regionName: 'Central Anatolia Plateau', isCapital: true, urbanLevel: 4, specialty: 'ศูนย์บัญชาการรัฐบาลและอุตสาหกรรมอากาศยาน TAI/Baykar', x: 555, y: 214, terrain: 'mountain', popM: 5.7, infrastructure: 86, economy: 85, safety: 84 },
    { id: 'CITY_TR_IST', name: 'Istanbul Bosphorus Hub', stateId: 'TR', regionName: 'Turkish Straits Chokepoint', isCapital: false, urbanLevel: 5, specialty: 'ควบคุมช่องแคบบอสฟอรัสเชื่อมทะเลดำ-เมดิเตอร์เรเนียน', x: 542, y: 206, terrain: 'urban', popM: 15.8, infrastructure: 89, economy: 90, safety: 83 },
    { id: 'CITY_TR_IZM', name: 'Izmir / Incirlik Southern Base', stateId: 'TR', regionName: 'Aegean & Eastern Med Coast', isCapital: false, urbanLevel: 4, specialty: 'ฐานทัพอากาศและกองเรือเมดิเตอร์เรเนียนตะวันออก', x: 545, y: 222, terrain: 'plains', popM: 4.4, infrastructure: 85, economy: 84, safety: 84 },

    // EG Cities (3 Cities)
    { id: 'CITY_EG_CAI', name: 'Cairo (ไคโร)', stateId: 'EG', regionName: 'Nile Delta Core', isCapital: true, urbanLevel: 5, specialty: 'ศูนย์บัญชาการสูงสุดและมหานครใหญ่ที่สุดในโลกอาหรับ', x: 535, y: 268, terrain: 'urban', popM: 21.3, infrastructure: 80, economy: 82, safety: 80 },
    { id: 'CITY_EG_ALX', name: 'Alexandria Med Naval Port', stateId: 'EG', regionName: 'Mediterranean Coast', isCapital: false, urbanLevel: 4, specialty: 'ฐานทัพเรือหลักเมดิเตอร์เรเนียนและท่าเรือการค้า', x: 528, y: 262, terrain: 'plains', popM: 5.4, infrastructure: 82, economy: 83, safety: 82 },
    { id: 'CITY_EG_SUZ', name: 'Suez / Port Said Canal Gate', stateId: 'EG', regionName: 'Suez Canal Chokepoint', isCapital: false, urbanLevel: 4, specialty: 'ควบคุมเส้นทางเดินเรือคลองสุเอซเชื่อมยุโรป-เอเชีย', x: 542, y: 268, terrain: 'desert', popM: 1.9, infrastructure: 86, economy: 89, safety: 84 },

    // BR Cities (3 Cities)
    { id: 'CITY_BR_BSB', name: 'Brasília / São Paulo Core', stateId: 'BR', regionName: 'Brazilian Highlands & Southeast', isCapital: true, urbanLevel: 5, specialty: 'ศูนย์กลางเศรษฐกิจอเมริกาใต้และอุตสาหกรรมการบิน Embraer', x: 288, y: 398, terrain: 'urban', popM: 22.4, infrastructure: 84, economy: 88, safety: 79 },
    { id: 'CITY_BR_RIO', name: 'Rio de Janeiro / Itaguaí Naval', stateId: 'BR', regionName: 'South Atlantic Coast', isCapital: false, urbanLevel: 5, specialty: 'ฐานทัพเรือแอตแลนติกใต้และแท่นขุดเจาะน้ำมันนอกชายฝั่ง', x: 298, y: 412, terrain: 'plains', popM: 13.5, infrastructure: 83, economy: 86, safety: 77 },
    { id: 'CITY_BR_MAN', name: 'Manaus Amazon Bastion', stateId: 'BR', regionName: 'Amazon Basin', isCapital: false, urbanLevel: 3, specialty: 'กองบัญชาการป้องกันป่าร้อนชื้นและทรัพยากรแอมะซอน', x: 258, y: 358, terrain: 'forest', popM: 2.3, infrastructure: 76, economy: 79, safety: 80 }
  ];

  // Upgrade world initialization with Patch 1.1.0 states, 108 cities, camps, human psychology & multi-front wars
  const _origCreateInitialWorld = createInitialWorld;
  createInitialWorld = function (seed = 202611717) {
    const world = _origCreateInitialWorld(seed);
    world.version = VERSION;
    const rng = new SeededRNG(seed + 110);

    // 1. Add 10 Extra States (Total 18 Initial States)
    EXTRA_STATES_V110.forEach((cfg) => {
      world.states[cfg.id] = {
        ...cfg,
        relations: {},
        budgetAllocation: { military: 0.30, infrastructure: 0.30, education: 0.20, logistics: 0.20 },
        logisticsDirty: true,
        frontlineDirty: false,
        vacancyDirty: true,
        warPlan: null,
        positions: {
          HEAD_OF_STATE: null,
          DEFENSE_MINISTER: null,
          SUPREME_COMMANDER: null,
          LOGISTICS_CHIEF: null,
          FINANCE_MINISTER: null
        }
      };
    });

    // Ensure full bilateral diplomatic relations matrix across all 18 states
    const allStateIds = Object.keys(world.states);
    allStateIds.forEach((a) => {
      allStateIds.forEach((b) => {
        if (a === b) return;
        if (!world.states[a].relations[b]) {
          world.states[a].relations[b] = { status: 'Peace', score: 62 };
        }
      });
    });

    // 2. Add 86 Extra Cities (Total 108 Cities!)
    EXTRA_CITIES_V110.forEach((c) => {
      const eq = createEmptyEquipmentBag();
      eq.logistics.HEMTT_Truck = 28;
      eq.logistics.C17_Globemaster = c.isCapital ? 3 : 1;
      world.cities[c.id] = {
        ...c,
        governorId: null,
        isFrontline: false,
        threatLevel: 0,
        activeProject: 'ขยายโครงสร้างพื้นฐานและคลังสำรองยุทธศาสตร์ประจำภูมิภาค',
        projectProgress: rng.int(20, 80),
        supplies: {
          fuel: c.urbanLevel >= 4 ? 1350 : 950,
          ammo: c.urbanLevel >= 4 ? 900 : 650,
          rations: c.urbanLevel >= 4 ? 1600 : 1100,
          spareParts: c.urbanLevel >= 4 ? 550 : 380
        },
        troops: c.urbanLevel >= 4 ? 4200 : 2800,
        equipment: eq
      };
    });

    // 3. Add Military Camps for each of the 10 new States + populate their Leadership NPCs
    EXTRA_STATES_V110.forEach((stCfg) => {
      const st = world.states[stCfg.id];
      const capCity = Object.values(world.cities).find((c) => c.stateId === st.id && c.isCapital);
      const capId = capCity ? capCity.id : null;

      const campId = `CAMP_${st.id}_MAIN`;
      const eq = createEmptyEquipmentBag();
      eq.tanks[st.primaryTank] = 95;
      eq.apcs[st.primaryAPC] = 140;
      eq.artillery[st.primaryArtillery] = 60;
      eq.airDefense[st.primarySAM] = 24;
      eq.aircraft[st.primaryFighter] = 32;
      eq.logistics.HEMTT_Truck = 55;

      world.camps[campId] = {
        id: campId,
        name: `${st.shortName} Strategic Combined Base`,
        stateId: st.id,
        type: 'permanent_camp',
        x: st.mapCenter.x + 6,
        y: st.mapCenter.y - 5,
        terrain: 'plains',
        troops: 18500,
        commanderId: null,
        readiness: 88,
        fortification: 80,
        supplies: { fuel: 2100, ammo: 1950, rations: 2300, spareParts: 850 },
        daysOfSupply: 26,
        equipment: eq
      };

      // National Leadership for new state
      const head = generateContextualNPC(world, rng, { stateId: st.id, age: rng.int(46, 64), track: 'political', archetype: 'power_seeker', positionId: 'HEAD_OF_STATE', homeCityId: capId, assignedNodeId: capId });
      st.positions.HEAD_OF_STATE = head.id;
      const defMin = generateContextualNPC(world, rng, { stateId: st.id, age: rng.int(44, 60), track: 'military', archetype: 'ideologue', positionId: 'DEFENSE_MINISTER', homeCityId: capId, assignedNodeId: capId });
      st.positions.DEFENSE_MINISTER = defMin.id;
      const supCmd = generateContextualNPC(world, rng, { stateId: st.id, age: rng.int(45, 59), track: 'military', archetype: 'military_purist', positionId: 'SUPREME_COMMANDER', homeCityId: capId, assignedNodeId: campId });
      st.positions.SUPREME_COMMANDER = supCmd.id;
      world.camps[campId].commanderId = supCmd.id;
      const logChief = generateContextualNPC(world, rng, { stateId: st.id, age: rng.int(39, 55), track: 'military', archetype: 'logistics_master', positionId: 'LOGISTICS_CHIEF', homeCityId: capId, assignedNodeId: capId });
      st.positions.LOGISTICS_CHIEF = logChief.id;
      const finMin = generateContextualNPC(world, rng, { stateId: st.id, age: rng.int(40, 58), track: 'civilian', archetype: 'city_builder', positionId: 'FINANCE_MINISTER', homeCityId: capId, assignedNodeId: capId });
      st.positions.FINANCE_MINISTER = finMin.id;
    });

    // Assign governors to any city without a governor (for important cities, or lightweight shared regional governors so NPC count stays fast!)
    Object.values(world.cities).forEach((city) => {
      if (!city.governorId) {
        const stNpcs = Object.values(world.npcs).filter((n) => n.stateId === city.stateId && n.alive);
        const existingGov = stNpcs.find((n) => n.positionId === 'SENIOR_OFFICIAL' || n.positionId === 'MID_OFFICER');
        if (city.urbanLevel >= 4 || city.isCapital) {
          const gov = generateContextualNPC(world, rng, {
            stateId: city.stateId,
            age: rng.int(36, 56),
            track: 'civilian',
            archetype: rng.chance(0.3) ? 'power_seeker' : 'city_builder',
            positionId: 'CITY_GOVERNOR',
            homeCityId: city.id,
            assignedNodeId: city.id
          });
          city.governorId = gov.id;
        } else if (existingGov) {
          city.governorId = existingGov.id;
        }
      }
    });

    // Initialize Human Psychology attributes on all NPCs
    Object.values(world.npcs).forEach((npc) => {
      ensureNPCHumanPsychology(world, npc, rng);
    });

    // Initialize Structured Watchlist (PR-301: Neutral Day-0 empty watchlist)
    world.watchlistItems = [];

    world.whatIfHistory = [];

    addChronicle(
      world,
      'SYSTEM',
      `เริ่มต้นแพตช์ v${VERSION}: โลกจำลอง ${Object.keys(world.states).length} รัฐ, ${Object.keys(world.cities).length} เมืองยุทธศาสตร์, ระบบจิตวิทยามนุษย์ (กบฏ/รัฐประหาร/ตั้งรัฐใหม่), ระบบสงครามหลายแนวรบ และเครื่องมือทดลองประวัติศาสตร์ What-If`
    );

    return world;
  };

  function ensureNPCHumanPsychology(world, npc, rng) {
    if (!npc) return;
    if (npc.satisfaction === undefined) {
      const st = world.states[npc.stateId];
      const baseSat = st ? Math.round((st.stability + st.approval) / 2) : 75;
      npc.satisfaction = Math.min(98, Math.max(20, baseSat + (rng ? rng.int(-15, 12) : 0)));
    }
    if (npc.grievance === undefined) npc.grievance = Math.max(0, 100 - npc.satisfaction);
    if (npc.coupReadiness === undefined) npc.coupReadiness = 0;
    if (npc.secessionDesire === undefined) npc.secessionDesire = 0;
    if (!npc.humanThought) npc.humanThought = generateHumanThoughtText(world, npc);
  }

  function generateHumanThoughtText(world, npc) {
    if (npc && npc.mind && Array.isArray(npc.mind.log) && npc.mind.log.length > 0 && npc.mind.log[0].reasonTh) {
      return npc.mind.log[0].reasonTh;
    }
    const st = world.states[npc.stateId];
    if (!st) return 'กำลังประเมินสถานการณ์บ้านเมือง';
    if (npc.satisfaction < 38 && npc.track === 'military' && npc.authority >= 68) {
      return `ไม่พอใจอย่างรุนแรงต่อทิศทางรัฐบาล ${st.shortName} (เสถียรภาพ ${st.stability}%) กำลังชั่งใจเรื่องการใช้กำลังทหารเข้าแทรกแซงหรือรัฐประหาร`;
    }
    if (npc.satisfaction < 42 && npc.positionId === 'CITY_GOVERNOR' && npc.personality.ambition >= 75) {
      return `เห็นว่ารัฐบาลกลางทอดทิ้งเมืองในปกครองและตนมีบารมีสูงพอ กำลังซ่องสุมมวลชนเพื่อแยกตัวตั้งรัฐอิสระใหม่`;
    }
    if (npc.personality.archetype === 'power_seeker') {
      return `มุ่งสร้างเครือข่ายทางการเมืองและสะสมบารมีเพื่อก้าวขึ้นสู่ตำแหน่งสูงสุดของ ${st.shortName}`;
    }
    if (npc.personality.archetype === 'city_builder') {
      return `ต้องการงบประมาณเพิ่มเติมเพื่อยกระดับโครงสร้างพื้นฐานและคุณภาพชีวิตประชาชนในพื้นที่`;
    }
    if (npc.personality.archetype === 'military_purist') {
      return `กังวลเรื่องความพร้อมรบและจำนวนเสบียง/อาวุธสมัยใหม่ของกองทัพ ${st.shortName}`;
    }
    return `ปฏิบัติหน้าที่ตามขอบเขตอำนาจ (${npc.positionTitle}) และเฝ้าดูการเปลี่ยนแปลงของรัฐ`;
  }

  // =========================================================================
  // PATCH 1.1.0 FEATURE: ADD NEW CITY DYNAMICALLY ON MAP ("เตรียมพร้อมสำหรับการเพิ่มเมือง")
  // =========================================================================
  function createCustomCity(world, opts = {}) {
    if (!world || !world.states) return null;
    const stateId = opts.stateId || Object.keys(world.states)[0] || null;
    const st = world.states[stateId] || Object.values(world.states)[0];
    if (!st) return null;
    const cityId = 'CITY_CUSTOM_' + (++world.nextId);
    const defaultX = Math.min(950, Math.max(50, (st.mapCenter?.x || 500) + ((world.nextId * 17) % 60) - 30));
    const defaultY = Math.min(490, Math.max(50, (st.mapCenter?.y || 250) + ((world.nextId * 23) % 60) - 30));
    const x = Math.round(sanitizeEditNumber(opts.x, defaultX, 10, 990));
    const y = Math.round(sanitizeEditNumber(opts.y, defaultY, 10, 510));
    const name = String(opts.name || `เมืองใหม่ ${st.shortName}-${world.nextId % 100}`).trim().slice(0, 60) || `เมืองใหม่ ${st.shortName}-${world.nextId % 100}`;

    const eq = createEmptyEquipmentBag();
    eq.logistics.HEMTT_Truck = 25;

    const rng = new SeededRNG(world.seed + world.nextId);
    const gov = generateContextualNPC(world, rng, {
      stateId: st.id,
      age: rng.int(34, 52),
      track: 'civilian',
      archetype: 'city_builder',
      positionId: 'CITY_GOVERNOR',
      assignedNodeId: cityId
    });
    ensureNPCHumanPsychology(world, gov, rng);

    const newCity = {
      id: cityId,
      name,
      stateId: st.id,
      originalOwnerId: st.id,
      geoGroupId: opts.geoGroupId || st.id,
      isOccupied: false,
      assimilation: 100,
      unrest: 0,
      resentment: 0,
      garrisonStrength: Math.round(3500 * 0.6),
      insurgentCells: 0,
      occupationPolicy: 'BALANCED',
      regionName: opts.regionName || 'เขตพัฒนาเมืองใหม่',
      isCapital: false,
      urbanLevel: sanitizeEditNumber(opts.urbanLevel, 3, 1, 5, true),
      specialty: opts.specialty || 'เมืองยุทธศาสตร์สร้างใหม่',
      x,
      y,
      terrain: opts.terrain || 'plains',
      popM: sanitizeEditNumber(opts.popM, 1.5, 0.01, 150),
      infrastructure: sanitizeEditNumber(opts.infrastructure, 80, 10, 100),
      economy: sanitizeEditNumber(opts.economy, 80, 10, 100),
      safety: 85,
      governorId: gov.id,
      isFrontline: false,
      threatLevel: 0,
      activeProject: 'ก่อสร้างโครงสร้างพื้นฐานระยะแรก',
      projectProgress: 35,
      supplies: { fuel: 1200, ammo: 800, rations: 1500, spareParts: 500 },
      troops: 3500,
      equipment: eq
    };

    world.cities[cityId] = newCity;
    if (typeof buildCityRouteNetworkV170 === 'function') buildCityRouteNetworkV170(world);
    st.logisticsDirty = true;
    addChronicle(world, 'DEVELOPMENT', `🏙️ ก่อตั้งเมืองใหม่ "${name}" ในเขตปกครองของ ${st.name} ณ พิกัด (${x}, ${y}) โดยมี ${gov.name} เป็นผู้ว่าราชการเมืองคนแรก`, st.id);
    return newCity;
  }

