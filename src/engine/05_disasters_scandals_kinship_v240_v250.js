  // =========================================================================
  // PATCH v2.4.0: LIVING DISASTERS, SCANDALS & DEFECTIONS (T4, T6, T7 + ADDENDUM)
  // =========================================================================

  const DISASTER_SEVERITY_LABELS_TH_V240 = [
    'ระดับ 1 (เฝ้าระวังเฉพาะจุด)',
    'ระดับ 2 (รุนแรงระดับจังหวัด)',
    'ระดับ 3 (ภัยพิบัติระดับภูมิภาค)',
    'ระดับ 4 (มหันตภัยระดับชาติ)',
    'ระดับ 5 (มหาวิปโยคระดับประวัติศาสตร์)'
  ];

  const DISASTER_PHASE_DURATIONS_V240 = {
    IMPACT: 1,
    RESCUE: 7,
    INTERNATIONAL_RESPONSE_START: 3,
    INTERNATIONAL_RESPONSE_END: 20,
    RELIEF_START: 8,
    RELIEF_END: 60,
    RECONSTRUCTION_START: 61,
    RECONSTRUCTION_END: 540,
    ANNIVERSARY_TICK: 365
  };

  const DISASTER_TYPES_V240 = [
    {
      id: 'EARTHQUAKE',
      labelTh: 'แผ่นดินไหวครั้งใหญ่',
      icon: '🌋',
      severityLabelsTh: DISASTER_SEVERITY_LABELS_TH_V240,
      regionWeights: { Japan: 5, EastAsia: 3, SoutheastAsia: 3, IndoPacific: 3, MiddleEast: 2, LatinAmerica: 3, Thailand: 1 },
      cityPicker: 'hazard',
      baseDeadFrac: [0.00002, 0.0001, 0.0005, 0.002, 0.008],
      baseDamagePctGDP: [0.05, 0.2, 0.6, 1.5, 3.5],
      phasesApplicable: ['IMPACT', 'RESCUE', 'RELIEF', 'RECONSTRUCTION', 'COMPLETE']
    },
    {
      id: 'STORM',
      labelTh: 'พายุหมุนเขตร้อนกำลังแรง',
      icon: '🌀',
      severityLabelsTh: DISASTER_SEVERITY_LABELS_TH_V240,
      regionWeights: { Japan: 4, EastAsia: 4, SoutheastAsia: 4, Thailand: 3, IndoPacific: 4, NorthAmerica: 3, LatinAmerica: 2, Oceania: 2 },
      cityPicker: 'coastal',
      baseDeadFrac: [0.00002, 0.0001, 0.0005, 0.002, 0.008],
      baseDamagePctGDP: [0.05, 0.2, 0.6, 1.5, 3.5],
      phasesApplicable: ['IMPACT', 'RESCUE', 'RELIEF', 'RECONSTRUCTION', 'COMPLETE']
    },
    {
      id: 'FLOOD',
      labelTh: 'มหาอุทกภัยและดินถล่ม',
      icon: '🌊',
      severityLabelsTh: DISASTER_SEVERITY_LABELS_TH_V240,
      regionWeights: { SoutheastAsia: 4, Thailand: 4, Europe: 2, Africa: 3, EastAsia: 3, IndoPacific: 3, LatinAmerica: 2 },
      cityPicker: 'coastal',
      baseDeadFrac: [0.00002, 0.0001, 0.0005, 0.002, 0.008],
      baseDamagePctGDP: [0.05, 0.2, 0.6, 1.5, 3.5],
      phasesApplicable: ['IMPACT', 'RESCUE', 'RELIEF', 'RECONSTRUCTION', 'COMPLETE']
    },
    {
      id: 'DROUGHT_FAMINE',
      labelTh: 'ภัยแล้งรุนแรงและวิกฤตขาดแคลนอาหาร',
      icon: '🏜️',
      severityLabelsTh: DISASTER_SEVERITY_LABELS_TH_V240,
      regionWeights: { Africa: 5, MiddleEast: 3, LatinAmerica: 2, Eurasia: 2, IndoPacific: 2, Oceania: 2 },
      cityPicker: 'agriculture',
      baseDeadFrac: [0.00002, 0.0001, 0.0005, 0.002, 0.008],
      baseDamagePctGDP: [0.05, 0.2, 0.6, 1.5, 3.5],
      phasesApplicable: ['IMPACT', 'RELIEF', 'RECONSTRUCTION', 'COMPLETE']
    },
    {
      id: 'EPIDEMIC',
      labelTh: 'การระบาดของเชื้อไวรัสสายพันธุ์ใหม่',
      icon: '🦠',
      severityLabelsTh: DISASTER_SEVERITY_LABELS_TH_V240,
      regionWeights: { Thailand: 1, NorthAmerica: 1, EastAsia: 1, Eurasia: 1, Japan: 1, IndoPacific: 1, MiddleEast: 1, Europe: 1, SoutheastAsia: 1, LatinAmerica: 1, Africa: 1, Oceania: 1 },
      cityPicker: 'epidemic',
      baseDeadFrac: [0.00002, 0.0001, 0.0005, 0.002, 0.008],
      baseDamagePctGDP: [0.05, 0.2, 0.6, 1.5, 3.5],
      phasesApplicable: ['IMPACT', 'RESCUE', 'RELIEF', 'RECONSTRUCTION', 'COMPLETE']
    },
    {
      id: 'VOLCANO',
      labelTh: 'ภูเขาไฟปะทุรุนแรงและเถ้าถ่านปกคลุม',
      icon: '🗻',
      severityLabelsTh: DISASTER_SEVERITY_LABELS_TH_V240,
      regionWeights: { Japan: 3, IndoPacific: 4, LatinAmerica: 3, Oceania: 2, Europe: 1, Africa: 1, SoutheastAsia: 2 },
      cityPicker: 'hazard',
      baseDeadFrac: [0.00002, 0.0001, 0.0005, 0.002, 0.008],
      baseDamagePctGDP: [0.05, 0.2, 0.6, 1.5, 3.5],
      phasesApplicable: ['IMPACT', 'RESCUE', 'RELIEF', 'RECONSTRUCTION', 'COMPLETE']
    },
    {
      id: 'WILDFIRE',
      labelTh: 'ไฟป่าลุกลามขั้นวิกฤตและหมอกควันพิษ',
      icon: '🔥',
      severityLabelsTh: DISASTER_SEVERITY_LABELS_TH_V240,
      regionWeights: { NorthAmerica: 4, Oceania: 4, Europe: 2, Eurasia: 2, Africa: 2, LatinAmerica: 2 },
      cityPicker: 'hazard',
      baseDeadFrac: [0.00002, 0.0001, 0.0005, 0.002, 0.008],
      baseDamagePctGDP: [0.05, 0.2, 0.6, 1.5, 3.5],
      phasesApplicable: ['IMPACT', 'RESCUE', 'RELIEF', 'RECONSTRUCTION', 'COMPLETE']
    },
    {
      id: 'INDUSTRIAL_CATASTROPHE',
      labelTh: 'วินาศภัยทางอุตสาหกรรมและพลังงาน',
      icon: '☢️',
      severityLabelsTh: DISASTER_SEVERITY_LABELS_TH_V240,
      regionWeights: { Thailand: 1, NorthAmerica: 1, EastAsia: 1, Eurasia: 1, Japan: 1, IndoPacific: 1, MiddleEast: 1, Europe: 1, SoutheastAsia: 1, LatinAmerica: 1, Africa: 1, Oceania: 1 },
      cityPicker: 'industrial',
      baseDeadFrac: [0.00002, 0.0001, 0.0005, 0.002, 0.008],
      baseDamagePctGDP: [0.05, 0.2, 0.6, 1.5, 3.5],
      phasesApplicable: ['IMPACT', 'RESCUE', 'RELIEF', 'RECONSTRUCTION', 'COMPLETE']
    }
  ];

  // T4.7 Chronicle Templates (Minimums met & exceeded: IMPACT 3x8=24, RESCUE 6, GOV_RESPONSE 4x3=12, INTL_AID 6, AID_REFUSED 4, DISASTER_DIPLOMACY 4, RELIEF_RECOVERY 6, RECONSTRUCTION_COMPLETE 4, ANNIVERSARY 4, EPIDEMIC 6 per phase)
  const DISASTER_IMPACT_TEMPLATES_V240 = {
    EARTHQUAKE: [
      '🌋 [แผ่นดินไหวเขย่าขวัญ] เกิดเหตุ{typeLabel} ({sevLabel}) ศูนย์กลางใกล้เมือง {city} ของ {state} แรงสั่นสะเทือนทำให้อาคารและสะพานพังถล่ม มีผู้เสียชีวิตทันที {dead} ราย บาดเจ็บ {injured} ราย และประชาชนไร้ที่อยู่อาศัย {homelessK} พันคน ด้าน {leader} สั่งตั้งศูนย์บัญชาการกู้ภัยฉุกเฉินทันที',
      '🌋 [ธรณีพิโรธสะเทือนเมือง] เมือง {city} ใน {state} เผชิญ{typeLabel} ({sevLabel}) ระบบไฟฟ้าและคมนาคมถูกตัดขาด พบผู้เสียชีวิตแล้ว {dead} ราย บาดเจ็บ {injured} ราย และต้องอพยพผู้ไร้บ้านกว่า {homelessK} พันคน ขณะที่ผู้ว่าฯ และ {leader} เร่งระดมหน่วยกู้ภัยเข้าพื้นที่',
      '🌋 [วิกฤตแผ่นดินไหวรุนแรง] รอยเลื่อนใต้เมือง {city} ของ {state} ขยับตัวรุนแรงเกิดเป็น{typeLabel} ({sevLabel}) สร้างความเสียหายทางเศรษฐกิจประเมินเบื้องต้น ${damageB}B คร่าชีวิตประชาชน {dead} ราย บาดเจ็บ {injured} ราย และไร้บ้าน {homelessK} พันคน จน {leader} ต้องประกาศภาวะฉุกเฉิน'
    ],
    STORM: [
      '🌀 [พายุถล่มชายฝั่ง] {typeLabel} ({sevLabel}) พัดขึ้นฝั่งถล่มเมือง {city} ของ {state} ด้วยความเร็วลมทำลายล้าง ส่งผลให้มีผู้เสียชีวิต {dead} ราย บาดเจ็บ {injured} ราย และประชาชนไร้ที่พึ่ง {homelessK} พันคน ด้าน {leader} สั่งกองทัพและฝ่ายปกครองเร่งอพยพผู้ประสบภัย',
      '🌀 [คลื่นยักษ์และลมพายุทำลายล้าง] อิทธิพลของ{typeLabel} ({sevLabel}) ซัดถล่มท่าเรือและย่านชุมชนในเมือง {city} ({state}) เสียหายหนักมูลค่า ${damageB}B มีผู้เสียชีวิต {dead} ราย บาดเจ็บ {injured} ราย และไร้ที่อยู่อาศัย {homelessK} พันคน โดย {leader} ลงพื้นที่สั่งการกู้ภัยด้วยตนเอง',
      '🌀 [มหันตภัยพายุหมุนเขตร้อน] เมือง {city} แห่ง {state} ตกอยู่ในความมืดมิดหลัง{typeLabel} ({sevLabel}) พัดกระหน่ำอย่างหนัก ยอดผู้เสียชีวิตพุ่งแตะ {dead} ราย บาดเจ็บ {injured} ราย และไร้บ้าน {homelessK} พันคน ท่ามกลางคำสั่งระดมสรรพกำลังฉุกเฉินของ {leader}'
    ],
    FLOOD: [
      '🌊 [มหาอุทกภัยจมเมือง] มวลน้ำมหาศาลไหลบ่าเข้าท่วมเมือง {city} ของ {state} ในระดับ{sevLabel} นานนับสัปดาห์ คร่าชีวิตผู้คนไป {dead} ราย บาดเจ็บ {injured} ราย และทำให้ประชาชน {homelessK} พันคนไร้ที่อยู่อาศัย ด้าน {leader} สั่งเร่งระบายน้ำและส่งเรือท้องแบนเข้าช่วยเหลือ',
      '🌊 [น้ำป่าไหลหลากและดินถล่ม] เกิดเหตุ{typeLabel} ({sevLabel}) พัดตัดขาดเส้นทางคมนาคมในเมือง {city} ({state}) ความเสียหายพุ่งถึง ${damageB}B มีผู้เสียชีวิต {dead} ราย บาดเจ็บ {injured} ราย และผู้พลัดถิ่นไร้บ้าน {homelessK} พันคน ขณะที่ {leader} เรียกประชุม ครม. นัดพิเศษ',
      '🌊 [วิกฤตน้ำท่วมครั้งประวัติศาสตร์] ระดับน้ำในแม่น้ำสายหลักเอ่อล้นเข้าท่วมเขตเศรษฐกิจเมือง {city} ของ {state} ({sevLabel}) ส่งผลให้มีผู้เสียชีวิต {dead} ราย บาดเจ็บ {injured} ราย และไร้ที่อยู่อาศัยกว่า {homelessK} พันคน โดย {leader} สั่งเปิดคลังเสบียงสำรองช่วยเหลือทันที'
    ],
    DROUGHT_FAMINE: [
      '🏜️ [ภัยแล้งและวิกฤตอาหาร] พื้นที่เกษตรกรรมหลักรอบเมือง {city} ของ {state} เผชิญ{typeLabel} ({sevLabel}) แหล่งน้ำแห้งขอดและผลผลิตเสียหายมูลค่า ${damageB}B มีผู้เสียชีวิตจากความอดอยากและคลื่นความร้อน {dead} ราย ป่วยหนัก {injured} ราย และต้องอพยพหาอาหาร {homelessK} พันคน ด้าน {leader} สั่งปันส่วนอาหารฉุกเฉิน',
      '🏜️ [แผ่นดินแตกระแหงข้าวยากหมากแพง] {typeLabel} ({sevLabel}) ลุกลามหนักในเขตเมือง {city} ({state}) ส่งผลให้ปศุสัตว์และพืชผลพินาศ มีผู้เสียชีวิต {dead} ราย ล้มป่วย {injured} ราย และครอบครัวเกษตรกรไร้ที่พึ่ง {homelessK} พันคน จน {leader} ต้องสั่งนำเข้าธัญพืชเร่งด่วน',
      '🏜️ [วิกฤตขาดแคลนน้ำและธัญพืช] เมือง {city} ของ {state} ประสบ{typeLabel} ({sevLabel}) อย่างรุนแรง คลังอาหารสำรองลดฮวบ มีผู้เสียชีวิต {dead} ราย บาดเจ็บและขาดสารอาหาร {injured} ราย และผู้ไร้ที่อยู่อาศัย {homelessK} พันคน ท่ามกลางมาตรการรับมือฉุกเฉินของ {leader}'
    ],
    EPIDEMIC: [
      '🦠 [โรคระบาดสายพันธุ์ใหม่อุบัติ] พบการระบาดของ{typeLabel} ({sevLabel}) เริ่มต้นจากศูนย์กลางคมนาคมเมือง {city} ของ {state} มีผู้เสียชีวิตรายแรกๆ {dead} ราย ติดเชื้อและป่วยหนัก {injured} ราย และประชาชน {homelessK} พันคนต้องถูกกักกันฉุกเฉิน ด้าน {leader} สั่งยกระดับมาตรการสาธารณสุขสูงสุด',
      '🦠 [วิกฤตไวรัสระบาดฉับพลัน] โรงพยาบาลในเมือง {city} ({state}) ตึงมืออย่างหนักหลังเกิด{typeLabel} ({sevLabel}) คร่าชีวิตผู้ป่วยแล้ว {dead} ราย มีผู้มีอาการรุนแรง {injured} ราย และกระทบครัวเรือนกว่า {homelessK} พันคน ขณะที่ {leader} สั่งตั้งคณะทำงานควบคุมโรคและเร่งวิจัยวัคซีน',
      '🦠 [สัญญาณเตือนภัยโรคระบาด] เชื้อก่อโรคอุบัติใหม่แพร่กระจายอย่างรวดเร็วในเมือง {city} แห่ง {state} ({sevLabel}) สร้างความตื่นตระหนกและเสียหายทางเศรษฐกิจ ${damageB}B มีผู้เสียชีวิต {dead} ราย ป่วย {injured} ราย และได้รับผลกระทบ {homelessK} พันคน โดย {leader} แถลงการณ์ขอให้ประชาชนอยู่ในความสงบ'
    ],
    VOLCANO: [
      '🗻 [ภูเขาไฟระเบิดครั้งใหญ่] เกิดเหตุ{typeLabel} ({sevLabel}) ใกล้เมือง {city} ของ {state} ธารลาวาและเถ้าถ่านร้อนพวยพุ่งขึ้นสู่ชั้นบรรยากาศ คร่าชีวิตประชาชน {dead} ราย บาดเจ็บ {injured} ราย และต้องอพยพชาวเมือง {homelessK} พันคนออกจากรัศมีอันตรายตามคำสั่งของ {leader}',
      '🗻 [เถ้าภูเขาไฟปกคลุมแผ่นดิน] การปะทุระดับ {sevLabel} ของภูเขาไฟใกล้เมือง {city} ({state}) ทำให้ท้องฟ้ามืดมิดและเที่ยวบินทั้งหมดต้องยกเลิก ความเสียหายพุ่ง ${damageB}B มีผู้เสียชีวิต {dead} ราย บาดเจ็บ {injured} ราย และไร้บ้าน {homelessK} พันคน ด้าน {leader} ส่งกองทัพเข้าอพยพประชาชน',
      '🗻 [ธรณีพิโรธลาวาไหลบ่า] เมือง {city} แห่ง {state} สั่นสะเทือนจากการปะทุของ{typeLabel} ({sevLabel}) บ้านเรือนถูกเถ้าถ่านทับถม มีผู้เสียชีวิต {dead} ราย บาดเจ็บจากก๊าซพิษ {injured} ราย และไร้ที่อยู่อาศัย {homelessK} พันคน โดย {leader} สั่งตั้งเขตห้ามเข้าเด็ดขาด'
    ],
    WILDFIRE: [
      '🔥 [ไฟป่าเผาผลาญลุกลาม] คลื่นความร้อนและลมแรงโหมกระพือ{typeLabel} ({sevLabel}) เข้าประชิดเขตชุมชนเมือง {city} ของ {state} เผาทำลายบ้านเรือนและป่าไม้เสียหาย ${damageB}B มีผู้เสียชีวิต {dead} ราย สำลักควันและบาดเจ็บ {injured} ราย ไร้บ้าน {homelessK} พันคน ด้าน {leader} สั่งระดมฝูงบินโปรยน้ำสกัดไฟ',
      '🔥 [ทะเลเพลิงและหมอกควันพิษ] เมือง {city} ({state}) ปกคลุมด้วยควันไฟหนาทึบจาก{typeLabel} ({sevLabel}) ประชาชนกว่า {homelessK} พันคนต้องทิ้งบ้านเรือนหนีตาย มีผู้เสียชีวิตแล้ว {dead} ราย และบาดเจ็บ {injured} ราย ขณะที่ {leader} ประกาศเขตภัยพิบัติฉุกเฉิน',
      '🔥 [วิกฤตไฟป่าเหนือการควบคุม] แนวไฟป่าขนาดมหึมา ({sevLabel}) ลุกลามตัดผ่านสายส่งไฟฟ้าและชุมชนรอบเมือง {city} ของ {state} ส่งผลให้มีผู้เสียชีวิต {dead} ราย บาดเจ็บ {injured} ราย และไร้ที่อยู่อาศัย {homelessK} พันคน โดย {leader} สั่งระดมนักดับเพลิงจากทั่วประเทศเข้าสกัดกั้น'
    ],
    INDUSTRIAL_CATASTROPHE: [
      '☢️ [โศกนาฏกรรมอุตสาหกรรมครั้งใหญ่] เกิดเหตุ{typeLabel} ({sevLabel}) ในเขตนิคมของเมือง {city} แห่ง {state} แรงระเบิดและสารพิษรั่วไหลทำให้มีผู้เสียชีวิตทันที {dead} ราย บาดเจ็บ {injured} ราย และต้องอพยพชาวเมือง {homelessK} พันคน ด้าน {leader} สั่งปิดล้อมพื้นที่และตั้งกรรมการสอบสวนด่วน',
      '☢️ [วินาศภัยโครงสร้างพื้นฐานพลังงาน] อุบัติเหตุร้ายแรงระดับ {sevLabel} ({typeLabel}) ที่เมือง {city} ({state}) สร้างความเสียหายต่อห่วงโซ่อุปทานถึง ${damageB}B มีผู้เสียชีวิต {dead} ราย บาดเจ็บ {injured} ราย และไร้ที่อยู่อาศัย {homelessK} พันคน ขณะที่ {leader} สั่งหน่วยเคมีชีวภาพและกู้ภัยเข้าควบคุมสถานการณ์',
      '☢️ [วิกฤตสารเคมีและโรงงานระเบิด] เสียงระเบิดดังสนั่นหวั่นไหวจากเหตุ{typeLabel} ({sevLabel}) ณ เมือง {city} ของ {state} คร่าชีวิตคนงานและชาวบ้าน {dead} ราย บาดเจ็บ {injured} ราย และต้องอพยพ {homelessK} พันคน ท่ามกลางแรงกดดันให้ {leader} ออกมารับผิดชอบและเยียวยาผู้สูญเสีย'
    ]
  };

  const DISASTER_RESCUE_TEMPLATES_V240 = [
    '🚑 [ปฏิบัติการค้นหาและกู้ภัย 72 ชั่วโมงทอง] หน่วยกู้ภัยและกำลังทหารในเมือง {city} ของ {state} ระดมกำลังค้นหาผู้รอดชีวิตใต้ซากปรักหักพังจาก{typeLabel} ท่ามกลางยอดผู้เสียชีวิตสะสม {dead} ราย และผู้ไร้บ้าน {homelessK} พันคน โดยมี {leader} ติดตามสถานการณ์อย่างใกล้ชิด',
    '🚁 [เฮลิคอปเตอร์ลำเลียงผู้ประสบภัย] กองทัพ {state} ส่งฝูงบินเฮลิคอปเตอร์และชุดแพทย์เคลื่อนที่เร็วเข้าสู่เมือง {city} เพื่อช่วยเหลือผู้บาดเจ็บ {injured} รายจากเหตุ{typeLabel} ขณะที่ศูนย์พักพิงชั่วคราวเริ่มแออัดด้วยผู้อพยพกว่า {homelessK} พันคน',
    '⛺ [ตั้งโรงพยาบาลสนามและศูนย์พักพิง] ฝ่ายปกครองเมือง {city} ({state}) เร่งกางเต็นท์พักพิงและโรงครัวพระราชทาน/รัฐบาลเพื่อดูแลผู้ไร้ที่อยู่อาศัย {homelessK} พันคนจาก{typeLabel} แม้เส้นทางลำเลียงหลักยังได้รับความเสียหายมูลค่ากว่า ${damageB}B',
    '🔦 [กู้ภัยท่ามกลางความมืดและอาฟเตอร์ช็อก] เจ้าหน้าที่กู้ภัยในเมือง {city} ของ {state} ทำงานแข่งกับเวลาตลอดทั้งคืนเพื่อช่วยผู้ติดค้างจาก{typeLabel} (เสียชีวิตแล้ว {dead} ราย บาดเจ็บ {injured} ราย) ขณะที่ {leader} สั่งอนุมัติงบฉุกเฉินก้อนแรก',
    '📦 [ขบวนรถลำเลียงเวชภัณฑ์ฝ่าพื้นที่วิกฤต] ขบวนรถบรรทุกน้ำดื่ม อาหารแห้ง และเวชภัณฑ์เดินทางถึงเมือง {city} ({state}) เพื่อบรรเทาทุกข์ผู้ประสบภัย{typeLabel} จำนวน {homelessK} พันคน หลังโครงสร้างพื้นฐานเมืองเสียหายลงเหลือ {infraPct}%',
    '🛟 [ระดมอาสาสมัครและสุนัขค้นหา K9] ทีมกู้ภัยพิเศษและอาสาสมัครนับหมื่นคนกระจายกำลังทั่วเมือง {city} แห่ง {state} เพื่อช่วยเหลือผู้ประสบเหตุ{typeLabel} ท่ามกลางความเสียหายทางเศรษฐกิจที่พุ่งแตะ ${damageB}B'
  ];

  const DISASTER_GOV_RESPONSE_TEMPLATES_V240 = {
    RAPID: [
      '🏛️✅ [รัฐบาลรับมือฉับไวและโปร่งใส] การประเมินผลการรับมือ{typeLabel}ที่เมือง {city} ของ {state} ชี้ว่า รัฐมนตรี {minister} และผู้ว่าฯ {governor} บริหารจัดการได้อย่างยอดเยี่ยมด้วยคะแนน {score}/100 ({label}) ส่งผลให้คะแนนนิยมรัฐบาลปรับตัวสูงขึ้น',
      '🏛️🌟 [คำชื่นชมต่อศูนย์บัญชาการภัยพิบัติ] ประชาชนและสื่อมวลชนใน {state} ชื่นชมการทำงานของ {minister} และผู้ว่าฯ {governor} ในการกู้วิกฤต{typeLabel} ณ เมือง {city} ที่ทำคะแนนตอบสนองได้ถึง {score}/100 ({label}) ช่วยลดความสูญเสียซ้ำซ้อนได้อย่างเป็นรูปธรรม',
      '🏛️📈 [ต้นแบบการบริหารวิกฤตแห่งชาติ] ระบบเตือนภัยและการเบิกจ่ายงบเยียวยา{typeLabel}ที่เมือง {city} ({state}) ภายใต้การกำกับของ {minister} ได้รับคะแนนประเมินสูงถึง {score}/100 ({label}) สร้างความเชื่อมั่นให้แก่ประชาชนและนักลงทุน'
    ],
    STANDARD: [
      '🏛️📋 [การรับมือภัยพิบัติตามมาตรฐาน] คณะกรรมการประเมินผลการปฏิบัติงานรายงานว่า การช่วยเหลือผู้ประสบเหตุ{typeLabel}ที่เมือง {city} ของ {state} โดย {minister} และผู้ว่าฯ {governor} อยู่ในเกณฑ์ {score}/100 ({label}) แม้จะมีข้อจำกัดด้านคมนาคมในบางจุด',
      '🏛️⚖️ [ความคืบหน้าการเยียวยาตามลำดับขั้น] รัฐบาล {state} โดย {minister} ดำเนินการแจกจ่ายถุงยังชีพและซ่อมแซมสาธารณูปโภคในเมือง {city} หลังเหตุ{typeLabel} ได้คะแนนประเมิน {score}/100 ({label}) ประคองสถานการณ์ให้ค่อยๆ คลี่คลาย',
      '🏛️🔧 [ประสานงานกู้ภัยตามแผนแม่บท] หน่วยงานราชการในเมือง {city} ({state}) ภายใต้การนำของผู้ว่าฯ {governor} และ {minister} รับมือ{typeLabel}ด้วยคะแนน {score}/100 ({label}) ท่ามกลางความเสียหายมูลค่า ${damageB}B'
    ],
    DELAYED: [
      '🏛️⚠️ [เสียงวิจารณ์ความล่าช้าของภาครัฐ] ผู้ประสบภัย{typeLabel}ในเมือง {city} ของ {state} ออกมาร้องเรียนความล่าช้าและระบบราชการที่ซ้ำซ้อน ทำให้คะแนนการตอบสนองของ {minister} และผู้ว่าฯ {governor} ตกมาอยู่ที่ {score}/100 ({label})',
      '🏛️📉 [การประสานงานติดขัดหลังภัยพิบัติ] สื่อมวลชนใน {state} เปิดเผยปัญหาสิ่งของบรรเทาทุกข์ตกค้างและคำสั่งที่สับสนระหว่าง {minister} กับผู้ว่าฯ เมือง {city} ({governor}) ในเหตุ{typeLabel} จนได้คะแนนรับมือเพียง {score}/100 ({label})',
      '🏛️⏳ [ประชาชนรอความช่วยเหลือท่ามกลางวิกฤต] การกู้วิกฤต{typeLabel}ที่เมือง {city} ({state}) ประสบปัญหาขาดแคลนงบประมาณและเครื่องจักรหนัก ส่งผลให้คะแนนประเมินของ {minister} อยู่ที่ {score}/100 ({label}) และกดดันคะแนนนิยมรัฐบาลลดลง'
    ],
    FAILED: [
      '🏛️🚨 [ความล้มเหลวร้ายแรงในการจัดการภัยพิบัติ!] ประชาชนในเมือง {city} ของ {state} ลุกฮือประท้วงด้วยความโกรธแค้น หลังการรับมือ{typeLabel}ของ {minister} และผู้ว่าฯ {governor} ล้มเหลวอย่างสิ้นเชิงด้วยคะแนนเพียง {score}/100 ({label}) ทิ้งผู้ไร้บ้าน {homelessK} พันคนให้เผชิญชะตากรรมตามลำพัง',
      '🏛️🔥 [วิกฤตศรัทธาจากความไร้ประสิทธิภาพ] ความโกลาหลในการรับมือ{typeLabel} ณ เมือง {city} ({state}) ทำให้ยอดผู้เสียชีวิตพุ่งถึง {dead} ราย ขณะที่คะแนนตอบสนองของ {minister} และ {governor} ดิ่งลงเหลือ {score}/100 ({label}) จนเกิดกระแสเรียกร้องให้ตั้งกรรมการสอบสวนความผิด',
      '🏛️💥 [ระบบราชการอัมพาตท่ามกลางมหันตภัย] รายงานตรวจสอบชี้ว่าความบกพร่องของ {minister} และผู้ว่าฯ เมือง {city} ({governor}) ในเหตุ{typeLabel} ของ {state} ได้คะแนนเพียง {score}/100 ({label}) จุดชนวนการนัดหยุดงานประท้วงและข่าวฉาวการละเลยต่อหน้าที่'
    ]
  };

  const DISASTER_INTL_AID_TEMPLATES_V240 = [
    '🚑🤝 [ความช่วยเหลือนานาชาติหลั่งไหล] รัฐบาล {donor} อนุมัติงบและสิ่งของบรรเทาทุกข์มูลค่า ${amountB}B ({aidKind}) พร้อมทีมกู้ภัยส่งตรงถึงเมือง {city} เพื่อช่วย {victim} รับมือ{typeLabel} ยกระดับความสัมพันธ์ทวิภาคีอย่างมีนัยสำคัญ',
    '✈️📦 [สะพานอากาศมนุษยธรรมข้ามชาติ] เครื่องบินลำเลียงจาก {donor} ลงจอดที่สนามบินใกล้เมือง {city} ของ {victim} พร้อมเวชภัณฑ์และเงินสนับสนุน ${amountB}B ({aidKind}) สำหรับฟื้นฟูความเสียหายจาก{typeLabel}',
    '🌍💝 [น้ำใจมิตรประเทศยามวิกฤต] ผู้นำแห่ง {donor} ส่งสารแสดงความเสียใจและมอบแพ็กเกจช่วยเหลือฉุกเฉิน ${amountB}B ({aidKind}) ให้แก่ {victim} เพื่อเยียวยาผู้ประสบภัย{typeLabel}ในเมือง {city}',
    '🏥🛟 [ส่งทีมแพทย์สนามและเงินกู้ฟื้นฟู] {donor} จัดส่งหน่วยแพทย์ฉุกเฉินและวงเงินช่วยเหลือ ${amountB}B ({aidKind}) เข้าสมทบภารกิจกู้ภัย{typeLabel} ณ เมือง {city} ของ {victim} ช่วยลดภาระคลังที่เสียหายกว่า ${damageB}B',
    '🤝🕊️ [จับมือฝ่าวิกฤตธรรมชาติ] กระทรวงการต่างประเทศของ {donor} และ {victim} ลงนามบันทึกส่งมอบความช่วยเหลือ ${amountB}B ({aidKind}) เพื่อเร่งฟื้นฟูเมือง {city} จากเหตุ{typeLabel}',
    '🚢🏗️ [ขบวนเรือบรรเทาทุกข์และวัสดุก่อสร้าง] {donor} ส่งมอบความช่วยเหลือมูลค่า ${amountB}B ({aidKind}) แก่รัฐบาล {victim} สำหรับซ่อมแซมโครงสร้างพื้นฐานเมือง {city} ที่เสียหายหนักจาก{typeLabel}'
  ];

  const DISASTER_AID_REFUSED_TEMPLATES_V240 = [
    '🚫🏛️ [ปฏิเสธความช่วยเหลือจากต่างชาติ] ผู้นำ {leader} แห่ง {victim} ประกาศปฏิเสธข้อเสนอความช่วยเหลือมูลค่า ${amountB}B จาก {donor} ในเหตุ{typeLabel}ที่เมือง {city} โดยอ้างศักดิ์ศรีแห่งชาติและความกังวลด้านความมั่นคง',
    '🚫🛡️ [ศักดิ์ศรีเหนือความช่วยเหลือ] รัฐบาล {victim} โดย {leader} ปัดตกแพ็กเกจกู้ภัย ${amountB}B ของ {donor} หลังเหตุ{typeLabel} ณ เมือง {city} ยืนยันว่าประเทศสามารถพึ่งพาตนเองได้แม้ความเสียหายจะสูงถึง ${damageB}B',
    '🚫❄️ [การเมืองเหนือมนุษยธรรม] แม้เมือง {city} จะเสียหายหนักจาก{typeLabel} แต่ {leader} แห่ง {victim} ปฏิเสธไม่รับทีมกู้ภัยและเงิน ${amountB}B จากคู่แข่งอย่าง {donor} ท่ามกลางเสียงวิจารณ์จากนานาชาติ',
    '🚫📢 [ปิดกั้นความช่วยเหลือข้ามพรมแดน] โฆษกรัฐบาล {victim} แถลงภายใต้คำสั่งของ {leader} ไม่รับเงินช่วยเหลือ ${amountB}B จาก {donor} ในวิกฤต{typeLabel}ที่เมือง {city} เพราะไม่ต้องการติดหนี้บุญคุณทางการเมือง'
  ];

  const DISASTER_DIPLOMACY_TEMPLATES_V240 = [
    '🕊️🚑 [การทูตภัยพิบัติละลายน้ำแข็ง!] แม้จะเคยมีความขัดแย้งรุนแรง แต่ {donor} ได้ยื่นมือส่งความช่วยเหลือ ${amountB}B ให้แก่ {victim} หลังเหตุ{typeLabel}ที่เมือง {city} ส่งผลให้คะแนนความสัมพันธ์พุ่งขึ้นสู่ {relScore}/100 และเปิดทางสู่การลดความตึงเครียด',
    '🕊️🤝 [มิตรภาพท่ามกลางซากปรักหักพัง] เหตุการณ์{typeLabel}ที่เมือง {city} กลายเป็นจุดเปลี่ยนทางการทูต เมื่อ {victim} ตอบรับความช่วยเหลือ ${amountB}B จากอดีตคู่กรณีอย่าง {donor} ดันความสัมพันธ์ทวิภาคีฟื้นตัวแตะ {relScore}/100',
    '🕊️🌉 [สะพานมนุษยธรรมเชื่อมรอยร้าว] การส่งทีมกู้ภัยและงบ ${amountB}B ของ {donor} เข้าช่วยผู้ประสบภัย{typeLabel}ในเมือง {city} ({victim}) สร้างความประทับใจแก่ประชาชนทั้งสองชาติ จนระดับความสัมพันธ์ขยับขึ้นเป็น {relScore}/100',
    '🕊️✨ [สัญญาณสันติภาพจากการทูตภัยพิบัติ] ผู้นำ {victim} โทรศัพท์ขอบคุณผู้นำ {donor} โดยตรงหลังได้รับความช่วยเหลือ ${amountB}B ในวิกฤต{typeLabel} ณ เมือง {city} ยุติบรรยากาศความเป็นปรปักษ์และดันความสัมพันธ์สู่ {relScore}/100'
  ];

  const DISASTER_RELIEF_RECOVERY_TEMPLATES_V240 = [
    '🏗️🔧 [ความคืบหน้าการฟื้นฟูหลังภัยพิบัติ] การซ่อมแซมโครงสร้างพื้นฐานและเศรษฐกิจของเมือง {city} ({state}) หลังเหตุ{typeLabel} มีความคืบหน้าแล้ว {recPct}% โดยได้แรงหนุนจากงบฟื้นฟูและเงินช่วยเหลือสะสม ${aidB}B',
    '🏗️📈 [เมืองเริ่มกลับมามีชีวิตชีวา] โรงงานอุตสาหกรรมและเส้นทางคมนาคมในเมือง {city} ของ {state} ที่เสียหายจาก{typeLabel} ฟื้นตัวกลับมาอยู่ที่ระดับ {recPct}% ของภาวะปกติ ขณะที่ผู้พลัดถิ่นทยอยกลับเข้าบ้านเรือน',
    '🏗️⚡ [เร่งซ่อมแซมระบบไฟฟ้าและท่าเรือ] ทีมวิศวกรในเมือง {city} ({state}) รายงานความคืบหน้าการบูรณะหลังเหตุ{typeLabel} แตะระดับ {recPct}% ช่วยให้ห่วงโซ่อุปทานและภาคการค้าของรัฐเริ่มฟื้นตัว',
    '🏗️🌾 [ฟื้นฟูพื้นที่เกษตรและนิคมอุตสาหกรรม] รัฐบาล {state} อัดฉีดงบต่อเนื่องจนการฟื้นฟูเมือง {city} จาก{typeLabel} คืบหน้าแล้ว {recPct}% (รับความช่วยเหลือนานาชาติรวม ${aidB}B จากความเสียหาย ${damageB}B)',
    '🏗️🏙️ [แผนแม่บทสร้างเมืองใหม่ที่แข็งแกร่งกว่าเดิม] โครงการบูรณะเมือง {city} ของ {state} หลังผ่านพ้นวิกฤต{typeLabel} บรรลุเป้าหมายไปแล้ว {recPct}% โดยยกระดับมาตรฐานป้องกันภัยพิบัติควบคู่กัน',
    '🏗️🛠️ [เดินหน้าฟื้นฟูเศรษฐกิจท้องถิ่น] ตลาดและย่านการค้าในเมือง {city} ({state}) กลับมาเปิดทำการได้แล้ว {recPct}% หลังได้รับความเสียหายหนักจาก{typeLabel} เมื่อช่วงก่อนหน้านี้'
  ];

  const DISASTER_RECONSTRUCTION_COMPLETE_TEMPLATES_V240 = [
    '🏙️🎉 [การบูรณะฟื้นฟูเสร็จสมบูรณ์] เมือง {city} ของ {state} ประสบความสำเร็จในการฟื้นฟูโครงสร้างพื้นฐานและเศรษฐกิจกลับคืนสู่ระดับ {recPct}% หลังเผชิญเหตุ{typeLabel} (ความเสียหายรวม ${damageB}B) ปิดฉากภารกิจฟื้นฟูอย่างเป็นทางการ',
    '🏙️🌟 [ฟื้นคืนจากเถ้าถ่านภัยพิบัติ] รัฐบาล {state} ประกาศความสำเร็จในการบูรณะเมือง {city} จากเหตุ{typeLabel} โดยระดับโครงสร้างพื้นฐานฟื้นตัวถึง {recPct}% และภาคอุตสาหกรรมกลับมาเดินเครื่องเต็มกำลัง',
    '🏙️✅ [สิ้นสุดแผนฟื้นฟูภัยพิบัติแห่งชาติ] โครงการซ่อมแซมเมือง {city} ({state}) หลังวิกฤต{typeLabel} เสร็จสิ้นสมบูรณ์ที่ระดับ {recPct}% ด้วยงบลงทุนและเงินช่วยเหลือรวมกว่า ${aidB}B',
    '🏙️🕊️ [เมืองยุทธศาสตร์กลับคืนสู่สภาวะปกติ] ประชาชนในเมือง {city} แห่ง {state} ร่วมฉลองการเปิดสะพานและระบบสาธารณูปโภคโฉมใหม่ หลังการฟื้นฟูจากเหตุ{typeLabel} บรรลุเป้าหมาย {recPct}%'
  ];

  const DISASTER_ANNIVERSARY_TEMPLATES_V240 = [
    '🕯️📜 [รำลึกครบรอบ 1 ปีโศกนาฏกรรมภัยพิบัติ] ประชาชนและผู้นำ {leader} แห่ง {state} ร่วมพิธีวางพวงมาลา ณ เมือง {city} เพื่อรำลึกครบรอบ 1 ปีเหตุการณ์{typeLabel} ซึ่งคร่าชีวิตผู้คนไป {dead} ราย และสร้างความเสียหาย ${damageB}B',
    '🕯️🏛️ [หนึ่งปีหลังวันมหาวิปโยค] เมือง {city} ของ {state} จัดงานรำลึกครบรอบ 1 ปีเหตุ{typeLabel} (ผู้เสียชีวิต {dead} ราย บาดเจ็บ {injured} ราย) พร้อมทบทวนบทเรียนการรับมือของภาครัฐที่ได้คะแนน {score}/100',
    '🕯️🔔 [เสียงระฆังรำลึกผู้วายชนม์จากภัยพิบัติ] ครบรอบ 365 วันของเหตุการณ์{typeLabel}ที่เมือง {city} ({state}) ผู้นำ {leader} แถลงยกย่องความเสียสละของเจ้าหน้าที่กู้ภัยและมิตรประเทศที่มอบเงินช่วยเหลือรวม ${aidB}B',
    '🕯️🌅 [จากความสูญเสียสู่ความเข้มแข็งในวันครบรอบ 1 ปี] ชาวเมือง {city} แห่ง {state} ร่วมจุดเทียนรำลึกถึงผู้เสียชีวิต {dead} รายในวันครบรอบ 1 ปีเหตุ{typeLabel} ขณะที่เมืองได้รับการฟื้นฟูกลับมาอย่างมั่นคงแล้ว'
  ];

  const EPIDEMIC_PHASE_TEMPLATES_V240 = {
    OUTBREAK: [
      '🦠🚨 [ระยะ OUTBREAK: คลัสเตอร์แรกปะทุ] เชื้อไวรัสจากเมือง {city} ของ {state} เริ่มแพร่กระจายในชุมชนเมืองด้วยอัตราแพร่เชื้อ {contagion} มีผู้ติดเชื้อแล้ว {infM} ล้านคน และเสียชีวิต {dead} ราย',
      '🦠⚠️ [ระยะ OUTBREAK: ยกระดับเฝ้าระวังโรคระบาด] กระทรวงสาธารณสุข {state} ยืนยันการแพร่ระบาดระดับ OUTBREAK ในเมือง {city} ยอดผู้ติดเชื้ออยู่ที่ {infM} ล้านคน (อัตราความรุนแรง {lethality}%)',
      '🦠🏥 [ระยะ OUTBREAK: โรงพยาบาลด่านหน้ารับศึกหนัก] การระบาดในเมือง {city} ({state}) เข้าสู่ระยะเริ่มต้นอย่างเป็นทางการ พบผู้ติดเชื้อ {infM} ล้านคน เสียชีวิต {dead} ราย',
      '🦠🔬 [ระยะ OUTBREAK: ถอดรหัสพันธุกรรมเชื้ออุบัติใหม่] นักวิทยาศาสตร์ของ {state} เร่งศึกษาเชื้อไวรัสที่ระบาดในเมือง {city} หลังมีผู้ติดเชื้อสะสม {infM} ล้านคน และเสียชีวิต {dead} ราย',
      '🦠📢 [ระยะ OUTBREAK: สั่งคัดกรองเข้มทุกด่าน] ผู้นำ {state} สั่งตรวจคัดกรองผู้เดินทางเข้าออกเมือง {city} ทันที หลังยอดผู้ติดเชื้อระยะ OUTBREAK ขยับสู่ {infM} ล้านคน',
      '🦠🛡️ [ระยะ OUTBREAK: ตั้งศูนย์ปฏิบัติการควบคุมโรค] รัฐบาล {state} ระดมเวชภัณฑ์เข้าสู่เมือง {city} เพื่อสกัดกั้นเชื้อระยะ OUTBREAK ที่มีผู้ติดเชื้อแล้ว {infM} ล้านคน'
    ],
    SPREAD: [
      '🦠🌍 [ระยะ SPREAD: โรคระบาดข้ามพรมแดน!] เชื้อไวรัสจาก {state} แพร่กระจายผ่านเส้นทางการบินและการค้าเข้าสู่ {numStates} ประเทศ ยอดผู้ติดเชื้อรวมพุ่งแตะ {infM} ล้านคน และเสียชีวิตรวม {dead} ราย',
      '🦠✈️ [ระยะ SPREAD: การแพร่ระบาดระดับนานาชาติ] พบผู้ติดเชื้อรายใหม่ในต่างประเทศเชื่อมโยงกับต้นตอที่เมือง {city} ({state}) ทำให้มีประเทศที่พบการระบาดแล้ว {numStates} รัฐ รวมผู้ติดเชื้อ {infM} ล้านคน',
      '🦠🚢 [ระยะ SPREAD: ปิดพรมแดนสกัดไวรัส] การระบาดเข้าสู่ระยะ SPREAD ครอบคลุม {numStates} ประเทศ ยอดผู้เสียชีวิตสะสมเพิ่มเป็น {dead} ราย ขณะที่หลายรัฐเริ่มสั่งปิดพรมแดนและจำกัดเที่ยวบิน',
      '🦠📉 [ระยะ SPREAD: ห่วงโซ่การค้าสะดุดจากโรคระบาด] เชื้อไวรัสที่แพร่สู่ {numStates} ประเทศ (ติดเชื้อรวม {infM} ล้านคน) บีบให้ประเทศที่ติดเชื้อเกิน 1% เริ่มใช้มาตรการปิดพรมแดนกระทบการค้าเมืองท่า',
      '🦠🚨 [ระยะ SPREAD: องค์การอนามัยเตือนภัยระดับโลก] จำนวนผู้ติดเชื้อไวรัสสายพันธุ์ใหม่จาก {state} พุ่งขึ้นเป็น {infM} ล้านคนใน {numStates} ประเทศ เสียชีวิตแล้ว {dead} ราย',
      '🦠🧪 [ระยะ SPREAD: เร่งพัฒนาวัคซีนแข่งกับเวลา] ขณะที่การระบาดระยะ SPREAD ลามไปถึง {numStates} ประเทศ (ติดเชื้อ {infM} ล้านคน) สถาบันวิจัยชั้นนำของโลกได้เดินหน้าพัฒนาวัคซีนได้แล้ว {vacPct}%'
    ],
    PEAK: [
      '🦠📊 [ระยะ PEAK: จุดสูงสุดของการระบาด] การแพร่ระบาดของเชื้อไวรัสที่มีต้นตอจาก {state} เข้าสู่จุดสูงสุด (PEAK) โดยมีผู้ติดเชื้อสะสมใน {numStates} ประเทศรวม {infM} ล้านคน และเสียชีวิตรวม {dead} ราย',
      '🦠🏥 [ระยะ PEAK: ระบบสาธารณสุขผ่านจุดวิกฤตสูงสุด] นักระบาดวิทยาระบุว่าคลื่นการติดเชื้อจากเมือง {city} ({state}) แตะจุดสูงสุดที่ {infM} ล้านคน (เสียชีวิต {dead} ราย) ขณะที่ความคืบหน้าวัคซีนอยู่ที่ {vacPct}%',
      '🦠⚖️ [ระยะ PEAK: อัตราผู้ติดเชื้อใหม่เริ่มชะลอตัว] หลังมาตรการปิดพรมแดนและการควบคุมโรคอย่างเข้มงวด การระบาดใน {numStates} ประเทศเข้าสู่ระยะ PEAK ที่ยอดผู้ติดเชื้อ {infM} ล้านคน',
      '🦠🔬 [ระยะ PEAK: ความหวังจากวัคซีนใกล้ความจริง] ท่ามกลางยอดผู้เสียชีวิตสะสม {dead} รายในระยะ PEAK ของโรคระบาด การพัฒนาวัคซีนรุดหน้าไปถึง {vacPct}% เตรียมพร้อมสู่การผลิตจริง',
      '🦠🛡️ [ระยะ PEAK: ทรงตัวก่อนเข้าสู่ขาลง] ศูนย์ควบคุมโรคของ {state} รายงานว่าจำนวนผู้ติดเชื้อใน {numStates} ประเทศเริ่มทรงตัวในระยะ PEAK ({infM} ล้านคน) หลังหลายรัฐใช้มาตรการสกัดกั้นเต็มรูปแบบ',
      '🦠🌐 [ระยะ PEAK: บททดสอบความร่วมมือทางการแพทย์] โลกเผชิญจุดสูงสุดของการระบาดจาก {state} ด้วยตัวเลขผู้ป่วย {infM} ล้านคนและผู้เสียชีวิต {dead} ราย ขณะที่วัคซีนคืบหน้า {vacPct}%'
    ],
    DECLINE: [
      '🦠💉 [ระยะ DECLINE: การระบาดเข้าสู่ขาลงหลังกระจายวัคซีน] ด้วยความก้าวหน้าของวัคซีน ({vacPct}%) และภูมิคุ้มกันหมู่ ยอดผู้ติดเชื้อใน {numStates} ประเทศเริ่มลดลงอย่างต่อเนื่องสู่ระดับ {infM} ล้านคน',
      '🦠📉 [ระยะ DECLINE: คลี่คลายมาตรการควบคุมโรค] สถานการณ์โรคระบาดที่มีจุดเริ่มต้นจากเมือง {city} ({state}) ก้าวเข้าสู่ระยะขาลง (DECLINE) ยอดผู้ป่วยลดเหลือ {infM} ล้านคน จากความสำเร็จของการฉีดวัคซีน',
      '🦠🌤️ [ระยะ DECLINE: โรงพยาบาลกลับสู่ภาวะปกติ] จำนวนผู้ป่วยหนักใน {state} และอีก {numStates} ประเทศลดลงอย่างรวดเร็วในระยะ DECLINE (ความคืบหน้าวัคซีน {vacPct}%, เสียชีวิตสะสม {dead} ราย)',
      '🦠🤝 [ระยะ DECLINE: การทูตวัคซีนช่วยลดอัตราป่วย] การส่งมอบวัคซีนและการรักษาที่มีประสิทธิภาพทำให้การระบาดใน {numStates} ประเทศลดระดับลงสู่ระยะ DECLINE เหลือผู้ติดเชื้อ {infM} ล้านคน',
      '🦠✈️ [ระยะ DECLINE: เตรียมเปิดพรมแดนและการค้าอีกครั้ง] เมื่อยอดผู้ติดเชื้อลดต่ำลงเหลือ {infM} ล้านคนในระยะ DECLINE รัฐต่างๆ เริ่มผ่อนคลายมาตรการปิดพรมแดนเพื่อฟื้นฟูเศรษฐกิจ',
      '🦠✅ [ระยะ DECLINE: ควบคุมคลัสเตอร์หลักได้สำเร็จ] กระทรวงสาธารณสุข {state} ยืนยันว่าการระบาดในเมือง {city} อยู่ในช่วงขาลงอย่างชัดเจน (ผู้ติดเชื้อคงเหลือ {infM} ล้านคน, วัคซีน {vacPct}%)'
    ],
    ENDED: [
      '🦠🎉 [ระยะ ENDED: ยุติการระบาดใหญ่อย่างเป็นทางการ!] โรคระบาดที่เริ่มต้นจากเมือง {city} ของ {state} สิ้นสุดลงอย่างเป็นทางการหลังอัตราผู้ติดเชื้อทั่วโลกลดต่ำกว่าเกณฑ์วิกฤต ทิ้งยอดผู้เสียชีวิตสะสมรวม {dead} ราย',
      '🦠🕊️ [ระยะ ENDED: โลกผ่านพ้นวิกฤตโรคระบาด] รัฐบาล {state} และนานาชาติประกาศยุติภาวะฉุกเฉินทางสาธารณสุขและเปิดพรมแดนทั้งหมด หลังวัคซีน ({vacPct}%) สยบการระบาดใน {numStates} ประเทศได้สำเร็จ',
      '🦠🏥 [ระยะ ENDED: ปิดศูนย์ปฏิบัติการโรคระบาดฉุกเฉิน] วิกฤตไวรัสจากเมือง {city} ({state}) ปิดฉากลงในระยะ ENDED โดยมียอดผู้เสียชีวิตรวมตลอดการระบาด {dead} ราย และเศรษฐกิจเริ่มฟื้นตัวเต็มที่',
      '🦠🌟 [ระยะ ENDED: ชัยชนะของวิทยาศาสตร์และการแพทย์] การระบาดที่กินเวลานานใน {numStates} ประเทศสิ้นสุดลงอย่างสมบูรณ์ (เสียชีวิตรวม {dead} ราย) พร้อมการยกเลิกมาตรการปิดพรมแดนทั้งหมด',
      '🦠📜 [ระยะ ENDED: บันทึกบทเรียนโรคระบาดแห่งยุค] {state} ประกาศปลอดผู้ติดเชื้อกลุ่มก้อนใหม่ในเมือง {city} ยุติการระบาดระยะ ENDED อย่างเป็นทางการหลังความสำเร็จของวัคซีน {vacPct}%',
      '🦠🔓 [ระยะ ENDED: เปิดน่านฟ้าและท่าเรือสู่สภาวะปกติ] ทุกประเทศที่ได้รับผลกระทบจากการระบาดของเชื้อจาก {state} ประกาศเข้าสู่ระยะ ENDED และเดินหน้าฟื้นฟูการค้าระหว่างประเทศ'
    ]
  };

  function ensureDisastersV240(world) {
    if (!world) return;
    if (!world.disasterV240 || typeof world.disasterV240 !== 'object') {
      world.disasterV240 = { nextId: 1, active: [], archive: [] };
    }
    if (typeof world.disasterV240.nextId !== 'number') world.disasterV240.nextId = 1;
    if (!Array.isArray(world.disasterV240.active)) world.disasterV240.active = [];
    if (!Array.isArray(world.disasterV240.archive)) world.disasterV240.archive = [];
    if (!world._oppV240 || typeof world._oppV240 !== 'object') world._oppV240 = {};
  }

  function getRegionalDisasterLabelV240(world, typeObj, state, city, rng) {
    if (!typeObj) return 'ภัยพิบัติรุนแรง';
    if (typeObj.id === 'STORM') {
      const reg = state ? state.region : '';
      if (['Japan', 'EastAsia', 'SoutheastAsia', 'Thailand'].includes(reg)) return 'พายุไต้ฝุ่นกำลังแรง';
      if (['NorthAmerica', 'LatinAmerica'].includes(reg)) return 'พายุเฮอริเคนระดับรุนแรง';
      if (['IndoPacific', 'Oceania'].includes(reg)) return 'พายุไซโคลนกำลังแรง';
      return 'พายุหมุนเขตร้อนกำลังแรง';
    }
    if (typeObj.id === 'INDUSTRIAL_CATASTROPHE') {
      const hasNuke = state && state.nuclear && (state.nuclear.warheads > 0 || (state.nuclear.programProgress || 0) >= 50);
      const arch = city ? (city.archetype || city.specialty || '') : '';
      const pool = ['อุบัติเหตุโรงงานเคมีระเบิดและสารพิษรั่วไหล', 'เขื่อนกักเก็บน้ำและระบบกั้นน้ำพังทลาย', 'เพลิงไหม้โรงกลั่นน้ำมันและคลังพลังงาน'];
      if (hasNuke) pool.push('อุบัติเหตุระบบหล่อเย็นโรงไฟฟ้านิวเคลียร์รั่วไหล');
      if (/Energy/i.test(arch)) return 'เพลิงไหม้โรงกลั่นน้ำมันและคลังพลังงาน';
      if (/Industrial/i.test(arch)) return 'อุบัติเหตุโรงงานเคมีระเบิดและสารพิษรั่วไหล';
      return rng ? rng.pick(pool) : pool[0];
    }
    return typeObj.labelTh;
  }

  function pickSeverityV240(rng) {
    const u = rng.next();
    if (u < 0.35) return 1;
    if (u < 0.65) return 2;
    if (u < 0.85) return 3;
    if (u < 0.96) return 4;
    return 5;
  }

  function pickCitiesForDisasterV240(world, state, typeObj, severity, rng) {
    const cities = stateCities(world, state.id);
    if (!cities || cities.length === 0) return [];
    let sorted = cities.slice();
    const picker = typeObj ? typeObj.cityPicker : 'hazard';
    if (picker === 'coastal') {
      sorted.sort((a, b) => ((b.port || 0) + (b.terrain === 'coastal' ? 3 : 0)) - ((a.port || 0) + (a.terrain === 'coastal' ? 3 : 0)));
    } else if (picker === 'agriculture') {
      sorted.sort((a, b) => (b.agriculture || 50) - (a.agriculture || 50));
    } else if (picker === 'epidemic') {
      sorted.sort((a, b) => ((b.popM || 1) * 2 + (b.airport || 0)) - ((a.popM || 1) * 2 + (a.airport || 0)));
    } else if (picker === 'industrial') {
      sorted.sort((a, b) => ((b.industry || 50) + (b.energy || 50)) - ((a.industry || 50) + (a.energy || 50)));
    } else {
      // hazard: any city of the state
      sorted = cities.slice();
    }
    const topPool = sorted.slice(0, Math.max(1, Math.min(3, sorted.length)));
    const primary = rng.pick(topPool) || cities[0];
    const selected = [primary];

    if (severity >= 4 && cities.length > 1) {
      const targetCount = Math.min(cities.length, severity === 5 ? rng.int(3, 4) : rng.int(2, 3));
      const connIds = Array.isArray(primary.connectedCityIds) ? primary.connectedCityIds : [];
      for (let i = 0; i < connIds.length && selected.length < targetCount; i++) {
        const nc = world.cities[connIds[i]];
        if (nc && nc.stateId === state.id && !selected.some((x) => x.id === nc.id)) {
          selected.push(nc);
        }
      }
      // If still fewer than targetCount, pick nearest cities in same state
      if (selected.length < targetCount) {
        const rest = cities
          .filter((c) => !selected.some((x) => x.id === c.id))
          .sort((a, b) => Math.hypot((a.x || 0) - (primary.x || 0), (a.y || 0) - (primary.y || 0)) - Math.hypot((b.x || 0) - (primary.x || 0), (b.y || 0) - (primary.y || 0)));
        for (let i = 0; i < rest.length && selected.length < targetCount; i++) {
          selected.push(rest[i]);
        }
      }
    }
    return selected;
  }

  function getNpcSkillV240(npc, field) {
    if (!npc) return 55;
    if (typeof npc[field] === 'number' && !Number.isNaN(npc[field])) return npc[field];
    if (typeof npc.intelligence === 'number' && !Number.isNaN(npc.intelligence)) return npc.intelligence;
    return 58;
  }

  function responseScoreV240(world, stOrId, disasterOpt = null) {
    const st = typeof stOrId === 'string' ? (world && world.states ? world.states[stOrId] : null) : stOrId;
    if (!st) return 50;
    const pos = st.positions || {};
    const head = (pos.HEAD_OF_STATE && world.npcs && world.npcs[pos.HEAD_OF_STATE]) || (pos.PRIME_MINISTER && world.npcs && world.npcs[pos.PRIME_MINISTER]) || null;
    const interior = (pos.INTERIOR_MINISTER && world.npcs && world.npcs[pos.INTERIOR_MINISTER]) || head;
    const dis = disasterOpt || (world.disasterV240 && (world.disasterV240.active || []).find((d) => d.stateId === st.id)) || null;
    let worstCity = null;
    if (dis && Array.isArray(dis.cityIds) && dis.cityIds.length > 0) {
      worstCity = dis.cityIds.map((cid) => world.cities && world.cities[cid]).filter(Boolean).sort((a, b) => (b.popM || 1) - (a.popM || 1))[0] || null;
    }
    if (!worstCity) {
      worstCity = stateCities(world, st.id)[0] || null;
    }
    const gov = (worstCity && worstCity.governorId && world.npcs && world.npcs[worstCity.governorId]) || head;
    const damageB = Math.max(0.5, dis ? (dis.damageB || 5) : (st.gdpB * 0.01));

    const compInterior = getNpcSkillV240(interior, 'competence');
    const adminHead = getNpcSkillV240(head, 'administrativeAbility');
    const fiscalTerm = clamp((Math.max(0, st.treasuryB || 0) / (damageB * 4)) * 100, 0, 100);
    const compGov = getNpcSkillV240(gov, 'competence');

    const score = 0.35 * compInterior + 0.25 * adminHead + 0.20 * fiscalTerm + 0.20 * compGov;
    return +(clamp(score, 0, 100)).toFixed(1);
  }

  function getResponseLabelV240(score) {
    if (score >= 75) return 'ตอบสนองได้อย่างรวดเร็วและโปร่งใส';
    if (score >= 55) return 'ตอบสนองได้ตามมาตรฐาน';
    if (score >= 40) return 'ล่าช้าและขาดการประสานงาน';
    return 'ล้มเหลวอย่างรุนแรง';
  }

  function formatDisasterTemplateV240(tpl, ctx) {
    return String(tpl || '').replace(/\{(\w+)\}/g, (_, k) => (ctx[k] !== undefined ? ctx[k] : ''));
  }

  function spawnDisasterV240(world, stateId = null, typeId = null, severity = null, rngInstance = null) {
    if (!world || !world.states) return { ok: false, reason: 'ไม่พบข้อมูลโลก' };
    ensureDisastersV240(world);
    const rng = rngInstance || new SeededRNG((world.seed || 2026) + (world.tick || 1) * 4099 + (world.disasterV240.nextId || 1) * 131);

    // If a state or world has COMPLETE disasters waiting only for anniversary and manual/new spawn needs space, archive COMPLETE ones first
    if (stateId) {
      const existingIdx = world.disasterV240.active.findIndex((d) => d.stateId === stateId);
      if (existingIdx >= 0) {
        const ex = world.disasterV240.active[existingIdx];
        if (ex.phase === 'COMPLETE') {
          world.disasterV240.active.splice(existingIdx, 1);
          world.disasterV240.archive.unshift(ex);
          if (world.disasterV240.archive.length > 40) world.disasterV240.archive.length = 40;
        } else {
          return { ok: false, reason: 'รัฐนี้มีภัยพิบัติที่กำลังดำเนินอยู่แล้ว' };
        }
      }
    }

    if (world.disasterV240.active.length >= 6) {
      // Check if any COMPLETE disaster can be moved to archive to make room
      const compIdx = world.disasterV240.active.findIndex((d) => d.phase === 'COMPLETE');
      if (compIdx >= 0) {
        const comp = world.disasterV240.active.splice(compIdx, 1)[0];
        world.disasterV240.archive.unshift(comp);
        if (world.disasterV240.archive.length > 40) world.disasterV240.archive.length = 40;
      } else {
        return { ok: false, reason: 'มีภัยพิบัติที่กำลังดำเนินอยู่ครบเพดาน 6 แห่งทั่วโลกแล้ว' };
      }
    }

    // Pick typeId & stateId if not provided
    let typeObj = typeId ? DISASTER_TYPES_V240.find((t) => t.id === typeId) : null;
    if (!typeObj) {
      typeObj = rng.pick(DISASTER_TYPES_V240);
    }

    let st = stateId ? world.states[stateId] : null;
    if (!st || st.isExiled) {
      const activeStateIds = new Set(world.disasterV240.active.map((d) => d.stateId));
      const candidates = Object.values(world.states).filter((s) => !s.isExiled && !activeStateIds.has(s.id) && stateCities(world, s.id).length > 0);
      if (candidates.length === 0) return { ok: false, reason: 'ไม่มีรัฐที่พร้อมสำหรับสร้างภัยพิบัติใหม่' };
      // Weighted pick by regionWeights / popM / gdpB
      let totalW = 0;
      const weights = candidates.map((s) => {
        let w = (typeObj.regionWeights && typeObj.regionWeights[s.region] !== undefined) ? typeObj.regionWeights[s.region] : 0.5;
        if (typeObj.id === 'EPIDEMIC') {
          const maxPop = Math.max(1, ...stateCities(world, s.id).map((c) => c.popM || 1));
          w = Math.max(0.5, maxPop * 0.4);
        } else if (typeObj.id === 'INDUSTRIAL_CATASTROPHE') {
          w = Math.max(0.5, Math.min(6, (s.gdpB || 100) / 300));
        }
        totalW += w;
        return w;
      });
      let roll = rng.next() * totalW;
      st = candidates[0];
      for (let i = 0; i < candidates.length; i++) {
        roll -= weights[i];
        if (roll <= 0) {
          st = candidates[i];
          break;
        }
      }
    }

    const sev = clamp(Math.round(severity || pickSeverityV240(rng)), 1, 5);
    const affectedCities = pickCitiesForDisasterV240(world, st, typeObj, sev, rng);
    if (affectedCities.length === 0) return { ok: false, reason: 'รัฐนี้ไม่มีเมืองที่สามารถเกิดภัยพิบัติได้' };

    const primaryCity = affectedCities[0];
    const regionalLabelTh = getRegionalDisasterLabelV240(world, typeObj, st, primaryCity, rng);
    const sevLabelTh = typeObj.severityLabelsTh[sev - 1] || DISASTER_SEVERITY_LABELS_TH_V240[sev - 1];

    const deadFrac = typeObj.baseDeadFrac[sev - 1];
    const homelessFrac = [0.002, 0.01, 0.04, 0.10, 0.22][sev - 1];
    const infraHitPct = [3, 8, 16, 28, 45][sev - 1];
    const econHitPct = [2, 6, 12, 20, 32][sev - 1];
    const safetyHit = [2, 4, 8, 12, 18][sev - 1];
    const unrestAdd = [2, 5, 9, 14, 20][sev - 1];
    const sectorHitPct = [4, 9, 15, 24, 35][sev - 1];

    let totalDead = 0;
    let totalInjured = 0;
    let totalHomelessM = 0;

    affectedCities.forEach((city) => {
      if (!city._preDisasterV240) {
        city._preDisasterV240 = {
          infrastructure: city.infrastructure || 75,
          economy: city.economy || 75,
          industry: city.industry ?? 80,
          commerce: city.commerce ?? 80,
          agriculture: city.agriculture ?? 75,
          energy: city.energy ?? 75,
          port: city.port,
          rail: city.rail,
          foodStorage: city.foodStorage ?? 5000
        };
      }
      const multRng = 0.6 + rng.next() * 0.8; // rng(0.6, 1.4)
      const infraVal = clamp(city.infrastructure || 75, 10, 140);
      const cDead = Math.max(1, Math.round((city.popM || 1) * 1e6 * deadFrac * (1 - infraVal / 150) * multRng));
      const cInjured = Math.round(3.5 * cDead);
      const cHomelessM = +((city.popM || 1) * homelessFrac).toFixed(4);

      totalDead += cDead;
      totalInjured += cInjured;
      totalHomelessM = +(totalHomelessM + cHomelessM).toFixed(4);

      // Reduce city.popM by dead only (in millions)
      city.popM = Math.max(0.01, +((city.popM || 1) - cDead / 1e6).toFixed(6));
      city.infrastructure = Math.max(15, +((city.infrastructure || 75) * (1 - infraHitPct / 100)).toFixed(2));
      city.economy = Math.max(15, +((city.economy || 75) * (1 - econHitPct / 100)).toFixed(2));
      city.safety = clamp(Math.round((city.safety || 80) - safetyHit), 10, 100);
      city.unrest = clamp(Math.round((city.unrest || 10) + unrestAdd), 0, 100);
      city.stability = clamp(Math.round((city.stability || 80) - unrestAdd), 5, 100);

      // Addendum Link 2: Damage supply network & governance city fields (industry, commerce, agriculture, energy, port/rail, foodStorage)
      city._disasterDownV240 = rng.int(12, 38);
      city.industry = Math.max(15, +((city.industry ?? 80) * (1 - sectorHitPct / 100)).toFixed(2));
      city.commerce = Math.max(15, +((city.commerce ?? 80) * (1 - sectorHitPct / 100)).toFixed(2));
      city.agriculture = Math.max(15, +((city.agriculture ?? 75) * (1 - sectorHitPct / 100)).toFixed(2));
      city.energy = Math.max(15, +((city.energy ?? 75) * (1 - sectorHitPct / 100)).toFixed(2));

      if (typeObj.id === 'DROUGHT_FAMINE') {
        city.agriculture = Math.max(10, +(city.agriculture * 0.78).toFixed(2));
        city.foodStorage = Math.max(200, Math.round((city.foodStorage || 4000) * (1 - 0.12 * sev)));
      } else if (typeObj.id === 'INDUSTRIAL_CATASTROPHE') {
        city.industry = Math.max(10, +(city.industry * 0.75).toFixed(2));
        city.energy = Math.max(10, +(city.energy * 0.75).toFixed(2));
      } else if (typeObj.id === 'STORM' || typeObj.id === 'FLOOD') {
        city.portDisruptedV240 = true;
        city.railDisruptedV240 = true;
        if (typeof city.port === 'boolean') city.port = false;
        else if (typeof city.port === 'number') city.port = Math.max(0, city.port - Math.min(2, sev));
        if (typeof city.rail === 'boolean') city.rail = false;
        else if (typeof city.rail === 'number') city.rail = Math.max(1, city.rail - Math.min(2, sev));
      }
    });

    // State damageB formula
    const baseDmgPct = typeObj.baseDamagePctGDP[sev - 1];
    let dmgMult = 1.0;
    if (typeObj.id === 'DROUGHT_FAMINE') {
      dmgMult = 0.4;
    } else if (typeObj.id === 'INDUSTRIAL_CATASTROPHE') {
      const preInd = primaryCity._preDisasterV240 ? primaryCity._preDisasterV240.industry : (primaryCity.industry || 80);
      if (preInd >= 70 || /Industrial|Energy|Aerospace/i.test(primaryCity.archetype || primaryCity.specialty || '')) {
        dmgMult = 2.0;
      }
    }
    const damageB = Math.max(0.1, +((st.gdpB || 50) * (baseDmgPct / 100) * dmgMult).toFixed(2));
    st.gdpB = rnd1(Math.max(5, (st.gdpB || 50) - damageB * 0.5));
    st.stability = rnd1(clamp((st.stability || 70) - [0.5, 1.2, 2.5, 4.5, 8][sev - 1], 3, 99));
    st.approval = rnd1(clamp((st.approval || 65) - [0.5, 1, 2, 3.5, 6][sev - 1], 3, 99));

    // Addendum Link 1: Disaster financing via setCentralBankPolicyV210('issue_bonds'), bondYieldPct +0.4 for sev>=4, recomputeCreditRatingV210, and qe_stimulus for sev 5 low independence
    ensureGlobalFinanceAndCurrencyV210(world);
    if ((st.treasuryB || 0) < 0.15 * damageB) {
      const borrowB = Math.max(8, +(Math.max(0.15 * damageB - Math.max(0, st.treasuryB || 0), damageB * 0.35)).toFixed(1));
      setCentralBankPolicyV210(world, st.id, 'issue_bonds', borrowB);
    }
    if (st.treasuryB < 0) st.treasuryB = 0;

    if (sev >= 4 && st.sovereignDebt) {
      st.sovereignDebt.bondYieldPct = +(clamp((st.sovereignDebt.bondYieldPct || 3.5) + 0.4, 1.0, 45.0)).toFixed(2);
      st._disasterBondYieldAddV240 = +((st._disasterBondYieldAddV240 || 0) + 0.4).toFixed(2);
      recomputeCreditRatingV210(st);
    }
    if (sev === 5 && st.centralBank && (st.centralBank.independence ?? 70) < 40 && rng.chance(0.40)) {
      setCentralBankPolicyV210(world, st.id, 'qe_stimulus', Math.max(12, +(damageB * 0.3).toFixed(1)));
    }

    // Addendum Link 6: Research institutes slow-down for severity >= 4
    if (sev >= 4 && world.researchInstitutes) {
      Object.values(world.researchInstitutes).forEach((inst) => {
        if (inst && inst.stateId === st.id) {
          inst.researchSlowMonths = (inst.researchSlowMonths || 0) + (sev === 5 ? 4 : 2);
        }
      });
    }

    const pos = st.positions || {};
    const headNpc = (pos.HEAD_OF_STATE && world.npcs[pos.HEAD_OF_STATE]) || (pos.PRIME_MINISTER && world.npcs[pos.PRIME_MINISTER]) || null;
    const minNpc = (pos.INTERIOR_MINISTER && world.npcs[pos.INTERIOR_MINISTER]) || headNpc;
    const govNpc = (primaryCity.governorId && world.npcs[primaryCity.governorId]) || minNpc;

    const initScore = responseScoreV240(world, st, { cityIds: affectedCities.map((c) => c.id), damageB });
    const initLabel = getResponseLabelV240(initScore);

    let epidemicObj = null;
    if (typeObj.id === 'EPIDEMIC') {
      const startInfM = +(Math.max(0.004, Math.min((primaryCity.popM || 1) * 0.015, 0.08))).toFixed(4);
      epidemicObj = {
        phase: 'OUTBREAK',
        originStateId: st.id,
        lethalityPct: +(0.2 + rng.next() * 1.8).toFixed(2),
        contagion: +(0.3 + rng.next() * 0.9).toFixed(2),
        infectedM: { [st.id]: startInfM },
        deadTotal: totalDead,
        borderClosedBy: [],
        vaccineProgress: 0,
        vaccineBy: null,
        noGrowthSteps: 0,
        peakTick: null
      };
    }

    const dId = `DIS_${world.year || 2026}_${world.disasterV240.nextId++}`;
    const dObj = {
      id: dId,
      typeId: typeObj.id,
      labelTh: regionalLabelTh,
      icon: typeObj.icon,
      stateId: st.id,
      severity: sev,
      severityLabelTh: sevLabelTh,
      cityIds: affectedCities.map((c) => c.id),
      startTick: world.tick || 0,
      phase: 'IMPACT',
      phaseDay: 0,
      phasesVisited: ['IMPACT'],
      casualties: {
        dead: totalDead,
        injured: totalInjured,
        homelessM: totalHomelessM
      },
      damageB,
      aidReceivedB: 0,
      aidOffers: [],
      responseScore: initScore,
      responseLabel: initLabel,
      blame: {
        npcId: (govNpc && govNpc.id) || (minNpc && minNpc.id) || null,
        role: (govNpc && primaryCity.governorId === govNpc.id) ? 'CITY_GOVERNOR' : 'INTERIOR_MINISTER'
      },
      epidemic: epidemicObj,
      log: [],
      anniversaryDone: false,
      _govEval3Done: false,
      _govEval14Done: false,
      _intlAidDone: false,
      _reliefSlicesPaid: 0,
      _milPenaltyApplied: 0
    };

    const leaderName = headNpc ? headNpc.name : `ผู้นำแห่ง ${shortNameTh(st)}`;
    const tplPool = DISASTER_IMPACT_TEMPLATES_V240[typeObj.id] || DISASTER_IMPACT_TEMPLATES_V240.EARTHQUAKE;
    const impactText = formatDisasterTemplateV240(rng.pick(tplPool), {
      typeLabel: regionalLabelTh,
      sevLabel: sevLabelTh,
      city: cityNameTh(primaryCity),
      state: shortNameTh(st),
      dead: totalDead.toLocaleString(),
      injured: totalInjured.toLocaleString(),
      homelessK: Math.max(1, Math.round(totalHomelessM * 1000)).toLocaleString(),
      damageB: damageB.toFixed(2),
      leader: leaderName
    });

    dObj.log.unshift({ tick: world.tick || 0, text: impactText });
    world.disasterV240.active.unshift(dObj);

    if (world.yearStats && typeof world.yearStats.disasters === 'number') {
      world.yearStats.disasters++;
    }
    world._v240Handled = true;

    addChronicle(world, 'DISASTER', impactText, st.id, {
      cityId: primaryCity.id,
      personId: headNpc ? headNpc.id : (govNpc ? govNpc.id : null),
      disasterId: dId
    });

    if (headNpc) recordNPCMemory(headNpc, world.year, `บัญชาการรับมือ${regionalLabelTh} (${sevLabelTh}) ที่เมือง ${cityNameTh(primaryCity)}`);
    if (govNpc && (!headNpc || govNpc.id !== headNpc.id)) {
      recordNPCMemory(govNpc, world.year, `เผชิญวิกฤต${regionalLabelTh}ในพื้นที่รับผิดชอบเมือง ${cityNameTh(primaryCity)}`);
    }

    // Hook to v2.3.0 refugee system directly (T4.1)
    if (typeof onDisasterV230 === 'function') {
      onDisasterV230(world, st.id, {
        type: typeObj.id,
        severity: sev >= 4 ? 'HIGH' : sev >= 2 ? 'MEDIUM' : 'LOW',
        displacedM: totalHomelessM,
        preserveCityPop: true
      });
    }

    return { ok: true, id: dId, disaster: dObj };
  }

  function evaluateDisasterGovResponseV240(world, d, rng, isSecondEval = false) {
    const st = world.states[d.stateId];
    if (!st) return;
    const score = responseScoreV240(world, st, d);
    const label = getResponseLabelV240(score);
    d.responseScore = score;
    d.responseLabel = label;

    // Political effects: approval += (score - 55) * 0.12
    const deltaApp = (score - 55) * 0.12;
    st.approval = rnd1(clamp((st.approval || 65) + deltaApp, 3, 99));

    const pos = st.positions || {};
    const head = (pos.HEAD_OF_STATE && world.npcs[pos.HEAD_OF_STATE]) || (pos.PRIME_MINISTER && world.npcs[pos.PRIME_MINISTER]) || null;
    const minister = (pos.INTERIOR_MINISTER && world.npcs[pos.INTERIOR_MINISTER]) || head;
    const primaryCity = d.cityIds && d.cityIds[0] ? world.cities[d.cityIds[0]] : stateCities(world, st.id)[0];
    const governor = (primaryCity && primaryCity.governorId && world.npcs[primaryCity.governorId]) || minister;

    const bucket = score >= 75 ? 'RAPID' : score >= 55 ? 'STANDARD' : score >= 40 ? 'DELAYED' : 'FAILED';
    const tpl = rng.pick(DISASTER_GOV_RESPONSE_TEMPLATES_V240[bucket]);
    const txt = formatDisasterTemplateV240(tpl, {
      typeLabel: d.labelTh,
      city: primaryCity ? cityNameTh(primaryCity) : shortNameTh(st),
      state: shortNameTh(st),
      minister: minister ? minister.name : 'รัฐมนตรีมหาดไทย',
      governor: governor ? governor.name : 'ผู้ว่าราชการเมือง',
      score: score.toFixed(1),
      label,
      damageB: d.damageB.toFixed(2),
      dead: d.casualties.dead.toLocaleString(),
      homelessK: Math.max(1, Math.round(d.casualties.homelessM * 1000)).toLocaleString()
    });

    d.log.unshift({ tick: world.tick, text: txt });
    if (d.log.length > 12) d.log.length = 12;
    addChronicle(world, 'DISASTER', txt, st.id, {
      cityId: primaryCity ? primaryCity.id : null,
      personId: minister ? minister.id : (governor ? governor.id : null),
      disasterId: d.id
    });

    if (score < 40) {
      if (!st.democracyState) st.democracyState = { activeScandal: null, strikeLevel: 0, coalitionStability: 70, nextElectionYear: (world.year || 2026) + 2 };
      st.democracyState.strikeLevel = Math.min(5, (st.democracyState.strikeLevel || 0) + 1);
      if (st.politicalPressures) {
        st.politicalPressures.publicUnrest = clamp(rnd1((st.politicalPressures.publicUnrest || 25) + 5), 0, 100);
      }
      if (['Authoritarian', 'One_Party', 'Military_Junta', 'Constitutional_Monarchy'].includes(st.regimeCategory)) {
        [pos.SUPREME_COMMANDER, pos.ARMY_CHIEF, pos.INTELLIGENCE_CHIEF, pos.DEFENSE_MINISTER].forEach((nid) => {
          const n = nid && world.npcs[nid];
          if (n && n.alive) n.coupReadiness = clamp((n.coupReadiness || 20) + 4, 0, 100);
        });
      }
      if (rng.chance(0.50) && typeof spawnScandalV240 === 'function') {
        const culprit = governor || minister || head;
        spawnScandalV240(world, st.id, 'DISASTER_NEGLIGENCE', {
          disasterId: d.id,
          culpritId: culprit ? culprit.id : null
        });
      }
    } else if (score >= 75 && st.regimeCategory === 'Democracy' && primaryCity && primaryCity.regionalPolitics && primaryCity.regionalPolitics.regionalParliament) {
      const rp = primaryCity.regionalPolitics.regionalParliament;
      rp.localSupportPct = clamp((rp.localSupportPct || 60) + 3, 10, 99);
    }
  }

  function evaluateDisasterInternationalAidV240(world, d, rng) {
    const victim = world.states[d.stateId];
    if (!victim) return;
    const primaryCity = d.cityIds && d.cityIds[0] ? world.cities[d.cityIds[0]] : stateCities(world, victim.id)[0];
    const head = (victim.positions?.HEAD_OF_STATE && world.npcs[victim.positions.HEAD_OF_STATE]) || (victim.positions?.PRIME_MINISTER && world.npcs[victim.positions.PRIME_MINISTER]) || null;

    const willingStates = [];
    const allStateIds = Object.keys(world.states).sort();
    for (let i = 0; i < allStateIds.length; i++) {
      const o = world.states[allStateIds[i]];
      if (!o || o.isExiled || o.id === victim.id || (o.treasuryB || 0) < 15) continue;
      const rel = relOf(world, o.id, victim.id);
      const isAlly = rel.status === 'Alliance' || alliesOf(world, victim.id).includes(o.id);
      const sameReg = o.region === victim.region;
      const isHostile = rel.status === 'Hostile' || (rel.score || 50) < 35;
      const aidScore = (rel.score || 50) * 0.55 + (sameReg ? 18 : 0) + (isAlly ? 12 : 0) + Math.min(20, (o.treasuryB || 0) / 100) + ((hashStr(o.id + ':' + (d.id || victim.id)) % 100) * 0.08);
      if (rel.score >= 55 || isAlly || sameReg) {
        willingStates.push({ state: o, relScore: rel.score || 50, aidScore, isHostile: false, isDisasterDip: false });
      } else if (isHostile && rng.chance(0.08)) {
        willingStates.push({ state: o, relScore: rel.score || 30, aidScore, isHostile: true, isDisasterDip: true });
      }
    }

    willingStates.sort((a, b) => (b.aidScore - a.aidScore) || a.state.id.localeCompare(b.state.id));
    const donors = willingStates.slice(0, 6);
    if (donors.length === 0) return;

    const prideScore = head && head.personality ? ((head.personality.integrity || 50) + (head.personality.ambition || 50)) : 100;

    donors.forEach((entry) => {
      const donor = entry.state;
      const rawOffer = Math.min(0.002 * Math.max(0, donor.treasuryB || 0), (0.15 * d.damageB) / Math.max(1, donors.length * 0.5));
      const amountB = Math.max(0.2, +rawOffer.toFixed(2));
      if ((donor.treasuryB || 0) < amountB) return;

      const isRival = (victim.rivalries || []).includes(donor.id) || entry.isHostile || (relOf(world, victim.id, donor.id).score || 50) < 45;
      const refuse = isRival && prideScore >= 90 && rng.chance(0.10);

      if (refuse) {
        d.aidOffers.push({ fromId: donor.id, amountB, accepted: false, isLoan: false, tick: world.tick });
        const refTpl = rng.pick(DISASTER_AID_REFUSED_TEMPLATES_V240);
        const refTxt = formatDisasterTemplateV240(refTpl, {
          leader: head ? head.name : `ผู้นำ ${shortNameTh(victim)}`,
          victim: shortNameTh(victim),
          donor: shortNameTh(donor),
          amountB: amountB.toFixed(2),
          typeLabel: d.labelTh,
          city: primaryCity ? cityNameTh(primaryCity) : shortNameTh(victim),
          damageB: d.damageB.toFixed(2)
        });
        d.log.unshift({ tick: world.tick, text: refTxt });
        if (d.log.length > 12) d.log.length = 12;
        const rAB = relOf(world, victim.id, donor.id);
        const rBA = relOf(world, donor.id, victim.id);
        rAB.score = rBA.score = clamp(rnd1((rAB.score || 45) - 3), 0, 100);
        addChronicle(world, 'DISASTER_AID', refTxt, victim.id, {
          targetStateId: donor.id,
          secondStateId: donor.id,
          cityId: primaryCity ? primaryCity.id : null,
          personId: head ? head.id : null,
          disasterId: d.id
        });
        return;
      }

      // Addendum Link 1: 30% of donors with treasuryB > 500 give loans instead of grants (100% treasury conservation!)
      if (relOf(world, victim.id, donor.id).status === 'War') return;
      const isLoan = (donor.treasuryB || 0) > 500 && rng.chance(0.30);
      donor.treasuryB = rnd1(Math.max(0, finiteNum(donor.treasuryB, 0) - amountB));
      d.aidReceivedB = +(d.aidReceivedB + amountB).toFixed(2);
      d.aidOffers.push({ fromId: donor.id, amountB, accepted: true, isLoan, tick: world.tick });

      victim.treasuryB = rnd1(finiteNum(victim.treasuryB, 0) + amountB);
      if (isLoan && victim.sovereignDebt) {
        if (!victim.sovereignDebt.foreignCreditors) victim.sovereignDebt.foreignCreditors = {};
        victim.sovereignDebt.foreignCreditors[donor.id] = +((victim.sovereignDebt.foreignCreditors[donor.id] || 0) + amountB).toFixed(2);
        victim.sovereignDebt.totalDebtB = rnd1((victim.sovereignDebt.totalDebtB || 0) + amountB);
        victim.sovereignDebt.debtToGdpPct = +((victim.sovereignDebt.totalDebtB / Math.max(5, victim.gdpB || 100)) * 100).toFixed(1);
        recomputeCreditRatingV210(victim);
      }

      const rAB = relOf(world, victim.id, donor.id);
      const rBA = relOf(world, donor.id, victim.id);
      const wasHostile = rAB.status === 'Hostile' || entry.isHostile;
      const boost = wasHostile ? 6 : 3;
      rAB.score = rBA.score = clamp(rnd1((rAB.score || 50) + boost), 0, 100);
      if (donor.trustV230 !== undefined) {
        donor.trustV230 = clamp(rnd1((donor.trustV230 || 70) + 1), 0, 100);
      }

      const aidTpl = rng.pick(DISASTER_INTL_AID_TEMPLATES_V240);
      const aidTxt = formatDisasterTemplateV240(aidTpl, {
        donor: shortNameTh(donor),
        victim: shortNameTh(victim),
        amountB: amountB.toFixed(2),
        aidKind: isLoan ? 'เงินกู้ดอกเบี้ยต่ำฉุกเฉิน' : 'เงินช่วยเหลือให้เปล่า',
        city: primaryCity ? cityNameTh(primaryCity) : shortNameTh(victim),
        typeLabel: d.labelTh,
        damageB: d.damageB.toFixed(2)
      });
      d.log.unshift({ tick: world.tick, text: aidTxt });
      if (d.log.length > 12) d.log.length = 12;
      addChronicle(world, 'DISASTER_AID', aidTxt, victim.id, {
        targetStateId: donor.id,
        secondStateId: donor.id,
        cityId: primaryCity ? primaryCity.id : null,
        personId: head ? head.id : null,
        disasterId: d.id
      });

      if (wasHostile && rAB.score >= 40) {
        const dipTpl = rng.pick(DISASTER_DIPLOMACY_TEMPLATES_V240);
        const dipTxt = formatDisasterTemplateV240(dipTpl, {
          donor: shortNameTh(donor),
          victim: shortNameTh(victim),
          amountB: amountB.toFixed(2),
          typeLabel: d.labelTh,
          city: primaryCity ? cityNameTh(primaryCity) : shortNameTh(victim),
          relScore: rAB.score.toFixed(1)
        });
        d.log.unshift({ tick: world.tick, text: dipTxt });
        if (d.log.length > 12) d.log.length = 12;
        addChronicle(world, 'DISASTER_AID', dipTxt, victim.id, {
          targetStateId: donor.id,
          secondStateId: donor.id,
          cityId: primaryCity ? primaryCity.id : null,
          personId: head ? head.id : null,
          disasterId: d.id
        });
      }
    });
  }

  function restoreCityPreDisasterMetricsV240(city, ensure95Pct = true) {
    if (!city) return;
    const pre = city._preDisasterV240;
    if (pre) {
      if (ensure95Pct) {
        city.infrastructure = Math.max(city.infrastructure || 70, +(pre.infrastructure * 0.96).toFixed(2));
        city.economy = Math.max(city.economy || 70, +(pre.economy * 0.96).toFixed(2));
      }
      city.industry = pre.industry;
      city.commerce = pre.commerce;
      city.agriculture = pre.agriculture;
      city.energy = pre.energy;
      if (pre.port !== undefined) city.port = pre.port;
      if (pre.rail !== undefined) city.rail = pre.rail;
    }
    city._disasterDownV240 = 0;
    city.portDisruptedV240 = false;
    city.railDisruptedV240 = false;
  }

  function stepDisastersLifecycleV240(world, rngInstance = null) {
    if (!world || !world.disasterV240) return;
    const rng = rngInstance || new SeededRNG((world.seed || 2026) + (world.tick || 1) * 4211);
    const active = world.disasterV240.active;

    for (let i = active.length - 1; i >= 0; i--) {
      const d = active[i];
      const st = world.states[d.stateId];
      if (!st) {
        active.splice(i, 1);
        continue;
      }
      const elapsed = Math.max(1, (world.tick || 0) - (d.startTick || 0));
      d.phaseDay = elapsed;
      if (!Array.isArray(d.phasesVisited)) d.phasesVisited = ['IMPACT'];

      // Day 3 & Day 14 Government response evaluations
      if (elapsed >= 3 && !d._govEval3Done) {
        d._govEval3Done = true;
        evaluateDisasterGovResponseV240(world, d, rng, false);
      }
      if (elapsed >= 14 && !d._govEval14Done) {
        d._govEval14Done = true;
        evaluateDisasterGovResponseV240(world, d, rng, true);
      }

      // International response window: days 3-20
      d.intlWindowOpen = elapsed >= 3 && elapsed <= 20;
      if (elapsed >= 4 && !d._intlAidDone) {
        d._intlAidDone = true;
        evaluateDisasterInternationalAidV240(world, d, rng);
      }

      const primaryCity = d.cityIds && d.cityIds[0] ? world.cities[d.cityIds[0]] : stateCities(world, st.id)[0];
      const head = (st.positions?.HEAD_OF_STATE && world.npcs[st.positions.HEAD_OF_STATE]) || null;

      // Determine phase transitions in strict order: IMPACT -> RESCUE -> RELIEF -> RECONSTRUCTION -> COMPLETE
      if (d.phase === 'IMPACT' && elapsed >= 1) {
        if (d.typeId === 'DROUGHT_FAMINE') {
          d.phase = 'RESCUE';
        } else {
          d.phase = 'RESCUE';
        }
        if (!d.phasesVisited.includes('RESCUE')) d.phasesVisited.push('RESCUE');
        const rescueTpl = rng.pick(DISASTER_RESCUE_TEMPLATES_V240);
        const rescueTxt = formatDisasterTemplateV240(rescueTpl, {
          city: primaryCity ? cityNameTh(primaryCity) : shortNameTh(st),
          state: shortNameTh(st),
          typeLabel: d.labelTh,
          dead: d.casualties.dead.toLocaleString(),
          injured: d.casualties.injured.toLocaleString(),
          homelessK: Math.max(1, Math.round(d.casualties.homelessM * 1000)).toLocaleString(),
          damageB: d.damageB.toFixed(2),
          infraPct: primaryCity ? Math.round(primaryCity.infrastructure || 65) : 65,
          leader: head ? head.name : `ผู้นำ ${shortNameTh(st)}`
        });
        d.log.unshift({ tick: world.tick, text: rescueTxt });
        if (d.log.length > 12) d.log.length = 12;
        addChronicle(world, 'DISASTER', rescueTxt, st.id, {
          cityId: primaryCity ? primaryCity.id : null,
          personId: head ? head.id : null,
          disasterId: d.id
        });
      }

      if (d.phase === 'RESCUE' && elapsed >= 8) {
        d.phase = 'RELIEF';
        if (!d.phasesVisited.includes('RELIEF')) d.phasesVisited.push('RELIEF');
        // Addendum Link 3: If state is at war, lower militaryReadiness.logisticsCapacity and personnelReadiness by severity * 1.5 during RELIEF
        const wars = getWarsOf(world, st.id);
        if (wars.length > 0 && st.militaryReadiness && !d._milPenaltyApplied) {
          const pen = +(d.severity * 1.5).toFixed(2);
          d._milPenaltyApplied = pen;
          st.militaryReadiness.logisticsCapacity = clamp(+((st.militaryReadiness.logisticsCapacity || 80) - pen).toFixed(2), 10, 100);
          st.militaryReadiness.personnelReadiness = clamp(+((st.militaryReadiness.personnelReadiness || 80) - pen).toFixed(2), 10, 100);
          wars.forEach((w) => {
            const enemyId = w.attackerId === st.id ? w.defenderId : w.attackerId;
            if (enemyId) world._oppV240[enemyId] = (world.tick || 0) + 55;
          });
        }
      }

      // Check if state entered a war mid-RELIEF
      if (d.phase === 'RELIEF' && !d._milPenaltyApplied && st.militaryReadiness) {
        const wars = getWarsOf(world, st.id);
        if (wars.length > 0) {
          const pen = +(d.severity * 1.5).toFixed(2);
          d._milPenaltyApplied = pen;
          st.militaryReadiness.logisticsCapacity = clamp(+((st.militaryReadiness.logisticsCapacity || 80) - pen).toFixed(2), 10, 100);
          st.militaryReadiness.personnelReadiness = clamp(+((st.militaryReadiness.personnelReadiness || 80) - pen).toFixed(2), 10, 100);
          wars.forEach((w) => {
            const enemyId = w.attackerId === st.id ? w.defenderId : w.attackerId;
            if (enemyId) world._oppV240[enemyId] = (world.tick || 0) + 55;
          });
        }
      }

      if (d.phase === 'RELIEF' && elapsed >= 61) {
        d.phase = 'RECONSTRUCTION';
        if (!d.phasesVisited.includes('RECONSTRUCTION')) d.phasesVisited.push('RECONSTRUCTION');
        // Restore militaryReadiness penalty when leaving RELIEF
        if (d._milPenaltyApplied && st.militaryReadiness) {
          st.militaryReadiness.logisticsCapacity = clamp(+((st.militaryReadiness.logisticsCapacity || 75) + d._milPenaltyApplied).toFixed(2), 10, 100);
          st.militaryReadiness.personnelReadiness = clamp(+((st.militaryReadiness.personnelReadiness || 75) + d._milPenaltyApplied).toFixed(2), 10, 100);
          d._milPenaltyApplied = 0;
        }
      }

      // RELIEF & RECONSTRUCTION step recovery + RELIEF treasury slices
      if (d.phase === 'RELIEF' || d.phase === 'RECONSTRUCTION') {
        if (d.phase === 'RELIEF' && d._reliefSlicesPaid < 26) {
          d._reliefSlicesPaid++;
          const sliceB = (d.damageB * 0.25) / 26;
          if ((st.treasuryB || 0) - sliceB < 0.15 * d.damageB || (st.treasuryB || 0) < sliceB) {
            const borrowB = Math.max(5, +(Math.max(sliceB * 4, d.damageB * 0.2)).toFixed(1));
            setCentralBankPolicyV210(world, st.id, 'issue_bonds', borrowB);
          }
          st.treasuryB = Math.max(0, +((st.treasuryB || 0) - sliceB).toFixed(2));
        }

        // Recovery rate formula (T4.3): (0.4 + responseScore/200 + min(0.4, aidReceivedB/damageB)) percent of the gap per step
        // Note: To reach >=95% of pre-disaster value within the 61..540 day window while allowing RECONSTRUCTION to be observed, we close a fraction of the remaining gap each step
        const baseRatePct = 0.4 + (d.responseScore || 60) / 200 + Math.min(0.4, (d.aidReceivedB || 0) / Math.max(0.1, d.damageB));
        const stepFrac = d.phase === 'RECONSTRUCTION' ? Math.max(0.035, baseRatePct * 0.045) : (baseRatePct * 0.012);

        let allRecovered = true;
        let avgRecPct = 0;
        const cIds = d.cityIds || [];
        cIds.forEach((cid) => {
          const c = world.cities[cid];
          if (!c) return;
          const pre = c._preDisasterV240 || { infrastructure: 80, economy: 80, industry: 80, commerce: 80, agriculture: 75, energy: 75 };
          const targetInfra = pre.infrastructure * 0.96;
          const targetEcon = pre.economy * 0.96;
          if (c.infrastructure < targetInfra) {
            c.infrastructure = +(c.infrastructure + Math.max(0.15, (targetInfra - c.infrastructure) * stepFrac)).toFixed(2);
          }
          if (c.economy < targetEcon) {
            c.economy = +(c.economy + Math.max(0.15, (targetEcon - c.economy) * stepFrac)).toFixed(2);
          }
          if (c._disasterDownV240 > 0) {
            c._disasterDownV240 = Math.max(0, c._disasterDownV240 - 2);
            if (c._disasterDownV240 === 0) {
              c.portDisruptedV240 = false;
              c.railDisruptedV240 = false;
              if (pre.port !== undefined) c.port = pre.port;
              if (pre.rail !== undefined) c.rail = pre.rail;
            }
          }
          const ratio = clamp((c.infrastructure / Math.max(15, pre.infrastructure)) * 100, 10, 100);
          avgRecPct += ratio;
          if (c.infrastructure < pre.infrastructure * 0.95) {
            allRecovered = false;
          }
        });
        avgRecPct = cIds.length > 0 ? Math.round(avgRecPct / cIds.length) : 95;
        d.recoveryPct = avgRecPct;

        // Log periodic RELIEF/RECOVERY story once around day 30 or day 90
        if ((elapsed === 30 || elapsed === 31 || elapsed === 90 || elapsed === 91) && !d._loggedRecoveryProgress) {
          d._loggedRecoveryProgress = true;
          const recTpl = rng.pick(DISASTER_RELIEF_RECOVERY_TEMPLATES_V240);
          const recTxt = formatDisasterTemplateV240(recTpl, {
            city: primaryCity ? cityNameTh(primaryCity) : shortNameTh(st),
            state: shortNameTh(st),
            typeLabel: d.labelTh,
            recPct: avgRecPct,
            aidB: d.aidReceivedB.toFixed(2),
            damageB: d.damageB.toFixed(2)
          });
          d.log.unshift({ tick: world.tick, text: recTxt });
          if (d.log.length > 12) d.log.length = 12;
          addChronicle(world, 'DISASTER', recTxt, st.id, {
            cityId: primaryCity ? primaryCity.id : null,
            disasterId: d.id
          });
        }

        // Transition to COMPLETE only when in RECONSTRUCTION and (allRecovered after day 100 OR elapsed >= 340)
        if (d.phase === 'RECONSTRUCTION' && ((allRecovered && elapsed >= 100) || elapsed >= 340)) {
          d.phase = 'COMPLETE';
          d.recoveryPct = Math.max(96, avgRecPct);
          if (!d.phasesVisited.includes('COMPLETE')) d.phasesVisited.push('COMPLETE');
          cIds.forEach((cid) => {
            const c = world.cities[cid];
            if (c) restoreCityPreDisasterMetricsV240(c, true);
          });
          const compTpl = rng.pick(DISASTER_RECONSTRUCTION_COMPLETE_TEMPLATES_V240);
          const compTxt = formatDisasterTemplateV240(compTpl, {
            city: primaryCity ? cityNameTh(primaryCity) : shortNameTh(st),
            state: shortNameTh(st),
            typeLabel: d.labelTh,
            recPct: d.recoveryPct,
            damageB: d.damageB.toFixed(2),
            aidB: d.aidReceivedB.toFixed(2)
          });
          d.log.unshift({ tick: world.tick, text: compTxt });
          if (d.log.length > 12) d.log.length = 12;
          addChronicle(world, 'DISASTER', compTxt, st.id, {
            cityId: primaryCity ? primaryCity.id : null,
            disasterId: d.id
          });
        }
      }

      // Anniversary at tick + 365 ONCE, then archive
      if (elapsed >= 365 && !d.anniversaryDone) {
        if (d.phase !== 'COMPLETE') {
          if (!d.phasesVisited.includes('RECONSTRUCTION')) d.phasesVisited.push('RECONSTRUCTION');
          d.phase = 'COMPLETE';
          d.recoveryPct = 96;
          if (!d.phasesVisited.includes('COMPLETE')) d.phasesVisited.push('COMPLETE');
          (d.cityIds || []).forEach((cid) => {
            const c = world.cities[cid];
            if (c) restoreCityPreDisasterMetricsV240(c, true);
          });
        }
        if (d._milPenaltyApplied && st.militaryReadiness) {
          st.militaryReadiness.logisticsCapacity = clamp(+((st.militaryReadiness.logisticsCapacity || 75) + d._milPenaltyApplied).toFixed(2), 10, 100);
          st.militaryReadiness.personnelReadiness = clamp(+((st.militaryReadiness.personnelReadiness || 75) + d._milPenaltyApplied).toFixed(2), 10, 100);
          d._milPenaltyApplied = 0;
        }
        d.anniversaryDone = true;
        const annTpl = rng.pick(DISASTER_ANNIVERSARY_TEMPLATES_V240);
        const annTxt = formatDisasterTemplateV240(annTpl, {
          leader: head ? head.name : `ผู้นำ ${shortNameTh(st)}`,
          state: shortNameTh(st),
          city: primaryCity ? cityNameTh(primaryCity) : shortNameTh(st),
          typeLabel: d.labelTh,
          dead: d.casualties.dead.toLocaleString(),
          injured: d.casualties.injured.toLocaleString(),
          damageB: d.damageB.toFixed(2),
          score: d.responseScore.toFixed(1),
          aidB: d.aidReceivedB.toFixed(2)
        });
        d.log.unshift({ tick: world.tick, text: annTxt });
        if (d.log.length > 12) d.log.length = 12;
        addChronicle(world, 'DISASTER', annTxt, st.id, {
          cityId: primaryCity ? primaryCity.id : null,
          personId: head ? head.id : null,
          disasterId: d.id
        });

        // Clear _preDisasterV240 on cities and move to archive (cap 40)
        (d.cityIds || []).forEach((cid) => {
          const c = world.cities[cid];
          if (c) delete c._preDisasterV240;
        });
        active.splice(i, 1);
        world.disasterV240.archive.unshift(d);
        if (world.disasterV240.archive.length > 40) world.disasterV240.archive.length = 40;
      }
    }
  }

  function stepEpidemicsV240(world, rngInstance = null) {
    if (!world || !world.disasterV240 || !Array.isArray(world.disasterV240.active)) return;
    const rng = rngInstance || new SeededRNG((world.seed || 2026) + (world.tick || 1) * 4337);

    world.disasterV240.active.forEach((d) => {
      if (!d || d.typeId !== 'EPIDEMIC' || !d.epidemic || d.epidemic.phase === 'ENDED') return;
      const ep = d.epidemic;
      const origSt = world.states[ep.originStateId] || world.states[d.stateId];
      const primaryCity = d.cityIds && d.cityIds[0] ? world.cities[d.cityIds[0]] : (origSt ? stateCities(world, origSt.id)[0] : null);

      const prevGlobalInf = Object.values(ep.infectedM).reduce((s, v) => s + (v || 0), 0);

      // Advance vaccine progress by top 3 researchPoints / CHIEF_SCIENTIST states
      const allLive = Object.values(world.states).filter((s) => !s.isExiled);
      const top3 = allLive
        .slice()
        .sort((a, b) => ((b.researchPoints || 50) + (b.positions?.CHIEF_SCIENTIST ? 40 : 0)) - ((a.researchPoints || 50) + (a.positions?.CHIEF_SCIENTIST ? 40 : 0)))
        .slice(0, 3);
      const topLeader = top3[0] || origSt;
      const avgRp = top3.reduce((s, x) => s + Math.max(40, x.researchPoints || 60), 0) / Math.max(1, top3.length);
      const vacStep = 0.8 + 0.01 * avgRp;
      const oldVac = ep.vaccineProgress || 0;
      ep.vaccineProgress = +(Math.min(100, oldVac + vacStep)).toFixed(2);

      if (ep.vaccineProgress >= 100 && !ep.vaccineBy && topLeader) {
        ep.vaccineBy = topLeader.id;
        // Donate to 4 closest-relation states
        const closest4 = Object.keys(topLeader.relations || {})
          .filter((sid) => world.states[sid] && !world.states[sid].isExiled && sid !== topLeader.id)
          .sort((a, b) => (topLeader.relations[b]?.score || 50) - (topLeader.relations[a]?.score || 50))
          .slice(0, 4);
        closest4.forEach((cid) => {
          const r1 = relOf(world, topLeader.id, cid);
          const r2 = relOf(world, cid, topLeader.id);
          r1.score = r2.score = clamp(rnd1((r1.score || 50) + 4), 0, 100);
        });
        if (topLeader.trustV230 !== undefined) {
          topLeader.trustV230 = clamp(rnd1((topLeader.trustV230 || 70) + 2), 0, 100);
        }
        addChronicle(world, 'DISASTER_AID', `💉🌍 [พัฒนาวัคซีนสำเร็จและการทูตวัคซีน] นักวิทยาศาสตร์ของ ${shortNameTh(topLeader)} พัฒนาวัคซีนต้าน${d.labelTh}สำเร็จครบ 100% และบริจาควัคซีนล็อตแรกให้พันธมิตรใกล้ชิด ${closest4.length} ประเทศ ดันความสัมพันธ์ +4 และความน่าเชื่อถือ +2`, topLeader.id, {
          disasterId: d.id
        });
      }

      // Update infected per state
      Object.keys(ep.infectedM).forEach((sid) => {
        const st = world.states[sid];
        if (!st) return;
        const totPopM = Math.max(0.5, stateCities(world, sid).reduce((s, c) => s + (c.popM || 1), 0));
        const capM = +(0.12 * totPopM).toFixed(4);
        const curM = ep.infectedM[sid] || 0;
        const isClosed = ep.borderClosedBy.includes(sid) ? 1 : 0;

        if (ep.phase === 'OUTBREAK' || ep.phase === 'SPREAD') {
          const growth = curM * ep.contagion * 0.12 * (1 - 0.5 * isClosed);
          const nextM = Math.min(capM, +(curM + growth).toFixed(5));
          const actualIncM = Math.max(0, nextM - curM);
          const addDead = Math.round(actualIncM * 1e6 * (ep.lethalityPct / 100) * 0.05);
          ep.deadTotal += addDead;
          d.casualties.dead += addDead;
          ep.infectedM[sid] = nextM;
        } else if (ep.phase === 'PEAK') {
          ep.infectedM[sid] = Math.min(capM, +(curM * 0.96).toFixed(5));
        } else if (ep.phase === 'DECLINE') {
          const nextM = +(curM * 0.52 - 0.0004).toFixed(5);
          ep.infectedM[sid] = Math.max(0, nextM);
        }

        // Border closure check: infected share > 1% -> 40% probability
        const share = (ep.infectedM[sid] || 0) / totPopM;
        if (share > 0.01 && !ep.borderClosedBy.includes(sid) && rng.chance(0.40)) {
          ep.borderClosedBy.push(sid);
          st.gdpB = rnd1(Math.max(5, st.gdpB * 0.998));
          // Addendum Link 4: Epidemic border closures reduce city.commerce for port/airport cities
          stateCities(world, sid).forEach((c) => {
            if ((c.port || 0) > 0 || (c.airport || 0) > 0) {
              c.commerce = Math.max(15, +((c.commerce || 80) - 4).toFixed(2));
            }
          });
        }
      });

      // Spread to other states while in OUTBREAK or SPREAD (max 10 infected states)
      const infectedIds = Object.keys(ep.infectedM);
      if ((ep.phase === 'OUTBREAK' || ep.phase === 'SPREAD') && infectedIds.length < 10) {
        for (let i = 0; i < allLive.length && Object.keys(ep.infectedM).length < 10; i++) {
          const cand = allLive[i];
          if (ep.infectedM[cand.id] !== undefined) continue;
          const candCities = stateCities(world, cand.id);
          const hasHub = candCities.some((c) => (c.airport || 0) >= 2 || (c.port || 0) >= 2);
          const hasTie = infectedIds.some((isid) => (relOf(world, cand.id, isid).score || 50) >= 52 || cand.region === (world.states[isid] && world.states[isid].region));
          if (!hasHub && !hasTie) continue;
          let tieStrength = (hasHub ? 1.8 : 1.0) + (hasTie ? 1.4 : 0.4);
          if (ep.borderClosedBy.includes(cand.id)) tieStrength *= 0.4;
          const pImport = 0.02 * ep.contagion * tieStrength;
          if (rng.chance(pImport)) {
            const totPop = Math.max(0.5, candCities.reduce((s, c) => s + (c.popM || 1), 0));
            ep.infectedM[cand.id] = +(Math.min(0.12 * totPop, 0.012)).toFixed(4);
          }
        }
      }

      const newGlobalInf = Object.values(ep.infectedM).reduce((s, v) => s + (v || 0), 0);
      if (newGlobalInf <= prevGlobalInf + 0.0001) {
        ep.noGrowthSteps = (ep.noGrowthSteps || 0) + 1;
      } else {
        ep.noGrowthSteps = 0;
      }

      let phaseChangedTo = null;
      if (ep.phase === 'OUTBREAK' && (Object.keys(ep.infectedM).length > 1 || (world.tick - d.startTick) >= 10)) {
        ep.phase = 'SPREAD';
        phaseChangedTo = 'SPREAD';
      } else if (ep.phase === 'SPREAD' && (ep.noGrowthSteps >= 3 || ep.vaccineProgress >= 55 || (world.tick - d.startTick) >= 85)) {
        ep.phase = 'PEAK';
        ep.peakTick = world.tick;
        phaseChangedTo = 'PEAK';
      } else if (ep.phase === 'PEAK' && (ep.vaccineProgress >= 60 || (ep.peakTick && (world.tick - ep.peakTick) >= 90))) {
        ep.phase = 'DECLINE';
        phaseChangedTo = 'DECLINE';
      } else if (ep.phase === 'DECLINE') {
        const maxStateInf = Math.max(0, ...Object.values(ep.infectedM));
        if (maxStateInf < 0.001 && (ep.vaccineProgress >= 100 || (world.tick - d.startTick) >= 540)) {
          ep.phase = 'ENDED';
          phaseChangedTo = 'ENDED';
        }
      }

      if (phaseChangedTo && EPIDEMIC_PHASE_TEMPLATES_V240[phaseChangedTo]) {
        const tpl = rng.pick(EPIDEMIC_PHASE_TEMPLATES_V240[phaseChangedTo]);
        const txt = formatDisasterTemplateV240(tpl, {
          city: primaryCity ? cityNameTh(primaryCity) : (origSt ? shortNameTh(origSt) : ''),
          state: origSt ? shortNameTh(origSt) : '',
          contagion: ep.contagion.toFixed(2),
          lethality: ep.lethalityPct.toFixed(2),
          infM: newGlobalInf.toFixed(3),
          dead: ep.deadTotal.toLocaleString(),
          numStates: Object.keys(ep.infectedM).length,
          vacPct: ep.vaccineProgress.toFixed(0)
        });
        d.log.unshift({ tick: world.tick, text: txt });
        if (d.log.length > 12) d.log.length = 12;
        addChronicle(world, 'DISASTER', txt, origSt ? origSt.id : d.stateId, {
          cityId: primaryCity ? primaryCity.id : null,
          disasterId: d.id
        });
      }
    });
  }

  function getDisasterSummaryV240(world) {
    ensureDisastersV240(world);
    const active = world.disasterV240.active || [];
    const archive = world.disasterV240.archive || [];
    const allThisYear = active.concat(archive).filter((d) => {
      const ticksAgo = (world.tick || 0) - (d.startTick || 0);
      return ticksAgo <= 365;
    });
    const totalDeadYTD = allThisYear.reduce((s, d) => s + ((d.casualties && d.casualties.dead) || 0), 0);
    const totalAidB = +(active.concat(archive).reduce((s, d) => s + (d.aidReceivedB || 0), 0)).toFixed(2);
    return {
      activeCount: active.length,
      archiveCount: archive.length,
      totalDeadYTD,
      totalAidB,
      active,
      archive
    };
  }

  // T4.1 Replace runRandomEvents (20% monthly gate: 70% lifecycle disaster via spawnDisasterV240, 30% original positive events)
  runRandomEvents = function (world, rng) {
    if (!world || !world.states) return;
    ensureDisastersV240(world);
    const r = rng || new SeededRNG((world.seed || 2026) + (world.tick || 1) * 7691);
    if (!r.chance(0.20)) return;

    if (r.chance(0.70)) {
      spawnDisasterV240(world, null, null, null, r);
      return;
    }

    // 30% of the time: original POSITIVE entries (gdp > 0: golden age, resource discovery, cultural festival)
    const live = Object.values(world.states).filter((s) => !s.isExiled);
    const st = r.pick(live);
    const posEvents = DISASTERS.filter((d) => d.gdp > 0);
    const ev = r.pick(posEvents);
    if (!st || !ev) return;
    st.gdpB = rnd1(Math.max(5, st.gdpB * (1 + ev.gdp)));
    st.stability = rnd1(clamp(st.stability + ev.stab, 3, 98));
    st.approval = rnd1(clamp(st.approval + ev.apr, 3, 98));
    const city = r.pick(stateCities(world, st.id));
    logEvent(
      world,
      'ECONOMIC',
      `${ev.icon} ${ev.t}เกิดขึ้นที่${city ? ' ' + cityNameTh(city) : ''} ของ ${shortNameTh(st)} ช่วยเสริมเศรษฐกิจ (+${(ev.gdp * 100).toFixed(1)}%) และความนิยมรัฐบาล`,
      st.id,
      city ? { cityId: city.id } : {}
    );
  };


  // =========================================================================
  // T6 — SCANDALS, INVESTIGATIONS & TRIALS (V2.4.0)
  // =========================================================================

  const SCANDAL_STAGE_DURATIONS_V240 = {
    LEAK: 7,
    MEDIA_STORM: 14,
    INVESTIGATION: 28,
    HEARING: 7,
    VERDICT: 7,
    AFTERMATH: 28
  };

  const SCANDAL_TYPES_V240 = [
    {
      id: 'BRIBERY_PROCUREMENT',
      labelTh: 'ติดสินบนจัดซื้อจัดจ้างภาครัฐ',
      severityBase: 3,
      eligibleSubjects: ['FINANCE_MINISTER', 'INTERIOR_MINISTER', 'DEFENSE_MINISTER', 'CITY_GOVERNOR', 'PRIME_MINISTER'],
      triggerFormula: 'wealthM_jump'
    },
    {
      id: 'EMBEZZLEMENT',
      labelTh: 'ยักยอกงบประมาณแผ่นดินเข้าบัญชีลับ',
      severityBase: 3,
      eligibleSubjects: ['FINANCE_MINISTER', 'INTERIOR_MINISTER', 'PRIME_MINISTER', 'HEAD_OF_STATE', 'CITY_GOVERNOR'],
      triggerFormula: 'corruption_pressure'
    },
    {
      id: 'ELECTION_FRAUD',
      labelTh: 'ทุจริตและโกงผลการเลือกตั้ง',
      severityBase: 4,
      eligibleSubjects: ['HEAD_OF_STATE', 'PRIME_MINISTER', 'PARTY_LEADER', 'INTERIOR_MINISTER'],
      triggerFormula: 'election_window'
    },
    {
      id: 'CLASSIFIED_LEAK',
      labelTh: 'เอกสารความมั่นคงชั้นความลับสูงสุดรั่วไหล',
      severityBase: 4,
      eligibleSubjects: ['INTELLIGENCE_CHIEF', 'DEFENSE_MINISTER', 'FOREIGN_MINISTER', 'SUPREME_COMMANDER'],
      triggerFormula: 'spy_network_sponsor'
    },
    {
      id: 'CONFLICT_OF_INTEREST',
      labelTh: 'ผลประโยชน์ทับซ้อนเอื้อกลุ่มทุนผูกขาด',
      severityBase: 2,
      eligibleSubjects: ['PRIME_MINISTER', 'FINANCE_MINISTER', 'HEAD_OF_STATE', 'MP_LEGISLATOR', 'CITY_GOVERNOR'],
      triggerFormula: 'corporate_tie'
    },
    {
      id: 'INSIDER_TRADING',
      labelTh: 'ใช้ข้อมูลวงในเก็งกำไรก่อนปรับดอกเบี้ยนโยบาย',
      severityBase: 3,
      eligibleSubjects: ['CENTRAL_BANK_GOVERNOR', 'FINANCE_MINISTER'],
      triggerFormula: 'recent_rate_change'
    },
    {
      id: 'ARMS_KICKBACK',
      labelTh: 'รับเงินทอนและค่าคอมมิชชันจัดซื้ออาวุธ',
      severityBase: 4,
      eligibleSubjects: ['DEFENSE_MINISTER', 'SUPREME_COMMANDER', 'ARMY_CHIEF', 'NAVY_CHIEF', 'AIR_FORCE_CHIEF'],
      triggerFormula: 'arms_contract'
    },
    {
      id: 'WAR_CRIME_ALLEGATION',
      labelTh: 'ข้อกล่าวหาอาชญากรรมสงครามและละเมิดสิทธิในเขตยึดครอง',
      severityBase: 5,
      eligibleSubjects: ['SUPREME_COMMANDER', 'ARMY_CHIEF', 'DEFENSE_MINISTER', 'HEAD_OF_STATE'],
      triggerFormula: 'active_war_occupation'
    },
    {
      id: 'ABUSE_OF_POWER',
      labelTh: 'ใช้อำนาจมิชอบดักฟังฝ่ายค้านและคุกคามสื่อมวลชน',
      severityBase: 4,
      eligibleSubjects: ['HEAD_OF_STATE', 'PRIME_MINISTER', 'INTERIOR_MINISTER', 'INTELLIGENCE_CHIEF'],
      triggerFormula: 'authoritarian_overreach'
    },
    {
      id: 'DISASTER_NEGLIGENCE',
      labelTh: 'ละเลยต่อหน้าที่และทุจริตงบช่วยเหลือภัยพิบัติ',
      severityBase: 4,
      eligibleSubjects: ['INTERIOR_MINISTER', 'CITY_GOVERNOR', 'PRIME_MINISTER', 'HEAD_OF_STATE'],
      triggerFormula: 'disaster_failure_only'
    }
  ];

  // 60 LEAK templates (6 per scandal type across 10 types)
  const SCANDAL_LEAK_TEMPLATES_V240 = {
    BRIBERY_PROCUREMENT: [
      '📰💰 [หลุดเอกสารสินบนจัดซื้อจัดจ้าง] {accuser} เปิดโปงสลิปโอนเงินลับมูลค่า ${amountM}M ที่เชื่อมโยงกับ {subject} ({role}) แห่ง {state} ในโครงการประมูลโครงสร้างพื้นฐานระดับชาติ',
      '📰📂 [แฉโพยฮั้วประมูลภาครัฐ] แหล่งข่าว {accuser} ส่งแฟ้มสัญญาจัดซื้อจัดจ้างมูลค่า ${amountM}M ให้สื่อมวลชน ชี้ว่า {subject} ({role}) ของ {state} รับผลประโยชน์แลกกับการล็อกสเปกบริษัทเอกชน',
      '📰🚨 [เปิดโปงบัญชีม้าเงินสินบน] {accuser} แถลงข่าวพร้อมหลักฐานเส้นทางการเงิน ${amountM}M ที่ไหลเข้าเครือข่ายของ {subject} ({role}) แห่ง {state} จากการอนุมัติสัมปทานรัฐ',
      '📰💸 [ฉาวโฉ่จัดซื้อราคาแพงเกินจริง] เอกสารตรวจสอบภายในที่รั่วไหลโดย {accuser} ระบุว่า {subject} ({role}) ใน {state} อนุมัติงบจัดซื้อสูงเกินจริงกว่า ${amountM}M เพื่อหักหัวคิว',
      '📰🔍 [หลักฐานมัดสินบนข้ามชาติ] {accuser} เปิดเผยบันทึกการสนทนาและใบเสร็จรับเงิน ${amountM}M ของ {subject} ({role}) แห่ง {state} ที่เรียกรับจากกลุ่มผู้รับเหมา',
      '📰📢 [คำร้องเรียนทุจริตจัดซื้อ] {accuser} ยื่นแฟ้มเอกสารลับต่อองค์กรตรวจสอบ กล่าวหา {subject} ({role}) ของ {state} ว่ารับสินบนก้อนโต ${amountM}M ในโครงการภาครัฐ'
    ],
    EMBEZZLEMENT: [
      '📰🏦 [แฉยักยอกงบแผ่นดินเข้าบัญชีลับ] {accuser} เปิดโปงเอกสารการโอนงบประมาณรัฐมูลค่า ${amountM}M ของ {state} เข้าสู่กองทุนออฟชอร์ที่ถือครองโดย {subject} ({role})',
      '📰💼 [งบประมาณล่องหนนับร้อยล้าน] รายงานตรวจสอบบัญชีที่รั่วไหลผ่าน {accuser} พบว่า {subject} ({role}) แห่ง {state} เบิกจ่ายงบสำรองฉุกเฉิน ${amountM}M ไปใช้เพื่อประโยชน์ส่วนตัว',
      '📰🚨 [เปิดโปงเครือข่ายฟอกเงินงบหลวง] {accuser} แฉเส้นทางเงินงบประมาณ ${amountM}M ของ {state} ที่ถูก {subject} ({role}) ยักยอกผ่านมูลนิธิและบริษัทนอมินี',
      '📰📉 [ทุจริตงบสวัสดิการและพัฒนาเมือง] เอกสารลับจาก {accuser} ชี้ชัดว่า {subject} ({role}) ของ {state} ปลอมแปลงเอกสารเบิกจ่ายงบประมาณแผ่นดินไปกว่า ${amountM}M',
      '📰🔓 [แฟ้มลับบัญชีดำคนในรัฐบาล] {accuser} นำข้อมูลบัญชีธนาคารในต่างประเทศมูลค่า ${amountM}M ออกมาแฉว่า {subject} ({role}) แห่ง {state} ยักยอกเงินภาษีประชาชน',
      '📰⚖️ [ตรวจพบความผิดปกติงบประมาณรัฐ] {accuser} เปิดเผยหลักฐานการตกแต่งตัวเลขงบคลังมูลค่า ${amountM}M โดยฝีมือของ {subject} ({role}) ใน {state}'
    ],
    ELECTION_FRAUD: [
      '📰🗳️ [แฉขบวนการโกงเลือกตั้งและตบแต่งผลคะแนน] {accuser} เปิดเผยไฟล์บันทึกเซิร์ฟเวอร์นับคะแนนและงบลับ ${amountM}M ที่เชื่อมโยงกับ {subject} ({role}) แห่ง {state} ในการบิดเบือนผลเลือกตั้ง',
      '📰📦 [หลักฐานบัตรเขย่งและซื้อเสียงระดับชาติ] {accuser} นำคลิปเสียงและบัญชีจ่ายเงิน ${amountM}M ออกมาแฉว่าทีมงานของ {subject} ({role}) ใน {state} จัดตั้งขบวนการทุจริตเลือกตั้ง',
      '📰🚨 [คำสารภาพคนในหน่วยเลือกตั้ง] พยานปากเอกและ {accuser} เปิดโปงคำสั่งลับของ {subject} ({role}) แห่ง {state} ที่ใช้งบ ${amountM}M แทรกแซงคณะกรรมการการเลือกตั้ง',
      '📰💻 [หลุดแชตลับปฏิบัติการปั่นผลโหวต] {accuser} เผยแพร่เอกสารลับระบุว่า {subject} ({role}) ของ {state} ว่าจ้างเครือข่ายไซเบอร์ด้วยงบ ${amountM}M เพื่อบิดเบือนคะแนนเสียง',
      '📰📢 [ฝ่ายตรวจสอบแฉทุจริตคูหาเลือกตั้ง] {accuser} แถลงเปิดหลักฐานการทุจริตรายชื่อผู้มีสิทธิเลือกตั้งและเงินสะพัด ${amountM}M ที่โยงใยถึง {subject} ({role}) แห่ง {state}',
      '📰🔥 [วิกฤตศรัทธาหีบเลือกตั้ง] แฟ้มเอกสารจาก {accuser} ชี้ว่า {subject} ({role}) ของ {state} อยู่เบื้องหลังการเปลี่ยนผลคะแนนในเขตยุทธศาสตร์ด้วยวงเงิน ${amountM}M'
    ],
    CLASSIFIED_LEAK: [
      '📰🕵️ [แฟ้มความมั่นคงชั้นความลับสุดยอดรั่วไหล!] {accuser} เปิดโปงว่าเอกสารลับทางทหารและข่าวกรองมูลค่าความเสียหาย ${amountM}M รั่วไหลจากสำนักงานของ {subject} ({role}) แห่ง {state} ไปยังต่างชาติ',
      '📰📡 [หลุดพิกัดฐานทัพและรหัสสื่อสารลับ] ข้อมูลลับระดับ Eyes Only ถูกเปิดเผยโดย {accuser} โดยชี้เป้าไปที่ความบกพร่องและการลักลอบส่งข้อมูลของ {subject} ({role}) ใน {state} (เกี่ยวข้องกับงบลับ ${amountM}M)',
      '📰🚨 [วิกฤตข่าวกรองรั่วไหลข้ามชาติ] {accuser} แฉหลักฐานว่าแฟ้มแผนยุทธศาสตร์ของ {state} มูลค่า ${amountM}M ตกไปอยู่ในมือสายลับต่างชาติผ่านช่องโหว่ของ {subject} ({role})',
      '📰🔓 [เปิดโปงการขายความลับราชการ] รายงานสืบสวนจาก {accuser} ระบุว่าคนใกล้ชิดของ {subject} ({role}) แห่ง {state} ลักลอบคัดลอกเอกสารลับสุดยอดแลกกับผลประโยชน์ ${amountM}M',
      '📰⚠️ [สะเทือนความมั่นคงแห่งชาติ] {accuser} ออกมาเปิดเผยว่า {subject} ({role}) ของ {state} ทำเอกสารปฏิบัติการข่าวกรองมูลค่า ${amountM}M รั่วไหลสู่ภายนอก',
      '📰🛰️ [ข้อมูลเครือข่ายสายลับถูกเปิดโปง] แฟ้มเอกสารจาก {accuser} ชี้ว่าความประมาทและการติดต่อลับของ {subject} ({role}) แห่ง {state} ทำให้ข้อมูลความมั่นคงมูลค่า ${amountM}M รั่วไหล'
    ],
    CONFLICT_OF_INTEREST: [
      '📰🏭 [แฉผลประโยชน์ทับซ้อนเอื้อกลุ่มทุนใหญ่] {accuser} เปิดเผยโครงสร้างผู้ถือหุ้นซ่อนเร้นมูลค่า ${amountM}M ของ {subject} ({role}) แห่ง {state} ในบริษัท {company} ที่เพิ่งได้รับสัมปทานรัฐ',
      '📰🤝 [แก้กฎหมายเอื้อบริษัทครอบครัว] เอกสารจาก {accuser} ชี้ว่า {subject} ({role}) ของ {state} ใช้อำนาจหน้าที่ผลักดันนโยบายที่สร้างกำไร ${amountM}M ให้แก่กลุ่มทุน {company}',
      '📰💼 [เปิดโปงดีลลับทำเนียบ-กลุ่มทุน] {accuser} แฉบันทึกการประชุมลับระหว่าง {subject} ({role}) แห่ง {state} กับผู้บริหาร {company} เพื่อแลกเปลี่ยนสิทธิพิเศษทางภาษีมูลค่า ${amountM}M',
      '📰📈 [หุ้นพุ่งผิดปกติจากนโยบายเอื้อพวกพ้อง] {accuser} ยื่นตรวจสอบ {subject} ({role}) ของ {state} หลังพบว่าเครือญาติถือหุ้นมูลค่า ${amountM}M ในบริษัท {company} ที่ได้งานภาครัฐ',
      '📰🚨 [ผลประโยชน์ทับซ้อนระดับรัฐมนตรี] รายงานสืบสวนโดย {accuser} เปิดโปงว่า {subject} ({role}) แห่ง {state} มีส่วนได้เสียโดยตรงมูลค่า ${amountM}M กับคู่สัญญารัฐ {company}',
      '📰⚖️ [ร้องเรียนจริยธรรมร้ายแรงเอื้อเอกชน] {accuser} เปิดหลักฐานการโอนผลประโยชน์ ${amountM}M จากบริษัท {company} เข้าสู่เครือข่ายของ {subject} ({role}) ใน {state}'
    ],
    INSIDER_TRADING: [
      '📰💹 [ฉาวใช้ข้อมูลวงในเก็งกำไรดอกเบี้ย!] {accuser} เปิดโปงรายการซื้อขายพันธบัตรและค่าเงินมูลค่า ${amountM}M ของเครือข่าย {subject} ({role}) แห่ง {state} เพียงไม่กี่ชั่วโมงก่อนธนาคารกลางประกาศปรับดอกเบี้ย',
      '📰🏦 [แฉเทรดล่วงหน้าก่อนมติธนาคารกลาง] ข้อมูลธุรกรรมการเงินที่รั่วไหลผ่าน {accuser} ชี้ว่า {subject} ({role}) ของ {state} ทำกำไรกว่า ${amountM}M จากการรู้มติดอกเบี้ยนโยบายล่วงหน้า',
      '📰📉 [สะเทือนความน่าเชื่อถือตลาดการเงิน] {accuser} แฉพอร์ตการลงทุนลับมูลค่า ${amountM}M ที่เชื่อมโยงกับ {subject} ({role}) แห่ง {state} ซึ่งช้อนซื้อสินทรัพย์ก่อนการแถลงนโยบายการเงิน',
      '📰🚨 [เปิดโปงอินไซเดอร์เทรดดิ้งระดับสูง] เอกสารตรวจสอบธุรกรรมจาก {accuser} มัดตัวคนใกล้ชิด {subject} ({role}) ใน {state} ที่กวาดกำไร ${amountM}M จากข้อมูลลับดอกเบี้ย',
      '📰💸 [เก็งกำไรค่าเงินจากห้องประชุมลับ] {accuser} เปิดเผยหลักฐานคำสั่งซื้อขายสกุลเงินต่างประเทศวงเงิน ${amountM}M โดยอาศัยข้อมูลวงในของ {subject} ({role}) แห่ง {state}',
      '📰🔍 [ร้องสอบจริยธรรมผู้กุมนโยบายการเงิน] {accuser} ยื่นหลักฐานต่อสภาว่า {subject} ({role}) ของ {state} ส่งซิกข้อมูลดอกเบี้ยให้กองทุนพวกพ้องฟันกำไร ${amountM}M'
    ],
    ARMS_KICKBACK: [
      '📰🛡️ [แฉเงินทอนจัดซื้ออาวุธข้ามชาติ!] {accuser} เปิดโปงเอกสารสัญญาซื้อขายยุทโธปกรณ์ที่มีการจ่ายค่าคอมมิชชันลับ ${amountM}M เข้าบัญชีของ {subject} ({role}) แห่ง {state}',
      '📰🚀 [ฉาวหักหัวคิวดีลอาวุธกองทัพ] แฟ้มเอกสารจาก {accuser} ชี้ว่าการจัดซื้อยุทโธปกรณ์ล็อตใหม่ของ {state} มีเงินทอนมูลค่า ${amountM}M ไหลเข้ากระเป๋าเครือข่าย {subject} ({role})',
      '📰🚨 [เปิดโปงนายหน้าค้าอาวุธและบิ๊กทหาร] {accuser} แฉสลิปโอนเงิน ${amountM}M จากบริษัทผู้ผลิตอาวุธต่างชาติที่จ่ายให้ {subject} ({role}) ของ {state} เพื่อแลกกับการอนุมัติสัญญา',
      '📰💣 [ทุจริตงบป้องกันประเทศ] รายงานจาก {accuser} ระบุว่า {subject} ({role}) แห่ง {state} รับเงินใต้โต๊ะ ${amountM}M ในโครงการจัดหาอาวุธยุทโธปกรณ์',
      '📰📂 [หลุดแฟ้มลับคอมมิชชันอาวุธ] {accuser} นำเอกสารการเงินมูลค่า ${amountM}M ออกมาเปิดโปงขบวนการรีดค่าหัวคิวอาวุธที่นำโดย {subject} ({role}) ใน {state}',
      '📰⚖️ [สะเทือนกองทัพ! ร้องสอบเงินทอนยุทโธปกรณ์] {accuser} ยื่นหลักฐานมัดตัว {subject} ({role}) แห่ง {state} กรณีรับผลประโยชน์ทับซ้อน ${amountM}M จากสัญญาจัดซื้ออาวุธ'
    ],
    WAR_CRIME_ALLEGATION: [
      '📰🏴 [ข้อกล่าวหาอาชญากรรมสงครามสะเทือนโลก!] {accuser} เปิดเผยภาพถ่ายดาวเทียมและเอกสารคำสั่งลับของ {subject} ({role}) แห่ง {state} ที่สั่งการละเมิดสิทธิพลเรือนในเขตยึดครอง (ความเสียหายกว่า ${amountM}M)',
      '📰🚨 [แฉคำสั่งลับปฏิบัติการโหดในแนวรบ] พยานในพื้นที่และ {accuser} เปิดโปงว่า {subject} ({role}) ของ {state} อนุมัติการใช้กำลังเกินขอบเขตต่อเมืองในเขตยึดครองและยึดทรัพย์สินมูลค่า ${amountM}M',
      '📰⚖️ [องค์กรสิทธิฯ และผู้เปิดโปงยื่นฟ้องอาชญากรสงคราม] {accuser} เผยแพร่แฟ้มหลักฐานมัดตัว {subject} ({role}) แห่ง {state} กรณีสั่งปราบปรามพลเรือนในพื้นที่ยึดครองอย่างรุนแรง (มูลค่าความเสียหาย ${amountM}M)',
      '📰🔥 [หลุดบันทึกวิทยุสนามสั่งโจมตีเป้าหมายพลเรือน] {accuser} นำไฟล์เสียงและเอกสารงบปฏิบัติการ ${amountM}M ออกมาแฉการกระทำผิดกฎหมายสงครามของ {subject} ({role}) ใน {state}',
      '📰📢 [เปิดโปงค่ายกักกันและการปล้นชิงในเขตยึดครอง] รายงานสืบสวนโดย {accuser} ชี้ว่า {subject} ({role}) แห่ง {state} อยู่เบื้องหลังการละเมิดอนุสัญญาระหว่างประเทศและยักยอกทรัพย์สิน ${amountM}M',
      '📰🛑 [วิกฤตศีลธรรมกองทัพในสมรภูมิ] {accuser} แถลงเปิดหลักฐานคำสั่งกวาดล้างในเขตยึดครองที่ลงนามโดย {subject} ({role}) ของ {state} สร้างความเสียหายกว่า ${amountM}M'
    ],
    ABUSE_OF_POWER: [
      '📰🎧 [แฉปฏิบัติการดักฟังฝ่ายค้านและสื่อมวลชน!] {accuser} เปิดโปงเอกสารลับงบประมาณ ${amountM}M ที่ {subject} ({role}) แห่ง {state} ใช้ติดตั้งสปายแวร์สอดแนมนักการเมืองฝ่ายค้านและนักข่าว',
      '📰🚨 [ใช้อำนาจรัฐคุกคามผู้เห็นต่าง] แฟ้มเอกสารจาก {accuser} ระบุว่า {subject} ({role}) ของ {state} สั่งการหน่วยงานความมั่นคงใช้งบลับ ${amountM}M ดักฟังและกลั่นแกล้งคู่แข่งทางการเมือง',
      '📰🕵️ [วอเตอร์เกตยุคใหม่สะเทือนทำเนียบ] {accuser} แฉรายชื่อเป้าหมายนับร้อยคนที่ถูก {subject} ({role}) แห่ง {state} สั่งดักฟังโทรศัพท์และเจาะข้อมูลส่วนตัวด้วยระบบมูลค่า ${amountM}M',
      '📰📢 [เปิดโปงคำสั่งมืดปิดปากสื่อ] {accuser} นำบันทึกสั่งการลับและงบปฏิบัติการข้อมูลข่าวสาร ${amountM}M ออกมาแฉว่า {subject} ({role}) ใน {state} ใช้อำนาจโดยมิชอบ',
      '📰🔓 [หลุดแฟ้มสอดแนมประชาชนและฝ่ายค้าน] รายงานจาก {accuser} ชี้ชัดว่า {subject} ({role}) แห่ง {state} อนุมัติโครงการสอดแนมผิดกฎหมายมูลค่า ${amountM}M',
      '📰⚖️ [ร้องสอบใช้อำนาจรัฐเพื่อประโยชน์ทางการเมือง] {accuser} ยื่นหลักฐานว่า {subject} ({role}) ของ {state} ใช้กลไกรัฐและงบ ${amountM}M คุกคามสื่อและฝ่ายค้าน'
    ],
    DISASTER_NEGLIGENCE: [
      '📰🌪️ [แฉความล้มเหลวและทุจริตงบภัยพิบัติ!] {accuser} เปิดโปงเอกสารว่า {subject} ({role}) แห่ง {state} เพิกเฉยต่อคำเตือนภัยพิบัติและปล่อยให้งบป้องกันวิกฤต ${amountM}M รั่วไหลจนเกิดความสูญเสียใหญ่',
      '📰🚨 [เปิดโปงถุงยังชีพทิพย์และงบกู้ภัยล่าช้า] {accuser} แฉหลักฐานการเบิกจ่ายงบบรรเทาทุกข์มูลค่า ${amountM}M ที่บกพร่องอย่างร้ายแรงภายใต้การดูแลของ {subject} ({role}) ใน {state}',
      '📰🔥 [ประชาชนลุกฮือถามหาความรับผิดชอบหลังภัยพิบัติ] เอกสารตรวจสอบจาก {accuser} ชี้ว่าความล่าช้าของ {subject} ({role}) แห่ง {state} ทำให้ความเสียหายพุ่งขึ้นกว่า ${amountM}M',
      '📰📂 [หลุดบันทึกเตือนภัยที่ถูกซุกใต้พรม] {accuser} เปิดเผยว่า {subject} ({role}) ของ {state} ได้รับแจ้งเตือนล่วงหน้าแต่ไม่สั่งอพยพ และบริหารงบฉุกเฉิน ${amountM}M ล้มเหลว',
      '📰⚠️ [วิจารณ์ขรมผู้บริหารทอดทิ้งผู้ประสบภัย] {accuser} ยื่นหลักฐานความบกพร่องต่อหน้าที่ของ {subject} ({role}) แห่ง {state} ในการบริหารงบกู้ภัย ${amountM}M',
      '📰⚖️ [ตั้งแท่นสอบละเลยต่อหน้าที่ยามวิกฤต] แฟ้มข้อมูลจาก {accuser} มัดตัว {subject} ({role}) ของ {state} กรณีปล่อยปละละเลยการซ่อมบำรุงระบบป้องกันภัยมูลค่า ${amountM}M'
    ]
  };

  const SCANDAL_MEDIA_STORM_TEMPLATES_V240 = [
    '📺🔥 [พายุสื่อโหมกระหน่ำคดีฉาว!] สื่อทุกสำนักใน {state} เกาะติดคดี "{typeLabel}" ของ {subject} ({role}) จนดัชนีความโกรธแค้นของสังคมพุ่งแตะ {outrage}/100 ขณะที่ {accuser} เดินหน้าเปิดข้อมูลเพิ่ม',
    '📺📢 [กระแสสังคมเดือดกดดันให้ลาออก] แฮชแท็กและบทบรรณาธิการข่าวใน {state} ถล่ม {subject} ({role}) อย่างหนักในคดี "{typeLabel}" ดันความไม่พอใจประชาชนพุ่งสู่ {outrage}/100',
    '📺🚨 [รายการข่าวเจาะลึกเปิดหลักฐานรายวัน] พายุสื่อมวลชนใน {state} ขยายผลคำเปิดโปงของ {accuser} กรณี "{typeLabel}" ของ {subject} ({role}) ทำให้ความโกรธแค้นสาธารณะอยู่ที่ {outrage}/100',
    '📺📉 [คะแนนนิยมรัฐบาลสั่นคลอนจากข่าวฉาว] คดี "{typeLabel}" ของ {subject} ({role}) กลายเป็นวิกฤตการเมืองระดับชาติของ {state} เมื่อกระแสความไม่พอใจพุ่งถึง {outrage}/100',
    '📺🎙️ [ฝ่ายค้านและสื่อผนึกกำลังซักฟอก] สื่อมวลชนใน {state} เปิดเวทีอภิปรายเกาะติดคดี "{typeLabel}" ที่พัวพันถึง {subject} ({role}) จนแรงกดดันสังคมทะยานสู่ {outrage}/100',
    '📺⚡ [มวลชนนัดชุมนุมหน้าทำเนียบหลังข่าวฉาวลาม] ความโกรธแค้นของประชาชนใน {state} พุ่งแตะ {outrage}/100 หลังสื่อแฉซ้ำคดี "{typeLabel}" ของ {subject} ({role})'
  ];

  const SCANDAL_INVESTIGATION_PROGRESS_TEMPLATES_V240 = [
    '🔍📂 [ความคืบหน้าการสอบสวน: {evWord}] คณะผู้ไต่สวนนำโดย {investigator} แห่ง {state} รวบรวมพยานหลักฐานคดี "{typeLabel}" ของ {subject} ({role}) ได้ที่ระดับ {evidence}/100',
    '🔍⚖️ [คณะผู้ไต่สวนแกะรอยเส้นทางเงิน: {evWord}] {investigator} แถลงความคืบหน้าการสอบสวนคดี "{typeLabel}" ใน {state} โดยน้ำหนักหลักฐานมัดตัว {subject} อยู่ที่ {evidence}/100 (ความโกรธสังคม {outrage}/100)',
    '🔍📑 [ตรวจสอบพยานเอกสารและพยานบุคคล: {evWord}] การสอบสวนคดี "{typeLabel}" ของ {subject} ({role}) ใน {state} โดย {investigator} รุดหน้าสู่ระดับหลักฐาน {evidence}/100',
    '🔍🕵️ [ขยายผลตรวจค้นสำนักงาน: {evWord}] ทีมสืบสวนของ {investigator} ใน {state} พบข้อมูลใหม่ในคดี "{typeLabel}" ของ {subject} ดันระดับพยานหลักฐานขึ้นเป็น {evidence}/100',
    '🔍📊 [สรุปสำนวนไต่สวนกลางเทอม: {evWord}] คดี "{typeLabel}" ที่พัวพันถึง {subject} ({role}) แห่ง {state} มีน้ำหนักหลักฐานอยู่ที่ {evidence}/100 ภายใต้การตรวจสอบของ {investigator}',
    '🔍🔒 [อายัดเอกสารและบัญชีต้องสงสัย: {evWord}] {investigator} เดินหน้าสอบสวน {subject} ({role}) ของ {state} ในคดี "{typeLabel}" จนได้หลักฐานสะสม {evidence}/100'
  ];

  const SCANDAL_COVER_UP_ATTEMPT_TEMPLATES_V240 = [
    '🕶️🔒 [ความพยายามแทรกแซงและปกปิดคดี] เครือข่ายผู้มีอำนาจใน {state} ใช้มาตรการควบคุมสื่อ ({mediaCtrl}%) และทำลายเอกสารบางส่วนในคดี "{typeLabel}" ของ {subject} ส่งผลให้ระดับหลักฐานลดลงเหลือ {evidence}/100',
    '🕶️📵 [สั่งปิดข่าวและกดดันพยาน] มีรายงานว่าฝ่ายบริหารใน {state} แทรกแซงกระบวนการสอบสวนคดี "{typeLabel}" ของ {subject} ({role}) จนหลักฐานถูกตัดทอนลงเหลือ {evidence}/100',
    '🕶️🗂️ [เอกสารสำคัญหายสาบสูญอย่างมีเงื่อนงำ] ระหว่างการสอบสวนคดี "{typeLabel}" ใน {state} ฝ่ายของ {subject} สามารถสกัดกั้นการเข้าถึงข้อมูลบางส่วน ทำให้หลักฐานลดลงอยู่ที่ {evidence}/100',
    '🕶️🛡️ [ตั้งเกราะกำบังทางการเมืองปกป้องคนใน] กลไกอำนาจรัฐใน {state} เข้าแทรกแซงการไต่สวนคดี "{typeLabel}" ของ {subject} ({role}) กดระดับหลักฐานลงมาที่ {evidence}/100'
  ];

  const SCANDAL_COVER_UP_EXPOSED_TEMPLATES_V240 = [
    '🚨💥 [ความพยายามปกปิดถูกเปิดโปง!] แผนการทำลายหลักฐานและข่มขู่พยานในคดี "{typeLabel}" ของ {subject} ({role}) แห่ง {state} รั่วไหลสู่สื่อมวลชน ทำให้ความโกรธแค้นของประชาชนพุ่งกระฉูดสู่ {outrage}/100!',
    '🚨🔥 [เรื่องแดงซ้ำสอง! แฉคำสั่งแทรกแซงคดี] {investigator} และสื่อใน {state} เปิดโปงความพยายามปกปิดคดี "{typeLabel}" ของ {subject} จุดชนวนความไม่พอใจในสังคมพุ่งแตะ {outrage}/100',
    '🚨📢 [พยานแฉถูกข่มขู่ให้กลับคำให้การ] ความพยายามซุกคดี "{typeLabel}" ใต้พรมใน {state} ล้มเหลวไม่เป็นท่า เมื่อพยานออกมาแฉซ้ำจนกระแสความโกรธแค้นต่อ {subject} ทะยานขึ้นเป็น {outrage}/100',
    '🚨⚖️ [สะเทือนทั้งรัฐบาล! เปิดโปงขบวนการวิ่งเต้นล้มคดี] ความพยายามปกปิดความผิดของ {subject} ({role}) ในคดี "{typeLabel}" แห่ง {state} ถูกจับได้คาหนังคาเขา ดันดัชนีความโกรธสังคมสู่ {outrage}/100'
  ];

  const SCANDAL_HEARING_TEMPLATES_V240 = [
    '⚖️🏛️ [การไต่สวนเดือดกลางสภาและศาล] ในการไต่สวนคดี "{typeLabel}" ของ {state} ผู้ไต่สวน {investigator} ซักฟอกว่า “หลักฐานระดับ {evidence}/100 ชี้ชัดถึงการใช้อำนาจเหนือรัฐ” ขณะที่ {subject} ({role}) โต้กลับว่า “นี่คือการกลั่นแกล้งทางการเมืองที่ปราศจากความเป็นธรรม!”',
    '⚖️🎙️ [ศึกไต่สวนชี้ชะตาถ่ายทอดสดทั่วประเทศ] คณะกรรมาธิการและศาลแห่ง {state} เบิกตัว {subject} ({role}) ไต่สวนคดี "{typeLabel}" โดย {investigator} ระบุว่า “ไม่มีใครอยู่เหนือกฎหมายและพยานเอกสารชุดนี้ได้” ด้าน {subject} ยืนกรานว่า “ข้าพเจ้าปฏิบัติหน้าที่เพื่อผลประโยชน์ของชาติทุกประการ”',
    '⚖️🔥 [ปะทะคารมเดือดในห้องพิจารณาคดี] ระหว่างการไต่สวนคดี "{typeLabel}" ใน {state} {investigator} ชี้ว่า “ความเสียหายที่เกิดขึ้นไม่อาจปกปิดได้อีกต่อไป (หลักฐาน {evidence}/100)” ส่วน {subject} แถลงต่อสู้ว่า “ข้อกล่าวหาทั้งหมดถูกปั้นแต่งขึ้นโดยฝ่ายตรงข้าม!”',
    '⚖️📑 [เปิดแฟ้มพยานปากสำคัญกลางบัลลังก์] การไต่สวนคดี "{typeLabel}" ของ {state} เข้าสู่จุดไคลแมกซ์ เมื่อ {investigator} ประกาศว่า “เส้นทางการเงินและพยานบุคคลสอดคล้องกันอย่างสมบูรณ์” ขณะที่ {subject} ({role}) กล่าวว่า “ข้าพเจ้าขอปฏิเสธทุกข้อกล่าวหาและพร้อมพิสูจน์ความบริสุทธิ์”',
    '⚖️📺 [ประชาชนจับตาการไต่สวนนัดประวัติศาสตร์] ณ ศาลและรัฐสภาแห่ง {state} ผู้ไต่สวน {investigator} แถลงว่า “ความโกรธแค้นของประชาชน ({outrage}/100) คือเสียงเรียกร้องความยุติธรรม” ด้าน {subject} ({role}) ตอบโต้ว่า “ข้าพเจ้าตกเป็นแพะรับบาปของเกมชิงอำนาจ!”',
    '⚖️🔨 [ไต่สวนนัดสุดท้ายก่อนอ่านคำพิพากษา] ในคดี "{typeLabel}" แห่ง {state} {investigator} สรุปสำนวนว่า “พยานหลักฐาน {evidence}/100 เพียงพอที่จะลงโทษขั้นเด็ดขาด” ขณะที่ {subject} ({role}) ยืนยันว่า “ประวัติการทำงานของข้าพเจ้าคือเครื่องพิสูจน์ความซื่อสัตย์”'
  ];

  // 15 VERDICT templates (5 per verdict kind: CONVICTED, RESIGNED_OR_DISMISSED, ACQUITTED)
  const SCANDAL_VERDICT_TEMPLATES_V240 = {
    CONVICTED: [
      '⚖️⛓️ [คำพิพากษาจำคุกและยึดทรัพย์!] ศาลแห่ง {state} มีคำพิพากษาตัดสินว่า {subject} ({role}) มีความผิดจริงในคดี "{typeLabel}" (หลักฐาน {evidence}/100) สั่งลงโทษจำคุก ยึดทรัพย์สินบางส่วน และพ้นจากตำแหน่งทันที',
      '⚖️🚨 [ปิดฉากผู้ทรงอิทธิพล! ศาลสั่งจำคุก] กระบวนการยุติธรรมของ {state} อ่านคำพิพากษาลงโทษ {subject} ({role}) ในคดี "{typeLabel}" ให้จำคุกและตัดสิทธิทางการเมือง ท่ามกลางเสียงโห่ร้องหน้าศาล',
      '⚖️🔨 [มีความผิดสถานหนัก!] คณะตุลาการแห่ง {state} ชี้ขาดว่าพยานหลักฐาน ({evidence}/100) มัดตัว {subject} ({role}) อย่างแน่นหนาในคดี "{typeLabel}" สั่งจำคุกและริบทรัพย์ตามกฎหมาย',
      '⚖️🏛️ [บรรทัดฐานใหม่การปราบทุจริต] ศาลสูงสุดของ {state} พิพากษาจำคุก {subject} ({role}) จากคดี "{typeLabel}" โดยระบุว่าการใช้อำนาจรัฐเพื่อประโยชน์ส่วนตนเป็นภัยร้ายแรงต่อแผ่นดิน',
      '⚖️🔒 [ส่งตัวเข้าเรือนจำทันทีหลังคำตัดสิน] สิ้นสุดการไต่สวนคดี "{typeLabel}" ใน {state} เมื่อศาลตัดสินให้ {subject} ({role}) มีความผิดจริงและต้องรับโทษจำคุกพร้อมยึดทรัพย์'
    ],
    RESIGNED_OR_DISMISSED: [
      '⚖️🚪 [กดดันจนต้องลาออกและพ้นตำแหน่ง!] แม้หลักฐาน ({evidence}/100) จะก้ำกึ่งในข้อกฎหมาย แต่แรงกดดันมหาศาลในคดี "{typeLabel}" บีบให้ {subject} ({role}) แห่ง {state} ต้องประกาศลาออกจากตำแหน่งเพื่อจบวิกฤต',
      '⚖️📉 [ปลดฟ้าผ่าเซ่นพิษเรื่องอื้อฉาว!] ฝ่ายบริหารของ {state} มีคำสั่งปลด {subject} ({role}) ออกจากตำแหน่งหลังเผชิญวิกฤตศรัทธาในคดี "{typeLabel}" (ความโกรธสังคม {outrage}/100)',
      '⚖️🏛️ [รับผิดชอบทางการเมืองด้วยการก้าวลงจากอำนาจ] {subject} ({role}) แห่ง {state} แถลงถอนตัวจากตำแหน่งหลังการไต่สวนคดี "{typeLabel}" สร้างความเสียหายต่อเสถียรภาพรัฐบาลอย่างหนัก',
      '⚖️📜 [มติสภาบีบให้พ้นจากเก้าอี้บริหาร] ผลจากการไต่สวนคดี "{typeLabel}" ใน {state} จบลงด้วยการที่ {subject} ({role}) ถูกกดดันให้พ้นจากตำแหน่งโดยไม่รอคำพิพากษาจำคุก',
      '⚖️⚠️ [จบเส้นทางตำแหน่งสำคัญด้วยมลทิน] คดี "{typeLabel}" ของ {state} ได้ข้อสรุปเมื่อ {subject} ({role}) ยอมลงจากตำแหน่งภายใต้ข้อตกลงทางการเมืองท่ามกลางกระแสวิจารณ์'
    ],
    ACQUITTED: [
      '⚖️✅ [ศาลยกฟ้อง! อ้างพยานหลักฐานไม่เพียงพอ] ศาลแห่ง {state} มีคำสั่ง "ศาลยกฟ้อง" {subject} ({role}) ในคดี "{typeLabel}" โดยระบุว่าพยานหลักฐาน ({evidence}/100) ยังมีข้อสงสัยและพยานหลักฐานไม่เพียงพอ ท่ามกลางเสียงกังขาของสังคม',
      '⚖️⏳ [รอดพ้นความผิด! อ้างคดีหมดอายุความและเทคนิคกฎหมาย] การไต่สวนคดี "{typeLabel}" ใน {state} สิ้นสุดลงเมื่อองค์คณะมีมติตีตกข้อกล่าวหาต่อ {subject} ({role}) โดยอ้างเหตุ "คดีหมดอายุความ" และพยานหลักฐานไม่เพียงพอ',
      '⚖️🛡️ [พ้นมลทินท่ามกลางเสียงวิจารณ์!] {subject} ({role}) แห่ง {state} รอดพ้นการลงโทษในคดี "{typeLabel}" หลังมีคำวินิจฉัยว่า "ศาลยกฟ้อง" เนื่องจากพยานหลักฐานไม่เพียงพอ ขณะที่ผู้เปิดโปง {accuser} เสี่ยงถูกฟ้องกลับ',
      '⚖️🏛️ [ยกคำร้องไต่สวนคดีดัง] คณะผู้วินิจฉัยของ {state} ลงมติให้ {subject} ({role}) พ้นข้อกล่าวหาในคดี "{typeLabel}" โดยระบุว่าพยานหลักฐานไม่เพียงพอและบางส่วนคดีหมดอายุความ',
      '⚖️📢 [ผู้ถูกกล่าวหาประกาศชัยชนะหลังศาลยกฟ้อง] หลังคำตัดสิน "ศาลยกฟ้อง" ในคดี "{typeLabel}" แห่ง {state} {subject} ({role}) แถลงทวงคืนชื่อเสียง ขณะที่ฝ่ายผู้เปิดโปงเผชิญแรงกดดันอย่างหนัก'
    ]
  };

  const SCANDAL_AFTERMATH_TEMPLATES_V240 = [
    '🏛️🌪️ [อาฟเตอร์ช็อกทางการเมืองหลังคดีฉาว] ผลพวงจากคดี "{typeLabel}" ของ {subject} ทำให้คะแนนนิยมรัฐบาล {state} ลดฮวบและเกิดแรงกระเพื่อมในรัฐสภาและการจัดตั้งรัฐบาล',
    '🏛️🗳️ [ประกาศยุบสภาและเลือกตั้งฉับพลัน!] วิกฤตศรัทธาจากคดี "{typeLabel}" ของผู้นำ {subject} บีบให้ {state} ต้องประกาศจัด "เลือกตั้งฉับพลัน" เพื่อผ่าทางตันทางการเมือง',
    '🏛️📉 [พรรคร่วมรัฐบาลระส่ำและสูญเสียที่นั่ง] หลังคำตัดสินคดี "{typeLabel}" ของ {subject} ({role}) ใน {state} กลุ่มการเมืองฝ่ายรัฐบาลสูญเสียคะแนนนิยมและที่นั่งในสภาให้แก่ฝ่ายค้าน',
    '🏛️🪖 [คลื่นใต้น้ำในกองทัพและเครือข่ายต่อต้าน] ผลสะเทือนจากคดี "{typeLabel}" ใน {state} ทำให้ความเคลื่อนไหวของกลุ่มนายพลและเครือข่ายใต้ดินทวีความตึงเครียดขึ้นอย่างมีนัยสำคัญ',
    '🏛️🕵️ [ชะตากรรมผู้เปิดโปงหลังปิดคดี] ภายหลังการตัดสินคดี "{typeLabel}" ใน {state} ผู้เปิดโปง {accuser} ต้องเผชิญแรงกดดันและการคุกคามทางการเมืองจากการเปิดเผยความจริง',
    '🏛️⚖️ [ปิดสำนวนคดีประวัติศาสตร์เข้าสู่หอจดหมายเหตุ] คดี "{typeLabel}" ของ {subject} ({role}) แห่ง {state} สิ้นสุดระยะผลสะเทือนทางการเมือง ทิ้งบทเรียนสำคัญไว้ในหน้าประวัติศาสตร์การเมืองของประเทศ'
  ];

  function ensureScandalsV240(world) {
    if (!world) return;
    if (world._scandalsReadyV240 && world.scandalV240 && Array.isArray(world.scandalV240.active) && Array.isArray(world.scandalV240.archive)) return;
    if (!world.scandalV240 || typeof world.scandalV240 !== 'object') {
      world.scandalV240 = { nextId: 1, active: [], archive: [], imprisonedNpcIds: [] };
    }
    if (typeof world.scandalV240.nextId !== 'number') world.scandalV240.nextId = 1;
    if (!Array.isArray(world.scandalV240.active)) world.scandalV240.active = [];
    if (!Array.isArray(world.scandalV240.archive)) world.scandalV240.archive = [];
    if (!Array.isArray(world.scandalV240.imprisonedNpcIds)) world.scandalV240.imprisonedNpcIds = [];

    const activeByState = {};
    world.scandalV240.active.forEach((sc) => {
      if (sc && sc.stateId) activeByState[sc.stateId] = sc.id;
    });
    Object.values(world.states || {}).forEach((st) => {
      if (!st) return;
      if (!st.democracyState) {
        st.democracyState = { activeScandal: null, strikeLevel: 0, coalitionStability: 70, nextElectionYear: (world.year || 2026) + 2 };
      }
      st.democracyState.activeScandal = activeByState[st.id] || null;
    });
    world._scandalsReadyV240 = true;
  }

  function getStateMediaControlV240(st) {
    if (!st) return 45;
    if (typeof st.mediaControl === 'number') return st.mediaControl;
    if (st.informationOps && typeof st.informationOps.mediaControl === 'number') return st.informationOps.mediaControl;
    return ['One_Party', 'Authoritarian', 'Military_Junta'].includes(st.regimeCategory) ? 80 : 38;
  }

  function setStateMediaControlV240(st, val) {
    if (!st) return;
    const clamped = clamp(Math.round(val), 0, 100);
    if (st.mediaControl !== undefined) st.mediaControl = clamped;
    if (st.informationOps) st.informationOps.mediaControl = clamped;
  }

  function pickScandalSubjectV240(world, st, typeObj, rng, opts = {}) {
    if (opts && opts.culpritId && world.npcs && world.npcs[opts.culpritId]) {
      const c = world.npcs[opts.culpritId];
      return { npc: c, role: c.positionId || 'SENIOR_OFFICIAL' };
    }
    if (opts && opts.subjectId && world.npcs && world.npcs[opts.subjectId]) {
      const c = world.npcs[opts.subjectId];
      return { npc: c, role: c.positionId || 'SENIOR_OFFICIAL' };
    }

    const pos = st.positions || {};
    const eligibleRoles = (typeObj && typeObj.eligibleSubjects) || ['PRIME_MINISTER', 'FINANCE_MINISTER', 'HEAD_OF_STATE'];
    const candidates = [];

    eligibleRoles.forEach((role) => {
      if (role === 'CITY_GOVERNOR') {
        stateCities(world, st.id).forEach((city) => {
          const gov = city.governorId && world.npcs[city.governorId];
          if (gov && gov.alive && !gov.retired) {
            candidates.push({ npc: gov, role: 'CITY_GOVERNOR' });
          }
        });
      } else if (pos[role] && world.npcs[pos[role]]) {
        const n = world.npcs[pos[role]];
        if (n && n.alive && !n.retired) {
          candidates.push({ npc: n, role });
        }
      }
    });

    if (candidates.length === 0) {
      const fallbackNpcs = Object.values(world.npcs || {}).filter(
        (n) => n && n.alive && !n.retired && n.stateId === st.id && (n.stage >= 5 || n.tier >= 2)
      );
      if (fallbackNpcs.length > 0) {
        const picked = rng.pick(fallbackNpcs);
        return { npc: picked, role: picked.positionId || 'SENIOR_OFFICIAL' };
      }
      const anyAlive = Object.values(world.npcs || {}).find((n) => n && n.alive && n.stateId === st.id);
      if (anyAlive) return { npc: anyAlive, role: anyAlive.positionId || 'SENIOR_OFFICIAL' };
      return null;
    }

    // Wave 3: Weighted by effectiveIntegrity (mind.traits.integrity - integrityScar), NEVER_TAKE_DIRTY_BRIBE, & quirks
    const isBribeType = typeObj && ['BRIBERY_PROCUREMENT', 'EMBEZZLEMENT', 'ARMS_KICKBACK', 'INSIDER_TRADING', 'CONFLICT_OF_INTEREST'].includes(typeObj.id);
    let totalW = 0;
    const weights = candidates.map((c) => {
      const m = c.npc.mind;
      const baseInteg = m && m.traits ? m.traits.integrity : (c.npc.personality?.integrity ?? c.npc.integrity ?? 55);
      const scar = m && m.affect ? (m.affect.integrityScar || 0) : 0;
      const effInteg = clamp(baseInteg - scar, 5, 100);
      const wealth = Math.min(80, Math.max(1, c.npc.wealthM || 10));
      let w = Math.max(4, (100 - effInteg) + wealth * 0.4);
      if (isBribeType && m && Array.isArray(m.redLines) && m.redLines.includes('NEVER_TAKE_DIRTY_BRIBE')) {
        w = 0.25; // Sacred red line: near-zero chance of taking dirty bribes
      }
      if (m && Array.isArray(m.quirks) && (m.quirks.includes('GREEDY') || m.quirks.includes('CORRUPT'))) {
        w *= 1.45;
      }
      totalW += w;
      return w;
    });
    let roll = rng.next() * totalW;
    for (let i = 0; i < candidates.length; i++) {
      roll -= weights[i];
      if (roll <= 0) return candidates[i];
    }
    return candidates[0];
  }

  function pickWhistleblowerAndInvestigatorV240(world, st, subjectNpc, rng) {
    const posMap = st.positions || {};
    const fastSet = new Set();
    const stateNpcs = [];
    Object.values(posMap).forEach((nid) => {
      const n = nid && world.npcs && world.npcs[nid];
      if (n && n.alive && !n.retired && (!subjectNpc || n.id !== subjectNpc.id) && !fastSet.has(n.id)) {
        fastSet.add(n.id);
        stateNpcs.push(n);
      }
    });
    stateCities(world, st.id).forEach((c) => {
      const n = c.governorId && world.npcs && world.npcs[c.governorId];
      if (n && n.alive && !n.retired && (!subjectNpc || n.id !== subjectNpc.id) && !fastSet.has(n.id)) {
        fastSet.add(n.id);
        stateNpcs.push(n);
      }
    });
    if (stateNpcs.length < 3) {
      Object.values(world.npcs || {}).forEach((n) => {
        if (n && n.alive && !n.retired && n.stateId === st.id && (!subjectNpc || n.id !== subjectNpc.id) && !fastSet.has(n.id)) {
          fastSet.add(n.id);
          stateNpcs.push(n);
        }
      });
    }
    const subAuth = subjectNpc ? (subjectNpc.authority || 70) : 70;
    const subFaction = subjectNpc ? subjectNpc.faction : null;

    // Whistleblower: JOURNALIST_MEDIA, OPPOSITION_LEADER, or integrity >= 70 and lower authority
    const wbPool = stateNpcs.filter((n) => {
      const integ = n.personality?.integrity ?? n.integrity ?? 55;
      return n.positionId === 'JOURNALIST_MEDIA' || n.positionId === 'OPPOSITION_LEADER' || (integ >= 70 && (n.authority || 50) <= subAuth);
    });
    const whistleblower = wbPool.length > 0 ? rng.pick(wbPool) : (stateNpcs[0] || subjectNpc);

    // Investigator: INTELLIGENCE_CHIEF / INTERIOR_MINISTER in democracies if not same faction, else independent figure with highest integrity
    const pos = st.positions || {};
    let investigator = null;
    if (st.regimeCategory === 'Democracy' || st.regimeCategory === 'Constitutional_Monarchy') {
      const candIds = [pos.INTELLIGENCE_CHIEF, pos.INTERIOR_MINISTER].filter(Boolean);
      for (let i = 0; i < candIds.length; i++) {
        const n = world.npcs[candIds[i]];
        if (n && n.alive && (!subjectNpc || n.id !== subjectNpc.id) && (!subFaction || n.faction !== subFaction)) {
          investigator = n;
          break;
        }
      }
    }
    if (!investigator) {
      const indPool = stateNpcs
        .filter((n) => !whistleblower || n.id !== whistleblower.id)
        .sort((a, b) => ((b.personality?.integrity ?? b.integrity ?? 50) + (b.intelligenceAbility ?? b.intelligence ?? 50) * 0.5) - ((a.personality?.integrity ?? a.integrity ?? 50) + (a.intelligenceAbility ?? a.intelligence ?? 50) * 0.5));
      investigator = indPool[0] || stateNpcs[0] || whistleblower;
    }

    const defPool = stateNpcs.filter((n) => (!investigator || n.id !== investigator.id) && (!whistleblower || n.id !== whistleblower.id));
    const defender = defPool[0] || subjectNpc;

    return { whistleblower, investigator, defender };
  }

  function spawnScandalV240(world, stateId, typeId = null, opts = {}) {
    if (!world || !world.states) return { ok: false, reason: 'ไม่พบข้อมูลโลก' };
    ensureScandalsV240(world);
    const st = stateId ? world.states[stateId] : null;
    if (!st || st.isExiled) return { ok: false, reason: 'ไม่พบรัฐเป้าหมาย' };

    // Check if state already has an active scandal
    if (world.scandalV240.active.some((s) => s.stateId === st.id)) {
      return { ok: false, reason: 'รัฐนี้มีเรื่องอื้อฉาวที่กำลังดำเนินอยู่แล้ว' };
    }

    // DISASTER_NEGLIGENCE requires opts (Test 9)
    if (typeId === 'DISASTER_NEGLIGENCE') {
      if (!opts || typeof opts !== 'object' || Object.keys(opts).length === 0) {
        return { ok: false, reason: 'DISASTER_NEGLIGENCE ต้องระบุ opts (เช่น disasterId หรือ culpritId)' };
      }
    }

    if (world.scandalV240.active.length >= 12) {
      // If any scandal is in AFTERMATH, archive it to make room for explicit spawn
      const aftIdx = world.scandalV240.active.findIndex((s) => s.stage === 'AFTERMATH');
      if (aftIdx >= 0) {
        const oldSc = world.scandalV240.active.splice(aftIdx, 1)[0];
        const oldSt = world.states[oldSc.stateId];
        if (oldSt && oldSt.democracyState && oldSt.democracyState.activeScandal === oldSc.id) {
          oldSt.democracyState.activeScandal = null;
        }
        world.scandalV240.archive.unshift(oldSc);
        if (world.scandalV240.archive.length > 60) world.scandalV240.archive.length = 60;
      } else {
        return { ok: false, reason: 'มีเรื่องอื้อฉาวที่กำลังดำเนินอยู่ครบเพดาน 12 คดีทั่วโลกแล้ว' };
      }
    }

    const rng = (opts && opts.rng) || new SeededRNG((world.seed || 2026) + (world.tick || 1) * 5113 + (world.scandalV240.nextId || 1) * 97);

    let typeObj = typeId ? SCANDAL_TYPES_V240.find((t) => t.id === typeId) : null;
    if (!typeObj) {
      const spontaneousPool = SCANDAL_TYPES_V240.filter((t) => t.id !== 'DISASTER_NEGLIGENCE');
      typeObj = rng.pick(spontaneousPool);
    }

    const subjPick = pickScandalSubjectV240(world, st, typeObj, rng, opts || {});
    if (!subjPick || !subjPick.npc) return { ok: false, reason: 'ไม่พบตัวละครเป้าหมายในรัฐนี้' };

    const { whistleblower, investigator, defender } = pickWhistleblowerAndInvestigatorV240(world, st, subjPick.npc, rng);
    const isAuth = ['Authoritarian', 'One_Party', 'Military_Junta'].includes(st.regimeCategory);
    const severity = clamp(typeObj.severityBase + (isAuth && !(opts && opts.noAuthBump) ? 1 : 0), 1, 5);

    let foreignStateId = (opts && opts.foreignStateId) || null;
    if (typeObj.id === 'CLASSIFIED_LEAK' && !foreignStateId) {
      const opMatch = (world.intelligenceOps || []).find((op) => op.targetStateId === st.id && op.sponsorStateId !== st.id);
      if (opMatch) {
        foreignStateId = opMatch.sponsorStateId;
      } else {
        const netMatch = Object.values(world.spyNetworks || {}).find((n) => n.targetStateId === st.id && n.sponsorStateId !== st.id);
        if (netMatch) foreignStateId = netMatch.sponsorStateId;
        else {
          const rivalId = (st.rivalries && st.rivalries[0]) || Object.keys(st.relations || {}).find((k) => k !== st.id);
          foreignStateId = rivalId || null;
        }
      }
    }

    const companyObj = (world.companies || []).find((c) => c.stateId === st.id) || (world.companies || [])[0] || { name: 'เครือเจริญอุตสาหกรรมโกลบอล' };
    const amountM = rng.int(12, 480);

    const scId = `SCN_${world.year || 2026}_${world.scandalV240.nextId++}`;
    const initEv = clamp(rng.int(22, 42) + severity * 4, 15, 85);
    const initOut = clamp(rng.int(25, 45) + severity * 5, 15, 90);

    const scObj = {
      id: scId,
      typeId: typeObj.id,
      labelTh: typeObj.labelTh,
      severity,
      stateId: st.id,
      subjectId: subjPick.npc.id,
      subjectRole: subjPick.role,
      whistleblowerId: whistleblower ? whistleblower.id : null,
      investigatorId: investigator ? investigator.id : null,
      defenderId: defender ? defender.id : null,
      foreignStateId,
      companyName: companyObj ? companyObj.name : 'กลุ่มทุนยุทธศาสตร์',
      amountM,
      startTick: world.tick || 0,
      stage: 'LEAK',
      stageDay: 0,
      stagesVisited: ['LEAK'],
      evidence: initEv,
      publicOutrage: initOut,
      coverUpAttempts: 0,
      coverUpSuccess: false,
      verdict: null,
      penalty: null,
      log: []
    };

    if (!st.democracyState) {
      st.democracyState = { activeScandal: null, strikeLevel: 0, coalitionStability: 70, nextElectionYear: (world.year || 2026) + 2 };
    }
    st.democracyState.activeScandal = scId;

    const leakPool = SCANDAL_LEAK_TEMPLATES_V240[typeObj.id] || SCANDAL_LEAK_TEMPLATES_V240.BRIBERY_PROCUREMENT;
    const leakTxt = formatDisasterTemplateV240(rng.pick(leakPool), {
      accuser: whistleblower ? whistleblower.name : 'แหล่งข่าวผู้เปิดโปง',
      subject: subjPick.npc.name,
      role: subjPick.npc.positionTitle || subjPick.role,
      state: shortNameTh(st),
      amountM: amountM.toLocaleString(),
      company: scObj.companyName,
      typeLabel: typeObj.labelTh
    });

    scObj.log.unshift({ tick: world.tick || 0, text: leakTxt });
    world.scandalV240.active.unshift(scObj);

    subjPick.npc.scandalsCount = (subjPick.npc.scandalsCount || 0) + 1;
    recordNPCMemory(subjPick.npc, world.year, `ตกเป็นผู้ถูกกล่าวหาในคดีอื้อฉาว "${typeObj.labelTh}" (เปิดโปงโดย ${whistleblower ? whistleblower.name : 'ผู้เปิดโปง'})`);
    if (whistleblower && whistleblower.id !== subjPick.npc.id) {
      recordNPCMemory(whistleblower, world.year, `เปิดโปงข้อมูลคดี "${typeObj.labelTh}" ที่พัวพันถึง ${subjPick.npc.name}`);
    }

    addChronicle(world, 'SCANDAL', leakTxt, st.id, {
      personId: subjPick.npc.id,
      targetStateId: foreignStateId || st.id,
      scandalId: scId
    });

    return { ok: true, id: scId, scandal: scObj };
  }

  // Pure function for cover-up success probability & roll (Test 13)
  function rollCoverUpV240(stateOrOpts, scandalOpt = null, rngOpt = null) {
    let mediaControl = 45;
    let isAuth = false;
    let publicOutrage = 50;
    let rng = rngOpt;

    if (stateOrOpts && typeof stateOrOpts === 'object') {
      if (stateOrOpts.states && scandalOpt) {
        // Called as (world, scandal, rng)
        const st = stateOrOpts.states[scandalOpt.stateId];
        mediaControl = getStateMediaControlV240(st);
        isAuth = ['Authoritarian', 'One_Party', 'Military_Junta'].includes(st?.regimeCategory);
        publicOutrage = scandalOpt.publicOutrage ?? 50;
      } else {
        // Called as (state, scandal, rng) or ({ mediaControl, regimeCategory, publicOutrage }, rng)
        mediaControl = getStateMediaControlV240(stateOrOpts);
        isAuth = ['Authoritarian', 'One_Party', 'Military_Junta'].includes(stateOrOpts.regimeCategory);
        if (scandalOpt && typeof scandalOpt === 'object' && typeof scandalOpt.next === 'function') {
          rng = scandalOpt;
          publicOutrage = stateOrOpts.publicOutrage ?? 50;
        } else {
          publicOutrage = (scandalOpt && typeof scandalOpt.publicOutrage === 'number') ? scandalOpt.publicOutrage : (stateOrOpts.publicOutrage ?? 50);
        }
      }
    }
    if (!rng || typeof rng.chance !== 'function') {
      rng = new SeededRNG(2026 + Math.round(mediaControl * 17 + publicOutrage * 31));
    }

    const successChance = clamp(0.15 + mediaControl / 200 + (isAuth ? 0.25 : 0) - publicOutrage / 300, 0.05, 0.85);
    const success = rng.chance(successChance);
    return { success, successChance };
  }

  // Verdict function (T6.3 & Test 11)
  function rollVerdictV240(arg1, arg2 = null, arg3 = null) {
    let evidence = 60;
    let publicOutrage = 60;
    let regimeCategory = 'Democracy';
    let subjectInPower = false;
    let rng = null;

    // Support multiple calling conventions for ease of unit testing:
    // 1) rollVerdictV240(world, scandal, rng)
    // 2) rollVerdictV240(scandal, state, rng)
    // 3) rollVerdictV240({ evidence, publicOutrage, outrage, regimeCategory, regime, subjectInPower }, rng)
    if (arg1 && typeof arg1 === 'object' && arg1.states && arg2 && typeof arg2 === 'object') {
      const world = arg1;
      const sc = arg2;
      const st = world.states[sc.stateId];
      evidence = sc.evidence ?? 60;
      publicOutrage = sc.publicOutrage ?? 60;
      regimeCategory = st ? (st.regimeCategory || 'Democracy') : 'Democracy';
      const subj = sc.subjectId && world.npcs ? world.npcs[sc.subjectId] : null;
      const head = st && st.positions && st.positions.HEAD_OF_STATE && world.npcs ? world.npcs[st.positions.HEAD_OF_STATE] : null;
      subjectInPower = !!(subj && (subj.positionId === 'HEAD_OF_STATE' || subj.positionId === 'PRIME_MINISTER' || (head && subj.faction && subj.faction === head.faction)));
      rng = arg3;
    } else if (arg1 && typeof arg1 === 'object') {
      evidence = arg1.evidence ?? 60;
      publicOutrage = arg1.publicOutrage ?? arg1.outrage ?? 60;
      if (arg2 && typeof arg2 === 'object' && typeof arg2.next !== 'function') {
        regimeCategory = arg2.regimeCategory || arg2.regime || arg1.regimeCategory || arg1.regime || 'Democracy';
        subjectInPower = arg1.subjectInPower !== undefined ? !!arg1.subjectInPower : (arg2.subjectInPower !== undefined ? !!arg2.subjectInPower : (regimeCategory !== 'Democracy'));
        rng = arg3;
      } else {
        regimeCategory = arg1.regimeCategory || arg1.regime || 'Democracy';
        subjectInPower = arg1.subjectInPower !== undefined ? !!arg1.subjectInPower : (regimeCategory !== 'Democracy');
        rng = arg2;
      }
    }

    if (!rng || typeof rng.int !== 'function') {
      rng = new SeededRNG(202606 + Math.round(evidence * 37 + publicOutrage * 13));
    }

    const judMap = {
      Democracy: 0.80,
      Constitutional_Monarchy: 0.65,
      Authoritarian: 0.25,
      One_Party: 0.20,
      Military_Junta: 0.15
    };
    const judicialIndependence = judMap[regimeCategory] !== undefined ? judMap[regimeCategory] : 0.80;
    const skipBaseDiscount = !!(arg1 && typeof arg1 === 'object' && arg1._skipBasePowerDiscountV260);
    const powerDiscount = (!skipBaseDiscount && subjectInPower) ? 12 * (1 - judicialIndependence) : 0;
    const jitter = rng.int(-8, 8);
    const guiltScore = +(evidence * 0.7 + publicOutrage * 0.3 * judicialIndependence - powerDiscount + jitter).toFixed(2);

    let verdict = 'ACQUITTED';
    if (guiltScore >= 70) verdict = 'CONVICTED';
    else if (guiltScore >= 45) verdict = 'RESIGNED_OR_DISMISSED';

    return {
      verdict,
      guiltScore,
      judicialIndependence
    };
  }

  function applyScandalVerdictAndFalloutV240(world, sc, rng) {
    const st = world.states[sc.stateId];
    if (!st) return;
    const subj = sc.subjectId && world.npcs[sc.subjectId];
    const whis = sc.whistleblowerId && world.npcs[sc.whistleblowerId];
    const inv = sc.investigatorId && world.npcs[sc.investigatorId];

    const vRes = rollVerdictV240(world, sc, rng);
    sc.verdict = vRes.verdict;
    sc.guiltScore = vRes.guiltScore;

    const wasLeader = !!(subj && (
      subj.positionId === 'HEAD_OF_STATE' ||
      subj.positionId === 'PRIME_MINISTER' ||
      st.positions?.HEAD_OF_STATE === subj.id ||
      st.positions?.PRIME_MINISTER === subj.id
    ));

    // Verdict story (category TRIAL)
    const vPool = SCANDAL_VERDICT_TEMPLATES_V240[sc.verdict] || SCANDAL_VERDICT_TEMPLATES_V240.ACQUITTED;
    const vTxt = formatDisasterTemplateV240(rng.pick(vPool), {
      state: shortNameTh(st),
      subject: subj ? subj.name : 'ผู้ถูกกล่าวหา',
      role: subj ? (subj.positionTitle || sc.subjectRole) : sc.subjectRole,
      typeLabel: sc.labelTh,
      evidence: Math.round(sc.evidence),
      outrage: Math.round(sc.publicOutrage),
      accuser: whis ? whis.name : 'ผู้เปิดโปง'
    });
    sc.log.unshift({ tick: world.tick, text: vTxt });
    if (sc.log.length > 12) sc.log.length = 12;
    addChronicle(world, 'TRIAL', vTxt, st.id, {
      personId: subj ? subj.id : null,
      scandalId: sc.id
    });

    if (sc.verdict === 'CONVICTED') {
      sc.penalty = 'IMPRISONED_AND_REMOVED';
      if (subj) {
        const jailTicks = sc.severity * 180 + rng.int(0, 365);
        handleNPCSuccession(world, subj, 'arrested', `ถูกศาลตัดสินจำคุกในคดี ${sc.labelTh}`);
        unassignNPCFromPosts(world, subj);
        subj.imprisonedUntilTick = (world.tick || 0) + jailTicks;
        if (world.scandalV240 && Array.isArray(world.scandalV240.imprisonedNpcIds)) world.scandalV240.imprisonedNpcIds.push(subj.id);
        subj.retired = true;
        subj.wealthM = +((subj.wealthM || 10) * 0.4).toFixed(2);
        recordNPCMemory(subj, world.year, `ถูกพิพากษาจำคุกและริบทรัพย์ในคดี "${sc.labelTh}" (คะแนนความผิด ${vRes.guiltScore})`);
        // Ensure if HEAD_OF_STATE still references subj, replace immediately
        if (st.positions && st.positions.HEAD_OF_STATE === subj.id) {
          const replacement = selectBestCandidateForRole(world, st.id, 'HEAD_OF_STATE', null, rng);
          if (replacement && replacement.id !== subj.id) {
            st.positions.HEAD_OF_STATE = replacement.id;
            replacement.positionId = 'HEAD_OF_STATE';
          }
        }
        
      }
    } else if (sc.verdict === 'RESIGNED_OR_DISMISSED') {
      const mode = rng.chance(0.5) ? 'resigned' : 'dismissed';
      sc.penalty = mode.toUpperCase();
      if (subj) {
        handleNPCSuccession(world, subj, mode, `พ้นจากตำแหน่งเซ่นคดี ${sc.labelTh}`);
        unassignNPCFromPosts(world, subj);
        recordNPCMemory(subj, world.year, `ต้องพ้นจากตำแหน่ง (${mode}) จากแรงกดดันในคดี "${sc.labelTh}"`);
        
      }
    } else {
      // ACQUITTED
      sc.penalty = 'NONE_ACQUITTED';
      if (subj) {
        subj.reputation = clamp((subj.reputation || 50) + 6, 0, 100);
        recordNPCMemory(subj, world.year, `ศาลยกฟ้องพ้นข้อกล่าวหาในคดี "${sc.labelTh}"`);
      }
      if (whis && whis.alive) {
        whis.grievance = clamp((whis.grievance || 20) + 20, 0, 100);
        if (rng.chance(0.30)) {
          whis.satisfaction = clamp((whis.satisfaction || 60) - 20, 0, 100);
          whis._persecutedWhistleblowerV240 = true;
          recordNPCMemory(whis, world.year, `ถูกคุกคามทางการเมืองหลังผู้ต้องหาคดี "${sc.labelTh}" ได้รับการยกฟ้อง`);
          if (rng.chance(0.15) && typeof startDefectionV240 === 'function') {
            startDefectionV240(world, whis.id, null, 'PERSECUTION_FEAR', rng);
          }
        }
      }
    }

    if (inv) {
      recordNPCMemory(inv, world.year, `ทำหน้าที่หัวหน้าผู้ไต่สวนคดี "${sc.labelTh}" จนถึงชั้นคำพิพากษา (${sc.verdict})`);
    }

    // Political fallout (T6.3 & Addendum Links 4 & 7)
    const isAuth = ['Authoritarian', 'One_Party', 'Military_Junta'].includes(st.regimeCategory);
    if (!st.politicalPressures) ensureStateDeepProfileV170(world, st);
    if (!st.democracyState) st.democracyState = { activeScandal: sc.id, strikeLevel: 0, coalitionStability: 70, nextElectionYear: (world.year || 2026) + 2 };

    if (sc.severity >= 4) {
      st.democracyState.strikeLevel = Math.min(5, (st.democracyState.strikeLevel || 0) + 1);
    }

    if (wasLeader) {
      st.politicalPressures.governmentPopularity = clamp(rnd1((st.politicalPressures.governmentPopularity || 60) - 12), 5, 98);
      st.politicalPressures.corruptionPressure = clamp(rnd1((st.politicalPressures.corruptionPressure || 30) + 10), 5, 99);
      st.approval = clamp(rnd1((st.approval || 60) - 8), 5, 98);
      st.democracyState.coalitionStability = clamp(rnd1((st.democracyState.coalitionStability || 70) - 10), 10, 98);

      if (st.parliament) {
        const totalSeats = st.parliament.totalSeats || ((st.parliament.coalitionSeats || 250) + (st.parliament.oppositionSeats || 250));
        st.parliament.totalSeats = totalSeats;
        const seatLoss = rng.int(8, 40);
        st.parliament.coalitionSeats = clamp((st.parliament.coalitionSeats || Math.round(totalSeats * 0.55)) - seatLoss, 0, totalSeats);
        st.parliament.oppositionSeats = totalSeats - st.parliament.coalitionSeats;
      }

      if (['Democracy', 'Constitutional_Monarchy'].includes(st.regimeCategory)) {
        if (rng.chance(0.35)) {
          const offsetYr = (world.dayOfYear || 1) <= 35 ? 0 : 1;
          st.democracyState.nextElectionYear = (world.year || 2026) + offsetYr;
          if (st.partySystemV260) st.partySystemV260.nextElectionYear = st.democracyState.nextElectionYear;
          const snapTxt = `🗳️⚡ [ประกาศเลือกตั้งฉับพลัน!] พิษคดี "${sc.labelTh}" ของผู้นำ ${subj ? subj.name : ''} ทำให้รัฐบาลผสมของ ${shortNameTh(st)} เสียที่นั่งในสภาและต้องประกาศจัดเลือกตั้งฉับพลันในปี ค.ศ. ${st.democracyState.nextElectionYear}`;
          sc.log.unshift({ tick: world.tick, text: snapTxt });
          if (sc.log.length > 12) sc.log.length = 12;
          addChronicle(world, 'SCANDAL', snapTxt, st.id, { personId: subj ? subj.id : null, scandalId: sc.id });
        }
      } else if (isAuth) {
        // Authoritarian head-of-state scandal fallout (T6.3 + Addendum Link 4: underground.militaryPlotLevel += severity * 2)
        if (!st.underground) st.underground = { active: true, dissidentNetwork: 20, militaryPlotLevel: 15, intelSuppression: 65 };
        st.underground.dissidentNetwork = clamp(rnd1((st.underground.dissidentNetwork || 20) + 5), 0, 100);
        st.underground.militaryPlotLevel = clamp(rnd1((st.underground.militaryPlotLevel || 15) + sc.severity * 2), 0, 100);

        const milNpcs = Object.values(world.npcs || {})
          .filter((n) => n && n.alive && !n.retired && n.stateId === st.id && (n.track === 'military' || ['SUPREME_COMMANDER', 'ARMY_CHIEF', 'DEFENSE_MINISTER'].includes(n.positionId)))
          .sort((a, b) => ((b.personality?.ambition ?? b.ambition ?? 50) - (a.personality?.ambition ?? a.ambition ?? 50)));
        if (milNpcs[0]) {
          milNpcs[0].coupReadiness = clamp((milNpcs[0].coupReadiness || 25) + 8, 0, 100);
          milNpcs[0].grievance = clamp((milNpcs[0].grievance || 20) + 6, 0, 100);
        }
      }
    } else {
      // Other subjects: party/faction loses publicSupport -= severity * 2
      if (Array.isArray(st.factions) && st.factions.length > 0) {
        const targetFac = st.factions.find((f) => subj && f.name === subj.faction) || st.factions[0];
        if (targetFac) {
          targetFac.publicSupport = clamp((targetFac.publicSupport ?? targetFac.power ?? 50) - sc.severity * 2, 5, 95);
          targetFac.influence = clamp((targetFac.influence ?? targetFac.power ?? 50) - sc.severity, 5, 95);
        }
      }
    }
  }

  function runScandalCycleV240(world, rngInstance = null) {
    if (!world || !world.states) return;
    ensureScandalsV240(world);
    const rng = rngInstance || new SeededRNG((world.seed || 2026) + (world.tick || 1) * 5279);

    // 1. Advance active scandals (each cycle advances stageDay by 7)
    const active = world.scandalV240.active;
    for (let i = active.length - 1; i >= 0; i--) {
      const sc = active[i];
      const st = world.states[sc.stateId];
      if (!st) {
        active.splice(i, 1);
        continue;
      }
      sc.stageDay = (sc.stageDay || 0) + 7;
      if (!Array.isArray(sc.stagesVisited)) sc.stagesVisited = ['LEAK'];

      const subj = sc.subjectId && world.npcs[sc.subjectId];
      const inv = sc.investigatorId && world.npcs[sc.investigatorId];
      const whis = sc.whistleblowerId && world.npcs[sc.whistleblowerId];
      const mediaCtrl = getStateMediaControlV240(st);

      // Dynamics per stage
      if (sc.stage === 'MEDIA_STORM') {
        if (!sc._mediaStormApplied) {
          sc._mediaStormApplied = true;
          sc.publicOutrage = clamp(+(sc.publicOutrage + sc.severity * 3 + (100 - mediaCtrl) * 0.05).toFixed(2), 0, 100);
        }
        if (subj && (subj.positionId === 'HEAD_OF_STATE' || subj.positionId === 'PRIME_MINISTER')) {
          st.approval = clamp(rnd1((st.approval || 60) - 0.8), 5, 99);
        }
      } else if (sc.stage !== 'LEAK') {
        const decay = (sc.coverUpSuccess || sc.evidence < 45) ? 3.0 : 1.5;
        sc.publicOutrage = clamp(+(sc.publicOutrage - decay).toFixed(2), 0, 100);
        if (sc.stage === 'HEARING' && subj && (subj.positionId === 'HEAD_OF_STATE' || subj.positionId === 'PRIME_MINISTER')) {
          st.approval = clamp(rnd1((st.approval || 60) - 0.6), 5, 99);
        }
      }

      if (sc.stage === 'INVESTIGATION') {
        const invIntel = inv ? (inv.intelligenceAbility ?? inv.intelligence ?? 65) : 65;
        const invInteg = inv ? (inv.personality?.integrity ?? inv.integrity ?? 65) : 65;
        const wbBonus = whis && whis.alive ? 2 : 0;
        const evGain = Math.max(1, Math.round((invIntel * 0.04 + invInteg * 0.03 + wbBonus) - mediaCtrl * 0.04));
        if (sc.evidence < 92) {
          sc.evidence = clamp(+(Math.min(92, sc.evidence + evGain)).toFixed(2), 0, 100);
        }

        // Cover-up check (Wave 3: evaluateOptionsV310 on deciding actor, respecting integrity & NEVER_TAKE_DIRTY_BRIBE)
        const head = st.positions?.HEAD_OF_STATE && world.npcs[st.positions.HEAD_OF_STATE];
        const decider = (subj && subj.alive) ? subj : (head && head.alive ? head : null);
        let wantsCoverUp = false;
        if (decider && rng.chance(0.45)) {
          if (typeof evaluateOptionsV310 === 'function') {
            const covOpt = evaluateOptionsV310(world, decider, 'politics', [
              {
                id: 'scandal.cover_up',
                labelTh: `สั่งปิดข่าวและแทรกแซงสื่อเพื่อปกปิดคดี ${sc.labelTh}`,
                baseScore: 54 + Math.round(mediaCtrl * 0.25),
                salience: 78,
                appeals: { order: 14, prosperity: 8, glory: 16, kin: 12, justice: -38, autonomy: 18, ideology: -8, legacy: 20 },
                tags: { risk: 58, force: 10, corrupt: 76, covert: 1, public: 0, years: 0, habitId: 'scandal_coverup' },
                violatesRedLines: ['NEVER_TAKE_DIRTY_BRIBE'],
                relievesDrives: { power: 36, security: 32, honor: 24 }
              },
              {
                id: 'scandal.cooperate',
                labelTh: `ยอมรับกระบวนการไต่สวนและไม่แทรกแซงสื่อ`,
                baseScore: 50,
                salience: 72,
                appeals: { order: 12, prosperity: 0, glory: -18, kin: -6, justice: 34, autonomy: -12, ideology: 12, legacy: 8 },
                tags: { risk: 28, force: 0, corrupt: 0, public: 1, years: 1 },
                isStatusQuo: true,
                relievesDrives: { honor: 18 }
              }
            ], rng, { noWait: true, inLossFrame: true });
            wantsCoverUp = Boolean(covOpt && covOpt.actionId === 'scandal.cover_up');
          } else {
            const subInteg = subj ? (subj.personality?.integrity ?? subj.integrity ?? 55) : 55;
            const headInteg = head ? (head.personality?.integrity ?? head.integrity ?? 55) : 55;
            wantsCoverUp = (subInteg < 50 || headInteg < 50);
          }
        }
        if (wantsCoverUp) {
          sc.coverUpAttempts = (sc.coverUpAttempts || 0) + 1;
          const covRes = rollCoverUpV240(world, sc, rng);
          if (covRes.success) {
            sc.coverUpSuccess = true;
            sc.evidence = clamp(+(sc.evidence - 15).toFixed(2), 0, 100);
            setStateMediaControlV240(st, mediaCtrl + 2);
            if (decider && decider.mind && decider.mind.affect) {
              decider.mind.affect.integrityScar = clamp((decider.mind.affect.integrityScar || 0) + 4, 0, 40);
            }
            const covTpl = rng.pick(SCANDAL_COVER_UP_ATTEMPT_TEMPLATES_V240);
            const covTxt = formatDisasterTemplateV240(covTpl, {
              state: shortNameTh(st),
              mediaCtrl: getStateMediaControlV240(st),
              typeLabel: sc.labelTh,
              subject: subj ? subj.name : 'ผู้ถูกกล่าวหา',
              role: subj ? (subj.positionTitle || sc.subjectRole) : sc.subjectRole,
              evidence: Math.round(sc.evidence)
            });
            sc.log.unshift({ tick: world.tick, text: covTxt });
            if (sc.log.length > 12) sc.log.length = 12;
            addChronicle(world, 'SCANDAL', covTxt, st.id, { personId: subj ? subj.id : null, scandalId: sc.id });
          } else {
            sc.publicOutrage = clamp(+(sc.publicOutrage + 12).toFixed(2), 0, 100);
            const expTpl = rng.pick(SCANDAL_COVER_UP_EXPOSED_TEMPLATES_V240);
            const expTxt = formatDisasterTemplateV240(expTpl, {
              typeLabel: sc.labelTh,
              subject: subj ? subj.name : 'ผู้ถูกกล่าวหา',
              role: subj ? (subj.positionTitle || sc.subjectRole) : sc.subjectRole,
              state: shortNameTh(st),
              outrage: Math.round(sc.publicOutrage),
              investigator: inv ? inv.name : 'ผู้ไต่สวน'
            });
            sc.log.unshift({ tick: world.tick, text: expTxt });
            if (sc.log.length > 12) sc.log.length = 12;
            addChronicle(world, 'SCANDAL', expTxt, st.id, { personId: subj ? subj.id : null, scandalId: sc.id });
            if (decider && decider.alive && typeof observeOutcomeV310 === 'function') {
              observeOutcomeV310(world, decider, {
                actionId: 'scandal.cover_up',
                success: false,
                humiliation: true,
                memoryType: 'humiliation',
                importance: 74,
                actors: inv ? [inv.id] : [],
                valueTags: ['glory', 'justice', 'legacy'],
                text: `ความพยายามปกปิดคดี ${sc.labelTh} ถูกเปิดโปงต่อสาธารณะ`
              });
            }
          }
        }

        const evWord = sc.evidence >= 70 ? 'พยานเอกสารสำคัญและหลักฐานหนาแน่น' : sc.evidence >= 45 ? 'หลักฐานหนาแน่น' : 'เริ่มมีเบาะแส';
        const progTpl = rng.pick(SCANDAL_INVESTIGATION_PROGRESS_TEMPLATES_V240);
        const progTxt = formatDisasterTemplateV240(progTpl, {
          evWord,
          investigator: inv ? inv.name : 'คณะผู้ไต่สวน',
          state: shortNameTh(st),
          typeLabel: sc.labelTh,
          subject: subj ? subj.name : 'ผู้ถูกกล่าวหา',
          role: subj ? (subj.positionTitle || sc.subjectRole) : sc.subjectRole,
          evidence: Math.round(sc.evidence),
          outrage: Math.round(sc.publicOutrage)
        });
        sc.log.unshift({ tick: world.tick, text: progTxt });
        if (sc.log.length > 12) sc.log.length = 12;
        addChronicle(world, 'SCANDAL', progTxt, st.id, { personId: subj ? subj.id : null, scandalId: sc.id });
      }

      // Stage transitions: LEAK -> MEDIA_STORM -> INVESTIGATION -> HEARING -> VERDICT -> AFTERMATH
      const dur = SCANDAL_STAGE_DURATIONS_V240[sc.stage] || 7;
      if (sc.stageDay >= dur) {
        sc.stageDay = 0;
        if (sc.stage === 'LEAK') {
          sc.stage = 'MEDIA_STORM';
          if (!sc.stagesVisited.includes('MEDIA_STORM')) sc.stagesVisited.push('MEDIA_STORM');
          sc.publicOutrage = clamp(+(sc.publicOutrage + sc.severity * 3 + (100 - mediaCtrl) * 0.05).toFixed(2), 0, 100);

          const msTpl = rng.pick(SCANDAL_MEDIA_STORM_TEMPLATES_V240);
          const msTxt = formatDisasterTemplateV240(msTpl, {
            state: shortNameTh(st),
            typeLabel: sc.labelTh,
            subject: subj ? subj.name : 'ผู้ถูกกล่าวหา',
            role: subj ? (subj.positionTitle || sc.subjectRole) : sc.subjectRole,
            outrage: Math.round(sc.publicOutrage),
            accuser: whis ? whis.name : 'ผู้เปิดโปง'
          });
          sc.log.unshift({ tick: world.tick, text: msTxt });
          if (sc.log.length > 12) sc.log.length = 12;
          addChronicle(world, 'SCANDAL', msTxt, st.id, { personId: subj ? subj.id : null, scandalId: sc.id });

          // T6.3 + Addendum Links 5 & 8: Foreign link for CLASSIFIED_LEAK
          if (sc.typeId === 'CLASSIFIED_LEAK' && sc.foreignStateId && world.states[sc.foreignStateId]) {
            const fSt = world.states[sc.foreignStateId];
            const rAB = relOf(world, st.id, fSt.id);
            const rBA = relOf(world, fSt.id, st.id);
            rAB.score = rBA.score = clamp(rnd1((rAB.score || 50) - 10), 0, 100);
            if (rAB.score < 28 && rAB.status === 'Peace') {
              setDiplomaticStatus(world, st.id, fSt.id, 'Hostile');
            }
            const net1 = world.spyNetworks && world.spyNetworks[`${fSt.id}_${st.id}`];
            const net2 = world.spyNetworks && world.spyNetworks[`${st.id}_${fSt.id}`];
            if (net1) net1.networkStrength = Math.max(0, (net1.networkStrength || 30) - 20);
            if (net2) net2.networkStrength = Math.max(0, (net2.networkStrength || 30) - 20);
            // Addendum Link 5: Mark matching intelligenceOps as compromised
            (world.intelligenceOps || []).forEach((op) => {
              if ((op.sponsorStateId === fSt.id && op.targetStateId === st.id) || (op.sponsorStateId === st.id && op.targetStateId === fSt.id)) {
                op.status = 'compromised';
                op.active = false;
                op.detected = true;
              }
            });
            // Addendum Link 8: Convert exposed foreign spy leak into a level-2 trade measure when imposeTradeMeasureV230 exists
            if (typeof imposeTradeMeasureV230 === 'function') {
              imposeTradeMeasureV230(world, st.id, fSt.id, 2, 'ESPIONAGE_RETALIATION');
            }
            const expDipTxt = `🕵️‍♂️🚫 [ขับไล่นักการทูตเซ่นพิษเอกสารลับรั่วไหล!] รัฐบาล ${shortNameTh(st)} สั่งขับไล่เจ้าหน้าที่ทูตของ ${shortNameTh(fSt)} และทลายเครือข่ายสายลับ หลังพายุสื่อเปิดโปงว่าคดี "${sc.labelTh}" ของ ${subj ? subj.name : ''} เชื่อมโยงกับหน่วยข่าวกรอง ${shortNameTh(fSt)} (ความสัมพันธ์ลดลงเหลือ ${rAB.score}/100)`;
            sc.log.unshift({ tick: world.tick, text: expDipTxt });
            if (sc.log.length > 12) sc.log.length = 12;
            addChronicle(world, 'SCANDAL', expDipTxt, st.id, {
              personId: subj ? subj.id : null,
              targetStateId: fSt.id,
              secondStateId: fSt.id,
              scandalId: sc.id
            });
          }
        } else if (sc.stage === 'MEDIA_STORM') {
          sc.stage = 'INVESTIGATION';
          if (!sc.stagesVisited.includes('INVESTIGATION')) sc.stagesVisited.push('INVESTIGATION');
        } else if (sc.stage === 'INVESTIGATION') {
          sc.stage = 'HEARING';
          if (!sc.stagesVisited.includes('HEARING')) sc.stagesVisited.push('HEARING');
          const hTpl = rng.pick(SCANDAL_HEARING_TEMPLATES_V240);
          const hTxt = formatDisasterTemplateV240(hTpl, {
            state: shortNameTh(st),
            typeLabel: sc.labelTh,
            investigator: inv ? inv.name : 'ประธานคณะผู้ไต่สวน',
            subject: subj ? subj.name : 'ผู้ถูกกล่าวหา',
            role: subj ? (subj.positionTitle || sc.subjectRole) : sc.subjectRole,
            evidence: Math.round(sc.evidence),
            outrage: Math.round(sc.publicOutrage)
          });
          sc.log.unshift({ tick: world.tick, text: hTxt });
          if (sc.log.length > 12) sc.log.length = 12;
          addChronicle(world, 'TRIAL', hTxt, st.id, {
            personId: subj ? subj.id : null,
            scandalId: sc.id
          });
        } else if (sc.stage === 'HEARING') {
          sc.stage = 'VERDICT';
          if (!sc.stagesVisited.includes('VERDICT')) sc.stagesVisited.push('VERDICT');
          applyScandalVerdictAndFalloutV240(world, sc, rng);
        } else if (sc.stage === 'VERDICT') {
          sc.stage = 'AFTERMATH';
          if (!sc.stagesVisited.includes('AFTERMATH')) sc.stagesVisited.push('AFTERMATH');
          const aftTpl = rng.pick(SCANDAL_AFTERMATH_TEMPLATES_V240);
          const aftTxt = formatDisasterTemplateV240(aftTpl, {
            typeLabel: sc.labelTh,
            subject: subj ? subj.name : 'อดีตผู้ดำรงตำแหน่ง',
            role: subj ? (subj.positionTitle || sc.subjectRole) : sc.subjectRole,
            state: shortNameTh(st),
            accuser: whis ? whis.name : 'ผู้เปิดโปง'
          });
          sc.log.unshift({ tick: world.tick, text: aftTxt });
          if (sc.log.length > 12) sc.log.length = 12;
          addChronicle(world, 'TRIAL', aftTxt, st.id, {
            personId: subj ? subj.id : null,
            scandalId: sc.id
          });
        } else if (sc.stage === 'AFTERMATH') {
          // Archive scandal and clear democracyState.activeScandal
          if (st.democracyState && st.democracyState.activeScandal === sc.id) {
            st.democracyState.activeScandal = null;
          }
          active.splice(i, 1);
          world.scandalV240.archive.unshift(sc);
          if (world.scandalV240.archive.length > 60) world.scandalV240.archive.length = 60;
        }
      }
    }

    // 2. Release NPCs whose imprisonment tick has expired (O(1) tracked list)
    if (Array.isArray(world.scandalV240.imprisonedNpcIds) && world.scandalV240.imprisonedNpcIds.length > 0) {
      world.scandalV240.imprisonedNpcIds = world.scandalV240.imprisonedNpcIds.filter((nid) => {
        const n = world.npcs && world.npcs[nid];
        if (!n || !n.imprisonedUntilTick) return false;
        if (world.tick >= n.imprisonedUntilTick) {
          delete n.imprisonedUntilTick;
          return false;
        }
        return true;
      });
    }

    // 3. Spontaneous generation (process at most 8 random states per cycle for performance)
    if (world.scandalV240.active.length >= 12) return;
    const allLive = Object.values(world.states).filter(
      (s) => !s.isExiled && !world.scandalV240.active.some((sc) => sc.stateId === s.id)
    );
    if (allLive.length === 0) return;

    const sampleCount = Math.min(8, allLive.length);
    const startIdx = rng.int(0, allLive.length - 1);
    const stride = Math.max(1, Math.floor(allLive.length / sampleCount));

    for (let k = 0; k < sampleCount && world.scandalV240.active.length < 12; k++) {
      const st = allLive[(startIdx + k * stride) % allLive.length];
      if (!st) continue;
      // PR-301: Symmetric cycle

      const corrP = st.politicalPressures?.corruptionPressure ?? 30;
      const mediaCtrl = getStateMediaControlV240(st);
      const isAuth = ['Authoritarian', 'One_Party', 'Military_Junta'].includes(st.regimeCategory);
      let p = (0.012 + 0.0006 * corrP + 0.0004 * (100 - mediaCtrl) * 0.5) * (7 / 30);
      if (isAuth) p *= 0.6;
      p *= (st._corruptionMultV260 || 1.0);
      if (st._conflictScandalBoostUntilTickV260 && (world.tick || 0) <= st._conflictScandalBoostUntilTickV260) {
        p *= (st._conflictScandalMultV260 || 1.0);
      }

      if (rng.chance(p)) {
        // Filter eligible spontaneous types for this state
        const validTypes = SCANDAL_TYPES_V240.filter((t) => {
          if (t.id === 'DISASTER_NEGLIGENCE') return false;
          if (t.id === 'ELECTION_FRAUD') {
            const nextEl = st.democracyState?.nextElectionYear || 2028;
            return Math.abs((world.year || 2026) - nextEl) <= 1;
          }
          if (t.id === 'INSIDER_TRADING') {
            const lastRateTick = st.centralBank?.lastRateChangeTick;
            return typeof lastRateTick === 'number' && (world.tick - lastRateTick) <= 60;
          }
          if (t.id === 'ARMS_KICKBACK') {
            return (world.armsContracts || []).some((c) => c.buyerId === st.id || c.sellerId === st.id || c.importerId === st.id || c.exporterId === st.id);
          }
          if (t.id === 'WAR_CRIME_ALLEGATION') {
            return getWarsOf(world, st.id).length > 0 && (st.occupiedCities || []).length > 0;
          }
          return true;
        });
        const chosenType = validTypes.length > 0 ? rng.pick(validTypes) : SCANDAL_TYPES_V240[0];
        spawnScandalV240(world, st.id, chosenType.id, { rng });
        break;
      }
    }
  }


  // =========================================================================
  // T7 — DEFECTIONS & ASSASSINATIONS (V2.4.0) + CROSS-SYSTEM WRAPPERS
  // =========================================================================

  const DEFECTION_MOTIVES_V240 = [
    { id: 'IDEOLOGICAL_DISILLUSION', labelTh: 'หมดศรัทธาในอุดมการณ์และระบอบการปกครอง' },
    { id: 'PERSECUTION_FEAR', labelTh: 'หนีการกวาดล้างทางการเมืองและการกลั่นแกล้ง' },
    { id: 'MONEY_AND_ASYLUM', labelTh: 'ผลประโยชน์ทางการเงินและหลักประกันลี้ภัยถาวร' },
    { id: 'RECRUITED_BY_FOREIGN_SERVICE', labelTh: 'ถูกหน่วยข่าวกรองต่างชาติดึงตัวเป็นสายลับสองหน้า' },
    { id: 'WAR_CONSCIENCE', labelTh: 'ต่อต้านสงครามและปฏิเสธคำสั่งสังหารพลเรือน' },
    { id: 'FAMILY_ESCAPE', labelTh: 'พาครอบครัวหลบหนีภัยคุกคามเพื่ออนาคตที่ปลอดภัย' }
  ];

  // 36 DEFECTION templates (6 per motive across 6 motives; each names NPC, old post, host city, secret asset brought, and quote)
  const DEFECTION_TEMPLATES_V240 = {
    IDEOLOGICAL_DISILLUSION: [
      '🕵️‍♂️✈️ [แปรพักตร์เพราะหมดศรัทธาระบอบ!] {npc} ({oldPost}) แห่ง {origin} หลบหนีข้ามแดนถึงเมือง {hostCity} ของ {host} พร้อมมอบ "{asset}" โดยแถลงว่า “ข้าพเจ้าไม่อาจรับใช้ระบอบที่ทรยศต่อประชาชนได้อีกต่อไป”',
      '🕵️‍♂️🌍 [ทิ้งตำแหน่งสูงซบชาติคู่แข่ง] {npc} อดีต {oldPost} ของ {origin} ปรากฏตัวที่เมือง {hostCity} ({host}) พร้อมแฟ้ม "{asset}" และประกาศว่า “อุดมการณ์ของรัฐบาล {origin} ได้ตายไปแล้ว”',
      '🕵️‍♂️📂 [หอบความลับหนีเพราะอุดมการณ์เปลี่ยน] เจ้าหน้าที่ระดับสูง {npc} ({oldPost}) ของ {origin} ลี้ภัยการเมืองที่เมือง {hostCity} แห่ง {host} พร้อมส่งมอบ "{asset}" และกล่าวว่า “ความจริงจะต้องถูกเปิดเผยแก่โลก”',
      '🕵️‍♂️🚨 [จุดแตกหักทางความคิดสู่การแปรพักตร์] {npc} ({oldPost}) แห่ง {origin} เดินทางถึงเมือง {hostCity} ของ {host} พร้อม "{asset}" โดยให้สัมภาษณ์ว่า “ข้าพเจ้าเลือกยืนอยู่ข้างเสรีภาพและมนุษยธรรม”',
      '🕵️‍♂️🛫 [บินลัดฟ้าแปรพักตร์สะเทือนทำเนียบ] {npc} ({oldPost}) จาก {origin} ขอลี้ภัยในเมือง {hostCity} ({host}) พร้อมหลักฐาน "{asset}" และระบุว่า “ระบบการปกครองของ {origin} กำลังเดินสู่หายนะ”',
      '🕵️‍♂️📜 [ประกาศตัดขาดรัฐบาลเดิม] ที่เมือง {hostCity} ของ {host} ผู้แปรพักตร์ {npc} (อดีต {oldPost} แห่ง {origin}) มอบ "{asset}" ให้เจ้าหน้าที่เจ้าบ้าน พร้อมกล่าวว่า “มโนธรรมของข้าพเจ้าสำคัญกว่าตำแหน่งใดๆ”'
    ],
    PERSECUTION_FEAR: [
      '🕵️‍♂️🏃 [หนีตายการกวาดล้างทางการเมือง!] {npc} ({oldPost}) แห่ง {origin} ลอบหนีออกจากประเทศเข้าสู่เมือง {hostCity} ของ {host} พร้อม "{asset}" โดยเปิดเผยว่า “หากข้าพเจ้าอยู่ต่ออีกเพียงวันเดียว คงถูกสั่งเก็บอย่างแน่นอน”',
      '🕵️‍♂️🚨 [ลี้ภัยฉุกเฉินหนีหมายจับการเมือง] {npc} อดีต {oldPost} ของ {origin} เดินทางถึงเมือง {hostCity} ({host}) พร้อมแฟ้ม "{asset}" และกล่าวว่า “ผู้มีอำนาจใน {origin} กำลังกวาดล้างทุกคนที่รู้ความจริง”',
      '🕵️‍♂️🛡️ [ขอลี้ภัยหลังถูกคุกคามชีวิต] ที่เมือง {hostCity} แห่ง {host} {npc} ({oldPost} จาก {origin}) ส่งมอบ "{asset}" เพื่อแลกกับการคุ้มครอง พร้อมระบุว่า “ข้าพเจ้าตกเป็นเป้าหมายของการกลั่นแกล้งอย่างไม่เป็นธรรม”',
      '🕵️‍♂️✈️ [ฝ่าด่านสกัดกั้นหนีซบต่างชาติ] {npc} ({oldPost}) แห่ง {origin} เล็ดลอดเข้าสู่เมือง {hostCity} ของ {host} พร้อม "{asset}" และแถลงว่า “ไม่มีความปลอดภัยหลงเหลือสำหรับผู้พูดความจริงใน {origin}”',
      '🕵️‍♂️🔓 [ผู้เปิดโปงและเจ้าหน้าที่หนีภัยมืด] {npc} อดีต {oldPost} ของ {origin} ปรากฏตัวในเมือง {hostCity} ({host}) พร้อม "{asset}" โดยกล่าวว่า “การลี้ภัยคือหนทางเดียวที่จะรักษาชีวิตและหลักฐานชุดนี้ไว้ได้”',
      '🕵️‍♂️⚡ [หลบหนีคำสั่งจับกุมข้ามพรมแดน] {npc} ({oldPost}) แห่ง {origin} ขอลี้ภัยที่เมือง {hostCity} ของ {host} พร้อมมอบ "{asset}" และกล่าวว่า “พวกเขาต้องการปิดปากข้าพเจ้าตลอดกาล”'
    ],
    MONEY_AND_ASYLUM: [
      '🕵️‍♂️💼 [แปรพักตร์แลกเงินรางวัลและสิทธิ์ลี้ภัย!] {npc} ({oldPost}) แห่ง {origin} เดินทางถึงเมือง {hostCity} ของ {host} พร้อมขายความลับ "{asset}" โดยกล่าวสั้นๆ ว่า “ทุกความลับมีราคาที่เหมาะสมของมันเสมอ”',
      '🕵️‍♂️💰 [ดีลลับช็อกวงการ! ซื้อตัวคนในระดับสูง] รัฐบาล {host} ต้อนรับ {npc} (อดีต {oldPost} ของ {origin}) ที่เมือง {hostCity} หลังเจ้าตัวนำ "{asset}" มาแลกกับบัญชีทรัพย์สินและถิ่นพำนักถาวร พร้อมระบุว่า “{host} มอบข้อเสนอที่ปฏิเสธไม่ได้”',
      '🕵️‍♂️🏖️ [ทิ้งบ้านเกิดพร้อมแฟ้มลับแลกชีวิตใหม่] {npc} ({oldPost}) จาก {origin} ย้ายไปพำนักในเมือง {hostCity} ของ {host} พร้อมมอบ "{asset}" โดยกล่าวว่า “ข้าพเจ้าเพียงต้องการความมั่นคงในบั้นปลายชีวิต”',
      '🕵️‍♂️💎 [จารกรรมข้อมูลแลกผลประโยชน์ก้อนโต] ที่เมือง {hostCity} ({host}) {npc} อดีต {oldPost} แห่ง {origin} ส่งมอบ "{asset}" ให้หน่วยข่าวกรองเจ้าบ้าน พร้อมเผยว่า “ในโลกแห่งความจริง ผลประโยชน์คือสิ่งจีรังที่สุด”',
      '🕵️‍♂️🏦 [โอนทรัพย์สินล่วงหน้าก่อนบินแปรพักตร์] {npc} ({oldPost}) ของ {origin} หลบหนีเข้าเมือง {hostCity} แห่ง {host} พร้อม "{asset}" และกล่าวว่า “ข้าพเจ้าได้เตรียมแผนสำรองเพื่ออนาคตไว้เรียบร้อยแล้ว”',
      '🕵️‍♂️✈️ [ข้อเสนอทองคำดึงตัวเจ้าหน้าที่ระดับสูง] {npc} (อดีต {oldPost} แห่ง {origin}) เปิดตัวที่เมือง {hostCity} ของ {host} พร้อม "{asset}" และระบุว่า “ที่นี่ให้เกียรติและผลตอบแทนแก่ความสามารถของข้าพเจ้าอย่างแท้จริง”'
    ],
    RECRUITED_BY_FOREIGN_SERVICE: [
      '🕵️‍♂️🕶️ [ปฏิบัติการถอนตัวสายลับสองหน้า!] หน่วยข่าวกรอง {host} พาตัว {npc} ({oldPost} ของ {origin}) ออกจากพื้นที่เข้าสู่เมือง {hostCity} พร้อม "{asset}" โดย {npc} เผยว่า “ข้าพเจ้าทำงานร่วมกับ {host} มาโดยตลอดเพื่อวันเวลานี้”',
      '🕵️‍♂️📡 [เปิดเผยตัวตนหนอนบ่อนไส้ระดับสูง] {npc} อดีต {oldPost} แห่ง {origin} ปรากฏตัวที่เมือง {hostCity} ของ {host} พร้อมแฟ้ม "{asset}" และกล่าวว่า “ภารกิจแฝงตัวใน {origin} ของข้าพเจ้าเสร็จสมบูรณ์แล้ว”',
      '🕵️‍♂️🚨 [ช็อกวงการข่าวกรอง! คนสนิทผู้นำคือสายลับต่างชาติ] {npc} ({oldPost}) ของ {origin} เดินทางถึงเมือง {hostCity} ({host}) พร้อม "{asset}" โดยระบุว่า “เครือข่ายข่าวกรองของ {host} ได้วางแผนเรื่องนี้มานานหลายปี”',
      '🕵️‍♂️🔐 [ชิงตัวแหล่งข่าวระดับยุทธศาสตร์] ที่เมือง {hostCity} แห่ง {host} เจ้าหน้าที่ต้อนรับ {npc} (อดีต {oldPost} ของ {origin}) ที่นำ "{asset}" ติดตัวมาด้วย พร้อมคำกล่าวว่า “ความลับทั้งหมดของ {origin} อยู่ในมือเราแล้ว”',
      '🕵️‍♂️✈️ [สายลับระดับบิ๊กบินเข้าเซฟเฮาส์ต่างชาติ] {npc} ({oldPost}) แห่ง {origin} เข้าพักในเซฟเฮาส์เมือง {hostCity} ของ {host} พร้อมส่งมอบ "{asset}" และกล่าวว่า “นี่คือหมากตัวสำคัญที่จะเปลี่ยนดุลอำนาจ”',
      '🕵️‍♂️🕵️ [ปฏิบัติการลับดึงตัวบุคลากรหลักสำเร็จ] {npc} อดีต {oldPost} จาก {origin} แถลงที่เมือง {hostCity} ({host}) หลังส่งมอบ "{asset}" ว่า “การตัดสินใจร่วมมือกับ {host} คือทางเลือกที่ถูกต้องทางยุทธศาสตร์”'
    ],
    WAR_CONSCIENCE: [
      '🕵️‍♂️🕊️ [แปรพักตร์ประท้วงสงครามและการนองเลือด!] {npc} ({oldPost}) แห่ง {origin} ปฏิเสธคำสั่งทางทหารและหลบหนีไปยังเมือง {hostCity} ของ {host} พร้อม "{asset}" โดยประกาศว่า “ข้าพเจ้าจะไม่ยอมให้มือเปื้อนเลือดผู้บริสุทธิ์อีกต่อไป!”',
      '🕵️‍♂️⚔️ [ทิ้งเครื่องแบบและตำแหน่งเพื่อหยุดสงคราม] ที่เมือง {hostCity} ({host}) {npc} อดีต {oldPost} ของ {origin} เปิดเผย "{asset}" เพื่อหวังยุติการสู้รบ พร้อมกล่าวว่า “สงครามครั้งนี้คือความบ้าคลั่งที่ต้องหยุดยั้ง”',
      '🕵️‍♂️🚨 [ผบ./เจ้าหน้าที่ระดับสูงทนพิษสงครามไม่ไหว] {npc} ({oldPost}) จาก {origin} ขอลี้ภัยในเมือง {hostCity} แห่ง {host} พร้อมมอบ "{asset}" และระบุว่า “ผู้นำของเรากำลังส่งทหารไปตายอย่างไร้ความหมาย”',
      '🕵️‍♂️📢 [แฉแผนการรบลับเพื่อเตือนสติโลก] {npc} อดีต {oldPost} แห่ง {origin} เดินทางถึงเมือง {hostCity} ของ {host} พร้อม "{asset}" และแถลงว่า “มโนธรรมในฐานะมนุษย์บีบให้ข้าพเจ้าต้องเปิดโปงแผนการนี้”',
      '🕵️‍♂️🛑 [หันหลังให้กองทัพและทำเนียบยามศึก] ที่เมือง {hostCity} ({host}) ผู้แปรพักตร์ {npc} ({oldPost} ของ {origin}) ส่งมอบ "{asset}" พร้อมกล่าวว่า “สันติภาพจะมีขึ้นได้ก็ต่อเมื่อความจริงเบื้องหลังสงครามถูกเปิดเผย”',
      '🕵️‍♂️🕯️ [เสียงเพรียกจากมโนธรรมกลางสมรภูมิ] {npc} ({oldPost}) แห่ง {origin} ลี้ภัยสู่เมือง {hostCity} ของ {host} พร้อม "{asset}" โดยย้ำว่า “ประวัติศาสตร์จะตัดสินว่าข้าพเจ้าทำเพื่อรักษาชีวิตผู้คน”'
    ],
    FAMILY_ESCAPE: [
      '🕵️‍♂️👨‍👩‍👧 [พาครอบครัวหลบหนีข้ามพรมแดนยามวิกฤต!] {npc} ({oldPost}) แห่ง {origin} พาคู่สมรสและบุตรหลบหนีเข้าสู่เมือง {hostCity} ของ {host} พร้อม "{asset}" โดยกล่าวว่า “ความปลอดภัยของครอบครัวคือสิ่งเดียวที่ข้าพเจ้าไม่อาจเสี่ยงได้”',
      '🕵️‍♂️🛫 [เที่ยวบินลับพาครอบครัวลี้ภัยการเมือง] ที่เมือง {hostCity} ({host}) {npc} อดีต {oldPost} ของ {origin} มอบ "{asset}" เพื่อแลกกับสถานะคุ้มครองทั้งครอบครัว พร้อมเผยว่า “เราต้องการให้ลูกหลานเติบโตในแผ่นดินที่ปลอดภัย”',
      '🕵️‍♂️🛡️ [แลกแฟ้มความลับกับชีวิตใหม่ของครอบครัว] {npc} ({oldPost}) จาก {origin} เดินทางถึงเมือง {hostCity} แห่ง {host} พร้อมครอบครัวและ "{asset}" โดยระบุว่า “ภัยคุกคามใน {origin} ลามมาถึงครอบครัวของข้าพเจ้าแล้ว”',
      '🕵️‍♂️🚨 [ฝ่าวงล้อมพาคนรักหนีพ้นเงื้อมมือรัฐ] {npc} อดีต {oldPost} แห่ง {origin} ขอลี้ภัยที่เมือง {hostCity} ของ {host} พร้อม "{asset}" และกล่าวว่า “ไม่มีตำแหน่งใดมีค่าพอที่จะแลกกับชีวิตของคนในครอบครัว”',
      '🕵️‍♂️🏠 [เริ่มต้นชีวิตใหม่ในต่างแดนพร้อมความลับสุดยอด] ที่เมือง {hostCity} ({host}) {npc} ({oldPost} ของ {origin}) ส่งมอบ "{asset}" ให้ทางการเจ้าบ้าน พร้อมกล่าวว่า “บัดนี้ครอบครัวของข้าพเจ้าพ้นจากอันตรายแล้ว”',
      '🕵️‍♂️✈️ [ปฏิบัติการอพยพครอบครัวเจ้าหน้าที่ระดับสูง] {npc} ({oldPost}) แห่ง {origin} และครอบครัวได้รับสิทธิ์ลี้ภัยในเมือง {hostCity} ของ {host} หลังส่งมอบ "{asset}" โดยกล่าวว่า “ขอบคุณ {host} ที่มอบที่พักพิงแก่พวกเรา”'
    ]
  };

  const DEFECTION_EXTRADITION_TEMPLATES_V240 = [
    '📢⚖️ [ยื่นคำขาดส่งผู้ร้ายข้ามแดน!] รัฐบาล {origin} ออกแถลงการณ์ประณาม {host} ที่ให้ที่พักพิงแก่คนทรยศ {npc} ({oldPost}) พร้อมยื่นคำขาดให้ส่งตัวกลับมารับโทษทันที ส่งผลให้ความสัมพันธ์ดิ่งลงเหลือ {relScore}/100',
    '📢🚨 [วิกฤตการทูตจากปมแปรพักตร์] กระทรวงการต่างประเทศ {origin} เรียกทูต {host} เข้าพบเพื่อประท้วงอย่างรุนแรงกรณีรับตัว {npc} ({oldPost}) และเรียกร้องให้คืนเอกสารลับที่ถูกขโมยไป (ความสัมพันธ์ {relScore}/100)',
    '📢🔥 [ประกาศจับตายและตั้งค่าหัวคนทรยศ] ผู้นำ {origin} แถลงด้วยความเกรี้ยวกราดหลัง {npc} ({oldPost}) แปรพักตร์ไปซบ {host} ขู่จะมีมาตรการตอบโต้ขั้นเด็ดขาดหากไม่ส่งตัวผู้ร้ายข้ามแดน (ความสัมพันธ์ {relScore}/100)',
    '📢🛑 [ปฏิเสธคำขอส่งตัวผู้ลี้ภัยการเมือง] รัฐบาล {host} ปัดตกคำร้องขอส่งผู้ร้ายข้ามแดนของ {origin} ในกรณีของ {npc} ({oldPost}) โดยอ้างหลักมนุษยธรรมและความมั่นคง ทำให้ความสัมพันธ์ตึงเครียดที่ {relScore}/100',
    '📢🕵️ [สงครามน้ำลายและคำเตือนสายลับ] {origin} กล่าวหาว่า {host} จงใจลักพาตัวและล่อลวง {npc} ({oldPost}) ให้แปรพักตร์ พร้อมสั่งลดระดับความร่วมมือทวิภาคีลงสู่ {relScore}/100',
    '📢📜 [ออกหมายจับสากลไล่ล่าอดีตเจ้าหน้าที่] ศาลทหารและฝ่ายความมั่นคงของ {origin} ออกหมายจับสากลต่อ {npc} ({oldPost}) ที่หลบหนีไปยัง {host} ท่ามกลางความสัมพันธ์ที่ลดลงเหลือ {relScore}/100'
  ];

  const DEFECTION_DEBRIEF_TEMPLATES_V240 = [
    '🗂️🔍 [สรุปผลซักถามผู้แปรพักตร์เชิงลึก] หน่วยข่าวกรองและนักวิจัยของ {host} เสร็จสิ้นการซักถาม {npc} (อดีต {oldPost} แห่ง {origin}) ได้ข้อมูล "{asset}" ช่วยยกระดับศักยภาพของ {host} อย่างก้าวกระโดด',
    '🗂️📡 [ถอดรหัสแฟ้มลับจากผู้แปรพักตร์] ข้อมูล "{asset}" ที่ {npc} นำมาจาก {origin} ช่วยให้ฝ่ายความมั่นคงและสถาบันวิจัยของ {host} ค้นพบจุดอ่อนเชิงยุทธศาสตร์ของฝ่ายตรงข้าม',
    '🗂️🧪 [ถ่ายทอดองค์ความรู้และแผนลับข้ามขั้ว] การเข้าเป็นที่ปรึกษาอาวุโสของ {npc} (อดีต {oldPost} จาก {origin}) ในเมืองหลวงของ {host} สร้างความได้เปรียบด้านข่าวกรองและเทคโนโลยีอย่างมีนัยสำคัญ',
    '🗂️🛡️ [ปรับแผนยุทธศาสตร์หลังได้ข้อมูลวงใน] กองบัญชาการของ {host} นำข้อมูล "{asset}" จากคำให้การของ {npc} (อดีต {oldPost} แห่ง {origin}) ไปใช้ปรับปรุงระบบป้องกันและเครือข่ายสายลับทันที'
  ];

  // Assassination templates: PLOT_LEAKED >= 6, ATTEMPT_SUCCESS >= 8 (2 each head/general/scientist/defector), ATTEMPT_SURVIVED >= 6, ATTRIBUTION >= 18 (6 per kind), RETALIATION >= 4, PURGE >= 6
  const ASSASSINATION_PLOT_LEAKED_TEMPLATES_V240 = [
    '🗡️🕶️ [เอกสารลับระบุแผนลอบสังหารมืด!] เอกสารลับที่รั่วไหลหลังเหตุการณ์ 30 วันระบุว่า มีความพยายามลอบสังหาร {target} แห่ง {state} โดยกลุ่มปฏิบัติการลับ ({kind}) แต่แผนการถูกยกเลิกหรือมือสังหารหลบหนีไปได้เสียก่อน',
    '🗡️📂 [แฉแฟ้มลับปฏิบัติการเด็ดหัวที่ล้มเหลว] รายงานข่าวกรองย้อนหลังเปิดเผยว่า {target} แห่ง {state} เคยตกเป็นเป้าหมายของแผนลอบสังหาร ({kind}) เมื่อเดือนก่อน แต่ระบบรักษาความปลอดภัยสกัดกั้นไว้ได้เงียบๆ',
    '🗡️🚨 [ข่าวกรองหลุด! รอดตายหวุดหวิดโดยไม่รู้ตัว] แหล่งข่าวความมั่นคงใน {state} เปิดเผยว่าหน่วยอารักขาได้เก็บกู้วัตถุต้องสงสัยในแผนลอบสังหาร {target} ({kind}) ที่ผู้ลงมือหลบหนีไปได้ในเงามืด',
    '🗡️🕵️ [ร่องรอยมือสังหารในแฟ้มชั้นความลับสุดยอด] เอกสารลับระบุว่ามีความเคลื่อนไหวของทีมลอบสังหาร ({kind}) ที่มุ่งเป้าไปยัง {target} ของ {state} ก่อนที่ปฏิบัติการจะยุติลงอย่างลึกลับ',
    '🗡️📡 [ดักฟังรหัสลับแผนสังหารบุคคลสำคัญ] สำนักต่อต้านข่าวกรอง {state} เปิดเผยรายงานย้อนหลังว่าได้สกัดกั้นแผนการลอบสังหาร {target} ({kind}) โดยไม่ให้ตื่นตระหนกต่อสาธารณชน',
    '🗡️🔒 [บันทึกการข่าวเปิดโปงปฏิบัติการเงา] ข้อมูลจากแฟ้มลับระบุว่า {target} แห่ง {state} รอดพ้นจากแผนลอบสังหาร ({kind}) อย่างหวุดหวิดหลังจากผู้วางแผนต้องยุติภารกิจกลางคัน'
  ];

  const ASSASSINATION_SUCCESS_TEMPLATES_V240 = {
    HEAD: [
      '🗡️💀 [ข่าวช็อกโลก! ผู้นำสูงสุดถูกลอบสังหารเสียชีวิต!] เกิดเหตุลอบสังหาร {target} ({role}) ผู้นำแห่ง {state} ด้วยปฏิบัติการที่แม่นยำและโหดเหี้ยม ส่งผลให้ {target} เสียชีวิตทันทีและเกิดวิกฤตการสืบทอดอำนาจฉุกเฉินทั่วประเทศ!',
      '🗡️🩸 [วันมหาวิปโยคทางการเมือง! สังหารประมุขแห่งรัฐ] มือสังหารลงมือโจมตีขบวนของ {target} ({role}) แห่ง {state} จนถึงแก่อสัญกรรม ท่ามกลางการประกาศภาวะฉุกเฉินและพิธีศพได้รับเกียรติยศระดับรัฐ'
    ],
    GENERAL: [
      '🗡️🎖️ [ลอบสังหารแม่ทัพใหญ่กลางวิกฤต!] {target} ({role}) ผู้บัญชาการทหารคนสำคัญของ {state} ถูกลอบวางระเบิดและซุ่มโจมตีเสียชีวิต ส่งผลให้ขวัญกำลังใจของกองทัพภาคสนามสั่นคลอนอย่างหนัก',
      '🗡️💥 [เด็ดหัวขุนพลหลัก! กองทัพระส่ำ] ปฏิบัติการลอบสังหารปลิดชีพ {target} ({role}) แห่งกองทัพ {state} สำเร็จ ทำให้สายการบังคับบัญชาต้องเร่งตั้งผู้บัญชาการคนใหม่ขึ้นแทนที่ทันที'
    ],
    SCIENTIST: [
      '🗡️🔬 [ลอบสังหารนักวิทยาศาสตร์เอกของชาติ!] {target} ({role}) หัวหน้าทีมวิจัยยุทธศาสตร์ของ {state} ถูกลอบสังหารเสียชีวิตอย่างมีเงื่อนงำ สร้างความสูญเสียครั้งใหญ่ต่อโครงการพัฒนาเทคโนโลยีระดับชาติ',
      '🗡️🧪 [ปลิดชีพมันสมองเทคโนโลยีความมั่นคง] มือสังหารบุกสังหาร {target} ({role}) แห่ง {state} เพื่อสกัดกั้นความก้าวหน้าทางวิทยาศาสตร์และการวิจัยของประเทศ'
    ],
    DEFECTOR: [
      '🗡️🕵️ [ใบสั่งล่าคนทรยศ! ลอบสังหารผู้แปรพักตร์ดับคาเซฟเฮาส์] {target} อดีตเจ้าหน้าที่ที่แปรพักตร์มาอยู่ใน {state} ถูกทีมสังหารตามล่าและปลิดชีพถึงในเซฟเฮาส์ ปิดปากพยานปากสำคัญตลอดกาล',
      '🗡️☠️ [เงื้อมมือมัจจุราชข้ามพรมแดน] {target} ({role}) ผู้ลี้ภัยและแปรพักตร์ใน {state} ถูกลอบสังหารด้วยอาวุธพิษและกระสุนเก็บเสียงตามแผนล่าตัวคนทรยศ (TRAITOR_HUNT)'
    ]
  };

  const ASSASSINATION_SURVIVED_TEMPLATES_V240 = [
    '🛡️🚨 [รอดตายปาฏิหาริย์! สกัดแผนลอบสังหารคาหนังคาเขา] หน่วยอารักขาของ {state} บุกชาร์จจับกุมทีมมือสังหารขณะพยายามลงมือสังหาร {target} ({role}) ได้ทันควัน พร้อมยึดอาวุธและหลักฐานมัดตัวผู้บงการ!',
    '🛡️🔥 [แผนลอบสังหารล้มเหลว! มือปืนถูกจับกุม] {target} ({role}) แห่ง {state} รอดพ้นจากคมกระสุนและระเบิดอย่างหวุดหวิด ขณะที่เจ้าหน้าที่ความมั่นคงสามารถรวบตัวผู้ก่อเหตุไว้ได้ในที่เกิดเหตุ',
    '🛡️⚡ [ต่อต้านข่าวกรองทลายรังมือสังหาร] ปฏิบัติการลอบสังหาร {target} ({role}) ใน {state} พังทลายลงเมื่อหน่วยข่าวกรองซ้อนแผนเข้าจับกุมทีมลงมือและผู้สมรู้ร่วมคิดได้ยกแก๊ง',
    '🛡️🏛️ [ผู้นำ/บุคคลสำคัญปลอดภัยหลังเหตุลอบโจมตี] เกิดเหตุพยายามลอบสังหาร {target} ({role}) ของ {state} แต่เกราะป้องกันและหน่วยคุ้มกันทำงานได้อย่างดีเยี่ยมและจับกุมคนร้ายได้สำเร็จ',
    '🛡️📢 [แถลงโชว์ตัวหลังรอดพ้นแผนสังหาร] {target} ({role}) แห่ง {state} ออกแถลงการณ์ผ่านโทรทัศน์รวมการเฉพาะกิจหลังรอดชีวิตจากแผนลอบสังหาร พร้อมประกาศกวาดล้างผู้บงการขั้นเด็ดขาด',
    '🛡️🔒 [จับเป็นมือสังหารพร้อมแฟ้มคำสั่งลับ] เจ้าหน้าที่ความมั่นคง {state} สกัดกั้นการลอบสังหาร {target} ({role}) ได้สำเร็จและกำลังเค้นสอบผู้ต้องหาที่ถูกจับกุมในที่เกิดเหตุ'
  ];

  // 18 ATTRIBUTION templates (6 per attribution kind: TRUE_SPONSOR, FALSE_FLAG, UNKNOWN)
  const ASSASSINATION_ATTRIBUTION_TEMPLATES_V240 = {
    TRUE_SPONSOR: [
      '🔍🎯 [หลักฐานมัดตัวผู้บงการตัวจริง!] ผลการสอบสวนนิติวิทยาศาสตร์และข่าวกรองของ {state} ชี้ชัดว่า {accused} คือผู้บงการเบื้องหลังแผนลอบสังหาร {target} ส่งผลให้ความสัมพันธ์ดิ่งเหวทันที!',
      '🔍🚨 [เปิดโปงใบสั่งสังหารจากต่างชาติ] สำนักข่าวกรอง {state} แถลงแสดงหลักฐานเส้นทางการเงินและรหัสสื่อสารที่ยืนยันว่า {accused} สั่งการลอบสังหาร {target}',
      '🔍🕵️ [จับสัญญาณดาวเทียมมัดหน่วยลับต่างชาติ] รัฐบาล {state} ประกาศชื่อ {accused} เป็นผู้รับผิดชอบโดยตรงต่อเหตุลอบสังหาร {target} หลังตรวจพบหลักฐานเชื่อมโยงชัดเจน',
      '🔍📂 [คำสารภาพและร่องรอยชี้เป้าผู้บงการ] พยานหลักฐานจากที่เกิดเหตุลอบสังหาร {target} ใน {state} มัดตัวเครือข่ายสายลับของ {accused} อย่างไม่อาจปฏิเสธได้',
      '🔍⚖️ [ประณามผู้บงการลอบสังหารข้ามชาติ] {state} นำหลักฐานเข้าสู่เวทีโลกเพื่อชี้มูลความผิดว่า {accused} อยู่เบื้องหลังปฏิบัติการลอบสังหาร {target}',
      '🔍🔥 [ความจริงเปิดเผย! ใบสั่งจากเมืองหลวงศัตรู] คณะกรรมการสอบสวนพิเศษของ {state} สรุปสำนวนชี้ชัดว่าหน่วยปฏิบัติการพิเศษของ {accused} คือผู้ลงมือต่อ {target}'
    ],
    FALSE_FLAG: [
      '🔍🎭 [ปฏิบัติการจัดฉากป้ายสี (False-Flag)!] หลักฐานที่ถูกจัดฉากอย่างแนบเนียนในที่เกิดเหตุลอบสังหาร {target} ทำให้หน่วยข่าวกรองของ {state} เข้าใจผิดและชี้เป้ากล่าวหาว่า {accused} เป็นผู้บงการ!',
      '🔍⚠️ [หลงกลลวงข่าวกรอง! กล่าวหาผิดประเทศ] ร่องรอยปลอมที่คนร้ายทิ้งไว้ในคดีลอบสังหาร {target} ทำให้รัฐบาล {state} ออกแถลงการณ์กล่าวโทษ {accused} ท่ามกลางคำปฏิเสธเสียงแข็ง',
      '🔍🕶️ [แผนยืมมือฆ่า! ป้ายความผิดให้ชาติคู่แข่ง] การสอบสวนคดีลอบสังหาร {target} ใน {state} ถูกเบี่ยงเบนด้วยหลักฐานเท็จ จนนำไปสู่การกล่าวหา {accused} ว่าเป็นผู้ชักใยเบื้องหลัง',
      '🔍📡 [ข้อมูลลวงไซเบอร์ชี้เป้าผิดตัว] แฟ้มหลักฐานในคดีลอบสังหาร {target} แห่ง {state} ชี้เป้าไปยัง {accused} จากปฏิบัติการข่าวกรองลวง (False-Flag) ที่วางแผนมาอย่างซับซ้อน',
      '🔍🚨 [วิกฤตการทูตจากความเข้าใจผิดครั้งใหญ่] {state} ปักใจเชื่อจากหลักฐานในที่เกิดเหตุว่า {accused} คือผู้สั่งลอบสังหาร {target} แม้จะเป็นการจัดฉากของผู้ไม่หวังดีรายอื่น',
      '🔍🔥 [ป้ายสีสำเร็จ! จุดไฟความขัดแย้งคู่แค้น] ผู้ลงมือลอบสังหาร {target} ใน {state} ทิ้งอาวุธและเอกสารปลอมไว้ จนทำให้ {accused} ต้องรับเคราะห์ถูกกล่าวหาเป็นผู้บงการ'
    ],
    UNKNOWN: [
      '🔍🕳️ [ปริศนาดำมืด! ไม่พบตัวผู้บงการเบื้องหลัง] การสอบสวนคดีลอบสังหาร {target} ใน {state} ถึงทางตัน เมื่อมือสังหารทำลายหลักฐานทั้งหมดจนไม่อาจระบุตัวผู้บงการที่แท้จริงได้',
      '🔍❓ [มืออาชีพไร้ร่องรอย] หน่วยข่าวกรอง {state} ยอมรับว่าปฏิบัติการต่อ {target} ถูกวางแผนอย่างรัดกุมระดับมืออาชีพ จนยังไม่สามารถชี้ชัดได้ว่าฝ่ายใดอยู่เบื้องหลัง',
      '🔍🌫️ [คดีลึกลับในเงามืดแห่งรัฐ] แม้จะระดมทีมสืบสวนชั้นนำ แต่รัฐบาล {state} ยังไม่อาจระบุตัวผู้สั่งการลอบสังหาร {target} ได้ ท่ามกลางทฤษฎีสมคบคิดมากมาย',
      '🔍🔒 [แฟ้มคดีปริศนาที่ไร้คำตอบ] ร่องรอยของผู้บงการในเหตุลอบสังหาร {target} แห่ง {state} ถูกลบหายไปในเครือข่ายบัญชีม้าและรหัสลับไร้ที่มา',
      '🔍🕵️ [เงื่อนงำซับซ้อนเกินคาดเดา] คณะทำงานสืบสวนของ {state} แถลงว่ายังไม่ตัดประเด็นใดทิ้งในคดีลอบสังหาร {target} เนื่องจากยังไม่พบหลักฐานชี้ชัดถึงผู้บงการ',
      '🔍⚖️ [ความลับที่ถูกฝังไว้ในเงามืด] คดีลอบสังหาร {target} ใน {state} ยังคงเป็นปริศนาทางการเมือง เมื่อไม่มีกลุ่มใดออกมาอ้างความรับผิดชอบและไม่พบร่องรอยผู้จ้างวาน'
    ]
  };

  const ASSASSINATION_RETALIATION_TEMPLATES_V240 = [
    '⚔️🔥 [ปฏิบัติการล้างแค้นเลือดต้องล้างด้วยเลือด!] ผู้นำคนใหม่ของ {victim} สั่งเปิดปฏิบัติการตอบโต้ ({retaliationKind}) ต่อ {accused} ทันที เพื่อชำระแค้นเหตุลอบสังหาร {target}!',
    '⚔️🚨 [ประกาศสงคราม/คว่ำบาตรตอบโต้เหตุลอบสังหาร] ความโกรธแค้นจากการสูญเสีย {target} ทำให้รัฐบาล {victim} ตัดสินใจดำเนินมาตรการขั้นเด็ดขาด ({retaliationKind}) ต่อ {accused}',
    '⚔️🗡️ [เปิดแผนลอบสังหารเอาคืน (Revenge Plot)!] หน่วยปฏิบัติการลับของ {victim} ได้รับคำสั่งลับสุดยอดให้วางแผนลอบสังหารผู้นำของ {accused} เพื่อล้างแค้นให้กับ {target} (ลูกโซ่ขั้นที่ {depth})',
    '⚔️💥 [วิกฤตบานปลายสู่การเผชิญหน้าเต็มรูปแบบ] หลังชี้เป้าว่า {accused} อยู่เบื้องหลังการลอบสังหาร {target} รัฐบาล {victim} ได้สั่งตอบโต้ด้วย {retaliationKind} เขย่าความมั่นคงทั้งภูมิภาค'
  ];

  const ASSASSINATION_PURGE_TEMPLATES_V240 = [
    '⛓️🪖 [กวาดล้างใหญ่ผู้ร่วมขบวนการกบฏและลอบสังหาร!] หลังแผนลอบสังหาร {target} ล้มเหลว รัฐบาล {state} สั่งจับกุมและปลดเจ้าหน้าที่ระดับสูงในเครือข่ายเดียวกันรวม {count} ราย พร้อมทลายเครือข่ายทหารใต้ดิน!',
    '⛓️🚨 [คืนวันมีดยาว! จับกุมกลุ่มสมคบคิดในทำเนียบและกองทัพ] หน่วยความมั่นคง {state} บุกจับกุมผู้ร่วมแผนลอบสังหาร {target} จำนวน {count} ราย ยึดทรัพย์และถอดยศทันที',
    '⛓️🔥 [ถอนรากถอนโคนกบฏในเงามืด] ความล้มเหลวของแผนลอบสังหาร {target} นำไปสู่การกวาดล้างครั้งใหญ่ใน {state} มีนายพลและนักการเมืองถูกจับกุม {count} ราย',
    '⛓️⚖️ [ตั้งศาลพิเศษพิพากษาผู้ร่วมแผนสังหาร] รัฐบาล {state} สั่งดำเนินคดีและปลดฟ้าผ่าเครือข่ายผู้สมรู้ร่วมคิด {count} ราย ที่พัวพันกับแผนลอบสังหาร {target}',
    '⛓️🛡️ [จัดระเบียบกองทัพและฝ่ายความมั่นคงหลังแผนแตก] ผู้นำ {target} แห่ง {state} สั่งกวาดล้างกลุ่มอิทธิพลที่คิดคดทรยศรวม {count} ราย ลดระดับแผนกบฏทหารลงอย่างฮวบฮาบ',
    '⛓️🔒 [ปิดล้อมจับกุมเครือข่ายกบฏคาบ้านพัก] ปฏิบัติการกวาดล้างสายฟ้าแลบใน {state} รวบตัวผู้เชื่อมโยงกับแผนลอบสังหาร {target} ได้ถึง {count} ราย สร้างความเกรงขามทั่วประเทศ'
  ];

  function ensureDefectionsAndPlotsV240(world) {
    if (!world) return;
    if (!world.defectionV240 || typeof world.defectionV240 !== 'object') {
      world.defectionV240 = { nextId: 1, defectors: [], archive: [] };
    }
    if (typeof world.defectionV240.nextId !== 'number') world.defectionV240.nextId = 1;
    if (!Array.isArray(world.defectionV240.defectors)) world.defectionV240.defectors = [];
    if (!Array.isArray(world.defectionV240.archive)) world.defectionV240.archive = [];

    if (!world.assassinationV240 || typeof world.assassinationV240 !== 'object') {
      world.assassinationV240 = { nextId: 1, plots: [], archive: [] };
    }
    if (typeof world.assassinationV240.nextId !== 'number') world.assassinationV240.nextId = 1;
    if (!Array.isArray(world.assassinationV240.plots)) world.assassinationV240.plots = [];
    if (!Array.isArray(world.assassinationV240.archive)) world.assassinationV240.archive = [];
  }

  function defectionRiskV240(world, npcOrId) {
    const npc = typeof npcOrId === 'string' ? (world && world.npcs ? world.npcs[npcOrId] : null) : npcOrId;
    if (!npc) return 0;
    const st = world && world.states && npc.stateId ? world.states[npc.stateId] : null;

    const grievance = clamp(npc.grievance ?? 20, 0, 100);
    const satisfaction = clamp(npc.satisfaction ?? 75, 0, 100);
    const loyalty = clamp(npc.loyalty ?? npc.personality?.loyalty ?? 75, 0, 100);
    const ambition = clamp(npc.personality?.ambition ?? npc.ambition ?? 50, 0, 100);
    const repressionIndex = clamp((st && st.underground && typeof st.underground.intelSuppression === 'number') ? st.underground.intelSuppression : 40, 0, 100);

    let risk = 0.35 * grievance + 0.25 * (100 - satisfaction) + 0.20 * (100 - loyalty) + 0.10 * ambition + 0.10 * repressionIndex;
    if (npc.mind && npc.mind.drives && npc.mind.affect) {
      risk += (npc.mind.drives.vengeance ? npc.mind.drives.vengeance.deficit * 0.12 : 0) + (npc.mind.affect.paranoia || 0) * 0.08;
      if (loyalty < 55) {
        risk += (npc.mind.drives.autonomy ? npc.mind.drives.autonomy.deficit * 0.14 : 0) + (npc.mind.affect.stress || 0) * 0.12;
      }
      if (Array.isArray(npc.mind.redLines) && npc.mind.redLines.includes("NEVER_BETRAY_KIN")) risk -= 8;
    }
    if (st && loyalty < 60) {
      risk += Math.min(12, Math.max(0, (finiteNum(st.centralBank?.inflationPct, 2.5) - 8) * 0.8) + (st.sovereignDebt?.creditRating === 'D' || st.sovereignDebt?.creditRating === 'SD' ? 6 : 0));
    }

    const isRepressive = st && (['Authoritarian', 'One_Party', 'Military_Junta'].includes(st.regimeCategory) || repressionIndex >= 60);
    if (isRepressive && npc.family && (npc.family.childrenCount || 0) > 0) {
      risk -= 15;
    }

    if (world && world.spyNetworks && npc.stateId) {
      const hasStrongForeignSpy = Object.values(world.spyNetworks).some(
        (net) => net && net.targetStateId === npc.stateId && net.sponsorStateId !== npc.stateId && (net.networkStrength || 0) > 40
      );
      if (hasStrongForeignSpy) {
        risk += 15;
      }
    }

    return +(clamp(risk, 0, 100)).toFixed(2);
  }

  function pickDefectionHostV240(world, npcOrOriginId, rngInstance = null) {
    if (!world || !world.states) return null;
    const originId = typeof npcOrOriginId === 'string' ? npcOrOriginId : (npcOrOriginId && npcOrOriginId.stateId);
    const origin = originId ? world.states[originId] : null;
    if (!origin) return null;

    const originAllies = new Set(alliesOf(world, origin.id));
    const isEligibleHost = (s) => {
      if (!s || s.isExiled || s.id === origin.id) return false;
      if (s.vassalOf === origin.id || origin.vassalOf === s.id) return false;
      if (originAllies.has(s.id)) return false;
      const rel = relOf(world, origin.id, s.id);
      if (rel.status === 'Alliance') return false;
      return true;
    };

    // 1. Prefer recruiting sponsor of a spy network targeting origin with networkStrength > 40
    if (world.spyNetworks) {
      const sponsorNets = Object.values(world.spyNetworks)
        .filter((net) => net && net.targetStateId === origin.id && (net.networkStrength || 0) > 40 && isEligibleHost(world.states[net.sponsorStateId]))
        .sort((a, b) => (b.networkStrength || 0) - (a.networkStrength || 0));
      if (sponsorNets.length > 0) {
        return world.states[sponsorNets[0].sponsorStateId];
      }
    }

    const pickRng = rngInstance || deriveDomainRng(world.seed, world.tick, 'defect_host_' + origin.id + '_' + (typeof npcOrOriginId === 'object' && npcOrOriginId?.id ? npcOrOriginId.id : ''));
    const weightedPickTop = (list) => {
      if (!list || list.length === 0) return null;
      const pool = list.slice(0, Math.min(6, list.length));
      const weights = pool.map((s, idx) => Math.max(1, (pool.length - idx) * 2 + Math.round((s.informationOps?.diplomaticReputation ?? 60) / 25)));
      const total = weights.reduce((a, b) => a + b, 0);
      let roll = pickRng.next() * total;
      for (let i = 0; i < pool.length; i++) {
        roll -= weights[i];
        if (roll <= 0) return pool[i];
      }
      return pool[0];
    };

    // 2. Else a rival of the origin with relation score < 40 (PR-302: seeded weighted pick to prevent single-state monopoly)
    const rivalsUnder40 = Object.keys(world.states).sort()
      .map((id) => world.states[id])
      .filter((s) => isEligibleHost(s) && (relOf(world, origin.id, s.id).score ?? 50) < 40)
      .sort((a, b) => ((b.informationOps?.diplomaticReputation ?? 65) - (a.informationOps?.diplomaticReputation ?? 65)) || a.id.localeCompare(b.id));
    if (rivalsUnder40.length > 0) return weightedPickTop(rivalsUnder40);

    // 3. Fallback: any eligible non-ally state weighted across lowest-relation candidates
    const fallback = Object.keys(world.states).sort()
      .map((id) => world.states[id])
      .filter((s) => isEligibleHost(s))
      .sort((a, b) => ((relOf(world, origin.id, a.id).score ?? 50) - (relOf(world, origin.id, b.id).score ?? 50)) || a.id.localeCompare(b.id));
    return weightedPickTop(fallback);
  }

  function getDefectorSecretAssetLabelV240(oldPost, npc) {
    if (['SUPREME_COMMANDER', 'ARMY_CHIEF', 'NAVY_CHIEF', 'AIR_FORCE_CHIEF', 'DEFENSE_MINISTER', 'THEATER_COMMANDER'].includes(oldPost) || (npc && npc.track === 'military')) {
      return 'แฟ้มแผนยุทธการรบและพิกัดคลังแสงแนวหน้า';
    }
    if (oldPost === 'INTELLIGENCE_CHIEF') {
      return 'บัญชีรายชื่อสายลับสองหน้าและรหัสข่ายสื่อสารลับ';
    }
    if (['CHIEF_SCIENTIST', 'CTO_EXECUTIVE', 'PROFESSOR_ACADEMIC'].includes(oldPost)) {
      return 'พิมพ์เขียวเตาปฏิกรณ์และต้นแบบเทคโนโลยีชั้นสูง';
    }
    if (['DIPLOMAT', 'FOREIGN_MINISTER'].includes(oldPost)) {
      return 'บันทึกข้อตกลงลับทางการทูตและโทรเลขสถานทูต';
    }
    if (oldPost === 'CEO_DIRECTOR' || oldPost === 'FINANCE_MINISTER') {
      return 'สมุดบัญชีลับกองทุนรัฐและเครือข่ายการเงินข้ามชาติ';
    }
    return 'แฟ้มเอกสารลับระดับความมั่นคงแห่งชาติ';
  }

  function startDefectionV240(world, npcId, hostId = null, motive = null, rngInstance = null) {
    if (!world || !world.states || !world.npcs) return { ok: false, reason: 'ไม่พบข้อมูลโลก' };
    ensureDefectionsAndPlotsV240(world);
    const npc = typeof npcId === 'object' ? npcId : world.npcs[npcId];
    if (!npc || !npc.alive) return { ok: false, reason: 'ไม่พบตัวละครหรือตัวละครเสียชีวิตแล้ว' };

    const origin = world.states[npc.stateId];
    if (!origin) return { ok: false, reason: 'ไม่พบรัฐต้นสังกัดของตัวละคร' };

    const rng = rngInstance || new SeededRNG((world.seed || 2026) + (world.tick || 1) * 6133 + (world.defectionV240.nextId || 1) * 79);

    let host = null;
    if (hostId) {
      host = typeof hostId === 'object' ? hostId : world.states[hostId];
      if (!host) return { ok: false, reason: 'ไม่พบรัฐปลายทาง' };
      if (host.id === origin.id) return { ok: false, reason: 'ไม่สามารถแปรพักตร์ไปยังรัฐเดิมของตนเองได้' };
      if (host.vassalOf === origin.id || origin.vassalOf === host.id) {
        return { ok: false, reason: 'ไม่สามารถแปรพักตร์ไปยังรัฐบริวารได้' };
      }
      if (relOf(world, origin.id, host.id).status === 'Alliance' || alliesOf(world, origin.id).includes(host.id)) {
        return { ok: false, reason: 'รัฐพันธมิตรจะไม่รับผู้แปรพักตร์จากประเทศพันธมิตรด้วยกัน' };
      }
    } else {
      host = pickDefectionHostV240(world, npc, rng);
    }
    if (!host) return { ok: false, reason: 'ไม่พบรัฐปลายทางที่เหมาะสมสำหรับการลี้ภัยแปรพักตร์' };

    const oldPost = npc.positionId || 'SENIOR_OFFICIAL';
    const oldPostTitle = npc.positionTitle || oldPost;

    let chosenMotive = motive;
    if (!chosenMotive || !DEFECTION_MOTIVES_V240.some((m) => m.id === chosenMotive)) {
      if (npc._persecutedWhistleblowerV240) chosenMotive = 'PERSECUTION_FEAR';
      else if (getWarsOf(world, origin.id).length > 0 && rng.chance(0.35)) chosenMotive = 'WAR_CONSCIENCE';
      else chosenMotive = rng.pick(DEFECTION_MOTIVES_V240).id;
    }
    const motiveObj = DEFECTION_MOTIVES_V240.find((m) => m.id === chosenMotive) || DEFECTION_MOTIVES_V240[0];

    // 1. Vacate old post & trigger succession
    handleNPCSuccession(world, npc, 'dismissed', 'แปรพักตร์');
    unassignNPCFromPosts(world, npc);
    origin.vacancyDirty = true;
    origin.logisticsDirty = true;
    

    // 2. Move NPC to host state & capital
    const hostCities = stateCities(world, host.id);
    const hostCap = hostCities.find((c) => c.isCapital) || hostCities[0] || null;
    npc.stateId = host.id;
    npc.region = host.region;
    npc.currentCityId = hostCap ? hostCap.id : npc.currentCityId;
    npc.assignedNodeId = hostCap ? hostCap.id : npc.assignedNodeId;
    npc.positionId = 'SENIOR_OFFICIAL';
    npc.positionTitle = `ที่ปรึกษาอาวุโสพิเศษ (อดีต ${oldPostTitle} แห่ง ${shortNameTh(origin)})`;
    npc.retired = false;
    npc.alive = true;
    npc.defection = {
      fromStateId: origin.id,
      toStateId: host.id,
      tick: world.tick || 0,
      reason: motiveObj.labelTh,
      motive: chosenMotive
    };
    npc._isDefectorV240 = true;

    // 3. Role-specific effects on host and origin (T7.1 + Addendum Links 5 & 6)
    if (!origin.militaryReadiness) ensureStateDeepProfileV170(world, origin);
    if (!host.militaryReadiness) ensureStateDeepProfileV170(world, host);
    ensureDiplomacyAndIntelV200(world);

    const isMil = ['ARMY_CHIEF', 'NAVY_CHIEF', 'AIR_FORCE_CHIEF', 'SUPREME_COMMANDER', 'DEFENSE_MINISTER', 'THEATER_COMMANDER'].includes(oldPost) || npc.track === 'military';
    const isIntel = oldPost === 'INTELLIGENCE_CHIEF';
    const isSci = ['CHIEF_SCIENTIST', 'CTO_EXECUTIVE', 'PROFESSOR_ACADEMIC'].includes(oldPost);
    const isDip = ['DIPLOMAT', 'FOREIGN_MINISTER'].includes(oldPost);
    const isCeo = oldPost === 'CEO_DIRECTOR';

    if (isMil) {
      host.militaryReadiness.intelligence = clamp(+((host.militaryReadiness.intelligence || 75) + 0.5).toFixed(2), 10, 100);
      origin.militaryReadiness.commandQuality = clamp(+((origin.militaryReadiness.commandQuality || 75) - 3).toFixed(2), 10, 100);
      origin.militaryReadiness.intelligence = clamp(+((origin.militaryReadiness.intelligence || 75) - 4).toFixed(2), 10, 100);
    }
    if (isIntel) {
      host.militaryReadiness.intelligence = clamp(+((host.militaryReadiness.intelligence || 75) + 0.5).toFixed(2), 10, 100);
      // Burn every spyNetworks record with sponsorStateId === origin.id (-15)
      Object.values(world.spyNetworks || {}).forEach((net) => {
        if (net && net.sponsorStateId === origin.id) {
          net.networkStrength = Math.max(0, (net.networkStrength || 0) - 15);
          net.informantsCount = Math.max(0, (net.informantsCount || 1) - 1);
          net.agentRisk = clamp((net.agentRisk || 20) + 15, 0, 100);
        }
      });
      // Addendum Link 5: Mark matching intelligenceOps sponsored by origin as 'compromised'
      (world.intelligenceOps || []).forEach((op) => {
        if (op && op.sponsorStateId === origin.id) {
          op.status = 'compromised';
          op.active = false;
          op.detected = true;
        }
      });
      // Addendum Link 5: Bump networkStrength for host's network against origin by +12 and add an intelligenceOps record
      const hostNet = getOrInitSpyNetwork(world, host.id, origin.id);
      hostNet.networkStrength = clamp((hostNet.networkStrength || 35) + 12, 5, 99);
      hostNet.informantsCount = (hostNet.informantsCount || 2) + 2;
      if (Array.isArray(world.intelligenceOps)) {
        world.intelligenceOps.unshift({
          id: `INTELOP_DEF_${host.id}_${origin.id}_${world.tick || 1}`,
          sponsorStateId: host.id,
          targetStateId: origin.id,
          opType: 'spy_network',
          label: `ขยายเครือข่ายจากข้อมูลผู้แปรพักตร์ ${npc.name}`,
          costB: 0,
          duration: 60,
          remainingDays: 60,
          successChance: 0.92,
          discoveryChance: 0.08,
          informantLoyalty: 88,
          agentRisk: 12,
          active: true,
          status: 'active',
          succeeded: true,
          detected: false,
          date: world.dateString,
          year: world.year,
          consequence: `ได้รายชื่อสายลับและรหัสลับจากอดีตหัวหน้าข่าวกรอง ${npc.name} (+12 Network Strength)`
        });
        if (world.intelligenceOps.length > 45) world.intelligenceOps.length = 45;
      }
    }
    if (isSci) {
      host.researchPoints = Math.round((host.researchPoints || 0) + 8);
      origin.researchPoints = Math.max(0, Math.round((origin.researchPoints || 0) - 8));
      // Addendum Link 6: Transfer 1 level of one tech branch from origin to host if host is behind
      if (!origin.techBranches) ensureStateWorldSystems(world, origin);
      if (!host.techBranches) ensureStateWorldSystems(world, host);
      if (origin.techBranches && host.techBranches) {
        const behindBranches = Object.keys(origin.techBranches).filter(
          (k) => (host.techBranches[k] || 0) < (origin.techBranches[k] || 0)
        );
        if (behindBranches.length > 0) {
          const bKey = behindBranches[0];
          origin.techBranches[bKey] = clamp((origin.techBranches[bKey] || 50) - 1, 10, 99);
          host.techBranches[bKey] = clamp((host.techBranches[bKey] || 50) + 1, 10, 99);
        }
      }
    }
    if (isDip) {
      const r1 = relOf(world, origin.id, host.id);
      const r2 = relOf(world, host.id, origin.id);
      r1.score = r2.score = clamp(rnd1((r1.score || 45) - 5), 0, 100);
    }
    if (isCeo) {
      origin.gdpB = rnd1(Math.max(5, (origin.gdpB || 50) * 0.998));
    }

    // 4. Extradition demand: relation -= 6
    const rAB = relOf(world, origin.id, host.id);
    const rBA = relOf(world, host.id, origin.id);
    rAB.score = rBA.score = clamp(rnd1((rAB.score || 45) - 6), 0, 100);
    if (rAB.score < 28 && rAB.status === 'Peace') {
      setDiplomaticStatus(world, origin.id, host.id, 'Hostile');
    }

    const assetLabel = getDefectorSecretAssetLabelV240(oldPost, npc);
    const defId = `DEF_${world.year || 2026}_${world.defectionV240.nextId++}`;
    const defRecord = {
      id: defId,
      npcId: npc.id,
      npcName: npc.name,
      oldPost,
      oldPostTitle,
      fromStateId: origin.id,
      toStateId: host.id,
      hostCityId: hostCap ? hostCap.id : null,
      motive: chosenMotive,
      motiveLabelTh: motiveObj.labelTh,
      assetLabel,
      tick: world.tick || 0,
      date: world.dateString || `Y${world.year || 2026}`
    };

    world.defectionV240.defectors.unshift(defRecord);
    if (world.defectionV240.defectors.length > 80) {
      const overflow = world.defectionV240.defectors.pop();
      world.defectionV240.archive.unshift(overflow);
      if (world.defectionV240.archive.length > 60) world.defectionV240.archive.length = 60;
    }

    const tplPool = DEFECTION_TEMPLATES_V240[chosenMotive] || DEFECTION_TEMPLATES_V240.IDEOLOGICAL_DISILLUSION;
    const defTxt = formatDisasterTemplateV240(rng.pick(tplPool), {
      npc: npc.name,
      oldPost: oldPostTitle,
      origin: shortNameTh(origin),
      host: shortNameTh(host),
      hostCity: hostCap ? cityNameTh(hostCap) : shortNameTh(host),
      asset: assetLabel
    });

    addChronicle(world, 'DEFECTION', defTxt, origin.id, {
      personId: npc.id,
      targetStateId: host.id,
      secondStateId: host.id,
      cityId: hostCap ? hostCap.id : null,
      defectionId: defId
    });

    const extTpl = rng.pick(DEFECTION_EXTRADITION_TEMPLATES_V240);
    const extTxt = formatDisasterTemplateV240(extTpl, {
      origin: shortNameTh(origin),
      host: shortNameTh(host),
      npc: npc.name,
      oldPost: oldPostTitle,
      relScore: rAB.score.toFixed(1)
    });
    addChronicle(world, 'DEFECTION', extTxt, origin.id, {
      personId: npc.id,
      targetStateId: host.id,
      secondStateId: host.id,
      defectionId: defId
    });

    if (rng.chance(0.55)) {
      const debTpl = rng.pick(DEFECTION_DEBRIEF_TEMPLATES_V240);
      const debTxt = formatDisasterTemplateV240(debTpl, {
        host: shortNameTh(host),
        origin: shortNameTh(origin),
        npc: npc.name,
        oldPost: oldPostTitle,
        asset: assetLabel
      });
      addChronicle(world, 'DEFECTION', debTxt, host.id, {
        personId: npc.id,
        targetStateId: origin.id,
        secondStateId: origin.id,
        defectionId: defId
      });
    }

    recordNPCMemory(npc, world.year, `แปรพักตร์จาก ${shortNameTh(origin)} ไปยัง ${shortNameTh(host)} พร้อม "${assetLabel}" (${motiveObj.labelTh})`);

    // 30% chance to trigger TRAITOR_HUNT assassination plot
    if (rng.chance(0.30) && typeof startAssassinationPlotV240 === 'function') {
      startAssassinationPlotV240(world, {
        sponsorId: origin.id,
        targetId: npc.id,
        kind: 'TRAITOR_HUNT'
      });
    }

    return { ok: true, id: defId, defection: defRecord };
  }

  function runDefectionCycleV240(world, rngInstance = null) {
    if (!world || !world.npcs || !world.states) return;
    ensureDefectionsAndPlotsV240(world);
    const rng = rngInstance || new SeededRNG((world.seed || 2026) + (world.tick || 1) * 6299);

    const eligibleRoles = new Set([
      'ARMY_CHIEF', 'NAVY_CHIEF', 'AIR_FORCE_CHIEF', 'SUPREME_COMMANDER',
      'DEFENSE_MINISTER', 'INTELLIGENCE_CHIEF', 'CHIEF_SCIENTIST',
      'DIPLOMAT', 'FOREIGN_MINISTER', 'CEO_DIRECTOR', 'THEATER_COMMANDER'
    ]);

    const stateList = Object.values(world.states).filter((st) => st && !st.isExiled);
    if (stateList.length === 0) return;
    const roleArr = Array.from(eligibleRoles);
    const candidates = [];
    const stStart = rng.int(0, stateList.length - 1);
    for (let k = 0; k < Math.min(12, stateList.length); k++) {
      const st = stateList[(stStart + k * 5) % stateList.length];
      const pos = st.positions || {};
      const rKey = roleArr[(k + world.tick) % roleArr.length];
      const nid = pos[rKey] || pos.ARMY_CHIEF || pos.INTELLIGENCE_CHIEF || pos.FOREIGN_MINISTER || pos.SUPREME_COMMANDER;
      const n = nid && world.npcs[nid];
      if (n && n.alive && !n.retired && !n.defection) candidates.push(n);
    }
    if (candidates.length === 0) return;
    const sampleCount = candidates.length;
    const startIdx = 0;
    const stride = 1;

    for (let i = 0; i < sampleCount; i++) {
      const npc = candidates[(startIdx + i * stride) % candidates.length];
      if (!npc || npc.defection) continue;
      const risk = defectionRiskV240(world, npc);
      if (risk > 58) {
        const p = 0.06 + (risk - 58) * 0.01;
        if (rng.chance(p)) {
          startDefectionV240(world, npc.id, null, null, rng);
          break; // at most 1 spontaneous defection per cycle to keep chronicle balanced
        }
      }
    }
  }

  // =========================================================================
  // T7.2 — ASSASSINATION PLOTS
  // =========================================================================

  function computeAssassinationSuccessPV240(world, plotOrOpts) {
    if (!plotOrOpts) return 0.15;
    if (typeof plotOrOpts.forceSuccessP === 'number') {
      return clamp(plotOrOpts.forceSuccessP, 0.03, 0.99);
    }
    const planner = (plotOrOpts.plannerId && world && world.npcs && world.npcs[plotOrOpts.plannerId]) || plotOrOpts.planner || null;
    const target = (plotOrOpts.targetId && world && world.npcs && world.npcs[plotOrOpts.targetId]) || plotOrOpts.target || null;
    const targetState = (target && world && world.states && world.states[target.stateId]) || plotOrOpts.targetState || null;
    const sponsorId = plotOrOpts.sponsorStateId || plotOrOpts.sponsorId || (planner && planner.stateId) || null;

    const plannerIntel = planner ? (planner.intelligenceAbility ?? planner.intelligence ?? 70) : (plotOrOpts.plannerAbility ?? 70);
    let networkStrength = plotOrOpts.networkStrength ?? 40;
    if (world && world.spyNetworks && sponsorId && targetState && sponsorId !== targetState.id) {
      const net = world.spyNetworks[`${sponsorId}_${targetState.id}`];
      if (net && typeof net.networkStrength === 'number') networkStrength = net.networkStrength;
    }

    const baseSupp = (targetState && targetState.underground && typeof targetState.underground.intelSuppression === 'number')
      ? targetState.underground.intelSuppression
      : 40;
    const isHead = target && (target.positionId === 'HEAD_OF_STATE' || (targetState && targetState.positions?.HEAD_OF_STATE === target.id));
    let inSafeCity = true;
    if (target && world && world.cities) {
      const c = world.cities[target.currentCityId || target.assignedNodeId || ''];
      if (c) inSafeCity = c.isFrontline === false;
    }
    const targetSecurity = baseSupp + (isHead ? 25 : 0) + (inSafeCity ? 10 : 0);

    const rawP = 0.12 + 0.003 * plannerIntel + 0.002 * networkStrength - 0.004 * targetSecurity;
    return +(clamp(rawP, 0.03, 0.55)).toFixed(4);
  }

  function rollAssassinationAttributionV240(world, plot, rngInstance = null) {
    const rng = rngInstance || new SeededRNG((world && world.seed ? world.seed : 2026) + ((plot && plot.id ? String(plot.id).length : 1) * 919));
    const u = rng.next();
    const target = plot && plot.targetId && world && world.npcs ? world.npcs[plot.targetId] : null;
    const victimState = (target && world && world.states && world.states[target.stateId]) || null;

    if (u < 0.45) {
      return {
        kind: 'TRUE_SPONSOR',
        attributedStateId: (plot && plot.sponsorStateId) || (victimState ? victimState.id : null)
      };
    }
    if (u < 0.65) {
      let rivalId = null;
      if (victimState) {
        const rivals = (victimState.rivalries || []).filter((rid) => rid !== (plot && plot.sponsorStateId) && world.states[rid]);
        if (rivals.length > 0) rivalId = rng.pick(rivals);
        else {
          const otherIds = Object.keys(world.states || {}).sort()
            .filter((sid) => sid !== victimState.id && sid !== (plot && plot.sponsorStateId) && !world.states[sid]?.isExiled)
            .sort((a, b) => ((victimState.relations?.[a]?.score ?? 50) - (victimState.relations?.[b]?.score ?? 50)) || a.localeCompare(b));
          if (otherIds.length > 0) rivalId = rng.pick(otherIds.slice(0, Math.min(5, otherIds.length)));
        }
      }
      if (!rivalId) {
        return { kind: 'UNKNOWN', attributedStateId: null };
      }
      return {
        kind: 'FALSE_FLAG',
        attributedStateId: rivalId
      };
    }
    return {
      kind: 'UNKNOWN',
      attributedStateId: null
    };
  }

  function startAssassinationPlotV240(world, opts = {}) {
    if (!world || !world.states || !world.npcs) return { ok: false, reason: 'ไม่พบข้อมูลโลก' };
    ensureDefectionsAndPlotsV240(world);

    const sponsorId = opts.sponsorId || opts.sponsorStateId || null;
    const targetId = opts.targetId;
    const kind = opts.kind || (sponsorId ? 'FOREIGN_OP' : 'DOMESTIC_COUP_PLOT');
    const chainDepth = Number(opts.chainDepth || 0);

    if (chainDepth > 3) {
      return { ok: false, reason: 'ห่วงโซ่การลอบสังหารตอบโต้เกินขีดจำกัดสูงสุด 3 ขั้นแล้ว' };
    }

    const target = typeof targetId === 'object' ? targetId : world.npcs[targetId];
    if (!target || !target.alive) return { ok: false, reason: 'ไม่พบเป้าหมายหรือเป้าหมายเสียชีวิตแล้ว' };

    const targetState = world.states[target.stateId];
    if (!targetState) return { ok: false, reason: 'ไม่พบรัฐของเป้าหมาย' };

    if (world.assassinationV240.plots.length >= 8) {
      return { ok: false, reason: 'มีแผนลอบสังหารที่กำลังดำเนินอยู่ครบเพดาน 8 แผนทั่วโลกแล้ว' };
    }

    const rng = opts.rng || new SeededRNG((world.seed || 2026) + (world.tick || 1) * 7127 + (world.assassinationV240.nextId || 1) * 53);

    let planner = opts.plannerId ? world.npcs[opts.plannerId] : null;
    if (!planner) {
      if (sponsorId && world.states[sponsorId]) {
        const sp = world.states[sponsorId];
        planner = (sp.positions?.INTELLIGENCE_CHIEF && world.npcs[sp.positions.INTELLIGENCE_CHIEF]) ||
          (sp.positions?.SUPREME_COMMANDER && world.npcs[sp.positions.SUPREME_COMMANDER]) ||
          (sp.positions?.HEAD_OF_STATE && world.npcs[sp.positions.HEAD_OF_STATE]) ||
          Object.values(world.npcs).find((n) => n && n.alive && n.stateId === sponsorId && n.id !== target.id);
      } else {
        planner = Object.values(world.npcs)
          .filter((n) => n && n.alive && !n.retired && n.stateId === targetState.id && n.id !== target.id)
          .sort((a, b) => (b.coupReadiness || 20) - (a.coupReadiness || 20))[0] || null;
      }
    }

    const pId = `PLOT_${world.year || 2026}_${world.assassinationV240.nextId++}`;
    const planningDuration = opts.planningDays || rng.int(10, 40);
    const plotObj = {
      id: pId,
      kind,
      sponsorStateId: sponsorId || (kind === 'DOMESTIC_COUP_PLOT' ? targetState.id : null),
      plannerId: planner ? planner.id : null,
      targetId: target.id,
      targetStateId: targetState.id,
      stage: 'PLANNING',
      stageDay: 0,
      planningDuration,
      quality: 50,
      chainDepth,
      outcome: null,
      attributedTo: null,
      attributionKind: null,
      log: [
        {
          tick: world.tick || 0,
          text: `🗡️ เริ่มวางแผนปฏิบัติการลับ (${kind}) เป้าหมาย: ${target.name} แห่ง ${shortNameTh(targetState)}`
        }
      ]
    };

    if (planner) {
      recordNPCMemory(planner, world.year, `เริ่มวางแผนปฏิบัติการลอบสังหาร (${kind}) ต่อเป้าหมาย ${target.name}`);
    }

    world.assassinationV240.plots.unshift(plotObj);
    return { ok: true, id: pId, plot: plotObj };
  }

  function resolveAssassinationV240(world, plotOrId, opts = {}) {
    if (!world || !world.states || !world.npcs) return { ok: false, reason: 'ไม่พบข้อมูลโลก' };
    ensureDefectionsAndPlotsV240(world);
    const plot = typeof plotOrId === 'string'
      ? (world.assassinationV240.plots.find((p) => p.id === plotOrId) || world.assassinationV240.archive.find((p) => p.id === plotOrId))
      : plotOrId;
    if (!plot) return { ok: false, reason: 'ไม่พบแผนลอบสังหาร' };

    const rng = opts.rng || new SeededRNG((world.seed || 2026) + (world.tick || 1) * 7331 + String(plot.id).length * 41);
    const target = world.npcs[plot.targetId];
    const planner = plot.plannerId ? world.npcs[plot.plannerId] : null;
    const victimState = (target && world.states[target.stateId]) || world.states[plot.targetStateId];
    const sponsorState = plot.sponsorStateId ? world.states[plot.sponsorStateId] : null;

    if (!target || !target.alive || !victimState) {
      plot.stage = 'RESOLVED';
      plot.outcome = 'ABORTED';
      return { ok: true, outcome: 'ABORTED', plot };
    }

    // Check if planner died/retired/defected unless forceOutcome is passed
    if (!opts.forceOutcome && planner && (!planner.alive || planner.retired || (planner.defection && planner.stateId !== plot.sponsorStateId))) {
      plot.stage = 'RESOLVED';
      plot.outcome = 'ABORTED';
      plot._leakAtTick = (world.tick || 0) + 30;
      return { ok: true, outcome: 'ABORTED', plot };
    }

    const successP = opts.forceSuccessP !== undefined
      ? clamp(Number(opts.forceSuccessP), 0, 1)
      : computeAssassinationSuccessPV240(world, plot);

    let outcome = opts.forceOutcome || null;
    if (!outcome) {
      if (rng.chance(successP)) {
        outcome = 'SUCCESS';
      } else {
        outcome = rng.chance(0.45) ? 'FAILED_CAUGHT' : 'FAILED_ESCAPED';
      }
    }

    plot.stage = 'RESOLVED';
    plot.outcome = outcome;

    const attr = rollAssassinationAttributionV240(world, plot, rng);
    plot.attributionKind = attr.kind;
    plot.attributedTo = attr.attributedStateId;

    const oldRole = target.positionId || 'SENIOR_OFFICIAL';
    const oldRoleTitle = target.positionTitle || oldRole;
    const wasHead = oldRole === 'HEAD_OF_STATE' || victimState.positions?.HEAD_OF_STATE === target.id;
    const wasGeneral = ['SUPREME_COMMANDER', 'ARMY_CHIEF', 'NAVY_CHIEF', 'AIR_FORCE_CHIEF', 'DEFENSE_MINISTER', 'THEATER_COMMANDER', 'BASE_COMMANDER'].includes(oldRole) || target.track === 'military';
    const wasSci = ['CHIEF_SCIENTIST', 'CTO_EXECUTIVE', 'PROFESSOR_ACADEMIC'].includes(oldRole);
    const wasDefector = !!target.defection || plot.kind === 'TRAITOR_HUNT';

    if (outcome === 'SUCCESS') {
      // Addendum Link 3: Vacate through unassignNPCFromPosts, handleNPCDeath, handleNPCSuccession, mark logisticsDirty & vacancyDirty, update fieldArmies led by killed commander
      const affectedArmies = Object.values(world.fieldArmies || {}).filter(
        (fa) => fa && (fa.commanderId === target.id || (wasGeneral && fa.stateId === victimState.id && !fa.commanderId))
      );

      handleNPCSuccession(world, target, 'death', 'ถูกลอบสังหาร');
      handleNPCDeath(world, target, 'ถูกลอบสังหาร');
      unassignNPCFromPosts(world, target);
      victimState.logisticsDirty = true;
      victimState.vacancyDirty = true;
      

      const successorId = wasHead ? victimState.positions?.HEAD_OF_STATE : victimState.positions?.[oldRole];
      const successor = successorId ? world.npcs[successorId] : null;

      recordNPCMemory(target, world.year, `ถูกลอบสังหารเสียชีวิตขณะดำรงตำแหน่ง ${oldRoleTitle}`);
      if (planner) recordNPCMemory(planner, world.year, `ปฏิบัติการลอบสังหาร ${target.name} สำเร็จลุล่วง`);
      if (successor) recordNPCMemory(successor, world.year, `ขึ้นดำรงตำแหน่งสืบต่อจาก ${target.name} ที่ถูกลอบสังหาร`);

      const bucketKey = wasDefector ? 'DEFECTOR' : wasHead ? 'HEAD' : wasGeneral ? 'GENERAL' : wasSci ? 'SCIENTIST' : 'HEAD';
      const sucPool = ASSASSINATION_SUCCESS_TEMPLATES_V240[bucketKey] || ASSASSINATION_SUCCESS_TEMPLATES_V240.HEAD;
      const sucTxt = formatDisasterTemplateV240(rng.pick(sucPool), {
        target: target.name,
        role: oldRoleTitle,
        state: shortNameTh(victimState)
      });
      plot.log.unshift({ tick: world.tick, text: sucTxt });
      addChronicle(world, 'ASSASSINATION', sucTxt, victimState.id, {
        personId: target.id,
        targetStateId: plot.attributedTo || victimState.id,
        plotId: plot.id
      });

      if (wasHead) {
        if (['Democracy', 'Constitutional_Monarchy'].includes(victimState.regimeCategory)) {
          victimState.approval = clamp(rnd1((victimState.approval || 65) + 8), 5, 99);
          victimState.stability = clamp(rnd1((victimState.stability || 70) - 6), 3, 99);
          const funTxt = `🕯️🏛️ [รัฐพิธีศพประมุขแห่งรัฐท่ามกลางคลื่นมหาชน] ประชาชนใน ${shortNameTh(victimState)} ร่วมไว้อาลัยแก่ ${target.name} อย่างมืดฟ้ามัวดิน ดันคะแนนความเห็นใจต่อรัฐบาลเพิ่มขึ้น (+8% Approval) ขณะที่ผู้สืบทอด ${successor ? successor.name : ''} ให้คำมั่นจะนำตัวผู้บงการมาลงโทษ`;
          addChronicle(world, 'ASSASSINATION', funTxt, victimState.id, { personId: target.id, plotId: plot.id });
        } else {
          victimState.stability = clamp(rnd1((victimState.stability || 70) - 15), 3, 99);
          Object.values(world.npcs || {}).forEach((n) => {
            if (n && n.alive && !n.retired && n.stateId === victimState.id && (n.tier >= 2 || n.stage >= 5)) {
              n.coupReadiness = clamp((n.coupReadiness || 20) + 6, 0, 100);
              n.grievance = clamp((n.grievance || 20) + 4, 0, 100);
            }
          });
          if (rng.chance(0.30)) {
            const topGen = [victimState.positions?.SUPREME_COMMANDER, victimState.positions?.ARMY_CHIEF, victimState.positions?.DEFENSE_MINISTER]
              .map((id) => id && world.npcs[id])
              .find((n) => n && n.alive && !n.retired);
            if (topGen) {
              triggerMilitaryCoup(world, topGen);
            }
          }
        }
      }

      if (wasGeneral) {
        if (!victimState.militaryReadiness) ensureStateDeepProfileV170(world, victimState);
        victimState.militaryReadiness.morale = clamp((victimState.militaryReadiness.morale || 75) - 6, 10, 100);
        getWarsOf(world, victimState.id).forEach((w) => {
          (w.fronts || []).forEach((f) => {
            if (w.attackerId === victimState.id && f.attackerMorale !== undefined) f.attackerMorale = Math.max(10, f.attackerMorale - 15);
            if (w.defenderId === victimState.id && f.defenderMorale !== undefined) f.defenderMorale = Math.max(10, f.defenderMorale - 15);
          });
        });
        // Addendum Link 3 & Test (d): Field armies led by killed commander lose morale/readiness by 8 and get a new commander
        affectedArmies.forEach((fa) => {
          fa.morale = clamp((fa.morale ?? 80) - 8, 10, 100);
          fa.readiness = clamp((fa.readiness ?? 80) - 8, 10, 100);
          const newCmd = selectBestCandidateForRole(world, victimState.id, 'ARMY_CHIEF', null, rng);
          fa.commanderId = newCmd && newCmd.id !== target.id ? newCmd.id : null;
        });
      }

      // Attribution chronicle & diplomatic/retaliation fallout
      const accusedState = plot.attributedTo ? world.states[plot.attributedTo] : null;
      const attrPool = ASSASSINATION_ATTRIBUTION_TEMPLATES_V240[attr.kind] || ASSASSINATION_ATTRIBUTION_TEMPLATES_V240.UNKNOWN;
      const attrTxt = formatDisasterTemplateV240(rng.pick(attrPool), {
        state: shortNameTh(victimState),
        target: target.name,
        accused: accusedState ? shortNameTh(accusedState) : 'กลุ่มปฏิบัติการนิรนาม'
      });
      plot.log.unshift({ tick: world.tick, text: attrTxt });
      addChronicle(world, 'ASSASSINATION', attrTxt, victimState.id, {
        personId: target.id,
        targetStateId: accusedState ? accusedState.id : victimState.id,
        secondStateId: accusedState ? accusedState.id : null,
        plotId: plot.id
      });

      if (accusedState && accusedState.id !== victimState.id) {
        const rAB = relOf(world, victimState.id, accusedState.id);
        const rBA = relOf(world, accusedState.id, victimState.id);
        rAB.score = rBA.score = clamp(rnd1((rAB.score || 50) - 25), 0, 100);
        if (rAB.status === 'Peace' && rAB.score < 30) {
          setDiplomaticStatus(world, victimState.id, accusedState.id, 'Hostile');
        }
        if (attr.kind === 'TRUE_SPONSOR' && sponsorState && sponsorState.trustV230 !== undefined) {
          sponsorState.trustV230 = clamp(rnd1((sponsorState.trustV230 || 70) - 15), 0, 100);
        }

        const newHead = (victimState.positions?.HEAD_OF_STATE && world.npcs[victimState.positions.HEAD_OF_STATE]) || successor;
        const headAggr = newHead ? (newHead.personality?.aggression ?? 55) : 55;
        let retKindLabel = 'มาตรการคว่ำบาตรระดับ 3';
        const activeWarsCnt = (world.wars || []).filter((w) => w.status === 'War').length;
        if (headAggr > 60 && activeWarsCnt < 6 && rng.chance(0.18)) {
          setDiplomaticStatus(world, victimState.id, accusedState.id, 'War');
          retKindLabel = 'การประกาศสงครามตอบโต้เต็มรูปแบบ';
        } else if (typeof imposeTradeMeasureV230 === 'function') {
          imposeTradeMeasureV230(world, victimState.id, accusedState.id, 3, 'RIVALRY');
        }

        // Retaliation chain (REVENGE plot; max chain length 3)
        if (wasHead && (plot.chainDepth || 0) < 3 && rng.chance(0.20)) {
          const enemyLeaderId = accusedState.positions?.HEAD_OF_STATE || accusedState.positions?.PRIME_MINISTER;
          if (enemyLeaderId && world.npcs[enemyLeaderId]) {
            startAssassinationPlotV240(world, {
              sponsorId: victimState.id,
              targetId: enemyLeaderId,
              kind: 'REVENGE',
              chainDepth: (plot.chainDepth || 0) + 1,
              rng
            });
            retKindLabel = `แผนลอบสังหารเอาคืน (REVENGE ขั้นที่ ${(plot.chainDepth || 0) + 1})`;
          }
        }

        const retTpl = rng.pick(ASSASSINATION_RETALIATION_TEMPLATES_V240);
        const retTxt = formatDisasterTemplateV240(retTpl, {
          victim: shortNameTh(victimState),
          accused: shortNameTh(accusedState),
          target: target.name,
          retaliationKind: retKindLabel,
          depth: Math.min(3, (plot.chainDepth || 0) + 1)
        });
        addChronicle(world, 'ASSASSINATION', retTxt, victimState.id, {
          personId: target.id,
          targetStateId: accusedState.id,
          secondStateId: accusedState.id,
          plotId: plot.id
        });
      }
    } else if (outcome === 'FAILED_CAUGHT') {
      recordNPCMemory(target, world.year, `รอดชีวิตจากแผนลอบสังหาร (${plot.kind}) และจับกุมผู้ก่อเหตุได้สำเร็จ`);
      if (planner) recordNPCMemory(planner, world.year, `แผนลอบสังหาร ${target.name} ล้มเหลวและถูกเปิดโปง`);
      // Wave 3: Survivor trauma, paranoia spike, security deficit & permanent betrayal/grudge memory
      if (target && target.alive && target.mind) {
        if (target.mind.affect) {
          target.mind.affect.paranoia = clamp((target.mind.affect.paranoia || 15) + 28, 0, 100);
          target.mind.affect.stress = clamp((target.mind.affect.stress || 25) + 25, 0, 100);
        }
        if (target.mind.drives && target.mind.drives.security) {
          target.mind.drives.security.deficit = clamp((target.mind.drives.security.deficit || 30) + 35, 0, 100);
        }
        if (typeof observeOutcomeV310 === 'function') {
          const culpritActors = [planner ? planner.id : null, (sponsorState && sponsorState.id !== victimState.id) ? sponsorState.id : null].filter(Boolean);
          observeOutcomeV310(world, target, {
            actionId: 'security.survive_assassination',
            success: false,
            humiliation: false,
            memoryType: 'betrayal',
            importance: 92,
            actors: culpritActors,
            valueTags: ['order', 'autonomy', 'justice'],
            relationDelta: culpritActors.length > 0 ? { warmth: -55, trust: -65, grudge: 75 } : undefined,
            text: `รอดชีวิตจากแผนลอบสังหาร (${plot.kind}) และจำฝังใจต่อผู้บงการ`
          });
        }
      }

      const survTpl = rng.pick(ASSASSINATION_SURVIVED_TEMPLATES_V240);
      const survTxt = formatDisasterTemplateV240(survTpl, {
        state: shortNameTh(victimState),
        target: target.name,
        role: oldRoleTitle
      });
      plot.log.unshift({ tick: world.tick, text: survTxt });
      addChronicle(world, 'ASSASSINATION', survTxt, victimState.id, {
        personId: target.id,
        plotId: plot.id
      });

      victimState.approval = clamp(rnd1((victimState.approval || 65) + 4), 5, 99);

      if (plot.kind === 'DOMESTIC_COUP_PLOT') {
        // Purge: up to 4 NPCs linked by relationships or same faction are handleNPCSuccession(..., 'arrested', ...)
        const plotterFaction = planner ? planner.faction : null;
        const linkedIds = new Set();
        if (planner && Array.isArray(planner.relationships)) {
          planner.relationships.forEach((rel) => {
            const tid = rel && (rel.targetId || rel.targetNpcId);
            if (tid) linkedIds.add(tid);
          });
        }
        const purgePool = Object.values(world.npcs || {}).filter(
          (n) => n && n.alive && !n.retired && n.stateId === victimState.id && n.id !== target.id &&
            (n.id === (planner && planner.id) || linkedIds.has(n.id) || (plotterFaction && n.faction === plotterFaction))
        );
        const toPurge = [];
        if (planner && planner.alive) toPurge.push(planner);
        purgePool.forEach((n) => { if (toPurge.length < 4 && !toPurge.includes(n)) toPurge.push(n); });

        toPurge.forEach((pNpc) => {
          handleNPCSuccession(world, pNpc, 'arrested', 'ถูกกวาดล้างฐานร่วมแผนลอบสังหารและกบฏ');
          unassignNPCFromPosts(world, pNpc);
          pNpc.imprisonedUntilTick = (world.tick || 0) + 540;
          pNpc.retired = true;
          recordNPCMemory(pNpc, world.year, `ถูกจับกุมในปฏิบัติการกวาดล้างหลังแผนลอบสังหาร ${target.name} ล้มเหลว`);
        });
        

        if (!victimState.underground) victimState.underground = { active: true, dissidentNetwork: 20, militaryPlotLevel: 25, intelSuppression: 65 };
        victimState.underground.militaryPlotLevel = clamp(rnd1((victimState.underground.militaryPlotLevel || 25) - 25), 0, 100);

        const purgeTpl = rng.pick(ASSASSINATION_PURGE_TEMPLATES_V240);
        const purgeTxt = formatDisasterTemplateV240(purgeTpl, {
          target: target.name,
          state: shortNameTh(victimState),
          count: Math.max(1, toPurge.length)
        });
        plot.log.unshift({ tick: world.tick, text: purgeTxt });
        addChronicle(world, 'ASSASSINATION', purgeTxt, victimState.id, {
          personId: target.id,
          plotId: plot.id
        });
      } else if (sponsorState && sponsorState.id !== victimState.id) {
        const rAB = relOf(world, victimState.id, sponsorState.id);
        const rBA = relOf(world, sponsorState.id, victimState.id);
        rAB.score = rBA.score = clamp(rnd1((rAB.score || 45) - 20), 0, 100);
        if (rAB.status === 'Peace' && rAB.score < 30) {
          setDiplomaticStatus(world, victimState.id, sponsorState.id, 'Hostile');
        }
        if (sponsorState.trustV230 !== undefined) {
          sponsorState.trustV230 = clamp(rnd1((sponsorState.trustV230 || 70) - 10), 0, 100);
        }
        if (typeof imposeTradeMeasureV230 === 'function') {
          imposeTradeMeasureV230(world, victimState.id, sponsorState.id, 2, 'ESPIONAGE_RETALIATION');
        }
      }
    } else {
      // FAILED_ESCAPED or ABORTED: stealth, only target learns now, 40% chance after 30 days a story reveals it
      recordNPCMemory(target, world.year, `ได้รับรายงานลับสุดยอดว่ามีความพยายามลอบสังหารตนเอง (${plot.kind}) แต่คนร้ายหลบหนีไปได้`);
      if (planner) recordNPCMemory(planner, world.year, `ต้องถอนตัวจากแผนลอบสังหาร ${target.name} อย่างเงียบเชียบ`);
      if (target && target.alive && target.mind) {
        if (target.mind.affect) {
          target.mind.affect.paranoia = clamp((target.mind.affect.paranoia || 15) + 22, 0, 100);
          target.mind.affect.stress = clamp((target.mind.affect.stress || 25) + 18, 0, 100);
        }
        if (typeof observeOutcomeV310 === 'function') {
          observeOutcomeV310(world, target, {
            actionId: 'security.survive_assassination',
            success: false,
            memoryType: 'betrayal',
            importance: 84,
            actors: [],
            valueTags: ['order', 'autonomy'],
            text: `รู้ข่าวลับว่ามีมือมืดวางแผนลอบสังหารตนเอง (${plot.kind}) แต่คนร้ายหลบหนีไปได้`
          });
        }
      }
      plot._leakAtTick = (world.tick || 0) + 30;
    }

    // Move from active plots to archive if currently in active
    const idx = world.assassinationV240.plots.indexOf(plot);
    if (idx >= 0) {
      world.assassinationV240.plots.splice(idx, 1);
    }
    if (!world.assassinationV240.archive.includes(plot)) {
      world.assassinationV240.archive.unshift(plot);
      if (world.assassinationV240.archive.length > 60) world.assassinationV240.archive.length = 60;
    }

    return { ok: true, outcome, attribution: attr, plot };
  }

  function runAssassinationCycleV240(world, rngInstance = null) {
    if (!world || !world.states || !world.npcs) return;
    ensureDefectionsAndPlotsV240(world);
    const rng = rngInstance || new SeededRNG((world.seed || 2026) + (world.tick || 1) * 7541);

    // 1. Check delayed 30-day leak stories on archived FAILED_ESCAPED / ABORTED plots
    world.assassinationV240.archive.forEach((p) => {
      if (p && p._leakAtTick && world.tick >= p._leakAtTick && !p._leakHandled) {
        p._leakHandled = true;
        if (rng.chance(0.40)) {
          const tNpc = world.npcs[p.targetId];
          const vSt = world.states[p.targetStateId];
          if (tNpc && vSt) {
            const leakTpl = rng.pick(ASSASSINATION_PLOT_LEAKED_TEMPLATES_V240);
            const leakTxt = formatDisasterTemplateV240(leakTpl, {
              target: tNpc.name,
              state: shortNameTh(vSt),
              kind: p.kind
            });
            addChronicle(world, 'ASSASSINATION', leakTxt, vSt.id, {
              personId: tNpc.id,
              plotId: p.id
            });
          }
        }
      }
    });

    // 2. Advance active plots (cycle runs every 13 ticks -> advance stageDay by 13)
    const active = world.assassinationV240.plots;
    for (let i = active.length - 1; i >= 0; i--) {
      const p = active[i];
      p.stageDay = (p.stageDay || 0) + 13;
      const planner = p.plannerId ? world.npcs[p.plannerId] : null;
      const sponsor = p.sponsorStateId ? world.states[p.sponsorStateId] : null;
      const pAbil = planner ? (planner.intelligenceAbility ?? planner.intelligence ?? 70) : 70;
      const cyber = sponsor?.nuclear?.cyberPower ?? 65;
      p.quality = clamp(Math.round((p.quality || 50) + (pAbil * 0.05 + cyber * 0.04)), 20, 99);

      if (p.stage === 'PLANNING' && p.stageDay >= (p.planningDuration || 20)) {
        p.stage = 'EXECUTION';
        p.stageDay = 0;
      } else if (p.stage === 'EXECUTION') {
        resolveAssassinationV240(world, p, { rng });
      }
    }

    // 3. Spontaneous AI plot spawning (when active.length < 8) (PR-302: shuffled)
    if (world.assassinationV240.plots.length >= 8) return;
    const allLive = getShuffledIds(world.states, world.seed, world.tick || 1, 'assassination_cycle')
      .map((id) => world.states[id])
      .filter((s) => s && !s.isExiled);

    // (a) FOREIGN_OP: pairs at war or Hostile (score < 20) where sponsor's spyNetworks or cyberPower is high
    for (let i = 0; i < allLive.length && world.assassinationV240.plots.length < 8; i++) {
      const sp = allLive[i];
      // PR-301: Symmetric assassination cycle
      const cyber = sp.nuclear?.cyberPower ?? 60;
      if (cyber < 65 && (sp.militaryReadiness?.intelligence || 70) < 75) continue;

      const enemies = allLive.filter((o) => {
        if (o.id === sp.id) return false;
        const r = relOf(world, sp.id, o.id);
        return r.status === 'War' || (r.status === 'Hostile' && (r.score || 30) < 20);
      });
      if (enemies.length > 0 && rng.chance(0.015)) {
        const enemy = rng.pick(enemies);
        const targetRoles = ['HEAD_OF_STATE', 'SUPREME_COMMANDER', 'CHIEF_SCIENTIST'];
        const tIds = targetRoles.map((r) => enemy.positions?.[r]).filter((id) => id && world.npcs[id] && world.npcs[id].alive);
        if (tIds.length > 0) {
          startAssassinationPlotV240(world, {
            sponsorId: sp.id,
            targetId: rng.pick(tIds),
            kind: 'FOREIGN_OP',
            rng
          });
          break;
        }
      }
    }

    // (b) DOMESTIC_COUP_PLOT: state with underground.militaryPlotLevel >= 35 or NPC with coupReadiness >= 60
    if (world.assassinationV240.plots.length < 8) {
      for (let i = 0; i < allLive.length; i++) {
        const st = allLive[i];
        // PR-301: Symmetric cycle
        const headId = st.positions?.HEAD_OF_STATE;
        if (!headId || !world.npcs[headId] || !world.npcs[headId].alive) continue;

        const plotLvl = st.underground?.militaryPlotLevel || 0;
        const pos = st.positions || {};
        const candIds = [pos.SUPREME_COMMANDER, pos.ARMY_CHIEF, pos.DEFENSE_MINISTER, pos.INTELLIGENCE_CHIEF, pos.OPPOSITION_LEADER];
        let plotter = null;
        for (let cIdx = 0; cIdx < candIds.length; cIdx++) {
          const cn = candIds[cIdx] && world.npcs[candIds[cIdx]];
          if (cn && cn.alive && !cn.retired && cn.id !== headId && ((cn.coupReadiness || 0) >= 60 || plotLvl >= 35)) {
            plotter = cn;
            break;
          }
        }
        if (plotter && rng.chance(0.01)) {
          startAssassinationPlotV240(world, {
            sponsorId: st.id,
            plannerId: plotter.id,
            targetId: headId,
            kind: 'DOMESTIC_COUP_PLOT',
            rng
          });
          break;
        }
      }
    }
  }

  // =========================================================================
  // MASTER V2.4.0 ENSURE & CROSS-SYSTEM INTEGRATION WRAPPERS
  // =========================================================================

  function ensureWorldSystemsV240(world) {
    if (!world || !world.states) return world;
    ensureDisastersV240(world);
    ensureScandalsV240(world);
    ensureDefectionsAndPlotsV240(world);
    // Ensure fieldArmies have commanderId, morale, readiness (Addendum Link 3)
    Object.values(world.fieldArmies || {}).forEach((fa) => {
      if (!fa) return;
      const st = world.states[fa.stateId];
      if (fa.commanderId === undefined) {
        fa.commanderId = (st && (st.positions?.ARMY_CHIEF || st.positions?.SUPREME_COMMANDER)) || null;
      }
      if (fa.morale === undefined) fa.morale = st?.militaryReadiness?.morale ?? 80;
      if (fa.readiness === undefined) fa.readiness = st?.militaryReadiness?.personnelReadiness ?? 80;
    });
    world._v240 = true;
    return world;
  }

  // Addendum Link 1 & T6.2: Wrap setCentralBankPolicyV210 to support 'issue_bonds', 'qe_stimulus', 'accumulate_gold', and record lastRateChangeTick
  const _origSetCentralBankPolicyV240 = setCentralBankPolicyV210;
  setCentralBankPolicyV210 = function (world, stateId, actionType = 'hike_rate', value = null) {
    ensureGlobalFinanceAndCurrencyV210(world);
    const st = world && world.states ? world.states[stateId] : null;
    if (st && st.centralBank && (actionType === 'hike_rate' || actionType === 'cut_rate')) {
      st.centralBank.lastRateChangeTick = world.tick || 0;
    }
    if (actionType === 'issue_bonds') {
      return _origSetCentralBankPolicyV240(world, stateId, 'issue_sovereign_bonds', value);
    }
    if (actionType === 'accumulate_gold') {
      return _origSetCentralBankPolicyV240(world, stateId, 'shift_reserves_to_gold_brics', value);
    }
    if (actionType === 'qe_stimulus' && st && st.centralBank && st.sovereignDebt) {
      if (st.isExiled) return { ok: false, reason: 'รัฐบาลพลัดถิ่นไม่สามารถดำเนินนโยบายการเงินได้' };
      const cb = st.centralBank;
      const debt = st.sovereignDebt;
      const qeB = value || Math.max(15, Math.round(st.gdpB * 0.03));
      st.treasuryB = rnd1(Math.max(0, finiteNum(st.treasuryB, 0) + qeB));
      debt.totalDebtB = rnd1(finiteNum(debt.totalDebtB, 0) + qeB);
      debt.debtToGdpPct = +((debt.totalDebtB / Math.max(5, st.gdpB)) * 100).toFixed(1);
      debt.bondYieldPct = +(clamp(finiteNum(debt.bondYieldPct, 3.5) + 0.20, 1.0, 48.0)).toFixed(2);
      debt.annualDebtServiceB = rnd1(debt.totalDebtB * (clamp(debt.bondYieldPct, 1, 28) / 100) * 0.45);
      cb.exchangeRateIndex = +(clamp(finiteNum(cb.exchangeRateIndex, 100) * 0.97, 15, 220)).toFixed(1);
      syncExchangeRateVsUSD(cb);
      cb.inflationPct = +(clamp((cb.inflationPct || 2.5) + 0.65, 0.2, 120.0)).toFixed(1);
      cb.monetaryStance = 'QE_STIMULUS';
      recomputeCreditRatingV210(st);
      const msg = `🏦💸 [มาตรการผ่อนคลายเชิงปริมาณ (QE Stimulus)] ${cb.bankName} อัดฉีดสภาพคล่องฉุกเฉิน $${qeB}B เข้าสู่งบคงคลังและตลาดพันธบัตรของ ${shortNameTh(st)} เพื่อรับมือวิกฤต (หนี้สาธารณะ ${debt.debtToGdpPct}% ของ GDP, เงินเฟ้อ ${cb.inflationPct}%)`;
      if (world.globalFinancialSystem && Array.isArray(world.globalFinancialSystem.financialTransactionsLog)) {
        world.globalFinancialSystem.financialTransactionsLog.unshift({ tick: world.tick, date: world.dateString, actorId: stateId, targetId: stateId, type: 'qe_stimulus', summary: msg });
        if (world.globalFinancialSystem.financialTransactionsLog.length > 60) world.globalFinancialSystem.financialTransactionsLog.length = 60;
      }
      addChronicle(world, 'CENTRAL_BANK', msg, stateId);
      return { ok: true, actionType: 'qe_stimulus', centralBank: cb, sovereignDebt: debt, narrative: msg };
    }
    return _origSetCentralBankPolicyV240(world, stateId, actionType, value);
  };

  // Addendum Link 3: Wrap ensureFieldArmiesForWars so new field armies always get commanderId, morale, readiness
  const _origEnsureFieldArmiesV240 = ensureFieldArmiesForWars;
  ensureFieldArmiesForWars = function (world) {
    const res = _origEnsureFieldArmiesV240(world);
    Object.values(world.fieldArmies || {}).forEach((fa) => {
      if (!fa) return;
      const st = world.states[fa.stateId];
      if (!fa.commanderId && st) {
        fa.commanderId = st.positions?.ARMY_CHIEF || st.positions?.SUPREME_COMMANDER || null;
      }
      if (fa.morale === undefined) fa.morale = st?.militaryReadiness?.morale ?? 80;
      if (fa.readiness === undefined) fa.readiness = st?.militaryReadiness?.personnelReadiness ?? 80;
    });
    return res;
  };

  // Addendum Link 3: Wrap runMilitaryReadinessAndBaseLogisticsCycle so active disaster in RELIEF phase lowers logisticsCapacity and personnelReadiness by severity * 1.5
  if (typeof runMilitaryReadinessAndBaseLogisticsCycle === "function") {
    const _origRunMilReadinessV240 = runMilitaryReadinessAndBaseLogisticsCycle;
    runMilitaryReadinessAndBaseLogisticsCycle = function (world, rng) {
      const res = _origRunMilReadinessV240(world, rng);
      if (world && world.disasterV240 && Array.isArray(world.disasterV240.active)) {
        world.disasterV240.active.forEach((d) => {
          if (d && d.phase === "RELIEF" && d._milPenaltyApplied > 0) {
            const st = world.states && world.states[d.stateId];
            if (st && st.militaryReadiness) {
              st.militaryReadiness.logisticsCapacity = clamp(+((st.militaryReadiness.logisticsCapacity || 80) - d._milPenaltyApplied).toFixed(2), 10, 100);
              st.militaryReadiness.personnelReadiness = clamp(+((st.militaryReadiness.personnelReadiness || 80) - d._milPenaltyApplied).toFixed(2), 10, 100);
            }
          }
        });
      }
      return res;
    };
  }

  // Addendum Link 3: Wrap runSmartWarAI to read world._oppV240[enemyId] window of opportunity
  if (typeof runSmartWarAI === 'function') {
    const _origRunSmartWarAIV240 = runSmartWarAI;
    runSmartWarAI = function (world, rng) {
      if (world && world._oppV240) {
        Object.keys(world._oppV240).forEach((sid) => {
          if (world._oppV240[sid] > (world.tick || 0) && world.states && world.states[sid]) {
            const st = world.states[sid];
            const stCamps = Object.values(world.camps || {}).filter((c) => c && c.stateId === sid && c.supplies);
            if (stCamps.length >= 2) {
              const needy = stCamps.find((c) => (c.supplies.ammo || 0) < 720 || (c.supplies.fuel || 0) < 720);
              const donor = stCamps.find((c) => c !== needy && (c.supplies.ammo || 0) > 900 && (c.supplies.fuel || 0) > 900);
              if (needy && donor) {
                const aXfer = Math.min(120, Math.max(0, 720 - (needy.supplies.ammo || 0)), Math.max(0, (donor.supplies.ammo || 0) - 750));
                const fXfer = Math.min(120, Math.max(0, 720 - (needy.supplies.fuel || 0)), Math.max(0, (donor.supplies.fuel || 0) - 750));
                donor.supplies.ammo = rnd1((donor.supplies.ammo || 0) - aXfer);
                needy.supplies.ammo = rnd1((needy.supplies.ammo || 0) + aXfer);
                donor.supplies.fuel = rnd1((donor.supplies.fuel || 0) - fXfer);
                needy.supplies.fuel = rnd1((needy.supplies.fuel || 0) + fXfer);
              }
            }
          }
        });
      }
      return _origRunSmartWarAIV240(world, rng);
    };
  }

  // Addendum Link 6: Wrap runRnDCycle so researchSlowMonths on researchInstitutes slows researchPoints gain and decays monthly
  if (typeof runRnDCycle === 'function') {
    const _origRunRnDCycleV240 = runRnDCycle;
    runRnDCycle = function (world) {
      const res = _origRunRnDCycleV240(world);
      if (world && world.researchInstitutes) {
        Object.values(world.researchInstitutes).forEach((inst) => {
          if (inst && (inst.researchSlowMonths || 0) > 0) {
            const st = world.states && world.states[inst.stateId];
            if (st) {
              st.researchPoints = Math.max(0, Math.round((st.researchPoints || 0) - 2));
            }
            inst.researchSlowMonths = Math.max(0, inst.researchSlowMonths - 1);
          }
        });
      }
      return res;
    };
  }

  const _origCreateInitialWorldV240 = createInitialWorld;
  createInitialWorld = function (seed = 202611717) {
    const w = _origCreateInitialWorldV240(seed);
    ensureWorldSystemsV240(w);
    return w;
  };

  // [PR-402] Collapsed into unified 3-stage migrateWorld (migrateWorld V2.4)


  // [PR-401] Collapsed into unified pipeline/registry (stepDay V2.4)



  // =========================================================================
  // PATCH v2.5.0: HOUSES & BLOODLINES (T5), REFERENDUMS, SEPARATISTS & TERROR (T8)
  // =========================================================================

  let _exportedEngineObjV250 = null;
  function getSoftLinkFnV250(name, localFn) {
    if (_exportedEngineObjV250) {
      if (!(name in _exportedEngineObjV250)) return undefined;
      return typeof _exportedEngineObjV250[name] === 'function' ? _exportedEngineObjV250[name] : undefined;
    }
    return typeof localFn === 'function' ? localFn : undefined;
  }

  const SUCCESSION_RULES_V250 = [
    'PRIMOGENITURE',
    'AGNATIC',
    'ABSOLUTE_PRIMOGENITURE',
    'ELECTIVE_COUNCIL',
    'ROTATING_BRANCHES'
  ];

  const SUCCESSION_RULE_LABELS_TH_V250 = {
    PRIMOGENITURE: 'สิทธิบุตรหัวปีชายก่อนหญิง (Male-Preference Primogeniture)',
    AGNATIC: 'สายโลหิตบุรุษเท่านั้น (Agnatic Seniority / Salic Law)',
    ABSOLUTE_PRIMOGENITURE: 'สิทธิบุตรหัวปีเท่าเทียมทุกเพศ (Absolute Primogeniture)',
    ELECTIVE_COUNCIL: 'สภาราชวงศ์คัดเลือกผู้เหมาะสมสูงสุด (Royal Elective Council)',
    ROTATING_BRANCHES: 'หมุนเวียนสายราชสกุลสลับสาขา (Rotating Dynastic Branches)'
  };

  function fillTemplateV250(tpl, vars) {
    return String(tpl || '').replace(/\{(\w+)\}/g, (_, k) => (vars && vars[k] !== undefined && vars[k] !== null ? vars[k] : ''));
  }

  // -------------------------------------------------------------------------
  // T5 THAI CHRONICLE TEMPLATE POOLS (≥ 6 templates per event type, ≥ 8 for ROYAL_WEDDING)
  // -------------------------------------------------------------------------
  const DYNASTY_BIRTH_TEMPLATES_V250 = [
    '👶👑 [ประสูติรัชทายาทสายเลือดใหม่แห่ง {house}] ณ มหานคร {city} แห่ง {state} ตระกูล {house} (เกียรติยศ {prestige}/100) ได้ต้อนรับทายาทคนใหม่ "{child}" บุตรของ {parent} และ {spouse} ท่ามกลางเสียงปืนใหญ่สลุตเฉลิมฉลอง 21 นัด โดยทายาทน้อยถูกจัดอยู่ในลำดับสืบสันตติวงศ์ลำดับที่ {linePos} ซึ่งจะกลายเป็นหมากสำคัญในการรักษาฐานอำนาจของตระกูลในอนาคต',
    '🍼🏛️ [กำเนิดทายาทตระกูลการเมืองใหญ่ — {house}] เสียงระฆังมงคลดังกังวานทั่วเมือง {city} เมื่อ {parent} และคู่สมรส {spouse} แห่ง {state} ให้กำเนิดบุตรนามว่า "{child}" (พรสวรรค์ประเมิน {talent}/100) นักวิเคราะห์การเมืองชี้ว่าการถือกำเนิดของทายาทลำดับที่ {linePos} นี้ช่วยเสริมความมั่นคงของ {house} ให้แข็งแกร่งยิ่งขึ้น',
    '👶✨ [ข่าวดีแห่งราชสำนักและตระกูลชนชั้นนำ {state}] สำนักพระราชวังและทำเนียบตระกูล {house} ณ เมือง {city} ประกาศการถือกำเนิดของ "{child}" ทายาทสายตรงของ {parent} (เกียรติยศตระกูล {prestige}/100) ประชาชนและขุนนางต่างร่วมถวายพระพรและแสดงความยินดี ขณะที่ลำดับการสืบทอดอำนาจขยับสู่ลำดับที่ {linePos}',
    '👑🌟 [สายเลือดใหม่สืบทอดอำนาจ — {house}] ที่โรงพยาบาลชั้นนำในมหานคร {city} ({state}) {parent} และ {spouse} ได้ต้อนรับ "{child}" ทายาทคนล่าสุดของ {house} ซึ่งมีค่าความทะเยอทะยานตามสายเลือดถึง {ambition}/100 และก้าวเข้าสู่ลำดับสืบทอดที่ {linePos} ทันที',
    '🎊👶 [งานฉลองทายาทใหม่แห่ง {house} ณ {city}] ตระกูล {house} แห่ง {state} จัดพิธีสมโภชใหญ่หลังการถือกำเนิดของ "{child}" บุตรของ {parent} และ {spouse} (ทรัพย์สินตระกูลรวม ${wealth}M) ส่งผลให้เครือข่ายพันธมิตรตระกูลเดินทางมาร่วมแสดงความยินดีอย่างคับคั่ง (ลำดับสืบทอดที่ {linePos})',
    '🕊️👑 [บันทึกพงศาวดารสายโลหิต: กำเนิด "{child}"] ในปี ค.ศ. {year} ตระกูล {house} แห่ง {state} ได้จารึกชื่อ "{child}" บุตรของ {parent} ลงในผังตระกูล ณ เมือง {city} ด้วยคะแนนพรสวรรค์ {talent}/100 และลำดับสืบสันตติวงศ์ที่ {linePos} อันเป็นหลักประกันความต่อเนื่องของตระกูล'
  ];

  const DYNASTY_COMING_OF_AGE_TEMPLATES_V250 = [
    '🎓👑 [ทายาทตระกูลใหญ่ก้าวสู่เวทีอำนาจ — {child}] "{child}" (วัย 22 ปี) ทายาทสายตรงของ {parent} แห่ง {house} สำเร็จการศึกษาและเปิดตัวเข้าสู่แวดวงราชการสาย {track} ใน {state} ณ เมือง {city} ด้วยบารมีตระกูล (เกียรติยศ {prestige}/100) จึงได้รับคะแนนผลงานเริ่มต้น +8 และชื่อเสียง +5 ทันที',
    '🌟🏛️ [เปิดตัวดาวรุ่งสายเลือด {house}] สื่อมวลชนในมหานคร {city} ({state}) จับตาการเข้ารับตำแหน่งแรกของ "{child}" วัย 22 ปี บุตรของ {parent} ที่สืบทอดอุดมการณ์ทางการเมืองและเครือข่ายอุปถัมภ์ของ {house} (ทรัพย์สิน ${wealth}M) อย่างเต็มตัว',
    '🎖️👑 [คลื่นลูกใหม่แห่ง {house} เข้ารับราชการ] "{child}" ในวัยครบ 22 ปีบริบูรณ์ ก้าวตามรอยบิดา/มารดา {parent} เข้าสู่สายงาน {track} ของ {state} ณ เมือง {city} ท่ามกลางการสนับสนุนของเครือญาติใน {house} ที่ดันคะแนนความสามารถพุ่งแตะ {merit}/100',
    '📜✨ [สืบทอดมรดกอำนาจรุ่นสู่รุ่น — {state}] ตระกูล {house} จัดงานเลี้ยงเปิดตัว "{child}" (อายุ 22 ปี) บุตรของ {parent} ณ คฤหาสน์กลางเมือง {city} ก่อนส่งเข้าสังกัดหน่วยงานยุทธศาสตร์สาย {track} เพื่อปูทางสู่ตำแหน่งบริหารระดับสูงในอนาคต',
    '🦅🏛️ [ทายาทวัย 22 ปีแห่ง {house} ประเดิมสนามการเมือง/การทหาร] "{child}" บุตรของ {parent} แห่ง {state} เริ่มต้นเส้นทางอาชีพสาย {track} ที่เมือง {city} ด้วยแต้มต่อจากตระกูล {house} (เกียรติยศ {prestige}/100) สร้างแรงกระเพื่อมในหมู่ข้าราชการรุ่นใหม่ทันที',
    '👑🔥 [เลือดข้นแห่ง {house} ก้าวสู่อำนาจรัฐ] เมื่ออายุครบ 22 ปี "{child}" ทายาทของ {parent} ได้รับการแต่งตั้งเข้าสู่ระบบราชการของ {state} ณ เมือง {city} พร้อมฐานความสัมพันธ์ครอบครัวระดับ 70 และทุนสนับสนุนจากตระกูลที่มีทรัพย์สินรวม ${wealth}M'
  ];

  const DYNASTY_DOMESTIC_MARRIAGE_TEMPLATES_V250 = [
    '💍🏛️ [วิวาห์การเมืองผนึกสองตระกูลใหญ่ใน {state}] พิธีมงคลสมรสระหว่าง "{groom}" แห่ง {houseA} และ "{bride}" แห่ง {houseB} จัดขึ้นอย่างยิ่งใหญ่ ณ มหานคร {city} โดยมีผู้นำการเมืองและนายพลร่วมงานคับคั่ง ส่งผลให้ค่าความแน่นแฟ้นพันธมิตรระหว่างสองตระกูลพุ่งขึ้น +30 (เกียรติยศ {prestigeA} และ {prestigeB})',
    '🥂👑 [ดีลสายเลือดเขย่าสภา {state}: {houseA} เกี่ยวดอง {houseB}] การสมรสระหว่าง "{groom}" และ "{bride}" ที่เมือง {city} ได้หลอมรวมฐานเสียงและทรัพย์สินของสองตระกูลทรงอิทธิพล ({houseA} จับมือ {houseB} พันธมิตร +30) จนฝ่ายค้านออกมาเตือนถึงการผูกขาดอำนาจในทำเนียบรัฐบาล',
    '💒✨ [งานแต่งแห่งปีของชนชั้นนำ {state}] ณ โรงแรมหรูใจกลางเมือง {city} "{groom}" ({houseA}) เข้าพิธีวิวาห์กับ "{bride}" ({houseB}) ท่ามกลางสินสอดและทรัพย์สินตระกูลรวมกว่า ${wealth}M ผูกพันธะทางการเมืองแน่นแฟ้นขึ้น +30 คะแนน',
    '💍🤝 [พันธมิตรเลือดใหม่: {houseA} × {houseB}] ตระกูล {houseA} และ {houseB} แห่ง {state} ประกาศเกี่ยวดองกันอย่างเป็นทางการผ่านพิธีสมรสของ "{groom}" และ "{bride}" ณ เมือง {city} ยกระดับความร่วมมือในรัฐสภาและกองทัพขึ้นอีก +30 จุด',
    '🎊👑 [วิวาห์รวมขั้วอำนาจภายใน {state}] สื่อมวลชนรายงานข่าวใหญ่จากเมือง {city} เมื่อ "{groom}" ทายาท {houseA} สมรสกับ "{bride}" ทายาท {houseB} (เกียรติยศ {prestigeA}/{prestigeB}) สร้างเครือข่ายตระกูลการเมืองที่แข็งแกร่งที่สุดกลุ่มหนึ่งในประเทศ',
    '🌹🏛️ [บันทึกสายสัมพันธ์ตระกูลใหญ่ {state}] พิธีสมรสระหว่าง "{groom}" ({houseA}) และ "{bride}" ({houseB}) ณ มหานคร {city} ปิดฉากการแข่งขันอันยาวนานและเปลี่ยนเป็นพันธมิตรทางการเมือง (+30 Bond) ที่พร้อมหนุนส่งทายาทขึ้นสู่ตำแหน่งสูงสุด'
  ];

  const DYNASTY_ROYAL_WEDDING_TEMPLATES_V250 = [
    '👑💒 [อภิเษกสมรสข้ามแผ่นดิน: {stateA} เชื่อมสายเลือด {stateB}!] พิธีอภิเษกสมรสครั้งประวัติศาสตร์ระหว่าง "{groom}" ({houseA} แห่ง {stateA}) และ "{bride}" ({houseB} แห่ง {stateB}) จัดขึ้นอย่างสมเกียรติ ณ มหานคร {city} โดยมีประมุข {headA} และ {headB} ร่วมเป็นสักขีพยาน พร้อมของขวัญพระราชทานมูลค่า ${giftM}M ส่งผลให้ความสัมพันธ์ทวิภาคีพุ่งขึ้น +{relGain} สู่ระดับ {relScore}/100 ท่ามกลางสายฝนโปรยปรายที่เป็นมงคล',
    '💍🌍 [วิวาห์การทูตแห่งศตวรรษ ณ {city}] ขบวนรถม้าและกองทหารเกียรติยศเคลื่อนผ่านใจกลางเมือง {city} ในพิธีสมรสข้ามพรมแดนระหว่าง "{groom}" ({houseA}, {stateA}) กับ "{bride}" ({houseB}, {stateB}) ผู้นำ {headA} มอบเครื่องราชอิสริยาภรณ์และของขวัญมูลค่า ${giftM}M ดันความสัมพันธ์สองชาติ +{relGain} (แตะ {relScore}/100) แม้จะมีกลุ่มผู้ชุมนุมชาตินิยมราว 400 คนออกมาประท้วงหน้าจัตุรัสก็ตาม',
    '👑🕊️ [อภิเษกสมรสสร้างสันติภาพ: {stateA} – {stateB}] ท่ามกลางความตึงเครียดที่คลี่คลายลง "{groom}" แห่ง {houseA} ({stateA}) ได้เข้าพิธีสมรสกับ "{bride}" แห่ง {houseB} ({stateB}) ณ พระราชวังเมือง {city} โดยมี {headA} และ {headB} ร่วมลงนามบันทึกไมตรีพร้อมของขวัญ ${giftM}M ความสัมพันธ์พุ่ง +{relGain} จุด และสร้างสิทธิ์อ้างราชบัลลังก์ (Claim 25) ให้แก่สายสกุลคู่สมรส',
    '🥂👑 [งานเลี้ยงอภิเษกสมรสระดับโลกที่ {city}] ประมุขและทูตานุทูตกว่า 30 ประเทศเดินทางสู่มหานคร {city} เพื่อร่วมพิธีสมรสของ "{groom}" ({houseA}, {stateA}) และ "{bride}" ({houseB}, {stateB}) ท่ามกลางท้องฟ้าแจ่มใสและพลุเฉลิมฉลองกว่า 5,000 นัด ของขวัญพิเศษมูลค่า ${giftM}M ช่วยกระชับความสัมพันธ์ทวิภาคีขึ้น +{relGain} สู่ {relScore}/100',
    '💒🚩 [ผูกสายโลหิตสองราชสำนัก/ตระกูลใหญ่: {houseA} × {houseB}] ณ มหาวิหารแห่งเมือง {city} ({stateA}) "{groom}" และ "{bride}" จาก {stateB} ได้แลกเปลี่ยนคำสัตย์ปฏิญาณต่อหน้า {headA} และ {headB} พร้อมขบวนของขวัญ ${giftM}M ส่งผลให้เศรษฐกิจการท่องเที่ยวเมืองหลวงคึกคัก (+1%) และความสัมพันธ์ระหว่างประเทศเพิ่มขึ้น +{relGain}',
    '👑🌹 [บันทึกพงศาวดารอภิเษกสมรสข้ามชาติ] ในปี ค.ศ. {year} ตระกูล {houseA} แห่ง {stateA} และตระกูล {houseB} แห่ง {stateB} ได้หลอมรวมสายเลือดผ่านพิธีสมรสของ "{groom}" และ "{bride}" ณ เมือง {city} ท่ามกลางลมหนาวพัดผ่านและการรักษาความปลอดภัยขั้นสูงสุด ดันดัชนีความสัมพันธ์ขึ้น +{relGain} (เป็น {relScore}/100)',
    '💎👑 [สมรสข้ามรัฐเปลี่ยนดุลการทูต {stateA}–{stateB}] พิธีวิวาห์ของ "{groom}" ({houseA}) และ "{bride}" ({houseB}) ณ มหานคร {city} ได้รับความสนใจจากสื่อทั่วโลก โดย {headB} ได้ส่งมอบของขวัญล้ำค่า ${giftM}M ขณะที่นักเคลื่อนไหวบางส่วนวิจารณ์งบจัดงาน แต่ความสัมพันธ์สองรัฐปรับตัวดีขึ้น +{relGain} จุดทันที',
    '🎺👑 [ขบวนแห่อภิเษกสมรสยิ่งใหญ่แห่ง {city}] ประชาชนนับแสนคนออกมารอรับขบวนเสด็จ/ขบวนวิวาห์ของ "{groom}" ({houseA}, {stateA}) และ "{bride}" ({houseB}, {stateB}) ณ เมือง {city} โดยมี {headA} เป็นประธานพร้อมของขวัญมูลค่า ${giftM}M ยกระดับความไว้เนื้อเชื่อใจและความสัมพันธ์ทวิภาคี +{relGain} สู่ระดับ {relScore}/100'
  ];

  const DYNASTY_FUNERAL_TEMPLATES_V250 = [
    '⚱️👑 [รัฐพิธีศพและการแบ่งมรดกแห่ง {house}] มหานคร {city} ({state}) ลดธงครึ่งเสาไว้อาลัยแด่การจากไปของ "{name}" ({title}, วัย {age} ปี) แห่ง {house} โดยทรัพย์สินส่วนตัวมูลค่า ${wealth}M ถูกแบ่งแก่คู่สมรส 50% และทายาทอีก {childCount} คน ขณะที่เกียรติยศตระกูลลดลงชั่วคราว -3 สู่ระดับ {prestige}/100',
    '🕯️🏛️ [ปิดฉากเสาหลักตระกูล {house} แห่ง {state}] พิธีศพอย่างสมเกียรติของ "{name}" ({title}) จัดขึ้น ณ เมือง {city} ท่ามกลางผู้ร่วมไว้อาลัยนับหมื่นคน พินัยกรรมระบุการส่งต่อทรัพย์สิน ${wealth}M ให้แก่คู่สมรสและทายาทสายตรง {childCount} คน เพื่อสืบสานอิทธิพลของตระกูลต่อไป',
    '🕊️👑 [สิ้นขุนพล/รัฐบุรุษแห่ง {house}] การอสัญกรรมของ "{name}" ในวัย {age} ปี ณ เมือง {city} สร้างความโศกเศร้าไปทั่ว {state} กองมรดกมูลค่า ${wealth}M ถูกจัดสรรตามกฎตระกูลแก่คู่สมรสและบุตร {childCount} คน ขณะที่ประชาชนหลั่งไหลมาร่วมพิธีไว้อาลัยส่งผลให้เศรษฐกิจบริการในเมืองหลวงหมุนเวียนเพิ่มขึ้น 1%',
    '⚱️📜 [บันทึกมรดกสายเลือด {house}] หลังการเสียชีวิตของ "{name}" ({title} แห่ง {state}) ณ เมือง {city} ทนายความประจำตระกูลได้เปิดพินัยกรรมแบ่งทรัพย์สิน ${wealth}M ให้แก่คู่สมรสและทายาท {childCount} คน ท่ามกลางการปรับโครงสร้างผู้นำตระกูลใหม่ (เกียรติยศ {prestige}/100)',
    '🕯️🎖️ [เกียรติยศสุดท้ายแห่ง {name} ตระกูล {house}] ขบวนเกียรติยศเคลื่อนร่างของ "{name}" (วัย {age} ปี) ผ่านถนนสายหลักของเมือง {city} ({state}) ก่อนส่งมอบมรดก ${wealth}M แก่ทายาททั้ง {childCount} คน เพื่อรักษาฐานะทางการเมืองของ {house}',
    '🕊️🏛️ [ผลัดใบตระกูลใหญ่: พิธีไว้อาลัย {name}] ตระกูล {house} แห่ง {state} จัดพิธีบำเพ็ญกุศลใหญ่แก่ "{name}" ({title}) ณ เมือง {city} พร้อมดำเนินการโอนทรัพย์สินมรดก ${wealth}M สู่ทายาทรุ่นต่อไปจำนวน {childCount} คน (เกียรติยศตระกูลอยู่ที่ {prestige}/100)'
  ];

  const DYNASTY_HOUSE_FALL_TEMPLATES_V250 = [
    '🥀👑 [อวสานสายเลือดตระกูล {house} แห่ง {state}] พงศาวดารบันทึกการสิ้นสุดลงของ "{house}" ณ เมือง {city} หลังไม่มีสมาชิกที่ยังมีชีวิตเหลืออยู่เลยในศักราช {year} ปิดฉากตระกูลที่เคยเรืองอำนาจและทิ้งเรื่องราวไว้เพียงในหน้าประวัติศาสตร์',
    '🏛️🌑 [ตระกูล {house} ล่มสลายไร้ผู้สืบทอด] การจากไปของสมาชิกคนสุดท้ายทำให้ "{house}" แห่ง {state} (เมือง {city}) ต้องสิ้นสภาพลงอย่างเป็นทางการในปี {year} ทรัพย์สินและอิทธิพลที่เคยสั่งสมถูกดูดกลืนเข้าสู่ขั้วอำนาจใหม่',
    '📜🥀 [ปิดตำนาน {house} ในหน้าพงศาวดาร {state}] นักประวัติศาสตร์ในเมือง {city} บันทึกการสูญสิ้นสายเลือดของ "{house}" ในปี ค.ศ. {year} หลังไร้ทายาทสืบสกุล ยุติบทบาททางการเมืองที่ยาวนานหลายทศวรรษ',
    '🕯️🏚️ [คฤหาสน์ {house} ปิดตายไร้ทายาท] ที่มหานคร {city} ({state}) ตระกูล "{house}" ได้ถูกประกาศว่าสิ้นสายสกุล (Extinct) ในปี {year} สร้างความตกตะลึงแก่แวดวงชนชั้นนำที่เห็นสัจธรรมแห่งความไม่เที่ยงของอำนาจ',
    '🌑👑 [สิ้นสุดยุคสมัยของ {house} แห่ง {state}] ไม่เหลือสมาชิกผู้มีชีวิตใน "{house}" อีกต่อไป ณ เมือง {city} ในศักราช {year} ส่งผลให้เกียรติยศตระกูลยุติลงที่ 0 และเปิดทางให้ตระกูลรุ่นใหม่ก้าวขึ้นมาแทนที่',
    '🥀📖 [จดหมายเหตุตระกูลล่มสลาย: {house}] ในปี {year} ตระกูล "{house}" แห่ง {state} (ฐานที่มั่นเมือง {city}) ได้ถึงกาลอวสานอย่างสมบูรณ์เนื่องจากไร้ผู้สืบสันดาน ปิดฉากหนึ่งในตระกูลสำคัญของประเทศ'
  ];

  const DYNASTY_HOUSE_RISE_TEMPLATES_V250 = [
    '🦁👑 [การผงาดขึ้นของตระกูล {house} แห่ง {state}!] ภายในช่วงไม่ถึงทศวรรษ ตระกูล "{house}" ณ เมือง {city} สามารถสร้างบารมีพุ่งทะยานขึ้นกว่า +{gain} จุด จนเกียรติยศแตะระดับ {prestige}/100 และมีทรัพย์สินรวม ${wealth}M ก้าวขึ้นเป็นขั้วอำนาจใหม่ที่สะเทือนทำเนียบรัฐบาล',
    '🌟🏛️ [ตระกูลดาวรุ่งพุ่งแรง: {house} ยึดกุมศูนย์กลางอำนาจ {state}] ด้วยผลงานของสมาชิกทั้ง {members} คนในตำแหน่งยุทธศาสตร์ ทำให้เกียรติยศของ "{house}" ที่เมือง {city} พุ่งขึ้น +{gain} คะแนน สู่ระดับ {prestige}/100 จนกลายเป็นตระกูลที่ทุกฝ่ายต้องเกรงใจ',
    '🦅👑 [ศักราชทองของ {house} ณ มหานคร {city}] นักวิเคราะห์การเมืองใน {state} รายงานการเติบโตก้าวกระโดดของตระกูล "{house}" ที่ดันดัชนีเกียรติยศเพิ่มขึ้น +{gain} จุด (แตะ {prestige}/100, ทรัพย์สิน ${wealth}M) จากการวางตัวทายาทในตำแหน่งสำคัญอย่างต่อเนื่อง',
    '🔥🏛️ [ขั้วอำนาจใหม่แห่ง {state}: ตระกูล {house}] จากตระกูลระดับกลางในเมือง {city} วันนี้ "{house}" ผงาดขึ้นด้วยเกียรติยศ {prestige}/100 (เพิ่มขึ้น +{gain} ในรอบ 10 ปี) พร้อมสมาชิก {members} คนที่กุมบังเหียนหน่วยงานหลักของรัฐ',
    '👑📈 [บารมีตระกูล {house} พุ่งทะลุฟ้า!] บันทึกพงศาวดาร {state} จารึกความสำเร็จของ "{house}" ณ เมือง {city} ที่ยกระดับเกียรติยศตระกูลขึ้น +{gain} จุด สู่ระดับ {prestige}/100 และสั่งสมความมั่งคั่งถึง ${wealth}M',
    '🏛️✨ [เครือข่าย {house} ผงาดแถวหน้าชนชั้นนำ {state}] การเลื่อนขั้นอย่างรวดเร็วของสมาชิก {members} คนในตระกูล "{house}" ที่เมือง {city} ส่งผลให้เกียรติยศตระกูลทะยานขึ้น +{gain} จุด สู่ {prestige}/100 อย่างสง่างาม'
  ];

  const DYNASTY_SUCCESSION_SMOOTH_TEMPLATES_V250 = [
    '👑📜 [สืบราชสันตติวงศ์ตามกฎมณเฑียรบาล {rule}!] ณ พระบรมมหาราชวังเมือง {city} แห่ง {state} "{heir}" (วัย {age} ปี, ตระกูล {house}) ได้เสด็จขึ้นครองราชย์และรับตำแหน่งประมุขแห่งรัฐสืบต่อจาก "{predecessor}" อย่างราบรื่นตามหลัก {ruleTh}{regentText} ท่ามกลางความจงรักภักดีและเสถียรภาพประเทศที่ระดับ {stability}%',
    '🎺👑 [ประกาศสถาปนาประมุขพระองค์ใหม่แห่ง {state}] รัฐสภาและสภาราชวงศ์ ณ มหานคร {city} อัญเชิญ "{heir}" (อายุ {age} ปี) แห่ง {house} ขึ้นสืบราชสมบัติต่อจาก "{predecessor}" ตามกฎ {rule} ({ruleTh}){regentText} โดยพิธีบรมราชาภิเษกสร้างความเชื่อมั่นแก่ประชาชนอย่างสูง',
    '👑✨ [ผลัดแผ่นดินอย่างสง่างามใน {state}] ภายหลังการสิ้นสุดรัชสมัยของ "{predecessor}" ตระกูล {house} ได้ดำเนินการสืบทอดตำแหน่งประมุขแห่งรัฐตามกฎ {rule} โดย "{heir}" (วัย {age} ปี) ก้าวขึ้นดำรงตำแหน่งสูงสุด ณ เมือง {city}{regentText} (เกียรติยศราชวงศ์ {prestige}/100)',
    '🏛️👑 [ความต่อเนื่องแห่งราชบัลลังก์ {state} ณ เมือง {city}] ด้วยความชัดเจนของกฎมณเฑียรบาลแบบ {rule} ({ruleTh}) ทำให้ "{heir}" วัย {age} ปี ทายาทแห่ง {house} ได้รับการสถาปนาขึ้นแทนที่ "{predecessor}" ทันทีโดยไร้ความวุ่นวาย{regentText}',
    '🕊️👑 [บันทึกพงศาวดารการสืบราชสมบัติ {state}] ในศักราช {year} ณ มหานคร {city} "{heir}" (อายุ {age} ปี) ได้สืบทอดตำแหน่งประมุขแห่งรัฐต่อจาก "{predecessor}" ตามจารีต {rule} ของตระกูล {house}{regentText} รักษาเสถียรภาพของราชอาณาจักรไว้ที่ {stability}%',
    '👑🌟 [รัชสมัยใหม่แห่ง {house} เริ่มต้นขึ้นที่ {city}] เสียงระฆังและปืนใหญ่สลุตดังกึกก้องทั่วมหานคร {city} เมื่อ "{heir}" (วัย {age} ปี) ขึ้นดำรงตำแหน่งประมุขแห่ง {state} ต่อจาก "{predecessor}" ตามกฎ {rule}{regentText} พร้อมคำมั่นในการพิทักษ์รัฐธรรมนูญและแผ่นดิน'
  ];

  const DYNASTY_NEPOTISM_TEMPLATES_V250 = [
    '🏛️🗣️ [ดราม่าสายเลือดการเมือง! ตั้ง "{heir}" สืบทอดเก้าอี้ใน {state}] การแต่งตั้ง "{heir}" (วัย {age} ปี, ความสามารถ {comp}/100) จากตระกูล {house} ขึ้นดำรงตำแหน่ง {role} ต่อจากเครือญาติ "{predecessor}" ณ เมือง {city} จุดชนวนเสียงวิจารณ์สองขั้วทันที โดยฝ่ายสนับสนุนชื่นชมว่า “สานต่อนโยบายได้ไร้รอยต่อ” ขณะที่ฝ่ายค้านโจมตีว่า “นี่คือระบอบสืบทอดอำนาจในครัวเรือน!” (แรงกดดันทุจริต +1.5)',
    '👑⚖️ [อิทธิพลตระกูล {house} ดันเครือญาติขึ้นสู่อำนาจใน {state}] ที่มหานคร {city} "{heir}" (อายุ {age} ปี) ได้รับเลือกให้สืบทอดตำแหน่ง {role} ต่อจาก "{predecessor}" ด้วยบารมีตระกูล {house} (เกียรติยศ {prestige}/100) แกนนำฝ่ายรัฐบาลยกย่องความพร้อม {comp}/100 แต่สื่ออิสระวิจารณ์เรื่องระบบอุปถัมภ์จนชื่อเสียงลดลง -3',
    '🔥🏛️ [สายเลือดข้นกว่าน้ำในทำเนียบ {state}!] "{heir}" แห่งตระกูล {house} ก้าวขึ้นรับตำแหน่ง {role} ณ เมือง {city} แทนที่ "{predecessor}" ท่ามกลางเสียงชื่นชมของกลุ่มผู้ภักดีที่มองว่าเป็นผู้มีบารมีเหมาะสม แต่ฝ่ายค้านเปิดแถลงข่าวประณามการผูกขาดตำแหน่งของตระกูลใหญ่ (Corruption Pressure +1.5)',
    '📰👑 [สกู๊ปการเมือง {city}: ตระกูล {house} ครองเก้าอี้ {role} ต่อเนื่อง] การก้าวขึ้นสู่ตำแหน่ง {role} ของ "{heir}" (วัย {age} ปี, ความสามารถ {comp}) ต่อจาก "{predecessor}" ใน {state} สะท้อนอิทธิพลระดับ {prestige}/100 ของตระกูล {house} แม้ฝ่ายบริหารจะยืนยันว่าเป็นไปตามความรู้ความสามารถ แต่กระแสสังคมตั้งคำถามเรื่องความโปร่งใส',
    '🏛️⚡ [เครือญาติตระกูล {house} สืบทอดตำแหน่งสำคัญใน {state}] ณ เมือง {city} คณะกรรมการคัดเลือกมีมติแต่งตั้ง "{heir}" (อายุ {age} ปี) ขึ้นดำรงตำแหน่ง {role} สืบต่อจาก "{predecessor}" ท่ามกลางคำยกย่องจากพรรคร่วมรัฐบาลและเสียงโห่ประท้วงจากสภาผู้แทนฯ ฝ่ายค้าน',
    '👑💼 [บารมีตระกูล {house} ชี้ขาดเก้าอี้ {role} แห่ง {state}] "{heir}" (วัย {age} ปี, Competence {comp}) ได้รับการผลักดันขึ้นแทนที่ "{predecessor}" ณ มหานคร {city} โดยผู้สนับสนุนระบุว่าเป็นทายาทการเมืองที่รู้ลึกงานบริหาร ขณะที่นักวิชาการเตือนว่าแรงกดดันคอร์รัปชันของรัฐขยับขึ้น +1.5 จุด'
  ];

  const DYNASTY_CRISIS_DISPUTE_TEMPLATES_V250 = [
    '⚔️👑 [วิกฤตสืบราชสมบัติปะทุใน {state}!] หลังตำแหน่งประมุขแห่งรัฐว่างลงโดยไร้รัชทายาทสายตรง ตระกูล {house} ณ เมือง {city} เข้าสู่ภาวะแย่งชิงบัลลังก์ระยะ DISPUTE ระหว่างผู้ท้าชิง {claimantCount} ฝ่าย นำโดย "{claimantA}" และ "{claimantB}" ส่งผลให้เสถียรภาพประเทศลดลงเหลือ {stability}% และความไม่สงบในเมืองหลวงขยับขึ้น',
    '🔥👑 [ศึกสายเลือดชิงบัลลังก์ {state} ณ มหานคร {city}] ความคลุมเครือในลำดับสืบสันตติวงศ์ของ {house} ทำให้ผู้ท้าชิงทั้ง {claimantCount} ราย รวมถึง "{claimantA}" และสายทหาร "{claimantB}" ต่างระดมฐานเสียงและกำลังพลกดดันสภาผู้สำเร็จราชการ เสถียรภาพรัฐลดลง -0.4% สู่ระดับ {stability}%',
    '🏛️⚡ [ราชสำนัก {state} แตกหัก! วิกฤตผู้ท้าชิงบัลลังก์ระยะ DISPUTE] ที่เมือง {city} คณะผู้สำเร็จราชการไม่สามารถหาข้อยุติได้เมื่อ "{claimantA}" และ "{claimantB}" ต่างอ้างความชอบธรรมเหนือราชบัลลังก์แห่ง {house} (ผู้ท้าชิงรวม {claimantCount} กลุ่ม) สร้างความหวั่นวิตกไปทั่วตลาดการเงินและกองทัพ',
    '👑🛡️ [ตึงเครียดทั่วเมืองหลวง {city}: วิกฤตสืบราชสมบัติ {house}] กองกำลังรักษาพระนครตรึงกำลังเข้มงวดใน {state} ขณะที่กลุ่มผู้สนับสนุนของ "{claimantA}" และ "{claimantB}" เผชิญหน้ากันในศึกชิงบัลลังก์ระยะ DISPUTE (วันที่ {stageDay}) ส่งผลให้เสถียรภาพเหลือ {stability}%',
    '📜🔥 [บันทึกวิกฤตราชบัลลังก์ {state}] การไร้ทายาทตามกฎมณเฑียรบาลของ {house} เปิดฉากศึกชิงอำนาจระหว่าง {claimantCount} ขั้ว นำโดย "{claimantA}" และ "{claimantB}" ณ เมือง {city} ท่ามกลางข่าวลือการแทรกแซงจากตระกูลต่างชาติและนายพลสายเหยี่ยว',
    '👑⚠️ [รอยร้าวในราชสำนัก {house} แห่ง {state}] วิกฤตสืบราชสมบัติระยะ DISPUTE ยืดเยื้อเข้าสู่วันที่ {stageDay} ณ มหานคร {city} โดยทั้ง "{claimantA}" และ "{claimantB}" ต่างไม่ยอมถอย ทำให้เสถียรภาพรัฐบาลไหลลงสู่ {stability}%'
  ];

  const DYNASTY_CRISIS_COUNCIL_TEMPLATES_V250 = [
    '⚖️👑 [สภาราชวงศ์และคณะผู้สำเร็จราชการเปิดประชุมชี้ขาด ณ {city}!] วิกฤตสืบราชสมบัติของ {state} ({house}) ก้าวเข้าสู่ระยะ COUNCIL โดยตัวแทนขุนนาง กองทัพ และรัฐสภาถูกเรียกตัวเข้าสู่มหานคร {city} เพื่อลงมติเลือกระหว่าง "{claimantA}" และ "{claimantB}" (ผู้ท้าชิง {claimantCount} ราย)',
    '🏛️👑 [เจรจาปิดห้องลับชี้ชะตาบัลลังก์ {state}] ณ พระที่นั่งกลางเมือง {city} สภาราชวงศ์แห่ง {house} เปิดประชุมวาระพิเศษระยะ COUNCIL เพื่อชั่งน้ำหนักความชอบธรรมและฐานกำลังทหารของผู้ท้าชิงทั้ง {claimantCount} ฝ่าย นำโดย "{claimantA}" (เสถียรภาพรัฐ {stability}%)',
    '📜⚖️ [สภาขุนนางและกองทัพ {state} ประชุมเลือกประมุของค์ใหม่] หลังความขัดแย้งระยะแรกผ่านพ้น วิกฤตสืบราชสมบัติของ {house} ณ เมือง {city} ได้เข้าสู่ขั้นตอน COUNCIL โดยมี "{claimantA}" และ "{claimantB}" เป็นตัวเต็งสำคัญในการลงมติชี้ขาด',
    '👑🕯️ [นับถอยหลังมติสภาราชวงศ์แห่ง {state}] ที่มหานคร {city} คณะผู้สำเร็จราชการแห่ง {house} เร่งเจรจาต่อรองผลประโยชน์ระหว่างกลุ่มผู้ท้าชิงทั้ง {claimantCount} รายในระยะ COUNCIL เพื่อป้องกันไม่ให้ประเทศเข้าสู่สงครามกลางเมือง',
    '🛡️👑 [การต่อรองครั้งสุดท้ายในสภาราชวงศ์ {house}] ผู้นำเหล่าทัพและประมุขตระกูลการเมืองใน {state} ร่วมประชุม COUNCIL ณ เมือง {city} เพื่อตัดสินผู้มีคะแนนบารมีสูงสุดระหว่าง "{claimantA}" และ "{claimantB}" ท่ามกลางเสถียรภาพ {stability}%',
    '⚖️🏛️ [วาระชี้ชะตาราชบัลลังก์ {state} ณ เมือง {city}] วิกฤตสืบสันตติวงศ์ของ {house} เข้าสู่ระยะ COUNCIL อย่างเป็นทางการ โดยคะแนนความชอบธรรมและแรงหนุนจากกองทัพจะเป็นตัวตัดสินผู้ชนะจากผู้ท้าชิง {claimantCount} ราย'
  ];

  const DYNASTY_CRISIS_RESOLVED_TEMPLATES_V250 = [
    '👑🏆 [ยุติวิกฤตสืบราชสมบัติ {state}! สถาปนา "{winner}" ขึ้นครองบัลลังก์] สภาราชวงศ์แห่ง {house} ณ เมือง {city} มีมติชี้ขาดให้ "{winner}" (คะแนนรวมสูงสุด) ขึ้นดำรงตำแหน่งประมุขแห่งรัฐอย่างเป็นทางการ ฟื้นฟูเสถียรภาพประเทศสู่ {stability}% ขณะที่ฝ่ายพ่ายแพ้ "{loser}" {loserFate}',
    '🎺👑 [ปิดฉากศึกชิงบัลลังก์ {house}: "{winner}" ก้าวขึ้นเป็นประมุขแห่ง {state}] หลังวิกฤตยืดเยื้อหลายสัปดาห์ ณ มหานคร {city} "{winner}" ได้รับการรับรองจากกองทัพและสภาราชวงศ์ให้ขึ้นครองอำนาจสูงสุด ส่วนผู้ท้าชิงที่พ่ายแพ้อย่าง "{loser}" {loserFate}',
    '👑✨ [บัลลังก์ {state} มีผู้สืบทอดแล้ว! "{winner}" ชนะศึกสายเลือด] พงศาวดารเมือง {city} บันทึกการยุติวิกฤตสืบราชสมบัติระยะ RESOLVED ของตระกูล {house} เมื่อ "{winner}" ขึ้นดำรงตำแหน่งประมุขแห่งรัฐสำเร็จ ขณะที่ "{loser}" {loserFate} (เสถียรภาพฟื้นตัวที่ {stability}%)',
    '🏛️👑 [มติเอกฉันท์สภาราชวงศ์ {state} เลือก "{winner}"] ที่เมือง {city} วิกฤตสืบสันตติวงศ์ของ {house} จบลงด้วยชัยชนะของ "{winner}" ที่ก้าวขึ้นเป็นประมุขคนใหม่ พร้อมจัดการชะตากรรมของฝ่ายพ่ายแพ้ "{loser}" ({loserFate})',
    '🕊️👑 [คืนความมั่นคงสู่ราชสำนัก {state} ณ {city}] การขึ้นครองตำแหน่งประมุขแห่งรัฐของ "{winner}" แห่ง {house} ปิดฉากวิกฤตสืบราชสมบัติอย่างสมบูรณ์ ดันเสถียรภาพกลับมาอยู่ที่ {stability}% ขณะที่ "{loser}" {loserFate}',
    '👑📜 [บันทึกชัยชนะเหนือราชบัลลังก์ {house}] ในปี {year} ณ มหานคร {city} "{winner}" ได้รับการสถาปนาเป็นประมุขแห่ง {state} หลังเอาชนะผู้ท้าชิงในสภาราชวงศ์ ส่วน "{loser}" {loserFate}'
  ];

  const DYNASTY_WAR_OF_SUCCESSION_TEMPLATES_V250 = [
    '⚔️👑 [สงครามสืบราชสมบัติปะทุ! {sponsor} ประกาศสงครามชิงบัลลังก์ {state}!] ความพ่ายแพ้ของสายตระกูลคู่สมรสในวิกฤตสืบราชสมบัติ ณ เมือง {city} ทำให้ "{sponsorHead}" แห่ง {sponsor} (ความก้าวร้าว {aggr}/100) อ้างสิทธิ์ทางสายเลือดของ {consortHouse} ประกาศสงครามต่อ {state} ทันที!',
    '🔥👑 [ศึกชิงบัลลังก์ข้ามชาติ: {sponsor} เคลื่อนทัพบุก {state}!] หลังข้ออ้างสิทธิ์สืบราชสมบัติของ {consortHouse} ถูกปัดตกในมหานคร {city} รัฐบาล {sponsor} นำโดย "{sponsorHead}" ได้ฉีกสัญญาสันติภาพและเปิดฉาก "สงครามสืบราชสมบัติ" เพื่อโค่นล้ม "{winner}" แห่ง {state}!',
    '🎺⚔️ [กลองรบศึกสายเลือดดังกึกก้อง! สงครามสืบราชสมบัติ {sponsor} vs {state}] "{sponsorHead}" ประมุขแห่ง {sponsor} ใช้สิทธิ์อ้างราชบัลลังก์ (Dynastic Claim) ของตระกูล {consortHouse} เป็นชนวนเหตุ (Casus Belli) สั่งกองทัพเปิดศึกกับ {state} หลัง "{winner}" ขึ้นครองอำนาจที่เมือง {city}',
    '👑💥 [วิกฤตสืบราชสมบัติลุกลามเป็นสงครามใหญ่!] ความสัมพันธ์ระหว่าง {sponsor} และ {state} ดิ่งลงเหวเมื่อ "{sponsorHead}" ปฏิเสธผลการคัดเลือก "{winner}" ณ เมือง {city} และประกาศสงครามเต็มรูปแบบเพื่อทวงบัลลังก์ให้สายเลือด {consortHouse}',
    '⚔️🏰 [พงศาวดารสงครามสืบราชสมบัติแห่งปี {year}] การขึ้นครองราชย์ของ "{winner}" ใน {state} (เมือง {city}) จุดชนวนให้ "{sponsorHead}" แห่ง {sponsor} (Aggression {aggr}) เปิดฉากสงครามสืบราชสมบัติในนามของตระกูล {consortHouse} ทันที',
    '🔥🛡️ [บัลลังก์เลือดแห่ง {city}: {sponsor} เปิดศึกชิงราชสมบัติ {state}] กองบัญชาการทหารสูงสุดของ {state} สั่งระดมพลฉุกเฉินหลัง "{sponsorHead}" แห่ง {sponsor} ประกาศสงครามจากข้อพิพาทสิทธิ์สืบสันตติวงศ์ของตระกูล {consortHouse}'
  ];

  const DYNASTY_FEUD_START_TEMPLATES_V250 = [
    '🗡️🏛️ [เปิดศึกความแค้นสองตระกูลใหญ่แห่ง {state}: {houseA} vs {houseB}!] ความขัดแย้งทางอุดมการณ์และขั้วการเมืองในมหานคร {city} ปะทุเป็นความบาดหมางอย่างเป็นทางการระหว่าง "{houseA}" (นำโดย {headA}) และ "{houseB}" (นำโดย {headB}) ด้วยระดับความเข้มข้นเริ่มต้น {intensity}/100',
    '⚡👑 [รอยร้าวชนชั้นนำ {state}: ตระกูล {houseA} เปิดศึกตระกูล {houseB}] ที่เมือง {city} การแย่งชิงตำแหน่งและผลประโยชน์ในสภาทำให้ "{headA}" ({houseA}) และ "{headB}" ({houseB}) ประกาศตัดขาดไมตรีและเปิดศึกความแค้นระหว่างตระกูล (ความเข้มข้น {intensity}/100)',
    '🔥🏛️ [ศึกสองตระกูลปะทุกลางเมือง {city}!] สื่อการเมืองใน {state} รายงานการปะทะคารมอย่างรุนแรงระหว่าง "{headA}" แห่ง {houseA} กับ "{headB}" แห่ง {houseB} จนกลายเป็นความแค้นระดับตระกูลที่ค่าความตึงเครียด {intensity}/100',
    '🗡️📜 [บันทึกความบาดหมางตระกูลใหญ่ใน {state}] ในปี {year} ณ มหานคร {city} ตระกูล "{houseA}" และ "{houseB}" ได้เข้าสู่สถานะศัตรูทางการเมือง (Feud Intensity {intensity}/100) จากการอยู่คนละขั้วอำนาจและชิงตำแหน่งระดับสูง',
    '⚔️💼 [สงครามเย็นระหว่างตระกูล: {houseA} ปะทะ {houseB}] ข้าราชการระดับสูงในเมือง {city} ({state}) ต่างต้องเลือกข้างเมื่อ "{headA}" ({houseA}) และ "{headB}" ({houseB}) เปิดฉากความขัดแย้งระหว่างตระกูลด้วยระดับความรุนแรง {intensity}/100',
    '🏛️💥 [ตระกูลใหญ่แตกหักใน {state}!] ความขัดแย้งระหว่าง "{houseA}" และ "{houseB}" ณ เมือง {city} ยกระดับสู่ความแค้นประจำตระกูล (ระดับ {intensity}/100) ส่งผลให้เครือข่ายของทั้งสองฝ่ายเริ่มโจมตีกันในทุกเวที'
  ];

  const DYNASTY_FEUD_ESCALATION_TEMPLATES_V250 = [
    '🔥🗡️ [ความแค้นสายเลือดปะทุเดือด! {houseA} vs {houseB} พุ่งแตะ {intensity}/100] ณ มหานคร {city} ({state}) ความบาดหมางระหว่างตระกูล "{houseA}" (นำโดย {headA}) และ "{houseB}" (นำโดย {headB}) ทวีความรุนแรงสู่ระดับวิกฤต {intensity}/100 สมาชิกทั้งสองตระกูลตั้งตนเป็นศัตรูคู่อาฆาตและถอนการสนับสนุนทางการเมืองทั้งหมด (-20 Bond)',
    '⚔️👑 [ศึกตระกูลใหญ่ {state} ถึงจุดเดือดที่ {intensity}/100!] การปะทะกันอย่างต่อเนื่องในเมือง {city} ทำให้ความแค้นระหว่าง "{houseA}" และ "{houseB}" พุ่งเกินขีดจำกัด สมาชิกของทั้งสองฝ่ายประกาศเป็นคู่แค้นส่วนตัว (Rival -55) และตัดขาดพันธมิตรทางการเมืองทันที',
    '💥🏛️ [สงครามตัวแทนระหว่างตระกูลใน {city}: {houseA} ห้ำหั่น {houseB}] ดัชนีความแค้นระหว่าง "{houseA}" และ "{houseB}" แห่ง {state} พุ่งขึ้นสู่ {intensity}/100 หลังเกิดการกลั่นแกล้งและแย่งชิงอำนาจอย่างดุเดือดระหว่างเครือข่ายของ {headA} และ {headB}',
    '🗡️🔥 [รอยแค้นฝังลึก {houseA}–{houseB} สะเทือนทำเนียบ {state}] ที่เมือง {city} ความขัดแย้งระหว่างตระกูล "{houseA}" และ "{houseB}" ยกระดับสู่ความรุนแรงระดับ {intensity}/100 จนกระทบต่อเสถียรภาพการทำงานของรัฐบาลและกองทัพ',
    '⚡📜 [บันทึกศึกสายเลือดระอุ: {houseA} vs {houseB}] ในศักราช {year} ความบาดหมางของสองตระกูลใหญ่แห่ง {state} ณ เมือง {city} พุ่งแตะ {intensity}/100 สมาชิกทั้งสองฝ่ายเปิดศึกโจมตีกันทุกช่องทาง',
    '🔥👑 [ไร้ทางถอย! {houseA} และ {houseB} ยกระดับศึกตระกูลสู่ {intensity}/100] ผู้นำตระกูล "{headA}" และ "{headB}" ณ เมือง {city} ({state}) ปฏิเสธการไกล่เกลี่ย ทำให้ความแค้นพุ่งสู่ {intensity}/100 และฉุดค่าพันธมิตรตระกูลลดลง -20'
  ];

  const DYNASTY_REVENGE_TEMPLATES_V250 = [
    '🗡️🩸 [ล้างแค้นสายเลือด! "{avenger}" แห่ง {houseA} เปิดแผนลอบสังหารตอบโต้!] หลังสูญเสียคนในตระกูลจากการลอบสังหาร/กวาดล้าง "{avenger}" ทายาทแห่ง {houseA} ({state}) ได้ซุ่มวางแผนปฏิบัติการลับชนิด REVENGE ณ เมือง {city} โดยล็อกเป้าสังหาร "{target}" เพื่อชำระหนี้เลือดให้ตระกูล (ความแค้น {intensity}/100)!',
    '🕶️🗡️ [ปฏิบัติการล้างแค้นตระกูล {houseA}: ล็อกเป้า "{target}"] แฟ้มลับข่าวกรองในเมือง {city} ({state}) ตรวจพบว่า "{avenger}" แห่งตระกูล {houseA} ได้สั่งการทีมสังหารเงาเปิดแผน REVENGE ต่อ "{target}" เพื่อล้างแค้นให้กับสมาชิกตระกูลที่ถูกสังหารไปก่อนหน้านี้!',
    '🩸👑 [หนี้เลือดต้องล้างด้วยเลือด! {houseA} เปิดแผนสังหาร "{target}"] ที่มหานคร {city} ({state}) "{avenger}" ผู้นำ/ทายาทแห่ง {houseA} ประกาศคำสัตย์ลับในตระกูลและสั่งเริ่มแผนลอบสังหาร "{target}" (REVENGE Plot) ท่ามกลางความแค้นที่พุ่งถึง {intensity}/100',
    '🗡️🔥 [ห่วงโซ่การล้างแค้นตระกูลใหญ่แห่ง {state}] การเสียชีวิตของสมาชิกตระกูล {houseA} จุดชนวนให้ "{avenger}" ณ เมือง {city} เปิดปฏิบัติการลับ REVENGE มุ่งเป้าปลิดชีพ "{target}" สร้างความตื่นตระหนกในหมู่ชนชั้นนำ',
    '🕵️🩸 [สัญญาณเตือนภัยลอบสังหารล้างแค้นใน {city}] หน่วยข่าวกรองของ {state} รายงานว่า "{avenger}" แห่ง {houseA} ได้อนุมัติงบลับส่วนตัวเพื่อดำเนินแผนลอบสังหาร "{target}" เป็นการตอบโต้สายเลือด (ความแค้น {intensity}/100)',
    '⚔️🗡️ [ศึกสายเลือดเข้าสู่โหมดสังหาร: {houseA} ล่าหัว "{target}"] ณ เมือง {city} ({state}) "{avenger}" ไม่ยอมให้การสูญเสียของตระกูล {houseA} สูญเปล่า จึงเปิดแผนลอบสังหาร REVENGE ต่อ "{target}" ทันที'
  ];

  const DYNASTY_RECONCILIATION_TEMPLATES_V250 = [
    '🕊️🤝 [ปิดฉากความแค้นข้ามปี! ตระกูล {houseA} จับมือสมานฉันท์ {houseB}] ณ มหานคร {city} ({state}) ผู้นำตระกูล "{headA}" แห่ง {houseA} และ "{headB}" แห่ง {houseB} ร่วมพิธีประกาศสมานฉันท์ต่อหน้าสาธารณชนหลังบาดหมางกันมานาน ส่งผลให้ระดับความแค้นลดฮวบลง -40 สู่ระดับ {intensity}/100',
    '💒🕊️ [วิวาห์และไมตรีดับไฟแค้น: {houseA} คืนดี {houseB}] ที่เมือง {city} ({state}) สองตระกูลคู่แค้น "{houseA}" และ "{houseB}" บรรลุข้อตกลงยุติศึกสายเลือดผ่านการจับมือและเกี่ยวดองระหว่างตระกูล ลดความตึงเครียดลง -40 จุด เหลือ {intensity}/100',
    '🥂🏛️ [งานเลี้ยงสมานฉันท์สองตระกูลใหญ่แห่ง {state}] "{headA}" ({houseA}) และ "{headB}" ({houseB}) ร่วมงานเลี้ยงรับรองพิเศษ ณ เมือง {city} เพื่อยุติความขัดแย้งที่ยืดเยื้อ ลดระดับความแค้นลง -40 (เหลือ {intensity}/100) ท่ามกลางความโล่งใจของรัฐบาล',
    '🕊️👑 [บันทึกการปรองดองตระกูลชนชั้นนำ ณ {city}] ในศักราช {year} ตระกูล "{houseA}" และ "{houseB}" แห่ง {state} ได้ยุติการเผชิญหน้าและจับมือสร้างความร่วมมือใหม่ ทำให้ค่าความแค้นลดลง -40 จุด',
    '🤝✨ [จับมือครั้งประวัติศาสตร์: {houseA} × {houseB} ณ เมือง {city}] สื่อมวลชนใน {state} เผยแพร่ภาพ "{headA}" และ "{headB}" จับมือกันอย่างชื่นมื่นที่หน้าสภาเมือง {city} ลดความบาดหมางของทั้งสองตระกูลลง -40 สู่ {intensity}/100',
    '🕊️📜 [ดับไฟแค้นตระกูลใหญ่แห่ง {state}] ด้วยการไกล่เกลี่ยของผู้หลักผู้ใหญ่ในเมือง {city} ทำให้ "{houseA}" และ "{houseB}" ตกลงลดระดับความแค้นลง -40 จุด (เหลือ {intensity}/100) และกลับมาทำงานร่วมกันในสภา'
  ];

  function getCapCityOfStateV250(world, stateId) {
    if (!world || !stateId || !world.cities) return null;
    if (!world._capCityCacheV250) world._capCityCacheV250 = {};
    const cachedId = world._capCityCacheV250[stateId];
    if (cachedId && world.cities[cachedId] && world.cities[cachedId].stateId === stateId) {
      return world.cities[cachedId];
    }
    const cities = Object.values(world.cities);
    let fallback = null;
    for (let i = 0; i < cities.length; i++) {
      const c = cities[i];
      if (c && c.stateId === stateId) {
        if (c.isCapital) {
          world._capCityCacheV250[stateId] = c.id;
          return c;
        }
        if (!fallback) fallback = c;
      }
    }
    if (fallback) world._capCityCacheV250[stateId] = fallback.id;
    return fallback;
  }

  function pickFirstNameV250(world, stateId, gender, rng) {
    const st = world.states && world.states[stateId];
    const pool = (st && NAME_POOLS[st.region]) || NAME_POOLS.NorthAmerica || Object.values(NAME_POOLS)[0];
    const arr = gender === 'F' ? pool.female : pool.male;
    const raw = rng.pick(arr);
    return raw.charAt(0).toUpperCase() + raw.slice(1);
  }

  function addHouseHistoryV250(house, year, text) {
    if (!house) return;
    if (!Array.isArray(house.history)) house.history = [];
    house.history.unshift({ year, text });
    if (house.history.length > 20) house.history.length = 20; // cap 20
  }

  function addOrBoostHouseAllianceV250(houseA, houseB, deltaBond = 30) {
    if (!houseA || !houseB || houseA.id === houseB.id) return;
    if (!Array.isArray(houseA.alliances)) houseA.alliances = [];
    if (!Array.isArray(houseB.alliances)) houseB.alliances = [];
    let a = houseA.alliances.find((x) => x.houseId === houseB.id);
    if (!a) {
      a = { houseId: houseB.id, bond: clamp(deltaBond, 0, 100) };
      houseA.alliances.push(a);
    } else {
      a.bond = clamp((a.bond || 0) + deltaBond, 0, 100);
    }
    let b = houseB.alliances.find((x) => x.houseId === houseA.id);
    if (!b) {
      b = { houseId: houseA.id, bond: clamp(deltaBond, 0, 100) };
      houseB.alliances.push(b);
    } else {
      b.bond = clamp((b.bond || 0) + deltaBond, 0, 100);
    }
    if (houseA.alliances.length > 15) houseA.alliances.length = 15;
    if (houseB.alliances.length > 15) houseB.alliances.length = 15;
  }

  function addOrEscalateFeudV250(houseA, houseB, deltaIntensity, cause, tick) {
    if (!houseA || !houseB || houseA.id === houseB.id) return null;
    if (!Array.isArray(houseA.feuds)) houseA.feuds = [];
    if (!Array.isArray(houseB.feuds)) houseB.feuds = [];
    let fA = houseA.feuds.find((x) => x.houseId === houseB.id);
    let isNew = false;
    if (!fA) {
      isNew = true;
      fA = { houseId: houseB.id, intensity: clamp(deltaIntensity, 0, 100), cause: cause || 'ความขัดแย้งทางการเมือง', sinceTick: tick || 0 };
      houseA.feuds.push(fA);
    } else {
      fA.intensity = clamp((fA.intensity || 20) + deltaIntensity, 0, 100);
      if (cause) fA.cause = cause;
    }
    let fB = houseB.feuds.find((x) => x.houseId === houseA.id);
    if (!fB) {
      fB = { houseId: houseA.id, intensity: fA.intensity, cause: fA.cause, sinceTick: fA.sinceTick };
      houseB.feuds.push(fB);
    } else {
      fB.intensity = fA.intensity;
      if (cause) fB.cause = cause;
    }
    if (houseA.feuds.length > 15) houseA.feuds.length = 15;
    if (houseB.feuds.length > 15) houseB.feuds.length = 15;
    return { feud: fA, isNew };
  }

  function syncDynastiesWithKinV250(world) {
    if (!world || !world.kinV250 || !world.kinV250.houses) return;
    if (!world.dynasties) world.dynasties = {};
    const aliveByHouse = {};
    Object.values(world.npcs || {}).forEach((npc) => {
      if (!npc || !npc.alive) return;
      const key = (npc.kinV250 && npc.kinV250.houseId) || `${npc.stateId}_${npc.lastName}`;
      if (!aliveByHouse[key]) aliveByHouse[key] = [];
      aliveByHouse[key].push(npc);
    });

    // Remove extinct/empty houses from active world.dynasties and world.kinV250.houses if they have 0 alive members and were never marked extinct with history, or keep world.dynasties synchronized with alive houses
    Object.keys(world.dynasties).forEach((k) => {
      if (!aliveByHouse[k] || aliveByHouse[k].length === 0) {
        delete world.dynasties[k];
      }
    });

    Object.keys(aliveByHouse).forEach((key) => {
      const members = aliveByHouse[key];
      const first = members[0];
      let h = world.kinV250.houses[key];
      if (!h) {
        h = {
          id: key,
          stateId: first.stateId,
          lastName: first.lastName,
          name: `ตระกูล${first.lastName}`,
          type: 'POLITICAL',
          headOfHouseId: first.id,
          memberIds: members.map((m) => m.id),
          prestige: 50,
          wealthM: 0,
          feuds: [],
          alliances: [],
          claims: [],
          history: [],
          rotatingBranchIdx: 0,
          extinct: false
        };
        world.kinV250.houses[key] = h;
      }
      h.extinct = false;
      h.memberIds = members.map((m) => m.id);
      if (!h.headOfHouseId || !world.npcs[h.headOfHouseId] || !world.npcs[h.headOfHouseId].alive || world.npcs[h.headOfHouseId].kinV250?.houseId !== key) {
        const sorted = members.slice().sort((a, b) => ((b.prestige || 50) * 100 + (b.age || 40)) - ((a.prestige || 50) * 100 + (a.age || 40)));
        h.headOfHouseId = sorted[0].id;
      }
      h.wealthM = +(members.reduce((s, m) => s + (m.wealthM || 5), 0)).toFixed(1);

      if (!world.dynasties[key]) {
        world.dynasties[key] = {
          id: key,
          stateId: h.stateId,
          familyName: h.name,
          lastName: h.lastName || first.lastName,
          prestige: h.prestige,
          wealthM: h.wealthM,
          membersCount: members.length,
          topPositionTitle: world.npcs[h.headOfHouseId]?.positionTitle || first.positionTitle
        };
      } else {
        const d = world.dynasties[key];
        d.membersCount = members.length;
        d.wealthM = h.wealthM;
        d.prestige = h.prestige;
        d.topPositionTitle = world.npcs[h.headOfHouseId]?.positionTitle || d.topPositionTitle;
      }
    });

    Object.keys(aliveByHouse).forEach((key) => {
      const h = world.kinV250.houses[key];
      const members = aliveByHouse[key];
      if (!h || !members || members.length === 0) return;
      const topAuth = Math.max(...members.map((m) => m.authority || 40));
      const targetPres = clamp(Math.round(35 + topAuth * 0.45 + Math.min(20, members.length * 4)), 15, 100);
      h.prestige = clamp(Math.round((h.prestige || 50) * 0.85 + targetPres * 0.15), 5, 100);
      if (world.dynasties[key]) world.dynasties[key].prestige = h.prestige;
    });

    const youthHouseIds = new Set();
    const youthsArr = Array.isArray(world.youthV270) ? world.youthV270 : [];
    for (let yi = 0; yi < youthsArr.length; yi++) {
      if (youthsArr[yi] && !youthsArr[yi].convertedNpcId && youthsArr[yi].houseId) youthHouseIds.add(youthsArr[yi].houseId);
    }

    const removedHouseIds = new Set();
    Object.keys(world.kinV250.houses).forEach((key) => {
      const h = world.kinV250.houses[key];
      const aliveM = (h.memberIds || []).filter((id) => world.npcs[id] && world.npcs[id].alive);
      h.memberIds = aliveM;
      if (aliveM.length === 0) {
        if (!world.kinV250._keepExtinctHouses && !youthHouseIds.has(key)) {
          delete world.kinV250.houses[key];
          removedHouseIds.add(key);
        } else {
          h.extinct = true;
        }
      }
    });
    if (removedHouseIds.size > 0 && world.partyV260 && world.partyV260.parties) {
      Object.values(world.partyV260.parties).forEach((p) => {
        if (p && p.links && Array.isArray(p.links.patronHouseIds)) {
          p.links.patronHouseIds = p.links.patronHouseIds.filter((hid) => !removedHouseIds.has(hid));
        }
      });
    }
  }

  function capStateAliveNpcsV250(world, maxPerState = 88) {
    if (!world || !world.npcs) return;
    const cntByState = {};
    let anyOver = false;
    for (const k in world.npcs) {
      const n = world.npcs[k];
      if (n && n.alive) {
        const c = (cntByState[n.stateId] = (cntByState[n.stateId] || 0) + 1);
        if (c > maxPerState) anyOver = true;
      }
    }
    if (!anyOver) return;
    const byState = {};
    for (const k in world.npcs) {
      const n = world.npcs[k];
      if (n && n.alive && cntByState[n.stateId] > maxPerState) {
        if (!byState[n.stateId]) byState[n.stateId] = [];
        byState[n.stateId].push(n);
      }
    }
    Object.keys(byState).forEach((stId) => {
      const list = byState[stId];
      if (list.length <= maxPerState) return;
      const st = world.states && world.states[stId];
      const posSet = new Set(st && st.positions ? Object.values(st.positions).filter(Boolean) : []);
      if (st?.centralBank?.governorId) posSet.add(st.centralBank.governorId);
      Object.values(world.cities || {}).forEach((c) => { if (c?.stateId === stId && c.governorId) posSet.add(c.governorId); });
      Object.values(world.camps || {}).forEach((c) => { if (c?.stateId === stId && c.commanderId) posSet.add(c.commanderId); });
      Object.values(world.carriers || {}).forEach((c) => { if (c?.stateId === stId && c.commanderId) posSet.add(c.commanderId); });
      Object.values(world.kinV250?.houses || {}).forEach((h) => { if (h && (h.headOfHouseId || h.headId)) posSet.add(h.headOfHouseId || h.headId); });
      Object.values(world.partyV260?.parties || {}).forEach((p) => { if (p && p.leaderId) posSet.add(p.leaderId); });
      (world.companies || []).forEach((c) => { if (c?.ceoId) posSet.add(c.ceoId); if (c?.ownerNpcId) posSet.add(c.ownerNpcId); if (c?.founderId) posSet.add(c.founderId); });
      (world.kinV250?.crises || []).forEach((cr) => { if (cr?.regentId) posSet.add(cr.regentId); (cr?.claimants || []).forEach((cl) => { if (cl?.npcId) posSet.add(cl.npcId); }); });
      const removable = list
        .filter((n) => !posSet.has(n.id) && n.positionId !== 'HEAD_OF_STATE' && n.positionId !== 'CITY_GOVERNOR' && (n.stage || 1) <= 4)
        .sort((a, b) => (a.stage || 1) - (b.stage || 1));
      const excess = list.length - maxPerState;
      const prunedIds = new Set();
      for (let i = 0; i < Math.min(excess, removable.length); i++) {
        prunedIds.add(removable[i].id);
        delete world.npcs[removable[i].id];
      }
      if (prunedIds.size > 0) {
        Object.values(world.partyV260?.parties || {}).forEach((p) => {
          if (p && Array.isArray(p.memberIds)) p.memberIds = p.memberIds.filter((id) => !prunedIds.has(id));
        });
        Object.values(world.kinV250?.houses || {}).forEach((h) => {
          if (h && Array.isArray(h.memberIds)) h.memberIds = h.memberIds.filter((id) => !prunedIds.has(id));
        });
      }
    });
  }

  function buildKinGraphV250(world, rngInstance = null) {
    if (!world || !world.states || !world.npcs) return;
    const rng = rngInstance || new SeededRNG((world.seed || 202611717) + 2501);
    ensureDynastyTracking(world);

    // 1. Ensure every Constitutional_Monarchy has successionRuleV250 and an alive HEAD_OF_STATE (PR-302: canonical sorted)
    Object.keys(world.states).sort().forEach((sid) => {
      const st = world.states[sid];
      if (!st) return;
      if (st.regimeCategory === 'Constitutional_Monarchy') {
        st.successionRuleV250 = SUCCESSION_RULES_V250[hashStr(st.id) % 5];
        if (!st.positions) st.positions = {};
        let head = st.positions.HEAD_OF_STATE ? world.npcs[st.positions.HEAD_OF_STATE] : null;
        if (!head || !head.alive) {
          const stNpcs = Object.values(world.npcs)
            .filter((n) => n && n.alive && n.stateId === st.id)
            .sort((a, b) => ((b.stage || 1) * 100 + (b.authority || 50)) - ((a.stage || 1) * 100 + (a.authority || 50)));
          if (stNpcs[0]) {
            head = stNpcs[0];
            st.positions.HEAD_OF_STATE = head.id;
            head.positionId = 'HEAD_OF_STATE';
          }
        }
      }
    });

    const isInitialBootstrap = Object.keys(world.kinV250.houses).length === 0;
    const membersByKey = {};
    Object.keys(world.npcs).sort().forEach((nid) => {
      const npc = world.npcs[nid];
      if (!npc || !npc.alive) return;
      const key = (npc.kinV250 && npc.kinV250.houseId) || `${npc.stateId}_${npc.lastName}`;
      if (!membersByKey[key]) membersByKey[key] = [];
      membersByKey[key].push(npc);
    });

    // Identify the unique ROYAL house key for each Constitutional_Monarchy state
    const royalHouseKeyByState = {};
    Object.values(world.states).forEach((st) => {
      if (st && st.regimeCategory === 'Constitutional_Monarchy') {
        const head = st.positions?.HEAD_OF_STATE ? world.npcs[st.positions.HEAD_OF_STATE] : null;
        if (head && head.alive) {
          const rKey = (head.kinV250 && head.kinV250.houseId) || `${head.stateId}_${head.lastName}`;
          royalHouseKeyByState[st.id] = rKey;
          st._royalHouseIdV250 = rKey;
        }
      }
    });

    // 2. Create/update houses
    Object.keys(membersByKey).forEach((key) => {
      const members = membersByKey[key];
      const first = members[0];
      const st = world.states[first.stateId];
      const isRoyal = !!(st && st.regimeCategory === 'Constitutional_Monarchy' && royalHouseKeyByState[st.id] === key);
      const milCount = members.filter((m) => m.track === 'military').length;
      const bizCount = members.filter((m) => m.track === 'business' || m.positionId === 'CEO_DIRECTOR').length;
      const stage6Count = members.filter((m) => (m.stage || 1) >= 6).length;

      let hType = 'POLITICAL';
      if (isRoyal) hType = 'ROYAL';
      else if (milCount / members.length >= 0.5) hType = 'MILITARY';
      else if (bizCount / members.length >= 0.5) hType = 'BUSINESS';

      const baseDynPrestige = world.dynasties && world.dynasties[key] ? world.dynasties[key].prestige : 50;
      const startPrestige = clamp(Math.round(baseDynPrestige + (isRoyal ? 15 : 0) + 6 * stage6Count), 5, 100);

      const sortedForHead = members.slice().sort((a, b) => {
        if (isRoyal && st?.positions?.HEAD_OF_STATE === a.id) return -1;
        if (isRoyal && st?.positions?.HEAD_OF_STATE === b.id) return 1;
        return ((b.prestige || 50) * 100 + (b.age || 40)) - ((a.prestige || 50) * 100 + (a.age || 40));
      });
      const headNpc = sortedForHead[0];

      if (!world.kinV250.houses[key]) {
        world.kinV250.houses[key] = {
          id: key,
          stateId: first.stateId,
          lastName: first.lastName,
          name: `ตระกูล${first.lastName}`,
          type: hType,
          headOfHouseId: headNpc.id,
          memberIds: members.map((m) => m.id),
          prestige: startPrestige,
          wealthM: +(members.reduce((s, m) => s + (m.wealthM || 5), 0)).toFixed(1),
          feuds: [],
          alliances: [],
          claims: [],
          history: [{ year: world.year || 2026, text: `ก่อตั้งทำเนียบสายตระกูล ${first.lastName} แห่ง ${first.stateId}` }],
          rotatingBranchIdx: 0,
          prestigeHistory: [{ year: world.year || 2026, prestige: startPrestige }],
          extinct: false
        };
      } else {
        const h = world.kinV250.houses[key];
        if (isRoyal) h.type = 'ROYAL';
        else if (h.type === 'ROYAL' && !isRoyal) h.type = 'POLITICAL';
        h.memberIds = members.map((m) => m.id);
        if (!h.headOfHouseId || !world.npcs[h.headOfHouseId] || !world.npcs[h.headOfHouseId].alive) {
          h.headOfHouseId = headNpc.id;
        }
      }
    });

    // Ensure every alive NPC has npc.kinV250 initialized
    Object.values(world.npcs).forEach((npc) => {
      if (!npc || !npc.alive) return;
      const key = (npc.kinV250 && npc.kinV250.houseId) || `${npc.stateId}_${npc.lastName}`;
      if (!npc.kinV250) {
        npc.kinV250 = {
          houseId: key,
          fatherId: null,
          motherName: null,
          spouse: null,
          children: [],
          siblingIds: [],
          generation: 0,
          role: 'MEMBER',
          _bootstrapped: false
        };
      } else {
        npc.kinV250.houseId = key;
        if (!Array.isArray(npc.kinV250.children)) npc.kinV250.children = [];
        if (!Array.isArray(npc.kinV250.siblingIds)) npc.kinV250.siblingIds = [];
      }
    });

    // 3. Inside each house with >= 2 members, infer parent/child (gap 20..40) and siblings (gap <= 12) on initial bootstrap
    if (isInitialBootstrap) {
      let totalChildRecords = 0;
      const housesByStateAndSurname = {};
      const housesByState = {};
      Object.values(world.kinV250.houses).forEach((h) => {
        housesByStateAndSurname[`${h.stateId}_${h.lastName}`] = h;
        if (!housesByState[h.stateId]) housesByState[h.stateId] = [];
        housesByState[h.stateId].push(h);
      });

      Object.values(world.kinV250.houses).forEach((house) => {
        const members = (house.memberIds || [])
          .map((id) => world.npcs[id])
          .filter((n) => n && n.alive)
          .sort((a, b) => (b.age - a.age) || String(a.id).localeCompare(String(b.id)));

        if (members.length >= 2) {
          for (let i = 0; i < members.length; i++) {
            const older = members[i];
            for (let j = i + 1; j < members.length; j++) {
              const younger = members[j];
              const gap = older.age - younger.age;
              if (gap >= 20 && gap <= 40 && !younger.kinV250.fatherId) {
                younger.kinV250.fatherId = older.id;
                younger.kinV250.motherName = older.gender === 'F'
                  ? older.name
                  : ((older.family && older.family.spouseName) ? older.family.spouseName : `${pickFirstNameV250(world, older.stateId, 'F', rng)} ${older.lastName}`);
                younger.kinV250.generation = (older.kinV250.generation || 0) + 1;
                if (!older.kinV250.children.some((c) => c.npcId === younger.id)) {
                  older.kinV250.children.push({
                    id: 'CHD_' + (++world.kinV250.nextId),
                    name: younger.name,
                    gender: younger.gender || 'M',
                    birthYear: (world.year || 2026) - younger.age,
                    alive: true,
                    talent: clamp(younger.intelligence || 65, 30, 95),
                    ambition: clamp(younger.personality?.ambition || 60, 20, 95),
                    npcId: younger.id,
                    inheritedM: 0
                  });
                  totalChildRecords++;
                }
                addOrUpdateNPCRelationship(world, older, younger, 'family', 75, `บิดา/มารดาและบุตรใน${house.name}`);
                addOrUpdateNPCRelationship(world, younger, older, 'family', 75, `บุตรและบิดา/มารดาใน${house.name}`);
              } else if (gap <= 12 && younger.kinV250.fatherId !== older.id) {
                if (!older.kinV250.siblingIds.includes(younger.id)) older.kinV250.siblingIds.push(younger.id);
                if (!younger.kinV250.siblingIds.includes(older.id)) younger.kinV250.siblingIds.push(older.id);
                addOrUpdateNPCRelationship(world, older, younger, 'family', 68, `พี่น้องร่วมตระกูลใน${house.name}`);
                addOrUpdateNPCRelationship(world, younger, older, 'family', 68, `พี่น้องร่วมตระกูลใน${house.name}`);
              } else {
                addOrUpdateNPCRelationship(world, older, younger, 'family', 62, `เครือญาติร่วม${house.name}`);
                addOrUpdateNPCRelationship(world, younger, older, 'family', 62, `เครือญาติร่วม${house.name}`);
              }
            }
          }
        }
      });

      // 4. Convert npc.family summary into spouse and child records (total child records capped at <= 600)
      const allAlive = Object.values(world.npcs).filter((n) => n && n.alive);
      // Prioritize ROYAL and high-stage NPCs first so cap of 600 covers the most important families
      allAlive.sort((a, b) => {
        const hA = world.kinV250.houses[a.kinV250.houseId];
        const hB = world.kinV250.houses[b.kinV250.houseId];
        const rA = hA && hA.type === 'ROYAL' ? 1000 : 0;
        const rB = hB && hB.type === 'ROYAL' ? 1000 : 0;
        return (rB + (b.stage || 1) * 10) - (rA + (a.stage || 1) * 10);
      });

      for (let idx = 0; idx < allAlive.length; idx++) {
        const npc = allAlive[idx];
        const house = world.kinV250.houses[npc.kinV250.houseId];
        if (!house) continue;
        npc.kinV250._bootstrapped = true;

        if (npc.family && npc.family.married && !npc.kinV250.spouse) {
          const st = world.states[npc.stateId];
          const pool = (st && NAME_POOLS[st.region]) || NAME_POOLS.NorthAmerica || Object.values(NAME_POOLS)[0];
          // Pick a surname from the same state's houses 35% of the time so cross-house marriage alliances form at bootstrap
          const sameStateHouses = (housesByState[npc.stateId] || []).filter((h) => h.id !== house.id);
          let spouseSurname = npc.lastName;
          let matchedOtherHouse = null;
          if (sameStateHouses.length > 0 && rng.chance(0.35)) {
            matchedOtherHouse = rng.pick(sameStateHouses);
            spouseSurname = matchedOtherHouse.lastName;
          } else if (pool && Array.isArray(pool.last) && pool.last.length > 0) {
            const candLast = rng.pick(pool.last);
            spouseSurname = candLast.charAt(0).toUpperCase() + candLast.slice(1);
            matchedOtherHouse = housesByStateAndSurname[`${npc.stateId}_${spouseSurname}`] || null;
          }
          const spouseFirst = (npc.family.spouseName && npc.family.spouseName.split(' ')[0]) || pickFirstNameV250(world, npc.stateId, npc.gender === 'M' ? 'F' : 'M', rng);
          const fullSpouseName = `${spouseFirst} ${spouseSurname}`;
          npc.family.spouseName = fullSpouseName;
          npc.kinV250.spouse = {
            name: fullSpouseName,
            originHouseName: `ตระกูล${spouseSurname}`,
            originStateId: npc.stateId,
            alive: true,
            age: Math.max(20, npc.age + rng.int(-4, 4)),
            npcId: null
          };

          if (matchedOtherHouse && matchedOtherHouse.id !== house.id) {
            addOrBoostHouseAllianceV250(house, matchedOtherHouse, 40);
            if (world.kinV250.marriages.length < 150) {
              world.kinV250.marriages.push({
                id: 'MAR_' + (++world.kinV250.nextId),
                year: world.year || 2026,
                tick: world.tick || 0,
                npcAId: npc.id,
                npcBId: null,
                spouseName: fullSpouseName,
                houseAId: house.id,
                houseBId: matchedOtherHouse.id,
                stateAId: npc.stateId,
                stateBId: npc.stateId,
                kind: 'BOOTSTRAP_ALLIANCE'
              });
            }
          }
        }

        const wantChildren = (npc.family && npc.family.childrenCount) || 0;
        const existingLinked = npc.kinV250.children.length;
        const toCreate = Math.max(0, wantChildren - existingLinked);
        if (toCreate > 0 && npc.age >= 21 && totalChildRecords < 600) {
          const maxCreate = Math.min(toCreate, 600 - totalChildRecords);
          const minBirthYear = (world.year || 2026) - (npc.age - 20);
          const maxBirthYear = world.year || 2026;
          for (let cIdx = 0; cIdx < maxCreate; cIdx++) {
            const g = rng.chance(0.52) ? 'M' : 'F';
            const cFirst = pickFirstNameV250(world, npc.stateId, g, rng);
            const bYear = rng.int(minBirthYear, maxBirthYear);
            npc.kinV250.children.push({
              id: 'CHD_' + (++world.kinV250.nextId),
              name: `${cFirst} ${npc.lastName}`,
              gender: g,
              birthYear: bYear,
              alive: true,
              talent: rng.int(30, 95),
              ambition: rng.int(20, 95),
              npcId: null,
              inheritedM: 0
            });
            totalChildRecords++;
          }
        }
      }
      world.kinV250.bootstrapChildCount = totalChildRecords;
    }

    // Assign roles inside each house (HEAD_OF_HOUSE, HEIR, ELDER, MEMBER)
    Object.values(world.kinV250.houses).forEach((house) => {
      const members = (house.memberIds || []).map((id) => world.npcs[id]).filter((n) => n && n.alive);
      if (members.length === 0) return;
      const head = world.npcs[house.headOfHouseId] || members[0];
      house.headOfHouseId = head.id;
      const heirCand = members
        .filter((m) => m.id !== head.id)
        .sort((a, b) => {
          const aIsChild = a.kinV250.fatherId === head.id ? 1 : 0;
          const bIsChild = b.kinV250.fatherId === head.id ? 1 : 0;
          if (aIsChild !== bIsChild) return bIsChild - aIsChild;
          return b.age - a.age;
        })[0];
      members.forEach((m) => {
        if (m.id === head.id) m.kinV250.role = 'HEAD_OF_HOUSE';
        else if (heirCand && m.id === heirCand.id) m.kinV250.role = 'HEIR';
        else if (m.age >= 55) m.kinV250.role = 'ELDER';
        else m.kinV250.role = 'MEMBER';
      });
    });

    syncDynastiesWithKinV250(world);
  }

  function ensureKinV250(world) {
    if (!world || !world.states) return;
    if (!world.kinV250) {
      world.kinV250 = {
        nextId: 1,
        houses: {},
        marriages: [],     // cap 150
        crises: [],        // active cap 6
        archiveCrises: [], // archive cap 30
        bootstrapChildCount: 0,
        lastDissolvedWealthM: 0
      };
    } else {
      if (!world.kinV250.houses) world.kinV250.houses = {};
      if (!Array.isArray(world.kinV250.marriages)) world.kinV250.marriages = [];
      if (!Array.isArray(world.kinV250.crises)) world.kinV250.crises = [];
      if (!Array.isArray(world.kinV250.archiveCrises)) world.kinV250.archiveCrises = [];
    }

    if (world.kinV250._graphBuilt && world.kinV250._lastNextIdV250 === (world.nextId || 0) && world.kinV250._lastTickV250 === (world.tick || 0)) {
      return;
    }
    const npcKeysLen = `${Object.keys(world.npcs || {}).length}_${world.nextId || 0}`;
    if (Object.keys(world.kinV250.houses).length === 0) {
      buildKinGraphV250(world);
      world.kinV250._graphBuilt = true;
      world.kinV250._lastNpcCountV250 = `${Object.keys(world.npcs || {}).length}_${world.nextId || 0}`;
      world.kinV250._lastNextIdV250 = world.nextId || 0;
      world.kinV250._lastTickV250 = world.tick || 0;
      return;
    }
    if (world.kinV250._graphBuilt && world.kinV250._lastNpcCountV250 === npcKeysLen) {
      world.kinV250._lastNextIdV250 = world.nextId || 0;
      world.kinV250._lastTickV250 = world.tick || 0;
      return;
    }
    world.kinV250._lastNpcCountV250 = npcKeysLen;

    // Minimal default for any NPC created later (e.g. yearly intake or event spawn)
    let addedAny = false;
    const npcsList = Object.values(world.npcs || {});
    for (let i = 0; i < npcsList.length; i++) {
      const npc = npcsList[i];
      if (!npc || !npc.alive) continue;
      if (!npc.kinV250 || !npc.kinV250.houseId) {
        const key = `${npc.stateId}_${npc.lastName}`;
        npc.kinV250 = {
          houseId: key,
          fatherId: null,
          motherName: null,
          spouse: null,
          children: [],
          siblingIds: [],
          generation: 0,
          role: 'MEMBER',
          _bootstrapped: true
        };
        let h = world.kinV250.houses[key];
        if (!h) {
          h = {
            id: key,
            stateId: npc.stateId,
            lastName: npc.lastName,
            name: `ตระกูล${npc.lastName}`,
            type: npc.track === 'military' ? 'MILITARY' : npc.track === 'business' ? 'BUSINESS' : 'POLITICAL',
            headOfHouseId: npc.id,
            memberIds: [npc.id],
            prestige: 50,
            wealthM: npc.wealthM || 5,
            feuds: [],
            alliances: [],
            claims: [],
            history: [],
            rotatingBranchIdx: 0,
            extinct: false
          };
          world.kinV250.houses[key] = h;
        } else if (!h.memberIds.includes(npc.id)) {
          h.memberIds.push(npc.id);
          h.extinct = false;
        }
        addedAny = true;
      }
    }

    Object.values(world.states).forEach((st) => {
      if (st && st.regimeCategory === 'Constitutional_Monarchy' && !st.successionRuleV250) {
        st.successionRuleV250 = SUCCESSION_RULES_V250[hashStr(st.id) % 5];
      }
    });

    if (addedAny) {
      syncDynastiesWithKinV250(world);
    }
  }

  // -------------------------------------------------------------------------
  // T5.4 SUCCESSION ORDERING & SUCCESSION CRISIS ENGINE
  // -------------------------------------------------------------------------
  function computeOrderedSuccessionHeirsV250(world, st, house, outgoingNpc) {
    if (!world || !st || !house) return [];
    const curTick = world.tick || 0;
    const headId = outgoingNpc ? outgoingNpc.id : (st.positions?.HEAD_OF_STATE || house.headOfHouseId);
    const headNpc = headId ? world.npcs[headId] : null;

    // Collect all alive, non-retired, non-defector adult NPCs in the house (or direct descendants of outgoingNpc)
    const houseMembers = Object.values(world.npcs || {}).filter((n) => {
      if (!n || !n.alive || n.retired || n._isDefectorV240) return false;
      if (headNpc && n.id === headNpc.id) return false;
      if ((n.age || 0) < 18) return false;
      if ((n.imprisonedUntilTick || 0) > curTick) return false;
      const inSameHouse = n.kinV250 && n.kinV250.houseId === house.id;
      const isDirectChild = headNpc && (n.kinV250?.fatherId === headNpc.id || (headNpc.kinV250?.children || []).some((c) => c.npcId === n.id));
      return inSameHouse || isDirectChild;
    });

    if (houseMembers.length === 0) return [];

    // Degree classification: 0 = direct children, 1 = grandchildren/descendants, 2 = siblings, 3 = nephews/collateral
    const getDegree = (n) => {
      if (!headNpc) return 3;
      if (n.kinV250?.fatherId === headNpc.id || (headNpc.kinV250?.children || []).some((c) => c.npcId === n.id)) return 0;
      // Check up to 4 steps of fatherId for descendant of headNpc
      let cur = n.kinV250?.fatherId ? world.npcs[n.kinV250.fatherId] : null;
      let steps = 0;
      while (cur && steps < 4) {
        if (cur.id === headNpc.id) return 1;
        cur = cur.kinV250?.fatherId ? world.npcs[cur.kinV250.fatherId] : null;
        steps++;
      }
      if ((headNpc.kinV250?.siblingIds || []).includes(n.id) || (headNpc.kinV250?.fatherId && n.kinV250?.fatherId === headNpc.kinV250.fatherId)) {
        return 2;
      }
      return 3;
    };

    // Check if male-line for AGNATIC
    const isMaleLine = (n) => {
      if (n.gender !== 'M') return false;
      let cur = n.kinV250?.fatherId ? world.npcs[n.kinV250.fatherId] : null;
      let steps = 0;
      while (cur && steps < 4) {
        if (headNpc && cur.id === headNpc.id) return true;
        if (cur.gender === 'F') return false;
        cur = cur.kinV250?.fatherId ? world.npcs[cur.kinV250.fatherId] : null;
        steps++;
      }
      return true;
    };

    const rule = st.successionRuleV250 || 'PRIMOGENITURE';

    if (rule === 'AGNATIC') {
      return houseMembers
        .filter((n) => isMaleLine(n))
        .sort((a, b) => {
          const dA = getDegree(a);
          const dB = getDegree(b);
          if (dA !== dB) return dA - dB;
          return (b.age - a.age) || String(a.id).localeCompare(String(b.id));
        });
    }

    if (rule === 'PRIMOGENITURE') {
      return houseMembers.slice().sort((a, b) => {
        const dA = getDegree(a);
        const dB = getDegree(b);
        if (dA !== dB) return dA - dB;
        const mA = a.gender === 'M' ? 1 : 0;
        const mB = b.gender === 'M' ? 1 : 0;
        if (mA !== mB) return mB - mA; // eldest SON first then daughters
        return (b.age - a.age) || String(a.id).localeCompare(String(b.id));
      });
    }

    if (rule === 'ABSOLUTE_PRIMOGENITURE') {
      return houseMembers.slice().sort((a, b) => {
        const dA = getDegree(a);
        const dB = getDegree(b);
        if (dA !== dB) return dA - dB;
        return (b.age - a.age) || String(a.id).localeCompare(String(b.id));
      });
    }

    if (rule === 'ELECTIVE_COUNCIL') {
      const scoreOf = (n) =>
        0.4 * (n.prestige || 50) +
        0.3 * (n.competence !== undefined ? n.competence : (n.meritScore || 60)) +
        0.3 * (n.personality?.loyalty ?? n.loyalty ?? 65);
      return houseMembers.slice().sort((a, b) => (scoreOf(b) - scoreOf(a)) || (b.age - a.age));
    }

    if (rule === 'ROTATING_BRANCHES') {
      // Group members by branch key (explicit n.kinV250.branchId, else root ancestor/fatherId or member id)
      const getBranchKey = (n) => {
        if (n.kinV250 && n.kinV250.branchId) return String(n.kinV250.branchId);
        if (n.kinV250 && n.kinV250.fatherId && (!headNpc || n.kinV250.fatherId !== headNpc.id)) {
          return String(n.kinV250.fatherId);
        }
        return String(n.id);
      };
      const headBranch = headNpc ? getBranchKey(headNpc) : (house.lastBranchKeyV250 || null);
      const branchesMap = {};
      houseMembers.forEach((m) => {
        const bk = getBranchKey(m);
        if (!branchesMap[bk]) branchesMap[bk] = [];
        branchesMap[bk].push(m);
      });
      const branchKeys = Object.keys(branchesMap).sort();
      if (branchKeys.length <= 1) {
        return houseMembers.slice().sort((a, b) => b.age - a.age);
      }
      // Rotate away from lastBranchKeyV250 / headBranch
      const lastUsed = house.lastBranchKeyV250 || headBranch;
      let startIdx = 0;
      if (lastUsed && branchKeys.includes(lastUsed)) {
        startIdx = (branchKeys.indexOf(lastUsed) + 1) % branchKeys.length;
      } else {
        startIdx = ((house.rotatingBranchIdx || 0) + 1) % branchKeys.length;
      }
      const ordered = [];
      for (let k = 0; k < branchKeys.length; k++) {
        const bKey = branchKeys[(startIdx + k) % branchKeys.length];
        const bMembers = branchesMap[bKey].slice().sort((a, b) => b.age - a.age);
        ordered.push(...bMembers);
      }
      return ordered;
    }

    return houseMembers.slice().sort((a, b) => b.age - a.age);
  }

  function openSuccessionCrisisV250(world, st, house, outgoingNpc, caretakerNpc, rngInstance = null) {
    if (!world || !st) return null;
    ensureKinV250(world);
    const existing = (world.kinV250.crises || []).find((c) => c.stateId === st.id && c.stage !== 'RESOLVED');
    if (existing) return existing;

    const rng = rngInstance || new SeededRNG((world.seed || 2026) + (world.tick || 0) * 19 + hashStr(st.id));
    const claimants = [];

    // 1. Collateral kin / other prominent houses in the same state
    const stateHouses = Object.values(world.kinV250.houses || {})
      .filter((h) => h.stateId === st.id && (h.memberIds || []).some((id) => world.npcs[id]?.alive))
      .sort((a, b) => (b.prestige || 0) - (a.prestige || 0));

    stateHouses.slice(0, 2).forEach((h, idx) => {
      const candNpc = (h.memberIds || []).map((id) => world.npcs[id]).find((n) => n && n.alive && (!caretakerNpc || n.id !== caretakerNpc.id)) || world.npcs[h.headOfHouseId];
      if (candNpc && candNpc.alive) {
        claimants.push({
          npcId: candNpc.id,
          houseId: h.id,
          name: candNpc.name,
          kind: 'COLLATERAL',
          sponsorStateId: null,
          legitimacy: clamp(Math.round((h.prestige || 60) * 0.75 + (idx === 0 ? 15 : 5)), 25, 95),
          militarySupport: clamp(Math.round((candNpc.authority || 55) * 0.6 + rng.int(10, 30)), 20, 95),
          factionSupport: clamp(Math.round((h.prestige || 60) * 0.8 + rng.int(5, 20)), 20, 95)
        });
      }
    });

    // 2. Consort families holding claims for this state (foreign houses)
    const foreignClaimHouses = Object.values(world.kinV250.houses || {}).filter(
      (h) => h.stateId !== st.id && Array.isArray(h.claims) && h.claims.some((cl) => cl.stateId === st.id)
    );
    if (foreignClaimHouses.length > 0) {
      const fh = foreignClaimHouses[0];
      const clObj = fh.claims.find((cl) => cl.stateId === st.id);
      const fHead = world.npcs[fh.headOfHouseId];
      if (fHead && fHead.alive) {
        claimants.push({
          npcId: fHead.id,
          houseId: fh.id,
          name: fHead.name,
          kind: 'FOREIGN_CONSORT',
          sponsorStateId: fh.stateId,
          legitimacy: clamp(clObj ? clObj.legitimacy + 25 : 45, 20, 90),
          militarySupport: rng.int(35, 75),
          factionSupport: rng.int(25, 65)
        });
      }
    }

    // 3. Military strongman (highest-ambition SUPREME_COMMANDER / ARMY_CHIEF / military NPC)
    const milCands = [st.positions?.SUPREME_COMMANDER, st.positions?.ARMY_CHIEF, st.positions?.DEFENSE_MINISTER]
      .map((id) => (id ? world.npcs[id] : null))
      .filter((n) => n && n.alive);
    const strongman = milCands.sort((a, b) => (b.personality?.ambition || 60) - (a.personality?.ambition || 60))[0] ||
      Object.values(world.npcs).filter((n) => n && n.alive && n.stateId === st.id && n.track === 'military').sort((a, b) => (b.personality?.ambition || 60) - (a.personality?.ambition || 60))[0];

    if (strongman && !claimants.some((c) => c.npcId === strongman.id)) {
      claimants.push({
        npcId: strongman.id,
        houseId: strongman.kinV250?.houseId || `${st.id}_${strongman.lastName}`,
        name: strongman.name,
        kind: 'MILITARY_STRONGMAN',
        sponsorStateId: null,
        legitimacy: rng.int(30, 60),
        militarySupport: clamp(Math.round((st.politicalPressures?.militaryInfluence || 55) * 0.8 + 20), 45, 98),
        factionSupport: rng.int(35, 75)
      });
      // Addendum Link 3: feed coupReadiness and militaryPlotLevel
      strongman.coupReadiness = clamp((strongman.coupReadiness || 30) + 18, 0, 100);
      if (st.underground) {
        st.underground.militaryPlotLevel = clamp(rnd1((st.underground.militaryPlotLevel || 15) + 12), 0, 100);
      }
    }

    // Ensure at least 2 claimants exist
    while (claimants.length < 2) {
      const fb = generateContextualNPC(world, rng, { stateId: st.id, age: rng.int(32, 55), positionId: 'SENIOR_OFFICIAL', track: 'political' });
      if (typeof ensureNPCDeepProfileV170 === 'function') ensureNPCDeepProfileV170(world, fb, rng);
      if (typeof ensureNPCPowerModelV200 === 'function') ensureNPCPowerModelV200(world, fb);
      ensureKinV250(world);
      claimants.push({
        npcId: fb.id,
        houseId: fb.kinV250?.houseId || (house ? house.id : `${st.id}_${fb.lastName}`),
        name: fb.name,
        kind: 'COLLATERAL',
        sponsorStateId: null,
        legitimacy: rng.int(40, 75),
        militarySupport: rng.int(35, 75),
        factionSupport: rng.int(40, 80)
      });
    }

    const crisis = {
      id: 'SCRIS_' + (++world.kinV250.nextId),
      stateId: st.id,
      houseId: house ? house.id : claimants[0].houseId,
      claimants,
      stage: 'DISPUTE',
      stageDay: 0,
      disputeDuration: rng.int(15, 30),
      councilDuration: rng.int(5, 15),
      winner: null,
      regentId: caretakerNpc ? caretakerNpc.id : null,
      initialStability: st.stability || 75,
      startedTick: world.tick || 0
    };

    if (world.kinV250.crises.length >= 6) {
      const old = world.kinV250.crises.shift();
      world.kinV250.archiveCrises.unshift(old);
      if (world.kinV250.archiveCrises.length > 30) world.kinV250.archiveCrises.length = 30;
    }
    world.kinV250.crises.push(crisis);

    const capCity = Object.values(world.cities || {}).find((c) => c.stateId === st.id && c.isCapital) || Object.values(world.cities || {}).find((c) => c.stateId === st.id);
    st.stability = clamp(rnd1((st.stability || 75) - 1.5), 5, 100);
    if (capCity) capCity.unrest = clamp(rnd1((capCity.unrest || 20) + 4), 0, 100);

    const tpl = rng.pick(DYNASTY_CRISIS_DISPUTE_TEMPLATES_V250);
    const msg = fillTemplateV250(tpl, {
      state: st.name,
      city: capCity ? capCity.name.split(' (')[0] : shortNameTh(st),
      house: house ? house.name : 'ราชตระกูล',
      claimantCount: claimants.length,
      claimantA: claimants[0].name,
      claimantB: claimants[1] ? claimants[1].name : claimants[0].name,
      stability: st.stability,
      stageDay: 1,
      year: world.year || 2026
    });
    addChronicle(world, 'DYNASTY', msg, st.id, { personId: claimants[0].npcId, cityId: capCity ? capCity.id : null, subKind: 'CRISIS_DISPUTE' });
    return crisis;
  }

  function stepSuccessionCrisesV250(world, rngInstance = null) {
    if (!world || !world.kinV250 || !Array.isArray(world.kinV250.crises) || world.kinV250.crises.length === 0) return;
    const rng = rngInstance || new SeededRNG((world.seed || 2026) + (world.tick || 0) * 157);
    const active = world.kinV250.crises;

    for (let i = active.length - 1; i >= 0; i--) {
      const cr = active[i];
      const st = world.states && world.states[cr.stateId];
      if (!st) {
        active.splice(i, 1);
        continue;
      }
      const house = world.kinV250.houses[cr.houseId] || Object.values(world.kinV250.houses).find((h) => h.stateId === st.id);
      const capCity = Object.values(world.cities || {}).find((c) => c.stateId === st.id && c.isCapital) || Object.values(world.cities || {}).find((c) => c.stateId === st.id);
      const cA = cr.claimants[0] || { name: 'ผู้ท้าชิงสายหลัก', npcId: null };
      const cB = cr.claimants[1] || cA;

      // Advance by 5 days since stepSuccessionCrisesV250 runs on t % 5 === 2
      cr.stageDay = (cr.stageDay || 0) + 5;

      if (cr.stage === 'DISPUTE') {
        st.stability = clamp(rnd1((st.stability || 70) - 0.4), 5, 100);
        if (capCity) capCity.unrest = clamp(rnd1((capCity.unrest || 20) + 1.5), 0, 100);
        if (st.underground) {
          st.underground.dissidentNetwork = clamp(rnd1((st.underground.dissidentNetwork || 20) + 1.2), 0, 100);
        }
        if (cr.stageDay >= (cr.disputeDuration || 15)) {
          cr.stage = 'COUNCIL';
          cr.stageDay = 0;
          const tpl = rng.pick(DYNASTY_CRISIS_COUNCIL_TEMPLATES_V250);
          const msg = fillTemplateV250(tpl, {
            state: st.name,
            city: capCity ? capCity.name.split(' (')[0] : shortNameTh(st),
            house: house ? house.name : 'ราชตระกูล',
            claimantCount: cr.claimants.length,
            claimantA: cA.name,
            claimantB: cB.name,
            stability: st.stability,
            year: world.year || 2026
          });
          addChronicle(world, 'DYNASTY', msg, st.id, { personId: cA.npcId, cityId: capCity ? capCity.id : null, subKind: 'CRISIS_COUNCIL' });
        } else if (cr.stageDay === 10) {
          const tpl = rng.pick(DYNASTY_CRISIS_DISPUTE_TEMPLATES_V250);
          const msg = fillTemplateV250(tpl, {
            state: st.name,
            city: capCity ? capCity.name.split(' (')[0] : shortNameTh(st),
            house: house ? house.name : 'ราชตระกูล',
            claimantCount: cr.claimants.length,
            claimantA: cA.name,
            claimantB: cB.name,
            stability: st.stability,
            stageDay: cr.stageDay,
            year: world.year || 2026
          });
          addChronicle(world, 'DYNASTY', msg, st.id, { personId: cA.npcId, cityId: capCity ? capCity.id : null, subKind: 'CRISIS_DISPUTE' });
        }
      } else if (cr.stage === 'COUNCIL') {
        if (cr.stageDay >= (cr.councilDuration || 5)) {
          cr.stage = 'RESOLVED';
          const curTick = world.tick || 0;
          const liveClaimants = (cr.claimants || []).filter((cl) => {
            const n = cl && cl.npcId ? world.npcs[cl.npcId] : null;
            return n && n.alive && !n._isDefectorV240 && !((n.imprisonedUntilTick || 0) > curTick);
          });
          const evalPool = liveClaimants.length > 0 ? liveClaimants : cr.claimants;
          let bestClaimant = evalPool[0];
          let bestScore = -999;
          evalPool.forEach((cl) => {
            const npcObj = cl.npcId ? world.npcs[cl.npcId] : null;
            const hObj = cl.houseId ? world.kinV250.houses[cl.houseId] : house;
            const pres = (npcObj && npcObj.prestige) || (hObj && hObj.prestige) || 60;
            const sc = 0.4 * pres + 0.3 * (cl.legitimacy || 50) + 0.3 * (cl.militarySupport || 50) + rng.int(-6, 6);
            if (sc > bestScore) {
              bestScore = sc;
              bestClaimant = cl;
            }
          });

          let winnerNpc = bestClaimant && bestClaimant.npcId ? world.npcs[bestClaimant.npcId] : null;
          if (!winnerNpc || !winnerNpc.alive) {
            winnerNpc = generateContextualNPC(world, rng, { stateId: st.id, age: rng.int(30, 52), positionId: 'HEAD_OF_STATE', track: 'political' });
            if (typeof ensureNPCDeepProfileV170 === 'function') ensureNPCDeepProfileV170(world, winnerNpc, rng);
            if (typeof ensureNPCPowerModelV200 === 'function') ensureNPCPowerModelV200(world, winnerNpc);
            ensureKinV250(world);
          }
          if (winnerNpc.stateId && world.states[winnerNpc.stateId] && world.states[winnerNpc.stateId].positions) {
            const prevPos = world.states[winnerNpc.stateId].positions;
            Object.keys(prevPos).forEach((rk) => {
              if (prevPos[rk] === winnerNpc.id) prevPos[rk] = null;
            });
          }
          if (cr.regentId && cr.regentId !== winnerNpc.id && world.npcs[cr.regentId]) {
            const regentNpc = world.npcs[cr.regentId];
            if (regentNpc.positionId === 'HEAD_OF_STATE') {
              regentNpc.positionId = 'SENIOR_OFFICIAL';
              regentNpc.positionTitle = POSITION_MATRIX.SENIOR_OFFICIAL?.title || 'เจ้าหน้าที่ระดับสูง';
            }
          }
          winnerNpc.stateId = st.id;
          promoteNPC(world, winnerNpc, 'HEAD_OF_STATE', capCity ? capCity.id : null);
          if (!st.positions) st.positions = {};
          st.positions.HEAD_OF_STATE = winnerNpc.id;
          cr.winner = winnerNpc.id;
          // Wave 3: Record victory memory on winner & humiliation/grudge on losing claimants
          if (typeof observeOutcomeV310 === 'function') {
            observeOutcomeV310(world, winnerNpc, {
              actionId: 'dynasty.win_succession',
              success: true,
              memoryType: 'victory',
              importance: 86,
              valueTags: ['glory', 'legacy', 'kin'],
              text: `คว้าชัยชนะในสภาราชวงศ์และขึ้นครองตำแหน่งประมุขแห่ง ${st.name}`
            });
            evalPool.forEach((cl) => {
              const loseNpc = cl && cl.npcId && cl.npcId !== winnerNpc.id ? world.npcs[cl.npcId] : null;
              if (loseNpc && loseNpc.alive) {
                observeOutcomeV310(world, loseNpc, {
                  actionId: 'dynasty.lose_succession',
                  success: false,
                  humiliation: true,
                  memoryType: 'humiliation',
                  importance: 78,
                  actors: [winnerNpc.id],
                  valueTags: ['glory', 'legacy', 'kin'],
                  relationDelta: { warmth: -25, trust: -25, grudge: 36 },
                  text: `พ่ายแพ้ศึกชิงราชบัลลังก์แห่ง ${st.name} ให้แก่ ${winnerNpc.name}`
                });
              }
            });
          }

          // Ensure winner's house in this monarchy becomes ROYAL
          const winHouseKey = (winnerNpc.kinV250 && winnerNpc.kinV250.houseId) || `${st.id}_${winnerNpc.lastName}`;
          if (world.kinV250.houses[winHouseKey]) {
            world.kinV250.houses[winHouseKey].type = 'ROYAL';
            world.kinV250.houses[winHouseKey].headOfHouseId = winnerNpc.id;
            st._royalHouseIdV250 = winHouseKey;
          }

          // Addendum Link 3: if military strongman took over a monarchy, old royal house loses 30 prestige and opens feud
          if (bestClaimant.kind === 'MILITARY_STRONGMAN' && house && house.id !== winHouseKey) {
            house.prestige = clamp((house.prestige || 60) - 30, 5, 100);
            if (world.kinV250.houses[winHouseKey]) {
              addOrEscalateFeudV250(house, world.kinV250.houses[winHouseKey], 55, 'การชิงราชบัลลังก์โดยผู้นำทหาร', world.tick || 0);
            }
          }

          // Partial stability recovery
          st.stability = clamp(rnd1((st.stability || 65) + 0.8), 10, 100);

          // Handle losers
          let loserFateText = 'ยอมรับมติสภาราชวงศ์และถวายสัตย์ปฏิญาณ';
          let mainLoserName = cB && cB.npcId !== winnerNpc.id ? cB.name : (cA.npcId !== winnerNpc.id ? cA.name : 'ฝ่ายผู้ท้าชิงรอง');

          cr.claimants.forEach((cl) => {
            if (cl.npcId === winnerNpc.id) return;
            const loserNpc = cl.npcId ? world.npcs[cl.npcId] : null;
            const roll = rng.next();
            if (roll < 0.40 && loserNpc && loserNpc.alive) {
              // Exiled to a foreign house + feud + createPoliticalExile (Addendum Link 3)
              const lHouse = world.kinV250.houses[cl.houseId] || house;
              const wHouse = world.kinV250.houses[winHouseKey] || house;
              if (lHouse && wHouse && lHouse.id !== wHouse.id) {
                addOrEscalateFeudV250(lHouse, wHouse, 45, `ถูกเนรเทศหลังพ่ายศึกชิงบัลลังก์แก่ ${winnerNpc.name}`, world.tick || 0);
              }
              if (st.regimeCategory === 'Constitutional_Monarchy' && typeof createPoliticalExile === 'function') {
                createPoliticalExile(world, st, loserNpc, { kind: 'DYNASTIC_CLAIMANT' });
              } else {
                const friendlySt = Object.values(world.states).find((s) => s.id !== st.id && !s.isExiled) || st;
                loserNpc.stateId = friendlySt.id;
              }
              loserNpc.grievance = clamp((loserNpc.grievance || 40) + 30, 0, 100);
              loserFateText = 'ถูกเนรเทศไปตั้งเครือข่ายพลัดถิ่นในต่างแดนพร้อมประกาศความแค้นสายเลือด';
            } else if (roll < 0.55 && loserNpc && loserNpc.alive) {
              // 15% armed rebellion or found new state
              loserNpc.grievance = clamp((loserNpc.grievance || 50) + 35, 0, 100);
              loserNpc.secessionDesire = clamp((loserNpc.secessionDesire || 40) + 30, 0, 100);
              if ((loserNpc.personality?.ambition || 60) >= 85 && st.stability < 40) {
                triggerNPCFoundNewState(world, loserNpc);
                loserFateText = 'ประกาศแยกตัวก่อตั้งรัฐกบฏท้าทายอำนาจส่วนกลาง';
              } else {
                triggerArmedRebellion(world, loserNpc);
                loserFateText = 'ปลุกระดมกองกำลังติดอาวุธลุกฮือต่อต้านในภูมิภาค';
              }
            } else {
              loserFateText = 'ได้รับการไกล่เกลี่ยด้วยข้อเสนอสมรสทางการเมืองและตำแหน่งที่ปรึกษา';
            }

            // Foreign claimant backer casus belli & War of Succession hook
            if (cl.kind === 'FOREIGN_CONSORT' && cl.sponsorStateId && world.states[cl.sponsorStateId]) {
              const fSt = world.states[cl.sponsorStateId];
              if (fSt.relations && fSt.relations[st.id]) {
                fSt.relations[st.id].score = clamp((fSt.relations[st.id].score || 50) - 10, 0, 100);
              }
              if (st.relations && st.relations[fSt.id]) {
                st.relations[fSt.id].score = clamp((st.relations[fSt.id].score || 50) - 10, 0, 100);
              }
              const fHead = fSt.positions?.HEAD_OF_STATE ? world.npcs[fSt.positions.HEAD_OF_STATE] : null;
              const fAggr = fHead?.personality?.aggression ?? 60;
              if (fAggr > 65 && rng.chance(0.12)) {
                setDiplomaticStatus(world, fSt.id, st.id, 'War');
                const wTpl = rng.pick(DYNASTY_WAR_OF_SUCCESSION_TEMPLATES_V250);
                const wMsg = fillTemplateV250(wTpl, {
                  sponsor: fSt.name,
                  state: st.name,
                  city: capCity ? capCity.name.split(' (')[0] : shortNameTh(st),
                  sponsorHead: fHead ? fHead.name : `ประมุขแห่ง ${shortNameTh(fSt)}`,
                  aggr: fAggr,
                  consortHouse: world.kinV250.houses[cl.houseId]?.name || 'ราชตระกูลพันธมิตร',
                  winner: winnerNpc.name,
                  year: world.year || 2026
                });
                addChronicle(world, 'DYNASTY', wMsg, st.id, { personId: winnerNpc.id, secondStateId: fSt.id, subKind: 'WAR_OF_SUCCESSION' });
              }
            }
          });

          const rTpl = rng.pick(DYNASTY_CRISIS_RESOLVED_TEMPLATES_V250);
          const rMsg = fillTemplateV250(rTpl, {
            state: st.name,
            city: capCity ? capCity.name.split(' (')[0] : shortNameTh(st),
            house: house ? house.name : 'ราชตระกูล',
            winner: winnerNpc.name,
            loser: mainLoserName,
            loserFate: loserFateText,
            stability: st.stability,
            year: world.year || 2026
          });
          addChronicle(world, 'DYNASTY', rMsg, st.id, { personId: winnerNpc.id, cityId: capCity ? capCity.id : null, subKind: 'CRISIS_RESOLVED' });

          active.splice(i, 1);
          world.kinV250.archiveCrises.unshift(cr);
          if (world.kinV250.archiveCrises.length > 30) world.kinV250.archiveCrises.length = 30;
        }
      }
    }
  }


  // -------------------------------------------------------------------------
  // T5.3 YEARLY KIN LIFECYCLE, MARRIAGES, FEUDS & PUBLIC API
  // -------------------------------------------------------------------------
  function executeMarriageBetweenNpcsV250(world, npcA, npcB, rngInstance = null) {
    if (!world.kinV250) ensureKinV250(world);
    const rng = rngInstance || new SeededRNG((world.seed || 2026) + (world.tick || 0) * 31 + hashStr(npcA.id + npcB.id));
    const houseA = world.kinV250.houses[npcA.kinV250?.houseId] || Object.values(world.kinV250.houses).find((h) => h.stateId === npcA.stateId);
    const houseB = world.kinV250.houses[npcB.kinV250?.houseId] || Object.values(world.kinV250.houses).find((h) => h.stateId === npcB.stateId);
    const stA = world.states[npcA.stateId];
    const stB = world.states[npcB.stateId];

    if (!npcA.family) npcA.family = { married: false, spouseName: null, childrenCount: 0 };
    if (!npcB.family) npcB.family = { married: false, spouseName: null, childrenCount: 0 };
    npcA.family.married = true;
    npcA.family.spouseName = npcB.name;
    npcB.family.married = true;
    npcB.family.spouseName = npcA.name;

    npcA.kinV250.spouse = {
      name: npcB.name,
      originHouseName: houseB ? houseB.name : `ตระกูล${npcB.lastName}`,
      originStateId: npcB.stateId,
      alive: true,
      age: npcB.age,
      npcId: npcB.id
    };
    npcB.kinV250.spouse = {
      name: npcA.name,
      originHouseName: houseA ? houseA.name : `ตระกูล${npcA.lastName}`,
      originStateId: npcA.stateId,
      alive: true,
      age: npcA.age,
      npcId: npcA.id
    };

    addOrUpdateNPCRelationship(world, npcA, npcB, 'family', 85, `คู่สมรสตามพันธะตระกูล (${world.year || 2026})`);
    addOrUpdateNPCRelationship(world, npcB, npcA, 'family', 85, `คู่สมรสตามพันธะตระกูล (${world.year || 2026})`);

    const isCrossState = npcA.stateId !== npcB.stateId;
    const capCity = getCapCityOfStateV250(world, npcA.stateId);

    if (!isCrossState) {
      if (houseA && houseB && houseA.id !== houseB.id) {
        addOrBoostHouseAllianceV250(houseA, houseB, 30);
      }
      const tpl = rng.pick(DYNASTY_DOMESTIC_MARRIAGE_TEMPLATES_V250);
      const msg = fillTemplateV250(tpl, {
        state: stA ? stA.name : npcA.stateId,
        city: capCity ? capCity.name.split(' (')[0] : npcA.stateId,
        groom: npcA.name,
        bride: npcB.name,
        houseA: houseA ? houseA.name : `ตระกูล${npcA.lastName}`,
        houseB: houseB ? houseB.name : `ตระกูล${npcB.lastName}`,
        prestigeA: houseA ? Math.round(houseA.prestige) : 65,
        prestigeB: houseB ? Math.round(houseB.prestige) : 65,
        wealth: ((houseA ? houseA.wealthM : 40) + (houseB ? houseB.wealthM : 40)).toFixed(1),
        year: world.year || 2026
      });
      addChronicle(world, 'DYNASTY', msg, npcA.stateId, { personId: npcA.id, cityId: capCity ? capCity.id : null, subKind: 'DOMESTIC_POLITICAL_MARRIAGE' });
      if (houseA) addHouseHistoryV250(houseA, world.year || 2026, `สมรสการเมืองระหว่าง ${npcA.name} กับ ${npcB.name} (${houseB ? houseB.name : ''})`);
      if (houseB && houseB !== houseA) addHouseHistoryV250(houseB, world.year || 2026, `สมรสการเมืองระหว่าง ${npcB.name} กับ ${npcA.name} (${houseA ? houseA.name : ''})`);
    } else if (stA && stB) {
      if (houseA && houseB) {
        addOrBoostHouseAllianceV250(houseA, houseB, 35);
      }
      if (!stA.relations) stA.relations = {};
      if (!stB.relations) stB.relations = {};
      if (!stA.relations[stB.id]) stA.relations[stB.id] = { status: 'Peace', score: 55 };
      if (!stB.relations[stA.id]) stB.relations[stA.id] = { status: 'Peace', score: 55 };
      const curStatus = stA.relations[stB.id].status;
      const isPeaceMarriage = curStatus === 'Hostile' || curStatus === 'Truce';
      const relGain = isPeaceMarriage ? 10 : 5;
      stA.relations[stB.id].score = clamp((stA.relations[stB.id].score || 55) + relGain, 0, 100);
      stB.relations[stA.id].score = stA.relations[stB.id].score;
      if (isPeaceMarriage) {
        if (stA.trustV230 !== undefined) stA.trustV230 = clamp((stA.trustV230 || 70) + 2, 0, 100);
        if (stB.trustV230 !== undefined) stB.trustV230 = clamp((stB.trustV230 || 70) + 2, 0, 100);
        if (curStatus === 'Hostile' && stA.relations[stB.id].score >= 45) {
          stA.relations[stB.id].status = 'Peace';
          stB.relations[stA.id].status = 'Peace';
        }
      }

      // Addendum Link 4: marriage between members of two states in the same alliance raises alliance cohesion (+3)
      (world.alliances || []).forEach((al) => {
        if (Array.isArray(al.members) && al.members.includes(stA.id) && al.members.includes(stB.id)) {
          al.cohesion = clamp((al.cohesion || 80) + 3, 25, 99);
        }
      });

      // Addendum Link 5: royal wedding gives a one-off commerce/tourism bonus to capital city (economy +1% relative for 30 days)
      if (capCity) {
        capCity.economy = clamp(rnd1((capCity.economy || 80) * 1.01), 20, 100);
        capCity._royalBonusUntilTickV250 = (world.tick || 0) + 30;
      }

      // Claim on the other throne when groom/bride's house is ROYAL (legitimacy 25)
      if (houseA && houseA.type === 'ROYAL' && houseB) {
        if (!Array.isArray(houseB.claims)) houseB.claims = [];
        if (!houseB.claims.some((cl) => cl.stateId === stA.id)) {
          houseB.claims.push({ stateId: stA.id, legitimacy: 25, via: npcA.id });
        }
      }
      if (houseB && houseB.type === 'ROYAL' && houseA) {
        if (!Array.isArray(houseA.claims)) houseA.claims = [];
        if (!houseA.claims.some((cl) => cl.stateId === stB.id)) {
          houseA.claims.push({ stateId: stB.id, legitimacy: 25, via: npcB.id });
        }
      }

      const headA = stA.positions?.HEAD_OF_STATE ? world.npcs[stA.positions.HEAD_OF_STATE] : null;
      const headB = stB.positions?.HEAD_OF_STATE ? world.npcs[stB.positions.HEAD_OF_STATE] : null;
      const giftM = rng.int(12, 65);
      const tpl = rng.pick(DYNASTY_ROYAL_WEDDING_TEMPLATES_V250);
      const msg = fillTemplateV250(tpl, {
        stateA: stA.name,
        stateB: stB.name,
        city: capCity ? capCity.name.split(' (')[0] : shortNameTh(stA),
        groom: npcA.name,
        bride: npcB.name,
        houseA: houseA ? houseA.name : `ตระกูล${npcA.lastName}`,
        houseB: houseB ? houseB.name : `ตระกูล${npcB.lastName}`,
        headA: headA ? headA.name : `ผู้นำ ${shortNameTh(stA)}`,
        headB: headB ? headB.name : `ผู้นำ ${shortNameTh(stB)}`,
        giftM,
        relGain,
        relScore: stA.relations[stB.id].score,
        year: world.year || 2026
      });
      addChronicle(world, 'DYNASTY', msg, stA.id, { personId: npcA.id, secondStateId: stB.id, cityId: capCity ? capCity.id : null, subKind: 'ROYAL_WEDDING' });
      if (houseA) addHouseHistoryV250(houseA, world.year || 2026, `อภิเษกสมรสข้ามรัฐระหว่าง ${npcA.name} กับ ${npcB.name} แห่ง ${shortNameTh(stB)}`);
      if (houseB) addHouseHistoryV250(houseB, world.year || 2026, `อภิเษกสมรสข้ามรัฐระหว่าง ${npcB.name} กับ ${npcA.name} แห่ง ${shortNameTh(stA)}`);
    }

    const marRec = {
      id: 'MAR_' + (++world.kinV250.nextId),
      year: world.year || 2026,
      tick: world.tick || 0,
      npcAId: npcA.id,
      npcBId: npcB.id,
      spouseName: npcB.name,
      houseAId: houseA ? houseA.id : null,
      houseBId: houseB ? houseB.id : null,
      stateAId: npcA.stateId,
      stateBId: npcB.stateId,
      isRoyal: Boolean((houseA && houseA.type === 'ROYAL') || (houseB && houseB.type === 'ROYAL')),
      kind: isCrossState ? 'CROSS_STATE' : 'DOMESTIC_POLITICAL'
    };
    world.kinV250.marriages.unshift(marRec);
    if (world.kinV250.marriages.length > 150) world.kinV250.marriages.length = 150; // cap 150
    return marRec;
  }

  function runAnnualKinCycleV250(world, rngInstance = null) {
    if (!world || !world.states) return;
    if (!world.kinV250 || !world.kinV250._graphBuilt) ensureKinV250(world);
    const sameTickRepeat = !rngInstance && world._lastKinCycleTickV250 === world.tick;
    world._lastKinCycleTickV250 = world.tick;
    if (!sameTickRepeat) capStateAliveNpcsV250(world, 90);
    const rng = rngInstance || new SeededRNG((world.seed || 2026) + (world.year || 2026) * 9973 + (world.tick || 0));

    const aliveNpcs = [];
    const aliveCountByState = {};
    const shuffledNpcIdsKin = getShuffledIds(world.npcs, world.seed, world.year || world.tick, 'kin_annual');
    for (let idx = 0; idx < shuffledNpcIdsKin.length; idx++) {
      const n = world.npcs[shuffledNpcIdsKin[idx]];
      if (n && n.alive) {
        aliveNpcs.push(n);
        aliveCountByState[n.stateId] = (aliveCountByState[n.stateId] || 0) + 1;
      }
    }
    const conversionsByState = {};
    world._lastDebutNpcsV260 = [];

    // 1. Children infant mortality (<5, p=0.006/yr) & Spouse aging/death (age >= 70, p = (age-68)*0.04)
    aliveNpcs.forEach((npc) => {
      const k = npc.kinV250;
      if (!k || ((!k.children || k.children.length === 0) && !k.spouse)) return;
      const children = npc.kinV250.children || [];
      children.forEach((ch) => {
        if (ch.npcId && world.npcs[ch.npcId]) {
          ch.alive = !!world.npcs[ch.npcId].alive;
        } else if (ch.alive) {
          const cAge = (world.year || 2026) - (ch.birthYear || 2026);
          if (cAge >= 0 && cAge < 5 && rng.chance(0.006)) {
            ch.alive = false;
          }
        }
      });

      const sp = npc.kinV250.spouse;
      if (sp && sp.alive) {
        if (sp.npcId && world.npcs[sp.npcId]) {
          sp.alive = !!world.npcs[sp.npcId].alive;
          sp.age = world.npcs[sp.npcId].age;
          if (!sp.alive && npc.family) npc.family.married = false;
        } else {
          sp.age = (sp.age || npc.age) + 1;
          if (sp.age >= 70 && rng.chance((sp.age - 68) * 0.04)) {
            sp.alive = false;
            if (npc.family) npc.family.married = false;
            npc.wealthM = rnd1((npc.wealthM || 10) + 4);
          }
        }
      }
    });

    // 2. Births: alive married NPC aged 24-44 with < 3 children: p = 0.16/yr (0.10 if age >= 38)
    let birthStoriesLogged = 0;
    let debutStoriesLogged = 0;
    let totalDebutsThisYear = 0;
    aliveNpcs.forEach((npc) => {
      if (!npc.alive || !npc.kinV250) return;
      if (!npc.family || !npc.family.married) return;
      if (npc.age < 24 || npc.age > 44) return;
      const chArr = npc.kinV250.children || [];
      let aliveKidsLen = 0;
      for (let k = 0; k < chArr.length; k++) { if (chArr[k].alive) aliveKidsLen++; }
      if (aliveKidsLen >= 3) return;
      const pBirth = npc.age >= 38 ? 0.10 : 0.16;
      if (!rng.chance(pBirth)) return;

      const g = rng.chance(0.52) ? 'M' : 'F';
      const cFirst = pickFirstNameV250(world, npc.stateId, g, rng);
      const childRec = {
        id: 'CHD_' + (++world.kinV250.nextId),
        name: `${cFirst} ${npc.lastName}`,
        gender: g,
        birthYear: world.year || 2026,
        alive: true,
        talent: clamp(Math.round(((npc.intelligence || 65) + (npc.meritScore || 60)) * 0.5 + rng.int(-12, 12)), 20, 99),
        ambition: clamp(Math.round((npc.personality?.ambition || 60) + rng.int(-12, 12)), 15, 99),
        npcId: null,
        inheritedM: 0
      };
      npc.kinV250.children.push(childRec);
      npc.family.childrenCount = aliveKidsLen + 1;

      // Also sync to spouse NPC if real NPC
      const spNpc = npc.kinV250.spouse?.npcId ? world.npcs[npc.kinV250.spouse.npcId] : null;
      if (spNpc && spNpc.alive && spNpc.kinV250 && !spNpc.kinV250.children.some((c) => c.id === childRec.id)) {
        spNpc.kinV250.children.push(childRec);
        if (spNpc.family) spNpc.family.childrenCount = spNpc.kinV250.children.filter((c) => c.alive).length;
      }

      const house = world.kinV250.houses[npc.kinV250.houseId];
      if (birthStoriesLogged < 1 && house && (house.type === 'ROYAL' || ((house.type === 'POLITICAL' || house.type === 'MILITARY') && (house.prestige || 50) >= 60))) {
        birthStoriesLogged++;
        const st = world.states[npc.stateId];
        const capCity = getCapCityOfStateV250(world, npc.stateId);
        const linePos = house.type === 'ROYAL' ? Math.max(1, aliveKidsLen + 1) : (aliveKidsLen + 1);
        const tpl = rng.pick(DYNASTY_BIRTH_TEMPLATES_V250);
        const msg = fillTemplateV250(tpl, {
          house: house.name,
          state: st ? st.name : npc.stateId,
          city: capCity ? capCity.name.split(' (')[0] : npc.stateId,
          child: childRec.name,
          parent: npc.name,
          spouse: npc.kinV250.spouse ? npc.kinV250.spouse.name : (npc.family.spouseName || 'คู่สมรส'),
          prestige: Math.round(house.prestige || 65),
          wealth: (house.wealthM || 50).toFixed(1),
          talent: childRec.talent,
          ambition: childRec.ambition,
          linePos,
          year: world.year || 2026
        });
        addChronicle(world, 'DYNASTY', msg, npc.stateId, { personId: npc.id, cityId: capCity ? capCity.id : null, subKind: 'BIRTH_OF_HEIR' });
      }
    });

    // 3. Coming of age: child turning 22 in a house with prestige >= 55 or type ROYAL/POLITICAL (parent stage >= 5)
    aliveNpcs.forEach((parent) => {
      if (totalDebutsThisYear >= 2 || !parent.alive || !parent.kinV250 || !parent.kinV250.children || parent.kinV250.children.length === 0) return;
      const house = world.kinV250.houses[parent.kinV250.houseId];
      if (!house) return;
      const qualifiesHouse = (house.prestige || 50) >= 55 || ((house.type === 'ROYAL' || house.type === 'POLITICAL') && (parent.stage || 3) >= 5);
      if (!qualifiesHouse) return;

      const stId = parent.stateId;
      if (!world.states[stId] || world.states[stId].isExiled) return;

      (parent.kinV250.children || []).forEach((ch) => {
        if (!ch.alive || ch.npcId) return;
        const cAge = (world.year || 2026) - (ch.birthYear || 2026);
        if (cAge !== 22) return;
        if (totalDebutsThisYear >= 2) return;
        if ((conversionsByState[stId] || 0) >= 3) return;
        if ((aliveCountByState[stId] || 0) >= 90) return;
        totalDebutsThisYear++;

        const chosenTrack = rng.chance(0.60) ? (parent.track || 'political') : rng.pick(['military', 'political', 'civilian', 'business']);
        const capC = getCapCityOfStateV250(world, stId);
        const newNpc = generateContextualNPC(world, rng, {
          stateId: stId,
          homeCityId: parent.homeCityId || (capC ? capC.id : null),
          assignedNodeId: parent.assignedNodeId || (capC ? capC.id : null),
          age: 22,
          gender: ch.gender || 'M',
          positionId: 'JUNIOR_OFFICER',
          track: chosenTrack
        });
        const firstPart = (ch.name && ch.name.split(' ')[0]) || newNpc.firstName;
        newNpc.firstName = firstPart;
        newNpc.lastName = parent.lastName;
        newNpc.name = `${firstPart} ${parent.lastName}`;
        newNpc.age = 22;
        newNpc.birthYear = (world.year || 2026) - 22;
        newNpc.meritScore = clamp((newNpc.meritScore || 50) + 8, 10, 99);
        newNpc.reputation = clamp((newNpc.reputation || 50) + 5, 10, 99);
        newNpc.wealthM = rnd1((newNpc.wealthM || 5) + (ch.inheritedM || 0));
        if (rng.chance(0.40) && parent.personality && parent.personality.ideology && newNpc.personality) {
          newNpc.personality.ideology = parent.personality.ideology;
        }
        newNpc.kinV250 = {
          houseId: house.id,
          fatherId: parent.id,
          motherName: parent.gender === 'F' ? parent.name : (parent.kinV250.spouse?.name || `มารดาแห่ง${house.name}`),
          spouse: null,
          children: [],
          siblingIds: [],
          generation: (parent.kinV250.generation || 0) + 1,
          role: 'MEMBER',
          _bootstrapped: true
        };

        // Link siblings
        (parent.kinV250.children || []).forEach((otherCh) => {
          if (otherCh.npcId && otherCh.npcId !== newNpc.id && world.npcs[otherCh.npcId]) {
            const sib = world.npcs[otherCh.npcId];
            if (!newNpc.kinV250.siblingIds.includes(sib.id)) newNpc.kinV250.siblingIds.push(sib.id);
            if (sib.kinV250 && !sib.kinV250.siblingIds.includes(newNpc.id)) sib.kinV250.siblingIds.push(newNpc.id);
            addOrUpdateNPCRelationship(world, newNpc, sib, 'family', 68, `พี่น้องร่วมสายเลือดใน${house.name}`);
            addOrUpdateNPCRelationship(world, sib, newNpc, 'family', 68, `พี่น้องร่วมสายเลือดใน${house.name}`);
          }
        });

        ch.npcId = newNpc.id;
        ch.name = newNpc.name;
        if (world._lastDebutNpcsV260) world._lastDebutNpcsV260.push(newNpc.id);
        if (!house.memberIds.includes(newNpc.id)) house.memberIds.push(newNpc.id);

        if (typeof ensureNPCDeepProfileV170 === 'function') ensureNPCDeepProfileV170(world, newNpc, rng);
        if (typeof ensureNPCPowerModelV200 === 'function') ensureNPCPowerModelV200(world, newNpc);

        addOrUpdateNPCRelationship(world, newNpc, parent, 'family', 70, `ทายาทสายตรงของ ${parent.name} (${house.name})`);
        addOrUpdateNPCRelationship(world, parent, newNpc, 'family', 70, `บิดา/มารดาของ ${newNpc.name} (${house.name})`);
        const spNpc = parent.kinV250.spouse?.npcId ? world.npcs[parent.kinV250.spouse.npcId] : null;
        if (spNpc && spNpc.alive) {
          addOrUpdateNPCRelationship(world, newNpc, spNpc, 'family', 70, `ทายาทสายตรงของ ${spNpc.name}`);
          addOrUpdateNPCRelationship(world, spNpc, newNpc, 'family', 70, `บิดา/มารดาของ ${newNpc.name}`);
        }

        recordNPCMemory(newNpc, world.year || 2026, `บรรลุนิติภาวะวัย 22 ปี ก้าวเข้าสู่สายงาน ${chosenTrack} ในฐานะทายาทแห่ง${house.name}`);
        if (typeof recordNPCMemory20 === 'function') {
          recordNPCMemory20(newNpc, world.year || 2026, 'family', `เปิดตัวเข้าสู่วงการสาย ${chosenTrack} ด้วยบารมีของ${house.name}`, 80, `person:${parent.id}`);
        }

        conversionsByState[stId] = (conversionsByState[stId] || 0) + 1;
        aliveCountByState[stId] = (aliveCountByState[stId] || 0) + 1;

        if (debutStoriesLogged < 1) {
          debutStoriesLogged++;
          const st = world.states[stId];
          const capCity = getCapCityOfStateV250(world, stId);
          const tpl = rng.pick(DYNASTY_COMING_OF_AGE_TEMPLATES_V250);
          const msg = fillTemplateV250(tpl, {
            child: newNpc.name,
            parent: parent.name,
            house: house.name,
            state: st ? st.name : stId,
            city: capCity ? capCity.name.split(' (')[0] : stId,
            track: chosenTrack,
            prestige: Math.round(house.prestige || 65),
            wealth: (house.wealthM || 50).toFixed(1),
            merit: newNpc.meritScore,
            year: world.year || 2026
          });
          addChronicle(world, 'DYNASTY', msg, stId, { personId: newNpc.id, cityId: capCity ? capCity.id : null, subKind: 'COMING_OF_AGE_DEBUT' });
        }
      });
    });

    // 4. Dynastic marriages: unmarried NPC aged 24-45 of ROYAL or POLITICAL house with prestige >= 55
    const marriageCands = aliveNpcs.filter((n) => {
      if (!n || !n.alive || n.retired) return false;
      if (n.family && n.family.married) return false;
      if (n.age < 24 || n.age > 45) return false;
      const h = n.kinV250 && world.kinV250.houses[n.kinV250.houseId];
      if (!h) return false;
      return (h.type === 'ROYAL' || h.type === 'POLITICAL') && (h.prestige || 50) >= 55;
    });

    let crossStateMarriagesThisYear = 0;
    let domesticMarriagesThisYear = 0;
    for (let i = 0; i < marriageCands.length; i++) {
      if (domesticMarriagesThisYear >= 1 && crossStateMarriagesThisYear >= 1) break;
      const npcA = marriageCands[i];
      if (!npcA.alive || (npcA.family && npcA.family.married)) continue;
      const houseA = world.kinV250.houses[npcA.kinV250.houseId];
      if (!houseA) continue;

      // a) Domestic political marriage: p = 0.06/yr
      if (domesticMarriagesThisYear < 1 && rng.chance(0.06)) {
        const partner = marriageCands.find((n) => {
          if (!n.alive || n.id === npcA.id || (n.family && n.family.married)) return false;
          if (n.stateId !== npcA.stateId) return false;
          if (n.kinV250.houseId === houseA.id) return false;
          const hB = world.kinV250.houses[n.kinV250.houseId];
          return hB && Math.abs((hB.prestige || 55) - (houseA.prestige || 55)) <= 25;
        });
        if (partner) {
          executeMarriageBetweenNpcsV250(world, npcA, partner, rng);
          domesticMarriagesThisYear++;
          continue;
        }
      }

      // b) Cross-state alliance/peace marriage: p = 0.04/yr (cap 2/yr worldwide, 4 if Hostile/Truce)
      if (crossStateMarriagesThisYear < 1 && rng.chance(0.04)) {
        const stA = world.states[npcA.stateId];
        if (!stA) continue;
        const partner = marriageCands.find((n) => {
          if (!n.alive || n.id === npcA.id || (n.family && n.family.married)) return false;
          if (n.stateId === npcA.stateId) return false;
          const rel = stA.relations && stA.relations[n.stateId];
          const score = rel ? rel.score : 50;
          const isHostileOrTruce = rel && (rel.status === 'Hostile' || rel.status === 'Truce');
          if (crossStateMarriagesThisYear >= 2 && !isHostileOrTruce) return false;
          return score >= 55 || isHostileOrTruce;
        });
        if (partner) {
          executeMarriageBetweenNpcsV250(world, npcA, partner, rng);
          crossStateMarriagesThisYear++;
        }
      }
    }

    // 6. House metrics refreshed yearly
    if (sameTickRepeat) return;
    world.kinV250._keepExtinctHouses = true;
    let fallLogsThisYear = 0;
    let riseLogsThisYear = 0;
    const housesList = world.kinV250._housesArr || (Object.defineProperty(world.kinV250, '_housesArr', { value: Object.values(world.kinV250.houses), enumerable: false, writable: true, configurable: true }), world.kinV250._housesArr);
    const yrMod = (world.year || 2026) & 7;
    for (let hIdx = 0; hIdx < housesList.length; hIdx++) {
      const house = housesList[hIdx];
      const mIds = house.memberIds || [];
      if (mIds.length === 1 && house.type !== 'ROYAL' && ((hIdx & 7) !== yrMod)) {
        const singleNpc = world.npcs[mIds[0]];
        if (singleNpc && singleNpc.alive) continue;
      }
      let aliveCount = 0;
      let highStageAuthSum = 0;
      let wealthSum = 0;
      let hasHeadRole = false;
      for (let mIdx = 0; mIdx < mIds.length; mIdx++) {
        const n = world.npcs[mIds[mIdx]];
        if (n && n.alive) {
          mIds[aliveCount++] = n.id;
          if ((n.stage || 1) >= 5) highStageAuthSum += (n.authority || 55);
          if (n.positionId === 'HEAD_OF_STATE' || n.positionId === 'PRIME_MINISTER') hasHeadRole = true;
          wealthSum += (n.wealthM || 5);
        }
      }
      mIds.length = aliveCount;

      if (aliveCount === 0) {
        if (!house.extinct) {
          house.extinct = true;
          house.prestige = 0;
          house.wealthM = 0;
          if (fallLogsThisYear < 1) {
            fallLogsThisYear++;
            const st = world.states[house.stateId];
            const capCity = getCapCityOfStateV250(world, house.stateId);
            const tpl = rng.pick(DYNASTY_HOUSE_FALL_TEMPLATES_V250);
            const msg = fillTemplateV250(tpl, {
              house: house.name,
              state: st ? st.name : house.stateId,
              city: capCity ? capCity.name.split(' (')[0] : house.stateId,
              year: world.year || 2026
            });
            addChronicle(world, 'DYNASTY', msg, house.stateId, { cityId: capCity ? capCity.id : null, subKind: 'HOUSE_FALL' });
          }
        }
        continue;
      }

      house.extinct = false;
      const roleBonus = (house.type === 'ROYAL' ? 8 : 2) + (hasHeadRole ? 6 : 0);
      const newPrestige = clamp(Math.round((house.prestige || 50) * 0.9 + 0.6 * (highStageAuthSum / aliveCount) + roleBonus), 5, 100);

      if (house.minPrestige10Yr === undefined || newPrestige < house.minPrestige10Yr) {
        house.minPrestige10Yr = Math.min(house.prestige || 50, newPrestige);
      }
      const gain = newPrestige - (house.minPrestige10Yr || 50);
      if (riseLogsThisYear < 1 && gain >= 25 && (world.year || 2026) - (house._lastRiseLoggedYear || 0) >= 10) {
        riseLogsThisYear++;
        house._lastRiseLoggedYear = world.year || 2026;
        house.minPrestige10Yr = newPrestige;
        const st = world.states[house.stateId];
        const capCity = getCapCityOfStateV250(world, house.stateId);
        const tpl = rng.pick(DYNASTY_HOUSE_RISE_TEMPLATES_V250);
        const msg = fillTemplateV250(tpl, {
          house: house.name,
          state: st ? st.name : house.stateId,
          city: capCity ? capCity.name.split(' (')[0] : house.stateId,
          gain: Math.round(gain),
          prestige: newPrestige,
          wealth: wealthSum.toFixed(1),
          members: aliveCount,
          year: world.year || 2026
        });
        addChronicle(world, 'DYNASTY', msg, house.stateId, { personId: house.headOfHouseId, cityId: capCity ? capCity.id : null, subKind: 'HOUSE_RISE' });
      }

      house.prestige = newPrestige;
      house.wealthM = Math.round(wealthSum * 10) / 10;
      if (world.dynasties && world.dynasties[house.id]) {
        const d = world.dynasties[house.id];
        d.membersCount = aliveCount;
        d.prestige = newPrestige;
        d.wealthM = house.wealthM;
      }
    }
  }

  // -------------------------------------------------------------------------
  // T5.5 FEUDS, BLOOD FEUDS & RECONCILIATION (Monthly t % 30 === 17)
  // -------------------------------------------------------------------------
  function triggerBloodFeudV250(world, victimNpc, culpritStateId = null, culpritNpcId = null, causeText = 'การลอบสังหารและประทุษร้ายคนในตระกูล', rngInstance = null) {
    if (!world || !victimNpc) return null;
    ensureKinV250(world);
    const rng = rngInstance || new SeededRNG((world.seed || 2026) + (world.tick || 0) * 43 + hashStr(victimNpc.id));
    const houseA = (victimNpc.kinV250 && world.kinV250.houses[victimNpc.kinV250.houseId]) || Object.values(world.kinV250.houses).find((h) => h.stateId === victimNpc.stateId);
    if (!houseA) return null;

    let houseB = null;
    let targetNpc = culpritNpcId ? world.npcs[culpritNpcId] : null;
    if (targetNpc && targetNpc.kinV250 && world.kinV250.houses[targetNpc.kinV250.houseId] && targetNpc.kinV250.houseId !== houseA.id) {
      houseB = world.kinV250.houses[targetNpc.kinV250.houseId];
    } else if (culpritStateId && world.states[culpritStateId]) {
      const cSt = world.states[culpritStateId];
      const cHead = cSt.positions?.HEAD_OF_STATE ? world.npcs[cSt.positions.HEAD_OF_STATE] : null;
      if (cHead && cHead.kinV250 && world.kinV250.houses[cHead.kinV250.houseId] && cHead.kinV250.houseId !== houseA.id) {
        houseB = world.kinV250.houses[cHead.kinV250.houseId];
        targetNpc = cHead;
      }
    }
    if (!houseB) {
      houseB = Object.values(world.kinV250.houses)
        .filter((h) => h.stateId === victimNpc.stateId && h.id !== houseA.id && (h.memberIds || []).some((id) => world.npcs[id]?.alive))
        .sort((a, b) => (b.prestige || 0) - (a.prestige || 0))[0] ||
        Object.values(world.kinV250.houses).find((h) => h.id !== houseA.id);
    }
    if (!houseB) return null;
    if (!targetNpc || !targetNpc.alive) {
      targetNpc = (houseB.headOfHouseId && world.npcs[houseB.headOfHouseId]) || (houseB.memberIds || []).map((id) => world.npcs[id]).find((n) => n && n.alive) || null;
    }

    const res = addOrEscalateFeudV250(houseA, houseB, 55, causeText, world.tick || 0);
    const feud = res ? res.feud : null;

    // Adult kin in houseA may launch a REVENGE assassination plot (25% chance when startAssassinationPlotV240 exists)
    const adultKin = (houseA.memberIds || [])
      .map((id) => world.npcs[id])
      .find((n) => n && n.alive && n.id !== victimNpc.id && (n.age || 30) >= 18);

    const startPlotFn = getSoftLinkFnV250('startAssassinationPlotV240', typeof startAssassinationPlotV240 === 'function' ? startAssassinationPlotV240 : undefined);
    if (adultKin && targetNpc && targetNpc.alive && typeof startPlotFn === 'function' && rng.chance(0.25)) {
      startPlotFn(world, {
        sponsorId: null,
        plannerId: adultKin.id,
        targetId: targetNpc.id,
        kind: 'REVENGE'
      });
      const st = world.states[victimNpc.stateId];
      const capCity = Object.values(world.cities || {}).find((c) => c.stateId === victimNpc.stateId && c.isCapital) || Object.values(world.cities || {}).find((c) => c.stateId === victimNpc.stateId);
      const tpl = rng.pick(DYNASTY_REVENGE_TEMPLATES_V250);
      const msg = fillTemplateV250(tpl, {
        avenger: adultKin.name,
        houseA: houseA.name,
        state: st ? st.name : victimNpc.stateId,
        city: capCity ? capCity.name.split(' (')[0] : victimNpc.stateId,
        target: targetNpc.name,
        intensity: feud ? feud.intensity : 75,
        year: world.year || 2026
      });
      addChronicle(world, 'DYNASTY', msg, victimNpc.stateId, { personId: adultKin.id, cityId: capCity ? capCity.id : null, subKind: 'REVENGE' });
    }
    return feud;
  }

  function runMonthlyFeudCycleV250(world, rngInstance = null) {
    if (!world || !world.states) return;
    ensureKinV250(world);
    const rng = rngInstance || new SeededRNG((world.seed || 2026) + (world.tick || 0) * 541);
    const curTick = world.tick || 0;

    // Group active houses by state
    const housesByState = {};
    Object.values(world.kinV250.houses).forEach((h) => {
      if (h.extinct || !(h.memberIds || []).some((id) => world.npcs[id]?.alive)) return;
      if (!housesByState[h.stateId]) housesByState[h.stateId] = [];
      housesByState[h.stateId].push(h);
    });

    // a) Rivalry feuds: for each state process <= 6 random houses
    Object.keys(housesByState).forEach((stateId) => {
      const st = world.states[stateId];
      if (!st || st.isExiled) return;
      const list = housesByState[stateId];
      if (list.length < 2) return;
      const sampleCount = Math.min(6, list.length);
      const sampled = [];
      for (let k = 0; k < sampleCount; k++) {
        const pickH = list[(k + rng.int(0, list.length - 1)) % list.length];
        if (!sampled.includes(pickH)) sampled.push(pickH);
      }

      for (let i = 0; i < sampled.length; i++) {
        for (let j = i + 1; j < sampled.length; j++) {
          const hA = sampled[i];
          const hB = sampled[j];
          const memA = (hA.memberIds || []).map((id) => world.npcs[id]).find((n) => n && n.alive && (n.stage || 1) >= 6);
          const memB = (hB.memberIds || []).map((id) => world.npcs[id]).find((n) => n && n.alive && (n.stage || 1) >= 6);
          if (memA && memB && memA.faction !== memB.faction && rng.chance(0.05)) {
            const delta = rng.int(8, 20);
            const res = addOrEscalateFeudV250(hA, hB, delta, `การแย่งชิงอำนาจระหว่างขั้ว ${memA.faction} และ ${memB.faction}`, curTick);
            if (res && res.feud) {
              const capCity = Object.values(world.cities || {}).find((c) => c.stateId === stateId && c.isCapital) || Object.values(world.cities || {}).find((c) => c.stateId === stateId);
              if (res.isNew) {
                const tpl = rng.pick(DYNASTY_FEUD_START_TEMPLATES_V250);
                const msg = fillTemplateV250(tpl, {
                  state: st.name,
                  city: capCity ? capCity.name.split(' (')[0] : shortNameTh(st),
                  houseA: hA.name,
                  houseB: hB.name,
                  headA: memA.name,
                  headB: memB.name,
                  intensity: res.feud.intensity,
                  year: world.year || 2026
                });
                addChronicle(world, 'DYNASTY', msg, stateId, { personId: memA.id, cityId: capCity ? capCity.id : null, subKind: 'FEUD_START' });
              } else if (res.feud.intensity >= 70) {
                addOrUpdateNPCRelationship(world, memA, memB, 'rival', -55, `คู่แค้นตระกูล ${hA.name} vs ${hB.name}`);
                addOrUpdateNPCRelationship(world, memB, memA, 'rival', -55, `คู่แค้นตระกูล ${hB.name} vs ${hA.name}`);
                addOrBoostHouseAllianceV250(hA, hB, -20);
                const tpl = rng.pick(DYNASTY_FEUD_ESCALATION_TEMPLATES_V250);
                const msg = fillTemplateV250(tpl, {
                  state: st.name,
                  city: capCity ? capCity.name.split(' (')[0] : shortNameTh(st),
                  houseA: hA.name,
                  houseB: hB.name,
                  headA: memA.name,
                  headB: memB.name,
                  intensity: res.feud.intensity,
                  year: world.year || 2026
                });
                addChronicle(world, 'DYNASTY', msg, stateId, { personId: memA.id, cityId: capCity ? capCity.id : null, subKind: 'FEUD_ESCALATION' });
              }
            }
          }
        }
      }
    });

    // Decay feuds 2/month & c) Reconciliation: 4% per month for feuds >= 1 year old (360 ticks)
    const processedPairs = new Set();
    Object.values(world.kinV250.houses).forEach((hA) => {
      if (!Array.isArray(hA.feuds) || hA.feuds.length === 0) return;
      for (let idx = hA.feuds.length - 1; idx >= 0; idx--) {
        const f = hA.feuds[idx];
        const hB = world.kinV250.houses[f.houseId];
        if (!hB) {
          hA.feuds.splice(idx, 1);
          continue;
        }
        const pairKey = hA.id < hB.id ? `${hA.id}|${hB.id}` : `${hB.id}|${hA.id}`;
        if (processedPairs.has(pairKey)) continue;
        processedPairs.add(pairKey);

        const ageTicks = curTick - (f.sinceTick || 0);
        if (ageTicks >= 360 && rng.chance(0.04)) {
          f.intensity = clamp((f.intensity || 30) - 40, 0, 100);
          const st = world.states[hA.stateId];
          const capCity = Object.values(world.cities || {}).find((c) => c.stateId === hA.stateId && c.isCapital) || Object.values(world.cities || {}).find((c) => c.stateId === hA.stateId);
          const headA = world.npcs[hA.headOfHouseId] || { name: `ผู้นำ${hA.name}` };
          const headB = world.npcs[hB.headOfHouseId] || { name: `ผู้นำ${hB.name}` };
          const tpl = rng.pick(DYNASTY_RECONCILIATION_TEMPLATES_V250);
          const msg = fillTemplateV250(tpl, {
            state: st ? st.name : hA.stateId,
            city: capCity ? capCity.name.split(' (')[0] : hA.stateId,
            houseA: hA.name,
            houseB: hB.name,
            headA: headA.name,
            headB: headB.name,
            intensity: f.intensity,
            year: world.year || 2026
          });
          addChronicle(world, 'DYNASTY', msg, hA.stateId, { personId: headA.id || null, cityId: capCity ? capCity.id : null, subKind: 'RECONCILIATION' });
        } else {
          f.intensity = clamp((f.intensity || 20) - 2, 0, 100);
        }

        const fB = (hB.feuds || []).find((x) => x.houseId === hA.id);
        if (f.intensity <= 0) {
          hA.feuds.splice(idx, 1);
          if (hB.feuds) hB.feuds = hB.feuds.filter((x) => x.houseId !== hA.id);
        } else if (fB) {
          fB.intensity = f.intensity;
        }
      }
    });
  }

  // -------------------------------------------------------------------------
  // T5.6 PUBLIC API
  // -------------------------------------------------------------------------
  function getKinOfV250(world, npcId) {
    if (!world || !npcId || !world.npcs || !world.npcs[npcId]) {
      return { father: null, mother: null, spouse: null, children: [], siblings: [], house: null };
    }
    ensureKinV250(world);
    const npc = world.npcs[npcId];
    const k = npc.kinV250 || {};
    const father = (k.fatherId && world.npcs[k.fatherId]) ? world.npcs[k.fatherId] : null;
    const mother = k.motherName ? { name: k.motherName } : null;
    const spouse = k.spouse ? (k.spouse.npcId && world.npcs[k.spouse.npcId] ? { ...k.spouse, npc: world.npcs[k.spouse.npcId] } : k.spouse) : null;
    const children = (k.children || []).map((c) => ({
      ...c,
      npc: c.npcId && world.npcs[c.npcId] ? world.npcs[c.npcId] : null
    }));
    const siblings = (k.siblingIds || []).map((id) => world.npcs[id]).filter(Boolean);
    const house = (k.houseId && world.kinV250.houses[k.houseId]) ? world.kinV250.houses[k.houseId] : null;
    return { father, mother, spouse, children, siblings, house };
  }

  function arrangeMarriageV250(world, npcAId, npcBId) {
    if (!world || !world.npcs) return { ok: false, reason: 'ไม่พบข้อมูลโลกจำลอง' };
    ensureKinV250(world);
    const npcA = world.npcs[npcAId];
    const npcB = world.npcs[npcBId];
    if (!npcA || !npcB || npcAId === npcBId) {
      return { ok: false, reason: 'ไม่พบตัวละครทั้งสองฝ่ายหรือไม่สามารถสมรสกับตนเองได้' };
    }
    if (!npcA.alive || !npcB.alive) {
      return { ok: false, reason: 'ไม่สามารถจัดพิธีสมรสได้เนื่องจากฝ่ายหนึ่งเสียชีวิตแล้ว' };
    }
    if ((npcA.age || 0) < 18 || (npcB.age || 0) < 18) {
      return { ok: false, reason: 'ไม่สามารถสมรสได้เนื่องจากยังไม่บรรลุนิติภาวะ (อายุต่ำกว่า 18 ปี)' };
    }
    if ((npcA.family && npcA.family.married) || (npcB.family && npcB.family.married)) {
      return { ok: false, reason: 'ไม่สามารถสมรสซ้อนได้เนื่องจากฝ่ายใดฝ่ายหนึ่งมีคู่สมรสอยู่แล้ว' };
    }
    const isSibling =
      (npcA.kinV250?.siblingIds || []).includes(npcB.id) ||
      (npcB.kinV250?.siblingIds || []).includes(npcA.id) ||
      (npcA.kinV250?.fatherId && npcA.kinV250.fatherId === npcB.kinV250?.fatherId) ||
      npcA.kinV250?.fatherId === npcB.id ||
      npcB.kinV250?.fatherId === npcA.id;
    if (isSibling) {
      return { ok: false, reason: 'ไม่สามารถสมรสได้เนื่องจากเป็นพี่น้องหรือสายเลือดตรงในครอบครัวเดียวกัน' };
    }

    const marriage = executeMarriageBetweenNpcsV250(world, npcA, npcB);
    return { ok: true, reason: 'จัดพิธีมงคลสมรสสำเร็จ', marriage };
  }

  function getLineOfSuccessionV250(world, stateId, n = 5) {
    if (!world || !world.states || !world.states[stateId]) return [];
    ensureKinV250(world);
    const st = world.states[stateId];
    const head = st.positions?.HEAD_OF_STATE ? world.npcs[st.positions.HEAD_OF_STATE] : null;
    const houseId = (head && head.kinV250 && head.kinV250.houseId) || st._royalHouseIdV250;
    const house = (houseId && world.kinV250.houses[houseId]) || Object.values(world.kinV250.houses).find((h) => h.stateId === stateId);
    if (!house) return [];
    const ordered = computeOrderedSuccessionHeirsV250(world, st, house, head);
    return ordered.slice(0, n);
  }

  function getHouseSummaryV250(world, houseId) {
    if (!world) return null;
    ensureKinV250(world);
    const h = world.kinV250.houses[houseId];
    if (!h) return null;
    const members = (h.memberIds || []).map((id) => world.npcs[id]).filter(Boolean);
    const head = h.headOfHouseId ? world.npcs[h.headOfHouseId] : null;
    return {
      ...h,
      head,
      members,
      aliveMemberCount: members.filter((m) => m.alive).length
    };
  }


