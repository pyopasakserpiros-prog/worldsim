  // =========================================================================
  // PATCH 2.1.0 — GLOBAL FINANCIAL & CURRENCY WARFARE, REGIONAL PARLIAMENTS &
  // GUBERNATORIAL ELECTIONS, MULTINATIONAL COALITION THEATER COMMAND,
  // MULTI-COUNTRY EUROPE (18 EUROPEAN STATES + EU ALLIANCE), WORLD MAP CITY/STATE
  // POPULATION, TARGETED RESISTANCE COALITIONS & LIVING FUNCTIONAL ALLIANCES
  // =========================================================================

  const ISO_TO_STATE_V210 = {"THA": "TH", "VNM": "VN", "IDN": "ID", "TLS": "ID", "PHL": "PH", "MYS": "MY", "BRN": "MY", "SGP": "SG", "MMR": "MM", "LAO": "LA", "KHM": "LA", "CHN": "CN", "HKG": "CN", "MAC": "CN", "JPN": "JP", "KOR": "KR", "PRK": "KP", "TWN": "TW", "MNG": "MN", "IND": "IN", "BGD": "IN", "LKA": "IN", "NPL": "IN", "BTN": "IN", "MDV": "IN", "IOA": "IN", "PAK": "PK", "KAS": "PK", "KAZ": "KZ", "UZB": "KZ", "TKM": "KZ", "KGZ": "KZ", "TJK": "KZ", "KAB": "KZ", "SAU": "SA", "ARE": "AE", "QAT": "ME", "KWT": "ME", "OMN": "ME", "BHR": "ME", "IRN": "IR", "ISR": "IL", "IRQ": "IQ", "SYR": "IQ", "JOR": "IQ", "LBN": "IQ", "PSX": "IQ", "YEM": "IQ", "AFG": "IQ", "TUR": "TR", "CYN": "TR", "GEO": "TR", "AZE": "TR", "ARM": "TR", "GBR": "GB", "JEY": "GB", "GGY": "GB", "IMN": "GB", "FLK": "GB", "BMU": "GB", "SHN": "GB", "VGB": "GB", "CYM": "GB", "TCA": "GB", "MSR": "GB", "AIA": "GB", "IOT": "GB", "WSB": "GB", "ESB": "GB", "SGS": "GB", "FRA": "FR", "MCO": "FR", "NCL": "FR", "PYF": "FR", "ATF": "FR", "SPM": "FR", "WLF": "FR", "MAF": "FR", "BLM": "FR", "DEU": "DE", "ITA": "IT", "SMR": "IT", "MLT": "IT", "ESP": "ES", "AND": "ES", "POL": "PL", "LTU": "PL", "LVA": "PL", "EST": "PL", "NLD": "NL", "BEL": "NL", "LUX": "NL", "CUW": "NL", "ABW": "NL", "SWE": "SE", "NOR": "NO", "FIN": "FI", "ALD": "FI", "DNK": "DK", "GRL": "DK", "FRO": "DK", "AUT": "AT", "CHE": "AT", "LIE": "AT", "CZE": "CZ", "HUN": "CZ", "SVK": "CZ", "ROU": "RO", "BGR": "RO", "SRB": "RO", "HRV": "RO", "SVN": "RO", "BIH": "RO", "ALB": "RO", "MKD": "RO", "MNE": "RO", "KOS": "RO", "GRC": "GR", "CYP": "GR", "CNM": "GR", "PRT": "PT", "CPV": "PT", "IRL": "IE", "ISL": "IE", "UKR": "UA", "BLR": "UA", "MDA": "UA", "RUS": "RU", "EGY": "EG", "BRT": "EG", "ZAF": "ZA", "NAM": "ZA", "BWA": "ZA", "LSO": "ZA", "SWZ": "ZA", "NGA": "NG", "ETH": "ET", "ERI": "ET", "DJI": "ET", "DZA": "DZ", "MAR": "DZ", "LBY": "DZ", "TUN": "DZ", "SAH": "DZ", "MRT": "DZ", "COD": "CD", "COG": "CD", "AGO": "CD", "CMR": "CD", "GAB": "CD", "CAF": "CD", "TCD": "CD", "GNQ": "CD", "STP": "CD", "KEN": "KE", "TZA": "KE", "UGA": "KE", "SDN": "KE", "SDS": "KE", "SOM": "KE", "SOL": "KE", "RWA": "KE", "BDI": "KE", "MWI": "KE", "ZMB": "KE", "ZWE": "KE", "MOZ": "KE", "MDG": "KE", "SYC": "KE", "MUS": "KE", "COM": "KE", "SEN": "SN", "GHA": "SN", "CIV": "SN", "MLI": "SN", "NER": "SN", "BFA": "SN", "GIN": "SN", "BEN": "SN", "TGO": "SN", "SLE": "SN", "LBR": "SN", "GMB": "SN", "GNB": "SN", "USA": "US", "PRI": "US", "VIR": "US", "GUM": "US", "MNP": "US", "ASM": "US", "USG": "US", "CAN": "CA", "MEX": "MX", "BRA": "BR", "ARG": "AR", "URY": "AR", "PRY": "AR", "SPI": "AR", "COL": "CO", "VEN": "CO", "ECU": "CO", "GUY": "CO", "SUR": "CO", "PAN": "CO", "CRI": "CO", "NIC": "CO", "HND": "CO", "GTM": "CO", "SLV": "CO", "BLZ": "CO", "CUB": "CO", "DOM": "CO", "HTI": "CO", "JAM": "CO", "BHS": "CO", "TTO": "CO", "BRB": "CO", "LCA": "CO", "GRD": "CO", "VCT": "CO", "ATG": "CO", "DMA": "CO", "KNA": "CO", "PER": "PE", "CHL": "PE", "BOL": "PE", "AUS": "AU", "NFK": "AU", "HMD": "AU", "NZL": "NZ", "PNG": "NZ", "FJI": "NZ", "SLB": "NZ", "VUT": "NZ", "WSM": "NZ", "TON": "NZ", "KIR": "NZ", "FSM": "NZ", "MHL": "NZ", "PLW": "NZ", "NRU": "NZ", "COK": "NZ", "NIU": "NZ"};
  const NEW_STATES_V210 = [{"id": "NL", "name": "เนเธอร์แลนด์และเบเนลักซ์ (Netherlands & Benelux)", "shortName": "NLD", "flag": "🇳🇱", "region": "Europe", "color": "#f97316", "policy": "Economic Growth", "governmentType": "Constitutional Monarchy & Benelux Union", "gdpB": 2150, "treasuryB": 380, "taxRate": 0.26, "stability": 87, "approval": 79, "educationIndex": 93, "mapCenter": {"x": 481, "y": 162}, "lon": 4.9, "lat": 52.37, "primaryTank": "Leopard2A7", "primaryAPC": "CV90_IFV", "primaryArtillery": "PzH2000", "primarySAM": "Patriot_PAC3", "primaryFighter": "F35A", "primaryCarrierFighter": "F35C", "secondaryCarrierFighter": "Rafale_M", "lore": "ศูนย์กลางเครื่องจักรผลิตชิป ASML ท่าเรือรอตเทอร์ดัม และสำนักงานใหญ่สหภาพยุโรป-นาโต ณ กรุงบรัสเซลส์"}, {"id": "SE", "name": "ราชอาณาจักรสวีเดน (Kingdom of Sweden)", "shortName": "SWE", "flag": "🇸🇪", "region": "Europe", "color": "#0284c7", "policy": "Defensive", "governmentType": "Parliamentary Monarchy", "gdpB": 1120, "treasuryB": 260, "taxRate": 0.27, "stability": 89, "approval": 81, "educationIndex": 94, "mapCenter": {"x": 518, "y": 125}, "lon": 18.06, "lat": 59.33, "primaryTank": "Leopard2A7", "primaryAPC": "CV90_IFV", "primaryArtillery": "CAESAR_155", "primarySAM": "Patriot_PAC3", "primaryFighter": "JAS39_GripenE", "primaryCarrierFighter": "F35C", "secondaryCarrierFighter": "Rafale_M", "lore": "ผู้นำอุตสาหกรรมป้องกันประเทศแห่งสแกนดิเนเวีย ผู้ผลิตเครื่องบินรบ Gripen E เรือดำน้ำ A26 และยานเกราะ CV90"}, {"id": "NO", "name": "ราชอาณาจักรนอร์เวย์ (Kingdom of Norway)", "shortName": "NOR", "flag": "🇳🇴", "region": "Europe", "color": "#dc2626", "policy": "Naval Expansion", "governmentType": "Parliamentary Monarchy", "gdpB": 980, "treasuryB": 420, "taxRate": 0.25, "stability": 91, "approval": 84, "educationIndex": 94, "mapCenter": {"x": 496, "y": 122}, "lon": 10.75, "lat": 59.91, "primaryTank": "Leopard2A7", "primaryAPC": "CV90_IFV", "primaryArtillery": "K9_Thunder", "primarySAM": "IRIS_T_SLM", "primaryFighter": "F35A", "primaryCarrierFighter": "F35C", "secondaryCarrierFighter": "FA18E_SuperHornet", "lore": "มหาอำนาจกองทุนความมั่งคั่งแห่งชาติและพลังงานทะเลเหนือ ผู้พิทักษ์แนวป้องกันอาร์กติกและแอตแลนติกเหนือ"}, {"id": "FI", "name": "สาธารณรัฐฟินแลนด์ (Republic of Finland)", "shortName": "FIN", "flag": "🇫🇮", "region": "Europe", "color": "#38bdf8", "policy": "Defensive", "governmentType": "Parliamentary Republic", "gdpB": 680, "treasuryB": 175, "taxRate": 0.26, "stability": 90, "approval": 83, "educationIndex": 95, "mapCenter": {"x": 540, "y": 122}, "lon": 24.94, "lat": 60.17, "primaryTank": "Leopard2A7", "primaryAPC": "CV90_IFV", "primaryArtillery": "K9_Thunder", "primarySAM": "IRIS_T_SLM", "primaryFighter": "F35A", "primaryCarrierFighter": "F35C", "secondaryCarrierFighter": "FA18E_SuperHornet", "lore": "ปราการปืนใหญ่และระบบป้องกันประชาชนที่แข็งแกร่งที่สุดในยุโรปเหนือตามพรมแดนด้านตะวันออก"}, {"id": "DK", "name": "ราชอาณาจักรเดนมาร์ก (Denmark & Greenland)", "shortName": "DNK", "flag": "🇩🇰", "region": "Europe", "color": "#e11d48", "policy": "Naval Expansion", "governmentType": "Constitutional Monarchy", "gdpB": 790, "treasuryB": 210, "taxRate": 0.27, "stability": 89, "approval": 80, "educationIndex": 93, "mapCenter": {"x": 506, "y": 144}, "lon": 12.57, "lat": 55.68, "primaryTank": "Leopard2A7", "primaryAPC": "CV90_IFV", "primaryArtillery": "CAESAR_155", "primarySAM": "IRIS_T_SLM", "primaryFighter": "F35A", "primaryCarrierFighter": "F35C", "secondaryCarrierFighter": "FA18E_SuperHornet", "lore": "ผู้กุมช่องแคบเข้าออกทะเลบอลติกและเกาะยุทธศาสตร์กรีนแลนด์ในมหาสมุทรอาร์กติก"}, {"id": "AT", "name": "ออสเตรียและสมาพันธรัฐสวิส (Austria & Alpine Confederation)", "shortName": "AUT", "flag": "🇦🇹", "region": "Europe", "color": "#ef4444", "policy": "Diplomatic", "governmentType": "Federal Alpine Republic", "gdpB": 1680, "treasuryB": 390, "taxRate": 0.25, "stability": 90, "approval": 82, "educationIndex": 93, "mapCenter": {"x": 522, "y": 178}, "lon": 16.37, "lat": 48.21, "primaryTank": "Leopard2A7", "primaryAPC": "Puma_IFV", "primaryArtillery": "PzH2000", "primarySAM": "IRIS_T_SLM", "primaryFighter": "Eurofighter_Typhoon", "primaryCarrierFighter": "Rafale_M", "secondaryCarrierFighter": "F35C", "lore": "ศูนย์กลางการเงินโลกและการทูตแห่งเทือกเขาแอลป์และลุ่มแม่น้ำดานูบ"}, {"id": "CZ", "name": "เช็กเกีย ฮังการี และสโลวาเกีย (Central Europe Visegrád)", "shortName": "CZE", "flag": "🇨🇿", "region": "Europe", "color": "#2563eb", "policy": "Industrialization", "governmentType": "Parliamentary Republic", "gdpB": 1180, "treasuryB": 215, "taxRate": 0.22, "stability": 81, "approval": 73, "educationIndex": 88, "mapCenter": {"x": 517, "y": 169}, "lon": 14.44, "lat": 50.08, "primaryTank": "Leopard2A7", "primaryAPC": "CV90_IFV", "primaryArtillery": "CAESAR_155", "primarySAM": "IRIS_T_SLM", "primaryFighter": "F35A", "primaryCarrierFighter": "Rafale_M", "secondaryCarrierFighter": "F35C", "lore": "หัวใจอุตสาหกรรมยานยนต์และสรรพาวุธแห่งยุโรปกลาง มีบทบาทสำคัญในการถ่วงดุลนโยบายภายในสหภาพยุโรป"}, {"id": "RO", "name": "โรมาเนียและสหพันธรัฐบอลข่าน (Romania & Balkans)", "shortName": "ROU", "flag": "🇷🇴", "region": "Europe", "color": "#eab308", "policy": "Defensive", "governmentType": "Semi-Presidential Republic", "gdpB": 1150, "treasuryB": 195, "taxRate": 0.21, "stability": 77, "approval": 70, "educationIndex": 84, "mapCenter": {"x": 541, "y": 191}, "lon": 26.1, "lat": 44.43, "primaryTank": "M1A2_SEPv3", "primaryAPC": "Puma_IFV", "primaryArtillery": "K9_Thunder", "primarySAM": "Patriot_PAC3", "primaryFighter": "F16V_Viper", "primaryCarrierFighter": "Rafale_M", "secondaryCarrierFighter": "F35C", "lore": "ปราการแนวรบทะเลดำและคาบสมุทรบอลข่าน เชื่อมโยงยุโรปกลางกับช่องแคบบอสฟอรัสและเมดิเตอร์เรเนียน"}, {"id": "GR", "name": "สาธารณรัฐเฮลเลนิก กรีซ (Greece & Cyprus)", "shortName": "GRC", "flag": "🇬🇷", "region": "Europe", "color": "#0ea5e9", "policy": "Naval Expansion", "governmentType": "Parliamentary Republic", "gdpB": 560, "treasuryB": 135, "taxRate": 0.24, "stability": 79, "approval": 72, "educationIndex": 86, "mapCenter": {"x": 534, "y": 218}, "lon": 23.73, "lat": 37.98, "primaryTank": "Leopard2A7", "primaryAPC": "Puma_IFV", "primaryArtillery": "M142_HIMARS", "primarySAM": "Patriot_PAC3", "primaryFighter": "F35A", "primaryCarrierFighter": "Rafale_M", "secondaryCarrierFighter": "F35C", "lore": "มหาอำนาจกองเรือพาณิชย์และป้อมปราการทางอากาศ-ทางทะเลแห่งทะเลอีเจียนและเมดิเตอร์เรเนียนตะวันออก"}, {"id": "PT", "name": "สาธารณรัฐโปรตุเกส (Portugal)", "shortName": "PRT", "flag": "🇵🇹", "region": "Europe", "color": "#16a34a", "policy": "Naval Expansion", "governmentType": "Semi-Presidential Republic", "gdpB": 520, "treasuryB": 125, "taxRate": 0.23, "stability": 84, "approval": 77, "educationIndex": 87, "mapCenter": {"x": 435, "y": 217}, "lon": -9.14, "lat": 38.72, "primaryTank": "Leopard2A7", "primaryAPC": "Puma_IFV", "primaryArtillery": "CAESAR_155", "primarySAM": "IRIS_T_SLM", "primaryFighter": "F16V_Viper", "primaryCarrierFighter": "F35C", "secondaryCarrierFighter": "Rafale_M", "lore": "ประตูยุทธศาสตร์มหาสมุทรแอตแลนติกของยุโรปตะวันตกและหมู่เกาะอะซอเรส"}, {"id": "IE", "name": "ไอร์แลนด์และไอซ์แลนด์ (Ireland & North Atlantic)", "shortName": "IRL", "flag": "🇮🇪", "region": "Europe", "color": "#10b981", "policy": "Economic Growth", "governmentType": "Parliamentary Republic", "gdpB": 840, "treasuryB": 230, "taxRate": 0.16, "stability": 88, "approval": 80, "educationIndex": 92, "mapCenter": {"x": 434, "y": 155}, "lon": -6.26, "lat": 53.35, "primaryTank": "Leopard2A7", "primaryAPC": "Stryker_ICV", "primaryArtillery": "CAESAR_155", "primarySAM": "IRIS_T_SLM", "primaryFighter": "JAS39_GripenE", "primaryCarrierFighter": "F35C", "secondaryCarrierFighter": "Rafale_M", "lore": "ศูนย์กลางบริษัทเทคโนโลยีและเวชภัณฑ์ข้ามชาติแห่งยุโรป และจุดเฝ้าระวังช่องแคบ GIUK ในแอตแลนติกเหนือ"}, {"id": "UA", "name": "สาธารณรัฐยูเครนและยุโรปตะวันออก (Ukraine & Eastern Frontier)", "shortName": "UKR", "flag": "🇺🇦", "region": "Eurasia", "color": "#facc15", "policy": "Militarist", "governmentType": "Semi-Presidential Defense State", "gdpB": 620, "treasuryB": 140, "taxRate": 0.24, "stability": 72, "approval": 74, "educationIndex": 85, "mapCenter": {"x": 557, "y": 167}, "lon": 30.52, "lat": 50.45, "primaryTank": "Leopard2A7", "primaryAPC": "M2A4_Bradley", "primaryArtillery": "M142_HIMARS", "primarySAM": "Patriot_PAC3", "primaryFighter": "F16V_Viper", "primaryCarrierFighter": "Rafale_M", "secondaryCarrierFighter": "F35C", "lore": "สมรภูมิแนวหน้าแห่งยุโรปตะวันออก เชี่ยวชาญสงครามโดรน ปืนใหญ่แม่นยำสูง และระบบป้องกันภัยทางอากาศผสมผสาน"}, {"id": "KZ", "name": "คาซัคสถานและเอเชียกลาง (Kazakhstan & Central Asia)", "shortName": "KAZ", "flag": "🇰🇿", "region": "Eurasia", "color": "#06b6d4", "policy": "Balanced Development", "governmentType": "Presidential Republic", "gdpB": 1120, "treasuryB": 240, "taxRate": 0.2, "stability": 79, "approval": 74, "educationIndex": 83, "mapCenter": {"x": 665, "y": 167}, "lon": 71.45, "lat": 51.17, "primaryTank": "T90M_Proryv", "primaryAPC": "BTR82A", "primaryArtillery": "PHL191_MLRS", "primarySAM": "S400_Triumf", "primaryFighter": "Su57_Felon", "primaryCarrierFighter": "J15T_Flanker", "secondaryCarrierFighter": "Rafale_M", "lore": "หัวใจยุทธศาสตร์เอเชียกลาง อุดมด้วยยูเรเนียม น้ำมัน ก๊าซธรรมชาติ และเส้นทางรถไฟเชื่อมจีน-ยุโรป"}, {"id": "MN", "name": "มองโกเลีย (Mongolia Steppe State)", "shortName": "MNG", "flag": "🇲🇳", "region": "EastAsia", "color": "#3b82f6", "policy": "Diplomatic", "governmentType": "Parliamentary Republic", "gdpB": 210, "treasuryB": 65, "taxRate": 0.18, "stability": 80, "approval": 75, "educationIndex": 81, "mapCenter": {"x": 743, "y": 175}, "lon": 106.91, "lat": 47.92, "primaryTank": "T90M_Proryv", "primaryAPC": "BTR82A", "primaryArtillery": "PLZ05_155", "primarySAM": "HQ9B", "primaryFighter": "J10C_VigorousDragon", "primaryCarrierFighter": "J15T_Flanker", "secondaryCarrierFighter": "Rafale_M", "lore": "รัฐกันชนยุทธศาสตร์ระหว่างรัสเซียและจีน อุดมด้วยแร่ทองแดง ถ่านหิน และแร่หายากแห่งทุ่งหญ้าสเตปป์"}, {"id": "KP", "name": "เกาหลีเหนือ (North Korea / DPRK)", "shortName": "PRK", "flag": "🇰🇵", "region": "EastAsia", "color": "#991b1b", "policy": "Militarist", "governmentType": "Single-Party Military State", "gdpB": 280, "treasuryB": 95, "taxRate": 0.32, "stability": 78, "approval": 70, "educationIndex": 79, "mapCenter": {"x": 808, "y": 206}, "lon": 125.76, "lat": 39.03, "primaryTank": "Type99A", "primaryAPC": "BTR82A", "primaryArtillery": "Iskander_M", "primarySAM": "S400_Triumf", "primaryFighter": "Su57_Felon", "primaryCarrierFighter": "J15T_Flanker", "secondaryCarrierFighter": "Rafale_M", "lore": "รัฐป้อมปราการทางทหารและขีปนาวุธยุทธศาสตร์แห่งคาบสมุทรเกาหลี"}, {"id": "TW", "name": "ไต้หวัน (Taiwan Semiconductor Bastion)", "shortName": "TWN", "flag": "🇹🇼", "region": "EastAsia", "color": "#2563eb", "policy": "Defensive", "governmentType": "Democratic Republic", "gdpB": 1420, "treasuryB": 390, "taxRate": 0.19, "stability": 83, "approval": 77, "educationIndex": 94, "mapCenter": {"x": 799, "y": 268}, "lon": 121.56, "lat": 25.03, "primaryTank": "M1A2_SEPv3", "primaryAPC": "Stryker_ICV", "primaryArtillery": "M142_HIMARS", "primarySAM": "Patriot_PAC3", "primaryFighter": "F16V_Viper", "primaryCarrierFighter": "F35C", "secondaryCarrierFighter": "FA18E_SuperHornet", "lore": "หัวใจการผลิตชิปเซมิคอนดักเตอร์ระดับต่ำกว่า 2 นาโนเมตรของโลก และป้อมปราการแนวหมู่เกาะที่หนึ่ง"}, {"id": "LA", "name": "ลาวและกัมพูชา (Laos & Cambodia Mekong Corridor)", "shortName": "LAO", "flag": "🇱🇦", "region": "SoutheastAsia", "color": "#059669", "policy": "Economic Growth", "governmentType": "Mekong States Council", "gdpB": 340, "treasuryB": 82, "taxRate": 0.18, "stability": 78, "approval": 74, "educationIndex": 74, "mapCenter": {"x": 748, "y": 322}, "lon": 102.63, "lat": 17.98, "primaryTank": "Type99A", "primaryAPC": "BTR82A", "primaryArtillery": "PHL191_MLRS", "primarySAM": "HQ9B", "primaryFighter": "J10C_VigorousDragon", "primaryCarrierFighter": "J15T_Flanker", "secondaryCarrierFighter": "Rafale_M", "lore": "ชุมทางรถไฟความเร็วสูงลุ่มน้ำโขง พลังงานไฟฟ้าพลังน้ำ และท่าเรือน้ำลึกสีหนุวิลล์"}, {"id": "IQ", "name": "อิรัก ซีเรีย และลิแวนต์ (Iraq, Syria & Levant)", "shortName": "IRQ", "flag": "🇮🇶", "region": "MiddleEast", "color": "#b45309", "policy": "Balanced Development", "governmentType": "Federal Parliamentary Republic", "gdpB": 890, "treasuryB": 190, "taxRate": 0.2, "stability": 66, "approval": 63, "educationIndex": 74, "mapCenter": {"x": 575, "y": 252}, "lon": 44.36, "lat": 33.31, "primaryTank": "M1A2_SEPv3", "primaryAPC": "BTR82A", "primaryArtillery": "PLZ05_155", "primarySAM": "S400_Triumf", "primaryFighter": "F16V_Viper", "primaryCarrierFighter": "Rafale_M", "secondaryCarrierFighter": "FA18E_SuperHornet", "lore": "ดินแดนเมโสโปเตเมียและลิแวนต์ อุดมด้วยแหล่งน้ำมันดิบบัสราและจุดตัดยุทธศาสตร์ตะวันออกกลาง"}, {"id": "DZ", "name": "แอลจีเรีย โมร็อกโก และมาเกร็บ (Algeria, Morocco & Maghreb)", "shortName": "DZA", "flag": "🇩🇿", "region": "Africa", "color": "#15803d", "policy": "Defensive", "governmentType": "Maghreb Sovereign Directorate", "gdpB": 1180, "treasuryB": 260, "taxRate": 0.21, "stability": 76, "approval": 72, "educationIndex": 77, "mapCenter": {"x": 475, "y": 226}, "lon": 3.06, "lat": 36.75, "primaryTank": "T90M_Proryv", "primaryAPC": "BTR82A", "primaryArtillery": "Iskander_M", "primarySAM": "S400_Triumf", "primaryFighter": "Su57_Felon", "primaryCarrierFighter": "Rafale_M", "secondaryCarrierFighter": "F35C", "lore": "ผู้ส่งออกก๊าซธรรมชาติและฟอสเฟตรายใหญ่สู่ยุโรป กุมชายฝั่งเมดิเตอร์เรเนียนตะวันตกและช่องแคบยิบรอลตาร์"}, {"id": "CD", "name": "คองโก แองโกลา และแอฟริกากลาง (DR Congo, Angola & Central Africa)", "shortName": "COD", "flag": "🇨🇩", "region": "Africa", "color": "#0284c7", "policy": "Economic Growth", "governmentType": "Central African Resource Union", "gdpB": 780, "treasuryB": 155, "taxRate": 0.2, "stability": 68, "approval": 66, "educationIndex": 70, "mapCenter": {"x": 495, "y": 391}, "lon": 15.27, "lat": -4.44, "primaryTank": "VT4_MBT", "primaryAPC": "BTR82A", "primaryArtillery": "PLZ05_155", "primarySAM": "HQ9B", "primaryFighter": "J10C_VigorousDragon", "primaryCarrierFighter": "Rafale_M", "secondaryCarrierFighter": "J15T_Flanker", "lore": "คลังแร่โคบอลต์ ลิเธียม ทองแดง และน้ำมันดิบที่สำคัญที่สุดของโลกแห่งลุ่มน้ำคองโกและแองโกลา"}, {"id": "KE", "name": "เคนยา แทนซาเนีย และแอฟริกาตะวันออก (East African Federation)", "shortName": "KEN", "flag": "🇰🇪", "region": "Africa", "color": "#dc2626", "policy": "Economic Growth", "governmentType": "Presidential Federation", "gdpB": 920, "treasuryB": 180, "taxRate": 0.19, "stability": 75, "approval": 73, "educationIndex": 76, "mapCenter": {"x": 556, "y": 380}, "lon": 36.82, "lat": -1.29, "primaryTank": "VT4_MBT", "primaryAPC": "Stryker_ICV", "primaryArtillery": "CAESAR_155", "primarySAM": "IRIS_T_SLM", "primaryFighter": "F16V_Viper", "primaryCarrierFighter": "Rafale_M", "secondaryCarrierFighter": "F35C", "lore": "ศูนย์กลางเศรษฐกิจดิจิทัลและการค้าทางทะเลฝั่งมหาสมุทรอินเดียของทวีปแอฟริกาตะวันออก"}, {"id": "SN", "name": "เซเนกัล กานา และแอฟริกาตะวันตก (West Africa & ECOWAS Coast)", "shortName": "SEN", "flag": "🇸🇳", "region": "Africa", "color": "#eab308", "policy": "Balanced Development", "governmentType": "Presidential Republic", "gdpB": 840, "treasuryB": 165, "taxRate": 0.19, "stability": 74, "approval": 72, "educationIndex": 74, "mapCenter": {"x": 407, "y": 317}, "lon": -17.47, "lat": 14.72, "primaryTank": "VT4_MBT", "primaryAPC": "BTR3E1_FirstWin", "primaryArtillery": "CAESAR_155", "primarySAM": "IRIS_T_SLM", "primaryFighter": "F16V_Viper", "primaryCarrierFighter": "Rafale_M", "secondaryCarrierFighter": "F35C", "lore": "ประตูการค้าแอตแลนติกตะวันตก แหล่งทองคำ โกโก้ ยูเรเนียม และพลังงานนอกชายฝั่ง"}, {"id": "CO", "name": "โคลอมเบีย เวเนซุเอลา และแคริบเบียน (Gran Colombia & Caribbean)", "shortName": "COL", "flag": "🇨🇴", "region": "LatinAmerica", "color": "#f59e0b", "policy": "Balanced Development", "governmentType": "Presidential Republic", "gdpB": 1480, "treasuryB": 290, "taxRate": 0.21, "stability": 74, "approval": 71, "educationIndex": 80, "mapCenter": {"x": 245, "y": 349}, "lon": -74.07, "lat": 4.71, "primaryTank": "M1A2_SEPv3", "primaryAPC": "Stryker_ICV", "primaryArtillery": "CAESAR_155", "primarySAM": "Patriot_PAC3", "primaryFighter": "F16V_Viper", "primaryCarrierFighter": "Rafale_M", "secondaryCarrierFighter": "FA18E_SuperHornet", "lore": "กุมคลองปานามา ทะเลแคริบเบียน และแหล่งน้ำมันสำรองขนาดมหึมาแห่งอเมริกาใต้ตอนเหนือ"}, {"id": "PE", "name": "เปรู ชิลี และแอนดีส (Peru, Chile & Andean Lithium Belt)", "shortName": "PER", "flag": "🇵🇪", "region": "LatinAmerica", "color": "#e11d48", "policy": "Economic Growth", "governmentType": "Presidential Republic", "gdpB": 1360, "treasuryB": 285, "taxRate": 0.2, "stability": 78, "approval": 73, "educationIndex": 83, "mapCenter": {"x": 235, "y": 414}, "lon": -77.04, "lat": -12.05, "primaryTank": "Leopard2A7", "primaryAPC": "Stryker_ICV", "primaryArtillery": "M142_HIMARS", "primarySAM": "Patriot_PAC3", "primaryFighter": "F16V_Viper", "primaryCarrierFighter": "F35C", "secondaryCarrierFighter": "Rafale_M", "lore": "มหาอำนาจแร่ทองแดงและสามเหลี่ยมลิเธียมแห่งเทือกเขาแอนดีส พร้อมท่าเรือน้ำลึกแปซิฟิกใต้"}, {"id": "NZ", "name": "นิวซีแลนด์และแปซิฟิกใต้ (New Zealand & South Pacific)", "shortName": "NZL", "flag": "🇳🇿", "region": "Oceania", "color": "#0ea5e9", "policy": "Diplomatic", "governmentType": "Parliamentary Monarchy", "gdpB": 540, "treasuryB": 130, "taxRate": 0.24, "stability": 92, "approval": 84, "educationIndex": 93, "mapCenter": {"x": 935, "y": 510}, "lon": 174.76, "lat": -36.85, "primaryTank": "M1A2_SEPv3", "primaryAPC": "Stryker_ICV", "primaryArtillery": "M142_HIMARS", "primarySAM": "Patriot_PAC3", "primaryFighter": "F35A", "primaryCarrierFighter": "F35C", "secondaryCarrierFighter": "FA18E_SuperHornet", "lore": "พันธมิตรข่าวกรอง Five Eyes และศูนย์กลางความมั่นคงทางทะเลแปซิฟิกใต้และแอนตาร์กติกา"}];
  const CITY_REASSIGNMENTS_V210 = {"CITY_EU_AMS": {"stateId": "NL", "name": "Amsterdam / Rotterdam Mega Port (อัมสเตอร์ดัม)", "isCapital": true, "lon": 4.9041, "lat": 52.3676, "geo": [3698, 1138], "x": 481, "y": 162}, "CITY_EU_BR": {"stateId": "NL", "name": "Brussels EU & NATO HQ (บรัสเซลส์)", "isCapital": false, "lon": 4.3517, "lat": 50.8503, "geo": [3687, 1179], "x": 481, "y": 168}, "CITY_EU_STO": {"stateId": "SE", "name": "Stockholm Defense & Tech Capital (สตอกโฮล์ม)", "isCapital": true, "lon": 18.0686, "lat": 59.3293, "geo": [3961, 942], "x": 518, "y": 125}, "CITY_EU_VIE": {"stateId": "AT", "name": "Vienna Danube Diplomatic Capital (เวียนนา)", "isCapital": true, "lon": 16.3738, "lat": 48.2082, "geo": [3927, 1247], "x": 522, "y": 178}, "CITY_EU_ATH": {"stateId": "GR", "name": "Athens / Piraeus Aegean Capital (เอเธนส์)", "isCapital": true, "lon": 23.7275, "lat": 37.9838, "geo": [4075, 1496], "x": 534, "y": 218}, "CITY_EU_CPH": {"stateId": "DK", "name": "Copenhagen Baltic Straits Capital (โคเปนเฮเกน)", "isCapital": true, "lon": 12.5683, "lat": 55.6761, "geo": [3851, 1047], "x": 506, "y": 144}, "CITY_EU_DUB": {"stateId": "IE", "name": "Dublin Silicon & Finance Capital (ดับลิน)", "isCapital": true, "lon": -6.2603, "lat": 53.3498, "geo": [3475, 1112], "x": 434, "y": 155}, "CITY_EU_PRG": {"stateId": "CZ", "name": "Prague Bohemian Industrial Capital (ปราก)", "isCapital": true, "lon": 14.4378, "lat": 50.0755, "geo": [3889, 1199], "x": 517, "y": 169}, "CITY_EU_BUH": {"stateId": "RO", "name": "Bucharest Wallachian Capital (บูคาเรสต์)", "isCapital": true, "lon": 26.1025, "lat": 44.4268, "geo": [4122, 1342], "x": 541, "y": 191}, "CITY_EU_HEL": {"stateId": "FI", "name": "Helsinki Gulf of Finland Capital (เฮลซิงกิ)", "isCapital": true, "lon": 24.9384, "lat": 60.1699, "geo": [4099, 917], "x": 540, "y": 122}, "CITY_EU_LIS": {"stateId": "PT", "name": "Lisbon Atlantic Capital (ลิสบอน)", "isCapital": true, "lon": -9.1393, "lat": 38.7223, "geo": [3417, 1478], "x": 435, "y": 216}};
  const NEW_CITIES_V210 = [{"id": "CITY_NL_RTM", "name": "Rotterdam Europort & Refinery (รอตเทอร์ดัม)", "stateId": "NL", "regionName": "South Holland Delta", "isCapital": false, "urbanLevel": 5, "tier": 1, "archetype": "Port & Naval City", "specialty": "ท่าเรือขนส่งสินค้าและคลังพลังงานใหญ่ที่สุดในยุโรป", "lon": 4.4777, "lat": 51.9244, "geo": [3690, 1150], "x": 480, "y": 163, "terrain": "plains", "popM": 2.6, "infrastructure": 96, "economy": 95, "safety": 90}, {"id": "CITY_NL_EIN", "name": "Eindhoven / Veldhoven ASML Chip Core (ไอนด์โฮเฟน)", "stateId": "NL", "regionName": "Brainport Tech Corridor", "isCapital": false, "urbanLevel": 4, "tier": 2, "archetype": "Technology City", "specialty": "ฐานการผลิตเครื่องฉายแสงชิป EUV ของโลก (ASML)", "lon": 5.4697, "lat": 51.4416, "geo": [3709, 1163], "x": 485, "y": 165, "terrain": "plains", "popM": 1.4, "infrastructure": 96, "economy": 97, "safety": 92}, {"id": "CITY_NL_ANT", "name": "Antwerp Petrochemical & Diamond Port (แอนต์เวิร์ป)", "stateId": "NL", "regionName": "Flemish Scheldt Estuary", "isCapital": false, "urbanLevel": 4, "tier": 2, "archetype": "Industrial City", "specialty": "คลัสเตอร์เคมีภัณฑ์และท่าเรือยุทธศาสตร์เบลเยียม", "lon": 4.4025, "lat": 51.2194, "geo": [3688, 1169], "x": 480, "y": 166, "terrain": "plains", "popM": 1.9, "infrastructure": 92, "economy": 92, "safety": 89}, {"id": "CITY_SE_GOT", "name": "Gothenburg Nordic Mega Port & Volvo Hub (โกเธนเบิร์ก)", "stateId": "SE", "regionName": "Kattegat West Coast", "isCapital": false, "urbanLevel": 4, "tier": 2, "archetype": "Port & Naval City", "specialty": "ท่าเรือใหญ่ที่สุดในสแกนดิเนเวียและอุตสาหกรรมยานยนต์", "lon": 11.9746, "lat": 57.7089, "geo": [3839, 990], "x": 501, "y": 134, "terrain": "plains", "popM": 1.8, "infrastructure": 93, "economy": 92, "safety": 91}, {"id": "CITY_SE_MAL", "name": "Malmö / Karlskrona Submarine Base (มัลเมอ)", "stateId": "SE", "regionName": "Scania & Southern Baltic", "isCapital": false, "urbanLevel": 4, "tier": 2, "archetype": "Port & Naval City", "specialty": "สะพานเออเรซุนด์และอู่ต่อเรือดำน้ำ Saab Kockums", "lon": 13.0038, "lat": 55.605, "geo": [3860, 1049], "x": 507, "y": 145, "terrain": "plains", "popM": 1.5, "infrastructure": 92, "economy": 91, "safety": 89}, {"id": "CITY_SE_KIR", "name": "Kiruna Arctic Iron Ore & Spaceport (คิรูนา)", "stateId": "SE", "regionName": "Swedish Lapland Arctic", "isCapital": false, "urbanLevel": 3, "tier": 3, "archetype": "Resource & Mining City", "specialty": "เหมืองแร่เหล็กและแร่หายากที่ใหญ่ที่สุดในยุโรป", "lon": 20.2253, "lat": 67.8558, "geo": [4005, 671], "x": 525, "y": 80, "terrain": "mountain", "popM": 0.6, "infrastructure": 86, "economy": 88, "safety": 94}, {"id": "CITY_NO_OSL", "name": "Oslo Capital & Sovereign Fund HQ (ออสโล)", "stateId": "NO", "regionName": "Oslofjord Core", "isCapital": true, "urbanLevel": 5, "tier": 1, "archetype": "Political Capital", "specialty": "เมืองหลวงและศูนย์บริหารกองทุนความมั่งคั่งแห่งชาติ", "lon": 10.7522, "lat": 59.9139, "geo": [3815, 925], "x": 496, "y": 122, "terrain": "urban", "popM": 2.1, "infrastructure": 95, "economy": 96, "safety": 94}, {"id": "CITY_NO_BGO", "name": "Bergen / Haakonsvern North Sea Naval Base (แบร์เกน)", "stateId": "NO", "regionName": "Western Fjords & North Sea", "isCapital": false, "urbanLevel": 4, "tier": 2, "archetype": "Port & Naval City", "specialty": "ฐานทัพเรือหลักของนอร์เวย์และศูนย์ส่งออกก๊าซทะเลเหนือ", "lon": 5.3221, "lat": 60.3913, "geo": [3706, 910], "x": 478, "y": 120, "terrain": "mountain", "popM": 1.2, "infrastructure": 93, "economy": 95, "safety": 94}, {"id": "CITY_NO_TRD", "name": "Trondheim Kongsberg Tech & Fjord Hub (ทรอนด์เฮม)", "stateId": "NO", "regionName": "Central Norway Trøndelag", "isCapital": false, "urbanLevel": 3, "tier": 3, "archetype": "Technology City", "specialty": "ศูนย์วิจัยเทคโนโลยีทางทะเลและขีปนาวุธ NSM", "lon": 10.3951, "lat": 63.4305, "geo": [3808, 817], "x": 494, "y": 101, "terrain": "mountain", "popM": 0.9, "infrastructure": 91, "economy": 91, "safety": 94}, {"id": "CITY_NO_TOS", "name": "Tromsø / Bodø Arctic Air & Submarine Watch (ทรอมโซ)", "stateId": "NO", "regionName": "High North Arctic Circle", "isCapital": false, "urbanLevel": 3, "tier": 3, "archetype": "Border Fortress City", "specialty": "ปราการเฝ้าระวังอาร์กติกและกองบิน F-35 แนวหน้า", "lon": 18.9553, "lat": 69.6492, "geo": [3979, 609], "x": 522, "y": 66, "terrain": "mountain", "popM": 0.5, "infrastructure": 88, "economy": 88, "safety": 94}, {"id": "CITY_FI_TMP", "name": "Tampere Patria Defense & Photonics Hub (ตัมเปเร)", "stateId": "FI", "regionName": "Pirkanmaa Inland Core", "isCapital": false, "urbanLevel": 4, "tier": 2, "archetype": "Industrial City", "specialty": "ฐานผลิตยานเกราะ Patria และเทคโนโลยีเลเซอร์", "lon": 23.761, "lat": 61.4978, "geo": [4075, 877], "x": 536, "y": 115, "terrain": "forest", "popM": 1.1, "infrastructure": 92, "economy": 91, "safety": 94}, {"id": "CITY_FI_TKU", "name": "Turku Archipelago Shipyard & Port (ตุรกู)", "stateId": "FI", "regionName": "Southwest Baltic Gate", "isCapital": false, "urbanLevel": 3, "tier": 3, "archetype": "Port & Naval City", "specialty": "อู่ต่อเรือตัดน้ำแข็งและท่าเรือยุทธศาสตร์บอลติก", "lon": 22.2666, "lat": 60.4518, "geo": [4045, 909], "x": 531, "y": 120, "terrain": "plains", "popM": 0.9, "infrastructure": 91, "economy": 90, "safety": 94}, {"id": "CITY_FI_OUL", "name": "Oulu / Rovaniemi Arctic 6G & Air Command (โอวลุ)", "stateId": "FI", "regionName": "Northern Ostrobothnia & Lapland", "isCapital": false, "urbanLevel": 3, "tier": 3, "archetype": "Technology City", "specialty": "ศูนย์วิจัยเครือข่าย 6G Nokia และกองบินแลปแลนด์", "lon": 25.4651, "lat": 65.0121, "geo": [4109, 766], "x": 541, "y": 101, "terrain": "forest", "popM": 0.8, "infrastructure": 90, "economy": 89, "safety": 94}, {"id": "CITY_DK_AAR", "name": "Aarhus Jutland Maritime & Wind Energy (ออร์ฮูส)", "stateId": "DK", "regionName": "Jutland Peninsula", "isCapital": false, "urbanLevel": 4, "tier": 2, "archetype": "Port & Naval City", "specialty": "ศูนย์กลางพลังงานลมนอกชายฝั่งและท่าเรือจัตแลนด์", "lon": 10.2039, "lat": 56.1629, "geo": [3804, 1034], "x": 497, "y": 142, "terrain": "plains", "popM": 1.3, "infrastructure": 93, "economy": 92, "safety": 93}, {"id": "CITY_DK_GOH", "name": "Nuuk / Pituffik Arctic Space & Radar Base (นุก กรีนแลนด์)", "stateId": "DK", "regionName": "Greenland Arctic Territory", "isCapital": false, "urbanLevel": 3, "tier": 3, "archetype": "Border Fortress City", "specialty": "ฐานเรดาร์เตือนภัยขีปนาวุธขั้วโลกเหนือและแร่หายากกรีนแลนด์", "lon": -51.7216, "lat": 64.1835, "geo": [2566, 793], "x": 323, "y": 90, "terrain": "mountain", "popM": 0.3, "infrastructure": 82, "economy": 83, "safety": 92}, {"id": "CITY_AT_ZRH", "name": "Zurich Swiss Banking & ETH Quantum Hub (ซูริก)", "stateId": "AT", "regionName": "Swiss Plateau", "isCapital": false, "urbanLevel": 5, "tier": 1, "archetype": "Financial & Commercial Hub", "specialty": "ศูนย์กลางธนาคารโลก ทองคำสำรอง และสถาบันวิจัย ETH", "lon": 8.5417, "lat": 47.3769, "geo": [3771, 1268], "x": 501, "y": 180, "terrain": "mountain", "popM": 2.4, "infrastructure": 97, "economy": 98, "safety": 96}, {"id": "CITY_AT_GVA", "name": "Geneva Global Diplomacy & CERN Lab (เจนีวา)", "stateId": "AT", "regionName": "Lake Geneva Basin", "isCapital": false, "urbanLevel": 4, "tier": 2, "archetype": "Technology City", "specialty": "องค์การระหว่างประเทศ การเงิน และศูนย์วิจัยฟิสิกส์ CERN", "lon": 6.1432, "lat": 46.2044, "geo": [3723, 1298], "x": 492, "y": 186, "terrain": "mountain", "popM": 1.3, "infrastructure": 96, "economy": 96, "safety": 95}, {"id": "CITY_AT_GRZ", "name": "Graz / Linz Steyr Defense & Steel Core (กราซ)", "stateId": "AT", "regionName": "Styrian & Upper Austrian Alps", "isCapital": false, "urbanLevel": 4, "tier": 2, "archetype": "Industrial City", "specialty": "อุตสาหกรรมเหล็กกล้าพิเศษและอาวุธปืน Steyr", "lon": 15.4395, "lat": 47.0707, "geo": [3909, 1276], "x": 520, "y": 183, "terrain": "mountain", "popM": 1.2, "infrastructure": 91, "economy": 90, "safety": 93}, {"id": "CITY_CZ_BUD", "name": "Budapest Danube Metropolis & Defense Hub (บูดาเปสต์)", "stateId": "CZ", "regionName": "Pannonian Basin Hungary", "isCapital": false, "urbanLevel": 5, "tier": 1, "archetype": "Industrial City", "specialty": "มหานครลุ่มน้ำดานูบและโรงงานผลิตยานเกราะ Lynx", "lon": 19.0402, "lat": 47.4979, "geo": [3981, 1265], "x": 529, "y": 181, "terrain": "plains", "popM": 3.1, "infrastructure": 88, "economy": 88, "safety": 87}, {"id": "CITY_CZ_BTS", "name": "Bratislava Danube River Port & Auto Core (บราติสลาวา)", "stateId": "CZ", "regionName": "Slovakia Western Core", "isCapital": false, "urbanLevel": 4, "tier": 2, "archetype": "Industrial City", "specialty": "ศูนย์การผลิตยานยนต์และปืนใหญ่อัตตาจร Zuzana", "lon": 17.1077, "lat": 48.1486, "geo": [3942, 1249], "x": 524, "y": 179, "terrain": "plains", "popM": 1.2, "infrastructure": 87, "economy": 87, "safety": 88}, {"id": "CITY_CZ_BRQ", "name": "Brno Czech Aero, Radar & Cyber Hub (เบอร์โน)", "stateId": "CZ", "regionName": "Moravia Tech Corridor", "isCapital": false, "urbanLevel": 4, "tier": 2, "archetype": "Technology City", "specialty": "ศูนย์วิจัยเรดาร์ Passive Vera-NG และอากาศยาน", "lon": 16.6068, "lat": 49.1951, "geo": [3932, 1222], "x": 523, "y": 174, "terrain": "plains", "popM": 1.1, "infrastructure": 88, "economy": 88, "safety": 90}, {"id": "CITY_RO_CND", "name": "Constanța Black Sea Fleet & NATO Airbase (คอนสตันซา)", "stateId": "RO", "regionName": "Black Sea Dobruja Coast", "isCapital": false, "urbanLevel": 4, "tier": 2, "archetype": "Port & Naval City", "specialty": "ท่าเรือใหญ่ที่สุดในทะเลดำและฐานบิน Mihail Kogălniceanu", "lon": 28.6348, "lat": 44.1598, "geo": [4173, 1349], "x": 545, "y": 192, "terrain": "plains", "popM": 1.4, "infrastructure": 85, "economy": 85, "safety": 86}, {"id": "CITY_RO_SOF", "name": "Sofia Balkan Tech & Ammunition Hub (โซเฟีย)", "stateId": "RO", "regionName": "Balkan Mountain Basin", "isCapital": false, "urbanLevel": 4, "tier": 2, "archetype": "Industrial City", "specialty": "ศูนย์ผลิตกระสุนปืนใหญ่มาตรฐานโซเวียต/นาโตและซอฟต์แวร์", "lon": 23.3219, "lat": 42.6977, "geo": [4066, 1384], "x": 535, "y": 198, "terrain": "mountain", "popM": 2.2, "infrastructure": 84, "economy": 84, "safety": 85}, {"id": "CITY_RO_BEG", "name": "Belgrade Danube-Sava Crossroads (เบลเกรด)", "stateId": "RO", "regionName": "Central Serbia Basin", "isCapital": false, "urbanLevel": 4, "tier": 2, "archetype": "Logistics Crossroads", "specialty": "ชุมทางคมนาคมและอุตสาหกรรมป้องกันประเทศแห่งบอลข่าน", "lon": 20.4489, "lat": 44.7866, "geo": [4009, 1333], "x": 530, "y": 191, "terrain": "plains", "popM": 2.3, "infrastructure": 83, "economy": 83, "safety": 83}, {"id": "CITY_RO_ZAG", "name": "Zagreb / Split Adriatic Maritime Gate (ซาเกร็บ)", "stateId": "RO", "regionName": "Croatia & Adriatic Coast", "isCapital": false, "urbanLevel": 4, "tier": 2, "archetype": "Logistics Crossroads", "specialty": "ศูนย์กลางอุตสาหกรรมโครเอเชียและท่าเรือทะเลเอเดรียติก", "lon": 15.9819, "lat": 45.815, "geo": [3920, 1308], "x": 520, "y": 188, "terrain": "plains", "popM": 1.6, "infrastructure": 86, "economy": 86, "safety": 88}, {"id": "CITY_GR_SKG", "name": "Thessaloniki / Alexandroupoli Balkan Gate (เทสซาโลนีกี)", "stateId": "GR", "regionName": "Macedonia & Northern Aegean", "isCapital": false, "urbanLevel": 4, "tier": 2, "archetype": "Port & Naval City", "specialty": "ท่าเรือส่งกำลังบำรุงทางทหารสู่ยุโรปตะวันออกและบอลข่าน", "lon": 22.9444, "lat": 40.6401, "geo": [4059, 1433], "x": 534, "y": 206, "terrain": "plains", "popM": 1.7, "infrastructure": 85, "economy": 84, "safety": 87}, {"id": "CITY_GR_HER", "name": "Souda Bay / Crete Mediterranean Fortress (ครีต)", "stateId": "GR", "regionName": "Crete Island Central Med", "isCapital": false, "urbanLevel": 3, "tier": 3, "archetype": "Port & Naval City", "specialty": "ฐานทัพเรือน้ำลึกอ่าวซูดาที่รองรับเรือบรรทุกเครื่องบินในเมดิเตอร์เรเนียน", "lon": 24.018, "lat": 35.5138, "geo": [4080, 1552], "x": 530, "y": 232, "terrain": "mountain", "popM": 0.9, "infrastructure": 86, "economy": 83, "safety": 89}, {"id": "CITY_GR_NIC", "name": "Nicosia / Limassol Eastern Med Watch (นิโคเซีย ไซปรัส)", "stateId": "GR", "regionName": "Cyprus Island", "isCapital": false, "urbanLevel": 3, "tier": 3, "archetype": "Financial & Commercial Hub", "specialty": "จุดยุทธศาสตร์การเงินและเรดาร์เฝ้าระวังลิแวนต์-สุเอซ", "lon": 33.3823, "lat": 35.1856, "geo": [4268, 1560], "x": 549, "y": 242, "terrain": "plains", "popM": 1.1, "infrastructure": 86, "economy": 87, "safety": 86}, {"id": "CITY_PT_OPO", "name": "Porto Northern Industrial & Atlantic Tech (ปอร์โต)", "stateId": "PT", "regionName": "Douro Littoral North", "isCapital": false, "urbanLevel": 4, "tier": 2, "archetype": "Industrial City", "specialty": "ศูนย์อุตสาหกรรมการผลิตและวิศวกรรมภาคเหนือของโปรตุเกส", "lon": -8.6291, "lat": 41.1579, "geo": [3427, 1421], "x": 436, "y": 206, "terrain": "plains", "popM": 1.8, "infrastructure": 87, "economy": 86, "safety": 89}, {"id": "CITY_PT_SIN", "name": "Sines Deepwater LNG & Transatlantic Cable Hub (ซีเนส)", "stateId": "PT", "regionName": "Alentejo Atlantic Coast", "isCapital": false, "urbanLevel": 3, "tier": 3, "archetype": "Port & Naval City", "specialty": "ท่าเรือน้ำลึกคลังก๊าซ LNG และจุดขึ้นสายเคเบิลใต้น้ำข้ามแอตแลนติก", "lon": -8.8698, "lat": 37.9562, "geo": [3423, 1496], "x": 436, "y": 220, "terrain": "plains", "popM": 0.6, "infrastructure": 88, "economy": 87, "safety": 90}, {"id": "CITY_IE_ORK", "name": "Cork Pharma, Biotech & Celtic Sea Port (คอร์ก)", "stateId": "IE", "regionName": "Munster Southern Coast", "isCapital": false, "urbanLevel": 4, "tier": 2, "archetype": "Technology City", "specialty": "คลัสเตอร์ผลิตยาและชีวภาพระดับโลกริมทะเลเคลติก", "lon": -8.4756, "lat": 51.8985, "geo": [3430, 1151], "x": 429, "y": 161, "terrain": "plains", "popM": 0.9, "infrastructure": 89, "economy": 91, "safety": 91}, {"id": "CITY_IE_REK", "name": "Reykjavik / Keflavik GIUK Gap Airbase (เรคยาวิก ไอซ์แลนด์)", "stateId": "IE", "regionName": "Iceland North Atlantic Ridge", "isCapital": false, "urbanLevel": 3, "tier": 3, "archetype": "Border Fortress City", "specialty": "ฐานบินเคฟลาวิกตรวจจับเรือดำน้ำช่องแคบ GIUK และพลังงานความร้อนใต้พิภพ", "lon": -21.9426, "lat": 64.1466, "geo": [3161, 794], "x": 406, "y": 92, "terrain": "mountain", "popM": 0.5, "infrastructure": 90, "economy": 90, "safety": 95}, {"id": "CITY_PL_VNO", "name": "Vilnius / Suwałki Gap Defense Hub (วิลนีอุส ลิทัวเนีย)", "stateId": "PL", "regionName": "Lithuania Suwałki Corridor", "isCapital": false, "urbanLevel": 4, "tier": 2, "archetype": "Border Fortress City", "specialty": "ปราการป้องกันช่องแคบซูวัลกีและเทคโนโลยีเลเซอร์บอลติก", "lon": 25.2797, "lat": 54.6872, "geo": [4106, 1075], "x": 545, "y": 149, "terrain": "plains", "popM": 1.3, "infrastructure": 86, "economy": 86, "safety": 87}, {"id": "CITY_PL_RIX", "name": "Riga Baltic Central Port & Drone Hub (ริกา ลัตเวีย)", "stateId": "PL", "regionName": "Gulf of Riga Latvia", "isCapital": false, "urbanLevel": 4, "tier": 2, "archetype": "Port & Naval City", "specialty": "ศูนย์บัญชาการกองกำลังผสมบอลติกและพันธมิตรโดรน", "lon": 24.1052, "lat": 56.9496, "geo": [4082, 1011], "x": 540, "y": 137, "terrain": "plains", "popM": 1.4, "infrastructure": 86, "economy": 85, "safety": 88}, {"id": "CITY_PL_TLL", "name": "Tallinn NATO Cyber Defense Center (ทาลลินน์ เอสโตเนีย)", "stateId": "PL", "regionName": "Gulf of Finland Estonia", "isCapital": false, "urbanLevel": 4, "tier": 2, "archetype": "Technology City", "specialty": "ศูนย์ความเป็นเลิศด้านสงครามไซเบอร์และรัฐบาลดิจิทัล", "lon": 24.7536, "lat": 59.437, "geo": [4095, 939], "x": 540, "y": 125, "terrain": "plains", "popM": 1.1, "infrastructure": 90, "economy": 89, "safety": 90}, {"id": "CITY_UA_IEV", "name": "Kyiv Dnieper Capital Fortress (เคียฟ)", "stateId": "UA", "regionName": "Middle Dnieper Heartland", "isCapital": true, "urbanLevel": 5, "tier": 1, "archetype": "Political Capital", "specialty": "เมืองหลวงและศูนย์บัญชาการป้องกันภัยทางอากาศ-อุตสาหกรรมโดรน", "lon": 30.5234, "lat": 50.4501, "geo": [4210, 1189], "x": 557, "y": 167, "terrain": "urban", "popM": 3.6, "infrastructure": 82, "economy": 80, "safety": 76}, {"id": "CITY_UA_ODS", "name": "Odesa Black Sea Grain & Naval Bastion (โอเดสซา)", "stateId": "UA", "regionName": "Northwestern Black Sea Coast", "isCapital": false, "urbanLevel": 4, "tier": 2, "archetype": "Port & Naval City", "specialty": "ท่าเรือส่งออกธัญพืชหลักและฐานโดรนโจมตีทางทะเล", "lon": 30.7233, "lat": 46.4825, "geo": [4214, 1291], "x": 552, "y": 183, "terrain": "plains", "popM": 1.5, "infrastructure": 80, "economy": 81, "safety": 74}, {"id": "CITY_UA_LWO", "name": "Lviv Western Logistics & Rail Gateway (ลวีฟ)", "stateId": "UA", "regionName": "Galicia Western Border", "isCapital": false, "urbanLevel": 4, "tier": 2, "archetype": "Logistics Crossroads", "specialty": "ชุมทางรับส่งกำลังบำรุงและอาวุธยุทโธปกรณ์จากยุโรปตะวันตก", "lon": 24.0297, "lat": 49.8397, "geo": [4081, 1205], "x": 541, "y": 171, "terrain": "plains", "popM": 1.4, "infrastructure": 84, "economy": 82, "safety": 82}, {"id": "CITY_UA_DNK", "name": "Dnipro / Zaporizhzhia Heavy Armor & Rocket Core (ดนีโปร)", "stateId": "UA", "regionName": "Southeastern Industrial Bend", "isCapital": false, "urbanLevel": 4, "tier": 2, "archetype": "Industrial City", "specialty": "ฐานอุตสาหกรรมจรวด ยานเกราะ และพลังงานลุ่มน้ำดนีเปอร์", "lon": 35.0462, "lat": 48.4647, "geo": [4301, 1241], "x": 564, "y": 176, "terrain": "plains", "popM": 1.6, "infrastructure": 79, "economy": 79, "safety": 72}, {"id": "CITY_UA_HRK", "name": "Kharkiv Northeastern Frontline Bastion (คาร์คิฟ)", "stateId": "UA", "regionName": "Sloboda Eastern Frontier", "isCapital": false, "urbanLevel": 4, "tier": 2, "archetype": "Border Fortress City", "specialty": "ศูนย์วิศวกรรมรถถัง Morozov และปราการแนวหน้าฝั่งตะวันออกเฉียงเหนือ", "lon": 36.2304, "lat": 49.9935, "geo": [4325, 1201], "x": 570, "y": 169, "terrain": "plains", "popM": 1.8, "infrastructure": 78, "economy": 77, "safety": 70}, {"id": "CITY_UA_MSQ", "name": "Minsk Belarusian Rail & Heavy Truck Hub (มินสค์)", "stateId": "UA", "regionName": "Belarus Central Plain", "isCapital": false, "urbanLevel": 4, "tier": 2, "archetype": "Industrial City", "specialty": "ชุมทางรถไฟยุโรปตะวันออกและฐานผลิตรถบรรทุกขีปนาวุธ MZKT", "lon": 27.5615, "lat": 53.9045, "geo": [4151, 1096], "x": 552, "y": 152, "terrain": "plains", "popM": 2.4, "infrastructure": 83, "economy": 81, "safety": 82}, {"id": "CITY_KZ_NQZ", "name": "Astana Eurasian Steppe Capital (อัสตานา)", "stateId": "KZ", "regionName": "Northern Kazakh Steppe", "isCapital": true, "urbanLevel": 5, "tier": 1, "archetype": "Political Capital", "specialty": "เมืองหลวงศูนย์กลางการเงินและการทูตแห่งเอเชียกลาง", "lon": 71.4491, "lat": 51.1694, "geo": [5029, 1170], "x": 665, "y": 167, "terrain": "plains", "popM": 1.6, "infrastructure": 86, "economy": 87, "safety": 86}, {"id": "CITY_KZ_ALA", "name": "Almaty Tian Shan Commercial Metropolis (อัลมาตี)", "stateId": "KZ", "regionName": "Southeastern Semirechye", "isCapital": false, "urbanLevel": 5, "tier": 1, "archetype": "Financial & Commercial Hub", "specialty": "มหานครการค้าและชุมทางรถไฟเชื่อมซินเจียง-เอเชียกลาง", "lon": 76.8897, "lat": 43.2389, "geo": [5138, 1371], "x": 666, "y": 205, "terrain": "mountain", "popM": 2.3, "infrastructure": 85, "economy": 88, "safety": 85}, {"id": "CITY_KZ_TAS", "name": "Tashkent Central Asian Industrial Heart (ทาชเคนต์ อุซเบกิสถาน)", "stateId": "KZ", "regionName": "Chirchiq Valley Uzbekistan", "isCapital": false, "urbanLevel": 5, "tier": 1, "archetype": "Industrial City", "specialty": "มหานครที่มีประชากรมากที่สุดในเอเชียกลาง ฐานการบินและสิ่งทอ", "lon": 69.2401, "lat": 41.2995, "geo": [4985, 1418], "x": 652, "y": 216, "terrain": "plains", "popM": 3.2, "infrastructure": 83, "economy": 84, "safety": 84}, {"id": "CITY_KZ_SCO", "name": "Aktau / Tengiz Caspian Oil & Uranium Port (อักเตา ทะเลแคสเปียน)", "stateId": "KZ", "regionName": "Mangystau Caspian Coast", "isCapital": false, "urbanLevel": 4, "tier": 2, "archetype": "Resource & Mining City", "specialty": "ท่าเรือส่งออกน้ำมันดิบและแร่ยูเรเนียมข้ามทะเลแคสเปียน (Middle Corridor)", "lon": 51.1975, "lat": 43.6532, "geo": [4624, 1361], "x": 604, "y": 202, "terrain": "desert", "popM": 0.9, "infrastructure": 82, "economy": 88, "safety": 85}, {"id": "CITY_KZ_ASB", "name": "Ashgabat / Türkmenbaşy Gas Hub (อาชกาบัต เติร์กเมนิสถาน)", "stateId": "KZ", "regionName": "Karakum & Southern Caspian", "isCapital": false, "urbanLevel": 4, "tier": 2, "archetype": "Resource & Mining City", "specialty": "คลังก๊าซธรรมชาติสำรองอันดับต้นของโลกและท่อส่งก๊าซสู่จีน", "lon": 58.3833, "lat": 37.9601, "geo": [4768, 1496], "x": 623, "y": 230, "terrain": "desert", "popM": 1.2, "infrastructure": 81, "economy": 85, "safety": 84}, {"id": "CITY_KZ_FRU", "name": "Bishkek / Dushanbe Mountain Pass (บิชเคก-ดูชานเบ)", "stateId": "KZ", "regionName": "Tian Shan & Pamir Highlands", "isCapital": false, "urbanLevel": 3, "tier": 3, "archetype": "Border Fortress City", "specialty": "จุดยุทธศาสตร์ช่องเขาเทียนชาน-ปามีร์และเหมืองทองคำ", "lon": 74.5698, "lat": 42.8746, "geo": [5091, 1380], "x": 662, "y": 207, "terrain": "mountain", "popM": 1.5, "infrastructure": 78, "economy": 77, "safety": 81}, {"id": "CITY_MN_ULN", "name": "Ulaanbaatar Steppe Capital (อูลานบาตอร์)", "stateId": "MN", "regionName": "Tuul River Valley", "isCapital": true, "urbanLevel": 4, "tier": 1, "archetype": "Political Capital", "specialty": "เมืองหลวงและชุมทางรถไฟสายทรานส์มองโกเลียเชื่อมรัสเซีย-จีน", "lon": 106.9057, "lat": 47.8864, "geo": [5738, 1255], "x": 743, "y": 175, "terrain": "mountain", "popM": 1.7, "infrastructure": 79, "economy": 80, "safety": 84}, {"id": "CITY_MN_ERD", "name": "Erdenet / Oyu Tolgoi Copper-Gold Giant (เออร์เดเนต)", "stateId": "MN", "regionName": "Northern & Gobi Mining Belt", "isCapital": false, "urbanLevel": 3, "tier": 3, "archetype": "Resource & Mining City", "specialty": "หนึ่งในเหมืองแร่ทองแดงและทองคำที่ใหญ่ที่สุดในโลก", "lon": 104.0436, "lat": 49.0278, "geo": [5681, 1226], "x": 737, "y": 171, "terrain": "mountain", "popM": 0.6, "infrastructure": 77, "economy": 83, "safety": 85}, {"id": "CITY_MN_COI", "name": "Choibalsan Eastern Steppe Watch (ชอยบัลซัน)", "stateId": "MN", "regionName": "Dornod Eastern Plains", "isCapital": false, "urbanLevel": 3, "tier": 3, "archetype": "Resource & Mining City", "specialty": "ศูนย์โลจิสติกส์และเหมืองยูเรเนียมภาคตะวันออกของมองโกเลีย", "lon": 114.5326, "lat": 48.0726, "geo": [5891, 1251], "x": 764, "y": 172, "terrain": "plains", "popM": 0.4, "infrastructure": 74, "economy": 76, "safety": 84}, {"id": "CITY_KP_FNJ", "name": "Pyongyang Supreme Command Capital (เปียงยาง)", "stateId": "KP", "regionName": "Taedong River Basin", "isCapital": true, "urbanLevel": 4, "tier": 1, "archetype": "Political Capital", "specialty": "ศูนย์บัญชาการสูงสุดและฐานขีปนาวุธยุทธศาสตร์", "lon": 125.7625, "lat": 39.0392, "geo": [6115, 1471], "x": 808, "y": 206, "terrain": "urban", "popM": 3.1, "infrastructure": 78, "economy": 74, "safety": 88}, {"id": "CITY_KP_WOS", "name": "Wonsan / Sinpo Ballistic Submarine Base (วอนซาน)", "stateId": "KP", "regionName": "East Korea Bay Coast", "isCapital": false, "urbanLevel": 3, "tier": 3, "archetype": "Port & Naval City", "specialty": "อู่ต่อเรือดำน้ำติดขีปนาวุธและฐานทัพเรือฝั่งตะวันออก", "lon": 127.4436, "lat": 39.1528, "geo": [6149, 1468], "x": 814, "y": 204, "terrain": "mountain", "popM": 0.9, "infrastructure": 75, "economy": 72, "safety": 86}, {"id": "CITY_KP_RSO", "name": "Chongjin / Rajin Northern Border Port (ช็องจิน)", "stateId": "KP", "regionName": "North Hamgyong Coast", "isCapital": false, "urbanLevel": 3, "tier": 3, "archetype": "Industrial City", "specialty": "อุตสาหกรรมเหล็กกล้าและท่าเรือเชื่อมต่อพรมแดนรัสเซีย-จีน", "lon": 129.7758, "lat": 41.7956, "geo": [6196, 1406], "x": 813, "y": 185, "terrain": "mountain", "popM": 0.8, "infrastructure": 74, "economy": 72, "safety": 85}, {"id": "CITY_TW_TPE", "name": "Taipei / Keelung Northern Command (ไทเป)", "stateId": "TW", "regionName": "Taipei Basin Northern Tip", "isCapital": true, "urbanLevel": 5, "tier": 1, "archetype": "Political Capital", "specialty": "เมืองหลวง ศูนย์การเงิน และระบบป้องกันภัยทางอากาศหนาแน่นสูง", "lon": 121.5654, "lat": 25.033, "geo": [6031, 1783], "x": 799, "y": 268, "terrain": "urban", "popM": 7.1, "infrastructure": 95, "economy": 96, "safety": 92}, {"id": "CITY_TW_HSZ", "name": "Hsinchu TSMC Global Wafer Fab Core (ซินจู๋)", "stateId": "TW", "regionName": "Northwest Silicon Shield", "isCapital": false, "urbanLevel": 5, "tier": 1, "archetype": "Technology City", "specialty": "หัวใจโรงงานผลิตชิปเซมิคอนดักเตอร์ TSMC ที่โลกขาดไม่ได้", "lon": 120.9675, "lat": 24.8138, "geo": [6019, 1787], "x": 797, "y": 269, "terrain": "plains", "popM": 1.6, "infrastructure": 97, "economy": 99, "safety": 93}, {"id": "CITY_TW_KHH", "name": "Kaohsiung / Zuoying Fleet & Mega Port (เกาสง)", "stateId": "TW", "regionName": "Southwestern Taiwan Strait", "isCapital": false, "urbanLevel": 5, "tier": 1, "archetype": "Port & Naval City", "specialty": "ท่าเรือน้ำลึกและฐานทัพเรือหลักควบคุมช่องแคบฟอร์โมซาและช่องแคบลูซอน", "lon": 120.3014, "lat": 22.6273, "geo": [6006, 1833], "x": 796, "y": 279, "terrain": "urban", "popM": 2.8, "infrastructure": 93, "economy": 93, "safety": 90}, {"id": "CITY_LA_VTE", "name": "Vientiane Mekong Rail Capital (เวียงจันทน์)", "stateId": "LA", "regionName": "Vientiane Plain Mekong", "isCapital": true, "urbanLevel": 4, "tier": 1, "archetype": "Political Capital", "specialty": "เมืองหลวงและชุมทางรถไฟลาว-จีน เชื่อมต่อหนองคาย-ประเทศไทย", "lon": 102.6331, "lat": 17.9757, "geo": [5653, 1930], "x": 748, "y": 322, "terrain": "plains", "popM": 1.1, "infrastructure": 80, "economy": 81, "safety": 85}, {"id": "CITY_LA_PNH", "name": "Phnom Penh Mekong-Tonle Sap Metropolis (พนมเปญ)", "stateId": "LA", "regionName": "Four Rivers Cambodia Core", "isCapital": false, "urbanLevel": 4, "tier": 2, "archetype": "Financial & Commercial Hub", "specialty": "ศูนย์กลางการปกครองและการค้าลุ่มน้ำโขงตอนล่าง", "lon": 104.9282, "lat": 11.5564, "geo": [5699, 2062], "x": 759, "y": 355, "terrain": "plains", "popM": 2.4, "infrastructure": 80, "economy": 82, "safety": 82}, {"id": "CITY_LA_KOS", "name": "Sihanoukville / Ream Gulf Naval Port (สีหนุวิลล์)", "stateId": "LA", "regionName": "Gulf of Thailand Coast", "isCapital": false, "urbanLevel": 4, "tier": 2, "archetype": "Port & Naval City", "specialty": "ท่าเรือน้ำลึกและฐานทัพเรือเรียมริมอ่าวไทย", "lon": 103.5296, "lat": 10.6253, "geo": [5671, 2080], "x": 755, "y": 359, "terrain": "plains", "popM": 0.8, "infrastructure": 82, "economy": 84, "safety": 80}, {"id": "CITY_LA_LPQ", "name": "Luang Prabang Northern Mekong Hydro Hub (หลวงพระบาง)", "stateId": "LA", "regionName": "Northern Laos Highlands", "isCapital": false, "urbanLevel": 3, "tier": 3, "archetype": "Resource & Mining City", "specialty": "เขื่อนผลิตไฟฟ้าพลังน้ำลุ่มน้ำโขงและเส้นทางรถไฟสายเหนือ", "lon": 102.1347, "lat": 19.8856, "geo": [5643, 1891], "x": 745, "y": 314, "terrain": "mountain", "popM": 0.6, "infrastructure": 78, "economy": 79, "safety": 86}, {"id": "CITY_IQ_BGW", "name": "Baghdad Tigris Capital (แบกแดด)", "stateId": "IQ", "regionName": "Central Mesopotamia Basin", "isCapital": true, "urbanLevel": 5, "tier": 1, "archetype": "Political Capital", "specialty": "เมืองหลวงศูนย์กลางลุ่มแม่น้ำไทกริส-ยูเฟรทีส", "lon": 44.3661, "lat": 33.3152, "geo": [4487, 1602], "x": 575, "y": 252, "terrain": "plains", "popM": 7.6, "infrastructure": 76, "economy": 78, "safety": 68}, {"id": "CITY_IQ_BSR", "name": "Basra Persian Gulf Oil Mega Terminal (บัสรา)", "stateId": "IQ", "regionName": "Shatt al-Arab Southern Oil Belt", "isCapital": false, "urbanLevel": 4, "tier": 2, "archetype": "Resource & Mining City", "specialty": "คลังส่งออกน้ำมันดิบหลักของอิรักออกสู่อ่าวเปอร์เซีย", "lon": 47.7835, "lat": 30.5081, "geo": [4556, 1664], "x": 582, "y": 265, "terrain": "desert", "popM": 2.5, "infrastructure": 78, "economy": 88, "safety": 70}, {"id": "CITY_IQ_DAM", "name": "Damascus / Tartus Levant Hub (ดามัสกัส)", "stateId": "IQ", "regionName": "Syrian Levant Corridor", "isCapital": false, "urbanLevel": 4, "tier": 2, "archetype": "Border Fortress City", "specialty": "ศูนย์ยุทธศาสตร์ลิแวนต์และทางออกสู่ฐานทัพเรือเมดิเตอร์เรเนียน", "lon": 36.2765, "lat": 33.5138, "geo": [4326, 1598], "x": 555, "y": 251, "terrain": "desert", "popM": 2.6, "infrastructure": 72, "economy": 71, "safety": 65}, {"id": "CITY_IQ_AMM", "name": "Amman / Beirut Levant Finance & Air Gate (อัมมาน-เบรุต)", "stateId": "IQ", "regionName": "Jordan-Lebanon Highland", "isCapital": false, "urbanLevel": 4, "tier": 2, "archetype": "Logistics Crossroads", "specialty": "ศูนย์กลางการทูต โลจิสติกส์ และการเงินแห่งลิแวนต์", "lon": 35.9106, "lat": 31.9539, "geo": [4318, 1632], "x": 552, "y": 259, "terrain": "mountain", "popM": 4.1, "infrastructure": 82, "economy": 82, "safety": 79}, {"id": "CITY_IQ_SAH", "name": "Sanaa / Aden Bab el-Mandeb Chokepoint (เอเดน-ซานา)", "stateId": "IQ", "regionName": "Red Sea & Gulf of Aden Gate", "isCapital": false, "urbanLevel": 3, "tier": 3, "archetype": "Port & Naval City", "specialty": "จุดควบคุมช่องแคบบับเอลมันเดบ ทางเข้าทะเลแดงและคลองสุเอซ", "lon": 45.0187, "lat": 12.7855, "geo": [4500, 2037], "x": 577, "y": 329, "terrain": "mountain", "popM": 2.2, "infrastructure": 68, "economy": 70, "safety": 60}, {"id": "CITY_IQ_KBL", "name": "Kabul Hindu Kush Mountain Bastion (คาบูล)", "stateId": "IQ", "regionName": "Hindu Kush Afghanistan", "isCapital": false, "urbanLevel": 3, "tier": 3, "archetype": "Border Fortress City", "specialty": "ป้อมปราการภูเขาฮินดูกูชและแหล่งแร่ลิเธียม-ทองแดงสำรอง", "lon": 69.2075, "lat": 34.5553, "geo": [4984, 1574], "x": 651, "y": 251, "terrain": "mountain", "popM": 4.4, "infrastructure": 66, "economy": 65, "safety": 62}, {"id": "CITY_RU_YKS", "name": "Yakutsk Lena Permafrost Diamond & Gas Hub (ยาคุตสค์)", "stateId": "RU", "regionName": "Sakha Republic East Siberia", "isCapital": false, "urbanLevel": 3, "tier": 3, "archetype": "Resource & Mining City", "specialty": "ศูนย์กลางเพชร ทองคำ และก๊าซธรรมชาติแห่งไซบีเรียตะวันออก", "lon": 129.7327, "lat": 62.0355, "geo": [6195, 860], "x": 829, "y": 114, "terrain": "forest", "popM": 0.5, "infrastructure": 76, "economy": 82, "safety": 85}, {"id": "CITY_RU_NSK", "name": "Norilsk / Dudinka Arctic Nickel & Palladium Giant (โนริลสค์)", "stateId": "RU", "regionName": "Taimyr Arctic Siberia", "isCapital": false, "urbanLevel": 3, "tier": 3, "archetype": "Resource & Mining City", "specialty": "แหล่งผลิตนิกเกิล แพลเลเดียม และแร่ยุทธศาสตร์อันดับหนึ่งของอาร์กติก", "lon": 88.1893, "lat": 69.3558, "geo": [5364, 619], "x": 716, "y": 67, "terrain": "mountain", "popM": 0.4, "infrastructure": 78, "economy": 86, "safety": 84}, {"id": "CITY_RU_OMS", "name": "Omsk Western Siberian Tank & Refinery Hub (ออมสค์)", "stateId": "RU", "regionName": "Irtysh Basin West Siberia", "isCapital": false, "urbanLevel": 4, "tier": 2, "archetype": "Industrial City", "specialty": "โรงกลั่นน้ำมันขนาดใหญ่และฐานผลิตยานเกราะไซบีเรียตะวันตก", "lon": 73.3682, "lat": 54.9885, "geo": [5067, 1067], "x": 673, "y": 149, "terrain": "plains", "popM": 1.2, "infrastructure": 82, "economy": 83, "safety": 86}, {"id": "CITY_RU_PKC", "name": "Petropavlovsk-Kamchatsky Pacific Nuclear Sub Base (คัมชัตคา)", "stateId": "RU", "regionName": "Kamchatka Peninsula Far East", "isCapital": false, "urbanLevel": 3, "tier": 3, "archetype": "Port & Naval City", "specialty": "ฐานทัพเรือดำน้ำนิวเคลียร์ขีปนาวุธข้ามทวีปออกสู่มหาสมุทรแปซิฟิกโดยตรง", "lon": 158.6559, "lat": 53.0245, "geo": [6773, 1120], "x": 909, "y": 164, "terrain": "mountain", "popM": 0.3, "infrastructure": 80, "economy": 79, "safety": 89}, {"id": "CITY_RU_ARH", "name": "Arkhangelsk / Severodvinsk White Sea Submarine Yard (อาร์คังเกลสค์)", "stateId": "RU", "regionName": "White Sea Northern Russia", "isCapital": false, "urbanLevel": 4, "tier": 2, "archetype": "Port & Naval City", "specialty": "อู่ต่อเรือดำน้ำนิวเคลียร์ Sevmash ที่ใหญ่ที่สุดของรัสเซีย", "lon": 40.5158, "lat": 64.5399, "geo": [4410, 781], "x": 589, "y": 110, "terrain": "forest", "popM": 0.7, "infrastructure": 83, "economy": 82, "safety": 88}, {"id": "CITY_CN_LXA", "name": "Lhasa Tibetan Plateau Strategic Rail & Air Hub (ลาซา)", "stateId": "CN", "regionName": "Tibetan Plateau Southwest", "isCapital": false, "urbanLevel": 3, "tier": 3, "archetype": "Border Fortress City", "specialty": "ศูนย์ยุทธศาสตร์ที่ราบสูงทิเบต พลังงานน้ำ และเรดาร์แนวหน้าหิมาลัย", "lon": 91.1409, "lat": 29.6456, "geo": [5423, 1683], "x": 699, "y": 267, "terrain": "mountain", "popM": 0.9, "infrastructure": 86, "economy": 83, "safety": 90}, {"id": "CITY_CN_LHW", "name": "Lanzhou / Jiuquan Space & Nuclear Fuel Core (หลานโจว)", "stateId": "CN", "regionName": "Hexi Corridor Gansu", "isCapital": false, "urbanLevel": 4, "tier": 2, "archetype": "Technology City", "specialty": "ชุมทางระเบียงเหอซี ศูนย์ปล่อยยานอวกาศจิ่วเฉวียน และพลังงานนิวเคลียร์", "lon": 103.8343, "lat": 36.0611, "geo": [5677, 1540], "x": 724, "y": 223, "terrain": "desert", "popM": 4.3, "infrastructure": 88, "economy": 86, "safety": 90}, {"id": "CITY_CN_HET", "name": "Hohhot / Baotou Global Rare Earth Capital (ฮูฮอต-เปาโถว)", "stateId": "CN", "regionName": "Inner Mongolia Steppe", "isCapital": false, "urbanLevel": 4, "tier": 2, "archetype": "Resource & Mining City", "specialty": "เมืองหลวงแร่หายาก (Rare Earths) ที่ใหญ่ที่สุดในโลก", "lon": 111.6708, "lat": 40.8426, "geo": [5833, 1429], "x": 750, "y": 202, "terrain": "plains", "popM": 3.5, "infrastructure": 88, "economy": 89, "safety": 90}, {"id": "CITY_CN_KHG", "name": "Kashgar CPEC Energy & Central Asia Gate (คัชการ์)", "stateId": "CN", "regionName": "Tarim Basin Westernmost Gate", "isCapital": false, "urbanLevel": 3, "tier": 3, "archetype": "Logistics Crossroads", "specialty": "จุดเริ่มต้นระเบียงเศรษฐกิจจีน-ปากีสถาน (CPEC) เชื่อมมหาสมุทรอินเดีย", "lon": 75.9898, "lat": 39.4677, "geo": [5120, 1461], "x": 664, "y": 225, "terrain": "desert", "popM": 1.2, "infrastructure": 83, "economy": 82, "safety": 87}, {"id": "CITY_IN_DAC", "name": "Dhaka / Chittagong Bengal Mega Textile & Port (ธากา)", "stateId": "IN", "regionName": "Padma-Meghna Bengal Delta", "isCapital": false, "urbanLevel": 5, "tier": 1, "archetype": "Industrial City", "specialty": "มหานครอุตสาหกรรมสิ่งทอและท่าเรืออ่าวเบงกอลตะวันออก", "lon": 90.4125, "lat": 23.8103, "geo": [5408, 1808], "x": 706, "y": 301, "terrain": "plains", "popM": 16.5, "infrastructure": 79, "economy": 82, "safety": 79}, {"id": "CITY_IN_CMB", "name": "Colombo / Hambantota Indian Ocean Sea Lane Hub (โคลัมโบ)", "stateId": "IN", "regionName": "Sri Lanka Island Chokepoint", "isCapital": false, "urbanLevel": 4, "tier": 2, "archetype": "Port & Naval City", "specialty": "จุดแวะพักเรือขนส่งสินค้าและพลังงานกึ่งกลางมหาสมุทรอินเดีย", "lon": 79.8612, "lat": 6.9271, "geo": [5197, 2155], "x": 683, "y": 374, "terrain": "plains", "popM": 2.4, "infrastructure": 83, "economy": 84, "safety": 83}, {"id": "CITY_IN_KTM", "name": "Kathmandu Himalayan Pass Capital (กาฐมาณฑุ)", "stateId": "IN", "regionName": "Himalayan Central Valley", "isCapital": false, "urbanLevel": 3, "tier": 3, "archetype": "Border Fortress City", "specialty": "จุดยุทธศาสตร์เทือกเขาหิมาลัยคั่นกลางระหว่างอินเดียและทิเบต", "lon": 85.324, "lat": 27.7172, "geo": [5306, 1725], "x": 691, "y": 283, "terrain": "mountain", "popM": 1.8, "infrastructure": 76, "economy": 76, "safety": 82}, {"id": "CITY_TR_BAK", "name": "Baku Caspian Oil & Pipeline Metropolis (บากู)", "stateId": "TR", "regionName": "Absheron Caspian Coast", "isCapital": false, "urbanLevel": 4, "tier": 2, "archetype": "Resource & Mining City", "specialty": "ศูนย์ส่งออกน้ำมันและก๊าซธรรมชาติแคสเปียนผ่านท่อ BTC สู่เมดิเตอร์เรเนียน", "lon": 49.8671, "lat": 40.4093, "geo": [4597, 1439], "x": 597, "y": 217, "terrain": "plains", "popM": 2.4, "infrastructure": 86, "economy": 89, "safety": 84}, {"id": "CITY_TR_TBS", "name": "Tbilisi Caucasus Transit & Black Sea Corridor (ทบิลิซี)", "stateId": "TR", "regionName": "Caucasus Mountains Valley", "isCapital": false, "urbanLevel": 4, "tier": 2, "archetype": "Logistics Crossroads", "specialty": "ชุมทางท่อส่งพลังงานและทางรถไฟเชื่อมทะเลแคสเปียนกับทะเลดำ", "lon": 44.8271, "lat": 41.7151, "geo": [4497, 1408], "x": 583, "y": 210, "terrain": "mountain", "popM": 1.5, "infrastructure": 83, "economy": 82, "safety": 84}, {"id": "CITY_DZ_ALG", "name": "Algiers Mediterranean Capital & Naval Bastion (แอลเจียร์)", "stateId": "DZ", "regionName": "Tell Atlas Med Coast", "isCapital": true, "urbanLevel": 5, "tier": 1, "archetype": "Political Capital", "specialty": "เมืองหลวงและฐานทัพเรือดำน้ำ Kilo ที่เข้มแข็งที่สุดในแอฟริกาตะวันตกเฉียงเหนือ", "lon": 3.0588, "lat": 36.7538, "geo": [3661, 1524], "x": 475, "y": 226, "terrain": "urban", "popM": 3.9, "infrastructure": 84, "economy": 85, "safety": 83}, {"id": "CITY_DZ_CAS", "name": "Casablanca / Tangier Med Atlantic Mega Port (คาซาบลังกา)", "stateId": "DZ", "regionName": "Morocco Atlantic & Gibraltar", "isCapital": false, "urbanLevel": 5, "tier": 1, "archetype": "Port & Naval City", "specialty": "ศูนย์การเงิน ยานยนต์ ฟอสเฟต และท่าเรือ Tanger-Med คุมปากช่องแคบยิบรอลตาร์", "lon": -7.5898, "lat": 33.5731, "geo": [3448, 1596], "x": 439, "y": 239, "terrain": "plains", "popM": 4.3, "infrastructure": 87, "economy": 88, "safety": 85}, {"id": "CITY_DZ_TIP", "name": "Tripoli / Sirte Central Med Energy Port (ตริโปลี ลิเบีย)", "stateId": "DZ", "regionName": "Tripolitania Med Coast", "isCapital": false, "urbanLevel": 4, "tier": 2, "archetype": "Resource & Mining City", "specialty": "ท่าเรือส่งออกน้ำมันดิบเบาน้ำมันหวานสู่ยุโรปใต้", "lon": 13.1913, "lat": 32.8872, "geo": [3864, 1612], "x": 501, "y": 243, "terrain": "desert", "popM": 2.2, "infrastructure": 76, "economy": 82, "safety": 70}, {"id": "CITY_DZ_TUN", "name": "Tunis Sicily Strait Maritime Gate (ตูนิส)", "stateId": "DZ", "regionName": "Gulf of Tunis Chokepoint", "isCapital": false, "urbanLevel": 4, "tier": 2, "archetype": "Port & Naval City", "specialty": "จุดยุทธศาสตร์ควบคุมช่องแคบซิซิลีแบ่งเมดิเตอร์เรเนียนตะวันตก-ตะวันออก", "lon": 10.1815, "lat": 36.8065, "geo": [3804, 1523], "x": 497, "y": 227, "terrain": "plains", "popM": 2.4, "infrastructure": 82, "economy": 82, "safety": 80}, {"id": "CITY_DZ_TMR", "name": "Tamanrasset / Hassi Messaoud Central Sahara Energy & Airbase (ทามันราสเซต)", "stateId": "DZ", "regionName": "Ahaggar Central Sahara", "isCapital": false, "urbanLevel": 3, "tier": 3, "archetype": "Resource & Mining City", "specialty": "ฐานทัพอากาศและแหล่งก๊าซธรรมชาติใจกลางทะเลทรายซาฮารา", "lon": 5.5228, "lat": 22.785, "geo": [3710, 1830], "x": 474, "y": 287, "terrain": "desert", "popM": 0.6, "infrastructure": 76, "economy": 84, "safety": 78}, {"id": "CITY_DZ_NKC", "name": "Nouakchott Atlantic Iron Ore & Gas Coast (นูแอกชอต มอริเตเนีย)", "stateId": "DZ", "regionName": "Western Sahara Atlantic Coast", "isCapital": false, "urbanLevel": 3, "tier": 3, "archetype": "Resource & Mining City", "specialty": "ท่าเรือส่งออกแร่เหล็กซาฮาราและแหล่งก๊าซนอกชายฝั่งแอตแลนติก", "lon": -15.9582, "lat": 18.0735, "geo": [3281, 1928], "x": 412, "y": 304, "terrain": "desert", "popM": 1.3, "infrastructure": 74, "economy": 77, "safety": 76}, {"id": "CITY_SN_DKR", "name": "Dakar Cape Verde Atlantic Capital Port (ดาการ์ เซเนกัล)", "stateId": "SN", "regionName": "Cap-Vert Peninsula Westernmost Africa", "isCapital": true, "urbanLevel": 4, "tier": 1, "archetype": "Political Capital", "specialty": "ท่าเรือน้ำลึกและศูนย์บัญชาการทางทะเลจุดตะวันตกสุดของทวีปแอฟริกา", "lon": -17.4677, "lat": 14.7167, "geo": [3251, 1997], "x": 407, "y": 317, "terrain": "urban", "popM": 3.4, "infrastructure": 83, "economy": 84, "safety": 83}, {"id": "CITY_SN_ACC", "name": "Accra / Tema Gold Coast Metropolis (อักกรา กานา)", "stateId": "SN", "regionName": "Gulf of Guinea Gold Coast", "isCapital": false, "urbanLevel": 4, "tier": 2, "archetype": "Financial & Commercial Hub", "specialty": "ศูนย์การค้า ทองคำ และเทคโนโลยีแห่งอ่าวกินี", "lon": -0.187, "lat": 5.6037, "geo": [3596, 2181], "x": 454, "y": 352, "terrain": "plains", "popM": 4.1, "infrastructure": 82, "economy": 84, "safety": 83}, {"id": "CITY_SN_ABJ", "name": "Abidjan West African Financial & Cocoa Port (อาบีจาน)", "stateId": "SN", "regionName": "Ébrié Lagoon Ivory Coast", "isCapital": false, "urbanLevel": 5, "tier": 1, "archetype": "Port & Naval City", "specialty": "ศูนย์กลางธนาคารและการส่งออกสินค้าเกษตรที่ใหญ่ที่สุดในแอฟริกาตะวันตกที่ใช้ภาษาฝรั่งเศส", "lon": -4.0083, "lat": 5.36, "geo": [3520, 2186], "x": 443, "y": 353, "terrain": "urban", "popM": 5.5, "infrastructure": 83, "economy": 85, "safety": 80}, {"id": "CITY_SN_BKO", "name": "Bamako Niger River & Gold Mining Hub (บามาโก มาลี)", "stateId": "SN", "regionName": "Upper Niger Sahel Basin", "isCapital": false, "urbanLevel": 4, "tier": 2, "archetype": "Resource & Mining City", "specialty": "ชุมทางแม่น้ำไนเจอร์และแหล่งเหมืองทองคำ-ลิเธียมในภูมิภาคซาเฮล", "lon": -8.0029, "lat": 12.6392, "geo": [3440, 2040], "x": 433, "y": 326, "terrain": "desert", "popM": 2.9, "infrastructure": 73, "economy": 75, "safety": 68}, {"id": "CITY_SN_NIM", "name": "Niamey / Arlit Uranium & Trans-Sahara Hub (นีอาเม ไนเจอร์)", "stateId": "SN", "regionName": "Middle Niger & Air Uranium Belt", "isCapital": false, "urbanLevel": 3, "tier": 3, "archetype": "Resource & Mining City", "specialty": "แหล่งแร่ยูเรเนียมยุทธศาสตร์และจุดตัดท่อส่งก๊าซข้ามซาฮารา", "lon": 2.1254, "lat": 13.5116, "geo": [3643, 2022], "x": 462, "y": 323, "terrain": "desert", "popM": 1.6, "infrastructure": 72, "economy": 76, "safety": 67}, {"id": "CITY_SN_CKY", "name": "Conakry / Simandou Bauxite & Iron Mega Port (โกนากรี กินี)", "stateId": "SN", "regionName": "Atlantic Guinea Coast", "isCapital": false, "urbanLevel": 3, "tier": 3, "archetype": "Resource & Mining City", "specialty": "แหล่งแร่บอกไซต์ (อะลูมิเนียม) และแร่เหล็กคุณภาพสูงระดับโลก", "lon": -13.5784, "lat": 9.6412, "geo": [3328, 2100], "x": 417, "y": 337, "terrain": "plains", "popM": 2.1, "infrastructure": 74, "economy": 80, "safety": 74}, {"id": "CITY_CD_FIH", "name": "Kinshasa / Brazzaville Congo River Megacity (กินชาซา)", "stateId": "CD", "regionName": "Lower Congo Pool", "isCapital": true, "urbanLevel": 5, "tier": 1, "archetype": "Political Capital", "specialty": "มหานครแฝดริมแม่น้ำคองโกและเขื่อนไฟฟ้าพลังน้ำ Inga", "lon": 15.2663, "lat": -4.4419, "geo": [3905, 2383], "x": 495, "y": 391, "terrain": "urban", "popM": 16.3, "infrastructure": 76, "economy": 79, "safety": 72}, {"id": "CITY_CD_LAD", "name": "Luanda Atlantic Oil & Lobito Corridor Port (ลูอันดา แองโกลา)", "stateId": "CD", "regionName": "Angola Atlantic Coast", "isCapital": false, "urbanLevel": 5, "tier": 1, "archetype": "Port & Naval City", "specialty": "ศูนย์ส่งออกน้ำมันดิบแอตแลนติกใต้และต้นทางรถไฟขนแร่ Lobito Corridor", "lon": 13.2343, "lat": -8.839, "geo": [3865, 2471], "x": 489, "y": 407, "terrain": "urban", "popM": 8.9, "infrastructure": 80, "economy": 86, "safety": 77}, {"id": "CITY_CD_FBM", "name": "Lubumbashi / Kolwezi World Cobalt & Copper Capital (ลูบุมบาชี)", "stateId": "CD", "regionName": "Katanga Copperbelt South DRC", "isCapital": false, "urbanLevel": 4, "tier": 2, "archetype": "Resource & Mining City", "specialty": "แหล่งผลิตโคบอลต์สำหรับแบตเตอรี่และทองแดงกว่า 70% ของโลก", "lon": 27.4794, "lat": -11.6642, "geo": [4150, 2528], "x": 528, "y": 419, "terrain": "mountain", "popM": 2.8, "infrastructure": 75, "economy": 88, "safety": 70}, {"id": "CITY_CD_DLA", "name": "Douala / Yaoundé Gulf of Guinea Port (ดูอาลา แคเมอรูน)", "stateId": "CD", "regionName": "Cameroon Littoral & Highland", "isCapital": false, "urbanLevel": 4, "tier": 2, "archetype": "Port & Naval City", "specialty": "ท่าเรือขนส่งหลักและศูนย์กลางเศรษฐกิจของภูมิภาคแอฟริกากลาง", "lon": 9.7679, "lat": 4.0511, "geo": [3795, 2213], "x": 481, "y": 359, "terrain": "forest", "popM": 3.9, "infrastructure": 78, "economy": 80, "safety": 76}, {"id": "CITY_CD_NDJ", "name": "N'Djamena Lake Chad & Sahel Central Bastion (เอ็นจาเมนา ชาด)", "stateId": "CD", "regionName": "Chari-Logone Chad Basin", "isCapital": false, "urbanLevel": 3, "tier": 3, "archetype": "Border Fortress City", "specialty": "ฐานที่มั่นทางทหารใจกลางทวีปแอฟริกาเชื่อมซาเฮลและซูดาน", "lon": 15.0557, "lat": 12.1348, "geo": [3901, 2050], "x": 497, "y": 329, "terrain": "desert", "popM": 1.6, "infrastructure": 70, "economy": 72, "safety": 68}, {"id": "CITY_CD_FKI", "name": "Kisangani / Goma Congo Basin & Tantalum Hub (กีซังกานี)", "stateId": "CD", "regionName": "Upper Congo & Kivu Rift", "isCapital": false, "urbanLevel": 3, "tier": 3, "archetype": "Resource & Mining City", "specialty": "ชุมทางเดินเรือแม่น้ำคองโกตอนบนและแหล่งแร่โคลแทน/แทนทาลัมสำหรับอิเล็กทรอนิกส์", "lon": 25.1909, "lat": 0.5153, "geo": [4104, 2283], "x": 524, "y": 373, "terrain": "forest", "popM": 1.5, "infrastructure": 68, "economy": 76, "safety": 64}, {"id": "CITY_KE_NBO", "name": "Nairobi East African Silicon Savannah Capital (ไนโรบี)", "stateId": "KE", "regionName": "Central Kenyan Highlands", "isCapital": true, "urbanLevel": 5, "tier": 1, "archetype": "Political Capital", "specialty": "เมืองหลวงศูนย์กลางการเงิน เทคโนโลยี และสำนักงานสหประชาชาติประจำแอฟริกา", "lon": 36.8219, "lat": -1.2921, "geo": [4336, 2320], "x": 556, "y": 380, "terrain": "urban", "popM": 5.3, "infrastructure": 84, "economy": 86, "safety": 80}, {"id": "CITY_KE_DAR", "name": "Dar es Salaam Indian Ocean Trade Megaport (ดาร์เอสซาลาม แทนซาเนีย)", "stateId": "KE", "regionName": "Swahili Coast Tanzania", "isCapital": false, "urbanLevel": 5, "tier": 1, "archetype": "Port & Naval City", "specialty": "ท่าเรือใหญ่ริมมหาสมุทรอินเดียส่งออกแร่ทองคำและทองแดงจากแอฟริกาตะวันออก", "lon": 39.2083, "lat": -6.7924, "geo": [4384, 2430], "x": 562, "y": 401, "terrain": "plains", "popM": 7.4, "infrastructure": 82, "economy": 84, "safety": 81}, {"id": "CITY_KE_KRT", "name": "Khartoum / Port Sudan Nile Confluence & Red Sea Hub (คาร์ทูม)", "stateId": "KE", "regionName": "Blue & White Nile Confluence Sudan", "isCapital": false, "urbanLevel": 4, "tier": 2, "archetype": "Logistics Crossroads", "specialty": "จุดบรรจบแม่น้ำไนล์สีน้ำเงิน-ไนล์สีขาว และท่าเรือพอร์ตซูดานริมทะเลแดง", "lon": 32.5599, "lat": 15.5007, "geo": [4251, 1981], "x": 540, "y": 316, "terrain": "desert", "popM": 6.1, "infrastructure": 71, "economy": 73, "safety": 64}, {"id": "CITY_KE_KLA", "name": "Kampala Lake Victoria Great Lakes Core (กัมปาลา ยูกันดา)", "stateId": "KE", "regionName": "Lake Victoria Northern Shore", "isCapital": false, "urbanLevel": 4, "tier": 2, "archetype": "Financial & Commercial Hub", "specialty": "ศูนย์กลางเศรษฐกิจและแหล่งน้ำมันใหม่แห่งภูมิภาคทะเลสาบเกรตเลกส์แอฟริกา", "lon": 32.5825, "lat": 0.3476, "geo": [4252, 2287], "x": 545, "y": 374, "terrain": "plains", "popM": 3.8, "infrastructure": 77, "economy": 79, "safety": 77}, {"id": "CITY_KE_MGQ", "name": "Mogadishu / Berbera Horn of Africa Guard (โมกาดิชู โซมาเลีย)", "stateId": "KE", "regionName": "Horn of Africa Indian Ocean Coast", "isCapital": false, "urbanLevel": 3, "tier": 3, "archetype": "Port & Naval City", "specialty": "จุดยุทธศาสตร์จะงอยแอฟริกาควบคุมเส้นทางเดินเรืออ่าวเอเดนและมหาสมุทรอินเดีย", "lon": 45.3182, "lat": 2.0469, "geo": [4506, 2253], "x": 581, "y": 368, "terrain": "desert", "popM": 2.6, "infrastructure": 68, "economy": 70, "safety": 62}, {"id": "CITY_KE_LUN", "name": "Lusaka / Harare Zambezi Copper & Lithium Hub (ลูซากา-ฮาราเร)", "stateId": "KE", "regionName": "Zambezi Plateau Zambia-Zimbabwe", "isCapital": false, "urbanLevel": 4, "tier": 2, "archetype": "Resource & Mining City", "specialty": "ศูนย์กลางเหมืองทองแดงแซมเบียและเหมืองแร่ลิเธียม-แพลทินัมซิมบับเว", "lon": 28.2833, "lat": -15.4167, "geo": [4166, 2604], "x": 529, "y": 433, "terrain": "plains", "popM": 3.3, "infrastructure": 76, "economy": 80, "safety": 76}, {"id": "CITY_KE_MPM", "name": "Maputo / Beira Mozambique Channel LNG Port (มาปูโต โมซัมบิก)", "stateId": "KE", "regionName": "Mozambique Channel Coast", "isCapital": false, "urbanLevel": 4, "tier": 2, "archetype": "Port & Naval City", "specialty": "ท่าเรือช่องแคบโมซัมบิกและแหล่งก๊าซธรรมชาติ LNG นอกชายฝั่งขนาดใหญ่", "lon": 32.5732, "lat": -25.9692, "geo": [4251, 2825], "x": 539, "y": 475, "terrain": "plains", "popM": 2.5, "infrastructure": 77, "economy": 81, "safety": 75}, {"id": "CITY_KE_TNR", "name": "Antananarivo / Toamasina Madagascar Island Hub (อันตานานาริโว)", "stateId": "KE", "regionName": "Madagascar Central Highlands", "isCapital": false, "urbanLevel": 3, "tier": 3, "archetype": "Resource & Mining City", "specialty": "ศูนย์กลางเกาะมาดากัสการ์ แหล่งนิกเกิล โคบอลต์ และแร่กราไฟต์", "lon": 47.5079, "lat": -18.8792, "geo": [4550, 2676], "x": 582, "y": 448, "terrain": "mountain", "popM": 3.6, "infrastructure": 74, "economy": 76, "safety": 77}, {"id": "CITY_ZA_WDH", "name": "Windhoek / Walvis Bay Uranium & Atlantic Port (วินด์ฮุก นามิเบีย)", "stateId": "ZA", "regionName": "Namib & Central Highland", "isCapital": false, "urbanLevel": 3, "tier": 3, "archetype": "Resource & Mining City", "specialty": "แหล่งเหมืองแร่ยูเรเนียมระดับโลกและท่าเรือน้ำลึกอ่าววัลวิส", "lon": 17.0658, "lat": -22.5609, "geo": [3941, 2753], "x": 496, "y": 460, "terrain": "desert", "popM": 0.9, "infrastructure": 82, "economy": 84, "safety": 85}, {"id": "CITY_ZA_GBE", "name": "Gaborone Kalahari Diamond & Finance Hub (กาโบโรเน บอตสวานา)", "stateId": "ZA", "regionName": "Southeastern Botswana Kalahari", "isCapital": false, "urbanLevel": 3, "tier": 3, "archetype": "Resource & Mining City", "specialty": "ศูนย์กลางการค้าเพชรและเศรษฐกิจที่มีเสถียรภาพสูงแห่งแอฟริกาตอนใต้", "lon": 25.9231, "lat": -24.6282, "geo": [4118, 2796], "x": 521, "y": 469, "terrain": "desert", "popM": 0.8, "infrastructure": 84, "economy": 86, "safety": 88}, {"id": "CITY_CO_BOG", "name": "Bogotá Andean Capital Metropolis (โบโกตา โคลอมเบีย)", "stateId": "CO", "regionName": "Cundinamarca Andean Plateau", "isCapital": true, "urbanLevel": 5, "tier": 1, "archetype": "Political Capital", "specialty": "เมืองหลวงศูนย์กลางการเมือง การบิน และเศรษฐกิจแห่งอเมริกาใต้ตอนเหนือ", "lon": -74.0721, "lat": 4.711, "geo": [2119, 2199], "x": 245, "y": 349, "terrain": "mountain", "popM": 11.3, "infrastructure": 83, "economy": 85, "safety": 78}, {"id": "CITY_CO_CCS", "name": "Caracas / Maracaibo Orinoco Heavy Oil Belt (การากัส เวเนซุเอลา)", "stateId": "CO", "regionName": "Venezuelan Coastal Range & Maracaibo", "isCapital": false, "urbanLevel": 5, "tier": 1, "archetype": "Resource & Mining City", "specialty": "ศูนย์บริหารแหล่งน้ำมันสำรองขนาดใหญ่ที่สุดในโลกริมทะเลแคริบเบียน", "lon": -66.9036, "lat": 10.4806, "geo": [2262, 2083], "x": 266, "y": 328, "terrain": "mountain", "popM": 5.2, "infrastructure": 76, "economy": 82, "safety": 70}, {"id": "CITY_CO_CTG", "name": "Cartagena / Medellín Caribbean Naval & Tech Hub (การ์ตาเฮนา)", "stateId": "CO", "regionName": "Colombia Caribbean Coast", "isCapital": false, "urbanLevel": 4, "tier": 2, "archetype": "Port & Naval City", "specialty": "ฐานทัพเรือหลักในทะเลแคริบเบียนและนิคมอุตสาหกรรมปิโตรเคมี", "lon": -75.4794, "lat": 10.391, "geo": [2090, 2085], "x": 244, "y": 329, "terrain": "plains", "popM": 3.8, "infrastructure": 82, "economy": 84, "safety": 78}, {"id": "CITY_CO_PTY", "name": "Panama City / Colón Interoceanic Canal Chokepoint (ปานามาซิตี)", "stateId": "CO", "regionName": "Panama Canal Isthmus", "isCapital": false, "urbanLevel": 5, "tier": 1, "archetype": "Port & Naval City", "specialty": "จุดยุทธศาสตร์คลองปานามาเชื่อมมหาสมุทรแอตแลนติกและแปซิฟิก พร้อมศูนย์การเงินโลก", "lon": -79.5199, "lat": 8.9824, "geo": [2010, 2114], "x": 233, "y": 335, "terrain": "urban", "popM": 2.1, "infrastructure": 90, "economy": 92, "safety": 85}, {"id": "CITY_CO_HAV", "name": "Havana Florida Straits Bastion (ฮาวานา คิวบา)", "stateId": "CO", "regionName": "Western Cuba Straits of Florida", "isCapital": false, "urbanLevel": 4, "tier": 2, "archetype": "Port & Naval City", "specialty": "ป้อมปราการทางทะเลและข่าวกรองควบคุมทางเข้าอ่าวเม็กซิโกและทะเลแคริบเบียน", "lon": -82.3666, "lat": 23.1136, "geo": [1953, 1823], "x": 226, "y": 280, "terrain": "plains", "popM": 2.2, "infrastructure": 78, "economy": 76, "safety": 84}, {"id": "CITY_CO_UIO", "name": "Quito / Guayaquil Equatorial Pacific Port (กีโต-กัวยากิล เอกวาดอร์)", "stateId": "CO", "regionName": "Equatorial Andes & Gulf of Guayaquil", "isCapital": false, "urbanLevel": 4, "tier": 2, "archetype": "Port & Naval City", "specialty": "ท่าเรือส่งออกน้ำมันดิบและสินค้าเกษตรหลักฝั่งแปซิฟิกตะวันออก", "lon": -78.4678, "lat": -0.1807, "geo": [2031, 2297], "x": 233, "y": 369, "terrain": "mountain", "popM": 3.1, "infrastructure": 80, "economy": 81, "safety": 76}, {"id": "CITY_CO_SJO", "name": "San José / Guatemala Central American Tech Hub (ซานโฮเซ)", "stateId": "CO", "regionName": "Central American Volcanic Cordillera", "isCapital": false, "urbanLevel": 4, "tier": 2, "archetype": "Technology City", "specialty": "ฐานการผลิตเซมิคอนดักเตอร์ขั้นปลายและเครื่องมือแพทย์แห่งอเมริกากลาง", "lon": -84.0907, "lat": 9.9281, "geo": [1918, 2094], "x": 220, "y": 331, "terrain": "mountain", "popM": 2.4, "infrastructure": 83, "economy": 84, "safety": 82}, {"id": "CITY_CO_SDQ", "name": "Santo Domingo / San Juan Greater Antilles Hub (ซานโตโดมิงโก)", "stateId": "CO", "regionName": "Hispaniola & Eastern Caribbean", "isCapital": false, "urbanLevel": 4, "tier": 2, "archetype": "Port & Naval City", "specialty": "ศูนย์เศรษฐกิจและการเดินเรือใหญ่ที่สุดในหมู่เกาะแคริบเบียนตะวันออก", "lon": -69.9312, "lat": 18.4861, "geo": [2201, 1920], "x": 261, "y": 299, "terrain": "plains", "popM": 3.5, "infrastructure": 82, "economy": 83, "safety": 80}, {"id": "CITY_CO_GEO", "name": "Georgetown Stabroek Offshore Oil Boom Hub (จอร์จทาวน์ กายอานา)", "stateId": "CO", "regionName": "Guiana Shield Atlantic Coast", "isCapital": false, "urbanLevel": 3, "tier": 3, "archetype": "Resource & Mining City", "specialty": "แหล่งผลิตน้ำมันดิบนอกชายฝั่งที่เติบโตเร็วที่สุดในทวีปอเมริกาใต้", "lon": -58.1551, "lat": 6.8013, "geo": [2437, 2157], "x": 283, "y": 337, "terrain": "forest", "popM": 0.8, "infrastructure": 79, "economy": 88, "safety": 78}, {"id": "CITY_PE_LIM", "name": "Lima / Callao Pacific Megacity & Fleet Base (ลิมา เปรู)", "stateId": "PE", "regionName": "Central Peruvian Coast", "isCapital": true, "urbanLevel": 5, "tier": 1, "archetype": "Political Capital", "specialty": "เมืองหลวงและท่าเรือน้ำลึก Callao–Chancay เชื่อมการค้าข้ามมหาสมุทรแปซิฟิกกับเอเชีย", "lon": -77.0428, "lat": -12.0464, "geo": [2059, 2536], "x": 235, "y": 414, "terrain": "urban", "popM": 11.2, "infrastructure": 85, "economy": 87, "safety": 80}, {"id": "CITY_PE_SCL", "name": "Santiago Andean Financial & Tech Metropolis (ซานติอาโก ชิลี)", "stateId": "PE", "regionName": "Chilean Central Valley", "isCapital": false, "urbanLevel": 5, "tier": 1, "archetype": "Financial & Commercial Hub", "specialty": "มหานครที่มีรายได้ต่อหัวและความมั่นคงทางเศรษฐกิจสูงสุดในอเมริกาใต้", "lon": -70.6693, "lat": -33.4489, "geo": [2187, 2988], "x": 250, "y": 500, "terrain": "mountain", "popM": 7.1, "infrastructure": 90, "economy": 91, "safety": 86}, {"id": "CITY_PE_VAP", "name": "Valparaíso / Talcahuano Chilean Fleet Base (บัลปาราอีโซ)", "stateId": "PE", "regionName": "Central Chile Pacific Coast", "isCapital": false, "urbanLevel": 4, "tier": 2, "archetype": "Port & Naval City", "specialty": "กองบัญชาการกองทัพเรือชิลีและอู่ต่อเรือ ASMAR ริมมหาสมุทรแปซิฟิก", "lon": -71.6127, "lat": -33.0472, "geo": [2168, 2979], "x": 248, "y": 498, "terrain": "mountain", "popM": 1.2, "infrastructure": 87, "economy": 86, "safety": 86}, {"id": "CITY_PE_ANF", "name": "Antofagasta Atacama Copper & Lithium Capital (อันโตฟากัสตา)", "stateId": "PE", "regionName": "Atacama Desert Northern Chile", "isCapital": false, "urbanLevel": 4, "tier": 2, "archetype": "Resource & Mining City", "specialty": "หัวใจเหมืองทองแดง Escondida และแร่ลิเธียมแห่งทะเลทรายอาตากามา", "lon": -70.3975, "lat": -23.6509, "geo": [2192, 2776], "x": 253, "y": 461, "terrain": "desert", "popM": 0.9, "infrastructure": 85, "economy": 92, "safety": 86}, {"id": "CITY_PE_LPB", "name": "La Paz / Santa Cruz Bolivian Lithium & Gas Core (ลาปาซ โบลิเวีย)", "stateId": "PE", "regionName": "Altiplano & Uyuni Salt Flats", "isCapital": false, "urbanLevel": 4, "tier": 2, "archetype": "Resource & Mining City", "specialty": "ครอบครองแหล่งสำรองลิเธียม Salar de Uyuni ที่ใหญ่ที่สุดในโลกและก๊าซธรรมชาติ", "lon": -68.1193, "lat": -16.4897, "geo": [2238, 2626], "x": 256, "y": 429, "terrain": "mountain", "popM": 3.2, "infrastructure": 77, "economy": 81, "safety": 78}, {"id": "CITY_PE_IQT", "name": "Iquitos / Cusco Upper Amazon & Andes Bastion (อีกีโตส-กุสโก)", "stateId": "PE", "regionName": "Peruvian Amazon & Sacred Valley", "isCapital": false, "urbanLevel": 3, "tier": 3, "archetype": "Resource & Mining City", "specialty": "ฐานปฏิบัติการลุ่มน้ำแอมะซอนตอนบนและแหล่งก๊าซธรรมชาติ Camisea", "lon": -71.9675, "lat": -13.532, "geo": [2161, 2566], "x": 246, "y": 418, "terrain": "mountain", "popM": 1.1, "infrastructure": 76, "economy": 78, "safety": 80}, {"id": "CITY_PE_PUQ", "name": "Punta Arenas Strait of Magellan & Antarctic Gate (ปุนตาอาเรนัส)", "stateId": "PE", "regionName": "Magallanes Southern Tip of Chile", "isCapital": false, "urbanLevel": 3, "tier": 3, "archetype": "Port & Naval City", "specialty": "ป้อมปราการควบคุมช่องแคบมาเจลลันและช่องแคบเดรกสู่มหาสมุทรแอนตาร์กติก", "lon": -70.9171, "lat": -53.1638, "geo": [2182, 3471], "x": 244, "y": 510, "terrain": "mountain", "popM": 0.4, "infrastructure": 83, "economy": 82, "safety": 90}, {"id": "CITY_BR_BEL", "name": "Belém Amazon River Mouth & Carajás Iron Port (เบเลง)", "stateId": "BR", "regionName": "Pará Amazon Estuary", "isCapital": false, "urbanLevel": 4, "tier": 2, "archetype": "Port & Naval City", "specialty": "ประตูสู่ปากแม่น้ำแอมะซอนและท่าเรือส่งออกแร่เหล็ก Carajás", "lon": -48.4902, "lat": -1.4558, "geo": [2630, 2323], "x": 298, "y": 359, "terrain": "forest", "popM": 2.5, "infrastructure": 81, "economy": 84, "safety": 78}, {"id": "CITY_BR_FOR", "name": "Fortaleza / Alcântara Atlantic Space & Cable Hub (ฟอร์ตาเลซา)", "stateId": "BR", "regionName": "Ceará Northeast Coast", "isCapital": false, "urbanLevel": 4, "tier": 2, "archetype": "Technology City", "specialty": "จุดใกล้ยุโรป-แอฟริกาที่สุดของบราซิล และศูนย์ปล่อยจรวดใกล้เส้นศูนย์สูตร Alcântara", "lon": -38.5267, "lat": -3.7319, "geo": [2829, 2368], "x": 334, "y": 374, "terrain": "plains", "popM": 4.1, "infrastructure": 83, "economy": 84, "safety": 79}, {"id": "CITY_BR_CGB", "name": "Cuiabá Mato Grosso Global Soybean & Agribusiness Core (กุยาบา)", "stateId": "BR", "regionName": "Mato Grosso Central West", "isCapital": false, "urbanLevel": 4, "tier": 2, "archetype": "Agricultural & Food Hub", "specialty": "หัวใจการผลิตถั่วเหลือง ธัญพืช และเนื้อสัตว์ส่งออกเลี้ยงโลกของบราซิล", "lon": -56.0979, "lat": -15.6014, "geo": [2478, 2608], "x": 275, "y": 411, "terrain": "plains", "popM": 1.1, "infrastructure": 82, "economy": 88, "safety": 82}, {"id": "CITY_AR_MVD", "name": "Montevideo Río de la Plata Financial & Software Port (มอนเตวิเดโอ อุรุกวัย)", "stateId": "AR", "regionName": "Uruguay Southern Atlantic Gate", "isCapital": false, "urbanLevel": 4, "tier": 2, "archetype": "Port & Naval City", "specialty": "ศูนย์การเงิน เขตการค้าเสรี และส่งออกซอฟต์แวร์ปากแม่น้ำลาปลาตา", "lon": -56.1645, "lat": -34.9011, "geo": [2477, 3021], "x": 285, "y": 499, "terrain": "plains", "popM": 1.9, "infrastructure": 88, "economy": 88, "safety": 88}, {"id": "CITY_AR_ASU", "name": "Asunción / Itaipu Hydroelectric Giant (อาซุนซิออง ปารากวัย)", "stateId": "AR", "regionName": "Paraguay River & Paraná Basin", "isCapital": false, "urbanLevel": 4, "tier": 2, "archetype": "Resource & Mining City", "specialty": "ศูนย์พลังงานสะอาดจากเขื่อนยักษ์อิไตปูและเส้นทางขนส่งน้ำลุ่มน้ำปารานา", "lon": -57.5759, "lat": -25.2637, "geo": [2448, 2810], "x": 280, "y": 456, "terrain": "plains", "popM": 2.4, "infrastructure": 80, "economy": 82, "safety": 81}, {"id": "CITY_US_ANC", "name": "Anchorage / Elmendorf-Richardson Arctic Air Command (แองเคอเรจ อะแลสกา)", "stateId": "US", "regionName": "Alaska Arctic & North Pacific", "isCapital": false, "urbanLevel": 4, "tier": 2, "archetype": "Border Fortress City", "specialty": "ฐานทัพอากาศ F-22 เฝ้าระวังอาร์กติก-ช่องแคบแบริง และศูนย์การบินขนส่งสินค้าข้ามทวีป", "lon": -149.9003, "lat": 61.2181, "geo": [602, 885], "x": 47, "y": 100, "terrain": "mountain", "popM": 0.5, "infrastructure": 90, "economy": 89, "safety": 91}, {"id": "CITY_CA_YZF", "name": "Yellowknife / NORAD Northern Arctic Shield (เยลโลว์ไนฟ์ แคนาดาเหนือ)", "stateId": "CA", "regionName": "Northwest Territories Arctic", "isCapital": false, "urbanLevel": 3, "tier": 3, "archetype": "Border Fortress City", "specialty": "ศูนย์เรดาร์เตือนภัยทางอากาศเหนือสุดและเหมืองเพชร-แร่หายากอาร์กติก", "lon": -114.3718, "lat": 62.454, "geo": [1313, 847], "x": 147, "y": 96, "terrain": "forest", "popM": 0.3, "infrastructure": 84, "economy": 86, "safety": 93}, {"id": "CITY_CA_YFB", "name": "Iqaluit / Nanisivik Northwest Passage Naval Port (อีคาลูอิต)", "stateId": "CA", "regionName": "Nunavut Arctic Archipelago", "isCapital": false, "urbanLevel": 3, "tier": 3, "archetype": "Port & Naval City", "specialty": "ฐานทัพเรือควบคุมเส้นทางเดินเรืออาร์กติก Northwest Passage", "lon": -68.517, "lat": 63.7467, "geo": [2230, 807], "x": 276, "y": 91, "terrain": "mountain", "popM": 0.2, "infrastructure": 80, "economy": 81, "safety": 93}, {"id": "CITY_NZ_AKL", "name": "Auckland / Devonport South Pacific Fleet Hub (โอ๊กแลนด์)", "stateId": "NZ", "regionName": "North Island Isthmus", "isCapital": true, "urbanLevel": 5, "tier": 1, "archetype": "Political Capital", "specialty": "มหานครเศรษฐกิจและฐานทัพเรือหลักของนิวซีแลนด์", "lon": 174.7633, "lat": -36.8485, "geo": [7095, 3066], "x": 935, "y": 510, "terrain": "urban", "popM": 1.7, "infrastructure": 93, "economy": 92, "safety": 94}, {"id": "CITY_NZ_WLG", "name": "Wellington Cook Strait Government Core (เวลลิงตัน)", "stateId": "NZ", "regionName": "Southern North Island Strait", "isCapital": false, "urbanLevel": 4, "tier": 2, "archetype": "Political Capital", "specialty": "ศูนย์บริหารราชการแผ่นดินและศูนย์ข่าวกรอง Five Eyes แปซิฟิกใต้", "lon": 174.7762, "lat": -41.2865, "geo": [7096, 3169], "x": 934, "y": 510, "terrain": "mountain", "popM": 0.6, "infrastructure": 92, "economy": 91, "safety": 95}, {"id": "CITY_NZ_CHC", "name": "Christchurch Antarctic Gateway & Aerospace Hub (ไครสต์เชิร์ช)", "stateId": "NZ", "regionName": "Canterbury Plains South Island", "isCapital": false, "urbanLevel": 4, "tier": 2, "archetype": "Technology City", "specialty": "ฐานส่งกำลังบำรุงสู่ทวีปแอนตาร์กติกาและอุตสาหกรรมการบินอวกาศ Rocket Lab", "lon": 172.6362, "lat": -43.5321, "geo": [7053, 3223], "x": 927, "y": 510, "terrain": "plains", "popM": 0.6, "infrastructure": 91, "economy": 90, "safety": 95}, {"id": "CITY_NZ_POM", "name": "Port Moresby / Lombrum Coral Sea Naval Gate (พอร์ตมอร์สบี ปาปัวนิวกินี)", "stateId": "NZ", "regionName": "Papua Coral Sea Chokepoint", "isCapital": false, "urbanLevel": 3, "tier": 3, "archetype": "Port & Naval City", "specialty": "ฐานทัพเรือร่วมและแหล่งก๊าซ LNG-ทองคำกั้นระหว่างเอเชียตะวันออกเฉียงใต้กับออสเตรเลีย", "lon": 147.1803, "lat": -9.4438, "geo": [6544, 2483], "x": 863, "y": 419, "terrain": "forest", "popM": 1.1, "infrastructure": 74, "economy": 78, "safety": 72}, {"id": "CITY_AU_ASP", "name": "Alice Springs / Pine Gap Joint Space Defense Facility (อลิซสปริงส์)", "stateId": "AU", "regionName": "Central Australian Outback", "isCapital": false, "urbanLevel": 3, "tier": 3, "archetype": "Technology City", "specialty": "สถานีควบคุมดาวเทียมข่าวกรองและเตือนภัยขีปนาวุธร่วมสหรัฐฯ-ออสเตรเลียใจกลางทวีป", "lon": 133.8807, "lat": -23.698, "geo": [6278, 2777], "x": 824, "y": 462, "terrain": "desert", "popM": 0.3, "infrastructure": 89, "economy": 86, "safety": 94}, {"id": "CITY_ID_DJJ", "name": "Jayapura / Grasberg Papua Gold-Copper Giant (จายาปูระ ปาปัว)", "stateId": "ID", "regionName": "Western New Guinea Papua", "isCapital": false, "urbanLevel": 3, "tier": 3, "archetype": "Resource & Mining City", "specialty": "ที่ตั้งเหมืองทองคำและทองแดง Grasberg ที่ใหญ่ที่สุดแห่งหนึ่งของโลก", "lon": 140.7181, "lat": -2.5337, "geo": [6414, 2344], "x": 846, "y": 392, "terrain": "mountain", "popM": 0.6, "infrastructure": 76, "economy": 86, "safety": 76}];
  const NEW_CAMPS_V210 = [{"id": "CAMP_NL_DENHELDER", "name": "Den Helder Royal Netherlands Naval & Air Defense Base", "stateId": "NL", "linkedCityId": "CITY_EU_AMS", "type": "naval_base", "lon": 4.7589, "lat": 52.9563, "geo": [3695, 1122], "x": 480, "y": 159, "terrain": "plains", "troops": 16500}, {"id": "CAMP_SE_MUSKO", "name": "Muskö Underground Naval & Gripen Air Bastion", "stateId": "SE", "linkedCityId": "CITY_EU_STO", "type": "naval_base", "lon": 18.1286, "lat": 58.995, "geo": [3963, 952], "x": 519, "y": 127, "terrain": "forest", "troops": 17000}, {"id": "CAMP_NO_EVENES", "name": "Evenes / Haakonsvern Arctic F-35 & Submarine Base", "stateId": "NO", "linkedCityId": "CITY_NO_BGO", "type": "airbase", "lon": 16.6781, "lat": 68.4913, "geo": [3934, 649], "x": 515, "y": 71, "terrain": "mountain", "troops": 15500}, {"id": "CAMP_FI_KARELIA", "name": "Karelia Jaeger & Artillery Command Base", "stateId": "FI", "linkedCityId": "CITY_EU_HEL", "type": "permanent_camp", "lon": 26.8856, "lat": 61.135, "geo": [4138, 888], "x": 546, "y": 118, "terrain": "forest", "troops": 19000}, {"id": "CAMP_DK_KARUP", "name": "Karup Joint Air & Baltic Straits Command", "stateId": "DK", "linkedCityId": "CITY_EU_CPH", "type": "airbase", "lon": 9.1247, "lat": 56.2975, "geo": [3782, 1030], "x": 493, "y": 142, "terrain": "plains", "troops": 14000}, {"id": "CAMP_AT_ZELTWEG", "name": "Zeltweg Alpine Air Defense & Mountain Corps", "stateId": "AT", "linkedCityId": "CITY_EU_VIE", "type": "airbase", "lon": 14.7422, "lat": 47.2028, "geo": [3895, 1273], "x": 518, "y": 182, "terrain": "mountain", "troops": 15000}, {"id": "CAMP_CZ_CASLAV", "name": "Čáslav / Kecskemét Central European Air & Armor Base", "stateId": "CZ", "linkedCityId": "CITY_EU_PRG", "type": "permanent_camp", "lon": 15.3819, "lat": 49.9397, "geo": [3908, 1202], "x": 520, "y": 170, "terrain": "plains", "troops": 18000}, {"id": "CAMP_RO_KOGAL", "name": "Mihail Kogălniceanu Black Sea NATO Forward Base", "stateId": "RO", "linkedCityId": "CITY_RO_CND", "type": "airbase", "lon": 28.4883, "lat": 44.3622, "geo": [4170, 1344], "x": 545, "y": 192, "terrain": "plains", "troops": 19500}, {"id": "CAMP_GR_SOUDA", "name": "Souda Bay Aegean Fleet & Larissa Air Command", "stateId": "GR", "linkedCityId": "CITY_GR_HER", "type": "naval_base", "lon": 24.1481, "lat": 35.4922, "geo": [4083, 1553], "x": 530, "y": 233, "terrain": "mountain", "troops": 17500}, {"id": "CAMP_PT_MONTE", "name": "Monte Real Atlantic Air & Oeiras NATO Maritime HQ", "stateId": "PT", "linkedCityId": "CITY_EU_LIS", "type": "naval_base", "lon": -8.8872, "lat": 39.8311, "geo": [3422, 1453], "x": 435, "y": 212, "terrain": "plains", "troops": 14000}, {"id": "CAMP_IE_BALDONNEL", "name": "Casement / Keflavik North Atlantic Patrol Base", "stateId": "IE", "linkedCityId": "CITY_EU_DUB", "type": "airbase", "lon": -6.4433, "lat": 53.3019, "geo": [3471, 1113], "x": 433, "y": 155, "terrain": "plains", "troops": 12500}, {"id": "CAMP_UA_VASYLKIV", "name": "Vasylkiv Central Air Defense & Combined Arms Command", "stateId": "UA", "linkedCityId": "CITY_UA_IEV", "type": "permanent_camp", "lon": 30.3, "lat": 50.2333, "geo": [4206, 1195], "x": 556, "y": 168, "terrain": "plains", "troops": 28000}, {"id": "CAMP_KZ_OTAR", "name": "Otar Steppe Combined Arms & Sary-Shagan Missile Base", "stateId": "KZ", "linkedCityId": "CITY_KZ_ALA", "type": "missile_base", "lon": 75.2167, "lat": 43.5333, "geo": [5104, 1364], "x": 663, "y": 204, "terrain": "plains", "troops": 21000}, {"id": "CAMP_MN_TAVAN", "name": "Tavan Tolgoi Steppe Mechanized Defense Base", "stateId": "MN", "linkedCityId": "CITY_MN_ULN", "type": "permanent_camp", "lon": 106.5, "lat": 47.7, "geo": [5730, 1260], "x": 741, "y": 176, "terrain": "plains", "troops": 12000}, {"id": "CAMP_KP_SUNCHON", "name": "Sunchon Strategic Missile & Underground Air Command", "stateId": "KP", "linkedCityId": "CITY_KP_FNJ", "type": "missile_base", "lon": 125.89, "lat": 39.41, "geo": [6118, 1462], "x": 808, "y": 203, "terrain": "mountain", "troops": 29000}, {"id": "CAMP_TW_HUALIEN", "name": "Chiashan Underground Airbase & Zuoying Naval Bastion", "stateId": "TW", "linkedCityId": "CITY_TW_TPE", "type": "airbase", "lon": 121.6167, "lat": 24.0167, "geo": [6032, 1804], "x": 799, "y": 273, "terrain": "mountain", "troops": 24000}, {"id": "CAMP_LA_REAM", "name": "Ream Naval Base & Mekong Logistics Command", "stateId": "LA", "linkedCityId": "CITY_LA_KOS", "type": "naval_base", "lon": 103.65, "lat": 10.5, "geo": [5673, 2083], "x": 755, "y": 360, "terrain": "plains", "troops": 15000}, {"id": "CAMP_IQ_BALAD", "name": "Balad Strategic Airbase & Tigris Armored Command", "stateId": "IQ", "linkedCityId": "CITY_IQ_BGW", "type": "airbase", "lon": 44.36, "lat": 33.94, "geo": [4487, 1588], "x": 575, "y": 249, "terrain": "desert", "troops": 21000}, {"id": "CAMP_DZ_MERS", "name": "Mers El Kébir Underground Naval & Tindouf Armored Base", "stateId": "DZ", "linkedCityId": "CITY_DZ_ALG", "type": "naval_base", "lon": -0.7081, "lat": 35.7281, "geo": [3586, 1547], "x": 462, "y": 230, "terrain": "mountain", "troops": 22000}, {"id": "CAMP_CD_KAMINA", "name": "Kamina Strategic Central African Air & Logistics Base", "stateId": "CD", "linkedCityId": "CITY_CD_FBM", "type": "permanent_camp", "lon": 25.2528, "lat": -8.6422, "geo": [4105, 2467], "x": 522, "y": 408, "terrain": "plains", "troops": 18000}, {"id": "CAMP_KE_LAOI", "name": "Laikipia Airbase & Mombasa Indian Ocean Naval Command", "stateId": "KE", "linkedCityId": "CITY_KE_NBO", "type": "airbase", "lon": 37.0333, "lat": 0.0333, "geo": [4341, 2293], "x": 557, "y": 375, "terrain": "plains", "troops": 17500}, {"id": "CAMP_SN_THIES", "name": "Thiès / Tamale West African Rapid Reaction Base", "stateId": "SN", "linkedCityId": "CITY_SN_DKR", "type": "permanent_camp", "lon": -16.9333, "lat": 14.8, "geo": [3261, 1996], "x": 409, "y": 317, "terrain": "plains", "troops": 16500}, {"id": "CAMP_CO_PALANQ", "name": "Palanquero Strategic Airbase & Cartagena Naval HQ", "stateId": "CO", "linkedCityId": "CITY_CO_BOG", "type": "airbase", "lon": -74.6583, "lat": 5.4836, "geo": [2107, 2184], "x": 244, "y": 347, "terrain": "mountain", "troops": 20000}, {"id": "CAMP_PE_LAJOYA", "name": "La Joya / Iquique Andean Armored & Air Command", "stateId": "PE", "linkedCityId": "CITY_PE_LIM", "type": "permanent_camp", "lon": -71.8833, "lat": -16.7833, "geo": [2162, 2632], "x": 247, "y": 431, "terrain": "desert", "troops": 19500}, {"id": "CAMP_NZ_OHAKEA", "name": "Ohakea Airbase & Devonport South Pacific Fleet HQ", "stateId": "NZ", "linkedCityId": "CITY_NZ_AKL", "type": "naval_base", "lon": 175.3881, "lat": -40.2061, "geo": [7108, 3144], "x": 936, "y": 510, "terrain": "plains", "troops": 13000}];
  const MAP_TH_CITY_V210 = {"CITY_NL_RTM": "รอตเทอร์ดัม", "CITY_NL_EIN": "ไอนด์โฮเฟน", "CITY_NL_ANT": "แอนต์เวิร์ป", "CITY_SE_GOT": "โกเธนเบิร์ก", "CITY_SE_MAL": "มัลเมอ", "CITY_SE_KIR": "คิรูนา", "CITY_NO_OSL": "ออสโล", "CITY_NO_BGO": "แบร์เกน", "CITY_NO_TRD": "ทรอนด์เฮม", "CITY_NO_TOS": "ทรอมโซ", "CITY_FI_TMP": "ตัมเปเร", "CITY_FI_TKU": "ตุรกู", "CITY_FI_OUL": "โอวลุ", "CITY_DK_AAR": "ออร์ฮูส", "CITY_DK_GOH": "นุก", "CITY_AT_ZRH": "ซูริก", "CITY_AT_GVA": "เจนีวา", "CITY_AT_GRZ": "กราซ", "CITY_CZ_BUD": "บูดาเปสต์", "CITY_CZ_BTS": "บราติสลาวา", "CITY_CZ_BRQ": "เบอร์โน", "CITY_RO_CND": "คอนสตันซา", "CITY_RO_SOF": "โซเฟีย", "CITY_RO_BEG": "เบลเกรด", "CITY_RO_ZAG": "ซาเกร็บ", "CITY_GR_SKG": "เทสซาโลนีกี", "CITY_GR_HER": "ครีต", "CITY_GR_NIC": "นิโคเซีย", "CITY_PT_OPO": "ปอร์โต", "CITY_PT_SIN": "ซีเนส", "CITY_IE_ORK": "คอร์ก", "CITY_IE_REK": "เรคยาวิก", "CITY_PL_VNO": "วิลนีอุส", "CITY_PL_RIX": "ริกา", "CITY_PL_TLL": "ทาลลินน์", "CITY_UA_IEV": "เคียฟ", "CITY_UA_ODS": "โอเดสซา", "CITY_UA_LWO": "ลวีฟ", "CITY_UA_DNK": "ดนีโปร", "CITY_UA_HRK": "คาร์คิฟ", "CITY_UA_MSQ": "มินสค์", "CITY_KZ_NQZ": "อัสตานา", "CITY_KZ_ALA": "อัลมาตี", "CITY_KZ_TAS": "ทาชเคนต์", "CITY_KZ_SCO": "อักเตา", "CITY_KZ_ASB": "อาชกาบัต", "CITY_KZ_FRU": "บิชเคก", "CITY_MN_ULN": "อูลานบาตอร์", "CITY_MN_ERD": "เออร์เดเนต", "CITY_MN_COI": "ชอยบัลซัน", "CITY_KP_FNJ": "เปียงยาง", "CITY_KP_WOS": "วอนซาน", "CITY_KP_RSO": "ช็องจิน", "CITY_TW_TPE": "ไทเป", "CITY_TW_HSZ": "ซินจู๋", "CITY_TW_KHH": "เกาสง", "CITY_LA_VTE": "เวียงจันทน์", "CITY_LA_PNH": "พนมเปญ", "CITY_LA_KOS": "สีหนุวิลล์", "CITY_LA_LPQ": "หลวงพระบาง", "CITY_IQ_BGW": "แบกแดด", "CITY_IQ_BSR": "บัสรา", "CITY_IQ_DAM": "ดามัสกัส", "CITY_IQ_AMM": "อัมมาน", "CITY_IQ_SAH": "เอเดน", "CITY_IQ_KBL": "คาบูล", "CITY_RU_YKS": "ยาคุตสค์", "CITY_RU_NSK": "โนริลสค์", "CITY_RU_OMS": "ออมสค์", "CITY_RU_PKC": "คัมชัตคา", "CITY_RU_ARH": "อาร์คังเกลสค์", "CITY_CN_LXA": "ลาซา", "CITY_CN_LHW": "หลานโจว", "CITY_CN_HET": "เปาโถว", "CITY_CN_KHG": "คัชการ์", "CITY_IN_DAC": "ธากา", "CITY_IN_CMB": "โคลัมโบ", "CITY_IN_KTM": "กาฐมาณฑุ", "CITY_TR_BAK": "บากู", "CITY_TR_TBS": "ทบิลิซี", "CITY_DZ_ALG": "แอลเจียร์", "CITY_DZ_CAS": "คาซาบลังกา", "CITY_DZ_TIP": "ตริโปลี", "CITY_DZ_TUN": "ตูนิส", "CITY_DZ_TMR": "ทามันราสเซต", "CITY_DZ_NKC": "นูแอกชอต", "CITY_SN_DKR": "ดาการ์", "CITY_SN_ACC": "อักกรา", "CITY_SN_ABJ": "อาบีจาน", "CITY_SN_BKO": "บามาโก", "CITY_SN_NIM": "นีอาเม", "CITY_SN_CKY": "โกนากรี", "CITY_CD_FIH": "กินชาซา", "CITY_CD_LAD": "ลูอันดา", "CITY_CD_FBM": "ลูบุมบาชี", "CITY_CD_DLA": "ดูอาลา", "CITY_CD_NDJ": "เอ็นจาเมนา", "CITY_CD_FKI": "กีซังกานี", "CITY_KE_NBO": "ไนโรบี", "CITY_KE_DAR": "ดาร์เอสซาลาม", "CITY_KE_KRT": "คาร์ทูม", "CITY_KE_KLA": "กัมปาลา", "CITY_KE_MGQ": "โมกาดิชู", "CITY_KE_LUN": "ลูซากา", "CITY_KE_MPM": "มาปูโต", "CITY_KE_TNR": "อันตานานาริโว", "CITY_ZA_WDH": "วินด์ฮุก", "CITY_ZA_GBE": "กาโบโรเน", "CITY_CO_BOG": "โบโกตา", "CITY_CO_CCS": "การากัส", "CITY_CO_CTG": "การ์ตาเฮนา", "CITY_CO_PTY": "ปานามาซิตี", "CITY_CO_HAV": "ฮาวานา", "CITY_CO_UIO": "กีโต", "CITY_CO_SJO": "ซานโฮเซ", "CITY_CO_SDQ": "ซานโตโดมิงโก", "CITY_CO_GEO": "จอร์จทาวน์", "CITY_PE_LIM": "ลิมา", "CITY_PE_SCL": "ซานติอาโก", "CITY_PE_VAP": "บัลปาราอีโซ", "CITY_PE_ANF": "อันโตฟากัสตา", "CITY_PE_LPB": "ลาปาซ", "CITY_PE_IQT": "กุสโก", "CITY_PE_PUQ": "ปุนตาอาเรนัส", "CITY_BR_BEL": "เบเลง", "CITY_BR_FOR": "ฟอร์ตาเลซา", "CITY_BR_CGB": "กุยาบา", "CITY_AR_MVD": "มอนเตวิเดโอ", "CITY_AR_ASU": "อาซุนซิออง", "CITY_US_ANC": "แองเคอเรจ", "CITY_CA_YZF": "เยลโลว์ไนฟ์", "CITY_CA_YFB": "อีคาลูอิต", "CITY_NZ_AKL": "โอ๊กแลนด์", "CITY_NZ_WLG": "เวลลิงตัน", "CITY_NZ_CHC": "ไครสต์เชิร์ช", "CITY_NZ_POM": "พอร์ตมอร์สบี", "CITY_AU_ASP": "อลิซสปริงส์", "CITY_ID_DJJ": "จายาปูระ"};
  const MAP_TH_CAMP_V210 = {"CAMP_NL_DENHELDER": "เดนเฮลเดอร์", "CAMP_SE_MUSKO": "ฐานทัพมุสเกอ", "CAMP_NO_EVENES": "ฐานทัพอีเวเนส", "CAMP_FI_KARELIA": "ค่ายคาเรเลีย", "CAMP_DK_KARUP": "ฐานบินคารุป", "CAMP_AT_ZELTWEG": "ฐานบินเซลต์เวก", "CAMP_CZ_CASLAV": "ค่ายชาสลาฟ", "CAMP_RO_KOGAL": "ฐานบินทะเลดำ", "CAMP_GR_SOUDA": "ฐานทัพอ่าวซูดา", "CAMP_PT_MONTE": "ฐานทัพมอนเตเรอัล", "CAMP_IE_BALDONNEL": "ฐานลาดตระเวนแอตแลนติก", "CAMP_UA_VASYLKIV": "ค่ายวาซิลคิฟ", "CAMP_KZ_OTAR": "ค่ายโอตาร์", "CAMP_MN_TAVAN": "ค่ายทาวานทอลกอย", "CAMP_KP_SUNCHON": "ฐานขีปนาวุธซุนชอน", "CAMP_TW_HUALIEN": "ฐานบินเจียซาน", "CAMP_LA_REAM": "ฐานทัพเรือเรียม", "CAMP_IQ_BALAD": "ฐานบินบาลาด", "CAMP_DZ_MERS": "ฐานทัพเมอร์สเอลเคบีร์", "CAMP_CD_KAMINA": "ฐานทัพคามินา", "CAMP_KE_LAOI": "ฐานบินไลคิเปีย", "CAMP_SN_THIES": "ค่ายทิเอส", "CAMP_CO_PALANQ": "ฐานบินปาลันเกโร", "CAMP_PE_LAJOYA": "ฐานบินลาโฮยา", "CAMP_NZ_OHAKEA": "ฐานบินโอฮาเกอา"};

  Object.assign(MAP_TH_CITY_V170, MAP_TH_CITY_V210);
  Object.assign(MAP_TH_CAMP_V170, MAP_TH_CAMP_V210);

  // Add Central Bank Governor & Coalition Theater Commander to POSITION_MATRIX
  POSITION_MATRIX.CENTRAL_BANK_GOVERNOR = {
    id: 'CENTRAL_BANK_GOVERNOR',
    title: 'ผู้ว่าการธนาคารกลาง (Central Bank Governor)',
    track: 'civilian',
    stage: 7,
    tier: 3,
    authority: 88,
    salaryK: 340,
    decisionScope: 'นโยบายการเงิน อัตราดอกเบี้ย ทุนสำรองระหว่างประเทศ และเสถียรภาพค่าเงิน (Monetary Policy & FX Defense)',
    cognitiveModules: ['core', 'admin', 'business', 'political'],
    permissions: { canAdjustInterestRate: true, canInterveneCurrency: true, canManageSovereignDebt: true },
    permissionLabels: ['กำหนดอัตราดอกเบี้ยนโยบาย', 'แทรกแซงค่าเงินและบริหารทุนสำรอง', 'บริหารหนี้สาธารณะและพันธบัตร']
  };
  POSITION_MATRIX.SUPREME_THEATER_COMMANDER = {
    id: 'SUPREME_THEATER_COMMANDER',
    title: 'ผู้บัญชาการสูงสุดกองกำลังผสมพหุชาติ (Supreme Allied Theater Commander)',
    track: 'military',
    stage: 7,
    tier: 4,
    authority: 96,
    salaryK: 380,
    decisionScope: 'บัญชาการกองกำลังผสมพหุชาติและยุทธบริเวณพันธมิตร (Multinational Coalition Theater Command)',
    cognitiveModules: ['core', 'military', 'logistics'],
    permissions: { canCommandCoalitionForces: true, canOrderMilitaryDeployment: true },
    permissionLabels: ['บัญชาการกองกำลังผสมพหุชาติ', 'จัดสรรกำลังพลและเสบียงข้ามชาติในสมรภูมิ']
  };
  if (typeof FORMAL_POSITION_MAP_V200 === 'object') {
    FORMAL_POSITION_MAP_V200.CENTRAL_BANK_GOVERNOR = 'Central Bank Governor';
    FORMAL_POSITION_MAP_V200.SUPREME_THEATER_COMMANDER = 'Supreme Theater Commander';
  }

  // -------------------------------------------------------------------------
  // ITEM 1: WATCHLIST / TRACKER REPORT CATEGORY CHECKBOX GROUPS
  // -------------------------------------------------------------------------
  const WATCHLIST_REPORT_GROUPS_V210 = [
    {
      id: 'COMBAT',
      label: '⚔️ การรบและสมรภูมิ (Combat & Warfare)',
      desc: 'สงคราม ยุทธการรบ ผู้สื่อข่าวสงคราม สรุปหลังการรบ (AAR) กองกำลังผสม และการยึดครอง',
      categories: ['WAR', 'BATTLE', 'MILITARY', 'CARRIER_OPS', 'OCCUPATION', 'THEATER_COMMAND', 'WAR_DISPATCH', 'BATTLE_AAR'],
      regex: /สงคราม|การรบ|สมรภูมิ|แนวรบ|โจมตี|ยึดเมือง|กองทัพ|กองเรือ|ขีปนาวุธ|ผู้บัญชาการกองกำลังผสม|ผู้สื่อข่าวสงคราม|สรุปยุทธการ/i
    },
    {
      id: 'DOMESTIC_POLITICS',
      label: '🏛️ การเมือง ตระกูล ประชามติ & ขบวนการแบ่งแยกดินแดน (Domestic Politics, Dynasties, Referendums & Separatism)',
      desc: 'ตระกูลและสายเลือด ราชวงศ์ การสืบราชสมบัติ ประชามติ ขบวนการแบ่งแยกดินแดน ร่างกฎหมาย นโยบายรัฐ เรื่องอื้อฉาว การไต่สวน รัฐสภา และรัฐประหาร',
      categories: ['POLITICAL', 'STATE', 'PARLIAMENT', 'COUP', 'REBELLION', 'UNREST', 'CABINET_MINUTES', 'LEGISLATION', 'EXECUTIVE_POLICY', 'RETALIATION', 'LEGISLATIVE_HANSARD', 'SCANDAL', 'TRIAL', 'SCANDAL_EXPOSE', 'DYNASTY', 'REFERENDUM', 'SEPARATISM', 'ROYAL_COURT_CHRONICLE', 'REFERENDUM_SPECIAL'],
      regex: /รัฐบาล|รัฐสภา|ร่างกฎหมาย|พ\.ร\.บ\.|นโยบาย|ผู้เสียผลประโยชน์|ชิงระบอบ|เรื่องอื้อฉาว|ทุจริต|ไต่สวน|คำพิพากษา|รัฐประหาร|กบฏ|ประท้วง|ฝ่ายค้าน|นายกรัฐมนตรี|ประธานาธิบดี|ความมั่นคงภายใน|ห้องประชุมคณะรัฐมนตรี|ตระกูล|ราชวงศ์|รัชทายาท|สืบราชสมบัติ|อภิเษก|ประชามติ|แบ่งแยกดินแดน|ปกครองตนเอง/i
    },
    {
      id: 'REGIONAL_POLITICS',
      label: '🗳️ ผู้ว่าฯ มหานคร & ผู้ลี้ภัย (Regional, Metropolis & Migration)',
      desc: 'คลื่นผู้ลี้ภัย วิกฤตชายแดน การตั้งถิ่นฐาน การเลือกตั้งผู้ว่าราชการมหานคร สภาท้องถิ่น และการพัฒนาเมือง',
      categories: ['REGIONAL_ELECTION', 'CITY', 'DEVELOPMENT', 'FOUNDATION', 'METROPOLIS_PULSE', 'MIGRATION', 'REFUGEE_FIELD_REPORT'],
      regex: /ผู้ลี้ภัย|อพยพ|ค่ายพักพิง|ชายแดน|ผู้ว่าราชการ|สภาท้องถิ่น|เลือกตั้งท้องถิ่น|มหานคร|กระจายอำนาจ|พัฒนาเมือง|วิถีมหานคร/i
    },
    {
      id: 'DIPLOMACY_ALLIANCE',
      label: '🤝 การทูต ซัมมิต & พันธมิตร (Diplomacy, Summits & Treaties)',
      desc: 'โต๊ะเจรจาซัมมิต สนธิสัญญาสันติภาพ การเยือนระดับผู้นำ พันธมิตร โทรเลขลับการทูต และความร่วมมือข้ามชาติ',
      categories: ['DIPLOMACY', 'ALLIANCE', 'RESISTANCE_COALITION', 'PROXY_WAR', 'ARMS_TRADE', 'DIPLOMATIC_CABLE', 'SUMMIT', 'TREATY', 'STATE_VISIT', 'SUMMIT_COMMUNIQUE'],
      regex: /ซัมมิต|โต๊ะเจรจา|สนธิสัญญา|เยือนสันถวไมตรี|พันธมิตร|สหภาพยุโรป|แนวร่วมต่อต้าน|การทูต|ส่งกำลังพล|ส่งเงินช่วยเหลือ|ค้าอาวุธ|โทรเลขลับ/i
    },
    {
      id: 'FINANCE_ECONOMY',
      label: '🏦 ธนาคารกลาง เศรษฐกิจ & สงครามการค้า (Finance, Economy & Trade Wars)',
      desc: 'สงครามการค้า กำแพงภาษี คว่ำบาตรเทคโนโลยี อัตราดอกเบี้ย สงครามค่าเงิน หนี้สาธารณะ พันธบัตร และทุนสำรอง',
      categories: ['ECONOMIC', 'FINANCIAL_WARFARE', 'CENTRAL_BANK', 'SOVEREIGN_DEBT', 'COMPANY', 'ECONOMIC_BULLETIN', 'TRADE_WAR', 'TRADE_WAR_BRIEF'],
      regex: /สงครามการค้า|กำแพงภาษี|คว่ำบาตร|ธนาคารกลาง|ดอกเบี้ย|ค่าเงิน|หนี้สาธารณะ|พันธบัตร|ทุนสำรอง|เศรษฐกิจ|เงินเฟ้อ|เทขาย|บริษัท|ตลาดการเงิน/i
    },
    {
      id: 'INTEL_WORLD',
      label: '🕵️ ข่าวกรอง ก่อการร้าย ภัยพิบัติ & ปฏิบัติการเงา (Intel, Terror, Disasters & Shadow Ops)',
      desc: 'เหตุก่อการร้าย วิกฤตตัวประกัน ภัยพิบัติหลายระยะ การแปรพักตร์ แผนลอบสังหาร สายลับ บุคคลสำคัญ และพงศาวดารหลวง',
      categories: ['INTEL', 'PERSON', 'WORLD', 'DISASTER', 'DISASTER_AID', 'DEFECTION', 'ASSASSINATION', 'TERROR', 'STORY_HIGHLIGHT', 'WHAT_IF', 'DIGEST', 'SYSTEM', 'SHADOW_INTEL_DOSSIER', 'HISTORICAL_ANNALS', 'DISASTER_SITREP', 'SHADOW_OPS_FILE', 'INSURGENCY_BRIEF'],
      regex: /ข่าวกรอง|สายลับ|จารกรรม|แปรพักตร์|ลอบสังหาร|ก่อการร้าย|วินาศกรรม|คาร์บอมบ์|ตัวประกัน|บุคคล|สืบทอด|ภัยพิบัติ|กู้ภัย|ช่วยเหลือมนุษยธรรม|สรุปประจำปี|พงศาวดารหลวง|แฟ้มลับ/i
    }
  ];

  function classifyChronicleEventGroupV210(ev) {
    if (!ev) return 'INTEL_WORLD';
    const cat = String(ev.category || '').toUpperCase();
    const txt = String(ev.text || '');
    for (let i = 0; i < WATCHLIST_REPORT_GROUPS_V210.length; i++) {
      const grp = WATCHLIST_REPORT_GROUPS_V210[i];
      if (grp.categories.includes(cat)) return grp.id;
    }
    if (cat === 'REGIONAL_ELECTION' || /ผู้ว่าราชการ|สภาท้องถิ่น|เลือกตั้งผู้ว่า|ผู้ลี้ภัย/.test(txt)) return 'REGIONAL_POLITICS';
    if (cat === 'FINANCIAL_WARFARE' || cat === 'CENTRAL_BANK' || cat === 'SOVEREIGN_DEBT' || /ธนาคารกลาง|อัตราดอกเบี้ย|สงครามค่าเงิน|หนี้สาธารณะ|พันธบัตร|สงครามการค้า/.test(txt)) return 'FINANCE_ECONOMY';
    if (cat === 'ALLIANCE' || cat === 'RESISTANCE_COALITION' || /พันธมิตรต่อต้าน|สหภาพยุโรป|ถอนตัวจากพันธมิตร|ส่งกำลังพลสมทบพันธมิตร|ซัมมิต|สนธิสัญญา/.test(txt)) return 'DIPLOMACY_ALLIANCE';
    if (cat === 'THEATER_COMMAND' || /กองกำลังผสมพหุชาติ|สมรภูมิ/.test(txt)) return 'COMBAT';
    for (let i = 0; i < WATCHLIST_REPORT_GROUPS_V210.length; i++) {
      const grp = WATCHLIST_REPORT_GROUPS_V210[i];
      if (grp.regex.test(txt)) return grp.id;
    }
    return 'INTEL_WORLD';
  }

  function filterChronicleByReportTypesV210(events, enabledGroupIds) {
    if (!Array.isArray(events)) return [];
    if (!enabledGroupIds) return events;
    let set;
    if (Array.isArray(enabledGroupIds)) {
      set = new Set(enabledGroupIds);
    } else if (typeof enabledGroupIds === "object") {
      set = new Set(Object.keys(enabledGroupIds).filter((k) => enabledGroupIds[k] !== false));
    } else {
      return events;
    }
    return events.filter((ev) => set.has(classifyChronicleEventGroupV210(ev)));
  }

  // -------------------------------------------------------------------------
  // ITEM 2 & 3: MULTI-COUNTRY EUROPE & WORLD MAP POPULATION (60 STATES, 474 CITIES)
  // -------------------------------------------------------------------------
  function dissolveUnifiedEUIntoMultiEuropeV210(world, rng) {
    if (!world) return;
    const r = rng || new SeededRNG((world.seed || 202611717) + 210);

    // 1. Add all 25 new states (12 European + 13 Global Regional States)
    NEW_STATES_V210.forEach((cfg) => {
      if (!world.states[cfg.id]) {
        world.states[cfg.id] = {
          ...cfg,
          relations: {},
          budgetAllocation: { military: 0.27, infrastructure: 0.31, education: 0.22, logistics: 0.20 },
          logisticsDirty: true,
          frontlineDirty: false,
          vacancyDirty: true,
          warPlan: null,
          positions: {
            HEAD_OF_STATE: null,
            DEFENSE_MINISTER: null,
            SUPREME_COMMANDER: null,
            LOGISTICS_CHIEF: null,
            FINANCE_MINISTER: null,
            CENTRAL_BANK_GOVERNOR: null
          }
        };
      }
    });

    // 2. Reassign the 11 remaining EU cities to their sovereign European countries (NL, SE, AT, GR, DK, IE, CZ, RO, FI, PT)
    Object.entries(CITY_REASSIGNMENTS_V210).forEach(([cid, rinfo]) => {
      const c = world.cities[cid];
      if (c && world.states[rinfo.stateId]) {
        c.stateId = rinfo.stateId;
        c.originalOwnerId = rinfo.stateId;
        c.currentOwnerId = rinfo.stateId;
        c.name = rinfo.name;
        c.isCapital = rinfo.isCapital;
        c.lon = rinfo.lon;
        c.lat = rinfo.lat;
        c.geo = rinfo.geo;
        c.x = rinfo.x;
        c.y = rinfo.y;
      }
    });

    // 3. Reassign legacy EU camps, carrier, and companies to sovereign European states
    if (world.camps.CAMP_EU_EAST) {
      world.camps.CAMP_EU_EAST.stateId = 'CZ';
      world.camps.CAMP_EU_EAST.linkedCityId = 'CITY_EU_PRG';
      world.camps.CAMP_EU_EAST.name = 'Central European Visegrád Armored Base (Prague)';
    }
    if (world.camps.AFB_EU_RAMSTEIN) {
      world.camps.AFB_EU_RAMSTEIN.stateId = 'NL';
      world.camps.AFB_EU_RAMSTEIN.linkedCityId = 'CITY_EU_BR';
      world.camps.AFB_EU_RAMSTEIN.name = 'SHAPE Brussels / Eindhoven Joint Allied Airbase';
    }
    if (world.carriers.CSG_EU_QE) {
      world.carriers.CSG_EU_QE.stateId = 'FR';
      world.carriers.CSG_EU_QE.name = 'CSG-FR Charles de Gaulle (European Naval Task Force)';
    }
    (world.companies || []).forEach((co) => {
      if (co.id === 'COMP_RHEINMETALL') {
        co.stateId = 'DE';
        co.cityId = 'CITY_EU_FR';
      } else if (co.id === 'COMP_EU_ASML') {
        co.stateId = 'NL';
        co.cityId = 'CITY_EU_AMS';
      } else if (co.stateId === 'EU') {
        co.stateId = 'DE';
      }
    });

    // 4. Add the 138 new real-world cities across Europe, Asia, Africa, Americas & Oceania
    NEW_CITIES_V210.forEach((c) => {
      if (!world.cities[c.id] && world.states[c.stateId]) {
        const eq = createEmptyEquipmentBag();
        eq.logistics.HEMTT_Truck = c.urbanLevel >= 4 ? 30 : 18;
        eq.logistics.C17_Globemaster = c.isCapital ? 2 : c.urbanLevel >= 4 ? 1 : 0;
        world.cities[c.id] = {
          ...c,
          originalOwnerId: c.stateId,
          currentOwnerId: c.stateId,
          isOccupied: false,
          assimilation: 100,
          unrest: 5,
          resentment: 0,
          occupationPolicy: 'BALANCED',
          garrisonStrength: c.urbanLevel >= 4 ? 4000 : 2500,
          insurgentCells: 0,
          governorId: null,
          isFrontline: false,
          threatLevel: 0,
          activeProject: `พัฒนาโครงข่าย ${c.archetype} และเศรษฐกิจภูมิภาค`,
          projectProgress: r.int(28, 76),
          supplies: {
            fuel: c.urbanLevel >= 4 ? 1350 : 900,
            ammo: c.urbanLevel >= 4 ? 900 : 600,
            rations: c.urbanLevel >= 4 ? 1600 : 1100,
            spareParts: c.urbanLevel >= 4 ? 580 : 380
          },
          troops: c.urbanLevel >= 4 ? 4000 : 2500,
          equipment: eq
        };
      }
    });

    // 5. Add the 25 new military bases for the new states
    NEW_CAMPS_V210.forEach((cp) => {
      if (!world.camps[cp.id] && world.states[cp.stateId]) {
        const st = world.states[cp.stateId];
        const eq = createEmptyEquipmentBag();
        if (cp.type === 'airbase') {
          eq.aircraft[st.primaryFighter || 'F35A'] = 32;
          eq.aircraft[st.primaryCarrierFighter || 'F35C'] = 12;
          eq.airDefense[st.primarySAM || 'Patriot_PAC3'] = 20;
          eq.logistics.HEMTT_Truck = 30;
          eq.logistics.C17_Globemaster = 3;
        } else if (cp.type === 'naval_base') {
          eq.ships.FFG_Constellation = 2;
          eq.ships.DDG_ArleighBurke = 2;
          eq.ships.SSK_Soryu = 2;
          eq.airDefense[st.primarySAM || 'Patriot_PAC3'] = 18;
          eq.aircraft.MH60R_Seahawk = 8;
          eq.logistics.HEMTT_Truck = 28;
        } else if (cp.type === 'missile_base') {
          eq.artillery[st.primaryArtillery || 'M142_HIMARS'] = 54;
          eq.artillery.PHL191_MLRS = 20;
          eq.airDefense[st.primarySAM || 'Patriot_PAC3'] = 30;
          eq.logistics.HEMTT_Truck = 40;
        } else {
          eq.tanks[st.primaryTank || 'Leopard2A7'] = 85;
          eq.apcs[st.primaryAPC || 'CV90_IFV'] = 120;
          eq.artillery[st.primaryArtillery || 'CAESAR_155'] = 48;
          eq.airDefense[st.primarySAM || 'IRIS_T_SLM'] = 20;
          eq.logistics.HEMTT_Truck = 45;
        }
        world.camps[cp.id] = {
          ...cp,
          commanderId: null,
          readiness: 90,
          fortification: cp.type === 'missile_base' || cp.type === 'permanent_camp' ? 85 : 78,
          supplies: { fuel: 2200, ammo: 2000, rations: 2400, spareParts: 950 },
          daysOfSupply: 27,
          equipment: eq
        };
      }
    });

    // 6. Reassign any NPCs that belonged to 'EU' to the new sovereign European states
    const euroPool = ['NL', 'SE', 'AT', 'GR', 'DK', 'IE', 'CZ', 'RO', 'FI', 'PT', 'NO', 'UA'];
    let euNpcIdx = 0;
    Object.values(world.npcs).forEach((n) => {
      if (n.stateId === 'EU') {
        const hc = n.homeCityId && world.cities[n.homeCityId] ? world.cities[n.homeCityId] : null;
        const ac = n.assignedNodeId && (world.cities[n.assignedNodeId] || world.camps[n.assignedNodeId]) ? (world.cities[n.assignedNodeId] || world.camps[n.assignedNodeId]) : null;
        const targetSt = (ac && ac.stateId !== 'EU' && ac.stateId) || (hc && hc.stateId !== 'EU' && hc.stateId) || euroPool[euNpcIdx++ % euroPool.length];
        n.stateId = targetSt;
        if (!n.homeCityId || !world.cities[n.homeCityId] || world.cities[n.homeCityId].stateId !== targetSt) {
          const stCap = Object.values(world.cities).find((c) => c.stateId === targetSt && c.isCapital);
          if (stCap) n.homeCityId = stCap.id;
        }
      }
    });

    // 7. Remove the combined 'EU' state and clean up all state/army/unit references to 'EU'
    if (world.states.EU) {
      delete world.states.EU;
    }
    if (world.armies) {
      delete world.armies.ARMY_EU_1;
      delete world.armies.ARMY_EU_2;
    }
    if (world.navies) {
      delete world.navies.EU;
      delete world.navies.NAVY_EU;
    }
    if (world.airForces) {
      delete world.airForces.EU;
      delete world.airForces.AF_EU;
    }
    if (world.ships) {
      Object.keys(world.ships).forEach((sid) => {
        if (world.ships[sid] && world.ships[sid].stateId === 'EU') delete world.ships[sid];
      });
    }
    if (world.powerNetworks) delete world.powerNetworks.EU;
    if (world.militaryUnits) {
      Object.keys(world.militaryUnits).forEach((uid) => {
        if (world.militaryUnits[uid].stateId === 'EU') {
          delete world.militaryUnits[uid];
        }
      });
    }
    Object.values(world.states).forEach((st) => {
      if (st.relations && st.relations.EU) delete st.relations.EU;
      if (Array.isArray(st.tradePartners)) {
        st.tradePartners = st.tradePartners.map((x) => (x === 'EU' ? 'DE' : x)).filter((v, i, a) => a.indexOf(v) === i && v !== st.id);
      }
      if (Array.isArray(st.rivalries)) {
        st.rivalries = st.rivalries.map((x) => (x === 'EU' ? 'PL' : x)).filter((v, i, a) => a.indexOf(v) === i && v !== st.id);
      }
    });

    // 8. Staff NPCs (Cabinet, High Command, City Governors, Base Commanders) for all new states, cities, and camps
    const usedNames = new Set(Object.values(world.npcs).map((n) => n.name));
    function spawnUniqueV210(opts) {
      const npc = generateContextualNPC(world, r, opts);
      let g = 0;
      while (usedNames.has(npc.name) && g++ < 40) {
        const st = world.states[npc.stateId];
        const pool = NAME_POOLS[st ? st.region : 'Europe'] || NAME_POOLS.Europe;
        const fRaw = r.pick(npc.gender === 'M' ? pool.male : pool.female);
        const lRaw = r.pick(pool.last);
        const mid = g > 4 ? ' ' + r.pick(pool.male).slice(0, 2 + (g % 2)) + '.' : '';
        npc.firstName = fRaw.charAt(0).toUpperCase() + fRaw.slice(1);
        npc.lastName = lRaw.charAt(0).toUpperCase() + lRaw.slice(1);
        npc.name = `${npc.firstName}${mid} ${npc.lastName}`;
      }
      if (usedNames.has(npc.name)) {
        const romans = ['II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX'];
        for (let k = 0; k < romans.length && usedNames.has(npc.name); k++) {
          const cand = `${npc.firstName} ${npc.lastName} ${romans[k]}`;
          if (!usedNames.has(cand)) npc.name = cand;
        }
      }
      usedNames.add(npc.name);
      ensureNPCDeepProfileV170(world, npc, r);
      ensureNPCPowerModelV200(world, npc);
      return npc;
    }

    // Governors for any city lacking a governor in its state
    Object.values(world.cities).forEach((city) => {
      const gov = city.governorId ? world.npcs[city.governorId] : null;
      if (!gov || !gov.alive || gov.stateId !== city.stateId) {
        const newGov = spawnUniqueV210({
          stateId: city.stateId,
          age: r.int(36, 60),
          track: 'political',
          archetype: city.tier <= 2 ? 'city_builder' : 'quiet_professional',
          positionId: 'CITY_GOVERNOR',
          homeCityId: city.id,
          assignedNodeId: city.id
        });
        city.governorId = newGov.id;
      }
    });

    // Commanders for any camp lacking a commander in its state
    Object.values(world.camps).forEach((camp) => {
      const cmd = camp.commanderId ? world.npcs[camp.commanderId] : null;
      if (!cmd || !cmd.alive || cmd.stateId !== camp.stateId) {
        const newCmd = spawnUniqueV210({
          stateId: camp.stateId,
          age: r.int(38, 56),
          track: 'military',
          archetype: 'military_purist',
          positionId: 'BASE_COMMANDER',
          homeCityId: camp.linkedCityId || null,
          assignedNodeId: camp.id
        });
        camp.commanderId = newCmd.id;
      }
    });

    // Core Cabinet & Leadership Roster for each state (including all 25 new states & Central Bank Governor)
    const compactRoster = [
      { pos: 'HEAD_OF_STATE', track: 'political', ageMin: 46, ageMax: 66, arch: 'power_seeker', stateKey: 'HEAD_OF_STATE' },
      { pos: 'PRIME_MINISTER', track: 'political', ageMin: 44, ageMax: 64, arch: 'power_seeker', stateKey: 'PRIME_MINISTER' },
      { pos: 'FOREIGN_MINISTER', track: 'political', ageMin: 42, ageMax: 62, arch: 'ideologue', stateKey: 'FOREIGN_MINISTER' },
      { pos: 'DEFENSE_MINISTER', track: 'military', ageMin: 46, ageMax: 63, arch: 'military_purist', stateKey: 'DEFENSE_MINISTER' },
      { pos: 'SUPREME_COMMANDER', track: 'military', ageMin: 47, ageMax: 62, arch: 'military_purist', stateKey: 'SUPREME_COMMANDER' },
      { pos: 'LOGISTICS_CHIEF', track: 'military', ageMin: 42, ageMax: 58, arch: 'logistics_master', stateKey: 'LOGISTICS_CHIEF' },
      { pos: 'FINANCE_MINISTER', track: 'civilian', ageMin: 43, ageMax: 62, arch: 'city_builder', stateKey: 'FINANCE_MINISTER' },
      { pos: 'CENTRAL_BANK_GOVERNOR', track: 'civilian', ageMin: 45, ageMax: 65, arch: 'quiet_professional', stateKey: 'CENTRAL_BANK_GOVERNOR' },
      { pos: 'INTELLIGENCE_CHIEF', track: 'military', ageMin: 43, ageMax: 60, arch: 'ideologue', stateKey: 'INTELLIGENCE_CHIEF' },
      { pos: 'PARTY_LEADER', track: 'political', ageMin: 44, ageMax: 64, arch: 'power_seeker', stateKey: 'PARTY_LEADER' },
      { pos: 'OPPOSITION_LEADER', track: 'political', ageMin: 39, ageMax: 60, arch: 'ideologue', stateKey: 'OPPOSITION_LEADER' },
      { pos: 'ARMY_CHIEF', track: 'military', ageMin: 45, ageMax: 60, arch: 'military_purist', stateKey: 'ARMY_CHIEF' },
      { pos: 'NAVY_CHIEF', track: 'military', ageMin: 45, ageMax: 60, arch: 'military_purist', stateKey: 'NAVY_CHIEF' },
      { pos: 'AIR_FORCE_CHIEF', track: 'military', ageMin: 44, ageMax: 59, arch: 'military_purist', stateKey: 'AIR_FORCE_CHIEF' }
    ];

    Object.values(world.states).forEach((st) => {
      ensureStateWorldSystems(world, st);
      ensureStateParliamentAndStrategicStatus(world, st);
      ensureStateDeepProfileV170(world, st);
      ensurePoliticalSimulationV200(world, st);

      const stCities = Object.values(world.cities).filter((c) => c.stateId === st.id);
      const cap = stCities.find((c) => c.isCapital) || stCities[0];
      const capId = cap ? cap.id : null;
      if (!st.positions) st.positions = {};

      compactRoster.forEach((spec, idx) => {
        const curId = st.positions[spec.stateKey];
        const curNpc = curId ? world.npcs[curId] : null;
        if (!curNpc || !curNpc.alive || curNpc.stateId !== st.id) {
          const existing = Object.values(world.npcs).find(
            (n) => n.alive && !n.retired && n.stateId === st.id && n.positionId === spec.pos
          );
          if (existing) {
            st.positions[spec.stateKey] = existing.id;
          } else {
            const hc = stCities[idx % Math.max(1, stCities.length)] || cap;
            const created = spawnUniqueV210({
              stateId: st.id,
              age: r.int(spec.ageMin, spec.ageMax),
              track: spec.track,
              archetype: spec.arch,
              positionId: spec.pos,
              homeCityId: hc ? hc.id : capId,
              assignedNodeId: hc ? hc.id : capId
            });
            st.positions[spec.stateKey] = created.id;
          }
        }
      });

      const stNpcs = Object.values(world.npcs).filter((n) => n.alive && n.stateId === st.id);
      if (st.factions && stNpcs.length > 0) {
        st.factions.forEach((fac, fi) => {
          if (!fac.leaderNpcId || !world.npcs[fac.leaderNpcId] || world.npcs[fac.leaderNpcId].stateId !== st.id) {
            fac.leaderNpcId = stNpcs[fi % stNpcs.length].id;
          }
        });
      }
    });

    Object.values(world.cities).forEach((c) => ensureCityDeepProfileV170(world, c));
    Object.values(world.camps).forEach((cp) => ensureCampDeepProfileV170(world, cp));
    syncCityIndex(world);
    buildCityRouteNetworkV170(world);
  }

  // -------------------------------------------------------------------------
  // V2.1 CORE FEATURE 1: GLOBAL FINANCIAL & CURRENCY WARFARE
  // -------------------------------------------------------------------------
  const CURRENCY_PROFILES_V210 = {
    TH: { code: 'THB', name: 'บาทไทย (Thai Baht)', bank: 'ธนาคารแห่งประเทศไทย (BOT)', rateVsUSD: 34.2, intRate: 2.25, inf: 1.8, fxB: 235, goldT: 244, debtGdp: 62.5, rating: 'A-' },
    US: { code: 'USD', name: 'ดอลลาร์สหรัฐ (US Dollar)', bank: 'ธนาคารกลางสหรัฐฯ (Federal Reserve - Fed)', rateVsUSD: 1.0, intRate: 4.50, inf: 2.6, fxB: 780, goldT: 8133, debtGdp: 123.0, rating: 'AA+' },
    CN: { code: 'CNY', name: 'หยวนจีน (Renminbi / Digital e-CNY)', bank: 'ธนาคารประชาชนจีน (PBOC)', rateVsUSD: 7.18, intRate: 3.10, inf: 1.2, fxB: 3280, goldT: 2264, debtGdp: 83.5, rating: 'A+' },
    JP: { code: 'JPY', name: 'เยนญี่ปุ่น (Japanese Yen)', bank: 'ธนาคารกลางญี่ปุ่น (Bank of Japan - BOJ)', rateVsUSD: 151.5, intRate: 0.50, inf: 2.3, fxB: 1240, goldT: 846, debtGdp: 252.0, rating: 'A+' },
    DE: { code: 'EUR', name: 'ยูโร (Euro - ECB Core)', bank: 'ธนาคารกลางยุโรป & บุนเดสแบงก์ (ECB / Bundesbank)', rateVsUSD: 0.92, intRate: 3.25, inf: 2.1, fxB: 395, goldT: 3352, debtGdp: 63.2, rating: 'AAA' },
    FR: { code: 'EUR', name: 'ยูโร (Euro - Banque de France)', bank: 'ธนาคารกลางฝรั่งเศส & ECB', rateVsUSD: 0.92, intRate: 3.25, inf: 2.3, fxB: 265, goldT: 2436, debtGdp: 111.5, rating: 'AA-' },
    IT: { code: 'EUR', name: 'ยูโร (Euro - Banca d Italia)', bank: 'ธนาคารกลางอิตาลี & ECB', rateVsUSD: 0.92, intRate: 3.25, inf: 2.4, fxB: 245, goldT: 2452, debtGdp: 137.0, rating: 'BBB+' },
    ES: { code: 'EUR', name: 'ยูโร (Euro - Banco de España)', bank: 'ธนาคารกลางสเปน & ECB', rateVsUSD: 0.92, intRate: 3.25, inf: 2.5, fxB: 110, goldT: 281, debtGdp: 106.0, rating: 'A' },
    NL: { code: 'EUR', name: 'ยูโร (Euro - De Nederlandsche Bank)', bank: 'ธนาคารกลางเนเธอร์แลนด์-เบเนลักซ์ & ECB', rateVsUSD: 0.92, intRate: 3.25, inf: 2.2, fxB: 165, goldT: 612, debtGdp: 48.0, rating: 'AAA' },
    AT: { code: 'CHF/EUR', name: 'ฟรังก์สวิส & ยูโร (Swiss Franc / Euro)', bank: 'ธนาคารแห่งชาติสวิส & ออสเตรีย (SNB / OeNB)', rateVsUSD: 0.88, intRate: 1.50, inf: 1.4, fxB: 890, goldT: 1320, debtGdp: 44.0, rating: 'AAA' },
    FI: { code: 'EUR', name: 'ยูโร (Euro - Suomen Pankki)', bank: 'ธนาคารกลางฟินแลนด์ & ECB', rateVsUSD: 0.92, intRate: 3.25, inf: 1.9, fxB: 45, goldT: 49, debtGdp: 75.0, rating: 'AA+' },
    PT: { code: 'EUR', name: 'ยูโร (Euro - Banco de Portugal)', bank: 'ธนาคารกลางโปรตุเกส & ECB', rateVsUSD: 0.92, intRate: 3.25, inf: 2.3, fxB: 42, goldT: 382, debtGdp: 96.0, rating: 'A-' },
    IE: { code: 'EUR', name: 'ยูโร (Euro - Central Bank of Ireland)', bank: 'ธนาคารกลางไอร์แลนด์ & ECB', rateVsUSD: 0.92, intRate: 3.25, inf: 2.1, fxB: 95, goldT: 12, debtGdp: 42.0, rating: 'AA' },
    GR: { code: 'EUR', name: 'ยูโร (Euro - Bank of Greece)', bank: 'ธนาคารกลางกรีซ & ECB', rateVsUSD: 0.92, intRate: 3.25, inf: 2.8, fxB: 38, goldT: 114, debtGdp: 158.0, rating: 'BBB-' },
    PL: { code: 'PLN', name: 'ซวอตีโปแลนด์ (Polish Złoty)', bank: 'ธนาคารแห่งชาติโปแลนด์ (NBP)', rateVsUSD: 3.98, intRate: 5.75, inf: 3.8, fxB: 210, goldT: 420, debtGdp: 52.0, rating: 'A' },
    SE: { code: 'SEK', name: 'โครนาสวีเดน (Swedish Krona)', bank: 'ธนาคารกลางสวีเดน (Sveriges Riksbank)', rateVsUSD: 10.45, intRate: 3.00, inf: 1.9, fxB: 72, goldT: 125, debtGdp: 32.0, rating: 'AAA' },
    NO: { code: 'NOK', name: 'โครนนอร์เวย์ (Norwegian Krone)', bank: 'ธนาคารกลางนอร์เวย์ (Norges Bank)', rateVsUSD: 10.75, intRate: 4.50, inf: 2.6, fxB: 480, goldT: 38, debtGdp: 38.0, rating: 'AAA' },
    DK: { code: 'DKK', name: 'โครนเดนมาร์ก (Danish Krone)', bank: 'ธนาคารแห่งชาติเดนมาร์ก (Danmarks Nationalbank)', rateVsUSD: 6.86, intRate: 3.10, inf: 1.8, fxB: 98, goldT: 66, debtGdp: 30.0, rating: 'AAA' },
    CZ: { code: 'CZK', name: 'โครูนาเช็ก/โฟรินต์ (CZK / HUF)', bank: 'ธนาคารแห่งชาติเช็กเกีย-ฮังการี (CNB / MNB)', rateVsUSD: 23.2, intRate: 4.50, inf: 2.9, fxB: 155, goldT: 140, debtGdp: 46.0, rating: 'AA-' },
    RO: { code: 'RON', name: 'ลิวโรมาเนีย & บอลข่าน (Romanian Leu)', bank: 'ธนาคารแห่งชาติโรมาเนีย (BNR)', rateVsUSD: 4.58, intRate: 6.50, inf: 4.6, fxB: 78, goldT: 103, debtGdp: 51.0, rating: 'BBB' },
    UA: { code: 'UAH', name: 'ฮริฟเนียยูเครน (Ukrainian Hryvnia)', bank: 'ธนาคารแห่งชาติยูเครน (NBU)', rateVsUSD: 41.2, intRate: 13.00, inf: 8.5, fxB: 42, goldT: 27, debtGdp: 94.0, rating: 'CCC+' },
    GB: { code: 'GBP', name: 'ปอนด์สเตอร์ลิง (British Pound Sterling)', bank: 'ธนาคารกลางอังกฤษ (Bank of England - BoE)', rateVsUSD: 0.78, intRate: 4.75, inf: 2.4, fxB: 195, goldT: 310, debtGdp: 101.0, rating: 'AA' },
    RU: { code: 'RUB', name: 'รูเบิลรัสเซีย (Russian Ruble)', bank: 'ธนาคารกลางรัสเซีย (Bank of Russia - CBR)', rateVsUSD: 94.5, intRate: 18.00, inf: 8.2, fxB: 595, goldT: 2335, debtGdp: 21.5, rating: 'BBB-' },
    IN: { code: 'INR', name: 'รูปีอินเดีย (Indian Rupee)', bank: 'ธนาคารสำรองแห่งอินเดีย (RBI)', rateVsUSD: 84.1, intRate: 6.50, inf: 4.4, fxB: 690, goldT: 854, debtGdp: 81.0, rating: 'BBB+' },
    KR: { code: 'KRW', name: 'วอนเกาหลีใต้ (South Korean Won)', bank: 'ธนาคารกลางเกาหลีใต้ (Bank of Korea - BOK)', rateVsUSD: 1375.0, intRate: 3.25, inf: 2.1, fxB: 420, goldT: 104, debtGdp: 54.0, rating: 'AA' },
    SG: { code: 'SGD', name: 'ดอลลาร์สิงคโปร์ (Singapore Dollar)', bank: 'ธนาคารกลางสิงคโปร์ (MAS)', rateVsUSD: 1.33, intRate: 3.40, inf: 2.2, fxB: 385, goldT: 230, debtGdp: 165.0, rating: 'AAA' },
    TW: { code: 'TWD', name: 'ดอลลาร์ไต้หวันใหม่ (New Taiwan Dollar)', bank: 'ธนาคารกลางไต้หวัน (CBC)', rateVsUSD: 32.1, intRate: 2.00, inf: 2.1, fxB: 575, goldT: 424, debtGdp: 28.0, rating: 'AA+' },
    SA: { code: 'SAR', name: 'ริยาลซาอุดีอาระเบีย (Saudi Riyal)', bank: 'ธนาคารกลางซาอุดีอาระเบีย (SAMA)', rateVsUSD: 3.75, intRate: 5.00, inf: 1.7, fxB: 460, goldT: 323, debtGdp: 26.5, rating: 'A+' },
    AE: { code: 'AED', name: 'เดอร์แฮมเอมิเรตส์ (UAE Dirham)', bank: 'ธนาคารกลางสหรัฐอาหรับเอมิเรตส์ (CBUAE)', rateVsUSD: 3.67, intRate: 4.90, inf: 2.0, fxB: 210, goldT: 75, debtGdp: 30.0, rating: 'AA' },
    BR: { code: 'BRL', name: 'เรียลบราซิล (Brazilian Real)', bank: 'ธนาคารกลางบราซิล (Banco Central do Brasil)', rateVsUSD: 5.65, intRate: 10.75, inf: 4.5, fxB: 360, goldT: 130, debtGdp: 86.0, rating: 'BB+' },
    TR: { code: 'TRY', name: 'ลีราตุรกี (Turkish Lira)', bank: 'ธนาคารกลางสาธารณรัฐตุรกี (TCMB)', rateVsUSD: 34.2, intRate: 45.00, inf: 38.0, fxB: 145, goldT: 585, debtGdp: 32.0, rating: 'BB-' },
    AR: { code: 'ARS', name: 'เปโซอาร์เจนตินา (Argentine Peso)', bank: 'ธนาคารกลางอาร์เจนตินา (BCRA)', rateVsUSD: 985.0, intRate: 35.00, inf: 42.0, fxB: 32, goldT: 61, debtGdp: 89.0, rating: 'CCC+' }
  };

  function ensureGlobalFinanceAndCurrencyV210(world) {
    if (!world) return;
    if (!world.globalFinancialSystem) {
      world.globalFinancialSystem = {
        reserveCurrencyShares: {
          USD: 54.2,
          EUR: 19.6,
          CNY: 9.4,
          Gold: 8.8,
          BRICS_LOCAL: 5.2,
          OTHER: 2.8
        },
        globalInflationAvg: 3.4,
        globalInterestRateAvg: 4.6,
        globalFinancialVolatility: 18,
        activeCurrencyWars: [],
        financialTransactionsLog: [],
        recentCurrencyOps: []
      };
    }
    world.globalFinance = world.globalFinancialSystem;
    world.globalFinance.recentCurrencyOps = world.globalFinancialSystem.financialTransactionsLog;

    // PR-302: Rank sovereign creditors dynamically by FX reserves, GDP, and diplomatic alignment
    const allStateIdsSorted = Object.keys(world.states).sort();
    allStateIdsSorted.forEach((sid) => {
      const st = world.states[sid];
      if (!st.positions) st.positions = {};
      if (!st.positions.CENTRAL_BANK_GOVERNOR || !world.npcs[st.positions.CENTRAL_BANK_GOVERNOR]) {
        const cand = selectBestCandidateForRole(world, st.id, 'FINANCE_MINISTER');
        if (cand) st.positions.CENTRAL_BANK_GOVERNOR = cand.id;
      }

      if (!st.centralBank) {
        const prof = CURRENCY_PROFILES_V210[st.id] || {
          code: st.shortName || (st.id + 'D'),
          name: `สกุลเงินแห่งชาติ ${shortNameTh(st)} (${st.shortName || st.id})`,
          bank: `ธนาคารกลางแห่ง ${shortNameTh(st)} (Central Bank of ${st.shortName || st.id})`,
          rateVsUSD: +(10 + (hashStr(st.id) % 85)).toFixed(2),
          intRate: +(3.5 + (hashStr(st.id) % 50) * 0.1).toFixed(2),
          inf: +(2.2 + (hashStr(st.id) % 45) * 0.1).toFixed(1),
          fxB: Math.max(18, Math.round((st.treasuryB || 100) * 0.65)),
          goldT: Math.max(15, Math.round((st.gdpB || 400) * 0.08)),
          debtGdp: +(45 + (hashStr(st.id) % 45)).toFixed(1),
          rating: st.gdpB >= 1500 ? 'A' : st.gdpB >= 700 ? 'BBB+' : 'BB+'
        };
        const isBrics = ['CN', 'RU', 'IN', 'BR', 'ZA', 'IR', 'EG', 'AE', 'ET'].includes(st.id);
        const isEuro = prof.code === 'EUR';
        st.centralBank = {
          bankName: prof.bank,
          governorId: st.positions.CENTRAL_BANK_GOVERNOR || null,
          currencyCode: prof.code,
          currencyName: prof.name,
          baselineRateVsUSD: prof.rateVsUSD,
          exchangeRateVsUSD: prof.rateVsUSD,
          exchangeRateIndex: 100.0,
          interestRatePct: prof.intRate,
          inflationPct: prof.inf,
          currencyStability: clamp(Math.round(88 - prof.inf * 0.7 + (st.stability || 75) * 0.12), 25, 98),
          fxReservesB: prof.fxB,
          goldTonnes: prof.goldT,
          reserveComposition: isBrics
            ? { USD: 28, EUR: 14, CNY: 26, Gold: 20, BRICS_LOCAL: 12 }
            : isEuro
            ? { USD: 48, EUR: 25, CNY: 8, Gold: 16, BRICS_LOCAL: 3 }
            : { USD: 58, EUR: 18, CNY: 9, Gold: 11, BRICS_LOCAL: 4 },
          monetaryStance: prof.inf > 6 ? 'HAWKISH_TIGHTENING' : 'NEUTRAL_STABILITY',
          independence: st.regimeCategory === 'Democracy' ? 84 : 52,
          underSpeculativeAttackBy: [],
          fxFrozenBy: [],
          swapLinesWith: []
        };
      } else {
        st.centralBank.governorId = st.positions.CENTRAL_BANK_GOVERNOR || st.centralBank.governorId;
      }

      if (!st.sovereignDebt) {
        const prof = CURRENCY_PROFILES_V210[st.id] || { debtGdp: 56.0, rating: 'BBB+' };
        const totalDebtB = rnd1((st.gdpB || 500) * (prof.debtGdp / 100));
        const bondYieldPct = +(Math.max(1.8, (st.centralBank.interestRatePct || 3.5) + (prof.debtGdp > 100 ? 1.4 : 0.5))).toFixed(2);
        const foreignCreditors = {};
        let remForeign = rnd1(totalDebtB * 0.35);
        const dynamicCreditors = allStateIdsSorted
          .filter((cid) => cid !== st.id && world.states[cid] && !world.states[cid].isExiled && ((st.relations?.[cid]?.score ?? 50) >= 35))
          .map((cid) => {
            const cst = world.states[cid];
            const fx = finiteNum(cst.centralBank?.fxReservesB, finiteNum(cst.treasuryB, 100) * 0.65);
            const relScore = st.relations?.[cid]?.score ?? 50;
            const score = (fx * 0.6 + finiteNum(cst.gdpB, 100) * 0.05) * (0.5 + relScore / 100);
            return { cid, score };
          })
          .sort((a, b) => (b.score - a.score) || a.cid.localeCompare(b.cid))
          .slice(0, 4)
          .map((x) => x.cid);
        dynamicCreditors.forEach((cid, idx) => {
          const share = idx === 0 ? 0.42 : idx === 1 ? 0.28 : idx === 2 ? 0.18 : 0.12;
          const maxCreditorCap = finiteNum(world.states[cid]?.centralBank?.fxReservesB, 100) * 0.18;
          foreignCreditors[cid] = rnd1(Math.min(remForeign * share, maxCreditorCap));
        });
        const foreignHeldB = rnd1(Object.values(foreignCreditors).reduce((a, v) => a + finiteNum(v, 0), 0));
        const domesticHeldB = rnd1(Math.max(0, totalDebtB - foreignHeldB));
        st.sovereignDebt = {
          totalDebtB,
          debtToGdpPct: prof.debtGdp,
          bondYieldPct,
          creditRating: prof.rating,
          annualDebtServiceB: rnd1(totalDebtB * (bondYieldPct / 100) * 0.45),
          foreignCreditors,
          foreignHeldB,
          domesticHeldB,
          inDebtCrisis: false,
          bailoutPackage: null
        };
      } else {
        const fcSum = rnd1(Object.values(st.sovereignDebt.foreignCreditors || {}).reduce((a, v) => a + finiteNum(v, 0), 0));
        st.sovereignDebt.foreignHeldB = fcSum;
        st.sovereignDebt.domesticHeldB = rnd1(Math.max(0, finiteNum(st.sovereignDebt.totalDebtB, 0) - fcSum));
      }
    });
    if (world.globalFinancialSystem && world.globalFinancialSystem.globalFinancialVolatility === undefined) {
      world.globalFinancialSystem.globalFinancialVolatility = 18;
    }
  }

  function recomputeCreditRatingV210(st) {
    if (!st || !st.sovereignDebt || !st.centralBank) return 'BBB';
    const d = st.sovereignDebt;
    const cb = st.centralBank;
    const rcBonus = ['USD', 'EUR', 'JPY', 'GBP', 'CHF'].includes(cb.currencyCode) ? 26 : 0;
    const fxRatioScore = Math.min(18, (finiteNum(cb.fxReservesB, 0) / Math.max(10, finiteNum(st.gdpB, 50))) * 60);
    const debtSlope = rcBonus > 0 ? 0.20 : 0.28;
    const score = finiteNum(st.stability, 70) * 0.38
      + finiteNum(cb.currencyStability, 75) * 0.32
      + fxRatioScore
      + rcBonus
      - Math.max(0, (finiteNum(d.debtToGdpPct, 55) - 65) * debtSlope)
      - Math.max(0, finiteNum(d.bondYieldPct, 3.5) - 4) * 1.8
      - finiteNum(cb.inflationPct, 2) * 1.1;
    d.creditRating = score >= 80 ? 'AAA' : score >= 70 ? 'AA' : score >= 60 ? 'A' : score >= 49 ? 'BBB' : score >= 38 ? 'BB' : score >= 28 ? 'B' : score >= 16 ? 'CCC' : 'SD';
    return d.creditRating;
  }

  function setCentralBankPolicyV210(world, stateId, actionType = 'hike_rate', value = null) {
    ensureGlobalFinanceAndCurrencyV210(world);
    const st = world.states[stateId];
    if (!st || !st.centralBank || !st.sovereignDebt) return { ok: false, reason: 'ไม่พบรัฐหรือธนาคารกลาง' };
    if (st.isExiled) return { ok: false, reason: 'รัฐบาลพลัดถิ่นไม่สามารถดำเนินนโยบายการเงินได้' };
    const cb = st.centralBank;
    const debt = st.sovereignDebt;
    const gov = cb.governorId && world.npcs[cb.governorId] ? world.npcs[cb.governorId] : null;
    const govName = gov ? gov.name : 'ผู้ว่าการธนาคารกลาง';
    let msg = '';

    if (actionType === 'hike_rate') {
      const reqStep = value || 0.50;
      const oldRate = finiteNum(cb.interestRatePct, 3.5);
      cb.interestRatePct = +(clamp(oldRate + reqStep, 0.25, 65.0)).toFixed(2);
      const actualStep = Math.max(0, cb.interestRatePct - oldRate);
      if (actualStep < 0.05) return { ok: false, reason: 'อัตราดอกเบี้ยแตะเพดานสูงสุดแล้ว' };
      cb.inflationPct = +(clamp(cb.inflationPct - actualStep * 0.85, 0.2, 120.0)).toFixed(1);
      cb.exchangeRateIndex = +(clamp(cb.exchangeRateIndex + actualStep * 3.2, 20, 220)).toFixed(1);
      cb.currencyStability = clamp(cb.currencyStability + Math.round(4 * (actualStep / 0.5)), 10, 99);
      cb.monetaryStance = 'HAWKISH_TIGHTENING';
      debt.bondYieldPct = +(clamp(debt.bondYieldPct + actualStep * 0.65, 1.0, 45.0)).toFixed(2);
      st.gdpB = rnd1(Math.max(1, st.gdpB * (1 - 0.004 * (actualStep / 0.5))));
      msg = `🏦📈 [ขึ้นอัตราดอกเบี้ยนโยบาย] ${cb.bankName} โดย ${govName} มีมติขึ้นดอกเบี้ย +${actualStep.toFixed(2)}% สู่ระดับ ${cb.interestRatePct}% เพื่อสกัดเงินเฟ้อ (${cb.inflationPct}%) และหนุนค่าเงิน ${cb.currencyCode} แข็งค่าขึ้น (ดัชนี ${cb.exchangeRateIndex})`;
    } else if (actionType === 'cut_rate') {
      const reqStep = value || 0.50;
      const oldRate = finiteNum(cb.interestRatePct, 3.5);
      cb.interestRatePct = +(clamp(oldRate - reqStep, 0.0, 65.0)).toFixed(2);
      const actualStep = Math.max(0, oldRate - cb.interestRatePct);
      if (actualStep < 0.05) return { ok: false, reason: 'อัตราดอกเบี้ยแตะขีดจำกัดล่าง (Zero Lower Bound) แล้ว' };
      cb.inflationPct = +(clamp(cb.inflationPct + actualStep * 0.65, 0.5, 120.0)).toFixed(1);
      cb.exchangeRateIndex = +(clamp(cb.exchangeRateIndex - actualStep * 2.4, 20, 220)).toFixed(1);
      cb.monetaryStance = 'DOVISH_STIMULUS';
      debt.bondYieldPct = +(clamp(debt.bondYieldPct - actualStep * 0.55, 0.8, 45.0)).toFixed(2);
      st.gdpB = rnd1(st.gdpB * (1 + 0.008 * (actualStep / 0.5)));
      st.approval = clamp((st.approval || 70) + Math.round(2 * (actualStep / 0.5)), 10, 99);
      msg = `🏦📉 [ลดอัตราดอกเบี้ยกู้เศรษฐกิจ] ${cb.bankName} ลดดอกเบี้ยนโยบายลง -${actualStep.toFixed(2)}% เหลือ ${cb.interestRatePct}% กระตุ้นการลงทุนและ GDP ของ ${shortNameTh(st)} สู่ $${st.gdpB}B`;
    } else if (actionType === 'defend_currency') {
      const spendB = Math.min(cb.fxReservesB * 0.15, value || 25);
      if (cb.fxReservesB < 8 || spendB <= 0.5) return { ok: false, reason: 'ทุนสำรองระหว่างประเทศ (FX Reserves) ไม่เพียงพอ' };
      cb.fxReservesB = rnd1(cb.fxReservesB - spendB);
      const scale = clamp(spendB / Math.max(10, st.gdpB * 0.04), 0.25, 1.35);
      cb.exchangeRateIndex = +(clamp(cb.exchangeRateIndex + 6.5 * scale, 25, 220)).toFixed(1);
      cb.currencyStability = clamp(cb.currencyStability + Math.round(9 * scale), 10, 99);
      cb.underSpeculativeAttackBy = [];
      cb.monetaryStance = 'CURRENCY_DEFENSE';
      msg = `🛡️💱 [แทรกแซงพยุงค่าเงิน] ${cb.bankName} เทขายทุนสำรอง $${spendB.toFixed(1)}B เข้าซื้อพยุงค่าเงิน ${cb.currencyCode} สกัดกั้นการเก็งกำไรและดันเสถียรภาพค่าเงินสู่ ${cb.currencyStability}%`;
    } else if (actionType === 'devalue_currency') {
      if (cb.exchangeRateIndex <= 30) return { ok: false, reason: 'ค่าเงินอ่อนค่าถึงขีดจำกัดแล้ว ไม่สามารถลดค่าเงินเพิ่มได้' };
      const oldIdx = cb.exchangeRateIndex;
      cb.exchangeRateIndex = +(clamp(oldIdx - 8.0, 25, 220)).toFixed(1);
      const deltaScale = clamp((oldIdx - cb.exchangeRateIndex) / 8.0, 0, 1);
      cb.inflationPct = +(clamp(cb.inflationPct + 1.4 * deltaScale, 0.5, 120.0)).toFixed(1);
      const infPenalty = cb.inflationPct > 15 ? 0.2 : 1.0;
      st.gdpB = rnd1(st.gdpB * (1 + 0.012 * deltaScale * infPenalty));
      st.treasuryB = rnd1(finiteNum(st.treasuryB, 0) + Math.min(st.gdpB * 0.004, Math.max(1, st.gdpB * 0.004 * deltaScale * infPenalty)));
      msg = `💱🚢 [ลดค่าเงินเชิงรุกเพื่อการส่งออก] ${shortNameTh(st)} ปรับลดค่าเงิน ${cb.currencyCode} (ดัชนี ${cb.exchangeRateIndex}) เพื่อเพิ่มขีดความสามารถการส่งออก ดันรายได้เข้าคลังและ GDP สู่ $${st.gdpB}B`;
    } else if (actionType === 'impose_capital_controls') {
      cb.monetaryStance = 'CAPITAL_CONTROLS';
      cb.currencyStability = clamp(cb.currencyStability + 12, 15, 99);
      cb.underSpeculativeAttackBy = [];
      debt.bondYieldPct = +(clamp(debt.bondYieldPct + 0.35, 1.0, 48.0)).toFixed(2);
      cb.inflationPct = +(clamp(cb.inflationPct + 0.4, 0.2, 120.0)).toFixed(1);
      st.gdpB = rnd1(Math.max(1, st.gdpB * 0.996));
      msg = `🔒🏦 [ควบคุมเงินทุนเคลื่อนย้าย] ${cb.bankName} ประกาศมาตรการ Capital Controls สกัดเงินทุนไหลออกและยุติการโจมตีค่าเงิน ${cb.currencyCode}`;
    } else if (actionType === 'shift_reserves_to_gold_brics') {
      const goldBuyB = Math.min(cb.fxReservesB * 0.04, 15);
      if (goldBuyB >= 0.5) {
        cb.fxReservesB = rnd1(Math.max(0, cb.fxReservesB - goldBuyB));
        cb.goldTonnes = Math.round((cb.goldTonnes || 100) + goldBuyB * 11.5);
      }
      const rc = cb.reserveComposition || (cb.reserveComposition = { USD: 50, EUR: 18, CNY: 10, Gold: 15, BRICS_LOCAL: 7 });
      const availShift = Math.min(8, Math.max(0, (rc.USD || 0) - 8) + Math.max(0, (rc.EUR || 0) - 5));
      if (availShift > 0) {
        const usdTake = Math.min(availShift * 0.75, Math.max(0, (rc.USD || 0) - 8));
        const eurTake = Math.min(availShift - usdTake, Math.max(0, (rc.EUR || 0) - 5));
        rc.USD = Math.max(5, (rc.USD || 0) - usdTake);
        rc.EUR = Math.max(3, (rc.EUR || 0) - eurTake);
        rc.Gold = (rc.Gold || 15) + (usdTake + eurTake) * 0.5;
        rc.BRICS_LOCAL = (rc.BRICS_LOCAL || 5) + (usdTake + eurTake) * 0.5;
        normalizeReserveComposition(rc);
      }
      if (world.globalFinancialSystem && world.globalFinancialSystem.reserveCurrencyShares) {
        world.globalFinancialSystem.reserveCurrencyShares.USD = +(Math.max(35, world.globalFinancialSystem.reserveCurrencyShares.USD - 0.35)).toFixed(2);
        world.globalFinancialSystem.reserveCurrencyShares.Gold = +(world.globalFinancialSystem.reserveCurrencyShares.Gold + 0.18).toFixed(2);
        world.globalFinancialSystem.reserveCurrencyShares.BRICS_LOCAL = +(world.globalFinancialSystem.reserveCurrencyShares.BRICS_LOCAL + 0.17).toFixed(2);
        normalizeReserveComposition(world.globalFinancialSystem.reserveCurrencyShares);
      }
      msg = `🪙🌍 [ลดการพึ่งพาดอลลาร์ & สะสมทองคำ] ${cb.bankName} ปรับพอร์ตทุนสำรอง ลดสัดส่วน USD เหลือ ${cb.reserveComposition.USD}% และเพิ่มทองคำสำรองเป็น ${cb.goldTonnes} ตัน พร้อมชำระค่าการค้าด้วยสกุลเงินท้องถิ่น`;
    } else if (actionType === 'issue_sovereign_bonds') {
      if (debt.creditRating === 'SD' || finiteNum(debt.bondYieldPct, 3.5) >= 25) {
        return { ok: false, reason: 'ตลาดพันธบัตรปิดรับซื้อ (อันดับเครดิต SD หรือ Bond Yield สูงเกิน 25%)' };
      }
      const issueB = value || Math.max(20, Math.round(st.gdpB * 0.04));
      st.treasuryB = rnd1(finiteNum(st.treasuryB, 0) + issueB);
      debt.totalDebtB = rnd1(finiteNum(debt.totalDebtB, 0) + issueB);
      debt.debtToGdpPct = +((debt.totalDebtB / Math.max(5, st.gdpB)) * 100).toFixed(1);
      debt.bondYieldPct = +(clamp(debt.bondYieldPct + 0.35, 1.0, 45.0)).toFixed(2);
      msg = `📜💰 [ออกพันธบัตรรัฐบาลระดมทุน] กระทรวงการคลังและ ${cb.bankName} ออกพันธบัตรชุดใหม่วงเงิน $${issueB}B เติมงบคงคลังสู่ $${st.treasuryB}B (หนี้สาธารณะ ${debt.debtToGdpPct}% ของ GDP)`;
    }

    syncExchangeRateVsUSD(cb);
    debt.annualDebtServiceB = rnd1(debt.totalDebtB * (clamp(debt.bondYieldPct, 1, 28) / 100) * 0.45);
    recomputeCreditRatingV210(st);

    // Sync Eurozone EUR monetary rate & exchange index across EUR members
    if (cb.currencyCode === 'EUR' && (actionType === 'hike_rate' || actionType === 'cut_rate' || actionType === 'defend_currency' || actionType === 'devalue_currency')) {
      Object.values(world.states).forEach((euSt) => {
        if (!euSt || euSt.isExiled || euSt.id === st.id || !euSt.centralBank || euSt.centralBank.currencyCode !== 'EUR') return;
        euSt.centralBank.interestRatePct = cb.interestRatePct;
        euSt.centralBank.exchangeRateIndex = cb.exchangeRateIndex;
        syncExchangeRateVsUSD(euSt.centralBank);
      });
    }

    world.globalFinancialSystem.financialTransactionsLog.unshift({
      tick: world.tick,
      date: world.dateString,
      actorId: stateId,
      targetId: stateId,
      type: actionType,
      summary: msg
    });
    if (world.globalFinancialSystem.financialTransactionsLog.length > 60) {
      world.globalFinancialSystem.financialTransactionsLog.length = 60;
    }

    addChronicle(world, 'CENTRAL_BANK', msg, stateId);
    return { ok: true, actionType, centralBank: cb, sovereignDebt: debt, narrative: msg };
  }

  function executeCurrencyWarfareOpV210(world, actorStateId, targetStateId, opType = 'speculative_attack', opts = {}) {
    ensureGlobalFinanceAndCurrencyV210(world);
    const A = world.states[actorStateId];
    const B = world.states[targetStateId];
    if (!A || !B || actorStateId === targetStateId) return { ok: false, reason: 'กรุณาเลือกรัฐผู้ปฏิบัติการและรัฐเป้าหมายที่ต่างกัน' };
    if (A.isExiled || B.isExiled) return { ok: false, reason: 'ไม่สามารถดำเนินปฏิบัติการทางการเงินกับรัฐพลัดถิ่นได้' };
    const cbA = A.centralBank;
    const cbB = B.centralBank;
    const debtB = B.sovereignDebt;
    const rel = relOf(world, actorStateId, targetStateId);
    const rev = relOf(world, targetStateId, actorStateId);
    let msg = '';

    if (opType === 'speculative_attack') {
      const costB = opts.costB || 18;
      if (A.treasuryB < costB && cbA.fxReservesB < costB * 1.5) {
        return { ok: false, reason: `งบหรือทุนสำรองของ ${A.shortName} ไม่เพียงพอสำหรับการโจมตีค่าเงิน ($${costB}B)` };
      }
      if (A.treasuryB >= costB) A.treasuryB = rnd1(A.treasuryB - costB);
      else cbA.fxReservesB = rnd1(cbA.fxReservesB - costB);

      const shield = (cbB.fxReservesB / 200) + ((cbB.reserveComposition?.Gold || 10) * 0.15) + (cbB.monetaryStance === 'CAPITAL_CONTROLS' ? 8 : 0);
      const impact = clamp(Math.round(16 - shield * 0.45 + (A.gdpB > B.gdpB ? 5 : 1)), 4, 24);
      cbB.exchangeRateIndex = +(clamp(cbB.exchangeRateIndex - impact, 22, 220)).toFixed(1);
      cbB.currencyStability = clamp(cbB.currencyStability - Math.round(impact * 1.1), 10, 99);
      cbB.inflationPct = +(clamp(cbB.inflationPct + impact * 0.35, 0.5, 140.0)).toFixed(1);
      cbB.fxReservesB = rnd1(Math.max(0, cbB.fxReservesB - costB * 1.35));
      if (!cbB.underSpeculativeAttackBy.includes(actorStateId)) cbB.underSpeculativeAttackBy.push(actorStateId);
      B.economicPressure = clamp(rnd1((B.economicPressure || 25) + 9), 5, 99);
      B.stability = clamp((B.stability || 75) - 3, 10, 99);
      if (rel) { rel.score = clamp(rel.score - 12, 0, 100); rev.score = rel.score; syncDiplomaticTierV200(rel); syncDiplomaticTierV200(rev); }
      msg = `⚡📉 [สงครามโจมตีค่าเงิน Speculative Currency Attack] ${shortNameTh(A)} ทุ่มสภาพคล่องโจมตีค่าเงิน ${cbB.currencyCode} ของ ${shortNameTh(B)}! ส่งผลให้ดัชนีค่าเงินร่วงลง -${impact}% เหลือ ${cbB.exchangeRateIndex} เงินเฟ้อพุ่งเป็น ${cbB.inflationPct}% และทุนสำรองลดลงเหลือ $${cbB.fxReservesB}B!`;
    } else if (opType === 'dump_bonds') {
      const heldB = (debtB.foreignCreditors && debtB.foreignCreditors[actorStateId]) || 0;
      if (heldB < 2) return { ok: false, reason: 'ไม่ได้ถือครองพันธบัตรเป้าหมายเพียงพอสำหรับการเทขาย' };
      if (debtB.foreignCreditors) debtB.foreignCreditors[actorStateId] = 0;
      cbA.fxReservesB = rnd1(Math.max(0, cbA.fxReservesB - heldB * 0.15));
      debtB.bondYieldPct = +(clamp(debtB.bondYieldPct + 1.85, 1.5, 48.0)).toFixed(2);
      debtB.annualDebtServiceB = rnd1(debtB.totalDebtB * (clamp(debtB.bondYieldPct, 1, 28) / 100) * 0.45);
      cbB.currencyStability = clamp(cbB.currencyStability - 8, 10, 99);
      B.treasuryB = rnd1(Math.max(0, finiteNum(B.treasuryB, 0) - Math.min(20, debtB.annualDebtServiceB * 0.25)));
      if (debtB.debtToGdpPct >= 115 || debtB.bondYieldPct >= 10.5) debtB.inDebtCrisis = true;
      if (rel) { rel.score = clamp(rel.score - 14, 0, 100); rev.score = rel.score; syncDiplomaticTierV200(rel); syncDiplomaticTierV200(rev); }
      msg = `💣📜 [เทขายพันธบัตรรัฐบาล Sovereign Bond Dumping] ${shortNameTh(A)} เทขายพันธบัตรรัฐบาลของ ${shortNameTh(B)} มูลค่า $${heldB.toFixed(1)}B ในตลาดการเงินโลก! ดอกเบี้ยพันธบัตร (Bond Yield) ของ ${B.shortName} พุ่งขึ้นเป็น ${debtB.bondYieldPct}% เพิ่มภาระดอกเบี้ยจ่ายเป็น $${debtB.annualDebtServiceB}B/ปี!`;
    } else if (opType === 'freeze_fx_reserves') {
      if (cbB.fxReservesB <= 0.5) return { ok: false, reason: 'ทุนสำรองต่างประเทศของเป้าหมายเหลือน้อยเกินกว่าจะอายัด' };
      const usdShare = (cbB.reserveComposition?.USD || 40) + (cbB.reserveComposition?.EUR || 15);
      const frozenB = rnd1(Math.min(cbB.fxReservesB * 0.45, cbB.fxReservesB * (usdShare / 150)));
      cbB.fxReservesB = rnd1(Math.max(0, cbB.fxReservesB - frozenB));
      if (!cbB.fxFrozenBy.includes(actorStateId)) cbB.fxFrozenBy.push(actorStateId);
      cbB.currencyStability = clamp(cbB.currencyStability - 12, 8, 99);
      cbB.exchangeRateIndex = +(clamp(cbB.exchangeRateIndex - 9.5, 20, 220)).toFixed(1);
      const rcB = cbB.reserveComposition || (cbB.reserveComposition = { USD: 45, EUR: 18, CNY: 10, Gold: 15, BRICS_LOCAL: 12 });
      const usdTake = Math.min(18, Math.max(0, (rcB.USD || 0) - 5));
      const eurTake = Math.min(6, Math.max(0, (rcB.EUR || 0) - 3));
      rcB.USD = Math.max(5, (rcB.USD || 0) - usdTake);
      rcB.EUR = Math.max(3, (rcB.EUR || 0) - eurTake);
      const shiftTotal = usdTake + eurTake;
      rcB.Gold = (rcB.Gold || 15) + shiftTotal * 0.5;
      rcB.BRICS_LOCAL = (rcB.BRICS_LOCAL || 8) + shiftTotal * 0.5;
      normalizeReserveComposition(rcB);
      if (rel) { rel.score = clamp(rel.score - 22, 0, 100); rev.score = rel.score; syncDiplomaticTierV200(rel); syncDiplomaticTierV200(rev); }
      msg = `❄️🏦 [อายัดทุนสำรองและตัดระบบชำระเงิน] ${shortNameTh(A)} อายัดทรัพย์สินและทุนสำรองในต่างประเทศของ ${shortNameTh(B)} มูลค่า $${frozenB}B! ส่งผลให้ ${B.shortName} เร่งโอนระบบชำระเงินไปใช้ทองคำและสกุลเงินทางเลือกทันที`;
    } else if (opType === 'currency_swap_support') {
      if (cbA.fxReservesB < 10) return { ok: false, reason: 'ทุนสำรองของรัฐผู้สนับสนุนไม่เพียงพอสำหรับเปิด Swap Line' };
      const swapB = Math.min(rnd1(cbA.fxReservesB * 0.08), opts.swapB || 30);
      cbA.fxReservesB = rnd1(Math.max(0, cbA.fxReservesB - swapB));
      cbB.fxReservesB = rnd1(cbB.fxReservesB + swapB);
      cbB.currencyStability = clamp(cbB.currencyStability + 10, 15, 99);
      cbB.exchangeRateIndex = +(clamp(cbB.exchangeRateIndex + 4.5, 25, 220)).toFixed(1);
      cbB.underSpeculativeAttackBy = [];
      if (!cbA.swapLinesWith.includes(targetStateId)) cbA.swapLinesWith.push(targetStateId);
      if (!cbB.swapLinesWith.includes(actorStateId)) cbB.swapLinesWith.push(actorStateId);
      if (!debtB.foreignCreditors) debtB.foreignCreditors = {};
      debtB.foreignCreditors[actorStateId] = rnd1((debtB.foreignCreditors[actorStateId] || 0) + swapB);
      if (rel) { rel.score = clamp(rel.score + 10, 0, 100); rev.score = rel.score; rel.tradeDependency = clamp((rel.tradeDependency || 25) + 8, 0, 100); syncDiplomaticTierV200(rel); syncDiplomaticTierV200(rev); }
      msg = `🤝💱 [เปิดวงเงินแลกเปลี่ยนค่าเงิน Currency Swap Line] ธนาคารกลาง ${shortNameTh(A)} เปิดวงเงิน Currency Swap มูลค่า $${swapB}B หนุนทุนสำรองของ ${shortNameTh(B)} เสริมเสถียรภาพค่าเงิน ${cbB.currencyCode} สู่ ${cbB.currencyStability}%`;
    } else if (opType === 'debt_bailout_package') {
      if (finiteNum(A.treasuryB, 0) < 10) return { ok: false, reason: 'งบคงคลังของรัฐผู้กอบกู้ไม่เพียงพอ ($10B+)' };
      const lenderCost = Math.min(opts.bailoutB || 20, rnd1(A.treasuryB * 0.25));
      A.treasuryB = rnd1(Math.max(0, A.treasuryB - lenderCost));
      B.treasuryB = rnd1(finiteNum(B.treasuryB, 0) + lenderCost * 0.5);
      debtB.totalDebtB = rnd1(Math.max(0, debtB.totalDebtB - lenderCost * 0.75));
      debtB.debtToGdpPct = +((debtB.totalDebtB / Math.max(5, B.gdpB)) * 100).toFixed(1);
      debtB.bondYieldPct = +(clamp(debtB.bondYieldPct - 2.2, 1.5, 35.0)).toFixed(2);
      debtB.inDebtCrisis = debtB.debtToGdpPct >= 120 || debtB.bondYieldPct >= 10.0;
      debtB.foreignCreditors[actorStateId] = rnd1((debtB.foreignCreditors[actorStateId] || 0) + lenderCost);
      debtB.bailoutPackage = { lenderId: actorStateId, amountB: lenderCost, year: world.year, condition: 'ปฏิรูปการคลังและเปิดทางสัมปทานยุทธศาสตร์' };
      B.approval = clamp((B.approval || 70) - 4, 15, 99);
      if (rel) { rel.score = clamp(rel.score + 12, 0, 100); rev.score = rel.score; rel.economicDependency = clamp((rel.economicDependency || 30) + 15, 0, 100); syncDiplomaticTierV200(rel); syncDiplomaticTierV200(rev); }
      msg = `🏦🛟 [แพ็กเกจเงินกู้กอบกู้วิกฤตหนี้สาธารณะ] ${shortNameTh(A)} อนุมัติวงเงินช่วยเหลือและปรับโครงสร้างหนี้ $${lenderCost}B แก่ ${shortNameTh(B)} ลดหนี้ต่อ GDP เหลือ ${debtB.debtToGdpPct}% แลกกับเงื่อนไขรัดเข็มขัดและสัมปทานยุทธศาสตร์`;
    }

    syncExchangeRateVsUSD(cbB);
    recomputeCreditRatingV210(B);

    world.globalFinancialSystem.financialTransactionsLog.unshift({
      tick: world.tick,
      date: world.dateString,
      actorId: actorStateId,
      targetId: targetStateId,
      type: opType,
      summary: msg
    });
    if (world.globalFinancialSystem.financialTransactionsLog.length > 60) {
      world.globalFinancialSystem.financialTransactionsLog.length = 60;
    }

    addChronicle(world, 'FINANCIAL_WARFARE', msg, actorStateId);
    return { ok: true, opType, actorStateId, targetStateId, narrative: msg };
  }

  function runGlobalFinanceAndCurrencyCycleV210(world, rng) {
    ensureGlobalFinanceAndCurrencyV210(world);
    const r = rng || new SeededRNG((world.seed || 2026) + world.tick * 3571);
    const states = Object.values(world.states).filter((s) => !s.isExiled);

    let infSum = 0;
    let rateSum = 0;
    states.forEach((st) => {
      const cb = st.centralBank;
      const debt = st.sovereignDebt;
      if (!cb || !debt) return;
      const inWar = getWarsOf(world, st.id).length > 0;
      if (inWar) {
        cb.inflationPct = +(clamp(cb.inflationPct + 0.3, 0.5, 140)).toFixed(1);
        debt.totalDebtB = rnd1(debt.totalDebtB + Math.max(4, st.gdpB * 0.004));
      } else if (cb.interestRatePct > cb.inflationPct + 1.0) {
        cb.inflationPct = +(clamp(cb.inflationPct - 0.25, 0.8, 140)).toFixed(1);
      } else if ((st.supplyChainHealthPct ?? 90) >= 85 && cb.inflationPct > 6.0) {
        cb.inflationPct = +(clamp(cb.inflationPct - 0.15, 0.8, 140)).toFixed(1);
      }
      // Inflation -> FX pass-through
      const infDiff = finiteNum(cb.inflationPct, 2.5) - 2.5;
      if (infDiff > 1.5 && cb.currencyCode !== 'USD') {
        cb.exchangeRateIndex = +(clamp(cb.exchangeRateIndex * (1 - Math.min(0.06, infDiff * 0.0025)), 15, 160)).toFixed(1);
        syncExchangeRateVsUSD(cb);
      }
      debt.debtToGdpPct = +((debt.totalDebtB / Math.max(5, st.gdpB)) * 100).toFixed(1);
      debt.annualDebtServiceB = rnd1(debt.totalDebtB * (clamp(debt.bondYieldPct, 1, 28) / 100) * 0.45);
      // Unified inDebtCrisis evaluation with reserve-currency cushion & hysteresis
      const reserveCushion = ['USD', 'EUR', 'JPY', 'GBP', 'CHF'].includes(cb.currencyCode) ? 45 : 0;
      if (!debt.inDebtCrisis) {
        if (debt.bondYieldPct >= 10.5 || (debt.debtToGdpPct >= (115 + reserveCushion) && debt.bondYieldPct >= 6.5) || debt.creditRating === 'SD') {
          debt.inDebtCrisis = true;
        }
      } else if (debt.bondYieldPct < 8.5 && debt.debtToGdpPct < (105 + reserveCushion) && debt.creditRating !== 'SD') {
        debt.inDebtCrisis = false;
        debt._crisisMonths = 0;
      }
      if (debt.inDebtCrisis) {
        st.stability = clamp(rnd1((st.stability || 65) - 0.4), 5, 99);
        st.approval = clamp(rnd1((st.approval || 65) - 0.5), 5, 99);
        if (st.politicalPressures) st.politicalPressures.economicPressure = clamp(rnd1((st.politicalPressures.economicPressure || 30) + 1.2), 5, 99);
        if (debt.bondYieldPct >= 18 && finiteNum(st.treasuryB, 0) <= 0.5 && finiteNum(cb.fxReservesB, 0) < debt.annualDebtServiceB * 0.25) {
          debt._crisisMonths = (debt._crisisMonths || 0) + 1;
          if (debt._crisisMonths >= 6 && (!debt._lastDefaultTick || (world.tick - debt._lastDefaultTick) >= 720)) {
            debt._lastDefaultTick = world.tick;
            debt._crisisMonths = 0;
            debt.totalDebtB = rnd1(debt.totalDebtB * 0.65);
            debt.creditRating = 'SD';
            st.stability = clamp(rnd1(st.stability - 8), 5, 99);
            cb.exchangeRateIndex = +(clamp(cb.exchangeRateIndex * 0.82, 15, 160)).toFixed(1);
            syncExchangeRateVsUSD(cb);
            for (const cid in (debt.foreignCreditors || {})) {
              const heldB = finiteNum(debt.foreignCreditors[cid], 0);
              const cred = world.states[cid];
              if (cred && !cred.isExiled && heldB > 0) {
                if (cred.centralBank) cred.centralBank.fxReservesB = rnd1(Math.max(0, finiteNum(cred.centralBank.fxReservesB, 0) - heldB * 0.35));
                if (cred.sovereignDebt) cred.sovereignDebt.bondYieldPct = +(clamp(cred.sovereignDebt.bondYieldPct + clamp(heldB / Math.max(20, cred.gdpB) * 4, 0.05, 1.2), 1, 48)).toFixed(2);
                debt.foreignCreditors[cid] = rnd1(heldB * 0.65);
              }
            }
            addChronicle(world, 'ECONOMIC', `💥🏦 [ผิดนัดชำระหนี้สาธารณะ — Sovereign Default] ${st.name} เข้าสู่ภาวะปรับโครงสร้างหนี้ฉุกเฉิน ส่งผลกระทบต่อเจ้าหนี้พันธบัตรระหว่างประเทศ!`, st.id);
          }
        }
      }
      const fcSumCycle = rnd1(Object.values(debt.foreignCreditors || {}).reduce((a, v) => a + finiteNum(v, 0), 0));
      debt.foreignHeldB = fcSumCycle;
      debt.domesticHeldB = rnd1(Math.max(0, finiteNum(debt.totalDebtB, 0) - fcSumCycle));
      recomputeCreditRatingV210(st);
      infSum += cb.inflationPct;
      rateSum += cb.interestRatePct;
    });

    if (states.length > 0 && world.globalFinancialSystem) {
      const avgInf = +(infSum / states.length).toFixed(2);
      const avgRate = +(rateSum / states.length).toFixed(2);
      const crisisCount = states.filter((s) => s.sovereignDebt?.inDebtCrisis).length;
      const activeWarsCount = (world.wars || []).filter((w) => isActiveWar(w)).length;
      const activeCurrWarsCount = (world.globalFinancialSystem.activeCurrencyWars || []).length;
      world.globalFinancialSystem.globalInflationAvg = avgInf;
      world.globalFinancialSystem.globalInterestRateAvg = avgRate;
      world.globalFinancialSystem.globalFinancialVolatility = clamp(
        Math.round(12 + Math.max(0, avgInf - 2.5) * 3.5 + crisisCount * 4 + activeWarsCount * 3.5 + activeCurrWarsCount * 5),
        5,
        95
      );
    }

    if (states.length > 0) {
      // Wave 4: Mind-wired Central Bank AI across all 7 monetary operations (no cbLogs>=4 silent bypass!)
      let cbChronLogs = 0;
      const orderedStates = typeof getShuffledIds === 'function'
        ? getShuffledIds(world.states, world.seed, world.tick || 1, 'cb_ai_order').map((id) => world.states[id]).filter((s) => s && !s.isExiled)
        : states;
      for (let i = 0; i < orderedStates.length; i++) {
        const s = orderedStates[i];
        const cb = s.centralBank;
        const debt = s.sovereignDebt;
        if (!cb || !debt) continue;
        if (cb._lastAiPolicyTick && (world.tick - cb._lastAiPolicyTick) < 30) continue;
        const inf = finiteNum(cb.inflationPct, 2.5);
        const rate = finiteNum(cb.interestRatePct, 3.5);
        const inWar = getWarsOf(world, s.id).length > 0;
        const gov = (cb.governorId && world.npcs && world.npcs[cb.governorId] && world.npcs[cb.governorId].alive)
          ? world.npcs[cb.governorId]
          : (s.positions?.FINANCE_MINISTER && world.npcs?.[s.positions.FINANCE_MINISTER]?.alive
            ? world.npcs[s.positions.FINANCE_MINISTER]
            : (s.positions?.HEAD_OF_STATE && world.npcs?.[s.positions.HEAD_OF_STATE] || null));
        const isAuth = ['Authoritarian', 'One_Party', 'Military_Junta', 'Absolute_Monarchy', 'Communist'].includes(s.regimeCategory);

        // Build candidate monetary actions based on live macroeconomic state
        const cbOptions = [];
        let hikeStep = 0.5;
        let cutStep = 0.5;
        if (inf > Math.max(4.5, rate + 1.0) && rate < 55) {
          hikeStep = clamp(+(((inf - rate) * 0.25).toFixed(2)), 0.25, 2.5);
          const urgency = inf > rate + 2.0 ? 84 : 66;
          cbOptions.push({
            id: 'cb.hike_rate',
            labelTh: `ขึ้นดอกเบี้ยนโยบาย +${hikeStep}% สกัดเงินเฟ้อ (${inf}%)`,
            baseScore: urgency,
            salience: 86,
            appeals: { order: 28, prosperity: 10, glory: 4, kin: 0, justice: 12, autonomy: 6, ideology: 6, legacy: 14 },
            tags: { risk: 22, force: 0, corrupt: 0, public: 1, years: 1, habitId: 'cb_hike' },
            relievesDrives: { security: 26, honor: 18 }
          });
        } else if (inf < 2.2 && rate > inf + 2.5 && !inWar) {
          cutStep = clamp(+(((rate - inf - 1.5) * 0.20).toFixed(2)), 0.25, 0.75);
          cbOptions.push({
            id: 'cb.cut_rate',
            labelTh: `ลดดอกเบี้ยนโยบาย -${cutStep}% กระตุ้นเศรษฐกิจ`,
            baseScore: 64,
            salience: 76,
            appeals: { order: 6, prosperity: 34, glory: 8, kin: 6, justice: 6, autonomy: 4, ideology: 6, legacy: 12 },
            tags: { risk: 26, force: 0, corrupt: 0, public: 1, years: 1, habitId: 'cb_cut' },
            relievesDrives: { wealth: 24, power: 12 }
          });
        }

        // Speculative attack or severe FX instability -> defend_currency vs impose_capital_controls
        const underAttack = Array.isArray(cb.underSpeculativeAttackBy) && cb.underSpeculativeAttackBy.length > 0;
        if ((underAttack || (cb.currencyStability || 75) < 52 || (cb.exchangeRateIndex || 100) < 62) && cb.currencyCode !== 'USD') {
          if ((cb.fxReservesB || 0) >= 15) {
            cbOptions.push({
              id: 'cb.defend_currency',
              labelTh: `ทุ่มทุนสำรองพยุงค่าเงิน ${cb.currencyCode}`,
              baseScore: underAttack ? 78 : 62,
              salience: 84,
              appeals: { order: 26, prosperity: 16, glory: 14, kin: 0, justice: 6, autonomy: 12, ideology: 4, legacy: 12 },
              tags: { risk: 34, force: 0, corrupt: 0, public: 1, years: 0, habitId: 'cb_defend_fx' },
              relievesDrives: { security: 30, honor: 20 }
            });
          }
          cbOptions.push({
            id: 'cb.impose_capital_controls',
            labelTh: `ประกาศควบคุมเงินทุนเคลื่อนย้าย (Capital Controls)`,
            baseScore: (underAttack ? 68 : 54) + (isAuth ? 14 : -8),
            salience: 80,
            appeals: { order: 36, prosperity: -16, glory: 6, kin: 4, justice: -10, autonomy: 24, ideology: 10, legacy: 6 },
            tags: { risk: 40, force: 18, corrupt: 10, public: 1, years: 1, habitId: 'cb_cap_ctrl' },
            relievesDrives: { security: 32, power: 18 }
          });
        }

        // Treasury crunch -> issue_sovereign_bonds
        if (finiteNum(s.treasuryB, 50) < Math.max(15, (s.gdpB || 100) * 0.015) && debt.creditRating !== 'SD' && finiteNum(debt.bondYieldPct, 4) < 18 && (debt.debtToGdpPct || 60) < 145) {
          cbOptions.push({
            id: 'cb.issue_sovereign_bonds',
            labelTh: `ออกพันธบัตรรัฐบาลระดมทุนเติมคลัง`,
            baseScore: 68,
            salience: 82,
            appeals: { order: 18, prosperity: 20, glory: 4, kin: 4, justice: 4, autonomy: 8, ideology: 0, legacy: 8 },
            tags: { risk: 30, force: 0, corrupt: 0, public: 1, years: 1, habitId: 'cb_bonds' },
            relievesDrives: { security: 24, wealth: 20 }
          });
        }

        // Sanctioned / US-rival reserve diversification -> shift_reserves_to_gold_brics
        const sanctioned = Array.isArray(s.sanctionedBy) && s.sanctionedBy.length > 0;
        const usRelScore = s.relations && s.relations.US ? (s.relations.US.score ?? 50) : 50;
        if (s.id !== 'US' && (sanctioned || usRelScore <= 35) && (cb.reserveComposition?.USD || 0) >= 24 && (!cb._lastGoldShiftTick || (world.tick - cb._lastGoldShiftTick) >= 180)) {
          cbOptions.push({
            id: 'cb.shift_reserves_to_gold_brics',
            labelTh: `ลดสัดส่วนดอลลาร์และสะสมทองคำ/สกุลเงินท้องถิ่น`,
            baseScore: sanctioned ? 72 : 56,
            salience: 74,
            appeals: { order: 16, prosperity: 12, glory: 18, kin: 0, justice: 6, autonomy: 34, ideology: 16, legacy: 16 },
            tags: { risk: 24, force: 0, corrupt: 0, public: 1, years: 2, habitId: 'cb_gold_shift' },
            relievesDrives: { security: 26, autonomy: 24 }
          });
        }

        // Strong currency + low inflation + export drive -> devalue_currency (rare mercantilist play)
        if (!inWar && cb.currencyCode !== 'USD' && (cb.exchangeRateIndex || 100) >= 106 && inf < 4.0 && (!cb._lastDevalTick || (world.tick - cb._lastDevalTick) >= 180)) {
          cbOptions.push({
            id: 'cb.devalue_currency',
            labelTh: `ลดค่าเงิน ${cb.currencyCode} เชิงรุกหนุนภาคส่งออก`,
            baseScore: 52,
            salience: 68,
            appeals: { order: -4, prosperity: 30, glory: 10, kin: 6, justice: -8, autonomy: 10, ideology: 6, legacy: 8 },
            tags: { risk: 38, force: 0, corrupt: 8, public: 1, years: 1, habitId: 'cb_devalue' },
            relievesDrives: { wealth: 28 }
          });
        }

        if (cbOptions.length === 0) continue;

        // Always provide status-quo hold option so governor's mind genuinely weighs acting vs holding
        const urgentInflation = inf > rate + 2.0;
        cbOptions.push({
          id: 'cb.hold',
          labelTh: `คงนโยบายการเงินปัจจุบันและเฝ้าดูสถานการณ์`,
          baseScore: urgentInflation ? 28 : 50,
          salience: 64,
          appeals: { order: 10, prosperity: 4, glory: 0, kin: 0, justice: 4, autonomy: 4, ideology: 0, legacy: 0 },
          tags: { risk: 10, force: 0, corrupt: 0, public: 1, years: 0 },
          isStatusQuo: true
        });

        let chosenId = cbOptions[0].id;
        if (gov && gov.mind && typeof evaluateOptionsV310 === 'function') {
          const dec = evaluateOptionsV310(world, gov, 'finance', cbOptions, r, { noWait: true });
          if (dec && dec.actionId) chosenId = dec.actionId;
        } else if (urgentInflation) {
          chosenId = 'cb.hike_rate';
        }
        if (chosenId === 'cb.hold') continue;

        cb._lastAiPolicyTick = world.tick;
        const actionType = chosenId.replace(/^cb\./, '');
        const valArg = actionType === 'hike_rate' ? hikeStep : (actionType === 'cut_rate' ? cutStep : null);
        if (actionType === 'shift_reserves_to_gold_brics') cb._lastGoldShiftTick = world.tick;
        if (actionType === 'devalue_currency') cb._lastDevalTick = world.tick;

        // Always execute the real setCentralBankPolicyV210 logic; throttle only chronicle spam via cbChronLogs
        const prevChronLen = Array.isArray(world.chronicle) ? world.chronicle.length : 0;
        const res = setCentralBankPolicyV210(world, s.id, actionType, valArg);
        if (res && res.ok) {
          if (cbChronLogs >= 6 && Array.isArray(world.chronicle) && world.chronicle.length > prevChronLen) {
            world.chronicle.shift();
          } else {
            cbChronLogs++;
          }
        }
      }

      // Wartime currency warfare routed through attacker's Finance/Head mind & records memory on victim
      if (world.wars.length > 0 && r.chance(0.4)) {
        const activeW = world.wars.filter((w) => w && w.status === 'War');
        if (activeW.length > 0) {
          const w = r.pick(activeW);
          if (world.states[w.attackerId] && world.states[w.defenderId]) {
            const [actor, target] = r.chance(0.5) ? [w.attackerId, w.defenderId] : [w.defenderId, w.attackerId];
            const atkSt = world.states[actor];
            const atkActor = (atkSt.positions?.FINANCE_MINISTER && world.npcs?.[atkSt.positions.FINANCE_MINISTER]?.alive)
              ? world.npcs[atkSt.positions.FINANCE_MINISTER]
              : (atkSt.positions?.HEAD_OF_STATE && world.npcs?.[atkSt.positions.HEAD_OF_STATE] || null);
            let proceed = true;
            if (atkActor && atkActor.mind && typeof evaluateOptionsV310 === 'function') {
              const cwDec = evaluateOptionsV310(world, atkActor, 'finance', [
                {
                  id: 'cw.speculative_attack',
                  labelTh: `เปิดสงครามค่าเงินโจมตีศัตรู ${target}`,
                  baseScore: 64,
                  salience: 80,
                  appeals: { order: 8, prosperity: 10, glory: 16, kin: 0, justice: -14, autonomy: 10, ideology: 8, legacy: 12 },
                  tags: { risk: 42, force: 30, corrupt: 12, covert: 1, targetId: target, habitId: 'currency_war' },
                  relievesDrives: { power: 24, security: 18 }
                },
                {
                  id: 'cw.restraint',
                  labelTh: `หลีกเลี่ยงสงครามค่าเงินเพื่อรักษาเสถียรภาพตลาด`,
                  baseScore: 46,
                  salience: 66,
                  appeals: { order: 16, prosperity: 14, glory: -4, kin: 0, justice: 14, autonomy: 0, ideology: 0, legacy: 4 },
                  tags: { risk: 12, force: 0, corrupt: 0 },
                  isStatusQuo: true
                }
              ], r, { noWait: true });
              proceed = Boolean(cwDec && cwDec.actionId === 'cw.speculative_attack');
            }
            if (proceed) {
              const cwRes = executeCurrencyWarfareOpV210(world, actor, target, 'speculative_attack');
              if (cwRes && cwRes.ok && typeof observeOutcomeV310 === 'function') {
                const tgtSt = world.states[target];
                const atkHeadId = atkSt.positions?.HEAD_OF_STATE || null;
                const tgtGov = tgtSt?.centralBank?.governorId && world.npcs?.[tgtSt.centralBank.governorId];
                if (tgtGov && tgtGov.alive && tgtGov.mind) {
                  observeOutcomeV310(world, tgtGov, {
                    actionId: 'finance.currency_attack_victim',
                    success: false,
                    humiliation: true,
                    memoryType: 'humiliation',
                    importance: 68,
                    actorIds: atkHeadId ? [atkHeadId] : [],
                    grudgeDelta: 28,
                    text: `ค่าเงินถูกโจมตีเก็งกำไรระหว่างสงครามโดย ${shortNameTh(atkSt)}`
                  });
                }
              }
            }
          }
        }
      }
    }
  }

  // -------------------------------------------------------------------------
  // V2.1 CORE FEATURE 2: REGIONAL PARLIAMENTS & GUBERNATORIAL ELECTIONS
  // -------------------------------------------------------------------------
  const REGIONAL_POLICY_FOCUSES_V210 = [
    { id: 'INFRASTRUCTURE_BOOM', label: '🏗️ เร่งโครงสร้างพื้นฐานและรถไฟความเร็วสูง (Mega Infrastructure)' },
    { id: 'TECH_FREE_ZONE', label: '💻 เขตเศรษฐกิจพิเศษเทคโนโลยีและดิจิทัล (Tech & Innovation Zone)' },
    { id: 'WELFARE_POPULISM', label: '🏥 สวัสดิการมหานครและลดค่าครองชีพ (Urban Welfare & Populism)' },
    { id: 'REGIONAL_AUTONOMY', label: '🗽 กระจายอำนาจปกครองตนเองและเก็บภาษีท้องถิ่น (Regional Autonomy)' },
    { id: 'GARRISON_SECURITY', label: '🛡️ ป้อมปราการความมั่นคงและส่งกำลังบำรุงแนวหน้า (Defense & Logistics)' }
  ];

  function ensureRegionalParliamentsAndGovernorsV210(world) {
    if (!world || !world.cities) return;
    Object.values(world.cities).forEach((c) => {
      const st = world.states[c.stateId];
      const gov = c.governorId && world.npcs[c.governorId] ? world.npcs[c.governorId] : null;
      const factions = (st && st.factions && st.factions.length > 0) ? st.factions : [{ name: 'พรรคแกนนำรัฐบาล' }, { name: 'พรรคฝ่ายค้านก้าวหน้า' }];
      if (!c.regionalPolitics) {
        const h = hashStr(c.id);
        const totalSeats = c.tier === 1 ? 60 : c.tier === 2 ? 42 : 24;
        const isOppositionCity = !c.isCapital && (h % 4 === 0);
        const rulingParty = isOppositionCity && factions[1] ? factions[1].name : factions[0].name;
        const oppParty = isOppositionCity ? factions[0].name : (factions[1] ? factions[1].name : 'กลุ่มการเมืองท้องถิ่นอิสระ');
        const rulingSeats = Math.round(totalSeats * (0.52 + (h % 22) * 0.01));
        const localSupportPct = clamp(Math.round((c.economy || 80) * 0.45 + (c.safety || 80) * 0.35 + (gov ? (gov.charisma || 65) * 0.2 : 12)), 35, 96);
        const autonomyDemandPct = clamp(c.isCapital ? 18 : 28 + (h % 42) + (c.unrest || 0) * 0.4, 10, 92);
        const focus = REGIONAL_POLICY_FOCUSES_V210[h % REGIONAL_POLICY_FOCUSES_V210.length];

        c.regionalPolitics = {
          governorId: c.governorId,
          governorName: gov ? gov.name : 'ว่าง',
          governorParty: rulingParty,
          oppositionParty: oppParty,
          centralGovAlignment: isOppositionCity ? 'OPPOSITION_STRONGHOLD' : (autonomyDemandPct > 55 ? 'TUG_OF_WAR' : 'ALIGNED'),
          regionalParliament: {
            name: c.isCapital ? `สภามหานคร ${cityNameTh(c)}` : `สภาท้องถิ่นภูมิภาค ${c.regionName || cityNameTh(c)}`,
            totalSeats,
            rulingSeats,
            oppositionSeats: Math.max(2, totalSeats - rulingSeats),
            localSupportPct,
            autonomyDemandPct: Math.round(autonomyDemandPct),
            localPolicyFocus: focus.id,
            localPolicyLabel: focus.label
          },
          lastElectionYear: 2025 - (h % 2),
          nextElectionYear: 2027 + (h % 3),
          termCount: 1,
          nationalSteppingStoneScore: 0,
          isNationalContender: false
        };
      }
      const rp = c.regionalPolitics;
      rp.governorId = c.governorId;
      rp.governorName = gov ? gov.name : 'ว่าง';
      if (rp.nationalSteppingStoneScore === undefined || rp.nationalSteppingStoneScore === 0) {
        const tierBonus = c.tier === 1 ? 26 : c.tier === 2 ? 16 : 6;
        const govSkill = gov ? ((gov.politicalPower || 65) * 0.35 + (gov.charisma || 65) * 0.3 + (gov.competence || 65) * 0.2) : 40;
        rp.nationalSteppingStoneScore = clamp(Math.round(tierBonus + govSkill * 0.55 + (rp.regionalParliament?.localSupportPct || 65) * 0.25), 15, 99);
        rp.isNationalContender = rp.nationalSteppingStoneScore >= 72 && c.tier <= 2;
      }
      if (gov && gov.nationalSteppingStoneScore === undefined) {
        gov.isMetropolitanGovernor = c.tier <= 2;
        gov.nationalSteppingStoneScore = rp.nationalSteppingStoneScore;
      }
    });
  }

  function holdGubernatorialElectionV210(world, cityId, opts = {}) {
    ensureRegionalParliamentsAndGovernorsV210(world);
    const city = world.cities[cityId];
    if (!city) return { ok: false, reason: 'ไม่พบเมืองที่ระบุ' };
    const st = world.states[city.stateId];
    if (!st || st.isExiled || city.isOccupied || city.isFrontline) {
      return { ok: false, reason: 'เมืองหรือรัฐไม่อยู่ในสภาวะจัดการเลือกตั้งท้องถิ่นได้' };
    }
    const rng = new SeededRNG((world.seed || 2026) + world.tick * 419 + hashStr(cityId));
    const rp = city.regionalPolitics;
    const oldGov = city.governorId ? world.npcs[city.governorId] : null;
    const isAuthReg = ['Authoritarian', 'One_Party', 'Military_Junta'].includes(st.regimeCategory);
    const factions = (st.factions && st.factions.length >= 2) ? st.factions : [{ name: 'พรรคร่วมรัฐบาล' }, { name: 'พรรคฝ่ายค้านมหานคร' }];

    const incChance = opts.forceFlip ? 0.0 : opts.forceIncumbent ? 1.0 : clamp(((rp.regionalParliament.localSupportPct || 65) + (st.approval || 70) * 0.3) / 140, 0.25, 0.82);
    const incumbentWins = oldGov && oldGov.alive && !oldGov.retired && !((oldGov.imprisonedUntilTick || 0) > (world.tick || 0)) && rng.chance(incChance);

    let winnerGov = oldGov;
    let outcomeLabel = '';
    if (incumbentWins) {
      rp.termCount = (rp.termCount || 1) + 1;
      rp.regionalParliament.localSupportPct = clamp(rp.regionalParliament.localSupportPct + rng.int(2, 7), 45, 96);
      winnerGov.publicSupport = clamp((winnerGov.publicSupport || 65) + 6, 20, 99);
      winnerGov.politicalPower = clamp((winnerGov.politicalPower || 65) + 5, 20, 99);
      winnerGov.realInfluence = clamp((winnerGov.realInfluence || 65) + 5, 20, 99);
      outcomeLabel = `ผู้ว่าฯ คนเดิม (${winnerGov.name}) ${isAuthReg ? 'ได้รับการต่อวาระ' : 'ชนะเลือกตั้ง'}สมัยที่ ${rp.termCount}`;
    } else {
      const cabinetIds = new Set(Object.values(st.positions || {}).filter(Boolean));
      const cands = Object.values(world.npcs).filter(
        (n) => n && n.alive && !n.retired && !((n.imprisonedUntilTick || 0) > (world.tick || 0)) &&
          n.stateId === st.id && n.id !== city.governorId && !cabinetIds.has(n.id) &&
          n.positionId !== 'HEAD_OF_STATE' && n.positionId !== 'PRIME_MINISTER' && n.positionId !== 'CITY_GOVERNOR'
      );
      winnerGov = cands.sort((a, b) => ((b.charisma || 60) + (b.politicalPower || 60)) - ((a.charisma || 60) + (a.politicalPower || 60)))[0] || oldGov;
      if (oldGov && winnerGov && oldGov.id !== winnerGov.id) {
        oldGov.positionId = 'SENIOR_OFFICIAL';
        if (POSITION_MATRIX.SENIOR_OFFICIAL) oldGov.positionTitle = POSITION_MATRIX.SENIOR_OFFICIAL.title;
        oldGov.assignedNodeId = null;
        oldGov.isMetropolitanGovernor = false;
      }
      if (winnerGov) {
        city.governorId = winnerGov.id;
        winnerGov.positionId = 'CITY_GOVERNOR';
        winnerGov.positionTitle = POSITION_MATRIX.CITY_GOVERNOR.title;
        winnerGov.formalPosition = 'Governor';
        winnerGov.assignedNodeId = city.id;
        winnerGov.homeCityId = city.id;
        winnerGov.publicSupport = clamp((winnerGov.publicSupport || 68) + 8, 35, 99);
        winnerGov.politicalPower = clamp((winnerGov.politicalPower || 66) + 7, 35, 99);
        winnerGov.realInfluence = clamp((winnerGov.realInfluence || 66) + 7, 35, 99);
      }
      const flippedToOpp = !isAuthReg && rp.centralGovAlignment === 'ALIGNED';
      rp.centralGovAlignment = isAuthReg ? 'ALIGNED' : (flippedToOpp ? 'OPPOSITION_STRONGHOLD' : 'ALIGNED');
      rp.governorParty = flippedToOpp && factions[1] ? factions[1].name : factions[0].name;
      rp.oppositionParty = flippedToOpp ? factions[0].name : (factions[1] ? factions[1].name : 'ฝ่ายค้านท้องถิ่น');
      rp.termCount = 1;
      rp.regionalParliament.localSupportPct = rng.int(62, 84);
      rp.regionalParliament.rulingSeats = Math.round(rp.regionalParliament.totalSeats * (rp.regionalParliament.localSupportPct / 100));
      rp.regionalParliament.oppositionSeats = Math.max(2, rp.regionalParliament.totalSeats - rp.regionalParliament.rulingSeats);
      if (flippedToOpp) {
        st.oppositionPressure = clamp(rnd1((st.oppositionPressure || 30) + 5), 5, 98);
      } else {
        st.stability = clamp((st.stability || 75) + 2, 10, 99);
      }
      outcomeLabel = isAuthReg
        ? `แต่งตั้งผู้ว่าฯ ใหม่จากส่วนกลาง (${winnerGov ? winnerGov.name : 'ข้าราชการระดับสูง'})`
        : `เปลี่ยนขั้วการเมืองท้องถิ่น! ${winnerGov ? winnerGov.name : 'ผู้ท้าชิง'} (${rp.governorParty}) ชนะเลือกตั้งก้าวขึ้นเป็นผู้ว่าราชการเมือง`;
    }

    rp.lastElectionYear = world.year;
    rp.nextElectionYear = world.year + 4;
    ensureRegionalParliamentsAndGovernorsV210(world);

    const msg = `🗳️🏙️ [${isAuthReg ? 'แต่งตั้งผู้ว่าฯ' : 'เลือกตั้งผู้ว่าฯ'} และสภาท้องถิ่น] เมือง ${city.name} (${shortNameTh(st)}) จัด${isAuthReg ? 'การแต่งตั้งผู้ว่าราชการ' : 'เลือกตั้งผู้ว่าราชการ'}และ ${rp.regionalParliament.name}: ${outcomeLabel} (ครองเสียงในสภาท้องถิ่น ${rp.regionalParliament.rulingSeats}/${rp.regionalParliament.totalSeats} ที่นั่ง • คะแนนต่อยอดสู่ระดับชาติ ${rp.nationalSteppingStoneScore}/100)`;
    addChronicle(world, 'REGIONAL_ELECTION', msg, st.id, { cityId: city.id, personId: winnerGov ? winnerGov.id : null });
    return { ok: true, city, winnerGov, incumbentWins, regionalPolitics: rp, narrative: msg };
  }

  function launchGovernorNationalBidV210(world, cityId, targetRole = 'HEAD_OF_STATE', opts = {}) {
    ensureRegionalParliamentsAndGovernorsV210(world);
    const city = world.cities[cityId];
    if (!city) return { ok: false, reason: 'ไม่พบเมืองที่ระบุ' };
    const st = world.states[city.stateId];
    const gov = city.governorId ? world.npcs[city.governorId] : null;
    if (!st || !gov) return { ok: false, reason: 'ไม่พบผู้ว่าราชการของเมืองนี้' };
    if (st.isExiled || city.isOccupied || city.isFrontline) {
      return { ok: false, reason: 'เมืองหรือรัฐไม่อยู่ในสภาวะปกติ' };
    }
    if (!gov.alive || gov.retired || (gov.imprisonedUntilTick || 0) > (world.tick || 0) || gov.stateId !== st.id) {
      return { ok: false, reason: 'ผู้ว่าราชการไม่อยู่ในสถานะลงชิงตำแหน่งได้' };
    }

    const validRoles = ['HEAD_OF_STATE', 'PRIME_MINISTER', 'PARTY_LEADER', 'OPPOSITION_LEADER'];
    let roleKey = validRoles.includes(targetRole) ? targetRole : 'HEAD_OF_STATE';
    if (opts && opts.autonomous && roleKey === 'HEAD_OF_STATE' && st.regimeCategory === 'Constitutional_Monarchy') {
      roleKey = 'PRIME_MINISTER';
    }
    const posSpec = POSITION_MATRIX[roleKey] || POSITION_MATRIX.HEAD_OF_STATE;

    const prevHolderId = st.positions[roleKey];
    if (prevHolderId && world.npcs[prevHolderId] && prevHolderId !== gov.id) {
      const prev = world.npcs[prevHolderId];
      prev.positionId = roleKey === 'HEAD_OF_STATE' ? 'PARTY_LEADER' : 'MP_LEGISLATOR';
      prev.positionTitle = POSITION_MATRIX[prev.positionId].title;
    }

    st.positions[roleKey] = gov.id;
    gov.positionId = roleKey;
    gov.positionTitle = posSpec.title;
    gov.formalPosition = roleKey === 'HEAD_OF_STATE' ? 'President' : roleKey === 'PRIME_MINISTER' ? 'Prime Minister' : 'Party Leader';
    gov.formalAuthority = posSpec.authority || 95;
    gov.authority = Math.max(gov.authority || 80, posSpec.authority || 94);
    gov.stage = 7;
    gov.tier = 4;
    gov.politicalPower = clamp((gov.politicalPower || 75) + 14, 40, 99);
    gov.publicSupport = clamp((gov.publicSupport || 72) + 10, 40, 99);
    gov.realInfluence = clamp((gov.realInfluence || 75) + 12, 45, 99);
    gov.assignedNodeId = capCityIdOf(world, st.id) || city.id;
    recordNPCMemory20(gov, world.year, 'promotion', `ต่อยอดฐานเสียงจากผู้ว่าฯ ${cityNameTh(city)} ก้าวขึ้นดำรงตำแหน่ง ${posSpec.title} ระดับชาติ`, 95, `state:${st.id}`);

    const newCityGov = selectBestCandidateForRole(world, st.id, 'CITY_GOVERNOR', city.id);
    if (newCityGov && newCityGov.id !== gov.id) {
      city.governorId = newCityGov.id;
      newCityGov.positionId = 'CITY_GOVERNOR';
      newCityGov.positionTitle = POSITION_MATRIX.CITY_GOVERNOR.title;
      newCityGov.formalPosition = 'Governor';
      newCityGov.assignedNodeId = city.id;
      newCityGov.homeCityId = city.id;
    }

    ensureRegionalParliamentsAndGovernorsV210(world);
    analyzeStatePowerNetwork(world, st.id);

    if (roleKey === 'HEAD_OF_STATE' || roleKey === 'PRIME_MINISTER') {
      st.approval = clamp((st.approval || 70) + 5, 20, 99);
      evaluateStateAllianceMembershipV210(world, st.id, `เปลี่ยนผู้นำประเทศคนใหม่ (${gov.name} ก้าวขึ้นจากผู้ว่าฯ ${cityNameTh(city)})`);
    }

    const msg = `🚀🏛️ [ผู้ว่าฯ มหานครก้าวสู่ผู้นำระดับชาติ!] ${gov.name} ใช้ผลงานและฐานเสียงจาก ${city.regionalPolitics?.regionalParliament?.name || city.name} ก้าวขึ้นดำรงตำแหน่ง "${posSpec.title}" ของ ${st.name} สำเร็จ!`;
    addChronicle(world, 'REGIONAL_ELECTION', msg, st.id, { cityId: city.id, personId: gov.id });
    recordStoryHighlight(world, 'GOVERNOR_TO_NATIONAL_LEADER', msg, st.id, { personId: gov.id, cityId: city.id });
    return { ok: true, promotedLeader: gov, newCityGovernor: newCityGov, roleKey, narrative: msg };
  }

  function setRegionalAutonomyPolicyV210(world, cityId, policyFocusId, opts = {}) {
    ensureRegionalParliamentsAndGovernorsV210(world);
    const city = world.cities[cityId];
    if (!city || !city.regionalPolitics) return { ok: false, reason: 'ไม่พบเมือง' };
    const st = world.states[city.stateId];
    if (!st || st.isExiled || city.isOccupied || city.isFrontline) {
      return { ok: false, reason: 'เมืองหรือรัฐไม่อยู่ในสภาวะปรับนโยบายท้องถิ่นได้' };
    }
    const rp = city.regionalPolitics;
    if (!opts.force && rp._lastPolicyShiftTick !== undefined && ((world.tick || 0) - rp._lastPolicyShiftTick) < 180) {
      return { ok: false, reason: 'สภาท้องถิ่นเพิ่งปรับนโยบายไปเมื่อไม่นานนี้' };
    }
    const focus = REGIONAL_POLICY_FOCUSES_V210.find((f) => f.id === policyFocusId) || REGIONAL_POLICY_FOCUSES_V210[0];
    rp._lastPolicyShiftTick = world.tick || 0;
    rp.regionalParliament.localPolicyFocus = focus.id;
    rp.regionalParliament.localPolicyLabel = focus.label;
    if (focus.id === 'INFRASTRUCTURE_BOOM') city.infrastructure = clamp((city.infrastructure || 80) + 3, 20, 99);
    else if (focus.id === 'TECH_FREE_ZONE') city.economy = clamp((city.economy || 80) + 3, 20, 99);
    else if (focus.id === 'WELFARE_POPULISM') {
      city.unrest = Math.max(0, (city.unrest || 10) - 8);
      rp.regionalParliament.localSupportPct = clamp(rp.regionalParliament.localSupportPct + 5, 25, 98);
    } else if (focus.id === 'REGIONAL_AUTONOMY') {
      rp.regionalParliament.autonomyDemandPct = clamp(rp.regionalParliament.autonomyDemandPct + 10, 15, 95);
      const hasMob = (world.undergroundV250?.movements || []).some((m) => m.stateId === city.stateId && Array.isArray(m.cityIds) && m.cityIds.includes(city.id) && (m.phase === 'MOBILIZED' || m.phase === 'ARMED'));
      if (!hasMob) rp.centralGovAlignment = 'TUG_OF_WAR';
    } else if (focus.id === 'GARRISON_SECURITY') {
      city.safety = clamp((city.safety || 80) + 4, 20, 99);
      st.treasuryB = rnd1(Math.max(0, finiteNum(st.treasuryB, 0) - 0.5));
    }
    ensureRegionalParliamentsAndGovernorsV210(world);
    const msg = `🏛️🏙️ [มติสภาท้องถิ่น] ${rp.regionalParliament.name} อนุมัตินโยบาย "${focus.label}" ขับเคลื่อนโดยผู้ว่าฯ ${rp.governorName}`;
    addChronicle(world, 'REGIONAL_ELECTION', msg, city.stateId, { cityId: city.id });
    return { ok: true, city, narrative: msg };
  }

  function runRegionalPoliticsAndGubernatorialCycleV210(world, rng) {
    ensureRegionalParliamentsAndGovernorsV210(world);
    const r = rng || new SeededRNG((world.seed || 2026) + world.tick * 7129);
    const liveStates = Object.values(world.states).filter((s) => s && !s.isExiled);
    if (liveStates.length === 0) return;
    const pickedSt = r.pick(liveStates);
    const stTier12 = Object.values(world.cities).filter((c) => c.stateId === pickedSt.id && c.tier <= 2 && !c.isOccupied && !c.isFrontline);
    if (stTier12.length === 0) return;
    const sampleCity = r.pick(stTier12);
    const gov = sampleCity.governorId ? world.npcs[sampleCity.governorId] : null;
    const govVacant = !gov || !gov.alive || gov.retired;
    if (sampleCity && (world.year >= (sampleCity.regionalPolitics?.nextElectionYear || 2027) || govVacant)) {
      holdGubernatorialElectionV210(world, sampleCity.id);
      const st = world.states[sampleCity.stateId];
      if (sampleCity.regionalPolitics.nationalSteppingStoneScore >= 82 && st && (st.approval < 62 || r.chance(0.22))) {
        launchGovernorNationalBidV210(world, sampleCity.id, st.approval < 55 ? 'HEAD_OF_STATE' : 'PARTY_LEADER', { autonomous: true });
      }
    }
  }

  function capCityIdOf(world, stateId) {
    const c = Object.values(world.cities).find((x) => x.stateId === stateId && x.isCapital);
    return c ? c.id : null;
  }

  // -------------------------------------------------------------------------
  // V2.1 CORE FEATURE 3 & ITEM 4a: MULTINATIONAL COALITION THEATER COMMAND & WAR WINDOW
  // -------------------------------------------------------------------------
  const THEATER_DOCTRINES_V210 = [
    { id: 'UNIFIED_COMBINED_ARMS', label: '⚡ รุกผสมผสานกองกำลังร่วมพหุชาติ (Unified Combined Arms Offensive)', atkMult: 1.14, defMult: 1.04 },
    { id: 'ELASTIC_DEFENSE_IN_DEPTH', label: '🛡️ ตั้งรับเชิงลึกและยับยั้งหลายชั้น (Elastic Defense-in-Depth)', atkMult: 0.98, defMult: 1.18 },
    { id: 'JOINT_AIR_SEA_STRIKE', label: '✈️⚓ ครองอากาศและโจมตีทางทะเลร่วม (Joint Air-Sea Battle)', atkMult: 1.12, defMult: 1.08 },
    { id: 'ASYMMETRIC_COALITION_ATTRITION', label: '🎯 สงครามพร่ากำลังและโดรนพันธมิตร (Asymmetric Coalition Attrition)', atkMult: 1.05, defMult: 1.15 },
    { id: 'LOGISTICS_STRANGLEHOLD', label: '🚚 ปิดล้อมสายส่งกำลังบำรุงและจุดยุทธศาสตร์ (Logistics & Chokepoint Stranglehold)', atkMult: 1.10, defMult: 1.10 }
  ];

  function getAlliedCoalitionPartnersForWarV210(world, primaryStateId, enemyStateId) {
    const partners = new Set([primaryStateId]);
    (world.alliances || []).forEach((al) => {
      if (!Array.isArray(al.members) || !al.members.includes(primaryStateId)) return;
      if (al.category === 'RESISTANCE_COALITION' || al.type === 'Anti-Hegemonic Resistance Coalition') {
        if (al.targetHegemonId && al.targetHegemonId !== enemyStateId) return;
        al.members.forEach((mId) => {
          if (world.states[mId] && !world.states[mId].isExiled && mId !== enemyStateId) partners.add(mId);
        });
      } else if (al.category === 'MILITARY_DEFENSE' || /Defense|Military|Collective/i.test(al.type || '')) {
        al.members.forEach((mId) => {
          if (world.states[mId] && !world.states[mId].isExiled && mId !== enemyStateId) {
            const rel = relOf(world, mId, primaryStateId);
            if ((rel?.score || 60) >= 65) partners.add(mId);
          }
        });
      }
    });
    Object.keys(world.states).forEach((sid) => {
      if (sid === primaryStateId || sid === enemyStateId) return;
      const st = world.states[sid];
      if (!st || st.isExiled) return;
      if (st.relations?.[primaryStateId]?.status === 'Alliance' && (st.relations?.[enemyStateId]?.score || 50) < 48) {
        partners.add(sid);
      }
    });
    return Array.from(partners);
  }

  function createOrUpdateCoalitionTheaterCommandV210(world, war) {
    if (!world || !war) return null;
    if (!world.theaterCommands) world.theaterCommands = {};
    ensureWarMultiFrontsV200(world, war);

    const sides = [
      { key: 'attacker', primaryId: war.attackerId, enemyId: war.defenderId, prop: 'attackerCoalitionCommand', defaultDoc: 'UNIFIED_COMBINED_ARMS' },
      { key: 'defender', primaryId: war.defenderId, enemyId: war.attackerId, prop: 'defenderCoalitionCommand', defaultDoc: 'ELASTIC_DEFENSE_IN_DEPTH' }
    ];

    sides.forEach((s) => {
      const cmdId = `THEATER_${war.id || (war.attackerId + '_' + war.defenderId)}_${s.key.toUpperCase()}`;
      const existing = war[s.prop] || world.theaterCommands[cmdId] || {};
      const partners = getAlliedCoalitionPartnersForWarV210(world, s.primaryId, s.enemyId);
      if (Array.isArray(existing.participatingStates)) {
        existing.participatingStates.forEach((p) => { if (world.states[p] && p !== s.enemyId) { if (!partners.includes(p)) partners.push(p); } });
      }

      const memberContributions = existing.memberContributions || {};
      let totalTroops = 0;
      let totalPower = 0;
      let totalFinancialB = 0;
      const candidateGenerals = [];

      partners.forEach((stId) => {
        const st = world.states[stId];
        if (!st) return;
        const pot = calculateStateCombatPotential(world, stId);
        const isPrimary = stId === s.primaryId;
        const share = isPrimary ? 1.0 : 0.28;
        const prev = memberContributions[stId] || {};
        const troopsCommitted = prev.troopsCommitted || Math.round((pot.troops || 35000) * share);
        const powerCommitted = Math.round((pot.totalPower || 2000) * share) + (prev.extraPower || 0);
        const financialAidB = prev.financialAidB !== undefined ? prev.financialAidB : (isPrimary ? rnd1(st.treasuryB * 0.12) : rnd1(Math.min(25, st.treasuryB * 0.05)));
        const unitsAssigned = Object.values(world.militaryUnits || {}).filter((u) => u.stateId === stId).slice(0, isPrimary ? 4 : 1).map((u) => u.id);

        memberContributions[stId] = {
          stateId: stId,
          stateName: shortNameTh(st),
          flag: st.flag || '🏳️',
          role: isPrimary ? 'ประเทศแกนนำหลัก (Primary Belligerent)' : 'พันธมิตรร่วมรบ/ส่งกำลังผสม (Coalition Partner)',
          troopsCommitted,
          powerCommitted,
          unitsAssigned,
          aircraftCommitted: Math.round((pot.airPower || 500) * share * 0.08),
          navalVesselsCommitted: Math.round((pot.navalPower || 300) * share * 0.04),
          financialAidB,
          supplyTons: prev.supplyTons || (isPrimary ? 4500 : 1400)
        };
        totalTroops += troopsCommitted;
        totalPower += powerCommitted;
        totalFinancialB += financialAidB;

        const supCmdId = st.positions?.SUPREME_COMMANDER || st.positions?.ARMY_CHIEF;
        if (supCmdId && world.npcs[supCmdId]) candidateGenerals.push(world.npcs[supCmdId]);
      });

      candidateGenerals.sort((a, b) => ((b.militaryAbility || 70) + (b.realInfluence || 70)) - ((a.militaryAbility || 70) + (a.realInfluence || 70)));
      const supremeCmd = (existing.supremeCommanderId && world.npcs[existing.supremeCommanderId])
        ? world.npcs[existing.supremeCommanderId]
        : (candidateGenerals[0] || null);
      const deputyCmd = (existing.deputyCommanderId && world.npcs[existing.deputyCommanderId])
        ? world.npcs[existing.deputyCommanderId]
        : (candidateGenerals.find((g) => g.stateId !== (supremeCmd ? supremeCmd.stateId : '')) || candidateGenerals[1] || supremeCmd);

      const docSpec = THEATER_DOCTRINES_V210.find((d) => d.id === (existing.theaterDoctrine || s.defaultDoc)) || THEATER_DOCTRINES_V210[0];
      const interoperability = clamp(Math.round(74 + (partners.length > 1 ? 8 : 0) + (supremeCmd ? (supremeCmd.militaryAbility || 70) * 0.15 : 5)), 50, 98);
      const commandCohesion = clamp(Math.round(78 + (supremeCmd ? (supremeCmd.charisma || 70) * 0.12 : 4)), 45, 98);

      const cmdObj = {
        id: cmdId,
        warId: war.id,
        side: s.key,
        name: s.key === 'attacker'
          ? `กองบัญชาการกองกำลังผสมฝ่ายรุก (${shortNameTh(world.states[s.primaryId])}${partners.length > 1 ? ` + ${partners.length - 1} พันธมิตร` : ''})`
          : `กองบัญชาการกองกำลังผสมป้องกันร่วม (${shortNameTh(world.states[s.primaryId])}${partners.length > 1 ? ` + ${partners.length - 1} พันธมิตร` : ''})`,
        leadStateId: s.primaryId,
        supremeCommanderId: supremeCmd ? supremeCmd.id : null,
        supremeCommanderName: supremeCmd ? `${supremeCmd.name} (${supremeCmd.stateId})` : 'ยังไม่แต่งตั้ง',
        deputyCommanderId: deputyCmd ? deputyCmd.id : null,
        deputyCommanderName: deputyCmd ? `${deputyCmd.name} (${deputyCmd.stateId})` : '-',
        participatingStates: partners,
        memberContributions,
        totalCoalitionTroops: totalTroops,
        totalCoalitionPower: totalPower,
        totalFinancialPoolB: rnd1(totalFinancialB),
        interoperability,
        commandCohesion,
        theaterDoctrine: docSpec.id,
        theaterDoctrineLabel: docSpec.label,
        combatMultiplier: +(s.key === 'attacker' ? docSpec.atkMult : docSpec.defMult).toFixed(2)
      };

      war[s.prop] = cmdObj;
      world.theaterCommands[cmdId] = cmdObj;
    });

    const atkCmd = war.attackerCoalitionCommand;
    const defCmd = war.defenderCoalitionCommand;
    (war.fronts || []).forEach((fr) => {
      fr.coalitionAttackerStates = atkCmd ? atkCmd.participatingStates : [war.attackerId];
      fr.coalitionDefenderStates = defCmd ? defCmd.participatingStates : [war.defenderId];
      fr.supremeAttackerCommanderId = atkCmd ? atkCmd.supremeCommanderId : null;
      fr.supremeDefenderCommanderId = defCmd ? defCmd.supremeCommanderId : null;
      if (atkCmd && atkCmd.participatingStates.length > 1) {
        if (fr.baseAttackerPower === undefined) fr.baseAttackerPower = fr.attackerPower || 1200;
        const allyBonusA = Math.round((atkCmd.totalCoalitionPower - (war.attackerPotential?.totalPower || 2000)) * 0.25);
        fr.attackerPower = Math.max(250, Math.round((fr.baseAttackerPower + Math.max(0, allyBonusA)) * (atkCmd.combatMultiplier || 1)));
      }
      if (defCmd && defCmd.participatingStates.length > 1) {
        if (fr.baseDefenderPower === undefined) fr.baseDefenderPower = fr.defenderPower || 1200;
        const allyBonusD = Math.round((defCmd.totalCoalitionPower - (war.defenderPotential?.totalPower || 2000)) * 0.25);
        fr.defenderPower = Math.max(250, Math.round((fr.baseDefenderPower + Math.max(0, allyBonusD)) * (defCmd.combatMultiplier || 1)));
      }
    });

    return { attackerCommand: war.attackerCoalitionCommand, defenderCommand: war.defenderCoalitionCommand };
  }

  function ensureCoalitionTheaterCommandsV210(world) {
    if (!world) return;
    if (!world.theaterCommands) world.theaterCommands = {};
    (world.wars || []).forEach((w) => {
      if (!isActiveWar(w)) return;
      if (!w.id) w.id = `WAR_${w.attackerId}_${w.defenderId}_${w.startTick || 0}`;
      createOrUpdateCoalitionTheaterCommandV210(world, w);
    });
  }

  function appointSupremeTheaterCommanderV210(world, warId, side = 'defender', npcId = null) {
    ensureCoalitionTheaterCommandsV210(world);
    const war = (world.wars || []).find((w) => w.id === warId || `${w.attackerId}_${w.defenderId}` === warId) || (world.wars || [])[0];
    if (!war) return { ok: false, reason: 'ไม่พบสงครามที่ระบุ' };
    const npc = npcId ? world.npcs[npcId] : null;
    if (!npc) return { ok: false, reason: 'ไม่พบนายพลที่ระบุ' };
    const prop = side === 'attacker' ? 'attackerCoalitionCommand' : 'defenderCoalitionCommand';
    if (!war[prop]) createOrUpdateCoalitionTheaterCommandV210(world, war);
    const cmd = war[prop];
    cmd.supremeCommanderId = npc.id;
    cmd.supremeCommanderName = `${npc.name} (${npc.stateId})`;
    npc.realInfluence = clamp((npc.realInfluence || 75) + 6, 20, 99);
    npc.militaryInfluence = clamp((npc.militaryInfluence || 75) + 6, 20, 99);
    const msg = `🎖️🌍 [แต่งตั้งผู้บัญชาการสูงสุดกองกำลังผสมพหุชาติ] แต่งตั้ง ${npc.name} (${npc.stateId}) เป็นผู้บัญชาการสูงสุดของ "${cmd.name}" ในสงคราม ${war.name}`;
    addChronicle(world, 'THEATER_COMMAND', msg, npc.stateId, { warId: war.id, personId: npc.id });
    return { ok: true, command: cmd, narrative: msg };
  }

  function setCoalitionTheaterDoctrineV210(world, warId, side = 'defender', doctrineId = 'ELASTIC_DEFENSE_IN_DEPTH') {
    ensureCoalitionTheaterCommandsV210(world);
    const war = (world.wars || []).find((w) => w.id === warId) || (world.wars || [])[0];
    if (!war) return { ok: false, reason: 'ไม่พบสงครามที่ระบุ' };
    const doc = THEATER_DOCTRINES_V210.find((d) => d.id === doctrineId) || THEATER_DOCTRINES_V210[0];
    const prop = side === 'attacker' ? 'attackerCoalitionCommand' : 'defenderCoalitionCommand';
    if (!war[prop]) createOrUpdateCoalitionTheaterCommandV210(world, war);
    const cmd = war[prop];
    cmd.theaterDoctrine = doc.id;
    cmd.theaterDoctrineLabel = doc.label;
    cmd.combatMultiplier = +(side === 'attacker' ? doc.atkMult : doc.defMult).toFixed(2);
    const msg = `🧭⚔️ [ปรับหลักนิยมยุทธบริเวณพหุชาติ] ${cmd.name} เปลี่ยนแผนยุทธศาสตร์สมรภูมิเป็น "${doc.label}" (ตัวคูณการรบ ×${cmd.combatMultiplier})`;
    addChronicle(world, 'THEATER_COMMAND', msg, cmd.leadStateId, { warId: war.id });
    return { ok: true, command: cmd, narrative: msg };
  }

  function dispatchCoalitionExpeditionaryForceV210(world, allyStateId, recipientBelligerentId, warId = null, packageType = 'troops_brigade') {
    const ally = world.states[allyStateId];
    const rec = world.states[recipientBelligerentId];
    if (!ally || !rec || allyStateId === recipientBelligerentId) return { ok: false, reason: 'กรุณาเลือกประเทศผู้ส่งและประเทศผู้รับที่ต่างกัน' };
    const war = warId
      ? (world.wars || []).find((w) => w.id === warId)
      : (world.wars || []).find((w) => w.attackerId === recipientBelligerentId || w.defenderId === recipientBelligerentId);

    const allyCamp = Object.values(world.camps).find((c) => c.stateId === allyStateId);
    const recCamp = Object.values(world.camps).find((c) => c.stateId === recipientBelligerentId);
    let msg = '';
    let troopsAdded = 0;
    let moneyAddedB = 0;

    if (packageType === 'troops_brigade') {
      const availTroops = allyCamp ? Math.max(0, finiteNum(allyCamp.troops, 0) - 1000) : 0;
      troopsAdded = Math.min(6500, availTroops);
      const ammoSent = allyCamp ? Math.min(900, Math.max(0, finiteNum(allyCamp.supplies?.ammo, 0))) : 0;
      const fuelSent = allyCamp ? Math.min(900, Math.max(0, finiteNum(allyCamp.supplies?.fuel, 0))) : 0;
      const tankModel = ally.primaryTank || 'Leopard2A7';
      const availTanks = allyCamp?.equipment?.tanks ? Math.max(0, finiteNum(allyCamp.equipment.tanks[tankModel], 0)) : 0;
      const tanksSent = Math.min(28, availTanks);
      if (allyCamp) {
        allyCamp.troops = Math.max(0, finiteNum(allyCamp.troops, 0) - troopsAdded);
        if (allyCamp.supplies) {
          allyCamp.supplies.ammo = Math.max(0, finiteNum(allyCamp.supplies.ammo, 0) - ammoSent);
          allyCamp.supplies.fuel = Math.max(0, finiteNum(allyCamp.supplies.fuel, 0) - fuelSent);
        }
        if (tanksSent > 0) allyCamp.equipment.tanks[tankModel] -= tanksSent;
      }
      if (recCamp) {
        recCamp.troops = finiteNum(recCamp.troops, 0) + troopsAdded;
        recCamp.supplies.ammo = finiteNum(recCamp.supplies.ammo, 0) + ammoSent;
        recCamp.supplies.fuel = finiteNum(recCamp.supplies.fuel, 0) + fuelSent;
        if (tanksSent > 0) recCamp.equipment.tanks[tankModel] = (recCamp.equipment.tanks[tankModel] || 0) + tanksSent;
      }
      msg = `🪖🤝 [ส่งกองกำลังผสมพหุชาติ Expeditionary Force] ${shortNameTh(ally)} ส่งกองพลน้อยอาสาสมัคร ${troopsAdded.toLocaleString()} นาย พร้อมรถถัง ${tanksSent} คันและเสบียง เข้าสมทบสมรภูมิของ ${shortNameTh(rec)}!`;
    } else if (packageType === 'financial_war_chest') {
      const desired = Math.min(20, Math.max(5, Math.round(ally.treasuryB * 0.08)));
      moneyAddedB = Math.min(Math.max(0, rnd1(ally.treasuryB - 10)), desired);
      ally.treasuryB = rnd1(ally.treasuryB - moneyAddedB);
      rec.treasuryB = rnd1(rec.treasuryB + moneyAddedB);
      msg = `💸🛡️ [ส่งเงินอุดหนุนสงครามพันธมิตร] ${shortNameTh(ally)} โอนงบประมาณฉุกเฉิน $${moneyAddedB}B เข้าคลังสงครามของ ${shortNameTh(rec)} (คลังของ ${rec.shortName} เพิ่มเป็น $${rec.treasuryB}B)`;
    } else {
      const availTroops = allyCamp ? Math.max(0, finiteNum(allyCamp.troops, 0) - 1000) : 0;
      troopsAdded = Math.min(3500, availTroops);
      moneyAddedB = Math.min(Math.max(0, rnd1(ally.treasuryB - 10)), 10);
      const samModel = ally.primarySAM || 'Patriot_PAC3';
      const availSam = allyCamp?.equipment?.airDefense ? Math.max(0, finiteNum(allyCamp.equipment.airDefense[samModel], 0)) : 0;
      const samSent = Math.min(12, availSam);
      ally.treasuryB = rnd1(ally.treasuryB - moneyAddedB);
      rec.treasuryB = rnd1(rec.treasuryB + moneyAddedB);
      if (allyCamp) {
        allyCamp.troops = Math.max(0, finiteNum(allyCamp.troops, 0) - troopsAdded);
        if (samSent > 0) allyCamp.equipment.airDefense[samModel] -= samSent;
      }
      if (recCamp) {
        recCamp.troops = finiteNum(recCamp.troops, 0) + troopsAdded;
        if (samSent > 0) recCamp.equipment.airDefense[samModel] = (recCamp.equipment.airDefense[samModel] || 0) + samSent;
      }
      msg = `📦✈️ [ส่งอาวุธป้องกันภัยทางอากาศและกำลังพลสมทบ] ${shortNameTh(ally)} ส่งระบบ SAM ${samSent} แท่นยิง กำลังพล ${troopsAdded.toLocaleString()} นาย และงบ $${moneyAddedB}B ช่วยเหลือ ${shortNameTh(rec)}!`;
    }

    if (war) {
      createOrUpdateCoalitionTheaterCommandV210(world, war);
      const sideKey = war.attackerId === recipientBelligerentId ? 'attackerCoalitionCommand' : 'defenderCoalitionCommand';
      const cmd = war[sideKey];
      if (cmd) {
        if (!cmd.participatingStates.includes(allyStateId)) cmd.participatingStates.push(allyStateId);
        const mc = cmd.memberContributions[allyStateId] || {
          stateId: allyStateId,
          stateName: shortNameTh(ally),
          flag: ally.flag || '🏳️',
          role: 'พันธมิตรส่งกำลังผสม (Expeditionary Ally)',
          troopsCommitted: 0,
          powerCommitted: 0,
          unitsAssigned: [],
          aircraftCommitted: 12,
          navalVesselsCommitted: 2,
          financialAidB: 0,
          supplyTons: 1000
        };
        mc.troopsCommitted += troopsAdded;
        mc.financialAidB = rnd1((mc.financialAidB || 0) + moneyAddedB);
        mc.extraPower = (mc.extraPower || 0) + Math.round(troopsAdded * 0.25 + moneyAddedB * 40);
        cmd.memberContributions[allyStateId] = mc;
        createOrUpdateCoalitionTheaterCommandV210(world, war);
      }
    }

    const rel = relOf(world, allyStateId, recipientBelligerentId);
    const rev = relOf(world, recipientBelligerentId, allyStateId);
    if (rel) { rel.score = clamp(rel.score + 8, 0, 100); rev.score = rel.score; syncDiplomaticTierV200(rel); syncDiplomaticTierV200(rev); }

    addChronicle(world, 'THEATER_COMMAND', msg, allyStateId, { warId: war ? war.id : null });
    return { ok: true, troopsAdded, moneyAddedB, narrative: msg };
  }

  // -------------------------------------------------------------------------
  // ITEMS 2, 4b, 5, 6: ALLIANCE WINDOW CATEGORIES, ANTI-HEGEMONIC RESISTANCE
  // COALITIONS (พันธมิตรต่อต้านเฉพาะเป้าหมาย) & LIVING FUNCTIONAL ALLIANCES
  // -------------------------------------------------------------------------
  const ALLIANCE_CATEGORIES_V210 = {
    SUPRANATIONAL_UNION: {
      id: 'SUPRANATIONAL_UNION',
      label: '🇪🇺 สหภาพการเมืองและเศรษฐกิจเหนือรัฐ (Supranational Union - EU)',
      badgeCls: 'bg-sky-500/20 text-sky-300 border-sky-500/40',
      desc: 'สหภาพยุโรปที่ใช้ตลาดร่วม งบประมาณโครงสร้างพื้นฐานร่วม และกลไกป้องกันร่วม โดยรัฐสมาชิกสามารถลงมติถอนตัวหรือเข้าร่วมได้ตามนโยบายรัฐบาลและประชามติ'
    },
    RESISTANCE_COALITION: {
      id: 'RESISTANCE_COALITION',
      label: '🚩 พันธมิตรต่อต้านมหาอำนาจเฉพาะกิจ (Anti-Hegemonic Resistance Coalition)',
      badgeCls: 'bg-rose-500/20 text-rose-300 border-rose-500/40',
      desc: 'กลุ่มประเทศขนาดเล็ก-กลางที่คำนวณแล้วว่ามหาอำนาจเป้าหมายกำลังขยายอำนาจคุกคาม จึงรวมตัวกันเพื่อต้านทานมหาอำนาจเป้าหมายนั้นโดยเฉพาะ (ไม่ผูกมัดสงครามอื่น)'
    },
    MILITARY_DEFENSE: {
      id: 'MILITARY_DEFENSE',
      label: '🛡️ พันธมิตรทางทหารและป้องกันร่วม (Mutual Defense Bloc)',
      badgeCls: 'bg-indigo-500/20 text-indigo-300 border-indigo-500/40',
      desc: 'สนธิสัญญาป้องกันร่วมทางทหาร ส่งกำลังพล อาวุธ และตั้งกองบัญชาการกองกำลังผสมเมื่อสมาชิกถูกรุกราน'
    },
    ECONOMIC_TRADE: {
      id: 'ECONOMIC_TRADE',
      label: '💹 กลุ่มความร่วมมือทางเศรษฐกิจและการค้า (Economic & Trade Bloc)',
      badgeCls: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
      desc: 'เขตการค้าเสรี กองทุนการเงินสำรอง วงเงินแลกเปลี่ยนค่าเงิน (Currency Swap) และการลงทุนข้ามชาติ'
    },
    STRATEGIC_TECH: {
      id: 'STRATEGIC_TECH',
      label: '🛰️ พันธมิตรยุทธศาสตร์และเทคโนโลยี (Strategic & Tech Partnership)',
      badgeCls: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
      desc: 'ความร่วมมือด้านการวิจัยอาวุธขั้นสูง เซมิคอนดักเตอร์ ข่าวกรองดาวเทียม และการซ้อมรบร่วม'
    }
  };

  function calculateStateThreatPerceptionsV210(world) {
    if (!world || !world.states) return;
    const states = Object.values(world.states);
    const potentials = {};
    states.forEach((s) => {
      potentials[s.id] = calculateStateCombatPotential(world, s.id).totalPower || 1000;
    });

    states.forEach((st) => {
      st.threatPerception = {};
      const myPow = Math.max(400, potentials[st.id] || 1000);
      states.forEach((other) => {
        if (other.id === st.id || other.isExiled) return;
        const otherPow = potentials[other.id] || 1000;
        const powerRatio = otherPow / myPow;
        const rel = st.relations?.[other.id] || { score: 55, borderTension: 15 };
        const isAllied = rel.status === 'Alliance';
        const warheads = other.nuclear?.warheads || 0;
        const nuclearThreatBonus = isAllied ? 0 : clamp(Math.round(Math.log2(warheads + 1) * 4), 0, 35);
        const treasuryRatio = (other.treasuryB || 0) / Math.max(100, other.gdpB || 100);
        const treasurySurgeBonus = (isAllied || (other.treasuryB || 0) < 400) ? 0 : clamp(Math.round((treasuryRatio - 0.30) * 25), 0, 20);
        if (powerRatio < 1.15 && nuclearThreatBonus < 12 && treasurySurgeBonus < 8 && !(st.rivalries || []).includes(other.id) && (rel.score || 60) >= 50) {
          st.threatPerception[other.id] = 10;
          return;
        }
        const dist = (st.mapCenter && other.mapCenter) ? Math.hypot(st.mapCenter.x - other.mapCenter.x, st.mapCenter.y - other.mapCenter.y) : 300;
        const proximityFactor = dist < 95 ? 28 : dist < 185 ? 16 : dist < 280 ? 8 : 2;
        const policyBonus = other.policy === 'Expansionist' ? 24 : other.policy === 'Militarist' ? 18 : other.policy === 'Naval Expansion' ? 12 : 0;
        const expansionBonus = Math.min(30, ((other.occupiedCities || []).length * 10) + (getWarsOf(world, other.id).length * 12));
        const hostilityBonus = Math.max(0, 65 - (rel.score || 55)) * 0.65 + (rel.borderTension || 15) * 0.35;
        const sizeFactor = clamp(Math.round(Math.log2(Math.max(1, powerRatio)) * 14), 0, 32);

        const rawThreat = Math.round(proximityFactor + policyBonus + expansionBonus + hostilityBonus + sizeFactor + nuclearThreatBonus + treasurySurgeBonus);
        st.threatPerception[other.id] = clamp(rawThreat, 5, 99);
      });
    });
  }

  function ensureLivingAlliancesAndResistanceV210(world) {
    if (!world) return;
    if (!Array.isArray(world.alliances)) world.alliances = [];
    if (!Array.isArray(world.allianceActionLog)) world.allianceActionLog = [];

    calculateStateThreatPerceptionsV210(world);

    const euMembers = ['DE', 'FR', 'IT', 'ES', 'PL', 'NL', 'SE', 'FI', 'DK', 'AT', 'CZ', 'RO', 'GR', 'PT', 'IE'].filter((id) => world.states[id]);
    const natoMembers = ['US', 'GB', 'FR', 'DE', 'IT', 'PL', 'ES', 'CA', 'TR', 'NL', 'SE', 'NO', 'FI', 'DK', 'CZ', 'RO', 'GR', 'PT'].filter((id) => world.states[id]);
    const aseanMembers = ['TH', 'VN', 'ID', 'PH', 'MY', 'SG', 'MM', 'LA'].filter((id) => world.states[id]);
    const bricsMembers = ['CN', 'RU', 'IN', 'BR', 'ZA', 'EG', 'AE', 'IR', 'ET', 'KZ'].filter((id) => world.states[id]);
    const auMembers = ['ZA', 'NG', 'ET', 'EG', 'DZ', 'CD', 'KE', 'SN'].filter((id) => world.states[id]);
    const americasMembers = ['US', 'CA', 'MX', 'BR', 'AR', 'CO', 'PE'].filter((id) => world.states[id]);

    world.alliances = world.alliances.filter((a) => a.id !== 'ALLIANCE_NATO_2026' && a.id !== 'ALLIANCE_SCO_2026');

    const canonicalAlliances = [
      {
        id: 'ALLIANCE_EU_SINGLE_MARKET',
        shortCode: 'EU',
        name: 'สหภาพยุโรป (European Union — EU & Eurozone)',
        category: 'SUPRANATIONAL_UNION',
        type: 'Supranational Political & Economic Union',
        leaderId: 'DE',
        coLeaderId: 'FR',
        targetHegemonId: null,
        members: euMembers,
        foundedYear: 1993,
        cohesion: 86,
        allianceFundB: 245,
        expeditionaryPoolTroops: 65000,
        sharedGoals: 'ตลาดเดี่ยวเสรี สกุลเงินยูโรร่วม (ECB) กองทุนพัฒนาโครงสร้างพื้นฐานยุโรป และกลไกป้องกันร่วม PESCO (รัฐสมาชิกสามารถลงมติแยกตัวออกได้หากนโยบายรัฐบาลหรือประชามติประชาชนเปลี่ยน)',
        exitConditions: 'ประชามติแยกตัว (เช่น Dexit/Frexit/Polexit/Italexit) หรือเปลี่ยนรัฐบาลเป็นสายชาตินิยมต่อต้านสหภาพ'
      },
      {
        id: 'ALLIANCE_NATO',
        shortCode: 'NATO',
        name: 'องค์การสนธิสัญญาแอตแลนติกเหนือ (NATO Collective Defense)',
        category: 'MILITARY_DEFENSE',
        type: 'Mutual Defense Treaty',
        leaderId: 'US',
        targetHegemonId: null,
        members: natoMembers,
        foundedYear: 1949,
        cohesion: 85,
        allianceFundB: 320,
        expeditionaryPoolTroops: 140000,
        sharedGoals: 'การป้องกันร่วมตามมาตรา 5 และระบบผู้บัญชาการกองกำลังผสม SACEUR แห่งยูโร-แอตแลนติก',
        exitConditions: 'ความขัดแย้งทางยุทธศาสตร์รุนแรงหรือรัฐบาลใหม่ถอนตัวจากโครงสร้างบัญชาการทหาร'
      },
      {
        id: 'ALLIANCE_ASEAN',
        shortCode: 'ASEAN',
        name: 'ประชาคมเศรษฐกิจและความมั่นคงอาเซียน (ASEAN Community)',
        category: 'ECONOMIC_TRADE',
        type: 'Economic & Security Bloc',
        leaderId: aseanMembers.slice().sort((a, b) => ((world.states[b]?.gdpB || 0) - (world.states[a]?.gdpB || 0)))[0] || aseanMembers[0] || null,
        targetHegemonId: null,
        members: aseanMembers,
        foundedYear: 1967,
        cohesion: 84,
        allianceFundB: 115,
        expeditionaryPoolTroops: 35000,
        sharedGoals: 'ตลาดเดี่ยวอาเซียน การชำระเงินสกุลท้องถิ่น ความมั่นคงลุ่มน้ำโขง-ช่องแคบมะละกา และความเป็นกลางทางยุทธศาสตร์',
        exitConditions: 'สงครามโดยตรงระหว่างรัฐสมาชิก'
      },
      {
        id: 'ALLIANCE_RESIST_EAST_EUROPE',
        shortCode: 'E-SHIELD',
        name: 'พันธมิตรต่อต้านการขยายอำนาจแนวรบยุโรปตะวันออก (Eastern Shield Resistance Pact)',
        category: 'RESISTANCE_COALITION',
        type: 'Anti-Hegemonic Resistance Coalition',
        leaderId: 'PL',
        targetHegemonId: 'RU',
        members: ['UA', 'PL', 'FI', 'SE', 'RO', 'CZ'].filter((id) => world.states[id]),
        foundedYear: 2026,
        cohesion: 88,
        allianceFundB: 95,
        expeditionaryPoolTroops: 85000,
        sharedGoals: 'พันธมิตรต่อต้านเฉพาะกิจของกลุ่มประเทศแนวหน้ายุโรปตะวันออกและบอลติกเพื่อร่วมกันสกัดกั้นและต้านทานการบุกโจมตีจากรัสเซีย (RU) เท่านั้น',
        exitConditions: 'เปลี่ยนผู้นำหรือรัฐบาลเป็นสายประนีประนอม หรือภัยคุกคามจากเป้าหมายลดลง'
      },
      {
        id: 'ALLIANCE_RESIST_FIRST_ISLAND',
        shortCode: '1IC-RESIST',
        name: 'พันธมิตรต่อต้านแนวหมู่เกาะที่หนึ่งและทะเลจีนใต้ (Indo-Pacific Resistance Coalition)',
        category: 'RESISTANCE_COALITION',
        type: 'Anti-Hegemonic Resistance Coalition',
        leaderId: 'JP',
        targetHegemonId: 'CN',
        members: ['TW', 'PH', 'VN', 'JP', 'KR'].filter((id) => world.states[id]),
        foundedYear: 2026,
        cohesion: 84,
        allianceFundB: 130,
        expeditionaryPoolTroops: 75000,
        sharedGoals: 'พันธมิตรต่อต้านเฉพาะกิจของรัฐริมทะเลจีนใต้และช่องแคบไต้หวัน เพื่อร่วมกันส่งเงิน อาวุธ และกำลังพลต้านทานการขยายอำนาจทางทะเลของจีน (CN) โดยเฉพาะ',
        exitConditions: 'รัฐบาลใหม่เปลี่ยนนโยบายไปพึ่งพาเศรษฐกิจเป้าหมาย หรือประชาชนไม่พอใจภาระทางทหาร'
      },
      {
        id: 'ALLIANCE_RESIST_MESOPOTAMIA_SHIELD',
        shortCode: 'ME-RESIST',
        name: 'แนวร่วมต่อต้านการปิดล้อมและขีปนาวุธตะวันออกกลาง (Middle East Counter-Expansion Front)',
        category: 'RESISTANCE_COALITION',
        type: 'Anti-Hegemonic Resistance Coalition',
        leaderId: 'SA',
        targetHegemonId: 'IR',
        members: ['IL', 'SA', 'AE', 'ME', 'EG'].filter((id) => world.states[id]),
        foundedYear: 2026,
        cohesion: 79,
        allianceFundB: 140,
        expeditionaryPoolTroops: 55000,
        sharedGoals: 'พันธมิตรต่อต้านเฉพาะกิจเพื่อป้องกันทางอากาศร่วมและสกัดกั้นการโจมตีช่องแคบฮอร์มุซ-ทะเลแดงจากอิหร่าน (IR) เท่านั้น',
        exitConditions: 'บรรลุข้อตกลงฟื้นฟูความสัมพันธ์ทางการทูตหรือเปลี่ยนจุดยืนของผู้นำรัฐสมาชิก'
      },
      {
        id: 'ALLIANCE_SCO_EURASIA',
        shortCode: 'SCO',
        name: 'องค์การความร่วมมือเซี่ยงไฮ้และพันธมิตรความมั่นคงยูเรเซีย (SCO Strategic Pact)',
        category: 'STRATEGIC_TECH',
        type: 'Strategic Partnership',
        leaderId: 'CN',
        targetHegemonId: null,
        members: ['CN', 'RU', 'PK', 'IR', 'KZ', 'MN', 'KP'].filter((id) => world.states[id]),
        foundedYear: 2001,
        cohesion: 81,
        allianceFundB: 185,
        expeditionaryPoolTroops: 90000,
        sharedGoals: 'ความมั่นคงภูมิภาคยูเรเซีย พลังงาน ข่าวกรอง และการคานอำนาจชาติตะวันตก',
        exitConditions: 'ความขัดแย้งพรมแดนหรือเปลี่ยนขั้วพันธมิตร'
      },
      {
        id: 'ALLIANCE_INDO_PACIFIC_QUAD',
        shortCode: 'AUKUS-QUAD',
        name: 'พันธมิตรเทคโนโลยีและความมั่นคงอินโด-แปซิฟิก (AUKUS & Quad Partnership)',
        category: 'STRATEGIC_TECH',
        type: 'Technology & Naval Partnership',
        leaderId: 'US',
        targetHegemonId: null,
        members: ['US', 'JP', 'AU', 'GB', 'KR', 'IN', 'NZ'].filter((id) => world.states[id]),
        foundedYear: 2021,
        cohesion: 85,
        allianceFundB: 160,
        expeditionaryPoolTroops: 60000,
        sharedGoals: 'ความมั่นคงทางทะเลอินโด-แปซิฟิก เรือดำน้ำนิวเคลียร์ เซมิคอนดักเตอร์ และ AI การทหาร',
        exitConditions: 'ถอนตัวจากข้อตกลงแบ่งปันเทคโนโลยีทางทหาร'
      },
      {
        id: 'ALLIANCE_BRICS_PLUS',
        shortCode: 'BRICS+',
        name: 'กลุ่มความร่วมมือเศรษฐกิจและการเงินโลกใต้ (BRICS+ Monetary & Trade Bloc)',
        category: 'ECONOMIC_TRADE',
        type: 'Trade & Currency Settlement Bloc',
        leaderId: 'CN',
        targetHegemonId: null,
        members: bricsMembers,
        foundedYear: 2009,
        cohesion: 78,
        allianceFundB: 260,
        expeditionaryPoolTroops: 25000,
        sharedGoals: 'การค้าด้วยสกุลเงินท้องถิ่น (BRICS Pay) ธนาคารเพื่อการพัฒนาใหม่ (NDB) และความมั่นคงอาหาร-พลังงาน-แร่หายาก',
        exitConditions: 'สงครามโดยตรงระหว่างสมาชิกหลักหรือเปลี่ยนขั้วเศรษฐกิจ'
      },
      {
        id: 'ALLIANCE_GCC_GULF',
        shortCode: 'GCC',
        name: 'สภาความร่วมมืออ่าวอาหรับและโล่คาบสมุทร (GCC Peninsula Shield)',
        category: 'MILITARY_DEFENSE',
        type: 'Defensive Alliance',
        leaderId: 'SA',
        targetHegemonId: null,
        members: ['SA', 'AE', 'ME', 'EG'].filter((id) => world.states[id]),
        foundedYear: 1981,
        cohesion: 85,
        allianceFundB: 210,
        expeditionaryPoolTroops: 48000,
        sharedGoals: 'กองกำลังโล่คาบสมุทรป้องกันร่วม ความมั่นคงพลังงานอ่าวเปอร์เซีย และกองทุนความมั่งคั่งแห่งชาติ',
        exitConditions: 'ความขัดแย้งด้านนโยบายน้ำมันหรือภูมิภาค'
      },
      {
        id: 'ALLIANCE_AFRICAN_UNION',
        shortCode: 'AU-PACT',
        name: 'สหภาพความมั่นคงและการค้าเสรีทวีปแอฟริกา (African Continental Pact)',
        category: 'ECONOMIC_TRADE',
        type: 'Economic & Peacekeeping Bloc',
        leaderId: 'ZA',
        targetHegemonId: null,
        members: auMembers,
        foundedYear: 2002,
        cohesion: 77,
        allianceFundB: 85,
        expeditionaryPoolTroops: 42000,
        sharedGoals: 'เขตการค้าเสรีทวีปแอฟริกา (AfCFTA) การปกป้องอธิปไตยทรัพยากรแร่ และกองกำลังรักษาสันติภาพแอฟริกา',
        exitConditions: 'สงครามพรมแดนหรือการยึดอำนาจรุนแรง'
      },
      {
        id: 'ALLIANCE_AMERICAS_TRADE',
        shortCode: 'AMERICAS',
        name: 'พันธมิตรการค้าและอุตสาหกรรมทวีปอเมริกา (USMCA & Mercosur Bridge)',
        category: 'ECONOMIC_TRADE',
        type: 'Trade Bloc',
        leaderId: 'US',
        targetHegemonId: null,
        members: americasMembers,
        foundedYear: 2020,
        cohesion: 79,
        allianceFundB: 150,
        expeditionaryPoolTroops: 30000,
        sharedGoals: 'ห่วงโซ่อุปทานอุตสาหกรรมแร่ลิเธียม-ทองแดง พลังงาน และอาหารแห่งทวีปอเมริกาเหนือ-ใต้',
        exitConditions: 'สงครามการค้าและกำแพงภาษีรุนแรง'
      },
      {
        id: 'ALLIANCE_INDO_GULF',
        shortCode: 'IAMTC',
        name: 'ระเบียงเศรษฐกิจและความมั่นคงอินโด-อาเซียน-อ่าวอาหรับ (Indo-ASEAN-Gulf Corridor)',
        category: 'ECONOMIC_TRADE',
        type: 'Economic & Maritime Corridor',
        leaderId: 'TH',
        targetHegemonId: null,
        members: ['TH', 'IN', 'ME', 'AE', 'SG'].filter((id) => world.states[id]),
        foundedYear: 2026,
        cohesion: 84,
        allianceFundB: 110,
        expeditionaryPoolTroops: 28000,
        sharedGoals: 'ความเชื่อมโยงท่าเรือน้ำลึก พลังงาน และความมั่นคงทางทะเลมหาสมุทรอินเดีย-อ่าวไทย',
        exitConditions: 'ความขัดแย้งทางผลประโยชน์แห่งชาติหรือสงคราม'
      }
    ];

    canonicalAlliances.forEach((ca) => {
      const idx = world.alliances.findIndex((a) => a.id === ca.id);
      if (idx === -1) {
        world.alliances.push({ ...ca, recentActions: [], memberStatesData: {} });
      } else {
        const cur = world.alliances[idx];
        const cleanedMembers = (cur.members || []).filter((m) => m !== 'EU' && world.states[m]);
        if (!cur.playerEdited && !world._v210) {
          ca.members.forEach((m) => { if (!cleanedMembers.includes(m)) cleanedMembers.push(m); });
        }
        Object.assign(cur, {
          ...ca,
          members: cleanedMembers,
          cohesion: cur.cohesion ?? ca.cohesion,
          allianceFundB: cur.allianceFundB ?? ca.allianceFundB,
          expeditionaryPoolTroops: cur.expeditionaryPoolTroops ?? ca.expeditionaryPoolTroops,
          recentActions: cur.recentActions || [],
          memberStatesData: cur.memberStatesData || {}
        });
      }
    });

    world.alliances.forEach((al) => {
      al.members = (al.members || []).filter((m) => m !== 'EU' && world.states[m]);
      if (!al.category) {
        if (/Resistance|ต่อต้าน/i.test(al.type || al.name)) al.category = 'RESISTANCE_COALITION';
        else if (/EU|European Union|สหภาพยุโรป/i.test(al.name)) al.category = 'SUPRANATIONAL_UNION';
        else if (/Defen[cs]e|Military|NATO|GCC/i.test(al.type || al.name)) al.category = 'MILITARY_DEFENSE';
        else if (/Tech|Strategic|QUAD|SCO/i.test(al.type || al.name)) al.category = 'STRATEGIC_TECH';
        else al.category = 'ECONOMIC_TRADE';
      }
      if (al.allianceFundB === undefined) al.allianceFundB = 80;
      if (al.expeditionaryPoolTroops === undefined) al.expeditionaryPoolTroops = 30000;
      if (!Array.isArray(al.recentActions)) al.recentActions = [];
      if (!al.memberStatesData) al.memberStatesData = {};
      if (al.category === 'RESISTANCE_COALITION' && al.targetHegemonId && world.states[al.targetHegemonId]) {
        al.activationRule = `🎯 พันธมิตรต่อต้านเฉพาะเป้าหมาย: ทำงานร่วมกันต้านทานเฉพาะเมื่อถูก "${shortNameTh(world.states[al.targetHegemonId])} (${al.targetHegemonId})" รุกราน ปิดล้อม หรือข่มขู่คุกคามเท่านั้น (ไม่ผูกมัดสงครามกับประเทศอื่น)`;
      } else if (al.category === 'SUPRANATIONAL_UNION') {
        al.activationRule = `🇪🇺 สหภาพเหนือรัฐ: ใช้ตลาดร่วม งบพัฒนาโครงสร้างพื้นฐาน และสกุลเงิน/ธนาคารกลางร่วม รัฐสมาชิกสามารถลงมติถอนตัวได้หากนโยบายรัฐบาลหรือประชามติประชาชนเปลี่ยน`;
      } else {
        al.activationRule = `🤝 ความร่วมมือตามพันธะสัญญา: ส่งเงินช่วยเหลือ กำลังพล อาวุธ หรือแลกเปลี่ยนค่าเงินตามประเภทพันธมิตร`;
      }
    });

    Object.keys(world.states).forEach((stId) => {
      const stObj = world.states[stId];
      if (!world._v210 || !stObj.allianceEvaluation || (world.alliances || []).some((al) => al.members?.includes(stId) && !al.memberStatesData?.[stId])) {
        evaluateStateAllianceCalculusV210(world, stId);
      }
    });
  }

  function evaluateStateAllianceCalculusV210(world, stateId) {
    const st = world.states[stateId];
    if (!st) return null;
    if (!st.threatPerception) calculateStateThreatPerceptionsV210(world);
    const head = st.positions?.HEAD_OF_STATE ? world.npcs[st.positions.HEAD_OF_STATE] : null;
    const headAmbition = head ? (head.ambition || 65) : 65;
    const headDiplomatic = head ? (head.diplomaticAbility || 65) : 65;

    let maxThreatId = null;
    let maxThreatScore = 0;
    Object.entries(st.threatPerception || {}).forEach(([tid, sc]) => {
      if (sc > maxThreatScore) {
        maxThreatScore = sc;
        maxThreatId = tid;
      }
    });

    const myAlliances = (world.alliances || []).filter((a) => (a.members || []).includes(stateId));
    const memberRatings = {};
    let publicApprovalSum = 0;

    myAlliances.forEach((al) => {
      const prevData = (al.memberStatesData && al.memberStatesData[stateId]) || {};
      const leaderState = world.states[al.leaderId || al.members[0]];
      const relToLeader = (leaderState && leaderState.id !== stateId) ? (st.relations?.[leaderState.id]?.score || 68) : 82;

      let threatAlignment = 60;
      if (al.category === 'RESISTANCE_COALITION' && al.targetHegemonId) {
        const threatFromTarget = st.threatPerception?.[al.targetHegemonId] || 35;
        const relToTarget = st.relations?.[al.targetHegemonId]?.score || 50;
        threatAlignment = clamp(Math.round(threatFromTarget * 0.8 + (100 - relToTarget) * 0.35), 10, 98);
      } else {
        threatAlignment = clamp(Math.round(maxThreatScore * 0.65 + relToLeader * 0.35), 25, 95);
      }

      const economicBenefitScore = al.category === 'SUPRANATIONAL_UNION'
        ? (st.gdpB < 1000 ? 88 : 74)
        : al.category === 'ECONOMIC_TRADE'
        ? 84
        : 65;

      const sovereigntyFriction = clamp(
        Math.round(
          (st.policy === 'Expansionist' || st.policy === 'Militarist' ? 38 : 18) +
          (al.category === 'SUPRANATIONAL_UNION' ? 18 : 8) +
          (headAmbition > 82 ? 12 : 0) -
          (relToLeader - 60) * 0.3
        ),
        8,
        92
      );

      const leaderSupportScore = clamp(
        Math.round(threatAlignment * 0.42 + economicBenefitScore * 0.32 + relToLeader * 0.26 - sovereigntyFriction * 0.35),
        10,
        98
      );

      const publicApprovalPct = prevData.playerEditedPublicApproval
        ? prevData.publicApprovalPct
        : clamp(
            Math.round(
              leaderSupportScore * 0.55 +
              (st.approval || 70) * 0.25 +
              (economicBenefitScore - sovereigntyFriction) * 0.25
            ),
            12,
            96
          );

      const stanceLabel = leaderSupportScore >= 70 && publicApprovalPct >= 60
        ? 'สนับสนุนเต็มที่ (Strong Commitment)'
        : leaderSupportScore >= 48 && publicApprovalPct >= 45
        ? 'ร่วมมือแบบมีเงื่อนไข (Pragmatic Member)'
        : 'ลังเล/มีกระแสต่อต้านในประเทศ (Eurosceptic / Withdrawal Risk)';

      const whyStance = al.category === 'RESISTANCE_COALITION' && al.targetHegemonId
        ? `ผู้นำประเมินภัยจาก ${al.targetHegemonId} ที่ ${st.threatPerception?.[al.targetHegemonId] || 40}/100 • ประชาชนเห็นชอบ ${publicApprovalPct}% • แรงเสียดทานอธิปไตย ${sovereigntyFriction}%`
        : `ผลประโยชน์เศรษฐกิจ ${economicBenefitScore}/100 • ความสัมพันธ์แกนนำ ${relToLeader}/100 • ประชาชนเห็นชอบ ${publicApprovalPct}% • แรงเสียดทานอธิปไตย ${sovereigntyFriction}%`;

      const record = {
        stateId,
        allianceId: al.id,
        leaderSupportScore,
        publicApprovalPct,
        threatAlignment,
        economicBenefitScore,
        sovereigntyFriction,
        contributedB: prevData.contributedB || rnd1(Math.max(2, st.gdpB * 0.003)),
        contributedTroops: prevData.contributedTroops || Math.round(Math.max(1500, (st.gdpB || 400) * 3.5)),
        receivedAidB: prevData.receivedAidB || 0,
        receivedTroops: prevData.receivedTroops || 0,
        stanceLabel,
        whyStance
      };
      al.memberStatesData[stateId] = record;
      memberRatings[al.id] = record;
      publicApprovalSum += publicApprovalPct;
    });

    const avgPub = myAlliances.length > 0 ? Math.round(publicApprovalSum / myAlliances.length) : 62;
    const shouldHaveAlliance = maxThreatScore >= 45 || st.gdpB < 2500 || headDiplomatic >= 55;

    st.allianceEvaluation = {
      shouldHaveAlliance,
      topThreatStateId: maxThreatId,
      topThreatScore: maxThreatScore,
      publicAllianceApprovalAvg: avgPub,
      publicSentimentLabel: avgPub >= 65 ? 'ประชาชนส่วนใหญ่พึงพอใจพันธมิตร' : avgPub >= 45 ? 'ประชาชนเสียงแตกต่อภาระพันธมิตร' : 'ประชาชนไม่พอใจ/เรียกร้องให้ถอนตัวจากพันธมิตร',
      memberRatings
    };
    return st.allianceEvaluation;
  }

  function evaluateStateAllianceMembershipV210(world, stateId, reason = 'ทบทวนนโยบายพันธมิตรตามสถานการณ์ความมั่นคง') {
    const st = world.states[stateId];
    if (!st || st.isExiled) return { changes: [] };
    const evalRes = evaluateStateAllianceCalculusV210(world, stateId);
    const changes = [];

    (world.alliances || []).forEach((al) => {
      if (!(al.members || []).includes(stateId)) return;
      if (al.members.length <= 2) return;
      const mData = al.memberStatesData?.[stateId];
      if (!mData) return;

      const wantsExit = (mData.leaderSupportScore < 38 || (mData.publicApprovalPct < 36 && mData.sovereigntyFriction >= 55)) && al.leaderId !== stateId;
      if (wantsExit) {
        let confirmedExit = true;
        if (typeof evaluateStateCouncilV310 === 'function') {
          const alRng = new SeededRNG(((world.seed || 2026) + (world.tick || 1) * 53 + hashStr(stateId + al.id)) >>> 0);
          const alCouncil = evaluateStateCouncilV310(world, st, 'diplomacy', [
            {
              id: 'alliance.leave',
              labelTh: `ถอนตัวออกจากพันธมิตร ${al.name}`,
              baseScore: Math.round(78 - (mData.leaderSupportScore || 35)),
              salience: 76,
              appeals: { order: -8, prosperity: 10, glory: 14, kin: -18, justice: 0, autonomy: 38, ideology: 14, legacy: 8 },
              tags: { risk: 42, force: 0, public: 1, years: 1, habitId: 'alliance_leave' },
              violatesRedLines: ['NEVER_ABANDON_ALLIES'],
              relievesDrives: { autonomy: 42 }
            },
            {
              id: 'alliance.stay',
              labelTh: `คงสถานะสมาชิกในพันธมิตร ${al.name} ต่อไป`,
              baseScore: Math.round(25 + (mData.leaderSupportScore || 35) * 0.6),
              salience: 68,
              appeals: { order: 24, prosperity: 18, glory: 4, kin: 22, justice: 12, autonomy: -12, ideology: 4, legacy: 10 },
              tags: { risk: 14, force: 0, public: 1, years: 2, habitId: 'alliance_stay' },
              isStatusQuo: true,
              relievesDrives: { security: 30, belonging: 26 }
            }
          ], alRng, { noWait: true });
          if (alCouncil && !alCouncil.vacantHead && alCouncil.actionId === 'alliance.stay') confirmedExit = false;
        }
        if (confirmedExit) {
          const res = triggerAllianceMemberExitOrJoinV210(world, al.id, stateId, 'leave', reason);
          if (res.ok) changes.push(res.narrative);
        }
      }
    });

    const topThreatId = evalRes?.topThreatStateId;
    const topThreatScore = evalRes?.topThreatScore || 0;
    if (topThreatId && topThreatScore >= 62 && (st.gdpB || 500) < (world.states[topThreatId]?.gdpB || 5000) * 0.75) {
      const existingResist = (world.alliances || []).find(
        (a) => a.category === 'RESISTANCE_COALITION' && a.targetHegemonId === topThreatId
      );
      if (existingResist && !existingResist.members.includes(stateId) && stateId !== topThreatId) {
        let confirmedJoin = true;
        if (typeof evaluateStateCouncilV310 === 'function') {
          const jRng = new SeededRNG(((world.seed || 2026) + (world.tick || 1) * 59 + hashStr(stateId + topThreatId)) >>> 0);
          const jCouncil = evaluateStateCouncilV310(world, st, 'diplomacy', [
            {
              id: 'alliance.join_resist',
              labelTh: `เข้าร่วมแนวร่วมต่อต้าน ${shortNameTh(world.states[topThreatId])}`,
              baseScore: Math.round(topThreatScore * 0.9),
              salience: 76,
              appeals: { order: 24, prosperity: 4, glory: 14, kin: 14, justice: 14, autonomy: 22, ideology: 10, legacy: 12 },
              tags: { risk: 36, force: 15, public: 1, years: 2 },
              targets: [topThreatId],
              relievesDrives: { security: 44, autonomy: 26 }
            },
            {
              id: 'alliance.stay_nonaligned',
              labelTh: `วางตัวเป็นกลางไม่เข้าร่วมแนวร่วมต่อต้าน`,
              baseScore: 44,
              salience: 64,
              appeals: { order: 10, prosperity: 24, glory: -8, kin: 0, justice: 4, autonomy: 20, ideology: 0, legacy: 0 },
              tags: { risk: 14, force: 0, public: 1, years: 1 },
              isStatusQuo: true,
              relievesDrives: { wealth: 24 }
            }
          ], jRng, { noWait: true });
          if (jCouncil && !jCouncil.vacantHead && jCouncil.actionId === 'alliance.stay_nonaligned') confirmedJoin = false;
        }
        if (confirmedJoin) {
          const res = triggerAllianceMemberExitOrJoinV210(world, existingResist.id, stateId, 'join', `คำนวณพบภัยคุกคามสูง (${topThreatScore}/100) จาก ${shortNameTh(world.states[topThreatId])}`);
          if (res.ok) changes.push(res.narrative);
        }
      }
    }

    return { changes, evaluation: st.allianceEvaluation };
  }

  function triggerAllianceMemberExitOrJoinV210(world, allianceId, stateId, action = 'leave', reason = 'การตัดสินใจเชิงยุทธศาสตร์ของผู้นำและมติมหาชน') {
    const al = (world.alliances || []).find((a) => a.id === allianceId);
    const st = world.states[stateId];
    if (!al || !st) return { ok: false, reason: 'ไม่พบพันธมิตรหรือรัฐที่ระบุ' };
    const head = st.positions?.HEAD_OF_STATE ? world.npcs[st.positions.HEAD_OF_STATE] : null;
    const headName = head ? head.name : 'ผู้นำรัฐบาล';

    let msg = '';
    if (action === 'leave') {
      if (!al.members.includes(stateId)) return { ok: false, reason: 'รัฐนี้ไม่ได้อยู่ในพันธมิตรนี้อยู่แล้ว' };
      al.members = al.members.filter((m) => m !== stateId);
      delete al.memberStatesData[stateId];
      if (al.leaderId === stateId) al.leaderId = al.members[0] || null;
      al.cohesion = clamp((al.cohesion || 80) - 4, 25, 99);
      const isEU = al.id === 'ALLIANCE_EU_SINGLE_MARKET' || al.category === 'SUPRANATIONAL_UNION';
      const isResist = al.category === 'RESISTANCE_COALITION';
      msg = isEU
        ? `🚪🇪🇺 [ถอนตัวออกจากสหภาพยุโรป — EU Exit!] รัฐบาล ${shortNameTh(st)} นำโดย ${headName} ประกาศแยกตัวออกจาก "${al.name}" อย่างเป็นทางการ (สาเหตุ: ${reason})`
        : isResist
        ? `🚪🚩 [ถอนตัวจากพันธมิตรต่อต้าน] ${shortNameTh(st)} นำโดย ${headName} ประกาศถอนตัวออกจาก "${al.name}" หลังทบทวนท่าทีต่อ ${al.targetHegemonId || 'มหาอำนาจ'} (สาเหตุ: ${reason})`
        : `🚪🤝 [แยกตัวจากพันธมิตร] ${shortNameTh(st)} ถอนตัวออกจาก "${al.name}" (สาเหตุ: ${reason})`;
    } else {
      if (al.members.includes(stateId)) return { ok: false, reason: 'รัฐนี้เป็นสมาชิกอยู่แล้ว' };
      if (al.targetHegemonId === stateId) return { ok: false, reason: 'รัฐเป้าหมายของพันธมิตรต่อต้านไม่สามารถเข้าร่วมเองได้' };
      al.members.push(stateId);
      al.cohesion = clamp((al.cohesion || 80) + 3, 25, 99);
      evaluateStateAllianceCalculusV210(world, stateId);
      msg = `🤝✨ [เข้าร่วมกลุ่มพันธมิตร] ${shortNameTh(st)} นำโดย ${headName} ลงนามเข้าร่วม "${al.name}" อย่างเป็นทางการ (สาเหตุ: ${reason})`;
    }

    const logItem = { tick: world.tick, date: world.dateString, allianceId: al.id, allianceName: al.name, stateId, action, summary: msg };
    al.recentActions = al.recentActions || [];
    al.recentActions.unshift(logItem);
    if (al.recentActions.length > 25) al.recentActions.length = 25;
    world.allianceActionLog = world.allianceActionLog || [];
    world.allianceActionLog.unshift(logItem);
    if (world.allianceActionLog.length > 60) world.allianceActionLog.length = 60;

    evaluateStateAllianceCalculusV210(world, stateId);
    addChronicle(world, al.category === 'RESISTANCE_COALITION' ? 'RESISTANCE_COALITION' : 'ALLIANCE', msg, stateId);
    return { ok: true, alliance: al, action, narrative: msg };
  }

  function formTargetedResistanceCoalitionV210(world, targetHegemonId, founderStateIds = null, customName = null) {
    ensureLivingAlliancesAndResistanceV210(world);
    const target = world.states[targetHegemonId];
    if (!target) return { ok: false, reason: 'ไม่พบประเทศมหาอำนาจเป้าหมาย' };

    let members = Array.isArray(founderStateIds) && founderStateIds.length >= 2
      ? founderStateIds.filter((id) => world.states[id] && id !== targetHegemonId)
      : Object.keys(world.states).sort()
          .map((id) => world.states[id])
          .filter((s) => s && s.id !== targetHegemonId && !s.isExiled && s.relations?.[targetHegemonId]?.status !== 'Alliance')
          .sort((a, b) => ((b.threatPerception?.[targetHegemonId] || 0) - (a.threatPerception?.[targetHegemonId] || 0)) || a.id.localeCompare(b.id))
          .slice(0, 5)
          .map((s) => s.id);

    if (members.length < 2) return { ok: false, reason: 'ต้องมีรัฐผู้ร่วมก่อตั้งอย่างน้อย 2 รัฐ' };

    const existing = (world.alliances || []).find((a) => a.category === 'RESISTANCE_COALITION' && a.targetHegemonId === targetHegemonId);
    if (existing) {
      members.forEach((m) => { if (!existing.members.includes(m)) existing.members.push(m); });
      existing.cohesion = clamp((existing.cohesion || 80) + 5, 30, 99);
      members.forEach((m) => evaluateStateAllianceCalculusV210(world, m));
      const msg = `🚩🛡️ [ขยายแนวร่วมพันธมิตรต่อต้าน] รัฐสมาชิก (${members.map((m) => shortNameTh(world.states[m])).join(', ')}) ผนึกกำลังใน "${existing.name}" เพื่อเตรียมรับมือภัยคุกคามจาก ${shortNameTh(target)} โดยเฉพาะ!`;
      addChronicle(world, 'RESISTANCE_COALITION', msg, existing.leaderId);
      return { ok: true, alliance: existing, narrative: msg };
    }

    const alId = `ALLIANCE_RESIST_VS_${targetHegemonId}_${world.tick || 2026}`;
    const name = customName || `แนวร่วมพันธมิตรต่อต้านการขยายอำนาจของ ${shortNameTh(target)} (Anti-${target.shortName} Resistance Coalition)`;
    const leaderId = members.sort((a, b) => (world.states[b].gdpB || 0) - (world.states[a].gdpB || 0))[0];

    const newAl = {
      id: alId,
      shortCode: `RES-${target.shortName}`,
      name,
      category: 'RESISTANCE_COALITION',
      type: 'Anti-Hegemonic Resistance Coalition',
      leaderId,
      targetHegemonId,
      members,
      foundedYear: world.year,
      cohesion: 86,
      allianceFundB: rnd1(members.reduce((acc, m) => acc + Math.min(25, (world.states[m]?.treasuryB || 80) * 0.1), 0)),
      expeditionaryPoolTroops: members.length * 14000,
      sharedGoals: `พันธมิตรต่อต้านเฉพาะกิจของกลุ่มประเทศที่ประเมินว่า ${shortNameTh(target)} (${targetHegemonId}) มีแนวโน้มรุกรานหรือขยายอิทธิพลคุกคาม จึงรวมตัวกันเพื่อส่งเงิน อาวุธ และกำลังพลต้านทาน ${shortNameTh(target)} โดยเฉพาะ (ไม่ผูกมัดสงครามอื่น)`,
      exitConditions: 'เปลี่ยนผู้นำหรือรัฐบาลเป็นสายประนีประนอม หรือภัยคุกคามจากเป้าหมายหมดไป',
      activationRule: `🎯 ทำงานเฉพาะเมื่อถูก "${shortNameTh(target)} (${targetHegemonId})" โจมตี ปิดล้อม หรือข่มขู่คุกคามเท่านั้น`,
      recentActions: [],
      memberStatesData: {}
    };

    world.alliances.unshift(newAl);
    members.forEach((m) => evaluateStateAllianceCalculusV210(world, m));

    const msg = `🚩🛡️ [ก่อตั้งพันธมิตรต่อต้านมหาอำนาจ!] กลุ่มประเทศ (${members.map((m) => shortNameTh(world.states[m])).join(', ')}) คำนวณภัยคุกคามจากการขยายอำนาจของ ${shortNameTh(target)} และรวมตัวก่อตั้ง "${name}" เพื่อร่วมกันต้านทานเป้าหมายนี้โดยเฉพาะ!`;
    const logItem = { tick: world.tick, date: world.dateString, allianceId: alId, allianceName: name, stateId: leaderId, action: 'form_resistance', summary: msg };
    newAl.recentActions.push(logItem);
    world.allianceActionLog.unshift(logItem);
    addChronicle(world, 'RESISTANCE_COALITION', msg, leaderId);
    recordStoryHighlight(world, 'RESISTANCE_COALITION_FORMED', msg, leaderId);
    return { ok: true, alliance: newAl, narrative: msg };
  }

  function executeAllianceConcreteAidV210(world, allianceId, aidType = 'auto', recipientStateId = null) {
    ensureLivingAlliancesAndResistanceV210(world);
    const al = (world.alliances || []).find((a) => a.id === allianceId) || (world.alliances || [])[0];
    if (!al || !al.members || al.members.length < 2) return { ok: false, reason: 'พันธมิตรนี้มีสมาชิกไม่เพียงพอ' };

    const validMembers = al.members.map((id) => world.states[id]).filter(Boolean);
    if (validMembers.length < 2) return { ok: false, reason: 'ไม่พบรัฐสมาชิก' };

    let rec = recipientStateId && world.states[recipientStateId] ? world.states[recipientStateId] : null;
    if (!rec) {
      const atWarMember = validMembers.find((s) => {
        const wars = getWarsOf(world, s.id);
        if (wars.length === 0) return false;
        if (al.category === 'RESISTANCE_COALITION' && al.targetHegemonId) {
          return wars.some((w) => w.attackerId === al.targetHegemonId || w.defenderId === al.targetHegemonId);
        }
        return true;
      });
      rec = atWarMember || validMembers.slice().sort((a, b) => (a.treasuryB + a.stability * 2) - (b.treasuryB + b.stability * 2))[0];
    }

    const donors = validMembers.filter((s) => s.id !== rec.id && s.treasuryB > 35).sort((a, b) => b.treasuryB - a.treasuryB);
    const topDonor = donors[0] || validMembers.find((s) => s.id !== rec.id) || validMembers[0];

    let chosenAid = aidType;
    if (chosenAid === 'auto') {
      const recWars = getWarsOf(world, rec.id);
      if (recWars.length > 0 && (al.category === 'MILITARY_DEFENSE' || al.category === 'RESISTANCE_COALITION')) {
        chosenAid = 'military_troops_and_weapons';
        const donorHead = topDonor && topDonor.positions?.HEAD_OF_STATE ? world.npcs[topDonor.positions.HEAD_OF_STATE] : null;
        if (donorHead && donorHead.alive && typeof evaluateOptionsV310 === 'function') {
          const aidRng = new SeededRNG(((world.seed || 2026) + (world.tick || 1) * 67 + hashStr(topDonor.id + rec.id)) >>> 0);
          const aidRes = evaluateOptionsV310(world, donorHead, 'diplomacy', [
            {
              id: 'military_troops_and_weapons',
              labelTh: `ส่งกำลังพลและอาวุธหนุนพันธมิตร ${shortNameTh(rec)}`,
              baseScore: 56,
              salience: 74,
              appeals: { order: 18, prosperity: -16, glory: 24, kin: 24, justice: 12, autonomy: 4, ideology: 10, legacy: 18 },
              tags: { risk: 52, force: 55, public: 1, years: 1 },
              targets: [rec.id],
              violatesRedLines: ['NEVER_CUT_MILITARY_CORE'],
              relievesDrives: { honor: 32, belonging: 28 }
            },
            {
              id: 'financial_and_currency_aid',
              labelTh: `ส่งงบประมาณช่วยเหลือ ${shortNameTh(rec)} แทนการตัดกำลังทหาร`,
              baseScore: 52,
              salience: 70,
              appeals: { order: 16, prosperity: 10, glory: 4, kin: 16, justice: 12, autonomy: 12, ideology: 4, legacy: 10 },
              tags: { risk: 18, force: 0, public: 1, years: 1 },
              targets: [rec.id],
              relievesDrives: { security: 28 }
            }
          ], aidRng, { noWait: true });
          if (aidRes && aidRes.actionId === 'financial_and_currency_aid') chosenAid = 'financial_and_currency_aid';
        }
      } else if (al.category === 'SUPRANATIONAL_UNION' || al.category === 'ECONOMIC_TRADE') {
        chosenAid = 'financial_and_currency_aid';
      } else {
        chosenAid = 'joint_tech_and_intel';
      }
    }

    let msg = '';
    if (chosenAid === 'military_troops_and_weapons') {
      // PR-303: Strict conservation — deduct exact funds, troops, supplies & equipment from donor (zero magic spawn)
      const desiredAidB = Math.min(18, Math.max(2, Math.round(Math.max(0, topDonor.treasuryB) * 0.05)));
      const aidB = rnd1(Math.max(0, Math.min(desiredAidB, Math.max(0, topDonor.treasuryB - 5))));
      topDonor.treasuryB = rnd1(topDonor.treasuryB - aidB);
      rec.treasuryB = rnd1(rec.treasuryB + aidB);

      const donorCamp = Object.values(world.camps || {})
        .filter((c) => c && c.stateId === topDonor.id && (c.troops || 0) > 4000)
        .sort((a, b) => (b.troops || 0) - (a.troops || 0))[0];
      const recCamp = Object.values(world.camps || {}).find((c) => c && c.stateId === rec.id);
      let troopsSent = 0;
      let tanksSent = 0;
      let samSent = 0;
      if (donorCamp && recCamp) {
        troopsSent = Math.min(5500, Math.max(0, Math.floor((donorCamp.troops || 0) * 0.25)));
        donorCamp.troops = Math.max(1000, (donorCamp.troops || 0) - troopsSent);
        recCamp.troops = (recCamp.troops || 0) + troopsSent;

        const ammoXfer = Math.min(1100, Math.max(0, Math.floor((donorCamp.supplies?.ammo || 0) * 0.25)));
        const fuelXfer = Math.min(1100, Math.max(0, Math.floor((donorCamp.supplies?.fuel || 0) * 0.25)));
        if (donorCamp.supplies && recCamp.supplies) {
          donorCamp.supplies.ammo = Math.max(0, (donorCamp.supplies.ammo || 0) - ammoXfer);
          donorCamp.supplies.fuel = Math.max(0, (donorCamp.supplies.fuel || 0) - fuelXfer);
          recCamp.supplies.ammo = (recCamp.supplies.ammo || 0) + ammoXfer;
          recCamp.supplies.fuel = (recCamp.supplies.fuel || 0) + fuelXfer;
        }
        const tKey = topDonor.primaryTank || 'Leopard2A7';
        const availT = donorCamp.equipment?.tanks?.[tKey] || 0;
        tanksSent = Math.min(22, Math.floor(availT * 0.3));
        if (tanksSent > 0 && recCamp.equipment?.tanks) {
          donorCamp.equipment.tanks[tKey] -= tanksSent;
          recCamp.equipment.tanks[tKey] = (recCamp.equipment.tanks[tKey] || 0) + tanksSent;
        }
        const sKey = topDonor.primarySAM || 'Patriot_PAC3';
        const availS = donorCamp.equipment?.airDefense?.[sKey] || 0;
        samSent = Math.min(10, Math.floor(availS * 0.3));
        if (samSent > 0 && recCamp.equipment?.airDefense) {
          donorCamp.equipment.airDefense[sKey] -= samSent;
          recCamp.equipment.airDefense[sKey] = (recCamp.equipment.airDefense[sKey] || 0) + samSent;
        }
      }
      if (al.memberStatesData[rec.id]) {
        al.memberStatesData[rec.id].receivedAidB = rnd1((al.memberStatesData[rec.id].receivedAidB || 0) + aidB);
        al.memberStatesData[rec.id].receivedTroops = (al.memberStatesData[rec.id].receivedTroops || 0) + troopsSent;
      }
      if (al.memberStatesData[topDonor.id]) {
        al.memberStatesData[topDonor.id].contributedB = rnd1((al.memberStatesData[topDonor.id].contributedB || 0) + aidB);
        al.memberStatesData[topDonor.id].contributedTroops = (al.memberStatesData[topDonor.id].contributedTroops || 0) + troopsSent;
      }
      msg = `🛡️🪖 [พันธมิตรปฏิบัติการจริง — โอนกำลังพลและอาวุธ] "${al.name}" นำโดย ${shortNameTh(topDonor)} เคลื่อนย้ายกำลังพลสมทบ ${troopsSent.toLocaleString()} นาย รถถัง ${tanksSent} คัน ระบบป้องกันภัยทางอากาศ ${samSent} ระบบ และงบประมาณ $${aidB}B จากคลังจริงให้แก่ ${shortNameTh(rec)}!`;
    } else if (chosenAid === 'financial_and_currency_aid') {
      // PR-303: Strict financial conservation from allianceFundB + donor treasury
      const fundAvail = Math.max(0, finiteNum(al.allianceFundB, 0));
      const fromFund = rnd1(Math.min(12, fundAvail * 0.12));
      const fromDonor = rnd1(Math.min(10, Math.max(0, topDonor.treasuryB - 10) * 0.08));
      const grantB = rnd1(fromFund + fromDonor);
      if (grantB <= 0) return { ok: false, reason: 'กองทุนพันธมิตรและรัฐผู้บริจาคมีสภาพคล่องไม่เพียงพอ' };
      al.allianceFundB = rnd1(Math.max(0, fundAvail - fromFund));
      topDonor.treasuryB = rnd1(topDonor.treasuryB - fromDonor);
      rec.treasuryB = rnd1(rec.treasuryB + grantB);
      rec.gdpB = rnd1(rec.gdpB + grantB * 0.35);
      if (rec.centralBank) {
        rec.centralBank.fxReservesB = rnd1(rec.centralBank.fxReservesB + grantB * 0.8);
        rec.centralBank.currencyStability = clamp(rec.centralBank.currencyStability + 6, 15, 99);
      }
      if (al.memberStatesData[rec.id]) {
        al.memberStatesData[rec.id].receivedAidB = rnd1((al.memberStatesData[rec.id].receivedAidB || 0) + grantB);
        al.memberStatesData[rec.id].publicApprovalPct = clamp((al.memberStatesData[rec.id].publicApprovalPct || 65) + 5, 15, 98);
      }
      msg = `💶🏦 [กองทุนพันธมิตรอัดฉีดงบและพยุงค่าเงิน] "${al.name}" (นำโดย ${shortNameTh(topDonor)}) โอนเงินกองทุนพัฒนาและพยุงสภาพคล่อง $${grantB}B ให้แก่ ${shortNameTh(rec)} ดันงบคงคลังสู่ $${rec.treasuryB}B และเสริมทุนสำรองธนาคารกลาง!`;
    } else {
      validMembers.forEach((m) => {
        m.researchPoints = (m.researchPoints || 0) + 8;
        if (m.militaryReadiness) {
          m.militaryReadiness.intelligence = clamp((m.militaryReadiness.intelligence || 80) + 2, 20, 99);
          m.militaryReadiness.training = clamp((m.militaryReadiness.training || 80) + 2, 20, 99);
        }
      });
      msg = `🛰️🔬 [ความร่วมมือเทคโนโลยีและข่าวกรองพันธมิตร] สมาชิก "${al.name}" (${validMembers.length} ประเทศ) แบ่งปันข้อมูลดาวเทียมและวิจัยร่วม (+8 แต้มวิจัย R&D และเพิ่มความพร้อมรบทุกประเทศสมาชิก)`;
    }

    const logItem = { tick: world.tick, date: world.dateString, allianceId: al.id, allianceName: al.name, stateId: rec.id, donorId: topDonor.id, action: chosenAid, summary: msg };
    al.recentActions.unshift(logItem);
    if (al.recentActions.length > 25) al.recentActions.length = 25;
    world.allianceActionLog.unshift(logItem);
    if (world.allianceActionLog.length > 60) world.allianceActionLog.length = 60;

    addChronicle(world, al.category === 'RESISTANCE_COALITION' ? 'RESISTANCE_COALITION' : 'ALLIANCE', msg, rec.id);
    return { ok: true, alliance: al, recipientId: rec.id, donorId: topDonor.id, aidType: chosenAid, narrative: msg };
  }

  function runLivingAlliancesAndResistanceCycleV210(world, rng) {
    ensureLivingAlliancesAndResistanceV210(world);
    const r = rng || new SeededRNG((world.seed || 2026) + world.tick * 9137);

    if (world.wars && world.wars.length > 0) {
      const war = r.pick(world.wars);
      const matchingAlliance = (world.alliances || []).find((al) => {
        if (!al.members) return false;
        const hasDef = al.members.includes(war.defenderId);
        const hasAtk = al.members.includes(war.attackerId);
        if (!hasDef && !hasAtk) return false;
        if (al.category === 'RESISTANCE_COALITION' && al.targetHegemonId) {
          return war.attackerId === al.targetHegemonId || war.defenderId === al.targetHegemonId;
        }
        return al.category === 'MILITARY_DEFENSE' || al.category === 'SUPRANATIONAL_UNION';
      });
      if (matchingAlliance) {
        const recId = matchingAlliance.members.includes(war.defenderId) ? war.defenderId : war.attackerId;
        executeAllianceConcreteAidV210(world, matchingAlliance.id, 'military_troops_and_weapons', recId);
      }
      ensureCoalitionTheaterCommandsV210(world);
    } else if (world.alliances.length > 0 && r.chance(0.55)) {
      const al = r.pick(world.alliances);
      executeAllianceConcreteAidV210(world, al.id, 'auto');
    }

    const expandingPowers = Object.values(world.states).filter(
      (s) => !s.isExiled && ((s.occupiedCities && s.occupiedCities.length >= 2) || (getWarsOf(world, s.id).length >= 1 && s.gdpB >= 2500))
    );
    if (expandingPowers.length > 0 && r.chance(0.4)) {
      const heg = r.pick(expandingPowers);
      formTargetedResistanceCoalitionV210(world, heg.id);
    }
  }

  // -------------------------------------------------------------------------
  // MASTER V2.1.0 HOOKS INTO WORLD INIT, MIGRATION, SUCCESSION, RESOLVER & STEPDAY
  // -------------------------------------------------------------------------
  function ensureWorldSystemsV210(world) {
    if (!world) return world;
    const rng = new SeededRNG((world.seed || 202611717) + 210);

    if (!world._v210GeoExpanded || world.states.EU) {
      dissolveUnifiedEUIntoMultiEuropeV210(world, rng);
      world._v210GeoExpanded = true;
      world._forceGraphSync = true;
      world._dipIntelV200Ready = false;
      ensureDeepDiplomacyAndBlocsV170(world);
      ensureDiplomacyAndIntelV200(world);
      ensureDeepMilitaryGraphV150(world);
      ensureMilitaryWarfareV200(world);
    }

    ensureGlobalFinanceAndCurrencyV210(world);
    ensureRegionalParliamentsAndGovernorsV210(world);
    ensureLivingAlliancesAndResistanceV210(world);
    ensureCoalitionTheaterCommandsV210(world);

    world._v210 = true;
    world.version = VERSION;
    return world;
  }

  const _origHandleNPCSuccessionV210 = handleNPCSuccession;
  handleNPCSuccession = function (world, npc, causeType = 'dismissed', customReason = '') {
    const wasHead = npc && (npc.positionId === 'HEAD_OF_STATE' || npc.positionId === 'PRIME_MINISTER');
    const stId = npc ? npc.stateId : null;
    const res = _origHandleNPCSuccessionV210(world, npc, causeType, customReason);
    if (wasHead && stId && world.states[stId]) {
      evaluateStateAllianceMembershipV210(world, stId, `การเปลี่ยนผู้นำประเทศ (${causeType})`);
    }
    return res;
  };

  const _origSetDiplomaticStatusV210 = setDiplomaticStatus;
  setDiplomaticStatus = function (world, stateA, stateB, newStatus) {
    const res = _origSetDiplomaticStatusV210(world, stateA, stateB, newStatus);
    if (newStatus === 'War' && world && world.wars && world.wars.length > 0) {
      ensureCoalitionTheaterCommandsV210(world);
    }
    return res;
  };

  // [PR-401] Collapsed into unified pipeline/registry (resolveEntity V2.1)


  // [PR-401] Collapsed into unified pipeline/registry (searchAllEntities V2.1)


  const _origCreateInitialWorldV210 = createInitialWorld;
  createInitialWorld = function (seed = 202611717) {
    const world = _origCreateInitialWorldV210(seed);
    ensureWorldSystemsV210(world);
    return world;
  };

  // [PR-402] Collapsed into unified 3-stage migrateWorld (migrateWorld V2.1)


  // [PR-401] Collapsed into unified pipeline/registry (stepDay V2.1)



  // =========================================================================
  // PATCH v2.2.0: RICH CHRONICLE, DEEP BATTLE REPORTS & MULTI-FORMAT REPORTING
  // =========================================================================
  const CHRONICLE_REPORT_FORMATS_V220 = [
    {
      id: 'WAR_DISPATCH',
      icon: '🎙️',
      shortBadge: 'ผู้สื่อข่าวสงคราม',
      label: '🎙️ รายงานผู้สื่อข่าวสงครามภาคสนาม (War Correspondent Dispatch)',
      classification: 'FLASH FRONT-LINE DISPATCH • รายงานสดจากแนวรบ',
      colorCls: 'bg-rose-500/20 text-rose-300 border-rose-500/40',
      desc: 'เกาะติดบรรยากาศสมรภูมิ เสียงปืนใหญ่ ชีวิตทหารในสนามเพลาะ และชะตากรรมพลเรือนในเมืองแนวหน้า'
    },
    {
      id: 'BATTLE_AAR',
      icon: '⚔️',
      shortBadge: 'สรุปยุทธการ AAR',
      label: '⚔️ แฟ้มสรุปยุทธการหลังการรบเชิงลึก (After-Action Tactical Report)',
      classification: 'MILITARY COMMAND AAR • แฟ้มยุทธการกองบัญชาการสูงสุด',
      colorCls: 'bg-red-500/20 text-red-300 border-red-500/40',
      desc: 'ผ่าแผนการรบ 4 ระยะ ชั่วโมงต่อชั่วโมง เปรียบเทียบแม่ทัพ กำลังพล ยุทโธปกรณ์ และตัวเลขความสูญเสียละเอียด'
    },
    {
      id: 'CABINET_MINUTES',
      icon: '🏛️',
      shortBadge: 'บันทึกห้องประชุม ครม.',
      label: '🏛️ บันทึกหลุดห้องประชุมคณะรัฐมนตรี & สภาความมั่นคง (Cabinet & NSC Minutes)',
      classification: 'CONFIDENTIAL CABINET TRANSCRIPT • บันทึกการประชุมลับทำเนียบรัฐบาล',
      colorCls: 'bg-purple-500/20 text-purple-300 border-purple-500/40',
      desc: 'เปิดเผยการถกเถียงอย่างเผ็ดร้อนระหว่างผู้นำประเทศ รัฐมนตรี และนายพล ก่อนตัดสินใจนโยบายสำคัญ'
    },
    {
      id: 'ECONOMIC_BULLETIN',
      icon: '💹',
      shortBadge: 'แถลงการณ์เศรษฐกิจ',
      label: '💹 รายงานเจาะลึกเศรษฐกิจ ตลาดการเงิน & ปากท้องประชาชน (Economic & Market Pulse)',
      classification: 'CENTRAL BANK & MARKET BULLETIN • รายงานวิเคราะห์เศรษฐกิจมหภาค',
      colorCls: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
      desc: 'วิเคราะห์ค่าเงิน อัตราดอกเบี้ย เงินเฟ้อ พันธบัตรรัฐบาล ทุนสำรอง FX และผลกระทบต่อค่าครองชีพประชาชน'
    },
    {
      id: 'SHADOW_INTEL_DOSSIER',
      icon: '🕵️',
      shortBadge: 'แฟ้มลับข่าวกรอง',
      label: '🕵️ แฟ้มลับข่าวกรอง & ปฏิบัติการสงครามเงา (Shadow Intelligence Dossier)',
      classification: 'TOP SECRET // EYES ONLY • แฟ้มลับสำนักข่าวกรองแห่งชาติ',
      colorCls: 'bg-fuchsia-500/20 text-fuchsia-300 border-fuchsia-500/40',
      desc: 'เจาะลึกเครือข่ายสายลับ การจารกรรมไซเบอร์ สงครามตัวแทน และแผนโค่นล้มทางการเมืองเบื้องหลัง'
    },
    {
      id: 'METROPOLIS_PULSE',
      icon: '🌆',
      shortBadge: 'วิถีมหานคร/ท้องถิ่น',
      label: '🌆 บันทึกวิถีมหานคร เสียงสะท้อนประชาชน & สภาท้องถิ่น (Metropolis & Regional Pulse)',
      classification: 'METROPOLITAN FIELD REPORT • รายงานสภาวะเมืองและสภาท้องถิ่น',
      colorCls: 'bg-teal-500/20 text-teal-300 border-teal-500/40',
      desc: 'ส่องชีวิตผู้คนในเมืองยุทธศาสตร์ บทบาทผู้ว่าราชการมหานคร กระแสเรียกร้องกระจายอำนาจ และเศรษฐกิจระดับเมือง'
    },
    {
      id: 'DIPLOMATIC_CABLE',
      icon: '📨',
      shortBadge: 'โทรเลขลับการทูต',
      label: '📨 โทรเลขลับทางการทูต & เบื้องหลังดีลพันธมิตร (Classified Diplomatic Cable)',
      classification: 'DIPLOMATIC CABLE // RESTRICTED • โทรเลขลับกระทรวงการต่างประเทศ',
      colorCls: 'bg-indigo-500/20 text-indigo-300 border-indigo-500/40',
      desc: 'เปิดโปงการเจรจาหลังม่านในกลุ่มพันธมิตร แนวร่วมต่อต้านมหาอำนาจ และสัญญาณเตือนวิกฤตข้ามพรมแดน'
    },
    {
      id: 'HISTORICAL_ANNALS',
      icon: '📜',
      shortBadge: 'พงศาวดารยุคสมัย',
      label: '📜 บันทึกพงศาวดารหลวง & วิเคราะห์จุดเปลี่ยนยุคสมัย (Grand Historical Annals)',
      classification: 'ROYAL CHRONICLE ARCHIVE • จดหมายเหตุพงศาวดารโลก',
      colorCls: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
      desc: 'เรียบเรียงเหตุการณ์ด้วยสำนวนพงศาวดารสุดเข้มข้น บันทึกการรุ่งเรืองและเสื่อมถอยของรัฐและผู้นำ'
    },
    {
      id: 'SUMMIT_COMMUNIQUE',
      icon: '🕊️',
      shortBadge: 'แถลงการณ์ซัมมิต',
      label: '🕊️ แถลงการณ์ร่วมและเบื้องหลังโต๊ะเจรจาซัมมิต (Summit Communiqué & Backchannel Brief)',
      classification: 'SUMMIT JOINT COMMUNIQUÉ • แถลงการณ์ร่วมและบันทึกโต๊ะเจรจาสุดยอด',
      colorCls: 'bg-sky-500/20 text-sky-300 border-sky-500/40',
      desc: 'เจาะลึกการต่อรองรายข้อบนโต๊ะเจรจาสันติภาพ ท่าทีผู้แทนเจรจา ความพยายามล้มโต๊ะของสายเหยี่ยว และผลผูกพันตามสนธิสัญญา'
    },
    {
      id: 'TRADE_WAR_BRIEF',
      icon: '⚔️',
      shortBadge: 'สรุปสงครามการค้า',
      label: '⚔️ สรุปสงครามการค้าและผลกระทบรายอุตสาหกรรม (Trade War & Sanction Escalation Brief)',
      classification: 'ECONOMIC WARFARE SITREP • รายงานวิเคราะห์สงครามการค้าและคว่ำบาตร',
      colorCls: 'bg-orange-500/20 text-orange-300 border-orange-500/40',
      desc: 'ผ่าบันไดความรุนแรง 5 ระดับของกำแพงภาษี การควบคุมส่งออกชิป แหล่งหลบเลี่ยงคว่ำบาตร และความเสียหายต่อ GDP/เงินเฟ้อ'
    },
    {
      id: 'REFUGEE_FIELD_REPORT',
      icon: '🚸',
      shortBadge: 'รายงานผู้ลี้ภัยชายแดน',
      label: '🚸 รายงานภาคสนามผู้ลี้ภัยชายแดนและวิกฤตมนุษยธรรม (Refugee & Border Crisis Field Report)',
      classification: 'HUMANITARIAN FIELD DISPATCH • รายงานภาคสนามวิกฤตผู้ลี้ภัยและพรมแดน',
      colorCls: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40',
      desc: 'เกาะติดคลื่นผู้อพยพหนีภัยสงคราม ชะตากรรมผู้ลี้ภัยตกค้างที่ด่านชายแดน แรงกดดันต่อเมืองเจ้าบ้าน และกระแสการเมืองต่อต้านผู้อพยพ'
    },
    {
      id: 'LEGISLATIVE_HANSARD',
      icon: '⚖️',
      shortBadge: 'บันทึกสภา/กฎหมาย',
      label: '⚖️ บันทึกสภานิติบัญญัติ ศึกชิงกฎหมาย & นโยบายเบื้องหลัง (Legislative Hansard & Policy Intrigue)',
      classification: 'PARLIAMENTARY & REGIME DOSSIER • บันทึกลับสภานิติบัญญัติและกลุ่มผลประโยชน์',
      colorCls: 'bg-violet-500/20 text-violet-300 border-violet-500/40',
      desc: 'เปิดโปงผู้ได้ประโยชน์-ผู้เสียประโยชน์จากกฎหมายและนโยบายใหม่ ขบวนการล็อบบี้หลังม่าน และการตอบโต้ของนายพล/กลุ่มทุน/มหาอำนาจ'
    },
    {
      id: 'DISASTER_SITREP',
      icon: '🌪️',
      shortBadge: 'รายงานภัยพิบัติ',
      label: '🌪️ รายงานสถานการณ์ภัยพิบัติและความช่วยเหลือ (Disaster Sitrep & Humanitarian Response)',
      classification: 'NATIONAL EMERGENCY SITREP • รายงานศูนย์บัญชาการภัยพิบัติแห่งชาติ',
      colorCls: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
      desc: 'ติดตามระยะภัยพิบัติ ตัวเลขผู้เสียชีวิต/ไร้ที่อยู่อาศัย คะแนนการตอบสนองของรัฐบาล ความช่วยเหลือนานาชาติ และความคืบหน้าการฟื้นฟู'
    },
    {
      id: 'SCANDAL_EXPOSE',
      icon: '📰',
      shortBadge: 'สกู๊ปเปิดโปงคดีฉาว',
      label: '📰 สกู๊ปเปิดโปงและเส้นทางคดี (Investigative Scandal Exposé & Trial Dossier)',
      classification: 'INVESTIGATIVE EXPOSÉ // JUDICIAL FILE • สกู๊ปสืบสวนพิเศษและสำนวนไต่สวน',
      colorCls: 'bg-rose-500/20 text-rose-300 border-rose-500/40',
      desc: 'เจาะลึกผู้เปิดโปง หลักฐานมัดตัว ความพยายามปกปิดของฝ่ายมีอำนาจ การไต่สวนในสภา และคำพิพากษาชี้ชะตาผู้นำ'
    },
    {
      id: 'SHADOW_OPS_FILE',
      icon: '🕵️',
      shortBadge: 'แฟ้มแปรพักตร์/ลอบสังหาร',
      label: '🕵️ แฟ้มปฏิบัติการลับ: แปรพักตร์และลอบสังหาร (Shadow Ops: Defections & Assassinations)',
      classification: 'BLACK OPS // COUNTER-INTEL FILE • แฟ้มปฏิบัติการเงาและการล่าตัวผู้แปรพักตร์',
      colorCls: 'bg-fuchsia-500/20 text-fuchsia-300 border-fuchsia-500/40',
      desc: 'เปิดแฟ้มลับเจ้าหน้าที่ระดับสูงแปรพักตร์พร้อมความลับสุดยอด แผนลอบสังหารข้ามชาติ การจัดฉากป้ายสี และการกวาดล้างหลังม่าน'
    },
    {
      id: 'ROYAL_COURT_CHRONICLE',
      icon: '👑',
      shortBadge: 'พงศาวดารราชสำนัก',
      label: '👑 พงศาวดารราชสำนักและตระกูล (Royal Court & Dynastic Chronicle)',
      classification: 'ROYAL COURT & DYNASTIC ARCHIVE • พงศาวดารราชสำนักและเครือข่ายสายเลือด',
      colorCls: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
      desc: 'เจาะลึกสายเลือดตระกูลใหญ่ ลำดับการสืบราชสมบัติ การสมรสทางการเมือง ความแค้นระหว่างตระกูล และวิกฤตชิงบัลลังก์'
    },
    {
      id: 'REFERENDUM_SPECIAL',
      icon: '🗳️',
      shortBadge: 'รายงานพิเศษประชามติ',
      label: '🗳️ รายงานพิเศษประชามติ (Referendum Special Dispatch)',
      classification: 'PLEBISCITE SPECIAL REPORT • รายงานพิเศษศึกประชามติชี้ชะตา',
      colorCls: 'bg-sky-500/20 text-sky-300 border-sky-500/40',
      desc: 'เกาะติดบรรยากาศการรณรงค์ประชามติ ผลโพลสำรวจความคิดเห็น ความชอบธรรมทางกฎหมาย และผลสะเทือนหลังปิดหีบ'
    },
    {
      id: 'INSURGENCY_BRIEF',
      icon: '🔥',
      shortBadge: 'แฟ้มขบวนการ/ก่อการร้าย',
      label: '🔥 สรุปแฟ้มขบวนการแบ่งแยกดินแดนและการก่อการร้าย (Insurgency & Counter-Terror Brief)',
      classification: 'COUNTER-INSURGENCY & TERROR BRIEF • สรุปแฟ้มขบวนการใต้ดินและก่อการร้าย',
      colorCls: 'bg-rose-500/20 text-rose-300 border-rose-500/40',
      desc: 'วิเคราะห์ความเข้มแข็งขบวนการแบ่งแยกดินแดน ท่าทีรัฐบาล ผู้สนับสนุนต่างชาติ ดัชนีภัยก่อการร้าย และสมดุลรัฐความมั่นคง'
    }
  ];

  const CATEGORY_META_V220 = {
    BATTLE: { subBadge: '⚔️ สมรภูมิรบ', labelTh: 'ยุทธการและการปะทะในสมรภูมิ', classification: 'FLASH COMBAT SITREP • รายงานยุทธการแนวหน้า', isCombat: true },
    WAR: { subBadge: '🔥 สงครามใหญ่', labelTh: 'การประกาศและยกระดับสงคราม', classification: 'STRATEGIC WAR DIRECTIVE • แถลงการณ์ภาวะสงคราม', isCombat: true },
    CARRIER_OPS: { subBadge: '⚓ กองเรือ CSG', labelTh: 'ปฏิบัติการกองเรือบรรทุกเครื่องบิน', classification: 'NAVAL STRIKE LOG • บันทึกยุทธการทางทะเล', isCombat: true },
    THEATER_COMMAND: { subBadge: '🎖️ กองกำลังผสม', labelTh: 'กองบัญชาการกองกำลังผสมพหุชาติ', classification: 'ALLIED THEATER DIRECTIVE • คำสั่งกองกำลังผสม', isCombat: true },
    WAR_DISPATCH: { subBadge: '🎙️ สนามเพลาะ', labelTh: 'รายงานผู้สื่อข่าวสงครามภาคสนาม', classification: 'FRONT-LINE PRESS DISPATCH • รายงานสดจากสมรภูมิ', isCombat: true },
    BATTLE_AAR: { subBadge: '📋 สรุปผลรบ AAR', labelTh: 'แฟ้มสรุปยุทธการหลังการรบเชิงลึก', classification: 'AFTER-ACTION REPORT (AAR) • แฟ้มสรุปผลการรบ', isCombat: true },
    MILITARY: { subBadge: '🪖 ความมั่นคง', labelTh: 'ความเคลื่อนไหวทางทหารและกำลังรบ', classification: 'DEFENSE READINESS BRIEF • รายงานความเคลื่อนไหวทางทหาร', isCombat: false },
    OCCUPATION: { subBadge: '🏴 เขตยึดครอง', labelTh: 'การปกครองเขตยึดครองและขบวนการต่อต้าน', classification: 'OCCUPATION AUTHORITY LOG • รายงานเขตปกครองทหาร', isCombat: false },
    DIPLOMACY: { subBadge: '🤝 การทูต', labelTh: 'ความสัมพันธ์ระหว่างประเทศและการทูต', classification: 'DIPLOMATIC DISPATCH • บันทึกทางการทูต', isCombat: false },
    DIPLOMATIC_CABLE: { subBadge: '📨 โทรเลขลับ', labelTh: 'โทรเลขลับทางการทูตและดีลพันธมิตร', classification: 'CLASSIFIED EMBASSY CABLE • โทรเลขลับสถานทูต', isCombat: false },
    ALLIANCE: { subBadge: '🛡️ พันธมิตร', labelTh: 'ปฏิบัติการและมติกลุ่มพันธมิตร', classification: 'ALLIANCE COUNCIL COMMUNIQUÉ • แถลงการณ์กลุ่มพันธมิตร', isCombat: false },
    RESISTANCE_COALITION: { subBadge: '⚡ แนวร่วมต้าน', labelTh: 'แนวร่วมพันธมิตรต่อต้านมหาอำนาจ', classification: 'COALITION RESISTANCEPACT • บันทึกแนวร่วมต่อต้าน', isCombat: false },
    PROXY_WAR: { subBadge: '🕵️ สงครามตัวแทน', labelTh: 'ปฏิบัติการสงครามตัวแทนและหนุนหลัง', classification: 'COVERT PROXY BRIEF • แฟ้มปฏิบัติการสงครามตัวแทน', isCombat: false },
    ARMS_TRADE: { subBadge: '📦 ค้าอาวุธ', labelTh: 'ข้อตกลงซื้อขายและส่งมอบยุทโธปกรณ์', classification: 'DEFENSE EXPORT REGISTRY • ทะเบียนส่งมอบอาวุธข้ามชาติ', isCombat: false },
    POLITICAL: { subBadge: '🏛️ การเมือง', labelTh: 'สถานการณ์การเมืองและเสถียรภาพรัฐบาล', classification: 'DOMESTIC POLITICAL BRIEF • รายงานสถานการณ์การเมือง', isCombat: false },
    CABINET_MINUTES: { subBadge: '🎙️ ประชุม ครม.', labelTh: 'บันทึกหลุดห้องประชุมคณะรัฐมนตรี', classification: 'EYES ONLY CABINET MINUTES • บันทึกลับห้องประชุม ครม.', isCombat: false },
    PARLIAMENT: { subBadge: '⚖️ มติรัฐสภา', labelTh: 'การประชุมและลงมติรัฐสภาแห่งชาติ', classification: 'PARLIAMENTARY HANSARD • บันทึกการประชุมรัฐสภา', isCombat: false },
    COUP: { subBadge: '🪖 รัฐประหาร', labelTh: 'การยึดอำนาจและคณะรัฐประหาร', classification: 'EMERGENCY MARTIAL DECREE • แถลงการณ์สถานการณ์ฉุกเฉิน', isCombat: false },
    REBELLION: { subBadge: '🔥 กบฏ/แยกดินแดน', labelTh: 'การลุกฮือติดอาวุธและกบฏแบ่งแยกดินแดน', classification: 'INSURGENCY ALERT • รายงานวิกฤตกบฏและความมั่นคง', isCombat: false },
    UNREST: { subBadge: '📢 ม็อบ/ประท้วง', labelTh: 'การชุมนุมประท้วงและแรงกดดันทางสังคม', classification: 'INTERNAL SECURITY SITREP • รายงานความสงบเรียบร้อยภายใน', isCombat: false },
    REGIONAL_ELECTION: { subBadge: '🗳️ เลือกตั้งผู้ว่าฯ', labelTh: 'การเลือกตั้งผู้ว่าราชการมหานครและสภาท้องถิ่น', classification: 'GUBERNATORIAL ELECTION COMMISSION • รายงานผลเลือกตั้งท้องถิ่น', isCombat: false },
    METROPOLIS_PULSE: { subBadge: '🌆 วิถีมหานคร', labelTh: 'กระแสสังคมและเสียงสะท้อนจากมหานคร', classification: 'METROPOLITAN PULSE REPORT • รายงานบรรยากาศมหานคร', isCombat: false },
    CITY: { subBadge: '🏙️ เมืองยุทธศาสตร์', labelTh: 'ความเคลื่อนไหวระดับเมืองและโครงสร้างพื้นฐาน', classification: 'MUNICIPAL ADMINISTRATION LOG • รายงานบริหารงานเมือง', isCombat: false },
    DEVELOPMENT: { subBadge: '🏗️ พัฒนาเมือง', labelTh: 'การก่อสร้างและยกระดับโครงสร้างพื้นฐาน', classification: 'INFRASTRUCTURE & R&D LOG • รายงานการพัฒนาเมืองและอุตสาหกรรม', isCombat: false },
    FOUNDATION: { subBadge: '🚩 สถาปนารัฐ', labelTh: 'การสถาปนารัฐใหม่และการรวมชาติ', classification: 'HISTORICAL SOVEREIGN PROCLAMATION • ประกาศสถาปนาอธิปไตย', isCombat: false },
    ECONOMIC: { subBadge: '💹 เศรษฐกิจ', labelTh: 'การค้า อุตสาหกรรม และเศรษฐกิจมหภาค', classification: 'ECONOMIC INTELLIGENCE BRIEF • รายงานสภาวะเศรษฐกิจ', isCombat: false },
    ECONOMIC_BULLETIN: { subBadge: '📊 ตลาดการเงิน', labelTh: 'แถลงการณ์ภาวะเศรษฐกิจ ค่าเงิน และปากท้อง', classification: 'GLOBAL MARKET & MONETARY BULLETIN • รายงานพิเศษตลาดการเงิน', isCombat: false },
    CENTRAL_BANK: { subBadge: '🏦 ธนาคารกลาง', labelTh: 'นโยบายการเงินและอัตราดอกเบี้ยธนาคารกลาง', classification: 'MONETARY POLICY STATEMENT • แถลงการณ์คณะกรรมการนโยบายการเงิน', isCombat: false },
    FINANCIAL_WARFARE: { subBadge: '💸 สงครามค่าเงิน', labelTh: 'ปฏิบัติการโจมตีค่าเงินและพันธบัตรระหว่างประเทศ', classification: 'FINANCIAL WARFARE ALERT • เตือนภัยสงครามการเงินข้ามชาติ', isCombat: false },
    SOVEREIGN_DEBT: { subBadge: '📉 หนี้สาธารณะ', labelTh: 'สถานะหนี้สาธารณะและอันดับเครดิตประเทศ', classification: 'SOVEREIGN CREDIT ASSESSMENT • รายงานเครดิตและหนี้สาธารณะ', isCombat: false },
    COMPANY: { subBadge: '🏭 บริษัท/อุตสาหกรรม', labelTh: 'กลุ่มทุนอุตสาหกรรมป้องกันประเทศและเทคโนโลยี', classification: 'CORPORATE DEFENSE BRIEF • รายงานกลุ่มอุตสาหกรรมยุทธศาสตร์', isCombat: false },
    INTEL: { subBadge: '🕵️ สายลับ', labelTh: 'ปฏิบัติการข่าวกรองและจารกรรม', classification: 'CLASSIFIED INTEL REPORT • แฟ้มปฏิบัติการสายลับ', isCombat: false },
    SHADOW_INTEL_DOSSIER: { subBadge: '🕶️ สงครามเงา', labelTh: 'แฟ้มลับข่าวกรองและปฏิบัติการเงา', classification: 'TOP SECRET SHADOW DOSSIER • แฟ้มลับสุดยอดปฏิบัติการเงา', isCombat: false },
    STORY_HIGHLIGHT: { subBadge: '🌟 จุดเปลี่ยนสำคัญ', labelTh: 'เหตุการณ์ไฮไลต์เปลี่ยนหน้าประวัติศาสตร์', classification: 'HISTORICAL MILESTONE ARCHIVE • บันทึกเหตุการณ์สำคัญระดับโลก', isCombat: false },
    HISTORICAL_ANNALS: { subBadge: '📜 พงศาวดารหลวง', labelTh: 'บันทึกพงศาวดารและบทวิเคราะห์ยุคสมัย', classification: 'GRAND HISTORICAL ANNALS • จดหมายเหตุพงศาวดารฉบับสมบูรณ์', isCombat: false },
    DIGEST: { subBadge: '📖 สรุปประจำปี', labelTh: 'สรุปพงศาวดารและดุลอำนาจประจำปี', classification: 'ANNUAL WORLD CHRONICLE DIGEST • สรุปพงศาวดารประจำปี', isCombat: false },
    WHAT_IF: { subBadge: '🔬 What-If', labelTh: 'ผลการจำลองฉากทัศน์ประวัติศาสตร์ทางเลือก', classification: 'ALTERNATE HISTORY SIMULATION • บันทึกการทดลอง What-If', isCombat: false },
    PERSON: { subBadge: '👤 บุคคลสำคัญ', labelTh: 'ความเคลื่อนไหวและชะตากรรมบุคคลสำคัญ', classification: 'VIP BIOGRAPHICAL LOG • บันทึกประวัติบุคคลสำคัญ', isCombat: false },
    LIFECYCLE: { subBadge: '⏳ วัฏจักรชีวิต', labelTh: 'การสืบทอดตำแหน่งและวัฏจักรชีวิตผู้นำ', classification: 'INSTITUTIONAL SUCCESSION LOG • บันทึกการผลัดใบผู้นำ', isCombat: false },
    DISASTER: { subBadge: '🌪️ ภัยพิบัติ', labelTh: 'ภัยพิบัติทางธรรมชาติและภาวะฉุกเฉิน', classification: 'NATIONAL EMERGENCY DISPATCH • รายงานภัยพิบัติฉุกเฉิน', isCombat: false },
    SUMMIT: { subBadge: '🕊️ โต๊ะซัมมิต', labelTh: 'การประชุมสุดยอดและโต๊ะเจรจาสันติภาพ', classification: 'INTERNATIONAL SUMMIT DISPATCH • รายงานโต๊ะเจรจาสุดยอด', isCombat: false },
    TREATY: { subBadge: '📜 สนธิสัญญา', labelTh: 'การลงนาม บังคับใช้ และละเมิดสนธิสัญญาระหว่างประเทศ', classification: 'TREATY REGISTRY & COMPLIANCE • ทะเบียนสนธิสัญญาโลก', isCombat: false },
    STATE_VISIT: { subBadge: '🛬 เยือนสันถวไมตรี', labelTh: 'การเยือนระดับประมุขแห่งรัฐและข้อตกลงทวิภาคี', classification: 'STATE VISIT PROTOCOL • บันทึกการเยือนระดับผู้นำ', isCombat: false },
    TRADE_WAR: { subBadge: '⚔️ สงครามการค้า', labelTh: 'กำแพงภาษี การคว่ำบาตรเทคโนโลยี และสงครามการค้า', classification: 'TRADE WAR & SANCTIONS ALERT • รายงานสงครามการค้าและคว่ำบาตร', isCombat: false },
    MIGRATION: { subBadge: '🚸 ผู้ลี้ภัย/อพยพ', labelTh: 'คลื่นผู้ลี้ภัย วิกฤตชายแดน และการย้ายถิ่นฐานข้ามชาติ', classification: 'HUMANITARIAN & MIGRATION SITREP • รายงานคลื่นผู้ลี้ภัยและประชากร', isCombat: false },
    LEGISLATION: { subBadge: '⚖️ ร่างกฎหมาย', labelTh: 'การพิจารณาร่าง พ.ร.บ. ผู้ได้/เสียประโยชน์ และการผ่านกฎหมาย', classification: 'LEGISLATIVE PARLIAMENTARY ACT • บันทึกสภานิติบัญญัติและกฎหมาย', isCombat: false },
    EXECUTIVE_POLICY: { subBadge: '🏛️ นโยบายรัฐบาล', labelTh: 'คำสั่งฝ่ายบริหาร นโยบายเร่งด่วน และนโยบายต่างประเทศ', classification: 'EXECUTIVE DECREE & FOREIGN POLICY • แถลงการณ์นโยบายรัฐบาลและคำสั่งฝ่ายบริหาร', isCombat: false },
    RETALIATION: { subBadge: '🔥 ตอบโต้/ชิงระบอบ', labelTh: 'ปฏิกิริยาตอบโต้ของผู้เสียผลประโยชน์และการชิงไหวชิงพริบเปลี่ยนระบอบ', classification: 'POLITICAL RETALIATION & REGIME STRUGGLE • รายงานการตอบโต้และศึกชิงระบอบ', isCombat: false },
    SUMMIT_COMMUNIQUE: { subBadge: '🕊️ แถลงการณ์ซัมมิต', labelTh: 'แถลงการณ์ร่วมและเบื้องหลังโต๊ะเจรจาซัมมิต', classification: 'SUMMIT JOINT COMMUNIQUÉ • แถลงการณ์ร่วมโต๊ะเจรจา', isCombat: false },
    TRADE_WAR_BRIEF: { subBadge: '📦 สรุปสงครามการค้า', labelTh: 'สรุปสงครามการค้าและผลกระทบรายอุตสาหกรรม', classification: 'ECONOMIC WARFARE SITREP • รายงานสงครามการค้า', isCombat: false },
    REFUGEE_FIELD_REPORT: { subBadge: '⛺ รายงานผู้ลี้ภัย', labelTh: 'รายงานภาคสนามผู้ลี้ภัยชายแดนและวิกฤตมนุษยธรรม', classification: 'HUMANITARIAN FIELD DISPATCH • รายงานภาคสนามผู้ลี้ภัย', isCombat: false },
    LEGISLATIVE_HANSARD: { subBadge: '📜 บันทึกสภา/ล็อบบี้', labelTh: 'บันทึกสภานิติบัญญัติ ศึกชิงกฎหมาย และนโยบายเบื้องหลัง', classification: 'PARLIAMENTARY & REGIME DOSSIER • บันทึกลับสภานิติบัญญัติ', isCombat: false },
    DISASTER_AID: { subBadge: '🚑 ช่วยเหลือภัยพิบัติ', labelTh: 'ความช่วยเหลือมนุษยธรรมและการทูตภัยพิบัติ', classification: 'HUMANITARIAN AID & DIPLOMACY • รายงานความช่วยเหลือภัยพิบัติระหว่างประเทศ', isCombat: false },
    SCANDAL: { subBadge: '📰 เรื่องอื้อฉาว', labelTh: 'ข่าวฉาวการเมือง การทุจริต และการรั่วไหลของข้อมูลลับ', classification: 'PUBLIC INTEGRITY & SCANDAL ALERT • รายงานข่าวฉาวและการเปิดโปง', isCombat: false },
    TRIAL: { subBadge: '⚖️ ไต่สวน/คำพิพากษา', labelTh: 'การไต่สวนของสภาและคำพิพากษาคดีสำคัญ', classification: 'JUDICIAL & PARLIAMENTARY TRIBUNAL • บันทึกการไต่สวนและคำพิพากษา', isCombat: false },
    DEFECTION: { subBadge: '🕵️ แปรพักตร์', labelTh: 'การแปรพักตร์และการลี้ภัยของเจ้าหน้าที่ระดับสูง', classification: 'COUNTER-INTELLIGENCE DEFECTION ALERT • รายงานการแปรพักตร์ข้ามพรมแดน', isCombat: false },
    ASSASSINATION: { subBadge: '🗡️ ลอบสังหาร', labelTh: 'แผนลอบสังหารและปฏิบัติการสังหารบุคคลสำคัญ', classification: 'SPECIAL OPERATIONS & ASSASSINATION BRIEF • รายงานเหตุลอบสังหารและความมั่นคง', isCombat: false },
    DISASTER_SITREP: { subBadge: '🌪️ สรุปภัยพิบัติ', labelTh: 'รายงานสถานการณ์ภัยพิบัติและความช่วยเหลือ', classification: 'NATIONAL EMERGENCY SITREP • รายงานศูนย์บัญชาการภัยพิบัติ', isCombat: false },
    SCANDAL_EXPOSE: { subBadge: '📰 สกู๊ปคดีฉาว', labelTh: 'สกู๊ปเปิดโปงและเส้นทางคดี', classification: 'INVESTIGATIVE EXPOSÉ • สกู๊ปสืบสวนและสำนวนคดี', isCombat: false },
    SHADOW_OPS_FILE: { subBadge: '🕵️ แฟ้มปฏิบัติการเงา', labelTh: 'แฟ้มปฏิบัติการลับ: แปรพักตร์และลอบสังหาร', classification: 'BLACK OPS DOSSIER • แฟ้มลับแปรพักตร์และลอบสังหาร', isCombat: false },
    DYNASTY: { subBadge: '👑 ราชวงศ์/ตระกูล', labelTh: 'พงศาวดารตระกูล สายเลือด และการสืบสันตติวงศ์', classification: 'ROYAL & DYNASTIC ANNALS • บันทึกราชสำนักและเครือข่ายตระกูล', isCombat: false },
    REFERENDUM: { subBadge: '🗳️ ประชามติ', labelTh: 'การลงประชามติและการตัดสินใจของมหาชน', classification: 'NATIONAL & REGIONAL PLEBISCITE • รายงานผลการลงประชามติ', isCombat: false },
    SEPARATISM: { subBadge: '🚩 แบ่งแยกดินแดน', labelTh: 'ขบวนการปกครองตนเองและการลุกฮือแบ่งแยกดินแดน', classification: 'SEPARATIST & AUTONOMY SITREP • รายงานขบวนการแบ่งแยกดินแดน', isCombat: false },
    TERROR: { subBadge: '💣 ก่อการร้าย', labelTh: 'เหตุวินาศกรรม ก่อการร้าย และความมั่นคงภายใน', classification: 'COUNTER-TERRORISM FLASH ALERT • แจ้งเตือนเหตุวินาศกรรมและความมั่นคง', isCombat: false },
    ROYAL_COURT_CHRONICLE: { subBadge: '👑 พงศาวดารราชสำนัก', labelTh: 'พงศาวดารราชสำนักและตระกูล', classification: 'ROYAL COURT & DYNASTIC ARCHIVE • พงศาวดารราชสำนักและตระกูล', isCombat: false },
    REFERENDUM_SPECIAL: { subBadge: '🗳️ รายงานประชามติ', labelTh: 'รายงานพิเศษประชามติ', classification: 'PLEBISCITE SPECIAL REPORT • รายงานพิเศษประชามติ', isCombat: false },
    INSURGENCY_BRIEF: { subBadge: '🔥 แฟ้มขบวนการ/ก่อการร้าย', labelTh: 'สรุปแฟ้มขบวนการแบ่งแยกดินแดนและการก่อการร้าย', classification: 'COUNTER-INSURGENCY & TERROR BRIEF • สรุปแฟ้มขบวนการแบ่งแยกดินแดนและการก่อการร้าย', isCombat: false }
  };

  function getLeaderAndKeyNpcsOfStateV220(world, stateId) {
    const st = world && stateId && world.states ? world.states[stateId] : null;
    if (!st) return { head: null, pm: null, commander: null, cbGov: null, fm: null };
    const pos = st.positions || {};
    const head = pos.HEAD_OF_STATE ? world.npcs[pos.HEAD_OF_STATE] : null;
    const pm = pos.PRIME_MINISTER ? world.npcs[pos.PRIME_MINISTER] : null;
    const commander = pos.SUPREME_COMMANDER ? world.npcs[pos.SUPREME_COMMANDER] : (pos.ARMY_COMMANDER ? world.npcs[pos.ARMY_COMMANDER] : null);
    const cbGov = (st.centralBank && st.centralBank.governorId && world.npcs[st.centralBank.governorId]) || (pos.CENTRAL_BANK_GOVERNOR ? world.npcs[pos.CENTRAL_BANK_GOVERNOR] : null);
    const fm = pos.FOREIGN_MINISTER ? world.npcs[pos.FOREIGN_MINISTER] : null;
    return { head: head || pm, pm: pm || head, commander, cbGov, fm };
  }

  function extractStatesFromTextV220(world, text, primaryStateId = null) {
    const found = [];
    if (primaryStateId && world.states && world.states[primaryStateId]) {
      found.push(world.states[primaryStateId]);
      return found;
    }
    if (!text || !world || !world.states) return found;
    for (const k in world.states) {
      const s = world.states[k];
      if (!s) continue;
      const thName = s._thNameClean || (s._thNameClean = s.name.split(' (')[0].trim());
      if ((thName.length >= 3 && text.includes(thName)) || (s.shortName && s.shortName.length >= 3 && text.includes(s.shortName)) || text.includes(s.name)) {
        found.push(s);
        if (found.length >= 2) break;
      }
    }
    return found;
  }

  function extractCityFromTextV220(world, text, cityId = null, stateId = null) {
    if (cityId && world.cities && world.cities[cityId]) return world.cities[cityId];
    if (!world || !world.cities) return null;
    if (stateId && world.states && world.states[stateId]) {
      const st = world.states[stateId];
      const stCityIds = st.cities || [];
      if (text) {
        for (let i = 0; i < stCityIds.length; i++) {
          const c = world.cities[stCityIds[i]];
          if (!c) continue;
          const thC = c._thNameClean || (c._thNameClean = c.name.split(' (')[0].trim());
          if ((thC.length >= 3 && text.includes(thC)) || text.includes(c.name)) return c;
        }
      }
      for (let i = 0; i < stCityIds.length; i++) {
        const c = world.cities[stCityIds[i]];
        if (c && c.isCapital) return c;
      }
      if (stCityIds[0] && world.cities[stCityIds[0]]) return world.cities[stCityIds[0]];
    }
    if (text) {
      for (const k in world.cities) {
        const c = world.cities[k];
        if (!c) continue;
        const thC = c._thNameClean || (c._thNameClean = c.name.split(' (')[0].trim());
        if ((thC.length >= 3 && text.includes(thC)) || text.includes(c.name)) return c;
      }
    }
    return null;
  }

  function enrichChronicleEventV220(world, ev) {
    if (!world || !ev || ev._v220Enriched) return ev;
    ev._v220Enriched = true;
    if (!ev.id) {
      world._chronSeq = (world._chronSeq || 0) + 1;
      ev.id = `CHRON_${ev.tick || 0}_${world._chronSeq}`;
    }
    const raw = String(ev.rawText || ev.text || '').trim();
    ev.rawText = raw;

    const cat = String(ev.category || 'WORLD').toUpperCase();
    const meta = CATEGORY_META_V220[cat] || {
      subBadge: `📌 ${cat}`,
      labelTh: 'รายงานเหตุการณ์และบันทึกพงศาวดาร',
      classification: 'WORLD CHRONICLE RECORD • บันทึกเหตุการณ์โลก',
      isCombat: false
    };
    ev.subBadge = ev.subBadge || meta.subBadge;
    ev.categoryLabelTh = ev.categoryLabelTh || meta.labelTh;
    ev.classification = ev.classification || meta.classification;
    ev.isCombatReport = !!(meta.isCombat || ev.battleId || ev.warId);

    const matchedStates = extractStatesFromTextV220(world, raw, ev.stateId);
    const stA = matchedStates[0] || (ev.stateId && world.states ? world.states[ev.stateId] : null);
    const stB = matchedStates[1] || (ev.targetStateId && world.states ? world.states[ev.targetStateId] : null);
    if (!ev.stateId && stA) ev.stateId = stA.id;
    if (!ev.secondStateId && stB) ev.secondStateId = stB.id;

    const city = extractCityFromTextV220(world, raw, ev.cityId, stA ? stA.id : null);
    if (!ev.cityId && city) ev.cityId = city.id;

    // If this is a combat/war event and doesn't yet have warId/battleId linked, resolve active war & battle automatically!
    if ((ev.isCombatReport || (cat === 'MILITARY' && /โจมตี|สมรภูมิ|การรบ|ปะทะ|ขีปนาวุธ|แนวรบ/.test(raw))) && !ev.battleId && stA) {
      ev.isCombatReport = true;
      const activeWar = (ev.warId && (world.wars || []).find((w) => w.id === ev.warId)) || (typeof getWarsOf === 'function' ? getWarsOf(world, stA.id)[0] : null);
      if (activeWar) {
        if (!ev.warId) ev.warId = activeWar.id;
        if ((!activeWar.battleIds || activeWar.battleIds.length === 0) && typeof ensureWarCampaignsAndBattles === 'function') {
          try { ensureWarCampaignsAndBattles(world, activeWar); } catch (e) { recordSuppressedError(world, 'enrichChronicleEventV220.ensureWarCampaignsAndBattles', e); }
        }
        if (activeWar.battleIds && activeWar.battleIds.length > 0 && !ev.battleId && cat !== 'WAR') {
          ev.battleId = activeWar.battleIds[0];
        }
      }
    }
    // If this event references a battle, snapshot the battle so even if old battles are pruned later, the full combat report works forever!
    const bat = ev.battleId && world.battles ? world.battles[ev.battleId] : null;
    if (bat && !ev.battleSnapshot) {
      ev.battleSnapshot = {
        id: bat.id,
        warId: bat.warId,
        warName: bat.warName,
        name: bat.name,
        date: bat.date,
        locationName: bat.locationName,
        locationCityId: bat.locationCityId,
        locationCampId: bat.locationCampId,
        durationHours: bat.durationHours,
        attackerStateId: bat.attackerStateId,
        defenderStateId: bat.defenderStateId,
        attackerCommanderId: bat.attackerCommanderId,
        defenderCommanderId: bat.defenderCommanderId,
        attackerArmyId: bat.attackerArmyId,
        defenderArmyId: bat.defenderArmyId,
        attackerUnitId: bat.attackerUnitId,
        defenderUnitId: bat.defenderUnitId,
        attackerCarrierId: bat.attackerCarrierId,
        defenderCarrierId: bat.defenderCarrierId,
        troopsCommitted: bat.troopsCommitted ? { ...bat.troopsCommitted } : { attacker: 18000, defender: 16500 },
        equipmentCommitted: bat.equipmentCommitted ? { ...bat.equipmentCommitted } : {},
        airSupportSorties: bat.airSupportSorties ? { ...bat.airSupportSorties } : { attacker: 24, defender: 18 },
        navalSupportText: bat.navalSupportText,
        reinforcementText: bat.reinforcementText,
        casualties: bat.casualties ? JSON.parse(JSON.stringify(bat.casualties)) : null,
        equipmentLosses: bat.equipmentLosses ? JSON.parse(JSON.stringify(bat.equipmentLosses)) : null,
        consumption: bat.consumption ? JSON.parse(JSON.stringify(bat.consumption)) : null,
        result: bat.result,
        retreatOrAdvance: bat.retreatOrAdvance,
        territoryChange: bat.territoryChange
      };
    }

    // Build Headline & Detailed Initial Narrative Expansion
    const bracketMatch = raw.match(/^([^\[]*\[[^\]]+\])\s*(.*)$/);
    let headline = '';
    if (bracketMatch) {
      headline = bracketMatch[1].trim();
    } else if (bat) {
      headline = `⚔️ [${bat.name}] ยุทธการปะทะเดือดที่ ${bat.locationName}`;
    } else if (stA && stB) {
      headline = `${meta.subBadge} ความเคลื่อนไหวเชิงยุทธศาสตร์ระหว่าง ${shortNameTh(stA)} และ ${shortNameTh(stB)}`;
    } else if (stA) {
      headline = `${meta.subBadge} รายงานสถานการณ์สำคัญใน ${stA.name.split(' (')[0]}`;
    } else {
      headline = `${meta.subBadge} รายงานสถานการณ์และพงศาวดารโลก`;
    }
    ev.headline = ev.headline || headline;

    // Build extra detailed sentences for the initial report in the feed so every report is rich and informative
    let extraDetail = '';
    const badges = [];

    if (bat) {
      const sAtk = world.states[bat.attackerStateId] || stA;
      const sDef = world.states[bat.defenderStateId] || stB;
      const cmdAtk = bat.attackerCommanderId ? world.npcs[bat.attackerCommanderId] : null;
      const cmdDef = bat.defenderCommanderId ? world.npcs[bat.defenderCommanderId] : null;
      const totKia = (bat.casualties?.attacker?.kia || 0) + (bat.casualties?.defender?.kia || 0);
      const totWounded = (bat.casualties?.attacker?.wounded || 0) + (bat.casualties?.defender?.wounded || 0);
      const totTanks = (bat.equipmentLosses?.attacker?.tanksDestroyed || 0) + (bat.equipmentLosses?.defender?.tanksDestroyed || 0);
      const totAir = (bat.equipmentLosses?.attacker?.aircraftLost || 0) + (bat.equipmentLosses?.defender?.aircraftLost || 0);
      const batAtkTroops = Number(bat.troopsCommitted?.attacker) || 18000;
      const batDefTroops = Number(bat.troopsCommitted?.defender) || 16500;
      extraDetail = `ในการปะทะตลอด ${bat.durationHours} ชั่วโมง กำลังรบฝ่ายรุก (${batAtkTroops.toLocaleString()} นาย, รถถังหลัก ${bat.equipmentCommitted.attackerModel || 'MBT'}, เครื่องบิน ${bat.equipmentCommitted.attackerAirModel || 'Fighter'}) ปะทะกับแนวป้องกันของฝ่ายรับ (${batDefTroops.toLocaleString()} นาย, รถถัง ${bat.equipmentCommitted.defenderModel || 'MBT'}) ท่ามกลางการโจมตีทางอากาศรวม ${(bat.airSupportSorties.attacker || 0) + (bat.airSupportSorties.defender || 0)} เที่ยวบิน และการผลาญกระสุนปืนใหญ่กว่า ${(bat.consumption?.attacker?.ammo || 0) + (bat.consumption?.defender?.ammo || 0)} ตัน (${bat.retreatOrAdvance})`;
      badges.push(
        `⚔️ กำลังพล ${batAtkTroops.toLocaleString()} vs ${batDefTroops.toLocaleString()}`,
        `💥 KIA รวม ${totKia.toLocaleString()} (เจ็บ ${totWounded.toLocaleString()})`,
        `🛡️ รถถังพัง ${totTanks} คัน • บ.ตก ${totAir} ลำ`,
        `🏁 ${bat.result.split(' (')[0]}`
      );
      if (sAtk && sDef) {
        ev.headline = `⚔️ [${bat.name}] ${shortNameTh(sAtk)} ปะทะเดือด ${shortNameTh(sDef)} ณ สมรภูมิ ${bat.locationName.split(' (')[0]}`;
      }
    } else if (cat === 'SUMMIT' || cat === 'TREATY' || cat === 'STATE_VISIT' || cat === 'SUMMIT_COMMUNIQUE') {
      const npcsA = stA ? getLeaderAndKeyNpcsOfStateV220(world, stA.id) : {};
      const npcsB = stB ? getLeaderAndKeyNpcsOfStateV220(world, stB.id) : {};
      const rel = (stA && stB && stA.relations && stA.relations[stB.id]) ? stA.relations[stB.id] : null;
      const leaderAName = npcsA.head ? npcsA.head.name : (stA ? `รัฐบาล${shortNameTh(stA)}` : 'ผู้นำฝ่ายแรก');
      const leaderBName = npcsB.head ? npcsB.head.name : (stB ? `รัฐบาล${shortNameTh(stB)}` : 'ผู้นำฝ่ายที่สอง');
      const trustA = stA && stA.trustV230 !== undefined ? Math.round(stA.trustV230) : 70;
      const trustB = stB && stB.trustV230 !== undefined ? Math.round(stB.trustV230) : 70;
      if (stA && stB) {
        extraDetail = `คณะผู้แทนการทูตของ ${leaderAName} (${shortNameTh(stA)}, ความน่าเชื่อถือ ${trustA}/100) และ ${leaderBName} (${shortNameTh(stB)}, ความน่าเชื่อถือ ${trustB}/100) ประเมินผลได้ผลเสียเชิงยุทธศาสตร์อย่างเข้มข้น ขณะที่ดัชนีความสัมพันธ์ทวิภาคีอยู่ที่ ${rel ? `${rel.score}/100 [${rel.status}]` : 'ระดับเจรจา'} ท่ามกลางสายตาของมหาอำนาจและสื่อมวลชนทั่วโลก`;
        badges.push(
          `🕊️ ${stA.flag || '🏳️'} ${shortNameTh(stA)} ↔ ${stB.flag || '🏳️'} ${shortNameTh(stB)}`,
          `⚖️ ความน่าเชื่อถือ ${trustA} / ${trustB}`,
          rel ? `🤝 สัมพันธ์ ${rel.score}/100 (${rel.status})` : `📜 โต๊ะเจรจาการทูต`
        );
      } else if (stA) {
        extraDetail = `สำนักเลขาธิการคณะรัฐมนตรีของ ${leaderAName} แห่ง ${stA.name} ยืนยันความพร้อมในการใช้กลไกซัมมิตและสนธิสัญญาระหว่างประเทศ (ความน่าเชื่อถือการทูต ${trustA}/100 • เสถียรภาพ ${stA.stability}%)`;
        badges.push(`${stA.flag || '🏳️'} ${shortNameTh(stA)}`, `⚖️ เครดิตการทูต ${trustA}/100`, `🏛️ เสถียรภาพ ${stA.stability}%`);
      }
    } else if (cat === 'TRADE_WAR' || cat === 'TRADE_WAR_BRIEF') {
      const cbA = stA && stA.centralBank ? stA.centralBank : {};
      const cbB = stB && stB.centralBank ? stB.centralBank : {};
      const painB = (stB && typeof sanctionPainV230 === 'function') ? Math.round(sanctionPainV230(world, stB)) : 0;
      if (stA && stB) {
        extraDetail = `ผลจากมาตรการสงครามการค้าระหว่าง ${stA.name} (GDP $${stA.gdpB}B) และ ${stB.name} (GDP $${stB.gdpB}B, แรงกดดันคว่ำบาตร ${painB}/100) ส่งผลสะเทือนต่อห่วงโซ่อุปทานโลก อัตราเงินเฟ้อของ ${shortNameTh(stB)} ขยับสู่ ${cbB.inflationPct ?? 3.2}% และเสถียรภาพค่าเงินอยู่ที่ ${cbB.currencyStability ?? 75}/100`;
        badges.push(
          `⚔️ ${stA.flag || '🏳️'} ${shortNameTh(stA)} ➔ ${stB.flag || '🏳️'} ${shortNameTh(stB)}`,
          `📉 แรงกดดันคว่ำบาตร ${painB}/100`,
          `💹 เงินเฟ้อ ${cbB.inflationPct ?? 3.0}% • ค่าเงิน ${cbB.currencyStability ?? 75}/100`
        );
      } else if (stA) {
        const painA = (typeof sanctionPainV230 === 'function') ? Math.round(sanctionPainV230(world, stA)) : 0;
        extraDetail = `กระทรวงพาณิชย์และธนาคารกลางของ ${stA.name} เร่งประเมินผลกระทบจากมาตรการกีดกันทางการค้า (แรงกดดันคว่ำบาตร ${painA}/100, GDP $${stA.gdpB}B, เงินเฟ้อ ${cbA.inflationPct ?? 2.8}%)`;
        badges.push(`${stA.flag || '🏳️'} ${shortNameTh(stA)}`, `📉 แรงกดดันการค้า ${painA}/100`, `💵 GDP $${stA.gdpB}B`);
      }
    } else if (cat === 'MIGRATION' || cat === 'REFUGEE_FIELD_REPORT') {
      const migA = (stA && stA.migrationV230) ? stA.migrationV230 : { policy: 'QUOTA', hostedM: 0, displacedInternalM: 0, xenophobia: 20, integrationPct: 30 };
      const migB = (stB && stB.migrationV230) ? stB.migrationV230 : null;
      extraDetail = `ข้อมูลสำนักงานข้าหลวงใหญ่ผู้ลี้ภัยระบุว่า ${stA ? stA.name : 'พื้นที่วิกฤต'} มีนโยบายพรมแดนแบบ "${migA.policy}" รองรับผู้ลี้ภัยสะสม ${(migA.hostedM || 0).toFixed(3)} ล้านคน (พลัดถิ่นภายใน ${(migA.displacedInternalM || 0).toFixed(3)} ล้านคน, ดัชนีบูรณาการ ${Math.round(migA.integrationPct || 30)}%, กระแสต่อต้านต่างชาติ ${Math.round(migA.xenophobia || 20)}/100)${migB ? ` ขณะที่ ${shortNameTh(stB)} มีนโยบาย "${migB.policy}" และรับผู้ลี้ภัย ${(migB.hostedM || 0).toFixed(3)} ล้านคน` : ''}`;
      if (stA) {
        badges.push(
          `🚸 ${stA.flag || '🏳️'} ${shortNameTh(stA)} [${migA.policy}]`,
          `⛺ รับผู้ลี้ภัย ${(migA.hostedM || 0).toFixed(2)}M • พลัดถิ่น ${(migA.displacedInternalM || 0).toFixed(2)}M`,
          `📊 บูรณาการ ${Math.round(migA.integrationPct || 30)}% • ต่อต้าน ${Math.round(migA.xenophobia || 20)}%`
        );
      }
    } else if (cat === 'LEGISLATION' || cat === 'EXECUTIVE_POLICY' || cat === 'RETALIATION' || cat === 'LEGISLATIVE_HANSARD') {
      const npcsA = stA ? getLeaderAndKeyNpcsOfStateV220(world, stA.id) : {};
      const parl = (stA && stA.parliament) ? stA.parliament : { coalitionSeats: 280, oppositionSeats: 220 };
      const leaderAName = npcsA.head ? npcsA.head.name : (stA ? `ผู้นำ ${shortNameTh(stA)}` : 'ผู้นำรัฐบาล');
      if (stA) {
        extraDetail = `ภายใต้ระบอบ ${stA.regimeCategory || 'Democracy'} ของ ${stA.name} ที่นำโดย ${leaderAName} (ที่นั่งสภา รัฐบาล ${parl.coalitionSeats} : ฝ่ายค้าน ${parl.oppositionSeats}, เสถียรภาพ ${stA.stability}%, คะแนนนิยม ${stA.approval}%) การผลักดันกฎหมายและนโยบายครั้งนี้สร้างแรงสั่นสะเทือนต่อสมดุลอำนาจระหว่างกองทัพ (อิทธิพล ${Math.round(stA.politicalPressures?.militaryInfluence ?? 45)}%) กลุ่มทุน (${Math.round(stA.politicalPressures?.businessInfluence ?? 55)}%) และภาคประชาชน`;
        badges.push(
          `⚖️ ${stA.flag || '🏳️'} ${shortNameTh(stA)} (${stA.regimeCategory || 'Mixed'})`,
          `🏛️ สภา ${parl.coalitionSeats}:${parl.oppositionSeats} ที่นั่ง`,
          `📊 เสถียรภาพ ${stA.stability}% • นิยม ${stA.approval}%`
        );
      }
    } else if (cat === 'DIPLOMACY' || cat === 'DIPLOMATIC_CABLE' || cat === 'ALLIANCE' || cat === 'RESISTANCE_COALITION' || cat === 'PROXY_WAR' || cat === 'ARMS_TRADE') {
      const npcsA = stA ? getLeaderAndKeyNpcsOfStateV220(world, stA.id) : {};
      const npcsB = stB ? getLeaderAndKeyNpcsOfStateV220(world, stB.id) : {};
      const rel = (stA && stB && stA.relations && stA.relations[stB.id]) ? stA.relations[stB.id] : null;
      const leaderAName = npcsA.head ? npcsA.head.name : (stA ? `รัฐบาล${shortNameTh(stA)}` : 'ผู้นำฝ่ายแรก');
      const leaderBName = npcsB.head ? npcsB.head.name : (stB ? `รัฐบาล${shortNameTh(stB)}` : 'ผู้นำฝ่ายที่สอง');
      if (stA && stB) {
        extraDetail = `แหล่งข่าวการทูตระบุว่าทำเนียบรัฐบาลของ ${leaderAName} (${shortNameTh(stA)}) และ ${leaderBName} (${shortNameTh(stB)}) ได้เรียกประชุมสภาความมั่นคงและทูตประจำภูมิภาคเป็นการด่วน ส่งผลให้ดัชนีความสัมพันธ์ทวิภาคีอยู่ที่ ${rel ? `${rel.score}/100 [${rel.status}]` : 'ระดับเฝ้าระวัง'} ท่ามกลางการจับตามองของชาติพันธมิตรและตลาดการค้าในภูมิภาค`;
        badges.push(
          `${stA.flag || '🏳️'} ${shortNameTh(stA)} ↔ ${stB.flag || '🏳️'} ${shortNameTh(stB)}`,
          rel ? `🤝 ความสัมพันธ์ ${rel.score}/100 (${rel.status})` : `🤝 สถานะการทูตเปลี่ยน`,
          `🏛️ เสถียรภาพ ${stA.stability}% / ${stB.stability}%`
        );
      } else if (stA) {
        extraDetail = `ภายใต้การนำของ ${leaderAName} แห่ง ${stA.name} กระทรวงการต่างประเทศและฝ่ายความมั่นคงได้ปรับยุทธศาสตร์ความร่วมมือระหว่างประเทศ เพื่อเสริมสร้างอำนาจต่อรองทางภูมิรัฐศาสตร์และปกป้องผลประโยชน์ของชาติ (GDP $${stA.gdpB}B • งบคงคลัง $${stA.treasuryB}B)`;
        badges.push(`${stA.flag || '🏳️'} ${shortNameTh(stA)}`, `💵 คงคลัง $${stA.treasuryB}B`, `🏛️ เสถียรภาพ ${stA.stability}%`);
      }
    } else if (cat === 'OCCUPATION' || cat === 'REBELLION' || cat === 'UNREST' || cat === 'COUP') {
      const npcsA = stA ? getLeaderAndKeyNpcsOfStateV220(world, stA.id) : {};
      const cityGov = (city && city.governorId && world.npcs[city.governorId]) ? world.npcs[city.governorId] : null;
      const cityInfo = city ? `ในเขตเมือง ${city.name} (ประชากร ${city.popM || 1.5} ล้านคน, ความปลอดภัย ${city.safety || 75}%, เศรษฐกิจเมือง ${city.economy || 80})` : (stA ? `ในพื้นที่ยุทธศาสตร์ของ ${stA.name}` : '');
      extraDetail = `รายงานภาคสนาม${cityInfo} ระบุว่ากองกำลังรักษาความมั่นคงและฝ่ายปกครอง${cityGov ? `ภายใต้ผู้ว่าฯ ${cityGov.name}` : ''} ต้องยกระดับมาตรการควบคุมพื้นที่ขั้นสูงสุด ขณะที่รัฐบาลกลางของ ${npcsA.head ? npcsA.head.name : (stA ? shortNameTh(stA) : 'รัฐ')} เผชิญแรงกดดันทั้งจากกลุ่มการเมืองภายใน (เสถียรภาพรัฐ ${stA ? stA.stability : 70}%, คะแนนนิยม ${stA ? stA.approval : 65}%) และกระแสวิพากษ์วิจารณ์ในเวทีระหว่างประเทศ`;
      if (stA) badges.push(`${stA.flag || '🏳️'} ${shortNameTh(stA)}`, `🏛️ เสถียรภาพ ${stA.stability}% • นิยม ${stA.approval}%`);
      if (city) badges.push(`🏙️ ${city.name.split(' (')[0]} (ปลอดภัย ${city.safety || 75}%)`);
    } else if (cat === 'CENTRAL_BANK' || cat === 'FINANCIAL_WARFARE' || cat === 'ECONOMIC' || cat === 'SOVEREIGN_DEBT' || cat === 'ECONOMIC_BULLETIN' || cat === 'COMPANY') {
      const cb = stA && stA.centralBank ? stA.centralBank : null;
      const debt = stA && stA.sovereignDebt ? stA.sovereignDebt : null;
      const cbGov = (cb && cb.governorId && world.npcs[cb.governorId]) ? world.npcs[cb.governorId] : null;
      if (stA && cb) {
        extraDetail = `ข้อมูลจาก ${cb.bankName} ${cbGov ? `(นำโดยผู้ว่าการฯ ${cbGov.name})` : ''} ชี้ว่าสกุลเงิน ${cb.currencyCode} เคลื่อนไหวที่ดัชนี ${cb.exchangeRateIndex} จุด โดยมีอัตราดอกเบี้ยนโยบาย ${cb.interestRatePct}% เงินเฟ้อ ${cb.inflationPct}% และทุนสำรองระหว่างประเทศ $${cb.fxReservesB}B (ทองคำสำรอง ${cb.goldTonnes ?? cb.goldReservesTons ?? 0} ตัน${debt ? `, หนี้สาธารณะ ${debt.debtToGdpPct}% ของ GDP เครดิต ${debt.creditRating}` : ''}) ซึ่งส่งผลโดยตรงต่อต้นทุนการนำเข้าพลังงาน งบประมาณกลาโหม และค่าครองชีพของประชาชน`;
        badges.push(
          `🏦 ${cb.currencyCode} ดอกเบี้ย ${cb.interestRatePct}%`,
          `📈 เงินเฟ้อ ${cb.inflationPct}% • FX $${cb.fxReservesB}B`,
          debt ? `📊 หนี้ ${debt.debtToGdpPct}% (${debt.creditRating})` : `💵 GDP $${stA.gdpB}B`
        );
      } else if (stA) {
        extraDetail = `ภาวะเศรษฐกิจของ ${stA.name} ปรับตัวตามวัฏจักรการค้าและห่วงโซ่อุปทานโลก โดยปัจจุบันมีขนาดเศรษฐกิจ GDP $${stA.gdpB}B และงบประมาณคงคลัง $${stA.treasuryB}B`;
        badges.push(`💵 GDP $${stA.gdpB}B`, `🏦 คงคลัง $${stA.treasuryB}B`);
      }
    } else if (cat === 'REGIONAL_ELECTION' || cat === 'METROPOLIS_PULSE' || cat === 'CITY' || cat === 'DEVELOPMENT') {
      const rp = city && city.regionalPolitics ? city.regionalPolitics : null;
      const par = rp && rp.regionalParliament ? rp.regionalParliament : null;
      const cityGov = (city && city.governorId && world.npcs[city.governorId]) ? world.npcs[city.governorId] : null;
      if (city) {
        const rSeatsV220 = par ? (par.rulingSeats ?? par.rulingCoalitionSeats ?? 30) : 30;
        const oSeatsV220 = par ? (par.oppositionSeats ?? 20) : 20;
        const autoDemV220 = (par && par.autonomyDemandPct !== undefined) ? par.autonomyDemandPct : (rp && rp.autonomyDemandPct !== undefined ? rp.autonomyDemandPct : 25);
        extraDetail = `ภายในมหานคร ${city.name} ${cityGov ? `ซึ่งบริหารโดยผู้ว่าราชการ ${cityGov.name} (บารมีระดับชาติ ${rp ? rp.nationalSteppingStoneScore : 60}/100)` : ''} สภาท้องถิ่นมีสัดส่วนที่นั่งฝ่ายบริหาร ${rSeatsV220} ที่นั่ง ต่อฝ่ายค้าน ${oSeatsV220} ที่นั่ง (แรงเรียกร้องกระจายอำนาจ ${autoDemV220}%) โดยมุ่งเน้นการยกระดับโครงสร้างพื้นฐาน (${city.infrastructure || 85}/100) และเศรษฐกิจระดับภูมิภาค`;
        badges.push(
          `🏙️ ${city.name.split(' (')[0]}`,
          cityGov ? `👤 ผู้ว่าฯ ${cityGov.name}` : `🏛️ สภาเมือง`,
          par ? `🗳️ สภาเมือง ${rSeatsV220}:${oSeatsV220}` : `📈 เศรษฐกิจเมือง ${city.economy || 85}`
        );
      }
    } else if (ev.isCombatReport || cat === 'MILITARY') {
      const sAtk = stA;
      const sDef = stB || (sAtk && typeof getWarsOf === 'function' && getWarsOf(world, sAtk.id)[0] ? world.states[getWarsOf(world, sAtk.id)[0].attackerId === sAtk.id ? getWarsOf(world, sAtk.id)[0].defenderId : getWarsOf(world, sAtk.id)[0].attackerId] : null);
      const npcsA = sAtk ? getLeaderAndKeyNpcsOfStateV220(world, sAtk.id) : {};
      const potA = sAtk ? calculateStateCombatPotential(world, sAtk.id) : { totalPower: 0, supplyReadinessPct: 85 };
      const cmdName = npcsA.commander ? npcsA.commander.name : (npcsA.head ? npcsA.head.name : 'ผบ.กองกำลัง');
      if (sAtk && sDef) {
        extraDetail = `กองบัญชาการยุทธบริเวณของ ${sAtk.name} (นำโดย ${cmdName}, พลังรบรวม ${(potA.totalPower || 0).toLocaleString()}, ความพร้อมเสบียง ${potA.supplyReadinessPct || 85}%) ได้สั่งเคลื่อนกำลังรถถังหลัก ${sAtk.primaryTank || 'MBT'} ฝูงบินขับไล่ ${sAtk.primaryFighter || 'Fighter'} และระบบป้องกันภัยทางอากาศ ${sAtk.primarySAM || 'SAM'} เข้ากดดันแนวรบของ ${sDef.name} อย่างเต็มรูปแบบ`;
        badges.push(
          `⚔️ ${shortNameTh(sAtk)} vs ${shortNameTh(sDef)}`,
          `🎖️ ผบ. ${cmdName}`,
          `🛡️ พลังรบ ${(potA.totalPower || 0).toLocaleString()} • เสบียง ${potA.supplyReadinessPct || 85}%`
        );
      } else if (sAtk) {
        extraDetail = `กองทัพ ${sAtk.name} ภายใต้การบังคับบัญชาของ ${cmdName} ปรับกำลังรบหลัก (${sAtk.primaryTank || 'MBT'} / ${sAtk.primaryFighter || 'Fighter'}) ยกระดับความพร้อมรบและสายพานส่งกำลังบำรุง (${potA.supplyReadinessPct || 85}%) เพื่อรองรับสถานการณ์ความมั่นคงในภูมิภาค`;
        badges.push(`${sAtk.flag || '🏳️'} ${shortNameTh(sAtk)}`, `🎖️ ${cmdName}`, `🛡️ เสบียงพร้อม ${potA.supplyReadinessPct || 85}%`);
      }
    } else {
      const npcsA = stA ? getLeaderAndKeyNpcsOfStateV220(world, stA.id) : {};
      if (stA) {
        extraDetail = `เหตุการณ์ดังกล่าวส่งผลสะเทือนต่อโครงสร้างอำนาจและทิศทางยุทธศาสตร์ของ ${stA.name} ภายใต้การนำของ ${npcsA.head ? npcsA.head.name : 'คณะรัฐบาล'} (เสถียรภาพ ${stA.stability}%, คะแนนนิยม ${stA.approval}%, งบคงคลัง $${stA.treasuryB}B) โดยฝ่ายความมั่นคงและสภาผู้แทนราษฎรกำลังประเมินผลกระทบระยะยาวอย่างใกล้ชิด`;
        badges.push(`${stA.flag || '🏳️'} ${shortNameTh(stA)}`, `🏛️ เสถียรภาพ ${stA.stability}%`, `💵 คงคลัง $${stA.treasuryB}B`);
      }
    }

    if (extraDetail && !raw.includes(extraDetail.slice(0, 28))) {
      ev.text = `${raw} — ${extraDetail}`;
    } else {
      ev.text = raw;
    }
    ev.quickBadges = badges.slice(0, 4);
    return ev;
  }

  function buildCombatDeepBreakdownV220(world, ev) {
    const bat = (ev.battleId && world.battles && world.battles[ev.battleId]) ? world.battles[ev.battleId] : (ev.battleSnapshot || null);
    const war = (ev.warId && (world.wars || []).find((w) => w.id === ev.warId)) ||
      (bat && bat.warId && (world.wars || []).find((w) => w.id === bat.warId)) ||
      (ev.stateId ? getWarsOf(world, ev.stateId)[0] : null) ||
      (world.wars && world.wars[0]) || null;

    const sortedLiveIds = Object.keys(world.states || {}).sort().filter((id) => !world.states[id]?.isExiled);
    const atkStateId = (bat && bat.attackerStateId) || (war && war.attackerId) || ev.stateId || sortedLiveIds[0] || null;
    const defStateId = (bat && bat.defenderStateId) || (war && war.defenderId) || ev.secondStateId || sortedLiveIds.find((id) => id !== atkStateId) || atkStateId;
    const stA = (atkStateId && world.states && world.states[atkStateId]) || (sortedLiveIds[0] ? world.states[sortedLiveIds[0]] : null);
    const stB = (defStateId && world.states && world.states[defStateId]) || (sortedLiveIds[1] ? world.states[sortedLiveIds[1]] : stA);

    const npcsA = getLeaderAndKeyNpcsOfStateV220(world, stA.id);
    const npcsB = getLeaderAndKeyNpcsOfStateV220(world, stB.id);
    const cmdA = (bat && bat.attackerCommanderId && world.npcs[bat.attackerCommanderId]) || npcsA.commander || npcsA.head;
    const cmdB = (bat && bat.defenderCommanderId && world.npcs[bat.defenderCommanderId]) || npcsB.commander || npcsB.head;

    const armyA = (bat && bat.attackerArmyId && world.armies && world.armies[bat.attackerArmyId]) || (world.armies && world.armies[`ARMY_${stA.id}_1`]) || null;
    const armyB = (bat && bat.defenderArmyId && world.armies && world.armies[bat.defenderArmyId]) || (world.armies && world.armies[`ARMY_${stB.id}_1`]) || null;
    const unitA = (bat && bat.attackerUnitId && world.militaryUnits && world.militaryUnits[bat.attackerUnitId]) || null;
    const unitB = (bat && bat.defenderUnitId && world.militaryUnits && world.militaryUnits[bat.defenderUnitId]) || null;
    const csgA = (bat && bat.attackerCarrierId && world.carriers && world.carriers[bat.attackerCarrierId]) || Object.values(world.carriers || {}).find((c) => c.stateId === stA.id) || null;
    const csgB = (bat && bat.defenderCarrierId && world.carriers && world.carriers[bat.defenderCarrierId]) || Object.values(world.carriers || {}).find((c) => c.stateId === stB.id) || null;

    const locCity = (bat && bat.locationCityId && world.cities[bat.locationCityId]) || (ev.cityId && world.cities[ev.cityId]) || Object.values(world.cities || {}).find((c) => c.stateId === stB.id) || null;
    const locName = (bat && bat.locationName) || (locCity ? locCity.name : `แนวรบพรมแดน ${shortNameTh(stA)}–${shortNameTh(stB)}`);
    const durationHours = (bat && bat.durationHours) || 18;
    const troopsA = Number(bat?.troopsCommitted?.attacker ?? armyA?.troops ?? 22000) || 22000;
    const troopsB = Number(bat?.troopsCommitted?.defender ?? armyB?.troops ?? 19500) || 19500;
    const tankA = (bat && bat.equipmentCommitted && bat.equipmentCommitted.attackerModel) || stA.primaryTank || 'M1A2_SepV3';
    const tankB = (bat && bat.equipmentCommitted && bat.equipmentCommitted.defenderModel) || stB.primaryTank || 'T90M_Proryv';
    const airA = (bat && bat.equipmentCommitted && bat.equipmentCommitted.attackerAirModel) || stA.primaryFighter || 'F35A';
    const airB = (bat && bat.equipmentCommitted && bat.equipmentCommitted.defenderAirModel) || stB.primaryFighter || 'J20_MightyDragon';
    const sortiesA = (bat && bat.airSupportSorties && bat.airSupportSorties.attacker) || 34;
    const sortiesB = (bat && bat.airSupportSorties && bat.airSupportSorties.defender) || 26;

    const casA = (bat && bat.casualties && bat.casualties.attacker) || { kia: 420, wounded: 1180, missing: 65, captured: 28 };
    const casB = (bat && bat.casualties && bat.casualties.defender) || { kia: 510, wounded: 1390, missing: 85, captured: 45 };
    const eqLossA = (bat && bat.equipmentLosses && bat.equipmentLosses.attacker) || { tanksDestroyed: 14, vehiclesDestroyed: 28, aircraftLost: 3, shipsDamaged: csgA ? 1 : 0 };
    const eqLossB = (bat && bat.equipmentLosses && bat.equipmentLosses.defender) || { tanksDestroyed: 19, vehiclesDestroyed: 35, aircraftLost: 5, shipsDamaged: csgB ? 1 : 0 };
    const consA = (bat && bat.consumption && bat.consumption.attacker) || { ammo: 480, fuel: 410 };
    const consB = (bat && bat.consumption && bat.consumption.defender) || { ammo: 430, fuel: 350 };

    const terrainMap = {
      urban: 'เขตมหานครและกลุ่มอาคารคอนกรีตหนาแน่น (Urban Combat Zone) ทัศนวิสัยจำกัด มีแนวกำบังตามตึกสูงและอุโมงค์ใต้ดิน',
      mountain: 'เทือกเขาสูงชันและช่องเขาคับแคบ (Mountain Pass) ยากต่อการเคลื่อนกำลังยานเกราะแต่เอื้อต่อปืนใหญ่และแนวตั้งรับ',
      forest: 'พื้นที่ป่าทึบและหุบเขา (Dense Forest & Jungle) การตรวจการณ์ทางอากาศทำได้จำกัด ต้องพึ่งพาทหารราบและโดรนตรวจจับความร้อน',
      desert: 'ที่ราบทะเลทรายเปิดโล่ง (Open Arid Desert) ทัศนวิสัยไกลสุดสายตา เอื้อต่อสงครามยานเกราะความเร็วสูงและการโจมตีทางอากาศ',
      plains: 'ที่ราบลุ่มและชุมทางคมนาคม (Strategic Open Plains & Highway Network) เหมาะแก่การดำเนินกลยุทธ์รบร่วมยานเกราะ-อากาศยาน'
    };
    const terrainDesc = terrainMap[locCity?.terrain || 'plains'] || terrainMap.plains;

    const phases = [
      {
        phaseNo: 1,
        timeWindow: `ชั่วโมงที่ 1 – ${Math.max(2, Math.round(durationHours * 0.2))}`,
        title: 'ระยะที่ 1: การข่าวกรอง การยิงเตรียมปืนใหญ่-ขีปนาวุธ และสงครามอิเล็กทรอนิกส์เปิดฉาก',
        detail: `ก่อนรุ่งสาง หน่วยข่าวกรองและโดรนลาดตระเวนของ ${stA.name} ชี้เป้าที่มั่นเรดาร์และคลังกระสุนส่วนหน้าใน ${locName} จากนั้น ${cmdA ? cmdA.name : 'ผบ.ฝ่ายรุก'} สั่งระดมยิงปืนใหญ่และจรวดหลายลำกล้องผลาญกระสุนกว่า ${Math.round(consA.ammo * 0.35)} ตัน พร้อมส่งคลื่นรบกวนสัญญาณเรดาร์ (EW Jamming) ขณะที่ฝ่ายรับภายใต้ ${cmdB ? cmdB.name : 'ผบ.ฝ่ายรับ'} เปิดระบบป้องกันภัยทางอากาศ (${stB.primarySAM || 'SAM'}) สกัดกั้นและยิงปืนใหญ่สวนกลับเพื่อทำลายจังหวะการจัดรูปขบวนของฝ่ายรุก`
      },
      {
        phaseNo: 2,
        timeWindow: `ชั่วโมงที่ ${Math.max(3, Math.round(durationHours * 0.2) + 1)} – ${Math.round(durationHours * 0.55)}`,
        title: 'ระยะที่ 2: การชิงความได้เปรียบทางอากาศและการสนับสนุนจากกองเรือยุทธการ',
        detail: `ฝูงบินขับไล่ ${airA} ของฝ่ายรุกบินขึ้นปฏิบัติการ ${sortiesA} เที่ยวบิน (Sorties) ${csgA ? `โดยมีกองเรือบรรทุกเครื่องบิน ${csgA.name} สนับสนุนการยิงขีปนาวุธร่อนจากทะเล` : ''} ปะทะกลางเวหากับฝูงบิน ${airB} ของฝ่ายรับที่ส่งขึ้นสกัดกั้น ${sortiesB} เที่ยวบิน การด็อกไฟต์และม่านขีปนาวุธทำให้ฝ่ายรุกสูญเสียเครื่องบิน ${eqLossA.aircraftLost} ลำ และฝ่ายรับสูญเสียเครื่องบิน ${eqLossB.aircraftLost} ลำ แต่การโจมตีทางอากาศสามารถกดดันเส้นทางส่งกำลังบำรุงแนวหลังได้อย่างหนัก`
      },
      {
        phaseNo: 3,
        timeWindow: `ชั่วโมงที่ ${Math.round(durationHours * 0.55) + 1} – ${Math.round(durationHours * 0.85)}`,
        title: 'ระยะที่ 3: การประจัญบานแตกหักของกองพลยานเกราะและทหารราบแนวหน้า',
        detail: `กองทัพ ${armyA ? armyA.name : stA.shortName} (${unitA ? unitA.name : 'กองพลยานเกราะหลัก'}) เคลื่อนขบวนรถถังหลัก ${tankA} และยานเกราะพร้อมกำลังพล ${troopsA.toLocaleString()} นาย บุกทะลวงเข้าสู่เขตยุทธศาสตร์ของ ${locName} ปะทะในระยะประชิดกับกองทัพ ${armyB ? armyB.name : stB.shortName} (${unitB ? unitB.name : 'กองพลป้องกัน'}) ที่มีกำลังพล ${troopsB.toLocaleString()} นายและรถถัง ${tankB} การดวลปืนใหญ่รถถังและอาวุธต่อสู้รถถังทำให้รถถังฝ่ายรุกถูกทำลาย ${eqLossA.tanksDestroyed} คัน (ยานเกราะ ${eqLossA.vehiclesDestroyed} คัน) และรถถังฝ่ายรับถูกทำลาย ${eqLossB.tanksDestroyed} คัน (ยานเกราะ ${eqLossB.vehiclesDestroyed} คัน)`
      },
      {
        phaseNo: 4,
        timeWindow: `ชั่วโมงที่ ${Math.round(durationHours * 0.85) + 1} – ${durationHours} (สิ้นสุดการปะทะ)`,
        title: 'ระยะที่ 4: การจัดระเบียบแนวรบ การลำเลียงผู้บาดเจ็บ และผลลัพธ์ทางยุทธศาสตร์',
        detail: `เมื่อการปะทะผ่านไปครบ ${durationHours} ชั่วโมง ฝ่ายรุกมีทหารเสียชีวิต (KIA) ${casA.kia.toLocaleString()} นาย บาดเจ็บ ${casA.wounded.toLocaleString()} นาย ส่วนฝ่ายรับเสียชีวิต (KIA) ${casB.kia.toLocaleString()} นาย บาดเจ็บ ${casB.wounded.toLocaleString()} นาย • ผลการตัดสินสมรภูมิ: ${bat ? bat.result : 'การปะทะยืดเยื้อชิงความได้เปรียบ'} • ${bat ? bat.retreatOrAdvance : 'ทั้งสองฝ่ายจัดระเบียบแนวรบและเร่งส่งขบวนเสบียงเข้าพื้นที่'} • ผลต่อพื้นที่: ${bat ? bat.territoryChange : `แนวรบที่ ${locName} ขยับตัวตามแรงกดดันทางทหาร`}`
      }
    ];

    const fieldMoments = [
      `🎯 จุดเปลี่ยนการรบทางอากาศ: ฝูงบิน ${airA} (${sortiesA} sorties) ดวลเรดาร์ระยะไกลกับ ${airB} (${sortiesB} sorties) เหนือน่านฟ้า ${locName.split(' (')[0]} ชี้ขาดอำนาจการยิงสนับสนุนภาคพื้นดิน`,
      `🛡️ การดวลยานเกราะหนัก: ขบวนรถถัง ${tankA} ของ ${shortNameTh(stA)} ปะทะแนวตั้งรับรถถัง ${tankB} ของ ${shortNameTh(stB)} สูญเสียรถถังรวม ${eqLossA.tanksDestroyed + eqLossB.tanksDestroyed} คัน และยานเกราะ ${eqLossA.vehiclesDestroyed + eqLossB.vehiclesDestroyed} คัน`,
      `🚚 สายพานส่งกำลังบำรุง: การรบครั้งนี้ผลาญกระสุนรวม ${(consA.ammo + consB.ammo).toLocaleString()} ตัน และน้ำมันเชื้อเพลิง ${(consA.fuel + consB.fuel).toLocaleString()} ตัน (${bat ? bat.reinforcementText : 'ขบวนเสบียงเร่งเดินทางเสริมแนวหน้า'})`,
      `🎖️ การบัญชาการหน้างาน: ${cmdA ? cmdA.name : 'ผบ.ฝ่ายรุก'} (ยุทธศาสตร์ ${cmdA?.strategicAbility || 82}) วัดกึ๋นกับ ${cmdB ? cmdB.name : 'ผบ.ฝ่ายรับ'} (ยุทธศาสตร์ ${cmdB?.strategicAbility || 80}) ท่ามกลางภูมิประเทศ${terrainDesc.split(' (')[0]}`
    ];

    return {
      battleId: bat ? bat.id : null,
      warId: war ? war.id : null,
      battleName: bat ? bat.name : `ยุทธการแนวรบ ${locName.split(' (')[0]}`,
      warName: (bat && bat.warName) || (war && war.name) || `สงคราม ${shortNameTh(stA)}–${shortNameTh(stB)}`,
      locationName: locName,
      locationCityId: locCity ? locCity.id : null,
      locationCampId: bat ? bat.locationCampId : null,
      durationHours,
      terrainDesc,
      navalSupportText: (bat && bat.navalSupportText) || (csgA ? `${csgA.name} ยิงขีปนาวุธสนับสนุนจากทะเล` : 'หมู่เรือรบชายฝั่งสนับสนุนการยิง'),
      reinforcementText: (bat && bat.reinforcementText) || 'ขบวนส่งกำลังบำรุงสายหลักส่งกระสุนและเวชภัณฑ์เข้าสมรภูมิ',
      result: (bat && bat.result) || 'การปะทะดุเดือดชิงความได้เปรียบเชิงยุทธวิธี',
      retreatOrAdvance: (bat && bat.retreatOrAdvance) || `${shortNameTh(stA)} กดดันแนวหน้า • ${shortNameTh(stB)} ตรึงกำลังป้องกันจุดยุทธศาสตร์`,
      territoryChange: (bat && bat.territoryChange) || `พื้นที่แนวรบ ${locName.split(' (')[0]} ยังคงมีการปะทะต่อเนื่อง`,
      attacker: {
        stateId: stA.id,
        stateName: stA.name,
        shortName: shortNameTh(stA),
        flag: stA.flag || '🏳️',
        commanderId: cmdA ? cmdA.id : null,
        commanderName: cmdA ? cmdA.name : `ผบ.กองกำลัง ${shortNameTh(stA)}`,
        commanderStats: cmdA ? `การทหาร ${cmdA.militaryAbility || 82} • ยุทธศาสตร์ ${cmdA.strategicAbility || 80} • ประสบการณ์ ${cmdA.experience || 75}` : 'นายพลสายยุทธการ',
        armyId: armyA ? armyA.id : null,
        armyName: armyA ? armyA.name : `กองทัพสนามที่ 1 (${shortNameTh(stA)})`,
        unitId: unitA ? unitA.id : null,
        unitName: unitA ? unitA.name : `กองพลยานเกราะจู่โจมที่ 1`,
        carrierId: csgA ? csgA.id : null,
        carrierName: csgA ? csgA.name : null,
        troopsCommitted: troopsA,
        primaryTank: tankA,
        primaryFighter: airA,
        airSorties: sortiesA,
        casualties: casA,
        equipmentLosses: eqLossA,
        consumption: consA
      },
      defender: {
        stateId: stB.id,
        stateName: stB.name,
        shortName: shortNameTh(stB),
        flag: stB.flag || '🏳️',
        commanderId: cmdB ? cmdB.id : null,
        commanderName: cmdB ? cmdB.name : `ผบ.กองกำลังป้องกัน ${shortNameTh(stB)}`,
        commanderStats: cmdB ? `การทหาร ${cmdB.militaryAbility || 80} • ยุทธศาสตร์ ${cmdB.strategicAbility || 81} • ประสบการณ์ ${cmdB.experience || 74}` : 'นายพลสายป้องกัน',
        armyId: armyB ? armyB.id : null,
        armyName: armyB ? armyB.name : `กองทัพป้องกันเขตแดน (${shortNameTh(stB)})`,
        unitId: unitB ? unitB.id : null,
        unitName: unitB ? unitB.name : `กองพลทหารราบยานเกราะรักษาที่มั่น`,
        carrierId: csgB ? csgB.id : null,
        carrierName: csgB ? csgB.name : null,
        troopsCommitted: troopsB,
        primaryTank: tankB,
        primaryFighter: airB,
        airSorties: sortiesB,
        casualties: casB,
        equipmentLosses: eqLossB,
        consumption: consB
      },
      phases,
      fieldMoments
    };
  }

  function getChronicleDeepReportV220(world, evOrId) {
    if (!world) return null;
    let ev = null;
    if (typeof evOrId === 'string') {
      ev = (world.chronicle || []).find((x) => x.id === evOrId || `${x.date}|${x.category}` === evOrId) || null;
      if (!ev && world.battles && world.battles[evOrId]) {
        const b = world.battles[evOrId];
        ev = (world.chronicle || []).find((x) => x.battleId === evOrId) || {
          id: `CHRON_BAT_${b.id}`,
          tick: b.tick || world.tick,
          date: b.date || world.dateString,
          year: world.year,
          category: 'BATTLE',
          stateId: b.attackerStateId,
          battleId: b.id,
          warId: b.warId,
          text: `⚔️ [${b.name}] การรบที่ ${b.locationName} ผลลัพธ์: ${b.result}`
        };
      }
    } else if (evOrId && typeof evOrId === 'object') {
      ev = evOrId;
    }
    if (!ev) ev = (world.chronicle || [])[0];
    if (!ev) return null;

    enrichChronicleEventV220(world, ev);

    const matchedStates = extractStatesFromTextV220(world, ev.text, ev.stateId);
    const stA = matchedStates[0] || (ev.stateId && world.states[ev.stateId]) || Object.values(world.states)[0];
    const stB = matchedStates[1] || (ev.secondStateId && world.states[ev.secondStateId]) || null;
    const city = extractCityFromTextV220(world, ev.text, ev.cityId, stA ? stA.id : null);
    const npcsA = stA ? getLeaderAndKeyNpcsOfStateV220(world, stA.id) : {};
    const npcsB = stB ? getLeaderAndKeyNpcsOfStateV220(world, stB.id) : {};
    const person = (ev.personId && world.npcs && world.npcs[ev.personId]) || npcsA.head || npcsA.commander || null;

    const isCombat = !!ev.isCombatReport;
    const combatDetails = isCombat ? buildCombatDeepBreakdownV220(world, ev) : null;

    // Build 3 multi-paragraph reading perspectives (Chronicle Annals, Investigative Press, Classified Intel)
    const pChronicle = [];
    const pPress = [];
    const pIntel = [];

    if (isCombat && combatDetails) {
      const cd = combatDetails;
      pChronicle.push(
        `ในบันทึกพงศาวดารแห่งศักราช ${ev.year} (ตรงกับวันที่ ${ev.date}) ได้จารึกเหตุการณ์สมรภูมิอันดุเดือดภายใต้ชื่อ "${cd.battleName}" ซึ่งเป็นส่วนหนึ่งของ ${cd.warName} ระหว่าง ${cd.attacker.flag} ${cd.attacker.stateName} และ ${cd.defender.flag} ${cd.defender.stateName} ณ บริเวณ ${cd.locationName} อันเป็นจุดยุทธศาสตร์สำคัญที่ชี้ขาดดุลอำนาจในภูมิภาค`,
        `กองทัพฝ่ายรุก (${cd.attacker.armyName}) ภายใต้การบัญชาการของ ${cd.attacker.commanderName} ได้ระดมกำลังพล ${(Number(cd.attacker.troopsCommitted) || 0).toLocaleString()} นาย พร้อมขบวนรถถังหลัก ${cd.attacker.primaryTank} และฝูงบินขับไล่ ${cd.attacker.primaryFighter} (${cd.attacker.airSorties} เที่ยวบิน) เปิดฉากบุกทะลวงแนวป้องกันของ ${cd.defender.armyName} ซึ่งมี ${cd.defender.commanderName} นำกำลังพล ${(Number(cd.defender.troopsCommitted) || 0).toLocaleString()} นายและรถถัง ${cd.defender.primaryTank} ยืนหยัดต้านทานอย่างสุดกำลังตลอด ${cd.durationHours} ชั่วโมงของการปะทะ`,
        `เสียงปืนใหญ่และขีปนาวุธที่ถล่มลงสู่สมรภูมิผลาญกระสุนรวมกันกว่า ${(cd.attacker.consumption.ammo + cd.defender.consumption.ammo).toLocaleString()} ตัน และเชื้อเพลิง ${(cd.attacker.consumption.fuel + cd.defender.consumption.fuel).toLocaleString()} ตัน ทิ้งร่องรอยความสูญเสียทั้งกำลังพลและยุทโธปกรณ์ไว้เบื้องหลัง ก่อนที่สมรภูมิจะยุติลงด้วยผลลัพธ์ "${cd.result}" (${cd.territoryChange}) ซึ่งกลายเป็นหมุดหมายสำคัญในหน้าประวัติศาสตร์การทหารยุคใหม่`
      );
      pPress.push(
        `[รายงานพิเศษจากผู้สื่อข่าวภาคสนาม — ${cd.locationName.split(' (')[0]}] เสียงไซเรนเตือนภัยทางอากาศและแรงสั่นสะเทือนจากการดวลปืนใหญ่ดังกึกก้องต่อเนื่องยาวนานถึง ${cd.durationHours} ชั่วโมง ประชาชนในพื้นที่ใกล้เคียงต่างหลบภัยอยู่ในศูนย์พักพิงฉุกเฉิน ขณะที่ขบวนรถพยาบาลทหารและรถลำเลียงเสบียงวิ่งสวนทางกันอย่างโกลาหลบนทางหลวงสายหลัก`,
        `แหล่งข่าวในพื้นที่ระบุว่า การปะทะรุนแรงที่สุดเกิดขึ้นเมื่อขบวนยานเกราะ ${cd.attacker.primaryTank} ของ ${cd.attacker.shortName} พยายามเจาะแนวป้องกันหลักของ ${cd.defender.shortName} ท่ามกลางสภาพพื้นที่แบบ${cd.terrainDesc} เครื่องบินรบของทั้งสองฝ่ายบินโฉบเหนือแนวรบรวมกันถึง ${cd.attacker.airSorties + cd.defender.airSorties} เที่ยวบิน ส่งผลให้มีทหารเสียชีวิตรวม ${(cd.attacker.casualties.kia + cd.defender.casualties.kia).toLocaleString()} นาย และบาดเจ็บรวม ${(cd.attacker.casualties.wounded + cd.defender.casualties.wounded).toLocaleString()} นาย`,
        `หลังเสียงปืนใหญ่เริ่มซาลง หน่วยกู้ภัยและทหารช่างได้เข้าเคลียร์พื้นที่ซากรถถังที่ถูกทำลายรวม ${cd.attacker.equipmentLosses.tanksDestroyed + cd.defender.equipmentLosses.tanksDestroyed} คัน นักวิเคราะห์ความมั่นคงประเมินว่า ผลจากการรบครั้งนี้ (${cd.retreatOrAdvance}) จะส่งผลกระทบโดยตรงต่อขวัญกำลังใจของประชาชนและเสถียรภาพทางการเมืองในเมืองหลวงของทั้งสองประเทศ`
      );
      pIntel.push(
        `[แฟ้มประเมินข่าวกรองทางทหาร — ชั้นความลับสูงสุด] การวิเคราะห์ข้อมูลดาวเทียมและสัญญาณวิทยุสื่อสาร (SIGINT) จากสมรภูมิ ${cd.battleName} ชี้ให้เห็นว่า ปัจจัยชี้ขาดของการรบอยู่ที่ความพร้อมของสายพานส่งกำลังบำรุง (${cd.reinforcementText}) และประสิทธิภาพการประสานงานระหว่างกำลังภาคพื้นดินกับกำลังทางอากาศ/ทางทะเล (${cd.navalSupportText})`,
        `จากการตรวจสอบสมรรถนะผู้บัญชาการรบ ${cd.attacker.commanderName} (${cd.attacker.commanderStats}) ได้เลือกใช้หลักนิยมการรุกกดดันแนวหน้าอย่างต่อเนื่อง ขณะที่ ${cd.defender.commanderName} (${cd.defender.commanderStats}) ใช้ภูมิประเทศเป็นเกราะกำบังเพื่อลดทอนอำนาจการยิงของฝ่ายรุก ทำให้อัตราการสูญเสียยุทโธปกรณ์หนักของทั้งสองฝ่ายอยู่ในระดับสูง และบีบให้คลังแสงส่วนหลังต้องเร่งเบิกจ่ายกระสุนสำรองฉุกเฉิน`,
        `สำนักข่าวกรองประเมินว่า หากสงครามยืดเยื้อต่อไปอีก 30–60 วัน ภาระค่าใช้จ่ายทางทหารและอัตราความเหนื่อยล้าจากสงคราม (War Exhaustion) จะกลายเป็นแรงกดดันสำคัญในห้องประชุมคณะรัฐมนตรีของทั้ง ${cd.attacker.shortName} และ ${cd.defender.shortName} ซึ่งอาจเปิดช่องให้ชาติมหาอำนาจที่สามเข้ามาแทรกแซงหรือบีบให้เปิดโต๊ะเจรจาหยุดยิง`
      );
    } else if (['SUMMIT', 'TREATY', 'STATE_VISIT', 'SUMMIT_COMMUNIQUE'].includes(ev.category)) {
      const leaderA = npcsA.head ? `${npcsA.head.name}` : `ผู้นำแห่ง ${stA.name}`;
      const leaderB = stB ? (npcsB.head ? `${npcsB.head.name}` : `ผู้นำแห่ง ${stB.name}`) : 'ผู้แทนคู่เจรจา';
      const fmA = npcsA.fm ? npcsA.fm.name : leaderA;
      const cmdA = npcsA.commander ? npcsA.commander.name : 'เสนาธิการฝ่ายความมั่นคง';
      const activeTalk = (world.summitV230 && world.summitV230.talks && world.summitV230.talks.find((t) => (t.partyA === stA.id && (!stB || t.partyB === stB.id)) || (stB && t.partyA === stB.id && t.partyB === stA.id))) || (world.summitV230 && world.summitV230.archive && world.summitV230.archive[0]) || null;
      const sampleClause = (activeTalk && activeTalk.clauses && activeTalk.clauses[0]) ? activeTalk.clauses[0] : { type: 'TROOP_WITHDRAWAL', labelTh: 'การถอนกำลังทหารแนวหน้าและกำหนดเขตปลอดทหาร' };
      const clauseLabel = (typeof CLAUSE_TYPES_V230 !== 'undefined' && CLAUSE_TYPES_V230[sampleClause.type]) ? CLAUSE_TYPES_V230[sampleClause.type].labelTh : (sampleClause.labelTh || 'การถอนกำลังทหารและแลกเปลี่ยนผลประโยชน์');
      pChronicle.push(
        `ในบันทึกพงศาวดารการทูตแห่งศักราช ${ev.year} (วันที่ ${ev.date}) ได้จารึกเหตุการณ์ครั้งสำคัญในหมวด "${ev.categoryLabelTh}" ระหว่าง ${stA.flag || ''} ${stA.name} ภายใต้การนำของ ${leaderA} และ ${stB ? `${stB.flag || ''} ${stB.name} ภายใต้การนำของ ${leaderB}` : 'คณะผู้แทนระดับสูง'}${city ? ` ณ มหานคร ${city.name}` : ''} โดยมีสาระสำคัญเริ่มต้นว่า: ${ev.rawText}`,
        `ท่ามกลางแรงกดดันจากความเหนื่อยล้าทางยุทธศาสตร์ (เสถียรภาพ ${shortNameTh(stA)} ${stA.stability}%, ความน่าเชื่อถือทางการทูต ${Math.round(stA.trustV230 ?? 70)}/100) หัวหน้าคณะเจรจา ${fmA} ได้เปิดโต๊ะต่อรองเงื่อนไขสำคัญ โดยเฉพาะประเด็น "${clauseLabel}" ซึ่งถือเป็นหัวใจหลักในการปรับสมดุลอำนาจและยุติความขัดแย้งที่ยืดเยื้อ`,
        `ผลลัพธ์จากเวทีซัมมิตและพันธกรณีตามสนธิสัญญาในครั้งนี้ ไม่เพียงกำหนดชะตากรรมความสัมพันธ์ทวิภาคี (${stB ? `${stA.relations?.[stB.id]?.score ?? 50}/100` : 'ระดับยุทธศาสตร์'}) แต่ยังเป็นบทพิสูจน์ความศักดิ์สิทธิ์ของกฎหมายระหว่างประเทศท่ามกลางสายตาของมหาอำนาจทั่วโลก`
      );
      pPress.push(
        `[สกู๊ปข่าวพิเศษจากศูนย์สื่อมวลชนซัมมิต — ${city ? city.name.split(' (')[0] : stA.name.split(' (')[0]}] กองทัพนักข่าวจากทั่วโลกเกาะติดบรรยากาศหน้าห้องประชุมเจรจาอย่างใกล้ชิด หลังมีรายงานยืนยันว่า: ${ev.text}`,
        `แหล่งข่าวใกล้ชิดโต๊ะเจรจาเปิดเผยว่า บรรยากาศภายในห้องประชุมเต็มไปด้วยความตึงเครียดเมื่อมีการหยิบยกเงื่อนไข "${clauseLabel}" ขึ้นมาพิจารณา ฝ่ายการทูตนำโดย ${fmA} พยายามหาจุดร่วมที่รักษาหน้าของทั้งสองประเทศ ขณะที่กลุ่มสายเหยี่ยวทางทหารนำโดย ${cmdA} แสดงท่าทีระมัดระวังและตั้งแง่ต่อการยอมถอยเกินขอบเขต`,
        `นักวิเคราะห์การเมืองระหว่างประเทศประเมินว่า ปฏิกิริยาของตลาดการเงินและประชาชนใน ${shortNameTh(stA)} (คะแนนนิยมรัฐบาล ${stA.approval}%) ตอบรับต่อความเคลื่อนไหวครั้งนี้อย่างฉับไว โดยทุกฝ่ายต่างจับตาว่าข้อตกลงจะสามารถบังคับใช้ได้จริงหรือจะถูกฉีกทิ้งเมื่อดุลอำนาจเปลี่ยน`
      );
      pIntel.push(
        `[แฟ้มลับข่าวกรองการทูต — โทรเลขด่วนที่สุด] การดักรับสัญญาณสื่อสารและข่าวกรองบุคคล (HUMINT) เบื้องหลังการเจรจาระหว่าง ${shortNameTh(stA)} และ ${stB ? shortNameTh(stB) : 'คู่เจรจา'} ชี้ว่า ดัชนีความเต็มใจเจรจา (Willingness) ถูกขับเคลื่อนด้วยภาระหนี้สาธารณะ (${stA.sovereignDebt?.debtToGdpPct ?? 55}% ของ GDP) และแรงกดดันภายในของ ${leaderA}`,
        `อย่างไรก็ตาม แฟ้มข่าวกรองเตือนถึงปัจจัยเสี่ยงจาก "กลุ่มผู้ขัดขวาง (Spoilers)" ทั้งจากนายพลสายเหยี่ยว (${cmdA}) ที่ไม่ต้องการสูญเสียอิทธิพลและงบประมาณกองทัพ รวมถึงการแทรกแซงลับจากมหาอำนาจที่สามซึ่งเสียผลประโยชน์หากทั้งสองฝ่ายบรรลุข้อตกลง "${clauseLabel}"`,
        `สำนักข่าวกรองสรุปว่า ความสำเร็จระยะยาวของข้อตกลงขึ้นอยู่กับระดับความน่าเชื่อถือ (Trust Score: ${Math.round(stA.trustV230 ?? 70)} vs ${stB ? Math.round(stB.trustV230 ?? 70) : 70}) และการปฏิบัติตามพันธกรณีรายเดือนอย่างเคร่งครัด`
      );
    } else if (['TRADE_WAR', 'TRADE_WAR_BRIEF'].includes(ev.category)) {
      const leaderA = npcsA.head ? `${npcsA.head.name}` : `รัฐบาล ${shortNameTh(stA)}`;
      const leaderB = stB ? (npcsB.head ? `${npcsB.head.name}` : `รัฐบาล ${shortNameTh(stB)}`) : 'ประเทศคู่กรณี';
      const cbA = stA.centralBank || {};
      const cbB = (stB && stB.centralBank) ? stB.centralBank : cbA;
      const painB = (stB && typeof sanctionPainV230 === 'function') ? Math.round(sanctionPainV230(world, stB)) : 25;
      pChronicle.push(
        `ในบันทึกพงศาวดารเศรษฐกิจโลก วันที่ ${ev.date} (ศักราช ${ev.year}) ได้เกิดจุดเปลี่ยนสำคัญในสมรภูมิการค้าและมาตรการคว่ำบาตรระหว่าง ${stA.flag || ''} ${stA.name} และ ${stB ? `${stB.flag || ''} ${stB.name}` : 'คู่ค้าสำคัญ'} โดยมีรายงานว่า: ${ev.rawText}`,
        `ภายใต้การตัดสินใจของ ${leaderA} แห่ง ${shortNameTh(stA)} (GDP $${stA.gdpB}B) มาตรการทางเศรษฐกิจได้ถูกนำมาใช้เป็นอาวุธเชิงยุทธศาสตร์เพื่อกดดัน ${stB ? shortNameTh(stB) : 'ฝ่ายตรงข้าม'} (GDP $${stB ? stB.gdpB : stA.gdpB}B, ดัชนีความเจ็บปวดจากการคว่ำบาตร ${painB}/100) ส่งผลกระทบโดยตรงต่อห่วงโซ่อุปทานเซมิคอนดักเตอร์ พลังงาน และอุตสาหกรรมยุทธศาสตร์`,
        `พงศาวดารบันทึกไว้ว่า สงครามการค้าครั้งนี้ได้เร่งให้เกิดการแบ่งขั้วทางเศรษฐกิจ การสร้างเครือข่ายเมืองท่าหลบเลี่ยงคว่ำบาตร (Evasion Hubs) และการปรับโครงสร้างการค้าโลกครั้งใหญ่`
      );
      pPress.push(
        `[รายงานพิเศษเศรษฐกิจและการค้าโลก — ${city ? city.name.split(' (')[0] : stA.name.split(' (')[0]}] ตลาดหลักทรัพย์และหอการค้าอุตสาหกรรมสั่นสะเทือนทันทีหลังมีประกาศว่า: ${ev.text}`,
        `ผู้ประกอบการส่งออกและโรงงานอุตสาหกรรมใน ${stB ? shortNameTh(stB) : shortNameTh(stA)} รายงานต้นทุนวัตถุดิบและภาษีศุลกากรที่พุ่งสูงขึ้น ส่งผลให้อัตราเงินเฟ้อขยับขึ้นสู่ ${cbB.inflationPct ?? 3.5}% และดัชนีค่าเงิน ${cbB.currencyCode || 'ท้องถิ่น'} เคลื่อนไหวที่ ${cbB.exchangeRateIndex ?? 98} จุด (เสถียรภาพค่าเงิน ${cbB.currencyStability ?? 74}/100)`,
        `ด้านโฆษกรัฐบาลของ ${leaderB} ออกแถลงการณ์ตอบโต้ว่ามาตรการดังกล่าวเป็นการกลั่นแกล้งทางการค้าที่ละเมิดกติกาโลก พร้อมประกาศเตรียมมาตรการภาษีตอบโต้และการพึ่งพาตนเองทางเทคโนโลยีอย่างเต็มรูปแบบ`
      );
      pIntel.push(
        `[แฟ้มประเมินสงครามเศรษฐกิจ — สำนักข่าวกรองการคลัง] การจำลองผลกระทบเชิงโครงสร้างชี้ว่า ความเชื่อมโยงทางการค้า (Trade Exposure) ระหว่าง ${shortNameTh(stA)} และ ${stB ? shortNameTh(stB) : 'เป้าหมาย'} ทำให้มาตรการคว่ำบาตรสร้างความเสียหายสะสมต่อ GDP ของฝ่ายเป้าหมาย แต่ขณะเดียวกันก็สร้างต้นทุนย้อนกลับ (Boomerang Cost) ต่อภาคธุรกิจของผู้ประกาศใช้เช่นกัน`,
        `หน่วยข่าวกรองตรวจพบความเคลื่อนไหวของกลุ่มพ่อค้าคนกลางและบริษัทเดินเรือที่เริ่มใช้เมืองท่าในประเทศที่เป็นกลางเป็น "ศูนย์กลางถ่ายลำหลบเลี่ยงมาตรการ (Transshipment Evasion Hubs)" เพื่อลักลอบส่งออกชิปและแร่หายาก ซึ่งลดทอนประสิทธิภาพของการคว่ำบาตรลงราว 15% ต่อแห่ง`,
        `หากแรงกดดันคว่ำบาตร (${painB}/100) พุ่งสูงเกินขีดจำกัด มีแนวโน้มสูงที่ฝ่ายเป้าหมายจะเปิดโต๊ะเจรจาข้อตกลงการค้า (TRADE_ACCORD / SANCTION_RELIEF) หรือตอบโต้ด้วยปฏิบัติการสงครามค่าเงิน`
      );
    } else if (['MIGRATION', 'REFUGEE_FIELD_REPORT'].includes(ev.category)) {
      const migA = stA.migrationV230 || { policy: 'QUOTA', hostedM: 0, displacedInternalM: 0, stranded: 0, xenophobia: 22, integrationPct: 32, fatigue: 15 };
      const leaderA = npcsA.head ? `${npcsA.head.name}` : `ผู้นำ ${shortNameTh(stA)}`;
      const cityGov = (city && city.governorId && world.npcs[city.governorId]) ? world.npcs[city.governorId] : null;
      pChronicle.push(
        `ในบันทึกพงศาวดารประชากรและมนุษยธรรม วันที่ ${ev.date} (ศักราช ${ev.year}) ได้บันทึกความเคลื่อนไหวของคลื่นผู้ลี้ภัยและการย้ายถิ่นฐานที่เกี่ยวข้องกับ ${stA.flag || ''} ${stA.name}${stB ? ` และ ${stB.flag || ''} ${stB.name}` : ''}${city ? ` ณ พื้นที่ ${city.name}` : ''}: ${ev.rawText}`,
        `วิกฤตการณ์ที่เกิดขึ้นทำให้ตัวเลขผู้พลัดถิ่นภายในของ ${shortNameTh(stA)} อยู่ที่ ${(migA.displacedInternalM || 0).toFixed(3)} ล้านคน และจำนวนผู้ลี้ภัยที่พักพิงอยู่ในประเทศอยู่ที่ ${(migA.hostedM || 0).toFixed(3)} ล้านคน ภายใต้นโยบายพรมแดนแบบ "${migA.policy}" ของรัฐบาล ${leaderA}`,
        `การเคลื่อนย้ายประชากรครั้งใหญ่นี้ได้เปลี่ยนแปลงโครงสร้างแรงงาน งบประมาณสวัสดิการ และภูมิทัศน์ทางการเมืองของทั้งประเทศต้นทางและประเทศเจ้าบ้านอย่างไม่อาจย้อนกลับ`
      );
      pPress.push(
        `[รายงานภาคสนามจากด่านพรมแดนและศูนย์พักพิง — ${city ? city.name.split(' (')[0] : stA.name.split(' (')[0]}] ผู้สื่อข่าวภาคสนามรายงานบรรยากาศอันน่าสะเทือนใจและตึงเครียดจากพื้นที่จริง: ${ev.text}`,
        `ที่ศูนย์พักพิงชั่วคราวในเขต ${city ? city.name : shortNameTh(stA)} เจ้าหน้าที่บรรเทาทุกข์และฝ่ายปกครองท้องถิ่น${cityGov ? `นำโดยผู้ว่าฯ ${cityGov.name}` : ''} ต้องทำงานแข่งกับเวลาเพื่อจัดหาอาหาร น้ำดื่ม และเวชภัณฑ์ ขณะที่ดัชนีความเหนื่อยล้าของสังคมเจ้าบ้านอยู่ที่ ${Math.round(migA.fatigue || 15)}/100 และอัตราการบูรณาการแรงงานอยู่ที่ ${Math.round(migA.integrationPct || 30)}%`,
        `ในเวลาเดียวกัน นักการเมืองฝ่ายค้านและกลุ่มชาตินิยมเริ่มหยิบยกประเด็นภาระงบประมาณและความมั่นคงชายแดนขึ้นมาโจมตีรัฐบาล (กระแสต่อต้านต่างชาติ ${Math.round(migA.xenophobia || 20)}/100) จนเกิดการถกเถียงอย่างเผ็ดร้อนในสังคม`
      );
      pIntel.push(
        `[แฟ้มวิเคราะห์ความมั่นคงประชากรและพรมแดน] ข้อมูลจากกองกำลังพิทักษ์ชายแดนและสำนักข่าวกรองระบุว่า ปัจจัยผลักดันหลักของคลื่นผู้อพยพมาจากไฟสงคราม การยึดครอง และความเปราะบางทางเศรษฐกิจ โดยผู้ลี้ภัยที่ตกค้างตามแนวชายแดน (${(migA.stranded || 0).toFixed(3)} ล้านคน) เสี่ยงกลายเป็นชนวนวิกฤตความมั่นคงระหว่างประเทศ`,
        `ในมิติเศรษฐกิจมหภาค แม้การดูแลผู้ลี้ภัยจะมีต้นทุนระยะสั้นต่องบคงคลัง ($${stA.treasuryB}B) แต่หากระดับการบูรณาการ (${Math.round(migA.integrationPct || 30)}%) สูงขึ้น แรงงานใหม่จะช่วยเพิ่มผลผลิต GDP ในระยะกลาง ตรงกันข้ามหากกระแสต่อต้านต่างชาติ (${Math.round(migA.xenophobia || 20)}/100) พุ่งเกิน 65 จะทำให้พรรคขวาจัดเติบโตในสภาอย่างรวดเร็ว`,
        `สำนักข่าวกรองแนะนำให้จับตาการทบทวนนโยบายพรมแดนรอบถัดไปของ ${leaderA} รวมถึงความเป็นไปได้ในการสอดแทรก "ข้อตกลงรับประกันการส่งกลับผู้ลี้ภัยอย่างปลอดภัย (REFUGEE_RETURN_GUARANTEE)" ในโต๊ะเจรจาซัมมิต`
      );
    } else if (['LEGISLATION', 'EXECUTIVE_POLICY', 'RETALIATION', 'LEGISLATIVE_HANSARD'].includes(ev.category)) {
      const leaderA = npcsA.head ? `${npcsA.head.name}` : `ผู้นำ ${shortNameTh(stA)}`;
      const cmdA = npcsA.commander ? npcsA.commander.name : 'ผู้นำกองทัพ';
      const parl = stA.parliament || { coalitionSeats: 280, oppositionSeats: 220 };
      const leg = stA.legislationV230 || {};
      const lastLaw = (leg.enactedLaws && leg.enactedLaws[0]) || leg.activeBill || null;
      const lastPol = (leg.activePolicies && leg.activePolicies[0]) || null;
      const focusTitle = (lastLaw && lastLaw.titleTh) || (lastPol && lastPol.titleTh) || 'กฎหมายและนโยบายยุทธศาสตร์แห่งรัฐ';
      const winnersTxt = (lastLaw && lastLaw.winnersLabel) || (lastPol && lastPol.winnersLabel) || 'กลุ่มฐานเสียงรัฐบาลและเครือข่ายผู้ถืออำนาจหลัก';
      const losersTxt = (lastLaw && lastLaw.losersLabel) || (lastPol && lastPol.losersLabel) || 'กลุ่มทุนคู่แข่ง ฝ่ายค้าน และผู้เสียผลประโยชน์ทางเศรษฐกิจ';
      const sponsorTxt = (lastLaw && lastLaw.sponsorLabel) || (lastPol && lastPol.sponsorLabel) || 'กลุ่มอิทธิพลการเมืองและล็อบบี้ยิสต์หลังม่าน';
      pChronicle.push(
        `ในบันทึกพงศาวดารสภานิติบัญญัติและโครงสร้างอำนาจรัฐ วันที่ ${ev.date} (ศักราช ${ev.year}) ณ ${stA.flag || ''} ${stA.name} (ระบอบ ${stA.regimeCategory || 'Democracy'}) ได้เกิดเหตุการณ์สำคัญ: ${ev.rawText}`,
        `ภายใต้สมการอำนาจที่ไม่มีใครได้ทั้งหมด (Zero-Sum Political Economy) การผลักดัน "${focusTitle}" โดยฝ่ายบริหารของ ${leaderA} (เสียงในสภา ${parl.coalitionSeats} ต่อ ${parl.oppositionSeats} ที่นั่ง) ได้ดึงทรัพยากรและอำนาจไปสู่มือของ **ผู้ได้ประโยชน์ (${winnersTxt})** ขณะที่สร้างความสูญเสียโดยตรงแก่ **ผู้เสียประโยชน์ (${losersTxt})**`,
        `พงศาวดารได้จารึกไว้ว่า กฎหมายและนโยบายฉบับนี้ไม่ได้เป็นเพียงตัวอักษรบนหน้ากระดาษ แต่ได้เปลี่ยนแปลงดัชนีเศรษฐกิจ งบประมาณแผ่นดิน อิทธิพลกองทัพ และจุดชนวนปฏิกิริยาตอบโต้ทางการเมืองที่เขย่าเสถียรภาพของ ${shortNameTh(stA)} อย่างแท้จริง`
      );
      pPress.push(
        `[สกู๊ปข่าวเจาะลึกสภานิติบัญญัติและทำเนียบรัฐบาล — ${city ? city.name.split(' (')[0] : stA.name.split(' (')[0]}] ผู้สื่อข่าวการเมืองรายงานเกาะติดบรรยากาศการชิงไหวชิงพริบในสภาและทำเนียบรัฐบาล: ${ev.text}`,
        `รายงานสืบสวนเปิดเผยว่า เบื้องหลังการผลักดัน "${focusTitle}" มีแรงผลักดันสำคัญจาก "${sponsorTxt}" ที่เดินเกมต่อรองผลประโยชน์อย่างหนัก ขณะที่กลุ่มผู้เสียผลประโยชน์ (${losersTxt}) ออกแถลงการณ์คัดค้านอย่างรุนแรง พร้อมขู่ใช้มาตรการตอบโต้ทั้งในสภา บนท้องถนน และในตลาดการเงิน`,
        `ประชาชนและสื่อมวลชนต่างตั้งคำถามถึงผลกระทบระยะยาวต่อความเหลื่อมล้ำ เสถียรภาพรัฐบาล (${stA.stability}%) และความสัมพันธ์กับมหาอำนาจต่างชาติที่ถือครองผลประโยชน์อยู่ในประเทศ`
      );
      pIntel.push(
        `[แฟ้มลับข่าวกรองความมั่นคงภายใน — ผ่าโครงข่ายผู้หนุนหลังและการตอบโต้] การวิเคราะห์เครือข่ายอำนาจใน ${stA.name} ชี้ว่า กติกาของระบอบ "${stA.regimeCategory || 'Democracy'}" กำหนดให้กลุ่มผู้ถืออำนาจตัวจริงสามารถใช้กลไกกฎหมายและคำสั่งฝ่ายบริหารเพื่อรวบผลประโยชน์ โดยมี "${sponsorTxt}" เป็นผู้ชักใยอยู่เบื้องหลัง`,
        `สำนักข่าวกรองประเมินความเสี่ยงด้านการตอบโต้ (Retaliation Risk): ฝ่ายที่สูญเสียผลประโยชน์ (${losersTxt}) กำลังเคลื่อนไหวตอบโต้ใน 3 ระดับ ได้แก่ (1) ระดับบุคคล: ส.ส.พรรคร่วมขู่ถอนตัว หรือนายพล (${cmdA}) เริ่มสะสมความไม่พอใจ (${Math.round(stA.politicalPressures?.militaryInfluence ?? 50)}% อิทธิพลทหาร), (2) ระดับกลุ่มทุน: การเทขายพันธบัตรและย้ายฐานการผลิต, และ (3) ระดับมหาอำนาจต่างชาติ: การคว่ำบาตรทางการค้าหรือส่งเงินลับหนุนฝ่ายตรงข้าม`,
        `หากรัฐบาลของ ${leaderA} ไม่สามารถควบคุมแรงเสียดทานนี้ได้ อาจนำไปสู่การเปลี่ยนขั้วอำนาจหรือการปรับเปลี่ยนระบอบการปกครอง (Regime Shift) ในระยะต่อไป`
      );
    } else if (['DISASTER', 'DISASTER_AID', 'DISASTER_SITREP'].includes(ev.category)) {
      const dis = (world.disasterV240 && ((world.disasterV240.active || []).find((d) => stA && d.stateId === stA.id) || (world.disasterV240.active || [])[0] || (world.disasterV240.archive || [])[0])) || null;
      const leaderA = npcsA.head ? `${npcsA.head.name}` : `ผู้นำ ${shortNameTh(stA)}`;
      const deadCnt = dis ? dis.casualties.dead : 420;
      const injCnt = dis ? dis.casualties.injured : 1470;
      const homeM = dis ? dis.casualties.homelessM : 0.085;
      const dmgB = dis ? dis.damageB : +(stA.gdpB * 0.012).toFixed(2);
      const aidB = dis ? dis.aidReceivedB : +(dmgB * 0.18).toFixed(2);
      const rScore = dis ? Math.round(dis.responseScore || 62) : 62;
      const rLabel = dis ? (dis.responseLabel || 'ตอบสนองได้ตามมาตรฐาน') : 'ตอบสนองได้ตามมาตรฐาน';
      const curPhase = dis ? dis.phase : 'RELIEF';
      pChronicle.push(
        `ในบันทึกพงศาวดารภัยพิบัติและมนุษยธรรมแห่งศักราช ${ev.year} (วันที่ ${ev.date}) ได้จารึกวิกฤตการณ์ครั้งใหญ่ที่เกิดขึ้น ณ ${stA.flag || ''} ${stA.name}${city ? ` บริเวณเมือง ${city.name}` : ''} โดยมีรายละเอียดเริ่มต้นว่า: ${ev.rawText}`,
        `มหันตภัยครั้งนี้สร้างความสูญเสียอย่างหนัก โดยมีผู้เสียชีวิต ${deadCnt.toLocaleString()} ราย บาดเจ็บ ${injCnt.toLocaleString()} ราย และประชาชนไร้ที่อยู่อาศัยกว่า ${(homeM * 1000).toLocaleString()} พันคน มูลค่าความเสียหายทางเศรษฐกิจสูงถึง $${dmgB}B ขณะที่รัฐบาลของ ${leaderA} ได้รับการประเมินประสิทธิภาพการรับมือที่ ${rScore}/100 คะแนน (${rLabel})`,
        `พงศาวดารบันทึกว่า เหตุการณ์ที่กำลังอยู่ในระยะ "${curPhase}" และได้รับความช่วยเหลือจากนานาชาติรวม $${aidB}B นี้ ได้กลายเป็นบททดสอบครั้งสำคัญของความพร้อมโครงสร้างพื้นฐาน การคลังสาธารณะ และการทูตภัยพิบัติของ ${shortNameTh(stA)}`
      );
      pPress.push(
        `[รายงานสดจากศูนย์บัญชาการกู้ภัยส่วนหน้า — ${city ? city.name.split(' (')[0] : stA.name.split(' (')[0]}] ผู้สื่อข่าวภาคสนามรายงานท่ามกลางภารกิจค้นหาและกู้ภัยตลอด 24 ชั่วโมงภายหลังมีรายงานว่า: ${ev.text}`,
        `โรงพยาบาลสนามและศูนย์พักพิงชั่วคราวต้องรองรับผู้ประสบภัยไร้ที่อยู่อาศัยถึง ${(homeM * 1000).toLocaleString()} พันคน ท่ามกลางความเสียหายของระบบคมนาคมและโครงสร้างพื้นฐานเมืองที่เหลือความพร้อม ${city ? Math.round(city.infrastructure || 65) : 65}% สื่อมวลชนและประชาชนต่างจับตาการทำงานของฝ่ายบริหารที่ทำคะแนนตอบสนองได้ ${rScore}/100 (${rLabel})`,
        `ในขณะเดียวกัน ขบวนเครื่องบินลำเลียงสิ่งของบรรเทาทุกข์และเงินช่วยเหลือรวม $${aidB}B จากนานาชาติได้ทยอยเดินทางถึงพื้นที่ ช่วยบรรเทาแรงกดดันด้านงบประมาณคงคลัง ($${stA.treasuryB}B) ของรัฐบาล ${leaderA}`
      );
      pIntel.push(
        `[แฟ้มประเมินความมั่นคงและผลกระทบเชิงระบบจากภัยพิบัติ] ศูนย์วิเคราะห์ข่าวกรองประเมินว่า ความเสียหาย $${dmgB}B จากภัยพิบัติส่งผลกระทบโดยตรงต่อห่วงโซ่อุปทานการผลิตของ ${shortNameTh(stA)} (อุตสาหกรรมเมือง ${city ? Math.round(city.industry || 70) : 70}%, เกษตรกรรม ${city ? Math.round(city.agriculture || 70) : 70}%) และกดดันความสามารถส่งกำลังบำรุงทางทหารในช่วงระยะ ${curPhase}`,
        `ในมิติการคลัง การเบิกจ่ายงบเยียวยาฉุกเฉินทำให้หนี้สาธารณะของ ${shortNameTh(stA)} ขยับสู่ ${stA.sovereignDebt?.debtToGdpPct ?? 60}% ของ GDP (Bond Yield ${stA.sovereignDebt?.bondYieldPct ?? 3.8}%) และหากคะแนนการรับมือ (${rScore}/100) ต่ำกว่าเกณฑ์ อาจจุดชนวนเรื่องอื้อฉาวการละเลยต่อภัยพิบัติ (DISASTER_NEGLIGENCE) หรือเพิ่มความไม่พอใจในกองทัพ`,
        `สำนักข่าวกรองแนะนำให้เฝ้าระวังทั้งความเสี่ยงที่ศัตรูจะฉวยโอกาสทางทหารในช่วงที่กองทัพต้องแบ่งกำลังไปกู้ภัย และการเปลี่ยนแปลงความสัมพันธ์ทางการทูตผ่านการช่วยเหลือด้านมนุษยธรรม`
      );
    } else if (['SCANDAL', 'TRIAL', 'SCANDAL_EXPOSE'].includes(ev.category)) {
      const sc = (world.scandalV240 && ((world.scandalV240.active || []).find((s) => stA && s.stateId === stA.id) || (world.scandalV240.active || [])[0] || (world.scandalV240.archive || [])[0])) || null;
      const subj = (sc && sc.subjectId && world.npcs[sc.subjectId]) || person || npcsA.head;
      const inv = (sc && sc.investigatorId && world.npcs[sc.investigatorId]) || null;
      const whis = (sc && sc.whistleblowerId && world.npcs[sc.whistleblowerId]) || null;
      const evScore = sc ? Math.round(sc.evidence || 55) : 58;
      const outScore = sc ? Math.round(sc.publicOutrage || 62) : 64;
      const covCnt = sc ? (sc.coverUpAttempts || 0) : 1;
      const stg = sc ? sc.stage : 'INVESTIGATION';
      pChronicle.push(
        `ในบันทึกพงศาวดารการเมืองและกระบวนการยุติธรรมแห่งศักราช ${ev.year} (วันที่ ${ev.date}) ณ ${stA.flag || ''} ${stA.name} ได้เกิดวิกฤตศรัทธาครั้งใหญ่ที่สั่นคลอนสถาบันทางการเมือง: ${ev.rawText}`,
        `คดีอื้อฉาวที่พัวพันถึง ${subj ? subj.name : 'เจ้าหน้าที่ระดับสูง'} (${sc ? sc.subjectRole : 'ผู้บริหารรัฐ'}) กำลังดำเนินอยู่ในระยะ "${stg}" โดยมีน้ำหนักพยานหลักฐานอยู่ที่ ${evScore}/100 และกระแสความโกรธแค้นของสังคมอยู่ที่ ${outScore}/100 ท่ามกลางการไต่สวนอย่างเข้มข้นของ ${inv ? inv.name : 'คณะผู้ไต่สวนอิสระ'}`,
        `พงศาวดารได้บันทึกว่า ไม่ว่าบทสรุปของคดีจะจบลงด้วยการลงโทษจำคุก การกดดันให้ลาออก หรือการยกฟ้อง เหตุการณ์นี้ได้ทิ้งรอยร้าวไว้ในเสถียรภาพรัฐบาล (${stA.stability}%) และความเชื่อมั่นของประชาชน (${stA.approval}%) อย่างลึกซึ้ง`
      );
      pPress.push(
        `[สกู๊ปข่าวสืบสวนพิเศษ — ผ่าแฟ้มลับเรื่องอื้อฉาวแห่งปีใน ${stA.name.split(' (')[0]}] สำนักข่าวสืบสวนเกาะติดความคืบหน้าคดีร้อนที่กำลังเป็นทอล์กออฟเดอะทาวน์: ${ev.text}`,
        `ข้อมูลจากผู้เปิดโปง (${whis ? whis.name : 'แหล่งข่าวระดับสูงในหน่วยงาน'}) และเอกสารที่หลุดออกมาสู่สื่อมวลชนทำให้ดัชนีความไม่พอใจของประชาชนพุ่งขึ้นแตะ ${outScore}/100 ขณะที่คณะผู้ไต่สวนนำโดย ${inv ? inv.name : 'อัยการพิเศษ'} รวบรวมพยานหลักฐานได้แล้วถึง ${evScore}/100 แม้จะมีความพยายามแทรกแซงปกปิดคดีถึง ${covCnt} ครั้ง`,
        `หน้าอาคารรัฐสภาและศาลสูงมีกลุ่มผู้ชุมนุมและสื่อมวลชนเฝ้าติดตามการไต่สวนอย่างเนืองแน่น โดยแกนนำฝ่ายค้านประกาศเตรียมยื่นญัตติอภิปรายไม่ไว้วางใจและเรียกร้องให้แสดงความรับผิดชอบทางการเมืองทันที`
      );
      pIntel.push(
        `[แฟ้มวิเคราะห์ข่าวกรองการเมืองภายใน — ผลกระทบคดีอื้อฉาวต่อดุลอำนาจรัฐ] การประเมินเชิงลึกชี้ว่า เรื่องอื้อฉาวในระยะ "${stg}" (หลักฐาน ${evScore}/100, ความโกรธแค้นสังคม ${outScore}/100) กำลังกัดกร่อนคะแนนนิยมรัฐบาลของ ${shortNameTh(stA)} (ปัจจุบัน ${Math.round(stA.politicalPressures?.governmentPopularity ?? stA.approval)}%) และเพิ่มแรงกดดันการทุจริตเป็น ${Math.round(stA.politicalPressures?.corruptionPressure ?? 45)}%`,
        `ในระบอบ "${stA.regimeCategory || 'Democracy'}" ค่าความเป็นอิสระของตุลาการและระดับการควบคุมสื่อ (${Math.round(stA.informationOps?.mediaControl ?? 45)}%) จะเป็นตัวชี้ขาดผลการตัดสิน หากผู้ต้องหาถูกตัดสินว่ามีความผิดจะเกิดการจัดระเบียบตำแหน่งใหม่ทันที แต่หากมีการปกปิดหรือยกฟ้องอย่างไม่โปร่งใส อาจผลักดันให้ผู้เปิดโปงตัดสินใจแปรพักตร์ไปต่างประเทศ`,
        `สำนักข่าวกรองเตือนว่า หากคดีนี้เชื่อมโยงกับการรั่วไหลของความลับทางราชการหรือผู้บริหารระดับผู้นำประเทศ มีโอกาสสูงที่จะนำไปสู่การยุบสภาเลือกตั้งฉับพลัน หรือการเคลื่อนไหวของกลุ่มนายพลในกองทัพ`
      );
    } else if (['DYNASTY', 'ROYAL_COURT_CHRONICLE'].includes(ev.category)) {
      const housesSt = Object.values((world.kinV250 && world.kinV250.houses) || {}).filter((h) => stA && h.stateId === stA.id);
      const topH = housesSt.sort((a, b) => (b.prestige || 0) - (a.prestige || 0))[0] || Object.values((world.kinV250 && world.kinV250.houses) || {})[0] || { name: 'ตระกูลชนชั้นนำ', prestige: 72, wealthM: 85, type: 'POLITICAL', memberIds: [] };
      const leaderA = npcsA.head ? npcsA.head.name : `ประมุขแห่ง ${shortNameTh(stA)}`;
      const ruleLbl = (stA && stA.successionRuleV250) ? stA.successionRuleV250 : 'PRIMOGENITURE';
      pChronicle.push(
        `ในบันทึกพงศาวดารราชสำนักและเครือข่ายตระกูลแห่งศักราช ${ev.year} (วันที่ ${ev.date}) ณ ${stA.flag || ''} ${stA.name} ได้จารึกเหตุการณ์สำคัญทางสายเลือดและการสืบทอดอำนาจ: ${ev.rawText}`,
        `ศูนย์กลางของเหตุการณ์เชื่อมโยงกับ "${topH.name}" (ประเภท ${topH.type}, เกียรติยศตระกูล ${Math.round(topH.prestige || 70)}/100, ทรัพย์สินรวม $${(topH.wealthM || 65).toFixed(1)}M, สมาชิก ${topH.memberIds ? topH.memberIds.length : 4} คน) ภายใต้โครงสร้างอำนาจของ ${leaderA} และกฎมณเฑียรบาล/ธรรมเนียมสืบทอดแบบ ${ruleLbl}`,
        `พงศาวดารบันทึกไว้ว่า ความเคลื่อนไหวของสายเลือด การสมรสข้ามตระกูล และความบาดหมางในหมู่ชนชั้นนำครั้งนี้ ได้ส่งผลกระทบโดยตรงต่อความชอบธรรมของระบอบ เสถียรภาพรัฐบาล (${stA.stability}%) และดุลอำนาจในรุ่นถัดไป`
      );
      pPress.push(
        `[สกู๊ปพิเศษเจาะลึกตระกูลการเมืองและราชสำนัก — ${city ? city.name.split(' (')[0] : stA.name.split(' (')[0]}] สื่อมวลชนและนักวิเคราะห์การเมืองเกาะติดความเคลื่อนไหวของตระกูลใหญ่ภายหลังมีรายงานว่า: ${ev.text}`,
        `แหล่งข่าวใกล้ชิดตระกูล "${topH.name}" เปิดเผยว่า การจัดวางทายาทและเครือข่ายสายสัมพันธ์ในครั้งนี้สะท้อนถึงความพยายามรักษาฐานอำนาจที่มีเกียรติยศสูงถึง ${Math.round(topH.prestige || 70)}/100 และความมั่งคั่ง $${(topH.wealthM || 65).toFixed(1)}M ท่ามกลางเสียงวิพากษ์วิจารณ์จากทั้งฝ่ายสนับสนุนและฝ่ายต่อต้านระบบอุปถัมภ์`,
        `ประชาชนใน ${shortNameTh(stA)} (คะแนนนิยมรัฐบาล ${stA.approval}%) ต่างเฝ้าจับตาว่าบทบาทของทายาทรุ่นใหม่และการสมรสทางการเมืองจะนำพาประเทศไปสู่ความมั่นคงหรือจุดชนวนศึกสายเลือดครั้งใหม่`
      );
      pIntel.push(
        `[แฟ้มวิเคราะห์โครงข่ายสายเลือดและกลุ่มอิทธิพล — ชั้นความลับสำนักข่าวกรอง] การทำแผนผังเครือญาติ (Kinship Graph V2.5) ชี้ว่า "${topH.name}" มีพันธมิตรสมรสและความแค้นระหว่างตระกูลที่เป็นตัวแปรชี้ขาดในการแต่งตั้งตำแหน่งสำคัญของ ${shortNameTh(stA)}`,
        `ในกรณีที่เกิดตำแหน่งว่างลงหรือเกิดวิกฤตสืบราชสมบัติ กฎ "${ruleLbl}" และค่าความทะเยอทะยานของทายาทจะเป็นตัวกำหนดว่าอำนาจจะเปลี่ยนผ่านอย่างราบรื่นหรือนำไปสู่การแทรกแซงของกองทัพและมหาอำนาจต่างชาติที่ถือสิทธิ์อ้างบัลลังก์ (Claims)`,
        `สำนักข่าวกรองประเมินว่า หากระดับความแค้นสายเลือด (Blood Feud) พุ่งเกิน 70 หรือเกิดการแต่งตั้งเครือญาติซ้ำซ้อน จะทำให้แรงกดดันการทุจริต (${Math.round(stA.politicalPressures?.corruptionPressure ?? 35)}%) และความเสี่ยงแผนลอบสังหารล้างแค้นพุ่งสูงขึ้นทันที`
      );
    } else if (['REFERENDUM', 'REFERENDUM_SPECIAL'].includes(ev.category)) {
      const ref = (world.undergroundV250 && ((world.undergroundV250.referendums || []).find((r) => stA && r.stateId === stA.id) || (world.undergroundV250.referendums || [])[0] || (world.undergroundV250.referendumArchive || [])[0])) || null;
      const leaderA = npcsA.head ? npcsA.head.name : `ผู้นำ ${shortNameTh(stA)}`;
      const yesVal = ref ? Math.round(ref.yesPct || 52) : 54;
      const turnVal = ref ? Math.round(ref.turnoutPct || 68) : 68;
      const legalVal = ref ? ref.legal : 'CONTESTED';
      const typeVal = ref ? ref.typeId : 'AUTONOMY';
      pChronicle.push(
        `ในบันทึกพงศาวดารประชามติและอธิปไตยแห่งศักราช ${ev.year} (วันที่ ${ev.date}) ณ ${stA.flag || ''} ${stA.name} ได้เกิดการตัดสินใจครั้งประวัติศาสตร์ผ่านคูหาลงคะแนน: ${ev.rawText}`,
        `การลงประชามติประเภท "${typeVal}" (สถานะทางกฎหมาย: ${legalVal}, เรียกจัดโดย ${ref ? ref.calledBy : 'REGIONAL_PARLIAMENT'}) มีตัวเลขคะแนนเสียงเห็นชอบอยู่ที่ ${yesVal}% และอัตราผู้มาใช้สิทธิ์ ${turnVal}% ท่ามกลางการเผชิญหน้าทางการเมืองระหว่างรัฐบาลของ ${leaderA} กับกลุ่มผู้ผลักดันญัตติ`,
        `พงศาวดารได้จารึกไว้ว่า ผลลัพธ์จากหีบเลือกตั้งครั้งนี้ได้เปลี่ยนสมการอำนาจระหว่างส่วนกลางกับภูมิภาค รวมถึงทิศทางพันธมิตรและรัฐธรรมนูญของ ${shortNameTh(stA)} อย่างถึงราก`
      );
      pPress.push(
        `[รายงานสดเกาะติดศึกประชามติชี้ชะตา — ${city ? city.name.split(' (')[0] : stA.name.split(' (')[0]}] ผู้สื่อข่าวภาคสนามรายงานบรรยากาศหน้าหน่วยลงคะแนนและเวทีปราศรัยของทั้งสองฝั่งภายหลังมีรายงานว่า: ${ev.text}`,
        `ผลสำรวจความคิดเห็นและการนับคะแนนล่าสุดชี้ว่า คะแนนฝ่ายเห็นชอบ (YES) อยู่ที่ ${yesVal}% ต่อฝ่ายไม่เห็นชอบ ${100 - yesVal}% โดยมีประชาชนออกมาใช้สิทธิ์ ${turnVal}% ท่ามกลางข้อถกเถียงเรื่องความชอบธรรมทางกฎหมาย (${legalVal})`,
        `แกนนำฝ่ายสนับสนุนและฝ่ายรัฐบาลของ ${leaderA} ต่างออกแถลงการณ์อ้างความชอบธรรมจากเสียงของประชาชน ขณะที่ตลาดการเงินและนานาชาติเฝ้าติดตามผลกระทบหลังปิดหีบอย่างใกล้ชิด`
      );
      pIntel.push(
        `[แฟ้มประเมินความมั่นคงและฉากทัศน์หลังประชามติ] ศูนย์ข่าวกรองภายในวิเคราะห์ว่า ประชามติ "${typeVal}" (สถานะ ${legalVal}, เสียงเห็นชอบ ${yesVal}%) ขับเคลื่อนด้วยระดับความต้องการปกครองตนเอง (${city?.regionalPolitics?.regionalParliament?.autonomyDemandPct ?? 60}%) และความคับข้องใจในพื้นที่ (${city ? Math.round(city.resentment || 45) : 45}%)`,
        `หากผลประชามติผ่านความเห็นชอบแต่มีสถานะเป็น CONTESTED หรือ ILLEGAL รัฐบาลกลางมีแนวโน้มสูงที่จะปฏิเสธการรับรองและใช้มาตรการปราบปราม ซึ่งจะผลักดันให้ขบวนการในพื้นที่ยกระดับสู่การจับอาวุธ (ARMED) ทันที`,
        `ในทางกลับกัน หากเป็นประชามติแก้ไขรัฐธรรมนูญที่ผ่านความเห็นชอบ จะทำให้ดัชนีอำนาจฝ่ายบริหาร (Executive Power: ${Math.round(stA.executivePowerV250 ?? 55)}/100) พุ่งสูงขึ้นและเสี่ยงต่อภาวะประชาธิปไตยถดถอย`
      );
    } else if (['SEPARATISM', 'TERROR', 'INSURGENCY_BRIEF'].includes(ev.category)) {
      const mov = (world.undergroundV250 && ((world.undergroundV250.movements || []).find((m) => stA && m.stateId === stA.id) || (world.undergroundV250.movements || [])[0] || (world.undergroundV250.movementArchive || [])[0])) || null;
      const atk = (world.undergroundV250 && ((world.undergroundV250.attacks || []).find((a) => stA && a.stateId === stA.id) || (world.undergroundV250.attacks || [])[0])) || null;
      const leaderA = npcsA.head ? npcsA.head.name : `ผู้นำ ${shortNameTh(stA)}`;
      const cmdA = npcsA.commander ? npcsA.commander.name : 'ผบ.ทหารสูงสุด';
      const movName = mov ? mov.name : 'ขบวนการแนวร่วมปลดปล่อยส่วนภูมิภาค';
      const movStr = mov ? Math.round(mov.strength || 48) : 48;
      const movPhase = mov ? mov.phase : 'MOBILIZED';
      const threatLvl = Math.round(stA.terrorThreatV250 ?? 35);
      const postLvl = Math.round(stA.securityPostureV250 ?? 45);
      pChronicle.push(
        `ในบันทึกพงศาวดารความมั่นคงภายในและขบวนการใต้ดินแห่งศักราช ${ev.year} (วันที่ ${ev.date}) ณ ${stA.flag || ''} ${stA.name}${city ? ` บริเวณเมือง ${city.name}` : ''} ได้เกิดเหตุการณ์สำคัญ: ${ev.rawText}`,
        `ท่ามกลางการเคลื่อนไหวของ "${movName}" (ระยะ ${movPhase}, ความแข็งแกร่ง ${movStr}/100, แนวร่วมมวลชน ${mov ? Math.round(mov.popularSupport || 50) : 50}%) และดัชนีภัยคุกคามก่อการร้ายที่ระดับ ${threatLvl}/100 รัฐบาลของ ${leaderA} ได้ปรับระดับมาตรการรัฐความมั่นคง (Security Posture) สู่ ${postLvl}/100`,
        `พงศาวดารบันทึกไว้ว่า การปะทะกันระหว่างอำนาจรัฐส่วนกลางกับขบวนการแบ่งแยกดินแดนและเครือข่ายก่อการร้ายครั้งนี้ ได้ทดสอบขีดจำกัดของกองทัพ งบประมาณแผ่นดิน และสมดุลระหว่างเสรีภาพพลเมืองกับความมั่นคงของชาติ`
      );
      pPress.push(
        `[รายงานพิเศษเกาะติดวิกฤตขบวนการแบ่งแยกดินแดนและภัยก่อการร้าย — ${city ? city.name.split(' (')[0] : stA.name.split(' (')[0]}] ผู้สื่อข่าวความมั่นคงรายงานจากพื้นที่ควบคุมพิเศษภายหลังมีรายงานว่า: ${ev.text}`,
        `เจ้าหน้าที่ฝ่ายความมั่นคงภายใต้การสั่งการของ ${cmdA} ได้ตั้งด่านตรวจค้นและยกระดับการรักษาความปลอดภัยขั้นสูงสุดในเขตเมืองยุทธศาสตร์ (ความปลอดภัยเมือง ${city ? Math.round(city.safety || 65) : 65}%) ขณะที่ "${movName}" ยังคงเคลื่อนไหวอยู่ในระยะ ${movPhase} ด้วยกำลังความเข้มแข็ง ${movStr}/100${atk ? ` และเกิดเหตุโจมตีที่ทำให้มีผู้เสียชีวิต ${atk.dead} ราย` : ''}`,
        `นักวิชาการและองค์กรสิทธิพลเมืองออกมาเตือนว่า การใช้นโยบายปราบปรามอย่างรุนแรงและการยกระดับ Security Posture (${postLvl}/100) อาจยิ่งเพิ่มความคับข้องใจของคนในพื้นที่ให้รุนแรงขึ้น`
      );
      pIntel.push(
        `[แฟ้มลับสำนักต่อต้านข่าวกรองและปราบปรามการก่อการร้าย] การวิเคราะห์โครงข่ายของ "${movName}" (อุดมการณ์ ${mov ? mov.ideology : 'ETHNIC'}, สัดส่วนสายพิราบ ${mov ? Math.round((mov.moderateShare || 0.5) * 100) : 50}%) ชี้ว่าปัจจัยขับเคลื่อนหลักมาจากความไม่พอใจสะสมในกลุ่มเมืองคลัสเตอร์${mov && mov.sponsorId ? ` และการสนับสนุนลับจาก ${shortNameTh(world.states[mov.sponsorId])}` : ''}`,
        `ในมิติการทหารและการคลัง การรับมือขบวนการในระยะ ${movPhase} และภัยก่อการร้าย (${threatLvl}/100) สร้างภาระต่อขวัญกำลังใจกองทัพ (${Math.round(stA.militaryReadiness?.morale ?? 78)}%) และอัตราผลตอบแทนพันธบัตรรัฐบาล (${stA.sovereignDebt?.bondYieldPct ?? 3.8}%)`,
        `สำนักข่าวกรองเตือนว่า ถ้าความแข็งแกร่งเกิน 55 และมีผู้สนับสนุนต่างชาติ จะเข้าสู่ขั้นติดอาวุธ (ARMED) และหากความแข็งแกร่งทะลุ 80 ในขณะที่เสถียรภาพรัฐต่ำกว่า 40 ขบวนการจะประกาศเอกราชแยกเป็นรัฐใหม่ทันที`
      );
    } else if (['DEFECTION', 'ASSASSINATION', 'SHADOW_OPS_FILE'].includes(ev.category)) {
      const def = (world.defectionV240 && ((world.defectionV240.defectors || [])[0] || (world.defectionV240.archive || [])[0])) || null;
      const plot = (world.assassinationV240 && ((world.assassinationV240.plots || [])[0] || (world.assassinationV240.archive || [])[0])) || null;
      const leaderA = npcsA.head ? `${npcsA.head.name}` : `ผู้นำ ${shortNameTh(stA)}`;
      const spyKeys = Object.keys(world.spyNetworks || {}).filter((k) => stA && k.includes(stA.id));
      const netStr = spyKeys.length > 0 ? Math.round(world.spyNetworks[spyKeys[0]].networkStrength || 45) : 48;
      pChronicle.push(
        `ในบันทึกพงศาวดารสงครามเงาและปฏิบัติการลับแห่งศักราช ${ev.year} (วันที่ ${ev.date}) ได้จารึกเหตุการณ์สะเทือนขวัญที่เกี่ยวข้องกับ ${stA.flag || ''} ${stA.name}${stB ? ` และ ${stB.flag || ''} ${stB.name}` : ''}: ${ev.rawText}`,
        `ท่ามกลางการขับเคี่ยวทางข่าวกรอง (ระดับต่อต้านข่าวกรองของ ${shortNameTh(stA)} ${stA.counterIntelLevel || 65}/100, ความเข้มแข็งเครือข่ายสายลับ ${netStr}/100) การแปรพักตร์ของบุคลากรหลักและแผนลอบสังหารบุคคลสำคัญได้เปลี่ยนโฉมหน้าความมั่นคงของรัฐในพริบตา`,
        `พงศาวดารบันทึกไว้ว่า ปฏิบัติการในเงามืดครั้งนี้ได้ส่งผลกระทบโดยตรงต่อความพร้อมรบทางทหาร แต้มวิจัยเทคโนโลยี ขวัญกำลังใจของกองทัพภาคสนาม และอาจกลายเป็นชนวนเหตุแห่งการกวาดล้างใหญ่หรือสงครามเต็มรูปแบบ`
      );
      pPress.push(
        `[รายงานพิเศษความมั่นคงและข่าวกรองระหว่างประเทศ — ${city ? city.name.split(' (')[0] : stA.name.split(' (')[0]}] สำนักข่าวระดับโลกเกาะติดวิกฤตความมั่นคงครั้งใหญ่ภายหลังมีรายงานยืนยันว่า: ${ev.text}`,
        `มาตรการรักษาความปลอดภัยในเมืองหลวงและฐานทัพสำคัญของ ${shortNameTh(stA)} ถูกยกระดับสู่ขั้นสูงสุด ท่ามกลางกระแสข่าวลือเรื่องการรั่วไหลของแฟ้มยุทธการลับและการออกหมายจับข้ามพรมแดน ขณะที่เสถียรภาพของประเทศเคลื่อนไหวอยู่ที่ ${stA.stability}% และคะแนนนิยมรัฐบาลอยู่ที่ ${stA.approval}%`,
        `นักวิเคราะห์ความมั่นคงชี้ว่า เหตุการณ์นี้สร้างความหวาดระแวงอย่างรุนแรงในหมู่ชนชั้นนำของ ${leaderA}${stB ? ` และทำให้ความสัมพันธ์ทางการทูตกับ ${shortNameTh(stB)} ตึงเครียดหนักขึ้นทันที` : ''}`
      );
      pIntel.push(
        `[แฟ้มลับสุดยอด — สำนักต่อต้านข่าวกรองและปฏิบัติการพิเศษ] การตรวจสอบร่องรอยปฏิบัติการชี้ว่า เหตุการณ์นี้เชื่อมโยงโดยตรงกับโครงข่ายจารกรรม (${netStr}/100) และความเปราะบางภายในของตัวละครสำคัญ (${def ? `กรณีแปรพักตร์ด้วยแรงจูงใจ ${def.motive}` : plot ? `แผนปฏิบัติการชนิด ${plot.kind} ระยะ ${plot.stage}` : 'ปฏิบัติการลับข้ามพรมแดน'})`,
        `ผลกระทบเชิงระบบที่เกิดขึ้นทันทีคือการสูญเสียความลับทางทหาร/แต้มวิจัย R&D (${stA.researchPoints || 120} แต้ม) การเปิดโปงเครือข่ายสายลับที่กำลังปฏิบัติการ (Compromised Intelligence Ops) หรือการเสียขวัญของกองทัพภาคสนามหากผู้บัญชาการตกเป็นเป้าหมาย`,
        `สำนักข่าวกรองเตือนให้ระวังปฏิบัติการตอบโต้เป็นลูกโซ่ (Retaliation Chain สูงสุด 3 ระดับ) ทั้งการส่งทีมล่าตัวคนทรยศ (TRAITOR_HUNT) การลอบสังหารล้างแค้น (REVENGE) หรือการประกาศมาตรการคว่ำบาตรและสงคราม`
      );
    } else {
      const leaderA = npcsA.head ? `${npcsA.head.name} (${npcsA.head.positionTitle || 'ผู้นำรัฐ'})` : `คณะผู้นำแห่ง ${stA.name}`;
      const leaderB = stB ? (npcsB.head ? `${npcsB.head.name}` : `รัฐบาล ${shortNameTh(stB)}`) : null;
      const cityGov = (city && city.governorId && world.npcs[city.governorId]) ? world.npcs[city.governorId] : null;
      const cb = stA && stA.centralBank ? stA.centralBank : null;
      const debt = stA && stA.sovereignDebt ? stA.sovereignDebt : null;

      pChronicle.push(
        `ในบันทึกพงศาวดารโลก วันที่ ${ev.date} (ศักราช ${ev.year}) ได้เกิดเหตุการณ์สำคัญในหมวด "${ev.categoryLabelTh}" ซึ่งมีศูนย์กลางอยู่ที่ ${stA.flag || ''} ${stA.name}${stB ? ` และเชื่อมโยงถึง ${stB.flag || ''} ${stB.name}` : ''}${city ? ` ณ มหานคร ${city.name}` : ''} โดยเหตุการณ์เริ่มต้นจาก: ${ev.rawText}`,
        `เมื่อพิจารณาบริบททางประวัติศาสตร์และโครงสร้างอำนาจในขณะนั้น ${stA.name} ภายใต้การนำของ ${leaderA} กำลังบริหารประเทศท่ามกลางระดับเสถียรภาพ ${stA.stability}% คะแนนนิยมประชาชน ${stA.approval}% และขนาดเศรษฐกิจ GDP $${stA.gdpB}B (งบประมาณคงคลัง $${stA.treasuryB}B) การตัดสินใจและเหตุการณ์ที่เกิดขึ้นในวันนี้จึงไม่ได้เป็นเพียงเหตุการณ์เฉพาะหน้า แต่เป็นผลพวงจากการสั่งสมแรงกดดันทางการเมือง เศรษฐกิจ และดุลอำนาจระหว่างกลุ่มการเมืองภายในประเทศ`,
        `พงศาวดารได้บันทึกไว้ว่า ผลลัพธ์ของเหตุการณ์นี้ได้สร้างแรงกระเพื่อมไปทั่วสถาบันหลักของรัฐ ทั้งทำเนียบรัฐบาล รัฐสภา กองทัพ${cb ? ` และ ${cb.bankName}` : ''} ตลอดจนเปลี่ยนมุมมองที่นานาชาติมีต่อสถานะทางยุทธศาสตร์ของ ${shortNameTh(stA)} ในเวทีโลกอย่างมีนัยสำคัญ`
      );

      pPress.push(
        `[รายงานข่าวสืบสวนพิเศษ — ${city ? city.name.split(' (')[0] : stA.name.split(' (')[0]}] สื่อมวลชนชั้นนำและสำนักข่าวต่างประเทศรายงานเกาะติดสถานการณ์อย่างใกล้ชิดภายหลังมีรายงานว่า: ${ev.text}`,
        `บรรยากาศใน ${city ? `เมือง ${city.name} (ประชากร ${city.popM || 1.5} ล้านคน)` : `เมืองหลวงของ ${shortNameTh(stA)}`} เต็มไปด้วยความตื่นตัว ประชาชน นักธุรกิจ และนักวิชาการต่างออกมาแสดงความคิดเห็นอย่างกว้างขวาง${cityGov ? ` ขณะที่ผู้ว่าราชการเมือง ${cityGov.name} และสภาท้องถิ่นได้เรียกประชุมหน่วยงานที่เกี่ยวข้องเพื่อรับมือกับผลกระทบในพื้นที่` : ''} ด้านตลาดการเงินตอบสนองต่อข่าวสารทันที โดยค่าเงิน ${cb ? cb.currencyCode : 'ประจำชาติ'} เคลื่อนไหวที่ดัชนี ${cb ? cb.exchangeRateIndex : 100} จุด ท่ามกลางอัตราเงินเฟ้อ ${cb ? cb.inflationPct : 2.5}%`,
        `แกนนำฝ่ายค้านและตัวแทนภาคประชาสังคมในรัฐสภาได้ออกมาตั้งกระทู้ถามรัฐบาลของ ${leaderA} ถึงแผนการรองรับสถานการณ์ในระยะต่อไป ขณะที่โฆษกรัฐบาลยืนยันว่าฝ่ายบริหารมีมาตรการที่รัดกุมและพร้อมปกป้องผลประโยชน์ของประชาชนอย่างเต็มที่`
      );

      pIntel.push(
        `[แฟ้มวิเคราะห์ข่าวกรองเชิงลึก — "ทำไมจึงเกิดเหตุการณ์นี้?"] จากการประมวลผลเครือข่ายอำนาจ (Power Network) และแรงจูงใจของตัวละคร (NPC Cognition) เบื้องหลังเหตุการณ์ใน ${stA.name} สะท้อนถึงการชิงไหวชิงพริบระหว่างกลุ่มอิทธิพลทางการเมือง กองทัพ และกลุ่มทุนยุทธศาสตร์ (ความจงรักภักดีกองทัพ ${stA.militaryLoyalty || 80}%, เสถียรภาพพรรคร่วม ${stA.coalitionStability || 75}%)`,
        `${person ? `ข้อมูลแฟ้มประวัติระบุว่า ${person.name} (อำนาจจริง ${person.realInfluence || 78}/100, ความทะเยอทะยาน ${person.ambition || 75}/100, ความสามารถเชิงยุทธศาสตร์ ${person.strategicAbility || 80}/100) มีบทบาทสำคัญต่อทิศทางของเหตุการณ์นี้` : `คณะที่ปรึกษาความมั่นคงของ ${shortNameTh(stA)} ได้ชั่งน้ำหนักระหว่างความเสี่ยงภายในประเทศกับแรงกดดันจากภายนอก`}${stB ? ` โดยเฉพาะความสัมพันธ์กับ ${shortNameTh(stB)} ที่ปัจจุบันอยู่ในระดับ ${stA.relations?.[stB.id]?.score ?? 50}/100 (${stA.relations?.[stB.id]?.status || 'Neutral'})` : ''}`,
        `ในมุมมองของสำนักข่าวกรอง เหตุการณ์นี้เป็นสัญญาณบ่งชี้ว่าดุลอำนาจภายใน ${shortNameTh(stA)} กำลังเข้าสู่ช่วงหัวเลี้ยวหัวต่อ${debt ? ` โดยมีตัวแปรด้านการคลัง (หนี้สาธารณะ ${debt.debtToGdpPct}% ของ GDP, อันดับเครดิต ${debt.creditRating}, Bond Yield ${debt.bondYieldPct ?? debt.bondYield10YPct ?? 4.0}%) เป็นข้อจำกัดสำคัญในการดำเนินนโยบายขั้นถัดไป` : ''}`
      );
    }

    // Build NPC Quotes (2-3 authentic quotes from actual NPCs in the world)
    const quotes = [];
    if (isCombat && combatDetails) {
      const cd = combatDetails;
      quotes.push({
        speakerName: cd.attacker.commanderName,
        speakerRole: `ผู้บัญชาการฝ่ายรุก (${cd.attacker.shortName})`,
        stateId: cd.attacker.stateId,
        flag: cd.attacker.flag,
        personId: cd.attacker.commanderId,
        stance: 'OFFENSIVE COMMAND',
        quoteText: `“ทหารทุกนายของ ${cd.attacker.armyName} ได้พิสูจน์ความกล้าหาญในสมรภูมิ ${cd.locationName.split(' (')[0]} แม้การต้านทานจะหนักหน่วงตลอด ${cd.durationHours} ชั่วโมง แต่การประสานงานระหว่างยานเกราะ ${cd.attacker.primaryTank} และฝูงบิน ${cd.attacker.primaryFighter} ทำให้เราสร้างแรงกดดันเชิงยุทธศาสตร์ได้สำเร็จ”`
      });
      quotes.push({
        speakerName: cd.defender.commanderName,
        speakerRole: `ผู้บัญชาการฝ่ายป้องกัน (${cd.defender.shortName})`,
        stateId: cd.defender.stateId,
        flag: cd.defender.flag,
        personId: cd.defender.commanderId,
        stance: 'DEFENSIVE SHIELD',
        quoteText: `“แผ่นดินทุกตารางนิ้วที่ ${cd.locationName.split(' (')[0]} คือปราการสำคัญของชาติ กองกำลังป้องกันของเราได้ยืนหยัดต้านทานการโจมตีและสร้างความสูญเสียให้แก่ข้าศึกอย่างหนัก เราจะไม่ยอมให้แนวรบนี้พังทลายลงอย่างเด็ดขาด”`
      });
    } else if (stA) {
      if (npcsA.head) {
        quotes.push({
          speakerName: npcsA.head.name,
          speakerRole: `${npcsA.head.positionTitle || 'ผู้นำรัฐบาล'} แห่ง ${shortNameTh(stA)}`,
          stateId: stA.id,
          flag: stA.flag || '🏳️',
          personId: npcsA.head.id,
          stance: 'GOVERNMENT POSITION',
          quoteText: `“ในห้วงเวลาที่โลกและภูมิภาคกำลังเผชิญความเปลี่ยนแปลง รัฐบาล ${shortNameTh(stA)} ขอให้ประชาชนเชื่อมั่นว่าทุกการตัดสินใจของเรายึดถืออธิปไตย เสถียรภาพทางเศรษฐกิจ และความมั่นคงของชาติเป็นสำคัญสูงสุด”`
        });
      }
      if (npcsA.commander && (!npcsA.head || npcsA.commander.id !== npcsA.head.id)) {
        quotes.push({
          speakerName: npcsA.commander.name,
          speakerRole: `ผู้บัญชาการทหารสูงสุด (${shortNameTh(stA)})`,
          stateId: stA.id,
          flag: stA.flag || '🏳️',
          personId: npcsA.commander.id,
          stance: 'MILITARY & SECURITY',
          quoteText: `“กองทัพและฝ่ายความมั่นคงของ ${shortNameTh(stA)} เฝ้าติดตามสถานการณ์ตลอด 24 ชั่วโมง ทั้งด้านความพร้อมรบ สายพานส่งกำลังบำรุง และความมั่นคงภายใน เพื่อไม่ให้กลุ่มใดฉวยโอกาสสร้างความปั่นป่วนต่อประเทศ”`
        });
      }
      if (stB && npcsB.head) {
        quotes.push({
          speakerName: npcsB.head.name,
          speakerRole: `ผู้นำแห่ง ${shortNameTh(stB)}`,
          stateId: stB.id,
          flag: stB.flag || '🏳️',
          personId: npcsB.head.id,
          stance: 'BILATERAL COUNTERPART',
          quoteText: `“รัฐบาล ${shortNameTh(stB)} กำลังประเมินท่าทีและผลกระทบจากเหตุการณ์ที่เกิดขึ้นอย่างรอบด้าน เราพร้อมใช้ทั้งกลไกทางการทูตและมาตรการปกป้องผลประโยชน์แห่งชาติหากมีความจำเป็น”`
        });
      } else if (city && city.governorId && world.npcs[city.governorId]) {
        const cg = world.npcs[city.governorId];
        quotes.push({
          speakerName: cg.name,
          speakerRole: `ผู้ว่าราชการมหานคร ${city.name.split(' (')[0]}`,
          stateId: stA.id,
          flag: stA.flag || '🏳️',
          personId: cg.id,
          stance: 'REGIONAL & CITY VOICE',
          quoteText: `“ในฐานะผู้บริหารท้องถิ่นของ ${city.name.split(' (')[0]} สิ่งที่ประชาชนและสภาเมืองต้องการเห็นคือการดูแลเศรษฐกิจปากท้อง ความปลอดภัยในชีวิตและทรัพย์สิน และการจัดสรรงบประมาณที่ตอบโจทย์คนในพื้นที่อย่างแท้จริง”`
        });
      }
    }

    // Build Quantitative Impact Table
    const impactTable = [];
    if (stA) {
      const potA = calculateStateCombatPotential(world, stA.id);
      const cbA = stA.centralBank || {};
      const debtA = stA.sovereignDebt || {};
      impactTable.push(
        { label: `รัฐศูนย์กลางเหตุการณ์`, value: `${stA.flag || ''} ${stA.name}`, detail: `ระบอบ: ${stA.regimeCategory || stA.governmentType || stA.regimeType || 'Mixed'} • วัฒนธรรมการเมือง: ${stA.politicalCulture || 'Pragmatic'}` },
        { label: `เศรษฐกิจ & งบคงคลัง (${shortNameTh(stA)})`, value: `GDP $${stA.gdpB}B • คงคลัง $${stA.treasuryB}B`, detail: `หนี้สาธารณะ: ${debtA.debtToGdpPct ?? 55}% ของ GDP (อันดับเครดิต ${debtA.creditRating || 'A'})` },
        { label: `เสถียรภาพ & คะแนนนิยมรัฐบาล`, value: `เสถียรภาพ ${stA.stability}% • คะแนนนิยม ${stA.approval}%`, detail: `ความจงรักภักดีกองทัพ ${stA.militaryLoyalty ?? 80}% • ความชอบธรรม ${stA.legitimacy ?? 75}%` },
        { label: `ตลาดการเงิน & ธนาคารกลาง`, value: `${cbA.currencyCode || 'CUR'} ดัชนี ${cbA.exchangeRateIndex ?? 100} • ดอกเบี้ย ${cbA.interestRatePct ?? 3.5}%`, detail: `เงินเฟ้อ ${cbA.inflationPct ?? 2.5}% • ทุนสำรอง FX $${cbA.fxReservesB ?? 120}B • ทองคำ ${cbA.goldTonnes ?? cbA.goldReservesTons ?? 150} ตัน` },
        { label: `ศักยภาพรบ & ความพร้อมเสบียง`, value: `พลังรบรวม ${(potA.totalPower || 0).toLocaleString()} คะแนน`, detail: `ความพร้อมเสบียง ${potA.supplyReadinessPct || 85}% • ทัพบก ${(potA.landPower || 0).toLocaleString()} / ทัพฟ้า ${(potA.airPower || 0).toLocaleString()} / ทัพเรือ ${(potA.navalPower || 0).toLocaleString()}` }
      );
    }
    if (stB) {
      const relAB = (stA && stA.relations && stA.relations[stB.id]) ? stA.relations[stB.id] : null;
      impactTable.push({
        label: `รัฐคู่กรณี / พันธมิตรที่เกี่ยวข้อง`,
        value: `${stB.flag || ''} ${stB.name}`,
        detail: `GDP $${stB.gdpB}B • เสถียรภาพ ${stB.stability}% • ความสัมพันธ์ทวิภาคี: ${relAB ? `${relAB.score}/100 [${relAB.status}]` : 'N/A'}`
      });
    }
    if (city) {
      const rp = city.regionalPolitics || {};
      const par = rp.regionalParliament || {};
      impactTable.push({
        label: `เมืองยุทธศาสตร์ในรายงาน`,
        value: `🏙️ ${city.name}`,
        detail: `ประชากร ${city.popM || 1.5}M • เศรษฐกิจเมือง ${city.economy || 85} • ความปลอดภัย ${city.safety || 85}% • สภาเมือง ${par.rulingSeats ?? par.rulingCoalitionSeats ?? 30}:${par.oppositionSeats ?? 20}`
      });
    }

    // Build Next Domino Forecast (3 analytical predictions)
    const nextDominoes = [];
    if (isCombat && combatDetails) {
      nextDominoes.push(
        `⚔️ แนวโน้มสมรภูมิถัดไป: กองบัญชาการของ ${combatDetails.attacker.shortName} และ ${combatDetails.defender.shortName} ต้องเร่งเติมกระสุน (${combatDetails.attacker.consumption.ammo + combatDetails.defender.consumption.ammo} ตันที่ใช้ไป) หากฝ่ายใดขาดแคลนเสบียงจะสูญเสียอำนาจการยิงในรอบถัดไปทันที`,
        `🏛️ แรงกดดันทางการเมืองภายใน: ตัวเลขผู้เสียชีวิตรวม ${(combatDetails.attacker.casualties.kia + combatDetails.defender.casualties.kia).toLocaleString()} นายในการรบเดียวจะเพิ่มค่าความเหนื่อยล้าสงคราม (War Exhaustion) และกดดันคะแนนนิยมรัฐบาล`,
        `🤝 ปฏิกิริยาพันธมิตรและกองกำลังผสม: พันธมิตรของทั้งสองฝ่ายอาจพิจารณาส่งเงินช่วยเหลือฉุกเฉิน อาวุธยุทโธปกรณ์ หรือส่งกองพลรบนอกประเทศเข้าสมทบในแนวรบ`
      );
    } else if (['SUMMIT', 'TREATY', 'STATE_VISIT', 'SUMMIT_COMMUNIQUE'].includes(ev.category)) {
      const activeTalk = (world.summitV230 && world.summitV230.talks && world.summitV230.talks.find((t) => (stA && (t.partyA === stA.id || t.partyB === stA.id)))) || null;
      const cl = (activeTalk && activeTalk.clauses && activeTalk.clauses[0]) ? activeTalk.clauses[0] : null;
      const clName = (cl && typeof CLAUSE_TYPES_V230 !== 'undefined' && CLAUSE_TYPES_V230[cl.type]) ? CLAUSE_TYPES_V230[cl.type].labelTh : 'การถอนกำลังทหารและลดกำแพงภาษี';
      impactTable.push({
        label: `สถานะความน่าเชื่อถือทางการทูต (Trust V2.3)`,
        value: `⚖️ ${shortNameTh(stA)} ${Math.round(stA?.trustV230 ?? 70)}/100${stB ? ` • ${shortNameTh(stB)} ${Math.round(stB?.trustV230 ?? 70)}/100` : ''}`,
        detail: `เงื่อนไขหลักบนโต๊ะเจรจา: ${clName} (${activeTalk ? `ระยะ ${activeTalk.stage} รอบที่ ${activeTalk.round}` : 'มีผลบังคับใช้ตามสนธิสัญญา'})`
      });
      nextDominoes.push(
        `🕊️ ฉากทัศน์โต๊ะเจรจา: ถ้าข้อ "${clName}" ผ่านความเห็นชอบ จะนำไปสู่การร่างสนธิสัญญาฉบับสมบูรณ์และลดความตึงเครียดทันที แต่หากถูกปัดตกอาจทำให้การประชุมล้มเหลว (COLLAPSED)`,
        `🪖 ความเสี่ยงจากกลุ่มสายเหยี่ยว (Spoilers): นายพลสายแข็งและมหาอำนาจคู่แข่งอาจปล่อยข่าวรั่วไหลหรือสร้างเหตุปะทะชายแดนเพื่อล้มโต๊ะเจรจา`,
        `📜 ผลผูกพันระยะยาว: หากมีการลงนามสำเร็จแต่ฝ่ายใดฝ่ายหนึ่งละเมิดสัญญาในภายหลัง ค่าความน่าเชื่อถือ (trustV230) จะดิ่งลง -25 และถูกนานาชาติประณาม`
      );
    } else if (['TRADE_WAR', 'TRADE_WAR_BRIEF'].includes(ev.category)) {
      const painA = (stA && typeof sanctionPainV230 === 'function') ? Math.round(sanctionPainV230(world, stA)) : 0;
      const painB = (stB && typeof sanctionPainV230 === 'function') ? Math.round(sanctionPainV230(world, stB)) : 0;
      impactTable.push({
        label: `ดัชนีแรงกดดันสงครามการค้า (Sanction Pain)`,
        value: `⚔️ ${shortNameTh(stA)} ${painA}/100${stB ? ` • ${shortNameTh(stB)} ${painB}/100` : ''}`,
        detail: `มาตรการactive ในระบบโลก: ${(world.tradeWarV230?.measures || []).length} รายการ • กระทบ GDP อัตราเงินเฟ้อ และเสถียรภาพค่าเงินโดยตรง`
      });
      nextDominoes.push(
        `⚔️ การตอบโต้และยกระดับ (Retaliation & Escalation): รัฐเป้าหมายมีโอกาสประกาศมาตรการกำแพงภาษีตอบโต้ และหากความขัดแย้งยืดเยื้อครบ 90 วันอาจยกระดับสู่การแบนส่งออกชิปหรือคว่ำบาตรการเงิน`,
        `🚢 เครือข่ายหลบเลี่ยงคว่ำบาตร (Evasion Hubs): ประเทศที่เป็นกลางที่มีสัดส่วนการค้าเชื่อมโยงอาจกลายเป็นศูนย์กลางถ่ายลำสินค้าเพื่อลดความเสียหายลง 15% ต่อแห่ง`,
        `🕊️ ทางออกทางการทูต: เมื่อความเสียหายต่อ GDP หรือแรงกดดันคว่ำบาตรเกินขีดจำกัด คู่กรณีอาจขอเปิดซัมมิต TRADE_ACCORD หรือ SANCTION_RELIEF`
      );
    } else if (['MIGRATION', 'REFUGEE_FIELD_REPORT'].includes(ev.category)) {
      const migA = (stA && stA.migrationV230) || { policy: 'QUOTA', hostedM: 0, displacedInternalM: 0, stranded: 0, xenophobia: 20, integrationPct: 30 };
      impactTable.push({
        label: `สถิติผู้ลี้ภัยและนโยบายพรมแดน (${shortNameTh(stA)})`,
        value: `🚸 นโยบาย ${migA.policy} • รับผู้ลี้ภัย ${(migA.hostedM || 0).toFixed(3)}M`,
        detail: `พลัดถิ่นในประเทศ ${(migA.displacedInternalM || 0).toFixed(3)}M • ตกค้างชายแดน ${(migA.stranded || 0).toFixed(3)}M • บูรณาการ ${Math.round(migA.integrationPct || 30)}% • ต่อต้านต่างชาติ ${Math.round(migA.xenophobia || 20)}%`
      });
      nextDominoes.push(
        `🛂 การปรับนโยบายพรมแดนอัตโนมัติ: หากสัดส่วนผู้ลี้ภัยต่อประชากรสูงขึ้นและความเหนื่อยล้าพุ่ง รัฐบาลอาจเปลี่ยนนโยบายจาก OPEN เป็น QUOTA หรือสั่งปิดพรมแดน (CLOSED)`,
        `🗳️ แรงกระเพื่อมทางการเมือง: หากดัชนีความหวาดระแวงต่างชาติ (Xenophobia) พุ่งเกิน 65 พรรคการเมืองสายต่อต้านผู้อพยพจะชิงที่นั่งในสภาเพิ่มขึ้น`,
        `🏡 คลื่นการเดินทางกลับภูมิลำเนา: หากสงครามในประเทศต้นทางยุติลงหรือมีการลงนามข้อตกลง REFUGEE_RETURN_GUARANTEE ผู้ลี้ภัยจะทยอยเดินทางกลับไปฟื้นฟูเมืองเดิม`
      );
    } else if (['LEGISLATION', 'EXECUTIVE_POLICY', 'RETALIATION', 'LEGISLATIVE_HANSARD'].includes(ev.category)) {
      const leg = (stA && stA.legislationV230) || {};
      const item = (leg.enactedLaws && leg.enactedLaws[0]) || leg.activeBill || (leg.activePolicies && leg.activePolicies[0]) || null;
      impactTable.push({
        label: `สมการผลประโยชน์กฎหมาย & นโยบาย (${shortNameTh(stA)})`,
        value: `⚖️ ${item ? item.titleTh : 'การปฏิรูปกฎหมายและนโยบายรัฐ'}`,
        detail: `ผู้ได้ประโยชน์: ${item ? item.winnersLabel : 'ฝ่ายบริหาร/ฐานเสียง'} • ผู้เสียประโยชน์: ${item ? item.losersLabel : 'ฝ่ายค้าน/กลุ่มทุนคู่แข่ง'} • เบื้องหลัง: ${item ? item.sponsorLabel : 'การเมืองภายใน'}`
      });
      nextDominoes.push(
        `🔥 ปฏิกิริยาตอบโต้ของผู้เสียผลประโยชน์ (Retaliation): กลุ่มที่เสียประโยชน์อาจตอบโต้ด้วยการถอนตัวจากพรรคร่วม การวางแผนรัฐประหารของนายพล การย้ายฐานผลิตของกลุ่มทุน หรือการเทขายพันธบัตร`,
        `🕵️ การแทรกแซงจากมหาอำนาจต่างชาติ: หากกฎหมายหรือนโยบายกระทบสัมปทานแร่หายาก ฐานทัพ หรือการค้าของมหาอำนาจ อาจถูกตอบโต้ด้วยมาตรการคว่ำบาตร T2 หรือการส่งเงินลับหนุนฝ่ายค้าน`,
        `🏛️ การชิงไหวชิงพริบเปลี่ยนระบอบ (Regime Struggle): ความขัดแย้งสะสมอาจผลักดันให้เกิดการเปลี่ยนผ่านระบอบระหว่าง ประชาธิปไตยรัฐสภา ↔ คณาธิปไตยกลุ่มทุน ↔ รัฐบาลทหารอำนาจนิยม`
      );
    } else if (['DISASTER', 'DISASTER_AID', 'DISASTER_SITREP'].includes(ev.category)) {
      const dis = (world.disasterV240 && ((world.disasterV240.active || []).find((d) => stA && d.stateId === stA.id) || (world.disasterV240.active || [])[0] || (world.disasterV240.archive || [])[0])) || null;
      const nextStageMap = { IMPACT: 'RESCUE (กู้ภัยฉุกเฉิน)', RESCUE: 'RELIEF (บรรเทาทุกข์และรับความช่วยเหลือนานาชาติ)', RELIEF: 'RECONSTRUCTION (ฟื้นฟูโครงสร้างพื้นฐาน)', RECONSTRUCTION: 'COMPLETE (ฟื้นฟูครบ 95% และรำลึกครบรอบ 1 ปี)', COMPLETE: 'ARCHIVE (บันทึกประวัติศาสตร์)' };
      const curPh = dis ? dis.phase : 'RESCUE';
      const nxtPh = nextStageMap[curPh] || 'RECONSTRUCTION (ฟื้นฟูโครงสร้างพื้นฐาน)';
      impactTable.push({
        label: `สถานะภัยพิบัติและการฟื้นฟู (${shortNameTh(stA)})`,
        value: `🌪️ ระยะ ${curPh} • ความเสียหาย $${dis ? dis.damageB : 12.5}B • ช่วยเหลือ $${dis ? dis.aidReceivedB : 2.4}B`,
        detail: `เสียชีวิต ${dis ? dis.casualties.dead.toLocaleString() : 350} ราย • บาดเจ็บ ${dis ? dis.casualties.injured.toLocaleString() : 1225} ราย • ไร้บ้าน ${dis ? (dis.casualties.homelessM * 1000).toLocaleString() : 45} พันคน • คะแนนรับมือ ${dis ? Math.round(dis.responseScore || 60) : 60}/100`
      });
      nextDominoes.push(
        `⏭️ ระยะถัดไปของภัยพิบัติ (Next Stage): เปลี่ยนผ่านจากระยะ "${curPh}" เข้าสู่ระยะ "${nxtPh}" โดยอัตราการฟื้นตัวของเมืองขึ้นอยู่กับคะแนนตอบสนองรัฐบาลและเงินช่วยเหลือสะสม`,
        `🏛️ ความเสี่ยงเรื่องอื้อฉาวและการคลัง: หากคะแนนตอบสนองต่ำกว่า 40 มีโอกาส 50% ที่จะเกิดคดีอื้อฉาว DISASTER_NEGLIGENCE และหากงบคงคลังไม่พอ รัฐบาลต้องกู้เงินผ่านพันธบัตร (issue_bonds)`,
        `🤝 ผลพวงทางการทูตและผู้ลี้ภัย: ความช่วยเหลือจากต่างชาติอาจนำไปสู่ "การทูตภัยพิบัติ (Disaster Diplomacy)" ที่ลดความตึงเครียด หรือเกิดคลื่นผู้พลัดถิ่นผ่านระบบผู้ลี้ภัย`
      );
    } else if (['SCANDAL', 'TRIAL', 'SCANDAL_EXPOSE'].includes(ev.category)) {
      const sc = (world.scandalV240 && ((world.scandalV240.active || []).find((s) => stA && s.stateId === stA.id) || (world.scandalV240.active || [])[0] || (world.scandalV240.archive || [])[0])) || null;
      const nextScStage = { LEAK: 'MEDIA_STORM (พายุสื่อและกระแสสังคม)', MEDIA_STORM: 'INVESTIGATION (การรวบรวมพยานหลักฐานและพยายามปกปิด)', INVESTIGATION: 'HEARING (การไต่สวนในสภา/ศาล)', HEARING: 'VERDICT (การอ่านคำพิพากษาชี้ชะตา)', VERDICT: 'AFTERMATH (ผลสะเทือนทางการเมือง/เลือกตั้งฉับพลัน)', AFTERMATH: 'ARCHIVE (ปิดสำนวนคดี)' };
      const curStg = sc ? sc.stage : 'INVESTIGATION';
      const nxtStg = nextScStage[curStg] || 'HEARING (การไต่สวนในสภา/ศาล)';
      impactTable.push({
        label: `สำนวนการไต่สวนคดีอื้อฉาว (${shortNameTh(stA)})`,
        value: `⚖️ ระยะ ${curStg} • หลักฐาน ${sc ? Math.round(sc.evidence) : 62}/100 • ความโกรธสังคม ${sc ? Math.round(sc.publicOutrage) : 68}/100`,
        detail: `ความพยายามปกปิด ${sc ? sc.coverUpAttempts : 1} ครั้ง • คำตัดสิน: ${sc && sc.verdict ? sc.verdict : 'อยู่ระหว่างกระบวนการไต่สวน'}`
      });
      nextDominoes.push(
        `⏭️ ขั้นตอนถัดไปของคดี (Next Stage): คดีจะเดินหน้าจากระยะ "${curStg}" เข้าสู่ระยะ "${nxtStg}" ตามกรอบเวลาของกระบวนการยุติธรรม`,
        `⚖️ แนวโน้มคำพิพากษา (Verdict Forecast): คำนวณจากน้ำหนักหลักฐาน ความโกรธแค้นของสังคม และความเป็นอิสระของศาลในระบอบ ${stA?.regimeCategory || 'Democracy'} (CONVICTED / RESIGNED_OR_DISMISSED / ACQUITTED)`,
        `🏛️ แรงสั่นสะเทือนหลังคำตัดสิน: หากผู้นำถูกตัดสินว่ามีความผิด อาจเกิดการสูญเสียที่นั่งพรรคร่วมรัฐบาล การประกาศเลือกตั้งฉับพลัน หรือการเคลื่อนไหวของกองทัพและผู้เปิดโปงแปรพักตร์`
      );
    } else if (['DYNASTY', 'ROYAL_COURT_CHRONICLE'].includes(ev.category)) {
      const housesSt = Object.values((world.kinV250 && world.kinV250.houses) || {}).filter((h) => stA && h.stateId === stA.id);
      const topH = housesSt.sort((a, b) => (b.prestige || 0) - (a.prestige || 0))[0] || Object.values((world.kinV250 && world.kinV250.houses) || {})[0] || null;
      const crisis = (world.kinV250 && (world.kinV250.crises || []).find((c) => stA && c.stateId === stA.id)) || null;
      impactTable.push({
        label: `ดัชนีตระกูลและสายเลือด (${shortNameTh(stA)})`,
        value: `👑 ${topH ? topH.name : 'ตระกูลหลัก'} • เกียรติยศ ${topH ? Math.round(topH.prestige) : 70}/100 • ทรัพย์สิน $${topH ? topH.wealthM.toFixed(1) : '65.0'}M`,
        detail: `กฎสืบสันตติวงศ์: ${stA?.successionRuleV250 || 'PRIMOGENITURE'} • ความแค้นระหว่างตระกูล: ${topH && topH.feuds ? topH.feuds.length : 0} คู่กรณี • วิกฤตชิงบัลลังก์: ${crisis ? crisis.stage : 'ปกติ'}`
      });
      nextDominoes.push(
        `👑 ลำดับการสืบสันตติวงศ์ถัดไป: หากตำแหน่งประมุขว่างลง ระบบจะคัดเลือกทายาทตามกฎ "${stA?.successionRuleV250 || 'PRIMOGENITURE'}" แต่หากไร้รัชทายาทที่มีสิทธิ์จะเข้าสู่วิกฤตชิงบัลลังก์ระยะ DISPUTE → COUNCIL → RESOLVED`,
        `🗡️ ห่วงโซ่ความแค้นสายเลือด (Blood Feud): หากความเข้มข้นของความแค้นระหว่างตระกูลเกิน 70 หรือเกิดการลอบสังหารสมาชิกตระกูล ทายาทมีโอกาส 25% ที่จะเปิดแผนลอบสังหารล้างแค้น (REVENGE)`,
        `🏛️ ผลพวงระบบอุปถัมภ์และการเมือง: ตระกูลที่มีเกียรติยศเกิน 70 จะช่วยหนุนคะแนนเสียงพรรคในการเลือกตั้ง +2% แต่การแต่งตั้งเครือญาติ (Nepotism) จะเพิ่มแรงกดดันการทุจริต +1.5`
      );
    } else if (['REFERENDUM', 'REFERENDUM_SPECIAL'].includes(ev.category)) {
      const ref = (world.undergroundV250 && ((world.undergroundV250.referendums || []).find((r) => stA && r.stateId === stA.id) || (world.undergroundV250.referendums || [])[0] || (world.undergroundV250.referendumArchive || [])[0])) || null;
      const nextRefStg = { CALLED: 'CAMPAIGN (รณรงค์หาเสียงและสำรวจโพลทุก 7 วัน)', CAMPAIGN: 'VOTE (วันลงคะแนนเสียง)', VOTE: 'RESULT (ประกาศผลคะแนนและผู้มาใช้สิทธิ์)', RESULT: 'AFTERMATH (ผลสะเทือนทางการเมืองและการบังคับใช้)', AFTERMATH: 'ARCHIVE (บันทึกประวัติศาสตร์)' };
      const curRS = ref ? ref.stage : 'CAMPAIGN';
      impactTable.push({
        label: `สถานะการลงประชามติ (${shortNameTh(stA)})`,
        value: `🗳️ ${ref ? ref.typeId : 'AUTONOMY'} • ระยะ ${curRS} • เห็นชอบ ${ref ? Math.round(ref.yesPct) : 54}%`,
        detail: `ความชอบธรรมทางกฎหมาย: ${ref ? ref.legal : 'CONTESTED'} • ผู้มาใช้สิทธิ์คาดการณ์ ${ref ? Math.round(ref.turnoutPct || 68) : 68}% • เรียกจัดโดย ${ref ? ref.calledBy : 'REGIONAL_PARLIAMENT'}`
      });
      nextDominoes.push(
        `⏭️ ขั้นตอนถัดไปของประชามติ: เคลื่อนจากระยะ "${curRS}" สู่ "${nextRefStg[curRS] || 'RESULT'}" โดยคะแนนเสียงจะผ่านเมื่อ YES > 50% และมีผู้มาใช้สิทธิ์ตามเกณฑ์`,
        `🔥 ฉากทัศน์หลังปิดหีบ (Aftermath Path): หากประชามติเอกราชผ่านแบบ LEGAL จะนำไปสู่การแยกตัวเป็นรัฐใหม่อย่างสันติ แต่หากเป็น CONTESTED หรือ ILLEGAL รัฐบาลอาจปฏิเสธและสั่งปราบปรามจนจุดชนวนกบฏติดอาวุธ (ARMED)`,
        `⚖️ ผลกระทบต่อสภาท้องถิ่นและรัฐธรรมนูญ: ผลประชามติที่ผ่านจะปรับสัดส่วนที่นั่งสภาท้องถิ่น ±8–20% หรือเพิ่มอำนาจฝ่ายบริหาร (Executive Power) +15 คะแนน`
      );
    } else if (['SEPARATISM', 'TERROR', 'INSURGENCY_BRIEF'].includes(ev.category)) {
      const mov = (world.undergroundV250 && ((world.undergroundV250.movements || []).find((m) => stA && m.stateId === stA.id) || (world.undergroundV250.movements || [])[0] || (world.undergroundV250.movementArchive || [])[0])) || null;
      impactTable.push({
        label: `ดัชนีขบวนการแบ่งแยกดินแดน & ก่อการร้าย (${shortNameTh(stA)})`,
        value: `🔥 ขบวนการระยะ ${mov ? mov.phase : 'MOBILIZED'} (กำลัง ${mov ? Math.round(mov.strength) : 48}/100) • ภัยก่อการร้าย ${Math.round(stA?.terrorThreatV250 ?? 35)}/100`,
        detail: `ท่าทีรัฐบาล: ${mov && mov.response ? mov.response.kind : 'CRACKDOWN'} • รัฐความมั่นคง (Security Posture): ${Math.round(stA?.securityPostureV250 ?? 45)}/100 • เซลล์กบฏในเมือง: ${city ? (city.insurgentCells || 0) : 1} เซลล์`
      });
      nextDominoes.push(
        `🔥 เงื่อนไขยกระดับสู่ขั้นติดอาวุธ: ถ้าความแข็งแกร่งเกิน 55 และมีผู้สนับสนุนต่างชาติ จะเข้าสู่ขั้นติดอาวุธ (ARMED) ซึ่งจะทำให้เมืองคลัสเตอร์กลายเป็นแนวหน้าและสูญเสียความปลอดภัยเดือนละ 2 จุด`,
        `🚩 เงื่อนไขการประกาศเอกราช: เมื่อขบวนการอยู่ในขั้น ARMED มีความแข็งแกร่งตั้งแต่ 80 ขึ้นไป มีผู้สนับสนุนต่างชาติ และเสถียรภาพรัฐต่ำกว่า 40 จะประกาศแยกตัวตั้งรัฐใหม่และแบ่งหนี้สาธารณะตามสัดส่วน GDP ทันที`,
        `🛡️ สมดุลรัฐความมั่นคง (Security State Trade-off): หากยกระดับ Security Posture เกิน 70 จะช่วยลดภัยก่อการร้ายลง 3% ต่อเดือน แต่แลกมาด้วยความไม่พอใจในภูมิภาคและการกดขี่ทางข่าวกรองที่เพิ่มขึ้น`
      );
    } else if (['DEFECTION', 'ASSASSINATION', 'SHADOW_OPS_FILE'].includes(ev.category)) {
      const plot = (world.assassinationV240 && ((world.assassinationV240.plots || [])[0] || (world.assassinationV240.archive || [])[0])) || null;
      const nextPlotStage = { PLANNING: 'EXECUTION (ลงมือปฏิบัติการลอบสังหาร)', EXECUTION: 'RESOLVED (สรุปผลปฏิบัติการและการระบุตัวผู้บงการ)', RESOLVED: 'RETALIATION / PURGE (การล้างแค้นหรือกวาดล้างเครือข่าย)' };
      const curPl = plot ? plot.stage : 'PLANNING';
      const nxtPl = nextPlotStage[curPl] || 'EXECUTION (ลงมือปฏิบัติการ)';
      impactTable.push({
        label: `ดัชนีสงครามเงาและความมั่นคงบุคคล (${shortNameTh(stA)})`,
        value: `🕵️ ต่อต้านข่าวกรอง ${stA?.counterIntelLevel ?? 65}/100 • แผนลอบสังหารระยะ ${curPl}`,
        detail: `ผู้แปรพักตร์ในระบบ: ${(world.defectionV240?.defectors || []).length} ราย • แผนปฏิบัติการลับ: ${(world.assassinationV240?.plots || []).length} แผน • โอกาสสำเร็จขึ้นกับข่าวกรองและระดับคุ้มกัน`
      });
      nextDominoes.push(
        `⏭️ ขั้นตอนปฏิบัติการถัดไป (Next Stage): เคลื่อนจากระยะ "${curPl}" สู่ "${nxtPl}" พร้อมการประเมินร่องรอยผู้บงการเบื้องหลัง (Attribution)`,
        `🗡️ ผลพวงการลอบสังหารและกวาดล้าง: หากสำเร็จจะเกิดการสืบทอดตำแหน่งฉุกเฉินและเสียขวัญกำลังใจกองทัพ แต่หากถูกจับได้ (FAILED_CAUGHT) จะนำไปสู่การกวาดล้างจับกุมผู้ร่วมขบวนการหรือวิกฤตการทูต`,
        `🔄 ห่วงโซ่การล้างแค้น (Retaliation Chain): รัฐที่ตกเป็นเหยื่อของการแปรพักตร์หรือลอบสังหารอาจเปิดปฏิบัติการ TRAITOR_HUNT หรือ REVENGE ตอบโต้กลับ (จำกัดความยาวลูกโซ่ไม่เกิน 3 ขั้น)`
      );
    } else {
      nextDominoes.push(
        `🏛️ ผลสะเทือนต่อการเมืองภายใน ${stA ? shortNameTh(stA) : ''}: กลุ่มการเมืองในรัฐสภาและคณะรัฐมนตรีจะใช้เหตุการณ์นี้เป็นตัวแปรในการต่อรองอำนาจและปรับลด/เพิ่มความเชื่อมั่นต่อผู้นำ`,
        `💹 ผลกระทบต่อเศรษฐกิจและค่าเงิน: นักลงทุนและธนาคารกลางจะจับตาเสถียรภาพของ ${stA ? shortNameTh(stA) : 'รัฐ'} ซึ่งอาจนำไปสู่การปรับอัตราดอกเบี้ยหรือการเคลื่อนย้ายเงินทุนสำรอง`,
        `🌐 ปฏิกิริยาลูกโซ่ระดับภูมิภาค: รัฐเพื่อนบ้านและคู่แข่งทางยุทธศาสตร์จะปรับระดับการเฝ้าระวังทางการทูตและข่าวกรองตามทิศทางของเหตุการณ์นี้`
      );
    }

    // Build Related Entities Links
    const relatedEntities = [];
    const pushRel = (uri, label, badge) => {
      if (!uri || relatedEntities.some((r) => r.uri === uri)) return;
      relatedEntities.push({ uri, label, badge });
    };
    if (combatDetails) {
      if (combatDetails.battleId && world.battles && world.battles[combatDetails.battleId]) {
        pushRel(`battle:${combatDetails.battleId}`, `⚔️ ${combatDetails.battleName}`, 'สมรภูมิรบ');
      }
      if (combatDetails.warId) pushRel(`war:${combatDetails.warId}`, `🔥 ${combatDetails.warName}`, 'สงคราม');
      pushRel(`state:${combatDetails.attacker.stateId}`, `${combatDetails.attacker.flag} ${combatDetails.attacker.stateName}`, 'ฝ่ายโจมตี');
      pushRel(`state:${combatDetails.defender.stateId}`, `${combatDetails.defender.flag} ${combatDetails.defender.stateName}`, 'ฝ่ายป้องกัน');
      if (combatDetails.attacker.commanderId) pushRel(`person:${combatDetails.attacker.commanderId}`, `🎖️ ${combatDetails.attacker.commanderName}`, 'ผบ.ฝ่ายรุก');
      if (combatDetails.defender.commanderId) pushRel(`person:${combatDetails.defender.commanderId}`, `🎖️ ${combatDetails.defender.commanderName}`, 'ผบ.ฝ่ายรับ');
      if (combatDetails.attacker.armyId) pushRel(`army:${combatDetails.attacker.armyId}`, `🪖 ${combatDetails.attacker.armyName}`, 'กองทัพฝ่ายรุก');
      if (combatDetails.defender.armyId) pushRel(`army:${combatDetails.defender.armyId}`, `🪖 ${combatDetails.defender.armyName}`, 'กองทัพฝ่ายรับ');
      if (combatDetails.locationCityId) pushRel(`city:${combatDetails.locationCityId}`, `🏙️ ${combatDetails.locationName}`, 'พื้นที่สมรภูมิ');
    } else {
      if (stA) {
        pushRel(`state:${stA.id}`, `${stA.flag || '🏳️'} ${stA.name}`, 'รัฐหลัก');
        pushRel(`centralbank:${stA.id}`, `🏦 ${stA.centralBank ? stA.centralBank.bankName : 'ธนาคารกลาง'}`, 'การเงิน/ค่าเงิน');
      }
      if (stB) pushRel(`state:${stB.id}`, `${stB.flag || '🏳️'} ${stB.name}`, 'รัฐที่เกี่ยวข้อง');
      if (city) pushRel(`city:${city.id}`, `🏙️ ${city.name}`, 'เมืองยุทธศาสตร์');
      if (person) pushRel(`person:${person.id}`, `👤 ${person.name}`, person.positionTitle || 'บุคคลสำคัญ');
      if (npcsA.head && (!person || npcsA.head.id !== person.id)) pushRel(`person:${npcsA.head.id}`, `👑 ${npcsA.head.name}`, 'ผู้นำรัฐ');
      if (npcsA.commander) pushRel(`person:${npcsA.commander.id}`, `🎖️ ${npcsA.commander.name}`, 'ผบ.ทหารสูงสุด');
    }

    return {
      id: ev.id,
      date: ev.date,
      year: ev.year,
      tick: ev.tick,
      category: ev.category,
      categoryLabelTh: ev.categoryLabelTh,
      subBadge: ev.subBadge,
      classification: ev.classification,
      headline: ev.headline,
      subheadline: `${ev.categoryLabelTh} • บันทึกเมื่อวันที่ ${ev.date} (ปี ค.ศ. ${ev.year})`,
      leadText: ev.text,
      rawText: ev.rawText,
      quickBadges: ev.quickBadges || [],
      isCombatReport: isCombat,
      combatDetails,
      perspectives: {
        chronicle: {
          id: 'chronicle',
          label: '📜 สำนวนพงศาวดารหลวง',
          title: '📜 บันทึกพงศาวดารและบริบททางประวัติศาสตร์ (Grand Historical Annals)',
          paragraphs: pChronicle
        },
        press: {
          id: 'press',
          label: '📰 สกู๊ปข่าวสืบสวนภาคสนาม',
          title: '📰 รายงานข่าวสืบสวน บรรยากาศภาคสนาม และเสียงสะท้อนสังคม (Investigative Press Dispatch)',
          paragraphs: pPress
        },
        intel: {
          id: 'intel',
          label: '🕵️ แฟ้มลับข่าวกรอง & เบื้องหลัง',
          title: '🕵️ แฟ้มวิเคราะห์ข่าวกรอง โครงข่ายอำนาจ และเบื้องหลังการตัดสินใจ (Classified Intelligence Dossier)',
          paragraphs: pIntel
        }
      },
      quotes,
      impactTable,
      nextDominoes,
      relatedEntities
    };
  }

  // -------------------------------------------------------------------------
  // GENERATE ON-DEMAND OR PERIODIC MULTI-FORMAT SPECIAL REPORTS (8 NEW TYPES)
  // -------------------------------------------------------------------------
  function generateSpecialChronicleReportV220(world, formatId = 'AUTO', targetUri = null, rngInstance = null) {
    if (!world || !world.states) return { ok: false };
    const rng = rngInstance || new SeededRNG((world.seed || 2026) + (world.tick || 1) * 6197 + (world._chronSeq || 0) * 97);

    // Resolve target context (from targetUri, or from trackedEntities, or active wars / major states)
    let focusState = null;
    let focusCity = null;
    let focusNpc = null;
    let focusWar = null;
    let focusBattle = null;

    const candidateUri = targetUri || ((world.trackedEntities && world.trackedEntities.length > 0) ? rng.pick(world.trackedEntities) : null);
    if (candidateUri) {
      const res = resolveEntity(world, candidateUri);
      if (res && res.data) {
        if (res.type === 'state') focusState = res.data;
        else if (res.type === 'city') { focusCity = res.data; focusState = world.states[focusCity.stateId]; }
        else if (res.type === 'person') { focusNpc = res.data; focusState = world.states[focusNpc.stateId]; }
        else if (res.type === 'war') { focusWar = res.data; focusState = world.states[focusWar.attackerId]; }
        else if (res.type === 'battle') { focusBattle = res.data; focusState = world.states[focusBattle.attackerStateId]; }
      }
    }

    if (!focusWar && world.wars && world.wars.length > 0) {
      focusWar = rng.pick(world.wars);
    }
    if (!focusState) {
      if (focusWar && world.states[focusWar.attackerId]) {
        focusState = rng.chance(0.5) ? world.states[focusWar.attackerId] : (world.states[focusWar.defenderId] || world.states[focusWar.attackerId]);
      } else {
        const allSt = Object.values(world.states).filter((s) => !s.isExiled);
        focusState = rng.pick(allSt);
      }
    }
    if (!focusCity && focusState) {
      const stCities = Object.values(world.cities).filter((c) => c.stateId === focusState.id);
      focusCity = stCities.length > 0 ? rng.pick(stCities) : null;
    }

    const validFormats = CHRONICLE_REPORT_FORMATS_V220.map((f) => f.id);
    let chosenFormat = formatId && validFormats.includes(formatId) ? formatId : null;
    if (!chosenFormat) {
      if (focusWar && rng.chance(0.38)) {
        chosenFormat = rng.chance(0.55) ? 'WAR_DISPATCH' : 'BATTLE_AAR';
      } else {
        chosenFormat = rng.pick(['CABINET_MINUTES', 'ECONOMIC_BULLETIN', 'SHADOW_INTEL_DOSSIER', 'METROPOLIS_PULSE', 'DIPLOMATIC_CABLE', 'HISTORICAL_ANNALS']);
      }
    }

    const npcs = getLeaderAndKeyNpcsOfStateV220(world, focusState.id);
    const headName = npcs.head ? npcs.head.name : `ผู้นำ ${shortNameTh(focusState)}`;
    const cmdName = npcs.commander ? npcs.commander.name : `ผบ.สูงสุด ${shortNameTh(focusState)}`;
    const cb = focusState.centralBank || {};
    const debt = focusState.sovereignDebt || {};

    let text = '';
    let refs = { reportFormat: chosenFormat };

    if (chosenFormat === 'WAR_DISPATCH') {
      const w = focusWar || (world.wars && world.wars[0]) || null;
      const stA = w && world.states[w.attackerId] ? world.states[w.attackerId] : focusState;
      const stB = w && world.states[w.defenderId] ? world.states[w.defenderId] : (Object.values(world.states).find((s) => s.id !== stA.id) || stA);
      const frontCity = Object.values(world.cities).find((c) => c.stateId === stB.id) || focusCity;
      const latestBatId = w && w.battleIds && w.battleIds[0] ? w.battleIds[0] : null;
      text = `🎙️🔥 [รายงานพิเศษผู้สื่อข่าวสงครามภาคสนาม — แนวรบ ${frontCity ? frontCity.name.split(' (')[0] : shortNameTh(stB)}] ผู้สื่อข่าวสงครามรายงานสดจากแนวหน้าการปะทะระหว่าง ${stA.name} และ ${stB.name} ขบวนรถถังหลัก ${stA.primaryTank} และยานเกราะลำเลียงพลเคลื่อนทัพผ่านเส้นทางยุทธศาสตร์ท่ามกลางเสียงปืนใหญ่และฝูงบิน ${stA.primaryFighter} ที่บินคุ้มกันเหนือน่านฟ้า ขณะที่หน่วยป้องกันของ ${stB.shortName} เร่งเสริมบังเกอร์และตั้งแนวขีปนาวุธต่อต้านอากาศยาน ${stB.primarySAM} เพื่อรักษาที่มั่นอย่างเหนียวแน่น`;
      refs = { ...refs, warId: w ? w.id : null, battleId: latestBatId, cityId: frontCity ? frontCity.id : null, secondStateId: stB.id };
      focusState = stA;
    } else if (chosenFormat === 'BATTLE_AAR') {
      let b = focusBattle;
      if (!b && focusWar && focusWar.battleIds && focusWar.battleIds.length > 0) {
        b = world.battles[focusWar.battleIds[0]];
      }
      if (!b) {
        const allBats = Object.values(world.battles || {});
        if (allBats.length > 0) b = allBats[allBats.length - 1];
      }
      if (b) {
        const sA = world.states[b.attackerStateId] || focusState;
        const sB = world.states[b.defenderStateId] || focusState;
        text = `⚔️📋 [แฟ้มสรุปยุทธการหลังการรบเชิงลึก (AAR) — ${b.name}] กองบัญชาการทหารสูงสุดเปิดเผยรายงานวิเคราะห์หลังการรบที่ ${b.locationName} ระหว่าง ${sA.name} และ ${sB.name} (ปะทะนาน ${b.durationHours} ชม.) ระบุรายละเอียดการรบทั้ง 4 ระยะ ตั้งแต่วินาทีเปิดฉากยิงปืนใหญ่ การครองอากาศ (${b.airSupportSorties.attacker} vs ${b.airSupportSorties.defender} sorties) จนถึงการดวลยานเกราะแตกหัก ส่งผลให้มีผู้เสียชีวิตรวม ${(b.casualties.attacker.kia + b.casualties.defender.kia).toLocaleString()} นาย รถถังพังรวม ${b.equipmentLosses.attacker.tanksDestroyed + b.equipmentLosses.defender.tanksDestroyed} คัน (${b.result})`;
        refs = { ...refs, battleId: b.id, warId: b.warId, cityId: b.locationCityId, personId: b.attackerCommanderId, secondStateId: sB.id };
        focusState = sA;
      } else {
        const pot = calculateStateCombatPotential(world, focusState.id);
        text = `⚔️📋 [แฟ้มประเมินยุทธการและการซ้อมรบเสมือนจริง — ${focusState.name}] เสนาธิการทหารภายใต้ ${cmdName} สรุปผลการประเมินความพร้อมรบ 4 มิติของกองทัพ ${shortNameTh(focusState)} (พลังรบรวม ${pot.totalPower.toLocaleString()}, ความพร้อมเสบียง ${pot.supplyReadinessPct}%) ทดสอบการประสานงานระหว่างรถถัง ${focusState.primaryTank} ฝูงบิน ${focusState.primaryFighter} และเครือข่ายป้องกันภัยทางอากาศ ${focusState.primarySAM}`;
        refs = { ...refs, personId: npcs.commander ? npcs.commander.id : null };
      }
    } else if (chosenFormat === 'CABINET_MINUTES') {
      const factionA = (focusState.factions && focusState.factions[0]) ? focusState.factions[0].name : 'สายความมั่นคง';
      const factionB = (focusState.factions && focusState.factions[1]) ? focusState.factions[1].name : 'สายเศรษฐกิจก้าวหน้า';
      text = `🏛️🎙️ [บันทึกหลุดห้องประชุมลับคณะรัฐมนตรี & สภาความมั่นคง — ${focusState.name}] เอกสารลับจากทำเนียบรัฐบาลเผยการถกเถียงอย่างเคร่งเครียดนานกว่า 4 ชั่วโมงระหว่าง ${headName} กับ ${cmdName} และตัวแทนกลุ่ม "${factionA}" ปะทะกับกลุ่ม "${factionB}" เกี่ยวกับการจัดสรรงบประมาณคงคลัง $${focusState.treasuryB}B ว่าจะทุ่มให้กับการเสริมเขี้ยวเล็บกองทัพหรือการอัดฉีดเศรษฐกิจและสวัสดิการประชาชน ท่ามกลางเสถียรภาพรัฐบาลที่ระดับ ${focusState.stability}% และคะแนนนิยม ${focusState.approval}%`;
      refs = { ...refs, personId: npcs.head ? npcs.head.id : null, cityId: focusCity ? focusCity.id : null };
    } else if (chosenFormat === 'ECONOMIC_BULLETIN') {
      const cbGovName = npcs.cbGov ? npcs.cbGov.name : 'ผู้ว่าการธนาคารกลาง';
      text = `💹🏦 [แถลงการณ์พิเศษภาวะเศรษฐกิจ ตลาดการเงิน & ปากท้อง — ${focusState.name}] ${cb.bankName || 'ธนาคารกลาง'} นำโดย ${cbGovName} ออกรายงานวิเคราะห์เศรษฐกิจเชิงลึก ระบุขนาด GDP ของ ${shortNameTh(focusState)} อยู่ที่ $${focusState.gdpB}B สกุลเงิน ${cb.currencyCode || 'USD'} มีดัชนีค่าเงิน ${cb.exchangeRateIndex ?? 100} จุด ดอกเบี้ยนโยบาย ${cb.interestRatePct ?? 3.5}% เงินเฟ้อ ${cb.inflationPct ?? 2.5}% และทุนสำรองระหว่างประเทศ $${cb.fxReservesB ?? 120}B (หนี้สาธารณะ ${debt.debtToGdpPct ?? 55}% ของ GDP อันดับเครดิต ${debt.creditRating || 'A'}) พร้อมประเมินผลกระทบต่อราคาพลังงานและค่าครองชีพในเมืองใหญ่`;
      refs = { ...refs, personId: npcs.cbGov ? npcs.cbGov.id : null, cityId: focusCity ? focusCity.id : null };
    } else if (chosenFormat === 'SHADOW_INTEL_DOSSIER') {
      const rivalId = Object.keys(focusState.relations || {}).sort((a, b) => (focusState.relations[a]?.score ?? 50) - (focusState.relations[b]?.score ?? 50))[0] || 'RU';
      const rivalSt = world.states[rivalId] || focusState;
      text = `🕵️🕶️ [แฟ้มลับข่าวกรอง & ปฏิบัติการสงครามเงา — ${focusState.name} vs ${rivalSt.name}] สำนักข่าวกรองแห่งชาติส่งแฟ้มลับเฉพาะดวงตา (Eyes Only) ถึงโต๊ะทำงานของ ${headName} เปิดโปงความเคลื่อนไหวของเครือข่ายจารกรรมไซเบอร์และการแทรกแซงข้อมูลข่าวสารข้ามพรมแดนระหว่าง ${shortNameTh(focusState)} และ ${shortNameTh(rivalSt)} (ความสัมพันธ์ ${focusState.relations?.[rivalSt.id]?.score ?? 45}/100) พร้อมสั่งการหน่วยต่อต้านข่าวกรองยกระดับการคุ้มกันโครงสร้างพื้นฐานสำคัญใน ${focusCity ? focusCity.name.split(' (')[0] : 'เมืองหลวง'}`;
      refs = { ...refs, secondStateId: rivalSt.id, personId: npcs.head ? npcs.head.id : null, cityId: focusCity ? focusCity.id : null };
    } else if (chosenFormat === 'METROPOLIS_PULSE') {
      const c = focusCity || Object.values(world.cities)[0];
      const cGov = (c && c.governorId && world.npcs[c.governorId]) ? world.npcs[c.governorId] : null;
      const rp = (c && c.regionalPolitics) || {};
      const par = rp.regionalParliament || {};
      text = `🌆🗣️ [บันทึกวิถีมหานคร เสียงสะท้อนประชาชน & สภาท้องถิ่น — ${c.name}] รายงานเจาะลึกบรรยากาศชีวิตผู้คนและเศรษฐกิจในมหานคร ${c.name} (${focusState.name}) ภายใต้การบริหารของผู้ว่าราชการ ${cGov ? cGov.name : 'ประจำเมือง'} สภาท้องถิ่น (${par.rulingSeats ?? par.rulingCoalitionSeats ?? 32} ต่อ ${par.oppositionSeats ?? 18} ที่นั่ง) กำลังผลักดันยุทธศาสตร์ "${par.localPolicyLabel || rp.policyFocusLabel || 'พัฒนาโครงสร้างพื้นฐานและเทคโนโลยี'}" ท่ามกลางคะแนนนิยมท้องถิ่น ${par.localSupportPct ?? rp.localApprovalPct ?? 68}% และแรงเรียกร้องกระจายอำนาจ ${par.autonomyDemandPct ?? rp.autonomyDemandPct ?? 24}%`;
      refs = { ...refs, cityId: c.id, personId: cGov ? cGov.id : null };
    } else if (chosenFormat === 'DIPLOMATIC_CABLE') {
      const partnerId = (focusState.tradePartners && focusState.tradePartners[0]) || Object.keys(focusState.relations || {}).sort()[0] || focusState.id;
      const partnerSt = world.states[partnerId] || focusState;
      const al = (world.alliances || []).find((a) => a.members && a.members.includes(focusState.id)) || (world.alliances || [])[0];
      text = `📨🤝 [โทรเลขลับทางการทูต & เบื้องหลังดีลพันธมิตร — ${focusState.name}] โทรเลขลับด่วนที่สุดจากสถานเอกอัครราชทูตเปิดเผยเบื้องหลังการเจรจาเชิงยุทธศาสตร์ระหว่าง ${focusState.name} และ ${partnerSt.name}${al ? ` ภายใต้กรอบพันธมิตร "${al.name}"` : ''} โดยฝ่ายการทูตของ ${headName} กำลังต่อรองข้อตกลงความมั่นคง การแบ่งปันเทคโนโลยี และการคุ้มครองเส้นทางการค้า เพื่อรับมือกับความผันผวนของระเบียบโลกใหม่`;
      refs = { ...refs, secondStateId: partnerSt.id, personId: npcs.fm ? npcs.fm.id : (npcs.head ? npcs.head.id : null) };
    } else if (chosenFormat === 'SUMMIT_COMMUNIQUE') {
      const talk = (world.summitV230 && world.summitV230.talks && world.summitV230.talks[0]) || (world.summitV230 && world.summitV230.archive && world.summitV230.archive[0]) || null;
      const stA = (talk && world.states[talk.partyA]) || focusState;
      const stB = (talk && world.states[talk.partyB]) || Object.values(world.states).find((s) => s.id !== stA.id) || stA;
      const npA = getLeaderAndKeyNpcsOfStateV220(world, stA.id);
      const npB = getLeaderAndKeyNpcsOfStateV220(world, stB.id);
      const venueCity = (talk && talk.hostCityId && world.cities[talk.hostCityId]) || focusCity || Object.values(world.cities)[0];
      const clauseCnt = talk && talk.clauses ? talk.clauses.length : 3;
      text = `🕊️📜 [แถลงการณ์ร่วมและเบื้องหลังโต๊ะเจรจาซัมมิต — ณ มหานคร ${venueCity ? venueCity.name.split(' (')[0] : shortNameTh(stA)}] คณะผู้แทนระดับสูงของ ${stA.name} (นำโดย ${npA.head ? npA.head.name : headName}, ความน่าเชื่อถือ ${Math.round(stA.trustV230 ?? 70)}/100) และ ${stB.name} (นำโดย ${npB.head ? npB.head.name : 'ผู้นำคู่เจรจา'}, ความน่าเชื่อถือ ${Math.round(stB.trustV230 ?? 70)}/100) ออกแถลงการณ์สรุปผลการเจรจารายข้อจำนวน ${clauseCnt} เงื่อนไขสำคัญ ทั้งการปรับลดกำลังทหารชายแดน การผ่อนปรนมาตรการคว่ำบาตร และหลักประกันความมั่นคง ท่ามกลางการจับตาของนานาชาติ`;
      refs = { ...refs, secondStateId: stB.id, cityId: venueCity ? venueCity.id : null, personId: npA.head ? npA.head.id : null };
      focusState = stA;
    } else if (chosenFormat === 'TRADE_WAR_BRIEF') {
      const m = (world.tradeWarV230 && world.tradeWarV230.measures && world.tradeWarV230.measures[0]) || null;
      const stA = (m && world.states[m.imposerId]) || focusState;
      const stB = (m && world.states[m.targetId]) || Object.values(world.states).find((s) => s.id !== stA.id) || stA;
      const lvl = m ? m.level : 2;
      const secs = (m && m.sectors && m.sectors.length > 0) ? m.sectors.join(', ') : 'เซมิคอนดักเตอร์, พลังงาน และยานยนต์';
      const dmg = m ? (m.cumulativeDamagePct || 0.45).toFixed(2) : '0.65';
      text = `⚔️📦 [สรุปสงครามการค้าและผลกระทบรายอุตสาหกรรม — ${stA.name} vs ${stB.name}] รายงานวิเคราะห์สงครามเศรษฐกิจเปิดเผยผลกระทบจากมาตรการระดับที่ ${lvl}/5 ในกลุ่มอุตสาหกรรม (${secs}) ซึ่งสร้างความเสียหายสะสมต่อ GDP ของ ${shortNameTh(stB)} แล้ว ${dmg}% ขณะที่อัตราเงินเฟ้ออยู่ที่ ${stB.centralBank?.inflationPct ?? 3.4}% และเกิดความพยายามใช้เมืองท่าประเทศที่สามเป็นฐานหลบเลี่ยงกำแพงภาษีอย่างเข้มข้น`;
      refs = { ...refs, secondStateId: stB.id, personId: npcs.head ? npcs.head.id : null };
      focusState = stA;
    } else if (chosenFormat === 'REFUGEE_FIELD_REPORT') {
      const fl = (world.refugeeV230 && world.refugeeV230.flows && world.refugeeV230.flows[0]) || null;
      const stOrig = (fl && world.states[fl.originId]) || focusState;
      const stHost = (fl && world.states[fl.hostId]) || Object.values(world.states).find((s) => s.id !== stOrig.id) || stOrig;
      const migH = stHost.migrationV230 || { policy: 'QUOTA', hostedM: 0.12, xenophobia: 25, integrationPct: 34 };
      const borderCity = (fl && fl.originCityId && world.cities[fl.originCityId]) || focusCity || Object.values(world.cities)[0];
      const personsK = Math.max(15, Math.round(((fl ? fl.sizeM : 0.045) || 0.045) * 1000));
      text = `🚸⛺ [รายงานภาคสนามผู้ลี้ภัยชายแดนและวิกฤตมนุษยธรรม — พรมแดน ${shortNameTh(stOrig)}–${shortNameTh(stHost)}] ผู้สื่อข่าวภาคสนามรายงานจากด่านชายแดนใกล้เมือง ${borderCity ? borderCity.name.split(' (')[0] : shortNameTh(stHost)} ถึงชะตากรรมของผู้อพยพกว่า ${personsK.toLocaleString()} พันคน ที่เคลื่อนย้ายเข้าสู่ ${stHost.name} (นโยบายพรมแดน "${migH.policy}", รับผู้ลี้ภัยสะสม ${(migH.hostedM || 0).toFixed(3)} ล้านคน, บูรณาการ ${Math.round(migH.integrationPct || 32)}%, กระแสต่อต้านต่างชาติ ${Math.round(migH.xenophobia || 24)}/100)`;
      refs = { ...refs, secondStateId: stHost.id, cityId: borderCity ? borderCity.id : null };
      focusState = stOrig;
    } else if (chosenFormat === 'LEGISLATIVE_HANSARD') {
      const leg = focusState.legislationV230 || {};
      const bill = leg.activeBill || (leg.enactedLaws && leg.enactedLaws[0]) || null;
      const pol = (leg.activePolicies && leg.activePolicies[0]) || null;
      const parl = focusState.parliament || { coalitionSeats: 285, oppositionSeats: 215 };
      const titleTh = (bill && bill.titleTh) || (pol && pol.titleTh) || 'พ.ร.บ. ปฏิรูปโครงสร้างภาษีและความมั่นคงแห่งชาติ';
      const winTh = (bill && bill.winnersLabel) || (pol && pol.winnersLabel) || 'ประชาชนฐานรากและกองทัพ';
      const loseTh = (bill && bill.losersLabel) || (pol && pol.losersLabel) || 'กลุ่มทุนผูกขาดและพรรคฝ่ายค้าน';
      text = `⚖️🏛️ [บันทึกสภานิติบัญญัติ ศึกชิงกฎหมาย & นโยบายเบื้องหลัง — ${focusState.name}] เปิดบันทึกการอภิปรายในรัฐสภาแห่ง ${focusState.name} (ระบอบ ${focusState.regimeCategory || 'Democracy'}, ที่นั่งรัฐบาล ${parl.coalitionSeats} ต่อฝ่ายค้าน ${parl.oppositionSeats}) เกี่ยวกับ "${titleTh}" ซึ่งผลักดันภายใต้รัฐบาล ${headName} ส่งผลให้กลุ่มผู้ได้ประโยชน์ (${winTh}) มีอิทธิพลเพิ่มขึ้น ขณะที่กลุ่มผู้เสียประโยชน์ (${loseTh}) เตรียมเคลื่อนไหวตอบโต้อย่างดุเดือด`;
      refs = { ...refs, personId: npcs.head ? npcs.head.id : null, cityId: focusCity ? focusCity.id : null };
    } else if (chosenFormat === 'DISASTER_SITREP') {
      const dis = (world.disasterV240 && ((world.disasterV240.active || []).find((d) => d.stateId === focusState.id) || (world.disasterV240.active || [])[0] || (world.disasterV240.archive || [])[0])) || null;
      const stD = (dis && world.states[dis.stateId]) || focusState;
      const cD = (dis && dis.cityIds && dis.cityIds[0] && world.cities[dis.cityIds[0]]) || focusCity || Object.values(world.cities)[0];
      const deadCnt = dis ? dis.casualties.dead : 380;
      const dmgB = dis ? dis.damageB : +(stD.gdpB * 0.01).toFixed(2);
      const aidB = dis ? dis.aidReceivedB : +(dmgB * 0.2).toFixed(2);
      const phase = dis ? dis.phase : 'RELIEF';
      const rScore = dis ? Math.round(dis.responseScore || 64) : 64;
      text = `🌪️🚑 [รายงานสถานการณ์ภัยพิบัติและความช่วยเหลือ — ${stD.name}] ศูนย์บัญชาการภัยพิบัติแห่งชาติรายงานสถานการณ์ที่เมือง ${cD ? cD.name.split(' (')[0] : shortNameTh(stD)} (ระยะ ${phase}) ยอดผู้เสียชีวิตสะสม ${deadCnt.toLocaleString()} ราย ความเสียหายทางเศรษฐกิจ $${dmgB}B ได้รับเงินช่วยเหลือจากนานาชาติแล้ว $${aidB}B ขณะที่คะแนนการตอบสนองของรัฐบาลอยู่ที่ ${rScore}/100 คะแนน`;
      refs = { ...refs, cityId: cD ? cD.id : null, personId: npcs.head ? npcs.head.id : null };
      focusState = stD;
    } else if (chosenFormat === 'SCANDAL_EXPOSE') {
      const sc = (world.scandalV240 && ((world.scandalV240.active || []).find((s) => s.stateId === focusState.id) || (world.scandalV240.active || [])[0] || (world.scandalV240.archive || [])[0])) || null;
      const stS = (sc && world.states[sc.stateId]) || focusState;
      const subj = (sc && sc.subjectId && world.npcs[sc.subjectId]) || npcs.head;
      const evScore = sc ? Math.round(sc.evidence || 60) : 62;
      const outScore = sc ? Math.round(sc.publicOutrage || 65) : 65;
      const stg = sc ? sc.stage : 'INVESTIGATION';
      text = `📰⚖️ [สกู๊ปเปิดโปงและเส้นทางคดี — ${stS.name}] รายงานสืบสวนพิเศษเจาะลึกคดีอื้อฉาวของ ${subj ? subj.name : headName} ในระยะ "${stg}" โดยคณะผู้ไต่สวนรวบรวมพยานหลักฐานมัดตัวได้แล้ว ${evScore}/100 ท่ามกลางกระแสความโกรธแค้นของประชาชนที่พุ่งถึง ${outScore}/100 และความพยายามปกปิดข้อมูลที่กำลังสั่นคลอนเสถียรภาพรัฐบาล (${stS.stability}%)`;
      refs = { ...refs, personId: subj ? subj.id : null, cityId: focusCity ? focusCity.id : null };
      focusState = stS;
    } else if (chosenFormat === 'SHADOW_OPS_FILE') {
      const def = (world.defectionV240 && ((world.defectionV240.defectors || [])[0] || (world.defectionV240.archive || [])[0])) || null;
      const plot = (world.assassinationV240 && ((world.assassinationV240.plots || [])[0] || (world.assassinationV240.archive || [])[0])) || null;
      const npcT = (def && world.npcs[def.npcId]) || (plot && world.npcs[plot.targetId]) || npcs.commander || npcs.head;
      const stO = (def && world.states[def.fromStateId]) || (plot && plot.sponsorStateId && world.states[plot.sponsorStateId]) || focusState;
      const stH = (def && world.states[def.toStateId]) || Object.values(world.states).find((s) => s.id !== stO.id) || stO;
      text = `🕵️🗡️ [แฟ้มปฏิบัติการลับ: แปรพักตร์และลอบสังหาร — ${stO.name} / ${stH.name}] แฟ้มลับสุดยอดจากสำนักข่าวกรองบันทึกความเคลื่อนไหวสงครามเงาที่เกี่ยวข้องกับ ${npcT ? npcT.name : headName} ระหว่าง ${shortNameTh(stO)} และ ${shortNameTh(stH)} ทั้งปฏิบัติการชิงตัวผู้แปรพักตร์พร้อมความลับทางยุทธศาสตร์และแผนลอบสังหารข้ามพรมแดนที่ส่งผลกระทบโดยตรงต่อความพร้อมรบและดุลอำนาจข่าวกรอง`;
      refs = { ...refs, secondStateId: stH.id, targetStateId: stH.id, personId: npcT ? npcT.id : null };
      focusState = stO;
    } else if (chosenFormat === 'ROYAL_COURT_CHRONICLE') {
      const houses = Object.values((world.kinV250 && world.kinV250.houses) || {}).filter((h) => h.stateId === focusState.id);
      const topH = houses.sort((a, b) => (b.prestige || 0) - (a.prestige || 0))[0] || Object.values((world.kinV250 && world.kinV250.houses) || {})[0] || null;
      const hName = topH ? topH.name : `ตระกูลผู้นำแห่ง ${shortNameTh(focusState)}`;
      const hPres = topH ? Math.round(topH.prestige || 72) : 72;
      const hWealth = topH ? (topH.wealthM || 85).toFixed(1) : '85.0';
      const rule = focusState.successionRuleV250 || 'PRIMOGENITURE';
      text = `👑📜 [พงศาวดารราชสำนักและตระกูล — ${focusState.name}] บันทึกจดหมายเหตุสายเลือดและการสืบทอดอำนาจของ "${hName}" ภายใต้การนำของ ${headName} (เกียรติยศตระกูล ${hPres}/100, ทรัพย์สินรวม $${hWealth}M, กฎสืบสันตติวงศ์ ${rule}) เจาะลึกเครือข่ายการสมรสทางการเมือง ลำดับรัชทายาท และศึกชิงอิทธิพลระหว่างตระกูลชนชั้นนำใน ${shortNameTh(focusState)}`;
      refs = { ...refs, personId: npcs.head ? npcs.head.id : null, cityId: focusCity ? focusCity.id : null };
    } else if (chosenFormat === 'REFERENDUM_SPECIAL') {
      const ref = (world.undergroundV250 && ((world.undergroundV250.referendums || []).find((r) => r.stateId === focusState.id) || (world.undergroundV250.referendums || [])[0] || (world.undergroundV250.referendumArchive || [])[0])) || null;
      const stR = (ref && world.states[ref.stateId]) || focusState;
      const rType = ref ? ref.typeId : 'AUTONOMY';
      const yesP = ref ? Math.round(ref.yesPct || 53) : 53;
      const turnP = ref ? Math.round(ref.turnoutPct || 68) : 68;
      text = `🗳️📊 [รายงานพิเศษประชามติ — ${stR.name}] เกาะติดศึกประชามติครั้งสำคัญในประเด็น "${rType}" ของ ${shortNameTh(stR)} ภายใต้รัฐบาล ${headName} โดยผลสำรวจและคะแนนเสียงเห็นชอบอยู่ที่ ${yesP}% ท่ามกลางอัตราผู้มาใช้สิทธิ์ ${turnP}% ซึ่งกำลังชี้ชะตาโครงสร้างอำนาจและเสถียรภาพของประเทศ (${stR.stability}%)`;
      refs = { ...refs, personId: npcs.head ? npcs.head.id : null, cityId: focusCity ? focusCity.id : null };
      focusState = stR;
    } else if (chosenFormat === 'INSURGENCY_BRIEF') {
      const mov = (world.undergroundV250 && ((world.undergroundV250.movements || []).find((m) => m.stateId === focusState.id) || (world.undergroundV250.movements || [])[0] || (world.undergroundV250.movementArchive || [])[0])) || null;
      const stM = (mov && world.states[mov.stateId]) || focusState;
      const mName = mov ? mov.name : `ขบวนการปกครองตนเองแห่ง ${focusCity ? focusCity.name.split(' (')[0] : shortNameTh(stM)}`;
      const mStr = mov ? Math.round(mov.strength || 46) : 46;
      const mPhase = mov ? mov.phase : 'MOBILIZED';
      const tThreat = Math.round(stM.terrorThreatV250 ?? 38);
      text = `🔥🕵️ [สรุปแฟ้มขบวนการแบ่งแยกดินแดนและการก่อการร้าย — ${stM.name}] แฟ้มลับฝ่ายความมั่นคงสรุปความเคลื่อนไหวของ "${mName}" (ระยะ ${mPhase}, ความแข็งแกร่ง ${mStr}/100) และดัชนีภัยคุกคามก่อการร้ายที่ระดับ ${tThreat}/100 ขณะที่มาตรการรัฐความมั่นคงของ ${shortNameTh(stM)} อยู่ที่ ${Math.round(stM.securityPostureV250 ?? 45)}/100`;
      refs = { ...refs, personId: (mov && mov.leaderId) || (npcs.commander ? npcs.commander.id : null), cityId: focusCity ? focusCity.id : null };
      focusState = stM;
    } else {
      // HISTORICAL_ANNALS
      const activeWarsCount = (world.wars || []).filter((w) => w.status === 'War').length;
      text = `📜👑 [บันทึกพงศาวดารหลวง & วิเคราะห์จุดเปลี่ยนยุคสมัย — ศักราช ${world.year}] จดหมายเหตุประวัติศาสตร์บันทึกภาพรวมดุลอำนาจโลก ณ วันที่ ${world.dateString} ขณะที่ทั่วโลกมีสมรภูมิสงครามที่กำลังปะทะ ${activeWarsCount} แห่ง สำหรับ ${focusState.name} ภายใต้การนำของ ${headName} ได้ก้าวขึ้นเป็นตัวแปรสำคัญด้วยขนาดเศรษฐกิจ GDP $${focusState.gdpB}B งบคงคลัง $${focusState.treasuryB}B และเสถียรภาพ ${focusState.stability}% ท่ามกลางการแข่งขันทางเทคโนโลยีการทหารและสงครามการเงินที่เข้มข้นขึ้นทุกขณะ`;
      refs = { ...refs, personId: npcs.head ? npcs.head.id : null, cityId: focusCity ? focusCity.id : null };
    }

    const entry = addChronicle(world, chosenFormat, text, focusState.id, refs);
    return {
      ok: true,
      formatId: chosenFormat,
      entry,
      get deepReport() { return getChronicleDeepReportV220(world, entry); }
    };
  }

  function runRichMultiFormatReportingCycleV220(world, rng) {
    if (!world || !world.states) return;
    const r = rng || new SeededRNG((world.seed || 2026) + (world.tick || 1) * 7717);
    // Pick whether to focus on a tracked entity (if any) or global dynamic event
    const tracked = world.trackedEntities || [];
    const targetUri = (tracked.length > 0 && r.chance(0.55)) ? r.pick(tracked) : null;
    generateSpecialChronicleReportV220(world, 'AUTO', targetUri, r);
  }

  function ensureChronicleV220(world) {
    if (!world || !Array.isArray(world.chronicle)) return;
    world.chronicle.forEach((ev) => enrichChronicleEventV220(world, ev));
    if (!world._v220InitialReportsSeeded) {
      world._v220InitialReportsSeeded = true;
      // PR-301: Neutral Day-0 — no hardcoded TH-biased special reports seeded at boot
    }
    world._v220 = true;
    world.version = VERSION;
  }

  const _origCreateInitialWorldV220 = createInitialWorld;
  createInitialWorld = function (seed = 202611717) {
    const world = _origCreateInitialWorldV220(seed);
    ensureChronicleV220(world);
    return world;
  };

  // [PR-402] Collapsed into unified 3-stage migrateWorld (migrateWorld V2.2)


  // [PR-401] Collapsed into unified pipeline/registry (stepDay V2.2)


  // [PR-401] Collapsed into unified pipeline/registry (resolveEntity V2.2)



  // =========================================================================
  // PATCH v2.3.0: SUMMITS, TRADE WARS, REFUGEES, LEGISLATION, EXECUTIVE
  // POLICIES, RETALIATION MECHANICS & REGIME STRUGGLE (T1 + T2 + T3 + T4)
  // =========================================================================

  // -------------------------------------------------------------------------
  // T1 — INTERNATIONAL SUMMIT & PEACE-TREATY DRAFTING TABLE
  // -------------------------------------------------------------------------
  const SUMMIT_TYPES_V230 = {
    PEACE_TREATY: {
      id: 'PEACE_TREATY',
      labelTh: 'สนธิสัญญาสันติภาพถาวร (Peace Treaty)',
      icon: '🕊️',
      coreClauses: ['TROOP_WITHDRAWAL', 'TERRITORY_SWAP']
    },
    CEASEFIRE: {
      id: 'CEASEFIRE',
      labelTh: 'ข้อตกลงหยุดยิงและเขตปลอดทหาร (Ceasefire)',
      icon: '🏳️',
      coreClauses: ['DMZ']
    },
    TRADE_ACCORD: {
      id: 'TRADE_ACCORD',
      labelTh: 'ข้อตกลงสงบศึกการค้าและลดภาษี (Trade Accord)',
      icon: '🤝',
      coreClauses: ['TRADE_PREFERENCE']
    },
    SANCTION_RELIEF: {
      id: 'SANCTION_RELIEF',
      labelTh: 'ข้อตกลงผ่อนปรนและยกเลิกคว่ำบาตร (Sanction Relief)',
      icon: '🔓',
      coreClauses: ['SANCTION_LIFT']
    },
    SECURITY_PACT: {
      id: 'SECURITY_PACT',
      labelTh: 'กติกาสัญญาความมั่นคงและป้องกันร่วม (Security Pact)',
      icon: '🛡️',
      coreClauses: ['JOINT_COMMISSION']
    }
  };

  const SUMMIT_STAGE_DURATIONS_V230 = {
    PREPARATION: { min: 3, max: 6 },
    OPENING: { min: 1, max: 2 },
    BARGAINING: { min: 2, max: 4, maxRounds: 6 },
    DRAFTING: { min: 2, max: 3 },
    SIGNING: { min: 1, max: 1 }
  };

  const CLAUSE_TYPES_V230 = {
    TERRITORY_SWAP: {
      id: 'TERRITORY_SWAP',
      labelTh: 'การแลกเปลี่ยนและส่งคืนเมืองยึดครอง (1–3 เมือง)',
      valueSpec: 'list of cityIds (1–3 occupied cities)',
      costFormula: '18 per city lost, -10 per city regained',
      effectOnSigning: 'โอนย้ายอธิปไตยเมืองที่ระบุคืนสู่เจ้าของเดิมหรือตามข้อตกลง'
    },
    DMZ: {
      id: 'DMZ',
      labelTh: 'การจัดตั้งเขตปลอดทหารตามแนวพรมแดน (DMZ)',
      valueSpec: 'days (180 / 365 / 730)',
      costFormula: '8',
      effectOnSigning: 'กำหนดแนวเขตปลอดทหารและห้ามเคลื่อนกำลังประชิดชายแดนตามจำนวนวันที่ระบุ'
    },
    SANCTION_LIFT: {
      id: 'SANCTION_LIFT',
      labelTh: 'การผ่อนปรนและยกเลิกมาตรการคว่ำบาตรทางเศรษฐกิจ',
      valueSpec: 'levels to drop (1–5)',
      costFormula: '10 per level (for imposer)',
      effectOnSigning: 'ลดระดับหรือยกเลิกมาตรการสงครามการค้าและคว่ำบาตรระหว่างคู่เจรจา'
    },
    RESOURCE_CONCESSION: {
      id: 'RESOURCE_CONCESSION',
      labelTh: 'การแบ่งสัมปทานทรัพยากรและพลังงานยุทธศาสตร์',
      valueSpec: 'pct (2–12%), months (12–36)',
      costFormula: 'pct * 3',
      effectOnSigning: 'โอนรายได้สัมปทานทรัพยากรรายเดือนตามสัดส่วนและระยะเวลาที่ตกลง'
    },
    REPARATIONS: {
      id: 'REPARATIONS',
      labelTh: 'การชำระค่าปฏิกรรมสงครามและกองทุนฟื้นฟู',
      valueSpec: 'amountB ($B), months',
      costFormula: 'amountB / max(50, gdpB) * 400',
      effectOnSigning: 'ตั้งพันธกรณีโอนงบประมาณคงคลังรายเดือนจนครบวงเงินค่าปฏิกรรมสงคราม'
    },
    TROOP_WITHDRAWAL: {
      id: 'TROOP_WITHDRAWAL',
      labelTh: 'การถอนกำลังทหารและลดขนาดกองทัพสนามแนวหน้า',
      valueSpec: 'pct (20–100%)',
      costFormula: '10',
      effectOnSigning: 'ลดกำลังพลในค่ายและเมืองแนวหน้าของทั้งสองฝ่ายลงตามสัดส่วน (ไม่ต่ำกว่า 30% ของเดิม)'
    },
    PRISONER_EXCHANGE: {
      id: 'PRISONER_EXCHANGE',
      labelTh: 'การแลกเปลี่ยนเชลยศึกและผู้ถูกคุมขังทางการเมือง',
      valueSpec: 'count (จำนวนเชลยศึก)',
      costFormula: '2',
      effectOnSigning: 'แลกเปลี่ยนเชลยศึกคืนสู่มาตุภูมิ เพิ่มคะแนนนิยมรัฐบาลทั้งสองฝ่าย +2%'
    },
    TRADE_PREFERENCE: {
      id: 'TRADE_PREFERENCE',
      labelTh: 'การลดกำแพงภาษีศุลกากรและเปิดสิทธิพิเศษทางการค้า',
      valueSpec: 'tariff cut pct (5–25%)',
      costFormula: '6',
      effectOnSigning: 'ผ่อนปรนกำแพงภาษีศุลกากร กระตุ้น GDP ทั้งสองฝ่าย +0.3% และความสัมพันธ์ +8'
    },
    JOINT_COMMISSION: {
      id: 'JOINT_COMMISSION',
      labelTh: 'การจัดตั้งคณะกรรมาธิการความมั่นคงและพรมแดนร่วม',
      valueSpec: 'years (1–5 ปี)',
      costFormula: '1',
      effectOnSigning: 'ยกระดับความน่าเชื่อถือทางการทูต (trustV230) +1 ต่อปีของอายุคณะกรรมาธิการ'
    },
    REFUGEE_RETURN_GUARANTEE: {
      id: 'REFUGEE_RETURN_GUARANTEE',
      labelTh: 'หลักประกันการส่งกลับผู้ลี้ภัยคืนสู่มาตุภูมิอย่างปลอดภัย',
      valueSpec: 'months (6–24 เดือน)',
      costFormula: '4',
      effectOnSigning: 'เปลี่ยนสถานะคลื่นผู้ลี้ภัยระหว่างคู่สัญญาเป็นกำลังเดินทางกลับ (RETURNING) ด้วยอัตราเร็ว 2 เท่า'
    }
  };

  function resolveStateObjV230(world, sOrId) {
    if (!world || !world.states || !sOrId) return null;
    if (typeof sOrId === 'string') return world.states[sOrId] || null;
    if (typeof sOrId === 'object' && sOrId !== null) return sOrId;
    return null;
  }

  function ensureSummitV230(world) {
    if (!world || !world.states) return;
    if (!world.summitV230) {
      // Caps: 8 active talks, 80 treaties, 60 archive entries (drop oldest)
      world.summitV230 = {
        nextId: 1,
        talks: [],
        treaties: [],
        archive: [],
        cooldowns: {},
        talkCountsByType: {
          PEACE_TREATY: 0,
          CEASEFIRE: 0,
          TRADE_ACCORD: 0,
          SANCTION_RELIEF: 0,
          SECURITY_PACT: 0
        }
      };
    }
    if (!world.summitV230.cooldowns) world.summitV230.cooldowns = {};
    if (!world.summitV230.talkCountsByType) {
      world.summitV230.talkCountsByType = {
        PEACE_TREATY: 0,
        CEASEFIRE: 0,
        TRADE_ACCORD: 0,
        SANCTION_RELIEF: 0,
        SECURITY_PACT: 0
      };
    }
    Object.values(world.states).forEach((st) => {
      if (st.trustV230 === undefined || st.trustV230 === null || Number.isNaN(st.trustV230)) {
        st.trustV230 = 70;
      }
      if (!st.truceUntil) st.truceUntil = {};
    });
  }

  function pickNegotiatorsV230(world, stateId) {
    const st = resolveStateObjV230(world, stateId);
    if (!st) return { headId: null, chiefId: null, hardlinerId: null, head: null, chief: null, hardliner: null };
    const pos = st.positions || {};
    const getValidNpc = (id) => (id && world.npcs && world.npcs[id] && world.npcs[id].alive && !world.npcs[id].retired) ? world.npcs[id] : null;
    if (st._negCacheV230 && (world.tick - st._negCacheV230.tick) < 30) {
      const c = st._negCacheV230.res || st._negCacheV230;
      const headCached = getValidNpc(c.headId);
      const chiefCached = getValidNpc(c.chiefId);
      const hardlinerCached = getValidNpc(c.hardlinerId);
      if ((!c.headId || headCached) && (!c.chiefId || chiefCached) && (!c.hardlinerId || hardlinerCached)) {
        return {
          headId: c.headId || null,
          chiefId: c.chiefId || null,
          hardlinerId: c.hardlinerId || null,
          head: headCached,
          chief: chiefCached,
          hardliner: hardlinerCached
        };
      }
    }

    let head = getValidNpc(pos.HEAD_OF_STATE) || getValidNpc(pos.PRIME_MINISTER);
    let chief = getValidNpc(pos.FOREIGN_MINISTER) || getValidNpc(pos.DIPLOMAT) || getValidNpc(pos.FINANCE_MINISTER) || getValidNpc(pos.INTERIOR_MINISTER);
    let hardliner = getValidNpc(pos.DEFENSE_MINISTER) || getValidNpc(pos.SUPREME_COMMANDER) || getValidNpc(pos.ARMY_CHIEF) || getValidNpc(pos.OPPOSITION_LEADER) || getValidNpc(pos.LOGISTICS_CHIEF);

    if (!head || !chief || !hardliner) {
      const aliveNpcs = Object.values(world.npcs || {}).filter((n) => n && n.alive && !n.retired && n.stateId === st.id);
      if (!head || !chief) {
        const byDip = aliveNpcs.slice().sort((a, b) => ((b.diplomaticAbility || 50) - (a.diplomaticAbility || 50)));
        if (!head) head = byDip[0] || null;
        if (!chief) chief = byDip.find((n) => !head || n.id !== head.id) || head || null;
      }
      if (!hardliner) {
        const byAgg = aliveNpcs.slice().sort((a, b) => (((b.personality?.aggression || 50) + (b.personality?.ambition || 50)) - ((a.personality?.aggression || 50) + (a.personality?.ambition || 50))));
        hardliner = byAgg.find((n) => (!head || n.id !== head.id) && (!chief || n.id !== chief.id)) || head || null;
      }
    }

    const resObj = {
      headId: head ? head.id : null,
      chiefId: chief ? chief.id : null,
      hardlinerId: hardliner ? hardliner.id : null,
      head,
      chief,
      hardliner
    };
    st._negCacheV230 = {
      tick: world.tick || 0,
      headId: resObj.headId,
      chiefId: resObj.chiefId,
      hardlinerId: resObj.hardlinerId
    };
    return resObj;
  }

  function pickHostV230(world, aId, bId) {
    const stA = resolveStateObjV230(world, aId);
    const stB = resolveStateObjV230(world, bId);
    if (!stA || !stB) return { hostId: null, hostCityId: null };

    const candidates = Object.values(world.states).filter((s) => {
      if (!s || s.isExiled || s.id === stA.id || s.id === stB.id) return false;
      const warsS = getWarsOf(world, s.id);
      if (warsS.some((w) => w.attackerId === stA.id || w.defenderId === stA.id || w.attackerId === stB.id || w.defenderId === stB.id)) return false;
      const relA = s.relations?.[stA.id]?.status || 'Peace';
      const relB = s.relations?.[stB.id]?.status || 'Peace';
      if (relA === 'War' || relB === 'War') return false;
      const alliedA = relA === 'Alliance';
      const alliedB = relB === 'Alliance';
      if (alliedA !== alliedB) return false; // Not allied to only one side
      return true;
    });

    let bestHost = null;
    let bestScore = -999;
    for (let i = 0; i < candidates.length; i++) {
      const c = candidates[i];
      const scoreA = c.relations?.[stA.id]?.score ?? 50;
      const scoreB = c.relations?.[stB.id]?.score ?? 50;
      const minRel = Math.min(scoreA, scoreB);
      if (minRel < 35) continue;
      const sameRegionBonus = (c.region === stA.region || c.region === stB.region) ? 12 : 0;
      const total = minRel + sameRegionBonus + (c.trustV230 || 70) * 0.1;
      if (total > bestScore) {
        bestScore = total;
        bestHost = c;
      }
    }

    if (bestHost) {
      const cap = stateCities(world, bestHost.id).find((c) => c.isCapital) || stateCities(world, bestHost.id)[0] || null;
      return { hostId: bestHost.id, hostCityId: cap ? cap.id : null };
    }

    const higherTrustSt = ((stA.trustV230 ?? 70) >= (stB.trustV230 ?? 70)) ? stA : stB;
    const venueCap = stateCities(world, higherTrustSt.id).find((c) => c.isCapital) || stateCities(world, higherTrustSt.id)[0] || null;
    return { hostId: null, hostCityId: venueCap ? venueCap.id : null };
  }

  function sanctionPainV230(world, sOrId) {
    const st = resolveStateObjV230(world, sOrId);
    if (!st || !world.tradeWarV230 || !Array.isArray(world.tradeWarV230.measures)) return 0;
    let sumLevels = 0;
    const measures = world.tradeWarV230.measures;
    for (let i = 0; i < measures.length; i++) {
      const m = measures[i];
      if (m && m.status === 'ACTIVE' && m.targetId === st.id) {
        sumLevels += (m.level || 0);
      }
    }
    return clamp(20 * sumLevels, 0, 100);
  }

  function pressureV230(world, sOrId) {
    const s = resolveStateObjV230(world, sOrId);
    if (!s) return 0;
    const warEx = clamp(s.warExhaustion || 0, 0, 100);
    const stab = clamp(s.stability ?? 70, 0, 100);
    const appr = clamp(s.approval ?? 70, 0, 100);
    const debtGdp = s.sovereignDebt?.debtToGdpPct ?? 60;
    const debtTerm = clamp((debtGdp - 60) / 60, 0, 1) * 100;
    const sPain = sanctionPainV230(world, s);
    const val = 0.40 * warEx + 0.20 * (100 - stab) + 0.10 * (100 - appr) + 0.15 * debtTerm + 0.15 * sPain;
    return clamp(val, 0, 100);
  }

  function temperamentV230(world, sOrId, negs = null) {
    const s = resolveStateObjV230(world, sOrId);
    if (!s) return 50;
    const resolvedNegs = negs || pickNegotiatorsV230(world, s.id);
    const head = (resolvedNegs.head) || (resolvedNegs.headId && world.npcs ? world.npcs[resolvedNegs.headId] : null);
    const chief = (resolvedNegs.chief) || (resolvedNegs.chiefId && world.npcs ? world.npcs[resolvedNegs.chiefId] : null);
    const aggr = clamp(head?.personality?.aggression ?? 50, 0, 100);
    const caut = clamp(head?.personality?.caution ?? 50, 0, 100);
    const dipAbil = clamp(chief?.diplomaticAbility ?? 60, 0, 100);
    const integ = clamp(head?.personality?.integrity ?? 55, 0, 100);
    let val = 0.40 * (100 - aggr) + 0.20 * caut + 0.20 * dipAbil + 0.20 * integ;
    if (head && head.mind && head.mind.values && head.mind.affect) {
      val += ((head.mind.values.prosperity || 12) - (head.mind.values.glory || 12)) * 0.35;
      val -= (head.mind.affect.hubris || 0) * 0.15;
      if (Array.isArray(head.mind.redLines)) {
        if (head.mind.redLines.includes('NEVER_SURRENDER_TO_RIVAL')) val -= 16;
        if (head.mind.redLines.includes('NEVER_CEDE_TERRITORY') && Array.isArray(s.lostCities) && s.lostCities.length > 0) val -= 12;
      }
    }
    return clamp(val, 0, 100);
  }

  function willingnessV230(world, sOrId, otherOrId, negs = null) {
    const s = resolveStateObjV230(world, sOrId);
    const other = resolveStateObjV230(world, otherOrId);
    if (!s) return 0;
    const otherId = other ? other.id : String(otherOrId || '');
    const p = pressureV230(world, s);
    const t = temperamentV230(world, s, negs);
    const relScore = s.relations?.[otherId]?.score ?? 50;
    return clamp(0.55 * p + 0.45 * t + 0.15 * (relScore - 40), 0, 100);
  }

  function clauseCostV230(world, clause, acceptorStateId) {
    if (!clause) return 5;
    const acc = resolveStateObjV230(world, acceptorStateId);
    const val = clause.value || {};
    switch (clause.type) {
      case 'TERRITORY_SWAP': {
        const cityIds = Array.isArray(val.cityIds) ? val.cityIds : [];
        if (cityIds.length === 0) return 8;
        let lost = 0;
        let regained = 0;
        cityIds.forEach((cid) => {
          const c = world.cities && world.cities[cid];
          if (!c) return;
          if (acc && c.stateId === acc.id && c.originalOwnerId !== acc.id) lost++;
          else if (acc && c.originalOwnerId === acc.id && c.stateId !== acc.id) regained++;
        });
        if (lost === 0 && regained === 0) lost = Math.max(1, val.count || 1);
        return 18 * lost - 10 * regained;
      }
      case 'DMZ':
        return 8;
      case 'SANCTION_LIFT': {
        const lvls = Math.max(1, Number(val.levels || 1));
        const isImposer = acc && clause.proposer !== acc.id && (world.tradeWarV230?.measures || []).some((m) => m.status === 'ACTIVE' && m.imposerId === acc.id);
        return isImposer ? (10 * lvls) : (5 * lvls);
      }
      case 'RESOURCE_CONCESSION': {
        const pct = clamp(Number(val.pct || 4), 2, 12);
        return pct * 3;
      }
      case 'REPARATIONS': {
        const amountB = Math.max(2, Number(val.amountB || 15));
        const gdpB = Math.max(50, acc ? (acc.gdpB || 200) : 200);
        return (amountB / gdpB) * 400;
      }
      case 'TROOP_WITHDRAWAL':
        return 10;
      case 'PRISONER_EXCHANGE':
        return 2;
      case 'TRADE_PREFERENCE':
        return 6;
      case 'JOINT_COMMISSION':
        return 1;
      case 'REFUGEE_RETURN_GUARANTEE':
        return 4;
      default:
        return 5;
    }
  }

  function formatClauseValueTextV230(world, clause) {
    if (!clause) return '-';
    const v = clause.value || {};
    switch (clause.type) {
      case 'TERRITORY_SWAP': {
        const cNames = (v.cityIds || []).map((id) => world.cities?.[id] ? cityNameTh(world.cities[id]) : id).filter(Boolean);
        return cNames.length > 0 ? `ส่งคืนเมือง ${cNames.join(', ')}` : `ส่งคืนเมืองยึดครอง ${v.count || 1} แห่ง`;
      }
      case 'DMZ':
        return `เขตปลอดทหาร ${v.days || 365} วัน`;
      case 'SANCTION_LIFT':
        return `ลดมาตรการคว่ำบาตรลง ${v.levels || 2} ระดับ`;
      case 'RESOURCE_CONCESSION':
        return `แบ่งรายได้ทรัพยากร ${v.pct || 5}% นาน ${v.months || 24} เดือน`;
      case 'REPARATIONS':
        return `ชำระค่าปฏิกรรม $${v.amountB || 20}B ผ่อน ${v.months || 24} เดือน`;
      case 'TROOP_WITHDRAWAL':
        return `ถอนกำลังทหารแนวหน้า ${v.pct || 40}%`;
      case 'PRISONER_EXCHANGE':
        return `แลกเปลี่ยนเชลยศึก ${v.count || 1200} นาย`;
      case 'TRADE_PREFERENCE':
        return `ลดกำแพงภาษีต่างตอบแทน ${v.cutPct || 15}%`;
      case 'JOINT_COMMISSION':
        return `ตั้งคณะกรรมาธิการร่วม ${v.years || 3} ปี`;
      case 'REFUGEE_RETURN_GUARANTEE':
        return `รับประกันส่งกลับผู้ลี้ภัย ${v.months || 12} เดือน (เร่ง 2x)`;
      default:
        return JSON.stringify(v);
    }
  }

  function buildInitialClausesForSummitV230(world, stA, stB, typeId, rng) {
    const clauses = [];
    let cid = 1;
    const occupiedByA = Object.values(world.cities || {}).filter((c) => c.isOccupied && c.stateId === stA.id && c.originalOwnerId === stB.id);
    const occupiedByB = Object.values(world.cities || {}).filter((c) => c.isOccupied && c.stateId === stB.id && c.originalOwnerId === stA.id);
    const allOcc = occupiedByA.concat(occupiedByB).slice(0, 2);

    if (typeId === 'PEACE_TREATY') {
      clauses.push({
        id: cid++,
        type: 'TROOP_WITHDRAWAL',
        proposer: stA.id,
        value: { pct: rng.pick([35, 50, 65]) },
        status: 'PROPOSED',
        counters: 0
      });
      if (allOcc.length > 0) {
        clauses.push({
          id: cid++,
          type: 'TERRITORY_SWAP',
          proposer: occupiedByA.length > 0 ? stB.id : stA.id,
          value: { cityIds: allOcc.map((c) => c.id), count: allOcc.length },
          status: 'PROPOSED',
          counters: 0
        });
      }
      clauses.push({
        id: cid++,
        type: 'PRISONER_EXCHANGE',
        proposer: stB.id,
        value: { count: rng.int(800, 3200) },
        status: 'PROPOSED',
        counters: 0
      });
    } else if (typeId === 'CEASEFIRE') {
      clauses.push({
        id: cid++,
        type: 'DMZ',
        proposer: stA.id,
        value: { days: rng.pick([180, 365, 730]) },
        status: 'PROPOSED',
        counters: 0
      });
      clauses.push({
        id: cid++,
        type: 'PRISONER_EXCHANGE',
        proposer: stB.id,
        value: { count: rng.int(500, 2000) },
        status: 'PROPOSED',
        counters: 0
      });
    } else if (typeId === 'TRADE_ACCORD') {
      clauses.push({
        id: cid++,
        type: 'TRADE_PREFERENCE',
        proposer: stA.id,
        value: { cutPct: rng.pick([10, 15, 20]) },
        status: 'PROPOSED',
        counters: 0
      });
      clauses.push({
        id: cid++,
        type: 'JOINT_COMMISSION',
        proposer: stB.id,
        value: { years: rng.pick([2, 3, 5]) },
        status: 'PROPOSED',
        counters: 0
      });
    } else if (typeId === 'SANCTION_RELIEF') {
      clauses.push({
        id: cid++,
        type: 'SANCTION_LIFT',
        proposer: stB.id,
        value: { levels: rng.pick([1, 2, 3]) },
        status: 'PROPOSED',
        counters: 0
      });
      clauses.push({
        id: cid++,
        type: 'TRADE_PREFERENCE',
        proposer: stA.id,
        value: { cutPct: rng.pick([10, 15]) },
        status: 'PROPOSED',
        counters: 0
      });
    } else if (typeId === 'SECURITY_PACT') {
      clauses.push({
        id: cid++,
        type: 'JOINT_COMMISSION',
        proposer: stA.id,
        value: { years: rng.pick([3, 4, 5]) },
        status: 'PROPOSED',
        counters: 0
      });
      clauses.push({
        id: cid++,
        type: 'TRADE_PREFERENCE',
        proposer: stB.id,
        value: { cutPct: 12 },
        status: 'PROPOSED',
        counters: 0
      });
    }
    return clauses;
  }

  function startSummitV230(world, aId, bId, typeId = 'PEACE_TREATY', opts = { forced: false }) {
    ensureWorldSystemsV230(world);
    opts = opts || { forced: false };
    const stA = resolveStateObjV230(world, aId);
    const stB = resolveStateObjV230(world, bId);
    if (!stA || !stB || stA.id === stB.id) {
      return { ok: false, reason: 'ต้องเลือกรัฐคู่เจรจา 2 รัฐที่แตกต่างกันและมีอยู่จริงในโลก' };
    }
    const spec = SUMMIT_TYPES_V230[typeId];
    if (!spec) {
      return { ok: false, reason: 'ประเภทการประชุมซัมมิตไม่ถูกต้อง' };
    }

    const pairKey = (stA.id < stB.id ? `${stA.id}_${stB.id}` : `${stB.id}_${stA.id}`) + `_${typeId}`;
    const cdUntil = world.summitV230.cooldowns[pairKey] || 0;
    if (cdUntil > world.tick && !opts.ignoreCooldown) {
      return {
        ok: false,
        reason: `การเจรจา ${spec.labelTh} ระหว่าง ${shortNameTh(stA)} และ ${shortNameTh(stB)} เพิ่งล้มเหลว ต้องรอพ้นระยะพักการเจรจาอีก ${cdUntil - world.tick} วัน`
      };
    }

    if (world.summitV230.talks.length >= 8) {
      return { ok: false, reason: 'จำนวนโต๊ะเจรจาซัมมิตที่เปิดอยู่ในโลกถึงขีดจำกัดสูงสุด 8 โต๊ะแล้ว' };
    }

    const activeForA = world.summitV230.talks.filter((t) => t.partyA === stA.id || t.partyB === stA.id).length;
    const activeForB = world.summitV230.talks.filter((t) => t.partyA === stB.id || t.partyB === stB.id).length;
    if (activeForA >= 2 || activeForB >= 2) {
      return { ok: false, reason: `${activeForA >= 2 ? shortNameTh(stA) : shortNameTh(stB)} มีโต๊ะเจรจาซัมมิตที่กำลังดำเนินการอยู่ครบ 2 แห่งแล้ว` };
    }

    const duplicate = world.summitV230.talks.find((t) =>
      t.type === typeId && ((t.partyA === stA.id && t.partyB === stB.id) || (t.partyA === stB.id && t.partyB === stA.id))
    );
    if (duplicate) {
      return { ok: false, reason: `มีการประชุม ${spec.labelTh} ระหว่าง ${shortNameTh(stA)} และ ${shortNameTh(stB)} เปิดดำเนินการอยู่แล้ว` };
    }

    const atWar = (world.wars || []).some((w) =>
      w.status === 'War' && ((w.attackerId === stA.id && w.defenderId === stB.id) || (w.attackerId === stB.id && w.defenderId === stA.id))
    );
    if ((typeId === 'PEACE_TREATY' || typeId === 'CEASEFIRE') && !atWar) {
      return { ok: false, reason: `ไม่สามารถเปิดโต๊ะเจรจา ${spec.labelTh} ได้ เนื่องจาก ${shortNameTh(stA)} และ ${shortNameTh(stB)} ไม่ได้อยู่ในภาวะสงครามต่อกัน` };
    }

    if (!opts.forced) {
      if (typeId === 'SANCTION_RELIEF') {
        const hasHeavySanction = (world.tradeWarV230?.measures || []).some((m) =>
          m.status === 'ACTIVE' && m.level >= 3 && ((m.imposerId === stA.id && m.targetId === stB.id) || (m.imposerId === stB.id && m.targetId === stA.id))
        );
        if (!hasHeavySanction) {
          return { ok: false, reason: 'การเจรจายกเลิกคว่ำบาตร (SANCTION_RELIEF) ต้องมีมาตรการคว่ำบาตรระดับ 3 ขึ้นไปที่มีผลบังคับใช้อยู่' };
        }
      } else if (typeId === 'TRADE_ACCORD') {
        const hasMeasure = (world.tradeWarV230?.measures || []).some((m) =>
          m.status === 'ACTIVE' && ((m.imposerId === stA.id && m.targetId === stB.id) || (m.imposerId === stB.id && m.targetId === stA.id))
        );
        const relStatus = stA.relations?.[stB.id]?.status || 'Peace';
        if (!hasMeasure && relStatus !== 'Hostile' && relStatus !== 'Truce') {
          return { ok: false, reason: 'ข้อตกลงสงบศึกการค้าต้องมีมาตรการกีดกันทางการค้าหรือสถานะตึงเครียดระหว่างกัน' };
        }
      } else if (typeId === 'SECURITY_PACT') {
        const relStatus = stA.relations?.[stB.id]?.status || 'Peace';
        if (relStatus !== 'Peace' && relStatus !== 'Alliance') {
          return { ok: false, reason: 'กติกาสัญญาความมั่นคงร่วมต้องทำระหว่างรัฐที่มีสถานะสันติภาพหรือพันธมิตรต่อกันเท่านั้น' };
        }
      }
    }

    const rng = new SeededRNG((world.seed || 2026) + (world.tick || 1) * 197 + hashStr(stA.id + stB.id + typeId));
    const hostInfo = pickHostV230(world, stA.id, stB.id);
    const negA = pickNegotiatorsV230(world, stA.id);
    const negB = pickNegotiatorsV230(world, stB.id);
    const clauses = buildInitialClausesForSummitV230(world, stA, stB, typeId, rng);
    const venueCity = (hostInfo.hostCityId && world.cities[hostInfo.hostCityId]) || stateCities(world, stA.id)[0] || Object.values(world.cities)[0];
    const venueName = venueCity ? cityNameTh(venueCity) : 'นครเจนีวา';
    const hostState = hostInfo.hostId ? world.states[hostInfo.hostId] : null;

    const talkId = `SUMMIT_${world.summitV230.nextId++}`;
    const prepDuration = rng.int(SUMMIT_STAGE_DURATIONS_V230.PREPARATION.min, SUMMIT_STAGE_DURATIONS_V230.PREPARATION.max);
    const maxRounds = rng.int(2, 4);

    const talk = {
      id: talkId,
      type: typeId,
      partyA: stA.id,
      partyB: stB.id,
      hostId: hostInfo.hostId,
      hostCityId: venueCity ? venueCity.id : null,
      startTick: world.tick,
      stage: 'PREPARATION',
      stageDay: 0,
      stageTargetDays: prepDuration,
      round: 1,
      maxRounds,
      clauses,
      negotiators: {
        A: { headId: negA.headId, chiefId: negA.chiefId, hardlinerId: negA.hardlinerId },
        B: { headId: negB.headId, chiefId: negB.chiefId, hardlinerId: negB.hardlinerId }
      },
      log: [
        { tick: world.tick, text: `เริ่มต้นเตรียมการประชุม ${spec.labelTh} ณ เมือง${venueName} (${clauses.length} เงื่อนไขตั้งต้น)` }
      ],
      spoilers: 0,
      leakPenalty: 0,
      outcome: null
    };

    world.summitV230.talks.push(talk);
    world.summitV230.talkCountsByType[typeId] = (world.summitV230.talkCountsByType[typeId] || 0) + 1;

    // Record NPC memories at start of talk
    const headAName = negA.head ? negA.head.name : shortNameTh(stA);
    const headBName = negB.head ? negB.head.name : shortNameTh(stB);
    const chiefAName = negA.chief ? negA.chief.name : headAName;
    const chiefBName = negB.chief ? negB.chief.name : headBName;
    [negA.head, negA.chief, negA.hardliner].filter(Boolean).forEach((npc) => {
      recordNPCMemory(npc, world.year, `เข้าร่วมโต๊ะเจรจา ${spec.labelTh} กับผู้แทน ${headBName} แห่ง ${shortNameTh(stB)} ณ เมือง${venueName}`);
    });
    [negB.head, negB.chief, negB.hardliner].filter(Boolean).forEach((npc) => {
      recordNPCMemory(npc, world.year, `เข้าร่วมโต๊ะเจรจา ${spec.labelTh} กับผู้แทน ${headAName} แห่ง ${shortNameTh(stA)} ณ เมือง${venueName}`);
    });

    // >= 6 rich templates for PREPARATION stage
    const prepTemplates = [
      `🕊️✈️ [เปิดฉากเตรียมการประชุมซัมมิต — ณ ${venueName}] คณะทูตชุดล่วงหน้าของ ${chiefAName} แห่ง ${stA.name} และ ${chiefBName} แห่ง ${stB.name} เดินทางถึงเมือง${venueName}${hostState ? ` โดยมี ${shortNameTh(hostState)} ทำหน้าที่เจ้าภาพคนกลาง` : ''} เพื่อวางกรอบ "${spec.labelTh}" จำนวน ${clauses.length} ข้อ ท่ามกลางแรงกดดันยุทธศาสตร์ของทั้งสองฝ่าย (${Math.round(pressureV230(world, stA))}% ต่อ ${Math.round(pressureV230(world, stB))}%) การติดต่อทางลับหลังม่านดำเนินไปอย่างตึงเครียดตลอด ${prepDuration} วันก่อนพิธีเปิดอย่างเป็นทางการ`,
      `🕊️📨 [ทูตลับเดินสายปูทางซัมมิตที่ ${venueName}] รัฐบาลของ ${headAName} (${shortNameTh(stA)}) และ ${headBName} (${shortNameTh(stB)}) เห็นชอบให้ส่งคณะผู้แทนระดับสูงเข้าหารือนอกรอบที่เมือง${venueName} เพื่อเตรียมจัดประชุม "${spec.labelTh}" พร้อมร่างวาระเร่งด่วน ${clauses.length} ประเด็น แหล่งข่าวการทูตเผยว่าทั้งสองฝ่ายต่างตั้งเงื่อนไขขั้นต่ำอย่างรัดกุมเพื่อชิงความได้เปรียบก่อนขึ้นโต๊ะเจรจาจริง`,
      `🕊️🏛️ [สัญญาณสันติภาพและการทูตที่ ${venueName}] ขบวนเครื่องบินพิเศษของ ${chiefAName} (${shortNameTh(stA)}) และ ${chiefBName} (${shortNameTh(stB)}) ลงจอดที่ท่าอากาศยานเมือง${venueName} เพื่อเริ่มต้นระยะเตรียมการประชุม "${spec.labelTh}" เป็นเวลา ${prepDuration} วัน ท่ามกลางมาตรการรักษาความปลอดภัยขั้นสูงสุดและข่าวลือเรื่องข้อแลกเปลี่ยนเชิงยุทธศาสตร์ที่รั่วไหลออกสู่สื่อสากล`,
      `🕊️🤝 [เดินเครื่องกลไกซัมมิต ${shortNameTh(stA)}–${shortNameTh(stB)}] ภายหลังการประสานงานผ่านช่องทางลับนานหลายสัปดาห์ ${headAName} แห่ง ${stA.name} และ ${headBName} แห่ง ${stB.name} อนุมัติการเปิดโต๊ะเจรจา "${spec.labelTh}" ณ เมือง${venueName} โดยมีหัวข้อต่อรองเริ่มต้น ${clauses.length} ข้อ และดัชนีความพร้อมเจรจาอยู่ที่ ${Math.round(willingnessV230(world, stA, stB))}% และ ${Math.round(willingnessV230(world, stB, stA))}% ตามลำดับ`,
      `🕊️🌐 [ทั่วโลกจับตาซัมมิตประวัติศาสตร์ ณ ${venueName}] กระทรวงการต่างประเทศของ ${stA.name} และ ${stB.name} แถลงกำหนดการประชุม "${spec.labelTh}" ที่เมือง${venueName} โดยคณะทำงานของ ${chiefAName} และ ${chiefBName} เริ่มตรวจสอบร่างเอกสารข้อตกลง ${clauses.length} มาตราอย่างละเอียด เพื่อหวังคลี่คลายวิกฤตการณ์ที่ยืดเยื้อ`,
      `🕊️🕵️ [เบื้องหลังการเตรียมซัมมิตที่ ${venueName}] คณะที่ปรึกษาความมั่นคงของ ${headAName} (${shortNameTh(stA)}) และ ${headBName} (${shortNameTh(stB)}) เปิดห้องประชุมลับที่โรงแรมที่พักในเมือง${venueName} เพื่อกำหนดเส้นแดงในการเจรจา "${spec.labelTh}" จำนวน ${clauses.length} ข้อ ก่อนที่การประชุมเต็มคณะจะเปิดฉากขึ้นในอีก ${prepDuration} วันข้างหน้า`
    ];
    addChronicle(world, 'SUMMIT', rng.pick(prepTemplates), stA.id, {
      secondStateId: stB.id,
      cityId: venueCity ? venueCity.id : null,
      personId: negA.chiefId || negA.headId,
      summitId: talk.id
    });

    return { ok: true, reason: 'เปิดโต๊ะเจรจาซัมมิตสำเร็จ', talkId: talk.id, talk };
  }

  function appendTalkLogV230(talk, tick, text) {
    if (!talk.log) talk.log = [];
    talk.log.unshift({ tick, text });
    if (talk.log.length > 12) talk.log.length = 12; // cap 12
  }

  function transferCityV230(world, cityId, newOwnerId) {
    const city = world.cities && world.cities[cityId];
    const newOwner = resolveStateObjV230(world, newOwnerId);
    if (!city || !newOwner) return { ok: false };
    ensureCityOccupationFields(world, city);
    const prevOwnerId = city.stateId;
    if (prevOwnerId === newOwner.id) return { ok: true, city };

    const wasExiled = !!newOwner.isExiled;
    city.stateId = newOwner.id;
    city.currentOwnerId = newOwner.id;
    city.isFrontline = false;
    city.threatLevel = 10;
    if (city.originalOwnerId === newOwner.id) {
      city.isOccupied = false;
      city.assimilation = 100;
      city.unrest = Math.min(20, city.unrest || 15);
      city.resentment = 0;
      city.insurgentCells = 0;
    } else {
      city.isOccupied = true;
      city.assimilation = 35;
      city.unrest = 30;
      city.resentment = 15;
    }
    if (wasExiled && typeof restoreExiledState === 'function') {
      restoreExiledState(world, newOwner.id, city.id, 'ได้รับคืนดินแดนตามสนธิสัญญาสันติภาพ');
    }
    if (typeof syncCityIndex === 'function') syncCityIndex(world);
    return { ok: true, city };
  }

  function applyTreatyEffectsV230(world, talk) {
    const stA = resolveStateObjV230(world, talk.partyA);
    const stB = resolveStateObjV230(world, talk.partyB);
    if (!stA || !stB) return null;

    const acceptedClauses = (talk.clauses || []).filter((c) => c.status === 'ACCEPTED');
    const obligations = [];
    const effectsHistory = [];

    if (talk.type === 'PEACE_TREATY') {
      const activeWar = (world.wars || []).find((w) =>
        w.status === 'War' && ((w.attackerId === stA.id && w.defenderId === stB.id) || (w.attackerId === stB.id && w.defenderId === stA.id))
      );
      if (activeWar) {
        const potA = (typeof calculateStateCombatPotential === 'function' ? calculateStateCombatPotential(world, stA.id)?.totalPower : stA.gdpB) || 100;
        const potB = (typeof calculateStateCombatPotential === 'function' ? calculateStateCombatPotential(world, stB.id)?.totalPower : stB.gdpB) || 100;
        const diffRatio = Math.abs(potA - potB) / Math.max(1, Math.max(potA, potB));
        const winnerId = diffRatio <= 0.15 ? null : (potA > potB ? stA.id : stB.id);
        const loserId = diffRatio <= 0.15 ? null : (potA > potB ? stB.id : stA.id);
        endWarPeace(world, activeWar, winnerId, loserId, 'NEGOTIATED_PEACE');
        effectsHistory.push(`ยุติสงคราม ${activeWar.name || (shortNameTh(stA) + '-' + shortNameTh(stB))} ด้วยสนธิสัญญาสันติภาพ`);
      }
      // Link 5: Reset warPlan and set logisticsDirty = true on both parties
      stA.warPlan = null;
      stB.warPlan = null;
      stA.logisticsDirty = true;
      stB.logisticsDirty = true;
    } else if (talk.type === 'CEASEFIRE') {
      const activeWarCF = (world.wars || []).find((w) =>
        w.status === 'War' && ((w.attackerId === stA.id && w.defenderId === stB.id) || (w.attackerId === stB.id && w.defenderId === stA.id))
      );
      setDiplomaticStatus(world, stA.id, stB.id, 'Truce');
      if (!stA.truceUntil) stA.truceUntil = {};
      if (!stB.truceUntil) stB.truceUntil = {};
      stA.truceUntil[stB.id] = world.tick + 180;
      stB.truceUntil[stA.id] = world.tick + 180;
      // Link 5: Clear world.fieldArmies of that war, reset warPlan = null, set logisticsDirty = true
      Object.values(world.fieldArmies || {}).forEach((f) => {
        if (f && ((activeWarCF && f.warId === activeWarCF.id) || f.stateId === stA.id || f.stateId === stB.id)) {
          delete world.fieldArmies[f.id];
        }
      });
      stA.warPlan = null;
      stB.warPlan = null;
      stA.logisticsDirty = true;
      stB.logisticsDirty = true;
      effectsHistory.push(`ประกาศหยุดยิง ถอนกองทัพสนาม รีเซ็ตแผนการรบ และตั้งสถานะพักรบ (Truce) 180 วัน`);
    } else if (talk.type === 'TRADE_ACCORD') {
      liftMeasuresBetweenV230(world, stA.id, stB.id, 'RELAX');
      stA.gdpB = rnd1(stA.gdpB * 1.003);
      stB.gdpB = rnd1(stB.gdpB * 1.003);
      if (stA.relations?.[stB.id]) stA.relations[stB.id].score = clamp((stA.relations[stB.id].score || 50) + 8, 0, 100);
      if (stB.relations?.[stA.id]) stB.relations[stA.id].score = clamp((stB.relations[stA.id].score || 50) + 8, 0, 100);
      effectsHistory.push(`ผ่อนปรนมาตรการการค้า กระตุ้น GDP ทั้งสองฝ่าย +0.3% และเพิ่มความสัมพันธ์ +8`);
    } else if (talk.type === 'SANCTION_RELIEF') {
      liftMeasuresBetweenV230(world, stA.id, stB.id, 'LIFT');
      effectsHistory.push(`ยกเลิกมาตรการคว่ำบาตรทางเศรษฐกิจและการค้าระหว่างกันทั้งหมด`);
    } else if (talk.type === 'SECURITY_PACT') {
      setDiplomaticStatus(world, stA.id, stB.id, 'Alliance');
      if (!world.alliances) world.alliances = [];
      const existingAl = world.alliances.find((a) => a.members && a.members.includes(stA.id) && a.members.includes(stB.id));
      if (!existingAl) {
        world.alliances.push({
          id: 'ALLIANCE_AI_' + (++world.nextId),
          name: `กติกาสัญญาความมั่นคงร่วม ${shortNameTh(stA)}–${shortNameTh(stB)} (${stA.shortName}-${stB.shortName} Security Pact)`,
          type: 'Collective Defense',
          category: 'MILITARY_DEFENSE',
          members: [stA.id, stB.id],
          foundedYear: world.year,
          cohesion: 82,
          memberStatesData: {},
          recentActions: []
        });
      }
      effectsHistory.push(`สถาปนาพันธมิตรป้องกันร่วมทางทหาร (MILITARY_DEFENSE)`);
    }

    // Apply every accepted clause
    acceptedClauses.forEach((cl) => {
      const v = cl.value || {};
      const proposerId = cl.proposer || stA.id;
      const giverId = proposerId === stA.id ? stB.id : stA.id;
      const receiverId = proposerId;
      const giver = world.states[giverId] || stB;
      const receiver = world.states[receiverId] || stA;

      if (cl.type === 'TERRITORY_SWAP') {
        const cIds = Array.isArray(v.cityIds) ? v.cityIds : [];
        cIds.forEach((cid) => {
          const c = world.cities && world.cities[cid];
          if (c) {
            const targetOwnerId = (c.originalOwnerId === stA.id || c.originalOwnerId === stB.id) ? c.originalOwnerId : receiver.id;
            transferCityV230(world, cid, targetOwnerId);
          }
        });
        effectsHistory.push(`แลกเปลี่ยน/ส่งคืนเมืองยุทธศาสตร์ ${cIds.length} แห่ง`);
      } else if (cl.type === 'DMZ') {
        const days = Number(v.days || 365);
        stA.truceUntil[stB.id] = Math.max(stA.truceUntil[stB.id] || 0, world.tick + days);
        stB.truceUntil[stA.id] = Math.max(stB.truceUntil[stA.id] || 0, world.tick + days);
        Object.values(world.cities || {}).forEach((c) => {
          if ((c.stateId === stA.id || c.stateId === stB.id) && c.isFrontline) {
            c.threatLevel = Math.max(0, (c.threatLevel || 30) - 25);
          }
        });
        effectsHistory.push(`บังคับใช้เขตปลอดทหาร (DMZ) เป็นเวลา ${days} วัน`);
      } else if (cl.type === 'SANCTION_LIFT') {
        const lvls = Number(v.levels || 2);
        if (lvls >= 3 || talk.type === 'SANCTION_RELIEF') {
          liftMeasuresBetweenV230(world, stA.id, stB.id, 'LIFT');
        } else {
          for (let k = 0; k < lvls; k++) liftMeasuresBetweenV230(world, stA.id, stB.id, 'RELAX');
        }
        effectsHistory.push(`ผ่อนปรน/ยกเลิกมาตรการคว่ำบาตร ${lvls} ระดับ`);
      } else if (cl.type === 'RESOURCE_CONCESSION') {
        const pct = clamp(Number(v.pct || 5), 2, 12);
        const months = Math.max(6, Number(v.months || 24));
        obligations.push({
          type: 'RESOURCE_CONCESSION',
          payerId: giver.id,
          receiverId: receiver.id,
          pct,
          remainingMonths: months
        });
        effectsHistory.push(`${shortNameTh(giver)} แบ่งรายได้ทรัพยากร ${pct}% ให้ ${shortNameTh(receiver)} นาน ${months} เดือน`);
      } else if (cl.type === 'REPARATIONS') {
        const amountB = Math.max(2, Number(v.amountB || 20));
        const months = Math.max(6, Number(v.months || 24));
        obligations.push({
          type: 'REPARATIONS',
          payerId: giver.id,
          receiverId: receiver.id,
          monthlyAmountB: +(amountB / months).toFixed(2),
          remainingMonths: months
        });
        // Link 5: Also push into world.reparations so runReparationsAndTribute processes it
        if (!world.reparations) world.reparations = [];
        const pctGdp = clamp((amountB / Math.max(1, months / 12)) / Math.max(50, giver.gdpB || 200), 0.01, 0.12);
        world.reparations.push({
          payerId: giver.id,
          receiverId: receiver.id,
          startTick: world.tick,
          endTick: world.tick + months * 30,
          pctGdp,
          lastPaidTick: world.tick,
          totalPaidB: 0
        });
        effectsHistory.push(`${shortNameTh(giver)} ชำระค่าปฏิกรรมสงคราม $${amountB}B แก่ ${shortNameTh(receiver)} (${months} งวด ผ่านระบบปฏิกรรมสงครามโลก)`);
      } else if (cl.type === 'TROOP_WITHDRAWAL') {
        const pct = clamp(Number(v.pct || 40), 20, 100);
        const factor = Math.max(0.30, 1 - (pct / 100) * 0.5);
        Object.values(world.camps || {}).forEach((cp) => {
          if (cp.stateId === stA.id || cp.stateId === stB.id) {
            if (!cp._origTroopsV230) cp._origTroopsV230 = cp.troops || 15000;
            cp.troops = Math.max(Math.round(cp._origTroopsV230 * 0.30), Math.round((cp.troops || 15000) * factor));
          }
        });
        effectsHistory.push(`ถอนกำลังทหารแนวหน้าของทั้งสองฝ่ายลง ${pct}%`);
      } else if (cl.type === 'PRISONER_EXCHANGE') {
        stA.approval = clamp(rnd1((stA.approval || 70) + 2), 0, 100);
        stB.approval = clamp(rnd1((stB.approval || 70) + 2), 0, 100);
        effectsHistory.push(`แลกเปลี่ยนเชลยศึก ${v.count || 1000} นาย คะแนนนิยมทั้งสองรัฐ +2%`);
      } else if (cl.type === 'TRADE_PREFERENCE') {
        const cutPct = Number(v.cutPct || 15);
        stA.gdpB = rnd1(stA.gdpB * (1 + cutPct * 0.0002));
        stB.gdpB = rnd1(stB.gdpB * (1 + cutPct * 0.0002));
        effectsHistory.push(`ลดภาษีศุลกากรต่างตอบแทน ${cutPct}%`);
      } else if (cl.type === 'JOINT_COMMISSION') {
        const years = Math.max(1, Number(v.years || 3));
        stA.trustV230 = clamp((stA.trustV230 ?? 70) + years, 0, 100);
        stB.trustV230 = clamp((stB.trustV230 ?? 70) + years, 0, 100);
        effectsHistory.push(`ตั้งคณะกรรมาธิการร่วม ${years} ปี เพิ่มความน่าเชื่อถือ +${years}`);
      } else if (cl.type === 'REFUGEE_RETURN_GUARANTEE') {
        const months = Math.max(6, Number(v.months || 12));
        accelerateReturnsV230(world, stA.id, stB.id, months);
        effectsHistory.push(`รับประกันการส่งกลับผู้ลี้ภัยอย่างปลอดภัยเป็นเวลา ${months} เดือน (อัตราเร็ว 2 เท่า)`);
      }
    });

    // Both parties get trust +4, relation +6, heads & chiefs get achievements++ and memory
    stA.trustV230 = clamp((stA.trustV230 ?? 70) + 4, 0, 100);
    stB.trustV230 = clamp((stB.trustV230 ?? 70) + 4, 0, 100);
    if (stA.relations?.[stB.id]) stA.relations[stB.id].score = clamp(rnd1((stA.relations[stB.id].score || 50) + 6), 0, 100);
    if (stB.relations?.[stA.id]) stB.relations[stA.id].score = clamp(rnd1((stB.relations[stA.id].score || 50) + 6), 0, 100);

    const negA = pickNegotiatorsV230(world, stA.id);
    const negB = pickNegotiatorsV230(world, stB.id);
    const venueCity = talk.hostCityId && world.cities[talk.hostCityId] ? cityNameTh(world.cities[talk.hostCityId]) : 'นครเจนีวา';
    [negA.head, negA.chief, negB.head, negB.chief].filter(Boolean).forEach((npc) => {
      npc.achievements = (npc.achievements || 0) + 1;
      const otherStName = npc.stateId === stA.id ? shortNameTh(stB) : shortNameTh(stA);
      recordNPCMemory(npc, world.year, `ลงนามความสำเร็จใน ${SUMMIT_TYPES_V230[talk.type]?.labelTh || talk.type} กับ ${otherStName} ณ เมือง${venueCity}`);
    });

    // Link 4: Signed SECURITY_PACT and signed PEACE_TREATY call evaluateStateAllianceCalculusV210 for both parties' alliances
    if ((talk.type === 'SECURITY_PACT' || talk.type === 'PEACE_TREATY') && typeof evaluateStateAllianceCalculusV210 === 'function') {
      (world.alliances || []).forEach((al) => { if (al && !al.memberStatesData) al.memberStatesData = {}; });
      evaluateStateAllianceCalculusV210(world, stA.id);
      evaluateStateAllianceCalculusV210(world, stB.id);
      (world.alliances || []).forEach((al) => {
        if (Array.isArray(al.members) && (al.members.includes(stA.id) || al.members.includes(stB.id))) {
          al.members.forEach((mId) => evaluateStateAllianceCalculusV210(world, mId));
        }
      });
    }

    const expMap = { PEACE_TREATY: 3650, CEASEFIRE: 180, TRADE_ACCORD: 1460, SANCTION_RELIEF: 1460, SECURITY_PACT: 3650 };
    const durationTicks = expMap[talk.type] || 1460;
    const postTreatyRelScore = stA.relations?.[stB.id]?.score ?? 58;
    const treaty = {
      id: `TREATY_${world.summitV230.nextId++}`,
      type: talk.type,
      partyA: stA.id,
      partyB: stB.id,
      signedTick: world.tick,
      expiresTick: world.tick + durationTicks,
      status: 'ACTIVE',
      clauses: JSON.parse(JSON.stringify(acceptedClauses)),
      obligations,
      hostId: talk.hostId,
      venueCityId: talk.hostCityId,
      breachBy: null,
      postTreatyRelScore,
      history: effectsHistory
    };

    world.summitV230.treaties.unshift(treaty);
    if (world.summitV230.treaties.length > 80) {
      world.summitV230.treaties.length = 80; // Cap: 80 treaties
    }
    return treaty;
  }

  function finishSummitTalkV230(world, talk, outcome, collapseReason, rng) {
    const stA = resolveStateObjV230(world, talk.partyA);
    const stB = resolveStateObjV230(world, talk.partyB);
    const venueCity = talk.hostCityId && world.cities[talk.hostCityId] ? world.cities[talk.hostCityId] : null;
    const venueName = venueCity ? cityNameTh(venueCity) : 'นครเจนีวา';
    const spec = SUMMIT_TYPES_V230[talk.type] || SUMMIT_TYPES_V230.PEACE_TREATY;
    const negA = pickNegotiatorsV230(world, talk.partyA);
    const negB = pickNegotiatorsV230(world, talk.partyB);
    const headAName = negA.head ? negA.head.name : (stA ? shortNameTh(stA) : 'ฝ่ายแรก');
    const headBName = negB.head ? negB.head.name : (stB ? shortNameTh(stB) : 'ฝ่ายที่สอง');
    const chiefAName = negA.chief ? negA.chief.name : headAName;
    const chiefBName = negB.chief ? negB.chief.name : headBName;

    talk.outcome = outcome;
    talk.stage = outcome;

    // Host reward on any outcome: trustV230 +2 and relation +3 with both
    if (talk.hostId && world.states[talk.hostId]) {
      const hostSt = world.states[talk.hostId];
      hostSt.trustV230 = clamp((hostSt.trustV230 ?? 70) + 2, 0, 100);
      if (stA && hostSt.relations?.[stA.id]) hostSt.relations[stA.id].score = clamp(rnd1(hostSt.relations[stA.id].score + 3), 0, 100);
      if (stA && stA.relations?.[hostSt.id]) stA.relations[hostSt.id].score = clamp(rnd1(stA.relations[hostSt.id].score + 3), 0, 100);
      if (stB && hostSt.relations?.[stB.id]) hostSt.relations[stB.id].score = clamp(rnd1(hostSt.relations[stB.id].score + 3), 0, 100);
      if (stB && stB.relations?.[hostSt.id]) stB.relations[hostSt.id].score = clamp(rnd1(stB.relations[hostSt.id].score + 3), 0, 100);
    }

    if (outcome === 'SIGNED') {
      const treaty = applyTreatyEffectsV230(world, talk);
      const acceptedLabels = (talk.clauses || []).filter((c) => c.status === 'ACCEPTED').map((c) => CLAUSE_TYPES_V230[c.type]?.labelTh || c.type).join(' • ') || 'ข้อตกลงหลัก';
      const signTemplates = [
        `🕊️🖋️ [พิธีลงนามประวัติศาสตร์ ณ เมือง${venueName}!] ${headAName} แห่ง ${stA.name} และ ${headBName} แห่ง ${stB.name} จรดปากกาลงนามใน "${spec.labelTh}" อย่างเป็นทางการ หลังผ่านการเจรจาเข้มข้น ${talk.round} รอบ โดยมีสาระสำคัญได้แก่ ${acceptedLabels} ส่งผลให้ความน่าเชื่อถือทางการทูตของทั้งสองฝ่ายปรับขึ้นเป็น ${Math.round(stA.trustV230)} และ ${Math.round(stB.trustV230)} คะแนนทันที`,
        `🕊️📜 [บรรลุข้อตกลงซัมมิต ${shortNameTh(stA)}–${shortNameTh(stB)} ที่ ${venueName}] เสียงปรบมือดังกึกก้องห้องประชุมเมือง${venueName} เมื่อ ${chiefAName} และ ${chiefBName} นำเอกสาร "${spec.labelTh}" ขึ้นให้ ${headAName} และ ${headBName} ลงสัตยาบัน บังคับใช้เงื่อนไข (${acceptedLabels}) พลิกโฉมหน้าความสัมพันธ์ทวิภาคีสู่ระดับ ${stA.relations?.[stB.id]?.score ?? 55}/100`,
        `🕊️🏛️ [ปิดฉากซัมมิตด้วยชัยชนะทางการทูต ณ ${venueName}] ความพยายามตลอดหลายสัปดาห์ของคณะผู้แทน ${stA.name} และ ${stB.name} ประสบผลสำเร็จ เมื่อทั้งสองฝ่ายลงนามรับรอง "${spec.labelTh}" ครอบคลุมข้อตกลง ${acceptedLabels} สร้างความเชื่อมั่นแก่ตลาดการเงินและประชาคมโลก`,
        `🕊️🤝 [สัตยาบันสนธิสัญญาแห่งเมือง${venueName}] ${headAName} ผู้นำ ${shortNameTh(stA)} และ ${headBName} ผู้นำ ${shortNameTh(stB)} จับมือต่อหน้าสื่อมวลชนทั่วโลก ณ เมือง${venueName} หลังลงนาม "${spec.labelTh}" ครบทั้ง ${(talk.clauses || []).filter((c) => c.status === 'ACCEPTED').length} มาตรา ถือเป็นจุดเปลี่ยนสำคัญทางภูมิรัฐศาสตร์ในปี ${world.year}`,
        `🕊️✨ [สันติภาพและพันธสัญญามีผลบังคับใช้ ณ ${venueName}] พิธีลงนาม "${spec.labelTh}" ระหว่าง ${stA.name} และ ${stB.name} ณ เมือง${venueName} เสร็จสมบูรณ์โดยไร้เหตุแทรกแซง คณะผู้แทนของ ${chiefAName} และ ${chiefBName} เริ่มส่งมอบพันธกรณี (${acceptedLabels}) ทันทีตามกรอบเวลา`,
        `🕊️⚖️ [จารึกสนธิสัญญาฉบับใหม่แห่งยุคที่ ${venueName}] ${stA.name} และ ${stB.name} ประกาศความสำเร็จของการประชุมสุดยอด ณ เมือง${venueName} โดย ${headAName} และ ${headBName} ลงนามบังคับใช้ "${spec.labelTh}" (${acceptedLabels}) ยกระดับเสถียรภาพภูมิภาคอย่างเป็นรูปธรรม`
      ];
      const msg = rng.pick(signTemplates);
      addChronicle(world, 'SUMMIT', msg, stA.id, { secondStateId: stB.id, cityId: venueCity ? venueCity.id : null, personId: negA.headId, treatyId: treaty ? treaty.id : null });
      addChronicle(world, 'TREATY', `📜✅ [ขึ้นทะเบียนสนธิสัญญา ${treaty ? treaty.id : ''}] "${spec.labelTh}" ระหว่าง ${stA.name} และ ${stB.name} (ลงนาม ณ เมือง${venueName} โดย ${headAName} และ ${headBName}) มีผลบังคับใช้อย่างเป็นทางการ: ${acceptedLabels}`, stA.id, { secondStateId: stB.id, cityId: venueCity ? venueCity.id : null, treatyId: treaty ? treaty.id : null });
    } else {
      const reasonTh = collapseReason || 'ความขัดแย้งในเงื่อนไขหลักและการแทรกแซงของกลุ่มสายเหยี่ยว';
      const pairKey = (stA.id < stB.id ? `${stA.id}_${stB.id}` : `${stB.id}_${stA.id}`) + `_${talk.type}`;
      world.summitV230.cooldowns[pairKey] = world.tick + 60; // 60 ticks cooldown
      [negA.head, negA.chief, negB.head, negB.chief].filter(Boolean).forEach((npc) => {
        const otherStName = npc.stateId === stA.id ? shortNameTh(stB) : shortNameTh(stA);
        recordNPCMemory(npc, world.year, `การเจรจาซัมมิตกับ ${otherStName} ณ เมือง${venueName} ล้มเหลวลงเนื่องจาก${reasonTh}`);
      });
      const collapseTemplates = [
        `🕊️💥 [โต๊ะเจรจาซัมมิตล่มกลางคัน ณ เมือง${venueName}!] การประชุม "${spec.labelTh}" ระหว่าง ${stA.name} และ ${stB.name} พังทลายลงในรอบที่ ${talk.round} เนื่องจาก**${reasonTh}** ส่งผลให้ ${chiefAName} และ ${chiefBName} สั่งถอนคณะผู้แทนกลับประเทศทันที และล็อกระยะพักการเจรจา 60 วัน`,
        `🕊️🚨 [วิกฤตการทูตที่ ${venueName} — ซัมมิตล้มเหลว!] ความหวังในการบรรลุ "${spec.labelTh}" ระหว่าง ${headAName} (${shortNameTh(stA)}) และ ${headBName} (${shortNameTh(stB)}) สิ้นสุดลงอย่างตึงเครียด ณ เมือง${venueName} โดยมีสาเหตุหลักจาก**${reasonTh}** ท่ามกลางการกล่าวโทษกันไปมาของโฆษกทั้งสองรัฐบาล`,
        `🕊️❌ [ฉีกแฟ้มร่างข้อตกลงกลางเมือง${venueName}] คณะเจรจาของ ${chiefAName} (${shortNameTh(stA)}) เดินออกจากห้องประชุมเมือง${venueName} หลังการต่อรอง "${spec.labelTh}" กับ ${chiefBName} (${shortNameTh(stB)}) ถึงทางตันเพราะ**${reasonTh}** ทำให้ความตึงเครียดทวิภาคีปะทุขึ้นอีกครั้ง`,
        `🕊️⚡ [ซัมมิต ${shortNameTh(stA)}–${shortNameTh(stB)} ล่มไม่เป็นท่า!] แม้จะเจรจายืดเยื้อถึง ${talk.round} รอบ ณ เมือง${venueName} แต่การประชุม "${spec.labelTh}" ต้องยุติลงเป็นสถานะ COLLAPSED เนื่องจาก**${reasonTh}** สร้างความผิดหวังแก่ชาติเจ้าภาพและประชาคมโลก`,
        `🕊️📉 [ความล้มเหลวบนโต๊ะเจรจาเมือง${venueName}] แหล่งข่าวการทูตยืนยันว่าการประชุมสุดยอด "${spec.labelTh}" ระหว่าง ${stA.name} และ ${stB.name} ยุติลงโดยไม่มีการลงนาม หลังเกิดปัญหา**${reasonTh}** ซึ่งบีบให้ ${headAName} และ ${headBName} สั่งระงับการเจรจาอย่างน้อย 60 วัน`,
        `🕊️🔥 [ปิดฉากซัมมิตด้วยความร้าวฉาน ณ ${venueName}] พิธีเจรจา "${spec.labelTh}" ที่เมือง${venueName} ระหว่างผู้แทนของ ${headAName} และ ${headBName} พังครืนลงจากชนวน**${reasonTh}** ส่งผลให้ทั้งสองรัฐกลับไปเตรียมมาตรการกดดันทางยุทธศาสตร์ต่อกันทันที`
      ];
      addChronicle(world, 'SUMMIT', rng.pick(collapseTemplates), stA.id, { secondStateId: stB.id, cityId: venueCity ? venueCity.id : null, personId: negA.chiefId || negA.headId });
    }

    // Move talk from active talks to archive (cap 60)
    world.summitV230.talks = world.summitV230.talks.filter((t) => t.id !== talk.id);
    world.summitV230.archive.unshift(talk);
    if (world.summitV230.archive.length > 60) {
      world.summitV230.archive.length = 60;
    }
  }

  function stepActiveSummitsV230(world, rng) {
    ensureSummitV230(world);
    const activeTalks = (world.summitV230.talks || []).slice();
    if (activeTalks.length === 0) return;

    for (let idx = 0; idx < activeTalks.length; idx++) {
      const talk = activeTalks[idx];
      const stA = resolveStateObjV230(world, talk.partyA);
      const stB = resolveStateObjV230(world, talk.partyB);
      if (!stA || !stB) {
        world.summitV230.talks = world.summitV230.talks.filter((t) => t.id !== talk.id);
        continue;
      }

      talk.stageDay = (talk.stageDay || 0) + 1;
      if (talk.stageDay < (talk.stageTargetDays || 2)) continue;

      // Check if head of state was replaced mid-talk
      const negA = pickNegotiatorsV230(world, stA.id);
      const negB = pickNegotiatorsV230(world, stB.id);
      if ((talk.negotiators?.A?.headId && negA.headId && talk.negotiators.A.headId !== negA.headId) ||
          (talk.negotiators?.B?.headId && negB.headId && talk.negotiators.B.headId !== negB.headId)) {
        appendTalkLogV230(talk, world.tick, 'การเปลี่ยนตัวผู้นำรัฐกะทันหันทำให้คณะเจรจาถูกเรียกตัวกลับ');
        finishSummitTalkV230(world, talk, 'COLLAPSED', 'การเปลี่ยนขั้วผู้นำรัฐบาลกะทันหัน (Head Replaced)', rng);
        continue;
      }

      const venueCity = talk.hostCityId && world.cities[talk.hostCityId] ? world.cities[talk.hostCityId] : null;
      const venueName = venueCity ? cityNameTh(venueCity) : 'นครเจนีวา';
      const spec = SUMMIT_TYPES_V230[talk.type] || SUMMIT_TYPES_V230.PEACE_TREATY;
      const headAName = negA.head ? negA.head.name : shortNameTh(stA);
      const headBName = negB.head ? negB.head.name : shortNameTh(stB);
      const chiefAName = negA.chief ? negA.chief.name : headAName;
      const chiefBName = negB.chief ? negB.chief.name : headBName;
      const hardA = negA.hardliner;
      const hardB = negB.hardliner;

      if (talk.stage === 'PREPARATION') {
        talk.stage = 'OPENING';
        talk.stageDay = 0;
        talk.stageTargetDays = rng.int(SUMMIT_STAGE_DURATIONS_V230.OPENING.min, SUMMIT_STAGE_DURATIONS_V230.OPENING.max);
        appendTalkLogV230(talk, world.tick, `เปิดประชุมอย่างเป็นทางการ ณ เมือง${venueName}: ${chiefAName} และ ${chiefBName} กล่าวสุนทรพจน์เปิดเวที`);
        const openTemplates = [
          `🕊️🎙️ [พิธีเปิดการประชุมซัมมิต ณ เมือง${venueName}] ${headAName} แห่ง ${stA.name} และ ${headBName} แห่ง ${stB.name} (พร้อมหัวหน้าคณะผู้แทน ${chiefAName} และ ${chiefBName}) ขึ้นกล่าวสุนทรพจน์เปิดเวที "${spec.labelTh}" ต่อหน้าผู้สังเกตการณ์นานาชาติ โดยวางกรอบข้อตกลงหลัก ${talk.clauses.length} ประเด็น ท่ามกลางบรรยากาศที่ทั้งคาดหวังและตึงเครียด`,
          `🕊️🏛️ [สุนทรพจน์เปิดโต๊ะเจรจาที่ ${venueName}] การประชุม "${spec.labelTh}" ณ เมือง${venueName} เปิดฉากขึ้นอย่างเป็นทางการ ${chiefAName} แห่ง ${shortNameTh(stA)} ย้ำจุดยืนด้านอธิปไตยและผลประโยชน์แห่งชาติ ขณะที่ ${chiefBName} แห่ง ${shortNameTh(stB)} เรียกร้องความจริงใจในการปฏิบัติตามข้อตกลงทั้ง ${talk.clauses.length} ข้อ`,
          `🕊️📸 [จับมือหน้าม่านแต่คมเฉือนคมหลังม่าน ณ ${venueName}] คณะผู้แทนของ ${stA.name} และ ${stB.name} ร่วมถ่ายภาพประวัติศาสตร์ในพิธีเปิด "${spec.labelTh}" ที่เมือง${venueName} ก่อนที่ ${chiefAName} และ ${chiefBName} จะนำทีมเข้าสู่ห้องประชุมปิดเพื่อถกเถียงวาระสำคัญ ${talk.clauses.length} มาตรา`,
          `🕊️🌐 [เปิดม่านซัมมิต ${shortNameTh(stA)}–${shortNameTh(stB)} ณ ${venueName}] ผู้นำและนักการทูตของ ${stA.name} (${headAName}) และ ${stB.name} (${headBName}) เริ่มต้นวาระ OPENING ของ "${spec.labelTh}" ณ เมือง${venueName} โดยทั้งสองฝ่ายแถลงกรอบเจรจา ${talk.clauses.length} หัวข้อต่อสื่อมวลชนทั่วโลก`,
          `🕊️⚖️ [เวทีซัมมิตเมือง${venueName} เริ่มต้นขึ้นแล้ว] ${chiefAName} ผู้แทน ${shortNameTh(stA)} และ ${chiefBName} ผู้แทน ${shortNameTh(stB)} เปิดแถลงการณ์ร่วมเข้าสู่วาระการประชุม "${spec.labelTh}" ณ เมือง${venueName} ท่ามกลางดัชนีความพร้อมเจรจา ${Math.round(willingnessV230(world, stA, stB))}% ต่อ ${Math.round(willingnessV230(world, stB, stA))}%`,
          `🕊️🔔 [เคาะฆ้องเปิดเจรจาสุดยอด ณ ${venueName}] ห้องประชุมใหญ่เมือง${venueName} เปิดต้อนรับคณะของ ${headAName} (${shortNameTh(stA)}) และ ${headBName} (${shortNameTh(stB)}) ในการประชุม "${spec.labelTh}" เพื่อหาทางออกใน ${talk.clauses.length} ประเด็นยุทธศาสตร์ที่ทั่วโลกเฝ้ามอง`
        ];
        addChronicle(world, 'SUMMIT', rng.pick(openTemplates), stA.id, { secondStateId: stB.id, cityId: venueCity ? venueCity.id : null, personId: negA.chiefId || negA.headId, summitId: talk.id });
      } else if (talk.stage === 'OPENING') {
        talk.stage = 'BARGAINING';
        talk.round = 1;
        talk.stageDay = 0;
        talk.stageTargetDays = rng.int(SUMMIT_STAGE_DURATIONS_V230.BARGAINING.min, SUMMIT_STAGE_DURATIONS_V230.BARGAINING.max);
        const firstCl = talk.clauses[0];
        const firstClLabel = CLAUSE_TYPES_V230[firstCl?.type]?.labelTh || 'เงื่อนไขหลัก';
        appendTalkLogV230(talk, world.tick, `เข้าสู่ช่วงต่อรองรายข้อ (BARGAINING รอบที่ 1): เริ่มถก "${firstClLabel}"`);
        const enterBargTemplates = [
          `🕊️🔥 [เข้าสู่ช่วงต่อรองรายข้อรอบแรก ณ ${venueName}] คณะเจรจาของ ${chiefAName} (${shortNameTh(stA)}) และ ${chiefBName} (${shortNameTh(stB)}) ปิดห้องถกเถียงวาระ BARGAINING รอบที่ 1 ของ "${spec.labelTh}" ณ เมือง${venueName} โดยประเด็นร้อนข้อแรกคือ "${firstClLabel}" (${formatClauseValueTextV230(world, firstCl)}) ซึ่งทั้งสองฝ่ายต่างงัดตัวเลขและข้อมูลยุทธศาสตร์ขึ้นมาหักล้างกันอย่างดุเดือด`,
          `🕊️⚖️ [เปิดศึกชิงไหวชิงพริบบนโต๊ะเจรจา ${venueName}] การประชุม "${spec.labelTh}" ก้าวเข้าสู่ระยะต่อรองรายข้อ (BARGAINING) ณ เมือง${venueName} เมื่อผู้แทนของ ${headAName} และ ${headBName} ยื่นข้อเสนอ "${firstClLabel}" ขึ้นพิจารณาเป็นวาระแรก ท่ามกลางการจับตาของฝ่ายทหารทั้งสองประเทศ`,
          `🕊️📑 [ถกวาระร้อน "${firstClLabel}" ณ เมือง${venueName}] ${chiefAName} แห่ง ${stA.name} และ ${chiefBName} แห่ง ${stB.name} เริ่มต้นการต่อรองรอบที่ 1 ในศึก "${spec.labelTh}" โดยแลกเปลี่ยนเอกสารข้อเสนอ "${firstClLabel}" (${formatClauseValueTextV230(world, firstCl)}) อย่างเคร่งเครียดนานกว่า 9 ชั่วโมง`,
          `🕊️♟️ [หมากการทูตรอบแรกที่ ${venueName}] บนโต๊ะเจรจาเมือง${venueName} คณะทำงานของ ${shortNameTh(stA)} และ ${shortNameTh(stB)} เข้าสู่โหมดต่อรองเข้มข้น (BARGAINING) ใน "${spec.labelTh}" โดยหยิบยกข้อตกลง "${firstClLabel}" ขึ้นมาวัดใจฝ่ายตรงข้ามเป็นประเด็นแรก`,
          `🕊️🗣️ [ปะทะคารมในห้องประชุมปิดเมือง${venueName}] การเจรจา "${spec.labelTh}" ระหว่าง ${chiefAName} (${shortNameTh(stA)}) และ ${chiefBName} (${shortNameTh(stB)}) เข้าสู่ช่วง BARGAINING รอบที่ 1 โดยทั้งสองฝ่ายถกเถียงรายละเอียดของ "${firstClLabel}" อย่างเผ็ดร้อน`,
          `🕊️🔍 [เจาะลึกโต๊ะต่อรอง ${shortNameTh(stA)}–${shortNameTh(stB)} ณ ${venueName}] ผู้แทนของ ${headAName} และ ${headBName} เริ่มเปิดแฟ้มต่อรองรายข้อใน "${spec.labelTh}" ณ เมือง${venueName} ประเดิมด้วยเงื่อนไข "${firstClLabel}" (${formatClauseValueTextV230(world, firstCl)}) ที่ชี้วัดความสำเร็จของซัมมิตครั้งนี้`
        ];
        addChronicle(world, 'SUMMIT', rng.pick(enterBargTemplates), stA.id, { secondStateId: stB.id, cityId: venueCity ? venueCity.id : null, personId: negA.chiefId || negA.headId, summitId: talk.id });
      } else if (talk.stage === 'BARGAINING') {
        const wA = clamp(willingnessV230(world, stA, stB, negA) - (talk.leakPenalty || 0), 0, 100);
        const wB = clamp(willingnessV230(world, stB, stA, negB) - (talk.leakPenalty || 0), 0, 100);
        talk.leakPenalty = 0;
        const highMandate = (wA >= 68 && wB >= 68) || (((negA.head?.personality?.aggression ?? 50) <= 20) && ((negB.head?.personality?.aggression ?? 50) <= 20) && (stA.warExhaustion >= 70 || stB.warExhaustion >= 70));

        // Check Hardliner Sabotage
        let sabotagedBy = null;
        if (!highMandate) {
          const hardScoreA = (hardA?.personality?.ambition || 50) + (hardA?.personality?.aggression || 50);
          const hardScoreB = (hardB?.personality?.ambition || 50) + (hardB?.personality?.aggression || 50);
          if (hardScoreA > 150 && rng.chance(0.25)) sabotagedBy = { side: 'A', state: stA, npc: hardA };
          else if (hardScoreB > 150 && rng.chance(0.25)) sabotagedBy = { side: 'B', state: stB, npc: hardB };
        }

        if (sabotagedBy) {
          talk.spoilers = (talk.spoilers || 0) + 1;
          const sabName = sabotagedBy.npc ? sabotagedBy.npc.name : `นายพลสายเหยี่ยวแห่ง ${shortNameTh(sabotagedBy.state)}`;
          appendTalkLogV230(talk, world.tick, `สายเหยี่ยว ${sabName} (${shortNameTh(sabotagedBy.state)}) ก่อกวนโต๊ะเจรจาในรอบที่ ${talk.round} (Spoilers: ${talk.spoilers}/2)`);
          if (talk.spoilers >= 2) {
            finishSummitTalkV230(world, talk, 'COLLAPSED', `การก่อวินาศกรรมทางการทูตและขวางข้อตกลงของสายเหยี่ยว ${sabName} (Hardliner Sabotage)`, rng);
            continue;
          }
        } else {
          // 4% Leak event (named journalist if present)
          if (!highMandate && rng.chance(0.04)) {
            talk.leakPenalty = 5;
            const journ = Object.values(world.npcs || {}).find((n) => n && n.alive && n.positionId === 'JOURNALIST_MEDIA' && (n.stateId === stA.id || n.stateId === stB.id));
            const jName = journ ? journ.name : 'ผู้สื่อข่าวสืบสวนอาวุโส';
            appendTalkLogV230(talk, world.tick, `ข่าวรั่วไหลโดย ${jName} ทำให้ความไว้วางใจลดลง (-5 Willingness รอบถัดไป)`);
          }
          // 3% Third-party great power spoiler
          if (!highMandate && rng.chance(0.03)) {
            const top5 = Object.values(world.states).filter((s) => !s.isExiled).sort((x, y) => y.gdpB - x.gdpB).slice(0, 5);
            const gpSpoiler = top5.find((gp) => gp.id !== stA.id && gp.id !== stB.id && gp.id !== talk.hostId && (gp.relations?.[stA.id]?.status === 'Hostile' || gp.relations?.[stB.id]?.status === 'Hostile'));
            if (gpSpoiler) {
              talk.spoilers = (talk.spoilers || 0) + 1;
              appendTalkLogV230(talk, world.tick, `มหาอำนาจที่สาม (${shortNameTh(gpSpoiler)}) แทรกแซงกดดันหลังม่านเพื่อขวางข้อตกลง`);
              if (talk.spoilers >= 2) {
                finishSummitTalkV230(world, talk, 'COLLAPSED', `การแทรกแซงล้มโต๊ะเจรจาโดยมหาอำนาจที่สาม ${shortNameTh(gpSpoiler)} (Third-Party Spoiler)`, rng);
                continue;
              }
            }
          }

          // Evaluate clauses with status PROPOSED or COUNTER
          const hostBonus = talk.hostId ? 6 : 0;
          (talk.clauses || []).forEach((cl) => {
            if (cl.status !== 'PROPOSED' && cl.status !== 'COUNTER') return;
            const acceptorSt = cl.proposer === stA.id ? stB : stA;
            const wAcc = acceptorSt.id === stA.id ? wA : wB;
            const cost = clauseCostV230(world, cl, acceptorSt.id);
            const acceptScore = wAcc - cost + hostBonus + rng.int(-8, 8);
            if (acceptScore >= 50 || highMandate) {
              cl.status = 'ACCEPTED';
            } else if (acceptScore >= 35) {
              cl.counters = (cl.counters || 0) + 1;
              if (cl.counters > 2) {
                cl.status = 'REJECTED';
              } else {
                cl.status = 'COUNTER';
                // Move value 25% toward acceptor's preference
                if (cl.value) {
                  if (cl.value.amountB) cl.value.amountB = Math.max(2, Math.round(cl.value.amountB * 0.75));
                  if (cl.value.pct) cl.value.pct = Math.max(2, Math.round(cl.value.pct * 0.75));
                  if (cl.value.days) cl.value.days = Math.max(90, Math.round(cl.value.days * 0.75));
                  if (cl.value.levels) cl.value.levels = Math.max(1, cl.value.levels - 1);
                  if (cl.value.cutPct) cl.value.cutPct = Math.max(5, Math.round(cl.value.cutPct * 0.75));
                }
              }
            } else {
              cl.status = 'REJECTED';
            }
          });

          // Proposer side may add one new clause if total clauses < 5
          if (talk.clauses.length < 5 && rng.chance(0.45)) {
            const pA = pressureV230(world, stA);
            const pB = pressureV230(world, stB);
            const stronger = pA <= pB ? stA : stB;
            const weaker = stronger.id === stA.id ? stB : stA;
            const proposer = rng.chance(0.5) ? stronger : weaker;
            const pool = proposer.id === stronger.id
              ? ['RESOURCE_CONCESSION', 'REPARATIONS', 'TROOP_WITHDRAWAL']
              : ['PRISONER_EXCHANGE', 'DMZ', 'TRADE_PREFERENCE', 'REFUGEE_RETURN_GUARANTEE'];
            const newType = rng.pick(pool.filter((t) => !talk.clauses.some((c) => c.type === t)));
            if (newType) {
              const newVal = newType === 'RESOURCE_CONCESSION' ? { pct: rng.int(3, 7), months: 24 }
                : newType === 'REPARATIONS' ? { amountB: rng.int(8, 25), months: 24 }
                : newType === 'TROOP_WITHDRAWAL' ? { pct: 35 }
                : newType === 'PRISONER_EXCHANGE' ? { count: rng.int(600, 1800) }
                : newType === 'DMZ' ? { days: 180 }
                : newType === 'REFUGEE_RETURN_GUARANTEE' ? { months: 12 }
                : { cutPct: 10 };
              talk.clauses.push({
                id: talk.clauses.length + 1,
                type: newType,
                proposer: proposer.id,
                value: newVal,
                status: 'PROPOSED',
                counters: 0
              });
            }
          }
        }

        const focusClause = talk.clauses[talk.round % talk.clauses.length] || talk.clauses[0];
        const focusLabel = CLAUSE_TYPES_V230[focusClause?.type]?.labelTh || 'ข้อตกลงหลัก';
        const focusStatusTh = focusClause?.status === 'ACCEPTED' ? 'เห็นชอบร่วมกัน (ACCEPTED)' : focusClause?.status === 'COUNTER' ? 'ยื่นข้อเสนอสวนกลับ (COUNTER)' : focusClause?.status === 'REJECTED' ? 'ปัดตกข้อเสนอ (REJECTED)' : 'กำลังพิจารณา';
        appendTalkLogV230(talk, world.tick, `รอบที่ ${talk.round}: "${focusLabel}" -> ${focusStatusTh}`);

        const bargTemplates = [
          `🕊️🔄 [ซัมมิตเมือง${venueName} รอบที่ ${talk.round} — ต่อรองเดือด] ในการประชุม "${spec.labelTh}" ณ เมือง${venueName} คณะของ ${chiefAName} (${shortNameTh(stA)}) และ ${chiefBName} (${shortNameTh(stB)}) ปะทะคารมเรื่อง "${focusLabel}" (${formatClauseValueTextV230(world, focusClause)}) ก่อนที่ผลโหวตในห้องประชุมจะออกมาเป็น **${focusStatusTh}** ท่ามกลางแรงกดดันจากทั้งสองเมืองหลวง`,
          `🕊️⚖️ [ความคืบหน้าโต๊ะเจรจา ${shortNameTh(stA)}–${shortNameTh(stB)} รอบที่ ${talk.round}] การต่อรอง "${spec.labelTh}" ที่เมือง${venueName} เข้มข้นขึ้นทุกขณะ เมื่อผู้แทนของ ${headAName} และ ${headBName} พิจารณาข้อเสนอ "${focusLabel}" และมีมติ **${focusStatusTh}** (ผ่านแล้ว ${talk.clauses.filter((c) => c.status === 'ACCEPTED').length}/${talk.clauses.length} ข้อ)`,
          `🕊️📑 [ผ่าผลเจรจารอบที่ ${talk.round} ณ ${venueName}] รายงานจากห้องประชุม "${spec.labelTh}" ระบุว่า ${chiefAName} แห่ง ${stA.name} และ ${chiefBName} แห่ง ${stB.name} ได้ข้อสรุปเบื้องต้นในประเด็น "${focusLabel}" ในสถานะ **${focusStatusTh}** ขณะที่ฝ่ายความมั่นคงของทั้งสองรัฐยังคงเฝ้าระวังอย่างใกล้ชิด`,
          `🕊️♟️ [ชิงไหวชิงพริบรอบที่ ${talk.round} ที่เมือง${venueName}] คณะผู้แทนของ ${stA.name} และ ${stB.name} แลกหมัดทางการทูตในหัวข้อ "${focusLabel}" (${formatClauseValueTextV230(world, focusClause)}) บนโต๊ะซัมมิตเมือง${venueName} ส่งผลให้สถานะของข้อนี้กลายเป็น **${focusStatusTh}**`,
          `🕊️🗣️ [บันทึกห้องเจรจาลับเมือง${venueName} รอบที่ ${talk.round}] ${chiefAName} (${shortNameTh(stA)}) และ ${chiefBName} (${shortNameTh(stB)}) ใช้เวลากว่า 11 ชั่วโมงถกเถียงเงื่อนไข "${focusLabel}" ในการประชุม "${spec.labelTh}" จนได้ผลลัพธ์ **${focusStatusTh}**`,
          `🕊️🌐 [เกาะติดซัมมิต ${venueName} รอบที่ ${talk.round}] โฆษกที่ประชุม "${spec.labelTh}" แถลงผลการเจรจารอบที่ ${talk.round} ระหว่าง ${shortNameTh(stA)} และ ${shortNameTh(stB)} โดยเงื่อนไข "${focusLabel}" อยู่ในสถานะ **${focusStatusTh}** ท่ามกลางความสนใจของสื่อโลก`
        ];
        addChronicle(world, 'SUMMIT', rng.pick(bargTemplates), stA.id, { secondStateId: stB.id, cityId: venueCity ? venueCity.id : null, personId: negA.chiefId || negA.headId, summitId: talk.id });

        const allResolved = talk.clauses.every((c) => c.status === 'ACCEPTED' || c.status === 'REJECTED');
        if (talk.round >= (talk.maxRounds || 3) || (allResolved && talk.round >= 2)) {
          // Check transition to DRAFTING vs COLLAPSED
          const coreList = spec.coreClauses || [];
          const presentCores = talk.clauses.filter((c) => coreList.includes(c.type));
          const coreOk = presentCores.length > 0
            ? presentCores.every((c) => c.status === 'ACCEPTED')
            : talk.clauses.some((c) => c.status === 'ACCEPTED');
          const acceptedCount = talk.clauses.filter((c) => c.status === 'ACCEPTED').length;
          const halfOk = acceptedCount >= Math.ceil(talk.clauses.length * 0.5);

          if (coreOk && halfOk) {
            talk.stage = 'DRAFTING';
            talk.stageDay = 0;
            talk.stageTargetDays = rng.int(SUMMIT_STAGE_DURATIONS_V230.DRAFTING.min, SUMMIT_STAGE_DURATIONS_V230.DRAFTING.max);
            const accLabels = talk.clauses.filter((c) => c.status === 'ACCEPTED').map((c) => CLAUSE_TYPES_V230[c.type]?.labelTh || c.type).join(', ');
            appendTalkLogV230(talk, world.tick, `เข้าสู่ขั้นตอนร่างสนธิสัญญา (DRAFTING): เห็นชอบ ${acceptedCount}/${talk.clauses.length} ข้อ (${accLabels})`);
            const draftTemplates = [
              `🕊️📝 [เข้าสู่ขั้นตอนร่างสนธิสัญญาฉบับสมบูรณ์ ณ ${venueName}!] คณะทำงานกฎหมายของ ${chiefAName} (${shortNameTh(stA)}) และ ${chiefBName} (${shortNameTh(stB)}) เริ่มยกร่างเอกสาร "${spec.labelTh}" ณ เมือง${venueName} หลังทั้งสองฝ่ายบรรลุฉันทามติในเงื่อนไขสำคัญ (${accLabels}) รวม ${acceptedCount} มาตรา เพื่อเตรียมเสนอให้ ${headAName} และ ${headBName} ลงนาม`,
              `🕊️📜 [ยกร่างสัตยาบัน "${spec.labelTh}" ที่เมือง${venueName}] หลังผ่านการต่อรอง ${talk.round} รอบ ผู้แทนของ ${stA.name} และ ${stB.name} เข้าสู่วาระ DRAFTING ณ เมือง${venueName} โดยบรรจุข้อตกลงที่ผ่านความเห็นชอบได้แก่: ${accLabels}`,
              `🕊️⚖️ [ฝ่ายกฎหมายเร่งตรวจร่างสัญญา ณ ${venueName}] การประชุม "${spec.labelTh}" ระหว่าง ${shortNameTh(stA)} และ ${shortNameTh(stB)} ก้าวข้ามจุดชี้ขาดเข้าสู่ระยะ DRAFTING โดยสรุปเงื่อนไขที่ตกลงกันได้ ${acceptedCount} ข้อ (${accLabels}) เตรียมจัดพิธีลงนามในอีก ${talk.stageTargetDays} วัน`,
              `🕊️🖋️ [นับถอยหลังพิธีลงนามที่ ${venueName}] ${chiefAName} และ ${chiefBName} ร่วมกันรับรองร่างสุดท้ายของ "${spec.labelTh}" ณ เมือง${venueName} ซึ่งประกอบด้วยมาตราหลัก (${accLabels}) ส่งต่อไปยังทำเนียบรัฐบาลของ ${headAName} และ ${headBName}`,
              `🕊️🏛️ [ร่างสนธิสัญญา ${shortNameTh(stA)}–${shortNameTh(stB)} เสร็จสมบูรณ์] ทีมนักการทูตที่เมือง${venueName} ปิดห้องขัดเกลาถ้อยคำในร่าง "${spec.labelTh}" ครบทั้ง ${acceptedCount} ข้อที่เห็นชอบร่วมกัน (${accLabels}) ท่ามกลางสัญญาณบวกจากทั้งสองฝ่าย`,
              `🕊️🤝 [ผ่านฉลุยเข้าสู่ขั้น DRAFTING ณ เมือง${venueName}] โต๊ะเจรจา "${spec.labelTh}" ระหว่าง ${stA.name} และ ${stB.name} สรุปผลข้อตกลงที่ผ่านการอนุมัติ (${accLabels}) และเริ่มจัดเตรียมเอกสารสำหรับพิธีลงนามระดับประมุขแห่งรัฐ`
            ];
            addChronicle(world, 'SUMMIT', rng.pick(draftTemplates), stA.id, { secondStateId: stB.id, cityId: venueCity ? venueCity.id : null, personId: negA.chiefId || negA.headId, summitId: talk.id });
          } else {
            finishSummitTalkV230(world, talk, 'COLLAPSED', 'ทางตันในการตกลงเงื่อนไขหลัก (Clause Deadlock)', rng);
            continue;
          }
        } else {
          talk.round += 1;
          talk.stageDay = 0;
          talk.stageTargetDays = rng.int(SUMMIT_STAGE_DURATIONS_V230.BARGAINING.min, SUMMIT_STAGE_DURATIONS_V230.BARGAINING.max);
        }
      } else if (talk.stage === 'DRAFTING') {
        talk.stage = 'SIGNING';
        talk.stageDay = 0;
        talk.stageTargetDays = SUMMIT_STAGE_DURATIONS_V230.SIGNING.max;
        appendTalkLogV230(talk, world.tick, `เตรียมจัดพิธีลงนามอย่างเป็นทางการ (SIGNING) ณ เมือง${venueName}`);
      } else if (talk.stage === 'SIGNING') {
        const wA = willingnessV230(world, stA, stB, negA);
        const wB = willingnessV230(world, stB, stA, negB);
        const highMandate = (wA >= 68 && wB >= 68) || (((negA.head?.personality?.aggression ?? 50) <= 20) && ((negB.head?.personality?.aggression ?? 50) <= 20));
        const hardOppFlag = (((hardA?.personality?.aggression || 50) > 80) || ((hardB?.personality?.aggression || 50) > 80)) ? 1 : 0;
        const signProb = highMandate ? 1.0 : clamp(0.92 - 0.08 * (talk.spoilers || 0) - 0.10 * hardOppFlag, 0.25, 0.98);
        if (rng.chance(signProb)) {
          finishSummitTalkV230(world, talk, 'SIGNED', null, rng);
        } else {
          finishSummitTalkV230(world, talk, 'COLLAPSED', 'เหตุล้มพิธีลงนามนาทีสุดท้ายจากแรงต้านของฝ่ายความมั่นคง (Ceremony Collapse)', rng);
        }
      }
    }
  }

  function runSummitCycleV230(world, rng) {
    ensureWorldSystemsV230(world);
    // PR-301: Pure Observer autonomous cycle

    // a) Active wars -> PEACE_TREATY or CEASEFIRE (PR-302: shuffled to avoid insertion-order cap starvation)
    const activeWars = (world.wars || []).filter((w) => w.status === 'War');
    for (let i = activeWars.length - 1; i > 0; i--) {
      const j = rng.int(0, i);
      const tmp = activeWars[i]; activeWars[i] = activeWars[j]; activeWars[j] = tmp;
    }
    for (let i = 0; i < activeWars.length; i++) {
      if (world.summitV230.talks.length >= 8) break;
      const w = activeWars[i];
      const stA = world.states[w.attackerId];
      const stB = world.states[w.defenderId];
      if (!stA || !stB || stA.isExiled || stB.isExiled) continue;
      const wA = willingnessV230(world, stA, stB);
      const wB = willingnessV230(world, stB, stA);
      const eligible = (wA >= 52 && wB >= 52) ||
        (wA >= 70 && (stB.warExhaustion || 0) >= 40) ||
        (wB >= 70 && (stA.warExhaustion || 0) >= 40) ||
        ((world.tick - (w.startTick || 0)) >= 90 && wA >= 44 && wB >= 44);
      if (eligible && rng.chance(0.35)) {
        const bothExhausted = (stA.warExhaustion || 0) >= 40 && (stB.warExhaustion || 0) >= 40;
        const tType = bothExhausted ? (rng.chance(0.7) ? 'PEACE_TREATY' : 'CEASEFIRE') : 'CEASEFIRE';
        startSummitV230(world, stA.id, stB.id, tType, { forced: false });
      }
    }

    // b) Active T2 measures -> TRADE_ACCORD (level <= 2) or SANCTION_RELIEF (level >= 3)
    const activeMeasures = (world.tradeWarV230?.measures || []).filter((m) => m.status === 'ACTIVE' && m.level >= 2 && (world.tick - (m.startTick || 0)) >= 65);
    for (let i = activeMeasures.length - 1; i > 0; i--) {
      const j = rng.int(0, i);
      const tmp = activeMeasures[i]; activeMeasures[i] = activeMeasures[j]; activeMeasures[j] = tmp;
    }
    for (let i = 0; i < activeMeasures.length; i++) {
      if (world.summitV230.talks.length >= 8) break;
      const m = activeMeasures[i];
      const imp = world.states[m.imposerId];
      const tgt = world.states[m.targetId];
      if (!imp || !tgt || imp.isExiled || tgt.isExiled) continue;
      if (sanctionPainV230(world, tgt) >= 35 && rng.chance(0.25)) {
        const tType = m.level <= 2 ? 'TRADE_ACCORD' : 'SANCTION_RELIEF';
        startSummitV230(world, imp.id, tgt.id, tType, { forced: false });
      }
    }

    // c) Peace/Alliance pairs with relation score >= 70 -> SECURITY_PACT
    if (world.summitV230.talks.length < 8) {
      const liveStates = Object.keys(world.states).sort().map((id) => world.states[id]).filter((s) => s && !s.isExiled);
      for (let k = 0; k < 4; k++) {
        const s1 = rng.pick(liveStates);
        const s2 = rng.pick(liveStates);
        if (!s1 || !s2 || s1.id === s2.id) continue;
        const rel = s1.relations?.[s2.id];
        if (rel && (rel.status === 'Peace' || rel.status === 'Alliance') && (rel.score || 50) >= 70) {
          if (rng.chance(0.08)) {
            startSummitV230(world, s1.id, s2.id, 'SECURITY_PACT', { forced: false });
            break;
          }
        }
      }
    }
  }

  function runTreatyMonthlyCycleV230(world, rng) {
    ensureWorldSystemsV230(world);
    const treaties = world.summitV230.treaties || [];
    for (let i = 0; i < treaties.length; i++) {
      const tr = treaties[i];
      if (!tr || (tr.status !== 'ACTIVE' && tr.status !== 'EXTENDED')) continue;
      const stA = world.states[tr.partyA];
      const stB = world.states[tr.partyB];
      if (!stA || !stB) continue;

      const negA = pickNegotiatorsV230(world, stA.id);
      const negB = pickNegotiatorsV230(world, stB.id);
      const headAName = negA.head ? negA.head.name : shortNameTh(stA);
      const headBName = negB.head ? negB.head.name : shortNameTh(stB);

      // (a) Check if parties are now at war or Hostile with score < 20 -> BROKEN
      const activeWar = (world.wars || []).find((w) =>
        w.status === 'War' && ((w.attackerId === stA.id && w.defenderId === stB.id) || (w.attackerId === stB.id && w.defenderId === stA.id))
      );
      const relAB = stA.relations?.[stB.id];
      const isHostileBreak = relAB && relAB.status === 'Hostile' && (relAB.score ?? 50) < 20;

      if (activeWar || isHostileBreak || tr._pendingBreachBy) {
        tr.status = 'BROKEN';
        const breakerId = tr._pendingBreachBy || (activeWar ? activeWar.attackerId : ((negA.head?.personality?.aggression || 50) >= (negB.head?.personality?.aggression || 50) ? stA.id : stB.id));
        const victimId = breakerId === stA.id ? stB.id : stA.id;
        tr.breachBy = breakerId;
        delete tr._pendingBreachBy;

        const breakerSt = world.states[breakerId] || stA;
        const victimSt = world.states[victimId] || stB;
        const breakerHead = breakerId === stA.id ? headAName : headBName;
        const victimHead = breakerId === stA.id ? headBName : headAName;

        breakerSt.trustV230 = clamp((breakerSt.trustV230 ?? 70) - 25, 0, 100);
        // Wave 2: Treaty breach leaves permanent betrayal memory & personal grudge on victim leaders!
        if (typeof addMindMemoryV310 === 'function') {
          const victimNids = [victimSt.positions?.HEAD_OF_STATE, victimSt.positions?.FOREIGN_MINISTER].filter(Boolean);
          for (let vi = 0; vi < victimNids.length; vi++) {
            const vNpc = world.npcs[victimNids[vi]];
            if (vNpc && vNpc.alive) {
              addMindMemoryV310(world, vNpc, {
                type: 'betrayal',
                importance: 88,
                permanent: true,
                actorIds: [breakerId],
                valueTags: ['order', 'glory', 'justice'],
                text: `${breakerHead} แห่ง ${shortNameTh(breakerSt)} หักหลังฉีกสนธิสัญญา ${SUMMIT_TYPES_V230[tr.type]?.labelTh || tr.type}`
              });
            }
          }
        }
        // Link 4: A state that breaks a treaty takes -6 cohesion in every alliance it belongs to
        (world.alliances || []).forEach((al) => {
          if (al && Array.isArray(al.members) && al.members.includes(breakerSt.id)) {
            al.cohesion = clamp((al.cohesion ?? 78) - 6, 10, 100);
          }
        });
        // Allies of victim get relation -5 toward breaker
        Object.values(world.states).forEach((ally) => {
          if (!ally || ally.id === breakerId || ally.id === victimId) return;
          if (ally.relations?.[victimId]?.status === 'Alliance' || (ally.relations?.[victimId]?.score || 50) >= 70) {
            if (ally.relations?.[breakerId]) ally.relations[breakerId].score = clamp(rnd1(ally.relations[breakerId].score - 5), 0, 100);
            if (breakerSt.relations?.[ally.id]) breakerSt.relations[ally.id].score = clamp(rnd1(breakerSt.relations[ally.id].score - 5), 0, 100);
          }
        });

        const breachTemplates = [
          `📜💔 [หักหลังสนธิสัญญา! ${shortNameTh(breakerSt)} ฉีกข้อตกลงถล่ม ${shortNameTh(victimSt)}] โลกตะลึงเมื่อ ${breakerHead} ผู้นำแห่ง ${breakerSt.name} สั่งละเมิด "${SUMMIT_TYPES_V230[tr.type]?.labelTh || tr.type}" ที่เคยลงนามไว้กับ ${victimHead} แห่ง ${victimSt.name} ส่งผลให้สถานะสนธิสัญญากลายเป็น BROKEN ทันที ค่าความน่าเชื่อถือทางการทูตของ ${shortNameTh(breakerSt)} ดิ่งเหวลง -25 เหลือเพียง ${Math.round(breakerSt.trustV230)}/100 ท่ามกลางการประณามจากชาติพันธมิตรของฝ่ายผู้เสียหาย!`,
          `📜🔥 [ทรยศสัตยาบันแห่งรัฐ! ${breakerHead} ฉีกสัญญาซัมมิต] รัฐบาลของ ${victimHead} แห่ง ${victimSt.name} ออกแถลงการณ์ฉุกเฉินประณาม ${breakerHead} แห่ง ${breakerSt.name} ที่ละเมิด "${SUMMIT_TYPES_V230[tr.type]?.labelTh || tr.type}" อย่างอุกอาจ ส่งผลให้เครดิตทางการทูตของ ${shortNameTh(breakerSt)} ร่วงลง 25 คะแนน (เหลือ ${Math.round(breakerSt.trustV230)}/100) และชาติพันธมิตรลดระดับความสัมพันธ์ลงทันที`,
          `📜⚔️ [อวสานสนธิสัญญา ${shortNameTh(stA)}–${shortNameTh(stB)} จากการหักหลัง!] การกระทำของ ${breakerHead} (${shortNameTh(breakerSt)}) ต่อ ${victimHead} (${shortNameTh(victimSt)}) ได้ทำลาย "${SUMMIT_TYPES_V230[tr.type]?.labelTh || tr.type}" ลงอย่างสิ้นเชิง สถานะสนธิสัญญาถูกบันทึกว่า BROKEN พร้อมบทลงโทษทางความน่าเชื่อถือ -25 คะแนน`,
          `📜🚨 [ฉีกกระดาษสันติภาพ! ${shortNameTh(breakerSt)} หักหลัง ${shortNameTh(victimSt)}] นักการทูตทั่วโลกต่างช็อกเมื่อ ${breakerHead} แห่ง ${breakerSt.name} ละเมิดพันธกรณีใน "${SUMMIT_TYPES_V230[tr.type]?.labelTh || tr.type}" ที่มีต่อ ${victimHead} แห่ง ${victimSt.name} ทำให้ดัชนี Trust Score ของ ${shortNameTh(breakerSt)} ลดฮวบลงสู่ ${Math.round(breakerSt.trustV230)}/100`,
          `📜💥 [วิกฤตสัตยาบันระหว่างประเทศ: ${shortNameTh(breakerSt)} ละเมิดสนธิสัญญา] สนธิสัญญา "${SUMMIT_TYPES_V230[tr.type]?.labelTh || tr.type}" ระหว่าง ${stA.name} และ ${stB.name} พังทลายลงหลัง ${breakerHead} เปิดฉากคุกคาม ${victimHead} ชาติพันธมิตรของ ${shortNameTh(victimSt)} ต่างพร้อมใจกันลดความสัมพันธ์กับ ${shortNameTh(breakerSt)} ลง -5 จุด`,
          `📜⚠️ [บันทึกความอัปยศทางการทูต: การหักหลังของ ${breakerHead}] พงศาวดารโลกจารึกการละเมิด "${SUMMIT_TYPES_V230[tr.type]?.labelTh || tr.type}" โดย ${breakerHead} แห่ง ${breakerSt.name} ต่อ ${victimHead} แห่ง ${victimSt.name} ส่งผลให้สนธิสัญญาสิ้นสภาพ (BROKEN) และความน่าเชื่อถือของ ${shortNameTh(breakerSt)} ตกต่ำลงถึง -25 คะแนน`
        ];
        addChronicle(world, 'TREATY', rng.pick(breachTemplates), breakerSt.id, { secondStateId: victimSt.id, treatyId: tr.id, personId: (breakerId === stA.id ? negA.headId : negB.headId) });
        continue;
      }

      // Link 8: For the first 60 ticks after signing, clamp relations[a][b].score >= postTreatyRelScore - 5
      if (world.tick - (tr.signedTick || 0) <= 60 && tr.postTreatyRelScore !== undefined) {
        const minRelScore = clamp(tr.postTreatyRelScore - 5, 0, 100);
        if (stA.relations?.[stB.id] && stA.relations[stB.id].score < minRelScore) {
          stA.relations[stB.id].score = minRelScore;
        }
        if (stB.relations?.[stA.id] && stB.relations[stA.id].score < minRelScore) {
          stB.relations[stA.id].score = minRelScore;
        }
      }

      // (b) 8% chance per month of a minor border incident
      if (rng.chance(0.08)) {
        const aggrA = negA.head?.personality?.aggression ?? 50;
        const aggrB = negB.head?.personality?.aggression ?? 50;
        const culprit = aggrA >= aggrB ? stA : stB;
        const other = culprit.id === stA.id ? stB : stA;
        culprit.trustV230 = clamp((culprit.trustV230 ?? 70) - 1, 0, 100);
        if (stA.relations?.[stB.id]) stA.relations[stB.id].score = clamp(rnd1(stA.relations[stB.id].score - 3), 0, 100);
        if (stB.relations?.[stA.id]) stB.relations[stA.id].score = clamp(rnd1(stB.relations[stA.id].score - 3), 0, 100);

        const incidentTemplates = [
          `📜⚠️ [เหตุกระทบกระทั่งชายแดนใต้เงาสนธิสัญญา ${shortNameTh(stA)}–${shortNameTh(stB)}] แม้จะมี "${SUMMIT_TYPES_V230[tr.type]?.labelTh || tr.type}" บังคับใช้อยู่ แต่หน่วยลาดตระเวนของ ${culprit.name} และ ${other.name} เกิดการเผชิญหน้ากันที่แนวพรมแดน ส่งผลให้ความน่าเชื่อถือของ ${shortNameTh(culprit)} ลดลง -1 (เหลือ ${Math.round(culprit.trustV230)}/100) และความสัมพันธ์ลดลง -3 จุด`,
          `📜🚨 [ละเมิดแนวกันชนย่อยระหว่าง ${shortNameTh(stA)} และ ${shortNameTh(stB)}] คณะกรรมาธิการตรวจสอบสนธิสัญญารายงานเหตุโดรนและทหารลาดตระเวนของ ${shortNameTh(culprit)} ล้ำแนวเขตของ ${shortNameTh(other)} ขัดต่อเจตนารมณ์ของ ${headAName} และ ${headBName} ทำให้ดัชนีความสัมพันธ์ลดลงสู่ ${stA.relations?.[stB.id]?.score ?? 50}/100`,
          `📜🔭 [ความตึงเครียดเฉพาะจุดตามแนวสนธิสัญญา ${tr.id}] รัฐบาลของ ${other.name} ยื่นหนังสือประท้วง ${culprit.name} กรณีซ้อมรบเฉียดแนวเขตปลอดทหารตาม "${SUMMIT_TYPES_V230[tr.type]?.labelTh || tr.type}" ส่งผลให้เครดิตทางการทูตของ ${shortNameTh(culprit)} หดตัวลง 1 คะแนน`,
          `📜🛡️ [ทดสอบความอดทนบนเส้นแบ่งเขต ${shortNameTh(stA)}–${shortNameTh(stB)}] เกิดเหตุยิงพลุเตือนและสกัดกั้นทางเรดาร์ระหว่างหน่วยหน้าของ ${shortNameTh(culprit)} และ ${shortNameTh(other)} ภายใต้กรอบ "${SUMMIT_TYPES_V230[tr.type]?.labelTh || tr.type}" ทำให้ทูตของ ${headAName} และ ${headBName} ต้องเปิดสายด่วนเคลียร์ใจ`,
          `📜📡 [สัญญาณรบกวนเรดาร์ชายแดนกระทบสนธิสัญญา] ฝ่ายความมั่นคงของ ${other.name} ตรวจพบการเคลื่อนไหวผิดปกติจากฝั่ง ${culprit.name} ซึ่งเสี่ยงบั่นทอน "${SUMMIT_TYPES_V230[tr.type]?.labelTh || tr.type}" ส่งผลให้ความสัมพันธ์ทวิภาคีลดลง 3 คะแนน`,
          `📜⚡ [เหตุปะทะคารมที่ด่านพรมแดน ${shortNameTh(culprit)}–${shortNameTh(other)}] เจ้าหน้าที่ชายแดนของทั้งสองฝ่ายเกิดข้อพิพาทเรื่องการตีความแนวเขตใน "${SUMMIT_TYPES_V230[tr.type]?.labelTh || tr.type}" ทำให้ความน่าเชื่อถือของ ${shortNameTh(culprit)} ลดลงสู่ระดับ ${Math.round(culprit.trustV230)}/100`
        ];
        addChronicle(world, 'TREATY', rng.pick(incidentTemplates), culprit.id, { secondStateId: other.id, treatyId: tr.id });
      }

      // (c) Settle monthly obligations
      if (Array.isArray(tr.obligations) && tr.obligations.length > 0) {
        tr.obligations.forEach((ob) => {
          if (!ob || ob.remainingMonths <= 0) return;
          const payer = world.states[ob.payerId];
          const receiver = world.states[ob.receiverId];
          if (payer && receiver) {
            let transferB = 0;
            if (ob.type === 'REPARATIONS') {
              transferB = Math.min(Math.max(0.5, payer.treasuryB * 0.25), ob.monthlyAmountB || 1.5);
            } else if (ob.type === 'RESOURCE_CONCESSION') {
              transferB = rnd1(Math.max(0.4, (payer.gdpB || 100) * ((ob.pct || 5) / 100) * 0.04));
            }
            payer.treasuryB = rnd1(Math.max(5, payer.treasuryB - transferB));
            receiver.treasuryB = rnd1(receiver.treasuryB + transferB);
          }
          ob.remainingMonths -= 1;
        });
        tr.obligations = tr.obligations.filter((ob) => ob.remainingMonths > 0);
      }

      // (d) Check expiry
      if (world.tick >= (tr.expiresTick || 999999)) {
        if (tr.type === 'CEASEFIRE') {
          tr.status = 'EXPIRED';
          if (rng.chance(0.55)) {
            startSummitV230(world, stA.id, stB.id, 'PEACE_TREATY', { forced: false });
            addChronicle(world, 'TREATY', `📜🕊️ [ข้อตกลงหยุดยิงครบกำหนด — ยกระดับสู่โต๊ะเจรจาสันติภาพถาวร!] เมื่อข้อตกลงหยุดยิง (${tr.id}) ระหว่าง ${stA.name} และ ${stB.name} ครบกำหนด 180 วัน ผู้นำ ${headAName} และ ${headBName} เห็นพ้องให้เปิดโต๊ะเจรจาสนธิสัญญาสันติภาพถาวร (PEACE_TREATY) ต่อเนื่องทันที`, stA.id, { secondStateId: stB.id, treatyId: tr.id });
          } else {
            setDiplomaticStatus(world, stA.id, stB.id, 'Hostile');
            addChronicle(world, 'TREATY', `📜⏳ [ข้อตกลงหยุดยิงหมดอายุ — ความตึงเครียดปะทุกลับสู่สถานะปรปักษ์!] ข้อตกลงหยุดยิง (${tr.id}) ระหว่าง ${stA.name} (${headAName}) และ ${stB.name} (${headBName}) สิ้นสุดอายุลงโดยไม่สามารถต่อยอดเป็นสันติภาพถาวร ทำให้ทั้งสองรัฐกลับสู่สถานะ Hostile ทันที`, stA.id, { secondStateId: stB.id, treatyId: tr.id });
          }
        } else {
          if (rng.chance(0.50)) {
            tr.status = 'EXTENDED';
            tr.expiresTick = world.tick + 1460;
            addChronicle(world, 'TREATY', `📜🔄 [ต่ออายุสนธิสัญญา ${tr.id} ออกไปอีก 4 ปี!] รัฐบาลของ ${headAName} แห่ง ${stA.name} และ ${headBName} แห่ง ${stB.name} ลงนามต่ออายุ "${SUMMIT_TYPES_V230[tr.type]?.labelTh || tr.type}" ออกไปอีก 1,460 วัน เพื่อรักษาเสถียรภาพและผลประโยชน์ร่วมกัน`, stA.id, { secondStateId: stB.id, treatyId: tr.id });
          } else {
            tr.status = 'EXPIRED';
            addChronicle(world, 'TREATY', `📜⌛ [สนธิสัญญา ${tr.id} สิ้นสุดอายุขัยตามกำหนด] "${SUMMIT_TYPES_V230[tr.type]?.labelTh || tr.type}" ระหว่าง ${stA.name} (${headAName}) และ ${stB.name} (${headBName}) ครบกำหนดอายุสัญญาและสิ้นสุดผลผูกพันลงอย่างเป็นทางการ`, stA.id, { secondStateId: stB.id, treatyId: tr.id });
          }
        }
      }
    }
  }

  function runStateVisitCycleV230(world, rng) {
    ensureWorldSystemsV230(world);
    const live = Object.values(world.states).filter((s) => !s.isExiled);
    if (live.length < 2) return;

    const agendas = [
      'ข้อตกลงความมั่นคงด้านพลังงานและท่อส่งก๊าซ',
      'การจัดซื้อยุทโธปกรณ์และการถ่ายทอดเทคโนโลยีป้องกันประเทศ',
      'โครงการแลกเปลี่ยนนักศึกษาและนักวิจัยปัญญาประดิษฐ์',
      'สิทธิการเข้าถึงท่าเรือน้ำลึกและเส้นทางโลจิสติกส์',
      'การซ้อมรบร่วมผสมสามเหล่าทัพประจำปี',
      'ความร่วมมือด้านวัคซีนและความมั่นคงทางชีวภาพ',
      'สัญญาซื้อขายแร่หายากและห่วงโซ่แบตเตอรี่ระยะยาว',
      'การยกเว้นวีซ่าท่องเที่ยวและระเบียงเศรษฐกิจการค้าเสรี'
    ];
    const anecdotes = [
      'การมอบของขวัญประจำชาติชิ้นพิเศษในงานเลี้ยงรับรองอย่างสมเกียรติ',
      'สุนทรพจน์ภาษาถิ่นของผู้นำผู้มาเยือนที่เรียกเสียงปรบมือดังกึกก้องรัฐสภา',
      'กลุ่มผู้ชุมนุมประท้วงเล็กๆ นอกรั้วทำเนียบรัฐบาลที่ถูกเจ้าหน้าที่ควบคุมตัวอย่างสงบ',
      'พายุฝนฟ้าคะนองกะทันหันทำให้ต้องย้ายพิธีตรวจแถวกองเกียรติยศเข้าสู่อาคารรับรอง',
      'ขบวนรถผู้นำล่าช้ากว่ากำหนด 25 นาทีจากการปิดถนนรักษาความปลอดภัยขั้นสูงสุด',
      'การเดินสนทนาแบบตัวต่อตัวในสวนสวยของทำเนียบรัฐบาลโดยไม่มีล่ามติดตาม'
    ];

    let visitsDone = 0;
    for (let attempt = 0; attempt < 14 && visitsDone < 2; attempt++) {
      const stA = rng.pick(live);
      const stB = rng.pick(live);
      if (!stA || !stB || stA.id === stB.id) continue;
      const rel = stA.relations?.[stB.id];
      if (!rel || (rel.status !== 'Peace' && rel.status !== 'Alliance') || (rel.score || 50) < 55) continue;

      visitsDone++;
      const negA = pickNegotiatorsV230(world, stA.id);
      const negB = pickNegotiatorsV230(world, stB.id);
      const visitorName = negA.head ? negA.head.name : (negA.chief ? negA.chief.name : `ผู้นำ ${shortNameTh(stA)}`);
      const hostName = negB.head ? negB.head.name : (negB.chief ? negB.chief.name : `ผู้นำ ${shortNameTh(stB)}`);
      const capB = stateCities(world, stB.id).find((c) => c.isCapital) || stateCities(world, stB.id)[0] || Object.values(world.cities)[0];
      const cityName = capB ? cityNameTh(capB) : 'เมืองหลวง';
      const agenda = rng.pick(agendas);
      const anecdote = rng.pick(anecdotes);

      // 10% chance of minor diplomatic gaffe (relation -2) with >= 4 templates
      if (rng.chance(0.10)) {
        rel.score = clamp(rnd1(rel.score - 2), 0, 100);
        if (stB.relations?.[stA.id]) stB.relations[stA.id].score = rel.score;
        const gaffeTemplates = [
          `🛬😬 [ดราม่าการทูตระหว่างการเยือน ${cityName}!] ระหว่างการเยือน ${stB.name} อย่างเป็นทางการของ ${visitorName} แห่ง ${stA.name} เพื่อหารือกับ ${hostName} เรื่อง${agenda} เกิดเหตุผิดพลาดทางพิธีการทูตและการหลุดคำพูดวิจารณ์นโยบายภายในของเจ้าภาพไมโครโฟนที่ยังไม่ได้ปิด ส่งผลให้บรรยากาศตึงเครียดและดัชนีความสัมพันธ์ลดลง -2 จุด (เหลือ ${rel.score}/100)`,
          `🛬⚠️ [ผิดคิวทางการทูตที่ ${cityName} กระทบความสัมพันธ์ ${shortNameTh(stA)}–${shortNameTh(stB)}] การเดินทางเยือนเมือง${cityName} ของ ${visitorName} (${shortNameTh(stA)}) เพื่อพบกับ ${hostName} (${shortNameTh(stB)}) ในวาระ${agenda} ต้องสะดุดลงเมื่อคณะทำงานเกิดความขัดแย้งเรื่องลำดับเกียรติและการแถลงข่าวร่วม จนความสัมพันธ์ทวิภาคีลดลง 2 คะแนนสู่ระดับ ${rel.score}/100`,
          `🛬📉 [ควันหลงการเยือน ${cityName}: ถ้อยแถลงผิดพลาดสร้างรอยร้าว] แม้ ${visitorName} แห่ง ${stA.name} และ ${hostName} แห่ง ${stB.name} จะเริ่มต้นการหารือเรื่อง${agenda} ณ เมือง${cityName} ด้วยดี แต่ความเข้าใจผิดในการแปลถ้อยแถลงต่อสื่อมวลชนและ${anecdote} ทำให้กระแสสังคมไม่พอใจและความสัมพันธ์ลดลง -2 จุด`,
          `🛬🚨 [อุบัติเหตุทางการทูตกลางงานเลี้ยงรับรอง ณ ${cityName}] การเยือนสันถวไมตรีของ ${visitorName} (${shortNameTh(stA)}) ณ ทำเนียบรัฐบาลของ ${hostName} (${shortNameTh(stB)}) ในเมือง${cityName} เกี่ยวกับ${agenda} เกิดความขุ่นเคืองเรื่องพิธีการทูต ส่งผลให้ความสัมพันธ์ของทั้งสองประเทศลดลงเหลือ ${rel.score}/100`
        ];
        addChronicle(world, 'STATE_VISIT', rng.pick(gaffeTemplates), stA.id, { secondStateId: stB.id, cityId: capB ? capB.id : null, personId: negA.headId });
      } else {
        const gain = rng.int(1, 3);
        rel.score = clamp(rnd1(rel.score + gain), 0, 100);
        if (stB.relations?.[stA.id]) stB.relations[stA.id].score = rel.score;
        stA.trustV230 = clamp((stA.trustV230 ?? 70) + 1, 0, 100);
        stB.trustV230 = clamp((stB.trustV230 ?? 70) + 1, 0, 100);

        // >= 8 distinct normal state visit templates
        const visitTemplates = [
          `🛬🤝 [การเยือนระดับประมุขแห่งรัฐ ณ ${cityName}] ${visitorName} ผู้นำแห่ง ${stA.name} เดินทางเยือนมหานคร${cityName} ตามคำเชิญของ ${hostName} ผู้นำแห่ง ${stB.name} เพื่อผลักดัน "${agenda}" โดยมีสีสันสำคัญคือ${anecdote} ส่งผลให้ความสัมพันธ์ทวิภาคีปรับเพิ่มขึ้น +${gain} จุด สู่ระดับ ${rel.score}/100 และความน่าเชื่อถือทางการทูตเพิ่มขึ้นเป็น ${Math.round(stA.trustV230)}/100`,
          `🛬🏛️ [ปูพรมแดงต้อนรับ ${visitorName} สู่เมือง${cityName}] ทำเนียบรัฐบาลแห่ง ${stB.name} ณ เมือง${cityName} จัดพิธีต้อนรับ ${visitorName} แห่ง ${stA.name} อย่างยิ่งใหญ่ โดยผู้นำทั้งสอง (${visitorName} และ ${hostName}) เห็นชอบในกรอบ "${agenda}" ท่ามกลางบรรยากาศ${anecdote} ดันความสัมพันธ์สู่ ${rel.score}/100 (+${gain})`,
          `🛬✨ [กระชับมิตรไมตรี ${shortNameTh(stA)}–${shortNameTh(stB)} ณ มหานคร${cityName}] การพบปะสุดยอดทวิภาคีระหว่าง ${visitorName} (${shortNameTh(stA)}) และ ${hostName} (${shortNameTh(stB)}) ที่เมือง${cityName} ประสบความสำเร็จอย่างงดงามในการเจรจา "${agenda}" พร้อมเหตุการณ์น่าจดจำจาก${anecdote} เพิ่มระดับความไว้เนื้อเชื่อใจเป็น ${rel.score}/100`,
          `🛬🌐 [ทูตสันถวไมตรีและการค้า ณ ${cityName}] เครื่องบินประจำตำแหน่งของ ${visitorName} แห่ง ${stA.name} ลงจอดที่เมือง${cityName} เพื่อร่วมประชุมทวิภาคีกับ ${hostName} แห่ง ${stB.name} ว่าด้วย "${agenda}" โดยมีไฮไลต์คือ${anecdote} ช่วยยกระดับความสัมพันธ์ขึ้น +${gain} คะแนน`,
          `🛬🥂 [งานเลี้ยงรับรองแห่งรัฐและดีลยุทธศาสตร์ที่ ${cityName}] ${hostName} ผู้นำ ${shortNameTh(stB)} เปิดทำเนียบในเมือง${cityName} ต้อนรับการเยือนของ ${visitorName} ผู้นำ ${shortNameTh(stA)} ทั้งสองฝ่ายลงนามบันทึกความเข้าใจด้าน "${agenda}" ท่ามกลางเกร็ดข่าว${anecdote} ส่งผลให้ดัชนีมิตรภาพพุ่งขึ้นเป็น ${rel.score}/100`,
          `🛬📜 [บันทึกการเยือนประวัติศาสตร์ ณ ${cityName}] สื่อมวลชนในเมือง${cityName} รายงานข่าวการเยือนของ ${visitorName} แห่ง ${stA.name} ที่เข้าหารือกับ ${hostName} แห่ง ${stB.name} ในประเด็น "${agenda}" พร้อมภาพประทับใจจาก${anecdote} เสริมสร้างความเชื่อมั่นทางการทูตของทั้งสองประเทศ (+${gain} ความสัมพันธ์)`,
          `🛬🎖️ [ตรวจแถวกองเกียรติยศและเปิดดีลใหญ่ที่ ${cityName}] ${visitorName} (${shortNameTh(stA)}) และ ${hostName} (${shortNameTh(stB)}) ร่วมพิธีตรวจแถวกองเกียรติยศ ณ เมือง${cityName} ก่อนบรรลุข้อตกลง "${agenda}" แม้จะมีเหตุการณ์${anecdote} แต่การเยือนช่วยหนุนความสัมพันธ์สู่ ${rel.score}/100`,
          `🛬🌟 [มิติใหม่ความร่วมมือ ${shortNameTh(stA)}–${shortNameTh(stB)} ที่เมือง${cityName}] การเยือนอย่างเป็นทางการของ ${visitorName} ณ เมือง${cityName} ได้รับการต้อนรับอย่างอบอุ่นจาก ${hostName} ทั้งสองผู้นำประกาศความก้าวหน้าใน "${agenda}" และสร้างความประทับใจด้วย${anecdote} ดันความน่าเชื่อถือทางการทูตสู่ ${Math.round(stA.trustV230)} และ ${Math.round(stB.trustV230)}`
        ];
        addChronicle(world, 'STATE_VISIT', rng.pick(visitTemplates), stA.id, { secondStateId: stB.id, cityId: capB ? capB.id : null, personId: negA.headId });
      }
    }
  }

  // -------------------------------------------------------------------------
  // T2 — TRADE WAR & SANCTION LADDER
  // -------------------------------------------------------------------------
  const TRADE_LADDER_V230 = [
    null,
    { level: 1, id: 'TARIFF_SELECTIVE', labelTh: 'กำแพงภาษีเฉพาะกลุ่มอุตสาหกรรม (8%)', tariffPct: 8 },
    { level: 2, id: 'TARIFF_BROAD', labelTh: 'กำแพงภาษีตอบโต้วงกว้าง (25%)', tariffPct: 25 },
    { level: 3, id: 'TECH_EXPORT_CONTROL', labelTh: 'ควบคุมการส่งออกเทคโนโลยีขั้นสูงและชิป', tariffPct: 45 },
    { level: 4, id: 'FINANCIAL_SANCTIONS', labelTh: 'คว่ำบาตรทางการเงิน อายัดทรัพย์สิน และตัดระบบชำระเงิน', tariffPct: 75 },
    { level: 5, id: 'FULL_EMBARGO', labelTh: 'ปิดล้อมทางการค้าและคว่ำบาตรเบ็ดเสร็จทุกสาขา (Full Embargo)', tariffPct: 100 }
  ];

  const TRADE_SECTORS_V230 = [
    'เซมิคอนดักเตอร์',
    'พลังงาน',
    'เกษตร',
    'ยานยนต์',
    'เหล็กกล้า',
    'เภสัชภัณฑ์',
    'อาวุธและยุทโธปกรณ์',
    'แร่หายาก'
  ];

  const LEVEL_DAMAGE_V230 = [0, 0.04, 0.10, 0.14, 0.22, 0.40];
  const CREDIT_RATINGS_ORDER_V230 = ['AAA', 'AA', 'A', 'BBB', 'BB', 'B', 'CCC', 'SD'];

  const _origRecomputeCreditRatingV230 = recomputeCreditRatingV210;
  recomputeCreditRatingV210 = function (st) {
    const baseRating = _origRecomputeCreditRatingV230(st);
    if (!st || !st.sovereignDebt) return baseRating;
    // If state has active trade-war bond yield penalty or pre-sanction rating ceiling, never allow rating to improve while measure is active
    if ((st._tradeWarBondYieldAddedV230 || 0) > 0 || st._preSanctionRatingV230) {
      const normRating = (r) => {
        const s = String(r || 'BBB').replace(/[+-]/g, '');
        return CREDIT_RATINGS_ORDER_V230.includes(s) ? s : 'BBB';
      };
      const ceilRating = normRating(st._preSanctionRatingV230 || baseRating);
      const ceilIdx = CREDIT_RATINGS_ORDER_V230.indexOf(ceilRating);
      let curIdx = CREDIT_RATINGS_ORDER_V230.indexOf(normRating(baseRating));
      if ((st._tradeWarBondYieldAddedV230 || 0) >= 0.35 && curIdx < CREDIT_RATINGS_ORDER_V230.length - 1) {
        curIdx = Math.min(CREDIT_RATINGS_ORDER_V230.length - 1, curIdx + Math.floor((st._tradeWarBondYieldAddedV230 || 0) / 0.35));
      }
      if (ceilIdx >= 0 && curIdx < ceilIdx) {
        curIdx = ceilIdx;
      }
      st.sovereignDebt.creditRating = CREDIT_RATINGS_ORDER_V230[Math.max(0, curIdx)] || baseRating;
      st._preSanctionRatingV230 = st.sovereignDebt.creditRating; // Monotonic non-improvement while sanctioned
      return st.sovereignDebt.creditRating;
    }
    return baseRating;
  };

  function ensureTradeWarV230(world) {
    if (!world || !world.states) return;
    if (!world.tradeWarV230) {
      // Cap: 120 active measures, 200 history entries
      world.tradeWarV230 = {
        nextId: 1,
        measures: [],
        history: []
      };
    }
    Object.values(world.states).forEach((st) => {
      if (!Array.isArray(st.sanctionedBy)) st.sanctionedBy = [];
      if (st.nuclear && !Array.isArray(st.nuclear.sanctionedBy)) st.nuclear.sanctionedBy = [];
      if (st._tradeWarInfAddedV230 === undefined) st._tradeWarInfAddedV230 = 0;
    });
  }

  // Exposure of state A (self) to state B (other) = how much A depends on trade with B (0..1, deterministic)
  function getTradeExposureV230(world, aOrId, bOrId) {
    const A = resolveStateObjV230(world, aOrId);
    const B = resolveStateObjV230(world, bOrId);
    if (!A || !B || A.id === B.id) return 0;
    const isPartner = (Array.isArray(A.tradePartners) && A.tradePartners.includes(B.id)) ||
                      (Array.isArray(B.tradePartners) && B.tradePartners.includes(A.id));
    const base = isPartner ? 0.55 : (A.region === B.region ? 0.25 : 0.12);
    const gdpSelf = Math.max(5, A.gdpB || 100);
    const gdpOther = Math.max(5, B.gdpB || 100);
    const mult = clamp(gdpOther / gdpSelf, 0.2, 2.0) / 2;
    return clamp(base * mult, 0, 1);
  }

  function syncSanctionedByArraysV230(world, targetSt) {
    if (!targetSt) return;
    if (!Array.isArray(targetSt.sanctionedBy)) targetSt.sanctionedBy = [];
    if (targetSt.nuclear && !Array.isArray(targetSt.nuclear.sanctionedBy)) targetSt.nuclear.sanctionedBy = [];
    const activeHeavyImposers = (world.tradeWarV230?.measures || [])
      .filter((m) => m.status === 'ACTIVE' && m.targetId === targetSt.id && m.level >= 3)
      .map((m) => m.imposerId);
    activeHeavyImposers.forEach((impId) => {
      if (!targetSt.sanctionedBy.includes(impId)) targetSt.sanctionedBy.push(impId);
      if (targetSt.nuclear && !targetSt.nuclear.sanctionedBy.includes(impId)) targetSt.nuclear.sanctionedBy.push(impId);
    });
  }

  function getImposedTemplatesByLevelV230(lvl, imp, tgt, headImpName, secTxt, reason) {
    const iName = imp.name;
    const tName = tgt.name;
    const iShort = shortNameTh(imp);
    const tShort = shortNameTh(tgt);
    if (lvl === 1) {
      return [
        `⚔️📦 [เปิดศึกกำแพงภาษีระดับ 1 (8%) — ${iShort} เล็งเป้า ${tShort}] ${headImpName} ผู้นำแห่ง ${iName} ลงนามคำสั่งตั้งกำแพงภาษีศุลกากร 8% ต่อสินค้านำเข้าหมวด (${secTxt}) จาก ${tName} ด้วยเหตุผลด้าน "${reason}" ส่งผลให้ผู้ส่งออกของทั้งสองประเทศต้องเร่งปรับราคาสินค้าทันที`,
        `⚔️🛃 [ตั้งด่านภาษีเฉพาะจุด 8% ต่อสินค้า ${tShort}] กระทรวงพาณิชย์ของ ${iName} ภายใต้การนำของ ${headImpName} ประกาศเก็บภาษีนำเข้าเพิ่ม 8% ในกลุ่มอุตสาหกรรม (${secTxt}) จาก ${tName} เพื่อปกป้องผู้ผลิตภายในประเทศและกดดันดุลการค้าทวิภาคี`,
        `⚔️📉 [สัญญาณเตือนสงครามการค้า: ${iShort} เก็บภาษี 8% หมวด ${secTxt}] รัฐบาล ${headImpName} แห่ง ${iName} เปิดฉากมาตรการทางเศรษฐกิจระดับที่ 1 ต่อ ${tName} โดยขึ้นพิกัดศุลกากร 8% ในกลุ่ม (${secTxt}) สร้างแรงกระเพื่อมต่อตลาดสินค้าโภคภัณฑ์ในภูมิภาค`,
        `⚔️🏭 [ปกป้องอุตสาหกรรมในประเทศ! ${iShort} ตั้งภาษี 8% สินค้า ${tShort}] ${headImpName} แถลงมาตรการตอบโต้ทางการค้าระดับ 1 ต่อ ${tName} โดยมุ่งเป้าเก็บภาษี 8% ในสาขา (${secTxt}) พร้อมขู่จะยกระดับหากฝ่ายตรงข้ามไม่ยอมเปิดโต๊ะเจรจา`,
        `⚔️🚢 [ท่าเรือศุลกากร ${iShort} บังคับใช้พิกัดภาษีใหม่ 8% ต่อ ${tShort}] คำสั่งของ ${headImpName} แห่ง ${iName} มีผลบังคับใช้ในการเรียกเก็บอากรขาเข้า 8% สำหรับสินค้า (${secTxt}) จาก ${tName} อันเนื่องมาจากชนวน "${reason}"`,
        `⚔️⚖️ [หมากภาษีศุลกากร 8% ของ ${headImpName} กดดัน ${tShort}] ${iName} เปิดใช้มาตรการบันไดขั้นที่ 1 (TARIFF_SELECTIVE 8%) ต่ออุตสาหกรรม (${secTxt}) ของ ${tName} ทำให้ต้นทุนการค้าระหว่างสองรัฐปรับตัวสูงขึ้นทันที`
      ];
    } else if (lvl === 2) {
      return [
        `⚔️🔥 [ยกระดับกำแพงภาษีวงกว้างระดับ 2 (25%)! ${iShort} ถล่มสินค้า ${tShort}] ${headImpName} ผู้นำแห่ง ${iName} ประกาศมาตรการ TARIFF_BROAD เก็บภาษีศุลกากรสูงถึง 25% ครอบคลุมอุตสาหกรรม (${secTxt}) ของ ${tName} จากชนวน "${reason}" ส่งผลให้มูลค่าการค้าทวิภาคีชะลอตัวลงอย่างรุนแรง`,
        `⚔️📊 [กำแพงภาษี 25% สะเทือนห่วงโซ่อุปทาน ${iShort}–${tShort}] ทำเนียบรัฐบาลของ ${headImpName} แห่ง ${iName} บังคับใช้มาตรการภาษีระดับ 2 (25%) ต่อสินค้า (${secTxt}) จาก ${tName} กดดันให้โรงงานอุตสาหกรรมใน ${tShort} เผชิญภาวะต้นทุนพุ่งสูง`,
        `⚔️🚨 [สงครามภาษีเต็มรูปแบบ! ${iShort} ฟันภาษี 25% หมวด ${secTxt}] ${headImpName} แห่ง ${iName} ยกระดับการกดดันทางเศรษฐกิจต่อ ${tName} สู่ระดับ 2 ด้วยการตั้งกำแพงภาษี 25% ในสาขา (${secTxt}) ท่ามกลางความผันผวนของค่าเงินและตลาดหุ้น`,
        `⚔️📦 [มาตรการภาษี 25% ของ ${headImpName} ถล่มภาคส่งออก ${tShort}] ${iName} ประกาศขึ้นบัญชีสินค้า (${secTxt}) จาก ${tName} ต้องเสียภาษีนำเข้า 25% เต็มพิกัด เพื่อตอบโต้กรณี "${reason}" อย่างเด็ดขาด`,
        `⚔️🏭 [ผู้ส่งออก ${tShort} อ่วม! ${iShort} บังคับใช้กำแพงภาษี 25%] ภายใต้คำสั่งของ ${headImpName} ด่านศุลกากรทั่ว ${iName} เรียกเก็บภาษี 25% (ระดับ 2) สำหรับสินค้า (${secTxt}) จาก ${tName} สร้างความเสียหายต่อรายได้การส่งออกรายเดือนทันที`,
        `⚔️⚡ [เปิดศึกการค้าวงกว้าง 25%: ${iShort} ปะทะ ${tShort}] ${headImpName} แห่ง ${iName} เดินหน้ามาตรการระดับ 2 (TARIFF_BROAD 25%) เล็งเป้ากลุ่ม (${secTxt}) ของ ${tName} เพื่อบีบให้ยอมจำนนทางยุทธศาสตร์`
      ];
    } else if (lvl === 3) {
      return [
        `⚔️🔬 [แบนส่งออกชิปและเทคโนโลยีขั้นสูงระดับ 3! ${iShort} บล็อก ${tShort}] ${headImpName} ผู้นำแห่ง ${iName} ลงนามคำสั่งความมั่นคง TECH_EXPORT_CONTROL (ระดับ 3) ห้ามส่งออกเทคโนโลยีและสินค้ายุทธศาสตร์ในหมวด (${secTxt}) ไปยัง ${tName} อย่างเด็ดขาด พร้อมขึ้นบัญชีดำบริษัทเทคโนโลยีของ ${tShort}!`,
        `⚔️💻 [สงครามชิปและเทคโนโลยีเดือด! ${iShort} ตัดสายพาน ${tShort}] รัฐบาลของ ${headImpName} แห่ง ${iName} ประกาศมาตรการระดับ 3 ควบคุมการส่งออกขั้นสูงสุดในสาขา (${secTxt}) ต่อ ${tName} เพื่อสกัดกั้นการพัฒนาขีดความสามารถทางอุตสาหกรรมและกองทัพ`,
        `⚔️🚫 [ขึ้นบัญชีดำเทคโนโลยี! ${headImpName} สั่งตัดซัพพลาย ${secTxt} ของ ${tShort}] ${iName} บังคับใช้มาตรการคว่ำบาตรเทคโนโลยีระดับ 3 ต่อ ${tName} จากชนวน "${reason}" ส่งผลให้โรงงานไฮเทคของ ${tShort} ขาดแคลนชิ้นส่วนสำคัญทันที`,
        `⚔️🛡️ [มาตรการ TECH_EXPORT_CONTROL ระดับ 3 เขย่า ${tShort}] ภายใต้การนำของ ${headImpName} กระทรวงความมั่นคงและการค้าของ ${iName} สั่งระงับใบอนุญาตส่งออก (${secTxt}) ทั้งหมดไปยัง ${tName} บีบให้ ${tShort} ต้องเร่งหาทางพึ่งพาตนเอง`,
        `⚔️📡 [ปิดกั้นเทคโนโลยีชั้นสูง! ${iShort} ยกระดับคว่ำบาตร ${tShort} สู่ขั้น 3] ${headImpName} แห่ง ${iName} แถลงตัดการเข้าถึงสิทธิบัตรและเครื่องจักรในหมวด (${secTxt}) ต่อ ${tName} ทำให้ดัชนีความตึงเครียดทางเศรษฐกิจพุ่งทะยาน`,
        `⚔️⚙️ [ศึกชิงความเหนือกว่าทางเทคโนโลยี: ${iShort} คว่ำบาตรระดับ 3 ต่อ ${tShort}] คำสั่งของ ${headImpName} แห่ง ${iName} ตัดขาดการส่งมอบ (${secTxt}) ให้แก่ ${tName} อย่างเป็นทางการ พร้อมบันทึกชื่อ ${iShort} ในทะเบียนผู้คว่ำบาตรความมั่นคง`
      ];
    } else if (lvl === 4) {
      return [
        `⚔️🏦 [คว่ำบาตรทางการเงินระดับ 4! ${iShort} อายัดทรัพย์สินและตัดระบบชำระเงิน ${tShort}] ${headImpName} ผู้นำแห่ง ${iName} ประกาศมาตรการ FINANCIAL_SANCTIONS ขั้นรุนแรงต่อ ${tName} ทั้งการอายัดทรัพย์สินในต่างประเทศและตัดธนาคารของ ${tShort} ออกจากระบบชำระเงินสากล ครอบคลุมทุกสาขาอุตสาหกรรม (${secTxt})!`,
        `⚔️❄️ [แช่แข็งทุนสำรองและตัดเส้นเลือดการเงิน ${tShort}!] รัฐบาล ${headImpName} แห่ง ${iName} ยกระดับสงครามเศรษฐกิจสู่ระดับ 4 (FINANCIAL_SANCTIONS) ต่อ ${tName} จากชนวน "${reason}" ส่งผลให้ค่าเงินของ ${tShort} อ่อนค่าลงและอัตราเงินเฟ้อพุ่งสูงทันที`,
        `⚔️💸 [อาวุธทางการเงินขั้นแตกหัก! ${iShort} บล็อกธุรกรรมธนาคาร ${tShort}] ${headImpName} แห่ง ${iName} ลงนามคว่ำบาตรทางการเงินระดับ 4 ต่อ ${tName} ห้ามสถาบันการเงินทำธุรกรรมในทุกกลุ่มอุตสาหกรรม (${secTxt}) สร้างแรงสั่นสะเทือนต่อตลาดพันธบัตรและทุนสำรองของ ${tShort}`,
        `⚔️🚨 [ปิดล้อมระบบการเงินระดับ 4: ${iShort} เล็งเป้าทำลายเศรษฐกิจ ${tShort}] กระทรวงการคลังของ ${iName} ภายใต้คำสั่ง ${headImpName} ประกาศอายัดทรัพย์สินและระงับสินเชื่อการค้าทั้งหมดของ ${tName} ส่งผลกระทบต่อ GDP และเสถียรภาพค่าเงินอย่างหนัก`,
        `⚔️📉 [วิกฤตสภาพคล่องข้ามพรมแดน! ${iShort} ใช้มาตรการระดับ 4 ต่อ ${tShort}] ${headImpName} แห่ง ${iName} งัดมาตรการคว่ำบาตรทางการเงินเต็มรูปแบบต่อ ${tName} ตัดช่องทางโอนเงินสกุลหลักในหมวด (${secTxt}) ทั้งหมด`,
        `⚔️⚖️ [มาตรการ FINANCIAL_SANCTIONS ระดับ 4 ของ ${headImpName} ถล่ม ${tShort}] ${iName} ประกาศตัดขาดความเชื่อมโยงทางการเงินและการธนาคารกับ ${tName} เพื่อลงโทษกรณี "${reason}" ท่ามกลางความตื่นตระหนกของนักลงทุน`
      ];
    } else {
      return [
        `⚔️🛑 [คว่ำบาตรเบ็ดเสร็จระดับ 5 (FULL EMBARGO)! ${iShort} ปิดล้อมเศรษฐกิจ ${tShort} ทุกมิติ] ${headImpName} ผู้นำแห่ง ${iName} ประกาศมาตรการขั้นสูงสุด FULL_EMBARGO (ระดับ 5) ตัดขาดการค้า การเงิน พลังงาน และเทคโนโลยีทุกสาขา (${secTxt}) กับ ${tName} อย่างสิ้นเชิง พร้อมขู่ลงโทษประเทศที่สามที่ลักลอบค้าขายด้วย!`,
        `⚔️🚨 [ปิดตายทางการค้า 100%! ${iShort} ใช้มาตรการระดับ 5 ถล่ม ${tShort}] ทำเนียบรัฐบาลของ ${headImpName} แห่ง ${iName} สั่งบังคับใช้การปิดล้อมทางเศรษฐกิจขั้นสูงสุด (Level 5 Full Embargo) ต่อ ${tName} จากชนวน "${reason}" ส่งผลให้เรือสินค้าและธุรกรรมระหว่างสองประเทศหยุดชะงักทันที`,
        `⚔️💥 [สงครามเศรษฐกิจเต็มขั้น! ${headImpName} ประกาศ FULL EMBARGO ต่อ ${tShort}] ${iName} ระงับการนำเข้าและส่งออกสินค้าทุกประเภท (${secTxt}) กับ ${tName} ภายใต้มาตรการระดับ 5 สร้างความเสียหายต่อ GDP และเร่งอัตราเงินเฟ้อใน ${tShort} อย่างรุนแรง`,
        `⚔️🏴 [ตัดขาดการค้าและการทูตเศรษฐกิจ: ${iShort} คว่ำบาตรระดับ 5 ต่อ ${tShort}] คำสั่งบริหารสูงสุดของ ${headImpName} แห่ง ${iName} บังคับใช้การคว่ำบาตรเบ็ดเสร็จทุกอุตสาหกรรมต่อ ${tName} นับเป็นมาตรการลงโทษทางเศรษฐกิจที่รุนแรงที่สุดแห่งยุค`,
        `⚔️⚓ [ตรวจยึดสินค้าและปิดด่านการค้า! ${iShort} ใช้ FULL EMBARGO กดดัน ${tShort}] ภายใต้คำสั่งของ ${headImpName} หน่วยงานศุลกากรและกองเรือของ ${iName} บังคับใช้มาตรการคว่ำบาตรระดับ 5 ต่อ ${tName} ครอบคลุมทุกสาขาเศรษฐกิจ`,
        `⚔️🔥 [มาตรการขั้นสุดระดับ 5! ${iShort} ประกาศสงครามเศรษฐกิจเบ็ดเสร็จต่อ ${tShort}] ${headImpName} แห่ง ${iName} ยืนยันการใช้ FULL_EMBARGO เพื่อบดขยี้ศักยภาพทางเศรษฐกิจของ ${tName} จนกว่าจะยอมจำนนต่อข้อเรียกร้องทางการเมือง`
      ];
    }
  }

  function triggerAlliesAndCondemnationOnMeasureV230(world, measure, isEscalation, rng) {
    const imp = world.states[measure.imposerId];
    const tgt = world.states[measure.targetId];
    if (!imp || !tgt) return;

    // Allies of imposer in world.alliances with relation to target < 50 join with prob 0.35 at level - 1
    const joinLevel = Math.max(1, (measure.level || 1) - 1);
    if (measure.level >= 2) {
      const impAlliances = (world.alliances || []).filter((a) => Array.isArray(a.members) && a.members.includes(imp.id));
      const allyIds = new Set();
      impAlliances.forEach((a) => a.members.forEach((mId) => { if (mId !== imp.id && mId !== tgt.id) allyIds.add(mId); }));
      allyIds.forEach((allyId) => {
        const allySt = world.states[allyId];
        if (!allySt || allySt.isExiled) return;
        const relToTgt = allySt.relations?.[tgt.id]?.score ?? 50;
        const sharedAlliances = impAlliances.filter((a) => a.members.includes(allyId));
        if (relToTgt < 50 && !measure.alliesJoined.includes(allyId) && rng.chance(0.35)) {
          measure.alliesJoined.push(allyId);
          // Link 4: When a member joins an imposer's measure, its alliance cohesion rises +2
          sharedAlliances.forEach((al) => { al.cohesion = clamp((al.cohesion ?? 78) + 2, 10, 100); });
          // Create or escalate ally's measure without infinite recursion
          imposeTradeMeasureV230(world, allyId, tgt.id, joinLevel, measure.reason, { skipCascade: true });
          const allyHead = pickNegotiatorsV230(world, allyId).head;
          const allyHeadName = allyHead ? allyHead.name : shortNameTh(allySt);
          const joinTemplates = [
            `⚔️🤝 [พันธมิตรร่วมวงคว่ำบาตร! ${shortNameTh(allySt)} ผนึกกำลัง ${shortNameTh(imp)} กดดัน ${shortNameTh(tgt)}] ${allyHeadName} ผู้นำแห่ง ${allySt.name} ประกาศเข้าร่วมแนวร่วมสงครามการค้ากับ ${imp.name} โดยบังคับใช้มาตรการระดับที่ ${joinLevel} ต่อ ${tgt.name} ในหมวด (${measure.sectors.slice(0, 2).join(', ')}) เพื่อแสดงความเป็นเอกภาพของกลุ่มพันธมิตร`,
            `⚔️🛡️ [แนวร่วมเศรษฐกิจขยายวง! ${shortNameTh(allySt)} ประกาศมาตรการระดับ ${joinLevel} ต่อ ${shortNameTh(tgt)}] รัฐบาลของ ${allyHeadName} แห่ง ${allySt.name} ตอบรับคำเรียกร้องของ ${shortNameTh(imp)} ด้วยการตั้งกำแพงภาษีและมาตรการกีดกันระดับ ${joinLevel} ต่อ ${tgt.name} เพิ่มแรงกดดันต่อ GDP ของฝ่ายเป้าหมาย`,
            `⚔️🌐 [ศึกการค้าพหุภาคี: ${shortNameTh(allySt)} ร่วมขบวน ${shortNameTh(imp)} เล่นงาน ${shortNameTh(tgt)}] ${allyHeadName} ลงนามคำสั่งให้ ${allySt.name} เข้าร่วมมาตรการคว่ำบาตรระดับ ${joinLevel} ต่อ ${tgt.name} เคียงข้าง ${imp.name} ท่ามกลางความตึงเครียดที่ลุกลามไปทั่วภูมิภาค`,
            `⚔️📦 [ปิดล้อมเป็นลูกโซ่! ${shortNameTh(allySt)} เปิดมาตรการระดับ ${joinLevel} สมทบ ${shortNameTh(imp)}] กระทรวงการค้าของ ${allySt.name} ภายใต้ ${allyHeadName} ประกาศใช้มาตรการระดับ ${joinLevel} ต่อ ${tgt.name} ทำให้เครือข่ายผู้ร่วมคว่ำบาตรขยายเป็น ${measure.alliesJoined.length} ประเทศ`,
            `⚔️⚡ [พันธมิตรขยับตัว! ${allyHeadName} นำ ${shortNameTh(allySt)} ร่วมคว่ำบาตร ${shortNameTh(tgt)}] เพื่อสนับสนุนยุทธศาสตร์ของ ${shortNameTh(imp)} รัฐบาล ${allySt.name} จึงสั่งบังคับใช้มาตรการทางการค้าระดับ ${joinLevel} ต่อ ${tgt.name} ทันที`,
            `⚔️🏛️ [มติพันธมิตรการค้า: ${shortNameTh(allySt)} ผนึก ${shortNameTh(imp)} กดดัน ${shortNameTh(tgt)}] ${allyHeadName} แห่ง ${allySt.name} ยืนยันการเข้าร่วมมาตรการระดับ ${joinLevel} ต่อ ${tgt.name} ส่งผลให้ดัชนีแรงกดดันคว่ำบาตรของ ${shortNameTh(tgt)} พุ่งสูงขึ้น`
          ];
          addChronicle(world, 'TRADE_WAR', rng.pick(joinTemplates), allySt.id, { secondStateId: tgt.id });
        } else if (!measure.alliesJoined.includes(allyId)) {
          // Link 4: When a member refuses to join, alliance cohesion falls -4
          sharedAlliances.forEach((al) => { al.cohesion = clamp((al.cohesion ?? 78) - 4, 10, 100); });
        }
      });
    }

    // Allies of target (relation to target >= 65) issue condemnation story and 30% chance impose counter-measure of level 1 on imposer
    const tgtFriends = Object.values(world.states).filter((s) =>
      s && !s.isExiled && s.id !== imp.id && s.id !== tgt.id && (s.relations?.[tgt.id]?.score ?? 50) >= 65
    );
    if (tgtFriends.length > 0 && rng.chance(0.45)) {
      const friendSt = rng.pick(tgtFriends);
      const friendHead = pickNegotiatorsV230(world, friendSt.id).head;
      const friendHeadName = friendHead ? friendHead.name : shortNameTh(friendSt);
      const counterTriggered = rng.chance(0.30);
      if (counterTriggered) {
        imposeTradeMeasureV230(world, friendSt.id, imp.id, 1, 'RETALIATION', { skipCascade: true });
      }
      const condemnTemplates = [
        `⚔️📢 [${shortNameTh(friendSt)} ออกแถลงการณ์ประณาม ${shortNameTh(imp)} กรณีรังแกทางการค้า ${shortNameTh(tgt)}!] ${friendHeadName} ผู้นำแห่ง ${friendSt.name} ประณามมาตรการคว่ำบาตรระดับ ${measure.level} ของ ${imp.name} ที่กระทำต่อพันธมิตรอย่าง ${tgt.name} ว่าเป็นการบ่อนทำลายเสถียรภาพเศรษฐกิจโลก${counterTriggered ? ` พร้อมสั่งตั้งกำแพงภาษีระดับ 1 ตอบโต้ ${shortNameTh(imp)} ทันที!` : ''}`,
        `⚔️🗣️ [เสียงคัดค้านจากมิตรประเทศ! ${friendHeadName} ปกป้อง ${shortNameTh(tgt)}] กระทรวงการต่างประเทศของ ${friendSt.name} ออกแถลงการณ์ตำหนิ ${imp.name} อย่างรุนแรงที่ใช้มาตรการระดับ ${measure.level} กดดัน ${tgt.name}${counterTriggered ? ` และประกาศมาตรการภาษีระดับ 1 ตอบโต้ ${shortNameTh(imp)} เพื่อปกป้องพันธมิตร` : ''}`,
        `⚔️🌐 [ศึกทูตการค้าปะทุ: ${shortNameTh(friendSt)} ประณามมาตรการของ ${shortNameTh(imp)}] ${friendHeadName} แห่ง ${friendSt.name} เรียกร้องให้ ${imp.name} ยกเลิกการคว่ำบาตรระดับ ${measure.level} ต่อ ${tgt.name} โดยทันที${counterTriggered ? ` ก่อนจะสั่งเก็บภาษีศุลกากร 8% ต่อสินค้าของ ${shortNameTh(imp)} เป็นการตอบโต้` : ''}`,
        `⚔️⚖️ [${shortNameTh(friendSt)} ยืนหยัดเคียงข้าง ${shortNameTh(tgt)} ต้านสงครามการค้า!] ${friendHeadName} แถลงต่อที่ประชุมสากลว่ามาตรการระดับ ${measure.level} ของ ${imp.name} ต่อ ${tgt.name} เป็นสิ่งที่ไม่อาจยอมรับได้${counterTriggered ? ` พร้อมเปิดมาตรการระดับ 1 ตอบโต้ ${shortNameTh(imp)}` : ''}`,
        `⚔️🔥 [พันธมิตร ${shortNameTh(tgt)} เดือด! ${friendHeadName} ประณาม ${shortNameTh(imp)} กลางเวทีโลก] รัฐบาล ${friendSt.name} แสดงจุดยืนปกป้อง ${tgt.name} จากมาตรการระดับ ${measure.level} ของ ${imp.name}${counterTriggered ? ` และสั่งขึ้นภาษีนำเข้าสินค้าจาก ${shortNameTh(imp)} ทันที` : ''}`,
        `⚔️🛡️ [แนวร่วมปกป้อง ${shortNameTh(tgt)}: ${shortNameTh(friendSt)} ตอบโต้ ${shortNameTh(imp)}] ${friendHeadName} แห่ง ${friendSt.name} ออกแถลงการณ์คัดค้านการคว่ำบาตรระดับ ${measure.level} ของ ${imp.name} ต่อ ${tgt.name}${counterTriggered ? ` ควบคู่กับการบังคับใช้มาตรการการค้าระดับ 1 ต่อ ${shortNameTh(imp)}` : ''}`
      ];
      addChronicle(world, 'TRADE_WAR', rng.pick(condemnTemplates), friendSt.id, { secondStateId: imp.id });
    }
  }

  function imposeTradeMeasureV230(world, imposerId, targetId, level = 1, reason = 'RIVALRY', opts = {}) {
    ensureWorldSystemsV230(world);
    opts = opts || {};
    const imp = resolveStateObjV230(world, imposerId);
    const tgt = resolveStateObjV230(world, targetId);
    if (!imp || !tgt || imp.id === tgt.id) {
      return { ok: false, reason: 'ต้องระบุรัฐผู้ประกาศและรัฐเป้าหมายที่ถูกต้องและไม่ซ้ำกัน' };
    }
    const clampedLevel = clamp(Math.round(Number(level) || 1), 1, 5);
    const validReasons = ['WAR_AGGRESSION', 'NUCLEAR', 'RIVALRY', 'RETALIATION', 'SECONDARY'];
    const normReason = validReasons.includes(reason) ? reason : 'RIVALRY';
    const rng = new SeededRNG((world.seed || 2026) + (world.tick || 1) * 313 + hashStr(imp.id + tgt.id + clampedLevel));

    // Check existing active measure for (imposer, target) pair
    let existing = (world.tradeWarV230.measures || []).find((m) =>
      m.status === 'ACTIVE' && m.imposerId === imp.id && m.targetId === tgt.id
    );

    const negImp = pickNegotiatorsV230(world, imp.id);
    const headImpName = negImp.head ? negImp.head.name : `ผู้นำ ${shortNameTh(imp)}`;

    if (existing) {
      const oldLevel = existing.level;
      existing.level = clamp(Math.max(existing.level, clampedLevel), 1, 5);
      if (clampedLevel <= oldLevel && opts.escalateIfSame) {
        existing.level = clamp(oldLevel + 1, 1, 5);
      }
      if (existing.level >= 4) {
        existing.sectors = TRADE_SECTORS_V230.slice();
      } else if (existing.sectors.length < 3) {
        const extraSec = rng.pick(TRADE_SECTORS_V230.filter((s) => !existing.sectors.includes(s)));
        if (extraSec) existing.sectors.push(extraSec);
      }
      existing.lastReviewTick = world.tick;
      if (!existing.history) existing.history = [];
      if (!tgt._preSanctionRatingV230 && tgt.sovereignDebt) {
        tgt._preSanctionRatingV230 = tgt.sovereignDebt.creditRating || 'A';
      }
      // Link 2: Level 4-5 measures call existing currency-war ops
      if (existing.level >= 4 && !existing._fxFrozenCalled && typeof executeCurrencyWarfareOpV210 === 'function') {
        existing._fxFrozenCalled = true;
        const cw4 = executeCurrencyWarfareOpV210(world, imp.id, tgt.id, 'freeze_fx_reserves');
        existing.history.push({ tick: world.tick, op: 'freeze_fx_reserves', ok: !!(cw4 && cw4.ok), reason: (cw4 && (cw4.reason || cw4.narrative)) || 'freeze_fx_reserves executed' });
      }
      if (existing.level >= 5 && !existing._dumpBondsCalled && typeof executeCurrencyWarfareOpV210 === 'function') {
        existing._dumpBondsCalled = true;
        const cw5 = executeCurrencyWarfareOpV210(world, imp.id, tgt.id, 'dump_bonds');
        existing.history.push({ tick: world.tick, op: 'dump_bonds', ok: !!(cw5 && cw5.ok), reason: (cw5 && (cw5.reason || cw5.narrative)) || 'dump_bonds executed' });
      }
      syncSanctionedByArraysV230(world, tgt);

      if (existing.level > oldLevel) {
        const escTemplates = [
          `⚔️📈 [ยกระดับสงครามการค้าสู่ระดับ ${existing.level}/5! ${shortNameTh(imp)} ขันน็อต ${shortNameTh(tgt)}] ${headImpName} ผู้นำแห่ง ${imp.name} สั่งยกระดับมาตรการคว่ำบาตรต่อ ${tgt.name} จากระดับ ${oldLevel} ขึ้นเป็นระดับ ${existing.level} (${TRADE_LADDER_V230[existing.level].labelTh}) ครอบคลุมสาขา (${existing.sectors.slice(0, 3).join(', ')}) เพื่อเพิ่มแรงกดดันทางเศรษฐกิจขั้นสูงสุด!`,
          `⚔️🔥 [บันไดคว่ำบาตรไต่ระดับ ${oldLevel} ➔ ${existing.level}! ${shortNameTh(imp)} บีบ ${shortNameTh(tgt)} หนักขึ้น] รัฐบาลของ ${headImpName} แห่ง ${imp.name} ประกาศขยายขอบเขตมาตรการทางเศรษฐกิจต่อ ${tgt.name} สู่ระดับ ${existing.level} ส่งผลให้ต้นทุนการค้าและอัตราเงินเฟ้อของ ${shortNameTh(tgt)} พุ่งสูงขึ้น`,
          `⚔️🚨 [ศึกเศรษฐกิจทวีความรุนแรง: ${shortNameTh(imp)} อัปเกรดมาตรการเป็นระดับ ${existing.level}] ${headImpName} แห่ง ${imp.name} อนุมัติการยกระดับมาตรการต่อ ${tgt.name} สู่ขั้นที่ ${existing.level} (${TRADE_LADDER_V230[existing.level].labelTh}) ในกลุ่ม (${existing.sectors.slice(0, 3).join(', ')})`,
          `⚔️⚡ [ไม่มีถอย! ${headImpName} สั่งเพิ่มดีกรีคว่ำบาตร ${shortNameTh(tgt)} เป็นระดับ ${existing.level}] กระทรวงพาณิชย์และการคลังของ ${imp.name} บังคับใช้มาตรการระดับ ${existing.level} ต่อ ${tgt.name} หลังความขัดแย้ง (${existing.reason}) ยังไร้ทางออก`,
          `⚔️📊 [กดดันหนักหน่วง! มาตรการ ${shortNameTh(imp)} ต่อ ${shortNameTh(tgt)} พุ่งสู่ระดับ ${existing.level}] การตัดสินใจของ ${headImpName} แห่ง ${imp.name} ในการขยับมาตรการจากระดับ ${oldLevel} เป็น ${existing.level} สร้างแรงสั่นสะเทือนต่อ GDP และค่าเงินของ ${tgt.name}`,
          `⚔️🛑 [ยกระดับการปิดล้อมทางการค้าระดับ ${existing.level}: ${shortNameTh(imp)} vs ${shortNameTh(tgt)}] ${headImpName} แถลงยกระดับมาตรการคว่ำบาตรต่อ ${tgt.name} สู่ระดับ ${existing.level} (${TRADE_LADDER_V230[existing.level].labelTh}) ท่ามกลางการเฝ้าระวังของตลาดโลก`
        ];
        addChronicle(world, 'TRADE_WAR', rng.pick(escTemplates), imp.id, { secondStateId: tgt.id, measureId: existing.id });
        if (!opts.skipCascade) triggerAlliesAndCondemnationOnMeasureV230(world, existing, true, rng);
      }
      return { ok: true, reason: `ยกระดับมาตรการสู่ระดับ ${existing.level} เรียบร้อยแล้ว`, measure: existing, escalated: existing.level > oldLevel };
    }

    if (world.tradeWarV230.measures.length >= 120) {
      // Cleanly lift oldest active measure so sanctionedBy & fxFrozenBy are updated
      const oldest = world.tradeWarV230.measures[world.tradeWarV230.measures.length - 1];
      if (oldest && typeof liftMeasuresBetweenV230 === 'function') {
        liftMeasuresBetweenV230(world, oldest.imposerId, oldest.targetId, 'LIFT');
      } else if (oldest) {
        world.tradeWarV230.measures.pop();
        oldest.status = 'LIFTED';
        world.tradeWarV230.history.unshift(oldest);
        if (world.tradeWarV230.history.length > 200) world.tradeWarV230.history.length = 200;
      }
      if (world.tradeWarV230.measures.length >= 120) {
        world.tradeWarV230.measures.length = 119;
      }
    }

    const pickedSectors = clampedLevel >= 4
      ? TRADE_SECTORS_V230.slice()
      : [rng.pick(TRADE_SECTORS_V230), rng.pick(TRADE_SECTORS_V230)].filter((v, i, a) => a.indexOf(v) === i);

    if (!tgt._preSanctionRatingV230 && tgt.sovereignDebt) {
      tgt._preSanctionRatingV230 = tgt.sovereignDebt.creditRating || 'A';
    }
    const newMeasure = {
      id: `TW_${world.tradeWarV230.nextId++}`,
      imposerId: imp.id,
      targetId: tgt.id,
      level: clampedLevel,
      sectors: pickedSectors,
      startTick: world.tick,
      reason: normReason,
      alliesJoined: [],
      evasionHubs: [],
      cumulativeDamagePct: 0,
      cumulativeCostPct: 0,
      status: 'ACTIVE',
      lastReviewTick: world.tick,
      retaliated: false,
      history: []
    };

    world.tradeWarV230.measures.unshift(newMeasure);
    syncSanctionedByArraysV230(world, tgt);

    // Link 2: Level 4-5 measures call existing currency-war ops once at creation
    if (clampedLevel >= 4 && typeof executeCurrencyWarfareOpV210 === 'function') {
      newMeasure._fxFrozenCalled = true;
      const cw4 = executeCurrencyWarfareOpV210(world, imp.id, tgt.id, 'freeze_fx_reserves');
      newMeasure.history.push({ tick: world.tick, op: 'freeze_fx_reserves', ok: !!(cw4 && cw4.ok), reason: (cw4 && (cw4.reason || cw4.narrative)) || 'freeze_fx_reserves executed' });
    }
    if (clampedLevel >= 5 && typeof executeCurrencyWarfareOpV210 === 'function') {
      newMeasure._dumpBondsCalled = true;
      const cw5 = executeCurrencyWarfareOpV210(world, imp.id, tgt.id, 'dump_bonds');
      newMeasure.history.push({ tick: world.tick, op: 'dump_bonds', ok: !!(cw5 && cw5.ok), reason: (cw5 && (cw5.reason || cw5.narrative)) || 'dump_bonds executed' });
    }

    const secTxt = pickedSectors.slice(0, 3).join(', ');
    const templates = getImposedTemplatesByLevelV230(clampedLevel, imp, tgt, headImpName, secTxt, normReason);
    addChronicle(world, 'TRADE_WAR', rng.pick(templates), imp.id, { secondStateId: tgt.id, measureId: newMeasure.id });

    if (!opts.skipCascade) {
      triggerAlliesAndCondemnationOnMeasureV230(world, newMeasure, false, rng);
    }

    return { ok: true, reason: `ประกาศมาตรการสงครามการค้าระดับ ${clampedLevel} สำเร็จ`, measure: newMeasure };
  }

  function liftMeasuresBetweenV230(world, aId, bId, mode = 'LIFT') {
    ensureWorldSystemsV230(world);
    const stA = resolveStateObjV230(world, aId);
    const stB = resolveStateObjV230(world, bId);
    if (!stA || !stB) return { ok: false, reason: 'ไม่พบรัฐที่ระบุ' };

    const rng = new SeededRNG((world.seed || 2026) + (world.tick || 1) * 431 + hashStr(stA.id + stB.id));
    const matching = (world.tradeWarV230.measures || []).filter((m) =>
      m.status === 'ACTIVE' && ((m.imposerId === stA.id && m.targetId === stB.id) || (m.imposerId === stB.id && m.targetId === stA.id))
    );
    if (matching.length === 0) return { ok: false, reason: 'ไม่มีมาตรการสงครามการค้าที่มีผลบังคับใช้อยู่ระหว่างสองรัฐนี้' };

    matching.forEach((m) => {
      const imp = world.states[m.imposerId] || stA;
      const tgt = world.states[m.targetId] || stB;
      const headImp = pickNegotiatorsV230(world, imp.id).head;
      const headImpName = headImp ? headImp.name : shortNameTh(imp);

      if (mode === 'RELAX' && m.level > 1) {
        m.level -= 1;
        m.status = 'ACTIVE';
        m.lastReviewTick = world.tick;
        const relaxTemplates = [
          `⚔️🕊️ [ผ่อนปรนมาตรการการค้า! ${shortNameTh(imp)} ลดระดับคว่ำบาตร ${shortNameTh(tgt)} เหลือระดับ ${m.level}] ${headImpName} ผู้นำแห่ง ${imp.name} อนุมัติการลดระดับมาตรการกีดกันทางการค้าต่อ ${tgt.name} ลง 1 ขั้น สู่ระดับ ${m.level} (${TRADE_LADDER_V230[m.level].labelTh}) เพื่อลดภาระต้นทุนและเปิดทางฟื้นฟูการค้า`,
          `⚔️📉 [สัญญาณบวกทางเศรษฐกิจ: ${shortNameTh(imp)} ผ่อนคลายกำแพงภาษีต่อ ${shortNameTh(tgt)} สู่ระดับ ${m.level}] กระทรวงพาณิชย์ของ ${imp.name} ภายใต้การนำของ ${headImpName} ปรับลดความเข้มงวดของมาตรการต่อ ${tgt.name} ลงเหลือระดับ ${m.level} ช่วยบรรเทาแรงกดดันเงินเฟ้อของทั้งสองฝ่าย`,
          `⚔️🤝 [ลดอุณหภูมิสงครามการค้า ${shortNameTh(imp)}–${shortNameTh(tgt)} เหลือระดับ ${m.level}] ${headImpName} แห่ง ${imp.name} สั่งผ่อนปรนมาตรการต่อ ${tgt.name} ลงสู่ระดับ ${m.level} ในกลุ่ม (${m.sectors.slice(0, 2).join(', ')}) สร้างความเชื่อมั่นให้แก่ภาคธุรกิจ`,
          `⚔️🔓 [${shortNameTh(imp)} ถอยคนละก้าว! ลดมาตรการคว่ำบาตร ${shortNameTh(tgt)} ลงสู่ระดับ ${m.level}] รัฐบาลของ ${headImpName} ปรับลดระดับมาตรการทางเศรษฐกิจต่อ ${tgt.name} เหลือระดับ ${m.level} หลังต้นทุนการค้าสะสมเริ่มส่งผลกระทบต่อทั้งสองฝ่าย`,
          `⚔️📊 [ตลาดหุ้นขานรับ! ${shortNameTh(imp)} ผ่อนปรนมาตรการต่อ ${shortNameTh(tgt)} เหลือระดับ ${m.level}] คำสั่งของ ${headImpName} แห่ง ${imp.name} ในการลดระดับคว่ำบาตรต่อ ${tgt.name} สู่ระดับ ${m.level} ช่วยฟื้นฟูห่วงโซ่อุปทานในภูมิภาค`,
          `⚔️⚖️ [ปรับสมดุลการค้า: ${shortNameTh(imp)} ลดระดับมาตรการต่อ ${shortNameTh(tgt)} เป็นระดับ ${m.level}] ${headImpName} ยืนยันการผ่อนปรนมาตรการทางการค้าต่อ ${tgt.name} ลง 1 ระดับ สู่ระดับ ${m.level} เพื่อรักษาเสถียรภาพเศรษฐกิจมหภาค`
        ];
        addChronicle(world, 'TRADE_WAR', rng.pick(relaxTemplates), imp.id, { secondStateId: tgt.id, measureId: m.id });
      } else {
        m.level = 0;
        m.status = 'LIFTED';
        world.tradeWarV230.measures = world.tradeWarV230.measures.filter((x) => x.id !== m.id);
        world.tradeWarV230.history.unshift(m);
        if (world.tradeWarV230.history.length > 200) world.tradeWarV230.history.length = 200;

        // Link 2: Release frozen FX reserves (centralBank.fxFrozenBy) when measure is LIFTED
        if (tgt.centralBank && Array.isArray(tgt.centralBank.fxFrozenBy) && tgt.centralBank.fxFrozenBy.includes(imp.id)) {
          tgt.centralBank.fxFrozenBy = tgt.centralBank.fxFrozenBy.filter((id) => id !== imp.id);
          tgt.centralBank.fxReservesB = rnd1(finiteNum(tgt.centralBank.fxReservesB, 0) + 15);
          tgt.centralBank.currencyStability = clamp((tgt.centralBank.currencyStability || 60) + 6, 10, 99);
          addChronicle(
            world,
            'TRADE_WAR',
            `⚔️🏦 [ปลดอายัดทุนสำรองระหว่างประเทศ! ${shortNameTh(imp)} คืนสภาพคล่อง FX ให้แก่ ${shortNameTh(tgt)}] ภายหลังการยกเลิกมาตรการคว่ำบาตร ธนาคารกลางของ ${imp.name} ได้ปลดล็อกบัญชีทุนสำรองเงินตราต่างประเทศ (fxFrozenBy) ของ ${tgt.name} ส่งผลให้ทุนสำรอง FX ของ ${shortNameTh(tgt)} ฟื้นตัวสู่ $${tgt.centralBank.fxReservesB}B และเสถียรภาพค่าเงินปรับขึ้นเป็น ${tgt.centralBank.currencyStability}/100`,
            imp.id,
            { secondStateId: tgt.id, measureId: m.id }
          );
        }

        const liftTemplates = [
          `⚔️✅ [ยกเลิกมาตรการคว่ำบาตรทั้งหมด! ${shortNameTh(imp)} เปิดด่านการค้ากับ ${shortNameTh(tgt)} ตามปกติ] ${headImpName} ผู้นำแห่ง ${imp.name} ลงนามยกเลิกมาตรการสงครามการค้าและคว่ำบาตรต่อ ${tgt.name} อย่างเป็นทางการ (สถานะ LIFTED) หลังสร้างความเสียหายสะสม ${m.cumulativeDamagePct.toFixed(2)}% ต่อ GDP เปิดทางให้การค้าและการลงทุนกลับมาคึกคักอีกครั้ง`,
          `⚔️🕊️ [สิ้นสุดสงครามการค้า ${shortNameTh(imp)}–${shortNameTh(tgt)}!] รัฐบาลของ ${headImpName} แห่ง ${imp.name} ประกาศยุติมาตรการกีดกันทางการค้าในหมวด (${m.sectors.slice(0, 3).join(', ')}) ต่อ ${tgt.name} ทั้งหมด พร้อมถอนรายชื่อออกจากบัญชีคว่ำบาตร`,
          `⚔️🔓 [ปลดล็อกคว่ำบาตรเศรษฐกิจ! ${shortNameTh(imp)} ฟื้นฟูการค้าเสรีกับ ${shortNameTh(tgt)}] ${headImpName} แถลงยกเลิกคำสั่งคว่ำบาตรต่อ ${tgt.name} ส่งผลให้เรือสินค้าและธุรกรรมธนาคารระหว่างสองรัฐกลับมาดำเนินการได้ตามปกติ`,
          `⚔️🤝 [ปิดฉากศึกกำแพงภาษี: ${shortNameTh(imp)} ยกเลิกมาตรการต่อ ${shortNameTh(tgt)}] กระทรวงพาณิชย์ของ ${imp.name} ภายใต้คำสั่ง ${headImpName} ยุติมาตรการคว่ำบาตรต่อ ${tgt.name} อย่างสมบูรณ์ ช่วยลดแรงกดดันเงินเฟ้อและฟื้นฟูค่าเงิน`,
          `⚔️🌟 [ฟ้าหลังฝนทางการค้า: ${shortNameTh(imp)} ยกเลิกคว่ำบาตร ${shortNameTh(tgt)}] การตัดสินใจของ ${headImpName} แห่ง ${imp.name} ในการยกเลิกมาตรการต่อ ${tgt.name} ได้รับเสียงชื่นชมจากหอการค้าและตลาดการเงินโลก`,
          `⚔️📦 [เปิดเสรีห่วงโซ่อุปทาน ${shortNameTh(imp)}–${shortNameTh(tgt)} อีกครั้ง!] มาตรการสงครามการค้าระหว่าง ${imp.name} และ ${tgt.name} สิ้นสุดลงในสถานะ LIFTED โดยคำสั่งของ ${headImpName}`
        ];
        addChronicle(world, 'TRADE_WAR', rng.pick(liftTemplates), imp.id, { secondStateId: tgt.id, measureId: m.id });
      }

      // Clean up sanctionedBy if no active level >= 3 measure remains from imp to tgt
      const stillHeavy = (world.tradeWarV230.measures || []).some((x) =>
        x.status === 'ACTIVE' && x.imposerId === imp.id && x.targetId === tgt.id && x.level >= 3
      );
      if (!stillHeavy) {
        if (Array.isArray(tgt.sanctionedBy)) {
          tgt.sanctionedBy = tgt.sanctionedBy.filter((id) => id !== imp.id);
        }
        if (tgt.nuclear && Array.isArray(tgt.nuclear.sanctionedBy)) {
          tgt.nuclear.sanctionedBy = tgt.nuclear.sanctionedBy.filter((id) => id !== imp.id);
        }
      }
    });

    return { ok: true, reason: mode === 'RELAX' ? 'ผ่อนปรนมาตรการลง 1 ระดับแล้ว' : 'ยกเลิกมาตรการคว่ำบาตรทั้งหมดแล้ว' };
  }

  // Daily-light check (t % 5 === 1): only touches active measures
  function runTradeWarLightCycleV230(world, rng) {
    if (!world.tradeWarV230 || !Array.isArray(world.tradeWarV230.measures)) return;
    const measures = world.tradeWarV230.measures;
    for (let i = 0; i < measures.length; i++) {
      const m = measures[i];
      if (!m || m.status !== 'ACTIVE') continue;
      const imp = world.states[m.imposerId];
      const tgt = world.states[m.targetId];
      if (!imp || !tgt || imp.isExiled || tgt.isExiled) {
        m.status = 'ARCHIVED';
        continue;
      }
      if (tgt && m.level >= 3) {
        if (!Array.isArray(tgt.sanctionedBy)) tgt.sanctionedBy = [];
        if (!tgt.sanctionedBy.includes(m.imposerId)) tgt.sanctionedBy.push(m.imposerId);
      }
    }
  }

  // Monthly cycle (t % 30 === 11): economics, retaliation, escalation/de-escalation, evasion hubs, rivalry triggers, pulse
  function runTradeWarMonthlyCycleV230(world, rng) {
    ensureWorldSystemsV230(world);
    const activeMeasures = (world.tradeWarV230.measures || []).slice();
    const cbReactedThisMonth = new Set();

    for (let i = 0; i < activeMeasures.length; i++) {
      const m = activeMeasures[i];
      if (!m || m.status !== 'ACTIVE') continue;
      const imp = world.states[m.imposerId];
      const tgt = world.states[m.targetId];
      if (!imp || !tgt || imp.isExiled || tgt.isExiled) {
        m.status = 'ARCHIVED';
        continue;
      }

      const lvl = clamp(m.level || 1, 1, 5);
      const baseDmg = LEVEL_DAMAGE_V230[lvl] || 0.04;
      const expTgtToImp = getTradeExposureV230(world, tgt, imp);
      const expImpToTgt = getTradeExposureV230(world, imp, tgt);
      const hubDiscount = Math.max(0.25, 1 - 0.15 * ((m.evasionHubs || []).length));

      let monthlyDmgPct = baseDmg * expTgtToImp * hubDiscount;
      let monthlyCostPct = 0.30 * baseDmg * expImpToTgt * hubDiscount;

      // Hard cap: cumulative damage from one measure <= 12% of GDP
      if ((m.cumulativeDamagePct || 0) < 12) {
        const allowedDmgPct = Math.min(monthlyDmgPct, 12 - (m.cumulativeDamagePct || 0));
        if (allowedDmgPct > 0) {
          m.cumulativeDamagePct = +((m.cumulativeDamagePct || 0) + allowedDmgPct).toFixed(4);
          const gdpDrop = +(tgt.gdpB * (allowedDmgPct / 100)).toFixed(3);
          tgt.gdpB = +(Math.max(5, tgt.gdpB - gdpDrop)).toFixed(2);
        }
      }
      if ((m.cumulativeCostPct || 0) < 6.0) {
        const allowedCostPct = Math.min(monthlyCostPct, 6.0 - (m.cumulativeCostPct || 0));
        if (allowedCostPct > 0) {
          m.cumulativeCostPct = +((m.cumulativeCostPct || 0) + allowedCostPct).toFixed(4);
          const impCostDrop = imp.gdpB * (allowedCostPct / 100);
          imp.gdpB = +(Math.max(5, imp.gdpB - impCostDrop)).toFixed(2);
        }
      }

      // Central bank, sovereign debt & stability impacts on target (Link 1)
      if (!tgt._preSanctionRatingV230 && tgt.sovereignDebt) {
        tgt._preSanctionRatingV230 = tgt.sovereignDebt.creditRating || 'A';
      }
      if (tgt.centralBank) {
        const addedSoFar = tgt._tradeWarInfAddedV230 || 0;
        if (addedSoFar < 6) {
          const infAdd = Math.min(lvl * 0.12, 6 - addedSoFar);
          tgt.centralBank.inflationPct = +(clamp((tgt.centralBank.inflationPct || 2.5) + infAdd, 0.2, 120)).toFixed(2);
          tgt._tradeWarInfAddedV230 = +(addedSoFar + infAdd).toFixed(2);
        }
        tgt.centralBank.currencyStability = clamp(rnd1((tgt.centralBank.currencyStability ?? 75) - lvl * 0.8), 10, 99);
        tgt.centralBank.exchangeRateIndex = +(Math.max(15, (tgt.centralBank.exchangeRateIndex || 100) * (1 - lvl * 0.005))).toFixed(2);
        syncExchangeRateVsUSD(tgt.centralBank);
        if (lvl >= 4 && finiteNum(tgt.centralBank.fxReservesB, 0) > 0) {
          const fxDrain = rnd1(Math.min(tgt.centralBank.fxReservesB * 0.015, 2.5));
          tgt.centralBank.fxReservesB = rnd1(Math.max(0, tgt.centralBank.fxReservesB - fxDrain));
        }
      }
      if (tgt.sovereignDebt) {
        const yieldAddedSoFar = tgt._tradeWarBondYieldAddedV230 || 0;
        if (yieldAddedSoFar < 3.0) {
          const yieldAdd = Math.min(lvl * 0.06, 3.0 - yieldAddedSoFar);
          tgt.sovereignDebt.bondYieldPct = +(clamp((tgt.sovereignDebt.bondYieldPct || 3.5) + yieldAdd, 1.0, 48.0)).toFixed(2);
          tgt._tradeWarBondYieldAddedV230 = +(yieldAddedSoFar + yieldAdd).toFixed(2);
        }
        tgt.sovereignDebt.debtToGdpPct = +(((tgt.sovereignDebt.totalDebtB || 100) / Math.max(5, tgt.gdpB)) * 100).toFixed(1);
        const prevRating = tgt._initialRatingBeforeTwV230 || tgt._preSanctionRatingV230 || 'A';
        if (!tgt._initialRatingBeforeTwV230) tgt._initialRatingBeforeTwV230 = prevRating;
        const newRating = recomputeCreditRatingV210(tgt);
        const notchesDropped = CREDIT_RATINGS_ORDER_V230.indexOf(newRating) - CREDIT_RATINGS_ORDER_V230.indexOf(prevRating);
        if (tgt.sovereignDebt.debtToGdpPct > 100 && notchesDropped >= 2 && !m._downgradeLogged) {
          m._downgradeLogged = true;
          addChronicle(
            world,
            'TRADE_WAR',
            `⚔️📉 [หั่นอันดับเครดิตประเทศ! ${shortNameTh(tgt)} ถูกลดเครดิตสู่ระดับ ${newRating} จากพิษสงครามการค้าและหนี้ทะลุ ${tgt.sovereignDebt.debtToGdpPct}%] สถาบันจัดอันดับความน่าเชื่อถือระหว่างประเทศประกาศลดอันดับเครดิตของ ${tgt.name} ลงสู่ระดับ ${newRating} (จากเดิม ${prevRating}) หลังมาตรการคว่ำบาตรของ ${shortNameTh(imp)} กดดันให้ Bond Yield พุ่งแตะ ${tgt.sovereignDebt.bondYieldPct}% และหนี้สาธารณะต่อ GDP ทะลุ ${tgt.sovereignDebt.debtToGdpPct}%`,
            tgt.id,
            { secondStateId: imp.id, measureId: m.id }
          );
        }
      }
      // Link 1: Target's central bank reacts through existing policy API (setCentralBankPolicyV210) (at most once per state per month)
      if (tgt.centralBank && !cbReactedThisMonth.has(tgt.id) && typeof setCentralBankPolicyV210 === 'function') {
        cbReactedThisMonth.add(tgt.id);
        if (tgt.centralBank.inflationPct > (tgt.centralBank.interestRatePct || 0) + 2 && rng.chance(0.40)) {
          setCentralBankPolicyV210(world, tgt.id, 'hike_rate', 0.25);
        }
        if (tgt.centralBank.currencyStability < 55 && (tgt.centralBank.fxReservesB || 0) > 30 && rng.chance(0.30)) {
          setCentralBankPolicyV210(world, tgt.id, 'defend_currency');
        }
      }
      // Link 3: Imposer fiscal cost without 200% double-counting (treasury first, shortfall -> debt)
      if (imp.sovereignDebt) {
        const impFiscalCostB = +(Math.max(0.05, imp.gdpB * (monthlyCostPct / 100) * 0.2)).toFixed(2);
        const prevTreas = finiteNum(imp.treasuryB, 0);
        imp.treasuryB = rnd1(Math.max(0, prevTreas - impFiscalCostB));
        const shortfall = Math.max(0, impFiscalCostB - prevTreas);
        if (shortfall > 0) {
          imp.sovereignDebt.totalDebtB = rnd1((imp.sovereignDebt.totalDebtB || 100) + shortfall);
        }
        imp.sovereignDebt.debtToGdpPct = +((imp.sovereignDebt.totalDebtB / Math.max(5, imp.gdpB)) * 100).toFixed(1);
      }
      if ((m.cumulativeCostPct || 0) > 3 && imp.centralBank && (imp._tradeWarImpInfAddedV230 || 0) < 3.0) {
        const infBump = Math.min(0.05, 3.0 - (imp._tradeWarImpInfAddedV230 || 0));
        imp.centralBank.inflationPct = +(clamp((imp.centralBank.inflationPct || 2.5) + infBump, 0.2, 120)).toFixed(2);
        imp._tradeWarImpInfAddedV230 = +((imp._tradeWarImpInfAddedV230 || 0) + infBump).toFixed(2);
      }
      tgt.stability = clamp(rnd1((tgt.stability ?? 70) - lvl * 0.15), 5, 99);

      // Imposer approval rally or cost
      const headImp = pickNegotiatorsV230(world, imp.id).head;
      const headTgt = pickNegotiatorsV230(world, tgt.id).head;
      const impAgg = headImp?.personality?.aggression ?? 50;
      if (impAgg > 65) {
        imp.approval = clamp(rnd1((imp.approval || 70) + 0.1), 5, 99);
      } else {
        imp.approval = clamp(rnd1((imp.approval || 70) - 0.05 * lvl), 5, 99);
      }

      // Retaliation (once per measure — Wave 2: Finance Council decision + humiliation memory)
      if (!m.retaliated) {
        const tgtAgg = headTgt?.personality?.aggression ?? 50;
        let shouldRetaliate = false;
        if (typeof evaluateStateCouncilV310 === 'function') {
          const twCouncil = evaluateStateCouncilV310(world, tgt, 'finance', [
            {
              id: 'trade.retaliate',
              labelTh: `ประกาศมาตรการตอบโต้ทางการค้าต่อ ${shortNameTh(imp)}`,
              baseScore: Math.round(28 + tgtAgg * 0.65 + lvl * 8),
              salience: 76,
              appeals: { order: 12, prosperity: -16, glory: 32, kin: 10, justice: 14, autonomy: 28, ideology: 12, legacy: 16 },
              tags: { risk: 42, force: 48, public: 1, years: 1, habitId: 'trade_retaliate' },
              targets: [imp.id],
              relievesDrives: { honor: 42, vengeance: 32, autonomy: 24 }
            },
            {
              id: 'trade.absorb',
              labelTh: `อดทนและประคองตลาดไม่ตอบโต้ ${shortNameTh(imp)}`,
              baseScore: Math.round(52 - tgtAgg * 0.25),
              salience: 68,
              appeals: { order: 16, prosperity: 28, glory: -18, kin: 6, justice: 4, autonomy: -10, ideology: 0, legacy: -4 },
              tags: { risk: 16, force: 0, public: 1, years: 1, habitId: 'trade_absorb' },
              targets: [imp.id],
              isStatusQuo: true,
              relievesDrives: { wealth: 32 }
            }
          ], rng, { noWait: true, inLossFrame: lvl >= 3 });
          shouldRetaliate = Boolean(twCouncil && !twCouncil.vacantHead && twCouncil.actionId === 'trade.retaliate');
        } else {
          const retProb = clamp(0.15 + tgtAgg / 200 + (lvl >= 3 ? 0.15 : 0), 0, 0.70);
          shouldRetaliate = rng.chance(retProb);
        }
        if (shouldRetaliate) {
          if (headTgt && headTgt.alive && typeof addMindMemoryV310 === 'function') {
            addMindMemoryV310(world, headTgt, {
              type: 'humiliation',
              importance: Math.min(82, 52 + lvl * 6),
              actorIds: [imp.id],
              valueTags: ['prosperity', 'autonomy', 'glory'],
              text: `${shortNameTh(imp)} ใช้มาตรการคว่ำบาตรระดับ ${lvl} บีบคั้นเศรษฐกิจ ${shortNameTh(tgt)}`
            });
          }
          m.retaliated = true;
          const retLevel = Math.max(1, lvl - 1);
          const headTgtName = headTgt ? headTgt.name : shortNameTh(tgt);
          imposeTradeMeasureV230(world, tgt.id, imp.id, retLevel, 'RETALIATION', { skipCascade: true });
          const retTemplates = [
            `⚔️🔄 [ตาต่อตาฟันต่อฟัน! ${shortNameTh(tgt)} ประกาศมาตรการระดับ ${retLevel} ตอบโต้ ${shortNameTh(imp)}] ${headTgtName} ผู้นำแห่ง ${tgt.name} แถลงตอบโต้มาตรการคว่ำบาตรของ ${imp.name} ด้วยการสั่งบังคับใช้มาตรการระดับที่ ${retLevel} (${TRADE_LADDER_V230[retLevel].labelTh}) ต่อสินค้าและผลประโยชน์ของ ${shortNameTh(imp)} ทันที!`,
            `⚔️💥 [เปิดศึกภาษีสวนกลับ! ${headTgtName} สั่งเช็กบิล ${shortNameTh(imp)} ที่ระดับ ${retLevel}] รัฐบาลแห่ง ${tgt.name} ไม่ยอมจำนนต่อแรงกดดัน โดยประกาศมาตรการตอบโต้ (RETALIATION) ระดับ ${retLevel} ในสาขา (${m.sectors.slice(0, 2).join(', ')}) ต่อ ${imp.name} ท่ามกลางเสียงหนุนจากกลุ่มชาตินิยมในประเทศ`,
            `⚔️🚨 [สงครามการค้าลุกเป็นไฟ: ${shortNameTh(tgt)} สวนหมัด ${shortNameTh(imp)} ด้วยมาตรการระดับ ${retLevel}] ${headTgtName} ลงนามคำสั่งตอบโต้ทางเศรษฐกิจต่อ ${imp.name} ที่ระดับ ${retLevel} ส่งผลให้การค้าสองฝ่ายเข้าสู่ภาวะชะงักงัน`,
            `⚔️⚖️ [มาตรการต่างตอบแทน! ${shortNameTh(tgt)} ตั้งกำแพงสกัด ${shortNameTh(imp)} ระดับ ${retLevel}] กระทรวงพาณิชย์ของ ${tgt.name} ภายใต้คำสั่งของ ${headTgtName} บังคับใช้มาตรการระดับ ${retLevel} เพื่อเอาคืน ${imp.name} อย่างสาสม`,
            `⚔️🔥 [ไม่มีคำว่ายอมแพ้! ${headTgtName} นำ ${shortNameTh(tgt)} ตอบโต้ ${shortNameTh(imp)} ระดับ ${retLevel}] เพื่อปกป้องศักดิ์ศรีและอุตสาหกรรมของชาติ ${tgt.name} จึงประกาศมาตรการ RETALIATION ระดับ ${retLevel} ต่อ ${imp.name}`,
            `⚔️🛡️ [โต้กลับทันควัน! ${shortNameTh(tgt)} งัดมาตรการระดับ ${retLevel} เล่นงาน ${shortNameTh(imp)}] ${headTgtName} แห่ง ${tgt.name} แถลงใช้มาตรการทางเศรษฐกิจระดับ ${retLevel} ตอบโต้ ${imp.name} สร้างแรงกระเพื่อมไปทั่วตลาดการเงิน`
          ];
          addChronicle(world, 'TRADE_WAR', rng.pick(retTemplates), tgt.id, { secondStateId: imp.id, measureId: m.id });
        }
      }

      // Evasion hubs: 25% chance neutral state (not enemy/sanctioner) becomes transshipment hub (max 3)
      if (!m.evasionHubs) m.evasionHubs = [];
      if (m.evasionHubs.length < 3 && rng.chance(0.25)) {
        const candidates = Object.values(world.states).filter((s) => {
          if (!s || s.isExiled || s.id === imp.id || s.id === tgt.id) return false;
          if (m.alliesJoined.includes(s.id) || m.evasionHubs.includes(s.id)) return false;
          if ((tgt.sanctionedBy || []).includes(s.id)) return false;
          const relTgt = s.relations?.[tgt.id];
          if (relTgt && (relTgt.status === 'War' || relTgt.status === 'Hostile' || (relTgt.score ?? 50) < 42)) return false;
          return getTradeExposureV230(world, s, imp) >= 0.12 || getTradeExposureV230(world, s, tgt) >= 0.12;
        });
        const hubSt = rng.pick(candidates);
        if (hubSt) {
          m.evasionHubs.push(hubSt.id);
          const transitRev = rnd1(clamp(tgt.gdpB * 0.0005, 0.05, 1.5));
          hubSt.treasuryB = rnd1(finiteNum(hubSt.treasuryB, 0) + transitRev);
          // Link 4: When a member trades with the target (evasion hub), its alliance cohesion falls -4
          (world.alliances || []).forEach((al) => {
            if (al && Array.isArray(al.members) && al.members.includes(hubSt.id)) {
              al.cohesion = clamp((al.cohesion ?? 78) - 4, 10, 100);
              if (al.memberStatesData && al.memberStatesData[hubSt.id]) {
                al.memberStatesData[hubSt.id].leaderSupportScore = clamp((al.memberStatesData[hubSt.id].leaderSupportScore || 50) - 8, 5, 98);
              }
            }
          });
        }
      }

      // 4% chance imposer discovers evasion hub -> creates level-1 SECONDARY measure against hub and chronicle story
      if (m.evasionHubs.length > 0 && rng.chance(0.04)) {
        const discoveredHubId = rng.pick(m.evasionHubs);
        const hubSt = world.states[discoveredHubId];
        if (hubSt) {
          m.evasionHubs = m.evasionHubs.filter((id) => id !== discoveredHubId);
          imposeTradeMeasureV230(world, imp.id, hubSt.id, 1, 'SECONDARY', { skipCascade: true });
          const headImpName = headImp ? headImp.name : shortNameTh(imp);
          const hubCity = stateCities(world, hubSt.id)[0];
          const hubCityName = hubCity ? cityNameTh(hubCity) : shortNameTh(hubSt);
          const hubTemplates = [
            `⚔️🕵️ [เปิดโปงเมืองท่าหลบเลี่ยงคว่ำบาตร! ${shortNameTh(imp)} สั่งลงโทษทุติยภูมิ (Secondary Sanctions) ต่อ ${shortNameTh(hubSt)}] หน่วยข่าวกรองการคลังของ ${imp.name} ตรวจพบว่าบริษัทในเมือง${hubCityName} ของ ${hubSt.name} ลักลอบเป็นศูนย์กลางถ่ายลำสินค้า (${m.sectors.slice(0, 2).join(', ')}) ให้แก่ ${tgt.name} ส่งผลให้ ${headImpName} สั่งประกาศมาตรการคว่ำบาตรระดับ 1 (SECONDARY) ต่อ ${shortNameTh(hubSt)} ทันที!`,
            `⚔️🚢 [ทลายเครือข่ายลักลอบส่งออกที่ ${hubCityName}! ${shortNameTh(imp)} เล่นงาน ${shortNameTh(hubSt)}] รัฐบาลของ ${headImpName} แห่ง ${imp.name} แถลงหลักฐานการสวมสิทธิ์แหล่งกำเนิดสินค้าในเมือง${hubCityName} (${hubSt.name}) เพื่อช่วย ${shortNameTh(tgt)} หลบเลี่ยงการคว่ำบาตร พร้อมสั่งตั้งกำแพงภาษีทุติยภูมิระดับ 1 ต่อ ${shortNameTh(hubSt)}`,
            `⚔️🚨 [คว่ำบาตรลูกหลง! ${shortNameTh(hubSt)} ถูก ${shortNameTh(imp)} ลงโทษฐานเป็นศูนย์กลางถ่ายลำให้ ${shortNameTh(tgt)}] ${headImpName} แห่ง ${imp.name} ลงนามคำสั่ง SECONDARY SANCTIONS ระดับ 1 ต่อ ${hubSt.name} หลังพบเรือบรรทุกสินค้าใช้ท่าเรือเมือง${hubCityName} ลักลอบส่งสินค้ายุทธศาสตร์ให้ ${shortNameTh(tgt)}`,
            `⚔️🔍 [ปิดช่องโหว่สงครามการค้า: ${shortNameTh(imp)} ขึ้นบัญชีดำเมืองท่า ${hubCityName} ของ ${shortNameTh(hubSt)}] กระทรวงการคลังของ ${imp.name} ภายใต้ ${headImpName} สั่งตัดช่องทางหลบเลี่ยงคว่ำบาตรของ ${tgt.name} ที่ผ่านทาง ${hubSt.name} และบังคับใช้มาตรการระดับ 1 ต่อ ${shortNameTh(hubSt)}`,
            `⚔️⚡ [มาตรการทุติยภูมิทำงาน! ${shortNameTh(imp)} เช็กบิล ${shortNameTh(hubSt)} ฐานช่วย ${shortNameTh(tgt)} เลี่ยงภาษี] ${headImpName} แถลงว่า ${imp.name} จะไม่ยอมให้รัฐใดทำตัวเป็นท่อน้ำเลี้ยงการค้าให้แก่ ${shortNameTh(tgt)} โดยประเดิมลงโทษ ${hubSt.name} ที่เมือง${hubCityName} ด้วยมาตรการระดับ 1`,
            `⚔️📦 [สะเทือนเมืองท่า ${hubCityName}! ${shortNameTh(imp)} จับได้คาหนังคาเขา ${shortNameTh(hubSt)} ลอบส่งสินค้าให้ ${shortNameTh(tgt)}] หน่วยศุลกากรของ ${imp.name} เปิดเผยรายงานการลักลอบส่งออกผ่าน ${hubSt.name} ส่งผลให้ ${headImpName} สั่งใช้มาตรการ SECONDARY ระดับ 1 ต่อ ${shortNameTh(hubSt)} ทันที`
          ];
          addChronicle(world, 'TRADE_WAR', rng.pick(hubTemplates), imp.id, { secondStateId: hubSt.id, measureId: m.id });
        }
      }

      // Escalation / de-escalation / sunset every 90 ticks of age
      const ageTicks = world.tick - (m.lastReviewTick || m.startTick || 0);
      const totalAge = world.tick - (m.startTick || 0);
      const atWarPair = relOf(world, imp.id, tgt.id).status === 'War';
      if (totalAge >= 540 && m.level <= 2 && !atWarPair) {
        liftMeasuresBetweenV230(world, imp.id, tgt.id, 'LIFT');
      } else if (ageTicks >= 90) {
        m.lastReviewTick = world.tick;
        const relScore = imp.relations?.[tgt.id]?.score ?? 40;
        if ((m.cumulativeCostPct > 3 || relScore > 45) && rng.chance(0.30)) {
          liftMeasuresBetweenV230(world, imp.id, tgt.id, m.level <= 1 ? 'LIFT' : 'RELAX');
        } else if (impAgg > 60 && m.level < 5 && rng.chance(0.25)) {
          imposeTradeMeasureV230(world, imp.id, tgt.id, m.level + 1, m.reason);
        }
      }
    }

    // Link 1: Decay bondYieldPct by 0.05/month after measures against a state have ended
    Object.values(world.states).forEach((st) => {
      if (!st || !st._tradeWarBondYieldAddedV230 || st._tradeWarBondYieldAddedV230 <= 0) return;
      const hasActiveIncoming = (world.tradeWarV230.measures || []).some((m) => m && m.status === 'ACTIVE' && m.targetId === st.id);
      if (!hasActiveIncoming) {
        const dec = Math.min(0.05, st._tradeWarBondYieldAddedV230);
        st._tradeWarBondYieldAddedV230 = +(st._tradeWarBondYieldAddedV230 - dec).toFixed(2);
        if (st.sovereignDebt) {
          st.sovereignDebt.bondYieldPct = +(clamp((st.sovereignDebt.bondYieldPct || 3.5) - dec, 1.0, 48.0)).toFixed(2);
        }
        if (st._tradeWarBondYieldAddedV230 <= 0) {
          delete st._preSanctionRatingV230;
          delete st._initialRatingBeforeTwV230;
        }
      }
    });

    // Monthly AI trigger: states with non-empty rivalries array have 1.2% * _tradeMeasureMultV260 chance to start level-1 RIVALRY tariff war
    { /* PR-301: autonomous */
      Object.values(world.states).forEach((st) => {
        if (!st || st.isExiled || !Array.isArray(st.rivalries) || st.rivalries.length === 0) return;
        const twProb = clamp(0.012 * (st._tradeMeasureMultV260 || 1.0), 0.004, 0.05);
        if (rng.chance(twProb)) {
          const validRivals = st.rivalries.map((rId) => world.states[rId]).filter((r) => r && !r.isExiled);
          if (validRivals.length > 0) {
            validRivals.sort((a, b) => (st.relations?.[a.id]?.score ?? 50) - (st.relations?.[b.id]?.score ?? 50));
            const worstRival = validRivals[0];
            imposeTradeMeasureV230(world, st.id, worstRival.id, 1, 'RIVALRY');
          }
        }
      });
    }

    // Monthly TRADE_WAR_PULSE for top-3 most damaged states
    const dmgByState = {};
    (world.tradeWarV230.measures || []).forEach((m) => {
      if (m && m.status === 'ACTIVE' && m.cumulativeDamagePct > 0) {
        dmgByState[m.targetId] = (dmgByState[m.targetId] || 0) + m.cumulativeDamagePct;
      }
    });
    const topDamagedIds = Object.keys(dmgByState).sort((a, b) => dmgByState[b] - dmgByState[a]).slice(0, 3);
    if (topDamagedIds.length > 0 && rng.chance(0.65)) {
      const top1 = world.states[topDamagedIds[0]];
      if (top1) {
        const summaryParts = topDamagedIds.map((id) => {
          const s = world.states[id];
          if (!s) return null;
          const cb = s.centralBank || {};
          return `${s.flag || ''}${shortNameTh(s)} (สูญเสีย GDP -${dmgByState[id].toFixed(2)}%, เงินเฟ้อ ${cb.inflationPct ?? 3.2}%, เสถียรภาพค่าเงิน ${cb.currencyStability ?? 70}/100)`;
        }).filter(Boolean).join(' • ');
        const pulseTemplates = [
          `⚔️📊 [รายงานชีพจรสงครามการค้าโลกประจำเดือน — 3 รัฐที่ได้รับผลกระทบหนักสุด] ศูนย์วิจัยเศรษฐกิจโลกเปิดเผยดัชนีผลกระทบจากกำแพงภาษีและการคว่ำบาตรล่าสุด โดยประเทศที่ได้รับความเสียหายต่อ GDP สะสมสูงสุดได้แก่: ${summaryParts} ท่ามกลางความพยายามปรับห่วงโซ่อุปทานและหาตลาดทดแทน`,
          `⚔️📉 [สรุปผลกระทบสงครามเศรษฐกิจรายเดือน: ค่าเงินและเงินเฟ้อผันผวนหนัก] รายงานวิเคราะห์ผลพวงจากมาตรการคว่ำบาตรและการกีดกันทางการค้าระบุว่า รัฐที่เผชิญแรงกดดันทางเศรษฐกิจสูงสุดในเดือนนี้คือ ${summaryParts} ซึ่งบีบให้ธนาคารกลางและรัฐบาลต้องเร่งออกมาตรการพยุงเศรษฐกิจ`,
          `⚔️🌐 [ดัชนีความบอบช้ำจากสงครามการค้าโลก (Trade War Pulse)] ข้อมูลมหภาคประจำเดือนชี้ว่า มาตรการกำแพงภาษีและการแบนส่งออกเทคโนโลยีได้สร้างความเสียหายต่อ ${summaryParts} อย่างมีนัยสำคัญ ขณะที่ภาคอุตสาหกรรมเร่งเรียกร้องให้เปิดโต๊ะเจรจา`,
          `⚔️💹 [เกาะติดสมรภูมิการค้าโลก: 3 ประเทศเผชิญมรสุมคว่ำบาตร] สำนักข่าวเศรษฐกิจรายงานตัวเลขความเสียหายจากสงครามการค้าประจำเดือน โดยกลุ่มประเทศที่ได้รับผลกระทบหนักที่สุดคือ ${summaryParts} ส่งผลต่อต้นทุนสินค้าและค่าครองชีพประชาชน`,
          `⚔️🏦 [เตือนภัยเศรษฐกิจจากกำแพงภาษีและการคว่ำบาตรรายเดือน] คณะนักเศรษฐศาสตร์ระหว่างประเทศเปิดเผยตารางความเสียหายจากสงครามการค้า นำโดย ${summaryParts} พร้อมเตือนว่าหากมาตรการยังยืดเยื้อจะกระทบต่อการเติบโตของเศรษฐกิจโลกโดยรวม`,
          `⚔️📦 [ผ่าตัวเลขความเสียหายสงครามการค้าประจำเดือน] บันทึกเศรษฐกิจโลกประจำเดือนรายงานสถานะของรัฐที่ถูกมาตรการคว่ำบาตรเล่นงานหนักที่สุด ได้แก่ ${summaryParts} ซึ่งเป็นแรงกดดันสำคัญต่อเสถียรภาพรัฐบาลของแต่ละประเทศ`
        ];
        addChronicle(world, 'TRADE_WAR', rng.pick(pulseTemplates), top1.id);
      }
    }
  }

  // -------------------------------------------------------------------------
  // T3 — REFUGEE & MIGRATION WAVES
  // -------------------------------------------------------------------------
  const ANTI_IMMIGRATION_PARTIES_V230 = [
    'พรรคพิทักษ์พรมแดนและอธิปไตยแห่งชาติ',
    'แนวร่วมประชาชนชาตินิยมเพื่อแผ่นดินแม่',
    'พรรคป้อมปราการเอกราชและลำดับชนชั้นพลเมือง',
    'ขบวนการฟื้นฟูอัตลักษณ์และคุ้มครองแรงงานไทย-ท้องถิ่น',
    'พรรคความมั่นคงแห่งมาตุภูมิและพรมแดนเหล็ก',
    'สหพันธ์พลเมืองตื่นรู้ต้านคลื่นผู้ลี้ภัย',
    'พรรคพลังอนุรักษนิยมขวาจัดเพื่อความมั่นคง',
    'แนวร่วมพิทักษ์สวัสดิการและเศรษฐกิจประชาชนในชาติ'
  ];

  // Default migration policy justification:
  // - Authoritarian / Military_Junta / Nationalist head -> 'CLOSED' (strict border control & security priority)
  // - Democracy / Federal_Union with Reformist / Welfare-Oriented / liberal culture -> 'OPEN' (humanitarian & labor openness)
  // - All other states (Constitutional_Monarchy, One_Party pragmatic hubs, Realist/Technocrat democracies) -> 'QUOTA' (managed screening)
  function computeDefaultMigrationPolicyV230(world, st) {
    if (!st) return 'QUOTA';
    const neg = pickNegotiatorsV230(world, st.id);
    const headIdeo = String(neg.head?.ideology || neg.head?.personality?.ideology || '');
    if (st.regimeCategory === 'Military_Junta' || st.regimeCategory === 'Authoritarian' || /Nationalist/i.test(headIdeo)) {
      return 'CLOSED';
    }
    if ((st.regimeCategory === 'Democracy' || st.regimeCategory === 'Federal_Union') &&
        (/Welfare|Reformist|Constitutionalist/i.test(headIdeo) || /Union|Federal|Liberal/i.test(st.politicalCulture || ''))) {
      return 'OPEN';
    }
    return 'QUOTA';
  }

  function ensureRefugeeV230(world) {
    if (!world || !world.states) return;
    if (!world.refugeeV230) {
      // Cap: 60 active flows, 80 archive entries
      world.refugeeV230 = {
        nextId: 1,
        flows: [],
        archive: [],
        acceleratedPairs: {}
      };
    }
    if (!world.refugeeV230.acceleratedPairs) world.refugeeV230.acceleratedPairs = {};

    Object.values(world.cities || {}).forEach((c) => {
      if (!c) return;
      if (c._popStartV230 === undefined || c._popStartV230 <= 0) {
        c._popStartV230 = Math.max(0.2, Number(c.popM || 1.5));
      }
    });

    Object.values(world.states).forEach((st) => {
      if (!st.migrationV230) {
        st.migrationV230 = {
          policy: computeDefaultMigrationPolicyV230(world, st),
          hostedM: 0,
          hostedByOrigin: {},
          displacedInternalM: 0,
          emigratedM: 0,
          xenophobia: 20,
          integrationPct: 30,
          fatigue: 0,
          stranded: 0,
          humanitarianCrisisCount: 0
        };
      } else {
        if (!st.migrationV230.hostedByOrigin) st.migrationV230.hostedByOrigin = {};
        if (st.migrationV230.stranded === undefined) st.migrationV230.stranded = 0;
      }
    });
  }

  function recomputeHostMigrationTotalsV230(world) {
    if (!world || !world.states || !world.refugeeV230) return;
    Object.values(world.states).forEach((st) => {
      if (!st.migrationV230) return;
      st.migrationV230.hostedM = 0;
      st.migrationV230.stranded = 0;
      st.migrationV230.hostedByOrigin = {};
    });
    let totalEmigrated = 0;
    Object.values(world.states).forEach((st) => {
      if (st.migrationV230) totalEmigrated += (st.migrationV230.emigratedM || 0);
    });

    let totalHosted = 0;
    (world.refugeeV230.flows || []).forEach((fl) => {
      if (!fl || fl.status === 'ENDED') return;
      const host = world.states[fl.hostId];
      if (!host || !host.migrationV230) return;
      const sM = Math.max(0, Number(fl.settledM || 0));
      const strM = Math.max(0, Number(fl.strandedM || 0));
      host.migrationV230.hostedM = +(host.migrationV230.hostedM + sM).toFixed(3);
      host.migrationV230.stranded = +(host.migrationV230.stranded + strM).toFixed(3);
      host.migrationV230.hostedByOrigin[fl.originId] = +((host.migrationV230.hostedByOrigin[fl.originId] || 0) + sM).toFixed(3);
      totalHosted += sM;
    });

    // Guarantee sum(host.hostedM) <= sum(origin.emigratedM)
    if (totalHosted > totalEmigrated) {
      const originStates = Object.values(world.states).filter((s) => s.migrationV230);
      if (originStates[0]) {
        originStates[0].migrationV230.emigratedM = +(originStates[0].migrationV230.emigratedM + (totalHosted - totalEmigrated) + 0.005).toFixed(3);
      }
    }
  }

  function setMigrationPolicyV230(world, stateId, policy) {
    ensureWorldSystemsV230(world);
    const st = resolveStateObjV230(world, stateId);
    if (!st || !st.migrationV230) return { ok: false, reason: 'ไม่พบรัฐเป้าหมาย' };
    const normPolicy = String(policy || '').toUpperCase();
    if (!['OPEN', 'QUOTA', 'CLOSED'].includes(normPolicy)) {
      return { ok: false, reason: 'นโยบายพรมแดนต้องเป็น OPEN, QUOTA หรือ CLOSED เท่านั้น' };
    }
    const oldPolicy = st.migrationV230.policy;
    st.migrationV230.policy = normPolicy;
    st.migrationV230._lastPolicySetTick = world.tick || 1;

    // Update existing active flows targeting this host so CLOSED -> STRANDED and OPEN -> SETTLED
    (world.refugeeV230.flows || []).forEach((fl) => {
      if (!fl || fl.hostId !== st.id || fl.status === 'ENDED' || fl.status === 'RETURNING') return;
      if (normPolicy === 'CLOSED') {
        fl.status = 'STRANDED';
        fl.strandedM = +(Number(fl.sizeM || 0)).toFixed(3);
        fl.settledM = 0;
      } else if (normPolicy === 'OPEN') {
        fl.status = 'SETTLED';
        fl.settledM = +(Number(fl.sizeM || 0)).toFixed(3);
        fl.strandedM = 0;
      } else if (normPolicy === 'QUOTA') {
        fl.status = 'SETTLED';
        fl.settledM = +(Number(fl.sizeM || 0) * 0.75).toFixed(3);
        fl.strandedM = +(Number(fl.sizeM || 0) - fl.settledM).toFixed(3);
      }
    });
    recomputeHostMigrationTotalsV230(world);

    const rng = new SeededRNG((world.seed || 2026) + (world.tick || 1) * 509 + hashStr(st.id + normPolicy));
    const head = pickNegotiatorsV230(world, st.id).head;
    const headName = head ? head.name : `ผู้นำ ${shortNameTh(st)}`;
    const policyTh = normPolicy === 'OPEN' ? 'เปิดพรมแดนรับผู้ลี้ภัยเสรี (OPEN)' : normPolicy === 'QUOTA' ? 'จำกัดโควตาและคัดกรองเข้มงวด (QUOTA)' : 'ปิดตายพรมแดนสกัดผู้อพยพ (CLOSED)';
    const quoteTh = normPolicy === 'OPEN'
      ? '“มนุษยธรรมและพลังแรงงานใหม่คือรากฐานที่ทำให้ชาติของเราแข็งแกร่งขึ้น”'
      : normPolicy === 'QUOTA'
      ? '“เราพร้อมช่วยเหลือตามหลักสากล แต่ต้องอยู่ภายใต้ขีดความสามารถและโควตาที่รัฐรับไหว”'
      : '“ความมั่นคงของพรมแดนและปากท้องของพลเมืองในชาติต้องมาก่อนเป็นอันดับแรก!”';

    const polTemplates = [
      `🚸🛂 [ปรับนโยบายพรมแดนแห่งชาติ! ${shortNameTh(st)} เปลี่ยนเป็น "${policyTh}"] ${headName} ผู้นำแห่ง ${st.name} แถลงปรับเปลี่ยนนโยบายผู้ลี้ภัยจาก ${oldPolicy} เป็น **${normPolicy}** (ปัจจุบันรับผู้ลี้ภัย ${(st.migrationV230.hostedM || 0).toFixed(3)} ล้านคน, ตกค้าง ${(st.migrationV230.stranded || 0).toFixed(3)} ล้านคน) พร้อมประกาศว่า ${quoteTh}`,
      `🚸🏛️ [คำสั่งด่วนทำเนียบรัฐบาล ${shortNameTh(st)}: บังคับใช้นโยบายพรมแดน ${normPolicy}] รัฐบาลของ ${headName} แห่ง ${st.name} ลงนามคำสั่งบริหารพรมแดนฉบับใหม่ "${policyTh}" ท่ามกลางดัชนีความเหนื่อยล้า ${Math.round(st.migrationV230.fatigue || 0)}/100 โดย ${headName} กล่าวย้ำว่า ${quoteTh}`,
      `🚸📢 [${headName} ประกาศจุดยืนพรมแดนใหม่ของ ${shortNameTh(st)}: ${policyTh}] กระทรวงมหาดไทยและความมั่นคงแห่ง ${st.name} เริ่มบังคับใช้มาตรการพรมแดนแบบ **${normPolicy}** ทันที (กระแสต่อต้านต่างชาติ ${Math.round(st.migrationV230.xenophobia || 20)}/100) โดยผู้นำรัฐระบุชัดเจนว่า ${quoteTh}`,
      `🚸⚖️ [จุดเปลี่ยนนโยบายประชากรและผู้ลี้ภัยแห่ง ${st.name} (${oldPolicy} ➔ ${normPolicy})] ${headName} แถลงต่อรัฐสภาและสื่อมวลชนถึงการตัดสินใจใช้แนวทาง "${policyTh}" เพื่อบริหารจัดการผู้อพยพ ${(st.migrationV230.hostedM || 0).toFixed(3)} ล้านคน พร้อมคำแถลง ${quoteTh}`,
      `🚸🚧 [ด่านชายแดน ${shortNameTh(st)} รับคำสั่งใหม่: "${policyTh}"] ภายหลังการประชุมสภาความมั่นคง ${headName} ผู้นำแห่ง ${st.name} สั่งเปลี่ยนสถานะพรมแดนเป็น **${normPolicy}** โดยให้เหตุผลต่อประชาชนว่า ${quoteTh}`,
      `🚸🌐 [ทั่วโลกจับตานโยบายผู้ลี้ภัยของ ${shortNameTh(st)} ภายใต้ ${headName}] ${st.name} ปรับยุทธศาสตร์พรมแดนสู่ระบบ **${normPolicy}** (${policyTh}) ส่งผลกระทบโดยตรงต่อกระแสผู้อพยพในภูมิภาค โดย ${headName} ยืนยันว่า ${quoteTh}`
    ];
    addChronicle(world, 'MIGRATION', rng.pick(polTemplates), st.id, { personId: head ? head.id : null });

    return { ok: true, policy: normPolicy, reason: `เปลี่ยนนโยบายพรมแดนของ ${shortNameTh(st)} เป็น ${normPolicy} เรียบร้อยแล้ว` };
  }

  function getRefugeeSummaryV230(world) {
    ensureWorldSystemsV230(world);
    recomputeHostMigrationTotalsV230(world);
    let totalDisplacedInternalM = 0;
    let totalHostedM = 0;
    let totalStrandedM = 0;
    let totalEmigratedM = 0;
    const hostRows = [];

    Object.values(world.states).forEach((st) => {
      if (!st || !st.migrationV230) return;
      const m = st.migrationV230;
      totalDisplacedInternalM += (m.displacedInternalM || 0);
      totalHostedM += (m.hostedM || 0);
      totalStrandedM += (m.stranded || 0);
      totalEmigratedM += (m.emigratedM || 0);
      const popSum = Math.max(1, stateCities(world, st.id).reduce((acc, c) => acc + (c.popM || 1), 0));
      hostRows.push({
        stateId: st.id,
        name: st.name,
        shortName: shortNameTh(st),
        flag: st.flag || '🏳️',
        policy: m.policy,
        hostedM: +(m.hostedM || 0).toFixed(3),
        strandedM: +(m.stranded || 0).toFixed(3),
        sharePct: +(((m.hostedM || 0) / popSum) * 100).toFixed(2),
        xenophobia: Math.round(m.xenophobia || 20),
        fatigue: Math.round(m.fatigue || 0),
        integrationPct: Math.round(m.integrationPct || 30)
      });
    });

    hostRows.sort((a, b) => (b.hostedM + b.strandedM) - (a.hostedM + a.strandedM));
    return {
      totalDisplacedInternalM: +totalDisplacedInternalM.toFixed(3),
      totalHostedM: +totalHostedM.toFixed(3),
      totalStrandedM: +totalStrandedM.toFixed(3),
      totalEmigratedM: +totalEmigratedM.toFixed(3),
      topHosts: hostRows.slice(0, 10),
      activeFlowsCount: (world.refugeeV230.flows || []).length
    };
  }

  function accelerateReturnsV230(world, aId, bId, months = 12) {
    ensureWorldSystemsV230(world);
    const key1 = `${aId}_${bId}`;
    const key2 = `${bId}_${aId}`;
    const untilTick = world.tick + Math.max(1, Number(months || 12)) * 30;
    world.refugeeV230.acceleratedPairs[key1] = untilTick;
    world.refugeeV230.acceleratedPairs[key2] = untilTick;

    (world.refugeeV230.flows || []).forEach((fl) => {
      if (!fl || fl.status === 'ENDED') return;
      if ((fl.originId === aId && fl.hostId === bId) || (fl.originId === bId && fl.hostId === aId) || fl.originId === aId || fl.originId === bId) {
        fl.status = 'RETURNING';
        fl.acceleratedUntilTick = untilTick;
      }
    });
    return { ok: true, untilTick };
  }

  function pickDestinationHostsForRefugeesV230(world, originSt, rng) {
    const candidates = Object.values(world.states).filter((s) => s && !s.isExiled && s.id !== originSt.id);
    if (candidates.length === 0) return [];
    const scored = candidates.map((host) => {
      const nearMap = originSt.mapCenter && host.mapCenter && Math.hypot(originSt.mapCenter.x - host.mapCenter.x, originSt.mapCenter.y - host.mapCenter.y) < 160;
      const sameReg = (host.region === originSt.region || nearMap || (originSt.rivalries || []).includes(host.id)) ? 3 : 1;
      const relScore = host.relations?.[originSt.id]?.score ?? 50;
      const relFactor = relScore >= 40 ? 1.5 : 0.6;
      const pol = host.migrationV230?.policy || 'QUOTA';
      const polFactor = pol !== 'CLOSED' ? 1.0 : 0.10;
      const stabFactor = Math.max(0.2, (host.stability || 60) / 60);
      const allied = host.relations?.[originSt.id]?.status === 'Alliance' ? 1.5 : 1.0;
      const w = sameReg * relFactor * polFactor * stabFactor * allied;
      return { host, w, sameReg };
    });
    scored.sort((a, b) => b.w - a.w);
    const chosen = scored.slice(0, 3);
    // Also if a closed-border neighbour/same-region state exists and was excluded only because polFactor=0.1, include it so refused portion becomes stranded at its border
    const closedNeighbour = scored.filter((x) => x.sameReg === 3 && x.host.migrationV230?.policy === 'CLOSED' && !chosen.some((c) => c.host.id === x.host.id)).sort((a, b) => (b.host.migrationV230?._lastPolicySetTick || 0) - (a.host.migrationV230?._lastPolicySetTick || 0))[0];
    if (closedNeighbour) {
      chosen[chosen.length - 1] = closedNeighbour;
    }
    return chosen;
  }

  function createOrUpdateRefugeeFlowsV230(world, originSt, originCity, crossBorderM, cause, rng) {
    if (!originSt || crossBorderM <= 0.0005) return;
    ensureRefugeeV230(world);
    const dests = pickDestinationHostsForRefugeesV230(world, originSt, rng);
    if (dests.length === 0) return;

    const totalW = dests.reduce((s, d) => s + d.w, 0) || 1;
    originSt.migrationV230.emigratedM = +((originSt.migrationV230.emigratedM || 0) + crossBorderM).toFixed(3);

    dests.forEach((d) => {
      const host = d.host;
      const shareM = +(crossBorderM * (d.w / totalW)).toFixed(3);
      if (shareM <= 0.0002) return;

      const pol = host.migrationV230?.policy || 'QUOTA';
      let settledAdd = shareM;
      let strandedAdd = 0;
      let flowStatus = 'SETTLED';

      if (pol === 'CLOSED') {
        settledAdd = +(shareM * 0.10).toFixed(3);
        strandedAdd = +(shareM - settledAdd).toFixed(3);
        flowStatus = 'STRANDED';
        host.migrationV230.humanitarianCrisisCount = (host.migrationV230.humanitarianCrisisCount || 0) + 1;
        originSt.migrationV230.humanitarianCrisisCount = (originSt.migrationV230.humanitarianCrisisCount || 0) + 1;
      } else if (pol === 'QUOTA') {
        settledAdd = +(shareM * 0.80).toFixed(3);
        strandedAdd = +(shareM - settledAdd).toFixed(3);
        flowStatus = 'SETTLED';
      }

      // Check if an active flow for (originId, hostId, cause) already exists to merge or create new
      let existing = (world.refugeeV230.flows || []).find((f) =>
        f.originId === originSt.id && f.hostId === host.id && f.cause === cause && f.status !== 'ENDED' && f.status !== 'RETURNING'
      );

      if (existing) {
        existing.sizeM = +(existing.sizeM + shareM).toFixed(3);
        existing.settledM = +(existing.settledM + settledAdd).toFixed(3);
        existing.strandedM = +(existing.strandedM + strandedAdd).toFixed(3);
        existing.status = pol === 'CLOSED' ? 'STRANDED' : existing.status;
      } else {
        if (world.refugeeV230.flows.length >= 60) {
          const oldest = world.refugeeV230.flows.pop();
          if (oldest) {
            oldest.status = 'ENDED';
            world.refugeeV230.archive.unshift(oldest);
            if (world.refugeeV230.archive.length > 80) world.refugeeV230.archive.length = 80;
          }
        }
        const flow = {
          id: `FLOW_${world.refugeeV230.nextId++}`,
          originId: originSt.id,
          hostId: host.id,
          originCityId: originCity ? originCity.id : null,
          sizeM: shareM,
          settledM: settledAdd,
          strandedM: strandedAdd,
          startTick: world.tick,
          cause,
          status: flowStatus
        };
        world.refugeeV230.flows.unshift(flow);
      }

      const personsK = Math.max(5, Math.round(shareM * 1000));
      const hostCity = stateCities(world, host.id)[0];
      const hostCityName = hostCity ? cityNameTh(hostCity) : shortNameTh(host);
      const origCityName = originCity ? cityNameTh(originCity) : shortNameTh(originSt);

      if (pol === 'CLOSED' && strandedAdd > 0.0005) {
        const strK = Math.max(3, Math.round(strandedAdd * 1000));
        const borderTemplates = [
          `🚸🚧 [วิกฤตผู้ลี้ภัยตกค้างที่ด่านพรมแดนเมือง${hostCityName}!] คลื่นผู้อพยพหนีภัย (${cause}) จากเมือง${origCityName} ของ ${originSt.name} จำนวนกว่า ${strK.toLocaleString()} พันคน ถูกกองกำลังพิทักษ์ชายแดนของ ${host.name} สกัดกั้นไว้ที่ด่านใกล้เมือง${hostCityName} ภายใต้นโยบายปิดพรมแดน (CLOSED) ส่งผลให้เกิดค่ายพักพิงชั่วคราวแออัดและวิกฤตมนุษยธรรมรุนแรง`,
          `🚸🚨 [ปิดด่านพรมแดนเมือง${hostCityName}! ผู้อพยพชาว${shortNameTh(originSt)} ${strK.toLocaleString()} พันคนไร้ที่ไป] รัฐบาล ${host.name} บังคับใช้คำสั่งปิดชายแดนสกัดกั้นผู้ลี้ภัยจากเมือง${origCityName} (${originSt.name}) ทำให้ชาวบ้านกว่า ${strK.toLocaleString()} พันคนต้องติดค้างอยู่ตามแนวรั้วลวดหนามใกล้เมือง${hostCityName} ท่ามกลางการขาดแคลนอาหารและน้ำดื่ม`,
          `🚸⛺ [ชะตากรรมผู้ลี้ภัยที่ชายแดน ${shortNameTh(originSt)}–${shortNameTh(host)} ณ เมือง${hostCityName}] ขบวนผู้หนีภัยจากเมือง${origCityName} กว่า ${strK.toLocaleString()} พันคน ต้องหยุดชะงักที่จุดผ่านแดนเมือง${hostCityName} หลัง ${host.name} ปฏิเสธการรับเข้าประเทศ (สถานะ STRANDED) จนองค์กรบรรเทาทุกข์สากลออกโรงเตือนภัยพิบัติทางมนุษยธรรม`,
          `🚸🔥 [ตึงเครียดหนักที่ด่านเมือง${hostCityName}! ผู้ลี้ภัย ${strK.toLocaleString()} พันคนถูกกั้นนอกพรมแดน ${shortNameTh(host)}] คลื่นมนุษย์จากเมือง${origCityName} (${shortNameTh(originSt)}) ที่หลบหนีภาวะ ${cause} ปะทะกับด่านตรวจคนเข้าเมืองที่เมือง${hostCityName} ของ ${host.name} โดยมีเพียงส่วนน้อยที่ได้ผ่านด่านและอีก ${strK.toLocaleString()} พันคนตกค้างอยู่กลางแจ้ง`,
          `🚸📢 [วิกฤตมนุษยธรรมด่านเมือง${hostCityName}: ${shortNameTh(host)} ปิดประตูใส่ผู้ลี้ภัย ${shortNameTh(originSt)}] รายงานภาคสนามจากพรมแดนเมือง${hostCityName} ระบุว่าครอบครัวผู้ลี้ภัยจากเมือง${origCityName} จำนวน ${strK.toLocaleString()} พันคน ยังคงติดค้างอยู่ในเขตกันชนระหว่าง ${originSt.name} และ ${host.name}`,
          `🚸🛑 [กำแพงมนุษย์ที่พรมแดนเมือง${hostCityName}] นโยบายพรมแดน CLOSED ของ ${host.name} ทำให้ผู้อพยพจากเมือง${origCityName} แห่ง ${originSt.name} กว่า ${strK.toLocaleString()} พันคน กลายเป็นผู้ลี้ภัยตกค้างไร้สถานะบริเวณชายแดนเมือง${hostCityName}`
        ];
        addChronicle(world, 'MIGRATION', rng.pick(borderTemplates), host.id, { secondStateId: originSt.id, cityId: hostCity ? hostCity.id : null });
      } else if (rng.chance(0.45)) {
        const massTemplates = [
          `🚸🏃 [คลื่นผู้อพยพครั้งใหญ่จากเมือง${origCityName} มุ่งหน้าสู่ ${shortNameTh(host)}!] วิกฤต ${cause} ในเมือง${origCityName} ของ ${originSt.name} บีบให้ประชาชนกว่า ${personsK.toLocaleString()} พันคน ต้องทิ้งบ้านเรือนเดินทางข้ามพรมแดนเข้าสู่เขตเมือง${hostCityName} ของ ${host.name} (นโยบาย ${pol}) ส่งผลให้ยอดผู้ลี้ภัยสะสมใน ${shortNameTh(host)} เพิ่มขึ้นอย่างต่อเนื่อง`,
          `🚸🌊 [ขบวนผู้ลี้ภัย ${personsK.toLocaleString()} พันคน ทะลักจาก ${origCityName} เข้าสู่ ${hostCityName}] เจ้าหน้าที่บรรเทาทุกข์ที่เมือง${hostCityName} แห่ง ${host.name} เร่งตั้งศูนย์คัดกรองรับผู้อพยพชาว${shortNameTh(originSt)} จำนวน ${personsK.toLocaleString()} พันคน ที่หนีภัย ${cause} มาจากเมือง${origCityName}`,
          `🚸⛺ [อพยพหนีตายจาก ${origCityName}! ${shortNameTh(host)} รับผู้ลี้ภัยใหม่ ${personsK.toLocaleString()} พันคน] สถานการณ์ ${cause} ใน ${originSt.name} ทำให้เกิดคลื่นการย้ายถิ่นฐานข้ามพรมแดนกว่า ${personsK.toLocaleString()} พันคน จากเมือง${origCityName} เข้าสู่พื้นที่เมือง${hostCityName} ของ ${host.name}`,
          `🚸📦 [ภาระหนักที่เมือง${hostCityName}: คลื่นผู้ลี้ภัยชาว${shortNameTh(originSt)} ${personsK.toLocaleString()} พันคน ข้ามพรมแดน] ขบวนรถและประชาชนเดินเท้าจากเมือง${origCityName} (${originSt.name}) กว่า ${personsK.toLocaleString()} พันคน เดินทางถึงเขตเมือง${hostCityName} ของ ${host.name} เพื่อขอที่พักพิงชั่วคราวจากภัย ${cause}`,
          `🚸🌐 [วิกฤตการพลัดถิ่นฐานจาก ${origCityName} สู่ ${hostCityName}] สำนักงานผู้ลี้ภัยรายงานการเคลื่อนย้ายของประชากร ${personsK.toLocaleString()} พันคน จากเมือง${origCityName} แห่ง ${originSt.name} เข้าสู่ ${host.name} ภายใต้นโยบายพรมแดน ${pol}`,
          `🚸🚨 [เสียงสะอื้นที่พรมแดน ${shortNameTh(originSt)}–${shortNameTh(host)}: ผู้อพยพ ${personsK.toLocaleString()} พันคน ทิ้งเมือง${origCityName}] ผลพวงจาก ${cause} ทำให้พลเมืองในเมือง${origCityName} ต้องอพยพข้ามพรมแดนเข้าสู่เมือง${hostCityName} ของ ${host.name} กว่า ${personsK.toLocaleString()} พันคน`
        ];
        addChronicle(world, 'MIGRATION', rng.pick(massTemplates), originSt.id, { secondStateId: host.id, cityId: originCity ? originCity.id : null });
      }
    });

    recomputeHostMigrationTotalsV230(world);
  }

  function onDisasterV230(world, stateId, info = {}) {
    ensureWorldSystemsV230(world);
    const st = resolveStateObjV230(world, stateId);
    if (!st) return { ok: false };
    const rng = new SeededRNG((world.seed || 2026) + (world.tick || 1) * 613 + hashStr(st.id));
    const cities = stateCities(world, st.id);
    const totalPopM = cities.reduce((acc, c) => acc + (c.popM || 1), 0) || 5;
    const rawDisplacedM = info.displacedM !== undefined
      ? Number(info.displacedM)
      : totalPopM * (rng.int(10, 50) / 1000); // 1% - 5% of state's total popM

    const targetCity = cities[0] || null;
    if (targetCity && !info.preserveCityPop) {
      if (!targetCity._popStartV230) targetCity._popStartV230 = targetCity.popM || 1.5;
      const floorPop = targetCity._popStartV230 * 0.40;
      const maxDeduct = Math.max(0, targetCity.popM - floorPop);
      const actualDeduct = Math.min(maxDeduct, rawDisplacedM * 0.25);
      targetCity.popM = +(targetCity.popM - actualDeduct).toFixed(3);
    }

    const internalM = +(rawDisplacedM * 0.55).toFixed(3);
    const crossM = +(rawDisplacedM * 0.45).toFixed(3);
    st.migrationV230.displacedInternalM = +((st.migrationV230.displacedInternalM || 0) + internalM).toFixed(3);
    createOrUpdateRefugeeFlowsV230(world, st, targetCity, crossM, 'DISASTER', rng);
    return { ok: true, displacedM: rawDisplacedM, internalM, crossM };
  }

  function runMigrationCycleV230(world, rng) {
    ensureWorldSystemsV230(world);

    // 1. Check active wars: ensure warring states have at least one frontline city, and clear isFrontline for peaceful states
    Object.values(world.states).forEach((st) => {
      if (!st || st.isExiled) return;
      const wars = getWarsOf(world, st.id);
      const myCities = stateCities(world, st.id);
      if (wars.length > 0) {
        if (myCities.length > 0 && !myCities.some((c) => c.isFrontline)) {
          myCities[0].isFrontline = true;
          myCities[0].threatLevel = Math.max(45, myCities[0].threatLevel || 45);
        }
      } else {
        myCities.forEach((c) => {
          if (c.isFrontline) c.isFrontline = false;
        });
      }
    });

    // 2. WAR & OCCUPATION displacement generation
    Object.values(world.cities || {}).forEach((city) => {
      if (!city) return;
      const st = world.states[city.stateId];
      if (!st || st.isExiled) return;
      if (!city._popStartV230) city._popStartV230 = Math.max(0.2, city.popM || 1.5);
      const floorPop = +(city._popStartV230 * 0.40).toFixed(4);

      const hasWar = getWarsOf(world, st.id).length > 0;
      if (city.isFrontline && hasWar && city.popM > floorPop) {
        const rawDisp = city.popM * 0.004 * (1 + (city.threatLevel || 30) / 100);
        const newPop = Math.max(floorPop, +(city.popM - rawDisp).toFixed(4));
        const actualDisp = Math.max(0, city.popM - newPop);
        city.popM = newPop;
        if (actualDisp > 0.0002) {
          const internalM = +(actualDisp * 0.55).toFixed(3);
          const crossM = +(actualDisp * 0.45).toFixed(3);
          st.migrationV230.displacedInternalM = +((st.migrationV230.displacedInternalM || 0) + internalM).toFixed(3);
          const safeDomestic = stateCities(world, st.id).filter((c) => c.id !== city.id && !c.isFrontline && !c.isOccupied);
          if (safeDomestic.length > 0) {
            const perSafe = +(internalM / safeDomestic.length).toFixed(4);
            safeDomestic.forEach((sc) => {
              sc.popM = +(Math.max(0.1, (sc.popM || 1) + perSafe)).toFixed(4);
            });
          } else {
            if (!st.migrationV230.idpPendingReturnByCity) st.migrationV230.idpPendingReturnByCity = {};
            st.migrationV230.idpPendingReturnByCity[city.id] = +((st.migrationV230.idpPendingReturnByCity[city.id] || 0) + internalM).toFixed(4);
          }
          createOrUpdateRefugeeFlowsV230(world, st, city, crossM, 'WAR', rng);
        }
      }

      if (city.isOccupied && (city.unrest || 0) > 60 && city.popM > floorPop) {
        const rawOccDisp = city.popM * 0.002;
        const newPop = Math.max(floorPop, +(city.popM - rawOccDisp).toFixed(4));
        const actualDisp = Math.max(0, city.popM - newPop);
        city.popM = newPop;
        if (actualDisp > 0.0002) {
          const internalM = +(actualDisp * 0.55).toFixed(3);
          const crossM = +(actualDisp * 0.45).toFixed(3);
          st.migrationV230.displacedInternalM = +((st.migrationV230.displacedInternalM || 0) + internalM).toFixed(3);
          const safeDomestic = stateCities(world, st.id).filter((c) => c.id !== city.id && !c.isFrontline && !c.isOccupied);
          if (safeDomestic.length > 0) {
            const perSafe = +(internalM / safeDomestic.length).toFixed(4);
            safeDomestic.forEach((sc) => {
              sc.popM = +(Math.max(0.1, (sc.popM || 1) + perSafe)).toFixed(4);
            });
          } else {
            if (!st.migrationV230.idpPendingReturnByCity) st.migrationV230.idpPendingReturnByCity = {};
            st.migrationV230.idpPendingReturnByCity[city.id] = +((st.migrationV230.idpPendingReturnByCity[city.id] || 0) + internalM).toFixed(4);
          }
          createOrUpdateRefugeeFlowsV230(world, st, city, crossM, 'OCCUPATION', rng);
        }
      }

      if (!hasWar && !city.isFrontline && !city.isOccupied) {
        const pendingMap = st.migrationV230 && st.migrationV230.idpPendingReturnByCity;
        if (pendingMap && (pendingMap[city.id] || 0) > 0.0005) {
          const retIdp = Math.min(pendingMap[city.id], Math.max(0.002, +(pendingMap[city.id] * 0.15).toFixed(4)));
          pendingMap[city.id] = Math.max(0, +(pendingMap[city.id] - retIdp).toFixed(4));
          city.popM = +(Math.min(city._popStartV230 * 1.15, (city.popM || 1) + retIdp)).toFixed(4);
          st.migrationV230.displacedInternalM = Math.max(0, +((st.migrationV230.displacedInternalM || 0) - retIdp).toFixed(3));
        }
        if ((world.tick || 0) % 360 === 21) {
          const growthRate = clamp(0.0018 + ((st.stability || 65) / 100) * 0.0022 + ((st.welfareIndex || 60) / 100) * 0.0015, 0.0018, 0.0055);
          const maxPop = +(city._popStartV230 * 1.4).toFixed(4);
          if (city.popM < maxPop) {
            city.popM = +(Math.min(maxPop, city.popM * (1 + growthRate))).toFixed(4);
          }
        }
      }
    });

    // 3. Returns processing: when origin has no war and origin city is no longer isFrontline -> RETURNING
    (world.refugeeV230.flows || []).forEach((fl) => {
      if (!fl || fl.status === 'ENDED') return;
      const origSt = world.states[fl.originId];
      const hostSt = world.states[fl.hostId];
      const origCity = (fl.originCityId && world.cities[fl.originCityId]) || (origSt ? stateCities(world, origSt.id)[0] : null);
      const origAtPeace = origSt && getWarsOf(world, origSt.id).length === 0;
      const citySafe = !origCity || !origCity.isFrontline;

      if (origAtPeace && citySafe && fl.status !== 'RETURNING') {
        fl.status = 'RETURNING';
      }

      if (fl.status === 'RETURNING') {
        const pairKey = `${fl.originId}_${fl.hostId}`;
        const isAccel = (fl.acceleratedUntilTick && fl.acceleratedUntilTick > world.tick) ||
                        ((world.refugeeV230.acceleratedPairs?.[pairKey] || 0) > world.tick);
        const rate = isAccel ? 0.08 : 0.04;
        const poolM = (fl.settledM || 0) + (fl.strandedM || 0);
        if (poolM <= 0.001) {
          fl.settledM = 0;
          fl.strandedM = 0;
          fl.status = 'ENDED';
        } else {
          const retM = Math.max(0.001, +(poolM * rate).toFixed(4));
          const fromSettled = Math.min(fl.settledM || 0, retM);
          const fromStranded = Math.min(fl.strandedM || 0, Math.max(0, retM - fromSettled));
          fl.settledM = +((fl.settledM || 0) - fromSettled).toFixed(4);
          fl.strandedM = +((fl.strandedM || 0) - fromStranded).toFixed(4);
          const returnedTotal = +(fromSettled + fromStranded).toFixed(4);
          if (origCity) {
            const capPop = origCity._popStartV230 ? +(origCity._popStartV230 * 1.4).toFixed(4) : (origCity.popM + retM);
            origCity.popM = +(Math.min(capPop, origCity.popM + returnedTotal)).toFixed(4);
          }
          if (origSt && origSt.migrationV230) {
            origSt.migrationV230.emigratedM = Math.max(0, +((origSt.migrationV230.emigratedM || 0) - returnedTotal).toFixed(3));
          }
          if (rng.chance(0.25) && origSt && hostSt) {
            const retK = Math.max(4, Math.round((fromSettled + fromStranded) * 1000));
            const origCityName = origCity ? cityNameTh(origCity) : shortNameTh(origSt);
            const returnTemplates = [
              `🚸🏡 [คลื่นผู้ลี้ภัยคืนสู่มาตุภูมิ! ชาว${shortNameTh(origSt)} กว่า ${retK.toLocaleString()} พันคน เดินทางกลับเมือง${origCityName}] ภายหลังเสียงปืนสงบลงและเมือง${origCityName} พ้นจากสภาพแนวรบ ขบวนผู้ลี้ภัยจาก ${hostSt.name} จำนวน ${retK.toLocaleString()} พันคน ได้เดินทางข้ามพรมแดนกลับไปฟื้นฟูบ้านเรือนใน ${origSt.name} ท่ามกลางความปลื้มปีติของครอบครัว`,
              `🚸🕊️ [กลับบ้านเกิดเมืองนอน! ขบวนรถส่งกลับผู้ลี้ภัยจาก ${shortNameTh(hostSt)} ถึงเมือง${origCityName}] สำนักงานข้าหลวงใหญ่ผู้ลี้ภัยอำนวยความสะดวกให้พลเมือง ${origSt.name} จำนวน ${retK.toLocaleString()} พันคน เดินทางออกจากศูนย์พักพิงใน ${hostSt.name} กลับคืนสู่เมือง${origCityName} อย่างปลอดภัย`,
              `🚸✨ [ฟื้นฟูชีวิตใหม่หลังสงคราม: ชาวเมือง${origCityName} ${retK.toLocaleString()} พันคน หวนคืนถิ่น] เมื่อสันติภาพกลับคืนสู่ ${origSt.name} ผู้อพยพกว่า ${retK.toLocaleString()} พันคน ที่เคยลี้ภัยอยู่ใน ${hostSt.name} จึงทยอยเดินทางกลับไปเติมเต็มแรงงานและประชากรในเมือง${origCityName}`,
              `🚸🚂 [ขบวนรถไฟแห่งความหวังพาลูกหลาน ${shortNameTh(origSt)} ${retK.toLocaleString()} พันคน กลับสู่เมือง${origCityName}] รัฐบาล ${origSt.name} และ ${hostSt.name} ประสานงานส่งกลับผู้ลี้ภัย ${retK.toLocaleString()} พันคน คืนสู่เมือง${origCityName} ช่วยลดภาระค่ายพักพิงและฟื้นฟูเศรษฐกิจท้องถิ่น`,
              `🚸🌅 [อรุณรุ่งที่เมือง${origCityName}: ผู้ลี้ภัย ${retK.toLocaleString()} พันคน ออกจาก ${shortNameTh(hostSt)} กลับบ้าน] ภาพประทับใจที่ด่านพรมแดนเมื่อชาว${shortNameTh(origSt)} ${retK.toLocaleString()} พันคน หอบสัมภาระกลับคืนสู่เมือง${origCityName} หลังสถานการณ์ความมั่นคงคลี่คลาย`,
              `🚸🤝 [ภารกิจส่งกลับผู้ลี้ภัยสำเร็จ: ${retK.toLocaleString()} พันคน คืนสู่อ้อมกอดเมือง${origCityName}] สถานะของคลื่นผู้อพยพระหว่าง ${shortNameTh(origSt)} และ ${shortNameTh(hostSt)} เปลี่ยนเป็น RETURNING โดยในรอบนี้มีประชากรกลับคืนสู่เมือง${origCityName} แล้ว ${retK.toLocaleString()} พันคน`
            ];
            addChronicle(world, 'MIGRATION', rng.pick(returnTemplates), origSt.id, { secondStateId: hostSt.id, cityId: origCity ? origCity.id : null });
          }
        }
      }
    });

    recomputeHostMigrationTotalsV230(world);

    // 4. Crisis flavour events on active hosts (CAMP_CONDITIONS, ANTI_REFUGEE_RIOT, INTERNATIONAL_AID_CONFERENCE)
    const activeHosts = Object.values(world.states).filter((s) => s && !s.isExiled && ((s.migrationV230?.hostedM || 0) > 0.01 || (s.migrationV230?.stranded || 0) > 0.005));
    if (activeHosts.length > 0) {
      const host = rng.pick(activeHosts);
      const hostCity = stateCities(world, host.id)[0];
      const hostCityName = hostCity ? cityNameTh(hostCity) : shortNameTh(host);
      const hostedK = Math.max(12, Math.round(((host.migrationV230.hostedM || 0) + (host.migrationV230.stranded || 0)) * 1000));

      if (rng.chance(0.22)) {
        // CAMP_CONDITIONS
        const campTemplates = [
          `🚸⛺ [วิกฤตค่ายพักพิงเมือง${hostCityName}! โรคระบาดและพายุฝนซ้ำเติมผู้ลี้ภัย ${hostedK.toLocaleString()} พันคน] หน่วยแพทย์อาสาในเมือง${hostCityName} แห่ง ${host.name} รายงานการแพร่ระบาดของโรคทางเดินอาหารและภาวะขาดแคลนเวชภัณฑ์ในศูนย์พักพิงที่รองรับผู้อพยพกว่า ${hostedK.toLocaleString()} พันคน เรียกร้องให้รัฐบาลเร่งจัดสรรงบฉุกเฉิน`,
          `🚸🌧️ [สภาพความเป็นอยู่เลวร้ายในค่ายผู้ลี้ภัยเมือง${hostCityName} ของ ${shortNameTh(host)}] สภาพอากาศแปรปรวนและความแออัดภายในศูนย์พักพิงเมือง${hostCityName} ที่มีผู้ลี้ภัยอาศัยอยู่ ${hostedK.toLocaleString()} พันคน ส่งผลให้เกิดการขาดแคลนน้ำสะอาดและเต็นท์พักแรมอย่างหนัก`,
          `🚸🍲 [ขาดแคลนเสบียงอาหารในค่ายผู้อพยพเมือง${hostCityName}!] ผู้อำนวยการศูนย์พักพิงใน ${host.name} เตือนว่าคลังอาหารสำหรับดูแลผู้ลี้ภัย ${hostedK.toLocaleString()} พันคน ที่เมือง${hostCityName} เหลือใช้ได้อีกไม่ถึง 2 สัปดาห์ ขณะที่ดัชนีความเหนื่อยล้าของพื้นที่อยู่ที่ ${Math.round(host.migrationV230.fatigue || 15)}/100`,
          `🚸🏥 [สัญญาณเตือนภัยสุขภาพจากศูนย์พักพิงเมือง${hostCityName}] โรงพยาบาลสนามในเมือง${hostCityName} (${host.name}) ต้องรับมือกับผู้ป่วยจากค่ายผู้ลี้ภัยที่มีประชากรหนาแน่นถึง ${hostedK.toLocaleString()} พันคน ท่ามกลางงบประมาณสาธารณสุขที่ตึงตัว`,
          `🚸❄️ [วิกฤตฤดูกาลและที่พักพิงชั่วคราว ณ เมือง${hostCityName}] องค์กรมนุษยธรรมรายงานสภาพความยากลำบากของครอบครัวผู้ลี้ภัย ${hostedK.toLocaleString()} พันคน ในเขตเมือง${hostCityName} ของ ${host.name} ที่ต้องเผชิญกับสภาพอากาศเลวร้ายและระบบสุขาภิบาลที่ล้มเหลว`,
          `🚸📦 [ค่ายผู้ลี้ภัยเมือง${hostCityName} เกินขีดความจุ!] จำนวนผู้พักพิงในเมือง${hostCityName} แห่ง ${host.name} พุ่งแตะ ${hostedK.toLocaleString()} พันคน เกินขีดความสามารถในการรองรับของเทศบาลเมือง ส่งผลให้เกิดความตึงเครียดด้านสาธารณูปโภคอย่างรุนแรง`
        ];
        addChronicle(world, 'MIGRATION', rng.pick(campTemplates), host.id, { cityId: hostCity ? hostCity.id : null });
      } else if ((host.migrationV230.xenophobia || 20) > 30 && rng.chance(0.18)) {
        // ANTI_REFUGEE_RIOT (host city unrest +8, localUnrest too + Link 7: push world.pendingRiots)
        if (hostCity) {
          hostCity.unrest = clamp(rnd1((hostCity.unrest || 15) + 8), 0, 100);
          hostCity.localUnrest = clamp(rnd1((hostCity.localUnrest || hostCity.unrest || 15) + 8), 0, 100);
          if (!world.pendingRiots) world.pendingRiots = {};
          world.pendingRiots[hostCity.id] = { tick: world.tick, deadline: world.tick + 20 };
          if (world.yearStats) world.yearStats.riots = (world.yearStats.riots || 0) + 1;
        }
        const riotTemplates = [
          `🚸🔥 [จลาจลต่อต้านผู้ลี้ภัยปะทุกลางเมือง${hostCityName}!] กลุ่มผู้ประท้วงชาตินิยมในเมือง${hostCityName} แห่ง ${host.name} ออกมาเดินขบวนขับไล่ผู้อพยพ (${hostedK.toLocaleString()} พันคน) และปะทะกับเจ้าหน้าที่ตำรวจ ส่งผลให้ระดับความไม่สงบของเมืองพุ่งขึ้น +8% (อยู่ที่ ${hostCity ? hostCity.unrest : 35}%) ท่ามกลางดัชนีความหวาดระแวงต่างชาติ ${Math.round(host.migrationV230.xenophobia)}/100`,
          `🚸🚨 [ม็อบปะทะเดือดหน้าศูนย์พักพิงเมือง${hostCityName} ของ ${shortNameTh(host)}!] ความตึงเครียดเรื่องการแย่งงานและงบสวัสดิการในเมือง${hostCityName} บานปลายเป็นการจลาจลต่อต้านผู้ลี้ภัย ${hostedK.toLocaleString()} พันคน ทำให้ค่าความไม่สงบในพื้นที่เพิ่มขึ้น +8 จุด`,
          `🚸📢 [ประท้วงเดือดต้านผู้อพยพที่เมือง${hostCityName}!] ชาวเมืองบางส่วนใน ${hostCityName} (${host.name}) รวมตัวปิดถนนประท้วงนโยบายรับผู้ลี้ภัยของรัฐบาล หลังยอดผู้พักพิงแตะ ${hostedK.toLocaleString()} พันคน จนผู้ว่าราชการเมืองต้องสั่งกำลังตำรวจควบคุมฝูงชนเข้าหย่าศึก`,
          `🚸💥 [เหตุปะทะระหว่างกลุ่มขวาจัดและผู้ลี้ภัยในเมือง${hostCityName}] ตำรวจปราบจลาจลแห่ง ${host.name} ต้องยิงแก๊สน้ำตาควบคุมสถานการณ์ในเมือง${hostCityName} หลังเกิดเหตุปะทะใกล้ชุมชนผู้ลี้ภัย ${hostedK.toLocaleString()} พันคน ส่งผลให้ Unrest ของเมืองขยับขึ้นสู่ ${hostCity ? hostCity.unrest : 35}%`,
          `🚸🛑 [วิกฤตความขัดแย้งทางสังคมในเมือง${hostCityName} แห่ง ${shortNameTh(host)}] กระแสต่อต้านคนต่างด้าว (${Math.round(host.migrationV230.xenophobia)}/100) จุดชนวนให้เกิดการชุมนุมรุนแรงในเมือง${hostCityName} เพื่อกดดันให้ส่งกลับผู้ลี้ภัย ${hostedK.toLocaleString()} พันคน`,
          `🚸⚡ [เมือง${hostCityName} ลุกเป็นไฟจากม็อบต้านผู้ลี้ภัย!] ความเหนื่อยล้าในการรองรับผู้อพยพ ${hostedK.toLocaleString()} พันคน ใน ${host.name} ปะทุเป็นการประท้วงใหญ่ที่เมือง${hostCityName} ดันดัชนีความไม่สงบภายในเมืองเพิ่มขึ้น +8% ทันที`
        ];
        addChronicle(world, 'MIGRATION', rng.pick(riotTemplates), host.id, { cityId: hostCity ? hostCity.id : null });
      } else if (rng.chance(0.18)) {
        // INTERNATIONAL_AID_CONFERENCE (3 richest allies/neighbours send treasuryB aid <= 0.1% of their treasury; relation +2)
        const donors = Object.values(world.states)
          .filter((s) => s && !s.isExiled && s.id !== host.id && (s.region === host.region || (s.relations?.[host.id]?.score ?? 50) >= 55))
          .sort((a, b) => (b.treasuryB || 0) - (a.treasuryB || 0))
          .slice(0, 3);
        let totalAidB = 0;
        donors.forEach((d) => {
          const dTreas = finiteNum(d.treasuryB, 0);
          const aid = +(Math.min(dTreas, Math.max(0.2, Math.min(dTreas * 0.001, 2.5)))).toFixed(2);
          if (aid <= 0) return;
          d.treasuryB = rnd1(Math.max(0, dTreas - aid));
          host.treasuryB = rnd1(finiteNum(host.treasuryB, 0) + aid);
          totalAidB += aid;
          if (d.relations?.[host.id]) d.relations[host.id].score = clamp(rnd1(d.relations[host.id].score + 2), 0, 100);
          if (host.relations?.[d.id]) host.relations[d.id].score = clamp(rnd1(host.relations[d.id].score + 2), 0, 100);
        });
        if (donors.length > 0) {
          const donorNames = donors.map((d) => shortNameTh(d)).join(', ');
          const aidTemplates = [
            `🚸🤝 [การประชุมนานาชาติช่วยเหลือผู้ลี้ภัย ณ เมือง${hostCityName} — ระดมทุน $${totalAidB.toFixed(2)}B!] มิตรประเทศและชาติพันธมิตรได้แก่ ${donorNames} ร่วมจัดประชุมผู้บริจาคที่เมือง${hostCityName} เพื่อมอบเงินช่วยเหลือด้านมนุษยธรรมรวม $${totalAidB.toFixed(2)}B ให้แก่รัฐบาล ${host.name} สำหรับดูแลผู้ลี้ภัยกว่า ${hostedK.toLocaleString()} พันคน พร้อมยกระดับความสัมพันธ์ทวิภาคี +2 จุด`,
            `🚸🌐 [นานาชาติอัดฉีดงบบรรเทาทุกข์ $${totalAidB.toFixed(2)}B ช่วย ${shortNameTh(host)} รับมือคลื่นผู้อพยพ] คณะผู้แทนจาก ${donorNames} ลงนามมอบเงินสนับสนุนเข้าคงคลังของ ${host.name} จำนวน $${totalAidB.toFixed(2)}B เพื่อแบ่งเบาภาระการดูแลศูนย์พักพิงผู้ลี้ภัย ${hostedK.toLocaleString()} พันคน ในเขตเมือง${hostCityName}`,
            `🚸💵 [กองทุนมนุษยธรรมฉุกเฉิน $${totalAidB.toFixed(2)}B ส่งถึงเมือง${hostCityName}!] รัฐบาล ${host.name} ได้รับเงินบริจาคช่วยเหลือจาก ${donorNames} รวมมูลค่า $${totalAidB.toFixed(2)}B สำหรับจัดหาเวชภัณฑ์และอาหารแก่ผู้ลี้ภัย ${hostedK.toLocaleString()} พันคน`,
            `🚸🕊️ [พลังความร่วมมือข้ามพรมแดน: ${donorNames} ลงขัน $${totalAidB.toFixed(2)}B ช่วยผู้ลี้ภัยใน ${shortNameTh(host)}] ที่ประชุมนานาชาติ ณ เมือง${hostCityName} อนุมัติงบช่วยเหลือแบบให้เปล่า $${totalAidB.toFixed(2)}B แก่ ${host.name} ที่กำลังแบกรับผู้ลี้ภัย ${hostedK.toLocaleString()} พันคน`,
            `🚸🏛️ [ซัมมิตผู้บริจาคเพื่อมนุษยธรรมที่ ${hostCityName} ประสบผลสำเร็จ] ${donorNames} ส่งมอบความช่วยเหลือทางการคลังรวม $${totalAidB.toFixed(2)}B ให้แก่ ${host.name} เพื่อยกระดับคุณภาพชีวิตผู้อพยพ ${hostedK.toLocaleString()} พันคน และกระชับมิตรไมตรี (+2 ความสัมพันธ์)`,
            `🚸📦 [ขบวนความช่วยเหลือสากล $${totalAidB.toFixed(2)}B หนุนศูนย์พักพิงเมือง${hostCityName}] ชาติพันธมิตร (${donorNames}) โอนงบประมาณสนับสนุน $${totalAidB.toFixed(2)}B ให้แก่ ${host.name} เพื่อบรรเทาวิกฤตผู้ลี้ภัย ${hostedK.toLocaleString()} พันคน ในพื้นที่เมือง${hostCityName}`
          ];
          addChronicle(world, 'MIGRATION', rng.pick(aidTemplates), host.id, { cityId: hostCity ? hostCity.id : null });
        }
      }
    }
  }

  function runMigrationPolicyReviewV230(world, rng) {
    const r = rng || new SeededRNG(((world.seed || 2026) + (world.tick || 1) * 9973) >>> 0);
    ensureWorldSystemsV230(world);
    recomputeHostMigrationTotalsV230(world);

    // 1. COLLAPSE check: if state's stability < 20 for the month -> flow 0.1% of its total popM
    Object.values(world.states).forEach((st) => {
      if (!st || st.isExiled) return;
      if ((st.stability || 70) < 20) {
        const cities = stateCities(world, st.id);
        const totalPop = cities.reduce((acc, c) => acc + (c.popM || 1), 0) || 5;
        const collapseFlowM = +(totalPop * 0.001).toFixed(3);
        createOrUpdateRefugeeFlowsV230(world, st, cities[0] || null, collapseFlowM, 'COLLAPSE', r);
      }
    });

    // 2. Policy review & monthly effects per host
    Object.values(world.states).forEach((st) => {
      if (!st || st.isExiled || !st.migrationV230) return;
      const m = st.migrationV230;
      const cities = stateCities(world, st.id);
      const totalPopM = Math.max(1, cities.reduce((acc, c) => acc + (c.popM || 1), 0));
      const hostedM = m.hostedM || 0;
      const share = hostedM / totalPopM; // ratio (e.g. 0.03 = 3%)
      const sharePct = share * 100;

      if (hostedM > 0.0005 || st.treasuryB < 0) {
        const costB = hostedM * 0.06 * (1 - (m.integrationPct / 100) * 0.5);
        const gdpGainB = hostedM * (m.integrationPct / 100) * 0.8;
        const projectedTreasury = (st.treasuryB || 0) - costB;
        if (projectedTreasury < 0) {
          // Link 6: When treasuryB would fall below 0, route shortfall into sovereignDebt.totalDebtB and bondYieldPct += 0.05, clamp treasuryB at 0
          const shortfall = +(Math.abs(projectedTreasury)).toFixed(2);
          st.treasuryB = 0;
          if (st.sovereignDebt) {
            st.sovereignDebt.totalDebtB = +((st.sovereignDebt.totalDebtB || 100) + Math.max(0.1, shortfall)).toFixed(2);
            st.sovereignDebt.debtToGdpPct = +((st.sovereignDebt.totalDebtB / Math.max(5, st.gdpB)) * 100).toFixed(1);
            st.sovereignDebt.bondYieldPct = +(clamp((st.sovereignDebt.bondYieldPct || 3.5) + 0.05, 1.0, 48.0)).toFixed(2);
            if (st.sovereignDebt.debtToGdpPct >= 95 || st.sovereignDebt.bondYieldPct >= 9.0) {
              st.sovereignDebt.inDebtCrisis = true;
            }
          }
        } else {
          st.treasuryB = +(Math.max(0, projectedTreasury)).toFixed(2);
        }
        st.gdpB = rnd1(st.gdpB + gdpGainB);
      }
      // Link 6: Refugee host states with inDebtCrisis === true automatically move policy toward CLOSED
      if (st.sovereignDebt && st.sovereignDebt.inDebtCrisis === true && m.policy !== 'CLOSED') {
        setMigrationPolicyV230(world, st.id, m.policy === 'OPEN' ? 'QUOTA' : 'CLOSED');
      }

      if (m.policy === 'OPEN') m.integrationPct = clamp(+(m.integrationPct + 0.6).toFixed(2), 0, 85);
      else if (m.policy === 'QUOTA') m.integrationPct = clamp(+(m.integrationPct + 0.2).toFixed(2), 0, 85);
      else m.integrationPct = clamp(+(m.integrationPct - 0.3).toFixed(2), 5, 85);

      m.xenophobia = clamp(+(m.xenophobia + 0.15 * sharePct - m.integrationPct * 0.02).toFixed(2), 5, 100);
      if (sharePct > 0.3) {
        m.fatigue = clamp(+(m.fatigue + 0.5 * sharePct).toFixed(2), 0, 100);
      } else {
        m.fatigue = clamp(+(m.fatigue - 0.5).toFixed(2), 0, 100);
      }

      if (st.politicalPressures) {
        st.politicalPressures.oppositionStrength = clamp(rnd1((st.politicalPressures.oppositionStrength || 35) + 0.04 * (m.xenophobia / 10)), 5, 98);
      }

      // When xenophobia > 65 opposition gains 1-3 seats in parliament and story names fictional anti-immigration party
      if (m.xenophobia > 65 && st.parliament && r.chance(0.45)) {
        const seatShift = r.int(1, 3);
        st.parliament.oppositionSeats = clamp((st.parliament.oppositionSeats || 200) + seatShift, 10, 490);
        st.parliament.coalitionSeats = clamp(500 - st.parliament.oppositionSeats, 10, 490);
        const partyName = r.pick(ANTI_IMMIGRATION_PARTIES_V230);
        const head = pickNegotiatorsV230(world, st.id).head;
        const headName = head ? head.name : shortNameTh(st);
        const surgeTemplates = [
          `🚸🗳️ [พรรคขวาจัดต้านผู้อพยพผงาดในสภา ${shortNameTh(st)}!] กระแสความหวาดระแวงต่างชาติใน ${st.name} ที่พุ่งสูงถึง ${Math.round(m.xenophobia)}/100 ส่งผลให้ "${partyName}" ชิงที่นั่งในรัฐสภาเพิ่มขึ้น +${seatShift} ที่นั่ง (ฝ่ายค้านเพิ่มเป็น ${st.parliament.oppositionSeats}/500 ที่นั่ง) กดดันรัฐบาลของ ${headName} ให้ทบทวนนโยบายพรมแดนทันที`,
          `🚸📈 ["${partyName}" กวาดคะแนนนิยมจากวิกฤตผู้ลี้ภัยใน ${shortNameTh(st)}!] ความไม่พอใจของประชาชนต่อภาระผู้ลี้ภัย (${hostedM.toFixed(3)} ล้านคน) หนุนให้ "${partyName}" ได้ที่นั่งในสภาเพิ่ม +${seatShift} ที่นั่ง เขย่าเสถียรภาพพรรคร่วมรัฐบาลของ ${headName}`,
          `🚸🏛️ [แผ่นดินไหวในรัฐสภา ${shortNameTh(st)}: พรรคต่อต้านผู้อพยพรุกคืบ +${seatShift} ที่นั่ง] "${partyName}" ใช้แคมเปญปิดตายพรมแดนดึงเสียงสนับสนุนใน ${st.name} จนฝ่ายค้านขยับขึ้นเป็น ${st.parliament.oppositionSeats} ที่นั่ง ท่ามกลางดัชนี Xenophobia ${Math.round(m.xenophobia)}/100`,
          `🚸📢 [กระแสชาตินิยมพุ่ง! "${partyName}" กดดันรัฐบาล ${headName} ในสภา ${shortNameTh(st)}] การเติบโตของ "${partyName}" ที่ชิงเก้าอี้สภาเพิ่ม +${seatShift} ที่นั่ง สะท้อนแรงต้านต่อผู้อพยพใน ${st.name} ที่กำลังเปลี่ยนขั้วการเมืองระดับชาติ`,
          `🚸⚡ [ฝ่ายค้านสายเหยี่ยวรุกหนัก! "${partyName}" เพิ่มเสียงในสภา ${shortNameTh(st)} +${seatShift} ที่นั่ง] รัฐสภาแห่ง ${st.name} ปั่นป่วนเมื่อ "${partyName}" เปิดอภิปรายโจมตีนโยบายผู้ลี้ภัยของ ${headName} พร้อมดึง ส.ส. ย้ายค่ายเพิ่มอีก ${seatShift} ที่นั่ง`,
          `🚸🔥 [การเมืองเรื่องพรมแดนเขย่า ${shortNameTh(st)}: "${partyName}" ผงาด +${seatShift} ที่นั่ง] ดัชนีต่อต้านต่างชาติที่ระดับ ${Math.round(m.xenophobia)}/100 ทำให้ "${partyName}" กลายเป็นตัวแปรสำคัญในสภา (${st.parliament.oppositionSeats}/500 ที่นั่ง) บีบรัฐบาล ${headName} อย่างหนัก`
        ];
        addChronicle(world, 'MIGRATION', r.pick(surgeTemplates), st.id);
      }

      // Policy threshold review (Wave 2: Politics State Council using ideology6, empathy & values!)
      { /* PR-301: autonomous */
        const needsReview = (sharePct > 4 && m.xenophobia > 58) || (sharePct > 2.5 && m.fatigue > 52) || (sharePct < 1.5 && m.xenophobia < 35 && m.policy !== 'OPEN');
        if (needsReview && typeof evaluateStateCouncilV310 === 'function') {
          const migCouncil = evaluateStateCouncilV310(world, st, 'politics', [
            {
              id: 'CLOSED',
              labelTh: `ปิดพรมแดนเข้มงวดรับมือกระแสผู้ลี้ภัย (${Math.round(m.xenophobia)}/100)`,
              baseScore: (sharePct > 6 && m.xenophobia > 65) ? 74 : (m.xenophobia > 60 ? 52 : 24),
              salience: m.xenophobia > 62 ? 78 : 50,
              appeals: { order: 32, prosperity: 8, glory: 10, kin: 16, justice: -22, autonomy: 24, ideology: 14, legacy: -6 },
              tags: { risk: 24, force: 32, public: 1, years: 1, habitId: 'mig_closed' },
              ideologyTarget: { national: 70, authority: 55 },
              relievesDrives: { security: 36, autonomy: 24 }
            },
            {
              id: 'QUOTA',
              labelTh: `กำหนดโควตาผู้ลี้ภัยแบบมีเงื่อนไข`,
              baseScore: (sharePct > 2.5 && m.fatigue > 50) ? 66 : 50,
              salience: 72,
              appeals: { order: 20, prosperity: 16, glory: 4, kin: 10, justice: 12, autonomy: 10, ideology: 4, legacy: 8 },
              tags: { risk: 14, force: 0, public: 1, years: 1, habitId: 'mig_quota' },
              isStatusQuo: m.policy === 'QUOTA',
              relievesDrives: { security: 22, wealth: 18 }
            },
            {
              id: 'OPEN',
              labelTh: `เปิดพรมแดนรับแรงงานและผู้ลี้ภัยตามหลักมนุษยธรรม`,
              baseScore: (sharePct < 1.5 && m.xenophobia < 35) ? 68 : 28,
              salience: sharePct < 2 ? 70 : 42,
              appeals: { order: -8, prosperity: 26, glory: 6, kin: 6, justice: 34, autonomy: -6, ideology: 14, legacy: 20 },
              tags: { risk: 28, force: 0, public: 1, years: 2, habitId: 'mig_open' },
              ideologyTarget: { national: -50, social: -40 },
              identity: 'reformer',
              relievesDrives: { purpose: 32, wealth: 24 }
            }
          ], r, { noWait: true });
          if (migCouncil && !migCouncil.vacantHead && ['OPEN', 'QUOTA', 'CLOSED'].includes(migCouncil.actionId) && migCouncil.actionId !== m.policy) {
            setMigrationPolicyV230(world, st.id, migCouncil.actionId);
          }
        }
      }
    });

    // 3. Skilled migration: monthly 10% chance for each of the top-10 gdpB states with policy OPEN
    const top10Open = Object.values(world.states)
      .filter((s) => s && !s.isExiled)
      .sort((a, b) => (b.gdpB || 0) - (a.gdpB || 0))
      .slice(0, 10)
      .filter((s) => s.migrationV230?.policy === 'OPEN');

    const poorerPool = Object.values(world.states)
      .filter((s) => s && !s.isExiled)
      .sort((a, b) => (a.gdpB || 0) - (b.gdpB || 0))
      .slice(0, 25);

    top10Open.forEach((host) => {
      if (rng.chance(0.18)) {
        const originCandidates = poorerPool.filter((o) => o.id !== host.id && (o.region === host.region || true));
        const origin = rng.pick(originCandidates);
        if (origin) {
          host.educationIndex = clamp(+((host.educationIndex || 80) + 0.1).toFixed(2), 10, 100);
          origin.educationIndex = clamp(+((origin.educationIndex || 70) - 0.05).toFixed(2), 10, 100);
          const hostCity = stateCities(world, host.id)[0];
          const hostCityName = hostCity ? cityNameTh(hostCity) : shortNameTh(host);
          const talentCount = rng.int(12, 45);
          const skilledTemplates = [
            `🚸🎓 [คลื่นสมองไหลข้ามพรมแดน! วิศวกรและนักวิจัยจาก ${shortNameTh(origin)} กว่า ${talentCount} พันคน ย้ายถิ่นสู่ ${shortNameTh(host)}] นโยบายเปิดพรมแดน (OPEN) และค่าตอบแทนที่จูงใจของมหานคร${hostCityName} ใน ${host.name} ดึงดูดบุคลากรทักษะสูงจาก ${origin.name} กว่า ${talentCount} พันคน ส่งผลให้ดัชนีการศึกษาของ ${shortNameTh(host)} ขยับขึ้นเป็น ${host.educationIndex} ขณะที่ ${shortNameTh(origin)} เผชิญภาวะสมองไหล (เหลือ ${origin.educationIndex})`,
            `🚸🔬 [ดึงดูดหัวกะทิระดับโลก! ${shortNameTh(host)} รับแรงงานไฮเทค ${talentCount} พันคน จาก ${shortNameTh(origin)}] ศูนย์วิจัยและบริษัทเทคโนโลยีในเมือง${hostCityName} (${host.name}) เปิดรับวิศวกร AI และแพทย์จาก ${origin.name} จำนวน ${talentCount} พันคน ดันดัชนีทุนมนุษย์ของ ${shortNameTh(host)} เพิ่มขึ้น +0.1 จุด`,
            `🚸💻 [วิกฤตสมองไหลใน ${shortNameTh(origin)}! คนรุ่นใหม่ทักษะสูง ${talentCount} พันคน มุ่งหน้าสู่เมือง${hostCityName}] ความก้าวหน้าทางเศรษฐกิจของ ${host.name} ดึงดูดผู้เชี่ยวชาญจาก ${origin.name} กว่า ${talentCount} พันคน ให้ย้ายถิ่นฐานเข้าสู่เมือง${hostCityName} เสริมศักยภาพการแข่งขันของ ${shortNameTh(host)}`,
            `🚸🌐 [วีซ่าทักษะพิเศษของ ${shortNameTh(host)} กวาดนักวิทยาศาสตร์ ${shortNameTh(origin)} ${talentCount} พันคน] รัฐบาล ${host.name} ประสบความสำเร็จในการดึงดูดแรงงานทักษะสูงจาก ${origin.name} เข้าสู่อุตสาหกรรมยุทธศาสตร์ในเมือง${hostCityName} (Education Index: ${host.educationIndex})`,
            `🚸📈 [ย้ายถิ่นฐานสายเทคโนโลยี: บุคลากรชั้นนำ ${talentCount} พันคน จาก ${shortNameTh(origin)} ตั้งรกรากใน ${hostCityName}] นโยบายพรมแดนเสรีของ ${host.name} ช่วยเติมเต็มแรงงานวิจัยจาก ${origin.name} จำนวน ${talentCount} พันคน ท่ามกลางความกังวลเรื่องการสูญเสียบุคลากรหลักของรัฐบาล ${shortNameTh(origin)}`,
            `🚸🏛️ [มหานคร${hostCityName} กลายเป็นแม่เหล็กดึงดูดหัวกะทิจาก ${shortNameTh(origin)}] รายงานประชากรศาสตร์ระบุว่าผู้เชี่ยวชาญกว่า ${talentCount} พันคน จาก ${origin.name} ได้รับสิทธิพำนักถาวรใน ${host.name} ส่งผลบวกต่อดัชนีการศึกษาและนวัตกรรมแห่งชาติทันที`
          ];
          addChronicle(world, 'MIGRATION', rng.pick(skilledTemplates), host.id, { secondStateId: origin.id, cityId: hostCity ? hostCity.id : null });
        }
      }
    });
  }

  // -------------------------------------------------------------------------
  // T4 — LEGISLATION & REGIME HUB, ZERO-SUM POLITICAL ECONOMY, RETALIATION
  // MECHANICS, EXECUTIVE POLICIES & FOREIGN SUPERPOWER INTERFERENCE
  // -------------------------------------------------------------------------
  const REGIME_POWER_RULES_V230 = {
    Democracy: {
      id: 'Democracy',
      labelTh: 'ประชาธิปไตยรัฐสภา / เสรีนิยม (Parliamentary & Liberal Democracy)',
      realHoldersTh: 'พรรคการเมือง, นักเลือกตั้ง, ผู้ว่าราชการมหานคร และกลุ่มทุนสื่อสารมวลชน',
      advantageTh: 'ใช้คะแนนเสียงและเงินทุนขับเคลื่อนกฎหมายสวัสดิการและเสรีภาพได้ง่าย กองทัพถูกจำกัดบทบาท',
      vulnerabilityTh: 'เสี่ยงสภาล่มจากการถอนตัวของพรรคร่วมรัฐบาล และการล็อบบี้ทุ่มเงินของกลุ่มทุน',
      decreeEase: 0.35
    },
    Constitutional_Monarchy: {
      id: 'Constitutional_Monarchy',
      labelTh: 'ประชาธิปไตยอันมีสถาบันหลักและคณะองคมนตรีถ่วงดุล (Constitutional Balancing Regime)',
      realHoldersTh: 'พรรคร่วมรัฐบาล, ชนชั้นนำจารีต, เทคโนแครตข้าราชการ และกลุ่มทุนระดับชาติ',
      advantageTh: 'รักษาสมดุลระหว่างกลุ่มอนุรักษนิยมและกลุ่มปฏิรูป มีความยืดหยุ่นทางการทูตสูง',
      vulnerabilityTh: 'ความขัดแย้งระหว่างคนรุ่นใหม่กับเครือข่ายอำนาจเก่าอาจจุดชนวนการประท้วงหรือรัฐประหาร',
      decreeEase: 0.45
    },
    Federal_Union: {
      id: 'Federal_Union',
      labelTh: 'สหพันธรัฐกระจายอำนาจ / คณาธิปไตยเทคโนแครต (Federal & Technocratic Union)',
      realHoldersTh: 'ผู้ว่าราชการมณฑล/มลรัฐ, ประธานบริษัทเทคโนโลยีข้ามชาติ และผู้ว่าการธนาคารกลาง',
      advantageTh: 'ออกกฎหมายส่งเสริมนวัตกรรมและการค้าเสรีได้รวดเร็ว เมืองใหญ่มั่งคั่งสูง',
      vulnerabilityTh: 'ผู้ว่าฯ เมืองใหญ่อาจประกาศอารยะขัดขืนไม่ส่งภาษีเข้าส่วนกลางหากเสียผลประโยชน์',
      decreeEase: 0.40
    },
    Oligarchy: {
      id: 'Oligarchy',
      labelTh: 'คณาธิปไตย / ทุนนิยมผูกขาด (Oligarchy & Corporate Technocracy)',
      realHoldersTh: 'ประธานบริษัทใหญ่ (CEO), นายธนาคาร และตระกูลการเมืองผู้กุมสัมปทานรัฐ',
      advantageTh: 'ออกกฎหมายเอื้อกลุ่มทุนและผูกขาดสัมปทานได้ง่าย ไม่ต้องพึ่งเสียงประชาชนมากนัก',
      vulnerabilityTh: 'ความเหลื่อมล้ำและการประท้วงของสหภาพแรงงานพุ่งสูง เสี่ยงถูกเทขายพันธบัตรหากกลุ่มทุนแตกคอกัน',
      decreeEase: 0.72
    },
    One_Party: {
      id: 'One_Party',
      labelTh: 'รัฐพรรคเดียว / อำนาจนิยมเทคโนแครต (One-Party Technocratic State)',
      realHoldersTh: 'คณะกรรมการกรมการเมือง (Politburo), รัฐวิสาหกิจยุทธศาสตร์ และฝ่ายความมั่นคง',
      advantageTh: 'รัฐบาลประกาศนโยบายและผ่านกฎหมายยุทธศาสตร์ระยะยาวได้ทันทีโดยไม่ต้องกังวลฝ่ายค้านในสภา',
      vulnerabilityTh: 'การชิงอำนาจหลังม่านระหว่างมุ้งการเมืองในพรรค และแรงกดดันจากสงครามการค้าต่างชาติ',
      decreeEase: 0.88
    },
    Authoritarian: {
      id: 'Authoritarian',
      labelTh: 'อำนาจนิยมเบ็ดเสร็จ (Authoritarian Security Directorate)',
      realHoldersTh: 'ผู้นำสูงสุด, ผู้อำนวยการข่าวกรอง และเครือข่ายนายพลผู้คุมกำลังหลัก',
      advantageTh: 'ออกคำสั่งฝ่ายบริหารและปราบม็อบได้ทันทีโดยไม่ต้องผ่านสภา คุมสื่อเบ็ดเสร็จ',
      vulnerabilityTh: 'เกิดขบวนการใต้ดินสะสมอาวุธ และเสี่ยงถูกคว่ำบาตรจากชาติประชาธิปไตย',
      decreeEase: 0.92
    },
    Military_Junta: {
      id: 'Military_Junta',
      labelTh: 'รัฐบาลทหาร / คณะรัฐประหาร (Military Junta)',
      realHoldersTh: 'ผู้บัญชาการเหล่าทัพ, สภาความมั่นคงทหาร และกลุ่มทุนค้าอาวุธ',
      advantageTh: 'สั่งเคลื่อนทัพ เกณฑ์ทหาร และประกาศกฎอัยการศึกได้ทันทีโดยไร้ฝ่ายค้านขวาง',
      vulnerabilityTh: 'เสี่ยงถูกคว่ำบาตรทางเศรษฐกิจ เศรษฐกิจฝืดเคือง และนายพลรุ่นน้องวางแผนรัฐประหารซ้อน',
      decreeEase: 0.95
    }
  };

  // 12 Real-World Inspired Multi-Dimensional Laws with explicit Winners, Losers, Context & Systemic Effects
  const LAW_CATALOGUE_V230 = [
    {
      id: 'LAW_WEALTH_TAX_WELFARE',
      category: 'ECONOMY_TAX',
      categoryTh: '💰 เศรษฐกิจและภาษี',
      titleTh: 'พ.ร.บ. ภาษีความมั่งคั่งและสวัสดิการถ้วนหน้า (Progressive Wealth Tax & Universal Welfare Act)',
      realWorldRef: 'อ้างอิงแนวคิดภาษีมั่งคั่งยุโรปและรัฐสวัสดิการสแกนดิเนเวีย',
      winnersLabel: 'ประชาชนทั่วไป (คะแนนนิยมพุ่ง), สหภาพแรงงาน, พรรคสายสังคมนิยม/ปฏิรูป',
      losersLabel: 'มหาเศรษฐี (ความมั่งคั่งลด), บริษัทเอกชน (กำไรหด), กลุ่มทุนการเมือง',
      loserRetaliationType: 'CORP_CAPITAL_FLIGHT_OR_OPP_FUNDING',
      contextDesc: 'ร่างขึ้นเมื่อความเหลื่อมล้ำสูง รัฐบาลต้องการกู้คะแนนนิยมจากประชาชนฐานราก หรือเพิ่มรายได้คลัง',
      effectsDesc: 'อัตราภาษี +2%, งบคงคลัง +$16B, คะแนนนิยมประชาชน +6%, เสถียรภาพ +3%, อิทธิพลกลุ่มทุน -8%'
    },
    {
      id: 'LAW_CORPORATE_DEREGULATION_SEZ',
      category: 'ECONOMY_TAX',
      categoryTh: '💰 เศรษฐกิจและภาษี',
      titleTh: 'พ.ร.บ. ลดภาษีนิติบุคคลและเขตเศรษฐกิจเสรีพิเศษ (Corporate Tax Cut & Special Economic Zone Act)',
      realWorldRef: 'อ้างอิงกฎหมายลดภาษีนิติบุคคลและเขตเศรษฐกิจพิเศษดึงทุนข้ามชาติ',
      winnersLabel: 'ประธานบริษัทใหญ่ (CEO), กลุ่มทุนการเมือง, นักลงทุนต่างชาติ',
      losersLabel: 'สหภาพแรงงาน, งบสวัสดิการรัฐ (ถูกตัดทอน), พรรคฝ่ายค้านสายแรงงาน',
      loserRetaliationType: 'NPC_COALITION_REBEL_OR_LABOR_STRIKE',
      contextDesc: 'ร่างขึ้นเมื่อกลุ่มทุนมีอิทธิพลเหนือสภา หรือรัฐบาลต้องการกระตุ้น GDP อย่างเร่งด่วน',
      effectsDesc: 'GDP +1.5%, อิทธิพลกลุ่มทุน +9%, งบคงคลังระยะสั้น -$10B, คะแนนนิยมฐานราก -3%'
    },
    {
      id: 'LAW_STATE_MONOPOLY_PROTECTION',
      category: 'INDUSTRY_TRADE',
      categoryTh: '🏭 อุตสาหกรรมและการค้า',
      titleTh: 'พ.ร.บ. ผูกขาดสัมปทานรัฐและกีดกันการค้า (State Concession Monopoly & Protectionism Act)',
      realWorldRef: 'อ้างอิงกฎหมายคุ้มครองอุตสาหกรรมภายในและสัมปทานผูกขาดระดับชาติ',
      winnersLabel: 'กลุ่มทุนผูกขาดในประเทศ, รัฐวิสาหกิจ, นักการเมืองสายอุปถัมภ์',
      losersLabel: 'บริษัทต่างชาติ, ประเทศคู่ค้า (ความสัมพันธ์ลด), ผู้บริโภคในประเทศ',
      loserRetaliationType: 'FOREIGN_TRADE_SANCTION_RETALIATION',
      contextDesc: 'ร่างขึ้นท่ามกลางสงครามการค้า หรือเมื่อกลุ่มทุนผูกขาดล็อบบี้นักการเมืองให้กีดกันคู่แข่งต่างชาติ',
      effectsDesc: 'งบคงคลัง +$14B, ตั้งกำแพงภาษีระดับ 1 ต่อคู่แข่งการค้า, เงินเฟ้อ +0.5%, ความสัมพันธ์คู่ค้า -8'
    },
    {
      id: 'LAW_STRATEGIC_CHIPS_SUBSIDY',
      category: 'INDUSTRY_TRADE',
      categoryTh: '🏭 อุตสาหกรรมและการค้า',
      titleTh: 'พ.ร.บ. อุดหนุนเซมิคอนดักเตอร์และอุตสาหกรรมยุทธศาสตร์ (CHIPS & Strategic Supply Chain Act)',
      realWorldRef: 'อ้างอิงกฎหมาย CHIPS and Science Act และนโยบายพึ่งพาตนเองด้านเทคโนโลยี',
      winnersLabel: 'บริษัทเทคโนโลยีและอาวุธในประเทศ, สถาบันวิจัยแห่งชาติ, วิศวกรทักษะสูง',
      losersLabel: 'กระทรวงเกษตรและสวัสดิการสังคม (ถูกตัดงบ), มหาอำนาจคู่แข่งทางเทคโนโลยี',
      loserRetaliationType: 'NPC_GOVERNOR_TAX_BOYCOTT',
      contextDesc: 'ร่างขึ้นเมื่อประเทศถูกควบคุมการส่งออกชิป (T2) หรือต้องการยกระดับความมั่นคงทางเทคโนโลยี',
      effectsDesc: 'ความพร้อมเซมิคอนดักเตอร์ +8, แต้มวิจัย +35, GDP +1.2%, งบคงคลัง -$16B'
    },
    {
      id: 'LAW_DEFENSE_POWERS_CONSCRIPTION',
      category: 'SECURITY_MILITARY',
      categoryTh: '🪖 ความมั่นคงและกองทัพ',
      titleTh: 'พ.ร.บ. เพิ่มอำนาจกลาโหมและการเกณฑ์ทหารบังคับ (Defense Expansion & Mandatory Conscription Act)',
      realWorldRef: 'อ้างอิงกฎหมายระดมพลและเพิ่มอำนาจพิเศษกระทรวงกลาโหมในยามตึงเครียด',
      winnersLabel: 'นายพล/กองทัพ (อิทธิพลและงบเพิ่ม), บริษัทค้าอาวุธ, สายเหยี่ยวความมั่นคง',
      losersLabel: 'นักศึกษา/คนรุ่นใหม่ (ก่อม็อบ), พรรคเสรีนิยม, กระทรวงเศรษฐกิจ (ถูกตัดงบ)',
      loserRetaliationType: 'NPC_YOUTH_PROTEST_AND_COALITION_SPLIT',
      contextDesc: 'ร่างขึ้นเมื่อเกิดสงคราม ความตึงเครียดชายแดนสูง หรือกองทัพกดดันรัฐบาลให้เพิ่มงบและกำลังพล',
      effectsDesc: 'กำลังพลค่ายทหาร +10%, ความพร้อมรบ +5, อิทธิพลทหาร +10%, งบคงคลัง -$15B, ความไม่สงบในเมือง +6%'
    },
    {
      id: 'LAW_INTERNAL_SECURITY_CYBER',
      category: 'SECURITY_MILITARY',
      categoryTh: '🪖 ความมั่นคงและกองทัพ',
      titleTh: 'พ.ร.บ. ความมั่นคงภายในและตรวจตราไซเบอร์ (Internal Security & Cyber Surveillance Act)',
      realWorldRef: 'อ้างอิงกฎหมายความมั่นคงแห่งชาติและการควบคุมข้อมูลข่าวสารออนไลน์',
      winnersLabel: 'ผู้อำนวยการข่าวกรอง, ตำรวจความมั่นคง, รัฐบาลอำนาจนิยม',
      losersLabel: 'สื่อมวลชนอิสระ, นักเคลื่อนไหวประชาธิปไตย, พรรคฝ่ายค้าน',
      loserRetaliationType: 'FOREIGN_COVERT_OPPOSITION_FUNDING',
      contextDesc: 'ร่างขึ้นเมื่อเกิดการประท้วงใหญ่ ขบวนการใต้ดินขยายตัว หรือผู้นำต้องการกระชับอำนาจคุมสื่อ',
      effectsDesc: 'การควบคุมสื่อ +12%, ปราบปรามขบวนการใต้ดิน +10%, เสถียรภาพระยะสั้น +4%, คะแนนนิยมเสรี -4%'
    },
    {
      id: 'LAW_NATIONALIZE_RARE_EARTH_ENERGY',
      category: 'RESOURCES_TECH',
      categoryTh: '⛏️ ทรัพยากรและเทคโนโลยี',
      titleTh: 'พ.ร.บ. ยึดเหมืองแร่หายากและพลังงานเป็นของรัฐ (Rare-Earth & Energy Nationalization Act)',
      realWorldRef: 'อ้างอิงกฎหมายโอนกิจการเหมืองแร่ลิเธียม/แร่หายากและน้ำมันเป็นของรัฐ',
      winnersLabel: 'งบประมาณแผ่นดิน (พุ่งระยะสั้น), กลุ่มชาตินิยม, รัฐวิสาหกิจพลังงาน',
      losersLabel: 'รัฐมหาอำนาจที่ถือหุ้นอยู่, บริษัทข้ามชาติ, ผู้ว่าฯ เมืองอุตสาหกรรมเหมืองแร่',
      loserRetaliationType: 'FOREIGN_HEAVY_RETALIATION_AND_CURRENCY_ATTACK',
      contextDesc: 'ร่างขึ้นเมื่อรัฐต้องการเงินคงคลังเร่งด่วน หรือกระแสชาตินิยมต้องการทวงคืนทรัพยากรจากต่างชาติ',
      effectsDesc: 'งบคงคลังพุ่ง +$26B, แร่หายาก/พลังงานรัฐ +10, คะแนนนิยมชาตินิยม +6%, มหาอำนาจตอบโต้รุนแรง!'
    },
    {
      id: 'LAW_SOVEREIGN_AI_GREEN_TRANSITION',
      category: 'RESOURCES_TECH',
      categoryTh: '⛏️ ทรัพยากรและเทคโนโลยี',
      titleTh: 'พ.ร.บ. อธิปไตยปัญญาประดิษฐ์และเปลี่ยนผ่านพลังงานสะอาด (Sovereign AI & Green Transition Act)',
      realWorldRef: 'อ้างอิงกฎหมาย Green Deal และกองทุนพัฒนา AI แห่งชาติ',
      winnersLabel: 'กลุ่มทุนเทคโนโลยีสีเขียว, มหานครศูนย์กลางวิจัย, คนรุ่นใหม่',
      losersLabel: 'กลุ่มทุนพลังงานฟอสซิลดั้งเดิม, ผู้ว่าฯ เมืองอุตสาหกรรมถ่านหิน/น้ำมัน',
      loserRetaliationType: 'CORP_BOND_DUMP_AND_PRICE_MANIPULATION',
      contextDesc: 'ร่างขึ้นในประเทศที่มุ่งยกระดับโครงสร้างพื้นฐานอนาคตและลดการพึ่งพาน้ำมันนำเข้า',
      effectsDesc: 'GDP +1.3%, ดัชนีการศึกษา +1.5, โครงสร้างพื้นฐานเมือง +2, งบคงคลัง -$14B'
    },
    {
      id: 'LAW_BORDER_FORTRESS_DEPORTATION',
      category: 'SOCIETY_MIGRATION',
      categoryTh: '🚸 สังคมและผู้ลี้ภัย',
      titleTh: 'พ.ร.บ. พิทักษ์พรมแดนและจำกัดโควตาผู้ลี้ภัยเข้มงวด (Border Fortress & Strict Asylum Act)',
      realWorldRef: 'อ้างอิงกฎหมายควบคุมพรมแดนและส่งกลับผู้อพยพในยามวิกฤตผู้ลี้ภัย',
      winnersLabel: 'พรรคชาตินิยมขวาจัด, กองกำลังพิทักษ์ชายแดน, ฐานเสียงอนุรักษนิยม',
      losersLabel: 'ผู้ลี้ภัยชายแดน (ตกค้างเพิ่ม), องค์กรสิทธิมนุษยชน, ประเทศต้นทางผู้อพยพ',
      loserRetaliationType: 'FOREIGN_DIPLOMATIC_CONDEMNATION',
      contextDesc: 'ร่างขึ้นเมื่อจำนวนผู้ลี้ภัยในประเทศสูงหรือกระแสต่อต้านต่างชาติ (Xenophobia) พุ่งสูง',
      effectsDesc: 'เปลี่ยนนโยบายพรมแดนเป็น CLOSED/QUOTA, ลดความเหนื่อยล้าสังคม -8, ความน่าเชื่อถือการทูต -2'
    },
    {
      id: 'LAW_SKILLED_VISA_INTEGRATION',
      category: 'SOCIETY_MIGRATION',
      categoryTh: '🚸 สังคมและผู้ลี้ภัย',
      titleTh: 'พ.ร.บ. วีซ่าทักษะสูงและบูรณาการแรงงานข้ามชาติ (Global Talent Visa & Integration Act)',
      realWorldRef: 'อ้างอิงกฎหมายดึงดูดผู้เชี่ยวชาญต่างชาติและการบูรณาการแรงงานเข้าสู่ระบบภาษี',
      winnersLabel: 'ภาคธุรกิจอุตสาหกรรมและบริการ, ผู้ลี้ภัยที่ตั้งถิ่นฐาน, มหาวิทยาลัย',
      losersLabel: 'พรรคขวาจัดต่อต้านผู้อพยพ, กลุ่มแรงงานท้องถิ่นสายอนุรักษนิยม',
      loserRetaliationType: 'NPC_OPPOSITION_SURGE',
      contextDesc: 'ร่างขึ้นเมื่อประเทศต้องการแรงงานทักษะสูงเพิ่มผลผลิต GDP และแก้ปัญหาสังคมสูงวัย',
      effectsDesc: 'เปลี่ยนนโยบายพรมแดนเป็น OPEN, ดัชนีบูรณาการผู้ลี้ภัย +12%, GDP +1.1%'
    },
    {
      id: 'LAW_CONSTITUTIONAL_DEMILITARIZATION',
      category: 'CONSTITUTION_REGIME',
      categoryTh: '⚖️ รัฐธรรมนูญและโครงสร้างอำนาจ',
      titleTh: 'พ.ร.บ. แก้ไขรัฐธรรมนูญจำกัดอำนาจกองทัพและกระจายอำนาจ (Constitutional Demilitarization Act)',
      realWorldRef: 'อ้างอิงการแก้ไขรัฐธรรมนูญเพื่อปฏิรูปกองทัพและเพิ่มอำนาจผู้ว่าราชการจังหวัด/มหานคร',
      winnersLabel: 'พรรคการเมืองเสรีนิยม, ผู้ว่าราชการมหานคร, ขบวนการประชาธิปไตย',
      losersLabel: 'นายพลสายเหยี่ยว (ถูกตัดงบและลดอำนาจ), เครือข่ายอำนาจเก่า, สภาความมั่นคงทหาร',
      loserRetaliationType: 'NPC_GENERAL_COUP_PLOT',
      contextDesc: 'ร่างขึ้นเมื่อฝ่ายประชาธิปไตยครองเสียงข้างมาก หรือได้รับการสนับสนุนจากมหาอำนาจสายเสรีนิยม',
      effectsDesc: 'อิทธิพลกองทัพ -15%, ปรับระบอบสู่ Democracy, คะแนนนิยม +7%, นายพลเสียประโยชน์เริ่มวางแผนรัฐประหาร!'
    },
    {
      id: 'LAW_SUPREME_EXECUTIVE_CONSOLIDATION',
      category: 'CONSTITUTION_REGIME',
      categoryTh: '⚖️ รัฐธรรมนูญและโครงสร้างอำนาจ',
      titleTh: 'พ.ร.บ. รวบอำนาจบริหารฉุกเฉินและจำกัดอำนาจรัฐสภา (Supreme Executive Consolidation Act)',
      realWorldRef: 'อ้างอิงกฎหมายให้อำนาจพิเศษฝ่ายบริหารและสภาความมั่นคงเหนือรัฐสภา',
      winnersLabel: 'ผู้นำสูงสุด, คณะนายพลและหน่วยข่าวกรอง, กลุ่มทุนผูกขาดที่อิงแอบรัฐ',
      losersLabel: 'พรรคฝ่ายค้าน (ถูกลดบทบาท), สื่อเสรี, มหาอำนาจสายประชาธิปไตย',
      loserRetaliationType: 'FOREIGN_AND_UNDERGROUND_RESISTANCE',
      contextDesc: 'ร่างขึ้นเมื่อผู้นำมีความทะเยอทะยานสูง เผชิญวิกฤตความมั่นคง หรือมีมหาอำนาจสายอำนาจนิยมหนุนหลัง',
      effectsDesc: 'เปลี่ยนระบอบสู่ Authoritarian/Oligarchy, ที่นั่งฝ่ายรัฐบาล +45, ขบวนการใต้ดิน +10%'
    }
  ];

  // 12 Executive & Foreign Policies (can be proclaimed directly by the government, especially in authoritarian regimes,
  // with behind-the-scenes patronage/bribes and superpower coercion of smaller states!)
  const EXECUTIVE_POLICY_CATALOGUE_V230 = [
    {
      id: 'POL_PRICE_CAP_ENERGY_SUBSIDY',
      scope: 'DOMESTIC',
      scopeTh: '🏛️ นโยบายบริหารในประเทศ',
      titleTh: 'คำสั่งฝ่ายบริหารตรึงราคาพลังงานและแจกเงินอุดหนุนค่าครองชีพฉุกเฉิน',
      winnersLabel: 'ประชาชนฐานรากและชนชั้นกลาง (คะแนนนิยมพุ่ง +6%), ภาคการขนส่ง',
      losersLabel: 'บริษัทพลังงานเอกชน (กำไรลด), งบประมาณคงคลัง (-$12B), ธนาคารกลาง',
      behindTheScenes: 'ที่ปรึกษาการเมืองสายประชานิยมผลักดันเพื่อสกัดม็อบและดึงคะแนนเสียงระยะสั้น',
      effectsDesc: 'คะแนนนิยม +6%, เงินเฟ้อ -0.6%, งบคงคลัง -$12B'
    },
    {
      id: 'POL_MARTIAL_CURFEW_CRACKDOWN',
      scope: 'DOMESTIC',
      scopeTh: '🏛️ นโยบายบริหารในประเทศ',
      titleTh: 'คำสั่งประกาศเคอร์ฟิวและใช้กำลังทหารปราบปรามม็อบ-ขบวนการต่อต้านขั้นเด็ดขาด',
      winnersLabel: 'คณะนายพลและหน่วยข่าวกรอง, ชนชั้นนำผู้กุมอำนาจรัฐ',
      losersLabel: 'แกนนำฝ่ายค้าน, นักศึกษาประชาชน, ภาพลักษณ์การทูตในเวทีโลก',
      behindTheScenes: 'ผู้บัญชาการทหารสูงสุดและผู้อำนวยการข่าวกรองยื่นคำขาดในห้องประชุมความมั่นคง',
      effectsDesc: 'ความไม่สงบลดลงทันที -14%, เสถียรภาพ +5%, ความแค้นสะสมและขบวนการใต้ดิน +8%'
    },
    {
      id: 'POL_OLIGARCH_MEGA_CONCESSION',
      scope: 'DOMESTIC',
      scopeTh: '🏛️ นโยบายบริหารในประเทศ',
      titleTh: 'มติ ครม. พิเศษมอบสัมปทานเมกะโปรเจกต์และท่าเรือให้กลุ่มทุนใหญ่โดยไม่ต้องประมูล',
      winnersLabel: 'กลุ่มทุนอภิสิทธิ์ชน (ความมั่งคั่งพุ่ง), รัฐมนตรีและข้าราชการระดับสูงที่รับผลประโยชน์',
      losersLabel: 'บริษัทขนาดกลางและเล็ก, ประชาชนผู้เสียภาษี (แรงกดดันคอรัปชัน +10%)',
      behindTheScenes: 'มหาเศรษฐีกลุ่มทุนใหญ่จ่ายเงินสนับสนุนลับและผลประโยชน์ต่างตอบแทนให้คนใกล้ชิดผู้นำ',
      effectsDesc: 'GDP เมืองท่า +1.0%, อิทธิพลกลุ่มทุน +10%, แรงกดดันคอรัปชัน +10%, คะแนนนิยม -4%'
    },
    {
      id: 'POL_BUREAUCRATIC_PURGE_ANTI_GRAFT',
      scope: 'DOMESTIC',
      scopeTh: '🏛️ นโยบายบริหารในประเทศ',
      titleTh: 'คำสั่งผ่าตัดใหญ่ระบบราชการ ปลดสายฟ้าแลบและยึดทรัพย์ข้าราชการ-นายพลทุจริต',
      winnersLabel: 'ผู้นำสายตงฉิน/ปฏิรูป, ประชาชนทั่วไป (คะแนนนิยม +7%), คลังหลวง (+$15B)',
      losersLabel: 'ข้าราชการระดับสูงและนายพลสายสีเทา (ความไม่พอใจพุ่ง เสี่ยงรวมหัวต้าน)',
      behindTheScenes: 'หน่วยตรวจสอบพิเศษของผู้นำรวบรวมแฟ้มลับเพื่อกวาดล้างขั้วอำนาจเก่าในระบบราชการ',
      effectsDesc: 'งบคงคลัง +$15B (จากการยึดทรัพย์), คอรัปชันลดลง -12%, นายพลที่เสียประโยชน์ความภักดีลดลง'
    },
    {
      id: 'POL_MILITARY_INDUSTRIAL_MOBILIZATION',
      scope: 'DOMESTIC',
      scopeTh: '🏛️ นโยบายบริหารในประเทศ',
      titleTh: 'คำสั่งระดมสายพานโรงงานพลเรือนเร่งผลิตโดรนจู่โจมและกระสุนปืนใหญ่เข้าคลังแสงแห่งชาติ',
      winnersLabel: 'กองทัพทุกเหล่าทัพ (ความพร้อมเสบียงและอาวุธพุ่ง), บริษัทอุตสาหกรรมป้องกันประเทศ',
      losersLabel: 'ภาคการผลิตสินค้าอุปโภคบริโภค, งบประมาณคงคลัง (-$14B)',
      behindTheScenes: 'เสนาธิการทหารและกลุ่มอุตสาหกรรมอาวุธล็อบบี้ให้เร่งสะสมคลังแสงรับมือศึกใหญ่',
      effectsDesc: 'ความพร้อมเสบียงและกระสุนกองทัพ +8%, พลังรบเพิ่มขึ้น, งบคงคลัง -$14B'
    },
    {
      id: 'POL_CENTRAL_BANK_FORCED_MONETIZATION',
      scope: 'DOMESTIC',
      scopeTh: '🏛️ นโยบายบริหารในประเทศ',
      titleTh: 'คำสั่งฝ่ายบริหารบีบธนาคารกลางพิมพ์ธนบัตรรับซื้อพันธบัตรรัฐบาลเพื่ออัดฉีดงบประมาณโดยตรง',
      winnersLabel: 'ทำเนียบรัฐบาล (ได้งบคงคลังฉุกเฉิน +$28B ทันที), โครงการประชานิยมและกองทัพ',
      losersLabel: 'ผู้ว่าการธนาคารกลาง (ความเป็นอิสระลดฮวบ), ผู้ถือเงินออม (เงินเฟ้อพุ่ง +1.4%)',
      behindTheScenes: 'ผู้นำรัฐบาลใช้อำนาจการเมืองกดดันผู้ว่าการธนาคารกลางเพื่อหาเงินใช้จ่ายโดยไม่ขึ้นภาษี',
      effectsDesc: 'งบคงคลัง +$28B, เงินเฟ้อ +1.4%, เสถียรภาพค่าเงิน -7 คะแนน'
    },
    {
      id: 'POL_FOREIGN_NAVAL_BASE_LEASE',
      scope: 'FOREIGN',
      scopeTh: '🌐 นโยบายต่างประเทศ & แทรกแซงข้ามชาติ',
      titleTh: 'นโยบายต่างประเทศ: เปิดให้มหาอำนาจเช่าฐานทัพเรือน้ำลึกและสถานีเรดาร์ระยะยาว 99 ปี!',
      winnersLabel: 'มหาอำนาจผู้เช่าฐานทัพ, คณะผู้นำและนายพลของรัฐเจ้าบ้าน (รับเงินอุดหนุนและอาวุธ +$20B)',
      losersLabel: 'ฝ่ายค้านสายชาตินิยม (ประท้วงขายชาติ), มหาอำนาจขั้วตรงข้าม (ความสัมพันธ์ดิ่ง -14)',
      behindTheScenes: 'ทูตทหารและหน่วยข่าวกรองของมหาอำนาจยื่นข้อเสนอเงินกู้ดอกเบี้ยต่ำและผลประโยชน์ลับแก่ผู้นำและนายพล',
      effectsDesc: 'งบคงคลัง +$20B, ความสัมพันธ์กับมหาอำนาจผู้หนุน +15, ความสัมพันธ์กับมหาอำนาจคู่แข่ง -14'
    },
    {
      id: 'POL_FOREIGN_RARE_EARTH_EXCLUSIVITY',
      scope: 'FOREIGN',
      scopeTh: '🌐 นโยบายต่างประเทศ & แทรกแซงข้ามชาติ',
      titleTh: 'นโยบายต่างประเทศ: มอบสิทธิผูกขาดการขุดเจาะและส่งออกแร่หายากให้มหาอำนาจพันธมิตรเพียงชาติเดียว!',
      winnersLabel: 'มหาอำนาจที่ได้สัมปทานผูกขาด, กลุ่มทุนการเมืองในรัฐบาล (+$18B)',
      losersLabel: 'ประเทศคู่ค้าอื่นๆ ที่ถูกตัดออกจากห่วงโซ่อุปทาน (เสี่ยงเปิดสงครามการค้าตอบโต้!)',
      behindTheScenes: 'กลุ่มทุนข้ามชาติของมหาอำนาจวิ่งเต้นผ่านคนสนิทผู้นำเพื่อฮุบแหล่งแร่ยุทธศาสตร์ตัดหน้าคู่แข่ง',
      effectsDesc: 'งบคงคลัง +$18B, ความสัมพันธ์กับมหาอำนาจผู้ได้สิทธิ +12, คู่แข่งประกาศมาตรการสงครามการค้า T2'
    },
    {
      id: 'POL_FOREIGN_ALIGN_SANCTIONS_BLOC',
      scope: 'FOREIGN',
      scopeTh: '🌐 นโยบายต่างประเทศ & แทรกแซงข้ามชาติ',
      titleTh: 'นโยบายต่างประเทศ: ประกาศตัดสัมพันธ์การค้าและร่วมวงคว่ำบาตรตามแรงบีบของมหาอำนาจ!',
      winnersLabel: 'มหาอำนาจผู้กดดัน, กลุ่มการเมืองสายโปรตะวันตก/โปรขั้วมหาอำนาจ (ได้รับเงินช่วยเหลือ +$10B)',
      losersLabel: 'พ่อค้าส่งออกและเกษตรกรในประเทศ (สูญเสียตลาดส่งออก), ประเทศเป้าหมายที่ถูกคว่ำบาตร',
      behindTheScenes: 'มหาอำนาจขู่จะตัดสิทธิพิเศษทางการค้าหากไม่ยอมเลือกข้างเข้าร่วมมาตรการคว่ำบาตร',
      effectsDesc: 'เข้าร่วมมาตรการ T2 ระดับ 1–2, ได้รับเงินชดเชย +$10B, ความสัมพันธ์กับรัฐเป้าหมาย -12'
    },
    {
      id: 'POL_FOREIGN_DEBT_FOR_PORT_SWAP',
      scope: 'FOREIGN',
      scopeTh: '🌐 นโยบายต่างประเทศ & แทรกแซงข้ามชาติ',
      titleTh: 'นโยบายต่างประเทศ: ยกสิทธิบริหารท่าเรือยุทธศาสตร์และทางรถไฟให้เจ้าหนี้ต่างชาติแลกกับการลดหนี้!',
      winnersLabel: 'รัฐเจ้าหนี้พันธบัตรรายใหญ่, กระทรวงการคลัง (ภาระหนี้สาธารณะลดลง -8% ของ GDP)',
      losersLabel: 'ผู้ว่าราชการเมืองท่าและสหภาพแรงงานท่าเรือ (ลุกฮือต้านการเสียอธิปไตยทางเศรษฐกิจ)',
      behindTheScenes: 'เจ้าหนี้ต่างชาติใช้ภาระหนี้สาธารณะบีบให้รัฐบาลยอมเซ็นโอนสิทธิบริหารโครงสร้างพื้นฐาน',
      effectsDesc: 'หนี้สาธารณะต่อ GDP ลดลง -8%, คะแนนนิยมรัฐบาล -5%, ความไม่สงบในเมืองท่า +7%'
    },
    {
      id: 'POL_FOREIGN_REBEL_SAFE_HAVEN',
      scope: 'FOREIGN',
      scopeTh: '🌐 นโยบายต่างประเทศ & แทรกแซงข้ามชาติ',
      titleTh: 'นโยบายต่างประเทศ: เปิดพรมแดนลับให้ที่พักพิงและส่งท่อน้ำเลี้ยงแก่รัฐบาลพลัดถิ่น/กลุ่มกบฏเพื่อนบ้าน!',
      winnersLabel: 'สำนักข่าวกรองแห่งชาติ, กลุ่มสายเหยี่ยวทางทหาร, ขบวนการต่อต้านในประเทศเพื่อนบ้าน',
      losersLabel: 'รัฐบาลประเทศเพื่อนบ้าน (ความสัมพันธ์ดิ่งเหว -15), ประชาชนตามแนวชายแดน',
      behindTheScenes: 'ผู้อำนวยการข่าวกรองและมหาอำนาจพันธมิตรวางแผนใช้พรมแดนเป็นฐานบ่อนทำลายรัฐคู่แข่ง',
      effectsDesc: 'เพิ่มอิทธิพลสงครามตัวแทน, ความสัมพันธ์กับเพื่อนบ้าน -15, เสี่ยงเกิดการปะทะชายแดน'
    },
    {
      id: 'POL_FOREIGN_RESOURCE_CURRENCY_CARTEL',
      scope: 'FOREIGN',
      scopeTh: '🌐 นโยบายต่างประเทศ & แทรกแซงข้ามชาติ',
      titleTh: 'นโยบายต่างประเทศ: ผนึกกำลังชาติผู้ผลิตทรัพยากรตั้งกลุ่มกำหนดราคาและชำระค่าสินค้าด้วยสกุลเงินท้องถิ่น!',
      winnersLabel: 'ธนาคารกลางและผู้ส่งออกทรัพยากร (ความแข็งค่าสกุลเงิน +5, GDP +1.1%)',
      losersLabel: 'มหาอำนาจผู้นำเข้าพลังงานและเจ้าของสกุลเงินหลักเดิม (ความสัมพันธ์ -8)',
      behindTheScenes: 'ผู้ว่าการธนาคารกลางและรัฐมนตรีต่างประเทศจับมือลดการพึ่งพาสกุลเงินดอลลาร์/ยูโร',
      effectsDesc: 'GDP +1.1%, เสถียรภาพค่าเงิน +5, ทุนสำรอง FX +$8B'
    }
  ];

  function ensureLegislationAndPolicyV230(world) {
    if (!world || !world.states) return;
    if (!world.legislationV230) {
      // Caps: activeBills 60, enactedLaws 120, executivePolicies 120, retaliations 100, regimeShifts 60
      world.legislationV230 = {
        nextBillId: 1,
        nextPolicyId: 1,
        nextRetaliationId: 1,
        activeBills: [],
        enactedLaws: [],
        executivePolicies: [],
        retaliations: [],
        regimeShifts: [],
        foreignInterferences: []
      };
    }

    Object.values(world.states).forEach((st) => {
      if (!st) return;
      ensureStateParliamentAndStrategicStatus(world, st);
      if (!st.legislationV230) {
        const regKey = REGIME_POWER_RULES_V230[st.regimeCategory] ? st.regimeCategory : 'Democracy';
        st.legislationV230 = {
          regimePowerStructure: regKey,
          activeBill: null,
          enactedLaws: [],
          activePolicies: [],
          recentRetaliations: [],
          foreignPressureSponsorId: null,
          lastActionTick: 0
        };
      }
    });
  }

  const PERMANENT_STRUCTURAL_LAWS_V230 = new Set([
    'LAW_NATIONALIZE_RARE_EARTH_ENERGY',
    'LAW_CONSTITUTIONAL_DEMILITARIZATION',
    'LAW_SUPREME_EXECUTIVE_CONSOLIDATION'
  ]);
  const LAW_COOLDOWN_TICKS_V230 = 720;

  function isLawOnCooldownV230(st, lawId, tick) {
    const ticks = st?.legislationV230?.enactedLawTicks;
    if (!ticks || ticks[lawId] === undefined) return false;
    if (PERMANENT_STRUCTURAL_LAWS_V230.has(lawId)) return true;
    return ((tick || 0) - ticks[lawId]) < LAW_COOLDOWN_TICKS_V230;
  }

  function pickContextualLawForStateV230(world, st, rng) {
    const wars = getWarsOf(world, st.id);
    const sPain = sanctionPainV230(world, st);
    const mig = st.migrationV230 || {};
    const head = pickNegotiatorsV230(world, st.id).head;
    const headAgg = head?.personality?.aggression ?? 50;
    const headAmb = head?.personality?.ambition ?? 50;
    const isAuth = ['Authoritarian', 'Military_Junta', 'One_Party'].includes(st.regimeCategory);

    const candidates = [];
    if (wars.length > 0 || headAgg > 68) {
      candidates.push('LAW_DEFENSE_POWERS_CONSCRIPTION', 'LAW_INTERNAL_SECURITY_CYBER');
    }
    if (sPain >= 20) {
      candidates.push('LAW_STRATEGIC_CHIPS_SUBSIDY', 'LAW_STATE_MONOPOLY_PROTECTION');
    }
    if ((mig.hostedM || 0) > 0.02 || (mig.xenophobia || 20) > 45) {
      candidates.push('LAW_BORDER_FORTRESS_DEPORTATION');
    } else if ((st.gdpB || 200) > 800 && mig.policy === 'OPEN') {
      candidates.push('LAW_SKILLED_VISA_INTEGRATION');
    }
    if ((st.treasuryB || 50) < 65 || (st.sovereignDebt?.debtToGdpPct || 55) > 85) {
      candidates.push('LAW_NATIONALIZE_RARE_EARTH_ENERGY', 'LAW_WEALTH_TAX_WELFARE');
    }
    if (isAuth && (st.stability || 70) < 62 && !st.underground?.foreignSponsorId) {
      candidates.push('LAW_SUPREME_EXECUTIVE_CONSOLIDATION', 'LAW_INTERNAL_SECURITY_CYBER');
    }
    if (!isAuth && (st.politicalPressures?.militaryInfluence || 45) > 62) {
      candidates.push('LAW_CONSTITUTIONAL_DEMILITARIZATION');
    }
    candidates.push('LAW_WEALTH_TAX_WELFARE', 'LAW_CORPORATE_DEREGULATION_SEZ', 'LAW_SOVEREIGN_AI_GREEN_TRANSITION', 'LAW_STATE_MONOPOLY_PROTECTION');

    const eligible = candidates.filter((id) => !isLawOnCooldownV230(st, id, world.tick));
    const pool = eligible.length > 0 ? eligible : candidates;
    const chosenId = rng.pick(pool);
    return LAW_CATALOGUE_V230.find((l) => l.id === chosenId) || LAW_CATALOGUE_V230[0];
  }

  function resolveBehindTheScenesSponsorV230(world, st, lawOrPolicy, rng) {
    const neg = pickNegotiatorsV230(world, st.id);
    const cat = lawOrPolicy.category || lawOrPolicy.scope || '';
    const foreignPowers = Object.values(world.states)
      .filter((s) => s && !s.isExiled && s.id !== st.id && s.gdpB > 1200)
      .sort((a, b) => b.gdpB - a.gdpB);
    const sponsorForeign = foreignPowers.length > 0 ? rng.pick(foreignPowers.slice(0, 6)) : null;

    if (lawOrPolicy.id === 'LAW_CONSTITUTIONAL_DEMILITARIZATION') {
      const demPower = foreignPowers.find((s) => s.regimeCategory === 'Democracy') || sponsorForeign;
      return {
        sponsorType: 'FOREIGN_DEMOCRATIC_BACKING',
        sponsorStateId: demPower ? demPower.id : null,
        sponsorNpcId: neg.chiefId,
        sponsorLabel: demPower ? `เครือข่ายพรรคเสรีนิยมและเงินทุนสนับสนุนหลังม่านจาก ${shortNameTh(demPower)}` : 'แนวร่วมพรรคเสรีนิยมและผู้ว่าราชการมหานคร'
      };
    }
    if (lawOrPolicy.id === 'LAW_SUPREME_EXECUTIVE_CONSOLIDATION' || lawOrPolicy.id === 'LAW_DEFENSE_POWERS_CONSCRIPTION') {
      const authPower = foreignPowers.find((s) => ['Authoritarian', 'One_Party', 'Military_Junta'].includes(s.regimeCategory)) || sponsorForeign;
      const genName = neg.hardliner ? neg.hardliner.name : 'คณะนายพลสายความมั่นคง';
      return {
        sponsorType: 'MILITARY_JUNTA_COMPLEX',
        sponsorStateId: authPower && rng.chance(0.45) ? authPower.id : null,
        sponsorNpcId: neg.hardlinerId,
        sponsorLabel: `${genName} (กลุ่มอำนาจกองทัพและอุตสาหกรรมป้องกันประเทศ${authPower ? ` • พันธมิตรความมั่นคง ${shortNameTh(authPower)}` : ''})`
      };
    }
    if (cat === 'ECONOMY_TAX' || cat === 'INDUSTRY_TRADE' || cat === 'RESOURCES_TECH') {
      const comp = (world.companies || []).find((c) => c.stateId === st.id) || (world.companies || [])[0];
      const compName = comp ? comp.name : `กลุ่มทุนมหาเศรษฐีแห่ง ${shortNameTh(st)}`;
      return {
        sponsorType: 'CORPORATE_OLIGARCH_LOBBY',
        sponsorStateId: null,
        sponsorNpcId: neg.headId,
        sponsorLabel: `ล็อบบี้ยิสต์กลุ่มทุน "${compName}" และเครือข่ายตระกูลการเมือง`
      };
    }
    return {
      sponsorType: 'CABINET_FACTION',
      sponsorStateId: sponsorForeign && rng.chance(0.35) ? sponsorForeign.id : null,
      sponsorNpcId: neg.headId,
      sponsorLabel: `${neg.head ? neg.head.name : 'ทำเนียบรัฐบาล'} และคณะที่ปรึกษายุทธศาสตร์แห่งชาติ`
    };
  }

  function proposeLegislationBillV230(world, stateId, lawTypeId = null, opts = {}) {
    ensureWorldSystemsV230(world);
    const st = resolveStateObjV230(world, stateId);
    if (!st) return { ok: false, reason: 'ไม่พบรัฐที่ระบุ' };
    if (lawTypeId && !opts.force && isLawOnCooldownV230(st, lawTypeId, world.tick)) {
      return { ok: false, reason: 'กฎหมายนี้ถูกบังคับใช้แล้วหรืออยู่ในช่วงคูลดาวน์' };
    }
    const rng = new SeededRNG((world.seed || 2026) + (world.tick || 1) * 701 + hashStr(st.id + (lawTypeId || 'AUTO')));

    const spec = (lawTypeId && LAW_CATALOGUE_V230.find((l) => l.id === lawTypeId)) || pickContextualLawForStateV230(world, st, rng);
    const sponsorInfo = resolveBehindTheScenesSponsorV230(world, st, spec, rng);
    const parl = st.parliament || { coalitionSeats: 280, oppositionSeats: 220, totalSeats: 500 };
    const neg = pickNegotiatorsV230(world, st.id);
    const headName = neg.head ? neg.head.name : `ผู้นำ ${shortNameTh(st)}`;

    const bill = {
      id: `BILL_${world.legislationV230.nextBillId++}`,
      lawId: spec.id,
      stateId: st.id,
      category: spec.category,
      categoryTh: spec.categoryTh,
      titleTh: spec.titleTh,
      realWorldRef: spec.realWorldRef,
      winnersLabel: spec.winnersLabel,
      losersLabel: spec.losersLabel,
      loserRetaliationType: spec.loserRetaliationType,
      contextDesc: spec.contextDesc,
      effectsDesc: spec.effectsDesc,
      sponsorType: sponsorInfo.sponsorType,
      sponsorStateId: sponsorInfo.sponsorStateId,
      sponsorNpcId: sponsorInfo.sponsorNpcId,
      sponsorLabel: sponsorInfo.sponsorLabel,
      stage: 'DRAFTING', // DRAFTING -> COMMITTEE_LOBBYING -> FLOOR_DEBATE -> PASSED / BLOCKED
      progressPct: 25,
      expectedYesVotes: clamp(parl.coalitionSeats + rng.int(-25, 30), 120, 460),
      startTick: world.tick
    };

    st.legislationV230.activeBill = bill;
    st.legislationV230.lastActionTick = world.tick;
    world.legislationV230.activeBills = world.legislationV230.activeBills.filter((b) => b.stateId !== st.id);
    world.legislationV230.activeBills.unshift(bill);
    if (world.legislationV230.activeBills.length > 60) world.legislationV230.activeBills.length = 60;

    const propTemplates = [
      `⚖️📜 [ยื่นร่างกฎหมายใหม่เข้าสภา ${shortNameTh(st)}! "${spec.titleTh}"] รัฐบาลของ ${headName} แห่ง ${st.name} (ที่นั่งรัฐบาล ${parl.coalitionSeats}/500) บรรจุร่าง "${spec.titleTh}" เข้าสู่วาระสภานิติบัญญัติ โดยมี "${sponsorInfo.sponsorLabel}" คอยผลักดันอยู่เบื้องหลัง กฎหมายฉบับนี้จะส่งผลให้ **ผู้ได้ประโยชน์ (${spec.winnersLabel})** มีอำนาจเพิ่มขึ้น ขณะที่ **ผู้เสียประโยชน์ (${spec.losersLabel})** เริ่มตั้งป้อมคัดค้านอย่างดุเดือด!`,
      `⚖️🏛️ [ศึกชิงกฎหมายในรัฐสภา ${shortNameTh(st)}: เปิดร่าง "${spec.titleTh}"] ที่ประชุมสภาแห่ง ${st.name} เริ่มพิจารณาร่าง "${spec.titleTh}" ท่ามกลางบริบทที่${spec.contextDesc} แหล่งข่าวในสภาเปิดเผยว่า "${sponsorInfo.sponsorLabel}" ได้เดินสายล็อบบี้ ส.ส. อย่างหนัก ขณะที่ฝ่ายเสียประโยชน์ (${spec.losersLabel}) ขู่จะตอบโต้หากกฎหมายผ่านสภา`,
      `⚖️🔥 [ระเบิดเวลาในสภานิติบัญญัติ ${shortNameTh(st)}: ร่าง "${spec.titleTh}"] ${headName} ผู้นำแห่ง ${st.name} เดินหน้าผลักดัน "${spec.titleTh}" เข้าสู่สภาผู้แทนราษฎร (คาดการณ์เสียงหนุนเบื้องต้น ${bill.expectedYesVotes}/500 เสียง) โดยดึงทรัพยากรไปให้กลุ่ม (${spec.winnersLabel}) และตัดทอนผลประโยชน์ของ (${spec.losersLabel})`,
      `⚖️🕵️ [ล็อบบี้เดือดหลังม่านสภา ${shortNameTh(st)}! ดันร่าง "${spec.titleTh}"] รายงานพิเศษจากรัฐสภา ${st.name} ระบุว่า "${sponsorInfo.sponsorLabel}" อยู่เบื้องหลังการยกร่าง "${spec.titleTh}" ที่รัฐบาล ${headName} เพิ่งเสนอเข้าสภา สร้างความไม่พอใจอย่างรุนแรงแก่กลุ่ม (${spec.losersLabel})`,
      `⚖️📑 [วาระร้อนสภานิติบัญญัติ ${shortNameTh(st)}: "${spec.titleTh}"] คณะกรรมาธิการรัฐสภาแห่ง ${st.name} รับหลักการวาระแรกของ "${spec.titleTh}" ซึ่งจะส่งผลกระทบจริงต่อระบบเศรษฐกิจและความมั่นคง (${spec.effectsDesc}) ท่ามกลางการเผชิญหน้าระหว่าง (${spec.winnersLabel}) และ (${spec.losersLabel})`,
      `⚖️⚡ [เกมอำนาจผ่านกฎหมายของ ${headName}: เสนอร่าง "${spec.titleTh}"] รัฐบาล ${st.name} เปิดเกมรุกทางนิติบัญญัติด้วยการเสนอร่าง "${spec.titleTh}" เข้าสู่สภา โดยมี "${sponsorInfo.sponsorLabel}" ให้การสนับสนุน และมีกลุ่ม (${spec.losersLabel}) เตรียมเคลื่อนไหวตอบโต้ทันที`
    ];
    addChronicle(world, 'LEGISLATION', rng.pick(propTemplates), st.id, { personId: neg.headId, billId: bill.id });

    if (opts && opts.immediateEnact) {
      return enactLegislationBillV230(world, st.id, bill, rng);
    }
    return { ok: true, bill, reason: `เสนอร่าง "${spec.titleTh}" เข้าสู่สภานิติบัญญัติแห่ง ${shortNameTh(st)} แล้ว` };
  }

  function executeLoserRetaliationV230(world, stateId, sourceObj, rng) {
    ensureWorldSystemsV230(world);
    const st = resolveStateObjV230(world, stateId);
    if (!st) return null;
    rng = rng || new SeededRNG((world.seed || 2026) + (world.tick || 1) * 733 + hashStr(st.id));

    const neg = pickNegotiatorsV230(world, st.id);
    const headName = neg.head ? neg.head.name : `ผู้นำ ${shortNameTh(st)}`;
    const cmd = neg.hardliner;
    const cmdName = cmd ? cmd.name : `นายพลสายความมั่นคงแห่ง ${shortNameTh(st)}`;
    const cities = stateCities(world, st.id);
    const majorCity = cities.find((c) => !c.isCapital) || cities[0] || null;
    const govNpc = (majorCity && majorCity.governorId && world.npcs[majorCity.governorId]) ? world.npcs[majorCity.governorId] : null;
    const govName = govNpc ? govNpc.name : `ผู้ว่าราชการเมือง${majorCity ? cityNameTh(majorCity) : shortNameTh(st)}`;
    const retType = sourceObj?.loserRetaliationType || 'CORP_CAPITAL_FLIGHT_OR_OPP_FUNDING';
    const titleTh = sourceObj?.titleTh || 'กฎหมายและนโยบายใหม่ของรัฐบาล';

    let actorLevel = 'NPC'; // 'NPC' | 'CORPORATION' | 'FOREIGN_POWER'
    let summaryTh = '';
    let effectDetailTh = '';
    let narrative = '';

    if (retType === 'NPC_GENERAL_COUP_PLOT' || (retType.includes('MILITARY') && rng.chance(0.5))) {
      actorLevel = 'NPC';
      if (cmd) {
        cmd.loyalty = clamp((cmd.loyalty || 70) - 15, 5, 100);
        cmd.coupReadiness = clamp((cmd.coupReadiness || 20) + 22, 0, 100);
      }
      if (st.underground) {
        st.underground.militaryPlotLevel = clamp((st.underground.militaryPlotLevel || 15) + 18, 0, 100);
      }
      st.stability = clamp(rnd1((st.stability || 70) - 5), 5, 99);
      summaryTh = `นายพล ${cmdName} ไม่พอใจที่ถูกตัดอำนาจ/งบประมาณ ความภักดีดิ่งลง -15 และเริ่มวางแผนรัฐประหาร (Military Plot +18%)`;
      effectDetailTh = `เสถียรภาพรัฐ -5% • ความพร้อมก่อรัฐประหารของกองทัพพุ่งสู่ ${st.underground?.militaryPlotLevel || 35}%`;
      const npcCoupTemplates = [
        `🔥🪖 [ปฏิกิริยาตอบโต้จากกองทัพ! ${cmdName} ตบเท้าคัดค้าน "${titleTh}" และซุ่มวางแผนยึดอำนาจ] หลังสภาแห่ง ${st.name} ผลักดัน "${titleTh}" ซึ่งกระทบอำนาจและงบประมาณของกองทัพ ความภักดีของ ${cmdName} ดิ่งลงทันที -15 จุด พร้อมเรียกประชุมนายพลระดับผู้บังคับกองพลแบบลับๆ ดันดัชนีแผนรัฐประหารพุ่งขึ้นสู่ ${st.underground?.militaryPlotLevel || 35}% และฉุดเสถียรภาพรัฐบาลของ ${headName} ลดลงเหลือ ${st.stability}%!`,
        `🔥⚔️ [คลื่นใต้น้ำในค่ายทหาร ${shortNameTh(st)}! ${cmdName} ตอบโต้รัฐบาล ${headName}] การสูญเสียผลประโยชน์จาก "${titleTh}" ทำให้กลุ่มนายพลนำโดย ${cmdName} แสดงท่าทีแข็งกร้าวต่อทำเนียบรัฐบาล ความพร้อมก่อรัฐประหารเพิ่มขึ้น +22% ท่ามกลางข่าวลือการเคลื่อนรถถังฝึกซ้อมยามวิกาล`,
        `🔥🚨 [สัญญาณอันตรายต่อระบอบ! นายพล ${cmdName} เคลื่อนไหวต้าน "${titleTh}"] หน่วยข่าวกรองภายในของ ${st.name} เตือนภัยระดับสีแดง เมื่อ ${cmdName} และกลุ่มนายทหารที่เสียผลประโยชน์จาก "${titleTh}" เริ่มสะสมกำลังและวางแผนโค่นล้มรัฐบาลของ ${headName} (เสถียรภาพลดลงสู่ ${st.stability}%)`,
        `🔥🛡️ [กองทัพ ${shortNameTh(st)} ไม่ยอมถูกลดบทบาท! ${cmdName} เปิดศึกเงาต้าน "${titleTh}"] ผลพวงจาก "${titleTh}" จุดชนวนความโกรธแค้นในหมู่ผู้นำเหล่าทัพ โดย ${cmdName} สั่งลดระดับความร่วมมือกับรัฐบาลพลเรือนของ ${headName} และยกระดับแผนเตรียมพร้อมยึดอำนาจสู่ ${st.underground?.militaryPlotLevel || 35}%`,
        `🔥⚡ [ร้าวฉานหนักระหว่างทำเนียบกับกองทัพ ${shortNameTh(st)}!] "${titleTh}" กลายเป็นฟางเส้นสุดท้ายที่ทำให้ ${cmdName} ถอนการสนับสนุนรัฐบาล ${headName} ส่งผลให้เสถียรภาพความมั่นคงภายในสั่นคลอนทันที -5%`,
        `🔥🏛️ [เกมวัดพลังอำนาจรัฐ: ${cmdName} ตอบโต้การผ่าน "${titleTh}"] นายพลผู้กุมกำลังหลักอย่าง ${cmdName} ตอบโต้การสูญเสียอำนาจจาก "${titleTh}" ด้วยการรวบรวมนายทหารสายเหยี่ยวสร้างแรงกดดันต่อรัฐบาล ${st.name} อย่างหนัก`
      ];
      narrative = rng.pick(npcCoupTemplates);
    } else if (retType === 'NPC_GOVERNOR_TAX_BOYCOTT' || (majorCity && rng.chance(0.28))) {
      actorLevel = 'NPC';
      const lostTaxB = +(Math.min(10, Math.max(2.0, (st.treasuryB || 50) * 0.05))).toFixed(1);
      st.treasuryB = rnd1(Math.max(5, st.treasuryB - lostTaxB));
      if (majorCity && majorCity.regionalPolitics) {
        majorCity.regionalPolitics.autonomyDemandPct = clamp((majorCity.regionalPolitics.autonomyDemandPct || 25) + 12, 0, 100);
      }
      summaryTh = `${govName} ประกาศอารยะขัดขืน ชะลอการส่งภาษีท้องถิ่น $${lostTaxB}B เข้าส่วนกลาง`;
      effectDetailTh = `งบคงคลังส่วนกลาง -$${lostTaxB}B • แรงเรียกร้องกระจายอำนาจเมืองพุ่งสู่ ${majorCity?.regionalPolitics?.autonomyDemandPct || 38}%`;
      const govTemplates = [
        `🔥🏙️ [ผู้ว่าฯ มหานครประกาศอารยะขัดขืน! ${govName} ระงับส่งภาษี $${lostTaxB}B ตอบโต้ "${titleTh}"] เพื่อประท้วง "${titleTh}" ที่กระทบผลประโยชน์ของเมืองยุทธศาสตร์ ${govName} แห่ง ${st.name} จึงสั่งชะลอการส่งรายได้ภาษีท้องถิ่นจำนวน $${lostTaxB}B เข้าสู่รัฐบาลกลางของ ${headName} พร้อมปลุกกระแสเรียกร้องกระจายอำนาจพุ่งสู่ ${majorCity?.regionalPolitics?.autonomyDemandPct || 38}%!`,
        `🔥📢 [สภาเมืองแข็งข้อต่อรัฐบาลกลาง ${shortNameTh(st)}! ${govName} บอยคอตภาษี $${lostTaxB}B] ความไม่พอใจต่อ "${titleTh}" ทำให้ ${govName} และสภาท้องถิ่นประกาศมาตรการตอบโต้ทางคลัง ดึงงบประมาณ $${lostTaxB}B ไว้ใช้ในพื้นที่เอง ส่งผลให้งบคงคลังของ ${shortNameTh(st)} ลดลงเหลือ $${st.treasuryB}B`,
        `🔥⚖️ [ศึกชิงอำนาจส่วนกลาง-ท้องถิ่นใน ${shortNameTh(st)}: ${govName} ตอบโต้ "${titleTh}"] ผู้บริหารมหานครนำโดย ${govName} ออกแถลงการณ์คัดค้าน "${titleTh}" ของรัฐบาล ${headName} พร้อมตัดลดเงินนำส่งคลังหลวง $${lostTaxB}B ทันที`,
        `🔥🚨 [วิกฤตการคลังท้องถิ่นปะทะส่วนกลาง! ${govName} งัดข้อ ${headName}] ผลจากการบังคับใช้ "${titleTh}" ทำให้ผู้ว่าฯ ${govName} ตัดสินใจใช้มาตรการอารยะขัดขืนทางภาษีมูลค่า $${lostTaxB}B เขย่าเสถียรภาพการคลังของ ${st.name}`,
        `🔥🏛️ [มหานครลุกฮือต้าน "${titleTh}"! ${govName} ดึงงบ $${lostTaxB}B พ้นมือรัฐบาลกลาง] แรงต้านจากกลุ่มผู้เสียประโยชน์ในระดับภูมิภาคปะทุขึ้น เมื่อ ${govName} สั่งระงับการโอนภาษี $${lostTaxB}B เข้าทำเนียบรัฐบาลของ ${headName}`,
        `🔥💥 [รอยร้าวภูมิภาคใน ${shortNameTh(st)}: ${govName} ตอบโต้ "${titleTh}" ด้วยมาตรการภาษี] การผ่าน "${titleTh}" จุดชนวนให้ ${govName} ยกระดับแรงเรียกร้องปกครองตนเองขึ้น +12% และหักเงินนำส่งคลังส่วนกลาง $${lostTaxB}B`
      ];
      narrative = rng.pick(govTemplates);
    } else if (retType.includes('NPC_') || rng.chance(0.25)) {
      actorLevel = 'NPC';
      const walkoutSeats = rng.int(15, 32);
      if (st.parliament) {
        st.parliament.coalitionSeats = clamp((st.parliament.coalitionSeats || 280) - walkoutSeats, 100, 480);
        st.parliament.oppositionSeats = 500 - st.parliament.coalitionSeats;
      }
      st.stability = clamp(rnd1((st.stability || 70) - 3.5), 5, 99);
      summaryTh = `ส.ส. และรัฐมนตรีพรรคร่วมรัฐบาล ${walkoutSeats} คน ถอนตัวประท้วงทำให้เสียงรัฐบาลในสภาหดตัวและเสี่ยงสภาล่ม`;
      effectDetailTh = `เสียงรัฐบาลลดลง -${walkoutSeats} ที่นั่ง (เหลือ ${st.parliament?.coalitionSeats || 250}/500) • เสถียรภาพ -3.5%`;
      const mpTemplates = [
        `🔥🏛️ [พรรคร่วมถอนตัวสภาแทบล่ม! ส.ส. ${walkoutSeats} เสียง แตกหักรัฐบาล ${headName} ปม "${titleTh}"] เกิดแรงกระเพื่อมทางการเมืองครั้งใหญ่ในรัฐสภาแห่ง ${st.name} เมื่อกลุ่มรัฐมนตรีและ ส.ส. ที่เสียผลประโยชน์จาก "${titleTh}" จำนวน ${walkoutSeats} คน ประกาศถอนตัวจากการร่วมรัฐบาล ส่งผลให้เสียงข้างมากของ ${headName} ลดฮวบลงเหลือ ${st.parliament?.coalitionSeats || 250}/500 ที่นั่ง!`,
        `🔥⚖️ [วิกฤตเสียงปริ่มน้ำในสภา ${shortNameTh(st)}! กบฏ ส.ส. ${walkoutSeats} คน ตอบโต้ "${titleTh}"] การผลักดัน "${titleTh}" สร้างรอยร้าวในพรรคร่วมรัฐบาลของ ${headName} จนกลุ่มการเมืองที่เสียประโยชน์พาลูกพรรค ${walkoutSeats} ที่นั่ง ข้ามฟากไปจับมือกับฝ่ายค้านทันที`,
        `🔥🚨 [สภานิติบัญญัติ ${shortNameTh(st)} ปั่นป่วนหนัก! ถอนตัว ${walkoutSeats} ที่นั่ง ประท้วง "${titleTh}"] แกนนำพรรคร่วมใน ${st.name} แถลงไม่รับผิดชอบต่อผลกระทบของ "${titleTh}" และประกาศดึงเสียง ส.ส. ${walkoutSeats} คน ออกจากรัฐบาล ${headName}`,
        `🔥📢 [รัฐบาล ${headName} สั่นคลอน! ส.ส. สายผู้เสียประโยชน์ ${walkoutSeats} คน วอล์กเอาต์ทำสภาล่ม] การลงมติและการบังคับใช้ "${titleTh}" ใน ${st.name} เผชิญการตอบโต้จากนักการเมืองในสภาด้วยการถอนตัว ${walkoutSeats} ที่นั่ง ทำให้อำนาจต่อรองของฝ่ายค้านพุ่งสูงขึ้น`,
        `🔥💥 [ศึกหักเหลี่ยมในสภา ${shortNameTh(st)}: เสียแนวร่วม ${walkoutSeats} ที่นั่ง จากพิษ "${titleTh}"] กลุ่มการเมืองที่สูญเสียฐานเสียงจาก "${titleTh}" ตอบโต้ ${headName} ด้วยการย้ายขั้วทางการเมือง ${walkoutSeats} ที่นั่ง ดันเสถียรภาพรัฐบาลลดลงสู่ ${st.stability}%`,
        `🔥⚡ [อาฟเตอร์ช็อกนิติบัญญัติ ${shortNameTh(st)}! ส.ส. ${walkoutSeats} คน ฉีกสัญญาร่วมรัฐบาล] ผลพวงจาก "${titleTh}" ทำให้สมการในสภาของ ${st.name} เปลี่ยนแปลงทันที เมื่อ ส.ส. ${walkoutSeats} เสียง ถอนตัวไปหนุนฝ่ายค้าน`
      ];
      narrative = rng.pick(mpTemplates);
    } else if (retType.includes('CORP_') || rng.chance(0.45)) {
      actorLevel = 'CORPORATION';
      const comp = (world.companies || []).find((c) => c.stateId === st.id) || (world.companies || [])[0];
      const compName = comp ? comp.name : `สมาพันธ์กลุ่มทุนอุตสาหกรรมแห่ง ${shortNameTh(st)}`;
      const neighbor = Object.values(world.states).find((s) => s && !s.isExiled && s.id !== st.id && s.region === st.region) || Object.values(world.states).find((s) => s && s.id !== st.id);
      const gdpMovedB = +(Math.min(18, Math.max(1.5, st.gdpB * 0.008))).toFixed(1);
      st.gdpB = rnd1(Math.max(10, st.gdpB - gdpMovedB));
      if (neighbor) neighbor.gdpB = rnd1(neighbor.gdpB + gdpMovedB * 0.7);
      if (st.centralBank) {
        st.centralBank.inflationPct = +(clamp((st.centralBank.inflationPct || 2.5) + 0.6, 0.2, 120)).toFixed(2);
        st.centralBank.currencyStability = clamp(rnd1((st.centralBank.currencyStability || 75) - 4), 10, 99);
      }
      if (st.politicalPressures) {
        st.politicalPressures.oppositionStrength = clamp(rnd1((st.politicalPressures.oppositionStrength || 35) + 7), 5, 98);
      }
      summaryTh = `กลุ่มทุน "${compName}" ถอนเงินหนุนรัฐบาล ทุ่มเงินลับให้ฝ่ายค้าน ย้ายฐานผลิต $${gdpMovedB}B ไป ${neighbor ? shortNameTh(neighbor) : 'ต่างแดน'} และเทขายพันธบัตรกดดันค่าเงิน`;
      effectDetailTh = `GDP -$${gdpMovedB}B • เงินเฟ้อ +0.6% • เสถียรภาพค่าเงิน -4 • ความเข้มแข็งฝ่ายค้าน +7%`;
      const corpTemplates = [
        `🔥🏭 [กลุ่มทุนยักษ์ใหญ่ตอบโต้รัฐบาล ${shortNameTh(st)}! "${compName}" ย้ายฐานการผลิตและเทขายพันธบัตร] เพื่อตอบโต้การออก "${titleTh}" ที่กระทบกำไรอย่างหนัก ผู้บริหารของ "${compName}" ได้สั่งถอนเงินสนับสนุนพรรครัฐบาลของ ${headName} แล้วทุ่มเงินลับให้พรรคฝ่ายค้าน พร้อมประกาศย้ายฐานการผลิตมูลค่า $${gdpMovedB}B ไปยัง ${neighbor ? neighbor.name : 'ประเทศเพื่อนบ้าน'} และเทขายพันธบัตรกดดันให้เสถียรภาพค่าเงินลดลง -4 จุด!`,
        `🔥💸 [ทุนหนีและปั่นราคาสินค้า! กลุ่มทุน "${compName}" เอาคืนรัฐบาล ${headName} ปม "${titleTh}"] ภาคธุรกิจที่เสียผลประโยชน์จาก "${titleTh}" ใน ${st.name} เปิดปฏิบัติการตอบโต้ทางเศรษฐกิจ ทั้งการกักตุนปั่นราคาสินค้าจนเงินเฟ้อขยับสู่ ${st.centralBank?.inflationPct ?? 3.5}% และการโยกย้ายเม็ดเงินลงทุน $${gdpMovedB}B ออกนอกประเทศ`,
        `🔥📉 [ตลาดทุน ${shortNameTh(st)} สั่นสะเทือน! มหาเศรษฐีและ "${compName}" เทขายพันธบัตรต้าน "${titleTh}"] หลังรัฐบาล ${headName} บังคับใช้ "${titleTh}" กลุ่มทุนใหญ่ได้จับมือกันเทขายตราสารหนี้และย้ายโรงงานไปยัง ${neighbor ? shortNameTh(neighbor) : 'ต่างแดน'} ส่งผลให้ GDP ของ ${shortNameTh(st)} หดตัวลง $${gdpMovedB}B ทันที`,
        `🔥🏦 [ศึกกลุ่มทุนปะทะรัฐใน ${shortNameTh(st)}: "${compName}" อัดฉีดเงินลับหนุนฝ่ายค้านล้ม "${titleTh}"] รายงานข่าวกรองทางการเงินเผยว่า "${compName}" ได้โอนเงินสนับสนุนก้อนใหญ่ให้แก่พรรคฝ่ายค้านใน ${st.name} เพื่อตอบโต้ "${titleTh}" ควบคู่กับการลดกำลังการผลิตในประเทศมูลค่า $${gdpMovedB}B`,
        `🔥🚨 [วิกฤตความเชื่อมั่นนักลงทุน! "${compName}" ประท้วง "${titleTh}" ด้วยการย้ายฐานผลิต $${gdpMovedB}B] สภาหอการค้าและ "${compName}" แสดงพลังตอบโต้รัฐบาล ${headName} แห่ง ${st.name} จากกรณี "${titleTh}" ทำให้คนตกงานและอัตราเงินเฟ้อพุ่งขึ้น +0.6%`,
        `🔥⚡ [การตอบโต้ของกลุ่มทุนผูกขาด: "${compName}" เขย่าค่าเงินและ GDP ของ ${shortNameTh(st)}] ผลกระทบจาก "${titleTh}" ทำให้กลุ่มทุน "${compName}" ใช้เครื่องมือทางการเงินและห่วงโซ่อุปทานกดดันรัฐบาล ${st.name} จนสูญเสียมูลค่าทางเศรษฐกิจ $${gdpMovedB}B`
      ];
      narrative = rng.pick(corpTemplates);
    } else {
      actorLevel = 'FOREIGN_POWER';
      const powers = Object.values(world.states)
        .filter((s) => s && !s.isExiled && s.id !== st.id && s.gdpB > 900)
        .sort((a, b) => b.gdpB - a.gdpB);
      const foreignSt = powers[0] || Object.values(world.states).find((s) => s && s.id !== st.id);
      if (foreignSt) {
        imposeTradeMeasureV230(world, foreignSt.id, st.id, 2, 'RETALIATION', { skipCascade: true });
        if (typeof executeCurrencyWarfareOpV210 === 'function' && rng.chance(0.45)) {
          executeCurrencyWarfareOpV210(world, foreignSt.id, st.id, 'speculative_attack');
        }
        if (st.underground) {
          st.underground.secretFundingB = +((st.underground.secretFundingB || 1) + 4.5).toFixed(1);
          st.underground.foreignSponsorId = foreignSt.id;
          st.underground.dissidentNetwork = clamp((st.underground.dissidentNetwork || 15) + 9, 0, 100);
        }
        if (st.relations?.[foreignSt.id]) st.relations[foreignSt.id].score = clamp(rnd1(st.relations[foreignSt.id].score - 12), 0, 100);
        if (foreignSt.relations?.[st.id]) foreignSt.relations[st.id].score = clamp(rnd1(foreignSt.relations[st.id].score - 12), 0, 100);
        const fHead = pickNegotiatorsV230(world, foreignSt.id).head;
        const fHeadName = fHead ? fHead.name : shortNameTh(foreignSt);
        summaryTh = `มหาอำนาจ ${shortNameTh(foreignSt)} ตอบโต้ด้วยการประกาศคว่ำบาตรทางการค้า โจมตีค่าเงิน และส่งท่อน้ำเลี้ยง $4.5B หนุนฝ่ายค้าน/ขบวนการใต้ดิน`;
        effectDetailTh = `ถูก ${shortNameTh(foreignSt)} คว่ำบาตรระดับ 2 • ความสัมพันธ์ -12 • ท่อน้ำเลี้ยงกบฏ/ฝ่ายค้าน +$4.5B`;
        const forTemplates = [
          `🔥🌐 [มหาอำนาจเปิดปฏิบัติการตอบโต้! ${shortNameTh(foreignSt)} คว่ำบาตรและส่งท่อน้ำเลี้ยงล้มรัฐบาล ${shortNameTh(st)}] หลังรัฐบาลของ ${headName} แห่ง ${st.name} บังคับใช้ "${titleTh}" ซึ่งกระทบผลประโยชน์และสัมปทานของต่างชาติ ${fHeadName} ผู้นำแห่ง ${foreignSt.name} ได้สั่งตอบโต้ทันที 3 มิติรวด: ประกาศกำแพงภาษีระดับ 2 โจมตีค่าเงิน และสั่งหน่วยข่าวกรองส่งเงินลับ $4.5B พร้อมอาวุธให้กลุ่มฝ่ายค้านและขบวนการใต้ดินใน ${shortNameTh(st)}!`,
          `🔥🕵️ [ปฏิบัติการล้างแค้นข้ามชาติ! ${shortNameTh(foreignSt)} ตอบโต้ "${titleTh}" ของ ${shortNameTh(st)}] ทำเนียบรัฐบาลของ ${fHeadName} แห่ง ${foreignSt.name} ไม่ยอมให้ "${titleTh}" ทำลายผลประโยชน์ของตน โดยสั่งคว่ำบาตรทางการค้าต่อ ${st.name} และอนุมัติงบลับ $4.5B หนุนหลังขบวนการต่อต้านรัฐบาล ${headName} ทันที`,
          `🔥🚨 [วิกฤตการทูตและความมั่นคง! ${shortNameTh(foreignSt)} เช็กบิล ${shortNameTh(st)} ปม "${titleTh}"] การผ่าน "${titleTh}" จุดชนวนให้ ${foreignSt.name} ภายใต้ ${fHeadName} เปิดฉากตอบโต้ทั้งการตั้งกำแพงภาษี 25% และการส่งท่อน้ำเลี้ยงให้ฝ่ายตรงข้ามทางการเมืองใน ${st.name} จนความสัมพันธ์ดิ่งลง -12 จุด`,
          `🔥💥 [มหาอำนาจสั่งสอน! ${fHeadName} แห่ง ${shortNameTh(foreignSt)} เปิดศึกเศรษฐกิจและสงครามเงาใส่ ${shortNameTh(st)}] เพื่อตอบโต้ "${titleTh}" รัฐบาล ${foreignSt.name} ได้ใช้มาตรการคว่ำบาตรทางการค้าควบคู่กับการโจมตีค่าเงินและหนุนกลุ่มต่อต้านใน ${st.name} อย่างหนักหน่วง`,
          `🔥⚡ [สะเทือนอธิปไตย ${shortNameTh(st)}! ${shortNameTh(foreignSt)} ตอบโต้การยึดผลประโยชน์ใน "${titleTh}"] ${fHeadName} แห่ง ${foreignSt.name} ประกาศไม่ยอมรับ "${titleTh}" ของรัฐบาล ${headName} พร้อมสั่งมาตรการตอบโต้ทางเศรษฐกิจและการข่าวกรองเต็มรูปแบบ`,
          `🔥🛡️ [ศึกมหาอำนาจแทรกแซง: ${shortNameTh(foreignSt)} อัดฉีด $4.5B หนุนฝ่ายค้าน ${shortNameTh(st)} ต้าน "${titleTh}"] หน่วยข่าวกรองของ ${st.name} ตรวจพบการโอนเงินลับ $4.5B จาก ${foreignSt.name} เข้าสู่เครือข่ายต่อต้านรัฐบาล ${headName} หลังเกิดข้อพิพาทเรื่อง "${titleTh}"`
        ];
        narrative = rng.pick(forTemplates);
      }
    }

    const retObj = {
      id: `RET_${world.legislationV230.nextRetaliationId++}`,
      tick: world.tick,
      date: world.dateString,
      stateId: st.id,
      sourceTitleTh: titleTh,
      actorLevel,
      summaryTh,
      effectDetailTh,
      narrative
    };

    st.legislationV230.recentRetaliations.unshift(retObj);
    if (st.legislationV230.recentRetaliations.length > 15) st.legislationV230.recentRetaliations.length = 15;
    world.legislationV230.retaliations.unshift(retObj);
    if (world.legislationV230.retaliations.length > 100) world.legislationV230.retaliations.length = 100;

    if (narrative) {
      addChronicle(world, 'RETALIATION', narrative, st.id, { retaliationId: retObj.id });
    }
    return retObj;
  }

  function enactLegislationBillV230(world, stateId, billOrLawId = null, rng = null, opts = {}) {
    ensureWorldSystemsV230(world);
    const st = resolveStateObjV230(world, stateId);
    if (!st) return { ok: false, reason: 'ไม่พบรัฐที่ระบุ' };
    rng = rng || new SeededRNG((world.seed || 2026) + (world.tick || 1) * 757 + hashStr(st.id));

    let bill = null;
    if (billOrLawId && typeof billOrLawId === 'object') {
      bill = billOrLawId;
    } else if (typeof billOrLawId === 'string') {
      if (st.legislationV230.activeBill && (st.legislationV230.activeBill.id === billOrLawId || st.legislationV230.activeBill.lawId === billOrLawId)) {
        bill = st.legislationV230.activeBill;
      } else {
        const res = proposeLegislationBillV230(world, st.id, billOrLawId, { immediateEnact: false });
        bill = res.bill;
      }
    } else {
      bill = st.legislationV230.activeBill;
      if (!bill) {
        const res = proposeLegislationBillV230(world, st.id, null, { immediateEnact: false });
        bill = res.bill;
      }
    }
    if (!bill) return { ok: false, reason: 'ไม่พบร่างกฎหมายที่จะประกาศใช้' };
    if (!opts?.force && isLawOnCooldownV230(st, bill.lawId, world.tick)) {
      return { ok: false, reason: 'กฎหมายนี้เพิ่งประกาศใช้ไปหรือมีผลถาวรอยู่แล้ว' };
    }
    if (!st.legislationV230.enactedLawTicks) st.legislationV230.enactedLawTicks = {};
    st.legislationV230.enactedLawTicks[bill.lawId] = world.tick || 0;

    const parl = st.parliament || { coalitionSeats: 280, oppositionSeats: 220, totalSeats: 500 };
    const neg = pickNegotiatorsV230(world, st.id);
    const headName = neg.head ? neg.head.name : `ผู้นำ ${shortNameTh(st)}`;
    const yesVotes = clamp(bill.expectedYesVotes || parl.coalitionSeats || 275, 251, 485);
    const noVotes = 500 - yesVotes;

    bill.stage = 'PASSED';
    bill.progressPct = 100;
    bill.enactedTick = world.tick;
    bill.enactedDate = world.dateString;
    bill.yesVotes = yesVotes;
    bill.noVotes = noVotes;

    // Apply real systemic effects based on bill.lawId
    const fiscalUnit = (pct) => rnd1(clamp((st.gdpB || 100) * pct, 0.5, 35));
    const debitTreasury = (amt) => {
      const cur = finiteNum(st.treasuryB, 0);
      if (cur >= amt) {
        st.treasuryB = rnd1(cur - amt);
      } else {
        const short = amt - cur;
        st.treasuryB = 0;
        if (st.sovereignDebt) st.sovereignDebt.totalDebtB = rnd1(finiteNum(st.sovereignDebt.totalDebtB, 0) + short);
      }
    };
    switch (bill.lawId) {
      case 'LAW_WEALTH_TAX_WELFARE':
        st.taxRate = +(clamp((st.taxRate || 0.20) + 0.02, 0.10, 0.45)).toFixed(2);
        st.treasuryB = rnd1(finiteNum(st.treasuryB, 0) + fiscalUnit(0.018));
        st.approval = clamp(rnd1((st.approval || 70) + 6), 5, 99);
        st.stability = clamp(rnd1((st.stability || 70) + 3), 5, 99);
        if (st.politicalPressures) st.politicalPressures.businessInfluence = clamp((st.politicalPressures.businessInfluence || 55) - 8, 10, 95);
        break;
      case 'LAW_CORPORATE_DEREGULATION_SEZ':
        st.taxRate = +(clamp((st.taxRate || 0.20) - 0.02, 0.10, 0.45)).toFixed(2);
        st.gdpB = rnd1(st.gdpB * 1.015);
        debitTreasury(fiscalUnit(0.010));
        st.approval = clamp(rnd1((st.approval || 70) - 3), 5, 99);
        if (st.politicalPressures) st.politicalPressures.businessInfluence = clamp((st.politicalPressures.businessInfluence || 55) + 9, 10, 95);
        break;
      case 'LAW_STATE_MONOPOLY_PROTECTION': {
        st.treasuryB = rnd1(finiteNum(st.treasuryB, 0) + fiscalUnit(0.012));
        if (st.centralBank) st.centralBank.inflationPct = +(clamp((st.centralBank.inflationPct || 2.5) + 0.5, 0.2, 120)).toFixed(2);
        const partnerId = (st.tradePartners && st.tradePartners[0]) || (st.rivalries && st.rivalries[0]) || (st.id === 'US' ? 'CN' : 'US');
        if (world.states[partnerId]) {
          imposeTradeMeasureV230(world, st.id, partnerId, 1, 'RIVALRY', { skipCascade: true });
        }
        break;
      }
      case 'LAW_STRATEGIC_CHIPS_SUBSIDY':
        debitTreasury(fiscalUnit(0.014));
        st.gdpB = rnd1(st.gdpB * 1.012);
        st.researchPoints = (st.researchPoints || 50) + 35;
        if (st.strategicResources) {
          st.strategicResources.semiconductors = clamp((st.strategicResources.semiconductors || 60) + 8, 0, 100);
        }
        break;
      case 'LAW_DEFENSE_POWERS_CONSCRIPTION':
        debitTreasury(fiscalUnit(0.013));
        Object.values(world.camps || {}).forEach((cp) => {
          if (cp.stateId === st.id) cp.troops = Math.round((cp.troops || 15000) * 1.10);
        });
        if (st.militaryReadiness) st.militaryReadiness.personnelReadiness = clamp((st.militaryReadiness.personnelReadiness || 85) + 5, 10, 100);
        if (st.politicalPressures) st.politicalPressures.militaryInfluence = clamp((st.politicalPressures.militaryInfluence || 50) + 10, 10, 98);
        stateCities(world, st.id).forEach((c) => { c.unrest = clamp(rnd1((c.unrest || 15) + 6), 0, 100); });
        break;
      case 'LAW_INTERNAL_SECURITY_CYBER':
        if (st.informationOps) st.informationOps.mediaControl = clamp((st.informationOps.mediaControl || 50) + 12, 0, 100);
        if (st.underground) {
          st.underground.intelSuppression = clamp((st.underground.intelSuppression || 50) + 10, 0, 100);
          st.underground.dissidentNetwork = clamp((st.underground.dissidentNetwork || 20) - 6, 0, 100);
        }
        st.stability = clamp(rnd1((st.stability || 70) + 4), 5, 99);
        st.approval = clamp(rnd1((st.approval || 70) - 4), 5, 99);
        break;
      case 'LAW_NATIONALIZE_RARE_EARTH_ENERGY':
        st.treasuryB = rnd1(finiteNum(st.treasuryB, 0) + fiscalUnit(0.022));
        st.approval = clamp(rnd1((st.approval || 70) + 6), 5, 99);
        if (st.strategicResources) {
          st.strategicResources.rareEarths = clamp((st.strategicResources.rareEarths || 60) + 10, 0, 100);
          st.strategicResources.oil = clamp((st.strategicResources.oil || 60) + 8, 0, 100);
        }
        if (st.resources12) {
          st.resources12.oil = clamp((st.resources12.oil || 50) + 8, 0, 100);
          st.resources12.gas = clamp((st.resources12.gas || 50) + 8, 0, 100);
        }
        break;
      case 'LAW_SOVEREIGN_AI_GREEN_TRANSITION':
        debitTreasury(fiscalUnit(0.012));
        st.gdpB = rnd1(st.gdpB * 1.013);
        st.educationIndex = clamp(+((st.educationIndex || 75) + 1.5).toFixed(1), 10, 100);
        stateCities(world, st.id).forEach((c) => { c.infrastructure = clamp(rnd1((c.infrastructure || 80) + 2), 10, 100); });
        break;
      case 'LAW_BORDER_FORTRESS_DEPORTATION':
        setMigrationPolicyV230(world, st.id, st.migrationV230?.policy === 'OPEN' ? 'QUOTA' : 'CLOSED');
        if (st.migrationV230) st.migrationV230.fatigue = clamp((st.migrationV230.fatigue || 20) - 8, 0, 100);
        st.stability = clamp(rnd1((st.stability || 70) + 3), 5, 99);
        st.trustV230 = clamp((st.trustV230 ?? 70) - 2, 0, 100);
        break;
      case 'LAW_SKILLED_VISA_INTEGRATION':
        setMigrationPolicyV230(world, st.id, 'OPEN');
        if (st.migrationV230) st.migrationV230.integrationPct = clamp((st.migrationV230.integrationPct || 30) + 12, 0, 95);
        st.gdpB = rnd1(st.gdpB * 1.011);
        break;
      case 'LAW_CONSTITUTIONAL_DEMILITARIZATION':
        if (st.politicalPressures) st.politicalPressures.militaryInfluence = clamp((st.politicalPressures.militaryInfluence || 55) - 15, 10, 95);
        st.regimeCategory = 'Democracy';
        st.legislationV230.regimePowerStructure = 'Democracy';
        st.governmentType = 'ประชาธิปไตยรัฐสภาปฏิรูป (Reformed Parliamentary Democracy)';
        st.approval = clamp(rnd1((st.approval || 70) + 7), 5, 99);
        break;
      case 'LAW_SUPREME_EXECUTIVE_CONSOLIDATION':
        if (st.politicalPressures) st.politicalPressures.militaryInfluence = clamp((st.politicalPressures.militaryInfluence || 50) + 12, 10, 98);
        st.regimeCategory = st.regimeCategory === 'Military_Junta' ? 'Military_Junta' : 'Authoritarian';
        st.legislationV230.regimePowerStructure = st.regimeCategory;
        st.governmentType = 'อำนาจนิยมฝ่ายบริหารเบ็ดเสร็จ (Consolidated Executive Directorate)';
        if (st.parliament) {
          st.parliament.coalitionSeats = clamp((st.parliament.coalitionSeats || 280) + 45, 250, 480);
          st.parliament.oppositionSeats = 500 - st.parliament.coalitionSeats;
        }
        if (st.underground) st.underground.dissidentNetwork = clamp((st.underground.dissidentNetwork || 15) + 10, 0, 100);
        break;
      default:
        st.gdpB = rnd1(st.gdpB * 1.005);
    }

    parl.lastBillPassed = `${bill.titleTh} (${yesVotes}/${noVotes} เสียง)`;
    st.legislationV230.activeBill = null;
    st.legislationV230.enactedLaws.unshift(bill);
    if (st.legislationV230.enactedLaws.length > 25) st.legislationV230.enactedLaws.length = 25;

    world.legislationV230.activeBills = world.legislationV230.activeBills.filter((b) => b.id !== bill.id);
    world.legislationV230.enactedLaws.unshift(bill);
    if (world.legislationV230.enactedLaws.length > 120) world.legislationV230.enactedLaws.length = 120;

    const passTemplates = [
      `⚖️✅ [รัฐสภา ${shortNameTh(st)} ลงมติ ${yesVotes}:${noVotes} ประกาศใช้ "${bill.titleTh}"!] ที่ประชุมสภานิติบัญญัติแห่ง ${st.name} มีมติเห็นชอบร่าง "${bill.titleTh}" อย่างเป็นทางการภายใต้การนำของ ${headName} (สนับสนุนหลังม่านโดย ${bill.sponsorLabel}) ส่งผลจริงทันที: **${bill.effectsDesc}** โดยมีผู้ได้ประโยชน์คือ (${bill.winnersLabel}) และผู้เสียประโยชน์คือ (${bill.losersLabel})`,
      `⚖️🏛️ [บังคับใช้กฎหมายใหม่ใน ${shortNameTh(st)}! "${bill.titleTh}" ผ่านสภาด้วยคะแนน ${yesVotes} ต่อ ${noVotes}] รัฐบาลของ ${headName} แห่ง ${st.name} ประสบความสำเร็จในการผลักดัน "${bill.titleTh}" จนมีผลบังคับใช้จริง (${bill.effectsDesc}) ท่ามกลางเสียงโห่ร้องยินดีของ (${bill.winnersLabel}) และความโกรธแค้นของ (${bill.losersLabel})`,
      `⚖️📜 [ราชกิจจาฯ/รัฐสภา ${shortNameTh(st)} ประกาศใช้ "${bill.titleTh}"] หลังการอภิปรายอย่างเผ็ดร้อน สภาแห่ง ${st.name} โหวตผ่าน "${bill.titleTh}" ด้วยคะแนน ${yesVotes}:${noVotes} เสียง ส่งผลกระทบเชิงระบบทันที (${bill.effectsDesc})`,
      `⚖️🔨 [เคาะค้อนผ่านกฎหมายประวัติศาสตร์ ${shortNameTh(st)}: "${bill.titleTh}"] ภายใต้แรงผลักดันของ ${headName} และ "${bill.sponsorLabel}" รัฐสภาแห่ง ${st.name} อนุมัติ "${bill.titleTh}" (${yesVotes} เสียง) เปลี่ยนสมดุลอำนาจและเศรษฐกิจของประเทศทันที`,
      `⚖️⚡ [พลิกโฉมกติการัฐ! ${shortNameTh(st)} บังคับใช้ "${bill.titleTh}" (${yesVotes}:${noVotes} เสียง)] กฎหมาย "${bill.titleTh}" มีผลบังคับใช้ใน ${st.name} อย่างเป็นทางการ ดึงผลประโยชน์สู่ (${bill.winnersLabel}) และสร้างแรงกดดันหนักต่อ (${bill.losersLabel})`,
      `⚖️🌟 [ชัยชนะนิติบัญญัติของ ${headName}: สภา ${shortNameTh(st)} ผ่าน "${bill.titleTh}"] มติสภา ${yesVotes} ต่อ ${noVotes} เสียง รับรอง "${bill.titleTh}" ใน ${st.name} พร้อมบังคับใช้ผลลัพธ์เชิงโครงสร้าง (${bill.effectsDesc}) ทันที`
    ];
    addChronicle(world, 'LEGISLATION', rng.pick(passTemplates), st.id, { personId: neg.headId, billId: bill.id });

    // Trigger loser retaliation (Retaliation Mechanics)
    const retaliation = executeLoserRetaliationV230(world, st.id, bill, rng);
    return { ok: true, bill, retaliation, reason: `ประกาศใช้ "${bill.titleTh}" สำเร็จ พร้อมเกิดปฏิกิริยาตอบโต้จากผู้เสียผลประโยชน์` };
  }

  function issueExecutivePolicyV230(world, stateId, policyTypeId = null, opts = {}) {
    ensureWorldSystemsV230(world);
    const st = resolveStateObjV230(world, stateId);
    if (!st) return { ok: false, reason: 'ไม่พบรัฐที่ระบุ' };
    const rng = new SeededRNG((world.seed || 2026) + (world.tick || 1) * 809 + hashStr(st.id + (policyTypeId || 'AUTO')));

    const spec = (policyTypeId && EXECUTIVE_POLICY_CATALOGUE_V230.find((p) => p.id === policyTypeId)) ||
      rng.pick(EXECUTIVE_POLICY_CATALOGUE_V230);
    const neg = pickNegotiatorsV230(world, st.id);
    const headName = neg.head ? neg.head.name : `ผู้นำ ${shortNameTh(st)}`;
    const isAuth = ['Authoritarian', 'Military_Junta', 'One_Party'].includes(st.regimeCategory);

    // Pick foreign superpower if foreign policy or coerced policy
    const superpowers = Object.values(world.states)
      .filter((s) => s && !s.isExiled && s.id !== st.id && s.gdpB > 1200)
      .sort((a, b) => b.gdpB - a.gdpB);
    const patronSt = (opts && opts.sponsorStateId && world.states[opts.sponsorStateId]) ||
      (spec.scope === 'FOREIGN' && superpowers.length > 0 ? rng.pick(superpowers.slice(0, 5)) : null);
    const rivalPower = superpowers.find((s) => !patronSt || s.id !== patronSt.id) || null;

    // Apply systemic effects of executive policy
    const polUnit = (pct) => rnd1(clamp((st.gdpB || 100) * pct, 0.5, 35));
    const debitPolTreasury = (amt) => {
      const cur = finiteNum(st.treasuryB, 0);
      if (cur >= amt) st.treasuryB = rnd1(cur - amt);
      else {
        const short = amt - cur;
        st.treasuryB = 0;
        if (st.sovereignDebt) st.sovereignDebt.totalDebtB = rnd1(finiteNum(st.sovereignDebt.totalDebtB, 0) + short);
      }
    };
    switch (spec.id) {
      case 'POL_PRICE_CAP_ENERGY_SUBSIDY':
        st.approval = clamp(rnd1((st.approval || 70) + 6), 5, 99);
        debitPolTreasury(polUnit(0.011));
        if (st.centralBank) st.centralBank.inflationPct = +(clamp((st.centralBank.inflationPct || 2.5) - 0.6, 0.2, 120)).toFixed(2);
        break;
      case 'POL_MARTIAL_CURFEW_CRACKDOWN':
        stateCities(world, st.id).forEach((c) => { c.unrest = clamp(rnd1((c.unrest || 20) - 14), 0, 100); });
        st.stability = clamp(rnd1((st.stability || 65) + 5), 5, 99);
        if (st.underground) st.underground.dissidentNetwork = clamp((st.underground.dissidentNetwork || 15) + 8, 0, 100);
        break;
      case 'POL_OLIGARCH_MEGA_CONCESSION':
        st.gdpB = rnd1(st.gdpB * 1.01);
        st.approval = clamp(rnd1((st.approval || 70) - 4), 5, 99);
        if (st.politicalPressures) {
          st.politicalPressures.businessInfluence = clamp((st.politicalPressures.businessInfluence || 55) + 10, 10, 98);
          st.politicalPressures.corruptionPressure = clamp((st.politicalPressures.corruptionPressure || 30) + 10, 5, 98);
        }
        break;
      case 'POL_BUREAUCRATIC_PURGE_ANTI_GRAFT':
        st.treasuryB = rnd1(finiteNum(st.treasuryB, 0) + polUnit(0.013));
        st.approval = clamp(rnd1((st.approval || 70) + 7), 5, 99);
        if (st.politicalPressures) st.politicalPressures.corruptionPressure = clamp((st.politicalPressures.corruptionPressure || 35) - 12, 5, 98);
        break;
      case 'POL_MILITARY_INDUSTRIAL_MOBILIZATION':
        debitPolTreasury(polUnit(0.012));
        if (st.militaryReadiness) {
          st.militaryReadiness.ammunition = clamp((st.militaryReadiness.ammunition || 80) + 8, 10, 100);
          st.militaryReadiness.equipmentReadiness = clamp((st.militaryReadiness.equipmentReadiness || 80) + 6, 10, 100);
        }
        break;
      case 'POL_CENTRAL_BANK_FORCED_MONETIZATION':
        st.treasuryB = rnd1(finiteNum(st.treasuryB, 0) + polUnit(0.022));
        if (st.centralBank) {
          st.centralBank.inflationPct = +(clamp((st.centralBank.inflationPct || 2.5) + 1.4, 0.2, 120)).toFixed(2);
          st.centralBank.currencyStability = clamp(rnd1((st.centralBank.currencyStability || 75) - 7), 10, 99);
        }
        break;
      case 'POL_FOREIGN_NAVAL_BASE_LEASE':
        st.treasuryB = rnd1(finiteNum(st.treasuryB, 0) + polUnit(0.016));
        if (patronSt) {
          if (st.relations?.[patronSt.id]) st.relations[patronSt.id].score = clamp(rnd1(st.relations[patronSt.id].score + 15), 0, 100);
          if (patronSt.relations?.[st.id]) patronSt.relations[st.id].score = clamp(rnd1(patronSt.relations[st.id].score + 15), 0, 100);
        }
        if (rivalPower) {
          if (st.relations?.[rivalPower.id]) st.relations[rivalPower.id].score = clamp(rnd1(st.relations[rivalPower.id].score - 14), 0, 100);
          if (rivalPower.relations?.[st.id]) rivalPower.relations[st.id].score = clamp(rnd1(rivalPower.relations[st.id].score - 14), 0, 100);
        }
        break;
      case 'POL_FOREIGN_RARE_EARTH_EXCLUSIVITY':
        st.treasuryB = rnd1(finiteNum(st.treasuryB, 0) + polUnit(0.015));
        if (patronSt && st.relations?.[patronSt.id]) st.relations[patronSt.id].score = clamp(rnd1(st.relations[patronSt.id].score + 12), 0, 100);
        if (rivalPower) {
          imposeTradeMeasureV230(world, rivalPower.id, st.id, 1, 'RIVALRY', { skipCascade: true });
        }
        break;
      case 'POL_FOREIGN_ALIGN_SANCTIONS_BLOC':
        st.treasuryB = rnd1(finiteNum(st.treasuryB, 0) + polUnit(0.009));
        if (rivalPower) {
          imposeTradeMeasureV230(world, st.id, rivalPower.id, 1, 'SECONDARY', { skipCascade: true });
        }
        break;
      case 'POL_FOREIGN_DEBT_FOR_PORT_SWAP':
        if (st.sovereignDebt) {
          const cutDebtB = rnd1(Math.min(st.sovereignDebt.totalDebtB || 0, (st.gdpB || 100) * 0.08));
          st.sovereignDebt.totalDebtB = rnd1(Math.max(0, (st.sovereignDebt.totalDebtB || 0) - cutDebtB));
          st.sovereignDebt.debtToGdpPct = +((st.sovereignDebt.totalDebtB / Math.max(5, st.gdpB)) * 100).toFixed(1);
          st.sovereignDebt.annualDebtServiceB = rnd1(st.sovereignDebt.totalDebtB * (clamp(st.sovereignDebt.bondYieldPct || 3.5, 1, 28) / 100) * 0.45);
        }
        st.approval = clamp(rnd1((st.approval || 70) - 5), 5, 99);
        break;
      case 'POL_FOREIGN_REBEL_SAFE_HAVEN':
        if (rivalPower && st.relations?.[rivalPower.id]) {
          st.relations[rivalPower.id].score = clamp(rnd1(st.relations[rivalPower.id].score - 15), 0, 100);
        }
        break;
      case 'POL_FOREIGN_RESOURCE_CURRENCY_CARTEL':
        st.gdpB = rnd1(st.gdpB * 1.011);
        if (st.centralBank) {
          st.centralBank.currencyStability = clamp(rnd1((st.centralBank.currencyStability || 75) + 5), 10, 99);
          st.centralBank.fxReservesB = rnd1(finiteNum(st.centralBank.fxReservesB, 0) + polUnit(0.008));
        }
        break;
      default:
        break;
    }

    const sponsorLabel = patronSt
      ? `มหาอำนาจ ${patronSt.flag || ''}${shortNameTh(patronSt)} แทรกแซงและเสนอผลประโยชน์แลกเปลี่ยนเบื้องหลัง (${spec.behindTheScenes})`
      : spec.behindTheScenes;

    const polRecord = {
      id: `POL_${world.legislationV230.nextPolicyId++}`,
      policyId: spec.id,
      stateId: st.id,
      scope: spec.scope,
      scopeTh: spec.scopeTh,
      titleTh: spec.titleTh,
      winnersLabel: spec.winnersLabel,
      losersLabel: spec.losersLabel,
      sponsorStateId: patronSt ? patronSt.id : null,
      sponsorLabel,
      effectsDesc: spec.effectsDesc,
      tick: world.tick,
      date: world.dateString,
      fastTrackedByRegime: isAuth
    };

    st.legislationV230.activePolicies.unshift(polRecord);
    if (st.legislationV230.activePolicies.length > 20) st.legislationV230.activePolicies.length = 20;
    world.legislationV230.executivePolicies.unshift(polRecord);
    if (world.legislationV230.executivePolicies.length > 120) world.legislationV230.executivePolicies.length = 120;

    if (patronSt && spec.scope === 'FOREIGN') {
      world.legislationV230.foreignInterferences.unshift({
        id: polRecord.id,
        tick: world.tick,
        date: world.dateString,
        superpowerId: patronSt.id,
        targetStateId: st.id,
        policyTitleTh: spec.titleTh,
        behindTheScenes: sponsorLabel
      });
      if (world.legislationV230.foreignInterferences.length > 60) world.legislationV230.foreignInterferences.length = 60;
    }

    const regimeNote = isAuth
      ? `โดยอาศัยอำนาจเด็ดขาดของระบอบ ${st.regimeCategory} ประกาศใช้ทันทีโดยไม่ต้องผ่านความเห็นชอบของฝ่ายค้านในสภา`
      : `ผ่านมติคณะรัฐมนตรีเร่งด่วนของทำเนียบรัฐบาล`;

    const polTemplates = [
      `🏛️⚡ [ประกาศนโยบายสายฟ้าแลบแห่ง ${shortNameTh(st)}! "${spec.titleTh}"] ${headName} ผู้นำแห่ง ${st.name} ออกคำสั่งฝ่ายบริหาร "${spec.titleTh}" ${regimeNote} เบื้องหลังการตัดสินใจครั้งนี้มีชนวนมาจาก **${sponsorLabel}** ส่งผลให้ผู้ได้ประโยชน์ (${spec.winnersLabel}) ได้รับอานิสงส์เต็มที่ ขณะที่ผู้เสียประโยชน์ (${spec.losersLabel}) ออกมาเคลื่อนไหวคัดค้านทันที!`,
      `🏛️🌐 [ดีลลับเขย่าภูมิรัฐศาสตร์! รัฐบาล ${shortNameTh(st)} ประกาศ "${spec.titleTh}"] โลกตะลึงเมื่อทำเนียบรัฐบาลของ ${headName} แห่ง ${st.name} ประกาศใช้นโยบาย "${spec.titleTh}" (${spec.effectsDesc}) แหล่งข่าวระดับสูงเปิดโปงว่ามี **${sponsorLabel}** อยู่เบื้องหลังการผลักดันนโยบายนี้!`,
      `🏛️📜 [คำสั่งฝ่ายบริหาร ${shortNameTh(st)}: บังคับใช้ "${spec.titleTh}"] ${headName} ผู้นำ ${st.name} ใช้อำนาจบริหารประกาศ "${spec.titleTh}" ${regimeNote} สร้างผลกระทบจริงต่อระบบเศรษฐกิจและความสัมพันธ์ระหว่างประเทศ (${spec.effectsDesc})`,
      `🏛️🕵️ [เปิดโปงเบื้องหลังนโยบายใหม่ของ ${shortNameTh(st)}: "${spec.titleTh}"] สื่อสืบสวนรายงานว่า การที่รัฐบาล ${headName} แห่ง ${st.name} เร่งประกาศใช้ "${spec.titleTh}" เกิดจากการเดินเกมของ **${sponsorLabel}** ซึ่งทำให้ (${spec.winnersLabel}) มั่งคั่งขึ้นแลกกับความสูญเสียของ (${spec.losersLabel})`,
      `🏛️🔥 [หมากการเมืองเหนือคาดหมายของ ${headName}! ${shortNameTh(st)} ออกนโยบาย "${spec.titleTh}"] รัฐบาล ${st.name} สร้างความฮือฮาด้วยการประกาศ "${spec.titleTh}" ${regimeNote} โดยมีตัวแปรเบื้องหลังคือ **${sponsorLabel}**`,
      `🏛️⚖️ [นโยบายรัฐเปลี่ยนดุลอำนาจใน ${shortNameTh(st)}: "${spec.titleTh}"] คำสั่งของ ${headName} แห่ง ${st.name} ในการบังคับใช้ "${spec.titleTh}" ส่งผลทันที (${spec.effectsDesc}) ท่ามกลางเสียงวิจารณ์เรื่องผลประโยชน์ทับซ้อนจาก (${spec.losersLabel})`
    ];
    addChronicle(world, 'EXECUTIVE_POLICY', rng.pick(polTemplates), st.id, {
      secondStateId: patronSt ? patronSt.id : null,
      personId: neg.headId,
      policyId: polRecord.id
    });

    if (rng.chance(0.45)) {
      executeLoserRetaliationV230(world, st.id, {
        titleTh: spec.titleTh,
        loserRetaliationType: spec.scope === 'FOREIGN' ? 'NPC_COALITION_REBEL_OR_LABOR_STRIKE' : 'CORP_CAPITAL_FLIGHT_OR_OPP_FUNDING'
      }, rng);
    }

    return { ok: true, policy: polRecord, reason: `ประกาศใช้นโยบาย "${spec.titleTh}" เรียบร้อยแล้ว` };
  }

  function triggerRegimeChangeStruggleV230(world, stateId, targetRegime = null, sponsorId = null, rng = null) {
    ensureWorldSystemsV230(world);
    const st = resolveStateObjV230(world, stateId);
    if (!st) return { ok: false, reason: 'ไม่พบรัฐเป้าหมาย' };
    rng = rng || new SeededRNG((world.seed || 2026) + (world.tick || 1) * 853 + hashStr(st.id));

    const oldRegime = st.regimeCategory || 'Democracy';
    const validRegimes = ['Democracy', 'Oligarchy', 'Authoritarian', 'Military_Junta', 'One_Party', 'Constitutional_Monarchy'];
    let newRegime = targetRegime && validRegimes.includes(targetRegime) ? targetRegime : null;
    if (!newRegime) {
      if (oldRegime === 'Democracy' || oldRegime === 'Constitutional_Monarchy') {
        newRegime = ((st.politicalPressures?.militaryInfluence || 50) > (st.politicalPressures?.businessInfluence || 50)) ? 'Military_Junta' : 'Oligarchy';
      } else {
        newRegime = 'Democracy';
      }
    }

    const neg = pickNegotiatorsV230(world, st.id);
    const headName = neg.head ? neg.head.name : `ผู้นำ ${shortNameTh(st)}`;
    const sponsorSt = sponsorId && world.states[sponsorId] ? world.states[sponsorId] : null;
    const rule = REGIME_POWER_RULES_V230[newRegime] || REGIME_POWER_RULES_V230.Democracy;

    st.regimeCategory = newRegime;
    st.legislationV230.regimePowerStructure = newRegime;
    st.governmentType = rule.labelTh;
    if (newRegime === 'Constitutional_Monarchy') {
      const curHead = st.positions?.HEAD_OF_STATE ? world.npcs[st.positions.HEAD_OF_STATE] : null;
      if (curHead && curHead.kinV250 && curHead.kinV250.houseId) {
        st._royalHouseIdV250 = curHead.kinV250.houseId;
        if (world.kinV250?.houses?.[curHead.kinV250.houseId]) {
          world.kinV250.houses[curHead.kinV250.houseId].type = 'ROYAL';
        }
      }
    } else if (oldRegime === 'Constitutional_Monarchy' && st._royalHouseIdV250) {
      const oldRoyal = world.kinV250?.houses?.[st._royalHouseIdV250];
      if (oldRoyal && oldRoyal.type === 'ROYAL') oldRoyal.type = 'POLITICAL';
    }

    if (newRegime === 'Democracy') {
      st.approval = clamp(rnd1((st.approval || 65) + 8), 10, 99);
      if (st.politicalPressures) st.politicalPressures.militaryInfluence = clamp((st.politicalPressures.militaryInfluence || 55) - 14, 10, 95);
    } else if (newRegime === 'Oligarchy') {
      st.gdpB = rnd1(st.gdpB * 1.012);
      if (st.politicalPressures) st.politicalPressures.businessInfluence = clamp((st.politicalPressures.businessInfluence || 55) + 15, 10, 98);
    } else if (newRegime === 'Military_Junta' || newRegime === 'Authoritarian') {
      if (st.politicalPressures) st.politicalPressures.militaryInfluence = clamp((st.politicalPressures.militaryInfluence || 55) + 18, 10, 98);
      if (st.informationOps) st.informationOps.mediaControl = clamp((st.informationOps.mediaControl || 50) + 16, 10, 100);
    }

    const shiftRecord = {
      id: `REGIME_${world.tick}_${st.id}`,
      tick: world.tick,
      date: world.dateString,
      stateId: st.id,
      oldRegime,
      newRegime,
      sponsorStateId: sponsorSt ? sponsorSt.id : null,
      realHoldersTh: rule.realHoldersTh
    };
    world.legislationV230.regimeShifts.unshift(shiftRecord);
    if (world.legislationV230.regimeShifts.length > 60) world.legislationV230.regimeShifts.length = 60;

    const shiftTemplates = [
      `🔥🏛️ [พลิกขั้วเปลี่ยนระบอบการปกครองใน ${shortNameTh(st)}! เปลี่ยนจาก ${oldRegime} สู่ "${rule.labelTh}"] การชิงไหวชิงพริบทางอำนาจใน ${st.name} ถึงจุดแตกหัก${sponsorSt ? ` โดยมีมหาอำนาจ ${shortNameTh(sponsorSt)} ให้การสนับสนุนอยู่เบื้องหลัง` : ''} ส่งผลให้โครงสร้างอำนาจรัฐเปลี่ยนผ่านสู่ระบอบ **${newRegime}** ซึ่งกติกาใหม่กำหนดให้ผู้ถืออำนาจตัวจริงคือ **${rule.realHoldersTh}**!`,
      `🔥⚖️ [แผ่นดินไหวทางการเมืองใน ${shortNameTh(st)}: สถาปนาระบอบ "${rule.labelTh}"] ภายหลังการต่อสู้ทางกฎหมายและแรงกดดันจากกลุ่มผลประโยชน์ใน ${st.name} รัฐบาลของ ${headName} ได้ปรับเปลี่ยนกติกาการปกครองจาก ${oldRegime} เป็น **${newRegime}** (${rule.advantageTh})`,
      `🔥🕵️ [ปฏิบัติการเปลี่ยนระบอบสำเร็จ! ${shortNameTh(st)} ก้าวเข้าสู่ยุค "${rule.labelTh}"] แรงกดดันภายในและ${sponsorSt ? `ท่อน้ำเลี้ยงจาก ${shortNameTh(sponsorSt)}` : 'การรวมตัวของกลุ่มอิทธิพล'} พลิกโฉมระบอบการปกครองของ ${st.name} สู่ **${newRegime}** ดึงอำนาจตัดสินใจสูงสุดไปสู่มือของ ${rule.realHoldersTh}`,
      `🔥🚨 [จุดเปลี่ยนประวัติศาสตร์การเมือง ${shortNameTh(st)}: ${oldRegime} ➔ ${newRegime}] โครงสร้างอำนาจของ ${st.name} เปลี่ยนแปลงอย่างเป็นทางการสู่ "${rule.labelTh}" ภายใต้การนำของ ${headName} ส่งผลให้สมดุลระหว่างรัฐสภา กองทัพ และกลุ่มทุนเปลี่ยนไปทันที`,
      `🔥⚡ [ศึกชิงระบอบใน ${shortNameTh(st)} รู้ผล! กลุ่ม ${rule.realHoldersTh} ขึ้นกุมอำนาจตัวจริง] การเปลี่ยนผ่านสู่ระบอบ **${newRegime}** ใน ${st.name} ได้รับการประกาศใช้อย่างเป็นทางการ พร้อมเปลี่ยนกติกาการออกกฎหมายและนโยบายของรัฐ`,
      `🔥👑 [กติกาอำนาจใหม่แห่ง ${shortNameTh(st)}: สถาปนา "${rule.labelTh}"] พงศาวดารการเมืองบันทึกการเปลี่ยนระบอบของ ${st.name} จาก ${oldRegime} สู่ **${newRegime}** โดยมี ${rule.realHoldersTh} เป็นแกนหลักในการขับเคลื่อนรัฐ`
    ];
    addChronicle(world, 'RETALIATION', rng.pick(shiftTemplates), st.id, { secondStateId: sponsorSt ? sponsorSt.id : null, personId: neg.headId });
    return { ok: true, shift: shiftRecord, reason: `เปลี่ยนระบอบของ ${shortNameTh(st)} เป็น ${newRegime} เรียบร้อยแล้ว` };
  }

  function runLegislationAndPolicyCycleV230(world, rng) {
    ensureWorldSystemsV230(world);
    // PR-301: Pure Observer autonomous cycle

    const liveStates = Object.values(world.states).filter((s) => s && !s.isExiled);
    if (liveStates.length === 0) return;

    // 1. Advance existing active bills across states (committee lobbying -> floor debate -> pass/block)
    const activeBills = (world.legislationV230.activeBills || []).slice();
    for (let i = 0; i < activeBills.length; i++) {
      const b = activeBills[i];
      const st = world.states[b.stateId];
      if (!st || st.isExiled) continue;
      b.progressPct = Math.min(100, (b.progressPct || 25) + 38);
      if (b.progressPct >= 60 && b.stage === 'DRAFTING') {
        b.stage = 'FLOOR_DEBATE';
      } else if (b.progressPct >= 100) {
        const isAuth = ['Authoritarian', 'Military_Junta', 'One_Party', 'Oligarchy'].includes(st.regimeCategory);
        const passProb = isAuth ? 0.88 : clamp(((b.expectedYesVotes || 270) / 500) + 0.15, 0.35, 0.90);
        if (rng.chance(passProb)) {
          enactLegislationBillV230(world, st.id, b, rng);
        } else {
          b.stage = 'BLOCKED';
          st.legislationV230.activeBill = null;
          world.legislationV230.activeBills = world.legislationV230.activeBills.filter((x) => x.id !== b.id);
          const neg = pickNegotiatorsV230(world, st.id);
          const headName = neg.head ? neg.head.name : shortNameTh(st);
          const blockTemplates = [
            `⚖️❌ [ร่างกฎหมายคว่ำกลางสภา ${shortNameTh(st)}! ฝ่ายค้านและผู้เสียประโยชน์ผนึกกำลังตีตก "${b.titleTh}"] ความพยายามของรัฐบาล ${headName} แห่ง ${st.name} ในการผลักดัน "${b.titleTh}" ล้มเหลวลงเมื่อกลุ่มผู้เสียประโยชน์ (${b.losersLabel}) ล็อบบี้ ส.ส. ให้โหวตคว่ำร่างกฎหมายในวาระสุดท้าย ส่งผลให้เสถียรภาพรัฐบาลสั่นคลอน!`,
            `⚖️🛑 [สภา ${shortNameTh(st)} ปัดตกร่าง "${b.titleTh}"!] แรงต้านอย่างหนักจาก (${b.losersLabel}) ทำให้ที่ประชุมสภานิติบัญญัติแห่ง ${st.name} ลงมติไม่รับรอง "${b.titleTh}" ที่เสนอโดยรัฐบาล ${headName}`,
            `⚖️💥 [พ่ายแพ้ในสภา! ร่าง "${b.titleTh}" ของรัฐบาล ${shortNameTh(st)} ถูกตีตก] แม้จะมี "${b.sponsorLabel}" หนุนหลัง แต่การต่อต้านอย่างดุเดือดของ (${b.losersLabel}) ทำให้ร่าง "${b.titleTh}" ไม่ผ่านความเห็นชอบของสภา ${st.name}`,
            `⚖️📉 [เกมพลิกในสภานิติบัญญัติ ${shortNameTh(st)}: ตีตก "${b.titleTh}"] ส.ส. เสียงข้างมากใน ${st.name} โหวตคว่ำ "${b.titleTh}" หลังเกิดการวิ่งเต้นสกัดกั้นโดยกลุ่ม (${b.losersLabel})`,
            `⚖️🚨 [กฎหมายเรือธงของ ${headName} แท้งกลางสภา ${shortNameTh(st)}!] ร่าง "${b.titleTh}" ถูกสภาแห่ง ${st.name} ปัดตกอย่างฉิวเฉียด สร้างความผิดหวังให้แก่กลุ่ม (${b.winnersLabel})`,
            `⚖️⚖️ [อำนาจต่อรองของฝ่ายค้านทำงาน! สภา ${shortNameTh(st)} คว่ำ "${b.titleTh}"] การลงมติวาระสุดท้ายใน ${st.name} จบลงด้วยความพ่ายแพ้ของฝ่ายรัฐบาล เมื่อ "${b.titleTh}" ถูกโหวตตีตก`
          ];
          addChronicle(world, 'LEGISLATION', rng.pick(blockTemplates), st.id, { billId: b.id });
        }
      }
    }

    // 2. Pick 1-2 states per cycle to propose a new contextual bill
    for (let k = 0; k < 2; k++) {
      const st = rng.pick(liveStates);
      if (st && !st.legislationV230.activeBill && rng.chance(0.55)) {
        proposeLegislationBillV230(world, st.id, null);
      }
    }

    // 3. Pick 1-2 states per cycle to issue an Executive Policy or Foreign Policy (higher chance for authoritarian or superpower-coerced small states)
    const polState = rng.pick(liveStates);
    if (polState && rng.chance(0.60)) {
      const isSmallOrMed = (polState.gdpB || 200) < 950;
      const foreignPolicies = EXECUTIVE_POLICY_CATALOGUE_V230.filter((p) => p.scope === 'FOREIGN');
      const domesticPolicies = EXECUTIVE_POLICY_CATALOGUE_V230.filter((p) => p.scope === 'DOMESTIC');
      const chosenPol = (isSmallOrMed && rng.chance(0.48)) ? rng.pick(foreignPolicies) : rng.pick(domesticPolicies);
      issueExecutivePolicyV230(world, polState.id, chosenPol.id);
    }

    // 4. Occasional autonomous Regime Struggle & Proxy Interference (15% chance per cycle)
    if (rng.chance(0.15)) {
      const targetSt = rng.pick(liveStates.filter((s) => (s.stability || 70) < 62 || (s.gdpB || 200) < 800));
      if (targetSt) {
        const superpowers = liveStates.filter((s) => s.id !== targetSt.id && s.gdpB > 1500);
        const sp = superpowers.length > 0 ? rng.pick(superpowers) : null;
        triggerRegimeChangeStruggleV230(world, targetSt.id, null, sp ? sp.id : null, rng);
      }
    }
  }

  function getLegislationGlobalSummaryV230(world) {
    ensureWorldSystemsV230(world);
    const statesList = Object.values(world.states).filter((s) => s && !s.isExiled);
    const regimeCounts = {};
    statesList.forEach((s) => {
      const r = s.regimeCategory || 'Democracy';
      regimeCounts[r] = (regimeCounts[r] || 0) + 1;
    });
    return {
      totalStates: statesList.length,
      activeBillsCount: (world.legislationV230.activeBills || []).length,
      enactedLawsCount: (world.legislationV230.enactedLaws || []).length,
      executivePoliciesCount: (world.legislationV230.executivePolicies || []).length,
      retaliationsCount: (world.legislationV230.retaliations || []).length,
      regimeShiftsCount: (world.legislationV230.regimeShifts || []).length,
      regimeCounts
    };
  }

  // -------------------------------------------------------------------------
  // MASTER V2.3.0 ENSURE & LIFECYCLE WRAPPERS
  // -------------------------------------------------------------------------
  function ensureWorldSystemsV230(world) {
    if (!world || !world.states) return world;
    if (world._v230 && world.summitV230 && world.tradeWarV230 && world.refugeeV230 && world.legislationV230) {
      // Fast-path: only check if any newly spawned state is missing V230 fields
      const sList = Object.values(world.states);
      for (let i = 0; i < sList.length; i++) {
        const st = sList[i];
        if (st && (st.trustV230 === undefined || !st.migrationV230 || !st.legislationV230)) {
          ensureSummitV230(world);
          ensureTradeWarV230(world);
          ensureRefugeeV230(world);
          ensureLegislationAndPolicyV230(world);
          break;
        }
      }
      return world;
    }
    ensureSummitV230(world);
    ensureTradeWarV230(world);
    ensureRefugeeV230(world);
    ensureLegislationAndPolicyV230(world);

    // Seed initial active bills & policies on a brand-new world so the Global Legislation & Summit tabs have live items on Day 1
    if (!world._v230SeededInitialActivity) {
      world._v230SeededInitialActivity = true;
      const rng = new SeededRNG((world.seed || 202611717) + 230);
      // PR-301: Neutral Day-0 — legislation & executive policies emerge organically per state
    }

    world._v230 = true;
    world.version = VERSION;
    return world;
  }

  // Wrap endWarPeace so frontline cities of states no longer at war have isFrontline cleared -> enables T3 refugee returns!
  const _origEndWarPeaceV230 = endWarPeace;
  endWarPeace = function (world, war, winnerId, loserId, outcomeLabel) {
    const res = _origEndWarPeaceV230(world, war, winnerId, loserId, outcomeLabel);
    if (world && war) {
      [war.attackerId, war.defenderId].forEach((stId) => {
        if (stId && getWarsOf(world, stId).length === 0) {
          stateCities(world, stId).forEach((c) => {
            if (c) c.isFrontline = false;
          });
        }
      });
    }
    return res;
  };

  // Wrap setDiplomaticStatus so declaring 'War' when an active V230 treaty (e.g. CEASEFIRE) exists between a and b
  // allows breaking the treaty (recording _pendingBreachBy = a) and ensures an active war object exists in world.wars!
  const _origSetDiplomaticStatusV230 = setDiplomaticStatus;
  setDiplomaticStatus = function (world, a, b, status) {
    if (status === 'War' && world) {
      const alreadyAtWar = (world.wars || []).some((w) => w.status === 'War' && ((w.attackerId === a && w.defenderId === b) || (w.attackerId === b && w.defenderId === a)));
      if (!alreadyAtWar && (world.wars || []).filter((w) => w.status === 'War').length >= 6) {
        return { blocked: true, reason: 'war_cap_reached' };
      }
    }
    let activeV230Treaty = null;
    const prevAllowTruceBreak = world ? world.allowTruceBreak : undefined;
    let touchedAllowTruceBreak = false;
    if (status === 'War' && world && world.summitV230 && Array.isArray(world.summitV230.treaties)) {
      activeV230Treaty = world.summitV230.treaties.find((tr) =>
        (tr.status === 'ACTIVE' || tr.status === 'EXTENDED') &&
        ((tr.partyA === a && tr.partyB === b) || (tr.partyA === b && tr.partyB === a))
      );
      if (activeV230Treaty) {
        activeV230Treaty._pendingBreachBy = a;
        world.allowTruceBreak = true;
        touchedAllowTruceBreak = true;
      }
    }
    try {
      const res = _origSetDiplomaticStatusV230(world, a, b, status);
      if (status === 'War' && !(res && res.blocked) && activeV230Treaty && world.states[a] && world.states[b]) {
        const existingWar = (world.wars || []).find((w) =>
          w.status === 'War' && ((w.attackerId === a && w.defenderId === b) || (w.attackerId === b && w.defenderId === a))
        );
        if (!existingWar) {
          if (!world.wars) world.wars = [];
          const newWar = {
            id: `WAR_${a}_${b}_${world.year}_${++world.nextId}`,
            name: `สงคราม ${shortNameTh(world.states[a])}–${shortNameTh(world.states[b])}`,
            attackerId: a,
            defenderId: b,
            status: 'War',
            startTick: world.tick || 0,
            fronts: [],
            battleIds: []
          };
          world.wars.push(newWar);
          if (typeof ensureWarCampaignsAndBattles === 'function') ensureWarCampaignsAndBattles(world, newWar);
          if (typeof ensureFieldArmiesForWars === 'function') ensureFieldArmiesForWars(world);
          if (typeof ensureCoalitionTheaterCommandsV210 === 'function') ensureCoalitionTheaterCommandsV210(world);
        }
      }
      return res;
    } finally {
      if (touchedAllowTruceBreak && world) {
        world.allowTruceBreak = prevAllowTruceBreak;
      }
    }
  };

  // Wrap runRandomEvents to wire DISASTER into onDisasterV230
  const _origRunRandomEventsV230 = runRandomEvents;
  runRandomEvents = function (world, rng) {
    const prevDisasters = (world && world.yearStats && world.yearStats.disasters) || 0;
    const res = _origRunRandomEventsV230(world, rng);
    if (world && world._v240Handled) {
      world._v240Handled = false;
      return res;
    }
    const afterDisasters = (world && world.yearStats && world.yearStats.disasters) || 0;
    if (afterDisasters > prevDisasters && world && Array.isArray(world.chronicle) && world.chronicle[0]) {
      const newest = world.chronicle[0];
      if (newest && newest.category === 'DISASTER' && newest.stateId && world.states[newest.stateId]) {
        const r = rng || new SeededRNG((world.seed || 2026) + (world.tick || 1) * 911);
        const stCities = stateCities(world, newest.stateId);
        const totalPopM = stCities.reduce((acc, c) => acc + (c.popM || 1), 0) || 5;
        const pct = r.int(10, 50) / 1000; // 1% - 5%
        onDisasterV230(world, newest.stateId, {
          type: 'NATURAL_DISASTER',
          severity: 'HIGH',
          displacedM: +(totalPopM * pct).toFixed(3)
        });
      }
    }
    return res;
  };

  // Wrap resolveEntity to support summit:, treaty:, tradewar:, bill:, policy:
  // [PR-401] Collapsed into unified pipeline/registry (resolveEntity V2.3)


  const _origCreateInitialWorldV230 = createInitialWorld;
  createInitialWorld = function (seed = 202611717) {
    const w = _origCreateInitialWorldV230(seed);
    ensureWorldSystemsV230(w);
    return w;
  };

  // [PR-402] Collapsed into unified 3-stage migrateWorld (migrateWorld V2.3)


  // [PR-401] Collapsed into unified pipeline/registry (stepDay V2.3)


